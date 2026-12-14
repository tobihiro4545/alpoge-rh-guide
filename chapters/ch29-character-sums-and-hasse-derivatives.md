# 第<!--chnum:hasse-derivatives-->29<!--/chnum-->章 標数$p$でも壊れない微分——二次指標による点個数表示とハッセ微分作用素

<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->で見たように、位数$q$（$q$は奇素数冪）の有限体$\mathbb{F}_q$上の無平方多項式$f(x)$（次数$d \ge 1$）が定める奇標数の二重被覆$y^2 = f(x)$の滑らかな射影モデル$C$を考える（種数は$g = \lfloor(d - 1)/2\rfloor$であり、通常$g \ge 2$のものを超楕円曲線と呼ぶが、ここでは$g = 0, 1$も含めて扱う）。すべての拡大次数$n \in \mathbb{N}$で有理点の個数$N_n$の誤差が平方根の大きさ

$$
N_n - (q^n + 1) = O_d(q^{n/2})
$$

に収まることを示せれば、曲線版のリーマン予想とハッセ＝ヴェイユ境界$\lvert N_n - (q^n + 1)\rvert \le 2g\,q^{n/2}$が導かれる。

次章（<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->）では、この評価を**ステパノフ法**（Stepanov's method）と呼ばれる初等的な多項式論法で証明する。基本的な考え方は明快である。点$x \in \mathbb{F}_q$の集合を$y^2 = f(x)$の解の有無で仕分け、ある補助多項式$P(X)$がその各点で**少なくとも$m$**（$m \asymp \sqrt{q}$）の重複度を持つように線形代数で構成し、最後に「$P$が恒等的に零でないならば、（零点の個数）$\times m \le \deg P$である」という事実で点の個数を上から抑える。

この論法を実現するには、次の2つの準備が必要になる。

第1に、**「$y^2 = f(x)$が解を持つかどうか」を多項式方程式として表すこと**である。曲線上の点の個数$N_n$は整数$\mathbb{Z}$に値をとる量だが、多項式$P(X)$は有限体$\mathbb{F}_q$の係数で動く。両者を結びつけるのが、<!--ref:hasse-derivatives#sec-29-1|§{n}.1-->[§29.1](#sec-29-1)<!--/ref-->で導入する**二次指標**（quadratic character）$\chi_2$とオイラーの規準$a^{(q-1)/2} = \chi_2(a)\cdot 1_{\mathbb{F}_q}$であり、これを用いて<!--ref:hasse-derivatives#sec-29-2|§{n}.2-->[§29.2](#sec-29-2)<!--/ref-->で有理点個数と二次ひねりの公式を導く。

第2に、**標数$p$の体でも高階の重複度を測れる微分を用意すること**である。標数$0$の体上の多項式であれば、「点$a$で重複度$m$以上の零点を持つ」ことは「$0$階から$m - 1$階までの通常微分が$a$で消える」ことと同値であった。ところが標数$p$の体では$p! \equiv 0 \pmod p$となるため、どんな多項式も$p$回微分すると恒等的にゼロになる。しかも<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->を適用するには標数$p$を固定したまま$q^n \to \infty$とするため、必要な重複度$m \asymp q^{n/2}$は標数$p$を上回ってしまう。

この壁を乗り越えるために、<!--ref:hasse-derivatives#sec-29-3|§{n}.3-->[§29.3](#sec-29-3)<!--/ref-->〜<!--ref:hasse-derivatives#sec-29-5|§{n}.5-->[§29.5](#sec-29-5)<!--/ref-->では**ハッセ微分作用素**（Hasse derivative）$D^{(k)}$を形式展開の係数として定義し、有理関数への拡張、重複度の特徴づけ、そして次章（<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->）で補助多項式の次数を抑えるための補題までを証明する。

---

<a id="sec-29-1"></a>
## §29.1 二次指標とオイラーの規準

::: prereq
### 体（零因子がないこと） | <!--ref:finite-fields#def-26-1|第{n}章 §{n}.1 定義 {n}.1-->[第26章 §26.1 定義 26.1](./ch26-polynomial-rings-and-finite-fields.md#def-26-1)<!--/ref-->
体では$1 \ne 0$かつすべての非零元が乗法逆元を持ち、したがって零因子が存在しないこと。

### 多項式の根と有限体$\mathbb{F}_q$の存在・一意性・乗法群の巡回性 | <!--ref:finite-fields#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref-->・<!--ref:finite-fields#lem-26-4|§{n}.6 補題 {n}.4-->[§26.6 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->・<!--ref:finite-fields#thm-26-2|§{n}.7 定理 {n}.2-->[§26.7 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->
体上の$d$次多項式の根は重複度を込めて高々$d$個であること、位数$q = p^r$の有限体$\mathbb{F}_q$の存在と一意性、および乗法群$\mathbb{F}_q^\times$が位数$q - 1$の巡回群であること。

### 奇標数の二重被覆の滑らかな射影モデルと無限遠点 | <!--ref:congruence-zeta#def-28-1|第{n}章 §{n}.1 定義 {n}.1-->[第28章 §28.1 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->・<!--ref:congruence-zeta#prop-28-1|命題 {n}.1-->[命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->
奇素数冪$q$、次数$d \ge 1$の無平方多項式$f$による曲線$y^2 = f(x)$の滑らかな射影モデル$C$（$N_n = N_n^{\mathrm{aff}} + N_n^\infty$）、および無限遠点の個数$N_n^\infty$の分類。
:::

### 具体例：$\mathbb{F}_5$上の曲線$y^2 = x^3 - x$と二次ひねり

まず小さな有限体で計算してみよう。素体$\mathbb{F}_5 = \{0, 1, 2, 3, 4\}$において、$0$以外の元の平方は

$$
\begin{aligned}
1^2 &\equiv 4^2 \equiv 1 \pmod 5, \\
2^2 &\equiv 3^2 \equiv 4 \pmod 5
\end{aligned}
$$

である。したがって$\mathbb{F}_5^\times$の元は、平方元$\{1, 4\}$（各々$2$通りの平方根を持つ）と非平方元$\{2, 3\}$（平方根を持たない）に半分ずつ分かれる。

ここで各$a \in \mathbb{F}_5$に対し、通常の**整数**値$\{-1, 0, 1\} \subset \mathbb{Z}$をとる記号$\chi_2(a)$を、$a = 0$のとき$0$、平方元$a \in \{1, 4\}$のとき$+1$、非平方元$a \in \{2, 3\}$のとき$-1$と約束しよう（一般の有限体$\mathbb{F}_q$での正確な定義は直後の定義 29.1 で行う）。すると整数$1 + \chi_2(a) \in \{0, 1, 2\} \subset \mathbb{Z}$は方程式$y^2 = a$の$\mathbb{F}_5$上の解の個数に一致する。同時に指数$e = \frac{5 - 1}{2} = 2$乗を計算すると、平方元では$1^2 \equiv 1,\ 4^2 \equiv 1$、非平方元では$2^2 \equiv 4 \equiv -1,\ 3^2 \equiv 4 \equiv -1 \pmod 5$となる。

無平方多項式$f(x) = x^3 - x \in \mathbb{F}_5[x]$（$x(x - 1)(x + 1)$ゆえ重根を持たない）が定める楕円曲線$C_0 \colon y^2 = x^3 - x$と、非平方元$c = 2$を掛けた**二次ひねり**（quadratic twist）の曲線$C_0^{(2)} \colon y^2 = 2(x^3 - x)$について、各$x \in \mathbb{F}_5$上の解の個数を並べる。

| $x \in \mathbb{F}_5$ | $f(x)$ | $\chi_2(f(x))$ | $y^2 = f(x)$の解数 | $2f(x)$ | $\chi_2(2f(x))$ | $y^2 = 2f(x)$の解数 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $0$ | $0$ | $0$ | $1$（$y = 0$） | $0$ | $0$ | $1$（$y = 0$） |
| $1$ | $0$ | $0$ | $1$（$y = 0$） | $0$ | $0$ | $1$（$y = 0$） |
| $2$ | $1$ | $+1$ | $2$（$y = 1, 4$） | $2$ | $-1$ | $0$ |
| $3$ | $4$ | $+1$ | $2$（$y = 2, 3$） | $3$ | $-1$ | $0$ |
| $4$ | $0$ | $0$ | $1$（$y = 0$） | $0$ | $0$ | $1$（$y = 0$） |

表から、アフィン有理点の個数は$C_0$で$N_1^{\mathrm{aff}}(C_0) = 7 = 5 + 2$、ひねり側$C_0^{(2)}$で$N_1^{\mathrm{aff}}(C_0^{(2)}) = 3 = 5 - 2$と読み取れる。$x = 2, 3$で解が$2$個と$0$個に入れ替わるため、アフィン点数の和は$N_1^{\mathrm{aff}}(C_0) + N_1^{\mathrm{aff}}(C_0^{(2)}) = 10 = 2q$である。さらに$d = 3$は奇数ゆえ<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->より無限遠点はともに$1$個であり、射影モデルの点個数は$N_1(C_0) = 8$、$N_1(C_0^{(2)}) = 4$、和は$12 = 2(q + 1)$となる。

ここで計算上の重要な注意を確認しておく。各$x$上の解の個数を$1 + \chi_2(f(x))$と書いたとき、$\chi_2(f(x)) \in \{-1, 0, 1\}$は**通常の整数$\mathbb{Z}$の元**である。もし誤って有限体$\mathbb{F}_5$の元$f(x)^2 \in \mathbb{F}_5$をそのまま$\mathbb{F}_5$内で足し合わせてしまうと、

$$
\begin{aligned}
\sum_{x \in \mathbb{F}_5} \bigl(1_{\mathbb{F}_5} + f(x)^2\bigr)
&= 5\cdot 1_{\mathbb{F}_5} + 2\cdot 1_{\mathbb{F}_5} \\
&= 2\cdot 1_{\mathbb{F}_5}
\end{aligned}
$$

となり、真の点個数$7$と$2$の区別がつかなくなってしまう<!--mn:mn-29-1-->。

::: margin mn-29-1 | 記号の混同を防ぐ | 真の点個数$7$と$2$の区別がつかなくなってしまう
有限体$\mathbb{F}_q$の元のべき$a^{(q-1)/2}$がとる値は$\mathbb{F}_q$の元$0_{\mathbb{F}_q}, 1_{\mathbb{F}_q}, -1_{\mathbb{F}_q}$であり、点個数$N_n^{\mathrm{aff}}$や指標和$S_n(f)$は整数環$\mathbb{Z}$の元です。両者を混同して指標和を$\bmod\, p$で計算しないよう、本書では体内の元と整数値$\{-1, 0, 1\} \subset \mathbb{Z}$を厳格に区別します。
:::

---

### 二次指標の定義と基本性質

<!--ref:hasse-derivatives#sec-29-1|§{n}.1-->[§29.1](#sec-29-1)<!--/ref-->および<!--ref:hasse-derivatives#sec-29-2|§{n}.2-->[§29.2](#sec-29-2)<!--/ref-->では、二次指標と奇標数の二重被覆$y^2 = f(x)$を扱うため、素数冪$q$は**奇数**（すなわち奇素数$p \ge 3$と$r \in \mathbb{N}$に対して$q = p^r$）であると仮定する（<!--ref:hasse-derivatives#sec-29-3|§{n}.3-->[§29.3](#sec-29-3)<!--/ref-->〜<!--ref:hasse-derivatives#sec-29-5|§{n}.5-->[§29.5](#sec-29-5)<!--/ref-->のハッセ微分の一般論では標数$p = 2$や標数$0$を含む任意の体$K$を扱う）。

<a id="def-29-1"></a>
> **定義 29.1（有限体上の二次指標$\chi_2$と拡大体版$\chi_{2,n}$）**
> 奇素数冪$q = p^r$（$p \ge 3$）に対し、位数$q$の有限体$\mathbb{F}_q$を考える。乗法群$\mathbb{F}_q^\times$の平方元全体のなす部分群を$(\mathbb{F}_q^\times)^2 := \{y^2 : y \in \mathbb{F}_q^\times\}$と書く。このとき、整数値写像$\chi_2\colon \mathbb{F}_q \to \{-1, 0, 1\} \subset \mathbb{Z}$を
>
> $$
> \chi_2(a) :=
> \begin{cases}
> 0 & (a = 0_{\mathbb{F}_q}), \\
> 1 & \bigl(a \in (\mathbb{F}_q^\times)^2\bigr), \\
> -1 & \bigl(a \in \mathbb{F}_q^\times \setminus (\mathbb{F}_q^\times)^2\bigr)
> \end{cases}
> $$
>
> と定め、$\mathbb{F}_q$上の**二次指標**（quadratic character、あるいはルジャンドル記号の有限体版）という。
>
> 同様に、各拡大次数$n \in \mathbb{N}$に対して有限体$\mathbb{F}_{q^n}$上の二次指標$\chi_{2,n}\colon \mathbb{F}_{q^n} \to \{-1, 0, 1\} \subset \mathbb{Z}$を、$a = 0_{\mathbb{F}_{q^n}}$のとき$0$、$a \in (\mathbb{F}_{q^n}^\times)^2$のとき$1$、それ以外のとき$-1$と定義する（とくに$\chi_{2,1} = \chi_2$である）。

念のため$0$や単位元の規約を確認しておく。有限体$\mathbb{F}_q$の標数は奇素数$p \ge 3$であるため、$1_{\mathbb{F}_q} - (-1_{\mathbb{F}_q}) = 2\cdot 1_{\mathbb{F}_q} \ne 0_{\mathbb{F}_q}$となり、$0_{\mathbb{F}_q}, 1_{\mathbb{F}_q}, -1_{\mathbb{F}_q}$は$\mathbb{F}_q$内で互いに異なる$3$元である。

また半数$e := \frac{q - 1}{2}$は$q \ge 3$より$e \ge 1$を満たす正整数である。したがって$a = 0_{\mathbb{F}_q}$に対して$a^e = 0_{\mathbb{F}_q}^e = 0_{\mathbb{F}_q}$が曖昧さなく定まり、多項式の定数項で用いる規約$0^0 := 1$との衝突は起きない。文脈が明らかな箇所では$\mathbb{F}_q$内の$0_{\mathbb{F}_q}, \pm 1_{\mathbb{F}_q}$を単に$0, \pm 1$とも書くが、値が$\mathbb{F}_q$と$\mathbb{Z}$のどちらにあるかは区別して記す。

