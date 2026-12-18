# 第<!--chnum:congruence-zeta-->38<!--/chnum-->章 合同ゼータの関数等式と曲線版リーマン予想——平方根誤差との同値性

<!--ch:closed-points-euler-product-->[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->では、$\mathbb{F}_5$上の楕円曲線$E\colon y^2 = x^3 + x + 1$の有理点を手で数え、$N_1 = \#E(\mathbb{F}_5) = 9$に続けて、$2$次拡大体$\mathbb{F}_{25}$を構成して$N_2 = \#E(\mathbb{F}_{25}) = 27$を求めた。ところが基礎体$\mathbb{F}_5$上の楕円曲線（種数$g = 1$）であることさえ分かっていれば、実はこの$27$は、拡大体を作らずに$9$だけから予言でき、その先の$N_3, N_4, \dots$まですべて一意に定まるのである。

なぜ一般の種数$g$でも最初の$g$項だけから、すべての拡大体$\mathbb{F}_{q^n}$上の有理点個数$N_n$が定まるのか。そして主項$q^n + 1$からの誤差$N_n - (q^n + 1)$が平方根スケール$q^{n/2}$に収まることは、なぜゼータ関数の非自明零点が臨界線$\operatorname{Re}(s) = \frac{1}{2}$上に並ぶことと厳密に同値になるのか。この$2$つの問いを解くことが、第VII部「曲線で平方根誤差を作る」の目標である**ヴェイユ予想の特別な場合**（曲線版リーマン予想）の証明へとつながっていく。

対象とするのは、奇素数冪$q$の有限体$\mathbb{F}_q$上で無平方非定数多項式$f(x)$が定める二重被覆$C\colon y^2 = f(x)$の滑らかな射影モデル（<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->）である。これまでに<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->で無限遠点の個数分類を確立し、前章で点個数列$\{N_n\}_{n=1}^\infty$を束ねる**合同ゼータ関数**$Z(C, u) := \exp\bigl(\sum_{n=1}^\infty \frac{N_n}{n}u^n\bigr)$（<!--ref:closed-points-euler-product#def-37-1|第{n}章 §{n}.1 定義 {n}.1-->[第37章 §37.1 定義 37.1](./ch37-rational-points-and-congruence-euler-product.md#def-37-1)<!--/ref-->）ならびに閉点の軌道分解とオイラー積（<!--ref:closed-points-euler-product#lem-37-1|§{n}.2 補題 {n}.1-->[§37.2 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref-->）を得た。本章の<!--ref:congruence-zeta#sec-38-1|§{n}.1-->[§38.1](#sec-38-1)<!--/ref-->では、有理性と関数等式を出発点に、分子多項式$P(u)$の次数$2g$・整数係数・逆根の対とニュートンの恒等式（<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref-->）を証明する。

続く<!--ref:congruence-zeta#sec-38-2|§{n}.2-->[§38.2](#sec-38-2)<!--/ref-->では$E$の$N_1 = 9$から$N_2 = 27$が再現されることを検算して複素変数$s$での極・零点を$\zeta(s)$と対照し、<!--ref:congruence-zeta#sec-38-3|§{n}.3-->[§38.3](#sec-38-3)<!--/ref-->で曲線版リーマン予想・ハッセ＝ヴェイユ境界・$n$に依らない定数$C_0$の平方根誤差という$3$条件の同値性（<!--ref:congruence-zeta#thm-38-2|定理 {n}.2-->[定理 38.2](#thm-38-2)<!--/ref-->）を証明する。この同値性により、粗い定数の平方根評価さえ全拡大体で示せば、ヴェイユ予想の特別な場合が直ちに従う。

一般の滑らかな射影幾何学的既約曲線でも、点個数による同じゼータ表示と有理性・関数等式が揃えば同値性の論法自体は同様に働くが、本書で標数$2$を含む一般論まで証明するわけではない。次章以降（<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->のハッセ微分・<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->の補助多項式・<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->のステパノフ法）で実際の誤差評価を証明する対象に奇標数の二重被覆$y^2 = f(x)$を選ぶのは、無限遠点を別に扱えば各$x \in \mathbb{F}_{q^n}$上のアフィン点が$0, 1, 2$個となり、$1$からのずれを二次指標$1$個で読めるからである。この仕組みにより、リーマン＝ロッホの空間を使わずに点数の評価を$1$変数補助多項式の高い消失へ直結できる。

---

<a id="sec-38-1"></a>
## §38.1 有理性・関数等式と分子多項式

::: prereq
### 正則関数の微分法則・項別微分・係数一意性と複素対数 | <!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->・<!--ref:complex-powers#thm-6-3|§{n}.3 定理 {n}.3-->[§6.3 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->・<!--ref:complex-powers#thm-6-4|§{n}.4 定理 {n}.4-->[§6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->
積・合成の微分法則、べき級数展開におけるテイラー係数の一意性、および複素対数のべき級数展開。

### ローラン展開の一意性と代数学の基本定理 | <!--ref:residues#thm-9-1|第{n}章 §{n}.1 定理 {n}.1-->[第9章 §9.1 定理 9.1](./ch09-laurent-series-and-residues.md#thm-9-1)<!--/ref-->・<!--ref:argument-products#thm-10-2|第{n}章 §{n}.3 定理 {n}.2-->[第10章 §10.3 定理 10.2](./ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->
円環領域上のローラン係数の一意性と、複素多項式の根分解。

### リーマンの対称形関数等式と射影直線のゼータ関数 | <!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->
$\xi(s) = \xi(1 - s)$の鏡像対称性と、$Z_{\mathbb{P}^1}(u) = \frac{1}{(1 - u)(1 - qu)}$の明示式。

### 滑らかな射影モデル・合同ゼータ関数と閉点展開の整数性 | <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:closed-points-euler-product#def-37-1|第{n}章 §{n}.1 定義 {n}.1-->[第37章 §37.1 定義 37.1](./ch37-rational-points-and-congruence-euler-product.md#def-37-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref-->
$C$の滑らかな射影幾何学的既約性、$Z(C, u)$の$D(0, \frac{1}{q})$上での正則性、$Z(C, 0) = 1$、およびべき級数係数の整数性。
:::

無限級数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$は複素平面へ延長されたあとも超越関数であり続け、無限個の非自明零点を抱えていた（<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）。これに対し、有限体上の曲線$C/\mathbb{F}_q$の合同ゼータ関数$Z(C, u)$は、無限個の情報$\{N_n\}_{n=1}^\infty$を束ねながら**$u$の有理関数**へと閉じる。

まず種数$g = 0$の射影直線$\mathbb{P}^1$（すべての$n \in \mathbb{N}$で$N_n = q^n + 1$）で確かめよう。$\lvert u\rvert < \frac{1}{q}$のとき、べき級数$-\operatorname{Log}(1 - w) = \sum_{n=1}^\infty \frac{w^n}{n}$（$\lvert w\rvert < 1$）を用いると、

$$
\begin{aligned}
\sum_{n=1}^\infty \frac{q^n + 1}{n} u^n
&= \sum_{n=1}^\infty \frac{u^n}{n} + \sum_{n=1}^\infty \frac{(qu)^n}{n} \\
&= -\operatorname{Log}(1 - u) - \operatorname{Log}(1 - qu)
\end{aligned}
$$

となるため、指数をとれば<!--ref:frobenius-function-field#prop-35-1|第{n}章 §{n}.3 命題 {n}.1-->[第35章 §35.3 命題 35.1](./ch35-frobenius-and-polynomial-zeta.md#prop-35-1)<!--/ref-->の式

$$
Z(\mathbb{P}^1, u) = \frac{1}{(1 - u)(1 - qu)}
$$

が再現される。この有理式に$u \mapsto \frac{1}{qu}$を代入すると、

$$
\begin{aligned}
Z\!\left(\mathbb{P}^1, \frac{1}{qu}\right)
&= \frac{1}{\left(1 - \dfrac{1}{qu}\right)\left(1 - \dfrac{1}{u}\right)} \\
&= \frac{q u^2}{(qu - 1)(u - 1)} \\
&= q u^2 Z(\mathbb{P}^1, u)
\end{aligned}
$$

という対称関係が成り立つ。$u = q^{-s}$と置けば変換$u \mapsto \frac{1}{qu}$は$q^{-s} \mapsto q^{s - 1}$すなわち$s \mapsto 1 - s$の反転（<!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->）に相当する。

一般の種数$g \ge 0$を持つ滑らかな射影幾何学的既約曲線$C/\mathbb{F}_q$では、この有理性と関数等式がリーマン＝ロッホの定理を用いて証明される。奇素数冪$q$の有限体$\mathbb{F}_q$上の無平方非定数多項式$f(x)$に対する二重被覆$y^2 = f(x)$の射影モデル$C$（<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->）は、<!--ref:curve-models-zeta#sec-36-2|第{n}章 §{n}.2-->[第36章 §36.2](./ch36-curves-and-closed-points.md#sec-36-2)<!--/ref-->の定義 36.1 直後で整理・証明したとおり、種数$g = \lfloor(\deg f - 1)/2\rfloor$の滑らかな射影モデル（[`[Poo06]`](../references/bibliography.md#bib-poo06) §2.8.1）であり、かつ任意の拡大体上で既約（幾何学的既約）であるから、この条件を満たす。本書ではリーマン＝ロッホの定理の証明には立ち入らず、**セーレン・ハーヴェ・ハンセン**（Søren Have Hansen）の解説書 *Rational Points on Curves over Finite Fields* の Theorem 2.4（[`[Han96]`](../references/bibliography.md#bib-han96)）をこの曲線$C$に適用して次の**$2$つの性質**を用い、曲線版リーマン予想は仮定しない。

1. **有理性**
   種数$g \in \mathbb{Z}_{\ge 0}$の有限体$\mathbb{F}_q$上の滑らかな射影幾何学的既約曲線$C$に対して、ある多項式$P(u) \in \mathbb{C}[u]$が存在し、$D(0, \frac{1}{q})$上で

   $$
   Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}
   $$

   が成り立つ（これにより$Z(C, u)$は$\mathbb{C}$全体上の有理関数へ有理型接続される）。
