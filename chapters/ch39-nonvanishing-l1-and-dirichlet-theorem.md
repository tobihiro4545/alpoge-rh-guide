# 第<!--chnum:primes-in-progressions-->39<!--/chnum-->章 なぜ$L(1,\chi)$はゼロにならないのか——ディリクレの算術級数定理の完全証明

本書第V部では、片側評価の武器とディリクレ$L$関数を組み合わせていく。まず<!--ch:zeta-euler-->[第3章](./ch03-zeta-and-euler-product.md)<!--/ch-->で実数$s \to 1+$での$\zeta(s)$の発散から$\sum_{p \in \mathcal{P}} \frac{1}{p} = \infty$を導き、<!--ch:dirichlet-characters-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)<!--/ch-->で法$q$の指標直交関係（<!--ref:dirichlet-characters#thm-37-1|第{n}章 §{n}.2 定理 {n}.1-->[第37章 §37.2 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref--> (2)）を確立した。続いて直前の<!--ch:dirichlet-l-continuation-->[第38章](./ch38-dirichlet-l-and-prime-sums.md)<!--/ch-->では、$\operatorname{Re}(s) > 1$におけるオイラー積と正則対数$\log L(s, \chi)$（<!--ref:dirichlet-l-continuation#prop-38-1|§{n}.1 命題 {n}.1-->[§38.1 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->）、非主指標$\chi \ne \chi_0$の$\operatorname{Re}(s) > 0$への正則接続と主指標$L(s, \chi_0)$の$s = 1$における留数$\frac{\varphi(q)}{q}$（<!--ref:dirichlet-l-continuation#thm-38-1|§{n}.2 定理 {n}.1-->[§38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->）、$\gcd(a, q) = 1$に対する素数和$\sum_{p \equiv a \pmod q} p^{-s}$および$\sum_{p \equiv a \pmod q} (\log p)p^{-s}$の指標平均表示と高次素数冪項の一様有界性（<!--ref:dirichlet-l-continuation#prop-38-2|§{n}.3 命題 {n}.2-->[§38.3 命題 38.2](./ch38-dirichlet-l-and-prime-sums.md#prop-38-2)<!--/ref-->）、そして$s = 1$近傍の局所正則対数枝と実数$s \in (1, 2]$での主指標の発散$\log\frac{1}{s - 1} + O_q(1)$（<!--ref:dirichlet-l-continuation#lem-38-2|§{n}.4 補題 {n}.2-->[§38.4 補題 38.2](./ch38-dirichlet-l-and-prime-sums.md#lem-38-2)<!--/ref-->）までを整えた。

では、これらの道具から**ディリクレの算術級数定理**をどう導き出せるだろうか。正の整数$q \in \mathbb{N}$と整数$a \in \mathbb{Z}$に対し、初項$a$・公差$q$の等差数列（算術級数）$a, a + q, a + 2q, \dots$に素数が無数に含まれるか問うとき、まず法$q$と初項$a$の公約数に注意する必要がある。たとえば$q = 4,\ a = 2$では数列$2, 6, 10, 14, \dots$の項がすべて$2$の倍数になり、素数は$2$の$1$個だけになる。また$q = 6,\ a = 4$では$4, 10, 16, 22, \dots$がすべて$2$より大きい偶数となるため、素数は$1$個も含まれない。

一般に$d := \gcd(a, q) > 1$ならば、数列$a + kq\ (k \in \mathbb{Z}_{\ge 0})$のすべての項が$d$で割り切れるため、そこに現れる素数は$d$が素数、$d \equiv a \pmod q$、かつ$d \ge a$であるときの$d$自身に限られる。負の整数$k \in \mathbb{Z}$も許した合同類$p \equiv a \pmod q$全体では$d \ge a$の条件は不要であり、$d$が素数かつ$d \equiv a \pmod q$の場合に限り$\{d\}$、それ以外は空になる。なお$a > 0$のときも、等差数列$\{a + kq : k \in \mathbb{Z}_{\ge 0}\}$と合同類$p \equiv a \pmod q$全体の素数との違いは$p < a$の高々有限個であるため、素数が無数に存在するかという問いは両者で一致する。したがって算術級数$p \equiv a \pmod q$に素数が無数に存在するためには、**$\gcd(a, q) = 1$**が不可欠な必要条件となる。逆に$q = 1$のときは任意の整数$a$に対して$\gcd(a, 1) = 1$であり、$p \equiv a \pmod 1$はすべての素数に関する条件に一致するため、素数全体の無限性に帰着する。

そこで$\gcd(a, q) = 1$かつ$q \ge 2$とおき、<!--ref:dirichlet-l-continuation#prop-38-2|第{n}章 §{n}.3 命題 {n}.2-->[第38章 §38.3 命題 38.2](./ch38-dirichlet-l-and-prime-sums.md#prop-38-2)<!--/ref--> (1)の指標平均表示を主指標$\chi_0$と非主指標$\chi \ne \chi_0$に分けよう。主指標の$\log L(s, \chi_0)$は$s \to 1+$で$\log\frac{1}{s - 1} + O_q(1) \to +\infty$へ発散し、他方で非主指標の$L(s, \chi)$は<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 §{n}.2 定理 {n}.1-->[第38章 §38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (1)により$s = 1$で正則である。もしすべての非主指標$\chi \ne \chi_0$で**$L(1, \chi) \ne 0$**が成り立てば、<!--ref:dirichlet-l-continuation#lem-38-2|第{n}章 §{n}.4 補題 {n}.2-->[第38章 §38.4 補題 38.2](./ch38-dirichlet-l-and-prime-sums.md#lem-38-2)<!--/ref--> (1)によって非主指標側の寄与はすべて$s \in (1, 2]$で有界に留まり、主指標側の発散が各合同類$a \pmod q$へ均等に分配される。逆に万一$L(1, \chi) = 0$となる非主指標があれば、$\operatorname{Re}\log L(s, \chi) = \log\lvert L(s, \chi)\rvert$は$s \to 1+$で負の無限大へ発散し、主指標の極の寄与を打ち消してしまい得る。

したがって、算術級数定理を完結させる中心課題は**$L(1, \chi) \ne 0$（$\chi \ne \chi_0$）**の証明に一点集約される。本章ではまず<!--ref:primes-in-progressions#sec-39-1|§{n}.1-->[§39.1](#sec-39-1)<!--/ref-->で非実指標（$\chi^2 \ne \chi_0$）の場合を初等的な積不等式で片づけ、<!--ref:primes-in-progressions#sec-39-2|§{n}.2-->[§39.2](#sec-39-2)<!--/ref-->で最後まで残る実非主指標（$\chi^2 = \chi_0$）の場合を<!--ch:landau-positivity-->[第35章](./ch35-landau-positivity-and-oscillation.md)<!--/ch-->のランダウの定理を応用して証明する。次に<!--ref:primes-in-progressions#sec-39-3|§{n}.3-->[§39.3](#sec-39-3)<!--/ref-->でディリクレの算術級数定理とディリクレ密度を完結し、相対自然密度との違いを定義する。最後に<!--ref:primes-in-progressions#sec-39-4|§{n}.4-->[§39.4](#sec-39-4)<!--/ref-->で有限上限$N$の打切り重み比における$s \to 1+$と$N \to \infty$の極限順序を確かめる。なお$L(s, \chi)$の$\operatorname{Re}(s) > 0$への解析接続は<!--ch:dirichlet-l-continuation-->[第38章](./ch38-dirichlet-l-and-prime-sums.md)<!--/ch-->で完了しており、本章は実点$s = 1$での非消滅と算術級数定理の証明を担う。臨界帯全域の対称性を与えるガウス和と関数等式は次章（<!--ch:gauss-sums-functional-eq-->[第40章](../outline.md#ch-gauss-sums-functional-eq)<!--/ch-->）で、一般化リーマン予想（GRH）と二次ひねり素数和の片側帰着は<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->で展開する予定である。

---

<a id="sec-39-1"></a>
## §39.1 非実指標での非消滅

::: prereq
### メルテンスの非負三角多項式 | <!--ref:pnt#lem-25-1|第{n}章 §{n}.1 補題 {n}.1-->[第25章 §25.1 補題 25.1](./ch25-pnt-and-classical-wall.md#lem-25-1)<!--/ref-->・<!--ref:pnt#thm-25-1|定理 {n}.1-->[定理 25.1](./ch25-pnt-and-classical-wall.md#thm-25-1)<!--/ref-->
すべての実数$\theta \in \mathbb{R}$に対して$3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0$が成り立つこと。

