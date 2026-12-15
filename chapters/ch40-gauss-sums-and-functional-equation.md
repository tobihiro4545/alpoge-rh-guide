# 第<!--chnum:gauss-sums-functional-eq-->40<!--/chnum-->章 ガウス和・平方剰余の相互法則とディリクレ$L$関数の関数等式

<!--ch:dirichlet-characters..primes-in-progressions-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)〜[第39章](./ch39-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->では、法$q$のディリクレ指標を導入し、非主指標のディリクレ$L$関数$L(s, \chi)$を半平面$\operatorname{Re}(s) > 0$へ正則に解析接続したうえで、$L(1, \chi) \ne 0$から算術級数定理を導いた。しかし、<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->で一般化リーマン予想（GRH）を定式化し、臨界帯$0 < \operatorname{Re}(s) < 1$の零点を扱うためには、実部$1$の右側だけでなく$\operatorname{Re}(s) \le 0$の挙動と、臨界線$\operatorname{Re}(s) = \frac{1}{2}$を挟んだ対称性が必要になる。

リーマンゼータ関数$\zeta(s)$の対称性を導く近道は、<!--ch:riemann-1859-->[第24章](./ch24-reading-riemann-1859.md)<!--/ch-->で見たリーマンの第2証明であった。そこではヤコビのテータ関数$\theta(t) = \sum_{n \in \mathbb{Z}} e^{-\pi n^2 t}$に<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式を適用し、反転公式$\theta(1/t) = \sqrt{t}\,\theta(t)$から$\xi(s) = \xi(1 - s)$を得た。

同じ筋道をディリクレ$L$関数へ移そうとすると、$3$つの課題が現れる。第$1$に、奇指標$\chi(-1) = -1$に対してそのまま$\sum_{n \in \mathbb{Z}} \chi(n)e^{-\pi n^2 t/q}$を作ると、$n$と$-n$の項が相殺して和が恒等的に$0$になるため、偶奇に応じた重み$n^{\mathfrak{a}}$（$\mathfrak{a} \in \{0, 1\}$）を補わねばならない。第$2$に、$n = mq + a$と剰余類ごとに分けてポアソン和公式を適用すると、乗法指標$\chi(a)$と加法指数因子$e(at/q) := e^{2\pi i a t/q}$が絡み合った有限和、すなわち**ガウス和**（Gauss sum）$G(t, \chi)$が係数に現れる。第$3$に、双対側の級数が共役指標$\overline{\chi}$のテータ級数へまとまるためには、$\gcd(t, q) > 1$となる非単元$t$も含めてすべての整数$t \in \mathbb{Z}$で$G(t, \chi) = \overline{\chi(t)}G(\chi)$が成り立つ必要があり、これを保証する条件こそ$\chi$の**原始性**である。

本章は$4$つの節で進む。まず<!--ref:gauss-sums-functional-eq#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->で原始指標に対するガウス和の分離公式と絶対値$\lvert G(\chi)\rvert = \sqrt{q}$を証明し、非原始指標で分離公式が破綻する一般の仕組みも確かめる。次に<!--ref:gauss-sums-functional-eq#sec-40-2|§{n}.2-->[§40.2](#sec-40-2)<!--/ref-->でガウス和の二乗と有限体のフロベニウス写像を用いて奇素数の平方剰余の相互法則と補充法則を導く。続く<!--ref:gauss-sums-functional-eq#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->で指標のパリティと指標付きテータ級数$\theta(t, \chi)$の反転公式および端の指数減衰を確立し、最後に<!--ref:gauss-sums-functional-eq#sec-40-4|§{n}.4-->[§40.4](#sec-40-4)<!--/ref-->でメリン変換を通じて完備化$L$関数$\xi(s, \chi)$の全平面への解析接続と関数等式（$q = 1$および非原始指標の扱いを含む）を証明する。

---

<a id="sec-40-1"></a>
## §40.1 ガウス和の分離公式と絶対値$\lvert G(\chi)\rvert = \sqrt{q}$

::: prereq
### ベズーの等式と互いに素 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
互いに素な整数$t, q$に対する逆元の存在と、剰余類$a \mapsto ta \pmod q$の全単射性。

### 複素指数関数と$1$の冪根 | <!--ref:complex-powers#prop-5-2|第{n}章 §{n}.3 命題 {n}.2-->[第5章 §5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
標準指数関数$e(x) = e^{2\pi i x}$の加法性$e(x + y) = e(x)e(y)$および共役$\overline{e(x)} = e(-x)$。

### ラグランジュの定理・ディリクレ指標と第1直交関係 | <!--ref:dirichlet-characters#lem-37-1|第{n}章 §{n}.1 補題 {n}.1-->[第37章 §37.1 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->・<!--ref:dirichlet-characters#def-37-2|§{n}.2 定義 {n}.2-->[§37.2 定義 37.2](./ch37-dirichlet-characters-and-l-functions.md#def-37-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-1|定理 {n}.1-->[定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref-->
有限群の剰余類分割と位数公式、法$q$のディリクレ指標の周期性と完全乗法性、および第1直交関係。

### 単元群射影の全射性と導手・原始指標 | <!--ref:dirichlet-characters#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->・<!--ref:dirichlet-characters#def-37-3|定義 {n}.3-->[定義 37.3](./ch37-dirichlet-characters-and-l-functions.md#def-37-3)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->
約数法への単元群射影$\pi_{q, d}\colon U_q \to U_d$の全射性、および導手$f$による誘導の同値条件。
:::

法$q$のディリクレ指標$\chi \bmod q$は乗法$\chi(ab) = \chi(a)\chi(b)$を保つ関数であり、複素指数$e(at/q) = e^{2\pi i a t/q}$は加法$e((a + b)t/q) = e(at/q)e(bt/q)$を保つ関数である。**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）が円周等分と平方剰余の理論で導入した和に起源をもつ次の有限和は、乗法的世界と加法的世界を結びつける有限群上のフーリエ変換にほかならない。

<a id="def-40-1"></a>
> **定義 40.1（ガウス和$G(t, \chi)$と$G(\chi)$）**
> 正整数$q \in \mathbb{N}$、法$q$のディリクレ指標$\chi \bmod q$、および任意の整数$t \in \mathbb{Z}$に対して、有限和
>
> $$
> G(t, \chi) := \sum_{a=1}^q \chi(a)\,e\!\left(\frac{at}{q}\right)
> $$
>
> を$t$を周波数とする$\chi$の**ガウス和**（Gauss sum）と呼ぶ（$e(x) := e^{2\pi i x}$）。とくに$t = 1$の場合を
>
> $$
> G(\chi) := G(1, \chi) = \sum_{a=1}^q \chi(a)\,e\!\left(\frac{a}{q}\right)
> $$
>
> と略記する。また指標$\chi$を固定して周波数$t$の動きを見る文脈では$G_t := G(t, \chi)$とも記す。

ここで定義の基本を確かめておく。$\chi(a)$と$e(at/q)$はいずれも$a$に関して周期$q$をもつため、和の範囲は$\{1, \dots, q\}$に限らず、$\{0, 1, \dots, q - 1\}$など任意の$\bmod\,q$の完全代表系に置き換えても同じ値になる。$q \ge 2$では$\gcd(a, q) > 1$なる項がすべて$0$であるため、実質的には$1 \le a \le q - 1$かつ$\gcd(a, q) = 1$の$\varphi(q)$項だけの和である。一方、$q = 1$の自明指標$\chi_{0, 1} \equiv 1$（導手$f = 1 = q$の原始指標）では$\chi_{0, 1}(1) = 1$かつ$e(t) = 1$であるから、すべての$t \in \mathbb{Z}$に対して$G(t, \chi_{0, 1}) = 1 = \overline{\chi_{0, 1}(t)}\,G(\chi_{0, 1})$および$\lvert G(\chi_{0, 1})\rvert = 1 = \sqrt{1}$が成り立つ。

具体的な小さな法で、原始指標の振る舞いと非原始指標での破綻を見比べよう。

1. **法$q = 4$の原始指標$\chi_4$**
   $\chi_4(1) = 1,\ \chi_4(3) = -1,\ \chi_4(2) = \chi_4(4) = 0$であるから、基準値$G_1 = G(\chi_4)$は

   $$
   G(\chi_4) = e\!\left(\frac{1}{4}\right) - e\!\left(\frac{3}{4}\right) = i - (-i) = 2i
   $$

   となり、$\lvert G(\chi_4)\rvert = 2 = \sqrt{4}$を満たす。周波数$t = 0, 1, 2, 3$を計算すると、

   $$
   \begin{aligned}
   G_0 &= 1 - 1 = 0, \\
   G_1 &= 2i, \\
   G_2 &= e\!\left(\frac{2}{4}\right) - e\!\left(\frac{6}{4}\right) = -1 - (-1) = 0, \\
   G_3 &= e\!\left(\frac{3}{4}\right) - e\!\left(\frac{9}{4}\right) = -i - i = -2i = \overline{\chi_4(3)}\,G_1
   \end{aligned}
   $$

   となる。非単元$t = 0, 2$で和が$0$へ潰れるため、すべての$t \in \mathbb{Z}$で$G_t = \overline{\chi_4(t)}\,G_1$が保たれている。
2. **法$q = 6$の非原始指標$\chi^{(3)} := \chi_{0, 6}\chi_3$（破綻の例）**
   法$3$の原始指標$\chi_3$（$\chi_3(1) = 1,\ \chi_3(2) = -1,\ \chi_3(3) = 0$）では、$e(1/3) = -\frac{1}{2} + i\frac{\sqrt{3}}{2}$より$G(\chi_3) = e(1/3) - e(2/3) = i\sqrt{3}$、$\lvert G(\chi_3)\rvert = \sqrt{3}$となる。これを法$q = 6$へ誘導した$\chi^{(3)}$は、$U_6 = \{\overline{1}, \overline{5}\}$上で$\chi^{(3)}(1) = 1,\ \chi^{(3)}(5) = -1$、その他の剰余類で$0$をとる（導手$f = 3 < 6$の非主・非原始指標）。計算すると

   $$
   \begin{aligned}
   G(1, \chi^{(3)})
   &= e\!\left(\frac{1}{6}\right) - e\!\left(\frac{5}{6}\right) \\
   &= \left(\frac{1}{2} + i\frac{\sqrt{3}}{2}\right) - \left(\frac{1}{2} - i\frac{\sqrt{3}}{2}\right) \\
   &= i\sqrt{3}
   \end{aligned}
   $$

   となり、絶対値は$\sqrt{3} \ne \sqrt{6}$である。さらに非単元$t = 2$では$\overline{\chi^{(3)}(2)} = 0$であるにもかかわらず、

   $$
   \begin{aligned}
   G(2, \chi^{(3)})
   &= e\!\left(\frac{2}{6}\right) - e\!\left(\frac{10}{6}\right) \\
   &= e\!\left(\frac{1}{3}\right) - e\!\left(\frac{2}{3}\right) \\
   &= i\sqrt{3} \ne 0
   \end{aligned}
   $$

   となって分離公式$G(t, \chi) = \overline{\chi(t)}G(\chi)$が崩れる。主指標$\chi_{0, q}$（$q > 1$、導手$1 < q$）でも、$t = 0$で$G(0, \chi_{0, q}) = \varphi(q) \ne 0$となり同様に崩れる。

この対比から、$\gcd(t, q) > 1$なる非単元$t$で$G(t, \chi) = 0$となるかどうかが、分離公式と$\lvert G(\chi)\rvert = \sqrt{q}$を分ける境界であることが読み取れる<!--mn:mn-40-1-->。まず絶対値計算の土台となる加法指数の直交関係を用意しよう。

::: margin mn-40-1 | 原始性が効く場所 | 境界であることが読み取れる
$\gcd(t, q) = 1$のときは、非原始指標であっても$a \mapsto at \pmod q$の置換だけで$G(t, \chi) = \overline{\chi(t)}G(\chi)$が成り立ちます。原始性が本質的に必要になるのは、$\gcd(t, q) > 1$の非単元$t$で和が$0$へ潰れる箇所だけです。
:::

<a id="lem-40-1"></a>
> **補題 40.1（加法指数和の直交関係）**
> 正整数$q \in \mathbb{N}$と任意の整数$m \in \mathbb{Z}$に対して、
>
> $$
> \sum_{t=1}^q e\!\left(\frac{mt}{q}\right)
> = \begin{cases}
> q & (q \mid m), \\
> 0 & (q \nmid m)
> \end{cases}
> $$
>
> が成り立つ。

**証明.** $\zeta := e(m/q)$とおくと、<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref--> (3)より$\zeta^q = e(m) = 1$であり、$\zeta = 1 \iff q \mid m$である。$q \mid m$なら各項が$1$ゆえ和は$q$である。$q \nmid m$なら$\zeta \ne 1$であり、等比数列の和公式より

$$
(1 - \zeta)\sum_{t=1}^q \zeta^t = \zeta(1 - \zeta^q) = 0
$$

となるから、$1 - \zeta \ne 0$で割って$\sum_{t=1}^q \zeta^t = 0$を得る。$\blacksquare$

<a id="thm-40-1"></a>
> **定理 40.1（ガウス和の分離公式・絶対値$\lvert G(\chi)\rvert = \sqrt{q}$と共役関係）**
> $q \in \mathbb{N}$とし、$\chi \bmod q$を法$q$のディリクレ指標とする。
>
> 1. **単元での分離公式と複素共役関係**
>    $\gcd(t, q) = 1$を満たす任意の整数$t \in \mathbb{Z}$に対して
>
>    $$
>    G(t, \chi) = \overline{\chi(t)}\,G(\chi)
>    $$
>
>    が成り立つ。また複素共役をとると
>
>    $$
>    \overline{G(\chi)} = \chi(-1)\,G(\overline{\chi})
>    $$
>
>    が成り立つ。
> 2. **原始指標における全整数$t \in \mathbb{Z}$での分離公式**
>    $\chi \bmod q$が**原始指標**（導手$f = q$）であるならば、$\gcd(t, q) > 1$を満たすすべての整数$t \in \mathbb{Z}$に対して$G(t, \chi) = 0$が成り立つ。したがって(1)と合わせて、**すべての整数$t \in \mathbb{Z}$**に対して
>
>    $$
>    G(t, \chi) = \overline{\chi(t)}\,G(\chi)
>    $$
>
>    が成り立つ（$q = 1$および合成数の法$q$を含む）。
> 3. **原始指標のガウス和の絶対値と共役積**
>    $\chi \bmod q$が原始指標ならば、$\overline{\chi} \bmod q$も法$q$の原始指標であり、
>
>    $$
>    \begin{aligned}
>    \lvert G(\chi)\rvert &= \sqrt{q}, \\
>    G(\chi)\,G(\overline{\chi}) &= \chi(-1)\,q
>    \end{aligned}
>    $$
>
>    が成り立つ（とくに実原始指標$\overline{\chi} = \chi$に対しては$G(\chi)^2 = \chi(-1)\,q$となる）。

**証明.** **(1)** $\gcd(t, q) = 1$のとき、<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->（ベズーの等式）により$t t' \equiv 1 \pmod q$を満たす整数$t' \in \mathbb{Z}$が存在する（$\gcd(t', q) = 1$）。写像$b \mapsto b t' \pmod q$は法$q$の完全代表系上の全単射を与えるから、和の添字を$a \equiv b t' \pmod q$と置き換えると、周期性と完全乗法性より

$$
\begin{aligned}
G(t, \chi)
&= \sum_{b=1}^q \chi(b t')\,e\!\left(\frac{b t' t}{q}\right) \\
&= \chi(t') \sum_{b=1}^q \chi(b)\,e\!\left(\frac{b}{q}\right) \\
&= \chi(t')\,G(\chi)
\end{aligned}
$$

となる。ここで$\chi(t)\chi(t') = \chi(t t') = \chi(1) = 1$かつ$\lvert\chi(t)\rvert = 1$ゆえ$\chi(t') = \chi(t)^{-1} = \overline{\chi(t)}$であるから、$G(t, \chi) = \overline{\chi(t)}\,G(\chi)$が得られる。

また複素共役をとると$\overline{e(a/q)} = e(-a/q)$であるから、$\gcd(-1, q) = 1$に対して前段を$\overline{\chi}$と$t = -1$に適用し、

$$
\begin{aligned}
\overline{G(\chi)}
&= \sum_{a=1}^q \overline{\chi(a)}\,e\!\left(-\frac{a}{q}\right) \\
&= G(-1, \overline{\chi}) \\
&= \overline{\overline{\chi(-1)}}\,G(\overline{\chi}) \\
&= \chi(-1)\,G(\overline{\chi})
\end{aligned}
$$

を得る。

**(2)** $q = 1$のときはすべての$t \in \mathbb{Z}$で$\gcd(t, 1) = 1$であるため(1)に含まれる。以下$q \ge 2$とし、$g := \gcd(t, q) > 1$を満たす$t \in \mathbb{Z}$を固定する。

このとき$d := \frac{q}{g}$および$t_1 := \frac{t}{g} \in \mathbb{Z}$とおくと、$d \mid q$かつ$1 \le d < q$である。<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (2)より還元写像$\pi_{q, d}\colon U_q \to U_d$は全射群準同型である。もし$\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$が成り立つならば、<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)の導手の特徴づけにより$\chi$は法$d$の指標から誘導されることになり、$\chi$の導手$f$が$f \mid d$（すなわち$f \le d < q$）を満たして原始性$f = q$に反する。とくに$g = q$すなわち$d = 1$の場合でも、$\ker(\pi_{q, 1}) = U_q \subseteq \ker(\widetilde{\chi})$は$\chi = \chi_{0, q}$を意味し原始性に反する<!--mn:mn-40-2-->。

::: margin mn-40-2 | 零周波数での別見解 | 原始性に反する
$t \equiv 0 \pmod q$（$d = 1$）では$e(at/q) = 1$ゆえ$G(t, \chi) = \sum_{a=1}^q \chi(a)$そのものです。法$q \ge 2$の原始指標は主指標でないため、<!--ref:dirichlet-characters#thm-37-1|第{n}章 定理 {n}.1-->[第37章 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref--> (2)の第1直交関係から直ちに$G(0, \chi) = 0$が従います。本文の証明はこの$d = 1$も一般の約数$d < q$として一括で処理しています。
:::

ゆえに$\ker(\pi_{q, d}) \not\subseteq \ker(\widetilde{\chi})$であり、$c + q\mathbb{Z} \in \ker(\pi_{q, d}) \setminus \ker(\widetilde{\chi})$の代表元$c \in \mathbb{Z}$をとれば、$\gcd(c, q) = 1$、$c \equiv 1 \pmod d$、$\chi(c) \ne 1$を満たす。$c - 1 = k d$（$k \in \mathbb{Z}$）と書けるから、任意の$a \in \mathbb{Z}$に対して

$$
\frac{c a t}{q} - \frac{a t}{q} = \frac{(c - 1)a \cdot g t_1}{d g} = a k t_1 \in \mathbb{Z}
$$

となり、指数因子は$e(cat/q) = e(at/q)$と不変である。他方$\gcd(c, q) = 1$より$a \mapsto c a \pmod q$は完全代表系上の全単射であるから、和の順序を並べ替えて

$$
\begin{aligned}
G(t, \chi)
&= \sum_{a=1}^q \chi(c a)\,e\!\left(\frac{c a t}{q}\right) \\
&= \chi(c) \sum_{a=1}^q \chi(a)\,e\!\left(\frac{a t}{q}\right) \\
&= \chi(c)\,G(t, \chi)
\end{aligned}
$$

を得る。$\chi(c) - 1 \ne 0$で両辺を割れば$G(t, \chi) = 0$となり、$\gcd(t, q) > 1$では$\overline{\chi(t)} = 0$ゆえ全整数$t \in \mathbb{Z}$で$G(t, \chi) = \overline{\chi(t)}\,G(\chi)$が成り立つ。

**(3)** 単元群上の指標$\widetilde{\chi} \in \widehat{U_q}$の共役$\widetilde{\overline{\chi}}(u) = \overline{\widetilde{\chi}(u)}$は$\ker(\widetilde{\overline{\chi}}) = \ker(\widetilde{\chi})$を満たすため、<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)より$\overline{\chi}$の導手も$q$であり、$\overline{\chi}$も原始指標である。

次に絶対値の$2$乗の和$S := \sum_{t=1}^q \lvert G(t, \chi)\rvert^2$を$2$通りに計算する。一方では、(2)によりすべての$t \in \{1, \dots, q\}$で$G(t, \chi) = \overline{\chi(t)}\,G(\chi)$が成り立つため、

$$
S = \sum_{t=1}^q \lvert\overline{\chi(t)}\rvert^2\,\lvert G(\chi)\rvert^2 = \varphi(q)\,\lvert G(\chi)\rvert^2
$$

となる。他方では、定義を展開して有限和の順序を交換し、<!--ref:gauss-sums-functional-eq#lem-40-1|補題 {n}.1-->[補題 40.1](#lem-40-1)<!--/ref-->を$m = a - b$に適用すると（$1 \le a, b \le q$では$q \mid (a - b) \iff a = b$）、

$$
\begin{aligned}
S
&= \sum_{t=1}^q \left(\sum_{a=1}^q \chi(a)\,e\!\left(\frac{at}{q}\right)\right)\left(\sum_{b=1}^q \overline{\chi(b)}\,e\!\left(-\frac{bt}{q}\right)\right) \\
&= \sum_{a=1}^q \sum_{b=1}^q \chi(a)\overline{\chi(b)} \sum_{t=1}^q e\!\left(\frac{(a - b)t}{q}\right) \\
&= q \sum_{a=1}^q \lvert\chi(a)\rvert^2 \\
&= q\,\varphi(q)
\end{aligned}
$$

を得る。両者を比較して$\varphi(q) \ge 1$で割れば$\lvert G(\chi)\rvert^2 = q$、すなわち$\lvert G(\chi)\rvert = \sqrt{q}$を得る。最後に(1)と$\chi(-1)^2 = 1$より

$$
\begin{aligned}
G(\chi)\,G(\overline{\chi})
&= \chi(-1)\,G(\chi)\,\overline{G(\chi)} \\
&= \chi(-1)\,\lvert G(\chi)\rvert^2 \\
&= \chi(-1)\,q
\end{aligned}
$$

となり、とくに実原始指標$\overline{\chi} = \chi$では$G(\chi)^2 = \chi(-1)\,q$を得る。$\blacksquare$

では逆に、**非原始指標ではなぜ必ず非単元周波数で分離公式が崩れるのか**を一般の形で確かめよう。$\chi \bmod q$を導手$f < q$（$f \mid q,\ 1 \le f < q$）をもつ非原始指標とし、誘導元の原始指標を$\chi^* \bmod f$とする（$f = 1$の主指標$\chi_{0, q},\ q > 1$を含む）。非単元周波数$t := \frac{q}{f} \in \mathbb{N}$をとると、$t > 1$かつ$t \mid q$ゆえ$\gcd(t, q) = t > 1$であり、$\chi(t) = 0$である。他方、<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (2)により還元写像$\pi_{q, f}\colon U_q \to U_f$は全射群準同型であるから、<!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref--> (1)（ラグランジュの定理を剰余類$\ker\pi_{q, f}$による分割に適用）により、$U_f$の各単元$b + f\mathbb{Z}$の逆像（繊維）の大きさはすべて等しく$\frac{\#U_q}{\#U_f} = \frac{\varphi(q)}{\varphi(f)}$に一致する（$f = 1$でも$\#U_1 = \varphi(1) = 1$で成り立つ）。$\gcd(a, q) = 1$のとき$\chi(a) = \chi^*(a)$であり、しかも$e(at/q) = e(a/f)$は$a \bmod f$のみに依るため、繊維ごとに和を束ねると

$$
\begin{aligned}
G\!\left(\frac{q}{f}, \chi\right)
&= \sum_{\substack{1 \le a \le q \\ \gcd(a, q) = 1}} \chi^*(a)\,e\!\left(\frac{a}{f}\right) \\
&= \frac{\varphi(q)}{\varphi(f)}\,G(\chi^*)
\end{aligned}
$$

が得られる。ここで$\chi^* \bmod f$は原始指標であるから<!--ref:gauss-sums-functional-eq#thm-40-1|定理 {n}.1-->[定理 40.1](#thm-40-1)<!--/ref--> (3)より$\lvert G(\chi^*)\rvert = \sqrt{f} \ge 1$、したがって$G(q/f, \chi) \ne 0 = \overline{\chi(q/f)}\,G(\chi)$となり、すべての非原始指標で分離公式が破綻する（先ほどの法$6$の例$\chi^{(3)}$では$f = 3, t = 2$で$\frac{\varphi(6)}{\varphi(3)}G(\chi_3) = 1 \cdot i\sqrt{3}$であった）。

さらに、上の証明後半の計算$\sum_{t=1}^q \lvert G(t, \chi)\rvert^2 = q\varphi(q)$自体は原始性を仮定せず任意の指標$\chi \bmod q$で成り立つ。ここから単元$t$の和$\varphi(q)\lvert G(\chi)\rvert^2$を差し引けば、非原始指標では非単元項$\lvert G(q/f, \chi)\rvert^2 > 0$が生き残る分だけ、絶対値が必ず$\lvert G(\chi)\rvert < \sqrt{q}$へと真に縮むことが分かる。複素平面上で見れば、$G(t, \chi)$は長さ$1$のベクトルを$\varphi(q)$個足したものであり、原始指標では互いに打ち消し合って絶対値がちょうど平方根スケール$\sqrt{q}$に収まる（法$12$の具体例と主指標公式$G(\chi_{0, q}) = \mu(q)$は<!--ex:gauss-sums-functional-eq#exr-40-1|問題 {n}.1-->[問題 40.1](../exercises/ex40.md#exr-40-1)<!--/ex-->で確かめる）。

なお、すぐ下の図解および<!--ex:gauss-sums-functional-eq#exr-40-2|問題 {n}.2-->[問題 40.2](../exercises/ex40.md#exr-40-2)<!--/ex-->では、奇素数法$q$の最小正原始根$g$を用いて$\chi_j(g^k) = e(jk/(q - 1))$（$\chi_j(0) = 0$）と**指標番号$j \in \{0, \dots, q - 2\}$**を添字に用いる（たとえば$q = 5, g = 2$では$j = 2$の$\chi_2$が法$5$の二次指標を表す）。これは法を添字にする$\chi_3, \chi_4$や次節の$\chi_p$とは添字の意味が異なる点に注意したい。

<a id="fig-40-01"></a>
::: figure fig-40-01 対話型図解 40.1：ガウス和を複素平面で足す
奇素数法$q$・指標番号$j$・周波数$t$と部分和終端$M$を動かし、単位円上の回転配置と部分和折れ線$S_M = \sum_{a=1}^M \chi_j(a)e(at/q)$を見比べよう。非主指標（$j \ne 0$、原始）かつ$t \ne 0$では最終端$M = q - 1$の全和$G_t = S_{q-1}$が半径$\sqrt{q}$の円周上に乗り$G_t = \overline{\chi_j(t)}\,G_1$を満たすのに対し、主指標$j = 0$（非原始）では$G_0 = q - 1$・$G_t = -1$（$t \ne 0$）となって定理から外れる。また$q = 5, j = 2, t = 0$で$M = 2, 3, 4$を追うと、途中の$S_2 = 0$から$S_3 = -1$へ動いた後に全和$S_4 = G_0 = 0$へ戻るため、途中の部分和$S_M$と全和$G_t$を区別して観察できる。
:::

---

<a id="sec-40-2"></a>
## §40.2 二次ガウス和と平方剰余の相互法則

::: prereq
### 整数の素体$\mathbb{F}_p$と多項式の根の個数 | <!--ref:polynomial-rings#lem-26-1|第{n}章 §{n}.2 補題 {n}.1-->[第26章 §26.2 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref-->・<!--ref:polynomial-rings#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->
素体$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$の体構造と、体上の$d$次非零多項式の根は高々$d$個であること。

### 有限体$\mathbb{F}_q$の性質・二項公式と巡回乗法群 | <!--ref:finite-fields#prop-27-1|第{n}章 §{n}.1 命題 {n}.1-->[第27章 §27.1 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref-->・<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref-->・<!--ref:finite-fields#lem-27-2|§{n}.2 補題 {n}.2-->[§27.2 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref-->・<!--ref:finite-fields#thm-27-1|§{n}.3 定理 {n}.1-->[§27.3 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref-->
有限体上のフェルマーの小定理、標数$p$の体での$(x + y)^p = x^p + y^p$、任意の素数冪位数$q = p^r$の有限体$\mathbb{F}_q$の存在、および巡回群$\mathbb{F}_q^\times$における位数$d$の元の存在。

### 標数$p$のフロベニウス準同型 | <!--ref:frobenius-orbits#def-28-1|第{n}章 §{n}.1 定義 {n}.1-->[第28章 §28.1 定義 28.1](./ch28-frobenius-orbits.md#def-28-1)<!--/ref-->・<!--ref:frobenius-orbits#prop-28-1|命題 {n}.1-->[命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref-->
絶対フロベニウス写像$\varphi_p(x) = x^p$が標数$p$の体上の単射な体準同型であり素体$\mathbb{F}_p$の元を固定すること。

### 有限体上の二次指標とオイラーの規準 | <!--ref:quadratic-twists-auxiliary#def-33-1|第{n}章 §{n}.1 定義 {n}.1-->[第33章 §33.1 定義 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#def-33-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#lem-33-1|補題 {n}.1-->[補題 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#lem-33-1)<!--/ref-->
奇素数$p$上の二次指標$\chi_2$に対するオイラーの規準$a^{(p-1)/2} = \chi_2(a)\cdot 1_{\mathbb{F}_p}$、完全乗法性、および和の相殺$\sum_{a \in \mathbb{F}_p} \chi_2(a) = 0$。

### 原始指標のガウス和の二乗 | <!--ref:gauss-sums-functional-eq#thm-40-1|§{n}.1 定理 {n}.1-->[§40.1 定理 40.1](#thm-40-1)<!--/ref-->
実原始指標に対する$G(\chi)^2 = \chi(-1)\,q$および分離公式。
:::

<!--ref:gauss-sums-functional-eq#thm-40-1|§{n}.1 定理 {n}.1-->[§40.1 定理 40.1](#thm-40-1)<!--/ref-->の重要な応用として、奇素数$p$を法とする二次指標のガウス和から**平方剰余の相互法則**と第$1$・第$2$補充法則を導くことができる。後の<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->や第VI部（<!--ch:cm-fields-inert-primes-->[第43章](../outline.md#ch-cm-fields-inert-primes)<!--/ch-->）で、素数$p$が$2$次体$\mathbb{Q}(\sqrt{-d})$で分解するか不活性になるかを合同条件だけで判定する際にも、この相互法則が基盤となる。

奇素数$p \ge 3$に対して$\mathbb{Z}/p\mathbb{Z}$は素体$\mathbb{F}_p$であり、<!--ref:quadratic-twists-auxiliary#def-33-1|第{n}章 定義 {n}.1-->[第33章 定義 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#def-33-1)<!--/ref-->の$\mathbb{F}_p$上の二次指標$\chi_2$を整数環$\mathbb{Z}$へ引き戻したものがルジャンドル記号である。

<a id="def-40-2"></a>
> **定義 40.2（ルジャンドル記号と奇素数法の二次ディリクレ指標）**
> 奇素数$p \ge 3$と任意の整数$a \in \mathbb{Z}$に対し、**ルジャンドル記号**（Legendre symbol）$\left(\frac{a}{p}\right) \in \{-1, 0, 1\} \subset \mathbb{Z}$を
>
> $$
> \left(\frac{a}{p}\right) := \begin{cases}
> 0 & (p \mid a), \\
> 1 & (p \nmid a\text{ かつ } x^2 \equiv a \pmod p\text{ が整数解 }x\text{ をもつ}), \\
> -1 & (p \nmid a\text{ かつ } x^2 \equiv a \pmod p\text{ が整数解をもたない})
> \end{cases}
> $$
>
> で定義する。このとき$\chi_p(a) := \left(\frac{a}{p}\right)$は法$p$の実原始ディリクレ指標（導手$p$）を定める（添字$p$は奇素数の法を表し、図 40.1の指標番号添字$\chi_j$とは区別する）。

<!--ref:quadratic-twists-auxiliary#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#lem-33-1)<!--/ref-->より、すべての$a \in \mathbb{Z}$で**オイラーの規準**

$$
a^{(p - 1)/2} \equiv \left(\frac{a}{p}\right) \pmod p
$$

および完全乗法性$\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$、和の相殺$\sum_{a=1}^{p-1}\left(\frac{a}{p}\right) = 0$が成り立つ。$p \nmid a$で非平方元が$\frac{p - 1}{2} \ge 1$個存在するため$\chi_p \ne \chi_{0, p}$であり、$p$が素数ゆえ導手は$p$（原始指標）である。

小さな奇素数の組で平方剰余の符号の出方を確かめておこう。

- **$p = 3,\ \ell = 5$（同符号の例）**
  $\bmod\,5$の非零平方は$1^2 \equiv 4^2 \equiv 1,\ 2^2 \equiv 3^2 \equiv 4$ゆえ$\left(\frac{3}{5}\right) = -1$、一方$\bmod\,3$では$5 \equiv 2$が非平方ゆえ$\left(\frac{5}{3}\right) = -1$となり、$(-1)^{\frac{3-1}{2}\cdot\frac{5-1}{2}} = (-1)^{1 \cdot 2} = +1$と一致する。
- **$p = 3,\ \ell = 7$（符号反転の例）**
  $\bmod\,7$の非零平方は$1, 2, 4$ゆえ$\left(\frac{3}{7}\right) = -1$、一方$\bmod\,3$では$7 \equiv 1$が平方ゆえ$\left(\frac{7}{3}\right) = +1$となり、$(-1)^{\frac{3-1}{2}\cdot\frac{7-1}{2}} = (-1)^{1 \cdot 3} = -1$と一致する。

複素数上では<!--ref:gauss-sums-functional-eq#thm-40-1|定理 {n}.1-->[定理 40.1](#thm-40-1)<!--/ref--> (3)から$G(\chi_p)^2 = \left(\frac{-1}{p}\right)p$となるが、$G(\chi_p) \in \mathbb{C}$は$1$の$p$乗根の整数結合であるため、代数的整数環と素イデアル（<!--ch:number-fields-->[第42章](../outline.md#ch-number-fields)<!--/ch-->で導入）を用意せずに法$\ell$へ還元することはできない<!--mn:mn-40-3-->。そこで<!--ch:finite-fields..frobenius-orbits-->[第27章](./ch27-polynomial-rings-and-finite-fields.md)〜[第28章](./ch28-frobenius-orbits.md)<!--/ch-->で確立した標数$\ell$の有限体$E$の内部に位数$p$の元$\zeta$を直接用意し、有限体版ガウス和$\mathcal{G}$の$2$乗とフロベニウス写像$x \mapsto x^\ell$を比較する。

::: margin mn-40-3 | 複素数の還元を避ける方法 | 法$\ell$へ還元することはできない
代数的整数論のイデアル論に先回りして$\mathbb{Z}[e(1/p)]$を素イデアルで割る代わりに、標数$\ell$の有限体の中に位数$p$の元$\zeta$を最初から用意すれば、すべての計算が厳密に有限体の中で完結します。
:::

<a id="thm-40-2"></a>
> **定理 40.2（奇素数の平方剰余の補充法則と相互法則）**
> 1. **第1補充法則**
>    任意の奇素数$p \ge 3$に対して、
>
>    $$
>    \left(\frac{-1}{p}\right) = (-1)^{(p - 1)/2}
>    = \begin{cases}
>    1 & (p \equiv 1 \pmod 4), \\
>    -1 & (p \equiv 3 \pmod 4).
>    \end{cases}
>    $$
>
> 2. **第2補充法則**
>    任意の奇素数$p \ge 3$に対して、
>
>    $$
>    \left(\frac{2}{p}\right) = (-1)^{(p^2 - 1)/8}
>    = \begin{cases}
>    1 & (p \equiv 1, 7 \pmod 8), \\
>    -1 & (p \equiv 3, 5 \pmod 8).
>    \end{cases}
>    $$
>
> 3. **平方剰余の相互法則**
>    相異なる任意の奇素数$p, \ell \ge 3$（$p \ne \ell$）に対して、
>
>    $$
>    \left(\frac{p}{\ell}\right)\left(\frac{\ell}{p}\right) = (-1)^{\frac{p - 1}{2}\cdot\frac{\ell - 1}{2}}.
>    $$
>
>    すなわち$p \equiv 1 \pmod 4$または$\ell \equiv 1 \pmod 4$ならば$\left(\frac{p}{\ell}\right) = \left(\frac{\ell}{p}\right)$であり、$p \equiv \ell \equiv 3 \pmod 4$ならば$\left(\frac{p}{\ell}\right) = -\left(\frac{\ell}{p}\right)$である。

**証明.** **(1)** オイラーの規準で$a = -1$とおくと、素体$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$内で$(-1_{\mathbb{F}_p})^{(p - 1)/2} = \left(\frac{-1}{p}\right)\cdot 1_{\mathbb{F}_p}$が成り立つ。$p \ge 3$ゆえ$1_{\mathbb{F}_p} \ne -1_{\mathbb{F}_p}$であるから、符号の一致により$\left(\frac{-1}{p}\right) = (-1)^{(p - 1)/2}$が従う。

**(2)** 奇素数$p \ge 3$では連続する偶数$p - 1$と$p + 1$の一方が$4$の倍数、他方が$2$の倍数ゆえ$8 \mid (p^2 - 1)$である。<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (1)より位数$p^2$の有限体$F := \mathbb{F}_{p^2}$（標数$p$）が存在し、<!--ref:finite-fields#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref--> (2)より巡回群$F^\times$（位数$p^2 - 1$）には乗法位数$8$の元$\alpha \in F^\times$が存在する。

$(\alpha^4)^2 = \alpha^8 = 1_F$かつ$\alpha^4 \ne 1_F$ゆえ$F$内で$\alpha^4 = -1_F$、したがって$\alpha^2 + \alpha^{-2} = 0_F$である。そこで$\tau := \alpha + \alpha^{-1} \in F$とおくと、

$$
\tau^2 = \alpha^2 + 2\cdot 1_F + \alpha^{-2} = 2\cdot 1_F
$$

となる（$p \ge 3$ゆえ$2\cdot 1_F \ne 0_F$、よって$\tau \ne 0_F$）。ここで$\tau^p$を$2$通りに計算する。第$1$に、$2\cdot 1_F \in \mathbb{F}_p$に対するオイラーの規準より

$$
\begin{aligned}
\tau^p
&= (\tau^2)^{(p - 1)/2}\tau \\
&= (2\cdot 1_F)^{(p - 1)/2}\tau \\
&= \left(\frac{2}{p}\right)\tau
\end{aligned}
$$

を得る。第$2$に、$\operatorname{char}(F) = p$より<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (3)から$\tau^p = \alpha^p + \alpha^{-p}$である。$\alpha^8 = 1_F$かつ$\alpha^4 = -1_F$より、$p \equiv 1, 7 \pmod 8$（$\frac{p^2 - 1}{8}$が偶数）のとき$\alpha^p + \alpha^{-p} = \alpha + \alpha^{-1} = \tau$、$p \equiv 3, 5 \pmod 8$（$\frac{p^2 - 1}{8}$が奇数）のとき$\alpha^{\pm 3} = -\alpha^{\mp 1},\ \alpha^{\pm 5} = -\alpha^{\pm 1}$より$\alpha^p + \alpha^{-p} = -\tau$となるから、いずれの場合も

$$
\tau^p = (-1)^{(p^2 - 1)/8}\tau
$$

が成り立つ。両式を等置し$\tau \ne 0_F$で割れば$\left(\frac{2}{p}\right)\cdot 1_F = (-1)^{(p^2 - 1)/8}\cdot 1_F$となり、$1_F \ne -1_F$より$\left(\frac{2}{p}\right) = (-1)^{(p^2 - 1)/8}$を得る。

**(3)** 相異なる奇素数$p \ne \ell$をとる。$\gcd(\ell, p) = 1$よりフェルマーの小定理（<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)）から$p \mid (\ell^{p - 1} - 1)$である。$Q := \ell^{p - 1}$とおき標数$\ell$の有限体$E := \mathbb{F}_Q$（<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (1)）をとると、<!--ref:finite-fields#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref--> (2)により$E^\times$には乗法位数$p$の元$\zeta \in E^\times$が存在する（$\zeta^p = 1_E$かつ$\zeta \ne 1_E$）。

任意の整数$m \in \mathbb{Z}$に対し、$p \mid m$なら$\sum_{t=1}^p \zeta^{mt} = p\cdot 1_E$であり、$p \nmid m$なら$\zeta^m \ne 1_E$（位数$p$の最小性）かつ$(1_E - \zeta^m)\sum_{t=1}^p \zeta^{mt} = \zeta^m(1_E - \zeta^{mp}) = 0_E$ゆえ$\sum_{t=1}^p \zeta^{mt} = 0_E$となる。

これを用いて有限体$E$内にガウス和の有限体版を定義する（係数$\left(\frac{a}{p}\right) \in \{\pm 1\}$は$E$の素体$\mathbb{F}_\ell \subseteq E$の元$\pm 1_E$として掛ける）：

$$
\begin{aligned}
\mathcal{G}_t &:= \sum_{a=1}^{p-1} \left(\frac{a}{p}\right) \zeta^{at} \in E \qquad (t \in \mathbb{Z}), \\
\mathcal{G} &:= \mathcal{G}_1.
\end{aligned}
$$

まずすべての$t \in \mathbb{Z}$に対し$\mathcal{G}_t = \left(\frac{t}{p}\right)\mathcal{G}$が成り立つ。実際、$p \mid t$なら$\zeta^{at} = 1_E$ゆえ$\mathcal{G}_t = \bigl(\sum_{a=1}^{p-1}\left(\frac{a}{p}\right)\bigr)\cdot 1_E = 0_E$であり、$p \nmid t$なら$b \equiv at \pmod p$が$\{1, \dots, p - 1\}$上の全単射を与え$\left(\frac{a}{p}\right) = \left(\frac{t}{p}\right)\left(\frac{b}{p}\right)$かつ$\zeta^{at} = \zeta^b$となるため、

$$
\mathcal{G}_t = \sum_{b=1}^{p-1} \left(\frac{t}{p}\right)\left(\frac{b}{p}\right)\zeta^b = \left(\frac{t}{p}\right)\mathcal{G}
$$

となる。

次に$E$内で$\mathcal{G}^2$を直接計算する。各$a \in \{1, \dots, p - 1\}$を固定するごとに$b \equiv ac \pmod p$が$b, c \in \{1, \dots, p - 1\}$の$1$対$1$対応を与え、$\left(\frac{ab}{p}\right) = \left(\frac{a^2 c}{p}\right) = \left(\frac{c}{p}\right)$かつ$\zeta^{a+b} = \zeta^{a(1+c)}$となるから、

$$
\begin{aligned}
\mathcal{G}^2
&= \sum_{a=1}^{p-1}\sum_{b=1}^{p-1} \left(\frac{ab}{p}\right)\zeta^{a + b} \\
&= \sum_{c=1}^{p-1} \left(\frac{c}{p}\right)\sum_{a=1}^{p-1} \zeta^{a(1 + c)}
\end{aligned}
$$

を得る。内側の和$\sum_{a=1}^{p-1} \zeta^{a(1 + c)}$は、先の直交関係から$a = p$の項$1_E$を引けば、$c = p - 1$のとき$(p - 1)\cdot 1_E$、$1 \le c \le p - 2$のとき$-1_E$に等しい。よって$\sum_{c=1}^{p-1}\left(\frac{c}{p}\right) = 0$と(1)の第$1$補充法則より、

$$
\begin{aligned}
\mathcal{G}^2
&= \left(\frac{p - 1}{p}\right)(p\cdot 1_E) - \left(\sum_{c=1}^{p-1}\left(\frac{c}{p}\right)\right)\cdot 1_E \\
&= \left(\frac{-1}{p}\right)(p\cdot 1_E) \\
&= (-1)^{(p - 1)/2}p\cdot 1_E
\end{aligned}
$$

となる。ここで整数$p^* := (-1)^{(p - 1)/2} p$とおくと、$\ell \ne p$より$\ell \nmid p^*$ゆえ$p^*\cdot 1_E \ne 0_E$、とくに$\mathcal{G} \ne 0_E$である。この直接計算では$E$内で$p - 1$で割らずに済む点が要点である<!--mn:mn-40-4-->。

::: margin mn-40-4 | 割らずに直接計算する理由 | $E$内で$p - 1$で割らずに済む点が要点である
定理 40.1 (3)の絶対値計算では全周波数和から$(p - 1)\lvert G\rvert^2 = p(p - 1)$を出して$p - 1$で割りましたが、標数$\ell$の有限体$E$では$\ell \mid (p - 1)$のとき$(p - 1)\cdot 1_E = 0_E$となるため$E$内で$p - 1$で割ることができません。上の$b \equiv ac \pmod p$の置換による直接計算は$E$内で$p - 1$での除算を要しないため、$\ell \mid (p - 1)$を含むすべての奇素数$\ell \ne p$で成立します。
:::

最後に$\mathcal{G}^\ell \in E$を$2$通りに計算する。第$1$に、$\mathcal{G}^2 = p^*\cdot 1_E \in \mathbb{F}_\ell \subseteq E$より素体$\mathbb{F}_\ell$上のオイラーの規準から

$$
\begin{aligned}
\mathcal{G}^\ell
&= (\mathcal{G}^2)^{(\ell - 1)/2}\mathcal{G} \\
&= (p^*\cdot 1_E)^{(\ell - 1)/2}\mathcal{G} \\
&= \left(\frac{p^*}{\ell}\right)\mathcal{G}
\end{aligned}
$$

を得る。第$2$に、$\operatorname{char}(E) = \ell$より絶対フロベニウス写像$x \mapsto x^\ell$（<!--ref:frobenius-orbits#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref--> (1)）は体準同型であり素体$\mathbb{F}_\ell$の元$\pm 1_E$を固定するため、

$$
\begin{aligned}
\mathcal{G}^\ell
&= \left(\sum_{a=1}^{p-1}\left(\frac{a}{p}\right)\zeta^a\right)^\ell \\
&= \sum_{a=1}^{p-1}\left(\frac{a}{p}\right)\zeta^{a\ell} \\
&= \mathcal{G}_\ell \\
&= \left(\frac{\ell}{p}\right)\mathcal{G}
\end{aligned}
$$

が成り立つ。$\mathcal{G} \ne 0_E$で割り、$\ell \ge 3$ゆえ$1_E \ne -1_E$を用いると、整数として$\left(\frac{p^*}{\ell}\right) = \left(\frac{\ell}{p}\right)$が得られる。

あとは$p^* = (-1)^{(p - 1)/2} p$にルジャンドル記号の完全乗法性と(1)の第$1$補充法則を適用すれば、

$$
\begin{aligned}
\left(\frac{\ell}{p}\right)
&= \left(\frac{-1}{\ell}\right)^{(p - 1)/2}\left(\frac{p}{\ell}\right) \\
&= (-1)^{\frac{p - 1}{2}\cdot\frac{\ell - 1}{2}}\left(\frac{p}{\ell}\right)
\end{aligned}
$$

となり、両辺に$\left(\frac{p}{\ell}\right) \in \{\pm 1\}$を掛けて相互法則を得る。$\blacksquare$

ここで次章（<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->）や第VI部（<!--ch:cm-fields-inert-primes-->[第43章](../outline.md#ch-cm-fields-inert-primes)<!--/ch-->）で用いる重要な系を導く（具体的なルジャンドル記号と$2$次合同式の計算練習は<!--ex:gauss-sums-functional-eq#exr-40-3|問題 {n}.3-->[問題 40.3](../exercises/ex40.md#exr-40-3)<!--/ex-->で扱う）。法$d$が$d \equiv 7 \pmod 8$を満たす素数のとき、2次体$\mathbb{Q}(\sqrt{-d})$の判別式（後の章で定義する基本判別式$\Delta = -d$）に伴う指標$\chi_{-d}(n)$が、奇素数$p$に対し$\left(\frac{-d}{p}\right)$と符号の反転なく一致する。

<a id="cor-40-1"></a>
> **系 40.1（素数$d \equiv 7 \pmod 8$に対する指標$\chi_{-d}$と$\left(\frac{-d}{p}\right) = \left(\frac{p}{d}\right)$）**
> $d \equiv 7 \pmod 8$を満たす素数$d$に対して、$\chi_{-d}(n) := \left(\frac{n}{d}\right)$（$n \in \mathbb{Z}$）とおく。このとき次が成り立つ。
>
> 1. $\chi_{-d}$は法$d$の原始実奇指標（$\chi_{-d}(-1) = -1$）であり、さらに$\chi_{-d}(2) = +1$を満たす。
> 2. **$p = d$の場合も含む**すべての奇素数$p \ge 3$に対して、
>
>    $$
>    \left(\frac{-d}{p}\right) = \left(\frac{p}{d}\right) = \chi_{-d}(p)
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:gauss-sums-functional-eq#def-40-2|定義 {n}.2-->[定義 40.2](#def-40-2)<!--/ref-->より$\chi_{-d}$は法$d$の原始実指標である。$d \equiv 7 \pmod 8$ゆえ$d \equiv 3 \pmod 4$であり、$\frac{d - 1}{2}$は奇数、また$8 \mid (d + 1)$より$\frac{d^2 - 1}{8} = \frac{(d - 1)(d + 1)}{8}$は偶数である。したがって<!--ref:gauss-sums-functional-eq#thm-40-2|定理 {n}.2-->[定理 40.2](#thm-40-2)<!--/ref--> (1), (2)より$\chi_{-d}(-1) = \left(\frac{-1}{d}\right) = -1$かつ$\chi_{-d}(2) = \left(\frac{2}{d}\right) = +1$である。

**(2)** $p = d$のときは両辺とも$0$で等しい。$p \ne d$を奇素数とすると、<!--ref:gauss-sums-functional-eq#thm-40-2|定理 {n}.2-->[定理 40.2](#thm-40-2)<!--/ref--> (1), (3)と$1 + \frac{d - 1}{2} = \frac{d + 1}{2}$が偶数であることから、

$$
\begin{aligned}
\left(\frac{-d}{p}\right)
&= \left(\frac{-1}{p}\right)\left(\frac{d}{p}\right) \\
&= (-1)^{\frac{p - 1}{2}}\cdot (-1)^{\frac{p - 1}{2}\cdot\frac{d - 1}{2}}\left(\frac{p}{d}\right) \\
&= (-1)^{\frac{p - 1}{2}\left(1 + \frac{d - 1}{2}\right)}\left(\frac{p}{d}\right) \\
&= \left(\frac{p}{d}\right) = \chi_{-d}(p)
\end{aligned}
$$

が成り立つ。$\blacksquare$

たとえば最小の$d = 7 \equiv 7 \pmod 8$では、$\chi_{-7}(2) = +1$であり、$p = 3, 5, 7, 11$に対して$\left(\frac{-7}{3}\right) = -1 = \left(\frac{3}{7}\right)$、$\left(\frac{-7}{5}\right) = -1 = \left(\frac{5}{7}\right)$、$\left(\frac{-7}{7}\right) = 0 = \left(\frac{7}{7}\right)$、$\left(\frac{-7}{11}\right) = +1 = \left(\frac{11}{7}\right)$とすべて一致する。

::: tip ここを覚えておこう（後の章への伏線）：二次ひねり$\chi_{-d}$と不活性素数
<!--ref:gauss-sums-functional-eq#cor-40-1|系 {n}.1-->[系 40.1](#cor-40-1)<!--/ref-->で確かめた$d \equiv 7 \pmod 8$の原始実奇指標$\chi_{-d}$は、本書後半で$2$つの主役を演じます。
- **次章（<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->）での役割**
  フィルタ因子$(1 - \chi_{-d}(n))$を素数冪和に掛け、$\chi_{-d}(2) = +1$による$2$の素数の除外や、$L(s, \chi_{-d})$の関数等式（<!--ref:gauss-sums-functional-eq#sec-40-4|§{n}.4-->[§40.4](#sec-40-4)<!--/ref-->の<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](#thm-40-3)<!--/ref-->）によって$\chi_{-d}$の対称性を扱いながら、ディリクレGRHの片側帰着へ進みます。
- **第VI〜VII部（<!--ch:cm-fields-inert-primes-->[第43章](../outline.md#ch-cm-fields-inert-primes)<!--/ch-->以降）での役割**
  虚2次体$\mathbb{Q}(\sqrt{-d})$では、素数$p \ge 3$が分解・不活性・分岐のいずれを辿るかが$\left(\frac{-d}{p}\right) = \chi_{-d}(p)$の符号で決まり、とりわけ$\chi_{-d}(p) = -1$となる**不活性素数**がアルポゲ証明の鍵となります（これらの詳細は後の章で改めて定式化・証明します）。
:::

---

<a id="sec-40-3"></a>
## §40.3 パリティと指標付きテータ関数の反転公式

::: prereq
### シュワルツ空間とフーリエ変換の微分則 | <!--ref:improper-schwartz#thm-17-3|第{n}章 §{n}.3 定理 {n}.3-->[第17章 §17.3 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref-->
$f \in \mathcal{S}(\mathbb{R})$に対する$\widehat{f} \in \mathcal{S}(\mathbb{R})$とフーリエ変換の微分則$(\widehat{f})'(y) = \widehat{-2\pi i x f(x)}(y)$。

### ガウス関数のフーリエ自己双対性とスケール変換 | <!--ref:fourier#thm-18-1|第{n}章 §{n}.1 定理 {n}.1-->[第18章 §18.1 定理 18.1](./ch18-fourier-transform-and-inversion.md#thm-18-1)<!--/ref-->
$g_\alpha(x) = e^{-\pi\alpha x^2}$に対する$\widehat{g_\alpha}(y) = \alpha^{-1/2}e^{-\pi y^2/\alpha}$。

### シフト付きポアソン和公式とヤコビのテータ関数 | <!--ref:poisson-theta#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref-->・<!--ref:poisson-theta#def-19-2|§{n}.3 定義 {n}.2-->[§19.3 定義 19.2](./ch19-fourier-series-poisson-and-theta.md#def-19-2)<!--/ref-->・<!--ref:poisson-theta#thm-19-3|定理 {n}.3-->[定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref-->
$\mathcal{S}(\mathbb{R})$に対するシフト付きポアソン和公式と、ヤコビのテータ関数$\theta(t) = \sum_{n \in \mathbb{Z}} e^{-\pi n^2 t}$および$\theta(1/t) = \sqrt{t}\,\theta(t)$。

### 原始指標のガウス和 | <!--ref:gauss-sums-functional-eq#thm-40-1|§{n}.1 定理 {n}.1-->[§40.1 定理 40.1](#thm-40-1)<!--/ref-->
すべての整数$t \in \mathbb{Z}$に対する分離公式$G(t, \chi) = \overline{\chi(t)}G(\chi)$、$\lvert G(\chi)\rvert = \sqrt{q}$、および$G(\chi)G(\overline{\chi}) = \chi(-1)q$。
:::

いよいよディリクレ$L$関数の関数等式へ向かう第$1$段階として、指標付きテータ級数とその反転公式を整える。まず指標の偶奇によってテータ級数の形が$2$通りに分かれる仕組みを確認しよう。

完全乗法性より$\chi(-1)^2 = \chi(1) = 1$であるから、任意のディリクレ指標$\chi \bmod q$について$\chi(-1)$は$+1$または$-1$のいずれかをとる。たとえば法$q = 5$の二次指標$\chi_5(a) := \left(\frac{a}{5}\right)$では$\chi_5(-1) = \left(\frac{4}{5}\right) = +1$（偶指標）であり、法$q = 4$の指標$\chi_4$では$\chi_4(-1) = \chi_4(3) = -1$（奇指標）である。

もし奇指標$\chi_4$に対して素朴に$\sum_{n \in \mathbb{Z}} \chi_4(n)e^{-\pi n^2 t/4}$を作ると、$n$の項と$-n$の項が$\chi_4(-n) = -\chi_4(n)$により打ち消し合い、すべての$t > 0$で和が$0$になってしまう。そこで奇指標には重み$n^1 = n$を掛けた$\sum_{n \in \mathbb{Z}} n\,\chi_4(n)e^{-\pi n^2 t/4}$を考えると、$(-n)\chi_4(-n) = n\chi_4(n)$となって正負の項が同じ符号で足し合わさる。しかも次節で$\operatorname{Re}(s) > 1$のメリン変換をとる際、各正整数$n \ge 1$の項に対してガンマ関数の引数を$\frac{s + 1}{2}$にずらし$\int_0^\infty n e^{-\pi n^2 t/q} t^{(s + 1)/2 - 1}\,dt$を計算すれば、**$n \ge 1$では$(n^2)^{-(s + 1)/2} = n^{-s - 1}$**であるから$n \cdot (n^2)^{-(s + 1)/2} = n^{-s}$となって重み$n$がちょうど相殺されるのである。

<a id="def-40-3"></a>
> **定義 40.3（指標のパリティ$\mathfrak{a}$・指標付きテータ級数$\theta(t, \chi)$と根数$\varepsilon(\chi)$）**
> 正整数$q \in \mathbb{N}$と法$q$のディリクレ指標$\chi \bmod q$に対して、次を定める。
>
> 1. **パリティ$\mathfrak{a}$**
>    $\chi(-1) = (-1)^{\mathfrak{a}}$を満たす$\mathfrak{a} \in \{0, 1\}$を$\chi$の**パリティ**（parity）という。$\mathfrak{a} = 0$（$\chi(-1) = 1$）のとき$\chi$を**偶指標**（even character）、$\mathfrak{a} = 1$（$\chi(-1) = -1$）のとき**奇指標**（odd character）という（共役指標$\overline{\chi}$のパリティも同じ$\mathfrak{a}$である）。
> 2. **指標付きテータ級数**
>    実数$t > 0$に対し、規約$0^0 := 1$のもとで
>
>    $$
>    \theta(t, \chi) := \sum_{n \in \mathbb{Z}} n^{\mathfrak{a}}\,\chi(n)\,e^{-\pi n^2 t / q} \qquad (t > 0)
>    $$
>
>    と定める。$q \ge 2$では$\chi(0) = 0$ゆえ$n = 0$の項が消えて$\theta(t, \chi) = 2\sum_{n=1}^\infty n^{\mathfrak{a}}\chi(n)e^{-\pi n^2 t/q}$となる一方、$q = 1$（$\chi_{0, 1} \equiv 1,\ \mathfrak{a} = 0$）では$n = 0$の項が$1$となり<!--ref:poisson-theta#def-19-2|第{n}章 定義 {n}.2-->[第19章 定義 19.2](./ch19-fourier-series-poisson-and-theta.md#def-19-2)<!--/ref-->のヤコビのテータ関数$\theta(t)$に一致する。
> 3. **根数（原始指標に対する定義）**
>    $\chi \bmod q$が**原始指標**であるとき、$\chi$の**根数**（root number）$\varepsilon(\chi)$を
>
>    $$
>    \varepsilon(\chi) := \frac{i^{-\mathfrak{a}}\,G(\chi)}{\sqrt{q}}
>    $$
>
>    と定める。

ポアソン和公式を$\theta(t, \chi)$へ適用するために、ガウス核に$x^{\mathfrak{a}}$を掛けた関数のフーリエ変換を計算しておこう。根数に現れる因子$i^{-\mathfrak{a}}$の由来がここで決まる。

<a id="lem-40-2"></a>
> **補題 40.2（$x^{\mathfrak{a}} e^{-\pi \alpha x^2}$のフーリエ変換）**
> 任意の実数$\alpha > 0$および$\mathfrak{a} \in \{0, 1\}$に対して、関数$h_{\alpha, \mathfrak{a}}(x) := x^{\mathfrak{a}} e^{-\pi \alpha x^2}$はシュワルツ空間$\mathcal{S}(\mathbb{R})$に属し、すべての$y \in \mathbb{R}$に対してそのフーリエ変換は
>
> $$
> \widehat{h_{\alpha, \mathfrak{a}}}(y) = \frac{i^{-\mathfrak{a}}}{\alpha^{(1 + 2\mathfrak{a})/2}}\,y^{\mathfrak{a}}\,e^{-\pi y^2 / \alpha}
> $$
>
> で与えられる（$\mathfrak{a} = 0$では$\alpha^{-1/2}e^{-\pi y^2/\alpha}$、$\mathfrak{a} = 1$では$-i\alpha^{-3/2}y e^{-\pi y^2/\alpha}$）。

**証明.** $g_\alpha(x) := e^{-\pi \alpha x^2} \in \mathcal{S}(\mathbb{R})$であり、$\mathcal{S}(\mathbb{R})$は多項式乗算について閉じているため$h_{\alpha, \mathfrak{a}} \in \mathcal{S}(\mathbb{R})$である。

$\mathfrak{a} = 0$の場合は<!--ref:fourier#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-fourier-transform-and-inversion.md#thm-18-1)<!--/ref--> (2)そのものにより$\widehat{h_{\alpha, 0}}(y) = \alpha^{-1/2}e^{-\pi y^2/\alpha}$が成り立つ。

$\mathfrak{a} = 1$の場合は、<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (2)（$m = 1$）より$(\widehat{g_\alpha})'(y) = \widehat{-2\pi i x\,g_\alpha(x)}(y) = -2\pi i\,\widehat{h_{\alpha, 1}}(y)$である。したがって$-2\pi i$で割って計算すると、

$$
\begin{aligned}
\widehat{h_{\alpha, 1}}(y)
&= -\frac{1}{2\pi i}\,(\widehat{g_\alpha})'(y) \\
&= \frac{i}{2\pi}\left(\frac{1}{\sqrt{\alpha}}\cdot\left(-\frac{2\pi y}{\alpha}\right)e^{-\pi y^2 / \alpha}\right) \\
&= -\frac{i}{\alpha^{3/2}}\,y\,e^{-\pi y^2 / \alpha} \\
&= \frac{i^{-1}}{\alpha^{(1 + 2)/2}}\,y^1\,e^{-\pi y^2 / \alpha}
\end{aligned}
$$

となり、$\mathfrak{a} \in \{0, 1\}$の両方で主張が示された。$\blacksquare$

なお、本書のフーリエ変換は$\int_{-\infty}^\infty f(x)e^{-2\pi i x y}\,dx$（指数に負符号）で正規化されているため、$\mathfrak{a} = 1$の微分則から現れる因子が$+i$ではなく$i^{-1} = -i$となる。では、この補題とポアソン和公式、そして<!--ref:gauss-sums-functional-eq#thm-40-1|定理 {n}.1-->[定理 40.1](#thm-40-1)<!--/ref-->を組み合わせて、指標付きテータ反転公式と端の指数減衰評価を証明しよう。

<a id="prop-40-1"></a>
> **命題 40.1（原始指標の根数と指標付きテータ反転公式・端の指数減衰）**
> $q \in \mathbb{N}$とし、$\chi \bmod q$をパリティ$\mathfrak{a} \in \{0, 1\}$をもつ**原始ディリクレ指標**とする。
>
> 1. **根数の単位絶対値と共役関係**
>    根数$\varepsilon(\chi) = \frac{i^{-\mathfrak{a}}G(\chi)}{\sqrt{q}}$は
>
>    $$
>    \begin{aligned}
>    \lvert\varepsilon(\chi)\rvert &= 1, \\
>    \varepsilon(\chi)\,\varepsilon(\overline{\chi}) &= 1
>    \end{aligned}
>    $$
>
>    を満たす（したがって$\varepsilon(\overline{\chi}) = \varepsilon(\chi)^{-1} = \overline{\varepsilon(\chi)}$）。
> 2. **級数の絶対収束と指標付きテータ反転公式**
>    すべての実数$t > 0$に対して級数$\theta(t, \chi)$は絶対収束し、**指標付きテータ反転公式**
>
>    $$
>    \theta(t, \chi) = \frac{\varepsilon(\chi)}{t^{\mathfrak{a} + 1/2}}\,\theta\!\left(\frac{1}{t}, \overline{\chi}\right) \qquad (t > 0)
>    $$
>
>    が成り立つ。
> 3. **$t \to \infty$および$t \to 0+$における指数減衰評価**
>    定数$C_q := 2\sum_{n=1}^\infty n\,e^{-\pi n^2 / (2q)} < \infty$とおく。$q > 1$のときは、
>
>    $$
>    \begin{aligned}
>    \lvert\theta(t, \chi)\rvert &\le C_q\,e^{-\pi t / (2q)} && (t \ge 1), \\
>    \lvert\theta(t, \chi)\rvert &\le \frac{C_q}{t^{\mathfrak{a} + 1/2}}\,e^{-\pi / (2qt)} && (0 < t \le 1)
>    \end{aligned}
>    $$
>
>    が成り立つ（$\overline{\chi}$についても同じ上界が成り立つ）。また$q = 1$（$\theta(t, \chi_{0, 1}) = \theta(t)$）のときは、$n = 0$の定数項$1$を除いた差が$0 < \theta(t) - 1 \le C_1\,e^{-\pi t/2}$（$t \ge 1$）を満たす。

**証明.** **(1)** <!--ref:gauss-sums-functional-eq#thm-40-1|定理 {n}.1-->[定理 40.1](#thm-40-1)<!--/ref--> (3)より$\lvert G(\chi)\rvert = \sqrt{q}$かつ$G(\chi)G(\overline{\chi}) = \chi(-1)q = (-1)^{\mathfrak{a}}q$であり、$\overline{\chi}$のパリティも同じ$\mathfrak{a}$であるから、

$$
\begin{aligned}
\lvert\varepsilon(\chi)\rvert
&= \frac{\lvert i^{-\mathfrak{a}}\rvert\,\lvert G(\chi)\rvert}{\sqrt{q}} = 1, \\
\varepsilon(\chi)\,\varepsilon(\overline{\chi})
&= \frac{i^{-2\mathfrak{a}}\,G(\chi)G(\overline{\chi})}{q} = (-1)^{\mathfrak{a}}(-1)^{\mathfrak{a}} = 1
\end{aligned}
$$

が成り立つ。

**(2)** $t > 0$を固定する。$n = 0$の単項（$q = 1$なら$1$、$q \ge 2$なら$0$）を切り離すと、$\lvert n\rvert \ge 1$（すなわち$n \ne 0$）なる各整数$n$に対して$n^2 \ge \lvert n\rvert$かつ$\lvert n^{\mathfrak{a}}\rvert \le \lvert n\rvert$ゆえ

$$
\left\lvert n^{\mathfrak{a}}\,\chi(n)\,e^{-\pi n^2 t / q}\right\rvert \le \lvert n\rvert\,e^{-\pi \lvert n\rvert t / q}
$$

が成り立つ。$r := e^{-\pi t/q} \in (0, 1)$とおけば比判定法により$2\sum_{n=1}^\infty n r^n < \infty$であるから、級数$\theta(t, \chi)$は絶対収束する。

絶対収束のもとで和の添字を$n = mq + a$（$a \in \{1, \dots, q\},\ m \in \mathbb{Z}$）と剰余類ごとに分け、$\chi(mq + a) = \chi(a)$を用いると、

$$
\begin{aligned}
\theta(t, \chi)
&= \sum_{a=1}^q \chi(a) \sum_{m \in \mathbb{Z}} (mq + a)^{\mathfrak{a}}\,e^{-\pi(mq + a)^2 t/q} \\
&= q^{\mathfrak{a}} \sum_{a=1}^q \chi(a) \sum_{m \in \mathbb{Z}} h_{qt, \mathfrak{a}}\!\left(m + \frac{a}{q}\right)
\end{aligned}
$$

となる（$h_{qt, \mathfrak{a}}(x) = x^{\mathfrak{a}}e^{-\pi q t x^2} \in \mathcal{S}(\mathbb{R})$）。各$a$に対する内側の無限和にシフト付きポアソン和公式（<!--ref:poisson-theta#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref--> (2)）と<!--ref:gauss-sums-functional-eq#lem-40-2|補題 {n}.2-->[補題 40.2](#lem-40-2)<!--/ref-->（$\alpha = qt$）を適用すると、

$$
\begin{aligned}
\sum_{m \in \mathbb{Z}} h_{qt, \mathfrak{a}}\!\left(m + \frac{a}{q}\right)
&= \sum_{k \in \mathbb{Z}} \widehat{h_{qt, \mathfrak{a}}}(k)\,e\!\left(\frac{ak}{q}\right) \\
&= \frac{i^{-\mathfrak{a}}}{(qt)^{\mathfrak{a} + 1/2}} \sum_{k \in \mathbb{Z}} k^{\mathfrak{a}}\,e^{-\pi k^2/(qt)}\,e\!\left(\frac{ak}{q}\right)
\end{aligned}
$$

が得られる（右辺も$k$について絶対収束する）。これを代入して$q^{\mathfrak{a}}$を分子・分母で約分し、有限和$\sum_{a=1}^q$と絶対収束級数$\sum_{k \in \mathbb{Z}}$を交換すると、

$$
\begin{aligned}
\theta(t, \chi)
&= \frac{i^{-\mathfrak{a}}}{\sqrt{q}\,t^{\mathfrak{a} + 1/2}} \sum_{k \in \mathbb{Z}} k^{\mathfrak{a}}\,\left(\sum_{a=1}^q \chi(a)\,e\!\left(\frac{ak}{q}\right)\right) e^{-\pi k^2 / (qt)} \\
&= \frac{i^{-\mathfrak{a}}}{\sqrt{q}\,t^{\mathfrak{a} + 1/2}} \sum_{k \in \mathbb{Z}} k^{\mathfrak{a}}\,G(k, \chi)\,e^{-\pi k^2 / (qt)}
\end{aligned}
$$

となる。ここで$\chi$は原始指標であるから、**非単元を含むすべての整数$k \in \mathbb{Z}$**に対して<!--ref:gauss-sums-functional-eq#thm-40-1|定理 {n}.1-->[定理 40.1](#thm-40-1)<!--/ref--> (2)の分離公式$G(k, \chi) = \overline{\chi(k)}\,G(\chi)$が適用できる。よって$\varepsilon(\chi) = i^{-\mathfrak{a}}G(\chi)/\sqrt{q}$をくくり出せば、

$$
\begin{aligned}
\theta(t, \chi)
&= \frac{\varepsilon(\chi)}{t^{\mathfrak{a} + 1/2}} \sum_{k \in \mathbb{Z}} k^{\mathfrak{a}}\,\overline{\chi(k)}\,e^{-\pi k^2 / (qt)} \\
&= \frac{\varepsilon(\chi)}{t^{\mathfrak{a} + 1/2}}\,\theta\!\left(\frac{1}{t}, \overline{\chi}\right)
\end{aligned}
$$

となり、非単元項まで含めて一つのテータ級数へまとまる<!--mn:mn-40-5-->。

::: margin mn-40-5 | 非単元項の扱い | 非単元項まで含めて一つのテータ級数へまとまる
ポアソン和公式の双対側には$\gcd(k, q) > 1$の$k$（$k = 0$を含む）もすべて現れます。もし$\chi$が非原始なら<!--ref:gauss-sums-functional-eq#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->で見た通り$G(q/f, \chi) \ne 0$が残るため、右辺が$\theta(1/t, \overline{\chi})$単体にまとまりません。これが関数等式をまず原始指標に限って証明する理由です。
:::

**(3)** すべての$t \ge 1$と$n \ge 1$に対して

$$
n^2 t - \frac{1}{2}n^2 - \frac{1}{2}t = \frac{1}{2}(n^2 - 1)(t - 1) + \frac{1}{2}(n^2 t - 1) \ge 0
$$

ゆえ$n^2 t \ge \frac{1}{2}n^2 + \frac{1}{2}t$である。$q > 1$のときは$n = 0$の項が$0$で$\theta(t, \chi) = 2\sum_{n=1}^\infty n^{\mathfrak{a}}\chi(n)e^{-\pi n^2 t/q}$であるから、$t \ge 1$では

$$
\begin{aligned}
\lvert\theta(t, \chi)\rvert
&\le 2\sum_{n=1}^\infty n\,e^{-\pi n^2 / (2q)}\,e^{-\pi t / (2q)} \\
&= C_q\,e^{-\pi t / (2q)}
\end{aligned}
$$

が得られる（$C_q = 2\sum_{n=1}^\infty n e^{-\pi n^2/(2q)} < \infty$）。$0 < t \le 1$では$1/t \ge 1$ゆえ$\overline{\chi}$に対する上界$\lvert\theta(1/t, \overline{\chi})\rvert \le C_q e^{-\pi/(2qt)}$を(2)の反転公式と$\lvert\varepsilon(\chi)\rvert = 1$に代入すれば、直ちに$\lvert\theta(t, \chi)\rvert \le C_q t^{-\mathfrak{a} - 1/2}e^{-\pi/(2qt)}$が従う。$q = 1$では$\theta(t) - 1 = 2\sum_{n=1}^\infty e^{-\pi n^2 t}$の各項が正であり同様に$C_1 e^{-\pi t/2}$で抑えられる。$\blacksquare$

最後に、根数$\varepsilon(\chi) = i^{-\mathfrak{a}}G(\chi)/\sqrt{q}$の符号因子が$i^{+\mathfrak{a}}$ではなく$i^{-\mathfrak{a}}$である理由を、法$q = 4$の原始奇指標$\chi_4$（$\mathfrak{a} = 1,\ \overline{\chi_4} = \chi_4$）における$t = 1$の値で厳密に確かめよう。$\theta(1, \chi_4) = 2\sum_{n=1}^\infty n\chi_4(n)e^{-\pi n^2/4}$であり、$x \ge 1$上で関数$f(x) := x\,e^{-\pi x^2 / 4}$を定めると、導関数は

$$
f'(x) = \left(1 - \frac{\pi x^2}{2}\right)e^{-\pi x^2 / 4}
$$

となる。すべての$x \ge 1$で$\frac{\pi x^2}{2} \ge \frac{\pi}{2} > 1$（$\pi > 3$）が成り立つため$f'(x) < 0$、すなわち**$f(x)$は$[1, \infty)$上で狭義単調減少**である。絶対収束級数$\theta(1, \chi_4)$を連続する奇数の組$(4m + 1, 4m + 3)$（$m \in \mathbb{Z}_{\ge 0}$）ごとに束ねると、$\chi_4(4m + 1) = +1,\ \chi_4(4m + 3) = -1$より

$$
\theta(1, \chi_4) = 2\sum_{m=0}^\infty \bigl(f(4m + 1) - f(4m + 3)\bigr)
$$

となる。狭義単調減少性よりすべての$m \ge 0$で$f(4m + 1) - f(4m + 3) > 0$が成り立つから、初めの数項の大小にとどまらず全項を通じて**$\theta(1, \chi_4) > 0$**（とくに$\theta(1, \chi_4) \ne 0$）が保証される。そこで<!--ref:gauss-sums-functional-eq#prop-40-1|命題 {n}.1-->[命題 40.1](#prop-40-1)<!--/ref--> (2)に$t = 1$を代入すると$\theta(1, \chi_4) = \varepsilon(\chi_4)\theta(1, \chi_4)$ゆえ$\varepsilon(\chi_4) = +1$でなければならず、<!--ref:gauss-sums-functional-eq#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->で求めた$G(\chi_4) = 2i$に対して$\varepsilon(\chi_4) = \frac{i^{-1}(2i)}{\sqrt{4}} = +1$が見事に一致する（もし$i^{+1}$としていれば$-1$となり矛盾する）。

---

<a id="sec-40-4"></a>
## §40.4 完備化$L$関数$\xi(s, \chi)$の解析接続と関数等式

::: prereq
### 正底の複素べき$a^s$の整関数性 | <!--ref:complex-powers#prop-5-3|第{n}章 §{n}.4 命題 {n}.3-->[第5章 §5.4 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref-->
$a > 0$に対する$s \mapsto a^s$の整関数性、無零点性、および共役$\overline{a^{\overline{s}}} = a^s$。

### 一致の定理とパラメータ付き広義積分の正則性 | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-4|§{n}.3 定理 {n}.4-->[§7.3 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->
一致の定理と、コンパクト一様可積分優関数のもとでの広義積分の正則性。

### ガンマ関数のオイラー積分・極・共役対称性と$1/\Gamma(s)$の整関数性 | <!--ref:gamma-function#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->・<!--ref:gamma-function#thm-11-1|定理 {n}.1-->[定理 11.1](./ch11-gamma-function-and-reflection.md#thm-11-1)<!--/ref-->・<!--ref:gamma-function#thm-11-2|§{n}.2 定理 {n}.2-->[§11.2 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref-->
$\operatorname{Re}(w) > 0$のオイラー積分、$\overline{\Gamma(\overline{w})} = \Gamma(w)$、$\Gamma(w)$の単純極$\mathbb{Z}_{\le 0}$と無零点性、および$1/\Gamma(w)$の整関数性。

### 無限級数と広義積分の項別積分交換 | <!--ref:improper-schwartz#cor-17-1|第{n}章 §{n}.2 系 {n}.1-->[第17章 §17.2 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->
絶対積分総和有限かつ局所一様収束のもとでの$\int\sum = \sum\int$。

### メリン変換 | <!--ref:mellin#def-20-1|第{n}章 §{n}.1 定義 {n}.1-->[第20章 §20.1 定義 20.1](./ch20-mellin-transform-and-smoothing.md#def-20-1)<!--/ref-->
$(0, \infty)$上の関数のメリン変換$\int_0^\infty f(t)t^{w-1}\,dt$。

### リーマン第2証明によるテータ積分表示 | <!--ref:riemann-1859#thm-24-1|第{n}章 §{n}.2 定理 {n}.1-->[第24章 §24.2 定理 24.1](./ch24-reading-riemann-1859.md#thm-24-1)<!--/ref-->
ヤコビのテータ関数$\theta(t) - 1$のメリン変換による$q = 1$の極分離と対称表示。

### ディリクレ$L$関数の有限因子分解と$\operatorname{Re}(s) > 0$への接続 | <!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 §{n}.1 命題 {n}.1-->[第38章 §38.1 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-38-1|§{n}.2 定理 {n}.1-->[§38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->
非原始指標の有限オイラー因子分解および$\operatorname{Re}(s) > 0$への解析接続。

### 閉半平面$\operatorname{Re}(s) \ge 1$における非主指標$L(s, \chi)$の無零点性 | <!--ex:primes-in-progressions#exr-39-2|第{n}章 問題 {n}.2-->[第39章 問題 39.2](../exercises/ex39.md#exr-39-2)<!--/ex-->
非主指標に対する$\operatorname{Re}(s) \ge 1$での$L(s, \chi) \ne 0$。

### 指標付きテータ反転公式と端の指数減衰 | <!--ref:gauss-sums-functional-eq#def-40-3|§{n}.3 定義 {n}.3-->[§40.3 定義 40.3](#def-40-3)<!--/ref-->・<!--ref:gauss-sums-functional-eq#prop-40-1|命題 {n}.1-->[命題 40.1](#prop-40-1)<!--/ref-->
パリティ$\mathfrak{a}$・根数$\varepsilon(\chi)$・指標付きテータ級数$\theta(t, \chi)$の反転公式と指数減衰評価。
:::

<!--ref:gauss-sums-functional-eq#prop-40-1|§{n}.3 命題 {n}.1-->[§40.3 命題 40.1](#prop-40-1)<!--/ref-->で得た指標付きテータ反転公式をメリン変換に通し、ディリクレ$L$関数の全平面への解析接続と関数等式を完成させよう。

まず$\operatorname{Re}(s) > 1$において$\operatorname{Re}\bigl(\frac{s + \mathfrak{a}}{2}\bigr) > \frac{1}{2} > 0$であるから、**各正整数$n \ge 1$**に対して<!--ref:gamma-function#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->で$u = \frac{\pi n^2 t}{q}$（$du = \frac{\pi n^2}{q}\,dt$）と変数変換すると、$n \ge 1$ゆえ$(n^2)^{-(s + \mathfrak{a})/2} = n^{-s - \mathfrak{a}}$が成り立ち、

$$
\begin{aligned}
\int_0^\infty n^{\mathfrak{a}}\,e^{-\pi n^2 t / q}\,t^{(s + \mathfrak{a})/2 - 1}\,dt
&= n^{\mathfrak{a}}\left(\frac{q}{\pi n^2}\right)^{(s + \mathfrak{a})/2}\Gamma\!\left(\frac{s + \mathfrak{a}}{2}\right) \\
&= \left(\frac{q}{\pi}\right)^{(s + \mathfrak{a})/2}\Gamma\!\left(\frac{s + \mathfrak{a}}{2}\right) n^{-s}
\end{aligned}
$$

が得られる。この右辺に現れるガンマ因子を$L(s, \chi)$に掛けたものが完備化ディリクレ$L$関数である。

<a id="def-40-4"></a>
> **定義 40.4（完備化ディリクレ$L$関数$\xi(s, \chi)$）**
> 正整数$q \in \mathbb{N}$とパリティ$\mathfrak{a} \in \{0, 1\}$をもつ法$q$の**原始ディリクレ指標**$\chi \bmod q$に対して、$\operatorname{Re}(s) > 1$上で**完備化ディリクレ$L$関数**（completed Dirichlet $L$-function）を
>
> $$
> \xi(s, \chi) := \left(\frac{q}{\pi}\right)^{(s + \mathfrak{a})/2} \Gamma\!\left(\frac{s + \mathfrak{a}}{2}\right) L(s, \chi)
> $$
>
> と定める（$q = 1$では$\xi(s, \chi_{0, 1}) = \pi^{-s/2}\Gamma(s/2)\zeta(s)$であり、<!--ch:functional-equation-->[第13章](./ch13-functional-equation-and-xi.md)<!--/ch-->の整関数$\xi(s)$との間に$\xi(s) = \frac{1}{2}s(s - 1)\xi(s, \chi_{0, 1})$の関係がある）。

$q > 1$の原始指標と$q = 1$の自明指標$\chi_{0, 1}$とでは、$\theta(t, \chi)$における$n = 0$の定数項の有無によって$\xi(s, \chi)$の特異点の有無が分かれる。$q > 1$では$n = 0$の項が消えているため$\xi(s, \chi)$自身が$\mathbb{C}$全体で整関数になり、$q = 1$では$n = 0$の定数項$1$を引いて絶対収束メリン積分を組むことで$s = 0, 1$の単純極が分離される。

<a id="thm-40-3"></a>
> **定理 40.3（原始指標の完備化$L$関数$\xi(s, \chi)$の解析接続と関数等式）**
> $q \in \mathbb{N}$とし、$\chi \bmod q$をパリティ$\mathfrak{a} \in \{0, 1\}$をもつ**原始ディリクレ指標**とする。
>
> 1. **$q > 1$の原始指標に対する整関数接続・対称形関数等式と共役対称性**
>    $q > 1$のとき、$\xi(s, \chi)$および$L(s, \chi)$はいずれも$\mathbb{C}$全体上の**整関数**へただ$1$通りに解析接続される。すべての$s \in \mathbb{C}$に対して次の積分表示（両積分とも$\mathbb{C}$上で絶対かつ広義一様収束する）および**対称形関数等式**が成り立つ：
>
>    $$
>    \begin{aligned}
>    \xi(s, \chi)
>    &= \frac{1}{2}\int_1^\infty \theta(t, \chi)\,t^{(s + \mathfrak{a})/2 - 1}\,dt \\
>    &\quad + \frac{\varepsilon(\chi)}{2}\int_1^\infty \theta(t, \overline{\chi})\,t^{(1 - s + \mathfrak{a})/2 - 1}\,dt, \\
>    \xi(s, \chi) &= \varepsilon(\chi)\,\xi(1 - s, \overline{\chi}).
>    \end{aligned}
>    $$
>
>    さらにすべての$s \in \mathbb{C}$に対して複素共役対称性$\overline{L(\overline{s}, \chi)} = L(s, \overline{\chi})$および$\overline{\xi(\overline{s}, \chi)} = \xi(s, \overline{\chi})$が成り立つ。
> 2. **$q = 1$（自明指標$\chi_{0, 1} \equiv 1$）における極と関数等式**
>    $q = 1$（$\mathfrak{a} = 0,\ \varepsilon(\chi_{0, 1}) = 1,\ \theta(t, \chi_{0, 1}) = \theta(t)$）のときは、$n = 0$の定数項$1$を除いたメリン積分$\xi(s, \chi_{0, 1}) = \frac{1}{2}\int_0^\infty \bigl(\theta(t) - 1\bigr)t^{s/2 - 1}\,dt$（$\operatorname{Re}(s) > 1$で絶対収束）から
>
>    $$
>    \begin{aligned}
>    \xi(s, \chi_{0, 1})
>    &= \frac{1}{s(s - 1)} \\
>    &\quad + \frac{1}{2}\int_1^\infty \bigl(\theta(t) - 1\bigr)\bigl(t^{s/2} + t^{(1 - s)/2}\bigr)\frac{dt}{t}
>    \end{aligned}
>    $$
>
>    が得られ、$\xi(s, \chi_{0, 1})$は$\mathbb{C} \setminus \{0, 1\}$上の正則関数（$s = 0$に留数$-1$、$s = 1$に留数$+1$の単純極をもつ有理型関数）へただ$1$通りに解析接続され、すべての$s \in \mathbb{C} \setminus \{0, 1\}$で$\xi(s, \chi_{0, 1}) = \xi(1 - s, \chi_{0, 1})$を満たす。

**証明.** **(1)** $q > 1$とする。まず$\sigma := \operatorname{Re}(s) > 1$を固定する。各$n \in \mathbb{N}$に対して$\operatorname{Re}\bigl(\frac{s + \mathfrak{a}}{2}\bigr) > \frac{1}{2} > 0$であり、上で計算したメリン積分公式に$\chi(n)$を掛けて$u_n(t) := n^{\mathfrak{a}}\chi(n)e^{-\pi n^2 t/q}t^{(s + \mathfrak{a})/2 - 1}$とおく。$u_n$は$(0, \infty)$上で連続であり、

$$
\begin{aligned}
\sum_{n=1}^\infty \int_0^\infty \lvert u_n(t)\rvert\,dt
&\le \sum_{n=1}^\infty \left(\frac{q}{\pi}\right)^{(\sigma + \mathfrak{a})/2}\Gamma\!\left(\frac{\sigma + \mathfrak{a}}{2}\right) n^{-\sigma} \\
&= \left(\frac{q}{\pi}\right)^{(\sigma + \mathfrak{a})/2}\Gamma\!\left(\frac{\sigma + \mathfrak{a}}{2}\right)\zeta(\sigma) < \infty
\end{aligned}
$$

を満たす。また任意の有界閉区間$[a, b] \subset (0, \infty)$上では$t \in [a, b]$に対して$t^{(\sigma + \mathfrak{a})/2 - 1} \le \max\bigl(a^{(\sigma + \mathfrak{a})/2 - 1},\, b^{(\sigma + \mathfrak{a})/2 - 1}\bigr)$ゆえ$\sum_{n=1}^\infty \sup_{t \in [a, b]}\lvert u_n(t)\rvert < \infty$（局所一様収束）である。したがって<!--ref:improper-schwartz#cor-17-1|第{n}章 系 {n}.1-->[第17章 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->により広義積分と無限和を交換でき、$\theta(t, \chi) = 2\sum_{n=1}^\infty n^{\mathfrak{a}}\chi(n)e^{-\pi n^2 t/q}$から

$$
\xi(s, \chi) = \frac{1}{2}\int_0^\infty \theta(t, \chi)\,t^{(s + \mathfrak{a})/2 - 1}\,dt \qquad (\operatorname{Re}(s) > 1)
$$

を得る。

この右辺の積分を$(0, 1]$と$[1, \infty)$に分割する（<!--ref:gauss-sums-functional-eq#prop-40-1|命題 {n}.1-->[命題 40.1](#prop-40-1)<!--/ref--> (3)により双方で絶対収束する）。区間$(0, 1]$上で<!--ref:gauss-sums-functional-eq#prop-40-1|命題 {n}.1-->[命題 40.1](#prop-40-1)<!--/ref--> (2)の反転公式$\theta(t, \chi) = \varepsilon(\chi)t^{-\mathfrak{a} - 1/2}\theta(1/t, \overline{\chi})$を代入し、$u = 1/t$（$\frac{dt}{t} = -\frac{du}{u}$）と置換すると、

$$
\begin{aligned}
\frac{1}{2}\int_0^1 \theta(t, \chi)\,t^{(s + \mathfrak{a})/2}\,\frac{dt}{t}
&= \frac{\varepsilon(\chi)}{2}\int_0^1 \theta\!\left(\frac{1}{t}, \overline{\chi}\right) t^{(s - \mathfrak{a} - 1)/2}\,\frac{dt}{t} \\
&= \frac{\varepsilon(\chi)}{2}\int_1^\infty \theta(u, \overline{\chi})\,u^{(1 - s + \mathfrak{a})/2 - 1}\,du
\end{aligned}
$$

となり、$\operatorname{Re}(s) > 1$上で主張の対称積分表示が得られる。

ここで任意の非空コンパクト集合$K \subset \mathbb{C}$をとると、$R := \max_{s \in K}\max(\lvert\operatorname{Re}(s)\rvert, \lvert 1 - \operatorname{Re}(s)\rvert) < \infty$に対して、$t \ge 1$上で<!--ref:gauss-sums-functional-eq#prop-40-1|命題 {n}.1-->[命題 40.1](#prop-40-1)<!--/ref--> (3)より

$$
\begin{aligned}
\left\lvert\theta(t, \chi)\,t^{(s + \mathfrak{a})/2 - 1}\right\rvert
&\le C_q\,t^{(R + \mathfrak{a})/2 - 1}\,e^{-\pi t / (2q)}, \\
\left\lvert\theta(t, \overline{\chi})\,t^{(1 - s + \mathfrak{a})/2 - 1}\right\rvert
&\le C_q\,t^{(R + \mathfrak{a})/2 - 1}\,e^{-\pi t / (2q)}
\end{aligned}
$$

と$s \in K$に依らない$[1, \infty)$上の可積分優関数で抑えられる。よって<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->から右辺の$2$つの積分はともに$\mathbb{C}$全体上の**整関数**を定め、<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->（一致の定理）によって$\xi(s, \chi)$は$\mathbb{C}$上の整関数へただ$1$通りに解析接続され、すべての$s \in \mathbb{C}$で対称積分表示が成り立つ。

また<!--ref:gamma-function#thm-11-2|第{n}章 定理 {n}.2-->[第11章 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref--> (2)より$\frac{1}{\Gamma(w)}$は$\mathbb{C}$上の整関数であり$(q/\pi)^{-(s + \mathfrak{a})/2}$も整関数ゆえ、

$$
L(s, \chi) = \left(\frac{q}{\pi}\right)^{-(s + \mathfrak{a})/2} \frac{1}{\Gamma\bigl((s + \mathfrak{a})/2\bigr)}\,\xi(s, \chi)
$$

も$\mathbb{C}$上の整関数へ解析接続される（この接続は$\operatorname{Re}(s) > 0$上では<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (1)の接続と一致の定理により一致する）。

次に、上で示した対称積分表示で$(s, \chi)$を$(1 - s, \overline{\chi})$に入れ替えて両辺に$\varepsilon(\chi)$を掛け、<!--ref:gauss-sums-functional-eq#prop-40-1|命題 {n}.1-->[命題 40.1](#prop-40-1)<!--/ref--> (1)の$\varepsilon(\chi)\varepsilon(\overline{\chi}) = 1$（および$\overline{\overline{\chi}} = \chi$、パリティ$\mathfrak{a}$の一致）を用いれば、すべての$s \in \mathbb{C}$に対して

$$
\begin{aligned}
\varepsilon(\chi)\,\xi(1 - s, \overline{\chi})
&= \frac{\varepsilon(\chi)}{2}\int_1^\infty \theta(t, \overline{\chi})\,t^{(1 - s + \mathfrak{a})/2 - 1}\,dt \\
&\quad + \frac{1}{2}\int_1^\infty \theta(t, \chi)\,t^{(s + \mathfrak{a})/2 - 1}\,dt \\
&= \xi(s, \chi)
\end{aligned}
$$

が従う。

続いて複素共役対称性を証明する。ガンマ因子が極をもつ$\mathbb{Z}_{\le 0}$の点を避けるため、まず**開半平面$\operatorname{Re}(s) > 1$**上で考える。$\operatorname{Re}(s) > 1$のとき$\operatorname{Re}(\overline{s}) > 1$かつ$\overline{n^{-\overline{s}}} = n^{-s}$（<!--ref:complex-powers#prop-5-3|第{n}章 命題 {n}.3-->[第5章 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref--> (3)）であるから、絶対収束級数の項別共役により

$$
\overline{L(\overline{s}, \chi)} = \sum_{n=1}^\infty \overline{\chi(n)}\,n^{-s} = L(s, \overline{\chi}) \qquad (\operatorname{Re}(s) > 1)
$$

が成り立つ。さらに$\operatorname{Re}(s) > 1$では$\operatorname{Re}\bigl(\frac{s + \mathfrak{a}}{2}\bigr) > \frac{1}{2} > 0$ゆえ$\Gamma$の極集合$\mathbb{Z}_{\le 0}$に当たらず、<!--ref:complex-powers#prop-5-3|第{n}章 命題 {n}.3-->[第5章 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref--> (3)の$\overline{(q/\pi)^{(\overline{s} + \mathfrak{a})/2}} = (q/\pi)^{(s + \mathfrak{a})/2}$および<!--ref:gamma-function#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](./ch11-gamma-function-and-reflection.md#thm-11-1)<!--/ref--> (3)の$\overline{\Gamma(\overline{w})} = \Gamma(w)$を掛け合わせることで、$\operatorname{Re}(s) > 1$上において

$$
\overline{\xi(\overline{s}, \chi)} = \xi(s, \overline{\chi}) \qquad (\operatorname{Re}(s) > 1)
$$

も成り立つ。ここで任意の整関数$f$に対して$f^\#(s) := \overline{f(\overline{s})}$は、$h \to 0$で

$$
\frac{f^\#(s + h) - f^\#(s)}{h}
= \overline{\left(\frac{f(\overline{s} + \overline{h}) - f(\overline{s})}{\overline{h}}\right)}
\longrightarrow \overline{f'(\overline{s})}
$$

となるため$\mathbb{C}$上の整関数である。$L(s, \chi)$と$\xi(s, \chi)$はともに整関数であるから、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって$\overline{L(\overline{s}, \chi)} = L(s, \overline{\chi})$および$\overline{\xi(\overline{s}, \chi)} = \xi(s, \overline{\chi})$が全平面$\mathbb{C}$上へ直ちに延長される。

**(2)** $q = 1$では$\chi_{0, 1} \equiv 1$ゆえ$\mathfrak{a} = 0,\ G(\chi_{0, 1}) = 1,\ \varepsilon(\chi_{0, 1}) = 1,\ \theta(t, \chi_{0, 1}) = \theta(t)$であり、$\xi(s, \chi_{0, 1}) = \pi^{-s/2}\Gamma(s/2)\zeta(s)$である。<!--ref:riemann-1859#thm-24-1|第{n}章 定理 {n}.1-->[第24章 定理 24.1](./ch24-reading-riemann-1859.md#thm-24-1)<!--/ref--> (1), (2)で既に証明した通り、$\operatorname{Re}(s) > 1$では$n = 0$の定数項$1$を除いた和$\frac{1}{2}(\theta(t) - 1) = \sum_{n=1}^\infty e^{-\pi n^2 t}$に対して$\xi(s, \chi_{0, 1}) = \frac{1}{2}\int_0^\infty (\theta(t) - 1)t^{s/2 - 1}\,dt$が絶対収束し、$(0, 1]$上の$\frac{1}{2}(t^{-1/2} - 1)$の積分から極項$\frac{1}{s - 1} - \frac{1}{s} = \frac{1}{s(s - 1)}$が分離され、残りの積分は$\mathbb{C}$全体で整関数となる。したがって$\xi(s, \chi_{0, 1})$は$\mathbb{C} \setminus \{0, 1\}$上で正則（$s = 0$で留数$-1$、$s = 1$で留数$+1$の単純極をもつ有理型関数）であり、すべての$s \in \mathbb{C} \setminus \{0, 1\}$で$\xi(s, \chi_{0, 1}) = \xi(1 - s, \chi_{0, 1})$を満たす。$\blacksquare$

ここで、**非原始指標**$\chi \bmod q$（導手$f < q$、誘導元の原始指標$\chi^* \bmod f$）の解析接続も確認しておこう。前節までで見た通り非原始指標では非単元で分離公式が崩れるため、$\chi$自身に<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](#thm-40-3)<!--/ref-->を直接適用することはできない。その代わり、<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref--> (2)の有限オイラー因子分解

$$
L(s, \chi) = L(s, \chi^*) \prod_{\substack{p \in \mathcal{P} \\ p \mid q,\ p \nmid f}} \bigl(1 - \chi^*(p)p^{-s}\bigr)
$$

が$\operatorname{Re}(s) > 1$で成り立ち、有限積の部分は零点を虚軸$\operatorname{Re}(s) = 0$上にもつ整関数である。したがって一致の定理により、$f > 1$（非主かつ非原始）なら$L(s, \chi^*)$の整関数性から$L(s, \chi)$も$\mathbb{C}$上の**整関数**へ接続され、$f = 1$（主指標$\chi_{0, q}$）なら$L(s, \chi_{0, q}) = \zeta(s)\prod_{p \mid q}(1 - p^{-s})$が$\mathbb{C} \setminus \{1\}$上の正則関数（$s = 1$に留数$\frac{\varphi(q)}{q}$の単純極をもつ有理型関数）へ接続される。

最後に、$q > 1$の原始指標$\chi \bmod q$における零点の配置を見渡しておこう。<!--ex:primes-in-progressions#exr-39-2|第{n}章 問題 {n}.2-->[第39章 問題 39.2](../exercises/ex39.md#exr-39-2)<!--/ex-->で証明した通り非主指標では閉半平面$\operatorname{Re}(s) \ge 1$上で$L(s, \chi) \ne 0$（$\overline{\chi}$も同様）であり、$\Gamma(w)$は零点を持たないため$\operatorname{Re}(w) \ge 1$上で$\xi(w, \overline{\chi}) \ne 0$となる。よって<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](#thm-40-3)<!--/ref--> (1)の関数等式$\xi(s, \chi) = \varepsilon(\chi)\xi(1 - s, \overline{\chi})$から$\operatorname{Re}(s) \le 0$でも$\xi(s, \chi) \ne 0$が従い、閉半平面$\operatorname{Re}(s) \le 0$における$L(s, \chi)$の零点は$1/\Gamma\bigl(\frac{s + \mathfrak{a}}{2}\bigr)$の零点$s = -2m - \mathfrak{a}$（$m \in \mathbb{Z}_{\ge 0}$）に限られ、残りの非自明零点は開帯領域（臨界帯）$0 < \operatorname{Re}(s) < 1$に収まる（自明零点の重複度が$1$であることと奇指標での$L(0, \chi_4) = \frac{1}{2}$の計算は<!--ex:gauss-sums-functional-eq#exr-40-4|問題 {n}.4-->[問題 40.4](../exercises/ex40.md#exr-40-4)<!--/ex-->で扱い、非原始指標や$q = 1$も含めた非自明零点の分類と一般化リーマン予想の定式化は<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->で進める）。

::: tip ここを覚えておこう（後の章への伏線）：一般化リーマン予想（GRH）とテータリフトへの道
本章で確立した関数等式と臨界帯の対称性により、次章以降へ直結する解析的基盤が得られました。
- **次章（<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->）の予告**
  原始指標（$q = 1$の$\zeta(s)$を含む）および一般の法$q$のディリクレ$L$関数に対する**一般化リーマン予想（GRH）**（すべての非自明零点が臨界線$\operatorname{Re}(s) = \frac{1}{2}$上に乗ること）を定式化し、<!--ref:gauss-sums-functional-eq#cor-40-1|系 {n}.1-->[系 40.1](#cor-40-1)<!--/ref-->の$\chi_{-d}$によるフィルタ$(1 - \chi_{-d}(n))$と合同条件$n \equiv 1 \pmod q$を組み合わせた実重み残差の片側上界へGRHを帰着させます。
- **第VI〜VII部への接続**
  <!--ref:gauss-sums-functional-eq#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->で用いた$1$次元ポアソン和公式による指標付きテータ反転は、第VI部（<!--ch:lattice-theta-poincare-->[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->）でエルミート格子の多次元テータ級数の変換法則へと一般化され、第VII部（<!--ch:theta-lifts..main-inequality-->[第49章](../outline.md#ch-theta-lifts)〜[第52章](../outline.md#ch-main-inequality)<!--/ch-->）の連鎖テータリフトの解析的基盤を形作ります。
:::

---

<a id="sec-40-5"></a>
## §40.5 演習問題

---

<a id="col-40-01"></a>
::: info 章末余白コラム：二次ガウス和の符号決定の初期史
#### 1. 平方から符号を決める難しさ
<!--ref:gauss-sums-functional-eq#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->および<!--ref:gauss-sums-functional-eq#sec-40-2|§{n}.2-->[§40.2](#sec-40-2)<!--/ref-->で見た通り、奇素数$p \ge 3$の二次指標$\chi_p(a) = \left(\frac{a}{p}\right)$に対しては、直交関係だけで$G(\chi_p)^2 = (-1)^{(p - 1)/2} p$が定まり、符号を決定しなくても平方剰余の相互法則まで到達できる。しかし$G(\chi_p)$そのものの値は、$p \equiv 1 \pmod 4$なら$+\sqrt{p}$か$-\sqrt{p}$、$p \equiv 3 \pmod 4$なら$+i\sqrt{p}$か$-i\sqrt{p}$という$2$通りの可能性をもち、$2$乗の等式だけからは符号（すなわち根数$\varepsilon(\chi_p)$が$+1$か$-1$か）を決めることができない。

$1$の原始$p$乗根のうち$e(1/p) = \cos\frac{2\pi}{p} + i\sin\frac{2\pi}{p}$は、多項式$X^{p - 1} + \cdots + X + 1 = 0$の代数的には対等な根の$1$つにすぎないが、複素平面上で偏角$\frac{2\pi}{p}$の点を選んだ時点で和の符号が確定する（$q = 5$の具体的な符号決定は<!--ex:gauss-sums-functional-eq#exr-40-2|問題 {n}.2-->[問題 40.2](../exercises/ex40.md#exr-40-2)<!--/ex-->で扱う）。この事実により、任意の奇素数$p$で$\varepsilon(\chi_p) = +1$（$p \equiv 1 \pmod 4$で$+\sqrt{p}$、$p \equiv 3 \pmod 4$で$+i\sqrt{p}$）を示す符号決定の問題は、単なる代数計算を超えた解析的・順序構造的な問題となる。

#### 2. 1801年から1811年に至る符号決定の年次
ガウスによる二次ガウス和の符号決定の初期史については、一次論文[`[Gau1811]`](../references/bibliography.md#bib-gau1811)およびそこに併記された**サミュエル・ジェームズ・パターソン**（Samuel James Patterson）の解説 *Gauß Sums*（Oberwolfach Report No. 26/2001, p. 8）において、以下の段階と年次が区別されている。
1. **1801年（予想の提示）**
   1801年に刊行された主著『算術研究』（*Disquisitiones Arithmeticae*）第356条の時点では、二次ガウス和の符号に関する主張は**予想**の段階にとどまっていた。
2. **1805年8月30日（証明の発見）**
   その後、ガウスは**1805年8月30日**に符号決定の証明を発見した。
3. **1808年（提出）および1811年（刊行）**
   この成果は**1808年**にゲッティンゲンで提出され、**1811年**に論文『*Summatio quarumdam serierum singularium*』（[`[Gau1811]`](../references/bibliography.md#bib-gau1811)）として刊行された。
:::
