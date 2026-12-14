# 第<!--chnum:distributions-weil-->21<!--/chnum-->章 階段の微分と数のスペクトル——シュワルツ超関数とヴェイユ型平滑化明示公式

<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->では、対数変数 $x = e^u$ 上のメリン変換と軟化子によって、ギザギザした素数の階段 $\psi(x)$ を無限回微分可能な坂道へと滑らかに撫で、平滑化素数和の絶対収束ペロン表示を手に入れた。

しかし素朴に眺めると、チェビシェフ関数 $\psi(x) = \sum_{n \le x} \Lambda(n)$ そのものを直接微分したらどうなるだろうか。素数冪でない場所では平らな定数ゆえ導関数は $0$ であり、素数冪 $n = p^k$ の場所だけで階段が高さ $\Lambda(n) = \log p$ だけ垂直に跳び上がる。したがって通常の微積分では「$x = p^k$ で微分不可能」とお手上げになってしまう。

ところが1940年代後半、フランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）がこの難問を一掃する驚くべき枠組み——**超関数**（distribution）の理論——を築き上げた。関数を「点ごとの値 $f(x)$」として捉えるのではなく、滑らかな試験関数 $\varphi$ との積分 $\int f(x)\varphi(x)\,dx$（いわば測定器 $\varphi$ を当てたときの応答）として捉え直すと、部分積分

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
\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{\sqrt{n}}\bigl(h(\log n) + h(-\log n)\bigr)
= \Phi(1) + \Phi(0) - \sum_{\rho} \Phi(\rho) + (\text{ガンマ項})
$$

が一点の収束上の曇りもなく完全証明される。それは「素数の和」と「ゼータ零点のスペクトル和」を完全な双対性で結ぶ、現代解析的整数論で最も透き通った架け橋であり、後の<!--ch:smoothed-reduction-->[第31章](../outline.md#ch-smoothed-reduction)<!--/ch-->や第V部（<!--ch:main-inequality-->[第44章](../outline.md#ch-main-inequality)<!--/ch-->）の直接の武器となる。

---

<a id="sec-21-1"></a>
## §21.1 シュワルツ超関数 $\mathcal{D}'(\mathbb{R})$ とディラックのデルタ

::: prereq
### 区分的連続関数と広義リーマン積分 | <!--ref:improper-schwartz#def-17-1|第{n}章 §{n}.1 定義 {n}.1-->[第17章 §17.1 定義 17.1](./ch17-improper-integrals-and-schwartz-space.md#def-17-1)<!--/ref-->
有界閉区間上の区分的連続関数族 $\mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$ とその積分。
### 対称バンプ関数と軟化子 | <!--ref:mellin#lem-20-1|第{n}章 §{n}.2 補題 {n}.1-->[第20章 §20.2 補題 20.1](./ch20-mellin-transform-and-smoothing.md#lem-20-1)<!--/ref-->
コンパクト台 $C^\infty$ 級関数 $\rho_\varepsilon$ の存在と正規化性質。
:::

超関数を定義する鍵は、「関数そのものではなく、滑らかな関数 $\varphi$ を掛けた積分値を観測する」という発想の転換にある。本書では学部の前提知識のみで完走できるよう、埋め込む通常の関数を局所区分的連続関数 $\mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$ にとって定義する<!--mn:mn-21-1-->。

::: margin mn-21-1 | 標準的定義との対応 | 局所区分的連続関数 $\mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$ にとって定義する
大学院・専門書ではより一般に局所ルベーグ可積分関数 $L^1_{\mathrm{loc}}(\mathbb{R})$ の元が正則超関数として $\mathcal{D}'(\mathbb{R})$ へ埋め込まれます。本書の扱いとの完全な橋渡しは <!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch-->（§A.2）にまとめています。
:::

<a id="def-21-1"></a>
> **定義 21.1（試験関数空間 $\mathcal{D}(\mathbb{R})$、シュワルツ超関数 $\mathcal{D}'(\mathbb{R})$、正則超関数と微分）**
> 1. **試験関数空間 $\mathcal{D}(\mathbb{R})$**
>    $\mathcal{D}(\mathbb{R}) := C_c^\infty(\mathbb{R})$（台 $\operatorname{supp}(\varphi) = \overline{\{x \in \mathbb{R} : \varphi(x) \ne 0\}}$ が有界閉集合である $C^\infty$ 級関数全体の複素ベクトル空間）とおく。$\mathcal{D}(\mathbb{R})$ 内の関数列 $(\varphi_j)_{j \ge 1}$ が $\varphi \in \mathcal{D}(\mathbb{R})$ に**$\mathcal{D}(\mathbb{R})$ で収束する**（$\varphi_j \xrightarrow{\mathcal{D}} \varphi$）とは、次の2条件が同時に成り立つことをいう：
>    - ある有界閉区間 $[-R, R]$ が存在して、すべての $j \ge 1$ に対し $\operatorname{supp}(\varphi_j) \subset [-R, R]$。
>    - すべての階数 $k \in \mathbb{Z}_{\ge 0}$ に対して $\lim_{j \to \infty} \sup_{x \in \mathbb{R}} \lvert \varphi_j^{(k)}(x) - \varphi^{(k)}(x)\rvert = 0$。
> 2. **シュワルツ超関数空間 $\mathcal{D}'(\mathbb{R})$**
>    線形汎関数 $T \colon \mathcal{D}(\mathbb{R}) \to \mathbb{C}$（$\varphi \mapsto \langle T, \varphi\rangle$ と記す）が連続である、すなわち $\varphi_j \xrightarrow{\mathcal{D}} \varphi$ ならば必ず $\lim_{j \to \infty}\langle T, \varphi_j\rangle = \langle T, \varphi\rangle$ が成り立つとき、$T$ を $\mathbb{R}$ 上の**シュワルツ超関数**（Schwartz distribution）と呼び、その全体からなる複素ベクトル空間を $\mathcal{D}'(\mathbb{R})$ と記す。また列 $(T_n)_{n \ge 1} \subset \mathcal{D}'(\mathbb{R})$ がすべての $\varphi \in \mathcal{D}(\mathbb{R})$ に対し $\lim_{n \to \infty}\langle T_n, \varphi\rangle = \langle T, \varphi\rangle$ を満たすとき、$T_n \to T$（$\mathcal{D}'(\mathbb{R})$ における弱収束）という。
> 3. **正則超関数・ディラックのデルタ・ヘヴィサイド関数**
>    - 各 $f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$ に対し $\langle T_f, \varphi\rangle := \int_{-\infty}^\infty f(x)\varphi(x)\,dx$ で定まる $T_f \in \mathcal{D}'(\mathbb{R})$ を**正則超関数**と呼ぶ（$\operatorname{supp}(\varphi) \subset [-R, R]$ ゆえ積分は有限区間 $[-R, R]$ 上のリーマン積分である）。
>    - 点 $a \in \mathbb{R}$ における**ディラックのデルタ**（Dirac delta）$\delta_a \in \mathcal{D}'(\mathbb{R})$ を $\langle \delta_a, \varphi\rangle := \varphi(a)$ で定める。
>    - **ヘヴィサイド階段関数**（Heaviside step function）を $H(x) := 1\ (x \ge 0)$、$0\ (x < 0)$ で定める（$T_H \in \mathcal{D}'(\mathbb{R})$）。
> 4. **超関数微分**
>    任意の $T \in \mathcal{D}'(\mathbb{R})$ と試験関数 $\varphi \in \mathcal{D}(\mathbb{R})$ に対し、その**超関数微分** $T'$（および $k$ 階導関数 $T^{(k)}$）を
>    $$
>    \begin{aligned}
>    \langle T', \varphi\rangle &:= -\langle T, \varphi'\rangle, \\
>    \langle T^{(k)}, \varphi\rangle &:= (-1)^k \langle T, \varphi^{(k)}\rangle
>    \end{aligned}
>    $$
>    で定義する。

$T_f$ や $\delta_a$ が本当に $\mathcal{D}'(\mathbb{R})$ の連続条件を満たすか、そしてジャンプを持つ関数を超関数微分するとどうなるかを直ちに完全証明しよう。

<a id="thm-21-1"></a>
> **定理 21.1（超関数微分の基本性質・ジャンプ公式・素数階段の導関数）**
> 1. **基本超関数の連続性と微分の閉性**
>    任意の $f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$ と $a \in \mathbb{R}$ に対し $T_f, \delta_a \in \mathcal{D}'(\mathbb{R})$ である。また $T \in \mathcal{D}'(\mathbb{R})$ ならば $T' \in \mathcal{D}'(\mathbb{R})$ であり、$T_n \to T$（$\mathcal{D}'(\mathbb{R})$）ならばすべての $k \ge 1$ で $T_n^{(k)} \to T^{(k)}$（$\mathcal{D}'(\mathbb{R})$）が成り立つ。
> 2. **$H' = \delta_0$ と区分的 $C^1$ 関数のジャンプ公式**
>    ヘヴィサイド関数に対して $T_H' = \delta_0$ が成り立つ。より一般に、$\mathbb{R}$ 上の離散点列（任意の有界区間と有限個しか交わらない点列）$\{a_j\}_{j \in J}$ を除いて $C^1$ 級であり、各 $a_j$ で有限な左右極限 $f(a_j\pm)$ と導関数の左右極限 $f'(a_j\pm)$ が存在する関数 $f$（ただし $f' \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$）に対し、跳び量 $\Delta f(a_j) := f(a_j+) - f(a_j-)$ を用いて
>    $$
>    T_f' = T_{f'} + \sum_{j \in J} \Delta f(a_j)\,\delta_{a_j}
>    $$
>    が $\mathcal{D}'(\mathbb{R})$ において成り立つ（任意の $\varphi \in \mathcal{D}(\mathbb{R})$ に当てると $\operatorname{supp}(\varphi)$ 内の有限和のみが残る）。
> 3. **チェビシェフ階段の微分公式**
>    $x \le 0$ で $\psi(x) := 0$ と延長したチェビシェフ関数 $T_\psi \in \mathcal{D}'(\mathbb{R})$ に対し、$\mathcal{D}'(\mathbb{R})$ において
>    $$
>    T_\psi' = \sum_{n = 2}^{\infty} \Lambda(n)\,\delta_n
>    $$
>    が成り立つ（すなわちすべての $\varphi \in \mathcal{D}(\mathbb{R})$ について $\langle T_\psi', \varphi\rangle = \sum_{n=2}^\infty \Lambda(n)\varphi(n)$）。
> 4. **軟化子によるデルタ関数の近似**
>    <!--ref:mellin#lem-20-1|第{n}章 補題 {n}.1-->[第20章 補題 20.1](./ch20-mellin-transform-and-smoothing.md#lem-20-1)<!--/ref--> (2) の対称軟化子 $\rho_\varepsilon \in \mathcal{D}(\mathbb{R})$ に対し、$\varepsilon \to 0+$ のとき $T_{\rho_\varepsilon} \to \delta_0$（$\mathcal{D}'(\mathbb{R})$）が成り立つ。