### 複素指数関数の絶対値・群指標・法$q$のディリクレ指標 | <!--ref:complex-powers#prop-5-2|第{n}章 §{n}.3 命題 {n}.2-->[第5章 §5.3 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref-->・<!--ref:dirichlet-characters#lem-37-1|第{n}章 §{n}.1 補題 {n}.1-->[第37章 §37.1 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->・<!--ref:dirichlet-characters#def-37-2|§{n}.2 定義 {n}.2-->[§37.2 定義 37.2](./ch37-dirichlet-characters-and-l-functions.md#def-37-2)<!--/ref-->
$\lvert e^z\rvert = e^{\operatorname{Re} z}$、有限アーベル群の元$g$に対する$g^{\#G} = 1$、および$\gcd(n, q) = 1$で$\lvert\chi(n)\rvert = 1$、$\gcd(n, q) > 1$で$\chi(n) = 0$となる法$q$の指標の性質。

### ディリクレ$L$関数の正則対数と$\operatorname{Re}(s) > 0$への接続 | <!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 §{n}.1 命題 {n}.1-->[第38章 §38.1 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-38-1|§{n}.2 定理 {n}.1-->[§38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->
$\operatorname{Re}(s) > 1$上の正則対数$\log L(s, \chi) = \sum_{p \in \mathcal{P}}\sum_{k=1}^\infty \frac{\chi(p)^k}{k p^{ks}}$（$\exp(\log L(s, \chi)) = L(s, \chi)$）、および$\chi \ne \chi_0$の$\operatorname{Re}(s) > 0$での正則性と$(s - 1)L(s, \chi_0) \to \frac{\varphi(q)}{q}$。
:::

非主ディリクレ指標$\chi \bmod q$は、値域が実数に収まる**実指標**（real character、$\chi(n) \in \{0, 1, -1\}$）と、虚数を含む**非実指標**（non-real character、あるいは複素指標）の$2$種類に分かれる。法$q = 1, 2, 3, 4, 6$では$\varphi(q) \le 2$なので、非実指標は$1$つも現れない。非実指標が初めて登場する最小の法は**$q = 5$**（$\varphi(5) = 4$）である。

具体的に法$5$で確認してみよう。$(\mathbb{Z}/5\mathbb{Z})^\times$は$2 \bmod 5$を生成元とする位数$4$の巡回群（$2^1 \equiv 2,\ 2^2 \equiv 4,\ 2^3 \equiv 3,\ 2^4 \equiv 1 \pmod 5$）である。ここで$\chi_1(2) = i$とおく非実指標$\chi_1 \bmod 5$と、その$2$乗$\chi_1^2(n) := \chi_1(n)^2$の値を並べてみる。

| $n \bmod 5$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $\chi_0(n)$ | $0$ | $1$ | $1$ | $1$ | $1$ |
| $\chi_1(n)$ | $0$ | $1$ | $i$ | $-i$ | $-1$ |
| $\chi_1^2(n)$ | $0$ | $1$ | $-1$ | $-1$ | $1$ |

この表から読み取れる重要な点は、**$\chi_1^2(2) = i^2 = -1 \ne 1 = \chi_0(2)$**であること、すなわち**$\chi_1^2$は主指標$\chi_0$に一致しない**ことである。<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (1)により、主指標でない$\chi_1^2$に付随する$L(s, \chi_1^2)$は$s = 1$で極を持たず、正則な有限値$L(1, \chi_1^2) \in \mathbb{C}$をとる。

ではなぜこれが$L(1, \chi_1) \ne 0$に直結するのだろうか。<!--ref:pnt#thm-25-1|第{n}章 定理 {n}.1-->[第25章 定理 25.1](./ch25-pnt-and-classical-wall.md#thm-25-1)<!--/ref-->で$t \ne 0$に対し$\zeta(1 + it) \ne 0$を示したときに使った非負三角多項式$3 + 4\cos\theta + \cos 2\theta \ge 0$を思い出そう。$\zeta(s)$では$s = \sigma + it$（虚部は$t$）に対して虚部が$0, t, 2t$の$3$点$\sigma, \sigma + it, \sigma + 2it$を並べたが、$L(s, \chi)$では実数$s > 1$を保ったまま指標を$\chi_0, \chi, \chi^2$と並べる<!--mn:mn-39-1-->。すると$\chi$が非実指標である限り$\chi^2 \ne \chi_0$が成り立って$L(s, \chi^2)$は$s = 1$で正則となり、実軸$s \to 1+$で$L(s, \chi_0)^3 = O_q\bigl((s - 1)^{-3}\bigr)$である一方、仮定$L(1, \chi) = 0$（重零点でもよい）の下で$\lvert L(s, \chi)\rvert^4 = O_{q, \chi}\bigl((s - 1)^4\bigr)$となるため、積不等式$L(s, \chi_0)^3\lvert L(s, \chi)\rvert^4\lvert L(s, \chi^2)\rvert \ge 1$の左辺が$0$に収束して矛盾が起きる。

::: margin mn-39-1 | 虚数方向の移動との対比 | 指標を$\chi_0, \chi, \chi^2$と並べる
$n^{-\sigma - it} = n^{-\sigma}e^{-it\log n}$において虚部を$t \mapsto 2t$とすることは位相因子$e^{-it\log n}$を$2$乗することに相当します。ディリクレ$L$関数で実数$s > 1$に固定したまま$\chi \mapsto \chi^2$とすることも、$p \nmid q$なる素数$p$ごとの位相因子$\chi(p) = e^{i\theta_p}$を$2$乗して$\chi^2(p) = e^{2i\theta_p}$を作っている点で同じ構造を持っています（$p \mid q$では$\chi(p) = \chi^2(p) = 0$です）。
:::

この仕組みを一般の法$q \in \mathbb{N}$に対して厳密に定式化し、証明しよう。

<a id="thm-39-1"></a>
> **定理 39.1（非実ディリクレ指標の特徴づけと$L(1, \chi) \ne 0$）**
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

**証明.** **(1)** $\chi^2$と$\overline{\chi}$が周期$q$・完全乗法性・$\gcd(n, q) > 1$で$0$・$\gcd(n, q) = 1$で非零という法$q$のディリクレ指標の条件（<!--ref:dirichlet-characters#def-37-2|第{n}章 定義 {n}.2-->[第37章 定義 37.2](./ch37-dirichlet-characters-and-l-functions.md#def-37-2)<!--/ref-->）を満たすことは、積と複素共役がそれぞれ乗法的であることから定義から順に確かめられる。

次に、$\gcd(n, q) > 1$を満たす整数$n$では常に$\chi(n) = 0 \in \mathbb{R}$であり、$\overline{\chi(n)} = 0 = \chi(n)$および$\chi^2(n) = 0 = \chi_0(n)$が成り立つ。他方、$\gcd(n, q) = 1$のときは<!--ref:dirichlet-characters#lem-37-1|第{n}章 §{n}.1 補題 {n}.1-->[第37章 §37.1 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->と<!--ref:dirichlet-characters#def-37-2|定義 {n}.2-->[定義 37.2](./ch37-dirichlet-characters-and-l-functions.md#def-37-2)<!--/ref-->より$\chi(n)^{\varphi(q)} = 1$（$q = 1$でも$\varphi(1) = 1$で成立）であるから、$\lvert\chi(n)\rvert = 1$であり、$\overline{\chi(n)} = \chi(n)^{-1}$かつ$\chi_0(n) = 1$が成り立つ。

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

が成り立つ。<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref--> (3)の級数表示$\log L(s, \psi) = \sum_{p \in \mathcal{P}}\sum_{k=1}^\infty \frac{\psi(p)^k}{k p^{ks}}$は$s > 1$で絶対収束するので実部と和を交換でき、<!--ref:pnt#lem-25-1|第{n}章 §{n}.1 補題 {n}.1-->[第25章 §25.1 補題 25.1](./ch25-pnt-and-classical-wall.md#lem-25-1)<!--/ref--> (1)（$3 + 4\cos\theta + \cos 2\theta = 2(1 + \cos\theta)^2 \ge 0$）より

$$
\begin{aligned}
&3\log L(s, \chi_0) + 4\operatorname{Re}\log L(s, \chi) \\
&\qquad + \operatorname{Re}\log L(s, \chi^2) \\
&\quad = \sum_{p \nmid q}\sum_{k=1}^\infty \frac{3 + 4\cos(k\theta_p) + \cos(2k\theta_p)}{k\,p^{ks}} \\
&\quad \ge 0
\end{aligned}
$$

を得る。

実数$s > 1$では$\log L(s, \chi_0) \in \mathbb{R}$かつ$\exp\bigl(\log L(s, \psi)\bigr) = L(s, \psi)$（<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref--> (3)）が成り立つため、<!--ref:complex-powers#prop-5-2|第{n}章 命題 {n}.2-->[第5章 命題 5.2](./ch05-holomorphic-and-complex-powers.md#prop-5-2)<!--/ref--> (2)の公式$\lvert e^z\rvert = e^{\operatorname{Re} z}$と$e^x$の単調増加性から、両辺の指数関数をとれば

$$
\begin{aligned}
&L(s, \chi_0)^3\,\bigl\lvert L(s, \chi)\bigr\rvert^4\,\bigl\lvert L(s, \chi^2)\bigr\rvert \\
&\quad = \exp\bigl(3\log L(s, \chi_0) + 4\operatorname{Re}\log L(s, \chi) \\
&\qquad\qquad + \operatorname{Re}\log L(s, \chi^2)\bigr) \ge e^0 = 1
\end{aligned}
$$

が証明される。

**(3)** $\chi$を法$q$の非実指標とする。$\chi_0$は実数値のみをとるため$\chi \ne \chi_0$であり、さらに(1)の同値性から**$\chi^2 \ne \chi_0$**である。背理法により$L(1, \chi) = 0$と仮定して矛盾を導こう。

<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (1)により、$\chi \ne \chi_0$かつ$\chi^2 \ne \chi_0$であるから、$L(s, \chi)$と$L(s, \chi^2)$の双方が開半平面$\operatorname{Re}(s) > 0$で正則である。とくに$s = 1$で$L(s, \chi)$は微分可能であり、$L(1, \chi) = 0$の仮定のもとで

$$
\begin{aligned}
\lim_{s \to 1+}\frac{L(s, \chi)}{s - 1}
&= \lim_{s \to 1+}\frac{L(s, \chi) - L(1, \chi)}{s - 1} \\
&= L'(1, \chi) \in \mathbb{C}
\end{aligned}
$$

および連続性から$\lim_{s \to 1+} L(s, \chi^2) = L(1, \chi^2) \in \mathbb{C}$が有限値として存在する。一方、主指標に対しては<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (2)より$\lim_{s \to 1+}(s - 1)L(s, \chi_0) = \frac{\varphi(q)}{q}$が成り立つ。

ここで実数$s > 1$に対して(2)の不等式を整理すると、$s - 1 > 0$ゆえ

$$
\begin{aligned}
&(s - 1)\cdot\bigl((s - 1)L(s, \chi_0)\bigr)^3 \\
&\qquad \cdot\left\lvert\frac{L(s, \chi)}{s - 1}\right\rvert^4\cdot\bigl\lvert L(s, \chi^2)\bigr\rvert \\
&\quad = L(s, \chi_0)^3\,\bigl\lvert L(s, \chi)\bigr\rvert^4\,\bigl\lvert L(s, \chi^2)\bigr\rvert \ge 1
\end{aligned}
$$

となる。左辺の$4$つの因子のうち、$(s - 1)$は$s \to 1+$で$0$に収束し、残る$3$つの因子はいずれも有限極限（$\bigl(\frac{\varphi(q)}{q}\bigr)^3$、$\lvert L'(1, \chi)\rvert^4$、$\lvert L(1, \chi^2)\rvert$）に収束する。したがって左辺全体は$s \to 1+$で$0$に収束し、$0 \ge 1$という矛盾が生じる。よって$L(1, \chi) \ne 0$である。$\blacksquare$

なぜこの論証は**実非主指標**では止まってしまうのだろうか。その理由は<!--ref:primes-in-progressions#thm-39-1|定理 {n}.1-->[定理 39.1](#thm-39-1)<!--/ref--> (1)の対偶にある。$\chi$が実非主指標（すなわち$\chi \ne \chi_0$かつすべての$n$で$\chi(n) \in \{0, 1, -1\}$）であるとき、$\chi^2 = \chi_0$が成り立ってしまう。

すると(2)の左辺の第$3$因子$L(s, \chi^2)$は$L(s, \chi_0)$に一致し、やはり$s = 1$に$1$位の極を持つ。したがって$L(s, \chi_0)^3 \lvert L(s, \chi)\rvert^4 L(s, \chi_0) = L(s, \chi_0)^4 \lvert L(s, \chi)\rvert^4$の形になり、仮に$s = 1$が$L(s, \chi)$の単純零点（$L(1, \chi) = 0,\ L'(1, \chi) \ne 0$）であるとすると、$s \to 1+$で$(s - 1)^{-4}\cdot(s - 1)^4 = 1$と極の位数と零点の位数が相殺し、正の有限定数に収束するため、次数比較だけでは矛盾を引き出せない<!--mn:mn-39-2-->。

::: margin mn-39-2 | 実指標における相殺 | 次数比較だけでは矛盾を引き出せない
実指標のもう$1$つの見方として、法$q$の全指標を掛け合わせた積$P_q(s) := \prod_{\psi \bmod q} L(s, \psi) \ge 1$（実数$s > 1$）を使う方法があります（<!--ex:primes-in-progressions#exr-39-1|問題 {n}.1-->[問題 39.1](../exercises/ex39.md#exr-39-1)<!--/ex-->）。非実指標$\chi$で$L(1, \chi) = 0$なら共役$\overline{\chi} \ne \chi$も$L(1, \overline{\chi}) = 0$となるため$2$個以上の零点因子が得られますが、実指標では$\overline{\chi} = \chi$ゆえ仮定からは零点因子が$1$個しか保証されず、単純零点で他の因子がすべて非零なら主指標の極と$1$対$1$に相殺し得るため、次数比較だけでは排除できません。
:::

実非主指標の非消滅は、この対称性の壁を乗り越える別の仕掛けを必要とする。それが次節のテーマである。

---

<a id="sec-39-2"></a>
## §39.2 実非主指標での非消滅

::: prereq
### 算術の基本定理・定数関数$\mathbf{1}$・ディリクレ畳み込み | <!--ref:arithmetic-abel#thm-1-1|第{n}章 §{n}.1 定理 {n}.1-->[第1章 §1.1 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->・<!--ref:arithmetic-abel#def-1-2|§{n}.2 定義 {n}.2-->[§1.2 定義 1.2](./ch01-arithmetic-and-abel-summation.md#def-1-2)<!--/ref-->・<!--ref:arithmetic-abel#def-1-3|定義 {n}.3-->[定義 1.3](./ch01-arithmetic-and-abel-summation.md#def-1-3)<!--/ref-->
素因数分解の一意性、定数関数$\mathbf{1}(n) = 1$、およびディリクレ畳み込み$(f * g)(n) = \sum_{d \mid n} f(d)g(n/d)$。

### ディリクレ級数の積公式・乗法的関数・調和級数の発散 | <!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->・<!--ref:zeta-euler#thm-3-2|§{n}.2 定理 {n}.2-->[§3.2 定理 3.2](./ch03-zeta-and-euler-product.md#thm-3-2)<!--/ref-->・<!--ref:zeta-euler#def-3-2|§{n}.3 定義 {n}.2-->[§3.3 定義 3.2](./ch03-zeta-and-euler-product.md#def-3-2)<!--/ref-->
$\sum_{n=1}^\infty n^{-1} = \infty$、絶対収束ディリクレ級数の畳み込み積公式、および乗法的関数の定義。

### べき級数・一致の定理・$\zeta(s)$の$\Omega_+$接続・除去可能特異点 | <!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-5|§{n}.4 定理 {n}.5-->[§7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->・<!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->
正則関数のテイラー展開（零点での因数分解$(s - s_0)h(s)$）、除去可能特異点の正則補完、一致の定理、および$(s - 1)\zeta(s)$の$\operatorname{Re}(s) > 0$上の正則性。

### 非負係数ディリクレ級数の収束軸とランダウの定理 | <!--ref:landau-positivity#def-35-1|第{n}章 §{n}.1 定義 {n}.1-->[第35章 §35.1 定義 35.1](./ch35-landau-positivity-and-oscillation.md#def-35-1)<!--/ref-->・<!--ref:landau-positivity#thm-35-1|定理 {n}.1-->[定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref-->
非負係数ディリクレ級数の収束軸$\sigma_c$の定義、および$\sigma_c \in \mathbb{R}$が有限のとき和関数は実点$s = \sigma_c$のいかなる近傍へも正則延長できないというランダウの定理。

### ディリクレ$L$関数の正則接続と非実指標の非消滅 | <!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 §{n}.1 命題 {n}.1-->[第38章 §38.1 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref-->・<!--ref:dirichlet-l-continuation#thm-38-1|§{n}.2 定理 {n}.1-->[§38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->・<!--ref:primes-in-progressions#thm-39-1|§{n}.1 定理 {n}.1-->[§39.1 定理 39.1](#thm-39-1)<!--/ref-->
$\operatorname{Re}(s) > 1$上の絶対収束級数、$\chi \ne \chi_0$の$\operatorname{Re}(s) > 0$上の正則性、および非実指標に対する$L(1, \chi) \ne 0$。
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

で与えられる。<!--ex:dirichlet-characters#exr-37-3|第{n}章 問題 {n}.3-->[第37章 問題 37.3](../exercises/ex37.md#exr-37-3)<!--/ex--> (2)では奇素数法の二次指標についてこの畳み込みを観察したが、一般の法$q$の実指標$\chi$でも同じ非負性が成り立つかを、まず法$q = 4$の実指標$\chi_4$について小さな自然数$n$で手計算してみよう。

| $n$ | 約数$d \mid n$ | $\chi_4(d)$の並び | $f(n) = \sum_{d \mid n}\chi_4(d)$ | 備考 |
| :--- | :--- | :--- | :--- | :--- |
| $1$ | $1$ | $1$ | $1$ | 平方数$1^2$ |
| $2$ | $1, 2$ | $1, 0$ | $1$ | $2 \mid 4$の冪 |
| $3$ | $1, 3$ | $1, -1$ | $0$ | $\chi_4(3) = -1$ |
| $4$ | $1, 2, 4$ | $1, 0, 0$ | $1$ | 平方数$2^2$（$2 \mid 4$の冪） |
| $5$ | $1, 5$ | $1, 1$ | $2$ | $\chi_4(5) = +1$ |
| $6$ | $1, 2, 3, 6$ | $1, 0, -1, 0$ | $0$ | $2 \cdot 3$ |
| $8$ | $1, 2, 4, 8$ | $1, 0, 0, 0$ | $1$ | $2 \mid 4$の冪 |
| $9$ | $1, 3, 9$ | $1, -1, 1$ | $1$ | 平方数$3^2$ |
| $12$ | $1, 2, 3, 4, 6, 12$ | $1, 0, -1, 0, 0, 0$ | $0$ | $4 \cdot 3$ |
| $16$ | $1, 2, 4, 8, 16$ | $1, 0, 0, 0, 0$ | $1$ | 平方数$4^2$ |
| $25$ | $1, 5, 25$ | $1, 1, 1$ | $3$ | 平方数$5^2$ |

この表には$2$つの重要な事実がはっきりと現れている。第$1$に、法$4$を割り切る素数$p = 2$では$\chi_4(2^j) = 0$（$j \ge 1$）であっても、$d = 1$の項$\chi_4(1) = 1$が必ず残るため、**$f(2^k) = 1$**となって$0$には潰れない。第$2$に、$\chi_4(3) = -1$となる素数$p = 3$でも偶数乗の$9 = 3^2$では$1 - 1 + 1 = 1$と正に戻り、表のすべての$n$で**$f(n) \ge 0$**となり、しかもすべての平方数$n = m^2$では**$f(m^2) \ge 1$**と常に正の下界で抑えられている<!--mn:mn-39-3-->。

::: margin mn-39-3 | 定数関数との畳み込みを使う理由 | 常に正の下界で抑えられている
もし$\mathbf{1}$の代わりに主指標$\chi_0$を使って$L(s, \chi_0)L(s, \chi)$を考えると、$p \mid q$で$\chi_0(p^k) = \chi(p^k) = 0$（$k \ge 1$）となるため$(\chi_0 * \chi)(p^k) = 0$になります。もっとも$m \equiv 1 \pmod q$（$m = kq + 1$）の項に限った部分和を$\frac{1}{q}\sum_{k=0}^{K-1}\frac{1}{k + 1}$と比べれば$\sum_{\gcd(m, q)=1} \frac{1}{m} = \infty$の発散は同様に導けますが、$\mathbf{1} * \chi$ではすべての素数$p \mid q$で$f(p^k) = 1$となり、全平方数$m^2$で一様に$f(m^2) \ge 1$が保たれます。
:::

この$2$つの性質は、一般の法$q$の任意の実指標$\chi$に対してそのまま成り立ち、$\sum_{n=1}^\infty f(n)n^{-s}$の収束軸$\sigma_c$を$\frac{1}{2} \le \sigma_c \le 1$の有限区間に閉じ込める。

<a id="lem-39-1"></a>
> **補題 39.1（実指標に対する$\mathbf{1} * \chi$の非負性・平方数下界と収束軸）**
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
>    を満たす。さらに<!--ref:landau-positivity#def-35-1|第{n}章 §{n}.1 定義 {n}.1-->[第35章 §35.1 定義 35.1](./ch35-landau-positivity-and-oscillation.md#def-35-1)<!--/ref-->の意味における非負係数ディリクレ級数$F(s)$の収束軸$\sigma_c$は有限の実数であり、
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
&= \sum_{d \mid mn}\chi(d) \\
&= \sum_{d_1 \mid m}\sum_{d_2 \mid n}\chi(d_1)\chi(d_2) \\
&= \left(\sum_{d_1 \mid m}\chi(d_1)\right)\left(\sum_{d_2 \mid n}\chi(d_2)\right) \\
&= f(m)f(n)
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

任意の実数$\sigma_0 > 1$で$F(\sigma_0)$が絶対収束するため、<!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (1)により$F(s)$は$\operatorname{Re}(s) > 1$全体で絶対収束し正則な関数を定める。他方、$\zeta(s)L(s, \chi)$も$\operatorname{Re}(s) > 1$で正則であり、実区間$(1, \infty)$上で$F(s) = \zeta(s)L(s, \chi)$に一致するから、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって$\operatorname{Re}(s) > 1$全体で$F(s) = \zeta(s)L(s, \chi)$が成り立つ。

最後に収束軸$\sigma_c$の範囲を定める。任意の実数$s > 1$で$F(s)$は収束するため、<!--ref:landau-positivity#def-35-1|第{n}章 定義 {n}.1-->[第35章 定義 35.1](./ch35-landau-positivity-and-oscillation.md#def-35-1)<!--/ref-->により$\sigma_c \le 1$である。一方、実数$s = \frac{1}{2}$における部分和を下から評価しよう。任意の整数$M \in \mathbb{N}$に対し、$1 \le m \le M$を満たす平方数$n = m^2$はすべて$1 \le n \le M^2$に含まれる。(2)の$f(n) \ge 0$と$f(m^2) \ge 1$を用いると、

$$
\sum_{n=1}^{M^2} \frac{f(n)}{n^{1/2}}
\ge \sum_{m=1}^M \frac{f(m^2)}{(m^2)^{1/2}}
\ge \sum_{m=1}^M \frac{1}{m}
$$

が成り立つ。<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref--> (1)により調和級数$\sum_{m=1}^M \frac{1}{m}$は$M \to \infty$で$+\infty$へ発散するため、$\sum_{n=1}^\infty f(n)n^{-1/2}$は発散する。したがって収束軸の定義より$\sigma_c \ge \frac{1}{2}$でなければならず、あわせて$\frac{1}{2} \le \sigma_c \le 1$が確定する。$\blacksquare$

ここで準備は整った。**エドムント・ランダウ**（Edmund Landau）の正値性定理（<!--ref:landau-positivity#thm-35-1|第{n}章 §{n}.1 定理 {n}.1-->[第35章 §35.1 定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref--> (1)）によれば、有限の収束軸$\sigma_c \in \mathbb{R}$を持つ非負係数ディリクレ級数の和関数は、実点$s = \sigma_c$を含むいかなる開近傍へも正則に延長できない。この事実と$F(s) = \zeta(s)L(s, \chi)$の解析接続を突き合わせて$L(1, \chi) = 0$を排除しよう。

<a id="prop-39-1"></a>
> **命題 39.1（実非主指標および一般の非主指標に対する$L(1, \chi) \ne 0$）**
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

まず<!--ref:identity-continuation#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (3)により、$g_0(s) := (s - 1)\zeta(s)$（$s = 1$では値$1$で補完したもの）は開半平面$\Omega_0 := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$全体で正則な関数である。一方、$\chi \ne \chi_0$に対して<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (1)より$L(s, \chi)$は$\Omega_0$全体で正則である。

いま$L(1, \chi) = 0$と仮定しているので、<!--ref:cauchy-integral#thm-6-5|第{n}章 §{n}.4 定理 {n}.5-->[第6章 §6.4 定理 6.5](./ch06-cauchy-integral-and-analyticity.md#thm-6-5)<!--/ref--> (1)（べき級数展開）を点$s = 1$の周りの開円板$D(1, 1) \subset \Omega_0$に適用すると、定数項が$L(1, \chi) = 0$であるから

$$
\begin{aligned}
L(s, \chi)
&= \sum_{k=1}^\infty c_k (s - 1)^k \\
&= (s - 1)\sum_{k=1}^\infty c_k (s - 1)^{k-1} \qquad (s \in D(1, 1))
\end{aligned}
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

を考える。$G$は$\Omega_0 = \{\operatorname{Re}(s) > 0\}$上の正則関数であり、$\operatorname{Re}(s) > 1$においては$(s - 1)$が約分されて<!--ref:primes-in-progressions#lem-39-1|補題 {n}.1-->[補題 39.1](#lem-39-1)<!--/ref--> (3)の$F(s)$と一致する：

$$
\begin{aligned}
G(s)
&= (s - 1)\zeta(s)\cdot\frac{L(s, \chi)}{s - 1} \\
&= \zeta(s)L(s, \chi) = F(s) \qquad (\operatorname{Re}(s) > 1).
\end{aligned}
$$

ところが<!--ref:primes-in-progressions#lem-39-1|補題 {n}.1-->[補題 39.1](#lem-39-1)<!--/ref--> (3)により、非負係数ディリクレ級数$F(s) = \sum_{n=1}^\infty \frac{f(n)}{n^s}$の収束軸$\sigma_c$は$\frac{1}{2} \le \sigma_c \le 1$を満たす有限の実数である。<!--ref:landau-positivity#thm-35-1|第{n}章 定理 {n}.1-->[第35章 定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref--> (1)により$F$は連結領域$\Omega_c := \{s \in \mathbb{C} : \operatorname{Re}(s) > \sigma_c\}$上で正則であり、$\sigma_c \ge \frac{1}{2} > 0$ゆえ$\Omega_c \subset \Omega_0$上で$G$も正則である。両者は空でない開集合$\{\operatorname{Re}(s) > 1\} \subset \Omega_c$上で一致するため、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって$\operatorname{Re}(s) > \sigma_c$全体で$G(s) = F(s)$が成り立つ。さらに点$s = \sigma_c$を中心とする開円板$D(\sigma_c, \frac{1}{4})$は$\Omega_0$に含まれるため、$G$は$F$を点$s = \sigma_c$の開近傍$D(\sigma_c, \frac{1}{4})$上へ正則に延長していることになる<!--mn:mn-39-4-->。

::: margin mn-39-4 | ランダウの定理の適用 | 正則に延長していることになる
ここでの論点は「$F(s)$の収束軸$\sigma_c$の具体的な値が$\frac{1}{2}$か$1$かを決める」ことではなく、「$\sigma_c$が$\frac{1}{2}$以上$1$以下のどこにあるとしても、$s = \sigma_c$は$\operatorname{Re}(s) > 0$の内点になる」という点です。そのため$G(s)$の$\operatorname{Re}(s) > 0$全体での正則性だけで、実点$s = \sigma_c$における特異点の存在と矛盾します。
:::

これは、非負係数のディリクレ級数は有限の収束軸上の実点$s = \sigma_c$に必ず特異点を持つという<!--ref:landau-positivity#thm-35-1|第{n}章 定理 {n}.1-->[第35章 定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref--> (1)（ランダウの定理、[`[Lan1905]`](../references/bibliography.md#bib-lan1905) p. 536）に反する。よって$L(1, \chi) \ne 0$が証明された。

さらに、任意の実数$s > 1$では$\chi(n) \in \mathbb{R}$より正則対数級数$\log L(s, \chi) = \sum_{p}\sum_{k=1}^\infty \frac{\chi(p)^k}{k p^{ks}}$が実数値をとるため、$L(s, \chi) = \exp\bigl(\log L(s, \chi)\bigr) > 0$である。<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (1)により$L(s, \chi)$は$s = 1$で連続であるため、$L(1, \chi) = \lim_{s \to 1+} L(s, \chi) \ge 0$となり、いま示した$L(1, \chi) \ne 0$と合わせて$L(1, \chi) > 0$が従う。

**(2)** 法$q$の任意の非主指標$\chi \ne \chi_0$は、非実指標であるか、実非主指標であるかのいずれかである。非実指標の場合は<!--ref:primes-in-progressions#thm-39-1|定理 {n}.1-->[定理 39.1](#thm-39-1)<!--/ref--> (3)により、実非主指標の場合は(1)により、いずれの場合も$L(1, \chi) \ne 0$が成り立つ。$\blacksquare$

なお、[`[Lan1905]`](../references/bibliography.md#bib-lan1905)（p. 536）は非負係数ディリクレ級数の収束軸上の実特異点に関する一般定理（<!--ref:landau-positivity#thm-35-1|第{n}章 定理 {n}.1-->[第35章 定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref--> (1)）を与える原典であり、本節で行った$L(1, \chi) \ne 0$の証明はその一般定理を$\mathbf{1} * \chi$へ応用した現代的な構成である。

---

<a id="sec-39-3"></a>
## §39.3 算術級数定理とディリクレ密度

::: prereq
### 素数の定義と素数定理 | <!--ref:preface#def-0-1|{label} §{n}.1 定義 {n}.1-->[序文 §0.1 定義 0.1](./ch00-preface.md#def-0-1)<!--/ref-->・<!--ref:pnt#thm-25-2|第{n}章 §{n}.2 定理 {n}.2-->[第25章 §25.2 定理 25.2](./ch25-pnt-and-classical-wall.md#thm-25-2)<!--/ref-->
素数の集合$\mathcal{P}$、計数関数$\pi(x)$、および素数定理$\pi(x) \sim \frac{x}{\log x}$。

### ディリクレ$L$関数の収束と主指標の留数 | <!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 §{n}.2 定理 {n}.1-->[第38章 §38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->
非主指標に対する$L(1, \chi) = \sum_{n=1}^\infty \frac{\chi(n)}{n}$の収束、および主指標の$\lim_{s \to 1}(s - 1)L(s, \chi_0) = \frac{\varphi(q)}{q}$。

### 素数和の指標平均・局所対数・非消滅 | <!--ref:dirichlet-l-continuation#prop-38-2|第{n}章 §{n}.3 命題 {n}.2-->[第38章 §38.3 命題 38.2](./ch38-dirichlet-l-and-prime-sums.md#prop-38-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#lem-38-2|§{n}.4 補題 {n}.2-->[§38.4 補題 38.2](./ch38-dirichlet-l-and-prime-sums.md#lem-38-2)<!--/ref-->・<!--ref:primes-in-progressions#prop-39-1|§{n}.2 命題 {n}.1-->[§39.2 命題 39.1](#prop-39-1)<!--/ref-->
$\operatorname{Re}(s) > 1$上の素数和指標分解、$L(1, \chi) \ne 0$（すべての$\chi \ne \chi_0$）のもとでの$s \in (1, 2]$有界性、および主指標$\chi_0$の$\log\frac{1}{s - 1} + O_q(1)$挙動。
:::

これでディリクレの算術級数定理を完結させる道具がすべて揃った。あわせて本節では、素数部分集合の「割合」を測る$2$つの尺度——**ディリクレ密度**と**自然密度**——の違いを厳密に定式化する。

素数の集合$\mathcal{P}$の部分集合$\mathcal{A} \subset \mathcal{P}$について、「素数全体の中で$\mathcal{A}$がどの程度の割合を占めるか」を測る素朴な方法は、$x$以下の個数比$\frac{\#\{p \in \mathcal{A} : p \le x\}}{\pi(x)}$の極限をとることである。一方、実数$s \to 1+$の解析的極限で得られるのは素数に重み$p^{-s}$を付けた比率である。この$2$つは名称が似ていても論理的に同値ではないため、最初から明確に区別して定義しよう。

<a id="def-39-1"></a>
> **定義 39.1（ディリクレ密度と素数全体に対する相対自然密度）**
> 素数全体の集合$\mathcal{P}$の部分集合$\mathcal{A} \subset \mathcal{P}$に対して、計数関数を$\pi_{\mathcal{A}}(x) := \#\{p \in \mathcal{A} : p \le x\}$と書く。とくに$q \in \mathbb{N}$と$a \in \mathbb{Z}$に対して
>
> $$
> \begin{aligned}
> \mathcal{P}(q, a) &:= \{p \in \mathcal{P} : p \equiv a \pmod q\}, \\
> \pi(x; q, a) &:= \pi_{\mathcal{P}(q, a)}(x)
> \end{aligned}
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
>    が存在するとき、その値を$\mathcal{A}$の**相対自然密度**（または素数全体に対する自然密度）という（自然数全体$\mathbb{N}$に対する自然密度$\lim_{x\to\infty} \frac{\pi_{\mathcal{A}}(x)}{x}$は素数定理$\pi(x) \sim \frac{x}{\log x}$より常に$0$になるため、素数の部分集合の比率比較には$\pi(x)$を分母にとる）。

ここで注意すべき点が$2$つある。第$1$に、分母の$\sum_{p \in \mathcal{P}} p^{-s}$は<!--ref:dirichlet-l-continuation#prop-38-2|第{n}章 命題 {n}.2-->[第38章 命題 38.2](./ch38-dirichlet-l-and-prime-sums.md#prop-38-2)<!--/ref--> (1)と<!--ref:dirichlet-l-continuation#lem-38-2|第{n}章 補題 {n}.2-->[第38章 補題 38.2](./ch38-dirichlet-l-and-prime-sums.md#lem-38-2)<!--/ref--> (2)を$q = 1$に適用することで実数$s \in (1, 2]$上で$\sum_{p \in \mathcal{P}} p^{-s} = \log\frac{1}{s - 1} + O(1)$を満たすため、ディリクレ密度の定義式は極限$\lim_{s \to 1+}\frac{\sum_{p \in \mathcal{A}} p^{-s}}{\log\frac{1}{s - 1}}$に等しい。

第$2$に、相対自然密度$\delta_{\mathrm{nat}}(\mathcal{A})$が存在すればアーベルの部分和分によってディリクレ密度$\delta_{\mathrm{D}}(\mathcal{A})$も存在して同じ値に一致するが、逆の主張は一般には成り立たない<!--mn:mn-39-5-->（具体的な反例構成と片側含意の証明は<!--ex:primes-in-progressions#exr-39-4|問題 {n}.4-->[問題 39.4](../exercises/ex39.md#exr-39-4)<!--/ex-->で扱う）。さらに、本章の実数$s \to 1+$の解析だけから従うのは**ディリクレ密度**$\delta_{\mathrm{D}}(\mathcal{P}(q, a)) = \frac{1}{\varphi(q)}$までであり、相対自然密度$\lim_{x\to\infty}\frac{\pi(x; q, a)}{\pi(x)} = \frac{1}{\varphi(q)}$（算術級数の素数定理）を証明するには、たとえば直線$\operatorname{Re}(s) = 1$全体で主指標の極を除く無零点性$L(1 + it, \chi) \ne 0$（<!--ex:primes-in-progressions#exr-39-2|問題 {n}.2-->[問題 39.2](../exercises/ex39.md#exr-39-2)<!--/ex-->等）とさらなる解析が別途必要になる。

::: margin mn-39-5 | 密度概念の包含関係 | 逆の主張は一般には成り立たない
ディリクレ密度は$s \to 1+$における重み$p^{-s}$の平均をとるため、素数計数比$\pi_{\mathcal{A}}(x)/\pi(x)$が対数スケール$\log x$に沿ってゆっくり振動して極限を持たない集合に対しても収束して値を返すことがあります。したがってディリクレ密度の存在は相対自然密度の存在より真に弱い条件です。
:::

それでは、**ペーター・グスタフ・ディリクレ**（Peter Gustav Lejeune Dirichlet）の算術級数定理を次の定理として定式化し、証明しよう。

<a id="thm-39-2"></a>
> **定理 39.2（ディリクレの算術級数定理とディリクレ密度）**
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
>    \begin{aligned}
>    \delta_{\mathrm{D}}\bigl(\mathcal{P}(q, a)\bigr)
>    &= \lim_{s \to 1+} \frac{\displaystyle\sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p^s}}{\displaystyle\sum_{p \in \mathcal{P}} \frac{1}{p^s}} \\
>    &= \lim_{s \to 1+} \frac{\displaystyle\sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p^s}}{\displaystyle\sum_{\substack{p \in \mathcal{P} \\ p \nmid q}} \frac{1}{p^s}}
>    = \frac{1}{\varphi(q)}
>    \end{aligned}
>    $$
>
>    が成り立つ。すなわち、法$q$と互いに素な$\varphi(q)$個の既約剰余類はすべて等しいディリクレ密度$\frac{1}{\varphi(q)}$を持つ。

**証明.** **(1)** $d := \gcd(a, q) > 1$とし、$p \in \mathcal{P}(q, a)$とする。ある整数$k \in \mathbb{Z}$が存在して$p = a + kq$と書けるが、$d \mid a$かつ$d \mid q$であるから$d \mid p$となる。$p$は素数で$d > 1$であるから$p = d$に限られる。このとき$d$が素数であっても、たとえば$q = 6,\ a = 4$では$d = 2$は素数であるのに$2 \not\equiv 4 \pmod 6$ゆえ$\mathcal{P}(6, 4) = \emptyset$となる。したがって$d$が素数かつ$d \equiv a \pmod q$を満たす場合に限って$\mathcal{P}(q, a) = \{d\}$、それ以外のときは$\mathcal{P}(q, a) = \emptyset$となり、いずれの場合も$\#\mathcal{P}(q, a) \le 1$である。

**(2)** $\gcd(a, q) = 1$とし、実数$s \in (1, 2]$を任意にとる。まず<!--ref:dirichlet-l-continuation#prop-38-2|第{n}章 命題 {n}.2-->[第38章 命題 38.2](./ch38-dirichlet-l-and-prime-sums.md#prop-38-2)<!--/ref--> (1)の右辺を主指標$\chi_0$と非主指標$\chi \ne \chi_0$に分離する（$q = 1$のときは非主指標の和は空和$0$と解釈する）。$\overline{\chi_0(a)} = 1$であるから、

$$
\begin{aligned}
&\sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p^s} \\
&\quad = \frac{1}{\varphi(q)}\log L(s, \chi_0) \\
&\qquad + \frac{1}{\varphi(q)}\sum_{\substack{\chi \bmod q \\ \chi \ne \chi_0}} \overline{\chi(a)}\log L(s, \chi) \\
&\qquad - R_{\log}(s; q, a)
\end{aligned}
$$

