# 第<!--chnum:algebraic-automorphic-forms-->49<!--/chnum-->章 総定値ユニタリ群上の代数的保型形式——対称性と重み付き内積

<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->ではガウス整数環$\mathbb{Z}[i]$上に、すべての素数$p$で局所同型でありながら大域的には同型でない$2$つのエルミート格子$L_1, L_2$（グラム行列$H_1 = \operatorname{diag}(1, 5)$と$H_2 = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$）を構成した。同じ属に含まれる大域的等長同型類は常に有限個であり、この例ではちょうど$2$つに限られる。

この$2$個の格子類に数の組$(2, -1)$を載せ、それぞれの自己同型群の位数$16$と$8$で割って<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->の格子テータ級数を組み合わせた関数

$$
\frac{1}{8}\bigl(\theta_{L_1}(\tau) - \theta_{L_2}(\tau)\bigr) = \frac{1}{2}e(\tau) + \cdots
$$

を作ると、定数項が消えるだけでなく、上半平面$\mathbb{H}$上で重さ$2$の反転則$\tau \mapsto -\frac{1}{20\tau}$が現れる。なぜ大域非同型な$2$つの格子$L_1, L_2$のテータ級数が**共通の反転則**をもつのか。そしてなぜ自己同型群の位数の逆数$\frac{1}{16}, \frac{1}{8}$で測った内積で**定数形式と直交する組**$(2, -1)$をとると定数項が消えるのか。

さらに、すべての実素点で正定値なユニタリ群の上では、連続的な上半平面$\mathbb{H}$の代わりに何が保型形式の舞台になり、どのような内積が入るのか。本章は第VII部の結びとして総定値ユニタリ群上の**代数的保型形式**と質量重み付き内積を定式化し、古典的モジュラー形式との違いとつながりを具体例で確かめる。

---

<a id="sec-49-1"></a>
## §49.1 総定値ユニタリ群

::: prereq
### CM体と内在的複素共役 | <!--ref:cm-fields-inert-primes#def-43-3|第{n}章 §{n}.3 定義 {n}.3-->[第43章 §43.3 定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->
総実体$F = E^+$上の総虚$2$次拡大としてのCM体$E$、すべての複素埋め込みで複素共役に一致する内在的複素共役$\tau_E$、および$\sigma(\beta^2) < 0$なる生成元$\beta$。

### 総正定値エルミート空間・$\mathcal{O}_E$-格子と有理トレース形式 | <!--ref:hermitian-lattices#def-48-1|第{n}章 定義 {n}.1-->[第48章 定義 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-1)<!--/ref-->・<!--ref:hermitian-lattices#def-48-2|定義 {n}.2-->[定義 48.2](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-2)<!--/ref-->・<!--ref:hermitian-lattices#thm-48-1|定理 {n}.1-->[定理 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-1)<!--/ref-->
第$1$変数$\tau_E$-反線形・第$2$変数$E$-線形の総正定値エルミート形式$h$、ユニタリ群$\mathrm{U}(V, h)$、$\mathcal{O}_E$-格子の$\mathbb{Z}$-自由性、および有理トレース形式$B$。

### $p$進整数環・合同レベル構造と$h$座標の一致 | <!--ref:hermitian-lattices#def-48-3|第{n}章 定義 {n}.3-->[第48章 定義 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-3)<!--/ref-->・<!--ref:hermitian-lattices#lem-48-1|補題 {n}.1-->[補題 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#lem-48-1)<!--/ref-->・<!--ref:hermitian-lattices#def-48-4|定義 {n}.4-->[定義 48.4](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-4)<!--/ref-->・<!--ref:hermitian-lattices#thm-48-2|定理 {n}.2-->[定理 48.2](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-2)<!--/ref-->・<!--ref:hermitian-lattices#thm-48-3|定理 {n}.3-->[定理 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-3)<!--/ref-->・<!--ex:hermitian-lattices#exr-48-3|問題 {n}.3-->[問題 48.3](../exercises/ex48.md#exr-48-3)<!--/ex-->
$\mathbb{Z}_p$、局所同型と属$\operatorname{Gen}(L_0)$、法$N$の合同レベル構造の集合$\Sigma_N(L)$、$p$進同型からの$h$座標自動一致、および類数・自己同型群の有限性。
:::

### 実素点のコンパクト性と対称領域の退化

<!--ref:cm-fields-inert-primes#def-43-3|第{n}章 定義 {n}.3-->[第43章 定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->および<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->のCM体$E$とその最大総実部分体$F := E^+$（$[F : \mathbb{Q}] = d \ge 1,\ [E : F] = 2$）、内在的複素共役$\tau_E$を固定する。この上で、<!--ref:hermitian-lattices#def-48-1|第{n}章 定義 {n}.1-->[第48章 定義 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-1)<!--/ref-->の有限次元$E$-ベクトル空間$V$（$\dim_E V = r \ge 1$）と総正定値エルミート形式$h\colon V \times V \to E$を$1$つ固定しよう。以下、大域ユニタリ群$\mathrm{U}(V, h)$を$F$-有理点の群として$G(F) := \mathrm{U}(V, h)$と記す。同じ属に属する$\mathcal{O}_E$-格子$L \subset V$はすべて単一空間$(V, h)$の部分格子として実現でき、各格子の自己同型群$\operatorname{Aut}(L)$もすべて$G(F)$の部分群になる。

まず、群$G$の**実素点**における局所群を定めよう。総実体$F$は$[F : \mathbb{Q}] = d$個の相異なる実埋め込み$\sigma\colon F \hookrightarrow \mathbb{R}$をもち、各$\sigma$（またはそれによる完備化$F_\sigma \cong \mathbb{R}$）を$F$の**実素点**（real place）とよぶ。<!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref--> (1)により$E = F(\beta)$かつ$\delta := \beta^2 \in F^\times$は全$\sigma$で$\sigma(\delta) < 0$を満たすから、各$\sigma$に対し

$$
\iota_\sigma(x + y\beta) := \sigma(x) + i\sqrt{-\sigma(\delta)}\,\sigma(y) \qquad (x, y \in F)
$$

とおけば$E$の複素埋め込み$\iota_\sigma\colon E \hookrightarrow \mathbb{C}$が定まり、$\iota_\sigma \circ \tau_E = \overline{\iota_\sigma}$を満たす。そこで$V$の$E$-基底$(e_1, \dots, e_r)$を$1$つ選び、$h$のグラム行列$H := (h(e_j, e_k)) \in M_r(E)$の像$H_\sigma := \iota_\sigma(H) \in M_r(\mathbb{C})$を用いて、実素点$\sigma$におけるユニタリ群を

$$
G(F_\sigma) := \bigl\{A \in \mathrm{GL}_r(\mathbb{C}) : A^* H_\sigma A = H_\sigma\bigr\}
$$

と定義する。基底や複素埋め込みを取り替えても同型な位相群が定まる<!--mn:mn-49-1-->。

::: margin mn-49-1 | 基底と埋め込みの取り替え | 基底や複素埋め込みを取り替えても同型な位相群が定まる
基底を$(e_1, \dots, e_r)C$（$C \in \mathrm{GL}_r(E)$）へ変えると$A \mapsto \iota_\sigma(C)^{-1} A \iota_\sigma(C)$が同型を与え、共役な埋め込み$\overline{\iota_\sigma}$を選んだ場合も$\overline{H_\sigma} = {}^t H_\sigma$より$A \mapsto \overline{A}$が位相群の同型を与えます。
:::

ここで、<!--ch:modular-forms-theta-->[第46章](./ch46-lattice-theta-and-modular-forms.md)<!--/ch-->の$\mathrm{SL}_2(\mathbb{R})$と何が違うのかを直接の計算で比べよう。たとえば不定値対称行列$\operatorname{diag}(1, -1)$を保つ双曲回転行列$\begin{pmatrix} \cosh u & \sinh u \\ \sinh u & \cosh u \end{pmatrix}$（$u \in \mathbb{R}$）では成分が$u \to \infty$で発散し、$\mathrm{SL}_2(\mathbb{R})$も非有界（非コンパクト）な群である。$\mathrm{SL}_2(\mathbb{R})$が上半平面$\mathbb{H}$に一次分数変換$g \cdot \tau = \frac{a\tau + b}{c\tau + d}$で作用するとき、任意の$x + iy \in \mathbb{H}$（$y > 0$）に対して

$$
g_{x, y} := \begin{pmatrix} \sqrt{y} & x/\sqrt{y} \\ 0 & 1/\sqrt{y} \end{pmatrix} \in \mathrm{SL}_2(\mathbb{R})
$$

が$g_{x, y} \cdot i = x + iy$を与えるため基点$i$の軌道は$\mathbb{H}$全体に広がる。さらに$i$の固定部分群は

$$
\begin{aligned}
\frac{ai + b}{ci + d} = i
&\iff ai + b = -c + di \\
&\iff a = d,\ b = -c
\end{aligned}
$$

および$ad - bc = 1$より$a^2 + c^2 = 1$、すなわち極大コンパクト部分群$\mathrm{SO}(2)$に一致する。したがって商空間$\mathrm{SL}_2(\mathbb{R})/\mathrm{SO}(2)$が$2$次元の連続的な対称領域$\mathbb{H}$と全単射に対応した。

これに対し、総正定値エルミート空間$(V, h)$ではすべての実素点$\sigma$で形式$H_\sigma$が正定値となる。次節の<!--ref:algebraic-automorphic-forms#thm-49-1|§{n}.2 定理 {n}.1-->[§49.2 定理 49.1](#thm-49-1)<!--/ref--> (1)で証明する通り、各実素点のユニタリ群$G(F_\sigma)$自体がコンパクト群になる。したがって極大コンパクト部分群として$G(F_\sigma)$自身をとることになり、商空間$G(F_\sigma)/G(F_\sigma)$は$1$点に退化する。実素点に連続的な自由度が残らない代わりに、有限素点側の離散的な二重剰余類集合が算術の舞台になる。

### 合同レベル模型との差異と持ち上げの反例

有限素点側の舞台となる原型は<!--ref:hermitian-lattices#def-48-4|第{n}章 定義 {n}.4-->[第48章 定義 48.4](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-4)<!--/ref-->と<!--ref:hermitian-lattices#thm-48-3|定理 {n}.3-->[定理 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-3)<!--/ref-->に現れていた。基準格子$L_0 \subset V$の属$\operatorname{Gen}(L_0)$に属する格子$L \subset V$と、法$N \in \mathbb{N}$の合同レベル構造$\eta\colon L/NL \xrightarrow{\sim} L_0/NL_0$の組$(L, \eta)$に対し、$\gamma \in G(F)$は誘導同型$\overline{\gamma}\colon L/NL \xrightarrow{\sim} \gamma(L)/N\gamma(L)$を介して左から

$$
\gamma \cdot (L, \eta) := \bigl(\gamma(L),\ \eta \circ \overline{\gamma}^{-1}\bigr)
$$

と作用する。安定化群$\operatorname{Aut}(L, \eta) = \{\gamma \in \operatorname{Aut}(L) : \gamma(x) - x \in NL\ (\forall x \in L)\}$も同型類全体の集合$X(L_0; N)$も有限であった。

ただし<!--ex:hermitian-lattices#exr-48-3|第{n}章 問題 {n}.3-->[第48章 問題 48.3](../exercises/ex48.md#exr-48-3)<!--/ex-->で$\Sigma_N(L)$と記した法$N$の合同レベル構造の集合と、有限アデール群の主合同レベルには決定的な違いがある。$E = \mathbb{Q}(i),\ V = E,\ h(x, y) = \overline{x}y,\ L = L_0 = \mathbb{Z}[i],\ c_0 = 1,\ N = 4$の具体例を確かめよう。法$4$で$1 + 2i$を掛ける写像$\eta\colon \mathbb{Z}[i]/4\mathbb{Z}[i] \to \mathbb{Z}[i]/4\mathbb{Z}[i]$をとると、

$$
\overline{(1 + 2i)}(1 + 2i) = (1 - 2i)(1 + 2i) = 5 \equiv 1 \pmod 4
$$

が成り立つため、$\eta$は$\mathbb{Z}[i]$-作用と$h$およびトレース形式を法$4$で保つ可逆写像であり、$\Sigma_4(L_0)$に属する。ところが、$\eta(1) \equiv 1 + 2i \pmod 4$を法$8$へ持ち上げようとすると、$1$の像の候補はすべて$z = (1 + 4a) + (2 + 4b)i$（$a, b \in \mathbb{Z}$）の形をとり、そのノルムは

$$
\begin{aligned}
\overline{z}z
&= (1 + 4a)^2 + (2 + 4b)^2 \\
&= 5 + 8a + 16a^2 + 16b + 16b^2 \\
&\equiv 5 \not\equiv 1 \pmod 8
\end{aligned}
$$

となるため、法$8$の等長写像にすら（したがって$2$進等長写像には決して）持ち上がらない。

<!--ref:hermitian-lattices#lem-48-1|第{n}章 補題 {n}.1-->[第48章 補題 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#lem-48-1)<!--/ref--> (2)と<!--ref:hermitian-lattices#thm-48-2|定理 {n}.2-->[定理 48.2](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-2)<!--/ref--> (1)で示したのは「すべての素数冪$p^m$に各々少なくとも$1$つ解があるときに整合的な列を$1$本選べる」ことであり、「法$N$で先に固定した$1$つの解$\eta$をより高い素数冪へ続けられる」こととは別である。そのため、法$N$の主合同部分群$K_0(N)$を調べるアデール側の二重剰余類では、各素数の局所等長変換から来る<!--mn:mn-49-2-->持ち上げ可能な印$\eta\colon L/NL \xrightarrow{\sim} L_0/NL_0$だけに対象を限定している（この全単射は次節の定理 49.1 の直後で証明する）。さらに第VIII部では異なる素数や異なるレベルの空間の間を行き来するため、すべての素数$p$の局所等長変換を$1$つの群に束ねた**有限アデール群**$G_f$を用いるのが見通しよい。

::: margin mn-49-2 | 合同レベル構造と主合同レベルの差異 | 各素数の局所等長変換から来る
<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->では類数有限性を初等的に示すため、法$N$の座標条件を満たす同型$\eta$をすべて$\Sigma_N(L)$に含めました。一方、アデール群の主合同レベル$K_0(N)$による二重剰余類は各素数$p$の$p$進局所等長写像から来るレベル構造だけを追跡します。
:::

### 有限アデール群の構成と基準レベル

ここでは一般の環のテンソル積を既知とせず、<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->の行列表示をそのまま用いて有理素数ごとに局所群を並べる（専門書のテンソル積表示との対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.4 参照）。

$R := \dim_{\mathbb{Q}} V = 2dr$とおき、$\mathcal{O}_E$の整基底$(\omega_1, \dots, \omega_{2d})$、基準格子$L_0 \subset V$の$\mathbb{Z}$-基底$\mathcal{U} = (u_1, \dots, u_R)$、および$c_0 h(L_0, L_0) \subseteq \mathcal{O}_E$なる正整数$c_0 \in \mathbb{N}$を固定する。基底$\mathcal{U}$によって$V = \mathbb{Q}^R,\ L_0 = \mathbb{Z}^R$と同一視し、<!--ref:hermitian-lattices#def-48-4|第{n}章 定義 {n}.4-->[第48章 定義 48.4](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-4)<!--/ref-->の表現行列$G_0, M_{0, s}, H_{0, l} \in M_R(\mathbb{Z})$（$1 \le s, l \le 2d$）をとる。

各素数$p \in \mathcal{P}$に対して$V_p := \mathbb{Q}_p^R$、$L_{0, p} := \mathbb{Z}_p^R$と定める。整基底$(\omega_1, \dots, \omega_{2d})$の乗法表をそのまま$\mathbb{Q}_p$へ延長した可換$\mathbb{Q}_p$-代数を$E_p := \bigoplus_{s=1}^{2d}\mathbb{Q}_p\omega_s$と書く（次節の$p = 5$の例で見るように、$E_p$は体になるとは限らない）。また任意の$\mathcal{O}_E$-格子$L \subset V$に対し、$L$の$\mathbb{Z}$-基底が$V_p$内で張る$\mathbb{Z}_p$-部分加群を$L_p \subset V_p$と表す。