**証明.** **(1)** $\varphi_m \xrightarrow{\mathcal{D}} \varphi$ ならば共通の $[-R, R]$ 内に台が収まり $\sup\lvert\varphi_m - \varphi\rvert \to 0$ ゆえ、$\lvert\langle T_f, \varphi_m\rangle - \langle T_f, \varphi\rangle\rvert \le \sup\lvert\varphi_m - \varphi\rvert \int_{-R}^R \lvert f(x)\rvert\,dx \to 0$（$f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$ より有限値）かつ $\lvert\langle \delta_a, \varphi_m\rangle - \langle \delta_a, \varphi\rangle\rvert = \lvert\varphi_m(a) - \varphi(a)\rvert \to 0$。また $\varphi_m \xrightarrow{\mathcal{D}} \varphi$ ならば定義より $\varphi_m' \xrightarrow{\mathcal{D}} \varphi'$ であるから、$\langle T', \varphi_m\rangle = -\langle T, \varphi_m'\rangle \to -\langle T, \varphi'\rangle = \langle T', \varphi\rangle$ より $T' \in \mathcal{D}'(\mathbb{R})$。極限交換も $\langle T_n^{(k)}, \varphi\rangle = (-1)^k\langle T_n, \varphi^{(k)}\rangle \to (-1)^k\langle T, \varphi^{(k)}\rangle = \langle T^{(k)}, \varphi\rangle$ で直ちに従う。

**(2)** まず任意の $\varphi \in \mathcal{D}(\mathbb{R})$ は台が $[-R, R]$ に含まれるため $\varphi(R) = 0$ である。微分積分学の基本定理より

$$
\langle T_H', \varphi\rangle
= -\int_{-\infty}^{\infty} H(x)\varphi'(x)\,dx
= -\int_0^R \varphi'(x)\,dx
= -\bigl(\varphi(R) - \varphi(0)\bigr)
= \varphi(0)
= \langle \delta_0, \varphi\rangle
$$

ゆえ $T_H' = \delta_0$。一般の区分的 $C^1$ 関数 $f$ に対しては、$[-R, R]$ に含まれる跳び点（および端点 $-R, R$ を付け加えた点）を小さい順に $b_0 = -R < b_1 < \cdots < b_M = R$ と並べる。各開区間 $(b_{r-1}, b_r)$ 上で $f$ と $f'$ は両端点まで連続延長可能かつ $(b_{r-1}, b_r)$ 上で $C^1$ 級ゆえ、各小区間で部分積分を行って足し上げると、$\varphi(\pm R) = 0$ より境界端が消え、

