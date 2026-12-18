# 第<!--chnum:gauss-sums-functional-eq-->48<!--/chnum-->章 ガウス和と平方剰余の相互法則——二次指標$\chi_{-d}$の構成

第VIII部の後半（<!--ch:dirichlet-characters..primes-in-progressions-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）では、ディリクレ$L$関数$L(s, \chi)$を$\operatorname{Re}(s) > 0$（主指標では単純極$s = 1$を除く）へ解析接続して境界$\operatorname{Re}(s) = 1$上の非消滅を示し、ディリクレの算術級数定理とディリクレ密度を確立した。しかし実軸$s \to 1+$の解析だけでは、臨界帯$0 < \operatorname{Re}(s) < 1$内の零点がどこに位置するかを縛ることができない。第VIII部の前半（<!--ch:landau-positivity..smoothed-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）で見た通り、素数冪和の残差の片側上界から作る非負な差のメリン変換は、ランダウの正値性定理により有限な収束軸をもてばその上の実点が特異点となるため、実軸での正則性と組み合わせて右半平面の零点を排除できた。そこで本第IX部（<!--ch:gauss-sums-functional-eq..quadratic-twist-reduction-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）では、関数等式によって臨界線$\operatorname{Re}(s) = \frac{1}{2}$を挟む対称性を築き、ディリクレ$L$関数の一般化リーマン予想（GRH）を実数値残差の片側評価へと移し替える。

<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->で見たリーマンの第2証明では、<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式からテータ反転公式を導き、$\xi(s) = \xi(1 - s)$を得た。同じ筋道を法$q$の指標$\chi$に適用して和を剰余類$n = mq + a$（$1 \le a \le q$）に分けると、シフト$a/q$によるポアソン和公式から加法指数因子$e(ak/q) := e^{2\pi i a k/q}$が現れ、乗法的な指標値$\chi(a)$と絡み合った有限和——**ガウス和**$G(k, \chi) = \sum_{a=1}^q \chi(a)e(ak/q)$——が双対側の係数に現れる。

双対側の和を再び$L$関数のテータ級数へまとめるには、**すべての整数$k \in \mathbb{Z}$に対して$G(k, \chi) = \overline{\chi(k)}\,G(\chi)$と分離し、さらに大きさが$\lvert G(\chi)\rvert = \sqrt{q}$となること**が不可欠になる。それはどの指標で成り立ち、どの指標で崩れるのか——これが本章の問いである。まず<!--ref:gauss-sums-functional-eq#sec-48-1|§{n}.1-->[§48.1](#sec-48-1)<!--/ref-->で単元では置換だけで済むのに非単元$k$の消滅に**原始性**が要る理由を見極めて分離公式と$\lvert G(\chi)\rvert = \sqrt{q}$を証明する。続く<!--ref:gauss-sums-functional-eq#sec-48-2|§{n}.2-->[§48.2](#sec-48-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#sec-48-3|§{n}.3-->[§48.3](#sec-48-3)<!--/ref-->では、二次ガウス和自体の平方と有限体版ガウス和から奇素数の平方剰余の相互法則を導き、GRHの片側帰着で素数を篩う二次指標$\chi_{-d}$（$d \equiv 7 \pmod 8$）の構成へ繋ぐ。そのうえで次章（<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->）で指標付きテータ反転と完備化$L$関数の関数等式を完成させる。

---

<a id="sec-48-1"></a>
## §48.1 ガウス和の分離公式と絶対値$\lvert G(\chi)\rvert = \sqrt{q}$

::: prereq
### ベズーの等式と互いに素 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->
互いに素な整数$t, q$での逆元の存在と$a \mapsto ta \pmod q$の全単射性。

### 複素指数関数と$1$の冪根 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
$e(x) = e^{2\pi i x}$が加法を乗法に移す性質$e(x + y) = e(x)e(y)$と、実数$x \in \mathbb{R}$での共役$\overline{e(x)} = e(-x)$。

### ラグランジュの定理・ディリクレ指標と第1直交関係 | <!--ref:dirichlet-characters#lem-44-1|第{n}章 §{n}.1 補題 {n}.1-->[第44章 §44.1 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->・<!--ref:dirichlet-characters#def-44-2|§{n}.2 定義 {n}.2-->[§44.2 定義 44.2](./ch44-dirichlet-characters-and-l-functions.md#def-44-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-1|定理 {n}.1-->[定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->
剰余類分割の位数公式、ディリクレ指標の周期性・完全乗法性・第1直交関係。