各素数$p$における**局所ユニタリ群**$G_p$を、$V_p$上で$\mathcal{O}_E$の各乗法と可換かつトレース形式を保つ自己同型全体

$$
G_p := \left\{g_p \in \mathrm{GL}_R(\mathbb{Q}_p) :
\begin{aligned}
{}^t g_p\,G_0\,g_p &= G_0, \\
M_{0, s}\,g_p &= g_p\,M_{0, s}\ (1 \le s \le 2d)
\end{aligned}
\right\}
$$

として定める。<!--ref:hermitian-lattices#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-2)<!--/ref--> (1)のトレース行列の可逆性による復元から、$g_p \in G_p$はエルミート形式$h$の全係数行列$H_{0, l}$も自動的に保つ。また$L_{0, p}$を保つ局所部分群を

$$
K_{0, p} := \bigl\{k_p \in G_p : k_p L_{0, p} = L_{0, p}\bigr\} = G_p \cap \mathrm{GL}_R(\mathbb{Z}_p)
$$

とおく。

$\mathbb{Z}_p$上の位相を確認しよう。各有限剰余環$\mathbb{Z}/p^m\mathbb{Z}$に離散位相を入れると、可算直積$\prod_{m=1}^\infty (\mathbb{Z}/p^m\mathbb{Z})$は直積位相のもとでコンパクトなハウスドルフ空間になる（チコノフの定理；可算個の有限集合の積ゆえ対角線論法による点列コンパクト性からも従う）。各射影が連続であるため、整合条件$\pi_{m+1, m}(x_{m+1}) = x_m$の共通部分は閉集合をなし、$\mathbb{Z}_p$はコンパクトなハウスドルフ位相環である。さらに$M_R(\mathbb{Z}_p)$の中で$\mathrm{GL}_R(\mathbb{Z}_p)$は$\pi_1(\det P) \ne 0 \in \mathbb{Z}/p\mathbb{Z}$という法$p$の条件で決まる開かつ閉な部分集合であり、$G_p$の等式条件も閉集合を定めるから、$K_{0, p}$はコンパクトなハウスドルフ位相群をなす。

そこで**有限アデール群**$G_f = G(\mathbb{A}_{F, f})$と**基準開コンパクト部分群**$K_0$を

$$
\begin{aligned}
G_f = G(\mathbb{A}_{F, f}) &:= \left\{(g_p)_{p \in \mathcal{P}} \in \prod_{p \in \mathcal{P}} G_p : \text{有限個を除く全 } p \text{ で } g_p \in K_{0, p}\right\}, \\
K_0 &:= \prod_{p \in \mathcal{P}} K_{0, p} \subset G_f
\end{aligned}
$$

で定める。以下、簡潔のため$G(\mathbb{A}_{F, f})$を$G_f$と略記する。各$M \in \mathbb{N}$に対して主合同部分群を

$$
K_0(M) := \bigl\{(k_p)_p \in K_0 : p \mid M \text{ なる各 } p \text{ で } k_p \equiv I_R \pmod{p^{\nu_p(M)}}\bigr\}
$$

とおく。$K_0$には直積位相（チコノフの定理よりコンパクト・ハウスドルフ）を入れ、単位元$1 \in K_0$の開近傍の基本系として$\{K_0(M)\}_{M \in \mathbb{N}}$をとる。さらに$G_f$の位相は、各元$g \in G_f$の開近傍基を平行移動$\{g K_0(M)\}_{M \in \mathbb{N}}$として定める（各$K_0(M)$は部分群ゆえ$h \in g K_0(M)$なら$h K_0(M) = g K_0(M)$となり、整合的な開集合系を定める）。

この位相で$G_f$がハウスドルフな局所コンパクト位相群になることを確かめよう。任意の$x = (x_p)_p \in G_f$と$M \in \mathbb{N}$に対し、有限個を除くすべての素数$p$で$x_p, x_p^{-1} \in M_R(\mathbb{Z}_p)$が成り立つから、共通の正整数$D \in \mathbb{N}$をすべての$p \in \mathcal{P}$で$D x_p, D x_p^{-1} \in M_R(\mathbb{Z}_p)$となるように選べる。このとき任意の$k = (k_p)_p \in K_0(M D^2)$をとると、全$p \in \mathcal{P}$で$k_p - I_R \in M D^2 M_R(\mathbb{Z}_p)$ゆえ

$$
x_p(k_p - I_R)x_p^{-1}
= \frac{1}{D^2}(D x_p)(k_p - I_R)(D x_p^{-1})
\in M \cdot M_R(\mathbb{Z}_p)
$$

となり、$x_p k_p x_p^{-1}$は$M_R(\mathbb{Z}_p)$に属しかつ$p \mid M$なる各素数$p$で$x_p k_p x_p^{-1} \equiv I_R \pmod{p^{\nu_p(M)}}$を満たす。しかも$K_0(M D^2)$は部分群ゆえ$k^{-1} \in K_0(M D^2)$に対しても同様に$(x_p k_p x_p^{-1})^{-1} = x_p k_p^{-1} x_p^{-1} \in M_R(\mathbb{Z}_p)$が得られ、よって$x_p k_p x_p^{-1} \in K_{0, p}$となる。したがって共役包含関係

$$
x K_0(M D^2) x^{-1} \subseteq K_0(M)
$$

（対称に$x^{-1}$の役割を入れ替えて$x^{-1} K_0(M D^2) x \subseteq K_0(M)$）が成り立つ。

各$K_0(M)$が部分群であることから、積と逆元の連続性が直ちに従う。すなわち$x, y \in G_f$に対して$y$の分母を払う$D_y$をとれば$(x K_0(M D_y^2))(y K_0(M)) = x y (y^{-1} K_0(M D_y^2) y) K_0(M) \subseteq x y K_0(M)$となり、$x$の分母を払う$D_x$をとれば$(x K_0(M D_x^2))^{-1} = x^{-1}(x K_0(M D_x^2) x^{-1}) \subseteq x^{-1} K_0(M)$となる。また$\bigcap_{M \in \mathbb{N}} K_0(M) = \{1\}$より異なる$2$元$g \ne h \in G_f$には$g^{-1} h \notin K_0(M)$なる$M$が存在し開近傍$g K_0(M)$と$h K_0(M)$が交わらないからハウスドルフであり、各$g \in G_f$は$K_0$と同相なコンパクト開近傍$g K_0$をもつため$G_f$は局所コンパクト位相群である。

また大域群$G(F)$の元$\gamma$の表現行列$A_\gamma \in \mathrm{GL}_R(\mathbb{Q})$と$A_\gamma^{-1}$も分母をもつ素数が有限個に限られるため、対角埋め込み$G(F) \hookrightarrow G_f$が得られる。本章を通じて**$G(F)$は$G_f$に左から、レベルを表すコンパクト開部分群$K \subset G_f$は右から作用する**規約をとる。

<a id="def-49-1"></a>
> **定義 49.1（総定値ユニタリ群の二重剰余類と安定化群）**
> CM体$E/F$（$F = E^+$）上の総正定値エルミート空間$(V, h)$（$\dim_E V = r \ge 1$）のユニタリ群を$G := \mathrm{U}(V, h)$とする。
>
> 1. 有限アデール群$G_f$のコンパクト開部分群$K \subset G_f$を**レベル**（level）といい、$G(F)$の左乗算と$K$の右乗算による両側軌道集合
>
>    $$
>    X_K := G(F) \backslash G_f / K
>    $$
>
>    をレベル$K$の**二重剰余類集合**（または類集合）という。
> 2. 各元$g \in G_f$に対し、左$G(F)$-集合$G_f/K$の点$gK$を固定する元全体の群
>
>    $$
>    \Gamma_{g, K} := \operatorname{Stab}_{G(F)}(gK) = \bigl\{\gamma \in G(F) : \gamma g K = g K\bigr\}
>    $$
>
>    を$gK$の**安定化群**（stabilizer）という。$X_K$の代表元$g_1, \dots, g_t$を固定したときは$\Gamma_i := \Gamma_{g_i, K}$と略記する。

---

<a id="sec-49-2"></a>
## §49.2 局所格子の貼り合わせ

::: prereq
### 中国剰余定理 | <!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->
互いに素な法に対する環同型$\mathbb{Z}/N\mathbb{Z} \cong \prod_{p \mid N} \mathbb{Z}/p^{\nu_p(N)}\mathbb{Z}$。

### CM体の生成元と$\mathcal{O}_E$-格子の局所同型・類数有限性 | <!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->・<!--ref:hermitian-lattices#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-1)<!--/ref-->・<!--ref:hermitian-lattices#lem-48-1|補題 {n}.1-->[補題 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#lem-48-1)<!--/ref-->・<!--ref:hermitian-lattices#def-48-4|定義 {n}.4-->[定義 48.4](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-4)<!--/ref-->・<!--ref:hermitian-lattices#thm-48-3|定理 {n}.3-->[定理 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-3)<!--/ref-->
総負元$\beta^2$、格子の$\mathbb{Z}$-自由基底、$\mathbb{Q} \cap \mathbb{Z}_p = \mathbb{Z}_{(p)}$と$\bigcap_p \mathbb{Z}_{(p)} = \mathbb{Z}$、属$\operatorname{Gen}(L_0)$と法$N$の合同レベル構造、および自己同型群・類数の有限性。

### ガウス整数上の2類と有限アデール群 | <!--ref:hermitian-lattices#sec-48-3|第{n}章 §{n}.3-->[第48章 §48.3](./ch48-hermitian-lattices-and-definite-unitary.md#sec-48-3)<!--/ref-->・<!--ex:hermitian-lattices#exr-48-4|問題 {n}.4-->[問題 48.4](../exercises/ex48.md#exr-48-4)<!--/ex-->・<!--ref:algebraic-automorphic-forms#sec-49-1|§{n}.1-->[§49.1](#sec-49-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#def-49-1|定義 {n}.1-->[定義 49.1](#def-49-1)<!--/ref-->
$H_1 = \operatorname{diag}(1, 5)$と$H_2$で代表される$2$類$L_1, L_2$の計算例、および有限アデール群$G_f$・開コンパクト部分群$K_0, K_0(M)$・二重剰余類$X_K$の定義。
:::

### 属との対応と二重剰余類の有限性

総定値群上の代数的保型形式を体系化した**ベネディクト・グロス**（Benedict H. Gross）の論文[`[Gro99]`](../references/bibliography.md#bib-gro99)に続き、**マシュー・グリーンバーグ**（Matthew Greenberg）と**ジョン・ヴォイト**（John Voight）の論文[`[GV]`](../references/bibliography.md#bib-gv)では古典群上の格子法が整備された。同論文[`[GV]`](../references/bibliography.md#bib-gv)では、剰余類空間$G_f / K_0$と格子の属の対応が Definition 3.4 およびその直後（pp. 10–11）に、一般の開コンパクト部分群$K$における二重剰余類集合の有限性が Proposition 2.3（p. 5）に、安定化群の有限性が Lemma 2.4（p. 5）にまとめられている。

本書の総正定値エルミート空間$(V, h)$の設定では、次の定理 49.1 に述べる(1)〜(4)のすべてを<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->の結果から直接に証明できる。

<a id="thm-49-1"></a>
> **定理 49.1（実素点のコンパクト性・属との対応および二重剰余類の有限性）**
> CM体$E/F$（$[F : \mathbb{Q}] = d,\ [E : F] = 2$）上の総正定値エルミート空間$(V, h)$（$\dim_E V = r \ge 1$）、基準$\mathcal{O}_E$-格子$L_0 \subset V$、および対応する基準レベル$K_0 \subset G_f$について次が成り立つ。
>
> 1. **すべての実素点におけるコンパクト性**：任意の実素点$\sigma\colon F \hookrightarrow \mathbb{R}$に対し、実素点のユニタリ群$G(F_\sigma)$は$r$次ユニタリ群$\mathrm{U}(r) := \{A \in M_r(\mathbb{C}) : A^* A = I_r\}$と位相群として同型であり、とくにコンパクトである。したがって有限積$\prod_{\sigma\colon F \hookrightarrow \mathbb{R}} G(F_\sigma) \cong \mathrm{U}(r)^d$もコンパクトである。
> 2. **安定化群の表示と代表変更の共役性**：任意のレベル$K \subset G_f$と$g \in G_f$に対して
>
>    $$
>    \Gamma_{g, K} = G(F) \cap g K g^{-1}
>    $$
>
>    が成り立つ。また同じ二重剰余類$x = G(F)gK \in X_K$の別の代表元$g' = \gamma_0 g k_0$（$\gamma_0 \in G(F),\ k_0 \in K$）をとると$\Gamma_{g', K} = \gamma_0 \Gamma_{g, K} \gamma_0^{-1}$が成り立ち、とくに安定化群の位数は代表元$g$に依らず二重剰余類$x \in X_K$のみに依存する。
> 3. **基準レベル$K_0$と属$\operatorname{Gen}(L_0)$の等変全単射**：各元$g = (g_p)_p \in G_f$に対し
>
>    $$
>    L_g := V \cap \prod_{p \in \mathcal{P}} g_p L_{0, p} = \bigl\{v \in V : \text{すべての } p \in \mathcal{P} \text{ で } v \in g_p L_{0, p}\bigr\}
>    $$
>
>    とおくと、$L_g \in \operatorname{Gen}(L_0)$かつすべての$p \in \mathcal{P}$で$(L_g)_p = g_p L_{0, p}$が成り立つ。さらに写像$g K_0 \mapsto L_g$は左$G(F)$-等変な全単射$G_f / K_0 \xrightarrow{\sim} \operatorname{Gen}(L_0)$を与え、軌道商の全単射$X_{K_0} \xrightarrow{\sim} \operatorname{Gen}(L_0)/{\cong}$および各$g \in G_f$での等式$\Gamma_{g, K_0} = \operatorname{Aut}(L_g)$が成り立つ。
> 4. **任意のレベル$K$における二重剰余類と安定化群の有限性**：任意のコンパクト開部分群$K \subset G_f$に対し、$X_K = \{x_1, \dots, x_t\}$（$t \in \mathbb{N}$）は非空の有限集合であり、各代表元$g_i$に対する安定化群$\Gamma_i = G(F) \cap g_i K g_i^{-1}$は$G(F)$の有限部分群である。

**証明.** **(1)** <!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref--> (1)の$\beta \in E \setminus F$と<!--ref:hermitian-lattices#def-48-1|第{n}章 定義 {n}.1-->[第48章 定義 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-1)<!--/ref-->の総正定値性を用いる。$V$の任意の$E$-基底に$h$に関するグラム＝シュミットの直交化を$E$上で実行すると、各段階の残差$w \ne 0$は$\sigma(h(w, w)) > 0$ゆえ$h(w, w) \in F^\times \subset E^\times$で割ることができ、直交基底$(e_1, \dots, e_r)$で$h(e_j, e_k) = \delta_{jk} c_j$（$c_j \in F^\times$、全$\sigma$で$\sigma(c_j) > 0$）を得る。実素点$\sigma$の複素埋め込み$\iota_\sigma$では$H_\sigma = \operatorname{diag}(\sigma(c_1), \dots, \sigma(c_r))$となり、対角行列$D_\sigma := \operatorname{diag}\bigl(\sigma(c_1)^{-1/2}, \dots, \sigma(c_r)^{-1/2}\bigr)$による共役$A \mapsto D_\sigma^{-1} A D_\sigma$が位相群の同型$G(F_\sigma) \xrightarrow{\sim} \mathrm{U}(r)$を与える。