となる。主指標項は<!--ref:dirichlet-l-continuation#lem-38-2|第{n}章 補題 {n}.2-->[第38章 補題 38.2](./ch38-dirichlet-l-and-prime-sums.md#lem-38-2)<!--/ref--> (2)より$\frac{1}{\varphi(q)}\log\frac{1}{s - 1} + O_q(1)$である。各非主指標$\chi \ne \chi_0$については、<!--ref:primes-in-progressions#prop-39-1|命題 {n}.1-->[命題 39.1](#prop-39-1)<!--/ref--> (2)により$L(1, \chi) \ne 0$が成り立つため、<!--ref:dirichlet-l-continuation#lem-38-2|第{n}章 補題 {n}.2-->[第38章 補題 38.2](./ch38-dirichlet-l-and-prime-sums.md#lem-38-2)<!--/ref--> (1)が適用でき、$s \in (1, 2]$上で$\log L(s, \chi) = O_{q, \chi}(1)$となる。さらに$\chi$の個数$\varphi(q) - 1$は$q$のみに依存する有限個であり、また<!--ref:dirichlet-l-continuation#prop-38-2|第{n}章 命題 {n}.2-->[第38章 命題 38.2](./ch38-dirichlet-l-and-prime-sums.md#prop-38-2)<!--/ref--> (1)より$\lvert R_{\log}(s; q, a)\rvert \le 1$であるため、これら非主指標と誤差の総和は$O_q(1)$に収まる。よって第$1$式が成り立つ。

