# 第<!--chnum:finite-fields-->26<!--/chnum-->章 有限体の小宇宙をつくる——多項式環の素因数分解と有限体$\mathbb{F}_q$の構成

<!--ch:pnt-->[第25章](./ch25-pnt-and-classical-wall.md)<!--/ch-->で私たちは、三角不等式$3 + 4\cos\theta + \cos 2\theta \ge 0$とゼータ関数の部分分数展開を結びつけることで、<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->以来の宿題であった**素数定理**（<!--ref:pnt#thm-25-2|第{n}章 定理 {n}.2-->[第25章 定理 25.2](./ch25-pnt-and-classical-wall.md#thm-25-2)<!--/ref-->）を無条件で完結させた。しかし同時に、同じ枠組みのままでは無零点領域の幅が$\frac{c_0}{\log(\lvert t\rvert + 2)}$へと縮んでしまい、臨界線$\operatorname{Re}(s) = \frac{1}{2}$どころか固定幅の帯$\operatorname{Re}(s) > 1 - \varepsilon_0$にも届かないという**古典的手法の壁**（<!--ref:pnt#sec-25-3-wall|第{n}章 §{n}.3-->[第25章 §25.3](./ch25-pnt-and-classical-wall.md#sec-25-3-wall)<!--/ref-->）にも直面した。

ここで素数の世界を一歩離れ、まったく別の方向からこの壁を見つめ直してみよう。実は数学の世界には、整数の環$\mathbb{Z}$とそっくりの構造をもちながら、**すでにリーマン予想の類似物が完全に証明されている「平行世界」**が存在する。それが、有限個の元からなる四則演算の世界――**有限体**$\mathbb{F}_q$と、その上の多項式環$\mathbb{F}_q[T]$および代数曲線の世界である。