### 単元群射影の全射性と導手・原始指標 | <!--ref:dirichlet-characters#lem-44-2|第{n}章 §{n}.3 補題 {n}.2-->[第44章 §44.3 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->・<!--ref:dirichlet-characters#def-44-3|定義 {n}.3-->[定義 44.3](./ch44-dirichlet-characters-and-l-functions.md#def-44-3)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-2|定理 {n}.2-->[定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->
単元群射影$\pi_{q, d}\colon U_q \to U_d$の全射性と導手$f$による誘導の同値条件。
:::

法$q$の指標$\chi$は乗法を、複素指数$e(at/q) = e^{2\pi i a t/q}$は加法を保つ。**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）に起源をもつ次の有限和は、有限群上のフーリエ変換である。

<a id="def-48-1"></a>
> **定義 48.1（ガウス和$G(t, \chi)$と$G(\chi)$）**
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

   となり、$\lvert G(1, \chi^{(3)})\rvert = \sqrt{3} \ne \sqrt{6}$である。ところが同じ$\chi^{(3)}$でも、**単元**$t = 5$（$\gcd(5, 6) = 1$）では$\chi^{(3)}(5) = -1$かつ$a \mapsto 5a \pmod 6$が$1$と$5$を入れ替える置換になるため、

   $$
   G(5, \chi^{(3)}) = e\!\left(\frac{5}{6}\right) - e\!\left(\frac{1}{6}\right) = -i\sqrt{3} = \overline{\chi^{(3)}(5)}\,G(1, \chi^{(3)})
   $$

   と分離公式が成り立つ。崩れるのは$\gcd(t, 6) > 1$の**非単元**$t = 2$（$\overline{\chi^{(3)}(2)} = 0$なのに$G(2, \chi^{(3)}) = i\sqrt{3} \ne 0$）であり、主指標$\chi_{0, q}$でも$q > 1$の非単元$t = 0$で$G(0, \chi_{0, q}) = \varphi(q) \ne 0$と崩れる。

この対比が示す仕組みは一般の法$q$でも同じである。$\gcd(t, q) = 1$の単元$t$では、$\chi$が原始的であろうとなかろうと$a \mapsto ta \pmod q$が完全代表系の上の全単射置換となるため、和の順序を入れ替えるだけで$G(t, \chi) = \overline{\chi(t)}\,G(\chi)$が自動的に成り立つ。これに対し$\gcd(t, q) > 1$の非単元$t$では$a \mapsto ta \pmod q$が全単射にならず、しかも右辺では$\chi(t) = 0$となるため、全整数$t \in \mathbb{Z}$で分離公式が成立するかどうかは「すべての非単元$t$で和$G(t, \chi)$が$0$に打ち消し合うか」——すなわち$\chi$の**原始性**——が分ける境界であることが読み取れる<!--mn:mn-48-1-->。まず絶対値計算の土台となる加法指数の直交関係を用意しよう。

::: margin mn-48-1 | 原始性が効く場所 | 境界であることが読み取れる
$\gcd(t, q) = 1$のときは、非原始指標であっても$a \mapsto at \pmod q$の置換だけで$G(t, \chi) = \overline{\chi(t)}G(\chi)$が成り立ちます。原始性が本質的に必要になるのは、$\gcd(t, q) > 1$の非単元$t$で和が$0$へ潰れる箇所だけです。
:::

<a id="lem-48-1"></a>
> **補題 48.1（加法指数和の直交関係）**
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

**証明.** $\zeta := e(m/q)$とおくと、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (3)より$\zeta^q = e(m) = 1$であり、$\zeta = 1 \iff q \mid m$である。$q \mid m$なら各項が$1$ゆえ和は$q$である。$q \nmid m$なら$\zeta \ne 1$であり、等比数列の和公式より

$$
(1 - \zeta)\sum_{t=1}^q \zeta^t = \zeta(1 - \zeta^q) = 0
$$

となるから、$1 - \zeta \ne 0$で割って$\sum_{t=1}^q \zeta^t = 0$を得る。$\blacksquare$

<a id="thm-48-1"></a>
> **定理 48.1（ガウス和の分離公式・絶対値$\lvert G(\chi)\rvert = \sqrt{q}$と共役関係）**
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

**証明.** **(1)** $\gcd(t, q) = 1$ゆえ<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->より$t t' \equiv 1 \pmod q$なる$t' \in \mathbb{Z}$がとれる。$a \equiv b t' \pmod q$は完全代表系上の全単射ゆえ、周期性と完全乗法性より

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

$d := \frac{q}{g}$、$t_1 := \frac{t}{g} \in \mathbb{Z}$とおくと$d \mid q,\ 1 \le d < q$である。<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (2)より射影$\pi_{q, d}\colon U_q \to U_d$は全射準同型であり、もし$\ker(\pi_{q, d}) \subseteq \ker(\widetilde{\chi})$なら<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)より導手$f$が$f \mid d$（$f \le d < q$）となり$f = q$に反する（$d = 1$でも$\ker(\pi_{q, 1}) = U_q \subseteq \ker(\widetilde{\chi})$は$\chi = \chi_{0, q}$を意味し原始性に反する<!--mn:mn-48-2-->）。

