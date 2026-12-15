# 第<!--chnum:frobenius-orbits-->28<!--/chnum-->章 標数$p$のフロベニウス写像——固定体・軌道と$X^{q^n}-X$の既約分解

第IV部「有限体と曲線上のリーマン予想」の出発点となった<!--ch:polynomial-rings-->[第26章](./ch26-ideals-and-polynomial-rings.md)<!--/ch-->と<!--ch:finite-fields-->[第27章](./ch27-polynomial-rings-and-finite-fields.md)<!--/ch-->では、多項式環の一意分解と分解体を土台にして素数冪位数$q = p^r$の有限体$\mathbb{F}_q$の存在と一意性を確立し、その**乗法群$\mathbb{F}_q^\times$が巡回群になる**ことを証明した。非零元を原始元のべき乗として一列に並べる乗法群の視点は掛け算の構造を鮮やかに捉える一方、それだけでは足し算との関わりが見えにくく、<!--ref:finite-fields#sec-27-3|第{n}章 §{n}.3-->[第27章 §27.3](./ch27-polynomial-rings-and-finite-fields.md#sec-27-3)<!--/ref-->の$\mathbb{F}_9$で見たように既約多項式の根どうしを入れ替える体自身の対称性もまだ説明されていない。

では、有限体において**加法と乗法の双方を同時に保つ対称性（体自己同型）**はどのような写像として現れ、拡大体$\mathbb{F}_{q^n}$の部分体の配置や多項式$X^{q^n} - X$の既約分解をどこまで決定するのだろうか。その鍵を握るのが、標数$p$の二項公式$(x + y)^p = x^p + y^p$から生まれる**フロベニウス写像**である。本章ではまず、無限体を含む標数$p$の任意の体で$p$乗写像$\varphi_p(x) = x^p$と$q$乗写像$\mathrm{Frob}_q(x) = x^q$が単射な体準同型となり、有限体上では自動的に全単射（体自己同型）となる一方、無限体$\mathbb{F}_p(T)$では全射にならないことを証明する（<!--ref:frobenius-orbits#sec-28-1|§{n}.1-->[§28.1](#sec-28-1)<!--/ref-->）。続いて拡大体$E = \mathbb{F}_{q^n}$上の$\sigma = \mathrm{Frob}_q$の**固定体**によって$\mathbb{F}_q$を含む部分体が約数$d \mid n$ごとにただ$1$つに決まること、さらに各元の**フロベニウス軌道**が$\mathbb{F}_q[X]$のモニック既約多項式と$1$対$1$に対応して$X^{q^n} - X$の既約分解と次数恒等式$q^n = \sum_{d \mid n} d\,I_q(d)$を与えることを証明する（<!--ref:frobenius-orbits#sec-28-2|§{n}.2-->[§28.2](#sec-28-2)<!--/ref-->）。そして<!--ref:frobenius-orbits#sec-28-3|§{n}.3-->[§28.3](#sec-28-3)<!--/ref-->では、小さな体$\mathbb{F}_4, \mathbb{F}_9$を素体上の拡大体として軌道分解する計算と、それら自身を基礎体にとった$2$次モニック既約多項式$6$個・$36$個の手計算を実行する。