続く<!--ch:frobenius-function-field..stepanov-->[第27章](./ch27-frobenius-and-polynomial-zeta.md)〜[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->では、有限体上の多項式や曲線に付随するゼータ関数を築く。その際、一般の代数曲線に対する合同ゼータ関数の有理性や関数等式などは外部定理として引用したうえで、**奇標数の有限体$\mathbb{F}_q$上で平方因子を持たない非定数多項式$f(x) \in \mathbb{F}_q[x]$が定める超楕円曲線$y^2 = f(x)$の滑らかな射影モデル**については、有理点個数の誤差が平方根スケール$\sqrt{q}$に収まること（超楕円曲線版のリーマン予想）を**ステパノフ法**（[`[Ste1969]`](../references/bibliography.md#bib-ste1969), [`[Bom1973]`](../references/bibliography.md#bib-bom1973), [`[IK04]`](../references/bibliography.md#bib-ik04)）によって初等的に完全証明する予定である。そしてそれだけにとどまらない。<!--ch:cm-theta-behrend..main-inequality-->[第39章](../outline.md#ch-cm-theta-behrend)〜[第44章](../outline.md#ch-main-inequality)<!--/ch-->で学ぶ**レヴェント・アルポゲ**（Levent Alpöge）らの2026年の仕事（[`[Alp26]`](../references/bibliography.md#bib-alp26)）――現在も人間が読める形への書き直しと数学的検証が進められている、リーマン予想およびディリクレ$L$関数の一般化リーマン予想のLean 4形式証明――は、この有限体上のステパノフ法で鍛えられた「高い重複度を持つ補助構成と上界の衝突」という設計図を、総定値ユニタリ群上の連鎖テータリフトを通じて整数$\mathbb{Z}$の舞台へ移し替えることで古典の壁を突破している。

では、その平行世界の出発点である**有限体**とは、そもそもどうやって作るのだろうか。素数$p$を法とする時計の算数$\mathbb{Z}/p\mathbb{Z}$を作れば、要素数$2, 3, 5, 7, \dots$の足し算・引き算・掛け算・割り算が閉じた世界が得られることは初等整数論でお馴染みである。ところが、「$4$個の元からなる四則演算の世界」を作ろうとして$4$で割った余り$\mathbb{Z}/4\mathbb{Z}$を考えると、$\overline{2} \cdot \overline{2} = \overline{0}$となってしまい、$0$以外の数$\overline{2}$で割ることができなくなる。要素数$4$や$8$や$9$の有限体は本当に存在するのか、もし存在するならどのように構成され、同じ要素数に対して本質的に何種類あるのだろうか。

実数$\mathbb{R}$では解けない方程式$X^2 + 1 = 0$の解として虚数単位$i$を付け足し複素数$\mathbb{C}$を作ったのと同じ発想で、$\mathbb{F}_2$上では解を持たない多項式$T^2 + T + 1$の根を付け足すと、要素数$4$の美しい体$\mathbb{F}_4$が誕生する。本章では抽象代数学を未習の読者を想定し、**環とイデアル**（<!--ref:finite-fields#sec-26-1|§{n}.1-->[§26.1](#sec-26-1)<!--/ref-->）および**準同型定理・分数体・極大イデアル**（<!--ref:finite-fields#sec-26-2|§{n}.2-->[§26.2](#sec-26-2)<!--/ref-->）を最小の公理から立ち上げる。続いて多項式環$\mathbb{F}[T]$の**割り算・根・ユークリッドの互除法**（<!--ref:finite-fields#sec-26-3|§{n}.3-->[§26.3](#sec-26-3)<!--/ref-->）から**既約性と一意分解・$4$元体**（<!--ref:finite-fields#sec-26-4|§{n}.4-->[§26.4](#sec-26-4)<!--/ref-->）へと進み、最後に**標数と分解体**（<!--ref:finite-fields#sec-26-5|§{n}.5-->[§26.5](#sec-26-5)<!--/ref-->）、**乗法群の巡回性**（<!--ref:finite-fields#sec-26-6|§{n}.6-->[§26.6](#sec-26-6)<!--/ref-->）、そして**有限体$\mathbb{F}_q$の存在・同型を除く一意性・任意次数の既約多項式の存在**（<!--ref:finite-fields#sec-26-7|§{n}.7-->[§26.7](#sec-26-7)<!--/ref-->）までを一切の循環論法なしに証明し切る。

---

<a id="sec-26-1"></a>
## §26.1 環とイデアル

::: prereq
### 素数と合成数の定義 | <!--ref:preface#def-0-1|{label} §{n}.1 定義 {n}.1-->[序文 §0.1 定義 0.1](./ch00-preface.md#def-0-1)<!--/ref-->
$2$以上の自然数のうち$1$と自分自身以外に正の約数を持たないものを素数と呼び、素数全体の集合を$\mathcal{P}$で表す。

### 整数の整除 | <!--ref:arithmetic-abel#def-1-1|第{n}章 §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-arithmetic-and-abel-summation.md#def-1-1)<!--/ref-->
整数$a \in \mathbb{Z}$と自然数$d \in \mathbb{N}$に対する整除$d \mid a$の定義（$a = dk$となる整数$k \in \mathbb{Z}$の存在）。
:::

有限個の元からなる数の体系をゼロから作る前に、私たちがすでに知っている身近な実験場――整数の剰余計算――を観察してみよう。整数全体の集合$\mathbb{Z}$に、ある正整数$n \ge 2$を法とする合同関係$a \equiv b \pmod n$（すなわち$n \mid (a - b)$）を入れ、余りが等しい整数同士を$1$つのグループ$\overline{a} := \{a + kn : k \in \mathbb{Z}\}$にまとめると、$n$個の元$\{\overline{0}, \overline{1}, \dots, \overline{n - 1}\}$からなる集合$\mathbb{Z}/n\mathbb{Z}$が得られる。ここで足し算を$\overline{a} + \overline{b} := \overline{a + b}$、掛け算を$\overline{a} \cdot \overline{b} := \overline{ab}$と定めると、$n = 5$のときと$n = 4, 6$のときで決定的な違いが現れる。

まず$n = 5$の$\mathbb{Z}/5\mathbb{Z} = \{\overline{0}, \overline{1}, \overline{2}, \overline{3}, \overline{4}\}$で$0$以外の元の掛け算を計算してみると、

$$
\begin{aligned}
\overline{1}\cdot\overline{1} &= \overline{1}, \\
\overline{2}\cdot\overline{3} &= \overline{6} = \overline{1}, \\
\overline{3}\cdot\overline{2} &= \overline{1}, \\
\overline{4}\cdot\overline{4} &= \overline{16} = \overline{1}
\end{aligned}
$$

となり、$\overline{0}$以外のすべての元に「掛けると$\overline{1}$になる逆元」が存在する。したがって$\mathbb{Z}/5\mathbb{Z}$の内部だけで、$0$での割り算を除く四則演算が閉じている。では$n = 4$や$n = 6$ではどうだろうか。$\mathbb{Z}/4\mathbb{Z}$では

$$
\overline{2}\cdot\overline{2} = \overline{4} = \overline{0}
$$

となり、$0$でない元同士を掛けたのに結果が$\overline{0}$に潰れてしまう。もし$\overline{2}$に逆元$u$があったとすれば、

$$
\begin{aligned}
\overline{2}
&= \overline{1}\cdot\overline{2} = (u\cdot\overline{2})\cdot\overline{2} \\
&= u\cdot(\overline{2}\cdot\overline{2}) = u\cdot\overline{0} = \overline{0}
\end{aligned}
$$

という矛盾が生じるから、$\overline{2}$では割れない。同様に$\mathbb{Z}/6\mathbb{Z}$でも$\overline{2}\cdot\overline{3} = \overline{6} = \overline{0}$が起き、$\overline{2}, \overline{3}, \overline{4}$には逆元が存在しない。

この違いの本質を一般の舞台で捉え、さらに「整数」だけでなく「多項式」にも同じ理論を適用できるようにするため、まずは足し算と掛け算が備わった代数構造の言葉――**環**（ring）、**整域**（integral domain）、**体**（field）――を厳密に定めよう。

<a id="def-26-1"></a>
> **定義 26.1（可換環・単元・零因子・整域・体・環準同型）**
> 集合$R$に$2$つの二項演算（加法$+$と乗法$\cdot$）および$2$つの特別な元$0_R, 1_R \in R$が備わり、任意の$a, b, c \in R$に対して次の公理をすべて満たすとき、組$(R, +, \cdot, 0_R, 1_R)$（文脈が明らかなときは単に$R$と書く）を**単位的可換環**（commutative ring with unity）、あるいは本章では略して可換環という<!--mn:mn-26-1-->。
>
> ::: margin mn-26-1 | 記号と用語の約束 | 本章では略して可換環という
> 一般の代数学では乗法が可換でない非可換環（行列環$M_2(\mathbb{R})$など）や$1_R$を持たない擬環（偶数全体$2\mathbb{Z}$など）も扱いますが、本書では多項式環や数体の整数環など乗法が可換で単位元$1_R$を持つ環しか登場しないため、単に「可換環」または「環」と呼ぶときは常に単位元$1_R$をもつ可換環を指します。また$0_R, 1_R$は文脈が明らかなときは単に$0, 1$と略記します。
> :::
>
> 1. **加法の結合律・交換律・単位元・逆元**
>    $(a + b) + c = a + (b + c)$、$a + b = b + a$、$a + 0_R = a$が成り立ち、各$a \in R$に対して$a + (-a) = 0_R$を満たす加法逆元$-a \in R$が存在する（差を$b - a := b + (-a)$と定める）。
> 2. **乗法の結合律・交換律・単位元**
>    $(ab)c = a(bc)$、$ab = ba$、$a\cdot 1_R = a$が成り立つ（乗法記号$\cdot$は適宜省略して$ab$と記す）。
> 3. **分配律**
>    $a(b + c) = ab + ac$および$(a + b)c = ac + bc$が成り立つ。
>
> 可換環$R$について、次の概念を定める。
>
> - **零環と非自明環**
>   $1_R = 0_R$となる可換環は$R = \{0_R\}$の$1$元のみからなる**零環**（zero ring）に限られる。これに対して$1_R \ne 0_R$を満たす可換環を非自明環という。
> - **単元と単元群**
>   元$u \in R$に対して$uv = 1_R$を満たす元$v \in R$が存在するとき、$u$を$R$の**単元**（unit、または**可逆元** invertible element）という。存在すれば$v$はただ$1$つに定まり（実際$uv = 1_R = uw$なら$v = v(uw) = (vu)w = 1_R w = w$）、これを$u^{-1}$と記す。$R$の単元全体の集合を$R^\times$と書く（乗法について閉じ、単位元$1_R$と逆元を持つため乗法群をなす）。
> - **零因子**
>   $a \in R \setminus \{0_R\}$に対して$ab = 0_R$を満たす$b \in R \setminus \{0_R\}$が存在するとき、$a$を**零因子**（zero divisor）という。
> - **整域**
>   $1_R \ne 0_R$であり、かつ$R$が零因子を持たないとき（すなわち任意の$a, b \in R$について$ab = 0_R \implies a = 0_R \text{ または } b = 0_R$が成り立つとき）、$R$を**整域**（integral domain）という。
> - **体**
>   $1_R \ne 0_R$であり、かつ$0_R$以外のすべての元が単元であるとき（すなわち$R^\times = R \setminus \{0_R\}$のとき）、$R$を**体**（field）という。
> - **部分環・部分体・環準同型**
>   $R$の部分集合$S \subseteq R$が$0_R, 1_R \in S$を含み、かつ$S$の元の和・差・積について閉じているとき、$S$を$R$の**部分環**（subring）という。さらに$S$自体が体であるとき、$S$を$R$の**部分体**（subfield）という。
>   また$2$つの可換環$R, S$の間の写像$\varphi\colon R \to S$が、すべての$a, b \in R$に対して
>
>   $$
>   \begin{aligned}
>   \varphi(a + b) &= \varphi(a) + \varphi(b), \\
>   \varphi(ab) &= \varphi(a)\varphi(b), \\
>   \varphi(1_R) &= 1_S
>   \end{aligned}
>   $$
>
>   を満たすとき、$\varphi$を**環準同型**（ring homomorphism）という。全単射である環準同型を**環同型**（ring isomorphism、特に体同士のときは**体同型** field isomorphism）といい、$R$と$S$の間に環同型が存在するとき$R \cong S$と書く。

定義 26.1の公理から直ちに従う基本法則を、最初の一歩として確認しておこう。

1. **加法単位元・逆元の一意性と$0_R\cdot a = 0_R$**
   加法単位元は$0_R' = 0_R' + 0_R = 0_R$より一意であり、$a$の加法逆元も$x = x + (a + y) = (x + a) + y = y$より一意である。さらに分配律より$0_R\cdot a = (0_R + 0_R)a = 0_R\cdot a + 0_R\cdot a$であるから、両辺に$-(0_R\cdot a)$を加えて$0_R\cdot a = 0_R$を得る。ここから特に$1_R = 0_R$のとき任意の$a \in R$で$a = a\cdot 1_R = a\cdot 0_R = 0_R$となるため、零環は$\{0_R\}$に限られる。
2. **符号の法則と環準同型の基本性質**
   $a + (-1_R)a = (1_R + (-1_R))a = 0_R\cdot a = 0_R$より$(-1_R)a = -a$、よって$(-a)(-b) = (-1_R)^2 ab = ab$が成り立つ。また環準同型$\varphi\colon R \to S$では$\varphi(0_R) = \varphi(0_R + 0_R) = \varphi(0_R) + \varphi(0_R)$から$\varphi(0_R) = 0_S$、続いて$\varphi(-a) = -\varphi(a)$、$\varphi(a - b) = \varphi(a) - \varphi(b)$が従う。もし$\varphi$が環同型なら、逆写像$\varphi^{-1}\colon S \to R$もまた環同型になることは$\varphi\bigl(\varphi^{-1}(x + y)\bigr) = x + y = \varphi\bigl(\varphi^{-1}(x) + \varphi^{-1}(y)\bigr)$と単射性から確かめられる。
3. **なぜ$\varphi(1_R) = 1_S$を環準同型の条件に入れるのか**
   もし$\varphi(1_R) = 1_S$を課さないと、零写像$x \mapsto 0_S$や直積環$S_1 \times S_2$の片方への埋め込み$x \mapsto (x, 0)$まで許されてしまう。$\varphi(1_R) = 1_S$を課すことで、たとえば$u \in R^\times$の像$\varphi(u)$が$\varphi(u)\varphi(u^{-1}) = \varphi(1_R) = 1_S$より必ず$S^\times$に入る、という単元群の保存が保証される。
4. **すべての体は整域であり、整域では簡約律が成り立つ**
   体$F$では$1_F \ne 0_F$である。もし$a, b \in F$が$ab = 0_F$かつ$a \ne 0_F$を満たせば、$a \in F^\times$ゆえ$b = (a^{-1}a)b = a^{-1}(ab) = 0_F$となる。よって体は整域である。逆に任意の整域$R$では、$a \ne 0_R$かつ$ab = ac$ならば$a(b - c) = 0_R$より$b - c = 0_R$、すなわち**乗法の簡約律**（cancellation law）$b = c$が成り立つ（また非自明環では零因子が単元になることはない）。

体から体への環準同型は強い剛性を持つ。体$K$から非自明環$S$（$1_S \ne 0_S$）への環準同型$\varphi\colon K \to S$が与えられたとする。もしある$a \in K \setminus \{0_K\}$に対して$\varphi(a) = 0_S$となったなら、

$$
\begin{aligned}
1_S &= \varphi(1_K) = \varphi(a\cdot a^{-1}) \\
&= \varphi(a)\varphi(a^{-1}) = 0_S\cdot\varphi(a^{-1}) = 0_S
\end{aligned}
$$

となり仮定$1_S \ne 0_S$に矛盾する。したがって**体$K$から非自明環$S$への環準同型は必ず単射**であり、$\varphi(K) \subseteq S$は$K$と同型な$S$の部分体になる。

さて、有限体の構成に向けて、冒頭の$\mathbb{Z}/5\mathbb{Z}$のような「余りの環」を一般の可換環$R$上で構成しよう。整数では「$5$で割り切れる数全体$5\mathbb{Z}$」を$0$と同一視することで$\mathbb{Z}/5\mathbb{Z}$を作った。では一般の可換環$R$において、「$0$とみなして折り畳んでも足し算・掛け算が壊れない部分集合$I \subseteq R$」はどのような条件を満たすべきだろうか。

もし$x, y \in I$（つまり$0$とみなしたい元）であれば、まず同値関係と剰余類の加法・減法が定まるための前提として、$I$は$0_R$を含み、和$x + y$および差$x - y$について閉じていなければならない。この前提のもとで、$a' = a + x,\ b' = b + y$（$x, y \in I$）と代表元を取り替えたときの積の差を計算すると、

$$
(a + x)(b + y) - ab = ay + bx + xy
$$

となる。$I$が$0_R$を含み加減に閉じる前提のもとで右辺が常に$I$に入るための必要十分条件こそが、**任意の$r \in R$と$x \in I$に対して$rx \in I$が成り立つこと**（任意倍に対する閉性）なのである<!--mn:mn-26-2-->。実際、必要性は$a = y = 0_R,\ b = r$とおいて$rx \in I$から従い、十分性は$ay, bx, xy \in I$の和$ay + bx + xy \in I$より従う。この「吸い込み性」を持つ部分集合を**イデアル**と呼ぶ。

::: margin mn-26-2 | 定義の動機 | 任意倍に対する閉性
部分環（たとえば$\mathbb{Q}$の中の$\mathbb{Z}$）は自分自身の掛け算には閉じていますが、外側の元$r = \frac{1}{2} \in \mathbb{Q}$を$x = 1 \in \mathbb{Z}$に掛けると$\frac{1}{2} \notin \mathbb{Z}$となり外へはみ出してしまいます。そのため「$\mathbb{Q}/\mathbb{Z}$」には商環としての掛け算を定義できません（$a \equiv a' \pmod{\mathbb{Z}}$から$\frac{1}{2}a \equiv \frac{1}{2}a'$が成り立たないため）。剰余環$R/I$の乗法が良定義になるためには、単なる部分環ではなくイデアルの吸い込み条件$r \in R,\ x \in I \implies rx \in I$が不可欠なのです。
:::

<a id="def-26-2"></a>
> **定義 26.2（イデアル・単項イデアル・剰余環・素イデアル・極大イデアル）**
> 可換環$R$の部分集合$I \subseteq R$が次の$3$条件を満たすとき、$I$を$R$の**イデアル**（ideal）という。
>
> 1. $0_R \in I$（空でない）。
> 2. 任意の$x, y \in I$に対して$x - y \in I$（加法・減法について閉じる；とくに$x + y = x - (0_R - y) \in I$）。
> 3. 任意の$r \in R$と$x \in I$に対して$rx \in I$（環$R$の乗法による吸収律）。
>
> イデアルに関して次の用語と演算を定める。
>
> - **単項イデアルとイデアルの和**
>   元$a \in R$に対し、$(a) := aR := \{ra : r \in R\}$は$a$を含む最小のイデアルであり、これを$a$で生成される**単項イデアル**（principal ideal）という（とくに$(0_R) = \{0_R\}$を零イデアル、$(1_R) = R$を単位イデアルという）。また$2$つのイデアル$I, J \subseteq R$に対して和$I + J := \{x + y : x \in I,\ y \in J\}$も$R$のイデアルであり、$I$と$J$をともに含む最小のイデアルとなる。とくに$I + aR = \{x + ra : x \in I,\ r \in R\}$および$2$元が生成するイデアル$aR + bR = \{ra + sb : r, s \in R\}$はイデアルである<!--mn:mn-26-3-->。
>
>   ::: margin mn-26-3 | 記号の注意 | $2$元が生成するイデアル
>   開区間$(a, b)$や最大公約数との混同を防ぐため、本章では$2$元$a, b$が生成するイデアルを$(a, b)$と書かず、$aR + bR$（あるいは多項式環では$f\mathbb{F}[T] + g\mathbb{F}[T]$）と記します。単項イデアルには文脈が明らかな場合に$(a)$または$(P(T))$を用います。
>   :::
>
> - **剰余環（商環）**
>   $R$のイデアル$I$に対し、関係$a \sim b \iff a - b \in I$（$a \equiv b \pmod I$とも記す）は同値関係であり、同値類$a + I := \{a + x : x \in I\}$全体の集合を$R/I$と書く。加法と乗法を
>
>   $$
>   \begin{aligned}
>   (a + I) + (b + I) &:= (a + b) + I, \\
>   (a + I)(b + I) &:= ab + I
>   \end{aligned}
>   $$
>
>   と定めると（下記の確認により代表元の選び方に依らず定まり）、$R/I$は零元$0_R + I = I$および乗法単位元$1_R + I$を持つ可換環になる。これを$R$の$I$による**剰余環**（quotient ring / residue ring）または**商環**という。
> - **素イデアルと極大イデアル**
>   $R$の真イデアル$I \subsetneq R$（すなわち$I \ne R$）について：
>   - 任意の$a, b \in R$に対して$ab \in I \implies a \in I \text{ または } b \in I$が成り立つとき、$I$を**素イデアル**（prime ideal）という。
>   - $I \subseteq J \subseteq R$を満たす$R$のイデアル$J$が$J = I$または$J = R$に限られるとき、$I$を**極大イデアル**（maximal ideal）という。

定義 26.2で述べた「剰余環$R/I$の演算が代表元の選び方に依らないこと（良定義性）」と「$I = R$の判定」をその場で確かめておこう。まず$a - a = 0_R \in I$（反射律）、$a - b \in I \implies b - a = -(a - b) \in I$（対称律）、$a - b \in I$かつ$b - c \in I \implies a - c = (a - b) + (b - c) \in I$（推移律）ゆえ、$\sim$は$R$上の同値関係である。次に$a + I = a' + I$かつ$b + I = b' + I$とすると、$x := a' - a \in I,\ y := b' - b \in I$とおけて、

$$
\begin{aligned}
(a' + b') - (a + b) &= x + y \in I, \\
a'b' - ab &= ay + bx + xy \in I
\end{aligned}
$$

がイデアルの定義(2)(3)から従う。よって$(a' + b') + I = (a + b) + I$かつ$a'b' + I = ab + I$であり、加法と乗法はともに代表元に依らない。結合律・交換律・分配律・単位元法則は$R$の法則からそのまま受け継がれ、自然な射影$\pi\colon R \to R/I$（$\pi(a) := a + I$）は$\pi(1_R) = 1_R + I$を満たす全射環準同型である。またイデアル$I \subseteq R$について、$1_R \in I$ならば任意の$r \in R$で$r = r\cdot 1_R \in I$となるから$I = R$である（より一般に$u \in I \cap R^\times$なら$1_R = u^{-1}u \in I \implies I = R$）。したがって

$$
I \ne R \iff 1_R \notin I \iff 1_R + I \ne 0_R + I
$$

（すなわち$R/I$が零環でないこと）が常に成り立つ。

---

<a id="sec-26-2"></a>
## §26.2 準同型・分数体と極大イデアル

::: prereq
### 素数とベズーの等式 | <!--ref:preface#def-0-1|{label} §{n}.1 定義 {n}.1-->[序文 §0.1 定義 0.1](./ch00-preface.md#def-0-1)<!--/ref-->・<!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
素数の定義、および$(a, b) \ne (0, 0)$に対する整数$ax + by = \gcd(a, b)$の成立（ベズーの等式）。

### 可換環・整域・体とイデアル・剰余環 | <!--ref:finite-fields#def-26-1|§{n}.1 定義 {n}.1-->[§26.1 定義 26.1](#def-26-1)<!--/ref-->・<!--ref:finite-fields#def-26-2|定義 {n}.2-->[定義 26.2](#def-26-2)<!--/ref-->
単位的可換環、単元、整域（乗法の簡約律）、体、環準同型、ならびにイデアル、剰余環$R/I$、素イデアル、極大イデアルの定義。
:::

ここで「環から別の環への写像（準同型）」の核と像を整理する**準同型定理**と、整域から分数の世界を作る**分数体**の構成をまとめて確立しよう。多項式環から有限体$\mathbb{F}_q$を作るときも、多項式環を分数にして有理関数体$\mathbb{F}_q(T)$を作るときも、この命題 26.1 がすべての計算を支える基礎になる。

<a id="prop-26-1"></a>
> **命題 26.1（環の準同型定理と整域の分数体$\operatorname{Frac}(R)$の構成）**
> 1. **環の準同型定理（第一同型定理）**
>    可換環の間の環準同型$\varphi\colon R \to S$に対して、その**核**（kernel）
>
>    $$
>    \ker\varphi := \{a \in R : \varphi(a) = 0_S\}
>    $$
>
>    は$R$のイデアルであり、その**像**（image）$\operatorname{Im}\varphi := \{\varphi(a) : a \in R\}$は$S$の部分環である。さらに写像
>
>    $$
>    \begin{aligned}
>    \overline{\varphi}\colon R/\ker\varphi &\to \operatorname{Im}\varphi, \\
>    \overline{\varphi}(a + \ker\varphi) &:= \varphi(a)
>    \end{aligned}
>    $$
>
>    は良定義な環同型を与える（すなわち$R/\ker\varphi \cong \operatorname{Im}\varphi$）。とくに$\varphi$が全射であれば$R/\ker\varphi \cong S$である。
> 2. **整域の分数体（商体）の構成**
>    任意の整域$R$に対して、直積集合$R \times (R \setminus \{0_R\})$上に二項関係$(a, b) \sim (c, d) \iff ad = bc$を定めると、これは同値関係になる。組$(a, b)$の同値類を分数$\frac{a}{b}$と書き、同値類全体の集合を$\operatorname{Frac}(R)$と記すとき、加法と乗法を
>
>    $$
>    \begin{aligned}
>    \frac{a}{b} + \frac{c}{d} &:= \frac{ad + bc}{bd}, \\
>    \frac{a}{b} \cdot \frac{c}{d} &:= \frac{ac}{bd}
>    \end{aligned}
>    $$
>
>    と定めれば、これらは代表元の取り方に依らず良定義であり、$\operatorname{Frac}(R)$は零元$\frac{0_R}{1_R}$・乗法単位元$\frac{1_R}{1_R}$を持つ体になる。この体を$R$の**分数体**（field of fractions）または**商体**（quotient field）という。さらに写像$\iota\colon R \to \operatorname{Frac}(R)$（$\iota(a) := \frac{a}{1_R}$）は単射環準同型であり、$R$は$\operatorname{Frac}(R)$の部分環と同一視できる。

**証明.** **(1)** $\varphi(0_R) = 0_S$より$0_R \in \ker\varphi$である。$x, y \in \ker\varphi$なら$\varphi(x - y) = \varphi(x) - \varphi(y) = 0_S$ゆえ$x - y \in \ker\varphi$、また$r \in R,\ x \in \ker\varphi$なら$\varphi(rx) = \varphi(r)\varphi(x) = \varphi(r)\cdot 0_S = 0_S$ゆえ$rx \in \ker\varphi$である。よって$I := \ker\varphi$は$R$のイデアルである。$\operatorname{Im}\varphi$が$0_S = \varphi(0_R),\ 1_S = \varphi(1_R)$を含み和・差・積に閉じることも環準同型の定義から従う。

写像$\overline{\varphi}$については、

$$
\begin{aligned}
a + I = a' + I
&\iff a - a' \in I = \ker\varphi \\
&\iff \varphi(a) - \varphi(a') = \varphi(a - a') = 0_S \\
&\iff \varphi(a) = \varphi(a')
\end{aligned}
$$

が両方向に成り立つ。右向きの含意は$\overline{\varphi}$の良定義性を、左向きの含意は単射性を保証する。全射性は$\operatorname{Im}\varphi$の定義から明らかであり、$\overline{\varphi}$が加法・乗法と単位元$1_R + I \mapsto \varphi(1_R) = 1_S$を保つことも$\varphi$の準同型性から従う。ゆえに$\overline{\varphi}$は環同型である。

**(2)** 整域$R$において$b, d, f \in R \setminus \{0_R\}$とする。$ab = ba$より$(a, b) \sim (a, b)$、$ad = bc \implies cb = da$より対称律が成り立つ。推移律を示すため$(a, b) \sim (c, d)$かつ$(c, d) \sim (e, f)$、すなわち$ad = bc$かつ$cf = de$と仮定する。$d$を掛けた$af$を調べると、

$$
d(af) = (ad)f = (bc)f = b(cf) = b(de) = d(be)
$$

となる。ここで$R$が整域であり、かつ分母$d \ne 0_R$であることから、簡約律により両辺の$d$を約して$af = be$、すなわち$(a, b) \sim (e, f)$が得られる<!--mn:mn-26-4-->。こうして$\sim$は同値関係である。

::: margin mn-26-4 | 仮定を外した反例 | 簡約律により両辺の$d$を約して$af = be$
もし$R$が整域でないと（零因子があると）、分数の同値関係$\sim$の推移律そのものが崩壊します！ たとえば$R = \mathbb{Z}/6\mathbb{Z}$で、非零元として$b, d, f \in \{\overline{1}, \overline{2}, \overline{3}, \overline{4}, \overline{5}\}$を許すと、$(\overline{1}, \overline{1}) \sim (\overline{2}, \overline{2})$（$\overline{1}\cdot\overline{2} = \overline{1}\cdot\overline{2}$）かつ$(\overline{2}, \overline{2}) \sim (\overline{0}, \overline{3})$（$\overline{2}\cdot\overline{3} = \overline{0} = \overline{2}\cdot\overline{0}$）が成り立つにもかかわらず、$(\overline{1}, \overline{1}) \not\sim (\overline{0}, \overline{3})$（$\overline{1}\cdot\overline{3} = \overline{3} \ne \overline{0}$）となってしまいます。整域の簡約律が分数の世界の土台なのです。
:::

次に$b, d \in R \setminus \{0_R\}$のとき、$R$が整域ゆえ積$bd \ne 0_R$である。代表元を$(a, b) \sim (a', b')$（$ab' = a'b$）および$(c, d) \sim (c', d')$（$cd' = c'd$）に取り替えると、

$$
\begin{aligned}
(ad + bc)(b'd')
&= (ab')(dd') + (bb')(cd') \\
&= (a'b)(dd') + (bb')(c'd) \\
&= (a'd' + b'c')(bd), \\
(ac)(b'd')
&= (ab')(cd') = (a'b)(c'd) = (a'c')(bd)
\end{aligned}
$$

が成り立つため、加法と乗法はともに同値類の代表元の選び方に依らず良定義である。

結合律・交換律は$R$の演算から直接従う。分配律も、$b \ne 0_R$による分母・分子の共通因子$b$の約分（すなわち$(b(acf + ade), b(bdf)) \sim (acf + ade, bdf)$）を用いれば、通分によって簡潔に確かめられる：

$$
\begin{aligned}
\frac{ac}{bd} + \frac{ae}{bf}
&= \frac{acbf + aebd}{b^2 df}
= \frac{b(acf + ade)}{b(bdf)} \\
&= \frac{acf + ade}{bdf}
= \frac{a}{b}\left(\frac{c}{d} + \frac{e}{f}\right).
\end{aligned}
$$

また$\frac{a}{b} + \frac{0_R}{1_R} = \frac{a}{b}$、$\frac{a}{b} + \frac{-a}{b} = \frac{0_R}{b^2} = \frac{0_R}{1_R}$、および$\frac{a}{b}\cdot\frac{1_R}{1_R} = \frac{a}{b}$が成り立ち、さらに$1_R \ne 0_R$より$\frac{1_R}{1_R} \ne \frac{0_R}{1_R}$である。そして$\frac{a}{b} \ne \frac{0_R}{1_R}$とは$a \ne 0_R$のことにほかならないから、その元は逆元$\frac{b}{a} \in \operatorname{Frac}(R)$を持ち、$\frac{a}{b}\cdot\frac{b}{a} = \frac{ab}{ba} = \frac{1_R}{1_R}$となる。よって$\operatorname{Frac}(R)$は体である。最後に$\iota(a) = \frac{a}{1_R}$は環準同型であり、$\iota(a) = \iota(b) \iff a = b$より単射である。$\blacksquare$

ここで初学者が混同しやすい**「商環（剰余環）$R/I$」と「分数体（商体）$\operatorname{Frac}(R)$」の違い**を整理しておこう。どちらも商（quotient）に由来する名を持ち、自然な準同型写像はいずれも$R$を出発点とするが、前者は元を同一視する全射、後者は体へ埋め込む単射という異なる役割を持つ構成である。

- **商環（剰余環）$R/I$**は、$I$の元をすべて$0$とみなして同値類にまとめる操作であり、自然な準同型写像$\pi\colon R \to R/I$（$a \mapsto a + I$）は**全射**である。たとえば無限環$\mathbb{Z}$を単項イデアル$(5) = 5\mathbb{Z}$で割ると、元の個数が$5$個の有限体$\mathbb{Z}/5\mathbb{Z} = \mathbb{F}_5$が得られる一方、$I = (4)$では零因子$\overline{2}$が生じて体にならない。境界例として零イデアル$I = (0_R)$をとると$R/(0_R) \cong R$となり、何も潰されない。
- **分数体（商体）$\operatorname{Frac}(R)$**は、整域$R$をそのまま保ったまま、$0$以外の元の逆数$\frac{1}{b}$を付け加えて体へ埋め込む操作であり、自然な準同型写像$\iota\colon R \to \operatorname{Frac}(R)$（$a \mapsto \frac{a}{1_R}$）は**単射**である。たとえば$\operatorname{Frac}(\mathbb{Z}) = \mathbb{Q}$であり、多項式環$\mathbb{F}_q[T]$の分数体$\operatorname{Frac}(\mathbb{F}_q[T])$は有理関数体$\mathbb{F}_q(T)$になる。なお$R$がすでに体である場合はすべての非零元が逆元を持つため$\iota\colon R \xrightarrow{\sim} \operatorname{Frac}(R)$は同型になる。

<a id="table-26-1"></a>

| 比較項目 | 商環（剰余環）$R/I$ | 分数体（商体）$\operatorname{Frac}(R)$ |
| :--- | :--- | :--- |
| 必要な前提 | 任意の可換環$R$とイデアル$I \subseteq R$ | 整域$R$（零因子なし・$1_R \ne 0_R$） |
| 構成の仕組み | $a - b \in I$の元を同一視する（$I$を$0$とみなす） | 分数$\frac{a}{b}$（$b \ne 0_R$）を付け加える |
| 自然な写像 | $\pi\colon R \to R/I$（**全射**） | $\iota\colon R \to \operatorname{Frac}(R)$（**単射**） |
| 境界での挙動 | $I = (0_R)$なら$R/(0_R) \cong R$ | $R$がすでに体なら$\operatorname{Frac}(R) \cong R$ |
| 必ず体になるか | 否（$I$が極大イデアルのときに限り体になる） | 常に体になる |
| $\mathbb{Z}$での代表例 | $\mathbb{Z}/5\mathbb{Z} = \mathbb{F}_5$（有限体）、$\mathbb{Z}/4\mathbb{Z}$（体でない） | $\operatorname{Frac}(\mathbb{Z}) = \mathbb{Q}$（有理数体・無限体） |
| $\mathbb{F}_q[T]$での例 | $\mathbb{F}_2[T]/(T^2 + T + 1) = \mathbb{F}_4$（有限体） | $\operatorname{Frac}(\mathbb{F}_q[T]) = \mathbb{F}_q(T)$（有理関数体・無限体） |

商環$R/I$と分数体$\operatorname{Frac}(R)$は互いに逆の操作ではない（$\pi\colon R \to R/I$と$\iota\colon R \to \operatorname{Frac}(R)$はいずれも$R$からの写像であり、一方は$I$を$0$に潰す全射、他方は逆元を補って埋め込む単射という異なる役割を担う）。この対比を頭に置いたうえで、商環$R/I$が「いつ整域になり、いつ体になるのか」をイデアル$I$の性質で特徴づける次の基本補題を証明しよう。とくに(2)の両方向（極大性 $\iff$ 体性）は、このあと多項式環の商環として$\mathbb{F}_4$や$\mathbb{F}_q$を生み出す直接のエンジンになる。

<a id="lem-26-1"></a>
> **補題 26.1（剰余環の整域性・体性と素イデアル・極大イデアルの同値性、および素体$\mathbb{F}_p$）**
> 可換環$R$とそのイデアル$I \subseteq R$について、次が成り立つ。
>
> 1. **整域性と素イデアル**
>    剰余環$R/I$が整域であるための必要十分条件は、$I$が$R$の素イデアルであることである。
> 2. **体性と極大イデアル**
>    剰余環$R/I$が体であるための必要十分条件は、$I$が$R$の極大イデアルであることである。とくに$R$のすべての極大イデアルは素イデアルである。
> 3. **整数剰余環と素体$\mathbb{F}_p$**
>    $2$以上の整数$n \ge 2$に対して、次の$3$つの条件は同値である：
>    (a) $\mathbb{Z}/n\mathbb{Z}$は体である。
>    (b) $\mathbb{Z}/n\mathbb{Z}$は整域である。
>    (c) $n$は素数である。
>    各素数$p \in \mathcal{P}$に対して体$\mathbb{Z}/p\mathbb{Z}$を$\mathbb{F}_p$と記し、位数$p$の**素体**（prime field）という。

**証明.** すでに確認した通り、$R/I$の乗法単位元$1_R + I$と零元$0_R + I = I$が等しくないこと（$1_R + I \ne 0_R + I$）は$1_R \notin I$すなわち$I \ne R$と厳密に同値である。

**(1)** 「$R/I$が整域である」とは、$1_R + I \ne 0_R + I$（すなわち$I \ne R$）かつ「任意の$a, b \in R$に対して$(a + I)(b + I) = 0_R + I \implies a + I = 0_R + I \text{ または } b + I = 0_R + I$」が成り立つことである。ここで$(a + I)(b + I) = ab + I = I \iff ab \in I$であり、$a + I = I \iff a \in I$であるから、後者の条件はまさに「$ab \in I \implies a \in I \text{ または } b \in I$」――すなわち$I$が素イデアルであることにほかならない。

**(2) [$\Rightarrow$（$R/I$が体 $\implies$ $I$が極大イデアル）]**
$R/I$が体であると仮定する。まず$1_R + I \ne 0_R + I$ゆえ$I \ne R$である。次に$I \subsetneq J \subseteq R$を満たす$R$のイデアル$J$を任意にとる。$I \subsetneq J$より$a \in J \setminus I$となる元$a$が存在する。$a \notin I$ゆえ$a + I \ne 0_R + I$であるから、$R/I$が体であることにより$a + I$の乗法逆元$b + I \in R/I$が存在して$(a + I)(b + I) = 1_R + I$、すなわち$1_R - ab \in I$が成り立つ。ここで$I \subseteq J$より$1_R - ab \in J$であり、また$a \in J$とイデアル$J$の吸収律より$ab \in J$である。よって和

$$
1_R = (1_R - ab) + ab \in J
$$

を得る。$1_R \in J$であるから任意の$r \in R$に対して$r = r\cdot 1_R \in J$となり、$J = R$が確定する。したがって$I$は$R$の極大イデアルである。

**[$\Leftarrow$（$I$が極大イデアル $\implies$ $R/I$が体）]**
$I$が$R$の極大イデアルであると仮定する。定義より$I \ne R$であるから$1_R + I \ne 0_R + I$である。$R/I$の任意の非零元$a + I \ne 0_R + I$（すなわち$a \in R \setminus I$）をとる。このとき集合

$$
J := I + aR = \{x + ra : x \in I,\ r \in R\}
$$

を考えると、定義 26.2より$J$は$R$のイデアルであり、$x \in I$に対して$x = x + 0_R\cdot a \in J$かつ$a = 0_R + 1_R\cdot a \in J$である。$a \notin I$ゆえ$I \subsetneq J \subseteq R$が成り立つから、$I$の極大性によって$J = R$でなければならない。したがって$1_R \in J = I + aR$であり、ある$x \in I$と$b \in R$が存在して$1_R = x + ba$と書ける。すると$1_R - ab = x \in I$であるから、$R/I$において

$$
(a + I)(b + I) = ab + I = 1_R + I
$$

が成り立つ。よってすべての非零元$a + I$が乗法逆元$b + I$を持ち、$R/I$は体である。最後に、体は常に整域であるから、(1)と(2)を合わせればすべての極大イデアルは素イデアルである<!--mn:mn-26-5-->。

::: margin mn-26-5 | 逆は一般には偽 | すべての極大イデアルは素イデアルである
整域$\mathbb{Z}$の零イデアル$(0) = \{0\}$は$\mathbb{Z}/(0) \cong \mathbb{Z}$が整域なので素イデアルですが、$\mathbb{Z}$が体ではない（$(0) \subsetneq (2) \subsetneq \mathbb{Z}$がある）ので極大イデアルではありません。また$2$変数多項式環$\mathbb{Q}[X, Y]$では$(X)$は素イデアルですが$(X) \subsetneq X\mathbb{Q}[X, Y] + Y\mathbb{Q}[X, Y] \subsetneq \mathbb{Q}[X, Y]$ゆえ極大ではありません。しかし後の<!--ref:finite-fields#sec-26-4|§{n}.4-->[§26.4](#sec-26-4)<!--/ref-->で見る$\mathbb{F}[T]$では非零素イデアルがすべて極大イデアルになります。
:::

**(3)** $n \ge 2$とする。**(a) $\implies$ (b)**は「すべての体は整域である」ことから直ちに成り立つ。**(b) $\implies$ (c)**：$\mathbb{Z}/n\mathbb{Z}$が整域であるとき、もし$n$が合成数で$n = ab$（$2 \le a, b < n$）と分解されたなら、$\overline{a} \ne \overline{0}$かつ$\overline{b} \ne \overline{0}$であるにもかかわらず$\overline{a}\cdot\overline{b} = \overline{n} = \overline{0}$となり整域性に反する。$n \ge 2$ゆえ$n$は素数でなければならない。**(c) $\implies$ (a)**：$n = p \in \mathcal{P}$を素数とする。$\mathbb{Z}/p\mathbb{Z} = \mathbb{Z}/(p)$は$1 < p$ゆえ零環でなく（$\overline{1} \ne \overline{0}$）、任意の非零元$\overline{a} \ne \overline{0}$（すなわち$p \nmid a$）に対して$\gcd(a, p) = 1$が成り立つ。よって<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref--> (1)のベズーの等式より$ax + py = 1$を満たす整数$x, y \in \mathbb{Z}$が存在し、$\mathbb{Z}/p\mathbb{Z}$において$\overline{a}\cdot\overline{x} = \overline{ax} = \overline{1 - py} = \overline{1}$となる。したがって$\mathbb{Z}/p\mathbb{Z}$は体である（なお素数$p$に対し$(p)$が極大イデアルであることを(2)で直接確かめてもよい）。$\blacksquare$

補題 26.1 (3)により、素数$p$ごとの有限体$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}$が手に入った。しかし$\mathbb{Z}/n\mathbb{Z}$の世界で作れる有限体は素数位数の$\mathbb{F}_p$に限られる（たとえば$n = 4$や$n = 6$の$\mathbb{Z}/n\mathbb{Z}$は零因子を持つ環になり体ではない）。では、位数$4 = 2^2$や$8 = 2^3$や$9 = 3^2$といった**素数の冪の位数を持つ有限体**はどこにあるのか。それを生み出す舞台こそが、次節から築く**多項式環$\mathbb{F}[T]$**である。

---

<a id="sec-26-3"></a>
## §26.3 多項式の割り算・根と互除法

::: prereq
### ユークリッドの補題と算術の基本定理 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-1|定理 {n}.1-->[定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
整数環$\mathbb{Z}$における除法の原理・ベズーの等式・素因数分解の一意性。本節から次節にかけて、これと並行な理論を体上の多項式環$\mathbb{F}[T]$へ築く。

### 可換環・分数体・極大イデアルと剰余環 | <!--ref:finite-fields#def-26-1|§{n}.1 定義 {n}.1-->[§26.1 定義 26.1](#def-26-1)<!--/ref-->・<!--ref:finite-fields#prop-26-1|§{n}.2 命題 {n}.1-->[§26.2 命題 26.1](#prop-26-1)<!--/ref-->・<!--ref:finite-fields#lem-26-1|補題 {n}.1-->[補題 26.1](#lem-26-1)<!--/ref-->
可換環・イデアル・整域と分数体$\operatorname{Frac}(R)$、および「$R/I$が体 $\iff I$が$R$の極大イデアル」という特徴づけ。
:::

整数$\mathbb{Z}$の世界に「$1$と自分自身以外に割れない素数$p$」があり、$\mathbb{Z}/p\mathbb{Z} = \mathbb{F}_p$が体になったように、多項式の世界$\mathbb{F}[T]$にも「それ以上分解できない既約多項式$P(T)$」があり、その商環$\mathbb{F}[T]/(P(T))$をとることで新しい体――たとえば$\mathbb{F}_4$――が生まれる。この美しい並行性を厳密な定理として確立するため、まずは多項式環そのものを「関数の式」ではなく「係数列の形式的代数」として曖昧さなく定義しよう。

<a id="def-26-3"></a>
> **定義 26.3（多項式環$\mathbb{F}[T]$・次数・モニック多項式・既約多項式・素元）**
> 任意の体$\mathbb{F}$を固定する。$0$以上の整数$k \in \mathbb{Z}_{\ge 0}$で添字づけられた係数の列$(a_0, a_1, a_2, \dots)$であって、有限個の$k$を除き$a_k = 0_{\mathbb{F}}$となるもの全体の集合を、不定元$T$を用いた**$1$変数多項式環**（polynomial ring）と呼び$\mathbb{F}[T]$と記す。元$f(T) = \sum_{k=0}^\infty a_k T^k$（有限個の非零項の和として$f(T) = a_0 + a_1 T + \cdots + a_n T^n$と書く）と$g(T) = \sum_{k=0}^\infty b_k T^k$に対して、相等・加法・乗法を次のように定める：
>
> 1. **形式的相等**
>    $f(T) = g(T) \iff \text{すべての } k \in \mathbb{Z}_{\ge 0} \text{ について } a_k = b_k$。
> 2. **加法と乗法**
>    $$
>    \begin{aligned}
>    f(T) + g(T) &:= \sum_{k=0}^\infty (a_k + b_k)T^k, \\
>    f(T) g(T) &:= \sum_{k=0}^\infty \left(\sum_{i + j = k} a_i b_j\right)T^k.
>    \end{aligned}
>    $$
>
> これにより$\mathbb{F}[T]$は零元$0 = 0_{\mathbb{F}}$・単位元$1 = 1_{\mathbb{F}}$を持つ可換環となり、定数多項式$c \mapsto c T^0$によって$\mathbb{F}$を部分環として含む。さらに$\mathbb{F}[T]$の元に対して次の概念を定める。
>
> - **次数・最高次係数・モニック多項式**
>   $f(T) \ne 0$のとき、$a_n \ne 0_{\mathbb{F}}$となる最大の添字$n \in \mathbb{Z}_{\ge 0}$を$f$の**次数**（degree）といい$\deg f := n$と書く。また$a_n$を**最高次係数**（leading coefficient）という。零多項式$0$に対しては慣例により$\deg 0 := -\infty$と定める<!--mn:mn-26-6-->。とくに最高次係数が$1_{\mathbb{F}}$である非零多項式を**モニック多項式**（monic polynomial）という。
>
>   ::: margin mn-26-6 | 記号の規約 | 零多項式$0$に対しては慣例により$\deg 0 := -\infty$と定める
>   $-\infty$に対しては、任意の$n \in \mathbb{Z}_{\ge 0}$で$-\infty < n$、$(-\infty) + n = -\infty$、$(-\infty) + (-\infty) = -\infty$と約束します。すると補題 26.2 (1)の次数公式$\deg(fg) = \deg f + \deg g$や$\deg(f + g) \le \max(\deg f, \deg g)$が、$f = 0$や$g = 0$の場合も含めて例外なく統一的に成立します。なお本章では素数を常に$p$で表す規約を守るため、一般の多項式に小文字$p(T)$は使わず、既約多項式には大文字$P(T)$を用います。
>   :::
>
> - **整除・既約多項式・素元**
>   $f, g \in \mathbb{F}[T]$に対し$f = gh$となる$h \in \mathbb{F}[T]$が存在するとき「$g$は$f$を割り切る」といい$g \mid f$と書く（割り切らないときは$g \nmid f$）。
>   次数$\deg P \ge 1$の多項式$P \in \mathbb{F}[T]$について：
>   - $P = fg$（$f, g \in \mathbb{F}[T]$）と分解されるならば必ず$\deg f = 0$または$\deg g = 0$が成り立つとき、$P$を$\mathbb{F}$上の**既約多項式**（irreducible polynomial）という。$\deg P \ge 1$で既約でない多項式（すなわち$\deg f \ge 1$かつ$\deg g \ge 1$となる$P = fg$が存在するもの）を**可約多項式**（reducible polynomial）という。
>   - 任意の$f, g \in \mathbb{F}[T]$に対して$P \mid fg \implies P \mid f \text{ または } P \mid g$が成り立つとき、$P$を$\mathbb{F}[T]$の**素元**（prime element）という。

多項式環を扱う際に、初学者が最初に踏む重要な落とし穴が$1$つある。それは**「形式的多項式としての等しさ」と「値を代入して得られる関数としての等しさ」の違い**である<!--mn:mn-26-7-->。実数$\mathbb{R}$や有理数$\mathbb{Q}$などの一般の無限体$\mathbb{F}$の上では、すべての$x \in \mathbb{F}$で$f(x) = g(x)$ならば係数もすべて一致する（直後に証明する<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (2)の通り、非零多項式は有限個しか根を持たないためである）。ところが**有限体$\mathbb{F}_q$の上ではそうではない**。たとえば$\mathbb{F}_2 = \{\overline{0}, \overline{1}\}$上の多項式$f(T) = T^2 + T \in \mathbb{F}_2[T]$は$T^2$の係数が$\overline{1} \ne \overline{0}$なので多項式としては$0$ではない（$\deg f = 2$）。しかし$T = \overline{0}$を代入すると$\overline{0}^2 + \overline{0} = \overline{0}$、$T = \overline{1}$を代入しても$\overline{1}^2 + \overline{1} = \overline{2} = \overline{0}$となり、関数としては恒等的に$0$になる。だからこそ定義 26.3 では「関数」ではなく「係数列の形式和」として$\mathbb{F}[T]$を定義したのである。

::: margin mn-26-7 | 初学者の落とし穴 | 形式的多項式としての等しさ
多項式$f(T) = \sum_{k=0}^n a_k T^k \in R[T]$と、その係数環または拡大環$S \supseteq R$の元$x \in S$に対し、代入値$f(x) := \sum_{k=0}^n a_k x^k \in S$を対応させる写像$\mathrm{ev}_x\colon R[T] \to S$は常に環準同型（**代入準同型**）になります。$\mathbb{F}_2[T]$の$T^2 + T$は$\mathbb{F}_2$上では全点で$0$になりますが、後の$\mathbb{F}_4 := \mathbb{F}_2[T]/(T^2 + T + 1)$で$T^2 + T + 1$の根となる元$\alpha$を代入すると、$\alpha^2 + \alpha = \overline{1} \ne \overline{0}$と非零の値をとります。
:::

なお、任意の多項式$f(T) = \sum_{k=0}^n a_k T^k \in \mathbb{F}[T]$と体拡大$L \supseteq \mathbb{F}$の元$x \in L$に対して、代入写像

$$
\begin{aligned}
\mathrm{ev}_x\colon \mathbb{F}[T] &\to L, \\
\mathrm{ev}_x\bigl(f(T)\bigr) &:= f(x) = \sum_{k=0}^n a_k x^k
\end{aligned}
$$

が環準同型（すなわち$(f + g)(x) = f(x) + g(x)$、$(fg)(x) = f(x)g(x)$、$\mathrm{ev}_x(1) = 1_L$）になることを念のため確かめておこう。実際、$f(T) = \sum_{i=0}^n a_i T^i$と$g(T) = \sum_{j=0}^m b_j T^j$の積$(fg)(T) = \sum_{k=0}^{n+m}\bigl(\sum_{i+j=k} a_i b_j\bigr)T^k$へ$T = x$を代入すると、$L$における分配律・結合律・交換律および指数法則$x^k = x^i x^j$（$i + j = k$）によって

$$
\begin{aligned}
(fg)(x)
&= \sum_{k=0}^{n+m} \left(\sum_{i+j=k} a_i b_j\right) x^k \\
&= \sum_{k=0}^{n+m} \sum_{i+j=k} (a_i x^i)(b_j x^j) \\
&= \sum_{i=0}^n \sum_{j=0}^m (a_i x^i)(b_j x^j) = f(x)g(x)
\end{aligned}
$$

が成立する（$0^0 := 1_L$と規約する）。この単純な性質が、この先「既約多項式の根を付け足して拡大体を作る」際の要となる。

それでは整数環$\mathbb{Z}$の除法の原理・互除法・単項イデアル性を、そのまま$\mathbb{F}[T]$に移植しよう。次の補題 26.2 のすべての主張において、係数全体$\mathbb{F}$が**体であること（とくに$0$以外の元で必ず割れること）**がどこで決定的役割を果たしているかに注目しながら読んでほしい。

<a id="lem-26-2"></a>
> **補題 26.2（$\mathbb{F}[T]$の次数公式・割り算の原理・根の個数上界・ユークリッドの互除法）**
> 体$\mathbb{F}$上の多項式環$\mathbb{F}[T]$について、次が成り立つ。
>
> 1. **次数公式・整域性・有理関数体**
>    任意の$f, g \in \mathbb{F}[T]$に対して
>
>    $$
>    \begin{aligned}
>    \deg(fg) &= \deg f + \deg g, \\
>    \deg(f + g) &\le \max(\deg f, \deg g)
>    \end{aligned}
>    $$
>
>    が成り立つ。したがって$\mathbb{F}[T]$は整域であり（ゆえに分数の体$\mathbb{F}(T) := \operatorname{Frac}(\mathbb{F}[T])$が定義でき、これを**$1$変数有理関数体** rational function field という）、その単元群は非零定数全体に一致する：$(\mathbb{F}[T])^\times = \mathbb{F}^\times$。
> 2. **多項式の割り算の原理と根の個数上界**
>    任意の$f, g \in \mathbb{F}[T]$（$g \ne 0$）に対して、
>
>    $$
>    f(T) = Q(T)g(T) + R(T) \quad (\deg R < \deg g)
>    $$
>
>    を満たす商$Q \in \mathbb{F}[T]$と余り$R \in \mathbb{F}[T]$が**ただ$1$通り**存在する。この結果から次が従う：
>    - **因数定理**
>      $a \in \mathbb{F}$が$f(a) = 0_{\mathbb{F}}$を満たすことと$(T - a) \mid f(T)$は同値である。
>    - **根の個数上界**
>      次数$d = \deg f \ge 0$の非零多項式$f \in \mathbb{F}[T]$は、$\mathbb{F}$内に（重複度を込めて）高々$d$個の根しか持たない。
>    - **$2$次・$3$次多項式の既約判定法**
>      $\deg f \in \{2, 3\}$のとき、$f$が$\mathbb{F}$上で既約であることと「すべての$a \in \mathbb{F}$に対して$f(a) \ne 0_{\mathbb{F}}$」は同値である。
> 3. **単項イデアル性とユークリッドの互除法**
>    $\mathbb{F}[T]$の任意のイデアル$I \subseteq \mathbb{F}[T]$は単項イデアルである。すなわち$I = (0)$であるか、さもなければ$I$に属する最小次数の**ただ$1$つのモニック多項式**$d \in I$によって$I = (d) = d\mathbb{F}[T]$と表される。
>    とくに$(f, g) \ne (0, 0)$なる$f, g \in \mathbb{F}[T]$に対し、イデアル$f\mathbb{F}[T] + g\mathbb{F}[T]$のただ$1$つのモニック生成元を$f$と$g$の**最大公約多項式**（greatest common divisor）と呼んで$\gcd(f, g)$と書く（$\gcd(f, g) = 1$のとき$f$と$g$は互いに素であるという）。$g \ne 0$のとき、割り算を反復する**ユークリッドの互除法**は高々$\deg g + 1$回の除算で余り$0$に達して停止し、最後の非零余りをその最高次係数で割ってモニック化した多項式は$\gcd(f, g)$に一致する。さらに逆算により
>
>    $$
>    A(T)f(T) + B(T)g(T) = \gcd(f, g)
>    $$
>
>    を満たす$A, B \in \mathbb{F}[T]$が存在する（多項式環版の**ベズーの等式**）。

**証明.** **(1)** $f = 0$または$g = 0$なら$fg = 0$ゆえ左辺も右辺も$-\infty$で一致する。$f \ne 0$かつ$g \ne 0$とし、$\deg f = n,\ \deg g = m$とおいて$f(T) = \sum_{i=0}^n a_i T^i$（$a_n \ne 0$）、$g(T) = \sum_{j=0}^m b_j T^j$（$b_m \ne 0$）と書く。$i + j > n + m$では$a_i b_j = 0$であり、$T^{n+m}$の係数は$a_n b_m$である。$\mathbb{F}$が体（とくに整域）ゆえ$a_n \ne 0$かつ$b_m \ne 0$から$a_n b_m \ne 0$となり、$\deg(fg) = n + m = \deg f + \deg g$が確定する。よって$f \ne 0$かつ$g \ne 0 \implies \deg(fg) \ge 0 \implies fg \ne 0$であり、$1_{\mathbb{F}} \ne 0_{\mathbb{F}}$と合わせて$\mathbb{F}[T]$は整域である（したがって<!--ref:finite-fields#prop-26-1|命題 {n}.1-->[命題 26.1](#prop-26-1)<!--/ref--> (2)より分数体$\mathbb{F}(T) := \operatorname{Frac}(\mathbb{F}[T])$が存在する）。和の次数不等式$\deg(f + g) \le \max(\deg f, \deg g)$も係数定義から明らかである。さらに$fg = 1$ならば$\deg f + \deg g = \deg 1 = 0$かつ$\deg f, \deg g \ge 0$より$\deg f = \deg g = 0$、すなわち$f, g \in \mathbb{F} \setminus \{0\}$となり、逆に任意の$c \in \mathbb{F}^\times$は逆元$c^{-1} \in \mathbb{F}[T]$を持つため$(\mathbb{F}[T])^\times = \mathbb{F}^\times$である。

**(2) [割り算の原理の存在]**
$g \ne 0$（$m := \deg g \ge 0$、最高次係数$b_m \ne 0_{\mathbb{F}}$）を固定し、$\deg f$に関する強い帰納法で示す。もし$\deg f < m$（$f = 0$の場合を含む）ならば$Q := 0,\ R := f$とおけば$f = 0\cdot g + f$かつ$\deg R < \deg g$が成り立つ。そこで$n := \deg f \ge m$とし、次数が$n$より真に小さいすべての多項式に対して主張が成り立つと仮定する。$f$の最高次係数を$a_n \ne 0_{\mathbb{F}}$とするとき、**$\mathbb{F}$が体であることから$b_m^{-1} \in \mathbb{F}$が存在する**<!--mn:mn-26-8-->。

::: margin mn-26-8 | 仮定の役割 | $\mathbb{F}$が体であることから$b_m^{-1} \in \mathbb{F}$が存在する
多項式の筆算の最初の一歩「最高次係数同士を割り算する」段階で、割る側の最高次係数$b_m$の逆元$b_m^{-1}$が必ず係数環の中に存在することを決定的に使っています。もし係数環が体でない整域（たとえば$\mathbb{Z}$）だと、$\mathbb{Z}[T]$の中で$T$を$2T + 1$で割ることはできません（商の係数に$\frac{1}{2} \notin \mathbb{Z}$が必要になるため）。なお$\mathbb{Z}[T]$のイデアル$I = 2\mathbb{Z}[T] + T\mathbb{Z}[T]$は単項イデアルになりません：もし$I = (d(T))$なら$d \mid 2$より$d$は定数、さらに$d \mid T$より$d = \pm 1$となって$I = \mathbb{Z}[T]$のはずですが、$I$の元の定数項はすべて偶数なので$1 \notin I$となり矛盾します。$\mathbb{F}$が体であるからこそ$\mathbb{F}[T]$に割り算の原理と単項イデアル性が成立するのです。
:::

そこで多項式

$$
f_1(T) := f(T) - a_n b_m^{-1} T^{n - m} g(T)
$$

を作ると、$a_n b_m^{-1} T^{n - m} g(T)$の最高次の項は$(a_n b_m^{-1})b_m T^n = a_n T^n$であるから、$f_1(T)$では$T^n$の項が相殺して$\deg f_1 < n$となる。帰納法の仮定より$f_1 = Q_1 g + R$（$\deg R < m$）となる$Q_1, R \in \mathbb{F}[T]$が存在するから、$Q(T) := a_n b_m^{-1} T^{n - m} + Q_1(T)$とおけば$f = Qg + R$かつ$\deg R < \deg g$を得る。

**[一意性]**
$f = Q_1 g + R_1 = Q_2 g + R_2$（$\deg R_1 < \deg g,\ \deg R_2 < \deg g$）と$2$通りに書けたとする。すると$(Q_1 - Q_2)g = R_2 - R_1$となる。もし$Q_1 \ne Q_2$ならば$\deg(Q_1 - Q_2) \ge 0$ゆえ(1)より左辺の次数は$\deg(Q_1 - Q_2) + \deg g \ge \deg g$である一方、右辺の次数は先頭項が相殺し得ることも含めて$\deg(R_2 - R_1) \le \max(\deg R_2, \deg R_1) < \deg g$であり矛盾する。よって$Q_1 = Q_2$であり、従って$R_1 = R_2$も確定する。

**[因数定理・根の個数・低次既約判定]**
$g(T) = T - a$（$\deg g = 1$）に対して割り算の原理を適用すると$f(T) = Q(T)(T - a) + r$（$\deg r < 1$、すなわち$r \in \mathbb{F}$は定数）と書ける。$T = a$を代入すれば$f(a) = Q(a)(a - a) + r = r$ゆえ、$f(a) = 0_{\mathbb{F}} \iff r = 0_{\mathbb{F}} \iff (T - a) \mid f(T)$である（因数定理）。

これを用いて「$\deg f = d \ge 0$の非零多項式$f \in \mathbb{F}[T]$が$\mathbb{F}$内に重複度を込めて高々$d$個の根を持つ」ことを$d$に関する帰納法で示す（ここで元$a \in \mathbb{F}$が$f$の重複度$m \ge 1$の根であるとは、$(T - a)^m \mid f(T)$かつ$(T - a)^{m+1} \nmid f(T)$が成り立つことをいう）。$d = 0$のとき$f$は非零定数ゆえ根を持たず（$0 \le 0$）成立する。$d \ge 1$とし、次数$d - 1$以下で成立すると仮定する。もし$f$が$\mathbb{F}$内に根を持たなければ重複度込みの根の個数は$0 \le d$である。根$a \in \mathbb{F}$を少なくとも$1$つ持つならば、因数定理により$f(T) = (T - a)h(T)$（$\deg h = d - 1$）と書ける。任意の$b \in \mathbb{F}$について$h(T) = (T - b)^r u(T)$（$r \ge 0,\ u \in \mathbb{F}[T],\ u(b) \ne 0_{\mathbb{F}}$、すなわち$b$の$h$における重複度を$r$とする。$r = 0$なら$u = h$）とおくと、$f(T) = (T - a)(T - b)^r u(T)$となる。$b = a$のとき$f(T) = (T - a)^{r+1} u(T)$かつ$u(a) \ne 0_{\mathbb{F}}$ゆえ$a$の$f$における重複度は$r + 1$である。一方$b \ne a$のときは、$\widetilde{u}(T) := (T - a)u(T)$とおけば$\mathbb{F}$に零因子がないことから$\widetilde{u}(b) = (b - a)u(b) \ne 0_{\mathbb{F}}$となり、$f(T) = (T - b)^r \widetilde{u}(T)$かつ$(T - b) \nmid \widetilde{u}(T)$より$b$の$f$における重複度は$r$のまま不変である。したがって$f$の$\mathbb{F}$内の根の重複度込みの合計個数は、$1$に$h$の根の重複度込みの合計個数を足したものに等しく、帰納法の仮定より重複度込みの根の総数も高々$d$個に限られる<!--mn:mn-26-9-->。

::: margin mn-26-9 | 仮定を外した反例 | 重複度込みの根の総数も高々$d$個に限られる
根が高々$d$個に限られる根拠は、係数環が整域（零因子がないこと）である点にあります。もし零因子を持つ環$(\mathbb{Z}/8\mathbb{Z})[T]$で$2$次多項式$T^2 - \overline{1}$を考えると、$\overline{1}^2 = \overline{1},\ \overline{3}^2 = \overline{9} = \overline{1},\ \overline{5}^2 = \overline{25} = \overline{1},\ \overline{7}^2 = \overline{49} = \overline{1}$と、$2$次式なのに$4$個もの根を持ってしまいます。後の<!--ref:finite-fields#lem-26-4|§{n}.6 補題 {n}.4-->[§26.6 補題 26.4](#lem-26-4)<!--/ref-->で有限体の乗法群が巡回群になることを証明する際、まさにこの「体の上では$X^d - 1$の根が高々$d$個しかない」という事実が切り札になります。
:::

最後に$\deg f \in \{2, 3\}$のとき、もし$f$が可約で$f = gh$（$\deg g \ge 1,\ \deg h \ge 1$）と分解すれば、$\deg g + \deg h = \deg f \in \{2, 3\}$より$\deg g$と$\deg h$の少なくとも一方は$1$でなければならない。次数$1$の因子$cT + d$（$c \ne 0$）は根$-dc^{-1} \in \mathbb{F}$を持つから、$f$も$\mathbb{F}$内に根を持つ。対偶をとれば、$f$が$\mathbb{F}$内に根を持たなければ$f$は既約であり、逆にもし根$a \in \mathbb{F}$を持てば$(T - a) \mid f$（$\deg(f/(T - a)) = \deg f - 1 \ge 1$）ゆえ可約である。なお$4$次以上ではこの判定法は使えない（たとえば$\mathbb{F}_2[T]$の$4$次多項式$(T^2 + T + 1)^2 = T^4 + T^2 + 1$は$\mathbb{F}_2$に根を持たないが可約である）。

**(3) [単項イデアル性]**
$I \subseteq \mathbb{F}[T]$をイデアルとする。$I = \{0\}$なら$I = (0)$である。$I \ne \{0\}$のとき、集合$D := \{\deg h : h \in I \setminus \{0\}\} \subseteq \mathbb{Z}_{\ge 0}$は空でないため、自然数（$0$を含む）の整列性より最小値$d_0 = \min D$を持つ。$\deg h_0 = d_0$なる$h_0 \in I \setminus \{0\}$をとり、その最高次係数$c \in \mathbb{F}^\times$の逆元を掛けて$d(T) := c^{-1} h_0(T)$とおけば、$d \in I$は次数$d_0$のモニック多項式である。イデアルの吸収律より$(d) \subseteq I$は明らかである。逆に任意の$f \in I$をとって(2)の割り算により$f = Qd + R$（$\deg R < d_0$）と書くと、$R = f - Qd \in I$となる。もし$R \ne 0$なら$\deg R \in D$かつ$\deg R < d_0$となって$d_0$の最小性に反するから$R = 0$、すなわち$f = Qd \in (d)$を得る。よって$I = (d)$である。さらに別のモニック多項式$d'$でも$I = (d')$となったとすると、$d' \in (d)$かつ$d \in (d')$より$d' = ud,\ d = vd'$となり、次数公式から$\deg u = \deg v = 0$（非零定数）であって、両者とも最高次係数$1_{\mathbb{F}}$ゆえ$u = 1_{\mathbb{F}}$、すなわち$d' = d$とただ$1$通りに定まる。

