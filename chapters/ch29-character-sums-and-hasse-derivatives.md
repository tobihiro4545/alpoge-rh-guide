# 第<!--chnum:hasse-derivatives-->29<!--/chnum-->章 標数$p$でも壊れない微分——二次指標による点個数表示とハッセ微分作用素

<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->で見たように、奇数位数の有限体$\mathbb{F}_q$上の無平方多項式$f(x)$（次数$d \ge 1$）が定める曲線$y^2 = f(x)$の滑らかな射影モデル$C$（種数$g = \lfloor(d - 1)/2\rfloor$）に対して、すべての拡大次数$n \in \mathbb{N}$で有理点の個数$N_n$の誤差が平方根の大きさ
$$
N_n - (q^n + 1) = O_d(q^{n/2})
$$
に収まることを証明できれば、それはそのまま曲線版のリーマン予想、さらには鋭いハッセ＝ヴェイユ境界$\lvert N_n - (q^n + 1)\rvert \le 2g\,q^{n/2}$の証明へと直結する。

次章（<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->）では、この評価を**ステパノフ法**（Stepanov's method）と呼ばれる極めて初等的な多項式論法で完全に証明する。基本アイデアは驚くほど単純である。点$x \in \mathbb{F}_q$の集合を$y^2 = f(x)$の解の有無で仕分け、ある種の多項式$P(X)$がその上で高い重複度$m \asymp \sqrt{q}$を持つように線形代数で構成し、最後に「$P$が恒等的に零でないならば、零点個数$\times$重複度$\le \deg P$である」という事実で点の個数を上から抑え込む。

しかし、この設計図を実際に動かすには、まず解決すべき2つの技術的な障壁が立ちはだかる。

第1の障壁は、**「$y^2 = f(x)$が解を持つかどうか」を多項式方程式として書き下すこと**である。曲線上の点の個数$N_n$は整数$\mathbb{Z}$に値をとる量だが、多項式$P(X)$は有限体$\mathbb{F}_q$の係数で動く。両者を橋渡しするのが、本節（§29.1）で導入する**二次指標**（quadratic character）$\chi_2$とオイラーの規準$a^{(q-1)/2} = \chi_2(a)\cdot 1_{\mathbb{F}_q}$である。

第2の障壁は、**標数$p$では普通の微分が高階で壊れてしまうこと**である。実数や複素数上の多項式なら、「点$a$で重複度$m$以上の零点を持つ」ことは「$0$階から$m - 1$階までの導関数が$a$で消える」ことと同値であった。ところが標数$p$の体では$p! \equiv 0 \pmod p$となるため、どんな多項式も$p$回微分すると恒等的にゼロになってしまう。しかも<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->を適用するには標数$p$を固定したまま$q^n \to \infty$とするため、必要な重複度$m \asymp q^{n/2}$は必ず標数$p$を追い越してしまう。

この壁を突破するために、§29.2と§29.3では**ハッセ微分作用素**（Hasse derivative）$D^{(k)}$を形式展開の係数として定義し、積・反復合成・逆数・有理関数への拡張、そして標数$p$でも崩れない重複度の完全特徴づけを確立する。最後に、次章（<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->）で補助多項式の次数を評価する際の要となる補題を証明して本章を締めくくる。

---

<a id="sec-29-1"></a>
## §29.1 二次指標$\chi_2$と有理点個数の指標和表示

::: prereq
### 有限体$\mathbb{F}_q$の存在・一意性と乗法群の巡回性・平方元判定 | <!--ref:finite-fields#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->・<!--ref:finite-fields#lem-26-4|第{n}章 補題 {n}.4-->[第26章 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->・<!--ex:finite-fields#exr-26-4|第{n}章 問題 {n}.4-->[第26章 問題 26.4](../exercises/ex26.md#exr-26-4)<!--/ex-->
位数$q = p^r$の有限体$\mathbb{F}_q$の存在と一意性、乗法群$\mathbb{F}_q^\times$が位数$q - 1$の巡回群であること、および奇素数冪$q$における平方元の個数と判定法。

### 超楕円曲線の滑らかな射影モデル$C$と無限遠点個数 | <!--ref:congruence-zeta#def-28-1|第{n}章 定義 {n}.1-->[第28章 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->・<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->
奇数$q$、次数$d \ge 1$の無平方多項式$f$による曲線$y^2 = f(x)$の滑らかな射影モデル$C$（$N_n = N_n^{\mathrm{aff}} + N_n^\infty$）、種数$g = \lfloor(d - 1)/2\rfloor$、および無限遠点の個数$N_n^\infty$の公式。

### 合同ゼータ関数の逆根表示と曲線版RHの同値性 | <!--ref:congruence-zeta#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-congruence-zeta-and-weil-rh.md#thm-28-1)<!--/ref-->・<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->
$Z(C, u)$の有理性と$N_n = q^n + 1 - \sum \alpha_j^n$、および全拡大次数での$N_n - (q^n + 1) = O_d(q^{n/2})$が曲線版リーマン予想・鋭いハッセ＝ヴェイユ境界と同値であること。
:::

### 具体例から仕組みを見る：$\mathbb{F}_5$上の楕円曲線と二次ひねり

まず小さな有限体で手を動かしてみよう。素体$\mathbb{F}_5 = \{0, 1, 2, 3, 4\}$において、$0$以外の元の平方は
$$
1^2 \equiv 1, \quad 2^2 \equiv 4, \quad 3^2 \equiv 4, \quad 4^2 \equiv 1 \pmod 5
$$
である。したがって$\mathbb{F}_5^\times$の元は、平方元$\{1, 4\}$（各々$2$通りの平方根を持つ）と非平方元$\{2, 3\}$（平方根を持たない）に半分ずつ分かれる。また指数$e = \frac{5 - 1}{2} = 2$乗を計算すると、平方元は$1^2 \equiv 1,\ 4^2 \equiv 1$となり、非平方元は$2^2 \equiv 4 \equiv -1,\ 3^2 \equiv 4 \equiv -1$となる。

ここで無平方多項式$f(x) = x^3 - x \in \mathbb{F}_5[x]$（$f(x) = x(x - 1)(x + 1)$ゆえ重根を持たず無平方）が定める曲線$C_0 \colon y^2 = x^3 - x$と、非平方元$c = 2$を掛けた**二次ひねり**（quadratic twist）の曲線$C_0^{(2)} \colon y^2 = 2(x^3 - x)$について、各$x \in \mathbb{F}_5$に対する解$y \in \mathbb{F}_5$の個数を並べてみよう。

| $x \in \mathbb{F}_5$ | $f(x)$ | $\chi_2(f(x))$ | $y^2 = f(x)$の解数 | $2f(x)$ | $\chi_2(2f(x))$ | $y^2 = 2f(x)$の解数 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $0$ | $0$ | $0$ | $1$（$y = 0$） | $0$ | $0$ | $1$（$y = 0$） |
| $1$ | $0$ | $0$ | $1$（$y = 0$） | $0$ | $0$ | $1$（$y = 0$） |
| $2$ | $1$ | $+1$ | $2$（$y = 1, 4$） | $2$ | $-1$ | $0$ |
| $3$ | $4$ | $+1$ | $2$（$y = 2, 3$） | $3$ | $-1$ | $0$ |
| $4$ | $0$ | $0$ | $1$（$y = 0$） | $0$ | $0$ | $1$（$y = 0$） |

表から直ちに次の事実が読み取れる。アフィン有理点の個数は$C_0$では$N_1^{\mathrm{aff}}(C_0) = 7 = 5 + 2$、ひねり側$C_0^{(2)}$では$N_1^{\mathrm{aff}}(C_0^{(2)}) = 3 = 5 - 2$であり、しかも$x = 2, 3$で解が$2$個と$0$個にきれいに反転するため$N_1^{\mathrm{aff}}(C_0) + N_1^{\mathrm{aff}}(C_0^{(2)}) = 10 = 2q$となっている。さらに$d = 3$は奇数ゆえ<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->より無限遠点はともに$1$個なので、射影モデルの点個数は$N_1(C_0) = 8$、$N_1(C_0^{(2)}) = 4$、和は$12 = 2(q + 1)$となる。

ここで一つ、非常に重要な落とし穴を確認しておこう。いま各$x$に対する解の個数を$1 + \chi_2(f(x))$と書いたとき、$\chi_2(f(x)) \in \{-1, 0, 1\}$は**通常の整数$\mathbb{Z}$の元**である。もし誤って有限体$\mathbb{F}_5$の元$f(x)^2 \in \mathbb{F}_5$をそのまま足し合わせてしまうと、$\mathbb{F}_5$内で$\sum_{x \in \mathbb{F}_5}(1 + f(x)^2) = 5 + 2 \equiv 2 \pmod 5$となり、真の点個数$7$と$2$の区別がつかなくなってしまう<!--mn:mn-29-1-->。

::: margin mn-29-1 | 記号の混同を防ぐ | 通常の整数$\mathbb{Z}$の元
有限体$\mathbb{F}_q$の元のべき$a^{(q-1)/2}$がとる値は$\mathbb{F}_q$の元$0_{\mathbb{F}_q}, 1_{\mathbb{F}_q}, -1_{\mathbb{F}_q}$であり、個数$N_n^{\mathrm{aff}}$や$S_n(f)$は整数環$\mathbb{Z}$の元です。両者を混同して指標和を$\bmod\, p$で計算しないよう、本書では体内の元と整数値$\{-1, 0, 1\} \subset \mathbb{Z}$を厳格に区別します。
:::

---

### 二次指標の定義と基本性質

この区別を明確にしたうえで、奇数位数の有限体上の二次指標を厳密に定義する。本節以降、素数冪$q$は常に**奇数**（すなわち奇素数$p \ge 3$と$r \in \mathbb{N}$に対して$q = p^r$）であると仮定する。

<a id="def-29-1"></a>
> **定義 29.1（有限体上の二次指標$\chi_2$と拡大体版$\chi_{2,n}$）**
> $q = p^r$を奇素数冪（$p \ge 3$）とし、乗法群$\mathbb{F}_q^\times$の平方元全体のなす部分群を$(\mathbb{F}_q^\times)^2 := \{y^2 : y \in \mathbb{F}_q^\times\}$と書く。このとき、整数値写像$\chi_2\colon \mathbb{F}_q \to \{-1, 0, 1\} \subset \mathbb{Z}$を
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

念のため$0$や単位元に関する規約を確認しておく。有限体$\mathbb{F}_q$の標数は奇素数$p \ge 3$であるため、乗法単位元$1_{\mathbb{F}_q}$とその加法逆元$-1_{\mathbb{F}_q}$の差は$2\cdot 1_{\mathbb{F}_q} \ne 0_{\mathbb{F}_q}$となり、$0_{\mathbb{F}_q}, 1_{\mathbb{F}_q}, -1_{\mathbb{F}_q}$は$\mathbb{F}_q$内で互いに異なる3元である。

また、半数$e := \frac{q - 1}{2}$は$q \ge 3$より必ず$e \ge 1$を満たす正整数である。したがって$a = 0_{\mathbb{F}_q}$に対して$a^e = 0_{\mathbb{F}_q}^e = 0_{\mathbb{F}_q}$が曖昧さなく定まり、多項式の定数項で用いる規約$0^0 := 1$との衝突は起きない。文脈が明らかな箇所では、煩雑さを避けるため$\mathbb{F}_q$内の$0_{\mathbb{F}_q}, \pm 1_{\mathbb{F}_q}$を単に$0, \pm 1$とも書くが、値が$\mathbb{F}_q$と$\mathbb{Z}$のどちらにあるかは必ず明示する。

<a id="lem-29-1"></a>
> **補題 29.1（二次指標$\chi_2$の基本性質とオイラーの規準）**
> 奇素数冪$q$と整数$e := \frac{q - 1}{2} \in \mathbb{N}$に対して、次が成り立つ。
>
> 1. **平方元の個数とオイラーの規準**
>    $\#(\mathbb{F}_q^\times)^2 = \#\bigl(\mathbb{F}_q^\times \setminus (\mathbb{F}_q^\times)^2\bigr) = \frac{q - 1}{2}$であり、すべての$a \in \mathbb{F}_q$に対して$\mathbb{F}_q$内の等式
>
>    $$
>    a^{(q - 1)/2} = \chi_2(a)\cdot 1_{\mathbb{F}_q}
>    $$
>
>    が成り立つ（ただし右辺は、整数$\chi_2(a) \in \{-1, 0, 1\}$を$\mathbb{F}_q$の素体へ写した元$0_{\mathbb{F}_q}, 1_{\mathbb{F}_q}, -1_{\mathbb{F}_q}$を意味する）。
> 2. **完全乗法性と指標和の相殺**
>    すべての$a, b \in \mathbb{F}_q$に対して整数$\mathbb{Z}$内で$\chi_2(ab) = \chi_2(a)\chi_2(b)$が成り立つ。また、$\sum_{a \in \mathbb{F}_q} \chi_2(a) = 0$である。
> 3. **方程式$y^2 = a$の解の個数**
>    すべての$a \in \mathbb{F}_q$に対して、
>
>    $$
>    \#\{y \in \mathbb{F}_q : y^2 = a\} = 1 + \chi_2(a)
>    $$
>
>    が成り立つ。
> 4. **拡大体$\mathbb{F}_{q^n}$への制限公式**
>    任意の$n \in \mathbb{N}$と部分体$\mathbb{F}_q \subset \mathbb{F}_{q^n}$の任意の元$a \in \mathbb{F}_q$に対して、
>
>    $$
>    \chi_{2,n}(a) = \bigl(\chi_2(a)\bigr)^n
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:finite-fields#lem-26-4|第{n}章 補題 {n}.4-->[第26章 補題 26.4](./ch26-polynomial-rings-and-finite-fields.md#lem-26-4)<!--/ref-->（および<!--ref:finite-fields#thm-26-2|定理 {n}.2-->[定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->）より、乗法群$\mathbb{F}_q^\times$は位数$q - 1$の巡回群であるため、ある生成元$g \in \mathbb{F}_q^\times$が存在して$\mathbb{F}_q^\times = \{g^0, g^1, \dots, g^{q - 2}\}$と書ける。