本章で軌道分解から証明する次数恒等式$q^n = \sum_{d \mid n} d\,I_q(d)$は、次章（<!--ch:frobenius-function-field-->[第29章](./ch29-frobenius-and-polynomial-zeta.md)<!--/ch-->）で導入する多項式環$\mathbb{F}_q[T]$のゼータ関数のオイラー積および対数微分とそのまま結びつき、メビウス反転を通じて一般次数$d$の既約多項式個数公式と平方根誤差を導く出発点となる（次章の予告）。さらにフロベニウス軌道と既約因子の対応は<!--ch:curve-models-zeta..stepanov-->[第30章](./ch30-curves-and-closed-points.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->で代数曲線の閉点と曲線版リーマン予想の証明を駆動し、第VI部（<!--ch:cm-fields-inert-primes-->[第43章](../outline.md#ch-cm-fields-inert-primes)<!--/ch-->）以降で数体の素イデアル上の剰余体に現れる冪写像とも呼応することになる。

---

<a id="sec-28-1"></a>
## §28.1 $p$乗と$q$乗・単射と全射

::: prereq
### 多項式環の次数・一意分解・剰余体と有理関数体 | <!--ref:polynomial-rings#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->・<!--ref:polynomial-rings#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->
体$\mathbb{F}$上の多項式環$\mathbb{F}[T]$における次数公式・整域性と商体（有理関数体）$\mathbb{F}(T)$、既約多項式$P$による剰余体$\mathbb{F}[T]/(P)$の構成と一意分解。

### 標数$p$の二項べき公式と有限体$\mathbb{F}_q$の構成 | <!--ref:finite-fields#prop-27-1|第{n}章 §{n}.1 命題 {n}.1-->[第27章 §27.1 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref-->・<!--ref:finite-fields#lem-27-1|補題 {n}.1-->[補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref-->・<!--ref:finite-fields#thm-27-1|§{n}.3 定理 {n}.1-->[§27.3 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref-->
標数$p$の可換環での$(x + y)^{p^m} = x^{p^m} + y^{p^m}$、有限体$\mathbb{F}_q$上の$a^q = a$、および位数$q = p^r$の有限体の存在・同型を除く一意性・巡回乗法群・任意次数既約多項式の存在。
:::

まず<!--ch:finite-fields-->[第27章](./ch27-polynomial-rings-and-finite-fields.md)<!--/ch-->で構成した有限体の仕組みを、本章の計算でそのまま使える形に確認しておこう。素数$p$に対して素体$\mathbb{F}_p := \mathbb{Z}/p\mathbb{Z}$上の$r$次モニック既約多項式$P_0(T) \in \mathbb{F}_p[T]$（<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (4)により常に存在する）を選べば、<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)から剰余環$\mathbb{F}_p[T]/(P_0(T))$は体となる。剰余類$t := T + (P_0(T))$を用いて各元は$c_0 + c_1 t + \cdots + c_{r-1} t^{r-1}$（$c_k \in \mathbb{F}_p$）とただ一通りに表せるため、これは$\mathbb{F}_p$上の$r$次元ベクトル空間であり、元の総数は$q := p^r$である。同型の意味で一意な位数$q$の有限体を$\mathbb{F}_q$と記す（<!--ref:finite-fields#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref--> (1), (3)）。同様に、$\mathbb{F}_q$上の$n$次モニック既約多項式$Q_0(X) \in \mathbb{F}_q[X]$から剰余体$E := \mathbb{F}_q[X]/(Q_0(X))$を作れば、$E$は$\mathbb{F}_q$を部分体に含む$n$次元ベクトル空間となり、元の総数は$q^n$であるから$E \cong \mathbb{F}_{q^n}$が得られる。

本節以降で具体的な手計算の舞台にするため、小さな$2$次拡大の例を$2$つ（$\mathbb{F}_4$と$\mathbb{F}_9$）明示的に組んでおこう：

- **$\mathbb{F}_4$（$p = 2, r = 2$）**
  $\mathbb{F}_2[X]$の2次多項式$X^2 + X + 1$は$X = 0, 1$でともに値$1 \ne 0$をとるため既約である。根の剰余類を$\omega := X + (X^2 + X + 1)$とおくと$\omega^2 + \omega + 1 = 0$、すなわち標数$2$では$-1 = 1$より$\omega^2 = \omega + 1$および$\omega^3 = \omega(\omega + 1) = \omega^2 + \omega = 1$が成り立つ。全4元は$\mathbb{F}_4 = \{0, 1, \omega, \omega + 1\}$であり、乗法群$\mathbb{F}_4^\times = \{1, \omega, \omega^2\}$は$\omega$を原始元とする位数$3$の巡回群である。
- **$\mathbb{F}_9$（$p = 3, r = 2$）**
  $\mathbb{F}_3[X]$の2次多項式$X^2 + 1$は$0^2 + 1 = 1,\ 1^2 + 1 = 2,\ 2^2 + 1 = 2$といずれも$0$にならないため既約である。本書では複素虚数単位に$i \in \mathbb{C}$を用いるため、混同を避けて根の剰余類を$j := X + (X^2 + 1)$と記す（$j^2 = -1 = 2 \in \mathbb{F}_3$）。全9元は$\mathbb{F}_9 = \{a + bj : a, b \in \mathbb{F}_3\}$である。ここで$j$自身は$j^2 = 2,\ j^3 = 2j,\ j^4 = 1$と位数$4$であって位数$8$の乗法群$\mathbb{F}_9^\times$を生成しない。一方$\gamma := 1 + j$をとると$\gamma^2 = 1 + 2j + j^2 = 2j$、$\gamma^4 = (2j)^2 = 4j^2 = 2 = -1 \ne 1$、$\gamma^8 = 1$となり、$\gamma$は$\mathbb{F}_9^\times$の原始元（位数$8$）である。

ここで標数$p$の世界に特有の対称性を導入する。<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (3)で見た「二項展開の中間項がすべて$p$で割れて消える」現象を、体から体への準同型写像として捉え直そう。

<a id="def-28-1"></a>
> **定義 28.1（絶対フロベニウス準同型と$q$乗フロベニウス準同型）**
> $p$を素数、$K$を標数$p$の体（すなわち素体$\mathbb{F}_p$を部分体に含む可換体）とする。
> 1. **絶対フロベニウス準同型**（absolute Frobenius endomorphism）$\varphi_p\colon K \to K$を
>
>    $$
>    \varphi_p(x) := x^p \qquad (x \in K)
>    $$
>
>    で定める。
> 2. $q = p^r$（$r \in \mathbb{N}$）とし、$K$が有限体$\mathbb{F}_q$を部分体に含む（すなわち$K$が$\mathbb{F}_q$の拡大体である）とする。このとき$\varphi_p$の$r$回合成$\mathrm{Frob}_q := \varphi_p^r\colon K \to K$、すなわち
>
>    $$
>    \mathrm{Frob}_q(x) := x^q \qquad (x \in K)
>    $$
>
>    を、本章では$\mathbb{F}_q$を固定する**$q$乗フロベニウス準同型**と呼ぶ（代数幾何におけるスキーム間の相対フロベニウス射との混同を避けるため、本書では「相対フロベニウス」の語を用いずこの名称を用いる）。

ここで$p$乗写像$\varphi_p$と$q$乗写像$\mathrm{Frob}_q$の区別を、最初の注意点も含めて明確にしておこう<!--mn:mn-28-1-->。

::: margin mn-28-1 | 基礎体を固定するかどうか | $p$乗写像$\varphi_p$と$q$乗写像$\mathrm{Frob}_q$の区別
$\mathbb{F}_q$（$q = p^r,\ r \ge 2$）の拡大体$K$を基礎体$\mathbb{F}_q$上の線形空間として見るとき、$c^p \ne c$となる$c \in \mathbb{F}_q$が存在する（$X^p - X$の根は高々$p$個で$q > p$）ため、そのような$c$に対して$\varphi_p(c \cdot 1) = c^p \ne c\,\varphi_p(1)$となり$\varphi_p$は$\mathbb{F}_q$-線形になりません。$r$回合成した$\mathrm{Frob}_q(cx) = c^q x^q = c\,\mathrm{Frob}_q(x)$は$\mathbb{F}_q$の元をすべて固定し、$\mathbb{F}_q$-線形かつ体準同型になります。
:::

まず標数$p$の体$K$上の2変数多項式環$K[X, Y] = (K[X])[Y]$において、**形式的多項式の等式**$(X + Y)^m = X^m + Y^m$（$m \in \mathbb{N}$）が成り立つのは、指数$m$が$p$のべき乗$m = p^k$（$k \in \mathbb{Z}_{\ge 0}$）のときに限られる。実際、$m = p^k$のときは<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (3)を可換環$K[X, Y]$に適用して$(X + Y)^{p^k} = X^{p^k} + Y^{p^k}$が成り立つ。逆に$m$が$p$のべきでないとすると、$m = p^k u$（$k \in \mathbb{Z}_{\ge 0},\ p \nmid u,\ u > 1$）と書け、二項展開すると

$$
\begin{aligned}
(X + Y)^m
&= \bigl((X + Y)^{p^k}\bigr)^u
= \bigl(X^{p^k} + Y^{p^k}\bigr)^u \\
&= X^m + u\,X^{p^k(u - 1)}Y^{p^k} + \cdots + Y^m
\end{aligned}
$$

となる。$u > 1$より$p^k(u - 1) \ge 1$かつ$p^k \ge 1$であるから混合項$X^{p^k(u - 1)}Y^{p^k}$が$X^m + Y^m$と重なることはなく、その係数$u$は$p \nmid u$ゆえ$K$において$0$でないため、$(X + Y)^m \ne X^m + Y^m$である（有限体上の写像として見るときは、たとえば$\mathbb{F}_2$上で$x^3 = x$が恒等写像になって加法を保つことがある一方、$\mathbb{F}_4$上で$m = 3$に対して$(\omega + 1)^3 = (\omega^2)^3 = 1 \ne 0 = \omega^3 + 1^3$のように一般には加法を保たない）。$m = p^k$ではさらに$(xy)^{p^k} = x^{p^k} y^{p^k}$と$1^{p^k} = 1$が成り立つから、$\varphi_p$および$\mathrm{Frob}_q = \varphi_p^r$はいずれも体準同型である。

しかし$r \ge 2$のとき、$\varphi_p$と$\mathrm{Frob}_q$の振る舞いは大きく異なる。$\mathbb{F}_4$上で基礎体$\mathbb{F}_4$の元$c = \omega$と$x = 1$をとると、$\varphi_2(\omega \cdot 1) = \omega^2 = \omega + 1 \ne \omega = \omega\,\varphi_2(1)$となり、$\varphi_2$は$\mathbb{F}_4$を動かしてしまい$\mathbb{F}_4$-線形ではない。一方、$q = 4$乗の$\mathrm{Frob}_4(x) = x^4$は<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)によってすべての$c \in \mathbb{F}_4$で$c^4 = c$を満たすため、$\mathbb{F}_{4^n}$上で$\mathrm{Frob}_4(cx) = c^4 x^4 = c\,\mathrm{Frob}_4(x)$となって$\mathbb{F}_4$-線形になる。$\varphi_p$は常に素体$\mathbb{F}_p$を固定し、$\mathrm{Frob}_q$は基礎体$\mathbb{F}_q$を固定するのである。

さらに重要な問いを立てよう。体準同型$\varphi_p\colon K \to K$には**逆写像が存在するだろうか**。言い換えれば、標数$p$の体では任意の元$y \in K$が$p$乗根$y = x^p$を持つだろうか。実は、有限体では必ず逆写像が存在するのに対し、無限体になると一般には存在しない。この違いが有限体の剛性を生む。さらに標数$p$では通常の微分で$p$乗の情報が消えるため、後の章（<!--ch:hasse-derivatives-->[第32章](./ch32-character-sums-and-hasse-derivatives.md)<!--/ch-->）では微分に細工が要ることになる。

<a id="prop-28-1"></a>
> **命題 28.1（フロベニウス準同型の単射性・有限体での可逆性と無限体$\mathbb{F}_p(T)$での反例）**
> $p$を素数、$q = p^r$（$r \in \mathbb{N}$）とする。
> 1. **単射性**
>    標数$p$の任意の体$K$に対して、$\varphi_p\colon K \to K$および任意の$k \in \mathbb{N}$に対する反復$\varphi_p^k(x) = x^{p^k}$は単射な体準同型である。
> 2. **有限体上の逆写像（フロベニウス自己同型）**
>    $K = \mathbb{F}_{q^n}$（とくに$n = 1$として$K = \mathbb{F}_q$）が有限体であるとき、$\varphi_p$と$\mathrm{Frob}_q$はともに全単射、すなわち体自己同型である。さらに逆写像は明示的に多項式写像として
>
>    $$
>    \begin{aligned}
>    \varphi_p^{-1}(x) &= x^{p^{rn - 1}} \qquad (x \in \mathbb{F}_{q^n}), \\
>    \mathrm{Frob}_q^{-1}(x) &= x^{q^{n - 1}} \qquad (x \in \mathbb{F}_{q^n})
>    \end{aligned}
>    $$
>
>    で与えられる（$n = 1$のとき$\mathrm{Frob}_q = \operatorname{id}_{\mathbb{F}_q}$、$r = n = 1$のとき$\varphi_p = \operatorname{id}_{\mathbb{F}_p}$である）。
> 3. **無限体$\mathbb{F}_p(T)$における反例**
>    有理関数体$K = \mathbb{F}_p(T)$（すなわち多項式環$\mathbb{F}_p[T]$の商体）上では、$\varphi_p$の像は真部分体$\mathbb{F}_p(T^p) \subsetneq \mathbb{F}_p(T)$に等しい。とくに不定元$T$は$\varphi_p(\mathbb{F}_p(T))$に含まれず、$\varphi_p\colon \mathbb{F}_p(T) \to \mathbb{F}_p(T)$は全射でも自己同型でもなく、逆写像を持たない。

