# 第<!--chnum:hermitian-lattices-->45<!--/chnum-->章 エルミート格子と総定値ユニタリ群——有限次元に縮退する保型形式の舞台

<!--ch:dedekind-hecke-->[第44章](../outline.md#ch-dedekind-hecke)<!--/ch-->の<!--ref:dedekind-hecke#lem-44-1|補題 {n}.1-->[補題 44.1](../outline.md#ch-dedekind-hecke)<!--/ref-->では、ガウス整数環$\mathbb{Z}[i]$の単元群$\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}$が位数$4$であることを使い、$a^2 + b^2 = n$の整数解の個数を一律に$4$で割るだけでノルム$n$の単項イデアルの個数に換算できた。

さらにこの$1$次元の問いを$2$次元以上のエルミート格子へ広げ、すべての素数冪$p^m$を法として区別がつかない格子たちを集めると何が起きるだろうか。局所条件を揃えた格子の仲間（**属**）の中には大域的なユニタリ変換で移り合わない複数の格子類$L_1, \dots, L_m$が分裂して現れることがあり、しかも自己同型群$\operatorname{Aut}(L_i)$の位数も類ごとに食い違うため、一律の割り算や単純平均ではなく逆数重み$1/\#\operatorname{Aut}(L_i)$を掛けた計数が必要になる（後の$4$軌道の有限標本では全$1$関数の重み付き自己内積が$\frac{4}{3}$になる）。

通常の保型形式は上半平面などの非コンパクト空間上の無限次元関数空間で定義され、解析的なスペクトル理論を要する。しかしすべての実素点で正定値なCM体上のエルミート空間とユニタリ群を選び、**レベルと重みを両方固定する**と、対象となる保型形式の空間は有限個の同型類$X_K$上の有限次元内積空間へ縮退する。この縮退の仕組みと、第VII部（<!--ch:theta-lifts..arithmetic-lower-bound-->[第49章](../outline.md#ch-theta-lifts)〜[第51章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->）で連鎖テータリフトの行列・内積計算を学部線形代数として実行できる根拠を、本章で基礎から確立する。

したがって冒頭の問いへの答えは「属は複数の類へ割れ得るが、レベルと重みを固定すれば保型形式は重み$1/\#\operatorname{Aut}(L_i)$付き有限次元線形代数に縮退する」である。まず<!--ref:hermitian-lattices#sec-45-1|§{n}.1-->[§45.1](#sec-45-1)<!--/ref-->でCM体上の総正定値エルミート空間と$2$種類の双対格子を定義し、続く節で類数有限性と有限次元空間$\bigoplus_i W^{\Gamma_i}$を証明する。

---

<a id="sec-45-1"></a>
## §45.1 CM体上の総正定値エルミート空間と双対格子

::: prereq
### 代数学の基本定理と可換環・単元 | <!--ref:argument-products#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-argument-principle-and-rouche.md#thm-9-2)<!--/ref-->・<!--ref:polynomial-rings#def-26-1|第{n}章 §{n}.1 定義 {n}.1-->[第26章 §26.1 定義 26.1](./ch26-ideals-and-polynomial-rings.md#def-26-1)<!--/ref-->
$n$次複素多項式が重複度込みでちょうど$n$個の複素根をもつこと、および可換環・整域・体・単元群の基礎定義。

### 代数体のトレースと整基底 | <!--ref:number-fields#def-42-2|第{n}章 定義 {n}.2-->[第42章 定義 42.2](../outline.md#ch-number-fields)<!--/ref-->・<!--ref:number-fields#prop-42-1|命題 {n}.1-->[命題 42.1](../outline.md#ch-number-fields)<!--/ref-->
乗法行列の跡としての$\operatorname{Tr}_{K/\mathbb{Q}}$、$\mathbb{Z}$-整基底の存在、およびトレース対行列$(\operatorname{Tr}_{K/\mathbb{Q}}(\omega_s\omega_t))$の行列式が判別式$d_K \ne 0$に一致すること。

### CM体と内在的複素共役 | <!--ref:cm-fields-inert-primes#def-43-3|第{n}章 定義 {n}.3-->[第43章 定義 43.3](../outline.md#ch-cm-fields-inert-primes)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](../outline.md#ch-cm-fields-inert-primes)<!--/ref-->
総実部分体$F$上の総虚$2$次拡大としてのCM体$E$の定義、およびすべての複素埋め込み$\sigma\colon E \hookrightarrow \mathbb{C}$と可換な内在的複素共役$\tau_E$。

### 2次体の整数環とガウス整数 | <!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](../outline.md#ch-number-fields)<!--/ref-->・<!--ref:dedekind-hecke#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](../outline.md#ch-dedekind-hecke)<!--/ref-->
$\mathbb{Q}(i)$の整数環$\mathbb{Z}[i]$が単項イデアル整域であること、および単元群$\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}$。
:::

<!--ch:number-fields-->[第42章](../outline.md#ch-number-fields)<!--/ch-->の<!--ref:number-fields#def-42-2|定義 {n}.2-->[定義 42.2](../outline.md#ch-number-fields)<!--/ref-->では、代数体$K$の元$\alpha$のトレース$\operatorname{Tr}_{K/\mathbb{Q}}(\alpha)$を正則表現（乗法写像$x \mapsto \alpha x$）の行列の跡として定めた。CM体上のエルミート形式から$\mathbb{Q}$上の正定値対称形式を取り出すには、このトレースが複素埋め込みの和に一致することを確認しておく必要がある。なぜなら総正定値性の定義は埋め込み先での正値性で与えられるため、乗法行列の跡と各埋め込みでの値が結びついて初めて正定値性が保証されるからである。

<a id="lem-45-1"></a>
> **補題 45.1（トレースの埋め込み和表示と総正元のトレース正値性）**
> 1. **複素埋め込みの個数とトレース和**
>    拡大次数$d = [K : \mathbb{Q}] \in \mathbb{N}$の代数体$K$に対し、$\mathbb{Q}$-線形な環準同型（複素埋め込み）$\sigma\colon K \hookrightarrow \mathbb{C}$はちょうど$d$個存在する。さらに任意の$\alpha \in K$に対して
>
>    $$
>    \operatorname{Tr}_{K/\mathbb{Q}}(\alpha) = \sum_{\sigma\colon K \hookrightarrow \mathbb{C}} \sigma(\alpha)
>    $$
>
>    が成り立つ。
> 2. **CM体における共役不変性と正値性**
>    $E$を最大総実部分体$F$および内在的複素共役$\tau_E(\alpha) = \overline{\alpha}$をもつCM体（<!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](../outline.md#ch-cm-fields-inert-primes)<!--/ref-->）とする。このとき任意の$\alpha \in E$について$\operatorname{Tr}_{E/\mathbb{Q}}(\overline{\alpha}) = \operatorname{Tr}_{E/\mathbb{Q}}(\alpha)$が成り立つ。さらに$x \in F$がすべての実埋め込み$\iota\colon F \hookrightarrow \mathbb{R}$に対して$\iota(x) > 0$を満たす（**総正** totally positive という）ならば、$\operatorname{Tr}_{E/\mathbb{Q}}(x) > 0$である。

**証明.** **(1)** まず複素埋め込みがちょうど$d$個あることを示す。$K$の$\mathbb{Q}$-基底から生成元を$1$つずつ付け加えると、体の拡大の列$\mathbb{Q} = K_0 \subsetneq K_1 \subsetneq \cdots \subsetneq K_t = K$（$K_j = K_{j-1}(\theta_j)$）が得られる。各段階$j$で$\theta_j$の$K_{j-1}$上の最小多項式を$g_j(X) \in K_{j-1}[X]$（モニック既約、次数$d_j = [K_j : K_{j-1}] \ge 1$）とおく。

$g_j$は$\operatorname{char}(K_{j-1}) = 0$上の既約多項式なので形式微分$g_j'(X)$は恒等零でなく、$g_j$の既約性と$\deg g_j' < \deg g_j$から$\gcd(g_j, g_j') = 1$である。よって各埋め込み$\tau\colon K_{j-1} \hookrightarrow \mathbb{C}$に対し、像多項式$(\tau g_j)(X) \in \mathbb{C}[X]$も$\gcd(\tau g_j, (\tau g_j)') = 1$を満たし、<!--ref:argument-products#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-argument-principle-and-rouche.md#thm-9-2)<!--/ref-->（代数学の基本定理）より相異なる$d_j$個の複素根$\beta_1, \dots, \beta_{d_j} \in \mathbb{C}$をもつ。$\theta_j \mapsto \beta_l$は$K_{j-1}[X]/(g_j) \cong K_j$から$\mathbb{C}$への延長埋め込みをちょうど$d_j$通り与え、段階ごとの積から埋め込み総数は$\prod_{j=1}^t d_j = [K : \mathbb{Q}] = d$となる。

次に$\alpha \in K$に対し、中間体$F_0 := \mathbb{Q}(\alpha) \subseteq K$、$d_0 := [F_0 : \mathbb{Q}]$、$m_0 := [K : F_0]$（$d = d_0 m_0$）をおく。$\alpha$の$\mathbb{Q}$上の最小多項式を$g(X) = X^{d_0} + c_{d_0 - 1} X^{d_0 - 1} + \cdots + c_0 \in \mathbb{Q}[X]$とすると、$F_0$の$\mathbb{Q}$-基底$\{1, \alpha, \dots, \alpha^{d_0 - 1}\}$上での$\alpha$倍の表現行列は同伴行列

$$
C_g = \begin{pmatrix}
0 & 0 & \cdots & 0 & -c_0 \\
1 & 0 & \cdots & 0 & -c_1 \\
0 & 1 & \cdots & 0 & -c_2 \\
\vdots & \vdots & \ddots & \vdots & \vdots \\
0 & 0 & \cdots & 1 & -c_{d_0 - 1}
\end{pmatrix}
$$

となり、その対角和は$-c_{d_0 - 1}$である。$K/F_0$の基底$\beta_1, \dots, \beta_{m_0}$を用いれば$\{\alpha^a \beta_b : 0 \le a < d_0,\ 1 \le b \le m_0\}$が$K/\mathbb{Q}$の基底になり、$\alpha$倍の乗法行列は$C_g$が$m_0$個並ぶブロック対角行列となるから$\operatorname{Tr}_{K/\mathbb{Q}}(\alpha) = -m_0 c_{d_0 - 1}$を得る。

一方、上の段階延長を$\mathbb{Q} \subseteq F_0 \subseteq K$に適用すると、$F_0 \hookrightarrow \mathbb{C}$は$g(X)$の$d_0$個の相異なる複素根$\alpha_1, \dots, \alpha_{d_0}$への写像で与えられ、各々は$K \hookrightarrow \mathbb{C}$へちょうど$m_0$通りに延長される。解と係数の関係$\sum_{k=1}^{d_0} \alpha_k = -c_{d_0 - 1}$より、

$$
\begin{aligned}
\sum_{\sigma\colon K \hookrightarrow \mathbb{C}} \sigma(\alpha)
&= m_0 \sum_{k=1}^{d_0} \alpha_k \\
&= -m_0 c_{d_0 - 1} = \operatorname{Tr}_{K/\mathbb{Q}}(\alpha)
\end{aligned}
$$

が証明された。

**(2)** <!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](../outline.md#ch-cm-fields-inert-primes)<!--/ref-->より、任意の複素埋め込み$\sigma\colon E \hookrightarrow \mathbb{C}$に対して$\sigma(\overline{\alpha}) = \overline{\sigma(\alpha)}$が成り立ち、$\sigma \mapsto \overline{\sigma}$は埋め込み集合上の対合（全単射）である。また$\operatorname{Tr}_{E/\mathbb{Q}}(\alpha) \in \mathbb{Q} \subset \mathbb{R}$ゆえ自身の複素共役に等しく、

$$
\begin{aligned}
\operatorname{Tr}_{E/\mathbb{Q}}(\overline{\alpha})
&= \sum_{\sigma} \overline{\sigma(\alpha)} \\
&= \overline{\sum_{\sigma} \sigma(\alpha)} \\
&= \overline{\operatorname{Tr}_{E/\mathbb{Q}}(\alpha)} \\
&= \operatorname{Tr}_{E/\mathbb{Q}}(\alpha)
\end{aligned}
$$

を得る。さらに総正元$x \in F$については各$\sigma\colon E \hookrightarrow \mathbb{C}$の制限$\sigma|_F$が実埋め込み$F \hookrightarrow \mathbb{R}$となるため$\sigma(x) > 0$であり、$d \ge 2$個の正実数の和として$\operatorname{Tr}_{E/\mathbb{Q}}(x) = \sum_\sigma \sigma(x) > 0$が従う。$\blacksquare$

ここでCM体上のエルミート空間、随伴作用素、およびユニタリ群を厳密に定義しよう。

<a id="def-45-1"></a>
> **定義 45.1（CM体上の総正定値エルミート空間・随伴作用素・ユニタリ群）**
> $E$を最大総実部分体$F$と内在的複素共役$\overline{\alpha} := \tau_E(\alpha)$をもつCM体とし、$V$を有限次元$E$-ベクトル空間（$n := \dim_E V \in \mathbb{N}$）とする。
>
> 1. **総正定値エルミート形式**
>    写像$h\colon V \times V \to E$が次の$2$条件をすべて満たすとき、$h$を$V$上の**総正定値エルミート形式**（totally positive definite Hermitian form）といい、組$(V, h)$を**総正定値エルミート空間**（totally positive definite Hermitian space）という。
>    - **第2変数線形性とエルミート対称性**
>      任意の$v, v_1, v_2, w, w_1, w_2 \in V$と$\alpha \in E$に対し、$h(v, w_1 + w_2) = h(v, w_1) + h(v, w_2)$、$h(v, \alpha w) = \alpha h(v, w)$、および$h(w, v) = \overline{h(v, w)}$が成り立つ（よって第$1$変数については$h(\alpha v, w) = \overline{\alpha} h(v, w)$と共役線形であり、とくに任意の$v \in V$で$h(v, v) \in F$が成り立つ）。
>    - **総正定値性**
>      任意の$v \in V \setminus \{0\}$およびすべての実埋め込み$\iota\colon F \hookrightarrow \mathbb{R}$に対して$\iota(h(v, v)) > 0$が成り立つ。
> 2. **グラム行列・随伴作用素・ユニタリ群**
>    $V$の$E$-基底$e_1, \dots, e_n$に関する$h$の**グラム行列**を$H := \bigl(h(e_j, e_k)\bigr)_{1 \le j, k \le n} \in M_n(E)$と定めると、$H^* := \overline{H}^{\mathsf{T}} = H$であり、座標列ベクトル$x, y \in E^n$で表される$v = \sum_{j=1}^n x_j e_j,\ w = \sum_{k=1}^n y_k e_k$について$h(v, w) = x^* H y$となる。
>
>    任意の$E$-線形写像$T\colon V \to V$に対し、すべての$v, w \in V$で$h(T^* v, w) = h(v, T w)$を満たす$E$-線形写像$T^*\colon V \to V$がただ$1$つ定まり（基底行列$A$に対し$H^{-1} A^* H$に対応する）、これを$T$の**随伴作用素**（adjoint operator）という。さらに$E$-線形同型$g\colon V \to V$であってすべての$v, w \in V$に対し$h(g v, g w) = h(v, w)$（同値に$g^* g = \mathrm{id}_V$）を満たすもの全体のなす群を$(V, h)$の**総定値ユニタリ群**（definite unitary group）といい、$\mathrm{U}(V, h)$または略して$\mathrm{U}(V)$と記す。

ここで線形な変数の選び方に注意しておこう。本書では短縮版Lean形式化[`[Ser26]`](../references/bibliography.md#bib-ser26)の半双線形形式と同じく第二変数について線形とする規約を一貫して採用する<!--mn:mn-45-1-->。これにより座標表示が通常の行列積$x^* H y$となり、内積の計算見通しがよくなる。

::: margin mn-45-1 | 記号の規約 | 第二変数について線形とする規約を一貫して採用する
数学の文献によっては第$1$変数線形・第$2$変数共役線形をとる流儀もありますが、物理やLeanの`Mathlib`では第$2$変数線形が標準です。第$1$変数線形の文献と照合する際は、グラム行列$H$が転置共役$\overline{H} = H^{\mathsf{T}}$に置き換わります。
:::

さらに$H$から$T^*$の計算式$A^{\dagger} := H^{-1} A^* H$が本当に$h(T^* v, w) = h(v, T w)$を与えるかを検算しよう。$H^* = H$ゆえ$(A^{\dagger})^* = (H^{-1} A^* H)^* = H A H^{-1}$となるため、すべての座標列ベクトル$x, y \in E^n$について

$$
(A^{\dagger} x)^* H y = x^* (H A H^{-1}) H y = x^* H A y
$$

が成り立つ。$h$の非退化性（$v \ne 0 \implies h(v, v) \ne 0$）より右辺から$T^* v$がただ$1$つ決まるため、随伴作用素の存在と一意性が直ちに従う。

次に、この連続的なベクトル空間$(V, h)$の中に離散的な整数点網（**格子**）を定義しよう。ここで重要な注意点として、一般のCM体$E$の整数環$\mathcal{O}_E$は単項イデアル整域（PID）とは限らない（たとえば$\mathbb{Q}(\sqrt{-5})$には単項でないイデアルが存在することを<!--ch:number-fields-->[第42章](../outline.md#ch-number-fields)<!--/ch-->の<!--ex:number-fields#exr-42-3|問題 {n}.3-->[問題 42.3](../outline.md#ch-number-fields)<!--/ex-->で見た）。そのため、格子には$\mathcal{O}_E$-自由性を仮定せず、有限生成$\mathcal{O}_E$-部分加群として定義する。

<a id="def-45-2"></a>
> **定義 45.2（$\mathcal{O}_E$-格子・エルミート双対格子・トレース双対格子・自己同型群）**
> $(V, h)$を$n$次元総正定値エルミート空間（$n \in \mathbb{N}$）、$d := [E : \mathbb{Q}]$とおき、$r := d n = \dim_{\mathbb{Q}} V$とする。
>
> 1. **$\mathcal{O}_E$-格子**
>    部分集合$L \subset V$が$\mathcal{O}_E$-部分加群として有限生成であり（すなわち有限個の元$v_1, \dots, v_k \in L$で$L = \sum_{j=1}^k \mathcal{O}_E v_j$と書け）、かつ$E$上（同値に$\mathbb{Q}$上）$V$を生成するとき、$L$を$V$内の**$\mathcal{O}_E$-格子**（$\mathcal{O}_E$-lattice）という。
> 2. **トレース形式と2種類の双対格子**
>    $B\colon V \times V \to \mathbb{Q}$を
>
>    $$
>    B(v, w) := \operatorname{Tr}_{E/\mathbb{Q}}\bigl(h(v, w)\bigr)
>    $$
>
>    で定め（**トレース形式** trace form）、$L$に対して次の$2$つの双対格子を定義する。
>
>    $$
>    \begin{aligned}
>    L^\vee &:= \{v \in V : \forall w \in L,\ h(v, w) \in \mathcal{O}_E\} \quad (\text{エルミート双対格子}), \\
>    L^{\vee, B} &:= \{v \in V : \forall w \in L,\ B(v, w) \in \mathbb{Z}\} \quad (\text{トレース双対格子}).
>    \end{aligned}
>    $$
>
> 3. **格子の自己同型群**
>    ユニタリ群の中で格子$L$を保つ部分群
>
>    $$
>    \operatorname{Aut}(L) := \{g \in \mathrm{U}(V, h) : g(L) = L\}
>    $$
>
>    を$L$の（ユニタリ）**自己同型群**（automorphism group）という。

格子$L$が$\mathcal{O}_E$-自由でなくても、$\mathbb{Z}$-加群としては必ず階数$r$の自由$\mathbb{Z}$-加群になるという事実が、次節の有限性証明の礎になる。また$\mathbb{Z}$-基底上のトレース形式$B(v, \omega_s w)$から元のエルミート形式$h(v, w)$を完全に復元できること、さらに$\operatorname{Aut}(L)$が有限群になることも同時に証明しよう。

<a id="prop-45-1"></a>
> **命題 45.1（$\mathcal{O}_E$-格子の$\mathbb{Z}$-自由性・$h$の復元・自己同型群の有限性）**
> $(V, h)$を$n$次元総正定値エルミート空間、$L \subset V$を$\mathcal{O}_E$-格子、$r := [E : \mathbb{Q}] n$とおく。
>
> 1. **$\mathbb{Z}$-自由性と階数**
>    $L$は$\mathbb{Z}$-加群として階数$r$の自由$\mathbb{Z}$-加群である（すなわち$L = \bigoplus_{j=1}^r \mathbb{Z} e_j \cong \mathbb{Z}^r$を満たす$\mathbb{Z}$-基底$e_1, \dots, e_r \in L$が存在し、同時に$V$の$\mathbb{Q}$-基底をなす）。
> 2. **トレース形式の正定値性と$h$の復元**
>    $B(v, w) = \operatorname{Tr}_{E/\mathbb{Q}}(h(v, w))$は$V$を$r$次元$\mathbb{Q}$-ベクトル空間とみた上の正定値対称$\mathbb{Q}$-双線形形式であり、任意の$\mathbb{Q}$-基底に関するグラム行列$G_B$の行列式は正（$\det G_B > 0$）である。さらに$\mathcal{O}_E$の$\mathbb{Z}$-整基底$\omega_1, \dots, \omega_d$に対し、$B(v, \omega_s w)\ (1 \le s \le d)$の値から$h(v, w) \in E$が一意に復元される。
> 3. **双対格子の格子性と$\operatorname{Aut}(L)$の有限性**
>    $L^\vee$および$L^{\vee, B}$はいずれも$V$内の$\mathcal{O}_E$-格子であり、$L^\vee \subseteq L^{\vee, B}$を満たす。また任意の$M > 0$に対して集合$\{v \in L : B(v, v) \le M\}$は有限集合であり、とくに$\operatorname{Aut}(L)$は有限群である（本書の記号規則に従い有限群の位数は$\#\operatorname{Aut}(L)$と記すが、文献では$\lvert\operatorname{Aut}(L)\rvert$とも書く）。

**証明.** **(1)** まず有限個の生成元$v_1, \dots, v_k \in L$から$V$の$\mathbb{Q}$-基底$(u_1, \dots, u_r)$を選ぶことができる（$L$が$\mathbb{Q}$上$V$を張るので$v_i$と$\mathcal{O}_E$の整基底$\omega_s$の積$\omega_s v_i$全体が$V$を$\mathbb{Q}$上生成し、その中から$\mathbb{Q}$-基底$u_1, \dots, u_r \in L$を抜き出せる）。次にすべての積$\omega_s v_i$を$u_1, \dots, u_r$の$\mathbb{Q}$-線形結合で表したときの分母の最小公倍数を$N \in \mathbb{N}$とおくと、$\bigoplus_{j=1}^r \mathbb{Z} u_j \subseteq L \subseteq \bigoplus_{j=1}^r \mathbb{Z}(u_j / N)$となる。

したがって「$N \in \mathbb{N}$に対し$(N\mathbb{Z})^r \subseteq A \subseteq \mathbb{Z}^r$を満たす任意の部分群$A$は階数$r$の自由$\mathbb{Z}$-加群である」を示せばよい。$r$に関する帰納法を用いよう。$r = 1$では$A \ne \{0\}$の正の最小元$a_1 \in A \cap \mathbb{N}$をとれば除法の原理から$A = \mathbb{Z} a_1$となる。

$r \ge 2$とし、$r - 1$での成立を仮定する。最後の成分への射影$\pi\colon A \to \mathbb{Z}$は$(0, \dots, 0, N) \in A$を含むので像$\pi(A) = \mathbb{Z} a_r$（$a_r \ge 1$）となり、$w_r \in A$を$\pi(w_r) = a_r$にとれる。

一方、核$A_0 := A \cap (\mathbb{Z}^{r-1} \times \{0\})$は$(N\mathbb{Z})^{r-1} \subseteq A_0 \subseteq \mathbb{Z}^{r-1}$を満たすので帰納法の仮定から$\mathbb{Z}$-基底$w_1, \dots, w_{r-1}$をもち、任意の$x \in A$は$\pi(x) = c_r a_r$（$c_r \in \mathbb{Z}$）により$x - c_r w_r \in A_0$となるため$(w_1, \dots, w_r)$が$A$の$\mathbb{Z}$-基底になる。よって$L \cong \mathbb{Z}^r$である。

**(2)** <!--ref:hermitian-lattices#lem-45-1|補題 {n}.1-->[補題 45.1](#lem-45-1)<!--/ref--> (2)より$B(w, v) = \operatorname{Tr}_{E/\mathbb{Q}}(\overline{h(v, w)}) = B(v, w)$かつ$\mathbb{Q}$-双線形である。また$v \in V \setminus \{0\}$のとき$h(v, v) \in F$は総正なので、<!--ref:hermitian-lattices#lem-45-1|補題 {n}.1-->[補題 45.1](#lem-45-1)<!--/ref--> (2)から$B(v, v) = \operatorname{Tr}_{E/\mathbb{Q}}(h(v, v)) > 0$となる。よって$B$は正定値対称$\mathbb{Q}$-双線形形式である。

任意の$\mathbb{Q}$-基底$e_1, \dots, e_r$に$\mathbb{Q}$上のグラム＝シュミット直交化を行うと、$e_k = u_k + \sum_{j < k} c_{j, k} u_j$が得られる（ただし$c_{j, k} \in \mathbb{Q}$であり、$j \ne k$で$B(u_j, u_k) = 0$、$d_j := B(u_j, u_j) > 0$を満たす）。上三角変換行列の対角成分がすべて$1$であるから、グラム行列式は$\det G_B(e_1, \dots, e_r) = \prod_{j=1}^r d_j > 0$となる。

さらに任意の$v, w \in V$に対し$h(v, w) = \sum_{t=1}^d c_t \omega_t$（$c_t \in \mathbb{Q}$）と書けば、各$s = 1, \dots, d$について

$$
B(v, \omega_s w) = \operatorname{Tr}_{E/\mathbb{Q}}\bigl(\omega_s h(v, w)\bigr)
= \sum_{t=1}^d \operatorname{Tr}_{E/\mathbb{Q}}(\omega_s \omega_t) c_t
$$

となる。<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](../outline.md#ch-number-fields)<!--/ref-->より行列$\bigl(\operatorname{Tr}_{E/\mathbb{Q}}(\omega_s \omega_t)\bigr)_{1 \le s, t \le d}$の行列式は判別式$d_E \ne 0$であるため可逆であり、$B(v, \omega_s w)\ (1 \le s \le d)$から係数組$(c_1, \dots, c_d)$したがって$h(v, w)$が一意に復元される。

**(3)** (1)の$\mathbb{Z}$-基底$e_1, \dots, e_r$に対し、$B$の非退化性から$\sum_{j=1}^r \mathbb{Q} e_j$上の双対基底$e_1^*, \dots, e_r^* \in V$（$B(e_j^*, e_k) = \delta_{j, k}$）をとれば$L^{\vee, B} = \bigoplus_{j=1}^r \mathbb{Z} e_j^*$となる。また$\alpha \in \mathcal{O}_E,\ v \in L^{\vee, B},\ w \in L$ならば$\overline{\alpha} w \in L$ゆえ$B(\alpha v, w) = \operatorname{Tr}_{E/\mathbb{Q}}(\overline{\alpha}h(v,w)) = B(v, \overline{\alpha}w) \in \mathbb{Z}$となり、$L^{\vee, B}$は有限生成$\mathcal{O}_E$-格子である。

次に$L$の$\mathbb{Z}$-基底間の値$h(e_j, e_k) \in E$の分母をすべて払う共通正整数$c_0 \in \mathbb{N}$をとると$c_0 h(L, L) \subseteq \mathcal{O}_E$ゆえ$c_0 L \subseteq L^\vee$となる。さらに$v \in L^\vee$なら任意の$w \in L$で$h(v, w) \in \mathcal{O}_E$より$B(v, w) = \operatorname{Tr}_{E/\mathbb{Q}}(h(v, w)) \in \mathbb{Z}$なので$L^\vee \subseteq L^{\vee, B}$である。$c_0 L \subseteq L^\vee \subseteq L^{\vee, B} \cong \mathbb{Z}^r$から(1)の補題を適用して$L^\vee$も$\mathbb{Z}$-階数$r$の有限生成$\mathcal{O}_E$-格子になる。

最後に任意の$v = \sum_{k=1}^r n_k e_k \in L$（$n_k \in \mathbb{Z}$）を(2)の直交基底$u_1, \dots, u_r$で書き直すと、

$$
B(v, v) = \sum_{j=1}^r d_j \left(n_j + \sum_{k = j + 1}^r c_{j, k} n_k\right)^2
$$

を得る。$B(v, v) \le M$のときまず$j = r$から$d_r n_r^2 \le M$で$n_r \in \mathbb{Z}$が有限個に限られ、順に$n_{r-1}, \dots, n_1$も有界区間に閉じ込められるため、$\{v \in L : B(v, v) \le M\}$は有限集合である。各$g \in \operatorname{Aut}(L)$は$B(g(e_j), g(e_j)) = B(e_j, e_j)$を満たして基底$e_1, \dots, e_r$をそれぞれ有限集合$\{v \in L : B(v, v) = B(e_j, e_j)\}$へ写し、しかも$\mathbb{Q}$-基底上の像で一意に定まるから$\#\operatorname{Aut}(L) < \infty$である。$\blacksquare$

定義した随伴と2種類の双対格子の振る舞いを、$E = \mathbb{Q}(i)$（$\mathcal{O}_E = \mathbb{Z}[i]$）上の$2$次元格子で実際に手計算して確かめよう。標準的な直交エルミート形式$h_0(x, y) = \overline{x_1}y_1 + \overline{x_2}y_2$を格子$L_0 = \mathbb{Z}[i]^2$上で考えると、グラム行列は単位行列$I_2$であり、$L_0^\vee = \mathbb{Z}[i]^2 = L_0$である。しかしトレース形式を計算すると、$x_k = a_k + b_k i,\ y_k = c_k + d_k i$に対し$\operatorname{Tr}_{\mathbb{Q}(i)/\mathbb{Q}}(z) = 2\operatorname{Re}(z)$より

$$
B_0(x, y) = 2(a_1 c_1 + b_1 d_1 + a_2 c_2 + b_2 d_2)
$$

となり、$B_0(x, y) \in \mathbb{Z}$がすべての$y \in \mathbb{Z}[i]^2$で成り立つ条件は$2a_1, 2b_1, 2a_2, 2b_2 \in \mathbb{Z}$、すなわち$L_0^{\vee, B_0} = \frac{1}{2}\mathbb{Z}[i]^2 = \frac{1}{2}L_0^\vee$となる。つまり**標準格子においてさえエルミート双対とトレース双対はちょうど$2$倍異なり**、指数は$[L_0^{\vee, B_0} : L_0^\vee] = 2^4 = 16$になる。

次に非対角なグラム行列$H = \begin{pmatrix} 2 & 1 + i \\ 1 - i & 2 \end{pmatrix}$で$h(x, y) = x^* H y$と$L = \mathbb{Z}[i]^2$を計算しよう。まず総正定値性と行列式は$\det H = 4 - (1 + i)(1 - i) = 2$および

$$
\begin{aligned}
h(x, x)
&= 2\lvert x_1\rvert^2 + (1 + i)\overline{x_1}x_2 + (1 - i)x_1\overline{x_2} + 2\lvert x_2\rvert^2 \\
&= \lvert(1 - i)x_1 + x_2\rvert^2 + \lvert x_2\rvert^2 > 0 \quad (x \ne 0)
\end{aligned}
$$

となる。さらに$T = \begin{pmatrix} 1 & i \\ 0 & 1 \end{pmatrix}$の$h$-随伴作用素$T^*$を計算すると、単なる共役転置$T^*_{\mathrm{std}} = \begin{pmatrix} 1 & 0 \\ -i & 1 \end{pmatrix}$ではなく、$H^{-1} = \frac{1}{2}\begin{pmatrix} 2 & -1 - i \\ -1 + i & 2 \end{pmatrix}$を掛けて

$$
\begin{aligned}
T^*_{\text{エルミート}}
&= H^{-1} T^*_{\mathrm{std}} H \\
&= \frac{1}{2}\begin{pmatrix} 2 & -1 - i \\ -1 + i & 2 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ -i & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 + i \\ 1 - i & 2 \end{pmatrix} \\
&= \begin{pmatrix} i & -1 \\ -2i & 2 - i \end{pmatrix}
\end{aligned}
$$

になる（実際に$H T^*_{\text{エルミート}} = T^*_{\mathrm{std}} H = \begin{pmatrix} 2 & 1 + i \\ 1 - 3i & 3 - i \end{pmatrix}$と検算できる）。

また$L^\vee$は$x^* H y \in \mathbb{Z}[i]\ (\forall y \in \mathbb{Z}[i]^2)$すなわち$H^{\mathsf{T}} \overline{x} \in \mathbb{Z}[i]^2$（同値に$H x \in \mathbb{Z}[i]^2$、なぜなら$\overline{H^{\mathsf{T}}} = H$だから）で定まる。逆行列を

$$
\begin{aligned}
H^{-1}
&= \begin{pmatrix} 1 & \frac{-1 - i}{2} \\ \frac{-1 + i}{2} & 1 \end{pmatrix} \\
&= \frac{1 + i}{2}\begin{pmatrix} 1 - i & -1 \\ i & 1 - i \end{pmatrix}
\end{aligned}
$$

と分解すると、右の整数行列の行列式は$(1 - i)^2 + i = -i \in \mathbb{Z}[i]^\times$（単元）であるから、$L^\vee = H^{-1}\mathbb{Z}[i]^2 = \frac{1 + i}{2}\mathbb{Z}[i]^2$（指数$[L^\vee : L] = \#(\mathbb{Z}[i]/(1 + i)\mathbb{Z}[i])^2 = 2^2 = 4$）を得る。これに対しトレース双対は$L^{\vee, B} = \frac{1}{2}L^\vee = \frac{1 + i}{4}\mathbb{Z}[i]^2$となり、ここでもエルミート双対とトレース双対のずれが生じる<!--mn:mn-45-2-->。

::: margin mn-45-2 | 差積と双対のずれ | エルミート双対とトレース双対のずれが生じる
一般に$L^{\vee, B} = \mathfrak{d}_{E/\mathbb{Q}}^{-1} L^\vee$（$\mathfrak{d}_{E/\mathbb{Q}}^{-1} := \{\beta \in E : \operatorname{Tr}_{E/\mathbb{Q}}(\beta\mathcal{O}_E) \subseteq \mathbb{Z}\}$）の関係があり、$\mathbb{Q}(i)$では$\mathfrak{d}_{\mathbb{Q}(i)/\mathbb{Q}}^{-1} = \frac{1}{2}\mathbb{Z}[i]$となります。この定数因子$2$や$\lvert d_E\rvert$の差は、次章で多次元ポアソン和公式を格子テータ級数へ適用するときの反転公式の定数にそのまま現れます。
:::

---

<a id="sec-45-2"></a>
## §45.2 正定値整対称形式の類数有限性とエルミート格子の復元

::: prereq
### 整数の整除とベズーの等式 | <!--ref:arithmetic-abel#def-1-1|第{n}章 §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-arithmetic-and-abel-summation.md#def-1-1)<!--/ref-->・<!--ref:arithmetic-abel#lem-1-1|補題 {n}.1-->[補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
最大公約数$\gcd(a, b)$の定義と、複数の整数に対するベズーの等式。

### トレースの埋め込み和表示と総正定値エルミート空間 | <!--ref:hermitian-lattices#lem-45-1|§{n}.1 補題 {n}.1-->[§45.1 補題 45.1](#lem-45-1)<!--/ref-->・<!--ref:hermitian-lattices#def-45-1|定義 {n}.1-->[定義 45.1](#def-45-1)<!--/ref-->
埋め込みの和$\operatorname{Tr}_{E/\mathbb{Q}}(\alpha) = \sum_\sigma \sigma(\alpha)$と総正定値エルミート形式$h$。

### $\mathcal{O}_E$-格子の$\mathbb{Z}$-自由性と$h$の復元 | <!--ref:hermitian-lattices#def-45-2|§{n}.1 定義 {n}.2-->[§45.1 定義 45.2](#def-45-2)<!--/ref-->・<!--ref:hermitian-lattices#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref-->
$L \cong \mathbb{Z}^r$の自由性と、$B(v, \omega_s w)$から$h(v, w)$が一意に復元される性質。
:::

ここからは「有限個の格子同型類しか現れない」という類数有限性を外部のブラックボックスに頼らず自力で証明する。だがいきなり$\mathcal{O}_E$-エルミート形式の行列を簡約しようとすると壁にぶつかる。一般のCM体$E$では$\mathcal{O}_E$が単項イデアル整域でないため、$\mathcal{O}_E$-基底自体が存在せず、エルミート行列を書けない格子が現れるからである。

そこで<!--ref:hermitian-lattices#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref-->が保証してくれた「$L$は$\mathbb{Z}$-加群としては必ず階数$r$の自由$\mathbb{Z}$-加群である」という事実を軸にし、議論を$2$段階に分ける。第$1$段階では$L$上の整な正定値対称$\mathbb{Z}$-双線形形式（階数$r$・行列式$\Delta \in \mathbb{N}$固定）の$\mathbb{Z}$-同型類が有限個であることを初等的な格子点の体積比較と直交射影の帰納法で示し、第$2$段階ではそこに$\mathcal{O}_E$-作用の行列を乗せて共役絶対値で有界化し、$h$を復元する。なおこの証明では総正定値性の仮定が不可欠であり、正定値性の仮定を外すと有限性は直ちに崩れる<!--mn:mn-45-3-->。

::: margin mn-45-3 | 仮定を外した反例 | 正定値性の仮定を外すと有限性は直ちに崩れる
たとえば$\mathbb{Z}^2$上の不定値$2$次形式$B_0(x, y) = x_1 y_1 - 2 x_2 y_2$（行列式$-2$）を考えると、$x_1^2 - 2x_2^2 = 1$の解$(x_1, x_2) = (3, 2)$に対応する行列$P = \begin{pmatrix} 3 & 4 \\ 2 & 3 \end{pmatrix}$の任意の冪$P^k\ (k \in \mathbb{Z})$が形式を保ち、自己同型群は無限群になります。総定値ユニタリ群を選ぶことが、有限性（ひいては有限次元空間への縮退）の決定的な理由です。
:::

まずは第$1$段階の要となる補題（最短原始ベクトルの存在、基本領域の体積比較による長さ上界、および$\mathbb{Z}$-基底への延長）を証明しよう。

<a id="lem-45-2"></a>
> **補題 45.2（最短原始ベクトルのノルム上界と$\mathbb{Z}$-基底への延長）**
> 階数$r \in \mathbb{N}$の自由$\mathbb{Z}$-加群$L \cong \mathbb{Z}^r$上に、整数値をとる正定値対称$\mathbb{Z}$-双線形形式$B\colon L \times L \to \mathbb{Z}$が与えられているとし、任意の$\mathbb{Z}$-基底に関するグラム行列式を$\Delta := \det G_B(L) \in \mathbb{N}$とおく（基底の取り替え行列$P \in \mathrm{GL}_r(\mathbb{Z})$は$\det P = \pm 1$より$\Delta$は基底に依らない）。
>
> 1. **最短ベクトルの長さと原始性**
>    最小値$a := \min_{v \in L \setminus \{0\}} B(v, v) \in \mathbb{N}$を達成する非零ベクトル$v_1 \in L \setminus \{0\}$が存在し、
>
>    $$
>    1 \le a \le r\,\Delta^{1/r}
>    $$
>
>    を満たす。さらにこの$v_1$は$L$の**原始ベクトル**（primitive vector）、すなわち$v_1 = \sum_{j=1}^r n_j e_j$の$\mathbb{Z}$-座標について$\gcd(n_1, \dots, n_r) = 1$である（同値に、ある$u \in L$と$m \in \mathbb{N}$で$v_1 = m u$と書けるならば$m = 1$に限る）。
> 2. **原始ベクトルの基底への延長**
>    $L$の任意の原始ベクトル$v_1 \in L$に対して、$L = \mathbb{Z} v_1 \oplus \mathbb{Z} w_2 \oplus \cdots \oplus \mathbb{Z} w_r$となる$\mathbb{Z}$-基底$(v_1, w_2, \dots, w_r)$が存在する。

**証明.** **(1)** 基底を固定して$L = \mathbb{Z}^r$と同一視し、グラム行列を$G_B \in M_r(\mathbb{Z})$とおく。<!--ref:hermitian-lattices#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (2)のグラム＝シュミット直交化により、対角成分が$\sqrt{d_1}, \dots, \sqrt{d_r} > 0$の正の実上三角行列$R \in M_r(\mathbb{R})$が存在して$G_B = R^{\mathsf{T}} R$および$\det R = \prod_{j=1}^r \sqrt{d_j} = \sqrt{\Delta}$を満たす。すなわち任意の$x \in \mathbb{Z}^r$に対し$B(x, x) = \lVert R x\rVert_2^2 \in \mathbb{Z}_{\ge 0}$が成り立ち、$x \ne 0$で正整数値をとるから最小値$a \ge 1$を達成する$v_1 \in \mathbb{Z}^r \setminus \{0\}$が存在する。

次に基本領域$F := R\bigl([0, 1)^r\bigr) \subset \mathbb{R}^r$の体積比較と鳩の巣原理によって$a \le r \Delta^{1/r}$を示す。異なる格子点$x, x' \in \mathbb{Z}^r$に対し、$(R x + F) \cap (R x' + F) \ne \emptyset$ならばある$u, u' \in [0, 1)^r$で$R(x + u) = R(x' + u')$、可逆性より$x - x' = u' - u \in (-1, 1)^r \cap \mathbb{Z}^r = \{0\}$となるため、平行移動族$\{R x + F : x \in \mathbb{Z}^r\}$は互いに交わらない。また$1$変数リーマン積分の変数変換（上三角行列$R$の各列ごとの反復$1$変数置換$y_j = \sqrt{d_j}u_j + (\text{上の成分})$）により、各基本領域$R x + F$上の定数関数$1$の体積は$\operatorname{vol}(F) = \det R = \sqrt{\Delta}$である。

ここで$\rho := \max_{u \in [0, 1]^r}\lVert R u\rVert_2 > 0$とおき、任意の整数$K \in \mathbb{N}$に対して$M := K \Delta^{1/(2r)} + 1$をとる。立方体$Q_M := [0, M]^r$内の任意の点$y \in Q_M$は$R^{-1} y \in \mathbb{R}^r$の床関数$x := \lfloor R^{-1} y\rfloor \in \mathbb{Z}^r$によって$y \in R x + F$に属し、このとき$y - R x = R u$（$u \in [0, 1)^r$）の絶対値は各成分で$\rho$以下ゆえ$R x \in [-\rho, M + \rho]^r$を満たす。よって有限集合$T_M := \{x \in \mathbb{Z}^r : R x \in [-\rho, M + \rho]^r\}$に対して$Q_M \subseteq \bigsqcup_{x \in T_M} (R x + F)$が成り立つ。

それぞれの領域の指示関数を$\mathbb{R}^r$上で反復リーマン積分すれば（有界多面体上の定数$1$の積分ゆえ初等的に定義される）、

$$
M^r = \operatorname{vol}(Q_M) \le \sum_{x \in T_M} \operatorname{vol}(R x + F) = (\# T_M)\,\sqrt{\Delta}
$$

を得る。$M = K\Delta^{1/(2r)} + 1 > K\Delta^{1/(2r)}$であるから、$\# T_M > K^r$が従う。

一方、立方体$[-\rho, M + \rho]^r$の各辺を$K$等分すると、全体が$K^r$個の小立方体（各辺の長さは$\frac{M + 2\rho}{K} = \Delta^{1/(2r)} + \frac{1 + 2\rho}{K}$）に分割される。$\# T_M > K^r$より鳩の巣原理から相異なる$x \ne x' \in T_M$が同じ小立方体に落ち、$v_0 := x - x' \in \mathbb{Z}^r \setminus \{0\}$とおくと$R v_0 = R x - R x'$の各成分の絶対値は$\Delta^{1/(2r)} + \frac{1 + 2\rho}{K}$以下になるから、

$$
a \le B(v_0, v_0) = \lVert R v_0\rVert_2^2 \le r \left(\Delta^{1/(2r)} + \frac{1 + 2\rho}{K}\right)^2
$$

がすべての$K \in \mathbb{N}$で成立し、$K \to \infty$の極限をとれば$a \le r \Delta^{1/r}$を得る。

また$v_1 = m u$（$u \in L,\ m \in \mathbb{N}$）ならば$B(v_1, v_1) = m^2 B(u, u) \ge m^2 a$ゆえ$m = 1$に限られ、$v_1$は原始的である。

**(2)** $v_1 = (n_1, \dots, n_r)^{\mathsf{T}} \in \mathbb{Z}^r$（$\gcd(n_1, \dots, n_r) = 1$）の基底への延長可能性を$r$に関する帰納法で示す。$r = 1$では$n_1 = \pm 1$ゆえ$(v_1)$自身が基底である。$r \ge 2$として$r - 1$での成立を仮定すると、$(n_1, \dots, n_{r-1}) = (0, \dots, 0)$の場合は$n_r = \pm 1$ゆえ標準基底$e_1, \dots, e_{r-1}$を補えばよい。

$(n_1, \dots, n_{r-1}) \ne (0, \dots, 0)$のとき、$g := \gcd(n_1, \dots, n_{r-1}) \in \mathbb{N}$とおく。帰納法の仮定を$u := (n_1/g, \dots, n_{r-1}/g)^{\mathsf{T}} \in \mathbb{Z}^{r-1}$に適用すると、第$1$列が$u$で行列式$\det A = \pm 1$を満たす$(r - 1)$次整数行列$A = (u \mid \tilde{W})$が存在する。さらに$\gcd(g, n_r) = \gcd(n_1, \dots, n_r) = 1$ゆえ<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->より$s g - t n_r = 1$を満たす整数$s, t \in \mathbb{Z}$がとれる。

そこで第$1$列が$v_1$、第$2$列から第$r-1$列が$\tilde{W}$に第$r$成分$0$を補った列、第$r$列が$(t u^{\mathsf{T}}, s)^{\mathsf{T}}$である$r$次整数行列$P$を構成する。第$r$行について余因子展開すると、$s$に掛かる余因子は$\det(g u \mid \tilde{W}) = g\det A$であり、$n_r$に掛かる余因子は符号$(-1)^{r+1}$と列移動の符号$(-1)^{r-2}$を合わせて$-t\det(u \mid \tilde{W}) = -t\det A$となるから、

$$
\det P = \det\begin{pmatrix} g u & \tilde{W} & t u \\ n_r & 0 & s \end{pmatrix}
= (g s - t n_r)\det\begin{pmatrix} u & \tilde{W} \end{pmatrix}
= 1 \cdot \det A = \pm 1
$$

を得る。よって$P \in \mathrm{GL}_r(\mathbb{Z})$であり、その第$2, \dots, r$列が求める$\mathbb{Z}$-基底の残りの元$w_2, \dots, w_r$を与える。$\blacksquare$

最短ベクトルを第$1$基底ベクトルに立て、残りの方向を直交補空間へ射影する手続きを$r$に関する帰納法で回せば、正定値整対称形式の同型類有限性が完全に証明できる。

<a id="thm-45-1"></a>
> **定理 45.1（正定値整対称双線形形式の同型類の有限性）**
> 固定された階数$r \in \mathbb{N}$と正整数$\Delta \in \mathbb{N}$に対し、行列式$\det G_B(L) = \Delta$をもつ階数$r$の自由$\mathbb{Z}$-加群上の正定値整対称双線形形式$(L, B)$の$\mathbb{Z}$-同型類（$\mathrm{GL}_r(\mathbb{Z})$合同類）は、高々有限個しか存在しない。

**証明.** 階数$r \in \mathbb{N}$に関する数学的帰納法で証明する。まず階数$r = 1$のときは、$L = \mathbb{Z} e_1$に対するグラム行列は$1 \times 1$行列$(\Delta)$のただ$1$通りしかなく、同型類はちょうど$1$個である。

次に$r \ge 2$とし、階数$r - 1$と任意の正整数行列式に対して主張が成り立つと仮定する。行列式$\Delta$の任意の正定値整対称形式$(L, B)$に対し、<!--ref:hermitian-lattices#lem-45-2|補題 {n}.2-->[補題 45.2](#lem-45-2)<!--/ref--> (1)で与えられる最短原始ベクトル$v_1 \in L \setminus \{0\}$を選び、$a := B(v_1, v_1)$とおく。<!--ref:hermitian-lattices#lem-45-2|補題 {n}.2-->[補題 45.2](#lem-45-2)<!--/ref--> (1)より$a$は有限集合$\{1, 2, \dots, \lfloor r \Delta^{1/r}\rfloor\}$の中の正整数であり、さらに<!--ref:hermitian-lattices#lem-45-2|補題 {n}.2-->[補題 45.2](#lem-45-2)<!--/ref--> (2)より$v_1$を含む$L$の$\mathbb{Z}$-基底$(v_1, w_2, \dots, w_r)$がとれる。

ここで$L_{\mathbb{Q}} := \mathbb{Q}\otimes_{\mathbb{Z}} L$上で$v_1$に関する直交射影

$$
\pi_\perp(w) := w - \frac{B(v_1, w)}{a} v_1
$$

を定め、$u_j := \pi_\perp(w_j)\ (2 \le j \le r)$とおくと、射影格子$L_\perp := \pi_\perp(L) = \sum_{j=2}^r \mathbb{Z} u_j \subset v_1^\perp$は$\mathbb{Q}$-線形独立な$r - 1$個の元で生成されるため階数$r - 1$の自由$\mathbb{Z}$-加群である。しかし$u_j$は分母$a$をもつため$B(u_j, u_k)$自体は整数にならない。そこで$L_\perp$上に**$a$倍した形式**$B_\perp(x, y) := a B(x, y)$を定義すると、任意の$2 \le j, k \le r$に対して$B(v_1, u_k) = 0$ゆえ

$$
\begin{aligned}
B_\perp(u_j, u_k)
&= a B\left(w_j - \frac{B(v_1, w_j)}{a}v_1,\ w_k - \frac{B(v_1, w_k)}{a}v_1\right) \\
&= a B(w_j, w_k) - B(v_1, w_j)B(v_1, w_k) \in \mathbb{Z}
\end{aligned}
$$

となり、$(L_\perp, B_\perp)$は階数$r - 1$の**正定値整対称双線形形式**になる。

しかも基底$(v_1, w_2, \dots, w_r)$から$(v_1, u_2, \dots, u_r)$への変換行列$U$は対角成分が$1$の上三角行列（$\det U = 1$）であり、$B(v_1, u_j) = 0$から$G_B(v_1, u_2, \dots, u_r) = \operatorname{diag}\bigl(a, G_B(u_2, \dots, u_r)\bigr)$とブロック対角化されるため、

$$
\Delta = \det G_B(v_1, w_2, \dots, w_r) = a \det G_B(u_2, \dots, u_r)
$$

が成り立つ。したがって$G_{B_\perp}(u_2, \dots, u_r) = a G_B(u_2, \dots, u_r)$の行列式は

$$
\det G_{B_\perp}(L_\perp) = a^{r-1} \det G_B(u_2, \dots, u_r) = a^{r-2} \Delta \in \mathbb{N}
$$

となる（$r \ge 2$より$a^{r-2}\Delta$は常に正整数である）。

各$a \in \{1, \dots, \lfloor r \Delta^{1/r}\rfloor\}$に対し、帰納法の仮定から行列式$a^{r-2}\Delta$をもつ階数$r - 1$の正定値整対称形式$(L_\perp, B_\perp)$の$\mathbb{Z}$-同型類は高々有限個しかない。よってその代表元のグラム行列の有限集合$\mathcal{G}_{a}$をとれば、適当な基底変換$Q = (q_{i, j}) \in \mathrm{GL}_{r-1}(\mathbb{Z})$によって新たな基底$u'_j := \sum_{i=2}^r q_{i, j} u_i$のグラム行列$G_{B_\perp}(u'_2, \dots, u'_r) = \bigl(g^\perp_{j, k}\bigr)$を$\mathcal{G}_a$の元の$1$つに一致させることができる。

この基底変換を$w'_j := \sum_{i=2}^r q_{i, j} w_i\ (2 \le j \le r)$へ持ち上げると、$\pi_\perp(w'_j) = u'_j$かつ$(v_1, w'_2, \dots, w'_r)$も$L$の$\mathbb{Z}$-基底をなす（変換行列がブロック対角$\operatorname{diag}(1, Q) \in \mathrm{GL}_r(\mathbb{Z})$のため）。さらに各$j = 2, \dots, r$について整数$m_j \in \mathbb{Z}$を選んで$\widetilde{w}_j := w'_j + m_j v_1$と平行移動すれば、$\pi_\perp(\widetilde{w}_j) = u'_j$を保ったまま$v_1$方向の内積を$b_j := B(v_1, \widetilde{w}_j) = B(v_1, w'_j) + m_j a$と$a$の倍数だけずらし、余りの代表系

$$
b_j \in \{0, 1, \dots, a - 1\} \qquad (2 \le j \le r)
$$

の中に収めることができる。そして$(v_1, \widetilde{w}_2, \dots, \widetilde{w}_r)$も$L$の$\mathbb{Z}$-基底をなし、任意の$2 \le j, k \le r$に対して

$$
\begin{aligned}
B(\widetilde{w}_j, \widetilde{w}_k)
&= B\left(u'_j + \frac{b_j}{a} v_1,\ u'_k + \frac{b_k}{a} v_1\right) \\
&= \frac{g^\perp_{j, k} + b_j b_k}{a}
\end{aligned}
$$

と計算されるから、この基底に関する$B$のグラム行列$G_B(v_1, \widetilde{w}_2, \dots, \widetilde{w}_r)$は組$\bigl(a,\ (g^\perp_{j, k}),\ (b_2, \dots, b_r)\bigr)$だけで一意に決定される。$a$の候補が有限個、各$a$に対する$(g^\perp_{j,k}) \in \mathcal{G}_a$が有限個、各$b_j \in \{0, \dots, a - 1\}$も有限通りであるため、可能なグラム行列すなわち$(L, B)$の$\mathbb{Z}$-同型類は有限個に限られる。$\blacksquare$

<!--ref:hermitian-lattices#thm-45-1|定理 {n}.1-->[定理 45.1](#thm-45-1)<!--/ref-->の歴史的な位置づけと限界を整理しておこう。最短ベクトルの長さを上から抑える古典的議論<!--mn:mn-45-4-->は、$r = 2$の$2$元$2$次形式における**ジョゼフ＝ルイ・ラグランジュ**（Joseph-Louis Lagrange）と**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）の簡約理論、および一般の変数$r$における**シャルル・エルミート**（Charles Hermite）と**ヘルマン・ミンコフスキー**（Hermann Minkowski）の簡約理論に対応する。ここで行った証明は、その本質を体積比較と直交射影の帰納法として初等的に再構成したものである。

::: margin mn-45-4 | 上界の精密さ | 最短ベクトルの長さを上から抑える古典的議論
$r = 2$ではガウス＝ラグランジュ簡約によって$a \le \sqrt{\frac{4}{3}}\,\Delta^{1/2}$という最良の上界が知られています（<!--ex:hermitian-lattices#exr-45-2|問題 {n}.2-->[問題 45.2](../exercises/ex45.md#exr-45-2)<!--/ex-->）。<!--ref:hermitian-lattices#lem-45-2|補題 {n}.2-->[補題 45.2](#lem-45-2)<!--/ref-->の$a \le r \Delta^{1/r}$はこれより緩いものの、全次元$r$で一挙に証明でき、類数の有限性を導くには十分な上界です。
:::

なお、一般の簡約代数群（不定値ユニタリ群や高次特殊線形群など）の算術商に対する有限性定理は**アルマン・ボレル**（Armand Borel）と**ハリシュ＝チャンドラ**（Harish-Chandra）による深い大定理【引用】であるが、本書では総正定値な場合だけを<!--ref:hermitian-lattices#thm-45-1|定理 {n}.1-->[定理 45.1](#thm-45-1)<!--/ref-->から自足的に導いている。

これで第$1$段階が完了した。次に第$2$段階として、同じトレース形式$B_{c_0}$を共有する$\mathcal{O}_E$-格子の上に「$\mathcal{O}_E$の作用の表現行列」を乗せたとき、共役絶対値の上界によって$\mathcal{O}_E$-作用の候補も有限個に縛られ、そこからエルミート形式$h$そのものが一意に復元されることを示そう。

<a id="prop-45-2"></a>
> **命題 45.2（整トレース形式を保つエルミート格子の同型類有限性）**
> CM体$E$（$\mathbb{Z}$-整基底$\omega_1, \dots, \omega_d$、$d = [E : \mathbb{Q}]$）、次元$n \in \mathbb{N}$（$r = dn$）、および正整数$c_0, \Delta \in \mathbb{N}$を固定する。$n$次元総正定値エルミート空間$(V, h)$と$\mathcal{O}_E$-格子$L \subset V$の組であって、$B_{c_0}(v, w) := c_0 \operatorname{Tr}_{E/\mathbb{Q}}(h(v, w))$が$L \times L$上で整数値をとり、かつ$\det G_{B_{c_0}}(L) = \Delta$を満たすものの$\mathcal{O}_E$-エルミート同型類（すなわち$h'(T(v), T(w)) = h(v, w)$を満たす$\mathcal{O}_E$-線形同型$T\colon L \xrightarrow{\sim} L'$の存在による同値類）は、高々有限個しか存在しない。

**証明.** <!--ref:hermitian-lattices#thm-45-1|定理 {n}.1-->[定理 45.1](#thm-45-1)<!--/ref-->により、$(L, B_{c_0})$の$\mathbb{Z}$-同型類ごとに代表となる整対称行列の有限集合$\mathcal{G}$を固定し、各格子$L$の$\mathbb{Z}$-基底$e = (e_1, \dots, e_r)$を$G_{B_{c_0}}(e) = G \in \mathcal{G}$となるように選ぶ。$L$は$\mathcal{O}_E$-加群なので各整基底元$\omega_s\ (1 \le s \le d)$による乗法写像$v \mapsto \omega_s v$は$L$を$L$へ写し、基底$e$に関して整数行列$M^{(s)} = (m^{(s)}_{i, j}) \in M_r(\mathbb{Z})$（$\omega_s e_j = \sum_{i=1}^r m^{(s)}_{i, j} e_i$）で表現される。

ここで各$s \in \{1, \dots, d\}$に対し、すべての複素埋め込みにわたる絶対値の上界$C_s := \max_{\sigma\colon E \hookrightarrow \mathbb{C}} \lvert\sigma(\omega_s)\rvert$をおく。任意の$v \in V$について、総正定値性から各複素埋め込み$\sigma$で$\sigma(h(v, v)) \ge 0$が成り立つため、<!--ref:hermitian-lattices#lem-45-1|補題 {n}.1-->[補題 45.1](#lem-45-1)<!--/ref--> (1)と(2)より

$$
\begin{aligned}
B_{c_0}(\omega_s v, \omega_s v)
&= c_0 \operatorname{Tr}_{E/\mathbb{Q}}\bigl(\overline{\omega_s}\omega_s\, h(v, v)\bigr) \\
&= c_0 \sum_{\sigma\colon E \hookrightarrow \mathbb{C}} \lvert\sigma(\omega_s)\rvert^2 \sigma(h(v, v)) \\
&\le C_s^2\, c_0 \sum_{\sigma\colon E \hookrightarrow \mathbb{C}} \sigma(h(v, v))
= C_s^2\, B_{c_0}(v, v)
\end{aligned}
$$

という作用素ノルムの上界を得る。

$v = e_j\ (1 \le j \le r)$を代入すると、$M^{(s)}$の第$j$列ベクトル$m_j \in \mathbb{Z}^r$について$m_j^{\mathsf{T}} G m_j = B_{c_0}(\omega_s e_j, \omega_s e_j) \le C_s^2 G_{j, j}$が成り立つ。<!--ref:hermitian-lattices#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (3)より$m^{\mathsf{T}} G m \le C_s^2 G_{j, j}$を満たす整数列ベクトル$m \in \mathbb{Z}^r$は有限個しかなく、$G \in \mathcal{G}$も有限個であるから、組$\bigl(G, M^{(1)}, \dots, M^{(d)}\bigr)$の候補は全体で有限個に限られる。

最後に、組$\bigl(G, M^{(1)}, \dots, M^{(d)}\bigr)$が一致する$2$つの格子$(L, e)$と$(L', e')$は$\mathcal{O}_E$-エルミート同型であることを確認しよう。$\mathbb{Z}$-線形同型$T\colon L \xrightarrow{\sim} L'$を$T(e_j) := e'_j$で定めると、表現行列$M^{(s)}$の一致よりすべての$s, j$で$T(\omega_s e_j) = \omega_s T(e_j)$となり、$\omega_1, \dots, \omega_d$が$\mathcal{O}_E$の$\mathbb{Z}$-基底ゆえ$T$は$\mathcal{O}_E$-線形同型である。また$B_{c_0}(e_j, \omega_s e_k) = (G M^{(s)})_{j, k} = B'_{c_0}(e'_j, \omega_s e'_k)$がすべての$j, k, s$で成り立つため、<!--ref:hermitian-lattices#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (2)の復元の一意性よりすべての$j, k$で$h'(e'_j, e'_k) = h(e_j, e_k)$、したがって$h'(T(v), T(w)) = h(v, w)$が従う。$\blacksquare$

---

<a id="sec-45-3"></a>
## §45.3 局所同型と格子の属・固定レベルの有限集合

::: prereq
### 算術の基本定理と$p$-進付値 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-1|定理 {n}.1-->[定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
素因数分解の一意性と$p$-進付値$\nu_p(n)$の加法性。

### 剰余環・単元群と整域の分数体 | <!--ref:polynomial-rings#def-26-2|第{n}章 §{n}.1 定義 {n}.2-->[第26章 §26.1 定義 26.2](./ch26-ideals-and-polynomial-rings.md#def-26-2)<!--/ref-->・<!--ref:polynomial-rings#prop-26-1|§{n}.2 命題 {n}.1-->[§26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->
剰余環$R/I$の構成と、整域$R$を埋め込む分数体$\operatorname{Frac}(R)$。

### $\mathcal{O}_E$-格子のトレース形式と自己同型群 | <!--ref:hermitian-lattices#def-45-2|§{n}.1 定義 {n}.2-->[§45.1 定義 45.2](#def-45-2)<!--/ref-->・<!--ref:hermitian-lattices#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref-->
格子$L$の$\mathbb{Z}$-基底、トレース形式$B$、および$\operatorname{Aut}(L)$の有限性。

### 整対称形式とエルミート格子の同型類有限性 | <!--ref:hermitian-lattices#thm-45-1|§{n}.2 定理 {n}.1-->[§45.2 定理 45.1](#thm-45-1)<!--/ref-->・<!--ref:hermitian-lattices#prop-45-2|命題 {n}.2-->[命題 45.2](#prop-45-2)<!--/ref-->
固定された整定数$c_0$と行列式$\Delta$のもとでのエルミート格子同型類の有限性。
:::

<!--ref:hermitian-lattices#prop-45-2|命題 {n}.2-->[命題 45.2](#prop-45-2)<!--/ref-->は「分母を払う定数$c_0$と行列式$\Delta$を固定したとき」に同型類が有限になることを述べた。では逆に、$1$つの総正定値エルミート空間$(V, h)$を固定し、その内部にある$\mathcal{O}_E$-格子$L \subset V$全体を動かした場合はどうなるだろうか。実は$V$内のすべての格子について一律に分母を払えるわけではなく、参照格子$L_0 \subset V$に対して縮小格子$m L_0$や拡大格子$\frac{1}{m} L_0$（$m = 1, 2, 3, \dots$）をとれば、行列式がいくらでも大きくなったり分母が果てしなく増えたりするため、$\mathrm{U}(V, h)$による軌道は無数に存在する。

そこで私たちは$V$の中に参照格子$L_0 \subset V$を$1$つ固定し、すべての素数$p \in \mathcal{P}$とすべての素数冪$p^m$を法として$L_0$と見分けがつかない格子だけを集めた**属**（genus）に舞台を絞る。すると後で見る通り、$L_0$で定めた分母$c_0$の整性条件と行列式が属内の全格子へ自動的に引き継がれ、<!--ref:hermitian-lattices#prop-45-2|命題 {n}.2-->[命題 45.2](#prop-45-2)<!--/ref-->を適用できるようになる。まずは素数$p$における「全$p^m$での同時合同を束ねた環」である$p$進整数環と局所同型を定義しよう。

<a id="def-45-3"></a>
> **定義 45.3（$p$進整数環$\mathbb{Z}_p$・素数$p$での局所同型・格子の属$\operatorname{Gen}(L_0)$）**
> 1. **局所化環$\mathbb{Z}_{(p)}$と$p$進整数環$\mathbb{Z}_p$**
>    素数$p \in \mathcal{P}$に対し、分母が$p$と互いに素な有理数からなる部分環を$\mathbb{Z}_{(p)} := \{a/b \in \mathbb{Q} : a, b \in \mathbb{Z},\ p \nmid b\}$と定める。また自然な射影$\pi_m\colon \mathbb{Z}/p^{m+1}\mathbb{Z} \to \mathbb{Z}/p^m\mathbb{Z}$（$x \bmod p^{m+1} \mapsto x \bmod p^m$）に関して整合的な剰余類の列全体
>
>    $$
>    \mathbb{Z}_p := \left\{(x_m)_{m \ge 1} \in \prod_{m=1}^\infty (\mathbb{Z}/p^m\mathbb{Z}) : \forall m \ge 1,\ \pi_m(x_{m+1}) = x_m\right\}
>    $$
>
>    に成分ごとの加法と乗法を入れた可換環を**$p$進整数環**（ring of $p$-adic integers）という。$\mathbb{Z}_p$は整域をなし、単元群は$\mathbb{Z}_p^\times = \{(u_m)_{m \ge 1} \in \mathbb{Z}_p : u_1 \ne \overline{0} \in \mathbb{Z}/p\mathbb{Z}\}$であり、分数体$\mathbb{Q}_p := \operatorname{Frac}(\mathbb{Z}_p)$の中で$\mathbb{Q} \cap \mathbb{Z}_p = \mathbb{Z}_{(p)}$が成り立つ。
> 2. **局所同型と格子の属**
>    $n$次元総正定値エルミート空間$(V, h)$、$\mathcal{O}_E$の整基底$\omega_1, \dots, \omega_d$、および参照格子$L_0 \subset V$を固定し、$c_0 h(L_0, L_0) \subseteq \mathcal{O}_E$を満たす$c_0 \in \mathbb{N}$を$1$つ選ぶ。$V$内の任意の$\mathcal{O}_E$-格子$L \subset V$とその$\mathbb{Z}$-基底$e = (e_1, \dots, e_r)$に対し、$c_0 h(e_a, e_b) = \sum_{s=1}^d H^{(s)}_{a, b}(L)\omega_s$で定まる有理行列$H^{(s)}(L) \in M_r(\mathbb{Q})$と、$\omega_s$倍の整数表現行列$M^{(s)}(L) \in M_r(\mathbb{Z})$（$1 \le s \le d$）を考える。
>
>    $L_0$（$\mathbb{Z}$-基底$e^{(0)}$）と$L$（$\mathbb{Z}$-基底$e$）が**素数$p$において局所同型**であるとは、ある可逆行列$P \in \mathrm{GL}_r(\mathbb{Z}_p) := \{P \in M_r(\mathbb{Z}_p) : \det P \in \mathbb{Z}_p^\times\}$が存在し、$M_r(\mathbb{Q}_p)$においてすべての$1 \le s \le d$に対し
>
>    $$
>    \begin{aligned}
>    P\, M^{(s)}(L_0) &= M^{(s)}(L)\, P, \\
>    P^{\mathsf{T}} H^{(s)}(L) P &= H^{(s)}(L_0)
>    \end{aligned}
>    $$
>
>    が成り立つことと定める（基底の取り替え行列$\mathrm{GL}_r(\mathbb{Z}) \subseteq \mathrm{GL}_r(\mathbb{Z}_p)$や$c_0$の選び方に依らない）。
>
>    さらにすべての素数$p \in \mathcal{P}$において$L_0$と局所同型な$V$内の$\mathcal{O}_E$-格子全体の集合を$L_0$の**属**（genus）といい、$\operatorname{Gen}(L_0)$と記す。

<!--ref:hermitian-lattices#def-45-3|定義 {n}.3-->[定義 45.3](#def-45-3)<!--/ref--> (1)に挙げた$\mathbb{Z}_p$の基本性質をここで確かめておこう。整数$a \in \mathbb{Z}$は定数列$(a \bmod p^m)_{m \ge 1}$によって$\mathbb{Z}_p$へ単射に埋め込まれ、$p \nmid b$ならば各$m \ge 1$で$\gcd(b, p^m) = 1$ゆえ$b \bmod p^m$は逆元$b_m^{-1} \in (\mathbb{Z}/p^m\mathbb{Z})^\times$をもち（一意性より$\pi_m(b_{m+1}^{-1}) = b_m^{-1}$）、よって$\mathbb{Z}_{(p)} \subseteq \mathbb{Z}_p$である。

また$x = (x_m)_{m \ge 1} \in \mathbb{Z}_p \setminus \{0\}$は初めて非零となる番号$v := \min\{m \ge 1 : x_m \ne \overline{0}\} - 1 \ge 0$をとると$x = p^v u$（$u_1 \ne \overline{0}$）と書け、すべての$m$で$p \nmid u_m$ゆえ$u \in \mathbb{Z}_p^\times$となる。ここから$x y = 0$（$x = p^v u,\ y = p^w u'$）なら$p^{v + w} = 0$となり不合理ゆえ$\mathbb{Z}_p$は整域である。さらに$a/b \in \mathbb{Q} \cap \mathbb{Z}_p$を既約分数（$\gcd(a, b) = 1$）で書けば$a = b x$から$p \mid b \implies p \mid a$となり矛盾するため$p \nmid b$、すなわち$\mathbb{Q} \cap \mathbb{Z}_p = \mathbb{Z}_{(p)}$となる。

次の補題では、「$p$進行列$P \in \mathrm{GL}_r(\mathbb{Z}_p)$が存在する」という局所同型の定義が、初等的な「すべての$m \in \mathbb{N}$について法$p^m$で同時合同が存在する」と同値であることを証明する。さらにその帰結として、属$\operatorname{Gen}(L_0)$の全格子が同じ定数$c_0$のもとで整であり、行列式も完全に一致することを示す。

<a id="lem-45-3"></a>
> **補題 45.3（全$p$冪合同と逆極限の同値性・属における整性と行列式一致）**
> $(V, h)$、参照格子$L_0 \subset V$、$c_0 \in \mathbb{N}$、および任意の$\mathcal{O}_E$-格子$L \subset V$を<!--ref:hermitian-lattices#def-45-3|定義 {n}.3-->[定義 45.3](#def-45-3)<!--/ref-->の通りとする。
>
> 1. **局所同型と全$p$冪合同の同値性**
>    ある素数$p \in \mathcal{P}$において$L$が$L_0$と局所同型であることと、次の$2$条件が同時に成り立つことは同値である。
>    - **(i) 局所整性**
>      すべての$1 \le s \le d$に対して$H^{(s)}(L) \in M_r(\mathbb{Z}_{(p)})$が成り立つ（同値に$c_0 h(L, L) \subseteq \mathbb{Z}_{(p)}\mathcal{O}_E$）。
>    - **(ii) 全$p$冪での同時合同**
>      すべての$m \in \mathbb{N}$に対して可逆行列$P_m \in \mathrm{GL}_r(\mathbb{Z}/p^m\mathbb{Z})$が存在し、すべての$1 \le s \le d$について
>
>      $$
>      \begin{aligned}
>      P_m\, M^{(s)}(L_0) &\equiv M^{(s)}(L)\, P_m \pmod{p^m}, \\
>      P_m^{\mathsf{T}} H^{(s)}(L) P_m &\equiv H^{(s)}(L_0) \pmod{p^m}
>      \end{aligned}
>      $$
>
>      を満たす（$\mathbb{Z}_{(p)}$から$\mathbb{Z}/p^m\mathbb{Z}$への自然な剰余写像のもとで評価する）。
> 2. **属全体での整性と行列式の一致**
>    任意の$L \in \operatorname{Gen}(L_0)$に対して、同じ固定定数$c_0$のもとで$c_0 h(L, L) \subseteq \mathcal{O}_E$かつ$B_{c_0}(L, L) \subseteq \mathbb{Z}$が成り立つ。さらに$L$の$\mathbb{Z}$-階数は$r$に等しく、正整数行列式は
>
>    $$
>    \det G_{B_{c_0}}(L) = \det G_{B_{c_0}}(L_0)
>    $$
>
>    と一致する。

**証明.** **(1)** まず($\implies$)を示すため、$P \in \mathrm{GL}_r(\mathbb{Z}_p)$が$P M^{(s)}(L_0) = M^{(s)}(L) P$と$P^{\mathsf{T}} H^{(s)}(L) P = H^{(s)}(L_0)$を満たすとする。余因子行列$\widetilde{P} \in M_r(\mathbb{Z}_p)$と$(\det P)^{-1} \in \mathbb{Z}_p^\times$より$P^{-1} = (\det P)^{-1}\widetilde{P} \in M_r(\mathbb{Z}_p)$である。よって$H^{(s)}(L_0) \in M_r(\mathbb{Z})$から$H^{(s)}(L) = (P^{-1})^{\mathsf{T}} H^{(s)}(L_0) P^{-1} \in M_r(\mathbb{Z}_p) \cap M_r(\mathbb{Q}) = M_r(\mathbb{Z}_{(p)})$が従い、条件(i)が得られる。

さらに$P$の各第$m$成分$P_m \in M_r(\mathbb{Z}/p^m\mathbb{Z})$をとれば、$\det P_m = (\det P)_m \in (\mathbb{Z}/p^m\mathbb{Z})^\times$ゆえ$P_m \in \mathrm{GL}_r(\mathbb{Z}/p^m\mathbb{Z})$であり、$2$つの等式を法$p^m$へ射影すれば条件(ii)が従う。

次に逆向き($\Longleftarrow$)を示す。各$m \in \mathbb{N}$に対し、条件(ii)の同時合同を満たす$P_m \in \mathrm{GL}_r(\mathbb{Z}/p^m\mathbb{Z})$全体の集合を$\mathcal{I}_m$とおく。$\mathrm{GL}_r(\mathbb{Z}/p^m\mathbb{Z})$は位数$(p^m)^{r^2}$未満の有限集合であり、仮定よりすべての$m \ge 1$で$\mathcal{I}_m \ne \emptyset$である。また$k \ge m$に対する射影$\pi_{k, m}\colon \mathbb{Z}/p^k\mathbb{Z} \to \mathbb{Z}/p^m\mathbb{Z}$は同時合同を保つため$\pi_{k, m}(\mathcal{I}_k) \subseteq \mathcal{I}_m$が成り立つ。

各$m \ge 1$を固定し、入れ子になった非空有限集合の列

$$
\mathcal{I}_m \supseteq \pi_{m+1, m}(\mathcal{I}_{m+1}) \supseteq \pi_{m+2, m}(\mathcal{I}_{m+2}) \supseteq \cdots
$$

を考えると、有限集合の真減少列は有限回しか続けられないからある番号$K(m) \ge m$以降はすべて等しくなり、共通部分$\mathcal{I}_m^\infty := \bigcap_{k \ge m} \pi_{k, m}(\mathcal{I}_k) = \pi_{K(m), m}(\mathcal{I}_{K(m)})$は空でない。さらに任意の$Q \in \mathcal{I}_m^\infty$に対し、十分大きい番号$k \ge \max(K(m), K(m+1)) + 1$をとるとある$R \in \mathcal{I}_k$で$\pi_{k, m}(R) = Q$となり、$Q' := \pi_{k, m+1}(R) \in \pi_{k, m+1}(\mathcal{I}_k) = \mathcal{I}_{m+1}^\infty$が$\pi_{m+1, m}(Q') = Q$を満たす。したがって写像$\pi_{m+1, m}\colon \mathcal{I}_{m+1}^\infty \to \mathcal{I}_m^\infty$は全射である。

そこで$P_1 \in \mathcal{I}_1^\infty$を$1$つ選び、$P_m \in \mathcal{I}_m^\infty$が決まるたびに全射性から$\pi_{m+1, m}(P_{m+1}) = P_m$を満たす$P_{m+1} \in \mathcal{I}_{m+1}^\infty$を帰納的に選ぶと、整合列$P := (P_m)_{m \ge 1} \in M_r(\mathbb{Z}_p)$が得られる。すべての$m \ge 1$で$(\det P)_m = \det P_m \in (\mathbb{Z}/p^m\mathbb{Z})^\times$ゆえ$\det P \in \mathbb{Z}_p^\times$、すなわち$P \in \mathrm{GL}_r(\mathbb{Z}_p)$であり、$2$つの行列等式はすべての成分$m \ge 1$で成立するから$M_r(\mathbb{Z}_p)$内で厳密に成り立つ。

**(2)** 任意の$L \in \operatorname{Gen}(L_0)$はすべての素数$p$で$L_0$と局所同型ゆえ、(1)(i)よりすべての素数$p \in \mathcal{P}$と$1 \le s \le d$で$H^{(s)}(L) \in M_r(\mathbb{Z}_{(p)})$である。既約分数の分母を割り切る素数$p$が$1$つでもあれば$\mathbb{Z}_{(p)}$に属さないため$\bigcap_{p \in \mathcal{P}} \mathbb{Z}_{(p)} = \mathbb{Z}$が成り立ち、よって$H^{(s)}(L) \in M_r(\mathbb{Z})$すなわち$c_0 h(L, L) \subseteq \mathcal{O}_E$および$B_{c_0}(L, L) \subseteq \mathbb{Z}$を得る。

さらに行列$G_{B_{c_0}}(L) = \sum_{s=1}^d \operatorname{Tr}_{E/\mathbb{Q}}(\omega_s) H^{(s)}(L)$に各素数$p$の局所同型$P \in \mathrm{GL}_r(\mathbb{Z}_p)$を適用すると、

$$
\begin{aligned}
P^{\mathsf{T}} G_{B_{c_0}}(L) P
&= \sum_{s=1}^d \operatorname{Tr}_{E/\mathbb{Q}}(\omega_s)\, P^{\mathsf{T}} H^{(s)}(L) P \\
&= \sum_{s=1}^d \operatorname{Tr}_{E/\mathbb{Q}}(\omega_s) H^{(s)}(L_0) \\
&= G_{B_{c_0}}(L_0)
\end{aligned}
$$

が$M_r(\mathbb{Z}_p)$で成り立ち、行列式をとれば$(\det P)^2 \det G_{B_{c_0}}(L) = \det G_{B_{c_0}}(L_0)$を得る。ここで$(\det P)^2 \in \mathbb{Z}_p^\times$は法$p$で零にならず、したがって任意の$m \ge 1$に対し$\det G_{B_{c_0}}(L_0)$が$p^m$で割り切れることと$\det G_{B_{c_0}}(L)$が$p^m$で割り切れることは同値になる。すなわちすべての素数$p \in \mathcal{P}$で$p$-進付値が$\nu_p(\det G_{B_{c_0}}(L)) = \nu_p(\det G_{B_{c_0}}(L_0))$と一致し、<!--ref:hermitian-lattices#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (2)より両行列式は正整数ゆえ、算術の基本定理（<!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->）によって$\det G_{B_{c_0}}(L) = \det G_{B_{c_0}}(L_0)$が従う。$\blacksquare$

<!--ref:hermitian-lattices#lem-45-3|補題 {n}.3-->[補題 45.3](#lem-45-3)<!--/ref--> (1)の逆向き($\Longleftarrow$)の証明では、各段階$m$で勝手に見つけた同型$P_m$をそのまま$P_{m+1}$へ持ち上げようとせず、先に「無限の未来まで延長できる解の共通部分$\mathcal{I}_m^\infty$」へ絞り込んだ。なぜなら、一般の合同方程式では途中の段階で行き止まりになる解が混ざり得る<!--mn:mn-45-5-->からであり、各$\mathcal{I}_m$が有限集合（有限分岐の木）であるおかげで必ず底まで伸びる枝が残るのである。

::: margin mn-45-5 | 行き止まりの例 | 途中の段階で行き止まりになる解が混ざり得る
たとえば素数$p = 2$で$x^2 \equiv 1 \pmod{2^m}$ではなく$x^2 \equiv 9 \pmod{2^m}$を考えると、法$8$の解のうち$x \equiv 1, 3, 5, 7 \pmod 8$の中で$16$を法として持ち上がるのは$3, 5$に限られ、$x \equiv 1$は$1^2 = 1 \not\equiv 9 \pmod{16}$と行き止まりになります。同様に法$p^m$の同時合同でも、$1$つ上の段階へ延長できない「偽の解」が含まれ得るため、全射な部分集合$\mathcal{I}_m^\infty$への絞り込みが不可欠です。
:::

<!--ref:hermitian-lattices#lem-45-3|補題 {n}.3-->[補題 45.3](#lem-45-3)<!--/ref--> (2)と<!--ref:hermitian-lattices#prop-45-2|命題 {n}.2-->[命題 45.2](#prop-45-2)<!--/ref-->を合わせれば、本節の主定理である固定された属および合同レベルにおける大域ユニタリ同型類の有限性が直ちに完成する。

<a id="thm-45-2"></a>
> **定理 45.2（固定された属と合同レベルにおける大域類集合の有限性）**
> $n$次元総正定値エルミート空間$(V, h)$と参照格子$L_0 \subset V$を固定する。
>
> 1. **属の類数の有限性**
>    大域ユニタリ群$\mathrm{U}(V, h)$は属$\operatorname{Gen}(L_0)$に写像$(g, L) \mapsto g(L)$で作用し、その商集合（大域同型類の集合）
>
>    $$
>    X_0 := \mathrm{U}(V, h) \backslash \operatorname{Gen}(L_0)
>    $$
>
>    は有限集合である。
> 2. **固定合同レベルの枠付き格子類の有限性**
>    正整数$N \in \mathbb{N}$（レベル）および有限自己同型群$\operatorname{Aut}_{\mathcal{O}_E}(L_0 / N L_0)$の任意の部分群$H_K$を固定する。各$L \in \operatorname{Gen}(L_0)$に対し、$\mathcal{O}_E$-加群同型$\eta\colon L_0 / N L_0 \xrightarrow{\sim} L / N L$の右$H_K$-同値類$[\eta] := \{\eta \circ \alpha : \alpha \in H_K\}$を組にした対$(L, [\eta])$全体の集合を$Y_K$とおく（とくに$H_K = \{1\}$が主合同レベル$N$、$H_K = \operatorname{Aut}_{\mathcal{O}_E}(L_0 / N L_0)$がレベルなし$Y_0 \cong \operatorname{Gen}(L_0)$に対応する）。このとき$g \in \mathrm{U}(V, h)$は$g \cdot (L, [\eta]) := (g(L), [\bar{g} \circ \eta])$（$\bar{g}\colon L/NL \xrightarrow{\sim} g(L)/N g(L)$は$g$の誘導同型）で$Y_K$に作用し、軌道集合
>
>    $$
>    X_K := \mathrm{U}(V, h) \backslash Y_K
>    $$
>
>    は有限集合である。さらに任意の代表元$y_i = (L_i, [\eta_i])$の安定化群$\Gamma_i := \operatorname{Stab}_{\mathrm{U}(V, h)}(y_i) = \{g \in \operatorname{Aut}(L_i) : [\bar{g} \circ \eta_i] = [\eta_i]\}$は有限群である。

**証明.** **(1)** 基準格子$L_0$に対して$c_0 h(L_0, L_0) \subseteq \mathcal{O}_E$なる$c_0 \in \mathbb{N}$と$\Delta := \det G_{B_{c_0}}(L_0) \in \mathbb{N}$を固定する。<!--ref:hermitian-lattices#lem-45-3|補題 {n}.3-->[補題 45.3](#lem-45-3)<!--/ref--> (2)よりすべての$L \in \operatorname{Gen}(L_0)$が$B_{c_0}(L, L) \subseteq \mathbb{Z}$および$\det G_{B_{c_0}}(L) = \Delta$を満たすから、<!--ref:hermitian-lattices#prop-45-2|命題 {n}.2-->[命題 45.2](#prop-45-2)<!--/ref-->によって$\operatorname{Gen}(L_0)$は抽象$\mathcal{O}_E$-エルミート同型類としては高々有限個の類に分かれる。

ここで同一空間$V$内の$2$つの格子$L, L' \subset V$の間に抽象$\mathcal{O}_E$-エルミート同型$\Phi\colon L \xrightarrow{\sim} L'$が存在したとすると、$L$と$L'$はそれぞれ$V$の$\mathbb{Q}$-基底を含むから$\Phi$は一意に$\mathbb{Q}$-線形全単射$g\colon V \to V$へ延長される（$g(\frac{a}{b} v) := \frac{a}{b}\Phi(v)$）。$\mathcal{O}_E$-線形性と$E = \mathbb{Q}\cdot\mathcal{O}_E$より$g$は$E$-線形同型であり、双線形性から$V \times V$上で$h(g(v), g(w)) = h(v, w)$を保つため$g \in \mathrm{U}(V, h)$かつ$g(L) = L'$となる。したがって$\mathrm{U}(V, h)$-軌道集合$X_0$の要素数は抽象同型類の個数以下であり、有限である。

**(2)** $X_0 = \{[L^{(1)}], \dots, [L^{(m_0)}]\}$の代表元を固定すると、任意の$(L, [\eta]) \in Y_K$は適当な$g \in \mathrm{U}(V, h)$で第$1$成分を$g(L) = L^{(j)}$へ移せる。固定された$L^{(j)}$に対し剰余加群$L^{(j)} / N L^{(j)} \cong (\mathbb{Z}/N\mathbb{Z})^r$は位数$N^r$の有限集合であるから、同型写像$\eta\colon L_0 / N L_0 \xrightarrow{\sim} L^{(j)} / N L^{(j)}$の候補（したがって$[\eta]$の候補）も高々有限個しかない。よって$X_K$は有限集合であり、安定化群$\Gamma_i$も$g(L_i) = L_i$より$\operatorname{Aut}(L_i)$の部分群ゆえ<!--ref:hermitian-lattices#prop-45-1|命題 {n}.1-->[命題 45.1](#prop-45-1)<!--/ref--> (3)から有限群である。$\blacksquare$

ここでレベルが付くことで自己同型群がどう縮むかを、$1$次元ガウス格子$L_0 = \mathbb{Z}[i] \subset \mathbb{Q}(i)$（$h(x, y) = \overline{x}y$）で計算してみよう。レベルなし（$N = 1$）では$\operatorname{Aut}(L_0) = \mathbb{Z}[i]^\times = \{\pm 1, \pm i\}$（位数$4$）である。ところが主合同レベル$N$（$H_K = \{1\}$）の安定化群$\Gamma(N) = \{u \in \mathbb{Z}[i]^\times : u - 1 \in N\mathbb{Z}[i]\}$を調べると、$N = 2$では$-1 - 1 = -2 \in 2\mathbb{Z}[i]$である一方$\pm i - 1 \notin 2\mathbb{Z}[i]$ゆえ$\Gamma(2) = \{\pm 1\}$（位数$2$）に半減し、さらに$N \ge 3$では$-1 - 1 = -2 \notin N\mathbb{Z}[i]$かつ$\pm i - 1 \notin N\mathbb{Z}[i]$ゆえ$\Gamma(N) = \{1\}$（位数$1$）となり、非自明な安定化元が完全に消える。

また高次元になると、属$\operatorname{Gen}(L_0)$の内部に局所的には区別できない複数の大域類が現れる<!--mn:mn-45-6-->ことがあり、しかもその大域類ごとに安定化群の位数$\#\operatorname{Aut}(L_i)$が食い違う。この食い違いこそが次節で扱う「軌道重み付き内積」の直接の起源である。

::: margin mn-45-6 | 2類に分かれる属の例 | 局所的には区別できない複数の大域類が現れる
たとえば$V = \mathbb{Q}(i)^2$の$h_1(x, y) = \overline{x_1}y_1 + 5\overline{x_2}y_2$（行列$H_1 = \operatorname{diag}(1, 5)$）では、標準格子$L_1 = \mathbb{Z}[i]^2$と同じ属に非対角行列$H_2 = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$に対応する格子$L_2$が属しますが、両者は大域的には非同型で、しかも$\#\operatorname{Aut}(L_1) = 16$、$\#\operatorname{Aut}(L_2) = 8$と対称性の個数が異なります（<!--ex:hermitian-lattices#exr-45-3|問題 {n}.3-->[問題 45.3](../exercises/ex45.md#exr-45-3)<!--/ex-->で手計算します）。
:::

---

<a id="sec-45-4"></a>
## §45.4 軌道重みと固定レベル・重みの有限次元保型形式空間

::: prereq
### 有限群の部分群とラグランジュの定理 | <!--ref:dirichlet-characters#lem-37-1|第{n}章 §{n}.1 補題 {n}.1-->[第37章 §37.1 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->
有限群の部分群の位数による分割と指数$[G : H] = \#G / \#H$の公式。

### ガウス整数の単元と二平方和の数え上げ | <!--ref:dedekind-hecke#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](../outline.md#ch-dedekind-hecke)<!--/ref-->
単元群の位数$4$で割ってイデアルと格子点の個数を換算する原理。

### 固定された属とレベルの有限類集合と安定化群 | <!--ref:hermitian-lattices#prop-45-1|§{n}.1 命題 {n}.1-->[§45.1 命題 45.1](#prop-45-1)<!--/ref-->・<!--ref:hermitian-lattices#thm-45-2|§{n}.3 定理 {n}.2-->[§45.3 定理 45.2](#thm-45-2)<!--/ref-->
固定レベルでの有限軌道集合$X_K$と、レベルを保つ有限安定化群$\Gamma_i$。
:::

<!--ref:hermitian-lattices#thm-45-2|定理 {n}.2-->[定理 45.2](#thm-45-2)<!--/ref-->によって、総正定値空間と固定レベルの舞台の上では、格子の同型類$X_K = \{[y_1], \dots, [y_m]\}$が有限集合になり、各類の自己同型群$\Gamma_i$も有限群になることが確立された。では、この有限個の類の上に定義される「保型形式の空間」と「内積」には、なぜ各類への単純和$\sum_{i=1}^m$や単純平均$\frac{1}{m}\sum_{i=1}^m$ではなく、**$1/\#\Gamma_i$（レベル付きでは$[K_0 : K]^{-1}/\#\Gamma_i$）という重み**が現れるのだろうか。

その正体は群作用における軌道と安定化群の基本関係にあるので、まず有限群$\Gamma$（必ずしも可換でない）が有限集合$Y$に左から作用している状況を考えよう。任意の点$y \in Y$の軌道$\Gamma \cdot y := \{\gamma \cdot y : \gamma \in \Gamma\}$と安定化群$\Gamma_y := \{\gamma \in \Gamma : \gamma \cdot y = y\} \le \Gamma$に対し、写像$\gamma \Gamma_y \mapsto \gamma \cdot y$は左剰余類集合$\Gamma / \Gamma_y$から軌道$\Gamma \cdot y$への全単射を与える（$\gamma_1 \cdot y = \gamma_2 \cdot y \iff \gamma_2^{-1}\gamma_1 \in \Gamma_y$）。よって<!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->と同じ左剰余類分割により、各軌道のサイズは$\#(\Gamma \cdot y) = [\Gamma : \Gamma_y] = \#\Gamma / \#\Gamma_y$となる。

したがって軌道分解$Y = \bigsqcup_{i=1}^m \Gamma \cdot y_i$（$\Gamma_i := \Gamma_{y_i}$）のもとで、$\Gamma$-不変な関数$f_1, f_2\colon Y \to \mathbb{C}$の平均和を「自由軌道（$\#\Gamma_i = 1$）の寄与が$1$になるように」$\#\Gamma$で割って集計すると、

$$
\begin{aligned}
\frac{1}{\#\Gamma}\sum_{y \in Y} \overline{f_1(y)}\,f_2(y)
&= \frac{1}{\#\Gamma}\sum_{i=1}^m \#(\Gamma \cdot y_i)\,\overline{f_1(y_i)}\,f_2(y_i) \\
&= \sum_{i=1}^m \frac{1}{\#\Gamma_i}\,\overline{f_1(y_i)}\,f_2(y_i)
\end{aligned}
$$

となり、自然に重み$1/\#\Gamma_i$が湧き出す。

さらに「レベル$K$を基準レベル$K_0$（$\operatorname{vol}(K_0) = 1$）から細分したときの係数$[K_0 : K]^{-1}$」がどこから来るのかも、有限群の二重剰余類モデルで見抜くことができる。有限群$G$、左から作用する部分群$\Gamma \le G$、基準となる部分群$K_0 \le G$、および細分したレベル部分群$K \le K_0$（指数$[K_0 : K] = \#K_0 / \#K$）をとろう。右剰余類集合$Y_K := G / K$への$\Gamma$の左作用の軌道は二重剰余類$X_K = \Gamma \backslash G / K = \{\Gamma g_1 K, \dots, \Gamma g_m K\}$である。

このとき点$y_i = g_i K \in Y_K$の安定化群は$\Gamma_i = \{\gamma \in \Gamma : \gamma g_i K = g_i K\} = \Gamma \cap g_i K g_i^{-1}$であり、軌道$Y_K$内での大きさは$\#(\Gamma \cdot y_i) = \#\Gamma / \#\Gamma_i$、ゆえに$G$内の二重剰余類$\Gamma g_i K$自体は$\#(\Gamma g_i K) = \frac{\#\Gamma}{\#\Gamma_i}\#K$個の元を含む。もし$G$上の「レベルに依存しない$\Gamma$-不変な和」$\frac{1}{\#\Gamma \cdot \#K_0}\sum_{g \in G} \overline{f_1(g)}\,f_2(g)$（$K_0$-右不変関数の全体積が$\operatorname{vol}(K_0) = 1$になる正規化）を計算すれば、

$$
\begin{aligned}
\frac{1}{\#\Gamma \cdot \#K_0}\sum_{g \in G} \overline{f_1(g)}\,f_2(g)
&= \frac{1}{\#\Gamma \cdot \#K_0}\sum_{i=1}^m \left(\frac{\#\Gamma}{\#\Gamma_i}\#K\right)\overline{f_1(g_i)}\,f_2(g_i) \\
&= \sum_{i=1}^m \frac{[K_0 : K]^{-1}}{\#\Gamma_i}\,\overline{f_1(g_i)}\,f_2(g_i)
\end{aligned}
$$

となる。つまり$K_0$上で定義された関数をより細かいレベル$K \subseteq K_0$の空間へ持ち上げても、係数$[K_0 : K]^{-1} = \#K / \#K_0$が細分に伴う重複度$[K_0 : K]$（正確には$1$つの$K_0$-軌道がいくつもの$K$-軌道へ割れる倍率）を相殺するため、内積の値がレベル$K$の選び方に依らず一定に保たれるのである。

この重み付き内積の計算感覚を掴むため、実際の格子属とは別の**有限群の計算標本**（格子属そのものと混同してはならない）で手計算してみよう。集合$Y = \{0, 1\}^3$（長さ$3$の$2$進列、全$8$個）に$3$次対称群$\Gamma = S_3$（位数$6$）が成分の並べ替えで作用する場合を考える。$1$の個数$j \in \{0, 1, 2, 3\}$が$4$個の軌道を定め、各代表元と軌道サイズ・安定化群$\Gamma_j$の位数は次の表の通りになる。

| 軌道$j$ | 代表元$y_j$ | 軌道サイズ$\#(S_3 \cdot y_j)$ | 安定化群$\Gamma_j$ | 位数$\#\Gamma_j$ | 重み$1/\#\Gamma_j$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $j = 0$ | $(0, 0, 0)$ | $1$ | $S_3$ | $6$ | $1/6$ |
| $j = 1$ | $(1, 0, 0)$ | $3$ | $\{\mathrm{id}, (2\;3)\}$ | $2$ | $1/2$ |
| $j = 2$ | $(1, 1, 0)$ | $3$ | $\{\mathrm{id}, (1\;2)\}$ | $2$ | $1/2$ |
| $j = 3$ | $(1, 1, 1)$ | $1$ | $S_3$ | $6$ | $1/6$ |

ここで全点で値$1$をとる定数関数$\mathbf{1}(y) = 1$の重み付き自己内積を計算すると、

$$
\begin{aligned}
\langle \mathbf{1}, \mathbf{1}\rangle
&= \sum_{j=0}^3 \frac{1}{\#\Gamma_j}\cdot 1^2 \\
&= \frac{1}{6} + \frac{1}{2} + \frac{1}{2} + \frac{1}{6} \\
&= \frac{4}{3} = \frac{8}{6} = \frac{\#Y}{\#S_3}
\end{aligned}
$$

となる。これは軌道の個数$4$でも確率平均の$1$でもなく、**対称性の少ない軌道（$j = 1, 2$）ほど重い比重で数えられる**という、群商の体積ならではの数値$\frac{4}{3}$である。

では、重み（係数表現$W$）が入る一般の場合を含めて、固定レベル・固定重みにおける有限次元保型形式空間とその内積を正式に定義しよう。

<a id="def-45-4"></a>
> **定義 45.4（固定レベル・固定重みの有限次元同変関数空間と質量重み付き内積）**
> 群$\Gamma$が集合$Y_K$に左から作用し、軌道集合$X_K := \Gamma \backslash Y_K = \{[y_1], \dots, [y_m]\}$が有限集合であって、各代表元$y_i \in Y_K$の安定化群$\Gamma_i := \operatorname{Stab}_\Gamma(y_i)$が有限群であるとする（とくに<!--ref:hermitian-lattices#thm-45-2|定理 {n}.2-->[定理 45.2](#thm-45-2)<!--/ref-->の総正定値エルミート格子類$Y_K$と$\Gamma = \mathrm{U}(V, h)$、あるいは上の有限群二重剰余類モデル$Y_K = G/K$）。
>
> また有限次元複素エルミート内積空間$(W, \langle\cdot, \cdot\rangle_W)$（第$1$変数共役線形・第$2$変数線形）と、内積を保つ群準同型（ユニタリ表現、**重み表現**）$\rho_W\colon \Gamma \to \mathrm{U}(W)$を固定する。このとき、**重み$\rho_W$・レベル$Y_K$の同変関数（有限次元保型形式）の空間**を
>
> $$
> \mathcal{A}(Y_K; W) := \bigl\{f\colon Y_K \to W : \forall \gamma \in \Gamma,\ \forall y \in Y_K,\ f(\gamma \cdot y) = \rho_W(\gamma) f(y)\bigr\}
> $$
>
> と定め、固定された正の正規化定数$[K_0 : K] \in \mathbb{N}$（基準レベル$K_0$に対し$\operatorname{vol}(K_0) = 1$とするレベル指数）のもとで、$f_1, f_2 \in \mathcal{A}(Y_K; W)$の**質量重み付き内積**を
>
> $$
> \langle f_1, f_2\rangle_K := \sum_{i=1}^m \frac{[K_0 : K]^{-1}}{\#\Gamma_i}\,\bigl\langle f_1(y_i), f_2(y_i)\bigr\rangle_W
> $$
>
> で定義する。

上の<!--ref:hermitian-lattices#def-45-4|定義 {n}.4-->[定義 45.4](#def-45-4)<!--/ref-->の空間$\mathcal{A}(Y_K; W)$は、なぜ有限次元ベクトル空間として書き下せるのか、そして重みが自明なときと非自明なときで次元がどう変わるのかを、次の定理で完全に証明する。

<a id="thm-45-3"></a>
> **定理 45.3（同変関数空間の有限次元直和分解と質量重み付き内積の良定義性）**
> <!--ref:hermitian-lattices#def-45-4|定義 {n}.4-->[定義 45.4](#def-45-4)<!--/ref-->の設定のもとで次が成り立つ。
>
> 1. **有限次元直和分解と自明重みの特別場合**
>    代表元の組$(y_1, \dots, y_m)$における評価写像$\mathrm{ev}(f) := \bigl(f(y_1), \dots, f(y_m)\bigr)$は、$\mathbb{C}$-線形同型
>
>    $$
>    \mathcal{A}(Y_K; W) \xrightarrow{\;\sim\;} \bigoplus_{i=1}^m W^{\Gamma_i}
>    $$
>
>    を与える。ただし$W^{\Gamma_i} := \{w \in W : \forall \gamma \in \Gamma_i,\ \rho_W(\gamma)w = w\}$は安定化群$\Gamma_i$の不変部分空間である。したがって$\mathcal{A}(Y_K; W)$は有限次元（次元$\sum_{i=1}^m \dim_{\mathbb{C}} W^{\Gamma_i} < \infty$）であり、とくに重み表現が自明な$1$次元空間$W = \mathbb{C}$（$\rho_W(\gamma) = \mathrm{id}_{\mathbb{C}}$）の場合に限り$\mathcal{A}(Y_K; \mathbb{C})$は$X_K$上の複素数値関数全体$\mathbb{C}^{X_K}$（次元$m = \#X_K$）に一致する（第VII部のテータリフト鎖で第$k$段の固定レベルを添字$k$で区別するときはそれぞれ$X_k$および$\mathbb{C}^{X_k}$と記す）。
> 2. **内積の良定義性と正定値性**
>    質量重み付き内積$\langle f_1, f_2\rangle_K$は各軌道の代表元$y_i$の選び方に依らず一意に定まり、$\mathcal{A}(Y_K; W)$上の正定値エルミート内積をなす。さらに有限群二重剰余類モデル$Y_K = G/K$（$K \le K_0 \le G$）において、$K_0$-右不変な関数を$G/K$へ引き戻しても内積の値は不変である。

**証明.** **(1)** 任意の$f \in \mathcal{A}(Y_K; W)$と$\gamma \in \Gamma_i$に対し、$\gamma \cdot y_i = y_i$ゆえ$\rho_W(\gamma)f(y_i) = f(\gamma \cdot y_i) = f(y_i)$となり、$f(y_i) \in W^{\Gamma_i}$である。よって$\mathrm{ev}\colon \mathcal{A}(Y_K; W) \to \bigoplus_{i=1}^m W^{\Gamma_i}$は良定義な$\mathbb{C}$-線形写像である。

単射性を示す。$\mathrm{ev}(f) = (0, \dots, 0)$ならば任意の$y \in Y_K$に対しある$i$と$\gamma \in \Gamma$で$y = \gamma \cdot y_i$と書けるから、$f(y) = \rho_W(\gamma)f(y_i) = \rho_W(\gamma)0 = 0$、すなわち$f = 0$となる。

全射性を示す。$(w_1, \dots, w_m) \in \bigoplus_{i=1}^m W^{\Gamma_i}$に対し、各$y \in Y_K$を$y = \gamma \cdot y_i$（$i$は一意、$\gamma \in \Gamma$）と表して$f(y) := \rho_W(\gamma) w_i$と定義したいが、もし$\gamma \cdot y_i = \gamma' \cdot y_i$なら$\gamma^{-1}\gamma' \in \Gamma_i$ゆえ$\rho_W(\gamma^{-1}\gamma') w_i = w_i$、すなわち$\rho_W(\gamma')w_i = \rho_W(\gamma)w_i$となり、$f(y)$は表示に依らず良定義である。さらに任意の$\delta \in \Gamma$と$y = \gamma \cdot y_i$について$f(\delta \cdot y) = f((\delta\gamma)\cdot y_i) = \rho_W(\delta\gamma)w_i = \rho_W(\delta)f(y)$ゆえ$f \in \mathcal{A}(Y_K; W)$であり、$\mathrm{ev}(f) = (w_1, \dots, w_m)$を満たす。

とくに自明重み$W = \mathbb{C}$では$W^{\Gamma_i} = \mathbb{C}$ゆえ$\mathbb{C}^m \cong \mathbb{C}^{X_K}$を得る。

**(2)** 同じ軌道内の別の代表元$y'_i = \gamma \cdot y_i$（$\gamma \in \Gamma$）を選ぶと、安定化群は$\Gamma'_i = \gamma \Gamma_i \gamma^{-1}$となり共役変換で位数が等しく（$\#\Gamma'_i = \#\Gamma_i$）、さらに$\rho_W(\gamma) \in \mathrm{U}(W)$が$W$上の内積を保つため、

$$
\begin{aligned}
\bigl\langle f_1(y'_i), f_2(y'_i)\bigr\rangle_W
&= \bigl\langle \rho_W(\gamma) f_1(y_i), \rho_W(\gamma) f_2(y_i)\bigr\rangle_W \\
&= \bigl\langle f_1(y_i), f_2(y_i)\bigr\rangle_W
\end{aligned}
$$

が成り立つため、和は代表元の選び方に依らない。

各重み$[K_0 : K]^{-1}/\#\Gamma_i > 0$と$\langle\cdot,\cdot\rangle_W$の正定値性から$\langle f, f\rangle_K \ge 0$であり、$\langle f, f\rangle_K = 0 \iff \forall i,\ f(y_i) = 0 \iff f = 0$（(1)の単射性）が従う。また二重剰余類モデル$Y_K = G/K$（$K \le K_0$）で$f_1, f_2$が$K_0$-右不変なら、本節冒頭で導いた通りいずれのレベルでも等式$\langle f_1, f_2\rangle_K = \frac{1}{\#\Gamma \cdot \#K_0}\sum_{g \in G} \langle f_1(g), f_2(g)\rangle_W = \langle f_1, f_2\rangle_{K_0}$へ帰着する。$\blacksquare$

ここで重要な対比として、重み$W$が非自明なとき$\mathcal{A}(Y_K; W)$の次元が軌道数$\#X_K$より真に小さくなり得ることを強調しておこう。たとえば先ほどの$S_3$の$\{0, 1\}^3$への作用で、係数空間に$2$次元表現$W = \{(u, v, w) \in \mathbb{C}^3 : u + v + w = 0\}$（成分の並べ替え作用）をとると、$j = 0, 3$では$\Gamma_j = S_3$による固定空間が$W^{S_3} = \{0\}$（次元$0$）へ潰れ、$j = 1, 2$では固定空間の次元が各$1$となるため、全体の空間$\mathcal{A}(Y; W)$は軌道数$4$ではなく$0 + 1 + 1 + 0 = 2$次元になる（<!--ex:hermitian-lattices#exr-45-4|問題 {n}.4-->[問題 45.4](../exercises/ex45.md#exr-45-4)<!--/ex-->で基底と内積をすべて手計算する）。

また「総定値ユニタリ群上の保型形式」という言葉について読者が陥りやすい$2$つの誤解を切り分けておくと、第$1$に、レベルと重みを両方固定して初めて有限次元になる<!--mn:mn-45-7-->。もし固定されたレベルの空間にとどまらず、任意の開コンパクトレベル$K$や任意の有限次元表現$W$を動かした「滑らかな代数的保型形式の全体」を考えれば、レベルを深くするたびに類数$\#X_K$が増大していくため空間自体は無限次元になる。私たちが第VII部で使うのは、各ステップでレベル$K$と重み$W$を固定した有限次元部分空間$\mathcal{A}(Y_K; W)$（自明重みでは$\mathbb{C}^{X_K}$、第$k$段の記法では$\mathbb{C}^{X_k}$）である。

::: margin mn-45-7 | 無限次元空間との区別 | レベルと重みを両方固定して初めて有限次元になる
<!--ref:hermitian-lattices#thm-45-2|定理 {n}.2-->[定理 45.2](#thm-45-2)<!--/ref--> (2)でレベル$N$の格子類が有限個になったのと同様に、レベル$N$を大きくすれば一般には類数$m = \#X_K$も大きくなります。したがって全レベルの和集合をとった滑らかな保型形式の空間は無限次元であり、有限次元の線形代数として扱えるのは常に「固定したレベル$K$と固定した有限次元重み表現$W$」の下での空間です。
:::

第$2$に、先ほどの有限群二重剰余類モデル$G$から、無限位相群であるアデール群の二重剰余類の有限性を無条件に結論してはならない。本書が<!--ref:hermitian-lattices#thm-45-2|定理 {n}.2-->[定理 45.2](#thm-45-2)<!--/ref-->で自足的に証明したのは、総正定値エルミート空間$(V, h)$において固定された属$\operatorname{Gen}(L_0)$と固定レベル$N$の格子類$X_K$および安定化群$\Gamma_i$の有限性である（格子類の集合とアデール二重剰余類$G(F) \backslash G(\mathbb{A}_{F, f}) / K$の対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.4 で解説する）。一方、アルポゲらの原版[`[Alp26]`](../references/bibliography.md#bib-alp26)を再構成したサーナウらの短縮版Lean 4証明[`[Ser26]`](../references/bibliography.md#bib-ser26)（および解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）では、開コンパクト部分群$K$に対するアデール二重剰余類の有限性と安定化群の有限性を総定値群に対する構造的入力（数学的にはボレルの算術商有限性定理【引用】等に対応する仮定）として与えたうえで、二重剰余類の有限和として内積を記述する形式化<!--mn:mn-45-8-->を行っている。

::: margin mn-45-8 | 短縮版Lean形式化との対応 | 二重剰余類の有限和として内積を記述する形式化
短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)のアデール保型形式モジュール（滑らかな代数的形式モジュールおよび$p$-進ゲージモジュール）では、固定された開コンパクト部分群$K$と重み表現のもとでの類和`New.classSum`、ヘッケ類和モジュールにおける基準体積$\operatorname{vol}(K_0) = 1$での積分と重み付き類和$[K_0 : K]^{-1}/\#\Gamma_i$の等式`classIntegral_eq_inv_smul_classSum`、および固定レベル$K$で揃えた滑らかな代数的保型形式の内積評価`smoothPairing_apply`が、まさに<!--ref:hermitian-lattices#thm-45-3|定理 {n}.3-->[定理 45.3](#thm-45-3)<!--/ref-->の有限和として定式化されています。
:::

::: tip ここを覚えておこう（後の章への伏線）：有限次元内積空間の上でテータ核を動かす
本章では、$V$内の有限生成$\mathcal{O}_E$-格子$L$の$\mathbb{Z}$-自由性（$L \cong \mathbb{Z}^r$）を証明し、$h$を第$2$変数線形と定めて$\mathbb{Z}[i]^2$上で随伴作用素と$2$種類の双対格子（$L^\vee$と$L^{\vee, B}$の$2$倍のずれ）を手計算しました。

さらに<!--ref:hermitian-lattices#sec-45-2|§{n}.2-->[§45.2](#sec-45-2)<!--/ref-->で正定値整対称形式とエルミート格子の類数有限性を、<!--ref:hermitian-lattices#sec-45-3|§{n}.3-->[§45.3](#sec-45-3)<!--/ref-->で固定属・固定レベル$X_K$の有限性と安定化群$\Gamma_i$の有限性を確立し、<!--ref:hermitian-lattices#sec-45-4|§{n}.4-->[§45.4](#sec-45-4)<!--/ref-->で軌道・安定化群から質量重み$[K_0 : K]^{-1}/\#\Gamma_i$付きの有限次元保型形式空間$\mathcal{A}(Y_K; W) \cong \bigoplus_{i=1}^m W^{\Gamma_i}$を導きました。

次章（<!--ch:lattice-theta-poincare-->[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->）では、<!--ref:hermitian-lattices#sec-45-1|§{n}.1-->[§45.1](#sec-45-1)<!--/ref-->で見たエルミート双対$L^\vee$とトレース双対$L^{\vee, B}$の区別を活かして多次元ポアソン和公式と格子テータ級数の変換法則を導き、さらに本章の有限次元内積空間$\mathbb{C}^{X_K}$上で特定の成分を内積によって抜き出す「探針」（ポアンカレ級数）を整えます。それらが第VII部（<!--ch:theta-lifts..main-inequality-->[第49章](../outline.md#ch-theta-lifts)〜[第52章](../outline.md#ch-main-inequality)<!--/ch-->）の有限次元線形写像としての二本のテータリフト鎖とグラム行列式比較の直接の舞台になります。
:::

---

<a id="sec-45-5"></a>
## §45.5 演習問題

---

<a id="col-45-01"></a>
::: info 章末余白コラム：ガウスの2次形式の類数からジーゲル1935年の質量公式へ
- **ガウスの2元2次形式の類数と属の分類**
  同じ局所条件（すべての法$p^m$での合同条件）を満たす格子たちの集まりが、大域的には有限個の異なる同型類（類数）に分裂し、しかも各類の対称性$\#\operatorname{Aut}(L_i)$の逆数を重みに取って足し合わせるという発想の原点は、19世紀初頭のガウスの整数論に遡る。ガウスは1801年の著書『整数論研究』で、整係数$2$元$2$次形式$ax^2 + bxy + cy^2$を$\mathrm{SL}_2(\mathbb{Z})$や$\mathrm{GL}_2(\mathbb{Z})$の変換で分類し、定まった判別式に対して同値類が有限個であることと、剰余の指標で区別できない類同士を「属」として束ねる理論を確立した（[`[DirHist]`](../references/bibliography.md#bib-dirhist), [`[Gau1811]`](../references/bibliography.md#bib-gau1811)）。

- **ジーゲル1935年の質量公式とエルミート版との歴史的区別**
  しかし、単一の類$L_i$が整数$n$を何通り表すかという表現個数は類ごとに複雑に揺らぐ一方、属全体にわたって各類を自己同型群の位数の逆数$1/\#\operatorname{Aut}(L_i)$で重み付けして平均をとると、表現個数の平均や重みの総和（**質量**）が各素点における局所的な解の個数（局所密度）の積だけで書き表せることが20世紀に明らかになった。ジーゲルは1935年の論文（[`[Sie1935]`](../references/bibliography.md#bib-sie1935)）において、正定値に限らない**有理数体上の対称$2$次形式（直交群の枠組み）**に対する表現数の理論と質量公式を確立した。

  ここで歴史的出典として区別しておきたいのは、1935年のジーゲルの論文が対象としたのはあくまで**有理数体上の対称$2$次形式**であり、同年の論文自体がCM体上のエルミート格子や総定値ユニタリ群版の質量公式までを含んでいたわけではないという点である。エルミート形式や一般の代数群・ユニタリ群上のテータ対応および質量公式への拡張は、20世紀中盤以降のヴェイユや**スティーヴン・ラリス**（Stephen Rallis）らによる現代的定式化の中で整備されていった。そして2026年の証明（[`[Alp26]`](../references/bibliography.md#bib-alp26), [`[Ser26]`](../references/bibliography.md#bib-ser26), [`[Rub26]`](../references/bibliography.md#bib-rub26)）では、総質量の閉じた値そのものではなく、本章で導いた$[K_0 : K]^{-1}/\#\Gamma_i$の重み付き有限次元内積空間の上でテータリフトとポアンカレ探針を動かし、グラム行列式を評価する点が中心役割を果たす。
:::
