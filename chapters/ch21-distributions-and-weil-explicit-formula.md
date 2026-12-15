# 第<!--chnum:distributions-weil-->21<!--/chnum-->章 階段の微分と数のスペクトル——シュワルツ超関数とヴェイユ型平滑化明示公式

<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->では、対数変数$x = e^u$上のメリン変換と軟化子によって、ギザギザした素数の階段$\psi(x)$を無限回微分可能な坂道へと滑らかに撫で、平滑化素数和の絶対収束ペロン表示を手に入れた。

しかし素朴に眺めると、チェビシェフ関数$\psi(x) = \sum_{n \le x} \Lambda(n)$そのものを直接微分したらどうなるだろうか。素数冪でない場所では平らな定数ゆえ導関数は$0$であり、素数冪$n = p^k$の場所だけで階段が高さ$\Lambda(n) = \log p$だけ垂直に跳び上がる。したがって通常の微積分では「$x = p^k$で微分不可能」とお手上げになってしまう。

ところが1940年代後半、フランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）がこの難問を一掃する驚くべき枠組み、すなわち**超関数**（distribution）の理論を築き上げた。関数を「点ごとの値$f(x)$」として捉えるのではなく、滑らかな試験関数$\varphi$との積分$\int f(x)\varphi(x)\,dx$（いわば測定器$\varphi$を当てたときの応答）として捉え直すと、部分積分

$$
\int_{-\infty}^{\infty} f'(x)\varphi(x)\,dx = -\int_{-\infty}^{\infty} f(x)\varphi'(x)\,dx
$$

を通じて、不連続な階段関数すら無限回微分できる。そしてその超関数の意味では、素数の階段の導関数はまさに**素数冪の位置に立ったスパイクの列**

$$
\psi'(x) = \sum_{n = 2}^{\infty} \Lambda(n)\,\delta_n
$$

に等しくなるのである！

さらにこの視点と<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->の平滑化・メリン急減衰を組み合わせ、積分路を臨界帯の向こうへ移すことで、本章の主役である**ヴェイユ型平滑化明示公式**（Weil's explicit formula）

$$
\begin{aligned}
\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{\sqrt{n}}\bigl(h(\log n) + h(-\log n)\bigr)
&= \Phi(1) + \Phi(0) - \sum_{\rho} \Phi(\rho) \\
&\quad + (\text{ガンマ項})
\end{aligned}
$$