**証明.** **(1)** 任意の$x, y \in K$に対して恒等式$x = y + (x - y)$の両辺に$\varphi_p$を適用すると、<!--ref:finite-fields#lem-27-1|第{n}章 補題 {n}.1-->[第27章 補題 27.1](./ch27-polynomial-rings-and-finite-fields.md#lem-27-1)<!--/ref--> (3)より$x^p = y^p + (x - y)^p$となる（移項した形を使えば$p = 2$と奇素数$p$の場合分けをせずに済む）。もし$\varphi_p(x) = \varphi_p(y)$ならば$(x - y)^p = 0$であり、体には零因子がないため$x - y = 0$、すなわち$x = y$が従う。$(xy)^p = x^p y^p$と$1^p = 1$と合わせて$\varphi_p$は単射な体準同型であり、単射準同型の$k$回合成$\varphi_p^k$も単射な体準同型である。

**(2)** 有限体$\mathbb{F}_{q^n}$（位数$p^{rn}$）からそれ自身への単射写像$\varphi_p$および$\mathrm{Frob}_q = \varphi_p^r$は、有限集合の鳩の巣原理により自動的に全射となり、全単射な体準同型すなわち体自己同型である。逆写像の具体形は<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)からも直接構成できる。実際、$\mathbb{F}_{q^n}$のすべての元$x$は$x^{p^{rn}} = x^{q^n} = x$を満たすため、$\varphi_p^{rn} = \operatorname{id}_{\mathbb{F}_{q^n}}$および$\mathrm{Frob}_q^n = \operatorname{id}_{\mathbb{F}_{q^n}}$が成り立つ。$rn - 1 \ge 0$および$n - 1 \ge 0$に注意すれば、

$$
\begin{aligned}
\varphi_p \circ \varphi_p^{rn - 1}
&= \varphi_p^{rn - 1} \circ \varphi_p = \operatorname{id}_{\mathbb{F}_{q^n}}, \\
\mathrm{Frob}_q \circ \mathrm{Frob}_q^{n - 1}
&= \mathrm{Frob}_q^{n - 1} \circ \mathrm{Frob}_q = \operatorname{id}_{\mathbb{F}_{q^n}}
\end{aligned}
$$

となり、逆写像が多項式写像$x \mapsto x^{p^{rn - 1}}$および$x \mapsto x^{q^{n - 1}}$で与えられる。

**(3)** 有理関数体$K = \mathbb{F}_p(T)$の任意の元$R(T) = f(T)/g(T)$（$f, g \in \mathbb{F}_p[T],\ g \ne 0$）に対し、$f(T) = \sum_{k=0}^m a_k T^k$と展開すれば各係数$a_k \in \mathbb{F}_p$で$a_k^p = a_k$ゆえ、準同型性から$\varphi_p(f(T)) = \sum_{k=0}^m a_k^p (T^p)^k = f(T^p)$である。同様に$\varphi_p(g(T)) = g(T^p) \ne 0$となるため、$\varphi_p(R(T)) = f(T^p)/g(T^p) \in \mathbb{F}_p(T^p)$が得られる。逆に$f(T^p)/g(T^p)$は$\varphi_p(f(T)/g(T))$の像であるから、$\varphi_p(\mathbb{F}_p(T)) = \mathbb{F}_p(T^p)$が成り立つ。

ここで$T \in \mathbb{F}_p(T^p)$と仮定すると、ある$f, g \in \mathbb{F}_p[T]$（$g \ne 0$）が存在して$f(T)^p / g(T)^p = T$、すなわち多項式環$\mathbb{F}_p[T]$において

$$
f(T)^p = T\,g(T)^p
$$

が成り立つ。$g \ne 0$ゆえ$f \ne 0$であり、両辺の次数を比べると左辺は$p\deg f$、右辺は$1 + p\deg g$となる。よって$p(\deg f - \deg g) = 1$を得るが、左辺は素数$p \ge 2$の倍数であるのに対し右辺は$1$であるため矛盾する（あるいは<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (2)の一意分解により$T$の指数が左辺で$p$の倍数、右辺で$1 \bmod p$となることからも矛盾する）。ゆえに$T \notin \varphi_p(\mathbb{F}_p(T))$であり、$\varphi_p$は$\mathbb{F}_p(T)$上で逆写像を持たない。$\blacksquare$

---

<a id="sec-28-2"></a>
## §28.2 固定体と既約分解

::: prereq
### 整数のベズーの等式 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
整数$m, n$の最大公約数$g = \gcd(m, n)$に対するベズーの等式$g = um + vn$（$u, v \in \mathbb{Z}$）の存在。

### 準同型定理・根の個数上界・剰余体と$X^q - X$の分解 | <!--ref:polynomial-rings#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->・<!--ref:polynomial-rings#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->・<!--ref:finite-fields#prop-27-1|第{n}章 §{n}.1 命題 {n}.1-->[第27章 §27.1 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref-->
環の準同型定理、体上の$d$次多項式の根の個数上界、既約多項式による剰余体と一意分解、および$X^q - X = \prod_{a \in \mathbb{F}_q}(X - a)$。

### $p$乗・$q$乗フロベニウスと有限体上の自己同型性 | <!--ref:frobenius-orbits#def-28-1|§{n}.1 定義 {n}.1-->[§28.1 定義 28.1](#def-28-1)<!--/ref-->・<!--ref:frobenius-orbits#prop-28-1|命題 {n}.1-->[命題 28.1](#prop-28-1)<!--/ref-->
$\varphi_p, \mathrm{Frob}_q$の体準同型性と、$\mathbb{F}_{q^n}$上での全単射性および$\mathrm{Frob}_q^n = \operatorname{id}_{\mathbb{F}_{q^n}}$。
:::

有限体上では単射が自動的に全射になる（すなわちすべての元が$p$乗根を持つ**完全体**になる）ため、フロベニウス写像は逆向きにも辿れる**体自己同型**として振る舞う。では、この有限体上の$q$乗フロベニウス自己同型$\sigma := \mathrm{Frob}_q$は、拡大体$E = \mathbb{F}_{q^n}$の内部構造をどこまで決定するのだろうか。

たとえば$\mathbb{F}_{16}$（位数$2^4$）の内部には位数$4$の部分体$\mathbb{F}_4$がいくつあるだろうか。有限体では、部分体の存在と一意性から多項式$X^{q^n} - X$の既約分解に至るまで、すべてがフロベニウス写像の**固定点**と**軌道**だけで統一的に決定される。次の主定理がこの事実を証明する。