写像$\Phi\colon M_r(\mathbb{C}) \to M_r(\mathbb{C})$を$\Phi(A) := A^* A$と定めると、各成分は行列成分の実部・虚部の多項式ゆえ連続であり、$\mathrm{U}(r) = \Phi^{-1}(\{I_r\})$は$M_r(\mathbb{C}) \cong \mathbb{R}^{2r^2}$の閉集合である。さらに$A \in \mathrm{U}(r)$では対角成分$(A^* A)_{kk} = \sum_{j=1}^r \lvert A_{jk}\rvert^2 = 1$（$1 \le k \le r$）ゆえ$\sum_{j, k=1}^r \lvert A_{jk}\rvert^2 = r$となって$\mathrm{U}(r)$は有界である。ハイネ＝ボレルの定理により$\mathrm{U}(r)$および$G(F_\sigma)$はコンパクトであり、有限積$\prod_\sigma G(F_\sigma) \cong \mathrm{U}(r)^d$もコンパクトである。

**(2)** $\gamma \in G(F)$と$g \in G_f$に対して、$\gamma g K = g K$は左から$g^{-1}$を掛けて$g^{-1}\gamma g K = K$、すなわち$\gamma \in g K g^{-1}$と同値ゆえ$\Gamma_{g, K} = G(F) \cap g K g^{-1}$を得る。また$g' = \gamma_0 g k_0$（$\gamma_0 \in G(F),\ k_0 \in K$）では$k_0 K k_0^{-1} = K$および$\gamma_0 G(F)\gamma_0^{-1} = G(F)$より

$$
\begin{aligned}
\Gamma_{g', K}
&= G(F) \cap \bigl(\gamma_0 g k_0 K k_0^{-1} g^{-1} \gamma_0^{-1}\bigr) \\
&= \gamma_0 \bigl(G(F) \cap g K g^{-1}\bigr) \gamma_0^{-1} \\
&= \gamma_0 \Gamma_{g, K} \gamma_0^{-1}
\end{aligned}
$$

が成り立つ。内部自己同型$\gamma \mapsto \gamma_0 \gamma \gamma_0^{-1}$は群同型$\Gamma_{g, K} \xrightarrow{\sim} \Gamma_{g', K}$を与えるため、安定化群の位数は$x \in X_K$のみに依存する。

**(3)** $g = (g_p)_p \in G_f$をとる。有限個を除くすべての素数$p$で$g_p \in K_{0, p}$（$g_p L_{0, p} = L_{0, p}$）であり、残りの有限個の素数でも$g_p, g_p^{-1} \in M_R(\mathbb{Q}_p)$の分母を払えるから、共通の正整数$M \in \mathbb{N}$が存在して全$p \in \mathcal{P}$で

$$
M L_{0, p} \subseteq g_p L_{0, p} \subseteq M^{-1} L_{0, p}
$$

が成り立つ。$v \in V = \mathbb{Q}^R$が全$p$で$M^{-1}L_{0, p} = M^{-1}\mathbb{Z}_p^R$に入ることと$Mv \in \bigcap_p (\mathbb{Q}^R \cap \mathbb{Z}_p^R) = \mathbb{Z}^R = L_0$（<!--ref:hermitian-lattices#lem-48-1|第{n}章 補題 {n}.1-->[第48章 補題 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#lem-48-1)<!--/ref--> (1)）は同値ゆえ、$M L_0 \subseteq L_g \subseteq M^{-1} L_0$である。商加群$M^{-1}L_0 / M L_0 \cong (\mathbb{Z}/M^2\mathbb{Z})^R$は有限であるため$L_g / M L_0$も有限であり、$L_g$は$\mathbb{Z}$上（したがって$\mathcal{O}_E$上）有限生成で$V$を張る。さらに各$g_p$は乗法行列$M_{0, s}$と可換ゆえ$g_p L_{0, p}$は$\mathcal{O}_E$-安定であり、よって$L_g$は$V$内の$\mathcal{O}_E$-格子である。

次に$(L_g)_p = g_p L_{0, p}$を示すため$M$倍して$M L_0 \subseteq L_g \subseteq M^{-1}L_0$の商を調べる。$p \nmid M$では$M \in \mathbb{Z}_p^\times$より$M L_{0, p} = g_p L_{0, p} = M^{-1}L_{0, p}$となり直ちに$(L_g)_p = g_p L_{0, p}$が従う。$p \mid M$に対しては、<!--ref:hermitian-lattices#lem-48-1|第{n}章 補題 {n}.1-->[第48章 補題 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#lem-48-1)<!--/ref--> (1)と中国剰余定理（<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (1)を法$M^2$へ適用）を使えば、同型

$$
M^{-1}L_0 / M L_0 \xrightarrow{\;\sim\;} \prod_{p \mid M} \bigl(M^{-1}L_{0, p} / M L_{0, p}\bigr)
$$

が得られる。有限部分群$\prod_{p \mid M} (g_p L_{0, p} / M L_{0, p})$のこの同型による逆像がちょうど$L_g / M L_0$と一致するため、各$p \mid M$への射影は$g_p L_{0, p} / M L_{0, p}$の上への全射となる。したがって任意の$p \mid M$で$g_p L_{0, p} = L_g + M L_{0, p}$が成り立ち、$(L_g)_p \subseteq g_p L_{0, p}$と$M L_{0, p} \subseteq (L_g)_p$を合わせて全$p \in \mathcal{P}$で$(L_g)_p = g_p L_{0, p}$を得る。

<!--ref:hermitian-lattices#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-1)<!--/ref--> (2)より$L_g$の$\mathbb{Z}$-基底$\mathcal{W} = \mathcal{U}Q$（$Q \in \mathrm{GL}_R(\mathbb{Q})$）をとると、各$p$で$Q \mathbb{Z}_p^R = (L_g)_p = g_p \mathbb{Z}_p^R$ゆえ$P_p := g_p^{-1}Q \in \mathrm{GL}_R(\mathbb{Z}_p)$である。$g_p \in G_p$より${}^t P_p G_0 P_p = {}^t Q G_0 Q = G$および$M_{0, s}P_p = P_p M_s$（$1 \le s \le 2d$）を満たすため$L_g \in \operatorname{Gen}(L_0)$となる。

写像$g K_0 \mapsto L_g$の良定義性と単射性を確認しよう。$k \in K_0$なら全$p$で$k_p L_{0, p} = L_{0, p}$ゆえ$L_{gk} = L_g$であり、剰余類$g K_0$のみに依存する。逆に$L_g = L_{g'}$ならば全$p$で$g_p L_{0, p} = (L_g)_p = (L_{g'})_p = g'_p L_{0, p}$となるから$g^{-1}g' \in K_0$（すなわち$g K_0 = g' K_0$）となり、単射性が従う。

全射性を示すため任意の$L \in \operatorname{Gen}(L_0)$（基底変換行列$Q \in \mathrm{GL}_R(\mathbb{Q})$、$L = Q \mathbb{Z}^R$）をとる。$Q, Q^{-1}$の分母に現れないほとんどすべての素数$p$では$L_p = Q\mathbb{Z}_p^R = L_{0, p}$ゆえ$g_p := I_R \in K_{0, p}$とおける。残りの有限個の素数$p$では局所同型$L \cong_p L_0$を与える$P_p \in \mathrm{GL}_R(\mathbb{Z}_p)$をとって$g_p := Q P_p^{-1}$とおくと、$g_p L_{0, p} = Q P_p^{-1}\mathbb{Z}_p^R = Q\mathbb{Z}_p^R = L_p$であり、また$G = {}^t Q G_0 Q = {}^t P_p G_0 P_p$から${}^t g_p G_0 g_p = G_0$、$M_{0, s}P_p = P_p M_s$と$Q$の$\mathcal{O}_E$-基底関係から$M_{0, s} g_p = g_p M_{0, s}$が従うため$g_p \in G_p$である。

こうして定まる$g = (g_p)_p \in G_f$はすべての$p \in \mathcal{P}$で$(L_g)_p = g_p L_{0, p} = L_p = Q\mathbb{Z}_p^R$を満たす。各素数$p$での共通部分$V \cap L_p$に逆行列$Q^{-1}$を作用させると、<!--ref:hermitian-lattices#lem-48-1|補題 {n}.1-->[補題 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#lem-48-1)<!--/ref--> (1)より$Q^{-1}(V \cap L_p) = \mathbb{Q}^R \cap \mathbb{Z}_p^R = \mathbb{Z}_{(p)}^R$となる。さらにすべての素数$p \in \mathcal{P}$にわたって共通部分をとることで初めて$\bigcap_{p \in \mathcal{P}} \mathbb{Z}_{(p)}^R = \mathbb{Z}^R$が得られるため、$L_g = \bigcap_{p \in \mathcal{P}} (V \cap L_p) = Q\mathbb{Z}^R = L$が従う。

最後に$\gamma \in G(F)$では全$p$で$\gamma g_p L_{0, p} = \gamma(L_g)_p = (\gamma(L_g))_p$ゆえ$L_{\gamma g} = \gamma(L_g)$（左$G(F)$-等変性）が成り立つ。これより軌道商の全単射$X_{K_0} \xrightarrow{\sim} \operatorname{Gen}(L_0)/{\cong}$および安定化群の一致$\Gamma_{g, K_0} = \{\gamma \in G(F) : \gamma(L_g) = L_g\} = \operatorname{Aut}(L_g)$を得る。

**(4)** $K' := K \cap K_0$はコンパクト開部分群$K, K_0$双方の開部分群である。$K_0$の左剰余類$k K'$（$k \in K_0$）は互いに素な開被覆をなすため$K_0$のコンパクト性から有限個に限られ、$[K_0 : K'] < \infty$、同様に$[K : K'] < \infty$が従う。

$K_0 = \bigsqcup_{a=1}^n u_a K'$（$n = [K_0 : K']$）と分解すると、自然な全射$X_{K'} \twoheadrightarrow X_{K_0}$における各点$G(F)gK_0$の繊維は$\{G(F)g u_a K' : 1 \le a \le n\}$に含まれ高々$n$点しかない。(3)と<!--ref:hermitian-lattices#thm-48-3|第{n}章 定理 {n}.3-->[第48章 定理 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-3)<!--/ref--> (2)より$1 \le \#X_{K_0} < \infty$ゆえ$1 \le \#X_{K'} \le n\,\#X_{K_0} < \infty$であり、さらに自然な全射$X_{K'} \twoheadrightarrow X_K$から$1 \le \#X_K \le \#X_{K'} < \infty$が従う。

各$g \in G_f$に対しても、$\Gamma_{g, K'} \subseteq \Gamma_{g, K_0} = \operatorname{Aut}(L_g)$は<!--ref:hermitian-lattices#thm-48-3|第{n}章 定理 {n}.3-->[第48章 定理 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-3)<!--/ref--> (1)より有限群である。また$\gamma \in \Gamma_{g, K}$に対し$g^{-1}\gamma g \in K$であり、写像$\gamma\Gamma_{g, K'} \mapsto (g^{-1}\gamma g)K'$は$\Gamma_{g, K}/\Gamma_{g, K'}$から$K/K'$への単射を定める（$g^{-1}\gamma_1 g K' = g^{-1}\gamma_2 g K' \iff \gamma_2^{-1}\gamma_1 \in G(F) \cap g K' g^{-1} = \Gamma_{g, K'}$）。よって$[\Gamma_{g, K} : \Gamma_{g, K'}] \le [K : K'] < \infty$となり、$\#\Gamma_{g, K} \le [K : K']\,\#\Gamma_{g, K'} < \infty$が示された。$\blacksquare$

### 主合同レベルと持ち上げ可能な印

ここで<!--ref:algebraic-automorphic-forms#sec-49-1|§{n}.1-->[§49.1](#sec-49-1)<!--/ref-->で予告した主合同部分群$K_0(N)$（$N \in \mathbb{N}$）と持ち上げ可能な合同レベル構造の全単射を補っておこう。$N = 1$では$K_0(1) = K_0$であり定理 49.1 (3)そのものゆえ、以下$N \ge 2$とする。

$g = (g_p)_p \in G_f$をとると、$L_g \in \operatorname{Gen}(L_0)$の$\mathbb{Z}$-基底$\mathcal{W} = \mathcal{U}Q$（$Q \in \mathrm{GL}_R(\mathbb{Q})$）について全$p$で$(L_g)_p = g_p L_{0, p}$が成り立つ。素数$p \mid N$の冪$p^v \parallel N$（$v := \nu_p(N) \ge 1$）ごとに、包含$L_g \hookrightarrow (L_g)_p$と$L_0 \hookrightarrow L_{0, p}$は基底の剰余類を通じて自然な同型

$$
L_g / p^v L_g \xrightarrow{\;\sim\;} (L_g)_p / p^v (L_g)_p, \qquad
L_0 / p^v L_0 \xrightarrow{\;\sim\;} L_{0, p} / p^v L_{0, p}
$$

を誘導する。局所等長同型$g_p^{-1}\colon (L_g)_p \xrightarrow{\sim} L_{0, p}$（基底$(\mathcal{W}, \mathcal{U})$での表現行列は$P_p = g_p^{-1}Q \in \mathrm{GL}_R(\mathbb{Z}_p)$）を法$p^v$へ落とし、中国剰余定理（<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (1)）で$p \mid N$にわたり貼り合わせれば、<!--ref:hermitian-lattices#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-2)<!--/ref--> (2)と同様に法$N$の合同レベル構造$\eta_g\colon L_g / N L_g \xrightarrow{\sim} L_0 / N L_0$が得られる。

組$(L_g, \eta_g)$が剰余類$g K_0(N)$のみに依存し、かつ$g K_0(N) \mapsto (L_g, \eta_g)$が単射であることを確かめよう。$k \in K_0(N)$なら$L_{gk} = L_g$であり、各$p^v \parallel N$で$k_p^{-1} \equiv I_R \pmod{p^v}$ゆえ$(gk_p)^{-1} = k_p^{-1}g_p^{-1}$は法$p^v$で$g_p^{-1}$と同じ写像を誘導し、$\eta_{gk} = \eta_g$となる。逆に$(L_g, \eta_g) = (L_{g'}, \eta_{g'})$なら、$L_g = L_{g'}$より$k := g^{-1}g' \in K_0$であり、各$p^v \parallel N$で$(g'_p)^{-1} = k_p^{-1} g_p^{-1}$が$g_p^{-1}$と法$p^v$で一致するため$k_p^{-1}$が$L_{0, p}/p^v L_{0, p}$上の恒等写像、すなわち$k_p \equiv I_R \pmod{p^v}$が従う。よって$g^{-1}g' \in K_0(N)$となる。

逆に$L \in \operatorname{Gen}(L_0)$（基底$\mathcal{W} = \mathcal{U}Q$）上の印$\eta\colon L/NL \xrightarrow{\sim} L_0/NL_0$が、各$p^v \parallel N$において局所等長同型$\varphi_p\colon L_p \xrightarrow{\sim} L_{0, p}$（表現行列$P_p \in \mathrm{GL}_R(\mathbb{Z}_p)$が$L \cong_p L_0$の条件を満たし、法$p^v$への還元が$\eta \bmod p^v$に一致する）へ持ち上がるとする。このとき$p \mid N$では持ち上げの逆写像から$g_p := Q P_p^{-1} \in G_p$をとり、$p \nmid N$では定理 49.1 (3)の証明と同様に選べば（$Q, Q^{-1}$の分母に現れない素数かつ$p \nmid N$では$g_p = I_R \in K_{0, p}$）、$g = (g_p)_p \in G_f$は$(L_g, \eta_g) = (L, \eta)$を実現する。

さらに$\gamma \in G(F)$に対して$(\gamma g_p)^{-1} = g_p^{-1}\gamma^{-1}$ゆえ$(L_{\gamma g}, \eta_{\gamma g}) = \bigl(\gamma(L_g),\ \eta_g \circ \overline{\gamma}^{-1}\bigr)$と左$G(F)$-作用も整合する。したがって$X_{K_0(N)}$は「各$p^v \parallel N$で$p$進局所等長同型へ持ち上がる法$N$の印をもつ組$(L, \eta)$」の$G(F)$-同型類全体の集合と全単射に対応し、各$g \in G_f$の安定化群は$\Gamma_{g, K_0(N)} = \operatorname{Aut}(L_g, \eta_g)$に一致する。

### ガウス整数上の二つの類とアデール代表元

定理 49.1 が実際にどう働くかを、<!--ref:hermitian-lattices#sec-48-3|第{n}章 §{n}.3-->[第48章 §48.3](./ch48-hermitian-lattices-and-definite-unitary.md#sec-48-3)<!--/ref-->および<!--ex:hermitian-lattices#exr-48-4|第{n}章 問題 {n}.4-->[第48章 問題 48.4](../exercises/ex48.md#exr-48-4)<!--/ex-->で調べた$2$つの類で組み立てよう。$E = \mathbb{Q}(i)$（$F = \mathbb{Q},\ \mathcal{O}_E = \mathbb{Z}[i]$）、$V = E^2$とおき、標準基底$(e_1, e_2)$に対して$H_1 := \operatorname{diag}(1, 5)$、$h(x, y) := x^* H_1 y = \overline{x}_1 y_1 + 5\overline{x}_2 y_2$、基準格子を$L_1 := \mathbb{Z}[i]^2$（$c_0 = 1$）とする。同章で用いた行列

$$
\begin{aligned}
C &:= \frac{1}{3}\begin{pmatrix} 3 + 2i & -1 + i \\ 1 & 2 - i \end{pmatrix}, \\
C' &:= \frac{1}{7}\begin{pmatrix} 7 + 2i & -4 + i \\ 3 & 5 - i \end{pmatrix}, \\
H_2 &:= \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}
\end{aligned}
$$

によって格子$L_2 := C L_1 \subset V$を定める（$\det C = \det C' = 1$かつ$C^* H_1 C = (C')^* H_1 C' = H_2$であり、$L_1 \not\cong L_2$であった）。

