# 第<!--chnum:finite-fields-->26<!--/chnum-->章 有限体の小宇宙をつくる——多項式環の素因数分解と有限体$\mathbb{F}_q$の構成

<!--ch:pnt-->[第25章](../outline.md#ch-pnt)<!--/ch-->で私たちは、実軸と虚数の世界をつなぐ古典的手法を極限まで研ぎ澄まし、ついに**素数定理**を完全証明した。しかし同時に、素数$p$が刻む真の揺らぎ——リーマン予想が予言する平方根規模の誤差$\psi(x) - x = O(\sqrt{x}(\log x)^2)$——へ迫ろうとした瞬間、巨大な壁が立ちはだかることも見抜いた。極$s = 1$の局所的な反発力に頼る古典的手法は、直線$\operatorname{Re}(s) = 1$のすぐ左側から幅$o(1)$だけ踏み込むのが精一杯であり、臨界線$\operatorname{Re}(s) = \frac{1}{2}$へは一歩も近づけないのである。

では、人類はどうやってこの「古典的手法の壁」を突破するヒントを掴んだのだろうか。答えは、整数$\mathbb{Z}$の世界を離れて**「別の数学的宇宙」**へ旅立つことにあった。その宇宙の舞台こそが、本章でゼロから構築する**有限体**（finite field）$\mathbb{F}_q$と、その上の**多項式環**（polynomial ring）$\mathbb{F}_q[T]$である。

無限個の数が果てしなく続く整数$\mathbb{Z}$に対し、有限体$\mathbb{F}_q$はたった有限個$q$個の元だけからなり、しかも足し算・引き算・掛け算に加えて「$0$以外の数で割る割り算」までが完全に閉じる小さな数体系である。驚くべきことに、この有限体の上で多項式の掛け算を考えると、整数の素因数分解と瓜二つの**一意分解定理**が成り立ち、既約多項式が「多項式世界の素数」として振る舞う。さらに次章以降で明らかにされる通り、この平行世界には整数$\mathbb{Z}$には備わっていない魔法の対称性——**フロベニウス自己準同型**——が宿っている。そのおかげで、有限体上の代数曲線に対して定義される「もう一つのリーマン予想」は、<!--ch:hasse-derivatives,stepanov-->[第29章](../outline.md#ch-hasse-derivatives)・[第30章](../outline.md#ch-stepanov)<!--/ch-->で完全証明する**ステパノフ法**によって、初等的な多項式の計算だけで見事に解かれてしまうのである。

そして何より重要なことに、ステパノフ法が確立した「高い重複度を持つ補助構成を作り、上界との衝突で平方根の壁を破る」という設計図こそが、2026年11月に**レヴェント・アルポゲ**（Levent Alpöge）らが達成したリーマン予想およびディリクレ$L$関数の一般化リーマン予想の証明（[`[Alp26]`](../references/bibliography.md#bib-alp26)）を貫く直接の原型となった。さらに、本章で築く有限アーベル群の位数計算や剰余体の構造は、<!--ch:dirichlet-characters-->[第32章](../outline.md#ch-dirichlet-characters)<!--/ch-->のディリクレ指標や、第V部（<!--ch:number-fields-->[第35章](../outline.md#ch-number-fields)<!--/ch-->以降）で整数環を素イデアルで割って「不活性素数」を生み出す舞台の土台にもなる。

本書では読者が抽象代数をまだ学んでいないことを前提とし、まずは時計の文字盤の上の算数$\mathbb{Z}/m\mathbb{Z}$から出発する。「なぜ$\mathbb{Z}/4\mathbb{Z}$では割り算が壊れるのに、別の仕掛けで$4$個の元からなる体$\mathbb{F}_4$を作れるのか」を自分の手で確かめながら、有限体の小宇宙を一点の曇りもなく組み上げていこう。

---

<a id="sec-26-1"></a>
## §26.1 環・イデアル・体と剰余環の構築

::: prereq
### 定義 1.1（整除・最大公約数・互いに素） | <!--ref:arithmetic-abel#def-1-1|第{n}章 §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-arithmetic-and-abel-summation.md#def-1-1)<!--/ref-->
整数$a \in \mathbb{Z}$と自然数$d \in \mathbb{N}$に対し$a = dk$となる$k \in \mathbb{Z}$があるとき$d \mid a$と書き、$(a, b) \ne (0, 0)$の公約数の最大値を$\gcd(a, b)$と表す。$\gcd(a, b) = 1$のとき$a$と$b$は互いに素であるという。

### 補題 1.1（ベズーの補題とユークリッドの補題） | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
任意の$(a, b) \in \mathbb{Z}^2 \setminus \{(0, 0)\}$に対し$ax + by = \gcd(a, b)$を満たす$x, y \in \mathbb{Z}$が存在する。また素数$p$に対し$p \mid ab$ならば$p \mid a$または$p \mid b$である。
:::

実数$\mathbb{R}$や複素数$\mathbb{C}$、有理数$\mathbb{Q}$では、$0$以外のどんな数でも自由に割り算ができる。一方、整数$\mathbb{Z}$では足し算・引き算・掛け算は自由にできるが、$2$で$1$を割ることはできない。では、数の世界の大きさを**有限個**に縮めたとき、どこまで四則演算のルールを保てるだろうか。

たとえば$12$時間の時計の文字盤を思い浮かべ、$6$で割った余りの世界（余り$0, 1, 2, 3, 4, 5$の$6$個の世界）で掛け算をしてみよう。すると

$$
2 \times 3 = 6 \equiv 0 \pmod{6}
$$

となり、$0$でない数同士を掛けたのに結果が$0$になってしまう。この世界では「$2x \equiv 1 \pmod 6$」を満たす$x$は存在しない（もし存在すれば両辺に$3$を掛けて$0 \equiv 6x \equiv 3 \pmod 6$という矛盾が生じる）。同様に$4$で割った余りの世界でも$2 \times 2 \equiv 0 \pmod 4$が起きるため、$2$で割ることができない。ところが素数$5$で割った余りの世界（$0, 1, 2, 3, 4$）では、

$$
\begin{aligned}
1 \times 1 &\equiv 1, \\
2 \times 3 &\equiv 1, \\
4 \times 4 &\equiv 1 \pmod{5}
\end{aligned}
$$

となって、$0$以外のすべての元に逆元が存在する。

この違いを見極め、整数$\mathbb{Z}$、有理数$\mathbb{Q}$、余りの世界、そして後に扱う多項式の世界を統一的な言葉で語れるように、最小限の公理から代数構造を定義しよう。

<a id="def-26-1"></a>
> **定義 26.1（アーベル群・可換環・整域・体と単元群）**
> 1. 集合$G$とその上の二項演算$\star\colon G \times G \to G$の組$(G, \star)$が次の4条件を満たすとき、$(G, \star)$を**アーベル群**（abelian group）または**可換群**（commutative group）という：
>    - **結合律**：すべての$a, b, c \in G$に対し$(a \star b) \star c = a \star (b \star c)$。
>    - **単位元の存在**：ある$e \in G$が存在して、すべての$a \in G$に対し$a \star e = e \star a = a$。
>    - **逆元の存在**：各$a \in G$に対し、ある$b \in G$が存在して$a \star b = b \star a = e$。
>    - **可換律**：すべての$a, b \in G$に対し$a \star b = b \star a$。
>
>    単位元$e$と各$a$の逆元はそれぞれ一意に定まる<!--mn:mn-26-1-->。加法的に書くときは単位元を$0$、$a$の逆元を$-a$と書き、乗法的に書くときは単位元を$1$、$a$の逆元を$a^{-1}$と書く。また空でない部分集合$H \subseteq G$が$G$の演算に関して再び群となるとき（すなわち$e \in H$かつ$a, b \in H \implies a \star b^{-1} \in H$を満たすとき）、$H$を$G$の**部分群**（subgroup）という。
> 2. 集合$R$と2つの二項演算$+$（加法）および$\cdot$（乗法）の組$(R, +, \cdot)$が次の3条件を満たすとき、$R$を**可換環**（commutative ring、本書では単位元付きを標準とする）という：
>    - $(R, +)$は単位元$0_R$（文脈上明らかなときは$0$）を持つアーベル群である。
>    - 乗法$\cdot$は結合律と可換律を満たし、乗法単位元$1_R \in R$（または$1$）が存在してすべての$a \in R$に対し$1_R \cdot a = a \cdot 1_R = a$が成り立つ。
>    - **分配律**：すべての$a, b, c \in R$に対し$a(b + c) = ab + ac$および$(a + b)c = ac + bc$が成り立つ（積$a \cdot b$は単に$ab$と略記する）。
>
>    可換環$R$の空でない部分集合$S \subseteq R$が$0_R, 1_R \in S$を含み加法・減法・乗法で閉じているとき、$S$を$R$の**部分環**（subring）という。
> 3. 可換環$R$の元$u \in R$に対し、$uv = 1_R$を満たす$v \in R$が存在するとき、$u$を$R$の**単元**（unit）または**可逆元**（invertible element）といい、単元全体の集合を$R^\times$で表して$R$の**単元群**（unit group）という。
> 4. 可換環$R$が$1_R \ne 0_R$を満たし、かつ「$ab = 0_R$ならば$a = 0_R$または$b = 0_R$」を満たすとき、$R$を**整域**（integral domain）という<!--mn:mn-26-2-->。
> 5. 可換環$K$が$1_K \ne 0_K$を満たし、かつ$0_K$以外のすべての元が単元であるとき、すなわち$K^\times = K \setminus \{0_K\}$であるとき、$K$を**体**（field）という。体$K$の部分環$F \subseteq K$がそれ自身体となるとき、$F$を$K$の**部分体**（subfield）という。
> 6. 2つの可換環$R, S$の間の写像$\varphi\colon R \to S$がすべての$a, b \in R$に対して
>
>    $$
>    \begin{aligned}
>    \varphi(a + b) &= \varphi(a) + \varphi(b), \\
>    \varphi(ab) &= \varphi(a)\varphi(b), \\
>    \varphi(1_R) &= 1_S
>    \end{aligned}
>    $$
>
>    を満たすとき、$\varphi$を**環準同型**（ring homomorphism）という。全単射である環準同型を**環同型**（ring isomorphism）、とくに体と体の間の環準同型を**体準同型**（field homomorphism）、全単射である体準同型を**体同型**（field isomorphism）といい、同型写像が存在することを$R \cong S$と書く。

::: margin mn-26-1 | 公理からの基本確認 | 単位元$e$と各$a$の逆元はそれぞれ一意に定まる
もし$e, e'$がともに単位元なら$e = e \star e' = e'$ゆえ単位元はただ1つです。また$a$の逆元として$b, b'$があれば、結合律により$b = b \star e = b \star (a \star b') = (b \star a) \star b' = e \star b' = b'$となり、逆元もただ1つに決まります。この一意性のおかげで「逆元$a^{-1}$」という記号が矛盾なく使えます。
:::

::: margin mn-26-2 | 整域と零因子 | 整域
$a \ne 0_R$かつ$b \ne 0_R$でありながら$ab = 0_R$となる元$a$を**零因子**（zero divisor）と呼びます。整域とは「零因子を持たない非自明な可換環」のことです。たとえば$\mathbb{Z}$は整域ですが、$\mathbb{Z}/6\mathbb{Z}$では$2 \cdot 3 \equiv 0$となるため整域ではありません。
:::

定義の公理から直ちに導かれる基礎法則を確かめておこう。まず可換環$R$において、任意の$a \in R$に対し

$$
0 \cdot a = (0 + 0)a = 0 \cdot a + 0 \cdot a
$$

であるから、両辺に$-(0 \cdot a)$を加えると$0 \cdot a = 0$を得る。また$a + (-1)a = (1 + (-1))a = 0 \cdot a = 0$であるから$(-1)a = -a$であり、さらに

$$
(-a)(-b) = (-1)a \cdot (-1)b = (-1)^2 ab = ab
$$

も従う（ここで$(-1)^2 = (-1)(-1)$は$1 + (-1) = 0$に$-1$を掛けて$-1 + (-1)^2 = 0$となることから$1$に等しい）。また、もし$1_R = 0_R$となる環（零環）なら任意の$a \in R$が$a = 1_R \cdot a = 0_R \cdot a = 0_R$となって$R = \{0_R\}$の1点に潰れてしまうため、整域や体では$1 \ne 0$を明示的に課すのである。

単元群$R^\times$が乗法のもとでアーベル群をなすことも容易に確認できる：$1 \cdot 1 = 1$ゆえ$1 \in R^\times$であり、$u, v \in R^\times$に対して$u^{-1}, v^{-1} \in R$が存在すれば$(uv)(u^{-1}v^{-1}) = (uu^{-1})(vv^{-1}) = 1$かつ$(u^{-1})u = 1$より$uv \in R^\times$および$u^{-1} \in R^\times$が成り立つ。

体と整域の関係には、有限集合特有の極めて美しい性質がある。まず任意の体$K$は整域である。実際、$K$において$ab = 0$かつ$a \ne 0$ならば、$a \in K^\times$ゆえ両辺に左から$a^{-1}$を掛けて$b = a^{-1}(ab) = a^{-1}\cdot 0 = 0$を得るからである。一方、$\mathbb{Z}$は整域だが体ではない。しかし**元の個数が有限ならば、整域と体は完全に一致する**。

実際、有限整域$R$と任意の$a \in R \setminus \{0\}$をとると、左掛け算写像$L_a\colon R \to R,\ x \mapsto ax$について、もし$L_a(x) = L_a(y)$すなわち$ax = ay$ならば$a(x - y) = 0$となり、$R$が整域で$a \ne 0$ゆえ$x - y = 0$すなわち$x = y$が従う（これを整域の**簡約律** cancellation lawという）。したがって$L_a$は有限集合$R$から自身への単射である。有限集合から自身への単射は必ず全射であるため、ある$b \in R$が存在して$L_a(b) = ab = 1$となる！ ゆえにすべての有限整域は体であり、$x \mapsto ax$が全単射であることから一次方程式$ax = c$は常にただ1つの解$x = a^{-1}c$を持つ。

さて、体$\mathbb{R}$に$T^2 + 1 = 0$の解を付け加えて複素数体$\mathbb{C}$を作ったように、新しい体を作る最も強力な方法は「大きな環$R$から、ある部分集合$I$の元をすべて$0$とみなして同一視する（剰余環$R/I$をとる）」ことである。このとき、同一視したあとの世界で足し算と掛け算が矛盾なく定義できるためには、$0$とみなす集合$I$は単なる部分環ではなく、$R$の任意の元を掛けても$I$の中に留まるという性質——**イデアル**——を満たさねばならない。なぜかといえば、$a$と$a + x\ (x \in I)$、$b$と$b + y\ (y \in I)$をそれぞれ同一視したとき、積の差

$$
(a + x)(b + y) - ab = ay + bx + xy
$$

が再び$I$に吸収されて「$0$と同じ」とみなされる必要があるからだ。

<a id="def-26-2"></a>
> **定義 26.2（イデアル・単項イデアル・極大イデアルと剰余環）**
> 可換環$R$の空でない部分集合$I \subseteq R$が次の2条件を満たすとき、$I$を$R$の**イデアル**（ideal）という：
> 1. 任意の$x, y \in I$に対して$x + y \in I$（および$-x \in I$、ただし次の条件で$r = -1$をとれば自動的に従う）。
> 2. 任意の$r \in R$と任意の$x \in I$に対して$rx \in I$（吸収律）。
>
> とくに$1$つの元$c \in R$から生成される集合
>
> $$
> (c) := cR = \{cr : r \in R\}
> $$
>
> は$R$のイデアルとなり、これを$c$が生成する**単項イデアル**（principal ideal）という。さらにイデアル$M \subsetneq R$が、$M \subseteq J \subseteq R$を満たす任意のイデアル$J$に対して$J = M$または$J = R$に限られるとき、$M$を$R$の**極大イデアル**（maximal ideal）という。
>
> イデアル$I \subseteq R$に対して、$a \in R$の**剰余類**（coset）を$a + I := \{a + x : x \in I\}$と定義し、剰余類全体の集合を
>
> $$
> R/I := \{a + I : a \in R\}
> $$
>
> と記す。

ここで剰余環$R/I$が体になる条件、準同型定理、時計の算数$\mathbb{Z}/m\mathbb{Z}$が体になる条件、そして「任意の有限体の元の個数は必ず素数の冪になる」という決定的な制約を一気に証明しよう。

<a id="lem-26-1"></a>
> **補題 26.1（剰余環・極大イデアルによる体判定・素体$\mathbb{F}_p$と有限体の位数制約）**
> 1. （**剰余環の構成と環準同型定理**）可換環$R$とイデアル$I \subseteq R$に対し、$a \sim b \iff a - b \in I$は同値関係であり、$a + I = b + I \iff a - b \in I$が成り立つ。$R/I$上に
>
>    $$
>    \begin{aligned}
>    (a + I) + (b + I) &:= (a + b) + I, \\
>    (a + I)(b + I) &:= ab + I
>    \end{aligned}
>    $$
>
>    と定めると、両演算は代表元$a, b$の選び方に依らず良定義され、$(R/I, +, \cdot)$は零元$0 + I = I$、単位元$1 + I$を持つ可換環（**剰余環** quotient ring）となる。また$I \subsetneq R \iff 1_R \notin I \iff 1 + I \ne 0 + I$である。さらに任意の環準同型$\Phi\colon R \to S$に対し、核$\ker\Phi := \{a \in R : \Phi(a) = 0_S\}$は$R$のイデアルであり、像$\operatorname{Im}\Phi := \{\Phi(a) : a \in R\}$は$S$の部分環であって、写像
>
>    $$
>    \begin{aligned}
>    \overline{\Phi}\colon R/\ker\Phi &\longrightarrow \operatorname{Im}\Phi, \\
>    a + \ker\Phi &\longmapsto \Phi(a)
>    \end{aligned}
>    $$
>
>    は環同型を与える。
> 2. （**極大イデアルと体の対応**）可換環$R$のイデアル$I \subseteq R$に対して、剰余環$R/I$が体であることと、$I$が$R$の極大イデアルであることは同値である。
> 3. （**$\mathbb{Z}/m\mathbb{Z}$の構造と素体$\mathbb{F}_p$**）整数$m \ge 2$に対し、単項イデアル$(m) = m\mathbb{Z}$による剰余環$\mathbb{Z}/m\mathbb{Z}$はちょうど$m$個の元$\{0 + m\mathbb{Z}, 1 + m\mathbb{Z}, \dots, (m - 1) + m\mathbb{Z}\}$からなり、その単元群は
>
>    $$
>    (\mathbb{Z}/m\mathbb{Z})^\times = \{a + m\mathbb{Z} : 1 \le a \le m,\ \gcd(a, m) = 1\}
>    $$
>
>    に一致する。したがって$\mathbb{Z}/m\mathbb{Z}$が体であること（および整域であること）と、$m$が素数$p \in \mathcal{P}$であることは同値である。素数$p$に対する体$\mathbb{Z}/p\mathbb{Z}$を**素体**（prime field）と呼び、$\mathbb{F}_p$と記す。
> 4. （**有限体の位数制約**）任意の体$K$に対して、$K$の元の個数$\#K$が有限であるならば、ある素数$p \in \mathcal{P}$と正の整数$r \in \mathbb{N}$が存在して$\#K = p^r$が成り立つ。

**証明.** 1. $x \in I$に対し$-x = (-1)x \in I$ゆえ、$0 = a - a \in I$（反射律）、$a - b \in I \implies b - a = -(a - b) \in I$（対称律）、$a - b \in I$かつ$b - c \in I \implies a - c = (a - b) + (b - c) \in I$（推移律）が成り立ち、$\sim$は同値関係でその同値類が$a + I$である。いま$a + I = a' + I$かつ$b + I = b' + I$ならば$a - a' \in I$かつ$b - b' \in I$より、

$$
\begin{aligned}
(a + b) - (a' + b') &= (a - a') + (b - b') \in I, \\
ab - a'b' &= a(b - b') + (a - a')b' \in I
\end{aligned}
$$

が成り立つため（吸収律により$a(b - b'), (a - a')b' \in I$）、和と積の定義は代表元に依らない。結合律・可換律・単位元・逆元・分配律はすべて$R$における対応する等式に$+ I$を付すだけで従う。また$1_R \in I$ならば任意の$r \in R$に対して$r = r \cdot 1_R \in I$となり$I = R$、逆に$I = R$なら$1_R \in I$であるから、$I \subsetneq R \iff 1_R \notin I \iff 1 + I \ne 0 + I$である。

$\Phi\colon R \to S$に対しては、$\Phi(0_R) = \Phi(0_R + 0_R) = \Phi(0_R) + \Phi(0_R)$より$\Phi(0_R) = 0_S$ゆえ$0_R \in \ker\Phi$であり、$x, y \in \ker\Phi,\ r \in R$ならば$\Phi(x + y) = 0_S + 0_S = 0_S$および$\Phi(rx) = \Phi(r)\cdot 0_S = 0_S$となるから$\ker\Phi$はイデアルである。像$\operatorname{Im}\Phi$が部分環であることも定義から直ちに従う。さらに$a + \ker\Phi = a' + \ker\Phi \iff a - a' \in \ker\Phi \iff \Phi(a - a') = 0_S \iff \Phi(a) = \Phi(a')$であるから（ここで$\Phi(-a') = -\Phi(a')$は$\Phi(a') + \Phi(-a') = \Phi(0_R) = 0_S$より従う）、$\overline{\Phi}$は良定義かつ単射であり、$\operatorname{Im}\Phi$の定義より全射であり、$\Phi$の準同型性から環準同型（したがって環同型）である。

2. （$\implies$）$R/I$が体であると仮定する。まず$1 + I \ne 0 + I$ゆえ(1)より$I \subsetneq R$である。$I \subsetneq J \subseteq R$となるイデアル$J$を任意にとると、$a \in J \setminus I$が選べる。すると$a + I \ne 0 + I$であるから体$R/I$において逆元$b + I$が存在し、$(a + I)(b + I) = 1 + I$すなわち$1 - ab \in I \subseteq J$となる。$a \in J$と吸収律より$ab \in J$であるから$1 = (1 - ab) + ab \in J$となり、任意の$r \in R$について$r = r \cdot 1 \in J$ゆえ$J = R$である。よって$I$は極大イデアルである。

（$\Longleftarrow$）$I$が極大イデアルであると仮定する。$I \subsetneq R$より$1 + I \ne 0 + I$である。任意の$a + I \ne 0 + I$（すなわち$a \notin I$）をとり、集合

$$
J := I + aR = \{x + ar : x \in I,\ r \in R\}
$$

を考えると、$J$はイデアルの条件を満たし、$I \subseteq J$かつ$a = 0 + a\cdot 1 \in J \setminus I$ゆえ$I \subsetneq J$である。極大性より$J = R$でなければならないので$1 \in J$、すなわち$1 = x + ab$となる$x \in I,\ b \in R$が存在する。すると$1 - ab = x \in I$より$(a + I)(b + I) = 1 + I$となるから、$R/I$は体である。

3. 任意の整数$n \in \mathbb{Z}$は除法の原理により$n = qm + r\ (0 \le r \le m - 1)$と表せて$n - r \in m\mathbb{Z}$ゆえ$n + m\mathbb{Z} = r + m\mathbb{Z}$となる。一方$0 \le r < r' \le m - 1$に対して$0 < r' - r < m$は$m$で割り切れないので$r + m\mathbb{Z} \ne r' + m\mathbb{Z}$であり、$\#(\mathbb{Z}/m\mathbb{Z}) = m$である。

次に$a + m\mathbb{Z} \in (\mathbb{Z}/m\mathbb{Z})^\times$は、ある$x \in \mathbb{Z}$が存在して$ax - 1 \in m\mathbb{Z}$、すなわちある$y \in \mathbb{Z}$に対し$ax + my = 1$が成り立つことと同値である。<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref--> (1)（ベズーの等式と公約数の整除性）より、この条件は$\gcd(a, m) = 1$と同値である。代表元$a$を$1 \le a \le m$にとれば単元群の表示が得られる。とくに$\mathbb{Z}/m\mathbb{Z}$が体となるのは非零元$1, 2, \dots, m - 1$がすべて$m$と互いに素のとき、すなわち$m$が素数のときのみである（合成数$m = ab\ (1 < a, b < m)$では$(a + m\mathbb{Z})(b + m\mathbb{Z}) = 0 + m\mathbb{Z}$となるため整域ですらない）。

4. 任意の体$K$に対し、整数$n \in \mathbb{Z}$を$n \cdot 1_K$（$n > 0$なら$1_K$を$n$個足したもの、$n = 0$なら$0_K$、$n < 0$なら$(-n) \cdot (-1_K)$）へ送る写像$\iota\colon \mathbb{Z} \to K$を考えると、分配律から$\iota$は環準同型となる<!--mn:mn-26-3-->。もし$\#K < \infty$ならば、無限集合$\mathbb{Z}$から有限集合$K$への写像$\iota$は単射ではあり得ない（鳩の巣原理）ため、$\iota(m) = \iota(n)$となる$m < n$が存在し、$d := n - m \in \mathbb{N}$に対して$\iota(d) = 0_K$となる。集合$\{d \in \mathbb{N} : \iota(d) = 0_K\}$は非空ゆえ最小元$p \in \mathbb{N}$を持つ。

まず$1_K \ne 0_K$より$p \ge 2$であり、除法の原理から$\ker\iota = p\mathbb{Z}$となる（任意の$k \in \ker\iota$を$k = qp + r\ (0 \le r < p)$と書けば$\iota(r) = 0_K$、よって$p$の最小性から$r = 0$）。もし$p = ab\ (1 < a, b < p)$と分解すれば$0_K = \iota(p) = \iota(a)\iota(b)$となり、体$K$が整域であることから$\iota(a) = 0_K$または$\iota(b) = 0_K$となって$p$の最小性に矛盾する。ゆえに$p$は素数であり（この$p$を体$K$の**標数** characteristicという）、(1)の準同型定理より$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z} \cong \operatorname{Im}\iota \subseteq K$、すなわち単射体準同型$\iota_K\colon \mathbb{F}_p \hookrightarrow K$が得られる。

この埋め込みを通じて$\mathbb{F}_p$を$K$の部分体とみなせば（$c \in \mathbb{F}_p$と$v \in K$の積を$\iota_K(c) \cdot v$と定める）、$K$は体$\mathbb{F}_p$上のベクトル空間の公理をすべて満たす。有限集合$K$の中で$\mathbb{F}_p$上線形独立なベクトルの組の個数は$\#K$以下なので、最大の個数$r \in \mathbb{N}$を与える線形独立な組$e_1, \dots, e_r \in K$をとることができる（$1_K \ne 0_K$ゆえ$r \ge 1$）。任意の$v \in K$に対して組$\{e_1, \dots, e_r, v\}$は最大性により線形従属となるため、

$$
\begin{aligned}
&a_1 e_1 + \cdots + a_r e_r + b v = 0_K \\
&\qquad (a_j, b \in \mathbb{F}_p,\ \text{すべては}0\text{でない})
\end{aligned}
$$

が成り立つ。もし$b = 0$なら$e_1, \dots, e_r$の線形独立性に反するので$b \ne 0$、よって$v = \sum_{j=1}^r (-b^{-1}a_j)e_j$と線形結合で表せる。さらに表現の一意性も線形独立性から直ちに従う（$\sum c_j e_j = \sum c'_j e_j \implies \sum (c_j - c'_j)e_j = 0_K \implies c_j = c'_j$）。したがって写像

$$
\begin{aligned}
\mathbb{F}_p^r &\longrightarrow K, \\
(c_1, \dots, c_r) &\longmapsto c_1 e_1 + \cdots + c_r e_r
\end{aligned}
$$

は全単射であり、$\#K = (\#\mathbb{F}_p)^r = p^r$が証明された。$\blacksquare$

::: margin mn-26-3 | 体の標数 | 写像$\iota\colon \mathbb{Z} \to K$
体$K$の標数が$0$（$\ker\iota = \{0\}$）のとき、$K$は有理数体$\mathbb{Q}$と同型な部分体（たとえば$\mathbb{Q}, \mathbb{R}, \mathbb{C}$）を含みます。逆に有限体では鳩の巣原理により必ず標数が素数$p$になります。標数$p$の世界では「$1$を$p$回足すと$0$に戻る」ため、微分の計算や二項展開に通常の世界と全く異なる現象（次の節以降で見る通り！）が起きます。
:::

補題 26.1 (4) によって、**位数$6$や位数$10$や位数$12$の有限体は宇宙のどこを探しても絶対に存在しない**ことが確定した。有限体の位数は必ず素数の冪$q = p^r$に限られる。しかし$\mathbb{Z}/4\mathbb{Z}$や$\mathbb{Z}/9\mathbb{Z}$は零因子を持つため体ではない。では位数$4 = 2^2$や$9 = 3^2$の体は本当に存在するのだろうか？ それを生み出す舞台こそが、次節の**多項式環$\mathbb{F}[T]$**である。

---

<a id="sec-26-2"></a>
## §26.2 多項式環$\mathbb{F}[T]$の算術の基本定理

::: prereq
### 定理 1.1（算術の基本定理） | <!--ref:arithmetic-abel#thm-1-1|第{n}章 §{n}.1 定理 {n}.1-->[第1章 §1.1 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
$2$以上の任意の自然数$n$は素数の冪の積として順序を除きただ1通りに分解される。

### 定義 26.1（アーベル群・可換環・整域・体と単元群） | <!--ref:finite-fields#def-26-1|第{n}章 §{n}.1 定義 {n}.1-->[第26章 §26.1 定義 26.1](#def-26-1)<!--/ref-->
可換環・整域・体・単元群$R^\times$・環準同型および体同型の定義と、整域における簡約律。

### 定義 26.2（イデアル・単項イデアル・極大イデアルと剰余環） | <!--ref:finite-fields#def-26-2|第{n}章 §{n}.1 定義 {n}.2-->[第26章 §26.1 定義 26.2](#def-26-2)<!--/ref-->
イデアル・単項イデアル$(c)$・極大イデアルおよび剰余環$R/I$の定義。

### 補題 26.1（極大イデアルによる体判定と素体） | <!--ref:finite-fields#lem-26-1|第{n}章 §{n}.1 補題 {n}.1-->[第26章 §26.1 補題 26.1](#lem-26-1)<!--/ref-->
環準同型定理、$R/I$が体であることと$I$が極大イデアルであることの同値性、および素体$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$。
:::

実数の世界$\mathbb{R}$では方程式$T^2 + 1 = 0$が解を持たないが、多項式環$\mathbb{R}[T]$において単項イデアル$(T^2 + 1)$で割った剰余環$\mathbb{R}[T]/(T^2 + 1)$を作ると、$i := T + (T^2 + 1)$が$i^2 + 1 = 0$を満たす複素数体$\mathbb{C}$が誕生する。これとまったく同じ仕組みを素体$\mathbb{F}_p$の上で実行したい。そのためにはまず、多項式環$\mathbb{F}[T]$において「割り算（除法の原理）」「最大公約数」「素因数分解の一意性」が整数$\mathbb{Z}$と同じように成り立つことを厳密に証明する必要がある。

ここで有限体の上で多項式を扱う際に、初学者が最も陥りやすい落とし穴に先回りして注意しておこう。高校までの数学では多項式を「値$x \mapsto f(x)$を返す関数」と同一視することが多いが、有限体上では**形式的な多項式**と**関数としての値**は別物である！ たとえば$\mathbb{F}_2 = \{0, 1\}$の上で多項式$T^2 + T$を考えると、$0^2 + 0 = 0$かつ$1^2 + 1 = 2 \equiv 0 \pmod 2$であるから、$\mathbb{F}_2$のどの元を代入しても$0$になる。しかし係数が$(0, 1, 1)$である多項式$T^2 + T$は零多項式$0$ではない。だからこそ、多項式は「関数」ではなく**係数の有限列（形式和）**として厳密に定義しなければならないのである。

<a id="def-26-3"></a>
> **定義 26.3（体上の多項式環$\mathbb{F}[T]$・次数・モニック多項式・既約多項式）**
> $\mathbb{F}$を任意の体とする。
> 1. $\mathbb{F}$の元を係数とし、有限個を除いて$0$であるような無限列$(a_0, a_1, a_2, \dots)$（すなわちある$N \in \mathbb{Z}_{\ge 0}$以降すべての$k > N$で$a_k = 0$となる列）を不定元$T$に関する**多項式**（polynomial）と呼び、$f(T) = \sum_{k=0}^\infty a_k T^k$または$\sum_{k=0}^n a_k T^k$と表記する<!--mn:mn-26-4-->。その全体の集合を$\mathbb{F}[T]$と記す。2つの多項式$f(T) = \sum_{k=0}^\infty a_k T^k$と$g(T) = \sum_{k=0}^\infty b_k T^k$が等しい（$f = g$）とは、すべての$k \in \mathbb{Z}_{\ge 0}$について$a_k = b_k$が成り立つことと定める。加法と乗法を
>
>    $$
>    \begin{aligned}
>    (f + g)(T) &:= \sum_{k=0}^\infty (a_k + b_k) T^k, \\
>    (fg)(T) &:= \sum_{k=0}^\infty \left(\sum_{j=0}^k a_j b_{k-j}\right) T^k
>    \end{aligned}
>    $$
>
>    と定めると、$\mathbb{F}[T]$は零元$0 = (0, 0, \dots)$、単位元$1 = (1, 0, 0, \dots)$を持つ可換環（**多項式環** polynomial ring）となる。定数多項式$c = (c, 0, 0, \dots)$によって$\mathbb{F}$を$\mathbb{F}[T]$の部分環とみなす。
> 2. 非零多項式$f(T) = \sum_{k=0}^\infty a_k T^k \ne 0$に対し、$a_n \ne 0$となる最大の添字$n \in \mathbb{Z}_{\ge 0}$を$f$の**次数**（degree）と呼び$\deg f := n$と書き、$a_n$を$f$の**最高次係数**（leading coefficient）という。零多項式については便宜上$\deg 0 := -\infty$と規約し、すべての整数$n$に対して$-\infty < n$、$-\infty + n = -\infty$、$(-\infty) + (-\infty) = -\infty$と定める。
> 3. 非零多項式$f \in \mathbb{F}[T]$の最高次係数が$1_{\mathbb{F}}$であるとき、$f$を**モニック多項式**（monic polynomial）という。
> 4. $f, g \in \mathbb{F}[T]$に対し$f = gh$となる$h \in \mathbb{F}[T]$が存在するとき「$g$は$f$を割り切る」といい$g \mid f$と書く（$g = 0$のときは$f = 0$のみ）。また$\deg P \ge 1$である多項式$P \in \mathbb{F}[T]$について、もし$P = gh\ (g, h \in \mathbb{F}[T])$と分解すれば必ず$\deg g = 0$または$\deg h = 0$となるとき、$P$を**既約多項式**（irreducible polynomial）という。$\deg f \ge 1$であって既約でない多項式を**可約多項式**（reducible polynomial）という。

::: margin mn-26-4 | 形式和としての多項式 | 有限個を除いて$0$であるような無限列
記号$T^k$は$k$番目の位置にだけ$1$があり他が$0$である基底列を表しています。したがって$\sum_{k=0}^\infty a_k T^k$は無限級数（収束の議論が要る和）ではなく、ある$N$より先の項がすべて$0$の有限和です。これにより$\mathbb{F}_2$上でも$T^2 + T$と$0$は明確に区別されます。
:::

次数に関して直ちに成り立つ性質を確かめよう。任意の$f, g \in \mathbb{F}[T]$に対して

$$
\begin{aligned}
\deg(f + g) &\le \max(\deg f, \deg g), \\
\deg(fg) &= \deg f + \deg g
\end{aligned}
$$

が成り立つ。前者は$k > \max(\deg f, \deg g)$で$a_k = b_k = 0$ゆえ明らかである。後者は$f = 0$または$g = 0$なら両辺が$-\infty$、また$f, g \ne 0$で$\deg f = m$（最高次係数$a_m \ne 0$）、$\deg g = n$（最高次係数$b_n \ne 0$）とすれば、$fg$の$m + n$次の係数は$a_m b_n$（体$\mathbb{F}$には零因子がないので$a_m b_n \ne 0$）であり、$k > m + n$次の係数は各和項$a_j b_{k-j}$で$j > m$または$k - j > n$ゆえすべて$0$となることから従う。とくにこの次数公式から、$f \ne 0$かつ$g \ne 0$ならば$\deg(fg) = \deg f + \deg g \ge 0$ゆえ$fg \ne 0$であり、**$\mathbb{F}[T]$は整域である**。さらに単元$u \in (\mathbb{F}[T])^\times$は$uv = 1$より$\deg u + \deg v = \deg 1 = 0$、$\deg u, \deg v \ge 0$ゆえ$\deg u = 0$となるため、**$(\mathbb{F}[T])^\times = \mathbb{F}^\times$（$0$でない定数多項式全体）**に一致する。整数$\mathbb{Z}$の単元が$\{\pm 1\}$であり正の整数$\mathbb{N}$を標準代表に選んだのとちょうど対応して、$\mathbb{F}[T]$では任意の非零多項式が非零定数倍を除いてただ1つの**モニック多項式**で表される。

それでは、整数$\mathbb{Z}$でベズーの等式やユークリッドの補題を導いた道筋を、$\mathbb{F}[T]$の上で1ステップも飛ばさず再現しよう。有限体の位数$q$との記号衝突を避けるため、除法の原理の商には一貫して大文字$Q(T)$を用いる。

<a id="lem-26-2"></a>
> **補題 26.2（多項式の除法の原理・因数定理・単項イデアル整域性と剰余体）**
> $\mathbb{F}$を任意の体とする。
> 1. （**除法の原理**）任意の$f, g \in \mathbb{F}[T]$（$g \ne 0$）に対して、
>
>    $$
>    \begin{aligned}
>    f(T) &= Q(T)g(T) + r(T), \\
>    \deg r &< \deg g
>    \end{aligned}
>    $$
>
>    を満たす多項式$Q, r \in \mathbb{F}[T]$がただ1組存在する。
> 2. （**代入準同型・因数定理・根の個数上界**）$\mathbb{F}$を部分体として含む任意の体$E \supseteq \mathbb{F}$と元$\alpha \in E$に対し、代入写像$\operatorname{ev}_\alpha\colon \mathbb{F}[T] \to E,\ \sum_{k=0}^n a_k T^k \mapsto \sum_{k=0}^n a_k \alpha^k$は環準同型であり、次の**因数定理**（factor theorem）が成り立つ：
>
>    $$
>    f(\alpha) = 0 \iff (T - \alpha) \mid f(T)\quad (E[T]\text{内で}).
>    $$
>
>    とくに$\deg f = d \ge 0$なる任意の非零多項式$f \in \mathbb{F}[T]$に対し、方程式$f(T) = 0$は$E$内に相異なる根を高々$d$個しか持たない<!--mn:mn-26-5-->。
> 3. （**単項イデアル整域性・ベズーの等式・剰余体**）
>    - $\mathbb{F}[T]$の任意のイデアル$I$は単項イデアル$I = (g)$である。$I \ne \{0\}$ならば$g$は$I \setminus \{0\}$に属する最小次数のモニック多項式として一意に定まる。
>    - $(f, g) \ne (0, 0)$のとき、イデアル$f\mathbb{F}[T] + g\mathbb{F}[T]$の唯一のモニック生成元$d$を**最大公約多項式**$\gcd(f, g)$と定めると、$d \mid f$かつ$d \mid g$、$f, g$の任意の公約多項式は$d$を割り切り、さらに
>
>      $$
>      u(T)f(T) + v(T)g(T) = \gcd(f, g)
>      $$
>
>      を満たす$u, v \in \mathbb{F}[T]$が存在する。
>    - 既約多項式$P \in \mathbb{F}[T]$に対して、(i) $P \mid f_1 \cdots f_m$ならばある$j$について$P \mid f_j$が成り立ち（**多項式版のユークリッドの補題**）、(ii) 単項イデアル$(P)$は極大イデアルであり剰余環$\mathbb{F}[T]/(P)$は体である。さらに$\deg P = r \ge 1$のとき、$\overline{T} := T + (P)$とおけば、$\mathbb{F}[T]/(P)$の任意の元は
>
>      $$
>      c_0 + c_1\overline{T} + \cdots + c_{r-1}\overline{T}^{r-1}
>      $$
>
>      （ただし$c_0, c_1, \dots, c_{r-1} \in \mathbb{F}$）とただ1通りに表される（$\mathbb{F} = \mathbb{F}_p$ならば$\#\bigl(\mathbb{F}_p[T]/(P)\bigr) = p^r$である）。

::: margin mn-26-5 | 体でない環での反例 | 方程式$f(T) = 0$は$E$内に相異なる根を高々$d$個しか持たない
「$d$次方程式の根は高々$d$個」は係数環が整域だからこそ成り立つ定理です。たとえば零因子を持つ可換環$R = \mathbb{Z}/8\mathbb{Z}$上で$2$次多項式$T^2 - \overline{1}$を考えると、$\overline{1}, \overline{3}, \overline{5}, \overline{7}$の**$4$個**すべてが$x^2 \equiv 1 \pmod 8$を満たします！$T^2 - \overline{1} = (T - \overline{3})(T + \overline{3})$のようにも分解でき、因数分解の一意性も根の個数制限も整域でない環では破綻します。
:::

**証明.** 1. （存在）$g \ne 0$を固定し、$\deg g = m \ge 0$、最高次係数を$b_m \ne 0$とおく。$\deg f$に関する強い帰納法で示す。$\deg f < m$（$f = 0$を含む）ならば$Q = 0,\ r = f$ととればよい。$\deg f = n \ge m$（最高次係数$a_n \ne 0$）とし、次数が$n$未満のすべての多項式について成立すると仮定する。

$$
f_1(T) := f(T) - a_n b_m^{-1} T^{n - m} g(T)
$$

とおくと、$f_1$の$n$次の係数は$a_n - a_n b_m^{-1} b_m = 0$となり$n$次より高次の項も現れないから、$\deg f_1 < n$である。帰納法の仮定を$f_1$に適用して$f_1 = Q_1 g + r\ (\deg r < m)$と表せば、$Q(T) := a_n b_m^{-1} T^{n-m} + Q_1(T)$とおくことで$f = Qg + r$を得る。

（一意性）$f = Q_1 g + r_1 = Q_2 g + r_2$（$\deg r_1, \deg r_2 < \deg g$）と2通りに表せたとする。もし$Q_1 \ne Q_2$ならば$\deg\bigl((Q_1 - Q_2)g\bigr) = \deg(Q_1 - Q_2) + \deg g \ge \deg g$となる一方、右辺の差$r_2 - r_1$は$\deg(r_2 - r_1) \le \max(\deg r_1, \deg r_2) < \deg g$となって矛盾する。ゆえに$Q_1 = Q_2$、したがって$r_1 = r_2$である。

2. $f(T) = \sum_{k=0}^n a_k T^k$、$g(T) = \sum_{k=0}^m b_k T^k$に対し$\operatorname{ev}_\alpha(f + g) = \operatorname{ev}_\alpha(f) + \operatorname{ev}_\alpha(g)$および$\operatorname{ev}_\alpha(1) = 1_E$は明らかであり、乗法も

$$
\begin{aligned}
\operatorname{ev}_\alpha(fg)
&= \sum_{k=0}^{n+m} \left(\sum_{j=0}^k a_j b_{k-j}\right)\alpha^k \\
&= \left(\sum_{j=0}^n a_j \alpha^j\right)\left(\sum_{l=0}^m b_l \alpha^l\right) \\
&= \operatorname{ev}_\alpha(f)\operatorname{ev}_\alpha(g)
\end{aligned}
$$

が成り立つので$\operatorname{ev}_\alpha$は環準同型である。$E[T]$において$f(T)$を$T - \alpha$で割れば(1)より$f(T) = Q(T)(T - \alpha) + r$（$\deg r < 1$ゆえ$r \in E$は定数）と書け、両辺に$\operatorname{ev}_\alpha$を施せば$f(\alpha) = Q(\alpha)\cdot 0 + r = r$となるため、$f(\alpha) = 0 \iff r = 0 \iff (T - \alpha) \mid f(T)$（因数定理）が従う。

根の個数の上界は$d = \deg f \ge 0$に関する帰納法で示す。$d = 0$のとき$f$は$0$でない定数なので根は$0$個である。$d \ge 1$とし次数$d - 1$以下で成り立つと仮定する。$f$が$E$内に根を持たなければ$0 \le d$である。もし根$\alpha_1 \in E$を持てば因数定理より$E[T]$内で$f(T) = (T - \alpha_1)h(T)$と分解され、$\deg h = d - 1$である。$\alpha_1$以外の任意の根$\alpha \in E$（$\alpha \ne \alpha_1$）に対して$0 = f(\alpha) = (\alpha - \alpha_1)h(\alpha)$となり、体$E$に零因子がなく$\alpha - \alpha_1 \ne 0$ゆえ$h(\alpha) = 0$が成り立つ。帰納法の仮定より$h$の根は$E$内に高々$d - 1$個しかないので、$f$の根は$\alpha_1$を合わせて高々$1 + (d - 1) = d$個である。

3. $I = \{0\}$なら$I = (0)$である。$I \ne \{0\}$のとき、$I \setminus \{0\}$の元の次数全体の集合は非負整数の非空部分集合ゆえ最小値$r \in \mathbb{Z}_{\ge 0}$を持つ。次数$r$の元を1つ選び、その最高次係数$c \in \mathbb{F}^\times$の逆元$c^{-1}$を掛けた$g$は依然$I$に属するモニック多項式である（吸収律）。任意の$f \in I$を(1)により$f = Qg + r_0\ (\deg r_0 < \deg g)$と割れば$r_0 = f - Qg \in I$となり、$\deg g$の最小性から$r_0 = 0$、すなわち$f = Qg \in (g)$が従う。もしもう1つモニック生成元$g'$があれば$g \mid g'$かつ$g' \mid g$より$\deg g = \deg g'$かつ$g' = cg$（$c \in \mathbb{F}^\times$）となり、双方モニックゆえ最高次係数の比較から$c = 1$、よって$g = g'$である。

第2点について、$I := f\mathbb{F}[T] + g\mathbb{F}[T] = \{uf + vg : u, v \in \mathbb{F}[T]\}$はイデアルであり、$(f, g) \ne (0, 0)$より$I \ne \{0\}$ゆえ一意なモニック生成元$d$が存在して$I = (d)$かつ$d = uf + vg$と書ける。$f = 1\cdot f + 0\cdot g \in I = (d)$および$g \in I = (d)$より$d \mid f$かつ$d \mid g$であり、逆に$f, g$の任意の公約多項式$c$は$d = uf + vg$も割り切るため$c \mid d$である。

第3点の前半（ユークリッドの補題）：既約多項式$P$が$fg$を割り切るとし、$P \nmid f$と仮定する。$P$のモニック単項式化を$P_0$とおけば$P_0$も既約であり、$\gcd(P, f) = d$は$P$を割り切るので$P = d h$と書ける。$P$の既約性より$\deg d = 0$（よって$d = 1$）または$\deg h = 0$（よって$d = P_0$）だが、もし$d = P_0$なら$P_0 \mid f$となり$P \mid f$に反する。ゆえに$\gcd(P, f) = 1$であり、ベズーの等式$uP + vf = 1$の両辺に$g$を掛けて$uPg + v(fg) = g$を得る。$P \mid fg$より左辺全体が$P$で割り切れるため$P \mid g$である。$m$個への拡張は<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->と同様に帰納法による。

第3点の後半：既約多項式$P$について、$(P) \subseteq J \subseteq \mathbb{F}[T]$なるイデアル$J$をとると、$J = (d)$となる$d$が存在し$d \mid P$、すなわち$P = dh$となる。$P$の既約性から$\deg d = 0$（$d \in \mathbb{F}^\times$ゆえ$J = \mathbb{F}[T]$）または$\deg h = 0$（$h \in \mathbb{F}^\times$ゆえ$J = (P)$）となり、$(P)$は極大イデアルである。よって<!--ref:finite-fields#lem-26-1|補題 {n}.1-->[補題 26.1](#lem-26-1)<!--/ref--> (2) により$\mathbb{F}[T]/(P)$は体である。さらに$\deg P = r \ge 1$のとき、任意の$f \in \mathbb{F}[T]$を$P$で割って$f = QP + \rho$（$\deg\rho < r$）と書けば、$\rho(T) = c_0 + c_1 T + \cdots + c_{r-1} T^{r-1}$であり、$f + (P) = \rho(T) + (P) = \sum_{j=0}^{r-1} c_j \overline{T}^j$と表せる（ただし定数$c \in \mathbb{F}$の類$c + (P)$を$c$と記した；実際$\deg P \ge 1$ゆえ$c \mapsto c + (P)$は単射である）。もし$\sum_{j=0}^{r-1} c_j \overline{T}^j = \sum_{j=0}^{r-1} c'_j \overline{T}^j$なら$\sum_{j=0}^{r-1}(c_j - c'_j)T^j \in (P)$であり、この左辺は次数$r$未満なので$P$の倍数になり得るのは零多項式の場合のみ、すなわちすべての$j$で$c_j = c'_j$である。とくに$\mathbb{F} = \mathbb{F}_p$なら係数の組$(c_0, \dots, c_{r-1}) \in \mathbb{F}_p^r$の個数$p^r$に等しい。$\blacksquare$

補題 26.2 によって、多項式環$\mathbb{F}[T]$の素因数分解の一意性を直ちに証明できる。

<a id="thm-26-1"></a>
> **定理 26.1（多項式環$\mathbb{F}[T]$の算術の基本定理）**
> 任意の体$\mathbb{F}$上の多項式環$\mathbb{F}[T]$において、$0$でない任意の多項式$f \in \mathbb{F}[T] \setminus \{0\}$は、最高次係数$c \in \mathbb{F}^\times$、相異なるモニック既約多項式$P_1, \dots, P_s \in \mathbb{F}[T]$（$s \in \mathbb{Z}_{\ge 0}$）、および指数$e_1, \dots, e_s \in \mathbb{N}$を用いて、因子の順序を除いてただ1通りに
>
> $$
> f(T) = c \, P_1(T)^{e_1} P_2(T)^{e_2} \cdots P_s(T)^{e_s}
> $$
>
> と分解される（$f$が定数多項式のときは$s = 0$の空積$f = c$とする）。

**証明.** まず$f$を最高次係数$c \in \mathbb{F}^\times$で割ったモニック多項式$f_0 := c^{-1}f$に対して、モニック既約多項式の積への分解の存在と一意性を示せば十分である（$f$の最高次係数はモニック因子の積の最高次係数が$1$であることから必然的に$c$に一致する）。

（存在）モニック多項式$f_0$の次数$d = \deg f_0 \ge 0$に関する強い帰納法で示す。$d = 0$のときは$f_0 = 1$（空積）であり、$d = 1$のときは$1$次モニック多項式はそれ自体が既約（$f_0 = gh \implies \deg g + \deg h = 1$ゆえ一方は次数$0$）である。$d \ge 2$とし、次数$d$未満のすべてのモニック多項式がモニック既約多項式の積に書けると仮定する。$f_0$自身が既約ならそれで終わり。可約ならば$f_0 = g_1 h_1$（$\deg g_1 \ge 1,\ \deg h_1 \ge 1$）と書け、双方の最高次係数を括り出して調整すれば$\deg g_1 < d$、$\deg h_1 < d$のモニック多項式の積$f_0 = g_0 h_0$（実際$f_0$がモニックなので定数倍は$1$になる）を得る。帰納法の仮定を$g_0, h_0$に適用して掛け合わせれば、$f_0$のモニック既約因子分解が得られる。

（一意性）同じモニック多項式$f_0$が2通りのモニック既約多項式の積

$$
f_0 = P_1 P_2 \cdots P_k = Q_1 Q_2 \cdots Q_l
$$

に分解されたとして、$k$に関する帰納法で$k = l$および順序の入れ替えを除いた一致を示す。$k = 0$なら$f_0 = 1$、次数が$0$ゆえ$l = 0$である。$k \ge 1$とし$k - 1$で成り立つと仮定する。$P_1 \mid Q_1 \cdots Q_l$なので、<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (3) のユークリッドの補題よりある$j$に対して$P_1 \mid Q_j$となる。$Q_j = P_1 h$とおくと$Q_j$の既約性と$\deg P_1 \ge 1$より$\deg h = 0$、さらに$P_1, Q_j$ともにモニックゆえ$h = 1$、すなわち$P_1 = Q_j$となる。$\mathbb{F}[T]$の簡約律で両辺から$P_1 = Q_j$を約し、$Q_j$を先頭と入れ替えて残りに帰納法の仮定を適用すれば、因子は重複度を込めて完全に一致する。同じ既約因子を冪にまとめれば主張の表示が一意に得られる。$\blacksquare$

理論の歯車が噛み合った瞬間を、具体的な手計算で体験しよう。位数$4$の有限体$\mathbb{F}_4$を作ってみる！$\mathbb{F}_2 = \{0, 1\}$上の$2$次モニック多項式は、$1$次と定数次の係数を選ぶと全部で$2 \times 2 = 4$個しかない：

$$
\begin{aligned}
T^2 &= T \cdot T, \\
T^2 + 1 &= (T + 1)^2, \\
T^2 + T &= T(T + 1), \\
T^2 + T + 1.
\end{aligned}
$$

最初の$3$つは$\mathbb{F}_2$に根を持つため可約である（$2$次多項式が可約なら必ず$1$次因子の積になるから、$\mathbb{F}_2$に根を持つかどうかを調べるだけで既約性が判定できる）。ところが最後の$P(T) = T^2 + T + 1$だけは$P(0) = 1 \ne 0$、$P(1) = 1 + 1 + 1 = 1 \ne 0$となり根を持たないため**既約**である。

そこで補題 26.2 (3) を適用すれば、剰余環

$$
K := \mathbb{F}_2[T]/(T^2 + T + 1)
$$

は位数$2^2 = 4$の体になる！$\alpha := T + (T^2 + T + 1)$とおくと、$K$の$4$個の元は$\{0, 1, \alpha, \alpha + 1\}$であり、$\alpha^2 + \alpha + 1 = 0$かつ$\mathbb{F}_2$では$-1 = 1$ゆえ$\alpha^2 = \alpha + 1$が成り立つ。加法表と乗法表を書き下してみよう。

| $+$ | $0$ | $1$ | $\alpha$ | $\alpha + 1$ |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $0$ | $1$ | $\alpha$ | $\alpha + 1$ |
| $1$ | $1$ | $0$ | $\alpha + 1$ | $\alpha$ |
| $\alpha$ | $\alpha$ | $\alpha + 1$ | $0$ | $1$ |
| $\alpha + 1$ | $\alpha + 1$ | $\alpha$ | $1$ | $0$ |

| $\cdot$ | $0$ | $1$ | $\alpha$ | $\alpha + 1$ |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $0$ | $0$ | $0$ | $0$ |
| $1$ | $0$ | $1$ | $\alpha$ | $\alpha + 1$ |
| $\alpha$ | $0$ | $\alpha$ | $\alpha + 1$ | $1$ |
| $\alpha + 1$ | $0$ | $\alpha + 1$ | $1$ | $\alpha$ |

$\mathbb{Z}/4\mathbb{Z}$とまったく異なる世界が開けたことを見よ！ 加法ではすべての元で$x + x = 0$（標数$2$）となり、乗法では$0$以外の$3$個の元が

$$
\begin{aligned}
\alpha^1 &= \alpha, \\
\alpha^2 &= \alpha + 1, \\
\alpha^3 &= \alpha(\alpha + 1) \\
&= (\alpha + 1) + \alpha = 1
\end{aligned}
$$

と美しく循環し、すべての非零元に逆元が存在する。

::: tip ここを覚えておこう（後の章への伏線）：モニック多項式の素因数分解は関数体ゼータのオイラー積を生む
<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref-->が確立した「モニック多項式の既約多項式分解の一意性」は、整数における「算術の基本定理」の完全な双子です。整数$\mathbb{N}$の代表をモニック多項式$F \in \mathbb{F}_q[T]$に、素数$p$をモニック既約多項式$P$に、そして素数のサイズ$p$を剰余環の元の個数$\#(\mathbb{F}_q[T]/(P)) = q^{\deg P}$に対応させると、すぐ次の<!--ch:frobenius-function-field-->[第27章](../outline.md#ch-frobenius-function-field)<!--/ch-->で多項式環のゼータ関数が

$$
\begin{aligned}
\sum_{\substack{F \in \mathbb{F}_q[T] \\ F\text{ モニック}}} q^{-s\deg F}
&= \prod_{\substack{P \in \mathbb{F}_q[T] \\ P\text{ モニック既約}}} \left(1 - q^{-s\deg P}\right)^{-1}
\end{aligned}
$$

というオイラー積に翻訳され、さらに驚くことにこの右辺が有理式$\frac{1}{1 - q^{1-s}}$へ一瞬で閉じてしまうことが明らかになります。
:::

---

<a id="sec-26-3"></a>
## §26.3 有限体$\mathbb{F}_q$の存在・一意性と乗法群の巡回性

::: prereq
### 補題 1.1（ユークリッドの補題） | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
素数$p \in \mathcal{P}$と整数$a, b \in \mathbb{Z}$について$p \mid ab \implies p \mid a\text{ または }p \mid b$。

### 補題 26.1（極大イデアルによる体判定と素体・準同型定理） | <!--ref:finite-fields#lem-26-1|第{n}章 §{n}.1 補題 {n}.1-->[第26章 §26.1 補題 26.1](#lem-26-1)<!--/ref-->
環準同型定理、極大イデアルと体の対応、素体$\mathbb{F}_p$、および有限体の位数制約$\#K = p^r$。

### 補題 26.2（多項式の根の個数上界・単項イデアル整域性と剰余体） | <!--ref:finite-fields#lem-26-2|第{n}章 §{n}.2 補題 {n}.2-->[第26章 §26.2 補題 26.2](#lem-26-2)<!--/ref-->
体$E \supseteq \mathbb{F}$上の非零多項式$f$（$\deg f = d$）の根の個数は高々$d$個であり、既約多項式$P$から剰余体$\mathbb{F}[T]/(P)$が構成される。

### 定理 26.1（多項式環$\mathbb{F}[T]$の算術の基本定理） | <!--ref:finite-fields#thm-26-1|第{n}章 §{n}.2 定理 {n}.1-->[第26章 §26.2 定理 26.1](#thm-26-1)<!--/ref-->
$\mathbb{F}[T]$の非零多項式は定数とモニック既約多項式の冪積へ順序を除きただ1通りに分解される。
:::

前節では$q = 4$の例で$2$次既約多項式$T^2 + T + 1$を具体的に見つけて体$\mathbb{F}_4$を作ることに成功した。しかし、一般的な素数冪$q = p^r$に対しては次の$3$つの根源的な疑問が残っている。

1. **存在性**：どんな素数$p$と正の整数$r$に対しても、位数$q = p^r$の体（および$r$次既約多項式）は本当に存在するのか。
2. **一意性**：同じ次数$r$を持つ$2$つの異なる既約多項式（たとえば$\mathbb{F}_2[T]$上の$T^3 + T + 1$と$T^3 + T^2 + 1$）から作った体は、中身が本質的に同じ（体同型）なのか、それとも別種の体が生まれるのか。
3. **乗法群の構造**：$\mathbb{F}_4^\times$は$1, \alpha, \alpha^2$と$1$つの元の冪でぐるりと一周したが、一般の有限体$K$の乗法群$K^\times$も必ず**巡回群**になるのか。

驚くべきことに、これら$3$つの疑問は、次の2つの美しい補題——「体の乗法群の有限部分群は常に巡回群である」と「標数$p$では$(x + y)^p = x^p + y^p$が成り立つ」——を経由することで、すべて同時に一挙に解決される！ まず第1の補題から完全に証明しよう。

<a id="lem-26-3"></a>
> **補題 26.3（体の乗法群の有限部分群の巡回性）**
> 任意の体$\mathbb{F}$（無限体でも有限体でもよい）に対して、乗法群$\mathbb{F}^\times$の任意の有限部分群$G \subseteq \mathbb{F}^\times$（位数$N := \#G \in \mathbb{N}$）は**巡回群**（cyclic group）である。すなわち、ある生成元$g_0 \in G$が存在して
>
> $$
> G = \langle g_0 \rangle := \{1, g_0, g_0^2, \dots, g_0^{N-1}\}
> $$
>
> が成り立ち、とくに任意の$g \in G$は$g^N = 1$を満たす。

**証明.** 証明は$3$段の短いステップからなり、体$\mathbb{F}$の上で「$d$次多項式の根は高々$d$個」（<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (2)）が成り立つことが決定的な決め手となる。

1. **ラグランジュの定理と元の位数**：まず$G$の任意の部分群$H \subseteq G$（位数$m := \#H$）をとる。$G$の元$a$による左剰余類$aH := \{ah : h \in H\}$を考えると、写像$h \mapsto ah$は簡約律により単射（かつ全射）ゆえ、すべての剰余類はちょうど$m$個の元を持つ。さらに$2$つの剰余類$aH$と$bH$に共通元$ah_1 = bh_2$があれば$a^{-1}b = h_1 h_2^{-1} \in H$ゆえ$bH = a(a^{-1}b)H = aH$となって一致する。すなわち$G$は互いに交わらない大きさ$m$の剰余類に分割されるため、剰余類の個数を$k \in \mathbb{N}$とすれば$\#G = k \cdot \#H$、つまり**$\#H \mid \#G$**が成り立つ（**ラグランジュの定理** Lagrange's theorem）。

   次に各元$g \in G$に対して集合$\{1, g, g^2, \dots, g^N\}$には$N + 1$個の元が並ぶため鳩の巣原理により$g^i = g^j\ (0 \le i < j \le N)$となる組があり、$g^{j-i} = 1$を得る。よって集合$\{k \in \mathbb{N} : g^k = 1\}$は非空であり、その最小元$d := \operatorname{ord}(g)$を$g$の**位数**（order）と呼ぶ。任意の$m \in \mathbb{Z}$を$d$で割って$m = q_0 d + r_0\ (0 \le r_0 < d)$と書けば$g^m = (g^d)^{q_0} g^{r_0} = g^{r_0}$となるため、$d$の最小性により

   $$
   g^m = 1 \iff \operatorname{ord}(g) \mid m
   $$

   が成り立つ。さらに$g$が生成する部分群$\langle g \rangle := \{g^k : k \in \mathbb{Z}\} = \{1, g, \dots, g^{d-1}\}$の元の個数は$0 \le i < j < d$で$g^i \ne g^j$（もし$g^{j-i} = 1$なら最小性に反する）ゆえちょうど$d$個であるため、ラグランジュの定理より$\operatorname{ord}(g) \mid N$、とくに$g^N = 1$である。
2. **最大位数元の構成**：位数に関する次の2つの計算則を確かめる。
   - 任意の$g \in G$と$k \in \mathbb{N}$（$d := \operatorname{ord}(g),\ \delta := \gcd(d, k)$）に対し、$(g^k)^m = 1 \iff d \mid km \iff \frac{d}{\delta} \mid \frac{k}{\delta}m \iff \frac{d}{\delta} \mid m$（<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref--> (1) のベズーの等式より$\gcd(d/\delta, k/\delta) = 1$ゆえ）となるから、

     $$
     \operatorname{ord}(g^k) = \frac{\operatorname{ord}(g)}{\gcd(\operatorname{ord}(g), k)}.
     $$

   - $x, y \in G$の位数$a := \operatorname{ord}(x),\ b := \operatorname{ord}(y)$が$\gcd(a, b) = 1$を満たすとき、$(xy)^{ab} = (x^a)^b (y^b)^a = 1$より$\operatorname{ord}(xy) \mid ab$である。逆に$m := \operatorname{ord}(xy)$とおくと$1 = (xy)^{mb} = x^{mb} (y^b)^m = x^{mb}$より$a \mid mb$、$\gcd(a, b) = 1$ゆえ$a \mid m$、同様に$b \mid m$となるから$ab \mid m$を得る。ゆえに**$\operatorname{ord}(xy) = \operatorname{ord}(x)\operatorname{ord}(y)$**である。

   これを用いると、任意の$x, y \in G$（位数$a, b$）に対し、位数$\operatorname{lcm}(a, b)$を持つ元を$G$の中に作れる。実際、$a$と$b$に現れるすべての素因数$p_1, \dots, p_s$を並べて$a = \prod_{j=1}^s p_j^{\alpha_j}$、$b = \prod_{j=1}^s p_j^{\beta_j}$（$\alpha_j, \beta_j \ge 0$）と素因数分解し、各$j$について$\alpha_j \ge \beta_j$なら$u_j := p_j^{\alpha_j}$・$v_j := 1$、$\alpha_j < \beta_j$なら$u_j := 1$・$v_j := p_j^{\beta_j}$とおけば、$\operatorname{lcm}(a, b) = \prod_{j=1}^s u_j v_j$である。いま$U := \prod_{j=1}^s u_j \mid a$かつ$V := \prod_{j=1}^s v_j \mid b$とおくと、$\gcd(U, V) = 1$かつ$UV = \operatorname{lcm}(a, b)$であり、先の冪公式より$x' := x^{a/U}$は位数$U$、$y' := y^{b/V}$は位数$V$を持つ。したがって積$z := x' y' \in G$の位数は$\operatorname{ord}(z) = UV = \operatorname{lcm}(a, b)$となる。
3. **根の個数比較による結論**：有限群$G$の元の位数は$1$以上$N$以下の整数であるから、最大位数

   $$
   M := \max_{g \in G} \operatorname{ord}(g)
   $$

   を達成する元$g_0 \in G$（$\operatorname{ord}(g_0) = M$）が選べる。任意の$g \in G$に対し、$\operatorname{lcm}(\operatorname{ord}(g), M)$を位数に持つ元が$G$内に存在するため、$M$の最大性より$\operatorname{lcm}(\operatorname{ord}(g), M) \le M$、すなわち$\operatorname{ord}(g) \mid M$が成り立つ。したがって$G$の**すべての**元$g$が$g^M = 1$を満たす！

   言い換えると、$\mathbb{F}[T]$の$M$次多項式$T^M - 1$は$\mathbb{F}$内に$G$のすべての元$N$個を相異なる根として持つ。<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (2) より根の個数は次数以下でなければならないため$N \le M$が従う。一方、$M = \#\langle g_0 \rangle \le \#G = N$でもあるから$M = N$、よって$\#\langle g_0 \rangle = \#G$となり$G = \langle g_0 \rangle$が証明された。$\blacksquare$

なお補題 26.3 は有限体だけでなく複素数体$\mathbb{C}$にも適用できるため、$1$の$m$乗根全体の群$\boldsymbol{\mu}_m \subset \mathbb{C}^\times$が巡回群であることもこの補題の即座の系になる。

続いて、標数$p$の世界を支配する「夢の展開公式」$(x + y)^p = x^p + y^p$と、任意の多項式を$1$次式の積に分解する拡大体の存在を示そう。後者は無限次元の代数閉包やツォルンの補題といった高度な集合論を一切使わず、有限ステップの帰納法だけで完全に構成できる。

<a id="lem-26-4"></a>
> **補題 26.4（標数$p$の二項恒等式と多項式の分解拡大体）**
> 1. （**標数$p$の二項恒等式**）素数$p \in \mathcal{P}$に対して、すべての整数$1 \le k \le p - 1$で$p \mid \binom{p}{k}$が成り立つ。したがって、標数$p$の体を含む任意の可換環$R$において、すべての$x, y \in R$とすべての$r \in \mathbb{N}$（$q := p^r$）に対し
>
>    $$
>    \begin{aligned}
>    (x + y)^p &= x^p + y^p, \\
>    (x + y)^q &= x^q + y^q, \\
>    (-x)^q &= -x^q
>    \end{aligned}
>    $$
>
>    が成り立つ<!--mn:mn-26-6-->。
> 2. （**多項式の分解拡大体の存在**）任意の体$K$と$\deg f = d \ge 1$なる任意の多項式$f \in K[T]$に対して、$K$を部分体として含み（正確には単射体準同型$K \hookrightarrow L$を持ち）、かつ$L[T]$上で$f$が$1$次式の積
>
>    $$
>    f(T) = c(T - \alpha_1)(T - \alpha_2)\cdots(T - \alpha_d)
>    $$
>
>    （ただし$c \in K^\times$、$\alpha_1, \dots, \alpha_d \in L$）へと完全に分解される体$L$が存在する。

::: margin mn-26-6 | いわゆる「高校生の夢」 | が成り立つ
初等代数の誤答の代表として知られる$(x + y)^p = x^p + y^p$が、標数$p$の環では**本当に恒等式として成立**します！さらに符号の式$(-x)^q = -x^q$は、$p$が奇素数なら$q = p^r$も奇数ゆえ$(-1)^q = -1$から、また$p = 2$なら環の中で$-1 = +1$ゆえ$(-x)^q = x^q = -x^q$から、奇偶を問わずすべての素数$p$で一様に成立します。
:::

**証明.** 1. $1 \le k \le p - 1$に対して等式

$$
k!(p - k)!\binom{p}{k} = p! = p \cdot (p - 1)!
$$

が成り立つ。素数$p$は右辺を割り切るが、$k < p$かつ$p - k < p$ゆえ$k!(p-k)!$のどの整数因子も$p$より小さく、<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref--> (2) より$p \nmid k!(p - k)!$である。再び同補題から$p \mid \binom{p}{k}$を得る。

標数$p$の体$K$を含む可換環$R$では$p \cdot 1_R = 0_R$であるため、$R$における二項展開（可換律と分配律から通常の整数係数と同様に帰納法で成り立つ）

$$
(x + y)^p = x^p + \sum_{k=1}^{p-1} \binom{p}{k} x^k y^{p-k} + y^p
$$

の中間項はすべて$p$の倍数ゆえ$0_R$となり、$(x + y)^p = x^p + y^p$を得る。これを$r$に関する帰納法で反復すれば、$(x + y)^{p^r} = \bigl((x + y)^{p^{r-1}}\bigr)^p = (x^{p^{r-1}} + y^{p^{r-1}})^p = x^{p^r} + y^{p^r}$が従う。最後の$(-x)^q = -x^q$は、$p \ge 3$なら$q$が奇数ゆえ$(-1)^q = -1$、$p = 2$なら$2 \cdot 1_R = 0_R$から$-1_R = 1_R$ゆえ$(-x)^q = (-1)^q x^q = x^q = -x^q$となっていずれの場合も成立する。

2. $f$の次数$d \ge 1$に関する帰納法で示す。$d = 1$のときは$L = K$ととればすでに$1$次式である。$d \ge 2$とし、任意の体上の次数$d - 1$以下の多項式に対して主張が成り立つと仮定する。<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref-->より$f(T)$は$K[T]$上でモニック既約因子$P(T)$を持つので、$f(T) = P(T)g_1(T)$と書ける。
- もし$K[T]$に次数$1$の既約因子$P(T) = T - \alpha_1$があれば、$K_1 := K$とおいて$f(T) = (T - \alpha_1)g_1(T)$を得る。
- もし$\deg P \ge 2$ならば、別の不定元$U$を用いた剰余体$K_1 := K[U]/(P(U))$（<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (3)）を作り、定数類埋め込み$c \mapsto c + (P(U))$によって$K$を$K_1$の部分体とみなす。すると$\alpha_1 := U + (P(U)) \in K_1$は$P(\alpha_1) = P(U) + (P(U)) = 0$を満たすから$f(\alpha_1) = 0$であり、因数定理（補題 26.2 (2)）より$K_1[T]$上で$f(T) = (T - \alpha_1)g_1(T)$と分解される。

いずれの場合も$g_1 \in K_1[T]$の次数は$d - 1$（$d - 1 \ge 1$）であるから、体$K_1$と$g_1$に帰納法の仮定を適用すれば、$K_1$を含み$g_1$を$1$次式の積へ分解する拡大体$L \supseteq K_1 \supseteq K$が存在する。よって$f(T)$も$L[T]$上で$d$個の$1$次式の積に分解される。$\blacksquare$

いよいよ、本章のクライマックスとなる**有限体の完全分類定理**を証明する。位数$q = p^r$の存在、既約多項式$P(T) \in \mathbb{F}_p[T]$による具体的な構成、同型を除いた一意性、そして乗法群$\mathbb{F}_q^\times$の巡回性のすべてが、1つの定理の中で美しく結ばれる。

<a id="thm-26-2"></a>
> **定理 26.2（有限体$\mathbb{F}_q$の存在・既約多項式構成・同型一意性と乗法群の巡回性）**
> 1. （**存在と位数の完全分類**）有限体の元の個数は必ず素数の正整数冪$q = p^r\ (p \in \mathcal{P},\ r \in \mathbb{N})$の形であり、逆に任意の素数$p \in \mathcal{P}$と任意の$r \in \mathbb{N}$に対して、位数$q = p^r$の有限体が存在する。
> 2. （**既約多項式構成と同型一意性**）$q = p^r\ (p \in \mathcal{P},\ r \in \mathbb{N})$とする。位数$q$の任意の有限体$K$は、乗法群$K^\times$の生成元$\gamma \in K^\times$（**原始元** primitive elementという）を持つ。さらに素体埋め込み$\iota_K\colon \mathbb{F}_p \hookrightarrow K$のもとで、代入準同型
>
>    $$
>    \begin{aligned}
>    \Phi_\gamma\colon \mathbb{F}_p[T] &\longrightarrow K, \\
>    \sum_{k=0}^n c_k T^k &\longmapsto \sum_{k=0}^n \iota_K(c_k)\gamma^k
>    \end{aligned}
>    $$
>
>    は全射であり、その核は次数$r$のあるモニック既約多項式$P(T) \in \mathbb{F}_p[T]$が生成する単項イデアル$(P)$に一致し、環準同型定理から体同型
>
>    $$
>    \mathbb{F}_p[T]/(P(T)) \xrightarrow{\;\sim\;} K
>    $$
>
>    を与える（とくに$\mathbb{F}_p[T]$にはすべての次数$r \ge 1$のモニック既約多項式が存在する）。さらに位数$q$の任意の2つの有限体$K_1, K_2$は互いに体同型である（したがって同型を除いてただ1つ存在する位数$q$の有限体を**$\mathbb{F}_q$**と記す）。
> 3. （**乗法群の巡回性と方程式$T^q - T = 0$**）有限体$\mathbb{F}_q$の乗法群$\mathbb{F}_q^\times$は位数$q - 1$の巡回群である。とくに任意の$x \in \mathbb{F}_q^\times$は$x^{q-1} = 1$を満たし、すべての$x \in \mathbb{F}_q$は$x^q = x$を満たす。また多項式環$\mathbb{F}_q[T]$において
>
>    $$
>    T^q - T = \prod_{a \in \mathbb{F}_q} (T - a)
>    $$
>
>    が成り立つ。

**証明.** 1. 有限体の位数が素数冪$q = p^r$に限られることは<!--ref:finite-fields#lem-26-1|補題 {n}.1-->[補題 26.1](#lem-26-1)<!--/ref--> (4) ですでに証明した。逆に任意の$q = p^r$を固定し、$\mathbb{F}_p[T]$上の$q$次多項式$f(T) := T^q - T$に<!--ref:finite-fields#lem-26-4|補題 {n}.4-->[補題 26.4](#lem-26-4)<!--/ref--> (2) を適用すると、$\mathbb{F}_p$を部分体として含み$L[T]$上で$T^q - T$が$q$個の$1$次式の積に分解される拡大体$L \supseteq \mathbb{F}_p$が存在する。$L$は$\mathbb{F}_p$を含むので標数$p$である。そこで$L$における方程式$x^q = x$の解全体の集合

$$
E := \{x \in L : x^q = x\}
$$

を調べる。まず$E$が$L$の部分体であることを確かめよう：
- $0^q = 0$、$1^q = 1$より$0, 1 \in E$である。
- 任意の$x, y \in E$に対し、補題 26.4 (1) より$(x + y)^q = x^q + y^q = x + y$かつ$(-x)^q = -x^q = -x$ゆえ$x + y, -x \in E$である。
- 積も$(xy)^q = x^q y^q = xy$より$xy \in E$であり、$x \in E \setminus \{0\}$の逆元は$(x^{-1})^q = (x^q)^{-1} = x^{-1}$ゆえ$x^{-1} \in E$である。

よって$E$は体である。次に$E$の元の個数$\#E$を決定する。$E$は$T^q - T$の$L$内の根全体であり、$T^q - T$は$L[T]$上で$1$次式の積に分解するため、重根（すなわち$(T - \alpha)^2 \mid (T^q - T)$となる根$\alpha \in E$）が存在しないことを示せば$\#E = q$が確定する！ 任意の$\alpha \in E$をとり、多項式環$L[T]$において$T = U + \alpha$（あるいは$T - \alpha$に関する展開）と書き直すと、$\alpha^q = \alpha$と補題 26.4 (1) を用いて

$$
\begin{aligned}
T^q - T
&= \bigl((T - \alpha) + \alpha\bigr)^q - \bigl((T - \alpha) + \alpha\bigr) \\
&= (T - \alpha)^q + \alpha^q - (T - \alpha) - \alpha \\
&= (T - \alpha)^q - (T - \alpha) \\
&= (T - \alpha)\bigl((T - \alpha)^{q-1} - 1\bigr)
\end{aligned}
$$

が厳密な多項式恒等式として成り立つ<!--mn:mn-26-7-->。この第2因子$h_\alpha(T) := (T - \alpha)^{q-1} - 1$に$T = \alpha$を代入すると、$q = p^r \ge 2$より$q - 1 \ge 1$ゆえ$h_\alpha(\alpha) = 0^{q-1} - 1 = -1 \ne 0$である。したがって因数定理（<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (2)）より$(T - \alpha) \nmid h_\alpha(T)$、すなわち$T^q - T$の$1$次因子分解に同じ根$\alpha$は二度と現れない！ ゆえに$T^q - T$の相異なる根はちょうど$q$個存在し、$\#E = q$の有限体が構成された。

::: margin mn-26-7 | 微分を使わない重根排除 | 厳密な多項式恒等式として成り立つ
通常の微積分では「$f$が重根を持たない$\iff \gcd(f, f') = 1$」と微分で判定しますが、ここでは平行移動$(U + \alpha)^q = U^q + \alpha^q$という標数$p$特有の恒等式だけで$T^q - T$の$T - \alpha$周りの展開が一撃で求まり、$(T - \alpha)^2$の因子が存在しないことが直接見えます。
:::

2. まず$\#K = q = p^r$となる任意の有限体$K$について考える。$K^\times = K \setminus \{0\}$は体$K$の乗法群自身の有限部分群（位数$q - 1$）であるから、<!--ref:finite-fields#lem-26-3|補題 {n}.3-->[補題 26.3](#lem-26-3)<!--/ref-->を$G = K^\times$に適用すれば、$K^\times$は位数$q - 1$の巡回群であり、ある原始元$\gamma \in K^\times$によって$K^\times = \{1, \gamma, \gamma^2, \dots, \gamma^{q-2}\}$と表される。

次に補題 26.1 (4) で構成した単射体準同型$\iota_K\colon \mathbb{F}_p \hookrightarrow K$を用いて代入写像$\Phi_\gamma\colon \mathbb{F}_p[T] \to K,\ f(T) \mapsto \iota_K(f)(\gamma)$を定義する（ここで$\iota_K(f)$は係数$c_k$を$\iota_K(c_k)$へ移した$K[T]$の多項式を表す）。補題 26.2 (2) と同様に$\Phi_\gamma$は環準同型であり、$\operatorname{Im}\Phi_\gamma$は$0 = \Phi_\gamma(0)$およびすべての$\gamma^m\ (m \ge 0)$を含むため$K = \{0\} \cup K^\times \subseteq \operatorname{Im}\Phi_\gamma$となり、$\Phi_\gamma$は**全射**である。

核$I := \ker\Phi_\gamma \subseteq \mathbb{F}_p[T]$は補題 26.1 (1) によりイデアルであり、$\mathbb{F}_p[T]$は無限集合で$K$は有限集合ゆえ$I \ne \{0\}$である。したがって補題 26.2 (3) より、$I$はあるモニック多項式$P(T) \in \mathbb{F}_p[T]$の単項イデアル$I = (P)$となり、環準同型定理から環同型

$$
\mathbb{F}_p[T]/(P) \xrightarrow{\;\sim\;} K
$$

が成り立つ。$K$は体であるから補題 26.1 (2) より$(P)$は極大イデアル（したがって$P$は既約多項式：もし$P = gh$なら$(P) \subseteq (g) \subseteq \mathbb{F}_p[T]$の極大性より$\deg g = 0$または$\deg h = 0$）でなければならず、$\deg P = d$とおけば補題 26.2 (3) より$p^d = \#\bigl(\mathbb{F}_p[T]/(P)\bigr) = \#K = p^r$、ゆえに$\deg P = r$である。(1)によって位数$q = p^r$の体$E$が必ず存在するため、任意の$r \ge 1$に対し$\mathbb{F}_p[T]$に$r$次のモニック既約多項式が少なくとも1つは存在することも同時に示された。

続いて同型の一意性を証明する。位数$q = p^r$の任意の2つの有限体$K_1, K_2$をとり、上で$K_1$から得られた$r$次モニック既約多項式$P(T) \in \mathbb{F}_p[T]$（$\mathbb{F}_p[T]/(P) \cong K_1$）に着目する。いま$K_2$の乗法群$K_2^\times$は位数$q - 1$の有限部分群であるから、補題 26.3 よりすべての$y \in K_2^\times$は$y^{q-1} = 1$、したがって$y^q = y$を満たし、$0^q = 0$も合わせて$K_2$の**すべての元**$y \in K_2$が$T^q - T$の根となる。補題 26.2 (2) の因数定理と<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref-->の一意分解を$K_2[T]$に適用すれば、相異なる$1$次因子$(T - y)$（$y \in K_2$）はすべて$T^q - T$を割り切るから$\prod_{y \in K_2}(T - y) \mid (T^q - T)$、次数がいずれも$q$かつ両者モニックゆえ$K_2[T]$において

$$
T^q - T = \prod_{y \in K_2} (T - y)
$$

が成り立つ。

一方、体$K_1 \cong \mathbb{F}_p[T]/(P)$においても同じ議論によりすべての元$x \in K_1$で$x^q = x$が成り立つから、$K_1$内の元$\overline{T} := T + (P)$について$P(\overline{T}) = 0$であると同時に$(\overline{T})^q - \overline{T} = 0$、すなわち$\Phi_\gamma(T^q - T) = \gamma^q - \gamma = 0$（ここで$\overline{T}$を$\gamma$に移す同型を通じている）となるため、$T^q - T \in \ker\Phi_\gamma = (P)$、つまり$\mathbb{F}_p[T]$において

$$
P(T) \mid (T^q - T)
$$

が成り立つ！ この整除関係$T^q - T = P(T)Q(T)$を埋め込み$\iota_{K_2}\colon \mathbb{F}_p \hookrightarrow K_2$で$K_2[T]$へ移せば、

$$
\begin{aligned}
\iota_{K_2}(P)(T) \cdot \iota_{K_2}(Q)(T)
&= T^q - T \\
&= \prod_{y \in K_2} (T - y) \qquad (\text{in } K_2[T])
\end{aligned}
$$

が得られる。ここで左辺の多項式$\iota_{K_2}(P)(T)$は次数$r \ge 1$ゆえ$K_2[T]$において定数ではなく、ある$1$次因子$T - \beta$（$\beta \in K_2$）によって割り切られなければならない（$K_2[T]$における<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref-->の一意性より、右辺のモニック既約分解に現れる素因子は$T - y$に限られるため）。よって$\iota_{K_2}(P)(\beta) = 0$となる元$\beta \in K_2$が存在する！

この$\beta \in K_2$による代入準同型$\Psi_\beta\colon \mathbb{F}_p[T] \to K_2,\ f(T) \mapsto \iota_{K_2}(f)(\beta)$は、$\ker\Psi_\beta$に既約多項式$P$を含み、かつ$1_{\mathbb{F}_p} \mapsto 1_{K_2} \ne 0$ゆえ$\ker\Psi_\beta \subsetneq \mathbb{F}_p[T]$である。$(P)$の極大性（補題 26.2 (3)）から$\ker\Psi_\beta = (P)$が強制され、補題 26.1 (1) より単射体準同型

$$
\overline{\Psi}_\beta\colon \mathbb{F}_p[T]/(P) \hookrightarrow K_2
$$

が誘導される。ところが$\#\bigl(\mathbb{F}_p[T]/(P)\bigr) = p^r = \#K_2$と双方の元の個数が有限かつ等しいため、単射$\overline{\Psi}_\beta$は自動的に全単射（体同型）である！ ゆえに$K_1 \cong \mathbb{F}_p[T]/(P) \cong K_2$となり、位数$q = p^r$の有限体は同型を除いてただ1つに定まる。

3. (2)の証明中で示した通り、$\mathbb{F}_q^\times$は位数$q - 1$の巡回群であり、すべての$a \in \mathbb{F}_q^\times$で$a^{q-1} = 1$、すべての$a \in \mathbb{F}_q$で$a^q = a$が成り立ち、$\mathbb{F}_q[T]$において$T^q - T = \prod_{a \in \mathbb{F}_q}(T - a)$と分解される。$\blacksquare$

定理 26.2 の中身を手計算で味わっておこう。次の2つの小例では、「異なる既約多項式から同じ有限体ができる仕組み」と「既約多項式の根$\overline{T}$そのものは原始元（$\mathbb{F}_q^\times$の生成元）とは限らないこと」の双方がくっきりと見えてくる。

- **例 1（$\mathbb{F}_8$の2つの構成の間の明示的な体同型）**
  $\mathbb{F}_2[T]$上の$3$次多項式$P_1(T) := T^3 + T + 1$と$P_2(T) := T^3 + T^2 + 1$を考える。$3$次多項式が可約なら必ず$1$次因子を含む（すなわち根を持つ）が、$P_1(0) = P_1(1) = 1$、$P_2(0) = P_2(1) = 1$ゆえ両者とも既約であり、それぞれ位数$2^3 = 8$の体$K_1 := \mathbb{F}_2[T]/(P_1)$（$\alpha := \overline{T}$）および$K_2 := \mathbb{F}_2[T]/(P_2)$（$\beta := \overline{T}$）を与える。定理 26.2 (2) の証明の通り、$K_2$の中で$P_1(T) = 0$の根を探すと、$T = \beta + 1$を試したとき$\mathbb{F}_2$では$2 = 0$ゆえ

  $$
  \begin{aligned}
  P_1(\beta + 1)
  &= (\beta + 1)^3 + (\beta + 1) + 1 \\
  &= (\beta^3 + \beta^2 + \beta + 1) + \beta \\
  &= \beta^3 + \beta^2 + 1 = 0
  \end{aligned}
  $$

  となる！ よって写像$\alpha \mapsto \beta + 1$（すなわち$c_0 + c_1\alpha + c_2\alpha^2 \mapsto c_0 + c_1(\beta + 1) + c_2(\beta + 1)^2$）が$K_1 \xrightarrow{\sim} K_2$の具体的な体同型である。
- **例 2（$\mathbb{F}_9$における既約多項式の根と原始元の違い）**
  $\mathbb{F}_3 = \{0, 1, 2\}$上の$2$次モニック多項式$P(T) := T^2 + 1$は$P(0) = 1, P(1) = 2, P(2) = 2$ゆえ根を持たず既約であり、剰余体$K = \mathbb{F}_3[T]/(T^2 + 1)$は位数$3^2 = 9$の有限体$\mathbb{F}_9$のモデルになる（実数$\mathbb{R}$に$i^2 = -1$を足して$\mathbb{C}$を作ったのとそっくりである！）。$\overline{T}$を$j$と記すと$j^2 = -1 = 2$であるが、$j$自身の乗法位数は

  $$
  \begin{aligned}
  j^1 &= j, \\
  j^2 &= 2, \\
  j^3 &= 2j, \\
  j^4 &= 1
  \end{aligned}
  $$

  となり、位数$4$であって$K^\times$全体（位数$8$）は生成しない。しかし補題 26.3 は必ず位数$8$の原始元が存在することを保証しており、たとえば$\gamma := j + 1$をとると（$2 = -1$に注意して）

  $$
  \begin{aligned}
  \gamma^1 &= j + 1, \\
  \gamma^2 &= j^2 + 2j + 1 = 2j, \\
  \gamma^3 &= 2j(j + 1) = 2j + 1, \\
  \gamma^4 &= (2j)^2 = 4j^2 = 2 = -1, \\
  \gamma^5 &= 2j + 2, \\
  \gamma^6 &= j, \\
  \gamma^7 &= j + 2, \\
  \gamma^8 &= 1
  \end{aligned}
  $$

  となって、見事に$8$個すべての非零元を一周する！

<a id="fig-26-01"></a>
::: figure fig-26-01 対話型図解 26.1：既約多項式がつくる有限体$\mathbb{F}_q$の四則演算と乗法群$\mathbb{F}_q^\times$の巡回時計（未実装）
1. 位数$q \in \{4, 5, 7, 8, 9\}$と既約多項式$P(T)$を選び、合成数剰余環$\mathbb{Z}/q\mathbb{Z}$（$q = 4, 8, 9$では零因子が生じて割り算が破綻する）と有限体$\mathbb{F}_p[T]/(P)$（すべての非零元行・列に$1$が現れる）の乗法表を切り替えて対比しよう。
2. 右側の「巡回時計」で底$g \in \mathbb{F}_q^\times$を選び、冪乗軌道$1 \to g \to g^2 \to \cdots$の長さが必ず$q - 1$の約数になり、原始元（たとえば$\mathbb{F}_9 = \mathbb{F}_3[T]/(T^2 + 1)$の$j + 1$）では$q - 1$個すべての非零元を一筆書きで巡回することを確かめよう。
:::

::: tip ここを覚えておこう（後の章への伏線）：方程式$x^q = x$と巡回群$\mathbb{F}_q^\times$がフロベニウスと二次指標を駆動する
本章で証明した2つの関係式——<!--ref:finite-fields#lem-26-4|補題 {n}.4-->[補題 26.4](#lem-26-4)<!--/ref--> (1) の$(x + y)^p = x^p + y^p$と<!--ref:finite-fields#thm-26-2|定理 {n}.2-->[定理 26.2](#thm-26-2)<!--/ref--> (3) の$x^q = x$、および$\mathbb{F}_q^\times$の巡回性——は、この先の第IV部・第V部の至るところで決定的なエンジンとして働きます。

1. **フロベニウス写像と関数体ゼータ（<!--ch:frobenius-function-field..congruence-zeta-->[第27章](../outline.md#ch-frobenius-function-field)〜[第28章](../outline.md#ch-congruence-zeta)<!--/ch-->）**：写像$\mathrm{Frob}_p(x) := x^p$は和も積も保つ体の自己同型であり、有限体$\mathbb{F}_q$を固定点集合$\{x : x^q = x\}$として特徴づけます。これが有限体上の曲線で有理点を数える鍵になります。
2. **二次指標とステパノフ法（<!--ch:hasse-derivatives..stepanov-->[第29章](../outline.md#ch-hasse-derivatives)〜[第30章](../outline.md#ch-stepanov)<!--/ch-->）**：奇素数冪$q$では$\mathbb{F}_q^\times$が偶数位数$q - 1$の巡回群$\langle g_0 \rangle$となるため、非零元は平方元（$g_0^{2k}$）と非平方元（$g_0^{2k+1}$）にきっかり半分ずつ分かれ、$\chi_2(x) := x^{(q-1)/2}$が値$\pm 1$をとる二次指標として曲線上の点個数を捉えます。
3. **数体の不活性素数（<!--ch:number-fields,cm-theta-behrend-->[第35章](../outline.md#ch-number-fields)・[第39章](../outline.md#ch-cm-theta-behrend)<!--/ch-->）**：アルポゲの証明では虚二次体の整数環を「不活性素数$p$」で割った剰余体がまさに位数$p^2$の有限体$\mathbb{F}_{p^2}$になり、整数上で高い素数冪可除性を引き出す舞台を提供します。
:::

---

<a id="sec-26-4"></a>
## §26.4 演習問題

本章で構築した環・イデアル・剰余体・$\mathbb{F}[T]$の算術の基本定理・有限体$\mathbb{F}_q$の存在と一意性・巡回群$\mathbb{F}_q^\times$を自分の手で定着させるため、4つの演習問題（<!--ex:finite-fields#exr-26-1|問題 {n}.1-->[問題 26.1](../exercises/ex26.md#exr-26-1)<!--/ex-->〜<!--ex:finite-fields#exr-26-4|問題 {n}.4-->[問題 26.4](../exercises/ex26.md#exr-26-4)<!--/ex-->）を用意した。

- <!--ex:finite-fields#exr-26-1|問題 {n}.1-->[問題 26.1](../exercises/ex26.md#exr-26-1)<!--/ex-->：$\mathbb{F}_2[T]$上の4次既約多項式$T^4 + T + 1$と$T^4 + T^3 + T^2 + T + 1$による$\mathbb{F}_{16}$の構成、拡張ユークリッド互除法による逆元計算、および両モデルの間の具体的な体同型写像の構築。
- <!--ex:finite-fields#exr-26-2|問題 {n}.2-->[問題 26.2](../exercises/ex26.md#exr-26-2)<!--/ex-->：$\mathbb{F}_p^\times$の巡回性と多項式$T^2 - 1$を用いたウィルソンの定理の証明、$T^2 + 1$が$\mathbb{F}_p$で可約となる条件$p \equiv 1 \pmod 4$の導出、および$\mathbb{F}_9$のすべての原始元の決定。
- <!--ex:finite-fields#exr-26-3|問題 {n}.3-->[問題 26.3](../exercises/ex26.md#exr-26-3)<!--/ex-->：巡回群の各約数位数の元の個数とオイラーのトーシェント関数$\varphi(n)$（原始元の個数$\varphi(q-1)$）、ならびに有限体上の冪乗和$\sum_{x \in \mathbb{F}_q} x^k$の評価公式（ステパノフ法・指標和計算で頻出する基本公式）。
- <!--ex:finite-fields#exr-26-4|問題 {n}.4-->[問題 26.4](../exercises/ex26.md#exr-26-4)<!--/ex-->：ユークリッド型論法による$\mathbb{F}[T]$内の既約多項式の無限性の証明、および有限体$\mathbb{F}_{p^r}$が位数$p^d$の部分体を含むための必要十分条件$d \mid r$（部分体格子構造）の完全証明。

---

<a id="col-26-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ガウスとガロアが切り拓いた「有限の体」の発見（1830年）
#### 1. ガウスの原始根定理と高次合同式の「虚根」への問い

素数$p$を法とする合同算術において乗法群$(\mathbb{Z}/p\mathbb{Z})^\times$が1つの元（**原始根** primitive root）の冪で生成されるという事実は、18世紀にオイラーやルジャンドルも調べ、**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）が1801年刊行の名著『算術研究』（*Disquisitiones Arithmeticae*）第3編（*Sectio Tertia*）で厳密に証明した。実はガウス自身、$\mathbb{Z}/p\mathbb{Z}$上で解を持たない高次合同式に「仮想的な根」を補って$p^r$個の元からなる拡大体系を作る構想を1790年代後半に書き留めていたことが没後の遺稿から知られているが、生前には公表されなかった。

#### 2. 18歳のエヴァリスト・ガロアによる1830年論文と「ガロア体」の誕生

この「有限個の元からなる代数世界」を明確な理論として世に送り出したのが、決闘によりわずか20歳で世を去ったフランスの数学者**エヴァリスト・ガロア**（Évariste Galois, 1811–1832）である。まだ18歳だった1830年6月、ガロアはわずか8ページの論文 *"Sur la théorie des nombres"*（『数論について』）を発表し、素数$p$を法とする既約合同式$F(x) \equiv 0 \pmod p$（次数$\nu$）に対して記号的な根$i$を導入した。

ガロアはその表現

$$
a_0 + a_1 i + a_2 i^2 + \dots + a_{\nu - 1} i^{\nu - 1}
$$

が$p^\nu$個の元からなる完全な四則演算の世界を形づくること、その非零元がすべて$x^{p^\nu - 1} \equiv 1$を満たす1つの原始根の冪として表されること、そしてすべての元が$x^{p^\nu} = x$を満たすことまでを一気に見抜いたのである。後にアメリカの数学者**イーライアキム・ヘイスティングス・ムーア**（Eliakim Hastings Moore）が1893年、有限個の元からなる体は例外なくこのガロアの構成と同型であることを抽象的な体論の枠組みで確立し、これらを称えて**ガロア体**（Galois field、しばしば$\mathrm{GF}(p^r)$とも表記される）と名付けた。

なお、ガロアの1830年原論文では「既約合同式に仮想の根（ガロア虚数）を添える」という表現がとられており、<!--ref:finite-fields#lem-26-1|§{n}.1 補題 {n}.1-->[§26.1 補題 26.1](#lem-26-1)<!--/ref-->・<!--ref:finite-fields#lem-26-2|§{n}.2 補題 {n}.2-->[§26.2 補題 26.2](#lem-26-2)<!--/ref-->で用いた「多項式環を極大イデアル$(P)$で割った剰余環$\mathbb{F}_p[T]/(P)$」という定式化は、19世紀後半以降のデデキントやシュタイニッツらを経て確立した現代的な再構成である。20歳にも満たない青年が、のちにリーマン予想の関数体版を解く舞台となる小宇宙の扉を開いたのだ。
:::