**[ユークリッドの互除法とベズーの等式]**
$(f, g) \ne (0, 0)$のとき、和イデアル$I := f\mathbb{F}[T] + g\mathbb{F}[T]$は$0$でない元を含むため、いま証明した単項イデアル性により一意なモニック多項式$D_0 \in I$が存在して$f\mathbb{F}[T] + g\mathbb{F}[T] = (D_0)$となる。この$D_0 = \gcd(f, g)$は$f, g \in (D_0)$ゆえ$D_0 \mid f$かつ$D_0 \mid g$（公約多項式）であり、同時に$D_0 \in f\mathbb{F}[T] + g\mathbb{F}[T]$ゆえある$A, B \in \mathbb{F}[T]$で$A f + B g = D_0$と書ける。したがって$f$と$g$の任意の公約多項式$h$（$h \mid f$かつ$h \mid g$）は右辺$Af + Bg = D_0$を割り切り、とくに$\deg h \le \deg D_0$を満たす。

実際の手順としての**ユークリッドの互除法**（Euclidean algorithm）を確かめよう。$g = 0$なら$f$のモニック化が$\gcd(f, 0)$であり自明ゆえ$g \ne 0$とする。$r_0 := f,\ r_1 := g$とおき、$r_k \ne 0$である限り(2)の割り算を繰り返して