::: margin mn-48-2 | 零周波数での別見解 | 原始性に反する
$t \equiv 0 \pmod q$（$d = 1$）では$e(at/q) = 1$ゆえ$G(t, \chi) = \sum_{a=1}^q \chi(a)$そのものです。法$q \ge 2$の原始指標は主指標でないため、<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (2)の第1直交関係から直ちに$G(0, \chi) = 0$が従います。本文の証明はこの$d = 1$も一般の約数$d < q$として一括で処理しています。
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

**(3)** $\ker(\widetilde{\overline{\chi}}) = \ker(\widetilde{\chi})$より、<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)から$\overline{\chi}$も導手$q$の原始指標である。

次に$S := \sum_{t=1}^q \lvert G(t, \chi)\rvert^2$を$2$通りに計算する。一方では(2)の分離公式より

$$
S = \sum_{t=1}^q \lvert\overline{\chi(t)}\rvert^2\,\lvert G(\chi)\rvert^2 = \varphi(q)\,\lvert G(\chi)\rvert^2
$$

となる。他方では和の順序を交換し、<!--ref:gauss-sums-functional-eq#lem-48-1|補題 {n}.1-->[補題 48.1](#lem-48-1)<!--/ref-->を$m = a - b$へ適用すると（$1 \le a, b \le q$では$q \mid (a - b) \iff a = b$）、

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

一方、<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (2)により射影$\pi_{q, f}\colon U_q \to U_f$は全射準同型ゆえ、任意の$v \in U_f$に対し$\pi_{q, f}(u_0) = v$なる$u_0 \in U_q$をとれば$\pi_{q, f}(u) = v \iff u_0^{-1}u \in \ker(\pi_{q, f})$から逆像$\pi_{q, f}^{-1}(\{v\}) = u_0\ker(\pi_{q, f})$は核の剰余類となる。<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref--> (1)よりこれら$\lvert U_f\rvert = \varphi(f)$個の互いに素な逆像はすべて同じ濃度$\lvert\ker(\pi_{q, f})\rvert$をもち全体で$U_q$（位数$\varphi(q)$）をなすから、各逆像の濃度は$\frac{\varphi(q)}{\varphi(f)}$に等しい（$f = 1$でも$\varphi(1) = 1$で成立）。$\gcd(a, q) = 1$では$\chi(a) = \chi^*(a)$かつ$e(at/q) = e(a/f)$は$a \bmod f$のみで決まるため、繊維ごとにまとめると

$$
\begin{aligned}
G\!\left(\frac{q}{f}, \chi\right)
&= \sum_{\substack{1 \le a \le q \\ \gcd(a, q) = 1}} \chi^*(a)\,e\!\left(\frac{a}{f}\right) \\
&= \frac{\varphi(q)}{\varphi(f)}\,G(\chi^*)
\end{aligned}
$$

を得る。$\chi^* \bmod f$は原始指標なので<!--ref:gauss-sums-functional-eq#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref--> (3)より$\lvert G(\chi^*)\rvert = \sqrt{f} \ge 1$、よって$G(q/f, \chi) \ne 0 = \overline{\chi(q/f)}\,G(\chi)$となり分離公式が崩れる。

さらに$\sum_{t=1}^q \lvert G(t, \chi)\rvert^2 = q\varphi(q)$は任意の指標で成り立つから、単元和$\varphi(q)\lvert G(\chi)\rvert^2$を引けば、非単元項$\lvert G(q/f, \chi)\rvert^2 > 0$の分だけ$\lvert G(\chi)\rvert < \sqrt{q}$となる（法$12$の例と$G(\chi_{0, q}) = \mu(q)$は<!--ex:gauss-sums-functional-eq#exr-48-1|問題 {n}.1-->[問題 48.1](../exercises/ex48.md#exr-48-1)<!--/ex-->）。

なお、図解および<!--ex:twisted-theta-functional-eq#exr-49-1|第{n}章 問題 {n}.1-->[第49章 問題 49.1](../exercises/ex49.md#exr-49-1)<!--/ex-->では、奇素数法$q$の最小正原始根$g$による指標番号$j \in \{0, \dots, q - 2\}$を用いて$\chi_j(g^k) = e(jk/(q - 1))$（$\chi_j(0) = 0$）と記す（法を添字にする$\chi_3, \chi_4$や次節の$\chi_p$とは添字の意味が異なる）。

