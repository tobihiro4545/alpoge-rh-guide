# 第<!--chnum:cm-theta-behrend-->50<!--/chnum-->章 CM正規形とテータ関数の原点微分——不活性素数が生む高い可除性

<!--ch:hasse-derivatives..stepanov-->[第32章](./ch32-character-sums-and-hasse-derivatives.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->のステパノフ法では、標数$p$で$p$乗写像が加法を保つ性質とハッセ微分作用素を組み合わせ、補助多項式に高い重複度を与えた。標数$0$の数体でも素イデアルに付随するフロベニウス元や根の重複度の考え方はあるが、$p$乗をとる写像は加法的でなく、標数$p$の多項式恒等式をそのまま移すことはできない。第VIII部（<!--ch:cm-theta-behrend..long-window-comparison-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)〜[第58章](../outline.md#ch-long-window-comparison)<!--/ch-->）で高い可除性を生む役割を担うのが、周期尺度$J$で変数を正規化したCMテータ関数の**原点での高階偏微分**である。

虚$2$次体$K = \mathbb{Q}(\sqrt{-9239})$の不活性素数$p = 19$を例にとろう。後に定める座標集合から相手を含まない$1$つの座標を選び、原点で$19$回偏微分すると、$\mathbb{C}_{19}$上の$19$進付値について少なくとも$1 - \frac{19}{19^2 - 1} = \frac{341}{360} > 0$という正の下界が保証される（一般の$g \ge 1$階では$19$進各桁の和$s_{19}(g)$を用いて$\frac{19g}{360} - \frac{s_{19}(g)}{18}$以上）。ここで$\frac{341}{360}$はあくまで付値の下界であって、微分値が$0$なら付値は$+\infty$になり、また有理数としての下界$\frac{341}{360} < 1$だけから整数として$19$で割り切れると主張するものではない。

ところが「相手方向」の座標も同時に微分すると衝突が生じ、保証される付値下界が悪化しうる。偏微分で現れる階乗が$p$進ノルムを大きくしないことを起点に、本章では周期尺度$J$による正規化（<!--ref:cm-theta-behrend#sec-50-1|§{n}.1-->[§50.1](#sec-50-1)<!--/ref-->）と原点微分の$p$進整性（<!--ref:cm-theta-behrend#sec-50-2|§{n}.2-->[§50.2](#sec-50-2)<!--/ref-->）から不活性素数の非干渉下界（<!--ref:cm-theta-behrend#sec-50-3|§{n}.3-->[§50.3](#sec-50-3)<!--/ref-->）を導き、相手方向の衝突による損失と次章への課題（<!--ref:cm-theta-behrend#sec-50-4|§{n}.4-->[§50.4](#sec-50-4)<!--/ref-->）を明らかにする。

---

<a id="sec-50-1"></a>
## §50.1 CM正規形と周期

::: prereq
### ワイエルシュトラスのM判定法と項別微分 | <!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->
優級数による一様収束判定と、広義一様収束する正則関数列の正則性・項別微分。

### 実非主指標の非消滅と素数 $d \equiv 7 \pmod 8$ の指標 | <!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->・<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->
実非主ディリクレ指標に対する$L(1, \chi) > 0$、および素数$d \equiv 7 \pmod 8$が定める実奇指標$\chi_{-d}$。

### 補助法 $18480 \mid q_0$ の分解条件と円分体の素数分解 | <!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-3|定理 {n}.3-->[定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref-->
$18480 \mid q_0$に対する虚$2$次体$\mathbb{Q}(\sqrt{-d})$での素数分解条件と、円分体における素イデアル分解。

### 2次体の整基底とCM体の内在的複素共役 | <!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->
虚$2$次体の整基底・ノルム・基本平行四辺形面積、および内在的複素共役によるCM体の特徴づけ。

### 格子テータ級数とCM体上のエルミート空間 | <!--ref:lattice-poisson-theta#def-45-4|第{n}章 定義 {n}.4-->[第45章 定義 45.4](./ch45-lattice-poisson-and-theta-series.md#def-45-4)<!--/ref-->・<!--ref:hermitian-lattices#def-48-1|第{n}章 定義 {n}.1-->[第48章 定義 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-1)<!--/ref-->
上半平面上の格子テータ級数と、CM体上の総正定値エルミート空間の枠組み。
:::

### テータ関数の平行移動座標と1変数模型

<!--ref:lattice-poisson-theta#def-45-4|第{n}章 定義 {n}.4-->[第45章 定義 45.4](./ch45-lattice-poisson-and-theta-series.md#def-45-4)<!--/ref-->の格子テータ級数$\theta_L(\tau) = \sum_{v \in L} e(\tau Q(v))$では、固定された格子$L$に対して上半平面の変数$\tau \in \mathbb{H}$が各項の位相とガウス減衰の強さを動かしていた。これに対し本章で微分するのは$\tau$ではなく、平行移動に関わる複素座標$z$である。まず$1$変数模型として、複素数$z \in \mathbb{C}$に対して級数

$$
\vartheta_1(z) := \sum_{n \in \mathbb{Z}} e^{-\pi n^2} \exp(nz)
$$

をおく（指数部分を$-\pi n^2 + nz = -\pi\bigl(n - \frac{z}{2\pi}\bigr)^2 + \frac{z^2}{4\pi}$と平方完成すれば、

$$
\vartheta_1(z) = \exp\!\left(\frac{z^2}{4\pi}\right) \sum_{n \in \mathbb{Z}} \exp\!\left(-\pi\left(n - \frac{z}{2\pi}\right)^2\right)
$$

となり、<!--ex:lattice-poisson-theta#exr-45-3|第{n}章 問題 {n}.3-->[第45章 問題 45.3](../exercises/ex45.md#exr-45-3)<!--/ex-->の平行移動変数の複素化$n - \frac{z}{2\pi}$と外側のガウス因子$\exp\bigl(\frac{z^2}{4\pi}\bigr)$が現れる；ただしこの$1$変数式だけで後述するアデール上のハイゼンベルク作用全体を表すわけではない）。

任意の$R > 0$と$k \in \mathbb{Z}_{\ge 0}$を固定する（$k = 0,\ n = 0$では$0^0 := 1$とし、定数項$n = 0$は$1$をとる）。閉円板$\overline{D(0, R)} = \{z \in \mathbb{C} : \lvert z\rvert \le R\}$上のすべての$z$と$n \in \mathbb{Z}$に対して$\lvert n^k e^{-\pi n^2}\exp(nz)\rvert \le \lvert n\rvert^k \exp(-\pi n^2 + R\lvert n\rvert)$が成り立つ。$\lvert n\rvert \ge R$では$-\pi n^2 + R\lvert n\rvert \le -(\pi - 1)n^2$となるから、優級数$\sum_{n \in \mathbb{Z}} \lvert n\rvert^k \exp(-\pi n^2 + R\lvert n\rvert)$は$k = 0$の$n = 0$定数項を含めて収束する。

<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref--> (1)のM判定法の証明（$\sup$を尾部の優級数和で抑える評価）は閉円板$\overline{D(0, R)}$上でも同様に成り立つため、対称部分和$S_N(z) := \sum_{n=-N}^N e^{-\pi n^2}\exp(nz)$は任意の$\overline{D(0, R)}$上で絶対かつ一様に収束する。<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref--> (2)により$\vartheta_1$は$\mathbb{C}$上の整関数であり、すべての$k \in \mathbb{Z}_{\ge 0}$について項別微分できる：

$$
\vartheta_1^{(k)}(z) = \sum_{n \in \mathbb{Z}} n^k e^{-\pi n^2} \exp(nz).
$$

原点$z = 0$を代入すると$k = 1$では$\vartheta_1'(0) = 0$、$k = 2$では

$$
\vartheta_1''(0) = \sum_{n \in \mathbb{Z}} n^2 e^{-\pi n^2} = 2\sum_{n=1}^{\infty} n^2 e^{-\pi n^2} > 0
$$

となる。平行移動座標での原点微分は格子ベクトルの座標モーメント$\sum n^k e^{-\pi n^2}$を取り出す操作であり、<!--ex:cm-theta-behrend#exr-50-1|問題 {n}.1-->[問題 50.1](../exercises/ex50.md#exr-50-1)<!--/ex--> (1)で示す通り$\vartheta_1''(0)/\vartheta_1(0) = \frac{1}{4\pi}$が成り立つ。高次元の$\Theta_f(z)$でも変数を周期尺度$J$でスケーリングして整えることで、次節以降の$p$進整性評価と正規形を使えるようになる<!--mn:mn-50-1-->。

::: margin mn-50-1 | 変数の役割の違い | 変数を周期尺度$J$でスケーリングして整える
<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->の格子テータ級数は上半平面の変数$\tau$の関数ですが、本章の$\Theta_f(z)$は平行移動の複素座標$z$を変数にとります。後述の評価を適用できるよう、基準の周期尺度$J$を座標$z$に掛けて正規化します。
:::

---

### 補助組 $P = (q_0, d)$・円分CM体 $E$ と無限素点の座標

<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の二重フィルタと<!--ch:cm-fields-inert-primes-->[第43章](./ch43-cm-fields-and-inert-primes.md)<!--/ch-->の分解法則を受けて、**ルーク・サーナウ**（Luke Sernau）らによる短縮版の形式証明[`[Ser26]`](../references/bibliography.md#bib-ser26)が用いる数体・CM型・標準エルミート空間を定めよう。本節では、標準エルミート空間の条件`IsStd`、整テータ関数$\Theta_f$と直線テイラー展開の定理`taylor_line_eq_subst_jetSeries`、ならびに周期尺度`jetScale`の絶対値公式`norm_jetScale_sq`を[`[Ser26]`](../references/bibliography.md#bib-ser26)から用い、非分解素数に対する$p \nmid q_1$、$K \cap \mathbb{Q}(e(1/q_1)) = \mathbb{Q}$と$E$のCM体構造、および命題 50.1 のノルム変換を本書で証明する。

<a id="def-50-1"></a>
> **定義 50.1（補助組 $P = (q_0, d)$・円分CM体 $E$・CM型 $\Phi$ とテータ核 $\Theta_f$）**
>
> 1. **補助組 $P = (q_0, d)$ と虚$2$次体 $K$**
>    $q_0 \in \mathbb{N}$を$18480 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$の正の倍数とし、$d \in \mathcal{P}$を合同条件
>
>    $$
>    d \equiv \frac{q_0}{2} - 1 \pmod{q_0}
>    $$
>
>    を満たす素数とする。$P := (q_0, d)$とおき、虚$2$次体$K := \mathbb{Q}(\sqrt{-d})$を定める（<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->より$d \equiv 7 \pmod 8$、基本判別式$-d$、$\mathcal{O}_K = \mathbb{Z}\bigl[\frac{1 + \sqrt{-d}}{2}\bigr]$、かつ$q_0$の全素因数は$K$で分解する）。複素埋め込み$\iota_K\colon K \hookrightarrow \mathbb{C}$を$\iota_K(\sqrt{-d}) := i\sqrt{d}$で固定する。
> 2. **スケール法 $q_1$ と円分CM体 $E$**
>    正の整数$s \in \mathbb{N}$に対し、$\lfloor\log_3 s\rfloor \in \mathbb{Z}_{\ge 0}$を用いて
>
>    $$
>    \begin{aligned}
>    \ell_0 &:= 3^{\lfloor\log_3 s\rfloor + 4}, \\
>    q_1 &:= 3\ell_0\, 2^s q_0
>    \end{aligned}
>    $$
>
>    と定め、円分体$K_{q_1} := \mathbb{Q}(e(1/q_1)) \subset \mathbb{C}$と合成体$E := K(e(1/q_1)) \subset \mathbb{C}$を置く（$e(1/q_1) = e^{2\pi i / q_1}$）。
> 3. **CM型 $\Phi$ の単元群との同一視**
>    体埋め込みの集合$\Phi := \{\sigma\colon E \hookrightarrow \mathbb{C} : \sigma|_K = \iota_K\}$をとる。各$\tau \in (\mathbb{Z}/q_1\mathbb{Z})^\times$に対し$\sigma_\tau|_K = \iota_K$かつ$\sigma_\tau\bigl(e(1/q_1)\bigr) := e(\tau/q_1)$を満たす埋め込み$\sigma_\tau \in \Phi$を通じて、$\Phi$を$(\mathbb{Z}/q_1\mathbb{Z})^\times$と同一視する（添字$\tau \in (\mathbb{Z}/q_1\mathbb{Z})^\times$は上半平面の変数$\tau \in \mathbb{H}$と文脈で区別する）。
> 4. **標準エルミート空間 $V$ と整テータ関数 $\Theta_f(z)$**
>    階数$n \in \mathbb{N}$に対し、$V$を$E$上の標準エルミート空間（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`IsStd`、すなわちすべての実素点で符号がすべて正の$(n, 0)$であり、局所エルミート構造を指定するアデールの基点が単位元$1$である総正定値エルミート空間）とする。無限素点$\Phi$上の座標空間$\mathbb{C}^{\Phi \times \{1, \dots, n\}}$の元$z = (z_{\tau, i})_{\tau \in \Phi,\, 1 \le i \le n}$にユークリッドノルム$\lVert z\rVert^2 := \sum_{\tau \in \Phi}\sum_{i=1}^n \lvert z_{\tau, i}\rvert^2$を定める。
>
>    [`[Ser26]`](../references/bibliography.md#bib-ser26)のテータ汎関数$\theta$と無限成分上のハイゼンベルク平行移動作用$\varrho(z)$を用いて、$V$上のテストベクトル$f$に対し$\mathbb{C}^{\Phi \times \{1, \dots, n\}}$上の整関数$\Theta_f$を
>
>    $$
>    \Theta_f(z) := \theta\bigl(\varrho(z)f\bigr)\exp\!\left(\frac{\lVert z\rVert^2}{2}\right)
>    $$
>
>    で定義する。

定義 50.1 (2), (3)の整合性を手で証明しよう。まず$2 \mid q_0$かつ$3 \mid q_0$（$18480 \mid q_0$）であり、$q_1 = 3\ell_0 2^s q_0$に加わる新たな素因数は$2$と$3$だけだから、$q_1$と$q_0$はまったく同じ素因数集合を持つ。したがって素数$p \in \mathcal{P}$が$K$で分解しない（$\chi_{-d}(p) \ne +1$、すなわち不活性または分岐$p = d$）ならば、<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref--> (2)の対偶により$p \nmid q_0$、ゆえに自動的に

$$
p \nmid q_1
$$

が成り立つ。よって$(p \bmod q_1) \in (\mathbb{Z}/q_1\mathbb{Z})^\times$であり、後に現れる$-p^e \tau \pmod{q_1}$はすべての$e \in \mathbb{Z}_{\ge 0}$でつねに$\Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$に属する。

次に$K \cap K_{q_1} = \mathbb{Q}$と$\Phi$の構成を確かめる。$d$自身も$d \nmid q_1$を満たすため、円分体$K_{q_1} = \mathbb{Q}(e(1/q_1))$では<!--ref:cm-fields-inert-primes#thm-43-3|第{n}章 定理 {n}.3-->[第43章 定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref--> (2)（$\nu_d(q_1) = 0,\ e = \varphi(1) = 1$）より$d$は不分岐であり、$d\mathcal{O}_{K_{q_1}} = \mathfrak{P}_1 \cdots \mathfrak{P}_g$は相異なる素イデアルの積に分かれる。一方、$K = \mathbb{Q}(\sqrt{-d})$では<!--ref:cm-fields-inert-primes#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref--> (3)より$d\mathcal{O}_K = \mathfrak{p}^2$（$\mathfrak{p}$は$\mathcal{O}_K$の素イデアル）と分岐する。

$[K : \mathbb{Q}] = 2$ゆえ、部分体$K \cap K_{q_1}$は$\mathbb{Q}$か$K$に一致する。もし$K \subseteq K_{q_1}$なら$\mathcal{O}_K \subseteq \mathcal{O}_{K_{q_1}}$であり、$d\mathcal{O}_K = \mathfrak{p}^2$を$\mathcal{O}_{K_{q_1}}$へ拡大したイデアルは

$$
d\mathcal{O}_{K_{q_1}} = (\mathfrak{p}\mathcal{O}_{K_{q_1}})^2
$$

を満たす。$d \ne 0$かつ$d \notin \mathcal{O}_{K_{q_1}}^\times$（$d\mathcal{O}_{K_{q_1}} \subsetneq \mathcal{O}_{K_{q_1}}$）と直前の$2$乗の等式より、$\mathfrak{p}\mathcal{O}_{K_{q_1}}$も非零真イデアルである。よってその素イデアル分解を$2$乗すれば$d\mathcal{O}_{K_{q_1}}$のすべての素イデアル指数が$2$以上の偶数となり、一意分解（<!--ref:number-fields#thm-42-2|第{n}章 定理 {n}.2-->[第42章 定理 42.2](./ch42-number-fields-and-inert-primes.md#thm-42-2)<!--/ref--> (1)）のもとで上の不分岐分解と矛盾する。

したがって$K \cap K_{q_1} = \mathbb{Q}$である。とくに$\sqrt{-d} \notin K_{q_1}$ゆえ、$X^2 + d \in K_{q_1}[X]$は$K_{q_1}$に根を持たず既約である（<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)）。ゆえに$E = K_{q_1}(\sqrt{-d}) \cong K_{q_1}[X]/(X^2 + d)$は$K_{q_1}$-基底$(1, \sqrt{-d})$を持ち、$[E : K_{q_1}] = 2$、$[E : \mathbb{Q}] = 2\varphi(q_1)$、$[E : K] = \varphi(q_1)$が成り立つ。

各$\tau \in (\mathbb{Z}/q_1\mathbb{Z})^\times$が定める$K_{q_1}$の埋め込み$\sigma_\tau^0\bigl(e(1/q_1)\bigr) = e(\tau/q_1)$は、基底$(1, \sqrt{-d})$（$x, y \in K_{q_1}$）上で次の$2$通りに$E$へ延長され、これら$2\varphi(q_1)$個が$E$の複素埋め込み全体を尽くす：

$$
\begin{aligned}
\sigma_\tau\bigl(x + y\sqrt{-d}\bigr) &:= \sigma_\tau^0(x) + i\sqrt{d}\,\sigma_\tau^0(y), \\
\widetilde{\sigma}_\tau\bigl(x + y\sqrt{-d}\bigr) &:= \sigma_\tau^0(x) - i\sqrt{d}\,\sigma_\tau^0(y).
\end{aligned}
$$

どの埋め込みでも$\sqrt{-d} \mapsto \pm i\sqrt{d} \notin \mathbb{R}$となるため$E$は総虚体である。さらに$K_{q_1}$の内在的複素共役$\tau_{K_{q_1}}\bigl(e(1/q_1)\bigr) = e(-1/q_1)$（<!--ref:cm-fields-inert-primes#thm-43-3|第{n}章 定理 {n}.3-->[第43章 定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref--> (1)）を用いて

$$
\tau_E\bigl(x + y\sqrt{-d}\bigr) := \tau_{K_{q_1}}(x) - \tau_{K_{q_1}}(y)\,\sqrt{-d}
$$

と定めれば、$\tau_E \in \operatorname{Aut}(E)$はすべての埋め込みで$\sigma_\tau \circ \tau_E = \overline{\sigma_\tau} = \widetilde{\sigma}_{-\tau}$および$\widetilde{\sigma}_\tau \circ \tau_E = \overline{\widetilde{\sigma}_\tau} = \sigma_{-\tau}$を満たすから、<!--ref:cm-fields-inert-primes#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref--> (2)により$E$はCM体である。

また各複素共役対$\{\sigma_\tau, \overline{\sigma_\tau}\} = \{\sigma_\tau, \widetilde{\sigma}_{-\tau}\}$のうち、$K$への制限が$\iota_K$に一致するのは$\sigma_\tau$の側ちょうど$1$つである。したがって$\Phi = \{\sigma_\tau : \tau \in (\mathbb{Z}/q_1\mathbb{Z})^\times\}$は共役対の完全代表系（要素数$\#\Phi = \varphi(q_1)$のCM型）をなす。

最小の補助組$q_0 = 18480,\ d = 9239$（<!--ref:cm-fields-inert-primes#sec-43-2|第{n}章 §{n}.2-->[第43章 §43.2](./ch43-cm-fields-and-inert-primes.md#sec-43-2)<!--/ref-->）で$s = 1$（$\ell_0 = 3^4 = 81$）とおくと、$q_1 = 3 \cdot 81 \cdot 2^1 \cdot 18480 = 8{,}981{,}280$となる（$s = 1$は仕組みを調べる最小例であり、<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->以降で十分大きい$x$に合わせてとる$s$とは異なる）。

また[`[Ser26]`](../references/bibliography.md#bib-ser26)において、真空ベクトルの有限成分ハイゼンベルク平行移動たちが張る複素線形包を`V.finitePart`と記す。テストベクトル$f \in V.\mathrm{finitePart}$に対して、定理`taylor_line_eq_subst_jetSeries`により、任意の倍率$a \in \mathbb{C}$と方向$v = (v_{\tau, i}) \in \mathbb{C}^{\Phi \times \{1, \dots, n\}}$に対する$1$変数関数$t \mapsto \Theta_f(a t v)$の原点$t = 0$におけるテイラー展開は、倍率$a$込みで定まる多変数形式べき級数`V.jetSeries a f`（数式では$V.\mathrm{jetSeries}\;a\;f$）に$z_{\tau, i} = t v_{\tau, i}$を代入した級数と一致する（なお$V$の各因子および$\Theta_f$の表現論的構成の詳細は[`[Ser26]`](../references/bibliography.md#bib-ser26)による）。

---

### CM周期 $\Omega_0$ と正規化尺度 $J$

次の節以降で用いる$p$進評価やCM正規形を適用できるよう、変数$z$に掛かる基準の周期尺度$J$を定めよう。<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref--> (2)より、$\mathcal{O}_K = \mathbb{Z} \oplus \mathbb{Z}\frac{1 + \sqrt{-d}}{2}$の埋め込み像$\iota_K(\mathcal{O}_K) \subset \mathbb{C}$の基本平行四辺形面積（余体積）は$\frac{\sqrt{d}}{2}$である。したがってCM楕円曲線に付随するCM周期$\Omega_0 \in \mathbb{C}^\times$による周期格子$\Omega_0\,\iota_K(\mathcal{O}_K) \subset \mathbb{C}$は

$$
\operatorname{covol}\bigl(\Omega_0\,\iota_K(\mathcal{O}_K)\bigr) = \frac{\lvert\Omega_0\rvert^2\sqrt{d}}{2}
$$

を持つ。そこで[`[Ser26]`](../references/bibliography.md#bib-ser26)の定義`jetScale`に従い、モデル選択から定まる非零定数$\mathrm{periodFactor} \in \mathbb{C}^\times$を用いて周期尺度$J \in \mathbb{C}^\times$を

$$
J := \mathrm{periodFactor}\cdot\frac{\sqrt{2\pi/\sqrt{d}}}{\Omega_0}
$$

と定める（$\Omega_0,\ J$および次の$\Omega$は数体$E$の元とは仮定しない）。

この尺度$J$の通常の絶対値平方は、$E$の根判別式$\mathrm{rd}_E := \lvert d_E\rvert^{1/[E:\mathbb{Q}]} > 0$と対数微分$L'(1, \chi_{-d})/L(1, \chi_{-d})$で記述される。ここで$d \equiv 7 \pmod 8$は奇素数ゆえ、<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref--> (1)および<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->より$\chi_{-d}(n) = \left(\frac{n}{d}\right)$は法$d$の実ディリクレ指標であり、$\gcd(-1, d) = 1$で$\chi_{-d}(-1) = -1 \ne 1 = \chi_{0, d}(-1)$を満たすから**実非主指標**である。よって実非主指標に対する<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref--> (1)により$L(1, \chi_{-d}) > 0$（とくに$L(1, \chi_{-d}) \ne 0$）が保証される。

これと<!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (2)の$\gamma_{\mathrm{E}}$から正の実数

$$
\Omega := \exp\!\left(\gamma_{\mathrm{E}} - \operatorname{Re}\frac{L'(1, \chi_{-d})}{L(1, \chi_{-d})}\right)\cdot\frac{2\pi}{\mathrm{rd}_E}
$$

（CM周期$\Omega_0$とは別）を定めると、[`[Ser26]`](../references/bibliography.md#bib-ser26)の定理`norm_jetScale_sq`はチョウラ＝セルバーグの周期公式に基づき

$$
\lvert J\rvert^2 = \frac{1}{\Omega}
$$

を与える。ここから次のノルムスケーリングが直ちに従う。

<a id="prop-50-1"></a>
> **命題 50.1（周期尺度 $J$ の絶対値とノルムスケーリング）**
> 定義 50.1 の設定と$\Omega$の定義のもとで、$\lvert J\rvert^2 = \frac{1}{\Omega}$が成り立つとする。このとき$\mathrm{N}_{K/\mathbb{Q}}(u) = M$（$M \ge 0$）を満たす任意の元$u \in K$に対して、
>
> $$
> \lvert\iota_K(u)J\rvert^2 = \frac{M}{\Omega}
> $$
>
> が成り立つ。

**証明.** $u \in K = \mathbb{Q}(\sqrt{-d})$は有理数$a, b \in \mathbb{Q}$により$u = a + b\sqrt{-d}$と書ける。定義 50.1 (1)の$\iota_K(\sqrt{-d}) = i\sqrt{d}$と<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref--> (1)より$\lvert\iota_K(u)\rvert^2 = a^2 + d b^2 = \mathrm{N}_{K/\mathbb{Q}}(u) = M$である。よって

$$
\lvert\iota_K(u)J\rvert^2 = \lvert\iota_K(u)\rvert^2\,\lvert J\rvert^2 = \frac{M}{\Omega}
$$

を得る。$\blacksquare$

たとえば<!--ex:cm-theta-behrend#exr-50-1|問題 {n}.1-->[問題 50.1](../exercises/ex50.md#exr-50-1)<!--/ex--> (2)では$u_1 = 2 + \frac{1 + \sqrt{-9239}}{2} \in \mathcal{O}_K$で$M = 2316$、$\lvert\iota_K(u_1)J\rvert^2 = \frac{2316}{\Omega}$となる。

このように解析側と付値側の双方で同じ尺度$J$を置くことで、付値側では次節以降の原点微分の$p$進整性評価（命題 50.2）とCM正規形（命題 50.3）が使え、解析側では$\lvert\iota_K(u)J\rvert^2 = M/\Omega$が<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->のグラム行列式上界に現れる（さらに$\Omega$内の$\gamma_{\mathrm{E}} - \operatorname{Re}\bigl(L'(1, \chi_{-d})/L(1, \chi_{-d})\bigr)$が<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->の定数$c_1$と結びつく）<!--mn:mn-50-2-->。

::: margin mn-50-2 | 二つの評価を結ぶ尺度 | 解析側と付値側の双方で同じ尺度$J$を置く
付値側では$J$を入れた級数展開に対して次節の$p$進評価を適用し、解析側では$\lvert J\rvert^2 = 1/\Omega$を通じてグラム行列式のサイズと$c_1$の項へ接続します。
:::

---

<a id="sec-50-2"></a>
## §50.2 原点微分と整性

::: prereq
### 算術の基本定理と自然数の$p$進付値$\nu_p(n)$ | <!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
素因数分解の一意性と素因数指数$\nu_p(n)$の加法性。

### 2次体の素数分解法則と内在的複素共役 | <!--ref:cm-fields-inert-primes#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->
$2$次体における素数の分解・不活性・分岐、および複素共役自己同型。

### $p$進整数環$\mathbb{Z}_p$とその分数体$\mathbb{Q}_p$上の付値 | <!--ref:hermitian-lattices#def-48-3|第{n}章 定義 {n}.3-->[第48章 定義 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-3)<!--/ref-->・<!--ref:hermitian-lattices#lem-48-1|補題 {n}.1-->[補題 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#lem-48-1)<!--/ref-->
$\mathbb{Z}_p$と$\mathbb{Q}_p$上の$p$進付値の基本性質。

### 補助組$P = (q_0, d)$・円分CM体$E$と整テータ関数$\Theta_f$ | <!--ref:cm-theta-behrend#def-50-1|§{n}.1 定義 {n}.1-->[§50.1 定義 50.1](#def-50-1)<!--/ref-->
$K, E, \Phi$および$V$上の$\Theta_f(z)$と`jetSeries`の定義。
:::

### $p$進絶対値の小ささと通常の大きさ・$\mathbb{C}_p$の規約

非零整数$a \in \mathbb{Z} \setminus \{0\}$が$\nu_p(a) \ge k$（$k \in \mathbb{Z}_{\ge 0}$）を満たせば$p^k \mid a$ゆえ、通常の絶対値は

$$
\lvert a\rvert \ge p^{\nu_p(\lvert a\rvert)} = \lvert a\rvert_p^{-1} \ge p^k
$$

と下から抑えられる（たとえば$p = 19,\ k = 2$で$\lvert a\rvert_{19} \le 19^{-2}$なら$\lvert a\rvert \ge 361$）。ただし$a = 0$では$\nu_p(0) = +\infty$でも$\lvert 0\rvert = 0$となるため、非零性・線形独立性の保証（<!--ch:theta-lifts-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)<!--/ch-->）と、一般の代数的数へ拡張する積公式（<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->）が不可欠になる。

<!--ref:hermitian-lattices#lem-48-1|第{n}章 補題 {n}.1-->[第48章 補題 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#lem-48-1)<!--/ref-->の$\mathbb{Z}_p, \mathbb{Q}_p$を代数閉包の完備化$\mathbb{C}_p$へ延長し、さらに$\mathbb{C}$からの埋め込みを固定するには、[`[Ser26]`](../references/bibliography.md#bib-ser26)の$p$進素点設定`PadicPlace`（付値の延長と固定埋め込みの枠組み）を用いる。

<a id="def-50-2"></a>
> **定義 50.2（$\mathbb{C}_p$上の付値・固定環準同型 $\iota_p$ と多変数原点微分）**
> 素数$p \in \mathcal{P}$を固定する。
>
> 1. **$\mathbb{C}_p$上の$p$進付値と$p$整性**
>    $\mathbb{Q}_p$の代数閉包$\overline{\mathbb{Q}_p}$の完備化を$\mathbb{C}_p$とし、$v_p(p) = 1$と正規化された拡張加法付値$v_p\colon \mathbb{C}_p \to \mathbb{R} \cup \{+\infty\}$（$v_p(0) = +\infty$、$v_p(xy) = v_p(x) + v_p(y)$、$v_p(x + y) \ge \min(v_p(x), v_p(y))$）と、対応する$p$進絶対値
>
>    $$
>    \lvert x\rvert_p := p^{-v_p(x)} \qquad (\lvert 0\rvert_p := 0)
>    $$
>
>    を考える（強三角不等式$\lvert x + y\rvert_p \le \max(\lvert x\rvert_p, \lvert y\rvert_p)$を満たす）。部分環$\mathcal{O}_{\mathbb{C}_p} := \{x \in \mathbb{C}_p : v_p(x) \ge 0\} = \{x \in \mathbb{C}_p : \lvert x\rvert_p \le 1\}$の元を**$p$整**（$p$-integral）という。
> 2. **固定環準同型 $\iota_p\colon \mathbb{C} \to \mathbb{C}_p$**
>    単位元$1$を保つ環準同型$\iota_p\colon \mathbb{C} \to \mathbb{C}_p$を各素数$p$ごとに$1$つ固定する（体$\mathbb{C}$からの単位的環準同型ゆえ$\iota_p$は自動的に単射であり、全射である必要はない）。形式べき級数$G(z) = \sum_\nu c_\nu z^\nu \in \mathbb{C}[[z]]$に対し、$\iota_p G \in \mathbb{C}_p[[z]]$は各係数へ$\iota_p$を施した形式べき級数$\sum_\nu \iota_p(c_\nu)z^\nu$を表す。
> 3. **多重添字と原点微分（ジェット）**
>    有限な座標添字集合$I$に対し、多重添字$\nu = (\nu_j)_{j \in I} \in \mathbb{Z}_{\ge 0}^I$の大きさ・階乗・単項式・形式偏微分を次で定める：
>
>    $$
>    \begin{aligned}
>    \lvert\nu\rvert &:= \sum_{j \in I} \nu_j, \\
>    \nu! &:= \prod_{j \in I} \nu_j!, \\
>    z^\nu &:= \prod_{j \in I} z_j^{\nu_j}, \\
>    \partial^\nu &:= \prod_{j \in I} \left(\frac{\partial}{\partial z_j}\right)^{\nu_j}.
>    \end{aligned}
>    $$
>
>    多項式$Q(z) = \sum_\nu Q_\nu z^\nu \in \mathbb{C}_p[z]$と形式べき級数$F(z) = \sum_\nu c_\nu z^\nu \in \mathbb{C}_p[[z]]$に対し、作用素$Q(\partial) := \sum_\nu Q_\nu\,\partial^\nu$を$F$に施して原点$z = 0$で評価した値を$\bigl(Q(\partial)F\bigr)(0) \in \mathbb{C}_p$と記す。

ここで$4$点を確認しておこう。第$1$に、$v_p$の値は整数に限らない。$\mathbb{Q}_p$の代数閉包$\overline{\mathbb{Q}_p} \subset \mathbb{C}_p$内で多項式$X^{p^2 - 1} - p = 0$の根$\varpi \in \overline{\mathbb{Q}_p}$をとれば、$(p^2 - 1)v_p(\varpi) = v_p(p) = 1$より$v_p(\varpi) = \frac{1}{p^2 - 1} \in \mathbb{Q}$となる。

第$2$に、$\iota_p\colon \mathbb{C} \to \mathbb{C}_p$は純粋に代数的な環準同型であり**連続写像ではない**。たとえば有理数列$p^{-k}$は通常の絶対値では$0$へ収束するが、$p$進ノルムは$\lvert p^{-k}\rvert_p = p^k$と発散する。そのため解析的無限和の記号を$\iota_p$でそのまま移送せず、定義 50.2 (2)のように原点での形式べき級数の各係数を$\iota_p$で移して扱う<!--mn:mn-50-3-->。

::: margin mn-50-3 | 代数準同型と距離の違い | 原点での形式べき級数の各係数を$\iota_p$で移して扱う
$\mathbb{C}$の通常距離と$\mathbb{C}_p$の$p$進距離はまったく両立しません。そのため級数和を保ったまま$\iota_p$を通すことはできず、原点テイラー展開の各係数という代数的なデータだけを取り出してから$\iota_p$を施します。
:::

第$3$に、$p$整性（$\mathcal{O}_{\mathbb{C}_p}$への所属）は素数$p$ごとの局所条件であり、たとえば$p = 19$では$v_{19}(1/2) = 0$ゆえ$\frac{1}{2} \in \mathcal{O}_{\mathbb{C}_{19}}$だが$\frac{1}{2} \notin \mathbb{Z}$である。第$4$に、$2$変数$\nu = (2, 3)$では$\lvert\nu\rvert = 5,\ \nu! = 2!\,3! = 12$、$\partial_1^2\partial_2^3(z_1^2 z_2^3) = 12$となる。

---

### 1変数と多変数の原点微分・$p$進整性定理

$1$変数の形式べき級数$f(z) = \sum_{m=0}^\infty c_m z^m$（$c_m \in \mathcal{O}_{\mathbb{C}_p}$）の変数$z$に$h \in \mathbb{C}_p$を掛けて$f_h(z) := f(hz)$とし、原点で$l$回微分すると

$$
f_h^{(l)}(0) = l!\,c_l\,h^l
$$

を得る。$l! \in \mathbb{N}$より$\nu_p(l!) \ge 0$、すなわち$\lvert l!\rvert_p = p^{-\nu_p(l!)} \le 1$であるから、**階乗$l!$は$p$進ノルムを決して大きくしない**（$0 \le l < p$では$\lvert l!\rvert_p = 1$で変わらず、$l \ge p$、たとえば$p = 19,\ l = 19$では$\lvert 19!\rvert_{19} = \frac{1}{19} < 1$と実際に縮める）。次の定理はこれを一般の有限変数へ拡張する。

<a id="thm-50-1"></a>
> **定理 50.1（多変数形式べき級数の原点微分・斉次変換と $p$ 進整性）**
> 有限添字集合$I$上の変数$z = (z_j)_{j \in I}$に関する形式べき級数$F(z) = \sum_{\nu \in \mathbb{Z}_{\ge 0}^I} c_\nu z^\nu \in \mathbb{C}_p[[z]]$と、次数$l \in \mathbb{Z}_{\ge 0}$の同次多項式$Q(z) = \sum_{\lvert\nu\rvert = l} Q_\nu z^\nu \in \mathbb{C}_p[z]$を考える。
>
> 1. **原点微分公式とスケーリング則**
>    形式偏微分による原点評価は
>
>    $$
>    \bigl(Q(\partial)F\bigr)(0) = \sum_{\lvert\nu\rvert = l} Q_\nu\,\nu!\,c_\nu \tag{50.1}
>    $$
>
>    で与えられる。さらに任意のスカラー$h \in \mathbb{C}_p$に対し$F_h(z) := F(hz) = \sum_\nu c_\nu h^{\lvert\nu\rvert} z^\nu$とおくと、
>
>    $$
>    \bigl(Q(\partial)F_h\bigr)(0) = h^l\,\bigl(Q(\partial)F\bigr)(0)
>    $$
>
>    が成り立つ（$l = 0,\ h = 0$のときは$0^0 := 1$と規約する）。
> 2. **$p$進整性の十分条件**
>    $\lvert\nu\rvert = l$を満たすすべての多重添字$\nu$について$Q_\nu \in \mathcal{O}_{\mathbb{C}_p}$かつ$c_\nu \in \mathcal{O}_{\mathbb{C}_p}$であるならば、
>
>    $$
>    \bigl\lvert\bigl(Q(\partial)F\bigr)(0)\bigr\rvert_p \le 1
>    $$
>
>    すなわち$\bigl(Q(\partial)F\bigr)(0) \in \mathcal{O}_{\mathbb{C}_p}$であり、さらに任意の$h \in \mathbb{C}_p$に対して
>
>    $$
>    \bigl\lvert\bigl(Q(\partial)F_h\bigr)(0)\bigr\rvert_p \le \lvert h\rvert_p^l
>    $$
>
>    が成り立つ。

**証明.** **(1)** 偏微分と原点評価は$\mathbb{C}_p$-線形であり、各$\mu \in \mathbb{Z}_{\ge 0}^I$を固定したとき$1$変数の計算を座標ごとに積にすれば

$$
(\partial^\mu z^\nu)(0)
= \prod_{j \in I} \left(\left(\frac{d}{dz_j}\right)^{\mu_j} z_j^{\nu_j}\right)\!(0)
= \begin{cases}
\nu! & (\nu = \mu), \\
0 & (\nu \ne \mu)
\end{cases}
$$

を得る。$Q(z) = \sum_{\lvert\mu\rvert = l} Q_\mu z^\mu$は有限和ゆえ項別適用でき、式`(50.1)`が従う。$F_h$の係数$c_\nu h^{\lvert\nu\rvert}$を式`(50.1)`に代入すれば、すべての$\nu$で$\lvert\nu\rvert = l$ゆえ$\bigl(Q(\partial)F_h\bigr)(0) = h^l\,\bigl(Q(\partial)F\bigr)(0)$を得る（$l = 0$では$\nu = 0$のみで成立）。

**(2)** 各$\nu$（$\lvert\nu\rvert = l$）について$\lvert Q_\nu\rvert_p \le 1$、$\lvert c_\nu\rvert_p \le 1$、かつ$\nu! \in \mathbb{N}$より$\lvert\nu!\rvert_p \le 1$であるから、$\lvert Q_\nu\,\nu!\,c_\nu\rvert_p \le 1$となる。強三角不等式$\lvert x + y\rvert_p \le \max(\lvert x\rvert_p, \lvert y\rvert_p)$を有限和に繰り返し適用すれば、和の項目数に関わらず$\bigl\lvert(Q(\partial)F)(0)\bigr\rvert_p \le 1$が従い、(1)のスケーリング則から$\bigl\lvert(Q(\partial)F_h)(0)\bigr\rvert_p \le \lvert h\rvert_p^l$を得る。$\blacksquare$

強三角不等式のおかげで、変数の個数や次数$l$が増えても項数による増大が一切起きない点が要である。

---

### 正規化CMテータ級数の原点微分と整性

続いて、定理 50.1 の形式微分の枠組みのもとで、CMテータ関数の原点微分に対する$p$進整性を導入しよう（テータ級数の原点微分の整性そのものは定理 50.1 だけから従うものではなく、[`[Ser26]`](../references/bibliography.md#bib-ser26)の算術的評価を用いる）。素数$p \in \mathcal{P}$と固定環準同型$\iota_p\colon \mathbb{C} \to \mathbb{C}_p$をとるごとに、$\mathbb{C}$の部分環

$$
R_p := \bigl\{z \in \mathbb{C} : \lvert\iota_p(z)\rvert_p \le 1\bigr\} = \iota_p^{-1}(\mathcal{O}_{\mathbb{C}_p})
$$

をおく。[`[Ser26]`](../references/bibliography.md#bib-ser26)では非零の整レベルパラメータ$\delta \in \mathcal{O}_K \setminus \{0\}$に対し、階数$n$の真空ベクトルに定数`vacuumScale`の$n$乗を乗じたベクトル`intVacuum`を定める。そして、固定した素数$p$の上にある有限素点$w \mid p$すべてで$\delta x$が整となるアデール点$x$を動かしたとき、`intVacuum`の有限側ハイゼンベルク平行移動たちが生成する**$R_p$-加群（有限$R_p$-線形結合の全体）**を`standardData`（$\mathrm{standardData}(V, \delta)$）と定義している。

この$\mathrm{standardData}(V, \delta)$は素数$p$と$\iota_p$ごとに定まる$R_p$-加群（複素ベクトル空間ではない）であって$V.\mathrm{finitePart}$に含まれ、有限成分の平行移動作用には交換関係由来の位相因子が伴う。任意の$f \in \mathrm{standardData}(V, \delta)$と$c \in \mathbb{C}$に対し、`V.jetSeries (cJ) f`（$\in \mathbb{C}[[z]]$）の各係数を$\iota_p$で移した形式べき級数を

$$
F_{f, cJ}(z) := \iota_p\bigl(V.\mathrm{jetSeries}\;(cJ)\;f\bigr)(z) \in \mathbb{C}_p[[z]]
$$

と記す。[`[Ser26]`](../references/bibliography.md#bib-ser26)は、任意の素数$p \in \mathcal{P}$（および固定した$\iota_p$）に対し、その素数$p$ごとに上記の$R_p$、$f \in \mathrm{standardData}(V, \delta)$、および$R_p$係数多項式$P \in R_p[z]$をとるとき、次の2定理を示している：
1. 基準倍率$c_0 := \iota_K(\overline{\delta})\,d$（$\overline{\delta} := \tau_K(\delta) \in \mathcal{O}_K$）において、**非斉次多項式も含む**任意の$P \in R_p[z]$に対し、$\bigl\lvert\bigl((\iota_p P)(\partial)F_{f, c_0 J}\bigr)(0)\bigr\rvert_p \le 1$が成り立つ（`norm_jet_jetSeries_le_one`）。
2. 任意の$l \in \mathbb{Z}_{\ge 0}$次**斉次多項式**$P \in R_p[z]$と任意の$c \in \mathbb{C}$に対し、$\iota_p$を介して$\bigl\lvert\bigl((\iota_p P)(\partial)F_{f, cJ}\bigr)(0)\bigr\rvert_p \le \bigl\lvert\iota_p\bigl(\frac{c}{\iota_K(\overline{\delta})\,d}\bigr)\bigr\rvert_p^l$が成り立つ（`norm_jet_jetSeries_le_pow`）。

単項式への適用と強三角不等式を用いれば、これらを$\mathcal{O}_{\mathbb{C}_p}$係数の任意の多項式$Q \in \mathcal{O}_{\mathbb{C}_p}[z]$へ拡張できる。

<a id="prop-50-2"></a>
> **命題 50.2（正規化CMテータ級数の原点微分の $p$ 進評価）**
> 定義 50.1 の標準エルミート空間$V$、素数$p \in \mathcal{P}$、固定環準同型$\iota_p\colon \mathbb{C} \to \mathbb{C}_p$、および$\delta \in \mathcal{O}_K \setminus \{0\}$をとる。$f \in \mathrm{standardData}(V, \delta)$と$F_{f, cJ}(z) := \iota_p\bigl(V.\mathrm{jetSeries}\;(cJ)\;f\bigr)(z)$に対し、次が成り立つ。
>
> 1. **基準スケール $c_0 = \iota_K(\overline{\delta})\,d$ での $p$ 整性**
>    非斉次も含む任意の多項式$Q \in \mathcal{O}_{\mathbb{C}_p}[z]$に対し、
>
>    $$
>    \Bigl\lvert \bigl(Q(\partial)F_{f, \iota_K(\overline{\delta}) d J}\bigr)(0) \Bigr\rvert_p \le 1
>    $$
>
>    が成り立つ。
> 2. **一般の $c \in \mathbb{C}$ に対する斉次スケール評価**
>    任意の$l \in \mathbb{Z}_{\ge 0}$次同次多項式$Q \in \mathcal{O}_{\mathbb{C}_p}[z]$と任意の$c \in \mathbb{C}$に対し、
>
>    $$
>    \Bigl\lvert \bigl(Q(\partial)F_{f, cJ}\bigr)(0) \Bigr\rvert_p \le \left\lvert \iota_p\!\left(\frac{c}{\iota_K(\overline{\delta})\,d}\right)\right\rvert_p^l
>    $$
>
>    が成り立つ（$\overline{\delta} = \tau_K(\delta)$は埋め込み$\iota_K$のもとで$\overline{\iota_K(\delta)}$に一致する）。

**証明.** 各多重添字$\nu$に対する単項式$P_\nu(z) := z^\nu$は係数$1 \in R_p$（$\iota_p(1) = 1$）を持つ斉次多項式$P_\nu \in R_p[z]$であるから、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`norm_jet_jetSeries_le_one`よりすべての$\nu$で$\bigl\lvert(\partial^\nu F_{f, c_0 J})(0)\bigr\rvert_p \le 1$、また`norm_jet_jetSeries_le_pow`より$\lvert\nu\rvert = l$なるすべての$\nu$で

$$
\bigl\lvert(\partial^\nu F_{f, cJ})(0)\bigr\rvert_p \le \left\lvert\iota_p\!\left(\frac{c}{\iota_K(\overline{\delta})\,d}\right)\right\rvert_p^l
$$

が成り立つ。よって係数$Q_\nu \in \mathcal{O}_{\mathbb{C}_p}$（$\lvert Q_\nu\rvert_p \le 1$）を持つ任意の有限和$Q(z) = \sum_\nu Q_\nu z^\nu \in \mathcal{O}_{\mathbb{C}_p}[z]$に対し、原点微分の$\mathbb{C}_p$-線形性$\bigl(Q(\partial)F\bigr)(0) = \sum_\nu Q_\nu (\partial^\nu F)(0)$と強三角不等式から(1), (2)がともに従う。$\blacksquare$

ここで$3$点を明確にしておこう。第$1$に、命題 50.2 の(1)と全次数$l \in \mathbb{Z}_{\ge 0}$にわたる(2)は互いに導き合える。(2)を全次数$l$で既知とすれば、$c = c_0$とおいて一般の$Q = \sum_l Q_l \in \mathcal{O}_{\mathbb{C}_p}[z]$を斉次成分$Q_l$へ分解し、強三角不等式を適用して(1)を回収できる。逆に(1)からも、$h := \iota_p(c/c_0)$に対する$F_{f, cJ}(z) = F_{f, c_0 J}(hz)$と定理 50.1 (1)のスケーリング則を単項式ごとに適用することで(2)が従う。

ここでの深い内容は、分解素数も含む**すべての素数$p \in \mathcal{P}$**に対してCMテータ級数の原点微分の$p$整性そのもの（`norm_jet_jetSeries_le_one`）を確立する点にある。これは定理 50.1 の初等的な係数評価だけや、次節の特定の非分解素数での計算から自動的に得られるものではない。

第$2$に、**原点微分の整性は展開係数すべての整性とは異なる**<!--mn:mn-50-4-->。たとえば$1$変数べき級数$F(z) = \frac{z^p}{p} \in \mathbb{C}_p[[z]]$は展開係数$\frac{1}{p} \notin \mathcal{O}_{\mathbb{C}_p}$を持つが、$p$階原点微分は$p!\cdot\frac{1}{p} = (p - 1)! \in \mathcal{O}_{\mathbb{C}_p}$（他階は$0$）ゆえ、任意の$Q \in \mathcal{O}_{\mathbb{C}_p}[z]$で$\bigl\lvert(Q(\partial)F)(0)\bigr\rvert_p \le 1$となる。

::: margin mn-50-4 | 原点微分と展開係数の違い | 原点微分の整性は展開係数すべての整性とは異なる
定理 50.1 (2)は全係数$c_\nu$が$p$整なら原点微分も$p$整であることを与えますが、命題 50.2 (1)が保証するのは階乗を伴う原点微分$(Q(\partial)F)(0)$の$p$整性です。実際、次節の正規形では指数部分に$1/p$の分母が現れ、展開係数自体は$p$整とは限りません。
:::

第$3$に、分母$\iota_K(\overline{\delta})\,d$の働きを確認しよう。$\delta = 1$としたとき、$c_0 = d$が$p$進単元（$\lvert d\rvert_p = 1$）になるのは**$p \ne d$の場合に限られる**。このとき$\iota_p(c) \in \mathcal{O}_{\mathbb{C}_p}$なら(2)の右辺は$1$以下（$v_p \ge 0$）となるが、分岐素数$p = d$（$\delta = 1,\ \lvert\iota_d(c)\rvert_d = 1$）では右辺に$d^l$が残る。また分解素数$p \mid \mathrm{N}_{K/\mathbb{Q}}(\delta)$では$\iota_p\bigl(\iota_K(\delta)\bigr)$と$\iota_p\bigl(\iota_K(\overline{\delta})\bigr)$の付値が異なり得るため、分母には共役$\overline{\delta}$が現れる（<!--ex:cm-theta-behrend#exr-50-2|問題 {n}.2-->[問題 50.2](../exercises/ex50.md#exr-50-2)<!--/ex--> (2)で計算する）。

---

<a id="sec-50-3"></a>
## §50.3 不活性素数での付値

::: prereq
### オイラーの規準と補助法 $18480 \mid q_0$ の分解条件 | <!--ref:quadratic-twists-auxiliary#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#lem-33-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->
奇素数法における$a^{(p-1)/2}$の剰余判定と、$18480 \mid q_0$に対する虚$2$次体での分解・不活性条件。

### 円分CM体 $E$・CM型 $\Phi$ と整テータ関数 $\Theta_f$ | <!--ref:cm-theta-behrend#def-50-1|§{n}.1 定義 {n}.1-->[§50.1 定義 50.1](#def-50-1)<!--/ref-->
$q_1$の定義、非分解素数に対する$p \nmid q_1$、および$\Phi$の複素共役対代表。

### 原点微分のスケーリング則と正規化CMテータ級数の整性 | <!--ref:cm-theta-behrend#thm-50-1|§{n}.2 定理 {n}.1-->[§50.2 定理 50.1](#thm-50-1)<!--/ref-->・<!--ref:cm-theta-behrend#prop-50-2|命題 {n}.2-->[命題 50.2](#prop-50-2)<!--/ref-->
$\mathbb{C}_p$上の原点微分公式`(50.1)`とスケーリング則、および`standardData`に対する原点微分の$p$進評価。
:::

### 非分解素数におけるCM正規形

前節の命題 50.2 (2)の上界は、$\delta = 1,\ p \ne d,\ \lvert\iota_p(c)\rvert_p = 1$のとき値が$1$となり、この式だけでは付値$v_p \ge 0$しか保証されない（微分の階数$l$を大きくしても付値が$0$にとどまる余地が残る）。<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->で算術的積公式を駆動するには、微分の階数に比例して伸びる**正の$p$進付値下界**が必要になる。

その構造を与えるのが、$K = \mathbb{Q}(\sqrt{-d})$で分解しない素数$p$（$\chi_{-d}(p) \ne +1$）における形式べき級数$F(z) = F_{f, cJ}(z)$の**CM正規形**（normal form）である。[`[Ser26]`](../references/bibliography.md#bib-ser26)は正規形条件`HasNormalForm`を定式化し、定理`exists_hasNormalForm_jetSeries`によって次の存在を証明している（これを受けて以下の補題 50.1 と定理 50.2 は本書で証明する）。

<a id="prop-50-3"></a>
> **命題 50.3（非分解素数におけるCM正規形）**
> 定義 50.1 の補助組$P = (q_0, d)$、$s \in \mathbb{N}$、$q_1 = 3\ell_0 2^s q_0$、$\Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$、標準エルミート空間$V$をとる。素数$p \in \mathcal{P}$は$K = \mathbb{Q}(\sqrt{-d})$で**分解しない**（すなわち$\chi_{-d}(p) \ne +1$；よって§50.1より$p \nmid q_1$）とし、$\delta = 1$、$f \in \mathrm{standardData}(V, 1)$、$c \in \mathbb{C}$は$\iota_p(c) \in \mathcal{O}_{\mathbb{C}_p}$を満たすとする。
>
> 各$e \in \mathbb{Z}_{\ge 0}$に対し、$\Phi \times \{1, \dots, n\}$上の座標組を相手$-p^e \tau \in \Phi$と結ぶ$p^e + 1$次同次多項式を
>
> $$
> \Gamma_e(z) := \sum_{\tau \in \Phi}\sum_{i=1}^n z_{\tau, i}^{p^e}\, z_{-p^e \tau, i}
> $$
>
> と定める。このとき、形式べき級数$F(z) := F_{f, cJ}(z) \in \mathbb{C}_p[[z]]$に対し、$p$整係数べき級数$W \in \mathcal{O}_{\mathbb{C}_p}[[z]]$、$p$整定数族$\lambda_{e, j} \in \mathcal{O}_{\mathbb{C}_p}$、および$\varpi \in \mathbb{C}_p^\times$が存在して、$\mathbb{C}_p[[z]]$内の形式べき級数等式
>
> $$
> F(\varpi z) = W(z)\,\exp\!\left(\frac{\varpi^{p + 1}}{p}\sum_{e \in \mathcal{E}_p}\sum_{j = 0}^{\infty} \lambda_{e, j}\,\Gamma_e(z)^{p^j}\right)
> $$
>
> が成り立つ。ただし指数集合$\mathcal{E}_p$と$\varpi$の$p$進付値は次で与えられる：
>
> 1. **$p$が不活性（$\chi_{-d}(p) = -1$、素元$p$は$v_p(p) = 1$）のとき**：$\mathcal{E}_p = 2\mathbb{Z}_{\ge 0} + 1$（正の奇数全体）であり、$v_p(\varpi) = \frac{1}{p^2 - 1}$。
> 2. **$p = d$（分岐、素元$\sqrt{-d}$は$v_d(\sqrt{-d}) = \frac{1}{2}$）のとき**：$\mathcal{E}_d = \mathbb{Z}_{\ge 0}$（$e = 0$を含む非負整数全体）であり、$v_d(\varpi) = \frac{1}{2(d - 1)}$。

右辺の指数内の和は形式べき級数として完全に厳密である。実際、$\Gamma_e(z)^{p^j}$は次数$(p^e + 1)p^j \ge 2$の同次多項式ゆえ、任意の固定次数の成分には有限個の$(e, j)$しか寄与せず、$\exp(X) = \sum_{k=0}^\infty \frac{X^k}{k!}$も定数項を持たない級数$X$に対しては各次数ごとに有限和に切れる。

また、なぜ不活性素数$p$と正の奇数$e$で$\Gamma_e(z)$に相手$-p^e \tau \in \Phi$が現れるのかを、<!--ref:cm-theta-behrend#sec-50-1|§{n}.1-->[§50.1](#sec-50-1)<!--/ref-->の$E = K_{q_1} \oplus K_{q_1}\sqrt{-d}$の基底表示で確認しよう。$\sigma_\tau \in \Phi$に単純に複素共役をとっただけでは$\overline{\sigma_\tau} = \widetilde{\sigma}_{-\tau}$となり、$\sqrt{-d} \mapsto -i\sqrt{d}$と$K$上の埋め込み$\iota_K$を逆転させるため$\Phi$の外に出てしまう。

一方、不活性素数$p$は奇素数（$2 \mid q_0$は$K$で分解）かつ$\left(\frac{-d}{p}\right) = -1$であるから、オイラーの規準（<!--ref:quadratic-twists-auxiliary#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#lem-33-1)<!--/ref--> (1)）により$p$上の剰余体で$(\sqrt{-d})^p = (-d)^{(p - 1)/2}\sqrt{-d} \equiv -\sqrt{-d}$となり、正の奇数$e$回繰り返した$p^e$乗でも同様に$\sqrt{-d}$の像は$-\sqrt{-d}$へ移る一方、円分根の像は$p^e$乗される。この作用に対応する$E$の体自己同型を代数的に書くと、$p \nmid q_1$より円分体$K_{q_1}$上には$e(1/q_1) \mapsto e(p^e/q_1)$で定まる$\mathrm{Fr}_{p^e}^0 \in \operatorname{Aut}(K_{q_1})$が存在するため（円分多項式$\Phi_{q_1}$の根を根へ移す）、$E = K_{q_1} \oplus K_{q_1}\sqrt{-d}$（$X^2 + d$は$K_{q_1}$上既約）上で

$$
\psi_{p, e}\bigl(x + y\sqrt{-d}\bigr) := \mathrm{Fr}_{p^e}^0(x) - \mathrm{Fr}_{p^e}^0(y)\,\sqrt{-d}
$$

と定められる。

これに複素共役を合成すると、$\overline{\sigma_\tau \circ \psi_{p, e}}$は$K$上で再び$\iota_K$に一致し、$e(1/q_1)$を$e(-p^e\tau / q_1)$へ写すため$\Phi$内の元$\sigma_{-p^e \tau}$が得られる（なお<!--ref:cm-fields-inert-primes#thm-43-4|第{n}章 定理 {n}.4-->[第43章 定理 43.4](./ch43-cm-fields-and-inert-primes.md#thm-43-4)<!--/ref-->は相対剰余体ノルム$\mathrm{N}\mathfrak{p}$乗の場合の定理なので直接の根拠にはしない）。また分岐素数$p = d$での$\mathcal{E}_d = \mathbb{Z}_{\ge 0}$における$-d^e\tau$は[`[Ser26]`](../references/bibliography.md#bib-ser26)の`HasNormalForm`の定義であって、不活性素数・奇数$e$の説明を流用しない。

さらに、各$e$で写像$\tau \mapsto -p^e \tau \pmod{q_1}$は$\gcd(p, q_1) = 1$より$\Phi$上の全単射だが、$2$回施すと$\tau \mapsto p^{2e}\tau \pmod{q_1}$となるため**対合とは限らない**（たとえば$q_0 = 18480,\ p = 19,\ e = 1$では$19^2 = 361 \not\equiv 1 \pmod{q_1}$である）。

また<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref--> (2)より$18480 \mid q_0$の素因数$2, 3, 5, 7, 11$はすべて$K$で分解するため、$p = 2$は決して不活性でなく、非分解素数はすべて$p \ge 13$である。したがって不活性素数の指数前置因子$\frac{\varpi^{p+1}}{p}$の付値は

$$
\begin{aligned}
\frac{p + 1}{p^2 - 1} - 1
&= \frac{1}{p - 1} - 1 \\
&= -\frac{p - 2}{p - 1} \le -\frac{11}{12} < 0
\end{aligned}
$$

と必ず負になり、$\Gamma_e$が残る方向ではこの$p^{-1}$因子が付値下界を削る要因になる。

---

### ルジャンドル公式と非干渉座標集合での付値下界

命題 50.3 で変数を制限してすべての$\Gamma_e$を零にできれば、$F(\varpi z)$は$W(z) \in \mathcal{O}_{\mathbb{C}_p}[[z]]$へ帰着し、定理 50.1 から高い付値下界が得られる。その計算に必要な階乗の$p$進付値公式をまず証明しよう。非負整数$g \in \mathbb{Z}_{\ge 0}$の$p$進展開を$g = \sum_{r=0}^M a_r p^r$（$a_r \in \{0, 1, \dots, p - 1\}$、さらに$r > M$では$a_r := 0$と定める）とおき、$g$の**$p$進各桁の和**を$s_p(g) := \sum_{r=0}^M a_r \in \mathbb{Z}_{\ge 0}$と定める（$s_p(0) := 0$）。

<a id="lem-50-1"></a>
> **補題 50.1（ルジャンドルの階乗付値公式と対数的桁和評価）**
> 素数$p \in \mathcal{P}$と整数$g \in \mathbb{Z}_{\ge 0}$に対し、次が成り立つ。
>
> 1. **ルジャンドルの公式と$p$進桁和表示**
>
>    $$
>    \nu_p(g!) = \sum_{k=1}^{\infty} \left\lfloor\frac{g}{p^k}\right\rfloor = \frac{g - s_p(g)}{p - 1}.
>    $$
>
> 2. **桁和の上界と奇数べき和の分解（$g \ge 1$）**
>    $g \ge 1$のとき$\frac{s_p(g)}{p - 1} \le 1 + \lfloor\log_p g\rfloor \le 1 + \log_p g$であり、
>
>    $$
>    \begin{aligned}
>    \nu_p(g!) - \frac{g}{p^2 - 1}
>    &= \frac{p\,g}{p^2 - 1} - \frac{s_p(g)}{p - 1} \\
>    &= \sum_{\substack{e \ge 1 \\ e\text{ 奇数}}} \frac{g}{p^e} - \frac{s_p(g)}{p - 1} \\
>    &\ge \frac{p\,g}{p^2 - 1} - (1 + \log_p g)
>    \end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $g = 0, 1$では両辺ともに$0$である。$g \ge 2$のとき、$1 \le m \le g$で$p^k \mid m$となる個数は$\lfloor g/p^k\rfloor$個であり、$k > \log_p g$では$0$となるから、

$$
\begin{aligned}
\nu_p(g!)
&= \sum_{m=1}^g \nu_p(m) \\
&= \sum_{m=1}^g \sum_{\substack{k \ge 1 \\ p^k \mid m}} 1 \\
&= \sum_{k=1}^{\infty} \left\lfloor\frac{g}{p^k}\right\rfloor
\end{aligned}
$$

を得る。$g = \sum_{r=0}^M a_r p^r$（$0 \le a_r \le p - 1$、$r > M$で$a_r := 0$）を用いれば、任意の$k \ge 1$で$0 \le \sum_{r=0}^{k-1} a_r p^r \le \sum_{r=0}^{k-1}(p - 1)p^r = p^k - 1 < p^k$ゆえ$\lfloor g/p^k\rfloor = \sum_{r=k}^M a_r p^{r - k}$（$k > M$では空和$0$）である。和の順序を入れ替え$\sum_{k=1}^r p^{r - k} = \frac{p^r - 1}{p - 1}$を用いれば、

$$
\begin{aligned}
\nu_p(g!)
&= \sum_{r=1}^M a_r \sum_{k=1}^r p^{r - k} \\
&= \sum_{r=0}^M a_r \frac{p^r - 1}{p - 1} = \frac{g - s_p(g)}{p - 1}
\end{aligned}
$$

が従う。

**(2)** $g \ge 1$のとき最上位桁$M \ge 0$について$p^M \le g < p^{M+1}$ゆえ$M = \lfloor\log_p g\rfloor \le \log_p g$である。$0 \le a_r \le p - 1$より桁数は$M + 1$個だから$s_p(g) \le (M + 1)(p - 1)$となり、$\frac{s_p(g)}{p - 1} \le 1 + M = 1 + \lfloor\log_p g\rfloor \le 1 + \log_p g$を得る。さらに$\frac{1}{p - 1} - \frac{1}{p^2 - 1} = \frac{p}{p^2 - 1}$と等比級数

$$
\begin{aligned}
\sum_{\substack{e \ge 1 \\ e\text{ 奇数}}} \frac{1}{p^e}
&= \sum_{m=0}^{\infty} \frac{1}{p^{2m + 1}} \\
&= \frac{1/p}{1 - 1/p^2} = \frac{p}{p^2 - 1}
\end{aligned}
$$

から、両辺に$g$を掛けて$\frac{s_p(g)}{p - 1}$を引けば主張の等式と不等式が従う。$\blacksquare$

いま補題 50.1 と命題 50.3 を結びつけ、**相手座標を含まない非干渉座標集合**へ制限したときの付値下界を証明しよう。

<a id="thm-50-2"></a>
> **定理 50.2（不活性素数・非干渉座標集合における原点微分の付値下界）**
> 素数$p \in \mathcal{P}$が$K = \mathbb{Q}(\sqrt{-d})$で不活性（$\chi_{-d}(p) = -1$、$v_p(p) = 1$）であるとし、命題 50.3 の仮定を満たす正規形べき級数$F(z) = F_{f, cJ}(z) \in \mathbb{C}_p[[z]]$と$W \in \mathcal{O}_{\mathbb{C}_p}[[z]]$を考える。座標の部分集合$S \subseteq \Phi \times \{1, \dots, n\}$が次の非干渉条件を満たすと仮定する：
>
> $$
> \forall (\tau, i) \in S,\ \forall e \in 2\mathbb{Z}_{\ge 0} + 1,\qquad (-p^e \tau, i) \notin S.
> $$
>
> ここで$z_S$を$S$外の変数$z_{\tau, i}$（$(\tau, i) \notin S$）に$0$を代入した制限変数とする。このとき次が成り立つ。
>
> 1. **指数因子の消滅**：すべての正の奇数$e \in 2\mathbb{Z}_{\ge 0} + 1$で$\Gamma_e(z_S) = 0$であり、$F(\varpi z_S) = W(z_S) \in \mathcal{O}_{\mathbb{C}_p}[[z_S]]$が成り立つ。
> 2. **一般多重添字に対する付値下界**：台が$S$に含まれる任意の多重添字$\nu \in \mathbb{Z}_{\ge 0}^S$（$(\tau, i) \notin S$で$\nu_{\tau, i} = 0$とみなす）に対し、
>
>    $$
>    \begin{aligned}
>    v_p\bigl((\partial^\nu F)(0)\bigr)
>    &\ge \sum_{(\tau, i) \in S} \nu_p(\nu_{\tau, i}!) - \frac{\lvert\nu\rvert}{p^2 - 1} \\
>    &= \frac{p\,\lvert\nu\rvert}{p^2 - 1} - \sum_{(\tau, i) \in S} \frac{s_p(\nu_{\tau, i})}{p - 1}
>    \end{aligned} \tag{50.2}
>    $$
>
>    が成り立つ。
> 3. **$1$座標に沿う高階微分と正の主項・桁和損失**：とくに座標$(\tau_0, i_0)$がすべての正の奇数$e \in 2\mathbb{Z}_{\ge 0} + 1$に対して$-p^e \tau_0 \not\equiv \tau_0 \pmod{q_1}$を満たすとき、$S = \{(\tau_0, i_0)\}$をとれば任意の階数$g \in \mathbb{N}$に対して
>
>    $$
>    \begin{aligned}
>    v_p\bigl((\partial_{z_{\tau_0, i_0}}^g F)(0)\bigr)
>    &\ge \nu_p(g!) - \frac{g}{p^2 - 1} \\
>    &= \frac{p\,g}{p^2 - 1} - \frac{s_p(g)}{p - 1} \\
>    &= \sum_{\substack{e \ge 1 \\ e\text{ 奇数}}} \frac{g}{p^e} - \frac{s_p(g)}{p - 1} \\
>    &\ge \frac{p\,g}{p^2 - 1} - (1 + \log_p g)
>    \end{aligned} \tag{50.3}
>    $$
>
>    が成り立つ。

**証明.** **(1)** 任意の正の奇数$e$に対し、$\Gamma_e(z_S)$の各項$z_{\tau, i}^{p^e} z_{-p^e \tau, i}$は$(\tau, i) \notin S$なら$z_{\tau, i} = 0$、$(\tau, i) \in S$なら非干渉条件より$(-p^e \tau, i) \notin S$ゆえ$z_{-p^e \tau, i} = 0$となって消える。よって$\Gamma_e(z_S) = 0$となり、$\mathcal{E}_p = 2\mathbb{Z}_{\ge 0} + 1$より命題 50.3 の$\exp$の引数は$0$、すなわち$F(\varpi z_S) = W(z_S) \in \mathcal{O}_{\mathbb{C}_p}[[z_S]]$を得る。

**(2)** (1)より$F_S(z_S) := F(z_S)$と$W_S(z_S) := W(z_S) = \sum_{\mu} w_\mu z_S^\mu \in \mathcal{O}_{\mathbb{C}_p}[[z_S]]$は$F_S(z_S) = W_S(\varpi^{-1} z_S)$を満たす。単項式$Q(z_S) = z_S^\nu$に定理 50.1 (1)の式`(50.1)`とスケーリング則を適用すると、

$$
(\partial^\nu F)(0) = \bigl(\partial^\nu F_S\bigr)(0) = \varpi^{-\lvert\nu\rvert}\,\nu!\,w_\nu
$$

となる。命題 50.3 (1)の$v_p(\varpi) = \frac{1}{p^2 - 1}$と$v_p(w_\nu) \ge 0$、$v_p(\nu!) = \sum_{(\tau, i) \in S} \nu_p(\nu_{\tau, i}!)$を合わせれば、

$$
\begin{aligned}
v_p\bigl((\partial^\nu F)(0)\bigr)
&= v_p(\varpi^{-\lvert\nu\rvert}) + v_p(\nu!) + v_p(w_\nu) \\
&\ge \sum_{(\tau, i) \in S} \nu_p(\nu_{\tau, i}!) - \frac{\lvert\nu\rvert}{p^2 - 1}
\end{aligned}
$$

を得る。各$\nu_{\tau, i}$に補題 50.1 (1)を代入すれば式`(50.2)`が従う。

**(3)** $S = \{(\tau_0, i_0)\}$が非干渉条件を満たすため、(2)と補題 50.1 (2)から式`(50.3)`が従う。$\blacksquare$

式`(50.3)`において、$g = p$のときは$s_p(p) = 1$ゆえ、桁和を保った正確な式からは$\frac{p^2}{p^2 - 1} - \frac{1}{p - 1} = 1 - \frac{p}{p^2 - 1} > 0$とただちに正の下界が得られる。一方、桁和を最大値で粗く抑えた最後の対数型下界$\frac{pg}{p^2 - 1} - (1 + \log_p g)$は、$g = p$では$\frac{p^2}{p^2 - 1} - 2 = -\frac{p^2 - 2}{p^2 - 1} < 0$と負の値になり、正の下界に転じるのは$g$をさらに大きくとって線形主項$\frac{p}{p^2 - 1}g$が対数損失$1 + \log_p g$を上回ってからである。

---

<a id="sec-50-4"></a>
## §50.4 相手のある微分と損失

::: prereq
### ハッセ微分とステパノフ法の補助多項式 | <!--ref:hasse-derivatives#def-32-1|第{n}章 定義 {n}.1-->[第32章 定義 32.1](./ch32-character-sums-and-hasse-derivatives.md#def-32-1)<!--/ref-->・<!--ref:stepanov#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-stepanov-method-proof.md#thm-34-1)<!--/ref-->
標数$p$で階乗を回避するハッセ微分作用素$D^{(k)}$と、高い重複度をもつ補助多項式による評価の枠組み。

### 平方剰余の相互法則と最小補助組 $q_0 = 18480$ の分解条件 | <!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->
ルジャンドル記号の相互法則と、$q_0 = 18480,\ d = 9239$の分解条件。

### 円分CM体 $E$ と多変数原点微分公式 | <!--ref:cm-theta-behrend#def-50-1|§{n}.1 定義 {n}.1-->[§50.1 定義 50.1](#def-50-1)<!--/ref-->・<!--ref:cm-theta-behrend#thm-50-1|§{n}.2 定理 {n}.1-->[§50.2 定理 50.1](#thm-50-1)<!--/ref-->
標準エルミート空間とCM型$\Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$、および形式べき級数の原点微分公式`(50.1)`。

### CM正規形と非干渉座標集合での付値下界 | <!--ref:cm-theta-behrend#prop-50-3|§{n}.3 命題 {n}.3-->[§50.3 命題 50.3](#prop-50-3)<!--/ref-->・<!--ref:cm-theta-behrend#thm-50-2|定理 {n}.2-->[定理 50.2](#thm-50-2)<!--/ref-->
非分解素数における正規形$W\exp(\cdots)$と、ルジャンドル公式から導かれる非干渉集合上の付値下界。
:::

### 具体例の手計算：$d = 9239,\ p = 19$ と $2$ 変数形式模型

まず<!--ref:cm-theta-behrend#thm-50-2|§{n}.3 定理 {n}.2-->[§50.3 定理 50.2](#thm-50-2)<!--/ref-->を具体例で確かめよう。$q_0 = 18480,\ d = 9239$では$-9239 \equiv 14 \pmod{19}$であり、<!--ref:cm-fields-inert-primes#sec-43-2|第{n}章 §{n}.2-->[第43章 §43.2](./ch43-cm-fields-and-inert-primes.md#sec-43-2)<!--/ref-->の通り$\left(\frac{-5}{19}\right) = -1$、すなわち$p = 19$は$K = \mathbb{Q}(\sqrt{-9239})$で不活性である。最小例$s = 1,\ \ell_0 = 81,\ q_1 = 8{,}981{,}280$では$3 \mid q_1$かつ$19 \equiv 1 \pmod 3$であるため、$\tau \in \Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$が$\tau \equiv 1 \pmod 3$を満たせば、任意の正の奇数$e$について

$$
-19^e \tau \equiv -1^e \cdot 1 \equiv 2 \not\equiv 1 \pmod 3
$$

となる。よって$S := \{(\tau, i) \in \Phi \times \{1, \dots, n\} : \tau \equiv 1 \pmod 3\}$は定理 50.2 の非干渉条件を満たし、$1$座標$(\tau_0, 1) \in S$の$g = 19$階偏微分では$s_{19}(19) = 1$から

$$
v_{19}\bigl((\partial_{z_{\tau_0, 1}}^{19} F)(0)\bigr)
\ge 1 - \frac{19}{19^2 - 1} = \frac{341}{360} > 0
$$

という正の下界が得られる。

では、相手座標も同時に微分すると何が起こるのだろうか。実際のCMテータ級数から得られる式ではないが、正規形の結合構造$z^p w$を片方向だけ抜き出した**純粋な$2$変数形式べき級数の例**で仕組みを手計算しよう。$p$を奇素数、$v_p(\varpi) = \frac{1}{p^2 - 1}$、$a \in \mathbb{N}$とし、$F(z, w) \in \mathbb{C}_p[[z, w]]$を

$$
F(\varpi z, \varpi w) := (1 + z^a)\exp\!\left(\frac{\varpi^{p+1}}{p}\,z^p w\right)
$$

で定める。右辺を展開すると、

$$
\begin{aligned}
F(\varpi z, \varpi w)
&= \sum_{m=0}^{\infty} \frac{\varpi^{(p+1)m}}{p^m\, m!}\,z^{pm} w^m \\
&\quad + \sum_{m=0}^{\infty} \frac{\varpi^{(p+1)m}}{p^m\, m!}\,z^{a + pm} w^m
\end{aligned}
$$

となる。$\varpi z \mapsto z,\ \varpi w \mapsto w$と戻せば$z^b w^m$の係数に$\varpi^{-(b + m)}$が掛かるから、固定した$k \in \mathbb{Z}_{\ge 0}$に対し$w^k$を含む項は$z^{pk} w^k$と$z^{a + pk} w^k$の$2$個だけである（$a \ge 1$より$a + pk \ne pk$）。式`(50.1)`を$b = a + pk$に適用すると、

$$
\begin{aligned}
(\partial_z^{a + pk}\partial_w^k F)(0, 0)
&= (a + pk)!\,k!\cdot \frac{\varpi^{(p+1)k}}{p^k\,k!}\,\varpi^{-(a + pk + k)} \\
&= \frac{(a + pk)!\,\varpi^{-a}}{p^k}
\end{aligned}
$$

を得る。ここで**指数展開の階乗がちょうど約分されて消える**一方、前置因子に由来する$p^{-k}$が残り、実際に$\nu_p\bigl((a + pk)!\bigr) \ge \bigl\lfloor\frac{a + pk}{p}\bigr\rfloor \ge k$ゆえ$\frac{(a + pk)!}{p^k}$自体は整数となるものの、$k!$との約分後に$(a + pk)!$の付値から$k$を引く損失が生じる<!--mn:mn-50-5-->。

::: margin mn-50-5 | 付値から引かれる損失の由来 | 指数展開の階乗がちょうど約分されて消える
$\exp(X) = \sum X^k/k!$の分母$k!$は$w$方向の微分で出る$k!$と約分されます。分子の$(a + pk)!$は$\nu_p\bigl((a + pk)!\bigr) \ge k$を満たすため$p^k$で割り切れますが、前置因子$\varpi^{p+1}/p$の$k$乗から来た$p^{-k}$によって付値が$\nu_p\bigl((a + pk)!\bigr)$から$k$だけ削られます。
:::

具体的に$p = 19,\ a = 20$で$k = 17$と$k = 18$を比べよう。$k = 17$では$g = 20 + 19 \cdot 17 = 343 < 19^2 = 361$より$\nu_{19}(343!) = \lfloor 343/19\rfloor = 18$であり、

$$
v_{19}\bigl((\partial_z^{343}\partial_w^{17} F)(0, 0)\bigr) = 18 - \frac{20}{360} - 17 = \frac{17}{18}
$$

となる。$k = 18$では$g = 20 + 19 \cdot 18 = 362 > 361$と$19^2$をまたぐため$\nu_{19}(362!) = 19 + 1 = 20$と$2$増え、差し引く$k$は$1$しか増えないので

$$
v_{19}\bigl((\partial_z^{362}\partial_w^{18} F)(0, 0)\bigr) = 20 - \frac{20}{360} - 18 = \frac{35}{18}
$$

へ跳ねる。$g := a + pk$とおけばこの付値は$\frac{p(g + k)}{p^2 - 1} - k - \frac{s_p(g)}{p - 1}$と書け（<!--ex:cm-theta-behrend#exr-50-3|問題 {n}.3-->[問題 50.3](../exercises/ex50.md#exr-50-3)<!--/ex-->で導出と$g = pk$系列を確かめる）、$z$側と$w$側の主項の和から結合による損失$k$を引く構造が現れる。

---

### 標準空間の準同型空間と高さ 1 小行列式積への具体化

一般には非干渉座標だけを使うわけにはいかず、全$\tau \in \Phi$にまたがる微分を組み合わせる必要がある。[`[Ser26]`](../references/bibliography.md#bib-ser26)では、階数$n \ge 1$の標準エルミート空間$\mathrm{stdSpace}(E, n)$から**標的階数$N > 1$**（整数$N \ge 2$；ここでの$N$は空間の標的階数であり、他章のレベル整数や素数と区別する）の標準エルミート空間$\mathrm{stdSpace}(E, N)$への$E$-線形写像の空間

$$
V_{n, N} := \operatorname{Hom}_E\bigl(\mathrm{stdSpace}(E, n),\ \mathrm{stdSpace}(E, N)\bigr)
$$

を考える。$V_{n, N}$は階数$nN$の$E$上の標準エルミート空間であり、その無限素点座標は各$\tau \in \Phi$につき行$b \in \{0, 1, \dots, N - 1\}$・列$a \in \{1, \dots, n\}$を持つ行列変数$z_\tau = (z_{\tau, b, a})$で与えられる。テストベクトルはこの階数$nN$の空間の$\delta = 1$における標準データ$f \in \mathrm{standardData}(V_{n, N}, 1)$からとる。

[`[Ser26]`](../references/bibliography.md#bib-ser26)はヤング図形の充填と方向行列$y$（成分は$\mathcal{O}_{\mathbb{C}_p}$内）から小行列式の積`minorProd`と予測可除性主項`predictedDivisibility`を定義し、付値下界の定理`norm_jet_minorProd_jetSeries_le`を確立している（より一般の条件付きシューア多項式ジェット評価`norm_schurJet_jetSeries_le_of_charges`とは別の定理である）。

ここではその特殊化として、各$\tau \in \Phi$で**高さ$1$（$1 < N$）の列だけを$g_\tau \in \mathbb{Z}_{\ge 0}$本並べ、$h = 0$を含め$h \ne 1$の高さの階級はすべて$0$個**とおく場合を明示しよう（総次数$B := \sum_{\tau \in \Phi} g_\tau \in \mathbb{Z}_{\ge 0}$は$B = 0$も許す）。`minorProd`の充填では行番号を$\{0, \dots, N - 1\}$から選べるが、高さ$1$の箱だけからなる図形では**すべての箱を第$1$行（行番号$b = 0$）へ置く充填を選択**できる。このとき$y_\tau$の**第$1$列（列番号$k = 0$）**の成分$y_{\tau, a} := y_{\tau, a, 0} \in \mathcal{O}_{\mathbb{C}_p}$だけが現れ、`minorProd`は総次数$B$の同次多項式

$$
Q_{\mathrm{h1}}(z) := \prod_{\tau \in \Phi} \left(\sum_{a=1}^n y_{\tau, a}\, z_{\tau, 0, a}\right)^{\!g_\tau} \tag{50.4}
$$

（$g_\tau = 0$の因子は$1$）に具体化される。この特殊化に対する[`[Ser26]`](../references/bibliography.md#bib-ser26)の評価は次の通りである。

<a id="prop-50-4"></a>
> **命題 50.4（不活性素数・高さ $1$ 列のみにおける損失付き付値下界）**
> 定義 50.1 の設定において、標準空間$V_{n, N} := \operatorname{Hom}_E\bigl(\mathrm{stdSpace}(E, n), \mathrm{stdSpace}(E, N)\bigr)$（階数$nN$、$n \ge 1,\ N > 1$）をとり、素数$p \in \mathcal{P}$は$K = \mathbb{Q}(\sqrt{-d})$で**不活性**（$\chi_{-d}(p) = -1$、$v_p(p) = 1$）とする。また$\delta = 1$、$f \in \mathrm{standardData}(V_{n, N}, 1)$、$\iota_p(c) \in \mathcal{O}_{\mathbb{C}_p}$とする。
>
> 各$\tau \in \Phi$に対し整数$g_\tau \in \mathbb{Z}_{\ge 0}$と方向係数$y_{\tau, 1}, \dots, y_{\tau, n} \in \mathcal{O}_{\mathbb{C}_p}$を固定し、式`(50.4)`の同次多項式$Q_{\mathrm{h1}}$（総次数$B := \sum_{\tau \in \Phi} g_\tau \in \mathbb{Z}_{\ge 0}$）を定める。このとき$F(z) := F_{f, cJ}(z) \in \mathbb{C}_p[[z]]$に対し、$(u)_+ := \max(u, 0)$として
>
> $$
> \begin{aligned}
> v_p\bigl((Q_{\mathrm{h1}}(\partial)F)(0)\bigr)
> &\ge \sum_{\substack{e \ge 1 \\ e\text{ 奇数}}} \sum_{\tau \in \Phi} \left(\frac{g_\tau}{p^e} - g_{-p^e \tau}\right)_+ \\
> &\quad - (\#\Phi)\,N^3\,\bigl(1 + \log_p \max(B, 1)\bigr)
> \end{aligned} \tag{50.5}
> $$
>
> が成り立つ。

式`(50.5)`の二重和は各項で$0 \le \bigl(\frac{g_\tau}{p^e} - g_{-p^e \tau}\bigr)_+ \le \frac{g_\tau}{p^e}$を満たすから、$\tau$についての和は$\frac{B}{p^e}$以下となり、$\sum_{e \ge 1\text{ 奇}} B/p^e = \frac{p B}{p^2 - 1} < \infty$より必ず**絶対収束**する（$B = 0$のときは主和が$0$となる）。

もし台$\{\tau \in \Phi : g_\tau > 0\}$が定理 50.2 の非干渉条件を満たせば、$g_\tau > 0$なる各$\tau$に対して$g_{-p^e \tau} = 0$となり、台外の$g_\tau = 0$では$g_{-p^e \tau} \ge 0$より正部分が$\bigl(-g_{-p^e \tau}\bigr)_+ = 0$となるため、主和は$\frac{pB}{p^2 - 1}$に一致する。これに対し、台の重みが相手$-p^e\tau$と重なるときは正部分の内部で$g_{-p^e\tau}$が引かれる。なお`predictedDivisibility`の主和は常に$e \ge 1$のみを走り、主項に$e = 0$を混ぜない（命題 50.3 で$e = 0$を含み素元付値が$\frac{1}{2}$となる分岐素数$p = d$には別の分岐補正が加わる）。

---

### ハッセ微分との対比と次章の疎配置条件への橋渡し

有限体上のハッセ微分と本章のCMテータ原点微分の対応をまとめよう。

| 比較項目 | ハッセ微分（<!--ch:hasse-derivatives..stepanov-->[第32章](./ch32-character-sums-and-hasse-derivatives.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->） | 原点微分・階乗と損失（本章） |
| :--- | :--- | :--- |
| 基礎体と対象 | 標数$p$の有限体上の$1$変数多項式・有理関数 | 標数$0$の数体・$\mathbb{C}_p$上の正規化CMテータ$\Theta_f(cJz)$ |
| 階乗の扱い | $D^{(k)}F = [T^k]F(X + T)$により$k!$を回避 | $(Q(\partial)F)(0)$に$\nu!$が残り$v_p(\nu!)$を生む |
| 高可除性の機構 | フロベニウス$q$乗因子の外出し（$k < q$） | 不活性素数の$\Gamma_e$構造による$\sum (g_\tau/p^e - g_{-p^e \tau})_+$ |
| 損失・障害 | 補助多項式の非零性、$U > E$（未知数が方程式数を上回る条件）と次数上界$D$ | $p$進桁和、$(\#\Phi)N^3(1 + \log_p \max(B, 1))$、および相手方向の衝突 |

最後に式`(50.5)`が次章を生む必然性を確認しよう。$q_0 = 18480,\ d = 9239,\ s = 1$では$q_1 = 8{,}981{,}280 = 2^5 \cdot 3^6 \cdot 5 \cdot 7 \cdot 11$であるから$\#\Phi = \varphi(q_1) = 1{,}866{,}240$であり、$3 \mid q_1$より全単射$\tau \leftrightarrow -\tau$が$\tau \equiv 1 \pmod 3$と$\tau \equiv 2 \pmod 3$を入れ替えるため、部分集合$\Phi_0 := \{\tau \in \Phi : \tau \equiv 1 \pmod 3\}$の大きさはその半分の$\#\Phi_0 = 933{,}120$である。$\Phi_0$に一様重み$g_\tau = g \ge 1$、$\Phi \setminus \Phi_0$に$g_\tau = 0$（総次数$B = 933{,}120\,g$）を置くと、不活性素数$p = 19 \equiv 1 \pmod 3$では$-19^e \tau \equiv 2 \pmod 3$（$\notin \Phi_0$）ゆえ主和は$\frac{19B}{360} > 0$となる。

ところが同じ$K$の不活性素数$p = 23$（$-9239 \equiv 7 \pmod{23},\ \left(\frac{7}{23}\right) = -1$）では、$23 \equiv -1 \pmod 3$のため任意の正の奇数$e$で$-23^e \tau \equiv +1 \pmod 3$となり、同一座標ではないものの同じ$\Phi_0$内に戻って$g_{-23^e \tau} = g$と衝突し、**保証される下界の主和が$0$になる**（<!--ex:cm-theta-behrend#exr-50-4|問題 {n}.4-->[問題 50.4](../exercises/ex50.md#exr-50-4)<!--/ex-->）。

次章（<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->）はすべての素数と冪で全対の衝突を禁ずる話ではない。[`[Ser26]`](../references/bibliography.md#bib-ser26)の疎配置条件`IsSparse`は、次章で定める上限以下の同じ素数$\ell$に対して時刻$0, i, j$（$0 < i < j < \ell_0$）をとり、法$q_1$から$\ell$べき部分を取り去った剰余類群上で符号独立に**三つの時刻が揃うことを禁ずる**（二つの時刻だけなら許す）条件であり、その構成にベーレントの球面トリックが用いられる<!--mn:mn-50-6-->。

::: margin mn-50-6 | 疎な配置の狙い | 三つの時刻が揃うことを禁ずる
$p = 19$では有効だった$\tau \equiv 1 \pmod 3$も、$p = 23$では同じ集合$\Phi_0$へ戻って下界の主和が$0$になります。次章では球面の狭義凸性を用い、法$q_1$の非$\ell$部分で時刻$0, i, j$の$3$つが揃うのを避ける配置を選びます。
:::

---

<a id="sec-50-5"></a>
## §50.5 演習問題

---

<a id="col-50-01"></a>
::: info 章末余白コラム：クロネッカーの青春の夢、チョウラとセルバーグの符号確認、そして周期尺度 $J$
#### 1. クロネッカーの青春の夢と高木貞治（1920年）

有理数体$\mathbb{Q}$の有限次アーベル拡大はすべて円分体$\mathbb{Q}(e(1/m))$の部分体として得られ、指数関数$e(x) = e^{2\pi i x}$の有理点における特殊値がアーベル拡大を生成する。**レオポルト・クロネッカー**（Leopold Kronecker）は、同じ役割を虚$2$次体$K$に対して楕円関数とモジュラー関数の特殊値で果たすことを構想し、これを「愛する青春の夢」（*mein liebster Jugendtraum*）と呼んだ。

**高木貞治**（Teiji Takagi）の1920年の仕事は、一般の代数体の有限次アーベル拡大を、通常のイデアル類群に対応する不分岐拡大にとどまらず、法に応じて合同条件を課したイデアル類群の商で記述する類体論を築いた。しかし類体論は拡大の存在とガロア群の同型を与える一方、具体的にどの解析関数の特殊値を添加すればよいかという明示的構成（ヒルベルトの第12問題）は、有理数体や虚$2$次体などの場合を除いてなお深い問題として残った（[`[CFT20]`](../references/bibliography.md#bib-cft20), *Explicit global class field theory*）。虚$2$次体$K$においては、$\mathcal{O}_K$による虚数乗法を持つ楕円曲線$E_0$の$j$-不変量$j(E_0)$が$K$の最大不分岐アーベル拡大（ヒルベルト類体）を生成し、さらに$E_0$の等分点の特殊値（ウェーバー関数値など）を併せて用いることで$K$の一般のアーベル拡大が明示的に生成される。

#### 2. チョウラとセルバーグの逸話——$L(1/2, \chi_{-163})$の符号と4倍の取り違え

虚$2$次体のCM周期と$L$関数の値をめぐる経緯については、**アトレ・セルバーグ**（Atle Selberg）自身の回想（[`[Selberg対談]`](../references/bibliography.md#bib-selberg-interview), pp. 7–8）に**サルヴァダマン・チョウラ**（Sarvadaman Chowla）との計算の逸話が語られており、そこから得られた周期公式の論文が1967年の共著[`[SC1967]`](../references/bibliography.md#bib-sc1967)である。

ここでは$\chi_{-163}(n) := \left(\frac{n}{163}\right)$と定義する。$163 \equiv 3 \pmod 8$ゆえ<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->の$d \equiv 7 \pmod 8$の条件は使わないが、オイラーの規準（<!--ref:quadratic-twists-auxiliary#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-quadratic-twists-and-auxiliary-polynomials.md#lem-33-1)<!--/ref--> (1)）より$(-1)^{81} = -1$すなわち$\chi_{-163}(-1) = -1$が従い、素数法の非主指標であるため導手$163$の実原始指標である（<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)）。セルバーグの回想によれば、チョウラは$K = \mathbb{Q}(\sqrt{-163})$に関わる$L\bigl(\frac{1}{2}, \chi_{-163}\bigr)$を調べ、負の値になったように見えるがどう思うか、とセルバーグに尋ねた。

なぜ$L\bigl(\frac{1}{2}, \chi_{-163}\bigr) < 0$ならば重大だったのかは、本書の定理だけからも直ちに見える。$s > 1$ではオイラー積（<!--ref:dirichlet-l-continuation#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-l-and-prime-sums.md#prop-38-1)<!--/ref--> (1)）より$L(s, \chi_{-163}) > 0$であり、さらに$s = 1$では実非主指標に対する<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref--> (1)によって$L(1, \chi_{-163}) > 0$が成り立つ。$L(s, \chi_{-163})$は実区間$[\frac{1}{2}, 1]$上連続な実数値関数（<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (1)）だから、もし$L\bigl(\frac{1}{2}, \chi_{-163}\bigr) < 0$なら中間値の定理によって$(\frac{1}{2}, 1)$に零点が生まれ、ディリクレのGRHへの反例になってしまうのである。

セルバーグが計算を見直すと、零点が見つかったわけではなく、エプスタインゼータ関数に現れる正定値$2$元$2$次形式の表記上の**$4$倍の取り違え**があった（[`[Selberg対談]`](../references/bibliography.md#bib-selberg-interview), pp. 7–8）。すなわち、偶数中央係数の形式$A x^2 + 2B xy + C y^2$で正にとる行列式$AC - B^2$と、一般整数係数の形式$A x^2 + B' xy + C y^2$で正にとる判別式$4AC - B'^2$を混同していたのである。これを正すと$L\bigl(\frac{1}{2}, \chi_{-163}\bigr)$は負ではなく小さな正の数であった。そしてエプスタインゼータ関数の$s = 1$における極の近傍の展開を追究した成果が、CM周期と$\Gamma$関数の有理点特殊値および$L'(1, \chi_{-d})/L(1, \chi_{-d})$を結ぶ**チョウラ＝セルバーグの公式**の論文[`[SC1967]`](../references/bibliography.md#bib-sc1967)としてまとめられた。

#### 3. 本書独自の再計算：途中打切りの罠と $L(1/2, \chi_{-163}) > 1/24$ の証明

チョウラとセルバーグが用いたエプスタインゼータ関数による急速収束表示とは別に、<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (1)の条件収束級数$L\bigl(\frac{1}{2}, \chi_{-163}\bigr) = \sum_{n=1}^\infty \frac{\chi(n)}{\sqrt{n}}$と**整数演算だけ**から$L\bigl(\frac{1}{2}, \chi_{-163}\bigr) > \frac{1}{24} > 0$を確かめよう。$\chi(n) := \left(\frac{n}{163}\right)$はオイラーの規準により$n^{81} \bmod 163 \in \{0, 1, 162\}$を$0, +1, -1$へ写して決まる。また非負整数$M$の非負平方根の床を$\operatorname{isqrt}(M) := \lfloor\sqrt{M}\rfloor$とおくと、任意の整数$k \ge 0$と$n \ge 1$について$k \le 10^5/\sqrt{n}$は$k^2 \le 10^{10}/n$、すなわち$k^2 \le \lfloor 10^{10}/n\rfloor$と同値であるから、$\bigl\lfloor 10^5/\sqrt{n}\bigr\rfloor = \operatorname{isqrt}\bigl(\lfloor 10^{10}/n\rfloor\bigr)$が成り立ち、小数演算は不要である。

最初の$1$周期$1 \le n \le 163$について累積和$A_n := \sum_{j=1}^n \chi(j)$、平均からの偏差累積和$B_n := \sum_{j=1}^n (A_j - 1)$、および$10^5$倍した整数床の和$T := \sum_{n=1}^{163} \chi(n)\bigl\lfloor 10^5/\sqrt{n}\bigr\rfloor$は、次の整数のみのループで計算できる：

```text
A = 0; S_A = 0; B = 0; B_min = 0; B_max = 0; T = 0
for n = 1 .. 163:
    r = (n^81) mod 163
    chi = (0 if r == 0 else (1 if r == 1 else -1))
    A += chi; S_A += A; B += (A - 1)
    B_min = min(B_min, B); B_max = max(B_max, B)
    T += chi * isqrt(floor(10^10 / n))
```

このループを実行すると、$1 \le n \le 162$に$\chi(n) = +1$と$-1$がちょうど$81$個ずつ現れ、周期末で$A_{163} = 0$、$\sum_{j=1}^{163} A_j = 163$、$B_{163} = 0$、かつ極値は$\min_{1 \le n \le 163} B_n = -124$、$\max_{1 \le n \le 163} B_n = 126$となる（$T = -553$）。とくに$\chi$の周期$163$と$A_{163} = B_{163} = 0$から、数列$A_n, B_n$は全$n \ge 0$で周期$163$を持ち、すべての$n \ge 0$で$-124 \le B_n \le 126$が成り立つ。

まず最初の$1$周期$1 \le n \le 163$の和を見よう。各$n$の端数$\frac{10^5}{\sqrt{n}} - \operatorname{isqrt}(\lfloor 10^{10}/n\rfloor) \in [0, 1)$は$\chi(n) = \pm 1$がそれぞれ$81$個あることから、誤差の総和は$[-81, +81]$に収まる。したがって$T = -553$より、

$$
\sum_{n=1}^{163} \frac{\chi(n)}{\sqrt{n}} \in \left[\frac{-553 - 81}{10^5},\ \frac{-553 + 81}{10^5}\right] = \left[-\frac{634}{10^5},\ -\frac{472}{10^5}\right]
$$

となり、**第$1$周期を打ち切っただけの部分和は負になる**。$L\bigl(\frac{1}{2}, \chi_{-163}\bigr)$が小さい正数であるため、途中の打切りだけでは符号が反転して見える例になっている。

次に$n \ge 164$の尾部を$2$度の部分和変形で下から評価する。$u_n := \frac{1}{\sqrt{n}}$、$D_n := u_n - u_{n+1}$とおく。関数$x \mapsto x^{-1/2}$への平均値の定理より、各$n \ge 1$に対しある$\xi_n \in (n, n + 1)$が存在して$D_n = \frac{1}{2\xi_n^{3/2}} > 0$となる。$\xi_n < n + 1 < \xi_{n+1}$より$D_n$は正かつ狭義単調減少（$D_n - D_{n+1} > 0$）であり、とくに$n = 164$では$\xi_{164} > 164$から

$$
D_{164} < \frac{1}{2 \cdot 164^{3/2}} = \frac{u_{164}}{328}
$$

が成り立つ。$N \ge 164$に対する部分和に$\chi(n) = A_n - A_{n-1}$（$A_{163} = 0$）で第$1$の部分和変形を施し、さらに$A_n = 1 + (B_n - B_{n-1})$（$B_{163} = 0$）で第$2$の部分和変形を施すと、有界な$A_N, B_N$と$u_{N+1}, D_{N+1} \to 0$により$N \to \infty$で境界項$A_N u_{N+1}$と$-u_{N+1} + B_N D_{N+1}$がすべて$0$へ消えるため、

$$
\begin{aligned}
\sum_{n=164}^{\infty} \frac{\chi(n)}{\sqrt{n}}
&= \sum_{n=164}^{\infty} A_n D_n \\
&= u_{164} + \sum_{n=164}^{\infty} B_n(D_n - D_{n+1}) \\
&\ge u_{164} - 124\sum_{n=164}^{\infty}(D_n - D_{n+1}) \\
&= u_{164} - 124\,D_{164} \ge \left(1 - \frac{124}{328}\right) u_{164}
\end{aligned}
$$

を得る。ここで$164 \cdot 39^2 = 249{,}444 < 250{,}000 = 500^2$ゆえ$u_{164} > \frac{39}{500}$である。第$1$周期の下界と合わせれば、

$$
\begin{aligned}
L\!\left(\frac{1}{2}, \chi_{-163}\right)
&> -\frac{634}{10^5} + \frac{39}{500}\left(1 - \frac{124}{328}\right) \\
&= \frac{86{,}453}{2{,}050{,}000} > \frac{1}{24}
\end{aligned}
$$

（$86{,}453 \times 24 = 2{,}074{,}872 > 2{,}050{,}000$）となり、正の下界$L\bigl(\frac{1}{2}, \chi_{-163}\bigr) > \frac{1}{24} > 0$が得られる。

#### 4. 周期尺度 $J$ の絶対値公式と2026年の証明路線

チョウラとセルバーグが$s = 1$で結んだCM周期$\Omega_0$と対数微分比$L'(1, \chi_{-d})/L(1, \chi_{-d})$（<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->の非消滅によって定義が支えられる）の関係こそ、<!--ref:cm-theta-behrend#sec-50-1|§{n}.1-->[§50.1](#sec-50-1)<!--/ref-->で用いた周期尺度$J$の絶対値公式$\lvert J\rvert^2 = 1/\Omega$（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`norm_jetScale_sq`）の源流である。

なお2026年の関連資料については、**レヴェント・アルポゲ**（Levent Alpöge）らによる原版の形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)、本編が定式化の基準としたサーナウらによる短縮・再構成版の形式証明[`[Ser26]`](../references/bibliography.md#bib-ser26)、および**マイケル・ルビンスタイン**（Michael Rubinstein）による人間向けの数学的書き直し・解説資料[`[Rub26]`](../references/bibliography.md#bib-rub26)の役割を区別して扱う。虚数乗法論の周期とチョウラ＝セルバーグの公式が与えた尺度$J$（$\lvert J\rvert^2 = 1/\Omega$）を土台として、本章では$J$で正規化したCMテータ関数の原点における高階偏微分から不活性素数上の高い$p$進付値下界を引き出した。この周期尺度と$p$進可除性の結合が、<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->の積公式へと繋がっていく。
:::