<a id="lem-29-1"></a>
> **補題 29.1（二次指標$\chi_2$の基本性質とオイラーの規準）**
> 奇素数冪$q$と整数$e := \frac{q - 1}{2} \in \mathbb{N}$に対して、次が成り立つ。
>
> 1. **$0$を除く集合の平方元・非平方元の個数とオイラーの規準**
>    $\mathbb{F}_q^\times = \mathbb{F}_q \setminus \{0_{\mathbb{F}_q}\}$において、平方元の個数$\#(\mathbb{F}_q^\times)^2$と非平方元の個数$\#\bigl(\mathbb{F}_q^\times \setminus (\mathbb{F}_q^\times)^2\bigr)$はいずれも$\frac{q - 1}{2}$であり、すべての$a \in \mathbb{F}_q$に対して$\mathbb{F}_q$内の等式
>
>    $$
>    a^{(q - 1)/2} = \chi_2(a)\cdot 1_{\mathbb{F}_q}
>    $$
>
>    が成り立つ（ただし右辺は、整数$\chi_2(a) \in \{-1, 0, 1\}$を$\mathbb{F}_q$の素体へ写した元$0_{\mathbb{F}_q}, 1_{\mathbb{F}_q}, -1_{\mathbb{F}_q}$を意味する）。
> 2. **完全乗法性と指標和の相殺**
>    すべての$a, b \in \mathbb{F}_q$に対して整数$\mathbb{Z}$内で
>
>    $$
>    \begin{aligned}
>    \chi_2(ab) &= \chi_2(a)\chi_2(b), \\
>    \sum_{a \in \mathbb{F}_q} \chi_2(a) &= 0
>    \end{aligned}
>    $$
>
>    が成り立つ。
> 3. **方程式$y^2 = a$の解の個数**
>    すべての$a \in \mathbb{F}_q$に対して、
>
>    $$
>    \#\{y \in \mathbb{F}_q : y^2 = a\} = 1 + \chi_2(a)
>    $$
>
>    が成り立つ。
> 4. **拡大体の指標の基礎体への制限**
>    任意の$n \in \mathbb{N}$と部分体$\mathbb{F}_q \subset \mathbb{F}_{q^n}$の任意の元$a \in \mathbb{F}_q$に対して、
>
>    $$
>    \chi_{2,n}(a) = \bigl(\chi_2(a)\bigr)^n
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:finite-fields#lem-26-4|第{n}章 補題 {n}.4-->[第26章 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->（および<!--ref:finite-fields#thm-26-2|定理 {n}.2-->[定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->）より、$0$を除いた乗法群$\mathbb{F}_q^\times$は位数$q - 1$の巡回群であるため、ある生成元$g \in \mathbb{F}_q^\times$が存在して$\mathbb{F}_q^\times = \{g^0, g^1, \dots, g^{q - 2}\}$と書ける。

$a = g^k \in \mathbb{F}_q^\times$（$0 \le k \le q - 2$）が平方元であること、すなわちある$y = g^m \in \mathbb{F}_q^\times$で$g^k = g^{2m}$となることは、$k \equiv 2m \pmod{q - 1}$を満たす整数$m$が存在することと同値である。$q - 1 = 2e$は偶数なので、この合同式に解があることと$k$が偶数であることは同値である。$0 \le k \le 2e - 1$のうち偶数と奇数は$e = \frac{q - 1}{2}$個ずつあるため、$\mathbb{F}_q^\times$内の平方元と非平方元はともに$\frac{q - 1}{2}$個ずつ存在する。

さらに$a = g^k$に対し、$\mathbb{F}_q$内で$(g^e)^2 = g^{q - 1} = 1_{\mathbb{F}_q}$かつ$g$の位数が$q - 1 > e$より$g^e \ne 1_{\mathbb{F}_q}$であるから、$X^2 - 1_{\mathbb{F}_q} = (X - 1_{\mathbb{F}_q})(X + 1_{\mathbb{F}_q}) = 0$の解として$g^e = -1_{\mathbb{F}_q}$が定まる（$p \ge 3$ゆえ$1_{\mathbb{F}_q} \ne -1_{\mathbb{F}_q}$）。したがって$a^e = (g^e)^k = (-1_{\mathbb{F}_q})^k$は、$k$が偶数のとき$1_{\mathbb{F}_q}$、奇数のとき$-1_{\mathbb{F}_q}$となる。また$a = 0_{\mathbb{F}_q}$のときは$e \ge 1$より$0_{\mathbb{F}_q}^e = 0_{\mathbb{F}_q} = 0\cdot 1_{\mathbb{F}_q}$である。以上より、すべての$a \in \mathbb{F}_q$で$a^e = \chi_2(a)\cdot 1_{\mathbb{F}_q}$が成り立つ。

**(2)** $a = 0_{\mathbb{F}_q}$または$b = 0_{\mathbb{F}_q}$のときは$ab = 0_{\mathbb{F}_q}$より両辺とも$0$となる。$a = g^k,\ b = g^\ell \in \mathbb{F}_q^\times$のときは$ab = g^{k + \ell}$であるから、$(-1)^{k + \ell} = (-1)^k(-1)^\ell$より整数$\mathbb{Z}$での乗法性が従う<!--mn:mn-29-2-->。また(1)から$\chi_2(a) = 1$の元と$\chi_2(a) = -1$の元が同数$\frac{q - 1}{2}$個ずつあり、$\chi_2(0_{\mathbb{F}_q}) = 0$であるため、$\sum_{a \in \mathbb{F}_q}\chi_2(a) = \frac{q - 1}{2} - \frac{q - 1}{2} = 0$となる。

::: margin mn-29-2 | 別の証明と背景 | 整数$\mathbb{Z}$での乗法性が従う
(1)のオイラーの規準だけからも、$(ab)^e = a^e b^e$より$\chi_2(ab)\cdot 1_{\mathbb{F}_q} = \chi_2(a)\chi_2(b)\cdot 1_{\mathbb{F}_q}$となり、二つの値$\chi_2(ab), \chi_2(a)\chi_2(b)$はともに$\{-1, 0, 1\}$に属し奇標数$p \ge 3$でこの$3$元を体$\mathbb{F}_q$へ写す写像$m \mapsto m\cdot 1_{\mathbb{F}_q}$が単射であるため、$\mathbb{Z}$内の乗法性が直ちに従います。これに対し、一般の指標和$S_1(f)$は三つの値に限られず、冒頭の例で実際に$2$になります。法$p$での値だけでは整数としての和は決まりません。
:::

**(3)** $a = 0_{\mathbb{F}_q}$のとき体には零因子がないため$y^2 = 0_{\mathbb{F}_q} \iff y = 0_{\mathbb{F}_q}$となり解は$1 = 1 + 0 = 1 + \chi_2(0_{\mathbb{F}_q})$個である。$a \in (\mathbb{F}_q^\times)^2$のときはある$y_0 \in \mathbb{F}_q^\times$で$y_0^2 = a$が成り立ち、$y^2 - y_0^2 = (y - y_0)(y + y_0) = 0$と$p \ge 3$（すなわち$y_0 \ne -y_0$）より相異なる$2 = 1 + 1 = 1 + \chi_2(a)$個の解$y = \pm y_0$を持つ。$a \in \mathbb{F}_q^\times \setminus (\mathbb{F}_q^\times)^2$のときは解が存在せず$0 = 1 + (-1) = 1 + \chi_2(a)$個である。

**(4)** $a = 0_{\mathbb{F}_q}$では$0 = 0^n$となり自明である。$a \in \mathbb{F}_q^\times$に対しては、$\mathbb{F}_{q^n}$におけるオイラーの規準（(1)を$q^n$に適用したもの）を用いると、指数部分

$$
\frac{q^n - 1}{2} = \frac{q - 1}{2}\,(1 + q + q^2 + \cdots + q^{n - 1})
$$

より$\mathbb{F}_{q^n}$内で

$$
\begin{aligned}
\chi_{2,n}(a)\cdot 1_{\mathbb{F}_{q^n}}
&= a^{(q^n - 1)/2} \\
&= \bigl(a^{(q - 1)/2}\bigr)^{1 + q + \cdots + q^{n - 1}} \\
&= \bigl(\chi_2(a)\cdot 1_{\mathbb{F}_{q^n}}\bigr)^{1 + q + \cdots + q^{n - 1}}
\end{aligned}
$$

が成り立つ。ここで$q$は奇数ゆえ$1 + q + \cdots + q^{n - 1} \equiv n \pmod 2$である。さらに$1_{\mathbb{F}_{q^n}} \ne -1_{\mathbb{F}_{q^n}}$（標数$p \ge 3$）ゆえ両辺の整数値$\pm 1$は一意に決定され、$\chi_{2,n}(a) = (\chi_2(a))^n$を得る。$\blacksquare$

補題 29.1 (3)の注意として、もし$q$が偶数（標数$p = 2$）ならすべての元が$y \mapsto y^2$で$1$対$1$に写るため、解の個数は常に$1$個になり、二次指標$\chi_2$による符号の分解自体が成立しない。<!--ref:hasse-derivatives#sec-29-1|§{n}.1-->[§29.1](#sec-29-1)<!--/ref-->〜<!--ref:hasse-derivatives#sec-29-2|§{n}.2-->[§29.2](#sec-29-2)<!--/ref-->および次章で二重被覆$y^2 = f(x)$の点数を扱う際に**$q$が奇数**と仮定する理由はここにある。

---

<a id="sec-29-2"></a>
## §29.2 有理点の数え上げと二次ひねり

::: prereq
### 多項式の根の個数上界 | <!--ref:finite-fields#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref-->
体上の次数$d$の非零多項式が持つ根は高々$d$個であること。

### 奇標数の二重被覆の滑らかな射影モデルと無限遠点個数 | <!--ref:congruence-zeta#def-28-1|第{n}章 §{n}.1 定義 {n}.1-->[第28章 §28.1 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->・<!--ref:congruence-zeta#prop-28-1|命題 {n}.1-->[命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->
奇標数における無平方多項式$f$が定める二重被覆$y^2 = f(x)$の滑らかな射影モデル$C$（無限遠チャート重み$m = \lceil d/2\rceil$、$N_n = N_n^{\mathrm{aff}} + N_n^\infty$）、種数$g = \lfloor(d - 1)/2\rfloor$、および$N_n^\infty$の分類。

### 点個数の平方根誤差と曲線版リーマン予想の同値性 | <!--ref:congruence-zeta#thm-28-2|第{n}章 §{n}.4 定理 {n}.2-->[第28章 §28.4 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->
すべての拡大次数$n \in \mathbb{N}$にわたる評価$\lvert N_n - (q^n + 1)\rvert \le C_0\,q^{n/2}$が曲線版リーマン予想とハッセ＝ヴェイユ境界$\lvert N_n - (q^n + 1)\rvert \le 2g\,q^{n/2}$と同値であること。

### 二次指標$\chi_2$とオイラーの規準 | <!--ref:hasse-derivatives#def-29-1|§{n}.1 定義 {n}.1-->[§29.1 定義 29.1](#def-29-1)<!--/ref-->・<!--ref:hasse-derivatives#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->
整数値二次指標$\chi_{2,n}$、方程式$y^2 = a$の解の個数$1 + \chi_{2,n}(a)$、および基礎体への制限$\chi_{2,n}(a) = (\chi_2(a))^n$。
:::

### 有理点個数の二次指標和表示と二次ひねり

<!--ref:hasse-derivatives#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->と<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->を結びつけると、奇標数の二重被覆$y^2 = f(x)$のアフィン有理点個数$N_n^{\mathrm{aff}}$と、無限遠点を含めた滑らかな射影モデル$C$の有理点個数$N_n$が、指標和によって表される。

<a id="thm-29-1"></a>
> **定理 29.1（無条件：有理点個数の二次指標和表示と二次ひねり恒等式）**
> 奇素数冪$q$に対し、位数$q$の有限体$\mathbb{F}_q$上の次数$d \ge 1$の無平方多項式$f(x) = a_d x^d + \cdots + a_0 \in \mathbb{F}_q[x]$（$a_d \in \mathbb{F}_q^\times$）が定める奇標数の二重被覆$y^2 = f(x)$の滑らかな射影モデルを$C$とし、その$\mathbb{F}_{q^n}$有理点個数を$N_n = N_n^{\mathrm{aff}} + N_n^\infty$（<!--ref:congruence-zeta#def-28-1|第{n}章 定義 {n}.1-->[第28章 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->）とする。各$n \in \mathbb{N}$に対して指標和
>
> $$
> S_n(f) := \sum_{x \in \mathbb{F}_{q^n}} \chi_{2,n}\bigl(f(x)\bigr) \in \mathbb{Z}
> $$
>
> を定める（とくに$S_1(f) = \sum_{x \in \mathbb{F}_q}\chi_2(f(x))$）。このとき次が成り立つ。
>
> 1. **アフィン有理点の個数表示**
>    すべての$n \in \mathbb{N}$に対して
>
>    $$
>    N_n^{\mathrm{aff}} = q^n + \sum_{x \in \mathbb{F}_{q^n}} \chi_{2,n}\bigl(f(x)\bigr) = q^n + S_n(f)
>    $$
>
>    が成り立つ。とくに$n = 1$では$N_1^{\mathrm{aff}} = q + S_1(f)$である。
> 2. **無限遠点を含めた射影有理点の個数$N_n$**
>    <!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->を合わせると、すべての$n \in \mathbb{N}$に対して
>
>    $$
>    N_n =
>    \begin{cases}
>    q^n + 1 + S_n(f) & \text{（$d$が奇数のとき）}, \\
>    q^n + 1 + \bigl(\chi_2(a_d)\bigr)^n + S_n(f) & \text{（$d$が偶数のとき）}
>    \end{cases}
>    $$
>
>    が成り立つ。いずれの場合も$\bigl\lvert \bigl(N_n - (q^n + 1)\bigr) - S_n(f)\bigr\rvert \le 1$である。
> 3. **二次ひねり（quadratic twist）恒等式**
>    非平方元$c \in \mathbb{F}_q^\times \setminus (\mathbb{F}_q^\times)^2$（すなわち$\chi_2(c) = -1$）をとり、無平方多項式$cf(x)$が定める曲線$y^2 = cf(x)$の滑らかな射影モデルを$C^{(c)}$と書く。このときすべての$n \in \mathbb{N}$に対して
>
>    $$
>    S_n(cf) = (-1)^n S_n(f)
>    $$
>
>    が成り立つ。さらに$n$の偶奇に応じて、次の関係が成立する。
>    - $n$が奇数のとき（とくに$n = 1$）：
>
>      $$
>      \begin{aligned}
>      N_n^{\mathrm{aff}}(C) + N_n^{\mathrm{aff}}(C^{(c)}) &= 2q^n, \\
>      N_n(C) + N_n(C^{(c)}) &= 2(q^n + 1),
>      \end{aligned}
>      $$
>
>    - $n$が偶数のとき：
>
>      $$
>      \begin{aligned}
>      N_n^{\mathrm{aff}}(C^{(c)}) &= N_n^{\mathrm{aff}}(C), \\
>      N_n(C^{(c)}) &= N_n(C).
>      \end{aligned}
>      $$

**証明.** **(1)** アフィン曲線$y^2 = f(x)$の$\mathbb{F}_{q^n}$有理点全体は、各$x \in \mathbb{F}_{q^n}$を固定するごとに$y^2 = f(x)$を満たす$y \in \mathbb{F}_{q^n}$の集合へ分解される。<!--ref:hasse-derivatives#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref--> (3)を有限体$\mathbb{F}_{q^n}$と元$a = f(x) \in \mathbb{F}_{q^n}$に適用すれば、各$x$上の点の個数は$1 + \chi_{2,n}(f(x))$であるから、$x \in \mathbb{F}_{q^n}$全体で和をとると

$$
N_n^{\mathrm{aff}} = \sum_{x \in \mathbb{F}_{q^n}} \bigl(1 + \chi_{2,n}(f(x))\bigr) = q^n + S_n(f)
$$

を得る。

**(2)** <!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->により、無限遠点の個数$N_n^\infty$は、$d$が奇数ならば$1$となる。また$d$が偶数ならば、$a_d \in \mathbb{F}_q^\times$が$\mathbb{F}_{q^n}$で平方元になるとき$2$、非平方元のとき$0$である。すなわち$a_d$が$\mathbb{F}_q$の平方元ならすべての$n$で$N_n^\infty = 2$、非平方元なら$N_n^\infty = 1 + (-1)^n$となる。<!--ref:hasse-derivatives#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref--> (4)より$\chi_{2,n}(a_d) = (\chi_2(a_d))^n$であるため、偶数$d$に対しては$\chi_2(a_d) = 1$でも$-1$でも$N_n^\infty = 1 + (\chi_2(a_d))^n$と一括して書ける。これに(1)を加えれば$N_n = N_n^{\mathrm{aff}} + N_n^\infty$の公式が従い、$(\chi_2(a_d))^n \in \{-1, 1\}$より差の絶対値は高々$1$である。