前章の座標変換行列$C, C'$から有限アデール群$G_f$の元を組み立てよう。各素数$p$に対して商環$\mathbb{Q}_p[i] := \mathbb{Q}_p[T]/(T^2 + 1)$および$\mathbb{Z}_p[i] := \mathbb{Z}_p[T]/(T^2 + 1)$をとる（$T$の剰余類を$i$と書き、前節<!--ref:algebraic-automorphic-forms#sec-49-1|§{n}.1-->[§49.1](#sec-49-1)<!--/ref-->で定めた環$E_p$および整完備化にあたる）。多項式環の置換$T \mapsto -T$は$(-T)^2 + 1 = T^2 + 1$を保つから、商環上の共役$\overline{a + bi} := a - bi$（$a, b \in \mathbb{Q}_p$）と随伴行列$A^* := {}^t\overline{A}$が定まる。なお$\mathbb{Q}_p[i]$は必ずしも体になるとは限らない。実際$p = 5$では$a_1 := 2$（$2^2 + 1 = 5$）から始め、$a_m^2 + 1 = 5^m q_m$のとき$2a_m \equiv 4 \in (\mathbb{Z}/5\mathbb{Z})^\times$ゆえ$2a_m t \equiv -q_m \pmod 5$なる$t$で$a_{m+1} := a_m + 5^m t$とおけば$a_{m+1}^2 + 1 \equiv 0 \pmod{5^{m+1}}$となり、整合列$\alpha \in \mathbb{Z}_5$が$\alpha^2 = -1$、したがって$(i - \alpha)(i + \alpha) = 0$（零因子）を与える。

それでも、<!--ref:hermitian-lattices#sec-48-3|第{n}章 §{n}.3-->[第48章 §48.3](./ch48-hermitian-lattices-and-definite-unitary.md#sec-48-3)<!--/ref-->で用いた実ブロック対応$X \mapsto P_X$を$\mathbb{Q}_p$係数でそのまま適用すると、$G_p$は$g_p \in \mathrm{GL}_2(\mathbb{Q}_p[i])$であって$g_p^* H_1 g_p = H_1$を満たす群に一致し、$K_{0, p}$はそのうちの$\mathrm{GL}_2(\mathbb{Z}_p[i])$に入る元全体になる。