<a id="fig-48-01"></a>
::: figure fig-48-01 対話型図解 48.1：ガウス和を複素平面で足す
奇素数法$q$・指標番号$j \in \{0, \dots, q - 2\}$・周波数$t \in \{0, \dots, q - 1\}$を選び、部分和折れ線$S_M = \sum_{a=1}^M \chi_j(a)e(at/q)$と最終端の全和$G_t = S_{q-1}$を複素平面上で比べよう。原始指標（$j \ne 0$）では$t \ne 0$で全和$G_t = \overline{\chi_j(t)}\,G_1$が半径$\sqrt{q}$の円周上に乗り、たとえば$q = 5, j = 2, t = 0$で$M = 2, 3, 4$を追うと、途中の$S_2 = 0$から$S_3 = -1$を経て全和$S_4 = G_0 = 0$へ戻るため途中部分和$S_M$と全和$G_t$の違いを観察できる。一方、主指標$j = 0$では非零の$t$（単元）に対して分離公式$G_t = \overline{\chi_0(t)}\,G_1$（$= -1$）は成立するものの、$t = 0$の分離公式（$G_0 = q - 1 \ne 0$）と$\lvert G_1\rvert = \sqrt{q}$の結論は成り立たない。
:::

---

<a id="sec-48-2"></a>
## §48.2 二次ガウス和と平方剰余の相互法則

::: prereq
### 整数の素体$\mathbb{F}_p$と多項式の根の個数 | <!--ref:polynomial-rings#lem-32-1|第{n}章 §{n}.2 補題 {n}.1-->[第32章 §32.2 補題 32.1](./ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->
$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$の体構造と$d$次多項式の根は高々$d$個であること。

### 有限体$\mathbb{F}_q$の性質・二項公式と巡回乗法群 | <!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-1|補題 {n}.1-->[補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-2|§{n}.2 補題 {n}.2-->[§33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->・<!--ref:finite-fields#thm-33-1|§{n}.3 定理 {n}.1-->[§33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
フェルマーの小定理、$(x + y)^p = x^p + y^p$、$\mathbb{F}_{p^r}$の存在、巡回群$\mathbb{F}_q^\times$での位数$d$の元の存在。

### 標数$p$のフロベニウス準同型 | <!--ref:frobenius-orbits#def-34-1|第{n}章 §{n}.1 定義 {n}.1-->[第34章 §34.1 定義 34.1](./ch34-frobenius-orbits.md#def-34-1)<!--/ref-->・<!--ref:frobenius-orbits#prop-34-1|命題 {n}.1-->[命題 34.1](./ch34-frobenius-orbits.md#prop-34-1)<!--/ref-->
フロベニウス写像$\varphi_p(x) = x^p$の体準同型性と素体$\mathbb{F}_p$の固定。

### 有限体上の二次指標とオイラーの規準 | <!--ref:quadratic-twists-auxiliary#def-40-1|第{n}章 §{n}.1 定義 {n}.1-->[第40章 §40.1 定義 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#def-40-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref-->
オイラーの規準$a^{(p-1)/2} = \chi_2(a)\cdot 1_{\mathbb{F}_p}$、完全乗法性、$\sum_{a \in \mathbb{F}_p} \chi_2(a) = 0$。

### 原始指標のガウス和の二乗 | <!--ref:gauss-sums-functional-eq#thm-48-1|§{n}.1 定理 {n}.1-->[§48.1 定理 48.1](#thm-48-1)<!--/ref-->
実原始指標に対する$G(\chi)^2 = \chi(-1)\,q$および分離公式。
:::

<!--ref:gauss-sums-functional-eq#thm-48-1|§{n}.1 定理 {n}.1-->[§48.1 定理 48.1](#thm-48-1)<!--/ref-->の応用として、奇素数$p$の二次ガウス和から**平方剰余の相互法則**と第$1$・第$2$補充法則を導く。<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->や第X部の<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->で素数$p$の分解・不活性を判定する基盤もここにある。

奇素数$p \ge 3$では$\mathbb{Z}/p\mathbb{Z} = \mathbb{F}_p$ゆえ、<!--ref:quadratic-twists-auxiliary#def-40-1|第{n}章 定義 {n}.1-->[第40章 定義 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#def-40-1)<!--/ref-->の$\chi_2$を$\mathbb{Z}$へ引き戻してルジャンドル記号を定める。

<a id="def-48-2"></a>
> **定義 48.2（ルジャンドル記号と奇素数法の二次ディリクレ指標）**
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
> で定義する。このとき$\chi_p(a) := \left(\frac{a}{p}\right)$は法$p$の実原始ディリクレ指標（導手$p$）を定める（添字$p$は奇素数の法を表し、図 48.1の指標番号添字$\chi_j$とは区別する）。

<!--ref:quadratic-twists-auxiliary#lem-40-1|第{n}章 補題 {n}.1-->[第40章 補題 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref-->より、すべての$a \in \mathbb{Z}$で**オイラーの規準**

