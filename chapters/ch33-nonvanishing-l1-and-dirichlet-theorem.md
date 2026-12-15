# 第<!--chnum:primes-in-progressions-->33<!--/chnum-->章 なぜ$L(1, \chi)$はゼロにならないのか——ディリクレの算術級数定理の完全証明

<!--ch:zeta-euler-->[第3章](./ch03-zeta-and-euler-product.md)<!--/ch-->では実数$s \to 1+$での$\zeta(s)$の発散から素数の逆数和$\sum_{p \in \mathcal{P}} \frac{1}{p} = \infty$を導き、前章（<!--ch:dirichlet-characters-->[第32章](./ch32-dirichlet-characters-and-l-functions.md)<!--/ch-->）では法$q$の合同類を指標の直交関係で仕分け、ディリクレ$L$関数$L(s, \chi)$を半平面$\operatorname{Re}(s) > 0$（主指標では$s \ne 1$）へ解析接続した。本章の目標は、これらを結び合わせて**ディリクレの算術級数定理**を証明することにある。

正の整数$q \in \mathbb{N}$と整数$a \in \mathbb{Z}$に対し、初項$a$・公差$q$の等差数列（算術級数）$a, a + q, a + 2q, \dots$に素数が無数に含まれるか問うとき、まず法$q$と初項$a$の公約数に注意する必要がある。たとえば$q = 4,\ a = 2$では数列$2, 6, 10, 14, \dots$の項がすべて$2$の倍数になり、素数は$2$の$1$個だけになる。また$q = 6,\ a = 4$では$4, 10, 16, 22, \dots$がすべて$2$より大きい偶数となるため、素数は$1$個も含まれない。

一般に$d := \gcd(a, q) > 1$ならば、数列のすべての項$a + kq$が$d$で割り切れるため、素数は高々$d$自身（$d$が素数であり、かつ$d$と$a$の合同条件が一致するときに限る）しか現れない。したがって算術級数$p \equiv a \pmod q$に素数が無数に存在するためには、**$\gcd(a, q) = 1$**が不可欠な必要条件となる。逆に$q = 1$のときは任意の整数$a$に対して$\gcd(a, 1) = 1$であり、$p \equiv a \pmod 1$はすべての素数に関する条件に一致するため、素数全体の無限性に帰着する。

では$\gcd(a, q) = 1$かつ$q \ge 2$のとき、本当に素数は各合同類に無数に現れるだろうか。前章で得た指標の直交性（<!--ref:dirichlet-characters#thm-32-1|第{n}章 §{n}.2 定理 {n}.1-->[第32章 §32.2 定理 32.1](./ch32-dirichlet-characters-and-l-functions.md#thm-32-1)<!--/ref--> (2)）を使うと、$p \equiv a \pmod q$を満たす素数の和$\sum_{p \equiv a \pmod q} p^{-s}$は、すべての法$q$の指標$\chi$にわたる$\log L(s, \chi)$の重み付き平均（と有界な誤差項）に分解される。

この平均の中で、主指標$\chi_0$に対する$\log L(s, \chi_0)$は$s \to 1+$で$+\infty$へ発散する。一方、非主指標$\chi \ne \chi_0$に対する$L(s, \chi)$は<!--ref:dirichlet-characters#thm-32-3|第{n}章 §{n}.5 定理 {n}.3-->[第32章 §32.5 定理 32.3](./ch32-dirichlet-characters-and-l-functions.md#thm-32-3)<!--/ref--> (1)により$s = 1$で正則である。そのため、もしすべての非主指標$\chi \ne \chi_0$で**$L(1, \chi) \ne 0$**が成り立てば、非主指標側の寄与はすべて有限定数に留まり、主指標側の発散がそのまま合同類$a \pmod q$へ均等に分配される。逆に万一$L(1, \chi) = 0$となる非主指標が存在すると、$\log L(s, \chi)$は$s \to 1+$で負の無限大へ発散し、主指標の極の寄与を打ち消してしまい得る。

このように、算術級数定理の証明における中心課題は**$L(1, \chi) \ne 0$（$\chi \ne \chi_0$）**を確立する一点にある。本章ではまず<!--ref:primes-in-progressions#sec-33-1|§{n}.1-->[§33.1](#sec-33-1)<!--/ref-->で素数和の指標平均表示と高次素数冪項の一様有界性を整え、対数の枝の扱いを確定する。次に<!--ref:primes-in-progressions#sec-33-2|§{n}.2-->[§33.2](#sec-33-2)<!--/ref-->で非実指標（$\chi^2 \ne \chi_0$）の場合を初等的な積不等式で片づけ、<!--ref:primes-in-progressions#sec-33-3|§{n}.3-->[§33.3](#sec-33-3)<!--/ref-->で最後まで残る実非主指標（$\chi^2 = \chi_0$）の場合を<!--ch:smoothed-reduction-->[第31章](./ch31-landau-theorem-and-smoothed-reduction.md)<!--/ch-->のランダウの定理を応用して証明する。最後に<!--ref:primes-in-progressions#sec-33-4|§{n}.4-->[§33.4](#sec-33-4)<!--/ref-->でディリクレの算術級数定理とディリクレ密度を確立し、自然密度との違いや$s \to 1+$の極限順序を具体的な数値例とともに確かめる。

---

<a id="sec-33-1"></a>
## §33.1 素数和と指標平均

::: prereq
### ゼータ級数の収束判定と対数重み評価 | <!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->
$s > 1$におけるゼータ級数の積分比較評価、および任意の$\delta > 0$と$k \in \mathbb{Z}_{\ge 0}$に対する$(\log n)^k \le (k/\delta)^k n^\delta$。

### 導関数零の定数判定・指数周期性・単連結領域の複素対数枝 | <!--ref:complex-powers#prop-5-1|第{n}章 §{n}.2 命題 {n}.1-->[第5章 §5.2 命題 5.1](./ch05-holomorphic-and-complex-powers.md#prop-5-1)<!--/ref-->・<!--ref:complex-powers#prop-5-2|§{n}.3 命題 {n}.2-->[§5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->・<!--ref:complex-powers#def-5-4|§{n}.4 定義 {n}.4-->[§5.4 定義 5.4](./ch05-holomorphic-and-complex-powers.md#def-5-4)<!--/ref-->・<!--ref:cauchy-integral#cor-6-1|第{n}章 §{n}.2 系 {n}.1-->[第6章 §6.2 系 6.1](./ch06-cauchy-integral-and-analyticity.md#cor-6-1)<!--/ref-->
領域上で導関数が恒等零となる正則関数の定数性、$\exp(z) = \exp(w) \iff z - w \in 2\pi i\mathbb{Z}$、スリット平面の主値$\operatorname{Log} z$、および原点を含まない単連結領域上の正則対数枝の存在。

### $\zeta(s)$の$\Omega_+$接続と対数微分の留数 | <!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->
$(s - 1)\zeta(s)$の$\operatorname{Re}(s) > 0$への正則延長と$s = 1$での値$1$、および恒等零でない有理型関数の対数微分$f'/f$が$m$位零点・極に留数$\pm m$を持つこと。

### 法$q$の指標直交性とディリクレ$L$関数の対数・解析接続 | <!--ref:dirichlet-characters#def-32-2|第{n}章 §{n}.2 定義 {n}.2-->[第32章 §32.2 定義 32.2](./ch32-dirichlet-characters-and-l-functions.md#def-32-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-32-1|定理 {n}.1-->[定理 32.1](./ch32-dirichlet-characters-and-l-functions.md#thm-32-1)<!--/ref-->・<!--ref:dirichlet-characters#prop-32-2|§{n}.4 命題 {n}.2-->[§32.4 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-32-3|§{n}.5 定理 {n}.3-->[§32.5 定理 32.3](./ch32-dirichlet-characters-and-l-functions.md#thm-32-3)<!--/ref-->
法$q$の指標$\chi$と主指標$\chi_0$、直交関係$1_{n \equiv a \pmod q} = \frac{1}{\varphi(q)}\sum_{\chi \bmod q}\overline{\chi(a)}\chi(n)$、$\operatorname{Re}(s) > 1$上の正則対数$\log L(s, \chi)$と$-L'(s, \chi)/L(s, \chi)$の絶対収束級数、および$\operatorname{Re}(s) > 0$への接続。
:::

まず具体的な小さな法$q = 4$で、指標の平均がどのように合同類ごとの素数和を取り出すかを手で確かめよう。法$4$の既約剰余類群$(\mathbb{Z}/4\mathbb{Z})^\times = \{1 \bmod 4,\, 3 \bmod 4\}$は位数$\varphi(4) = 2$であり、指標は主指標$\chi_0$と実非主指標$\chi_4$（$\chi_4(1) = 1,\ \chi_4(3) = -1$、偶数で$0$）の$2$個だけである。

<!--ref:dirichlet-characters#prop-32-2|第{n}章 §{n}.4 命題 {n}.2-->[第32章 §32.4 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref--> (3)によると、実数$s > 1$（さらには$\operatorname{Re}(s) > 1$）に対して正則対数級数$\log L(s, \chi)$が素数冪の和で表される。法$4$で$\chi_0$と$\chi_4$の級数を$k = 1$（素数そのもの）と$k \ge 2$（平方以上の素数冪）に分け、最初の数項を書き並べると次のようになる。

$$
\begin{aligned}
\log L(s, \chi_0) &= \left(\frac{1}{3^s} + \frac{1}{5^s} + \frac{1}{7^s} + \frac{1}{11^s} + \cdots\right) + \sum_{p \ge 3}\sum_{k=2}^\infty \frac{1}{k\,p^{ks}}, \\
\log L(s, \chi_4) &= \left(-\frac{1}{3^s} + \frac{1}{5^s} - \frac{1}{7^s} - \frac{1}{11^s} + \cdots\right) + \sum_{p \ge 3}\sum_{k=2}^\infty \frac{\chi_4(p)^k}{k\,p^{ks}}.
\end{aligned}
$$

両式の和と差をそれぞれ$2 = \varphi(4)$で割ってみよう。素数$p$そのもの（$k = 1$）の項では、$p \equiv 1 \pmod 4$のとき$\frac{1 + 1}{2} = 1$かつ$\frac{1 - 1}{2} = 0$、$p \equiv 3 \pmod 4$のとき$\frac{1 + (-1)}{2} = 0$かつ$\frac{1 - (-1)}{2} = 1$となり、$p \equiv 1 \pmod 4$と$p \equiv 3 \pmod 4$の素数和がきれいに分離される。

一方、$k = 2$の項を見ると、$p = 3 \equiv 3 \pmod 4$であっても平方した$3^2 = 9$は$9 \equiv 1 \pmod 4$となるため、$\chi_4(3)^2 = (-1)^2 = +1$となって$\frac{1}{2\cdot 3^{2s}}$は$1 \pmod 4$側の和に加わり、高次冪が合同類の間を行き来する<!--mn:mn-33-1-->。同じように$k = 2$ではすべての奇素数$p \ge 3$の平方が$1 \pmod 4$側へ混入し、$k = 3$では$p \equiv 3 \pmod 4$の$3$乗が再び$3 \pmod 4$側へ戻ってくる。

::: margin mn-33-1 | 高次素数冪の役割 | 高次冪が合同類の間を行き来する
指標の直交性は$n = p^k$が$a \pmod q$に属するかどうかを識別するため、$k = 1$だけでなく$p^2, p^3, \dots$という素数の高次冪も拾い上げます。しかし$k \ge 2$の項は$s \to 1+$でも$\sum_{p} p^{-2}$程度に収まって発散しないため、$s = 1$近傍の漸近挙動では$k = 1$（素数そのもの）が中心を担います。
:::

同じ分離は対数微分$-L'(s, \chi)/L(s, \chi) = \sum_{n=1}^\infty \chi(n)\Lambda(n)n^{-s}$でも起きる。そこで一般の法$q \in \mathbb{N}$と互いに素な剰余類$a$（$\gcd(a, q) = 1$）に対して、$\operatorname{Re}(s) > 1$上で素数の$1$次寄与と高次素数冪の寄与を切り分け、後者が$q, a, s$によらず一様に有界であることを対数と対数微分の両方について証明しよう。

