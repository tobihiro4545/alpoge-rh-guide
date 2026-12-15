# 第<!--chnum:algebraic-automorphic-forms-->49<!--/chnum-->章 総定値ユニタリ群上の代数的保型形式——対称性と重み付き内積

<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->ではガウス整数環$\mathbb{Z}[i]$上に、すべての素数$p$で局所同型でありながら大域的には同型でない$2$つのエルミート格子$L_1, L_2$（グラム行列$H_1 = \operatorname{diag}(1, 5)$と$H_2 = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$）を構成し、同じ属の類数が有限個に収まることを示した。

このたった$2$個の格子類に複素数の組$(2, -1)$を割り当て、それぞれの自己同型群の位数$16$と$8$で割って<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->の格子テータ級数を組み合わせた関数$\frac{1}{8}(\theta_{L_1}(\tau) - \theta_{L_2}(\tau))$を作ると、定数項が消えて$\frac{1}{2}e(\tau) + \cdots$となり、さらに上半平面$\mathbb{H}$上で重さ$2$の反転則$\tau \mapsto -\frac{1}{20\tau}$を満たす。

なぜ$2$点集合の上の数列を重み付きで足しただけの対象が、<!--ch:modular-forms-theta-->[第46章](./ch46-lattice-theta-and-modular-forms.md)<!--/ch-->〜<!--ch:lattice-theta-poincare-->[第47章](./ch47-lattice-theta-and-poincare-series.md)<!--/ch-->のモジュラー形式のような対称性をもつのか。そして、すべての実素点で正定値なユニタリ群の上では、連続的な上半平面$\mathbb{H}$の代わりに何が保型形式の舞台になり、どのような重み付き内積が入るのか。本章は第VII部の総括として総定値ユニタリ群上の**代数的保型形式**の空間と質量重み付き内積を構築し、古典的モジュラー形式との違いとつながりを具体例で確かめる。

---

<a id="sec-49-1"></a>
## §49.1 総定値ユニタリ群

::: prereq
### CM体と内在的複素共役 | <!--ref:cm-fields-inert-primes#def-43-3|第{n}章 §{n}.3 定義 {n}.3-->[第43章 §43.3 定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->
総実体$F = E^+$上の総虚$2$次拡大としてのCM体$E$と、すべての複素埋め込みで複素共役に一致する内在的複素共役$\tau_E$。

### 総正定値エルミート空間とユニタリ群・$\mathcal{O}_E$-格子 | <!--ref:hermitian-lattices#def-48-1|第{n}章 定義 {n}.1-->[第48章 定義 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-1)<!--/ref-->・<!--ref:hermitian-lattices#def-48-2|定義 {n}.2-->[定義 48.2](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-2)<!--/ref-->
第$1$変数$\tau_E$-反線形・第$2$変数$E$-線形の総正定値エルミート形式$h$、ユニタリ群$\mathrm{U}(V)$、および$\mathcal{O}_E$-格子の等長同型と自己同型群$\operatorname{Aut}(L)$。

### $p$進整数環$\mathbb{Z}_p$と局所同型・格子の属・合同レベル構造 | <!--ref:hermitian-lattices#def-48-3|第{n}章 定義 {n}.3-->[第48章 定義 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-3)<!--/ref-->・<!--ref:hermitian-lattices#def-48-4|定義 {n}.4-->[定義 48.4](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-4)<!--/ref-->
$p$進整数環$\mathbb{Z}_p$と$\mathrm{GL}_r(\mathbb{Z}_p)$、全素数での局所同型で定まる格子の属、および法$N$の合同レベル構造。

### 自己同型群の有限性と固定属・固定レベルの類数有限性 | <!--ref:hermitian-lattices#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-2)<!--/ref-->・<!--ref:hermitian-lattices#thm-48-3|定理 {n}.3-->[定理 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-3)<!--/ref-->
局所同型の合同特徴づけと属の不変量、各$\mathcal{O}_E$-格子の自己同型群$\operatorname{Aut}(L)$の有限性、および固定属・固定合同レベルの類数有限性。
:::

### 実素点のコンパクト性と固定した空間のユニタリ群

<!--ref:cm-fields-inert-primes#def-43-3|第{n}章 定義 {n}.3-->[第43章 定義 43.3](./ch43-cm-fields-and-inert-primes.md#def-43-3)<!--/ref-->および<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->のCM体$E$とその最大総実部分体$F := E^+$（$[F : \mathbb{Q}] = d \ge 1,\ [E : F] = 2$）、内在的複素共役$\tau_E$を固定する。この上で、<!--ref:hermitian-lattices#def-48-1|第{n}章 定義 {n}.1-->[第48章 定義 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-1)<!--/ref-->に従い、有限次元$E$-ベクトル空間$V$（$\dim_E V = r \ge 1$）と総正定値エルミート形式$h\colon V \times V \to E$（第$1$変数$\tau_E$-反線形・第$2$変数$E$-線形）を$1$つ固定しよう。

同じ属に属する$\mathcal{O}_E$-格子$L \subset V$は、すべてこの単一のエルミート空間$(V, h)$の部分格子として実現できる。すると各格子の自己同型群$\operatorname{Aut}(L) = \{\gamma \in \mathrm{U}(V)(F) : \gamma(L) = L\}$がすべて同じ大域ユニタリ群$G(F) := \mathrm{U}(V)(F)$の部分群になり、異なる格子類の間に同一の重み表現を載せられる。

では、この群$G$の「実素点」はどのような形をしているだろうか。不定値対称行列$J_{1, 1} = \operatorname{diag}(1, -1)$を保つ実ローレンツ群では、双曲回転行列$\begin{pmatrix} \cosh t & \sinh t \\ \sinh t & \cosh t \end{pmatrix}$（$t \in \mathbb{R}$）の成分が$t \to \infty$で限りなく大きくなるように、群自体が非有界（非コンパクト）である。同様に、<!--ch:modular-forms-theta-->[第46章](./ch46-lattice-theta-and-modular-forms.md)<!--/ch-->で扱った$\mathrm{SL}_2(\mathbb{R})$も非コンパクトであるため、極大コンパクト部分群$\mathrm{SO}(2)$で割った商$\mathrm{SL}_2(\mathbb{R})/\mathrm{SO}(2) \cong \mathbb{H}$として$2$次元の上半平面が現れた。

これに対し、総正定値エルミート空間$(V, h)$のユニタリ群では、すべての実埋め込み$\sigma\colon F \hookrightarrow \mathbb{R}$に対して形式$h$が正定値となるため、実素点上のユニタリ群はすべての実埋め込みで有界閉集合になる<!--mn:mn-49-1-->。

::: margin mn-49-1 | コンパクト群と対称領域の退化 | すべての実埋め込みで有界閉集合になる
非コンパクト群$\mathrm{SL}_2(\mathbb{R})$では極大コンパクト部分群$\mathrm{SO}(2)$による商が上半平面$\mathbb{H}$になりますが、実素点の群自体がコンパクトな$\mathrm{U}(r)$では極大コンパクト部分群が群全体と一致し、連続的な対称領域は$1$点に退化します。その代わりに有限アデール側の離散的な二重剰余類集合$X_K$が算術の舞台になります。
:::

### 合同レベル模型の整理と有限アデール群を導入する理由

実素点に連続的な自由度が残らないならば、保型形式の変数はどこへ移るのか。その手掛かりは、すでに<!--ref:hermitian-lattices#def-48-4|第{n}章 定義 {n}.4-->[第48章 定義 48.4](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-4)<!--/ref-->と<!--ref:hermitian-lattices#thm-48-3|定理 {n}.3-->[定理 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-3)<!--/ref-->に現れていた。基準となる$\mathcal{O}_E$-格子$L_0 \subset V$の属$\operatorname{Gen}(L_0)$に属する格子$L \subset V$と、法$N \in \mathbb{N}$の合同レベル構造$\eta\colon L/NL \xrightarrow{\sim} L_0/NL_0$の組$(L, \eta)$に対して、$G(F)$は左から

$$
\gamma \cdot (L, \eta) := \bigl(\gamma(L),\ \eta \circ \gamma^{-1}\bigr)
$$

と作用する。組$(L, \eta)$の$G(F)$-安定化群は$\Gamma_{(L, \eta)} = \{\gamma \in \operatorname{Aut}(L) : \gamma \equiv \operatorname{id}_L \pmod{NL}\} \subseteq \operatorname{Aut}(L)$であり、<!--ref:hermitian-lattices#thm-48-3|第{n}章 定理 {n}.3-->[第48章 定理 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-3)<!--/ref-->は各安定化群が有限群かつ同型類全体の集合も有限であることを保証していた。

ただしここで$1$つ慎重に見分けるべき点がある。<!--ref:hermitian-lattices#def-48-4|第{n}章 定義 {n}.4-->[第48章 定義 48.4](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-4)<!--/ref-->で定めた合同レベル構造の集合$\Sigma_N(L)$は、有理トレース・$\mathcal{O}_E$-作用・エルミート座標を法$N$で保つすべての同型$\eta$を集めているため、分岐素数や小さな法$N$では個々の$\eta$が$p$進完備化上の局所等長写像へ持ち上がるとは限らない<!--mn:mn-49-2-->。そのため、すべての$\eta$を許した組$(L, \eta)$の同型類集合が、そのまま単一の群の二重剰余類集合と一致するわけではない。

::: margin mn-49-2 | 合同レベル構造と二重剰余類の差異 | 局所等長写像へ持ち上がるとは限らない
<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->では類数有限性を初等的に示すため、法$N$の座標条件を満たす同型$\eta$をすべて含めました。一方、有限アデール群の二重剰余類$G(F)\backslash G(\mathbb{A}_{F, f})/K$は、初めから各素数で実際の局所ユニタリ変換から来るレベル構造だけを$1$つの群の中で追跡します。
:::

さらに第VIII部では、異なる素数や異なるレベルの空間の間をテータリフトやヘッケ作用素で行き来し、一方のレベルを他方の部分群へ細かくして内積を比べる必要がある。そのたびに法$N$ごとの離散的な商環を作り直す代わりに、すべての素数$p$における局所等長変換を$1$つの群に束ねた**有限アデール群**$G(\mathbb{A}_{F, f})$と、そのコンパクト開部分群$K$による二重剰余類モデルを用いると、レベル比較や有限和の計量が統一的に記述できる。

ここで、アデール空間と位相群の一般論との対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.4 に委ねつつ、本節と次節で使う有限アデール群を自足的に定めておく。<!--ref:hermitian-lattices#def-48-3|第{n}章 定義 {n}.3-->[第48章 定義 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-3)<!--/ref-->で導入した$p$進整数環$\mathbb{Z}_p$と$p$進体$\mathbb{Q}_p = \mathbb{Z}_p[p^{-1}]$を用いて、整完備化環$\widehat{\mathbb{Z}} := \prod_{p \in \mathcal{P}} \mathbb{Z}_p$および有理数体の有限アデール環を

$$
\mathbb{A}_{\mathbb{Q}, f}
:= \widehat{\mathbb{Z}} \otimes_{\mathbb{Z}} \mathbb{Q}
= \left\{(a_p)_{p \in \mathcal{P}} \in \prod_{p \in \mathcal{P}} \mathbb{Q}_p : \text{有限個を除くすべての } p \text{ で } a_p \in \mathbb{Z}_p\right\}
$$

と定め（$\widehat{\mathbb{Z}}$の直積位相を基準に開部分群とし、各$a \in \mathbb{A}_{\mathbb{Q}, f}$の平行移動$a + \widehat{\mathbb{Z}}$を開近傍の基本系とする位相環となる）、総実体$F$に対して$\mathbb{A}_{F, f} := F \otimes_{\mathbb{Q}} \mathbb{A}_{\mathbb{Q}, f}$とおく。任意の可換$F$-代数$R$（とくに実素点$F_\sigma := F \otimes_{F, \sigma} \mathbb{R} \cong \mathbb{R}$や$R = \mathbb{A}_{F, f}$）に対し、$V_R := V \otimes_F R$上へ$h$を第$1$変数$(\tau_E \otimes \operatorname{id}_R)$-反線形・第$2$変数$(E \otimes_F R)$-線形に延長した形式を$h_R$と書き、これを保つ$(E \otimes_F R)$-線形自己同型群を