$$
r_{k - 1}(T) = Q_k(T) r_k(T) + r_{k + 1}(T) \quad (\deg r_{k + 1} < \deg r_k)
$$

を定める。非負整数の狭義減少列$\deg r_1 > \deg r_2 > \deg r_3 > \cdots \ge 0$の長さは高々$\deg r_1 + 1 = \deg g + 1$であるから、必ずある番号$m \ge 1$で初めて$r_{m + 1} = 0$となって停止する（このとき$r_m \ne 0$が最後の非零余りである）。各段階$r_{k - 1} = Q_k r_k + r_{k + 1}$からイデアル$r_{k - 1}\mathbb{F}[T] + r_k\mathbb{F}[T]$は$r_k\mathbb{F}[T] + r_{k + 1}\mathbb{F}[T]$と集合として完全に一致するため、

$$
\begin{aligned}
f\mathbb{F}[T] + g\mathbb{F}[T]
&= r_0\mathbb{F}[T] + r_1\mathbb{F}[T] = \cdots \\
&= r_m\mathbb{F}[T] + 0\cdot\mathbb{F}[T] = (r_m)
\end{aligned}
$$

が成り立つ。ゆえに$r_m$を最高次係数で割ってモニック化した多項式こそが一意なモニック生成元$\gcd(f, g)$であり、各段階の余り表示$r_{k + 1} = r_{k - 1} - Q_k r_k$を$k = m - 1$から$k = 1$へ逆向きに代入し最後に$r_m$の最高次係数の逆数を掛けることで、$Af + Bg = \gcd(f, g)$を満たす$A, B \in \mathbb{F}[T]$が具体的に計算できる。$\blacksquare$

これによって$\mathbb{F}[T]$での割り算の原理とベズーの等式が整った。次節ではこの道具を使って、既約性と素元性・極大イデアルの一致、一意分解定理、そして具体的な$4$元体$\mathbb{F}_4$の構成へと進む。

---

<a id="sec-26-4"></a>
## §26.4 既約性と一意分解・$4$元体

::: prereq
### ユークリッドの補題と算術の基本定理 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-1-1|定理 {n}.1-->[定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
整数環$\mathbb{Z}$におけるユークリッドの補題と素因数分解の一意性。本節ではその多項式環版を確立する。

### 極大イデアルの体性・割り算の原理とベズーの等式 | <!--ref:finite-fields#lem-26-1|§{n}.2 補題 {n}.1-->[§26.2 補題 26.1](#lem-26-1)<!--/ref-->・<!--ref:finite-fields#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](#lem-26-2)<!--/ref-->
「$R/I$が体 $\iff I$が極大イデアル」という特徴づけ、および$\mathbb{F}[T]$の単項イデアル性とベズーの等式。
:::

いま証明した多項式版のベズーの等式を用いることで、$\mathbb{Z}$における<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->（ユークリッドの補題）および<!--ref:arithmetic-abel#thm-1-1|第{n}章 定理 {n}.1-->[第1章 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->（算術の基本定理）が、驚くほどそっくりな形で$\mathbb{F}[T]$に再現される。しかも同時に、「$P$が既約であること」と「商環$\mathbb{F}[T]/(P(T))$が体になること」が直結する。

<a id="thm-26-1"></a>
> **定理 26.1（互除法からの素元性・極大イデアル特徴づけと$\mathbb{F}[T]$の算術の基本定理）**
> 体$\mathbb{F}$上の多項式環$\mathbb{F}[T]$について、次が成り立つ。
>
> 1. **既約性・素元性・極大イデアル・剰余環の体性の同値**
>    $\deg P \ge 1$を満たす多項式$P(T) \in \mathbb{F}[T]$に対して、次の$4$つの条件は互いに同値である：
>    - (a) $P(T)$は$\mathbb{F}$上の既約多項式である。
>    - (b) $P(T)$は$\mathbb{F}[T]$の素元である（多項式版**ユークリッドの補題**：$P \mid fg \implies P \mid f \text{ または } P \mid g$）。
>    - (c) 単項イデアル$(P(T))$は$\mathbb{F}[T]$の極大イデアルである。
>    - (d) 剰余環$\mathbb{F}[T]/(P(T))$は体である。
>
>    さらに$d := \deg P \ge 1$のとき（既約・可約を問わず）、$\alpha := T + (P(T)) \in \mathbb{F}[T]/(P(T))$とおくと、剰余環$\mathbb{F}[T]/(P(T))$の任意の元は$\mathbb{F}$の元$c_0, c_1, \dots, c_{d - 1} \in \mathbb{F}$を用いて
>
>    $$
>    c_0 + c_1\alpha + \cdots + c_{d - 1}\alpha^{d - 1}
>    $$
>
>    の形で**ただ$1$通り**に表される（とくに$\#\mathbb{F} = q < \infty$のとき$\#\bigl(\mathbb{F}[T]/(P(T))\bigr) = q^d$である）。また$P$が既約であれば、$\mathbb{F}$は自然な単射$c \mapsto c + (P(T))$によって$\mathbb{F}[T]/(P(T))$の部分体となり、$\alpha$はその体の中で$P(\alpha) = 0$を満たす。
> 2. **$\mathbb{F}[T]$の算術の基本定理（既約多項式分解の一意性）**
>    任意の非零多項式$f(T) \in \mathbb{F}[T] \setminus \{0\}$は、最高次係数$c \in \mathbb{F}^\times$、相異なるモニック既約多項式$P_1(T), \dots, P_k(T)$（$k \in \mathbb{Z}_{\ge 0}$）、および指数$e_1, \dots, e_k \in \mathbb{N}$を用いて、因子の順序を除き**ただ$1$通り**に
>
>    $$
>    f(T) = c\,P_1(T)^{e_1} P_2(T)^{e_2} \cdots P_k(T)^{e_k}
>    $$
>
>    と表される（定数$f = c$のときは$k = 0$の空積とする）。
>    さらに各モニック既約多項式$P$に対し、$f$の分解における$P$の指数（現れないときは$0$）を$\nu_P(f) \in \mathbb{Z}_{\ge 0}$と記せば、すべての$f, g \in \mathbb{F}[T] \setminus \{0\}$に対して$\nu_P(fg) = \nu_P(f) + \nu_P(g)$が成り立つ。

**証明.** **(1)** $\deg P \ge 1$ゆえ$P \notin \mathbb{F}^\times$であり、よって$(P) \ne \mathbb{F}[T]$であることに注意する。$4$条件の同値を **(a) $\implies$ (b) $\implies$ (c) $\implies$ (d) $\implies$ (a)** の順に一周して証明する。

- **(a) $\implies$ (b)（互除法からの素元性）**
  $P$が既約であり、$P \mid fg$と仮定する。もし$P \mid f$なら結論が成り立つので、$P \nmid f$と仮定して$P \mid g$を示す。$D_0 := \gcd(P, f)$はモニックであり$D_0 \mid P$ゆえ$P = D_0 H$と書ける。$P$の既約性より$\deg D_0 = 0$または$\deg H = 0$である。もし$\deg H = 0$なら$H \in \mathbb{F}^\times$ゆえ$P \mid D_0$かつ$D_0 \mid f$から$P \mid f$となり仮定に反する。よって$\deg D_0 = 0$であり、$D_0$はモニックなので$\gcd(P, f) = D_0 = 1$である。すると<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (3)のベズーの等式より$A(T)f(T) + B(T)P(T) = 1$を満たす$A, B \in \mathbb{F}[T]$が存在する。両辺に$g(T)$を掛けると

  $$
  A(T)f(T)g(T) + B(T)P(T)g(T) = g(T)
  $$

  となる。仮定$P \mid fg$より左辺第$1$項は$P$で割り切れ、第$2$項も明らかに$P$で割り切れるため、$P \mid g$が従う。よって$P$は素元である<!--mn:mn-26-10-->。

  ::: margin mn-26-10 | 一般の環との違い | よって$P$は素元である
  一般の整域では「既約元（それ以上分解できない元）」と「素元（積を割れば因子の一方を割る元）」は必ずしも一致しません。たとえば後に<!--ch:number-fields-->[第35章](../outline.md#ch-number-fields)<!--/ch-->で出会う環$\mathbb{Z}[\sqrt{-5}]$では、ノルム$N(a + b\sqrt{-5}) = a^2 + 5b^2$に対して$a^2 + 5b^2 = 2$となる整数$a, b$が存在しないことから$2$は既約元です（単元はノルム$1$の$\pm 1$のみ）。ところが$2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5}) = 6$となり、$2$は$1 \pm \sqrt{-5}$のどちらも割らないため素元ではありません。$\mathbb{F}[T]$で既約元と素元が完全に一致するのは、割り算の原理とユークリッドの互除法がベズーの等式を保証してくれるからです。
  :::

- **(b) $\implies$ (c)**
  $P$が素元であると仮定する。$(P) \ne \mathbb{F}[T]$は確認済みである。$(P) \subseteq J \subseteq \mathbb{F}[T]$を満たすイデアル$J$をとると、<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (3)より$J = (Q)$となる$Q \in \mathbb{F}[T]$が存在する。$P \in (Q)$より$P = Q H$となる$H \in \mathbb{F}[T]$がとれる。とくに$QH = P \in (P)$すなわち$P \mid QH$であるから、$P$の素元性より$P \mid Q$または$P \mid H$が成り立つ。もし$P \mid Q$なら$Q \in (P)$より$J = (Q) = (P)$である。もし$P \mid H$なら$H = P K$と書いて$P = QPK$、$\mathbb{F}[T]$の整域性（$P \ne 0$の簡約律）より$QK = 1$、すなわち$Q \in (\mathbb{F}[T])^\times$となって$J = (Q) = \mathbb{F}[T]$となる。よって$(P)$は極大イデアルである。
- **(c) $\implies$ (d)**
  <!--ref:finite-fields#lem-26-1|補題 {n}.1-->[補題 26.1](#lem-26-1)<!--/ref--> (2)の$(\Leftarrow)$そのものにより、$\mathbb{F}[T]/(P(T))$は体である。
- **(d) $\implies$ (a)**
  $\mathbb{F}[T]/(P(T))$が体であるとする。もし$P$が可約で$P = fg$（$\deg f \ge 1,\ \deg g \ge 1$）と分解されたなら、$\deg f < \deg P$および$\deg g < \deg P$である。ところが次数$\deg P$未満の非零多項式$h$は$(P)$に属し得ない（$h = PK$かつ$K \ne 0 \implies \deg h \ge \deg P$となるため）から、$f + (P) \ne 0$かつ$g + (P) \ne 0$である。にもかかわらず$(f + (P))(g + (P)) = fg + (P) = P + (P) = 0 + (P)$となって零因子が現れ、体であることに反する。ゆえに$P$は既約多項式である。

次に$\deg P = d \ge 1$のとき、任意の剰余類$f(T) + (P(T))$をとる。<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (2)より$f(T) = Q(T)P(T) + R(T)$（$\deg R < d$）と書けるから、$R(T) = \sum_{j=0}^{d-1} c_j T^j$（$c_j \in \mathbb{F}$）とおけば、$\alpha = T + (P(T))$のべき乗を用いて

$$
f(T) + (P(T)) = R(T) + (P(T)) = \sum_{j=0}^{d-1} c_j \alpha^j
$$

と表せる。一意性については、もし$\sum_{j=0}^{d-1} c_j \alpha^j = \sum_{j=0}^{d-1} c_j' \alpha^j$と$2$通りに書けたとすると、多項式$R_0(T) := \sum_{j=0}^{d-1}(c_j - c_j')T^j$が$R_0 \in (P(T))$かつ$\deg R_0 < d = \deg P$を満たすことになる。前述の通り$(P(T))$の非零元はすべて次数$\deg P$以上であるから$R_0 = 0$でなければならず、すべての$0 \le j \le d - 1$で$c_j = c_j'$となる。とくに$\#\mathbb{F} = q < \infty$のとき、組$(c_0, \dots, c_{d-1}) \in \mathbb{F}^d$と$1$対$1$に対応するため$\#\bigl(\mathbb{F}[T]/(P(T))\bigr) = q^d$である。

さらに$P$が既約なら$\mathbb{F}[T]/(P(T))$は体であり、自然な写像$\psi\colon \mathbb{F} \to \mathbb{F}[T]/(P(T))$（$c \mapsto c + (P(T))$）は環準同型であって、体$\mathbb{F}$から非零環への環準同型ゆえ単射である（実際、定数$c \in \ker\psi$は$\deg c \le 0 < \deg P$かつ$c \in (P)$より$c = 0$）。そして$\mathbb{F}$の各係数を$\psi(c_k)$で読み替えれば、$P(\alpha) = P(T) + (P(T)) = 0 + (P(T))$が成り立つ。

**(2) [分解の存在]**
$f \in \mathbb{F}[T] \setminus \{0\}$に対し、$d := \deg f \in \mathbb{Z}_{\ge 0}$に関する強い帰納法で示す。$d = 0$のときは$f = c \in \mathbb{F}^\times$で空積表示が成り立つ。$d \ge 1$とし、次数$d - 1$以下のすべての非零多項式で主張が成り立つと仮定する。もし$f$が既約であれば、$f$の最高次係数$c \in \mathbb{F}^\times$で割ったモニック多項式$P_1 := c^{-1}f$も既約（$c^{-1}f = gh \iff f = (cg)h$より明らか）ゆえ$f = c P_1$と表せる。もし$f$が可約なら$f = gh$（$1 \le \deg g < d,\ 1 \le \deg h < d$）と分解し、$g, h$に帰納法の仮定を適用して掛け合わせ、同種のモニック既約多項式をべきにまとめれば存在が従う。

**[分解の一意性と付値の加法性]**
モニック既約多項式の積の個数に関する強い帰納法で一意性を示す。$f = c\,P_1 \cdots P_r = c'\,Q_1 \cdots Q_s$（$c, c' \in \mathbb{F}^\times$、$P_i, Q_j$はモニック既約多項式、必ずしも相異なるとは限らない）と$2$通りに表せたとする。両辺の最高次係数を比較すると、右辺・左辺ともモニック多項式の積はモニックであるため最高次係数は$c$と$c'$に等しく、よって$c = c'$である。そこで$c$で割って$P_1 \cdots P_r = Q_1 \cdots Q_s$とする。$r = 0$のときは左辺の次数が$0$、右辺の次数は$\sum_{j=1}^s \deg Q_j \ge s$ゆえ$s = 0$で一意に決まる。$r \ge 1$（したがって$s \ge 1$）のとき、$P_1 \mid Q_1 \cdots Q_s$である。既約多項式$P_1$は(1)により素元であるから、$s$に関する帰納法でユークリッドの補題を適用してある番号$j$に対し$P_1 \mid Q_j$となる。$Q_j = P_1 H$と書くとき、$Q_j$も既約で$\deg P_1 \ge 1$ゆえ$\deg H = 0$、しかも$P_1, Q_j$はともにモニックなので$H = 1$、すなわち$P_1 = Q_j$を得る。整域$\mathbb{F}[T]$の簡約律で両辺から$P_1 = Q_j$を約し、残る$r - 1$個の積に帰納法の仮定を適用すれば、$r = s$かつ因子の並べ替えを除いて$P_i$たちと$Q_j$たちが一致することがわかる。同じモニック既約因子をべきにまとめれば標準分解が一意に確定し、積$fg$の標準分解が$f$と$g$の分解の和指数で与えられることから$\nu_P(fg) = \nu_P(f) + \nu_P(g)$が従う。$\blacksquare$