第$2$式も全く同様に、<!--ref:dirichlet-l-continuation#prop-38-2|第{n}章 命題 {n}.2-->[第38章 命題 38.2](./ch38-dirichlet-l-and-prime-sums.md#prop-38-2)<!--/ref--> (2)で主指標と非主指標を分け、<!--ref:dirichlet-l-continuation#lem-38-2|第{n}章 補題 {n}.2-->[第38章 補題 38.2](./ch38-dirichlet-l-and-prime-sums.md#lem-38-2)<!--/ref--> (2)の$-\frac{L'(s, \chi_0)}{L(s, \chi_0)} = \frac{1}{s - 1} + O_q(1)$、<!--ref:dirichlet-l-continuation#lem-38-2|第{n}章 補題 {n}.2-->[第38章 補題 38.2](./ch38-dirichlet-l-and-prime-sums.md#lem-38-2)<!--/ref--> (1)の$-\frac{L'(s, \chi)}{L(s, \chi)} = O_{q, \chi}(1)$（$L(1, \chi) \ne 0$による）、および$\lvert R_{\mathrm{dlog}}(s; q, a)\rvert \le 8$を組み合わせれば、$s \in (1, 2]$上で$\frac{1}{\varphi(q)(s - 1)} + O_q(1)$が得られる。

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