2. **関数等式**
   有理関数としての恒等式

   $$
   Z\!\left(C, \frac{1}{qu}\right) = q^{1 - g} u^{2 - 2g} Z(C, u)
   $$

   が成り立つ。

この有理性表示と関数等式さえあれば、分子$P(u)$の次数が$2g$であること、係数がすべて整数であること、逆根が積$q$の対になること、そして$N_n$と$P(u)$の係数を結ぶニュートンの恒等式は、すべて**既習の複素解析と代数の道具から直接証明できる**<!--mn:mn-38-1-->。

::: margin mn-38-1 | リーマン＝ロッホの役割と本節の証明 | 既習の複素解析と代数の道具から直接証明できる
リーマン＝ロッホの定理から有理性と関数等式を導く部分はハンセンに譲ります。一方、分子$P(u)$の諸性質や<!--ref:congruence-zeta#sec-38-3|§{n}.3-->[§38.3](#sec-38-3)<!--/ref-->の同値性は、複素解析と代数に<!--ref:closed-points-euler-product#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (3)の非負整数性を合わせて本書で証明します。
:::

実際、<!--ch:closed-points-euler-product-->[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->の楕円曲線$E/\mathbb{F}_5$（$q = 5,\ g = 1$）で得た展開$Z(E, u) = 1 + 9u + 54u^2 + \cdots$に分母$(1 - u)(1 - 5u) = 1 - 6u + 5u^2$を掛けてみると、

$$
(1 - 6u + 5u^2)(1 + 9u + 54u^2 + \cdots) = 1 + (9 - 6)u + (54 - 54 + 5)u^2 + \cdots = 1 + 3u + 5u^2 + \cdots
$$

となり、定数項$1$と$u^2$の係数$q^g = 5$が現れる。なぜ高次の項がすべて消えて次数ちょうど$2g$の整数係数多項式へ閉じるのかを、一般の曲線に対して証明しよう。

<a id="thm-38-1"></a>
> **定理 38.1（分子多項式$P(u)$の次数・整数係数・逆根の対とニュートンの恒等式）**
> <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->の種数$g \in \mathbb{Z}_{\ge 0}$の滑らかな射影幾何学的既約曲線$C/\mathbb{F}_q$に対し、有理性$Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}$および関数等式$Z\bigl(C, \frac{1}{qu}\bigr) = q^{1 - g} u^{2 - 2g} Z(C, u)$（曲線版リーマン予想は仮定しない）を前提とすると、分子多項式$P(u)$および点個数$N_n$について次が成り立つ。
>
> 1. **次数・最高次係数・係数の鏡像対称性**
>    $P(u) = \sum_{k=0}^{2g} c_k u^k$は次数ちょうど$2g$の多項式であり、定数項$c_0 = P(0) = 1$、最高次係数$c_{2g} = q^g$を満たす。さらにすべての$u \in \mathbb{C} \setminus \{0\}$で多項式関数等式
>
>    $$
>    P(u) = q^g u^{2g} P\!\left(\frac{1}{qu}\right)
>    $$
>
>    が成り立ち、係数は対称関係
>
>    $$
>    c_{2g - k} = q^{g - k} c_k \qquad (0 \le k \le 2g)
>    $$
>
>    を満たす。とくに$g = 0$のときは$P(u) = 1$に確定する。
> 2. **整数係数性**
>    すべての$0 \le k \le 2g$に対して$c_k \in \mathbb{Z}$、すなわち$P(u) \in \mathbb{Z}[u]$である。
> 3. **逆根分解と逆根の対**
>    $g \ge 1$のとき、$P(u)$は$0$でない複素数$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}^\times$（重複を許し、$P(u)$の**逆根**という）を用いて
>
>    $$
>    P(u) = \prod_{j=1}^{2g} (1 - \alpha_j u)
>    $$
>
>    と因数分解され、$\prod_{j=1}^{2g}\alpha_j = q^g$が成り立つ（$g = 0$のときは空積$1$）。さらに$2g$個の逆根は（重複度を含めて）$\alpha_k \alpha_{g+k} = q$（$1 \le k \le g$）を満たす$g$組の対へ並べ替えることができ、$P(u) \in \mathbb{Z}[u]$より複素共役$\alpha \mapsto \overline{\alpha}$に関しても重複度込みで閉じている。
> 4. **点個数公式とニュートンの恒等式**
>    すべての$n \in \mathbb{N}$に対して
>
>    $$
>    N_n = q^n + 1 - \sum_{j=1}^{2g} \alpha_j^n
>    $$
>
>    が成り立つ（$g = 0$のときは空和を$0$として$N_n = q^n + 1$）。またべき和$S_n := \sum_{j=1}^{2g} \alpha_j^n = (q^n + 1) - N_n$とおくと、$m > 2g$に対して$c_m := 0$と規約することで、すべての$m \in \mathbb{N}$に対して**ニュートンの恒等式**（Newton's identities）
>
>    $$
>    S_m + \sum_{k=1}^{m - 1} c_k S_{m - k} + m c_m = 0
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:closed-points-euler-product#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (1)より$Z(C, 0) = 1$であるから、有理性表示に$u = 0$を代入して$c_0 = P(0) = (1 - 0)(1 - 0)Z(C, 0) = 1$を得る。

次に関数等式$Z\bigl(C, \frac{1}{qu}\bigr) = q^{1 - g} u^{2 - 2g} Z(C, u)$に有理性表示を代入する。$u \notin \{0, 1, \frac{1}{q}\}$に対して左辺の分母は

$$
\begin{aligned}
\left(1 - \frac{1}{qu}\right)\left(1 - \frac{1}{u}\right)
&= \frac{(qu - 1)(u - 1)}{q u^2} \\
&= \frac{(1 - u)(1 - qu)}{q u^2}
\end{aligned}
$$

となるため、有理関数の等式

$$
\frac{q u^2 P\bigl(\frac{1}{qu}\bigr)}{(1 - u)(1 - qu)}
= q^{1 - g} u^{2 - 2g} \frac{P(u)}{(1 - u)(1 - qu)}
$$

を得る。両辺に$(1 - u)(1 - qu)q^{g - 1} u^{2g - 2}$を掛ければ、$\mathbb{C} \setminus \{0, 1, \frac{1}{q}\}$上で$P(u) = q^g u^{2g} P\bigl(\frac{1}{qu}\bigr)$が成り立ち、両辺は$\mathbb{C} \setminus \{0\}$上で正則（連続）なので、すべての$u \in \mathbb{C} \setminus \{0\}$で

$$
P(u) = q^g u^{2g} P\!\left(\frac{1}{qu}\right)
$$

が成立する。

ここで$D := \deg P \ge 0$とおき、$P(u) = \sum_{k=0}^D c_k u^k$（$c_D \ne 0,\ c_0 = 1$）を代入すると、すべての$u \in \mathbb{C} \setminus \{0\}$に対して

$$
\sum_{k=0}^D c_k u^k
= \sum_{k=0}^D c_k q^{g - k} u^{2g - k}
$$

となる。両辺の$u$のべきは有限和であり、右辺には$k = 0$の項として$c_0 q^g u^{2g} = q^g u^{2g}$（係数$q^g \ne 0$）がただ$1$つ現れる。円環$\mathbb{C} \setminus \{0\}$上のローラン展開の一意性（<!--ref:residues#thm-9-1|第{n}章 §{n}.1 定理 {n}.1-->[第9章 §9.1 定理 9.1](./ch09-laurent-series-and-residues.md#thm-9-1)<!--/ref--> (3)、あるいは両辺に$u^D$を掛けた多項式の係数比較）により、右辺に負べき（$2g - k < 0$）が残らないことと最高次数の比較から$D = 2g$が確定する。さらに$u^{2g - k}$の係数を比較すれば、すべての$0 \le k \le 2g$で$c_{2g - k} = q^{g - k} c_k$、とくに$k = 0$で$c_{2g} = q^g$を得る。よって$g = 0$では$D = 0$かつ$P(0) = 1$より$P(u) = 1$である。