$$
\begin{aligned}
\langle T_f', \varphi\rangle
&= -\sum_{r = 1}^{M} \int_{b_{r - 1}}^{b_r} f(x)\varphi'(x)\,dx \\
&= \sum_{r = 1}^{M} \Bigl(f(b_{r-1}+)\varphi(b_{r-1}) - f(b_r-)\varphi(b_r) + \int_{b_{r - 1}}^{b_r} f'(x)\varphi(x)\,dx\Bigr) \\
&= \int_{-R}^{R} f'(x)\varphi(x)\,dx + \sum_{r = 1}^{M - 1} \bigl(f(b_r+) - f(b_r-)\bigr)\varphi(b_r) \\
&= \langle T_{f'}, \varphi\rangle + \sum_{j \in J} \Delta f(a_j)\,\langle \delta_{a_j}, \varphi\rangle
\end{aligned}
$$

を得る（和が $\varphi$ の台上で有限和であるため $\sum_{j \in J}\Delta f(a_j)\delta_{a_j} \in \mathcal{D}'(\mathbb{R})$ かつ $T_f'$ と一致する）。

**(3)** $\psi(x) = \sum_{n \le x}\Lambda(n)$ は各開区間 $(n - 1, n)$ 上で定数（ゆえに $\psi' \equiv 0$）であり、$a_n = n\ (n \ge 2)$ における跳び量は $\Delta\psi(n) = \psi(n+) - \psi(n-) = \Lambda(n)$、他の整数では $0$ である。よって (2) を適用すれば $T_\psi' = \sum_{n = 2}^\infty \Lambda(n)\delta_n$ が $\mathcal{D}'(\mathbb{R})$ で従う。

**(4)** $\varphi \in \mathcal{D}(\mathbb{R})$ と $\eta > 0$ をとる。$\varphi$ の原点での連続性よりある $\delta > 0$ で $\lvert x\rvert \le \delta \implies \lvert\varphi(x) - \varphi(0)\rvert < \eta$。$\rho_\varepsilon \ge 0$ かつ $\operatorname{supp}(\rho_\varepsilon) \subset [-\varepsilon, \varepsilon],\ \int_{-\varepsilon}^\varepsilon \rho_\varepsilon(x)\,dx = 1$ より、$0 < \varepsilon \le \delta$ で

$$
\bigl\lvert \langle T_{\rho_\varepsilon}, \varphi\rangle - \langle \delta_0, \varphi\rangle\bigr\rvert
= \left\lvert \int_{-\varepsilon}^{\varepsilon} \bigl(\varphi(x) - \varphi(0)\bigr)\rho_\varepsilon(x)\,dx\right\rvert
\le \eta \int_{-\varepsilon}^{\varepsilon} \rho_\varepsilon(x)\,dx
= \eta
$$

となるため $T_{\rho_\varepsilon} \to \delta_0$（$\mathcal{D}'(\mathbb{R})$）が成り立つ。$\blacksquare$

---

<a id="sec-21-2"></a>
## §21.2 緩増加超関数 $\mathcal{S}'(\mathbb{R})$ と素数階段・ディラックの櫛

::: prereq
### シュワルツ空間 $\mathcal{S}(\mathbb{R})$ と半ノルム | <!--ref:improper-schwartz#def-17-2|第{n}章 §{n}.3 定義 {n}.2-->[第17章 §17.3 定義 17.2](./ch17-improper-integrals-and-schwartz-space.md#def-17-2)<!--/ref-->
半ノルム $\|\varphi\|_{m, k} = \sup_{x\in\mathbb{R}}(1+\lvert x\rvert)^m\lvert\varphi^{(k)}(x)\rvert$ と微分・乗算の閉性（<!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref-->）。
### フーリエ変換と反転公式 | <!--ref:fourier#thm-18-2|第{n}章 §{n}.2 定理 {n}.2-->[第18章 §18.2 定理 18.2](./ch18-fourier-transform-and-inversion.md#thm-18-2)<!--/ref-->
$\mathcal{S}(\mathbb{R})$ 上のフーリエ同型・乗算公式・反転公式 $\mathcal{F}^2\varphi(x) = \varphi(-x)$。
### ポアソン和公式 | <!--ref:poisson-theta#thm-19-2|第{n}章 §{n}.2 定理 {n}.2-->[第19章 §19.2 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref-->
$\varphi \in \mathcal{S}(\mathbb{R})$ に対する $\sum_{n\in\mathbb{Z}}\varphi(n) = \sum_{n\in\mathbb{Z}}\widehat{\varphi}(n)$。
### チェビシェフの不等式 | <!--ref:prime-map#thm-2-2|第{n}章 §{n}.2 定理 {n}.2-->[第2章 §2.2 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->
$x \ge 2$ における線形増大度評価 $\psi(x) \le (4\log 2 + 2)x$。
:::

$\mathcal{D}'(\mathbb{R})$ は非常に広い空間だが、フーリエ変換は試験関数 $\varphi \in \mathcal{D}(\mathbb{R})$ をコンパクト台に閉じ込められないため（非零コンパクト台関数のフーリエ像は実解析的ゆえコンパクト台になり得ない！）、$\mathcal{D}'(\mathbb{R})$ の上では直接フーリエ変換を定義できない。そこで、フーリエ変換で完全に閉じているシュワルツ空間 $\mathcal{S}(\mathbb{R})$ を試験関数に採用する！

<a id="def-21-2"></a>
> **定義 21.2（緩増加超関数 $\mathcal{S}'(\mathbb{R})$ と超関数フーリエ変換）**
> 1. **$\mathcal{S}(\mathbb{R})$ の収束と緩増加超関数空間 $\mathcal{S}'(\mathbb{R})$**
>    シュワルツ空間 $\mathcal{S}(\mathbb{R})$（<!--ref:improper-schwartz#def-17-2|第{n}章 定義 {n}.2-->[第17章 定義 17.2](./ch17-improper-integrals-and-schwartz-space.md#def-17-2)<!--/ref-->）の列 $(\varphi_j)_{j \ge 1}$ が $\varphi \in \mathcal{S}(\mathbb{R})$ に**$\mathcal{S}(\mathbb{R})$ で収束する**（$\varphi_j \xrightarrow{\mathcal{S}} \varphi$）とは、すべての $m, k \in \mathbb{Z}_{\ge 0}$ に対して $\|\varphi_j - \varphi\|_{m, k} \to 0$（$j \to \infty$）が成り立つことをいう。
>    線形汎関数 $T \colon \mathcal{S}(\mathbb{R}) \to \mathbb{C}$ が $\varphi_j \xrightarrow{\mathcal{S}} \varphi \implies \langle T, \varphi_j\rangle \to \langle T, \varphi\rangle$ を満たすとき、$T$ を**緩増加超関数**（tempered distribution）と呼び、その全体を $\mathcal{S}'(\mathbb{R})$ と記す。
> 2. **有界評価による特徴づけと $\mathcal{D}'(\mathbb{R})$ への埋め込み**
>    任意の $\varphi_j \xrightarrow{\mathcal{D}} \varphi$ は $\varphi_j \xrightarrow{\mathcal{S}} \varphi$ を導くため、$T \in \mathcal{S}'(\mathbb{R})$ の $\mathcal{D}(\mathbb{R})$ への制限は $\mathcal{D}'(\mathbb{R})$ に属する（さらに $\mathcal{D}(\mathbb{R})$ は $\mathcal{S}(\mathbb{R})$ で稠密なため制限写像 $\mathcal{S}'(\mathbb{R}) \hookrightarrow \mathcal{D}'(\mathbb{R})$ は単射である<!--mn:mn-21-2-->）。
> 3. **超関数フーリエ変換とディラックの櫛**
>    $T \in \mathcal{S}'(\mathbb{R})$ の**フーリエ変換** $\widehat{T} = \mathcal{F}T \in \mathcal{S}'(\mathbb{R})$（および逆変換 $\mathcal{F}^{-1}T$）を、<!--ref:fourier#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-fourier-transform-and-inversion.md#thm-18-2)<!--/ref--> (1) の乗算公式と整合するよう
>    任意の $\varphi \in \mathcal{S}(\mathbb{R})$ に対し
>    $$
>    \begin{aligned}
>    \langle \widehat{T}, \varphi\rangle &:= \langle T, \widehat{\varphi}\rangle, \\
>    \langle \mathcal{F}^{-1}T, \varphi\rangle &:= \langle T, \mathcal{F}^{-1}\varphi\rangle
>    \end{aligned}
>    $$
>    と定める。またすべての整数点に重み $1$ のデルタ関数を並べた**ディラックの櫛**（Dirac comb）を $\Delta_{\mathbb{Z}} := \sum_{n \in \mathbb{Z}} \delta_n$（すなわち $\langle \Delta_{\mathbb{Z}}, \varphi\rangle := \sum_{n \in \mathbb{Z}} \varphi(n)$）で定義する。

::: margin mn-21-2 | 制限は一意に決まる | 制限写像 $\mathcal{S}'(\mathbb{R}) \hookrightarrow \mathcal{D}'(\mathbb{R})$ は単射である
<!--ref:mellin#lem-20-1|第{n}章 補題 {n}.1-->[第20章 補題 20.1](./ch20-mellin-transform-and-smoothing.md#lem-20-1)<!--/ref--> の台形切断関数 $\chi_R(x) := W(x + 2R)$（$[-R, R]$ 上 $1$、$[-2R, 2R]$ 外で $0$）を使えば、任意の $\varphi \in \mathcal{S}(\mathbb{R})$ に対して $\chi_R\varphi \in \mathcal{D}(\mathbb{R})$ は $R \to \infty$ で $\mathcal{S}(\mathbb{R})$ において $\varphi$ に収束します。ゆえに $T \in \mathcal{S}'(\mathbb{R})$ は $\mathcal{D}(\mathbb{R})$ 上の値で一意に定まります。
:::

<a id="thm-21-2"></a>
> **定理 21.2（$\mathcal{S}'(\mathbb{R})$ の基本演算・素数階段の緩増加性・ディラックの櫛の自己双対性）**
> 1. **多項式増大関数の埋め込みと $\mathcal{S}'(\mathbb{R})$ の閉性**
>    $f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$ が多項式増大条件 $\lvert f(x)\rvert \le C(1 + \lvert x\rvert)^M$（$\forall x \in \mathbb{R}$）を満たすならば、$T_f \in \mathcal{S}'(\mathbb{R})$ であり、$\lvert\langle T_f, \varphi\rangle\rvert \le C' \|\varphi\|_{M + 2, 0}$ が成り立つ。また任意の $T \in \mathcal{S}'(\mathbb{R})$ に対して $T' \in \mathcal{S}'(\mathbb{R})$、$\widehat{T} \in \mathcal{S}'(\mathbb{R})$、$\mathcal{F}^{-1}T \in \mathcal{S}'(\mathbb{R})$ が成り立ち、反転等式 $\mathcal{F}^{-1}\widehat{T} = \widehat{\mathcal{F}^{-1}T} = T$ および微分公式 $\widehat{T'} = 2\pi i y\,\widehat{T}$、$\widehat{\delta_a} = T_{e^{-2\pi i a y}}$（特に $\widehat{\delta_0} = T_1,\ \widehat{T_1} = \delta_0$）が成り立つ。
> 2. **素数階段 $T_\psi$ と $T_\psi'$ の緩増加性（加法座標と対数座標の違い）**
>    通常の座標 $x \in \mathbb{R}$ において、チェビシェフ関数 $\psi$ の正則超関数 $T_\psi$ およびその超関数微分 $T_\psi' = \sum_{n = 2}^\infty \Lambda(n)\delta_n$ はともに $\mathcal{S}'(\mathbb{R})$ に属する。一方、対数座標 $u = \log x$ における $\psi(e^u) \asymp e^u$ は $u \to +\infty$ で指数増大するため $\mathcal{S}'(\mathbb{R})$ には属さず、対数側では $\mathcal{D}'(\mathbb{R})$ や指数減衰重みを持つ試験関数が必要になる。
> 3. **ディラックの櫛と超関数ポアソン和公式**
>    $\Delta_{\mathbb{Z}} = \sum_{n \in \mathbb{Z}} \delta_n \in \mathcal{S}'(\mathbb{R})$ であり、ディラックの櫛は超関数フーリエ変換のもとで自己双対
>    $$
>    \widehat{\Delta_{\mathbb{Z}}} = \Delta_{\mathbb{Z}}
>    $$
>    を満たす。

**証明.** **(1)** $\lvert f(x)\rvert \le C(1 + \lvert x\rvert)^M$ とすると、任意の $\varphi \in \mathcal{S}(\mathbb{R})$ に対して $\lvert f(x)\varphi(x)\rvert \le C\|\varphi\|_{M + 2, 0}(1 + x^2)^{-1}$ ゆえ（$\lvert x\rvert + 1$ に関し $(1+\lvert x\rvert)^{-2} \le 2(1+x^2)^{-1}$ より）、積分 $\langle T_f, \varphi\rangle = \int_{-\infty}^\infty f(x)\varphi(x)\,dx$ は絶対収束し、$\lvert\langle T_f, \varphi\rangle\rvert \le 2C\pi\|\varphi\|_{M+2, 0}$。よって $\varphi_j \xrightarrow{\mathcal{S}} \varphi \implies \langle T_f, \varphi_j\rangle \to \langle T_f, \varphi\rangle$ となり $T_f \in \mathcal{S}'(\mathbb{R})$。

次に微分 $\varphi \mapsto \varphi'$ は $\|\varphi'\|_{m, k} = \|\varphi\|_{m, k + 1}$ より $\mathcal{S}(\mathbb{R})$ 上連続、同様に <!--ref:fourier#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-fourier-transform-and-inversion.md#thm-18-2)<!--/ref--> (3) の同型（および <!--ref:improper-schwartz#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-improper-integrals-and-schwartz-space.md#thm-17-3)<!--/ref--> (2) による半ノルム評価：実際 $\|\widehat{\varphi}\|_{m, k}$ は有限個の $\|\varphi\|_{m', k'}$ で抑えられる）より $\varphi \mapsto \widehat{\varphi}$ と $\varphi \mapsto \mathcal{F}^{-1}\varphi$ も $\mathcal{S}(\mathbb{R})$ の連続線形写像である。よって $T', \widehat{T}, \mathcal{F}^{-1}T \in \mathcal{S}'(\mathbb{R})$ であり、たとえば

$$
\langle \mathcal{F}^{-1}\widehat{T}, \varphi\rangle
= \langle \widehat{T}, \mathcal{F}^{-1}\varphi\rangle
= \langle T, \mathcal{F}\mathcal{F}^{-1}\varphi\rangle
= \langle T, \varphi\rangle
$$

より $\mathcal{F}^{-1}\widehat{T} = T$。また $\langle \widehat{\delta_a}, \varphi\rangle = \langle \delta_a, \widehat{\varphi}\rangle = \widehat{\varphi}(a) = \int_{-\infty}^\infty e^{-2\pi i a y}\varphi(y)\,dy = \langle T_{e^{-2\pi i a y}}, \varphi\rangle$ より $\widehat{\delta_a} = T_{e^{-2\pi i a y}}$ であり、$a = 0$ で $\widehat{\delta_0} = T_1$、反転して $\widehat{T_1} = \widehat{\widehat{\delta_0}} = \delta_0$（$\mathcal{F}^2\varphi(0) = \varphi(0)$ による）を得る。

**(2)** <!--ref:prime-map#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->（チェビシェフの不等式）により、すべての $x \in \mathbb{R}$ で $0 \le \psi(x) \le (4\log 2 + 2)(1 + \lvert x\rvert)$（$M = 1$ の多項式増大）が成り立つため、(1) から $T_\psi \in \mathcal{S}'(\mathbb{R})$、したがってその超関数微分 $T_\psi' \in \mathcal{S}'(\mathbb{R})$ が従う（実際 $\lvert\sum_{n=2}^\infty \Lambda(n)\varphi(n)\rvert \le \|\varphi\|_{3, 0} \sum_{n=2}^\infty \frac{\log n}{n^3} < \infty$ からも直接確かめられる）。一方、対数変数では $\psi(e^u) \asymp e^u$（$u \to +\infty$）であり、たとえば $\varphi_0 \in \mathcal{S}(\mathbb{R})$ として十分ゆっくり減衰しないテスト関数を選ぶか、あるいは指数重み $e^{cu}$ で減衰する試験関数を制限する（$h \in \mathcal{D}(\mathbb{R})$ のようにコンパクト台または $e^{(\frac{1}{2}+\varepsilon)\lvert u\rvert}h(u) \in L^1$ とする）必要がある。

**(3)** 任意の $\varphi \in \mathcal{S}(\mathbb{R})$ に対し $\lvert\varphi(n)\rvert \le \|\varphi\|_{2, 0}(1 + n^2)^{-1}$ ゆえ $\lvert\langle \Delta_{\mathbb{Z}}, \varphi\rangle\rvert \le \|\varphi\|_{2, 0}\sum_{n\in\mathbb{Z}}(1+n^2)^{-1} < \infty$ であり、$\Delta_{\mathbb{Z}} \in \mathcal{S}'(\mathbb{R})$ が成り立つ。ここで <!--ref:poisson-theta#thm-19-2|第{n}章 定理 {n}.2-->[第19章 定理 19.2](./ch19-fourier-series-poisson-and-theta.md#thm-19-2)<!--/ref--> (1)（$\mathcal{S}(\mathbb{R})$ のポアソン和公式）をそのまま適用すれば、すべての $\varphi \in \mathcal{S}(\mathbb{R})$ で

$$
\langle \widehat{\Delta_{\mathbb{Z}}}, \varphi\rangle
= \langle \Delta_{\mathbb{Z}}, \widehat{\varphi}\rangle
= \sum_{n \in \mathbb{Z}} \widehat{\varphi}(n)
= \sum_{n \in \mathbb{Z}} \varphi(n)
= \langle \Delta_{\mathbb{Z}}, \varphi\rangle
$$

となり、ポアソン和公式が超関数の一言 $\widehat{\Delta_{\mathbb{Z}}} = \Delta_{\mathbb{Z}}$ に凝縮される。$\blacksquare$

---

<a id="sec-21-3"></a>
## §21.3 ヴェイユ型平滑化明示公式の完全証明

::: prereq
### 留数定理 | <!--ref:residues#thm-8-3|第{n}章 §{n}.3 定理 {n}.3-->[第8章 §8.3 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->
単一閉曲線内部の有理型関数の周回積分と留数和公式。
### 非自明零点の個数・部分分数展開・局所密度 | <!--ref:zeros#thm-16-2|第{n}章 §{n}.2 定理 {n}.2-->[第16章 §16.2 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref-->・<!--ref:zeros#thm-16-3|定理 {n}.3-->[定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->
$\sum_\rho\lvert\rho\rvert^{-2} < \infty$、$\zeta'/\zeta$ の部分分数展開、および単位高さ区間の零点個数上界 $O(\log T)$。
### 関数等式と $\Gamma'/\Gamma$ の評価 | <!--ref:functional-equation#thm-13-1|第{n}章 §{n}.1 定理 {n}.1-->[第13章 §13.1 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref-->・<!--ref:stirling-jensen#thm-14-1|第{n}章 §{n}.2 定理 {n}.1-->[第14章 §14.2 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref-->
$\xi(s) = \xi(1 - s)$ と $\Gamma'(s)/\Gamma(s) = \operatorname{Log}s + O_\delta(\lvert s\rvert^{-1})$。
### 平滑化素数和とメリン急減衰 | <!--ref:mellin#thm-20-3|第{n}章 §{n}.3 定理 {n}.3-->[第20章 §20.3 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref-->
コンパクト台滑らか窓の $\widetilde{w}(\sigma + it) \ll (1 + \lvert t\rvert)^{-N}$ 急減衰と平滑化ペロン表示。
:::

いよいよ、素数冪の和とゼータ零点のスペクトル和を結ぶ最初の決定版定理——**ヴェイユ型平滑化明示公式**——を証明する。核心は<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->の絶対収束表示

$$
\sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
= \frac{1}{2\pi i}\int_{(c)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,x^s\,ds
$$

の積分路を $c > 1$ から左へ押し出すことにある。このとき積分路を閉じた長方形の「上の水平辺・下の水平辺」や「左の垂直辺」で被積分関数 $-\frac{\zeta'(s)}{\zeta(s)}$ が零点の真上を通ったり暴れたりしないよう、あらかじめ**零点の隙間を縫って安全に通れる高さ $T_m$** と左半平面上の上界を確保しておこう。

<a id="lem-21-1"></a>
> **補題 21.1（零点を避ける水平高さ $T_m$ の構成と矩形境界上の $\zeta'/\zeta$ 評価）**
> 1. **零点から離れた水平高さと臨界帯周辺の評価**
>    絶対定数 $C_1, c_0 > 0$ が存在し、すべての整数 $m \ge 3$ に対して区間 $[m, m + 1]$ の内部に高さ $T_m \in (m, m + 1)$ が存在して次を満たす：
>    - すべての非自明零点 $\rho = \beta + i\gamma$ に対して $\lvert T_m - \gamma\rvert \ge \frac{c_0}{\log m}$。
>    - 水平線分 $-1 \le \sigma \le 2$ 上のすべての点 $s = \sigma \pm i T_m$ で
>      $$
>      \left\lvert \frac{\zeta'(\sigma \pm i T_m)}{\zeta(\sigma \pm i T_m)}\right\rvert
>      \le C_1 (\log T_m)^2.
>      $$
> 2. **左半平面の安全な境界上の対数評価**
>    絶対定数 $C_2 > 0$ が存在し、任意の整数 $K \in \mathbb{N}$ に対する奇負整数直線 $\operatorname{Re}(s) = -(2K + 1)$ 上全域、および任意の $m \ge 3$ の水平線分 $-(2K + 1) \le \sigma \le -1,\ t = \pm T_m$ 上で一様に
>    $$
>    \left\lvert \frac{\zeta'(s)}{\zeta(s)}\right\rvert
>    \le C_2 \log(\lvert s\rvert + 2)
>    $$
>    が成り立つ。

**証明.** **(1)** <!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref--> (3) より、任意の $t \ge 2$ に対して区間 $[t, t + 1]$ 内の重複度込みの非自明零点個数は高々 $A \log(t + 2)$ 個（$A > 0$ は絶対定数）である。$\zeta(\bar{s}) = \overline{\zeta(s)}$ より零点は実軸対称であるため、$t = \pm T_m$ の両方を同時に避けるには $T_m \in (m, m + 1)$ で $\gamma \in [m, m + 1]$ を避ければ十分である（$\gamma < 0$ の零点とは距離 $\ge m$ だけ離れている）。区間 $[m, m + 1]$ にある異なる零点虚部（高々 $\lfloor A\log(m + 2)\rfloor$ 個）に両端点を加えると、$[m, m + 1]$ は高々 $M_m := \lfloor A\log(m + 2)\rfloor + 1$ 個の小区間に分割される。よって鳩の巣原理により少なくとも1つは長さ $\frac{1}{M_m}$ 以上の無零点区間が存在し、その中点を $T_m$ とおけば、すべての非自明零点 $\rho = \beta + i\gamma$ に対して $\lvert T_m - \gamma\rvert \ge \frac{1}{2M_m} \ge \frac{c_0}{\log m}$（$m \ge 3$）となる。

次に $-1 \le \sigma \le 2$ と $s = \sigma + iT_m$（共役対称性より $t = -T_m$ も同値）に対して、基準点 $s_0 := 2 + iT_m$ をとり <!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (3) 第1式を $s$ と $s_0$ で引き算すると、定数 $B$ と $\frac{1}{\rho}$ の項が打ち消し合い、

$$
\begin{aligned}
\frac{\zeta'(s)}{\zeta(s)} - \frac{\zeta'(s_0)}{\zeta(s_0)}
&= \left(\frac{1}{s_0 - 1} - \frac{1}{s - 1}\right) \\
&\quad + \frac{1}{2}\left(\frac{\Gamma'(\frac{s_0}{2} + 1)}{\Gamma(\frac{s_0}{2} + 1)} - \frac{\Gamma'(\frac{s}{2} + 1)}{\Gamma(\frac{s}{2} + 1)}\right) \\
&\quad + \sum_{\rho} \left(\frac{1}{s - \rho} - \frac{1}{s_0 - \rho}\right)
\end{aligned}
$$

を得る（和は絶対収束列を項別に引き算しているため無条件収束する）。各項を順に評価しよう：
- 基準点の値は <!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> より $\lvert\zeta'(2 + iT_m)/\zeta(2 + iT_m)\rvert \le \sum_{n=2}^\infty \Lambda(n)n^{-2} = O(1)$。また $\lvert s - 1\rvert \ge T_m \ge 3$ ゆえ極項も $O(1)$。
- ガンマ対数微分項は $\operatorname{Re}(\frac{s}{2} + 1) \ge \frac{1}{2} > 0$ ゆえ第1象限（$\lvert\arg z\rvert < \frac{\pi}{2}$）に収まり、<!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref--> (3) より $O(\log T_m)$。
- 零点和を $\lvert T_m - \gamma\rvert \le 1$ と $\lvert T_m - \gamma\rvert > 1$ に分ける。近傍 $\lvert T_m - \gamma\rvert \le 1$ 内の零点は多くとも $2A\log(T_m + 2)$ 個しかなく、各々で $\lvert s - \rho\rvert \ge \lvert T_m - \gamma\rvert \ge \frac{c_0}{\log m} \gg (\log T_m)^{-1}$ かつ $\lvert s_0 - \rho\rvert \ge 2 - \beta > 1$ ゆえ、その寄与の和は $O\bigl((\log T_m)^2\bigr)$ である。一方、遠方 $\lvert T_m - \gamma\rvert > 1$ では $\lvert s - s_0\rvert = 2 - \sigma \le 3$ より

$$
\left\lvert\frac{1}{s - \rho} - \frac{1}{s_0 - \rho}\right\rvert
= \frac{\lvert s - s_0\rvert}{\lvert s - \rho\rvert\,\lvert s_0 - \rho\rvert}
\le \frac{3}{(T_m - \gamma)^2}.
$$

区間 $k \le \lvert T_m - \gamma\rvert < k + 1$（$k \in \mathbb{N}$）内の零点数が高々 $2A\log(T_m + k + 2) \ll (\log T_m) + \log(k + 1)$ であることから、

$$
\sum_{\lvert T_m - \gamma\rvert > 1} \frac{3}{(T_m - \gamma)^2}
\ll \sum_{k = 1}^{\infty} \frac{\log T_m + \log(k + 1)}{k^2}
\ll \log T_m.
$$

すべて合算すれば $\lvert\zeta'(s)/\zeta(s)\rvert \le C_1(\log T_m)^2$ が得られる。

**(2)** <!--ref:functional-equation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref--> の関数等式 $\zeta(s) = 2^s \pi^{s - 1}\sin(\frac{\pi s}{2})\Gamma(1 - s)\zeta(1 - s)$ を正則・非零な共通領域上で対数微分（<!--ref:complex-powers#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-holomorphic-and-complex-powers.md#thm-5-1)<!--/ref--> または一様収束級数と恒等式）すると、

$$
\frac{\zeta'(s)}{\zeta(s)}
= \log(2\pi) + \frac{\pi}{2}\cot\!\left(\frac{\pi s}{2}\right) - \frac{\Gamma'(1 - s)}{\Gamma(1 - s)} - \frac{\zeta'(1 - s)}{\zeta(1 - s)}
$$

が成り立つ。$\operatorname{Re}(s) \le -1$ では $\operatorname{Re}(1 - s) \ge 2$ であるから、第4項は $\lvert\zeta'(1 - s)/\zeta(1 - s)\rvert \le -\frac{\zeta'(2)}{\zeta(2)} = O(1)$、第3項も $\lvert\arg(1 - s)\rvert < \frac{\pi}{2}$ ゆえ <!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref--> (3) より $O(\log(\lvert s\rvert + 2))$ となる。

残る $\cot(\frac{\pi s}{2}) = i\frac{e^{i\pi s} + 1}{e^{i\pi s} - 1}$ について：まず垂直線 $s = -(2K + 1) + it$ では $e^{i\pi s} = -e^{-\pi t}$ ゆえ $\lvert\cot(\frac{\pi s}{2})\rvert = \lvert\tanh(\frac{\pi t}{2})\rvert \le 1$ となる。また水平線 $\operatorname{Im}(s) = \pm T_m$（$T_m \ge 3$）では $\lvert e^{i\pi s}\rvert = e^{\mp \pi T_m}$ に対し $e^{\pi T_m} \ge e^{3\pi} > 10^4$ ゆえ $\lvert\cot(\frac{\pi s}{2})\rvert \le \frac{e^{\pi T_m} + 1}{e^{\pi T_m} - 1} < 2$ と一様に抑えられる。よって指定された両境界上で $\lvert\zeta'(s)/\zeta(s)\rvert \le C_2\log(\lvert s\rvert + 2)$ が成立する。$\blacksquare$

いま得た安全地帯 <!--ref:distributions-weil#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref--> と、<!--ref:mellin#thm-20-3|第{n}章 定理 {n}.3-->[第20章 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref--> の急減衰 $\widetilde{w}(\sigma + it) \ll (1 + \lvert t\rvert)^{-N}$ を組み合わせれば、ついに**ヴェイユ型平滑化明示公式**が2つの自然な形で同時に得られる。

<a id="thm-21-3"></a>
> **定理 21.3（ヴェイユ型平滑化明示公式）**
> 1. **乗法窓関数による平滑化明示公式**
>    任意の滑らかな窓関数 $w \in C_c^\infty((0, \infty))$（台 $\operatorname{supp}(w) \subset [a, b] \subset (0, \infty)$）と任意の実数 $x > 0$ に対して、非自明零点の和 $\sum_\rho \widetilde{w}(\rho) x^\rho$ は絶対収束し、まず無条件に
>    $$
>    \sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
>    = \widetilde{w}(1)\,x - \sum_{\rho} \widetilde{w}(\rho)\,x^\rho + \frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,x^s\,ds
>    $$
>    が成り立つ。さらに $ax > 1$（すなわち台の下端が $x^{-1}$ を超えるスケール）ならば、自明零点の和 $\sum_{k=1}^\infty \widetilde{w}(-2k) x^{-2k}$ も絶対収束して完全な展開式
>    $$
>    \begin{aligned}
>    \sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
>    &= \widetilde{w}(1)\,x - \sum_{\rho} \widetilde{w}(\rho)\,x^\rho \\
>    &\quad - \frac{\zeta'(0)}{\zeta(0)}\,\widetilde{w}(0) - \sum_{k = 1}^{\infty} \widetilde{w}(-2k)\,x^{-2k}
>    \end{aligned}
>    $$
>    が得られる（なお $\frac{\zeta'(0)}{\zeta(0)} = \log(2\pi)$ であることは <!--ch:explicit-formula-->[第23章](../outline.md#ch-explicit-formula)<!--/ch--> で確定する）。
> 2. **対称フーリエ形（ヴェイユの明示公式）**
>    任意の試験関数 $h \in \mathcal{D}(\mathbb{R}) = C_c^\infty(\mathbb{R})$ に対し、すべての $s \in \mathbb{C}$ でその双対変換（対数メリン変換）を
>    $$
>    \Phi(s) := \int_{-\infty}^{\infty} h(u)\,e^{(s - 1/2)u}\,du
>    $$
>    と定める（すなわち $s = \frac{1}{2} + it$ 上では $\Phi(\frac{1}{2} + it) = \widehat{h}(-\frac{t}{2\pi})$ となる）。このとき非自明零点の和 $\sum_\rho \Phi(\rho)$ は絶対収束し、右辺の積分も絶対収束して、
>    $$
>    \begin{aligned}
>    \sum_{n = 2}^{\infty} \frac{\Lambda(n)}{\sqrt{n}}\Bigl(h(\log n) + h(-\log n)\Bigr)
>    &= \Phi(1) + \Phi(0) - \sum_{\rho} \Phi(\rho) \\
>    &\quad + \frac{1}{2\pi}\int_{-\infty}^{\infty} \Phi\!\left(\frac{1}{2} - it\right)\left(\operatorname{Re}\frac{\Gamma'}{\Gamma}\!\left(\frac{1}{4} + \frac{it}{2}\right) - \log\pi\right)dt
>    \end{aligned}
>    $$
>    が成り立つ。

**証明.** **(1)** $c := \frac{3}{2}$ と固定し、<!--ref:mellin#thm-20-3|第{n}章 定理 {n}.3-->[第20章 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref--> (3) より出発する：

$$
\sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
= \frac{1}{2\pi i}\int_{(3/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)\,x^s\,ds.
$$

$\operatorname{supp}(w) \subset [a, b] \subset (0, \infty)$ とおき、まず非自明零点和の収束性を確かめる。<!--ref:mellin#thm-20-3|第{n}章 定理 {n}.3-->[第20章 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref--> (1)（$N = 3$）より閉帯領域 $-\frac{1}{2} \le \operatorname{Re}(s) \le \frac{3}{2}$ 内で $\lvert\widetilde{w}(\sigma + it)\rvert \le C_{w, 3}(1 + \lvert t\rvert)^{-3}$ であり、すべての非自明零点 $\rho = \beta + i\gamma$ は $0 < \beta < 1$ にあるため、$\sum_\rho \lvert\widetilde{w}(\rho)x^\rho\rvert \le \max(1, x) \sum_\rho \lvert\widetilde{w}(\rho)\rvert \ll_w \max(1, x) \sum_\rho (1 + \lvert\gamma\rvert)^{-3} < \infty$（<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (1) による）。

他方、$s = -2k$ での値には変数変換 $v = ux$ を施した表示 $\widetilde{w}(s)x^s = \int_{ax}^{bx} w(v/x) v^{s-1} x\,dv$ が有効となる<!--mn:mn-21-3-->。もし $ax > 1$ ならば、区間 $[ax, bx]$ 上で $v \ge ax > 1$ ゆえ $\lvert\widetilde{w}(-2k) x^{-2k}\rvert \le (ax)^{-2k}\int_a^b \frac{\lvert w(u)\rvert}{u}\,du$ と幾何級数的に減衰し、$\sum_{k=1}^\infty \lvert\widetilde{w}(-2k) x^{-2k}\rvert < \infty$ が保証される（逆に $ax \le 1$ では $v < 1$ の部分が $\sigma \to -\infty$ で指数増大するため、一般に自明零点級数自体は収束せず、左端を $\operatorname{Re}(s) = -\frac{1}{2}$ に留めるのが自然である）。

::: margin mn-21-3 | 台の下端と自明零点和の収束域 | 変数変換 $v = ux$ を施した表示
$\widetilde{w}(-2k)x^{-2k} = \int_{ax}^{bx} w(v/x)v^{-2k - 1}x\,dv$ であるため、台 $[ax, bx]$ が $1$ より真に右（$ax > 1$）にあれば $v^{-2k}$ は $(ax)^{-2k}$ として幾何級数的に $0$ へ潰れます。一方、$ax \le 1$ のときには自明零点無限和は収束せず、積分路を $\operatorname{Re}(s) = -\frac{1}{2}$ で折り返す (2) の形こそがあらゆる $h \in \mathcal{D}(\mathbb{R})$ に対して無条件に成り立つ姿です。
:::

まず固定した $m \ge 3$ に対して、右辺 $\frac{3}{2}$ と左辺 $-\frac{1}{2}$、上下 $\pm iT_m$（<!--ref:distributions-weil#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref--> (1) の高さ $T_m$）からなる長方形の正の向きの境界 $\Gamma_m$ を考える。被積分関数 $F(s) := \bigl(-\frac{\zeta'(s)}{\zeta(s)}\bigr)\widetilde{w}(s)x^s$ は $\Gamma_m$ 上に極を持たず、内部の極は次の1位の極のみである：
- $s = 1$：$\zeta'(s)/\zeta(s)$ の主要部が $-\frac{1}{s - 1}$ ゆえ $-\frac{\zeta'(s)}{\zeta(s)} = \frac{1}{s - 1} + O(1)$、よって留数は $+\widetilde{w}(1)x$。
- 非自明零点 $\rho = \beta + i\gamma$（$\lvert\gamma\rvert < T_m$）：重複度 $m_\rho$ に対し $-\frac{\zeta'(s)}{\zeta(s)} = -\frac{m_\rho}{s - \rho} + O(1)$ ゆえ、重複度込みで書いた留数和は $-\sum_{\lvert\gamma\rvert < T_m} \widetilde{w}(\rho) x^\rho$。

よって留数定理（<!--ref:residues#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->）より

$$
\frac{1}{2\pi i}\int_{\Gamma_m} F(s)\,ds
= \widetilde{w}(1)x - \sum_{\lvert\gamma\rvert < T_m} \widetilde{w}(\rho) x^\rho.
$$

上下の水平辺 $I_m^\pm := \frac{1}{2\pi i}\int_{-1/2 \pm iT_m}^{3/2 \pm iT_m} F(s)\,ds$ を評価する。<!--ref:distributions-weil#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref--> (1) と <!--ref:mellin#thm-20-3|第{n}章 定理 {n}.3-->[第20章 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref--> (1)（$N = 2$）より、水平辺長 $2$ 上で $\lvert F(\sigma \pm iT_m)\rvert \ll_w \max(x^{-1/2}, x^{3/2}) (\log T_m)^2 (1 + T_m)^{-2} \xrightarrow{m \to \infty} 0$。また右辺 $\frac{1}{2\pi i}\int_{3/2 - iT_m}^{3/2 + iT_m} F(s)\,ds$ と左辺 $\frac{1}{2\pi i}\int_{-1/2 - iT_m}^{-1/2 + iT_m} F(s)\,ds$ はともに $F$ の絶対可積分性（$\lvert\widetilde{w}\rvert \ll (1 + \lvert t\rvert)^{-3}$ と $\lvert\zeta'(-\frac{1}{2}+it)/\zeta(-\frac{1}{2}+it)\rvert \ll \log(\lvert t\rvert + 2)$——これ自体も直下のステップ (2) で関数等式対数微分から得る）により $m \to \infty$ でそれぞれの全無限垂線積分へ収束する。したがってすべての $x > 0$ で

$$
\sum_{n = 2}^{\infty} \Lambda(n)\,w\!\left(\frac{n}{x}\right)
= \widetilde{w}(1)x - \sum_{\rho} \widetilde{w}(\rho)x^\rho + \frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\widetilde{w}(s)x^s\,ds
$$

が成立する。さらに $ax > 1$ のときは、左辺を $\sigma = -(2K + 1)$（$K \in \mathbb{N}$）まで押し出すことができる：帯領域 $-(2K + 1) \le \operatorname{Re}(s) \le -\frac{1}{2}$ では、任意の $v \in [ax, bx]$ で $v \ge ax > 1$ より $\lvert\widetilde{w}(s)x^s\rvert$ の部分積分（2回）から

$$
\bigl\lvert \widetilde{w}(\sigma + it) x^{\sigma + it}\bigr\rvert
= \left\lvert \frac{1}{s^2}\int_{ax}^{bx} (\theta_u^2 w)\!\left(\frac{v}{x}\right) v^{\sigma + it - 1} x\,dv \right\rvert
\le \frac{C_w\,(ax)^{\sigma}}{1 + t^2}
$$

が得られる。<!--ref:distributions-weil#lem-21-1|補題 {n}.1-->[補題 21.1](#lem-21-1)<!--/ref--> (2) より水平線分 $[-(2K+1), -1] \pm iT_m$ の積分は $m \to \infty$ で $0$ に消え（各 $K$ ごとに $(ax)^{-1/2}$ 以下で有界かつ $(1+T_m)^{-2}\log T_m \to 0$）、左垂直辺 $\sigma = -(2K + 1)$ の積分も $\ll_w (ax)^{-(2K + 1)} \log(2K + 3) \xrightarrow{K \to \infty} 0$ となる。領域内に新たに拾われる極は $s = 0$（留数 $-\frac{\zeta'(0)}{\zeta(0)}\widetilde{w}(0)$）と自明零点 $s = -2k$（留数 $-\widetilde{w}(-2k)x^{-2k},\ 1 \le k \le K$）のみゆえ、$K \to \infty$ により (1) の右辺表現が $ax > 1$ で完全に証明される！

**(2)** 試験関数 $h \in \mathcal{D}(\mathbb{R})$ に対し $w_+(y) := y^{-1/2}h(\log y)$ および $w_-(y) := y^{-1/2}h(-\log y)$（$y > 0$）とおくと、$w_\pm \in C_c^\infty((0, \infty))$ であり、変数変換 $y = e^u$（または $y = e^{-u}$）より

$$
\begin{aligned}
\widetilde{w_+}(s) &= \int_{-\infty}^{\infty} h(u)\,e^{(s - 1/2)u}\,du = \Phi(s), \\
\widetilde{w_-}(s) &= \int_{-\infty}^{\infty} h(u)\,e^{(1/2 - s)u}\,du = \Phi(1 - s)
\end{aligned}
$$

となる。$x = 1$ で (1) の途中まで（$\operatorname{Re}(s) = -\frac{1}{2}$ へ移す等式）を $w_+$ へ適用すると、

$$
\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{\sqrt{n}}\,h(\log n)
= \Phi(1) - \sum_{\rho} \Phi(\rho) + \frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\Phi(s)\,ds.
$$

また $w_-$ には出発点（<!--ref:mellin#thm-20-3|第{n}章 定理 {n}.3-->[第20章 定理 20.3](./ch20-mellin-transform-and-smoothing.md#thm-20-3)<!--/ref--> (3)）そのものを $c = \frac{3}{2},\ x = 1$ で適用すると、

$$
\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{\sqrt{n}}\,h(-\log n)
= \frac{1}{2\pi i}\int_{(3/2)} \left(-\frac{\zeta'(w)}{\zeta(w)}\right)\Phi(1 - w)\,dw.
$$

ここで第1式の $\int_{(-1/2)}$ において $s = 1 - w$（すなわち $w = 1 - s$）と変数変換する。$s = -\frac{1}{2} + it$ のとき $w = \frac{3}{2} - it$ であり、虚部 $u = -t$ で下から上（$u \colon -\infty \to +\infty$）へ積分し直すと向きが反転して元の向きと一致し、

$$
\frac{1}{2\pi i}\int_{(-1/2)} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\Phi(s)\,ds
= \frac{1}{2\pi i}\int_{(3/2)} \left(-\frac{\zeta'(1 - w)}{\zeta(1 - w)}\right)\Phi(1 - w)\,dw
$$

となる！ すると2つの $\int_{(3/2)}$ の被積分関数はどちらも $\Phi(1 - w)$ を共通因子に持つため、素直に足し合わせることができる：

$$
\left(-\frac{\zeta'(1 - w)}{\zeta(1 - w)}\right) + \left(-\frac{\zeta'(w)}{\zeta(w)}\right).
$$

これを計算するために <!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref--> の対称形関数等式 $\xi(w) = \xi(1 - w)$（ただし $\xi(w) = \frac{1}{2}w(w - 1)\pi^{-w/2}\Gamma(\frac{w}{2})\zeta(w)$）を対数微分して足し合わせよう。$\xi'(w)/\xi(w) + \xi'(1 - w)/\xi(1 - w) = 0$ であり、かつ $\frac{1}{w} + \frac{1}{w - 1} + \frac{1}{1 - w} + \frac{1}{-w} = 0$ とちょうど打ち消し合うため、すべての正則点 $w$ で

$$
-\frac{\zeta'(1 - w)}{\zeta(1 - w)} - \frac{\zeta'(w)}{\zeta(w)}
= \frac{1}{2}\frac{\Gamma'\!\left(\frac{w}{2}\right)}{\Gamma\!\left(\frac{w}{2}\right)}
+ \frac{1}{2}\frac{\Gamma'\!\left(\frac{1 - w}{2}\right)}{\Gamma\!\left(\frac{1 - w}{2}\right)}
- \log\pi
$$

という驚くほど簡潔な恒等式が成り立つ！

最後に、この $\operatorname{Re}(w) = \frac{3}{2}$ 上の線積分を臨界線 $\operatorname{Re}(w) = \frac{1}{2}$ へ左へ移す。帯領域 $\frac{1}{2} \le \operatorname{Re}(w) \le \frac{3}{2}$ 内にある極は $\Gamma(\frac{1 - w}{2})$ の $\frac{1 - w}{2} = 0 \iff w = 1$（1位の極）のみである！ $w \to 1$ で $\frac{1}{2}\frac{\Gamma'(\frac{1 - w}{2})}{\Gamma(\frac{1 - w}{2})} = \frac{1}{w - 1} + O(1)$ ゆえ、この極における留数は $+\Phi(1 - 1) = +\Phi(0)$ である。さらに左右の水平辺 $[ \frac{1}{2}, \frac{3}{2} ] \pm iT$ 上では <!--ref:stirling-jensen#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-stirling-formula-and-jensen.md#thm-14-1)<!--/ref--> (3) より $\frac{\Gamma'}{\Gamma} \ll \log T$ かつ $\Phi(1 - w) \ll_h (1 + T)^{-2}$ ゆえ $T \to \infty$ で $0$ に消える。

したがって $\operatorname{Re}(w) = \frac{1}{2}$ 上で $w = \frac{1}{2} + it$（$dw = i\,dt$）とおけば、$\Gamma(\bar{z}) = \overline{\Gamma(z)}$ より $\frac{\Gamma'}{\Gamma}(\frac{1}{4} - \frac{it}{2}) = \overline{\frac{\Gamma'}{\Gamma}(\frac{1}{4} + \frac{it}{2})}$ であるから、

$$
\frac{1}{2}\frac{\Gamma'\!\left(\frac{1}{4} + \frac{it}{2}\right)}{\Gamma\!\left(\frac{1}{4} + \frac{it}{2}\right)}
+ \frac{1}{2}\frac{\Gamma'\!\left(\frac{1}{4} - \frac{it}{2}\right)}{\Gamma\!\left(\frac{1}{4} - \frac{it}{2}\right)} - \log\pi
= \operatorname{Re}\frac{\Gamma'}{\Gamma}\!\left(\frac{1}{4} + \frac{it}{2}\right) - \log\pi
$$

となり、求めるヴェイユの明示公式（$\Phi(1)$、$\Phi(0)$、$-\sum_\rho \Phi(\rho)$、およびガンマ積分項）が一点の曇りもなく導かれた！ なお上の証明過程から、(1) において $x > 1/a$（つまり台の下端を $1$ より大きい領域に取る）のときのみならず、任意の $w \in C_c^\infty((0,\infty))$ と $x > 0$ で $x > 1/a$ なら完全な展開式 (1) が成り立ち（一般の $x > 0$ でも左垂線 $-\frac{1}{2}$ の式が成り立つ）、(2) はすべての $h \in \mathcal{D}(\mathbb{R})$ で無条件に成り立つことも同時に確かめられた。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線：ヴェイユの正値性判定法）
<!--ref:distributions-weil#thm-21-3|定理 {n}.3-->[定理 21.3](#thm-21-3)<!--/ref--> (2) はなぜ**一般化リーマン予想（GRH）と現代数論**で特別な地位を占めるのでしょうか？ 関数 $g \in \mathcal{D}(\mathbb{R})$ に対して畳み込み $h(u) := (g \star \widetilde{g})(u) = \int_{-\infty}^\infty g(v)\overline{g(v - u)}\,dv$ を入れると（<!--ex:distributions-weil#exr-21-4|問題 21.4-->[問題 21.4](../exercises/ex21.md#exr-21-4)<!--/ex-->）、臨界線 $s = \frac{1}{2} + it$ 上では $\Phi(\frac{1}{2} + it) = \lvert\widehat{g}(-\frac{t}{2\pi})\rvert^2 \ge 0$ と**非負**になります！ 実はヴェイユは1952年論文で、「リーマン予想 $\iff$ この種の試験関数 $h = g \star \widetilde{g}$ すべてに対して零点和 $\sum_\rho \Phi(\rho)$ が非負になること」という驚くべき同値定式化を与えました。第V部でレヴェント・アルポゲが総定値ユニタリ群上のテータリフトのグラム行列（正定値内積）から非負性を引き出す思想も、まさにこのスペクトル双対性の延長線上にあります。
:::

<a id="fig-21-01"></a>
::: figure fig-21-01 対話型図解 21.1：ヴェイユ型平滑化明示公式の両辺数値一致とスペクトル収束（未実装）
1. ガウス窓または $C_c^\infty$ バンプ窓 $h(u)$ の中心位置 $u_0 = \log x$ と幅 $\sigma$ を操作し、左辺の有限素数冪和 $\sum \frac{\Lambda(n)}{\sqrt{n}}(h(\log n) + h(-\log n))$ と、右辺の有限個（$K$ 個）の非自明零点 $\gamma_1, \dots, \gamma_K$ による和の数値差が急速に縮まる様子を確認しよう。
2. 零点数 $K = 5, 20, 100$ を増やしたとき、平滑化のおかげで打ち切り残余項が $1/\lvert\gamma_K\rvert^N$ 級で崩壊し、<!--ch:perron-distributions-->[第22章](../outline.md#ch-perron-distributions)<!--/ch-->の生の階段 $\psi_0(x)$ の激しいギブズ振動とは別次元の収束を見せることを体感しよう。
:::

---

<a id="sec-21-4"></a>
## §21.4 演習問題

超関数の微分・緩増加空間でのフーリエ変換・そしてヴェイユ型明示公式の美しい対称性を自分の手で確かめよう。解答は各問下の折りたたみ欄を参照せよ（[`ex21.md`](../exercises/ex21.md)）。

1. **問題 21.1（計算・証明｜★★☆）**
   区分的滑らかな関数 $E(x) := \frac{1}{2}e^{-\lvert x\rvert}$ の超関数微分を2階まで計算し、$T_E'' - T_E = -\delta_0$（ヘルムホルツ方程式の基本解＝グリーン関数）が $\mathcal{D}'(\mathbb{R})$ で成り立つことを示せ（<!--ex:distributions-weil#exr-21-1|問題 21.1-->[問題 21.1](../exercises/ex21.md#exr-21-1)<!--/ex-->）。
2. **問題 21.2（計算｜★★☆）**
   $\mathcal{S}'(\mathbb{R})$ における超関数フーリエ変換を用いて、多項式 $x^k$ のフーリエ像 $\widehat{T_{x^k}} = (2\pi i)^{-k}\delta_0^{(k)}$、およびヘヴィサイド階段 $T_H \in \mathcal{S}'(\mathbb{R})$ に対する関係式 $2\pi i y\,\widehat{T_H} = T_1$ を導け（<!--ex:distributions-weil#exr-21-2|問題 21.2-->[問題 21.2](../exercises/ex21.md#exr-21-2)<!--/ex-->）。
3. **問題 21.3（証明・応用｜★★☆）**
   <!--ref:distributions-weil#thm-21-3|定理 {n}.3-->[定理 21.3](#thm-21-3)<!--/ref--> (1) の乗法窓 $w \in C_c^\infty((0,\infty))$ について、実は $ax \le 1$ でも左辺から $\operatorname{Re}(s) = -\frac{1}{2}$ までは無条件で一致することを確かめたうえで、ガウス型試験関数 $h(u) := e^{-a u^2}$（$a > 0$）に対しても（$C_c^\infty(\mathbb{R})$ でなくとも $\Phi(s)$ が垂直方向にガウス急減衰するため）ヴェイユ型明示公式（2）が成り立つことを証明せよ（<!--ex:distributions-weil#exr-21-3|問題 21.3-->[問題 21.3](../exercises/ex21.md#exr-21-3)<!--/ex-->）。
4. **問題 21.4（証明｜★★★）**
   $g \in \mathcal{D}(\mathbb{R})$ に対し畳み込み $h(u) := \int_{-\infty}^\infty g(v)\overline{g(v - u)}\,dv$ を作るとき、$\Phi(\frac{1}{2} + it) = \lvert\widehat{g}(-\frac{t}{2\pi})\rvert^2 \ge 0$ となること、さらにリーマン予想が成り立つと仮定すると零点上の和 $\sum_\rho \Phi(\rho) \ge 0$ が必ず非負になることを確かめよ（<!--ex:distributions-weil#exr-21-4|問題 21.4-->[問題 21.4](../exercises/ex21.md#exr-21-4)<!--/ex-->）。

---

<a id="col-21-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ローラン・シュワルツの超関数とアンドレ・ヴェイユの1952年論文
#### 1. 「ディラックのデルタ関数」に厳密な市民権を与えた夜（1944–1950年）

物理学者**ポール・ディラック**（Paul Dirac）は1920年代の量子力学の計算で「原点で無限大、それ以外で $0$、全積分で $1$」という奇妙な「関数」$\delta(x)$ を自由自在に使いこなしていたが、当時の数学者にとってそれは厳密には存在しない幻であった。これを**試験関数との内積（線形汎関数）**というただ一つの発想の転換で完全に正当化したのが、フランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）である。

1944年末、数日間で超関数の基礎アイディアを一気に掴んだというシュワルツは、1945年に短い報文を発表し、1950–1951年に記念碑的大著『超関数の理論』（*Théorie des distributions*）を刊行、この業績によって1950年のフィールズ賞を受賞した。

#### 2. ヴェイユの1952年論文と数論の「統一場理論」

シュワルツの理論が数学界に広まった直後の1952年、**アンドレ・ヴェイユ**（André Weil）は論文 *Sur les «formules explicites» de la théorie des nombres premiers* を発表した。ヴェイユは、それまでディリクレ指標やデデキント・ゼータ関数ごとに個別のペロン積分と収束の苦労を繰り返していた「明示公式」を、アデールや局所体上の超関数と滑らかな試験関数 $h$ の言葉で書き換えたのである。

それにより、素数冪の和（有限素点 $p$）とガンマ因子 $\Gamma'/\Gamma$ の積分（無限素点 $\infty$）がまったく対等な足し算の相棒として並び、さらに「リーマン予想 $\iff$ 畳み込み試験関数 $h = g \star \widetilde{g}$ に対する超関数汎関数の正定値性」という、現代の幾何学的・保型表現論的アプローチ（<!--ch:main-inequality-->[第44章](../outline.md#ch-main-inequality)<!--/ch-->のグラム行列式の正値性にも響き合う視点）への扉が開かれたのである（[`[IK04]`](../references/bibliography.md#bib-ik04), [`[MV06]`](../references/bibliography.md#bib-mv06) 参照）。
:::