$$
a^{(p - 1)/2} \equiv \left(\frac{a}{p}\right) \pmod p
$$

および完全乗法性$\left(\frac{ab}{p}\right) = \left(\frac{a}{p}\right)\left(\frac{b}{p}\right)$、和の相殺$\sum_{a=1}^{p-1}\left(\frac{a}{p}\right) = 0$が成り立つ。非平方元が$\frac{p - 1}{2} \ge 1$個あるため$\chi_p \ne \chi_{0, p}$であり、素数法ゆえ原始指標となる。

小さな奇素数の組で、$2$つのルジャンドル記号の積を確かめよう。

- **$p = 3,\ \ell = 5$（同符号の例）**
  $\bmod\,5$の非零平方は$1, 4$ゆえ$\left(\frac{3}{5}\right) = -1$、$\bmod\,3$では$5 \equiv 2$が非平方ゆえ$\left(\frac{5}{3}\right) = -1$となり、積$\left(\frac{3}{5}\right)\left(\frac{5}{3}\right) = +1$は$(-1)^{\frac{3-1}{2}\cdot\frac{5-1}{2}} = (-1)^{1 \cdot 2} = +1$と一致する。
- **$p = 3,\ \ell = 7$（符号反転の例）**
  $\bmod\,7$の非零平方は$1, 2, 4$ゆえ$\left(\frac{3}{7}\right) = -1$、$\bmod\,3$では$7 \equiv 1$が平方ゆえ$\left(\frac{7}{3}\right) = +1$となり、積$\left(\frac{3}{7}\right)\left(\frac{7}{3}\right) = -1$は$(-1)^{\frac{3-1}{2}\cdot\frac{7-1}{2}} = (-1)^{1 \cdot 3} = -1$と一致する。

複素数上では<!--ref:gauss-sums-functional-eq#thm-48-1|定理 {n}.1-->[定理 48.1](#thm-48-1)<!--/ref--> (3)から$G(\chi_p)^2 = \left(\frac{-1}{p}\right)p$となるが、複素数としての等式をそのまま法$\ell$へ移す操作は定義されない。ここでは<!--ch:finite-fields..frobenius-orbits-->[第33章](./ch33-polynomial-rings-and-finite-fields.md)〜[第34章](./ch34-frobenius-orbits.md)<!--/ch-->で確立した標数$\ell$の有限体$E$に位数$p$の元$\zeta$をとり、有限体の中で同じ計算を組み立て直す<!--mn:mn-48-3-->。

::: margin mn-48-3 | 有限体での直接構成 | 有限体の中で同じ計算を組み立て直す
<!--ch:number-fields..prime-ideal-factorization-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第53章](./ch53-ideals-and-prime-ideal-factorization.md)<!--/ch-->の代数的整数環と素イデアルを経由して還元を定式化する方法もありますが、標数$\ell$の有限体の中に位数$p$の元$\zeta$を直接用意すれば、すべての計算が有限体内の演算だけで完結します。
:::

<a id="thm-48-2"></a>
> **定理 48.2（奇素数の平方剰余の補充法則と相互法則）**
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

**(2)** 奇素数$p \ge 3$では$8 \mid (p^2 - 1)$である。<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (1)の$F := \mathbb{F}_{p^2}$に対し、<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (2)から$F^\times$（位数$p^2 - 1$）に位数$8$の元$\alpha$をとれる。

位数$8$より$\alpha^4 \ne 1_F$かつ$(\alpha^4)^2 = \alpha^8 = 1_F$ゆえ$(\alpha^4 - 1_F)(\alpha^4 + 1_F) = 0_F$から$\alpha^4 = -1_F$となり、$\alpha^2 + \alpha^{-2} = 0_F$なので、$\tau := \alpha + \alpha^{-1} \in F$とおくと$\tau^2 = 2\cdot 1_F \ne 0_F$（とくに$\tau \ne 0_F$）となる。$\mathbb{F}_p$上のオイラーの規準から

$$
\tau^p = (\tau^2)^{(p - 1)/2}\tau = (2\cdot 1_F)^{(p - 1)/2}\tau = \left(\frac{2}{p}\right)\tau
$$

である一方、$\operatorname{char}(F) = p$より<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)から$\tau^p = \alpha^p + \alpha^{-p}$となる。$\alpha^8 = 1_F,\ \alpha^4 = -1_F$ゆえ、$p \equiv 1, 7 \pmod 8$で$\tau$、$p \equiv 3, 5 \pmod 8$で$\alpha^{\pm 3} = -\alpha^{\mp 1},\ \alpha^{\pm 5} = -\alpha^{\pm 1}$より$-\tau$となる。ここで$k \in \mathbb{Z}$を用いて$p = 8k \pm 1$なら$\frac{p^2 - 1}{8} = 8k^2 \pm 2k$は偶数、$p = 8k \pm 3$なら$\frac{p^2 - 1}{8} = 8k^2 \pm 6k + 1$は奇数であるから、常に