<a id="thm-28-1"></a>
> **定理 28.1（無条件：フロベニウス固定点・部分体の一意性・軌道と$X^{q^n} - X$の分解）**
> $q = p^r$を素数冪、$n \in \mathbb{N}$とし、$E := \mathbb{F}_{q^n}$を$\mathbb{F}_q$の$n$次拡大体、$\sigma := \mathrm{Frob}_q\colon E \to E$（$\sigma(x) = x^q$）を$\mathbb{F}_q$を固定する$q$乗フロベニウス自己同型とする。
> 1. **固定体による基礎体の特徴づけ**
>    任意の$m \in \mathbb{N}$に対して固定点集合
>
>    $$
>    \begin{aligned}
>    \operatorname{Fix}_E(\sigma^m)
>    &:= \{\alpha \in E : \sigma^m(\alpha) = \alpha\} \\
>    &= \{\alpha \in E : \alpha^{q^m} = \alpha\}
>    \end{aligned}
>    $$
>
>    は$\mathbb{F}_q$を含む$E$の部分体である。とくに$m = 1$のとき$\operatorname{Fix}_E(\sigma) = \mathbb{F}_q$、また絶対フロベニウス$\varphi_p$について$\operatorname{Fix}_E(\varphi_p) = \mathbb{F}_p$が成り立つ。
> 2. **部分体の存在条件と一意性**
>    $\mathbb{F}_q$を含む$E$の任意の部分体$K$に対して、線形空間としての次元$d := [K : \mathbb{F}_q]$は$n$の約数（$d \mid n$）である。逆に、$n$の任意の正の約数$d \mid n$に対して、$E$の内部には$\mathbb{F}_q$上の次数が$d$（すなわち位数$q^d$）の部分体が**ただ1つだけ**存在し、それは
>
>    $$
>    K = \operatorname{Fix}_E(\sigma^d) = \{\alpha \in E : \alpha^{q^d} = \alpha\}
>    $$
>
>    で与えられる。さらに$d_1, d_2 \mid n$に対して$\operatorname{Fix}_E(\sigma^{d_1}) \subseteq \operatorname{Fix}_E(\sigma^{d_2}) \iff d_1 \mid d_2$が成り立ち、一般の$m \in \mathbb{N}$についても$\operatorname{Fix}_E(\sigma^m) = \operatorname{Fix}_E(\sigma^{\gcd(m, n)})$である（$q = p,\ n = N$ととれば、$\mathbb{F}_{p^N}$のすべての部分体は$d \mid N$に対する$\operatorname{Fix}_{\mathbb{F}_{p^N}}(\varphi_p^d)$で尽くされる）。
> 3. **フロベニウス軌道長と最小多項式**
>    任意の元$\alpha \in E$に対し、列$\alpha, \sigma(\alpha), \sigma^2(\alpha), \dots$は周期的であり、最小周期
>
>    $$
>    d(\alpha) := \min\{k \in \mathbb{N} : \sigma^k(\alpha) = \alpha\}
>    $$
>
>    を$\alpha$の$\mathrm{Frob}_q$-**軌道長**と呼ぶと、$d := d(\alpha)$は$n$を割り切り（$d \mid n$）、軌道$\mathcal{O}_q(\alpha) := \{\alpha, \sigma(\alpha), \dots, \sigma^{d-1}(\alpha)\}$の元は相異なる$d$個の元である。さらに
>
>    $$
>    P_\alpha(X) := \prod_{j=0}^{d-1} \bigl(X - \sigma^j(\alpha)\bigr)
>    $$
>
>    とおくと、$P_\alpha(X)$は基礎体$\mathbb{F}_q$の係数を持つモニック**既約**多項式（すなわち$\alpha$の$\mathbb{F}_q$上の**最小多項式**）であって次数$\deg P_\alpha = d$を満たし、$\alpha$で生成される部分体$\mathbb{F}_q(\alpha) \subseteq E$は$\operatorname{Fix}_E(\sigma^d)$に一致する（とくに$[\mathbb{F}_q(\alpha) : \mathbb{F}_q] = d(\alpha)$）。
> 4. **$X^{q^n} - X$の既約分解と次数公式**
>    $\mathbb{F}_q[X]$内の次数$d$のモニック既約多項式全体の集合を$\mathcal{I}_q(d)$、その個数を$I_q(d) := \#\mathcal{I}_q(d)$とおくと、$\mathbb{F}_q[X]$において次の既約分解および個数恒等式が成り立つ：
>
>    $$
>    \begin{aligned}
>    X^{q^n} - X &= \prod_{d \mid n} \prod_{P \in \mathcal{I}_q(d)} P(X), \\
>    q^n &= \sum_{d \mid n} d\,I_q(d).
>    \end{aligned}
>    $$

**証明.** **(1)** $\sigma^m\colon E \to E$は<!--ref:frobenius-orbits#prop-28-1|命題 {n}.1-->[命題 28.1](#prop-28-1)<!--/ref--> (1)より体準同型であるから、$0, 1 \in \operatorname{Fix}_E(\sigma^m)$、さらに任意の$x, y \in \operatorname{Fix}_E(\sigma^m)$に対して$\sigma^m(x - y) = x - y$、$\sigma^m(xy) = xy$、また$x \ne 0$ならば$\sigma^m(x^{-1}) = x^{-1}$となる。よって$\operatorname{Fix}_E(\sigma^m)$は$E$の部分体である。

$\mathbb{F}_q$のすべての元$c$は<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)より$c^q = c$を満たすため$\sigma^m(c) = c$となり、$\mathbb{F}_q \subseteq \operatorname{Fix}_E(\sigma^m)$が従う。とくに$m = 1$では$\operatorname{Fix}_E(\sigma)$の元はすべて$X^q - X$の根であるから、<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より$\#\operatorname{Fix}_E(\sigma) \le q = \#\mathbb{F}_q$となり、$\operatorname{Fix}_E(\sigma) = \mathbb{F}_q$を得る。同じ議論を$\varphi_p$（$X^p - X$の根は高々$p$個）に適用すれば$\operatorname{Fix}_E(\varphi_p) = \mathbb{F}_p$も従う。

**(2)** まず$\mathbb{F}_q \subseteq K \subseteq E$なる任意の部分体$K$をとる。$K$は$\mathbb{F}_q$上の有限次元ベクトル空間なので、基底$v_1, \dots, v_d \in K$（$d = [K : \mathbb{F}_q]$）により各元は$\sum_{j=1}^d c_j v_j$（$c_j \in \mathbb{F}_q$）と一意に書け、$\#K = q^d$となる。同様に$E$は$K$上の有限次元ベクトル空間（次元$e := [E : K] \ge 1$）であるから$q^n = \#E = (\#K)^e = q^{de}$が成り立ち（次数公式$[E : \mathbb{F}_q] = [E : K][K : \mathbb{F}_q]$の直接的な確認でもある）、よって$d \mid n$である。さらに$K$は位数$q^d$の有限体ゆえ<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)よりすべての$\alpha \in K$で$\alpha^{q^d} = \alpha$となり、$K \subseteq \operatorname{Fix}_E(\sigma^d)$が従う。

あとは任意の約数$d \mid n$に対して$\#\operatorname{Fix}_E(\sigma^d) = q^d$を示せば、位数$q^d$の部分体$K$は$\operatorname{Fix}_E(\sigma^d)$と元の個数が等しくなるため$K = \operatorname{Fix}_E(\sigma^d)$とただ1つに確定し、同時に存在も証明される。そこで$n = de$とおき、$Z := X^{q^d - 1}$と$M := \frac{q^n - 1}{q^d - 1} = \sum_{k=0}^{e-1} q^{kd} \in \mathbb{N}$を導入する。多項式恒等式$Z^M - 1 = (Z - 1)\sum_{k=0}^{M - 1} Z^k$の両辺に$X$を掛けると、$X Z = X^{q^d}$かつ$X Z^M = X^{q^n}$より、$\mathbb{F}_q[X]$における厳密な恒等式

$$
\begin{aligned}
X^{q^n} - X &= (X^{q^d} - X)\,Q(X), \\
Q(X) &:= \sum_{k=0}^{M - 1} X^{k(q^d - 1)} \in \mathbb{F}_q[X]
\end{aligned}
$$

（$d = n$では$M = 1$ゆえ$Q(X) = 1$）が得られる。$\deg Q = (M - 1)(q^d - 1) = q^n - q^d$である。ここで<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)より$X^{q^n} - X$は$E$のすべての元$q^n$個を根に持つ。一方、<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より$X^{q^d} - X$の$E$内の根は高々$q^d$個、$Q(X)$の$E$内の根は高々$q^n - q^d$個であり、すべての$\alpha \in E$はいずれかの根になるため

$$
\begin{aligned}
q^n = \#E
&\le \#\operatorname{Fix}_E(\sigma^d) + \#\{\alpha \in E : Q(\alpha) = 0\} \\
&\le q^d + (q^n - q^d) \\
&= q^n
\end{aligned}
$$

が成り立つ。等号が強制されるため$\#\operatorname{Fix}_E(\sigma^d) = q^d$が得られ、よって$K = \operatorname{Fix}_E(\sigma^d)$の存在と一意性が完全に証明された<!--mn:mn-28-2-->。

::: margin mn-28-2 | 根の個数の挟み撃ち | 存在と一意性が完全に証明された
$E$の$q^n$個の元を$X^{q^d} - X$の根と$Q(X)$の根が分け合い、それぞれの根数が次数以下であるため、両者ともちょうど次数に等しい個数の根を$E$内に持たねばなりません。多項式の次数比較だけで部分体の存在と一意性が同時に決まります。
:::