ではいよいよ、冒頭に掲げた「$4$個の元からなる有限体$\mathbb{F}_4$を自分の手で作り上げる」という実験を、定理 26.1 の力で一気に実行してみよう！

素体$\mathbb{F}_2 = \{\overline{0}, \overline{1}\}$（以下、紛らわしくない限り$\overline{0}, \overline{1}$を単に$0, 1$と書き、$1 + 1 = 0$すなわち$-1 = 1$に注意する）上の$2$次モニック多項式をすべて列挙すると、定数項と$T$の係数がそれぞれ$0, 1$の$2$通りずつあるので、ちょうど$2^2 = 4$個存在する：

$$
\begin{aligned}
T^2 &= T \cdot T, \\
T^2 + T &= T(T + 1), \\
T^2 + 1 &= (T + 1)^2, \\
P(T) &:= T^2 + T + 1.
\end{aligned}
$$

初めの$3$つは$\mathbb{F}_2$の中に根を持つため可約である（$T^2$は$0$を、$T^2 + T$は$0, 1$を、$T^2 + 1$は$1$を根に持つ）。しかし最後の$P(T) = T^2 + T + 1$だけは、

$$
\begin{aligned}
P(0) &= 0 + 0 + 1 = 1 \ne 0, \\
P(1) &= 1 + 1 + 1 = 1 \ne 0
\end{aligned}
$$

と$\mathbb{F}_2$のどちらの元を代入しても$0$にならない！ 補題 26.2 (2)の$2$次多項式既約判定法により、$P(T) = T^2 + T + 1$は$\mathbb{F}_2$上の**唯一の$2$次モニック既約多項式**である。

したがって定理 26.1 (1)によって、剰余環

$$
\mathbb{F}_4 := \mathbb{F}_2[T]/(T^2 + T + 1)
$$

は要素数$2^2 = 4$の**体**になる！ 元$\alpha := T + (T^2 + T + 1)$とおくと、$\mathbb{F}_4$の$4$つの元は$0, 1, \alpha, \alpha + 1$とただ$1$通りに書け、$P(\alpha) = \alpha^2 + \alpha + 1 = 0$（標数$2$で$-1 = 1$ゆえ$\alpha^2 = \alpha + 1$）というたった$1$本の関係式から、すべての和と積が次のように手計算で完全に決まる（なお$\alpha(\alpha + 1) = \alpha^2 + \alpha = (\alpha + 1) + \alpha = 1$、$(\alpha + 1)^2 = \alpha^2 + 1 = (\alpha + 1) + 1 = \alpha$である）。

<a id="table-26-2"></a>

**$\mathbb{F}_4$の加法表（$+$）**

| 加法 $+$ | $0$ | $1$ | $\alpha$ | $\alpha + 1$ |
| :--- | :--- | :--- | :--- | :--- |
| **$0$** | $0$ | $1$ | $\alpha$ | $\alpha + 1$ |
| **$1$** | $1$ | $0$ | $\alpha + 1$ | $\alpha$ |
| **$\alpha$** | $\alpha$ | $\alpha + 1$ | $0$ | $1$ |
| **$\alpha + 1$** | $\alpha + 1$ | $\alpha$ | $1$ | $0$ |

**$\mathbb{F}_4$の乗法表（$\cdot$）**

| 乗法 $\cdot$ | $0$ | $1$ | $\alpha$ | $\alpha + 1$ |
| :--- | :--- | :--- | :--- | :--- |
| **$0$** | $0$ | $0$ | $0$ | $0$ |
| **$1$** | $0$ | $1$ | $\alpha$ | $\alpha + 1$ |
| **$\alpha$** | $0$ | $\alpha$ | $\alpha + 1$ | $1$ |
| **$\alpha + 1$** | $0$ | $\alpha + 1$ | $1$ | $\alpha$ |

