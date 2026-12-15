# 第<!--chnum:gauss-sums-functional-eq-->40<!--/chnum-->章 ガウス和・平方剰余の相互法則とディリクレ$L$関数の関数等式

<!--ch:dirichlet-characters..primes-in-progressions-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)〜[第39章](./ch39-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->では、非主指標のディリクレ$L$関数$L(s, \chi)$を$\operatorname{Re}(s) > 0$へ解析接続し算術級数定理を導いた。<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->で一般化リーマン予想（GRH）を扱い臨界帯$0 < \operatorname{Re}(s) < 1$の零点を調べるには、全平面への解析接続と臨界線$\operatorname{Re}(s) = \frac{1}{2}$を挟む対称性が必要になる。

<!--ch:riemann-1859-->[第24章](./ch24-reading-riemann-1859.md)<!--/ch-->で見たリーマンの第2証明では、<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式によるテータ反転公式から$\xi(s) = \xi(1 - s)$を得た。同じ筋道を$L(s, \chi)$へ移すには、次の$3$点が鍵となる。

1. 奇指標$\chi(-1) = -1$では$n$と$-n$の項が相殺するため、偶奇に応じた重み$n^{\mathfrak{a}}$（$\mathfrak{a} \in \{0, 1\}$）を補う。
2. 剰余類ごとのポアソン和公式により、$\chi(a)$と加法指数因子$e(at/q) := e^{2\pi i a t/q}$が絡むガウス和$G(t, \chi)$が係数に現れる。
3. 非単元を含むすべての整数$t \in \mathbb{Z}$で$G(t, \chi) = \overline{\chi(t)}G(\chi)$を成り立たせるため、$\chi$の**原始性**が必要になる。

まず<!--ref:gauss-sums-functional-eq#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->・<!--ref:gauss-sums-functional-eq#sec-40-2|§{n}.2-->[§40.2](#sec-40-2)<!--/ref-->でガウス和の分離公式・絶対値と平方剰余の相互法則を示し、<!--ref:gauss-sums-functional-eq#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->・<!--ref:gauss-sums-functional-eq#sec-40-4|§{n}.4-->[§40.4](#sec-40-4)<!--/ref-->で指標付きテータ反転とメリン変換から関数等式を導く。

---

<a id="sec-40-1"></a>
## §40.1 ガウス和の分離公式と絶対値$\lvert G(\chi)\rvert = \sqrt{q}$

::: prereq
### ベズーの等式と互いに素 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
互いに素な整数$t, q$での逆元の存在と$a \mapsto ta \pmod q$の全単射性。

### 複素指数関数と$1$の冪根 | <!--ref:complex-powers#prop-5-2|第{n}章 §{n}.3 命題 {n}.2-->[第5章 §5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->
$e(x) = e^{2\pi i x}$の加法性$e(x + y) = e(x)e(y)$と共役$\overline{e(x)} = e(-x)$。

### ラグランジュの定理・ディリクレ指標と第1直交関係 | <!--ref:dirichlet-characters#lem-37-1|第{n}章 §{n}.1 補題 {n}.1-->[第37章 §37.1 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->・<!--ref:dirichlet-characters#def-37-2|§{n}.2 定義 {n}.2-->[§37.2 定義 37.2](./ch37-dirichlet-characters-and-l-functions.md#def-37-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-1|定理 {n}.1-->[定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref-->
剰余類分割の位数公式、ディリクレ指標の周期性・完全乗法性・第1直交関係。

### 単元群射影の全射性と導手・原始指標 | <!--ref:dirichlet-characters#lem-37-2|第{n}章 §{n}.3 補題 {n}.2-->[第37章 §37.3 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->・<!--ref:dirichlet-characters#def-37-3|定義 {n}.3-->[定義 37.3](./ch37-dirichlet-characters-and-l-functions.md#def-37-3)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->
単元群射影$\pi_{q, d}\colon U_q \to U_d$の全射性と導手$f$による誘導の同値条件。
:::

法$q$の指標$\chi$は乗法を、複素指数$e(at/q) = e^{2\pi i a t/q}$は加法を保つ。**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）に起源をもつ次の有限和は、有限群上のフーリエ変換である。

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

$\chi(a)$と$e(at/q)$はともに$a$について周期$q$をもつため、和の範囲は任意の$\bmod\,q$の完全代表系に置き換えられる。$q \ge 2$では$\gcd(a, q) > 1$の項が消えて$\varphi(q)$項の和となる一方、$q = 1$の自明指標$\chi_{0, 1} \equiv 1$（導手$f = 1$の原始指標）では、すべての$t \in \mathbb{Z}$に対し$G(t, \chi_{0, 1}) = 1 = \overline{\chi_{0, 1}(t)}\,G(\chi_{0, 1})$かつ$\lvert G(\chi_{0, 1})\rvert = 1 = \sqrt{1}$が成り立つ。

小さな法で、原始指標と非原始指標の振る舞いを見比べよう。

1. **法$q = 4$の原始指標$\chi_4$**
   $\chi_4(1) = 1,\ \chi_4(3) = -1,\ \chi_4(2) = \chi_4(4) = 0$より基準値は

   $$
   G(\chi_4) = e\!\left(\frac{1}{4}\right) - e\!\left(\frac{3}{4}\right) = i - (-i) = 2i
   $$

   となり、$\lvert G(\chi_4)\rvert = 2 = \sqrt{4}$を満たす。各周波数$t = 0, 1, 2, 3$を計算すると、

   $$
   \begin{aligned}
   G_0 &= 1 - 1 = 0, \\
   G_1 &= 2i, \\
   G_2 &= -1 - (-1) = 0, \\
   G_3 &= -i - i = -2i = \overline{\chi_4(3)}\,G_1
   \end{aligned}
   $$

   となり、非単元$t = 0, 2$で$0$になるため全$t \in \mathbb{Z}$で$G_t = \overline{\chi_4(t)}\,G_1$が成り立つ。
2. **法$q = 6$の非原始指標$\chi^{(3)} := \chi_{0, 6}\chi_3$（破綻の例）**
   法$3$の原始指標$\chi_3$（$\chi_3(1) = 1,\ \chi_3(2) = -1,\ \chi_3(3) = 0$）は$G(\chi_3) = e(1/3) - e(2/3) = i\sqrt{3}$、$\lvert G(\chi_3)\rvert = \sqrt{3}$をもつ。これを法$6$へ誘導した$\chi^{(3)}$は$\chi^{(3)}(1) = 1,\ \chi^{(3)}(5) = -1$、他で$0$（導手$f = 3 < 6$）であり、

   $$
   \begin{aligned}
   G(1, \chi^{(3)}) &= e\!\left(\frac{1}{6}\right) - e\!\left(\frac{5}{6}\right) = i\sqrt{3}, \\
   G(2, \chi^{(3)}) &= e\!\left(\frac{1}{3}\right) - e\!\left(\frac{2}{3}\right) = i\sqrt{3} \ne 0
   \end{aligned}
   $$

   となる。よって$\lvert G(1, \chi^{(3)})\rvert = \sqrt{3} \ne \sqrt{6}$であり、非単元$t = 2$では$\overline{\chi^{(3)}(2)} = 0$ゆえ分離公式が崩れる（主指標$\chi_{0, q},\ q > 1$でも$t = 0$で$G(0, \chi_{0, q}) = \varphi(q) \ne 0$となり同様に崩れる）。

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

**証明.** **(1)** $\gcd(t, q) = 1$ゆえ<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->より$t t' \equiv 1 \pmod q$なる$t' \in \mathbb{Z}$がとれる。$a \equiv b t' \pmod q$は完全代表系上の全単射ゆえ、周期性と完全乗法性より

$$
\begin{aligned}
G(t, \chi)
&= \sum_{b=1}^q \chi(b t')\,e\!\left(\frac{b t' t}{q}\right) \\
&= \chi(t') \sum_{b=1}^q \chi(b)\,e\!\left(\frac{b}{q}\right) \\
&= \chi(t')\,G(\chi)
\end{aligned}
$$

となる。$\chi(t)\chi(t') = 1$かつ$\lvert\chi(t)\rvert = 1$より$\chi(t') = \overline{\chi(t)}$ゆえ$G(t, \chi) = \overline{\chi(t)}\,G(\chi)$を得る。

また$\overline{e(a/q)} = e(-a/q)$と$\gcd(-1, q) = 1$より前段を$\overline{\chi},\ t = -1$に適用すると、

$$
\begin{aligned}
\overline{G(\chi)}
&= \sum_{a=1}^q \overline{\chi(a)}\,e\!\left(-\frac{a}{q}\right) \\
&= G(-1, \overline{\chi}) \\
&= \overline{\overline{\chi(-1)}}\,G(\overline{\chi}) \\
&= \chi(-1)\,G(\overline{\chi})
\end{aligned}
$$

が従う。

**(2)** $q = 1$では全整数$t$で$\gcd(t, 1) = 1$ゆえ(1)に含まれる。以下$q \ge 2$、$g := \gcd(t, q) > 1$とする。

$d := \frac{q}{g}$、$t_1 := \frac{t}{g} \in \mathbb{Z}$とおくと$d \mid q,\ 1 \le d < q$である。<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (2)より射影$\pi_{q, d}\colon U_q \to U_d$は全射準同型であり、もし$\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$なら<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)より導手$f$が$f \mid d$（$f \le d < q$）となり$f = q$に反する（$d = 1$でも$\ker(\pi_{q, 1}) = U_q \subseteq \ker(\widetilde{\chi})$は$\chi = \chi_{0, q}$を意味し原始性に反する<!--mn:mn-40-2-->）。

::: margin mn-40-2 | 零周波数での別見解 | 原始性に反する
$t \equiv 0 \pmod q$（$d = 1$）では$e(at/q) = 1$ゆえ$G(t, \chi) = \sum_{a=1}^q \chi(a)$そのものです。法$q \ge 2$の原始指標は主指標でないため、<!--ref:dirichlet-characters#thm-37-1|第{n}章 定理 {n}.1-->[第37章 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref--> (2)の第1直交関係から直ちに$G(0, \chi) = 0$が従います。本文の証明はこの$d = 1$も一般の約数$d < q$として一括で処理しています。
:::

よって$c + q\mathbb{Z} \in \ker(\pi_{q, d}) \setminus \ker(\widetilde{\chi})$の代表元$c \in \mathbb{Z}$がとれ、$\gcd(c, q) = 1$、$c \equiv 1 \pmod d$、$\chi(c) \ne 1$を満たす。$c - 1 = k d$（$k \in \mathbb{Z}$）と書けば任意の$a \in \mathbb{Z}$で

$$
\frac{c a t}{q} - \frac{a t}{q} = \frac{(c - 1)a \cdot g t_1}{d g} = a k t_1 \in \mathbb{Z}
$$

となり、$e(cat/q) = e(at/q)$が保たれる。$\gcd(c, q) = 1$より$a \mapsto c a \pmod q$は完全代表系上の全単射であるから、

$$
\begin{aligned}
G(t, \chi)
&= \sum_{a=1}^q \chi(c a)\,e\!\left(\frac{c a t}{q}\right) \\
&= \chi(c) \sum_{a=1}^q \chi(a)\,e\!\left(\frac{a t}{q}\right) \\
&= \chi(c)\,G(t, \chi)
\end{aligned}
$$

を得る。$\chi(c) - 1 \ne 0$で割って$G(t, \chi) = 0$となり、$\gcd(t, q) > 1$では$\overline{\chi(t)} = 0$ゆえ全整数$t \in \mathbb{Z}$で$G(t, \chi) = \overline{\chi(t)}\,G(\chi)$が成り立つ。

**(3)** $\ker(\widetilde{\overline{\chi}}) = \ker(\widetilde{\chi})$より、<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)から$\overline{\chi}$も導手$q$の原始指標である。