$a = g^k \in \mathbb{F}_q^\times$（$0 \le k \le q - 2$）が平方元であること、すなわちある$y = g^m \in \mathbb{F}_q^\times$で$g^k = g^{2m}$となることは、$k \equiv 2m \pmod{q - 1}$を満たす整数$m$が存在することと同値である。$q - 1 = 2e$は偶数なので、この合同式に解があることと$k$が偶数であることは同値である。$0 \le k \le 2e - 1$のうち偶数と奇数はちょうど$e = \frac{q - 1}{2}$個ずつあるため、平方元と非平方元は$\frac{q - 1}{2}$個ずつ存在する。

さらに$a = g^k$に対し、$\mathbb{F}_q$内で$(g^e)^2 = g^{q - 1} = 1_{\mathbb{F}_q}$かつ$g$の位数が$q - 1 > e$より$g^e \ne 1_{\mathbb{F}_q}$であるから、体$\mathbb{F}_q$上の$X^2 - 1_{\mathbb{F}_q} = (X - 1_{\mathbb{F}_q})(X + 1_{\mathbb{F}_q}) = 0$の解として$g^e = -1_{\mathbb{F}_q}$が確定する（$p \ge 3$ゆえ$1_{\mathbb{F}_q} \ne -1_{\mathbb{F}_q}$）。したがって$a^e = (g^e)^k = (-1_{\mathbb{F}_q})^k$は、$k$が偶数のとき$1_{\mathbb{F}_q}$、奇数のとき$-1_{\mathbb{F}_q}$となる。また$a = 0_{\mathbb{F}_q}$のときは$e \ge 1$より$0_{\mathbb{F}_q}^e = 0_{\mathbb{F}_q} = 0\cdot 1_{\mathbb{F}_q}$である。以上より、すべての$a \in \mathbb{F}_q$で$a^e = \chi_2(a)\cdot 1_{\mathbb{F}_q}$が成り立つ。

**(2)** $a = 0_{\mathbb{F}_q}$または$b = 0_{\mathbb{F}_q}$のときは$ab = 0_{\mathbb{F}_q}$より両辺とも$0$となり成立する。$a = g^k,\ b = g^\ell \in \mathbb{F}_q^\times$のときは$ab = g^{k + \ell}$であるから、$(-1)^{k + \ell} = (-1)^k(-1)^\ell$より整数$\mathbb{Z}$内で$\chi_2(ab) = \chi_2(a)\chi_2(b)$が成り立つ<!--mn:mn-29-2-->。また(1)から$\chi_2(a) = 1$の元と$\chi_2(a) = -1$の元が同数$\frac{q - 1}{2}$個ずつあり、$\chi_2(0_{\mathbb{F}_q}) = 0$であるため、$\sum_{a \in \mathbb{F}_q}\chi_2(a) = \frac{q - 1}{2} - \frac{q - 1}{2} = 0$となる。

::: margin mn-29-2 | 別の証明と背景 | $\chi_2(ab) = \chi_2(a)\chi_2(b)$が成り立つ
(1)のオイラーの規準だけからも、$(ab)^e = a^e b^e$より$\chi_2(ab)\cdot 1_{\mathbb{F}_q} = \chi_2(a)\chi_2(b)\cdot 1_{\mathbb{F}_q}$となり、二つの値$\chi_2(ab), \chi_2(a)\chi_2(b)$はともに$\{-1, 0, 1\}$に属し奇標数$p \ge 3$でこの$3$元を体$\mathbb{F}_q$へ写す写像$m \mapsto m\cdot 1_{\mathbb{F}_q}$が単射であるため、$\mathbb{Z}$内の乗法性が直ちに従います。一方、$\sum_{a \in \mathbb{F}_q}\chi_2(a)$などの総和は$\{-1, 0, 1\}$に収まらないため、体内の等式（法$p$）だけでは$\mathbb{Z}$内の値は決まりません。
:::

**(3)** $a = 0_{\mathbb{F}_q}$のとき体には零因子がないため$y^2 = 0_{\mathbb{F}_q} \iff y = 0_{\mathbb{F}_q}$となり解は$1 = 1 + 0 = 1 + \chi_2(0_{\mathbb{F}_q})$個である。$a \in (\mathbb{F}_q^\times)^2$のときはある$y_0 \in \mathbb{F}_q^\times$で$y_0^2 = a$が成り立ち、$y^2 - y_0^2 = (y - y_0)(y + y_0) = 0$と$p \ge 3$（すなわち$y_0 \ne -y_0$）より相異なるちょうど$2 = 1 + 1 = 1 + \chi_2(a)$個の解$y = \pm y_0$を持つ。$a \in \mathbb{F}_q^\times \setminus (\mathbb{F}_q^\times)^2$のときは解が存在せず$0 = 1 + (-1) = 1 + \chi_2(a)$個である。

**(4)** $a = 0_{\mathbb{F}_q}$では$0 = 0^n$となり自明。$a \in \mathbb{F}_q^\times$に対しては、$\mathbb{F}_{q^n}$におけるオイラーの規準（(1)を$q^n$に適用したもの）を用いると、指数部分
$$
\frac{q^n - 1}{2} = \frac{q - 1}{2}\,(1 + q + q^2 + \cdots + q^{n - 1})
$$
より$\mathbb{F}_{q^n}$内で
$$
\chi_{2,n}(a)\cdot 1_{\mathbb{F}_{q^n}}
= a^{(q^n - 1)/2}
= \bigl(a^{(q - 1)/2}\bigr)^{1 + q + \cdots + q^{n - 1}}
= \bigl(\chi_2(a)\cdot 1_{\mathbb{F}_{q^n}}\bigr)^{1 + q + \cdots + q^{n - 1}}
$$
が成り立つ。ここで$q$は奇数ゆえ$1 + q + \cdots + q^{n - 1}$は奇数個の奇数、または偶数個の奇数の和として$n$と偶奇が一致する。さらに$1_{\mathbb{F}_{q^n}} \ne -1_{\mathbb{F}_{q^n}}$（標数$p \ge 3$）ゆえ両辺の整数値$\pm 1$は一意に決定され、$\chi_{2,n}(a) = (\chi_2(a))^n$を得る。$\blacksquare$

補題29.1 (3)の注意として、もし$q$が偶数（標数$p = 2$）ならすべての元が$y \mapsto y^2$で$1$対$1$に写るため、解の個数は常に$1$個になり、二次指標$\chi_2$による符号の分解自体が成立しない。本節と次章で常に**$q$が奇数**と仮定する理由はここにある。

---

### 有理点個数の二次指標和表示と二次ひねり

補題29.1と<!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->を結びつけると、超楕円曲線のアフィン有理点個数$N_n^{\mathrm{aff}}$および無限遠点を含めた射影モデル$C$の有理点個数$N_n$が、指標和によってただちに表現される。

<a id="thm-29-1"></a>
> **定理 29.1（無条件：有理点個数の二次指標和表示と二次ひねり恒等式）**
> 奇素数冪$q$上の次数$d \ge 1$の無平方多項式$f(x) = a_d x^d + \cdots + a_0 \in \mathbb{F}_q[x]$（$a_d \in \mathbb{F}_q^\times$）が定める曲線$y^2 = f(x)$の滑らかな射影モデルを$C$とし、その$\mathbb{F}_{q^n}$有理点個数を$N_n = N_n^{\mathrm{aff}} + N_n^\infty$（<!--ref:congruence-zeta#def-28-1|第{n}章 定義 {n}.1-->[第28章 定義 28.1](./ch28-congruence-zeta-and-weil-rh.md#def-28-1)<!--/ref-->）とする。また各$n \in \mathbb{N}$に対して指標和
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
>    が成り立つ。とくに$n = 1$では$N_1^{\mathrm{aff}} = q + \sum_{x \in \mathbb{F}_q}\chi_2(f(x)) = q + S_1(f)$である。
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
>    非平方元$c \in \mathbb{F}_q^\times \setminus (\mathbb{F}_q^\times)^2$（すなわち$\chi_2(c) = -1$）をとり、無平方多項式$cf(x)$が定める曲線$y^2 = cf(x)$の滑らかな射影モデルを$C^{(c)}$と書く。このときすべての$n \in \mathbb{N}$に対して$S_n(cf) = (-1)^n S_n(f)$が成り立ち、さらに
>    - $n$が奇数のとき（とくに$n = 1$）：$N_n^{\mathrm{aff}}(C) + N_n^{\mathrm{aff}}(C^{(c)}) = 2q^n$かつ$N_n(C) + N_n(C^{(c)}) = 2(q^n + 1)$、
>    - $n$が偶数のとき：$N_n^{\mathrm{aff}}(C^{(c)}) = N_n^{\mathrm{aff}}(C)$かつ$N_n(C^{(c)}) = N_n(C)$
>    が成立する。

**証明.** **(1)** アフィン曲線$y^2 = f(x)$の$\mathbb{F}_{q^n}$有理点全体は、各$x \in \mathbb{F}_{q^n}$を固定するごとに$y^2 = f(x)$を満たす$y \in \mathbb{F}_{q^n}$の集合へ分解される。補題29.1 (3)を有限体$\mathbb{F}_{q^n}$と元$a = f(x) \in \mathbb{F}_{q^n}$に適用すれば、各$x$上の点の個数は$1 + \chi_{2,n}(f(x))$であるから、$x \in \mathbb{F}_{q^n}$全体で和をとると
$$
N_n^{\mathrm{aff}} = \sum_{x \in \mathbb{F}_{q^n}} \bigl(1 + \chi_{2,n}(f(x))\bigr) = q^n + S_n(f)
$$
を得る。

**(2)** <!--ref:congruence-zeta#prop-28-1|第{n}章 命題 {n}.1-->[第28章 命題 28.1](./ch28-congruence-zeta-and-weil-rh.md#prop-28-1)<!--/ref-->により、無限遠点の個数$N_n^\infty$は、$d$が奇数ならば$1$となる。また$d$が偶数ならば、$a_d \in \mathbb{F}_q^\times$が$\mathbb{F}_{q^n}$で平方元になるとき$2$、非平方元のとき$0$である。具体的には、$a_d$が$\mathbb{F}_q$の平方元ならすべての$n$で$N_n^\infty = 2$となり、非平方元なら$N_n^\infty = 1 + (-1)^n$となる。補題29.1 (4)より$\chi_{2,n}(a_d) = (\chi_2(a_d))^n$であるため、偶数$d$に対しては$\chi_2(a_d) = 1$でも$-1$でも$N_n^\infty = 1 + (\chi_2(a_d))^n$と一括して書ける。これに(1)を加えれば$N_n = N_n^{\mathrm{aff}} + N_n^\infty$の公式が直ちに従う。また$(\chi_2(a_d))^n \in \{-1, 1\}$より差の絶対値は高々$1$である。

**(3)** $c \in \mathbb{F}_q^\times$かつ$f$が無平方ゆえ$cf$も最高次係数$c a_d \ne 0$を持つ次数$d$の無平方多項式である。補題29.1 (2), (4)より任意の$x \in \mathbb{F}_{q^n}$で$\chi_{2,n}(cf(x)) = \chi_{2,n}(c)\chi_{2,n}(f(x)) = (\chi_2(c))^n \chi_{2,n}(f(x)) = (-1)^n \chi_{2,n}(f(x))$となる。これを$x \in \mathbb{F}_{q^n}$について和をとれば$S_n(cf) = (-1)^n S_n(f)$を得る。

したがって(1)より$N_n^{\mathrm{aff}}(C^{(c)}) = q^n + (-1)^n S_n(f)$である。$n$が奇数ならば$N_n^{\mathrm{aff}}(C) + N_n^{\mathrm{aff}}(C^{(c)}) = 2q^n$となり、さらに無限遠点も$d$が奇数なら$1 + 1 = 2$、$d$が偶数なら$\chi_2(c a_d) = -\chi_2(a_d)$ゆえ$\{1 + (\chi_2(a_d))^n\} + \{1 + (-\chi_2(a_d))^n\} = 2$となるため、$N_n(C) + N_n(C^{(c)}) = 2(q^n + 1)$が成り立つ。$n$が偶数ならば$(-1)^n = 1$および$(\chi_2(c a_d))^n = (\chi_2(a_d))^n$ゆえ$N_n^{\mathrm{aff}}$と$N_n$の双方が一致する（実際、$n$が偶数のとき$\mathbb{F}_{q^n}$内では$c$も平方元となり$C$と$C^{(c)}$が$\mathbb{F}_{q^n}$上で同型になるためである）。$\blacksquare$

