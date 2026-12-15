# 第<!--chnum:gauss-sums-functional-eq-->40<!--/chnum-->章 ガウス和・平方剰余の相互法則とディリクレ$L$関数の関数等式

<!--ch:dirichlet-characters..primes-in-progressions-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)〜[第39章](./ch39-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->では、法$q$のディリクレ指標を導入し、非主指標のディリクレ$L$関数$L(s, \chi)$を半平面$\operatorname{Re}(s) > 0$へ正則に解析接続したうえで、$L(1, \chi) \ne 0$から算術級数定理を導いた。しかし、<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->で一般化リーマン予想（GRH）を定式化し、臨界帯$0 < \operatorname{Re}(s) < 1$の零点を扱うためには、実部$1$の右側だけでなく$\operatorname{Re}(s) \le 0$の挙動と、臨界線$\operatorname{Re}(s) = \frac{1}{2}$を挟んだ対称性が必要になる。

リーマンゼータ関数$\zeta(s)$の対称性を導く近道は、<!--ch:riemann-1859-->[第24章](./ch24-reading-riemann-1859.md)<!--/ch-->で見たリーマンの第2証明であった。そこではヤコビのテータ関数$\theta(t) = \sum_{n \in \mathbb{Z}} e^{-\pi n^2 t}$に<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式を適用し、反転公式$\theta(1/t) = \sqrt{t}\,\theta(t)$から$\xi(s) = \xi(1 - s)$を得た。

同じ筋道をディリクレ$L$関数へ移そうとすると、すぐに$3$つの課題に突き当たる。第$1$に、奇指標$\chi(-1) = -1$に対してそのまま$\sum_{n \in \mathbb{Z}} \chi(n)e^{-\pi n^2 t/q}$を作ると、$n$の項と$-n$の項が相殺して和が恒等的に$0$になるため、偶奇に応じた重み$n^{\mathfrak{a}}$（$\mathfrak{a} \in \{0, 1\}$）を補わねばならない。

第$2$に、$n = mq + a$と剰余類ごとに分けてポアソン和公式を適用すると、乗法指標$\chi(a)$と加法指数因子$e(at/q) := e^{2\pi i a t/q}$が絡み合った有限和、すなわち**ガウス和**（Gauss sum）$G(t, \chi)$が係数として現れる。第$3$に、双対側の級数が共役指標$\overline{\chi}$のテータ級数へまとまるためには、$\gcd(t, q) > 1$となる非単元$t$も含めてすべての整数$t \in \mathbb{Z}$で$G(t, \chi) = \overline{\chi(t)}G(\chi)$が成り立つ必要があり、これを保証する条件こそ$\chi$の**原始性**である。

本章ではまず<!--ref:gauss-sums-functional-eq#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->で原始指標に対するガウス和の分離公式と絶対値$\lvert G(\chi)\rvert = \sqrt{q}$を証明し、次に<!--ref:gauss-sums-functional-eq#sec-40-2|§{n}.2-->[§40.2](#sec-40-2)<!--/ref-->でガウス和の二乗と有限体のフロベニウス写像を用いて平方剰余の相互法則と補充法則を自足的に導く。最後に<!--ref:gauss-sums-functional-eq#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->で指標付きテータ反転公式と原始指標に対する完備化$L$関数$\xi(s, \chi)$の関数等式（$q = 1$の極との区別および非原始指標の扱いを含む）を確立する。

---

<a id="sec-40-1"></a>
## §40.1 原始指標のガウス和の可分離性と絶対値公式$\lvert G(\chi)\rvert = \sqrt{q}$

::: prereq
### ベズーの等式と互いに素 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
互いに素な整数$t, q$に対する逆元の存在と、剰余類$a \mapsto ta \pmod q$の全単射性。

### 複素指数関数と$1$の冪根 | <!--ref:complex-powers#prop-5-2|第{n}章 §{n}.3 命題 {n}.2-->[第5章 §5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
標準指数関数$e(x) = e^{2\pi i x}$の加法性$e(x + y) = e(x)e(y)$および共役$\overline{e(x)} = e(-x)$。

### ディリクレ指標の直交関係・還元写像の全射性と導手 | <!--ref:dirichlet-characters#def-37-2|第{n}章 §{n}.2 定義 {n}.2-->[第37章 §37.2 定義 37.2](./ch37-dirichlet-characters-and-l-functions.md#def-37-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-1|定理 {n}.1-->[定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-37-2|§{n}.3 補題 {n}.2-->[§37.3 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->・<!--ref:dirichlet-characters#def-37-3|定義 {n}.3-->[定義 37.3](./ch37-dirichlet-characters-and-l-functions.md#def-37-3)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->
法$q$のディリクレ指標の周期性と完全乗法性、第1直交関係、約数法への単元群射影$\pi_{q, d}\colon U_q \to U_d$の全射性、および導手$f$による誘導の同値条件。
:::

整数全体の上で定義されたディリクレ指標$\chi \bmod q$は乗法$\chi(ab) = \chi(a)\chi(b)$を保つ関数であり、複素指数$e(at/q) = e^{2\pi i a t/q}$は加法$e((a + b)t/q) = e(at/q)e(bt/q)$を保つ関数である。この$2$つの基本関数を法$q$の完全剰余系の上で掛け合わせて足し上げた和が、有限群上のフーリエ変換に相当するガウス和である。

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

ここで定義の細部を確かめておく。$\chi(a)$と$e(at/q)$はいずれも$a$に関して周期$q$をもつため、和の範囲は$\{1, \dots, q\}$に限らず、$\{0, 1, \dots, q - 1\}$など任意の$\bmod\,q$の完全代表系に置き換えても同じ値になる。$q \ge 2$では$\chi(q) = \chi(0) = 0$であり、さらに$\gcd(a, q) > 1$なる項はすべて$0$であるため、実質的には$1 \le a \le q - 1$かつ$\gcd(a, q) = 1$の$\varphi(q)$項だけの和である。他方、$q = 1$では$\chi_{0, 1}(1) = 1$かつ$e(t) = 1$であるから、すべての$t \in \mathbb{Z}$に対して$G(t, \chi_{0, 1}) = 1$となる。

具体的な小さな法で手を動かして、何が成り立ち、どこで崩れるのかを見比べよう。

1. **法$q = 1$の自明指標$\chi_{0, 1}$**
   導手は$f = 1 = q$ゆえ原始指標である。すべての$t \in \mathbb{Z}$で$G(t, \chi_{0, 1}) = 1 = \overline{\chi_{0, 1}(t)}\,G(\chi_{0, 1})$が成り立ち、絶対値も$\lvert G(\chi_{0, 1})\rvert = 1 = \sqrt{1}$である。
2. **法$q = 4$の実原始指標$\chi_4$**
   $\chi_4(1) = 1,\ \chi_4(3) = -1,\ \chi_4(2) = \chi_4(4) = 0$であるから、$G_1 = G(\chi_4) = e(1/4) - e(3/4) = i - (-i) = 2i$となり、絶対値は$\lvert G(\chi_4)\rvert = 2 = \sqrt{4}$に一致する。
   周波数$t$を変えて$t = 0, 1, 2, 3$を計算すると、$G_0 = 1 - 1 = 0$、$G_1 = 2i$、$G_2 = e(2/4) - e(6/4) = -1 - (-1) = 0$、$G_3 = e(3/4) - e(9/4) = -i - i = -2i = \overline{\chi_4(3)}\,G_1$となる。非単元$t = 0, 2$で和が$0$になるため、すべての$t \in \mathbb{Z}$で$G_t = \overline{\chi_4(t)}\,G_1$が保たれている。
3. **法$q = 3$の実原始指標$\chi_3$**
   $\chi_3(1) = 1,\ \chi_3(2) = -1,\ \chi_3(3) = 0$より、$G(\chi_3) = e(1/3) - e(2/3) = \bigl(-\frac{1}{2} + i\frac{\sqrt{3}}{2}\bigr) - \bigl(-\frac{1}{2} - i\frac{\sqrt{3}}{2}\bigr) = i\sqrt{3}$、よって$\lvert G(\chi_3)\rvert = \sqrt{3}$である。
4. **法$q = 6$の非原始指標$\chi^{(3)} := \chi_{0, 6}\chi_3$（破綻の例）**
   $U_6 = \{\overline{1}, \overline{5}\}$であり、$\chi^{(3)}(1) = 1,\ \chi^{(3)}(5) = -1$、その他の剰余類で$0$となる。これは導手$f = 3 < 6$をもつ非主かつ非原始な指標である。計算すると
   $$
   \begin{aligned}
   G(1, \chi^{(3)})
   &= e\!\left(\frac{1}{6}\right) - e\!\left(\frac{5}{6}\right) \\
   &= \left(\frac{1}{2} + i\frac{\sqrt{3}}{2}\right) - \left(\frac{1}{2} - i\frac{\sqrt{3}}{2}\right)
   = i\sqrt{3}
   \end{aligned}
   $$
   となり、絶対値は$\sqrt{3} \ne \sqrt{6}$である。さらに非単元$t = 2$では$\overline{\chi^{(3)}(2)} = 0$であるにもかかわらず、
   $$
   G(2, \chi^{(3)}) = e\!\left(\frac{2}{6}\right) - e\!\left(\frac{10}{6}\right) = e\!\left(\frac{1}{3}\right) - e\!\left(\frac{2}{3}\right) = i\sqrt{3} \ne 0
   $$
   となって分離公式$G(t, \chi) = \overline{\chi(t)}G(\chi)$が崩れる。また主指標$\chi_{0, q}$（$q > 1$、導手$1 < q$）でも、$t = 0$で$G(0, \chi_{0, q}) = \varphi(q) \ne 0$となり同様に崩れる。

以上の観察から、$\gcd(t, q) > 1$なる非単元$t$で$G(t, \chi) = 0$が成り立つかどうかが、分離公式と絶対値$\sqrt{q}$を分ける境界であることが読み取れる<!--mn:mn-40-1-->。その証明を準備するため、まず加法指数の直交関係を補題として確認しよう。

::: margin mn-40-1 | 原始性が効く場所 | 境界であることが読み取れる
$\gcd(t, q) = 1$のときは、非原始指標であっても$a \mapsto at \pmod q$の置換だけで$G(t, \chi) = \overline{\chi(t)}G(\chi)$が成り立ちます。原始性が本質的に必要になるのは、まさに$\gcd(t, q) > 1$の非単元$t$で和が$0$へ潰れる箇所だけです。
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

では一般の合成数の法$q$および$q = 1$も含めて、ガウス和の分離公式と絶対値公式を証明しよう。非単元$t$で和が消える証明の鍵は、<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (2)の単元群射影$\pi_{q, d}\colon U_q \to U_d$の全射性と、<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)の導手の特徴づけにある。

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

