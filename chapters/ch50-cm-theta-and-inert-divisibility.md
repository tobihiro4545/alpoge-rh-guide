# 第<!--chnum:cm-theta-behrend-->50<!--/chnum-->章 CM正規形とテータ関数の原点微分——不活性素数が生む高い可除性

<!--ch:hasse-derivatives..stepanov-->[第32章](./ch32-character-sums-and-hasse-derivatives.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->で学んだステパノフ法では、標数$p$の多項式に高い重複度を持たせる道具としてハッセ微分作用素が働いた。しかし標数$0$の数体上にはフロベニウス自己準同型がなく、多項式の根の重複度をそのまま次数評価へ移すことはできない。第VIII部（<!--ch:cm-theta-behrend..long-window-comparison-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)〜[第58章](../outline.md#ch-long-window-comparison)<!--/ch-->）でその役割を代わって担うのが、周期尺度$J$で正規化したCMテータ関数の**原点での高階偏微分**である。

虚$2$次体$K = \mathbb{Q}(\sqrt{-9239})$を例にとろう。$p = 19$は$K$で不活性であり、後に見る適切な座標集合から相手を含まない$1$つの座標だけを選んで原点で$19$回偏微分すると、$19$進付値が少なくとも$1 - \frac{19}{19^2 - 1} = \frac{341}{360} > 0$と正になる。一般に相手を含まない$1$座標の$g \ge 1$階偏微分では、$g$の$19$進各桁の和を$s_{19}(g)$として付値が少なくとも$\frac{19g}{360} - \frac{s_{19}(g)}{18}$となり、次数$g$に比例して大きくなる。

ところが「相手方向」の座標も同時に微分すると、この可除性は大きく削られる。なぜ通常の偏微分が実解析とは逆向きに$p$進絶対値を小さくし、なぜ周期正規化と不活性素数の条件から正の付値下界が生まれ、そしてなぜ相手方向が加わると損失が生じるのか。本章では$1$変数模型と$2$変数形式模型の手計算を通じてこの仕組みを解き明かす。

---

<a id="sec-50-1"></a>
## §50.1 CM正規形と周期

::: prereq
### オイラー定数$\gamma_{\mathrm{E}}$と二次ひねり残差の定数$c_q$ | <!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref-->・<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->
オイラー・マスケローニ定数$\gamma_{\mathrm{E}}$の定義（$0 < \gamma_{\mathrm{E}} < 1$）と、二次ひねり残差$R_q(x)$に現れる定数$c_q$。

### ワイエルシュトラスのM判定法と正則関数列の項別微分 | <!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->
有界閉集合上の一様収束を保証するM判定法、および広義一様収束する正則関数列の項別微分定理。

### 2次体の整基底・判別式と補助法$18480 \mid q_0$の分解条件 | <!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->
$\mathbb{Q}(\sqrt{-d})$の整基底$\mathcal{O}_K = \mathbb{Z}\bigl[\frac{1 + \sqrt{-d}}{2}\bigr]$、基本判別式$\Delta = -d$、および$q_0$を割る素数の分解。

### 格子テータ級数とCM体上の総正定値エルミート空間 | <!--ref:lattice-poisson-theta#def-45-4|第{n}章 定義 {n}.4-->[第45章 定義 45.4](./ch45-lattice-poisson-and-theta-series.md#def-45-4)<!--/ref-->・<!--ref:hermitian-lattices#def-48-1|第{n}章 定義 {n}.1-->[第48章 定義 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-1)<!--/ref-->
上半平面上の格子テータ級数と、CM体上の総正定値エルミート空間・ユニタリ群の枠組み。
:::

### テータ関数の平行移動座標と1変数模型

<!--ref:lattice-poisson-theta#def-45-4|第{n}章 定義 {n}.4-->[第45章 定義 45.4](./ch45-lattice-poisson-and-theta-series.md#def-45-4)<!--/ref-->で扱った格子テータ級数$\theta_L(\tau) = \sum_{x \in L} e^{\pi i \tau \lVert x\rVert^2}$では、上半平面の変数$\tau \in \mathbb{H}$が格子の長さの比や傾きを動かしていた。これに対し、本章で微分する変数は$\tau$ではなく、格子の**平行移動に関わる座標**（<!--ex:lattice-poisson-theta#exr-45-3|第{n}章 問題 {n}.3-->[第45章 問題 45.3](../exercises/ex45.md#exr-45-3)<!--/ex-->のシフト変数の複素化）である。まずは$1$変数の整関数で、この微分が何を取り出すかを確かめよう。

複素数$z \in \mathbb{C}$に対して、$1$次元の平行移動付きテータ型級数を

$$
\vartheta_0(z) := \sum_{n \in \mathbb{Z}} e^{-\pi n^2} \exp(nz)
$$

とおく。任意の$R > 0$を固定し、閉円板$\overline{D(0, R)} = \{z \in \mathbb{C} : \lvert z\rvert \le R\}$上で各項の絶対値を抑えよう。

$\lvert z\rvert \le R$かつ$n \in \mathbb{Z}$に対して$\lvert e^{-\pi n^2}\exp(nz)\rvert \le \exp(-\pi n^2 + R\lvert n\rvert)$が成り立つ。$\lvert n\rvert \ge R$のとき$-\pi n^2 + R\lvert n\rvert \le -(\pi - 1)n^2$となるから、比較判定法より$\sum_{n \in \mathbb{Z}} \exp(-\pi n^2 + R\lvert n\rvert) < \infty$である。

よってワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref--> (1)）より、対称部分和$S_N(z) := \sum_{n=-N}^N e^{-\pi n^2}\exp(nz)$は任意の閉円板$\overline{D(0, R)}$上で絶対かつ一様に収束する。<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref--> (2)により$\vartheta_0$は$\mathbb{C}$上の整関数であり、任意の階数$k \in \mathbb{Z}_{\ge 0}$について$\overline{D(0, R)}$上で一様に項別微分できる（実際、各$k$で$n^k \exp(-\pi n^2 + R\lvert n\rvert)$の総和も$\lvert n\rvert$の指数減衰により収束する）：

$$
\vartheta_0^{(k)}(z) = \sum_{n \in \mathbb{Z}} n^k e^{-\pi n^2} \exp(nz).
$$

原点$z = 0$を代入すると、$k = 1$では$n$と$-n$の項が打ち消し合って$\vartheta_0'(0) = 0$となる一方、$k = 2$では

$$
\vartheta_0''(0) = \sum_{n \in \mathbb{Z}} n^2 e^{-\pi n^2} = 2\sum_{n=1}^{\infty} n^2 e^{-\pi n^2} > 0
$$

が得られる。すなわち、平行移動座標での原点微分は、格子ベクトルの座標モーメント$\sum n^k e^{-\pi n^2}$を取り出す操作である。

平行移動で現れた二次のモーメントは、もとの級数値とどう結びつくだろうか。<!--ex:cm-theta-behrend#exr-50-1|問題 {n}.1-->[問題 50.1](../exercises/ex50.md#exr-50-1)<!--/ex--> (1)で確かめるように、$\vartheta_0(0) = \sum_{n \in \mathbb{Z}} e^{-\pi n^2}$との比をとると$\vartheta_0''(0)/\vartheta_0(0) = \frac{1}{4\pi}$という関係が現れる。さらに高次元で周期による正規化を施しても、すべてのフーリエ係数が一斉に素数で割れるわけではないため、対象とするテータ級数と周期尺度、そして微分の方向を精密に選ぶ必要がある<!--mn:mn-50-1-->。

::: margin mn-50-1 | 二次のモーメントと正規化 | 平行移動で現れた二次のモーメント
<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->で扱う格子テータ級数は上半平面の変数$\tau$の関数ですが、本章の$\Theta_f(z)$は平行移動の複素座標$z$を変数にとります。原点微分から数論的な可除性を引き出すには、格子の周期$\Omega_0$を含む尺度$J$で$z$を正規化し、さらに不活性素数で相手が消える方向を選ぶ必要があります。
:::

---

### 補助組 $P = (q_0, d)$・円分CM体 $E$ と無限素点の座標

<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の二重フィルタと<!--ch:cm-fields-inert-primes-->[第43章](./ch43-cm-fields-and-inert-primes.md)<!--/ch-->の分解法則を受けて、**ルーク・サーナウ**（Luke Sernau）らによる短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)が用いる数体・CM型・標準エルミート空間の組を定めよう。本節で導入する記号のうち、$\Theta_f$の表現論的構成と尺度$J$の正確な絶対値公式は[`[Ser26]`](../references/bibliography.md#bib-ser26)の結果を用い、円分CM体$E$での素数条件や尺度公式の代数的帰結は本書で証明する。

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
>    を満たす素数とする。$P := (q_0, d)$とおき、虚$2$次体$K := \mathbb{Q}(\sqrt{-d})$を定める（<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->より$d \equiv 7 \pmod 8$、基本判別式$\Delta = d_K = -d$、整数環$\mathcal{O}_K = \mathbb{Z}\bigl[\frac{1 + \sqrt{-d}}{2}\bigr]$、かつ$q_0$を割る全素数は$K$で分解する）。複素埋め込み$\iota_K\colon K \hookrightarrow \mathbb{C}$を$\iota_K(\sqrt{-d}) := i\sqrt{d}$で固定する。
> 2. **スケール法 $q_1$ と円分CM体 $E$**
>    正の整数$s \in \mathbb{N}$（$s \ge 1$；後の選択に合わせて動かす）に対し、$3^m \le s < 3^{m+1}$となる唯一の非負整数$m = \lfloor\log_3 s\rfloor$を用いて
>
>    $$
>    \ell_0 := 3^{\lfloor\log_3 s\rfloor + 4}, \qquad q_1 := 3\ell_0\, 2^s q_0
>    $$
>
>    と定め、円分拡大体
>
>    $$
>    E := K\bigl(e(1/q_1)\bigr) \subset \mathbb{C}
>    $$
>
>    を置く（$e(1/q_1) = e^{2\pi i / q_1}$）。
> 3. **CM型 $\Phi$ の単元群との同一視**
>    体埋め込みの集合$\Phi := \{\sigma\colon E \hookrightarrow \mathbb{C} : \sigma|_K = \iota_K\}$をとる。各$\tau \in (\mathbb{Z}/q_1\mathbb{Z})^\times$に対し$\sigma_\tau(\alpha) := \iota_K(\alpha)$（$\alpha \in K$）かつ$\sigma_\tau\bigl(e(1/q_1)\bigr) := e(\tau/q_1)$で定まる埋め込み$\sigma_\tau \in \Phi$を通じて、$\Phi$を既約剰余類群$(\mathbb{Z}/q_1\mathbb{Z})^\times$と同一視する（記号を簡潔にするため、添字には$\tau \in (\mathbb{Z}/q_1\mathbb{Z})^\times$をそのまま用いる；上半平面の変数$\tau \in \mathbb{H}$とは文脈で区別する）。
> 4. **標準エルミート空間 $V$ と正規化なしの整テータ関数 $\Theta_f(z)$**
>    階数$n \in \mathbb{N}$に対し、$V$を$E$上の標準エルミート空間（<!--ref:hermitian-lattices#def-48-1|第{n}章 定義 {n}.1-->[第48章 定義 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#def-48-1)<!--/ref-->の意味の総正定値エルミート空間であって、すべての実素点で符号$(n, 0)$、かつ各素点のアデール点における局所グラム行列が単位行列$I_n$となるもの）とする。無限素点$\Phi$上の座標空間$\mathbb{C}^{\Phi \times \{1, \dots, n\}}$の元$z = (z_{\tau, i})_{\tau \in \Phi,\, 1 \le i \le n}$にユークリッドノルム$\lVert z\rVert^2 := \sum_{\tau \in \Phi}\sum_{i=1}^n \lvert z_{\tau, i}\rvert^2$を定める。
>
>    [`[Ser26]`](../references/bibliography.md#bib-ser26)の`TightFrames.lean`におけるテータ汎関数$\theta$と無限成分上のハイゼンベルク平行移動作用$\varrho(z)$を用いて、標準空間$V$上のテストベクトル$f$に対し、$\mathbb{C}^{\Phi \times \{1, \dots, n\}}$上の整関数$\Theta_f$を
>
>    $$
>    \Theta_f(z) := \theta\bigl(\varrho(z)f\bigr)\exp\!\left(\frac{\lVert z\rVert^2}{2}\right)
>    $$
>
>    で定義する。

定義 50.1 (2), (3)の整合性と具体的な数値を、ただちに手で確かめておこう。まず$q_0$は$18480 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$の倍数なので$2 \mid q_0$かつ$3 \mid q_0$である。一方$q_1 = 3\ell_0 2^s q_0$に加わる新たな素因数は$2$と$3$だけであるため、$q_1$と$q_0$は**まったく同じ素因数集合**を持つ。

したがって、素数$p \in \mathcal{P}$が$K = \mathbb{Q}(\sqrt{-d})$で分解しない（すなわち$\chi_{-d}(p) \ne +1$、不活性素数または分岐素数$p = d$）ならば、<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref--> (2)の対偶により$p \nmid q_0$であり、ゆえに自動的に

$$
p \nmid q_1
$$

が成り立つ。つまり$p$は$q_1$と互いに素であり、$(p \bmod q_1) \in (\mathbb{Z}/q_1\mathbb{Z})^\times$であるから、後に現れる$-p^e \tau \pmod{q_1}$はすべての$e \in \mathbb{Z}_{\ge 0}$でつねに$(\mathbb{Z}/q_1\mathbb{Z})^\times$（すなわち$\Phi$）に属する。

さらに$d$自身も$d \nmid q_1$を満たすため、円分体$\mathbb{Q}(e(1/q_1))$において$d$は不分岐であり（<!--ref:cm-fields-inert-primes#thm-43-3|第{n}章 定理 {n}.3-->[第43章 定理 43.3](./ch43-cm-fields-and-inert-primes.md#thm-43-3)<!--/ref--> (2)）、一方で$K = \mathbb{Q}(\sqrt{-d})$では$d$が完全分岐する（<!--ref:cm-fields-inert-primes#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref--> (3)）。共通部分体$K \cap \mathbb{Q}(e(1/q_1))$では有理素数の分岐指数が双方を割り切るため、$d$はこの共通部分体で不分岐でなければならず、$2$次体$K$の唯一の真部分体$\mathbb{Q}$に一致する。したがって$K$と$\mathbb{Q}(e(1/q_1))$は$\mathbb{Q}$上線形無関係であり、$[E : K] = \varphi(q_1)$、$[E : \mathbb{Q}] = 2\varphi(q_1)$が成り立ち、$\Phi$は正確に$\varphi(q_1)$個の元$\{\sigma_\tau : \tau \in (\mathbb{Z}/q_1\mathbb{Z})^\times\}$からなる。

<!--ref:cm-fields-inert-primes#sec-43-2|第{n}章 §{n}.2-->[第43章 §43.2](./ch43-cm-fields-and-inert-primes.md#sec-43-2)<!--/ref-->で検証した最小の補助組$q_0 = 18480,\ d = 9239$（素数）で$s = 1$とおいた場合を計算してみよう。$\lfloor\log_3 1\rfloor = 0$より$\ell_0 = 3^4 = 81$であり、

$$
q_1 = 3 \cdot 81 \cdot 2^1 \cdot 18480 = 486 \cdot 18480 = 8{,}981{,}280
$$

となる。$s = 1$は場所や合同類の仕組みを調べるための最小例であり、<!--ch:behrend-iwasawa-tower-->[第51章](../outline.md#ch-behrend-iwasawa-tower)<!--/ch-->以降で十分大きい$x$に対して全データを満たす$s$とは異なる。

また定義 50.1 (4)の$\Theta_f(z)$は、ガウス因子$\exp(\lVert z\rVert^2/2)$を掛けることで$z$の正則関数（整関数）として振る舞うように構成されている。[`[Ser26]`](../references/bibliography.md#bib-ser26)の`TightFrames.lean`（定理`taylor_line_eq_subst_jetSeries`）が保証するように、テストベクトル$f$が後述する真空ベクトルの有限成分ハイゼンベルク平行移動の張る空間に属するとき、任意の直線方向$t \mapsto \Theta_f(a t v)$（$a \in \mathbb{C},\ v \in \mathbb{C}^{\Phi \times \{1, \dots, n\}}$）の原点$t = 0$におけるテイラー展開は、原点に付随する多変数形式べき級数`jetSeries`に$z_{\tau, i} = t v_{\tau, i}$を代入した級数に一致する。表現論的構成の詳細は[`[Ser26]`](../references/bibliography.md#bib-ser26)の同定理に委ね、本章ではその原点展開の代数的・$p$進的性質を調べる。

---

### CM周期 $\Omega_0$ と正規化尺度 $J$

$\Theta_f(z)$をそのまま原点で偏微分すると、1変数模型$\vartheta_0(z)$で見たように超越的な周期因子が係数に混入する。これを切り離すのが、CM楕円曲線の周期$\Omega_0$から作られる尺度$J$である。

<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref--> (2)より、$K = \mathbb{Q}(\sqrt{-d})$（$d \equiv 7 \pmod 8$）の整数環$\mathcal{O}_K = \mathbb{Z} \oplus \mathbb{Z}\frac{1 + i\sqrt{d}}{2}$が複素平面$\mathbb{C}$内に作る格子の基本平行四辺形の面積（余体積）は$\frac{\sqrt{d}}{2}$である。したがって、CM楕円曲線に付随するCM周期$\Omega_0 \in \mathbb{C}^\times$によって相似拡大された周期格子$\Omega_0\mathcal{O}_K \subset \mathbb{C}$は、余体積

$$
\operatorname{covol}(\Omega_0\mathcal{O}_K) = \frac{\lvert\Omega_0\rvert^2\sqrt{d}}{2}
$$

を持つ。そこで[`[Ser26]`](../references/bibliography.md#bib-ser26)の`TightFrames.lean`（定義`jetScale`）に従い、モデル選択から定まる係数$\mathrm{periodFactor} := \mathrm{vacuumRoot}/\mathrm{chowlaSelbergUnit} \in \mathbb{C}^\times$を固定して、周期尺度$J \in \mathbb{C}^\times$を

$$
J := \mathrm{periodFactor}\cdot\frac{\sqrt{2\pi/\sqrt{d}}}{\Omega_0}
$$

と定義する（$\mathrm{periodFactor}$および$\Omega_0$の具体的なモデル構成は[`[Ser26]`](../references/bibliography.md#bib-ser26)に譲り、$\Omega_0$や$J$、および次の$\Omega$は超越的であり得るため数体$E$の元とは仮定しない）。

この尺度$J$の通常の複素絶対値の平方は、円分CM体$E$の根判別式（root discriminant）

$$
\mathrm{rd}_E := \lvert d_E\rvert^{1/[E:\mathbb{Q}]} > 0
$$

と、<!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref--> (2)のオイラー・マスケローニ定数$\gamma_{\mathrm{E}}$、および$s = 1$での対数微分$\frac{L'(1, \chi_{-d})}{L(1, \chi_{-d})}$（<!--ref:primes-in-progressions#thm-39-1|第{n}章 定理 {n}.1-->[第39章 定理 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#thm-39-1)<!--/ref-->により$L(1, \chi_{-d}) \ne 0$）を用いて定まる正の実数

$$
\Omega := \exp\!\left(\gamma_{\mathrm{E}} - \operatorname{Re}\frac{L'(1, \chi_{-d})}{L(1, \chi_{-d})}\right)\cdot\frac{2\pi}{\mathrm{rd}_E}
$$

（CM周期$\Omega_0$とは別の正の実数である）と結びつく。[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Scale.lean`（定理`norm_jetScale_sq`）は、Chowla–Selbergの周期公式の帰結として

$$
\lvert J\rvert^2 = \frac{1}{\Omega}
$$

を証明している。ここから次の関係式が直ちに従う。

<a id="prop-50-1"></a>
> **命題 50.1（周期尺度 $J$ の絶対値とノルムスケーリング）**
> 定義 50.1 の設定と$\Omega$の定義のもとで、[`[Ser26]`](../references/bibliography.md#bib-ser26)の定理`norm_jetScale_sq`による等式$\lvert J\rvert^2 = \frac{1}{\Omega}$が成り立つとするとき、$\mathrm{N}_{K/\mathbb{Q}}(u) = M$（$M \ge 0$）を満たす任意の元$u \in K$（より精密には$\iota_K(u) \in \mathbb{C}$）に対して、
>
> $$
> \lvert\iota_K(u)J\rvert^2 = \frac{M}{\Omega}
> $$
>
> が成り立つ。

**証明.** $u \in K$は$K = \mathbb{Q}(\sqrt{-d})$の元ゆえ、有理数$a, b \in \mathbb{Q}$により$u = a + b\sqrt{-d}$と書ける。定義 50.1 (1)で選んだ複素埋め込み$\iota_K(\sqrt{-d}) = i\sqrt{d}$に対して<!--ref:number-fields#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-number-fields-and-inert-primes.md#thm-42-1)<!--/ref--> (1)を適用すると、$\lvert\iota_K(u)\rvert^2 = a^2 + d b^2 = \mathrm{N}_{K/\mathbb{Q}}(u) = M$である。したがって

$$
\lvert\iota_K(u)J\rvert^2 = \lvert\iota_K(u)\rvert^2\,\lvert J\rvert^2 = M \cdot \frac{1}{\Omega} = \frac{M}{\Omega}
$$

を得る。$\blacksquare$

たとえば<!--ex:cm-theta-behrend#exr-50-1|問題 {n}.1-->[問題 50.1](../exercises/ex50.md#exr-50-1)<!--/ex--> (2)で見るように、$u_1 = 2 + \frac{1 + \sqrt{-9239}}{2} \in \mathcal{O}_K$なら$M = \mathrm{N}_{K/\mathbb{Q}}(u_1) = 2316$となり、$\lvert\iota_K(u_1)J\rvert^2 = \frac{2316}{\Omega}$となる。

なぜ解析側と$p$進付値側の双方で同じ尺度$J$が働くのだろうか。$p$進付値側では$\Theta_f(cJz)$の展開係数に現れる超越的なCM周期$\Omega_0$のべきが$J$の定義内の$1/\Omega_0$と相殺し、次節で述べる$p$進整性と不活性素数での付値下界を引き出す。一方、解析側では$z \mapsto uJz$と座標を拡大するたびに平行移動ベクトルのユークリッドノルム二乗$\lVert\cdot\rVert^2$に$\lvert uJ\rvert^2 = M/\Omega$が掛かり、これが後の<!--ch:gram-upper-bound-->[第54章](../outline.md#ch-gram-upper-bound)<!--/ch-->で独立列のグラム行列式の上界に現れる。さらに$\log\Omega$に含まれる$\gamma_{\mathrm{E}} - \operatorname{Re}\bigl(L'(1, \chi_{-d})/L(1, \chi_{-d})\bigr)$が、<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->で定めた$q = 1$の定数$c_1$を回復する役割も<!--ch:gram-upper-bound-->[第54章](../outline.md#ch-gram-upper-bound)<!--/ch-->で計算する<!--mn:mn-50-2-->。

::: margin mn-50-2 | 二つの世界を繋ぐ尺度 | 平行移動ベクトルのユークリッドノルム
尺度$J$は、$p$進側ではCM楕円曲線の周期$\Omega_0$を打ち消してテータ微分の係数を$p$進整数環へ引き戻す役割を果たし、同時に解析側では$\lvert J\rvert^2 = 1/\Omega$を通じてグラム行列式のサイズと定数$c_1$の相殺項を生み出します。
:::

---

<a id="sec-50-2"></a>
## §50.2 原点微分と整性

::: prereq
### 自然数の$p$進付値$\nu_p(n)$とべき級数の原点微分係数 | <!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->・<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->
素因数指数$\nu_p(n)$の定義と加法性、および$1$変数べき級数の原点展開係数と高階導関数の関係$c_k = f^{(k)}(0)/k!$。

### 2次体の素数分解法則とCM体の内在的複素共役 | <!--ref:cm-fields-inert-primes#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-cm-fields-and-inert-primes.md#thm-43-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-cm-fields-and-inert-primes.md#prop-43-1)<!--/ref-->
$2$次体における素数の分解・不活性・分岐、およびCM体$E$の複素共役対合$\tau_E$。

### $p$進整数環$\mathbb{Z}_p$と総定値ユニタリ群上の格子テータ写像 | <!--ref:hermitian-lattices#lem-48-1|第{n}章 補題 {n}.1-->[第48章 補題 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#lem-48-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-4|第{n}章 定理 {n}.4-->[第49章 定理 49.4](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-4)<!--/ref-->
$\mathbb{Z}_p$上の付値と絶対値の基本性質、および総定値ユニタリ群上の格子テータ写像。

### 補助組$P = (q_0, d)$・円分CM体$E$と周期尺度$J$ | <!--ref:cm-theta-behrend#def-50-1|§{n}.1 定義 {n}.1-->[§50.1 定義 50.1](#def-50-1)<!--/ref-->・<!--ref:cm-theta-behrend#prop-50-1|命題 {n}.1-->[命題 50.1](#prop-50-1)<!--/ref-->
$q_1$の定義、非分解素数に対する$p \nmid q_1$、$\Theta_f(z)$、および$\lvert\iota_K(u)J\rvert^2 = M/\Omega$。
:::

### $p$進絶対値の小ささと通常の大きさ・$\mathbb{C}_p$の規約

なぜ$p$進付値を大きくすることが解析的整数論で役に立つのかを、まず通常の整数$a \in \mathbb{Z}$で確かめよう。$a \in \mathbb{Z} \setminus \{0\}$が$\nu_p(a) \ge k$（$k \in \mathbb{Z}_{\ge 0}$）を満たすならば$p^k \mid a$ゆえ、通常の絶対値について

$$
\lvert a\rvert \ge p^{\nu_p(\lvert a\rvert)} = \lvert a\rvert_p^{-1} \ge p^k
$$

が成り立つ。たとえば$p = 19,\ k = 2$なら、$\lvert a\rvert_{19} \le 19^{-2} = \frac{1}{361}$を満たす非零整数$a$は$\lvert a\rvert \ge 361$を強いられる。ただし$a = 0$であれば$\nu_p(0) = +\infty$でも$\lvert 0\rvert = 0$となるため、この逆転は「$a \ne 0$」が保証されて初めて意味を持つ（非消滅・線形独立性の保証が<!--ch:theta-lifts-->[第53章](../outline.md#ch-theta-lifts)<!--/ch-->の課題であり、一般の代数的数へ広げるには<!--ch:arithmetic-lower-bound-->[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->の積公式を用いる）。

テータ微分の値を扱うには、$\mathbb{Z}_p$の付値を代数閉包の完備化$\mathbb{C}_p$（複素$p$進数体）へ延ばした舞台と、多変数の原点微分を表す多重添字が必要になる。<!--ref:hermitian-lattices#lem-48-1|第{n}章 補題 {n}.1-->[第48章 補題 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#lem-48-1)<!--/ref-->の$\mathbb{Z}_p$上の付値を基礎に、$\mathbb{C}_p$と形式べき級数の記号を定めよう。

<a id="def-50-2"></a>
> **定義 50.2（$\mathbb{C}_p$上の付値・固定埋め込み $\iota_p$ と多変数原点微分）**
> 素数$p \in \mathcal{P}$を固定する。
>
> 1. **$\mathbb{C}_p$上の$p$進付値と$p$整性**
>    $\mathbb{Q}_p$の代数閉包の完備化を$\mathbb{C}_p$とし、$v_p(p) = 1$と正規化された拡張加法付値$v_p\colon \mathbb{C}_p \to \mathbb{R} \cup \{+\infty\}$（すなわち$v_p(0) = +\infty$、全$x, y \in \mathbb{C}_p$に対し$v_p(xy) = v_p(x) + v_p(y)$かつ$v_p(x + y) \ge \min\bigl(v_p(x), v_p(y)\bigr)$）と、対応する$p$進絶対値
>
>    $$
>    \lvert x\rvert_p := p^{-v_p(x)} \qquad (\lvert 0\rvert_p := 0)
>    $$
>
>    を考える（強三角不等式$\lvert x + y\rvert_p \le \max(\lvert x\rvert_p, \lvert y\rvert_p)$を満たす）。部分環$\mathcal{O}_{\mathbb{C}_p} := \{x \in \mathbb{C}_p : v_p(x) \ge 0\} = \{x \in \mathbb{C}_p : \lvert x\rvert_p \le 1\}$の元を**$p$整**（$p$-integral）という。
> 2. **固定埋め込み $\iota_p\colon \mathbb{C} \hookrightarrow \mathbb{C}_p$**
>    有理数体上の代数的な体の同型（選択公理の下で固定した単射環準同型）
>
>    $$
>    \iota_p\colon \mathbb{C} \hookrightarrow \mathbb{C}_p
>    $$
>
>    を各素数$p$ごとに$1$つ固定する。形式べき級数$G(z) = \sum_\nu c_\nu z^\nu \in \mathbb{C}[[z]]$に対し、$\iota_p G \in \mathbb{C}_p[[z]]$は各係数へ$\iota_p$を施した形式べき級数$\sum_\nu \iota_p(c_\nu)z^\nu$を意味する。
> 3. **多重添字と原点微分（ジェット）**
>    有限な座標添字集合$I$（たとえば$I = \Phi \times \{1, \dots, n\}$）に対し、非負整数ベクトル$\nu = (\nu_j)_{j \in I} \in \mathbb{Z}_{\ge 0}^I$を**多重添字**といい、大きさ・階乗・単項式・形式偏微分を
>
>    $$
>    \lvert\nu\rvert := \sum_{j \in I} \nu_j, \qquad
>    \nu! := \prod_{j \in I} \nu_j!, \qquad
>    z^\nu := \prod_{j \in I} z_j^{\nu_j}, \qquad
>    \partial^\nu := \prod_{j \in I} \left(\frac{\partial}{\partial z_j}\right)^{\nu_j}
>    $$
>
>    と定める。多項式$Q(z) = \sum_\nu Q_\nu z^\nu \in \mathbb{C}_p[z]$と形式べき級数$F(z) = \sum_\nu c_\nu z^\nu \in \mathbb{C}_p[[z]]$に対し、微分作用素$Q(\partial) := \sum_\nu Q_\nu\,\partial^\nu$を$F$に施して原点$z = 0$で評価した値を$\bigl(Q(\partial)F\bigr)(0) \in \mathbb{C}_p$と記す。

ここで$4$つの注意を具体例で確かめておこう。第$1$に、$v_p$の値は整数に限らない。$\mathbb{C}_p$は代数閉ゆえ$\varpi^{p^2 - 1} = p$の解$\varpi \in \mathbb{C}_p$が存在し、乗法性$(p^2 - 1)v_p(\varpi) = v_p(p) = 1$より$v_p(\varpi) = \frac{1}{p^2 - 1} \in \mathbb{Q}$となる。

第$2$に、$\iota_p\colon \mathbb{C} \hookrightarrow \mathbb{C}_p$は純粋に代数的な体の準同型であり、**位相同型（連続写像）ではない**。実数$e^{-\pi}$と$\mathbb{C}_p$の距離は無関係であるため、解析関数$\Theta_f(z)$の$z \ne 0$での値にそのまま$\iota_p$を当てて形式べき級数の代入と無断で同一視してはならず、定義 50.2 (2)のように原点での形式べき級数展開（`jetSeries`）の係数に$\iota_p$を施して扱う<!--mn:mn-50-3-->。

::: margin mn-50-3 | 代数埋め込みと解析の境界 | 純粋に代数的な体の準同型
$\mathbb{C}$と$\mathbb{C}_p$は抽象的な体として同型な埋め込みを持ちますが、$\mathbb{C}$の通常距離と$\mathbb{C}_p$の$p$進距離はまったく両立しません。そのため収束級数の和の記号と$\iota_p$を無条件に交換することはできず、原点での有限次の微分係数（テイラー係数）という代数的な対象を経由します。
:::

第$3$に、**$p$整性（$\mathcal{O}_{\mathbb{C}_p}$への所属）と数体の整数環への大域的所属を混同してはならない**。たとえば$p = 19$では$v_{19}(1/2) = 0$なので$\frac{1}{2}$は$19$整だが有理整数環$\mathbb{Z}$には属さず、一般に$p$整性は素数$p$ごとの局所的な分母の不在を意味するにすぎない。第$4$に、$2$変数$I = \{1, 2\}$で$\nu = (2, 3)$をとると$\lvert\nu\rvert = 5,\ \nu! = 2!\,3! = 12$であり、$\partial_1^2\partial_2^3(z_1^2 z_2^3) = (2!\,z_1^0)(3!\,z_2^0) = 12$となる。

---

### 1変数と多変数の原点微分・$p$進整性定理

多変数の定理へ進む前に、$1$変数の形式べき級数$f(z) = \sum_{m=0}^\infty c_m z^m$（$c_m \in \mathcal{O}_{\mathbb{C}_p}$）で、階乗とスケーリングがどちら向きに働くかを確かめよう。$h \in \mathbb{C}_p$に対して$f_h(z) := f(hz) = \sum_{m=0}^\infty c_m h^m z^m$を原点で$l$回微分すると、

$$
f_h^{(l)}(0) = l!\,c_l\,h^l
$$

を得る。通常の実解析では$l!$は急激に大きくなる厄介な因子だが、$p$進絶対値の世界では$l! \in \mathbb{N}$より$\lvert l!\rvert_p = p^{-\nu_p(l!)} \le 1$であるため、**$l!$は常に$\lvert f_h^{(l)}(0)\rvert_p$を縮める（$v_p$を増やす）向きに働く**。たとえば$p = 19,\ l = 19$なら$\lvert 19!\rvert_{19} = \frac{1}{19} < 1$である。次の定理はこれを一般の有限変数へ拡張する。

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

**証明.** **(1)** 形式べき級数への偏微分作用素の適用と原点$z = 0$での評価はともに$\mathbb{C}_p$-線形であり、各変数$z_j$に関する有限回の偏微分は項別に施される（任意の$\mu \in \mathbb{Z}_{\ge 0}^I$を固定したとき、$\partial^\mu z^\nu$が$z = 0$で非零の値を取り得るのは各成分$\nu_j$と$\mu_j$が一致するときに限られるためである）。

実際、$1$変数では$k, m \in \mathbb{Z}_{\ge 0}$に対し$\bigl((d/dz)^k z^m\bigr)(0)$は$m < k$なら$0$、$m > k$なら$m(m-1)\cdots(m-k+1)\,0^{m-k} = 0$、$m = k$なら$k!$に等しい。変数ごとに独立に偏微分を施して$z = 0$を代入すれば、$\mu, \nu \in \mathbb{Z}_{\ge 0}^I$について

$$
(\partial^\mu z^\nu)(0) = \prod_{j \in I} \left(\left(\frac{d}{dz_j}\right)^{\mu_j} z_j^{\nu_j}\right)\!(0) =
\begin{cases}
\nu! & (\nu = \mu), \\
0 & (\nu \ne \mu)
\end{cases}
$$

を得る。$Q(z) = \sum_{\lvert\mu\rvert = l} Q_\mu z^\mu$は有限和であるから、線形性より

$$
\bigl(Q(\partial)F\bigr)(0)
= \sum_{\lvert\mu\rvert = l} Q_\mu \sum_{\nu \in \mathbb{Z}_{\ge 0}^I} c_\nu\,(\partial^\mu z^\nu)(0)
= \sum_{\lvert\nu\rvert = l} Q_\nu\,\nu!\,c_\nu
$$

となり、式`(50.1)`が得られる。これに$F_h$の係数$c_\nu h^{\lvert\nu\rvert}$を代入すれば、和を走るすべての$\nu$で$\lvert\nu\rvert = l$ゆえ

$$
\bigl(Q(\partial)F_h\bigr)(0)
= \sum_{\lvert\nu\rvert = l} Q_\nu\,\nu!\,c_\nu h^l
= h^l\,\bigl(Q(\partial)F\bigr)(0)
$$

が従う（$l = 0$のときは$\nu = 0$のみで$c_0 h^0 = c_0$である）。

**(2)** $\lvert\nu\rvert = l$を満たす各$\nu$について、仮定から$\lvert Q_\nu\rvert_p \le 1$かつ$\lvert c_\nu\rvert_p \le 1$である。さらに$\nu! = \prod_{j \in I} \nu_j! \in \mathbb{N}$は正の整数であるから、素因数分解の指数$\nu_p(\nu!) \ge 0$より$\lvert\nu!\rvert_p = p^{-\nu_p(\nu!)} \le 1$が成り立つ。したがって各有限和項の$p$進絶対値は

$$
\lvert Q_\nu\,\nu!\,c_\nu\rvert_p = \lvert Q_\nu\rvert_p\,\lvert\nu!\rvert_p\,\lvert c_\nu\rvert_p \le 1 \cdot 1 \cdot 1 = 1
$$

となる。定義 50.2 (1)の強三角不等式$\lvert x + y\rvert_p \le \max(\lvert x\rvert_p, \lvert y\rvert_p)$を有限和$\sum_{\lvert\nu\rvert = l} Q_\nu\,\nu!\,c_\nu$に繰り返し適用すれば、和の項目数に関わらず$\bigl\lvert\bigl(Q(\partial)F\bigr)(0)\bigr\rvert_p \le 1$が従う（$\lvert\nu\rvert = l$の和が空となる場合も値は$0$で$\lvert 0\rvert_p = 0 \le 1$）。最後に(1)のスケーリング則より

$$
\bigl\lvert\bigl(Q(\partial)F_h\bigr)(0)\bigr\rvert_p = \lvert h\rvert_p^l\,\bigl\lvert\bigl(Q(\partial)F\bigr)(0)\bigr\rvert_p \le \lvert h\rvert_p^l
$$

を得る。$\blacksquare$

実数の絶対値では項数が増えると三角不等式で項数の倍率が掛かるが、非アルキメデス的な強三角不等式$\lvert\sum x_\nu\rvert_p \le \max_\nu \lvert x_\nu\rvert_p$では**どれほど変数の個数や次数$l$が大きくても項数による増大が一切起きない**点が決定的に重要である。

---

### 正規化CMテータ級数の原点微分と整性

定理 50.1 を実際のCMテータ関数$\Theta_f$へ適用しよう。[`[Ser26]`](../references/bibliography.md#bib-ser26)では、テータ級数が定義されるテストベクトル$f$の整な族`standardData V δ`が`IntegralVacuum.lean`（§`standardData`、L309–339）で構成されている。

具体的には、$\delta \in \mathcal{O}_K \setminus \{0\}$を非零の整レベルパラメータとする。`intVacuum`は階数$n$の真空ベクトルに特定の非零定数`vacuumScale`の$n$乗を掛けたものであり、`standardData V δ`は、$\delta x$が$p$の上にある有限素点すべてで整となるようなアデール点$x$による`intVacuum`の有限成分ハイゼンベルク平行移動を、$p$整な係数で線形結合して得られるベクトル空間である。ここで有限成分の平行移動作用には交換関係由来の位相因子が伴うため、単なる変数への加算だけで済むとは限らない点に注意したい。

[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Divisibility.lean`（宣言`norm_jet_jetSeries_le_one`, `norm_jet_jetSeries_le_pow`）は、この`standardData V δ`上のベクトル$f$に定義 50.1 (4)の$\Theta_f$をとり、CM周期尺度$J$でスケーリングした原点テイラー展開を固定埋め込み$\iota_p\colon \mathbb{C} \hookrightarrow \mathbb{C}_p$で写した形式べき級数について、次の評価を与える。

<a id="prop-50-2"></a>
> **命題 50.2（正規化CMテータ級数の原点微分の $p$ 進評価）**
> 定義 50.1 の標準エルミート空間$V$、素数$p \in \mathcal{P}$、固定埋め込み$\iota_p\colon \mathbb{C} \hookrightarrow \mathbb{C}_p$、および$\delta \in \mathcal{O}_K \setminus \{0\}$をとる。$f \in \mathrm{standardData}(V, \delta)$、任意の複素数$c \in \mathbb{C}$、および全係数が$p$整（$\mathcal{O}_{\mathbb{C}_p}$に属する）であるような$l$次同次多項式$Q \in \mathcal{O}_{\mathbb{C}_p}[z]$に対し、$\Theta_f(cJz)$の原点形式テイラー級数を$\iota_p$で写した級数$F_{f, cJ}(z) := \iota_p\bigl(\Theta_f(cJ\,\cdot)\bigr)(z) \in \mathbb{C}_p[[z]]$（すなわち`jetSeries`の$\iota_p$像に$cJz$のスケールを入れたもの）は、次を満たす：
>
> 1. **基準スケール $c = \overline{\delta}\,d$ での $p$ 整性（[`[Ser26]`](../references/bibliography.md#bib-ser26) `norm_jet_jetSeries_le_one`）**
>    $c = \overline{\delta}\,d$（$\overline{\delta} := \tau_K(\delta) \in \mathcal{O}_K$）とおくとき、
>
>    $$
>    \Bigl\lvert \bigl(Q(\partial)F_{f, \overline{\delta} d J}\bigr)(0) \Bigr\rvert_p \le 1
>    $$
>
>    が成り立つ。
> 2. **一般の $c \in \mathbb{C}$ へのスケール評価（[`[Ser26]`](../references/bibliography.md#bib-ser26) `norm_jet_jetSeries_le_pow`）**
>    任意の$c \in \mathbb{C}$に対して、
>
>    $$
>    \Bigl\lvert \bigl(Q(\partial)F_{f, cJ}\bigr)(0) \Bigr\rvert_p \le \left\lvert \iota_p\!\left(\frac{c}{\iota_K(\overline{\delta})\,d}\right)\right\rvert_p^l
>    $$
>
>    が成り立つ（$\overline{\delta} = \tau_K(\delta)$は埋め込み$\iota_K$で送ると複素共役$\overline{\iota_K(\delta)}$に一致する）。

(1)が[`[Ser26]`](../references/bibliography.md#bib-ser26)の深部にあるCM正規形の帰結として成立すれば、(2)は前小節の定理 50.1 (1)から直ちに従うことを確かめよう。実際、形式べき級数として$F_{f, cJ}(z) = F_{f, \overline{\delta} d J}(hz)$（$h := \iota_p\bigl(c/(\iota_K(\overline{\delta})d)\bigr) \in \mathbb{C}_p$）と書けるから、定理 50.1 (1)のスケーリング則により

$$
\bigl(Q(\partial)F_{f, cJ}\bigr)(0) = h^l\,\bigl(Q(\partial)F_{f, \overline{\delta} d J}\bigr)(0)
$$

となり、(1)の$\le 1$を掛けて$\bigl\lvert(Q(\partial)F_{f, cJ})(0)\bigr\rvert_p \le \lvert h\rvert_p^l$が直ちに導かれる。なお(1)自体では$\Theta_f(\overline{\delta} d J z)$の**テイラー係数すべてが$\mathcal{O}_{\mathbb{C}_p}$に入ることまでは主張しておらず**、階乗$\nu!$を伴った原点微分値$\nu!\,c_\nu$が$\mathcal{O}_{\mathbb{C}_p}$に収まる（あるいは次節のCM正規形を通じて強い構造を持つ）ことに注意しよう<!--mn:mn-50-4-->。

::: margin mn-50-4 | 係数と原点微分の違い | テイラー係数すべてが
定理 50.1 (2)は全係数$c_\nu$が$p$整なら原点微分も$p$整であることを与えますが、命題 50.2 (1)で$p$整性が保証されるのは$\nu!$が掛かった原点微分$Q(\partial)F(0)$そのものです。実際、次節の正規形では指数部分に$1/p$という分母が現れ、展開係数がそのまま$p$整とは限りません。
:::

分母$\overline{\delta}\,d$の働きも確認しよう。レベル$\delta = 1$かつ$\iota_p(c) \in \mathcal{O}_{\mathbb{C}_p}$ととれば、$p \ne d$（とくに$K$で不活性な素数$p$）では$p \nmid d$ゆえ$\lvert\iota_p(d)\rvert_p = 1$となり、任意の$p$整同次多項式$Q$に対し$\bigl\lvert(Q(\partial)F_{f, cJ})(0)\bigr\rvert_p \le 1$（$p$整）が得られる。逆に$p = d$のときは$\lvert 1/d\rvert_d = d > 1$の分母因子が$l$乗で残り、さらに分解素数$p \mid \mathrm{N}_{K/\mathbb{Q}}(\delta)$では$\iota_p(\delta)$と$\iota_p(\overline{\delta})$の付値が異なり得るため、$\delta$ではなく共役$\overline{\delta}$が分母に現れる（詳細は<!--ex:cm-theta-behrend#exr-50-2|問題 {n}.2-->[問題 50.2](../exercises/ex50.md#exr-50-2)<!--/ex--> (2)で計算する）。

---

<a id="sec-50-3"></a>
## §50.3 不活性素数での付値

::: prereq
### ハッセ微分作用素と重複度・次数の基本不等式 | <!--ref:hasse-derivatives#def-32-1|第{n}章 定義 {n}.1-->[第32章 定義 32.1](./ch32-character-sums-and-hasse-derivatives.md#def-32-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-32-2|定理 {n}.2-->[定理 32.2](./ch32-character-sums-and-hasse-derivatives.md#thm-32-2)<!--/ref-->
標数$p$でも階乗で潰れないハッセ微分作用素$D^{(k)}$の定義と、重複度・根の個数不等式。

### 平方剰余の相互法則と相対不活性のフロベニウス作用 | <!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-43-4|第{n}章 定理 {n}.4-->[第43章 定理 43.4](./ch43-cm-fields-and-inert-primes.md#thm-43-4)<!--/ref-->
ルジャンドル記号による平方剰余判定と、相対不活性素イデアル上の剰余体での共役のべき乗作用。

### 多変数形式べき級数の原点微分と$p$進整性評価 | <!--ref:cm-theta-behrend#def-50-2|§{n}.2 定義 {n}.2-->[§50.2 定義 50.2](#def-50-2)<!--/ref-->・<!--ref:cm-theta-behrend#thm-50-1|定理 {n}.1-->[定理 50.1](#thm-50-1)<!--/ref-->
$\mathbb{C}_p$の加法付値$v_p$、多重添字の原点微分式`(50.1)`、およびスケール則と$p$整性判定。

### 正規化CMテータ級数の原点微分評価 | <!--ref:cm-theta-behrend#prop-50-2|§{n}.2 命題 {n}.2-->[§50.2 命題 50.2](#prop-50-2)<!--/ref-->
`standardData`のベクトルに対する原点微分の$p$整性上界。
:::

### 非分解素数におけるCM正規形

前節の命題 50.2 で得た$\bigl\lvert(Q(\partial)F_{f, cJ})(0)\bigr\rvert_p \le 1$は$v_p \ge 0$（高々$p$整であること）しか保証せず、微分の階数$l$を大きくしても付値が$0$のままにとどまる余地を残している。<!--ch:arithmetic-lower-bound-->[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->で算術的積公式を駆動するには、微分の階数に比例して増大する**正の$p$進付値下界**が必要になる。

その鍵が、$K = \mathbb{Q}(\sqrt{-d})$の非分解素数$p$において形式べき級数$F(z) = \iota_p\bigl(\Theta_f(cJ\,\cdot)\bigr)(z)$自身が持つ**CM正規形**（normal form）である。[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Divisibility.lean`（定理`exists_hasNormalForm_jetSeries`）および`NormalForm.lean`（定義`HasNormalForm`）が確立したこの深い解析的・数論的定理の主張と適用条件を正確に述べよう。

<a id="prop-50-3"></a>
> **命題 50.3（非分解素数におけるCM正規形：[`[Ser26]`](../references/bibliography.md#bib-ser26) `exists_hasNormalForm_jetSeries`・`HasNormalForm`）**
> 定義 50.1 の補助組$P = (q_0, d)$、$s \in \mathbb{N}$、$q_1 = 3\ell_0 2^s q_0$、$\Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$、標準エルミート空間$V$をとる。素数$p \in \mathcal{P}$は$K = \mathbb{Q}(\sqrt{-d})$で**分解しない**（すなわち$\chi_{-d}(p) \ne +1$；よって§50.1より自動的に$p \nmid q_1$）とし、レベルを$\delta = 1$、$f \in \mathrm{standardData}(V, 1)$、$c \in \mathbb{C}$は$\iota_p(c) \in \mathcal{O}_{\mathbb{C}_p}$を満たすとする。
>
> 各整数$e \in \mathbb{Z}_{\ge 0}$に対し、$\Phi \times \{1, \dots, n\}$上の座標組を相手$-p^e \tau \in \Phi$と結ぶ$p^e + 1$次同次多項式を
>
> $$
> \Gamma_e(z) := \sum_{\tau \in \Phi}\sum_{i=1}^n z_{\tau, i}^{p^e}\, z_{-p^e \tau, i}
> $$
>
> と定める。このとき、形式べき級数$F(z) := \iota_p\bigl(\Theta_f(cJ\,\cdot)\bigr)(z) \in \mathbb{C}_p[[z]]$に対し、$p$整係数べき級数$W \in \mathcal{O}_{\mathbb{C}_p}[[z]]$、$p$整定数族$\lambda_{e, j} \in \mathcal{O}_{\mathbb{C}_p}$、および$\varpi \in \mathbb{C}_p^\times$が存在して、$\mathbb{C}_p[[z]]$内の形式べき級数等式
>
> $$
> F(\varpi z) = W(z)\,\exp\!\left(\frac{\varpi^{p + 1}}{p}\sum_{e \in \mathcal{E}_p}\sum_{j = 0}^{\infty} \lambda_{e, j}\,\Gamma_e(z)^{p^j}\right)
> $$
>
> が成り立つ。ただし指数集合$\mathcal{E}_p$と$\varpi$の$p$進付値は次で与えられる：
>
> 1. **$p$が不活性（$\chi_{-d}(p) = -1$、素元$\pi_p = p$は$v_p(p) = 1$）のとき**：$\mathcal{E}_p = 2\mathbb{Z}_{\ge 0} + 1$（正の奇数全体）であり、$v_p(\varpi) = \frac{1}{p^2 - 1}$。
> 2. **$p = d$（分岐、素元$\pi_d = \sqrt{-d}$は$v_d(\pi_d) = \frac{1}{2}$）のとき**：$\mathcal{E}_d = \mathbb{Z}_{\ge 0}$（$e = 0$を含む非負整数全体）であり、$v_d(\varpi) = \frac{1}{2(d - 1)}$。

ここで右辺の指数の中身は無限和だが、$\Gamma_e(z)^{p^j}$は次数$(p^e + 1)p^j \ge 2$の同次多項式であり、$e + j \to \infty$で次数が無限大へ発散する。したがって任意の固定次数$m$の成分には有限個の$(e, j)$しか寄与せず、しかも$\exp(X) = \sum_{k=0}^\infty \frac{X^k}{k!}$も定数項を持たない級数$X$については各次数ごとに有限和に切れるため、形式べき級数としての定義は完全に厳密である。

また、なぜ$\Gamma_e(z)$に$-p^e \tau$という相手座標が現れるのだろうか。定義 50.1 (3)で$\Phi$を$(\mathbb{Z}/q_1\mathbb{Z})^\times$と同一視したとき、$K$での複素共役は$\tau$を$-\tau$へ写し、一方<!--ref:cm-fields-inert-primes#thm-43-4|第{n}章 定理 {n}.4-->[第43章 定理 43.4](./ch43-cm-fields-and-inert-primes.md#thm-43-4)<!--/ref-->で見た不活性素数上のフロベニウス作用は剰余体上で$p$乗（一般のべき$p^e$）に対応する。$\frac{\varpi^{p + 1}}{p}$の前置因子の付値は不活性時に$\frac{p+1}{p^2 - 1} - 1 = \frac{1}{p - 1} - 1 = -\frac{p - 2}{p - 1} \le 0$（$p \ge 3$で負、$p = 2$で$0$）となって分母$p$を完全には打ち消さないため、$\Gamma_e$の項が生き残る方向ではこの分母$p$が可除性を削る原因になる。

---

### ルジャンドル公式と相手を含まない方向への制限

命題 50.3 の正規形において、もし変数を制限してすべての$\Gamma_e$を零に潰すことができれば、$F(\varpi z)$は$p$整係数のべき級数$W(z)$そのものに帰着し、定理 50.1 から付値の下界がただちに導かれる。その定量的評価に必要な階乗の$p$進付値公式を先に証明しよう。非負整数$g \in \mathbb{Z}_{\ge 0}$の$p$進展開を$g = \sum_{r=0}^M a_r p^r$（$a_r \in \{0, 1, \dots, p - 1\}$）とおくとき、$g$の**$p$進各桁の和**を$s_p(g) := \sum_{r=0}^M a_r \in \mathbb{Z}_{\ge 0}$と定める（$s_p(0) := 0$）。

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
>    \nu_p(g!) - \frac{g}{p^2 - 1}
>    = \frac{p\,g}{p^2 - 1} - \frac{s_p(g)}{p - 1}
>    = \sum_{\substack{e \ge 1 \\ e\text{ 奇数}}} \frac{g}{p^e} - \frac{s_p(g)}{p - 1}
>    \ge \frac{p\,g}{p^2 - 1} - (1 + \log_p g)
>    $$
>
>    が成り立つ。

**証明.** **(1)** $g = 0, 1$では両辺ともに$0$で成立する。$g \ge 2$のとき、$1 \le m \le g$の各整数$m$について$p^k \mid m$となる個数は$\lfloor g/p^k\rfloor$個であり、$k > \log_p g$では$\lfloor g/p^k\rfloor = 0$であるから、

$$
\nu_p(g!) = \sum_{m=1}^g \nu_p(m) = \sum_{m=1}^g \sum_{\substack{k \ge 1 \\ p^k \mid m}} 1 = \sum_{k=1}^{\infty} \left\lfloor\frac{g}{p^k}\right\rfloor
$$

となる。$g = \sum_{r=0}^M a_r p^r$（$0 \le a_r \le p - 1$）を代入すると、各$k \ge 1$について$\sum_{r=0}^{k-1} a_r p^r \le \sum_{r=0}^{k-1}(p - 1)p^r = p^k - 1 < p^k$ゆえ$\lfloor g/p^k\rfloor = \sum_{r=k}^M a_r p^{r - k}$となる。したがって$r$ごとに和の順序を入れ替え、等比数列の和$\sum_{k=1}^r p^{r - k} = \frac{p^r - 1}{p - 1}$を用いれば、

$$
\begin{aligned}
\nu_p(g!)
&= \sum_{r=1}^M a_r \sum_{k=1}^r p^{r - k} \\
&= \sum_{r=0}^M a_r \frac{p^r - 1}{p - 1} = \frac{g - s_p(g)}{p - 1}
\end{aligned}
$$

を得る。

**(2)** $g \ge 1$のとき最上位桁$M \ge 0$に対して$p^M \le g < p^{M+1}$ゆえ$M = \lfloor\log_p g\rfloor \le \log_p g$である。$0 \le a_r \le p - 1$より桁数は$M + 1$個ゆえ$s_p(g) \le (M + 1)(p - 1)$となり、$\frac{s_p(g)}{p - 1} \le 1 + M = 1 + \lfloor\log_p g\rfloor \le 1 + \log_p g$が従う。また$\frac{1}{p - 1} - \frac{1}{p^2 - 1} = \frac{p + 1 - 1}{p^2 - 1} = \frac{p}{p^2 - 1}$であり、さらに正の奇数$e = 2m + 1$（$m \ge 0$）にわたる等比級数の和は

$$
\sum_{\substack{e \ge 1 \\ e\text{ 奇数}}} \frac{1}{p^e} = \sum_{m=0}^{\infty} \frac{1}{p^{2m + 1}} = \frac{1/p}{1 - 1/p^2} = \frac{p}{p^2 - 1}
$$

であるから、両辺に$g$を掛けて$\frac{s_p(g)}{p - 1}$を引けば主張の等式と不等式が従う。$\blacksquare$

いま補題 50.1 と命題 50.3 のCM正規形を結びつけ、**どの相手座標も含まない座標集合**へ制限したときの付値下界を本書で証明しよう。

<a id="thm-50-2"></a>
> **定理 50.2（不活性素数・非干渉座標集合における原点微分の付値下界）**
> 素数$p \in \mathcal{P}$が$K = \mathbb{Q}(\sqrt{-d})$で不活性（$\chi_{-d}(p) = -1$、$v_p(p) = 1$）であるとし、命題 50.3 の仮定を満たす正規形べき級数$F(z) = \iota_p\bigl(\Theta_f(cJ\,\cdot)\bigr)(z) \in \mathbb{C}_p[[z]]$と$W \in \mathcal{O}_{\mathbb{C}_p}[[z]]$を考える。座標の部分集合$S \subseteq \Phi \times \{1, \dots, n\}$が次の非干渉条件を満たすと仮定する：
>
> $$
> \forall (\tau, i) \in S,\ \forall e \in 2\mathbb{Z}_{\ge 0} + 1,\qquad (-p^e \tau, i) \notin S.
> $$
>
> ここで$z_S$を$S$外の変数$z_{\tau, i}$（$(\tau, i) \notin S$）に$0$を代入した制限変数とする。このとき次が成り立つ。
>
> 1. **指数因子の消滅**：すべての正の奇数$e \in 2\mathbb{Z}_{\ge 0} + 1$に対して$\Gamma_e(z_S) = 0$であり、形式べき級数として$F(\varpi z_S) = W(z_S) \in \mathcal{O}_{\mathbb{C}_p}[[z_S]]$が成り立つ。
> 2. **一般多重添字に対する付値下界**：台が$S$に含まれる任意の多重添字$\nu \in \mathbb{Z}_{\ge 0}^S$（$(\tau, i) \notin S$で$\nu_{\tau, i} = 0$とみなす）に対して、
>
>    $$
>    v_p\bigl((\partial^\nu F)(0)\bigr)
>    \ge \sum_{(\tau, i) \in S} \nu_p(\nu_{\tau, i}!) - \frac{\lvert\nu\rvert}{p^2 - 1}
>    = \frac{p\,\lvert\nu\rvert}{p^2 - 1} - \sum_{(\tau, i) \in S} \frac{s_p(\nu_{\tau, i})}{p - 1} \tag{50.2}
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

**証明.** **(1)** 任意の正の奇数$e \in 2\mathbb{Z}_{\ge 0} + 1$に対し、$\Gamma_e(z_S)$の各単項式$z_{\tau, i}^{p^e} z_{-p^e \tau, i}$を考える。もし$(\tau, i) \notin S$なら$z_{\tau, i} = 0$、もし$(\tau, i) \in S$なら仮定から$(-p^e \tau, i) \notin S$ゆえ$z_{-p^e \tau, i} = 0$となる。よって全単項式が消えて$\Gamma_e(z_S) = 0$となる。$\mathcal{E}_p = 2\mathbb{Z}_{\ge 0} + 1$ゆえ命題 50.3 の$\exp$の引数は$0$となり、$\exp(0) = 1$から$F(\varpi z_S) = W(z_S) \in \mathcal{O}_{\mathbb{C}_p}[[z_S]]$を得る。

**(2)** (1)より、$F_S(z_S) := F(z_S)$は$W_S(z_S) := W(z_S) \in \mathcal{O}_{\mathbb{C}_p}[[z_S]]$と$h := \varpi^{-1}$を用いて$F_S(z_S) = W_S(\varpi^{-1} z_S)$と書ける。ここで$\nu \in \mathbb{Z}_{\ge 0}^S$をとり、$W_S(z_S) = \sum_{\mu \in \mathbb{Z}_{\ge 0}^S} w_\mu z_S^\mu$（$w_\mu \in \mathcal{O}_{\mathbb{C}_p}$）と表せば、単項式$Q(z_S) = z_S^\nu$に対する定理 50.1 (1)（式`(50.1)`とスケーリング則）より

$$
(\partial^\nu F)(0)
= \bigl(\partial^\nu F_S\bigr)(0)
= \varpi^{-\lvert\nu\rvert}\,\nu!\,w_\nu
$$

が成り立つ。命題 50.3 (1)より$v_p(\varpi) = \frac{1}{p^2 - 1}$ゆえ$v_p(\varpi^{-\lvert\nu\rvert}) = -\frac{\lvert\nu\rvert}{p^2 - 1}$であり、さらに$w_\nu \in \mathcal{O}_{\mathbb{C}_p}$ゆえ$v_p(w_\nu) \ge 0$、かつ整数$\nu! = \prod_{(\tau, i) \in S} \nu_{\tau, i}!$について$v_p(\nu!) = \sum_{(\tau, i) \in S} \nu_p(\nu_{\tau, i}!)$である。したがって付値の加法性より

$$
\begin{aligned}
v_p\bigl((\partial^\nu F)(0)\bigr)
&= v_p(\varpi^{-\lvert\nu\rvert}) + v_p(\nu!) + v_p(w_\nu) \\
&\ge \sum_{(\tau, i) \in S} \nu_p(\nu_{\tau, i}!) - \frac{\lvert\nu\rvert}{p^2 - 1}
\end{aligned}
$$

を得る。各成分$\nu_{\tau, i}$に補題 50.1 (1)を代入し、$\sum \nu_{\tau, i} = \lvert\nu\rvert$と$\frac{1}{p - 1} - \frac{1}{p^2 - 1} = \frac{p}{p^2 - 1}$を用いれば、式`(50.2)`の右辺に一致する。

**(3)** $S = \{(\tau_0, i_0)\}$ととると、仮定「すべての正の奇数$e$で$-p^e \tau_0 \not\equiv \tau_0 \pmod{q_1}$」から(1)の非干渉条件が成り立つ。$\nu$として$(\tau_0, i_0)$成分のみ$g \ge 1$、他成分$0$をとれば(2)と補題 50.1 (2)から式`(50.3)`が直ちに従う。$\blacksquare$

式`(50.3)`において、正の主項$\frac{p g}{p^2 - 1} = \sum_{e \ge 1\text{ 奇}}\frac{g}{p^e}$が階数$g$に比例して伸びるのに対し、桁和由来の損失は高々$1 + \log_p g$の対数的増加にとどまるため、十分な階数$g$（たとえば$g = p$では$1 - \frac{p}{p^2 - 1} > 0$）で確実に正の付値下界が得られる。

---

### 具体例の手計算：$d = 9239,\ p = 19$ と $2$ 変数結合模型

章の冒頭で掲げた問いの第$1$部を自分の手で計算しよう。<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->の補助組$q_0 = 18480,\ d = 9239$では$-9239 \equiv 14 \pmod{19}$であり、<!--ref:cm-fields-inert-primes#sec-43-2|第{n}章 §{n}.2-->[第43章 §43.2](./ch43-cm-fields-and-inert-primes.md#sec-43-2)<!--/ref-->で検算した通り$\left(\frac{-5}{19}\right) = -1$、すなわち$p = 19$は$K = \mathbb{Q}(\sqrt{-9239})$で不活性である。

場所の仕組みを確かめるため、再び最小例$s = 1,\ \ell_0 = 81,\ q_1 = 8{,}981{,}280$をとる。$3 \mid q_1$かつ$19 \equiv 1 \pmod 3$であるから、法$q_1$の単元$\tau \in \Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$が$\tau \equiv 1 \pmod 3$を満たすならば、任意の正の奇数$e$について

$$
-19^e \tau \equiv -1^e \cdot 1 \equiv -1 \equiv 2 \not\equiv 1 \pmod 3
$$

となる。したがって部分集合$S := \{(\tau, i) \in \Phi \times \{1, \dots, n\} : \tau \equiv 1 \pmod 3\}$は定理 50.2 の非干渉条件を完全に満たし、$1$つの相手座標も残らない。とくに$1$座標$(\tau_0, 1) \in S$に沿って$g = 19$階微分すると、$s_{19}(19) = 1$ゆえ式`(50.3)`より

$$
v_{19}\bigl((\partial_{z_{\tau_0, 1}}^{19} F)(0)\bigr)
\ge 1 - \frac{19}{19^2 - 1} = 1 - \frac{19}{360} = \frac{341}{360} > 0
$$

という正の$19$進付値下界が得られる（$\mathbb{C}_{19}$上の付値であるため分母$360$を持つ非整数有理数になることも自然である）。

では、相手座標も同時に微分したときには何が起きるのだろうか。実在のCMテータ級数そのものを主張する例ではなく、正規形の構造だけを抜き出した**純粋な$2$変数形式べき級数模型**で手を動かして検算しよう。$p$を奇素数、$v_p(\varpi) = \frac{1}{p^2 - 1}$、$a \in \mathbb{N}$とし、$2$変数$(z, w)$上の形式べき級数$F(z, w) \in \mathbb{C}_p[[z, w]]$を

$$
F(\varpi z, \varpi w) := (1 + z^a)\exp\!\left(\frac{\varpi^{p+1}}{p}\,z^p w\right)
$$

で定める（$W(z, w) = 1 + z^a$、結合項を$\Gamma_1 = z^p w$の$1$個だけにした模型である）。

右辺を$z, w$のべき級数として展開すると、

$$
F(\varpi z, \varpi w)
= \sum_{m=0}^{\infty} \frac{\varpi^{(p+1)m}}{p^m\, m!}\,z^{pm} w^m
+ \sum_{m=0}^{\infty} \frac{\varpi^{(p+1)m}}{p^m\, m!}\,z^{a + pm} w^m
$$

となる。$\varpi z \mapsto z,\ \varpi w \mapsto w$と戻せば$z^{b} w^{m}$の係数は$\varpi^{-(b + m)}$が掛かるから、任意の$k \in \mathbb{Z}_{\ge 0}$に対し$w^k$の寄与は$m = k$のみから生じ、定数項$1$側の単項式は$z^{pk} w^k$、$z^a$側の単項式は$z^{a + pk} w^k$となる。ここで$a \ge 1$と$b = a + pk$（$b \ne pk$）をとって式`(50.1)`を適用すると、$\partial_z^{a+pk}\partial_w^k$は$(a+pk)!\,k!$を掛け、**$\exp$の分母にあった$k!$がちょうど約分されて消える**<!--mn:mn-50-5-->一方、$\varpi$の指数は$(p+1)k - (a + pk + k) = -a$となる：

::: margin mn-50-5 | 分母に残る指数$p^k$の正体 | 約分されて消える
$\exp(X) = \sum X^k/k!$の$k!$は$w$方向の微分係数$k!$と打ち消し合いますが、正規形の前置因子$\varpi^{p+1}/p$由来の分母$p^k$は打ち消されずに丸ごと残ります。これが相手方向$w$を$k$回微分したときの$e = 1$の損失$k$を生みます。
:::

$$
\begin{aligned}
(\partial_z^{a + pk}\partial_w^k F)(0, 0)
&= (a + pk)!\,k!\cdot \frac{\varpi^{(p+1)k}}{p^k\,k!}\,\varpi^{-(a + pk + k)} \\
&= \frac{(a + pk)!\,\varpi^{-a}}{p^k}.
\end{aligned}
$$

具体的に$p = 19,\ a = 20$で$k = 17$と$k = 18$を比べよう。
- **$k = 17$のとき**：$a + pk = 20 + 19 \cdot 17 = 343 < 19^2 = 361$ゆえ$\lfloor 343/19\rfloor = 18,\ \lfloor 343/361\rfloor = 0$であり、$\nu_{19}(343!) = 18$となる。よって付値は

  $$
  v_{19}\bigl((\partial_z^{343}\partial_w^{17} F)(0, 0)\bigr) = 18 - \frac{20}{360} - 17 = 1 - \frac{1}{18} = \frac{17}{18}.
  $$

- **$k = 18$のとき**：$a + pk = 20 + 19 \cdot 18 = 362 > 361$（$343$と$362$が$19^2 = 361$をまたぐ）ゆえ$\lfloor 362/19\rfloor = 19,\ \lfloor 362/361\rfloor = 1$であり、$\nu_{19}(362!) = 20$と$2$増える。一方分母の$k$は$1$しか増えないため、付値は

  $$
  v_{19}\bigl((\partial_z^{362}\partial_w^{18} F)(0, 0)\bigr) = 20 - \frac{20}{360} - 18 = 2 - \frac{1}{18} = \frac{35}{18}
  $$

  へ大きく跳ね上がる。

この結果において$g := a + pk$とおくと、補題 50.1 (1)から上記の付値は$\frac{p(g + k)}{p^2 - 1} - k - \frac{s_p(g)}{p - 1}$と書き直され（<!--ex:cm-theta-behrend#exr-50-3|問題 {n}.3-->[問題 50.3](../exercises/ex50.md#exr-50-3)<!--/ex-->で導出と$g = pk$系列の挙動を確かめる）、$z$と$w$を独立に見たときの主項の和から$1$本の結合が削る損失$k$を引いた構造になっていることが分かる。

---

### $\Gamma_e$を消せない場合の高さ1損失付き評価と次章への接続

一般にはすべての$\Gamma_e$を消せるような座標だけを使うわけにはいかず、各$\tau \in \Phi$にまたがる微分を組み合わせる必要がある。[`[Ser26]`](../references/bibliography.md#bib-ser26)では`Count.lean`（定義`minorProd`, `predictedDivisibility`, L115–122, 398–432）と`Divisibility.lean`（定理`norm_jet_minorProd_jetSeries_le`, L198–261）が、ヤング図形と小行列式（minor）の積を用いた一般の付値下界を与えている。

ここではその特殊化として、**標的次元$N > 1$（整数；高さ$1$を$N$未満にするため$N \ge 2$とする）かつ行列変数$z_\tau = (z_{\tau, b, a})_{1 \le b \le N,\, 1 \le a \le n}$（行$b$、列$a$）のもとで、各$\tau \in \Phi$の図形に高さ$1$の列だけを$g_\tau \in \mathbb{Z}_{\ge 0}$本並べた場合**（$g_\tau = 0$も許す；高さ$2 \le h \le N - 1$の階級はすべて$\kappa(\tau, h) = 0$で空）を明示しよう。

`minorProd`の構成（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Count.lean`, L115–122）において、高さ$1$の箱だけからなる図形では、充填（filling）はすべての箱に第$1$行の番号$b = 1$を書く標準充填（各列で縦の狭義単調は空真、各行で横の広義単調$1 \le \cdots \le 1$を満たす）に限られ、行列$y_\tau = (y_{\tau, a, \dots})$の第$1$列$y_{\tau, a} \in \mathcal{O}_{\mathbb{C}_p}$を各箱で共通に使う（箱ごとに任意の別方向へ変える一般化はしない）。したがって高さ$1$列のみの同次多項式`minorProd`は、総次数$B := \sum_{\tau \in \Phi} g_\tau \in \mathbb{Z}_{\ge 0}$の一次形式の積

$$
Q_{\mathrm{h1}}(z) := \prod_{\tau \in \Phi} \left(\sum_{a=1}^n y_{\tau, a}\, z_{\tau, 1, a}\right)^{\!g_\tau} \tag{50.4}
$$

（同じ方向に沿う一次微分の$g_\tau$回反復の積）に帰着する。この特殊化に対する[`[Ser26]`](../references/bibliography.md#bib-ser26)の評価は次の通りである。

<a id="prop-50-4"></a>
> **命題 50.4（不活性素数・高さ $1$ 列のみにおける損失付き付値下界：[`[Ser26]`](../references/bibliography.md#bib-ser26) `norm_jet_minorProd_jetSeries_le` の特殊化）**
> 定義 50.1 の設定において、標的次元を$N > 1$、標準エルミート空間$V$の階数を$n \ge 1$、素数$p \in \mathcal{P}$は$K = \mathbb{Q}(\sqrt{-d})$で**不活性**（$\chi_{-d}(p) = -1$、素元$\pi_p = p$は$v_p(p) = 1$）とする。また$\delta = 1$、$f \in \mathrm{standardData}(V, 1)$、$\iota_p(c) \in \mathcal{O}_{\mathbb{C}_p}$とする。
>
> 各$\tau \in \Phi$に対し整数$g_\tau \in \mathbb{Z}_{\ge 0}$と方向係数$y_{\tau, 1}, \dots, y_{\tau, n} \in \mathcal{O}_{\mathbb{C}_p}$を固定し、式`(50.4)`の高さ$1$同次多項式$Q_{\mathrm{h1}}$（総次数$B := \sum_{\tau \in \Phi} g_\tau$）を定める。このとき$F(z) := \iota_p\bigl(\Theta_f(cJ\,\cdot)\bigr)(z)$に対し、$(u)_+ := \max(u, 0)$として
>
> $$
> v_p\bigl((Q_{\mathrm{h1}}(\partial)F)(0)\bigr)
> \ge \sum_{\substack{e \ge 1 \\ e\text{ 奇数}}} \sum_{\tau \in \Phi} \left(\frac{g_\tau}{p^e} - g_{-p^e \tau}\right)_+ - (\#\Phi)\,N^3\,\bigl(1 + \log_p \max(B, 1)\bigr) \tag{50.5}
> $$
>
> が成り立つ。

不活性素数$p$かつ高さ$1$列のみの特殊化では、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Count.lean` L398–432の`predictedDivisibility`に現れる高さ$2$以上の階級項がすべて$0$となり、$\pi_p = p$の付値$1$が掛かることで式`(50.5)`の二重和そのままが主項になる（より一般の高さを含む小行列式積や、非分解素数でも不活性と異なる除外場所の扱い・損失評価は`Divisibility.lean` L246–261に与えられる）。とくに分岐素数$p = d$（$\pi_d = \sqrt{-d}$の付値$\frac{1}{2}$）では、命題 50.3 の正規形が$e = 0$を含むのに対し、一般形の損失付き評価の主和は$e \ge 1$から始まり別の補正項を伴うため、$p = d$で式`(50.5)`と同じ和がそのまま成り立つわけではない点に注意しよう。

有限体上のハッセ微分と本章のCMテータ原点微分の役割を、対照表にまとめておこう。

| 比較項目 | ハッセ微分（<!--ch:hasse-derivatives..stepanov-->[第32章](./ch32-character-sums-and-hasse-derivatives.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->） | 原点微分・階乗と損失（本章） |
| :--- | :--- | :--- |
| 基礎体と微分対象 | 標数$p$の有限体上の$1$変数多項式・有理関数 | 標数$0$の数体・$\mathbb{C}_p$上の正規化CMテータ$\Theta_f(cJz)$ |
| 階乗の扱い | $D^{(k)}F = [T^k]F(X + T)$により$k!$を回避 | 通常偏微分の$(Q(\partial)F)(0)$に$\nu!$が残り$v_p(\nu!)$を生む |
| 高可除性の機構 | フロベニウス$q$乗因子の外出し（$k < q$） | 非干渉座標・不活性素数の$\Gamma_e$構造による$\sum (g_\tau/p^e - g_{-p^e \tau})_+$ |
| 損失・障害 | 補助多項式の非零性と$U > E$（次数制限） | $p$進桁和と$(\#\Phi)N^3(1 + \log_p \max(B, 1))$、相手方向の衝突 |

最後に、式`(50.5)`が次章への問いをどのように生むかを確認しよう。先ほど$d = 9239,\ s = 1,\ q_1 = 8{,}981{,}280$の枠内で$\tau \equiv 1 \pmod 3$の座標に重み$g_\tau = g$を集中させると、$p = 19 \equiv 1 \pmod 3$では相手$-19^e \tau \equiv 2 \pmod 3$の重みがすべて$0$となり、主和は正の値$\frac{19 B}{360}$を保つ。

ところが同じ$K = \mathbb{Q}(\sqrt{-9239})$でやはり不活性な素数$p = 23$（$-9239 \equiv 7 \pmod{23}$、$\left(\frac{7}{23}\right) = -1$）を見ると、$23 \equiv -1 \pmod 3$であるため任意の奇数$e$で$-23^e \tau \equiv -(-1)^e \cdot 1 \equiv +1 \pmod 3$となって同じ$\tau \equiv 1 \pmod 3$の組に戻ってしまう。その結果、$g_\tau = g_{-23^e \tau} = g$と衝突して$\left(\frac{g}{23^e} - g\right)_+ = 0$と主和が完全に潰れる（<!--ex:cm-theta-behrend#exr-50-4|問題 {n}.4-->[問題 50.4](../exercises/ex50.md#exr-50-4)<!--/ex-->）。単一の指数$e$や特定の素数だけで相手を避けても、対象となるすべての素数・すべての奇数$e$で同時に非干渉なデータと重み配置を作らなければならない。この同時非干渉配置を構成するのが、次章<!--ch:behrend-iwasawa-tower-->[第51章](../outline.md#ch-behrend-iwasawa-tower)<!--/ch-->のベーレント球面構成である<!--mn:mn-50-6-->。

::: margin mn-50-6 | <!--chtext:behrend-iwasawa-tower-->第51章<!--/chtext-->への橋渡し | 同時非干渉配置を構成する
$p = 19$で有効だった$\tau \equiv 1 \pmod 3$の制限も、別の不活性素数$p = 23$では相手$-23^e\tau$が同じ集合へ戻って可除性が消滅します。多数の素数にわたり$\Gamma_e$の衝突を一斉に避けるため、次章では球面の狭義凸性に基づくパラメータ配置を選びます。
:::

---

<a id="sec-50-4"></a>
## §50.4 演習問題

---

<a id="col-50-01"></a>
::: info 章末余白コラム：CMとテータの微分
#### 1. クロネッカーの青春の夢からテータ特殊値へ

有理数体$\mathbb{Q}$の任意の有限次アーベル拡大が円分体$\mathbb{Q}(e(1/m))$の部分体として得られるという**クロネッカー＝ウェーバーの定理**（[`[CFT20]`](../references/bibliography.md#bib-cft20), Chapter I, Theorem 4.16）は、円周等分に関わる指数関数$e(x) = e^{2\pi i x}$の有理点$x \in \mathbb{Q}$での特殊値が$\mathbb{Q}$上のすべてのアーベル拡大を生成することを意味していた。**レオポルト・クロネッカー**（Leopold Kronecker）は、同じ役割を虚$2$次体$K$に対して楕円関数とモジュラー関数の特殊値で果たそうと構想し、これを「愛する青春の夢」（*mein liebster Jugendtraum*）と呼んだ。この問題意識は、のちに一般の代数体に対する明示的類体論を求めるヒルベルトの第12問題へと広がっていく（[`[CFT20]`](../references/bibliography.md#bib-cft20), *Explicit global class field theory*）。

このとき$\mathcal{O}_K$による虚数乗法を持つ楕円曲線$E_0$の$j$-不変量$j(E_0)$を$K$に添加すると、$K$の**最大不分岐アーベル拡大**（ヒルベルト類体）が得られる。ただし$j$値だけでは一般に分岐を含む$K$の全アーベル拡大は覆えず、一般のアーベル拡大を構成するには等分点の座標から自己同型群で不変化したウェーバー関数値を併せて添加する必要がある（[`[CFT20]`](../references/bibliography.md#bib-cft20), *Explicit global class field theory*）。いずれにせよ、超越関数を周期格子の比（CM点）と等分点で評価し、その背後に隠れた代数的構造と素数分解（とくにフロベニウス自己同型）を取り出すのが虚数乗法論の核心であった。

#### 2. 21世紀の解析数論への転回——CM点から原点の高階微分へ

古典的な虚数乗法論が主として$0$階の特殊値（関数の値そのもの）の代数性を扱ったのに対し、2026年のアルポゲ[`[Alp26]`](../references/bibliography.md#bib-alp26)、サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)、ルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)によるリーマン予想およびディリクレ$L$関数のGRHの証明路線では、CM体$E = K(e(1/q_1))$の上に乗るテータ関数$\Theta_f(cJz)$を**周期尺度$J$で正規化したうえで、平行移動座標の原点$z = 0$において高階偏微分する**という新しい使い方をする。

本編で見たように、周期尺度$J$はCM楕円曲線の周期$\Omega_0$を相殺する一方、$K$の不活性素数$p$でのフロベニウス対合は無限素点の組$\Phi$に$-p^e \tau$の対合として刻み込まれる。その結果、$0$階の値だけでは見えなかった高い素数べき可除性が、高階原点微分を通じて$p$進付値の下界として立ち現れ、後の<!--ch:arithmetic-lower-bound-->[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->で数体の積公式を動かす原動力となる。
:::
