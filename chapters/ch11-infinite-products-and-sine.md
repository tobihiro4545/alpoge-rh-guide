# 第<!--chnum:infinite-products-->11<!--/chnum-->章 無限個の零点から関数を組む——無限積の収束理論と$\sin\pi z$の分解

<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->では有理型関数の局所構造と偏角の原理を築き、有限領域の中の零点を数える術を手に入れた。次はいよいよ逆向きの問題――**「無限個の零点から関数を組み立てられるか」**へ挑もう。

<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch--><!--ref:zeta-euler#sec-4-4|§{n}.4-->[§4.4](./ch04-zeta-and-euler-product.md#sec-4-4)<!--/ref-->では有限次多項式を根から因数分解して$\zeta(2) = \frac{\pi^2}{6}$を導き、同章の<!--ref:zeta-euler#col-04-01|章末余白コラム-->[章末余白コラム](./ch04-zeta-and-euler-product.md#col-04-01)<!--/ref-->ではオイラーの1735年論文（[`[Eul1735]`](../references/bibliography.md#bib-eul1735)）が正弦関数にも同じ発想を向けたことに触れた。実際に$\sin(\pi z)$の零点$z \in \mathbb{Z}$から候補の式を組み立ててみよう。まず$z = 1, -1$の$2$つの根に対して、原点$z = 0$で値$1$をとる一次因子を正負で対にすると$(1 - z)(1 + z) = 1 - z^2$が作れる。同様に各$n = 1, 2, \dots$の根$z = \pm n$を$\bigl(1 - \frac{z}{n}\bigr)\bigl(1 + \frac{z}{n}\bigr) = 1 - \frac{z^2}{n^2}$と対にし、さらに原点$z = 0$の零点と傾き$\pi$を合わせる$\pi z$を前に掛ければ、

$$
\sin(\pi z) = \pi z \prod_{n=1}^\infty \left(1 - \frac{z^2}{n^2}\right)
$$

という候補が浮かび上がる。この等式を複素解析として完全に正当化したい。しかし無限個の零点を扱う場面では、有限次多項式にはなかった$3$つの大きな関門が現れる。
第$1$の関門は**無限積の収束定義そのもの**である。たとえば$\prod_{n=1}^\infty \frac{1}{2}$は因子が$1$つも$0$でないのに部分積が$0$へ潰れてしまう。「積が$0$になるのは因子が$0$のときだけ」という多項式の原則を守るには、零因子が有限個にとどまり、それらを除いた尾部部分積が$0$でない有限値へ収束するときだけ収束と定める必要がある。
第$2$の関門は**零点の対称な組み方**である。$\sin(\pi z)$の零点は$\mathbb{Z}$であり、正負を対に束ねた積$\prod_{n=1}^\infty (1 - z^2/n^2)$は絶対収束する一方、片側だけの$1$次因子を並べた$\prod_{n=1}^\infty (1 - z/n)$は$z \ne 0$で発散し、打ち切り幅の比を変えると余分な指数因子$e^{cz}$まで飛び出してしまう。
第$3$の関門は**同じ零点を持つ$2$関数の識別**である。整関数$g(z)$に対する$e^{g(z)}$のように、どこでも$0$にならない無零点因子を掛けても零点の位置と重複度は変わらない。たとえば$g(z) = z^2$をとった$e^{z^2}\sin(\pi z)$と$\sin(\pi z)$は、すべての整数$\mathbb{Z}$を$1$位の零点として共有し、さらに原点での微分係数までもともに$\pi$で一致するのに、$z = \frac{1}{2}$では$e^{1/4} \ne 1$という別々の値をとる。零点から関数を一意には決められないにもかかわらず、どうすれば$e^{g(z)}$のような余分な無零点因子の余地を排し、無限積の方から$\sin(\pi z)$そのものを確定できるのだろうか。

本章ではまず<!--ref:infinite-products#sec-11-1|§{n}.1-->[§11.1](#sec-11-1)<!--/ref-->で零への崩壊を防ぐ**無限積の収束理論**と項別対数微分を築き、続いて<!--ref:infinite-products#sec-11-2|§{n}.2-->[§11.2](#sec-11-2)<!--/ref-->で半整数辺の正方形周回路に留数定理を適用して**$\pi\cot(\pi z)$の部分分数展開**を導く。最後に<!--ref:infinite-products#sec-11-3|§{n}.3-->[§11.3](#sec-11-3)<!--/ref-->で両者の対数微分と原点での振る舞いを比較して両者の比が恒等的に$1$となること（$e^{g(z)}$のような余分な無零点因子が付かないこと）を確定し、**正弦関数の無限積表示**・**ウォリスの積**・**バーゼル問題$\zeta(2) = \frac{\pi^2}{6}$の厳密別証**を完成させて、次章（<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->）の$1/\Gamma(s)$や<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->のアダマール分解定理へ繋ぐ。

---

<a id="sec-11-1"></a>
## §11.1 無限積の収束理論――零への崩壊と対数の橋

::: prereq
### ワイエルシュトラスのM判定法 | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->
優級数による絶対かつ一様な収束判定。

### 指数関数・主値対数$\operatorname{Log}$ | <!--ref:complex-powers#thm-6-4|第{n}章 §{n}.4 定理 {n}.4-->[第6章 §6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->
指数関数の無零点性（<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->）、主値対数の正則性と$|w| < 1$でのべき級数展開。

### コーシーの評価式・ワイエルシュトラスの収束定理 | <!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->
コーシーの評価式（<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->）、零点の孤立性（<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）、正則関数列の広義一様極限と項別微分。
:::

無限積$\prod_{n=1}^\infty a_n$の収束を「部分積$\prod_{n=1}^N a_n$の極限の存在」だけで定義してはいけない理由を最初に確認しよう。もしそれでよいとしてしまうと、$\prod_{n=1}^\infty \frac{1}{2}$や$\prod_{n=2}^\infty \bigl(1 - \frac{1}{n}\bigr)$（部分積$\frac{1}{N} \to 0$）のように全因子が$0$でないのに極限が$0$へ潰れる積まで「収束」と認めざるを得なくなり、また$a_1 = 0,\ a_n = n\ (n \ge 2)$のように残りが$\infty$へ発散する積まで$P_N = 0$で収束扱いになる。これでは**「積が$0 \iff$ある因子が$0$」**という多項式以来の最も大切な性質が崩れてしまう。そこで複素解析では、有限個の先頭項を除いた尾部部分積が**$0$でない有限値**へ収束することを要求する。