$$
G(R) := \mathrm{U}(V)(R) = \bigl\{g \in \mathrm{Aut}_{E \otimes_F R}(V_R) : h_R(gx, gy) = h_R(x, y)\ (\forall x, y \in V_R)\bigr\}
$$

と定める。

このとき$F \hookrightarrow \mathbb{A}_{F, f}$の対角埋め込みにより$G(F)$は$G(\mathbb{A}_{F, f})$の部分群として**左から**のみ作用し、レベルを表す開コンパクト部分群$K \subset G(\mathbb{A}_{F, f})$は**右から**作用する。とくに基準格子$L_0 \subset V$の完備化$\widehat{L}_0 := L_0 \otimes_{\mathbb{Z}} \widehat{\mathbb{Z}} \subset V_{\mathbb{A}_{F, f}}$を保つ極大水準の開コンパクト部分群$K_0 := \{k \in G(\mathbb{A}_{F, f}) : k(\widehat{L}_0) = \widehat{L}_0\}$をとると、$g \in G(\mathbb{A}_{F, f})$ごとに格子$L_g := V \cap g(\widehat{L}_0) \in \operatorname{Gen}(L_0)$が対応し、右からの$k \in K_0$は$L_{gk} = L_g$を保ち、左からの$\gamma \in G(F)$は$L_{\gamma g} = \gamma(L_g)$を与える。

<a id="def-49-1"></a>
> **定義 49.1（総定値ユニタリ群の二重剰余類と安定化群）**
> CM体$E/F$（$F = E^+$）上の総正定値エルミート空間$(V, h)$（$\dim_E V = r \ge 1$）のユニタリ群を$G := \mathrm{U}(V)$とする。
>
> 1. 有限アデール群$G(\mathbb{A}_{F, f})$のコンパクト開部分群$K \subset G(\mathbb{A}_{F, f})$を**レベル**（level）といい、$G(F)$の左乗算と$K$の右乗算による両側軌道集合
>
>    $$
>    X_K := G(F) \backslash G(\mathbb{A}_{F, f}) / K
>    $$
>
>    をレベル$K$の**二重剰余類集合**（または類集合）という。
> 2. 各元$g \in G(\mathbb{A}_{F, f})$に対し、左$G(F)$-集合$G(\mathbb{A}_{F, f})/K$の点$gK$を固定する元全体の群
>
>    $$
>    \Gamma_{g, K} := \operatorname{Stab}_{G(F)}(gK) = \bigl\{\gamma \in G(F) : \gamma g K = g K\bigr\}
>    $$
>
>    を$gK$の**安定化群**（stabilizer）という。$X_K$の代表元$g_1, \dots, g_h$を固定したときは$\Gamma_i := \Gamma_{g_i, K}$と略記する。