また複素共役をとると$\overline{e(a/q)} = e(-a/q)$であるから、$\overline{G(\chi)} = \sum_{a=1}^q \overline{\chi(a)}\,e(-a/q) = G(-1, \overline{\chi})$である。$\gcd(-1, q) = 1$ゆえ前段を$\overline{\chi}$と$t = -1$に適用すると、$G(-1, \overline{\chi}) = \overline{\overline{\chi(-1)}}\,G(\overline{\chi}) = \chi(-1)\,G(\overline{\chi})$となる。

**(2)** $q = 1$のときはすべての$t \in \mathbb{Z}$で$\gcd(t, 1) = 1$であるため、すでに(1)に含まれる。以下$q \ge 2$とし、$g := \gcd(t, q) > 1$を満たす$t \in \mathbb{Z}$を固定する。

このとき$d := \frac{q}{g}$および$t_1 := \frac{t}{g} \in \mathbb{Z}$とおくと、$d \mid q$かつ$1 \le d < q$である。<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (2)より、還元写像$\pi_{q, d}\colon U_q \to U_d$は**全射**群準同型である。もし$\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$が成り立つならば、<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)の証明で示した通り$\chi$は法$d$の指標から誘導されることになり、$\chi$の導手$f$が$f \mid d$、したがって$f \le d < q$を満たして原始性$f = q$に反する。とくに$g = q$、つまり$t \equiv 0 \pmod q$で$d = 1$のときも、$U_1 = \{\overline{0}\}$ゆえ$\ker(\pi_{q, 1}) = U_q \subseteq \ker(\widetilde{\chi})$となるのは主指標$\chi = \chi_{0, q}$に限られるため、$q \ge 2$の原始指標であることに矛盾する<!--mn:mn-40-2-->。

::: margin mn-40-2 | 零周波数での別見解 | の原始指標であることに矛盾する
$t \equiv 0 \pmod q$（$d = 1$）の場合は、$e(at/q) = 1$ゆえ$G(t, \chi) = \sum_{a=1}^q \chi(a)$そのものです。法$q \ge 2$の原始指標は主指標ではないため、<!--ref:dirichlet-characters#thm-37-1|第{n}章 定理 {n}.1-->[第37章 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref--> (2)の第1直交関係から直ちに$G(0, \chi) = 0$が分かります。上の議論はこの$d = 1$も一般の約数$d = q/\gcd(t, q) < q$として一括で処理しています。
:::

ゆえに$\ker(\pi_{q, d}) \not\subseteq \ker(\widetilde{\chi})$であり、$c + q\mathbb{Z} \in \ker(\pi_{q, d}) \setminus \ker(\widetilde{\chi})$の代表元$c \in \mathbb{Z}$をとれば、
$$
\gcd(c, q) = 1, \qquad c \equiv 1 \pmod d, \qquad \chi(c) \ne 1
$$
を満たす。$c - 1 = k d$（$k \in \mathbb{Z}$）と書けるから、任意の$a \in \mathbb{Z}$に対して
$$
\frac{c a t}{q} - \frac{a t}{q} = \frac{(c - 1)a \cdot g t_1}{d g} = a k t_1 \in \mathbb{Z}
$$
となり、指数因子は$e(cat/q) = e(at/q)$と変化しない。他方$\gcd(c, q) = 1$より$a \mapsto c a \pmod q$は完全代表系上の全単射であるから、和の順序を並べ替えて
$$
\begin{aligned}
G(t, \chi)
&= \sum_{a=1}^q \chi(c a)\,e\!\left(\frac{c a t}{q}\right) \\
&= \chi(c) \sum_{a=1}^q \chi(a)\,e\!\left(\frac{a t}{q}\right) \\
&= \chi(c)\,G(t, \chi)
\end{aligned}
$$
を得る。$\chi(c) - 1 \ne 0$で両辺を割れば$G(t, \chi) = 0$が従い、$\gcd(t, q) > 1$では$\overline{\chi(t)} = 0$であるから、すべての$t \in \mathbb{Z}$で$G(t, \chi) = \overline{\chi(t)}\,G(\chi)$が成り立つ。

**(3)** 単元群上の指標$\widetilde{\chi} \in \widehat{U_q}$の共役$\widetilde{\overline{\chi}}(u) = \overline{\widetilde{\chi}(u)}$は、$\widetilde{\overline{\chi}}(u) = 1 \iff \widetilde{\chi}(u) = 1$より$\ker(\widetilde{\overline{\chi}}) = \ker(\widetilde{\chi})$を満たす。したがって<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)の核の包含条件から$\overline{\chi}$の導手も$\chi$の導手と同じ$q$であり、$\overline{\chi}$も原始指標である。

次に絶対値の$2$乗の和$S := \sum_{t=1}^q \lvert G(t, \chi)\rvert^2$を$2$通りに計算する。一方では、(2)によりすべての$t \in \{1, \dots, q\}$で$G(t, \chi) = \overline{\chi(t)}\,G(\chi)$が成り立つため、$\gcd(t, q) = 1$で$\lvert\overline{\chi(t)}\rvert^2 = 1$、$\gcd(t, q) > 1$で$0$であることから、
$$
S = \sum_{t=1}^q \lvert\overline{\chi(t)}\rvert^2\,\lvert G(\chi)\rvert^2 = \varphi(q)\,\lvert G(\chi)\rvert^2
$$
となる。他方では、定義をそのまま展開して有限和の順序を交換し、<!--ref:gauss-sums-functional-eq#lem-40-1|補題 {n}.1-->[補題 40.1](#lem-40-1)<!--/ref-->を$m = a - b$に適用すると（$1 \le a, b \le q$では$q \mid (a - b) \iff a = b$）、
$$
\begin{aligned}
S
&= \sum_{t=1}^q \left(\sum_{a=1}^q \chi(a)\,e\!\left(\frac{at}{q}\right)\right)\left(\sum_{b=1}^q \overline{\chi(b)}\,e\!\left(-\frac{bt}{q}\right)\right) \\
&= \sum_{a=1}^q \sum_{b=1}^q \chi(a)\overline{\chi(b)} \sum_{t=1}^q e\!\left(\frac{(a - b)t}{q}\right) \\
&= q \sum_{a=1}^q \lvert\chi(a)\rvert^2 \\
&= q\,\varphi(q)
\end{aligned}
$$
を得る。両者を比較して$\varphi(q) \ge 1$で割れば$\lvert G(\chi)\rvert^2 = q$、すなわち$\lvert G(\chi)\rvert = \sqrt{q}$が確定する。最後に(1)の$\overline{G(\chi)} = \chi(-1)\,G(\overline{\chi})$と$\chi(-1)^2 = 1$を用いると、
$$
G(\chi)\,G(\overline{\chi}) = \chi(-1)\,G(\chi)\,\overline{G(\chi)} = \chi(-1)\,\lvert G(\chi)\rvert^2 = \chi(-1)\,q
$$
が得られ、とくに実指標$\overline{\chi} = \chi$では$G(\chi)^2 = \chi(-1)\,q$となる。$\blacksquare$

ここで$\lvert G(\chi)\rvert = \sqrt{q}$という大きさの意味を複素平面上で見ておこう。和$G(t, \chi) = \sum_{a=1}^q \chi(a)e(at/q)$は、長さ$1$の複素数（単位円上の点）を$\varphi(q)$個足し合わせたものである。三角不等式だけから得られる自明な上界は$\varphi(q)$であるが、原始指標では$\gcd(t, q) = 1$のとき向きが互いに打ち消し合って、絶対値がちょうど**平方根スケール$\sqrt{q}$**に収まる。一方、先ほどの法$q = 6$の非原始指標の例のように、非単元$t$で$G(t, \chi) \ne 0$の項が生き残る場合には、上の$2$通りの計算の等式$\sum_{t=1}^q \lvert G(t, \chi)\rvert^2 = q\varphi(q)$から、逆に$\lvert G(\chi)\rvert < \sqrt{q}$へと縮む（法$12$の誘導指標と主指標の具体計算は<!--ex:gauss-sums-functional-eq#exr-40-1|問題 {n}.1-->[問題 40.1](../exercises/ex40.md#exr-40-1)<!--/ex-->で確かめる）。

<a id="fig-40-01"></a>
::: figure fig-40-01 対話型図解 40.1：ガウス和を複素平面で足す
1. 奇素数法$q \in \{3, 5, 7, 11, 13, 17\}$と指標番号$j$・周波数$t$を動かし、上段左の単位円上で$\chi_j(a)$が加法因子$e(at/q)$により回転して各項$\chi_j(a)e(at/q)$へ移る配置と、上段右の原点から出発する部分和折れ線$S_M = \sum_{a=1}^M \chi_j(a)e(at/q)$を見比べよう。非主指標（$j \ne 0$、原始）かつ$t \ne 0$では、全項を足し終えた終端$M = q - 1$の全和$G_t = S_{q-1}$がちょうど半径$\sqrt{q}$の円周上に乗る（また表や単位円上の点をクリックして特定の項$a$を強調できる）。
2. 部分和終端$M$と全和$G_t$を区別して観察しよう。たとえば$q = 5, j = 2, t = 0$を選ぶと$M = 2$で$S_2 = 1 - 1 = 0$となり、全和$S_4 = G_0 = 0$と値が偶然一致するが、途中段階の$S_2$は全項を足したものではなく、続く$M = 3$で$-1$へ動く。また$t = 0$のとき、非主原始指標では$G_0 = 0 = \overline{\chi_j(0)}\,G_1$が成り立つのに対し、主指標$j = 0$（$q > 1$では非原始）では$G_0 = q - 1$となり共役公式も$\sqrt{q}$法則も成り立たない。下段右の照合欄で$\bigl\lvert \lvert G_t\rvert - \sqrt{q}\bigr\rvert$や$\lvert G_t - \overline{\chi_j(t)}G_1\rvert$に現れる$10^{-15}$程度の微小残差は、数学上厳密に$0$である量の倍精度計算における丸め誤差である。
:::

---

<a id="sec-40-2"></a>
## §40.2 二次ガウス和による奇素数の平方剰余の相互法則と補充法則