が成り立つ。これと(2)の第$1$式から、$1 < s < 2$のとき$\log\frac{1}{s - 1} > 0$で分子・分母を割ることができ、$s \to 1+$で

$$
\begin{aligned}
\frac{\displaystyle\sum_{p \equiv a \pmod q} \frac{1}{p^s}}{\displaystyle\sum_{p \in \mathcal{P}} \frac{1}{p^s}}
&= \frac{\frac{1}{\varphi(q)}\log\frac{1}{s - 1} + O_q(1)}{\log\frac{1}{s - 1} + O(1)} \\
&= \frac{\frac{1}{\varphi(q)} + \frac{O_q(1)}{\log\frac{1}{s - 1}}}{1 + \frac{O(1)}{\log\frac{1}{s - 1}}}
\xrightarrow{s \to 1+} \frac{1}{\varphi(q)}
\end{aligned}
$$

を得る。また$q$を割り切る素数$p \mid q$の個数は有限であるため、$0 \le \sum_{p \mid q} p^{-s} \le \sum_{p \mid q} 1 = O_q(1)$であり、$\sum_{p \nmid q} p^{-s} = \log\frac{1}{s - 1} + O_q(1)$が成り立つ。よって分母を$p \nmid q$に限った比も同じく$\frac{1}{\varphi(q)}$へ収束する。$\blacksquare$