**(2)** <!--ref:closed-points-euler-product#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (3)より、$D(0, \frac{1}{q})$上で$Z(C, u) = \sum_{k=0}^\infty Z_k u^k$（$Z_k \in \mathbb{Z}_{\ge 0}$）と展開できる。したがって同じ円板$D(0, \frac{1}{q})$上で

$$
\begin{aligned}
\sum_{k=0}^{2g} c_k u^k
&= (1 - u)(1 - qu)\sum_{k=0}^\infty Z_k u^k \\
&= \bigl(1 - (q + 1)u + q u^2\bigr)\sum_{k=0}^\infty Z_k u^k
\end{aligned}
$$

が成り立つ。$Z_{-1} := 0,\ Z_{-2} := 0$と規約して右辺を$u^k$ごとに整理し、<!--ref:complex-powers#thm-6-3|第{n}章 §{n}.3 定理 {n}.3-->[第6章 §6.3 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (3)のべき級数係数の一意性を適用すれば、各$0 \le k \le 2g$に対して

$$
c_k = Z_k - (q + 1)Z_{k - 1} + q Z_{k - 2} \in \mathbb{Z}
$$

となり、$P(u) \in \mathbb{Z}[u]$が証明される。

**(3)** $g \ge 1$とする。相反多項式

$$
Q(T) := T^{2g} P\!\left(\frac{1}{T}\right) = T^{2g} + c_1 T^{2g - 1} + \dots + c_{2g} \in \mathbb{Z}[T]
$$

は$2g$次のモニック多項式である。代数学の基本定理（<!--ref:argument-products#thm-10-2|第{n}章 §{n}.3 定理 {n}.2-->[第10章 §10.3 定理 10.2](./ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->の応用）と因数定理を帰納的に適用すれば、複素数$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}$を用いて$Q(T) = \prod_{j=1}^{2g}(T - \alpha_j)$と因数分解できる。ここで$Q(0) = c_{2g} = q^g \ne 0$なのでどの$\alpha_j$も$0$ではなく、定数項の比較から$\prod_{j=1}^{2g}(-\alpha_j) = \prod_{j=1}^{2g}\alpha_j = q^g$となる（$2g$は偶数）。$T = \frac{1}{u}$を代入して$u^{2g}$を掛ければ、$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$が得られる。

次に(1)の多項式関数等式$P(u) = q^g u^{2g} P\bigl(\frac{1}{qu}\bigr)$へ$u = \frac{1}{T}$を代入すると、すべての$T \in \mathbb{C} \setminus \{0\}$（連続性より$T = 0$も含む$\mathbb{C}$全体）で

$$
\begin{aligned}
Q(T)
&= q^g P\!\left(\frac{T}{q}\right) \\
&= q^g \prod_{j=1}^{2g} \left(1 - \frac{\alpha_j T}{q}\right) \\
&= q^g \left(\prod_{j=1}^{2g} \left(-\frac{\alpha_j}{q}\right)\right) \prod_{j=1}^{2g} \left(T - \frac{q}{\alpha_j}\right) \\
&= \prod_{j=1}^{2g} \left(T - \frac{q}{\alpha_j}\right)
\end{aligned}
$$

が成り立つ（$(-1)^{2g} = 1$と$\prod_{j=1}^{2g}\alpha_j = q^g$より、先頭係数は$q^g \cdot q^g / q^{2g} = 1$となる）。一意分解より、任意の$\alpha \in \mathbb{C}^\times$の$Q(T)$における重複度は$q/\alpha$の重複度に等しい。

ここで対合$\alpha \mapsto q/\alpha$の固定点は$\alpha^2 = q$すなわち$\alpha = \pm\sqrt{q}$だけである。$\pm\sqrt{q}$以外の根は互いに異なる対$\{\alpha, q/\alpha\}$（積$q$）として偶数個まとまるため、残る$+\sqrt{q}$の重複度$m_+$と$-\sqrt{q}$の重複度$m_-$の和$m_+ + m_-$は必ず偶数である。さらに全根の積$q^g > 0$は、$\{\alpha, q/\alpha\}$対の積が$q$、$(+\sqrt{q})^{m_+}(-\sqrt{q})^{m_-} = (-1)^{m_-} q^{(m_+ + m_-)/2}$となることから$(-1)^{m_-} > 0$を強制し、$-\sqrt{q}$の重複度$m_-$は偶数になる<!--mn:mn-38-2-->。

::: margin mn-38-2 | 自己双対根の重複度が偶数になる理由 | $-\sqrt{q}$の重複度$m_-$は偶数になる
関数等式の符号がマイナスになる仮想的多項式では$+\sqrt{q}$と$-\sqrt{q}$が奇数個ずつ残ることがあり得ますが、今は$P(0) = 1$かつ$c_{2g} = +q^g > 0$（$\prod_{j=1}^{2g}\alpha_j = +q^g$）が確定しているため、積の符号から$m_-$の偶奇が偶数に決まります。
:::

したがって$m_+$も偶数であり、$+\sqrt{q}$同士、$-\sqrt{q}$同士もそれぞれ対に組めるため、すべての根を$\alpha_k \alpha_{g+k} = q$（$1 \le k \le g$）なる$g$組の対へ分割できる。また$Q(T) \in \mathbb{R}[T]$より$Q(\overline{T}) = \overline{Q(T)}$であるから、$\alpha$と$\overline{\alpha}$の重複度も等しい。

**(4)** 正の半径$r_0 \in (0, \frac{1}{q})$を、すべての$1 \le j \le 2g$で$r_0 \lvert\alpha_j\rvert < 1$となるようにとる（$g = 0$のときは$r_0 := \frac{1}{2q}$）。$D(0, r_0)$上で<!--ref:closed-points-euler-product#def-37-1|第{n}章 §{n}.1 定義 {n}.1-->[第37章 §37.1 定義 37.1](./ch37-rational-points-and-congruence-euler-product.md#def-37-1)<!--/ref-->の$Z(C, u) = \exp(L_C(u))$を<!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](./ch06-holomorphic-and-complex-powers.md#def-6-2)<!--/ref-->と<!--ref:complex-powers#thm-6-3|§{n}.3 定理 {n}.3-->[§6.3 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->で微分すると$Z'(C, u) = L_C'(u)Z(C, u)$、したがって