::: prereq
### 整数の素体$\mathbb{F}_p$と多項式の根の個数 | <!--ref:polynomial-rings#lem-26-1|第{n}章 §{n}.2 補題 {n}.1-->[第26章 §26.2 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref-->・<!--ref:polynomial-rings#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->
素体$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$の体構造と、体上の$d$次非零多項式の根は高々$d$個であること。

### 標数$p$の二項公式・有限体$\mathbb{F}_q$と巡回乗法群 | <!--ref:finite-fields#lem-27-1|第{n}章 §{n}.1 補題 {n}.1-->[第27章 §27.1 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref-->・<!--ref:finite-fields#lem-27-2|§{n}.2 補題 {n}.2-->[§27.2 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref-->・<!--ref:finite-fields#thm-27-1|§{n}.3 定理 {n}.1-->[§27.3 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref-->
標数$p$の体での$(x + y)^p = x^p + y^p$、任意の素数冪位数$q = p^r$の有限体$\mathbb{F}_q$の存在、および巡回群$\mathbb{F}_q^\times$において$d \mid (q - 1)$なる各約数に対し位数$d$の元が$\varphi(d) \ge 1$個存在すること。

### 標数$p$のフロベニウス準同型 | <!--ref:frobenius-orbits#def-28-1|第{n}章 §{n}.1 定義 {n}.1-->[第28章 §28.1 定義 28.1](./ch28-frobenius-orbits.md#def-28-1)<!--/ref-->・<!--ref:frobenius-orbits#prop-28-1|命題 {n}.1-->[命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref-->
絶対フロベニウス写像$\varphi_p(x) = x^p$が標数$p$の体上の単射な体準同型であり素体$\mathbb{F}_p$の元を固定すること。

### 有限体上の二次指標とオイラーの規準 | <!--ref:quadratic-twists-auxiliary#def-33-1|第{n}章 §{n}.1 定義 {n}.1-->[第33章 §33.1 定義 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#def-33-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#lem-33-1|補題 {n}.1-->[補題 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#lem-33-1)<!--/ref-->
奇素数$p$上の二次指標$\chi_2$に対するオイラーの規準$a^{(p-1)/2} = \chi_2(a)\cdot 1_{\mathbb{F}_p}$、完全乗法性、および和の相殺$\sum_{a \in \mathbb{F}_p} \chi_2(a) = 0$。

### 原始指標のガウス和の二乗 | <!--ref:gauss-sums-functional-eq#thm-40-1|§{n}.1 定理 {n}.1-->[§40.1 定理 40.1](#thm-40-1)<!--/ref-->
実原始指標に対する$G(\chi)^2 = \chi(-1)\,q$および分離公式。
:::

<!--ref:gauss-sums-functional-eq#thm-40-1|§{n}.1 定理 {n}.1-->[§40.1 定理 40.1](#thm-40-1)<!--/ref-->の重要な副産物として、奇素数$p$を法とする**二次指標**（ルジャンドル記号）のガウス和から、初等整数論の基本定理の$1$つである**平方剰余の相互法則**と第$1$・第$2$補充法則を証明できる。後の<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->や第VI部（<!--ch:cm-fields-inert-primes-->[第43章](../outline.md#ch-cm-fields-inert-primes)<!--/ch-->）で、ある奇素数$p$が$2$次体$\mathbb{Q}(\sqrt{-d})$の中で分解するか不活性になるかを合同条件だけで見分ける際にも、この相互法則が土台となる。

まず記号を整理しよう。奇素数$p \ge 3$に対して$\mathbb{Z}/p\mathbb{Z}$は素体$\mathbb{F}_p$であり、<!--ref:quadratic-twists-auxiliary#def-33-1|第{n}章 定義 {n}.1-->[第33章 定義 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#def-33-1)<!--/ref-->で定めた$\mathbb{F}_p$上の二次指標$\chi_2$を整数環$\mathbb{Z}$へ引き戻したものが、古典的なルジャンドル記号である。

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
> で定義する。このとき$\chi_p(a) := \left(\frac{a}{p}\right)$は法$p$の実原始ディリクレ指標（導手$p$）を定める。

実際、<!--ref:quadratic-twists-auxiliary#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#lem-33-1)<!--/ref-->を$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$に適用すると、すべての$a \in \mathbb{Z}$で**オイラーの規準**
$$
a^{(p - 1)/2} \equiv \left(\frac{a}{p}\right) \pmod p
$$
および完全乗法性$\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$、和の相殺$\sum_{a=1}^{p-1}\left(\frac{a}{p}\right) = 0$が成り立つ。$p \nmid a$で非平方元が$\frac{p - 1}{2} \ge 1$個存在するため$\chi_p \ne \chi_{0, p}$であり、法$p$が素数ゆえ導手は$1$か$p$のみであるため$\chi_p$の導手は$p$（原始指標）である。

小さな奇素数の組で相互法則を確かめてみよう。$p = 3, \ell = 5$の組では、$5 \equiv 1 \pmod 4$より$(-1)^{\frac{3-1}{2}\cdot\frac{5-1}{2}} = (-1)^{1 \cdot 2} = +1$である。実際、$\bmod\,5$の非零平方は$1^2 \equiv 4^2 \equiv 1,\ 2^2 \equiv 3^2 \equiv 4$ゆえ$\left(\frac{3}{5}\right) = -1$、一方$\bmod\,3$では$5 \equiv 2$が非平方ゆえ$\left(\frac{5}{3}\right) = -1$となり一致する。

次に$p = 3, \ell = 7$の組では、$3 \equiv 7 \equiv 3 \pmod 4$より$(-1)^{\frac{3-1}{2}\cdot\frac{7-1}{2}} = (-1)^{1 \cdot 3} = -1$である。実際、$\bmod\,7$の非零平方は$1, 2, 4$ゆえ$\left(\frac{3}{7}\right) = -1$、一方$\bmod\,3$では$7 \equiv 1$が平方ゆえ$\left(\frac{7}{3}\right) = +1$となり、確かに符号が反転する。

この符号の関係をガウス和から導く仕組みを確認しよう。複素数の上では、<!--ref:gauss-sums-functional-eq#thm-40-1|定理 {n}.1-->[定理 40.1](#thm-40-1)<!--/ref--> (3)と第$1$補充法則$\left(\frac{-1}{p}\right) = (-1)^{(p - 1)/2}$から、ガウス和自身の符号（$+\sqrt{p}$か$-\sqrt{p}$か等）を決めないまま、その$2$乗が
$$
G(\chi_p)^2 = (-1)^{(p - 1)/2} p =: p^*
$$
と確定する。ここで$G(\chi_p)^\ell = (G(\chi_p)^2)^{(\ell - 1)/2} G(\chi_p) = (p^*)^{(\ell - 1)/2} G(\chi_p)$を$\bmod\,\ell$でフェルマーの小定理と比較したくなる。

しかし複素数のガウス和をそのまま使うと落とし穴がある<!--mn:mn-40-3-->。$G(\chi_p) = \sum_{a=1}^{p-1}\left(\frac{a}{p}\right)e(a/p) \in \mathbb{C}$は一般には有理整数ではなく$1$の$p$乗根の整数結合であり、代数的整数環と素イデアルによる剰余環（<!--ch:number-fields-->[第42章](../outline.md#ch-number-fields)<!--/ch-->で導入する）を用意しない限り、複素数を勝手に法$\ell$で還元して議論することはできない。

::: margin mn-40-3 | 複素数の還元を避ける方法 | そのまま使うと落とし穴がある
代数的整数論のイデアル論に先回りして$\mathbb{Z}[e(1/p)]$を素イデアルで割る代わりに、すでに<!--ch:finite-fields..frobenius-orbits-->[第27章](./ch27-polynomial-rings-and-finite-fields.md)〜[第28章](./ch28-frobenius-orbits.md)<!--/ch-->で確立した**標数$\ell$の有限体**の中に位数$p$の元$\zeta$を最初から用意すれば、すべての計算が厳密に有限体の中で完結します。
:::

そこで本節では、円分整数の還元を一切経由せず、標数$\ell$の有限体$E$（$E^\times$が位数$p$の元$\zeta$を含むもの）の内部で有限体版ガウス和$\mathcal{G} := \sum_{a=1}^{p-1}\left(\frac{a}{p}\right)\zeta^a \in E$を定義し、$\mathcal{G}^2 = p^*\cdot 1_E$と標数$\ell$のフロベニウス写像$x \mapsto x^\ell$を比較する自足した証明を行う。同様に第$2$補充法則も、標数$p$の有限体$\mathbb{F}_{p^2}$内の乗法位数$8$の元を用いて自己完結的に証明する。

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

**証明.** **(1)** オイラーの規準で$a = -1$とおくと、素体$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$内で$(-1_{\mathbb{F}_p})^{(p - 1)/2} = \left(\frac{-1}{p}\right)\cdot 1_{\mathbb{F}_p}$が成り立つ。$p \ge 3$ゆえ$1_{\mathbb{F}_p} \ne -1_{\mathbb{F}_p}$であるから、符号の一致により$\left(\frac{-1}{p}\right) = (-1)^{(p - 1)/2}$が確定する。

**(2)** 奇素数$p \ge 3$に対して、$p - 1$と$p + 1$は連続する偶数（一方が$4$の倍数、他方が$2$の倍数）ゆえ$8 \mid (p^2 - 1)$である。<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (1)より位数$p^2$の有限体$F := \mathbb{F}_{p^2}$（標数$p$）が存在し、<!--ref:finite-fields#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref--> (2)より巡回群$F^\times$（位数$p^2 - 1$）には乗法位数$8$の元$\alpha \in F^\times$が（ちょうど$\varphi(8) = 4$個）存在する。

$(\alpha^4)^2 = \alpha^8 = 1_F$かつ$\alpha^4 \ne 1_F$（位数$8$による）ゆえ、$F$内で$X^2 - 1_F = (X - 1_F)(X + 1_F) = 0_F$から$\alpha^4 = -1_F$である。これに$\alpha^{-2}$を掛けると$\alpha^2 + \alpha^{-2} = 0_F$となる。そこで$\tau := \alpha + \alpha^{-1} \in F$とおくと、
$$
\tau^2 = \alpha^2 + 2\cdot 1_F + \alpha^{-2} = 2\cdot 1_F
$$
が成り立つ。$p \ge 3$ゆえ$2\cdot 1_F \ne 0_F$であり、したがって$\tau \ne 0_F$である。

ここで$\tau^p$を$2$通りに計算する。第$1$に、$2\cdot 1_F$は素体$\mathbb{F}_p \subseteq F$に属するため、$\mathbb{F}_p$上のオイラーの規準より$(2\cdot 1_F)^{(p - 1)/2} = \left(\frac{2}{p}\right)\cdot 1_F$となり、
$$
\tau^p = (\tau^2)^{(p - 1)/2}\tau = (2\cdot 1_F)^{(p - 1)/2}\tau = \left(\frac{2}{p}\right)\tau
$$
を得る。第$2$に、$\operatorname{char}(F) = p$より<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (3)から$\tau^p = (\alpha + \alpha^{-1})^p = \alpha^p + \alpha^{-p}$である。$\alpha^8 = 1_F$かつ$\alpha^4 = -1_F$に注意すると、$p \bmod 8$に応じて
- $p \equiv 1$または$7 \pmod 8$（すなわち$p^2 \equiv 1 \pmod{16}$、$\frac{p^2 - 1}{8}$が偶数）のとき、$\alpha^p + \alpha^{-p} = \alpha + \alpha^{-1} = \tau$、
- $p \equiv 3$または$5 \pmod 8$（すなわち$p^2 \equiv 9 \pmod{16}$、$\frac{p^2 - 1}{8}$が奇数）のとき、$\alpha^3 = -\alpha^{-1},\ \alpha^{-3} = -\alpha$かつ$\alpha^5 = -\alpha,\ \alpha^{-5} = -\alpha^{-1}$より$\alpha^p + \alpha^{-p} = -(\alpha + \alpha^{-1}) = -\tau$
となり、いずれの場合も$\tau^p = (-1)^{(p^2 - 1)/8}\tau$と表される。

両式を等置し$\tau \ne 0_F$で割ると$\left(\frac{2}{p}\right)\cdot 1_F = (-1)^{(p^2 - 1)/8}\cdot 1_F$を得る。再び$p \ge 3$より$1_F \ne -1_F$であるから、整数として$\left(\frac{2}{p}\right) = (-1)^{(p^2 - 1)/8}$が確定する。

**(3)** 相異なる奇素数$p \ne \ell$をとる。$\gcd(\ell, p) = 1$よりフェルマーの小定理（<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)を$\mathbb{F}_p$に適用）から$\ell^{p - 1} \equiv 1 \pmod p$、すなわち$p \mid (\ell^{p - 1} - 1)$である。