次に$S := \sum_{t=1}^q \lvert G(t, \chi)\rvert^2$を$2$通りに計算する。一方では(2)の分離公式より

$$
S = \sum_{t=1}^q \lvert\overline{\chi(t)}\rvert^2\,\lvert G(\chi)\rvert^2 = \varphi(q)\,\lvert G(\chi)\rvert^2
$$

となる。他方では和の順序を交換し、<!--ref:gauss-sums-functional-eq#lem-40-1|補題 {n}.1-->[補題 40.1](#lem-40-1)<!--/ref-->を$m = a - b$へ適用すると（$1 \le a, b \le q$では$q \mid (a - b) \iff a = b$）、

$$
\begin{aligned}
S
&= \sum_{t=1}^q \left(\sum_{a=1}^q \chi(a)\,e\!\left(\frac{at}{q}\right)\right)\left(\sum_{b=1}^q \overline{\chi(b)}\,e\!\left(-\frac{bt}{q}\right)\right) \\
&= \sum_{a=1}^q \sum_{b=1}^q \chi(a)\overline{\chi(b)} \sum_{t=1}^q e\!\left(\frac{(a - b)t}{q}\right) \\
&= q \sum_{a=1}^q \lvert\chi(a)\rvert^2 \\
&= q\,\varphi(q)
\end{aligned}
$$

を得る。$\varphi(q) \ge 1$で割れば$\lvert G(\chi)\rvert = \sqrt{q}$となり、さらに(1)から

$$
\begin{aligned}
G(\chi)\,G(\overline{\chi})
&= \chi(-1)\,G(\chi)\,\overline{G(\chi)} \\
&= \chi(-1)\,\lvert G(\chi)\rvert^2 \\
&= \chi(-1)\,q
\end{aligned}
$$

が従う（$\overline{\chi} = \chi$では$G(\chi)^2 = \chi(-1)\,q$）。$\blacksquare$

では逆に、**非原始指標ではなぜ必ず非単元周波数で分離公式が崩れるのか**を確かめよう。$\chi \bmod q$を導手$f < q$（$f \mid q,\ 1 \le f < q$、主指標$\chi_{0, q}$を含む）とし、誘導元の原始指標を$\chi^* \bmod f$とおく。非単元周波数$t := \frac{q}{f} \in \mathbb{N}$をとると$t > 1,\ t \mid q$ゆえ$\gcd(t, q) = t > 1$、したがって$\chi(t) = 0$である。

一方、<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (2)により射影$\pi_{q, f}\colon U_q \to U_f$は全射準同型ゆえ、<!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref--> (1)から$U_f$の各元の逆像の濃度はすべて$\frac{\varphi(q)}{\varphi(f)}$に等しい（$f = 1$でも$\varphi(1) = 1$で成立）。$\gcd(a, q) = 1$では$\chi(a) = \chi^*(a)$かつ$e(at/q) = e(a/f)$は$a \bmod f$のみで決まるため、繊維ごとにまとめると

$$
\begin{aligned}
G\!\left(\frac{q}{f}, \chi\right)
&= \sum_{\substack{1 \le a \le q \\ \gcd(a, q) = 1}} \chi^*(a)\,e\!\left(\frac{a}{f}\right) \\
&= \frac{\varphi(q)}{\varphi(f)}\,G(\chi^*)
\end{aligned}
$$

を得る。$\chi^* \bmod f$は原始指標なので<!--ref:gauss-sums-functional-eq#thm-40-1|定理 {n}.1-->[定理 40.1](#thm-40-1)<!--/ref--> (3)より$\lvert G(\chi^*)\rvert = \sqrt{f} \ge 1$、よって$G(q/f, \chi) \ne 0 = \overline{\chi(q/f)}\,G(\chi)$となり分離公式が崩れる。

さらに$\sum_{t=1}^q \lvert G(t, \chi)\rvert^2 = q\varphi(q)$は任意の指標で成り立つから、単元和$\varphi(q)\lvert G(\chi)\rvert^2$を引けば、非単元項$\lvert G(q/f, \chi)\rvert^2 > 0$の分だけ$\lvert G(\chi)\rvert < \sqrt{q}$となる（法$12$の例と$G(\chi_{0, q}) = \mu(q)$は<!--ex:gauss-sums-functional-eq#exr-40-1|問題 {n}.1-->[問題 40.1](../exercises/ex40.md#exr-40-1)<!--/ex-->）。

なお、図解および<!--ex:gauss-sums-functional-eq#exr-40-2|問題 {n}.2-->[問題 40.2](../exercises/ex40.md#exr-40-2)<!--/ex-->では、奇素数法$q$の最小正原始根$g$による指標番号$j \in \{0, \dots, q - 2\}$を用いて$\chi_j(g^k) = e(jk/(q - 1))$（$\chi_j(0) = 0$）と記す（法を添字にする$\chi_3, \chi_4$や次節の$\chi_p$とは添字の意味が異なる）。

<a id="fig-40-01"></a>
::: figure fig-40-01 対話型図解 40.1：ガウス和を複素平面で足す
奇素数法$q$・指標番号$j \in \{0, \dots, q - 2\}$・周波数$t \in \{0, \dots, q - 1\}$を選び、部分和折れ線$S_M = \sum_{a=1}^M \chi_j(a)e(at/q)$と最終端の全和$G_t = S_{q-1}$を複素平面上で比べよう。原始指標（$j \ne 0$）では$t \ne 0$で全和$G_t = \overline{\chi_j(t)}\,G_1$が半径$\sqrt{q}$の円周上に乗り、たとえば$q = 5, j = 2, t = 0$で$M = 2, 3, 4$を追うと、途中の$S_2 = 0$から$S_3 = -1$を経て全和$S_4 = G_0 = 0$へ戻るため途中部分和$S_M$と全和$G_t$の違いを観察できる。一方、主指標$j = 0$では非零の$t$（単元）に対して分離公式$G_t = \overline{\chi_0(t)}\,G_1$（$= -1$）は成立するものの、$t = 0$の分離公式（$G_0 = q - 1 \ne 0$）と$\lvert G_1\rvert = \sqrt{q}$の結論は成り立たない。
:::