包含関係については、もし$d_1 \mid d_2$ならば上の恒等式と同様に$X^{q^{d_1}} - X$が$X^{q^{d_2}} - X$を割り切るため$\operatorname{Fix}_E(\sigma^{d_1}) \subseteq \operatorname{Fix}_E(\sigma^{d_2})$である。逆に$\operatorname{Fix}_E(\sigma^{d_1}) \subseteq \operatorname{Fix}_E(\sigma^{d_2})$ならば、前者は後者の部分体ゆえ上で証明した次数条件により$d_1 \mid d_2$でなければならない。最後に一般の$m \in \mathbb{N}$に対して$g := \gcd(m, n)$とおくと、$g = um + vn$（$u, v \in \mathbb{Z}$；<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->）と書け、$E$上$\sigma^n = \operatorname{id}_E$かつ$\sigma$は可逆ゆえ、任意の$\alpha \in \operatorname{Fix}_E(\sigma^m)$に対し$\sigma^g(\alpha) = (\sigma^m)^u((\sigma^n)^v(\alpha)) = \alpha$となる。逆に$g \mid m$より$\operatorname{Fix}_E(\sigma^g) \subseteq \operatorname{Fix}_E(\sigma^m)$が直ちに従うため、$\operatorname{Fix}_E(\sigma^m) = \operatorname{Fix}_E(\sigma^{\gcd(m, n)})$を得る。

**(3)** <!--ref:frobenius-orbits#prop-28-1|命題 {n}.1-->[命題 28.1](#prop-28-1)<!--/ref--> (2)より$\sigma^n = \operatorname{id}_E$ゆえ、任意の$\alpha \in E$に対して$\sigma^n(\alpha) = \alpha$であり、集合$\{k \in \mathbb{N} : \sigma^k(\alpha) = \alpha\}$は$n$を含むため空でなく、最小元$d := d(\alpha) \ge 1$が存在する。$n$を$d$で割って$n = q_0 d + r_0$（$0 \le r_0 < d$）とおくと、$\alpha = \sigma^n(\alpha) = \sigma^{r_0}((\sigma^d)^{q_0}(\alpha)) = \sigma^{r_0}(\alpha)$となるが、$d$の最小性から$r_0 = 0$、すなわち$d \mid n$でなければならない。また$0 \le j_1 < j_2 < d$に対してもし$\sigma^{j_1}(\alpha) = \sigma^{j_2}(\alpha)$なら、単射自己同型$\sigma^{j_1}$の逆を掛けて$\alpha = \sigma^{j_2 - j_1}(\alpha)$となり、$1 \le j_2 - j_1 < d$が$d$の最小性に反する。よって軌道$\mathcal{O}_q(\alpha) = \{\alpha, \sigma(\alpha), \dots, \sigma^{d-1}(\alpha)\}$は相異なる$d$個の元から成る。

次に$P_\alpha(X) = \prod_{j=0}^{d-1}(X - \sigma^j(\alpha)) \in E[X]$の各係数に$\sigma$を作用させよう。体自己同型$\sigma$を多項式環$E[X]$の各係数に作用させた写像を$\tilde{\sigma}$と書くと（すなわち$\tilde{\sigma}(\sum c_k X^k) := \sum \sigma(c_k)X^k$）、これは環準同型であり、$\sigma^d(\alpha) = \alpha$より

$$
\begin{aligned}
\tilde{\sigma}(P_\alpha)(X)
&= \prod_{j=0}^{d-1}\bigl(X - \sigma^{j+1}(\alpha)\bigr) \\
&= (X - \alpha)\prod_{j=1}^{d-1}\bigl(X - \sigma^j(\alpha)\bigr) = P_\alpha(X)
\end{aligned}
$$

となる。したがって$P_\alpha(X)$のすべての係数は$\operatorname{Fix}_E(\sigma)$に属し、(1)より$\operatorname{Fix}_E(\sigma) = \mathbb{F}_q$ゆえ$P_\alpha(X) \in \mathbb{F}_q[X]$である。モニック性および$\deg P_\alpha = d$は定義から明らかである。

$P_\alpha(X)$の$\mathbb{F}_q[X]$における既約性を示そう。もし$P_\alpha(X) = A(X)B(X)$（$A, B \in \mathbb{F}_q[X],\ \deg A \ge 1,\ \deg B \ge 1$）と分解したと仮定する。$P_\alpha(\alpha) = 0$より$A(\alpha) = 0$または$B(\alpha) = 0$であり、一般性を失わず$A(\alpha) = 0$とする。すると$A$の係数は$\mathbb{F}_q$に属するため$\sigma$で不変であり、各$j \ge 0$に対して

$$
0 = \sigma^j\bigl(A(\alpha)\bigr) = A\bigl(\sigma^j(\alpha)\bigr)
$$

が成り立つ。すなわち$A$は軌道$\mathcal{O}_q(\alpha)$の相異なる$d$個の元をすべて根に持つ。<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)より$\deg A \ge d$となるが、$\deg A + \deg B = d$かつ$\deg B \ge 1$なので矛盾する。ゆえに$P_\alpha(X)$は$\mathbb{F}_q[X]$で既約である。さらに$\alpha$を根に持つ任意の非零多項式$g(X) \in \mathbb{F}_q[X]$は、$\mathbb{F}_q[X]$で$P_\alpha$により割り算して$g = P_\alpha Q + R$（$\deg R < d$）とすれば、同じ議論から$R$も$\mathcal{O}_q(\alpha)$の$d$個の元を根に持つため$R = 0$すなわち$P_\alpha \mid g$が従い、$P_\alpha$は$\alpha$の最小多項式である。

最後に生成される部分体$\mathbb{F}_q(\alpha) \subseteq E$を特定する。代入環準同型$\mathrm{ev}_\alpha\colon \mathbb{F}_q[X] \to E$（$f(X) \mapsto f(\alpha)$）を考えると、いま示した最小多項式の性質から核は$\ker(\mathrm{ev}_\alpha) = (P_\alpha(X))$である。よって準同型定理（<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref--> (1)）により、商からの誘導写像$\overline{\mathrm{ev}}_\alpha\colon \mathbb{F}_q[X]/(P_\alpha(X)) \to E$の核は$(0)$（すなわち単射）であり、その像$\mathbb{F}_q[\alpha] := \{f(\alpha) : f \in \mathbb{F}_q[X]\} \subseteq E$は剰余体$\mathbb{F}_q[X]/(P_\alpha(X))$と同型な体（<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)より位数$q^{\deg P_\alpha} = q^d$）になる。体$\mathbb{F}_q[\alpha]$はすでに$\mathbb{F}_q$と$\alpha$を含む$E$の部分体であり、逆に$\mathbb{F}_q$と$\alpha$を含む$E$の任意の部分体はすべての多項式値$f(\alpha)$を含むため、生成部分体$\mathbb{F}_q(\alpha)$の最小性から像は$\mathbb{F}_q(\alpha)$全体に一致する。したがって$\#\mathbb{F}_q(\alpha) = q^d$であり、すでに(2)で位数$q^d$の部分体は$\operatorname{Fix}_E(\sigma^d)$ただ1つと証明したため、$\mathbb{F}_q(\alpha) = \operatorname{Fix}_E(\sigma^d)$が確定する。

**(4)** $\sigma$の反復は集合$E$上に同値関係「$\alpha \sim \beta \iff \exists k \in \mathbb{Z}_{\ge 0},\ \beta = \sigma^k(\alpha)$」を定め、$E$は互いに交わらない軌道$\mathcal{O}_q(\alpha)$の非交和に分割される。(3)より長さ$d$の軌道ごとに$d \mid n$であり、各軌道$\mathcal{O}$に対して積$\prod_{\beta \in \mathcal{O}}(X - \beta)$はただ1つの$P \in \mathcal{I}_q(d)$に等しい。さらに異なる軌道が同じ$P \in \mathcal{I}_q(d)$を与えることはなく（$P$の$E$内の根の集合がちょうど$1$本の軌道であるため）、<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)の$X^{q^n} - X = \prod_{\alpha \in E}(X - \alpha)$を軌道ごとにまとめれば、$X^{q^n} - X$が「$d \mid n$を満たし、かつ$E$に根を持つ$P \in \mathcal{I}_q(d)$全体」の積に等しいことが直ちに出る。

