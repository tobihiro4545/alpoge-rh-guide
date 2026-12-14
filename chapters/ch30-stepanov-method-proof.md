# 第<!--chnum:stepanov-->30<!--/chnum-->章 ステパノフ法の完全証明——「高い重複度」と「次数の上界」で平方根の壁を破る

<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->で私たちは、有限体上の曲線$y^2 = f(x)$の有理点個数に対する平方根誤差$\lvert N_n - (q^n + 1)\rvert \le 2g\,q^{n/2}$が、合同ゼータ関数版のリーマン予想と同値であることを確かめた。続いて<!--ch:hasse-derivatives-->[第29章](./ch29-character-sums-and-hasse-derivatives.md)<!--/ch-->では、点個数と二次指標和$S_1(f) = \sum_{x \in \mathbb{F}_q} \chi_2(f(x))$を結ぶ表示式、および標数$p$において高階でも常に消えるわけではないハッセ微分作用素$D^{(k)}$を準備した。

本章ではいよいよ、これらの道具を結び合わせて**ステパノフ法**（Stepanov's method）による証明を仕上げる。対象とするのは、奇素数$p$と正の整数$r \in \mathbb{N}$が定める奇素数冪$q = p^r$、および次数$d \ge 1$の無平方多項式$f \in \mathbb{F}_q[X]$による**奇標数の二重被覆**$y^2 = f(x)$である。なお「超楕円曲線」は通常は種数$g \ge 2$（$d \ge 5$）の曲線を指し、$d = 1, 2$は種数$0$、$d = 3, 4$は種数$1$の曲線にあたる。種数$1$の曲線は$\mathbb{F}_q$-有理点を1つ基準点に指定して初めて楕円曲線となるため（$d = 3$では唯一の無限遠有理点を基準点にとれる）、基準点の存在を論じる前に$d = 3, 4$を楕円曲線と一括せず、本章では$d \ge 1$全体を指して「奇標数の二重被覆」と呼ぶ。

本章の証明範囲と外部定理への依存を最初に切り分けておく。

1. **初等的範囲（<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->の引用結果に非依存）**
   符号ごとの補助多項式の導入と具体例（<!--ref:stepanov#sec-30-1|§{n}.1-->[§30.1](#sec-30-1)<!--/ref-->）、ハッセ微分による方程式の本数評価（<!--ref:stepanov#sec-30-2|§{n}.2-->[§30.2](#sec-30-2)<!--/ref-->）、単根での展開による非零性（<!--ref:stepanov#sec-30-3|§{n}.3-->[§30.3](#sec-30-3)<!--/ref-->）、および二次指標和$S(f) := S_1(f)$とアフィン有理点個数$N_1^{\mathrm{aff}}$に対する一様平方根評価$\lvert N_1^{\mathrm{aff}} - q\rvert = \lvert S_1(f)\rvert \le (8d + 6)\sqrt{q}$（<!--ref:stepanov#sec-30-4|§{n}.4-->[§30.4](#sec-30-4)<!--/ref-->、ならびに各拡大体$\mathbb{F}_{q^n}$上での一様評価$\lvert N_n^{\mathrm{aff}} - q^n\rvert = \lvert S_n(f)\rvert \le (8d + 6)q^{n/2}$）までは、線形代数・多項式環・ハッセ微分のみで完結する。
2. **<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->の曲線モデルと有理性・関数等式への依存**
   無限遠点を補った滑らかな射影モデル$C/\mathbb{F}_q$（<!--ref:congruence-zeta#def-28-1|第{n}章 定義 {n}.1-->[第28章 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->、種数$g = \lfloor(d - 1)/2\rfloor$；<!--ref:congruence-zeta#prop-28-1|命題 {n}.1-->[命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->および[`[Poo06]`](../references/bibliography.md#bib-poo06)）上の射影有理点個数$N_n$を評価し、さらに曲線版リーマン予想と鋭いハッセ＝ヴェイユ境界$\lvert N_n - (q^n + 1)\rvert \le 2g\,q^{n/2}$を導く段階（<!--ref:stepanov#sec-30-5|§{n}.5-->[§30.5](#sec-30-5)<!--/ref-->、<!--ref:stepanov#thm-30-3|定理 {n}.3-->[定理 30.3](#thm-30-3)<!--/ref--> (2)）は、<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->で引用した滑らかな射影曲線モデルおよび合同ゼータ関数の有理性と関数等式（<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->、[`[Han96]`](../references/bibliography.md#bib-han96)）に依存する。標数$2$の曲線や一般の代数曲線は本章の証明範囲に含めない。