$$
\tau^p = (-1)^{(p^2 - 1)/8}\tau
$$

が成り立つ。$\tau \ne 0_F$と$1_F \ne -1_F$より$\left(\frac{2}{p}\right) = (-1)^{(p^2 - 1)/8}$を得る。

**(3)** 相異なる奇素数$p \ne \ell$に対し、フェルマーの小定理（<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)）より$p \mid (Q - 1)$（$Q := \ell^{p - 1}$）である。有限体$E := \mathbb{F}_Q$（<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref--> (1)）の乗法群$E^\times$には<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (2)より位数$p$の元$\zeta$（$\zeta^p = 1_E,\ \zeta \ne 1_E$）がとれる。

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

を得る。$p^* := (-1)^{(p - 1)/2} p \in \mathbb{Z}$とおくと$\ell \ne p$より$p^*\cdot 1_E \ne 0_E$、よって$\mathcal{G} \ne 0_E$である。この計算は$E$内で$p - 1$で割らずに済む点が要点である<!--mn:mn-48-4-->。

::: margin mn-48-4 | 割らずに直接計算する理由 | 割らずに済む点が要点である
定理 48.1 (3)では$(p - 1)\lvert G\rvert^2 = p(p - 1)$を$p - 1$で割りましたが、標数$\ell$の有限体$E$では$\ell \mid (p - 1)$のとき$(p - 1)\cdot 1_E = 0_E$となるため$p - 1$で割れません。$b \equiv ac \pmod p$の置換による直接計算は除算を要しないため、$\ell \mid (p - 1)$を含めすべての奇素数$\ell \ne p$で成立します。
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

となる。一方、$\operatorname{char}(E) = \ell$より絶対フロベニウス写像$x \mapsto x^\ell$（<!--ref:frobenius-orbits#prop-34-1|第{n}章 命題 {n}.1-->[第34章 命題 34.1](./ch34-frobenius-orbits.md#prop-34-1)<!--/ref--> (1)）は素体$\mathbb{F}_\ell$の元$\pm 1_E$を固定するため、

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

---

<a id="sec-48-3"></a>
## §48.3 素数$d \equiv 7 \pmod 8$に対する実奇指標$\chi_{-d}$と二次ひねり

::: prereq
### ルジャンドル記号と奇素数法の二次ディリクレ指標 | <!--ref:gauss-sums-functional-eq#def-48-2|§{n}.2 定義 {n}.2-->[§48.2 定義 48.2](#def-48-2)<!--/ref-->
奇素数$d \ge 3$に対するルジャンドル記号$\left(\frac{n}{d}\right)$の完全乗法性と、$\chi_d(n) = \left(\frac{n}{d}\right)$が法$d$の原始実ディリクレ指標を定めること。

### 奇素数の平方剰余の補充法則と相互法則 | <!--ref:gauss-sums-functional-eq#thm-48-2|§{n}.2 定理 {n}.2-->[§48.2 定理 48.2](#thm-48-2)<!--/ref-->
第$1$補充法則$\left(\frac{-1}{p}\right) = (-1)^{(p - 1)/2}$、第$2$補充法則$\left(\frac{2}{p}\right) = (-1)^{(p^2 - 1)/8}$、および相異なる奇素数$p \ne \ell$に対する相互法則$\left(\frac{p}{\ell}\right)\left(\frac{\ell}{p}\right) = (-1)^{\frac{p - 1}{2}\cdot\frac{\ell - 1}{2}}$。
:::

<!--ref:gauss-sums-functional-eq#sec-48-2|§{n}.2-->[§48.2](#sec-48-2)<!--/ref-->の相互法則そのものは、複素ガウス和をそのまま剰余へ移すのではなく、有限体版ガウス和$\mathcal{G}$の$2$乗とフロベニウス写像による$\mathcal{G}^\ell$を比較することで和の符号に立ち入らずに証明できた。しかし、$1$の$p$乗根を規約の$e(1/p) = e^{2\pi i/p}$に固定した複素ガウス和$G(\chi_p)$では、たとえば$p = 5$で平方が$5$になるとき$G(\chi_5)$は$+\sqrt{5}$と$-\sqrt{5}$のどちらかという符号の問いがなお残る。本書では一般の奇素数に対する符号決定までは証明しないが、ガウスがその証明を見出したのは1805年、刊行したのは1811年の[`[Gau1811]`](../references/bibliography.md#bib-gau1811)である。