**(3)** $c \in \mathbb{F}_q^\times$かつ$f$が無平方ゆえ、$cf$も最高次係数$c a_d \ne 0$を持つ次数$d$の無平方多項式である。<!--ref:hasse-derivatives#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref--> (2), (4)より任意の$x \in \mathbb{F}_{q^n}$で

$$
\begin{aligned}
\chi_{2,n}\bigl(cf(x)\bigr)
&= \chi_{2,n}(c)\,\chi_{2,n}\bigl(f(x)\bigr) \\
&= \bigl(\chi_2(c)\bigr)^n \chi_{2,n}\bigl(f(x)\bigr) \\
&= (-1)^n \chi_{2,n}\bigl(f(x)\bigr)
\end{aligned}
$$

となる。これを$x \in \mathbb{F}_{q^n}$について和をとれば$S_n(cf) = (-1)^n S_n(f)$を得る。

したがって(1)より$N_n^{\mathrm{aff}}(C^{(c)}) = q^n + (-1)^n S_n(f)$である。$n$が奇数ならば$N_n^{\mathrm{aff}}(C) + N_n^{\mathrm{aff}}(C^{(c)}) = 2q^n$となる。さらに無限遠点も$d$が奇数なら$1 + 1 = 2$であり、$d$が偶数なら$\chi_2(c a_d) = -\chi_2(a_d)$と$n$の奇偶性より$(-\chi_2(a_d))^n = -(\chi_2(a_d))^n$となるため、

$$
\bigl\{1 + (\chi_2(a_d))^n\bigr\} + \bigl\{1 + (-\chi_2(a_d))^n\bigr\} = 2
$$

から$N_n(C) + N_n(C^{(c)}) = 2(q^n + 1)$が成り立つ。

$n$が偶数ならば$(-1)^n = 1$および$(\chi_2(c a_d))^n = (\chi_2(a_d))^n$ゆえ$N_n^{\mathrm{aff}}$と$N_n$の双方が一致する。実際、$n$が偶数のときは$\chi_{2,n}(c) = (-1)^n = 1$より$c = \gamma^2$を満たす$\gamma \in \mathbb{F}_{q^n}^\times$が存在する。ここで次章の重複度$m$とは別に、ここだけは<!--ref:congruence-zeta#def-28-1|第{n}章 定義 {n}.1-->[第28章 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->の$m = \lceil d/2\rceil$を用いると、アフィンチャート上の写像$(x, y) \mapsto (x, \gamma y)$は変換$w = x^{-1},\ z = y x^{-m}$を通じて無限遠チャート$U_\infty$上の写像$(w, z) \mapsto (w, z_1) := (w, \gamma z)$（$z_1^2 = (\gamma z)^2 = c\widetilde{f}(w)$）にも整合的に延びるため、滑らかな射影モデル$C$と$C^{(c)}$自身が$\mathbb{F}_{q^n}$上で同型になる。$\blacksquare$

### 偶数次数の検算：無限遠点の寄与

$d$が偶数のときに無限遠点の項$\chi_2(a_d)$を含める必要がある理由を、$\mathbb{F}_5$上の$g = 0$の例$f(x) = x^2 - 1 \in \mathbb{F}_5[x]$（$d = 2$、$a_2 = 1$）とその二次ひねり$2f(x) = 2x^2 - 2$（$a_2' = 2$）で直接検算しよう（一般の$2$次無平方多項式は<!--ex:hasse-derivatives#exr-29-1|問題 {n}.1-->[問題 29.1](../exercises/ex29.md#exr-29-1)<!--/ex--> (2)で扱い、一般次数のハッセ＝ヴェイユ境界は次章で証明する）。

- **$f(x) = x^2 - 1$**：
  $x = 0$で$f(0) = 4$（$\chi_2 = +1$、解$2$個）、$x = 1, 4$で$f(x) = 0$（$\chi_2 = 0$、解各$1$個）、$x = 2, 3$で$f(x) = 3$（$\chi_2 = -1$、解$0$個）。したがって$S_1(f) = 1 + 0 - 1 - 1 + 0 = -1$、$N_1^{\mathrm{aff}}(C) = 5 + (-1) = 4$となる。ここに$a_2 = 1$（平方元）の無限遠点$N_1^\infty(C) = 1 + \chi_2(1) = 2$を加えると、$N_1(C) = 4 + 2 = 6 = q + 1$となる。
- **二次ひねり$2f(x) = 2(x^2 - 1)$**：
  $x = 0$で$3$（$\chi_2 = -1$、解$0$個）、$x = 1, 4$で$0$（$\chi_2 = 0$、解各$1$個）、$x = 2, 3$で$1$（$\chi_2 = +1$、解各$2$個）。したがって$S_1(2f) = -1 + 0 + 1 + 1 + 0 = +1 = -S_1(f)$、$N_1^{\mathrm{aff}}(C^{(2)}) = 5 + 1 = 6$となる。今度は$a_2' = 2$（非平方元）より$N_1^\infty(C^{(2)}) = 1 + \chi_2(2) = 0$であるため、射影モデルの点数もやはり$N_1(C^{(2)}) = 6 + 0 = 6 = q + 1$となる。

アフィン点だけを見ると$N_1^{\mathrm{aff}}$は$q - 1 = 4$や$q + 1 = 6$と異なる値をとるが、無限遠点$N_1^\infty$を加えることで種数$0$の等式$N_1 = q + 1$が保たれる。

### 次章への橋渡し：指標和を片側の上界へ帰着させる

定理 29.1 と次章（<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->）のステパノフ法がどう噛み合うかを確認しよう。基礎体$\mathbb{F}_q$上で$e := \frac{q - 1}{2}$とし、$\mathbb{F}_q$を$f(x)^e$の値によって次の$3$つの互いに素な部分集合へ分割する：

$$
\begin{aligned}
\mathcal{R}_0(f) &:= \{x \in \mathbb{F}_q : f(x) = 0_{\mathbb{F}_q}\}, \\
\mathcal{R}_+(f) &:= \{x \in \mathbb{F}_q : f(x)^e = 1_{\mathbb{F}_q}\}, \\
\mathcal{R}_-(f) &:= \{x \in \mathbb{F}_q : f(x)^e = -1_{\mathbb{F}_q}\}.
\end{aligned}
$$

それぞれの元の個数を$R_0 := \#\mathcal{R}_0(f),\ R_+ := \#\mathcal{R}_+(f),\ R_- := \#\mathcal{R}_-(f)$とおく（なお$R_+, R_-$は次章で$N_+, N_-$と書く）。<!--ref:hasse-derivatives#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref--> (1)より、$x \in \mathcal{R}_+(f) \iff \chi_2(f(x)) = 1$、$x \in \mathcal{R}_-(f) \iff \chi_2(f(x)) = -1$であるから、

$$
\begin{aligned}
R_0 + R_+ + R_- &= q, \\
S_1(f) &= R_+ - R_-
\end{aligned}
$$

が成り立つ。さらに$f$は次数$d$の非零多項式ゆえ$0 \le R_0 \le d$である。上の$2$式から$R_-$または$R_+$を消去すると、

$$
\begin{aligned}
S_1(f) &= 2R_+ + R_0 - q, \\
S_1(f) &= q - R_0 - 2R_-
\end{aligned}
$$

が得られる。非平方元$c \in \mathbb{F}_q^\times \setminus (\mathbb{F}_q^\times)^2$による二次ひねり$cf$を考えると、$\chi_2(cf(x)) = -\chi_2(f(x))$ゆえ$\mathcal{R}_-(f) = \mathcal{R}_+(cf)$、すなわち$R_-(f) = R_+(cf)$である。

::: tip ここを覚えておこう（後の章への伏線）
次章（<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->）の主目標は、$\mathcal{R}_+(f) = \{x \in \mathbb{F}_q : f(x)^{(q-1)/2} = 1_{\mathbb{F}_q}\}$の要素数$R_+(f)$（次章では$N_+$と書く）を**上から抑えること**である。任意の次数$d$の無平方多項式$f$に対して上界$R_+(f) \le \frac{q}{2} + C_d\sqrt{q}$が示せれば、それを$f$に当てて$S_1(f) \le d + 2C_d\sqrt{q}$を得ると同時に、二次ひねり$cf$への適用と$R_-(f) = R_+(cf)$から下界$S_1(f) \ge -d - 2C_d\sqrt{q}$も得る。拡大体$\mathbb{F}_{q^n}$ごとにその体の非平方元$c_n \in \mathbb{F}_{q^n}^\times \setminus (\mathbb{F}_{q^n}^\times)^2$を選び直して$f$と$c_n f$に適用すれば（偶数$n$では基礎体の$c$が平方元になるため）、定理 29.1 (2)と<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->を通じて曲線版リーマン予想が導かれる。
:::

---

<a id="sec-29-3"></a>
## §29.3 ハッセ微分の定義と基本法則

::: prereq
### 環準同型と多項式環の次数公式・根の重複度 | <!--ref:finite-fields#def-26-1|第{n}章 §{n}.1 定義 {n}.1-->[第26章 §26.1 定義 26.1](./ch26-polynomial-rings-and-finite-fields.md#def-26-1)<!--/ref-->・<!--ref:finite-fields#def-26-3|§{n}.3 定義 {n}.3-->[§26.3 定義 26.3](./ch26-polynomial-rings-and-finite-fields.md#def-26-3)<!--/ref-->・<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref-->
環準同型、体上の多項式環$K[X]$における形式的定義と次数公式、および$(X - a)^m \mid F(X)$による根の重複度。

### 有限体$\mathbb{F}_q$の存在と一意性 | <!--ref:finite-fields#thm-26-2|第{n}章 §{n}.7 定理 {n}.2-->[第26章 §26.7 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->
有限体$\mathbb{F}_q$（$q = p^r$）とその拡大体$\mathbb{F}_{q^n}$の存在と一意性。

### 形式微分・標数$p$の二項恒等式とフロベニウス準同型 | <!--ref:finite-fields#lem-26-3|第{n}章 §{n}.5 補題 {n}.3-->[第26章 §26.5 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref-->・<!--ref:frobenius-function-field#sec-27-1|第{n}章 §{n}.1-->[第27章 §27.1](./ch27-frobenius-and-polynomial-zeta.md#sec-27-1)<!--/ref-->
標数$p$の可換環において$1 \le k \le p - 1$で$p \mid \binom{p}{k}$および$(A + B)^p = A^p + B^p$が成り立つこと。

### 点個数の平方根誤差と曲線版リーマン予想の同値性 | <!--ref:congruence-zeta#thm-28-2|第{n}章 §{n}.4 定理 {n}.2-->[第28章 §28.4 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->
標数$p$を固定して拡大次数$n \to \infty$で点個数を評価する枠組み。
:::

### 通常微分の崩壊と形式展開への転換

本節から<!--ref:hasse-derivatives#sec-29-5|§{n}.5-->[§29.5](#sec-29-5)<!--/ref-->までは、標数$p = 2$や標数$0$を含む任意の体$K$上でハッセ微分の理論を展開する（多項式$F(X)$との混同を避けるため、一般の体は$K$と書く）。

次章（<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->）では点集合$\mathcal{R}_+(f)$上で各点ごとに**少なくとも$m$**（$m \asymp \sqrt{q}$）の重複度を持つ補助多項式$P(X)$を扱う。「多項式$P(X)$が点$c$で重複度$m$以上を持つこと」をどうやって判定すればよいだろうか。

標数$0$の体上の多項式であれば、答えはテイラー展開

$$
P(X) = \sum_{k=0}^{\deg P} \frac{P^{(k)}(c)}{k!}\,(X - c)^k
$$

である。係数$\frac{P^{(k)}(c)}{k!}$は通常微分の反復$P^{(k)}(c)$を$k!$で割って求まるため、$0 \le k < m$に対して$P^{(k)}(c) = 0$を確かめれば十分であった。

ところが有限体$\mathbb{F}_q$（標数$p$）では、この手順が壊れてしまう。たとえば$\mathbb{F}_3[X]$上の多項式$F(X) = (X - 1)^3 = X^3 - 1$に通常の形式微分$F \mapsto F'$を順次適用すると、$3 \equiv 0 \pmod 3$であるから

$$
\begin{aligned}
F'(X) &= 3X^2 = 0, \\
F''(X) &= F^{(3)}(X) = 0
\end{aligned}
$$

となる。$F(X)$は$X = 1$で重複度$3$の根を持つにもかかわらず、$1$階微分以上の導関数がすべて恒等的に零になる。

一般の標数$p > 0$の体$K$でも、任意の多項式$F(X) = \sum_{j=0}^N c_j X^j \in K[X]$に対して

$$
F^{(k)}(X) = \sum_{j=k}^N j(j - 1)\cdots(j - k + 1)\,c_j X^{j - k}
$$

の係数は$j(j - 1)\cdots(j - k + 1) = k!\binom{j}{k}$であり、$k \ge p$では$p \mid k!$ゆえ一律に$F^{(k)}(X) = 0$となる。しかも<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->を適用するには標数$p$を固定したまま$q^n \to \infty$とするため、必要な重複度$m \asymp q^{n/2}$は標数$p$を追い越してしまう。通常の反復微分では$0 \le k < p$での消滅から重複度が少なくとも$p$であることは分かっても、$k \ge p$で常に消滅するため$p$以上の重複度どうしを区別できない<!--mn:mn-29-3-->。

::: margin mn-29-3 | なぜ$k \ge p$で情報が消えるのか | $p$以上の重複度どうしを区別できない
通常の反復微分では、まず$\binom{j}{k}$に$k!$を掛けて$j(j-1)\cdots(j-k+1)$を作り、あとから$k!$で割ろうとします。しかし標数$p$では$k \ge p$のとき$k! \equiv 0 \pmod p$なので、掛けた瞬間に分子の情報が$\bmod\, p$で失われ、しかも$0$で割ることもできなくなります。
:::

しかし、テイラー展開に本来必要だったのは$P^{(k)}(c)$ではなく$\frac{P^{(k)}(c)}{k!}$の方であった。単項式$X^j$に新しい変数$T$を足して展開した式

$$
(X + T)^j = \sum_{k=0}^j \binom{j}{k}\,X^{j - k} T^k
$$

を見れば、**整数の段階で$j(j - 1)\cdots(j - k + 1)$を$k!$で割った商が整数の二項係数**$\binom{j}{k}$として最初から係数に現れている。したがって$F(X + T)$を$T$の多項式として展開したときの$T^k$の係数を取り出せば、標数$p$でも割り算なしに定義できる。

---

### ハッセ微分作用素の定義