$$
u \frac{Z'(C, u)}{Z(C, u)} = u L_C'(u) = \sum_{n=1}^\infty N_n u^n
$$

となる。一方、同じ$D(0, r_0)$上で有理式表示$Z(C, u) = (1 - u)^{-1}(1 - qu)^{-1}\prod_{j=1}^{2g}(1 - \alpha_j u)$の対数微分を積の微分法則で展開すると、各因子$(1 - \beta u)$について$\frac{\frac{d}{du}(1 - \beta u)}{1 - \beta u} = \frac{-\beta}{1 - \beta u}$となるから、

$$
\begin{aligned}
u \frac{Z'(C, u)}{Z(C, u)}
&= \frac{u}{1 - u} + \frac{qu}{1 - qu} - \sum_{j=1}^{2g} \frac{\alpha_j u}{1 - \alpha_j u} \\
&= \sum_{n=1}^\infty u^n + \sum_{n=1}^\infty q^n u^n - \sum_{j=1}^{2g}\sum_{n=1}^\infty \alpha_j^n u^n \\
&= \sum_{n=1}^\infty \left(q^n + 1 - \sum_{j=1}^{2g}\alpha_j^n\right)u^n
\end{aligned}
$$

を得る（有限個の絶対収束級数の和ゆえ並べ替えは自由である）。<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref--> (3)で$u^n$の係数を比較すれば、すべての$n \in \mathbb{N}$で$N_n = q^n + 1 - \sum_{j=1}^{2g}\alpha_j^n$が成立する。

さらに$S_n := \sum_{j=1}^{2g}\alpha_j^n = (q^n + 1) - N_n$とおくと、上の式のうち多項式$P(u)$だけを取り出した対数微分は$D(0, r_0)$上で

$$
\begin{aligned}
-u \frac{P'(u)}{P(u)}
&= \sum_{j=1}^{2g} \frac{\alpha_j u}{1 - \alpha_j u} \\
&= \sum_{n=1}^\infty S_n u^n
\end{aligned}
$$

に等しい。両辺に$P(u) = \sum_{k=0}^{2g} c_k u^k$（$c_0 = 1$、$k > 2g$は$c_k := 0$）を掛けて左辺を$-u P'(u) = -\sum_{m=1}^{2g} m c_m u^m$と書けば、

$$
\begin{aligned}
-\sum_{m=1}^\infty m c_m u^m
&= \left(\sum_{k=0}^\infty c_k u^k\right)\left(\sum_{n=1}^\infty S_n u^n\right) \\
&= \sum_{m=1}^\infty \left(\sum_{k=0}^{m - 1} c_k S_{m - k}\right) u^m
\end{aligned}
$$

となる（$D(0, r_0)$上の多項式と絶対収束べき級数の積）。各$m \in \mathbb{N}$に対して$u^m$の係数を比較して移項すれば、$c_0 = 1$ゆえ$S_m + \sum_{k=1}^{m - 1} c_k S_{m - k} + m c_m = 0$がすべての$m \in \mathbb{N}$で得られる。$\blacksquare$

---

<a id="sec-38-2"></a>
## §38.2 ニュートンの恒等式で有理点を数える

::: prereq
### 複素指数関数の周期性と複素対数・複素べき | <!--ref:complex-powers#def-6-3|第{n}章 §{n}.3 定義 {n}.3-->[第6章 §6.3 定義 6.3](./ch06-holomorphic-and-complex-powers.md#def-6-3)<!--/ref-->・<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->・<!--ref:complex-powers#def-6-4|§{n}.4 定義 {n}.4-->[§6.4 定義 6.4](./ch06-holomorphic-and-complex-powers.md#def-6-4)<!--/ref-->・<!--ref:complex-powers#prop-6-3|命題 {n}.3-->[命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->
$\exp$の周期$2\pi i$、偏角の主値$\operatorname{Arg} z$、および$q^{-s} = \exp(-s\log q)$の微分と絶対値。

### 完備化ゼータの極・明示公式とリーマン予想の誤差同値 | <!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->・<!--ref:explicit-formula#thm-27-1|第{n}章 §{n}.2 定理 {n}.1-->[第27章 §27.2 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->・<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->
$\pi^{-s/2}\Gamma(s/2)\zeta(s)$の$s = 0, 1$での単純極、$\psi_0(x)$の対称切断明示公式、およびリーマン予想と平方根誤差の同値性。

### 既約多項式による拡大体・二重被覆の直接計数と閉点オイラー積 | <!--ref:polynomial-rings#thm-32-1|第{n}章 §{n}.4 定理 {n}.1-->[第32章 §32.4 定理 32.1](./ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->・<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](./ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-1|§{n}.2 補題 {n}.1-->[§37.2 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref-->
$2$次既約多項式による$\mathbb{F}_{q^2}$の構成、$\mathbb{F}_5, \mathbb{F}_{25}$上の楕円曲線$y^2 = x^3 + x + 1$の直接計数$N_1 = 9, N_2 = 27$、フロベニウス軌道数$B_d$と閉点オイラー積および係数の非負整数性。

### 分子多項式$P(u)$の対称性・逆根とニュートンの恒等式 | <!--ref:congruence-zeta#thm-38-1|§{n}.1 定理 {n}.1-->[§38.1 定理 38.1](#thm-38-1)<!--/ref-->
$P(u)$の次数$2g$・係数対称性・逆根分解$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$と点個数公式・ニュートンの恒等式。
:::

ここで<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref-->の帰結を、<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](./ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->で直接数えた$\mathbb{F}_5$上の楕円曲線$E\colon y^2 = x^3 + x + 1$（$q = 5,\ g = 1$）で確かめてみよう。

<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](./ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->では、<!--ref:closed-points-euler-product#table-37-1|表 {n}.1-->[表 37.1](./ch37-rational-points-and-congruence-euler-product.md#table-37-1)<!--/ref-->にアフィン点（計$N_1^{\mathrm{aff}} = 8$個）だけを掲載し、その直下で無限遠点$N_1^\infty = 1$を足して$\mathbb{F}_5$上の点数$N_1 = 9$を得た。まずこの最初の体$\mathbb{F}_5$上の$N_1 = 9$だけを使おう。定理 38.1 (1), (4)によれば、$g = 1$のとき分子多項式は$2$次式$P(u) = 1 + c_1 u + 5u^2$の形に限られ、$S_1 = (5 + 1) - N_1 = 6 - 9 = -3$および$m = 1$のニュートンの恒等式$S_1 + c_1 = 0$から$c_1 = 3$が定まる。よって

$$
\begin{aligned}
P(u) &= 1 + 3u + 5u^2, \\
Z(E, u) &= \frac{1 + 3u + 5u^2}{(1 - u)(1 - 5u)}
\end{aligned}
$$

となる。

この$P(u)$から$N_2$を再計算してみよう。ニュートンの恒等式を$m = 2$（$S_2 + c_1 S_1 + 2 c_2 = 0$）で用いると、

$$
\begin{aligned}
S_2 &= -c_1 S_1 - 2 c_2 = -3(-3) - 2(5) = -1, \\
N_2 &= (5^2 + 1) - S_2 = 26 - (-1) = 27
\end{aligned}
$$

となり、逆根の和で見れば$\alpha_1 + \alpha_2 = -3$かつ$\alpha_1\alpha_2 = 5$から$\alpha_1^2 + \alpha_2^2 = (-3)^2 - 2\cdot 5 = -1$であり、<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](./ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->で$\mathbb{F}_{25} = \mathbb{F}_5(\theta)$の$25$個の元をノルムで数え上げて得た直接計数の結果$N_2 = 27$と一致する<!--mn:mn-38-3-->。さらに$m = 3$では$c_3 = 0$だから$S_3 + 3 S_2 + 5 S_1 = 0$となり、$S_3 = -3(-1) - 5(-3) = 18$から$\mathbb{F}_{125}$上の全点の列挙をせずに$N_3 = (5^3 + 1) - 18 = 108$も得られる。

::: margin mn-38-3 | 最初の$g$項による点個数列の決定 | 直接計数の結果$N_2 = 27$と一致する
種数$g = 1$の楕円曲線では、未知数が$c_1$の$1$個しかないため、$\mathbb{F}_q$上の点数$N_1$を$1$回調べるだけで$P(u)$が定まり、すべての$n \ge 2$の点個数$N_n$まで決定されます。一般の種数$g$でも、$N_1, \dots, N_g$という最初の$g$個を数えれば$c_1, \dots, c_g$が決まり、残りの係数$c_{g+1}, \dots, c_{2g}$は対称性$c_{2g-k} = q^{g-k}c_k$から決まるため、無限列$\{N_n\}_{n=1}^\infty$全体が最初の$g$項だけで一意に定まります（<!--ex:congruence-zeta#exr-38-2|問題 {n}.2-->[問題 38.2](../exercises/ex38.md#exr-38-2)<!--/ex-->）。
:::

一般に種数$g = 1$の楕円曲線では$c_2 = q$かつ$c_m = 0$（$m \ge 3$）であるから、トレース$t := -c_1 = (q + 1) - N_1 = \alpha_1 + \alpha_2$および$S_0 := 2$とおくと、$m = 2$の式$S_2 = t S_1 - 2q = t S_1 - q S_0$と$m \ge 3$の式$S_m = t S_{m - 1} - q S_{m - 2}$が直前の$2$項から次の項を定める$1$本の漸化式

$$
\begin{aligned}
S_0 &= 2, \\
S_1 &= t = (q + 1) - N_1, \\
S_n &= t S_{n - 1} - q S_{n - 2} \qquad (n \ge 2)
\end{aligned}
$$

にまとまり、整数演算だけで$N_n = q^n + 1 - S_n$を次々に計算できる。たとえば上の$E/\mathbb{F}_5$（$t = -3$）では$S_4 = (-3)\cdot 18 - 5\cdot(-1) = -49$から$N_4 = 5^4 + 1 - (-49) = 675$が即座に求まる（別の楕円曲線での検算は<!--ex:congruence-zeta#exr-38-4|問題 {n}.4-->[問題 38.4](../exercises/ex38.md#exr-38-4)<!--/ex-->）。

さらに、この楕円曲線$E$の相反多項式$Q(T) = T^2 + 3T + 5$に対し、$2$次方程式$Q(T) = 0$の根（$P(u)$の逆根）を解の公式で求めると、

$$
\begin{aligned}
\alpha_{1, 2}
&= \frac{-3 \pm \sqrt{9 - 20}}{2} \\
&= \frac{-3 \pm i\sqrt{11}}{2}
\end{aligned}
$$

となり、その絶対値は

$$
\begin{aligned}
\lvert\alpha_1\rvert = \lvert\alpha_2\rvert
&= \sqrt{\frac{(-3)^2 + 11}{4}} \\
&= \sqrt{\frac{20}{4}} \\
&= \sqrt{5} = \sqrt{q}
\end{aligned}
$$

となる。なぜこの絶対値$\lvert\alpha_j\rvert = \sqrt{q}$が、曲線版リーマン予想の表現になるのかを複素変数$s$の平面に移して確かめよう。

上で確認した等式$\lvert\alpha_j\rvert = \sqrt{q}$は、幾何学の世界に現れたもう一つのリーマン予想に対応する。その意味は、変数$u$を複素変数$s = \sigma + it \in \mathbb{C}$へ$u = q^{-s} := e^{-s\log q}$で移し、

$$
\zeta_C(s) := Z(C, q^{-s}) = \frac{P(q^{-s})}{(1 - q^{-s})(1 - q^{1 - s})}
$$

と書き直すことで見えてくる。

まず分母$(1 - q^{-s})(1 - q^{1 - s})$が零になる点（$\zeta_C(s)$の極の候補）は、$q^s = 1$または$q^{1 - s} = 1$の解である。$\operatorname{Re}(s) = 0$や$\operatorname{Re}(s) = 1$はその必要条件に過ぎず、分母の零点は$q^{-s}$の周期$\frac{2\pi i}{\log q}$によって

$$
s = \frac{2\pi i k}{\log q} \quad \text{または} \quad s = 1 + \frac{2\pi i k}{\log q} \qquad (k \in \mathbb{Z})
$$

と並ぶ。そしてこれらの点が分子$P(q^{-s})$と相殺せず**実際に$\zeta_C(s)$の極になる**こと（すなわち$P(1) \ne 0$かつ$P(1/q) \ne 0$）は、曲線版リーマン予想を使わずに次のように無条件で証明できる。

ここで$P(1) \ne 0$かつ$P(1/q) \ne 0$を確かめよう。もし$P(1) = 0$または$P(1/q) = 0$であったとすると、<!--ref:congruence-zeta#thm-38-1|§{n}.1 定理 {n}.1-->[§38.1 定理 38.1](#thm-38-1)<!--/ref--> (1)の多項式関数等式$P(1) = q^g P(1/q)$により$P(1) = P(1/q) = 0$と両方が零になる。$q \ge 3$ゆえ$1 \ne \frac{1}{q}$であるから、$P(u)$は$(1 - u)(1 - qu)$で割り切れ、$Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}$は**多項式**になる。

なお$f$の$x = 0$での値を考えると、<!--ref:closed-points-euler-product#lem-37-1|第{n}章 §{n}.2 補題 {n}.1-->[第37章 §37.2 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->の軌道分解において$C(\mathbb{F}_{q^2})$内に最小周期$d_0 \in \{1, 2\}$の軌道が存在する。実際、定数項$f(0) \in \mathbb{F}_q$に対し、$f(0) = 0$または$f(0) \in (\mathbb{F}_q^\times)^2$ならば$C^{\mathrm{aff}}(\mathbb{F}_q)$に点（周期$d_0 = 1$の軌道、$B_1 \ge 1$）が存在する。一方、$f(0) \in \mathbb{F}_q^\times \setminus (\mathbb{F}_q^\times)^2$（非零非平方元）のときは$Y^2 - f(0) \in \mathbb{F}_q[Y]$が既約ゆえ、$2$次拡大体$\mathbb{F}_{q^2} \cong \mathbb{F}_q[Y]/(Y^2 - f(0))$内で根$y_0 \in \mathbb{F}_{q^2} \setminus \mathbb{F}_q$がとれて$(0, y_0) \in C^{\mathrm{aff}}(\mathbb{F}_{q^2})$が周期$d_0 = 2$の軌道（$B_2 \ge 1$）を与える。

いずれの場合も、<!--ref:closed-points-euler-product#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (2)の閉点オイラー積の中に$d_0 \in \{1, 2\}$の因子$(1 - u^{d_0})^{-1} = \sum_{m=0}^\infty u^{m d_0}$が含まれる。同補題 (3)の有限積$\Pi_M(u) = (1 - u^{d_0})^{-1}\widetilde{\Pi}_M(u)$では残りの積$\widetilde{\Pi}_M(u)$の係数が定数項$1$を含めすべて非負であるから、任意の$m \in \mathbb{N}$に対し$M := m d_0$をとれば$Z_{m d_0} \ge 1 > 0$が従う。任意に高い次数で正の係数が現れるため$Z(C, u)$は多項式ではあり得ず、矛盾が生じる。

ゆえに$P(1) \ne 0$かつ$P(1/q) \ne 0$が確定する。さらに$1 \ne \frac{1}{q}$ゆえ分母の$2$因子$1 - q^{-s}$と$1 - q^{1 - s}$は同時に零にならず、かつ$\frac{d}{ds}(q^{-s}) = -(\log q)q^{-s} \ne 0$から各因子の零点は$1$位であるため、$s = \frac{2\pi i k}{\log q}$および$s = 1 + \frac{2\pi i k}{\log q}$（$k \in \mathbb{Z}$）はすべて$\zeta_C(s)$の$1$位の極である。これは数論側において、$\zeta(s)$自身が$s = 0$で正則（$\zeta(0) = -\frac{1}{2}$）である一方、無限素点因子を掛けた$\pi^{-s/2}\Gamma(s/2)\zeta(s)$が$s = 0, 1$に単純極を持つこと（<!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->）に対応する（対称形関数等式の確認は<!--ex:congruence-zeta#exr-38-3|問題 {n}.3-->[問題 38.3](../exercises/ex38.md#exr-38-3)<!--/ex-->）。

次に分子$P(q^{-s}) = \prod_{j=1}^{2g}(1 - \alpha_j q^{-s})$の零点を見よう。$P(u)$の逆根$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}^\times$は重複度込みで$2g$個ある。ある複素数$s_0$で$1 - \alpha_j q^{-s_0} = 0$すなわち$q^{s_0} = \alpha_j$となるとき、その解は複素対数によって

$$
s_0 = \frac{\log\lvert\alpha_j\rvert}{\log q} + i\,\frac{\operatorname{Arg}\alpha_j + 2\pi k}{\log q} \qquad (k \in \mathbb{Z})
$$

と与えられ（$g \ge 1$ならば$s$平面上で虚軸方向に周期$\frac{2\pi i}{\log q}$で無限個の零点が並ぶ）、実部は常に$\operatorname{Re}(s_0) = \frac{\log\lvert\alpha_j\rvert}{\log q}$を満たす。したがって「すべての複素零点$s_0$が臨界線$\operatorname{Re}(s_0) = \frac{1}{2}$上に乗る」という主張は、

$$
\operatorname{Re}(s_0) = \frac{1}{2} \iff \lvert\alpha_j\rvert = q^{1/2} = \sqrt{q}
$$

（$u$平面では零点$u_j = \alpha_j^{-1}$がすべて臨界円$\lvert u\rvert = q^{-1/2}$上に乗ること）と同値である。リーマン予想（<!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->）、フォン・マンゴルトの明示公式（<!--ref:explicit-formula#thm-27-1|第{n}章 §{n}.2 定理 {n}.1-->[第27章 §27.2 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->）、および条件付き誤差評価（<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->）と並べると、両世界の対応は次のように整理できる。

<a id="table-38-1"></a>

**表 <!--chnum:congruence-zeta-->38<!--/chnum-->.1　リーマンゼータ関数と合同ゼータ関数の対照**

| 比較項目 | 数論の世界（リーマンゼータ関数$\zeta(s)$） | 幾何の世界（合同ゼータ関数$Z(C, u),\ u = q^{-s}$） |
| :--- | :--- | :--- |
| 基本対象と数える量 | 自然数・素数とチェビシェフ階段$\psi_0(x)$ | 曲線$C/\mathbb{F}_q$と有理点個数$N_n = \#C(\mathbb{F}_{q^n})$ |
| 極の位置 | $\zeta(s)$は$s = 1$に単純極・$s = 0$で正則、$\pi^{-s/2}\Gamma(s/2)\zeta(s)$は$s = 0, 1$に単純極 | $Z(C, u)$は$u = 1, \frac{1}{q}$に単純極、$\zeta_C(s)$は$s = \frac{2\pi i k}{\log q},\ 1 + \frac{2\pi i k}{\log q}$（$k \in \mathbb{Z}$）に単純極 |
| 関数等式の対称軸 | $s \leftrightarrow 1 - s$（臨界線$\operatorname{Re}(s) = \frac{1}{2}$） | $u \leftrightarrow \frac{1}{qu}$、すなわち$s \leftrightarrow 1 - s$ |
| 非自明零点 | 無限個の複素零点$\rho = \beta + i\gamma$ | $u$平面の零点$u_j = \alpha_j^{-1}$（逆根$\alpha_1, \dots, \alpha_{2g}$）が重複度込み$2g$個、$s$平面では$g \ge 1$で周期的に無限個 |
| 明示公式（主項と波） | $\psi_0(x) = x - \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\dfrac{x^\rho}{\rho} - \log(2\pi) - \frac{1}{2}\log(1 - x^{-2})$（$x > 1$） | $N_n = q^n + 1 - \sum_{j=1}^{2g} \alpha_j^n$ |
| リーマン予想の形 | すべての$\rho$で$\operatorname{Re}(\rho) = \frac{1}{2}$ | すべての$\alpha_j$で$\lvert\alpha_j\rvert = \sqrt{q}$（$\operatorname{Re}(s_0) = \frac{1}{2}$） |
| RHと同値な誤差評価 | $\psi(x) - x = O\bigl(\sqrt{x}\,(\log x)^2\bigr)$ | $\lvert N_n - (q^n + 1)\rvert \le 2g\,q^{n/2}$（すべての$n \in \mathbb{N}$） |

<!--ref:congruence-zeta#table-38-1|表 {n}.1-->[表 38.1](#table-38-1)<!--/ref-->で並んだ「臨界線$\operatorname{Re}(s_0) = \frac{1}{2}$」と「平方根誤差$\lvert N_n - (q^n + 1)\rvert \le 2g\,q^{n/2}$」は、単なる見た目の類似ではない。続く<!--ref:congruence-zeta#sec-38-3|§{n}.3-->[§38.3](#sec-38-3)<!--/ref-->では、これらが$n$に依らない定数$C_0$の平方根誤差も含めて互いに同値な命題であることを厳密に証明する。

---

<a id="sec-38-3"></a>
## §38.3 平方根誤差と曲線版リーマン予想の同値

::: prereq
### べき級数の収束半径と開円板内の正則性 | <!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->・<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->
コーシー＝アダマールの収束半径判定と収束開円板内部での正則性。

### 一致の定理・極での発散と対数微分の留数 | <!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
領域上の正則関数の一致の定理、極における$\lvert f(z)\rvert \to +\infty$、および穿孔領域の連結性と$f'/f$の留数。

### リーマン予想と素数誤差の同値性 | <!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->・<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->
リーマン予想と$\psi(x) - x = O\bigl(\sqrt{x}\,(\log x)^2\bigr)$の同値性。

### 分子多項式$P(u)$の逆根対・点個数公式と臨界線の翻訳 | <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:congruence-zeta#thm-38-1|§{n}.1 定理 {n}.1-->[§38.1 定理 38.1](#thm-38-1)<!--/ref-->・<!--ref:congruence-zeta#sec-38-2|§{n}.2-->[§38.2](#sec-38-2)<!--/ref-->
$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$、逆根の対$\alpha_k \alpha_{g+k} = q$、$N_n = q^n + 1 - \sum_{j=1}^{2g}\alpha_j^n$、および$\operatorname{Re}(s_0) = \frac{1}{2} \iff \lvert\alpha_j\rvert = \sqrt{q}$。
:::

数論の世界では非自明零点が無限個あるため、明示公式では対称切断で和を定め、<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で示したリーマン予想からの誤差評価では$(\log x)^2$が付いたのに対し、曲線$C/\mathbb{F}_q$では和が$2g$個の有限和に閉じる。したがって曲線版リーマン予想が成り立つなら、すべての$n \in \mathbb{N}$に対して誤差評価$\lvert N_n - (q^n + 1)\rvert \le 2g\,q^{n/2}$（楕円曲線$g = 1$では**ハッセの境界**、一般種数$g$では**ハッセ＝ヴェイユ境界**）が直ちに従う。

逆に、誤差評価から曲線版リーマン予想を導く向きも成り立つ。種数$g = 1$の楕円曲線だけは特別で、$Q(T) = T^2 + c_1 T + q$（$c_1 = N_1 - (q + 1)$）となるため、$n = 1$だけの鋭い誤差境界$\lvert N_1 - (q + 1)\rvert \le 2\sqrt{q}$が分かれば$2$次方程式$Q(T) = 0$の判別式$c_1^2 - 4q \le 0$から直ちに$\lvert\alpha_{1, 2}\rvert = \sqrt{q}$が得られる。

しかし個別の曲線で最初の$g$個$N_1, \dots, N_g$の**正確な値**が分かれば$P(u)$を復元できること（<!--ref:congruence-zeta#sec-38-2|§{n}.2-->[§38.2](#sec-38-2)<!--/ref-->）とは異なり、一般種数$g \ge 2$へ進むときや、未知の曲線に対する誤差の**粗い不等式**$\lvert N_n - (q^n + 1)\rvert \le C_0 q^{n/2}$（$C_0 > 2g$）しか使えないときには、基礎体$\mathbb{F}_q$を含む有限個の$n$で粗い評価を試すだけでは一般に不十分である。有限個のべき和$S_n = \sum_{j=1}^{2g}\alpha_j^n$の粗い上界だけでは、逆根の一部が絶対値$\sqrt{q}$を越えて外れていても、項どうしの打ち消し合いや定数$C_0$の余裕に隠れてしまうためである。また$n$ごとに変わる係数$C_0(n)$では、たとえば$C_0(n) = n$なら$n$乗根$C_0(n)^{1/n}$が$1$へ収束して収束半径は保たれるものの、$C_0(n)$の増大に制限がなければ、この上界だけでは誤差母関数$G(u) = \sum_{n=1}^\infty S_n u^n$（原点近くで$-u P'(u)/P(u)$、証明中の右辺$H(u)$に一致する）の収束半径を$q^{-1/2}$以上に保証できない。

これに対し次の定理 38.2 は、**すべての拡大次数$n \in \mathbb{N}$**にわたって$n$に依らない定数$C_0$で$\lvert N_n - (q^n + 1)\rvert \le C_0 q^{n/2}$を示せば、重複度$m_k \ge 1$の正値性により有理式$H(u) = -u P'(u)/P(u)$の極が相殺せず全逆根が$\lvert\alpha_j\rvert \le \sqrt{q}$に縛られ、関数等式の対$q/\alpha_j$と挟み合って$\lvert\alpha_j\rvert = \sqrt{q}$へ確定するという無条件の同値性を与える。実際の誤差評価そのものの証明は、<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->で定めた奇素数冪$q$の有限体$\mathbb{F}_q$上の二重被覆$y^2 = f(x)$の族に対し、<!--ch:hasse-derivatives..quadratic-twists-auxiliary-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->の準備を経て<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で完成させる。

<a id="thm-38-2"></a>
> **定理 38.2（点個数の平方根誤差評価と曲線版リーマン予想の同値性）**
> <!--ref:congruence-zeta#thm-38-1|§{n}.1 定理 {n}.1-->[§38.1 定理 38.1](#thm-38-1)<!--/ref-->の仮定を満たす種数$g \in \mathbb{Z}_{\ge 0}$の曲線$C/\mathbb{F}_q$に対し、次の$3$つの命題は互いに同値である。
>
> 1. **曲線版リーマン予想**
>
>    分子多項式$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$のすべての逆根$\alpha_j$（$1 \le j \le 2g$）が
>
>    $$
>    \lvert\alpha_j\rvert = \sqrt{q}
>    $$
>
>    を満たす（$g = 0$のときは$P(u) = 1$に逆根が存在しないため、空虚に真である）。
> 2. **ハッセ＝ヴェイユ境界（鋭い平方根誤差評価）**
>
>    すべての$n \in \mathbb{N}$に対して、
>
>    $$
>    \bigl\lvert N_n - (q^n + 1)\bigr\rvert \le 2g\,q^{n/2}
>    $$
>
>    が成り立つ。
> 3. **定数倍の平方根誤差評価**
>
>    $n$に依存しない定数$C_0 \ge 0$が存在して、すべての$n \in \mathbb{N}$に対して
>
>    $$
>    \bigl\lvert N_n - (q^n + 1)\bigr\rvert \le C_0\,q^{n/2}
>    $$
>
>    が成り立つ。

**証明.** まず$g = 0$の場合を片付ける。<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref--> (1), (4)より$g = 0$では$P(u) = 1$（逆根は$0$個）かつすべての$n \in \mathbb{N}$で$N_n = q^n + 1$である。ゆえに(1)は逆根集合が空集合であるため真、(2)は左辺も右辺も$0$となり真、(3)も$C_0 := 0$で真である（したがって$3$命題はすべて真で互いに同値となる）。

以下、$g \ge 1$とする。

**(1)$\implies$(2)**
すべての$1 \le j \le 2g$で$\lvert\alpha_j\rvert = \sqrt{q}$と仮定する。<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref--> (4)の点個数公式と三角不等式により、すべての$n \in \mathbb{N}$で

$$
\begin{aligned}
\bigl\lvert N_n - (q^n + 1)\bigr\rvert
&= \left\lvert -\sum_{j=1}^{2g} \alpha_j^n\right\rvert \\
&\le \sum_{j=1}^{2g} \lvert\alpha_j\rvert^n \\
&= \sum_{j=1}^{2g} q^{n/2} \\
&= 2g\,q^{n/2}
\end{aligned}
$$

を得る。

**(2)$\implies$(3)**
(2)を仮定すれば、$n$に依らない定数として$C_0 := 2g \ge 0$をとることで(3)が直ちに成り立つ。

**(3)$\implies$(1)**
定数$C_0 \ge 0$に対して、すべての$n \in \mathbb{N}$で$\lvert N_n - (q^n + 1)\rvert \le C_0\,q^{n/2}$が成り立つと仮定する。証明は$3$つの段階に分かれる。

**ステップ1（誤差母関数$G(u)$の開円板$D(0, q^{-1/2})$上の正則性）**

誤差を係数に並べたべき級数

$$
G(u) := \sum_{n=1}^\infty \bigl((q^n + 1) - N_n\bigr)u^n
$$

を考える。任意の点$u \in D(0, q^{-1/2})$（すなわち$\lvert u\rvert < q^{-1/2}$）に対して$\rho := q^{1/2}\lvert u\rvert < 1$とおくと、仮定(3)がすべての$n \in \mathbb{N}$で成り立つことから

$$
\begin{aligned}
\bigl\lvert\bigl((q^n + 1) - N_n\bigr)u^n\bigr\rvert
&\le C_0\,q^{n/2}\lvert u\rvert^n \\
&= C_0\,\rho^n
\end{aligned}
$$

となり、等比級数$\sum_{n=1}^\infty C_0 \rho^n$との比較から$G(u)$は$D(0, q^{-1/2})$の各点で絶対収束する。したがってコーシー＝アダマールの公式（<!--ref:complex-powers#thm-6-2|第{n}章 §{n}.3 定理 {n}.2-->[第6章 §6.3 定理 6.2](./ch06-holomorphic-and-complex-powers.md#thm-6-2)<!--/ref-->）により$G(u)$の収束半径は少なくとも$q^{-1/2}$以上であり、<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->によって$G(u)$は開円板$D(0, q^{-1/2})$全体で正則である。

**ステップ2（有理関数$H(u)$との一致と、極の相殺が起きない理由）**

一方、<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref--> (4)より、すべての$n \in \mathbb{N}$で

$$
(q^n + 1) - N_n = \sum_{j=1}^{2g} \alpha_j^n
$$

が成り立つ。重複する逆根をまとめるため、$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}^\times$の値を互いに相異なる値$\beta_1, \dots, \beta_r \in \mathbb{C}^\times$（$1 \le r \le 2g$、$i \ne k$ならば$\beta_i \ne \beta_k$）に分類し、各$\beta_i$の重複度を$m_i \in \mathbb{N}$（各$m_i \ge 1$かつ$\sum_{i=1}^r m_i = 2g$）とおく。するとすべての$n \in \mathbb{N}$に対して

$$
(q^n + 1) - N_n = \sum_{i=1}^r m_i \beta_i^n
$$

と書ける。

半径$r_1 \in (0, q^{-1/2})$を、すべての$1 \le i \le r$で$r_1 \lvert\beta_i\rvert < 1$となるように選ぶ。すると開円板$D(0, r_1)$上の任意の$u$に対して幾何級数を各項ごとに総和でき、

$$
\begin{aligned}
G(u)
&= \sum_{n=1}^\infty \left(\sum_{i=1}^r m_i \beta_i^n\right) u^n \\
&= \sum_{i=1}^r \frac{m_i \beta_i u}{1 - \beta_i u} \\
&=: H(u)
\end{aligned}
$$

が成り立つ。右辺の有理関数$H(u)$は有限集合$S := \{u_1, \dots, u_r\}$（各$u_i := \beta_i^{-1} \in \mathbb{C}^\times$は互いに相異なる）を除く$\mathbb{C} \setminus S$上で正則である。

いま任意の番号$k \in \{1, \dots, r\}$を固定し、点$u_k = \beta_k^{-1}$の近傍における$H(u)$の振る舞いを調べよう。$i \ne k$の各項$\frac{m_i \beta_i u}{1 - \beta_i u}$では、$\beta_i \ne \beta_k$ゆえ$u = u_k$で分母$1 - \beta_i u_k = 1 - \frac{\beta_i}{\beta_k} \ne 0$となるため、この項は$u_k$の開近傍で正則であり、$u \to u_k$で有限値へ収束する。残る$i = k$の単一項を書き直すと、$\beta_k = u_k^{-1}$より

$$
\begin{aligned}
\frac{m_k \beta_k u}{1 - \beta_k u}
&= \frac{m_k u}{u_k - u} \\
&= -\frac{m_k u_k}{u - u_k} - m_k
\end{aligned}
$$

となる。ここでまとめた重複度$m_k \in \mathbb{N}$が$m_k \ne 0$（実際$m_k \ge 1$）であり、かつ$u_k \ne 0$であるから、主要部の係数$-m_k u_k$は$0$にならず、他の$i \ne k$の項は$u_k$で正則ゆえ極の相殺は起きない（<!--ref:argument-products#lem-10-1|第{n}章 §{n}.1 補題 {n}.1-->[第10章 §10.1 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (2)より$H(u) = -u\frac{P'(u)}{P(u)}$の$u = u_k$における留数も$-m_k u_k \ne 0$である）<!--mn:mn-38-4-->。ゆえに$u_k$は$H(u)$の$1$位の極である。

::: margin mn-38-4 | 相異なる値$\beta_i$へ束ねる意味 | 極の相殺は起きない
一般の重み付きべき和で相異なる底$\beta_i$ごとに係数をまとめたとき、それぞれの係数が非零でありさえすれば（正である必要はありません）極は残りますが、正負の重みを許すと同一の$\beta$を持つ項どうしが打ち消し合って係数が$0$になり、極が消える恐れがあります。今回の和$\sum_{j=1}^{2g}\alpha_j^n$は全項が係数$+1$であるため、同じ値をまとめることで$m_k \ge 1$（とくに非零）が保証され、極が消滅しません。
:::

したがって<!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (2)により、

$$
\lim_{u \to u_k} \lvert H(u)\rvert = +\infty
$$

が成り立つ。

**ステップ3（上界$\lvert\alpha_j\rvert \le \sqrt{q}$と逆根の対からの等号$\lvert\alpha_j\rvert = \sqrt{q}$）**

もしある$k \in \{1, \dots, r\}$に対して$\lvert\beta_k\rvert > \sqrt{q}$であったと仮定しよう。すると$u_k = \beta_k^{-1}$は$0 < \lvert u_k\rvert < q^{-1/2}$、すなわち$u_k \in D(0, q^{-1/2})$を満たす。

ここで穿孔開円板$\Omega := D(0, q^{-1/2}) \setminus S$は、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (1)より連結な領域である。$\Omega$上で$G(u)$と$H(u)$はともに正則であり、しかも$\Omega$の空でない開部分集合$D(0, r_1) \setminus S$上で$G(u) = H(u)$が成り立つから、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）によって$\Omega$全体で$G(u) = H(u)$が成立する。

ところが点列$\Omega \ni u \to u_k \in D(0, q^{-1/2})$に沿った極限をとると、ステップ1より$G(u)$は$u_k$の近傍で正則（とくに連続）であるため$\lim_{u \to u_k}\lvert G(u)\rvert = \lvert G(u_k)\rvert < +\infty$である一方、ステップ2より$\lim_{u \to u_k}\lvert H(u)\rvert = +\infty$となり矛盾が生じる。

したがってすべての$1 \le i \le r$で$\lvert\beta_i\rvert \le \sqrt{q}$、すなわちすべての$1 \le j \le 2g$に対して$\lvert\alpha_j\rvert \le \sqrt{q}$が示された。

最後に<!--ref:congruence-zeta#thm-38-1|定理 {n}.1-->[定理 38.1](#thm-38-1)<!--/ref--> (3)の逆根の対を用いる。任意の$1 \le j \le 2g$に対して$q/\alpha_j$もまた$P(u)$の逆根の$1$つであるから、いま証明した上界を$q/\alpha_j$に適用して

$$
\left\lvert \frac{q}{\alpha_j}\right\rvert \le \sqrt{q}
\implies \lvert\alpha_j\rvert \ge \frac{q}{\sqrt{q}} = \sqrt{q}
$$

を得る。上界$\lvert\alpha_j\rvert \le \sqrt{q}$と下界$\lvert\alpha_j\rvert \ge \sqrt{q}$を合わせれば、すべての$1 \le j \le 2g$に対して$\lvert\alpha_j\rvert = \sqrt{q}$が従う。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：「粗い定数$C_0$」を「鋭い定数$2g$」へ圧縮する仕組み
<!--ref:congruence-zeta#thm-38-2|定理 {n}.2-->[定理 38.2](#thm-38-2)<!--/ref-->の核心は、**(3)$\implies$(1)$\implies$(2)**の連鎖にあります。曲線版リーマン予想の直接証明では、最初から係数$2g$の鋭い境界$\lvert N_1 - (q + 1)\rvert \le 2g\sqrt{q}$を一度で示す必要はありません。

$n$に依存しない定数$C_0$（たとえば$100 d^2$のような粗い値）で、**すべての拡大体$\mathbb{F}_{q^n}$**に対して$\lvert N_n - (q^n + 1)\rvert \le C_0\,q^{n/2}$を示せれば、定理 38.2 によって曲線版リーマン予想と係数$2g$の鋭い境界（ハッセ＝ヴェイユ境界）まで同時に従います。この仕組みが、<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->のハッセ微分と<!--ch:quadratic-twists-auxiliary-->[第40章](./ch40-quadratic-twists-and-auxiliary-polynomials.md)<!--/ch-->の二次指標・補助多項式を経て、<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->のステパノフ法で奇標数の二重被覆に対する証明を完成させる鍵になります。また「同一の底に束ねた係数が非零であるため母関数の極が消えない」という考え方は、第VIII部「正値性と素数の分布」の冒頭である<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->で扱う**ランダウの正値性定理**とも通じています。
:::

これで、すべての拡大体$\mathbb{F}_{q^n}$に共通の定数$C_0$で$\lvert N_n - (q^n + 1)\rvert \le C_0 q^{n/2}$を示せば曲線版リーマン予想まで閉じる道筋が見えた。ところが標数$p$を固定したまま拡大体の位数$Q = q^n$を大きくし、重複度$m = \lfloor\sqrt{Q}\rfloor$で消える補助多項式を使う本書の方法では、やがて$m$が$p$を超えるため、$p$階以上で恒等的に消える通常の形式微分では足りない。この壁を越えるため、次章（<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->）で**ハッセ微分**を導入しよう。

最後に、具体的な楕円曲線の有理点配置、正規化誤差とハッセ境界、および逆根の共役対を対話的に確かめられる図解を置く。

<a id="fig-38-01"></a>
::: figure fig-38-01 対話型図解 38.1：有限体$\mathbb{F}_p$上の楕円曲線とハッセ境界
$\mathbb{F}_p$上のアフィン有理点と無限遠点$\mathcal{O}$（$+1$点）の合計$N_1$から半径$\sqrt{p}$の円上の逆根$\alpha, \bar{\alpha}$が定まり、拡大次数$n$の正規化誤差$\bigl(N_n - (p^n + 1)\bigr)/\sqrt{p^n}$がハッセ境界$[-2, +2]$に収まる様子を比較する。とくに$p = 7,\ a = 6,\ b = 0$の例（<!--ex:congruence-zeta#exr-38-1|問題 {n}.1-->[問題 38.1](../exercises/ex38.md#exr-38-1)<!--/ex-->）では、偶数次$n$で正規化誤差が$\pm 2$に達する。なお$n = 1$は$\mathbb{F}_p$での直接計数、$n = 2$は$\mathbb{F}_{p^2}$での直接計数と漸化式との検算、$n \ge 3$は漸化式による値であり、判別式$\Delta \equiv 0 \pmod p$の特異曲線にはハッセ境界・分子多項式・漸化式は適用できない。
:::

---

<a id="sec-38-4"></a>
## §38.4 演習問題

---

<a id="col-38-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1940年3月、ルーアンのヴェイユが妹シモーヌへ書き送った「三言語の文章」の比喩
#### 1. アルティンからシュミット、ハッセへ

**エミール・アルティン**（Emil Artin）は1921年の学位論文に始まる研究を1924年に$2$編の論文（[`[Art1924]`](../references/bibliography.md#bib-art1924)）として公刊し、奇素数$p$を標数とする素体$\mathbb{F}_p$上の$2$次関数体の整数環に付随するアフィン・ゼータ関数について有理性と関数等式の一般論を定式化した。同論文でアルティンは、無限遠素点を除いたことによる自明零点を除けば非自明零点がすべて臨界線$\operatorname{Re}(s) = \frac{1}{2}$上に乗るかを問い、小次数の約$40$例で確認した（[`[Roq18]`](../references/bibliography.md#bib-roq18) §3.1 の著者公開稿 pp. 41–42 に明記されている通り、アルティンは問題を提起して数値例で確かめたが、刊行論文に常に正しいと予想した記述はない）。

続いて1930年代初頭に**フリードリヒ・カール・シュミット**（Friedrich Karl Schmidt）が、無限遠素点を含めた一般の代数関数体（滑らかな射影曲線に対応）に対して合同ゼータ関数の有理性と関数等式を整えた（[`[Roq18]`](../references/bibliography.md#bib-roq18)）。その後**ヘルムート・ハッセ**（Helmut Hasse）は1930年代に楕円曲線（種数$g = 1$）に対するリーマン予想（点個数評価$\lvert N_1 - (q + 1)\rvert \le 2\sqrt{q}$）を証明したが、種数$g \ge 2$の曲線には楕円曲線のような群構造がなく、新たな理論が必要であった。

#### 2. 1940年3月26日、ルーアン獄中から妹シモーヌへの書簡（[`[Weil1940]`](../references/bibliography.md#bib-weil1940)）

第二次世界大戦が始まった後、**アンドレ・ヴェイユ**（André Weil）はルーアンの軍事刑務所に収監され、**1940年3月26日**付で妹の哲学者**シモーヌ・ヴェイユ**（Simone Weil）に宛てて、自らの研究と数学における類比の意義を説明する手紙を送った（[`[Weil1940]`](../references/bibliography.md#bib-weil1940)）。

この書簡でヴェイユ自身が用いたのは、代数的整数論、リーマン面の理論、そして有限体上の代数関数体という$3$つの領域の並行関係を「**それぞれ断片の欠けた三言語の文章**」に例える比喩であった（これを「ロゼッタ・ストーン」と呼ぶ表現は、2005年の英訳者 Martin H. Krieger による解説・注記の補足である；*Notices of the AMS* **52** (2005), pp. 334, 340）。ヴェイユは書簡の中で、$3$つの領域のあいだの翻訳を通じて互いの研究を進める構想を語る一方、三つの欄の対応には、別の欄に翻訳できない部分もあると指摘している（本書<!--ref:congruence-zeta#table-38-1|表 {n}.1-->[表 38.1](#table-38-1)<!--/ref-->で整理した$\zeta(s)$と$Z(C, u)$の項目ごとの対照は、現代の読者向けに本書が整えた比較である）。

#### 3. ヴェイユの1949年論文とステパノフ法、整数環における非対称性

この「三言語の文章」の構想ののち、ヴェイユは任意の標数の体上で代数幾何学の基礎を築き、1948年までに一般種数$g$の曲線に対するリーマン予想を証明した（[`[Poo17]`](../references/bibliography.md#bib-poo17) §7.5.1）。翌1949年の論文（[`[Weil1949]`](../references/bibliography.md#bib-weil1949) p. 507）を開くと、曲線では既知だが高次元では未証明だとヴェイユが明記した直後に、一般次元の予想式が並んでいる。

その式に次元$1$を入れてみよう。有理式は手元の$Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}$（本章で次数$2g$を導いた分子が$P_1 = P$）に重なり、$P_1$の逆根の絶対値が$q^{1/2}$になるという主張が、まさに本章で同値な形に直した目標そのものだと分かる。

ここから$2$つの問いが生まれた。曲線での証明をもっと初等的にできるか。対象をもっと高い次元へ広げられるか。前者では1969年に**セルゲイ・ステパノフ**（Sergei Stepanov）が**有限素体上**の超楕円曲線に対し、多項式の重複度と次数の比較だけで点個数の平方根オーダー評価を与えた（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)）。後者では**ピエール・ドリーニュ**（Pierre Deligne）が1974年刊行の論文で、高次元の滑らかな射影多様体のリーマン予想にあたる部分を証明した（[`[Del74]`](../references/bibliography.md#bib-del74) 定理 (1.6)）。次にたどるのはステパノフの方法を奇標数の一般の有限体上の二重被覆へ広げた発展形であり、<!--ch:hasse-derivatives..stepanov-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で詳しく学ぶ。

他方、有限体上の曲線の手法をそのまま有理整数環$\mathbb{Z}$へ持ち込むことはできない。<!--ref:frobenius-function-field#sec-35-4|第{n}章 §{n}.4-->[第35章 §35.4](./ch35-frobenius-and-polynomial-zeta.md#sec-35-4)<!--/ref-->で確認した通り、標数$p$では$(x + y)^p = x^p + y^p$となるのに対し、整数環$\mathbb{Z}$では$(1 + 1)^p \ne 1^p + 1^p$のように$p$乗写像が加法を保たず環準同型にならないためである。したがって、第X部〜第XV部（<!--ch:number-fields..grh-rh-completion-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）で数体と格子から上界・下界を作る数学的な仕組みを学ぶ**レヴェント・アルポゲ**（Levent Alpöge）らの2026年の証明（原版の形式証明と概説ノートは[`[Alp26]`](../references/bibliography.md#bib-alp26)）は、有限体上のフロベニウスやステパノフ法を整数環へ直接置き換えたものではなく、CM体の不活性素数（inert prime、分解せず素のまま残る素数）による可除性や総定値ユニタリ群上の連鎖テータリフト（定義と構成の細部は第X部〜第XV部に譲る）という異なる仕組みに基づいている。そこに高い重複度と上界の衝突との構造的な類比を見出すのは、両者を対比する本書の視点である。
:::