なお$\gcd(a, q) > 1$の非互いに素な合同類では、<!--ref:primes-in-progressions#thm-39-2|定理 {n}.2-->[定理 39.2](#thm-39-2)<!--/ref--> (1)より$\#\mathcal{P}(q, a) \le 1$であるため、相対自然密度もディリクレ密度もともに$0$である。一方、$\gcd(a, q) = 1$の既約剰余類ではディリクレ密度$\frac{1}{\varphi(q)}$が無限級数の極限$s \to 1+$として確定したが、素数を有限の上限$N$で打ち切ったときの重み付き比率や、$s \to 1+$と$N \to \infty$の順序を入れ替えた極限がどう振る舞うかは自明ではない。次節で具体例と漸近評価によってこれを確かめよう。

---

<a id="sec-39-4"></a>
## §39.4 有限の打切りと二つの極限

::: prereq
### アーベルの部分和分 | <!--ref:arithmetic-abel#thm-1-3|第{n}章 §{n}.3 定理 {n}.3-->[第1章 §1.3 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref-->
部分和関数$A(x) = \sum_{1 \le n \le x} a_n$と$f \in C^1([y, x])$（$0 \le y < x$）に対する部分和分公式$\sum_{y < n \le x} a_n f(n) = A(x)f(x) - A(y)f(y) - \int_y^x A(t)f'(t)\,dt$。

### チェビシェフの上界とメルテンスの初等評価 | <!--ref:prime-map#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->・<!--ref:prime-map#thm-2-3|§{n}.3 定理 {n}.3-->[§2.3 定理 2.3](./ch02-chebyshev-and-prime-error.md#thm-2-3)<!--/ref-->
すべての$x \ge 2$に対する$\pi(x) \ll \frac{x}{\log x}$、$\sum_{p \le x}\frac{\log p}{p} = \log x + O(1)$、および$\sum_{p \le x}\frac{1}{p} = \log\log x + B_{\mathrm{M}} + O(1/\log x)$。

### 法$4$・法$3$の素数レースと$L(1, \chi_4), L(1, \chi_3)$の値 | <!--ref:dirichlet-characters#sec-37-2|第{n}章 §{n}.2-->[第37章 §37.2](./ch37-dirichlet-characters-and-l-functions.md#sec-37-2)<!--/ref-->・<!--ex:dirichlet-l-continuation#exr-38-1|第{n}章 問題 {n}.1-->[第38章 問題 38.1](../exercises/ex38.md#exr-38-1)<!--/ex-->
法$q \in \{4, 3\}$における$p \equiv \pm 1 \pmod q$の素数計数比較、および積分表示による$L(1, \chi_4) = \frac{\pi}{4}$と$L(1, \chi_3) = \frac{\pi}{3\sqrt{3}}$。

### 実非主指標の正値性と算術級数定理 | <!--ref:primes-in-progressions#prop-39-1|§{n}.2 命題 {n}.1-->[§39.2 命題 39.1](#prop-39-1)<!--/ref-->・<!--ref:primes-in-progressions#thm-39-2|§{n}.3 定理 {n}.2-->[§39.3 定理 39.2](#thm-39-2)<!--/ref-->
実非主指標に対する$L(1, \chi) > 0$、および$\gcd(a, q) = 1$・実数$s \in (1, 2]$に対する$\sum_{p \equiv a \pmod q} p^{-s} = \frac{1}{\varphi(q)}\log\frac{1}{s - 1} + O_q(1)$とディリクレ密度$\frac{1}{\varphi(q)}$。
:::

ここで<!--ref:dirichlet-characters#sec-37-2|第{n}章 §{n}.2-->[第37章 §37.2](./ch37-dirichlet-characters-and-l-functions.md#sec-37-2)<!--/ref-->の素数レースとも直結する法$q = 4$および$q = 3$の場合を手がかりに、素数の切断上限$N$と実変数$s \to 1+$の$2$つの極限がどう関わるかを調べよう。

法$q = 4$の実非主指標$\chi_4$（$\chi_4(1) = 1,\ \chi_4(3) = -1$、偶数で$0$）と法$q = 3$の実非主指標$\chi_3$（$\chi_3(1) = 1,\ \chi_3(2) = -1$、$3$の倍数で$0$）の$s = 1$における値は、<!--ex:dirichlet-l-continuation#exr-38-1|第{n}章 問題 {n}.1-->[第38章 問題 38.1](../exercises/ex38.md#exr-38-1)<!--/ex--> (1)で導いた積分表示により

$$
\begin{aligned}
L(1, \chi_4)
&= \int_0^1 \frac{dx}{1 + x^2} = \frac{\pi}{4} \approx 0.785398, \\
L(1, \chi_3)
&= \int_0^1 \frac{dx}{1 + x + x^2} = \frac{\pi}{3\sqrt{3}} \approx 0.604600
\end{aligned}
$$

と厳密に求まる（いずれも正値であり、<!--ref:primes-in-progressions#prop-39-1|命題 {n}.1-->[命題 39.1](#prop-39-1)<!--/ref--> (1)の実例になっている）。また実数$s \ge 1$に対し、$K$周期部分和$S_{qK}(s, \chi) := \sum_{n=1}^{qK}\chi(n)n^{-s}$は非零項が絶対値単調減少の交代級数となるため、打切り誤差は$0 < L(s, \chi) - S_{qK}(s, \chi) \le (qK + 1)^{-s}$で抑えられる。

次に、素数の**切断上限**（cutoff）を表す自然数$N \in \mathbb{N}$と**実変数**$s \ge 1$を導入する。一般の法$q \in \mathbb{N}$と$\gcd(a, q) = 1$を満たす合同類$a \in \mathbb{Z}$に対し、$N$以下の合同類$a \pmod q$の素数に重み$p^{-s}$を付けた有限和を

$$
W_a(s; q, N) := \sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p^s}
$$

と定め、分母$\sum_{p \le N,\, p \nmid q} p^{-s} > 0$となる$N$に対して既約剰余類全体の素数重み和に占める比率を