この着想を定式化したのが、1936年に**ヘルムート・ハッセ**（Helmut Hasse）が導入した次の作用素である（[`[Has1936]`](../references/bibliography.md#bib-has1936)）。

<a id="def-29-2"></a>
> **定義 29.2（多項式環上のハッセ微分作用素$D^{(k)}$）**
> 任意の体$K$（標数$p = 2$、奇素数$p \ge 3$、標数$0$を含む）上の多項式環$K[X]$を考える。不定元$T$を追加した多項式環$(K[X])[T] = K[X, T]$において、任意の多項式$F(X) = \sum_{j=0}^N c_j X^j \in K[X]$に$X \mapsto X + T$を代入し、$T$のべきで整理した式を
>
> $$
> F(X + T) = \sum_{k=0}^{\infty} \bigl(D^{(k)}F\bigr)(X)\,T^k
> $$
>
> と書く（十分大きい$k$に対して係数は$0$の有限和である）。ここで$T^k$の係数として一意に定まる多項式$(D^{(k)}F)(X) \in K[X]$を与える写像$D^{(k)}\colon K[X] \to K[X]$（$k \in \mathbb{Z}_{\ge 0}$）を、**第$k$ハッセ微分作用素**（$k$-th Hasse derivative）という（$D^{(k)}F$を$F$の第$k$ハッセ導関数とも呼ぶ）。

$F = 0$のときはすべての$k \ge 0$で$D^{(k)}0 = 0$である。$F \ne 0$（$N = \deg F \ge 0$）に対して二項定理を$F(X + T) = \sum_{j=0}^N c_j (X + T)^j$に適用し$T^k$の係数を抜き出せば、

$$
\bigl(D^{(k)}F\bigr)(X) = \sum_{j=k}^N \binom{j}{k}\,c_j X^{j - k}
$$

が得られる（$k > N$または$F = 0$のときは空和として$0$、また$\binom{j}{k}$は整数$\binom{j}{k} \in \mathbb{Z}$に$1_K$を掛けたものを意味する）。とくに単項式$X^j$に対しては

$$
D^{(k)}(X^j) =
\begin{cases}
\binom{j}{k} X^{j - k} & (0 \le k \le j), \\
0 & (k > j)
\end{cases}
$$

となる。$k = 0$では$D^{(0)}F = F$（恒等作用素）、$k = 1$では$D^{(1)}F = F'$（通常の$1$階微分）に一致し、一般の$k \ge 0$に対して通常の$k$階微分との間には

$$
F^{(k)}(X) = k!\,\bigl(D^{(k)}F\bigr)(X)
$$

が成り立つ。標数$0$の体では$k! \ne 0$なので$D^{(k)}F = \frac{1}{k!}F^{(k)}$にほかならないが、標数$p > 0$で$k \ge p$なら階乗$k!$が体$K$内で$0$となり、$F^{(k)} = 0$から$D^{(k)}F$を復元できない。

なお、ハッセ微分$D^{(k)}$を使っても$k \ge p$で常に非零になるとは限らない点に注意しよう。たとえば$F(X) = X^p \in \mathbb{F}_p[X]$では

$$
(X + T)^p = X^p + T^p
$$

であるため、$D^{(0)}(X^p) = X^p$と$D^{(p)}(X^p) = 1$は非零だが、途中の$1 \le k \le p - 1$では$D^{(k)}(X^p) = 0$となる。さらに$F(X) = X^{p^2} \in \mathbb{F}_p[X]$であれば$(X + T)^{p^2} = X^{p^2} + T^{p^2}$より、$k = p$を含む$1 \le k \le p^2 - 1$でも$D^{(k)}(X^{p^2}) = 0$と消え、$k = p^2$で再び$D^{(p^2)}(X^{p^2}) = 1 \ne 0$が現れる<!--mn:mn-29-4-->。各階$k \ge 0$について$D^{(k)}(X^k) = 1$なので、どの階の作用素$D^{(k)}$も零写像ではない。非零多項式$F$の最初に$(D^{(k)}F)(a) \ne 0$となる階数$k$が、<!--ref:hasse-derivatives#sec-29-5|§{n}.5-->[§29.5](#sec-29-5)<!--/ref-->の<!--ref:hasse-derivatives#thm-29-3|定理 {n}.3-->[定理 29.3](#thm-29-3)<!--/ref-->で示すように点$a$における根の重複度を捉える。

::: margin mn-29-4 | 途中の階数は消え得る | $k = p^2$で再び$D^{(p^2)}(X^{p^2}) = 1 \ne 0$が現れる
単項式$X^j$で$D^{(k)}(X^j) \ne 0$となる階数$k$のパターンは、$j, k$の$p$進展開の各桁の大小関係で完全に決まります（<!--ex:hasse-derivatives#exr-29-2|問題 {n}.2-->[問題 29.2](../exercises/ex29.md#exr-29-2)<!--/ex-->）。
:::

---

### ハッセ微分作用素の基本演算規則

二項係数の組合せ恒等式に帰着させず、「$F(X + T)$の展開係数」という定義に立ち返ることで、ハッセ微分の基本法則がまとめて証明できる。

<a id="thm-29-2"></a>
> **定理 29.2（ハッセ微分作用素の基本法則）**
> 任意の体$K$上の多項式環$K[X]$におけるハッセ微分作用素$D^{(k)}$（$k \in \mathbb{Z}_{\ge 0}$）について、次の法則が成り立つ。
>
> 1. **$K$-線形性と次数の評価**
>    任意の$F, G \in K[X]$と$a, b \in K$に対して$D^{(k)}(aF + bG) = a\,D^{(k)}F + b\,D^{(k)}G$。また$k > \deg F$ならば（$F = 0$のときの$\deg 0 = -\infty$を含め）$D^{(k)}F = 0$であり、$D^{(k)}F \ne 0$ならば$\deg(D^{(k)}F) \le \deg F - k$が成り立つ。
> 2. **積の法則（一般ライプニッツ則）**
>    任意の$F, G \in K[X]$と$k \in \mathbb{Z}_{\ge 0}$に対して、
>
>    $$
>    D^{(k)}(FG) = \sum_{i=0}^{k} \bigl(D^{(i)}F\bigr)\bigl(D^{(k - i)}G\bigr)
>    $$
>
>    が成り立つ。一般に$r$個の多項式$F_1, \dots, F_r \in K[X]$の積に対しては
>
>    $$
>    D^{(k)}(F_1 F_2 \cdots F_r) = \sum_{\substack{i_1 + i_2 + \cdots + i_r = k \\ i_1, \dots, i_r \ge 0}} \bigl(D^{(i_1)}F_1\bigr)\bigl(D^{(i_2)}F_2\bigr)\cdots\bigl(D^{(i_r)}F_r\bigr)
>    $$
>
>    が成り立つ。
> 3. **反復合成則**
>    すべての$k, \ell \in \mathbb{Z}_{\ge 0}$と$F \in K[X]$に対して、
>
>    $$
>    D^{(k)}\bigl(D^{(\ell)}F\bigr) = \binom{k + \ell}{k}\,D^{(k + \ell)}F = D^{(\ell)}\bigl(D^{(k)}F\bigr)
>    $$
>
>    が成り立つ。とくにすべての$k \ge 0$で$(D^{(1)})^k F = F^{(k)} = k!\,D^{(k)}F$であり、$\operatorname{char}(K) = p > 0$のときは$(D^{(1)})^p = p!\,D^{(p)} = 0$である。
> 4. **合成展開・アフィン式の代入・標数$p$の$q$乗則**
>    - 任意の$F, G \in K[X]$に対して、$F = 0$のときは$F(G(X + T)) = 0$であり、$F \ne 0$のときは$H(X, T) := G(X + T) - G(X) \in K[X, T]$とおくと（$G$が零多項式を含む定数多項式なら空和として$H(X, T) = 0$、$\deg G \ge 1$なら$H(X, T) = \sum_{j=1}^{\deg G} (D^{(j)}G)(X)\,T^j$）、$K[X, T]$内で
>
>      $$
>      F\bigl(G(X + T)\bigr) = \sum_{r=0}^{\deg F} \bigl(D^{(r)}F\bigr)\bigl(G(X)\bigr)\,H(X, T)^r
>      $$
>
>      が成り立つ（$r = 0$の項は$H^0 := 1$として$F(G(X))$と解釈する）。
>      とくにアフィン式$G(X) = \alpha X + \beta$（$\alpha, \beta \in K$）に対しては
>
>      $$
>      D^{(k)}\bigl(F(\alpha X + \beta)\bigr) = \alpha^k\,\bigl(D^{(k)}F\bigr)(\alpha X + \beta)
>      $$
>
>      が成り立つ（$\alpha = 0, k = 0$では$0^0 := 1$）。さらに単項因子$F(X) = (X - a)^m$（$a \in K,\ m \in \mathbb{Z}_{\ge 0}$）に対しては
>
>      $$
>      D^{(k)}\bigl((X - a)^m\bigr) =
>      \begin{cases}
>      \binom{m}{k}(X - a)^{m - k} & (0 \le k \le m), \\
>      0 & (k > m)
>      \end{cases}
>      $$
>
>      となる。
>    - 体$K$の標数が素数$p > 0$（$p = 2$も含む）であり、$q = p^r$（$r \in \mathbb{N}$）を素数冪とする。このとき任意の$A, B \in K[X]$に対して$(A + B)^q = A^q + B^q$が成り立ち、$X^q$のハッセ微分は
>
>      $$
>      \begin{aligned}
>      D^{(0)}(X^q) &= X^q, \\
>      D^{(q)}(X^q) &= 1, \\
>      D^{(k)}(X^q) &= 0 \quad (k \notin \{0, q\})
>      \end{aligned}
>      $$
>
>      で与えられる。さらに任意の$B \in K[X]$に対して
>
>      $$
>      D^{(k)}\bigl(B(X)^q\bigr) =
>      \begin{cases}
>      \bigl(D^{(k/q)}B(X)\bigr)^q & \text{（$q \mid k$のとき）}, \\
>      0 & \text{（$q \nmid k$のとき）}
>      \end{cases}
>      $$
>
>      が成り立ち、とくに**$0 \le k < q$を満たすすべての$k$**に対して任意の$A, B \in K[X]$で
>
>      $$
>      D^{(k)}\bigl(A(X)B(X)^q\bigr) = \bigl(D^{(k)}A(X)\bigr)\,B(X)^q
>      $$
>
>      が成立する。

**証明.** **(1)** 多項式環の代入写像$H(X) \mapsto H(X + T)$は$K$-線形環準同型であるため、$(aF + bG)(X + T) = a F(X + T) + b G(X + T)$が成り立つ。両辺の$T^k$の係数を比較すれば$D^{(k)}(aF + bG) = a D^{(k)}F + b D^{(k)}G$を得る。$F = 0$では任意の$k \ge 0$で$D^{(k)}F = 0$であり、$F \ne 0$では定義直後の表示式$\sum_{j=k}^{\deg F}\binom{j}{k}c_j X^{j - k}$から$k > \deg F$の消滅と次数評価が従う。

**(2)** 環準同型性から$(FG)(X + T) = F(X + T)\,G(X + T)$が成り立つ。右辺の積を展開すると

$$
\begin{aligned}
F(X + T)\,G(X + T)
&= \left(\sum_{i=0}^{\infty} \bigl(D^{(i)}F\bigr)(X)\,T^i\right)
\left(\sum_{j=0}^{\infty} \bigl(D^{(j)}G\bigr)(X)\,T^j\right) \\
&= \sum_{k=0}^{\infty} \left(\sum_{i=0}^{k} \bigl(D^{(i)}F\bigr)(X)\,\bigl(D^{(k - i)}G\bigr)(X)\right) T^k
\end{aligned}
$$

となり、左辺の$T^k$係数$D^{(k)}(FG)$と比較して一般ライプニッツ則を得る（通常の$k$階微分のライプニッツ則にある二項係数$\binom{k}{i}$が現れないのは、積の展開で$T^i$と$T^{k - i}$を掛けた$T^k$の係数を直接比較するため各項の係数が$1$になるからであり、標数$0$なら階乗$k!$で割った正規化と同じになる）。$r$個の積についても代入展開を順に掛け合わせるか帰納法で得られる。

**(3)** $2$つの不定元$T, U$を導入し、多項式環$K[X, T, U]$内で$F(X + T + U)$を$2$通りに展開する。まず$X + (T + U)$と見て定義を適用し、$(T + U)^m$を二項展開すると、

$$
\begin{aligned}
F\bigl(X + (T + U)\bigr)
&= \sum_{m=0}^{\infty} \bigl(D^{(m)}F\bigr)(X)\,(T + U)^m \\
&= \sum_{m=0}^{\infty} \bigl(D^{(m)}F\bigr)(X) \sum_{k + \ell = m} \binom{k + \ell}{k} T^k U^\ell
\end{aligned}
$$

となる。一方、$(X + T) + U$と見て最初に$U$のべきに展開し、続いて各係数$(D^{(\ell)}F)(X + T)$を$T$のべきに展開すると、

$$
\begin{aligned}
F\bigl((X + T) + U\bigr)
&= \sum_{\ell=0}^{\infty} \bigl(D^{(\ell)}F\bigr)(X + T)\,U^\ell \\
&= \sum_{\ell=0}^{\infty} \sum_{k=0}^{\infty} \Bigl(D^{(k)}\bigl(D^{(\ell)}F\bigr)\Bigr)(X)\,T^k U^\ell
\end{aligned}
$$

を得る。両辺の$T^k U^\ell$の係数を比較すれば<!--mn:mn-29-5-->$D^{(k)}(D^{(\ell)}F) = \binom{k + \ell}{k} D^{(k + \ell)}F$が得られ、右辺の対称性から$D^{(\ell)}(D^{(k)}F)$とも等しい。とくに$0$階は恒等写像$(D^{(1)})^0 F = F = F^{(0)} = 0!\,D^{(0)}F$であり、$\ell = 1$とした式$D^{(1)}(D^{(k)}F) = (k + 1)D^{(k + 1)}F$と$D^{(1)}H = H'$を用いて$k$について帰納すれば、すべての$k \ge 0$で$(D^{(1)})^k F = F^{(k)} = k!\,D^{(k)}F$を得る。したがって$\operatorname{char}(K) = p > 0$では$p! = 0$ゆえ$(D^{(1)})^p = 0$となる。

::: margin mn-29-5 | 証明のコツ | 両辺の$T^k U^\ell$の係数を比較すれば
加法定理$F(X + T + U)$を$X + (T + U)$と$(X + T) + U$の$2$通りに見るだけで、煩雑な和の組み替えなしに反復合成則$D^{(k)}D^{(\ell)} = \binom{k+\ell}{k}D^{(k+\ell)}$が導かれます。
:::

**(4)** 前半：$F = 0$のときは両辺とも$0$で成立する。$F \ne 0$とし、$K[X, T]$において$G(X + T) = G(X) + H(X, T)$と書く。$G = 0$または$\deg G = 0$なら$G(X + T) = G(X)$より$H(X, T) = 0$、$\deg G \ge 1$なら$H(X, T) = \sum_{j=1}^{\deg G} (D^{(j)}G)(X)\,T^j$である。$F(Y + U) = \sum_{r=0}^{\deg F} (D^{(r)}F)(Y)\,U^r \in K[Y, U]$（これは$K[Y, U]$の有限多項式恒等式である）に$Y = G(X),\ U = H(X, T)$を代入すれば、

$$
F\bigl(G(X + T)\bigr) = \sum_{r=0}^{\deg F} \bigl(D^{(r)}F\bigr)\bigl(G(X)\bigr)\,H(X, T)^r
$$

を得る。アフィン式$G(X) = \alpha X + \beta$のときは$G(X + T) = (\alpha X + \beta) + \alpha T$ゆえ$H(X, T) = \alpha T$となり、$T^k$係数を比較して$D^{(k)}(F(\alpha X + \beta)) = \alpha^k (D^{(k)}F)(\alpha X + \beta)$を得る（$\alpha = 0$のときは$F(\beta + 0\cdot T) = F(\beta)$ゆえ$k = 0$で$F(\beta)$、$k \ge 1$で$0$となり$0^0 := 1$の規約で一致する）。さらに$F(X) = X^m$（$m \in \mathbb{Z}_{\ge 0}$）と$\alpha = 1,\ \beta = -a$を代入すれば、単項因子$D^{(k)}((X - a)^m)$の公式が得られる。

後半：$\operatorname{char}(K) = p > 0$（$p = 2$も含む）とする。<!--ref:finite-fields#lem-26-3|第{n}章 補題 {n}.3-->[第26章 補題 26.3](./ch26-polynomial-rings-and-finite-fields.md#lem-26-3)<!--/ref--> (3)（あるいは<!--ref:frobenius-function-field#sec-27-1|第{n}章 §{n}.1-->[第27章 §27.1](./ch27-frobenius-and-polynomial-zeta.md#sec-27-1)<!--/ref-->）より、任意の$A, B \in K[X, T]$に対して$(A + B)^p = A^p + B^p$および帰納法により$(A + B)^q = A^q + B^q$（$q = p^r$）が成り立つ。

$B = 0$（零多項式）のときは$B^q = 0$および$D^{(j)}0 = 0$より主張の式はすべての$k \ge 0$で$0 = 0$となって成立する。以下$B \ne 0$（$M := \deg B \in \mathbb{Z}_{\ge 0}$）とする。$B(X + T) = \sum_{j=0}^M (D^{(j)}B)(X)\,T^j$の両辺を$q$乗し、$q$乗の加法性を繰り返し適用すると、

$$
\begin{aligned}
\bigl(B(X + T)\bigr)^q
&= \left(\sum_{j=0}^{M} \bigl(D^{(j)}B\bigr)(X)\,T^j\right)^{\!q} \\
&= \sum_{j=0}^{M} \bigl(D^{(j)}B(X)\bigr)^q\,T^{jq}
\end{aligned}
$$

が得られる。右辺には$q$の倍数のべき$T^{jq}$しか現れないため、$T^k$の係数は$q \mid k$なら$(D^{(k/q)}B(X))^q$、$q \nmid k$なら$0$である。とくに$B(X) = X$とおけば$(X + T)^q = X^q + T^q$より$D^{(k)}(X^q)$の式を得る。

最後に任意の$A, B \in K[X]$と$0 \le k < q$に対して、積の法則(2)の和$\sum_{i=0}^k (D^{(i)}A)(D^{(k - i)}(B^q))$では$0 \le k - i < q$より$k - i = 0$すなわち$i = k$の項以外はすべて消え、$D^{(0)}(B^q) = B^q$から$D^{(k)}(A B^q) = (D^{(k)}A)B^q$を得る。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）
最後の公式$D^{(k)}(A(X)B(X)^q) = (D^{(k)}A(X))B(X)^q$（$0 \le k < q$）は、次章（<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->）のステパノフ法で中心的な役割を果たす。ステパノフ法では補助多項式を$P(X) = \sum_{j} A_j(X) X^{jq}$のような形で構成するが、階数$k$が$q$未満である限り、$q$乗因子$X^{jq}$や$f(X)^q$はハッセ微分$D^{(k)}$の外へそのまま取り出せるのである。
:::

---

### 低標数での計算例（$p = 2, 3$）

小さな標数$p = 2, 3$で具体的な計算を検算しておこう。

**例 1（$p = 2$での符号と消滅）**
$\mathbb{F}_2$上の多項式$F(X) = X^4 - 2X^2 + 1 \in \mathbb{F}_2[X]$を考える。標数$2$では$-2 \equiv 0 \pmod 2$であるから、係数環$\mathbb{F}_2$上では$F(X) = X^4 + 1 = (X + 1)^4$に等しい。$X \mapsto X + T$を代入すると、定理 29.2 (4)（$q = 2^2 = 4$）より

$$
F(X + T) = (X + T)^4 + 1 = (X^4 + 1) + 1\cdot T^4
$$

である。したがって$D^{(0)}F(X) = X^4 + 1$、$D^{(1)}F = D^{(2)}F = D^{(3)}F = 0$、そして$D^{(4)}F(X) = 1$となる。点$c = 1$で評価すると、$D^{(0)}F(1) = D^{(1)}F(1) = D^{(2)}F(1) = D^{(3)}F(1) = 0$であり、$k = 4$で初めて$D^{(4)}F(1) = 1 \ne 0$が現れる。一方、通常の反復微分は$F'(X) = 4X^3 = 0$の時点で$1$階以降すべて消えている。

**例 2（$p = 3$での因数分解とシフト展開）**
$\mathbb{F}_3[X]$において$F(X) = (X - 1)^3(X - 2) = (X^3 - 1)(X + 1) = X^4 + X^3 + 2X + 2$をとる。評価点$c = 1$の周りで$X = 1 + T$を代入すると、

$$
\begin{aligned}
F(1 + T) &= T^3\bigl((1 + T) - 2\bigr) \\
&= T^3(T - 1) = 2T^3 + T^4
\end{aligned}
$$

となる。これより$D^{(0)}F(1) = D^{(1)}F(1) = D^{(2)}F(1) = 0$、$D^{(3)}F(1) = 2 \ne 0$、$D^{(4)}F(1) = 1$と読み取れる。他方、通常微分では$F'(X) = X^3 + 2$、$F''(X) = 0$より$F(1) = F'(1) = F''(1) = 0$となって重複度が少なくとも$3$と分かるが、$3$階以降も恒等的に消えるため通常微分の消滅だけでは重複度$3$と$4$を区別できない。

もし$c = 2$（単根）で評価すれば、

$$
\begin{aligned}
F(2 + T) &= (1 + T)^3 T \\
&= (1 + T^3)T = T + T^4
\end{aligned}
$$

となり、$D^{(0)}F(2) = 0,\ D^{(1)}F(2) = F'(2) = 1 \ne 0$（単根の重複度$1$）、$D^{(2)}F(2) = D^{(3)}F(2) = 0,\ D^{(4)}F(2) = 1$となる。

同じ多項式でも評価点$c$を変えながら$F^{(j)}(c)$と$D^{(j)}F(c)$を並べて比べると、通常微分の消滅とハッセ微分の保存の違いが見て取れる。下の対話型図解では、素数$p$やプリセット多項式を切り替えて両者を直接比較できる。

<a id="fig-29-01"></a>
::: figure fig-29-01 対話型図解 29.1：通常の反復微分とハッセ微分
1. 既定値（$p = 3$, $(X - 1)^3$, $c = a = 1$, $k = 3$）で、通常の反復微分$F^{(j)}(1)$が$0 \le j \le 3$すべてで$0$になるのに対し、ハッセ微分$D^{(3)}F(1) = 1$が重複度$3$を捉えることを確かめよう。棒グラフの各列や右下の比較表をクリックすると次数$k$を切り替えて関係式$F^{(k)}(c) \equiv k!\,D^{(k)}F(c) \pmod p$を検算できる。
2. プリセットを例2の$(X - a)^p(X - a - 1)$（$p = 3, a = 1$で$(X - 1)^3(X - 2)$）に切り替え、「`c = a（1）で検査`」ボタンでの$F(1 + T) = 2T^3 + T^4$（重複度$3$）と、評価点$c$を$2$へ動かしたときの$F(2 + T) = T + T^4$（単根、重複度$1$）を比べよう（個別例の数値確認は直感的理解のためのものであり、厳密な数学的証明を代替しない）。
:::

---

<a id="sec-29-4"></a>
## §29.4 有理関数の展開と正則性

::: prereq
### 単元・イデアル・準同型定理・極大イデアルと有理関数体 | <!--ref:finite-fields#def-26-1|第{n}章 §{n}.1 定義 {n}.1-->[第26章 §26.1 定義 26.1](./ch26-polynomial-rings-and-finite-fields.md#def-26-1)<!--/ref-->・<!--ref:finite-fields#def-26-2|定義 {n}.2-->[定義 26.2](./ch26-polynomial-rings-and-finite-fields.md#def-26-2)<!--/ref-->・<!--ref:finite-fields#prop-26-1|§{n}.2 命題 {n}.1-->[§26.2 命題 26.1](./ch26-polynomial-rings-and-finite-fields.md#prop-26-1)<!--/ref-->・<!--ref:finite-fields#lem-26-1|補題 {n}.1-->[補題 26.1](./ch26-polynomial-rings-and-finite-fields.md#lem-26-1)<!--/ref-->・<!--ref:finite-fields#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref-->
単元と環準同型、真イデアルが単元を含まないこと、環の準同型定理と極大イデアルの体性特徴づけ、および整域$K[X]$の次数公式と分数体としての有理関数体$K(X)$。

### 多項式上のハッセ微分作用素と基本法則 | <!--ref:hasse-derivatives#def-29-2|§{n}.3 定義 {n}.2-->[§29.3 定義 29.2](#def-29-2)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-2|定理 {n}.2-->[定理 29.2](#thm-29-2)<!--/ref-->
形式展開$F(X + T) = \sum_{k=0}^{\infty} (D^{(k)}F)(X)\,T^k$、積の法則、および反復合成則。
:::

### 具体例から有理関数へ：$\frac{1}{X + T}$の形式展開

前節では多項式環$K[X]$上でハッセ微分$D^{(k)}$を定義した。次章のステパノフ法や曲線の局所的な振る舞いを扱うときには、逆数や有理関数にもハッセ微分を適用したくなる。最も単純な有理関数$R(X) = \frac{1}{X}$に$X \mapsto X + T$を代入してみよう。

等比級数の公式$\frac{1}{1 + u} = 1 - u + u^2 - u^3 + \cdots$を形式的な文字式として使うと、

$$
\begin{aligned}
\frac{1}{X + T}
&= \frac{1}{X}\cdot\frac{1}{1 + T/X} \\
&= \frac{1}{X}\sum_{k=0}^{\infty} (-1)^k\left(\frac{T}{X}\right)^{\!k} \\
&= \sum_{k=0}^{\infty} (-1)^k X^{-k - 1}\,T^k
\end{aligned}
$$

となる。この展開は収束を考える必要がなく、$(X + T)\sum_{k=0}^\infty (-1)^k X^{-k - 1} T^k = 1$が成り立つという意味で純粋に代数的な等式である。

よって$T^k$の係数として$D^{(k)}(X^{-1}) = (-1)^k X^{-k - 1}$が読み取れる。他方、通常の微分を$k$回反復すると商の微分法により$(X^{-1})^{(k)} = (-1)^k k!\,X^{-k - 1}$となるため、標数$p > 0$の体では$k \ge p$のとき$k! \equiv 0 \pmod p$から$(X^{-1})^{(k)} = 0$へ消滅する。これに対し、ハッセ微分では$X = 1$を代入しても$(D^{(k)}(X^{-1}))(1) = (-1)^k \ne 0$がすべての$k \ge 0$で残る。

この計算を一般の有理関数へ広げるため、形式べき級数環における逆元の存在と一意性を確認しよう。

<a id="lem-29-2"></a>
> **補題 29.2（形式べき級数環$R[[T]]$の逆元）**
> $R$を単位元$1_R$を持つ可換環とし、$T$を不定元とする形式べき級数環$R[[T]]$を考える。その元は形式和$B(T) = \sum_{k=0}^{\infty} B_k T^k$であり、積はコーシー積
>
> $$
> \left(\sum_{i=0}^{\infty} A_i T^i\right)\left(\sum_{j=0}^{\infty} B_j T^j\right)
> := \sum_{k=0}^{\infty} \left(\sum_{i=0}^{k} A_i B_{k - i}\right) T^k
> $$
>
> で定める。このとき次が成り立つ。
>
> 1. 形式べき級数$B(T) = \sum_{k=0}^{\infty} B_k T^k \in R[[T]]$が$R[[T]]$内で積の逆元$B(T)^{-1}$を持つための必要十分条件は、定数項$B_0$が$R$の単元であること（すなわち$B_0 \in R^\times$）である。
> 2. $B_0 \in R^\times$のとき、逆元$C(T) = \sum_{k=0}^{\infty} C_k T^k$は一意に定まり、各係数$C_k \in R$は漸化式
>
>    $$
>    \begin{aligned}
>    C_0 &= B_0^{-1}, \\
>    C_k &= -B_0^{-1}\sum_{i=1}^{k} B_i C_{k - i} \quad (k \ge 1)
>    \end{aligned}
>    $$
>
>    によって逐次的に計算される。

**証明.** もし$B(T)C(T) = 1_R$を満たす$C(T) = \sum_{k=0}^{\infty} C_k T^k \in R[[T]]$が存在すれば、両辺の定数項（$T^0$の係数）を比較して$B_0 C_0 = 1_R$、よって$B_0 \in R^\times$が必要である。

逆に$B_0 \in R^\times$と仮定すると、等式$B(T)C(T) = 1_R$は$k = 0$で$B_0 C_0 = 1_R$、$k \ge 1$で$\sum_{i=0}^k B_i C_{k - i} = 0$が成り立つことと同値である。$B_0 \in R^\times$ゆえ$k = 0$から$C_0 = B_0^{-1}$が一意に定まり、$k \ge 1$の式を$B_0 C_k + \sum_{i=1}^k B_i C_{k - i} = 0$と変形して$B_0^{-1}$を掛ければ、$C_0, \dots, C_{k - 1}$から$C_k$が漸化式によりただ一通りに定まる。こうして定めた$C(T)$が$B(T)C(T) = 1_R$を満たすため、存在と一意性が示された。$\blacksquare$

---

### 有理関数体上のハッセ微分と点$a$で正則な有理関数の環$\mathcal{O}_a$

補題 29.2 を用いれば、任意の多項式$Q(X) \in K[X] \setminus \{0\}$に対し、形式べき級数

$$
Q(X + T) = Q(X) + \sum_{k=1}^{\deg Q} \bigl(D^{(k)}Q\bigr)(X)\,T^k \in K(X)[[T]]
$$

の定数項は$Q(X) \in K(X)^\times$であるため、$K(X)[[T]]$内で逆元$Q(X + T)^{-1}$がただ一つ存在する。これを用いて有理関数体$K(X)$上のハッセ微分作用素を定義できる。

<a id="def-29-3"></a>
> **定義 29.3（有理関数体$K(X)$上のハッセ微分と点$a$での正則性・重複度）**
> 任意の体$K$上の有理関数体$K(X)$を考える。
>
> 1. **有理関数のハッセ微分**
>    任意の有理関数$R(X) = \frac{P(X)}{Q(X)} \in K(X)$（$P, Q \in K[X],\ Q \ne 0$）に対して、$K(X)[[T]]$内の積
>
>    $$
>    R(X + T) := P(X + T)\,Q(X + T)^{-1} = \sum_{k=0}^{\infty} \bigl(D^{(k)}R\bigr)(X)\,T^k
>    $$
>
>    によって定まる$T^k$の係数$(D^{(k)}R)(X) \in K(X)$を、$R$の第$k$ハッセ導関数という。これは分数表示$R = P/Q$の選び方に依らず一意に定まる。
> 2. **点$a$で正則な有理関数の環（局所環）$\mathcal{O}_a$**
>    点$a \in K$に対して、$a$で分母が消えない表現を持つ有理関数全体の集合を
>
>    $$
>    \mathcal{O}_a := \left\{\frac{P(X)}{Q(X)} \in K(X) : P, Q \in K[X],\ Q(a) \ne 0\right\}
>    $$
>
>    とおく。$R \in \mathcal{O}_a$に対しては、$Q(a) \ne 0$を満たす表示$R = P/Q$（$P, Q \in K[X]$）を用いて評価値$R(a) := \frac{P(a)}{Q(a)} \in K$を定めると、これは$Q(a) \ne 0$を満たす表示の選び方に依らず一意に定まり、$\mathcal{O}_a$は$K[X] \subset \mathcal{O}_a \subset K(X)$を満たす部分環（局所環）になる。
> 3. **零点の重複度**
>    多項式$F \in K[X]$および非負整数$m \in \mathbb{Z}_{\ge 0}$に対し、$(X - a)^m \mid F(X)$が$K[X]$内で成り立つとき、$F$は点$X = a$で**重複度$m$以上**（multiplicity at least $m$）の零点を持つという。同様に$R \in \mathcal{O}_a$に対し、ある$S \in \mathcal{O}_a$が存在して$R(X) = (X - a)^m S(X)$と書けるとき、$R$は$X = a$で重複度$m$以上の零点を持つという。なお$m = 0$の条件は$a$が根（零点）でない場合（$F(a) \ne 0$や$R(a) \ne 0$）も含めて常に成立する。$F \ne 0$または$R \ne 0$のとき、この条件を満たす最大の$m \in \mathbb{Z}_{\ge 0}$を点$a$における**零点重複度**（または位数）と呼び、$\operatorname{ord}_a(F)$（あるいは$\operatorname{ord}_a(R)$）と書く（$F(a) \ne 0$または$R(a) \ne 0$のときは$\operatorname{ord}_a = 0$である）。

定義の整合性を確認しておく。まず$R = P/Q = P_1/Q_1$（$P, Q, P_1, Q_1 \in K[X],\ Q, Q_1 \ne 0$）であれば$P Q_1 = P_1 Q$であり、準同型代入$X \mapsto X + T$で$P(X + T)Q_1(X + T) = P_1(X + T)Q(X + T)$が成り立つ。可逆元$Q(X + T)^{-1}Q_1(X + T)^{-1}$を掛ければ$P(X + T)Q(X + T)^{-1} = P_1(X + T)Q_1(X + T)^{-1}$を得るから、$D^{(k)}R$は分数表示の選び方に依存しない。

同様に$R \in \mathcal{O}_a$について、$Q(a) \ne 0$かつ$Q_1(a) \ne 0$を満たす$2$つの表示$R = P/Q = P_1/Q_1$では$P(a)Q_1(a) = P_1(a)Q(a)$より$\frac{P(a)}{Q(a)} = \frac{P_1(a)}{Q_1(a)}$となって$R(a)$は一意に定まる。また$Q_1(a) \ne 0$かつ$Q_2(a) \ne 0$なら$(Q_1 Q_2)(a) = Q_1(a)Q_2(a) \ne 0$ゆえ$\mathcal{O}_a$は和・積で閉じて$K[X] \subset \mathcal{O}_a \subset K(X)$なる部分環をなし、点評価$\mathrm{ev}_a\colon \mathcal{O}_a \to K,\ R \mapsto R(a)$は環準同型になる。

さらに$\mathcal{O}_a$が**局所環**であることも確かめよう。定数多項式$c \in K \subset \mathcal{O}_a$に対して$\mathrm{ev}_a(c) = c$ゆえ$\mathrm{ev}_a$は全射であり、<!--ref:finite-fields#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-polynomial-rings-and-finite-fields.md#prop-26-1)<!--/ref--> (1)と<!--ref:finite-fields#lem-26-1|補題 {n}.1-->[補題 26.1](./ch26-polynomial-rings-and-finite-fields.md#lem-26-1)<!--/ref--> (2)より$\mathcal{O}_a / \ker(\mathrm{ev}_a) \cong K$（体）であるから、核$\mathfrak{m}_a := \ker(\mathrm{ev}_a) = \{R \in \mathcal{O}_a : R(a) = 0\}$は$\mathcal{O}_a$の極大イデアルである。他方、核外の元$R = P/Q \in \mathcal{O}_a \setminus \mathfrak{m}_a$（$Q(a) \ne 0$）は$P(a) \ne 0$ゆえ逆元$1/R = Q/P$が$\mathcal{O}_a$内にあり単元となる。逆に単元$U \in \mathcal{O}_a^\times$は$U(a)(U^{-1})(a) = 1_K \ne 0_K$より$\mathfrak{m}_a$に属さない。したがって$\mathcal{O}_a$の非単元全体はちょうど核$\mathfrak{m}_a$に一致し、真のイデアルは単元を含まない（<!--ref:finite-fields#def-26-2|第{n}章 定義 {n}.2-->[第26章 定義 26.2](./ch26-polynomial-rings-and-finite-fields.md#def-26-2)<!--/ref-->）ためすべての真イデアルが$\mathfrak{m}_a$に含まれ、$\mathfrak{m}_a$は$\mathcal{O}_a$の唯一の極大イデアルとなる<!--mn:mn-29-6-->。

::: margin mn-29-6 | 記号の補足 | 唯一の極大イデアルとなる
代数学では$\mathcal{O}_a$を多項式環$K[X]$の極大イデアル$(X - a)$における局所化環と呼びます。ここでは専門用語を前提とせず、単に「分母が点$a$で消えない表示を持つ有理関数」の環と覚えておけば十分です。なお$R = 0$に対してはすべての$m \ge 0$で$(X - a)^m \mid 0$が成り立つため、$\operatorname{ord}_a(0)$は有限値として定義しません。
:::

最後に、定義 29.3 (3)における最大の$m \in \mathbb{Z}_{\ge 0}$の存在を確認しておく。非零多項式$F \in K[X] \setminus \{0\}$に対しては、$(X - a)^m \mid F(X)$から<!--ref:finite-fields#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref--> (1)の次数評価$m \le \deg F$が従うため、最大の$m$が必ず存在する。また非零有理関数$R \in \mathcal{O}_a \setminus \{0\}$に対する最大の$m$の存在は、次節の<!--ref:hasse-derivatives#thm-29-3|定理 {n}.3-->[定理 29.3](#thm-29-3)<!--/ref--> (2)の証明の中で確認する。

<a id="prop-29-1"></a>
> **命題 29.1（有理関数上のハッセ微分の演算規則と点評価の整合性）**
> 任意の体$K$上の有理関数体$K(X)$において、次が成り立つ。
>
> 1. **基本法則の拡張**
>    任意の$R, S \in K(X)$と$a, b \in K$および$k, \ell \in \mathbb{Z}_{\ge 0}$に対して、
>    - 線形性：$D^{(k)}(aR + bS) = a D^{(k)}R + b D^{(k)}S$、
>    - 一般ライプニッツ則：$D^{(k)}(RS) = \sum_{i=0}^k (D^{(i)}R)(D^{(k - i)}S)$、
>    - 反復合成則：$D^{(k)}(D^{(\ell)}R) = \binom{k + \ell}{k} D^{(k + \ell)}R$
>    が成り立つ。
> 2. **逆数漸化式と負べき単項式の公式**
>    $Q \in K(X)^\times$に対して$D^{(0)}(Q^{-1}) = Q^{-1}$であり、すべての$k \ge 1$で
>
>    $$
>    D^{(k)}\bigl(Q^{-1}\bigr) = -Q^{-1}\sum_{i=1}^{k} \bigl(D^{(i)}Q\bigr)\,D^{(k - i)}\bigl(Q^{-1}\bigr)
>    $$
>
>    が成り立つ。とくに任意の$c \in K$、$n \in \mathbb{N}$、$k \in \mathbb{Z}_{\ge 0}$に対して、
>
>    $$
>    D^{(k)}\bigl((X - c)^{-n}\bigr) = (-1)^k \binom{n + k - 1}{k}(X - c)^{-n - k}
>    $$
>
>    が成立する。
> 3. **局所環$\mathcal{O}_a$の保存と評価の可換性**
>    $R = P/Q \in \mathcal{O}_a$（$P, Q \in K[X],\ Q(a) \ne 0$）ならば、すべての$k \in \mathbb{Z}_{\ge 0}$に対して$Q(X)^{k + 1}\,(D^{(k)}R)(X) \in K[X]$が成り立つ。とくに$D^{(k)}R \in \mathcal{O}_a$であり、評価値$(D^{(k)}R)(a) \in K$は$K[[T]]$内の展開$P(a + T)\,Q(a + T)^{-1}$の$T^k$の係数に一致する。

**証明.** **(1)** 定義 29.3 (1)より写像$R \mapsto R(X + T) := P(X + T)Q(X + T)^{-1}$は$K(X) \to K(X)[[T]]$の$K$-代数準同型である。実際、$R_1 + R_2 = \frac{P_1 Q_2 + P_2 Q_1}{Q_1 Q_2}$の像は

$$
\begin{aligned}
&\bigl(P_1(X + T)Q_2(X + T) + P_2(X + T)Q_1(X + T)\bigr) \\
&\quad \times Q_1(X + T)^{-1}Q_2(X + T)^{-1} \\
&= R_1(X + T) + R_2(X + T)
\end{aligned}
$$

となり、積も同様である。したがって線形性と積の法則は$T^k$の係数比較から従う。

反復合成則を示すため、反復形式べき級数環$K(X)[[T]][[U]] := \bigl(K(X)[[T]]\bigr)[[U]]$を考える。まず$Q(X + T) \in K(X)[[T]]$は定数項$Q(X) \in K(X)^\times$を持つため補題 29.2 より$K(X)[[T]]$の単元である。次に$R_0 := K(X)[[T]]$上のべき級数環$R_0[[U]]$において、

$$
Q(X + T + U) = \sum_{\ell=0}^{\deg Q} \bigl(D^{(\ell)}Q\bigr)(X + T)\,U^\ell
$$

の定数項（$U^0$の係数）は$Q(X + T) \in R_0^\times$であるから、再び補題 29.2 により$Q(X + T + U)^{-1} \in K(X)[[T]][[U]]$がただ一つ存在する。

まず、$R(X + V) = \sum_{m=0}^\infty (D^{(m)}R)(X)\,V^m \in K(X)[[V]]$へ$V = T + U$を代入する。$(T + U)^m = \sum_{k + \ell = m}\binom{k + \ell}{k}T^k U^\ell$の各項は総次数$k + \ell = m$の項にしか寄与せず、各$T^k U^\ell$（$m = k + \ell$）ごとに係数が有限和になるため、代入写像$K(X)[[V]] \to K(X)[[T]][[U]]$は良定義な環準同型となる。よって等式$Q(X + V)R(X + V) = P(X + V)$の像に$Q(X + T + U)^{-1}$を掛けると、

$$
\begin{aligned}
Q(X + T + U)^{-1}P(X + T + U)
&= \sum_{m=0}^{\infty} \bigl(D^{(m)}R\bigr)(X)\,(T + U)^m \\
&= \sum_{\ell=0}^{\infty} \left(\sum_{k=0}^{\infty} \binom{k + \ell}{k}\bigl(D^{(k + \ell)}R\bigr)(X)\,T^k\right) U^\ell
\end{aligned}
$$

が得られる。

一方、$K(X)[[U]]$における定義式$Q(X + U)\sum_{\ell=0}^\infty (D^{(\ell)}R)(X)\,U^\ell = P(X + U)$に対して、$K$-代数準同型$K(X) \to K(X)[[T]],\ X \mapsto X + T$を$U^\ell$の係数ごとに適用すると、$K(X)[[T]][[U]]$内で

$$
Q(X + T + U)\sum_{\ell=0}^{\infty} \bigl(D^{(\ell)}R\bigr)(X + T)\,U^\ell = P(X + T + U)
$$

が成り立つ。ここで各$D^{(\ell)}R \in K(X)$を定義 29.3 (1)により$\bigl(D^{(\ell)}R\bigr)(X + T) = \sum_{k=0}^{\infty} \bigl(D^{(k)}(D^{(\ell)}R)\bigr)(X)\,T^k$と展開し、両辺に$Q(X + T + U)^{-1}$を掛けると、

$$
\begin{aligned}
Q(X + T + U)^{-1}P(X + T + U)
&= \sum_{\ell=0}^{\infty} \bigl(D^{(\ell)}R\bigr)(X + T)\,U^\ell \\
&= \sum_{\ell=0}^{\infty} \left(\sum_{k=0}^{\infty} \Bigl(D^{(k)}\bigl(D^{(\ell)}R\bigr)\Bigr)(X)\,T^k\right) U^\ell
\end{aligned}
$$

を得る。

上の$2$つの表示の右辺はともに$Q(X + T + U)^{-1}P(X + T + U)$に等しいので、各$U^\ell$の係数、続いて各$T^k$の係数を比較すれば、定理 29.2 (3)と同様に$D^{(k)}(D^{(\ell)}R) = \binom{k + \ell}{k}D^{(k + \ell)}R$が従う。

**(2)** 補題 29.2 (2)を環$K(X)$とべき級数$B(T) = Q(X + T) = \sum_{i=0}^\infty (D^{(i)}Q)(X) T^i$に適用すると、逆元$Q(X + T)^{-1} = \sum_{k=0}^\infty (D^{(k)}(Q^{-1}))(X) T^k$の各係数が漸化式そのものを与える。

負べき$(X - c)^{-n}$の公式は、まず$n = 1$の場合から確かめる。$K(X)[[T]]$内で

$$
\begin{aligned}
\bigl((X - c) + T\bigr)\sum_{k=0}^{\infty} (-1)^k (X - c)^{-k - 1}\,T^k
&= \sum_{k=0}^{\infty} (-1)^k (X - c)^{-k}\,T^k \\
&\quad + \sum_{k=0}^{\infty} (-1)^k (X - c)^{-k - 1}\,T^{k + 1} \\
&= 1
\end{aligned}
$$

（$k \ge 1$の項が$(-1)^k + (-1)^{k - 1} = 0$と相殺する）となるから、逆元の一意性より$((X - c) + T)^{-1} = \sum_{k=0}^\infty (-1)^k (X - c)^{-k - 1} T^k$である。

一般の$n \in \mathbb{N}$に対しては、整数係数の形式べき級数環$\mathbb{Z}[[u]]$において$(1 + u)^{-1} = \sum_{m=0}^\infty (-1)^m u^m$を$n$乗する。すると$(1 + u)^{-n}$における$u^k$の係数は、$m_1 + \cdots + m_n = k$を満たす非負整数の組$(m_1, \dots, m_n) \in \mathbb{Z}_{\ge 0}^n$の個数に符号$(-1)^k$を付けたものになる。各組は一列に並べた$k + (n - 1)$箇所から$k$個の印と$n - 1$本の仕切りの位置を選ぶ配置と$1$対$1$に対応するため、この組の個数は$\binom{n + k - 1}{k}$に等しい。この恒等式を体$K$の素体へ写し、$u = \frac{T}{X - c} \in K(X)[[T]]$を代入すれば、

$$
\begin{aligned}
\bigl((X - c) + T\bigr)^{-n}
&= (X - c)^{-n}\left(1 + \frac{T}{X - c}\right)^{\!-n} \\
&= \sum_{k=0}^{\infty} (-1)^k \binom{n + k - 1}{k}(X - c)^{-n - k}\,T^k
\end{aligned}
$$

を得る。$T^k$の係数を比較すれば求める式となる。

**(3)** まず$k$に関する強い帰納法で、すべての$k \ge 0$について$Q(X)^{k + 1} D^{(k)}(Q^{-1}) \in K[X]$を示す。$k = 0$では$Q\cdot Q^{-1} = 1 \in K[X]$である。ある$k \ge 1$で$0 \le j < k$に対して成り立つと仮定すると、(2)の漸化式に$Q^{k + 1}$を掛けて

$$
Q^{k + 1} D^{(k)}\bigl(Q^{-1}\bigr)
= -\sum_{i=1}^{k} \bigl(D^{(i)}Q\bigr)\,Q^{i - 1}\Bigl(Q^{k - i + 1}\,D^{(k - i)}\bigl(Q^{-1}\bigr)\Bigr)
$$

を得る。右辺の各因子は$i \ge 1$ゆえ$Q^{i - 1} \in K[X]$、また帰納法の仮定より$Q^{k - i + 1} D^{(k - i)}(Q^{-1}) \in K[X]$であるから、全体も$K[X]$に属する。したがって$R = P\cdot Q^{-1}$にライプニッツ則(1)を適用し$Q^{k + 1}$を掛けると、

$$
Q^{k + 1} D^{(k)}R
= \sum_{i=0}^{k} \bigl(D^{(i)}P\bigr)\,Q^{i}\Bigl(Q^{k - i + 1}\,D^{(k - i)}\bigl(Q^{-1}\bigr)\Bigr) \in K[X]
$$

となる。ここで$Q(a) \ne 0$ならば$Q(a)^{k + 1} \ne 0$であるから、$D^{(k)}R \in \mathcal{O}_a$である。

最後に、評価準同型$\mathrm{ev}_a\colon \mathcal{O}_a \to K,\ S \mapsto S(a)$を係数ごとに拡張した環準同型$\mathcal{O}_a[[T]] \to K[[T]]$を考える。いま示したように$R(X + T) = \sum_{k=0}^\infty (D^{(k)}R)(X) T^k$は$\mathcal{O}_a[[T]]$に属し、等式$Q(X + T)\,R(X + T) = P(X + T)$が$\mathcal{O}_a[[T]]$内で成り立っている。これに項別評価$\mathrm{ev}_a$を適用すれば、$K[[T]]$内で

$$
Q(a + T)\,\sum_{k=0}^{\infty} \bigl(D^{(k)}R\bigr)(a)\,T^k = P(a + T)
$$

を得る。$Q(a) \ne 0$ゆえ$Q(a + T) \in K[[T]]^\times$であり、両辺に$Q(a + T)^{-1}$を掛ければ$(D^{(k)}R)(a)$が$P(a + T)Q(a + T)^{-1}$の$T^k$係数に一致することが従う。$\blacksquare$

---

<a id="sec-29-5"></a>
## §29.5 重複度の判定と次数の評価

::: prereq
### 多項式環の整除・互除法と一意分解 | <!--ref:finite-fields#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-polynomial-rings-and-finite-fields.md#lem-26-2)<!--/ref-->・<!--ref:finite-fields#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref-->
体$K$上の多項式環$K[X]$における既約多項式分解の一意性と次数の加法性。

### 二次指標とオイラーの規準 | <!--ref:hasse-derivatives#def-29-1|§{n}.1 定義 {n}.1-->[§29.1 定義 29.1](#def-29-1)<!--/ref-->・<!--ref:hasse-derivatives#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->・<!--ref:hasse-derivatives#sec-29-2|§{n}.2-->[§29.2](#sec-29-2)<!--/ref-->
奇素数冪$q$に対する$e = \frac{q - 1}{2}$および$\mathcal{R}_+(f)$の定義。

### 多項式と有理関数上のハッセ微分・局所環$\mathcal{O}_a$ | <!--ref:hasse-derivatives#def-29-2|§{n}.3 定義 {n}.2-->[§29.3 定義 29.2](#def-29-2)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-2|定理 {n}.2-->[定理 29.2](#thm-29-2)<!--/ref-->・<!--ref:hasse-derivatives#def-29-3|§{n}.4 定義 {n}.3-->[§29.4 定義 29.3](#def-29-3)<!--/ref-->・<!--ref:hasse-derivatives#prop-29-1|命題 {n}.1-->[命題 29.1](#prop-29-1)<!--/ref-->
$D^{(k)}((X - a)^m)$の公式、標数$p$での$q$乗則、局所環$\mathcal{O}_a$における正則性と重複度の定義、および$D^{(k)}\mathcal{O}_a \subset \mathcal{O}_a$。
:::

### 重複度の特徴づけと根の個数不等式

これまでの準備を用いて、標数$p$でも成り立つ重複度の判定定理を証明する。

<a id="thm-29-3"></a>
> **定理 29.3（ハッセ微分による重複度の特徴づけと根の個数不等式）**
> 任意の体$K$、点$a \in K$、および非負整数$m \in \mathbb{Z}_{\ge 0}$に対して、次が成り立つ。
>
> 1. **多項式の有限テイラー展開と重複度同値**
>    すべての多項式$F \in K[X]$に対して恒等式
>
>    $$
>    F(X) = \sum_{k=0}^{\deg F} \bigl(D^{(k)}F\bigr)(a)\,(X - a)^k
>    $$
>
>    が成り立つ（$F = 0$のときは右辺を$0$とする）。したがって
>
>    $$
>    (X - a)^m \mid F(X)
>    \iff
>    \forall\, 0 \le k < m,\ \bigl(D^{(k)}F\bigr)(a) = 0
>    $$
>
>    が成り立つ（$m = 0$のときは両辺とも常に成立し、$a$が根でない場合も含む）。とくに$F \ne 0$のとき、$\operatorname{ord}_a(F) = m_0$であることと、「すべての$0 \le k < m_0$で$(D^{(k)}F)(a) = 0$かつ$(D^{(m_0)}F)(a) \ne 0$」であることは同値である。
> 2. **点$a$で正則な有理関数の重複度同値**
>    $R \in \mathcal{O}_a$に対しても、$R$が点$X = a$で重複度$m$以上の零点を持つこと（定義 29.3 (3)）と、すべての$0 \le k < m$に対して$(D^{(k)}R)(a) = 0$が成り立つことは同値である。とくに$R \ne 0$のとき、$\operatorname{ord}_a(R)$は$(D^{(k)}R)(a) \ne 0$となる最小の$k \in \mathbb{Z}_{\ge 0}$に一致する。
> 3. **重複度込みの根の個数と次数の基本不等式**
>    多項式$F \in K[X]$が**恒等的に零でない**（$F \ne 0$）とし、相異なる点$a_1, \dots, a_s \in K$と非負整数$m_1, \dots, m_s \in \mathbb{Z}_{\ge 0}$に対して各$i \in \{1, \dots, s\}$で
>
>    $$
>    \forall\, 0 \le k < m_i,\quad \bigl(D^{(k)}F\bigr)(a_i) = 0
>    $$
>
>    が成り立つならば、$\prod_{i=1}^s (X - a_i)^{m_i} \mid F(X)$が成り立ち、とくに次数の基本不等式
>
>    $$
>    \sum_{i=1}^{s} m_i \le \deg F
>    $$
>
>    が成立する。

**証明.** **(1)** $F = 0$のときは両辺$0$、かつすべての$k$で$(D^{(k)}0)(a) = 0$および$(X - a)^m \mid 0$となるため成立する。$F \ne 0$とし、多項式環$K[X, T]$における定義式$F(X + T) = \sum_{k=0}^{\deg F} (D^{(k)}F)(X)\,T^k$に対し、準同型代入$X \mapsto a,\ T \mapsto X - a$（すなわち$X + T \mapsto X$）を施せば、

$$
F(X) = \sum_{k=0}^{\deg F} \bigl(D^{(k)}F\bigr)(a)\,(X - a)^k
$$

という有限テイラー展開が得られる<!--mn:mn-29-7-->。ここで$m = 0$のときは条件$\forall\, 0 \le k < 0$は空真であり$(X - a)^0 = 1 \mid F$も自明なので成り立つ。$m \ge 1$のとき、もしすべての$0 \le k < m$で$(D^{(k)}F)(a) = 0$であれば、展開は$k \ge m$の項のみから成るため$(X - a)^m$を括り出せて$(X - a)^m \mid F(X)$となる。

::: margin mn-29-7 | 代入による導出 | 有限テイラー展開が得られる
定義 29.2 の等式$F(X + T) = \sum (D^{(k)}F)(X) T^k$に$X = a,\ T = X - a$を代入するだけで、標数$0$・標数$p$の別なく任意の体上で有限テイラー展開が得られます。
:::

逆に$(X - a)^m \mid F(X)$ならばある$G \in K[X]$で$F(X) = (X - a)^m G(X)$と書ける。ここで$X \mapsto a + T$と置いて$K[T]$内で

$$
\sum_{k=0}^{\deg F} \bigl(D^{(k)}F\bigr)(a)\,T^k = F(a + T) = T^m\,G(a + T)
$$

の$T^k$係数を比較すれば、$0 \le k < m$の係数はすべて$0$でなければならない。後段の$\operatorname{ord}_a(F) = m_0$との同値性は、$m_0$が$(X - a)^m \mid F$を満たす最大の整数（すなわち$(X - a)^{m_0} \mid F$かつ$(X - a)^{m_0 + 1} \nmid F$）であることから直ちに従う。

**(2)** $R = P/Q \in \mathcal{O}_a$（$P, Q \in K[X],\ Q(a) \ne 0$）とする。もし$R$が$X = a$で重複度$m$以上の零点を持つなら、定義 29.3 (3)より$R(X) = (X - a)^m S(X)$を満たす$S \in \mathcal{O}_a$が存在する。$S \in \mathcal{O}_a$ゆえ命題 29.1 (3)よりすべての$j \ge 0$で$D^{(j)}S \in \mathcal{O}_a$であり、一般ライプニッツ則（命題 29.1 (1)）を$R = (X - a)^m S$に適用して$X = a$で評価すると、$0 \le k < m$に対しては定理 29.2 (4)より$D^{(i)}((X - a)^m)(a) = \binom{m}{i}(a - a)^{m - i} = 0$（$0 \le i \le k < m$）となるため、すべての$0 \le k < m$で$(D^{(k)}R)(a) = 0$を得る。

逆にすべての$0 \le k < m$で$(D^{(k)}R)(a) = 0$であると仮定する。命題 29.1 (3)より、$Q(a) \ne 0$かつ$K[[T]]$内で

$$
P(a + T) = Q(a + T)\sum_{k=0}^{\infty} \bigl(D^{(k)}R\bigr)(a)\,T^k
$$

が成り立つ。右辺のべき級数は$0 \le k < m$の係数がすべて$0$なので、多項式$P(a + T) \in K[T]$も$T^m$で割り切れ、すべての$0 \le k < m$で$(D^{(k)}P)(a) = 0$となる。よって(1)から$K[X]$内で$(X - a)^m \mid P(X)$、すなわち$P(X) = (X - a)^m P_1(X)$（$P_1 \in K[X]$）と書ける。そこで$S(X) := P_1(X)/Q(X) \in \mathcal{O}_a$とおけば$R(X) = (X - a)^m S(X)$となり、$R$は$X = a$で重複度$m$以上の零点を持つ。

また$R \ne 0$のときは$P \ne 0$ゆえ、$m_0 := \operatorname{ord}_a(P) \in \mathbb{Z}_{\ge 0}$とおける。任意の$m \in \mathbb{Z}_{\ge 0}$に対し、「$R$が点$a$で重複度$m$以上の零点を持つこと」は「すべての$0 \le k < m$で$(D^{(k)}R)(a) = 0$」と同値であり、上の議論よりこれは「$(X - a)^m \mid P(X)$」とも同値である。したがって$m = m_0$では$R$は重複度$m_0$以上の零点を持ち、任意の$m > m_0$に対しては$(X - a)^m \nmid P(X)$ゆえ$R$は重複度$m$以上を持たない。よって条件を満たす最大の$m \in \mathbb{Z}_{\ge 0}$が存在して$\operatorname{ord}_a(R) = m_0$と確定する。同時に$(D^{(k)}R)(a) = 0$（$0 \le k < m_0$）かつ$(D^{(m_0)}R)(a) \ne 0$が成り立ち、$\operatorname{ord}_a(R)$は$(D^{(k)}R)(a) \ne 0$となる最小の$k \in \mathbb{Z}_{\ge 0}$に一致する。

**(3)** 各$i \in \{1, \dots, s\}$に対して(1)より$(X - a_i)^{m_i} \mid F(X)$である。点$a_1, \dots, a_s$は相異なるため、$1$次モニック多項式$X - a_i$は互いに相異なる既約多項式である。<!--ref:finite-fields#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-polynomial-rings-and-finite-fields.md#thm-26-1)<!--/ref--> (2)の一意分解により、$F \ne 0$の素因数分解における各$X - a_i$の指数$\nu_{X - a_i}(F)$は$m_i$以上となるから、積$\prod_{i=1}^s (X - a_i)^{m_i}$も$F(X)$を割り切る。よってある非零多項式$H \in K[X] \setminus \{0\}$が存在して$F(X) = H(X)\prod_{i=1}^s (X - a_i)^{m_i}$と書け、両辺の次数を比較すれば

$$
\deg F = \deg H + \sum_{i=1}^{s} m_i \ge \sum_{i=1}^{s} m_i
$$

が従う。$\blacksquare$

定理 29.3 (3)を用いる際の重要な注意は、**「$F(X) \ne 0$（恒等的に零でない）」という仮定を外すと不等式が成り立たない**ことである。もし$F(X)$が零多項式であれば、任意の点の集合上でどれほど大きな$m_i$を与えても$(D^{(k)}F)(a_i) = 0$が自動的に成立してしまい、次数の上界から点数を抑える論法は使えない。そのため次章（<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->）のステパノフ法では、補助多項式が各点で少なくとも$m$の重複度を持つことと並行して、その補助多項式が恒等的に零でないことを別途証明する。

---

### 次章のための補題：$f(X)^e$のハッセ微分と多項式次数上界

最後に、次章（<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->）でステパノフ法の補助多項式$P(X)$を構成し、点集合$\mathcal{R}_+(f)$上で高次のハッセ微分を消すために用いる補題を証明しておく。

次章では、$P(X)$の中に$f(X)^e$（ただし$e = \frac{q - 1}{2}$）の項を含める。ここに$D^{(k)}$を作用させると$D^{(k)}(f^e)$が現れるが、$f(X)^k$を掛けて$f(X)^e$で割った比

$$
U_k(X) := \frac{f(X)^k\,D^{(k)}\bigl(f(X)^e\bigr)}{f(X)^e}
$$

を考えると、分母の$f(X)^e$が約分されて$U_k(X)$はいつでも多項式になり、しかもその次数は高々$k(\deg f - 1)$に抑えられる。

証明の仕方を誤って「$D^{(1)}D^{(k-1)} = k D^{(k)}$を用いて$k$に関する帰納法で示そう」とすると、標数$p$では$p \mid k$となるたびに$k$で割れなくなって証明が立ち往生する<!--mn:mn-29-8-->。ここでも定義 29.2 の形式変数$T$による展開へ直接立ち返れば、$k > e$や$p \mid k$の場合を含めて統一的に証明できる。

::: margin mn-29-8 | 証明方法の選択 | $k$で割れなくなって証明が立ち往生する
もし標数$0$のときのように$D^{(1)}U_{k-1}$を計算し、$D^{(1)}D^{(k-1)} = k D^{(k)}$で$U_k$へ移ろうとすると、$k$が標数$p$の倍数になった瞬間に$k$で割ることができなくなります。定義$F(X + T)$から一括して$T^k$の係数を取り出す方法は、こうした標数$p$特有の障害を回避します。
:::

<a id="lem-29-3"></a>
> **補題 29.3（べき乗$f(X)^e$のハッセ微分と多項式次数上界）**
> 奇素数冪$q$、$e := \frac{q - 1}{2} \in \mathbb{N}$、および次数$d := \deg f \ge 1$の多項式$f(X) \in \mathbb{F}_q[X]$を与える（以下の主張と証明は、任意の体$K$と任意の正整数$e \in \mathbb{N}$に対してそのまま成り立つ）。任意の非負整数$k \in \mathbb{Z}_{\ge 0}$に対して、有理関数体$\mathbb{F}_q(X)$の元
>
> $$
> U_k(X) := \frac{f(X)^k\,D^{(k)}\bigl(f(X)^e\bigr)}{f(X)^e}
> $$
>
> を考える。このとき次が成り立つ。
>
> 1. **多項式性**
>    $U_k(X)$は常に多項式環$\mathbb{F}_q[X]$に属する。すなわち$\mathbb{F}_q[X]$内で$f(X)^e \mid f(X)^k\,D^{(k)}(f(X)^e)$が成り立ち、さらに明示式
>
>    $$
>    \begin{aligned}
>    U_k(X)
>    &= \sum_{r=0}^{\min(e, k)} \binom{e}{r}\,f(X)^{k - r} \\
>    &\quad \times \sum_{\substack{j_1 + \cdots + j_r = k \\ 1 \le j_1, \dots, j_r \le d}} \bigl(D^{(j_1)}f\bigr)(X)\cdots\bigl(D^{(j_r)}f\bigr)(X)
>    \end{aligned}
>    $$
>
>    によって与えられる（ただし$r = 0$の項は$k = 0$のとき$1$、$k \ge 1$のとき$0$と解釈する）。
> 2. **次数上界（恒等零の可能性を含む）**
>    上の$U_k(X)$は、$D^{(k)}(f^e) = 0$となるとき$U_k(X) = 0$であり（$e$が小さい場合や標数$p$の二項係数消滅により実際に$U_k = 0$となり得る）、また$U_k(X) \ne 0$のときには常に次数不等式
>
>    $$
>    \deg U_k \le k(\deg f - 1) = k(d - 1)
>    $$
>
>    を満たす。とくに、$U_k(X) = 0$の場合も含めて常に$\sum_{j=0}^{k(d - 1)} u_{k, j} X^j$（$u_{k, j} \in \mathbb{F}_q$）の形の多項式である。

**証明.** **(1)** $k = 0$のときは$D^{(0)}(f^e) = f^e$ゆえ$U_0(X) = 1 \in \mathbb{F}_q[X]$であり、明示式（$r = 0$の項のみ残り$1$）も$0 = 0(d - 1)$の次数評価も成り立つ。以下$k \ge 1$とする。

不定元$T$を用いて$\mathbb{F}_q[X, T]$内で$f(X + T)$を展開し、$T^1$以上の項をまとめて

$$
\begin{aligned}
f(X + T) &= f(X) + \Delta(X, T), \\
\Delta(X, T) &:= \sum_{j=1}^{d} \bigl(D^{(j)}f\bigr)(X)\,T^j
\end{aligned}
$$

とおく。このとき$D^{(k)}(f^e)$は$f(X + T)^e = \bigl(f(X) + \Delta(X, T)\bigr)^e$における$T^k$の係数にほかならない。

二項定理を$\mathbb{F}_q[X, T]$内で適用すると（定理 29.2 (4)の合成展開でもある）、

$$
\bigl(f(X) + \Delta(X, T)\bigr)^e = \sum_{r=0}^{e} \binom{e}{r}\,f(X)^{e - r}\,\Delta(X, T)^r
$$

を得る。ここで$\Delta(X, T)$のすべての項は$T$の$1$乗以上を含むため、$\Delta(X, T)^r$のすべての項は$T^r$で割り切れる（$r = 0$は$T^0 = 1$、$k \ge 1$ゆえ$T^k$の係数には寄与しない）。さらに$r > k$の項は$T^{k + 1}$以上のべきしか含まないため、$T^k$の係数に寄与する和の範囲は$1 \le r \le \min(e, k)$に限られる。

$\Delta(X, T)^r$における$T^k$の係数は、$1 \le j_1, \dots, j_r \le d$かつ$j_1 + \cdots + j_r = k$を満たす組にわたる$(D^{(j_1)}f)(X)\cdots (D^{(j_r)}f)(X)$の和であるから、

$$
\begin{aligned}
D^{(k)}\bigl(f(X)^e\bigr)
&= \sum_{r=1}^{\min(e, k)} \binom{e}{r}\,f(X)^{e - r} \\
&\quad \times \sum_{\substack{j_1 + \cdots + j_r = k \\ 1 \le j_1, \dots, j_r \le d}} \bigl(D^{(j_1)}f\bigr)(X)\cdots\bigl(D^{(j_r)}f\bigr)(X)
\end{aligned}
$$

が成り立つ。この両辺に$f(X)^k$を掛けて$f(X)^e$で割ると、各$r \le \min(e, k)$に対して$f(X)$の指数は

$$
(e - r) + k - e = k - r \ge 0
$$

となる。たとえ$k > e$であっても和の上限が$\min(e, k) \le k$であるために$k - r \ge 0$は常に非負となり、分母に$f(X)$は残らない。よって$U_k(X)$の明示式が得られ、すべての項が多項式の積と整数倍の和なので$U_k(X) \in \mathbb{F}_q[X]$が証明された。

**(2)** 明示式において$U_k(X) \ne 0$であると仮定し、和の各非零項（指数$r$と組$(j_1, \dots, j_r)$に対応するもの）の次数を評価する。定理 29.2 (1)より、各$i = 1, \dots, r$に対して$D^{(j_i)}f \ne 0$ならば$\deg(D^{(j_i)}f) \le d - j_i$が成り立つ。したがってその項の次数は

$$
\begin{aligned}
\deg\!\Bigl(f(X)^{k - r}\bigl(D^{(j_1)}f\bigr)(X)\cdots\bigl(D^{(j_r)}f\bigr)(X)\Bigr)
&\le (k - r)d + \sum_{i=1}^{r} (d - j_i) \\
&= kd - rd + rd - \sum_{i=1}^{r} j_i \\
&= kd - k = k(d - 1)
\end{aligned}
$$

以下である（和の添字条件$j_1 + \cdots + j_r = k$を用いた）。多項式の和の次数は各項の次数の最大値以下であるから、$U_k(X) \ne 0$ならば$\deg U_k \le k(d - 1)$が従う。

一方、$e$が小さい場合や標数$p$の二項係数$\binom{e}{r} \bmod p$が消滅する場合には$D^{(k)}(f^e) = 0$したがって$U_k(X) = 0$となることもあり得る。実際、$q = 3$（したがって$e = 1$）と$f(X) = X^2 + 1 \in \mathbb{F}_3[X]$（$d = 2$）で計算すると、$f(X + T) = (X^2 + 1) + 2X\,T + T^2$より$D^{(1)}f = 2X,\ D^{(2)}f = 1,\ D^{(3)}f = 0$であり、補題の式（$e = 1$ゆえ$r = 1$のみ残る）を当てはめると次のようになる：
- $k = 1$：$U_1(X) = \binom{1}{1} f^0 D^{(1)}f = 2X$（次数$1 \le 1\cdot(2 - 1)$）。
- $k = 2$：$U_2(X) = \binom{1}{1} f^1 D^{(2)}f = X^2 + 1$（次数$2 \le 2\cdot(2 - 1)$）。
- $k = 3$：$j_1 = 3 > d = 2$より$D^{(3)}f = 0$となり、$U_3(X) = 0$（実際$e = 1,\ d = 2$ゆえ$k > ed = 2$で$D^{(k)}(f^e) = 0$）。

この例の通り、補題の結論は$U_k = 0$の場合を排除しない形で用いる。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）
次章（<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->）のステパノフ法では、補助多項式を

$$
P(X) = \sum_{j} A_j(X)\,X^{jq} + f(X)^e \sum_{j} B_j(X)\,X^{jq}
$$

のような形で構成し、各点で少なくとも$m$（$m < q$）の重複度を持たせるため$0 \le k < m$の範囲でハッセ微分$D^{(k)}P(X)$を計算する。$0 \le k < m < q$のときは<!--ref:hasse-derivatives#thm-29-2|定理 {n}.2-->[定理 29.2](#thm-29-2)<!--/ref--> (4)がそのまま使えて$X^{jq} = (X^j)^q$を微分$D^{(k)}$の外へ出せるうえ、$f(X)^e$の因子には補題 29.3 を適用して

$$
f(X)^k\,D^{(k)}\bigl(B(X)f(X)^e\bigr)
= \sum_{i=0}^{k} f(X)^i \bigl(D^{(i)}B\bigr)(X)\cdot f(X)^e\,U_{k - i}(X)
$$

と整理できる。ここで注意すべき点は、多項式環$\mathbb{F}_q[X]$では$X^q \ne X$であり、$x^q = x$や$f(x)^e = 1_{\mathbb{F}_q}$（$x \in \mathcal{R}_+(f)$）は点$x \in \mathbb{F}_q$での**評価によって初めて成り立つ等式**だということである。したがって微分$D^{(k)}$を施すより前に$X^q = X$などを代入してはならず、まず多項式として$D^{(k)}P(X)$を計算したあとに点$x \in \mathcal{R}_+(f)$を代入して評価する。

また第V部（[`[Alp26]`](../references/bibliography.md#bib-alp26)、短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)）では、ハッセ微分ではなく別の議論が働く。具体的には、<!--ch:cm-theta-behrend-->[第39章](../outline.md#ch-cm-theta-behrend)<!--/ch-->でCMテータ関数の原点微分の局所計算から不活性素数での高い整除性（高い重複度との類比）を取り出し、<!--ch:arithmetic-lower-bound-->[第43章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->でラリス内積公式とヘッケ$L$関数の臨界値からグラム行列式の算術的下界（[`[Ser26]`](../references/bibliography.md#bib-ser26)；非零性・次数評価との類比）を与えて同様の障壁を越える。
:::

---

<a id="sec-29-6"></a>
## §29.6 演習問題

二次指標$\chi_2$による$f$が$1$次・$2$次の場合の有理点計算、リュカの合同式を通じた$D^{(k)}$の非零判定、分離的因子$f^m$の高い重複度の維持、そして有理関数の極と補題 29.3 の具体計算を自分の手で確かめよう。ヒントと解答は<!--ex:hasse-derivatives|演習問題ページ-->[演習問題ページ](../exercises/ex29.md)<!--/ex-->の各問下の折りたたみ欄を参照せよ。

1. **問題 29.1（計算・証明｜★★☆）**
   奇素数冪$q$に対し、位数$q$の有限体$\mathbb{F}_q$上の$1$次式$f(x) = a_1 x + a_0$（$a_1 \ne 0$）および無平方な$2$次式$f(x) = a_2 x^2 + a_1 x + a_0$（$a_2 \ne 0$、判別式$a_1^2 - 4a_2 a_0 \ne 0$）に対し、指標和$\sum_{x \in \mathbb{F}_q}\chi_2(f(x))$の値を計算し、<!--ref:hasse-derivatives#thm-29-1|定理 {n}.1-->[定理 29.1](#thm-29-1)<!--/ref-->で無限遠点$N_1^\infty$を加えると種数$0$の射影有理点個数$N_1 = q + 1$が復元されることを検算せよ（<!--ex:hasse-derivatives#exr-29-1|問題 {n}.1-->[問題 29.1](../exercises/ex29.md#exr-29-1)<!--/ex-->）。
2. **問題 29.2（計算・証明｜★★☆）**
   標数$p$の体$K$上で$(1 + T)^j$を$j, k$双方の上位桁を補った共通の上限$s$の$p$進展開に沿って展開することでリュカの合同式$\binom{j}{k} \equiv \prod_{i=0}^s \binom{j_i}{k_i} \pmod p$を証明し、$D^{(k)}(X^j) \ne 0$となる条件、ならびに$D^{(1)}F = 0$となる多項式や全階数$k \ge 1$で$D^{(k)}F = 0$となる多項式の特徴づけを導け（<!--ex:hasse-derivatives#exr-29-2|問題 {n}.2-->[問題 29.2](../exercises/ex29.md#exr-29-2)<!--/ex-->）。
3. **問題 29.3（証明｜★★☆）**
   $\gcd(f, D^{(1)}f) = 1$かつ$\gcd(f, H) = 1$なる多項式$f, H \in \mathbb{F}_q[X]$（$\deg f \ge 1$）と任意の正整数$m \in \mathbb{N}$（$m \ge p$を含む）に対し、$F = f^m H$は$0 \le k < m$で$f^{m - k} \mid D^{(k)}F$を満たし、かつ$\gcd(f, D^{(m)}F) = 1$となることを証明せよ（<!--ex:hasse-derivatives#exr-29-3|問題 {n}.3-->[問題 29.3](../exercises/ex29.md#exr-29-3)<!--/ex-->）。
4. **問題 29.4（計算・応用｜★★★）**
   体$K$上の有理関数$R(X) = (X - a)^{-n} S(X)$（$S \in \mathcal{O}_a,\ S(a) \ne 0$）に対する$D^{(k)}R$の極の位数の変化を調べるとともに、<!--ref:hasse-derivatives#lem-29-3|補題 {n}.3-->[補題 29.3](#lem-29-3)<!--/ref-->の$U_1, U_2$を一般式で表し、$\mathbb{F}_5$上の$f(X) = X^3 - X$に対して$U_1, U_2, U_3$を計算して次数上界と$f(x) \ne 0_{\mathbb{F}_5}$なる各点$x \in \mathbb{F}_5$でのオイラーの規準による等式を照合せよ（<!--ex:hasse-derivatives#exr-29-4|問題 {n}.4-->[問題 29.4](../exercises/ex29.md#exr-29-4)<!--/ex-->）。

---

<a id="col-29-01"></a>
::: info 章末余白コラム：1936年の『クレレ誌』第175巻——ハッセとタイヒミュラーの2本の高階微分論文
#### 1. 楕円曲線の証明と1936年の2本の論文

1930年代にハッセは標数$p$における楕円曲線のリーマン予想（ハッセの定理）を証明するにあたり、高階微分の行列式を必要とした（[`[Has1936]`](../references/bibliography.md#bib-has1936)）。同項目に併記された**ペーター・ロケッテ**（Peter Roquette）の解説 *The Riemann hypothesis in characteristic p, its origin and development, Part 3. The elliptic case*（2006年9月18日版, p. 10）にも整理されている通り、標数$p$では$k \ge p$で$k! = 0$となるため、従来の反復微分をそのまま持ち込むことはできなかった。

1936年の『純粋・応用数学雑誌』（*Journal für die reine und angewandte Mathematik*、通称クレレ誌）第175巻には、この問題に関わる**2本の別々の論文**が掲載された（[`[Has1936]`](../references/bibliography.md#bib-has1936)）。

1. **ハッセの論文**（*J. reine angew. Math.* **175**, pp. 50–54）
   完全定数体上の代数関数体における高階微分の理論を定式化した。
2. **オスヴァルト・タイヒミュラー**（Oswald Teichmüller）の論文（*J. reine angew. Math.* **175**, pp. 89–99、*"Differentialrechnung bei Charakteristik $p$"*）
   同一巻の後の頁に置かれ、標数$p$における微分計算法を扱った。

続いて翌1937年には、**フリードリヒ・カール・シュミット**（Friedrich Karl Schmidt）とハッセによる一般化へと進んだ（前掲ロケッテ稿 p. 10）。

#### 2. 1969年のステパノフ法と本書の再構成、第V部への展望

それから約30年後、1969年に**セルゲイ・ステパノフ**（Sergei Stepanov）は**有限素体$\mathbb{F}_p$上**の超楕円曲線を対象として、各点で少なくとも$m$の重複度を持つ補助多項式の次数評価から有理点個数を評価する初等的方法を打ち出した（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)）。その後、この補助多項式法は**エンリコ・ボンビエリ**（Enrico Bombieri）による一般の有限体上の曲線への展開（[`[Bom1973]`](../references/bibliography.md#bib-bom1973)）や標準的な教科書（[`[IK04]`](../references/bibliography.md#bib-ik04) Ch. 11 等）で発展・整理された。本章と次章（<!--ch:stepanov-->[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->）の論証はそれらを踏まえつつ、**一般の奇素数冪$q = p^r$の有限体$\mathbb{F}_q$上の二重被覆$y^2 = f(x)$**に合わせて本書で初等的に再構成したものである。

なお次章で得る曲線版リーマン予想は奇標数の二重被覆という制限された対象のものであり、点個数の平方根誤差評価からゼータ関数の零点およびハッセ＝ヴェイユ境界へ移る際には<!--ch:congruence-zeta-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)<!--/ch-->で外部入力として引用した合同ゼータ関数の有理性と関数等式（[`[Han96]`](../references/bibliography.md#bib-han96)）を用いている。また第V部（[`[Alp26]`](../references/bibliography.md#bib-alp26)、短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)）ではハッセ微分とは別の議論によって、<!--ch:cm-theta-behrend-->[第39章](../outline.md#ch-cm-theta-behrend)<!--/ch-->の局所計算による不活性素数での整除性と<!--ch:arithmetic-lower-bound-->[第43章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->のグラム行列式の算術的下界（[`[Ser26]`](../references/bibliography.md#bib-ser26)）を組み合わせる構造的な類比として登場する。
:::