### 偶数次数での検算：無限遠点が誤差を打ち消す仕組み

ここで、$d$が偶数のときに無限遠点の項$\chi_2(a_d)$を落としてはならない理由を、$\mathbb{F}_5$上の最も簡単な種数$g = 0$の例で検算しておこう。$f(x) = x^2 - 1 \in \mathbb{F}_5[x]$（$d = 2$、$a_2 = 1$、$g = \lfloor(2 - 1)/2\rfloor = 0$）と、その二次ひねり$2f(x) = 2x^2 - 2$（$a_2' = 2$）を考える。

種数$g = 0$の曲線では、ハッセ＝ヴェイユ境界$\lvert N_1 - (q + 1)\rvert \le 2\cdot 0 \cdot \sqrt{q} = 0$より、射影有理点の個数は必ず$N_1 = q + 1 = 6$にならなければならない。実際に$\mathbb{F}_5$の全点を調べよう：

- $f(x) = x^2 - 1$：$x = 0$で$f(0) = 4$（$\chi_2 = +1$、解$2$個）、$x = 1, 4$で$f(x) = 0$（$\chi_2 = 0$、解各$1$個）、$x = 2, 3$で$f(x) = 3$（$\chi_2 = -1$、解$0$個）。したがって$S_1(f) = 1 + 0 - 1 - 1 + 0 = -1$であり、$N_1^{\mathrm{aff}}(C) = 5 + (-1) = 4$となる。ここに$a_2 = 1$（平方元）に対応する無限遠点$N_1^\infty(C) = 1 + \chi_2(1) = 2$を加えると、$N_1(C) = 4 + 2 = 6$となって$q + 1$に一致する。
- 二次ひねり$2f(x) = 2(x^2 - 1)$：$x = 0$で$3$（$\chi_2 = -1$、解$0$個）、$x = 1, 4$で$0$（$\chi_2 = 0$、解各$1$個）、$x = 2, 3$で$1$（$\chi_2 = +1$、解各$2$個）。したがって$S_1(2f) = -1 + 0 + 1 + 1 + 0 = +1 = -S_1(f)$であり、$N_1^{\mathrm{aff}}(C^{(2)}) = 5 + 1 = 6$となる。今度は$a_2' = 2$（非平方元）より$N_1^\infty(C^{(2)}) = 1 + \chi_2(2) = 0$であるため、足し合わせた射影点個数はやはり$N_1(C^{(2)}) = 6 + 0 = 6$である。

このように、アフィン点だけを見ると$N_1^{\mathrm{aff}}$は$q - 1 = 4$や$q + 1 = 6$にずれるが、無限遠点$N_1^\infty$を正しく加えることで種数$0$の厳密等式$N_1 = q + 1$が保たれる。

### 次章への橋渡し：指標和を「片側の上界」へ帰着させる

最後に、定理29.1と次章（<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->）のステパノフ法がどう噛み合うかを確認しよう。基本体$\mathbb{F}_q$上で$e := \frac{q - 1}{2}$とし、$\mathbb{F}_q$を$f(x)^e$の値によって次の3つの互いに素な部分集合へ分割する：
$$
\begin{aligned}
\mathcal{R}_0(f) &:= \{x \in \mathbb{F}_q : f(x) = 0_{\mathbb{F}_q}\}, \\
\mathcal{R}_+(f) &:= \{x \in \mathbb{F}_q : f(x)^e = 1_{\mathbb{F}_q}\}, \\
\mathcal{R}_-(f) &:= \{x \in \mathbb{F}_q : f(x)^e = -1_{\mathbb{F}_q}\}.
\end{aligned}
$$
それぞれの元の個数を$R_0 := \#\mathcal{R}_0(f),\ R_+ := \#\mathcal{R}_+(f),\ R_- := \#\mathcal{R}_-(f)$とおく。補題29.1 (1)より、$x \in \mathcal{R}_+(f) \iff \chi_2(f(x)) = 1$、$x \in \mathcal{R}_-(f) \iff \chi_2(f(x)) = -1$であるから、
$$
R_0 + R_+ + R_- = q, \qquad S_1(f) = R_+ - R_-
$$
が成り立つ。さらに$f$は次数$d$の非零多項式ゆえ$0 \le R_0 \le d$である。2式から$R_-$を消去すれば$S_1(f) = 2R_+ + R_0 - q$が得られ、逆に$R_+$を消去すれば$S_1(f) = q - R_0 - 2R_-$が得られる。ここで非平方元$c \in \mathbb{F}_q^\times$による二次ひねり$cf$を考えると、$\chi_2(cf(x)) = -\chi_2(f(x))$ゆえ$\mathcal{R}_-(f) = \mathcal{R}_+(cf)$、すなわち$R_-(f) = R_+(cf)$である！

::: tip ここを覚えておこう（後の章への伏線）
次章（<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->）の主戦場となるのは、$\mathcal{R}_+(f) = \{x \in \mathbb{F}_q : f(x)^{(q-1)/2} = 1_{\mathbb{F}_q}\}$の要素数$R_+(f)$を**上から抑えること**である。もし任意の次数$d$の無平方多項式$f$に対して上界$R_+(f) \le \frac{q}{2} + C_d\sqrt{q}$が示せれば、それを$f$自身に当てて$S_1(f) \le d + 2C_d\sqrt{q}$を得ると同時に、同じ上界を二次ひねり$cf$に当てて$R_-(f) = R_+(cf) \le \frac{q}{2} + C_d\sqrt{q}$から下界$S_1(f) \ge -d - 2C_d\sqrt{q}$も手に入る。これを各拡大体$\mathbb{F}_{q^n}$に適用すれば（$\mathbb{F}_{q^n}$では$n$が偶数のとき基礎体$\mathbb{F}_q$の非平方元$c$が平方元になるため、拡大の都度その体$\mathbb{F}_{q^n}$の非平方元$c_n \in \mathbb{F}_{q^n}^\times \setminus (\mathbb{F}_{q^n}^\times)^2$を選び直して二次ひねり$c_n f$に適用する）、定理29.1 (2)と<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->を通じて曲線版リーマン予想が導かれるのである。
:::

---

<a id="sec-29-2"></a>
## §29.2 なぜ標数$p$の通常微分は壊れるのか——ハッセ微分作用素$D^{(k)}$の定義

::: prereq
### 有限体$\mathbb{F}_q$と多項式環 | <!--ref:finite-fields#thm-26-2|第{n}章 定理 {n}.2-->[第26章 定理 26.2](./ch26-polynomial-rings-and-finite-fields.md#thm-26-2)<!--/ref-->
有限体$\mathbb{F}_q$（$q = p^r$）の基本性質と、体上の多項式環における素因数分解・根の重複度の扱い。

### 標数$p$のフロベニウス写像 | <!--ref:frobenius-function-field|第{n}章-->[第27章](./ch27-frobenius-and-polynomial-zeta.md)<!--/ref-->
標数$p$の可換環において$(A + B)^p = A^p + B^p$が成り立つフロベニウス準同型の性質。
:::

### 通常微分の崩壊と「形式展開」への転換

前節の終わりに見たように、次章（<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->）では点集合$\mathcal{R}_+(f)$上で高い重複度$m \asymp \sqrt{q}$を持つ補助多項式$P(X)$を扱う。このとき、「多項式$P(X)$が点$c$で重複度$m$以上を持つこと」をどうやって判定すればよいだろうか。

実数や複素数の世界であれば、答えはおなじみのテイラー展開
$$
P(X) = \sum_{k=0}^{\deg P} \frac{P^{(k)}(c)}{k!}\,(X - c)^k
$$
である。係数$\frac{P^{(k)}(c)}{k!}$はすべて通常微分の反復$P^{(k)}(c)$から$k!$で割ることで求まるため、$0 \le k < m$に対して$P^{(k)}(c) = 0$を確かめれば十分であった。

ところが有限体$\mathbb{F}_q$（標数$p$）では、この手順が根本から壊れてしまう。実際に$\mathbb{F}_3[X]$上の多項式$F(X) = (X - 1)^3 = X^3 - 3X^2 + 3X - 1 = X^3 - 1$で計算してみよう。通常の形式微分$F \mapsto F'$を順番に適用すると、$3 \equiv 0 \pmod 3$であるから
$$
F'(X) = 3X^2 = 0, \qquad F''(X) = 0, \qquad F^{(3)}(X) = 0
$$
となってしまう。$F(X)$は明らかに$X = 1$で重複度$3$の根を持ち、$0$次多項式ではないのに、$1$階微分以上の導関数がすべて恒等的にゼロに潰れてしまったのである。

一般の標数$p$の体$\mathbb{F}$でも、任意の多項式$F(X) = \sum_{j=0}^N c_j X^j \in \mathbb{F}[X]$に対して
$$
F^{(k)}(X) = \sum_{j=k}^N j(j - 1)\cdots(j - k + 1)\,c_j X^{j - k}
$$
の連続$k$整数の積$j(j - 1)\cdots(j - k + 1) = k!\binom{j}{k}$は、常に$k!$を整数倍として含む。したがって$k \ge p$では$p \mid k!$すなわち$k! = 0$（体$\mathbb{F}$の中でゼロ）となり、**どんな多項式も$p$階以上微分すれば一律に$F^{(k)}(X) = 0$へ消滅する**。

しかも<!--ref:congruence-zeta#thm-28-2|第{n}章 定理 {n}.2-->[第28章 定理 28.2](./ch28-congruence-zeta-and-weil-rh.md#thm-28-2)<!--/ref-->で曲線版リーマン予想を証明するには、標数$p$を固定したまま拡大次数$n \to \infty$を大きくする必要がある。すると必要な重複度$m \asymp q^{n/2}$は遅かれ早かれ必ず$p$を追い越すが、通常の反復微分の値でも$0 \le k < p$での消滅から重複度が少なくとも$p$であることは分かるものの、$k \ge p$では恒等的に消えるため重複度$p$と$p + 1$（一般に$p$以上の重複度どうし）を識別することはできない<!--mn:mn-29-3-->。

::: margin mn-29-3 | なぜ$k \ge p$で情報が消えるのか | 必ず$p$を追い越す
通常の反復微分では、まず$\binom{j}{k}$に$k!$を掛けて$j(j-1)\cdots(j-k+1)$を作り、あとから$k!$で割ろうとします。しかし標数$p$では$k \ge p$のとき$k! \equiv 0 \pmod p$なので、掛けた瞬間に分子の情報が$\bmod\, p$で失われ、しかも$0$で割ることもできなくなります。
:::

しかしよく考えてみれば、テイラー展開に本来必要だったのは$P^{(k)}(c)$ではなく、$\frac{P^{(k)}(c)}{k!}$の方であった。そして単項式$X^j$に新しい変数$T$を足して展開した式
$$
(X + T)^j = \sum_{k=0}^j \binom{j}{k}\,X^{j - k} T^k
$$
を見れば、**整数の段階で$j(j - 1)\cdots(j - k + 1)$を$k!$で割った商が整数の二項係数**$\binom{j}{k} = \frac{j!}{k!(j-k)!}$として最初から係数に現れている！わざわざ$k!$を掛けてから割るのではなく、最初から$F(X + T)$を$T$の多項式として展開したときの$T^k$の係数を取り出せば、標数$p$でも割り算なしにそのまま定義できる。

---

### ハッセ微分作用素の定義