$$
R_a(s; q, N) := \frac{W_a(s; q, N)}{\displaystyle\sum_{\substack{p \le N \\ p \nmid q}} \frac{1}{p^s}}
$$

と定義する。

とくに$q \in \{4, 3\}$のとき、$\varphi(q) = 2$であり$p \nmid q$の素数は$p \equiv q - 1 \equiv -1 \pmod q$と$p \equiv 1 \pmod q$の$2$類に分かれる。ここで$q = 4$では$p = 2 \mid 4$が除外されるため$N = 2$では分母が$0$になるが、**切断上限を整数$N \ge 3$**にとれば、$q = 4$では最小の奇素数$p = 3$、$q = 3$では最小の素数$p = 2$が和に含まれるため、任意の実数$s \ge 1$で分母は厳密に正となる。そこで法$q \in \{4, 3\}$を固定したときの略記として、**$N \ge 3$と実数$s \ge 1$**に対して各類の重み和と比率を

$$
\begin{aligned}
W_-(s; N) &:= \sum_{\substack{p \le N \\ p \equiv -1 \pmod q}} \frac{1}{p^s}, \\
W_+(s; N) &:= \sum_{\substack{p \le N \\ p \equiv 1 \pmod q}} \frac{1}{p^s}, \\
R_-(s; N) &:= \frac{W_-(s; N)}{W_-(s; N) + W_+(s; N)}, \\
R_+(s; N) &:= \frac{W_+(s; N)}{W_-(s; N) + W_+(s; N)}
\end{aligned}
$$

と定める（分母$W_-(s; N) + W_+(s; N) = \sum_{p \le N,\, p \nmid q} p^{-s} > 0$は$q = 4$なら$3$以上の奇素数のみの和である）。また$s > 1$が$1$に近づく速さを表す実パラメータ$t \ge 0$を$s = 1 + 10^{-t}$（すなわち$t = \log_{10}\frac{1}{s - 1}$）とおく。

$q = 4,\ N = 100000$の実例を見ると、$3 \le p \le 100000$の奇素数は$p \equiv 1 \pmod 4$が$4783$個、$p \equiv 3 \pmod 4$が$4808$個あり、単純な個数比では$-1$類は約$50.13\%$である。ところが重み$p^{-s}$を付けて$t = 4$（$s = 1.0001$）で計算すると、$R_-(1.0001; N)$は$N = 100, 1000, 10000, 100000$の順に約$0.62225,\ 0.59812,\ 0.58415,\ 0.57590$となり、$N = 100000$でも$\frac{1}{2}$との差が約$+0.0759$残る。有限の$N = 100000$を固定して先に$s \downarrow 1$とした値$R_-(1; 100000)$も丸め近似値$0.57587354$（約$57.59\%$）に留まって、この$N$では$\frac{1}{2}$にならない<!--mn:mn-39-6-->。

::: margin mn-39-6 | 有限打切りで偏りが残る理由 | この$N$では$\frac{1}{2}$にならない
最小の奇素数$p = 3 \equiv -1 \pmod 4$だけで重み$1/3 \approx 0.3333$を持ちますが、$100000$以下のすべての奇素数の逆数和$\sum_{3 \le p \le 100000} 1/p$はメルテンス評価（<!--ref:prime-map#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-chebyshev-and-prime-error.md#thm-2-3)<!--/ref-->）の通り$\log\log 100000$程度で非常にゆっくりしか増えないため、先頭の$p = 3$が与える偏りが有限の$N$を固定したままでは消えません。
:::

なぜこうなるのか。<!--ref:primes-in-progressions#thm-39-2|定理 {n}.2-->[定理 39.2](#thm-39-2)<!--/ref--> (3)のディリクレ密度$\frac{1}{\varphi(q)}$（$q \in \{3, 4\}$では$\frac{1}{2}$）は、各類$a$に対して**先に$N \to \infty$**をとって無限級数を作ったあとで**$s \to 1+$**をとる反復極限

$$
\lim_{s \to 1+}\left(\lim_{N \to \infty} R_a(s; q, N)\right) = \frac{1}{\varphi(q)}
$$

によって定まる。では順序を逆にして、有限の$N$を固定したまま先に$s \to 1+$をとって$R_a(1; q, N)$を作り、後から$N \to \infty$をとる逆順の反復極限はどうなるだろうか。実は相対自然密度の存在をまったく使わずに、<!--ref:primes-in-progressions#thm-39-2|定理 {n}.2-->[定理 39.2](#thm-39-2)<!--/ref--> (2)とチェビシェフ・メルテンス評価だけから各合同類の逆数部分和の評価と逆順極限の一致を証明できる。

<a id="prop-39-2"></a>
> **命題 39.2（算術級数の素数逆数部分和と逆順の反復極限）**
> $q \in \mathbb{N}$とし、$a \in \mathbb{Z}$は$\gcd(a, q) = 1$を満たすとする。
>
> 1. **算術級数の素数逆数部分和の漸近評価**
>    すべての実数$N \ge 3$に対して、
>
>    $$
>    \sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p}
>    = \frac{1}{\varphi(q)}\log\log N + O_q(1)
>    $$
>
>    が成り立つ。
> 2. **逆順の反復極限の一致**
>    $s \to 1+$を先にとり後から$N \to \infty$をとる反復極限も存在し、ディリクレ密度に一致する：
>
>    $$
>    \begin{aligned}
>    \lim_{N \to \infty}\left(\lim_{s \to 1+} R_a(s; q, N)\right)
>    &= \lim_{N \to \infty} \frac{\displaystyle\sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p}}{\displaystyle\sum_{\substack{p \le N \\ p \nmid q}} \frac{1}{p}} \\
>    &= \frac{1}{\varphi(q)}.
>    \end{aligned}
>    $$
>
>    とくに$q \in \{4, 3\}$（$\varphi(q) = 2$）では$\lim_{N \to \infty}\lim_{s \to 1+} R_\pm(s; N) = \lim_{s \to 1+}\lim_{N \to \infty} R_\pm(s; N) = \frac{1}{2}$が成り立つ。

**証明.** **(1)** 実数$N \ge 3$を任意にとり、$\delta := \frac{1}{\log N}$および$s := 1 + \delta$とおく。$N \ge 3 > e$より$\log N > 1$であるから$0 < \delta < 1$、したがって$s = 1 + \delta \in (1, 2)$となり<!--ref:primes-in-progressions#thm-39-2|定理 {n}.2-->[定理 39.2](#thm-39-2)<!--/ref--> (2)を適用できる。

和の差を$p \le N$の項と$p > N$の尾部に分けると、

$$
\begin{aligned}
&\sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p}
- \sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p^{1 + \delta}} \\
&\quad = \sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1 - p^{-\delta}}{p}
- \sum_{\substack{p > N \\ p \equiv a \pmod q}} \frac{1}{p^{1 + \delta}}
\end{aligned}
$$

が成り立つ。

まず$p \le N$の重み差を評価する。任意の実数$y \ge 0$に対して$1 - e^{-y} \le y$が成り立つため（$g(y) := y - 1 + e^{-y}$は$g(0) = 0$かつ$g'(y) = 1 - e^{-y} \ge 0$）、$y = \delta\log p > 0$へ適用すれば$0 < 1 - p^{-\delta} = 1 - e^{-\delta\log p} \le \delta\log p$を得る。和の範囲を全素数$p \le N$へ広げ、メルテンスの評価（<!--ref:prime-map#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-chebyshev-and-prime-error.md#thm-2-3)<!--/ref--> (1)）を適用すると、

$$
\begin{aligned}
0 \le \sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1 - p^{-\delta}}{p}
&\le \delta\sum_{p \le N} \frac{\log p}{p} \\
&= \frac{1}{\log N}\bigl(\log N + O(1)\bigr) \\
&= O(1)
\end{aligned}
$$

となる。

次に$p > N$の尾部を評価する。非負項より和の範囲を全素数$p > N$へ広げ、$0 \le \sum_{p > N,\, p \equiv a \pmod q} p^{-1 - \delta} \le \sum_{p > N} p^{-1 - \delta}$とする。任意の実数$M > N$に対し、素数の指示数列$a_n = \mathbf{1}_{\mathcal{P}}(n)$（部分和関数は$\pi(t)$）と$f(t) = t^{-1 - \delta} \in C^1([N, M])$にアーベルの部分和分公式（<!--ref:arithmetic-abel#thm-1-3|第{n}章 §{n}.3 定理 {n}.3-->[第1章 §1.3 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref--> (1)）を適用すると、

$$
\begin{aligned}
\sum_{N < p \le M} \frac{1}{p^{1 + \delta}}
&= \frac{\pi(M)}{M^{1 + \delta}} - \frac{\pi(N)}{N^{1 + \delta}} \\
&\qquad + (1 + \delta)\int_N^M \frac{\pi(t)}{t^{2 + \delta}}\,dt
\end{aligned}
$$

が得られる。ここでチェビシェフの不等式（<!--ref:prime-map#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->）より絶対定数$C_2 > 0$が存在してすべての$t \ge 2$で$\pi(t) \le C_2\frac{t}{\log t}$が成り立つ。$\delta > 0$より$M \to \infty$のとき$0 \le \frac{\pi(M)}{M^{1 + \delta}} \le \frac{C_2}{M^\delta \log M} \to 0$であり、また$-\frac{\pi(N)}{N^{1 + \delta}} \le 0$および$1 + \delta < 2$（有界）である。よって$M \to \infty$の極限をとり、積分変数$u := \delta\log t = \frac{\log t}{\log N}$（$t = N$で$u = 1$、$\frac{dt}{t\log t} = \frac{du}{u}$、$t^{-\delta} = e^{-u}$）へ置換すると、