本部の<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->や第X部の<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->で用いる系を導こう（計算練習は<!--ex:gauss-sums-functional-eq#exr-48-2|問題 {n}.2-->[問題 48.2](../exercises/ex48.md#exr-48-2)<!--/ex-->で扱う）。後の章では、指標$\chi(p)$と虚$2$次体$\mathbb{Q}(\sqrt{-d})$の素数分解法則$\left(\frac{-d}{p}\right)$を符号のずれなく一致させ、さらに$\chi(-1) = -1$かつ偶素数で$\chi(2) = +1$となる素数$d$を選ぶ必要がある。小さな奇素数を試すと、$d = 5 \equiv 1 \pmod 4$では$\left(\frac{-1}{5}\right) = +1$の偶指標になるうえ$\left(\frac{-5}{p}\right) = (-1)^{(p - 1)/2}\left(\frac{p}{5}\right)$に$p \bmod 4$の符号因子が残り、また$d = 3 \equiv 3 \pmod 8$では奇指標で$\left(\frac{-3}{p}\right) = \left(\frac{p}{3}\right)$にはなるものの$\left(\frac{2}{3}\right) = -1$となってしまう。$3$つの条件がすべて揃うのが**$d \equiv 7 \pmod 8$**の素数である。

<a id="cor-48-1"></a>
> **系 48.1（素数$d \equiv 7 \pmod 8$に対する指標$\chi_{-d}$と$\left(\frac{-d}{p}\right) = \left(\frac{p}{d}\right)$）**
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

**証明.** **(1)** <!--ref:gauss-sums-functional-eq#def-48-2|定義 {n}.2-->[定義 48.2](#def-48-2)<!--/ref-->より$\chi_{-d}$は法$d$の原始実指標である。$d \equiv 7 \pmod 8$ゆえ$d \equiv 3 \pmod 4$であり、$\frac{d - 1}{2}$は奇数、また$8 \mid (d + 1)$より$\frac{d^2 - 1}{8} = \frac{(d - 1)(d + 1)}{8}$は偶数である。したがって<!--ref:gauss-sums-functional-eq#thm-48-2|定理 {n}.2-->[定理 48.2](#thm-48-2)<!--/ref--> (1), (2)より$\chi_{-d}(-1) = \left(\frac{-1}{d}\right) = -1$かつ$\chi_{-d}(2) = \left(\frac{2}{d}\right) = +1$である。

**(2)** $p = d$のときは両辺とも$0$で等しい。$p \ne d$を奇素数とすると、<!--ref:gauss-sums-functional-eq#thm-48-2|定理 {n}.2-->[定理 48.2](#thm-48-2)<!--/ref--> (1), (3)と$1 + \frac{d - 1}{2} = \frac{d + 1}{2}$が偶数であることから、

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

最小の素数$d = 7 \equiv 7 \pmod 8$（後半本番の補助法$q_0 = 18480 q'$では$7 \mid 18480$のため採れない、符号確認用の練習例）で具体的に確かめてみよう。$\bmod\,7$の非零平方剰余は$1^2 \equiv 1,\ 2^2 \equiv 4,\ 3^2 \equiv 2$の$3$個のみであり、$3, 5, 6$は平方非剰余である。よって**$p = 2$では$\chi_{-7}(2) = \left(\frac{2}{7}\right) = +1$**となる一方、**$p = 3$では$\chi_{-7}(3) = \left(\frac{3}{7}\right) = -1 = \left(\frac{-7}{3}\right)$**となり、$p = 2$と$p = 3$で符号が逆転する（$p = 11 \equiv 4 \pmod 7$でも$\left(\frac{-7}{11}\right) = \left(\frac{11}{7}\right) = +1$が一致する）。後に<!--ref:quadratic-twist-reduction#sec-51-1|第{n}章 §{n}.1-->[第51章 §51.1](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-1)<!--/ref-->で合同条件$\mathbf{1}_{n \equiv 1 \pmod q}$と組む二重フィルタ$\lambda(n) = \Lambda(n)\bigl(1 - \chi_{-d}(n)\bigr)\mathbf{1}_{n \equiv 1 \pmod q}$のうち、一方のひねり因子$1 - \chi_{-7}(n)$にこの$2$と$3$を入れてみると、$p = 2$の冪は$1 - (+1) = 0$で消えるのに対し、$p = 3$の$1$乗では$1 - \chi_{-7}(3) = 2$となり、さらに平方$9 = 3^2 \equiv 2 \pmod 7$では$1 - \chi_{-7}(9) = 0$と消える（なお同節の練習例$(d, q) = (7, 4)$で合同条件$n \equiv 1 \pmod 4$も課した二重フィルタ全体では、$3 \not\equiv 1 \pmod 4$ゆえ$\lambda(3) = 0$となって$3$自身は残らない）。