あとは**$d \mid n$を満たす任意のモニック既約多項式$P \in \mathcal{I}_q(d)$が必ず$X^{q^n} - X$を割り切る（したがって$E$内に根を持つ）**ことを示せばよい。そこで$F := \mathbb{F}_q[Y]/(P(Y))$とおくと、<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (1)より$F$は位数$q^d$の有限体であり、剰余類$\overline{Y} := Y + (P(Y)) \in F$は<!--ref:finite-fields#prop-27-1|第{n}章 命題 {n}.1-->[第27章 命題 27.1](./ch27-polynomial-rings-and-finite-fields.md#prop-27-1)<!--/ref--> (3)から$\overline{Y}^{q^d} - \overline{Y} = 0$を満たす。すなわち自然な射影$\mathbb{F}_q[X] \to F$（$X \mapsto \overline{Y}$、核は単項イデアル$(P(X))$）のもとで多項式$X^{q^d} - X$の像は$0$であり、$\mathbb{F}_q[X]$において$P(X) \mid (X^{q^d} - X)$が成り立つ。さらに(2)で示した多項式恒等式より$d \mid n \implies (X^{q^d} - X) \mid (X^{q^n} - X)$ゆえ、$P(X) \mid (X^{q^n} - X)$が従う。<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (2)の一意分解により$E$内の軌道と$\bigsqcup_{d \mid n}\mathcal{I}_q(d)$は1対1に対応し、

$$
X^{q^n} - X = \prod_{d \mid n} \prod_{P \in \mathcal{I}_q(d)} P(X)
$$

が成立する。両辺の次数を比べれば$q^n = \sum_{d \mid n} d\,I_q(d)$が得られる。$\blacksquare$

<a id="fig-28-01"></a>
::: figure fig-28-01 対話型図解 28.1：有限体上のフロベニウス軌道・固定体と$X^{q^n} - X$の既約分解
1. 5つの拡大モデル（$\mathbb{F}_4/\mathbb{F}_2,\ \mathbb{F}_9/\mathbb{F}_3,\ \mathbb{F}_8/\mathbb{F}_2,\ \mathbb{F}_{16}/\mathbb{F}_2,\ \mathbb{F}_{16}/\mathbb{F}_4$）や$\mathbb{F}_{16}$での写像（$x \mapsto x^2$と$x \mapsto x^4$）、反復回数$k \in \{1, \dots, n\}$を切り替え、左パネルの軌道グラフと固定体$\operatorname{Fix}(\sigma^k) = \mathbb{F}_{q^{\gcd(k, n)}}$の変化を観察しよう。
2. 元$x$（グラフ上のノード、選択メニュー、または右パネルの$X^{q^n} - X$の既約因子一覧から選択）を選び、「1ステップ進む」で軌道を辿ることで、軌道と最小多項式が一対一に対応して軌道の長さと最小多項式の次数が一致する様子を確かめよう（有限個の実例観察は直観的理解のための補助であり、定理の一般証明を代替しない）。
:::

---

<a id="sec-28-3"></a>
## §28.3 既約多項式を手で数える

::: prereq
### $2$次・$3$次多項式の既約判定・一意分解と乗法群の巡回性 | <!--ref:polynomial-rings#lem-26-2|第{n}章 §{n}.3 補題 {n}.2-->[第26章 §26.3 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref-->・<!--ref:polynomial-rings#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref-->・<!--ref:finite-fields#lem-27-2|第{n}章 §{n}.2 補題 {n}.2-->[第27章 §27.2 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref-->・<!--ref:finite-fields#thm-27-1|§{n}.3 定理 {n}.1-->[§27.3 定理 27.1](./ch27-polynomial-rings-and-finite-fields.md#thm-27-1)<!--/ref-->
体上の$2$次・$3$次多項式が既約であるための必要十分条件（基礎体に根を持たないこと）、モニック既約分解の一意性、および乗法群$\mathbb{F}_q^\times$の巡回性による非零平方元の数え上げ。

### フロベニウス自己同型と軌道による$X^{q^n} - X$の既約分解 | <!--ref:frobenius-orbits#prop-28-1|§{n}.1 命題 {n}.1-->[§28.1 命題 28.1](#prop-28-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-28-1|§{n}.2 定理 {n}.1-->[§28.2 定理 28.1](#thm-28-1)<!--/ref-->
$\mathbb{F}_4$上の$2$乗写像の全単射性、ならびにフロベニウス軌道と最小多項式の$1$対$1$対応による$X^{q^n} - X$の既約分解と次数恒等式$q^n = \sum_{d \mid n} d\,I_q(d)$。
:::

<!--ref:frobenius-orbits#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref-->の軌道分解と次数恒等式を手で確かめるため、<!--ref:frobenius-orbits#sec-28-1|§{n}.1-->[§28.1](#sec-28-1)<!--/ref-->で用意した2つの小さな有限体$\mathbb{F}_4$と$\mathbb{F}_9$を、「素体上の拡大体として見る計算」と「それ自身を基礎体にとる計算」の2つの立場から比較しよう。まず$\mathbb{F}_4, \mathbb{F}_9$を基礎体である素体$\mathbb{F}_2, \mathbb{F}_3$上の$2$次拡大体（$n = 2$）として扱い、<!--ref:frobenius-orbits#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (3), (4)の軌道積$P_\alpha(X) = \prod_{j=0}^{d-1}(X - \sigma^j(\alpha))$から基礎体上の既約分解を導く。

**計算例 1（$\mathbb{F}_4 / \mathbb{F}_2$ の軌道分解：$q = 2, n = 2$）.**
$\mathbb{F}_4 = \{0, 1, \omega, \omega + 1\}$（$\omega^2 = \omega + 1$）に絶対フロベニウス$\varphi_2(x) = x^2$を作用させると、$\varphi_2(0) = 0$、$\varphi_2(1) = 1$、$\varphi_2(\omega) = \omega^2 = \omega + 1$、$\varphi_2(\omega + 1) = \omega^2 + 1 = \omega$となる。したがって軌道と最小多項式は次の3組に分かれる：
- 長さ$1$の軌道（$\operatorname{Fix}_{\mathbb{F}_4}(\varphi_2) = \mathbb{F}_2$）：$\{0\}$（最小多項式$X$）、$\{1\}$（最小多項式$X - 1 = X + 1$）。
- 長さ$2$の軌道：$\{\omega, \omega + 1\}$（最小多項式$(X - \omega)(X - \omega - 1) = X^2 + X + 1$）。

積をとると$\mathbb{F}_2[X]$（$1 = -1$）において

$$
\begin{aligned}
X(X + 1)(X^2 + X + 1)
&= (X^2 + X)(X^2 + X + 1) \\
&= X^4 + X = X^4 - X
\end{aligned}
$$

となり、<!--ref:frobenius-orbits#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (4)の通り基礎体$\mathbb{F}_2$上の既約多項式が$\mathcal{I}_2(1) = \{X, X + 1\}$、$\mathcal{I}_2(2) = \{X^2 + X + 1\}$で尽くされ、次数恒等式も$2^2 = 1 \cdot I_2(1) + 2 \cdot I_2(2) = 1 \cdot 2 + 2 \cdot 1 = 4$と一致する。

**計算例 2（$\mathbb{F}_9 / \mathbb{F}_3$ の軌道分解：$q = 3, n = 2$）.**
$\mathbb{F}_9 = \{a + bj : a, b \in \mathbb{F}_3\}$（$j^2 = -1 = 2$）に$\varphi_3(x) = x^3$を作用させる。$a, b \in \mathbb{F}_3$に対して$a^3 = a,\ b^3 = b$であり、$j^3 = j^2 \cdot j = -j = 2j$ゆえ、

$$
\varphi_3(a + bj) = a^3 + b^3 j^3 = a - bj = a + 2bj
$$

となる。これより長さ$1$の軌道は$\operatorname{Fix}_{\mathbb{F}_9}(\varphi_3) = \mathbb{F}_3$の3点$\{0\}, \{1\}, \{2\}$、長さ$2$の軌道は残る6元からなる次の3対であり、それぞれの最小多項式は$\mathbb{F}_3[X]$で次のように計算できる：
- $\{j, 2j\}$：$P_j(X) = (X - j)(X + j) = X^2 - j^2 = X^2 + 1$（$j$の乗法位数は$4$）。
- $\{1 + j, 1 + 2j\}$：$P_{1+j}(X) = (X - 1 - j)(X - 1 + j) = (X - 1)^2 - j^2 = X^2 + X + 2$（原始元$\gamma = 1 + j$）。
- $\{2 + j, 2 + 2j\}$：$P_{2+j}(X) = (X - 2 - j)(X - 2 + j) = (X - 2)^2 - j^2 = X^2 + 2X + 2$（同じく原始元$\gamma^5 = 2 + 2j,\ \gamma^7 = 2 + j$）。