<a id="prop-33-1"></a>
> **命題 33.1（素数和の指標平均表示と高次素数冪の一様有界性）**
> $q \in \mathbb{N}$とし、$a \in \mathbb{Z}$は$\gcd(a, q) = 1$を満たすとする。任意の複素数$s \in \mathbb{C}$（$\sigma := \operatorname{Re}(s) > 1$とおく）に対して、以下のすべての無限級数は絶対収束し、次の等式および一様評価が成り立つ。
>
> 1. **対数による$p^{-s}$和の分解**
>
>    $$
>    \sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p^s}
>    = \frac{1}{\varphi(q)}\sum_{\chi \bmod q} \overline{\chi(a)}\log L(s, \chi) - R_{\log}(s; q, a)
>    $$
>
>    が成り立つ。ただし$\log L(s, \chi)$は<!--ref:dirichlet-characters#prop-32-2|第{n}章 §{n}.4 命題 {n}.2-->[第32章 §32.4 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref--> (3)で定められた級数による正則対数であり、高次素数冪の誤差項
>
>    $$
>    R_{\log}(s; q, a) := \sum_{\substack{p \in \mathcal{P},\, k \ge 2 \\ p^k \equiv a \pmod q}} \frac{1}{k\,p^{ks}}
>    $$
>
>    は$q, a$および$\operatorname{Re}(s) > 1$なる$s$について一様に
>
>    $$
>    \lvert R_{\log}(s; q, a)\rvert \le \sum_{p \in \mathcal{P}}\sum_{k=2}^\infty \frac{1}{k\,p^{k\sigma}} \le 1
>    $$
>
>    を満たす。また各指標$\chi \bmod q$についても、一様に$\bigl\lvert \log L(s, \chi) - \sum_{p \in \mathcal{P}}\frac{\chi(p)}{p^s}\bigr\rvert \le 1$が成り立つ。
> 2. **対数微分による$(\log p)p^{-s}$和の分解**
>
>    $$
>    \sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{\log p}{p^s}
>    = -\frac{1}{\varphi(q)}\sum_{\chi \bmod q} \overline{\chi(a)}\frac{L'(s, \chi)}{L(s, \chi)} - R_{\mathrm{dlog}}(s; q, a)
>    $$
>
>    が成り立つ。高次素数冪の誤差項
>
>    $$
>    R_{\mathrm{dlog}}(s; q, a) := \sum_{\substack{p \in \mathcal{P},\, k \ge 2 \\ p^k \equiv a \pmod q}} \frac{\log p}{p^{ks}}
>    $$
>
>    は$q, a$および$\operatorname{Re}(s) > 1$なる$s$について一様に
>
>    $$
>    \lvert R_{\mathrm{dlog}}(s; q, a)\rvert \le \sum_{p \in \mathcal{P}}\sum_{k=2}^\infty \frac{\log p}{p^{k\sigma}} \le 8
>    $$
>
>    を満たす。また各指標$\chi \bmod q$についても、一様に$\bigl\lvert -\frac{L'(s, \chi)}{L(s, \chi)} - \sum_{p \in \mathcal{P}}\frac{\chi(p)\log p}{p^s}\bigr\rvert \le 8$が成り立つ。

**証明.** 複素数$s$（$\sigma = \operatorname{Re}(s) > 1$）を固定する。

**(1)** <!--ref:dirichlet-characters#prop-32-2|第{n}章 命題 {n}.2-->[第32章 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref--> (3)の正則対数の級数は、任意の$p \in \mathcal{P},\ k \in \mathbb{N}$に対して$\bigl\lvert \frac{\chi(p)^k}{k p^{ks}}\bigr\rvert \le \frac{1}{p^{k\sigma}}$を満たす。<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref--> (1)より$\sum_{n=2}^\infty n^{-\sigma} < \infty$であるため、同じ素数冪の二重和を$n = p^k$と並べ替えても絶対収束する。

したがって級数を$k = 1$と$k \ge 2$の$2$つの絶対収束級数に分けることができ、

$$
\log L(s, \chi) = \sum_{p \in \mathcal{P}} \frac{\chi(p)}{p^s} + \sum_{p \in \mathcal{P}}\sum_{k=2}^\infty \frac{\chi(p)^k}{k\,p^{ks}}
$$

が成り立つ。これに$\frac{1}{\varphi(q)}\overline{\chi(a)}$を掛けて法$q$のすべての指標$\chi$（高々$\varphi(q)$個の**有限和**）にわたって足し合わせる。有限和と収束無限級数の和は部分和の極限の線形性により自由に交換できるため、$\chi(p)^k = \chi(p^k)$（<!--ref:dirichlet-characters#def-32-2|第{n}章 §{n}.2 定義 {n}.2-->[第32章 §32.2 定義 32.2](./ch32-dirichlet-characters-and-l-functions.md#def-32-2)<!--/ref-->）を用いて

$$
\begin{aligned}
&\frac{1}{\varphi(q)}\sum_{\chi \bmod q}\overline{\chi(a)}\log L(s, \chi) \\
&\quad = \sum_{p \in \mathcal{P}} \left(\frac{1}{\varphi(q)}\sum_{\chi \bmod q}\overline{\chi(a)}\chi(p)\right)\frac{1}{p^s} \\
&\qquad + \sum_{p \in \mathcal{P}}\sum_{k=2}^\infty \left(\frac{1}{\varphi(q)}\sum_{\chi \bmod q}\overline{\chi(a)}\chi(p^k)\right)\frac{1}{k\,p^{ks}}
\end{aligned}
$$

を得る。

ここで仮定$\gcd(a, q) = 1$のもとで<!--ref:dirichlet-characters#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](./ch32-dirichlet-characters-and-l-functions.md#thm-32-1)<!--/ref--> (2)（法$q$の直交関係）を適用する。$n \in \mathbb{N}$が$\gcd(n, q) = 1$ならば$\frac{1}{\varphi(q)}\sum_{\chi \bmod q}\overline{\chi(a)}\chi(n)$は$n \equiv a \pmod q$のとき$1$、そうでなければ$0$に等しい。一方、$\gcd(n, q) > 1$のときはすべての$\chi$で$\chi(n) = 0$であり、かつ$\gcd(a, q) = 1$より$n \equiv a \pmod q$は起こり得ないため、やはり両辺とも$0$で一致する（$q = 1$でも$\varphi(1) = 1$、$\chi_0(n) = 1$として全自然数で一致する）。よって$n = p$および$n = p^k$に適用すれば主張の等式が得られる。

一様評価を示すため、$\sigma > 1$より$p \ge 2$で$p^{-\sigma} < \frac{1}{2}$、したがって$1 - p^{-\sigma} > \frac{1}{2}$であることに注意する。よってすべての素数$p$で

$$
\begin{aligned}
\sum_{k=2}^\infty \frac{1}{k\,p^{k\sigma}}
&\le \frac{1}{2}\sum_{k=2}^\infty p^{-k\sigma} = \frac{1}{2}\cdot\frac{p^{-2\sigma}}{1 - p^{-\sigma}} \\
&< \frac{1}{p^{2\sigma}} < \frac{1}{p^2}
\end{aligned}
$$

が成り立つ。素数全体は$2$以上の整数の一部であるから、望遠鏡和を用いて

$$
\begin{aligned}
\lvert R_{\log}(s; q, a)\rvert
&\le \sum_{p \in \mathcal{P}}\sum_{k=2}^\infty \frac{1}{k\,p^{k\sigma}} \\
&< \sum_{n=2}^\infty \frac{1}{n^2} < \sum_{n=2}^\infty \frac{1}{n(n - 1)} \\
&= \sum_{n=2}^\infty \left(\frac{1}{n - 1} - \frac{1}{n}\right) = 1
\end{aligned}
$$

を得る。各指標についても$\lvert\chi(p)^k\rvert \le 1$ゆえ同じ上界$1$が従う。

**(2)** <!--ref:dirichlet-characters#prop-32-2|第{n}章 命題 {n}.2-->[第32章 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref--> (3)の対数微分の級数は、<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref--> (2)により$\sum_{n=2}^\infty \frac{\Lambda(n)}{n^\sigma} \le \sum_{n=2}^\infty \frac{\log n}{n^\sigma} < \infty$と絶対収束する。したがって同様に$k = 1$と$k \ge 2$に分けて$\frac{1}{\varphi(q)}\overline{\chi(a)}$を掛けて有限和$\sum_{\chi \bmod q}$と交換し、直交関係を適用すると主張の等式が得られる。

一様評価は、$\sigma > 1$と$1 - p^{-\sigma} > \frac{1}{2}$より

$$
\sum_{k=2}^\infty \frac{\log p}{p^{k\sigma}}
= \frac{\log p}{p^{2\sigma}(1 - p^{-\sigma})}
< \frac{2\log p}{p^2}
$$

となり、<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref--> (2)で$k = 1,\ \delta = \frac{1}{2}$とおいた不等式$\log p \le 2 p^{1/2}$を代入すれば、単調減少関数$t^{-3/2}$の積分比較から

$$
\begin{aligned}
\lvert R_{\mathrm{dlog}}(s; q, a)\rvert
&\le \sum_{p \in \mathcal{P}}\sum_{k=2}^\infty \frac{\log p}{p^{k\sigma}}
< 4\sum_{n=2}^\infty \frac{1}{n^{3/2}} \\
&\le 4\int_1^\infty t^{-3/2}\,dt = 4\bigl[-2t^{-1/2}\bigr]_1^\infty = 8
\end{aligned}
$$

が成り立つ。各指標についても$\lvert\chi(p)^k\rvert \le 1$ゆえ同じ上界$8$で抑えられる。$\blacksquare$

ここで、複素解析の議論で陥りやすい**対数の枝（branch）の落とし穴**を丁寧に取り除いておこう。<!--ref:primes-in-progressions#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (1)に現れた$\log L(s, \chi)$は、$\operatorname{Re}(s) > 1$上で級数$\sum_{p}\sum_{k=1}^\infty \frac{\chi(p)^k}{k p^{ks}}$によって定義された正則関数であり、$\operatorname{Re}(s) \to +\infty$で$0$に近づく特定の対数枝である。

これを、<!--ref:complex-powers#def-5-4|第{n}章 §{n}.4 定義 {n}.4-->[第5章 §5.4 定義 5.4](./ch05-holomorphic-and-complex-powers.md#def-5-4)<!--/ref--> (2)で定めたスリット平面$\mathbb{C} \setminus (-\infty, 0]$上の主値対数を値に合成した$\operatorname{Log}\bigl(L(s, \chi)\bigr)$と無条件に同一視してはならない。$\operatorname{Re}(s) > 1$を動いたとき、$L(s, \chi)$の軌跡が負の実軸$(-\infty, 0]$を横切れば主値対数の偏角は$2\pi$だけ不連続に跳び、さらに非実指標の$s = 1$での値$L(1, \chi)$がたまたま負の実数になる可能性もこの時点では排除できていないからである<!--mn:mn-33-2-->。

::: margin mn-33-2 | 対数の枝の選択 | この時点では排除できていないからである
主値$\operatorname{Log} w$は負の実軸$w \le 0$に切断が入っているため、もし$L(1, \chi) < 0$や経路途中での負の実軸横断があると$s = 1$の近傍で連続になりません。

$L(1, \chi) \ne 0$さえ分かれば、点$w_1 = L(1, \chi)$を中心とする小さな円板上では原点$0$を避ける正則対数枝$g_1$が必ずとれ、連結な区間上の定数差$2\pi i k_\chi$だけを調整すれば$\log L(s, \chi)$と安全に結びつけられます。
:::

そこで次の補題では、まず$L(1, \chi) \ne 0$を仮定したときに点$s = 1$の周りの小円板上に正則対数$G_\chi(s)$を構成し、連結な実開区間$(1, 1 + r)$上で$\log L(s, \chi)$との差が$2\pi i$の定数倍に固定されることを確かめる。あわせて実数$s \in (1, 2]$上で主指標$\chi_0$の項が発散する速さも確定しておこう。

<a id="lem-33-1"></a>
> **補題 33.1（$s = 1$近傍の局所正則対数と実数$s \to 1+$での評価）**
> 1. **非主指標$\chi \ne \chi_0$に対する有界性（$L(1, \chi) \ne 0$のもとで）**
>    法$q \in \mathbb{N}$の非主ディリクレ指標$\chi \bmod q$が$L(1, \chi) \ne 0$を満たすと仮定する。このとき、ある半径$r \in (0, 1)$と、開円板$D(1, r)$上の正則関数$G_\chi\colon D(1, r) \to \mathbb{C}$、および整数$k_\chi \in \mathbb{Z}$が存在して、$\exp\bigl(G_\chi(s)\bigr) = L(s, \chi)$が$D(1, r)$上で成り立ち、かつ共通の連結開集合$D(1, r) \cap \{\operatorname{Re}(s) > 1\}$（とくに実開区間$(1, 1 + r)$）上で
>
>    $$
>    \log L(s, \chi) = G_\chi(s) + 2\pi i k_\chi
>    $$
>
>    が成り立つ。したがって**実数$s \in (1, 2]$**上を動くとき、$s \to 1+$で$\log L(s, \chi)$と$-\frac{L'(s, \chi)}{L(s, \chi)}$はともに有限極限（それぞれ$G_\chi(1) + 2\pi i k_\chi$と$-\frac{L'(1, \chi)}{L(1, \chi)}$）を持ち、区間$(1, 2]$上で
>
>    $$
>    \log L(s, \chi) = O_{q, \chi}(1), \qquad -\frac{L'(s, \chi)}{L(s, \chi)} = O_{q, \chi}(1)
>    $$
>
>    が成り立つ。
> 2. **主指標$\chi_0$（法$q \in \mathbb{N}$）の実数$s \in (1, 2]$における発散**
>    主指標$\chi_0 \bmod q$に対し、すべての**実数$s \in (1, 2]$**において$L(s, \chi_0) > 0$であり、正則対数$\log L(s, \chi_0)$は通常の実自然対数$\log\bigl(L(s, \chi_0)\bigr) \in \mathbb{R}$に一致して、
>
>    $$
>    \log L(s, \chi_0) = \log\frac{1}{s - 1} + O_q(1), \qquad -\frac{L'(s, \chi_0)}{L(s, \chi_0)} = \frac{1}{s - 1} + O_q(1)
>    $$
>
>    が成り立つ（より詳しく$\lim_{s \to 1+}\bigl(\log L(s, \chi_0) - \log\frac{1}{s - 1}\bigr) = \log\frac{\varphi(q)}{q}$）。

**証明.** **(1)** <!--ref:dirichlet-characters#thm-32-3|第{n}章 §{n}.5 定理 {n}.3-->[第32章 §32.5 定理 32.3](./ch32-dirichlet-characters-and-l-functions.md#thm-32-3)<!--/ref--> (1)より、$\chi \ne \chi_0$に対し$L(s, \chi)$は開半平面$\operatorname{Re}(s) > 0$上で正則（とくに連続）である。$w_1 := L(1, \chi) \ne 0$とし、$\rho_1 := \lvert w_1\rvert > 0$とおく。連続性によりある$r \in (0, 1)$を選べば、すべての$s \in D(1, r)$に対して$\lvert L(s, \chi) - w_1\rvert < \frac{\rho_1}{2}$、すなわち$L(s, \chi) \in D(w_1, \rho_1/2)$が成り立つ。

開円板$D(w_1, \rho_1/2)$は凸ゆえ単連結であり、かつ$\lvert w - w_1\rvert < \frac{\rho_1}{2} \implies \lvert w\rvert > \frac{\rho_1}{2} > 0$より原点$0$を含まない。したがって<!--ref:cauchy-integral#cor-6-1|第{n}章 §{n}.2 系 {n}.1-->[第6章 §6.2 系 6.1](./ch06-cauchy-integral-and-analyticity.md#cor-6-1)<!--/ref-->によって、$D(w_1, \rho_1/2)$上に正則な複素対数の枝$g_1$（$\exp(g_1(w)) = w$、$g_1'(w) = \frac{1}{w}$）がとれる。合成関数$G_\chi(s) := g_1\bigl(L(s, \chi)\bigr)$は$D(1, r)$上で正則であり、$\exp\bigl(G_\chi(s)\bigr) = L(s, \chi)$かつ$G_\chi'(s) = \frac{L'(s, \chi)}{L(s, \chi)}$を満たす。

ここで共通部分$V_r := D(1, r) \cap \{\operatorname{Re}(s) > 1\}$を考える。$V_r$は$2$つの開凸集合（円板と右半平面）の交わりなので空でない凸開集合、とくに連結な領域であり、実開区間$(1, 1 + r)$を含む。$V_r$上で<!--ref:dirichlet-characters#prop-32-2|第{n}章 命題 {n}.2-->[第32章 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref--> (3)の級数$\log L(s, \chi)$も$G_\chi(s)$も正則であり、その導関数はともに$\frac{L'(s, \chi)}{L(s, \chi)}$に等しい。よって$\bigl(\log L(s, \chi) - G_\chi(s)\bigr)' = 0$が$V_r$上で成り立つ。

<!--ref:complex-powers#prop-5-1|第{n}章 命題 {n}.1-->[第5章 命題 5.1](./ch05-holomorphic-and-complex-powers.md#prop-5-1)<!--/ref--> (1)より$\log L(s, \chi) - G_\chi(s)$は領域$V_r$全体で定数であり、しかも$\exp(\log L(s, \chi)) = L(s, \chi) = \exp(G_\chi(s))$（<!--ref:dirichlet-characters#prop-32-2|第{n}章 命題 {n}.2-->[第32章 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref--> (3)）であるから、<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref--> (3)によってその定数はある単一の整数$k_\chi \in \mathbb{Z}$に対する$2\pi i k_\chi$に固定される。

よって$s \in (1, 1 + r)$で$s \to 1+$とすれば、$\log L(s, \chi) = G_\chi(s) + 2\pi i k_\chi \to G_\chi(1) + 2\pi i k_\chi$（有限値）となる。一方、閉区間$[1 + \frac{r}{2}, 2]$上では級数$\log L(s, \chi)$は連続で有限値しかとらないため有界である。ゆえに$(1, 2]$全体で$\log L(s, \chi) = O_{q, \chi}(1)$である。対数微分$-\frac{L'(s, \chi)}{L(s, \chi)}$も、$s \in D(1, r)$で正則な$-G_\chi'(s)$として$s \to 1+$で$-\frac{L'(1, \chi)}{L(1, \chi)}$へ収束し、$[1 + \frac{r}{2}, 2]$上でも連続で有界（<!--ref:dirichlet-characters#prop-32-2|第{n}章 命題 {n}.2-->[第32章 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref--> (1)により$L(s, \chi) \ne 0$）ゆえ、$(1, 2]$上で$O_{q, \chi}(1)$となる。

**(2)** 実数$s > 1$において、<!--ref:dirichlet-characters#prop-32-2|第{n}章 命題 {n}.2-->[第32章 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref--> (2)より

$$
L(s, \chi_0) = \zeta(s)\prod_{p \mid q}\left(1 - \frac{1}{p^s}\right)
$$

が成り立つ（$q = 1$のときは空積$1$として$L(s, \chi_0) = \zeta(s)$）。各$p \mid q$で$0 < 1 - p^{-s} < 1$、かつ$\zeta(s) > 1$ゆえ$L(s, \chi_0) > 0$である。また$\log L(s, \chi_0) = \sum_{p \nmid q}\sum_{k=1}^\infty \frac{1}{k p^{ks}}$はすべての項が正の実数であり、$\exp(\log L(s, \chi_0)) = L(s, \chi_0)$を満たすため、正の実数の実自然対数$\log(L(s, \chi_0))$に一致する。

<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (3)より$g_0(s) := (s - 1)\zeta(s)$は$\operatorname{Re}(s) > 0$上で正則で$g_0(1) = 1$を満たす。とくに実数$s \in (1, 2]$上で$g_0(s) > 0$かつ$s \to 1+$で$g_0(s) \to 1$となるため、$g_1(s) := g_0(s)\prod_{p \mid q}(1 - p^{-s}) = (s - 1)L(s, \chi_0)$は$[1, 2]$上で連続かつ正の値をとり（最小値$> 0$、最大値$< \infty$）、$s \to 1+$で$\prod_{p \mid q}(1 - p^{-1}) = \frac{\varphi(q)}{q} > 0$（<!--ref:dirichlet-characters#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-dirichlet-characters-and-l-functions.md#lem-32-2)<!--/ref-->）に収束する。したがって実数$s \in (1, 2]$で

$$
\log L(s, \chi_0)
= \log\frac{1}{s - 1} + \log g_1(s)
= \log\frac{1}{s - 1} + O_q(1)
$$

および$\lim_{s \to 1+}\bigl(\log L(s, \chi_0) - \log\frac{1}{s - 1}\bigr) = \log\frac{\varphi(q)}{q}$が成り立つ。

対数微分については、<!--ref:dirichlet-characters#thm-32-3|第{n}章 定理 {n}.3-->[第32章 定理 32.3](./ch32-dirichlet-characters-and-l-functions.md#thm-32-3)<!--/ref--> (2)と<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (2)より$s = 1$は$L(s, \chi_0)$の$1$位の極であるから、$g_1(s) = (s - 1)L(s, \chi_0)$を用いて$\operatorname{Re}(s) > 1$で

$$
-\frac{L'(s, \chi_0)}{L(s, \chi_0)}
= \frac{1}{s - 1} - \frac{g_1'(s)}{g_1(s)}
$$

と表される。$g_1$は$\operatorname{Re}(s) > 0$全体で正則かつ$[1, 2]$上で非零（$s > 1$で$g_1(s) > 0$、$s = 1$で$\frac{\varphi(q)}{q} > 0$）であるため、$g_1'/g_1$は$[1, 2]$上で連続で有界となり、$s \in (1, 2]$上で$-\frac{L'(s, \chi_0)}{L(s, \chi_0)} = \frac{1}{s - 1} + O_q(1)$が従う。$\blacksquare$

ここで、<!--ref:primes-in-progressions#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref-->に並べた**対数形式（$p^{-s}$の和）**と**対数微分形式（$(\log p)p^{-s}$の和）**を今後の章でどう使い分けるかを明確にしておこう。

本書の目標である**素数逆数和の発散$\sum_{p \equiv a \pmod q}\frac{1}{p} = +\infty$とディリクレ密度の証明（<!--ref:primes-in-progressions#sec-33-4|§{n}.4-->[§33.4](#sec-33-4)<!--/ref--> <!--ref:primes-in-progressions#thm-33-2|定理 {n}.2-->[定理 33.2](#thm-33-2)<!--/ref-->）では、対数形式を最終的な主道具として用いる**。$\log p$の重みがつかない$\sum p^{-s}$が$s \to 1+$で$\frac{1}{\varphi(q)}\log\frac{1}{s - 1}$の速さで発散することから、直接$\sum_{p \equiv a \pmod q}\frac{1}{p} = +\infty$とディリクレ密度$\frac{1}{\varphi(q)}$が導かれるからである。

他方、対数微分形式は対数の枝を気にする必要がなく、次章（<!--ch:dirichlet-grh-->[第34章](../outline.md#ch-dirichlet-grh)<!--/ch-->）で複素積分（ペロン公式や平滑化明示公式）を用いて$\psi(x; q, a) = \sum_{n \le x,\, n \equiv a \pmod q}\Lambda(n)$の誤差評価やディリクレ$L$関数の一般化リーマン予想（GRH）へ進む際の直接の出発点になる。

最後に、もし仮に$q \ge 2$である非主指標$\chi \ne \chi_0$が$L(1, \chi) = 0$を起こしたなら何が破綻するかを、式の上で確認しておこう。もし$L(1, \chi) = 0$（重複度$m_\chi \ge 1$）が起きると、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (2)より実数$s \in (1, 2]$で

$$
-\frac{L'(s, \chi)}{L(s, \chi)} = -\frac{m_\chi}{s - 1} + O_{q, \chi}(1)
$$

となる（対数形式でも$\operatorname{Re}\log L(s, \chi) = -m_\chi\log\frac{1}{s - 1} + O_{q, \chi}(1)$となる）。たとえば$q = 4,\ a = 1$のとき$\overline{\chi_0(1)} = \overline{\chi_4(1)} = 1$なので、万一$L(1, \chi_4) = 0$（$m_{\chi_4} = 1$）であったとすると、主指標の$+\frac{1}{s - 1}$と$\chi_4$の$-\frac{1}{s - 1}$がちょうど打ち消し合い、<!--ref:primes-in-progressions#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (2)の右辺は$O(1)$に潰れて発散を導けなくなる。これが、次の$2$節をかけてすべての非主指標で$L(1, \chi) \ne 0$を証明する理由である。

---

<a id="sec-33-2"></a>
## §33.2 非実指標での非消滅

::: prereq
### メルテンスの非負三角多項式 | <!--ref:pnt#lem-25-1|第{n}章 §{n}.1 補題 {n}.1-->[第25章 §25.1 補題 25.1](./ch25-pnt-and-classical-wall.md#lem-25-1)<!--/ref-->
すべての実数$\theta \in \mathbb{R}$に対して$3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0$が成り立つこと。

### 群指標・ラグランジュの定理・法$q$のディリクレ指標 | <!--ref:dirichlet-characters#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-dirichlet-characters-and-l-functions.md#def-32-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-32-1|補題 {n}.1-->[補題 32.1](./ch32-dirichlet-characters-and-l-functions.md#lem-32-1)<!--/ref-->・<!--ref:dirichlet-characters#def-32-2|§{n}.2 定義 {n}.2-->[§32.2 定義 32.2](./ch32-dirichlet-characters-and-l-functions.md#def-32-2)<!--/ref-->
有限アーベル群$G$の元$g$に対し$g^{\#G} = 1$となること、および$\gcd(n, q) = 1$で$\lvert\chi(n)\rvert = 1$、$\gcd(n, q) > 1$で$\chi(n) = 0$となる法$q$の指標の性質。

### ディリクレ$L$関数の正則対数と$\operatorname{Re}(s) > 0$への接続 | <!--ref:dirichlet-characters#prop-32-2|第{n}章 §{n}.4 命題 {n}.2-->[第32章 §32.4 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-32-3|§{n}.5 定理 {n}.3-->[§32.5 定理 32.3](./ch32-dirichlet-characters-and-l-functions.md#thm-32-3)<!--/ref-->
$\operatorname{Re}(s) > 1$上の正則対数$\log L(s, \chi) = \sum_{p \in \mathcal{P}}\sum_{k=1}^\infty \frac{\chi(p)^k}{k p^{ks}}$（$\exp(\log L(s, \chi)) = L(s, \chi)$）、および$\chi \ne \chi_0$の$\operatorname{Re}(s) > 0$での正則性と$(s - 1)L(s, \chi_0) \to \frac{\varphi(q)}{q}$。
:::

非主ディリクレ指標$\chi \bmod q$は、値域が実数に収まる**実指標**（real character、$\chi(n) \in \{0, 1, -1\}$）と、虚数を含む**非実指標**（non-real character、あるいは複素指標）の$2$種類に分かれる。法$q = 1, 2, 3, 4, 6$では$\varphi(q) \le 2$なので、非実指標は$1$つも現れない。非実指標が初めて登場する最小の法は**$q = 5$**（$\varphi(5) = 4$）である。

具体的に法$5$で確認してみよう。$(\mathbb{Z}/5\mathbb{Z})^\times$は$2 \bmod 5$を生成元とする位数$4$の巡回群（$2^1 \equiv 2,\ 2^2 \equiv 4,\ 2^3 \equiv 3,\ 2^4 \equiv 1 \pmod 5$）である。ここで$\chi_1(2) = i$とおく非実指標$\chi_1 \bmod 5$と、その$2$乗$\chi_1^2(n) := \chi_1(n)^2$の値を並べてみる。

| $n \bmod 5$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $\chi_0(n)$ | $0$ | $1$ | $1$ | $1$ | $1$ |
| $\chi_1(n)$ | $0$ | $1$ | $i$ | $-i$ | $-1$ |
| $\chi_1^2(n)$ | $0$ | $1$ | $-1$ | $-1$ | $1$ |

この表から読み取れる重要な点は、**$\chi_1^2(2) = i^2 = -1 \ne 1 = \chi_0(2)$**であること、すなわち**$\chi_1^2$は主指標$\chi_0$に一致しない**ことである。<!--ref:dirichlet-characters#thm-32-3|第{n}章 定理 {n}.3-->[第32章 定理 32.3](./ch32-dirichlet-characters-and-l-functions.md#thm-32-3)<!--/ref--> (1)により、主指標でない$\chi_1^2$に付随する$L(s, \chi_1^2)$は$s = 1$で極を持たず、正則な有限値$L(1, \chi_1^2) \in \mathbb{C}$をとる。

ではなぜこれが$L(1, \chi_1) \ne 0$に直結するのだろうか。<!--ref:pnt#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](./ch25-pnt-and-classical-wall.md#thm-25-1)<!--/ref-->で$\zeta(1 + it) \ne 0$を示したときに使った非負三角多項式$3 + 4\cos\theta + \cos 2\theta \ge 0$を思い出そう。$\zeta(s)$では$s = \sigma + it$の虚部$t$を$0, t, 2t$と$2$倍にしたが、$L(s, \chi)$では実数$s > 1$を保ったまま指標の方を順番に掛け合わせて**$\chi_0, \chi, \chi^2$**と並べる<!--mn:mn-33-3-->。すると$\chi$が非実指標である限り$\chi^2 \ne \chi_0$が成り立ち、$L(s, \chi_0)^3\lvert L(s, \chi)\rvert^4\lvert L(s, \chi^2)\rvert \ge 1$の中で$L(s, \chi_0)$の$3$位の極を$\lvert L(s, \chi)\rvert^4$の$4$位の零点が上回って矛盾が起きる。

::: margin mn-33-3 | 虚数方向の移動との対比 | 指標の方を順番に掛け合わせて
$n^{-\sigma - it} = n^{-\sigma}e^{-it\log n}$において$t \mapsto 2t$とすることは位相因子$e^{-it\log n}$を$2$乗することに相当します。ディリクレ$L$関数で実数$s > 1$に固定したまま$\chi \mapsto \chi^2$とすることも、素数$p$ごとの位相因子$\chi(p) = e^{i\theta_p}$を$2$乗して$\chi^2(p) = e^{2i\theta_p}$を作っている点で同じ構造を持っています。
:::

この仕組みを一般の法$q \in \mathbb{N}$に対して厳密に定式化し、証明しよう。

<a id="thm-33-1"></a>
> **定理 33.1（非実ディリクレ指標の特徴づけと$L(1, \chi) \ne 0$）**
> $q \in \mathbb{N}$とし、$\chi \bmod q$を法$q$のディリクレ指標とする。
>
> 1. **非実指標と$\chi^2 \ne \chi_0$の同値性**
>    各$n \in \mathbb{Z}$に対して$\chi^2(n) := \chi(n)^2$および$\overline{\chi}(n) := \overline{\chi(n)}$と定めると、$\chi^2$と$\overline{\chi}$はいずれも法$q$のディリクレ指標である。また、次の$3$つの条件は互いに同値である。
>
>    - (a) $\chi$は**非実指標**である（ある$n \in \mathbb{Z}$に対して$\chi(n) \notin \mathbb{R}$となる）。
>    - (b) $\overline{\chi} \ne \chi$。
>    - (c) $\chi^2 \ne \chi_0$。
> 2. **実半直線$s > 1$上の$3$-$4$-$1$積不等式**
>    任意の実数$s > 1$および任意の法$q$のディリクレ指標$\chi$（実指標であってもよい）に対して、
>
>    $$
>    L(s, \chi_0)^3\,\bigl\lvert L(s, \chi)\bigr\rvert^4\,\bigl\lvert L(s, \chi^2)\bigr\rvert \ge 1
>    $$
>
>    が成り立つ。
> 3. **非実指標における非消滅**
>    $\chi$が法$q$の非実ディリクレ指標であるならば、$L(1, \chi) \ne 0$が成り立つ。

**証明.** **(1)** $\chi^2$と$\overline{\chi}$が周期$q$・完全乗法的性・$\gcd(n, q) > 1$で$0$・$\gcd(n, q) = 1$で非零という法$q$のディリクレ指標の条件（<!--ref:dirichlet-characters#def-32-2|第{n}章 定義 {n}.2-->[第32章 定義 32.2](./ch32-dirichlet-characters-and-l-functions.md#def-32-2)<!--/ref-->）を満たすことは、積と複素共役がそれぞれ乗法的であることから定義から順に確かめられる。

次に、$\gcd(n, q) > 1$を満たす整数$n$では常に$\chi(n) = 0 \in \mathbb{R}$であり、$\overline{\chi(n)} = 0 = \chi(n)$および$\chi^2(n) = 0 = \chi_0(n)$が成り立つ。他方、$\gcd(n, q) = 1$のときは<!--ref:dirichlet-characters#lem-32-1|第{n}章 §{n}.1 補題 {n}.1-->[第32章 §32.1 補題 32.1](./ch32-dirichlet-characters-and-l-functions.md#lem-32-1)<!--/ref-->と<!--ref:dirichlet-characters#def-32-2|定義 {n}.2-->[定義 32.2](./ch32-dirichlet-characters-and-l-functions.md#def-32-2)<!--/ref-->より$\chi(n)^{\varphi(q)} = 1$（$q = 1$でも$\varphi(1) = 1$で成立）であるから、$\lvert\chi(n)\rvert = 1$であり、$\overline{\chi(n)} = \chi(n)^{-1}$かつ$\chi_0(n) = 1$が成り立つ。

絶対値$1$の複素数$z \in \mathbb{C}$（$\lvert z\rvert = 1$）に対しては、$\overline{z} = z^{-1}$ゆえ

$$
z \in \mathbb{R}
\iff \overline{z} = z
\iff z^{-1} = z
\iff z^2 = 1
$$

が成り立つ。これをすべての$\gcd(n, q) = 1$なる$n$について$z = \chi(n)$へ適用して否定をとれば、(a)「ある$n$で$\chi(n) \notin \mathbb{R}$」、(b)「ある$n$で$\overline{\chi(n)} \ne \chi(n)$」、(c)「ある$n$で$\chi^2(n) \ne \chi_0(n)$」の$3$条件が互いに同値であることが示される。

**(2)** 実数$s > 1$を固定する。$p \in \mathcal{P}$について、$p \mid q$ならばすべての指標で$\chi_0(p) = \chi(p) = \chi^2(p) = 0$である。一方、$p \nmid q$ならば$\lvert\chi(p)\rvert = 1$ゆえある実数$\theta_p \in \mathbb{R}$をとって$\chi(p) = e^{i\theta_p}$と書ける。このとき任意の$k \in \mathbb{N}$に対して

$$
\begin{aligned}
\chi_0(p)^k &= 1, \\
\operatorname{Re}\bigl(\chi(p)^k\bigr) &= \operatorname{Re}\bigl(e^{ik\theta_p}\bigr) = \cos(k\theta_p), \\
\operatorname{Re}\bigl(\chi^2(p)^k\bigr) &= \operatorname{Re}\bigl(e^{2ik\theta_p}\bigr) = \cos(2k\theta_p)
\end{aligned}
$$

が成り立つ。<!--ref:dirichlet-characters#prop-32-2|第{n}章 命題 {n}.2-->[第32章 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref--> (3)の級数表示$\log L(s, \psi) = \sum_{p \in \mathcal{P}}\sum_{k=1}^\infty \frac{\psi(p)^k}{k p^{ks}}$は$s > 1$で絶対収束するので実部と和を交換でき、<!--ref:pnt#lem-25-1|第{n}章 §{n}.1 補題 {n}.1-->[第25章 §25.1 補題 25.1](./ch25-pnt-and-classical-wall.md#lem-25-1)<!--/ref--> (1)（$3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0$）より

$$
\begin{aligned}
&3\log L(s, \chi_0) + 4\operatorname{Re}\log L(s, \chi) + \operatorname{Re}\log L(s, \chi^2) \\
&\quad = \sum_{p \nmid q}\sum_{k=1}^\infty \frac{3 + 4\cos(k\theta_p) + \cos(2k\theta_p)}{k\,p^{ks}} \ge 0
\end{aligned}
$$

を得る。

実数$s > 1$では$\log L(s, \chi_0) \in \mathbb{R}$かつ$\exp\bigl(\log L(s, \psi)\bigr) = L(s, \psi)$（<!--ref:dirichlet-characters#prop-32-2|第{n}章 命題 {n}.2-->[第32章 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref--> (3)）が成り立つため、<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref--> (2)の公式$\lvert e^z\rvert = e^{\operatorname{Re} z}$と$e^x$の単調増加性から、両辺の指数関数をとれば

$$
\begin{aligned}
L(s, \chi_0)^3\,\bigl\lvert L(s, \chi)\bigr\rvert^4\,\bigl\lvert L(s, \chi^2)\bigr\rvert
&= \exp\bigl(3\log L(s, \chi_0) + 4\operatorname{Re}\log L(s, \chi) + \operatorname{Re}\log L(s, \chi^2)\bigr) \\
&\ge e^0 = 1
\end{aligned}
$$

が証明される。

**(3)** $\chi$を法$q$の非実指標とする。$\chi_0$は実数値のみをとるため$\chi \ne \chi_0$であり、さらに(1)の同値性から**$\chi^2 \ne \chi_0$**である。背理法により$L(1, \chi) = 0$と仮定して矛盾を導こう。

<!--ref:dirichlet-characters#thm-32-3|第{n}章 定理 {n}.3-->[第32章 定理 32.3](./ch32-dirichlet-characters-and-l-functions.md#thm-32-3)<!--/ref--> (1)により、$\chi \ne \chi_0$と$\chi^2 \ne \chi_0$の双方が開半平面$\operatorname{Re}(s) > 0$で正則である。とくに$s = 1$で$L(s, \chi)$は微分可能であり、$L(1, \chi) = 0$の仮定のもとで

$$
\lim_{s \to 1+}\frac{L(s, \chi)}{s - 1} = \lim_{s \to 1+}\frac{L(s, \chi) - L(1, \chi)}{s - 1} = L'(1, \chi) \in \mathbb{C}
$$

および連続性から$\lim_{s \to 1+} L(s, \chi^2) = L(1, \chi^2) \in \mathbb{C}$が有限値として存在する。一方、主指標に対しては<!--ref:dirichlet-characters#thm-32-3|第{n}章 定理 {n}.3-->[第32章 定理 32.3](./ch32-dirichlet-characters-and-l-functions.md#thm-32-3)<!--/ref--> (2)より$\lim_{s \to 1+}(s - 1)L(s, \chi_0) = \frac{\varphi(q)}{q}$が成り立つ。

ここで実数$s > 1$に対して(2)の不等式を整理すると、$s - 1 > 0$ゆえ

$$
(s - 1)\cdot\bigl((s - 1)L(s, \chi_0)\bigr)^3\cdot\left\lvert\frac{L(s, \chi)}{s - 1}\right\rvert^4\cdot\bigl\lvert L(s, \chi^2)\bigr\rvert
= L(s, \chi_0)^3\,\bigl\lvert L(s, \chi)\bigr\rvert^4\,\bigl\lvert L(s, \chi^2)\bigr\rvert \ge 1
$$

となる。左辺の$4$つの因子のうち、$(s - 1)$は$s \to 1+$で$0$に収束し、残る$3$つの因子はいずれも有限極限（$\bigl(\frac{\varphi(q)}{q}\bigr)^3$、$\lvert L'(1, \chi)\rvert^4$、$\lvert L(1, \chi^2)\rvert$）に収束する。したがって左辺全体は$s \to 1+$で$0$に収束し、$0 \ge 1$という矛盾が生じる。よって$L(1, \chi) \ne 0$である。$\blacksquare$

なぜこの論証は**実非主指標**では止まってしまうのだろうか。その理由は<!--ref:primes-in-progressions#thm-33-1|定理 {n}.1-->[定理 33.1](#thm-33-1)<!--/ref--> (1)の対偶にある。$\chi$が実非主指標（すなわち$\chi \ne \chi_0$かつすべての$n$で$\chi(n) \in \{0, 1, -1\}$）であるとき、$\chi^2 = \chi_0$が成り立ってしまう。

すると(2)の左辺の第$3$因子$L(s, \chi^2)$は$L(s, \chi_0)$に一致し、やはり$s = 1$に$1$位の極を持つ。したがって$L(s, \chi_0)^3 \lvert L(s, \chi)\rvert^4 L(s, \chi_0) = L(s, \chi_0)^4 \lvert L(s, \chi)\rvert^4$の形になり、仮に$L(1, \chi) = 0$（$1$位の零点）が起きたとしても、$(s - 1)^{-4}\cdot(s - 1)^4 = 1$と極の位数と零点の位数が相殺し、有限の非零定数に収束し得るため矛盾が起きないのである<!--mn:mn-33-4-->。

::: margin mn-33-4 | 実指標における相殺 | 有限の非零定数に収束し得るため
実指標のもう$1$つの見方として、法$q$の全指標を掛け合わせた積$P_q(s) := \prod_{\psi \bmod q} L(s, \psi) \ge 1$（$s > 1$）を使う方法があります（<!--ex:primes-in-progressions#exr-33-1|問題 {n}.1-->[問題 33.1](../exercises/ex33.md#exr-33-1)<!--/ex-->）。非実指標$\chi$で$L(1, \chi) = 0$なら共役$\overline{\chi} \ne \chi$も$L(1, \overline{\chi}) = 0$となるため、$2$つの零点が主指標$\chi_0$の$1$位の極を打ち消して余りあるのに対し、実指標では$\overline{\chi} = \chi$と自分自身に重なるため、やはり$1$対$1$の相殺が起きてしまいます。
:::

実非主指標の非消滅は、この対称性の壁を乗り越える別の仕掛けを必要とする。それが次節のテーマである。

---

<a id="sec-33-3"></a>
## §33.3 実非主指標での非消滅

::: prereq
### 算術の基本定理・定数関数$\mathbf{1}$・ディリクレ畳み込み | <!--ref:arithmetic-abel#thm-1-1|第{n}章 §{n}.1 定理 {n}.1-->[第1章 §1.1 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->・<!--ref:arithmetic-abel#def-1-2|§{n}.2 定義 {n}.2-->[§1.2 定義 1.2](./ch01-arithmetic-and-abel-summation.md#def-1-2)<!--/ref-->・<!--ref:arithmetic-abel#def-1-3|定義 {n}.3-->[定義 1.3](./ch01-arithmetic-and-abel-summation.md#def-1-3)<!--/ref-->
素因数分解の一意性、定数関数$\mathbf{1}(n) = 1$、およびディリクレ畳み込み$(f * g)(n) = \sum_{d \mid n} f(d)g(n/d)$。

### ディリクレ級数の積公式・乗法的関数・調和級数の発散 | <!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->・<!--ref:zeta-euler#thm-3-2|§{n}.2 定理 {n}.2-->[§3.2 定理 3.2](./ch03-zeta-and-euler-product.md#thm-3-2)<!--/ref-->・<!--ref:zeta-euler#def-3-2|§{n}.3 定義 {n}.2-->[§3.3 定義 3.2](./ch03-zeta-and-euler-product.md#def-3-2)<!--/ref-->
$\sum_{n=1}^\infty n^{-1} = \infty$、絶対収束ディリクレ級数の畳み込み積公式、および乗法的関数の定義。

### べき級数・一致の定理・$\zeta(s)$の$\Omega_+$接続・除去可能特異点 | <!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|§{n}.4 定理 {n}.5-->[§7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->
正則関数のテイラー展開（零点での因数分解$(s - s_0)h(s)$）、一致の定理、および$(s - 1)\zeta(s)$の$\operatorname{Re}(s) > 0$上の正則性。

### 非負係数ディリクレ級数の収束軸とランダウの定理 | <!--ref:smoothed-reduction#def-31-1|第{n}章 §{n}.1 定義 {n}.1-->[第31章 §31.1 定義 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#def-31-1)<!--/ref-->・<!--ref:smoothed-reduction#thm-31-1|定理 {n}.1-->[定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref-->
非負係数ディリクレ級数の収束軸$\sigma_c$の定義、および$\sigma_c \in \mathbb{R}$が有限のとき和関数は実点$s = \sigma_c$のいかなる近傍へも正則延長できないというランダウの定理。

### ディリクレ$L$関数の正則接続 | <!--ref:dirichlet-characters#prop-32-2|第{n}章 §{n}.4 命題 {n}.2-->[第32章 §32.4 命題 32.2](./ch32-dirichlet-characters-and-l-functions.md#prop-32-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-32-3|§{n}.5 定理 {n}.3-->[§32.5 定理 32.3](./ch32-dirichlet-characters-and-l-functions.md#thm-32-3)<!--/ref-->
$\operatorname{Re}(s) > 1$上の絶対収束級数と$\chi \ne \chi_0$の$\operatorname{Re}(s) > 0$上の正則性。
:::

実非主指標$\chi \bmod q$（$\chi \ne \chi_0$、値は$\{0, 1, -1\}$）で$L(1, \chi) = 0$という事態を排除するには、極の性質ではなく**係数の非負性**から制約を引き出す発想に転じる。注目するのは、主指標との積$L(s, \chi_0)L(s, \chi)$ではなく、リーマンゼータ関数$\zeta(s)$との積

$$
F(s) := \zeta(s)L(s, \chi)
$$

である。

もし万一$L(1, \chi) = 0$が起きたとすると、$\zeta(s)$が$s = 1$に持つ$1$位の極と$L(s, \chi)$の$s = 1$の零点が打ち消し合い、積$\zeta(s)L(s, \chi)$は右半平面$\operatorname{Re}(s) > 0$全体で極を$1$つも持たない正則関数になってしまう。では、この積$F(s)$をディリクレ級数$\sum_{n=1}^\infty f(n)n^{-s}$に展開したとき、係数$f(n)$はどのような姿をしているだろうか。

ここで$\zeta(s)$の係数は主指標$\chi_0$ではなく、すべての$n \in \mathbb{N}$に対して$\mathbf{1}(n) = 1$をとる定数関数$\mathbf{1}$であることに注意したい。したがって係数関数$f$は**$f := \mathbf{1} * \chi$**、すなわち

$$
f(n) := (\mathbf{1} * \chi)(n) = \sum_{d \mid n} \chi(d) \qquad (n \in \mathbb{N})
$$

で与えられる。<!--ex:dirichlet-characters#exr-32-3|第{n}章 問題 {n}.3-->[第32章 問題 32.3](../exercises/ex32.md#exr-32-3)<!--/ex--> (2)では奇素数法の二次指標についてこの畳み込みを観察したが、一般の法$q$の実指標$\chi$でも同じ非負性が成り立つかを、まず法$q = 4$の実指標$\chi_4$について小さな自然数$n$で手計算してみよう。

| $n$ | 約数$d \mid n$ | $\chi_4(d)$の並び | $f(n) = \sum_{d \mid n}\chi_4(d)$ | 備考 |
| :--- | :--- | :--- | :--- | :--- |
| $1$ | $1$ | $1$ | $1$ | 平方数 $1^2$ |
| $2$ | $1, 2$ | $1, 0$ | $1$ | $2 \mid 4$ の冪 |
| $3$ | $1, 3$ | $1, -1$ | $0$ | $\chi_4(3) = -1$ |
| $4$ | $1, 2, 4$ | $1, 0, 0$ | $1$ | 平方数 $2^2$（$2 \mid 4$ の冪） |
| $5$ | $1, 5$ | $1, 1$ | $2$ | $\chi_4(5) = +1$ |
| $6$ | $1, 2, 3, 6$ | $1, 0, -1, 0$ | $0$ | $2 \cdot 3$ |
| $8$ | $1, 2, 4, 8$ | $1, 0, 0, 0$ | $1$ | $2 \mid 4$ の冪 |
| $9$ | $1, 3, 9$ | $1, -1, 1$ | $1$ | 平方数 $3^2$ |
| $12$ | $1, 2, 3, 4, 6, 12$ | $1, 0, -1, 0, 0, 0$ | $0$ | $4 \cdot 3$ |
| $16$ | $1, 2, 4, 8, 16$ | $1, 0, 0, 0, 0$ | $1$ | 平方数 $4^2$ |
| $25$ | $1, 5, 25$ | $1, 1, 1$ | $3$ | 平方数 $5^2$ |

この表には$2$つの重要な事実がはっきりと現れている。第$1$に、法$4$を割り切る素数$p = 2$では$\chi_4(2^j) = 0$（$j \ge 1$）であっても、$d = 1$の項$\chi_4(1) = 1$が必ず残るため、**$f(2^k) = 1$**となって$0$には潰れない。第$2$に、$\chi_4(3) = -1$となる素数$p = 3$でも偶数乗の$9 = 3^2$では$1 - 1 + 1 = 1$と正に戻り、表のすべての$n$で**$f(n) \ge 0$**となり、しかもすべての平方数$n = m^2$では**$f(m^2) \ge 1$**と常に正の下界で抑えられている<!--mn:mn-33-5-->。

::: margin mn-33-5 | 定数関数との畳み込みを使う理由 | 常に正の下界で抑えられている
もし$\mathbf{1}$の代わりに主指標$\chi_0$を使って$L(s, \chi_0)L(s, \chi)$を考えると、$p \mid q$で$\chi_0(p^k) = \chi(p^k) = 0$（$k \ge 1$）となるため$(\chi_0 * \chi)(p^k) = 0$になります。それでも$\gcd(m, q) = 1$の平方数和$\sum_{\gcd(m, q)=1} 1/m = \infty$から同様の収束軸下界は作れますが、$\mathbf{1} * \chi$ではすべての素数$p \mid q$のオイラー因子が$(1 - p^{-s})^{-1}\cdot 1 = \sum_{k=0}^\infty p^{-ks}$となって$f(p^k) = 1$となり、全平方数$m^2$で一様に$f(m^2) \ge 1$が保たれます。
:::

この$2$つの性質は、一般の法$q$の任意の実指標$\chi$に対してそのまま成り立ち、$\sum_{n=1}^\infty f(n)n^{-s}$の収束軸$\sigma_c$を$\frac{1}{2} \le \sigma_c \le 1$の有限区間に閉じ込める。

<a id="lem-33-2"></a>
> **補題 33.2（実指標に対する$\mathbf{1} * \chi$の非負性・平方数下界と収束軸）**
> $q \in \mathbb{N}$とし、$\chi \bmod q$を実ディリクレ指標（すべての$n \in \mathbb{Z}$で$\chi(n) \in \{0, 1, -1\}$）とする。数論的関数$f := \mathbf{1} * \chi$（すなわち$f(n) := \sum_{d \mid n}\chi(d)$）に対して次が成り立つ。
>
> 1. **乗法性と素数冪での値**
>    $f$は乗法的関数であり、任意の素数$p \in \mathcal{P}$と整数$k \in \mathbb{N}$に対して
>
>    $$
>    f(p^k) = \sum_{j=0}^k \chi(p)^j
>    = \begin{cases}
>    1 & (p \mid q,\text{ すなわち }\chi(p) = 0), \\
>    k + 1 & (p \nmid q\text{ かつ }\chi(p) = 1), \\
>    1 & (p \nmid q,\ \chi(p) = -1\text{ かつ }k\text{ が偶数}), \\
>    0 & (p \nmid q,\ \chi(p) = -1\text{ かつ }k\text{ が奇数})
>    \end{cases}
>    $$
>
>    が成り立つ（また$f(1) = 1$である）。
> 2. **非負性と平方数での下界**
>    すべての$n \in \mathbb{N}$に対して$f(n) \ge 0$が成り立つ。さらにすべての平方数$n = m^2$（$m \in \mathbb{N}$）に対して$f(m^2) \ge 1$が成り立つ。
> 3. **積表示と収束軸の範囲**
>    ディリクレ級数$F(s) := \sum_{n=1}^\infty \frac{f(n)}{n^s}$は開半平面$\operatorname{Re}(s) > 1$上で絶対収束して正則関数を定め、$\operatorname{Re}(s) > 1$全体で
>
>    $$
>    F(s) = \zeta(s)L(s, \chi)
>    $$
>
>    を満たす。さらに<!--ref:smoothed-reduction#def-31-1|第{n}章 §{n}.1 定義 {n}.1-->[第31章 §31.1 定義 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#def-31-1)<!--/ref-->の意味における非負係数ディリクレ級数$F(s)$の収束軸$\sigma_c$は有限の実数であり、
>
>    $$
>    \frac{1}{2} \le \sigma_c \le 1
>    $$
>
>    を満たす。

**証明.** **(1)** 互いに素な自然数$m, n \in \mathbb{N}$（$\gcd(m, n) = 1$）をとる。<!--ref:arithmetic-abel#thm-1-1|第{n}章 §{n}.1 定理 {n}.1-->[第1章 §1.1 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->（算術の基本定理）により、$mn$の正の約数$d$は$m$の約数$d_1 \mid m$と$n$の約数$d_2 \mid n$の積$d = d_1 d_2$としてただ$1$通りに表され、その逆も成り立つ。$\chi$は完全乗法的（$\chi(d_1 d_2) = \chi(d_1)\chi(d_2)$）であるから、

$$
\begin{aligned}
f(mn)
&= \sum_{d \mid mn}\chi(d)
= \sum_{d_1 \mid m}\sum_{d_2 \mid n}\chi(d_1)\chi(d_2) \\
&= \left(\sum_{d_1 \mid m}\chi(d_1)\right)\left(\sum_{d_2 \mid n}\chi(d_2)\right)
= f(m)f(n)
\end{aligned}
$$

が成り立つ。また$f(1) = \chi(1) = 1 \ne 0$であるため、$f$は乗法的関数である（<!--ref:zeta-euler#def-3-2|第{n}章 定義 {n}.2-->[第3章 定義 3.2](./ch03-zeta-and-euler-product.md#def-3-2)<!--/ref-->）。

次に$p \in \mathcal{P}$と$k \in \mathbb{N}$に対して、$p^k$の正の約数は$1, p, p^2, \dots, p^k$のみである。$\chi(p^j) = \chi(p)^j$（$j \ge 1$、かつ$j = 0$のときは$\chi(1) = 1$）であるから、規約$0^0 := 1$のもとで$f(p^k) = \sum_{j=0}^k \chi(p)^j$となる。$p \mid q$のときは$\chi(p) = 0$より$j = 0$の項$1$のみが残り$f(p^k) = 1$となる（$L(s, \chi)$のオイラー積でも$p \mid q$の局所因子は$1$であり、$\zeta(s)$の局所因子$(1 - p^{-s})^{-1} = \sum_{k=0}^\infty p^{-ks}$だけがそのまま残る）。$p \nmid q$では$\chi(p) \in \{1, -1\}$であり、$\chi(p) = 1$なら$k + 1$個すべての項が$1$ゆえ$k + 1$、$\chi(p) = -1$なら$(-1)^j$の和が$k$の偶奇に応じて$1$または$0$となる。

**(2)** 任意の$n \in \mathbb{N}$をとり、素因数分解を$n = \prod_{p \mid n} p^{\nu_p(n)}$とする。各素数冪$p^{\nu_p(n)}$は互いに素であるため、$f$の乗法性より

$$
f(n) = \prod_{p \mid n} f\bigl(p^{\nu_p(n)}\bigr)
$$

である（$n = 1$では空積$1$）。(1)によりすべての素数冪因子$f(p^k)$が$0$以上であるから、積$f(n)$も$0$以上となる。さらに$n = m^2$（$m \in \mathbb{N}$）のときは、すべての素数$p$で指数$\nu_p(m^2) = 2\nu_p(m)$が**偶数**になる。(1)より偶数乗の素数冪$p^{2r}$（$r \ge 1$）では$\chi(p) = 0, 1, -1$のいずれの場合も$f(p^{2r}) \ge 1$が成り立つため、すべての因子が$1$以上となり$f(m^2) \ge 1$が従う。

**(3)** まず任意の実数$\sigma_0 > 1$で$\sum_{n=1}^\infty n^{-\sigma_0} < \infty$かつ$\sum_{n=1}^\infty \lvert\chi(n)\rvert n^{-\sigma_0} \le \sum_{n=1}^\infty n^{-\sigma_0} < \infty$である。よって実数$s = \sigma_0 > 1$では<!--ref:zeta-euler#thm-3-2|第{n}章 §{n}.2 定理 {n}.2-->[第3章 §3.2 定理 3.2](./ch03-zeta-and-euler-product.md#thm-3-2)<!--/ref--> (2)（畳み込み積公式）を適用でき、級数$F(\sigma_0) = \sum_{n=1}^\infty \frac{(\mathbf{1} * \chi)(n)}{n^{\sigma_0}}$は絶対収束して$F(\sigma_0) = \zeta(\sigma_0)L(\sigma_0, \chi)$を満たす。

任意の実数$\sigma_0 > 1$で$F(s)$が絶対収束するため、<!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)により$F(s)$は$\operatorname{Re}(s) > 1$全体で絶対収束し正則な関数を定める。他方、$\zeta(s)L(s, \chi)$も$\operatorname{Re}(s) > 1$で正則であり、実区間$(1, \infty)$上で$F(s) = \zeta(s)L(s, \chi)$に一致するから、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって$\operatorname{Re}(s) > 1$全体で$F(s) = \zeta(s)L(s, \chi)$が成り立つ。

最後に収束軸$\sigma_c$の範囲を定める。任意の実数$s > 1$で$F(s)$は収束するため、<!--ref:smoothed-reduction#def-31-1|第{n}章 定義 {n}.1-->[第31章 定義 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#def-31-1)<!--/ref-->により$\sigma_c \le 1$である。一方、実数$s = \frac{1}{2}$における部分和を下から評価しよう。任意の整数$M \in \mathbb{N}$に対し、$1 \le m \le M$を満たす平方数$n = m^2$はすべて$1 \le n \le M^2$に含まれる。$f(n) \ge 0$と$f(m^2) \ge 1$（(2)）を用いると、

$$
\sum_{n=1}^{M^2} \frac{f(n)}{n^{1/2}}
\ge \sum_{m=1}^M \frac{f(m^2)}{(m^2)^{1/2}}
\ge \sum_{m=1}^M \frac{1}{m}
$$

が成り立つ。<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref--> (1)により調和級数$\sum_{m=1}^M \frac{1}{m}$は$M \to \infty$で$+\infty$へ発散するため、$\sum_{n=1}^\infty f(n)n^{-1/2}$は発散する。したがって収束軸の定義より$\sigma_c \ge \frac{1}{2}$でなければならず、あわせて$\frac{1}{2} \le \sigma_c \le 1$が確定する。$\blacksquare$

ここで準備はすべて整った。<!--ref:smoothed-reduction#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref--> (1)（ランダウの定理）の主張を正確に思い起こそう。同定理が保証するのは、**「非負係数ディリクレ級数の収束軸$\sigma_c$が有限の実数であるとき、その和関数は実点$s = \sigma_c$を含むいかなる開近傍上へも正則に延長できない（$s = \sigma_c$は特異点である）」**という事実である。境界点$s = \sigma_c$での発散や極の存在までを保証するわけではないが、「開半平面$\operatorname{Re}(s) > 0$全体で正則になってしまう」という事態との衝突によって、極の消失を一撃で排除できる。

<a id="prop-33-2"></a>
> **命題 33.2（実非主指標および一般の非主指標に対する$L(1, \chi) \ne 0$）**
> 1. **実非主指標に対する非消滅と正値性**
>    $q \in \mathbb{N}$とし、$\chi \bmod q$を実非主ディリクレ指標（$\chi \ne \chi_0$かつすべての$n \in \mathbb{Z}$で$\chi(n) \in \{0, 1, -1\}$）とする。このとき
>
>    $$
>    L(1, \chi) > 0
>    $$
>
>    が成り立つ（とくに$L(1, \chi) \ne 0$である）。
> 2. **すべての非主指標に対する非消滅**
>    任意の$q \in \mathbb{N}$と任意の非主ディリクレ指標$\chi \bmod q$（$\chi \ne \chi_0$）に対して、$L(1, \chi) \ne 0$が成り立つ。

**証明.** **(1)** 背理法により$L(1, \chi) = 0$と仮定して矛盾を導く。

まず<!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (3)により、$g_0(s) := (s - 1)\zeta(s)$（$s = 1$では値$1$で補完したもの）は開半平面$\Omega_0 := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$全体で正則な関数である。一方、$\chi \ne \chi_0$に対して<!--ref:dirichlet-characters#thm-32-3|第{n}章 定理 {n}.3-->[第32章 定理 32.3](./ch32-dirichlet-characters-and-l-functions.md#thm-32-3)<!--/ref--> (1)より$L(s, \chi)$は$\Omega_0$全体で正則である。

いま$L(1, \chi) = 0$と仮定しているので、<!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (1)（べき級数展開）を点$s = 1$の周りの開円板$D(1, 1) \subset \Omega_0$に適用すると、定数項が$L(1, \chi) = 0$であるから

$$
L(s, \chi) = \sum_{k=1}^\infty c_k (s - 1)^k = (s - 1)\sum_{k=1}^\infty c_k (s - 1)^{k-1} \qquad (s \in D(1, 1))
$$

と表される（$c_1 = L'(1, \chi)$）。したがって

$$
h_\chi(s) := \begin{cases}
\dfrac{L(s, \chi)}{s - 1} & (s \in \Omega_0 \setminus \{1\}), \\[1.2ex]
L'(1, \chi) & (s = 1)
\end{cases}
$$

と定めると、$h_\chi$は$s = 1$で除去可能特異点（<!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (1)）を補完した形で$\Omega_0$全体で正則な関数になる。

そこで積関数

$$
G(s) := g_0(s)h_\chi(s) \qquad (s \in \Omega_0)
$$

を考える。$G$は$\Omega_0 = \{\operatorname{Re}(s) > 0\}$上の正則関数であり、$\operatorname{Re}(s) > 1$においては$(s - 1)$が約分されて<!--ref:primes-in-progressions#lem-33-2|補題 {n}.2-->[補題 33.2](#lem-33-2)<!--/ref--> (3)の$F(s)$と一致する：

$$
G(s) = (s - 1)\zeta(s)\cdot\frac{L(s, \chi)}{s - 1} = \zeta(s)L(s, \chi) = F(s) \qquad (\operatorname{Re}(s) > 1).
$$

ところが<!--ref:primes-in-progressions#lem-33-2|補題 {n}.2-->[補題 33.2](#lem-33-2)<!--/ref--> (3)により、非負係数ディリクレ級数$F(s) = \sum_{n=1}^\infty \frac{f(n)}{n^s}$の収束軸$\sigma_c$は$\frac{1}{2} \le \sigma_c \le 1$を満たす有限の実数である。とくに$\sigma_c \ge \frac{1}{2} > 0$であるため、点$s = \sigma_c$を中心とする開円板$D(\sigma_c, \frac{1}{4})$は開半平面$\Omega_0 = \{\operatorname{Re}(s) > 0\}$に含まれる。したがって$G$は$F$を点$s = \sigma_c$の開近傍$D(\sigma_c, \frac{1}{4})$上へ（さらには$\Omega_0$全体へ）正則に延長していることになる<!--mn:mn-33-6-->。

::: margin mn-33-6 | ランダウの定理の適用 | 正則に延長していることになる
ここでの論点は「$F(s)$の収束軸$\sigma_c$の具体的な値が$\frac{1}{2}$か$1$かを決める」ことではなく、「$\sigma_c$が$\frac{1}{2}$以上$1$以下のどこにあるとしても、$s = \sigma_c$は$\operatorname{Re}(s) > 0$の内点になる」という点です。そのため$G(s)$の$\operatorname{Re}(s) > 0$全体での正則性だけで、実点$s = \sigma_c$における特異点の存在と矛盾します。
:::

これは、非負係数のディリクレ級数は有限の収束軸上の実点$s = \sigma_c$に必ず特異点を持つという<!--ref:smoothed-reduction#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref--> (1)（ランダウの定理、[`[Lan1905]`](../references/bibliography.md#bib-lan1905) p. 536）に反する。よって$L(1, \chi) \ne 0$が証明された。

さらに、任意の実数$s > 1$では$\chi(n) \in \mathbb{R}$より正則対数級数$\log L(s, \chi) = \sum_{p}\sum_{k=1}^\infty \frac{\chi(p)^k}{k p^{ks}}$が実数値をとるため、$L(s, \chi) = \exp\bigl(\log L(s, \chi)\bigr) > 0$である。<!--ref:dirichlet-characters#thm-32-3|第{n}章 定理 {n}.3-->[第32章 定理 32.3](./ch32-dirichlet-characters-and-l-functions.md#thm-32-3)<!--/ref--> (1)により$L(s, \chi)$は$s = 1$で連続であるため、$L(1, \chi) = \lim_{s \to 1+} L(s, \chi) \ge 0$となり、いま示した$L(1, \chi) \ne 0$と合わせて$L(1, \chi) > 0$が従う。

**(2)** 法$q$の任意の非主指標$\chi \ne \chi_0$は、非実指標であるか、実非主指標であるかのいずれかである。非実指標の場合は<!--ref:primes-in-progressions#thm-33-1|定理 {n}.1-->[定理 33.1](#thm-33-1)<!--/ref--> (3)により、実非主指標の場合は(1)により、いずれの場合も$L(1, \chi) \ne 0$が成り立つ。$\blacksquare$

なお、出典の位置づけを正確に記しておこう。**エドムント・ランダウ**（Edmund Landau）の1905年論文[`[Lan1905]`](../references/bibliography.md#bib-lan1905)（p. 536；著者自身の後年の著書[`[Lan1909]`](../references/bibliography.md#bib-lan1909)等でもこの1905年論文のp. 536が参照されている）は、非負係数のディリクレ級数が有限の収束軸上の実点に特異点を持つという一般定理（<!--ref:smoothed-reduction#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref--> (1)）を与える原典であり、本節で行った$L(1, \chi) \ne 0$の論証は、その一般定理を$\mathbf{1} * \chi$へ応用した現代的な証明である（[`[Lan1905]`](../references/bibliography.md#bib-lan1905)の原文にこのままの形の$L(1, \chi) \ne 0$証明が掲載されていると主張するものではない）。

---

<a id="sec-33-4"></a>
## §33.4 算術級数定理とディリクレ密度

::: prereq
### 素数の定義・メルテンス評価・素数定理 | <!--ref:preface#def-0-1|{label} §{n}.1 定義 {n}.1-->[序文 §0.1 定義 0.1](./ch00-preface.md#def-0-1)<!--/ref-->・<!--ref:prime-map#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-chebyshev-and-prime-error.md#thm-2-3)<!--/ref-->・<!--ref:pnt#thm-25-2|第{n}章 §{n}.2 定理 {n}.2-->[第25章 §25.2 定理 25.2](./ch25-pnt-and-classical-wall.md#thm-25-2)<!--/ref-->
素数の集合$\mathcal{P}$、計数関数$\pi(x)$、および素数定理$\pi(x) \sim \frac{x}{\log x}$。

### ゼータ級数の積分比較と$\log\zeta(s)$ | <!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->・<!--ref:zeta-wall#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-log-derivative-and-real-wall.md#thm-4-1)<!--/ref-->
$\zeta(s) = \frac{1}{s-1} + O(1)$および実数$s > 1$での$\log\zeta(s) = \sum_{p}\sum_{k=1}^\infty \frac{1}{k p^{ks}}$。

### 素数和の指標平均・局所対数・非消滅 | <!--ref:primes-in-progressions#prop-33-1|§{n}.1 命題 {n}.1-->[§33.1 命題 33.1](#prop-33-1)<!--/ref-->・<!--ref:primes-in-progressions#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref-->・<!--ref:primes-in-progressions#prop-33-2|§{n}.3 命題 {n}.2-->[§33.3 命題 33.2](#prop-33-2)<!--/ref-->
$\operatorname{Re}(s) > 1$上の素数和指標分解、$L(1, \chi) \ne 0$（すべての$\chi \ne \chi_0$）のもとでの$s \in (1, 2]$有界性、および主指標$\chi_0$の$\log\frac{1}{s - 1} + O_q(1)$挙動。
:::

これで<!--ref:primes-in-progressions#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref-->、<!--ref:primes-in-progressions#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref-->、そしてすべての非主指標で$L(1, \chi) \ne 0$を保証する<!--ref:primes-in-progressions#prop-33-2|命題 {n}.2-->[命題 33.2](#prop-33-2)<!--/ref-->が揃った。本節ではこれらを結合してディリクレの算術級数定理を完結させるとともに、素数部分集合の「割合」を測る$2$つの尺度——**ディリクレ密度**と**自然密度**——の違いを厳密に定式化する。

素数の集合$\mathcal{P}$の部分集合$\mathcal{A} \subset \mathcal{P}$について、「素数全体の中で$\mathcal{A}$がどの程度の割合を占めるか」を測る素朴な方法は、$x$以下の個数比$\frac{\#\{p \in \mathcal{A} : p \le x\}}{\pi(x)}$の極限をとることである。一方、実数$s \to 1+$の解析的極限で得られるのは素数に重み$p^{-s}$を付けた比率である。この$2$つは名称が似ていても論理的に同値ではないため、最初から明確に区別して定義しよう。

<a id="def-33-1"></a>
> **定義 33.1（ディリクレ密度と素数全体に対する相対自然密度）**
> 素数全体の集合$\mathcal{P}$の部分集合$\mathcal{A} \subset \mathcal{P}$に対して、計数関数を$\pi_{\mathcal{A}}(x) := \#\{p \in \mathcal{A} : p \le x\}$と書く。とくに$q \in \mathbb{N}$と$a \in \mathbb{Z}$に対して
>
> $$
> \mathcal{P}(q, a) := \{p \in \mathcal{P} : p \equiv a \pmod q\}, \qquad \pi(x; q, a) := \pi_{\mathcal{P}(q, a)}(x)
> $$
>
> と定める。
>
> 1. **ディリクレ密度**（Dirichlet density）：極限
>
>    $$
>    \delta_{\mathrm{D}}(\mathcal{A}) := \lim_{s \to 1+} \frac{\displaystyle\sum_{p \in \mathcal{A}} \frac{1}{p^s}}{\displaystyle\sum_{p \in \mathcal{P}} \frac{1}{p^s}}
>    $$
>
>    が実数$s \to 1+$のもとで存在するとき、その値を$\mathcal{A}$の**ディリクレ密度**（または解析密度）という。
> 2. **素数全体に対する相対自然密度**（natural density in the primes）：極限
>
>    $$
>    \delta_{\mathrm{nat}}(\mathcal{A}) := \lim_{x \to \infty} \frac{\pi_{\mathcal{A}}(x)}{\pi(x)}
>    $$
>
>    が存在するとき、その値を$\mathcal{A}$の（素数全体に対する）**自然密度**という（自然数全体$\mathbb{N}$に対する自然密度$\lim_{x\to\infty} \frac{\pi_{\mathcal{A}}(x)}{x}$は素数定理$\pi(x) \sim \frac{x}{\log x}$より常に$0$になるため、素数の部分集合の比率比較には$\pi(x)$を分母にとる）。

ここで注意すべき点が$2$つある。第$1$に、分母の$\sum_{p \in \mathcal{P}} p^{-s}$は<!--ref:primes-in-progressions#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (1)と<!--ref:primes-in-progressions#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref--> (2)を$q = 1$に適用することで実数$s \in (1, 2]$上で$\sum_{p \in \mathcal{P}} p^{-s} = \log\frac{1}{s - 1} + O(1)$を満たすため、ディリクレ密度の定義式は極限$\lim_{s \to 1+}\frac{\sum_{p \in \mathcal{A}} p^{-s}}{\log\frac{1}{s - 1}}$に等しい。

第$2$に、相対自然密度$\delta_{\mathrm{nat}}(\mathcal{A})$が存在すればアーベルの部分和分によってディリクレ密度$\delta_{\mathrm{D}}(\mathcal{A})$も存在して同じ値に一致するが、逆の主張は一般には成り立たない<!--mn:mn-33-7-->（具体的な反例構成と片側含意の証明は<!--ex:primes-in-progressions#exr-33-4|問題 {n}.4-->[問題 33.4](../exercises/ex33.md#exr-33-4)<!--/ex-->で扱う）。さらに、本章の実数$s \to 1+$の解析だけから従うのは**ディリクレ密度**$\delta_{\mathrm{D}}(\mathcal{P}(q, a)) = \frac{1}{\varphi(q)}$までであり、相対自然密度$\lim_{x\to\infty}\frac{\pi(x; q, a)}{\pi(x)} = \frac{1}{\varphi(q)}$（算術級数の素数定理）を証明するには、直線$\operatorname{Re}(s) = 1$全体での無零点性$L(1 + it, \chi) \ne 0$（<!--ex:primes-in-progressions#exr-33-2|問題 {n}.2-->[問題 33.2](../exercises/ex33.md#exr-33-2)<!--/ex-->）と複素積分による評価が別途必要になる。

::: margin mn-33-7 | 密度概念の包含関係 | 逆の主張は一般には成り立たない
ディリクレ密度は$s \to 1+$における重み$p^{-s}$の平均をとるため、素数計数比$\pi_{\mathcal{A}}(x)/\pi(x)$が対数スケール$\log x$に沿ってゆっくり振動して極限を持たない集合に対しても収束して値を返すことがあります。したがってディリクレ密度の存在は自然密度の存在より真に弱い条件です。
:::

それでは、ディリクレの算術級数定理を次の定理として定式化し、証明しよう。

<a id="thm-33-2"></a>
> **定理 33.2（ディリクレの算術級数定理とディリクレ密度）**
> $q \in \mathbb{N}$、$a \in \mathbb{Z}$とする。
>
> 1. **互いに素の必要性（$\gcd(a, q) > 1$の場合）**
>    $d := \gcd(a, q) > 1$のとき、$\mathcal{P}(q, a)$は高々$1$個の素数しか含まない（$d$が素数かつ$d \equiv a \pmod q$のとき$\mathcal{P}(q, a) = \{d\}$、それ以外のときは$\mathcal{P}(q, a) = \emptyset$である）。とくに算術級数$p \equiv a \pmod q$に素数が無数に存在するためには$\gcd(a, q) = 1$が必要である。
> 2. **実数$s \in (1, 2]$における素数和の漸近展開（$\gcd(a, q) = 1$の場合）**
>    $\gcd(a, q) = 1$のとき、すべての実数$s \in (1, 2]$に対して
>
>    $$
>    \begin{aligned}
>    \sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p^s}
>    &= \frac{1}{\varphi(q)}\log\frac{1}{s - 1} + O_q(1), \\
>    \sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{\log p}{p^s}
>    &= \frac{1}{\varphi(q)(s - 1)} + O_q(1)
>    \end{aligned}
>    $$
>
>    が成り立つ。
> 3. **素数逆数和の発散・素数の無限性・ディリクレ密度**
>    $\gcd(a, q) = 1$のとき、
>
>    $$
>    \sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p} = +\infty
>    $$
>
>    が成り立ち、とくに$p \equiv a \pmod q$を満たす素数$p$は無数に存在する。さらに$\mathcal{P}(q, a)$のディリクレ密度が存在し、
>
>    $$
>    \delta_{\mathrm{D}}\bigl(\mathcal{P}(q, a)\bigr)
>    = \lim_{s \to 1+} \frac{\displaystyle\sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p^s}}{\displaystyle\sum_{p \in \mathcal{P}} \frac{1}{p^s}}
>    = \lim_{s \to 1+} \frac{\displaystyle\sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p^s}}{\displaystyle\sum_{\substack{p \in \mathcal{P} \\ p \nmid q}} \frac{1}{p^s}}
>    = \frac{1}{\varphi(q)}
>    $$
>
>    が成り立つ。すなわち、法$q$と互いに素な$\varphi(q)$個の既約剰余類はすべて等しいディリクレ密度$\frac{1}{\varphi(q)}$を持つ。

**証明.** **(1)** $d := \gcd(a, q) > 1$とし、$p \in \mathcal{P}(q, a)$とする。ある整数$k \in \mathbb{Z}$が存在して$p = a + kq$と書けるが、$d \mid a$かつ$d \mid q$であるから$d \mid p$となる。$p$は素数で$d > 1$であるから$p = d$に限られる（したがって$d$が素数でなければ$\mathcal{P}(q, a) = \emptyset$、$d$が素数ならば$d \equiv a \pmod q$ゆえ$\mathcal{P}(q, a) = \{d\}$となる）。いずれの場合も$\#\mathcal{P}(q, a) \le 1$である。

**(2)** $\gcd(a, q) = 1$とし、実数$s \in (1, 2]$を任意にとる。まず<!--ref:primes-in-progressions#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (1)の右辺を主指標$\chi_0$と非主指標$\chi \ne \chi_0$に分離する（$q = 1$のときは非主指標の和は空和$0$と解釈する）。$\overline{\chi_0(a)} = 1$であるから、

$$
\begin{aligned}
\sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p^s}
&= \frac{1}{\varphi(q)}\log L(s, \chi_0) \\
&\qquad + \frac{1}{\varphi(q)}\sum_{\substack{\chi \bmod q \\ \chi \ne \chi_0}} \overline{\chi(a)}\log L(s, \chi) - R_{\log}(s; q, a)
\end{aligned}
$$

となる。主指標項は<!--ref:primes-in-progressions#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref--> (2)より$\frac{1}{\varphi(q)}\log\frac{1}{s - 1} + O_q(1)$である。各非主指標$\chi \ne \chi_0$については、<!--ref:primes-in-progressions#prop-33-2|命題 {n}.2-->[命題 33.2](#prop-33-2)<!--/ref--> (2)により$L(1, \chi) \ne 0$が成り立つため、<!--ref:primes-in-progressions#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref--> (1)が適用でき、$s \in (1, 2]$上で$\log L(s, \chi) = O_{q, \chi}(1)$となる。さらに$\chi$の個数$\varphi(q) - 1$は$q$のみに依存する有限個であり、また<!--ref:primes-in-progressions#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (1)より$\lvert R_{\log}(s; q, a)\rvert \le 1$であるため、これら非主指標と誤差の総和は$O_q(1)$に収まる。よって第$1$式が成り立つ。

第$2$式も全く同様に、<!--ref:primes-in-progressions#prop-33-1|命題 {n}.1-->[命題 33.1](#prop-33-1)<!--/ref--> (2)で主指標と非主指標を分け、<!--ref:primes-in-progressions#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref--> (2)の$-\frac{L'(s, \chi_0)}{L(s, \chi_0)} = \frac{1}{s - 1} + O_q(1)$、<!--ref:primes-in-progressions#lem-33-1|補題 {n}.1-->[補題 33.1](#lem-33-1)<!--/ref--> (1)の$-\frac{L'(s, \chi)}{L(s, \chi)} = O_{q, \chi}(1)$（$L(1, \chi) \ne 0$による）、および$\lvert R_{\mathrm{dlog}}(s; q, a)\rvert \le 8$を組み合わせれば、$s \in (1, 2]$上で$\frac{1}{\varphi(q)(s - 1)} + O_q(1)$が得られる。

**(3)** ここでは**(2)の第$1$式（対数形式）**を用いる。もし仮に$\sum_{p \in \mathcal{P}(q, a)} \frac{1}{p} < \infty$であったと仮定しよう。すると任意の実数$s \in (1, 2]$に対して$p^{-s} \le p^{-1}$が成り立つため、

$$
\sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p^s}
\le \sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p} < \infty
$$

となり、左辺は$s \in (1, 2]$全体で上に有界になる。ところが(2)の第$1$式より、$s \to 1+$で$\frac{1}{\varphi(q)}\log\frac{1}{s - 1} + O_q(1) \to +\infty$となるため矛盾する。したがって$\sum_{p \in \mathcal{P}(q, a)} \frac{1}{p} = +\infty$であり、とくに和の項数が有限であることはできないから、$\mathcal{P}(q, a)$は無限集合である。

次にディリクレ密度を求める。(2)の第$1$式を$q = 1,\ a = 1$に適用すると、実数$s \in (1, 2]$上で

$$
\sum_{p \in \mathcal{P}} \frac{1}{p^s} = \log\frac{1}{s - 1} + O(1)
$$

が成り立つ。これと(2)の第$1$式から、$s \to 1+$で

$$
\frac{\displaystyle\sum_{p \equiv a \pmod q} \frac{1}{p^s}}{\displaystyle\sum_{p \in \mathcal{P}} \frac{1}{p^s}}
= \frac{\frac{1}{\varphi(q)}\log\frac{1}{s - 1} + O_q(1)}{\log\frac{1}{s - 1} + O(1)}
= \frac{\frac{1}{\varphi(q)} + \frac{O_q(1)}{\log\frac{1}{s - 1}}}{1 + \frac{O(1)}{\log\frac{1}{s - 1}}}
\xrightarrow{s \to 1+} \frac{1}{\varphi(q)}
$$

を得る。また$q$を割り切る素数$p \mid q$の個数は有限であるため、$0 \le \sum_{p \mid q} p^{-s} \le \sum_{p \mid q} 1 = O_q(1)$であり、$\sum_{p \nmid q} p^{-s} = \log\frac{1}{s - 1} + O_q(1)$が成り立つ。よって分母を$p \nmid q$に限った比も同じく$\frac{1}{\varphi(q)}$へ収束する。$\blacksquare$

ここで前章の素数レース（<!--ref:dirichlet-characters#fig-32-01|第{n}章 対話型図解 {n}.1-->[第32章 対話型図解 32.1](./ch32-dirichlet-characters-and-l-functions.md#fig-32-01)<!--/ref-->）と直結する$q = 4$および$q = 3$の場合を具体的に調べ、さらに$s \to 1+$の挙動を観察する対話型図解へ進もう。

法$q = 4$の実非主指標$\chi_4$（$\chi_4(1) = 1,\ \chi_4(3) = -1$、偶数で$0$）と法$q = 3$の実非主指標$\chi_3$（$\chi_3(1) = 1,\ \chi_3(2) = -1$、$3$の倍数で$0$）の$s = 1$における値$L(1, \chi_4)$と$L(1, \chi_3)$は、<!--ex:dirichlet-characters#exr-32-4|第{n}章 問題 {n}.4-->[第32章 問題 32.4](../exercises/ex32.md#exr-32-4)<!--/ex--> (1)で導いた通り初等的な定積分で厳密に計算できる。実際に部分和を積分で表して極限をとってみよう。

- **$q = 4$のとき**
  任意の$K \in \mathbb{N}$に対して$\int_0^1 x^{n-1}\,dx = \frac{1}{n}$と等比和の公式を用いると、

  $$
  \begin{aligned}
  \sum_{n=1}^{4K}\frac{\chi_4(n)}{n}
  &= \sum_{j=0}^{K-1}\left(\frac{1}{4j + 1} - \frac{1}{4j + 3}\right)
  = \int_0^1 \sum_{j=0}^{K-1}(x^{4j} - x^{4j+2})\,dx \\
  &= \int_0^1 (1 - x^2)\frac{1 - x^{4K}}{1 - x^4}\,dx
  = \int_0^1 \frac{1 - x^{4K}}{1 + x^2}\,dx
  \end{aligned}
  $$

  となる（被積分関数は連続関数に補完される）。$\left\lvert\int_0^1 \frac{x^{4K}}{1 + x^2}\,dx\right\rvert \le \int_0^1 x^{4K}\,dx = \frac{1}{4K + 1} \xrightarrow{K \to \infty} 0$であり、一般の$N = 4K + r$（$0 \le r \le 3$）と$\sum_{n=1}^{4K}$の差も$\frac{1}{4K + 1}$以下ゆえ、$K \to \infty$で

  $$
  L(1, \chi_4) = \int_0^1 \frac{dx}{1 + x^2} = \bigl[\arctan x\bigr]_0^1 = \frac{\pi}{4} \approx 0.785398
  $$

  を得る。
- **$q = 3$のとき**
  同様に任意の$K \in \mathbb{N}$に対して

  $$
  \begin{aligned}
  \sum_{n=1}^{3K}\frac{\chi_3(n)}{n}
  &= \sum_{j=0}^{K-1}\left(\frac{1}{3j + 1} - \frac{1}{3j + 2}\right)
  = \int_0^1 \sum_{j=0}^{K-1}(x^{3j} - x^{3j+1})\,dx \\
  &= \int_0^1 \frac{(1 - x)(1 - x^{3K})}{1 - x^3}\,dx
  = \int_0^1 \frac{1 - x^{3K}}{1 + x + x^2}\,dx
  \end{aligned}
  $$

  となる。誤差$\int_0^1 \frac{x^{3K}}{1 + x + x^2}\,dx \le \frac{1}{3K + 1} \to 0$より、平方完成$1 + x + x^2 = (x + \frac{1}{2})^2 + \frac{3}{4}$と置換$u = \frac{2}{\sqrt{3}}(x + \frac{1}{2})$から

  $$
  L(1, \chi_3) = \int_0^1 \frac{dx}{1 + x + x^2}
  = \left[\frac{2}{\sqrt{3}}\arctan\!\left(\frac{2x + 1}{\sqrt{3}}\right)\right]_0^1
  = \frac{2}{\sqrt{3}}\left(\frac{\pi}{3} - \frac{\pi}{6}\right)
  = \frac{\pi}{3\sqrt{3}} \approx 0.604600
  $$

  が求まる。これらはいずれも正の値であり、<!--ref:primes-in-progressions#prop-33-2|命題 {n}.2-->[命題 33.2](#prop-33-2)<!--/ref--> (1)の具体的な実例になっている。

次に、図解の右パネルで扱う**素数和の有限打切り$p \le N$と極限の順序**について、$q = 4,\ N = 100000$の実例を確認しておこう。$p \le 100000$の奇素数（$p \nmid 4$）を数えると、$p \equiv 1 \pmod 4$が$4783$個、$p \equiv 3 \pmod 4$（$-1$類）が$4808$個あり、単純な個数比では$-1$類は$\frac{4808}{4808 + 4783} \approx 50.13\%$となる。

ところが、同じ$p \le 100000$の素数にディリクレ密度と同じ重み$p^{-s}$を付けて$s = 1.0001$（$t = 4$）で比率を計算すると、$-1$類の割合は約$57.59\%$になる。さらに**有限の上限$N = 100000$を固定したまま$s \downarrow 1$と極限をとった比率**（すなわち$s = 1$での和$\sum_{p \le 100000} p^{-1}$の比）も未丸めで$0.57587354$、約$57.59\%$に留まり、理論上の極限$\frac{1}{2} = 50\%$と大きく隔たったまま近づかない<!--mn:mn-33-8-->。

::: margin mn-33-8 | 有限打切りで偏りが残る理由 | 大きく隔たったまま近づかない
最小の奇素数$p = 3 \equiv -1 \pmod 4$だけで重み$1/3 \approx 0.3333$を持ちますが、$100000$以下のすべての奇素数の逆数和$\sum_{3 \le p \le 100000} 1/p$はメルテンス評価（<!--ref:prime-map#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-chebyshev-and-prime-error.md#thm-2-3)<!--/ref-->）の通り$\log\log 100000$程度で非常にゆっくりしか増えないため、先頭の$p = 3$が与える偏りが有限の$N$を固定したままでは消えません。
:::

なぜこれほどの違いが生じるのだろうか。<!--ref:primes-in-progressions#thm-33-2|定理 {n}.2-->[定理 33.2](#thm-33-2)<!--/ref--> (3)のディリクレ密度$\frac{1}{2}$は、各$s > 1$を固定した状態で**先に$N \to \infty$**をとって無限級数$\sum_{p \equiv \pm 1 \pmod q} p^{-s}$を作り、**その後に$s \to 1+$**をとる二重極限

$$
\lim_{s \to 1+}\left(\lim_{N \to \infty}\frac{\sum_{p \le N,\, p \equiv \pm 1 \pmod q} p^{-s}}{\sum_{p \le N,\, p \nmid q} p^{-s}}\right) = \frac{1}{2}
$$

によって定まる。有限の$N$を固定したまま$s \downarrow 1$を先にとると、$\sum_{p \le N} p^{-1}$は有限和に留まって発散せず、最小の素数$p = 3$や$p = 5$の重みが固定されたまま残るため、極限$\frac{1}{2}$は保証されない。この極限順序の違いと$s \to 1+$での指標の振る舞いを、次の対話型図解仕様で整理する（本図解は現時点で**未実装**である）。

<a id="fig-33-01"></a>
::: figure fig-33-01 対話型図解 33.1：$s$が$1$に近づくときの指標と素数の重み（未実装）
1. **左パネルの比較**
   法$q \in \{4, 3\}$（非主実指標は$\chi(1) = 1,\ \chi(q - 1) = -1$、他は$0$）とスケール$t \in [0, 4]$（刻み$0.05$、初期値$t = 1$、$s = 1 + 10^{-t}$）を選び、上段左のグラフで横軸$t = \log_{10}\bigl(\frac{1}{s - 1}\bigr)$に対する非主$L(s, \chi)$部分和（$n = 1 \sim qK$、$K = 1000$周期、交代級数による打切り誤差$\le (qK + 1)^{-s}$）と正規化主指標$(s - 1)L(s, \chi_0)$（$\zeta(s)(1 - p_0^{-s})$に$M = 1000$までの和$+ \frac{M^{1-s}}{s-1}$を用い、$\zeta$近似誤差$\le M^{-s}$）、ならびに$s \to 1+$の理論極限水平線（$\frac{\pi}{4}, \frac{\pi}{3\sqrt{3}}$および$\frac{\varphi(q)}{q}$）を観察できる（発散する素の$L(s, \chi_0)$値は下段左カードに別掲）。
2. **右パネルの比率比較**
   上段右のグラフでは打切り上限$N \in \{100, 1000, 10000, 100000\}$を切り替え、$p \le N,\ p \nmid q$に限った$p \equiv 1 \pmod q$と$p \equiv -1 \pmod q$の両組における$\sum p^{-s}$の比率（分母は$2$組の和）と、真のディリクレ密度の目安水平線$\frac{1}{2}$を比較できる。下段には$q, t, N$の操作と真の式・近似誤差・比率を表示する。
3. **極限順序と精度の注意**
   真のディリクレ密度は$N \to \infty$が先・$s \to 1+$が後の極限であり、有限の$N$を固定したまま$s \downarrow 1$としても比率$\frac{1}{2}$は保証されない。また浮動小数の丸めとは別に、上記の積分・打切り誤差を超える有効桁は断言しない。なお図解の数値観察は直観の確認用であり、主張の証明は<!--ref:primes-in-progressions#thm-33-2|定理 {n}.2-->[定理 33.2](#thm-33-2)<!--/ref-->による（未実装；設計仕様は[fig-33-01 spec](../interactive/fig-33-01-l1-prime-weights/spec.md)）。
:::

::: tip ここを覚えておこう（後の章への伏線）：$L(s, \chi)$の関数等式と数体のゼータ分解
本章では実数軸上の極限$s \to 1+$に絞って$L(1, \chi) \ne 0$と算術級数定理を証明しましたが、複素平面全域における$L(s, \chi)$の対称性や零点分布へ踏み込むには、次章（<!--ch:dirichlet-grh-->[第34章](../outline.md#ch-dirichlet-grh)<!--/ch-->）で導入するガウス和$G(\chi)$と$L(s, \chi)$の関数等式、およびディリクレ$L$関数の一般化リーマン予想（GRH）が舞台となります。

さらに第V部（<!--ch:number-fields..dedekind-hecke-->[第35章](../outline.md#ch-number-fields)〜[第36章](../outline.md#ch-dedekind-hecke)<!--/ch-->）では、<!--ref:primes-in-progressions#sec-33-3|§{n}.3-->[§33.3](#sec-33-3)<!--/ref-->で出会った畳み込み$\mathbf{1} * \chi$の和$\zeta(s)L(s, \chi)$が、$2$次体$\mathbb{Q}(\sqrt{D})$の整数環におけるイデアルを数えるデデキントゼータ関数$\zeta_{\mathbb{Q}(\sqrt{D})}(s) = \zeta(s)L(s, \chi_D)$そのものとして再登場します。とくに$\chi_D(p) = -1$となる素数（不活性素数）が$2$次の冪でしか現れず$f(p^k)$が偶奇で$1, 0$を繰り返す構造は、後半（<!--ch:arithmetic-lower-bound-->[第43章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->）で$L$関数の臨界値から算術的下界を引き出す際にも生き続けます。
:::

---

<a id="sec-33-5"></a>
## §33.5 演習問題

本章の定理と手法を定着させるため、$4$つの演習問題を用意した。ヒントと完全な解答は[演習問題ページ](../exercises/ex33.md)の各問下の折りたたみ欄を参照せよ。

1. **問題 33.1（計算・証明｜★★☆）**
   法$5$と法$8$の指標および$\mathbf{1} * \chi$の具体値を計算し、全指標積$\prod_{\chi \bmod q} L(s, \chi) \ge 1$による非実指標の非消滅別証と実非主指標で止まる理由を確かめる（<!--ex:primes-in-progressions#exr-33-1|問題 {n}.1-->[問題 33.1](../exercises/ex33.md#exr-33-1)<!--/ex-->）。
2. **問題 33.2（証明｜★★★）**
   <!--ref:primes-in-progressions#thm-33-1|定理 {n}.1-->[定理 33.1](#thm-33-1)<!--/ref--> (2)の積不等式を複素数$s = \sigma + it$（$t \ne 0$）へ拡張し、直線$\operatorname{Re}(s) = 1$上の点$1 + it$（$t \ne 0$）における$L(1 + it, \chi) \ne 0$を証明する（<!--ex:primes-in-progressions#exr-33-2|問題 {n}.2-->[問題 33.2](../exercises/ex33.md#exr-33-2)<!--/ex-->）。
3. **問題 33.3（計算・証明｜★★☆）**
   原始指標$\chi^*$への因数分解から$L(1, \chi) \ne 0 \iff L(1, \chi^*) \ne 0$を導き、法$12$の$L(1, \chi_{12}) = \frac{\pi}{3}$および法$8$の$L(1, \chi_8) = \frac{\log(1 + \sqrt{2})}{\sqrt{2}}$を計算する（<!--ex:primes-in-progressions#exr-33-3|問題 {n}.3-->[問題 33.3](../exercises/ex33.md#exr-33-3)<!--/ex-->）。
4. **問題 33.4（証明｜★★★）**
   相対自然密度の存在からディリクレ密度の一致を導き、逆に自然密度を持たずディリクレ密度$\frac{1}{2}$を持つ素数部分集合の例を構成する（<!--ex:primes-in-progressions#exr-33-4|問題 {n}.4-->[問題 33.4](../exercises/ex33.md#exr-33-4)<!--/ex-->）。

---

<a id="col-33-01"></a>
::: info 章末余白コラム：ディリクレと類数公式
- **1837年7月27日の発表と原論文第10節**
  **ペーター・グスタフ・ディリクレ**（Peter Gustav Lejeune Dirichlet）が算術級数定理の証明をベルリンの王立プロイセン科学アカデミーで発表したのは、**1837年7月27日**である（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)）。同論文のRalf Stephanによる英訳（`arXiv:0808.1408v2`）で原著の構成を辿ると、**原著第10節**においてディリクレは、$1$の冪根の冪和が$0$になるという直交性を用いて合同類を$1$つだけ取り出し、現在$L(s, \chi)$と記される級数（ただし1837年論文では$1$より大きい実変数を用いる）の$s \to 1+$の極限を調べている。

  ただし注意すべき点として、現代の「有限アーベル群上の群準同型」や「複素平面上の正則関数・解析接続」といった枠組み、さらには<!--ref:primes-in-progressions#sec-33-3|§{n}.3-->[§33.3](#sec-33-3)<!--/ref-->で用いたランダウの定理による論証を1837年の原論文へ遡及させてはならない。また本書の<!--ch:dirichlet-characters-->[第32章](./ch32-dirichlet-characters-and-l-functions.md)<!--/ch-->や本章で指標の直交性をフーリエ解析の有限版と対比するのは現代の読者のための解説上の視点であり、ディリクレ個人の着想の動機を断定するものではない。

- **原論文第11節の記述と1838–1839年の二部作・類数公式**
  1837年論文でも最大の難関は、まさに本編<!--ref:primes-in-progressions#sec-33-3|§{n}.3-->[§33.3](#sec-33-3)<!--/ref-->で扱った「一般の法における実非主指標で$L(1)$に相当する級数の和が$0$にならないこと」であった。公刊された論文の**原著第11節**でディリクレ自身が記している通り、彼はアカデミー発表時に用いた複雑な証明をこの公刊文では省略し、代わりにこの級数が$2$次形式の類数と結びつくことを説明したうえで、その詳細な研究を別の論文へ委ねた（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)）。

  その続編として1838年から1839年にかけて発表された二部作『*Recherches sur diverses applications de l'analyse infinitésimale à la théorie des nombres*』において、ディリクレは$2$次形式の類数公式を確立した（[`[DirHist]`](../references/bibliography.md#bib-dirhist) p. 2）。この類数公式によれば、実非主指標の$s = 1$での値は正の整数である類数$h$と正の基本単数や円周率の因子を含む正の値の積として表されるため、$L(1, \chi) > 0$が系として従う（<!--ref:primes-in-progressions#sec-33-4|§{n}.4-->[§33.4](#sec-33-4)<!--/ref-->で見た$L(1, \chi_4) = \frac{\pi}{4}$や$L(1, \chi_3) = \frac{\pi}{3\sqrt{3}}$に現れる$\pi$、および<!--ex:primes-in-progressions#exr-33-3|問題 {n}.3-->[問題 33.3](../exercises/ex33.md#exr-33-3)<!--/ex-->の$L(1, \chi_8) = \frac{\log(1 + \sqrt{2})}{\sqrt{2}}$に現れる対数因子は、まさに虚$2$次体と実$2$次体の類数公式に現れる値に対応する）。

- **1837年原典・続編・後年の別証の区別**
  歴史的経緯を整理すると、①1837年の算術級数定理の発表論文（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)）、②実非主指標の非消滅を類数公式から根拠づけた1838–1839年の続編二部作（[`[DirHist]`](../references/bibliography.md#bib-dirhist) p. 2）、③類数公式を経由せず解析的・初等的に$L(1, \chi) \ne 0$を示す後年の別証群（[`[Dav00]`](../references/bibliography.md#bib-dav00), [`[MV06]`](../references/bibliography.md#bib-mv06)等）の$3$つは明確に区別されるべきである。

  本章<!--ref:primes-in-progressions#sec-33-3|§{n}.3-->[§33.3](#sec-33-3)<!--/ref-->で採用した証明は、そのうち後年の別証の$1$つであり、ランダウが1905年論文[`[Lan1905]`](../references/bibliography.md#bib-lan1905)（p. 536）で与えた「非負係数ディリクレ級数の収束軸上の実特異点に関する一般定理」（<!--ref:smoothed-reduction#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-landau-theorem-and-smoothed-reduction.md#thm-31-1)<!--/ref-->）を$\mathbf{1} * \chi$に**応用**して構成したものである。
:::
