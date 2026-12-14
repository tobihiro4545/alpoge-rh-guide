# 第<!--chnum:congruence-zeta-->28<!--/chnum-->章 幾何学に宿るもう一つのリーマン予想——合同ゼータ関数と有理点個数の平方根誤差

<!--ch:pnt-->[第25章](./ch25-pnt-and-classical-wall.md)<!--/ch-->で私たちは、古典的な複素解析だけでは$\zeta(s)$の非自明零点を$\operatorname{Re}(s) = \frac{1}{2}$へ押し込められないという壁を見つめた。そこで<!--ch:finite-fields-->[第26章](./ch26-polynomial-rings-and-finite-fields.md)<!--/ch-->で有限体$\mathbb{F}_q$と多項式環$\mathbb{F}_q[T]$の舞台を整え、<!--ch:frobenius-function-field-->[第27章](./ch27-frobenius-and-polynomial-zeta.md)<!--/ch-->で標数$p$に特有の**フロベニウス写像**を導入し、射影直線$\mathbb{P}^1$のゼータ関数が有理式$\frac{1}{(1 - u)(1 - qu)}$へ閉じること（<!--ref:frobenius-function-field#prop-27-2|第{n}章 命題 {n}.2-->[第27章 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->）を確かめた。

しかし射影直線$\mathbb{P}^1$は「誤差ゼロ」の平らな舞台であり、ゼータ関数にも零点が現れない。本物の「平方根スケールの誤差」と「リーマン予想」を幾何学の世界に立ち上げるには、1次元の直線から一歩踏み出し、有限体$\mathbb{F}_q$上の**代数曲線**$C\colon y^2 = f(x)$の有理点を数える必要がある。

では、各拡大体$\mathbb{F}_{q^n}$上の点個数$N_n := \#C(\mathbb{F}_{q^n})$を母関数に束ねた**合同ゼータ関数**$Z(C, u)$を作ると、何が見えるだろうか。驚くべきことに、$Z(C, u)$は分母$(1 - u)(1 - qu)$の上に次数$2g$の整数係数多項式$P(u)$が乗る有理式となり、その逆根$\alpha_1, \dots, \alpha_{2g}$がすべて半径$\sqrt{q}$の円周上に並ぶという**曲線版リーマン予想**が、点個数の誤差評価$\lvert N_n - (q^n + 1)\rvert \le 2g\, q^{n/2}$と完全に同値になる。本章ではまずこの舞台と有理性の帰結・同値性を徹底的に固め、実際の証明（ステパノフ法）を担う<!--ch:hasse-derivatives-->[第29章](../outline.md#ch-hasse-derivatives)<!--/ch-->・<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->への橋を架ける。

---

<a id="sec-28-1"></a>
## §28.1 有限体上の曲線と合同ゼータ関数$Z(C, u)$

::: prereq
### メビウスの反転公式 | <!--ref:arithmetic-abel#thm-1-2|第{n}章 §{n}.2 定理 {n}.2-->[第1章 §1.2 定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref-->
$g(n) = \sum_{d \mid n} f(d) \iff f(n) = \sum_{d \mid n} \mu(d) g(n/d)$の反転公式。

### べき級数の収束半径・正則性と複素指数関数 | <!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-3|定理 {n}.3-->[定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->・<!--ref:complex-powers#def-5-3|定義 {n}.3-->[定義 5.3](./ch05-holomorphic-and-complex-powers.md#def-5-3)<!--/ref-->
コーシー＝アダマールの収束半径公式、収束開円板上での正則性と項別微分、および整関数$\exp(z)$の性質。

### 多項式環の一意分解と有限体$\mathbb{F}_q$の乗法群の巡回性 | <!--ref:finite-fields|第{n}章-->[第26章](./ch26-polynomial-rings-and-finite-fields.md)<!--/ref-->
$\mathbb{F}_q[T]$におけるユークリッド互除法・既約多項式分解の一意性、および有限体$\mathbb{F}_q$の乗法群$\mathbb{F}_q^\times$の巡回性。

### フロベニウス写像と部分体・軌道分解・射影直線のゼータ関数 | <!--ref:frobenius-function-field#def-27-1|第{n}章 定義 {n}.1-->[第27章 定義 27.1](./ch27-frobenius-and-polynomial-zeta.md#def-27-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-27-1|命題 {n}.1-->[命題 27.1](./ch27-frobenius-and-polynomial-zeta.md#prop-27-1)<!--/ref-->・<!--ref:frobenius-function-field#thm-27-1|定理 {n}.1-->[定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-27-2|命題 {n}.2-->[命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->
絶対フロベニウス$\varphi_p$と$\operatorname{Frob}_q(x) = x^q$の全単射性、固定体による$\mathbb{F}_{q^d} \subset \mathbb{F}_{q^n}$の一意特徴づけ、軌道分解、および無限遠点を含めた$Z_{\mathbb{P}^1}(u) = \frac{1}{(1 - u)(1 - qu)}$。
:::

これから私たちが主役として扱うのは、奇素数冪$q$上の曲線$y^2 = f(x)$である。まずは曲線の「滑らかさ（特異点がないこと）」を保証するための代数的条件——$f(X)$が平方因子を持たないこと——を多項式環の微分だけで確かめよう。

実数や複素数上の多項式と違い、標数$p$の体$\mathbb{F}_q$では$pX^{p-1} = 0$のように定数でない多項式の形式導関数が零になることがある。しかし$\mathbb{F}_q$上のフロベニウス写像$\varphi_p$が全単射であるおかげで、形式導関数$f'(X)$だけで平方因子の有無を完全に見抜ける。