---

<a id="sec-40-2"></a>
## §40.2 二次ガウス和と平方剰余の相互法則

::: prereq
### 整数の素体$\mathbb{F}_p$と多項式の根の個数 | <!--ref:polynomial-rings#lem-26-1|第{n}章 §{n}.2 補題 {n}.1-->[第26章 §26.2 補題 26.1](./ch26-ideals-and-polynomial-rings.md#lem-26-1)<!--/ref-->・<!--ref:polynomial-rings#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->
$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$の体構造と$d$次多項式の根は高々$d$個であること。

### 有限体$\mathbb{F}_q$の性質・二項公式と巡回乗法群 | <!--ref:finite-fields#prop-27-1|第{n}章 §{n}.1 命題 {n}.1-->[第27章 §27.1 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref-->・<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref-->・<!--ref:finite-fields#lem-27-2|§{n}.2 補題 {n}.2-->[§27.2 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref-->・<!--ref:finite-fields#thm-27-1|§{n}.3 定理 {n}.1-->[§27.3 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref-->
フェルマーの小定理、$(x + y)^p = x^p + y^p$、$\mathbb{F}_{p^r}$の存在、巡回群$\mathbb{F}_q^\times$での位数$d$の元の存在。

### 標数$p$のフロベニウス準同型 | <!--ref:frobenius-orbits#def-28-1|第{n}章 §{n}.1 定義 {n}.1-->[第28章 §28.1 定義 28.1](./ch28-frobenius-orbits.md#def-28-1)<!--/ref-->・<!--ref:frobenius-orbits#prop-28-1|命題 {n}.1-->[命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref-->
フロベニウス写像$\varphi_p(x) = x^p$の体準同型性と素体$\mathbb{F}_p$の固定。

### 有限体上の二次指標とオイラーの規準 | <!--ref:quadratic-twists-auxiliary#def-33-1|第{n}章 §{n}.1 定義 {n}.1-->[第33章 §33.1 定義 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#def-33-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#lem-33-1|補題 {n}.1-->[補題 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#lem-33-1)<!--/ref-->
オイラーの規準$a^{(p-1)/2} = \chi_2(a)\cdot 1_{\mathbb{F}_p}$、完全乗法性、$\sum_{a \in \mathbb{F}_p} \chi_2(a) = 0$。

### 原始指標のガウス和の二乗 | <!--ref:gauss-sums-functional-eq#thm-40-1|§{n}.1 定理 {n}.1-->[§40.1 定理 40.1](#thm-40-1)<!--/ref-->
実原始指標に対する$G(\chi)^2 = \chi(-1)\,q$および分離公式。
:::

<!--ref:gauss-sums-functional-eq#thm-40-1|§{n}.1 定理 {n}.1-->[§40.1 定理 40.1](#thm-40-1)<!--/ref-->の応用として、奇素数$p$の二次ガウス和から**平方剰余の相互法則**と第$1$・第$2$補充法則を導く。<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->や第VI部（<!--ch:cm-fields-inert-primes-->[第43章](./ch43-cm-fields-and-inert-primes.md)<!--/ch-->）で素数$p$の分解・不活性を判定する基盤もここにある。

奇素数$p \ge 3$では$\mathbb{Z}/p\mathbb{Z} = \mathbb{F}_p$ゆえ、<!--ref:quadratic-twists-auxiliary#def-33-1|第{n}章 定義 {n}.1-->[第33章 定義 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#def-33-1)<!--/ref-->の$\chi_2$を$\mathbb{Z}$へ引き戻してルジャンドル記号を定める。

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

および完全乗法性$\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$、和の相殺$\sum_{a=1}^{p-1}\left(\frac{a}{p}\right) = 0$が成り立つ。非平方元が$\frac{p - 1}{2} \ge 1$個あるため$\chi_p \ne \chi_{0, p}$であり、素数法ゆえ原始指標となる。

小さな奇素数の組で、$2$つのルジャンドル記号の積を確かめよう。

- **$p = 3,\ \ell = 5$（同符号の例）**
  $\bmod\,5$の非零平方は$1, 4$ゆえ$\left(\frac{3}{5}\right) = -1$、$\bmod\,3$では$5 \equiv 2$が非平方ゆえ$\left(\frac{5}{3}\right) = -1$となり、積$\left(\frac{3}{5}\right)\left(\frac{5}{3}\right) = +1$は$(-1)^{\frac{3-1}{2}\cdot\frac{5-1}{2}} = (-1)^{1 \cdot 2} = +1$と一致する。
- **$p = 3,\ \ell = 7$（符号反転の例）**
  $\bmod\,7$の非零平方は$1, 2, 4$ゆえ$\left(\frac{3}{7}\right) = -1$、$\bmod\,3$では$7 \equiv 1$が平方ゆえ$\left(\frac{7}{3}\right) = +1$となり、積$\left(\frac{3}{7}\right)\left(\frac{7}{3}\right) = -1$は$(-1)^{\frac{3-1}{2}\cdot\frac{7-1}{2}} = (-1)^{1 \cdot 3} = -1$と一致する。

複素数上では<!--ref:gauss-sums-functional-eq#thm-40-1|定理 {n}.1-->[定理 40.1](#thm-40-1)<!--/ref--> (3)から$G(\chi_p)^2 = \left(\frac{-1}{p}\right)p$となるが、複素数としての等式をそのまま法$\ell$へ移す操作は定義されない。ここでは<!--ch:finite-fields..frobenius-orbits-->[第27章](./ch27-polynomial-rings-and-finite-fields.md)〜[第28章](./ch28-frobenius-orbits.md)<!--/ch-->で確立した標数$\ell$の有限体$E$に位数$p$の元$\zeta$をとり、有限体の中で同じ計算を組み立て直す<!--mn:mn-40-3-->。

::: margin mn-40-3 | 有限体での直接構成 | 有限体の中で同じ計算を組み立て直す
<!--ch:number-fields-->[第42章](./ch42-number-fields-and-inert-primes.md)<!--/ch-->の代数的整数環と素イデアルを経由して還元を定式化する方法もありますが、標数$\ell$の有限体の中に位数$p$の元$\zeta$を直接用意すれば、すべての計算が有限体内の演算だけで完結します。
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

**証明.** **(1)** オイラーの規準で$a = -1$とおくと$\mathbb{F}_p$内で$(-1_{\mathbb{F}_p})^{(p - 1)/2} = \left(\frac{-1}{p}\right)\cdot 1_{\mathbb{F}_p}$となり、$1_{\mathbb{F}_p} \ne -1_{\mathbb{F}_p}$（$p \ge 3$）より$\left(\frac{-1}{p}\right) = (-1)^{(p - 1)/2}$を得る。

**(2)** 奇素数$p \ge 3$では$8 \mid (p^2 - 1)$である。<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (1)の$F := \mathbb{F}_{p^2}$に対し、<!--ref:finite-fields#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref--> (2)から$F^\times$（位数$p^2 - 1$）に位数$8$の元$\alpha$をとれる。

$\alpha^4 = -1_F$より$\alpha^2 + \alpha^{-2} = 0_F$なので、$\tau := \alpha + \alpha^{-1} \in F$とおくと$\tau^2 = 2\cdot 1_F \ne 0_F$（とくに$\tau \ne 0_F$）となる。$\mathbb{F}_p$上のオイラーの規準から

$$
\tau^p = (\tau^2)^{(p - 1)/2}\tau = (2\cdot 1_F)^{(p - 1)/2}\tau = \left(\frac{2}{p}\right)\tau
$$

である一方、$\operatorname{char}(F) = p$より<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (3)から$\tau^p = \alpha^p + \alpha^{-p}$となる。$\alpha^8 = 1_F,\ \alpha^4 = -1_F$ゆえ、$p \equiv 1, 7 \pmod 8$で$\tau$、$p \equiv 3, 5 \pmod 8$で$\alpha^{\pm 3} = -\alpha^{\mp 1},\ \alpha^{\pm 5} = -\alpha^{\pm 1}$より$-\tau$となるため、常に

$$
\tau^p = (-1)^{(p^2 - 1)/8}\tau
$$

が成り立つ。$\tau \ne 0_F$と$1_F \ne -1_F$より$\left(\frac{2}{p}\right) = (-1)^{(p^2 - 1)/8}$を得る。