そこで$Q := \ell^{p - 1}$とおき、標数$\ell$の有限体$E := \mathbb{F}_Q$（<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (1)）をとる。<!--ref:finite-fields#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref--> (2)により巡回群$E^\times$（位数$Q - 1$）には乗法位数$p$の元$\zeta \in E^\times$が存在する（$\zeta^p = 1_E$かつ$\zeta \ne 1_E$）。

任意の整数$m \in \mathbb{Z}$に対して、$p \mid m$なら$\zeta^m = 1_E$ゆえ$\sum_{t=1}^p \zeta^{mt} = p\cdot 1_E$であり、$p \nmid m$なら$\zeta^m \ne 1_E$（位数$p$の最小性）かつ$(1_E - \zeta^m)\sum_{t=1}^p \zeta^{mt} = \zeta^m(1_E - \zeta^{mp}) = 0_E$ゆえ$\sum_{t=1}^p \zeta^{mt} = 0_E$となる。

これを用いて有限体$E$の中にガウス和の有限体版
$$
\mathcal{G}_t := \sum_{a=1}^{p-1} \left(\frac{a}{p}\right) \zeta^{at} \in E \qquad (t \in \mathbb{Z}), \qquad \mathcal{G} := \mathcal{G}_1
$$
を定義する（ここでの係数$\left(\frac{a}{p}\right) \in \{\pm 1\}$は$E$の素体$\mathbb{F}_\ell \subseteq E$の元$\pm 1_E$として掛ける）。

まずすべての$t \in \mathbb{Z}$に対し$\mathcal{G}_t = \left(\frac{t}{p}\right)\mathcal{G}$を確かめる。$p \mid t$なら$\zeta^{at} = 1_E$ゆえ$\mathcal{G}_t = \bigl(\sum_{a=1}^{p-1}\left(\frac{a}{p}\right)\bigr)\cdot 1_E = 0_E = \left(\frac{t}{p}\right)\mathcal{G}$である。$p \nmid t$なら、$b \equiv at \pmod p$は$\{1, \dots, p - 1\}$上の全単射を与え、$\left(\frac{a}{p}\right)\left(\frac{t}{p}\right) = \left(\frac{b}{p}\right)$かつ$\left(\frac{t}{p}\right)^2 = 1$より$\left(\frac{a}{p}\right) = \left(\frac{t}{p}\right)\left(\frac{b}{p}\right)$および$\zeta^{at} = \zeta^b$（$\zeta^p = 1_E$）となるため、
$$
\mathcal{G}_t = \sum_{b=1}^{p-1} \left(\frac{t}{p}\right)\left(\frac{b}{p}\right)\zeta^b = \left(\frac{t}{p}\right)\mathcal{G}
$$
が成り立つ。

次に$E$の中で$\mathcal{G}^2$を計算する。積を展開すると
$$
\mathcal{G}^2
= \sum_{a=1}^{p-1}\sum_{b=1}^{p-1} \left(\frac{ab}{p}\right)\zeta^{a + b}
$$
となる。各$a \in \{1, \dots, p - 1\}$を固定するごとに、$b$が$\{1, \dots, p - 1\}$を動くとき$b \equiv ac \pmod p$となる$c \in \{1, \dots, p - 1\}$も$1$対$1$に対応する。このとき$\left(\frac{ab}{p}\right) = \left(\frac{a^2 c}{p}\right) = \left(\frac{c}{p}\right)$かつ$\zeta^{a+b} = \zeta^{a(1+c)}$であるから、和の順序を入れ替えて
$$
\mathcal{G}^2
= \sum_{c=1}^{p-1} \left(\frac{c}{p}\right)\sum_{a=1}^{p-1} \zeta^{a(1 + c)}
$$
を得る。内側の和$\sum_{a=1}^{p-1} \zeta^{a(1 + c)}$は、先の直交関係に$a = p$の項$1_E$を加減すれば、$c = p - 1$（$p \mid (1 + c)$）のとき$(p - 1)\cdot 1_E$、$1 \le c \le p - 2$（$p \nmid (1 + c)$）のとき$-1_E$に等しい。したがって$\sum_{c=1}^{p-1}\left(\frac{c}{p}\right) = 0$と(1)の第$1$補充法則より、
$$
\begin{aligned}
\mathcal{G}^2
&= \left(\frac{p - 1}{p}\right)(p\cdot 1_E) - \left(\sum_{c=1}^{p-1}\left(\frac{c}{p}\right)\right)\cdot 1_E \\
&= \left(\frac{-1}{p}\right)(p\cdot 1_E) \\
&= (-1)^{(p - 1)/2}p\cdot 1_E
\end{aligned}
$$
となる。ここで整数$p^* := (-1)^{(p - 1)/2} p$とおく。$\ell \ne p$より$\ell \nmid p^*$であるから、$p^*\cdot 1_E \ne 0_E$であり、とくに$\mathcal{G} \ne 0_E$である。また上の$b \equiv ac \pmod p$の置換は除算を一切使わずに計算できる点が要点である<!--mn:mn-40-4-->。

::: margin mn-40-4 | 割らないで直接計算する理由 | 除算を一切使わずに計算できる点が要点である
定理 40.1 の絶対値計算では$\varphi(p) = p - 1$で割りましたが、標数$\ell$の有限体$E$では$\ell \mid (p - 1)$の場合に$(p - 1)\cdot 1_E = 0_E$となるため$p - 1$で割ることができません。上の$b \equiv ac \pmod p$の置換は除算を一切使わないため、$\ell \mid (p - 1)$を含めすべての$\ell \ne p$で成立します。
:::

最後に$\mathcal{G}^\ell \in E$を$2$通りに計算しよう。まず$\mathcal{G}^2 = p^*\cdot 1_E \in \mathbb{F}_\ell \subseteq E$であるから、素体$\mathbb{F}_\ell$上のオイラーの規準より
$$
\mathcal{G}^\ell = (\mathcal{G}^2)^{(\ell - 1)/2}\mathcal{G} = (p^*\cdot 1_E)^{(\ell - 1)/2}\mathcal{G} = \left(\frac{p^*}{\ell}\right)\mathcal{G}
$$
を得る。一方、$\operatorname{char}(E) = \ell$より絶対フロベニウス写像$x \mapsto x^\ell$（<!--ref:frobenius-orbits#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref--> (1)）は体準同型であり素体$\mathbb{F}_\ell$の元$\pm 1_E$をすべて固定するため、
$$
\mathcal{G}^\ell
= \left(\sum_{a=1}^{p-1}\left(\frac{a}{p}\right)\zeta^a\right)^\ell
= \sum_{a=1}^{p-1}\left(\frac{a}{p}\right)\zeta^{a\ell}
= \mathcal{G}_\ell
= \left(\frac{\ell}{p}\right)\mathcal{G}
$$
が成り立つ。$\mathcal{G} \ne 0_E$で割り、$\ell \ge 3$ゆえ$1_E \ne -1_E$を用いると、整数として$\left(\frac{p^*}{\ell}\right) = \left(\frac{\ell}{p}\right)$が得られる。

あとは$p^* = (-1)^{(p - 1)/2} p$にルジャンドル記号の完全乗法性と(1)の第$1$補充法則を適用すれば、
$$
\left(\frac{\ell}{p}\right)
= \left(\frac{-1}{\ell}\right)^{(p - 1)/2}\left(\frac{p}{\ell}\right)
= (-1)^{\frac{p - 1}{2}\cdot\frac{\ell - 1}{2}}\left(\frac{p}{\ell}\right)
$$
となり、両辺に$\left(\frac{p}{\ell}\right) \in \{\pm 1\}$を掛けて相互法則を得る。$\blacksquare$