<a id="lem-28-1"></a>
> **補題 28.1（無平方多項式の特徴づけとアフィン曲線の非特異性）**
> $q = p^r$を奇素数冪（$p \ge 3$）とし、$f(X) = \sum_{j=0}^d a_j X^j \in \mathbb{F}_q[X]$を次数$d \ge 1$（$a_d \ne 0$）の多項式、$f'(X) := \sum_{j=1}^d j a_j X^{j-1} \in \mathbb{F}_q[X]$をその形式導関数とする。
>
> 1. **無平方性の微分判定**
>    $f(X)$が$\mathbb{F}_q[X]$内で平方因子を持たない（次数$1$以上のどの$h \in \mathbb{F}_q[X]$に対しても$h^2 \nmid f$である）ための必要十分条件は、$\gcd(f, f') = 1$が成り立つことである。
> 2. **任意の拡大体における重根の不在と非特異性**
>    $f(X)$が$\mathbb{F}_q[X]$で無平方ならば、ある$A, B \in \mathbb{F}_q[X]$が存在して$A(X)f(X) + B(X)f'(X) = 1$を満たす。したがって任意の$n \in \mathbb{N}$と任意の$x_0 \in \mathbb{F}_{q^n}$に対して$f(x_0)$と$f'(x_0)$が同時に$0$になることはなく、アフィン曲線$F(x, y) := y^2 - f(x) = 0$上のすべての点$(x_0, y_0) \in \mathbb{F}_{q^n}^2$において偏導関数ベクトルの値$\bigl(-f'(x_0),\, 2y_0\bigr)$は$(0, 0)$でない。

**証明.** **(1)** <!--ref:finite-fields|第{n}章-->[第26章](./ch26-polynomial-rings-and-finite-fields.md)<!--/ref-->の一意分解により、$f(X)$が平方因子を持つならある既約多項式$P(X) \in \mathbb{F}_q[X]$（$\deg P \ge 1$）を用いて$f(X) = P(X)^2 g(X)$と書ける。ライプニッツ則より

$$
f'(X) = 2P(X)P'(X)g(X) + P(X)^2 g'(X)
$$

となるため$P(X) \mid f'(X)$かつ$P(X) \mid f(X)$が成り立ち、$\gcd(f, f')$は定数ではない。

逆に$\gcd(f, f') \ne 1$とし、$f$と$f'$の共通の既約因子$P(X) \in \mathbb{F}_q[X]$（$\deg P \ge 1$）をとる。$f(X) = P(X)g(X)$とおけば$f'(X) = P'(X)g(X) + P(X)g'(X)$が$P(X)$で割り切れるため、$P(X) \mid P'(X)g(X)$を得る。

ここで$\deg P' < \deg P$なので、もし$P'(X) \ne 0$なら既約性より$P(X) \nmid P'(X)$であり、ユークリッドの補題から$P(X) \mid g(X)$、すなわち$P(X)^2 \mid f(X)$となる。一方、万一$P'(X) = 0$が起きたなら、$P(X) = \sum_{k=0}^m b_k X^k$（$b_m \ne 0$）の各非零項の指数$k$は標数$p$の倍数でなければならない。するとすべての指数が$k = p \ell$の形に書け、さらに<!--ref:frobenius-function-field#def-27-1|第{n}章 定義 {n}.1-->[第27章 定義 27.1](./ch27-frobenius-and-polynomial-zeta.md#def-27-1)<!--/ref-->・<!--ref:frobenius-function-field#prop-27-1|命題 {n}.1-->[命題 27.1](./ch27-frobenius-and-polynomial-zeta.md#prop-27-1)<!--/ref-->より絶対フロベニウス$\varphi_p\colon \mathbb{F}_q \to \mathbb{F}_q$（$c \mapsto c^p$）は全単射ゆえ各係数に対し$c_\ell^p = b_{p\ell}$を満たす$c_\ell \in \mathbb{F}_q$がとれる。二項展開の標数$p$における加法性から

$$
P(X) = \sum_{\ell} c_\ell^p X^{p\ell} = \left(\sum_{\ell} c_\ell X^\ell\right)^p
$$

となり、$p \ge 3$ゆえ$P(X)$が既約であることに反する<!--mn:mn-28-1-->。したがっていずれの場合も$P(X)^2 \mid f(X)$が導かれる。

**(2)** $\gcd(f, f') = 1$より、$\mathbb{F}_q[X]$上のユークリッドの互除法から$A(X)f(X) + B(X)f'(X) = 1$を満たす$A, B \in \mathbb{F}_q[X]$が存在する。任意の$x_0 \in \mathbb{F}_{q^n}$を代入すれば$A(x_0)f(x_0) + B(x_0)f'(x_0) = 1 \ne 0$となるため、$f(x_0) = f'(x_0) = 0$は起こり得ない。

さらに点$(x_0, y_0) \in \mathbb{F}_{q^n}^2$が$y_0^2 = f(x_0)$を満たすとき、もし偏導関数値が$(-f'(x_0), 2y_0) = (0, 0)$であったとすると、$q$が奇素数冪であるため$2 \ne 0$から$y_0 = 0$、よって$f(x_0) = y_0^2 = 0$かつ$f'(x_0) = 0$となって矛盾する。$\blacksquare$

::: margin mn-28-1 | 標数$p$の有限体の強み | $P(X)$が既約であることに反する
有限体$\mathbb{F}_q$は「完全体」と呼ばれ、フロベニウス写像$c \mapsto c^p$が必ず全単射になるため、標数$p$でも既約多項式の導関数が恒等的に$0$になる現象は決して起きません。これにより$\mathbb{F}_q[X]$で無平方な多項式$f$は、どの拡大体$\mathbb{F}_{q^n}$へ持ち上げても重根を持たないことが保証されます。
:::

補題 28.1 により、平面上の**アフィン部分**$C^{\mathrm{aff}}(\mathbb{F}_{q^n}) := \{(x, y) \in \mathbb{F}_{q^n}^2 : y^2 = f(x)\}$はどの点でも滑らかである。では、このアフィン点数$N_n^{\mathrm{aff}} := \#C^{\mathrm{aff}}(\mathbb{F}_{q^n})$をそのまま数えてゼータ関数を作ってよいだろうか。

答えは**否**である。すでに射影直線$\mathbb{P}^1$（<!--ref:frobenius-function-field#prop-27-2|第{n}章 命題 {n}.2-->[第27章 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->）で見た通り、アフィン直線$\mathbb{A}^1(\mathbb{F}_{q^n})$の点数$q^n$だけではゼータ関数は$\frac{1}{1 - qu}$に留まり、無限遠点$\infty$を$1$個補って$N_n = q^n + 1$にして初めて$Z_{\mathbb{P}^1}(u) = \frac{1}{(1 - u)(1 - qu)}$と関数等式が整った。曲線$y^2 = f(x)$でも同様に、無限遠点まで含めた「閉じた滑らかな射影曲線」として点数を数えなければ、有理性も関数等式も成り立たない。

ここで**素朴な射影閉包の落とし穴**<!--mn:mn-28-2-->をはっきり見抜いておこう。射影平面$\mathbb{P}^2$の斉次座標$[X : Y : Z]$に$x = X/Z,\ y = Y/Z$を代入し、単純に$Z^d$を掛けて斉次方程式

$$
Y^2 Z^{d - 2} = a_d X^d + a_{d - 1} X^{d - 1} Z + \dots + a_0 Z^d
$$

を作ったとしよう。$d = 3$（楕円曲線）なら無限遠直線$Z = 0$との交点は$[0 : 1 : 0]$の$1$点だけで、チャート$Y = 1$（$\tilde{z} = a_3 \tilde{x}^3 + \dots$）の原点も非特異だからうまくいく。

ところが$d \ge 4$になると事態は一変する。$Z = 0$を代入すると$a_d X^d = 0$よりやはり$[0 : 1 : 0]$の$1$点しか現れないが、チャート$Y = 1$の方程式$\tilde{z}^{d-2} - a_d \tilde{x}^d - \dots = 0$は$d - 2 \ge 2$かつ$d \ge 4$ゆえ原点$(\tilde{x}, \tilde{z}) = (0, 0)$で**$\tilde{x}$偏微分も$\tilde{z}$偏微分も同時に$0$になる特異点**を抱えてしまう！ たとえば$d = 4$の曲線$y^2 = x^4 + 1$では、$x$が無限大へ行くとき$y/x^2 \to +1$と$y/x^2 \to -1$の**$2$本の独立した枝**が存在するはずなのに、素朴な$\mathbb{P}^2$閉包はそれらをたった$1$個の特異点$[0 : 1 : 0]$へ押し潰してしまうのである。

::: margin mn-28-2 | 特異点解消の考え方 | 素朴な射影閉包の落とし穴
$y^2 = x^4 + 1$で$x$を大きくすると$y \approx \pm x^2$となり、$x$の$1$次ではなく$2$次の速さで発散します。$\mathbb{P}^2$の標準斉次化は$x$と$y$を同じ重み$1$で扱うため、$y/x^2$の$2$通りの漸近方向を区別できず一点に潰してしまいます。重みを$y$に対して$m = \lceil d/2\rceil$に引き上げた変換$w = x^{-1},\ z = y x^{-m}$こそが、無限遠の枝をきれいに引き剥がす自然な座標チャートです。
:::

この崩壊を避けるため、私たちは$\mathbb{P}^2$の素朴閉包を使わず、$x \ne 0$の上で貼り合わせた**$2$枚の非特異チャートからなる滑らかな射影モデル**を直接定義する。

<a id="def-28-1"></a>
> **定義 28.1（超楕円曲線の滑らかな射影モデル・種数・有理点個数）**
> $q$を奇素数冪、$f(X) = \sum_{j=0}^d a_j X^j \in \mathbb{F}_q[X]$（$d = \deg f \ge 1,\ a_d \ne 0$）を無平方多項式とする。非負整数$g$および正の整数$m$を
>
> $$
> g := \left\lfloor \frac{d - 1}{2}\right\rfloor \in \mathbb{Z}_{\ge 0}, \qquad
> m := g + 1 = \left\lceil \frac{d}{2}\right\rceil \in \mathbb{N}
> $$
>
> と定め（したがって$d$が奇数なら$2m = d + 1$、$d$が偶数なら$2m = d$である）、$2$枚のチャートを貼り合わせて曲線$C$を構成する。
>
> 1. **アフィンチャート$U_0$と無限遠チャート$U_\infty$**
>    任意の拡大体$\mathbb{F}_{q^n}$（$n \in \mathbb{N}$）に対して、アフィン有理点集合を
>
>    $$
>    C^{\mathrm{aff}}(\mathbb{F}_{q^n}) := \bigl\{(x, y) \in \mathbb{F}_{q^n}^2 : y^2 = f(x)\bigr\}
>    $$
>
>    と定める。一方、変換$w = x^{-1},\ z = y x^{-m}$（逆変換は$x = w^{-1},\ y = z w^{-m}$）に対応して反転多項式を
>
>    $$
>    \widetilde{f}(W) := W^{2m} f(W^{-1}) = \sum_{j=0}^d a_j W^{2m - j} \in \mathbb{F}_q[W]
>    $$
>
>    とおき、無限遠チャート上の集合$U_\infty(\mathbb{F}_{q^n}) := \{(w, z) \in \mathbb{F}_{q^n}^2 : z^2 = \widetilde{f}(w)\}$を考える。$x \ne 0$の点と$w \ne 0$の点は全単射$(x, y) \leftrightarrow (x^{-1}, y x^{-m})$で同一視されるため、$w = 0$に対応する**無限遠点の集合**は
>
>    $$
>    C^\infty(\mathbb{F}_{q^n}) := \bigl\{(0, z) \in \mathbb{F}_{q^n}^2 : z^2 = \widetilde{f}(0)\bigr\}
>    $$
>
>    となる。
> 2. **滑らかな射影モデル上の有理点個数**
>    曲線$C$の$\mathbb{F}_{q^n}$-有理点集合を非交和$C(\mathbb{F}_{q^n}) := C^{\mathrm{aff}}(\mathbb{F}_{q^n}) \sqcup C^\infty(\mathbb{F}_{q^n})$と定め、それぞれの個数を
>
>    $$
>    \begin{aligned}
>    N_n^{\mathrm{aff}} &:= \#C^{\mathrm{aff}}(\mathbb{F}_{q^n}), \\
>    N_n^\infty &:= \#C^\infty(\mathbb{F}_{q^n}), \\
>    N_n &:= \#C(\mathbb{F}_{q^n}) = N_n^{\mathrm{aff}} + N_n^\infty
>    \end{aligned}
>    $$
>
>    と記す。

この定義で導入した非負整数$g = \bigl\lfloor \frac{\deg f - 1}{2} \bigr\rfloor$は、代数曲線論において曲線$C$の**種数**（genus）と呼ばれる量に一致する。その幾何学的根拠は外部の標準的な種数公式（射影直線$\mathbb{P}^1$への$2$重被覆$(x, y) \mapsto x$が、$d = 2g + 1$のとき$f$の根$2g + 1$個と無限遠の計$2g + 2$点、$d = 2g + 2$のとき$f$の根$2g + 2$点で分岐することに対するリーマン＝フルヴィッツの種数公式）にあり、また一般の非特異射影曲線やスキーム論での定式化との対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.3で整理する。

以下では<!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->のチャート貼り合わせが$w = 0$の近傍でも完全に非特異であり、しかも無限遠点数$N_n^\infty$が$d$の偶奇・最高次係数$a_d$・拡大次数$n$だけで美しく決まることを確かめよう。

<a id="prop-28-1"></a>
> **命題 28.1（無限遠チャートの非特異性と無限遠有理点個数$N_n^\infty$の決定）**
> <!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->の曲線$C$に対して、次が成り立つ。
>
> 1. **無限遠チャートの無平方性と非特異性**
>    $w \ne 0$の上で$z^2 = \widetilde{f}(w)$は$y^2 = f(x)$と同値であり、かつ$U_\infty$を定める方程式$\widetilde{F}(w, z) := z^2 - \widetilde{f}(w) = 0$は任意の$n \in \mathbb{N}$とすべての点$(0, z_0) \in C^\infty(\mathbb{F}_{q^n})$において非特異（偏導関数ベクトル$\bigl(-\widetilde{f}'(0),\, 2z_0\bigr) \ne (0, 0)$）である。さらに$\widetilde{f}(W)$自身も$\mathbb{F}_q[W]$で無平方である。
> 2. **無限遠有理点個数$N_n^\infty$の完全分類**
>    すべての$n \in \mathbb{N}$に対して、$N_n^\infty \in \{0, 1, 2\}$は次の通りに定まる：
>    - **$d$が奇数のとき**（$2m = d + 1$）：$N_n^\infty = 1$（点$(0, 0)$ただ$1$個）。
>    - **$d$が偶数かつ$a_d \in (\mathbb{F}_q^\times)^2$のとき**（$2m = d$、$a_d$が$\mathbb{F}_q^\times$の平方元）：$N_n^\infty = 2$。
>    - **$d$が偶数かつ$a_d \notin (\mathbb{F}_q^\times)^2$のとき**（$2m = d$、$a_d$が$\mathbb{F}_q^\times$の非平方元）：
>      $N_n^\infty = 1 + (-1)^n$、すなわち$n$が奇数なら$N_n^\infty = 0$、$n$が偶数なら$N_n^\infty = 2$。

**証明.** **(1)** $w \ne 0$のとき$x = w^{-1},\ y = z w^{-m}$を$y^2 = f(x)$に代入すると$z^2 w^{-2m} = f(w^{-1})$すなわち$z^2 = w^{2m} f(w^{-1}) = \widetilde{f}(w)$となり、逆に$z^2 = \widetilde{f}(w)$に$w = x^{-1},\ z = y x^{-m}$を戻せば$y^2 = f(x)$が復元される。また$\widetilde{f}(W)$の次数は高々$2m$であり、もし$h(W)^2 \mid \widetilde{f}(W)$（$\deg h \ge 1$）があったとすると、$h(W) = W^k h_0(W)$（$h_0(0) \ne 0$）と書いたとき、$W^2 \mid \widetilde{f}(W)$は$d$が偶数のとき$\widetilde{f}(0) = a_d \ne 0$より不可能であり、$d$が奇数のときも$\widetilde{f}(W) = a_d W + a_{d-1}W^2 + \dots$より$\widetilde{f}'(0) = a_d \ne 0$ゆえ不可能である。したがって$k = 0$（$h(0) \ne 0$）でなければならず、$W = X^{-1}$で反転すると$\bigl(X^{\deg h} h(X^{-1})\bigr)^2$が$X^{2m}\widetilde{f}(X^{-1}) = f(X)$を割り切ることになり$f$の無平方性に矛盾する。ゆえに$\widetilde{f}(W)$も無平方であり、<!--ref:congruence-zeta#lem-28-1|補題 {n}.1-->[補題 28.1](#lem-28-1)<!--/ref--> (2)より$U_\infty$も全点で非特異である。

**(2)** $d$が奇数のとき、$2m - d = 1$より$\widetilde{f}(0) = 0$であるから、$z^2 = \widetilde{f}(0) = 0$の解は$z = 0$のみとなり、$N_n^\infty = 1$がすべての$n \ge 1$で成り立つ。

$d$が偶数のとき、$2m - d = 0$より$\widetilde{f}(0) = a_d \in \mathbb{F}_q^\times$であり、方程式$z^2 = a_d$の$\mathbb{F}_{q^n}$上の解の個数は$a_d$が$\mathbb{F}_{q^n}^\times$の平方元であれば$2$個（$\pm z_0$、$q$奇数ゆえ$z_0 \ne -z_0$）、非平方元であれば$0$個となる。ここで<!--ref:finite-fields|第{n}章-->[第26章](./ch26-polynomial-rings-and-finite-fields.md)<!--/ref-->より乗法群$\mathbb{F}_{q^n}^\times$は位数$q^n - 1$（偶数）の巡回群であるため、生成元$\gamma$をとれば$a_d = \gamma^k$が平方元であることは$k$が偶数であることと同値であり、それは$\bigl(\gamma^k\bigr)^{(q^n - 1)/2} = 1$と同値である（非平方元なら$\gamma^{k(q^n - 1)/2} = -1$）。

このべき乗を$\mathbb{F}_q^\times$での値$a_d^{(q - 1)/2} \in \{\pm 1\}$と結びつけるため、指数を等比級数で分解しよう：

$$
\frac{q^n - 1}{2} = \frac{q - 1}{2}\bigl(1 + q + q^2 + \dots + q^{n - 1}\bigr).
$$

よって

$$
a_d^{(q^n - 1)/2} = \Bigl(a_d^{(q - 1)/2}\Bigr)^{1 + q + \dots + q^{n - 1}}
$$

が成り立つ。$q$は奇数なので各$q^j \equiv 1 \pmod 2$であり、項の和は$1 + q + \dots + q^{n - 1} \equiv n \pmod 2$を満たす。したがって$a_d \in (\mathbb{F}_q^\times)^2$なら$a_d^{(q - 1)/2} = 1$ゆえ全$n \ge 1$で$a_d^{(q^n - 1)/2} = 1^n = 1$（すなわち$N_n^\infty = 2$）、一方$a_d \notin (\mathbb{F}_q^\times)^2$なら$a_d^{(q - 1)/2} = -1$ゆえ$a_d^{(q^n - 1)/2} = (-1)^n$（すなわち$N_n^\infty = 1 + (-1)^n$）となる。$\blacksquare$

後の検算でいつでも引き出せるよう、命題 28.1 の結論を表に整理しておこう。

<a id="table-28-1"></a>

| $\deg f = d$ の偶奇 | 最高次係数$a_d$ | $2m$（反転次数） | $\widetilde{f}(0)$ | $N_n^\infty$（$n \in \mathbb{N}$） |
| :--- | :--- | :--- | :--- | :--- |
| 奇数（$d = 2g + 1$） | 任意（$a_d \ne 0$） | $d + 1 = 2g + 2$ | $0$ | 常に$1$ |
| 偶数（$d = 2g + 2$） | $a_d \in (\mathbb{F}_q^\times)^2$ | $d = 2g + 2$ | $a_d$ | 常に$2$ |
| 偶数（$d = 2g + 2$） | $a_d \notin (\mathbb{F}_q^\times)^2$ | $d = 2g + 2$ | $a_d$ | $n$が奇数で$0$、$n$が偶数で$2$ |

いよいよ、小さな具体例で実際に有理点の個数$N_n$を手で数えてみよう。

### 具体例1（種数$g = 0$）：射影直線$\mathbb{P}^1$と$1$次モデル$y^2 = a_1 x + a_0$

まず<!--ref:frobenius-function-field#prop-27-2|第{n}章 命題 {n}.2-->[第27章 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->で扱った射影直線$\mathbb{P}^1$では、$\mathbb{P}^1(\mathbb{F}_{q^n}) = \mathbb{F}_{q^n} \sqcup \{\infty\}$より$N_n = q^n + 1$である。<!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->で$d = 1$（よって$g = \lfloor 0/2\rfloor = 0$）の放物線モデル$y^2 = a_1 x + a_0$（$a_1 \ne 0$）をとると、各$y \in \mathbb{F}_{q^n}$に対して$x = a_1^{-1}(y^2 - a_0)$がただ$1$通り定まるため$N_n^{\mathrm{aff}} = q^n$となり、さらに命題 28.1 より$N_n^\infty = 1$であるから、やはり$N_n = q^n + 1$にぴったり一致する（$d = 2,\ g = 0$の$2$次曲線で$N_n^{\mathrm{aff}}$の増減と$N_n^\infty$が相殺して常に$N_n = q^n + 1$となる機構は<!--ex:congruence-zeta#exr-28-1|問題 {n}.1-->[問題 28.1](../exercises/ex28.md#exr-28-1)<!--/ex-->で確かめる）。

### 具体例2（種数$g = 1$）：$\mathbb{F}_5$上の楕円曲線$E\colon y^2 = x^3 + x + 1$の$N_1$と$N_2$

次に種数$g = 1$の代表例として、$q = 5$上の楕円曲線

$$
E\colon y^2 = f(x), \qquad f(x) := x^3 + x + 1 \in \mathbb{F}_5[x]
$$

上の点個数$N_1 = \#E(\mathbb{F}_5)$と$N_2 = \#E(\mathbb{F}_{25})$を、一般理論の予測を一切使わずに**直接数え上げよう**。まず$f'(x) = 3x^2 + 1$であり、$\mathbb{F}_5[x]$で割り算すると

$$
f(x) - 2x f'(x) = x^3 + x + 1 - 6x^3 - 2x = -x + 1
$$

となる。ここで$f'(1) = 3(1)^2 + 1 = 4 \ne 0$ゆえ$\gcd(f, f') = 1$であり、<!--ref:congruence-zeta#lem-28-1|補題 {n}.1-->[補題 28.1](#lem-28-1)<!--/ref-->より$f$は無平方である。また$d = 3$は奇数なので$g = \lfloor 2/2\rfloor = 1$、<!--ref:congruence-zeta#prop-28-1|命題 {n}.1-->[命題 28.1](#prop-28-1)<!--/ref-->よりすべての$n \ge 1$で$N_n^\infty = 1$である。

**1. $\mathbb{F}_5$上の直接計数（$N_1 = 9$）**

$\mathbb{F}_5 = \{0, 1, 2, 3, 4\}$において平方表を作ると$0^2 = 0,\ (\pm 1)^2 = 1,\ (\pm 2)^2 = 4$であるから、平方元は$\{1, 4\}$、非平方元は$\{2, 3\}$となる。各$x \in \mathbb{F}_5$について$f(x) = x^3 + x + 1 \bmod 5$を計算すると次の表を得る。

<a id="table-28-2"></a>

| $x \in \mathbb{F}_5$ | $x^3 + x + 1 \bmod 5$ | $y^2 = f(x)$の解 | 解の個数 |
| :--- | :--- | :--- | :--- |
| $0$ | $1$ | $y = 1, 4$ | $2$ |
| $1$ | $3$ | なし | $0$ |
| $2$ | $8 + 2 + 1 = 11 \equiv 1$ | $y = 1, 4$ | $2$ |
| $3$ | $27 + 3 + 1 = 31 \equiv 1$ | $y = 1, 4$ | $2$ |
| $4$ | $64 + 4 + 1 = 69 \equiv 4$ | $y = 2, 3$ | $2$ |

アフィン点の合計は$N_1^{\mathrm{aff}} = 2 + 0 + 2 + 2 + 2 = 8$であり、無限遠点$N_1^\infty = 1$を加えて**$N_1 = 9$**を得る。

**2. $\mathbb{F}_{25} = \mathbb{F}_5(u)$（$u^2 = 2$）上の直接計数（$N_2 = 27$）**

続いて$2$次拡大体$\mathbb{F}_{25}$を構成して$N_2$を数えよう。$2 \in \mathbb{F}_5^\times$は非平方元なので$u^2 - 2 \in \mathbb{F}_5[u]$は既約であり、<!--ref:finite-fields|第{n}章-->[第26章](./ch26-polynomial-rings-and-finite-fields.md)<!--/ref-->の構成により$\mathbb{F}_{25} = \{a + bu : a, b \in \mathbb{F}_5\}$（ただし$u^2 = 2$）が体になる。この体の上のフロベニウス写像（<!--ref:frobenius-function-field#def-27-1|第{n}章 定義 {n}.1-->[第27章 定義 27.1](./ch27-frobenius-and-polynomial-zeta.md#def-27-1)<!--/ref-->）は、$u^5 = (u^2)^2 u = 2^2 u = 4u = -u$より

$$
(a + bu)^5 = a^5 + b^5 u^5 = a - bu
$$

と作用する。ここで$\xi = A + Bu \in \mathbb{F}_{25}$の**ノルム**を

$$
\mathrm{N}(\xi) := \xi \cdot \xi^5 = \xi^6 = (A + Bu)(A - Bu) = A^2 - 2B^2 \in \mathbb{F}_5
$$

と定めると、$25$個すべての元に対して「$y^2 = \xi$が解を持つか」を一瞬で見抜く判定法が得られる<!--mn:mn-28-3-->。なぜなら$\xi \in \mathbb{F}_{25}^\times$（位数$24$の巡回群）に対し、$\xi$が$\mathbb{F}_{25}^\times$の平方元であることは$\xi^{12} = 1$と同値であり、$\xi^{12} = (\xi^6)^2 = \bigl(\mathrm{N}(\xi)\bigr)^2$なので、

$$
\xi \in (\mathbb{F}_{25}^\times)^2 \iff \bigl(\mathrm{N}(\xi)\bigr)^2 = 1 \iff \mathrm{N}(\xi) \in \{1, 4\}
$$

となるからだ（逆に$\mathrm{N}(\xi) \in \{2, 3\}$なら解なし）。さらに共役対$x = a \pm bu$に対しては$f(a - bu) = f(a^5 + b^5 u^5) = \bigl(f(a + bu)\bigr)^5$ゆえ$\mathrm{N}\bigl(f(a - bu)\bigr) = \mathrm{N}\bigl(f(a + bu)\bigr)$となり、$b \ne 0$の$20$個の元は$10$組の対で同時に判定できる。

::: margin mn-28-3 | ノルムによる平方判定 | 「$y^2 = \xi$が解を持つか」を一瞬で見抜く判定法
$\mathbb{F}_{25}$のすべての元で直接$2$乗表を作る代わりに、$6$乗で$\mathbb{F}_5$へ降りるノルム$\mathrm{N}(\xi) = A^2 - 2B^2$をとることで、$\mathbb{F}_{25}$での平方判定が$\mathbb{F}_5$での平方判定「$A^2 - 2B^2 \in \{1, 4\}$」へ完全に還元されます。また共役同士$a \pm bu$のノルムが等しいため計算量も半分になります。
:::

まず$x \in \mathbb{F}_5$（$b = 0$の$5$個）では$f(x) \in \{1, 3, 4\} \subset \mathbb{F}_5^\times$であり、任意の$c \in \mathbb{F}_5^\times$は$\mathrm{N}(c) = c^2 \in \{1, 4\}$を満たす（$\mathbb{F}_5$では非平方元だった$3$も$\mathbb{F}_{25}$では$(2u)^2 = 4 \cdot 2 = 3$と平方元になる！）。よって$x \in \mathbb{F}_5$からは各$x$につき$2$個ずつ、計$5 \times 2 = 10$個の点が得られる。

次に$x = a + bu$（$b \ne 0$）について$f(x)$を展開しよう。$(a + bu)^3 = (a^3 + 3ab^2 u^2) + (3a^2 b + b^3 u^2)u = (a^3 + 6ab^2) + b(3a^2 + 2b^2)u$を$\bmod\, 5$で整理すると、

$$
\begin{aligned}
f(a + bu)
&= \bigl(a^3 + a(b^2 + 1) + 1\bigr) \\
&\quad + b(3a^2 + 2b^2 + 1)u
\end{aligned}
$$

となる。$b = \pm 1$（このとき$b^2 = 1$ゆえ実部$A = a^3 + 2a + 1$、虚部係数$B = \pm 3(a^2 + 1)$）と$b = \pm 2$（$b^2 = 4$ゆえ実部$A = a^3 + 1$、虚部係数$B = \pm 2(3a^2 + 9) = \pm(a^2 - 2)$、ただし$\bmod\, 5$で$2(3a^2 + 4) = 6a^2 + 8 \equiv a^2 - 2$）を$\bmod\, 5$で計算すると次の表を得る。

<a id="table-28-3"></a>

| $a \in \mathbb{F}_5$ | $b = \pm 1$ の $A + Bu$ | $\mathrm{N} = A^2 - 2B^2 \bmod 5$ | $b = \pm 2$ の $A + Bu$ | $\mathrm{N} = A^2 - 2B^2 \bmod 5$ |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $1 \pm 3u$ | $1 - 18 \equiv 3$（不可） | $1 \pm 3u$ | $1 - 18 \equiv 3$（不可） |
| $1$ | $4 \pm u$ | $16 - 2 \equiv 4$（可：計$4$点） | $2 \pm 4u$ | $4 - 32 \equiv 2$（不可） |
| $2$ | $3 \pm 0u$ | $9 \equiv 4$（可：計$4$点） | $4 \pm 2u$ | $16 - 8 \equiv 3$（不可） |
| $3$ | $4 \pm 0u$ | $16 \equiv 1$（可：計$4$点） | $3 \pm 2u$ | $9 - 8 \equiv 1$（可：計$4$点） |
| $4$ | $3 \pm u$ | $9 - 2 \equiv 2$（不可） | $0 \pm 4u$ | $0 - 32 \equiv 3$（不可） |

なお<!--ref:frobenius-function-field#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref--> (3), (4)より、表 28.2 で見た通り$f$は$\mathbb{F}_5$に根を持たない$3$次既約多項式であるため$2$次拡大$\mathbb{F}_{25}$にも根を持たず、実際$b \ne 0$で一度も$\mathrm{N} = 0$が現れなかった。表より$b = \pm 1$から$3 \times 4 = 12$点、$b = \pm 2$から$1 \times 4 = 4$点が得られ、$b = 0$の$10$点と合わせて$N_2^{\mathrm{aff}} = 10 + 12 + 4 = 26$となる。無限遠点$N_2^\infty = 1$を加えれば、独立した直接計算によって**$N_2 = 27$**が確定する！

では、このようにして得られる数列$\{N_n\}_{n=1}^\infty$をすべて束ねて複素解析の土俵に載せる装置、すなわち**合同ゼータ関数**を定義しよう。これ以降の解析的な議論では、$u$を複素変数として用いる。

<a id="def-28-2"></a>
> **定義 28.2（合同ゼータ関数$Z(C, u)$）**
> <!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->の曲線$C$およびその有理点個数$N_n = \#C(\mathbb{F}_{q^n})$（$n \in \mathbb{N}$）に対して、複素変数$u$の母関数として**合同ゼータ関数**（congruence zeta function）を
>
> $$
> Z(C, u) := \exp\!\left(\sum_{n=1}^\infty \frac{N_n}{n} u^n\right)
> $$
>
> により定義する。

なぜ$\sum N_n u^n$をそのまま使わず、$\frac{1}{n}$を掛けて$\exp$に載せるのだろうか。その理由は次の補題を見れば一目で分かる。各点$P \in C(\mathbb{F}_{q^n})$に$q$乗フロベニウス写像を繰り返し作用させて「軌道（閉点）」へまとめると、まさに<!--ch:zeta-euler-->[第3章](./ch03-zeta-and-euler-product.md)<!--/ch-->のオイラー積（<!--ref:zeta-euler#thm-3-3|第{n}章 定理 {n}.3-->[第3章 定理 3.3](./ch03-zeta-and-euler-product.md#thm-3-3)<!--/ref-->）や<!--ref:frobenius-function-field#prop-27-2|第{n}章 命題 {n}.2-->[第27章 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->の射影直線の積公式と完全に同じ形の**閉点オイラー積**が現れ、同時に$Z(C, u)$のべき級数展開の係数がすべて**非負整数**になることまで直ちに証明できるのだ。

<a id="lem-28-2"></a>
> **補題 28.2（$Z(C, u)$の収束円板・閉点オイラー積と展開係数の非負整数性）**
> <!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->と<!--ref:congruence-zeta#def-28-2|定義 {n}.2-->[定義 28.2](#def-28-2)<!--/ref-->のもとで、次が成り立つ。
>
> 1. **開円板$D(0, \frac{1}{q})$上の正則性**
>    すべての$n \in \mathbb{N}$に対して自明評価$0 \le N_n \le 2q^n + 2 \le 4q^n$が成り立つ。したがってべき級数$L_C(u) := \sum_{n=1}^\infty \frac{N_n}{n} u^n$の収束半径は少なくとも$\frac{1}{q}$であり、$Z(C, u) = \exp(L_C(u))$は開円板$D(0, \frac{1}{q})$上で正則かつ零点を持たず、$Z(C, 0) = 1$を満たす。
> 2. **フロベニウス軌道分解と閉点オイラー積**
>    $q$乗写像$\Phi_q$（$U_0$上で$(x, y) \mapsto (x^q, y^q)$、$U_\infty$上で$(w, z) \mapsto (w^q, z^q)$）は各$C(\mathbb{F}_{q^n})$上の全単射であり、長さ（最小周期）$d \in \mathbb{N}$の軌道の総数$a_d \in \mathbb{Z}_{\ge 0}$は$d$の倍数である$n$の取り方に依らず一意に定まって
>
>    $$
>    N_n = \sum_{d \mid n} d\, a_d \qquad (\forall n \in \mathbb{N})
>    $$
>
>    を満たす。さらに$\lvert u\rvert < \frac{1}{q}$において、$Z(C, u)$は次の無限積表示を持つ：
>
>    $$
>    Z(C, u) = \prod_{d=1}^\infty (1 - u^d)^{-a_d}.
>    $$
>
>    また、$0 < r < 1/q$となる任意の$r$に対し、閉円板$\overline{D(0, r)}$上で絶対・一様収束する。
> 3. **テイラー係数の非負整数性**
>    $D(0, \frac{1}{q})$上のべき級数展開を$Z(C, u) = \sum_{k=0}^\infty Z_k u^k$とおくと、すべての$k \in \mathbb{Z}_{\ge 0}$に対して$Z_k \in \mathbb{Z}_{\ge 0}$である。

**証明.** **(1)** 各$x \in \mathbb{F}_{q^n}$に対して$y^2 = f(x)$の解$y \in \mathbb{F}_{q^n}$は高々$2$個しか存在しないため、$N_n^{\mathrm{aff}} \le 2q^n$である。<!--ref:congruence-zeta#prop-28-1|命題 {n}.1-->[命題 28.1](#prop-28-1)<!--/ref--> (2)より$N_n^\infty \le 2$ゆえ$0 \le N_n \le 2q^n + 2 \le 4q^n$となる。よって$n \ge 1$に対し$\bigl(\frac{N_n}{n}\bigr)^{1/n} \le 4^{1/n} q \xrightarrow{n\to\infty} q$であり、コーシー＝アダマールの公式（<!--ref:complex-powers#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->）より$L_C(u)$の収束半径は$\frac{1}{q}$以上である。したがって<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->により$L_C(u)$は$D(0, \frac{1}{q})$上正則、整関数$\exp$（<!--ref:complex-powers#def-5-3|第{n}章 定義 {n}.3-->[第5章 定義 5.3](./ch05-holomorphic-and-complex-powers.md#def-5-3)<!--/ref-->）との合成$Z(C, u) = \exp(L_C(u))$も$D(0, \frac{1}{q})$上正則かつ零点を持たず、$Z(C, 0) = \exp(0) = 1$である。

**(2)** 多項式$f, \widetilde{f}$の係数は$\mathbb{F}_q$に属するため、<!--ref:frobenius-function-field#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref--> (1)より係数$a_j$は$a_j^q = a_j$を満たす。また$q$乗写像$\operatorname{Frob}_q$は体準同型であるから、$y^2 = f(x)$なら$(y^q)^2 = (y^2)^q = f(x)^q = f(x^q)$、$z^2 = \widetilde{f}(w)$なら$(z^q)^2 = \widetilde{f}(w^q)$が成り立ち、張り合わせ$w = x^{-1},\ z = y x^{-m}$とも$(w^q, z^q) = \bigl((x^q)^{-1},\, y^q (x^q)^{-m}\bigr)$の形で完全に整合する。さらに<!--ref:frobenius-function-field#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-frobenius-and-polynomial-zeta.md#prop-27-1)<!--/ref-->より各$\mathbb{F}_{q^n}$上の$\operatorname{Frob}_q$は全単射であるため、$\Phi_q$は$C(\mathbb{F}_{q^n})$上の全単射であり、$\Phi_q^n$が恒等写像となる。

いま最小周期$d \in \mathbb{N}$を持つ軌道、すなわち$\Phi_q^d(P) = P$かつ$1 \le k < d$で$\Phi_q^k(P) \ne P$となる$d$点の集合$\{P, \Phi_q(P), \dots, \Phi_q^{d-1}(P)\}$を考えよう。各点$P$の座標が$\mathbb{F}_{q^d}$に属することは$x^q = x$等の固定体特徴づけ（<!--ref:frobenius-function-field#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref--> (1)により$\operatorname{Frob}_{q^d} = \operatorname{Frob}_q^d$の固定体が$\mathbb{F}_{q^d}$である）と整合し、逆に$\Phi_q^n(P) = P$が成り立つのは$n$が最小周期$d$の倍数のときに限る。さらに<!--ref:frobenius-function-field#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-frobenius-and-polynomial-zeta.md#thm-27-1)<!--/ref--> (2)より$\mathbb{F}_{q^d}$は$d \mid n$のとき$\mathbb{F}_{q^n}$のただ$1$つの部分体として含まれるため、最小周期$d$の軌道の個数$a_d \in \mathbb{Z}_{\ge 0}$は$n$に依存しない。有限集合$C(\mathbb{F}_{q^n})$は周期が$n$を割り切る軌道へ互いに素に分割されるから、点の個数を数えて

$$
N_n = \sum_{d \mid n} d\, a_d \qquad (\forall n \in \mathbb{N})
$$

を得る（メビウス反転<!--ref:arithmetic-abel#thm-1-2|第{n}章 定理 {n}.2-->[第1章 定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref-->より$a_d = \frac{1}{d}\sum_{k \mid d}\mu(k) N_{d/k}$とも書け、とくに$d\, a_d \le N_d \le 4q^d$である）。

ここで$\lvert u\rvert < \frac{1}{q}$とおき、正の項和の収束を先に確かめる：

$$
\sum_{d=1}^\infty \sum_{k=1}^\infty \frac{a_d}{k}\lvert u\rvert^{dk}
\le \sum_{n=1}^\infty \left(\sum_{d \mid n} d\, a_d\right)\frac{\lvert u\rvert^n}{n}
= \sum_{n=1}^\infty \frac{N_n}{n}\lvert u\rvert^n < \infty
$$

（$n = dk$と束ねて$a_d / k = (d a_d)/n$を用いた）。よって和の順序交換が正当化され、$L_C(u)$は

$$
L_C(u)
= \sum_{d=1}^\infty a_d \sum_{k=1}^\infty \frac{u^{dk}}{k}
= \sum_{d=1}^\infty a_d \bigl(-\operatorname{Log}(1 - u^d)\bigr)
$$

と変形できる。任意の$r \in (0, \frac{1}{q})$をとり$\lvert u\rvert \le r$とすると、$\lvert u^d\rvert \le r^d < \frac{1}{2}$が有限個の$d$を除いて成り立ち、さらにすべての$d \ge 1$で$\lvert -\operatorname{Log}(1 - u^d)\rvert \le \sum_{k=1}^\infty \frac{r^{dk}}{k} \le \frac{r^d}{1 - r}$であるから、ワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref--> (1)）より部分和$\sum_{d=1}^M a_d \bigl(-\operatorname{Log}(1 - u^d)\bigr)$は$\overline{D(0, r)}$上で$L_C(u)$へ絶対かつ一様に収束する。この部分和の指数は連続写像$\exp$のもとで

$$
\exp\!\left(\sum_{d=1}^M a_d \bigl(-\operatorname{Log}(1 - u^d)\bigr)\right)
= \prod_{d=1}^M (1 - u^d)^{-a_d}
$$

は$\overline{D(0, r)}$上で$Z(C, u) = \exp(L_C(u))$へ一様収束する<!--mn:mn-28-4-->。

::: margin mn-28-4 | 閉点のオイラー積との一致 | は$\overline{D(0, r)}$上で$Z(C, u) = \exp(L_C(u))$へ一様収束する
<!--ref:frobenius-function-field#prop-27-2|第{n}章 命題 {n}.2-->[第27章 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->で見た有理関数体$\mathbb{P}^1$の積表示$\prod_{\mathfrak{p}}(1 - u^{\deg\mathfrak{p}})^{-1}$において、次数$d$の素点$\mathfrak{p}$はまさに長さ$d$のフロベニウス軌道$1$組に対応します。本補題はその構造を任意の曲線$C$へ一般化したものです。
:::

**(3)** (2)の有限積$\Pi_M(u) := \prod_{d=1}^M (1 - u^d)^{-a_d}$は$D(0, 1)$上で正則であり、各因子$(1 - u^d)^{-1} = \sum_{k=0}^\infty u^{dk}$はすべて非負整数係数のべき級数であるから、その有限積$\Pi_M(u) = \sum_{k=0}^\infty c_{M, k} u^k$の係数もすべての$k \ge 0$で$c_{M, k} \in \mathbb{Z}_{\ge 0}$である。いま任意の次数$M \in \mathbb{N}$を固定し、差$L_C(u) - \sum_{d=1}^M a_d (-\operatorname{Log}(1 - u^d))$を見ると、最小次数の項は$u^{M+1}$以上である。ゆえに商

$$
\frac{Z(C, u)}{\Pi_M(u)}
= \exp\!\left(\sum_{d=M+1}^\infty a_d \bigl(-\operatorname{Log}(1 - u^d)\bigr)\right)
= 1 + O\bigl(u^{M+1}\bigr)
$$

の$u^0, u^1, \dots, u^M$の係数は$1, 0, \dots, 0$となる。したがって<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref--> (3)の係数の一意性により、$0 \le k \le M$に対して$Z_k = c_{M, k} \in \mathbb{Z}_{\ge 0}$が成り立つ。$M$は任意ゆえ、すべての$k \in \mathbb{Z}_{\ge 0}$で$Z_k \in \mathbb{Z}_{\ge 0}$である。$\blacksquare$


---

<a id="sec-28-2"></a>
## §28.2 ヴェイユの定理（有理性・関数等式）と分子多項式$P(u)$の構造

::: prereq
### 正則関数の微分法則・項別微分と係数の一意性 | <!--ref:complex-powers#def-5-2|第{n}章 §{n}.1 定義 {n}.2-->[第5章 §5.1 定義 5.2](./ch05-holomorphic-and-complex-powers.md#def-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-3|§{n}.3 定理 {n}.3-->[§5.3 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->
積・合成の微分法則と、べき級数展開におけるテイラー係数の一意性。

### ローラン展開の一意性と代数学の基本定理 | <!--ref:residues#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-laurent-series-and-residues.md#thm-8-1)<!--/ref-->・<!--ref:argument-products#thm-9-2|第{n}章 §{n}.3 定理 {n}.2-->[第9章 §9.3 定理 9.2](./ch09-argument-principle-and-rouche.md#thm-9-2)<!--/ref-->
円環領域上のローラン係数の一意性と、複素多項式の根分解。

### リーマンの対称形関数等式と射影直線のゼータ関数 | <!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->・<!--ref:frobenius-function-field#prop-27-2|第{n}章 命題 {n}.2-->[第27章 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->
$\xi(s) = \xi(1 - s)$の鏡像対称性と、$Z_{\mathbb{P}^1}(u) = \frac{1}{(1 - u)(1 - qu)}$の明示式。

### 滑らかな射影モデル・合同ゼータ関数と閉点展開の整数性 | <!--ref:congruence-zeta#def-28-1|§{n}.1 定義 {n}.1-->[§28.1 定義 28.1](#def-28-1)<!--/ref-->・<!--ref:congruence-zeta#def-28-2|定義 {n}.2-->[定義 28.2](#def-28-2)<!--/ref-->・<!--ref:congruence-zeta#lem-28-2|補題 {n}.2-->[補題 28.2](#lem-28-2)<!--/ref-->
$Z(C, u)$の$D(0, \frac{1}{q})$上での正則性、$Z(C, 0) = 1$、およびべき級数係数の整数性。
:::

無限級数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$は複素平面へ延長されたあとも複雑な超越関数であり続け、無限個の非自明零点を抱えていた（<!--ch:zeros-->[第16章](./ch16-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）。ところが有限体上の曲線$C/\mathbb{F}_q$の合同ゼータ関数$Z(C, u)$は、どれほど無限個の情報$\{N_n\}_{n=1}^\infty$を詰め込んでも、なんと**$u$の簡単な有理関数**へと折り畳まれてしまう。

まず最も単純な種数$g = 0$の射影直線$\mathbb{P}^1$（すべての$n \in \mathbb{N}$で$N_n = q^n + 1$）で確かめてみよう。$\lvert u\rvert < \frac{1}{q}$のとき、幾何級数の積分形$-\operatorname{Log}(1 - w) = \sum_{n=1}^\infty \frac{w^n}{n}$（$\lvert w\rvert < 1$）を用いると、

$$
\begin{aligned}
\sum_{n=1}^\infty \frac{q^n + 1}{n} u^n
&= \sum_{n=1}^\infty \frac{u^n}{n} + \sum_{n=1}^\infty \frac{(qu)^n}{n} \\
&= -\operatorname{Log}(1 - u) - \operatorname{Log}(1 - qu)
\end{aligned}
$$

となるため、指数をとれば<!--ref:frobenius-function-field#prop-27-2|第{n}章 命題 {n}.2-->[第27章 命題 27.2](./ch27-frobenius-and-polynomial-zeta.md#prop-27-2)<!--/ref-->で得た式

$$
Z(\mathbb{P}^1, u) = \frac{1}{(1 - u)(1 - qu)}
$$

が直ちに再現される。しかもこの有理式に$u \mapsto \frac{1}{qu}$を代入すると、

$$
\begin{aligned}
Z\!\left(\mathbb{P}^1, \frac{1}{qu}\right)
&= \frac{1}{\left(1 - \dfrac{1}{qu}\right)\left(1 - \dfrac{1}{u}\right)} \\
&= \frac{q u^2}{(qu - 1)(u - 1)} = q u^2 Z(\mathbb{P}^1, u)
\end{aligned}
$$

という美しい対称関係が成り立つ！ もし$u = q^{-s}$と置けば、変換$u \mapsto \frac{1}{qu}$は$q^{-s} \mapsto q^{s - 1}$すなわち$s \mapsto 1 - s$の鏡像反転（<!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->）にほかならない。

一般の種数$g \ge 0$を持つ曲線$C/\mathbb{F}_q$では、この有理性と関数等式が「リーマン＝ロッホの定理」という代数曲線の基本定理を用いて証明される。本書では代数幾何の標準定理を迂回し、**セーレン・ハーヴェ・ハンセン**（Søren Have Hansen）の解説書 *Rational Points on Curves over Finite Fields* の Theorem 2.4（[`[Han96]`](../references/bibliography.md#bib-han96)）から、次の**2つの事実のみ**を明確な出典付きの大定理として引用する。

1. **有理性**
   種数$g \in \mathbb{Z}_{\ge 0}$の有限体$\mathbb{F}_q$上の滑らかな射影曲線$C$（とくに<!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->のモデル、$g = \lfloor(\deg f - 1)/2\rfloor$）に対して、ある多項式$P(u) \in \mathbb{C}[u]$が存在し、$D(0, \frac{1}{q})$上で

   $$
   Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}
   $$

   が成り立つ（これにより$Z(C, u)$は$\mathbb{C}$全体上の有理関数へ有理型接続される）。
2. **関数等式**
   有理関数としての恒等式

   $$
   Z\!\left(C, \frac{1}{qu}\right) = q^{1 - g} u^{2 - 2g} Z(C, u)
   $$

   が成り立つ。

ここで注目してほしいのは、ハンセンの定理（[`[Han96]`](../references/bibliography.md#bib-han96)）から借りるのはこの「有理式に書けること」と「関数等式の形」の$2$点だけだという点である。分子$P(u)$の次数がちょうど$2g$であること、係数がすべて整数であること、逆根が積$q$の対になること、そして$N_n$と$P(u)$の係数を結ぶニュートンの恒等式は、すべて**今私たちが手元に持っている複素解析と代数の道具だけで1行も省かず完全証明できる**<!--mn:mn-28-5-->。

::: margin mn-28-5 | 引用範囲と本編の完全証明の切り分け | 1行も省かず完全証明できる
種数$g$の曲線に対する有理性と関数等式の証明自体は、因子類群とリーマン＝ロッホの定理を用いるため[`[Han96]`](../references/bibliography.md#bib-han96)のTheorem 2.4に委ねます。一方、そこから先の分子多項式$P(u)$の次数決定・整数係数性・逆根の対構造・ニュートンの恒等式（そして次節の曲線版リーマン予想との同値性）は、本書第I〜II部の初等的な複素解析だけで自己完結に証明します。
:::

<a id="thm-28-1"></a>
> **定理 28.1（【引用＋証明】分子多項式$P(u)$の次数・整数係数・逆根の対とニュートンの恒等式）**
> <!--ref:congruence-zeta#def-28-1|定義 {n}.1-->[定義 28.1](#def-28-1)<!--/ref-->の種数$g \in \mathbb{Z}_{\ge 0}$の曲線$C/\mathbb{F}_q$に対し、Hansen [`[Han96]`](../references/bibliography.md#bib-han96) Theorem 2.4 の有理性$Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}$および関数等式$Z\bigl(C, \frac{1}{qu}\bigr) = q^{1 - g} u^{2 - 2g} Z(C, u)$（これら2性質のみ引用）を前提とすると、分子多項式$P(u)$および点個数$N_n$について次のすべてが成り立つ。
>
> 1. **次数・最高次係数・係数の鏡像対称性**
>    $P(u) = \sum_{k=0}^{2g} c_k u^k$は次数ちょうど$2g$の多項式であり、定数項$c_0 = P(0) = 1$、最高次係数$c_{2g} = q^g$を満たす。さらにすべての$u \in \mathbb{C} \setminus \{0\}$で多項式関数等式
>
>    $$
>    P(u) = q^g u^{2g} P\!\left(\frac{1}{qu}\right)
>    $$
>
>    が成り立ち、係数は対称関係
>
>    $$
>    c_{2g - k} = q^{g - k} c_k \qquad (0 \le k \le 2g)
>    $$
>
>    を満たす。とくに$g = 0$のときは$P(u) = 1$に確定する。
> 2. **整数係数性**
>    すべての$0 \le k \le 2g$に対して$c_k \in \mathbb{Z}$、すなわち$P(u) \in \mathbb{Z}[u]$である。
> 3. **逆根分解と逆根の対**
>    $g \ge 1$のとき、$P(u)$は$0$でない複素数$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}^\times$（重複を許し、$P(u)$の**逆根**という）を用いて
>
>    $$
>    P(u) = \prod_{j=1}^{2g} (1 - \alpha_j u)
>    $$
>
>    と因数分解され、$\prod_{j=1}^{2g}\alpha_j = q^g$が成り立つ（$g = 0$のときは空積$1$）。さらに$2g$個の逆根は（重複度を含めて）$\alpha_k \alpha_{g+k} = q$（$1 \le k \le g$）を満たす$g$組の対へ並べ替えることができ、$P(u) \in \mathbb{Z}[u]$より複素共役$\alpha \mapsto \overline{\alpha}$に関しても重複度込みで閉じている。
> 4. **点個数公式とニュートンの恒等式**
>    すべての$n \in \mathbb{N}$に対して
>
>    $$
>    N_n = q^n + 1 - \sum_{j=1}^{2g} \alpha_j^n
>    $$
>    が成り立つ（$g = 0$のときは空和を$0$として$N_n = q^n + 1$）。またべき和$S_n := \sum_{j=1}^{2g} \alpha_j^n = (q^n + 1) - N_n$とおくと、$m > 2g$に対して$c_m := 0$と規約することで、すべての$m \in \mathbb{N}$に対して**ニュートンの恒等式**（Newton's identities）
>
>    $$
>    S_m + \sum_{k=1}^{m - 1} c_k S_{m - k} + m c_m = 0
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:congruence-zeta#lem-28-2|補題 {n}.2-->[補題 28.2](#lem-28-2)<!--/ref--> (1)より$Z(C, 0) = 1$であるから、有理性表示に$u = 0$を代入して$c_0 = P(0) = (1 - 0)(1 - 0)Z(C, 0) = 1$を得る。

次に関数等式$Z\bigl(C, \frac{1}{qu}\bigr) = q^{1 - g} u^{2 - 2g} Z(C, u)$に有理性表示を代入しよう。$u \notin \{0, 1, \frac{1}{q}\}$に対して左辺の分母は

$$
\left(1 - \frac{1}{qu}\right)\left(1 - \frac{1}{u}\right)
= \frac{(qu - 1)(u - 1)}{q u^2}
= \frac{(1 - u)(1 - qu)}{q u^2}
$$

となるため、有理関数の等式

$$
\frac{q u^2 P\bigl(\frac{1}{qu}\bigr)}{(1 - u)(1 - qu)}
= q^{1 - g} u^{2 - 2g} \frac{P(u)}{(1 - u)(1 - qu)}
$$

を得る。両辺に$(1 - u)(1 - qu)q^{g - 1} u^{2g - 2}$を掛ければ、$\mathbb{C} \setminus \{0, 1, \frac{1}{q}\}$上で$P(u) = q^g u^{2g} P\bigl(\frac{1}{qu}\bigr)$が成り立ち、両辺は$\mathbb{C} \setminus \{0\}$上で正則（連続）なので、すべての$u \in \mathbb{C} \setminus \{0\}$で

$$
P(u) = q^g u^{2g} P\!\left(\frac{1}{qu}\right)
$$

が成立する。

ここで$D := \deg P \ge 0$とおき、$P(u) = \sum_{k=0}^D c_k u^k$（$c_D \ne 0,\ c_0 = 1$）を代入すると、すべての$u \in \mathbb{C} \setminus \{0\}$に対して

$$
\sum_{k=0}^D c_k u^k
= \sum_{k=0}^D c_k q^{g - k} u^{2g - k}
$$

となる。両辺の$u$のべきは有界個（有限和）であり、右辺には$k = 0$の項として$c_0 q^g u^{2g} = q^g u^{2g}$（係数$q^g \ne 0$）がただ$1$つ現れる。円環$\mathbb{C} \setminus \{0\}$上のローラン展開の一意性（<!--ref:residues#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-laurent-series-and-residues.md#thm-8-1)<!--/ref--> (3)、あるいは両辺に$u^D$を掛けた多項式の係数比較）により、右辺に負べき（$2g - k < 0$）が残らないことと最高次数の比較から**$D = 2g$**が確定する！ さらに$u^{2g - k}$の係数を比較すれば、すべての$0 \le k \le 2g$で$c_{2g - k} = q^{g - k} c_k$、とくに$k = 0$で$c_{2g} = q^g$を得る。よって$g = 0$では$D = 0$かつ$P(0) = 1$より$P(u) = 1$である。

**(2)** <!--ref:congruence-zeta#lem-28-2|補題 {n}.2-->[補題 28.2](#lem-28-2)<!--/ref--> (3)より、$D(0, \frac{1}{q})$上で$Z(C, u) = \sum_{k=0}^\infty Z_k u^k$（$Z_k \in \mathbb{Z}_{\ge 0}$）と展開できる。したがって同じ円板$D(0, \frac{1}{q})$上で

$$
\begin{aligned}
\sum_{k=0}^{2g} c_k u^k
&= (1 - u)(1 - qu)\sum_{k=0}^\infty Z_k u^k \\
&= \bigl(1 - (q + 1)u + q u^2\bigr)\sum_{k=0}^\infty Z_k u^k
\end{aligned}
$$

が成り立つ。$Z_{-1} := 0,\ Z_{-2} := 0$と規約して右辺を$u^k$ごとに整理し、<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref--> (3)のべき級数係数の一意性を適用すれば、各$0 \le k \le 2g$に対して

$$
c_k = Z_k - (q + 1)Z_{k - 1} + q Z_{k - 2} \in \mathbb{Z}
$$

となり、$P(u) \in \mathbb{Z}[u]$が証明される。

**(3)** $g \ge 1$とする。相反多項式

$$
Q(T) := T^{2g} P\!\left(\frac{1}{T}\right) = T^{2g} + c_1 T^{2g - 1} + \dots + c_{2g} \in \mathbb{Z}[T]
$$

は$2g$次のモニック多項式である。代数学の基本定理（<!--ref:argument-products#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-argument-principle-and-rouche.md#thm-9-2)<!--/ref-->の応用）と因数定理を帰納的に適用すれば、複素数$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}$を用いて$Q(T) = \prod_{j=1}^{2g}(T - \alpha_j)$と因数分解できる。ここで$Q(0) = c_{2g} = q^g \ne 0$なのでどの$\alpha_j$も$0$ではなく、定数項の比較から$\prod_{j=1}^{2g}(-\alpha_j) = \prod_{j=1}^{2g}\alpha_j = q^g$となる（$2g$は偶数）。$T = \frac{1}{u}$を代入して$u^{2g}$を掛ければ、$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$が得られる。

次に(1)の多項式関数等式$P(u) = q^g u^{2g} P\bigl(\frac{1}{qu}\bigr)$へ$u = \frac{1}{T}$を代入すると、すべての$T \in \mathbb{C} \setminus \{0\}$（連続性より$T = 0$も含む$\mathbb{C}$全体）で

$$
\begin{aligned}
Q(T)
&= q^g P\!\left(\frac{T}{q}\right) \\
&= q^g \prod_{j=1}^{2g} \left(1 - \frac{\alpha_j T}{q}\right) \\
&= q^g \left(\prod_{j=1}^{2g} \left(-\frac{\alpha_j}{q}\right)\right) \prod_{j=1}^{2g} \left(T - \frac{q}{\alpha_j}\right) \\
&= \prod_{j=1}^{2g} \left(T - \frac{q}{\alpha_j}\right)
\end{aligned}
$$

が成り立つ（$(-1)^{2g} = 1$と$\prod_{j=1}^{2g}\alpha_j = q^g$より、先頭係数は$q^g \cdot q^g / q^{2g} = 1$となる）。一意分解より、任意の$\alpha \in \mathbb{C}^\times$の$Q(T)$における重複度は$q/\alpha$の重複度に等しい。

ここで対合$\alpha \mapsto q/\alpha$の固定点は$\alpha^2 = q$すなわち$\alpha = \pm\sqrt{q}$だけである。$\pm\sqrt{q}$以外の根は互いに異なる対$\{\alpha, q/\alpha\}$（積$q$）として偶数個まとまるため、残る$+\sqrt{q}$の重複度$m_+$と$-\sqrt{q}$の重複度$m_-$の和$m_+ + m_-$は必ず偶数である。さらに全根の積$q^g > 0$は、$\{\alpha, q/\alpha\}$対の積が$q$、$(+\sqrt{q})^{m_+}(-\sqrt{q})^{m_-} = (-1)^{m_-} q^{(m_+ + m_-)/2}$となることから$(-1)^{m_-} > 0$を強制し、$m_-$が偶数（したがって$m_+$も偶数）と確定する<!--mn:mn-28-6-->。よって$+\sqrt{q}$同士、$-\sqrt{q}$同士もそれぞれ対に組めるため、すべての根を$\alpha_k \alpha_{g+k} = q$（$1 \le k \le g$）なる$g$組の対へ分割できる。また$Q(T) \in \mathbb{R}[T]$より$Q(\overline{T}) = \overline{Q(T)}$であるから、$\alpha$と$\overline{\alpha}$の重複度も等しい。

::: margin mn-28-6 | 自己双対根の重複度が偶数になる理由 | $m_-$が偶数（したがって$m_+$も偶数）と確定する
関数等式の符号がもしマイナスになるような仮想的多項式では$+\sqrt{q}$と$-\sqrt{q}$が奇数個ずつ残ることがあり得ますが、今は$P(0) = 1$かつ$c_{2g} = +q^g > 0$（$\prod_{j=1}^{2g}\alpha_j = +q^g$）が確定しているため、積の符号から$-\sqrt{q}$の個数$m_-$の偶奇が自動的に偶数へ縛られます。
:::

**(4)** 正の半径$r_0 \in (0, \frac{1}{q})$を、すべての$1 \le j \le 2g$で$r_0 \lvert\alpha_j\rvert < 1$となるようにとる（$g = 0$のときは$r_0 := \frac{1}{2q}$）。$D(0, r_0)$上で<!--ref:congruence-zeta#def-28-2|定義 {n}.2-->[定義 28.2](#def-28-2)<!--/ref-->の$Z(C, u) = \exp(L_C(u))$を<!--ref:complex-powers#def-5-2|第{n}章 定義 {n}.2-->[第5章 定義 5.2](./ch05-holomorphic-and-complex-powers.md#def-5-2)<!--/ref-->と<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->で微分すると$Z'(C, u) = L_C'(u)Z(C, u)$、したがって

$$
u \frac{Z'(C, u)}{Z(C, u)} = u L_C'(u) = \sum_{n=1}^\infty N_n u^n
$$

となる。一方、同じ$D(0, r_0)$上で有理式表示$Z(C, u) = (1 - u)^{-1}(1 - qu)^{-1}\prod_{j=1}^{2g}(1 - \alpha_j u)$の対数微分を積の微分法則で展開すると、各因子$(1 - \beta u)$について$\frac{\frac{d}{du}(1 - \beta u)}{1 - \beta u} = \frac{-\beta}{1 - \beta u}$となるから、

$$
\begin{aligned}
u \frac{Z'(C, u)}{Z(C, u)}
&= \frac{u}{1 - u} + \frac{qu}{1 - qu} - \sum_{j=1}^{2g} \frac{\alpha_j u}{1 - \alpha_j u} \\
&= \sum_{n=1}^\infty u^n + \sum_{n=1}^\infty q^n u^n - \sum_{j=1}^{2g}\sum_{n=1}^\infty \alpha_j^n u^n \\
&= \sum_{n=1}^\infty \left(q^n + 1 - \sum_{j=1}^{2g}\alpha_j^n\right)u^n
\end{aligned}
$$

を得る（有限個の絶対収束級数の和ゆえ並べ替えは自由である）。<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref--> (3)で$u^n$の係数を比較すれば、すべての$n \in \mathbb{N}$で$N_n = q^n + 1 - \sum_{j=1}^{2g}\alpha_j^n$が成立する。

さらに$S_n := \sum_{j=1}^{2g}\alpha_j^n = (q^n + 1) - N_n$とおくと、上の式のうち多項式$P(u)$だけを取り出した対数微分は$D(0, r_0)$上で

$$
-u \frac{P'(u)}{P(u)} = \sum_{j=1}^{2g} \frac{\alpha_j u}{1 - \alpha_j u} = \sum_{n=1}^\infty S_n u^n
$$

に等しい。両辺に$P(u) = \sum_{k=0}^{2g} c_k u^k$（$c_0 = 1$、$k > 2g$は$c_k := 0$）を掛けて左辺を$-u P'(u) = -\sum_{m=1}^{2g} m c_m u^m$と書けば、

$$
-\sum_{m=1}^\infty m c_m u^m
= \left(\sum_{k=0}^\infty c_k u^k\right)\left(\sum_{n=1}^\infty S_n u^n\right)
= \sum_{m=1}^\infty \left(\sum_{k=0}^{m - 1} c_k S_{m - k}\right) u^m
$$

となる（$D(0, r_0)$上の多項式と絶対収束べき級数の積）。各$m \in \mathbb{N}$に対して$u^m$の係数を比較して移項すれば、$c_0 = 1$ゆえ$S_m + \sum_{k=1}^{m - 1} c_k S_{m - k} + m c_m = 0$がすべての$m \in \mathbb{N}$で得られる。$\blacksquare$

ここで定理 28.1 の驚くべき威力を、前節で苦労して直接数えた$\mathbb{F}_5$上の楕円曲線$E\colon y^2 = x^3 + x + 1$（$q = 5,\ g = 1$）で確かめてみよう！

表 28.2 で数えたのは最初の体$\mathbb{F}_5$上の点数**$N_1 = 9$だけ**である。定理 28.1 (1), (4)によれば、$g = 1$のとき分子多項式は$2$次式$P(u) = 1 + c_1 u + 5u^2$の形に限られ、$S_1 = (5 + 1) - N_1 = 6 - 9 = -3$および$m = 1$のニュートンの恒等式$S_1 + c_1 = 0$から$c_1 = 3$が瞬時に定まる。よって

$$
P(u) = 1 + 3u + 5u^2, \qquad Z(E, u) = \frac{1 + 3u + 5u^2}{(1 - u)(1 - 5u)}
$$

となる。では、この$P(u)$だけから$N_2$を**再計算**するとどうなるだろうか。ニュートンの恒等式を$m = 2$（$S_2 + c_1 S_1 + 2 c_2 = 0$）で用いると、

$$
\begin{aligned}
S_2 &= -c_1 S_1 - 2 c_2 = -3(-3) - 2(5) = -1, \\
N_2 &= (5^2 + 1) - S_2 = 26 - (-1) = 27
\end{aligned}
$$

となり、前節で$\mathbb{F}_{25} = \mathbb{F}_5(u)$の$25$個の元をノルムで$1$つずつ数え上げて得た**$N_2 = 27$と完全に一致する**<!--mn:mn-28-7-->！ それだけではない。$m = 3$では$c_3 = 0$だから$S_3 + 3 S_2 + 5 S_1 = 0$となり、$S_3 = -3(-1) - 5(-3) = 18$から計算一切なしで$N_3 = (5^3 + 1) - 18 = 108$まで予言できるのである。

::: margin mn-28-7 | 「$N_1$だけで$N_2, N_3, \dots$が決まる」驚異 | 前節で$\mathbb{F}_{25} = \mathbb{F}_5(u)$の$25$個の元をノルムで$1$つずつ数え上げて得た**$N_2 = 27$と完全に一致する**
種数$g = 1$の楕円曲線では、未知数が$c_1$の$1$個しかないため、$\mathbb{F}_q$上の点数$N_1$を$1$回調べただけで$P(u)$が完全に定まり、すべての$n \ge 2$の点個数$N_n$まで自動的に決定されてしまいます。一般の種数$g$でも、$N_1, N_2, \dots, N_g$という最初の$g$個を数えれば$c_1, \dots, c_g$がすべて決まり、残りの係数$c_{g+1}, \dots, c_{2g}$は対称性$c_{2g-k} = q^{g-k}c_k$から決まるため、無限列$\{N_n\}_{n=1}^\infty$全体が最初の$g$項だけで完全にロックされます（<!--ex:congruence-zeta#exr-28-3|問題 {n}.3-->[問題 28.3](../exercises/ex28.md#exr-28-3)<!--/ex-->）。
:::

さらに、この楕円曲線$E$の相反多項式$Q(T) = T^2 + 3T + 5 = 0$の根（逆根）を解の公式で求めると、

$$
\alpha_{1, 2} = \frac{-3 \pm \sqrt{9 - 20}}{2} = \frac{-3 \pm i\sqrt{11}}{2}
$$

となり、その絶対値は

$$
\lvert\alpha_1\rvert = \lvert\alpha_2\rvert = \sqrt{\frac{(-3)^2 + 11}{4}} = \sqrt{\frac{20}{4}} = \sqrt{5} = \sqrt{q}
$$

と、ぴったり$\sqrt{5}$になっている！ なぜこの絶対値が偶然ではなく、あらゆる有限体上の曲線に宿る「リーマン予想」の現れなのかを次節で解き明かそう。


---

<a id="sec-28-3"></a>
## §28.3 「点個数の平方根誤差 $\iff$ 曲線版リーマン予想」の同値証明

::: prereq
### べき級数の収束半径と開円板上の正則性 | <!--ref:complex-powers#thm-5-2|第{n}章 §{n}.3 定理 {n}.2-->[第5章 §5.3 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->・<!--ref:complex-powers#thm-5-3|定理 {n}.3-->[定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->
コーシー＝アダマールの収束半径判定と、収束開円板内部での正則性。

### 一致の定理・極での発散と対数微分の留数 | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->・<!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:argument-products#lem-9-1|第{n}章 §{n}.1 補題 {n}.1-->[第9章 §9.1 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->
領域上の正則関数の一致の定理、極における$\lvert f(z)\rvert \to +\infty$、および穿孔領域の連結性と$f'/f$の留数。

### リーマン予想と素数計数の平方根誤差の同値性 | <!--ref:zeros#def-16-3|第{n}章 §{n}.4 定義 {n}.3-->[第16章 §16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->・<!--ref:pnt#thm-25-3|第{n}章 §{n}.3 定理 {n}.3-->[第25章 §25.3 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->
$\zeta(s)$の非自明零点が$\operatorname{Re}(\rho) = \frac{1}{2}$に並ぶことと$\psi(x) - x = O_\varepsilon(x^{1/2 + \varepsilon})$の対応。

### 合同ゼータ関数の分子多項式$P(u)$と点個数公式 | <!--ref:congruence-zeta#thm-28-1|§{n}.2 定理 {n}.1-->[§28.2 定理 28.1](#thm-28-1)<!--/ref-->
$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$、逆根の対$\alpha_k \alpha_{g+k} = q$、および$N_n = q^n + 1 - \sum_{j=1}^{2g}\alpha_j^n$。
:::

なぜ前節の最後で確認した等式「$\lvert\alpha_j\rvert = \sqrt{q}$」が、幾何学の世界に現れたもう一つのリーマン予想と呼ばれるのだろうか。その正体は、変数$u$を複素変数$s = \sigma + it \in \mathbb{C}$へ$u = q^{-s} := e^{-s\log q}$で翻訳し、

$$
\zeta_C(s) := Z(C, q^{-s}) = \frac{P(q^{-s})}{(1 - q^{-s})(1 - q^{1 - s})}
$$

と書き直すだけで鮮やかに浮かび上がる。

まず分母$(1 - q^{-s})(1 - q^{1 - s})$が零になる点（$\zeta_C(s)$の極の候補）は、$q^s = 1$（すなわち$\operatorname{Re}(s) = 0$）と$q^{1 - s} = 1$（すなわち$\operatorname{Re}(s) = 1$）である。これはリーマンゼータ関数$\zeta(s)$が$s = 1$に極を持ち、関数等式によって$s = 0$と鏡像をなすことに対応している（しかも$q^{-s}$は虚軸方向に周期$\frac{2\pi i}{\log q}$を持つため、$\operatorname{Re}(s) = 0, 1$上に等間隔に極が並ぶ）。そして<!--ref:congruence-zeta#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (1)の多項式関数等式と合わせて、関数等式$Z\bigl(C, \frac{1}{qu}\bigr) = q^{1 - g} u^{2 - 2g} Z(C, u)$は、$s \leftrightarrow 1 - s$の対称性にぴったり一致する（<!--ex:congruence-zeta#exr-28-4|問題 {n}.4-->[問題 28.4](../exercises/ex28.md#exr-28-4)<!--/ex-->）。

次に分子$P(q^{-s}) = \prod_{j=1}^{2g}(1 - \alpha_j q^{-s})$の零点を見よう。ある複素数$s_0$で$1 - \alpha_j q^{-s_0} = 0$、すなわち$q^{s_0} = \alpha_j$となるとき、両辺の絶対値をとると

$$
q^{\operatorname{Re}(s_0)} = \lvert\alpha_j\rvert
\iff \operatorname{Re}(s_0) = \frac{\log\lvert\alpha_j\rvert}{\log q}
$$

が成り立つ！ したがって「すべての複素零点$s_0$が臨界線$\operatorname{Re}(s_0) = \frac{1}{2}$上に乗る」という主張は、

$$
\operatorname{Re}(s_0) = \frac{1}{2} \iff \lvert\alpha_j\rvert = q^{1/2} = \sqrt{q}
$$

（$u$平面では零点$u_j = \alpha_j^{-1}$がすべて臨界円$\lvert u\rvert = q^{-1/2}$上に乗ること）と**完全に同じ主張**なのである！ リーマン予想（<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->）とフォン・マンゴルトの明示公式（<!--ref:explicit-formula#thm-23-1|第{n}章 定理 {n}.1-->[第23章 定理 23.1](./ch23-explicit-formula-and-spectrum.md#thm-23-1)<!--/ref-->・<!--ref:pnt#thm-25-3|第{n}章 定理 {n}.3-->[第25章 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->）を並べると、両世界の対応は次のように一望できる。

<a id="table-28-4"></a>

| 比較項目 | 数論の世界（リーマンゼータ関数$\zeta(s)$） | 幾何の世界（合同ゼータ関数$Z(C, u),\ u = q^{-s}$） |
| :--- | :--- | :--- |
| 基本対象と数える量 | 自然数・素数とチェビシェフ階段$\psi_0(x)$ | 曲線$C/\mathbb{F}_q$と有理点個数$N_n = \#C(\mathbb{F}_{q^n})$ |
| 関数等式の対称軸 | $s \leftrightarrow 1 - s$（臨界線$\operatorname{Re}(s) = \frac{1}{2}$） | $u \leftrightarrow \frac{1}{qu}$、すなわち$s \leftrightarrow 1 - s$ |
| 臨界帯内の非自明零点 | 無限個の複素零点$\rho = \beta + i\gamma$ | 高々$2g$個の逆根$\alpha_1, \dots, \alpha_{2g}$（$u_j = \alpha_j^{-1}$） |
| 明示公式（主項と波） | $\psi_0(x) = x - \sum_\rho \dfrac{x^\rho}{\rho} - \dots$ | $N_n = q^n + 1 - \sum_{j=1}^{2g} \alpha_j^n$ |
| リーマン予想の形 | すべての$\rho$で$\operatorname{Re}(\rho) = \frac{1}{2}$ | すべての$\alpha_j$で$\lvert\alpha_j\rvert = \sqrt{q}$ |
| 誤差評価の形 | $\lvert\psi(x) - x\rvert = O_\varepsilon(x^{1/2 + \varepsilon})$ | $\lvert N_n - (q^n + 1)\rvert \le 2g\, q^{n/2}$（すべての$n \in \mathbb{N}$） |

数論の世界では非自明零点が無限個あるため明示公式に対数因子や収束の制御が必要だったが、曲線$C/\mathbb{F}_q$では和がたった$2g$個の有限和に閉じるため、もし曲線版リーマン予想が成り立つなら対数因子すら付かない**純粋な平方根誤差$\lvert N_n - (q^n + 1)\rvert \le 2g\, q^{n/2}$**（楕円曲線$g = 1$に対して**ハッセの境界**、一般種数$g$に対して**ハッセ＝ヴェイユ境界**と呼ばれる）が直ちに従う。

しかも驚くべきことに、その**逆向き**も無条件に成立する！ ただし「$n = 1$のときの1回限りの誤差評価」だけでは逆向きは示せない。すべての拡大次数$n \in \mathbb{N}$にわたって「定数倍の平方根誤差$\lvert N_n - (q^n + 1)\rvert \le C q^{n/2}$」が成り立ちさえすれば、定数$C$がどれほど大きくても、複素解析の**一致の定理**と**極が絶対に打ち消し合わない仕組み**によって、すべての逆根が$\lvert\alpha_j\rvert = \sqrt{q}$へ強制されるのである。

この同値性を証明するにあたり、曲線版リーマン予想（$\lvert\alpha_j\rvert = \sqrt{q}$）やそれに依存する未証明事実（たとえば$P(1) \ne 0$など）を証明の途中で**決して先取りしてはならない**。本節で無条件に証明するのは「同値であること」自体であり、その条件が実際にすべての曲線で成り立つことの証明は<!--ch:hasse-derivatives-->[第29章](../outline.md#ch-hasse-derivatives)<!--/ch-->の準備を経て<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->のステパノフ法に託す。

<a id="thm-28-2"></a>
> **定理 28.2（点個数の平方根誤差評価と曲線版リーマン予想の同値性）**
> <!--ref:congruence-zeta#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref-->の仮定を満たす種数$g \in \mathbb{Z}_{\ge 0}$の曲線$C/\mathbb{F}_q$に対し、次の$3$つの命題は互いに同値である。
>
> 1. **曲線版リーマン予想**
>
>    分子多項式$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$のすべての逆根$\alpha_j$（$1 \le j \le 2g$）が
>
>    $$
>    \lvert\alpha_j\rvert = \sqrt{q}
>    $$
>
>    を満たす（$g = 0$のときは$P(u) = 1$に逆根が存在しないため、空虚に真である）。
> 2. **ハッセ＝ヴェイユ境界（鋭い平方根誤差評価）**
>
>    すべての$n \in \mathbb{N}$に対して、
>
>    $$
>    \bigl\lvert N_n - (q^n + 1)\bigr\rvert \le 2g\, q^{n/2}
>    $$
>
>    が成り立つ。
> 3. **定数倍の平方根誤差評価**
>
>    $n$に依存しない定数$C \ge 0$が存在して、すべての$n \in \mathbb{N}$に対して
>
>    $$
>    \bigl\lvert N_n - (q^n + 1)\bigr\rvert \le C\, q^{n/2}
>    $$
>
>    が成り立つ。

**証明.** まず**$g = 0$の場合**を片付けよう。<!--ref:congruence-zeta#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (1), (4)より$g = 0$では$P(u) = 1$（逆根は$0$個）かつすべての$n \in \mathbb{N}$で$N_n = q^n + 1$である。ゆえに(1)は逆根集合が空集合であるため真、(2)は左辺も右辺も$0$となり真、(3)も$C := 0$で真である（任意の$C \ge 0$について(3)を仮定しても(1)は常に真であるから、3命題はすべて真で互いに同値となる）。

以下、**$g \ge 1$**とする。

**(1)$\implies$(2)**
すべての$1 \le j \le 2g$で$\lvert\alpha_j\rvert = \sqrt{q}$と仮定する。<!--ref:congruence-zeta#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (4)の点個数公式と三角不等式により、すべての$n \in \mathbb{N}$で

$$
\bigl\lvert N_n - (q^n + 1)\bigr\rvert
= \left\lvert -\sum_{j=1}^{2g} \alpha_j^n\right\rvert
\le \sum_{j=1}^{2g} \lvert\alpha_j\rvert^n
= \sum_{j=1}^{2g} q^{n/2}
= 2g\, q^{n/2}
$$

を得る。

**(2)$\implies$(3)**
(2)を仮定すれば、$n$に依らない定数として$C := 2g \ge 0$をとるだけで(3)が直ちに成り立つ。

**(3)$\implies$(1)**
定数$C \ge 0$に対して、**すべての**$n \in \mathbb{N}$で$\lvert N_n - (q^n + 1)\rvert \le C q^{n/2}$が成り立つと仮定する。証明は3つの段階に分かれる。

**ステップ1（誤差母関数$G(u)$の開円板$D(0, q^{-1/2})$上の正則性）**

誤差を係数に並べたべき級数

$$
G(u) := \sum_{n=1}^\infty \bigl((q^n + 1) - N_n\bigr)u^n
$$

を考える。任意の点$u \in D(0, q^{-1/2})$（すなわち$\lvert u\rvert < q^{-1/2}$）に対して$\rho := q^{1/2}\lvert u\rvert < 1$とおくと、仮定(3)が**すべての$n \in \mathbb{N}$**で成り立つことから

$$
\bigl\lvert\bigl((q^n + 1) - N_n\bigr)u^n\bigr\rvert
\le C q^{n/2}\lvert u\rvert^n
= C \rho^n
$$

となり、等比級数$\sum_{n=1}^\infty C\rho^n$との比較から$G(u)$は$D(0, q^{-1/2})$の各点で絶対収束する。したがってコーシー＝アダマールの公式（<!--ref:complex-powers#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-holomorphic-and-complex-powers.md#thm-5-2)<!--/ref-->）により$G(u)$の収束半径は少なくとも$q^{-1/2}$以上であり、<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref-->によって**$G(u)$は開円板$D(0, q^{-1/2})$全体で正則**である。

**ステップ2（有理関数$H(u)$との一致と、極の相殺が起きない理由）**

一方、<!--ref:congruence-zeta#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (4)より、すべての$n \in \mathbb{N}$で

$$
(q^n + 1) - N_n = \sum_{j=1}^{2g} \alpha_j^n
$$

が成り立つ。ここで**重複する逆根による見かけの相殺を防ぐため**、$0$でない複素数$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}^\times$の値を**互いに相異なる値**$\beta_1, \dots, \beta_r \in \mathbb{C}^\times$（$1 \le r \le 2g$、$i \ne k$ならば$\beta_i \ne \beta_k$）に分類し、各$\beta_i$の重複度を$m_i \in \mathbb{N}$（したがって各$m_i \ge 1$かつ$\sum_{i=1}^r m_i = 2g$）とおく<!--mn:mn-28-8-->。するとすべての$n \in \mathbb{N}$に対して

$$
(q^n + 1) - N_n = \sum_{i=1}^r m_i \beta_i^n
$$

と書ける。

ここで半径$r_1 \in (0, q^{-1/2})$を、すべての$1 \le i \le r$で$r_1 \lvert\beta_i\rvert < 1$となるように小さく選ぶ。すると開円板$D(0, r_1)$上の任意の$u$に対して幾何級数を各項ごとに総和でき、

$$
G(u) = \sum_{n=1}^\infty \left(\sum_{i=1}^r m_i \beta_i^n\right) u^n
= \sum_{i=1}^r \frac{m_i \beta_i u}{1 - \beta_i u}
=: H(u)
$$

が成り立つ。右辺の有理関数$H(u)$は有限集合$S := \{u_1, \dots, u_r\}$（ただし各$u_i := \beta_i^{-1} \in \mathbb{C}^\times$は互いに相異なる）を除く$\mathbb{C} \setminus S$上で正則である。

いま任意の番号$k \in \{1, \dots, r\}$を固定し、点$u_k = \beta_k^{-1}$の近傍における$H(u)$の振る舞いを調べよう。
- $i \ne k$の各項$\frac{m_i \beta_i u}{1 - \beta_i u}$では、$\beta_i \ne \beta_k$ゆえ$u = u_k$で分母$1 - \beta_i u_k = 1 - \frac{\beta_i}{\beta_k} \ne 0$となるため、この項は$u_k$の開近傍で正則であり、とくに$u \to u_k$で有限値へ収束する。
- 残る$i = k$の単一項を書き直すと、$\beta_k = u_k^{-1}$より

$$
\frac{m_k \beta_k u}{1 - \beta_k u}
= \frac{m_k u}{u_k - u}
= -\frac{m_k u_k}{u - u_k} - m_k
$$

となる。ここで**重複度$m_k \in \mathbb{N}$は真に正（$m_k \ge 1$）であり、かつ$u_k \ne 0$**であるから、係数$-m_k u_k$は決して$0$にならない！ しかも他の$i \ne k$の項はすべて$u_k$で正則ゆえ、極の相殺は絶対に起きない（<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (2)より$H(u) = -u\frac{P'(u)}{P(u)}$の$u = u_k$における留数も$-m_k u_k \ne 0$となることと完全に一致する）。ゆえに$u_k$は$H(u)$の真の$1$位の極であり、<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (2)により

$$
\lim_{u \to u_k} \lvert H(u)\rvert = +\infty
$$

が成り立つ。

::: margin mn-28-8 | 相異なる値$\beta_i$へ束ねる意味 | 各$\beta_i$の重複度を$m_i \in \mathbb{N}$
もし$\alpha_1$と$\alpha_2$が同じ値や符号の反転した係数（たとえば仮想的な差$2^n - 2^n$）を許すなら、項同士が相殺して母関数の極が消えてしまいます。しかし今の和$\sum_{j=1}^{2g}\alpha_j^n$はすべて係数$+1$の純和であるため、同じ値をまとめるだけで必ず$m_i \ge 1$の正整数係数が残り、相異なる極の位置$u_i = \beta_i^{-1}$どうしが互いに打ち消し合うことは論理的に起こり得ません。
:::

**ステップ3（上界$\lvert\alpha_j\rvert \le \sqrt{q}$と逆根の対からの等号$\lvert\alpha_j\rvert = \sqrt{q}$）**

もしある$k \in \{1, \dots, r\}$に対して$\lvert\beta_k\rvert > \sqrt{q}$であったと仮定しよう。すると$u_k = \beta_k^{-1}$は$0 < \lvert u_k\rvert < q^{-1/2}$、すなわち$u_k \in D(0, q^{-1/2})$を満たす。

ここで穿孔開円板$\Omega := D(0, q^{-1/2}) \setminus S$は、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (1)より連結な領域である。$\Omega$上で$G(u)$と$H(u)$はともに正則であり、しかも$\Omega$の空でない開部分集合$D(0, r_1) \setminus S$上で$G(u) = H(u)$が成り立つから、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって$\Omega$全体で$G(u) = H(u)$が成立する。

ところが点列$\Omega \ni u \to u_k \in D(0, q^{-1/2})$に沿った極限をとると、ステップ1より$G(u)$は$u_k$の近傍で正則（とくに連続）であるため$\lim_{u \to u_k}\lvert G(u)\rvert = \lvert G(u_k)\rvert < +\infty$である一方、ステップ2より$\lim_{u \to u_k}\lvert H(u)\rvert = +\infty$となり、明白な矛盾が生じる！

したがってすべての$1 \le i \le r$で$\lvert\beta_i\rvert \le \sqrt{q}$、すなわち**すべての$1 \le j \le 2g$に対して$\lvert\alpha_j\rvert \le \sqrt{q}$**が示された。

最後に<!--ref:congruence-zeta#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (3)の**逆根の対**を用いる。任意の$1 \le j \le 2g$に対して$q/\alpha_j$もまた$P(u)$の逆根の$1$つであるから、いま証明した上界を$q/\alpha_j$に適用して

$$
\left\lvert \frac{q}{\alpha_j}\right\rvert \le \sqrt{q}
\implies \lvert\alpha_j\rvert \ge \frac{q}{\sqrt{q}} = \sqrt{q}
$$

を得る。上界$\lvert\alpha_j\rvert \le \sqrt{q}$と下界$\lvert\alpha_j\rvert \ge \sqrt{q}$を合わせれば、すべての$1 \le j \le 2g$に対して$\lvert\alpha_j\rvert = \sqrt{q}$が完全に証明された。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：「粗い定数$C$」を「鋭い定数$2g$」へ圧縮する増幅装置
<!--ref:congruence-zeta#thm-28-2|定理 {n}.2-->[定理 28.2](#thm-28-2)<!--/ref-->の核心は、**(3)$\implies$(1)$\implies$(2)**の連鎖にあります。曲線版リーマン予想の直接証明において、最初から最良の係数$2g$を持つ$\lvert N_1 - (q + 1)\rvert \le 2g\sqrt{q}$を$1$発で叩き出す必要はありません。

たとえ定数$C$が$100 d^2$のように粗い値であっても、$C$が$n$に依存しない形で**すべての拡大体$\mathbb{F}_{q^n}$**に対して$\lvert N_n - (q^n + 1)\rvert \le C q^{n/2}$を証明できさえすれば、定理 28.2 を通した瞬間に定数$C$が最良の$2g$へ自動圧縮され、曲線版リーマン予想まで完結します！ この増幅トリックこそが、<!--ch:hasse-derivatives-->[第29章](../outline.md#ch-hasse-derivatives)<!--/ch-->のハッセ微分を武器に<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->で実行する**ステパノフ法**の仕上げの仕掛けです。また「係数が正の重複度を持つため母関数の極が相殺されない」という仕組みは、<!--ch:smoothed-reduction-->[第31章](../outline.md#ch-smoothed-reduction)<!--/ch-->で数論版の片側帰着を支える**ランダウの定理**とも同じ精神で響き合っています。
:::

最後に、具体的な曲線の有理点配置、複素平面上の逆根の円周整列、および拡大次数$n$に応じた誤差とハッセ＝ヴェイユ境界の関係を視覚化する対話型図解の設計位置を定めておく。

<a id="fig-28-01"></a>
::: figure fig-28-01 対話型図解 28.1（未実装）：有限体上の曲線$y^2 = x^3 + ax + b$の有理点配置とハッセ＝ヴェイユ境界
1. 奇素数$q \in \{5, 7, 11, 13, 17, 19, 23\}$と非特異パラメータ$a, b \in \{0, 1, \dots, q - 1\}$（$4a^3 + 27b^2 \not\equiv 0 \pmod q$、既定値は本文例の$q = 5,\ a = 1,\ b = 1$）を選び、左パネルのアフィン格子$\mathbb{F}_q^2$上の有理点と無限遠点$\infty$の合計$N_1$、および右パネルの複素平面における$P(u)$の逆根$\alpha_1, \alpha_2$が半径$\sqrt{q}$の円周上に乗る様子を確かめよう（本図解は現在未実装であり、仕様は`interactive/fig-28-01-finite-field-curve-hasse-bound/spec.md`に収録している）。
2. 拡大次数$n \in \{1, 2, 3, 4\}$および表示モードを切り替えて、ニュートンの恒等式から定まる$N_n$と誤差$N_n - (q^n + 1)$の値を読み取り、既定値で本文の手計算$N_1 = 9,\ N_2 = 27$に一致すること、また選んだ非特異曲線で誤差がハッセ＝ヴェイユ境界$\pm 2q^{n/2}$の帯に収まることを観察しよう（有限個の数値確認は発見的観察にとどまり、<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->で与える厳密な数学的証明の代わりにはならない）。
:::


---

<a id="sec-28-4"></a>
## §28.4 演習問題

本章で導入した滑らかな射影モデル、ニュートンの恒等式による$P(u)$と$N_n$の相互復元、そして有理型母関数の極の非相殺に基づく同値性の仕組みを自分の手で確かめるため、$4$つの演習問題を用意した。ヒントと完全な解答は[演習問題ページ](../exercises/ex28.md)の各問下の折りたたみ欄を参照せよ。

1. **問題 28.1（計算・証明｜★★☆）**
   種数$g = 0$の$2$次曲線$y^2 = a_2 x^2 + a_0$について、最高次係数$a_2$の平方性に応じたアフィン点数$N_n^{\mathrm{aff}}$と無限遠点数$N_n^\infty$の相殺、および無限遠点を省くと関数等式が壊れることを確かめる（<!--ex:congruence-zeta#exr-28-1|問題 {n}.1-->[問題 28.1](../exercises/ex28.md#exr-28-1)<!--/ex-->）。
2. **問題 28.2（計算｜★★☆）**
   $\mathbb{F}_7$上の楕円曲線$y^2 = x^3 - x$の合同ゼータ関数を決定し、すべての偶数拡大次数$n = 2k$でハッセ＝ヴェイユ境界の等号が達成されることを確かめる（<!--ex:congruence-zeta#exr-28-2|問題 {n}.2-->[問題 28.2](../exercises/ex28.md#exr-28-2)<!--/ex-->）。
3. **問題 28.3（計算・証明｜★★★）**
   $\mathbb{F}_5$上の種数$g = 2$の超楕円曲線$y^2 = x^5 - x$について$N_1, N_2$の直接計数から$4$次分子多項式$P(u)$を決定し、重複する実逆根$\pm\sqrt{5}$と閉点個数$a_1, \dots, a_4$を求める（<!--ex:congruence-zeta#exr-28-3|問題 {n}.3-->[問題 28.3](../exercises/ex28.md#exr-28-3)<!--/ex-->）。
4. **問題 28.4（証明｜★★★）**
   変数変換$\zeta_C(s) := Z(C, q^{-s})$の周期性・関数等式と、<!--ref:congruence-zeta#thm-28-2|定理 {n}.2-->[定理 28.2](#thm-28-2)<!--/ref-->において「すべての$n \in \mathbb{N}$」および「重複度がすべて正であること」を外すと何が破綻するかを反例で確かめる（<!--ex:congruence-zeta#exr-28-4|問題 {n}.4-->[問題 28.4](../exercises/ex28.md#exr-28-4)<!--/ex-->）。

---

<a id="col-28-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1940年3月、ルーアンのヴェイユが妹シモーヌへ書き送った「3言語のロゼッタ・ストーン」
#### 1. 楕円曲線の突破から一般の種数$g$へ立ちはだかった壁

<!--ch:frobenius-function-field-->[第27章](./ch27-frobenius-and-polynomial-zeta.md)<!--/ch-->のコラムで触れた通り、**エミール・アルティン**（Emil Artin）が1924年に$2$次関数体のゼータ関数を導入して有限体上のリーマン予想を実験的に定式化したあと、1930年代初頭には**フリードリヒ・カール・シュミット**（Friedrich Karl Schmidt）が一般の代数曲線に対する合同ゼータ関数の有理性と関数等式を整えた。続いて**ヘルムート・ハッセ**（Helmut Hasse）は1933〜1936年にかけて楕円曲線（種数$g = 1$）の有理点個数に対する平方根評価$\lvert N_1 - (q + 1)\rvert \le 2\sqrt{q}$を証明した。

しかし、種数$g \ge 2$の一般的な代数曲線へと進むと、楕円曲線が持っていた「点同士の足し算（群構造）」が消えてしまい、ハッセの手法をそのまま延ばすことはできなかった。この巨大な壁を打ち破るための透徹した構想は、意外な場所から生まれた。

#### 2. 1940年3月26日、ルーアンからの獄中書簡（[`[Weil1940]`](../references/bibliography.md#bib-weil1940)）

第二次世界大戦の勃発に伴い、フランスの数学者**アンドレ・ヴェイユ**（André Weil）は兵役不服従の廉で逮捕され、1940年初頭にフランス北部の港湾都市**ルーアン**（Rouen）の軍事刑務所に収監された。その独房から**1940年3月**（3月26日付）に、哲学者である妹**シモーヌ・ヴェイユ**（Simone Weil）へ宛てて、自らの研究の意味と数論の全体像を噛み砕いて書き送った手紙が、のちに数学史屈指の一次資料として知られる書簡（[`[Weil1940]`](../references/bibliography.md#bib-weil1940)）である。

ヴェイユはその手紙の中で、自分が取り組んでいる数学を「**3つの言語で書かれた1つの碑文（ロゼッタ・ストーン）**」に例えて語った。
1. **第1の欄：古典的整数論の世界**
   有理数体$\mathbb{Q}$や代数体、デデキントゼータ関数、そしてまだ誰にも解けないリーマン予想の舞台である。
2. **第2の欄：複素数上のリーマン面の世界**
   種数$g$の閉曲面と、その上の交点理論・トポロジーが豊かな幾何学的直観を与える舞台である。
3. **第3の欄：有限体$\mathbb{F}_q$上の代数曲線（関数体）の世界**
   第1の欄と同じ「素数・剰余・ゼータ関数」の言葉を話しながら、同時に第2の欄と同じ「種数$g$の曲線と直積曲面$C \times C$上の交点理論」を語ることができる、両者をつなぐ仲介者の舞台である。

ヴェイユは、直積曲面$C \times C$上の対角線とフロベニウス写像のグラフの交点数を数え、種数$g$の曲線上の幾何学に潜む**カステルヌオーヴォ＝セヴェリの不等式**を有限体上でも厳密に構築できれば、任意の種数$g$で曲線版リーマン予想（<!--ref:congruence-zeta#thm-28-2|定理 {n}.2-->[定理 28.2](#thm-28-2)<!--/ref-->の$\lvert\alpha_j\rvert = \sqrt{q}$）が証明できるとこの獄中書簡で見通したのである。

#### 3. ヴェイユの証明からステパノフ法、そして2026年の整数版へ

その後ヴェイユは1940年代を通じて、任意の標数の体上で交点理論が成り立つように現代代数幾何学の基礎を書き直し、1948年までに一般種数$g$の曲線版リーマン予想を完全証明した。さらに約20年後の1969年、**セルゲイ・ステパノフ**（Sergei Stepanov）は交点理論を使わずに多項式の重複度と次数の比較だけで同じ平方根誤差を導く驚くべき初等証明を発見する（本書<!--ch:hasse-derivatives-->[第29章](../outline.md#ch-hasse-derivatives)<!--/ch-->・<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->で完全証明する）。

ところが、ロゼッタ・ストーンの「第3の欄（曲線）」から「第1の欄（数論）」へそのまま翻訳しようとすると、1つだけ致命的な壁が立ちはだかる。有限体上の曲線には座標を$q$乗する**フロベニウス自己準同型**が存在するのに、有理整数環$\mathbb{Z}$にはそれに相当する幾何学的写像が見つからないのである。この非対称性を乗り越え、2026年11月に公開された**レヴェント・アルポゲ**（Levent Alpöge）らの形式証明（[`[Alp26]`](../references/bibliography.md#bib-alp26)）が、虚二次体・CM体の「不活性素数」と総定値ユニタリ群上の「連鎖テータリフト」によっていかにして整数上の代替物を築き上げたのか——その壮大な架橋を第V部でじっくりと見届けることになる。
:::