**(3)** 相異なる奇素数$p \ne \ell$に対し、フェルマーの小定理（<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)）より$p \mid (Q - 1)$（$Q := \ell^{p - 1}$）である。有限体$E := \mathbb{F}_Q$（<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (1)）の乗法群$E^\times$には<!--ref:finite-fields#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref--> (2)より位数$p$の元$\zeta$（$\zeta^p = 1_E,\ \zeta \ne 1_E$）がとれる。

任意の$m \in \mathbb{Z}$に対し、$p \nmid m$なら$\zeta^m \ne 1_E$かつ$(1_E - \zeta^m)\sum_{t=1}^p \zeta^{mt} = \zeta^m(1_E - \zeta^{mp}) = 0_E$ゆえ、

$$
\sum_{t=1}^p \zeta^{mt}
= \begin{cases}
p\cdot 1_E & (p \mid m), \\
0_E & (p \nmid m)
\end{cases}
$$

が成り立つ。係数$\left(\frac{a}{p}\right) \in \{\pm 1\}$を素体$\mathbb{F}_\ell \subseteq E$の元$\pm 1_E$とみて、有限体版ガウス和を

$$
\begin{aligned}
\mathcal{G}_t &:= \sum_{a=1}^{p-1} \left(\frac{a}{p}\right) \zeta^{at} \in E \qquad (t \in \mathbb{Z}), \\
\mathcal{G} &:= \mathcal{G}_1
\end{aligned}
$$

と定める。$p \mid t$なら$\sum_{a=1}^{p-1}\left(\frac{a}{p}\right) = 0$から$\mathcal{G}_t = 0_E$、$p \nmid t$なら$b \equiv at \pmod p$と置換して$\mathcal{G}_t = \left(\frac{t}{p}\right)\mathcal{G}$となるため、すべての$t \in \mathbb{Z}$で$\mathcal{G}_t = \left(\frac{t}{p}\right)\mathcal{G}$が成り立つ。

次に$E$内で$\mathcal{G}^2$を直接計算する。各$a$ごとに$b \equiv ac \pmod p$で置換すると$\left(\frac{ab}{p}\right) = \left(\frac{c}{p}\right)$かつ$\zeta^{a+b} = \zeta^{a(1+c)}$ゆえ

$$
\begin{aligned}
\mathcal{G}^2
&= \sum_{a=1}^{p-1}\sum_{b=1}^{p-1} \left(\frac{ab}{p}\right)\zeta^{a + b} \\
&= \sum_{c=1}^{p-1} \left(\frac{c}{p}\right)\sum_{a=1}^{p-1} \zeta^{a(1 + c)}
\end{aligned}
$$

となる。直交関係から$a = p$の項$1_E$を引くと内側和は$c = p - 1$で$(p - 1)\cdot 1_E$、$1 \le c \le p - 2$で$-1_E$ゆえ、$\sum_{c=1}^{p-1}\left(\frac{c}{p}\right) = 0$と(1)より

$$
\begin{aligned}
\mathcal{G}^2
&= \left(\frac{p - 1}{p}\right)(p\cdot 1_E) - \left(\sum_{c=1}^{p-1}\left(\frac{c}{p}\right)\right)\cdot 1_E \\
&= (-1)^{(p - 1)/2}p\cdot 1_E
\end{aligned}
$$

を得る。$p^* := (-1)^{(p - 1)/2} p \in \mathbb{Z}$とおくと$\ell \ne p$より$p^*\cdot 1_E \ne 0_E$、よって$\mathcal{G} \ne 0_E$である。この計算は$E$内で$p - 1$で割らずに済む点が要点である<!--mn:mn-40-4-->。

::: margin mn-40-4 | 割らずに直接計算する理由 | 割らずに済む点が要点である
定理 40.1 (3)では$(p - 1)\lvert G\rvert^2 = p(p - 1)$を$p - 1$で割りましたが、標数$\ell$の有限体$E$では$\ell \mid (p - 1)$のとき$(p - 1)\cdot 1_E = 0_E$となるため$p - 1$で割れません。$b \equiv ac \pmod p$の置換による直接計算は除算を要しないため、$\ell \mid (p - 1)$を含めすべての奇素数$\ell \ne p$で成立します。
:::

最後に$\mathcal{G}^\ell \in E$を$2$通りに計算する。まず$\mathcal{G}^2 = p^*\cdot 1_E \in \mathbb{F}_\ell$へのオイラーの規準より

$$
\begin{aligned}
\mathcal{G}^\ell
&= (\mathcal{G}^2)^{(\ell - 1)/2}\mathcal{G} \\
&= (p^*\cdot 1_E)^{(\ell - 1)/2}\mathcal{G} \\
&= \left(\frac{p^*}{\ell}\right)\mathcal{G}
\end{aligned}
$$

となる。一方、$\operatorname{char}(E) = \ell$より絶対フロベニウス写像$x \mapsto x^\ell$（<!--ref:frobenius-orbits#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-frobenius-orbits.md#prop-28-1)<!--/ref--> (1)）は素体$\mathbb{F}_\ell$の元$\pm 1_E$を固定するため、

$$
\begin{aligned}
\mathcal{G}^\ell
&= \left(\sum_{a=1}^{p-1}\left(\frac{a}{p}\right)\zeta^a\right)^\ell \\
&= \sum_{a=1}^{p-1}\left(\frac{a}{p}\right)\zeta^{a\ell} \\
&= \mathcal{G}_\ell = \left(\frac{\ell}{p}\right)\mathcal{G}
\end{aligned}
$$

が成り立つ。$\mathcal{G} \ne 0_E$で割り、$\ell \ge 3$（$1_E \ne -1_E$）を用いれば整数として$\left(\frac{p^*}{\ell}\right) = \left(\frac{\ell}{p}\right)$が得られる。

$p^* = (-1)^{(p - 1)/2} p$に完全乗法性と(1)を適用すると、

$$
\begin{aligned}
\left(\frac{\ell}{p}\right)
&= \left(\frac{-1}{\ell}\right)^{(p - 1)/2}\left(\frac{p}{\ell}\right) \\
&= (-1)^{\frac{p - 1}{2}\cdot\frac{\ell - 1}{2}}\left(\frac{p}{\ell}\right)
\end{aligned}
$$

となり、両辺に$\left(\frac{p}{\ell}\right) \in \{\pm 1\}$を掛けて相互法則を得る。$\blacksquare$