$$
\begin{aligned}
0 \le \sum_{p > N} \frac{1}{p^{1 + \delta}}
&\le 2C_2 \int_N^\infty \frac{dt}{t^{1 + \delta}\log t} \\
&= 2C_2 \int_1^\infty \frac{e^{-u}}{u}\,du \\
&\le 2C_2 \int_1^\infty e^{-u}\,du \\
&= \frac{2C_2}{e} = O(1)
\end{aligned}
$$

と抑えられる（$u \ge 1$より$\frac{e^{-u}}{u} \le e^{-u}$）。

一方、<!--ref:primes-in-progressions#thm-39-2|定理 {n}.2-->[定理 39.2](#thm-39-2)<!--/ref--> (2)の第$1$式に$s = 1 + \delta \in (1, 2)$を代入すると、$\log\frac{1}{s - 1} = \log\frac{1}{\delta} = \log\log N$であるから

$$
\sum_{\substack{p \in \mathcal{P} \\ p \equiv a \pmod q}} \frac{1}{p^{1 + \delta}}
= \frac{1}{\varphi(q)}\log\log N + O_q(1)
$$

を得る。以上の$3$つの評価を元の差の等式にまとめれば、すべての$N \ge 3$に対して

$$
\sum_{\substack{p \le N \\ p \equiv a \pmod q}} \frac{1}{p}
= \frac{1}{\varphi(q)}\log\log N + O_q(1)
$$

が証明される。

**(2)** 固定した$N \ge 3$に対して（分母$\sum_{p \le N,\, p \nmid q} p^{-s} > 0$となる$N$では）、$R_a(s; q, N)$は有限個の連続関数$p^{-s}$の商であるから$s = 1$で連続であり、$\lim_{s \to 1+} R_a(s; q, N) = R_a(1; q, N)$が成り立つ。

分母については<!--ref:prime-map#thm-2-3|第{n}章 §{n}.3 定理 {n}.3-->[第2章 §2.3 定理 2.3](./ch02-chebyshev-and-prime-error.md#thm-2-3)<!--/ref--> (2)と$0 \le \sum_{p \mid q,\ p \le N}\frac{1}{p} = O_q(1)$より$\sum_{p \le N,\, p \nmid q} \frac{1}{p} = \log\log N + O_q(1)$（とくに十分大きな$N$で正、$q \in \{4, 3\}$ではすべての$N \ge 3$で正）となる。これと(1)の分子をともに$\log\log N > 0$で割って$N \to \infty$をとれば、

$$
\begin{aligned}
\lim_{N \to \infty}\left(\lim_{s \to 1+} R_a(s; q, N)\right)
&= \lim_{N \to \infty} \frac{\frac{1}{\varphi(q)}\log\log N + O_q(1)}{\log\log N + O_q(1)} \\
&= \frac{1}{\varphi(q)}
\end{aligned}
$$

が従う。$\blacksquare$

ここで注意したいのは、<!--ref:primes-in-progressions#prop-39-2|命題 {n}.2-->[命題 39.2](#prop-39-2)<!--/ref-->の証明は相対自然密度$\lim_{x \to \infty}\frac{\pi(x; q, a)}{\pi(x)} = \frac{1}{\varphi(q)}$を一切前提とせず、<!--ref:primes-in-progressions#thm-39-2|定理 {n}.2-->[定理 39.2](#thm-39-2)<!--/ref--> (2)を$s = 1 + \frac{1}{\log N}$で使うだけで完結している点である。また余剰項が$\frac{O_q(1)}{\log\log N}$の速さでしか減衰しないことこそが、$N = 100000$（$\log\log 100000 \approx 2.44$）の段階でもなお$R_-(1; 100000) - \frac{1}{2} \approx +0.0759$の偏りが残っていた理由にほかならない。

::: tip ここを覚えておこう（後の章への伏線）：$L(s, \chi)$の関数等式と数体のゼータ分解
本章では実数軸上の極限$s \to 1+$に絞って$L(1, \chi) \ne 0$と算術級数定理・素数逆数和の漸近評価を証明しました。さらに素数計数関数$\pi(x; q, a)$の誤差項へ迫るには、複素平面全域における$L(s, \chi)$の対称性や臨界帯の零点分布へ踏み込む必要があります。以降の章の予告として、次章（<!--ch:gauss-sums-functional-eq-->[第40章](../outline.md#ch-gauss-sums-functional-eq)<!--/ch-->）ではガウス和$G(\chi)$と原始指標に対する$L(s, \chi)$の関数等式を導入し、続く<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->でディリクレ$L$関数の一般化リーマン予想（GRH）と二次ひねり素数和の片側帰着を確立します。

さらに第VI部（<!--ch:number-fields..dedekind-hecke-->[第42章](../outline.md#ch-number-fields)〜[第44章](../outline.md#ch-dedekind-hecke)<!--/ch-->）では、<!--ref:primes-in-progressions#sec-39-2|§{n}.2-->[§39.2](#sec-39-2)<!--/ref-->で出会った畳み込み$\mathbf{1} * \chi$の和$\zeta(s)L(s, \chi)$が、$2$次体$K$の基本判別式$\Delta$（符号と素数$2$での値に注意を要する）に付随する原始二次指標$\chi_\Delta$を用いることで、$K$の整数環におけるイデアルを数えるデデキントゼータ関数$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$として再登場します。とくに$\chi_\Delta(p) = -1$となる不活性素数が$p^{2m}$という偶数乗のみで現れ$f(p^k)$が偶奇で$1, 0$を繰り返す構造は後の章でも現れますが、第VII部（<!--ch:arithmetic-lower-bound-->[第51章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->）の算術的下界にはこの分解だけでは足りず、別の仕掛けを要します。
:::

---

<a id="sec-39-5"></a>
## §39.5 演習問題

---

<a id="col-39-01"></a>
::: info 章末余白コラム：ディリクレと類数公式
- **1837年論文第11節と1838–1839年の二部作・類数公式**
  <!--ch:dirichlet-characters-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)<!--/ch-->の余白コラムで触れた1837年の算術級数定理論文（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)）において、最大の難関はまさに本編<!--ref:primes-in-progressions#sec-39-2|§{n}.2-->[§39.2](#sec-39-2)<!--/ref-->で扱った「一般の法における実非主指標で$L(1)$に相当する級数の和が$0$にならないこと」であった。公刊論文の**原著第11節**でディリクレ自身が記している通り、彼は発表時の複雑な証明を省略し、代わりにこの級数が$2$次形式の類数と結びつくことを説明したうえで詳細な研究を別論文へ委ねた。

  その続編として1838年から1839年にかけて刊行された二部作『*Recherches sur diverses applications de l'analyse infinitésimale à la théorie des nombres*』において、ディリクレは$2$次形式の**類数公式**を確立した（[`[DirHist]`](../references/bibliography.md#bib-dirhist) p. 2）。歴史的背景と後の展望を述べると、原始実非主指標と$2$次体の基本判別式の対応および類数公式は本書では証明していない代数的整数論の外部入力であるが、この公式によって**原始**実非主指標$\chi^*$の$L(1, \chi^*)$は正の整数である類数$h$と、虚$2$次体では円周率$\pi$を、実$2$次体では基本単数の**対数**を含む正の因子の積として表されるため$L(1, \chi^*) > 0$が従う。<!--ref:primes-in-progressions#sec-39-4|§{n}.4-->[§39.4](#sec-39-4)<!--/ref-->で見た$L(1, \chi_4) = \frac{\pi}{4}$や$L(1, \chi_3) = \frac{\pi}{3\sqrt{3}}$に現れる$\pi$、および<!--ex:primes-in-progressions#exr-39-3|問題 {n}.3-->[問題 39.3](../exercises/ex39.md#exr-39-3)<!--/ex-->の$L(1, \chi_8) = \frac{\log(1 + \sqrt{2})}{\sqrt{2}}$に現れる対数因子はこれに対応する。他方、**非原始**実非主指標$\chi \bmod q$（導手$f > 1$）では、原始指標の値$L(1, \chi^*)$に余分な素因数の正のオイラー因子$\prod_{p \mid q,\, p \nmid f}\bigl(1 - \frac{\chi^*(p)}{p}\bigr) > 0$が掛かる（<!--ex:primes-in-progressions#exr-39-3|問題 {n}.3-->[問題 39.3](../exercises/ex39.md#exr-39-3)<!--/ex--> (1)で証明する）。ただし類数公式を通じる歴史的経路では土台の$L(1, \chi^*) > 0$に上記の未証明の外部入力を要するのに対し、本編<!--ref:primes-in-progressions#sec-39-2|§{n}.2-->[§39.2](#sec-39-2)<!--/ref-->（<!--ref:primes-in-progressions#prop-39-1|命題 {n}.1-->[命題 39.1](#prop-39-1)<!--/ref--> (1)）は原始・非原始を分けずに直接$L(1, \chi) > 0$を自己完結的に証明している。

- **1837年原典・続編・後年の別証の区別**
  歴史的経緯としては、①1837年の算術級数定理論文（[`[Dir1837]`](../references/bibliography.md#bib-dir1837)）、②類数公式によって実非主指標の非消滅を示した1838–1839年の続編二部作（[`[DirHist]`](../references/bibliography.md#bib-dirhist) p. 2）、③類数公式を経由せず解析的に$L(1, \chi) \ne 0$を示す後年の別証の$3$つが区別される。本章<!--ref:primes-in-progressions#sec-39-2|§{n}.2-->[§39.2](#sec-39-2)<!--/ref-->の証明は、そのうち後年の別証にあたり、ランダウが1905年論文[`[Lan1905]`](../references/bibliography.md#bib-lan1905)（p. 536）で与えた非負係数ディリクレ級数の一般定理（<!--ref:landau-positivity#thm-35-1|第{n}章 §{n}.1 定理 {n}.1-->[第35章 §35.1 定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref--> (1)）を$\mathbf{1} * \chi$へ応用して構成したものである。
:::