このとき格子$L_2$の$\mathbb{Z}[i]$-基底は$(f_1, f_2) := (Ce_1, Ce_2)$であり、$H_2 = C^* H_1 C$はそのグラム行列である。また$p = 3$では$7 \in \mathbb{Z}_3^\times$かつ$\det C' = 1$ゆえ$C' \in \mathrm{GL}_2(\mathbb{Z}_3[i])$であり、共通のグラム行列$(C')^* H_1 C' = H_2$を満たす。そこで局所元を

$$
g_p := \begin{cases}
I_2 & (p \ne 3), \\
C(C')^{-1} & (p = 3)
\end{cases}
$$

とおけば、$p = 3$では

$$
\begin{aligned}
g_3^* H_1 g_3
&= \bigl((C')^{-1}\bigr)^* (C^* H_1 C) (C')^{-1} \\
&= \bigl((C')^{-1}\bigr)^* H_2 (C')^{-1} \\
&= H_1
\end{aligned}
$$

より$g_3 \in G_3$である。さらに$p \ne 3$では$3 \in \mathbb{Z}_p^\times$かつ$\det C = 1$ゆえ$C \in \mathrm{GL}_2(\mathbb{Z}_p[i])$から$(L_2)_p = C L_{1, p} = L_{1, p} = g_p L_{1, p}$、$p = 3$では$C' L_{1, 3} = L_{1, 3}$から$g_3 L_{1, 3} = C L_{1, 3} = (L_2)_3$となる。したがって有限アデール元$g^{(1)} := (I_2)_p,\ g^{(2)} := (g_p)_p \in G_f$は定理 49.1 (3)によって

$$
\begin{aligned}
L_{g^{(1)}} &= L_1, \\
L_{g^{(2)}} &= L_2
\end{aligned}
$$

を実現する。

<!--ex:hermitian-lattices#exr-48-4|第{n}章 問題 {n}.4-->[第48章 問題 48.4](../exercises/ex48.md#exr-48-4)<!--/ex-->で証明した通り、属$\operatorname{Gen}(L_1)$は$L_1, L_2$のちょうど$2$類からなり、自己同型群の位数は$\#\operatorname{Aut}(L_1) = 16,\ \#\operatorname{Aut}(L_2) = 8$であった。よって定理 49.1 (3)の全単射$X_{K_0} \xrightarrow{\sim} \operatorname{Gen}(L_1)/{\cong}$より、二重剰余類集合$X_{K_0}$もちょうど$t = 2$個の類$\{x_1, x_2\}$（代表元$g^{(1)}, g^{(2)}$）からなり、安定化群の位数は$\#\Gamma_1 = 16,\ \#\Gamma_2 = 8$、全類の質量は$\frac{1}{16} + \frac{1}{8} = \frac{3}{16}$となる。

---

<a id="sec-49-3"></a>
## §49.3 代表元と固定ベクトル

::: prereq
### 総定値ユニタリ群の二重剰余類と安定化群 | <!--ref:algebraic-automorphic-forms#def-49-1|§{n}.1 定義 {n}.1-->[§49.1 定義 49.1](#def-49-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-1|§{n}.2 定理 {n}.1-->[§49.2 定理 49.1](#thm-49-1)<!--/ref-->
有限アデール群$G_f$、コンパクト開部分群$K \subset G_f$に対する有限二重剰余類集合$X_K$、代表元$g_i$の安定化群$\Gamma_i = G(F) \cap g_i K g_i^{-1}$の有限性と代表変更に伴う共役変換。
:::

### 重み表現と代数的保型形式の定義

<!--ch:modular-forms-theta-->[第46章](./ch46-lattice-theta-and-modular-forms.md)<!--/ch-->の古典的モジュラー形式は、上半平面$\mathbb{H}$上の正則関数であって、$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対して変換因子$(c\tau + d)^k$を伴って変換する対象であった。実素点の対称領域が$1$点に退化した総定値ユニタリ群$G = \mathrm{U}(V, h)$では、この変換因子にあたる役割を、大域群$G(F)$の有限次元複素線形表現$(\rho, W)$（$\dim_{\mathbb{C}} W < \infty$、群準同型$\rho\colon G(F) \to \mathrm{GL}_{\mathbb{C}}(W)$）が担う。

ここで文献の定式化と本書の範囲を区別しておこう。グロス[`[Gro99]`](../references/bibliography.md#bib-gro99)では代数群の代数的表現を、グリーンバーグとヴォイト[`[GV]`](../references/bibliography.md#bib-gv) Definition 2.2 およびその直後の式(1)では数体上の既約表現を重みに選ぶが、本章以降の有限直和分解と有限和の計算は、一般の有限次元複素線形表現$(\rho, W)$までそのまま成り立つ。たとえば$W = \mathbb{C}$（すべての$\gamma \in G(F)$で$\rho(\gamma) = \operatorname{id}_{\mathbb{C}}$）という**自明表現**や、定理 49.1 (1)の実素点群$\prod_{\sigma\colon F \hookrightarrow \mathbb{R}} G(F_\sigma) \cong \mathrm{U}(r)^d$の連続有限次元複素表現を対角埋め込み$G(F) \hookrightarrow \prod_\sigma G(F_\sigma)$で制限した表現も、この枠組みに収まる。

<a id="def-49-2"></a>
> **定義 49.2（総定値ユニタリ群上の代数的保型形式と滑らかな形式）**
> <!--ref:algebraic-automorphic-forms#def-49-1|§{n}.1 定義 {n}.1-->[§49.1 定義 49.1](#def-49-1)<!--/ref-->の$G = \mathrm{U}(V, h)$および$G(F)$の有限次元複素線形表現$(\rho, W)$をとる。
>
> 1. **レベル$K$・重み$W$の代数的保型形式**：コンパクト開部分群$K \subset G_f$を固定するとき、写像$f\colon G_f \to W$がすべての$g \in G_f,\ k \in K,\ \gamma \in G(F)$について
>
>    $$
>    \begin{aligned}
>    f(gk) &= f(g), \\
>    f(\gamma g) &= \rho(\gamma)f(g)
>    \end{aligned}
>    $$
>
>    を満たすならば、$f$をレベル$K$・重み$(\rho, W)$の**代数的保型形式**（algebraic automorphic form、または**代数的モジュラー形式** algebraic modular form）という。その全体がなす$\mathbb{C}$-ベクトル空間を$M(K, W)$（または表現を明示して$M(K, \rho)$）と記す。
> 2. **滑らかな代数的保型形式**：写像$f\colon G_f \to W$がすべての$g \in G_f,\ \gamma \in G(F)$に対して左等変性$f(\gamma g) = \rho(\gamma)f(g)$を満たし、かつ**ある**コンパクト開部分群$K \subset G_f$（$f$に依存してよい）に対して右$K$-不変となるとき、$f$を**滑らかな代数的保型形式**（smooth algebraic automorphic form）といい、その全体$M^\infty(W) := \bigcup_{K} M(K, W)$を滑らかな形式の空間とよぶ。

和集合$M^\infty(W)$が$\mathbb{C}$-ベクトル空間をなす理由は、$f_1 \in M(K_1, W)$と$f_2 \in M(K_2, W)$に対して共通部分$K_1 \cap K_2$も$G_f$のコンパクト開部分群であり、$f_1, f_2$がともに$M(K_1 \cap K_2, W)$に属するからである。一般には$K$を小さくすると$X_K$の点数が増え得るため、和集合$M^\infty(W)$全体は有限次元とは限らない。これに対し、レベル$K$を$1$つ固定した部分空間$M(K, W)$は常に次の有限次元直和へ分解する。

### 安定化群の固定空間への有限直和分解

代表元$g_i$と安定化群$\Gamma_i = G(F) \cap g_i K g_i^{-1}$を固定すると、左$G(F)$-等変性と右$K$-不変性の両方により、値$f(g_i)$は$\Gamma_i$で固定されるベクトルに限られる。

<a id="thm-49-2"></a>
> **定理 49.2（安定化群の固定空間への有限直和分解）**
> レベル$K \subset G_f$と有限次元複素線形表現$(\rho, W)$をとり、<!--ref:algebraic-automorphic-forms#thm-49-1|§{n}.2 定理 {n}.1-->[§49.2 定理 49.1](#thm-49-1)<!--/ref--> (4)の二重剰余類集合$X_K = \{x_1, \dots, x_t\}$に対し代表元$g_1, \dots, g_t \in G_f$および安定化群$\Gamma_i = G(F) \cap g_i K g_i^{-1}$を選ぶ。各$\Gamma_i$の固定部分空間を$W^{\Gamma_i} := \{w \in W : \rho(\gamma)w = w\ (\forall \gamma \in \Gamma_i)\}$とおくと次が成り立つ。
>
> 1. **有限直和への線形同型**：評価写像
>
>    $$
>    \begin{aligned}
>    \operatorname{ev}_{g_1, \dots, g_t}\colon M(K, W) &\longrightarrow \bigoplus_{i=1}^t W^{\Gamma_i}, \\
>    f &\longmapsto \bigl(f(g_1), \dots, f(g_t)\bigr)
>    \end{aligned}
>    $$
>
>    は$\mathbb{C}$-線形同型である。とくに$\dim_{\mathbb{C}} M(K, W) = \sum_{i=1}^t \dim_{\mathbb{C}} W^{\Gamma_i} \le t \dim_{\mathbb{C}} W < \infty$である。
> 2. **代表元の取り替えによる変換則**：別の代表元$g_i' = \gamma_i g_i k_i$（$\gamma_i \in G(F),\ k_i \in K$）をとると、$\rho(\gamma_i)$は$W^{\Gamma_i}$から$W^{\Gamma_i'}$（$\Gamma_i' = \gamma_i \Gamma_i \gamma_i^{-1}$）への$\mathbb{C}$-線形同型を与え、任意の$f \in M(K, W)$について$f(g_i') = \rho(\gamma_i)f(g_i)$が成り立つ。
> 3. **自明な$1$次元表現の特別場合**：$(\rho, W)$が自明な$1$次元表現$W = \mathbb{C}$（すべての$\gamma \in G(F)$で$\rho(\gamma) = \operatorname{id}_{\mathbb{C}}$）であるとき、任意の$f \in M(K, \mathbb{C})$の値は二重剰余類$x = G(F)gK$のみに依存して定まり、$M(K, \mathbb{C})$は有限集合$X_K$上の複素数値関数空間$\mathbb{C}^{X_K}$（次元$t = \#X_K$）と自然に同一視される。

**証明.** **(1)** まず$f \in M(K, W)$と$\gamma \in \Gamma_i = G(F) \cap g_i K g_i^{-1}$に対して$k := g_i^{-1}\gamma g_i \in K$ゆえ、定義 49.2 (1)より

$$
\rho(\gamma)f(g_i) = f(\gamma g_i) = f(g_i k) = f(g_i)
$$

となり、$f(g_i) \in W^{\Gamma_i}$である。評価写像$\operatorname{ev}_{g_1, \dots, g_t}$の$\mathbb{C}$-線形性は点ごとの和とスカラー倍から従う。

単射性を示すため、$\operatorname{ev}_{g_1, \dots, g_t}(f) = 0$（すべての$1 \le i \le t$で$f(g_i) = 0$）とする。任意の$g \in G_f$は$X_K$の分割からある$i$と$\gamma \in G(F),\ k \in K$によって$g = \gamma g_i k$と書けるため、$f(g) = \rho(\gamma)f(g_i) = 0$となり$f = 0$を得る。

全射性を示すため、任意の組$(w_1, \dots, w_t) \in \bigoplus_{i=1}^t W^{\Gamma_i}$をとる。$g = \gamma g_i k \in G_f$に対し$f(g) := \rho(\gamma)w_i$と定めたい。同じ元$g$が$g = \gamma g_i k = \gamma' g_j k'$と$2$通りに表されたとすると、二重剰余類の非交和分解より$i = j$であり、さらに$g_i^{-1}\gamma^{-1}\gamma' g_i = k(k')^{-1} \in K$が成り立つ。したがって$\delta := \gamma^{-1}\gamma' \in G(F) \cap g_i K g_i^{-1} = \Gamma_i$となり、$w_i \in W^{\Gamma_i}$ゆえ$\rho(\delta)w_i = w_i$、よって

$$
\rho(\gamma')w_i = \rho(\gamma\delta)w_i = \rho(\gamma)\rho(\delta)w_i = \rho(\gamma)w_i
$$

が成立するため$f$は代表表示に依らず良定義である。任意の$k_0 \in K$と$\gamma_0 \in G(F)$に対し、$g = \gamma g_i k$について$g k_0 = \gamma g_i (k k_0)$から$f(g k_0) = \rho(\gamma)w_i = f(g)$、また$\gamma_0 g = (\gamma_0 \gamma) g_i k$から$f(\gamma_0 g) = \rho(\gamma_0 \gamma)w_i = \rho(\gamma_0)f(g)$が従い、$f \in M(K, W)$かつ$f(g_i) = \rho(1)w_i = w_i$となる。

**(2)** $g_i' = \gamma_i g_i k_i$では定理 49.1 (2)より$\Gamma_i' = \gamma_i \Gamma_i \gamma_i^{-1}$である。$w \in W^{\Gamma_i}$と任意の$\gamma' = \gamma_i \gamma \gamma_i^{-1} \in \Gamma_i'$（$\gamma \in \Gamma_i$）に対し、$\rho(\gamma')\rho(\gamma_i)w = \rho(\gamma_i)\rho(\gamma)w = \rho(\gamma_i)w$より$\rho(\gamma_i)W^{\Gamma_i} \subseteq W^{\Gamma_i'}$、同様に$\rho(\gamma_i)^{-1}W^{\Gamma_i'} \subseteq W^{\Gamma_i}$が従う。また$f(g_i') = f(\gamma_i g_i k_i) = \rho(\gamma_i)f(g_i)$である。

**(3)** $\rho(\gamma) = \operatorname{id}_{\mathbb{C}}$ならばすべての$\gamma \in \Gamma_i$で$W^{\Gamma_i} = \mathbb{C}$、かつすべての$\gamma \in G(F),\ k \in K$で$f(\gamma g k) = f(g)$となる。よって写像$x = G(F)gK \mapsto f(g)$が$X_K \to \mathbb{C}$の関数として代表元に依らずに定まり、$M(K, \mathbb{C})$と$\mathbb{C}^{X_K}$の自然な同一視を得る。$\blacksquare$

なお定理 49.2 (3)が保証するのは「自明な$1$次元表現ならば$\mathbb{C}^{X_K}$と自然に同一視できる」ことであり、逆に「この場合に限って空間の次元が$t$になる」わけではない。たとえば$1$次元の非自明な指標$\rho$であっても、すべての$\Gamma_i$が$\ker(\rho)$に含まれれば代表元を固定した評価写像は$\mathbb{C}^t$と同型になる。しかし代表元を$g_i$から$\gamma_i g_i$へ変えると値が$\rho(\gamma_i)$倍されてしまうため、次元が一致することと、値が商集合上の関数として代表元に依らず定まることとは別である<!--mn:mn-49-3-->。

::: margin mn-49-3 | 自明表現と非自明な一次元表現の違い | 値が商集合上の関数として代表元に依らず定まることとは別である
たとえば位数$2$の群$\{\pm 1\}$が$2$点集合$\{+1, -1\}$へ自由かつ推移的に作用し、非自明な符号表現$\rho(\varepsilon) = \varepsilon$をとると、等変写像$f(\varepsilon x) = \varepsilon f(x)$の空間は代表元$+1$での値$f(+1) \in \mathbb{C}$で決まり$1$次元ですが、$f(-1) = -f(+1)$となるため代表元を変えると符号が反転します。
:::

### 有限集合モデル：$S_3$による$3$桁の$0, 1$の列の並べ替え

定理 49.2 の仕組みを小さな有限集合で直接確かめておこう。有限群$\Gamma$が有限集合$\Omega$に左から作用するとき、有限次元$\Gamma$-表現$(\rho, W)$に対する$\Gamma$-等変写像空間

$$
\operatorname{Hom}_\Gamma(\Omega, W) := \bigl\{f\colon \Omega \to W : f(\sigma \cdot b) = \rho(\sigma)f(b)\ (\forall \sigma \in \Gamma,\ \forall b \in \Omega)\bigr\}
$$

は、$\Omega$を$\Gamma$-軌道$\bigsqcup_{m=1}^s \Gamma \cdot \tilde{x}_m$に分ければ定理 49.2 (1)と同じ論理で$\bigoplus_{m=1}^s W^{\Gamma_m}$（$\Gamma_m := \operatorname{Stab}_\Gamma(\tilde{x}_m)$）と同型になる。

具体例として$\Gamma := S_3$（位数$6$）が$3$桁の$0, 1$の列全体の集合$\Omega := \{0, 1\}^3$（全$8$点）の添字を並べ替える作用

$$
\sigma \cdot (b_1, b_2, b_3) := (b_{\sigma^{-1}(1)}, b_{\sigma^{-1}(2)}, b_{\sigma^{-1}(3)})
$$

を考える。第$j$座標が$\sigma$で移った先の座標に元の$b_j$を置く操作ゆえ、添字に$\sigma^{-1}$をとることで

$$
\begin{aligned}
\bigl(\tau \cdot (\sigma \cdot b)\bigr)_k
&= (\sigma \cdot b)_{\tau^{-1}(k)} \\
&= b_{\sigma^{-1}(\tau^{-1}(k))} \\
&= b_{(\tau\sigma)^{-1}(k)}
= \bigl((\tau\sigma) \cdot b\bigr)_k
\end{aligned}
$$

と正しい左作用になる。$1$の個数$m \in \{0, 1, 2, 3\}$によって$\Omega$はちょうど$4$個の軌道に分かれ、代表元を$\tilde{x}_0 = (0, 0, 0)$、$\tilde{x}_1 = (1, 0, 0)$、$\tilde{x}_2 = (1, 1, 0)$、$\tilde{x}_3 = (1, 1, 1)$にとると、各安定化群と位数は次の表の通りである。

| 軌道代表$\tilde{x}_m$ | 軌道サイズ | 安定化群$\Gamma_m$ | 位数$\#\Gamma_m$ | $\dim_{\mathbb{C}} W_{\mathrm{std}}^{\Gamma_m}$ |
| :--- | :--- | :--- | :--- | :--- |
| $\tilde{x}_0 = (0, 0, 0)$ | $1$ | $S_3$ | $6$ | $0$ |
| $\tilde{x}_1 = (1, 0, 0)$ | $3$ | $\{\operatorname{id}, (2\;3)\}$ | $2$ | $1$ |
| $\tilde{x}_2 = (1, 1, 0)$ | $3$ | $\{\operatorname{id}, (1\;2)\}$ | $2$ | $1$ |
| $\tilde{x}_3 = (1, 1, 1)$ | $1$ | $S_3$ | $6$ | $0$ |

表の最後の列にある重み表現として、$S_3$の標準$2$次元表現

$$
\begin{aligned}
W_{\mathrm{std}} &:= \bigl\{(u, v, w) \in \mathbb{C}^3 : u + v + w = 0\bigr\}, \\
\rho(\sigma)(u_1, u_2, u_3) &:= (u_{\sigma^{-1}(1)}, u_{\sigma^{-1}(2)}, u_{\sigma^{-1}(3)})
\end{aligned}
$$

をとろう。$\tilde{x}_0$と$\tilde{x}_3$では$\Gamma_0 = \Gamma_3 = S_3$ゆえ固定ベクトルは$u = v = w$を満たし、$u + v + w = 0$と合わせて$W_{\mathrm{std}}^{\Gamma_0} = W_{\mathrm{std}}^{\Gamma_3} = \{0\}$（次元$0$）になる。他方、$\tilde{x}_1$では$(2\;3)$が$v$と$w$を入れ替えるため$v = w$かつ$u = -2v$となり、$W_{\mathrm{std}}^{\Gamma_1} = \mathbb{C}(-2, 1, 1)$（次元$1$）が残る。同様に$\tilde{x}_2$では$(1\;2)$が$u = v$を課して$W_{\mathrm{std}}^{\Gamma_2} = \mathbb{C}(1, 1, -2)$（次元$1$）が残る。自明表現$W = \mathbb{C}$では$4$次元であった空間が、重みを$W_{\mathrm{std}}$に替えると各軌道の対称性により$0 + 1 + 1 + 0 = 2$次元へと縮む。

では、各代表$\tilde{x}_0, \tilde{x}_1, \tilde{x}_2, \tilde{x}_3$が上階の集合$\Omega$の中で代表している点の個数（軌道サイズ）が$1, 3, 3, 1$と不均一なこの空間に、どのような内積を定めれば上階の和やレベル変更と整合するだろうか。それを次節で定式化する。

---

<a id="sec-49-4"></a>
## §49.4 質量と重み付き内積

::: prereq
### 第2変数線形のエルミート内積規約 | <!--ref:lattice-theta-poincare#def-47-2|第{n}章 定義 {n}.2-->[第47章 定義 47.2](./ch47-lattice-theta-and-poincare-series.md#def-47-2)<!--/ref-->
第$1$変数反線形・第$2$変数線形の複素内積の正定値性とエルミート対称性の規約。

### 有限群作用の軌道と重みの恒等式 | <!--ex:hermitian-lattices#exr-48-3|第{n}章 問題 {n}.3-->[第48章 問題 48.3](../exercises/ex48.md#exr-48-3)<!--/ex-->
有限集合への有限群作用における軌道・安定化群の位数関係と重み和の恒等式。

### 主合同部分群の近傍基・二重剰余類の有限性と直和分解 | <!--ref:algebraic-automorphic-forms#sec-49-1|§{n}.1-->[§49.1](#sec-49-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-1|§{n}.2 定理 {n}.1-->[§49.2 定理 49.1](#thm-49-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#def-49-2|§{n}.3 定義 {n}.2-->[§49.3 定義 49.2](#def-49-2)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-2|定理 {n}.2-->[定理 49.2](#thm-49-2)<!--/ref-->
主合同部分群$\{K_0(M)\}_{M \in \mathbb{N}}$からなる単位元の開近傍基、固定レベル$K$での$X_K$と$\Gamma_i$の有限性、および直和分解$M(K, W) \cong \bigoplus_{i=1}^t W^{\Gamma_i}$。
:::

### 安定化群の位数逆数が自然な重みになる理由

有限次元空間$M(K, W)$上に自然な内積を定めよう。<!--ref:lattice-theta-poincare#def-47-2|第{n}章 定義 {n}.2-->[第47章 定義 47.2](./ch47-lattice-theta-and-poincare-series.md#def-47-2)<!--/ref-->で導入したピーターソン内積に合わせ、本書ではすべてのエルミート内積を**第$1$変数反線形・第$2$変数線形**に統一する。表現空間$W$には$G(F)$-不変な正定値エルミート内積$\langle \cdot, \cdot \rangle_W$、すなわちすべての$\gamma \in G(F)$と$w_1, w_2 \in W$に対して

$$
\bigl\langle \rho(\gamma)w_1,\ \rho(\gamma)w_2 \bigr\rangle_W = \langle w_1, w_2 \rangle_W
$$

を満たす内積が存在して$1$つ固定されていると仮定する（たとえば自明表現$\mathbb{C}$の標準内積$\overline{z_1}z_2$や、<!--ref:algebraic-automorphic-forms#sec-49-3|§{n}.3-->[§49.3](#sec-49-3)<!--/ref-->の$S_3$模型の$W_{\mathrm{std}} \subset \mathbb{C}^3$における標準内積である）。

前節末尾の$S_3 \curvearrowright \Omega = \{0, 1\}^3$に戻り、なぜ各軌道$\tilde{x}_m$の寄与を単純和でも確率平均$\frac{1}{4}\sum_{m=0}^3$でもなく、**安定化群の位数の逆数$\frac{1}{\#\Gamma_m}$を重みにして足すのか**を確かめよう。自明表現$W = \mathbb{C}$における定数関数$\mathbf{1}(b) \equiv 1$に対し、各軌道に$\frac{1}{\#\Gamma_m}$を掛けて足すと

$$
\frac{1}{6} + \frac{1}{2} + \frac{1}{2} + \frac{1}{6} = \frac{4}{3} = \frac{8}{6} = \frac{\#\Omega}{\#S_3}
$$

となり、平均$1$にはならない。理由は明快である。位数$2$の安定化群をもつ$\tilde{x}_1, \tilde{x}_2$の各軌道は、位数$6$の安定化群をもつ軌道$\tilde{x}_0, \tilde{x}_3$の$3$倍にあたる$3$点ずつを$\Omega$内で代表している。したがって$\frac{1}{\#\Gamma_m}$の重みを付けることで初めて、上階の集合$\Omega$全体の一様な和を群の位数で割った値$\frac{1}{\#\Gamma}\sum_{b \in \Omega}\langle f_1(b), f_2(b)\rangle_W$に一致する（一般の証明は<!--ex:algebraic-automorphic-forms#exr-49-2|問題 {n}.2-->[問題 49.2](../exercises/ex49.md#exr-49-2)<!--/ex-->）。

### 体積因子と質量重み付き内積

同じ理由から、レベル$K$を別の部分群へ細かくするときも注意が要る。$K \subseteq K_0$で指数$[K_0 : K]$だけレベルを細かくすると、左剰余類の空間$G_f / K$は各点が$[K_0 : K]$個の点に分かれて膨張するため、同じ関数をどちらのレベルで測っても同じ内積値を保つには、レベル$K$の**体積因子**$\operatorname{vol}(K)$を掛ける必要がある。基準レベル$K_0 \subset G_f$を固定して$\operatorname{vol}(K_0) := 1$と正規化すると、$K \subseteq K_0$のときの体積は$\operatorname{vol}(K) := [K_0 : K]^{-1}$、一般のコンパクト開部分群$K \subset G_f$に対しては共通の開部分群$K \cap K_0$を介した指数比

$$
\operatorname{vol}(K) := \frac{[K : K \cap K_0]}{[K_0 : K \cap K_0]} > 0
$$

となる（<!--ref:algebraic-automorphic-forms#thm-49-1|§{n}.2 定理 {n}.1-->[§49.2 定理 49.1](#thm-49-1)<!--/ref--> (4)と同様に、$K \cap K_0$は$K$と$K_0$の双方で有限指数をもつ開部分群である）。

<a id="def-49-3"></a>
> **定義 49.3（代数的保型形式の質量重み付き内積）**
> 基準のコンパクト開部分群$K_0 \subset G_f$（$\operatorname{vol}(K_0) := 1$）と、$W$上の$G(F)$-不変な正定値エルミート内積$\langle \cdot, \cdot \rangle_W$（第$1$変数反線形・第$2$変数線形）を固定する。任意のレベル$K \subset G_f$と$X_K = \{x_1, \dots, x_t\}$の代表元$g_1, \dots, g_t$（安定化群$\Gamma_i = G(F) \cap g_i K g_i^{-1}$）に対し、$f_1, f_2 \in M(K, W)$の**質量重み付き内積**を
>
> $$
> \langle f_1, f_2 \rangle_K := \operatorname{vol}(K) \sum_{i=1}^t \frac{1}{\#\Gamma_i}\,\bigl\langle f_1(g_i), f_2(g_i) \bigr\rangle_W
> \tag{49.1}
> $$
>
> と定める（とくに$K \subseteq K_0$では各類の重みが$\frac{[K_0 : K]^{-1}}{\#\Gamma_i}$となる）。

<a id="thm-49-3"></a>
> **定理 49.3（内積の代表元不変性・正定値性とレベル精密化の整合性）**
>
> 1. **代表元不変性と正定値性**：式(49.1)の右辺は代表元$g_1, \dots, g_t$の選び方に依らず、$M(K, W)$上の第$1$変数反線形・第$2$変数線形の正定値エルミート内積を定める。
> 2. **レベル精密化に対する不変性**：コンパクト開部分群の包含$K \subseteq K' \subseteq G_f$に対し、$M(K', W) \subseteq M(K, W)$かつ$\operatorname{vol}(K') = [K' : K]\operatorname{vol}(K)$が成り立ち、任意の$f_1, f_2 \in M(K', W)$について
>
>    $$
>    \langle f_1, f_2 \rangle_K = \langle f_1, f_2 \rangle_{K'}
>    $$
>
>    が成立する。したがって任意の滑らかな形式$f_1, f_2 \in M^\infty(W)$に対し、両者がともに右不変となる共通レベル$K$を選んで$\langle f_1, f_2 \rangle := \langle f_1, f_2 \rangle_K$と定めれば、値は共通レベル$K$の選び方に依らず$M^\infty(W)$上の正定値エルミート内積を与える。

**証明.** **(1)** $X_K$の別の代表元$g_i' = \gamma_i g_i k_i$（$\gamma_i \in G(F),\ k_i \in K$）をとる（$X_K$の並び替えは有限和を変えない）。定理 49.1 (2)より$\#\Gamma_i' = \#\Gamma_i$、<!--ref:algebraic-automorphic-forms#thm-49-2|§{n}.3 定理 {n}.2-->[§49.3 定理 49.2](#thm-49-2)<!--/ref--> (2)より$f_\ell(g_i') = \rho(\gamma_i)f_\ell(g_i)$（$\ell = 1, 2$）であり、$\langle \cdot, \cdot \rangle_W$の$G(F)$-不変性から

$$
\begin{aligned}
\frac{1}{\#\Gamma_i'}\bigl\langle f_1(g_i'), f_2(g_i') \bigr\rangle_W
&= \frac{1}{\#\Gamma_i}\bigl\langle \rho(\gamma_i)f_1(g_i),\ \rho(\gamma_i)f_2(g_i) \bigr\rangle_W \\
&= \frac{1}{\#\Gamma_i}\bigl\langle f_1(g_i), f_2(g_i) \bigr\rangle_W
\end{aligned}
$$

が成り立つため、和は代表元に依らない。第$1$変数反線形性・第$2$変数線形性・エルミート対称性$\overline{\langle f_1, f_2 \rangle_K} = \langle f_2, f_1 \rangle_K$は$\langle \cdot, \cdot \rangle_W$の性質と$\operatorname{vol}(K), \#\Gamma_i > 0$から直ちに従う。さらに$\langle f, f \rangle_K = 0$ならばすべての$i$で$\langle f(g_i), f(g_i) \rangle_W = 0$ゆえ$f(g_i) = 0$となり、定理 49.2 (1)の単射性から$f = 0$を得る。

**(2)** $K \subseteq K'$より右$K'$-不変な写像は右$K$-不変ゆえ$M(K', W) \subseteq M(K, W)$である。また$D := K \cap K_0$とおくと$D \subseteq K \subseteq K'$かつ$D \subseteq K_0$が成り立つため（$D \subseteq K' \cap K_0$より$\frac{[K' : K' \cap K_0]}{[K_0 : K' \cap K_0]} = \frac{[K' : D]}{[K_0 : D]}$）、指数の乗法性より

$$
\begin{aligned}
\operatorname{vol}(K')
&= \frac{[K' : D]}{[K_0 : D]} \\
&= \frac{[K' : K][K : D]}{[K_0 : D]} \\
&= [K' : K]\operatorname{vol}(K)
\end{aligned}
$$

を得る。

いま$X_{K'} = \{y_1, \dots, y_m\}$の代表元$g_1, \dots, g_m$（安定化群$\Gamma_j' := G(F) \cap g_j K' g_j^{-1}$）および$n := [K' : K] < \infty$の左剰余類分解$K' = \bigsqcup_{a=1}^n u_a K$（$u_a \in K'$）を固定し、各$1 \le j \le m$に対して左剰余類空間$G_f / K$の$n$点部分集合

$$
\mathcal{F}_j := \bigl\{g_j u_1 K,\ \dots,\ g_j u_n K\bigr\} \subset G_f / K
$$

を考える。$G_f = \bigsqcup_{j=1}^m G(F) g_j K'$かつ各$g_j K' = \bigsqcup_{a=1}^n g_j u_a K$ゆえ、任意の$z \in G_f / K$はある$j$と$\gamma \in G(F)$により$\gamma \cdot \mathcal{F}_j$に属する。

ここで$\gamma \in G(F)$と$a, b \in \{1, \dots, n\}$について$\gamma(g_j u_a K) = g_{j'} u_b K$が成り立つと、右から$K'$を掛けて$\gamma g_j K' = g_{j'} K'$を得るため、必ず$j = j'$かつ$\gamma \in \Gamma_j'$となる。とくに$\Gamma_j'$は$\mathcal{F}_j$を左から保ち、$\mathcal{F}_j$の$\Gamma_j'$-軌道分解$\mathcal{F}_j = \bigsqcup_{s=1}^{r_j} \mathcal{O}_{j, s}$がそのまま$y_j$の上にある$X_K$の繊維$\{x_{j, 1}, \dots, x_{j, r_j}\}$との$1$対$1$対応を与える。

各軌道$\mathcal{O}_{j, s}$の代表$g_{j, s} K = g_j u_{a_s} K$をとると、$G(F)$内の安定化群$\Gamma_{j, s} = G(F) \cap g_{j, s} K g_{j, s}^{-1}$はすべて$\Gamma_j'$に含まれるから、$\Gamma_{j, s} = \operatorname{Stab}_{\Gamma_j'}(g_{j, s} K)$に一致する。全射$\Gamma_j' \to \mathcal{O}_{j, s}$（$\gamma \mapsto \gamma(g_{j, s}K)$）の各ファイバーは左剰余類$\gamma\Gamma_{j, s}$となって同じ大きさ$\#\Gamma_{j, s}$をもつため、$\#\mathcal{O}_{j, s} = \#\Gamma_j' / \#\Gamma_{j, s}$が成り立つ。よって$j$ごとに和をとると

$$
\begin{aligned}
\sum_{s=1}^{r_j} \frac{1}{\#\Gamma_{j, s}}
&= \frac{1}{\#\Gamma_j'} \sum_{s=1}^{r_j} \#\mathcal{O}_{j, s} \\
&= \frac{\#\mathcal{F}_j}{\#\Gamma_j'} \\
&= \frac{[K' : K]}{\#\Gamma_j'}
\end{aligned}
$$

を得る（この繊維ごとの軌道分割の具体例を<!--ex:algebraic-automorphic-forms#exr-49-3|問題 {n}.3-->[問題 49.3](../exercises/ex49.md#exr-49-3)<!--/ex-->で手計算する）。一方、$f_1, f_2 \in M(K', W)$は右$K'$-不変かつ$u_{a_s} \in K'$ゆえ$f_\ell(g_{j, s}) = f_\ell(g_j u_{a_s}) = f_\ell(g_j)$（$\ell = 1, 2$）が成り立つ。したがって

$$
\begin{aligned}
\langle f_1, f_2 \rangle_K
&= \operatorname{vol}(K) \sum_{j=1}^m \sum_{s=1}^{r_j} \frac{1}{\#\Gamma_{j, s}}\,\bigl\langle f_1(g_{j, s}), f_2(g_{j, s}) \bigr\rangle_W \\
&= \operatorname{vol}(K) \sum_{j=1}^m \frac{[K' : K]}{\#\Gamma_j'}\,\bigl\langle f_1(g_j), f_2(g_j) \bigr\rangle_W \\
&= \operatorname{vol}(K') \sum_{j=1}^m \frac{1}{\#\Gamma_j'}\,\bigl\langle f_1(g_j), f_2(g_j) \bigr\rangle_W \\
&= \langle f_1, f_2 \rangle_{K'}
\end{aligned}
$$

が成立する。最後に$f_1, f_2 \in M^\infty(W)$がともに右不変となる任意の$2$つの共通レベル$K_a, K_b$をとると、$K_a \cap K_b$も共通のコンパクト開部分群ゆえ上の等式を$2$回適用して

$$
\langle f_1, f_2 \rangle_{K_a} = \langle f_1, f_2 \rangle_{K_a \cap K_b} = \langle f_1, f_2 \rangle_{K_b}
$$

となる。よって$M^\infty(W)$上の正定値エルミート内積が定まる。$\blacksquare$

ここで**ルーク・サーナウ**（Luke Sernau）らによる短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（「数体と類和」の箇所）との対応を整理しておこう。[`[Ser26]`](../references/bibliography.md#bib-ser26)では、左$G(F)$-等変な写像$f\colon G_f \to W$の空間`New.Space.forms`において、右固定部分群$H_f := \{h \in G_f : f(gh) = f(g)\ (\forall g \in G_f)\}$が$G_f$の開部分群となる条件として滑らかさを定めている。これは定義 49.2 (2)の「あるコンパクト開部分群$K \subset G_f$に対して右$K$-不変」と同値である。実際、右$K$-不変なら$K \subseteq H_f$より各$h \in H_f$は$H_f$内の開近傍$hK$をもつため$H_f$は開であり、逆に$H_f$が開部分群なら単位元$1 \in H_f$の基本開近傍としてある主合同部分群$K_0(M) \subseteq H_f$がとれ、$K_0(M)$はコンパクト開部分群ゆえ右$K_0(M)$-不変となる。

この空間上で[`[Ser26]`](../references/bibliography.md#bib-ser26)は、複素数体$\mathbb{C}$の環準同型$\sigma$に関して第$1$変数$\sigma$-半線形・第$2$変数線形な$G(F)$-不変形式に対するペアリング`New.smoothPairing`（展開補題`smoothPairing_apply`）を定義している。本節の式(49.1)は、$\sigma$を複素共役に選び不変形式を正定値エルミート内積$\langle \cdot, \cdot \rangle_W$とした場合にあたる。

さらに`New.classAut`が各類の安定化群そのものを与え、類集合と安定化群が有限となる有限型の設定において$K \subseteq K_0$かつ被積分関数が左$G(F)$-不変・右$K$-不変であるとき、宣言`New.classIntegral_eq_inv_smul_classSum`は

$$
\text{アデール積分} = [K_0 : K]^{-1} \times \bigl(\text{安定化群位数の逆数を重みにした類和 } \texttt{New.classSum}\bigr)
$$

が成り立つことを示しており、定理 49.3 (2)の体積因子$\operatorname{vol}(K) = [K_0 : K]^{-1}$の仕組みがここにそのまま対応している。

---

<a id="sec-49-5"></a>
## §49.5 二つの保型形式の関係

::: prereq
### 双対格子・格子テータ級数の正則性と反転公式・偶格子の周期性 | <!--ref:lattice-poisson-theta#def-45-2|第{n}章 定義 {n}.2-->[第45章 定義 45.2](./ch45-lattice-poisson-and-theta-series.md#def-45-2)<!--/ref-->・<!--ref:lattice-poisson-theta#prop-45-2|命題 {n}.2-->[命題 45.2](./ch45-lattice-poisson-and-theta-series.md#prop-45-2)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-45-3|定理 {n}.3-->[定理 45.3](./ch45-lattice-poisson-and-theta-series.md#thm-45-3)<!--/ref-->・<!--ref:lattice-poisson-theta#def-45-5|定義 {n}.5-->[定義 45.5](./ch45-lattice-poisson-and-theta-series.md#def-45-5)<!--/ref-->・<!--ref:lattice-poisson-theta#prop-45-3|命題 {n}.3-->[命題 45.3](./ch45-lattice-poisson-and-theta-series.md#prop-45-3)<!--/ref-->
実正定値対称形式$B$に関する$\mathbb{Z}$-双対格子$L^\vee$、格子テータ級数$\theta_L(\tau)$の正則性と反転公式、および偶格子の周期性$\theta_L(\tau + 1) = \theta_L(\tau)$。

### モジュラー形式の零点公式とピーターソン内積による係数抽出 | <!--ref:modular-forms-theta#thm-46-3|第{n}章 定理 {n}.3-->[第46章 定理 46.3](./ch46-lattice-theta-and-modular-forms.md#thm-46-3)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-47-4|第{n}章 定理 {n}.4-->[第47章 定理 47.4](./ch47-lattice-theta-and-poincare-series.md#thm-47-4)<!--/ref-->
$\mathrm{SL}_2(\mathbb{Z})$上の重さ$k$のモジュラー形式に対する零点の位数公式、およびピーターソン内積によるフーリエ係数抽出。

### 有理トレース形式の実正定値性 | <!--ref:hermitian-lattices#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-1)<!--/ref-->
有理トレース形式$B(x, y) = \operatorname{Tr}_{E/\mathbb{Q}}(h(x, y))$の$\mathbb{R}^R$への実延長の実正定値性と$\det G_B > 0$。

### 二重剰余類・代数的保型形式の直和分解と質量重み付き内積 | <!--ref:algebraic-automorphic-forms#thm-49-1|§{n}.2 定理 {n}.1-->[§49.2 定理 49.1](#thm-49-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-2|§{n}.3 定理 {n}.2-->[§49.3 定理 49.2](#thm-49-2)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-3|§{n}.4 定理 {n}.3-->[§49.4 定理 49.3](#thm-49-3)<!--/ref-->
$X_{K_0}$の$2$類$L_1, L_2$、直和分解$M(K, W) \cong \bigoplus_{i=1}^t W^{\Gamma_i}$（自明表現で$\mathbb{C}^{X_K}$）、および代表元に依らない質量重み付き内積。
:::

### 古典的モジュラー形式との構造比較と内積の役割

第VII部で出会った「二つの保型形式」——<!--ch:modular-forms-theta..lattice-theta-poincare-->[第46章](./ch46-lattice-theta-and-modular-forms.md)〜[第47章](./ch47-lattice-theta-and-poincare-series.md)<!--/ch-->の上半平面上の古典的モジュラー形式と、<!--ref:algebraic-automorphic-forms#sec-49-1|§{n}.1-->[§49.1](#sec-49-1)<!--/ref-->〜<!--ref:algebraic-automorphic-forms#sec-49-4|§{n}.4-->[§49.4](#sec-49-4)<!--/ref-->の総定値ユニタリ群上の代数的保型形式——の対比を次の表に整理しよう。

| 比較項目 | 古典的モジュラー形式（<!--ch:modular-forms-theta..lattice-theta-poincare-->[第46章](./ch46-lattice-theta-and-modular-forms.md)〜[第47章](./ch47-lattice-theta-and-poincare-series.md)<!--/ch-->） | 総定値代数的保型形式（本章） |
| :--- | :--- | :--- |
| 舞台と実素点の群 | $\mathrm{SL}_2(\mathbb{R})/\mathrm{SO}(2) \cong \mathbb{H}$上の複素正則関数 | 実素点でコンパクトな群と有限集合上の対称性 |
| 空間の記述 | 変換則・正則性・尖点有界性で縛られる関数空間 | $G(F)$-等変・右$K$-不変写像の空間（代表で$\bigoplus_{i=1}^t W^{\Gamma_i}$） |
| 有限次元性の根拠 | $\mathbb{H}$上の正則性・尖点有界性と零点公式 | 固定レベル$K$での$\#X_K < \infty$（定理 49.1 (4)と定理 49.2 (1)） |
| 安定化群の役割 | 楕円点$i, \rho$で零点位数に分数重み$\frac{1}{2}, \frac{1}{3}$が付く | 各代表$g_i$で固定空間$W^{\Gamma_i}$へ制限し重み$\frac{1}{\#\Gamma_i}$が付く |
| 内積（第$2$変数線形） | 尖点形式上のピーターソン内積（減衰条件が必要） | $W$に$G(F)$-不変正定値内積があるとき$M(K, W)$全体上の有限質量和(49.1) |

古典的モジュラー形式では、$\mathrm{SL}_2(\mathbb{R})/\mathrm{SO}(2) \cong \mathbb{H}$という連続領域の上で正則関数をとり、さらに無限遠での有界性を課してようやく有限次元になった。これに対し総定値代数的保型形式は、自明表現$W = \mathbb{C}$では代表元に依らず$\mathbb{C}^{X_K}$と自然に同一視される一方、一般の重みでは代表元ごとの固定空間の有限直和$\bigoplus_{i=1}^t W^{\Gamma_i}$をなす。微分方程式や減衰条件なしに固定レベルで有限次元となり、さらに重み空間$W$に$G(F)$-不変な正定値エルミート内積を仮定すれば$M(K, W)$全体の上に質量重み付き内積が入る。

この質量重み付き内積には<!--ref:lattice-theta-poincare#thm-47-4|第{n}章 定理 {n}.4-->[第47章 定理 47.4](./ch47-lattice-theta-and-poincare-series.md#thm-47-4)<!--/ref-->のピーターソン内積と同じ係数抽出の役割がある。<!--ref:algebraic-automorphic-forms#sec-49-2|§{n}.2-->[§49.2](#sec-49-2)<!--/ref-->の$2$類$L_1, L_2$（$X_{K_0} = \{x_1, x_2\}$、$\operatorname{vol}(K_0) = 1$、$\#\Gamma_1 = 16,\ \#\Gamma_2 = 8$）と自明表現の空間$M(K_0, \mathbb{C}) \cong \mathbb{C}^2$を考え、各格子で$h(x, x) = n$となる点の個数ベクトルを$r_n := \bigl(r_{L_1}(n), r_{L_2}(n)\bigr) \in M(K_0, \mathbb{C})$（$r_{L_i}(n) := \#\{x \in L_i : h(x, x) = n\}$）とおく。

後に定理 49.4 で定める質量重み付きテータ写像$\Theta(f)(\tau) := \sum_{i=1}^2 \frac{f(g^{(i)})}{\#\Gamma_i}\theta_{L_i}(\tau)$をとると、$\Theta(f)$の第$n$フーリエ係数は第$2$変数線形の質量重み付き内積によって

$$
c_n\bigl(\Theta(f)\bigr) = \langle r_n, f \rangle_{K_0} \qquad (n \in \mathbb{Z}_{\ge 0})
$$

と抽出される。とくに$n = 0$では$r_0 = (1, 1) = \mathbf{1}$（定数形式）であるため、定数項は$c_0\bigl(\Theta(f)\bigr) = \langle \mathbf{1}, f \rangle_{K_0}$に等しい。こうして章冒頭に掲げた$2$つ目の疑問——なぜ質量重み付き内積で定数形式と直交する組$(2, -1)$をとると定数項が消えるのか——に明快な答えが得られる。

### 同じ属の2類から上半平面の変換則をもつ関数へ

続いて章冒頭の$1$つ目の疑問、すなわちなぜ大域非同型な$2$つの格子$L_1, L_2$のテータ級数$\theta_{L_1}(\tau), \theta_{L_2}(\tau)$が上半平面$\mathbb{H}$上で**共通の反転則**$\tau \mapsto -\frac{1}{20\tau}$を満たすのかを、<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->のテータ反転公式から定数と符号を$1$つずつ確かめて証明しよう。

<!--ref:algebraic-automorphic-forms#sec-49-2|§{n}.2-->[§49.2](#sec-49-2)<!--/ref-->の$E = \mathbb{Q}(i)$上の$2$つのエルミート格子$L_1 = \mathbb{Z}[i]^2$（基底$(e_1, e_2)$、グラム行列$H_1 = \operatorname{diag}(1, 5)$、$\#\Gamma_1 = 16$）および$L_2 = C L_1$（基底$(f_1, f_2) = (Ce_1, Ce_2)$、グラム行列$H_2 = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$、$\#\Gamma_2 = 8$）を考える。

$V = \mathbb{Q}(i)^2$上の有理トレース形式$B(x, y) = \operatorname{Tr}_{E/\mathbb{Q}}(h(x, y)) = 2\operatorname{Re}(h(x, y))$を実空間$V_{\mathbb{R}} := \mathbb{C}^2 \cong \mathbb{R}^4$上へ実双線形に延長すると、<!--ref:hermitian-lattices#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-1)<!--/ref--> (1)より実正定値対称双線形形式$B_{\mathbb{R}}(x, y) := 2\operatorname{Re}(x^* H_1 y)$が得られる。対応する二次形式$Q(x) := \frac{1}{2}B_{\mathbb{R}}(x, x)$は$x \in V$上で$Q(x) = h(x, x)$に一致するから、格子点$x \in L_j$（$j = 1, 2$）では$Q(x) \in \mathbb{Z}_{\ge 0}$かつ$B_{\mathbb{R}}(x, x) \in 2\mathbb{Z}$が成り立ち、$(L_j, B_{\mathbb{R}})$はともに<!--ref:lattice-poisson-theta#def-45-5|第{n}章 定義 {n}.5-->[第45章 定義 45.5](./ch45-lattice-poisson-and-theta-series.md#def-45-5)<!--/ref-->の階数$4$の偶格子である。

各格子$L_j$の固定した$\mathbb{Z}[i]$-基底$(v_1, v_2)$（$L_1$では$(e_1, e_2)$で$H = H_1$、$L_2$では$(f_1, f_2)$で$H = H_2$）において、複素座標列ベクトル$w = (z_1, z_2)^t \in \mathbb{C}^2$に対する二次形式を

$$
Q_H(w) := Q(z_1 v_1 + z_2 v_2) = w^* H w
$$

と定める。実部・虚部の順に実基底$(v_1, v_2, iv_1, iv_2)$をとって座標を$w = a + ib,\ \tilde{w} = c + id$（$a, b, c, d \in \mathbb{R}^2$）と書くと、$H \in \{H_1, H_2\}$が実対称行列であるため$a^t H d$と$b^t H c$は実数となり、交差項$2\operatorname{Re}\bigl(i(a^t H d - b^t H c)\bigr) = 0$が消えて

$$
B_{\mathbb{R}}(z_1 v_1 + z_2 v_2,\ \tilde{z}_1 v_1 + \tilde{z}_2 v_2) = 2 a^t H c + 2 b^t H d
$$

となる。したがって実基底$(v_1, v_2, iv_1, iv_2)$に関する$B_{\mathbb{R}}$のグラム行列はブロック対角行列$2H \oplus 2H$（$4 \times 4$実対称行列）であり、$\det H = 5$より行列式は$(\det(2H))^2 = (4 \cdot 5)^2 = 400$、ゆえに階数$4$の格子$L_j$の余体積は$\operatorname{vol}(L_j) = \sqrt{400} = 20$（$j = 1, 2$）である。

さらに$B_{\mathbb{R}}$に関する$\mathbb{Z}$-双対格子$L_j^\vee$（<!--ref:lattice-poisson-theta#def-45-2|第{n}章 定義 {n}.2-->[第45章 定義 45.2](./ch45-lattice-poisson-and-theta-series.md#def-45-2)<!--/ref-->）は、上の実基底で$(2H \oplus 2H)^{-1}\mathbb{Z}^4$、すなわち固定した$\mathbb{Z}[i]$-基底$(v_1, v_2)$の複素座標では$(2H)^{-1}\mathbb{Z}[i]^2$に対応する。ここで交代行列$J := \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$をとると、任意の$2$次対称行列$H = \begin{pmatrix} \alpha & \beta \\ \beta & \gamma \end{pmatrix}$（$\det H = \alpha\gamma - \beta^2 = 5$）に対して

$$
\begin{aligned}
J^t H J
&= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \begin{pmatrix} \alpha & \beta \\ \beta & \gamma \end{pmatrix} \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \\
&= \begin{pmatrix} \gamma & -\beta \\ -\beta & \alpha \end{pmatrix} \\
&= 5 H^{-1}
\end{aligned}
$$

が成り立つ。$H^{-1} = \frac{1}{5}J^t H J$を任意の$w \in \mathbb{Z}[i]^2$に対する$Q_H\bigl((2H)^{-1}w\bigr)$へ代入すると、$J^* = J^t$かつ$H^* = H$より

$$
\begin{aligned}
Q_H\bigl((2H)^{-1}w\bigr)
&= \frac{1}{4} w^* H^{-1} H H^{-1} w \\
&= \frac{1}{4} w^* H^{-1} w \\
&= \frac{1}{20} w^* J^t H J w \\
&= \frac{1}{20} Q_H(Jw)
\end{aligned}
$$

が得られる。$J \in \mathrm{SL}_2(\mathbb{Z})$は$\mathbb{Z}[i]^2$上の全単射であるから、双対格子のテータ級数$\theta_{L_j^\vee}(\tau) = \sum_{y \in L_j^\vee} e\bigl(Q(y)\tau\bigr)$（$\tau \in \mathbb{H},\ e(z) = e^{2\pi i z}$）は

$$
\begin{aligned}
\theta_{L_j^\vee}(\tau)
&= \sum_{w \in \mathbb{Z}[i]^2} e\!\left(\frac{Q_H(Jw)}{20}\tau\right) \\
&= \theta_{L_j}\!\left(\frac{\tau}{20}\right)
\end{aligned}
$$

を満たす。ここで階数$r = 4$・体積$20$に対する<!--ref:lattice-poisson-theta#thm-45-3|第{n}章 定理 {n}.3-->[第45章 定理 45.3](./ch45-lattice-poisson-and-theta-series.md#thm-45-3)<!--/ref-->（格子テータ反転公式）を適用すると、$\bigl(\frac{\tau}{i}\bigr)^{4/2} = -\tau^2$ゆえすべての$\tau \in \mathbb{H}$で

$$
\begin{aligned}
\theta_{L_j}\!\left(-\frac{1}{\tau}\right)
&= \frac{1}{20}\left(\frac{\tau}{i}\right)^2 \theta_{L_j^\vee}(\tau) \\
&= -\frac{\tau^2}{20}\,\theta_{L_j}\!\left(\frac{\tau}{20}\right)
\end{aligned}
$$

となる。$\tau$を$20\tau \in \mathbb{H}$に置き換えれば、係数$20$と符号のマイナスが現れて

$$
\theta_{L_j}\!\left(-\frac{1}{20\tau}\right)
= -20\tau^2\,\theta_{L_j}(\tau) \qquad (\tau \in \mathbb{H},\ j = 1, 2)
\tag{49.2}
$$

が成り立つ。また$(L_j, B_{\mathbb{R}})$が偶格子であるため<!--ref:lattice-poisson-theta#prop-45-3|第{n}章 命題 {n}.3-->[第45章 命題 45.3](./ch45-lattice-poisson-and-theta-series.md#prop-45-3)<!--/ref--> (2)より周期性$\theta_{L_j}(\tau + 1) = \theta_{L_j}(\tau)$も従う。

この準備のもとで、$M(K_0, \mathbb{C}) \cong \mathbb{C}^2$（$f \leftrightarrow (f_1, f_2) := (f(g^{(1)}), f(g^{(2)}))$、内積$\langle f, \tilde{f} \rangle_{K_0} = \frac{1}{16}\overline{f_1}\tilde{f}_1 + \frac{1}{8}\overline{f_2}\tilde{f}_2$）から$\mathbb{H}$上の正則関数空間$\mathcal{O}(\mathbb{H})$への質量重み付きテータ写像を定式化しよう。フーリエ展開の変数には$u := e(\tau) = e^{2\pi i\tau}$を用いる（$\tau \in \mathbb{H}$では$0 < \lvert u\rvert = e^{-2\pi\operatorname{Im}(\tau)} < 1$）。

<a id="thm-49-4"></a>
> **定理 49.4（質量重み付き格子テータ写像の変換則・直交成分と単射性）**
> 上記の$2$類$L_1, L_2$および$M(K_0, \mathbb{C}) \cong \mathbb{C}^2$に対し、線形写像$\Theta\colon M(K_0, \mathbb{C}) \to \mathcal{O}(\mathbb{H})$を
>
> $$
> \begin{aligned}
> \Theta(f)(\tau)
> &:= \sum_{i=1}^2 \frac{f(g^{(i)})}{\#\Gamma_i}\,\theta_{L_i}(\tau) \\
> &= \frac{f_1}{16}\,\theta_{L_1}(\tau) + \frac{f_2}{8}\,\theta_{L_2}(\tau)
> \qquad (\tau \in \mathbb{H})
> \end{aligned}
> \tag{49.3}
> $$
>
> と定め、$u := e(\tau)$とおく。このとき次が成り立つ。
>
> 1. **周期性とレベル$20$の反転変換則**：任意の$f \in M(K_0, \mathbb{C})$に対し、$\Theta(f)$は代表元の選び方に依らず$\mathbb{H}$上正則であり、すべての$\tau \in \mathbb{H}$で
>
>    $$
>    \begin{aligned}
>    \Theta(f)(\tau + 1) &= \Theta(f)(\tau), \\
>    \Theta(f)\!\left(-\frac{1}{20\tau}\right) &= -20\tau^2\,\Theta(f)(\tau)
>    \end{aligned}
>    $$
>
>    を満たす。
> 2. **初期フーリエ係数と定数に直交する形式の像**：$\theta_{L_1}(\tau)$と$\theta_{L_2}(\tau)$の$u$展開の最初の$3$項（$n = 0, 1, 2$）は
>
>    $$
>    \begin{aligned}
>    \theta_{L_1}(\tau) &= 1 + 4u + 4u^2 + \sum_{n=3}^\infty r_{L_1}(n)u^n, \\
>    \theta_{L_2}(\tau) &= 1 + 4u^2 + \sum_{n=3}^\infty r_{L_2}(n)u^n
>    \end{aligned}
>    $$
>
>    （$r_{L_j}(n) := \#\{x \in L_j : h(x, x) = n\}$）である。また定数形式$\mathbf{1} = (1, 1)$に質量重み付き内積$\langle \cdot, \cdot \rangle_{K_0}$で直交する空間$(\mathbb{C}\mathbf{1})^\perp$は$f_0 := (2, -1)$で張られ、その像
>
>    $$
>    \begin{aligned}
>    \Theta(f_0)(\tau)
>    &= \frac{\theta_{L_1}(\tau) - \theta_{L_2}(\tau)}{8} \\
>    &= \frac{1}{2}u + \sum_{n=3}^\infty \frac{r_{L_1}(n) - r_{L_2}(n)}{8}u^n
>    \end{aligned}
>    $$
>
>    は$u \to 0$の定数項が$0$、$u^1$の係数が$\frac{1}{2}$、$u^2$の係数が$0$である。
> 3. **最初の$2$係数による単射性**：線形写像$\Theta\colon M(K_0, \mathbb{C}) \to \mathcal{O}(\mathbb{H})$は単射であり、任意の$f \in M(K_0, \mathbb{C})$はその像$\Theta(f)(\tau) = \sum_{n=0}^\infty c_n\bigl(\Theta(f)\bigr)u^n$の最初の$2$係数$c_0, c_1$から$(f_1, f_2) = (4c_1,\ 8c_0 - 2c_1)$と一意に復元される。

**証明.** **(1)** 同じ二重剰余類の別の代表元$g_i' = \gamma_i g^{(i)} k_i$（$\gamma_i \in G(\mathbb{Q}),\ k_i \in K_0$）をとっても、対応する格子$L_{g_i'} = \gamma_i(L_i)$は$L_i$と大域等長である。等長同型$\gamma_i$は$Q(x) = h(x, x)$の値の分布を保つため$\theta_{\gamma_i(L_i)}(\tau) = \theta_{L_i}(\tau)$が変わらない。さらに安定化群位数$\#\Gamma_i$は定理 49.1 (2)より不変であり、自明表現$W = \mathbb{C}$ゆえ値$f(g^{(i)})$も定理 49.2 (3)より変わらない。

<!--ref:lattice-poisson-theta#prop-45-2|第{n}章 命題 {n}.2-->[第45章 命題 45.2](./ch45-lattice-poisson-and-theta-series.md#prop-45-2)<!--/ref--> (1)より各$\theta_{L_i}$は$\mathbb{H}$上正則であり、$(L_i, B_{\mathbb{R}})$が偶格子であることと<!--ref:lattice-poisson-theta#prop-45-3|第{n}章 命題 {n}.3-->[第45章 命題 45.3](./ch45-lattice-poisson-and-theta-series.md#prop-45-3)<!--/ref--> (2)から$\theta_{L_i}(\tau + 1) = \theta_{L_i}(\tau)$が成り立つ。これに式(49.2)を合わせて線形結合(49.3)に代入すれば所望の$2$つの変換則を得る。

**(2)** 各$n \in \{0, 1, 2\}$に対して$r_{L_1}(n)$と$r_{L_2}(n)$を固定基底の座標$(z_1, z_2) \in \mathbb{Z}[i]^2$で数えよう。

- **$L_1$の計数**：$Q_{H_1}(z_1, z_2) = \lvert z_1\rvert^2 + 5\lvert z_2\rvert^2$である。$n \le 2$では$z_2 \ne 0$なら$5\lvert z_2\rvert^2 \ge 5$となるため$z_2 = 0$に限られ、$\lvert z_1\rvert^2 = n$を数えればよい。$n = 0$では$(0, 0)$の$1$個、$n = 1$では$(\pm 1, 0), (\pm i, 0)$の$4$個、$n = 2$では$(\pm 1 \pm i, 0)$の$4$個であり、$r_{L_1}(0) = 1,\ r_{L_1}(1) = 4,\ r_{L_1}(2) = 4$を得る。
- **$L_2$の計数**：基底$(f_1, f_2)$の座標$(z_1, z_2) \in \mathbb{Z}[i]^2$に対し$Q_{H_2}(z_1, z_2) = 2\bigl\lvert z_1 + \frac{z_2}{2}\bigr\rvert^2 + \frac{5}{2}\lvert z_2\rvert^2$である。$n \le 2$では$z_2 \ne 0$なら$\frac{5}{2}\lvert z_2\rvert^2 \ge \frac{5}{2} > 2$となるため再び$z_2 = 0$に限られ、$2\lvert z_1\rvert^2 = n$を数える。$n = 0$では$z_1 = 0$の$1$個、$n = 1$では整数解がなく$0$個、$n = 2$では$(\pm 1, 0), (\pm i, 0)$の$4$個となり、$r_{L_2}(0) = 1,\ r_{L_2}(1) = 0,\ r_{L_2}(2) = 4$を得る。

次に$f = (f_1, f_2) \in M(K_0, \mathbb{C})$が$\mathbf{1} = (1, 1)$と直交する条件は

$$
\langle \mathbf{1}, f \rangle_{K_0} = \frac{1}{16}f_1 + \frac{1}{8}f_2 = 0 \iff f_1 = -2f_2
$$

ゆえ、$(\mathbb{C}\mathbf{1})^\perp = \mathbb{C} f_0$（$f_0 := (2, -1)$）である。式(49.3)に代入すると$\Theta(f_0)(\tau) = \frac{1}{8}\bigl(\theta_{L_1}(\tau) - \theta_{L_2}(\tau)\bigr)$となり、$n = 0, 1, 2$の係数を引いて$8$で割れば、$u^0$の係数が$0$、$u^1$の係数が$\frac{4 - 0}{8} = \frac{1}{2}$、$u^2$の係数が$\frac{4 - 4}{8} = 0$を得る。

**(3)** 式(49.3)へ(2)の展開を代入すると、$c_0\bigl(\Theta(f)\bigr) = \frac{1}{16}f_1 + \frac{1}{8}f_2$、$c_1\bigl(\Theta(f)\bigr) = \frac{1}{4}f_1$となる。係数行列$\begin{pmatrix} 1/16 & 1/8 \\ 1/4 & 0 \end{pmatrix}$の行列式は$-\frac{1}{32} \ne 0$ゆえ可逆であり、$f_1 = 4c_1$、$f_2 = 8c_0 - \frac{1}{2}f_1 = 8c_0 - 2c_1$が一意に定まる（とくに$\Theta(f) = 0 \implies c_0 = c_1 = 0 \implies f = 0$）。$\blacksquare$

### $\mathrm{SL}_2(\mathbb{Z})$の零点公式との違いと射程の限定

定理 49.4 で構成した$\Theta(f_0)(\tau) = \frac{1}{2}u + \cdots$は、式(49.2)および定理 49.4 (1)の通り$\tau \mapsto -\frac{1}{20\tau}$のもとで$-20\tau^2$という因子を出し、しかも恒等的に$0$ではない。ここで<!--ref:modular-forms-theta#thm-46-3|第{n}章 定理 {n}.3-->[第46章 定理 46.3](./ch46-lattice-theta-and-modular-forms.md#thm-46-3)<!--/ref-->を振り返ろう。

もし仮に恒等的に零でない関数$F$が全モジュラー群$\mathrm{SL}_2(\mathbb{Z})$上の重さ$k = 2$のモジュラー形式であったなら、変換$\tau \mapsto -\frac{1}{\tau}$の固定点$\tau = i$で$F(i) = i^2 F(i) = -F(i)$から必ず$F(i) = 0$、すなわち$\operatorname{ord}_i(F) \ge 1$が強制される。すると零点の位数公式の左辺は他の点の非負の位数を加えて少なくとも$\frac{1}{2}\operatorname{ord}_i(F) \ge \frac{1}{2}$となるが、右辺は$\frac{2}{12} = \frac{1}{6}$であり矛盾するため、$M_2(\mathrm{SL}_2(\mathbb{Z})) = \{0\}$に限られる。

それにもかかわらず$\Theta(f_0)$が非零として生き残れたのは、$(L_j, B_{\mathbb{R}})$が余体積$20$をもつだけでなく、双対格子$L_j^\vee$の二次形式が$J$による相似によって元の格子$L_j$の$\frac{1}{20}$倍になり（$\theta_{L_j^\vee}(\tau) = \theta_{L_j}(\tau/20)$）、反転則が$\tau \mapsto -\frac{1}{\tau}$から$\tau \mapsto -\frac{1}{20\tau}$へと変わったからである（その固定点$\tau = \frac{i}{\sqrt{20}}$での変換因子は$-20\bigl(\frac{i}{\sqrt{20}}\bigr)^2 = +1$であり、零点が強制されない）。さらに定理 49.4 (1)の周期$1$と反転$\tau \mapsto -\frac{1}{20\tau}$を組み合わせると、追加の$1$元$\begin{pmatrix} 1 & 0 \\ 20 & 1 \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対する重さ$2$の変換則も従う（<!--ex:algebraic-automorphic-forms#exr-49-4|問題 {n}.4-->[問題 49.4](../exercises/ex49.md#exr-49-4)<!--/ex--> (1)で証明する）。

同時に、ここで証明した射程を正確に区切っておこう。無限遠点$u \to 0$で定数項が消えるのは$\mathbf{1}$と直交する$f = f_0$の定数倍であり、$\Theta$の像全体ではない。また定理 49.4 と<!--ex:algebraic-automorphic-forms#exr-49-4|問題 {n}.4-->[問題 49.4](../exercises/ex49.md#exr-49-4)<!--/ex--> (1)で確認するのは周期$\tau \mapsto \tau + 1$、反転$\tau \mapsto -\frac{1}{20\tau}$、および$\begin{pmatrix} 1 & 0 \\ 20 & 1 \end{pmatrix}$の変換則と無限遠点$\infty$での定数項消滅までであり、レベル$20$の合同部分群全体の変換則や、残りの尖点での振る舞いまでは扱わない<!--mn:mn-49-4-->。

::: margin mn-49-4 | 合同部分群$\Gamma_0(20)$の尖点 | 残りの尖点での振る舞いまでは扱わない
合同部分群$\Gamma_0(20) := \bigl\{\begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z}) : c \equiv 0 \pmod{20}\bigr\}$の元$\gamma$は、$c = 0$のとき$\gamma(\infty) = \infty$へ、$c \ne 0$のとき$\gamma(\infty) = a/c$へ移ります。$\gamma(\infty) = 0$となるには$c \ne 0$かつ$a = 0$が必要ですが、$20 \mid c$のもとで$\det\gamma = -bc$が$20$の倍数となり$\det\gamma = 1$に反するため、$\infty$を$0$へ送る元は$\Gamma_0(20)$に存在しません。$\Gamma_0(20)$には$\infty$や$0$以外にも$\frac{1}{2}$などの別軌道の尖点があり、ここでの手計算だけでは他の尖点すべてまでは尽くしません。
:::

::: tip ここを覚えておこう（後の章への伏線）：有限集合上の保型形式から第VIII部の連鎖テータリフトへ
本節の$\Theta\colon M(K_0, \mathbb{C}) \to \mathcal{O}(\mathbb{H})$は、同じ属上の代数的保型形式を格子テータ級数と重ねて上半平面の反転対称性をもつ正則関数へ移す$1$変数の原型です。第VIII部では<!--ch:cm-theta-behrend-->[第50章](../outline.md#ch-cm-theta-behrend)<!--/ch-->でCMテータ関数の原点高階微分による不活性素数での可除性を確立したのち、<!--ch:seesaw-theta-chains..arithmetic-lower-bound-->[第52章](../outline.md#ch-seesaw-theta-chains)〜[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->で$2$変数テータ核を用いてユニタリ群どうしの間で保型形式を移す連鎖テータリフトを組みます。そのとき総定値側の空間を支えるのが、本章で確立した固定空間への直和分解（定理 49.2）と質量重み付き内積のレベル精密化不変性（定理 49.3）です。
:::

---

<a id="sec-49-6"></a>
## §49.6 演習問題

---

<a id="col-49-01"></a>
::: info 章末余白コラム：代数的保型形式の発展
**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）の『整数論研究』（[`[Gau1801]`](../references/bibliography.md#bib-gau1801)）が二元二次形式の類と属の階層を見いだし、**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）の1935年論文（[`[Sie1935]`](../references/bibliography.md#bib-sie1935)）が、同じ属に属する格子類を自己同型群の位数の逆数$\frac{1}{\#\operatorname{Aut}(L)}$で重み付けした平均と局所密度の公式を確立した。

この重み付きの属の視点を、実素点群がコンパクトとなる簡約代数群（正定値直交群や総定値ユニタリ群などの総定値群）上の保型形式として体系化したのがグロスの1999年論文[`[Gro99]`](../references/bibliography.md#bib-gro99)である。グロスは$\mathbb{H}$上の微分方程式を介さず、二重剰余類と重み表現の固定空間による直和$M(K, W) \cong \bigoplus_{i=1}^t W^{\Gamma_i}$の上に保型形式・ヘッケ作用素・質量内積を純粋に代数的に定式化した。

続いてグリーンバーグとヴォイトの論文[`[GV]`](../references/bibliography.md#bib-gv)がこの有限次元直和と軌道分解を用いる計算手法を整備した。**レヴェント・アルポゲ**（Levent Alpöge）らの2026年の形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)を再構成したサーナウらの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）でも、総定値ユニタリ群上の有限類和空間がテータリフト鎖の舞台として実装されている。

### 格子の殻の差と楕円曲線の点数

本編<!--ref:algebraic-automorphic-forms#thm-49-4|§{n}.5 定理 {n}.4-->[§49.5 定理 49.4](#thm-49-4)<!--/ref-->で得た直交成分$\Theta(f_0)(\tau) = \frac{1}{8}\bigl(\theta_{L_1}(\tau) - \theta_{L_2}(\tau)\bigr) = \frac{1}{2}u + \cdots$を、先頭係数が$1$になるよう$2$倍した級数

$$
F(\tau) := 2\,\Theta(f_0)(\tau) = \frac{\theta_{L_1}(\tau) - \theta_{L_2}(\tau)}{4} = \sum_{n=1}^\infty a_n u^n
$$

を考えよう。各テータ級数が$\mathbb{H}$上絶対収束する（<!--ref:lattice-poisson-theta#prop-45-2|第{n}章 命題 {n}.2-->[第45章 命題 45.2](./ch45-lattice-poisson-and-theta-series.md#prop-45-2)<!--/ref--> (1)）ため実部と虚部に分離でき、$\theta_{L_1}(\tau) = A_1(u)^2$および$\theta_{L_2}(\tau) = A_2(u)^2$（$A_1, A_2$はそれぞれ$2$変数二次形式$a^2 + 5b^2$と$2a^2 + 2ab + 3b^2$のテータ級数）となる。$0 \le n \le 5$の係数は<!--ex:algebraic-automorphic-forms#exr-49-4|問題 {n}.4-->[問題 49.4](../exercises/ex49.md#exr-49-4)<!--/ex--> (2)で計算した通り$F(\tau) = u - 2u^3 - u^5 + O(u^6)$（とくに$a_3 = -2$）である。

ここで$n = 6, 7$の新しい係数だけを確かめ足してみよう。$a^2 + 5b^2 = 6, 7$の整数解を調べると、$n = 6$は$(\pm 1, \pm 1)$の$4$個、$n = 7$は解がない。一方、$2a^2 + 2ab + 3b^2 = 2\bigl(a + \frac{b}{2}\bigr)^2 + \frac{5}{2}b^2 \in \{6, 7\}$では$\lvert b\rvert \le 1$に限られ、$n = 6$に解はなく、$n = 7$には$(1, 1), (-2, 1), (-1, -1), (2, -1)$の$4$個があるため、

$$
\begin{aligned}
A_1(u) &= 1 + 2u + 2u^4 + 2u^5 + 4u^6 + O(u^8), \\
A_2(u) &= 1 + 2u^2 + 4u^3 + 4u^7 + O(u^8)
\end{aligned}
$$

を得る。

それぞれを$2$乗して$u^7$の係数を拾うと、$A_1(u)^2$では$2 \cdot 2 \cdot 4 = 16$、$A_2(u)^2$では$2 \cdot 1 \cdot 4 = 8$となる。したがって$u^7$の係数は

$$
a_7 = \frac{16 - 8}{4} = +2
$$

と求まる。

次に、同じ$2$つの素数$p = 3, 7$上で楕円曲線$\mathcal{E}\colon y^2 = x^3 + x^2 - x = x(x^2 + x - 1)$の$\mathbb{F}_p$-有理点の総数$N_1$（無限遠の$1$点を含む）を数えてみる。$x^2 + x - 1$の判別式は$5$ゆえ$p = 3, 7$では右辺が無平方であり、$x \in \mathbb{F}_p$をすべて代入すると、どちらの素数でも$x = 0$が$y = 0$の$1$個、$x = \pm 1$が$y^2 = 1$のそれぞれ$2$個を与える。$p = 7$の残る$x = 2, 3, 4, 5$では右辺が順に$3, 5, 6, 5 \pmod 7$となって$\mathbb{F}_7$の平方元$\{0, 1, 2, 4\}$に入らないため、$p = 3, 7$ともに総数$N_1 = 6$を得る。

<!--ref:congruence-zeta#sec-31-2|第{n}章 §{n}.2-->[第31章 §31.2](./ch31-congruence-zeta-and-weil-rh.md#sec-31-2)<!--/ref-->で扱った種数$1$の曲線における合同ゼータ分子$P(u) = 1 + c_1 u + p u^2$の一般関係式$-c_1 = (p + 1) - N_1$をこの$\mathcal{E}$に当てはめると、$p = 3$で$4 - 6 = -2 = a_3$、$p = 7$で$8 - 6 = +2 = a_7$となり、上の格子の殻の差と一致する（曲線$\mathcal{E}$と級数$F(\tau)$の少数の係数はLMFDBの楕円曲線`20.a3`および重さ$2$・レベル$20$の新形式`20.2.a.a`[`[LMFDB20]`](../references/bibliography.md#bib-lmfdb20)でも照合できる）。

もっとも、$p = 3, 7$での手計算やデータベース上の限られた係数の照合は、$p \nmid 20$を満たすすべての良い素数$p$での一致や保型性を証明したものではない（$p = 2, 5$は悪い素数である）。一般の素数で両者を結ぶには合同部分群上の保型性とヘッケ固有値の比較を要するが、同じ属に属する格子の重み付き差からテータ級数を介して別の空間へ算術情報を渡す発想そのものは、第VIII部のCMテータ関数の原点微分とテータリフト鎖へとつながっていく。
:::