相互法則そのものは和の$2$乗だけで証明できたが、$1$の$p$乗根を規約の$e(1/p) = e^{2\pi i/p}$に固定した複素ガウス和$G(\chi_p)$では、たとえば$p = 5$で平方が$5$になるとき$G(\chi_5)$は$+\sqrt{5}$と$-\sqrt{5}$のどちらかという符号の問いがなお残る。本書では一般の奇素数に対する符号決定までは証明しないが、ガウスがその証明を見出したのは1805年、刊行したのは1811年の[`[Gau1811]`](../references/bibliography.md#bib-gau1811)である。

次章（<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）や第VI部（<!--ch:cm-fields-inert-primes-->[第43章](./ch43-cm-fields-and-inert-primes.md)<!--/ch-->）で用いる系を導こう（計算練習は<!--ex:gauss-sums-functional-eq#exr-40-3|問題 {n}.3-->[問題 40.3](../exercises/ex40.md#exr-40-3)<!--/ex-->で扱う）。$d \equiv 7 \pmod 8$が素数のとき、対応する指標$\chi_{-d}$は奇素数$p$に対し$\left(\frac{-d}{p}\right)$と符号の反転なく一致する。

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

たとえば$d = 7$では$\chi_{-7}(2) = +1$であり、$\left(\frac{-7}{3}\right) = \left(\frac{3}{7}\right) = -1$、$\left(\frac{-7}{11}\right) = \left(\frac{11}{7}\right) = +1$が一致する。

::: tip ここを覚えておこう（後の章への伏線）：二次ひねり$\chi_{-d}$と不活性素数
<!--ref:gauss-sums-functional-eq#cor-40-1|系 {n}.1-->[系 40.1](#cor-40-1)<!--/ref-->の$\chi_{-d}$（$d \equiv 7 \pmod 8$）は、<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->で$\chi_{-d}(2) = +1$と$L(s, \chi_{-d})$の関数等式（<!--ref:gauss-sums-functional-eq#sec-40-4|§{n}.4-->[§40.4](#sec-40-4)<!--/ref-->・<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](#thm-40-3)<!--/ref-->）を通じたGRHの片側帰着に使われ、第VI〜VIII部（<!--ch:cm-fields-inert-primes-->[第43章](./ch43-cm-fields-and-inert-primes.md)<!--/ch-->以降）では$\mathbb{Q}(\sqrt{-d})$の不活性素数（$\chi_{-d}(p) = -1$）の判定基準となる。
:::

---

<a id="sec-40-3"></a>
## §40.3 パリティと指標付きテータ関数の反転公式

::: prereq
### シュワルツ空間とフーリエ変換の微分則 | <!--ref:improper-schwartz#thm-17-3|第{n}章 §{n}.3 定理 {n}.3-->[第17章 §17.3 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref-->
$f \in \mathcal{S}(\mathbb{R})$に対する$\widehat{f} \in \mathcal{S}(\mathbb{R})$と$(\widehat{f})'(y) = \widehat{-2\pi i x f(x)}(y)$。

### ガウス関数のフーリエ自己双対性とスケール変換 | <!--ref:fourier#thm-18-1|第{n}章 §{n}.1 定理 {n}.1-->[第18章 §18.1 定理 18.1](./ch18-fourier-transform-and-inversion.md#thm-18-1)<!--/ref-->
$g_\alpha(x) = e^{-\pi\alpha x^2}$に対する$\widehat{g_\alpha}(y) = \alpha^{-1/2}e^{-\pi y^2/\alpha}$。

### シフト付きポアソン和公式とヤコビのテータ関数 | <!--ref:poisson-theta#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref-->・<!--ref:poisson-theta#def-19-2|§{n}.3 定義 {n}.2-->[§19.3 定義 19.2](./ch19-fourier-series-poisson-and-theta.md#def-19-2)<!--/ref-->・<!--ref:poisson-theta#thm-19-3|定理 {n}.3-->[定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref-->
シフト付きポアソン和公式、ヤコビのテータ関数$\theta(t)$と反転公式$\theta(1/t) = \sqrt{t}\,\theta(t)$。

### 原始指標のガウス和 | <!--ref:gauss-sums-functional-eq#thm-40-1|§{n}.1 定理 {n}.1-->[§40.1 定理 40.1](#thm-40-1)<!--/ref-->
全整数$t$での分離公式$G(t, \chi) = \overline{\chi(t)}G(\chi)$、$\lvert G(\chi)\rvert = \sqrt{q}$、$G(\chi)G(\overline{\chi}) = \chi(-1)q$。
:::

関数等式への第$1$段階として、指標の偶奇に応じたテータ級数と反転公式を整えよう。完全乗法性から$\chi(-1)^2 = \chi(1) = 1$ゆえ$\chi(-1) \in \{+1, -1\}$であり、たとえば$\chi_5(-1) = \left(\frac{4}{5}\right) = +1$（偶指標）、$\chi_4(-1) = \chi_4(3) = -1$（奇指標）となる。

奇指標$\chi_4$で素朴に$\sum_{n \in \mathbb{Z}} \chi_4(n)e^{-\pi n^2 t/4}$を作ると$n$と$-n$の項が相殺して恒等的に$0$となるため、重み$n^1 = n$を補う。次節のメリン変換でガンマ因子の引数を$(s + \mathfrak{a})/2$へずらせば、この重み$n^{\mathfrak{a}}$は$n \ge 1$に対し$(n^2)^{-(s + \mathfrak{a})/2}$と相殺する。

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

ポアソン和公式を適用するため、ガウス核に$x^{\mathfrak{a}}$を掛けた関数のフーリエ変換を計算しよう（根数の因子$i^{-\mathfrak{a}}$がここから生じる）。

<a id="lem-40-2"></a>
> **補題 40.2（$x^{\mathfrak{a}} e^{-\pi \alpha x^2}$のフーリエ変換）**
> 任意の実数$\alpha > 0$および$\mathfrak{a} \in \{0, 1\}$に対して、関数$h_{\alpha, \mathfrak{a}}(x) := x^{\mathfrak{a}} e^{-\pi \alpha x^2}$はシュワルツ空間$\mathcal{S}(\mathbb{R})$に属し、すべての$y \in \mathbb{R}$に対してそのフーリエ変換は
>
> $$
> \widehat{h_{\alpha, \mathfrak{a}}}(y) = \frac{i^{-\mathfrak{a}}}{\alpha^{(1 + 2\mathfrak{a})/2}}\,y^{\mathfrak{a}}\,e^{-\pi y^2 / \alpha}
> $$
>
> で与えられる（$\mathfrak{a} = 0$では$\alpha^{-1/2}e^{-\pi y^2/\alpha}$、$\mathfrak{a} = 1$では$-i\alpha^{-3/2}y e^{-\pi y^2/\alpha}$）。

**証明.** $g_\alpha(x) := e^{-\pi \alpha x^2}$とおく。$g_\alpha \in \mathcal{S}(\mathbb{R})$であり、$\mathcal{S}(\mathbb{R})$は多項式の乗算で閉じているので$h_{\alpha, \mathfrak{a}} \in \mathcal{S}(\mathbb{R})$である。$\mathfrak{a} = 0$は<!--ref:fourier#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-fourier-transform-and-inversion.md#thm-18-1)<!--/ref--> (2)そのものである。

$\mathfrak{a} = 1$では<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (2)（$m = 1$）より$(\widehat{g_\alpha})'(y) = -2\pi i\,\widehat{h_{\alpha, 1}}(y)$ゆえ、

$$
\begin{aligned}
\widehat{h_{\alpha, 1}}(y)
&= -\frac{1}{2\pi i}\,(\widehat{g_\alpha})'(y) \\
&= \frac{i}{2\pi}\left(\frac{1}{\sqrt{\alpha}}\cdot\left(-\frac{2\pi y}{\alpha}\right)e^{-\pi y^2 / \alpha}\right) \\
&= \frac{i^{-1}}{\alpha^{(1 + 2)/2}}\,y^1\,e^{-\pi y^2 / \alpha}
\end{aligned}
$$

となり、両方で示された。$\blacksquare$

なお本書のフーリエ変換は指数に負符号をとるため$\mathfrak{a} = 1$の因子が$i^{-1} = -i$となる。これとポアソン和公式、<!--ref:gauss-sums-functional-eq#thm-40-1|定理 {n}.1-->[定理 40.1](#thm-40-1)<!--/ref-->から次の命題を証明しよう。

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

**(2)** $t > 0$を固定する。$n = 0$の単項（$q = 1$なら$1$、$q \ge 2$なら$0$）を除き、$\lvert n\rvert \ge 1$では$n^2 \ge \lvert n\rvert$かつ$\lvert n^{\mathfrak{a}}\rvert \le \lvert n\rvert$ゆえ

$$
\left\lvert n^{\mathfrak{a}}\,\chi(n)\,e^{-\pi n^2 t / q}\right\rvert \le \lvert n\rvert\,e^{-\pi \lvert n\rvert t / q}
$$

となる。$r := e^{-\pi t/q} \in (0, 1)$とすれば$2\sum_{n=1}^\infty n r^n < \infty$なので$\theta(t, \chi)$は絶対収束する。

絶対収束のもとで$n = mq + a$（$a \in \{1, \dots, q\},\ m \in \mathbb{Z}$）と剰余類ごとに分けると、

$$
\begin{aligned}
\theta(t, \chi)
&= \sum_{a=1}^q \chi(a) \sum_{m \in \mathbb{Z}} (mq + a)^{\mathfrak{a}}\,e^{-\pi(mq + a)^2 t/q} \\
&= q^{\mathfrak{a}} \sum_{a=1}^q \chi(a) \sum_{m \in \mathbb{Z}} h_{qt, \mathfrak{a}}\!\left(m + \frac{a}{q}\right)
\end{aligned}
$$

となる。各$a$の内側和にシフト付きポアソン和公式（<!--ref:poisson-theta#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref--> (2)）と<!--ref:gauss-sums-functional-eq#lem-40-2|補題 {n}.2-->[補題 40.2](#lem-40-2)<!--/ref-->（$\alpha = qt$）を適用すると、

$$
\begin{aligned}
\sum_{m \in \mathbb{Z}} h_{qt, \mathfrak{a}}\!\left(m + \frac{a}{q}\right)
&= \sum_{k \in \mathbb{Z}} \widehat{h_{qt, \mathfrak{a}}}(k)\,e\!\left(\frac{ak}{q}\right) \\
&= \frac{i^{-\mathfrak{a}}}{(qt)^{\mathfrak{a} + 1/2}} \sum_{k \in \mathbb{Z}} k^{\mathfrak{a}}\,e^{-\pi k^2/(qt)}\,e\!\left(\frac{ak}{q}\right)
\end{aligned}
$$

を得る（右辺も$k$について絶対収束する）。これを代入し有限和$\sum_{a=1}^q$と級数を交換して$q^{\mathfrak{a}}$を約分すると、

$$
\begin{aligned}
\theta(t, \chi)
&= \frac{i^{-\mathfrak{a}}}{\sqrt{q}\,t^{\mathfrak{a} + 1/2}} \sum_{k \in \mathbb{Z}} k^{\mathfrak{a}}\,\left(\sum_{a=1}^q \chi(a)\,e\!\left(\frac{ak}{q}\right)\right) e^{-\pi k^2 / (qt)} \\
&= \frac{i^{-\mathfrak{a}}}{\sqrt{q}\,t^{\mathfrak{a} + 1/2}} \sum_{k \in \mathbb{Z}} k^{\mathfrak{a}}\,G(k, \chi)\,e^{-\pi k^2 / (qt)}
\end{aligned}
$$

となる。$\chi$は原始指標ゆえ**全整数$k \in \mathbb{Z}$**で<!--ref:gauss-sums-functional-eq#thm-40-1|定理 {n}.1-->[定理 40.1](#thm-40-1)<!--/ref--> (2)の$G(k, \chi) = \overline{\chi(k)}\,G(\chi)$が使え、$\varepsilon(\chi) = i^{-\mathfrak{a}}G(\chi)/\sqrt{q}$をくくれば

$$
\begin{aligned}
\theta(t, \chi)
&= \frac{\varepsilon(\chi)}{t^{\mathfrak{a} + 1/2}} \sum_{k \in \mathbb{Z}} k^{\mathfrak{a}}\,\overline{\chi(k)}\,e^{-\pi k^2 / (qt)} \\
&= \frac{\varepsilon(\chi)}{t^{\mathfrak{a} + 1/2}}\,\theta\!\left(\frac{1}{t}, \overline{\chi}\right)
\end{aligned}
$$

となり、非単元項まで含めて一つのテータ級数へまとまる<!--mn:mn-40-5-->。

::: margin mn-40-5 | 非単元項の扱い | 非単元項まで含めて一つのテータ級数へまとまる
$q > 1$のとき、ポアソン和公式の双対側には$\gcd(k, q) > 1$の$k$（$k = 0$を含む）もすべて現れます。もし$\chi$が非原始なら<!--ref:gauss-sums-functional-eq#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->で見た通り$G(q/f, \chi) \ne 0$が残るため、右辺が$\theta(1/t, \overline{\chi})$単体にまとまりません。これが関数等式をまず原始指標に限って証明する理由です。
:::

**(3)** すべての$t \ge 1$と$n \ge 1$に対し

$$
n^2 t - \frac{1}{2}n^2 - \frac{1}{2}t = \frac{1}{2}(n^2 - 1)(t - 1) + \frac{1}{2}(n^2 t - 1) \ge 0
$$

ゆえ$n^2 t \ge \frac{1}{2}n^2 + \frac{1}{2}t$である。$q > 1$では$\theta(t, \chi) = 2\sum_{n=1}^\infty n^{\mathfrak{a}}\chi(n)e^{-\pi n^2 t/q}$ゆえ、$t \ge 1$で

$$
\begin{aligned}
\lvert\theta(t, \chi)\rvert
&\le 2\sum_{n=1}^\infty n\,e^{-\pi n^2 / (2q)}\,e^{-\pi t / (2q)} \\
&= C_q\,e^{-\pi t / (2q)}
\end{aligned}
$$

を得る（$C_q = 2\sum_{n=1}^\infty n e^{-\pi n^2/(2q)} < \infty$）。

$0 < t \le 1$では$1/t \ge 1$ゆえ$\overline{\chi}$への上界$\lvert\theta(1/t, \overline{\chi})\rvert \le C_q e^{-\pi/(2qt)}$を(2)と$\lvert\varepsilon(\chi)\rvert = 1$に代入して$\lvert\theta(t, \chi)\rvert \le C_q t^{-\mathfrak{a} - 1/2}e^{-\pi/(2qt)}$を得る。$q = 1$では$\theta(t) - 1 = 2\sum_{n=1}^\infty e^{-\pi n^2 t}$の各項が正であり同様に$C_1 e^{-\pi t/2}$で抑えられる。$\blacksquare$

最後に、根数の因子が$i^{+\mathfrak{a}}$ではなく$i^{-\mathfrak{a}}$である点を$\chi_4$（$q = 4, \mathfrak{a} = 1, \overline{\chi_4} = \chi_4$）の$t = 1$で確認しよう。$x \ge 1$上で$f(x) := x\,e^{-\pi x^2 / 4}$とおくと

$$
f'(x) = \left(1 - \frac{\pi x^2}{2}\right)e^{-\pi x^2 / 4}
$$

であり、$x \ge 1$では$\frac{\pi x^2}{2} \ge \frac{\pi}{2} > 1$ゆえ$f'(x) < 0$、すなわち**$f(x)$は$[1, \infty)$上で狭義単調減少**である。

絶対収束級数$\theta(1, \chi_4) = 2\sum_{n=1}^\infty n\chi_4(n)e^{-\pi n^2/4}$を交代対$(4m + 1, 4m + 3)$（$m \in \mathbb{Z}_{\ge 0}$）で束ねると、$\chi_4(4m + 1) = +1,\ \chi_4(4m + 3) = -1$より

$$
\theta(1, \chi_4) = 2\sum_{m=0}^\infty \bigl(f(4m + 1) - f(4m + 3)\bigr) > 0
$$

となる。<!--ref:gauss-sums-functional-eq#prop-40-1|命題 {n}.1-->[命題 40.1](#prop-40-1)<!--/ref--> (2)の$t = 1$より$\theta(1, \chi_4) = \varepsilon(\chi_4)\theta(1, \chi_4)$、よって$\theta(1, \chi_4) \ne 0$から$\varepsilon(\chi_4) = +1$であり、<!--ref:gauss-sums-functional-eq#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->の$G(\chi_4) = 2i$に対して$\varepsilon(\chi_4) = \frac{i^{-1}(2i)}{\sqrt{4}} = +1$が一致する。

---

<a id="sec-40-4"></a>
## §40.4 完備化$L$関数$\xi(s, \chi)$の解析接続と関数等式

::: prereq
### 正底の複素べき$a^s$の整関数性 | <!--ref:complex-powers#prop-5-3|第{n}章 §{n}.4 命題 {n}.3-->[第5章 §5.4 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref-->
$a > 0$に対する$s \mapsto a^s$の整関数性、無零点性、$\overline{a^{\overline{s}}} = a^s$。

### 一致の定理とパラメータ付き広義積分の正則性 | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-4|§{n}.3 定理 {n}.4-->[§7.3 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->
一致の定理と、コンパクト一様可積分優関数のもとでの積分の正則性。

### ガンマ関数のオイラー積分・極・共役対称性と$1/\Gamma(s)$の整関数性 | <!--ref:gamma-function#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->・<!--ref:gamma-function#thm-11-1|定理 {n}.1-->[定理 11.1](./ch11-gamma-function-and-reflection.md#thm-11-1)<!--/ref-->・<!--ref:gamma-function#thm-11-2|§{n}.2 定理 {n}.2-->[§11.2 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref-->
$\operatorname{Re}(w) > 0$の積分、$\overline{\Gamma(\overline{w})} = \Gamma(w)$、極$\mathbb{Z}_{\le 0}$・無零点性、$1/\Gamma(w)$の整関数性。

### 無限級数と広義積分の項別積分交換 | <!--ref:improper-schwartz#cor-17-1|第{n}章 §{n}.2 系 {n}.1-->[第17章 §17.2 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->
絶対積分総和有限かつ局所一様収束のもとでの積分と和の交換。

### メリン変換 | <!--ref:mellin#def-20-1|第{n}章 §{n}.1 定義 {n}.1-->[第20章 §20.1 定義 20.1](./ch20-mellin-transform-and-smoothing.md#def-20-1)<!--/ref-->
メリン変換$\int_0^\infty f(t)t^{w-1}\,dt$。

### リーマン第2証明によるテータ積分表示 | <!--ref:riemann-1859#thm-24-1|第{n}章 §{n}.2 定理 {n}.1-->[第24章 §24.2 定理 24.1](./ch24-reading-riemann-1859.md#thm-24-1)<!--/ref-->
$\theta(t) - 1$のメリン変換による$q = 1$の極分離と対称表示。

### ディリクレ$L$関数の有限因子分解と$\operatorname{Re}(s) > 0$への接続 | <!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 §{n}.1 命題 {n}.1-->[第38章 §38.1 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-38-1|§{n}.2 定理 {n}.1-->[§38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->
非原始指標の有限オイラー因子分解と$\operatorname{Re}(s) > 0$への解析接続。

### 閉半平面$\operatorname{Re}(s) \ge 1$における非主指標$L(s, \chi)$の無零点性 | <!--ex:primes-in-progressions#exr-39-2|第{n}章 問題 {n}.2-->[第39章 問題 39.2](../exercises/ex39.md#exr-39-2)<!--/ex-->
非主指標に対する$\operatorname{Re}(s) \ge 1$での$L(s, \chi) \ne 0$。

### 指標付きテータ反転公式と端の指数減衰 | <!--ref:gauss-sums-functional-eq#def-40-3|§{n}.3 定義 {n}.3-->[§40.3 定義 40.3](#def-40-3)<!--/ref-->・<!--ref:gauss-sums-functional-eq#prop-40-1|命題 {n}.1-->[命題 40.1](#prop-40-1)<!--/ref-->
$\mathfrak{a}$・$\varepsilon(\chi)$・$\theta(t, \chi)$の反転公式と指数減衰評価。
:::

<!--ref:gauss-sums-functional-eq#prop-40-1|§{n}.3 命題 {n}.1-->[§40.3 命題 40.1](#prop-40-1)<!--/ref-->をメリン変換に通し、$L(s, \chi)$の全平面接続と関数等式を完成させよう。$\operatorname{Re}(s) > 1$では$\operatorname{Re}\bigl(\frac{s + \mathfrak{a}}{2}\bigr) > \frac{1}{2} > 0$ゆえ、各$n \ge 1$に<!--ref:gamma-function#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->（$u = \frac{\pi n^2 t}{q}$）を適用すると$(n^2)^{-(s + \mathfrak{a})/2} = n^{-s - \mathfrak{a}}$より

$$
\begin{aligned}
\int_0^\infty n^{\mathfrak{a}}\,e^{-\pi n^2 t / q}\,t^{(s + \mathfrak{a})/2 - 1}\,dt
&= n^{\mathfrak{a}}\left(\frac{q}{\pi n^2}\right)^{(s + \mathfrak{a})/2}\Gamma\!\left(\frac{s + \mathfrak{a}}{2}\right) \\
&= \left(\frac{q}{\pi}\right)^{(s + \mathfrak{a})/2}\Gamma\!\left(\frac{s + \mathfrak{a}}{2}\right) n^{-s}
\end{aligned}
$$

を得る。このガンマ因子を$L(s, \chi)$に掛けたものが完備化$L$関数である。

<a id="def-40-4"></a>
> **定義 40.4（完備化ディリクレ$L$関数$\xi(s, \chi)$）**
> 正整数$q \in \mathbb{N}$とパリティ$\mathfrak{a} \in \{0, 1\}$をもつ法$q$の**原始ディリクレ指標**$\chi \bmod q$に対して、$\operatorname{Re}(s) > 1$上で**完備化ディリクレ$L$関数**（completed Dirichlet $L$-function）を
>
> $$
> \xi(s, \chi) := \left(\frac{q}{\pi}\right)^{(s + \mathfrak{a})/2} \Gamma\!\left(\frac{s + \mathfrak{a}}{2}\right) L(s, \chi)
> $$
>
> と定める（$q = 1$では$\xi(s, \chi_{0, 1}) = \pi^{-s/2}\Gamma(s/2)\zeta(s)$であり、<!--ch:functional-equation-->[第13章](./ch13-functional-equation-and-xi.md)<!--/ch-->の整関数$\xi(s)$との間に$\xi(s) = \frac{1}{2}s(s - 1)\xi(s, \chi_{0, 1})$の関係がある）。

$q > 1$では$\theta(t, \chi)$の$n = 0$の項が消えるため$\xi(s, \chi)$は整関数となり、$q = 1$では定数項$1$を引くことで$s = 0, 1$の単純極が分離される。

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

**証明.** **(1)** $q > 1$、$\sigma := \operatorname{Re}(s) > 1$とする。$\operatorname{Re}\bigl(\frac{s + \mathfrak{a}}{2}\bigr) > \frac{1}{2}$のもと、$u_n(t) := n^{\mathfrak{a}}\chi(n)e^{-\pi n^2 t/q}t^{(s + \mathfrak{a})/2 - 1}$は$(0, \infty)$上連続で

$$
\begin{aligned}
\sum_{n=1}^\infty \int_0^\infty \lvert u_n(t)\rvert\,dt
&\le \sum_{n=1}^\infty \left(\frac{q}{\pi}\right)^{(\sigma + \mathfrak{a})/2}\Gamma\!\left(\frac{\sigma + \mathfrak{a}}{2}\right) n^{-\sigma} \\
&= \left(\frac{q}{\pi}\right)^{(\sigma + \mathfrak{a})/2}\Gamma\!\left(\frac{\sigma + \mathfrak{a}}{2}\right)\zeta(\sigma) < \infty
\end{aligned}
$$

を満たし、有界閉区間$[a, b] \subset (0, \infty)$上でも$t^{(\sigma + \mathfrak{a})/2 - 1} \le \max\bigl(a^{(\sigma + \mathfrak{a})/2 - 1},\, b^{(\sigma + \mathfrak{a})/2 - 1}\bigr)$ゆえ$\sum_{n=1}^\infty \sup_{t \in [a, b]}\lvert u_n(t)\rvert < \infty$（局所一様収束）である。<!--ref:improper-schwartz#cor-17-1|第{n}章 系 {n}.1-->[第17章 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->で積分と和を交換すれば

$$
\xi(s, \chi) = \frac{1}{2}\int_0^\infty \theta(t, \chi)\,t^{(s + \mathfrak{a})/2 - 1}\,dt \qquad (\operatorname{Re}(s) > 1)
$$

となる。積分を$(0, 1]$と$[1, \infty)$に分け（<!--ref:gauss-sums-functional-eq#prop-40-1|命題 {n}.1-->[命題 40.1](#prop-40-1)<!--/ref--> (3)）、$(0, 1]$上で同命題(2)の反転公式と$u = 1/t$を用いると

$$
\begin{aligned}
\frac{1}{2}\int_0^1 \theta(t, \chi)\,t^{(s + \mathfrak{a})/2}\,\frac{dt}{t}
&= \frac{\varepsilon(\chi)}{2}\int_0^1 \theta\!\left(\frac{1}{t}, \overline{\chi}\right) t^{(s - \mathfrak{a} - 1)/2}\,\frac{dt}{t} \\
&= \frac{\varepsilon(\chi)}{2}\int_1^\infty \theta(u, \overline{\chi})\,u^{(1 - s + \mathfrak{a})/2 - 1}\,du
\end{aligned}
$$

となり、$\operatorname{Re}(s) > 1$上で対称積分表示を得る。

非空コンパクト集合$K \subset \mathbb{C}$で$R := \max_{s \in K}\max(\lvert\operatorname{Re}(s)\rvert, \lvert 1 - \operatorname{Re}(s)\rvert)$とおけば、$t \ge 1$上で<!--ref:gauss-sums-functional-eq#prop-40-1|命題 {n}.1-->[命題 40.1](#prop-40-1)<!--/ref--> (3)より

$$
\begin{aligned}
\left\lvert\theta(t, \chi)\,t^{(s + \mathfrak{a})/2 - 1}\right\rvert
&\le C_q\,t^{(R + \mathfrak{a})/2 - 1}\,e^{-\pi t / (2q)}, \\
\left\lvert\theta(t, \overline{\chi})\,t^{(1 - s + \mathfrak{a})/2 - 1}\right\rvert
&\le C_q\,t^{(R + \mathfrak{a})/2 - 1}\,e^{-\pi t / (2q)}
\end{aligned}
$$

と一様な可積分優関数で抑えられる。よって<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->から両積分は整関数であり、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）で$\xi(s, \chi)$は全平面へ接続され積分表示が全域で成立する。

<!--ref:gamma-function#thm-11-2|第{n}章 定理 {n}.2-->[第11章 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref--> (2)より$\frac{1}{\Gamma(w)}$は整関数ゆえ、

$$
L(s, \chi) = \left(\frac{q}{\pi}\right)^{-(s + \mathfrak{a})/2} \frac{1}{\Gamma\bigl((s + \mathfrak{a})/2\bigr)}\,\xi(s, \chi)
$$

も整関数へ接続される（$\operatorname{Re}(s) > 0$で<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (1)と一致）。また$(s, \chi) \mapsto (1 - s, \overline{\chi})$と$\varepsilon(\chi)\varepsilon(\overline{\chi}) = 1$（<!--ref:gauss-sums-functional-eq#prop-40-1|命題 {n}.1-->[命題 40.1](#prop-40-1)<!--/ref--> (1)）から、全$s \in \mathbb{C}$で

$$
\begin{aligned}
\varepsilon(\chi)\,\xi(1 - s, \overline{\chi})
&= \frac{\varepsilon(\chi)}{2}\int_1^\infty \theta(t, \overline{\chi})\,t^{(1 - s + \mathfrak{a})/2 - 1}\,dt \\
&\quad + \frac{1}{2}\int_1^\infty \theta(t, \chi)\,t^{(s + \mathfrak{a})/2 - 1}\,dt \\
&= \xi(s, \chi)
\end{aligned}
$$

が従う。

続いて共役対称性を示す。$\Gamma$の極$\mathbb{Z}_{\le 0}$を避けるため、まず$\operatorname{Re}(s) > 1$（$\operatorname{Re}(\overline{s}) > 1$かつ$\operatorname{Re}\bigl(\frac{s + \mathfrak{a}}{2}\bigr) > \frac{1}{2}$）で考える。<!--ref:complex-powers#prop-5-3|第{n}章 命題 {n}.3-->[第5章 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref--> (3)の$\overline{a^{\overline{w}}} = a^w$および<!--ref:gamma-function#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](./ch11-gamma-function-and-reflection.md#thm-11-1)<!--/ref--> (3)の$\overline{\Gamma(\overline{w})} = \Gamma(w)$より、項別共役から$\operatorname{Re}(s) > 1$上で

$$
\begin{aligned}
\overline{L(\overline{s}, \chi)} &= \sum_{n=1}^\infty \overline{\chi(n)}\,n^{-s} = L(s, \overline{\chi}), \\
\overline{\xi(\overline{s}, \chi)} &= \xi(s, \overline{\chi})
\end{aligned}
$$

が成り立つ。

任意の整関数$f$に対して$f^\#(s) := \overline{f(\overline{s})}$は、$h \to 0$で

$$
\frac{f^\#(s + h) - f^\#(s)}{h}
= \overline{\left(\frac{f(\overline{s} + \overline{h}) - f(\overline{s})}{\overline{h}}\right)}
\longrightarrow \overline{f'(\overline{s})}
$$

ゆえ整関数である。よって一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）により両等式は全平面$\mathbb{C}$へ延長される。

**(2)** $q = 1$（$\chi_{0, 1} \equiv 1$）では$\mathfrak{a} = 0,\ G(\chi_{0, 1}) = 1,\ \varepsilon(\chi_{0, 1}) = 1,\ \theta(t, \chi_{0, 1}) = \theta(t)$ゆえ$\xi(s, \chi_{0, 1}) = \pi^{-s/2}\Gamma(s/2)\zeta(s)$となる。これは<!--ref:riemann-1859#thm-24-1|第{n}章 定理 {n}.1-->[第24章 定理 24.1](./ch24-reading-riemann-1859.md#thm-24-1)<!--/ref--> (1), (2)で調べた関数そのものであり、同定理から主張の積分表示・$s = 0, 1$の単純極（留数$-1, +1$）・$\mathbb{C} \setminus \{0, 1\}$上の正則接続および$\xi(s, \chi_{0, 1}) = \xi(1 - s, \chi_{0, 1})$が直ちに従う。$\blacksquare$

次に、**非原始指標**$\chi \bmod q$（導手$f < q$、誘導元$\chi^* \bmod f$）を扱う。<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](#thm-40-3)<!--/ref-->は直接使えないが、$\operatorname{Re}(s) > 1$では<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref--> (2)より

$$
L(s, \chi) = L(s, \chi^*) \prod_{\substack{p \in \mathcal{P} \\ p \mid q,\ p \nmid f}} \bigl(1 - \chi^*(p)p^{-s}\bigr)
$$

が成り立つ。有限積は整関数であり、零点があれば$p \nmid f$より$\lvert\chi^*(p)p^{-s}\rvert = p^{-\operatorname{Re}(s)} = 1$から虚軸$\operatorname{Re}(s) = 0$上にある（導手$4$を法$8$へ誘導した場合は空積$= 1$）。一致の定理より、$f > 1$なら$L(s, \chi)$は整関数、$f = 1$（$\chi_{0, q}$）なら$L(s, \chi_{0, q}) = \zeta(s)\prod_{p \mid q}(1 - p^{-s})$は$\mathbb{C} \setminus \{1\}$で正則（$s = 1$に留数$\frac{\varphi(q)}{q}$の単純極）となる。

最後に$q > 1$の原始指標$\chi$の零点配置を見る。<!--ex:primes-in-progressions#exr-39-2|第{n}章 問題 {n}.2-->[第39章 問題 39.2](../exercises/ex39.md#exr-39-2)<!--/ex-->の$\operatorname{Re}(s) \ge 1$での$L(s, \overline{\chi}) \ne 0$と$\Gamma$の無零点性、および<!--ref:gauss-sums-functional-eq#thm-40-3|定理 {n}.3-->[定理 40.3](#thm-40-3)<!--/ref--> (1)の関数等式から$\operatorname{Re}(s) \le 0$でも$\xi(s, \chi) \ne 0$となる。よって$\operatorname{Re}(s) \le 0$での$L(s, \chi)$の零点は$s = -2m - \mathfrak{a}$（$m \in \mathbb{Z}_{\ge 0}$）に限られ、非自明零点は臨界帯$0 < \operatorname{Re}(s) < 1$に収まる（自明零点の重複度$1$と$L(0, \chi_4) = \frac{1}{2}$は<!--ex:gauss-sums-functional-eq#exr-40-4|問題 {n}.4-->[問題 40.4](../exercises/ex40.md#exr-40-4)<!--/ex-->、一般の分類とGRHの定式化は<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）。

::: tip ここを覚えておこう（後の章への伏線）：一般化リーマン予想（GRH）とテータリフトへの道
- **次章（<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）の予告**
  ディリクレ$L$関数の**一般化リーマン予想（GRH）**（全非自明零点が$\operatorname{Re}(s) = \frac{1}{2}$上にあること）を定式化し、<!--ref:gauss-sums-functional-eq#cor-40-1|系 {n}.1-->[系 40.1](#cor-40-1)<!--/ref-->の$(1 - \chi_{-d}(n))$と$n \equiv 1 \pmod q$による実重み残差の片側上界へ帰着させます。
- **第VII〜VIII部への接続**
  <!--ref:gauss-sums-functional-eq#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->の指標付きテータ反転を導いたポアソン和公式は、第VII部（<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->）で多変数へ拡張され、格子テータ級数の反転を導きます。この反転が第VIII部（<!--ch:seesaw-theta-chains..main-inequality-->[第52章](./ch52-theta-lifts-and-seesaw-duality.md)〜[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->）の連鎖テータリフトを支えます。
:::

---

<a id="sec-40-5"></a>
## §40.5 演習問題

---

<a id="col-40-01"></a>
::: info 章末余白コラム：二次ガウス和の符号決定の初期史
#### 1. 平方から符号を決める難しさ
<!--ref:gauss-sums-functional-eq#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->・<!--ref:gauss-sums-functional-eq#sec-40-2|§{n}.2-->[§40.2](#sec-40-2)<!--/ref-->で示した通り、奇素数$p \ge 3$の二次指標$\chi_p$は直交関係から$G(\chi_p)^2 = (-1)^{(p - 1)/2} p$が定まり、符号を決めずに相互法則へ到達できる。しかし$G(\chi_p)$自身は$p \equiv 1 \pmod 4$で$\pm\sqrt{p}$、$p \equiv 3 \pmod 4$で$\pm i\sqrt{p}$の$2$通りがあり、$2$乗の等式だけでは符号（根数$\varepsilon(\chi_p) = \pm 1$）を決めることができない。

$e(1/p) = \cos\frac{2\pi}{p} + i\sin\frac{2\pi}{p}$は$X^{p - 1} + \cdots + X + 1 = 0$の代数的には対等な根の$1$つだが、偏角$\frac{2\pi}{p}$を固定して初めて符号が決まる（$q = 5$の例は<!--ex:gauss-sums-functional-eq#exr-40-2|問題 {n}.2-->[問題 40.2](../exercises/ex40.md#exr-40-2)<!--/ex-->）。この根の選び方のもとで、どの奇素数でも$\varepsilon(\chi_p) = +1$となることを示すのが符号決定の問題である。

#### 2. 1801年から1811年に至る符号決定の年次
一次論文[`[Gau1811]`](../references/bibliography.md#bib-gau1811)および併記された**サミュエル・ジェームズ・パターソン**（Samuel James Patterson）の解説 *Gauß Sums*（Oberwolfach Report No. 26/2001, p. 8）では、次の段階が区別されている。
1. **1801年（予想の提示）**
   主著『算術研究』（*Disquisitiones Arithmeticae*）第356条の時点では予想にとどまっていた。
2. **1805年8月30日（証明の発見）**
   ガウスが符号決定の証明を発見した。
3. **1808年（提出）および1811年（刊行）**
   ゲッティンゲンで提出され、[`[Gau1811]`](../references/bibliography.md#bib-gau1811)として刊行された。
:::