実際に$\mathbb{F}_3[X]$で積を計算しよう。$(X^2 + X + 2)(X^2 + 2X + 2) = (X^2 + 2)^2 - X^2 = X^4 + 3X^2 + 4 = X^4 + 1$であり、$X(X - 1)(X - 2) = X^3 - X$であるから、

$$
\begin{aligned}
(X^3 - X)(X^2 + 1)(X^4 + 1)
&= (X^3 - X)(X^6 + X^4 + X^2 + 1) \\
&= X^9 - X
\end{aligned}
$$

となり、$3^2 = 1 \cdot 3 + 2 \cdot 3 = 9$と合わせて$\mathbb{F}_9/\mathbb{F}_3$における<!--ref:frobenius-orbits#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (4)の分解式と次数恒等式が確かめられる。

次に視点を切り替え、いま拡大体として調べた小さな体$\mathbb{F}_4, \mathbb{F}_9$を今度は**基礎体**にとり、$\mathbb{F}_4[T]$と$\mathbb{F}_9[T]$の次数$d = 2$の既約多項式（それぞれさらに上の拡大体$\mathbb{F}_{16}/\mathbb{F}_4,\ \mathbb{F}_{81}/\mathbb{F}_9$の長さ$2$の$\mathrm{Frob}_q$-軌道に対応する）を、可約な$2$次式の個数を差し引く直接計数と具体的な構成の両面から決定しよう。

**手計算による検証 1（$\mathbb{F}_4[T]$ の $d = 2$：$q = 4$）.**
$\mathbb{F}_4[T]$のモニック$2$次多項式$T^2 + aT + b$（$a, b \in \mathbb{F}_4$）は全部で$4^2 = 16$個ある。<!--ref:polynomial-rings#thm-26-1|第{n}章 定理 {n}.1-->[第26章 定理 26.1](./ch26-ideals-and-polynomial-rings.md#thm-26-1)<!--/ref--> (2)の一意分解により、可約なモニック$2$次式は同じ$1$次式の平方$(T - u)^2$が$4$個、相異なる$1$次式の積$(T - u)(T - v)$が$\binom{4}{2} = 6$個の計$4 + 6 = 10$個に限られるから、それらを差し引いて既約多項式の個数は$I_4(2) = 16 - 10 = 6$と直接求まる（<!--ref:frobenius-orbits#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (4)の次数恒等式$4^2 = 1 \cdot 4 + 2\,I_4(2)$からも$I_4(2) = 6$と一致する）。

さらに6個すべてを具体的に書き出そう。$T^2 + aT + b \in \mathbb{F}_4[T]$が可約であるのは$\mathbb{F}_4$内に根を持つときに限る。$b = 0$なら$T = 0$が根ゆえ可約である。$b \in \mathbb{F}_4^\times$のとき、$\mathbb{F}_4$上の2乗写像$\varphi_2$は全単射（<!--ref:frobenius-orbits#prop-28-1|命題 {n}.1-->[命題 28.1](#prop-28-1)<!--/ref--> (2)）ゆえ$b = u^2$となる$u \in \mathbb{F}_4^\times$がただ1つ定まる（$1 = 1^2,\ \omega = (\omega + 1)^2,\ \omega + 1 = \omega^2$）。$T = uY$と変数変換すると$T^2 + aT + b = u^2(Y^2 + cY + 1)$（$c := a/u$）となる。ここで$\mathbb{F}_4$の各元$c$を調べよう：
- $c = 0$では$Y^2 + 1 = (Y + 1)^2$で可約。
- **$c = 1$では$Y^2 + Y + 1 = (Y - \omega)(Y - \omega - 1)$となり可約**（$\mathbb{F}_2$上では既約だった多項式が、拡大体$\mathbb{F}_4$へ移ると分解する例である）。
- $c = \omega$のとき$Y^2 + \omega Y + 1$に$Y = 0, 1, \omega, \omega + 1$を順に代入すると、値は$1,\ \omega,\ 1,\ \omega$となりすべて非零である（$\omega^2 = \omega + 1$および$(\omega + 1)^2 = \omega$に注意）。よって既約である。
- $c = \omega + 1$のとき$Y^2 + (\omega + 1)Y + 1$に$Y = 0, 1, \omega, \omega + 1$を順に代入すると、値は$1,\ \omega + 1,\ \omega + 1,\ 1$となりすべて非零である。よって既約である。

各$b \in \{1, \omega, \omega + 1\}$（3通り）について$a = u c$（$c \in \{\omega, \omega + 1\}$の2通り）を計算すると、ちょうど$3 \times 2 = 6$個のモニック既約多項式

$$
\begin{aligned}
T^2 + \omega T + 1, &\qquad T^2 + (\omega + 1)T + 1, \\
T^2 + T + \omega, &\qquad T^2 + \omega T + \omega, \\
T^2 + (\omega + 1)T + (\omega + 1), &\qquad T^2 + T + (\omega + 1)
\end{aligned}
$$

が得られる。なお、$\mathbb{F}_2[X]$上の次数$4$のモニック既約多項式3個を<!--ex:frobenius-orbits#exr-28-1|問題 {n}.1-->[問題 28.1](../exercises/ex28.md#exr-28-1)<!--/ex-->で初めて決定し、それらを$\mathbb{F}_4[X]$上で分解するとちょうど上記6個の2次既約多項式が得られることも同問で確かめる。

**手計算による検証 2（$\mathbb{F}_9[T]$ の $d = 2$：$q = 9$）.**
$\mathbb{F}_9[T]$のモニック$2$次多項式は全部で$9^2 = 81$個あり、そのうち可約なものは$1$次式の平方$(T - u)^2$が$9$個、相異なる$1$次式の積$(T - u)(T - v)$が$\binom{9}{2} = 36$個の計$9 + 36 = 45$個である。これを差し引けば、既約多項式の個数は$I_9(2) = 81 - 45 = 36$と直接求まる（<!--ref:frobenius-orbits#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (4)の$9^2 = 1 \cdot 9 + 2\,I_9(2)$とも一致する）。標数$3$では$2^{-1} = 2 = -1$なので、モニック2次多項式を平方完成すると

$$
T^2 + aT + b = (T - a)^2 - (a^2 - b) \qquad (a, b \in \mathbb{F}_9)
$$

となる（展開すれば$(T - a)^2 = T^2 - 2aT + a^2 = T^2 + aT + a^2$ゆえ恒等式である）。したがって$T^2 + aT + b$が$\mathbb{F}_9[T]$で既約であるための必要十分条件は、判別式$\Delta := a^2 - b$が$\mathbb{F}_9$内の平方元でないことである。巡回群$\mathbb{F}_9^\times = \langle \gamma\rangle$（位数$8$、$\gamma = 1 + j$）では、非零平方元が偶数冪$1, \gamma^2, \gamma^4, \gamma^6$の4個、非平方元が奇数冪$\gamma = 1 + j,\ \gamma^3 = 1 + 2j,\ \gamma^5 = 2 + 2j,\ \gamma^7 = 2 + j$の4個であり、これに$0 = 0^2$を加えた$\mathbb{F}_9$の平方元は5個である。よって各$a \in \mathbb{F}_9$（9通り）に対し$b = a^2 - \Delta$を決める$\mathbb{F}_9$の非平方元$\Delta$が4通りずつ存在し、計$9 \times 4 = 36$個の既約多項式がすべて尽くされる。

以上の手計算では、次数$d = 2$に対して全モニック多項式$q^2$個から可約式$q + \binom{q}{2}$個を直接差し引くことで$I_q(2) = \frac{q^2 - q}{2}$を得た。一般の合成数次数$n$になると約数ごとの軌道の差し引きは複雑になるが、<!--ref:frobenius-orbits#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref--> (4)ですでに証明した等式$q^n = \sum_{d \mid n} d\,I_q(d)$は任意の$n \in \mathbb{N}$に対する約数和の形をしている。次章（<!--ch:frobenius-function-field-->[第29章](./ch29-frobenius-and-polynomial-zeta.md)<!--/ch-->）では、この同じ等式が多項式環$\mathbb{F}_q[T]$のゼータ関数のオイラー積と対数微分から自然に現れることを確かめ、メビウスの反転公式（<!--ref:arithmetic-abel#thm-1-2|第{n}章 定理 {n}.2-->[第1章 定理 1.2](./ch01-arithmetic-and-abel-summation.md#thm-1-2)<!--/ref-->）によって任意の次数$d$に対する$I_q(d)$の一般公式と平方根誤差評価を証明する（次章の予告）。

---

<a id="sec-28-4"></a>
## §28.4 演習問題