<a id="def-11-1"></a>
> **定義 11.1（複素無限積の収束）**
> 複素数列$\{a_n\}_{n=1}^\infty$に対する無限積$\prod_{n=1}^\infty a_n$が**収束する**（converges）とは、ある番号$N_0 \in \mathbb{N}$が存在して、
>
> 1. すべての$n \ge N_0$に対し$a_n \ne 0$であり、
> 2. 尾部部分積$Q_N := \prod_{n=N_0}^N a_n$（$N \ge N_0$）が$N \to \infty$で**$0$でない複素数**$Q \in \mathbb{C} \setminus \{0\}$に収束する
>
> ことをいう。このとき値を$\prod_{n=1}^\infty a_n := \bigl(\prod_{n=1}^{N_0 - 1} a_n\bigr)Q$（$N_0 = 1$なら$Q$）と定め、満たさないとき**発散する**（diverges）という<!--mn:mn-11-1-->。

::: margin mn-11-1 | $N_0$の独立性と必要条件 | 尾部部分積$Q_N := \prod_{n=N_0}^N a_n$（$N \ge N_0$）
別の$N_1 > N_0$をとっても$\prod_{n=N_0}^{N_1 - 1} a_n \ne 0$より収束性も値も不変です。収束積では$\prod_{n=1}^\infty a_n = 0 \iff \exists n,\ a_n = 0$が成り立ち、$a_N = Q_N / Q_{N-1} \to 1$ゆえ$a_n = 1 + u_n$と書いたとき$u_n \to 0$が必要条件です。
:::

無限積$\prod (1 + w_n)$の収束を調べる常套手段は、主値対数をとって$\sum \operatorname{Log}(1 + w_n)$という**無限級数**へ変換することである。$|w| \le \frac{1}{2}$の範囲では$\operatorname{Log}(1 + w) = w - \frac{w^2}{2} + \frac{w^3}{3} - \dots$の絶対値が$|w|$と同程度（$\frac{1}{2}|w| \le |\operatorname{Log}(1 + w)| \le \frac{3}{2}|w|$）に抑えられ、しかも線形近似$w$との差が$|w|^2$で抑えられる。実はこの$2$次誤差評価$|\operatorname{Log}(1 + w) - w| \le |w|^2$が、第III部へ進む次章（<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->）のガンマ積や<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->のアダマール分解定理でも何度も切り札になる<!--mn:mn-11-2-->。

::: margin mn-11-2 | 条件収束の微妙さ | $|\operatorname{Log}(1 + w) - w| \le |w|^2$
実数でも$\prod_{n=1}^\infty \bigl(1 + \frac{(-1)^{n-1}}{n}\bigr)$は隣接$2$因子の積が$\frac{2k}{2k - 1}\cdot\frac{2k - 1}{2k} = 1$となって$1$へ収束します（対数展開で見ても、$\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}$の収束だけでなく$2$次項の和$\sum_{n=1}^\infty \frac{1}{n^2}$が収束することが効いています）。一方、$\sum_{n=2}^\infty \frac{(-1)^n}{\sqrt{n}}$は収束するのに、$\sum_{n=2}^\infty \log\bigl(1 + \frac{(-1)^n}{\sqrt{n}}\bigr)$では$2$次の項$-\frac{1}{2n}$の和が$-\infty$へ発散するため、$\prod_{n=2}^\infty \bigl(1 + \frac{(-1)^n}{\sqrt{n}}\bigr)$は$0$へ潰れて発散します（<!--ex:infinite-products#exr-11-1|問題 {n}.1-->[問題 11.1](../exercises/ex11.md#exr-11-1)<!--/ex-->）。
:::

<a id="lem-11-1"></a>
> **補題 11.1（主値対数$\operatorname{Log}(1 + w)$の線形近似評価）**
> $|w| \le \frac{1}{2}$を満たすすべての$w \in \mathbb{C}$に対し、
>
> $$
> |\operatorname{Log}(1 + w) - w| \le |w|^2,
> $$
>
> とくに$\frac{1}{2}|w| \le |\operatorname{Log}(1 + w)| \le \frac{3}{2}|w|$が成り立つ。

**証明.** <!--ref:complex-powers#thm-6-4|第{n}章 定理 {n}.4-->[第6章 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref--> (3)の展開$\operatorname{Log}(1 + w) = \sum_{k=1}^\infty \frac{(-1)^{k-1}}{k}w^k$と$|w| \le \frac{1}{2}$より、
$$
\begin{aligned}
|\operatorname{Log}(1 + w) - w|
&\le \frac{1}{2}\sum_{k=2}^\infty |w|^k \\
&= \frac{|w|^2}{2(1 - |w|)} \\
&\le |w|^2 \le \frac{1}{2}|w|.
\end{aligned}
$$
三角不等式から$\frac{1}{2}|w| \le |\operatorname{Log}(1 + w)| \le \frac{3}{2}|w|$を得る。$\blacksquare$

この評価をM判定法と組み合わせれば、正則関数の無限積に関する基本定理（収束・正則性・零点と重複度の加算・項別対数微分）が一挙に確立する。

<a id="thm-11-1"></a>
> **定理 11.1（正則関数の無限積の収束・零点と位数・項別対数微分）**
> 開集合$\Omega \subset \mathbb{C}$上で正則な関数列$\{f_n\}_{n=1}^\infty$が、$\Omega$内の任意の非空コンパクト集合$K \subset \Omega$に対して
>
> $$
> \sum_{n=1}^\infty \sup_{z \in K}|f_n(z)| < \infty
> $$
>
> を満たすとする。このとき次が成り立つ：
>
> 1. **広義一様収束と正則性**：部分積$P_N(z) := \prod_{n=1}^N (1 + f_n(z))$は$\Omega$上のある正則関数$F(z) = \prod_{n=1}^\infty (1 + f_n(z))$に広義一様収束し、各$z \in \Omega$で数値積も<!--ref:infinite-products#def-11-1|定義 {n}.1-->[定義 11.1](#def-11-1)<!--/ref-->の意味で$F(z)$へ収束する。
> 2. **零点と重複度**：任意の$z_0 \in \Omega$で$F(z_0) = 0 \iff \exists n \in \mathbb{N},\ 1 + f_n(z_0) = 0$。さらに$z_0$を含む連結成分$\Omega_0$上で各$1 + f_n \not\equiv 0$ならば、$\Omega_0$上で$F \not\equiv 0$であり、$1 + f_n(z_0) = 0$となる$n$は高々有限個で
>
>    $$
>    \operatorname{ord}_{z_0}(F) = \sum_{n=1}^\infty \operatorname{ord}_{z_0}(1 + f_n)
>    $$
>
>    が成り立つ（右辺は有限個を除き$0$の和）。
> 3. **項別対数微分**：$Z_F := \{z \in \Omega : F(z) = 0\}$を除いた$\Omega \setminus Z_F$上で、
>
>    $$
>    \frac{F'(z)}{F(z)} = \sum_{n=1}^\infty \frac{f_n'(z)}{1 + f_n(z)}
>    $$
>
>    が広義一様かつ各コンパクト集合上で絶対収束する。