この明快な発想を定式化したのが、1936年に**ヘルムート・ハッセ**（Helmut Hasse）が導入した次の作用素である（[`[Has1936]`](../references/bibliography.md#bib-has1936)）。

<a id="def-29-2"></a>
> **定義 29.2（多項式環上のハッセ微分作用素$D^{(k)}$）**
> 任意の体$\mathbb{F}$（とくに標数$p$の有限体$\mathbb{F}_q$）上の多項式環$\mathbb{F}[X]$を考える。不定元$T$を追加した多項式環$(\mathbb{F}[X])[T] = \mathbb{F}[X, T]$において、任意の多項式$F(X) = \sum_{j=0}^N c_j X^j \in \mathbb{F}[X]$に$X \mapsto X + T$を代入し、$T$のべきで整理した式を
>
> $$
> F(X + T) = \sum_{k=0}^{\infty} \bigl(D^{(k)}F\bigr)(X)\,T^k
> $$
>
> と書く。ここで$T^k$の係数として一意に定まる多項式$(D^{(k)}F)(X) \in \mathbb{F}[X]$を与える写像$D^{(k)}\colon \mathbb{F}[X] \to \mathbb{F}[X]$（$k \in \mathbb{Z}_{\ge 0}$）を、**第$k$ハッセ微分作用素**（$k$-th Hasse derivative）という（$D^{(k)}F$を$F$の第$k$ハッセ導関数とも呼ぶ）。

二項定理を$F(X + T) = \sum_{j=0}^N c_j (X + T)^j$に適用して$T^k$の係数を抜き出せば、ただちに具体的な表示式が得られる：
$$
\bigl(D^{(k)}F\bigr)(X) = \sum_{j=k}^N \binom{j}{k}\,c_j X^{j - k}
$$
（ただし$k > N$のときは空和として$0$、また体$\mathbb{F}$内での$\binom{j}{k}$は整数$\binom{j}{k} \in \mathbb{Z}$に$1_{\mathbb{F}}$を掛けたものを意味する）。とくに単項式$X^j$に対しては
$$
D^{(k)}(X^j) =
\begin{cases}
\binom{j}{k} X^{j - k} & (0 \le k \le j), \\
0 & (k > j)
\end{cases}
$$
となる。$k = 0$のときは$\binom{j}{0} = 1$ゆえ$D^{(0)}F = F$（恒等作用素）、$k = 1$のときは$\binom{j}{1} = j$ゆえ$D^{(1)}F = F'$（通常の1階微分）に一致する。また一般の$k \ge 0$に対して、通常の$k$階微分との間には常に
$$
F^{(k)}(X) = k!\,\bigl(D^{(k)}F\bigr)(X)
$$
という関係が成り立つ。標数$0$の体（$\mathbb{Q}$や$\mathbb{C}$など）では$k! \ne 0$なので$D^{(k)}F = \frac{1}{k!}F^{(k)}$にほかならないが、標数$p > 0$の体では$k \ge p$のとき右辺が$0\cdot (D^{(k)}F)(X) = 0$となってしまい、$D^{(k)}F$が持っていた係数の情報を通常微分$F^{(k)}$からは復元できなくなる。

ここで、一つ大切な落とし穴に注意しておこう。ハッセ微分$D^{(k)}$を使えば$k \ge p$でも常に非零になるとは限らない。たとえば$F(X) = X^p \in \mathbb{F}_p[X]$を考えると、
$$
(X + T)^p = X^p + T^p
$$
であるから、$D^{(0)}(X^p) = X^p$および$D^{(p)}(X^p) = 1$は非零であるが、途中の$1 \le k \le p - 1$に対してはすべて$D^{(k)}(X^p) = \binom{p}{k} X^{p - k} = 0$となる。さらに$F(X) = X^{p^2} \in \mathbb{F}_p[X]$であれば$(X + T)^{p^2} = (X^p + T^p)^p = X^{p^2} + T^{p^2}$より、$k = p$を含む中間の$1 \le k \le p^2 - 1$でも$D^{(k)}(X^{p^2}) = 0$と消え、$k = p^2$で再び$D^{(p^2)}(X^{p^2}) = 1 \ne 0$が現れる<!--mn:mn-29-4-->。つまり$D^{(k)}F$は任意の$0 \le k \le \deg F$で非零になるわけではない。大切なのは、$k$が$p$以上になっても一斉に消滅してしまうことがなく、次節の定理29.3で示すように**「最初に$D^{(k)}F(a) \ne 0$となる位置」が根の重複度を正確に捉える**という点にある。

::: margin mn-29-4 | 落とし穴：途中の階数は消え得る | 任意の$0 \le k \le \deg F$で非零になるわけではない
標数$p$では$(X + T)^p = X^p + T^p$となるため、$F(X) = X^p$に対して$D^{(1)}F, \dots, D^{(p-1)}F$はすべて$0$です。しかし$k = p$で$D^{(p)}F = 1 \ne 0$が現れるため、$k \ge p$ですべて消える通常微分とは決定的に異なります。
:::

---

### ハッセ微分作用素の基本演算規則

ハッセ微分$D^{(k)}$が従来の微分とどれほど美しい共通性と違いを持つかを、形式展開だけを使って一気に証明しよう。面倒な二項係数の組合せ恒等式に帰着させず、常に「$F(X + T)$の展開係数」という定義に立ち返るのがコツである。

<a id="thm-29-2"></a>
> **定理 29.2（ハッセ微分作用素の基本法則）**
> 任意の体$\mathbb{F}$上の多項式環$\mathbb{F}[X]$におけるハッセ微分作用素$D^{(k)}$（$k \in \mathbb{Z}_{\ge 0}$）について、次の法則が成り立つ。
>
> 1. **$\mathbb{F}$-線形性と次数の評価**
>    任意の$F, G \in \mathbb{F}[X]$と$a, b \in \mathbb{F}$に対して$D^{(k)}(aF + bG) = a\,D^{(k)}F + b\,D^{(k)}G$。また$k > \deg F$ならば$D^{(k)}F = 0$であり、$D^{(k)}F \ne 0$ならば$\deg(D^{(k)}F) \le \deg F - k$が成り立つ。
> 2. **積の法則（一般ライプニッツ則）**
>    任意の$F, G \in \mathbb{F}[X]$と$k \in \mathbb{Z}_{\ge 0}$に対して、
>
>    $$
>    D^{(k)}(FG) = \sum_{i=0}^{k} \bigl(D^{(i)}F\bigr)\bigl(D^{(k - i)}G\bigr)
>    $$
>
>    が成り立つ。一般に$r$個の多項式$F_1, \dots, F_r \in \mathbb{F}[X]$の積に対しては
>
>    $$
>    D^{(k)}(F_1 F_2 \cdots F_r) = \sum_{\substack{i_1 + i_2 + \cdots + i_r = k \\ i_1, \dots, i_r \ge 0}} \bigl(D^{(i_1)}F_1\bigr)\bigl(D^{(i_2)}F_2\bigr)\cdots\bigl(D^{(i_r)}F_r\bigr)
>    $$
>
>    が成り立つ。
> 3. **反復合成則**
>    すべての$k, \ell \in \mathbb{Z}_{\ge 0}$と$F \in \mathbb{F}[X]$に対して、
>
>    $$
>    D^{(k)}\bigl(D^{(\ell)}F\bigr) = \binom{k + \ell}{k}\,D^{(k + \ell)}F = D^{(\ell)}\bigl(D^{(k)}F\bigr)
>    $$
>
>    が成り立つ。とくに$\operatorname{char}(\mathbb{F}) = p > 0$のときは$(D^{(1)})^p = p!\,D^{(p)} = 0$である。
> 4. **合成展開・1次変換・標数$p$のフロベニウス$q$乗則**
>    - 任意の$F, G \in \mathbb{F}[X]$に対して、$\mathbb{F}[X][[T]]$内で
>
>      $$
>      F\bigl(G(X + T)\bigr) = \sum_{r=0}^{\deg F} \bigl(D^{(r)}F\bigr)\bigl(G(X)\bigr)\left(\sum_{j=1}^{\deg G} \bigl(D^{(j)}G\bigr)(X)\,T^j\right)^{\!r}
>      $$
>
>      が成り立つ。とくに1次式$G(X) = \alpha X + \beta$（$\alpha, \beta \in \mathbb{F}$）に対しては$D^{(k)}\bigl(F(\alpha X + \beta)\bigr) = \alpha^k\,(D^{(k)}F)(\alpha X + \beta)$、さらに単項因子$F(X) = (X - a)^m$（$a \in \mathbb{F},\ m \in \mathbb{Z}_{\ge 0}$）に対しては$D^{(k)}\bigl((X - a)^m\bigr) = \binom{m}{k}(X - a)^{m - k}$（$k > m$では$0$）となる。
>    - 体$\mathbb{F}$の標数が素数$p > 0$であり、$q = p^r$（$r \in \mathbb{N}$）を素数冪とする。このとき任意の$A, B \in \mathbb{F}[X]$に対して$(A + B)^q = A^q + B^q$が成り立ち、$X^q$のハッセ微分は
>
>      $$
>      D^{(0)}(X^q) = X^q, \qquad D^{(q)}(X^q) = 1, \qquad D^{(k)}(X^q) = 0 \quad (k \notin \{0, q\})
>      $$
>
>      で与えられる。さらに任意の$B \in \mathbb{F}[X]$に対して
>
>      $$
>      D^{(k)}\bigl(B(X)^q\bigr) =
>      \begin{cases}
>      \bigl(D^{(k/q)}B(X)\bigr)^q & \text{（$q \mid k$のとき）}, \\
>      0 & \text{（$q \nmid k$のとき）}
>      \end{cases}
>      $$
>
>      が成り立ち、とくに**$0 \le k < q$を満たすすべての$k$**に対して任意の$A, B \in \mathbb{F}[X]$で
>
>      $$
>      D^{(k)}\bigl(A(X)B(X)^q\bigr) = \bigl(D^{(k)}A(X)\bigr)\,B(X)^q
>      $$
>
>      が成立する。

**証明.** **(1)** 多項式環の代入写像$H(X) \mapsto H(X + T)$は$\mathbb{F}$-線形環準同型であるため、$(aF + bG)(X + T) = a F(X + T) + b G(X + T)$が成り立つ。両辺の$T^k$の係数を比較すれば$D^{(k)}(aF + bG) = a D^{(k)}F + b D^{(k)}G$を得る。次数評価は定義直後の明示公式$\sum_{j=k}^{\deg F}\binom{j}{k}c_j X^{j - k}$からただちに従う（$F = 0$のときは任意の$k$で$D^{(k)}F = 0$である）。

**(2)** 環準同型性から$(FG)(X + T) = F(X + T)\,G(X + T)$が成り立つ。右辺の積を展開すると
$$
\begin{aligned}
F(X + T)\,G(X + T)
&= \left(\sum_{i=0}^{\infty} \bigl(D^{(i)}F\bigr)(X)\,T^i\right)
\left(\sum_{j=0}^{\infty} \bigl(D^{(j)}G\bigr)(X)\,T^j\right) \\
&= \sum_{k=0}^{\infty} \left(\sum_{i=0}^{k} \bigl(D^{(i)}F\bigr)(X)\,\bigl(D^{(k - i)}G\bigr)(X)\right) T^k
\end{aligned}
$$
となり、左辺の$T^k$係数$D^{(k)}(FG)$と比較して一般ライプニッツ則を得る（通常の$k$階微分にある二項係数$\binom{k}{i}$が現れないのは、標数$0$では$\frac{1}{k!}\binom{k}{i} = \frac{1}{i!(k-i)!}$と$D^{(k)}$側にすでに階乗の逆数が組み込まれているためと説明でき、階乗の逆数をとれない正標数では上の展開式の係数比較そのものから従う）。$r$個の積についても$F_1 \cdots F_r$の代入展開を同様に掛け合わせるか、$r$に関する帰納法で直ちに得られる。

**(3)** 2つの新しい不定元$T, U$を導入し、多項式環$\mathbb{F}[X, T, U]$内で$F(X + T + U)$を2通りの方法で展開する。まず$X + (T + U)$と見て定義を適用し、さらに$(T + U)^m$を二項展開すると、
$$
F\bigl(X + (T + U)\bigr)
= \sum_{m=0}^{\infty} \bigl(D^{(m)}F\bigr)(X)\,(T + U)^m
= \sum_{m=0}^{\infty} \bigl(D^{(m)}F\bigr)(X) \sum_{k + \ell = m} \binom{k + \ell}{k} T^k U^\ell
$$
となる。一方、$(X + T) + U$と見て最初に$U$のべきに展開し、続いて各係数$(D^{(\ell)}F)(X + T)$を$T$のべきに展開すると、
$$
F\bigl((X + T) + U\bigr)
= \sum_{\ell=0}^{\infty} \bigl(D^{(\ell)}F\bigr)(X + T)\,U^\ell
= \sum_{\ell=0}^{\infty} \sum_{k=0}^{\infty} \Bigl(D^{(k)}\bigl(D^{(\ell)}F\bigr)\Bigr)(X)\,T^k U^\ell
$$
を得る<!--mn:mn-29-5-->。両辺の$T^k U^\ell$の係数を比較すれば$D^{(k)}(D^{(\ell)}F) = \binom{k + \ell}{k} D^{(k + \ell)}F$が得られ、右辺の対称性から$D^{(\ell)}(D^{(k)}F)$とも等しい。とくに$\ell = 1$を$p$回反復すれば$(D^{(1)})^p = p!\,D^{(p)}$であり、$\operatorname{char}(\mathbb{F}) = p$では$p! = 0$ゆえ$(D^{(1)})^p = 0$となる。

::: margin mn-29-5 | 証明のコツ | 両辺の$T^k U^\ell$の係数
加法定理$F(X + T + U)$を$X + (T + U)$と$(X + T) + U$の2通りに見るだけで、煩雑な和の組み替えなしに反復合成則$D^{(k)}D^{(\ell)} = \binom{k+\ell}{k}D^{(k+\ell)}$が一発で導かれます。
:::

**(4)** 前半：$\mathbb{F}[X, T]$において$G(X + T) = G(X) + H(X, T)$と書く。ここで
$$
H(X, T) := \sum_{j=1}^{\deg G} \bigl(D^{(j)}G\bigr)(X)\,T^j
$$
とおくと、$H$は定数項（$T^0$の項）を持たない。$F(Y)$に$Y = G(X) + H(X, T)$を代入し、定義29.2を$X$の代わりに$G(X)$、$T$の代わりに$H(X, T)$として適用すれば（$\mathbb{F}[X, T]$内で$H$のべきは定まり、$r > \deg F$は$0$になるため有限和となる）、
$$
F\bigl(G(X + T)\bigr) = \sum_{r=0}^{\deg F} \bigl(D^{(r)}F\bigr)\bigl(G(X)\bigr)\,H(X, T)^r
$$
を得る。1次式$G(X) = \alpha X + \beta$のときは$G(X + T) = (\alpha X + \beta) + \alpha T$ゆえ$H(X, T) = \alpha T$（すなわち$D^{(1)}G = \alpha$、$j \ge 2$で$0$）となり、$T^k$係数を取って$D^{(k)}(F(\alpha X + \beta)) = \alpha^k (D^{(k)}F)(\alpha X + \beta)$を得る。さらに$F(X) = X^m$と$\alpha = 1,\ \beta = -a$を代入すれば$D^{(k)}((X - a)^m) = \binom{m}{k}(X - a)^{m - k}$が従う。

後半：$\operatorname{char}(\mathbb{F}) = p > 0$とする（$p = 2$も含む）。まず$1 \le k \le p - 1$に対して$\binom{p}{k} = \frac{p!}{k!(p - k)!}$の分子は素数$p$で割り切れ、分母$k!(p - k)!$は$p$未満の整数の積ゆえ$p$と互いに素であるから、整数として$p \mid \binom{p}{k}$となる。したがって$(A + B)^p = \sum_{k=0}^p \binom{p}{k} A^{p - k} B^k = A^p + B^p$が任意の$A, B \in \mathbb{F}[X, T]$で成立する。$r \in \mathbb{N}$に関する帰納法により、$r \mapsto r + 1$では
$$
(A + B)^{p^{r + 1}} = \bigl((A + B)^{p^r}\bigr)^p = (A^{p^r} + B^{p^r})^p = A^{p^{r + 1}} + B^{p^{r + 1}}
$$
となるため、すべての$q = p^r$で$(A + B)^q = A^q + B^q$が成り立つ。

これを$B(X + T)$の$q$乗に適用すると（$B(X + T) = \sum_{j=0}^{\deg B} (D^{(j)}B)(X) T^j$に上の加法性を繰り返し適用して）、
$$
\bigl(B(X + T)\bigr)^q = \left(\sum_{j=0}^{\deg B} \bigl(D^{(j)}B\bigr)(X)\,T^j\right)^{\!q} = \sum_{j=0}^{\deg B} \bigl(D^{(j)}B(X)\bigr)^q\,T^{jq}
$$
が得られる。右辺には$q$の倍数のべき$T^{jq}$しか現れないため、$T^k$の係数は$q \mid k$なら$(D^{(k/q)}B(X))^q$、$q \nmid k$なら$0$である。とくに$B(X) = X$（すなわち$B(X + T) = X + T$）とおけば$(X + T)^q = X^q + T^q$より$D^{(k)}(X^q)$の式を得る。最後に任意の$A, B \in \mathbb{F}[X]$と$0 \le k < q$に対して、積の法則(2)の和$\sum_{i=0}^k (D^{(i)}A)(D^{(k - i)}(B^q))$では$0 \le k - i < q$より$k - i = 0$すなわち$i = k$の項以外はすべて消え、$D^{(0)}(B^q) = B^q$から$D^{(k)}(A B^q) = (D^{(k)}A)B^q$を得る。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）
最後の公式$D^{(k)}(A(X)B(X)^q) = (D^{(k)}A(X))B(X)^q$（$0 \le k < q$）は、次章（<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->）のステパノフ法で決定的な役割を果たす。ステパノフ法では補助多項式を$P(X) = \sum_{j} A_j(X) X^{jq}$のような形で構成するが、階数$k$が$q$未満である限り、$q$乗因子$X^{jq}$や$f(X)^q$はハッセ微分$D^{(k)}$にとって**まるで定数のように作用素の外へ素通りできる**のである。
:::

---

### 低標数での手計算例（$p = 2, 3$）と対話図解の配置

抽象的な法則を身体に馴染ませるため、小さな標数$p = 2, 3$で具体的な計算を検算しておこう。

**例 1（$p = 2$での符号と消滅）：**
$\mathbb{F}_2$上の多項式$F(X) = X^4 - 2X^2 + 1 \in \mathbb{F}_2[X]$を考える。標数$2$では$-2 \equiv 0 \pmod 2$であるから、係数環$\mathbb{F}_2$上では実は$F(X) = X^4 + 1 = (X + 1)^4$に等しい。$X \mapsto X + T$を代入すると、定理29.2 (4)（$q = 2^2 = 4$）より
$$
F(X + T) = (X + T)^4 + 1 = X^4 + T^4 + 1 = (X^4 + 1) + 1\cdot T^4
$$
である。したがって$D^{(0)}F(X) = X^4 + 1$、$D^{(1)}F = D^{(2)}F = D^{(3)}F = 0$、そして$D^{(4)}F(X) = 1$となる。点$c = 1$で評価すると、$D^{(0)}F(1) = D^{(1)}F(1) = D^{(2)}F(1) = D^{(3)}F(1) = 0$であり、$k = 4$で初めて$D^{(4)}F(1) = 1 \ne 0$が現れる。一方、通常の反復微分は$F'(X) = 4X^3 = 0$の時点で$1$階以降すべて消えており、$c = 1$での重複度$4$をまったく見抜けない。

**例 2（$p = 3$での因数分解とシフト展開）：**
$\mathbb{F}_3[X]$において$F(X) = (X - 1)^3(X - 2) = (X^3 - 1)(X + 1) = X^4 + X^3 + 2X + 2$をとる。評価点$c = 1$の周りでの様子を見るには、$X = 1 + T$を代入すればよい：
$$
F(1 + T) = T^3\bigl((1 + T) - 2\bigr) = T^3(T - 1) = 2T^3 + T^4.
$$
これより$D^{(0)}F(1) = D^{(1)}F(1) = D^{(2)}F(1) = 0$、$D^{(3)}F(1) = 2 \ne 0$、$D^{(4)}F(1) = 1$と一目で読み取れる。他方、通常微分では$F'(X) = 4X^3 + 3X^2 + 2 = X^3 + 2$より$F'(1) = 0$、$F''(X) = 3X^2 = 0$、$F^{(3)}(X) = 0$、$F^{(4)}(X) = 0$となり、$2$階以降が恒等的に消滅して重複度$3$を測れない。もし$c = 2$（単根）で評価すれば、$F(2 + T) = (1 + T)^3 T = (1 + T^3)T = T + T^4$となり、$D^{(0)}F(2) = 0,\ D^{(1)}F(2) = F'(2) = 1 \ne 0$（単根の重複度$1$）、さらに$D^{(2)}F(2) = D^{(3)}F(2) = 0,\ D^{(4)}F(2) = 1$となる。

このように、同じ$p = 3$の多項式でも評価点$c$を変えながら$F^{(j)}(c)$と$D^{(j)}F(c)$を並べて比べると、通常微分の消滅とハッセ微分の保存の対比がくっきりと見えてくる。以下の図解仕様（現在は未実装）では、その振る舞いを素数$p$とプリセット多項式を切り替えてインタラクティブに確認できる構成を定めている。

<a id="fig-29-01"></a>
::: figure fig-29-01 対話型図解 29.1：通常の反復微分とハッセ微分（未実装）
1. **操作（UI コントロール・未実装）**
   素数$p \in \{2, 3, 5, 7, 11\}$（既定$p = 3$）と、$\mathbb{F}_p[X]$上のプリセット5種から1つを選ぶ。プリセットは$(X - a)^m$（初期値$a = 1,\ m = p$、指数$m \in \{1, \dots, 2p\}$を切替可能）、$(X - a)^p(X - a - 1)$、$X^p$、$X^p - X$、$X^{2p} - 2X^p + 1$の5つである。あわせてパラメータ$a \in \{0, \dots, p - 1\}$と評価点$c \in \{0, \dots, p - 1\}$を独立に動かし、「$c = a$で検査する」ボタンで根の近傍へ移動し、微分次数$k \in \{0, \dots, \deg F\}$を切り替える。
2. **表示と確認ポイント**（未実装）
   上段左図に通常の反復微分$F^{(j)}(c)$、上段右図にハッセ微分$D^{(j)}F(c) = [T^j]F(c + T)$の剰余$0 \dots p - 1$を$j = 0 \dots \deg F$で同縮尺表示し、選択次数$k$、$j \ge p$領域、および最初の非零係数の位置を視覚的に区別する。下段では展開された多項式、両値、$k! \bmod p$、関係式$F^{(k)}(c) \equiv k!\,D^{(k)}F(c) \pmod p$、シフト展開$F(c + T)$、および根の重複度（$c$が根でなければ$0$）を読み取り、定理29.2および次節<!--ref:hasse-derivatives#thm-29-3|定理 {n}.3-->[定理 29.3](#thm-29-3)<!--/ref-->の意味を確かめよう（なお、個別例の観察は直感的理解のためのものであり、厳密な数学的証明を代替しない）。
:::

---

<a id="sec-29-3"></a>
## §29.3 ハッセ微分による重複度の完全特徴づけ

::: prereq
### 多項式の無平方判定 | <!--ref:congruence-zeta#lem-28-1|第{n}章 補題 {n}.1-->[第28章 補題 28.1](./ch28-congruence-zeta-and-weil-rh.md#lem-28-1)<!--/ref-->
多項式$f \in \mathbb{F}_q[X]$が$\gcd(f, f') = 1$によって分離的・無平方と判定されること。

### 二次指標とオイラーの規準 | <!--ref:hasse-derivatives#def-29-1|§{n}.1 定義 {n}.1-->[§29.1 定義 29.1](#def-29-1)<!--/ref-->・<!--ref:hasse-derivatives#lem-29-1|補題 {n}.1-->[補題 29.1](#lem-29-1)<!--/ref-->
奇素数冪$q$と$e = \frac{q - 1}{2}$に対する$a^e = \chi_2(a)\cdot 1_{\mathbb{F}_q}$。

### ハッセ微分作用素と基本法則 | <!--ref:hasse-derivatives#def-29-2|§{n}.2 定義 {n}.2-->[§29.2 定義 29.2](#def-29-2)<!--/ref-->・<!--ref:hasse-derivatives#thm-29-2|定理 {n}.2-->[定理 29.2](#thm-29-2)<!--/ref-->
形式展開$F(X + T) = \sum_{k=0}^{\infty} (D^{(k)}F)(X)\,T^k$、積の法則、反復合成則、および標数$p$でのフロベニウス$q$乗則。
:::

### 具体例から有理関数へ：$\frac{1}{X + T}$の形式展開

前節では多項式環$\mathbb{F}[X]$上でハッセ微分$D^{(k)}$を定義した。しかし、次章のステパノフ法や曲線の局所座標を扱うときには、多項式だけでなく**逆数や有理関数**にもハッセ微分を適用したくなる。たとえば最も単純な有理関数$R(X) = \frac{1}{X}$に$X \mapsto X + T$を代入したらどうなるだろうか。

等比級数の公式$\frac{1}{1 + u} = 1 - u + u^2 - u^3 + \cdots$を形式的な文字式として使うと、
$$
\frac{1}{X + T}
= \frac{1}{X}\cdot\frac{1}{1 + T/X}
= \frac{1}{X}\sum_{k=0}^{\infty} (-1)^k\left(\frac{T}{X}\right)^{\!k}
= \sum_{k=0}^{\infty} (-1)^k X^{-k - 1}\,T^k
$$
となる。この展開は収束や絶対値を考える必要が一切なく、実際に$(X + T)\sum_{k=0}^\infty (-1)^k X^{-k - 1} T^k$を掛け合わせれば$1$になるという意味で、純粋に代数的な等式である。

すると$T^k$の係数として$D^{(k)}(X^{-1}) = (-1)^k X^{-k - 1}$が自然に読み取れる。とくに$X = 1$を代入すると、通常の微分では$k \ge p$のとき$0$に消えてしまうのに、ハッセ微分では$(D^{(k)}(X^{-1}))(1) = (-1)^k \ne 0$がすべての階数$k \ge 0$で生き残る。

この計算を一般の有理関数へ押し広げるために、まず形式べき級数環における逆元の存在と一意性をはっきりさせておこう。

<a id="lem-29-2"></a>
> **補題 29.2（形式べき級数環$R[[T]]$の逆元）**
> $R$を単位元$1_R$を持つ可換環とし、$T$を不定元とする形式べき級数環$R[[T]]$（要素は形式和$B(T) = \sum_{k=0}^{\infty} B_k T^k$、積はコーシー積$\bigl(\sum_{i=0}^\infty A_i T^i\bigr)\bigl(\sum_{j=0}^\infty B_j T^j\bigr) := \sum_{k=0}^\infty \bigl(\sum_{i=0}^k A_i B_{k - i}\bigr) T^k$）を考える。
>
> 1. 形式べき級数$B(T) = \sum_{k=0}^{\infty} B_k T^k \in R[[T]]$が$R[[T]]$内で積の逆元$B(T)^{-1}$を持つための必要十分条件は、定数項$B_0$が$R$の単元であること（すなわち$B_0 \in R^\times$）である。
> 2. $B_0 \in R^\times$のとき、逆元$C(T) = \sum_{k=0}^{\infty} C_k T^k$は一意に定まり、各係数$C_k \in R$は漸化式
>
>    $$
>    C_0 = B_0^{-1}, \qquad C_k = -B_0^{-1}\sum_{i=1}^{k} B_i C_{k - i} \quad (k \ge 1)
>    $$
>
>    によって逐次的に計算される。

**証明.** もし$B(T)C(T) = 1_R$を満たす$C(T) = \sum_{k=0}^{\infty} C_k T^k \in R[[T]]$が存在すれば、両辺の定数項（$T^0$の係数）を比較して$B_0 C_0 = 1_R$、よって$B_0 \in R^\times$が必要である。

逆に$B_0 \in R^\times$と仮定すると、等式$B(T)C(T) = 1_R$はすべての$k \ge 0$について$T^k$の係数が一致することと同値である。すなわち$k = 0$では$B_0 C_0 = 1_R$、$k \ge 1$では$\sum_{i=0}^k B_i C_{k - i} = 0$と同値である。$B_0$は$R$で可逆であるため、$k = 0$から$C_0 = B_0^{-1}$が一意に定まり、$k \ge 1$の式を$B_0 C_k + \sum_{i=1}^k B_i C_{k - i} = 0$と変形して$B_0^{-1}$を掛ければ、$C_0, \dots, C_{k - 1}$から$C_k$が上記の漸化式によりただ一通りに定まる。こうして定めた$C(T)$が実際に$B(T)C(T) = 1_R$を満たすため、逆元の存在と一意性が示された。$\blacksquare$

---

### 有理関数体上のハッセ微分と局所正則環$\mathcal{O}_a$

補題29.2を用いれば、任意の多項式$Q(X) \in \mathbb{F}[X] \setminus \{0\}$に対し、形式べき級数
$$
Q(X + T) = Q(X) + \sum_{k=1}^{\deg Q} \bigl(D^{(k)}Q\bigr)(X)\,T^k \in \mathbb{F}(X)[[T]]
$$
の定数項は$Q(X) \in \mathbb{F}(X)^\times$（有理関数体$\mathbb{F}(X)$の非零元ゆえ可逆）であるから、$\mathbb{F}(X)[[T]]$内で逆元$Q(X + T)^{-1}$がただ一つ存在する。そこで有理関数体$\mathbb{F}(X)$上のハッセ微分作用素を次のように定義できる。

<a id="def-29-3"></a>
> **定義 29.3（有理関数体$\mathbb{F}(X)$上のハッセ微分と点$a$での正則性・重複度）**
> 任意の体$\mathbb{F}$上の有理関数体$\mathbb{F}(X)$を考える。
>
> 1. **有理関数のハッセ微分**
>    任意の有理関数$R(X) = \frac{P(X)}{Q(X)} \in \mathbb{F}(X)$（$P, Q \in \mathbb{F}[X],\ Q \ne 0$）に対して、$\mathbb{F}(X)[[T]]$内の積
>
>    $$
>    R(X + T) := P(X + T)\,Q(X + T)^{-1} = \sum_{k=0}^{\infty} \bigl(D^{(k)}R\bigr)(X)\,T^k
>    $$
>
>    によって定まる$T^k$の係数$(D^{(k)}R)(X) \in \mathbb{F}(X)$を、$R$の第$k$ハッセ導関数という。これは分数表示$R = P/Q$の選び方に依らず一意に定まる。
> 2. **点$a$で正則な有理関数の部分環$\mathcal{O}_a$**
>    点$a \in \mathbb{F}$に対して、$a$を極に持たない（すなわち$a$で分母が消えない表現を持つ）有理関数全体の集合を
>
>    $$
>    \mathcal{O}_a := \left\{\frac{P(X)}{Q(X)} \in \mathbb{F}(X) : P, Q \in \mathbb{F}[X],\ Q(a) \ne 0\right\}
>    $$
>
>    とおく。$R = P/Q \in \mathcal{O}_a$の評価値$R(a) := \frac{P(a)}{Q(a)} \in \mathbb{F}$も表示の選び方に依らず定まり、$\mathcal{O}_a$は$\mathbb{F}[X] \subset \mathcal{O}_a \subset \mathbb{F}(X)$を満たす部分環である。
> 3. **零点の重複度**
>    多項式$F \in \mathbb{F}[X]$および非負整数$m \in \mathbb{Z}_{\ge 0}$に対し、$(X - a)^m \mid F(X)$が$\mathbb{F}[X]$内で成り立つとき、$F$は点$X = a$で**重複度$m$以上**（multiplicity at least $m$）の零点を持つという。同様に$R \in \mathcal{O}_a$に対し、ある$S \in \mathcal{O}_a$が存在して$R(X) = (X - a)^m S(X)$と書けるとき、$R$は$X = a$で重複度$m$以上の零点を持つという。$F \ne 0$または$R \ne 0$のとき、この条件を満たす最大の$m \in \mathbb{Z}_{\ge 0}$を点$a$における**零点重複度**（または位数）と呼び、$\operatorname{ord}_a(F)$（あるいは$\operatorname{ord}_a(R)$）と書く。

定義の整合性を一行ずつ確かめておこう。まず$R = P/Q = P_1/Q_1$（$P, Q, P_1, Q_1 \in \mathbb{F}[X],\ Q, Q_1 \ne 0$）であれば、$\mathbb{F}[X]$で$P Q_1 = P_1 Q$が成り立つ。代入写像$H(X) \mapsto H(X + T)$は環準同型だから$\mathbb{F}(X)[[T]]$内で$P(X + T)Q_1(X + T) = P_1(X + T)Q(X + T)$が成り立ち、可逆元$Q(X + T)^{-1}Q_1(X + T)^{-1}$を掛ければ$P(X + T)Q(X + T)^{-1} = P_1(X + T)Q_1(X + T)^{-1}$が得られる。よって$D^{(k)}R$は代表元$(P, Q)$の選び方に依存しない。

同様に$R \in \mathcal{O}_a$について、$R = P/Q = P_1/Q_1$かつ$Q(a) \ne 0,\ Q_1(a) \ne 0$ならば、$P(a)Q_1(a) = P_1(a)Q(a)$より$\frac{P(a)}{Q(a)} = \frac{P_1(a)}{Q_1(a)}$となって$R(a)$は一意に定まる。$\mathcal{O}_a$が和と積で閉じて環をなすことも、$Q_1(a) \ne 0$かつ$Q_2(a) \ne 0$ならば$(Q_1 Q_2)(a) = Q_1(a)Q_2(a) \ne 0$となることからただちに従う<!--mn:mn-29-6-->。

::: margin mn-29-6 | 記号の補足 | 和と積で閉じて環をなすこと
代数学では$\mathcal{O}_a$を多項式環$\mathbb{F}[X]$の極大イデアル$(X - a)$における局所化環と呼びます。ここでは専門用語を前提とせず、単に「点$a$に分母の根を持たない有理関数全体」と覚えておけば十分です。なお$R = 0$に対してはすべての$m \ge 0$で$(X - a)^m \mid 0$が成り立つため、$\operatorname{ord}_a(0)$は有限値として定義しません。
:::

<a id="prop-29-1"></a>
> **命題 29.1（有理関数上のハッセ微分の演算規則と点評価の整合性）**
> 任意の体$\mathbb{F}$上の有理関数体$\mathbb{F}(X)$において、次が成り立つ。
>
> 1. **基本法則の拡張**
>    任意の$R, S \in \mathbb{F}(X)$と$a, b \in \mathbb{F}$および$k, \ell \in \mathbb{Z}_{\ge 0}$に対して、線形性$D^{(k)}(aR + bS) = a D^{(k)}R + b D^{(k)}S$、一般ライプニッツ則$D^{(k)}(RS) = \sum_{i=0}^k (D^{(i)}R)(D^{(k - i)}S)$、および反復合成則$D^{(k)}(D^{(\ell)}R) = \binom{k + \ell}{k} D^{(k + \ell)}R$が成り立つ。
> 2. **逆数漸化式と負べき単項式の公式**
>    $Q \in \mathbb{F}(X)^\times$に対して$D^{(0)}(Q^{-1}) = Q^{-1}$であり、すべての$k \ge 1$で
>
>    $$
>    D^{(k)}\bigl(Q^{-1}\bigr) = -Q^{-1}\sum_{i=1}^{k} \bigl(D^{(i)}Q\bigr)\,D^{(k - i)}\bigl(Q^{-1}\bigr)
>    $$
>
>    が成り立つ。とくに任意の$c \in \mathbb{F}$、$n \in \mathbb{N}$、$k \in \mathbb{Z}_{\ge 0}$に対して、
>
>    $$
>    D^{(k)}\bigl((X - c)^{-n}\bigr) = (-1)^k \binom{n + k - 1}{k}(X - c)^{-n - k}
>    $$
>
>    が成立する。
> 3. **局所正則環$\mathcal{O}_a$の保存と評価の可換性**
>    $R = P/Q \in \mathcal{O}_a$（$P, Q \in \mathbb{F}[X],\ Q(a) \ne 0$）ならば、すべての$k \in \mathbb{Z}_{\ge 0}$に対して$Q(X)^{k + 1}\,(D^{(k)}R)(X) \in \mathbb{F}[X]$が成り立つ。とくに$D^{(k)}R \in \mathcal{O}_a$であり、評価値$(D^{(k)}R)(a) \in \mathbb{F}$は$\mathbb{F}[[T]]$内の展開$P(a + T)\,Q(a + T)^{-1}$の$T^k$の係数に一致する。

**証明.** **(1)** 定義29.3 (1)より$R \mapsto R(X + T) := P(X + T)Q(X + T)^{-1}$は$\mathbb{F}(X) \to \mathbb{F}(X)[[T]]$の$\mathbb{F}$-代数準同型である（$R_1 + R_2 = \frac{P_1 Q_2 + P_2 Q_1}{Q_1 Q_2}$の像は$(P_1(X + T)Q_2(X + T) + P_2(X + T)Q_1(X + T))Q_1(X + T)^{-1}Q_2(X + T)^{-1} = R_1(X + T) + R_2(X + T)$となり、積も同様）。したがって線形性と積の法則は$T^k$の係数比較から直ちに成り立つ。

反復合成則を示すには、$\mathbb{F}(X)[[T, U]]$内で代入$Q(X + T + U)$が定数項$Q(X) \in \mathbb{F}(X)^\times$を持つため、2変数形式べき級数環でも同様に逆元$Q(X + T + U)^{-1}$が一意に存在することに注意する。すると2通りに見ることで$R(X + (T + U)) = R((X + T) + U)$が成立し、定理29.2 (3)とまったく同じ$T^k U^\ell$の係数比較により$D^{(k)}(D^{(\ell)}R) = \binom{k + \ell}{k}D^{(k + \ell)}R$を得る。

**(2)** 補題29.2 (2)を環$\mathbb{F}(X)$とべき級数$B(T) = Q(X + T) = \sum_{i=0}^\infty (D^{(i)}Q)(X) T^i$に適用すると、逆元$Q(X + T)^{-1} = \sum_{k=0}^\infty (D^{(k)}(Q^{-1}))(X) T^k$の各係数が漸化式そのものを与える。

負べき$(X - c)^{-n}$の公式は、まず$n = 1$の場合から確かめよう。$\mathbb{F}(X)[[T]]$内で
$$
\bigl((X - c) + T\bigr)\sum_{k=0}^{\infty} (-1)^k (X - c)^{-k - 1}\,T^k
= \sum_{k=0}^{\infty} (-1)^k (X - c)^{-k}\,T^k + \sum_{k=0}^{\infty} (-1)^k (X - c)^{-k - 1}\,T^{k + 1}
= 1
$$
（$k \ge 1$の項が$(-1)^k + (-1)^{k - 1} = 0$と相殺する）であるから、逆元の一意性により$((X - c) + T)^{-1} = \sum_{k=0}^\infty (-1)^k (X - c)^{-k - 1} T^k$である。一般の$n \in \mathbb{N}$に対しては、この式を$n$乗するか、あるいは次の組合せ恒等式を用いる。まず整数係数の形式べき級数環$\mathbb{Z}[[u]]$において$(1 + u)^{-1} = \sum_{m=0}^\infty (-1)^m u^m$を$n$乗すると、$(1 + u)^{-n}$の$u^k$の係数は$n$個の非負整数$m_1 + \cdots + m_n = k$の選び方の個数$\binom{n + k - 1}{k}$（$k$個の玉を$n$個の区画に分けるため$n - 1$本の仕切りを入れて並べる重複組合せ）に符号$(-1)^k$を付けたものである。これを体$\mathbb{F}$の素体へ写し、$u = \frac{T}{X - c} \in \mathbb{F}(X)[[T]]$を代入すれば、
$$
\bigl((X - c) + T\bigr)^{-n}
= (X - c)^{-n}\left(1 + \frac{T}{X - c}\right)^{\!-n}
= \sum_{k=0}^{\infty} (-1)^k \binom{n + k - 1}{k}(X - c)^{-n - k}\,T^k
$$
を得る。$T^k$の係数を比較すれば求める式となる。

**(3)** まず$k$に関する強い帰納法で、すべての$k \ge 0$について$Q(X)^{k + 1} D^{(k)}(Q^{-1}) \in \mathbb{F}[X]$を示す。$k = 0$では$Q\cdot Q^{-1} = 1 \in \mathbb{F}[X]$。ある$k \ge 1$で$0 \le j < k$に対して成り立つと仮定すると、(2)の漸化式に$Q^{k + 1}$を掛けて
$$
Q^{k + 1} D^{(k)}\bigl(Q^{-1}\bigr)
= -\sum_{i=1}^{k} \bigl(D^{(i)}Q\bigr)\,Q^{i - 1}\Bigl(Q^{k - i + 1}\,D^{(k - i)}\bigl(Q^{-1}\bigr)\Bigr)
$$
を得る。右辺の各因子は$i \ge 1$ゆえ$Q^{i - 1} \in \mathbb{F}[X]$、また帰納法の仮定より$Q^{k - i + 1} D^{(k - i)}(Q^{-1}) \in \mathbb{F}[X]$であるから、全体も$\mathbb{F}[X]$に属する。したがって$R = P\cdot Q^{-1}$にライプニッツ則(1)を適用し$Q^{k + 1}$を掛けると、
$$
Q^{k + 1} D^{(k)}R
= \sum_{i=0}^{k} \bigl(D^{(i)}P\bigr)\,Q^{i}\Bigl(Q^{k - i + 1}\,D^{(k - i)}\bigl(Q^{-1}\bigr)\Bigr) \in \mathbb{F}[X]
$$
となる。ここで$Q(a) \ne 0$ならば$Q(a)^{k + 1} \ne 0$であるから、$D^{(k)}R \in \mathcal{O}_a$である。

最後に、評価準同型$\mathrm{ev}_a\colon \mathcal{O}_a \to \mathbb{F},\ S \mapsto S(a)$を係数ごとに拡張した環準同型$\mathcal{O}_a[[T]] \to \mathbb{F}[[T]]$を考える。いま示したように$R(X + T) = \sum_{k=0}^\infty (D^{(k)}R)(X) T^k$は$\mathcal{O}_a[[T]]$に属し、等式$Q(X + T)\,R(X + T) = P(X + T)$が$\mathcal{O}_a[[T]]$内で成り立っている。これに項別評価$\mathrm{ev}_a$を適用すれば、$\mathbb{F}[[T]]$内で
$$
Q(a + T)\,\sum_{k=0}^{\infty} \bigl(D^{(k)}R\bigr)(a)\,T^k = P(a + T)
$$
を得る。$Q(a) \ne 0$ゆえ$Q(a + T) \in \mathbb{F}[[T]]^\times$であり、両辺に$Q(a + T)^{-1}$を掛ければ$(D^{(k)}R)(a)$が$P(a + T)Q(a + T)^{-1}$の$T^k$係数に一致することが従う。$\blacksquare$

---

### 重複度の完全特徴づけと根の個数不等式

準備はすべて整った。いよいよ本節の主定理である「標数$p$でも壊れない重複度の判定定理」を証明しよう。

<a id="thm-29-3"></a>
> **定理 29.3（ハッセ微分による重複度の完全特徴づけと根の個数不等式）**
> 任意の体$\mathbb{F}$、点$a \in \mathbb{F}$、および非負整数$m \in \mathbb{Z}_{\ge 0}$に対して、次が成り立つ。
>
> 1. **多項式の有限テイラー展開と重複度同値**
>    すべての多項式$F \in \mathbb{F}[X]$に対して恒等式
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
>    が成り立つ（$m = 0$のときは両辺とも常に成立）。とくに$F \ne 0$のとき、$\operatorname{ord}_a(F) = m_0$であることと、「すべての$0 \le k < m_0$で$(D^{(k)}F)(a) = 0$かつ$(D^{(m_0)}F)(a) \ne 0$」であることは同値である。
> 2. **点$a$で正則な有理関数の重複度同値**
>    $R \in \mathcal{O}_a$に対しても、$R$が点$X = a$で重複度$m$以上の零点を持つこと（定義29.3 (3)）と、すべての$0 \le k < m$に対して$(D^{(k)}R)(a) = 0$が成り立つことは同値である。とくに$R \ne 0$のとき、$\operatorname{ord}_a(R)$は$(D^{(k)}R)(a) \ne 0$となる最小の$k \in \mathbb{Z}_{\ge 0}$に一致する。
> 3. **重複度込みの根の個数と次数の基本不等式**
>    多項式$F \in \mathbb{F}[X]$が**恒等的に零でない**（$F \ne 0$）とし、相異なる点$a_1, \dots, a_s \in \mathbb{F}$と非負整数$m_1, \dots, m_s \in \mathbb{Z}_{\ge 0}$に対して各$i \in \{1, \dots, s\}$で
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

**証明.** **(1)** 多項式環$\mathbb{F}[X, T]$における定義式$F(X + T) = \sum_{k=0}^{\deg F} (D^{(k)}F)(X)\,T^k$に対し、準同型代入$X \mapsto a,\ T \mapsto X - a$（すなわち$X + T \mapsto X$）を施せば、直ちに有限テイラー展開
$$
F(X) = \sum_{k=0}^{\deg F} \bigl(D^{(k)}F\bigr)(a)\,(X - a)^k
$$
が得られる<!--mn:mn-29-7-->。ここで$m = 0$のときは条件$\forall\, 0 \le k < 0$は空真であり$(X - a)^0 = 1 \mid F$も自明なので成り立つ。$m \ge 1$のとき、もしすべての$0 \le k < m$で$(D^{(k)}F)(a) = 0$であれば、展開は$k \ge m$の項のみから成るため$(X - a)^m$を括り出せて$(X - a)^m \mid F(X)$となる。

::: margin mn-29-7 | 一瞬の代入 | 展開は$k \ge m$の項のみから成る
定義29.2の等式$F(X + T) = \sum (D^{(k)}F)(X) T^k$に$X = a,\ T = X - a$を代入するだけで、標数$0$・標数$p$の別なく任意の体上で厳密な有限テイラー展開が手に入ります。これがハッセ微分をシフト展開の係数として定義した最大の恩恵です。
:::

逆に$(X - a)^m \mid F(X)$ならばある$G \in \mathbb{F}[X]$で$F(X) = (X - a)^m G(X)$と書ける。ここで$(X - a)$を新たな不定元$Y := X - a$と見て一意表現を比べてもよいし、直接$X \mapsto a + T$と置いて$\mathbb{F}[T]$内で
$$
\sum_{k=0}^{\deg F} \bigl(D^{(k)}F\bigr)(a)\,T^k = F(a + T) = T^m\,G(a + T)
$$
の$T^k$係数を比較すれば、$0 \le k < m$の係数はすべて$0$でなければならない。後段の$\operatorname{ord}_a(F) = m_0$との同値性は、$m_0$が$(X - a)^m \mid F$を満たす最大の整数（すなわち$(X - a)^{m_0} \mid F$かつ$(X - a)^{m_0 + 1} \nmid F$）であることから直ちに従う。

**(2)** $R = P/Q \in \mathcal{O}_a$（$P, Q \in \mathbb{F}[X],\ Q(a) \ne 0$）とする。もし$R$が$X = a$で重複度$m$以上の零点を持つなら、定義29.3 (3)より$R(X) = (X - a)^m S(X)$を満たす$S \in \mathcal{O}_a$が存在する。$S \in \mathcal{O}_a$ゆえ命題29.1 (3)よりすべての$j \ge 0$で$D^{(j)}S \in \mathcal{O}_a$であり、一般ライプニッツ則（命題29.1 (1)）を$R = (X - a)^m S$に適用して$X = a$で評価すると、$0 \le k < m$に対しては定理29.2 (4)より$D^{(i)}((X - a)^m)(a) = \binom{m}{i}(a - a)^{m - i} = 0$（$0 \le i \le k < m$）となるため、すべての$0 \le k < m$で$(D^{(k)}R)(a) = 0$を得る。

逆にすべての$0 \le k < m$で$(D^{(k)}R)(a) = 0$であると仮定する。命題29.1 (3)より、$Q(a) \ne 0$かつ$P(a + T) = Q(a + T)\sum_{k=0}^{\infty} (D^{(k)}R)(a)\,T^k$が$\mathbb{F}[[T]]$内で成り立つ。右辺のべき級数は$0 \le k < m$の係数がすべて$0$なので、多項式$P(a + T) \in \mathbb{F}[T]$も$T^m$で割り切れ、すべての$0 \le k < m$で$(D^{(k)}P)(a) = 0$となる。よって(1)から$\mathbb{F}[X]$内で$(X - a)^m \mid P(X)$、すなわち$P(X) = (X - a)^m P_1(X)$（$P_1 \in \mathbb{F}[X]$）と書ける。そこで$S(X) := P_1(X)/Q(X) \in \mathcal{O}_a$とおけば$R(X) = (X - a)^m S(X)$となり、$R$は$X = a$で重複度$m$以上の零点を持つ。

また$R \ne 0$のとき、$P \ne 0$ゆえ$P(X) = (X - a)^{m_0} P_1(X)$（$P_1(a) \ne 0$）と一意に書け、$S(a) = P_1(a)/Q(a) \ne 0$ゆえ$m_0 = \operatorname{ord}_a(R)$が有限値として存在し、$0 \le k < m_0$で$(D^{(k)}R)(a) = 0$かつ$(D^{(m_0)}R)(a) \ne 0$となる（もし$(D^{(m_0)}R)(a) = 0$なら$m_0 + 1$の重複度を持ってしまい矛盾）。

**(3)** 各$i \in \{1, \dots, s\}$に対して(1)より$(X - a_i)^{m_i} \mid F(X)$である。点$a_1, \dots, a_s$は相異なるため、1次多項式$X - a_i$は互いに素な既約多項式であり、したがってべき$(X - a_1)^{m_1}, \dots, (X - a_s)^{m_s}$もどの2つも互いに素である。一意分解整域$\mathbb{F}[X]$における整除性より、これらの積$\prod_{i=1}^s (X - a_i)^{m_i}$も$F(X)$を割り切る。ここで$F \ne 0$であるから、ある非零多項式$H \in \mathbb{F}[X] \setminus \{0\}$が存在して$F(X) = H(X)\prod_{i=1}^s (X - a_i)^{m_i}$と書け、両辺の次数を比較すれば
$$
\deg F = \deg H + \sum_{i=1}^{s} m_i \ge \sum_{i=1}^{s} m_i
$$
が従う。$\blacksquare$

定理29.3 (3)を使う際の最大の落とし穴は、**「$F(X) \ne 0$（恒等的に零でない）」という仮定を外すと不等式がまったく成り立たない**ことである。もし$F(X)$が零多項式であれば、任意の点の集合上でどれほど高い重複度$m_i$を与えても$(D^{(k)}F)(a_i) = 0$が自動的に成立してしまい、次数の上界から点数を抑える論法は完全に破綻する。それゆえ次章（<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->）のステパノフ法では、補助多項式が「高い重複度を持つこと」と同じくらい重い独立の一節を割いて「その補助多項式が恒等的に零でないこと」を証明するのである。

---

### 次章のための核心補題：$f(X)^e$のハッセ微分と多項式次数上界

最後に、次章（<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->）でステパノフ法の補助多項式$P(X)$を構成し、点集合$\mathcal{R}_+(f)$上で高次のハッセ微分を消すために決定的に用いる補題を証明しておこう。

次章では、$P(X)$の中に$f(X)^e$（ただし$e = \frac{q - 1}{2}$）の項を含める。そこに$D^{(k)}$を作用させると$D^{(k)}(f^e)$が現れるが、このままでは$f^e$で括れず次数も高いように見える。ところが、$f(X)^k$を掛けて$f(X)^e$で割った比
$$
U_k(X) := \frac{f(X)^k\,D^{(k)}\bigl(f(X)^e\bigr)}{f(X)^e}
$$
を考えると、なんと分母の$f(X)^e$がきれいに約分されて**$U_k(X)$はいつでも多項式になり、しかもその次数は高々$k(\deg f - 1)$に抑えられる**のである！

この驚くべき事実を厳密に証明しよう。なお、証明の仕方を間違えて「$D^{(1)}D^{(k-1)} = k D^{(k)}$を用いて$k$に関する帰納法で示そう」とすると、標数$p$では$p \mid k$となるたびに$k$で割れなくなって証明が立ち往生する<!--mn:mn-29-8-->。ここでも定義29.2の形式変数$T$による展開へ直接立ち返れば、$k > e$や$p \mid k$の場合を含めてただ一撃で証明が完了する。

::: margin mn-29-8 | 証明方法の落とし穴 | 標数$p$では$p \mid k$となるたびに$k$で割れなくなって証明が立ち往生する
もし標数$0$のときのように$D^{(1)}U_{k-1}$を連鎖律で計算し、$D^{(1)}D^{(k-1)} = k D^{(k)}$で$U_k$へ移ろうとすると、$k$が標数$p$の倍数になった瞬間に$k$で割ることができなくなります。定義$F(X + T)$から一括して$T^k$の係数を取り出す方法は、こうした標数$p$特有の障害を完全に回避します。
:::

<a id="lem-29-3"></a>
> **補題 29.3（べき乗$f(X)^e$のハッセ微分と多項式次数上界）**
> 奇素数冪$q$、$e := \frac{q - 1}{2} \in \mathbb{N}$、および次数$d := \deg f \ge 1$の多項式$f(X) \in \mathbb{F}_q[X]$を与える（以下の主張と証明は、実は任意の体$\mathbb{F}$と任意の正整数$e \in \mathbb{N}$に対してそのまま成り立つ）。任意の非負整数$k \in \mathbb{Z}_{\ge 0}$に対して、有理関数体$\mathbb{F}_q(X)$の元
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
>    U_k(X) = \sum_{r=0}^{\min(e, k)} \binom{e}{r}\,f(X)^{k - r} \sum_{\substack{j_1 + \cdots + j_r = k \\ 1 \le j_1, \dots, j_r \le d}} \bigl(D^{(j_1)}f\bigr)(X)\cdots\bigl(D^{(j_r)}f\bigr)(X)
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
f(X + T) = f(X) + \Delta(X, T), \qquad \Delta(X, T) := \sum_{j=1}^{d} \bigl(D^{(j)}f\bigr)(X)\,T^j
$$
とおく。このとき$D^{(k)}(f^e)$は$f(X + T)^e = \bigl(f(X) + \Delta(X, T)\bigr)^e$における$T^k$の係数にほかならない。

二項定理を$\mathbb{F}_q[X, T]$内で適用すると（定理29.2 (4)の合成展開そのものでもある）、
$$
\bigl(f(X) + \Delta(X, T)\bigr)^e = \sum_{r=0}^{e} \binom{e}{r}\,f(X)^{e - r}\,\Delta(X, T)^r
$$
を得る。ここで$\Delta(X, T)$のすべての項は$T$の$1$乗以上を含むため、$\Delta(X, T)^r$のすべての項は$T^r$で割り切れる（$r = 0$は$T^0 = 1$、$k \ge 1$ゆえ$T^k$の係数には寄与しない）。さらに$r > k$の項は$T^{k + 1}$以上のべきしか含まないため、$T^k$の係数に寄与する和の範囲は$1 \le r \le \min(e, k)$に限られる！

$\Delta(X, T)^r$における$T^k$の係数は、$1 \le j_1, \dots, j_r \le d$かつ$j_1 + \cdots + j_r = k$を満たす組にわたる$(D^{(j_1)}f)(X)\cdots (D^{(j_r)}f)(X)$の和であるから、
$$
D^{(k)}\bigl(f(X)^e\bigr) = \sum_{r=1}^{\min(e, k)} \binom{e}{r}\,f(X)^{e - r} \sum_{\substack{j_1 + \cdots + j_r = k \\ 1 \le j_1, \dots, j_r \le d}} \bigl(D^{(j_1)}f\bigr)(X)\cdots\bigl(D^{(j_r)}f\bigr)(X)
$$
が成り立つ。この両辺に$f(X)^k$を掛けて$f(X)^e$で割ろう。各$r \le \min(e, k)$に対して、$f(X)$の指数は
$$
(e - r) + k - e = k - r \ge 0
$$
となる！（注目すべき点として、たとえ$k > e$で$k$が$e$より大きくても、和の上限が$\min(e, k) \le k$であるおかげで$k - r \ge 0$は**常に非負**となり、分母に$f(X)$が残ることは一切ない）。よって$U_k(X)$の明示式が得られ、すべての項が多項式の積と整数倍の和なので$U_k(X) \in \mathbb{F}_q[X]$が証明された。

**(2)** 明示式において$U_k(X) \ne 0$であると仮定し、和の各非零項（指数$r$と組$(j_1, \dots, j_r)$に対応するもの）の次数を評価する。定理29.2 (1)より、各$i = 1, \dots, r$に対して$D^{(j_i)}f \ne 0$ならば$\deg(D^{(j_i)}f) \le d - j_i$が成り立つ。したがってその項の次数は
$$
\begin{aligned}
\deg\!\Bigl(f(X)^{k - r}\bigl(D^{(j_1)}f\bigr)(X)\cdots\bigl(D^{(j_r)}f\bigr)(X)\Bigr)
&\le (k - r)d + \sum_{i=1}^{r} (d - j_i) \\
&= kd - rd + rd - \sum_{i=1}^{r} j_i \\
&= kd - k = k(d - 1)
\end{aligned}
$$
以下である（和の添字条件$j_1 + \cdots + j_r = k$を用いた）。多項式の和の次数は各項の次数の最大値以下であるから、$U_k(X) \ne 0$ならば$\deg U_k \le k(d - 1)$が従う。

一方、$e$が小さい場合や標数$p$の二項係数$\binom{e}{r} \bmod p$が消滅する場合には$D^{(k)}(f^e) = 0$したがって$U_k(X) = 0$となることもあり得る。実際、$q = 3$（したがって$e = 1$）と$f(X) = X^2 + 1 \in \mathbb{F}_3[X]$（$d = 2$）で具体的に計算してみよう。$f(X + T) = (X^2 + 1) + 2X\,T + T^2$より、$D^{(1)}f = 2X,\ D^{(2)}f = 1,\ D^{(3)}f = 0$である。補題の式（$e = 1$ゆえ$r = 1$のみ残る）を当てはめると、
- $k = 1$：$U_1(X) = \binom{1}{1} f^0 D^{(1)}f = 2X$（次数$1 \le 1\cdot(2 - 1)$）、
- $k = 2$：$U_2(X) = \binom{1}{1} f^1 D^{(2)}f = X^2 + 1$（次数$2 \le 2\cdot(2 - 1)$）、
- $k = 3$：$j_1 = 3 > d = 2$より$D^{(3)}f = 0$となり、$U_3(X) = 0$（実際$e = 1,\ d = 2$ゆえ$k > ed = 2$で$D^{(k)}(f^e) = 0$）

となる。この例が示す通り、補題の結論は$U_k = 0$の場合を排除しない形で用いるのが正確である。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）
補題29.3は、次章（<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->）のステパノフ法で文字通り「歯車」として噛み合う。補助多項式を$P(X) = A(X) + B(X)f(X)^e$（実際には$X^{jq}$のべきも混ぜた形）と置き、$0 \le k < m$でハッセ微分$D^{(k)}P$を計算して$f(X)^k$を掛けると、補題29.3により
$$
f(X)^k\,D^{(k)}\bigl(B(X)f(X)^e\bigr)
= \sum_{i=0}^{k} f(X)^i \bigl(D^{(i)}B\bigr)(X)\cdot f(X)^e\,U_{k - i}(X)
$$
となり、$f(x)^e = 1_{\mathbb{F}_q}$（点$x \in \mathcal{R}_+(f)$）では$f(x)^e$が$1$に置き換わるため、各点$x \in \mathcal{R}_+(f)$における$m$重根条件が「ある低い次数の多項式が点$x$で消える」条件へと綺麗に線形化されるのである。

さらに第V部（<!--ch:cm-theta-behrend-->[第39章](../outline.md#ch-cm-theta-behrend)<!--/ch-->）のアルポゲの証明では、有限体上のハッセ微分による重複度判定の役割を、整数環上の「CM点におけるテータ関数の原点高階微分と不活性素数冪による可除性」が引き継ぐことになる。
:::

---

<a id="sec-29-4"></a>
## §29.4 演習問題

二次指標$\chi_2$による1次・2次曲線の有理点計算、リュカの合同式を通じた$D^{(k)}$の非零判定、分離的因子$f^m$の高い重複度の維持、そして有理関数の極と補題29.3の具体計算を自分の手で確かめよう。ヒントと完全な解答は<!--ex:hasse-derivatives|演習問題ページ-->[演習問題ページ](../exercises/ex29.md)<!--/ex-->の各問下の折りたたみ欄を参照せよ。

1. **問題 29.1（計算・証明｜★★☆）**
   奇素数冪$q$上の1次式$f(x) = a_1 x + a_0$（$a_1 \ne 0$）および無平方な2次式$f(x) = a_2 x^2 + a_1 x + a_0$（$a_2 \ne 0$、判別式$a_1^2 - 4a_2 a_0 \ne 0$）に対し、指標和$\sum_{x \in \mathbb{F}_q}\chi_2(f(x))$の値を厳密に計算し、<!--ref:hasse-derivatives#thm-29-1|定理 {n}.1-->[定理 29.1](#thm-29-1)<!--/ref-->で無限遠点$N_1^\infty$を加えると種数$0$の射影有理点個数$N_1 = q + 1$が復元されることを検算せよ（<!--ex:hasse-derivatives#exr-29-1|問題 {n}.1-->[問題 29.1](../exercises/ex29.md#exr-29-1)<!--/ex-->）。
2. **問題 29.2（計算・証明｜★★☆）**
   標数$p$の体$\mathbb{F}$上で$(1 + T)^j$を$j$の$p$進展開に沿って展開することでリュカの合同式$\binom{j}{k} \equiv \prod_{i=0}^s \binom{j_i}{k_i} \pmod p$を証明し、$D^{(k)}(X^j) \ne 0$となる条件、ならびに$D^{(1)}F = 0$となる多項式や全階数$k \ge 1$で$D^{(k)}F = 0$となる多項式の特徴づけを導け（<!--ex:hasse-derivatives#exr-29-2|問題 {n}.2-->[問題 29.2](../exercises/ex29.md#exr-29-2)<!--/ex-->）。
3. **問題 29.3（証明｜★★☆）**
   $\gcd(f, D^{(1)}f) = 1$かつ$\gcd(f, H) = 1$なる多項式$f, H \in \mathbb{F}_q[X]$（$\deg f \ge 1$）と任意の正整数$m \in \mathbb{N}$（$m \ge p$を含む）に対し、$F = f^m H$は$0 \le k < m$で$f^{m - k} \mid D^{(k)}F$を満たし、かつ$\gcd(f, D^{(m)}F) = 1$となることを証明せよ（<!--ex:hasse-derivatives#exr-29-3|問題 {n}.3-->[問題 29.3](../exercises/ex29.md#exr-29-3)<!--/ex-->）。
4. **問題 29.4（計算・応用｜★★★）**
   有理関数$R(X) = (X - a)^{-n} S(X)$（$S \in \mathcal{O}_a,\ S(a) \ne 0$）に対する$D^{(k)}R$の極の位数の変化を調べるとともに、<!--ref:hasse-derivatives#lem-29-3|補題 {n}.3-->[補題 29.3](#lem-29-3)<!--/ref-->の$U_1, U_2$を一般式で表し、$\mathbb{F}_5$上の$f(X) = X^3 - X$に対して$U_1, U_2, U_3$を実際に計算して次数上界と指標和の関係を検算せよ（<!--ex:hasse-derivatives#exr-29-4|問題 {n}.4-->[問題 29.4](../exercises/ex29.md#exr-29-4)<!--/ex-->）。

---

<a id="col-29-01"></a>
::: info 章末余白コラム：ハッセとタイヒミュラーの「標数$p$の解析学」（1936年）
#### 1. 有限体上の曲線が突きつけた「微分崩壊」

1930年代のゲッティンゲン大学では、**ヘルムート・ハッセ**（Helmut Hasse）を中心に有限体上の代数曲線（とくに楕円曲線と合同ゼータ関数）の理論が急速に築かれていた。ところが標数$0$のリーマン面では当たり前に使えた「高階微分によるテイラー展開」「零点の重複度判定」「ロンスキ行列式」や「ワイエルシュトラス点」の理論を標数$p$の関数体へ持ち込もうとすると、$k \ge p$で$k! = 0$となるせいで従来の微分の道具立てがことごとく動かなくなった。

この障害を突破したのが、多項式や関数をそのまま$X + T$とシフトして展開し、「$k!$で割った結果」を最初から係数として取り出すハッセ微分の着想である。これによって標数$p$の幾何学にも解析学に匹敵する「高階の局所展開」が復活し、ハッセが1933〜1936年に証明した楕円曲線のリーマン予想（ハッセの定理）の背後にある関数体理論を整備する大きな柱となった。

#### 2. 1936年の『クレレ誌』第175巻に並んだ2本の独立論文

今日、この作用素は「ハッセ＝タイヒミュラー微分」と呼ばれることも多いが、両者の共著論文があるわけではない。実際には、1936年の『純粋・応用数学雑誌』（*Journal für die reine und angewandte Mathematik*、通称クレレ誌）の同一巻**第175巻**に、次の**2本の別々の論文**として掲載されたものである。

1. **ハッセの論文**（1936年、*J. reine angew. Math.* **175**, pp. 50–54、[`[Has1936]`](../references/bibliography.md#bib-has1936)）
   完全定数体上の代数関数体において、$t \mapsto t + u$型の形式展開から高階微分作用素$D^{(k)}$を導入し、標数$p$でも崩れないテイラー展開・重複度・ワイエルシュトラス点への道を開いた。
2. **オスヴァルト・タイヒミュラー**（Oswald Teichmüller）の論文（1936年、*J. reine angew. Math.* **175**, pp. 89–99、*"Differentialrechnung bei Charakteristik $p$"*）
   ハッセに続いて同一巻の別の頁（pp. 89–99）に発表され、非完全体を含む一般の標数$p$の体拡大における微分計算法と積・合成・反復の代数的性質を体系的に整備した。

#### 3. 1936年の関数体論から1969年のステパノフ法、そして2026年へ

興味深いことに、ハッセとタイヒミュラーが1936年に$D^{(k)}$を設計した当初の目的は、代数幾何・関数体上の解析学を基礎づけることであった。それから33年後の1969年、ソ連の数学者**セルゲイ・ステパノフ**（Sergei Stepanov）がディオファントス近似の補助多項式論法を有限体上の曲線へ持ち込んだとき、まさにこのハッセ微分$D^{(k)}$が「高い重複度を持つ多項式が恒等零でないなら点数が抑えられる」ための決定的エンジンとして再発見されたのである（[`[IK04]`](../references/bibliography.md#bib-ik04)）。

次章（<!--ch:stepanov-->[第30章](../outline.md#ch-stepanov)<!--/ch-->）で見るように、ハッセの1936年論文から生まれた素朴な作用素$D^{(k)}$は、わずか数ページの初等計算で曲線版リーマン予想を証明し切る。そして第V部で予告する**レヴェント・アルポゲ**（Levent Alpöge）らの2026年の証明戦略（[`[Alp26]`](../references/bibliography.md#bib-alp26)）においても、「高い重複度を作って次数の上界・下界と衝突させる」というステパノフ法の基本思想が、整数上のテータ関数の原点微分と不活性素数可除性という新しい姿で蘇るのである。
:::