上の[乗法表](#table-26-2)を眺めると、$0$以外の行（$1, \alpha, \alpha + 1$）すべてに単位元$1$がちょうど$1$回ずつ現れ、$\alpha^{-1} = \alpha + 1$、$(\alpha + 1)^{-1} = \alpha$となっている！ この逆元はユークリッドの互除法からも直接計算できる：実際$T^2 + T + 1 = (T + 1)T + 1$ゆえ$(T + 1)T + (T^2 + T + 1) = 1$であり、$\bmod\,(T^2 + T + 1)$で$T$の逆元は$T + 1$に等しい。また上の[加法表](#table-26-2)を見ると、すべての元$x \in \mathbb{F}_4$が$x + x = 0$を満たしており、$1 + 1 + 1 + 1 = 0$だが$1 + 1 \ne 0$である$\mathbb{Z}/4\mathbb{Z}$とは加法構造の段階からまったく別の世界であることも読み取れる。

では比較のため、同じ$\mathbb{F}_2[T]$の$2$次多項式でも**可約な多項式**$Q_1(T) = T^2 + 1 = (T + 1)^2$および$Q_2(T) = T^2 + T = T(T + 1)$を法とした$4$元の剰余環$R_1 := \mathbb{F}_2[T]/(T^2 + 1)$（$\beta := T + (Q_1),\ \beta^2 = 1$）と$R_2 := \mathbb{F}_2[T]/(T^2 + T)$（$\gamma := T + (Q_2),\ \gamma^2 = \gamma$）を$\mathbb{F}_4$と並べて比較しよう（$R_1$や$R_2$などの全演算表は下の[対話型図解 26.1](#fig-26-01)で切り替えながらすべて確認できる）。

<a id="table-26-3"></a>

| 剰余環（要素数$4$） | 法の分解 | 生成元の関係式 | 代表的な零積 | 単元（逆元を持つ元） | 零因子（$0$以外） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $\mathbb{F}_4 = \mathbb{F}_2[T]/(T^2 + T + 1)$ | 既約 | $\alpha^2 = \alpha + 1$ | なし（体） | $1, \alpha, \alpha + 1$（$3$個） | なし（$0$個） |
| $R_1 = \mathbb{F}_2[T]/(T^2 + 1)$ | $(T + 1)^2$ | $\beta^2 = 1$ | $(\beta + 1)^2 = 0$ | $1, \beta$（$2$個） | $\beta + 1$（$1$個） |
| $R_2 = \mathbb{F}_2[T]/(T^2 + T)$ | $T(T + 1)$ | $\gamma^2 = \gamma$ | $\gamma(\gamma + 1) = 0$ | $1$（$1$個） | $\gamma, \gamma + 1$（$2$個） |

一目瞭然である！ 可約な法$Q_1(T) = (T + 1)^2$では$(\beta + 1)^2 = 0$という零因子が現れて$\beta + 1$が逆元を失い（単元は$1, \beta$の$2$個だけ）、可約な法$Q_2(T) = T(T + 1)$では$\gamma(\gamma + 1) = 0$という零因子が現れて$\gamma$も$\gamma + 1$も逆元を持たない（単元は$1$だけ）。補題 26.1 と定理 26.1 が保証した通り、**法$f(T)$が既約であるか可約であるかというたった$1$つの違いが、$4$元世界の乗法を「零でない全ての元で割れる小宇宙$\mathbb{F}_4$」にするか「零因子を持つ環」にするかを分ける**のである。

<a id="fig-26-01"></a>
::: figure fig-26-01 対話型図解 26.1：既約な法と可約な法がつくる剰余環$\mathbb{F}_p[T]/(f(T))$の対比——$\mathbb{F}_4$の誕生と零因子の罠
$\mathbb{F}_2$上の$T^2 + T + 1$対$T^2 + T$（既定）・$T^2 + 1$、$\mathbb{F}_2$上の$T^3 + T + 1$対$T^3 + 1$、および$\mathbb{F}_3$上の$T^2 + 1$対$T^2 + 2$の$4$組の比較セットを選び、左右に並んだ既約な法と可約な法の剰余環について、ボタンで「乗法表（×）」と「加法表（+）」を切り替えて比べられる。プルダウンまたは表の見出し・セルから元$g(T)$を選ぶと、両側での最大公約多項式$\gcd(g, f)$、ベズーの等式、逆元（単元の場合）または零積の相手（零因子の場合）、および拡張ユークリッド互除法の各段階を確認できる（なお本図解は小次数の具体例における演算表の確認用であり、一般の定理 26.1 の証明を代替するものではない）。
:::

---

<a id="sec-26-5"></a>
## §26.5 標数と分解体

::: prereq
### ベズーの等式とユークリッドの補題 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
整数$a, b$に対する$\gcd(a, b)$とベズーの等式、および素数$p$が$k!(p - k)!\binom{p}{k} = p!$のどの因子を割るかを判定するためのユークリッドの補題。

### 準同型定理と極大イデアルの体性 | <!--ref:finite-fields#prop-26-1|§{n}.2 命題 {n}.1-->[§26.2 命題 26.1](#prop-26-1)<!--/ref-->・<!--ref:finite-fields#lem-26-1|補題 {n}.1-->[補題 26.1](#lem-26-1)<!--/ref-->
環準同型$\varphi$に対する$R/\ker\varphi \cong \operatorname{Im}\varphi$、および極大イデアルと剰余体の同値性。

### 割り算の原理・一意分解と既約多項式による剰余体 | <!--ref:finite-fields#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](#lem-26-2)<!--/ref-->・<!--ref:finite-fields#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](#thm-26-1)<!--/ref-->
体上の$d$次非零多項式が持つ根は重複度込みで高々$d$個であること、$\mathbb{F}[T]$の非零イデアルがただ$1$つのモニック生成元を持つこと、既約因子分解の存在、および既約多項式$P$による剰余体$\mathbb{F}[T]/(P(T))$の構成。
:::

前節では、$\mathbb{F}_2[T]$に$2$次の既約多項式$T^2 + T + 1$が見つかったおかげで、$4$元の体$\mathbb{F}_4$を作ることができた。では、一般の素数$p$と任意の正整数$r \in \mathbb{N}$に対して、要素数$q = p^r$の有限体は必ず存在するのだろうか。また、そもそも$q = 6$や$q = 10$のような「素数のべきでない個数」の有限体は絶対に存在しないのだろうか。

ここで**論理の順序に細心の注意**を払わなければならない。もし前節の方法――「次数$r$の既約多項式$P(T) \in \mathbb{F}_p[T]$を$1$つ見つけて$\mathbb{F}_p[T]/(P(T))$を作る」――で存在を示そうとすると、「任意の$p$と$r$に対して次数$r$の既約多項式が$\mathbb{F}_p[T]$に**必ず存在すること**」を先に証明しなければならなくなる。ところが、既約多項式の個数や存在を直接手計算で全次数にわたって示すのは容易ではない。逆に「有限体$\mathbb{F}_{p^r}$が先にあれば、その乗法群の生成元の最小多項式として次数$r$の既約多項式が自動的に見つかる」のだから、迂闊に両者を混ぜると**循環論法**に陥ってしまう！

そこで<!--ref:finite-fields#sec-26-5|§{n}.5-->[§26.5](#sec-26-5)<!--/ref-->から<!--ref:finite-fields#sec-26-7|§{n}.7-->[§26.7](#sec-26-7)<!--/ref-->までの$3$節をかけ、<!--ch:frobenius-function-field-->[第27章](./ch27-frobenius-and-polynomial-zeta.md)<!--/ch-->で学ぶフロベニウス写像の理論を一切先取りせず、次の**循環ゼロの$4$段階**で有限体の基本定理を一本道で証明し切る：

1. **必要条件（<!--ref:finite-fields#sec-26-5|§{n}.5-->[§26.5](#sec-26-5)<!--/ref--> 命題 26.2）**：任意の有限体$F$は素数標数$p$と素数べき位数$q = p^r$を持ち、$X^q - X = \prod_{a \in F}(X - a)$が成り立つ。
2. **代数的な準備（<!--ref:finite-fields#sec-26-5|§{n}.5-->[§26.5](#sec-26-5)<!--/ref--> 補題 26.3）**：多項式の分解体の逐次構成・形式微分による単純根判定・素数標数の二項べき公式を用意する。
3. **乗法群の巡回性（<!--ref:finite-fields#sec-26-6|§{n}.6-->[§26.6](#sec-26-6)<!--/ref--> 補題 26.4）**：**任意の**有限体$F$の乗法群$F^\times$が巡回群になることを証明する。
4. **存在・一意性と既約多項式（<!--ref:finite-fields#sec-26-7|§{n}.7-->[§26.7](#sec-26-7)<!--/ref--> 定理 26.2）**：多項式$X^{p^r} - X$の分解体の中で根集合がちょうど$p^r$個の部分体をなすことから存在を示し、$F_1$から取り出した最小多項式が$F_2$内に根を持つことから一意性を確定し、最後に任意の有限体$\mathbb{F}_q$と任意の次数$n \in \mathbb{N}$に対する次数$n$のモニック既約多項式の存在を帰結する。

まずは第$1$段階として、任意の有限体$F$の大きさが素数べきに限られる理由を、大学初年次の線形代数そのものの武器――ベクトル空間の基底――を使って証明しよう。

<a id="prop-26-2"></a>
> **命題 26.2（有限体の標数・素数べき位数と$X^q - X$の完全分解）**
> 1. **環の標数と整域の標数**
>    可換環$R$に対して、写像$\iota\colon \mathbb{Z} \to R$を$\iota(n) := n\cdot 1_R$（$n > 0$なら$1_R + \cdots + 1_R$の$n$個の和、$n = 0$なら$0_R$、$n < 0$なら$-((-n)\cdot 1_R)$）と定めると、$\iota$は環準同型であり、その核$\ker\iota = (m)$となる非負整数$m \in \mathbb{Z}_{\ge 0}$がただ$1$つ定まる。この$m$を$R$の**標数**（characteristic）といい$\operatorname{char}(R)$と記す。
>    とくに$R$が整域（特に体）ならば、$\operatorname{char}(R)$は$0$またはある素数$p \in \mathcal{P}$に限られる。
> 2. **有限体の位数**
>    任意の有限体$F$（すなわち要素数$\#F < \infty$の体）に対して、その標数はある素数$p = \operatorname{char}(F) \in \mathcal{P}$であり、$F$は素体$\mathbb{F}_p$と同型な最小の部分体を含む。しかも$F$はこの素体上の有限次元ベクトル空間（次元を$r \in \mathbb{N}$とおく）をなすため、$F$の要素数は必ず素数のべきである：
>
>    $$
>    \#F = p^r \qquad (p \in \mathcal{P},\ r \in \mathbb{N}).
>    $$
>
> 3. **有限体上の$X^q - X$の分解公式**
>    位数$q := \#F$の任意の有限体$F$において、すべての非零元$a \in F^\times$に対して$a^{q - 1} = 1_F$、したがってすべての元$a \in F$に対して$a^q = a$が成り立つ。さらに$F[X]$における多項式として、次の完全分解が成立する：
>
>    $$
>    X^q - X = \prod_{a \in F} (X - a).
>    $$

**証明.** **(1)** $\iota(1) = 1_R$および加法・乗法の分配律から$\iota(m + n) = \iota(m) + \iota(n)$、$\iota(mn) = \iota(m)\iota(n)$（たとえば$m, n > 0$なら$m$個の$1_R$と$n$個の$1_R$の積は$mn$個の$1_R$の和）が成り立つため、$\iota$は環準同型である。$\ker\iota$は$\mathbb{Z}$のイデアルゆえ、$\ker\iota = \{0\}$のときは$m := 0$、$\ker\iota \ne \{0\}$のときは$\ker\iota \cap \mathbb{N}$の最小元$m$をとれば、整数除法の原理より$\ker\iota = m\mathbb{Z} = (m)$と一意に定まる。もし$R$が整域であれば、<!--ref:finite-fields#prop-26-1|命題 {n}.1-->[命題 26.1](#prop-26-1)<!--/ref--> (1)より$\mathbb{Z}/\ker\iota = \mathbb{Z}/m\mathbb{Z} \cong \operatorname{Im}\iota \subseteq R$は$R$の部分環として整域である（$1_R \ne 0_R$ゆえ$m \ne 1$）。したがって$m = 0$か、さもなければ$m \ge 2$であり<!--ref:finite-fields#lem-26-1|補題 {n}.1-->[補題 26.1](#lem-26-1)<!--/ref--> (3)から$m = p \in \mathcal{P}$は素数である。

**(2)** 有限体$F$は整域かつ有限集合であるため、環準同型$\iota\colon \mathbb{Z} \to F$は単射になり得ない（$\mathbb{Z}$は無限集合で$F$は有限集合のため）。よって$\ker\iota \ne \{0\}$であり、(1)から$\operatorname{char}(F) = p \in \mathcal{P}$となる。<!--ref:finite-fields#prop-26-1|命題 {n}.1-->[命題 26.1](#prop-26-1)<!--/ref--> (1)により$\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z} \cong \operatorname{Im}\iota \subseteq F$となるため、$F$は$\mathbb{F}_p$と同型な部分体（$F$のすべての部分体は$1_F$を含むため最小の部分体）を内部に含む。以下、この部分体を$\mathbb{F}_p$と同一視する。

このとき$F$の加法と、$\mathbb{F}_p$の元によるスカラー乗法$(c, v) \mapsto c \cdot v$（$c \in \mathbb{F}_p \subseteq F,\ v \in F$）を考えると、体$F$の結合律・分配律・単位元律$1_{\mathbb{F}_p}\cdot v = 1_F\cdot v = v$そのものによって、$F$は体$\mathbb{F}_p$上の**ベクトル空間**になる<!--mn:mn-26-11-->。$F$は有限集合ゆえ有限個の元全体によって張られるため、線形代数の基本定理により有限個の基底$e_1, e_2, \dots, e_r \in F$（$1_F \ne 0_F$より$F \ne \{0_F\}$ゆえ$r \ge 1$）が存在する。

::: margin mn-26-11 | 線形代数との接続 | $F$は体$\mathbb{F}_p$上のベクトル空間になる
実数$\mathbb{R}$上のベクトル空間$\mathbb{R}^r$とまったく同じように、体$\mathbb{F}_p$をスカラー体とするベクトル空間でも「有限個の元で生成されれば基底がとれて次元$r$が一意に定まる」という線形代数の定理が、体公理だけからそのまま成り立ちます。この見方をすれば、$F$が有限集合のときに要素数が$p^r$以外になり得ないことが一瞬で見抜けます。
:::

したがって$F$のすべての元$v$は$c_1, \dots, c_r \in \mathbb{F}_p$によって

$$
v = c_1 e_1 + c_2 e_2 + \cdots + c_r e_r
$$

と**ただ$1$通り**に表される。係数組$(c_1, \dots, c_r) \in \mathbb{F}_p^r$は全部で$(\#\mathbb{F}_p)^r = p^r$通りあるから、$\#F = p^r$が確定する。

**(3)** 有限体$F$（$q = \#F$）の非零元全体$F^\times = F \setminus \{0_F\}$は要素数$q - 1$の有限集合である。任意の$a \in F^\times$を固定し、左から$a$を掛ける写像$L_a\colon F^\times \to F^\times$（$L_a(u) := au$）を考える。$F^\times$の積の閉性より値は$F^\times$に入り、$L_a(u) = L_a(v) \implies au = av \implies u = v$（$a^{-1}$を掛ける）より$L_a$は単射である。有限集合から自分自身への単射は全単射であるから、$u$が$F^\times$全体を$1$回ずつ動くとき$au$もまた$F^\times$全体を順番を変えてちょうど$1$回ずつ動く。そこで$F^\times$の全元の積$P_* := \prod_{u \in F^\times} u \in F^\times$を比較すると、

$$
P_* = \prod_{u \in F^\times} (au) = a^{q - 1} \prod_{u \in F^\times} u = a^{q - 1} P_*
$$

となる。$P_* \in F^\times$は$0_F$ではないので逆元$P_*^{-1}$を掛けて消去でき、$a^{q - 1} = 1_F$を得る（これは$\mathbb{Z}/p\mathbb{Z}$における**フェルマーの小定理**$a^{p-1} \equiv 1 \pmod p$の有限体全体への一般化である）。両辺に$a$を掛ければ$a^q = a$となり、$a = 0_F$に対しても$0_F^q = 0_F$が成り立つから、$F$のすべての元$a \in F$が$f(X) := X^q - X \in F[X]$の根である。

最後に多項式$g(X) := \prod_{a \in F}(X - a) \in F[X]$（次数$q$のモニック多項式）を考える。$F$の各元$a$は$f(X)$の根であるから、因数定理（<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (2)）の反復により$g(X)$は$f(X)$を割り切る（実際、$F = \{a_1, \dots, a_q\}$の異なる元に対し$(X - a_1) \mid f(X)$ゆえ$f(X) = (X - a_1)h_1(X)$と書け、$a_2 \ne a_1$を代入して$h_1(a_2) = 0$から$(X - a_2) \mid h_1(X)$と順に割り切れていく）。よって$X^q - X = Q(X)\prod_{a \in F}(X - a)$と書けるが、両辺とも次数$q$のモニック多項式ゆえ$\deg Q = 0$かつ最高次係数$1_F$、すなわち$Q(X) = 1_F$となる。$\blacksquare$

命題 26.2 により、有限体が存在し得る位数は素数べき$q = p^r$に限られること、さらに存在するなら$X^q - X$の根ちょうど$q$個からできていることがわかった。そこで発想を逆転させよう！ **$\mathbb{F}_p$の上で多項式$X^{p^r} - X$の根をすべて含む大きな体$L$をまず作ってしまい、その$L$の中で$x^{p^r} - x = 0$を満たす元だけを集めた集合$E := \{x \in L : x^{p^r} = x\}$が、ちょうど$p^r$個の元からなる部分体になることを証明する**のである。

この構成を$1$行の飛躍もなくやり切るために必要な$3$つの道具――①多項式を完全に$1$次式の積に分解する体（**分解体**）の逐次構成、②根が重複しないことを保証する**形式微分**、③素数標数で$p$乗が和を保つための二項係数可除性――を、次の補題 26.3 にまとめよう。なお繰り返しになるが、(3)で扱うのは二項定理からの純粋な恒等式$(x + y)^{p^m} = x^{p^m} + y^{p^m}$だけであり、これを「フロベニウス自己準同型」という写像の理論として扱うのは次章（<!--ch:frobenius-function-field-->[第27章](./ch27-frobenius-and-polynomial-zeta.md)<!--/ch-->）の仕事である。

<a id="lem-26-3"></a>
> **補題 26.3（分解体の逐次構成・形式微分による単純根判定・素数標数の二項べき公式）**
> 1. **分解体の逐次構成**
>    任意の体$K$と任意の非定数多項式$f(X) \in K[X]$（$n := \deg f \ge 1$）に対して、$K$を部分体として含む拡大体$L \supseteq K$が存在し、$L[X]$において$f(X)$が$1$次式の積に完全分解される。すなわち$f$の最高次係数$c \in K^\times$と（重複を許す）元$\alpha_1, \dots, \alpha_n \in L$が存在して
>
>    $$
>    f(X) = c\,(X - \alpha_1)(X - \alpha_2)\cdots(X - \alpha_n)
>    $$
>
>    が$L[X]$内で成り立つ。とくに、このような拡大体の中で根全体$\alpha_1, \dots, \alpha_n$を$K$に付け加えて生成される最小の拡大体$K(\alpha_1, \dots, \alpha_n) \subseteq L$（すなわち$K$と$\alpha_1, \dots, \alpha_n$を含む$L$の最小の部分体）を$f$の$K$上の**分解体**（splitting field）という。
> 2. **形式微分と単純根判定**
>    体$L$上の多項式$f(X) = \sum_{k=0}^n a_k X^k \in L[X]$に対して、その**形式微分**（formal derivative）$f'(X) \in L[X]$を
>
>    $$
>    f'(X) := \sum_{k=1}^n (k\cdot a_k) X^{k - 1}
>    $$
>
>    と定める（$k\cdot a_k$は$a_k$の$k$個の和であり、定数多項式では$0$と定める）。このとき任意の$f, g \in L[X]$と$c \in L$に対して線形性$(cf + g)' = c f' + g'$および**ライプニッツ則**$(fg)' = f'g + fg'$が成り立つ。
>    さらに$\alpha \in L$に対し、$(X - \alpha)^2 \mid f(X) \iff f(\alpha) = 0 \text{ かつ } f'(\alpha) = 0$が成立する。とくに(1)のように$L[X]$内で$1$次式の積$f(X) = c\prod_{j=1}^n (X - \alpha_j)$に分解するとき、すべての根$\alpha \in L$（$f(\alpha) = 0$）で$f'(\alpha) \ne 0$が成り立てば、$\alpha_1, \dots, \alpha_n$は互いに相異なり（すべて重複度$1$の**単純根** simple root であり）、$f(X)$は$L$内に**ちょうど$n$個の相異なる根**を持つ。
> 3. **二項係数の素数可除性と$p^m$乗の加法性**
>    素数$p \in \mathcal{P}$と整数$1 \le k \le p - 1$に対して、二項係数$\binom{p}{k} = \frac{p!}{k!(p - k)!}$は$p$で割り切れる：$p \mid \binom{p}{k}$。
>    したがって標数$p = \operatorname{char}(R)$の任意の可換環$R$において、すべての$x, y \in R$およびすべての整数$m \in \mathbb{Z}_{\ge 0}$に対して
>
>    $$
>    \begin{aligned}
>    (x + y)^{p^m} &= x^{p^m} + y^{p^m}, \\
>    (-x)^{p^m} &= -x^{p^m}
>    \end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** 次数$n = \deg f \ge 1$に関する数学的帰納法で証明する。$n = 1$のときは$f(X) = c X + b = c(X + c^{-1}b)$（$c \in K^\times$）とすでに$K[X]$内で$1$次式に分解しているため、$L := K$ととればよい。

$n \ge 2$とし、任意の体上の次数$n - 1$以下の非定数多項式に対して主張が成り立つと仮定する。<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (2)により、$f(X)$は$K[X]$においてモニック既約多項式$P(X) \in K[X]$（$\deg P \ge 1$）を因子として持つ（すなわち$f(X) = P(X)h(X)$）。<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (1)により剰余環

$$
K_1 := K[Y]/(P(Y))
$$

は体であり、$K$を部分体として含み（定数埋め込み）、元$\alpha_1 := Y + (P(Y)) \in K_1$は$P(\alpha_1) = 0$を満たす。したがって$K_1[X]$において$f(\alpha_1) = P(\alpha_1)h(\alpha_1) = 0$となり、因数定理（<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (2)）から$K_1[X]$において

$$
f(X) = (X - \alpha_1) g(X)
$$

と分解される。ここで$g \in K_1[X]$の次数は$\deg g = n - 1 \ge 1$で最高次係数は$c$である。体$K_1$と次数$n - 1$の多項式$g \in K_1[X]$に帰納法の仮定を適用すると、拡大体$L \supseteq K_1$（よって$L \supseteq K_1 \supseteq K$）が存在し、$L[X]$内で$g(X) = c(X - \alpha_2)\cdots(X - \alpha_n)$と分解される。これを代入すれば$f(X) = c(X - \alpha_1)(X - \alpha_2)\cdots(X - \alpha_n)$が得られ、必要なら$L$の中で$K$とすべての根$\alpha_1, \dots, \alpha_n$が生成する最小の部分体$K(\alpha_1, \dots, \alpha_n)$をとれば$f$の$K$上の分解体が得られる。

**(2)** 線形性$(cf + g)' = cf' + g'$は係数の和の定義と$k\cdot(c a_k + b_k) = c(k\cdot a_k) + (k\cdot b_k)$から直ちに従う。ライプニッツ則は、まず単項式$f(X) = X^i,\ g(X) = X^j$（$i, j \ge 0$）で確かめる。$i = 0$のとき$(1 \cdot X^j)' = (X^j)' = 0\cdot X^j + 1\cdot (X^j)'$、$j = 0$のときも同様である。$i, j \ge 1$のときは$(X^i X^j)' = (X^{i+j})' = (i + j)X^{i + j - 1} = (i X^{i - 1})X^j + X^i (j X^{j - 1}) = (X^i)' X^j + X^i (X^j)'$が成り立つ。一般の$f = \sum_{i=0}^n a_i X^i,\ g = \sum_{j=0}^m b_j X^j$に対しては、積の定義と微分の線形性から

$$
\begin{aligned}
(fg)'
&= \sum_{i=0}^n \sum_{j=0}^m a_i b_j (X^{i+j})' \\
&= \sum_{i=0}^n \sum_{j=0}^m a_i b_j \bigl((X^i)' X^j + X^i (X^j)'\bigr) \\
&= f' g + f g'
\end{aligned}
$$

として形式微分のライプニッツ則が得られる<!--mn:mn-26-12-->。

::: margin mn-26-12 | 標数$p$での注意点 | 形式微分のライプニッツ則
極限や連続性を一切使わず、純代数的な係数操作だけで微分法則$(fg)' = f'g + fg'$が任意の体（もちろん有限体上でも）で成り立ちます。ただし標数$p$の体では$(X^p)' = p X^{p-1} = 0$のように、定数でない多項式の形式微分が恒等的に$0$になる現象が起きます。この「通常の微分が標数$p$で消えてしまう」壁を乗り越えるために、後に<!--ch:hasse-derivatives-->[第29章](./ch29-character-sums-and-hasse-derivatives.md)<!--/ch-->で**ハッセ微分作用素**$D^{(k)}$を導入することになります。
:::

次に$\alpha \in L$に対して$(X - \alpha)^2 \mid f(X) \iff f(\alpha) = f'(\alpha) = 0$を確かめる。因数定理（$f(\alpha) = 0 \iff (X - \alpha) \mid f(X)$）より、どちらの主張にも$f(X) = (X - \alpha)q_0(X)$（$q_0 \in L[X]$）という分解が含まれる。この式にライプニッツ則を適用すると、$(X - \alpha)' = 1_L$ゆえ

$$
f'(X) = q_0(X) + (X - \alpha) q_0'(X)
$$

を得る。$X = \alpha$を代入すれば$f'(\alpha) = q_0(\alpha)$である。よって$f'(\alpha) = 0 \iff q_0(\alpha) = 0 \iff (X - \alpha) \mid q_0(X) \iff (X - \alpha)^2 \mid f(X)$が同値である。とくに$f(X) = c\prod_{j=1}^n (X - \alpha_j)$のとき、もしある$i \ne j$で$\alpha_i = \alpha_j =: \alpha$となったなら$(X - \alpha)^2 \mid f(X)$となって$f(\alpha) = f'(\alpha) = 0$が成り立たねばならない。したがってすべての根$\alpha$で$f'(\alpha) \ne 0$ならば$\alpha_1, \dots, \alpha_n$に重複は一切なく、$f(X)$は$L$内にちょうど$n$個の相異なる根を持つ。

**(3)** まず整数としての二項係数$\binom{p}{k} = \frac{p!}{k!(p - k)!}$（$1 \le k \le p - 1$）を考える。整理すると$k!(p - k)!\binom{p}{k} = p!$であり、左辺は$p$を素因数に持つ右辺と等しいので$p \mid k!(p - k)!\binom{p}{k}$である。ここで$k!(p - k)!$は$1$以上$p - 1$以下の整数の積であり、素数$p$は$1 \le j \le p - 1$のどの整数も割り切らないから、<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref--> (2)（ユークリッドの補題）より$p \nmid k!(p - k)!$である。再びユークリッドの補題を適用すれば、$p \mid \binom{p}{k}$が確定する。

次に標数$p = \operatorname{char}(R)$の可換環$R$において、環準同型$\iota(n) = n\cdot 1_R$は$\iota(p) = 0_R$を満たす。可換環$R$の任意の$2$元$x, y$と任意の$n \in \mathbb{N}$に対して二項定理

$$
(x + y)^n = \sum_{k=0}^n \binom{n}{k} x^{n - k} y^k
$$

が成り立つことは、パスカルの恒等式$\binom{n}{k - 1} + \binom{n}{k} = \binom{n + 1}{k}$を用いた$n$に関する数学的帰納法によって整数環$\mathbb{Z}$とまったく同じ計算で確かめられる（ここで係数$\binom{n}{k}$は$R$における$\iota\bigl(\binom{n}{k}\bigr)$倍を意味する）。$n = p$のとき、$1 \le k \le p - 1$の中間項の係数$\binom{p}{k}$はすべて$p$の倍数であるため、$R$の中で$\iota\bigl(\binom{p}{k}\bigr) = 0_R$となって消滅し、両端の$k = 0,\ k = p$だけが残る：

$$
(x + y)^p = x^p + y^p.
$$

さらに任意の非負整数$m \in \mathbb{Z}_{\ge 0}$に対して$(x + y)^{p^m} = x^{p^m} + y^{p^m}$が成り立つことを$m$に関する帰納法で示す。$m = 0$のときは$(x + y)^1 = x^1 + y^1$で明らかである。ある$m \ge 0$で成立すると仮定すると、$p^{m+1} = (p^m) \cdot p$と指数法則より

$$
\begin{aligned}
(x + y)^{p^{m+1}}
&= \bigl((x + y)^{p^m}\bigr)^p \\
&= (x^{p^m} + y^{p^m})^p \\
&= (x^{p^m})^p + (y^{p^m})^p = x^{p^{m+1}} + y^{p^{m+1}}
\end{aligned}
$$

となり、すべての$m \in \mathbb{Z}_{\ge 0}$で成立する。最後に$(-x)^{p^m} = (-1_R)^{p^m} x^{p^m}$について、$p = 2$のときは標数$2$より$1_R + 1_R = 0_R$すなわち$-1_R = 1_R$ゆえ$(-1_R)^{2^m} = 1_R = -1_R$であり、奇素数$p \ge 3$のときはすべての$m \ge 0$で$p^m$が奇数ゆえ$(-1_R)^{p^m} = -1_R$である。したがって常に$(-x)^{p^m} = -x^{p^m}$が成り立つ。$\blacksquare$

これで分解体・形式微分・$p^m$乗の加法性という$3$つの道具が揃った。次節では、一意性の構成にも直結する**乗法群$F^\times$の巡回性**を証明する。

---

<a id="sec-26-6"></a>
## §26.6 乗法群の巡回性

::: prereq
### 整数のベズーの等式 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
整数$k, d$の最大公約数$g = \gcd(k, d)$を表すベズーの等式$ku + dv = g$。

### 多項式の根の個数上界 | <!--ref:finite-fields#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](#lem-26-2)<!--/ref-->
体上の$d$次非零多項式$X^d - 1_F$が持つ根は高々$d$個であること。

### 有限体上の$a^{q - 1} = 1_F$ | <!--ref:finite-fields#prop-26-2|§{n}.5 命題 {n}.2-->[§26.5 命題 26.2](#prop-26-2)<!--/ref-->
位数$q = \#F$の有限体$F$のすべての非零元$a \in F^\times$が$a^{q - 1} = 1_F$を満たすこと。
:::

ここでいったん、多項式$X^{p^r} - X$へ進む前に、もう$1$つの主役である**乗法群$F^\times$の巡回性**を先に手に入れておこう。実はこの巡回性は「任意の有限体$F$」に対して一意性を仮定することなく証明でき、しかも一意性（同型写像の構成）と任意次数の既約多項式の存在の両方で決定的な役割を果たす！

少しだけ基本用語を整理しよう。要素数$N := q - 1$の有限体非零元群$F^\times$の元$x \in F^\times$をとる。$x^0 := 1_F,\ x^1, x^2, \dots, x^N$という$N + 1$個のべき乗はいずれも$F^\times$に属するため、鳩の巣原理によって必ずどこかで一致$x^i = x^j$（$0 \le i < j \le N$）が起き、両辺に$x^{-i}$を掛けて$x^{j - i} = 1_F$となる正整数$j - i \in \mathbb{N}$が存在する。そこで$x^d = 1_F$を満たす**最小の正整数**$d \in \mathbb{N}$を、元$x$の乗法群$F^\times$における**乗法位数**（multiplicative order、あるいは単に位数）と呼んで$\operatorname{ord}_{F^\times}(x)$（文脈が明らかなときは$\operatorname{ord}(x)$）と記す<!--mn:mn-26-13-->。元$g \in F^\times$のべき乗全体$\langle g \rangle := \{g^k : k \in \mathbb{Z}\}$が$F^\times$全体に一致するとき、$F^\times$は$g$によって生成される**巡回群**（cyclic group）であるといい、$g$を$F^\times$の**原始元**（primitive element、素体$\mathbb{F}_p$では**原始根** primitive root）という。

::: margin mn-26-13 | 記号の区別 | 元$x$の乗法群$F^\times$における乗法位数
<!--ch:argument-products-->[第9章](./ch09-argument-principle-and-rouche.md)<!--/ch-->では有理型関数$f$の点$a$における零点・極の位数を$\operatorname{ord}_a(f)$と書きましたが、本章の$\operatorname{ord}_{F^\times}(x)$（文脈固定時は$\operatorname{ord}(x)$）は有限乗法群の元$x$に対して$x^d = 1$となる最小の正整数$d$を表す別概念です。また、各約数$d$に対して位数$d$の元の個数を数える記号には、<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->以来のチェビシェフ関数$\psi(x)$との衝突を避けるため$N_{F^\times}(d)$を用います。
:::

<a id="lem-26-4"></a>
> **補題 26.4（任意の有限体$F$における乗法群$F^\times$の巡回性）**
> 位数$q = \#F$の任意の有限体$F$について、その乗法群$F^\times$（要素数$q - 1$）は次の性質を満たす。
>
> 1. **位数の整除性とべき乗の位数**
>    任意の$x \in F^\times$の乗法位数$d := \operatorname{ord}_{F^\times}(x)$について、整数$m \in \mathbb{Z}$が$x^m = 1_F$を満たすことと$d \mid m$は同値である（とくに<!--ref:finite-fields#prop-26-2|命題 {n}.2-->[命題 26.2](#prop-26-2)<!--/ref--> (3)より$x^{q - 1} = 1_F$ゆえ$d \mid (q - 1)$である）。また$1_F, x, x^2, \dots, x^{d - 1}$はすべて相異なる$d$個の元からなり、任意の整数$k \in \mathbb{Z}$に対して
>
>    $$
>    \operatorname{ord}_{F^\times}(x^k) = \frac{d}{\gcd(k, d)}
>    $$
>
>    が成り立つ（$\gcd(0, d) := d$と約束する）。とくに$\operatorname{ord}_{F^\times}(x^k) = d \iff \gcd(k, d) = 1$である。
> 2. **位数$d$の元の個数公式と巡回性**
>    $q - 1$の各正の約数$d \mid (q - 1)$に対して、$F^\times$内でちょうど乗法位数$d$を持つ元の個数を
>
>    $$
>    N_{F^\times}(d) := \#\bigl\{x \in F^\times : \operatorname{ord}_{F^\times}(x) = d\bigr\}
>    $$
>
>    とおくとき、オイラーのトーシェント関数$\varphi(d) := \#\{1 \le k \le d : \gcd(k, d) = 1\}$を用いて
>
>    $$
>    N_{F^\times}(d) = \varphi(d) \qquad \bigl(\forall d \mid (q - 1)\bigr)
>    $$
>
>    が成り立つ。とくに$d = q - 1$ととれば$N_{F^\times}(q - 1) = \varphi(q - 1) \ge 1$であるから、**$F^\times$は位数$q - 1$の巡回群であり、ちょうど$\varphi(q - 1)$個の原始元を持つ**。

**証明.** **(1)** 整数$m \in \mathbb{Z}$を$d$で割って$m = q_0 d + r_0$（$0 \le r_0 < d$）と書く。すると$x^m = (x^d)^{q_0} x^{r_0} = 1_F^{q_0} x^{r_0} = x^{r_0}$である。もし$d \mid m$なら$r_0 = 0$ゆえ$x^m = 1_F$であり、逆に$x^m = 1_F$なら$x^{r_0} = 1_F$となる。ここで$1 \le r_0 < d$だと$d$が$x^t = 1_F$となる最小の正整数であることに反するため$r_0 = 0$、すなわち$d \mid m$である。とくに<!--ref:finite-fields#prop-26-2|命題 {n}.2-->[命題 26.2](#prop-26-2)<!--/ref--> (3)より$x^{q - 1} = 1_F$ゆえ$d \mid (q - 1)$である。また$0 \le i < j \le d - 1$で$x^i = x^j$となれば$x^{j - i} = 1_F$かつ$1 \le j - i < d$となり$d$の最小性に反するため、$1_F, x, \dots, x^{d - 1}$は相異なる$d$個の元からなる（さらに$x^m = x^{r_0}$ゆえ$\langle x\rangle = \{1_F, x, \dots, x^{d-1}\}$、つまり$\#\langle x\rangle = d$である）。

次に$k \in \mathbb{Z}$と$g := \gcd(k, d)$（$k = 0$なら$g = d$、以下$k \ne 0$も含めて扱う）に対して$m' := \operatorname{ord}_{F^\times}(x^k)$とおく。まず$(x^k)^{d/g} = (x^d)^{k/g} = 1_F^{k/g} = 1_F$であるから、いま示した整除性により$m' \mid \frac{d}{g}$である。逆に$1_F = (x^k)^{m'} = x^{k m'}$より$d \mid k m'$、すなわちある整数$t$で$k m' = d t$となる。両辺を$g = \gcd(k, d)$で割ると$\frac{k}{g} m' = \frac{d}{g} t$を得る。ここで<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref--> (1)のベズーの等式より$k u + d v = g$を満たす整数$u, v \in \mathbb{Z}$が存在し、両辺を$g$で割ると$\frac{k}{g} u + \frac{d}{g} v = 1$を得る。この両辺に$m'$を掛けて$\frac{k}{g} m' = \frac{d}{g} t$を代入すると

$$
m' = \left(\frac{k}{g} m'\right) u + \frac{d}{g} m' v = \frac{d}{g}(t u + m' v)
$$

となるため、$\frac{d}{g}$の素数性を仮定せずに$\frac{d}{g} \mid m'$が直ちに従う。正整数同士の相互整除より$m' = \frac{d}{g} = \frac{d}{\gcd(k, d)}$が証明された（$k = 0$のときも$m' = \operatorname{ord}(1_F) = 1 = d/d$で成立する）。

**(2)** まず任意の正整数$N \in \mathbb{N}$に対して$\sum_{d \mid N} \varphi(d) = N$（<!--ex:arithmetic-abel#exr-1-1|第{n}章 問題 {n}.1-->[第1章 問題 1.1](../exercises/ex01.md#exr-1-1)<!--/ex--> (1)）が成り立つことを本編内で確かめておく。$1 \le a \le N$の各整数$a$を$g := \gcd(a, N)$（$N$の正の約数）ごとに分類すると、$a = gb$（$1 \le b \le N/g$）において$\gcd(gb, N) = g \iff \gcd(b, N/g) = 1$が成り立つ（実際、$g$で割った最大公約数のベズー等式による）。ゆえに$\gcd(a, N) = g$を満たす$a$はちょうど$\varphi(N/g)$個あり、$d := N/g$も$N$の正の約数をくまなく動くため

$$
N = \sum_{g \mid N} \varphi\left(\frac{N}{g}\right) = \sum_{d \mid N} \varphi(d)
$$

が成り立つ。

さて$N := q - 1$とおき、任意の正の約数$d \mid N$に対して**$N_{F^\times}(d) \le \varphi(d)$**となることを証明しよう<!--mn:mn-26-14-->。もし$N_{F^\times}(d) = 0$ならば$\varphi(d) \ge 1 > 0$ゆえ不等式$N_{F^\times}(d) \le \varphi(d)$は自明に成り立つ。そこで$N_{F^\times}(d) \ge 1$とし、$\operatorname{ord}_{F^\times}(x) = d$を満たす元$x \in F^\times$を$1$つ固定する。(1)より$1_F, x, x^2, \dots, x^{d - 1}$は相異なる$d$個の元であり、しかも各$0 \le k \le d - 1$に対して$(x^k)^d = (x^d)^k = 1_F^k = 1_F$を満たす。したがって多項式$X^d - 1_F \in F[X]$は$F$内にすでに相異なる$d$個の根$1_F, x, \dots, x^{d - 1}$を持っている。

::: margin mn-26-14 | 証明の心臓部 | $N_{F^\times}(d) \le \varphi(d)$となることを証明しよう
ここでは$F^\times$が可換群であるだけでなく、「**体$F$の部分集合である**」という事実を決定的に使います。実際、体ではない環$\mathbb{Z}/8\mathbb{Z}$の単元群$(\mathbb{Z}/8\mathbb{Z})^\times = \{\overline{1}, \overline{3}, \overline{5}, \overline{7}\}$で考えると、$d = 2$に対して$X^2 - \overline{1}$の根が$4$個（$\overline{1}$のほかに位数$2$の元が$\overline{3}, \overline{5}, \overline{7}$の$3$個）現れて$N(2) = 3 > \varphi(2) = 1$となり、巡回群になりません。体の中では$X^d - 1$の根が高々$d$個に限られるため、位数$d$の元が$1$つの巡回部分群$\langle x\rangle$の外に漏れ出す余地がないのです。
:::

ところが<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (2)により、体$F$上で$d$次多項式$X^d - 1_F$は$F$内に**高々$d$個の根しか持ち得ない**！ 一方、$F^\times$の元のうち乗法位数$d$を持つ任意の元$y$は$y^d = 1_F$を満たすから、$X^d - 1_F$の根でなければならない。よって乗法位数$d$の元はすべて集合$\langle x\rangle = \{1_F, x, \dots, x^{d - 1}\}$の中に収まっている。そして(1)より$x^k$（$0 \le k \le d - 1$、あるいは$1 \le k \le d$と添字をずらしても同じ）が乗法位数$d$を持つための必要十分条件は$\gcd(k, d) = 1$であるから、$N_{F^\times}(d)$はちょうど$\#\{1 \le k \le d : \gcd(k, d) = 1\} = \varphi(d)$に等しい！

以上により、すべての正の約数$d \mid (q - 1)$について$N_{F^\times}(d) \le \varphi(d)$（$N_{F^\times}(d) \ge 1$なら等号、$0$なら厳密に$<$）が成り立つことが分かった。ところが$F^\times$の各元は必ず(1)により$q - 1$のただ$1$つの正の約数$d$を乗法位数として持つため、元の個数を位数ごとに足し上げると

$$
\sum_{d \mid (q - 1)} N_{F^\times}(d) = \#F^\times = q - 1 = \sum_{d \mid (q - 1)} \varphi(d)
$$

となる。非負の差$\varphi(d) - N_{F^\times}(d) \ge 0$の総和が$0$であるから、**すべての正の約数$d \mid (q - 1)$に対して等号$N_{F^\times}(d) = \varphi(d)$が成り立たねばならない**！ とくに$d = q - 1$では$N_{F^\times}(q - 1) = \varphi(q - 1) \ge 1$であり（$\gcd(1, q - 1) = 1$ゆえ常に$\varphi(q - 1) \ge 1$）、少なくとも$1$つの元$g \in F^\times$が$\operatorname{ord}_{F^\times}(g) = q - 1$を満たす。このとき$\langle g\rangle = \{1_F, g, \dots, g^{q - 2}\} \subseteq F^\times$は相異なる$q - 1$個の元からなり、$\#F^\times = q - 1$と一致するため$F^\times = \langle g\rangle$、すなわち$F^\times$は巡回群である。$\blacksquare$

これで任意の有限体の乗法群が巡回群であることが確立した。いよいよ次節で有限体の存在・一意性・既約多項式の存在を一気に証明する。

---

<a id="sec-26-7"></a>
## §26.7 有限体の存在と一意性

::: prereq
### 準同型定理・根の個数上界・単項生成元と剰余体 | <!--ref:finite-fields#prop-26-1|§{n}.2 命題 {n}.1-->[§26.2 命題 26.1](#prop-26-1)<!--/ref-->・<!--ref:finite-fields#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](#lem-26-2)<!--/ref-->・<!--ref:finite-fields#thm-26-1|§{n}.4 定理 {n}.1-->[§26.4 定理 26.1](#thm-26-1)<!--/ref-->
環の準同型定理、多項式の根の個数上界、$\mathbb{F}[T]$の非零イデアルがただ$1$つのモニック生成元を持つこと、および既約多項式$P$による剰余体$\mathbb{F}[T]/(P(T))$の要素数公式。

### 有限体の標数・分解体・形式微分・$p^m$乗公式 | <!--ref:finite-fields#prop-26-2|§{n}.5 命題 {n}.2-->[§26.5 命題 26.2](#prop-26-2)<!--/ref-->・<!--ref:finite-fields#lem-26-3|補題 {n}.3-->[補題 26.3](#lem-26-3)<!--/ref-->
有限体が素体$\mathbb{F}_p$を含むこと、$X^q - X$の分解、および分解体・形式微分による単純根判定・$(x + y)^{p^m} = x^{p^m} + y^{p^m}$。

### 乗法群の巡回性 | <!--ref:finite-fields#lem-26-4|§{n}.6 補題 {n}.4-->[§26.6 補題 26.4](#lem-26-4)<!--/ref-->
位数$q = \#F$の任意の有限体$F$において乗法群$F^\times$が巡回群であり、各約数$d \mid (q - 1)$に対し位数$d$の元がちょうど$\varphi(d)$個存在すること。
:::

いよいよ本章の頂点である主定理に辿り着いた！ 命題 26.2、補題 26.3、補題 26.4 を1つに結び合わせることで、有限体$\mathbb{F}_q$の**存在**・**同型を除く一意性**・**乗法群の巡回性と最小多項式表示**・**任意次数の既約多項式の存在**という$4$本の柱が、一切の循環なく同時に立ち上がる。

<a id="thm-26-2"></a>
> **定理 26.2（有限体$\mathbb{F}_q$の存在・同型を除く一意性・乗法群の巡回性と任意次数の既約多項式の存在）**
> 1. **有限体の存在（素体上および任意の有限体上の拡大）**
>    任意の素数$p \in \mathcal{P}$と任意の正整数$r \in \mathbb{N}$に対して、要素数$q = p^r$の体が存在する。
>    より一般に、要素数$q = p^r$の任意の有限体$K$と任意の正整数$n \in \mathbb{N}$に対して、$K$を部分体として含む要素数$q^n$の拡大体$E_n \supseteq K$が存在する。
> 2. **乗法群の巡回性と原始元の最小多項式表示**
>    要素数$q = p^r$の任意の有限体$F$について、その乗法群$F^\times$は位数$q - 1$の巡回群である（原始元はちょうど$\varphi(q - 1)$個存在する）。
>    さらに任意の原始元$\gamma \in F^\times$（$F^\times = \langle\gamma\rangle$）をとると、代入環準同型$\mathrm{ev}_\gamma\colon \mathbb{F}_p[T] \to F$（$f(T) \mapsto f(\gamma)$）は全射であり、その核$\ker(\mathrm{ev}_\gamma) = (P(T))$の一意なモニック生成元$P(T) \in \mathbb{F}_p[T]$は次数$r$の既約多項式であって$P(T) \mid (T^q - T)$を満たし、誘導写像
>
>    $$
>    \begin{aligned}
>    \overline{\mathrm{ev}}_\gamma\colon \mathbb{F}_p[T]/(P(T)) &\xrightarrow{\sim} F, \\
>    f(T) + (P(T)) &\mapsto f(\gamma)
>    \end{aligned}
>    $$
>
>    は体同型を与える。
> 3. **同型を除く一意性**
>    同じ要素数$q = p^r$を持つ任意の$2$つの有限体$F_1, F_2$は互いに同型である：$F_1 \cong F_2$。したがって各素数べき$q = p^r$に対して要素数$q$の有限体は同型を除きただ$1$つ定まり、これを**$\mathbb{F}_q$**と記す。
> 4. **任意次数の既約多項式の存在**
>    任意の有限体$\mathbb{F}_q$（$q = p^r$）と任意の正整数$n \in \mathbb{N}$に対して、$\mathbb{F}_q[T]$には次数$n$のモニック既約多項式が少なくとも$1$つ存在する。

**証明.** **(1)** まず素数$p \in \mathcal{P}$と$r \in \mathbb{N}$を固定し、$q := p^r$とおく。素体$\mathbb{F}_p$上の多項式$F(X) := X^q - X \in \mathbb{F}_p[X]$を考える。<!--ref:finite-fields#lem-26-3|補題 {n}.3-->[補題 26.3](#lem-26-3)<!--/ref--> (1)を$K = \mathbb{F}_p$と$F(X)$に適用すると、拡大体$L \supseteq \mathbb{F}_p$が存在して、$L[X]$において$F(X)$は$1$次式の積に完全分解される。この$L$の標数は$\mathbb{F}_p \subseteq L$より$\operatorname{char}(L) = p$である。ここで$F(X)$の形式微分を$L[X]$で計算すると、$q = p^r$は$p$の倍数（$p^r\cdot 1_L = 0_L$）であるから、

$$
F'(X) = q\cdot X^{q - 1} - 1_L = -1_L \ne 0_L
$$

となり、$F'(X)$は定数$-1_L$であって零にはならない<!--mn:mn-26-15-->。よって<!--ref:finite-fields#lem-26-3|補題 {n}.3-->[補題 26.3](#lem-26-3)<!--/ref--> (2)より$F(X) = X^q - X$の根はすべて単純根であり、$L$内に**ちょうど$q = p^r$個の相異なる根**を持つ。

::: margin mn-26-15 | 証明の仕掛け | 定数$-1_L$であって零にはならない
多項式$X^{p^r} - X$では、先頭の項$X^{p^r}$が標数$p$の微分で丸ごと消えて定数$-1$だけが残るため、$F(X)$と$F'(X)$が共通根を持つ余地がありません。その結果、分解体$L$の中で$p^r$個の根が$1$つも重ならずに並ぶ（根の単純性）ことが保証されます。
:::

そこで根の集合

$$
E := \{x \in L : x^q = x\}
$$

とおくと、$\#E = p^r$である。

次に$E$が$L$の部分体になること（根の閉性）を確かめる。$0_L^q = 0_L$かつ$1_L^q = 1_L$ゆえ$0_L, 1_L \in E$である。任意の$x, y \in E$（すなわち$x^q = x$かつ$y^q = y$）をとると、$\operatorname{char}(L) = p$と$q = p^r$に対して<!--ref:finite-fields#lem-26-3|補題 {n}.3-->[補題 26.3](#lem-26-3)<!--/ref--> (3)を適用すれば、

$$
\begin{aligned}
(x + y)^q &= x^q + y^q = x + y, \\
(-x)^q &= -x^q = -x, \\
(xy)^q &= x^q y^q = xy
\end{aligned}
$$

が成り立つため、$x + y,\ -x,\ x - y = x + (-y),\ xy$はすべて$E$に属する。さらに$x \in E \setminus \{0_L\}$ならば$L$内の逆元$x^{-1} \in L^\times$について$(x^{-1})^q = (x^q)^{-1} = x^{-1}$となるから$x^{-1} \in E$である。こうして$E$は$L$の部分体であり、とくに体であって$\#E = q = p^r$を満たす！

後半の一般化もまったく同様である。要素数$q = p^r$の有限体$K$と$n \in \mathbb{N}$をとり、$K[X]$内の多項式$G(X) := X^{q^n} - X$の分解体$L_n \supseteq K$（<!--ref:finite-fields#lem-26-3|補題 {n}.3-->[補題 26.3](#lem-26-3)<!--/ref--> (1)）をとる。$K \subseteq L_n$ゆえ$\operatorname{char}(L_n) = p$であり、$q^n = p^{rn}$は$p$の倍数なので$G'(X) = -1_{L_n} \ne 0_{L_n}$、したがって根集合$E_n := \{x \in L_n : x^{q^n} = x\}$はちょうど$q^n$個の元からなり、$p^{rn}$乗の加法性と逆元閉性（<!--ref:finite-fields#lem-26-3|補題 {n}.3-->[補題 26.3](#lem-26-3)<!--/ref--> (3)）から$L_n$の部分体になる。最後に$K \subseteq E_n$を確かめよう：<!--ref:finite-fields#prop-26-2|命題 {n}.2-->[命題 26.2](#prop-26-2)<!--/ref--> (3)よりすべての$a \in K$で$a^q = a$が成り立つから、$k \in \mathbb{N}$に関する帰納法で$a^{q^k} = (a^{q^{k-1}})^q = a^q = a$、とくに$k = n$で$a^{q^n} = a$となる。ゆえに$K \subseteq E_n$であり、$E_n$は$K$を部分体として含む要素数$q^n$の拡大体である。

**(2)** 要素数$q = p^r$の任意の有限体$F$に対して、<!--ref:finite-fields#lem-26-4|補題 {n}.4-->[補題 26.4](#lem-26-4)<!--/ref--> (2)より$F^\times$は位数$q - 1$の巡回群であり、原始元はちょうど$\varphi(q - 1)$個存在する。また<!--ref:finite-fields#prop-26-2|命題 {n}.2-->[命題 26.2](#prop-26-2)<!--/ref--> (2)より$F$は素体$\mathbb{F}_p$を部分体として含むから、任意の原始元$\gamma \in F^\times$をとって代入環準同型

$$
\begin{aligned}
\mathrm{ev}_\gamma\colon \mathbb{F}_p[T] &\to F, \\
\mathrm{ev}_\gamma\bigl(f(T)\bigr) &:= f(\gamma)
\end{aligned}
$$

を考えることができる。$F^\times = \langle\gamma\rangle = \{1_F, \gamma, \dots, \gamma^{q - 2}\}$であり、$0_F = \mathrm{ev}_\gamma(0),\ \gamma^k = \mathrm{ev}_\gamma(T^k)$であるから、$\mathrm{ev}_\gamma$は**全射**である。

したがって環の準同型定理（<!--ref:finite-fields#prop-26-1|命題 {n}.1-->[命題 26.1](#prop-26-1)<!--/ref--> (1)）により、$\ker(\mathrm{ev}_\gamma)$は$\mathbb{F}_p[T]$のイデアルであり、$\mathbb{F}_p[T]/\ker(\mathrm{ev}_\gamma) \cong F$となる。$\mathbb{F}_p[T]$は無限集合で$F$は有限集合ゆえ$\ker(\mathrm{ev}_\gamma) \ne (0)$であり、<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (3)によって$\ker(\mathrm{ev}_\gamma) = (P(T))$となるただ$1$つのモニック多項式$P(T) \in \mathbb{F}_p[T]$（$1_F \ne 0_F$ゆえ$\deg P \ge 1$）が存在する。商環$\mathbb{F}_p[T]/(P(T)) \cong F$が体であることから<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (1)によって$P(T)$は$\mathbb{F}_p[T]$の**既約多項式**であり、さらに両側の要素数を比較すると<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (1)より$p^{\deg P} = \#\bigl(\mathbb{F}_p[T]/(P(T))\bigr) = \#F = p^r$ゆえ**$\deg P = r$**が確定する。最後に<!--ref:finite-fields#prop-26-2|命題 {n}.2-->[命題 26.2](#prop-26-2)<!--/ref--> (3)から$\gamma^q - \gamma = 0_F$すなわち$T^q - T \in \ker(\mathrm{ev}_\gamma) = (P(T))$であるから、$P(T) \mid (T^q - T)$が成り立つ。

**(3)** 同じ要素数$q = p^r$を持つ$2$つの有限体$F_1, F_2$を任意にとる。まず(2)を$F_1$に適用し、$F_1^\times$の原始元$\gamma \in F_1^\times$をとることで、次数$r$のモニック既約多項式$P(T) \in \mathbb{F}_p[T]$であって$\overline{\mathrm{ev}}_\gamma\colon \mathbb{F}_p[T]/(P(T)) \xrightarrow{\sim} F_1$かつ$P(T) \mid (T^q - T)$を満たすものを得る。すなわち$\mathbb{F}_p[T]$内で

$$
T^q - T = P(T) Q(T) \qquad \bigl(Q(T) \in \mathbb{F}_p[T],\ \deg Q = q - r\bigr)
$$

が成り立つ。一方、<!--ref:finite-fields#prop-26-2|命題 {n}.2-->[命題 26.2](#prop-26-2)<!--/ref--> (2)より$F_2$もまた素体$\mathbb{F}_p$を部分体として含むため、上の多項式等式は$F_2[T]$内の等式としてもそのまま成立する。

ここで<!--ref:finite-fields#prop-26-2|命題 {n}.2-->[命題 26.2](#prop-26-2)<!--/ref--> (3)を$F_2$に適用すると、$F_2$の**すべての元$b \in F_2$**（全部で$q$個！）が$b^q - b = 0$、すなわち$P(b)Q(b) = 0$を満たす。他方、<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (2)より次数$q - r$の非零多項式$Q(T)$は体$F_2$内に高々$q - r$個の根しか持てない。$r \ge 1$ゆえ$q > q - r$であるから、$Q(\beta) \ne 0$となる元をとれば、積$P(\beta)Q(\beta) = 0$なので整域性より**$P(\beta) = 0$を満たす元$\beta \in F_2$が少なくとも$1$つ存在する**<!--mn:mn-26-16-->（実は$Q$の根が$F_2$内に高々$q - r$個しかないため$P$の根が少なくとも$r$個あり、<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (2)の次数上界から高々$r$個でもあるのでちょうど$r$個存在する）。

::: margin mn-26-16 | 証明の核心 | $P(\beta) = 0$を満たす元$\beta \in F_2$が少なくとも$1$つ存在する
この段階で$F_2$に「$P(T)$の根$\beta$が見つかる」ことこそが、$F_1$と$F_2$を繋ぐ橋です。$P$は既約なので単項イデアル$(P(T))$は極大イデアルであり、$P(\beta) = 0$を満たす代入準同型$\mathrm{ev}_\beta\colon \mathbb{F}_p[T] \to F_2$の核は$(P(T))$を含む真イデアルとして$(P(T))$そのものに一致せざるを得ません。こうして$F_1 \cong \mathbb{F}_p[T]/(P(T))$のコピーが$F_2$の中へ単射に埋め込まれ、有限要素数$q = q$の比較だけで同型が完成します。
:::

そこでこの$\beta \in F_2$を用いて代入環準同型$\mathrm{ev}_\beta\colon \mathbb{F}_p[T] \to F_2$（$f(T) \mapsto f(\beta)$）を作る。$P(\beta) = 0$ゆえ$(P(T)) \subseteq \ker(\mathrm{ev}_\beta)$であり、また$\mathrm{ev}_\beta(1) = 1_{F_2} \ne 0_{F_2}$ゆえ$\ker(\mathrm{ev}_\beta) \ne \mathbb{F}_p[T]$である。ところが$P(T)$は既約多項式なので、<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (1)により$(P(T))$は$\mathbb{F}_p[T]$の**極大イデアル**である！ したがって極大性の定義そのものから$\ker(\mathrm{ev}_\beta) = (P(T))$が強制される。

ゆえに準同型定理（<!--ref:finite-fields#prop-26-1|命題 {n}.1-->[命題 26.1](#prop-26-1)<!--/ref--> (1)）によって、誘導写像

$$
\begin{aligned}
\overline{\mathrm{ev}}_\beta\colon \mathbb{F}_p[T]/(P(T)) &\to F_2, \\
f(T) + (P(T)) &\mapsto f(\beta)
\end{aligned}
$$

は**単射**な環準同型になる。しかも始域$\mathbb{F}_p[T]/(P(T))$の要素数は$p^{\deg P} = p^r = q$であり、終域$F_2$の要素数もまた$q$であるから、同じ有限個数の集合間の単射として$\overline{\mathrm{ev}}_\beta$は自動的に全単射（体同型）になる！ したがって合成$\overline{\mathrm{ev}}_\beta \circ (\overline{\mathrm{ev}}_\gamma)^{-1}\colon F_1 \xrightarrow{\sim} F_2$は体同型であり、同じ位数$q$の有限体は同型を除きただ$1$通りに決まる。

**(4)** 任意の有限体$\mathbb{F}_q$（$q = p^r$）と任意の正整数$n \in \mathbb{N}$を固定する。(1)の後半により、$\mathbb{F}_q$を部分体として含む要素数$q^n$の拡大体$E_n \supseteq \mathbb{F}_q$が存在する。<!--ref:finite-fields#lem-26-4|補題 {n}.4-->[補題 26.4](#lem-26-4)<!--/ref--> (2)を有限体$E_n$に適用すると、乗法群$E_n^\times$は巡回群であるから原始元$\eta \in E_n^\times$（$E_n^\times = \langle\eta\rangle$）がとれる。そこで今度は基礎体を$\mathbb{F}_q$とする代入環準同型

$$
\begin{aligned}
\mathrm{ev}_\eta\colon \mathbb{F}_q[T] &\to E_n, \\
\mathrm{ev}_\eta\bigl(f(T)\bigr) &:= f(\eta)
\end{aligned}
$$

を考えると、$E_n = \{0\} \cup \{1, \eta, \dots, \eta^{q^n - 2}\}$ゆえ$\mathrm{ev}_\eta$は全射である。$\mathbb{F}_q[T]$は無限集合で$E_n$は有限集合なので$\ker(\mathrm{ev}_\eta) \ne (0)$であり、<!--ref:finite-fields#lem-26-2|補題 {n}.2-->[補題 26.2](#lem-26-2)<!--/ref--> (3)からただ$1$つのモニック多項式$P_n(T) \in \mathbb{F}_q[T]$（$\deg P_n \ge 1$）によって$\ker(\mathrm{ev}_\eta) = (P_n(T))$と書ける。準同型定理（<!--ref:finite-fields#prop-26-1|命題 {n}.1-->[命題 26.1](#prop-26-1)<!--/ref--> (1)）より$\mathbb{F}_q[T]/(P_n(T)) \cong E_n$は体となるから、<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref--> (1)により$P_n(T)$は$\mathbb{F}_q[T]$の**既約多項式**であり、さらに両側の要素数を比較すると

$$
q^{\deg P_n} = \#\bigl(\mathbb{F}_q[T]/(P_n(T))\bigr) = \#E_n = q^n
$$

となる（$q \ge 2$ゆえ$q^d$は$d$に関して狭義単調増加）。よって$\deg P_n = n$であり、$\mathbb{F}_q[T]$における次数$n$のモニック既約多項式の存在が一切の循環なしに証明された。$\blacksquare$

定理 26.2 の中身を自分の手で触って確かめるため、一貫した例である$\mathbb{F}_4$と、初学者が陥りやすい落とし穴を見せてくれる$\mathbb{F}_9$の$2$つの例を具体的に計算してみよう。

**具体例 1（$\mathbb{F}_4$における定理 26.2 の全ステップ確認）**
<!--ref:finite-fields#sec-26-4|§{n}.4-->[§26.4](#sec-26-4)<!--/ref-->で構成した$\mathbb{F}_4 = \mathbb{F}_2[T]/(T^2 + T + 1) = \{0, 1, \alpha, \alpha + 1\}$（$\alpha^2 = \alpha + 1$）について、$\mathbb{F}_4^\times = \{1, \alpha, \alpha + 1\}$は位数$3$の群である。$\alpha^1 = \alpha,\ \alpha^2 = \alpha + 1,\ \alpha^3 = 1$であるから$\operatorname{ord}(\alpha) = 3$、同様に$(\alpha + 1)^1 = \alpha + 1,\ (\alpha + 1)^2 = \alpha,\ (\alpha + 1)^3 = 1$ゆえ$\operatorname{ord}(\alpha + 1) = 3$であり、位数$3$の元が$\varphi(3) = 2$個、位数$1$の元（$1$）が$\varphi(1) = 1$個で、合計$2 + 1 = 3$となって補題 26.4 にぴったり一致している。さらに$\mathbb{F}_4[X]$の中で$X^4 - X$を因数分解すると（標数$2$では$-a = +a$）、

$$
\begin{aligned}
X^4 - X
&= X(X - 1)(X^2 + X + 1) \\
&= X(X - 1)(X - \alpha)(X - (\alpha + 1))
\end{aligned}
$$

となり、命題 26.2 (3)および定理 26.2 (2)の分解式$P(X) \mid (X^4 - X)$が具体的な式として目の前に現れる。

**具体例 2（重要な落とし穴：既約多項式の根であっても原始元とは限らない）**
次に素数$p = 3$、$r = 2$（$q = 9$）の例$\mathbb{F}_9$を見てみよう。$\mathbb{F}_3 = \{0, 1, 2\}$（$2 = -1$）の上で$P_1(T) = T^2 + 1$を考えると、$P_1(0) = 1,\ P_1(1) = 2,\ P_1(2) = 5 = 2 \ne 0$なので$P_1(T)$は$\mathbb{F}_3[T]$上の既約多項式である。したがって（ただし$\omega := T + (T^2 + 1)$、$\omega^2 = -1 = 2$とおく）

$$
\mathbb{F}_9 := \mathbb{F}_3[T]/(T^2 + 1) = \{a + b\omega : a, b \in \mathbb{F}_3\}
$$

は要素数$9$の体である。しかしここで**$\omega$が乗法群$\mathbb{F}_9^\times$（位数$8$）の原始元になると早合点してはいけない**！ 実際に$\omega$のべき乗を計算すると

$$
\begin{aligned}
\omega^1 &= \omega, \\
\omega^2 &= -1 = 2, \\
\omega^3 &= -\omega = 2\omega, \\
\omega^4 &= (-1)^2 = 1
\end{aligned}
$$

となって$4$乗で$1$に戻ってしまう（$\operatorname{ord}(\omega) = 4 < 8$）！ $\omega$の$\mathbb{F}_3$上の最小多項式$T^2 + 1$の根であっても、$\mathbb{F}_9^\times$全体の生成元（原始元）になるとは限らないのである。

では原始元はどれかといえば、$\gamma := 1 + \omega$のべき乗を計算してみると、

$$
\begin{aligned}
\gamma^1 &= 1 + \omega, \\
\gamma^2 &= 1 + 2\omega + \omega^2 = 2\omega, \\
\gamma^3 &= 2\omega(1 + \omega) = 1 + 2\omega, \\
\gamma^4 &= (\gamma^2)^2 = 4\omega^2 = -1 = 2, \\
\gamma^5 &= 2 + 2\omega, \\
\gamma^6 &= \omega, \\
\gamma^7 &= 2 + \omega, \\
\gamma^8 &= (\gamma^4)^2 = 1
\end{aligned}
$$

となり、$\gamma^4 = 2 \ne 1$かつ$\gamma^8 = 1$ゆえ$\operatorname{ord}(\gamma) = 8$（原始元）である！ この原始元$\gamma$が満たす最小多項式は$\gamma^2 + \gamma + 2 = (2\omega) + (1 + \omega) + 2 = 3 + 3\omega = 0$ゆえ$P_2(T) = T^2 + T + 2 \in \mathbb{F}_3[T]$であり、定理 26.2 (2)の証明通り$\mathbb{F}_3[T]/(T^2 + T + 2) \xrightarrow{\sim} \mathbb{F}_3[T]/(T^2 + 1)$（$T \mapsto 1 + \omega$、あるいは別の根$1 + 2\omega$へ送る写像）という体同型を与える<!--mn:mn-26-17-->。すなわち定理 26.2 (3)の「同型を除き一意」とは、「体としての構造が$1$通り」という意味であって、「$\mathbb{F}_p$上の次数$r$既約多項式が$1$個しかない」とか「同型写像が$1$通りしかない」という意味ではない点にも注意しよう（演習<!--ex:finite-fields#exr-26-3|問題 {n}.3-->[問題 26.3](../exercises/ex26.md#exr-26-3)<!--/ex-->で$\mathbb{F}_9^\times$の$\varphi(8) = 4$個の原始元をすべて求める）。

::: margin mn-26-17 | 落とし穴の整理 | 同型を除き一意
$\mathbb{F}_9$のように、次数$2$のモニック既約多項式自体は$\mathbb{F}_3[T]$に$3$個（$T^2 + 1$, $T^2 + T + 2$, $T^2 + 2T + 2$）存在します。どれを法として選んでも得られる体はすべて$\mathbb{F}_9$に同型になりますが、$T^2 + 1$の根は乗法位数$4$であるのに対し、$T^2 + T + 2$や$T^2 + 2T + 2$の根は乗法位数$8$の原始元になります。また$\mathbb{F}_9$から$\mathbb{F}_9$自身への体同型も恒等写像だけでなく$\omega \mapsto -\omega$が存在します（こうした体の対称性の構造こそが<!--ch:frobenius-function-field-->[第27章](./ch27-frobenius-and-polynomial-zeta.md)<!--/ch-->のフロベニウス写像によって統一的に解明されます）。
:::

<a id="fig-26-02"></a>
::: figure fig-26-02 対話型図解 26.2：有限体$\mathbb{F}_q$の乗法群$\mathbb{F}_q^\times$の巡回構造——元の位数・べき乗軌道と原始元
$\mathbb{F}_4, \mathbb{F}_5, \mathbb{F}_7, \mathbb{F}_8, \mathbb{F}_9$（既定）から有限体を選び、円周上の頂点・元の選択メニュー・位数別棒グラフのフィルタを組み合わせて、選択した元$\beta \in \mathbb{F}_q^\times$のべき乗軌道$1 \to \beta \to \beta^2 \to \cdots \to \beta^k$をステップ$k$のスライダーやボタンで追跡できる。あわせて各約数$d \mid (q - 1)$ごとの位数別個数$N_{\mathbb{F}_q^\times}(d) = \varphi(d)$と$\beta$の$\mathbb{F}_p$上の最小多項式を表示し、$\mathbb{F}_9$ではワンクリックで$\omega$（位数$4$）と$1 + \omega$（位数$8$の原始元）を比較できる（なお本図解は小位数の具体例における確認用であり、補題 26.4 および定理 26.2 の一般証明を代替するものではない）。
:::

::: tip ここを覚えておこう（後の章への伏線）：有限体と多項式環が次の世界を動かす
本章で手に入れた$4$つの事実が、そのまま第IV部・第V部のエンジンになります。

1. **$\mathbb{F}_q[T]$の一意分解（<!--ref:finite-fields#thm-26-1|定理 {n}.1-->[定理 26.1](#thm-26-1)<!--/ref-->）**
   整数$\mathbb{Z}$の算術の基本定理が<!--ch:zeta-euler-->[第3章](./ch03-zeta-and-euler-product.md)<!--/ch-->のオイラー積（<!--ref:zeta-euler#thm-3-3|定理 {n}.3-->[定理 3.3](./ch03-zeta-and-euler-product.md#thm-3-3)<!--/ref-->）を生んだのとまったく同じ仕組みで、<!--ch:frobenius-function-field-->[第27章](./ch27-frobenius-and-polynomial-zeta.md)<!--/ch-->では$\mathbb{F}_q[T]$のモニック多項式に対するゼータ関数をオイラー積に分解し、次数$d$の既約多項式の個数公式を一撃で導きます。
2. **標数$p$の$p$乗公式（<!--ref:finite-fields#lem-26-3|補題 {n}.3-->[補題 26.3](#lem-26-3)<!--/ref--> (3)）**
   $(x + y)^p = x^p + y^p$は、<!--ch:frobenius-function-field-->[第27章](./ch27-frobenius-and-polynomial-zeta.md)<!--/ch-->で**フロベニウス自己準同型**$\mathrm{Frob}_p(x) := x^p$として定式化され、数体$\mathbb{Q}$には存在しない「関数体特有の対称性」となって<!--ch:congruence-zeta..stepanov-->[第28章](./ch28-congruence-zeta-and-weil-rh.md)〜[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->の曲線版リーマン予想の証明を駆動します。
3. **乗法群$\mathbb{F}_q^\times$の巡回性（<!--ref:finite-fields#thm-26-2|定理 {n}.2-->[定理 26.2](#thm-26-2)<!--/ref--> (2)）**
   奇素数べき$q$の$\mathbb{F}_q^\times$が巡回群であることから、$x \mapsto x^{(q - 1)/2} \in \{\pm 1\}$が平方元を見分ける**二次指標**$\chi_2$となり、<!--ch:hasse-derivatives..stepanov-->[第29章](./ch29-character-sums-and-hasse-derivatives.md)〜[第30章](./ch30-stepanov-method-proof.md)<!--/ch-->で曲線$y^2 = f(x)$の有理点個数を数える直接の道具になります（また<!--ch:dirichlet-characters-->[第32章](./ch32-dirichlet-characters-and-l-functions.md)<!--/ch-->の指標理論とも合流します）。
4. **既約法と可約法の分岐（<!--ref:finite-fields#fig-26-01|対話型図解 {n}.1-->[対話型図解 26.1](#fig-26-01)<!--/ref-->）**
   多項式$f(T)$を法とする商環$\mathbb{F}_p[T]/(f(T))$が「体」として残る（不活性）か、異なる既約因子の積により直積へ分解する（分解）か、あるいは重複因子によって零でない冪零元を生じる（分岐）かという現象は、<!--ch:number-fields-->[第35章](../outline.md#ch-number-fields)<!--/ch-->で素数$p$が数体の整数環$\mathcal{O}_K$において不活性・分解・分岐する現象の鏡像です。
:::

---

<a id="sec-26-8"></a>
## §26.8 演習問題

多項式環の既約分解、ユークリッドの互除法による逆元計算と可約商環の零因子解析、有限整域の体性・中国剰余定理・既約多項式の無限性、$\mathbb{F}_9$の原始元と有限体版ウィルソンの定理、そして奇素数べき$\mathbb{F}_q$における平方元判定（オイラーの規準）までを自分の手で確かめよう。解答は[演習問題ページ](../exercises/ex26.md)の各問下の折りたたみ欄を参照せよ。

1. **問題 26.1（計算・構成｜★★☆）**
   $\mathbb{F}_2[T]$における$1$次〜$3$次のモニック多項式$14$個（定数$1$を除く）の既約分解と$4$次多項式$T^4 + T^2 + 1$の反例を確認し、$\mathbb{F}_8 := \mathbb{F}_2[T]/(T^3 + T + 1)$のべき乗表およびユークリッドの互除法による逆元計算を実行したうえで、可約な法の商環$\mathbb{F}_2[T]/(T^3 + 1)$の単元と零因子をすべて決定せよ（<!--ex:finite-fields#exr-26-1|問題 26.1-->[問題 26.1](../exercises/ex26.md#exr-26-1)<!--/ex-->）。
2. **問題 26.2（証明｜★★☆）**
   有限整域は必ず体になることの純集合論的証明、$\mathbb{F}[T]$における中国剰余定理$\mathbb{F}[T]/(fg) \cong (\mathbb{F}[T]/(f)) \times (\mathbb{F}[T]/(g))$（$\gcd(f, g) = 1$）、およびユークリッド型の構成$P_1 \cdots P_k + 1$によるモニック既約多項式の無限性を証明せよ（<!--ex:finite-fields#exr-26-2|問題 26.2-->[問題 26.2](../exercises/ex26.md#exr-26-2)<!--/ex-->）。
3. **問題 26.3（計算・証明｜★★★）**
   $\mathbb{F}_9 = \mathbb{F}_3[T]/(T^2 + 1)$において生成根$\omega$（位数$4$）と原始元$\gamma = 1 + \omega$（位数$8$）を比較して$\varphi(8) = 4$個の原始元および$\mathbb{F}_3[T]/(T^2 + T + 2) \xrightarrow{\sim} \mathbb{F}_9$の同型写像をすべて決定し、さらに有限体版ウィルソンの定理$\prod_{a \in \mathbb{F}_q^\times} a = -1$とべき乗和の直交消滅公式$\sum_{a \in \mathbb{F}_q^\times} a^k$を証明せよ（<!--ex:finite-fields#exr-26-3|問題 26.3-->[問題 26.3](../exercises/ex26.md#exr-26-3)<!--/ex-->）。
4. **問題 26.4（証明｜★★★）**
   任意の体$K$（無限体を含む）の乗法群$K^\times$の有限部分群$G$は巡回群になることを証明し、さらに奇素数べき$q$の有限体$\mathbb{F}_q$における平方元の個数と非零元$a \in \mathbb{F}_q^\times$に対する有限体版オイラーの規準$a^{(q - 1)/2} \in \{1, -1\}$、および奇素数$p$に対する$p \equiv 1 \pmod 4 \iff T^2 + 1$が$\mathbb{F}_p[T]$で可約となることを導け（<!--ex:finite-fields#exr-26-4|問題 26.4-->[問題 26.4](../exercises/ex26.md#exr-26-4)<!--/ex-->）。

---

<a id="col-26-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ガロアの「虚の根」と有限体の誕生（1830年）
#### 1. 合同式の「虚の根」――1830年のガロア論文

素数$p$を法とする整数の合同計算$a \equiv b \pmod p$や原始根の存在は、1801年に**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）が『算術研究』（*Disquisitiones Arithmeticae*）で体系化していた。しかし「素数ではない位数$p^r$（$r \ge 2$）の加減乗除が閉じた有限の数の体系」を明確な形で公表したのは、フランスの数学者**エヴァリスト・ガロア**（Évariste Galois、1811年生—1832年没）である。

1830年6月に刊行された論文『数論について』（*« Sur la théorie des nombres »*, [`[Gal1830]`](../references/bibliography.md#bib-gal1830)）の中で、ガロアは素数$p$を法とする合同方程式$F(x) \equiv 0 \pmod p$（ただし$F(x)$は$\bmod\,p$で因数分解できない既約な$\nu$次多項式）を考えた。実数上で解を持たない$x^2 + 1 = 0$に対して「虚数単位$i$」を記号として導入したのと同じ精神で、ガロアはこの合同方程式が$\bmod\,p$に整数の解を持たないときにも、形式的な「**虚の根**（racine imaginaire）」を記号$i$とおいて計算することを提案したのである。

すると各係数$a_k \in \{0, 1, \dots, p - 1\}$に対する

$$
a_0 + a_1 i + a_2 i^2 + \cdots + a_{\nu - 1} i^{\nu - 1}
$$

の形の表現がちょうど$p^\nu$個現れ、四則演算が完全に閉じること、すべての元が方程式$x^{p^\nu} = x$を満たすこと、そして$0$を除く$p^\nu - 1$個の元がある$1$つの原始元を選べばそのべき乗としてすべて生成されること（<!--ref:finite-fields#lem-26-4|§{n}.6 補題 {n}.4-->[§26.6 補題 26.4](#lem-26-4)<!--/ref-->と<!--ref:finite-fields#thm-26-2|§{n}.7 定理 {n}.2-->[§26.7 定理 26.2](#thm-26-2)<!--/ref-->に相当する基本構造）が、ガロアの短い論文の中で見抜かれた。

#### 2. 具体表現から抽象「有限体」の公理的一意性へ（1893年〜1896年）

ガロアの1830年論文は、あらかじめ既約多項式$F$を$1$つ仮定した「具体的な記号表現」として構成されていた。その後19世紀後半に**リヒャルト・デデキント**（Richard Dedekind）や**ハインリッヒ・ヴェーバー**（Heinrich Weber）らによって「体」の抽象公理が整備されると、今度は逆向きの問い――「多項式の剰余環として作られたものとは限らない、**任意の**有限個の元を持つ抽象的な体はすべて素数べき位数$p^r$を持ち、ガロアが構成した体系と同型になるのか」――が問題となった。

この問いに明快な決着をつけたのが、アメリカの数学者**イライアキム・ヘイスティングス・ムーア**（Eliakim Hastings Moore）である。ムーアは1893年のシカゴ万博国際数学会議でこの一意性定理を主張し、1896年刊の改訂版講演録（[`[Moore1896]`](../references/bibliography.md#bib-moore1896)）で証明を与えて、公理的に定義された任意の有限体が必ず素数べきの位数$p^r$を持ち、同じ位数に対して同型を除きただ$1$つであることを示し、これをガロアに因んで**ガロア体**（Galois field, $\mathrm{GF}(p^r)$）と名付けた。

現代の教科書では、<!--ref:finite-fields#sec-26-5|§{n}.5-->[§26.5](#sec-26-5)<!--/ref-->〜<!--ref:finite-fields#sec-26-7|§{n}.7-->[§26.7](#sec-26-7)<!--/ref-->で辿ったように「分解体の逐次構成＋形式微分＋素数標数の$p$乗公式」と「乗法群の巡回性」を組み合わせて存在・一意性・任意次数の既約多項式の存在を一度に証明する流儀が標準となっている。こうして1830年に誕生した有限体の小宇宙は、20世紀に入って**エミール・アルティン**（Emil Artin）や**アンドレ・ヴェイユ**（André Weil）によって整数論の「平行世界」の舞台へと引き上げられ、次章以降の合同ゼータ関数とステパノフ法（[`[IK04]`](../references/bibliography.md#bib-ik04)）を生み出す母胎となったのである。
:::