が一点の収束上の曇りもなく完全証明される。それは「素数の和」と「ゼータ零点のスペクトル和」を完全な双対性で結ぶ、現代解析的整数論で最も透き通った架け橋であり、この公式そのものを後半の最終証明で直接使うわけではないものの、第V部（<!--ch:smoothed-reduction-->[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->・<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->）の平滑化による片側帰着や第VII部（<!--ch:theta-lifts..long-window-comparison-->[第49章](../outline.md#ch-theta-lifts)〜[第53章](../outline.md#ch-long-window-comparison)<!--/ch-->）の議論を見通すための重要な前提となる。

---

<a id="sec-21-1"></a>
## §21.1 シュワルツ超関数$\mathcal{D}'(\mathbb{R})$とディラックのデルタ

::: prereq
### 区分的連続関数と広義リーマン積分 | <!--ref:improper-schwartz#def-17-1|第{n}章 §{n}.1 定義 {n}.1-->[第17章 §17.1 定義 17.1](./ch17-improper-integrals-and-schwartz-space.md#def-17-1)<!--/ref-->
有界閉区間上の区分的連続関数族$\mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$とその積分。
### 対称バンプ関数と軟化子 | <!--ref:mellin#lem-20-1|第{n}章 §{n}.2 補題 {n}.1-->[第20章 §20.2 補題 20.1](./ch20-mellin-transform-and-smoothing.md#lem-20-1)<!--/ref-->
コンパクト台$C^\infty$級関数$\rho_\varepsilon$の存在と正規化性質。
:::

超関数を定義する鍵は、「関数そのものではなく、滑らかな関数$\varphi$を掛けた積分値を観測する」という発想の転換にある。本書では学部の前提知識のみで完走できるよう、埋め込む通常の関数を局所区分的連続関数$\mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$にとって定義する<!--mn:mn-21-1-->。

::: margin mn-21-1 | 標準的定義との対応 | 局所区分的連続関数$\mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$にとって定義する
大学院・専門書ではより一般に局所ルベーグ可積分関数$L^1_{\mathrm{loc}}(\mathbb{R})$の元が正則超関数として$\mathcal{D}'(\mathbb{R})$へ埋め込まれます。本書の扱いとの完全な橋渡しは<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch-->（§A.2）にまとめています。
:::

<a id="def-21-1"></a>
> **定義 21.1（試験関数空間$\mathcal{D}(\mathbb{R})$、シュワルツ超関数$\mathcal{D}'(\mathbb{R})$、正則超関数と微分）**
> 1. **試験関数空間$\mathcal{D}(\mathbb{R})$**
>    $\mathcal{D}(\mathbb{R}) := C_c^\infty(\mathbb{R})$（台$\operatorname{supp}(\varphi) = \overline{\{x \in \mathbb{R} : \varphi(x) \ne 0\}}$が有界閉集合である$C^\infty$級関数全体の複素ベクトル空間）とおく。$\mathcal{D}(\mathbb{R})$内の関数列$(\varphi_j)_{j \ge 1}$が$\varphi \in \mathcal{D}(\mathbb{R})$に**$\mathcal{D}(\mathbb{R})$で収束する**（$\varphi_j \xrightarrow{\mathcal{D}} \varphi$）とは、次の2条件が同時に成り立つことをいう：
>    - ある有界閉区間$[-R, R]$が存在して、すべての$j \ge 1$に対し$\operatorname{supp}(\varphi_j) \subset [-R, R]$。
>    - すべての階数$k \in \mathbb{Z}_{\ge 0}$に対して$\lim_{j \to \infty} \sup_{x \in \mathbb{R}} \lvert \varphi_j^{(k)}(x) - \varphi^{(k)}(x)\rvert = 0$。
> 2. **シュワルツ超関数空間$\mathcal{D}'(\mathbb{R})$**
>    線形汎関数$T \colon \mathcal{D}(\mathbb{R}) \to \mathbb{C}$（$\varphi \mapsto \langle T, \varphi\rangle$と記す）が連続である、すなわち$\varphi_j \xrightarrow{\mathcal{D}} \varphi$ならば必ず$\lim_{j \to \infty}\langle T, \varphi_j\rangle = \langle T, \varphi\rangle$が成り立つとき、$T$を$\mathbb{R}$上の**シュワルツ超関数**（Schwartz distribution）と呼び、その全体からなる複素ベクトル空間を$\mathcal{D}'(\mathbb{R})$と記す。また列$(T_n)_{n \ge 1} \subset \mathcal{D}'(\mathbb{R})$がすべての$\varphi \in \mathcal{D}(\mathbb{R})$に対し$\lim_{n \to \infty}\langle T_n, \varphi\rangle = \langle T, \varphi\rangle$を満たすとき、$T_n \to T$（$\mathcal{D}'(\mathbb{R})$における弱収束）という。
> 3. **正則超関数・ディラックのデルタ・ヘビサイド関数**
>    - 各$f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$に対し$\langle T_f, \varphi\rangle := \int_{-\infty}^\infty f(x)\varphi(x)\,dx$で定まる$T_f \in \mathcal{D}'(\mathbb{R})$を**正則超関数**と呼ぶ（$\operatorname{supp}(\varphi) \subset [-R, R]$ゆえ積分は有限区間$[-R, R]$上のリーマン積分である。<!--ref:improper-schwartz#def-17-1|第{n}章 定義 {n}.1-->[第17章 定義 17.1](./ch17-improper-integrals-and-schwartz-space.md#def-17-1)<!--/ref--> (1)の通り有界閉区間内の有限個の点での値の変更はリーマン積分を変えないため、任意の有界区間と有限個しか交わらない孤立点の集合上で$f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$の値を変更しても同じ正則超関数$T_f$を与える）。
>    - 点$a \in \mathbb{R}$における**ディラックのデルタ**（Dirac delta）$\delta_a \in \mathcal{D}'(\mathbb{R})$を$\langle \delta_a, \varphi\rangle := \varphi(a)$で定める。
>    - **ヘビサイド階段関数**（Heaviside step function）を$H(x) := 1\ (x \ge 0)$、$0\ (x < 0)$で定める（$T_H \in \mathcal{D}'(\mathbb{R})$）。
> 4. **超関数微分**
>    任意の$T \in \mathcal{D}'(\mathbb{R})$と試験関数$\varphi \in \mathcal{D}(\mathbb{R})$に対し、その**超関数微分**$T'$（および$k$階導関数$T^{(k)}$）を
>
>    $$
>    \begin{aligned}
>    \langle T', \varphi\rangle &:= -\langle T, \varphi'\rangle, \\
>    \langle T^{(k)}, \varphi\rangle &:= (-1)^k \langle T, \varphi^{(k)}\rangle
>    \end{aligned}
>    $$
>
>    で定義する。

$T_f$や$\delta_a$が本当に$\mathcal{D}'(\mathbb{R})$の連続条件を満たすか、そしてジャンプを持つ関数を超関数微分するとどうなるかを直ちに完全証明しよう。

<a id="thm-21-1"></a>
> **定理 21.1（超関数微分の基本性質・ジャンプ公式・素数階段の導関数）**
> 1. **基本超関数の連続性と微分の閉性**
>    任意の$f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$と$a \in \mathbb{R}$に対し$T_f, \delta_a \in \mathcal{D}'(\mathbb{R})$である。また$T \in \mathcal{D}'(\mathbb{R})$ならば$T' \in \mathcal{D}'(\mathbb{R})$であり、$T_n \to T$（$\mathcal{D}'(\mathbb{R})$）ならばすべての$k \ge 1$で$T_n^{(k)} \to T^{(k)}$（$\mathcal{D}'(\mathbb{R})$）が成り立つ。
> 2. **$H' = \delta_0$と区分的$C^1$関数のジャンプ公式**
>    ヘビサイド関数に対して$T_H' = \delta_0$が成り立つ。より一般に、$\mathbb{R}$上の離散点集合（任意の有界区間と有限個しか交わらない点集合）$A = \{a_j\}_{j \in J}$を除いて$C^1$級であり、各例外点$a_j \in A$（跳び点だけでなく微分不可能な折れ目も含む）で有限な左右極限$f(a_j\pm)$と導関数の左右極限$f'(a_j\pm)$が存在する関数$f$を考える。通常の導関数$f'$を各$a_j \in A$で任意の有限値（たとえば$0$）で補完して$f' \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$と定めると（補完値の選び方は$T_{f'}$に影響しない）、跳び量$\Delta f(a_j) := f(a_j+) - f(a_j-)$を用いて
>
>    $$
>    T_f' = T_{f'} + \sum_{j \in J} \Delta f(a_j)\,\delta_{a_j}
>    $$
>
>    が$\mathcal{D}'(\mathbb{R})$において成り立つ（任意の$\varphi \in \mathcal{D}(\mathbb{R})$に当てると$\operatorname{supp}(\varphi)$内の有限和のみが残る）。
> 3. **チェビシェフ階段の微分公式**
>    $x \le 0$で$\psi(x) := 0$と延長したチェビシェフ関数$T_\psi \in \mathcal{D}'(\mathbb{R})$に対し、$\mathcal{D}'(\mathbb{R})$において
>
>    $$
>    T_\psi' = \sum_{n = 2}^{\infty} \Lambda(n)\,\delta_n
>    $$
>
>    が成り立つ（すなわちすべての$\varphi \in \mathcal{D}(\mathbb{R})$について$\langle T_\psi', \varphi\rangle = \sum_{n=2}^\infty \Lambda(n)\varphi(n)$）。
> 4. **軟化子によるデルタ関数の近似**
>    <!--ref:mellin#lem-20-1|第{n}章 補題 {n}.1-->[第20章 補題 20.1](./ch20-mellin-transform-and-smoothing.md#lem-20-1)<!--/ref--> (2)の対称軟化子$\rho_\varepsilon \in \mathcal{D}(\mathbb{R})$に対し、$\varepsilon \to 0+$のとき$T_{\rho_\varepsilon} \to \delta_0$（$\mathcal{D}'(\mathbb{R})$）が成り立つ。

**証明.** **(1)** $\varphi_m \xrightarrow{\mathcal{D}} \varphi$ならば共通の$[-R, R]$内に台が収まり$\sup\lvert\varphi_m - \varphi\rvert \to 0$ゆえ、$\lvert\langle T_f, \varphi_m\rangle - \langle T_f, \varphi\rangle\rvert \le \sup\lvert\varphi_m - \varphi\rvert \int_{-R}^R \lvert f(x)\rvert\,dx \to 0$（$f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$より有限値）かつ$\lvert\langle \delta_a, \varphi_m\rangle - \langle \delta_a, \varphi\rangle\rvert = \lvert\varphi_m(a) - \varphi(a)\rvert \to 0$。また$\varphi_m \xrightarrow{\mathcal{D}} \varphi$ならば定義より$\varphi_m' \xrightarrow{\mathcal{D}} \varphi'$であるから、$\langle T', \varphi_m\rangle = -\langle T, \varphi_m'\rangle \to -\langle T, \varphi'\rangle = \langle T', \varphi\rangle$より$T' \in \mathcal{D}'(\mathbb{R})$。極限交換も$\langle T_n^{(k)}, \varphi\rangle = (-1)^k\langle T_n, \varphi^{(k)}\rangle \to (-1)^k\langle T, \varphi^{(k)}\rangle = \langle T^{(k)}, \varphi\rangle$で直ちに従う。

**(2)** まず任意の$\varphi \in \mathcal{D}(\mathbb{R})$は台が$[-R, R]$に含まれるため$\varphi(\pm R) = 0$である。微分積分学の基本定理より

$$
\begin{aligned}
\langle T_H', \varphi\rangle
&= -\int_{-\infty}^{\infty} H(x)\varphi'(x)\,dx \\
&= -\int_0^R \varphi'(x)\,dx \\
&= -\bigl(\varphi(R) - \varphi(0)\bigr) \\
&= \varphi(0) \\
&= \langle \delta_0, \varphi\rangle
\end{aligned}
$$

ゆえ$T_H' = \delta_0$。一般の区分的$C^1$関数$f$に対しては、$[-R, R]$に含まれるすべての例外点$A \cap [-R, R]$（跳び点だけでなく折れ目も含む）に端点$-R, R$を付け加えた点集合を小さい順に$b_0 = -R < b_1 < \cdots < b_M = R$と並べる。各開区間$(b_{r-1}, b_r)$上で$f$は$C^1$級であり、$f$と$f'$はともに両端点まで連続延長可能ゆえ、各小区間で部分積分を行って足し上げると、$\varphi(\pm R) = 0$より境界端が消え、

$$
\begin{aligned}
\langle T_f', \varphi\rangle
&= -\sum_{r = 1}^{M} \int_{b_{r - 1}}^{b_r} f(x)\varphi'(x)\,dx \\
&= \sum_{r = 1}^{M} \bigl(f(b_{r-1}+)\varphi(b_{r-1}) - f(b_r-)\varphi(b_r)\bigr) \\
&\quad + \sum_{r = 1}^{M} \int_{b_{r - 1}}^{b_r} f'(x)\varphi(x)\,dx \\
&= \int_{-R}^{R} f'(x)\varphi(x)\,dx \\
&\quad + \sum_{r = 1}^{M - 1} \bigl(f(b_r+) - f(b_r-)\bigr)\varphi(b_r) \\
&= \langle T_{f'}, \varphi\rangle + \sum_{j \in J} \Delta f(a_j)\,\langle \delta_{a_j}, \varphi\rangle
\end{aligned}
$$

を得る（ここで$f'$は各$a_j \in A$で有限値に補完して$f' \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$としており、連続な折れ目$b_r$では$f(b_r+) - f(b_r-) = 0$、また$a_j \notin (-R, R)$では$\varphi(a_j) = 0$となる。和が$\varphi$の台上で有限和となるため$\sum_{j \in J}\Delta f(a_j)\delta_{a_j}$は$\mathcal{D}'(\mathbb{R})$の元を定め、$T_f' - T_{f'}$に一致する）。

**(3)** $\psi(x) = \sum_{n \le x}\Lambda(n)$は例外点$A = \{n \in \mathbb{Z} : n \ge 2\}$を除いた各開区間で定数（ゆえに通常の導関数は各$n \ge 2$で$0$と補完すれば$\psi' \equiv 0$、$T_{\psi'} = 0$）であり、$a_n = n\ (n \ge 2)$における跳び量は$\Delta\psi(n) = \psi(n+) - \psi(n-) = \Lambda(n)$である。よって(2)を適用すれば$T_\psi' = \sum_{n = 2}^\infty \Lambda(n)\delta_n$が$\mathcal{D}'(\mathbb{R})$で従う。

**(4)** $\varphi \in \mathcal{D}(\mathbb{R})$と$\eta > 0$をとる。$\varphi$の原点での連続性よりある$\delta > 0$で$\lvert x\rvert \le \delta \implies \lvert\varphi(x) - \varphi(0)\rvert < \eta$。$\rho_\varepsilon \ge 0$かつ$\operatorname{supp}(\rho_\varepsilon) \subset [-\varepsilon, \varepsilon],\ \int_{-\varepsilon}^\varepsilon \rho_\varepsilon(x)\,dx = 1$より、$0 < \varepsilon \le \delta$で

$$
\begin{aligned}
\bigl\lvert \langle T_{\rho_\varepsilon}, \varphi\rangle - \langle \delta_0, \varphi\rangle\bigr\rvert
&= \left\lvert \int_{-\varepsilon}^{\varepsilon} \bigl(\varphi(x) - \varphi(0)\bigr)\rho_\varepsilon(x)\,dx\right\rvert \\
&\le \eta \int_{-\varepsilon}^{\varepsilon} \rho_\varepsilon(x)\,dx \\
&= \eta
\end{aligned}
$$

となるため$T_{\rho_\varepsilon} \to \delta_0$（$\mathcal{D}'(\mathbb{R})$）が成り立つ。$\blacksquare$

---

<a id="sec-21-2"></a>
## §21.2 緩増加超関数$\mathcal{S}'(\mathbb{R})$と素数階段・ディラックの櫛

::: prereq
### シュワルツ空間$\mathcal{S}(\mathbb{R})$と半ノルム | <!--ref:improper-schwartz#def-17-2|第{n}章 §{n}.3 定義 {n}.2-->[第17章 §17.3 定義 17.2](./ch17-improper-integrals-and-schwartz-space.md#def-17-2)<!--/ref-->
半ノルム$\|\varphi\|_{m, k} = \sup_{x \in \mathbb{R}}\lvert x^m\varphi^{(k)}(x)\rvert$と微分・多項式乗算・フーリエ変換の不変性（<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref-->）。
### フーリエ変換と反転公式 | <!--ref:fourier#thm-18-2|第{n}章 §{n}.2 定理 {n}.2-->[第18章 §18.2 定理 18.2](./ch18-fourier-transform-and-inversion.md#thm-18-2)<!--/ref-->
$\mathcal{S}(\mathbb{R})$上のフーリエ同型・乗算公式・反転公式$\mathcal{F}^2\varphi(x) = \varphi(-x)$。
### ポアソン和公式 | <!--ref:poisson-theta#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref-->
$\varphi \in \mathcal{S}(\mathbb{R})$に対する$\sum_{n\in\mathbb{Z}}\varphi(n) = \sum_{n\in\mathbb{Z}}\widehat{\varphi}(n)$。
### 対称バンプ関数と滑らかな階段関数 | <!--ref:mellin#lem-20-1|第{n}章 §{n}.2 補題 {n}.1-->[第20章 §20.2 補題 20.1](./ch20-mellin-transform-and-smoothing.md#lem-20-1)<!--/ref-->
対称バンプ関数$\rho \in C_c^\infty(\mathbb{R})$および滑らかな階段関数$S \in C^\infty(\mathbb{R})$。
### チェビシェフの不等式 | <!--ref:prime-map#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->
$x \ge 2$における上下界$\frac{\log 2}{4}x \le \psi(x) \le (4\log 2 + 2)x$。
:::

$\mathcal{D}'(\mathbb{R})$は非常に広い空間だが、フーリエ変換は試験関数$\varphi \in \mathcal{D}(\mathbb{R})$をコンパクト台に閉じ込められないため（非零コンパクト台関数のフーリエ像は実解析的ゆえコンパクト台になり得ない！）、$\mathcal{D}'(\mathbb{R})$の上では直接フーリエ変換を定義できない。そこで、フーリエ変換で完全に閉じているシュワルツ空間$\mathcal{S}(\mathbb{R})$を試験関数に採用する！

<a id="def-21-2"></a>
> **定義 21.2（緩増加超関数$\mathcal{S}'(\mathbb{R})$と超関数フーリエ変換）**
> 1. **$\mathcal{S}(\mathbb{R})$の収束・重み付き半ノルム$p_{m, k}$・緩増加超関数空間$\mathcal{S}'(\mathbb{R})$**
>    シュワルツ空間$\mathcal{S}(\mathbb{R})$（<!--ref:improper-schwartz#def-17-2|第{n}章 定義 {n}.2-->[第17章 定義 17.2](./ch17-improper-integrals-and-schwartz-space.md#def-17-2)<!--/ref-->）の半ノルム$\|\varphi\|_{m, k} = \sup_{x \in \mathbb{R}}\lvert x^m\varphi^{(k)}(x)\rvert$に加え、各$m, k \in \mathbb{Z}_{\ge 0}$に対して重み付き半ノルム
>
>    $$
>    p_{m, k}(\varphi) := \sup_{x \in \mathbb{R}} (1 + \lvert x\rvert)^m \bigl\lvert\varphi^{(k)}(x)\bigr\rvert
>    $$
>
>    を定める。$\mathcal{S}(\mathbb{R})$の列$(\varphi_j)_{j \ge 1}$が$\varphi \in \mathcal{S}(\mathbb{R})$に**$\mathcal{S}(\mathbb{R})$で収束する**（$\varphi_j \xrightarrow{\mathcal{S}} \varphi$）とは、すべての$m, k \in \mathbb{Z}_{\ge 0}$に対して$\|\varphi_j - \varphi\|_{m, k} \to 0$（$j \to \infty$）が成り立つことをいう（直後に示す通り、これはすべての$m, k \in \mathbb{Z}_{\ge 0}$で$p_{m, k}(\varphi_j - \varphi) \to 0$と同値である）。
>    線形汎関数$T \colon \mathcal{S}(\mathbb{R}) \to \mathbb{C}$が$\varphi_j \xrightarrow{\mathcal{S}} \varphi \implies \langle T, \varphi_j\rangle \to \langle T, \varphi\rangle$を満たすとき、$T$を**緩増加超関数**（tempered distribution）と呼び、その全体を$\mathcal{S}'(\mathbb{R})$と記す。
> 2. **$\mathcal{D}'(\mathbb{R})$への埋め込み**
>    任意の$\varphi_j \xrightarrow{\mathcal{D}} \varphi$は$\varphi_j \xrightarrow{\mathcal{S}} \varphi$を導くため、$T \in \mathcal{S}'(\mathbb{R})$の$\mathcal{D}(\mathbb{R})$への制限は$\mathcal{D}'(\mathbb{R})$に属し、この制限写像$\mathcal{S}'(\mathbb{R}) \hookrightarrow \mathcal{D}'(\mathbb{R})$は単射である。
> 3. **多項式乗算・超関数フーリエ変換・ディラックの櫛**
>    $T \in \mathcal{S}'(\mathbb{R})$に対し、多項式乗算$yT \in \mathcal{S}'(\mathbb{R})$を$\langle yT, \varphi\rangle := \langle T, y\varphi(y)\rangle$で定める。また$T$の**フーリエ変換**$\widehat{T} = \mathcal{F}T \in \mathcal{S}'(\mathbb{R})$（および逆変換$\mathcal{F}^{-1}T$）を、<!--ref:fourier#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-fourier-transform-and-inversion.md#thm-18-2)<!--/ref--> (1)の乗算公式と整合するよう任意の$\varphi \in \mathcal{S}(\mathbb{R})$に対し
>
>    $$
>    \begin{aligned}
>    \langle \widehat{T}, \varphi\rangle &:= \langle T, \widehat{\varphi}\rangle, \\
>    \langle \mathcal{F}^{-1}T, \varphi\rangle &:= \langle T, \mathcal{F}^{-1}\varphi\rangle
>    \end{aligned}
>    $$
>
>    と定める。さらにすべての整数点に重み$1$のデルタ関数を並べた**ディラックの櫛**（Dirac comb）を$\Delta_{\mathbb{Z}} := \sum_{n \in \mathbb{Z}} \delta_n$（すなわち$\langle \Delta_{\mathbb{Z}}, \varphi\rangle := \sum_{n \in \mathbb{Z}} \varphi(n)$）で定義する。

<!--ref:distributions-weil#def-21-2|定義 {n}.2-->[定義 21.2](#def-21-2)<!--/ref-->で述べた2つの基礎事実（重み付き半ノルム$p_{m, k}$の同値性と制限写像$\mathcal{S}'(\mathbb{R}) \hookrightarrow \mathcal{D}'(\mathbb{R})$の単射性）をここで確かめておこう。

まず任意の$m, k \in \mathbb{Z}_{\ge 0}$と$\varphi \in \mathcal{S}(\mathbb{R})$に対して、$\lvert x\rvert^m \le (1 + \lvert x\rvert)^m$より$\|\varphi\|_{m, k} \le p_{m, k}(\varphi)$である。逆に二項定理$(1 + \lvert x\rvert)^m = \sum_{r = 0}^{m}\binom{m}{r}\lvert x\rvert^r$を適用すれば

$$
\begin{aligned}
p_{m, k}(\varphi)
&= \sup_{x \in \mathbb{R}}\sum_{r = 0}^{m}\binom{m}{r}\bigl\lvert x^r\varphi^{(k)}(x)\bigr\rvert \\
&\le \sum_{r = 0}^{m}\binom{m}{r}\|\varphi\|_{r, k}
\end{aligned}
$$

が成り立つ。ゆえに「すべての$m, k \in \mathbb{Z}_{\ge 0}$で$\|\varphi_j - \varphi\|_{m, k} \to 0$」と「すべての$m, k \in \mathbb{Z}_{\ge 0}$で$p_{m, k}(\varphi_j - \varphi) \to 0$」は完全に同値であり、以後の評価では扱いやすい$p_{m, k}$を自由に使える。

次に制限写像$\mathcal{S}'(\mathbb{R}) \hookrightarrow \mathcal{D}'(\mathbb{R})$の定義可能性と単射性を示す。$\varphi_j \xrightarrow{\mathcal{D}} \varphi$ならば共通の台$[-R, R]$上で$\|\varphi_j - \varphi\|_{m, k} \le R^m \sup_{x \in \mathbb{R}}\lvert\varphi_j^{(k)}(x) - \varphi^{(k)}(x)\rvert \to 0$ゆえ$\varphi_j \xrightarrow{\mathcal{S}} \varphi$であり、$T \in \mathcal{S}'(\mathbb{R})$の制限は$\mathcal{D}'(\mathbb{R})$に属する。単射性を示すため、<!--ref:mellin#lem-20-1|第{n}章 補題 {n}.1-->[第20章 補題 20.1](./ch20-mellin-transform-and-smoothing.md#lem-20-1)<!--/ref--> (3)の滑らかな階段関数$S \in C^\infty(\mathbb{R})$（$t \le 0$で$0$、$t \ge 1$で$1$、$0 \le S \le 1$）から切断関数

$$
\begin{aligned}
\chi(x) &:= S(x + 2)S(2 - x), \\
\chi_R(x) &:= \chi\!\left(\frac{x}{R}\right) \qquad (R \ge 1)
\end{aligned}
$$

を構成する。$\chi \in \mathcal{D}(\mathbb{R})$は$0 \le \chi \le 1$、$\operatorname{supp}(\chi) \subset [-2, 2]$、$[-1, 1]$上で$\chi \equiv 1$を満たすため、$\chi_R \in \mathcal{D}(\mathbb{R})$は$[-R, R]$上で$1$、$\lvert x\rvert \ge 2R$で$0$であり、各$j \in \mathbb{Z}_{\ge 0}$に対し定数$M_j := \sup_{y \in \mathbb{R}}\lvert\chi^{(j)}(y)\rvert < \infty$を用いて$\lvert\chi_R^{(j)}(x)\rvert = R^{-j}\lvert\chi^{(j)}(x/R)\rvert \le M_j R^{-j}$が成り立つ。いま任意の$\varphi \in \mathcal{S}(\mathbb{R})$に対して$\varphi_R := \chi_R\varphi \in \mathcal{D}(\mathbb{R})$および$\psi_R := \varphi - \varphi_R = (1 - \chi_R)\varphi$とおく。$\lvert x\rvert \le R$上では$\psi_R$が恒等的に$0$ゆえ$\psi_R^{(k)}(x) = 0$であり、$\lvert x\rvert \ge R$上ではライプニッツ則より

$$
\begin{aligned}
\psi_R^{(k)}(x)
&= \bigl(1 - \chi_R(x)\bigr)\varphi^{(k)}(x) \\
&\quad - \sum_{j = 1}^{k}\binom{k}{j}\chi_R^{(j)}(x)\,\varphi^{(k - j)}(x)
\end{aligned}
$$

となる。$\lvert x\rvert \ge R \ge 1$では$\lvert 1 - \chi_R(x)\rvert \le 1 \le \frac{\lvert x\rvert}{R}$かつ$R^{-j} \le R^{-1}$（$j \ge 1$）が成り立つため、次数が$1$高い半ノルム$\|\varphi\|_{m + 1, k}$を用いて

$$
\begin{aligned}
\bigl\lvert x^m\psi_R^{(k)}(x)\bigr\rvert
&\le \frac{1}{R}\bigl\lvert x^{m + 1}\varphi^{(k)}(x)\bigr\rvert \\
&\quad + \sum_{j = 1}^{k}\binom{k}{j}\frac{M_j}{R^j}\bigl\lvert x^m\varphi^{(k - j)}(x)\bigr\rvert \\
&\le \frac{1}{R}\left(\|\varphi\|_{m + 1, k} + \sum_{j = 1}^{k}\binom{k}{j}M_j\|\varphi\|_{m, k - j}\right)
\end{aligned}
$$

を得る。よってすべての$m, k \in \mathbb{Z}_{\ge 0}$で$\|\varphi_R - \varphi\|_{m, k} = O_{m, k, \varphi}(1/R) \xrightarrow{R \to \infty} 0$、すなわち列$\varphi_n = \chi_n\varphi \in \mathcal{D}(\mathbb{R})$（$n \in \mathbb{N}$）は$\mathcal{S}(\mathbb{R})$において$\varphi$に収束する。したがって$T_1, T_2 \in \mathcal{S}'(\mathbb{R})$が$\mathcal{D}(\mathbb{R})$上で一致すれば、任意の$\varphi \in \mathcal{S}(\mathbb{R})$に対し$\langle T_1, \varphi\rangle = \lim_{n \to \infty}\langle T_1, \chi_n\varphi\rangle = \lim_{n \to \infty}\langle T_2, \chi_n\varphi\rangle = \langle T_2, \varphi\rangle$ゆえ$T_1 = T_2$となり、制限写像$\mathcal{S}'(\mathbb{R}) \hookrightarrow \mathcal{D}'(\mathbb{R})$は単射である<!--mn:mn-21-2-->。

::: margin mn-21-2 | 制限は一意に決まる | 制限写像$\mathcal{S}'(\mathbb{R}) \hookrightarrow \mathcal{D}'(\mathbb{R})$は単射である
切断関数を$\chi_R(x) = \chi(x/R)$と幅$R$に比例して引き伸ばすことで、導関数が$R^{-j}$の速さで小さくなります。このおかげでライプニッツ展開の交差項もすべて$O(1/R)$で消え、任意の$T \in \mathcal{S}'(\mathbb{R})$が$\mathcal{D}(\mathbb{R})$上の値だけで一意に決まることが直ちに従います。
:::

<a id="thm-21-2"></a>
> **定理 21.2（$\mathcal{S}'(\mathbb{R})$の基本演算・素数階段の緩増加性・ディラックの櫛の自己双対性）**
> 1. **多項式増大関数の埋め込みと$\mathcal{S}'(\mathbb{R})$の閉性**
>    $f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$がある非負整数$M \in \mathbb{Z}_{\ge 0}$と定数$C > 0$に対して多項式増大条件$\lvert f(x)\rvert \le C(1 + \lvert x\rvert)^M$（$\forall x \in \mathbb{R}$）を満たすならば、$T_f \in \mathcal{S}'(\mathbb{R})$であり、$\lvert\langle T_f, \varphi\rangle\rvert \le C'\,p_{M + 2, 0}(\varphi)$が成り立つ。また任意の$T \in \mathcal{S}'(\mathbb{R})$に対して$T' \in \mathcal{S}'(\mathbb{R})$、$yT \in \mathcal{S}'(\mathbb{R})$、$\widehat{T} \in \mathcal{S}'(\mathbb{R})$、$\mathcal{F}^{-1}T \in \mathcal{S}'(\mathbb{R})$が成り立ち、反転等式$\mathcal{F}^{-1}\widehat{T} = \widehat{\mathcal{F}^{-1}T} = T$および微分公式$\widehat{T'} = 2\pi i y\,\widehat{T}$、$\widehat{\delta_a} = T_{e^{-2\pi i a y}}$（特に$\widehat{\delta_0} = T_1,\ \widehat{T_1} = \delta_0$）が成り立つ。
> 2. **素数階段$T_\psi$と$T_\psi'$の緩増加性（加法座標と対数座標の違い）**
>    通常の座標$x \in \mathbb{R}$において、チェビシェフ関数$\psi$の正則超関数$T_\psi$およびその超関数微分$T_\psi' = \sum_{n = 2}^\infty \Lambda(n)\delta_n$はともに$\mathcal{S}'(\mathbb{R})$に属する。一方、対数座標$u = \log x$における$\psi(e^u) \asymp e^u$は$u \to +\infty$で指数増大するため$T_{\psi(e^u)}$は$\mathcal{S}'(\mathbb{R})$に属さず、対数側では$\mathcal{D}'(\mathbb{R})$や指数減衰重みを持つ試験関数が必要になる。
> 3. **ディラックの櫛と超関数ポアソン和公式**
>    $\Delta_{\mathbb{Z}} = \sum_{n \in \mathbb{Z}} \delta_n \in \mathcal{S}'(\mathbb{R})$であり、ディラックの櫛は超関数フーリエ変換のもとで自己双対
>
>    $$
>    \widehat{\Delta_{\mathbb{Z}}} = \Delta_{\mathbb{Z}}
>    $$
>
>    を満たす。

**証明.** **(1)** 非負整数$M \in \mathbb{Z}_{\ge 0}$に対し$\lvert f(x)\rvert \le C(1 + \lvert x\rvert)^M$とすると、任意の$\varphi \in \mathcal{S}(\mathbb{R})$に対して$(1 + \lvert x\rvert)^2 \ge 1 + x^2$より$\lvert f(x)\varphi(x)\rvert \le C\,p_{M + 2, 0}(\varphi)(1 + \lvert x\rvert)^{-2} \le C\,p_{M + 2, 0}(\varphi)(1 + x^2)^{-1}$となる。よって積分$\langle T_f, \varphi\rangle = \int_{-\infty}^\infty f(x)\varphi(x)\,dx$は絶対収束し、$\lvert\langle T_f, \varphi\rangle\rvert \le C\pi\,p_{M + 2, 0}(\varphi)$。$\varphi_j \xrightarrow{\mathcal{S}} \varphi$ならば$p_{M + 2, 0}(\varphi_j - \varphi) \to 0$ゆえ$\langle T_f, \varphi_j\rangle \to \langle T_f, \varphi\rangle$となり、$T_f \in \mathcal{S}'(\mathbb{R})$である。

次に$\mathcal{S}(\mathbb{R})$上の各作用素の連続性を確認する。微分$\varphi \mapsto \varphi'$は$\|\varphi'\|_{m, k} = \|\varphi\|_{m, k + 1}$より連続であり、乗算$\varphi \mapsto y\varphi(y)$も$(y\varphi)^{(k)}(y) = y\varphi^{(k)}(y) + k\varphi^{(k - 1)}(y)$（$k \ge 1$）より$\|y\varphi\|_{m, 0} = \|\varphi\|_{m + 1, 0}$、$\|y\varphi\|_{m, k} \le \|\varphi\|_{m + 1, k} + k\|\varphi\|_{m, k - 1}$（$k \ge 1$）ゆえ$\mathcal{S}(\mathbb{R})$上連続である。同様に<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (3)の半ノルム評価（$\|\widehat{\varphi}\|_{k, m} \le (2\pi)^{m - k}\pi(\|x^m\varphi\|_{0, k} + \|x^m\varphi\|_{2, k})$をライプニッツ則で有限個の$\|\varphi\|_{p, q}$で抑えたもの）と<!--ref:fourier#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-fourier-transform-and-inversion.md#thm-18-2)<!--/ref--> (3)の反転関係$\mathcal{F}^{-1}\varphi(x) = \widehat{\varphi}(-x)$により、$\varphi \mapsto \widehat{\varphi}$と$\varphi \mapsto \mathcal{F}^{-1}\varphi$も$\mathcal{S}(\mathbb{R})$の連続線形写像である。よって$T', yT, \widehat{T}, \mathcal{F}^{-1}T \in \mathcal{S}'(\mathbb{R})$が成り立つ。

反転等式は任意の$\varphi \in \mathcal{S}(\mathbb{R})$に対して

$$
\begin{aligned}
\langle \mathcal{F}^{-1}\widehat{T}, \varphi\rangle
&= \langle \widehat{T}, \mathcal{F}^{-1}\varphi\rangle \\
&= \langle T, \mathcal{F}\mathcal{F}^{-1}\varphi\rangle \\
&= \langle T, \varphi\rangle
\end{aligned}
$$

より$\mathcal{F}^{-1}\widehat{T} = T$、同様に$\langle \widehat{\mathcal{F}^{-1}T}, \varphi\rangle = \langle T, \mathcal{F}^{-1}\widehat{\varphi}\rangle = \langle T, \varphi\rangle$より$\widehat{\mathcal{F}^{-1}T} = T$である。微分公式は、$yT$の定義と<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (2)（$m = 1$：$(\widehat{\varphi})' = \mathcal{F}(-2\pi i y\,\varphi)$、すなわち$-(\widehat{\varphi})' = \mathcal{F}(2\pi i y\,\varphi)$）より

$$
\begin{aligned}
\langle \widehat{T'}, \varphi\rangle
&= \langle T', \widehat{\varphi}\rangle \\
&= -\langle T, (\widehat{\varphi})'\rangle \\
&= \langle T, \mathcal{F}(2\pi i y\,\varphi)\rangle \\
&= \langle \widehat{T}, 2\pi i y\,\varphi\rangle \\
&= \langle 2\pi i y\,\widehat{T}, \varphi\rangle
\end{aligned}
$$

となるため$\widehat{T'} = 2\pi i y\,\widehat{T}$が従う。また$\langle \widehat{\delta_a}, \varphi\rangle = \langle \delta_a, \widehat{\varphi}\rangle = \widehat{\varphi}(a) = \int_{-\infty}^\infty e^{-2\pi i a y}\varphi(y)\,dy = \langle T_{e^{-2\pi i a y}}, \varphi\rangle$より$\widehat{\delta_a} = T_{e^{-2\pi i a y}}$であり、$a = 0$で$\widehat{\delta_0} = T_1$、反転して$\widehat{T_1} = \widehat{\widehat{\delta_0}} = \delta_0$（$\mathcal{F}^2\varphi(0) = \varphi(0)$による）を得る。

**(2)** <!--ref:prime-map#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->（チェビシェフの不等式）により、すべての$x \in \mathbb{R}$で$0 \le \psi(x) \le (4\log 2 + 2)(1 + \lvert x\rvert)$（$M = 1$の多項式増大）が成り立つため、(1)から$T_\psi \in \mathcal{S}'(\mathbb{R})$、したがってその超関数微分$T_\psi' \in \mathcal{S}'(\mathbb{R})$が従う（実際$\lvert\sum_{n=2}^\infty \Lambda(n)\varphi(n)\rvert \le p_{3, 0}(\varphi)\sum_{n=2}^\infty \frac{\log n}{(1 + n)^3} < \infty$からも直接確かめられる）。

一方、対数座標における$T_{\psi(e^u)} \in \mathcal{D}'(\mathbb{R})$は$\mathcal{S}'(\mathbb{R})$の元へ延長できないことを証明しよう。<!--ref:mellin#lem-20-1|第{n}章 補題 {n}.1-->[第20章 補題 20.1](./ch20-mellin-transform-and-smoothing.md#lem-20-1)<!--/ref--> (2)の対称バンプ関数$\rho \in \mathcal{D}(\mathbb{R})$（$\rho \ge 0$、$\operatorname{supp}(\rho) = [-1, 1]$、$\int_{-1}^1 \rho(v)\,dv = 1$）を用いて、各整数$j \ge 2$に対し

$$
\varphi_j(u) := e^{-j}\rho(u - j) \in \mathcal{D}(\mathbb{R}) \subset \mathcal{S}(\mathbb{R})
$$

とおく。$\operatorname{supp}(\varphi_j) = [j - 1, j + 1]$上では$\lvert u\rvert \le j + 1$ゆえ、任意の$m, k \in \mathbb{Z}_{\ge 0}$に対し

$$
\begin{aligned}
\|\varphi_j\|_{m, k}
&\le (j + 1)^m e^{-j}\sup_{v \in [-1, 1]}\bigl\lvert\rho^{(k)}(v)\bigr\rvert \\
&\xrightarrow{j \to \infty} 0
\end{aligned}
$$

となり、列$(\varphi_j)_{j \ge 2}$は$\mathcal{S}(\mathbb{R})$において$0$に収束する。他方、$u \in [j - 1, j + 1]$（$j \ge 2$）では$e^u \ge e^{j - 1} \ge e > 2$ゆえ、<!--ref:prime-map#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->の下界$\psi(x) \ge \frac{\log 2}{4}x$により$\psi(e^u) \ge \frac{\log 2}{4}e^u \ge \frac{\log 2}{4}e^{j - 1}$が成り立つ。したがってすべての$j \ge 2$に対し

$$
\begin{aligned}
\langle T_{\psi(e^u)}, \varphi_j\rangle
&= \int_{j - 1}^{j + 1} \psi(e^u)\,e^{-j}\rho(u - j)\,du \\
&\ge \frac{\log 2}{4e}\int_{-1}^{1}\rho(v)\,dv \\
&= \frac{\log 2}{4e} > 0
\end{aligned}
$$

となる。もし$T_{\psi(e^u)}$が$\mathcal{S}'(\mathbb{R})$に属するならば$\varphi_j \xrightarrow{\mathcal{S}} 0$より$\langle T_{\psi(e^u)}, \varphi_j\rangle \to 0$でなければならず矛盾である。ゆえに対数座標では$T_{\psi(e^u)} \notin \mathcal{S}'(\mathbb{R})$であり、次節のようにコンパクト台試験関数$h \in \mathcal{D}(\mathbb{R})$や、指数増大を抑え込む強い減衰を持つ試験関数（たとえばガウス型試験関数）を用いる必要がある。

**(3)** 任意の$\varphi \in \mathcal{S}(\mathbb{R})$とすべての$n \in \mathbb{Z}$に対し$\lvert\varphi(n)\rvert \le p_{2, 0}(\varphi)(1 + \lvert n\rvert)^{-2} \le p_{2, 0}(\varphi)(1 + n^2)^{-1}$ゆえ$\lvert\langle \Delta_{\mathbb{Z}}, \varphi\rangle\rvert \le p_{2, 0}(\varphi)\sum_{n\in\mathbb{Z}}(1+n^2)^{-1} < \infty$であり、$\Delta_{\mathbb{Z}} \in \mathcal{S}'(\mathbb{R})$が成り立つ。ここで<!--ref:poisson-theta#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref--> (3)（$\mathcal{S}(\mathbb{R})$のポアソン和公式）をそのまま適用すれば、すべての$\varphi \in \mathcal{S}(\mathbb{R})$で

$$
\begin{aligned}
\langle \widehat{\Delta_{\mathbb{Z}}}, \varphi\rangle
&= \langle \Delta_{\mathbb{Z}}, \widehat{\varphi}\rangle \\
&= \sum_{n \in \mathbb{Z}} \widehat{\varphi}(n) \\
&= \sum_{n \in \mathbb{Z}} \varphi(n) \\
&= \langle \Delta_{\mathbb{Z}}, \varphi\rangle
\end{aligned}
$$

となり、ポアソン和公式が超関数の一言$\widehat{\Delta_{\mathbb{Z}}} = \Delta_{\mathbb{Z}}$に凝縮される。$\blacksquare$

---

<a id="sec-21-3"></a>
## §21.3 ヴェイユ型平滑化明示公式の完全証明

::: prereq
### 留数定理 | <!--ref:residues#thm-8-3|第{n}章 §{n}.3 定理 {n}.3-->[第8章 §8.3 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->
単一閉曲線内部の有理型関数の周回積分と留数和公式。
### 非自明零点の配置・部分分数展開・局所密度 | <!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:zeros#thm-16-2|§{n}.2 定理 {n}.2-->[§16.2 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref-->・<!--ref:zeros#thm-16-3|§{n}.3 定理 {n}.3-->[§16.3 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->
閉帯$0 \le \beta \le 1$と共役対称性、$\sum_\rho\lvert\rho\rvert^{-2} < \infty$と$\zeta'/\zeta$の部分分数展開、および単位高さ区間の零点個数上界$O(\log T)$。
### 関数等式と$\Gamma'/\Gamma$の評価 | <!--ref:functional-equation#thm-13-1|第{n}章 §{n}.1 定理 {n}.1-->[第13章 §13.1 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref-->・<!--ref:functional-equation#thm-13-2|§{n}.2 定理 {n}.2-->[§13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->・<!--ref:stirling-jensen#thm-14-1|第{n}章 §{n}.2 定理 {n}.1-->[第14章 §14.2 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref-->
非対称形関数等式、完備化関数の対称性$\xi(s) = \xi(1 - s)$、および$\Gamma'(s)/\Gamma(s) = \operatorname{Log}s + O_\delta(\lvert s\rvert^{-1})$。
### 平滑化素数和とメリン急減衰 | <!--ref:mellin#thm-20-3|第{n}章 §{n}.3 定理 {n}.3-->[第20章 §20.3 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref-->
コンパクト台滑らか窓の$\widetilde{w}(\sigma + it) \ll (1 + \lvert t\rvert)^{-N}$急減衰と平滑化ペロン表示。
:::

いよいよ、素数冪の和とゼータ零点のスペクトル和を結ぶ最初の決定版定理である**ヴェイユ型平滑化明示公式**を証明する。核心は<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->の絶対収束表示

$$
\sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
= \frac{1}{2\pi i}\int_{(c)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,x^s\,ds
$$

の積分路を$c > 1$から左へ押し出すことにある。このとき積分路を閉じた長方形の「上の水平辺・下の水平辺」や「左の垂直辺」で被積分関数$-\frac{\zeta'(s)}{\zeta(s)}$が零点の真上を通ったり暴れたりしないよう、あらかじめ**零点の隙間を縫って安全に通れる高さ$T_m$**と左半平面上の上界を確保しておこう。

<a id="lem-21-1"></a>
> **補題 21.1（零点を避ける水平高さ$T_m$の構成と矩形境界上の$\zeta'/\zeta$評価）**
> 1. **零点から離れた水平高さと臨界帯周辺の評価**
>    絶対定数$C_1, c_0 > 0$が存在し、すべての整数$m \ge 3$に対して区間$[m, m + 1]$の内部に高さ$T_m \in (m, m + 1)$が存在して次を満たす：
>    - すべての非自明零点$\rho = \beta + i\gamma$に対して$\lvert T_m - \gamma\rvert \ge \frac{c_0}{\log m}$。
>    - 水平線分$-1 \le \sigma \le 2$上のすべての点$s = \sigma \pm i T_m$で
>
>      $$
>      \left\lvert \frac{\zeta'(\sigma \pm i T_m)}{\zeta(\sigma \pm i T_m)}\right\rvert
>      \le C_1 (\log T_m)^2.
>      $$
>
> 2. **左半平面の安全な境界上の対数評価**
>    絶対定数$C_2 > 0$が存在し、任意の整数$K \in \mathbb{N}$に対する奇負整数直線$\operatorname{Re}(s) = -(2K + 1)$上全域、および任意の$m \ge 3$の水平線分$-(2K + 1) \le \sigma \le -1,\ t = \pm T_m$上で一様に
>
>    $$
>    \left\lvert \frac{\zeta'(s)}{\zeta(s)}\right\rvert
>    \le C_2 \log(\lvert s\rvert + 2)
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref--> (3)より、任意の$t \ge 2$に対して区間$[t, t + 1]$内の重複度込みの非自明零点個数は高々$A \log(t + 2)$個（$A > 0$は絶対定数）である。$\zeta(\bar{s}) = \overline{\zeta(s)}$より零点は実軸対称であるため、$t = \pm T_m$の両方を同時に避けるには$T_m \in (m, m + 1)$で$\gamma \in [m, m + 1]$を避ければ十分である（$\gamma < 0$の零点とは距離$\ge m$だけ離れている）。区間$[m, m + 1]$にある異なる零点虚部（高々$\lfloor A\log(m + 2)\rfloor$個）に両端点を加えると、$[m, m + 1]$は高々$M_m := \lfloor A\log(m + 2)\rfloor + 1$個の小区間に分割される。よって鳩の巣原理により少なくとも1つは長さ$\frac{1}{M_m}$以上の無零点区間が存在し、その中点を$T_m$とおけば、すべての非自明零点$\rho = \beta + i\gamma$に対して$\lvert T_m - \gamma\rvert \ge \frac{1}{2M_m} \ge \frac{c_0}{\log m}$（$m \ge 3$）となる。

次に$-1 \le \sigma \le 2$と$s = \sigma + iT_m$（共役対称性より$t = -T_m$も同値）に対して、基準点$s_0 := 2 + iT_m$をとり<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (3)第1式を$s$と$s_0$で引き算すると、定数$B$と$\frac{1}{\rho}$の項が打ち消し合い、

$$
\begin{aligned}
\frac{\zeta'(s)}{\zeta(s)} - \frac{\zeta'(s_0)}{\zeta(s_0)}
&= \left(\frac{1}{s_0 - 1} - \frac{1}{s - 1}\right) \\
&\quad + \frac{1}{2}\left(\frac{\Gamma'(\frac{s_0}{2} + 1)}{\Gamma(\frac{s_0}{2} + 1)} - \frac{\Gamma'(\frac{s}{2} + 1)}{\Gamma(\frac{s}{2} + 1)}\right) \\
&\quad + \sum_{\rho} \left(\frac{1}{s - \rho} - \frac{1}{s_0 - \rho}\right)
\end{aligned}
$$

を得る（和は絶対収束列を項別に引き算しているため無条件収束する）。各項を順に評価しよう：
- 基準点の値は<!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref-->より$\lvert\zeta'(2 + iT_m)/\zeta(2 + iT_m)\rvert \le \sum_{n=2}^\infty \Lambda(n)n^{-2} = O(1)$。また$\lvert s - 1\rvert \ge T_m \ge 3$ゆえ極項も$O(1)$。
- ガンマ対数微分項は$\operatorname{Re}(\frac{s}{2} + 1) \ge \frac{1}{2} > 0$ゆえ第1象限（$\lvert\arg z\rvert < \frac{\pi}{2}$）に収まり、<!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref--> (3)より$O(\log T_m)$。
- 零点和を$\lvert T_m - \gamma\rvert \le 1$と$\lvert T_m - \gamma\rvert > 1$に分ける。<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)よりすべての非自明零点は$0 \le \beta \le 1$を満たすから、$\lvert s_0 - \rho\rvert \ge 2 - \beta \ge 1$である。近傍$\lvert T_m - \gamma\rvert \le 1$（すなわち$[T_m - 1, T_m] \cup [T_m, T_m + 1]$、ただし$T_m - 1 > 2$）内の零点は多くとも$2A\log(T_m + 2)$個しかなく、各々で$\lvert s - \rho\rvert \ge \lvert T_m - \gamma\rvert \ge \frac{c_0}{\log m} \gg (\log T_m)^{-1}$かつ$\lvert s_0 - \rho\rvert \ge 1$ゆえ、その寄与の和は$O\bigl((\log T_m)^2\bigr)$である。一方、遠方$\lvert T_m - \gamma\rvert > 1$では$\lvert s - s_0\rvert = 2 - \sigma \le 3$より

$$
\begin{aligned}
\left\lvert\frac{1}{s - \rho} - \frac{1}{s_0 - \rho}\right\rvert
&= \frac{\lvert s - s_0\rvert}{\lvert s - \rho\rvert\,\lvert s_0 - \rho\rvert} \\
&\le \frac{3}{(T_m - \gamma)^2}.
\end{aligned}
$$

ここで任意の実数$u \in \mathbb{R}$に対する単位区間$[u, u + 1]$内の重複度込み零点個数を一括で抑えておこう：$u \ge 2$では<!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref--> (3)より高々$A\log(\lvert u\rvert + 2)$個、$u \le -3$では$-(u + 1) \ge 2$ゆえ共役対称性$\rho \leftrightarrow \bar{\rho}$（<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (3)）により$[-(u + 1), -u]$へ折り返して高々$A\log(\lvert u\rvert + 2)$個、また低い範囲$-3 < u < 2$では$[u, u + 1] \subset [-3, 3]$であり、有界閉領域$[0, 1] \times [-3, 3]$内の$\xi$の零点総数は有限個（$N_0 < \infty$）ゆえ高々$\frac{N_0}{\log 2}\log(\lvert u\rvert + 2)$個である。よって絶対定数$A' := \max\bigl(A, \frac{N_0}{\log 2}\bigr)$をとれば、すべての$u \in \mathbb{R}$に対して$[u, u + 1]$内の零点個数は高々$A'\log(\lvert u\rvert + 2)$個である。各$k \in \mathbb{N}$に対し$k \le \lvert T_m - \gamma\rvert < k + 1$は2つの単位区間$[T_m + k, T_m + k + 1]$と$[T_m - k - 1, T_m - k]$に覆われるから、その中の零点個数は高々$2A'\log(T_m + k + 3) \ll \log T_m + \log(k + 1)$であり、

$$
\begin{aligned}
\sum_{\lvert T_m - \gamma\rvert > 1} \frac{3}{(T_m - \gamma)^2}
&\ll \sum_{k = 1}^{\infty} \frac{\log T_m + \log(k + 1)}{k^2} \\
&\ll \log T_m.
\end{aligned}
$$

すべて合算すれば$\lvert\zeta'(s)/\zeta(s)\rvert \le C_1(\log T_m)^2$が得られる。

**(2)** <!--ref:functional-equation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref-->の関数等式$\zeta(s) = 2^s \pi^{s - 1}\sin(\frac{\pi s}{2})\Gamma(1 - s)\zeta(1 - s)$を正則・非零な共通領域上で対数微分（<!--ref:complex-powers#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-holomorphic-and-complex-powers.md#thm-5-1)<!--/ref-->または一様収束級数と恒等式）すると、

$$
\begin{aligned}
\frac{\zeta'(s)}{\zeta(s)}
&= \log(2\pi) + \frac{\pi}{2}\cot\!\left(\frac{\pi s}{2}\right) \\
&\quad - \frac{\Gamma'(1 - s)}{\Gamma(1 - s)} - \frac{\zeta'(1 - s)}{\zeta(1 - s)}
\end{aligned}
$$

が成り立つ。$\operatorname{Re}(s) \le -1$では$\operatorname{Re}(1 - s) \ge 2$であるから、第4項は$\lvert\zeta'(1 - s)/\zeta(1 - s)\rvert \le -\frac{\zeta'(2)}{\zeta(2)} = O(1)$、第3項も$\lvert\arg(1 - s)\rvert < \frac{\pi}{2}$ゆえ<!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref--> (3)より$O(\log(\lvert s\rvert + 2))$となる。

残る$\cot(\frac{\pi s}{2}) = i\frac{e^{i\pi s} + 1}{e^{i\pi s} - 1}$について：まず垂直線$s = -(2K + 1) + it$では$e^{i\pi s} = -e^{-\pi t}$ゆえ$\lvert\cot(\frac{\pi s}{2})\rvert = \lvert\tanh(\frac{\pi t}{2})\rvert \le 1$となる。また水平線$\operatorname{Im}(s) = \pm T_m$（$T_m \ge 3$）では$\lvert e^{i\pi s}\rvert = e^{\mp \pi T_m}$に対し$e^{\pi T_m} \ge e^{3\pi} > 10^4$ゆえ$\lvert\cot(\frac{\pi s}{2})\rvert \le \frac{e^{\pi T_m} + 1}{e^{\pi T_m} - 1} < 2$と一様に抑えられる。よって指定された両境界上で$\lvert\zeta'(s)/\zeta(s)\rvert \le C_2\log(\lvert s\rvert + 2)$が成立する。$\blacksquare$

いま得た安全地帯<!--ref:distributions-weil#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref-->と、<!--ref:mellin#thm-20-3|第{n}章 定理 {n}.3-->[第20章 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref-->の急減衰$\widetilde{w}(\sigma + it) \ll (1 + \lvert t\rvert)^{-N}$を組み合わせれば、ついに**ヴェイユ型平滑化明示公式**が2つの自然な形で同時に得られる。

<a id="thm-21-3"></a>
> **定理 21.3（ヴェイユ型平滑化明示公式）**
> 1. **乗法窓関数による平滑化明示公式**
>    任意の滑らかな窓関数$w \in C_c^\infty((0, \infty))$（台$\operatorname{supp}(w) \subset [a, b] \subset (0, \infty)$）と任意の実数$x > 0$に対して、非自明零点の和$\sum_\rho \widetilde{w}(\rho) x^\rho$は絶対収束し、まず無条件に
>
>    $$
>    \begin{aligned}
>    \sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
>    &= \widetilde{w}(1)\,x - \sum_{\rho} \widetilde{w}(\rho)\,x^\rho \\
>    &\quad + \frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,x^s\,ds
>    \end{aligned}
>    $$
>
>    が成り立つ。さらに十分条件$ax > 1$（すなわち台の下端が$x^{-1}$を超えるスケール）のもとでは、自明零点の和$\sum_{k=1}^\infty \widetilde{w}(-2k) x^{-2k}$も絶対収束して完全な展開式
>
>    $$
>    \begin{aligned}
>    \sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
>    &= \widetilde{w}(1)\,x - \sum_{\rho} \widetilde{w}(\rho)\,x^\rho \\
>    &\quad - \sum_{k = 1}^{\infty} \widetilde{w}(-2k)\,x^{-2k}
>    \end{aligned}
>    $$
>
>    が得られる（$\zeta(0) = -\frac{1}{2} \ne 0$かつ$\widetilde{w}(s)$は整関数であるため被積分関数は$s = 0$で正則であり、$s = 0$の留数は現れない。これは積分核に$\frac{1}{s}$の極を持つ<!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref-->の打ち切り明示公式やその極限である<!--ch:explicit-formula-->[第23章](./ch23-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式などで$-\frac{\zeta'(0)}{\zeta(0)} = -\log(2\pi)$が現れる場合と明確に区別される）。
> 2. **対称フーリエ形（ヴェイユの明示公式）**
>    任意の試験関数$h \in \mathcal{D}(\mathbb{R}) = C_c^\infty(\mathbb{R})$に対し、すべての$s \in \mathbb{C}$でその双対変換（対数メリン変換）を
>
>    $$
>    \Phi(s) := \int_{-\infty}^{\infty} h(u)\,e^{(s - 1/2)u}\,du
>    $$
>
>    と定める（すなわち$s = \frac{1}{2} + it$上では$\Phi(\frac{1}{2} + it) = \widehat{h}(-\frac{t}{2\pi})$となる）。このとき非自明零点の和$\sum_\rho \Phi(\rho)$は絶対収束し、右辺の積分も絶対収束して、
>
>    $$
>    \begin{aligned}
>    \sum_{n = 2}^{\infty} \frac{\Lambda(n)}{\sqrt{n}}\Bigl(h(\log n) + h(-\log n)\Bigr)
>    &= \Phi(1) + \Phi(0) - \sum_{\rho} \Phi(\rho) \\
>    &\quad + \frac{1}{2\pi}\int_{-\infty}^{\infty} \Phi\!\left(\frac{1}{2} - it\right)\left(\operatorname{Re}\frac{\Gamma'}{\Gamma}\!\left(\frac{1}{4} + \frac{it}{2}\right) - \log\pi\right)dt
>    \end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $c := \frac{3}{2}$と固定し、<!--ref:mellin#thm-20-3|第{n}章 定理 {n}.3-->[第20章 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref--> (3)より出発する：

$$
\sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
= \frac{1}{2\pi i}\int_{(3/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,x^s\,ds.
$$

$\operatorname{supp}(w) \subset [a, b] \subset (0, \infty)$とおき、まず非自明零点和の収束性を確かめる。<!--ref:mellin#thm-20-3|第{n}章 定理 {n}.3-->[第20章 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref--> (1)（$N = 3$）より閉帯領域$-\frac{1}{2} \le \operatorname{Re}(s) \le \frac{3}{2}$内で$\lvert\widetilde{w}(\sigma + it)\rvert \le C_{w, 3}(1 + \lvert t\rvert)^{-3}$であり、<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)よりすべての非自明零点$\rho = \beta + i\gamma$は$0 \le \beta \le 1$を満たすため、$\sum_\rho \lvert\widetilde{w}(\rho)x^\rho\rvert \le \max(1, x) \sum_\rho \lvert\widetilde{w}(\rho)\rvert \ll_w \max(1, x) \sum_\rho (1 + \lvert\gamma\rvert)^{-3} < \infty$（<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (1)による）。

他方、$s = -2k$での値には変数変換$v = xu$（$u = v/x,\ du = dv/x$）を施した表示$\widetilde{w}(s)x^s = \int_{ax}^{bx} w(v/x) v^{s-1}\,dv$が有効となる<!--mn:mn-21-3-->。もし$ax > 1$ならば、区間$[ax, bx]$上で$v \ge ax > 1$ゆえ$\lvert\widetilde{w}(-2k) x^{-2k}\rvert \le (ax)^{-2k}\int_a^b \frac{\lvert w(u)\rvert}{u}\,du$と幾何級数的に減衰し、$\sum_{k=1}^\infty \lvert\widetilde{w}(-2k) x^{-2k}\rvert < \infty$が保証される（なお$ax > 1$はあくまで十分条件である。実際、後述の2回の部分積分の評価は$ax = 1$でもそのまま成り立ち、$\lvert\widetilde{w}(-2k) x^{-2k}\rvert \ll_w k^{-2}$となって自明零点級数は絶対収束する。また$ax < 1$でも$w$の実際の台次第では収束し得るため、$ax \le 1$だからといって発散するとは限らない。ただし一般の$x > 0$に対して簡明かつ無条件に成立させるには、左端を$\operatorname{Re}(s) = -\frac{1}{2}$に留めるのが自然である）。

::: margin mn-21-3 | 台の下端と自明零点和の収束域 | 変数変換$v = xu$（$u = v/x,\ du = dv/x$）を施した表示
$\widetilde{w}(-2k)x^{-2k} = \int_{ax}^{bx} w(v/x)v^{-2k - 1}\,dv$であるため、台$[ax, bx]$が$1$より真に右（$ax > 1$）にあれば$v^{-2k}$は$(ax)^{-2k}$として幾何級数的に$0$へ潰れます。なお$ax = 1$でも部分積分2回で$O(k^{-2})$となり自明零点級数は収束し、$ax < 1$でも$w$の実際の台の取り方に依存するため一概に発散とは言えません。一方、積分路を$\operatorname{Re}(s) = -\frac{1}{2}$で折り返す(2)の形は、台の条件を一切置かずあらゆる$h \in \mathcal{D}(\mathbb{R})$に対して無条件に成り立ちます。
:::

まず固定した$m \ge 3$に対して、右辺$\frac{3}{2}$と左辺$-\frac{1}{2}$、上下$\pm iT_m$（<!--ref:distributions-weil#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref--> (1)の高さ$T_m$）からなる長方形の正の向きの境界$\Gamma_m$を考える。被積分関数$F(s) := \bigl(-\frac{\zeta'(s)}{\zeta(s)}\bigr)\widetilde{w}(s)x^s$は$\Gamma_m$上に特異点を持たず、内部の孤立特異点（極の候補）は次の点に限られる（$\widetilde{w}(s)$がそこで$0$となる場合は単純極が相殺されて除去可能特異点となるが、以下の留数表示もそのまま$0$を与える）：
- $s = 1$：$\zeta'(s)/\zeta(s)$の主要部が$-\frac{1}{s - 1}$ゆえ$-\frac{\zeta'(s)}{\zeta(s)} = \frac{1}{s - 1} + O(1)$、よって留数は$+\widetilde{w}(1)x$。
- 非自明零点$\rho = \beta + i\gamma$（$\lvert\gamma\rvert < T_m$）：重複度$m_\rho$に対し$-\frac{\zeta'(s)}{\zeta(s)} = -\frac{m_\rho}{s - \rho} + O(1)$ゆえ、重複度込みで書いた留数和は$-\sum_{\lvert\gamma\rvert < T_m} \widetilde{w}(\rho) x^\rho$。

よって留数定理（<!--ref:residues#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->）より

$$
\frac{1}{2\pi i}\int_{\Gamma_m} F(s)\,ds
= \widetilde{w}(1)x - \sum_{\lvert\gamma\rvert < T_m} \widetilde{w}(\rho) x^\rho.
$$

上下の水平辺$I_m^\pm := \frac{1}{2\pi i}\int_{-1/2 \pm iT_m}^{3/2 \pm iT_m} F(s)\,ds$を評価する。<!--ref:distributions-weil#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref--> (1)と<!--ref:mellin#thm-20-3|第{n}章 定理 {n}.3-->[第20章 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref--> (1)（$N = 2$）より、水平辺長$2$上で$\lvert F(\sigma \pm iT_m)\rvert \ll_w \max(x^{-1/2}, x^{3/2}) (\log T_m)^2 (1 + T_m)^{-2} \xrightarrow{m \to \infty} 0$。また右垂直辺$\sigma = \frac{3}{2}$上では$\lvert\zeta'(\frac{3}{2}+it)/\zeta(\frac{3}{2}+it)\rvert = O(1)$、左垂直辺$s = -\frac{1}{2} + it$（$t \in \mathbb{R}$）上でも<!--ref:distributions-weil#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref--> (2)の証明で導いた関数等式の対数微分を用いると、$\operatorname{Re}(1 - s) = \frac{3}{2}$より$\lvert\zeta'(1 - s)/\zeta(1 - s)\rvert \le -\frac{\zeta'(3/2)}{\zeta(3/2)} = O(1)$、<!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref--> (3)より$\lvert\Gamma'(1 - s)/\Gamma(1 - s)\rvert \ll \log(\lvert t\rvert + 2)$、さらに$e^{i\pi s} = e^{-i\pi/2}e^{-\pi t} = -i e^{-\pi t}$より$\bigl\lvert\cot\bigl(\frac{\pi s}{2}\bigr)\bigr\rvert = \bigl\lvert\frac{1 - ie^{-\pi t}}{-1 - ie^{-\pi t}}\bigr\rvert = 1$と一様有界であるため、すべての$t \in \mathbb{R}$で$\bigl\lvert\zeta'(-\frac{1}{2} + it)/\zeta(-\frac{1}{2} + it)\bigr\rvert \ll \log(\lvert t\rvert + 2)$が成り立つ。これと$\lvert\widetilde{w}(\sigma + it)\rvert \ll_w (1 + \lvert t\rvert)^{-3}$により両垂直辺上の$F$は絶対可積分であり、$m \to \infty$でそれぞれの全無限垂線積分へ収束する。したがってすべての$x > 0$で

$$
\begin{aligned}
\sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
&= \widetilde{w}(1)x - \sum_{\rho} \widetilde{w}(\rho)x^\rho \\
&\quad + \frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)x^s\,ds
\end{aligned}
$$

が成立する。

さらに$ax > 1$のときは、左辺を$\sigma = -(2K + 1)$（$K \in \mathbb{N}$）まで押し出すことができる：帯領域$-(2K + 1) \le \operatorname{Re}(s) \le -\frac{1}{2}$では、任意の$v \in [ax, bx]$で$v \ge ax > 1$かつ$\lvert s\rvert^2 = \sigma^2 + t^2 \ge \frac{1}{4}(1 + t^2)$であるから、<!--ref:mellin#thm-20-3|第{n}章 定理 {n}.3-->[第20章 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref--> (1)の2回の部分積分と$v = xu$の置換により

$$
\begin{aligned}
\bigl\lvert \widetilde{w}(\sigma + it) x^{\sigma + it}\bigr\rvert
&= \left\lvert \frac{1}{s^2}\int_{ax}^{bx} (\theta_u^2 w)\!\left(\frac{v}{x}\right) v^{\sigma + it - 1}\,dv \right\rvert \\
&\le \frac{C_w\,(ax)^{\sigma}}{1 + t^2}
\end{aligned}
$$

が得られる（ただし$C_w := 4\int_a^b \lvert(\theta_u^2 w)(u)\rvert u^{-1}\,du$）。いま$K \in \mathbb{N}$を固定し、右辺$-\frac{1}{2}$、左辺$-(2K + 1)$、上下$\pm iT_m$からなる長方形の正向き境界に留数定理を適用する。水平辺$[-(2K + 1), -\frac{1}{2}] \pm iT_m$は$[-(2K + 1), -1] \pm iT_m$と$[-1, -\frac{1}{2}] \pm iT_m$に分けて評価する：前者では<!--ref:distributions-weil#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref--> (2)より$\lvert\zeta'(s)/\zeta(s)\rvert \le C_2\log(2K + T_m + 3)$、後者では<!--ref:distributions-weil#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref--> (1)より$\lvert\zeta'(s)/\zeta(s)\rvert \le C_1(\log T_m)^2$が成り立ち、さらに$(ax)^\sigma \le (ax)^{-1/2}$と$(1 + T_m^2)^{-1}$ゆえ、固定した$K$に対し水平辺積分はいずれも$m \to \infty$で$0$に消える。一方、$\zeta(0) = -\frac{1}{2} \ne 0$かつ$\widetilde{w}(s)$は整関数ゆえ$F(s)$は$s = 0$で正則であり、長方形内部$-(2K + 1) < \operatorname{Re}(s) < -\frac{1}{2}$に新たに拾われる極の候補は自明零点$s = -2k$（$1 \le k \le K$、留数$-\widetilde{w}(-2k)x^{-2k}$、ただし$\widetilde{w}(-2k) = 0$なら相殺されて$0$）のみである。したがってまず$K$を固定して$m \to \infty$をとると、

$$
\begin{aligned}
\frac{1}{2\pi i}\int_{(-1/2)} F(s)\,ds
&= -\sum_{k = 1}^{K} \widetilde{w}(-2k)\,x^{-2k} \\
&\quad + \frac{1}{2\pi i}\int_{(-(2K + 1))} F(s)\,ds
\end{aligned}
$$

を得る。最後に$K \to \infty$をとる。垂直線$s = -(2K + 1) + it$上では$\lvert s\rvert + 2 \le (2K + 3)(1 + \lvert t\rvert)$より$\log(\lvert s\rvert + 2) \le \log(2K + 3) + \log(1 + \lvert t\rvert)$ゆえ、<!--ref:distributions-weil#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref--> (2)より左垂直辺の積分は

$$
\begin{aligned}
\left\lvert\frac{1}{2\pi i}\int_{(-(2K + 1))} F(s)\,ds\right\rvert
&\le \frac{C_2 C_w}{2\pi}(ax)^{-(2K + 1)} \int_{-\infty}^{\infty} \frac{\log(2K + 3) + \log(1 + \lvert t\rvert)}{1 + t^2}\,dt \\
&\ll_w (ax)^{-(2K + 1)} \log(2K + 3) \xrightarrow{K \to \infty} 0
\end{aligned}
$$

となるため、$ax > 1$のもとで(1)の完全な展開式が証明される。

**(2)** 試験関数$h \in \mathcal{D}(\mathbb{R})$に対し$w_+(y) := y^{-1/2}h(\log y)$および$w_-(y) := y^{-1/2}h(-\log y)$（$y > 0$）とおくと、$w_\pm \in C_c^\infty((0, \infty))$であり、変数変換$y = e^u$（または$y = e^{-u}$）より

$$
\begin{aligned}
\widetilde{w_+}(s) &= \int_{-\infty}^{\infty} h(u)\,e^{(s - 1/2)u}\,du = \Phi(s), \\
\widetilde{w_-}(s) &= \int_{-\infty}^{\infty} h(u)\,e^{(1/2 - s)u}\,du = \Phi(1 - s)
\end{aligned}
$$

となる。$x = 1$で(1)の途中まで（$\operatorname{Re}(s) = -\frac{1}{2}$へ移す等式）を$w_+$へ適用すると、

$$
\begin{aligned}
\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{\sqrt{n}}\,h(\log n)
&= \Phi(1) - \sum_{\rho} \Phi(\rho) \\
&\quad + \frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\Phi(s)\,ds.
\end{aligned}
$$

また$w_-$には出発点（<!--ref:mellin#thm-20-3|第{n}章 定理 {n}.3-->[第20章 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref--> (3)）そのものを$c = \frac{3}{2},\ x = 1$で適用すると、

$$
\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{\sqrt{n}}\,h(-\log n)
= \frac{1}{2\pi i}\int_{(3/2)} \left(-\frac{\zeta'(w)}{\zeta(w)}\right)\Phi(1 - w)\,dw.
$$

ここで第1式の$\int_{(-1/2)}$において$s = 1 - w$（すなわち$w = 1 - s$）と変数変換する。$s = -\frac{1}{2} + it$のとき$w = \frac{3}{2} - it$であり、虚部$u = -t$で下から上（$u \colon -\infty \to +\infty$）へ積分し直すと向きが反転して元の向きと一致し、

$$
\begin{aligned}
&\frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\Phi(s)\,ds \\
&\quad = \frac{1}{2\pi i}\int_{(3/2)} \left(-\frac{\zeta'(1 - w)}{\zeta(1 - w)}\right)\Phi(1 - w)\,dw
\end{aligned}
$$

となる！ すると2つの$\int_{(3/2)}$の被積分関数はどちらも$\Phi(1 - w)$を共通因子に持つため、素直に足し合わせることができる：

$$
\left(-\frac{\zeta'(1 - w)}{\zeta(1 - w)}\right) + \left(-\frac{\zeta'(w)}{\zeta(w)}\right).
$$

これを計算するために<!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->の対称形関数等式$\xi(w) = \xi(1 - w)$（ただし$\xi(w) = \frac{1}{2}w(w - 1)\pi^{-w/2}\Gamma(\frac{w}{2})\zeta(w)$）を対数微分して足し合わせよう。$\xi'(w)/\xi(w) + \xi'(1 - w)/\xi(1 - w) = 0$であり、かつ$\frac{1}{w} + \frac{1}{w - 1} + \frac{1}{1 - w} + \frac{1}{-w} = 0$とちょうど打ち消し合うため、すべての正則点$w$で

$$
\begin{aligned}
-\frac{\zeta'(1 - w)}{\zeta(1 - w)} - \frac{\zeta'(w)}{\zeta(w)}
&= \frac{1}{2}\frac{\Gamma'\!\left(\frac{w}{2}\right)}{\Gamma\!\left(\frac{w}{2}\right)} \\
&\quad + \frac{1}{2}\frac{\Gamma'\!\left(\frac{1 - w}{2}\right)}{\Gamma\!\left(\frac{1 - w}{2}\right)} - \log\pi
\end{aligned}
$$

という驚くほど簡潔な恒等式が成り立つ！

最後に、この$\operatorname{Re}(w) = \frac{3}{2}$上の線積分を臨界線$\operatorname{Re}(w) = \frac{1}{2}$へ左へ移す。帯領域$\frac{1}{2} \le \operatorname{Re}(w) \le \frac{3}{2}$内にある極の候補は$\Gamma(\frac{1 - w}{2})$の$\frac{1 - w}{2} = 0 \iff w = 1$のみである！$w \to 1$で$\frac{1}{2}\frac{\Gamma'(\frac{1 - w}{2})}{\Gamma(\frac{1 - w}{2})} = \frac{1}{w - 1} + O(1)$ゆえ、この点における留数は$+\Phi(1 - 1) = +\Phi(0)$である（$\Phi(0) = 0$なら相殺されて$0$）。さらに上下の水平辺$[\frac{1}{2}, \frac{3}{2}] \pm iT$上では<!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref--> (3)より$\frac{\Gamma'}{\Gamma} \ll \log T$かつ$\Phi(1 - w) \ll_h (1 + T)^{-2}$ゆえ$T \to \infty$で$0$に消える。

したがって$\operatorname{Re}(w) = \frac{1}{2}$上で$w = \frac{1}{2} + it$（$dw = i\,dt$）とおけば、$\Gamma(\bar{z}) = \overline{\Gamma(z)}$より$\frac{\Gamma'}{\Gamma}(\frac{1}{4} - \frac{it}{2}) = \overline{\frac{\Gamma'}{\Gamma}(\frac{1}{4} + \frac{it}{2})}$であるから、

$$
\begin{aligned}
&\frac{1}{2}\frac{\Gamma'\!\left(\frac{1}{4} + \frac{it}{2}\right)}{\Gamma\!\left(\frac{1}{4} + \frac{it}{2}\right)}
+ \frac{1}{2}\frac{\Gamma'\!\left(\frac{1}{4} - \frac{it}{2}\right)}{\Gamma\!\left(\frac{1}{4} - \frac{it}{2}\right)} - \log\pi \\
&\quad = \operatorname{Re}\frac{\Gamma'}{\Gamma}\!\left(\frac{1}{4} + \frac{it}{2}\right) - \log\pi
\end{aligned}
$$

となり、求めるヴェイユの明示公式（$\Phi(1)$、$\Phi(0)$、$-\sum_\rho \Phi(\rho)$、およびガンマ積分項）が一点の曇りもなく導かれた！なお、このガンマ積分項の被積分関数は有界区間（頭部）では連続ゆえ有界であり、尾部（$\lvert t\rvert \to \infty$）でも$\Phi\!\left(\frac{1}{2} - it\right) \ll_h (1 + \lvert t\rvert)^{-2}$と$\frac{\Gamma'}{\Gamma}\!\left(\frac{1}{4} + \frac{it}{2}\right) \ll \log(\lvert t\rvert + 2)$（<!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref--> (3)）により積分可能であるため、右辺の積分も絶対収束する。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線：ヴェイユの正値性判定法）
<!--ref:distributions-weil#thm-21-3|定理 {n}.3-->[定理 21.3](#thm-21-3)<!--/ref--> (2)はなぜ**一般化リーマン予想（GRH）と現代数論**で特別な地位を占めるのでしょうか？ 関数$g \in \mathcal{D}(\mathbb{R})$に対して畳み込み$h(u) := (g \star \widetilde{g})(u) = \int_{-\infty}^\infty g(v)\overline{g(v - u)}\,dv$を入れると（<!--ex:distributions-weil#exr-21-4|問題 21.4-->[問題 21.4](../exercises/ex21.md#exr-21-4)<!--/ex-->）、臨界線$s = \frac{1}{2} + it$上では$\Phi(\frac{1}{2} + it) = \lvert\widehat{g}(-\frac{t}{2\pi})\rvert^2 \ge 0$と**非負**になります！ 本章では<!--ex:distributions-weil#exr-21-4|問題 21.4-->[問題 21.4](../exercises/ex21.md#exr-21-4)<!--/ex-->で順方向（「リーマン予想$\implies$すべての$g \in \mathcal{D}(\mathbb{R})$から作る$h = g \star \widetilde{g}$に対して零点和$\sum_\rho \Phi(\rho)$が非負」）のみを証明し、逆向きはここでは証明しませんが、逆向きも含めた同値性（ヴェイユの正値性判定法）については、ヴェイユの1952年論文（[`[Wei1952]`](../references/bibliography.md#bib-wei1952)）の結果をこの節の正規化に翻訳した紹介にとどめます。後の第V部（<!--ch:smoothed-reduction-->[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->・<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->）では本章までの平滑化とメリン解析の視点を前提に別の実重みによる片側帰着を整え、さらに第VI部・第VII部では有限次元保型形式と連鎖テータリフトによるアプローチへと進んでいきます。
:::

<a id="fig-21-01"></a>
::: figure fig-21-01 対話型図解 21.1：ヴェイユ型平滑化明示公式の両辺数値一致とスペクトル収束
1. ガウス窓$h(u) = e^{-a(u - u_0)^2}$（幅パラメータ$w$に統一して$a = 1/w^2$、左辺の無限素数冪和を$n \le \lfloor e^{\lvert u_0\rvert + 6w}\rfloor$で有限打切り）またはコンパクト台$C_c^\infty$バンプ窓$h(u) = \beta((u - u_0)/w)$（左辺が有限素数冪和）の中心位置$u_0 = \log x$と窓幅$w$を動かし、右辺で上半平面の最初の$K$個の非自明零点$\frac{1}{2} + i\gamma_k$と各々の共役$\frac{1}{2} - i\gamma_k$からなる$K$対（$0 \le K \le 100$、計$2K$個）の和をとったとき、両辺の値がどのように近づくかを確認しよう。
2. 零点対の個数$K$（プリセット$0, 5, 20, 50, 100$を含む）や窓幅$w$を変え、さらに各項の内訳棒グラフ比較や生の階段$\psi_0(x) - x$の打切り誤差との対比表示（$u_0 > 0$）を切り替えて観察しよう。有限個の零点対では打切り誤差と浮動小数点丸め誤差が残るため両辺が厳密に一致するわけではなく、誤差は個々の$K$で単調に減るとも限らない。また窓幅$w$を小さくすると周波数側の減衰が遅くなるため常に少ない$K$で高速に収束するとは言えないが、適切な幅の滑らかな窓では高周波成分が急減衰し、<!--ch:perron-distributions-->[第22章](./ch22-perron-formula-and-horizontal-contours.md)<!--/ch-->の生の階段$\psi_0(x)$のギブズ振動と対照的な収束挙動を観察できる（数値計算は直感的確認であり、証明の代わりにはならない）。
:::

---

<a id="sec-21-4"></a>
## §21.4 演習問題

超関数の微分・緩増加空間でのフーリエ変換・そしてヴェイユ型明示公式の美しい対称性を自分の手で確かめよう。各問のヒントと解答は、以下の各問リンク先の折りたたみ欄を参照せよ。

1. **問題 21.1（計算・証明｜★★☆）**
   区分的滑らかな関数$E(x) := \frac{1}{2}e^{-\lvert x\rvert}$の超関数微分を2階まで計算し、$T_E'' - T_E = -\delta_0$（すなわち$\bigl(1 - \frac{d^2}{dx^2}\bigr)T_E = \delta_0$であり、作用素$1 - \frac{d^2}{dx^2}$の基本解となること）が$\mathcal{D}'(\mathbb{R})$で成り立つこと、およびその符号関係から$u(x) := -\int_{-\infty}^\infty E(x - y)g(y)\,dy$が$u'' - u = g$を満たすことを示せ（<!--ex:distributions-weil#exr-21-1|問題 21.1-->[問題 21.1](../exercises/ex21.md#exr-21-1)<!--/ex-->）。
2. **問題 21.2（計算｜★★☆）**
   $\mathcal{S}'(\mathbb{R})$における超関数フーリエ変換を用いて、多項式$x^k$のフーリエ像$\widehat{T_{x^k}} = (-2\pi i)^{-k}\delta_0^{(k)}$、およびヘビサイド階段$T_H \in \mathcal{S}'(\mathbb{R})$に対する関係式$2\pi i y\,\widehat{T_H} = T_1$を導け（<!--ex:distributions-weil#exr-21-2|問題 21.2-->[問題 21.2](../exercises/ex21.md#exr-21-2)<!--/ex-->）。
3. **問題 21.3（証明・応用｜★★☆）**
   $a > 0$と中心シフト$u_0 \in \mathbb{R}$を固定したシフト付きガウス試験関数$h(u) := e^{-a(u - u_0)^2}$について、双対変換$\Phi(s)$が整関数であり平方完成で陽に表されること、さらに任意の帯領域で垂直方向にガウス急減衰することを用いて、$C_c^\infty(\mathbb{R})$でないこの$h$に対してもヴェイユ型明示公式（<!--ref:distributions-weil#thm-21-3|定理 {n}.3-->[定理 21.3](#thm-21-3)<!--/ref--> (2)）が成り立つことを証明せよ（<!--ex:distributions-weil#exr-21-3|問題 21.3-->[問題 21.3](../exercises/ex21.md#exr-21-3)<!--/ex-->）。
4. **問題 21.4（証明｜★★★）**
   $g \in \mathcal{D}(\mathbb{R})$に対し畳み込み$h(u) := \int_{-\infty}^\infty g(v)\overline{g(v - u)}\,dv$を作るとき、$\Phi(\frac{1}{2} + it) = \lvert\widehat{g}(-\frac{t}{2\pi})\rvert^2 \ge 0$となること、さらにリーマン予想が成り立つと仮定すると零点上の和$\sum_\rho \Phi(\rho) \ge 0$が必ず非負になることを確かめよ（<!--ex:distributions-weil#exr-21-4|問題 21.4-->[問題 21.4](../exercises/ex21.md#exr-21-4)<!--/ex-->）。

---

<a id="col-21-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ローラン・シュワルツの超関数とアンドレ・ヴェイユの1952年論文
#### 1. 「ディラックのデルタ関数」に厳密な市民権を与えた超関数論

物理学者**ポール・ディラック**（Paul Dirac）は1920年代の量子力学の計算で「原点で無限大、それ以外で$0$、全積分で$1$」のように振る舞う$\delta(x)$を形式的に用いていたが、それは通常の点ごとの関数としては厳密に定義できない対象であった。階段関数の微分やデルタ分布を厳密に扱うための汎関数的な枠組みは、1930年代の**セルゲイ・ソボレフ**（Sergei Sobolev）らの先行研究によって切り拓かれ、フランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）によって**試験関数との双対（連続線形汎関数）**を基礎とする体系的な超関数論へとまとめ上げられた。

シュワルツは1945年以降に超関数論に関する発表を重ね、1950年にはこの分野の業績によりフィールズ賞を受賞した。また1950–1951年には、その理論を集成した大著『超関数の理論』（*Théorie des distributions*、[`[Sch50]`](../references/bibliography.md#bib-sch50)）を刊行した。

#### 2. ヴェイユの1952年論文と数論の「統一場理論」

シュワルツの理論が数学界に広まった直後の1952年、**アンドレ・ヴェイユ**（André Weil）は論文 *Sur les « formules explicites » de la théorie des nombres premiers*（[`[Wei1952]`](../references/bibliography.md#bib-wei1952)）を発表した。原著は、個別のディリクレ指標やデデキント・ゼータ関数を超えてより一般の$L$関数を扱い、明示公式を超関数と試験関数の視点から統一的に捉え直したものである。本章で扱った形は、その枠組みを有理数体上のリーマン・ゼータ関数$\zeta(s)$に特殊化した現代的な定式化であり、具体的な変数設定や証明手順自体は本章の記述による整理である。

このような視点に立つと、素数冪の和（有限素点$p$）とガンマ因子$\Gamma'/\Gamma$の積分（無限素点$\infty$）が対等な足し算の相棒として並び、さらに本章の記号で畳み込み試験関数$h = g \star \widetilde{g}$に対する超関数汎関数の正値性がリーマン予想と同値になるという見通しが得られる（本章では<!--ex:distributions-weil#exr-21-4|問題 21.4-->[問題 21.4](../exercises/ex21.md#exr-21-4)<!--/ex-->で順方向のみを示し、逆向きも含めた同値性はヴェイユの1952年論文[`[Wei1952]`](../references/bibliography.md#bib-wei1952)の結果を本章の正規化に翻訳した紹介にとどめる；現代的解説として[`[IK04]`](../references/bibliography.md#bib-ik04), [`[MV06]`](../references/bibliography.md#bib-mv06)も参照）。本書ではここで培った平滑化とスペクトル双対の見方を前提として、第V部（<!--ch:smoothed-reduction-->[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->・<!--ch:dirichlet-grh-->[第41章](../outline.md#ch-dirichlet-grh)<!--/ch-->）の片側帰着を経て、第VI部・第VII部で有限次元保型形式と連鎖テータリフトによる現代的なアプローチへと展望を広げていく。
:::