**証明.** **(1)** 任意の非空コンパクト集合$K \subset \Omega$に対し$\delta > 0$を次のようにとる：$\Omega = \mathbb{C}$なら$\delta := 1$、$\Omega \ne \mathbb{C}$なら補集合$\mathbb{C} \setminus \Omega$への距離$d(z) := \inf_{w \in \mathbb{C} \setminus \Omega}|z - w|$は連続（$|d(z) - d(z')| \le |z - z'|$）かつ$K$上正ゆえ最小値$d_0 > 0$をとり、$\delta := d_0/2 > 0$とおく。開近傍と閉近傍を
$$
\begin{aligned}
U_\delta &:= \{w \in \mathbb{C} : \exists z \in K,\ |w - z| < \delta\}, \\
K_\delta &:= \{w \in \mathbb{C} : \exists z \in K,\ |w - z| \le \delta\}
\end{aligned}
$$
とおくと、$K \subset U_\delta \subset K_\delta \subset \Omega$である。$K_\delta$は有界であり、また$w_k \in K_\delta$が$w_k \to w$なら$|w_k - z_k| \le \delta$なる$z_k \in K$がコンパクト性より収束部分列$z_{k_j} \to z \in K$を持って$|w - z| \le \delta$ゆえ閉集合、したがってコンパクトである。

仮定より$M_n := \sup_{w \in K_\delta}|f_n(w)|$は$\sum_{n=1}^\infty M_n < \infty$ゆえ、ある$N_0 \in \mathbb{N}$が存在し$n \ge N_0$で$M_n \le \frac{1}{2}$となる。すると$K_\delta$上で$g_n(w) := \operatorname{Log}(1 + f_n(w))$（$n \ge N_0$）が定まり、開近傍$U_\delta$上で正則かつ$K_\delta$上で<!--ref:infinite-products#lem-11-1|補題 {n}.1-->[補題 11.1](#lem-11-1)<!--/ref-->より$|g_n(w)| \le \frac{3}{2}M_n$を満たす。<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)（M判定法）より$G_N := \sum_{n=N_0}^N g_n$は$K_\delta$上で絶対・一様に極限$G$へ収束し、<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)より$G$は$U_\delta$上正則である。

$R := 1 + \frac{3}{2}\sum_{n=N_0}^\infty M_n > 0$とおけば$K_\delta$上で$|G_N|, |G| \le R$であり、指数写像$\zeta \mapsto e^\zeta$はコンパクトな閉円板$\overline{D(0, R)}$上で一様連続である。よって尾部部分積$Q_N(w) := \prod_{n=N_0}^N (1 + f_n(w)) = e^{G_N(w)}$（<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (1)）は$K$上で$e^{G(w)}$へ一様収束する。ここで$N_0 = 1$のときは空積として$P_0 \equiv 1$と規約する。$e^{G(z)} \ne 0$ゆえ各$z \in K$で数値積は<!--ref:infinite-products#def-11-1|定義 {n}.1-->[定義 11.1](#def-11-1)<!--/ref-->の意味で$P_{N_0 - 1}(z)e^{G(z)}$へ収束する。さらに前半の有限積$P_{N_0 - 1}$は連続ゆえ$K$上有界であり、$P_N = P_{N_0 - 1}Q_N$も$K$上で$F := P_{N_0 - 1}e^G$へ一様収束し、$K$の任意性と<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->(2)から$F$は$\Omega$上正則である。

**(2)** $K = \{z_0\}$へ(1)を適用すると、ある$D(z_0, r) \subset U_\delta$上で$n \ge N_0$のとき$1 + f_n \ne 0$かつ$F(z) = P_{N_0 - 1}(z)e^{G(z)}$である。$e^{G(z)} \ne 0$ゆえ$F(z_0) = 0 \iff \exists n < N_0,\ 1 + f_n(z_0) = 0$。$\Omega_0$上で各$1 + f_n \not\equiv 0$なら、$1 \le n < N_0$の有限個の各因子は$\Omega_0$上で恒等的に零でないため、零点の孤立性（<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）より十分小さい共通の穿孔円板$D^*(z_0, r') \subset D(z_0, r) \cap \Omega_0$上ですべて非零となり、$F = P_{N_0 - 1}e^G$も$D^*(z_0, r')$上で非零ゆえ$\Omega_0$上で$F \not\equiv 0$である。各$n < N_0$の局所表示$1 + f_n(z) = (z - z_0)^{m_n}h_n(z)$（$m_n = \operatorname{ord}_{z_0}(1 + f_n),\ h_n(z_0) \ne 0$）を掛けて
$$
\begin{aligned}
F(z) &= (z - z_0)^{\sum_{n=1}^{N_0 - 1} m_n} \\
&\quad \times \left(\prod_{n=1}^{N_0 - 1} h_n(z)\right)e^{G(z)}
\end{aligned}
$$
を得、後ろの積は$z_0$で非零、$n \ge N_0$は$\operatorname{ord}_{z_0}(1 + f_n) = 0$ゆえ位数の一意性から主張を得る。

**(3)** 任意の非空コンパクト集合$K \subset \Omega \setminus Z_F$に対し、開集合$\Omega \setminus Z_F$内で(1)と同様に$\delta > 0$と$K \subset U_\delta \subset K_\delta \subset \Omega \setminus Z_F$および$N_0$をとる。(2)より全$n$で$1 + f_n$は$K_\delta$上非零であり、$U_\delta$上で$F = P_{N_0 - 1}e^G$の対数微分をとると
$$
\frac{F'(z)}{F(z)} = \sum_{n=1}^{N_0 - 1}\frac{f_n'(z)}{1 + f_n(z)} + G'(z).
$$
<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->(2)より$G'(z) = \sum_{n=N_0}^\infty g_n'(z) = \sum_{n=N_0}^\infty \frac{f_n'(z)}{1 + f_n(z)}$が$U_\delta$上広義一様収束する。各$z \in K$で$\overline{D(z, \delta/2)} \subset D(z, \delta) \subset U_\delta$ゆえ、半径$\delta/2$のコーシーの評価式（<!--ref:cauchy-integral#thm-7-5|定理 {n}.5-->[定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (3)）から$n \ge N_0$に対し
$$
\begin{aligned}
\sup_{z \in K}\left|\frac{f_n'(z)}{1 + f_n(z)}\right|
&= \sup_{z \in K}|g_n'(z)| \\
&\le \frac{2}{\delta}\sup_{w \in K_\delta}|g_n(w)|
\le \frac{3}{\delta}M_n
\end{aligned}
$$
となり、M判定法より$K$上で絶対・一様収束する。$\blacksquare$

---

<a id="sec-11-2"></a>
## §11.2 半整数正方形周回路と$\pi\cot(\pi z)$の部分分数展開

::: prereq
### 三角関数の周期性・零点 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
$\sin z,\ \cos z$の指数表示、$e^\zeta = 1 \iff \zeta \in 2\pi i\mathbb{Z}$。

### 留数定理と巻き数の計算 | <!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->
単純極の商公式（<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref-->）、半直線横断法（<!--ref:residues#prop-9-2|命題 {n}.2-->[命題 9.2](./ch09-laurent-series-and-residues.md#prop-9-2)<!--/ref-->）、留数定理。
:::

無限積$\pi z \prod_{n=1}^\infty (1 - z^2/n^2)$が$\sin(\pi z)$と（定数や$e^{g(z)}$の違いなく）本当に一致することを確かめる鍵は、両者の対数微分を比べることにある。無限積の対数微分は<!--ref:infinite-products#thm-11-1|定理 {n}.1-->[定理 11.1](#thm-11-1)<!--/ref-->(3)より$\frac{1}{z} + \sum_{n=1}^\infty \frac{2z}{z^2 - n^2}$になるから、正弦の対数微分$\pi\cot(\pi z)$もまったく同じ級数に等しいことを独立に証明できればよい！

<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->(2)の指数表示から
$$
\begin{aligned}
\sin(\pi w) &= \frac{e^{i\pi w} - e^{-i\pi w}}{2i} \\
&= \frac{e^{-i\pi w}}{2i}(e^{2\pi i w} - 1)
\end{aligned}
$$
であり、周期性から$\sin(\pi w) = 0 \iff w \in \mathbb{Z}$である。よって$\cot(\pi w) = \frac{\cos(\pi w)}{\sin(\pi w)}$は$\mathbb{C} \setminus \mathbb{Z}$上で正則で、すべての整数点$w = n \in \mathbb{Z}$に単純極を持つ。

各$N \in \mathbb{N}$に対し$R_N := N + \frac{1}{2}$とおき、$4$頂点$-R_N - iR_N \to R_N - iR_N \to R_N + iR_N \to -R_N + iR_N \to -R_N - iR_N$を反時計回りに巡る**半整数辺の正方形周回路**$\Gamma_N$をとろう。極が整数点$w \in \mathbb{Z}$に並んでいるので、辺が半整数$\pm (N + \frac{1}{2})$を通ればすべての極から距離$\frac{1}{2}$以上離れ、$\Gamma_N$上で$\cot(\pi w)$が$N$に依らない定数$2$で一様に抑えられる（このように固定の半整数だけで極を避けられるのは$\cot(\pi w)$の極の位置が$\mathbb{Z}$と最初から分かっているからであり、これに対し非自明零点の高さが未知の$\zeta'(s)/\zeta(s)$を積分する<!--ref:perron-distributions#sec-26-2|第{n}章 §{n}.2-->[第26章 §26.2](./ch26-perron-formula-and-horizontal-contours.md#sec-26-2)<!--/ref-->では、<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の零点密度をもとに零点のない高さ$T_*$を隙間から探索する必要が生じる）。

<a id="lem-11-2"></a>
> **補題 11.2（半整数辺の正方形周回路上における$\cot(\pi w)$の一様有界性）**
> 任意の$N \in \mathbb{N}$と$\Gamma_N$上のすべての点$w \in \Gamma_N$に対し、$|\cot(\pi w)| \le 2$が成り立つ（定数$2$は$N, w$に依存しない）。

**証明.** $w = x + iy \in \Gamma_N$（整数でないため$\sin(\pi w) \ne 0$）に対し、<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->(2)より$\cot(\pi w) = i\frac{e^{2\pi i w} + 1}{e^{2\pi i w} - 1}$かつ$|e^{2\pi i w}| = e^{-2\pi y}$である。
- **水平辺（$y = \pm R_N$）**：上辺$y = R_N \ge \frac{3}{2}$では$e^{2\pi R_N} \ge e^{3\pi} > 1 + 3\pi > 3$より$e^{-2\pi R_N} < \frac{1}{3}$ゆえ、
  $$
  |\cot(\pi w)| \le \frac{1 + e^{-2\pi R_N}}{1 - e^{-2\pi R_N}}
  < \frac{1 + 1/3}{1 - 1/3} = 2.
  $$
  下辺$y = -R_N$は奇性$\cot(-\pi w) = -\cot(\pi w)$より同じく$< 2$である。
- **垂直辺（$x = \pm R_N$）**：$e^{2\pi i x} = e^{\pm(2N + 1)\pi i} = -1$ゆえ$e^{2\pi i w} = -e^{-2\pi y}$であり、$e^{-2\pi y} > 0$から
  $$
  |\cot(\pi w)| = \frac{|1 - e^{-2\pi y}|}{1 + e^{-2\pi y}} \le 1 \le 2.
  $$

よって全$4$辺上で$|\cot(\pi w)| \le 2$である。$\blacksquare$

ここで$z \in \mathbb{C} \setminus \mathbb{Z}$を固定して$\int_{\Gamma_N} \frac{\pi\cot(\pi w)}{w - z}\,dw$を考えようとすると、被積分関数が$\Gamma_N$上で$O_z(1/R_N)$なのに対し周長が$8R_N$あるため、単純なML評価は$O_z(1)$に留まり、そのままの上界からは積分の消失を結論できない。そこで$z$と$-z$の符号を対称に引いて$1/w$程度の遅い減衰を相殺させる。実際、差をとれば$\frac{1}{w - z} - \frac{1}{w + z} = \frac{2z}{w^2 - z^2}$となって分子の$w$が消え、分母が$2$次の$w^2 - z^2$になるため、定数$2z$を除いた
$$
\Phi_z(w) := \frac{\pi\cot(\pi w)}{w^2 - z^2}
$$
を積分する<!--mn:mn-11-3-->。すると$\Gamma_N$上のML評価は$O_z(8R_N / R_N^2) = O_z(1/R_N) \to 0$となって極限が$0$へ消えることが直接確定し、しかも正負の極$\pm n$を対に束ねる構造そのものが部分分数和を絶対収束する$\frac{2z}{z^2 - n^2}$へまとめてくれるのである。

::: margin mn-11-3 | 対称化が積分と級数の両方を収束させる | 正負の極$\pm n$を対に束ねる構造
もし$\frac{\pi\cot(\pi w)}{w - z}$をそのまま使うと、単純なML評価だけでは$O_z(1)$の上界しか得られず積分の消失を直接結論できません（対称化を使わないと極の和も$\sum_{n \in \mathbb{Z}}\frac{1}{z - n}$となって非絶対収束の難しさが出ます）。分母を$w^2 - z^2$に揃えただけで、ML評価が$O_z(R_N^{-1}) \to 0$となって消失が即座に確定し、同時に$w = \pm n$が対になって絶対収束する$\frac{2z}{z^2 - n^2}$へ化けます。
:::

<a id="prop-11-1"></a>
> **命題 11.1（余接関数$\pi\cot(\pi z)$の部分分数展開）**
> すべての$z \in \mathbb{C} \setminus \mathbb{Z}$に対して、
>
> $$
> \begin{aligned}
> \pi\cot(\pi z)
> &= \frac{1}{z} + \sum_{n=1}^\infty \frac{2z}{z^2 - n^2} \\
> &= \frac{1}{z} + \lim_{N \to \infty}\sum_{\substack{n = -N \\ n \ne 0}}^{N}\left(\frac{1}{z - n} + \frac{1}{n}\right)
> \end{aligned}
> $$
>
> が成り立つ。さらに$\sum_{n=1}^\infty \frac{2z}{z^2 - n^2}$は$\mathbb{C} \setminus (\mathbb{Z} \setminus \{0\})$上で広義一様かつ各コンパクト集合上で絶対収束する（とくに$D(0, 1)$上で正則な関数を定め、$D^*(0, 1)$上では$\pi\cot(\pi z) - \frac{1}{z}$に一致する）。

**証明.** $z \in \mathbb{C} \setminus \mathbb{Z}$を固定する（とくに$z \ne 0$ゆえ$z \ne -z$）。$R_N = N + \frac{1}{2} > |z|$なる$N \in \mathbb{N}$をとり、凸（単連結）な開正方形
$$
\begin{aligned}
\Omega_N := \Bigl\{w \in \mathbb{C} :\;
&|\operatorname{Re}(w)| < R_N + \frac{1}{4}, \\
&|\operatorname{Im}(w)| < R_N + \frac{1}{4}\Bigr\}
\end{aligned}
$$
を考える。$\sin(\pi w) = 0 \iff w \in \mathbb{Z}$かつ$z \notin \mathbb{Z}$より、$\Phi_z(w) := \frac{\pi\cot(\pi w)}{w^2 - z^2}$の$\Omega_N$内の孤立特異点候補は相異なる$2N + 3$点
$$
S_N := \{z, -z\} \cup \{n \in \mathbb{Z} : |n| \le N\}
$$
のみである。全点が$\Gamma_N$の厳密内部に属するため、<!--ref:residues#prop-9-2|第{n}章 命題 {n}.2-->[第9章 命題 9.2](./ch09-laurent-series-and-residues.md#prop-9-2)<!--/ref-->よりすべての$a \in S_N$で$\operatorname{Ind}(\Gamma_N, a) = 1$である。各留数を<!--ref:residues#prop-9-1|第{n}章 命題 {n}.1-->[第9章 命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref--> (3)で求める：
1. **$w = \pm z$**：分母$h(w) := w^2 - z^2$は$h(\pm z) = 0,\ h'(\pm z) = \pm 2z \ne 0$であり、分子$\pi\cot(\pi w)$は$w = \pm z$で正則である。$\cot(\pi z) \ne 0$なら単純極、$z \in \mathbb{Z} + \frac{1}{2}$のように$\cot(\pi z) = 0$なら除去可能特異点で留数$0$であり、いずれの場合も奇性$\cot(-\pi z) = -\cot(\pi z)$と合わせて
   $$
   \begin{aligned}
   \operatorname{Res}_{w=z}\Phi_z(w)
   &= \operatorname{Res}_{w=-z}\Phi_z(w) \\
   &= \frac{\pi\cot(\pi z)}{2z}.
   \end{aligned}
   $$
2. **$w = n$（$|n| \le N$）**：$\Phi_z(w) = \frac{\pi\cos(\pi w)/(w^2 - z^2)}{\sin(\pi w)}$において、$h_1(w) := \sin(\pi w)$は$h_1(n) = 0,\ h_1'(n) = (-1)^n\pi \ne 0$、分子の値は$\frac{(-1)^n\pi}{n^2 - z^2} \ne 0$ゆえ単純極で、
   $$
   \operatorname{Res}_{w=n}\Phi_z(w) = \frac{1}{n^2 - z^2}.
   $$

単連結領域$\Omega_N$上の留数定理（<!--ref:residues#thm-9-3|第{n}章 定理 {n}.3-->[第9章 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->）を適用し、$n = 0$の留数$-\frac{1}{z^2}$と$1 \le n \le N$の正負の対$\frac{1}{n^2 - z^2} + \frac{1}{(-n)^2 - z^2} = -\frac{2}{z^2 - n^2}$を束ねて両辺に$z$を掛けると、
$$
\begin{aligned}
\frac{z}{2\pi i}\int_{\Gamma_N} \Phi_z(w)\,dw
&= \pi\cot(\pi z) - \frac{1}{z} \\
&\quad - \sum_{n=1}^N \frac{2z}{z^2 - n^2}.
\end{aligned}
$$
$w \in \Gamma_N$上で$|w| \ge R_N$より$|w^2 - z^2| \ge R_N^2 - |z|^2 > 0$、<!--ref:infinite-products#lem-11-2|補題 {n}.2-->[補題 11.2](#lem-11-2)<!--/ref-->より$|\cot(\pi w)| \le 2$、$L(\Gamma_N) = 8R_N$ゆえ、ML評価から
$$
\begin{aligned}
\left|\frac{z}{2\pi i}\int_{\Gamma_N} \Phi_z(w)\,dw\right|
&\le \frac{|z|}{2\pi}\cdot\frac{2\pi}{R_N^2 - |z|^2}\cdot 8R_N \\
&= \frac{8|z|R_N}{R_N^2 - |z|^2}
\xrightarrow{N \to \infty} 0.
\end{aligned}
$$
よって$N \to \infty$で第$1$式を得る。さらに$\left(\frac{1}{z - n} + \frac{1}{n}\right) + \left(\frac{1}{z + n} - \frac{1}{n}\right) = \frac{2z}{z^2 - n^2}$ゆえ第$2$式も従う。

最後に任意の非空コンパクト集合$K \subset \mathbb{C} \setminus (\mathbb{Z} \setminus \{0\})$上で$M := \max_{z \in K}|z|$とおくと、$n > \sqrt{2}M$で$|z^2 - n^2| \ge n^2 - M^2 \ge \frac{n^2}{2}$ゆえ$\left|\frac{2z}{z^2 - n^2}\right| \le \frac{4M}{n^2}$。$\sum \frac{1}{n^2} < \infty$（<!--ref:zeta-euler#lem-4-1|補題 {n}.1-->[補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->）とM判定法より尾部級数（および有限項を加えた全級数）は$K$上絶対・一様収束し、<!--ref:identity-continuation#thm-8-3|定理 {n}.3-->[定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->(2)から$\mathbb{C} \setminus (\mathbb{Z} \setminus \{0\})$上で正則な関数を定める。$\blacksquare$

---

<a id="sec-11-3"></a>
## §11.3 正弦関数の無限積表示とバーゼル問題

::: prereq
### 導関数が零の正則関数 | <!--ref:complex-powers#prop-6-1|第{n}章 §{n}.2 命題 {n}.1-->[第6章 §6.2 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->
領域上で$q' \equiv 0$を満たす正則関数は定数関数に限ること。

### 複素三角関数 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
$\sin(\pi z)$の整関数性、零点が$\mathbb{Z}$であること、$\sin'(0) = 1$。

### ワイエルシュトラスの収束定理 | <!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->
広義一様収束級数の項別微分。

### 正則関数の無限積 | <!--ref:infinite-products#thm-11-1|§{n}.1 定理 {n}.1-->[§11.1 定理 11.1](#thm-11-1)<!--/ref-->
無限積の広義一様収束・正則性・零点と重複度・項別対数微分。

### 余接関数の部分分数展開 | <!--ref:infinite-products#prop-11-1|§{n}.2 命題 {n}.1-->[§11.2 命題 11.1](#prop-11-1)<!--/ref-->
$\mathbb{C} \setminus \mathbb{Z}$上での$\pi\cot(\pi z) = \frac{1}{z} + \sum_{n=1}^\infty \frac{2z}{z^2 - n^2}$。
:::

オイラー（[`[Eul1735]`](../references/bibliography.md#bib-eul1735)）の正弦積表示には、「同じ単純零点$\mathbb{Z}$を持つ整関数には無零点因子$e^{g(z)}$の自由度がある（たとえば$e^{z^2}\sin(\pi z)$も零点と原点微分係数まで同じ）」という壁があった。この壁を打ち破るのが、**対数微分の一致**と**原点での規格化**である。$\sin(\pi z)$の対数微分も無限積$G(z) := \pi z\prod_{n=1}^\infty (1 - z^2/n^2)$の対数微分も、どちらも前節の余接展開$\pi\cot(\pi z)$に一致するから、商$q(z) := \sin(\pi z)/G(z)$は連結領域$\mathbb{C} \setminus \mathbb{Z}$上で$q' \equiv 0$を満たして定数関数$q \equiv C$となる。さらに$z \to 0$の極限をとることで$C = 1$が確定し、無零点因子$e^{g(z)}$の不定性が完全に排除される！

<a id="thm-11-2"></a>
> **定理 11.2（正弦関数の無限積表示）**
> すべての$z \in \mathbb{C}$に対して、
>
> $$
> \sin(\pi z) = \pi z \prod_{n=1}^\infty \left(1 - \frac{z^2}{n^2}\right)
> $$
>
> が成り立ち、部分積$P_N(z) := \pi z \prod_{n=1}^N \left(1 - \frac{z^2}{n^2}\right)$は$\mathbb{C}$上で$\sin(\pi z)$に広義一様収束する。

**証明.** $f_n(z) := -\frac{z^2}{n^2}$は任意の非空コンパクト集合$K \subset \mathbb{C}$（$M := \max_{z \in K}|z|$）上で$\sum_{n=1}^\infty \sup_{z \in K}|f_n(z)| = M^2\sum_{n=1}^\infty \frac{1}{n^2} < \infty$を満たす。よって<!--ref:infinite-products#thm-11-1|定理 {n}.1-->[定理 11.1](#thm-11-1)<!--/ref-->(1), (2)より$H(z) := \prod_{n=1}^\infty \left(1 - \frac{z^2}{n^2}\right)$は$\mathbb{C}$上で広義一様収束する整関数で零点は$\mathbb{Z} \setminus \{0\}$に限られ、$G(z) := \pi z H(z)$は$P_N \to G$（広義一様収束）を満たす整関数で零点集合は$Z_G = \mathbb{Z}$である。

同定理(3)と<!--ref:infinite-products#prop-11-1|命題 {n}.1-->[命題 11.1](#prop-11-1)<!--/ref-->より、すべての$z \in \mathbb{C} \setminus \mathbb{Z}$で
$$
\begin{aligned}
\frac{G'(z)}{G(z)}
&= \frac{1}{z} + \frac{H'(z)}{H(z)} \\
&= \frac{1}{z} + \sum_{n=1}^\infty \frac{2z}{z^2 - n^2} \\
&= \pi\cot(\pi z) \\
&= \frac{(\sin\pi z)'}{\sin(\pi z)}.
\end{aligned}
$$
連結領域$\mathbb{C} \setminus \mathbb{Z}$（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)）上で正則な商$q(z) := \frac{\sin(\pi z)}{G(z)}$は
$$
q'(z) = q(z)\left(\frac{(\sin\pi z)'}{\sin(\pi z)} - \frac{G'(z)}{G(z)}\right) = 0
$$
ゆえ、<!--ref:complex-powers#prop-6-1|第{n}章 命題 {n}.1-->[第6章 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref--> (1)より定数$C \in \mathbb{C}$に対し$\mathbb{C} \setminus \mathbb{Z}$上で$\sin(\pi z) = C G(z)$である。

原点規格化により$C$を確定する。$H$は連続かつ$H(0) = \prod_{n=1}^\infty 1 = 1$、$\lim_{z \to 0}\frac{\sin(\pi z)}{\pi z} = \sin'(0) = 1$ゆえ、$z \in \mathbb{C} \setminus \mathbb{Z}$で$z \to 0$として
$$
C = \lim_{z \to 0}\frac{\sin(\pi z)}{\pi z H(z)} = 1.
$$
$z \in \mathbb{Z}$では両辺とも$0$ゆえ、すべての$z \in \mathbb{C}$で$\sin(\pi z) = G(z)$である。$\blacksquare$

<!--ref:infinite-products#thm-11-2|定理 {n}.2-->[定理 11.2](#thm-11-2)<!--/ref-->と<!--ref:infinite-products#prop-11-1|命題 {n}.1-->[命題 11.1](#prop-11-1)<!--/ref-->から、**ジョン・ウォリス**（John Wallis）の積公式とバーゼル問題（<!--ref:zeta-euler#thm-4-4|第{n}章 定理 {n}.4-->[第4章 定理 4.4](./ch04-zeta-and-euler-product.md#thm-4-4)<!--/ref-->）の厳密別証が直ちに得られる。

<a id="cor-11-1"></a>
> **系 11.1（ウォリスの積公式とバーゼル問題の厳密別証）**
> 1. **ウォリスの積公式**（Wallis product）：
>
>    $$
>    \begin{aligned}
>    \frac{\pi}{2}
>    &= \prod_{n=1}^\infty \frac{4n^2}{4n^2 - 1} \\
>    &= \prod_{n=1}^\infty \frac{(2n)(2n)}{(2n - 1)(2n + 1)}.
>    \end{aligned}
>    $$
>
> 2. **バーゼル問題の厳密別証**：$\zeta(2) = \sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$。

**証明.** **(1)** <!--ref:infinite-products#thm-11-2|定理 {n}.2-->[定理 11.2](#thm-11-2)<!--/ref-->に$z = \frac{1}{2}$を代入すると$1 = \frac{\pi}{2}\prod_{n=1}^\infty \frac{4n^2 - 1}{4n^2}$。部分積$A_N := \prod_{n=1}^N \frac{4n^2 - 1}{4n^2}$は非零極限$\frac{2}{\pi}$へ収束するから、逆数部分積$A_N^{-1}$も$\frac{\pi}{2} \ne 0$へ収束し(1)を得る。

**(2)** $u(z) := \sum_{n=1}^\infty \frac{2z}{z^2 - n^2}$は$D(0, 1)$上正則（$u(0) = 0$）かつ$D^*(0, 1)$上で$\pi\cot(\pi z) - \frac{1}{z}$に一致する。<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)の項別微分から$u'(z) = \sum_{n=1}^\infty \frac{-2(z^2 + n^2)}{(z^2 - n^2)^2}$ゆえ$u'(0) = -2\zeta(2)$。他方$s_0(z) := \frac{\sin(\pi z)}{\pi z} = 1 - \frac{\pi^2}{6}z^2 + O(z^4)$と$\cos(\pi z) = 1 - \frac{\pi^2}{2}z^2 + O(z^4)$（$z \to 0$）より
$$
\begin{aligned}
\frac{u(z) - u(0)}{z}
&= \frac{\cos(\pi z) - s_0(z)}{z^2 s_0(z)} \\
&= \frac{-\frac{\pi^2}{3} + O(z^2)}{1 - \frac{\pi^2}{6}z^2 + O(z^4)}
\xrightarrow{z \to 0} -\frac{\pi^2}{3}.
\end{aligned}
$$
ゆえに$-2\zeta(2) = u'(0) = -\frac{\pi^2}{3}$、すなわち$\zeta(2) = \frac{\pi^2}{6}$を得る<!--mn:mn-11-4-->。$\blacksquare$

::: margin mn-11-4 | 高次の偶数ゼータ値 | すなわち$\zeta(2) = \frac{\pi^2}{6}$を得る
余接展開をさらに微分・展開して係数を比較すると、$\zeta(4) = \frac{\pi^4}{90}$（<!--ex:infinite-products#exr-11-2|問題 {n}.2-->[問題 11.2](../exercises/ex11.md#exr-11-2)<!--/ex-->）をはじめ全偶数ゼータ値$\zeta(2k)$が$\pi^{2k}$の有理数倍として求まります。
:::

実軸上で$\sin(\pi x)$と有限積$P_N(x)$を比べると、$(2N + 1)$次多項式$P_N(x)$は$N$を増やすごとに零点$\pm N$を$1$対ずつ獲得し、任意の固定した有界閉区間$[-R, R]$上で$N \to \infty$のとき$\sin(\pi x)$へ一様収束する。一方、有限な各点$x$では$P_N(x)$の値は有限であるものの、各$N$を固定して$|x| \to \infty$とすると多項式ゆえ$|P_N(x)| \to \infty$となるため、有界な$\sin(\pi x)$へ実軸$\mathbb{R}$全体で一様収束することはない。

<a id="fig-11-01"></a>
::: figure fig-11-01 対話型図解 11.1：正弦関数と有限積の実軸上の比較と零点
1. $R = 3$に固定して$N = 1, 2, 3, 4, 8, 12$と増やしたとき、標本での最大誤差は毎回減るだろうか（最初に一度増える様子に注意しよう）。また$N = 3$では$[-3, 3]$内の零点集合が一致しても波形はまだ大きく異なり、たとえば$x_0 = 2.5$での$P_3(x_0)$と$\sin(\pi x_0)$の差はどうなっているか確かめよう。
2. $N = 5$に固定したまま$R$を$4$から$6$、$8$へと広げ、$|x| \to \infty$とすると$|P_5(x)| \to \infty$となって有界な$\sin(\pi x)$から大きく離れる様子を観察し、固定区間上で$N \to \infty$とする「広義一様収束」との違いを説明しよう。
:::

::: tip ここを覚えておこう（後の章への伏線）：バーゼル第2証明の射程と、第II部から第III部への3つの問い
<!--ref:zeta-euler#thm-4-4|第{n}章 定理 {n}.4-->[第4章 定理 4.4](./ch04-zeta-and-euler-product.md#thm-4-4)<!--/ref-->では有限次の多項式$P_m$と実三角関数の不等式だけで$\zeta(2) = \frac{\pi^2}{6}$を示したのに対し、上の第2証明は「無限積の対数微分・留数定理による部分分数展開・広義一様収束級数の項別微分」という複素解析の道具一式によって、$\sin(\pi z)$の無限積表示そのものから一挙に全偶数ゼータ値$\zeta(2k)$の道を開いた。また<!--ref:infinite-products#thm-11-2|定理 {n}.2-->[定理 11.2](#thm-11-2)<!--/ref-->で収束因子なしに$\sum_{n=1}^\infty \sup_{z \in K}|z^2/n^2| < \infty$が成り立ったのは、正負の零点を$\left(1 - \frac{z}{n}\right)\left(1 + \frac{z}{n}\right) = 1 - \frac{z^2}{n^2}$と対称に束ねたおかげである。片側だけの零点列$-1, -2, \dots$では、素朴な積$\prod_{n=1}^\infty (1 + z/n)$は<!--ref:infinite-products#def-11-1|定義 {n}.1-->[定義 11.1](#def-11-1)<!--/ref-->に照らすと例外$z = 0$（全因子が$1$となり値$1$に収束）を除くすべての$z \ne 0$で発散し（負の整数$z = -k,\ k \in \mathbb{N}$でも零因子を除いた尾部部分積$\prod_{n=k+1}^N (1 - k/n)$が$0$へ潰れるため定義上発散となる）、指数因子$e^{-z/n}$を添えた$\left(1 + \frac{z}{n}\right)e^{-z/n} = 1 + O_K(1/n^2)$（<!--ex:infinite-products#exr-11-1|問題 {n}.1-->[問題 11.1](../exercises/ex11.md#exr-11-1)<!--/ex-->）が要り、一般の整関数ではなお$e^{A + Bs}$のような指数因子も残り得る。この技法は次章（<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->）の$1/\Gamma(s)$の無限積、<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->のアダマール分解定理、そして<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の$\xi(s)$の零点積へ直結する。

もっとも、第II部（<!--ch:complex-powers..infinite-products-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->）で複素解析の基礎をすべて築き終えた今でさえ、この無限積の方法をそのままリーマンゼータ関数$\zeta(s)$に当てはめて非自明零点の積を作ることはまだできない。そのためにはまだ**3つの鍵**が欠けているからである：
1. **全平面への接続と極の解消**：$\zeta(s)$は<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->で$\operatorname{Re}(s) > 0\ (s \ne 1)$までしか延びておらず、$s = 1$の極も残っているため、まず$\mathbb{C}$全体へ延ばした整関数$\xi(s)$を作る必要がある。
2. **対称性の軸の確立**：$\sin(\pi z)$で$z \leftrightarrow -z$が果たした対称性に代わり、$\xi(s) = \xi(1 - s)$という関数等式を$\Gamma(s/2)$因子と合わせて証明しなければならない。
3. **増大度の制御**：$e^{z^2}\sin(\pi z)$と$\sin(\pi z)$を見分けたように、$\xi(s)$の零点積に余計な高次指数因子$e^{c s^2}$などが混入しないよう、整関数の成長度（位数）を厳密に評価しなければならない。

これら3つの課題を順に取り除き、ついに$\xi(s)$の零点積と非自明零点個数公式$N(T)$へ到達するのが、次章から始まる**第III部**（<!--ch:gamma-function..zeros-->[第12章](./ch12-gamma-function-and-reflection.md)〜[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）の舞台である。
:::

---

<a id="sec-11-4"></a>
## §11.4 演習問題

---

<a id="col-11-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1735年バーゼルの衝撃からワイエルシュトラスの厳密理論へ
#### 1. オイラーの1735年論文：多項式のように$\sin x$を因数分解する

17世紀にピエトロ・メンゴリが提起し、ヤコブ・ベルヌーイやライプニッツらも解けなかったバーゼル問題$\sum_{n=1}^\infty n^{-2}$の厳密値をレオンハルト・オイラーが解き明かしたのは1735年発表・1740年刊行の論文（[`[Eul1735]`](../references/bibliography.md#bib-eul1735)）である。オイラーの大胆な発想は、「$P(0) \ne 0$を満たす$n$次多項式が非零の根$r_1, \dots, r_n$を用いて$P(0)\prod_{k=1}^n (1 - x/r_k)$と因数分解できるなら、零点$0, \pm\pi, \pm 2\pi, \dots$を持つ超越関数$\sin x$（$\frac{\sin x}{x}$は$x = 0$で値$1 \ne 0$をとる）も同様に$x\prod_{n=1}^\infty (1 - x^2/(n^2\pi^2))$と書けるはずだ」という類推であった。さらにその展開の$x^3$の係数を比べることで一挙に$\zeta(2) = \frac{\pi^2}{6}$を得た。

#### 2. なぜ$\sin(\pi z)$に余分な指数因子$e^{g(z)}$が現れないのか

もっとも、1735年論文の類推だけでは「零点が同じでも$e^{z^2}\sin(\pi z)$のような別の関数が存在する」という点に論理的な飛躍が残っており、同時代の数学者たちからも疑問の声が上がった。こうした無限積と部分分数展開の扱いは、後に19世紀のコーシーによる留数計算や**カール・ワイエルシュトラス**（Karl Weierstrass）による一般の無限積収束理論を通じて、現代の複素解析の枠組みとして体系化された。本章の証明が示した通り、$\sin(\pi z)$に余分な無零点因子$e^{g(z)}$が現れない数学的根拠は、$\pm n$を対に束ねた無限積の対数微分と$\sin(\pi z)$の対数微分がいずれも$\pi\cot(\pi z)$に一致すること、および原点での規格化$\lim_{z \to 0}\frac{\sin(\pi z)}{\pi z} = 1$によって両者の比が恒等的に$1$へ確定することにある。
:::