本章の内容を具体例と証明によって定着させるため、以下の演習問題を用意した。ヒントと完全な解答は<!--ex:frobenius-orbits|演習問題ページ-->[演習問題ページ](../exercises/ex28.md)<!--/ex-->を参照せよ。

1. **問題 28.1（計算・構成｜★★☆）**
   $X^3 + X + 1 \in \mathbb{F}_2[X]$を用いて$\mathbb{F}_8$の非零元をべきで表し全元の$\varphi_2$-軌道・最小多項式から$X^8 - X$を分解し、さらに$\mathbb{F}_{16}$の全部分体と$\mathbb{F}_{16} \setminus \mathbb{F}_4$の$12$元の長さ$4$の軌道から$I_2(4) = 3$および$4$次既約多項式$3$個を決定したうえで、$4$乗フロベニウス$\mathrm{Frob}_4 = \varphi_2^2$により計$6$本の軌道へ分裂して$\mathbb{F}_4[X]$上の$2$次既約多項式$6$個に対応することを確かめよ（<!--ex:frobenius-orbits#exr-28-1|問題 {n}.1-->[問題 28.1](../exercises/ex28.md#exr-28-1)<!--/ex-->）。
2. **問題 28.2（証明・反例｜★★☆）**
   有限拡大$E = \mathbb{F}_{q^n}$におけるトレース$\operatorname{Tr}_{E/\mathbb{F}_q}(\alpha) := \sum_{j=0}^{n-1}\alpha^{q^j}$とノルム$\mathrm{N}_{E/\mathbb{F}_q}(\alpha) := \prod_{j=0}^{n-1}\alpha^{q^j}$の全射性を証明し、一方無限体$K = \mathbb{F}_p(T)$では$\varphi_p$の固定体が$\mathbb{F}_p$で拡大次数$[K : \mathbb{F}_p(T^p)] = p$となり、$F(X) = X^p - T^p \in \mathbb{F}_p(T^p)[X]$が$\mathbb{F}_p(T^p)[X]$で既約かつ$K[X]$で$(X - T)^p$と$p$重根に分解することを示せ（<!--ex:frobenius-orbits#exr-28-2|問題 {n}.2-->[問題 28.2](../exercises/ex28.md#exr-28-2)<!--/ex-->）。
3. **問題 28.3（計算｜★☆☆）**
   $X^3 - X - 1 \in \mathbb{F}_3[X]$の既約性を確かめ、$\mathbb{F}_{27} = \mathbb{F}_3(\alpha)$（$\alpha^3 - \alpha - 1 = 0$）において$3$乗フロベニウス$\sigma(x) = x^3$が$\sigma(\alpha) = \alpha + 1$を満たすことから$\alpha$の軌道と最小多項式を具体的に検算し、さらに$\mathbb{F}_{27}$における長さ$3$の軌道の総数と$I_3(3)$を求めよ（<!--ex:frobenius-orbits#exr-28-3|問題 {n}.3-->[問題 28.3](../exercises/ex28.md#exr-28-3)<!--/ex-->）。
4. **問題 28.4（証明・判定｜★☆☆）**
   $E = \mathbb{F}_{2^{12}}$の部分体$K_d = \operatorname{Fix}_E(\varphi_2^d)$（$d \mid 12$）について$2$つの部分体の交わりが$K_{d_1} \cap K_{d_2} = K_{\gcd(d_1, d_2)}$となることを証明し、具体的な組$(K_4, K_6)$、$(K_3, K_6)$、$(K_3, K_4)$について包含関係の有無と交わりの位数を判定せよ（<!--ex:frobenius-orbits#exr-28-4|問題 {n}.4-->[問題 28.4](../exercises/ex28.md#exr-28-4)<!--/ex-->）。

---

<a id="col-28-01"></a>
::: info 章末余白コラム：1880年の置換と1896年の素イデアル研究――素イデアルの上の冪写像と小さい体の軌道
#### 1. 1880年の置換の考察と1896年の公刊研究

本章で学んだ冪写像$x \mapsto x^p$および$x \mapsto x^q$には、ドイツの数学者**フェルディナント・ゲオルク・フロベニウス**（Ferdinand Georg Frobenius）の名が冠されている。もっとも、<!--ch:finite-fields-->[第27章](./ch27-polynomial-rings-and-finite-fields.md)<!--/ch-->の章末コラムで見た通り、素数冪位数の有限体においてすべての元が$x^{p^\nu} = x$を満たす事実自体は1830年のガロアの論文（[`[Gal1830]`](../references/bibliography.md#bib-gal1830)）にすでに現れている。そのため、有限体上の冪自己同型そのものの最初の発見や、それをフロベニウス写像と呼ぶ現代の名称の最初の命名までを単一の時点に帰して断定することはできない。

では、フロベニウス自身の仕事はどこにあったのか。ステーフェンハーヘンとレンストラの歴史解説（[`[SL96]`](../references/bibliography.md#bib-sl96) pp. 14, 16, 文献[17]）によれば、1880年の段階での考察と1896年に公刊された研究、そして素イデアルの上での冪写像の役割は次のように区別される。フロベニウスはすでに1880年の時点で、整数係数方程式を素数$p$を法として分解したときの既約因子の次数構成と、方程式のガロア群における根の**置換**の巡回型・分布との関係に到達していたが、その研究が論文（[`[SL96]`](../references/bibliography.md#bib-sl96) 文献[17]）として公刊されたのは1896年であった（[`[SL96]`](../references/bibliography.md#bib-sl96) p. 14）。この1896年の論文では、代数体の**素イデアル**とガロア群の置換との関係が主題として定式化され、有理素数$p$の上にある素イデアルを法とした剰余類（有限体）の上で**冪写像**として働く作用を通じて、素イデアルに対応するガロア群の置換が取り出されたのである（[`[SL96]`](../references/bibliography.md#bib-sl96) pp. 14, 16）。

#### 2. 小さい有限体の軌道との結びつき

この「素イデアルを法とした剰余体の上の冪写像が、根の置換の巡回軌道をつくる」という仕組みは、まさに本章で手を動かして確かめた小さい有限体の計算例そのものである。たとえば整数係数の多項式$X^2 + 1 \in \mathbb{Z}[X]$を素数$p = 3$を法として還元すると、<!--ref:frobenius-orbits#sec-28-3|§{n}.3-->[§28.3](#sec-28-3)<!--/ref-->の計算例2で扱った$\mathbb{F}_3[X]$の既約多項式$X^2 + 1$が得られる。その剰余体$\mathbb{F}_9 = \mathbb{F}_3[X]/(X^2 + 1)$の上で$3$乗写像$\varphi_3(x) = x^3$を作用させると、$2$つの根$j$と$2j = -j$は$j \leftrightarrow 2j$と互いに入れ替わって長さ$2$の軌道をなし、その軌道長$2$が$\bmod\,3$での既約因子の次数$2$と一致する。

同様に、<!--ex:frobenius-orbits#exr-28-3|問題 {n}.3-->[問題 28.3](../exercises/ex28.md#exr-28-3)<!--/ex-->で扱う$X^3 - X - 1$を$\bmod\,3$で考えれば、剰余体$\mathbb{F}_{27} = \mathbb{F}_3[X]/(X^3 - X - 1)$の上で$3$乗写像が$\alpha \mapsto \alpha + 1 \mapsto \alpha + 2 \mapsto \alpha$という長さ$3$の巡回軌道を描き、また<!--ref:frobenius-orbits#sec-28-3|§{n}.3-->[§28.3](#sec-28-3)<!--/ref-->と<!--ex:frobenius-orbits#exr-28-1|問題 {n}.1-->[問題 28.1](../exercises/ex28.md#exr-28-1)<!--/ex-->の$\mathbb{F}_{16}$では、基礎体を$\mathbb{F}_2$から$\mathbb{F}_4$へ広げて写像を$x \mapsto x^2$からその$2$回合成$x \mapsto x^4$へ切り替えると、長さ$4$の軌道が長さ$2$の$2$軌道へ分裂して$4$次既約式が$2$つの$2$次既約式へ分解する。<!--ref:frobenius-orbits#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref-->で証明した軌道と既約分解の対応は、第VI部（<!--ch:cm-fields-inert-primes-->[第43章](../outline.md#ch-cm-fields-inert-primes)<!--/ch-->）で数体の素イデアルの分解法則と不活性素数を学ぶとき、数体と有限体を結ぶ橋として再び姿を現すことになる。
:::