次の定理 49.1 のうち、(1) 実素点群のコンパクト性と (2) 安定化群の表示・代表変更に対する共役性は線形代数と群の基本計算から本書で直接証明する。一方、(3) 任意のコンパクト開部分群$K \subset G(\mathbb{A}_{F, f})$に対する二重剰余類集合$X_K$の有限性と安定化群$\Gamma_{g, K}$の有限性は、ボレルによる算術的部分群の有限性定理を基礎として**ベネディクト・グロス**（Benedict H. Gross, [`[Gro99]`](../references/bibliography.md#bib-gro99) §1, Proposition 1.4）および**マシュー・グリーンバーグ**と**ジョン・ヴォイト**（Matthew Greenberg and John Voight, [`[GV]`](../references/bibliography.md#bib-gv) Proposition 2.3）で定式化されている総定値代数群の基本事実である（一般の$K$に対するアデール上の有限性全体は<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->の格子簡約のみからは直ちに従わないため、以下では(3)にこれら文献の結果を用いる）。

<a id="thm-49-1"></a>
> **定理 49.1（実素点のコンパクト性・安定化群の共役性と二重剰余類の有限性）**
> CM体$E/F$（$[F : \mathbb{Q}] = d,\ [E : F] = 2$）上の総正定値エルミート空間$(V, h)$（$\dim_E V = r \ge 1$）とユニタリ群$G = \mathrm{U}(V)$について次が成り立つ。
>
> 1. **すべての実素点におけるコンパクト性**：任意の実埋め込み$\sigma\colon F \hookrightarrow \mathbb{R}$に対し、実素点のユニタリ群$G(F_\sigma)$は$r$次ユニタリ群$\mathrm{U}(r) := \{A \in M_r(\mathbb{C}) : A^* A = I_r\}$と位相群として同型であり、とくにコンパクトである。したがって積群$\prod_{\sigma\colon F \hookrightarrow \mathbb{R}} G(F_\sigma) \cong \mathrm{U}(r)^d$もコンパクトである。
> 2. **安定化群の表示と代表変更の共役性**：任意の$g \in G(\mathbb{A}_{F, f})$に対して
>
>    $$
>    \Gamma_{g, K} = G(F) \cap g K g^{-1}
>    $$
>
>    が成り立つ。また同じ二重剰余類$x = G(F)gK \in X_K$の別の代表元$g' = \gamma_0 g k_0$（$\gamma_0 \in G(F),\ k_0 \in K$）をとると$\Gamma_{g', K} = \gamma_0 \Gamma_{g, K} \gamma_0^{-1}$が成り立ち、とくに安定化群の位数（有限のとき$\#\Gamma_{g, K}$）は代表元$g$の選び方に依らず二重剰余類$x \in X_K$のみに依存する。
> 3. **固定レベルにおける二重剰余類と安定化群の有限性**（[`[Gro99]`](../references/bibliography.md#bib-gro99), [`[GV]`](../references/bibliography.md#bib-gv) Proposition 2.3）：任意のコンパクト開部分群$K \subset G(\mathbb{A}_{F, f})$に対し、$X_K = G(F)\backslash G(\mathbb{A}_{F, f})/K$は有限集合$\{x_1, \dots, x_h\}$（$h \in \mathbb{N}$）であり、各代表元$g_i$に対する安定化群$\Gamma_i = G(F) \cap g_i K g_i^{-1}$は$G(F)$の有限部分群である。

**証明.** **(1)** <!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref--> (1)より、$E = F(\beta)$かつ$\delta := \beta^2 \in F^\times$はすべての実埋め込み$\sigma\colon F \hookrightarrow \mathbb{R}$で$\sigma(\delta) < 0$を満たす。まず$V$の$E$-基底をとり、エルミート形式$h$に関するグラム＝シュミットの直交化を$E$上で実行する。各段階の残差ベクトル$w \ne 0$に対して$\sigma(h(w, w)) > 0$ゆえ$h(w, w) \in F^\times \subset E^\times$で割ることができるため、正規化なしのまま直交基底$(e_1, \dots, e_r)$で$h(e_j, e_k) = \delta_{jk} c_j$（$c_j \in F^\times$、全$\sigma$で$\sigma(c_j) > 0$）を満たすものが構成できる。

$1$つの実埋め込み$\sigma\colon F \hookrightarrow \mathbb{R}$を固定すると、環準同型$E \otimes_{F, \sigma} \mathbb{R} \to \mathbb{C}$を$(x + y\beta) \otimes t \mapsto t(\sigma(x) + i\sqrt{-\sigma(\delta)}\sigma(y))$（$x, y \in F,\ t \in \mathbb{R}$）で定めればこれは$\mathbb{R}$-代数同型となり、$\tau_E \otimes \operatorname{id}_{\mathbb{R}}$を通常の複素共役$z \mapsto \overline{z}$へ移す。そこで$V_\sigma := V \otimes_{F, \sigma} \mathbb{R} \cong \mathbb{C}^r$に新しい基底$u_j := \sigma(c_j)^{-1/2}(e_j \otimes 1)$（$1 \le j \le r$）をとると、$h_\sigma(u_j, u_k) = \delta_{jk}$が成り立つ。したがって$V_\sigma$上の$\mathbb{C}$-線形変換$A \in M_r(\mathbb{C})$が$h_\sigma$を保つことは、任意の列ベクトル$z, w \in \mathbb{C}^r$で$(Az)^*(Aw) = z^* w$、すなわち$A^* A = I_r$と同値であり、連続な位相群の同型$G(F_\sigma) \xrightarrow{\sim} \mathrm{U}(r)$が得られる。

写像$\Phi\colon M_r(\mathbb{C}) \to M_r(\mathbb{C})$を$\Phi(A) := A^* A$と定めると各成分は行列成分の実部・虚部の$2$次多項式ゆえ連続であり、$\mathrm{U}(r) = \Phi^{-1}(\{I_r\})$は$M_r(\mathbb{C}) \cong \mathbb{R}^{2r^2}$の閉集合である。さらに$A \in \mathrm{U}(r)$では対角成分$(A^* A)_{kk} = \sum_{j=1}^r \lvert A_{jk}\rvert^2 = 1$が$1 \le k \le r$で成り立つため、フロベニウスノルムについて

$$
\sum_{j=1}^r \sum_{k=1}^r \lvert A_{jk}\rvert^2 = r
$$

が成立し、$\mathrm{U}(r)$は有界である。よってハイネ＝ボレルの定理により$\mathrm{U}(r)$および$G(F_\sigma)$はコンパクトであり、チコノフの定理（有限個のコンパクト空間の積）より$\prod_\sigma G(F_\sigma) \cong \mathrm{U}(r)^d$もコンパクトである。

**(2)** $\gamma \in G(F)$と$g \in G(\mathbb{A}_{F, f})$に対して、左からの等式$\gamma g K = g K$は左から$g^{-1}$を掛けて$g^{-1}\gamma g K = K$と同値であり、これは$g^{-1}\gamma g \in K$すなわち$\gamma \in g K g^{-1}$と同値である。ゆえに$\Gamma_{g, K} = G(F) \cap g K g^{-1}$が従う。また$g' = \gamma_0 g k_0$（$\gamma_0 \in G(F),\ k_0 \in K$）に対しては、$k_0 K k_0^{-1} = K$および$\gamma_0 G(F)\gamma_0^{-1} = G(F)$より

$$
\begin{aligned}
\Gamma_{g', K}
&= G(F) \cap \bigl(\gamma_0 g k_0 K k_0^{-1} g^{-1} \gamma_0^{-1}\bigr) \\
&= \gamma_0 \bigl(G(F) \cap g K g^{-1}\bigr) \gamma_0^{-1} \\
&= \gamma_0 \Gamma_{g, K} \gamma_0^{-1}
\end{aligned}
$$

が得られる。内部自己同型$\gamma \mapsto \gamma_0 \gamma \gamma_0^{-1}$は$\Gamma_{g, K}$から$\Gamma_{g', K}$への群同型（とくに全単射）であるため、安定化群の同型類と位数は二重剰余類$x = G(F)gK \in X_K$のみに依存する。

**(3)** [`[Gro99]`](../references/bibliography.md#bib-gro99) §1 Proposition 1.4 および[`[GV]`](../references/bibliography.md#bib-gv) Proposition 2.3 による。なお、大域体$F$の元の対角埋め込み$F \hookrightarrow \mathbb{R}^d \times \mathbb{A}_{F, f}$の離散性から$G(F)$は積群$G(F \otimes_{\mathbb{Q}} \mathbb{R}) \times G(\mathbb{A}_{F, f})$の離散部分群となり、無限素点側のコンパクト性(1)と合わせることで、$\Gamma_{g, K}$は離散群$G(F)$とコンパクト集合$\mathrm{U}(r)^d \times g K g^{-1}$の共通部分として自然に有限群となる。またサーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の形式化では、有限集合上の各類の安定化群位数を返す関数`New.classAut`がこの有限な位数$\#\Gamma_i$を供給している。$\blacksquare$

### ガウス整数上の二つの類

定理 49.1 が実際にどう働くかを、<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->と共通の具体例（<!--ex:hermitian-lattices#exr-48-4|第{n}章 問題 {n}.4-->[第48章 問題 48.4](../exercises/ex48.md#exr-48-4)<!--/ex-->）で手計算しよう。$E = \mathbb{Q}(i)$（$F = \mathbb{Q},\ \mathcal{O}_E = \mathbb{Z}[i]$）、$V = E^2$とおき、標準基底$(e_1, e_2)$に対して$H_1 := \operatorname{diag}(1, 5)$、$h(x, y) := x^* H_1 y = \overline{x}_1 y_1 + 5\overline{x}_2 y_2$と定める。基準格子を$L_1 := \mathbb{Z}[i]^2$とし、次の行列

$$
C := \frac{1}{3}\begin{pmatrix} 3 + 2i & -1 + i \\ 1 & 2 - i \end{pmatrix}, \qquad
C' := \frac{1}{7}\begin{pmatrix} 7 + 2i & -4 + i \\ 3 & 5 - i \end{pmatrix}, \qquad
H_2 := \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}
$$

によって格子$L_2 := C L_1 \subset V$を定義する。まず$\det C = \frac{(3+2i)(2-i) - (-1+i)}{9} = \frac{8+i+1-i}{9} = 1$、$\det C' = \frac{(7+2i)(5-i) - 3(-4+i)}{49} = \frac{37+3i+12-3i}{49} = 1$であり、グラム行列を計算すると

$$
\begin{aligned}
C^* H_1 C
&= \frac{1}{9}\begin{pmatrix} (3-2i)(3+2i) + 5 & (3-2i)(-1+i) + 5(2-i) \\ (-1-i)(3+2i) + 5(2+i) & (-1-i)(-1+i) + 5(2+i)(2-i) \end{pmatrix}
= \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}
= H_2, \\
(C')^* H_1 C'
&= \frac{1}{49}\begin{pmatrix} (7-2i)(7+2i) + 45 & (7-2i)(-4+i) + 15(5-i) \\ (-4-i)(7+2i) + 15(5+i) & (-4-i)(-4+i) + 5(5+i)(5-i) \end{pmatrix}
= \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}
= H_2
\end{aligned}
$$

となる。

ここで**表示基底の変換行列**と**格子そのものの基底**を取り違えないように区別しよう。$L_2 = C L_1$の$\mathbb{Z}[i]$-基底は$(f_1, f_2) := (Ce_1, Ce_2)$であり、この基底に関する$h$のグラム行列が$C^* H_1 C = H_2$である。一方、$C'$の列ベクトルは$L_2$の基底ではない。$C'$の役目は、$p = 3$で分母$3$が可逆でない$C$に代わって、$p = 3$での$p$進格子同型を与える点にある。実際、素数$p \ne 3$では$3 \in \mathbb{Z}_p^\times$ゆえ$C \in \mathrm{GL}_2(\mathbb{Z}_p[i])$となり、$p$進完備化では$L_2 \otimes_{\mathbb{Z}} \mathbb{Z}_p = C(L_1 \otimes_{\mathbb{Z}} \mathbb{Z}_p) = L_1 \otimes_{\mathbb{Z}} \mathbb{Z}_p$と一致する。他方、$p = 3$では$7 \in \mathbb{Z}_3^\times$ゆえ$C' \in \mathrm{GL}_2(\mathbb{Z}_3[i])$であり、$g_3 := C(C')^{-1}$とおくと$g_3^* H_1 g_3 = ((C')^{-1})^* (C^* H_1 C) (C')^{-1} = H_1$から$g_3 \in G(\mathbb{Q}_3)$となり、$g_3(L_1 \otimes_{\mathbb{Z}} \mathbb{Z}_3) = C(L_1 \otimes_{\mathbb{Z}} \mathbb{Z}_3) = L_2 \otimes_{\mathbb{Z}} \mathbb{Z}_3$を得る。

したがって、有限アデール元$g^{(1)} := I_2$と$g^{(2)} := (g_p)_p$（$p \ne 3$では$g_p = I_2$、$p = 3$では$g_3 = C(C')^{-1}$）をとれば、$K_0 := \operatorname{Stab}_{G(\mathbb{A}_{\mathbb{Q}, f})}(\widehat{L}_1)$に対して$V \cap g^{(j)}\widehat{L}_1 = L_j$（$j = 1, 2$）が成り立ち、$L_1$と$L_2$は同じ属$\operatorname{Gen}(L_1)$に属する。

しかし大域的には$L_1$と$L_2$は等長同型でない。実際$H_1$は$h(e_1, e_1) = 1$と最小値$1$をとるのに対し、$H_2$では$x = (x_1, x_2)^t \in \mathbb{Z}[i]^2 \setminus \{0\}$に対して

$$
x^* H_2 x
= 2\left\lvert x_1 + \frac{x_2}{2}\right\rvert^2 + \frac{5}{2}\lvert x_2\rvert^2
$$

となるため、$x_2 \ne 0$なら$\lvert x_2\rvert^2 \ge 1$より$x^* H_2 x \ge \frac{5}{2}$、$x_2 = 0$なら$\lvert x_1\rvert^2 \ge 1$より$x^* H_2 x \ge 2$となり、$L_2$の非零ベクトルは$h(v, v) = 1$を決してとらない。

さらに$\operatorname{Gen}(L_1)$の類が$L_1$と$L_2$のちょうど$2$個だけであることも簡潔に確かめられる。<!--ref:dedekind-hecke#lem-44-1|第{n}章 §{n}.1 補題 {n}.1-->[第44章 §44.1 補題 44.1](./ch44-dedekind-zeta-and-hecke-l-functions.md#lem-44-1)<!--/ref--> (1)より$\mathbb{Z}[i]$は単項イデアル整域であるから、$\operatorname{Gen}(L_1)$の任意の格子$L$は$2$本の$\mathbb{Z}[i]$-基底をもつ自由加群であり、局所同型不変量（<!--ref:hermitian-lattices#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-2)<!--/ref-->）からそのグラム行列$H = \begin{pmatrix} a & z \\ \overline{z} & c \end{pmatrix}$は$\det H = ac - \lvert z\rvert^2 = 5$を満たす。$L \setminus \{0\}$で最小値$a := h(v_1, v_1) \in \mathbb{N}$をとる原始ベクトル$v_1$を第$1$基底にとり、第$2$基底$v_2$を$v_2 - m v_1$（$m \in \mathbb{Z}[i]$）で取り替えて$z = h(v_1, v_2)$の実部と虚部の絶対値をともに$\frac{a}{2}$以下に丸めると、$c = h(v_2, v_2) \ge a$かつ$\lvert z\rvert^2 \le \frac{a^2}{4} + \frac{a^2}{4} = \frac{a^2}{2}$より

$$
5 = ac - \lvert z\rvert^2 \ge a^2 - \frac{a^2}{2} = \frac{a^2}{2}
$$

が成り立ち、$a^2 \le 10$すなわち$a \in \{1, 2, 3\}$に絞られる。$a = 3$では$\lvert\operatorname{Re} z\rvert, \lvert\operatorname{Im} z\rvert \le \frac{3}{2}$の整数より$\lvert z\rvert^2 \le 1^2 + 1^2 = 2$となって$5 = 3c - \lvert z\rvert^2 \ge 9 - 2 = 7$と矛盾する。$a = 1$なら$z = 0, c = 5$で$H_1$に、$a = 2$なら$2c - \lvert z\rvert^2 = 5$から$\lvert z\rvert^2$が奇数かつ$\le 2$ゆえ$\lvert z\rvert^2 = 1$（$z \in \boldsymbol{\mu}_4$で単元倍により$z = 1$に正規化でき、$c = 3$）で$H_2$に帰着する。

自己同型群の位数については、<!--ex:hermitian-lattices#exr-48-4|第{n}章 問題 {n}.4-->[第48章 問題 48.4](../exercises/ex48.md#exr-48-4)<!--/ex-->で見た通り、$H_1$では第$1$・第$2$列に独立に単元$\boldsymbol{\mu}_4 = \{\pm 1, \pm i\}$が掛かり$\#\Gamma_1 = \#\operatorname{Aut}(L_1) = 4 \cdot 4 = 16$、$H_2$では長さ$2$の最小ベクトル$4$本（$\pm e_1, \pm i e_1$）と第$2$列$(x, y)^t$の条件$2x + y = 1,\ \lvert y\rvert = 1$（$y = \pm 1$の$2$通り）から$\#\Gamma_2 = \#\operatorname{Aut}(L_2) = 4 \cdot 2 = 8$（$H_2$表示では$i I_2$と$\begin{pmatrix} 1 & 1 \\ 0 & -1 \end{pmatrix}$が生成）となり、全類の質量は$\frac{1}{16} + \frac{1}{8} = \frac{3}{16}$である。なお$\det(g_3) \in \mathbb{Z}_3[i]^\times$かつ$\mathbb{Z}[i]$の単項性から$X_{K_0}$自体もちょうどこの$2$類$\{x_1, x_2\}$に対応する。

---

<a id="sec-49-2"></a>
## §49.2 対称性と重み付き内積

::: prereq
### 第2変数線形のエルミート内積規約 | <!--ref:lattice-theta-poincare#def-47-2|第{n}章 定義 {n}.2-->[第47章 定義 47.2](./ch47-lattice-theta-and-poincare-series.md#def-47-2)<!--/ref-->
第$1$変数反線形・第$2$変数線形の複素内積の正定値性と不変性の規約。

### レベル構造への作用・軌道と重みの恒等式 | <!--ex:hermitian-lattices#exr-48-3|第{n}章 問題 {n}.3-->[第48章 問題 48.3](../exercises/ex48.md#exr-48-3)<!--/ex-->・<!--ex:hermitian-lattices#exr-48-4|問題 {n}.4-->[問題 48.4](../exercises/ex48.md#exr-48-4)<!--/ex-->
有限集合への自己同型群の作用における軌道・安定化群と重み和の恒等式、および$\mathbb{Z}[i]$上の$2$類と質量$\frac{1}{16} + \frac{1}{8} = \frac{3}{16}$。

### 総定値ユニタリ群の二重剰余類と安定化群 | <!--ref:algebraic-automorphic-forms#def-49-1|§{n}.1 定義 {n}.1-->[§49.1 定義 49.1](#def-49-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-1|定理 {n}.1-->[定理 49.1](#thm-49-1)<!--/ref-->
固定レベル$K \subset G(\mathbb{A}_{F, f})$における有限二重剰余類集合$X_K$、代表元$g_i$の安定化群$\Gamma_i = G(F) \cap g_i K g_i^{-1}$の有限性と代表変更に伴う共役変換。
:::

### 重み表現と代数的保型形式の定義

<!--ch:modular-forms-theta-->[第46章](./ch46-lattice-theta-and-modular-forms.md)<!--/ch-->の古典的モジュラー形式は、上半平面$\mathbb{H}$上の正則関数であって、$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対して因子$(c\tau + d)^k$で変換する対象であった。実素点の対称領域が$1$点に潰れた総定値ユニタリ群$G = \mathrm{U}(V)$では、この変換因子に相当する役割を、大域群$G(F)$の有限次元複素線形表現$(\rho, W)$（$\dim_{\mathbb{C}} W < \infty$、群準同型$\rho\colon G(F) \to \mathrm{GL}_{\mathbb{C}}(W)$）が担う（エルミート空間$V$との混同を避けるため、表現空間は$W$と記す）。一般の理論（[`[Gro99]`](../references/bibliography.md#bib-gro99) および[`[GV]`](../references/bibliography.md#bib-gv) Definition 2.2）では代数群$G$の有理表現を$G(F)$へ制限して重み表現を作る。

<a id="def-49-2"></a>
> **定義 49.2（総定値ユニタリ群上の代数的保型形式と滑らかな形式）**
> <!--ref:algebraic-automorphic-forms#def-49-1|定義 {n}.1-->[定義 49.1](#def-49-1)<!--/ref-->の$G = \mathrm{U}(V)$および$G(F)$の有限次元複素表現$(\rho, W)$をとる。
>
> 1. **レベル$K$・重み$W$の代数的保型形式**：コンパクト開部分群$K \subset G(\mathbb{A}_{F, f})$を固定するとき、写像$f\colon G(\mathbb{A}_{F, f}) \to W$がすべての$g \in G(\mathbb{A}_{F, f}),\ k \in K,\ \gamma \in G(F)$について
>
>    $$
>    f(gk) = f(g), \qquad f(\gamma g) = \rho(\gamma)f(g)
>    $$
>
>    を満たすならば、$f$をレベル$K$・重み$(\rho, W)$の**代数的保型形式**（algebraic automorphic form、または**代数的モジュラー形式** algebraic modular form）という。その全体がなす$\mathbb{C}$-ベクトル空間を$M(K, W)$（または表現を明示して$M(K, \rho)$）と記す。
> 2. **滑らかな代数的保型形式**：写像$f\colon G(\mathbb{A}_{F, f}) \to W$がすべての$g \in G(\mathbb{A}_{F, f}),\ \gamma \in G(F)$に対して左等変性$f(\gamma g) = \rho(\gamma)f(g)$を満たし、かつ**ある**コンパクト開部分群$K \subset G(\mathbb{A}_{F, f})$（$f$に依存してよい）に対して右$K$-不変となるとき、$f$を**滑らかな代数的保型形式**（smooth algebraic automorphic form）といい、その全体$M^\infty(W) := \bigcup_{K} M(K, W)$を滑らかな形式の空間とよぶ。

ここでレベルを固定する意味を明確にしておこう。レベル$K$を制限しない滑らかな形式の空間$M^\infty(W)$（サーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Space.forms`に対応）自体は、$K$をいくらでも小さい開部分群に取り替えられるため一般に無限次元である。これに対し、レベル$K$を$1$つ固定した部分空間$M(K, W)$は次の定理によって有限次元の直和へ分解する。

### 安定化群の固定空間への有限直和分解

なぜ$M(K, W)$は単なる関数空間$W^{X_K}$にならず、安定化群の固定ベクトルだけが残るのか。代表元$g_i$に安定化群の元$\gamma \in \Gamma_i = G(F) \cap g_i K g_i^{-1}$を左から掛けると、$g_i^{-1}\gamma g_i \in K$ゆえ右$K$-不変性から$f(\gamma g_i) = f(g_i(g_i^{-1}\gamma g_i)) = f(g_i)$となり、同時に左$G(F)$-等変性から$f(\gamma g_i) = \rho(\gamma)f(g_i)$も成り立つためである。

<a id="thm-49-2"></a>
> **定理 49.2（安定化群の固定空間への有限直和分解）**
> レベル$K \subset G(\mathbb{A}_{F, f})$と有限次元表現$(\rho, W)$をとり、<!--ref:algebraic-automorphic-forms#thm-49-1|定理 {n}.1-->[定理 49.1](#thm-49-1)<!--/ref--> (3)の二重剰余類集合$X_K = \{x_1, \dots, x_h\}$に対し代表元$g_1, \dots, g_h \in G(\mathbb{A}_{F, f})$および安定化群$\Gamma_i = G(F) \cap g_i K g_i^{-1}$を選ぶ。各$\Gamma_i$の固定部分空間を$W^{\Gamma_i} := \{w \in W : \rho(\gamma)w = w\ (\forall \gamma \in \Gamma_i)\}$とおくと次が成り立つ。
>
> 1. **有限直和への線形同型**：評価写像
>
>    $$
>    \operatorname{ev}_{g_1, \dots, g_h}\colon M(K, W) \longrightarrow \bigoplus_{i=1}^h W^{\Gamma_i}, \qquad f \longmapsto \bigl(f(g_1), \dots, f(g_h)\bigr)
>    $$
>
>    は$\mathbb{C}$-線形同型である。とくに$\dim_{\mathbb{C}} M(K, W) = \sum_{i=1}^h \dim_{\mathbb{C}} W^{\Gamma_i} \le h \dim_{\mathbb{C}} W < \infty$である。
> 2. **代表元の取り替えによる変換則**：別の代表元$g_i' = \gamma_i g_i k_i$（$\gamma_i \in G(F),\ k_i \in K$）をとると、$\rho(\gamma_i)$は$W^{\Gamma_i}$から$W^{\Gamma_i'}$（$\Gamma_i' = \gamma_i \Gamma_i \gamma_i^{-1}$）への$\mathbb{C}$-線形同型を与え、任意の$f \in M(K, W)$について$f(g_i') = \rho(\gamma_i)f(g_i)$が成り立つ。
> 3. **自明な$1$次元表現の特別場合**：$(\rho, W)$が自明な$1$次元表現$W = \mathbb{C}$（すべての$\gamma \in G(F)$で$\rho(\gamma) = \operatorname{id}_{\mathbb{C}}$）であるとき、任意の$f \in M(K, \mathbb{C})$の値は二重剰余類$x = G(F)gK$のみに依存して定まり、$M(K, \mathbb{C})$は有限集合$X_K$上の複素数値関数空間$\mathbb{C}^{X_K}$（次元$h = \#X_K$）と自然に同一視される。

**証明.** **(1)** まず$f \in M(K, W)$と$\gamma \in \Gamma_i = G(F) \cap g_i K g_i^{-1}$に対して$k := g_i^{-1}\gamma g_i \in K$ゆえ、定義 49.2 (1)より

$$
\rho(\gamma)f(g_i) = f(\gamma g_i) = f(g_i k) = f(g_i)
$$

となり、$f(g_i) \in W^{\Gamma_i}$である。評価写像$\operatorname{ev}_{g_1, \dots, g_h}$の$\mathbb{C}$-線形性は点ごとの和とスカラー倍から直ちに従う。

単射性を示すため、$\operatorname{ev}_{g_1, \dots, g_h}(f) = 0$（すべての$1 \le i \le h$で$f(g_i) = 0$）とする。任意の$g \in G(\mathbb{A}_{F, f})$は$X_K$の分割からある$i$と$\gamma \in G(F),\ k \in K$によって$g = \gamma g_i k$と書けるため、$f(g) = \rho(\gamma)f(g_i) = 0$となり$f = 0$を得る。

全射性を示すため、任意の組$(w_1, \dots, w_h) \in \bigoplus_{i=1}^h W^{\Gamma_i}$をとる。$g = \gamma g_i k \in G(\mathbb{A}_{F, f})$に対し$f(g) := \rho(\gamma)w_i$と定めたい。同じ元$g$が$g = \gamma g_i k = \gamma' g_j k'$と$2$通りに表されたとすると、二重剰余類の非交和分解より$i = j$であり、さらに$g_i^{-1}\gamma^{-1}\gamma' g_i = k(k')^{-1} \in K$が成り立つ。したがって$\delta := \gamma^{-1}\gamma' \in G(F) \cap g_i K g_i^{-1} = \Gamma_i$となり、$w_i \in W^{\Gamma_i}$ゆえ$\rho(\delta)w_i = w_i$、よって

$$
\rho(\gamma')w_i = \rho(\gamma\delta)w_i = \rho(\gamma)\rho(\delta)w_i = \rho(\gamma)w_i
$$

が成立するため$f$は代表表示に依らず良定義である。任意の$k_0 \in K$と$\gamma_0 \in G(F)$に対し、$g = \gamma g_i k$について$g k_0 = \gamma g_i (k k_0)$から$f(g k_0) = \rho(\gamma)w_i = f(g)$、また$\gamma_0 g = (\gamma_0 \gamma) g_i k$から$f(\gamma_0 g) = \rho(\gamma_0 \gamma)w_i = \rho(\gamma_0)f(g)$が従い、$f \in M(K, W)$かつ$f(g_i) = \rho(1)w_i = w_i$となる。

**(2)** $g_i' = \gamma_i g_i k_i$では定理 49.1 (2)より$\Gamma_i' = \gamma_i \Gamma_i \gamma_i^{-1}$である。$w \in W^{\Gamma_i}$と任意の$\gamma' = \gamma_i \gamma \gamma_i^{-1} \in \Gamma_i'$（$\gamma \in \Gamma_i$）に対し、$\rho(\gamma')\rho(\gamma_i)w = \rho(\gamma_i)\rho(\gamma)w = \rho(\gamma_i)w$より$\rho(\gamma_i)W^{\Gamma_i} \subseteq W^{\Gamma_i'}$、同様に$\rho(\gamma_i)^{-1}W^{\Gamma_i'} \subseteq W^{\Gamma_i}$が従う。また$f(g_i') = f(\gamma_i g_i k_i) = \rho(\gamma_i)f(g_i)$である。

**(3)** $\rho(\gamma) = \operatorname{id}_{\mathbb{C}}$ならばすべての$\gamma \in \Gamma_i$で$W^{\Gamma_i} = \mathbb{C}$、かつすべての$\gamma \in G(F),\ k \in K$で$f(\gamma g k) = f(g)$となる。よって写像$x = G(F)gK \mapsto f(g)$が$X_K \to \mathbb{C}$の関数として代表元に依らずに定まり、$M(K, \mathbb{C})$と$\mathbb{C}^{X_K}$の自然な同一視を得る。$\blacksquare$

なお定理 49.2 (3)では「自明な$1$次元表現ならば$\mathbb{C}^{X_K}$と自然に同一視できる」ことを述べたのであり、逆に「この場合に限って$\mathbb{C}^{X_K}$と同型になる」わけではない。たとえば$1$次元の非自明な指標$\rho$であっても、すべての$\Gamma_i$が$\ker(\rho)$に含まれれば代表元を固定した評価写像は$\mathbb{C}^h$と同型になるが、代表元を変えると$\rho(\gamma_i)$の位相倍だけ値がずれるため、商集合$X_K$上の関数として値がそのまま降りるわけではない<!--mn:mn-49-3-->。

::: margin mn-49-3 | 自明表現と非自明な一次元表現の違い | 関数として値がそのまま降りるわけではない
たとえば位数$2$の群$\{\pm 1\}$が$2$点集合$\{+1, -1\}$へ自由かつ推移的に作用し、非自明な符号表現$\rho(\varepsilon) = \varepsilon$をとると、等変写像$f(\varepsilon x) = \varepsilon f(x)$の空間は代表元$+1$での値$f(+1) \in \mathbb{C}$で決まり$1$次元ですが、$f(-1) = -f(+1)$となるため代表元を変えると符号が反転します。
:::

### 有限集合モデルの手計算：$S_3$が$3$桁の$2$進列を並べ替える例

定理 49.2 の仕組みを小さな有限集合で直接確かめておこう。有限群$\Gamma$が有限集合$\Omega$に左から作用するとき、有限次元$\Gamma$-表現$(\rho, W)$に対する$\Gamma$-等変写像空間

$$
\operatorname{Hom}_\Gamma(\Omega, W) := \bigl\{f\colon \Omega \to W : f(\sigma \cdot b) = \rho(\sigma)f(b)\ (\forall \sigma \in \Gamma,\ \forall b \in \Omega)\bigr\}
$$

は、$\Omega$を$\Gamma$-軌道$\bigsqcup_{m=1}^r \Gamma \cdot \tilde{x}_m$に分ければ定理 49.2 (1)と同じ論理で$\bigoplus_{m=1}^r W^{\Gamma_m}$（$\Gamma_m := \operatorname{Stab}_\Gamma(\tilde{x}_m)$）と同型になる。

具体例として$\Gamma := S_3$（位数$6$）が$3$桁の$2$進列全体の集合$\Omega := \{0, 1\}^3$（全$8$点）の添字を並べ替える左作用$\sigma \cdot (b_1, b_2, b_3) := (b_{\sigma^{-1}(1)}, b_{\sigma^{-1}(2)}, b_{\sigma^{-1}(3)})$を考える（$\sigma^{-1}$をとることで$(\tau\sigma) \cdot b = \tau \cdot (\sigma \cdot b)$となる）。$1$の個数$m \in \{0, 1, 2, 3\}$によって$\Omega$はちょうど$4$個の軌道に分かれ、代表元を$\tilde{x}_0 = (0, 0, 0)$、$\tilde{x}_1 = (1, 0, 0)$、$\tilde{x}_2 = (1, 1, 0)$、$\tilde{x}_3 = (1, 1, 1)$にとると、各安定化群と位数は次の表の通りである。

| 軌道代表$\tilde{x}_m$ | 軌道サイズ | 安定化群$\Gamma_m$ | 位数$\#\Gamma_m$ | $\dim_{\mathbb{C}} W_{\mathrm{std}}^{\Gamma_m}$ |
| :--- | :--- | :--- | :--- | :--- |
| $\tilde{x}_0 = (0, 0, 0)$ | $1$ | $S_3$ | $6$ | $0$ |
| $\tilde{x}_1 = (1, 0, 0)$ | $3$ | $\{\operatorname{id}, (2\;3)\}$ | $2$ | $1$ |
| $\tilde{x}_2 = (1, 1, 0)$ | $3$ | $\{\operatorname{id}, (1\;2)\}$ | $2$ | $1$ |
| $\tilde{x}_3 = (1, 1, 1)$ | $1$ | $S_3$ | $6$ | $0$ |

表の最後の列にある重み表現として、$S_3$の標準$2$次元表現

$$
W_{\mathrm{std}} := \bigl\{(u, v, w) \in \mathbb{C}^3 : u + v + w = 0\bigr\}, \qquad \rho(\sigma)(u_1, u_2, u_3) := (u_{\sigma^{-1}(1)}, u_{\sigma^{-1}(2)}, u_{\sigma^{-1}(3)})
$$

をとろう。$\tilde{x}_0$と$\tilde{x}_3$では$\Gamma_0 = \Gamma_3 = S_3$ゆえ固定ベクトルは$u = v = w$を満たし、$u + v + w = 0$と合わせて$W_{\mathrm{std}}^{\Gamma_0} = W_{\mathrm{std}}^{\Gamma_3} = \{0\}$（次元$0$）に潰れる。他方、$\tilde{x}_1$では$(2\;3)$が$v$と$w$を入れ替えるため$v = w$かつ$u = -2v$となり、$W_{\mathrm{std}}^{\Gamma_1} = \mathbb{C}(-2, 1, 1)$（次元$1$）が残る。同様に$\tilde{x}_2$では$(1\;2)$が$u = v$を課して$W_{\mathrm{std}}^{\Gamma_2} = \mathbb{C}(1, 1, -2)$（次元$1$）が残る。自明表現$W = \mathbb{C}$では$4$次元であった空間が、重みを$W_{\mathrm{std}}$に替えると各軌道の対称性により$0 + 1 + 1 + 0 = 2$次元へと縮むのである。

### 質量重み付き内積とレベル精密化の整合性

次に、この有限次元空間$M(K, W)$上に自然な内積を定義しよう。<!--ref:lattice-theta-poincare#def-47-2|第{n}章 定義 {n}.2-->[第47章 定義 47.2](./ch47-lattice-theta-and-poincare-series.md#def-47-2)<!--/ref-->で尖点形式（カスプ形式、cusp form）の空間$S_k(\mathrm{SL}_2(\mathbb{Z}))$上に導入したピーターソン内積に合わせ、本書ではすべてのエルミート内積を**第$1$変数反線形・第$2$変数線形**に統一する。表現空間$W$には$G(F)$-不変な正定値エルミート内積$\langle \cdot, \cdot \rangle_W$、すなわちすべての$\gamma \in G(F)$と$w_1, w_2 \in W$に対して

$$
\bigl\langle \rho(\gamma)w_1,\ \rho(\gamma)w_2 \bigr\rangle_W = \langle w_1, w_2 \rangle_W
$$

を満たす内積が$1$つ固定されているとする（定理 49.1 (1)のコンパクト性により、実素点群$\mathrm{U}(r)^d$の連続有限次元表現に由来する重みでは不変内積が常に構成できる）。

ここで、なぜ各類$x_1, \dots, x_h$の寄与を単純和$\sum_{i=1}^h$でも確率平均$\frac{1}{h}\sum_{i=1}^h$でもなく、**安定化群の位数の逆数$\frac{1}{\#\Gamma_i}$を重みにして足すのか**を上の$S_3$の例で見てみよう。自明表現$W = \mathbb{C}$における定数関数$\mathbf{1}(b) \equiv 1$に対し、各軌道に$\frac{1}{\#\Gamma_m}$を掛けて足すと

$$
\frac{1}{6} + \frac{1}{2} + \frac{1}{2} + \frac{1}{6} = \frac{4}{3} = \frac{8}{6} = \frac{\#\Omega}{\#S_3}
$$

となり、平均$1$にはならない。理由は明快である。安定化群の位数が$3$倍小さい軌道（$\tilde{x}_1, \tilde{x}_2$の$\#\Gamma_m = 2$）は、上階の集合$\Omega$の中で$3$倍多くの点（それぞれ$3$点）を代表している。したがって$\frac{1}{\#\Gamma_m}$の重みを付けることで初めて、上階の集合$\Omega$全体の一様な和を群の位数で割った値$\frac{1}{\#\Gamma}\sum_{b \in \Omega}\langle f_1(b), f_2(b)\rangle_W$に一致する（一般の証明は<!--ex:algebraic-automorphic-forms#exr-49-2|問題 {n}.2-->[問題 49.2](../exercises/ex49.md#exr-49-2)<!--/ex-->）。

同じ理由から、レベル$K$を別の部分群へ細かくするときも注意が要る。$K \subseteq K_0$で指数$[K_0 : K]$だけレベルを細かくすると、右剰余類の空間$G(\mathbb{A}_{F, f})/K$は各点が$[K_0 : K]$個の点に分かれて膨張するため、同じ関数をどちらのレベルで測っても同じ内積値を保つには、レベル$K$の**体積因子**$\operatorname{vol}(K)$を掛ける必要がある。基準レベル$K_0 \subset G(\mathbb{A}_{F, f})$を固定して$\operatorname{vol}(K_0) := 1$と正規化すると、$K \subseteq K_0$のときの体積は$\operatorname{vol}(K) := [K_0 : K]^{-1}$、一般のコンパクト開部分群$K \subset G(\mathbb{A}_{F, f})$に対しては共通の開部分群$K \cap K_0$を介した指数比

$$
\operatorname{vol}(K) := \frac{[K : K \cap K_0]}{[K_0 : K \cap K_0]} > 0
$$

となる（$K_0$と$K$はともにコンパクト開なので、$K \cap K_0$は双方の中で有限指数をもつ開部分群である）。

<a id="def-49-3"></a>
> **定義 49.3（代数的保型形式の質量重み付き内積）**
> 基準のコンパクト開部分群$K_0 \subset G(\mathbb{A}_{F, f})$（$\operatorname{vol}(K_0) := 1$）と、$W$上の$G(F)$-不変な正定値エルミート内積$\langle \cdot, \cdot \rangle_W$（第$1$変数反線形・第$2$変数線形）を固定する。任意のレベル$K \subset G(\mathbb{A}_{F, f})$と$X_K = \{x_1, \dots, x_h\}$の代表元$g_1, \dots, g_h$（安定化群$\Gamma_i = G(F) \cap g_i K g_i^{-1}$）に対し、$f_1, f_2 \in M(K, W)$の**質量重み付き内積**を
>
> $$
> \langle f_1, f_2 \rangle_K := \operatorname{vol}(K) \sum_{i=1}^h \frac{1}{\#\Gamma_i}\,\bigl\langle f_1(g_i), f_2(g_i) \bigr\rangle_W
> \tag{49.1}
> $$
>
> と定める（とくに$K \subseteq K_0$では各類の重みが$\frac{[K_0 : K]^{-1}}{\#\Gamma_i}$となる）。

<a id="thm-49-3"></a>
> **定理 49.3（内積の代表元不変性・正定値性とレベル精密化の整合性）**
>
> 1. **代表元不変性と正定値性**：式(49.1)の右辺は代表元$g_1, \dots, g_h$の選び方に依らず、$M(K, W)$上の第$1$変数反線形・第$2$変数線形の正定値エルミート内積を定める。
> 2. **レベル精密化に対する不変性**：コンパクト開部分群の包含$K \subseteq K' \subseteq G(\mathbb{A}_{F, f})$に対し、$M(K', W) \subseteq M(K, W)$かつ$\operatorname{vol}(K') = [K' : K]\operatorname{vol}(K)$が成り立ち、任意の$f_1, f_2 \in M(K', W)$について
>
>    $$
>    \langle f_1, f_2 \rangle_K = \langle f_1, f_2 \rangle_{K'}
>    $$
>
>    が成立する。したがって任意の滑らかな形式$f_1, f_2 \in M^\infty(W)$に対し、両者がともに右不変となる共通レベル$K$を選んで$\langle f_1, f_2 \rangle := \langle f_1, f_2 \rangle_K$と定めれば、値は共通レベル$K$の選び方に依らず$M^\infty(W)$上の正定値エルミート内積を与える。

**証明.** **(1)** $X_K$の別の代表元$g_i' = \gamma_i g_i k_i$（$\gamma_i \in G(F),\ k_i \in K$）をとる（$X_K$の並び替えは有限和を変えない）。定理 49.1 (2)より$\#\Gamma_i' = \#\Gamma_i$、定理 49.2 (2)より$f_\ell(g_i') = \rho(\gamma_i)f_\ell(g_i)$（$\ell = 1, 2$）であり、$\langle \cdot, \cdot \rangle_W$の$G(F)$-不変性から

$$
\frac{1}{\#\Gamma_i'}\bigl\langle f_1(g_i'), f_2(g_i') \bigr\rangle_W
= \frac{1}{\#\Gamma_i}\bigl\langle \rho(\gamma_i)f_1(g_i),\ \rho(\gamma_i)f_2(g_i) \bigr\rangle_W
= \frac{1}{\#\Gamma_i}\bigl\langle f_1(g_i), f_2(g_i) \bigr\rangle_W
$$

が成り立つため、和は代表元に依らない。第$1$変数反線形性・第$2$変数線形性・エルミート対称性$\overline{\langle f_1, f_2 \rangle_K} = \langle f_2, f_1 \rangle_K$は$\langle \cdot, \cdot \rangle_W$の性質と$\operatorname{vol}(K), \#\Gamma_i > 0$から直ちに従う。さらに$\langle f, f \rangle_K = 0$ならばすべての$i$で$\langle f(g_i), f(g_i) \rangle_W = 0$ゆえ$f(g_i) = 0$となり、定理 49.2 (1)の単射性から$f = 0$を得る。

**(2)** $K \subseteq K'$より右$K'$-不変な写像は右$K$-不変ゆえ$M(K', W) \subseteq M(K, W)$である。また指数の積法則を$K \cap K_0 \subseteq K' \cap K_0 \subseteq K_0$および$K \cap K_0 \subseteq K \subseteq K'$へ適用すると$\operatorname{vol}(K') = [K' : K]\operatorname{vol}(K)$を得る（右剰余類分解による確認は$n := [K' : K] < \infty$のとき$K' = \bigsqcup_{a=1}^n u_a K$と表せることから従う）。

いま$X_{K'} = \{y_1, \dots, y_m\}$の代表元$g_1, \dots, g_m$（安定化群$\Gamma_j' := G(F) \cap g_j K' g_j^{-1}$）および$K' = \bigsqcup_{a=1}^n u_a K$（$u_a \in K'$）を固定し、各$1 \le j \le m$に対して$n$点集合

$$
\mathcal{F}_j := \bigl\{g_j u_1 K,\ \dots,\ g_j u_n K\bigr\} \subset G(\mathbb{A}_{F, f}) / K
$$

を考える。$G(\mathbb{A}_{F, f}) = \bigsqcup_{j=1}^m G(F) g_j K'$かつ各$g_j K' = \bigsqcup_{a=1}^n g_j u_a K$ゆえ、任意の$z \in G(\mathbb{A}_{F, f})/K$はある$j$と$\gamma \in G(F)$により$\gamma \cdot \mathcal{F}_j$へ移る。ここで$\gamma \in G(F)$と$a, b \in \{1, \dots, n\}$について$\gamma(g_j u_a K) = g_{j'} u_b K$が成り立つと、右から$K'$を掛けて$\gamma g_j K' = g_{j'} K'$を得るため、必ず$j = j'$かつ$\gamma \in \Gamma_j'$となる。とくに$\Gamma_j'$は$\mathcal{F}_j$を左から保ち、$\mathcal{F}_j$の$\Gamma_j'$-軌道分解$\mathcal{F}_j = \bigsqcup_{s=1}^{r_j} \mathcal{O}_{j, s}$がそのまま$y_j$の上にある$X_K$の繊維$\{x_{j, 1}, \dots, x_{j, r_j}\}$との$1$対$1$対応を与える。

各軌道$\mathcal{O}_{j, s}$の代表$g_{j, s} K = g_j u_{a_s} K$をとると、$G(F)$内の安定化群$\Gamma_{j, s} = G(F) \cap g_{j, s} K g_{j, s}^{-1}$はすべて$\Gamma_j'$に含まれるから、$\Gamma_{j, s} = \operatorname{Stab}_{\Gamma_j'}(g_{j, s} K)$に一致する。軌道・安定化群の定理より$\#\mathcal{O}_{j, s} = \#\Gamma_j' / \#\Gamma_{j, s}$であるから、$j$ごとに和をとると

$$
\sum_{s=1}^{r_j} \frac{1}{\#\Gamma_{j, s}}
= \frac{1}{\#\Gamma_j'} \sum_{s=1}^{r_j} \#\mathcal{O}_{j, s}
= \frac{\#\mathcal{F}_j}{\#\Gamma_j'}
= \frac{[K' : K]}{\#\Gamma_j'}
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

が成立する。最後に$f_1 \in M(K_1, W),\ f_2 \in M(K_2, W)$に対しては$K_0' := K_1 \cap K_2$が共通レベルであり、任意の別の共通開コンパクト部分群$K \subseteq K_1 \cap K_2$をとれば上の等式から$\langle f_1, f_2 \rangle_K = \langle f_1, f_2 \rangle_{K_0'}$となるため、共通レベルの選び方に依らず$M^\infty(W)$上の正定値エルミート内積が定まる。$\blacksquare$

ここでサーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（「数体と類和」の箇所）との対応を確認しておこう。[`[Ser26]`](../references/bibliography.md#bib-ser26)では、滑らかな形式の空間`New.Space.forms`上に、体自己同型$\sigma$に関して第$1$変数$\sigma$-半線形・第$2$変数線形な一般の$G(F)$-不変形式$B$に対するペアリング`New.smoothPairing`（展開補題`smoothPairing_apply`）が定義される。本書の(49.1)は、$\sigma$を複素共役にとり$B$を正定値エルミート内積$\langle \cdot, \cdot \rangle_W$に選んだ場合にあたる。両形式が共通の固定レベル$K$で右不変であるとき、各類の安定化群位数$\#\Gamma_i$（`New.classAut`）の逆数を重みにした有限和`New.classSum`とアデール積分がレベルの体積因子（指数の逆数）だけ異なることを示す宣言が`New.classIntegral_eq_inv_smul_classSum`であり、定理 49.3 (2)はその数学的仕組みを表している。

---

<a id="sec-49-3"></a>
## §49.3 二つの保型形式の関係

::: prereq
### ガウス整数環のユークリッド除法と単項イデアル性 | <!--ref:dedekind-hecke#lem-44-1|第{n}章 §{n}.1 補題 {n}.1-->[第44章 §44.1 補題 44.1](./ch44-dedekind-zeta-and-hecke-l-functions.md#lem-44-1)<!--/ref-->
$\mathbb{Z}[i]$におけるノルム$\frac{1}{2}$以下の余りをもつ除法、単元群$\mathbb{Z}[i]^\times = \{\pm 1, \pm i\}$、および非零イデアルの単項性。

### 双対格子・格子テータ級数とテータ反転公式 | <!--ref:lattice-poisson-theta#def-45-2|第{n}章 定義 {n}.2-->[第45章 定義 45.2](./ch45-lattice-poisson-and-theta-series.md#def-45-2)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-45-3|定理 {n}.3-->[定理 45.3](./ch45-lattice-poisson-and-theta-series.md#thm-45-3)<!--/ref-->
実正定値対称形式$B$に関する$\mathbb{Z}$-双対格子$L^\vee$と、格子テータ級数$\theta_L(\tau)$の反転公式。

### モジュラー形式の零点公式とピーターソン内積・係数抽出 | <!--ref:modular-forms-theta#thm-46-3|第{n}章 定理 {n}.3-->[第46章 定理 46.3](./ch46-lattice-theta-and-modular-forms.md#thm-46-3)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-47-4|第{n}章 定理 {n}.4-->[第47章 定理 47.4](./ch47-lattice-theta-and-poincare-series.md#thm-47-4)<!--/ref-->
$\mathrm{SL}_2(\mathbb{Z})$上の重さ$k$のモジュラー形式に対する零点の位数公式、およびピーターソン内積とポアンカレ級数によるフーリエ係数抽出。

### 代数的保型形式の直和分解と質量重み付き内積 | <!--ref:algebraic-automorphic-forms#thm-49-2|§{n}.2 定理 {n}.2-->[§49.2 定理 49.2](#thm-49-2)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-3|定理 {n}.3-->[定理 49.3](#thm-49-3)<!--/ref-->
$M(K, W) \cong \bigoplus_{i=1}^h W^{\Gamma_i}$の同型（自明な$1$次元重みでは$\mathbb{C}^{X_K}$との自然な同一視）と代表元に依らない質量重み付き内積。
:::

### 古典的モジュラー形式との構造比較

第VII部で出会った「二つの保型形式」——<!--ch:modular-forms-theta-->[第46章](./ch46-lattice-theta-and-modular-forms.md)<!--/ch-->〜<!--ch:lattice-theta-poincare-->[第47章](./ch47-lattice-theta-and-poincare-series.md)<!--/ch-->の上半平面上のモジュラー形式と、<!--ref:algebraic-automorphic-forms#sec-49-1|§{n}.1-->[§49.1](#sec-49-1)<!--/ref-->〜<!--ref:algebraic-automorphic-forms#sec-49-2|§{n}.2-->[§49.2](#sec-49-2)<!--/ref-->の総定値ユニタリ群上の代数的保型形式——の対比を次の表に整理しよう。

| 比較項目 | 古典的モジュラー形式（<!--ch:modular-forms-theta..lattice-theta-poincare-->[第46章](./ch46-lattice-theta-and-modular-forms.md)〜[第47章](./ch47-lattice-theta-and-poincare-series.md)<!--/ch-->） | 総定値代数的保型形式（本章） |
| :--- | :--- | :--- |
| 舞台と実素点の群 | $\mathrm{SL}_2(\mathbb{R})$が作用する上半平面$\mathbb{H}$上の正則関数 | 実素点でコンパクトな群と、各類の代表での固定ベクトル |
| 有限次元性の根拠 | $\mathbb{H}$上の正則性・尖点有界性と零点公式 | 固定レベル$K$での$\#X_K < \infty$（定理 49.1 (3)と定理 49.2 (1)） |
| 安定化群の役割 | 楕円点$i, \rho$で零点位数に分数重み$\frac{1}{2}, \frac{1}{3}$が付く | 各代表$g_i$で固定空間$W^{\Gamma_i}$へ制限し重み$\frac{1}{\#\Gamma_i}$が付く |
| 内積（第$2$変数線形） | 尖点形式上のピーターソン内積（収束に減衰条件が要る） | 空間$M(K, W)$全体上の有限質量和(49.1) |

古典的モジュラー形式の空間が有限次元になるには「複素正則関数」という強い解析的条件と無限遠点での有界性が必要であったのに対し、総定値群上の代数的保型形式では、微分方程式や増大度条件を一切課さなくても有限集合上の対称性だけで有限次元空間$M(K, W)$が得られ、内積も尖点条件なしに全域で収束する。

### 同じ属の2類から上半平面の変換則をもつ関数へ

ここからは、章冒頭に掲げた「なぜ$(2, -1)$を載せた格子テータ級数の差$\frac{1}{8}(\theta_{L_1}(\tau) - \theta_{L_2}(\tau))$が上半平面$\mathbb{H}$上の変換則を満たすのか」を、<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->のテータ反転公式から定数と符号を$1$つずつ確かめて証明しよう。

<!--ref:algebraic-automorphic-forms#sec-49-1|§{n}.1-->[§49.1](#sec-49-1)<!--/ref-->で定めた$E = \mathbb{Q}(i)$上の$2$つのエルミート格子$L_1 = \mathbb{Z}[i]^2$（グラム行列$H_1 = \operatorname{diag}(1, 5)$、$\#\Gamma_1 = 16$）および$L_2 = C L_1$（基底$(Ce_1, Ce_2)$に関するグラム行列$H_2 = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$、$\#\Gamma_2 = 8$）を考える。<!--ref:hermitian-lattices#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-1)<!--/ref-->のトレース形式$B(x, y) := \operatorname{Tr}_{E/\mathbb{Q}}(h(x, y)) = 2\operatorname{Re}(h(x, y))$を$V = \mathbb{Q}(i)^2$の$\mathbb{Q}$-空間上で考えると、<!--ref:lattice-poisson-theta#def-45-1|第{n}章 定義 {n}.1-->[第45章 定義 45.1](./ch45-lattice-poisson-and-theta-series.md#def-45-1)<!--/ref-->の意味での階数$4$の実正定値対称双線形形式であり、<!--ref:lattice-poisson-theta#def-45-4|第{n}章 定義 {n}.4-->[第45章 定義 45.4](./ch45-lattice-poisson-and-theta-series.md#def-45-4)<!--/ref-->の二次形式$Q(x) := \frac{1}{2}B(x, x)$は

$$
Q(x) = \frac{1}{2}\cdot 2\operatorname{Re}\bigl(h(x, x)\bigr) = h(x, x)
$$

となる（本例では$E$が虚$2$次体であるため$Q(x) = h(x, x)$に一致し、つねに$B(x, x) = 2h(x, x) \in 2\mathbb{Z}$ゆえ<!--ref:lattice-poisson-theta#def-45-5|第{n}章 定義 {n}.5-->[第45章 定義 45.5](./ch45-lattice-poisson-and-theta-series.md#def-45-5)<!--/ref-->の意味の偶格子である）。

いま$H \in \{H_1, H_2\}$はともに実対称な整数行列で$\det H = 5$を満たす。対応する格子（$L_1$では標準基底$(e_1, e_2)$、$L_2$では基底$(Ce_1, Ce_2)$）において、実部・虚部の順に$\mathbb{Z}$-基底$(v_1, v_2, i v_1, i v_2)$をとってベクトルを$x = a + ib,\ y = c + id$（$a, b, c, d \in \mathbb{Z}^2$）と書くと、$a^t H b$が実数で$i$との交差項$2\operatorname{Re}(i(a^t H d - b^t H c)) = 0$が消えるため、

$$
B(x, y) = 2a^t H c + 2b^t H d
$$

となる。したがって$B$のグラム行列はブロック対角行列$2H \oplus 2H$（$4 \times 4$実対称行列）であり、行列式は$(\det(2H))^2 = (4 \cdot 5)^2 = 400$、ゆえに階数$4$の格子$L_j$の体積（余体積）は$\operatorname{vol}(L_j) = \sqrt{400} = 20$（$j = 1, 2$）である。

さらに$B$に関する$\mathbb{Z}$-双対格子$L_j^\vee$（<!--ref:lattice-poisson-theta#def-45-2|第{n}章 定義 {n}.2-->[第45章 定義 45.2](./ch45-lattice-poisson-and-theta-series.md#def-45-2)<!--/ref-->）は、上の基底表示で$(2H \oplus 2H)^{-1}\mathbb{Z}^4$、すなわち元の$\mathbb{Z}[i]$-基底座標では$(2H)^{-1}\mathbb{Z}[i]^2$に対応する。ここで$90^\circ$回転の交代行列$J := \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$をとると、任意の$2$次対称行列$H = \begin{pmatrix} \alpha & \beta \\ \beta & \gamma \end{pmatrix}$（$\det H = \alpha\gamma - \beta^2 = 5$）に対して

$$
J^t H J
= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} \begin{pmatrix} \alpha & \beta \\ \beta & \gamma \end{pmatrix} \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
= \begin{pmatrix} \gamma & -\beta \\ -\beta & \alpha \end{pmatrix}
= \operatorname{adj}(H) = 5 H^{-1}
$$

が成り立つ。両辺に$\frac{1}{5}$を掛けて$H^{-1} = \frac{1}{5}J^t H J$とし、任意の$w \in \mathbb{Z}[i]^2$に対し$(2H)^{-1}w$の$Q$-値を計算すると、$J^* = J^t$かつ$H^* = H$より

$$
\begin{aligned}
Q\bigl((2H)^{-1}w\bigr)
&= \frac{1}{4} w^* H^{-1} H H^{-1} w \\
&= \frac{1}{4} w^* H^{-1} w \\
&= \frac{1}{20} w^* J^t H J w \\
&= \frac{1}{20} Q(Jw)
\end{aligned}
$$

が得られる。$J \in \mathrm{SL}_2(\mathbb{Z})$は$\mathbb{Z}[i]^2$上の全単射であるから、双対格子のテータ級数$\theta_{L_j^\vee}(\tau) = \sum_{y \in L_j^\vee} e\bigl(Q(y)\tau\bigr)$（$\tau \in \mathbb{H},\ e(z) = e^{2\pi i z}$）は

$$
\theta_{L_j^\vee}(\tau)
= \sum_{w \in \mathbb{Z}[i]^2} e\!\left(\frac{Q(Jw)}{20}\tau\right)
= \theta_{L_j}\!\left(\frac{\tau}{20}\right)
$$

を満たす。ここで階数$r = 4$・体積$20$に対する<!--ref:lattice-poisson-theta#thm-45-3|第{n}章 定理 {n}.3-->[第45章 定理 45.3](./ch45-lattice-poisson-and-theta-series.md#thm-45-3)<!--/ref-->（格子テータ反転公式）を適用すると、$\bigl(\frac{\tau}{i}\bigr)^{4/2} = \frac{\tau^2}{i^2} = -\tau^2$ゆえ、すべての$\tau \in \mathbb{H}$で

$$
\theta_{L_j}\!\left(-\frac{1}{\tau}\right)
= \frac{1}{20}\left(\frac{\tau}{i}\right)^2 \theta_{L_j^\vee}(\tau)
= -\frac{\tau^2}{20}\,\theta_{L_j}\!\left(\frac{\tau}{20}\right)
$$

となる。$\tau$を$20\tau \in \mathbb{H}$に置き換えれば、係数$20$と符号のマイナスがそのまま現れて

$$
\theta_{L_j}\!\left(-\frac{1}{20\tau}\right)
= -20\tau^2\,\theta_{L_j}(\tau) \qquad (\tau \in \mathbb{H},\ j = 1, 2)
\tag{49.2}
$$

が成り立つ。また$Q(x) \in \mathbb{Z}_{\ge 0}$より周期性$\theta_{L_j}(\tau + 1) = \theta_{L_j}(\tau)$も直ちに成り立つ。

この準備のもとで、レベル$K_0$・自明表現$W = \mathbb{C}$の空間$M(K_0, \mathbb{C}) \cong \mathbb{C}^2$（<!--ref:algebraic-automorphic-forms#sec-49-1|§{n}.1-->[§49.1](#sec-49-1)<!--/ref-->の代表元$g^{(1)}, g^{(2)}$で$f \leftrightarrow (f_1, f_2) := (f(g^{(1)}), f(g^{(2)}))$と同一視し、内積は$\langle f, \tilde{f} \rangle_{K_0} = \frac{1}{16}\overline{f_1}\tilde{f}_1 + \frac{1}{8}\overline{f_2}\tilde{f}_2$）から$\mathbb{H}$上の正則関数空間$\mathcal{O}(\mathbb{H})$への質量重み付きテータ写像を定式化しよう。フーリエ展開の変数には<!--ch:modular-forms-theta-->[第46章](./ch46-lattice-theta-and-modular-forms.md)<!--/ch-->・<!--ch:lattice-theta-poincare-->[第47章](./ch47-lattice-theta-and-poincare-series.md)<!--/ch-->と揃えて$u := e(\tau) = e^{2\pi i\tau}$を用いる（$\tau \in \mathbb{H}$では$0 < \lvert u\rvert = e^{-2\pi\operatorname{Im}(\tau)} < 1$であり、$\operatorname{Im}(\tau) \to +\infty$が$u \to 0$に対応する）。

<a id="thm-49-4"></a>
> **定理 49.4（質量重み付き格子テータ写像の変換則・直交成分と単射性）**
> 上記の$2$類$L_1, L_2$および$M(K_0, \mathbb{C}) \cong \mathbb{C}^2$に対し、線形写像$\Theta\colon M(K_0, \mathbb{C}) \to \mathcal{O}(\mathbb{H})$を
>
> $$
> \Theta(f)(\tau)
> := \sum_{i=1}^2 \frac{f(g^{(i)})}{\#\Gamma_i}\,\theta_{L_i}(\tau)
> = \frac{f_1}{16}\,\theta_{L_1}(\tau) + \frac{f_2}{8}\,\theta_{L_2}(\tau)
> \qquad (\tau \in \mathbb{H})
> \tag{49.3}
> $$
>
> と定め、$u := e(\tau)$とおく。このとき次が成り立つ。
>
> 1. **周期性とレベル$20$の反転変換則**：任意の$f \in M(K_0, \mathbb{C})$に対し、$\Theta(f)$は代表元の選び方に依らず$\mathbb{H}$上正則であり、すべての$\tau \in \mathbb{H}$で
>
>    $$
>    \Theta(f)(\tau + 1) = \Theta(f)(\tau), \qquad
>    \Theta(f)\!\left(-\frac{1}{20\tau}\right) = -20\tau^2\,\Theta(f)(\tau)
>    $$
>
>    を満たす。
> 2. **初期フーリエ係数と定数に直交する形式の像**：$\theta_{L_1}(\tau)$と$\theta_{L_2}(\tau)$の$u$展開の最初の$3$項（$n = 0, 1, 2$）は
>
>    $$
>    \theta_{L_1}(\tau) = 1 + 4u + 4u^2 + \sum_{n=3}^\infty r_{L_1}(n)u^n, \qquad
>    \theta_{L_2}(\tau) = 1 + 4u^2 + \sum_{n=3}^\infty r_{L_2}(n)u^n
>    $$
>
>    （$r_{L_j}(n) := \#\{x \in L_j : h(x, x) = n\}$）である。また定数形式$\mathbf{1} = (1, 1)$に質量重み付き内積$\langle \cdot, \cdot \rangle_{K_0}$で直交する空間$(\mathbb{C}\mathbf{1})^\perp$は$f_0 := (2, -1)$で張られ、その像
>
>    $$
>    \Theta(f_0)(\tau)
>    = \frac{\theta_{L_1}(\tau) - \theta_{L_2}(\tau)}{8}
>    = \frac{1}{2}u + \sum_{n=3}^\infty \frac{r_{L_1}(n) - r_{L_2}(n)}{8}u^n
>    $$
>
>    は$u \to 0$（$\operatorname{Im}(\tau) \to +\infty$）の定数項が$0$、$u^1$の係数が$\frac{1}{2}$、$u^2$の係数が$0$である。
> 3. **最初の$2$係数による単射性**：線形写像$\Theta\colon M(K_0, \mathbb{C}) \to \mathcal{O}(\mathbb{H})$は単射であり、任意の$f \in M(K_0, \mathbb{C})$はその像$\Theta(f)(\tau) = \sum_{n=0}^\infty c_n\bigl(\Theta(f)\bigr)u^n$の最初の$2$係数$c_0, c_1$から$(f_1, f_2) = (4c_1,\ 8c_0 - 2c_1)$と一意に復元される。

**証明.** **(1)** 別の代表元をとっても$L_i$は等長同型類のみが変わり、等長同型は$Q(x)$の分布を保つため$\theta_{L_i}(\tau)$は不変であり、定数$\#\Gamma_i$も定理 49.1 (2)より不変である。<!--ref:lattice-poisson-theta#prop-45-2|第{n}章 命題 {n}.2-->[第45章 命題 45.2](./ch45-lattice-poisson-and-theta-series.md#prop-45-2)<!--/ref-->より各$\theta_{L_i}$は$\mathbb{H}$上正則で$\theta_{L_i}(\tau + 1) = \theta_{L_i}(\tau)$を満たし、式(49.2)を線形結合(49.3)に代入すれば$\Theta(f)(\tau + 1) = \Theta(f)(\tau)$および$\Theta(f)\bigl(-\frac{1}{20\tau}\bigr) = -20\tau^2\Theta(f)(\tau)$を得る。

**(2)** 各$n \in \{0, 1, 2\}$に対して$r_{L_1}(n)$と$r_{L_2}(n)$を直接数えよう。

- **$L_1$の計数**：$(z_1, z_2) \in \mathbb{Z}[i]^2$に対し$Q(z_1, z_2) = \lvert z_1\rvert^2 + 5\lvert z_2\rvert^2$である。$n \le 2$では$z_2 \ne 0$なら$5\lvert z_2\rvert^2 \ge 5$となるため$z_2 = 0$に限られ、$\lvert z_1\rvert^2 = n$を数えればよい。$n = 0$では$(0, 0)$の$1$個、$n = 1$では$(\pm 1, 0), (\pm i, 0)$の$4$個、$n = 2$では$(\pm 1 \pm i, 0)$の$4$個であり、$r_{L_1}(0) = 1,\ r_{L_1}(1) = 4,\ r_{L_1}(2) = 4$を得る。
- **$L_2$の計数**：基底$(Ce_1, Ce_2)$の座標$(z_1, z_2) \in \mathbb{Z}[i]^2$に対し$Q = 2\bigl\lvert z_1 + \frac{z_2}{2}\bigr\rvert^2 + \frac{5}{2}\lvert z_2\rvert^2$である。$n \le 2$では$z_2 \ne 0$なら$\frac{5}{2}\lvert z_2\rvert^2 \ge \frac{5}{2} > 2$となるため再び$z_2 = 0$に限られ、$2\lvert z_1\rvert^2 = n$を数える。$n = 0$では$z_1 = 0$の$1$個、$n = 1$では$2\lvert z_1\rvert^2 = 1$に整数解がなく$0$個、$n = 2$では$\lvert z_1\rvert^2 = 1$すなわち$(\pm 1, 0), (\pm i, 0)$の$4$個となり、$r_{L_2}(0) = 1,\ r_{L_2}(1) = 0,\ r_{L_2}(2) = 4$を得る。

次に$f = (f_1, f_2) \in M(K_0, \mathbb{C})$が$\mathbf{1} = (1, 1)$と直交する条件は

$$
\langle \mathbf{1}, f \rangle_{K_0} = \frac{1}{16}f_1 + \frac{1}{8}f_2 = 0 \iff f_1 = -2f_2
$$

ゆえ、$(\mathbb{C}\mathbf{1})^\perp = \mathbb{C} f_0$（$f_0 := (2, -1)$）である。式(49.3)に代入すると$\frac{2}{16} = \frac{1}{8},\ -\frac{1}{8}$から$\Theta(f_0)(\tau) = \frac{1}{8}(\theta_{L_1}(\tau) - \theta_{L_2}(\tau))$となり、$n = 0, 1, 2$の係数を引いて$8$で割れば、$u^0$の係数は$0$、$u^1$の係数は$\frac{4 - 0}{8} = \frac{1}{2}$、$u^2$の係数は$\frac{4 - 4}{8} = 0$を得る。

**(3)** 式(49.3)へ(2)の展開を代入すると、$c_0\bigl(\Theta(f)\bigr) = \frac{1}{16}f_1 + \frac{1}{8}f_2$、$c_1\bigl(\Theta(f)\bigr) = \frac{1}{4}f_1$となる。係数行列$\begin{pmatrix} 1/16 & 1/8 \\ 1/4 & 0 \end{pmatrix}$の行列式は$-\frac{1}{32} \ne 0$ゆえ可逆であり、$f_1 = 4c_1$、$f_2 = 8c_0 - \frac{1}{2}f_1 = 8c_0 - 2c_1$が一意に定まる（とくに$\Theta(f) = 0 \implies c_0 = c_1 = 0 \implies f = 0$）。$\blacksquare$

### $\mathrm{SL}_2(\mathbb{Z})$の零点公式との違いと射程の限定

定理 49.4 で構成した$\Theta(f_0)(\tau) = \frac{1}{2}u + \cdots$は、式(49.3)の後者のように$\tau \mapsto -\frac{1}{20\tau}$のもとで$-20\tau^2$（重さ$2$の符号反転つき変換則に似た因子）を出し、しかも恒等的に$0$ではない。ここで<!--ref:modular-forms-theta#thm-46-3|第{n}章 定理 {n}.3-->[第46章 定理 46.3](./ch46-lattice-theta-and-modular-forms.md#thm-46-3)<!--/ref-->および<!--ref:modular-forms-theta#thm-46-4|定理 {n}.4-->[定理 46.4](./ch46-lattice-theta-and-modular-forms.md#thm-46-4)<!--/ref-->を振り返ろう。

もし仮に恒等的に零でない関数が**全モジュラー群**$\mathrm{SL}_2(\mathbb{Z})$上の重さ$k = 2$のモジュラー形式であったなら、零点の位数公式の右辺は$\frac{k}{12} = \frac{1}{6}$になる。ところが左辺は非負整数および$\frac{1}{2}, \frac{1}{3}$の非負整数倍の和であり、$0$以外の最小値が$\frac{1}{3} > \frac{1}{6}$であるため等号は決して成り立たず、$M_2(\mathrm{SL}_2(\mathbb{Z})) = \{0\}$に限られる（あるいは変換$\tau \mapsto -1/\tau$の固定点$\tau = i$を代入すると$f(i) = i^2 f(i) = -f(i)$から必ず$f(i) = 0$となり、$\operatorname{ord}_i(f) \ge 1$から左辺が$\ge \frac{1}{2} > \frac{1}{6}$となって矛盾する）。

それにもかかわらず$\Theta(f_0)$が非零の重さ$2$の関数として生き残れた理由は、$(L_j, B)$が偶格子でありながら自己双対（体積$1$）ではなく体積$20$をもつ点にある。そのため反転公式は$\tau \mapsto -\frac{1}{\tau}$ではなくレベル$20$の対合$\tau \mapsto -\frac{1}{20\tau}$へ移り、変換則の舞台が$\mathrm{SL}_2(\mathbb{Z})$全体からレベル$20$の合同部分群へ制限されたからである（実際に(49.2)と周期$1$から$\begin{pmatrix} 1 & 0 \\ 20 & 1 \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対する重さ$2$の変換則が従うことは<!--ex:algebraic-automorphic-forms#exr-49-4|問題 {n}.4-->[問題 49.4](../exercises/ex49.md#exr-49-4)<!--/ex-->で証明する）。

同時に、証明の射程を正確に区切っておこう。定理 49.4 で証明したのは周期$\tau \mapsto \tau + 1$と反転$\tau \mapsto -\frac{1}{20\tau}$の$2$つの変換則、および無限遠点$u \to 0$での定数項$c_0 = 0$までである。レベル$20$の合同部分群のすべての元に対する変換則や、すべての尖点での消滅（尖点形式となること）までは、無限遠点での定数項消滅だけでは足りない<!--mn:mn-49-4-->ため、本節の結果だけからは結論しない。

::: margin mn-49-4 | 合同部分群における複数の尖点 | 無限遠点での定数項消滅だけでは足りない
全モジュラー群$\mathrm{SL}_2(\mathbb{Z})$では$\mathbb{Q} \cup \{\infty\}$全体が$1$つの軌道になるため無限遠点$\infty$だけを見れば十分でしたが、レベル$20$の合同部分群では有理数の境界が複数の非同値な尖点に分かれるため、真に合同部分群上の尖点形式と呼ぶには各尖点での展開と消滅を確かめる必要があります。
:::

::: tip ここを覚えておこう（後の章への伏線）：有限集合上の保型形式から第VIII部の連鎖テータリフトへ
本節で構成した$\Theta\colon M(K_0, \mathbb{C}) \to \mathcal{O}(\mathbb{H})$は、固定した格子の属上の関数から上半平面のモジュラー形式を作る「$1$つの空間から$\mathrm{SL}_2$側へのテータ写像」の原型です。<!--ch:cm-theta-behrend..main-inequality-->[第50章](../outline.md#ch-cm-theta-behrend)〜[第57章](../outline.md#ch-main-inequality)<!--/ch-->の連鎖テータリフトはこの$\Theta$そのものと同一の写像ではなく、$2$変数の混合テータ核を用いてユニタリ群から別のユニタリ群へ保型形式を移す二本の鎖（上段は本章の総定値ユニタリ群上の有限次元空間$M(K, W)$と質量重み付き内積、下段は必ずしも総定値でない群の空間；<!--ch:seesaw-theta-chains-->[第52章](../outline.md#ch-seesaw-theta-chains)<!--/ch-->）を組みます。そのとき、定理 49.3 で示した**質量重み付き内積のレベル精密化不変性**と、重み$W$の**安定化群の固定空間への直和分解**が、シーソー恒等式・二次モーメント評価（<!--ch:theta-lifts-->[第53章](../outline.md#ch-theta-lifts)<!--/ch-->）・ラリス内積公式とヘッケ$L$値の比（<!--ch:doubling-rallis-->[第55章](../outline.md#ch-doubling-rallis)<!--/ch-->〜<!--ch:arithmetic-lower-bound-->[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->）を支える直接の土台になります。
:::

---

<a id="sec-49-4"></a>
## §49.4 演習問題

---

<a id="col-49-01"></a>
::: info 章末余白コラム：代数的保型形式の発展
<!--ch:hermitian-lattices-->[第48章](./ch48-hermitian-lattices-and-definite-unitary.md)<!--/ch-->で見たガウスの$2$次形式の類数理論やジーゲルの質量公式（[`[Sie1935]`](../references/bibliography.md#bib-sie1935)）では、同じ属に属する有限個の格子類を自己同型群の位数逆数$\frac{1}{\#\operatorname{Aut}(L)}$で重み付けして足し合わせていた。この「有限個の格子類上の重み付き和」を、解析的な保型形式と対等な一般理論として定式化したのが**ベネディクト・グロス**（Benedict H. Gross）の1999年論文[`[Gro99]`](../references/bibliography.md#bib-gro99)である。

グロスは、すべての無限素点で実群がコンパクトになる代数群（総正定値直交群や本章の総定値ユニタリ群など）の上では、$\mathbb{H}$上の微分方程式や複素正則関数を介さずとも、有限二重剰余類上の等変写像空間$M(K, W) \cong \bigoplus_{i=1}^h W^{\Gamma_i}$として保型形式・ヘッケ作用素・内積を純粋に代数的に定義できることを体系化した。続いて**マシュー・グリーンバーグ**（Matthew Greenberg）と**ジョン・ヴォイト**（John Voight）による[`[GV]`](../references/bibliography.md#bib-gv)などが、この有限次元直和と軌道分解を用いて具体的な高次重みのヘッケ固有形式を計算する枠組みへと発展させた。解析的な極限や無限次元関数空間を回避して有限和の線形代数へ落ちるこの構造は、2026年のアルポゲらの証明[`[Alp26]`](../references/bibliography.md#bib-alp26)およびサーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）において、総定値側のテータリフト鎖をLean 4上で形式化する際にも中心的な舞台になっている。

### 格子の殻の差から、楕円曲線の点数を読めるか

ここで本編<!--ref:algebraic-automorphic-forms#thm-49-4|§{n}.3 定理 {n}.4-->[§49.3 定理 49.4](#thm-49-4)<!--/ref-->で得た直交成分$\Theta(f_0)(\tau) = \frac{1}{8}(\theta_{L_1}(\tau) - \theta_{L_2}(\tau)) = \frac{1}{2}u + \cdots$を、最初の係数（$u^1$の係数）が$1$になるよう$2$倍した級数

$$
F(\tau) := 2\,\Theta(f_0)(\tau) = \frac{\theta_{L_1}(\tau) - \theta_{L_2}(\tau)}{4} = u + \sum_{n=2}^\infty c_n u^n
$$

を取り上げ（本編の$\Theta(f_0)$を$2$倍してある点に注意）、$u^3$の係数$c_3$と$u^7$の係数$c_7$を自分の手で検算してみよう。ガウス整数の実部と虚部を別々に数えると、$h_1(z_1, z_2) = (x_1^2 + 5x_2^2) + (y_1^2 + 5y_2^2)$および$h_2(z_1, z_2) = (2x_1^2 + 2x_1 x_2 + 3x_2^2) + (2y_1^2 + 2y_1 y_2 + 3y_2^2)$となるため、$\theta_{L_1}$は$2$元$2$次形式$x^2 + 5y^2$のテータ級数の$2$乗、$\theta_{L_2}$は$2x^2 + 2xy + 3y^2$のテータ級数の$2$乗になる。$7$以下の値をとる整数組$(x, y) \in \mathbb{Z}^2$を直接数え上げると、$2$乗する前の級数は高次項を省略して順に

$$
1 + 2u + 2u^4 + 2u^5 + 4u^6 + \cdots, \qquad
1 + 2u^2 + 4u^3 + 4u^7 + \cdots
$$

となる。それぞれを$2$乗して$u^3$と$u^7$の係数を拾うと、$\theta_{L_1}$では$0$と$2 \cdot 2 \cdot 4 = 16$、$\theta_{L_2}$では$2 \cdot 1 \cdot 4 = 8$と$2 \cdot 1 \cdot 4 = 8$となるから、差を$4$で割った$F(\tau)$の係数は$c_3 = \frac{0 - 8}{4} = -2$、$c_7 = \frac{16 - 8}{4} = +2$である。

次に、同じ$2$つの素数$p = 3, 7$上で楕円曲線$E\colon y^2 = x^3 + x^2 - x = x(x^2 + x - 1)$の点数を数える。$x$と$x^2 + x - 1$に共通根はなく、$x^2 + x - 1$の判別式は$1^2 - 4(-1) = 5$なので、$p = 3$でも$p = 7$でも右辺は無平方の$3$次式である。$x \in \mathbb{F}_p$をすべて代入すると、どちらの素数でも$x = 0$が$y = 0$の$1$個、$x = \pm 1$が$y^2 = 1$のそれぞれ$2$個を与え、$p = 7$の残る$x = 2, 3, 4, 5$では右辺が順に$3, 5, 6, 5 \pmod 7$となって$\mathbb{F}_7$の平方元$\{0, 1, 2, 4\}$に入らない。無限遠の$1$点を加えた点総数$N_1$は$p = 3, 7$ともに$6$点であり、<!--ref:congruence-zeta#sec-31-2|第{n}章 §{n}.2-->[第31章 §31.2](./ch31-congruence-zeta-and-weil-rh.md#sec-31-2)<!--/ref-->の合同ゼータ分子に現れたトレース$t = -c_1 = (p + 1) - N_1$（曲線自体は同章の$y^2 = x^3 + x + 1$とは別である）を計算すると、$p = 3$で$4 - 6 = -2$、$p = 7$で$8 - 6 = +2$となり、いま数えた$F(\tau)$の$2$係数$c_3 = -2,\ c_7 = +2$とピタリと一致する。この曲線と級数はLMFDBの楕円曲線`20.a3`および重さ$2$・レベル$20$の新形式`20.2.a.a`の展開（[`[LMFDB20]`](../references/bibliography.md#bib-lmfdb20)）とも照合できる。

もちろん、$2$つの素数での検算だけで全素数にわたる係数の一致やモジュラー性を証明したことにはならない。無限個の素数すべてでこの一致を保証するには、まだ何を示さなければならないだろうか——レベル$20$のすべての尖点での挙動、ヘッケ作用素に対する固有値関係、そして異なる群の間で保型形式と$L$関数を結ぶ仕組みは、第VIII部の連鎖テータリフトへと引き継がれる。
:::