歴史上の位置づけも区別しておく。**セルゲイ・ステパノフ**（Sergei Stepanov）の1969年原論文（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)）は有限素体$\mathbb{F}_p$上の構成であり、1973年6月に講演され1974年に刊行された**エンリコ・ボンビエリ**（Enrico Bombieri）のブルバキ・セミナー講演録（[`[Bom1973]`](../references/bibliography.md#bib-bom1973), pp. 234–235）は、ステパノフの特殊例とW. シュミットの一般の場合を紹介したうえで、微分を避ける方法を示している。これに対し本章の2ブロック形$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$と明示パラメータは、大学初年次の線形代数とハッセ微分だけで完結するように組んだ本書の初等的再構成である。

---

<a id="sec-30-1"></a>
## §30.1 符号ごとに補助多項式を作る

::: prereq
### 体における乗法逆元と有限体上の元の固定性 | <!--ref:finite-fields#def-26-1|第{n}章 定義 {n}.1-->[第26章 定義 26.1](./ch26-polynomial-rings-and-finite-fields.md#def-26-1)<!--/ref-->・<!--ref:finite-fields#prop-26-2|命題 {n}.2-->[命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref-->・<!--ref:finite-fields#thm-26-2|定理 {n}.2-->[定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->
体ではすべての非零元が乗法逆元を持つこと、位数$q = p^r$の有限体$\mathbb{F}_q$が存在し同型を除き一意であること、およびすべての$x \in \mathbb{F}_q$が$x^q = x$を満たすこと。

### 整数値二次指標・オイラーの規準と点個数表示 | <!--ref:hasse-derivatives#def-29-1|第{n}章 定義 {n}.1-->[第29章 定義 29.1](./ch29-character-sums-and-hasse-derivatives.md#def-29-1)<!--/ref-->・<!--ref:hasse-derivatives#lem-29-1|補題 {n}.1-->[補題 29.1](./ch29-character-sums-and-hasse-derivatives.md#lem-29-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-1|定理 {n}.1-->[定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref-->
奇素数冪$q$と$e := (q - 1)/2$に対し、$a^e = \chi_2(a) \cdot 1_{\mathbb{F}_q}$（$a \in \mathbb{F}_q$）が成り立つこと、基礎体の元の分類個数$R_0, R_+, R_-$、および指標和表示$N_1^{\mathrm{aff}} = q + S_1(f)$。

### ハッセ微分・重複度判定と根の個数不等式 | <!--ref:hasse-derivatives#def-29-2|第{n}章 定義 {n}.2-->[第29章 定義 29.2](./ch29-character-sums-and-hasse-derivatives.md#def-29-2)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-2|定理 {n}.2-->[定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-3|定理 {n}.3-->[定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref-->
ハッセ微分作用素$D^{(k)}$、$0 \le k < q$に対する$D^{(k)}(A B^q) = (D^{(k)}A)B^q$、点$x$での重複度$m$以上（$(X - x)^m \mid P(X)$、零多項式も割り切れるとみなす）と$(D^{(k)}P)(x) = 0$（$0 \le k < m$）の同値性、および非零多項式の重複度込み根の個数不等式。
:::

なぜ有限体$\mathbb{F}_q$上で二次指標和$S(f) := S_1(f) = \sum_{x \in \mathbb{F}_q} \chi_2(f(x))$の大きさを$O_d(\sqrt{q})$で抑えられるのだろうか。まず基礎体$\mathbb{F}_q$を、$f(x)$の値によって次の3つの互いに素な部分集合へ分割しよう：

$$
\begin{aligned}
\mathcal{X}_0 &:= \{x \in \mathbb{F}_q : f(x) = 0\}, \\
\mathcal{X}_+ &:= \{x \in \mathbb{F}_q : \chi_2(f(x)) = +1\}, \\
\mathcal{X}_- &:= \{x \in \mathbb{F}_q : \chi_2(f(x)) = -1\}.
\end{aligned}
$$

それぞれの要素数を$Z := \#\mathcal{X}_0 = R_0$、$N_+ := \#\mathcal{X}_+ = R_+$、$N_- := \#\mathcal{X}_- = R_-$とおく（<!--ref:hasse-derivatives#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref-->直後の$R_0, R_+, R_-$と同じ量であり、とくに$N_+, N_-$は$x \in \mathbb{F}_q$の個数であって曲線$y^2 = f(x)$上の有理点$(x, y)$そのものの個数ではない；各$x \in \mathcal{X}_+$上に$y = \pm y_0$の2点が乗るため$N_1^{\mathrm{aff}} = Z + 2N_+$となる）。このとき$S_1(f) = N_+ - N_-$かつ$N_+ + N_- = q - Z$より、

$$
\begin{aligned}
+S_1(f) &= 2N_+ - q + Z, \\
-S_1(f) &= 2N_- - q + Z
\end{aligned}
$$

すなわち各符号$\sigma \in \{+1, -1\}$について$\sigma S_1(f) = 2N_\sigma - q + Z$が成り立つ。したがって符号$\sigma \in \{+1, -1\}$を1つ固定するごとに$N_\sigma \le \frac{q}{2} + O_d(\sqrt{q})$を示せれば、両符号合わせて$\lvert S_1(f)\rvert = O_d(\sqrt{q})$が得られる。

そのために私たちが目指すのは、**$\mathcal{X}_\sigma$のすべての元$x$を同時に重複度$m$以上（$m \approx \sqrt{q}$）の根に持つ非零多項式$P(X) \in \mathbb{F}_q[X]$であって、しかも次数$\deg P$がおよそ$\frac{1}{2}qm$程度で抑えられるもの**を符号$\sigma$ごとに作ることである。もしそんな非零多項式$P(X)$が作れれば、根の個数不等式（<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref--> (3)）から$m N_\sigma \le \deg P$、すなわち$N_\sigma \le \frac{\deg P}{m} \approx \frac{q}{2}$が導かれる。

では、どうして普通に次数$\lfloor qm/2\rfloor$以下の1変数多項式$P(X)$をとるだけでは足りないのだろうか。次数$\lfloor qm/2\rfloor$以下の多項式の未知係数は$\lfloor qm/2\rfloor + 1$個である。ここに$\mathcal{X}_\sigma$の各点$x$での消失条件$(D^{(k)}P)(x) = 0$（$0 \le k < m$）を直接並べると、方程式の本数は$m N_\sigma$本となり、未知の個数$N_\sigma$自身に依存してしまう。これでは$N_\sigma$が$\frac{q}{2}$より大きい状況（まさに抑えたい状況）で未知数より方程式が多くなり得るため、未知数と方程式の本数の比較だけでは非自明解の存在を保証できない。

ここで「未知数の個数$U$が方程式の本数$E$より真に大きい（$U > E$）」だけで非自明解の存在が言える理由を確認しておこう。体$\mathbb{F}_q$ではすべての非零元が乗法逆元を持つため（<!--ref:finite-fields#def-26-1|第{n}章 定義 {n}.1-->[第26章 定義 26.1](./ch26-polynomial-rings-and-finite-fields.md#def-26-1)<!--/ref-->）、実数体上と同じ3種類の**行基本変形**（式の入れ替え、非零スカラー倍、ある式のスカラー倍を別の式へ加える操作）がそのまま実行できる。

未知数$U$個・方程式$E$本の同次連立1次方程式$M\mathbf{v} = \mathbf{0}$（$M$は$\mathbb{F}_q$成分の$E \times U$行列）を行基本変形で階段形にすると、主成分（ピボット）の個数すなわち階数$r_M$は$r_M \le E$を満たす。ゆえに$U > E$なら主成分を持たない**自由変数**が$U - r_M \ge U - E \ge 1$個残る。自由変数の1つに$1 \in \mathbb{F}_q$、残りに$0$を代入し、下のピボット行から上へ後退代入すれば主変数の値が一意に定まるため、$M$の成分を具体的に求めずとも$U > E$だけで非自明解$\mathbf{v} \ne \mathbf{0}$が保証される。

この線形代数の強みを活かすには、方程式の本数$E$が未知の$N_\sigma$に依存しない形へ書き換える必要がある。そこで登場するのが、基礎体$\mathbb{F}_q$のすべての元$x$で成り立つ恒等式$x^q = x$（<!--ref:finite-fields#prop-26-2|第{n}章 命題 {n}.2-->[第26章 命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref--> (3)）と、$x \in \mathcal{X}_\sigma$でオイラーの規準（<!--ref:hasse-derivatives#lem-29-1|第{n}章 補題 {n}.1-->[第29章 補題 29.1](./ch29-character-sums-and-hasse-derivatives.md#lem-29-1)<!--/ref--> (1)）から成り立つ$f(x)^e = \sigma$（$e := \frac{q - 1}{2}$）である。多項式$P(X)$をあらかじめ2変数多項式$A(X, Y),\ B_0(X, Y) \in \mathbb{F}_q[X, Y]$を用いて

$$
P(X) := A(X, X^q) + f(X)^e B_0(X, X^q)
$$

の2ブロック形に組んでおくと（後の指標和の上界$B$と区別するため第2の多項式は$B_0$と書く）、見かけの次数$q$や$f^e$を含んでいても、**$\mathcal{X}_\sigma$上の点$x$では$x^q = x$かつ$f(x)^e = \sigma$によってずっと低い次数の1変数多項式へ潰れてくれる**。その低次多項式の全係数を$0$にする条件なら、方程式の本数は$\mathcal{X}_\sigma$の要素数$N_\sigma$に依らず次数だけで決まる。

一般の証明に入る前に、小さな例を手計算して、なぜ未知数と方程式の個数を数えるだけで$N_\sigma$に依存せず解が見つかるのかを確かめよう。$\mathbb{F}_5$（$q = 5$、$a = e = \frac{5 - 1}{2} = 2$）上で$f(X) = X$（$d = 1$）をとり、符号$\sigma = +1$（$\mathcal{X}_+ = \{1, 4\}$、$N_+ = 2$）、重複度$m = 2$とし、$Y$の次数が$b = 2$未満（かつ$X$の次数が$a = 2$未満、零多項式も含む）の2変数多項式を

$$
\begin{aligned}
A(X, Y) &= c_{0,0} + c_{1,0}X + c_{0,1}Y + c_{1,1}XY, \\
B_0(X, Y) &= d_{0,0} + d_{1,0}X + d_{0,1}Y + d_{1,1}XY
\end{aligned}
$$

とおき、$P(X) := A(X, X^5) + X^2 B_0(X, X^5)$を定める。未知係数は$U = 2ab = 8$個である。

まず$k = 0$の条件$P(x) = 0$（$x \in \mathcal{X}_+$）を調べる。$x \in \mathcal{X}_+$では$x^5 = x$かつ$x^2 = +1$なので、$P(x)$は高々2次の多項式$R_{0,+}(X)$を$X = x$で評価した値に一致する：

$$
\begin{aligned}
R_{0,+}(X)
&= (c_{0,0} + d_{0,0}) \\
&\quad + (c_{1,0} + c_{0,1} + d_{1,0} + d_{0,1})X \\
&\quad + (c_{1,1} + d_{1,1})X^2.
\end{aligned}
$$

次に$k = 1 < 5$の条件$(D^{(1)}P)(x) = 0$を調べる。<!--ref:hasse-derivatives#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref--> (4)より$D^{(1)}((X^5)^j) = 0$であり、さらに$D^{(1)}(X^2) = 2X$なので、両辺に$X$を掛けて$X D^{(1)}P(X)$を作ると

$$
\begin{aligned}
X D^{(1)}P(X)
&= c_{1,0}X + c_{1,1}X \cdot X^5 \\
&\quad + X^2\bigl(2B_0(X, X^5) + X D^{(1)}_X B_0(X, X^5)\bigr)
\end{aligned}
$$

となる（$D^{(1)}_X$は$X^5$を固定して$X$に関してのみ施したハッセ微分を表す）。ここでも$x \in \mathcal{X}_+$に対し$x^5 = x,\ x^2 = +1$を代入すると、$x (D^{(1)}P)(x) = R_{1,+}(x)$となる多項式

$$
\begin{aligned}
R_{1,+}(X)
&= 2d_{0,0} \\
&\quad + (c_{1,0} + 3d_{1,0} + 2d_{0,1})X \\
&\quad + (c_{1,1} + 3d_{1,1})X^2
\end{aligned}
$$

が得られる。ここで$\mathcal{X}_+ = \{1, 4\}$の元は$x = f(x) \ne 0$であるため、$\mathbb{F}_5$内で$x$で割ってよく、$R_{1,+}(x) = 0$から$(D^{(1)}P)(x) = 0$が導かれる。

そして多項式$R_{0,+}(X)$と$R_{1,+}(X)$がともに恒等的に零になるための条件は、高々2次の係数がそれぞれ3個あるため、$E = 3 + 3 = 6$本の同次1次方程式にまとまる。実際に行基本変形で解くと、

$$
\begin{aligned}
d_{0,0} &= 0, & c_{0,0} &= 0, \\
d_{1,1} &= 0, & c_{1,1} &= 0, \\
c_{1,0} &= 2d_{1,0} + 3d_{0,1}, & c_{0,1} &= 2d_{1,0} + d_{0,1}
\end{aligned}
$$

と整理され、$N_+ = 2$の値を一度も使うことなく$U - E = 8 - 6 = 2$個の自由変数$(d_{1,0}, d_{0,1})$が残る。とくに$(d_{1,0}, d_{0,1}) = (1, 0)$を選ぶと$A(X, Y) = 2X + 2Y,\ B_0(X, Y) = X$が得られ、

$$
\begin{aligned}
P(X)
&= 2X + 2X^5 + X^3 \\
&= 2X(X^4 + 3X^2 + 1) \\
&= 2X(X^2 - 1)^2 \\
&= 2X(X - 1)^2(X - 4)^2 \in \mathbb{F}_5[X]
\end{aligned}
$$

となって、確かに$\mathcal{X}_+ = \{1, 4\}$の両方の元が重複度$m = 2$の根になっている。

---

<a id="sec-30-2"></a>
## §30.2 ハッセ微分と方程式の本数

::: prereq
### 体における除算と有限体上の元の固定性 | <!--ref:finite-fields#def-26-1|第{n}章 定義 {n}.1-->[第26章 定義 26.1](./ch26-polynomial-rings-and-finite-fields.md#def-26-1)<!--/ref-->・<!--ref:finite-fields#prop-26-2|命題 {n}.2-->[命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref-->
体$\mathbb{F}_q$における非零元での除算、および任意の$x \in \mathbb{F}_q$に対する$x^q = x$。

### 二次指標とオイラーの規準 | <!--ref:hasse-derivatives#def-29-1|第{n}章 定義 {n}.1-->[第29章 定義 29.1](./ch29-character-sums-and-hasse-derivatives.md#def-29-1)<!--/ref-->・<!--ref:hasse-derivatives#lem-29-1|補題 {n}.1-->[補題 29.1](./ch29-character-sums-and-hasse-derivatives.md#lem-29-1)<!--/ref-->
$e := (q - 1)/2$と$f(x)^e = \chi_2(f(x)) \cdot 1_{\mathbb{F}_q}$（$x \in \mathbb{F}_q$）。

### ハッセ微分・重複度判定と多項式列$U_k$ | <!--ref:hasse-derivatives#def-29-2|第{n}章 定義 {n}.2-->[第29章 定義 29.2](./ch29-character-sums-and-hasse-derivatives.md#def-29-2)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-2|定理 {n}.2-->[定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-3|定理 {n}.3-->[定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref-->・<!--ref:hasse-derivatives#lem-29-3|補題 {n}.3-->[補題 29.3](./ch29-character-sums-and-hasse-derivatives.md#lem-29-3)<!--/ref-->
線形性・次数評価・積の法則、$0 \le k < q$に対する$D^{(k)}(A B^q) = (D^{(k)}A)B^q$、$(X - x)^m \mid P(X)$と$(D^{(k)}P)(x) = 0$（$0 \le k < m$）の同値性、および$f^k D^{(k)}(f^e) = f^e U_k$（$U_k = 0$または$\deg U_k \le k(d - 1)$）。

### 符号集合への分割と自由変数の個数 | <!--ref:stepanov#sec-30-1|§{n}.1-->[§30.1](#sec-30-1)<!--/ref-->
$\mathcal{X}_\sigma$の定義、および同次連立1次方程式における$U > E$からの非自明解の存在。
:::

一般の$q,\ f,\ m$へ進む前に記号を整理する。本節以降では、2変数多項式$A(X, Y)$と$B_0(X, Y)$に含まれる未知係数の総数を添字なしの大文字$U := 2ab$で表す<!--mn:mn-30-1-->。

::: margin mn-30-1 | 記号の区別 | 未知係数の総数を添字なしの大文字$U := 2ab$で表す
前章の<!--ref:hasse-derivatives#lem-29-3|第{n}章 補題 {n}.3-->[第29章 補題 29.3](./ch29-character-sums-and-hasse-derivatives.md#lem-29-3)<!--/ref-->で定義された多項式列$U_k(X) \in \mathbb{F}_q[X]$（次数$k(d - 1)$以下で零多項式の可能性もある）と、本章の未知数個数$U = 2ab \in \mathbb{N}$は別の対象です。混同を防ぐため、前者は必ず$U_k$や$U_r$のように添字付きで記します。
:::

それでは一般の次数$d \ge 1$の多項式$f$に対して、$f(X)^k D^{(k)}P(X)$を縮約多項式$R_{k,\sigma}(X)$へ落とす補題を証明しよう。

<a id="lem-30-1"></a>
> **補題 30.1（$f(X)^k D^{(k)}P(X)$の縮約と次数評価）**
> 奇素数冪$q \ge 3$、$a = e := \frac{q - 1}{2}$、整数$b \ge 1$、$1 \le m \le q$、次数$d \ge 1$の多項式$f \in \mathbb{F}_q[X]$、および符号$\sigma \in \{+1, -1\}$を固定する。
>
> $$
> \begin{aligned}
> A(X, Y) &= \sum_{j=0}^{b - 1} A_j(X) Y^j, \\
> B_0(X, Y) &= \sum_{j=0}^{b - 1} B_{0,j}(X) Y^j \in \mathbb{F}_q[X, Y]
> \end{aligned}
> $$
>
> （各$A_j, B_{0,j} \in \mathbb{F}_q[X]$は零多項式であるか$\deg A_j < a,\ \deg B_{0,j} < a$を満たすとする；すなわち$A, B_0$の各々は零多項式であるか$X$次数が$a$未満かつ$Y$次数が$b$未満である）に対し、1変数多項式
>
> $$
> P(X) := A(X, X^q) + f(X)^e B_0(X, X^q) \in \mathbb{F}_q[X]
> $$
>
> を定める。このとき各整数$0 \le k < m$に対して次が成り立つ：
>
> 1. **微分展開の恒等式**
>    <!--ref:hasse-derivatives#lem-29-3|第{n}章 補題 {n}.3-->[第29章 補題 29.3](./ch29-character-sums-and-hasse-derivatives.md#lem-29-3)<!--/ref-->の多項式列$U_r \in \mathbb{F}_q[X]$（$f^r D^{(r)}(f^e) = f^e U_r$）を用いて、
>
>    $$
>    \begin{aligned}
>    f(X)^k D^{(k)}P(X)
>    &= \sum_{j=0}^{b - 1} f(X)^k\bigl(D^{(k)}A_j(X)\bigr)(X^q)^j \\
>    &\quad + f(X)^e \sum_{j=0}^{b - 1} S_{k,j}(X)\,(X^q)^j
>    \end{aligned}
>    $$
>
>    が成り立つ。ただし
>
>    $$
>    S_{k,j}(X) := \sum_{r=0}^{k} f(X)^{k - r} U_r(X)\bigl(D^{(k - r)}B_{0,j}(X)\bigr)
>    $$
>
>    とおいた。
> 2. **縮約多項式$R_{k,\sigma}(X)$の次数と一致**
>    上の右辺において$(X^q)^j$を$X^j$に、$f(X)^e$を定数$\sigma$に置き換えた1変数多項式
>
>    $$
>    \begin{aligned}
>    R_{k,\sigma}(X)
>    &:= \sum_{j=0}^{b - 1} f(X)^k\bigl(D^{(k)}A_j(X)\bigr)X^j \\
>    &\quad + \sigma \sum_{j=0}^{b - 1} S_{k,j}(X)\,X^j \in \mathbb{F}_q[X]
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

**証明.** **(1)** $0 \le k < m \le q$より$0 \le k < q$である。ハッセ微分の線形性（<!--ref:hasse-derivatives#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref--> (1)）より、

$$
\begin{aligned}
D^{(k)}P(X)
&= \sum_{j=0}^{b - 1} D^{(k)}\bigl(A_j(X) X^{qj}\bigr) \\
&\quad + \sum_{j=0}^{b - 1} D^{(k)}\bigl(f(X)^e B_{0,j}(X) X^{qj}\bigr)
\end{aligned}
$$

と分解できる。ここで$(X^j)^q = X^{qj}$と書けば<!--ref:hasse-derivatives#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref--> (4)が適用でき、

$$
\begin{aligned}
D^{(k)}\bigl(A_j(X)(X^j)^q\bigr) &= \bigl(D^{(k)}A_j(X)\bigr)(X^q)^j, \\
D^{(k)}\bigl(f(X)^e B_{0,j}(X)(X^j)^q\bigr) &= \bigl(D^{(k)}(f(X)^e B_{0,j}(X))\bigr)(X^q)^j
\end{aligned}
$$

が成り立つ。さらに第2和の各項へハッセ微分の積の法則（<!--ref:hasse-derivatives#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref--> (2)）を適用すると、

$$
D^{(k)}\bigl(f(X)^e B_{0,j}(X)\bigr)
= \sum_{r=0}^{k} \bigl(D^{(r)}(f(X)^e)\bigr)\bigl(D^{(k - r)}B_{0,j}(X)\bigr)
$$

となる。両辺に$f(X)^k$を掛け、各項の$f(X)^k$を$f(X)^{k - r} f(X)^r$と分けて<!--ref:hasse-derivatives#lem-29-3|第{n}章 補題 {n}.3-->[第29章 補題 29.3](./ch29-character-sums-and-hasse-derivatives.md#lem-29-3)<!--/ref--> (1)の$f(X)^r D^{(r)}(f(X)^e) = f(X)^e U_r(X)$を代入すれば、

$$
\begin{aligned}
f(X)^k D^{(k)}\bigl(f(X)^e B_{0,j}(X)\bigr)
&= \sum_{r=0}^{k} f(X)^{k - r}\bigl(f(X)^r D^{(r)}(f(X)^e)\bigr)\bigl(D^{(k - r)}B_{0,j}(X)\bigr) \\
&= f(X)^e S_{k,j}(X)
\end{aligned}
$$

を得る。これを$j = 0, \dots, b - 1$について足し合わせれば(1)が示される。

**(2)** 任意の$x \in \mathcal{X}_\sigma \subset \mathbb{F}_q$をとると、<!--ref:finite-fields#prop-26-2|第{n}章 命題 {n}.2-->[第26章 命題 26.2](./ch26-polynomial-rings-and-finite-fields.md#prop-26-2)<!--/ref--> (3)より$x^q = x$、よって$(x^q)^j = x^j$であり、さらに<!--ref:hasse-derivatives#lem-29-1|第{n}章 補題 {n}.1-->[第29章 補題 29.1](./ch29-character-sums-and-hasse-derivatives.md#lem-29-1)<!--/ref--> (1)より$f(x)^e = \chi_2(f(x))\cdot 1_{\mathbb{F}_q} = \sigma$が成り立つ。したがって(1)の恒等式に$X = x$を代入すれば、右辺はそのまま$R_{k,\sigma}(x)$に一致する。

次に$R_{k,\sigma}(X)$の次数を上界評価する。<!--ref:hasse-derivatives#thm-29-2|第{n}章 定理 {n}.2-->[第29章 定理 29.2](./ch29-character-sums-and-hasse-derivatives.md#thm-29-2)<!--/ref--> (1)より、各$j$に対し$D^{(k)}A_j \ne 0$のときは$\deg(D^{(k)}A_j) \le \deg A_j - k \le a - 1 - k$である（$k > \deg A_j$または$A_j = 0$なら$D^{(k)}A_j = 0$）。また$\deg(f^k) = kd$、$\deg(X^j) = j \le b - 1$ゆえ、第1和の各非零項の次数は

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

で抑えられる。すべての非零項の次数がこの値以下であるから、$R_{k,\sigma} \ne 0$ならば$\deg R_{k,\sigma} \le a + b - 2 + k(d - 1)$が成り立つ。$\blacksquare$

ここで<!--ref:stepanov#lem-30-1|補題 {n}.1-->[補題 30.1](#lem-30-1)<!--/ref-->による次数下降の効果を見極めよう。この時点では$P(X) = 0$の可能性もあり、$P(X) \ne 0$でもその次数は$D := a - 1 + q(b - 1) + ed$以下（$qb$のスケール）であるが、縮約多項式$R_{k,\sigma}(X)$の次数上界$a + b - 2 + k(d - 1)$では**$(X^q)^j$に由来する$qj$が$j$（最大$b - 1$）へ落ち、$f(X)^e$に由来する$ed$も次数評価に入らない**。結果として$0 \le k < m$全体の方程式の本数$E$は$m(a + b - 1) + (d - 1)\frac{m(m - 1)}{2}$本に収まる。

ここで$d$を固定し$m \approx \sqrt{q}$、$b = \frac{m}{2} + O_d(1)$とおくと、未知数の個数$U = 2ab$と$E$の主項$\frac{1}{2}qm$は相殺し、残る$O_d(q)$の比較では2次の項$(d - 1)\frac{m(m - 1)}{2} = O_d(q)$も固定$d$で無視できない（実際、たとえば$q = 1009, d = 3, m = 31$で$b = 16$ととるだけでは$U = 16128 < E = 17019$となり条件が不足する）。主項が相殺した後の差$U - E$を次の定理で正確に計算し、$b$の具体的な選び方を決めよう。

<a id="thm-30-1"></a>
> **定理 30.1（高い重複度条件を満たす補助多項式の構成）**
> 奇素数冪$q \ge 3$、$a = e := \frac{q - 1}{2}$、整数$b \ge 1$、$1 \le m \le q$、次数$d \ge 1$の多項式$f \in \mathbb{F}_q[X]$、および符号$\sigma \in \{+1, -1\}$をとる。未知数の個数$U := 2ab$と方程式数の上限
>
> $$
> E := m(a + b - 1) + (d - 1)\frac{m(m - 1)}{2}
> $$
>
> が条件$U > E$を満たすならば、$(A, B_0) \ne (0, 0)$であり、かつ各$F \in \{A, B_0\}$は$F = 0$または$\deg_X F < a$かつ$\deg_Y F < b$を満たすような組$A, B_0 \in \mathbb{F}_q[X, Y]$が存在して、対応する1変数多項式
>
> $$
> P(X) := A(X, X^q) + f(X)^e B_0(X, X^q) \in \mathbb{F}_q[X]
> $$
>
> はすべての$x \in \mathcal{X}_\sigma$において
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
> \begin{aligned}
> m &:= \lfloor\sqrt{q}\rfloor, \\
> a = e &:= \frac{q - 1}{2}, \\
> b &:= \left\lceil\frac{m}{2}\right\rceil + 2d + 2
> \end{aligned}
> $$
>
> と選べば、$1 \le m < q$および$U > E$が必ず成り立つ。

**証明.** $A(X, Y) = \sum_{i=0}^{a-1}\sum_{j=0}^{b-1} c_{i,j} X^i Y^j$、$B_0(X, Y) = \sum_{i=0}^{a-1}\sum_{j=0}^{b-1} d_{i,j} X^i Y^j$とおき、$U = 2ab$個の係数$(c_{i,j}, d_{i,j}) \in \mathbb{F}_q^U$を未知数とみなす（各$F \in \{A, B_0\}$は係数がすべて$0$なら$F = 0$、そうでなければ$\deg_X F < a$かつ$\deg_Y F < b$を満たす）。

各$k \in \{0, 1, \dots, m - 1\}$に対して<!--ref:stepanov#lem-30-1|補題 {n}.1-->[補題 30.1](#lem-30-1)<!--/ref--> (2)の$R_{k,\sigma}(X)$の展開式を見ると、$U_r(X)$や$f(X)^k$の係数は$f$と$q$のみで決まる定数であり、$D^{(k)}A_j,\ D^{(k-r)}B_{0,j}$の各係数は$(c_{i,j}, d_{i,j})$の線形結合であるから、$R_{k,\sigma}(X)$における$X^t$の係数（$0 \le t \le a + b - 2 + k(d - 1)$）は未知数$(c_{i,j}, d_{i,j})$に関する$\mathbb{F}_q$上の同次1次式となる。したがってすべての$0 \le k < m$に対して多項式として$R_{k,\sigma}(X) = 0$を課す条件は、合計

$$
\begin{aligned}
E'
&:= \sum_{k=0}^{m - 1} \bigl(a + b - 1 + k(d - 1)\bigr) \\
&= m(a + b - 1) + (d - 1)\frac{m(m - 1)}{2} = E
\end{aligned}
$$

本の同次1次方程式$M\mathbf{v} = \mathbf{0}$（$M$は$\mathbb{F}_q$成分の$E \times U$行列、$\mathbf{v} \in \mathbb{F}_q^U$）に言い換えられる。仮定$U > E$と<!--ref:stepanov#sec-30-1|§{n}.1-->[§30.1](#sec-30-1)<!--/ref-->の議論より、$M$の階数$r_M$は$r_M \le E < U$を満たし、自由変数が少なくとも$U - E \ge 1$個残る<!--mn:mn-30-2-->。よって非自明解$\mathbf{v} \ne \mathbf{0}$、すなわち$(A, B_0) \ne (0, 0)$を得る。

::: margin mn-30-2 | 次元条件は十分条件 | 自由変数が少なくとも$U - E \ge 1$個残る
方程式の本数$E$が未知数$U$より真に小さいこと（$U > E$）は、非自明解$(A, B_0) \ne (0, 0)$が存在するための十分条件です。逆に$U \le E$となるパラメータであっても、係数行列$M$の階数$r_M$が$U$より小さくなれば非自明解は存在し得ます。ただし未知数と方程式の個数比較だけでは解の存在を保証できないため、本定理では$U > E$を課しています。
:::

この解から定まる$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$に対し、任意の$x \in \mathcal{X}_\sigma$と$0 \le k < m$をとると、<!--ref:stepanov#lem-30-1|補題 {n}.1-->[補題 30.1](#lem-30-1)<!--/ref--> (2)より$f(x)^k (D^{(k)}P)(x) = R_{k,\sigma}(x) = 0$となる。ここで$x \in \mathcal{X}_\sigma$では$\chi_2(f(x)) = \sigma \in \{+1, -1\}$より$f(x) \ne 0$であるため、体$\mathbb{F}_q$において$f(x)^k \ne 0$で両辺を割ることができ、$(D^{(k)}P)(x) = 0$（$0 \le k < m$）を得る。重複度の判定定理（<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref-->の(1)）は$P = 0$の場合（$0 = 0$および$(X - x)^m \mid 0$が自明に成立）も含めて任意の多項式に適用できるため、すべての$x \in \mathcal{X}_\sigma$で$(X - x)^m \mid P(X)$が従う。

最後に$q \ge 9$で指定のパラメータをとったときに$1 \le m < q$と$U > E$が成り立つことを確かめる。まず$q \ge 9$より$\sqrt{q} \ge 3$なので$3 \le m = \lfloor\sqrt{q}\rfloor \le \sqrt{q} < q$（とくに$1 \le m < q$）である。次に$2a = q - 1$および$\delta := b - \frac{m}{2}$とおくと、$m$が偶数のとき$\delta = 2d + 2$、$m$が奇数のとき$\delta = 2d + \frac{5}{2}$となるから、いずれの場合も

$$
2d + 2 \le \delta \le 2d + \frac{5}{2}
$$

が成り立つ。$U - E$に$2a = q - 1$と$b = \frac{m}{2} + \delta$を代入して展開しよう：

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

となるため、恒等式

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

ここで立ち止まって論理の現在地を確認しよう。<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->が保証したのは、あくまで2変数の係数組として**$(A, B_0) \ne (0, 0)$**が存在することである。この時点では$Y = X^q$を代入した1変数多項式$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$が恒等零$P(X) = 0$にならないことはまだ示されておらず、したがって<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref--> (3)の根の個数不等式もまだ適用できない。$P(X) \ne 0$の証明を次節で行う。

---

<a id="sec-30-3"></a>
## §30.3 単根での展開と非零性

::: prereq
### 多項式環のベズーの等式・既約分解と剰余体による拡大 | <!--ref:finite-fields#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref-->・<!--ref:finite-fields#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref-->
$\mathbb{F}_q[X]$におけるベズーの等式（<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref--> (3)）、既約分解の存在（<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (2)）、および既約多項式$g(X)$による剰余体$K = \mathbb{F}_q[X]/(g(X))$の構成（<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (1)）。

### 単根判定・拡大構成と標数$p$の$q$乗加法性 | <!--ref:finite-fields#lem-26-3|第{n}章 補題 {n}.3-->[第26章 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref-->・<!--ref:frobenius-function-field#def-27-1|第{n}章 定義 {n}.1-->[第27章 定義 27.1](./ch27-frobenius-and-polynomial-zeta.md#def-27-1)<!--/ref-->
形式微分による単純根判定（<!--ref:finite-fields#lem-26-3|補題 {n}.3-->[補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref--> (2)）、および標数$p$の任意の可換環（とくに$K[T]$）で$(\alpha + T)^q = \alpha^q + T^q$（$q = p^r$）が成り立つこと（<!--ref:finite-fields#lem-26-3|補題 {n}.3-->[補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref--> (3)）。

### 無平方多項式の微分判定 | <!--ref:congruence-zeta#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-congruence-zeta-and-weil-rh.md#lem-28-1)<!--/ref-->
多項式$f \in \mathbb{F}_q[X]$が無平方であることと$\gcd(f, f') = 1$が同値であること。

### 根の個数不等式の非零前提と補助多項式の構成 | <!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref-->・<!--ref:stepanov#thm-30-1|§{n}.2 定理 {n}.1-->[§30.2 定理 30.1](#thm-30-1)<!--/ref-->
$F \ne 0$の前提のもとでの重複度込み根の個数不等式（<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref--> (3)）、および高い重複度を持つ$P(X)$の係数組$(A, B_0) \ne (0, 0)$の構成。
:::

もし$(A, B_0) \ne (0, 0)$から作った1変数多項式$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$が恒等零$P(X) = 0$になってしまったら、すべての点$x$で$(X - x)^m \mid 0$が自明に成り立つため、根の個数不等式$m N_\sigma \le \deg P$（<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref--> (3)）は適用できない。

実際、**$f(X)$が単根を持たない場合にはこの破綻が起こりうる**（恒等零になる例がある）。たとえば奇素数冪$q \ge 5$（よって$a = e = (q - 1)/2 \ge 2$）と$b \ge 2$に対し、平方因子を持つ$f(X) = X^2$をとってみよう。このとき$A(X, Y) := Y \ne 0$（$\deg_X A = 0 < a,\ \deg_Y A = 1 < b$）と$B_0(X, Y) := -X \ne 0$（$\deg_X B_0 = 1 < a,\ \deg_Y B_0 = 0 < b$）はどちらも非零で次数条件を満たすが、

$$
P(X) = X^q + (X^2)^{(q - 1)/2}(-X) = X^q - X^q = 0
$$

と打ち消し合って恒等零になる。ここで区別しておくべき点が1つある。$f(X)$が無平方（$d = \deg f \ge 1$）であれば拡大体における**すべての根が単根**になるが、以下の$P(X) \ne 0$の証明自体は**拡大体に単根が1個あれば十分**である。たとえば$f(X) = X^2(X - 1)$は無平方ではないものの$X = 1$という単根を持つため非零性の論法自体は成立する（ただし曲線$y^2 = f(x)$の滑らかさのためにも、一般定理では無平方性を仮定し、単根を1つも持たない$f(X) = X^2$のような反例を除外する）。

では、拡大体に単根$\alpha$があるとき、なぜ$P(X) \ne 0$が保証されるのだろうか。<!--ref:stepanov#sec-30-1|§{n}.1-->[§30.1](#sec-30-1)<!--/ref-->で作った$q = 5,\ f(X) = X,\ P(X) = (2X + 2X^5) + X^2 \cdot X$では、単根$\alpha = 0$の周りで第1項の指数$1, 5$の$5$で割った余りが$\{0, 1\}$、第2項の指数$3$の余りが$3 \in \{2, 3\}$に属して重ならなかった。

一般には$\alpha$は基礎体$\mathbb{F}_q$に入るとは限らない。たとえば$f(X) = X^2 + 2 \in \mathbb{F}_5[X]$は$\mathbb{F}_5$に根を持たない既約多項式である。しかし拡大体$K = \mathbb{F}_5[X]/(X^2 + 2)$に移れば根$\alpha$（$\alpha^2 = 3 \in \mathbb{F}_5$）が見つかり、新変数$T := X - \alpha$で$X = \alpha + T$とおくと

$$
X^5 = (\alpha + T)^5 = \alpha^5 + T^5 = 4\alpha + T^5
$$

のように標数$5$の加法性で$\alpha$と$T$が分離する。さらに$f(\alpha + T) = (\alpha + T)^2 + 2 = T(2\alpha + T)$となるため、$f(\alpha + T)^2 = T^2(2\alpha + T)^2$を**$T^2$で割った商$(2\alpha + T)^2$の定数項$4\alpha^2 = 2 \ne 0$が消えない**（すなわち$f(\alpha + T)^2$の$T = 0$における消滅次数はちょうど$2$である）。その結果、$A(\alpha + T, \alpha^5 + T^5)$が非零なら最小次数項の指数は$5$を法として$\{0, 1\}$に、第2項$f(\alpha + T)^2 B_0(\alpha + T, \alpha^5 + T^5)$が非零なら最小次数項の指数は$5$を法として$\{2, 3\}$に属し、互いに相殺できない。これを一般の$q,\ d$で定式化したのが次の補題である。

<a id="lem-30-2"></a>
> **補題 30.2（無平方多項式に対する補助多項式の非恒等零性）**
> 奇素数冪$q \ge 3$、$a = e := \frac{q - 1}{2}$、$b \ge 1$、および次数$d \ge 1$の無平方多項式$f \in \mathbb{F}_q[X]$を考える。2変数多項式$A, B_0 \in \mathbb{F}_q[X, Y]$において、各$F \in \{A, B_0\}$は$F = 0$または$\deg_X F < a$かつ$\deg_Y F < b$を満たし、さらに$(A, B_0) \ne (0, 0)$であるならば、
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

**証明.** **ステップ1（拡大体における$f$の単根$\alpha$の存在）.** $d = \deg f \ge 1$と既約分解の一意性（<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (2)）により、$f$は$\mathbb{F}_q[X]$においてモニックな既約因子$g(X)$（$\deg g \ge 1$）を持つ。<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (1)で構成した剰余体$K := \mathbb{F}_q[X]/(g(X))$（$\mathbb{F}_q$の有限拡大体）において、剰余類$\alpha := X + (g(X)) \in K$は$g(\alpha) = 0$したがって$f(\alpha) = 0$を満たす。

さらに$f$は無平方なので<!--ref:congruence-zeta#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-congruence-zeta-and-weil-rh.md#lem-28-1)<!--/ref-->より$\gcd(f, f') = 1$であり、多項式環のベズーの等式（<!--ref:finite-fields#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref--> (3)）から$u(X)f(X) + v(X)f'(X) = 1$を満たす$u, v \in \mathbb{F}_q[X]$が存在する。$K$で$X = \alpha$を代入すれば$v(\alpha)f'(\alpha) = 1$となるため、$f'(\alpha) \ne 0$すなわち$\alpha$は$f$の単根である（<!--ref:finite-fields#lem-26-3|第{n}章 補題 {n}.3-->[第26章 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref--> (2)）。

新しい不定元$T$に対し$X = \alpha + T$とおき、多項式$f(\alpha + T) \in K[T]$を$T$のべきで展開すると、$f(\alpha) = 0$かつ$T$の1次係数が$f'(\alpha) \ne 0$であるから、ある多項式$h(T) \in K[T]$を用いて

$$
f(\alpha + T) = T\,h(T), \qquad h(0) = f'(\alpha) \ne 0
$$

と書ける。よって$e$乗すると$f(\alpha + T)^e = T^e h(T)^e$であり、$K$は体ゆえ$h(0)^e = f'(\alpha)^e \ne 0$が成り立つ。

**ステップ2（平行移動と指数$i + qj$の分離）.** $K$は標数$p$の体かつ$q = p^r$なので、標数$p$の可換環$K[T]$に対する二項べき公式（<!--ref:finite-fields#lem-26-3|第{n}章 補題 {n}.3-->[第26章 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref--> (3)）により$(\alpha + T)^q = \alpha^q + T^q$が成り立つ。そこで2変数多項式環$K[T, Y_1]$において

$$
\begin{aligned}
\widetilde{A}(T, Y_1) &:= A(\alpha + T,\ \alpha^q + Y_1), \\
\widetilde{B}_0(T, Y_1) &:= B_0(\alpha + T,\ \alpha^q + Y_1)
\end{aligned}
$$

を定義する。係数体を$K$へ拡大して$A, B_0 \in \mathbb{F}_q[X, Y] \subset K[X, Y]$とみなせば、代入写像$K[X, Y] \to K[T, Y_1]$（$X \mapsto \alpha + T,\ Y \mapsto \alpha^q + Y_1$）は逆写像$T \mapsto X - \alpha,\ Y_1 \mapsto Y - \alpha^q$を持つ環同型であり、単項式$X^i Y^j \mapsto (\alpha + T)^i(\alpha^q + Y_1)^j$の展開から次数上界も保たれる。よって$(\widetilde{A}, \widetilde{B}_0) \ne (0, 0)$であり、各$\widetilde{F} \in \{\widetilde{A}, \widetilde{B}_0\}$は$\widetilde{F} = 0$または$\deg_T \widetilde{F} < a$かつ$\deg_{Y_1} \widetilde{F} < b$を満たす。

ここで$\widetilde{A}(T, Y_1) = \sum_{i=0}^{a-1}\sum_{j=0}^{b-1} \tilde{c}_{i,j} T^i Y_1^j$と書き、$Y_1 = T^q$を代入すると

$$
\widetilde{A}(T, T^q) = \sum_{i=0}^{a - 1}\sum_{j=0}^{b - 1} \tilde{c}_{i,j} T^{i + qj} \in K[T]
$$

を得る。この和に現れる指数$i + qj$（$0 \le i \le a - 1,\ 0 \le j \le b - 1$）を見ると、$0 \le i < a = \frac{q - 1}{2} < q$ゆえ、整数$i + qj$を$q$で割った商$j$と余り$i$はただ1通りに定まる。すなわち相異なる組$(i, j)$から得られる指数$i + qj$はすべて相異なる。したがって$\widetilde{A} \ne 0$ならば非零係数$\tilde{c}_{i,j}$を持つ項同士が同類項として相殺することはなく、$\widetilde{A}(T, T^q) \ne 0$である。さらに$T = 0$における消滅次数（最小次数項の指数）を$v_A := \operatorname{ord}_T\bigl(\widetilde{A}(T, T^q)\bigr)$とおけば、ある$0 \le i_A \le a - 1$により$v_A \equiv i_A \pmod q$となる。

まったく同様に、もし$\widetilde{B}_0 \ne 0$ならば$\widetilde{B}_0(T, T^q) \ne 0$であり、その$T = 0$における消滅次数$v_{B_0}$は$v_{B_0} \equiv i_B \pmod q$（$0 \le i_B \le a - 1$）を満たす。

**ステップ3（$\bmod\, q$での消滅次数の非重複と次数上界）.** 平行移動$X = \alpha + T$のもとで

$$
P(\alpha + T) = \widetilde{A}(T, T^q) + T^e h(T)^e \widetilde{B}_0(T, T^q) \in K[T]
$$

が成り立つ。$(\widetilde{A}, \widetilde{B}_0) \ne (0, 0)$よりまず片方が零の場合を確認する：$\widetilde{A} = 0$かつ$\widetilde{B}_0 \ne 0$のときは整域$K[T]$で$T^e h(T)^e \ne 0$かつ$\widetilde{B}_0(T, T^q) \ne 0$ゆえ$P(\alpha + T) \ne 0$であり、$\widetilde{A} \ne 0$かつ$\widetilde{B}_0 = 0$のときは$P(\alpha + T) = \widetilde{A}(T, T^q) \ne 0$である。

$\widetilde{A} \ne 0$かつ$\widetilde{B}_0 \ne 0$のときは、$h(0)^e \ne 0$より第2項$T^e h(T)^e \widetilde{B}_0(T, T^q)$も零ではなく、$T = 0$における消滅次数は$v_2 := e + v_{B_0}$となる。ところが$e = a = \frac{q - 1}{2}$および$0 \le i_B \le a - 1$より$e \le e + i_B \le e + a - 1 = q - 2 < q$であるから、$v_2$を$q$で割った余りは$I_2 := \{e, e + 1, \dots, e + a - 1\}$に属する。一方$v_A$を$q$で割った余り$i_A$は$I_1 := \{0, 1, \dots, a - 1\}$に属し、$a - 1 < e$ゆえ2つの剰余集合$I_1, I_2$は互いに素である<!--mn:mn-30-3-->。したがって$v_A \ne v_2$であり、$P(\alpha + T)$における$T^{\min(v_A, v_2)}$の係数は打ち消し合わず非零となるため、$P(\alpha + T) \ne 0$すなわち$P(X) \ne 0$が従う。

::: margin mn-30-3 | なぜa=e=(q-1)/2を選んだか | 2つの剰余集合$I_1, I_2$は互いに素である
$X = \alpha + T$とおいたあと、$\widetilde{A}(T, T^q)$と$f(\alpha + T)^e \widetilde{B}_0(T, T^q)$がそれぞれ非零の場合に限り消滅次数が定まり、その$q$で割った余りが重ならない2つの区間$I_1 = \{0, \dots, a - 1\}$と$I_2 = \{e, \dots, e + a - 1\}$に属します（$h(T)^e$の高次項があるため、$f(\alpha + T)^e \widetilde{B}_0(T, T^q)$のすべての項の指数がこの範囲に収まるわけではありません）。$\{0, \dots, q - 1\}$の中で$I_1$と$I_2$が重ならない最大幅の選択が$a = e = (q - 1)/2$（$a + e = q - 1$）です。
:::

最後に次数の上界は、$A(X, X^q) = \sum_{j=0}^{b-1} A_j(X) X^{qj}$の各非零項が次数$(a - 1) + q(b - 1)$以下、$f(X)^e B_0(X, X^q)$の各非零項が次数$ed + (a - 1) + q(b - 1)$以下であることから、$\deg P \le a - 1 + q(b - 1) + ed = D$を得る。$\blacksquare$

---

<a id="sec-30-4"></a>
## §30.4 二次指標和の平方根評価

::: prereq
### 二次指標和表示と根の個数不等式 | <!--ref:hasse-derivatives#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-3|定理 {n}.3-->[定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref-->
$N_1^{\mathrm{aff}} = q + S_1(f)$の表示、および非零多項式に対する重複度込み根の個数不等式（<!--ref:hasse-derivatives#thm-29-3|定理 {n}.3-->[定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref--> (3)）。

### 補助多項式の構成・非零性と次数上界 | <!--ref:stepanov#sec-30-1|§{n}.1-->[§30.1](#sec-30-1)<!--/ref-->・<!--ref:stepanov#thm-30-1|§{n}.2 定理 {n}.1-->[§30.2 定理 30.1](#thm-30-1)<!--/ref-->・<!--ref:stepanov#lem-30-2|§{n}.3 補題 {n}.2-->[§30.3 補題 30.2](#lem-30-2)<!--/ref-->
恒等式$\sigma S_1(f) = 2N_\sigma - q + Z$、条件$U > E$のもとでの高い重複度を持つ補助多項式の構成、および無平方条件のもとでの$P(X) \ne 0$と$\deg P \le D$。
:::

いよいよ<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->（重複度の存在）と<!--ref:stepanov#lem-30-2|補題 {n}.2-->[補題 30.2](#lem-30-2)<!--/ref-->（非零性と次数上界）を合わせて、奇標数の二重被覆に対する初等的な平方根評価を導こう。符号$\sigma = +1$と$\sigma = -1$に対して補助多項式$P_+(X),\ P_-(X)$を別々に構成すること、そして$q \in \{3, 5, 7\}$の小素数冪を自明評価で漏らさず処理することが要点である。

<a id="thm-30-2"></a>
> **定理 30.2（無条件：二次指標和とアフィン有理点個数の平方根評価）**
> 任意の奇素数冪$q \ge 3$と、次数$d \ge 1$の任意の無平方多項式$f \in \mathbb{F}_q[X]$に対して、二次指標和$S(f) := S_1(f) = \sum_{x \in \mathbb{F}_q} \chi_2(f(x))$および曲線$y^2 = f(x)$の$\mathbb{F}_q$-アフィン有理点個数$N_1^{\mathrm{aff}} = q + S_1(f)$（<!--ref:hasse-derivatives#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref--> (1)）は次を満たす：
>
> 1. **一般の釣り合い評価**
>    $a = e := \frac{q - 1}{2}$のもとで、整数$1 \le m < q$と$b \ge 1$が<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->の条件$U = 2ab > E = m(a + b - 1) + (d - 1)\frac{m(m - 1)}{2}$を満たすとき、$D := a - 1 + q(b - 1) + ed$、$B := 2\lfloor D/m\rfloor - q + d$、および$\mathbb{F}_q$内の$f$の根の個数$Z := R_0 = \#\{x \in \mathbb{F}_q : f(x) = 0\} \le d$に対し、
>
>    $$
>    \begin{aligned}
>    \lvert S_1(f)\rvert
>    &\le 2\left\lfloor \frac{D}{m}\right\rfloor - q + Z \\
>    &\le B = 2\left\lfloor \frac{D}{m}\right\rfloor - q + d \\
>    &\le \frac{2D}{m} - q + d.
>    \end{aligned}
>    $$
>
> 2. **一様な明示的平方根評価**
>    すべての奇素数冪$q \ge 3$と次数$d \ge 1$に対して一様に
>
>    $$
>    \bigl\lvert N_1^{\mathrm{aff}} - q\bigr\rvert = \lvert S_1(f)\rvert \le (8d + 6)\sqrt{q}
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:stepanov#sec-30-1|§{n}.1-->[§30.1](#sec-30-1)<!--/ref-->で確かめた通り、各符号$\sigma \in \{+1, -1\}$について$\sigma S_1(f) = 2N_\sigma - q + Z$が成り立つ。

そこで各符号$\sigma \in \{+1, -1\}$を固定するごとに、**$\sigma = +1$と$\sigma = -1$に対して別々に**<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->と<!--ref:stepanov#lem-30-2|補題 {n}.2-->[補題 30.2](#lem-30-2)<!--/ref-->を適用する。これにより、すべての$x \in \mathcal{X}_\sigma$において$(X - x)^m \mid P_\sigma(X)$を満たし、しかも$P_\sigma(X) \ne 0$かつ$\deg P_\sigma \le D$である多項式$P_\sigma(X) \in \mathbb{F}_q[X]$がそれぞれ構成される。非零多項式の重複度込み根の個数不等式（<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref--> (3)）により、

$$
m N_\sigma \le \deg P_\sigma \le D
$$

が成り立つ。$N_\sigma \in \mathbb{Z}_{\ge 0}$かつ$m \ge 1$ゆえ$N_\sigma \le \lfloor D/m\rfloor$である。また$f \ne 0$（$\deg f = d$）に同じく<!--ref:hasse-derivatives#thm-29-3|第{n}章 定理 {n}.3-->[第29章 定理 29.3](./ch29-character-sums-and-hasse-derivatives.md#thm-29-3)<!--/ref--> (3)を適用すれば$Z \le d$となるから、

$$
\begin{aligned}
\sigma S_1(f)
&= 2N_\sigma - q + Z \\
&\le 2\left\lfloor \frac{D}{m}\right\rfloor - q + Z \\
&\le 2\left\lfloor \frac{D}{m}\right\rfloor - q + d = B
\end{aligned}
$$

を得る。$\lvert S_1(f)\rvert = \max(S_1(f), -S_1(f))$および$\lfloor D/m\rfloor \le D/m$より(1)の不等式がすべて示された。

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

すなわち$\frac{q}{m} < \frac{3}{2}\sqrt{q}$が成り立つ。さらに$\delta \le 2d + \frac{5}{2}$より$2\delta + d - 1 \le 5d + 4$、また$d \le \frac{d}{3}\sqrt{q}$であり、$-\frac{d+3}{m} < 0$を落とすと、(1)の右辺から

$$
\begin{aligned}
\lvert S_1(f)\rvert
&\le \frac{2D}{m} - q + d \\
&< (5d + 4)\frac{3}{2}\sqrt{q} + \frac{d}{3}\sqrt{q} \\
&= \left(\frac{47}{6}d + 6\right)\sqrt{q} \le (8d + 6)\sqrt{q}
\end{aligned}
$$

が得られる。

次に**$q \in \{3, 5, 7\}$の場合**を確かめる。この範囲では三角不等式による自明評価$\lvert S_1(f)\rvert \le \sum_{x \in \mathbb{F}_q} \lvert\chi_2(f(x))\rvert = q - Z \le q$を用いるだけでよい。実際$q \le 7$かつ$d \ge 1$より

$$
\lvert S_1(f)\rvert \le q = \sqrt{q}\cdot\sqrt{q} \le \sqrt{7}\sqrt{q} < 3\sqrt{q} < 14\sqrt{q} \le (8d + 6)\sqrt{q}
$$

となるため、すべての奇素数冪$q \ge 3$と次数$d \ge 1$に対して結論が成立する。$\blacksquare$

ここで具体的な数値例を手で追って、<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref--> (1)のパラメータが実際にどう釣り合うかを確かめよう。素数$q = 1009$と次数$d = 3$の無平方多項式$f(X) = X^3 + 1 \in \mathbb{F}_{1009}[X]$をとる。推奨パラメータに従うと$a = e = 504$、$m = \lfloor\sqrt{1009}\rfloor = 31$、$b = \lceil 31/2\rceil + 2\cdot 3 + 2 = 24$となり、

$$
\begin{aligned}
U &= 2 \cdot 504 \cdot 24 = 24192, \\
E &= 31(504 + 24 - 1) + (3 - 1)\frac{31 \cdot 30}{2} = 17267
\end{aligned}
$$

から$U - E = 6925 > 0$となる。このとき多項式次数の上界は$D = 503 + 1009 \cdot 23 + 504 \cdot 3 = 25222$であり、<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref--> (1)の指標和上界は

$$
B = 2\left\lfloor\frac{25222}{31}\right\rfloor - 1009 + 3 = 2 \cdot 813 - 1009 + 3 = 620
$$

となる（$B/\sqrt{1009} \approx 19.52$であり、自明界$q = 1009$を下回る；一方、小さい$q$や広い$b$では$B > q$となることもある）。同じ$q = 1009,\ f(X) = X^3 + 1$に対する実際の二次指標和の値を直接数えると$Z = 3,\ N_+ = 472,\ N_- = 534,\ S_1 = -62$となり、確かに$\lvert S_1\rvert = 62 \le 620$に収まっている。

さらに$m = 31$を固定したまま、条件$U > E$が崩れないぎりぎりの最小値$b = 17$へ動かしてみよう。すると$U = 2 \cdot 504 \cdot 17 = 17136$、$E = 31(504 + 17 - 1) + 930 = 17050$となって$U - E = 86 > 0$が保たれ、次数上界は$D = 503 + 1009 \cdot 16 + 504 \cdot 3 = 18159$に下がる。その結果、指標和上界は

$$
B = 2\left\lfloor\frac{18159}{31}\right\rfloor - 1009 + 3 = 2 \cdot 585 - 1009 + 3 = 164
$$

（$B/\sqrt{1009} \approx 5.16$）まで大きく縮む。

このように$m$と$b$を動かしたとき、成立域$U > E$と指標和上界$B$がどう釣り合うかを、次の対話型図解で実際に試してみよう。

<a id="fig-30-01"></a>
::: figure fig-30-01 対話型図解 30.1：ステパノフ法のパラメータの釣り合い
奇素数$q$と$f(X) = X^d + 1$を選び、スライダーで重複度$m$と次数パラメータ$b$を動かして、上段左の成立条件$U > E$と上段右の指標和上界$B = 2\lfloor D/m\rfloor - q + d$および実測$\lvert S\rvert$の釣り合いを比べよう。既定例（$q = 1009, d = 3, m = 31, b = 24$）から「最小成立 b へ移動」を押すと$b = 17$（$B = 164$）へ縮み、さらに$m = 26, b = 14$（$B = 158$）を試したり$U \le E$側へ動かしたりして下段の読取値$D, B, B/\sqrt{q}, Z, N_+, N_-$の変化を確かめられる（有限個の例に対する数値確認であり、一般の証明は<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->・<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref-->による）。
:::

---

<a id="sec-30-5"></a>
## §30.5 拡大体での評価から鋭い境界へ

::: prereq
### べき級数の収束半径・一致の定理と極の留数 | <!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-3|定理 {n}.3-->[定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->
コーシー＝アダマールの公式による収束円板上の正則性、有限点穿孔後の連結性と一致の定理、極における発散、および有理型関数の対数微分$P_C'/P_C$が零点で非零の留数を持つこと。

### ベズーの等式・有限体の存在一意性と拡大体の包含条件 | <!--ref:finite-fields#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref-->・<!--ref:finite-fields#thm-26-2|§{n}.7 定理 {n}.2-->[§26.7 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->・<!--ref:frobenius-function-field#thm-27-1|第{n}章 §{n}.2 定理 {n}.1-->[第27章 §27.2 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref-->
多項式環のベズーの等式、任意の拡大体$\mathbb{F}_{q^n}$の存在一意性、および$\mathbb{F}_{q^n} \subseteq \mathbb{F}_{q^m} \iff n \mid m$。

### 二重被覆の射影モデル・無限遠点と合同ゼータ関数 | <!--ref:congruence-zeta#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-congruence-zeta-and-weil-rh.md#lem-28-1)<!--/ref-->・<!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->・<!--ref:congruence-zeta#prop-28-1|命題 {n}.1-->[命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->・<!--ref:congruence-zeta#thm-28-1|定理 {n}.1-->[定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->・<!--ref:congruence-zeta#thm-28-2|定理 {n}.2-->[定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->
$y^2 = f(x)$の滑らかな射影モデル$C$（種数$g = \lfloor(d - 1)/2\rfloor$）、無限遠点個数$N_n^\infty$、合同ゼータ関数$Z(C, u) = \frac{P_C(u)}{(1 - u)(1 - qu)}$の有理性と関数等式（<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->の引用範囲）、および定数倍平方根評価と曲線版RHの同値性。

### 拡大体の二次指標和と初等平方根評価 | <!--ref:hasse-derivatives#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref-->・<!--ref:stepanov#thm-30-2|§{n}.4 定理 {n}.2-->[§30.4 定理 30.2](#thm-30-2)<!--/ref-->
$N_n = q^n + S_n(f) + N_n^\infty$、および任意の奇素数冪上の無平方多項式に対する$\lvert S_1(f)\rvert \le (8d + 6)\sqrt{q}$。
:::

前節で得た評価$\lvert S_1(f)\rvert \le (8d + 6)\sqrt{q}$は、すでに平方根オーダー$\sqrt{q}$を捉えている。しかし$d = 3$（種数$g = 1$）の場合を見ても、定数$8d + 6 = 30$はハッセ＝ヴェイユ境界の鋭い定数$2g = 2$よりかなり大きい。実際、固定した$d \ge 3$に対して基礎体$\mathbb{F}_q$上で条件$U > E$と<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref--> (1)の粗い次数上界$D$をそのまま使う方法では、$q \to \infty$における一般評価の先頭定数を鋭い$2g$まで下げることはできない（<!--ex:stepanov#exr-30-3|問題 {n}.3-->[問題 30.3](../exercises/ex30.md#exr-30-3)<!--/ex-->）。

さらにアフィン点から射影曲線モデル$C$の有理点個数$N_n = q^n + S_n(f) + N_n^\infty$へ移ると、無限遠点の個数$N_n^\infty \in \{0, 1, 2\}$（<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->）が加わるため、$\lvert N_n^\infty - 1\rvert \le 1 \le q^{n/2}$だけの補正が生じる。その結果、指標和の定数$8d + 6$に無限遠点補正の$1$が足され、$\lvert N_n - (q^n + 1)\rvert \le (8d + 7)q^{n/2}$という粗い定数$8d + 7$が現れる。

では、どうしてこの粗い定数$8d + 7$をただの$2g$へ研ぎ澄ませるのだろうか。$d = 3,\ g = 1$（$8d + 7 = 31$）で仕組みを見てみよう。このとき<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->より$N_n - (q^n + 1) = -(\alpha_1^n + \alpha_2^n)$（$\alpha_1\alpha_2 = q$）と書ける。もし$n = 1$の評価$\lvert\alpha_1 + \alpha_2\rvert \le 31\sqrt{q}$だけしかなければ、たとえば$\lvert\alpha_1\rvert = 2\sqrt{q}$という「$\sqrt{q}$からの2倍のズレ」を否定できない。しかし<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref-->の定数$8d + 6$は**有限体の位数$q$に依らず、$f$の次数$d$のみに依存する**ため、各拡大体$\mathbb{F}_{q^n}$上でも同じ定数で$\lvert\alpha_1^n + \alpha_2^n\rvert \le 31 q^{n/2}$が成り立つ。すると仮に$\lvert\alpha_1\rvert = 2\sqrt{q}$なら$n = 6$の時点で

$$
\lvert\alpha_1^6 + \alpha_2^6\rvert \ge \bigl(2^6 - 2^{-6}\bigr)q^3 > 63\,q^3 > 31\,q^3
$$

となって矛盾してしまう。一般の種数$g \ge 1$では複数の複素数$\alpha_1^n, \dots, \alpha_{2g}^n$が互いに位相を打ち消し合う可能性もあるが、誤差を係数とするべき級数の収束半径と対数微分$R(u) = u P_C'(u)/P_C(u)$の極（分子$P_C(u)$の零点）の位置を比較し、さらに関数等式を合わせれば、どのような打ち消し合いがあってもすべての逆根を$\lvert\alpha_j\rvert = \sqrt{q}$へ閉じ込めることができる<!--mn:mn-30-4-->。

::: margin mn-30-4 | 拡大体での増幅の仕組み | すべての逆根を$\lvert\alpha_j\rvert = \sqrt{q}$へ閉じ込めることができる
すべての拡大次数$n \in \mathbb{N}$に対する一様評価$\lvert N_n - (q^n + 1)\rvert \le (8d + 7)q^{n/2}$に$n$乗根をとると、定数因子が$(8d + 7)^{1/n} \to 1$（$n \to \infty$）と消え去り、誤差の母関数の収束半径が$q^{-1/2}$以上であることが従います。これを有理関数$R(u) = u P_C'(u)/P_C(u)$の極（合同ゼータ関数の分子$P_C(u)$の零点）と突き合わせて上界$\lvert\alpha_j\rvert \le \sqrt{q}$を導き、さらに関数等式から下界$\lvert\alpha_j\rvert \ge \sqrt{q}$も得ることで、定数$8d + 7$が$2g$へ圧縮されます。
:::

以下、<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->の分子多項式$P(u)$は補助多項式$P(X)$と区別して$P_C(u)$と記す。

<a id="thm-30-3"></a>
> **定理 30.3（曲線版リーマン予想とハッセ＝ヴェイユ境界）**
> 奇素数冪$q \ge 3$と次数$d \ge 1$の無平方多項式$f \in \mathbb{F}_q[X]$が定める滑らかな射影曲線モデル$C/\mathbb{F}_q$（<!--ref:congruence-zeta#def-28-1|第{n}章 定義 {n}.1-->[第28章 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->、種数$g = \lfloor(d - 1)/2\rfloor$）について、次が成り立つ：
>
> 1. **全拡大体上の一様な平方根評価（<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->非依存）**
>    すべての$n \in \mathbb{N}$に対して$f$は$\mathbb{F}_{q^n}[X]$においても次数$d$の無平方多項式であり、
>
>    $$
>    \begin{aligned}
>    \bigl\lvert S_n(f)\bigr\rvert &\le (8d + 6)q^{n/2}, \\
>    \bigl\lvert N_n - (q^n + 1)\bigr\rvert &\le (8d + 7)q^{n/2}
>    \end{aligned}
>    $$
>
>    が成り立つ。
> 2. **曲線版リーマン予想と鋭いハッセ＝ヴェイユ境界（<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->に依存）**
>    合同ゼータ関数$Z(C, u) = \frac{P_C(u)}{(1 - u)(1 - qu)}$の分子$P_C(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$（$g = 0$のときは$P_C(u) = 1$）の各逆根$\alpha_j \in \mathbb{C}$はすべて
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
>
>    （とくに$n = 1$で$\lvert N_1 - (q + 1)\rvert \le 2g\sqrt{q}$）が成り立ち、さらに二次指標和についても、奇数$d = 2g + 1$のときは$\lvert S_n(f)\rvert \le (d - 1)q^{n/2}$、偶数$d = 2g + 2$のときは$\lvert S_n(f)\rvert \le (d - 2)q^{n/2} + 1$（いずれの場合も$\lvert S_n(f)\rvert \le (d - 1)q^{n/2}$）が成り立つ。

**証明.** **(1)** 任意の自然数$n \in \mathbb{N}$をとる。$f \in \mathbb{F}_q[X]$は$\mathbb{F}_q$上無平方ゆえ<!--ref:congruence-zeta#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-congruence-zeta-and-weil-rh.md#lem-28-1)<!--/ref-->より$\gcd(f, f') = 1$であり、ベズーの等式（<!--ref:finite-fields#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref--> (3)）から$u(X)f(X) + v(X)f'(X) = 1$を満たす$u, v \in \mathbb{F}_q[X] \subset \mathbb{F}_{q^n}[X]$が存在する。したがって$f$と$f'$は拡大体上の多項式環$\mathbb{F}_{q^n}[X]$においても次数1以上の共通因子を持てず（もし$h^2 \mid f$かつ$\deg h \ge 1$なら$h \mid f$かつ$h \mid f'$より$h \mid 1$となって矛盾）、$f$はやはり次数$d$の無平方多項式である。$Q := q^n \ge 3$は奇素数冪であるから、$(\mathbb{F}_Q, f)$に対して<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref--> (2)をそのまま適用でき、

$$
\bigl\lvert S_n(f)\bigr\rvert \le (8d + 6)\sqrt{Q} = (8d + 6)q^{n/2}
$$

を得る（ここまでは<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->の曲線モデルや合同ゼータに依らず成立する）。さらに<!--ref:congruence-zeta#def-28-1|第{n}章 定義 {n}.1-->[第28章 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->と<!--ref:hasse-derivatives#thm-29-1|第{n}章 定理 {n}.1-->[第29章 定理 29.1](./ch29-character-sums-and-hasse-derivatives.md#thm-29-1)<!--/ref--> (1), (2)より$N_n = q^n + S_n(f) + N_n^\infty$であり、<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->から$N_n^\infty \in \{0, 1, 2\}$すなわち$\lvert N_n^\infty - 1\rvert \le 1 \le q^{n/2}$が成り立つ。ゆえに三角不等式より

$$
\begin{aligned}
\bigl\lvert N_n - (q^n + 1)\bigr\rvert
&= \bigl\lvert S_n(f) + (N_n^\infty - 1)\bigr\rvert \\
&\le (8d + 6)q^{n/2} + 1 \\
&\le (8d + 7)q^{n/2}
\end{aligned}
$$

がすべての$n \in \mathbb{N}$について成立する。

**(2)** まず**低次数$d = 1, 2$（すなわち$g = \lfloor(d - 1)/2\rfloor = 0$）の場合**を確認しよう。$g = 0$のときは$P_C(u) = 1$（逆根は存在しない）であり、<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref--> (4)より$N_n = q^n + 1$、すなわち$\lvert N_n - (q^n + 1)\rvert = 0 = 2g\,q^{n/2}$が直ちに成り立つ。このとき$S_n(f) = -(N_n^\infty - 1)$となり、$d = 1$なら<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->より$N_n^\infty = 1$ゆえ$S_n(f) = 0$（$\le (1 - 1)q^{n/2}$）、$d = 2$なら$N_n^\infty \in \{0, 2\}$ゆえ$\lvert S_n(f)\rvert = 1 \le (2 - 2)q^{n/2} + 1 \le q^{n/2}$が成り立つ。

次に**$d \ge 3$（すなわち$g \ge 1$）の場合**を証明する。(1)の評価はすべての$n \in \mathbb{N}$で$\lvert N_n - (q^n + 1)\rvert \le (8d + 7)q^{n/2}$を与えるから、<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->の同値条件をそのまま適用することもできるが、ここで有理関数の極を通じた機構を直接書き下しておこう。

複素変数$u \in \mathbb{C}$に対してべき級数

$$
F(u) := \sum_{n=1}^{\infty} \bigl(N_n - (q^n + 1)\bigr)u^n
$$

を考える。(1)の評価より$n \ge 1$に対して係数は$\lvert N_n - (q^n + 1)\rvert^{1/n} \le (8d + 7)^{1/n}\sqrt{q}$を満たし、$\lim_{n \to \infty}(8d + 7)^{1/n} = 1$であるから、上極限は$\limsup_{n \to \infty}\lvert N_n - (q^n + 1)\rvert^{1/n} \le \sqrt{q}$となる。したがってコーシー＝アダマールの公式とべき級数の正則性（<!--ref:complex-powers#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->、<!--ref:complex-powers#thm-5-3|定理 {n}.3-->[定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->）により、$F(u)$の収束半径は少なくとも$q^{-1/2}$以上であり、開円板$D(0, q^{-1/2})$上で正則関数を定める。

一方、<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref--> (1), (3)より$P_C(0) = 1$かつ$\deg P_C = 2g$（最高次係数$q^g \ne 0$）であるため、$P_C(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$の逆根$\alpha_1, \dots, \alpha_{2g}$および$P_C(u)$の零点はすべて$0$ではない。そこで$P_C(u)$の相異なる零点を$u_1, \dots, u_s \in \mathbb{C}^\times$、各$u_i$の重複度を$m_i \in \mathbb{N}$（$\sum_{i=1}^s m_i = 2g$）とおき、$r_0 := \min\bigl(q^{-1/2},\, \min_{1 \le i \le s}\lvert u_i\rvert\bigr) > 0$と定める。<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref--> (4)より$N_n - (q^n + 1) = -\sum_{j=1}^{2g}\alpha_j^n = -\sum_{i=1}^s m_i u_i^{-n}$が成り立つから、開円板$D(0, r_0)$上で各幾何級数を項別に加えて

$$
\begin{aligned}
F(u)
&= -\sum_{n=1}^{\infty}\left(\sum_{i=1}^{s} m_i u_i^{-n} u^n\right) \\
&= -\sum_{i=1}^{s} \frac{m_i u_i^{-1} u}{1 - u_i^{-1} u} \\
&= u\frac{P_C'(u)}{P_C(u)} =: R(u)
\end{aligned}
$$

が成り立つ。右辺の有理型関数$R(u) = u\frac{P_C'(u)}{P_C(u)}$について、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->より各零点$u_i$において$P_C'/P_C$は留数$m_i$の1位の極を持ち、したがって$R(u)$は$u_i$において**留数$m_i u_i \ne 0$の1位の極**を持つ（相異なる零点のあいだで極が相殺することはない）。

今$F(u)$は$D(0, q^{-1/2})$上で正則であり、空でない開円板$D(0, r_0) \subset D(0, q^{-1/2})$上で$R(u)$と一致している。もし$D(0, q^{-1/2})$内に$R(u)$の極$u_i$が存在すれば、有限個の点を除いた穿孔領域$D(0, q^{-1/2}) \setminus \{u_1, \dots, u_s\}$は<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (1)により連結であり、その上で一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）から$F(u) = R(u)$が保たれ、<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (2)より$u \to u_i$で$\lvert F(u)\rvert = \lvert R(u)\rvert \to +\infty$となって$F$の$u_i$での正則性に矛盾する。ゆえにすべての$1 \le i \le s$に対して$\lvert u_i\rvert \ge q^{-1/2}$、すなわち各逆根$\alpha_j$（$1 \le j \le 2g$）に対して

$$
\lvert\alpha_j\rvert \le \sqrt{q} \qquad (1 \le j \le 2g)
$$

が従う。

さらに<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref--> (3)の関数等式による逆根の対称性から、各$\alpha_j$に対して$q/\alpha_j$も再び逆根の集合$\{\alpha_1, \dots, \alpha_{2g}\}$に属する。したがって$q/\alpha_j$にも同じ上界$\lvert q/\alpha_j\rvert \le \sqrt{q}$が適用でき、$\lvert\alpha_j\rvert \ge \sqrt{q}$を得る。上下の不等式を合わせて、すべての$1 \le j \le 2g$で$\lvert\alpha_j\rvert = \sqrt{q}$が確定する。

これを$N_n - (q^n + 1) = -\sum_{j=1}^{2g}\alpha_j^n$に代入して三角不等式をとれば、

$$
\begin{aligned}
\bigl\lvert N_n - (q^n + 1)\bigr\rvert
&\le \sum_{j=1}^{2g} \lvert\alpha_j\rvert^n \\
&= 2g\,q^{n/2}
\end{aligned}
$$

が得られる。最後に$S_n(f) = \bigl(N_n - (q^n + 1)\bigr) - (N_n^\infty - 1)$を用いると、奇数$d = 2g + 1$のときは<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->より$N_n^\infty = 1$ゆえ

$$
\bigl\lvert S_n(f)\bigr\rvert = \bigl\lvert N_n - (q^n + 1)\bigr\rvert \le 2g\,q^{n/2} = (d - 1)q^{n/2}
$$

であり、偶数$d = 2g + 2$のときは$\lvert N_n^\infty - 1\rvert = 1$ゆえ

$$
\bigl\lvert S_n(f)\bigr\rvert \le 2g\,q^{n/2} + 1 = (d - 2)q^{n/2} + 1 \le (d - 1)q^{n/2}
$$

となる。$\blacksquare$

### なぜ有限体の式をそのまま整数へ移植できないのか——関数体と数体の構造比較

<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->から<!--ref:stepanov#thm-30-3|定理 {n}.3-->[定理 30.3](#thm-30-3)<!--/ref-->までのステパノフ法の骨組みは、次の3段階に整理できる。

1. **高い重複度を持つ補助構成**
   線形代数の次元比較$U > E$により、対象点の集合のすべてで$m \approx \sqrt{q}$重の消失条件を満たす補助多項式の組$(A, B_0) \ne (0, 0)$を作る。
2. **非恒等零性の保証**
   その補助多項式$P(X)$が恒等零に潰れないことを、標数$p$の$q$乗加法性と無平方条件の単根展開による$\bmod\, q$次数分離で保証する。
3. **上下界の結合と拡大体での増幅**
   $m N_\sigma \le \deg P$から平方根評価を導き、すべての拡大体$\mathbb{F}_{q^n}$上の無条件評価を$R(u) = u P_C'(u)/P_C(u)$の極（合同ゼータ関数の分子$P_C(u)$の零点）と比較して逆根の上界を得て、さらに関数等式から下界も得ることで定数因子を$2g$へ削ぎ落とす。

では、本書の最終目標である本家のリーマン予想（整数$\mathbb{Z}$上の$\zeta(s)$）にも、本章の多項式$A(X, X^q) + f(X)^e B_0(X, X^q)$の議論をそのまま持ち込むことはできるだろうか。結論から言えば、**有限体上の多項式環$\mathbb{F}_q[X]$や$\bmod\, p$の式を、そのまま大域的な整数環$\mathbb{Z}$上のリーマンゼータ関数へ移植することはできない**。主な障壁は次の4点にある。

<a id="table-30-1"></a>

| 比較項目 | 有限体上の多項式環（$\mathbb{F}_q[X]$） | 整数の世界（$\mathbb{Z}$・$\mathbb{Q}$） | 整数上での構造的障壁 |
| :--- | :--- | :--- | :--- |
| 基礎の対称性 | $q$乗写像$x \mapsto x^q$（$(u + v)^q = u^q + v^q$かつ基礎体上で$x^q = x$） | 不分岐素点のフロベニウスはあるが、$q > 1$で整数環の$q$乗写像は加法的でない | 整数環での$q$乗の加法性と有限体の点の一律な関係式$x^q = x$が失われる |
| 高い重複度の作り方 | ハッセ微分$D^{(k)}P(x) = 0$と$(X - x)^m \mid P$ | 標数$0$の多項式にも微分はあるが素数の集まりを1つの多項式次数で束ねられない | 多項式次数ではなく素イデアル冪による可除性等の別機構が必要 |
| 非零性と下界の保証 | 単根$\alpha$での$(\alpha + T)^q = \alpha^q + T^q$と$\bmod\, q$次数分離で$P \ne 0$を保証 | 標数$0$の環では$q$乗の分離恒等式が成立しない | 非零性（線形独立性）の根拠と、算術的可除性に基づく大きさの下界が別途必要 |
| ゼータ関数の形 | 多項式分子$P_C(u)$（有限次数$2g$）と拡大体族$\mathbb{F}_{q^n}$（$n \mid m$で入れ子） | 超越的整関数$\xi(s)$（無限個の非自明零点） | 種数固定のまま基礎体を拡大して$R(u)$の極（$P_C$の零点）と関数等式で挟む仕組みがない |

標数$0$の多項式にも微分は存在し、代数体でも不分岐素点ごとにフロベニウスは存在する。それにもかかわらず整数環$\mathbb{Z}$上で同じ手法が動かないのは、まず$q > 1$のとき$\mathbb{Z}$では$(1 + 1)^q = 2^q \ne 2 = 1^q + 1^q$となるように**整数環の$q$乗写像が加法的でなく、有限体の全点が満たす$x^q = x$という一律の関係も失われる**ためである。

また多項式環$\mathbb{F}_q[X]$では単根展開の非重複性が$P \ne 0$（非零性）を導き、次数上界との比較が点数評価へ直結したのに対し、整数上の構成では対象が零でないことと、素数冪の整除性など算術的可除性から導かれる大きさの下界とを混同せずに別立てで証明する必要がある。

さらに$\mathbb{F}_{q^n}$は$n \mid m$のときに限り$\mathbb{F}_{q^n} \subseteq \mathbb{F}_{q^m}$と入れ子になる拡大体族であり、固定した種数$g$の曲線に対して全$n \in \mathbb{N}$の評価を$R(u) = u P_C'(u)/P_C(u)$の極（分子$P_C(u)$の零点）と比較して上界を得て、さらに関数等式で下界も導く<!--ref:stepanov#thm-30-3|定理 {n}.3-->[定理 30.3](#thm-30-3)<!--/ref--> (2)の増幅機構は、$\mathbb{Q}$上の$\zeta(s)$にはそのままの対応物がない。

それでも、「高い可除性を備えた有限次元の補助構成を作り、解析的な上界と算術的な非零・下界を組み合わせて平方根スケールの評価を引き出す」という設計思想自体は形を変えて後続の章へ引き継がれる（なお閉点とフロベニウスの対応については<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch-->で案内する）。

::: tip ここを覚えておこう（後の章への伏線）：次章の片側帰着と第V部への展望
本章で完結したステパノフ法は、続く第IV部後半および第V部への道標です。

1. **次章での帰着**
   まず<!--ch:smoothed-reduction-->[第31章](./ch31-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では、平滑化素数冪和の残差$G(x)$について、十分大きいすべての$x$で上界が成り立つ場合にランダウの定理を使います。長い区間が飛び飛びに現れる場合には、高階微分による積分の集中を用います。後者の論法により、「各$\frac{1}{2} < \theta < 1$に対して定数$C_\theta > 0$が存在し、任意に大きな$Y$について区間$[Y, Y^{3/2}]$内のすべての$x$で平滑化素数冪和の残差$G(x) \le C_\theta x^\theta$が成り立てば、リーマン予想が従う」ことを証明します（なお短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)では別の量$R_q(x)$を各$d$について十分大きいすべての$x$で評価します）。
2. **第V部の予告（[`[Alp26]`](../references/bibliography.md#bib-alp26)・[`[Ser26]`](../references/bibliography.md#bib-ser26)）**
   <!--ch:number-fields..main-inequality-->[第35章](../outline.md#ch-number-fields)〜[第44章](../outline.md#ch-main-inequality)<!--/ch-->で扱う2026年の証明では、有限体の補助多項式の代わりに、**(A) 短い整形式が張る格子の指数の上界**、**(B) 平行移動像からの独立列の確保**、および **(C) 算術的な整除性を通じたグラム行列式の下界**の3つを組み合わせて片側上界を導きます。
:::

---

<a id="sec-30-6"></a>
## §30.6 演習問題

ステパノフ法の補助構成・無平方条件の役割・基礎体評価での粗い定数の限界・ハッセ＝ヴェイユ境界の等号達成を自分の手で確かめるため、4問を用意した。ヒントと解答は<!--ex:stepanov|演習問題ページ-->[演習問題ページ](../exercises/ex30.md)<!--/ex-->を参照せよ。

1. **問題 30.1（具体計算・検証｜★★☆）**
   $\mathbb{F}_7$上の$f(X) = X$に対し、重複度$m = 2$で非零平方元集合$\mathcal{X}_+$と非平方元集合$\mathcal{X}_-$それぞれに対応する補助多項式$P_+(X),\ P_-(X)$を構成し、因数分解によって2重根を確かめる（<!--ex:stepanov#exr-30-1|問題 {n}.1-->[問題 30.1](../exercises/ex30.md#exr-30-1)<!--/ex-->）。
2. **問題 30.2（証明・反例｜★★☆）**
   無平方仮定を外した$f(X) = g(X)^2$における指標和の増大と、非零の$(A, B_0)$から恒等零$P(X) = 0$が生じる仕組みを確認する（<!--ex:stepanov#exr-30-2|問題 {n}.2-->[問題 30.2](../exercises/ex30.md#exr-30-2)<!--/ex-->）。
3. **問題 30.3（評価・構造解析｜★★★）**
   固定した$d \ge 3$に対し、基礎体$\mathbb{F}_q$上で次元条件$U > E$と<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref--> (1)の粗い次数上界$D$をそのまま用いる方法では、$q \to \infty$の一般上界の先頭定数が$2\sqrt{d(d - 1)} > 2g$を下回れないことを示し、拡大体増幅の意味を検証する（<!--ex:stepanov#exr-30-3|問題 {n}.3-->[問題 30.3](../exercises/ex30.md#exr-30-3)<!--/ex-->）。
4. **問題 30.4（計算・応用｜★★☆）**
   $q \equiv 2 \pmod 3$を満たす奇素数冪$q$における曲線$y^2 = x^3 + 1$の有理点個数$N_1, N_2$と合同ゼータ関数の分子$1 + qu^2$を求め、ハッセ＝ヴェイユ境界の等号達成を確認する（<!--ex:stepanov#exr-30-4|問題 {n}.4-->[問題 30.4](../exercises/ex30.md#exr-30-4)<!--/ex-->）。

---

<a id="col-30-01"></a>
::: info 章末余白コラム：ステパノフとボンビエリ——補助多項式による初等的証明の展開
#### 1. 補助多項式法とステパノフの1969年論文

多数の条件を満たす補助多項式を作り、消滅の度合いと次数の上界を比べる手法は、本書では実数の有理数近似を扱うディオファントス近似と共通する発想の比較対象として理解できる。

1969年、**セルゲイ・ステパノフ**（Sergei Stepanov）は、代数幾何の高度なコホモロジー理論を用いることなく、多項式環と微分操作だけを用いて**有限素体$\mathbb{F}_p$**上の超楕円曲線型の方程式$y^2 = f(x)$に対する有理点個数の平方根評価を与えた（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)）。その後、高階微分によるこの発想は**W. シュミット**（Wolfgang Schmidt）によって一般の曲線へ拡張された。

#### 2. ボンビエリの1973年ブルバキ講演と本章の再構成

続いて1973年6月に講演され、1974年に刊行された**エンリコ・ボンビエリ**（Enrico Bombieri）のブルバキ・セミナー講演録（Exposé 430、[`[Bom1973]`](../references/bibliography.md#bib-bom1973), pp. 234–235）は、ステパノフの特殊例とW. シュミットによる一般の場合を紹介したうえで、同じ補助構成の発想を用いながらも微分や高階微分を避け、関数体上のリーマン＝ロッホ空間によって一般の有限体$\mathbb{F}_q$上の滑らかな射影曲線に対するハッセ＝ヴェイユ境界を簡潔に証明した。

このように歴史的には微分を用いる先行手法（ステパノフ、W. シュミット）と、微分を避けるボンビエリの講演での議論が区別される。本章の<!--ref:stepanov#thm-30-1|定理 {n}.1-->[定理 30.1](#thm-30-1)<!--/ref-->および<!--ref:stepanov#thm-30-2|定理 {n}.2-->[定理 30.2](#thm-30-2)<!--/ref-->で扱った2ブロック形$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$と明示パラメータ$b = \lceil m/2\rceil + 2d + 2$、一様定数$(8d + 6)\sqrt{q}$までの定式化は、リーマン＝ロッホの定理を仮定せず学部線形代数と1変数多項式のハッセ微分だけで完結するように組んだ**本書の初等的再構成**である。一方、定数を$2g$へ精密化する<!--ref:stepanov#thm-30-3|定理 {n}.3-->[定理 30.3](#thm-30-3)<!--/ref--> (2)は、<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->で引用した滑らかな射影曲線モデルおよび合同ゼータ関数の有理性・関数等式（<!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->）に依存する。
:::