ここで次章（<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->）や第VI部（<!--ch:cm-fields-inert-primes-->[第43章](../outline.md#ch-cm-fields-inert-primes)<!--/ch-->）で繰り返し使う重要な系を確かめておこう。法$d$が$d \equiv 7 \pmod 8$を満たす素数のとき、2次体$\mathbb{Q}(\sqrt{-d})$の判別式（後の章で定義する基本判別式$\Delta = -d$）に伴う指標$\chi_{-d}(n) = \left(\frac{-d}{n}\right)$（素数$n = p \ge 3$に対して）が、法$d$のルジャンドル記号$\left(\frac{p}{d}\right)$そのものと符号の反転なく一致する。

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

**証明.** **(1)** <!--ref:gauss-sums-functional-eq#def-40-2|定義 {n}.2-->[定義 40.2](#def-40-2)<!--/ref-->より$\chi_{-d}$は法$d$の原始実指標である。$d \equiv 7 \pmod 8$ゆえ$d \equiv 3 \pmod 4$であり、$\frac{d - 1}{2}$は奇数、$\frac{d^2 - 1}{8} = \frac{(d - 1)(d + 1)}{8}$は$8 \mid (d + 1)$ゆえ偶数である。したがって<!--ref:gauss-sums-functional-eq#thm-40-2|定理 {n}.2-->[定理 40.2](#thm-40-2)<!--/ref--> (1), (2)より$\chi_{-d}(-1) = \left(\frac{-1}{d}\right) = -1$かつ$\chi_{-d}(2) = \left(\frac{2}{d}\right) = +1$である。

**(2)** $p = d$のときは両辺とも$0$となり等しい。$p \ne d$を奇素数とすると、<!--ref:gauss-sums-functional-eq#thm-40-2|定理 {n}.2-->[定理 40.2](#thm-40-2)<!--/ref--> (1), (3)と$\frac{d - 1}{2}$が奇数（すなわち$1 + \frac{d - 1}{2} = \frac{d + 1}{2}$が偶数）であることから、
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

たとえば最小の$d = 7 \equiv 7 \pmod 8$では、奇素数$p = 3, 5, 7, 11$に対して$\left(\frac{-7}{3}\right) = \left(\frac{2}{3}\right) = -1 = \left(\frac{3}{7}\right)$、$\left(\frac{-7}{5}\right) = \left(\frac{3}{5}\right) = -1 = \left(\frac{5}{7}\right)$、$\left(\frac{-7}{7}\right) = 0 = \left(\frac{7}{7}\right)$、$\left(\frac{-7}{11}\right) = \left(\frac{4}{11}\right) = +1 = \left(\frac{11}{7}\right)$とすべて一致し、また$p = 2$でも$\chi_{-7}(2) = +1$となる。

::: tip ここを覚えておこう（後の章への伏線）：二次ひねり$\chi_{-d}$と不活性素数
<!--ref:gauss-sums-functional-eq#cor-40-1|系 {n}.1-->[系 40.1](#cor-40-1)<!--/ref-->で確かめた$d \equiv 7 \pmod 8$の原始実奇指標$\chi_{-d}$は、本書後半で$2$つの主役を演じます。
- **次章（<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->）での役割**
  フィルタ因子$(1 - \chi_{-d}(n))$を素数冪和に掛け、$\chi_{-d}(2) = +1$による$2$の素数の除外や、$L(s, \chi_{-d})$の関数等式（次節の<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](#thm-40-3)<!--/ref-->）によって$\chi_{-d}$の対称性を扱いながら、ディリクレGRHの片側帰着へ進みます。
- **第VI〜VII部（<!--ch:cm-fields-inert-primes-->[第43章](../outline.md#ch-cm-fields-inert-primes)<!--/ch-->以降）での役割**
  虚2次体$\mathbb{Q}(\sqrt{-d})$では、素数$p \ge 3$が分解・不活性・分岐のいずれを辿るかが$\left(\frac{-d}{p}\right) = \chi_{-d}(p)$の符号で決まり、とりわけ$\chi_{-d}(p) = -1$となる**不活性素数**がアルポゲ証明の鍵となります（これらの詳細は後の章で改めて定式化・証明します）。
:::

---

<a id="sec-40-3"></a>
## §40.3 原始指標の指標付きテータ反転公式と完備化$\xi(s,\chi)$の関数等式

::: prereq
### 一致の定理とパラメータ付き広義積分の正則性 | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-4|§{n}.3 定理 {n}.4-->[§7.3 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->
一致の定理と、コンパクト一様可積分優関数のもとでの広義積分の正則性。

### ガンマ関数のオイラー積分・極と$1/\Gamma(s)$の整関数性 | <!--ref:gamma-function#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->・<!--ref:gamma-function#thm-11-1|定理 {n}.1-->[定理 11.1](./ch11-gamma-function-and-reflection.md#thm-11-1)<!--/ref-->・<!--ref:gamma-function#thm-11-2|§{n}.2 定理 {n}.2-->[§11.2 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref-->
$\operatorname{Re}(w) > 0$のオイラー積分、$\Gamma(w)$の単純極$\mathbb{Z}_{\le 0}$と無零点性、および$1/\Gamma(w)$の整関数性。

### 項別積分・シュワルツ空間のフーリエ変換・ガウス自己双対性 | <!--ref:improper-schwartz#cor-17-1|第{n}章 §{n}.2 系 {n}.1-->[第17章 §17.2 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->・<!--ref:improper-schwartz#thm-17-3|§{n}.3 定理 {n}.3-->[§17.3 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref-->・<!--ref:fourier#thm-18-1|第{n}章 §{n}.1 定理 {n}.1-->[第18章 §18.1 定理 18.1](./ch18-fourier-transform-and-inversion.md#thm-18-1)<!--/ref-->
絶対積分総和有限かつ局所一様収束下での$\int\sum = \sum\int$、フーリエ変換の微分則$(\widehat{f})'(y) = \widehat{-2\pi i x f(x)}(y)$、およびスケール付きガウス変換$\widehat{g_\alpha}(y) = \alpha^{-1/2}e^{-\pi y^2/\alpha}$。

### シフト付きポアソン和公式とテータ反転・メリン変換 | <!--ref:poisson-theta#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref-->・<!--ref:poisson-theta#thm-19-3|§{n}.3 定理 {n}.3-->[§19.3 定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref-->・<!--ref:mellin#def-20-1|第{n}章 §{n}.1 定義 {n}.1-->[第20章 §20.1 定義 20.1](./ch20-mellin-transform-and-smoothing.md#def-20-1)<!--/ref-->・<!--ref:riemann-1859#thm-24-1|第{n}章 §{n}.2 定理 {n}.1-->[第24章 §24.2 定理 24.1](./ch24-reading-riemann-1859.md#thm-24-1)<!--/ref-->
$\mathcal{S}(\mathbb{R})$に対するシフト付きポアソン和公式、ヤコビのテータ反転と$q = 1$のリーマン第2証明（<!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->）。

### ディリクレ$L$関数の有限因子分解・正則接続と$\operatorname{Re}(s) \ge 1$無零点性 | <!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 §{n}.1 命題 {n}.1-->[第38章 §38.1 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-38-1|§{n}.2 定理 {n}.1-->[§38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->・<!--ex:primes-in-progressions#exr-39-2|第{n}章 問題 {n}.2-->[第39章 問題 39.2](../exercises/ex39.md#exr-39-2)<!--/ex-->
非原始指標の有限オイラー因子分解、$\operatorname{Re}(s) > 0$への解析接続、および非主指標の$\operatorname{Re}(s) \ge 1$における無零点性。

### 原始指標のガウス和 | <!--ref:gauss-sums-functional-eq#thm-40-1|§{n}.1 定理 {n}.1-->[§40.1 定理 40.1](#thm-40-1)<!--/ref-->
すべての$t \in \mathbb{Z}$に対する分離公式$G(t, \chi) = \overline{\chi(t)}G(\chi)$、$\lvert G(\chi)\rvert = \sqrt{q}$、および$G(\chi)G(\overline{\chi}) = \chi(-1)q$。
:::

いよいよ本章の目標であるディリクレ$L$関数の関数等式へ進もう。まず法$q$の指標$\chi$が**偶指標**か**奇指標**かによって、なぜテータ級数とガンマ因子の形が$2$通りに分かれるのかを具体例で確かめる。

完全乗法性より$\chi(-1)^2 = \chi(1) = 1$であるから、任意のディリクレ指標$\chi \bmod q$について$\chi(-1)$は$+1$または$-1$のいずれか一方しかとらない。たとえば法$q = 5$の二次指標$\chi_2$では$\chi_2(-1) = \chi_2(4) = +1$（偶指標）であり、法$q = 4$の指標$\chi_4$では$\chi_4(-1) = \chi_4(3) = -1$（奇指標）である。

もし$\chi_4$に対して素朴に$\sum_{n \in \mathbb{Z}} \chi_4(n)e^{-\pi n^2 t/4}$を作ると、$n$の項と$-n$の項が$\chi_4(-n) = -\chi_4(n)$によって打ち消し合い、すべての$t > 0$で和が$0$になってしまう。そこで奇指標には指数$n^1 = n$を掛けた$\sum_{n \in \mathbb{Z}} n\,\chi_4(n)e^{-\pi n^2 t/4}$を考えると、$(-n)\chi_4(-n) = n\chi_4(n)$となって正負の項が足し合わさる。しかも$\operatorname{Re}(s) > 1$でメリン変換をとるとき、ガンマ関数の引数を$\frac{s + 1}{2}$にずらして$\int_0^\infty n e^{-\pi n^2 t/q} t^{(s + 1)/2 - 1}\,dt$を計算すれば、$n \cdot (n^2)^{-(s + 1)/2} = n^{-s}$となって余分な$n$がちょうど消えるのである。

<a id="def-40-3"></a>
> **定義 40.3（指標のパリティ$\mathfrak{a}$・指標付きテータ級数$\theta(t, \chi)$・根数$\varepsilon(\chi)$と完備化$\xi(s, \chi)$）**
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
>    と定める。ここで$q \ge 2$のときは$\chi(0) = 0$ゆえ$n = 0$の項が消えて$\theta(t, \chi) = 2\sum_{n=1}^\infty n^{\mathfrak{a}}\chi(n)e^{-\pi n^2 t/q}$となる一方、$q = 1$（$\chi_{0, 1} \equiv 1,\ \mathfrak{a} = 0$）では$n = 0$の項が$1$となり<!--ref:poisson-theta#def-19-2|第{n}章 定義 {n}.2-->[第19章 定義 19.2](./ch19-fourier-series-poisson-and-theta.md#def-19-2)<!--/ref-->のヤコビのテータ関数$\theta(t)$に一致する。
> 3. **根数と完備化ディリクレ$L$関数（原始指標に対する定義）**
>    $\chi \bmod q$が**原始指標**であるとき、$\chi$の**根数**（root number）$\varepsilon(\chi)$を
>
>    $$
>    \varepsilon(\chi) := \frac{i^{-\mathfrak{a}}\,G(\chi)}{\sqrt{q}}
>    $$
>
>    と定め、$\operatorname{Re}(s) > 1$上で**完備化ディリクレ$L$関数**（completed Dirichlet $L$-function）を
>
>    $$
>    \xi(s, \chi) := \left(\frac{q}{\pi}\right)^{(s + \mathfrak{a})/2} \Gamma\!\left(\frac{s + \mathfrak{a}}{2}\right) L(s, \chi)
>    $$
>
>    と定める（$q = 1$では$\xi(s, \chi_{0, 1}) = \pi^{-s/2}\Gamma(s/2)\zeta(s)$となり、整関数$\xi(s)$との間に$\xi(s) = \frac{1}{2}s(s - 1)\xi(s, \chi_{0, 1})$の関係がある）。

定義の注意点として、$q > 1$かつ原始指標のとき$\xi(s, \chi)$はあとで示す通り全平面の整関数になり、$q = 1$では$\frac{1}{2}s(s - 1)$を掛けていないため$s = 0, 1$に単純極が残る。この定数項$1$の有無による$q > 1$と$q = 1$の違いは、次の定理で明確に切り分ける。

まずポアソン和公式を$\theta(t, \chi)$へ適用するために必要な、ガウス核に$x^{\mathfrak{a}}$を掛けた関数のフーリエ変換を計算しておこう。符号$i^{-\mathfrak{a}}$の由来はここで決まる。

<a id="lem-40-2"></a>
> **補題 40.2（$x^{\mathfrak{a}} e^{-\pi \alpha x^2}$のフーリエ変換）**
> 任意の実数$\alpha > 0$および$\mathfrak{a} \in \{0, 1\}$に対して、関数$h_{\alpha, \mathfrak{a}}(x) := x^{\mathfrak{a}} e^{-\pi \alpha x^2}$はシュワルツ空間$\mathcal{S}(\mathbb{R})$に属し、すべての$y \in \mathbb{R}$に対してそのフーリエ変換は
>
> $$
> \widehat{h_{\alpha, \mathfrak{a}}}(y) = \frac{i^{-\mathfrak{a}}}{\alpha^{(1 + 2\mathfrak{a})/2}}\,y^{\mathfrak{a}}\,e^{-\pi y^2 / \alpha}
> $$
>
> で与えられる（$\mathfrak{a} = 0$では$\alpha^{-1/2}e^{-\pi y^2/\alpha}$、$\mathfrak{a} = 1$では$-i\alpha^{-3/2}y e^{-\pi y^2/\alpha}$）。

**証明.** すでに<!--ch:improper-schwartz-->[第17章](./ch17-improper-integrals-and-schwartz-space.md)<!--/ch-->で確認した通り$g_\alpha(x) := e^{-\pi \alpha x^2} \in \mathcal{S}(\mathbb{R})$であり、$\mathcal{S}(\mathbb{R})$は多項式乗算について閉じているため$h_{\alpha, \mathfrak{a}} \in \mathcal{S}(\mathbb{R})$である。

$\mathfrak{a} = 0$の場合は<!--ref:fourier#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-fourier-transform-and-inversion.md#thm-18-1)<!--/ref--> (2)そのものにより$\widehat{h_{\alpha, 0}}(y) = \widehat{g_\alpha}(y) = \alpha^{-1/2}e^{-\pi y^2/\alpha}$が成り立つ。

$\mathfrak{a} = 1$の場合は、<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (2)（$m = 1$）より$(\widehat{g_\alpha})'(y) = \widehat{(-2\pi i x) g_\alpha(x)}(y) = -2\pi i\,\widehat{h_{\alpha, 1}}(y)$である。したがって$-2\pi i$で割って計算すると、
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

なお、<!--ch:fourier-->[第18章](./ch18-fourier-transform-and-inversion.md)<!--/ch-->の規約ではフーリエ変換が$\int_{-\infty}^\infty f(x)e^{-2\pi i x y}\,dx$（指数に負符号）であるため、$\mathfrak{a} = 1$で現れる因子が$+i$ではなく$i^{-1} = -i$となる点に注意しよう。この$-i$とガウス和$G(\chi)$の組み合わせが、<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](#thm-40-3)<!--/ref-->の根数$\varepsilon(\chi) = i^{-\mathfrak{a}}G(\chi)/\sqrt{q}$を定める。

<a id="thm-40-3"></a>
> **定理 40.3（原始指標の指標付きテータ反転公式と完備化$\xi(s, \chi)$の関数等式）**
> $q \in \mathbb{N}$とし、$\chi \bmod q$をパリティ$\mathfrak{a} \in \{0, 1\}$をもつ**原始ディリクレ指標**とする。
>
> 1. **根数の性質と指標付きテータ反転公式・指数減衰評価**
>    根数$\varepsilon(\chi) := \frac{i^{-\mathfrak{a}}G(\chi)}{\sqrt{q}}$は$\lvert\varepsilon(\chi)\rvert = 1$および$\varepsilon(\chi)\varepsilon(\overline{\chi}) = 1$（すなわち$\varepsilon(\overline{\chi}) = \overline{\varepsilon(\chi)}$）を満たす。さらにすべての実数$t > 0$に対して級数$\theta(t, \chi)$は絶対収束し、**指標付きテータ反転公式**
>
>    $$
>    \theta(t, \chi) = \frac{\varepsilon(\chi)}{t^{\mathfrak{a} + 1/2}}\,\theta\!\left(\frac{1}{t}, \overline{\chi}\right)
>    $$
>
>    が成り立つ。とくに$q > 1$のときは、$C_q := 2\sum_{n=1}^\infty n e^{-\pi n^2/(2q)} < \infty$とおけば、
>
>    $$
>    \begin{aligned}
>    \lvert\theta(t, \chi)\rvert &\le C_q\,e^{-\pi t / (2q)} && (t \ge 1), \\
>    \lvert\theta(t, \chi)\rvert &\le \frac{C_q}{t^{\mathfrak{a} + 1/2}}\,e^{-\pi / (2qt)} && (0 < t \le 1)
>    \end{aligned}
>    $$
>
>    が成り立つ（$\overline{\chi}$についても同じ上界が成り立つ）。
> 2. **$q > 1$の原始指標に対する整関数接続と対称形関数等式**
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
> 3. **$q = 1$（自明指標$\chi_{0, 1} \equiv 1$）における極と定数項の扱い**
>    $q = 1$のときは$\mathfrak{a} = 0$、$\varepsilon(\chi_{0, 1}) = 1$、$\theta(t, \chi_{0, 1}) = \theta(t)$であり、$n = 0$の定数項$1$の寄与によって、$\xi(s, \chi_{0, 1}) = \pi^{-s/2}\Gamma(s/2)\zeta(s)$は$\operatorname{Re}(s) > 1$から
>
>    $$
>    \begin{aligned}
>    \xi(s, \chi_{0, 1})
>    &= \frac{1}{s(s - 1)} \\
>    &\quad + \frac{1}{2}\int_1^\infty \bigl(\theta(t) - 1\bigr)\bigl(t^{s/2} + t^{(1 - s)/2}\bigr)\frac{dt}{t}
>    \end{aligned}
>    $$
>
>    により$\mathbb{C} \setminus \{0, 1\}$上の正則関数（$s = 0$に留数$-1$、$s = 1$に留数$+1$の単純極をもつ$\mathbb{C}$上の有理型関数）へ接続され、すべての$s \in \mathbb{C} \setminus \{0, 1\}$で$\xi(s, \chi_{0, 1}) = \xi(1 - s, \chi_{0, 1})$を満たす。

**証明.** **(1)** <!--ref:gauss-sums-functional-eq#thm-40-1|定理 {n}.1-->[定理 40.1](#thm-40-1)<!--/ref--> (3)より$\lvert G(\chi)\rvert = \sqrt{q}$かつ$G(\chi)G(\overline{\chi}) = \chi(-1)q = (-1)^{\mathfrak{a}}q$であり、$\overline{\chi}$のパリティも同じ$\mathfrak{a}$であるから、
$$
\begin{aligned}
\lvert\varepsilon(\chi)\rvert &= \frac{\lvert i^{-\mathfrak{a}}\rvert\,\lvert G(\chi)\rvert}{\sqrt{q}} = 1, \\
\varepsilon(\chi)\,\varepsilon(\overline{\chi}) &= \frac{i^{-2\mathfrak{a}}\,G(\chi)G(\overline{\chi})}{q} = (-1)^{\mathfrak{a}}(-1)^{\mathfrak{a}} = 1
\end{aligned}
$$
が成り立つ。したがって$\varepsilon(\overline{\chi}) = \varepsilon(\chi)^{-1} = \overline{\varepsilon(\chi)}$である。

次に$t > 0$を固定する。$n = 0$の項は$q = 1$で$1$、$q \ge 2$で$0$であり、$n \ne 0$では$\lvert n^{\mathfrak{a}}\chi(n)e^{-\pi n^2 t/q}\rvert \le \lvert n\rvert e^{-\pi\lvert n\rvert t/q}$が成り立つから、比判定法より級数$\theta(t, \chi)$は絶対収束する。絶対収束のもとで和の添字を$n = mq + a$（$a \in \{1, \dots, q\},\ m \in \mathbb{Z}$）と剰余類ごとに分け、$\chi(mq + a) = \chi(a)$を用いると、
$$
\begin{aligned}
\theta(t, \chi)
&= \sum_{a=1}^q \chi(a) \sum_{m \in \mathbb{Z}} (mq + a)^{\mathfrak{a}}\,e^{-\pi(mq + a)^2 t/q} \\
&= q^{\mathfrak{a}} \sum_{a=1}^q \chi(a) \sum_{m \in \mathbb{Z}} h_{qt, \mathfrak{a}}\!\left(m + \frac{a}{q}\right)
\end{aligned}
$$
となる。ただし$h_{qt, \mathfrak{a}}(x) = x^{\mathfrak{a}}e^{-\pi q t x^2} \in \mathcal{S}(\mathbb{R})$である。各$a$に対する内側の無限和にシフト付きポアソン和公式（<!--ref:poisson-theta#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref--> (2)）と<!--ref:gauss-sums-functional-eq#lem-40-2|補題 {n}.2-->[補題 40.2](#lem-40-2)<!--/ref-->（$\alpha = qt$）を適用すると、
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
\theta(t, \chi)
= \frac{\varepsilon(\chi)}{t^{\mathfrak{a} + 1/2}} \sum_{k \in \mathbb{Z}} k^{\mathfrak{a}}\,\overline{\chi(k)}\,e^{-\pi k^2 / (qt)}
= \frac{\varepsilon(\chi)}{t^{\mathfrak{a} + 1/2}}\,\theta\!\left(\frac{1}{t}, \overline{\chi}\right)
$$
が証明され、非単元の項まで含めて一つの級数へまとまる<!--mn:mn-40-5-->。

::: margin mn-40-5 | 非単元項の扱い | 非単元の項まで含めて一つの級数へまとまる
ポアソン和公式の双対側には$\gcd(k, q) > 1$の$k$（とくに$k = 0$も含め）すべてが現れます。もし$\chi$が非原始であれば非単元の$k$で$G(k, \chi) \ne 0$が残り得るため、右辺が$\theta(1/t, \overline{\chi})$単体にまとまりません。これが関数等式をまず原始指標に限って証明する理由です。
:::

さらに$q > 1$のときは$n = 0$の項が$0$ゆえ$\theta(t, \chi) = 2\sum_{n=1}^\infty n^{\mathfrak{a}}\chi(n)e^{-\pi n^2 t/q}$である。$t \ge 1$かつ$n \ge 1$に対して$n^2 t \ge n^2 + (t - 1) \ge \frac{1}{2}n^2 + \frac{1}{2}t$（実際$n^2 t - \frac{1}{2}n^2 - \frac{1}{2}t = \frac{1}{2}(n^2 - 1)(t - 1) + \frac{1}{2}(n^2 t - 1) \ge 0$）ゆえ、
$$
\lvert\theta(t, \chi)\rvert
\le 2\sum_{n=1}^\infty n\,e^{-\pi n^2/(2q)} e^{-\pi t/(2q)}
= C_q\,e^{-\pi t / (2q)} \qquad (t \ge 1)
$$
を得る（$C_q = 2\sum_{n=1}^\infty n e^{-\pi n^2/(2q)} < \infty$）。$0 < t \le 1$では$1/t \ge 1$ゆえ$\overline{\chi}$に対する上界$\lvert\theta(1/t, \overline{\chi})\rvert \le C_q e^{-\pi/(2qt)}$と反転公式・$\lvert\varepsilon(\chi)\rvert = 1$より直ちに$\lvert\theta(t, \chi)\rvert \le C_q t^{-\mathfrak{a} - 1/2}e^{-\pi/(2qt)}$が従う。

**(2)** $q > 1$とする。まず$\operatorname{Re}(s) > 1$（とくに$\sigma := \operatorname{Re}(s) > 1$）を固定する。各$n \in \mathbb{N}$に対して$\operatorname{Re}\bigl(\frac{s + \mathfrak{a}}{2}\bigr) > \frac{1}{2} > 0$ゆえ、<!--ref:gamma-function#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->において$u = \frac{\pi n^2 t}{q}$（$du = \frac{\pi n^2}{q}\,dt$）と変数変換すると、
$$
\begin{aligned}
\int_0^\infty n^{\mathfrak{a}}\,e^{-\pi n^2 t / q}\,t^{(s + \mathfrak{a})/2 - 1}\,dt
&= n^{\mathfrak{a}}\left(\frac{q}{\pi n^2}\right)^{(s + \mathfrak{a})/2}\Gamma\!\left(\frac{s + \mathfrak{a}}{2}\right) \\
&= \left(\frac{q}{\pi}\right)^{(s + \mathfrak{a})/2}\Gamma\!\left(\frac{s + \mathfrak{a}}{2}\right) n^{-s}
\end{aligned}
$$
が成り立つ。$u_n(t) := n^{\mathfrak{a}}\chi(n)e^{-\pi n^2 t/q}t^{(s + \mathfrak{a})/2 - 1}$とおくと、$t \in (0, \infty)$で連続であり、
$$
\sum_{n=1}^\infty \int_0^\infty \lvert u_n(t)\rvert\,dt
\le \left(\frac{q}{\pi}\right)^{(\sigma + \mathfrak{a})/2}\Gamma\!\left(\frac{\sigma + \mathfrak{a}}{2}\right)\zeta(\sigma) < \infty
$$
かつ任意の有界閉区間$[a, b] \subset (0, \infty)$上で$\sup_{t \in [a, b]} \lvert u_n(t)\rvert \le n \max\bigl(a^{(\sigma + \mathfrak{a})/2 - 1},\, b^{(\sigma + \mathfrak{a})/2 - 1}\bigr)e^{-\pi n^2 a/q}$の総和が有限である。したがって<!--ref:improper-schwartz#cor-17-1|第{n}章 系 {n}.1-->[第17章 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->により広義積分と無限和を交換でき、$\theta(t, \chi) = 2\sum_{n=1}^\infty n^{\mathfrak{a}}\chi(n)e^{-\pi n^2 t/q}$から
$$
\xi(s, \chi) = \frac{1}{2}\int_0^\infty \theta(t, \chi)\,t^{(s + \mathfrak{a})/2 - 1}\,dt \qquad (\operatorname{Re}(s) > 1)
$$
が得られる。

この右辺の積分を$(0, 1]$と$[1, \infty)$に分ける（(1)の評価により双方で絶対収束する）。区間$(0, 1]$上で(1)の反転公式$\theta(t, \chi) = \varepsilon(\chi)t^{-\mathfrak{a} - 1/2}\theta(1/t, \overline{\chi})$を代入し、$u = 1/t$（$\frac{dt}{t} = -\frac{du}{u}$）と置換すると、
$$
\begin{aligned}
\frac{1}{2}\int_0^1 \theta(t, \chi)\,t^{(s + \mathfrak{a})/2}\,\frac{dt}{t}
&= \frac{\varepsilon(\chi)}{2}\int_0^1 \theta\!\left(\frac{1}{t}, \overline{\chi}\right) t^{(s - \mathfrak{a} - 1)/2}\,\frac{dt}{t} \\
&= \frac{\varepsilon(\chi)}{2}\int_1^\infty \theta(u, \overline{\chi})\,u^{(1 - s + \mathfrak{a})/2 - 1}\,du
\end{aligned}
$$
となり、$\operatorname{Re}(s) > 1$上で主張の対称積分表示が得られる。

ここで任意の非空コンパクト集合$K \subset \mathbb{C}$をとると、$R := \max_{s \in K}\max(\lvert\operatorname{Re}(s)\rvert, \lvert 1 - \operatorname{Re}(s)\rvert) < \infty$に対して、$t \ge 1$上で(1)の評価から
$$
\begin{aligned}
\left\lvert\theta(t, \chi)\,t^{(s + \mathfrak{a})/2 - 1}\right\rvert
&\le C_q\,t^{(R + \mathfrak{a})/2 - 1}\,e^{-\pi t / (2q)}, \\
\left\lvert\theta(t, \overline{\chi})\,t^{(1 - s + \mathfrak{a})/2 - 1}\right\rvert
&\le C_q\,t^{(R + \mathfrak{a})/2 - 1}\,e^{-\pi t / (2q)}
\end{aligned}
$$
と$s \in K$に依らない可積分優関数で抑えられる。よって<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->から右辺の$2$つの積分はともに$\mathbb{C}$全体上の**整関数**を定め、<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->（一致の定理）によって$\xi(s, \chi)$は$\mathbb{C}$上の整関数へただ$1$通りに解析接続され、すべての$s \in \mathbb{C}$で対称積分表示が成り立つ。

また<!--ref:gamma-function#thm-11-2|第{n}章 定理 {n}.2-->[第11章 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref--> (2)より$\frac{1}{\Gamma(w)}$は$\mathbb{C}$上の整関数であり$(q/\pi)^{-(s + \mathfrak{a})/2}$も整関数ゆえ、$L(s, \chi) = \bigl(\frac{q}{\pi}\bigr)^{-(s + \mathfrak{a})/2} \frac{1}{\Gamma((s + \mathfrak{a})/2)}\,\xi(s, \chi)$も$\mathbb{C}$上の整関数へ解析接続される（この接続は$\operatorname{Re}(s) > 0$上では<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (1)の接続と一致の定理により一致する）。

次に、上で示した積分表示において$(s, \chi)$を$(1 - s, \overline{\chi})$に入れ替えて両辺に$\varepsilon(\chi)$を掛け、$\varepsilon(\chi)\varepsilon(\overline{\chi}) = 1$（および$\overline{\overline{\chi}} = \chi$、パリティ$\mathfrak{a}$の一致）を用いれば、すべての$s \in \mathbb{C}$に対して
$$
\begin{aligned}
\varepsilon(\chi)\,\xi(1 - s, \overline{\chi})
&= \frac{\varepsilon(\chi)}{2}\int_1^\infty \theta(t, \overline{\chi})\,t^{(1 - s + \mathfrak{a})/2 - 1}\,dt \\
&\quad + \frac{1}{2}\int_1^\infty \theta(t, \chi)\,t^{(s + \mathfrak{a})/2 - 1}\,dt \\
&= \xi(s, \chi)
\end{aligned}
$$
が従う。

また$\operatorname{Re}(s) > 1$では$\overline{L(\overline{s}, \chi)} = \sum_{n=1}^\infty \overline{\chi(n)} n^{-s} = L(s, \overline{\chi})$であり、$s \mapsto \overline{L(\overline{s}, \chi)}$は$\mathbb{C}$上正則（整関数）ゆえ一致の定理より全平面$\mathbb{C}$で$\overline{L(\overline{s}, \chi)} = L(s, \overline{\chi})$が成り立つ。$\overline{\Gamma(\overline{w})} = \Gamma(w)$（<!--ref:gamma-function#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](./ch11-gamma-function-and-reflection.md#thm-11-1)<!--/ref--> (3)）と合わせて$\overline{\xi(\overline{s}, \chi)} = \xi(s, \overline{\chi})$も得られる。

**(3)** $q = 1$では$\chi_{0, 1} \equiv 1$ゆえ$\mathfrak{a} = 0,\ G(\chi_{0, 1}) = 1,\ \varepsilon(\chi_{0, 1}) = 1,\ \theta(t, \chi_{0, 1}) = \theta(t)$であり、$\xi(s, \chi_{0, 1}) = \pi^{-s/2}\Gamma(s/2)\zeta(s)$である。<!--ref:riemann-1859#thm-24-1|第{n}章 定理 {n}.1-->[第24章 定理 24.1](./ch24-reading-riemann-1859.md#thm-24-1)<!--/ref--> (2)で既に証明した通り、$\theta(t) = 1 + 2\sum_{n=1}^\infty e^{-\pi n^2 t}$の定数項$1$を分離して$(0, 1]$上の$\frac{1}{2}(t^{-1/2} - 1)$を積分すると$\frac{1}{s - 1} - \frac{1}{s} = \frac{1}{s(s - 1)}$が現れ、残りの積分は$\mathbb{C}$全体で整関数となる。したがって$\xi(s, \chi_{0, 1})$は$\mathbb{C} \setminus \{0, 1\}$上で正則であり、$s = 0$で$\lim_{s\to 0} s\xi(s, \chi_{0, 1}) = -1$、$s = 1$で$\lim_{s\to 1}(s - 1)\xi(s, \chi_{0, 1}) = 1$の単純極を持ち、$\mathbb{C} \setminus \{0, 1\}$上で$\xi(s, \chi_{0, 1}) = \xi(1 - s, \chi_{0, 1})$を満たす。$\blacksquare$

ここで根数$\varepsilon(\chi) = i^{-\mathfrak{a}}G(\chi)/\sqrt{q}$の符号因子が$i^{+\mathfrak{a}}$ではなく$i^{-\mathfrak{a}}$である理由を、法$q = 4$の原始奇指標$\chi_4$（$\mathfrak{a} = 1$）の具体数値で検算しておこう。$t = 1$では$\theta(1, \chi_4) = 2\sum_{n=1}^\infty n\chi_4(n)e^{-\pi n^2/4}$の初項が$2 e^{-\pi/4} \approx 0.9119 > 0$であり、第$2$項以降は$n = 3$の$-6 e^{-9\pi/4} \approx -0.0051$と急減するため、$\theta(1, \chi_4) > 0$である。他方、<!--ref:gauss-sums-functional-eq#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->で求めた通り$G(\chi_4) = 2i$であるから、$i^{-1}G(\chi_4)/\sqrt{4} = (-i)(2i)/2 = +1$となり、反転公式$\theta(1, \chi_4) = \varepsilon(\chi_4)\theta(1, \chi_4)$の両辺の符号が$+1$でぴったり一致する（もし$i^{+1}$としていれば$-1$となり矛盾する）。

続いて、**非原始指標**$\chi \bmod q$（導手$f < q$、誘導元の原始指標$\chi^* \bmod f$）をどう扱うかも明確に切り分けておこう。前節で見た通り、非原始指標では非単元$k$で$G(k, \chi) = \overline{\chi(k)}G(\chi)$が崩れるため、$\chi$自身に対して<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](#thm-40-3)<!--/ref-->の対称形関数等式を直接使うことはできない。その代わり、<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref--> (2)の有限オイラー因子分解
$$
L(s, \chi) = L(s, \chi^*) \prod_{\substack{p \in \mathcal{P} \\ p \mid q,\ p \nmid f}} \bigl(1 - \chi^*(p)p^{-s}\bigr)
$$
が$\operatorname{Re}(s) > 1$で成り立ち、右辺の有限積が$\mathbb{C}$上の整関数（$1 - \chi^*(p)p^{-s}$の零点はすべて虚軸$\operatorname{Re}(s) = 0$上に並ぶ）であるため、一致の定理によって直ちに$L(s, \chi)$の全平面への解析接続が得られる。すなわち、
- $f > 1$（非主かつ非原始な指標）のときは、原始指標$\chi^*$に対する<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](#thm-40-3)<!--/ref--> (2)により$L(s, \chi^*)$が$\mathbb{C}$上の整関数であるため、有限因子を掛けた$L(s, \chi)$も$\mathbb{C}$上の**整関数**へ接続される。
- $f = 1$（主指標$\chi_{0, q}$）のときは、$L(s, \chi_{0, q}) = \zeta(s)\prod_{p \mid q}(1 - p^{-s})$が$\mathbb{C} \setminus \{1\}$上の正則関数（$s = 1$に留数$\varphi(q)/q$の単純極をもつ有理型関数）へ接続される。

最後に、$q > 1$の原始指標$\chi \bmod q$における零点の対称配置を見渡しておこう。<!--ex:primes-in-progressions#exr-39-2|第{n}章 問題 {n}.2-->[第39章 問題 39.2](../exercises/ex39.md#exr-39-2)<!--/ex-->で既に証明した通り、非主指標では閉半平面$\operatorname{Re}(s) \ge 1$全体で$L(s, \chi) \ne 0$が成り立つ。また$\Gamma(w)$は零点を持たないため、$\operatorname{Re}(s) \ge 1$で$\xi(s, \chi) \ne 0$（$\overline{\chi}$についても同様）である。これを<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](#thm-40-3)<!--/ref--> (2)の関数等式$\xi(s, \chi) = \varepsilon(\chi)\xi(1 - s, \overline{\chi})$と組み合わせれば、$\operatorname{Re}(s) \le 0$でも$\xi(s, \chi) \ne 0$が従う。したがって$\operatorname{Re}(s) \le 0$における$L(s, \chi)$の零点は$\Gamma\bigl(\frac{s + \mathfrak{a}}{2}\bigr)$の単純極を打ち消す**自明な零点**$s = -2m - \mathfrak{a}$（$m \in \mathbb{Z}_{\ge 0}$）に限られ、それ以外の**非自明零点**はすべて開帯領域（臨界帯）$0 < \operatorname{Re}(s) < 1$の内部に閉じ込められる（自明な零点の重複度が$1$であることと奇指標での$L(0, \chi_4) = \frac{1}{2}$の検算は<!--ex:gauss-sums-functional-eq#exr-40-4|問題 {n}.4-->[問題 40.4](../exercises/ex40.md#exr-40-4)<!--/ex-->で確かめる）。

::: tip ここを覚えておこう（後の章への伏線）：一般化リーマン予想（GRH）とテータリフトへの道
本章で確立した関数等式と自明な零点の分類により、ディリクレ$L$関数の非自明零点を扱う舞台がすべて整いました。
- **次章（<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->）の予告**
  次章では、原始指標（$q = 1$のリーマンゼータ関数$\zeta(s)$を含む）および一般の法$q$のディリクレ$L$関数に対する**一般化リーマン予想（GRH）**（すべての非自明零点が臨界線$\operatorname{Re}(s) = \frac{1}{2}$上に乗ること）を厳密に定式化し、<!--ref:gauss-sums-functional-eq#cor-40-1|系 {n}.1-->[系 40.1](#cor-40-1)<!--/ref-->の$\chi_{-d}$によるフィルタ$(1 - \chi_{-d}(n))$と合同条件$n \equiv 1 \pmod q$を組み合わせた実重み残差の片側上界へGRHを帰着させます。
- **第VI〜VII部への接続**
  本節で用いた$1$次元ポアソン和公式による指標付きテータ反転は、第VI部（<!--ch:lattice-theta-poincare-->[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->）でエルミート格子の多次元テータ級数の変換法則へと一般化され、第VII部（<!--ch:theta-lifts..main-inequality-->[第49章](../outline.md#ch-theta-lifts)〜[第52章](../outline.md#ch-main-inequality)<!--/ch-->）の連鎖テータリフトの解析的基盤を形作ります。
:::

---

<a id="sec-40-4"></a>
## §40.4 演習問題

---

<a id="col-40-01"></a>
::: info 章末余白コラム：二次ガウス和の符号決定の初期史
- **平方から符号を決める難しさ**
  <!--ref:gauss-sums-functional-eq#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->および<!--ref:gauss-sums-functional-eq#sec-40-2|§{n}.2-->[§40.2](#sec-40-2)<!--/ref-->で見た通り、奇素数$p \ge 3$の二次指標$\chi_p(a) = \left(\frac{a}{p}\right)$に対しては、直交関係だけで$G(\chi_p)^2 = (-1)^{(p - 1)/2} p$が定まり、符号を決定しなくても平方剰余の相互法則まで到達できる。しかし$G(\chi_p)$そのものの値は、$p \equiv 1 \pmod 4$なら$+\sqrt{p}$か$-\sqrt{p}$、$p \equiv 3 \pmod 4$なら$+i\sqrt{p}$か$-i\sqrt{p}$という$2$通りの可能性をもち、$2$乗の等式だけからは符号（すなわち根数$\varepsilon(\chi_p)$が$+1$か$-1$か）を決めることができない。

  $1$の原始$p$乗根のうち$e(1/p) = \cos\frac{2\pi}{p} + i\sin\frac{2\pi}{p}$は、多項式$X^{p - 1} + \cdots + X + 1 = 0$の代数的には対等な根の$1$つにすぎないが、複素平面上で偏角$\frac{2\pi}{p}$の点を選んだ時点で和の符号が確定する（$q = 5$の具体的な符号決定は<!--ex:gauss-sums-functional-eq#exr-40-2|問題 {n}.2-->[問題 40.2](../exercises/ex40.md#exr-40-2)<!--/ex-->で扱う）。この事実により、任意の奇素数$p$で$\varepsilon(\chi_p) = +1$（$p \equiv 1 \pmod 4$で$+\sqrt{p}$、$p \equiv 3 \pmod 4$で$+i\sqrt{p}$）を示す符号決定の問題は、単なる代数計算を超えた解析的・順序構造的な問題となる。

- **1801年から1811年に至る符号決定の年次**
  **カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）による二次ガウス和の符号決定の初期史については、一次論文[`[Gau1811]`](../references/bibliography.md#bib-gau1811)およびそこに併記された**サミュエル・ジェームズ・パターソン**（Samuel James Patterson）の解説 *Gauß Sums*（Oberwolfach Report No. 26/2001, p. 8）において、以下の段階と年次が区別されている。
  1. **1801年（予想の提示）**
     1801年に刊行された主著『算術研究』（*Disquisitiones Arithmeticae*）第356条の時点では、二次ガウス和の符号に関する主張は**予想**の段階にとどまっていた。
  2. **1805年8月30日（証明の発見）**
     その後、ガウスは**1805年8月30日**に符号決定の証明を発見した。
  3. **1808年（提出）および1811年（刊行）**
     この成果は**1808年**にゲッティンゲンで提出され、**1811年**に論文『*Summatio quarumdam serierum singularium*』（[`[Gau1811]`](../references/bibliography.md#bib-gau1811)）として刊行された。
:::