::: tip ここを覚えておこう（後の章への伏線）：二次ひねり$\chi_{-d}$と不活性素数
<!--ref:gauss-sums-functional-eq#cor-48-1|系 {n}.1-->[系 48.1](#cor-48-1)<!--/ref-->の$\chi_{-d}$（$d \equiv 7 \pmod 8$）は、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->で$\chi_{-d}(2) = +1$と$L(s, \chi_{-d})$の関数等式（<!--ref:twisted-theta-functional-eq#sec-49-3|第{n}章 §{n}.3-->[第49章 §49.3](./ch49-twisted-theta-and-dirichlet-functional-equation.md#sec-49-3)<!--/ref-->・<!--ref:twisted-theta-functional-eq#thm-49-1|定理 {n}.1-->[定理 49.1](./ch49-twisted-theta-and-dirichlet-functional-equation.md#thm-49-1)<!--/ref-->）を通じたGRHの片側帰着に使われ、第X部の<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->および第XIII〜XV部（<!--ch:cm-theta-behrend..grh-rh-completion-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）では$\mathbb{Q}(\sqrt{-d})$の不活性素数（$\chi_{-d}(p) = -1$）の判定基準となります。
:::

これで原始指標に対するガウス和の分離公式$G(t, \chi) = \overline{\chi(t)}\,G(\chi)$（全$t \in \mathbb{Z}$）と二次指標$\chi_{-d}$の構成が揃った。しかし、次章で$\chi_4$やいま作った$\chi_{-7}$のような**奇指標**（$\chi(-1) = -1$）の関数等式をポアソン和公式から導こうとすると、素朴な和$\sum_{n \in \mathbb{Z}} \chi(n)e^{-\pi n^2 t/q}$では$n$と$-n$がすべて打ち消し合って$0$に潰れてしまう。この障害をどう乗り越え、$q = 1$の$\zeta(s)$と$q > 1$の原始指標$L(s, \chi)$で何が違うのかを次章（<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->）で解き明かそう。

---

<a id="sec-48-4"></a>
## §48.4 演習問題

---

<a id="col-48-01"></a>
::: info 章末余白コラム：二次ガウス和の符号決定の初期史
#### 1. 平方から符号を決める難しさ
<!--ref:gauss-sums-functional-eq#sec-48-1|§{n}.1-->[§48.1](#sec-48-1)<!--/ref-->・<!--ref:gauss-sums-functional-eq#sec-48-2|§{n}.2-->[§48.2](#sec-48-2)<!--/ref-->で見た通り、相互法則は複素ガウス和をそのまま剰余へ移すのではなく、有限体版ガウス和$\mathcal{G}$の$2$乗$\mathcal{G}^2 = (-1)^{(p - 1)/2}p\cdot 1_E$とフロベニウス写像による$\mathcal{G}^\ell$を比較することで、和の符号を決めずに到達できた。一方、複素ガウス和$G(\chi_p)$も直交関係から$G(\chi_p)^2 = (-1)^{(p - 1)/2} p$までは定まるものの、$G(\chi_p)$自身には$p \equiv 1 \pmod 4$で$\pm\sqrt{p}$、$p \equiv 3 \pmod 4$で$\pm i\sqrt{p}$の$2$通りがあり、$2$乗の等式だけでは符号（根数$\varepsilon(\chi_p) = \pm 1$）を決めることができない。

$e(1/p) = \cos\frac{2\pi}{p} + i\sin\frac{2\pi}{p}$は$X^{p - 1} + \cdots + X + 1 = 0$の代数的には対等な根の$1$つだが、偏角$\frac{2\pi}{p}$を固定して初めて符号が決まる（$q = 5$の例は<!--ex:twisted-theta-functional-eq#exr-49-1|第{n}章 問題 {n}.1-->[第49章 問題 49.1](../exercises/ex49.md#exr-49-1)<!--/ex-->）。この根の選び方のもとで、どの奇素数でも$\varepsilon(\chi_p) = +1$となることを示すのが符号決定の問題である。

#### 2. 1801年から1811年に至る符号決定の年次
一次論文[`[Gau1811]`](../references/bibliography.md#bib-gau1811)および併記された**サミュエル・ジェームズ・パターソン**（Samuel James Patterson）の解説 *Gauß Sums*（Oberwolfach Report No. 26/2001, p. 8）では、次の段階が区別されている。
1. **1801年（予想の提示）**
   主著『算術研究』（*Disquisitiones Arithmeticae*）第356条の時点では予想にとどまっていた。
2. **1805年8月30日（証明の発見）**
   ガウスが符号決定の証明を発見した。
3. **1808年（提出）および1811年（刊行）**
   ゲッティンゲンで提出され、[`[Gau1811]`](../references/bibliography.md#bib-gau1811)として刊行された。
:::
