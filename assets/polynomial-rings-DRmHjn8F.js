import{Q as $}from"./FiniteFieldFigures-BPE0jo7u.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";import"./PartThreePlot-DpGwYOsV.js";const b=`# 第<!--chnum:polynomial-rings-->32<!--/chnum-->章 環・イデアルと多項式環の一意分解——素体$\\mathbb{F}_p$から$4$元体$\\mathbb{F}_4$へ

<!--ch:pnt..zero-free-classical-wall-->[第30章](./ch30-pnt-and-classical-wall.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で私たちは、三角多項式の非負性$3 + 4\\cos\\theta + \\cos 2\\theta \\ge 0$とゼータ関数の部分分数展開を結びつけることで、<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->以来の宿題であった**素数定理**（<!--ref:pnt#thm-30-2|第{n}章 定理 {n}.2-->[第30章 定理 30.2](./ch30-pnt-and-classical-wall.md#thm-30-2)<!--/ref-->）を無条件で証明した。しかし同時に、同じ枠組みのままでは無零点領域の幅が$\\frac{c_0}{\\log(\\lvert t\\rvert + 2)}$へと縮み、臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$はおろか固定幅の帯$\\operatorname{Re}(s) > 1 - \\varepsilon_0$にさえ届かないという**古典的手法の壁**（<!--ref:zero-free-classical-wall#sec-31-2|第{n}章 §{n}.2-->[第31章 §31.2](./ch31-zero-free-equivalence-and-classical-wall.md#sec-31-2)<!--/ref-->）にも直面した。

そこでここからは**第VI部「有限体で素数を数え直す」**（<!--ch:polynomial-rings..frobenius-function-field-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）へ入り、整数の世界を一歩離れて「素数」「オイラー積」「平方根誤差」を自分の手で構成して確かめられる近い舞台へ移ろう。整数環$\\mathbb{Z}$とよく似た分解法則を持ちながら、有限個の元で四則演算が閉じる**有限体**と、その上の多項式環$\\mathbb{F}_q[T]$の世界である。この舞台で既約多項式を数え直したうえで、続く**第VII部「曲線で平方根誤差を作る」**（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）では、奇標数の有限体上で無平方な非定数多項式$f(x)$が定める二重被覆曲線$y^2 = f(x)$の滑らかな射影モデルを扱い、ステパノフ法で有理点個数の平方根誤差を初等的に示す段階と、<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->で合同ゼータ関数の有理性・関数等式を既知として零点の位置へ移る段階を分けて辿る。もちろんこの類似から整数のリーマン予想を結論できるわけではなく、整数へそのまま移せない理由まで<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で確かめる。

では、その平行世界の入口となる有限個の元からなる体とは、そもそもどうやって作るのだろうか。素数$p$を法とする剰余の算数$\\mathbb{Z}/p\\mathbb{Z}$を作れば、要素数$2, 3, 5, 7, \\dots$の四則演算が閉じた世界が得られる。ところが「$4$個の元からなる四則演算の世界」を作ろうとして$4$で割った余り$\\mathbb{Z}/4\\mathbb{Z}$を考えると、$\\overline{2} \\cdot \\overline{2} = \\overline{0}$となって$\\overline{0}$以外の数$\\overline{2}$で割ることができなくなる。**$4$個の元からなる体（$0$以外のすべての元で割れる数の体系）は本当に作れるのだろうか。そのためには「$4$で割った余り」を何に置き換えればよいのか。**

実数$\\mathbb{R}$では解けない方程式$X^2 + 1 = 0$の解$i$を付け足して複素数$\\mathbb{C}$を作ったのと同じ発想で、$\\mathbb{F}_2$上で根を持たない多項式$T^2 + T + 1$の根を付け足すと、要素数$4$の体$\\mathbb{F}_4$が誕生する。本章では抽象代数学を未習の読者を想定し、**環とイデアル**（<!--ref:polynomial-rings#sec-32-1|§{n}.1-->[§32.1](#sec-32-1)<!--/ref-->）および**準同型定理・分数体・極大イデアルと有限整域の体性**（<!--ref:polynomial-rings#sec-32-2|§{n}.2-->[§32.2](#sec-32-2)<!--/ref-->）を最小の公理から立ち上げ、続いて多項式環$\\mathbb{F}[T]$の**割り算・根・ユークリッドの互除法**（<!--ref:polynomial-rings#sec-32-3|§{n}.3-->[§32.3](#sec-32-3)<!--/ref-->）から**既約性と一意分解**（<!--ref:polynomial-rings#sec-32-4|§{n}.4-->[§32.4](#sec-32-4)<!--/ref-->）、そして**$4$元体$\\mathbb{F}_4$の明示的構成と可約商環の対比**（<!--ref:polynomial-rings#sec-32-5|§{n}.5-->[§32.5](#sec-32-5)<!--/ref-->）までをやり切る（章が長いため、基礎の一般論を閉じる<!--ref:polynomial-rings#sec-32-2|§{n}.2-->[§32.2](#sec-32-2)<!--/ref-->末尾に自然な中断・再開地点を設けている）。一般の素数べき位数の有限体が存在するか、同じ位数に対して同型を除いて一意かという問いは、次章（<!--ch:finite-fields-->[第33章](./ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->）で引き取る。

---

<a id="sec-32-1"></a>
## §32.1 環とイデアル

::: prereq
### 整数の整除 | <!--ref:arithmetic-abel#def-2-1|第{n}章 §{n}.1 定義 {n}.1-->[第2章 §2.1 定義 2.1](./ch02-arithmetic-and-abel-summation.md#def-2-1)<!--/ref-->
整数$a \\in \\mathbb{Z}$と自然数$d \\in \\mathbb{N}$に対する整除$d \\mid a$の定義（$a = dk$となる整数$k \\in \\mathbb{Z}$の存在）。
:::

有限個の元からなる数の体系をゼロから作る前に、私たちがすでに知っている身近な実験場――整数の剰余計算――を観察してみよう。整数全体の集合$\\mathbb{Z}$に、ある正整数$n \\ge 2$を法とする合同関係$a \\equiv b \\pmod n$（すなわち$n \\mid (a - b)$）を入れ、余りが等しい整数同士を$1$つのグループ$\\overline{a} := \\{a + kn : k \\in \\mathbb{Z}\\}$にまとめると、$n$個の元$\\{\\overline{0}, \\overline{1}, \\dots, \\overline{n - 1}\\}$からなる集合$\\mathbb{Z}/n\\mathbb{Z}$が得られる。ここで足し算を$\\overline{a} + \\overline{b} := \\overline{a + b}$、掛け算を$\\overline{a} \\cdot \\overline{b} := \\overline{ab}$と定めると、$n = 5$のときと$n = 4, 6$のときで決定的な違いが現れる。

まず$n = 5$の$\\mathbb{Z}/5\\mathbb{Z} = \\{\\overline{0}, \\overline{1}, \\overline{2}, \\overline{3}, \\overline{4}\\}$で$0$以外の元の掛け算を計算してみると、

$$
\\begin{aligned}
\\overline{1}\\cdot\\overline{1} &= \\overline{1}, \\\\
\\overline{2}\\cdot\\overline{3} &= \\overline{6} = \\overline{1}, \\\\
\\overline{3}\\cdot\\overline{2} &= \\overline{1}, \\\\
\\overline{4}\\cdot\\overline{4} &= \\overline{16} = \\overline{1}
\\end{aligned}
$$

となり、$\\overline{0}$以外のすべての元に「掛けると$\\overline{1}$になる逆元」が存在する。したがって$\\mathbb{Z}/5\\mathbb{Z}$の内部だけで、$0$での割り算を除く四則演算が閉じている。では$n = 4$や$n = 6$ではどうだろうか。$\\mathbb{Z}/4\\mathbb{Z}$では

$$
\\overline{2}\\cdot\\overline{2} = \\overline{4} = \\overline{0}
$$

となり、$0$でない元同士を掛けたのに結果が$\\overline{0}$に潰れてしまう。もし$\\overline{2}$に逆元$u$があったとすれば、

$$
\\begin{aligned}
\\overline{2}
&= \\overline{1}\\cdot\\overline{2} = (u\\cdot\\overline{2})\\cdot\\overline{2} \\\\
&= u\\cdot(\\overline{2}\\cdot\\overline{2}) = u\\cdot\\overline{0} = \\overline{0}
\\end{aligned}
$$

という矛盾が生じるから、$\\overline{2}$では割れない。同様に$\\mathbb{Z}/6\\mathbb{Z}$でも$\\overline{2}\\cdot\\overline{3} = \\overline{6} = \\overline{0}$が起き、$\\overline{2}, \\overline{3}, \\overline{4}$には逆元が存在しない。

この違いの本質を一般の舞台で捉え、さらに「整数」だけでなく「多項式」にも同じ理論を適用できるようにするため、まずは足し算と掛け算が備わった代数構造の言葉――**環**（ring）、**整域**（integral domain）、**体**（field）――を厳密に定めよう。

<a id="def-32-1"></a>
> **定義 32.1（可換環・単元・零因子・整域・体・環準同型）**
> 集合$R$に$2$つの二項演算（加法$+$と乗法$\\cdot$）および$2$つの特別な元$0_R, 1_R \\in R$が備わり、任意の$a, b, c \\in R$に対して次の公理をすべて満たすとき、組$(R, +, \\cdot, 0_R, 1_R)$（文脈が明らかなときは単に$R$と書く）を**単位的可換環**（commutative ring with unity）、あるいは本章では略して可換環という<!--mn:mn-32-1-->。
>
> ::: margin mn-32-1 | 記号と用語の約束 | 本章では略して可換環という
> 一般の代数学では乗法が可換でない非可換環（行列環$M_2(\\mathbb{R})$など）や$1_R$を持たない擬環（偶数全体$2\\mathbb{Z}$など）も扱いますが、本書では多項式環や数体の整数環など乗法が可換で単位元$1_R$を持つ環しか登場しないため、単に「可換環」または「環」と呼ぶときは常に単位元$1_R$をもつ可換環を指します。また$0_R, 1_R$は文脈が明らかなときは単に$0, 1$と略記します。
> :::
>
> 1. **加法の結合律・交換律・単位元・逆元**
>    $(a + b) + c = a + (b + c)$、$a + b = b + a$、$a + 0_R = a$が成り立ち、各$a \\in R$に対して$a + (-a) = 0_R$を満たす加法逆元$-a \\in R$が存在する（差を$b - a := b + (-a)$と定める）。
> 2. **乗法の結合律・交換律・単位元**
>    $(ab)c = a(bc)$、$ab = ba$、$a\\cdot 1_R = a$が成り立つ（乗法記号$\\cdot$は適宜省略して$ab$と記す）。
> 3. **分配律**
>    $a(b + c) = ab + ac$および$(a + b)c = ac + bc$が成り立つ。
>
> 可換環$R$について、次の概念を定める。
>
> - **零環と非自明環**
>   $1_R = 0_R$となる可換環は$R = \\{0_R\\}$の$1$元のみからなる**零環**（zero ring）に限られる。これに対して$1_R \\ne 0_R$を満たす可換環を非自明環という。
> - **単元と単元群**
>   元$u \\in R$に対して$uv = 1_R$を満たす元$v \\in R$が存在するとき、$u$を$R$の**単元**（unit、または**可逆元** invertible element）という。存在すれば$v$はただ$1$つに定まり（実際$uv = 1_R = uw$なら$v = v(uw) = (vu)w = 1_R w = w$）、これを$u^{-1}$と記す。$R$の単元全体の集合を$R^\\times$と書く（乗法について閉じ、単位元$1_R$と逆元を持つため乗法群をなす）。
> - **零因子**
>   $a \\in R \\setminus \\{0_R\\}$に対して$ab = 0_R$を満たす$b \\in R \\setminus \\{0_R\\}$が存在するとき、$a$を**零因子**（zero divisor）という。
> - **整域**
>   $1_R \\ne 0_R$であり、かつ$R$が零因子を持たないとき（すなわち任意の$a, b \\in R$について$ab = 0_R \\implies a = 0_R \\text{ または } b = 0_R$が成り立つとき）、$R$を**整域**（integral domain）という。
> - **体**
>   $1_R \\ne 0_R$であり、かつ$0_R$以外のすべての元が単元であるとき（すなわち$R^\\times = R \\setminus \\{0_R\\}$のとき）、$R$を**体**（field）という。
> - **部分環・部分体・環準同型**
>   $R$の部分集合$S \\subseteq R$が$0_R, 1_R \\in S$を含み、かつ$S$の元の和・差・積について閉じているとき、$S$を$R$の**部分環**（subring）という。さらに$S$自体が体であるとき、$S$を$R$の**部分体**（subfield）という。
>   また$2$つの可換環$R, S$の間の写像$\\varphi\\colon R \\to S$が、すべての$a, b \\in R$に対して
>
>   $$
>   \\begin{aligned}
>   \\varphi(a + b) &= \\varphi(a) + \\varphi(b), \\\\
>   \\varphi(ab) &= \\varphi(a)\\varphi(b), \\\\
>   \\varphi(1_R) &= 1_S
>   \\end{aligned}
>   $$
>
>   を満たすとき、$\\varphi$を**環準同型**（ring homomorphism）という。全単射である環準同型を**環同型**（ring isomorphism、特に体同士のときは**体同型** field isomorphism）といい、$R$と$S$の間に環同型が存在するとき$R \\cong S$と書く。

定義 32.1の公理から直ちに従う基本法則を、最初の一歩として確認しておこう。

1. **加法単位元・逆元の一意性と$0_R\\cdot a = 0_R$**
   加法単位元は$0_R' = 0_R' + 0_R = 0_R$より一意であり、$a$の加法逆元も$x = x + (a + y) = (x + a) + y = y$より一意である。さらに分配律より$0_R\\cdot a = (0_R + 0_R)a = 0_R\\cdot a + 0_R\\cdot a$であるから、両辺に$-(0_R\\cdot a)$を加えて$0_R\\cdot a = 0_R$を得る。ここから特に$1_R = 0_R$のとき任意の$a \\in R$で$a = a\\cdot 1_R = a\\cdot 0_R = 0_R$となるため、零環は$\\{0_R\\}$に限られる。
2. **符号の法則と環準同型の基本性質**
   $a + (-1_R)a = (1_R + (-1_R))a = 0_R\\cdot a = 0_R$より$(-1_R)a = -a$、よって$(-a)(-b) = (-1_R)^2 ab = ab$が成り立つ。また環準同型$\\varphi\\colon R \\to S$では$\\varphi(0_R) = \\varphi(0_R + 0_R) = \\varphi(0_R) + \\varphi(0_R)$から$\\varphi(0_R) = 0_S$、続いて$\\varphi(-a) = -\\varphi(a)$、$\\varphi(a - b) = \\varphi(a) - \\varphi(b)$が従う。もし$\\varphi$が環同型なら、逆写像$\\varphi^{-1}\\colon S \\to R$もまた環同型になることは$\\varphi\\bigl(\\varphi^{-1}(x + y)\\bigr) = x + y = \\varphi\\bigl(\\varphi^{-1}(x) + \\varphi^{-1}(y)\\bigr)$と単射性から確かめられる。
3. **なぜ$\\varphi(1_R) = 1_S$を環準同型の条件に入れるのか**
   もし$\\varphi(1_R) = 1_S$を課さないと、非自明環$S$（$1_S \\ne 0_S$）への零写像$x \\mapsto 0_S$や、$S_2$を非自明環とする直積環$S_1 \\times S_2$の片方への埋め込み$S_1 \\to S_1 \\times S_2$（$x \\mapsto (x, 0_{S_2})$）まで許されてしまう。$\\varphi(1_R) = 1_S$を課すことで、たとえば$u \\in R^\\times$の像$\\varphi(u)$が$\\varphi(u)\\varphi(u^{-1}) = \\varphi(1_R) = 1_S$より必ず$S^\\times$に入る、という単元群の保存が保証される。
4. **すべての体は整域であり、整域では簡約律が成り立つ**
   体$F$では$1_F \\ne 0_F$である。もし$a, b \\in F$が$ab = 0_F$かつ$a \\ne 0_F$を満たせば、$a \\in F^\\times$ゆえ$b = (a^{-1}a)b = a^{-1}(ab) = 0_F$となる。よって体は整域である。逆に任意の整域$R$では、$a \\ne 0_R$かつ$ab = ac$ならば$a(b - c) = 0_R$より$b - c = 0_R$、すなわち**乗法の簡約律**（cancellation law）$b = c$が成り立つ（また非自明環では零因子が単元になることはない）。

体から体への環準同型は強い剛性を持つ。体$K$から非自明環$S$（$1_S \\ne 0_S$）への環準同型$\\varphi\\colon K \\to S$が与えられたとする。もしある$a \\in K \\setminus \\{0_K\\}$に対して$\\varphi(a) = 0_S$となったなら、

$$
\\begin{aligned}
1_S &= \\varphi(1_K) = \\varphi(a\\cdot a^{-1}) \\\\
&= \\varphi(a)\\varphi(a^{-1}) = 0_S\\cdot\\varphi(a^{-1}) = 0_S
\\end{aligned}
$$

となり仮定$1_S \\ne 0_S$に矛盾する。したがって**体$K$から非自明環$S$への環準同型は必ず単射**であり、$\\varphi(K) \\subseteq S$は$K$と同型な$S$の部分体になる。

さて、有限体の構成に向けて、冒頭の$\\mathbb{Z}/5\\mathbb{Z}$のような「余りの環」を一般の可換環$R$上で構成しよう。整数の合同関係$a \\equiv b \\pmod 5$は「差$a - b$が$5$の倍数全体$I = 5\\mathbb{Z}$に入る」という条件にほかならない。同様に一般の可換環$R$において、「差$a' - a = x$と$b' - b = y$が同じ部分集合$I \\subseteq R$に入るとき、$0$とみなして折り畳んでも足し算・掛け算が壊れない条件」は何か。

まず同値関係と剰余類の加法・減法が代表元に依らず定まるため、$I$は$0_R$を含み和$x + y$と差$x - y$について閉じていなければならない。この前提のもとで、$a' = a + x,\\ b' = b + y$（$x, y \\in I$）と代表元を取り替えたときの積の差を計算すると、

$$
(a + x)(b + y) - ab = ay + bx + xy
$$

となる。$I$が$0_R$を含み加減に閉じる前提のもとで右辺が常に$I$に入るための必要十分条件こそが、**任意の$r \\in R$と$x \\in I$に対して$rx \\in I$が成り立つこと**（任意倍に対する閉性）なのである<!--mn:mn-32-2-->。実際、必要性は$a = y = 0_R,\\ b = r$とおいて$rx \\in I$から従い、十分性は$ay, bx, xy \\in I$の和$ay + bx + xy \\in I$より従う。この「吸い込み性」を持つ部分集合を**イデアル**と呼ぶ。

::: margin mn-32-2 | 定義の動機 | 任意倍に対する閉性
部分環（たとえば$\\mathbb{Q}$の中の$\\mathbb{Z}$）は自分自身の掛け算には閉じていますが、外側の元$r = \\frac{1}{2} \\in \\mathbb{Q}$を$x = 1 \\in \\mathbb{Z}$に掛けると$\\frac{1}{2} \\notin \\mathbb{Z}$となり外へはみ出してしまいます。そのため「$\\mathbb{Q}/\\mathbb{Z}$」には商環としての掛け算を定義できません（$a \\equiv a' \\pmod{\\mathbb{Z}}$から$\\frac{1}{2}a \\equiv \\frac{1}{2}a'$が成り立たないため）。剰余環$R/I$の乗法が良定義になるためには、単なる部分環ではなくイデアルの吸い込み条件$r \\in R,\\ x \\in I \\implies rx \\in I$が不可欠なのです。
:::

<a id="def-32-2"></a>
> **定義 32.2（イデアル・単項イデアル・剰余環・素イデアル・極大イデアル）**
> 可換環$R$の部分集合$I \\subseteq R$が次の$3$条件を満たすとき、$I$を$R$の**イデアル**（ideal）という。
>
> 1. $0_R \\in I$（空でない）。
> 2. 任意の$x, y \\in I$に対して$x - y \\in I$（加法・減法について閉じる；とくに$x + y = x - (0_R - y) \\in I$）。
> 3. 任意の$r \\in R$と$x \\in I$に対して$rx \\in I$（環$R$の乗法による吸収律）。
>
> イデアルに関して次の用語と演算を定める。
>
> - **単項イデアルとイデアルの和**
>   元$a \\in R$に対し、$(a) := aR := \\{ra : r \\in R\\}$は$a$を含む最小のイデアルであり、これを$a$で生成される**単項イデアル**（principal ideal）という（とくに$(0_R) = \\{0_R\\}$を零イデアル、$(1_R) = R$を単位イデアルという）。また$2$つのイデアル$I, J \\subseteq R$に対して和$I + J := \\{x + y : x \\in I,\\ y \\in J\\}$も$R$のイデアルであり、$I$と$J$をともに含む最小のイデアルとなる。とくに$I + aR = \\{x + ra : x \\in I,\\ r \\in R\\}$および$2$元が生成するイデアル$aR + bR = \\{ra + sb : r, s \\in R\\}$はイデアルである<!--mn:mn-32-3-->。
>
>   ::: margin mn-32-3 | 記号の注意 | $2$元が生成するイデアル
>   開区間$(a, b)$や最大公約数との混同を防ぐため、本章では$2$元$a, b$が生成するイデアルを$(a, b)$と書かず、$aR + bR$（あるいは多項式環では$f\\mathbb{F}[T] + g\\mathbb{F}[T]$）と記します。単項イデアルには文脈が明らかな場合に$(a)$または$(P(T))$を用います。
>   :::
>
> - **剰余環（商環）**
>   $R$のイデアル$I$に対し、関係$a \\sim b \\iff a - b \\in I$（$a \\equiv b \\pmod I$とも記す）は同値関係であり、同値類$a + I := \\{a + x : x \\in I\\}$全体の集合を$R/I$と書く。加法と乗法を
>
>   $$
>   \\begin{aligned}
>   (a + I) + (b + I) &:= (a + b) + I, \\\\
>   (a + I)(b + I) &:= ab + I
>   \\end{aligned}
>   $$
>
>   と定めると（下記の確認により代表元の選び方に依らず定まり）、$R/I$は零元$0_R + I = I$および乗法単位元$1_R + I$を持つ可換環になる。これを$R$の$I$による**剰余環**（quotient ring / residue ring）または**商環**という。
> - **素イデアルと極大イデアル**
>   $R$の真イデアル$I \\subsetneq R$（すなわち$I \\ne R$）について：
>   - 任意の$a, b \\in R$に対して$ab \\in I \\implies a \\in I \\text{ または } b \\in I$が成り立つとき、$I$を**素イデアル**（prime ideal）という。
>   - $I \\subseteq J \\subseteq R$を満たす$R$のイデアル$J$が$J = I$または$J = R$に限られるとき、$I$を**極大イデアル**（maximal ideal）という。

定義 32.2で述べた「剰余環$R/I$の演算が代表元の選び方に依らないこと（良定義性）」と「$I = R$の判定」をその場で確かめておこう。まず$a - a = 0_R \\in I$（反射律）、$a - b \\in I \\implies b - a = -(a - b) \\in I$（対称律）、$a - b \\in I$かつ$b - c \\in I \\implies a - c = (a - b) + (b - c) \\in I$（推移律）ゆえ、$\\sim$は$R$上の同値関係である。次に$a + I = a' + I$かつ$b + I = b' + I$とすると、$x := a' - a \\in I,\\ y := b' - b \\in I$とおけ、和の差$(a' + b') - (a + b) = x + y \\in I$と、直前で計算した積の差$a'b' - ab = ay + bx + xy \\in I$が定義 32.2 の条件 2・3 から従うため、$(a' + b') + I = (a + b) + I$かつ$a'b' + I = ab + I$と良定義性が確定する。結合律・交換律・分配律・単位元法則は$R$の法則からそのまま受け継がれ、自然な射影$\\pi\\colon R \\to R/I$（$\\pi(a) := a + I$）は$\\pi(1_R) = 1_R + I$を満たす全射環準同型である。またイデアル$I \\subseteq R$について、$1_R \\in I$ならば任意の$r \\in R$で$r = r\\cdot 1_R \\in I$となるから$I = R$である（より一般に$u \\in I \\cap R^\\times$なら$1_R = u^{-1}u \\in I \\implies I = R$）。したがって

$$
I \\ne R \\iff 1_R \\notin I \\iff 1_R + I \\ne 0_R + I
$$

（すなわち$R/I$が零環でないこと）が常に成り立つ。

---

<a id="sec-32-2"></a>
## §32.2 準同型・分数体と極大イデアル

::: prereq
### 素数とベズーの等式 | <!--ref:preface#def-1-1|{label} §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-preface.md#def-1-1)<!--/ref-->・<!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->
素数の定義、および$(a, b) \\ne (0, 0)$に対する整数$ax + by = \\gcd(a, b)$の成立（ベズーの等式）。

### 可換環・整域・体とイデアル・剰余環 | <!--ref:polynomial-rings#def-32-1|§{n}.1 定義 {n}.1-->[§32.1 定義 32.1](#def-32-1)<!--/ref-->・<!--ref:polynomial-rings#def-32-2|定義 {n}.2-->[定義 32.2](#def-32-2)<!--/ref-->
単位的可換環、単元、整域（乗法の簡約律）、体、環準同型、ならびにイデアル、剰余環$R/I$、素イデアル、極大イデアルの定義。
:::

ここで「環から別の環への写像（準同型）」の核と像を整理する**準同型定理**と、整域から分数の世界を作る**分数体**の構成をまとめて確立しよう。多項式環$\\mathbb{F}[T]$の商環として$4$元体$\\mathbb{F}_4$などの体を作るときも、$\\mathbb{F}[T]$を分数にして有理関数体$\\mathbb{F}(T)$を作るときも、この命題 32.1 がすべての計算を支える基礎になる。

<a id="prop-32-1"></a>
> **命題 32.1（環の準同型定理と整域の分数体$\\operatorname{Frac}(R)$の構成）**
> 1. **環の準同型定理（第一同型定理）**
>    可換環の間の環準同型$\\varphi\\colon R \\to S$に対して、その**核**（kernel）
>
>    $$
>    \\ker\\varphi := \\{a \\in R : \\varphi(a) = 0_S\\}
>    $$
>
>    は$R$のイデアルであり、その**像**（image）$\\operatorname{Im}\\varphi := \\{\\varphi(a) : a \\in R\\}$は$S$の部分環である。さらに写像
>
>    $$
>    \\begin{aligned}
>    \\overline{\\varphi}\\colon R/\\ker\\varphi &\\to \\operatorname{Im}\\varphi, \\\\
>    \\overline{\\varphi}(a + \\ker\\varphi) &:= \\varphi(a)
>    \\end{aligned}
>    $$
>
>    は良定義な環同型を与える（すなわち$R/\\ker\\varphi \\cong \\operatorname{Im}\\varphi$）。とくに$\\varphi$が全射であれば$R/\\ker\\varphi \\cong S$である。
> 2. **整域の分数体（商体）の構成**
>    任意の整域$R$に対して、直積集合$R \\times (R \\setminus \\{0_R\\})$上に二項関係$(a, b) \\sim (c, d) \\iff ad = bc$を定めると、これは同値関係になる。組$(a, b)$の同値類を分数$\\frac{a}{b}$と書き、同値類全体の集合を$\\operatorname{Frac}(R)$と記すとき、加法と乗法を
>
>    $$
>    \\begin{aligned}
>    \\frac{a}{b} + \\frac{c}{d} &:= \\frac{ad + bc}{bd}, \\\\
>    \\frac{a}{b} \\cdot \\frac{c}{d} &:= \\frac{ac}{bd}
>    \\end{aligned}
>    $$
>
>    と定めれば、これらは代表元の取り方に依らず良定義であり、$\\operatorname{Frac}(R)$は零元$\\frac{0_R}{1_R}$・乗法単位元$\\frac{1_R}{1_R}$を持つ体になる。この体を$R$の**分数体**（field of fractions）または**商体**（quotient field）という。さらに写像$\\iota\\colon R \\to \\operatorname{Frac}(R)$（$\\iota(a) := \\frac{a}{1_R}$）は単射環準同型であり、$R$は$\\operatorname{Frac}(R)$の部分環と同一視できる。

**証明.** **(1)** $\\varphi(0_R) = 0_S$より$0_R \\in \\ker\\varphi$である。$x, y \\in \\ker\\varphi$なら$\\varphi(x - y) = \\varphi(x) - \\varphi(y) = 0_S$ゆえ$x - y \\in \\ker\\varphi$、また$r \\in R,\\ x \\in \\ker\\varphi$なら$\\varphi(rx) = \\varphi(r)\\varphi(x) = \\varphi(r)\\cdot 0_S = 0_S$ゆえ$rx \\in \\ker\\varphi$である。よって$I := \\ker\\varphi$は$R$のイデアルである。$\\operatorname{Im}\\varphi$が$0_S = \\varphi(0_R),\\ 1_S = \\varphi(1_R)$を含み和・差・積に閉じることも環準同型の定義から従う。

写像$\\overline{\\varphi}$については、

$$
\\begin{aligned}
a + I = a' + I
&\\iff a - a' \\in I = \\ker\\varphi \\\\
&\\iff \\varphi(a) - \\varphi(a') = \\varphi(a - a') = 0_S \\\\
&\\iff \\varphi(a) = \\varphi(a')
\\end{aligned}
$$

が両方向に成り立つ。右向きの含意は$\\overline{\\varphi}$の良定義性を、左向きの含意は単射性を保証する。全射性は$\\operatorname{Im}\\varphi$の定義から明らかであり、$\\overline{\\varphi}$が加法・乗法と単位元$1_R + I \\mapsto \\varphi(1_R) = 1_S$を保つことも$\\varphi$の準同型性から従う。ゆえに$\\overline{\\varphi}$は環同型である。

**(2)** 整域$R$において$b, d, f \\in R \\setminus \\{0_R\\}$とする。$ab = ba$より$(a, b) \\sim (a, b)$、$ad = bc \\implies cb = da$より対称律が成り立つ。推移律を示すため$(a, b) \\sim (c, d)$かつ$(c, d) \\sim (e, f)$、すなわち$ad = bc$かつ$cf = de$と仮定する。$d$を掛けた$af$を調べると、

$$
d(af) = (ad)f = (bc)f = b(cf) = b(de) = d(be)
$$

となる。ここで$R$が整域であり、かつ分母$d \\ne 0_R$であることから、簡約律により両辺の$d$を約して$af = be$、すなわち$(a, b) \\sim (e, f)$が得られる<!--mn:mn-32-4-->。こうして$\\sim$は同値関係である。

::: margin mn-32-4 | 仮定を外した反例 | 簡約律により両辺の$d$を約して$af = be$
もし$R$が整域でないと（零因子があると）、分数の同値関係$\\sim$の推移律そのものが崩壊します！ たとえば$R = \\mathbb{Z}/6\\mathbb{Z}$で、非零元として$b, d, f \\in \\{\\overline{1}, \\overline{2}, \\overline{3}, \\overline{4}, \\overline{5}\\}$を許すと、$(\\overline{1}, \\overline{1}) \\sim (\\overline{2}, \\overline{2})$（$\\overline{1}\\cdot\\overline{2} = \\overline{1}\\cdot\\overline{2}$）かつ$(\\overline{2}, \\overline{2}) \\sim (\\overline{0}, \\overline{3})$（$\\overline{2}\\cdot\\overline{3} = \\overline{0} = \\overline{2}\\cdot\\overline{0}$）が成り立つにもかかわらず、$(\\overline{1}, \\overline{1}) \\not\\sim (\\overline{0}, \\overline{3})$（$\\overline{1}\\cdot\\overline{3} = \\overline{3} \\ne \\overline{0}$）となってしまいます。整域の簡約律が分数の世界の土台なのです。
:::

次に$b, d \\in R \\setminus \\{0_R\\}$のとき、$R$が整域ゆえ積$bd \\ne 0_R$である。代表元を$(a, b) \\sim (a', b')$（$ab' = a'b$）および$(c, d) \\sim (c', d')$（$cd' = c'd$）に取り替えると、

$$
\\begin{aligned}
(ad + bc)(b'd')
&= (ab')(dd') + (bb')(cd') \\\\
&= (a'b)(dd') + (bb')(c'd) \\\\
&= (a'd' + b'c')(bd), \\\\
(ac)(b'd')
&= (ab')(cd') = (a'b)(c'd) = (a'c')(bd)
\\end{aligned}
$$

が成り立つため、加法と乗法はともに同値類の代表元の選び方に依らず良定義である。

結合律・交換律は$R$の演算から直接従う。分配律も、$b \\ne 0_R$による分母・分子の共通因子$b$の約分（すなわち$(b(acf + ade), b(bdf)) \\sim (acf + ade, bdf)$）を用いれば、通分によって簡潔に確かめられる：

$$
\\begin{aligned}
\\frac{ac}{bd} + \\frac{ae}{bf}
&= \\frac{acbf + aebd}{b^2 df}
= \\frac{b(acf + ade)}{b(bdf)} \\\\
&= \\frac{acf + ade}{bdf}
= \\frac{a}{b}\\left(\\frac{c}{d} + \\frac{e}{f}\\right).
\\end{aligned}
$$

また$\\frac{a}{b} + \\frac{0_R}{1_R} = \\frac{a}{b}$、$\\frac{a}{b} + \\frac{-a}{b} = \\frac{0_R}{b^2} = \\frac{0_R}{1_R}$、および$\\frac{a}{b}\\cdot\\frac{1_R}{1_R} = \\frac{a}{b}$が成り立ち、さらに$1_R \\ne 0_R$より$\\frac{1_R}{1_R} \\ne \\frac{0_R}{1_R}$である。そして$\\frac{a}{b} \\ne \\frac{0_R}{1_R}$とは$a \\ne 0_R$のことにほかならないから、その元は逆元$\\frac{b}{a} \\in \\operatorname{Frac}(R)$を持ち、$\\frac{a}{b}\\cdot\\frac{b}{a} = \\frac{ab}{ba} = \\frac{1_R}{1_R}$となる。よって$\\operatorname{Frac}(R)$は体である。最後に$\\iota(a) = \\frac{a}{1_R}$は環準同型であり、$\\iota(a) = \\iota(b) \\iff a = b$より単射である。$\\blacksquare$

ここで初学者が混同しやすい**「商環（剰余環）$R/I$」と「分数体（商体）$\\operatorname{Frac}(R)$」の違い**を整理しておこう。どちらも商（quotient）に由来する名を持ち、自然な準同型写像はいずれも$R$を出発点とするが、前者は元を同一視する全射、後者は体へ埋め込む単射という異なる役割を持つ構成である。

- **商環（剰余環）$R/I$**は、$I$の元をすべて$0$とみなして同値類にまとめる操作であり、自然な準同型写像$\\pi\\colon R \\to R/I$（$a \\mapsto a + I$）は**全射**である。たとえば無限環$\\mathbb{Z}$を単項イデアル$(5) = 5\\mathbb{Z}$で割ると、元の個数が$5$個の体$\\mathbb{Z}/5\\mathbb{Z}$（直後の補題 32.1 で定める素体$\\mathbb{F}_5$）が得られる一方、$I = (4)$では零因子$\\overline{2}$が生じて体にならない。境界例として零イデアル$I = (0_R)$をとると$R/(0_R) \\cong R$となり、何も潰されない。
- **分数体（商体）$\\operatorname{Frac}(R)$**は、整域$R$をそのまま保ったまま、$0$以外の元の逆数$\\frac{1}{b}$を付け加えて体へ埋め込む操作であり、自然な準同型写像$\\iota\\colon R \\to \\operatorname{Frac}(R)$（$a \\mapsto \\frac{a}{1_R}$）は**単射**である。たとえば$\\operatorname{Frac}(\\mathbb{Z}) = \\mathbb{Q}$であり、体$\\mathbb{F}$上の多項式環$\\mathbb{F}[T]$の分数体$\\operatorname{Frac}(\\mathbb{F}[T])$は次節で導入する有理関数体$\\mathbb{F}(T)$になる。なお$R$がすでに体である場合はすべての非零元が逆元を持つため$\\iota\\colon R \\xrightarrow{\\sim} \\operatorname{Frac}(R)$は同型になる。

<a id="table-32-1"></a>

| 比較項目 | 商環（剰余環）$R/I$ | 分数体（商体）$\\operatorname{Frac}(R)$ |
| :--- | :--- | :--- |
| 必要な前提 | 任意の可換環$R$とイデアル$I \\subseteq R$ | 整域$R$（零因子なし・$1_R \\ne 0_R$） |
| 構成の仕組み | $a - b \\in I$の元を同一視する（$I$を$0$とみなす） | 分数$\\frac{a}{b}$（$b \\ne 0_R$）を付け加える |
| 自然な写像 | $\\pi\\colon R \\to R/I$（**全射**） | $\\iota\\colon R \\to \\operatorname{Frac}(R)$（**単射**） |
| 境界での挙動 | $I = (0_R)$なら$R/(0_R) \\cong R$ | $R$がすでに体なら$\\operatorname{Frac}(R) \\cong R$ |
| 必ず体になるか | 否（$I$が極大イデアルのときに限り体になる） | 常に体になる |
| $\\mathbb{Z}$での代表例 | $\\mathbb{Z}/5\\mathbb{Z} = \\mathbb{F}_5$（有限体）、$\\mathbb{Z}/4\\mathbb{Z}$（体でない） | $\\operatorname{Frac}(\\mathbb{Z}) = \\mathbb{Q}$（有理数体・無限体） |
| $\\mathbb{F}[T]$での例 | $\\mathbb{F}_2[T]/(T^2 + T + 1) = \\mathbb{F}_4$（$4$元体） | $\\operatorname{Frac}(\\mathbb{F}[T]) = \\mathbb{F}(T)$（有理関数体・無限体） |

商環$R/I$と分数体$\\operatorname{Frac}(R)$は互いに逆の操作ではない（$\\pi\\colon R \\to R/I$と$\\iota\\colon R \\to \\operatorname{Frac}(R)$はいずれも$R$からの写像であり、一方は$I$を$0$に潰す全射、他方は逆元を補って埋め込む単射という異なる役割を担う）。

この対比を頭に置いたうえで、商環$R/I$が「いつ整域になり、いつ体になるのか」をイデアル$I$の性質で特徴づける基本補題を証明しよう。あわせて**「有限個の元しか持たない整域は自動的に体になる」**という鋭い事実もここで示す。実際、無限整域$\\mathbb{Z}$では$2$倍写像$x \\mapsto 2x$は単射でも像$2\\mathbb{Z}$が$1$を含まず全射にならず、有限でも零因子をもつ$\\mathbb{Z}/4\\mathbb{Z}$では$\\overline{2}$倍写像が$\\overline{2}\\cdot\\overline{0} = \\overline{2}\\cdot\\overline{2} = \\overline{0}$と潰れて単射にならない。ところが$\\mathbb{Z}/5\\mathbb{Z}$のように「有限」かつ「零因子がない」の両方が揃うと、非零元倍は有限集合から自分自身への単射ゆえ自動的に全射となり、必ず$1$に届くからである。この補題は直後の素体$\\mathbb{F}_p$や$4$元体$\\mathbb{F}_4$だけでなく、後の第X部（<!--ch:prime-ideal-factorization-->[第53章](./ch53-ideals-and-prime-ideal-factorization.md)<!--/ch-->）で代数体の整数環の剰余体$\\mathcal{O}_K/\\mathfrak{p}$を扱う際にも直接の根拠になる。

<a id="lem-32-1"></a>
> **補題 32.1（剰余環の整域性・体性と素イデアル・極大イデアルの同値性、素体$\\mathbb{F}_p$と有限整域の体性）**
> 可換環$R$とそのイデアル$I \\subseteq R$について、次が成り立つ。
>
> 1. **整域性と素イデアル**
>    剰余環$R/I$が整域であるための必要十分条件は、$I$が$R$の素イデアルであることである。
> 2. **体性と極大イデアル**
>    剰余環$R/I$が体であるための必要十分条件は、$I$が$R$の極大イデアルであることである。とくに$R$のすべての極大イデアルは素イデアルである。
> 3. **整数剰余環と素体$\\mathbb{F}_p$**
>    $2$以上の整数$n \\ge 2$に対して、次の$3$つの条件は同値である：
>    (a) $\\mathbb{Z}/n\\mathbb{Z}$は体である。
>    (b) $\\mathbb{Z}/n\\mathbb{Z}$は整域である。
>    (c) $n$は素数である。
>    各素数$p \\in \\mathcal{P}$に対して体$\\mathbb{Z}/p\\mathbb{Z}$を$\\mathbb{F}_p$と記し、位数$p$の**素体**（prime field）という。
> 4. **有限整域の体性と有限剰余環をもつ素イデアル**
>    任意の有限整域$D$（$\\#D < \\infty$）は体である。とくに可換環$R$の素イデアル$I$について剰余環$R/I$が有限集合ならば、$R/I$は体であり、$I$は$R$の極大イデアルである。

**証明.** すでに確認した通り、$R/I$の乗法単位元$1_R + I$と零元$0_R + I = I$が等しくないこと（$1_R + I \\ne 0_R + I$）は$1_R \\notin I$すなわち$I \\ne R$と厳密に同値である。

**(1)** 「$R/I$が整域である」とは、$1_R + I \\ne 0_R + I$（すなわち$I \\ne R$）かつ「任意の$a, b \\in R$に対して$(a + I)(b + I) = 0_R + I \\implies a + I = 0_R + I \\text{ または } b + I = 0_R + I$」が成り立つことである。ここで$(a + I)(b + I) = ab + I = I \\iff ab \\in I$であり、$a + I = I \\iff a \\in I$であるから、後者の条件は「$ab \\in I \\implies a \\in I \\text{ または } b \\in I$」と言い換えられる。この後者の条件だけでは$I = R$を排除しないため、先の$I \\ne R$と合わせて、まさに$I$が素イデアルであることにほかならない。

**(2) [$\\Rightarrow$（$R/I$が体 $\\implies$ $I$が極大イデアル）]**
$R/I$が体であると仮定する。まず$1_R + I \\ne 0_R + I$ゆえ$I \\ne R$である。次に$I \\subsetneq J \\subseteq R$を満たす$R$のイデアル$J$を任意にとる。$I \\subsetneq J$より$a \\in J \\setminus I$となる元$a$が存在する。$a \\notin I$ゆえ$a + I \\ne 0_R + I$であるから、$R/I$が体であることにより$a + I$の乗法逆元$b + I \\in R/I$が存在して$(a + I)(b + I) = 1_R + I$、すなわち$1_R - ab \\in I$が成り立つ。ここで$I \\subseteq J$より$1_R - ab \\in J$であり、また$a \\in J$とイデアル$J$の吸収律より$ab \\in J$である。よって和

$$
1_R = (1_R - ab) + ab \\in J
$$

を得る。$1_R \\in J$であるから任意の$r \\in R$に対して$r = r\\cdot 1_R \\in J$となり、$J = R$が確定する。したがって$I$は$R$の極大イデアルである。

**[$\\Leftarrow$（$I$が極大イデアル $\\implies$ $R/I$が体）]**
$I$が$R$の極大イデアルであると仮定する。定義より$I \\ne R$であるから$1_R + I \\ne 0_R + I$である。$R/I$の任意の非零元$a + I \\ne 0_R + I$（すなわち$a \\in R \\setminus I$）をとる。このとき集合

$$
J := I + aR = \\{x + ra : x \\in I,\\ r \\in R\\}
$$

を考えると、定義 32.2より$J$は$R$のイデアルであり、$x \\in I$に対して$x = x + 0_R\\cdot a \\in J$かつ$a = 0_R + 1_R\\cdot a \\in J$である。$a \\notin I$ゆえ$I \\subsetneq J \\subseteq R$が成り立つから、$I$の極大性によって$J = R$でなければならない。したがって$1_R \\in J = I + aR$であり、ある$x \\in I$と$b \\in R$が存在して$1_R = x + ba$と書ける。すると$1_R - ab = x \\in I$であるから、$R/I$において

$$
(a + I)(b + I) = ab + I = 1_R + I
$$

が成り立つ。よってすべての非零元$a + I$が乗法逆元$b + I$を持ち、$R/I$は体である。最後に、体は常に整域であるから、(1)と(2)を合わせればすべての極大イデアルは素イデアルである<!--mn:mn-32-5-->。

::: margin mn-32-5 | 逆は一般には偽 | すべての極大イデアルは素イデアルである
整域$\\mathbb{Z}$の零イデアル$(0) = \\{0\\}$は$\\mathbb{Z}/(0) \\cong \\mathbb{Z}$が整域なので素イデアルですが、$\\mathbb{Z}$が体ではない（$(0) \\subsetneq (2) \\subsetneq \\mathbb{Z}$がある）ので極大イデアルではありません。また$2$変数多項式環$\\mathbb{Q}[X, Y]$では$(X)$は素イデアルですが$(X) \\subsetneq X\\mathbb{Q}[X, Y] + Y\\mathbb{Q}[X, Y] \\subsetneq \\mathbb{Q}[X, Y]$ゆえ極大ではありません。しかし後の<!--ref:polynomial-rings#sec-32-4|§{n}.4-->[§32.4](#sec-32-4)<!--/ref-->で見る$\\mathbb{F}[T]$では非零素イデアルがすべて極大イデアルになります。
:::

**(3)** $n \\ge 2$とする。**(a) $\\implies$ (b)**は「すべての体は整域である」ことから直ちに成り立つ。**(b) $\\implies$ (c)**：$\\mathbb{Z}/n\\mathbb{Z}$が整域であるとき、もし$n$が合成数で$n = ab$（$2 \\le a, b < n$）と分解されたなら、$\\overline{a} \\ne \\overline{0}$かつ$\\overline{b} \\ne \\overline{0}$であるにもかかわらず$\\overline{a}\\cdot\\overline{b} = \\overline{n} = \\overline{0}$となり整域性に反する。$n \\ge 2$ゆえ$n$は素数でなければならない。**(c) $\\implies$ (a)**：$n = p \\in \\mathcal{P}$を素数とする。$\\mathbb{Z}/p\\mathbb{Z} = \\mathbb{Z}/(p)$は$1 < p$ゆえ零環でなく（$\\overline{1} \\ne \\overline{0}$）、任意の非零元$\\overline{a} \\ne \\overline{0}$（すなわち$p \\nmid a$）に対して$\\gcd(a, p) = 1$が成り立つ。よって<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref--> (1)のベズーの等式より$ax + py = 1$を満たす整数$x, y \\in \\mathbb{Z}$が存在し、$\\mathbb{Z}/p\\mathbb{Z}$において$\\overline{a}\\cdot\\overline{x} = \\overline{ax} = \\overline{1 - py} = \\overline{1}$となる。したがって$\\mathbb{Z}/p\\mathbb{Z}$は体である（なお$\\mathbb{Z}/p\\mathbb{Z}$の整域性から下の(4)を使っても体性が従うし、$(p)$が極大イデアルであることを(2)で直接確かめてもよい）。

**(4)** $D$を有限整域とし、任意の非零元$a \\in D \\setminus \\{0_D\\}$をとる。左乗法写像$L_a\\colon D \\to D$を$L_a(x) := ax$で定める。もし$L_a(x) = L_a(y)$すなわち$ax = ay$ならば、$D$の整域性（乗法の簡約律）と$a \\ne 0_D$より$x = y$となるため、$L_a$は単射である。ところが$D$は有限集合であるから、鳩の巣原理により$D$から自分自身への単射$L_a$は必ず全単射、とくに全射でなければならない。よって$1_D \\in D$に対して$L_a(b) = 1_D$、すなわち$ab = 1_D$を満たす逆元$b \\in D$が存在する。$1_D \\ne 0_D$と合わせて$D$は体である。とくに可換環$R$の素イデアル$I$で$R/I$が有限集合ならば、(1)より$R/I$は有限整域となるため体であり、(2)より$I$は$R$の極大イデアルである。$\\blacksquare$

補題 32.1 (3)により、素数$p$ごとの有限体$\\mathbb{F}_p = \\mathbb{Z}/p\\mathbb{Z}$が手に入った。しかし$\\mathbb{Z}/n\\mathbb{Z}$で作れる有限体は素数位数の$\\mathbb{F}_p$に限られ、たとえば$n = 4$や$n = 6$の$\\mathbb{Z}/n\\mathbb{Z}$は零因子を持って体にならない。では、位数$4 = 2^2$や$8 = 2^3$や$9 = 3^2$といった**素数べき位数の有限体**はどうやって作るのか。その舞台こそが、後半で築く**多項式環$\\mathbb{F}[T]$**である。

ここで一息つく読者は、<!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](#lem-32-1)<!--/ref--> (2)の「$R/I$が体 $\\iff I$が極大イデアル」という判定法だけを携えて<!--ref:polynomial-rings#sec-32-3|§{n}.3-->[§32.3](#sec-32-3)<!--/ref-->から再開すればよい。次節からは割られる環$R$を整数$\\mathbb{Z}$から多項式環$\\mathbb{F}[T]$に切り替え、$4$元体$\\mathbb{F}_4$の構成へ向かう。

---

<a id="sec-32-3"></a>
## §32.3 多項式の割り算・根と互除法

::: prereq
### ユークリッドの補題と算術の基本定理 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-1|定理 {n}.1-->[定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
整数環$\\mathbb{Z}$における除法の原理・ベズーの等式・素因数分解の一意性。本節から次節にかけて、これと並行な理論を体上の多項式環$\\mathbb{F}[T]$へ築く。

### 可換環・分数体・極大イデアルと剰余環 | <!--ref:polynomial-rings#def-32-1|§{n}.1 定義 {n}.1-->[§32.1 定義 32.1](#def-32-1)<!--/ref-->・<!--ref:polynomial-rings#prop-32-1|§{n}.2 命題 {n}.1-->[§32.2 命題 32.1](#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](#lem-32-1)<!--/ref-->
可換環・イデアル・整域と分数体$\\operatorname{Frac}(R)$、および「$R/I$が体 $\\iff I$が$R$の極大イデアル」という特徴づけ。
:::

整数$\\mathbb{Z}$の世界に「$1$と自分自身以外に割れない素数$p$」があり、$\\mathbb{Z}/p\\mathbb{Z} = \\mathbb{F}_p$が体になったように、多項式の世界$\\mathbb{F}[T]$にも「それ以上分解できない既約多項式$P(T)$」があり、その商環$\\mathbb{F}[T]/(P(T))$をとることで新しい体――たとえば$\\mathbb{F}_4$――が生まれる。この美しい並行性を厳密な定理として確立するため、まずは多項式環そのものを「関数の式」ではなく「係数列の形式的代数」として曖昧さなく定義しよう。

<a id="def-32-3"></a>
> **定義 32.3（多項式環$\\mathbb{F}[T]$・次数・モニック多項式・既約多項式・素元）**
> 任意の体$\\mathbb{F}$を固定する。$0$以上の整数$k \\in \\mathbb{Z}_{\\ge 0}$で添字づけられた係数の列$(a_0, a_1, a_2, \\dots)$であって、有限個の$k$を除き$a_k = 0_{\\mathbb{F}}$となるもの全体の集合を、不定元$T$を用いた**$1$変数多項式環**（polynomial ring）と呼び$\\mathbb{F}[T]$と記す。元$f(T) = \\sum_{k=0}^\\infty a_k T^k$（有限個の非零項の和として$f(T) = a_0 + a_1 T + \\cdots + a_n T^n$と書く）と$g(T) = \\sum_{k=0}^\\infty b_k T^k$に対して、相等・加法・乗法を次のように定める：
>
> 1. **形式的相等**
>    $f(T) = g(T) \\iff \\text{すべての } k \\in \\mathbb{Z}_{\\ge 0} \\text{ について } a_k = b_k$。
> 2. **加法と乗法**
>    $$
>    \\begin{aligned}
>    f(T) + g(T) &:= \\sum_{k=0}^\\infty (a_k + b_k)T^k, \\\\
>    f(T) g(T) &:= \\sum_{k=0}^\\infty \\left(\\sum_{i + j = k} a_i b_j\\right)T^k.
>    \\end{aligned}
>    $$
>
> これにより$\\mathbb{F}[T]$は零元$0 = 0_{\\mathbb{F}}$・単位元$1 = 1_{\\mathbb{F}}$を持つ可換環となり、定数多項式$c \\mapsto c T^0$によって$\\mathbb{F}$を部分環として含む。さらに$\\mathbb{F}[T]$の元に対して次の概念を定める。
>
> - **次数・最高次係数・モニック多項式**
>   $f(T) \\ne 0$のとき、$a_n \\ne 0_{\\mathbb{F}}$となる最大の添字$n \\in \\mathbb{Z}_{\\ge 0}$を$f$の**次数**（degree）といい$\\deg f := n$と書く。また$a_n$を**最高次係数**（leading coefficient）という。零多項式$0$に対しては慣例により$\\deg 0 := -\\infty$と定める<!--mn:mn-32-6-->。とくに最高次係数が$1_{\\mathbb{F}}$である非零多項式を**モニック多項式**（monic polynomial）という。
>
>   ::: margin mn-32-6 | 記号の規約 | 零多項式$0$に対しては慣例により$\\deg 0 := -\\infty$と定める
>   $-\\infty$に対しては、任意の$n \\in \\mathbb{Z}_{\\ge 0}$で$-\\infty < n$、$(-\\infty) + n = -\\infty$、$(-\\infty) + (-\\infty) = -\\infty$と約束します。すると補題 32.2 (1)の次数公式$\\deg(fg) = \\deg f + \\deg g$や$\\deg(f + g) \\le \\max(\\deg f, \\deg g)$が、$f = 0$や$g = 0$の場合も含めて例外なく統一的に成立します。なお本章では素数を常に$p$で表す規約を守るため、一般の多項式に小文字$p(T)$は使わず、既約多項式には大文字$P(T)$を用います。
>   :::
>
> - **整除・既約多項式・素元**
>   $f, g \\in \\mathbb{F}[T]$に対し$f = gh$となる$h \\in \\mathbb{F}[T]$が存在するとき「$g$は$f$を割り切る」といい$g \\mid f$と書く（割り切らないときは$g \\nmid f$）。
>   次数$\\deg P \\ge 1$の多項式$P \\in \\mathbb{F}[T]$について：
>   - $P = fg$（$f, g \\in \\mathbb{F}[T]$）と分解されるならば必ず$\\deg f = 0$または$\\deg g = 0$が成り立つとき、$P$を$\\mathbb{F}$上の**既約多項式**（irreducible polynomial）という。$\\deg P \\ge 1$で既約でない多項式（すなわち$\\deg f \\ge 1$かつ$\\deg g \\ge 1$となる$P = fg$が存在するもの）を**可約多項式**（reducible polynomial）という。
>   - 任意の$f, g \\in \\mathbb{F}[T]$に対して$P \\mid fg \\implies P \\mid f \\text{ または } P \\mid g$が成り立つとき、$P$を$\\mathbb{F}[T]$の**素元**（prime element）という。

多項式環を扱う際に、初学者が最初に踏む重要な落とし穴が$1$つある。それは**「形式的多項式としての等しさ」と「値を代入して得られる関数としての等しさ」の違い**である<!--mn:mn-32-7-->。実数$\\mathbb{R}$や有理数$\\mathbb{Q}$などの一般の無限体$\\mathbb{F}$の上では、すべての$x \\in \\mathbb{F}$で$f(x) = g(x)$ならば係数もすべて一致する（直後に証明する<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](#lem-32-2)<!--/ref--> (2)の通り、非零多項式は有限個しか根を持たないためである）。ところが**元が$q$個ある体$\\mathbb{F}$（$\\#\\mathbb{F} = q < \\infty$）の上ではそうではない**。たとえば$\\mathbb{F}_2 = \\{\\overline{0}, \\overline{1}\\}$上の多項式$f(T) = T^2 + T \\in \\mathbb{F}_2[T]$は$T^2$の係数が$\\overline{1} \\ne \\overline{0}$なので多項式としては$0$ではない（$\\deg f = 2$）。しかし$T = \\overline{0}$を代入すると$\\overline{0}^2 + \\overline{0} = \\overline{0}$、$T = \\overline{1}$を代入しても$\\overline{1}^2 + \\overline{1} = \\overline{2} = \\overline{0}$となり、関数としては恒等的に$0$になる。だからこそ定義 32.3 では「関数」ではなく「係数列の形式和」として$\\mathbb{F}[T]$を定義したのである。

::: margin mn-32-7 | 初学者の落とし穴 | 形式的多項式としての等しさ
多項式$f(T) = \\sum_{k=0}^n a_k T^k \\in R[T]$と、その係数環または拡大環$S \\supseteq R$の元$x \\in S$に対し、代入値$f(x) := \\sum_{k=0}^n a_k x^k \\in S$を対応させる写像$\\operatorname{ev}_x\\colon R[T] \\to S$は常に環準同型（**代入準同型**）になります。$\\mathbb{F}_2[T]$の$T^2 + T$は$\\mathbb{F}_2$上では全点で$0$になりますが、後の$\\mathbb{F}_4 := \\mathbb{F}_2[T]/(T^2 + T + 1)$で$T^2 + T + 1$の根となる元$\\alpha$を代入すると、$\\alpha^2 + \\alpha = \\overline{1} \\ne \\overline{0}$と非零の値をとります。
:::

なお、任意の多項式$f(T) = \\sum_{k=0}^n a_k T^k \\in \\mathbb{F}[T]$と体拡大$L \\supseteq \\mathbb{F}$の元$x \\in L$に対して、代入写像

$$
\\begin{aligned}
\\operatorname{ev}_x\\colon \\mathbb{F}[T] &\\to L, \\\\
\\operatorname{ev}_x\\bigl(f(T)\\bigr) &:= f(x) = \\sum_{k=0}^n a_k x^k
\\end{aligned}
$$

が環準同型（すなわち$(f + g)(x) = f(x) + g(x)$、$(fg)(x) = f(x)g(x)$、$\\operatorname{ev}_x(1) = 1_L$）になることを念のため確かめておこう。実際、$f(T) = \\sum_{i=0}^n a_i T^i$と$g(T) = \\sum_{j=0}^m b_j T^j$の積$(fg)(T) = \\sum_{k=0}^{n+m}\\bigl(\\sum_{i+j=k} a_i b_j\\bigr)T^k$へ$T = x$を代入すると、$L$における分配律・結合律・交換律および指数法則$x^k = x^i x^j$（$i + j = k$）によって

$$
\\begin{aligned}
(fg)(x)
&= \\sum_{k=0}^{n+m} \\left(\\sum_{i+j=k} a_i b_j\\right) x^k \\\\
&= \\sum_{k=0}^{n+m} \\sum_{i+j=k} (a_i x^i)(b_j x^j) \\\\
&= \\sum_{i=0}^n \\sum_{j=0}^m (a_i x^i)(b_j x^j) = f(x)g(x)
\\end{aligned}
$$

が成立する（$0^0 := 1_L$と規約する）。この単純な性質が、この先「既約多項式の根を付け足して拡大体を作る」際の要となる。

それでは整数環$\\mathbb{Z}$の除法の原理・互除法・単項イデアル性を、そのまま$\\mathbb{F}[T]$に移植しよう。次の補題 32.2 のすべての主張において、係数全体$\\mathbb{F}$が**体であること（とくに$0$以外の元で必ず割れること）**がどこで決定的役割を果たしているかに注目しながら読んでほしい。

<a id="lem-32-2"></a>
> **補題 32.2（$\\mathbb{F}[T]$の次数公式・割り算の原理・根の個数上界・ユークリッドの互除法）**
> 体$\\mathbb{F}$上の多項式環$\\mathbb{F}[T]$について、次が成り立つ。
>
> 1. **次数公式・整域性・有理関数体**
>    任意の$f, g \\in \\mathbb{F}[T]$に対して
>
>    $$
>    \\begin{aligned}
>    \\deg(fg) &= \\deg f + \\deg g, \\\\
>    \\deg(f + g) &\\le \\max(\\deg f, \\deg g)
>    \\end{aligned}
>    $$
>
>    が成り立つ。したがって$\\mathbb{F}[T]$は整域であり（ゆえに分数の体$\\mathbb{F}(T) := \\operatorname{Frac}(\\mathbb{F}[T])$が定義でき、これを**$1$変数有理関数体** rational function field という）、その単元群は非零定数全体に一致する：$(\\mathbb{F}[T])^\\times = \\mathbb{F}^\\times$。
> 2. **多項式の割り算の原理と根の個数上界**
>    任意の$f, g \\in \\mathbb{F}[T]$（$g \\ne 0$）に対して、
>
>    $$
>    f(T) = Q(T)g(T) + R(T) \\quad (\\deg R < \\deg g)
>    $$
>
>    を満たす商$Q \\in \\mathbb{F}[T]$と余り$R \\in \\mathbb{F}[T]$が**ただ$1$通り**存在する。この結果から次が従う：
>    - **因数定理**
>      $a \\in \\mathbb{F}$が$f(a) = 0_{\\mathbb{F}}$を満たすことと$(T - a) \\mid f(T)$は同値である。
>    - **根の個数上界**
>      次数$d = \\deg f \\ge 0$の非零多項式$f \\in \\mathbb{F}[T]$は、$\\mathbb{F}$内に（重複度を込めて）高々$d$個の根しか持たない。
>    - **$2$次・$3$次多項式の既約判定法**
>      $\\deg f \\in \\{2, 3\\}$のとき、$f$が$\\mathbb{F}$上で既約であることと「すべての$a \\in \\mathbb{F}$に対して$f(a) \\ne 0_{\\mathbb{F}}$」は同値である。
> 3. **単項イデアル性とユークリッドの互除法**
>    $\\mathbb{F}[T]$の任意のイデアル$I \\subseteq \\mathbb{F}[T]$は単項イデアルである。すなわち$I = (0)$であるか、さもなければ$I$に属する最小次数の**ただ$1$つのモニック多項式**$d \\in I$によって$I = (d) = d\\mathbb{F}[T]$と表される。
>    とくに$(f, g) \\ne (0, 0)$なる$f, g \\in \\mathbb{F}[T]$に対し、イデアル$f\\mathbb{F}[T] + g\\mathbb{F}[T]$のただ$1$つのモニック生成元を$f$と$g$の**最大公約多項式**（greatest common divisor）と呼んで$\\gcd(f, g)$と書く（$\\gcd(f, g) = 1$のとき$f$と$g$は互いに素であるという）。$g \\ne 0$のとき、割り算を反復する**ユークリッドの互除法**は高々$\\deg g + 1$回の除算で余り$0$に達して停止し、最後の非零余り（最初の割り算で割り切れる場合は$g$自身）をその最高次係数で割ってモニック化した多項式は$\\gcd(f, g)$に一致する。さらに逆算により
>
>    $$
>    A(T)f(T) + B(T)g(T) = \\gcd(f, g)
>    $$
>
>    を満たす$A, B \\in \\mathbb{F}[T]$が存在する（多項式環版の**ベズーの等式**）。

**証明.** **(1)** $f = 0$または$g = 0$なら$fg = 0$ゆえ左辺も右辺も$-\\infty$で一致する。$f \\ne 0$かつ$g \\ne 0$とし、$\\deg f = n,\\ \\deg g = m$とおいて$f(T) = \\sum_{i=0}^n a_i T^i$（$a_n \\ne 0$）、$g(T) = \\sum_{j=0}^m b_j T^j$（$b_m \\ne 0$）と書く。$i + j > n + m$では$a_i b_j = 0$であり、$T^{n+m}$の係数は$a_n b_m$である。$\\mathbb{F}$が体（とくに整域）ゆえ$a_n \\ne 0$かつ$b_m \\ne 0$から$a_n b_m \\ne 0$となり、$\\deg(fg) = n + m = \\deg f + \\deg g$が確定する。よって$f \\ne 0$かつ$g \\ne 0 \\implies \\deg(fg) \\ge 0 \\implies fg \\ne 0$であり、$1_{\\mathbb{F}} \\ne 0_{\\mathbb{F}}$と合わせて$\\mathbb{F}[T]$は整域である（したがって<!--ref:polynomial-rings#prop-32-1|命題 {n}.1-->[命題 32.1](#prop-32-1)<!--/ref--> (2)より分数体$\\mathbb{F}(T) := \\operatorname{Frac}(\\mathbb{F}[T])$が存在する）。和の次数不等式$\\deg(f + g) \\le \\max(\\deg f, \\deg g)$も係数定義から明らかである。さらに$fg = 1$ならば$\\deg f + \\deg g = \\deg 1 = 0$かつ$\\deg f, \\deg g \\ge 0$より$\\deg f = \\deg g = 0$、すなわち$f, g \\in \\mathbb{F} \\setminus \\{0\\}$となり、逆に任意の$c \\in \\mathbb{F}^\\times$は逆元$c^{-1} \\in \\mathbb{F}[T]$を持つため$(\\mathbb{F}[T])^\\times = \\mathbb{F}^\\times$である。

**(2) [割り算の原理の存在]**
$g \\ne 0$（$m := \\deg g \\ge 0$、最高次係数$b_m \\ne 0_{\\mathbb{F}}$）を固定し、$\\deg f$に関する強い帰納法で示す。もし$\\deg f < m$（$f = 0$の場合を含む）ならば$Q := 0,\\ R := f$とおけば$f = 0\\cdot g + f$かつ$\\deg R < \\deg g$が成り立つ。そこで$n := \\deg f \\ge m$とし、次数が$n$より真に小さいすべての多項式に対して主張が成り立つと仮定する。$f$の最高次係数を$a_n \\ne 0_{\\mathbb{F}}$とするとき、**$\\mathbb{F}$が体であることから$b_m^{-1} \\in \\mathbb{F}$が存在する**<!--mn:mn-32-8-->。

::: margin mn-32-8 | 仮定の役割 | $\\mathbb{F}$が体であることから$b_m^{-1} \\in \\mathbb{F}$が存在する
多項式の筆算の最初の一歩「最高次係数同士を割り算する」段階で、割る側の最高次係数$b_m$の逆元$b_m^{-1}$が必ず係数環の中に存在することを決定的に使っています。もし係数環が体でない整域（たとえば$\\mathbb{Z}$）だと、$\\mathbb{Z}[T]$の中で$T$を$2T + 1$で割ることはできません（商の係数に$\\frac{1}{2} \\notin \\mathbb{Z}$が必要になるため）。なお$\\mathbb{Z}[T]$のイデアル$I = 2\\mathbb{Z}[T] + T\\mathbb{Z}[T]$は単項イデアルになりません：もし$I = (d(T))$なら$d \\mid 2$より$d$は定数、さらに$d \\mid T$より$d = \\pm 1$となって$I = \\mathbb{Z}[T]$のはずですが、$I$の元の定数項はすべて偶数なので$1 \\notin I$となり矛盾します。$\\mathbb{F}$が体であるからこそ$\\mathbb{F}[T]$に割り算の原理と単項イデアル性が成立するのです。
:::

そこで多項式

$$
f_1(T) := f(T) - a_n b_m^{-1} T^{n - m} g(T)
$$

を作ると、$a_n b_m^{-1} T^{n - m} g(T)$の最高次の項は$(a_n b_m^{-1})b_m T^n = a_n T^n$であるから、$f_1(T)$では$T^n$の項が相殺して$\\deg f_1 < n$となる。帰納法の仮定より$f_1 = Q_1 g + R$（$\\deg R < m$）となる$Q_1, R \\in \\mathbb{F}[T]$が存在するから、$Q(T) := a_n b_m^{-1} T^{n - m} + Q_1(T)$とおけば$f = Qg + R$かつ$\\deg R < \\deg g$を得る。

**[一意性]**
$f = Q_1 g + R_1 = Q_2 g + R_2$（$\\deg R_1 < \\deg g,\\ \\deg R_2 < \\deg g$）と$2$通りに書けたとする。すると$(Q_1 - Q_2)g = R_2 - R_1$となる。もし$Q_1 \\ne Q_2$ならば$\\deg(Q_1 - Q_2) \\ge 0$ゆえ(1)より左辺の次数は$\\deg(Q_1 - Q_2) + \\deg g \\ge \\deg g$である一方、右辺の次数は先頭項が相殺し得ることも含めて$\\deg(R_2 - R_1) \\le \\max(\\deg R_2, \\deg R_1) < \\deg g$であり矛盾する。よって$Q_1 = Q_2$であり、従って$R_1 = R_2$も確定する。

**[因数定理・根の個数・低次既約判定]**
$g(T) = T - a$（$\\deg g = 1$）に対して割り算の原理を適用すると$f(T) = Q(T)(T - a) + r$（$\\deg r < 1$、すなわち$r \\in \\mathbb{F}$は定数）と書ける。$T = a$を代入すれば$f(a) = Q(a)(a - a) + r = r$ゆえ、$f(a) = 0_{\\mathbb{F}} \\iff r = 0_{\\mathbb{F}} \\iff (T - a) \\mid f(T)$である（因数定理）。

次に根の重複度を定める。非零多項式$h \\in \\mathbb{F}[T]$と元$b \\in \\mathbb{F}$に対し、$(T - b)^k \\mid h(T)$を満たす非負整数$k$は(1)の次数公式より$k \\le \\deg h$に限られるため、そのような最大の整数$r \\ge 0$がただ$1$つ定まる（$r \\ge 1$のとき$b$を$h$の重複度$r$の根といい、$r = 0$のときは$h(b) \\ne 0_{\\mathbb{F}}$に対応する）。ここで$r \\ge 0$がこの最大条件$(T - b)^r \\mid h(T)$かつ$(T - b)^{r+1} \\nmid h(T)$を満たすことは、$h(T) = (T - b)^r u(T)$かつ$u(b) \\ne 0_{\\mathbb{F}}$なる$u \\in \\mathbb{F}[T]$が存在することと同値である。実際、$h(T) = (T - b)^r u(T)$と書いたとき、整域$\\mathbb{F}[T]$の簡約律（$(T - b)^r \\ne 0$）と因数定理から$(T - b)^{r+1} \\mid h(T) \\iff (T - b) \\mid u(T) \\iff u(b) = 0_{\\mathbb{F}}$が成り立つからである。

これを用いて「$\\deg f = d \\ge 0$の非零多項式$f \\in \\mathbb{F}[T]$が$\\mathbb{F}$内に重複度を込めて高々$d$個の根を持つ」ことを$d$に関する帰納法で示す。$d = 0$のとき$f$は非零定数ゆえ根を持たず（$0 \\le 0$）成立する。$d \\ge 1$とし、次数$d - 1$以下で成立すると仮定する。もし$f$が$\\mathbb{F}$内に根を持たなければ重複度込みの根の個数は$0 \\le d$である。根$a \\in \\mathbb{F}$を少なくとも$1$つ持つならば、因数定理により$f(T) = (T - a)h(T)$（$\\deg h = d - 1$）と書ける。任意の$b \\in \\mathbb{F}$に対し、$h$における重複度$r \\ge 0$をとって$h(T) = (T - b)^r u(T)$（$u \\in \\mathbb{F}[T],\\ u(b) \\ne 0_{\\mathbb{F}}$）と表せば、$f(T) = (T - a)(T - b)^r u(T)$となる。$b = a$のときは$f(T) = (T - a)^{r+1} u(T)$かつ$u(a) \\ne 0_{\\mathbb{F}}$ゆえ$a$の$f$における重複度は$r + 1$である。一方$b \\ne a$のときは、$\\widetilde{u}(T) := (T - a)u(T)$とおけば$\\mathbb{F}$に零因子がないことから$\\widetilde{u}(b) = (b - a)u(b) \\ne 0_{\\mathbb{F}}$となり、$f(T) = (T - b)^r \\widetilde{u}(T)$より$b$の$f$における重複度は$r$のまま不変である。したがって$f$の$\\mathbb{F}$内の根の重複度込みの合計個数は、$1$に$h$の根の重複度込みの合計個数を足したものに等しく、帰納法の仮定より重複度込みの根の総数も高々$d$個に限られる<!--mn:mn-32-9-->。

::: margin mn-32-9 | 仮定を外した反例 | 重複度込みの根の総数も高々$d$個に限られる
根が高々$d$個に限られる根拠は、係数環が整域（零因子がないこと）である点にあります。もし零因子を持つ環$(\\mathbb{Z}/8\\mathbb{Z})[T]$で$2$次多項式$T^2 - \\overline{1}$を考えると、$\\overline{1}^2 = \\overline{1},\\ \\overline{3}^2 = \\overline{9} = \\overline{1},\\ \\overline{5}^2 = \\overline{25} = \\overline{1},\\ \\overline{7}^2 = \\overline{49} = \\overline{1}$と、$2$次式なのに$4$個もの根を持ってしまいます。次章の<!--ref:finite-fields#lem-33-2|第{n}章 §{n}.2 補題 {n}.2-->[第33章 §33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->で有限体の乗法群が巡回群になることを証明する際、まさにこの「体の上では$X^d - 1$の根が高々$d$個しかない」という事実が切り札になります。
:::

最後に$\\deg f \\in \\{2, 3\\}$のとき、もし$f$が可約で$f = gh$（$\\deg g \\ge 1,\\ \\deg h \\ge 1$）と分解すれば、$\\deg g + \\deg h = \\deg f \\in \\{2, 3\\}$より$\\deg g$と$\\deg h$の少なくとも一方は$1$でなければならない。次数$1$の因子$cT + d$（$c \\ne 0$）は根$-dc^{-1} \\in \\mathbb{F}$を持つから、$f$も$\\mathbb{F}$内に根を持つ。対偶をとれば、$f$が$\\mathbb{F}$内に根を持たなければ$f$は既約であり、逆にもし根$a \\in \\mathbb{F}$を持てば$(T - a) \\mid f$（$\\deg(f/(T - a)) = \\deg f - 1 \\ge 1$）ゆえ可約である。なお$4$次以上ではこの判定法は使えない（たとえば$\\mathbb{F}_2[T]$の$4$次多項式$(T^2 + T + 1)^2 = T^4 + T^2 + 1$は$\\mathbb{F}_2$に根を持たないが可約である）。

**(3) [単項イデアル性]**
$I \\subseteq \\mathbb{F}[T]$をイデアルとする。$I = \\{0\\}$なら$I = (0)$である。$I \\ne \\{0\\}$のとき、集合$D := \\{\\deg h : h \\in I \\setminus \\{0\\}\\} \\subseteq \\mathbb{Z}_{\\ge 0}$は空でないため、非負整数の整列性より最小値$d_0 = \\min D$を持つ。$\\deg h_0 = d_0$なる$h_0 \\in I \\setminus \\{0\\}$をとり、その最高次係数$c \\in \\mathbb{F}^\\times$の逆元を掛けて$d(T) := c^{-1} h_0(T)$とおけば、$d \\in I$は次数$d_0$のモニック多項式である。イデアルの吸収律より$(d) \\subseteq I$は明らかである。逆に任意の$f \\in I$をとって(2)の割り算により$f = Qd + R$（$\\deg R < d_0$）と書くと、$R = f - Qd \\in I$となる。もし$R \\ne 0$なら$\\deg R \\in D$かつ$\\deg R < d_0$となって$d_0$の最小性に反するから$R = 0$、すなわち$f = Qd \\in (d)$を得る。よって$I = (d)$である。さらに別のモニック多項式$d'$でも$I = (d')$となったとすると、$d' \\in (d)$かつ$d \\in (d')$より$d' = ud,\\ d = vd'$となり、次数公式から$\\deg u = \\deg v = 0$（非零定数）であって、両者とも最高次係数$1_{\\mathbb{F}}$ゆえ$u = 1_{\\mathbb{F}}$、すなわち$d' = d$とただ$1$通りに定まる。

**[ユークリッドの互除法とベズーの等式]**
$(f, g) \\ne (0, 0)$のとき、和イデアル$I := f\\mathbb{F}[T] + g\\mathbb{F}[T]$は$0$でない元を含むため、いま証明した単項イデアル性により一意なモニック多項式$D_0 \\in I$が存在して$f\\mathbb{F}[T] + g\\mathbb{F}[T] = (D_0)$となる。この$D_0 = \\gcd(f, g)$は$f, g \\in (D_0)$ゆえ$D_0 \\mid f$かつ$D_0 \\mid g$（公約多項式）であり、同時に$D_0 \\in f\\mathbb{F}[T] + g\\mathbb{F}[T]$ゆえある$A, B \\in \\mathbb{F}[T]$で$A f + B g = D_0$と書ける。したがって$f$と$g$の任意の公約多項式$h$（$h \\mid f$かつ$h \\mid g$）は右辺$Af + Bg = D_0$を割り切り、とくに$\\deg h \\le \\deg D_0$を満たす。

実際の手順としての**ユークリッドの互除法**（Euclidean algorithm）を確かめよう。$g = 0$なら$f$のモニック化が$\\gcd(f, 0)$であり自明ゆえ$g \\ne 0$とする。$r_0 := f,\\ r_1 := g$とおき、$r_k \\ne 0$である限り(2)の割り算を繰り返して

$$
r_{k - 1}(T) = Q_k(T) r_k(T) + r_{k + 1}(T) \\quad (\\deg r_{k + 1} < \\deg r_k)
$$

を定める。非負整数の狭義減少列$\\deg r_1 > \\deg r_2 > \\deg r_3 > \\cdots \\ge 0$の長さは高々$\\deg r_1 + 1 = \\deg g + 1$であるから、必ずある番号$m \\ge 1$で初めて$r_{m + 1} = 0$となって停止する（このとき$r_m \\ne 0$が最後の非零余りであり、最初の割り算で割り切れる$m = 1$の場合は$r_1 = g$である）。各段階$r_{k - 1} = Q_k r_k + r_{k + 1}$からイデアル$r_{k - 1}\\mathbb{F}[T] + r_k\\mathbb{F}[T]$は$r_k\\mathbb{F}[T] + r_{k + 1}\\mathbb{F}[T]$と集合として完全に一致するため、

$$
\\begin{aligned}
f\\mathbb{F}[T] + g\\mathbb{F}[T]
&= r_0\\mathbb{F}[T] + r_1\\mathbb{F}[T] = \\cdots \\\\
&= r_m\\mathbb{F}[T] + 0\\cdot\\mathbb{F}[T] = (r_m)
\\end{aligned}
$$

が成り立つ。ゆえに$r_m$を最高次係数で割ってモニック化した多項式こそが一意なモニック生成元$\\gcd(f, g)$であり、各段階の余り表示$r_{k + 1} = r_{k - 1} - Q_k r_k$を$k = m - 1$から$k = 1$へ逆向きに代入し最後に$r_m$の最高次係数の逆数を掛けることで、$Af + Bg = \\gcd(f, g)$を満たす$A, B \\in \\mathbb{F}[T]$が具体的に計算できる。$\\blacksquare$

これによって$\\mathbb{F}[T]$での割り算の原理とベズーの等式が整った。次節ではこの道具を使って、既約性と素元性・極大イデアルの一致、一意分解定理、そして具体的な$4$元体$\\mathbb{F}_4$の構成へと進む。

---

<a id="sec-32-4"></a>
## §32.4 既約多項式と極大イデアル・$F[T]$の一意分解定理

::: prereq
### ユークリッドの補題と算術の基本定理 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-1|定理 {n}.1-->[定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
整数環$\\mathbb{Z}$におけるユークリッドの補題と素因数分解の一意性。本節ではその多項式環版を確立する。

### 極大イデアルの体性・割り算の原理とベズーの等式 | <!--ref:polynomial-rings#lem-32-1|§{n}.2 補題 {n}.1-->[§32.2 補題 32.1](#lem-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](#lem-32-2)<!--/ref-->
「$R/I$が体 $\\iff I$が極大イデアル」という特徴づけ、および$\\mathbb{F}[T]$の単項イデアル性とベズーの等式。
:::

いま証明した多項式版のベズーの等式を用いることで、$\\mathbb{Z}$における<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->（ユークリッドの補題）および<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->（算術の基本定理）が、驚くほどそっくりな形で$\\mathbb{F}[T]$に再現される。しかも同時に、「$P$が既約であること」と「商環$\\mathbb{F}[T]/(P(T))$が体になること」が直結する。

<a id="thm-32-1"></a>
> **定理 32.1（互除法からの素元性・極大イデアル特徴づけと$\\mathbb{F}[T]$の算術の基本定理）**
> 体$\\mathbb{F}$上の多項式環$\\mathbb{F}[T]$について、次が成り立つ。
>
> 1. **既約性・素元性・極大イデアル・剰余環の体性の同値**
>    $\\deg P \\ge 1$を満たす多項式$P(T) \\in \\mathbb{F}[T]$に対して、次の$4$つの条件は互いに同値である：
>    - (a) $P(T)$は$\\mathbb{F}$上の既約多項式である。
>    - (b) $P(T)$は$\\mathbb{F}[T]$の素元である（多項式版**ユークリッドの補題**：$P \\mid fg \\implies P \\mid f \\text{ または } P \\mid g$）。
>    - (c) 単項イデアル$(P(T))$は$\\mathbb{F}[T]$の極大イデアルである。
>    - (d) 剰余環$\\mathbb{F}[T]/(P(T))$は体である。
>
>    さらに$d := \\deg P \\ge 1$のとき（既約・可約を問わず）、$\\alpha := T + (P(T)) \\in \\mathbb{F}[T]/(P(T))$とおくと、剰余環$\\mathbb{F}[T]/(P(T))$の任意の元は$\\mathbb{F}$の元$c_0, c_1, \\dots, c_{d - 1} \\in \\mathbb{F}$を用いて
>
>    $$
>    c_0 + c_1\\alpha + \\cdots + c_{d - 1}\\alpha^{d - 1}
>    $$
>
>    の形で**ただ$1$通り**に表される（とくに$\\#\\mathbb{F} = q < \\infty$のとき$\\#\\bigl(\\mathbb{F}[T]/(P(T))\\bigr) = q^d$である）。また$P$が既約であれば、$\\mathbb{F}$は自然な単射$c \\mapsto c + (P(T))$によって$\\mathbb{F}[T]/(P(T))$の部分体となり、$\\alpha$はその体の中で$P(\\alpha) = 0$を満たす。
> 2. **$\\mathbb{F}[T]$の算術の基本定理（既約多項式分解の一意性）**
>    任意の非零多項式$f(T) \\in \\mathbb{F}[T] \\setminus \\{0\\}$は、最高次係数$c \\in \\mathbb{F}^\\times$、相異なるモニック既約多項式$P_1(T), \\dots, P_k(T)$（$k \\in \\mathbb{Z}_{\\ge 0}$）、および指数$e_1, \\dots, e_k \\in \\mathbb{N}$を用いて、因子の順序を除き**ただ$1$通り**に
>
>    $$
>    f(T) = c\\,P_1(T)^{e_1} P_2(T)^{e_2} \\cdots P_k(T)^{e_k}
>    $$
>
>    と表される（定数$f = c$のときは$k = 0$の空積とする）。
>    さらに各モニック既約多項式$P$に対し、$f$の分解における$P$の指数（現れないときは$0$）を$\\nu_P(f) \\in \\mathbb{Z}_{\\ge 0}$と記せば、すべての$f, g \\in \\mathbb{F}[T] \\setminus \\{0\\}$に対して$\\nu_P(fg) = \\nu_P(f) + \\nu_P(g)$が成り立つ。

**証明.** **(1)** $\\deg P \\ge 1$ゆえ$P \\notin \\mathbb{F}^\\times$であり、よって$(P) \\ne \\mathbb{F}[T]$であることに注意する。$4$条件の同値を **(a) $\\implies$ (b) $\\implies$ (c) $\\implies$ (d) $\\implies$ (a)** の順に一周して証明する。

- **(a) $\\implies$ (b)（互除法からの素元性）**
  $P$が既約であり、$P \\mid fg$と仮定する。もし$P \\mid f$なら結論が成り立つので、$P \\nmid f$と仮定して$P \\mid g$を示す。$D_0 := \\gcd(P, f)$はモニックであり$D_0 \\mid P$ゆえ$P = D_0 H$と書ける。$P$の既約性より$\\deg D_0 = 0$または$\\deg H = 0$である。もし$\\deg H = 0$なら$H \\in \\mathbb{F}^\\times$ゆえ$P \\mid D_0$かつ$D_0 \\mid f$から$P \\mid f$となり仮定に反する。よって$\\deg D_0 = 0$であり、$D_0$はモニックなので$\\gcd(P, f) = D_0 = 1$である。すると<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](#lem-32-2)<!--/ref--> (3)のベズーの等式より$A(T)f(T) + B(T)P(T) = 1$を満たす$A, B \\in \\mathbb{F}[T]$が存在する。両辺に$g(T)$を掛けると

  $$
  A(T)f(T)g(T) + B(T)P(T)g(T) = g(T)
  $$

  となる。仮定$P \\mid fg$より左辺第$1$項は$P$で割り切れ、第$2$項も明らかに$P$で割り切れるため、$P \\mid g$が従う。よって$P$は素元である<!--mn:mn-32-10-->。

  ::: margin mn-32-10 | 一般の環との違い | よって$P$は素元である
  一般の整域では「既約元（それ以上分解できない元）」と「素元（積を割れば因子の一方を割る元）」は必ずしも一致しません。たとえば後に<!--ch:prime-ideal-factorization-->[第53章](./ch53-ideals-and-prime-ideal-factorization.md)<!--/ch-->で出会う環$\\mathbb{Z}[\\sqrt{-5}]$では、ノルム$N(a + b\\sqrt{-5}) = a^2 + 5b^2$に対して$a^2 + 5b^2 = 2$となる整数$a, b$が存在しないことから$2$は既約元です（単元はノルム$1$の$\\pm 1$のみ）。ところが$2 \\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5}) = 6$となり、$2$は$1 \\pm \\sqrt{-5}$のどちらも割らないため素元ではありません。$\\mathbb{F}[T]$で既約元と素元が完全に一致するのは、割り算の原理とユークリッドの互除法がベズーの等式を保証してくれるからです。
  :::

- **(b) $\\implies$ (c)**
  $P$が素元であると仮定する。$(P) \\ne \\mathbb{F}[T]$は確認済みである。$(P) \\subseteq J \\subseteq \\mathbb{F}[T]$を満たすイデアル$J$をとると、<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](#lem-32-2)<!--/ref--> (3)より$J = (Q)$となる$Q \\in \\mathbb{F}[T]$が存在する。$P \\in (Q)$より$P = Q H$となる$H \\in \\mathbb{F}[T]$がとれる。とくに$QH = P \\in (P)$すなわち$P \\mid QH$であるから、$P$の素元性より$P \\mid Q$または$P \\mid H$が成り立つ。もし$P \\mid Q$なら$Q \\in (P)$より$J = (Q) = (P)$である。もし$P \\mid H$なら$H = P K$と書いて$P = QPK$、$\\mathbb{F}[T]$の整域性（$P \\ne 0$の簡約律）より$QK = 1$、すなわち$Q \\in (\\mathbb{F}[T])^\\times$となって$J = (Q) = \\mathbb{F}[T]$となる。よって$(P)$は極大イデアルである。
- **(c) $\\implies$ (d)**
  <!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](#lem-32-1)<!--/ref--> (2)の$(\\Leftarrow)$そのものにより、$\\mathbb{F}[T]/(P(T))$は体である。
- **(d) $\\implies$ (a)**
  $\\mathbb{F}[T]/(P(T))$が体であるとする。もし$P$が可約で$P = fg$（$\\deg f \\ge 1,\\ \\deg g \\ge 1$）と分解されたなら、$\\deg f < \\deg P$および$\\deg g < \\deg P$である。ところが次数$\\deg P$未満の非零多項式$h$は$(P)$に属し得ない（$h = PK$かつ$K \\ne 0 \\implies \\deg h \\ge \\deg P$となるため）から、$f + (P) \\ne 0$かつ$g + (P) \\ne 0$である。にもかかわらず$(f + (P))(g + (P)) = fg + (P) = P + (P) = 0 + (P)$となって零因子が現れ、体であることに反する。ゆえに$P$は既約多項式である。

次に$\\deg P = d \\ge 1$のとき、任意の剰余類$f(T) + (P(T))$をとる。<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](#lem-32-2)<!--/ref--> (2)より$f(T) = Q(T)P(T) + R(T)$（$\\deg R < d$）と書けるから、$R(T) = \\sum_{j=0}^{d-1} c_j T^j$（$c_j \\in \\mathbb{F}$）とおけば、$\\alpha = T + (P(T))$のべき乗を用いて

$$
f(T) + (P(T)) = R(T) + (P(T)) = \\sum_{j=0}^{d-1} c_j \\alpha^j
$$

と表せる。一意性については、もし$\\sum_{j=0}^{d-1} c_j \\alpha^j = \\sum_{j=0}^{d-1} c_j' \\alpha^j$と$2$通りに書けたとすると、多項式$R_0(T) := \\sum_{j=0}^{d-1}(c_j - c_j')T^j$が$R_0 \\in (P(T))$かつ$\\deg R_0 < d = \\deg P$を満たすことになる。前述の通り$(P(T))$の非零元はすべて次数$\\deg P$以上であるから$R_0 = 0$でなければならず、すべての$0 \\le j \\le d - 1$で$c_j = c_j'$となる。とくに$\\#\\mathbb{F} = q < \\infty$のとき、組$(c_0, \\dots, c_{d-1}) \\in \\mathbb{F}^d$と$1$対$1$に対応するため$\\#\\bigl(\\mathbb{F}[T]/(P(T))\\bigr) = q^d$である。

さらに$P$が既約なら$\\mathbb{F}[T]/(P(T))$は体であり、自然な写像$\\psi\\colon \\mathbb{F} \\to \\mathbb{F}[T]/(P(T))$（$c \\mapsto c + (P(T))$）は環準同型であって、体$\\mathbb{F}$から非零環への環準同型ゆえ単射である（実際、定数$c \\in \\ker\\psi$は$\\deg c \\le 0 < \\deg P$かつ$c \\in (P)$より$c = 0$）。そして$\\mathbb{F}$の各係数を$\\psi(c_k)$で読み替えれば、$P(\\alpha) = P(T) + (P(T)) = 0 + (P(T))$が成り立つ。

**(2) [分解の存在]**
$f \\in \\mathbb{F}[T] \\setminus \\{0\\}$に対し、$d := \\deg f \\in \\mathbb{Z}_{\\ge 0}$に関する強い帰納法で示す。$d = 0$のときは$f = c \\in \\mathbb{F}^\\times$で空積表示が成り立つ。$d \\ge 1$とし、次数$d - 1$以下のすべての非零多項式で主張が成り立つと仮定する。もし$f$が既約であれば、$f$の最高次係数$c \\in \\mathbb{F}^\\times$で割ったモニック多項式$P_1 := c^{-1}f$も既約（$c^{-1}f = gh \\iff f = (cg)h$より明らか）ゆえ$f = c P_1$と表せる。もし$f$が可約なら$f = gh$（$1 \\le \\deg g < d,\\ 1 \\le \\deg h < d$）と分解し、$g, h$に帰納法の仮定を適用して掛け合わせ、同種のモニック既約多項式をべきにまとめれば存在が従う。

**[分解の一意性と付値の加法性]**
モニック既約多項式の積の個数に関する強い帰納法で一意性を示す。$f = c\\,P_1 \\cdots P_r = c'\\,Q_1 \\cdots Q_s$（$c, c' \\in \\mathbb{F}^\\times$、$P_i, Q_j$はモニック既約多項式、必ずしも相異なるとは限らない）と$2$通りに表せたとする。両辺の最高次係数を比較すると、右辺・左辺ともモニック多項式の積はモニックであるため最高次係数は$c$と$c'$に等しく、よって$c = c'$である。そこで$c$で割って$P_1 \\cdots P_r = Q_1 \\cdots Q_s$とする。$r = 0$のときは左辺の次数が$0$、右辺の次数は$\\sum_{j=1}^s \\deg Q_j \\ge s$ゆえ$s = 0$で一意に決まる。$r \\ge 1$（したがって$s \\ge 1$）のとき、$P_1 \\mid Q_1 \\cdots Q_s$である。既約多項式$P_1$は(1)により素元であるから、$s$に関する帰納法でユークリッドの補題を適用してある番号$j$に対し$P_1 \\mid Q_j$となる。$Q_j = P_1 H$と書くとき、$Q_j$も既約で$\\deg P_1 \\ge 1$ゆえ$\\deg H = 0$、しかも$P_1, Q_j$はともにモニックなので$H = 1$、すなわち$P_1 = Q_j$を得る。整域$\\mathbb{F}[T]$の簡約律で両辺から$P_1 = Q_j$を約し、残る$r - 1$個の積に帰納法の仮定を適用すれば、$r = s$かつ因子の並べ替えを除いて$P_i$たちと$Q_j$たちが一致することがわかる。同じモニック既約因子をべきにまとめれば標準分解が一意に確定し、積$fg$の標準分解が$f$と$g$の分解の和指数で与えられることから$\\nu_P(fg) = \\nu_P(f) + \\nu_P(g)$が従う。$\\blacksquare$

こうして「既約多項式$P(T) \\in \\mathbb{F}[T]$で割った商環$\\mathbb{F}[T]/(P(T))$は、要素数$(\\#\\mathbb{F})^{\\deg P}$の体になる」という製造装置が完成した。次節ではこれを$\\mathbb{F}_2[T]$の$2$次多項式に適用し、冒頭に立てた$4$元体の問いへ決着をつけよう。

---

<a id="sec-32-5"></a>
## §32.5 剰余環による$4$元体$\\mathbb{F}_4$の構成と可約商環の零因子

::: prereq
### 素体$\\mathbb{F}_p$と$2$次多項式の既約判定・互除法 | <!--ref:polynomial-rings#lem-32-1|§{n}.2 補題 {n}.1-->[§32.2 補題 32.1](#lem-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|§{n}.3 補題 {n}.2-->[§32.3 補題 32.2](#lem-32-2)<!--/ref-->
素体$\\mathbb{F}_2 = \\mathbb{Z}/2\\mathbb{Z}$の演算（$1 + 1 = 0$）、体上の$2$次多項式が既約であることと基礎体内に根を持たないことの同値性、およびユークリッドの互除法による逆元の計算。

### 既約多項式による剰余体と元の標準表示 | <!--ref:polynomial-rings#thm-32-1|§{n}.4 定理 {n}.1-->[§32.4 定理 32.1](#thm-32-1)<!--/ref-->
$\\deg P \\ge 1$の多項式$P \\in \\mathbb{F}[T]$に対する「$P$が既約 $\\iff \\mathbb{F}[T]/(P(T))$が体」の同値性、および$\\alpha = T + (P(T))$による剰余環の元の唯一表示$c_0 + c_1\\alpha + \\cdots + c_{d - 1}\\alpha^{d - 1}$。
:::

ではいよいよ、冒頭に掲げた「$4$個の元からなる有限体$\\mathbb{F}_4$を自分の手で作り上げる」という実験を、定理 32.1 の力で一気に実行してみよう！

素体$\\mathbb{F}_2 = \\{\\overline{0}, \\overline{1}\\}$（以下、紛らわしくない限り$\\overline{0}, \\overline{1}$を単に$0, 1$と書き、$1 + 1 = 0$すなわち$-1 = 1$に注意する）上の$2$次モニック多項式をすべて列挙すると、定数項と$T$の係数がそれぞれ$0, 1$の$2$通りずつあるので、ちょうど$2^2 = 4$個存在する：

$$
\\begin{aligned}
T^2 &= T \\cdot T, \\\\
T^2 + T &= T(T + 1), \\\\
T^2 + 1 &= (T + 1)^2, \\\\
P(T) &:= T^2 + T + 1.
\\end{aligned}
$$

初めの$3$つは$\\mathbb{F}_2$の中に根を持つため可約である（$T^2$は$0$を、$T^2 + T$は$0, 1$を、$T^2 + 1$は$1$を根に持つ）。しかし最後の$P(T) = T^2 + T + 1$だけは、

$$
\\begin{aligned}
P(0) &= 0 + 0 + 1 = 1 \\ne 0, \\\\
P(1) &= 1 + 1 + 1 = 1 \\ne 0
\\end{aligned}
$$

と$\\mathbb{F}_2$のどちらの元を代入しても$0$にならない！ 補題 32.2 (2)の$2$次多項式既約判定法により、$P(T) = T^2 + T + 1$は$\\mathbb{F}_2$上の**唯一の$2$次モニック既約多項式**である。

したがって定理 32.1 (1)によって、剰余環

$$
\\mathbb{F}_4 := \\mathbb{F}_2[T]/(T^2 + T + 1)
$$

は要素数$2^2 = 4$の**体**になる！ 元$\\alpha := T + (T^2 + T + 1)$とおくと、$\\mathbb{F}_4$の$4$つの元は$0, 1, \\alpha, \\alpha + 1$とただ$1$通りに書け、$P(\\alpha) = \\alpha^2 + \\alpha + 1 = 0$（$\\mathbb{F}_2$では$1 + 1 = 0$より$-1 = 1$ゆえ$\\alpha^2 = \\alpha + 1$）というたった$1$本の関係式から、すべての和と積が次のように手計算で完全に決まる（なお$\\alpha(\\alpha + 1) = \\alpha^2 + \\alpha = (\\alpha + 1) + \\alpha = 1$、$(\\alpha + 1)^2 = \\alpha^2 + 1 = (\\alpha + 1) + 1 = \\alpha$である）。

<a id="table-32-2"></a>

**$\\mathbb{F}_4$の加法表（$+$）**

| 加法 $+$ | $0$ | $1$ | $\\alpha$ | $\\alpha + 1$ |
| :--- | :--- | :--- | :--- | :--- |
| **$0$** | $0$ | $1$ | $\\alpha$ | $\\alpha + 1$ |
| **$1$** | $1$ | $0$ | $\\alpha + 1$ | $\\alpha$ |
| **$\\alpha$** | $\\alpha$ | $\\alpha + 1$ | $0$ | $1$ |
| **$\\alpha + 1$** | $\\alpha + 1$ | $\\alpha$ | $1$ | $0$ |

**$\\mathbb{F}_4$の乗法表（$\\cdot$）**

| 乗法 $\\cdot$ | $0$ | $1$ | $\\alpha$ | $\\alpha + 1$ |
| :--- | :--- | :--- | :--- | :--- |
| **$0$** | $0$ | $0$ | $0$ | $0$ |
| **$1$** | $0$ | $1$ | $\\alpha$ | $\\alpha + 1$ |
| **$\\alpha$** | $0$ | $\\alpha$ | $\\alpha + 1$ | $1$ |
| **$\\alpha + 1$** | $0$ | $\\alpha + 1$ | $1$ | $\\alpha$ |

上の<!--ref:polynomial-rings#table-32-2|乗法表-->[乗法表](#table-32-2)<!--/ref-->を眺めると、$0$以外の行（$1, \\alpha, \\alpha + 1$）すべてに単位元$1$がちょうど$1$回ずつ現れ、$\\alpha^{-1} = \\alpha + 1$、$(\\alpha + 1)^{-1} = \\alpha$となっている！ この逆元はユークリッドの互除法からも直接計算できる：実際$T^2 + T + 1 = (T + 1)T + 1$ゆえ$(T + 1)T + (T^2 + T + 1) = 1$であり、$\\bmod\\,(T^2 + T + 1)$で$T$の逆元は$T + 1$に等しい。また上の<!--ref:polynomial-rings#table-32-2|加法表-->[加法表](#table-32-2)<!--/ref-->を見ると、すべての元$x \\in \\mathbb{F}_4$が$x + x = 0$を満たしており、$1 + 1 + 1 + 1 = 0$だが$1 + 1 \\ne 0$である$\\mathbb{Z}/4\\mathbb{Z}$とは加法構造の段階からまったく別の世界であることも読み取れる。

では比較のため、同じ$\\mathbb{F}_2[T]$の$2$次多項式でも**可約な多項式**$Q_1(T) = T^2 + 1 = (T + 1)^2$および$Q_2(T) = T^2 + T = T(T + 1)$を法とした$4$元の剰余環$R_1 := \\mathbb{F}_2[T]/(T^2 + 1)$（$\\beta := T + (Q_1),\\ \\beta^2 = 1$）と$R_2 := \\mathbb{F}_2[T]/(T^2 + T)$（$\\gamma := T + (Q_2),\\ \\gamma^2 = \\gamma$）を$\\mathbb{F}_4$と並べて比較しよう（$R_1$や$R_2$などの全演算表は下の<!--ref:polynomial-rings#fig-32-01|対話型図解 {n}.1-->[対話型図解 32.1](#fig-32-01)<!--/ref-->で切り替えながらすべて確認できる）。

<a id="table-32-3"></a>

| 剰余環（要素数$4$） | 法の分解 | 生成元の関係式 | 代表的な零積 | 単元（逆元を持つ元） | 零因子（$0$以外） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $\\mathbb{F}_4 = \\mathbb{F}_2[T]/(T^2 + T + 1)$ | 既約 | $\\alpha^2 = \\alpha + 1$ | なし（体） | $1, \\alpha, \\alpha + 1$（$3$個） | なし（$0$個） |
| $R_1 = \\mathbb{F}_2[T]/(T^2 + 1)$ | $(T + 1)^2$ | $\\beta^2 = 1$ | $(\\beta + 1)^2 = 0$ | $1, \\beta$（$2$個） | $\\beta + 1$（$1$個） |
| $R_2 = \\mathbb{F}_2[T]/(T^2 + T)$ | $T(T + 1)$ | $\\gamma^2 = \\gamma$ | $\\gamma(\\gamma + 1) = 0$ | $1$（$1$個） | $\\gamma, \\gamma + 1$（$2$個） |

一目瞭然である！ 可約な法$Q_1(T) = (T + 1)^2$では$(\\beta + 1)^2 = 0$より非零の零因子$\\beta + 1$が現れて逆元を失い（単元は$1, \\beta$の$2$個だけ）、可約な法$Q_2(T) = T(T + 1)$では$\\gamma(\\gamma + 1) = 0$より非零の零因子$\\gamma$および$\\gamma + 1$が現れてどちらも逆元を持たない（単元は$1$だけ）。補題 32.1 と定理 32.1 が保証した通り、**法$f(T)$が既約であるか可約であるかというたった$1$つの違いが、$4$元世界の乗法を「零でない全ての元で割れる小宇宙$\\mathbb{F}_4$」にするか「零因子を持つ環」にするかを分ける**のである。

<a id="fig-32-01"></a>
::: figure fig-32-01 対話型図解 32.1：既約な法と可約な法がつくる剰余環$\\mathbb{F}_p[T]/(f(T))$の対比——$\\mathbb{F}_4$の誕生と零因子の罠
既定の$\\mathbb{F}_2[T]/(T^2 + T + 1)$と$\\mathbb{F}_2[T]/(T^2 + T)$の対比で元$T$を選ぶと、乗法表では左の$T$の行に$1$が現れて逆元$T + 1$を持つのに対し、右では$T(T + 1) = 0$となって$1$が消え零因子が現れる。一方、加法表では左右が一致し、既約性と可約性の違いが乗法構造だけに現れることがわかる。
:::

本章で私たちが手に入れたのは、「素数$p$から素体$\\mathbb{F}_p$を作り、さらに与えられた既約多項式$P(T) \\in \\mathbb{F}[T]$から剰余体$\\mathbb{F}[T]/(P(T))$（とくに$\\mathbb{F}_4$）を構成する」という具体的な製造装置である。多項式環$\\mathbb{F}_q[T]$では、こうして既約性を判定できるモニック既約多項式が整数の「素数」の役割を担い、第VI部の後半（<!--ch:frobenius-orbits..frobenius-function-field-->[第34章](./ch34-frobenius-orbits.md)〜[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）ではまさにこれらの既約多項式を数えてゼータ関数と平方根誤差を導くことになる。

しかしここで、次の$3$つの本質的な問いが自然に立ち現れる。第$1$に、任意の素数べき$p^r$（$r \\in \\mathbb{N}$）に対して位数$p^r$の体は必ず存在するのか。実際、<!--ex:polynomial-rings#exr-32-2|問題 {n}.2-->[問題 32.2](../exercises/ex32.md#exr-32-2)<!--/ex--> (3)で確かめるように、ユークリッド型の構成だけではいくらでも大きい次数の既約多項式があることは言えても、指定した次数$r$の既約多項式の存在までは保証できない。第$2$に、$6$個や$10$個のように素数べきでない有限位数の体はそもそも存在しないのか。第$3$に、同じ次数の既約多項式が複数あるとき（たとえば$\\mathbb{F}_3[T]$の$2$次既約多項式$T^2 + 1$と$T^2 + T + 2$）、それらから作られる体はすべて同型になるのか。これらの問いを循環論法なしで一気に解き明かすのが、次章（<!--ch:finite-fields-->[第33章](./ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->）の課題である。

---

<a id="sec-32-6"></a>
## §32.6 演習問題

---

<a id="col-32-01"></a>
::: info 章末余白コラム：デデキントのイデアルとシュタイニッツの抽象体論（1910年）——整数と多項式を貫く公理化
#### 1. クンマーの理想数からデデキントのイデアルへ

本章の後半で示したように、体上の$1$変数多項式環$\\mathbb{F}[T]$にはユークリッドの互除法があり、任意の非零多項式は最高次係数にモニック既約多項式の積（定数のときは空積$1$）を掛けた形へ、因子の順序を除き一意に分解される（<!--ref:polynomial-rings#thm-32-1|定理 {n}.1-->[定理 32.1](#thm-32-1)<!--/ref-->）。しかし一般の環では、この元の一意分解が成り立たないことがある（<!--ref:polynomial-rings#thm-32-1|定理 {n}.1-->[定理 32.1](#thm-32-1)<!--/ref--> (1)の右注釈で触れた$\\mathbb{Z}[\\sqrt{-5}]$の$2 \\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})$はその代表例である）。

19世紀に円分整数の分解破綻へ直面した**エルンスト・クンマー**（Ernst Kummer）は、分解を回復するために「理想的な素因数（理想数）」を導入した。これを環の内部に実在する部分集合として再定式化したのが**リヒャルト・デデキント**（Richard Dedekind）であり、クンマーの「理想数」に由来してその部分集合を**イデアル**（Ideal）と名付けた（[\`[IdealHist]\`](../references/bibliography.md#bib-idealhist)）。整数環$\\mathbb{Z}$や多項式環$\\mathbb{F}[T]$ではすべてのイデアルが$1$元で生成される単項イデアルであるが、イデアルを公理的に定義しておくことで、単項でないイデアルが現れる一般の環でも「素イデアル」「極大イデアル」「剰余環」という統一的な言語（<!--ref:polynomial-rings#def-32-2|定義 {n}.2-->[定義 32.2](#def-32-2)<!--/ref-->）がそのまま機能するようになる。

#### 2. ウェーバーの定義とシュタイニッツの1910年論文

一方、「体」という概念を現代的な公理系として明確に定式化する流れは19世紀末から20世紀初頭にかけて整えられた。**ハインリヒ・ウェーバー**（Heinrich Weber）は、数体・関数体・有限体といった具体的な対象を共通に扱うために抽象的な体の定義を提示した。これに対し、ドイツの数学者**エルンスト・シュタイニッツ**（Ernst Steinitz）は1910年に『クレレ誌』へ発表した記念碑的論文 *"Algebraische Theorie der Körper"*（[\`[Ste1910]\`](../references/bibliography.md#bib-ste1910)）において、数の具体的な構成からいったん離れて体の公理そのものを出発点に据え、素体・標数・超越拡大と代数拡大・分離性・代数的閉包に至る**抽象体論を一般的な理論として体系化した**（ウェーバーによる公理的定義の提示とシュタイニッツによる一般理論としての展開の区別については、[\`[Roq10]\`](../references/bibliography.md#bib-roq10) pp. 2–3 を参照）。

本書の第VI部でも、まずは本章で具体的な環・イデアル・多項式環から$\\mathbb{F}_p$と$\\mathbb{F}_4$を手で構成し、続く<!--ch:finite-fields-->[第33章](./ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->で抽象的な有限体の構造と一意性を証明する。具体的な構成と公理的な一般理論という両輪が揃って初めて、有限体から代数曲線・数体へと貫く後の議論が揺るぎない土台を得るのである。
:::
`,m=`# 第<!--chnum:polynomial-rings-->32<!--/chnum-->章 演習問題

<a id="exr-32-1"></a>
### 問題 32.1（計算・構成｜★★☆）
素体$\\mathbb{F}_2 = \\{0, 1\\}$（$1 + 1 = 0,\\ -1 = 1$）上の多項式環$\\mathbb{F}_2[T]$において、既約多項式による体の構成と可約多項式による商環の振る舞いを手計算で確かめよう。

1. $\\mathbb{F}_2[T]$における次数$1, 2, 3$のモニック多項式（計$2 + 4 + 8 = 14$個）をすべて書き出し、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)および<!--ref:polynomial-rings#thm-32-1|定理 {n}.1-->[定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)に従って既約多項式と可約多項式の標準分解をすべて決定せよ。さらに$4$次多項式$T^4 + T^2 + 1 \\in \\mathbb{F}_2[T]$が$\\mathbb{F}_2$内に根を持たないにもかかわらず可約であることを確かめよ。
2. $3$次既約多項式$P(T) := T^3 + T + 1 \\in \\mathbb{F}_2[T]$を用いて$8$元の体$\\mathbb{F}_2[T]/(P(T))$（ここではこれを$\\mathbb{F}_8$と記す。位数$8$の体が同型を除き一意であることは<!--ch:finite-fields-->[第33章](../chapters/ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->で証明する）を構成し、$\\alpha := T + (P(T))$とおく（$\\alpha^3 = \\alpha + 1$）。
   (a) $\\alpha^0, \\alpha^1, \\alpha^2, \\dots, \\alpha^6$をすべて$c_0 + c_1\\alpha + c_2\\alpha^2$（$c_j \\in \\mathbb{F}_2$）の形で表し、$\\alpha^k = 1$となる最小の正整数が$7$であって$\\mathbb{F}_8^\\times := \\mathbb{F}_8 \\setminus \\{0\\}$のすべての元が$\\alpha$のべき乗として得られることを確かめよ。
   (b) $f(T) := T^2 + T + 1$と$P(T) = T^3 + T + 1$に対してユークリッドの互除法および逆算を実行し、$A(T)f(T) + B(T)P(T) = 1$を満たす$A, B \\in \\mathbb{F}_2[T]$を求めよ。さらにその結果から得られる$(\\alpha^2 + \\alpha + 1)^{-1}$が、(a)のべき乗表による値と一致することを検算せよ。
3. 可約な$3$次多項式$Q(T) := T^3 + 1 \\in \\mathbb{F}_2[T]$による$8$元の剰余環$R := \\mathbb{F}_2[T]/(Q(T))$（$u := T + (Q(T)),\\ u^3 = 1$）を考える。$R$の$8$個の元$a + bu + cu^2$（$a, b, c \\in \\mathbb{F}_2$）を、零元$0$、単元（可逆元）、および零因子へ完全に分類し、単元についてその逆元を、零因子について積が$0$になる非零の相棒をすべて明示せよ。さらに単項イデアル$(Q(T))$が極大イデアルでないことを$(Q(T)) \\subsetneq J \\subsetneq \\mathbb{F}_2[T]$となる中間イデアル$J$を具体的に挙げて説明せよ。

::: details ヒント
1. $1$次モニック多項式はすべて既約であり、$2$次・$3$次多項式が既約であるための必要十分条件は$\\mathbb{F}_2$内に根を持たないこと（$4$次式は$2$次既約多項式の平方を展開して確かめる）である。
2. (a)は$\\alpha^3 = \\alpha + 1$を繰り返し適用して次数を下げ、$1 \\le k \\le 6$で$1$に戻らないことを確認し、(b)は互除法の除算の等式を逆向きに代入してベズーの等式を作る。
3. $T^3 + 1 = (T + 1)(T^2 + T + 1)$の因子と代表元$g(T)$が共通因子を持つかどうかで単元と零因子に分類し、$(Q(T))$を含む真の中間イデアルには真の因子で生成される単項イデアルをとる。
:::

::: details 解答
1. $\\mathbb{F}_2[T]$における$1$次・$2$次・$3$次のモニック多項式すべて（$2 + 4 + 8 = 14$個）を、$f(0) = 0$（$T$を因子に持つか）、$f(1) = 0$（$T + 1$を因子に持つか）に注意して分類する（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$2$次・$3$次は無根 $\\iff$ 既約であり、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)より分解はモニック既約因子の積として一意である）。
   - **$1$次（$2$個・すべて既約）**
     $T$、および$T + 1$。
   - **$2$次（$4$個・既約$1$個、可約$3$個）**
     $T^2$（可約）、$T^2 + T = T(T + 1)$（可約）、$T^2 + 1 = (T + 1)^2$（可約）、および$T^2 + T + 1$（$0 \\mapsto 1,\\ 1 \\mapsto 1$ゆえ**既約**）。
   - **$3$次（$8$個・既約$2$個、可約$6$個）**
     定数項$0$の$4$個はすべて$T$で割り切れる：
     $$
     \\begin{aligned}
     T^3 &= T \\cdot T \\cdot T \\quad (\\text{標準分解 } T^3), \\\\
     T^3 + T &= T(T^2 + 1) = T(T + 1)^2, \\\\
     T^3 + T^2 &= T^2(T + 1), \\\\
     T^3 + T^2 + T &= T(T^2 + T + 1).
     \\end{aligned}
     $$
     定数項$1$の$4$個では、$1$を代入して$0$になるもの（項の個数が偶数のもの）が可約、奇数個のものが既約である：
     $$
     \\begin{aligned}
     T^3 + 1 &= (T + 1)(T^2 + T + 1) \\quad (\\text{可約}), \\\\
     T^3 + T^2 + T + 1 &= (T + 1)(T^2 + 1) = (T + 1)^3 \\quad (\\text{可約}), \\\\
     T^3 + T + 1 &: 0 \\mapsto 1,\\ 1 \\mapsto 1 \\quad (\\text{既約}), \\\\
     T^3 + T^2 + 1 &: 0 \\mapsto 1,\\ 1 \\mapsto 1 \\quad (\\text{既約}).
     \\end{aligned}
     $$
   - **$4$次の反例**
     $\\mathbb{F}_2$上の既約$2$次多項式$T^2 + T + 1$を$2$乗して展開すると、$\\mathbb{F}_2$では$1 + 1 = 0$であるから
     $$
     \\begin{aligned}
     (T^2 + T + 1)^2
     &= T^4 + T^2 + 1 + 2T^3 + 2T^2 + 2T \\\\
     &= T^4 + T^2 + 1
     \\end{aligned}
     $$
     となる。$f(T) := T^4 + T^2 + 1$は$f(0) = 1 \\ne 0$かつ$f(1) = 1 + 1 + 1 = 1 \\ne 0$と$\\mathbb{F}_2$に根を$1$つも持たないが、$2$次既約多項式の平方へ分解する可約多項式である。

2. **(a)** $\\alpha^3 + \\alpha + 1 = 0$すなわち$\\alpha^3 = \\alpha + 1$（$\\mathbb{F}_2$では$1 + 1 = 0$より$-1 = 1$）を順次適用すると、
   $$
   \\begin{aligned}
   \\alpha^0 &= 1, \\\\
   \\alpha^1 &= \\alpha, \\\\
   \\alpha^2 &= \\alpha^2, \\\\
   \\alpha^3 &= \\alpha + 1, \\\\
   \\alpha^4 &= \\alpha(\\alpha + 1) = \\alpha^2 + \\alpha, \\\\
   \\alpha^5 &= \\alpha(\\alpha^2 + \\alpha) = \\alpha^3 + \\alpha^2 = \\alpha^2 + \\alpha + 1, \\\\
   \\alpha^6 &= \\alpha(\\alpha^2 + \\alpha + 1) = \\alpha^3 + \\alpha^2 + \\alpha = (\\alpha + 1) + \\alpha^2 + \\alpha = \\alpha^2 + 1, \\\\
   \\alpha^7 &= \\alpha(\\alpha^2 + 1) = \\alpha^3 + \\alpha = (\\alpha + 1) + \\alpha = 1
   \\end{aligned}
   $$
   となる。$1 \\le k \\le 6$に対して$\\alpha^k$はすべて相異なり$1$に等しくなく、$\\alpha^7 = 1$となるから、$\\alpha^k = 1$となる最小の正整数は$7$であり、$\\alpha^0, \\alpha^1, \\dots, \\alpha^6$がちょうど$\\mathbb{F}_8^\\times$の$7$個すべての元を尽くす（<!--ch:finite-fields-->[第33章](../chapters/ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->で導入する用語で$\\alpha$は$\\mathbb{F}_8^\\times$の位数$7$の原始元である）。

   **(b)** $P(T) = T^3 + T + 1$と$f(T) = T^2 + T + 1$にユークリッドの互除法を実行する。
   - **第$1$段階**
     $(T + 1)(T^2 + T + 1) = T^3 + 2T^2 + 2T + 1 = T^3 + 1$（$\\mathbb{F}_2[T]$上）であるから、
     $$
     T^3 + T + 1 = (T + 1)(T^2 + T + 1) + T.
     $$
   - **第$2$段階**
     $T^2 + T + 1$を$T$で割ると、
     $$
     T^2 + T + 1 = (T + 1)T + 1.
     $$
   最後の非零余りが$1$（すでにモニック）であるため、$\\gcd(P, f) = 1$である。次に逆算を行うと、$T = (T^3 + T + 1) + (T + 1)(T^2 + T + 1)$（$\\mathbb{F}_2$では$-1 = +1$）を第$2$段階の式$1 = (T^2 + T + 1) + (T + 1)T$に代入して、
   $$
   \\begin{aligned}
   1
   &= (T^2 + T + 1) + (T + 1)\\bigl((T^3 + T + 1) + (T + 1)(T^2 + T + 1)\\bigr) \\\\
   &= \\bigl(1 + (T + 1)^2\\bigr)(T^2 + T + 1) + (T + 1)(T^3 + T + 1) \\\\
   &= T^2 (T^2 + T + 1) + (T + 1)(T^3 + T + 1)
   \\end{aligned}
   $$
   を得る（ここで$1 + (T + 1)^2 = 1 + T^2 + 1 = T^2$を用いた）。したがって$A(T) = T^2$、$B(T) = T + 1$が求める多項式であり、両辺に$\\alpha$を代入すると$P(\\alpha) = 0$より$\\alpha^2(\\alpha^2 + \\alpha + 1) = 1$、すなわち
   $$
   (\\alpha^2 + \\alpha + 1)^{-1} = \\alpha^2
   $$
   が得られる。一方(a)のべき乗表では$\\alpha^2 + \\alpha + 1 = \\alpha^5$かつ$\\alpha^7 = 1$であるから、$(\\alpha^5)^{-1} = \\alpha^{7 - 5} = \\alpha^2$となり完全に一致する（実際に$\\alpha^2(\\alpha^2 + \\alpha + 1) = \\alpha^4 + \\alpha^3 + \\alpha^2 = (\\alpha^2 + \\alpha) + (\\alpha + 1) + \\alpha^2 = 1$も直接確かめられる）。

3. $R = \\mathbb{F}_2[T]/(T^3 + 1)$の元は<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)により$g(u) = a + bu + cu^2$（$a, b, c \\in \\mathbb{F}_2$）とただ$1$通りに表され、$u^3 = 1$に従って計算する。(1)より$T^3 + 1 = (T + 1)(T^2 + T + 1)$である。
   - **零元（$1$個）**
     $0$。
   - **単元（$3$個）**
     $1,\\ u,\\ u^2$。実際、$1\\cdot 1 = 1$および$u\\cdot u^2 = u^3 = 1$より、それぞれの逆元は$1^{-1} = 1$、$u^{-1} = u^2$、$(u^2)^{-1} = u$である。
   - **零因子（$4$個）**
     $1 + u,\\ 1 + u^2,\\ u + u^2,\\ 1 + u + u^2$。
     実際、これら$4$元はすべて非零であり、$u^3 = 1$と$1 + 1 = 0$を用いて積を計算すると、
     $$
     \\begin{aligned}
     (1 + u)(1 + u + u^2) &= 1 + u + u^2 + u + u^2 + u^3 = 1 + 1 = 0, \\\\
     (1 + u^2)(1 + u + u^2) &= 1 + u + u^2 + u^2 + u^3 + u^4 = 1 + 1 + u + u = 0, \\\\
     (u + u^2)(1 + u + u^2) &= u(1 + u)(1 + u + u^2) = u \\cdot 0 = 0
     \\end{aligned}
     $$
     が成り立つ。さらに非零の相棒がこれら以外にないことを示すため、零因子同士の積をすべて確かめる。単元$1, u, u^2$を用いると
     $$
     \\begin{aligned}
     u(1 + u) &= u + u^2, \\\\
     u^2(1 + u) &= 1 + u^2
     \\end{aligned}
     $$
     と書けるため、$1 + u,\\ u + u^2,\\ 1 + u^2$の$3$元はいずれも$1 + u$の単元倍である。したがって任意の$c_1, c_2 \\in \\{1, u, u^2\\}$について$\\bigl(c_1(1 + u)\\bigr)\\bigl(c_2(1 + u)\\bigr) = c_1 c_2 (1 + u)^2$となるが、$(1 + u)^2 = 1 + u^2 \\ne 0$であり単元$c_1 c_2$を掛けても零にならないため、これら$3$元同士（同じ元同士の平方を含む）の積はすべて非零である。また最後の$1 + u + u^2$は
     $$
     (1 + u + u^2)^2 = 1 + u^2 + u^4 = 1 + u^2 + u \\ne 0
     $$
     と冪等元であり、単元$1, u, u^2$との積は逆元の存在から非零である。よって$1 + u,\\ 1 + u^2,\\ u + u^2$それぞれの非零の相棒は$1 + u + u^2$のみであり、逆に$1 + u + u^2$の非零の相棒は$1 + u,\\ 1 + u^2,\\ u + u^2$の$3$個に限られる。
   - **極大イデアルでない理由**
     <!--ref:polynomial-rings#lem-32-1|第{n}章 補題 {n}.1-->[第32章 補題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (2)により$R$が体でないことは$(T^3 + 1)$が極大イデアルでないことと同値である。実際、$Q(T) = (T + 1)(T^2 + T + 1)$は真の因子$T + 1$および$T^2 + T + 1$で割り切れるため、$J_1 := (T + 1)$（あるいは$J_2 := (T^2 + T + 1)$）をとると、$T + 1 \\notin (T^3 + 1)$かつ$1 \\notin (T + 1)$ゆえ真の包含関係
     $$
     (T^3 + 1) \\subsetneq (T + 1) \\subsetneq \\mathbb{F}_2[T]
     $$
     （および$(T^3 + 1) \\subsetneq (T^2 + T + 1) \\subsetneq \\mathbb{F}_2[T]$）が成り立つ。よって$(T^3 + 1)$は極大イデアルではない。$\\blacksquare$
:::

---

<a id="exr-32-2"></a>
### 問題 32.2（証明｜★★☆）
有限可換環における単元と零因子の二分法、多項式環の中国剰余定理、そして既約多項式の無限性について、次を厳密に証明せよ。

1. **有限可換環における単元と零因子の二分法**
   <!--ref:polynomial-rings#lem-32-1|第{n}章 補題 {n}.1-->[第32章 補題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (4)では左乗法写像$L_a(x) := ax$によって有限整域が体になることを証明した。これを一般の有限非自明可換環$R$（$\\#R < \\infty,\\ 1_R \\ne 0_R$）へ広げ、任意の非零元$a \\in R \\setminus \\{0_R\\}$に対して次の$3$条件が同値であることを証明せよ：
   - (a) $a \\in R^\\times$（$a$は単元である）。
   - (b) $L_a\\colon R \\to R$（$L_a(x) := ax$）は単射である。
   - (c) $L_a\\colon R \\to R$は全射である。
   さらにここから、**$R$のすべての非零元は単元か零因子のどちらか一方のみに必ず分類される**ことを導き、$R = \\mathbb{Z}/6\\mathbb{Z}$の非零元$5$個にこの二分法を当てはめて単元と零因子を確かめよ。一方、無限整域である$\\mathbb{Z}$（$a = 2$）や$\\mathbb{F}_2[T]$（$a = T$）ではこの二分法と$L_a$のどの性質が崩れて「単元でも零因子でもない非零元」が現れるかを説明せよ。
2. **多項式環$\\mathbb{F}[T]$の中国剰余定理**
   体$\\mathbb{F}$上の互いに素な$2$つの多項式$f, g \\in \\mathbb{F}[T]$（$\\gcd(f, g) = 1$）を考える。直積集合$S := (\\mathbb{F}[T]/(f)) \\times (\\mathbb{F}[T]/(g))$に成分ごとの加法と乗法を入れた直積環に対し、写像
   $$
   \\begin{aligned}
   \\Phi\\colon \\mathbb{F}[T] &\\to \\bigl(\\mathbb{F}[T]/(f)\\bigr) \\times \\bigl(\\mathbb{F}[T]/(g)\\bigr), \\\\
   h(T) &\\mapsto \\bigl(h + (f),\\ h + (g)\\bigr)
   \\end{aligned}
   $$
   は環準同型であり、$\\ker\\Phi = (fg)$かつ全射であることを示して環同型
   $$
   \\mathbb{F}[T]/(fg) \\cong \\bigl(\\mathbb{F}[T]/(f)\\bigr) \\times \\bigl(\\mathbb{F}[T]/(g)\\bigr)
   $$
   を証明せよ。さらに<!--ex:polynomial-rings#exr-32-1|問題 {n}.1-->[問題 32.1](#exr-32-1)<!--/ex--> (3)の環$\\mathbb{F}_2[T]/(T^3 + 1)$が$\\mathbb{F}_2 \\times \\mathbb{F}_4$と同型になることから、単元数が$1 \\times 3 = 3$、非零零因子数が$4$となる仕組みを再確認せよ。
3. **既約多項式の無限性（ユークリッドの論法と限界）**
   任意の体$\\mathbb{F}$上の多項式環$\\mathbb{F}[T]$にはモニック既約多項式が無限に多く存在することを、有限個のモニック既約多項式$P_1, \\dots, P_k$に対して$P(T) := P_1(T)\\cdots P_k(T) + 1$を考える<!--ref:preface#thm-1-1|{label} 定理 {n}.1-->[第1章 定理 1.1](../chapters/ch01-preface.md#thm-1-1)<!--/ref-->（ユークリッドの定理）と同じ論法で証明せよ。さらに元が$q$個ある体$\\mathbb{F}$（$\\#\\mathbb{F} = q < \\infty$）の場合に、この論法だけでは「いくらでも大きい次数のモニック既約多項式が存在すること」は言えても、なぜ「**すべての**正整数$n \\in \\mathbb{N}$に対して次数$n$のモニック既約多項式が存在する」ことはここまでの方法だけからは言えないのかを説明せよ（一般の有限体の存在と任意次数の既約多項式の存在は<!--ch:finite-fields-->[第33章](../chapters/ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->への問いとする）。

::: details ヒント
1. 有限集合上の自己写像$L_a\\colon R \\to R$に対して「単射 $\\iff$ 全射」が成り立つことと、$L_a$が単射でないときに$ax = ay$（$x \\ne y$）から$a(x - y) = 0_R$と零因子の相棒$b := x - y \\ne 0_R$が見つかることを組み合わせる。無限整域$\\mathbb{Z},\\ \\mathbb{F}_2[T]$では「単射 $\\implies$ 全射」が崩れる段階と対比する。
2. $\\ker\\Phi = (f) \\cap (g) = (fg)$と全射性をベズーの等式$Af + Bg = 1$から示し、<!--ref:polynomial-rings#prop-32-1|命題 {n}.1-->[命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)の準同型定理で直積環との同型を導く。
3. $\\deg P = \\sum_{j=1}^k \\deg P_j \\ge 1$より$P$の既約因子$Q(T)$が元の有限集合に属せないことを導き、有限個の元からなる体$\\mathbb{F}$で$P_1 \\cdots P_k + 1$から得られる$Q(T)$の次数を指定値$n$に制御できるかを小さい例で確かめる。
:::

::: details 解答
1. $R$を有限非自明可換環（$\\#R < \\infty,\\ 1_R \\ne 0_R$）とし、任意の非零元$a \\in R \\setminus \\{0_R\\}$をとって左乗法写像
   $$
   L_a\\colon R \\to R, \\qquad L_a(x) := ax
   $$
   を考える。$3$条件の同値を **(a) $\\implies$ (b) $\\implies$ (c) $\\implies$ (a)** の順に証明する。
   - **(a) $\\implies$ (b)**：$a \\in R^\\times$として逆元$a^{-1} \\in R$をとる。$L_a(x) = L_a(y)$すなわち$ax = ay$ならば、両辺に左から$a^{-1}$を掛けて$x = (a^{-1}a)x = (a^{-1}a)y = y$を得る。よって$L_a$は単射である。
   - **(b) $\\implies$ (c)**：$R$は有限集合であるから、鳩の巣原理により$R$から自分自身への単射$L_a$は必ず全単射、とくに全射である。
   - **(c) $\\implies$ (a)**：$L_a$が全射であれば、単位元$1_R \\in R$に対して$L_a(b) = 1_R$すなわち$ab = 1_R$を満たす元$b \\in R$が存在するため、$a \\in R^\\times$である。

   続いて非零元の二分法を導く。すでに<!--ref:polynomial-rings#def-32-1|第{n}章 定義 {n}.1-->[第32章 定義 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->で見た通り、非自明環では単元が零因子になることはない（$au = 1_R$かつ$ab = 0_R$なら$b = (ua)b = u(ab) = 0_R$となるため）。したがって単元でも零因子でもある非零元は存在しない。いま$a \\in R \\setminus \\{0_R\\}$が単元でない（$a \\notin R^\\times$）とすると、上の同値性より$L_a$は単射ではない。ゆえに相異なる$2$元$x \\ne y$（$x, y \\in R$）が存在して$ax = ay$、すなわち$b := x - y \\ne 0_R$に対して
   $$
   ab = a(x - y) = ax - ay = 0_R
   $$
   が成り立つため、$a$は必ず零因子になる。以上により有限非自明可換環$R$のすべての非零元は単元か零因子のどちらか一方に排他的に分類される。

   これを$R = \\mathbb{Z}/6\\mathbb{Z}$に当てはめると、$\\overline{1}\\cdot\\overline{1} = \\overline{1}$および$\\overline{5}\\cdot\\overline{5} = \\overline{25} = \\overline{1}$ゆえ$\\overline{1}, \\overline{5}$は単元（$L_{\\overline{1}}, L_{\\overline{5}}$は全単射）であり、残る非零元$\\overline{2}, \\overline{3}, \\overline{4}$はそれぞれ$\\overline{2}\\cdot\\overline{3} = \\overline{0},\\ \\overline{3}\\cdot\\overline{2} = \\overline{0},\\ \\overline{4}\\cdot\\overline{3} = \\overline{0}$を満たす零因子（$L_{\\overline{2}}, L_{\\overline{3}}, L_{\\overline{4}}$は非単射で像の大きさが$3, 2, 3$に潰れる）となって確かに二分される。

   一方、無限整域$D = \\mathbb{Z}$（あるいは$D = \\mathbb{F}_2[T]$）では、$a = 2$（あるいは$a = T$）に対して写像$L_a\\colon D \\to D$は整域性（簡約律）から **(b) 単射**を満たすため$a$は零因子ではない。にもかかわらず、無限集合上では「単射 $\\implies$ 全射」である **(b) $\\implies$ (c)** が成り立たず、実際$\\operatorname{Im}(L_2) = 2\\mathbb{Z} \\subsetneq \\mathbb{Z}$は$1$を含まない（同様に$T\\mathbb{F}_2[T] \\subsetneq \\mathbb{F}_2[T]$は$1$を含まない）。そのため$2 \\in \\mathbb{Z}$や$T \\in \\mathbb{F}_2[T]$は「単元でも零因子でもない非零元」になるのである。

2. $S := (\\mathbb{F}[T]/(f)) \\times (\\mathbb{F}[T]/(g))$の加法と乗法は成分ごとに定義され、零元は$(0 + (f),\\, 0 + (g))$、乗法単位元は$(1 + (f),\\, 1 + (g))$である。$\\Phi(h) = (h + (f),\\, h + (g))$について、$\\Phi(1) = (1 + (f),\\, 1 + (g))$、$\\Phi(h_1 + h_2) = \\Phi(h_1) + \\Phi(h_2)$、$\\Phi(h_1 h_2) = \\Phi(h_1)\\Phi(h_2)$が成分ごとの剰余環の演算定義から成り立つため、$\\Phi$は環準同型である。

   次に$\\ker\\Phi$を決定する。$h \\in \\ker\\Phi \\iff h \\in (f) \\text{ かつ } h \\in (g)$（すなわち$f \\mid h$かつ$g \\mid h$）である。$f$と$g$が互いに素（$\\gcd(f, g) = 1$）であるから、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)より$A(T)f(T) + B(T)g(T) = 1$を満たす$A, B \\in \\mathbb{F}[T]$が存在する。$f \\mid h$かつ$g \\mid h$ならば$h = f h_1 = g h_2$とおけて、
   $$
   h = h\\cdot(Af + Bg) = A f (g h_2) + B g (f h_1) = (A h_2 + B h_1)fg \\in (fg)
   $$
   を得る。逆に$h \\in (fg)$なら明らかに$f \\mid h$かつ$g \\mid h$ゆえ$h \\in \\ker\\Phi$である。よって$\\ker\\Phi = (fg)$が確定した。

   続いて$\\Phi$の全射性を示す。$S$の任意の元$(r_1 + (f),\\, r_2 + (g))$（$r_1, r_2 \\in \\mathbb{F}[T]$）をとる。上のベズーの等式$Af + Bg = 1$を用いて
   $$
   h(T) := r_1(T) B(T) g(T) + r_2(T) A(T) f(T) \\in \\mathbb{F}[T]
   $$
   とおくと、$Bg = 1 - Af$より
   $$
   \\begin{aligned}
   h(T) - r_1(T) &= r_1(T)(Bg - 1) + r_2(T)Af = (-r_1 A + r_2 A)f \\in (f), \\\\
   h(T) - r_2(T) &= r_1(T)Bg + r_2(T)(Af - 1) = (r_1 B - r_2 B)g \\in (g)
   \\end{aligned}
   $$
   が成り立つ。したがって$\\Phi(h) = (r_1 + (f),\\, r_2 + (g))$であり、$\\Phi$は全射である。よって環の準同型定理（<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)）により、$\\overline{\\Phi}\\colon \\mathbb{F}[T]/(fg) \\xrightarrow{\\sim} (\\mathbb{F}[T]/(f)) \\times (\\mathbb{F}[T]/(g))$は環同型である。

   これを<!--ex:polynomial-rings#exr-32-1|問題 {n}.1-->[問題 32.1](#exr-32-1)<!--/ex--> (3)の$Q(T) = T^3 + 1 = (T + 1)(T^2 + T + 1)$（$f = T + 1,\\ g = T^2 + T + 1$は互いに異なる既約多項式ゆえ$\\gcd(f, g) = 1$）に適用すると、
   $$
   \\mathbb{F}_2[T]/(T^3 + 1) \\cong \\bigl(\\mathbb{F}_2[T]/(T + 1)\\bigr) \\times \\bigl(\\mathbb{F}_2[T]/(T^2 + T + 1)\\bigr) \\cong \\mathbb{F}_2 \\times \\mathbb{F}_4
   $$
   となる。直積環$A \\times B$において$(a, b)$が単元であることと$a \\in A^\\times$かつ$b \\in B^\\times$は同値であるから、$\\mathbb{F}_2 \\times \\mathbb{F}_4$の単元は$\\mathbb{F}_2^\\times \\times \\mathbb{F}_4^\\times$の$1 \\times 3 = 3$個に限られる。また非零元$(a, b) \\ne (0, 0)$のうち単元でない元は「$a = 0$かつ$b \\ne 0$」（$3$個）または「$a \\ne 0$かつ$b = 0$」（$1$個）の計$4$個であり、これらは互いに掛け合うと$(0, b)(a, 0) = (0, 0)$となって$0$に潰れる零因子である。これが<!--ex:polynomial-rings#exr-32-1|問題 {n}.1-->[問題 32.1](#exr-32-1)<!--/ex--> (3)で得た「零元$1$個・単元$3$個・零因子$4$個」の正体である。

3. モニック既約多項式が有限個しか存在しなかったと仮定し、その全体を$\\{P_1(T), P_2(T), \\dots, P_k(T)\\}$とする。まず$k = 0$（モニック既約多項式が$1$つもない）ことはあり得ない（$T \\in \\mathbb{F}[T]$は次数$1$ゆえ常に既約であるため、$k \\ge 1$である）。そこで
   $$
   P(T) := P_1(T) P_2(T) \\cdots P_k(T) + 1 \\in \\mathbb{F}[T]
   $$
   を定める。各$P_j$は$\\deg P_j \\ge 1$であるから、$\\deg P = \\sum_{j=1}^k \\deg P_j \\ge 1$であり、$P$は定数ではない。<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (2)により$P(T)$は少なくとも$1$つのモニック既約多項式$Q(T) \\in \\mathbb{F}[T]$で割り切れる（すなわち$Q \\mid P$）。

   もし$Q \\in \\{P_1, \\dots, P_k\\}$（たとえば$Q = P_j$）であったとすると、$Q$は積$P_1 \\cdots P_k$を割り切り、さらに$Q \\mid P$でもあるから、その差
   $$
   P(T) - P_1(T) \\cdots P_k(T) = 1
   $$
   をも割り切らねばならない。ところが$Q \\mid 1$と$\\deg Q \\ge 1$は次数公式$\\deg 1 = 0 = \\deg Q + \\deg H \\ge 1$に矛盾する。したがって$Q \\notin \\{P_1, \\dots, P_k\\}$となり、元のリストに含まれない新たなモニック既約多項式が存在する。よってモニック既約多項式は無限に多く存在する。

   次に元が$q$個ある体$\\mathbb{F}$（$\\#\\mathbb{F} = q < \\infty$）の場合の限界を確かめる。次数$d$以下の$\\mathbb{F}$上のモニック多項式は各次数の係数が$q$通りずつしかないため有限個（合計$\\sum_{m=0}^d q^m$個）しか存在しない。いま証明した通りモニック既約多項式は無限個存在するから、次数を任意に$d$以下に制限した有限集合に含まれない既約多項式が必ず見つかり、したがって任意に大きい次数のモニック既約多項式が存在することまでは分かる。しかしユークリッド型の多項式$P(T) = P_1 \\cdots P_k + 1$から取り出される新しい既約因子$Q(T)$の次数$\\deg Q$を任意の指定値$n$に合わせることは一般にはできない（たとえば$\\mathbb{F}_2[T]$上の$1$次既約多項式すべて$P_1 = T,\\ P_2 = T + 1$から$P(T) = T(T + 1) + 1 = T^2 + T + 1$を作ると、$P$は$2$次の既約多項式であって$3$次の既約多項式は現れない）。したがって、指定したすべての正整数$n \\in \\mathbb{N}$に対して次数$n$のモニック既約多項式が存在することはこのユークリッド型の論法だけからは言えず、本書では次章（<!--ch:finite-fields-->[第33章](../chapters/ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->）で導入する有限体の分解体と乗法群の構造理論を用いて証明する。$\\blacksquare$
:::

---

<a id="exr-32-3"></a>
### 問題 32.3（計算・確認｜★☆☆）
非整域$R := \\mathbb{Z}/6\\mathbb{Z} = \\{\\overline{0}, \\overline{1}, \\overline{2}, \\overline{3}, \\overline{4}, \\overline{5}\\}$に対し、分母が$\\overline{0}$でないことだけを課した集合$R \\times (R \\setminus \\{\\overline{0}\\})$上に交差積の関係$(a, b) \\sim (c, d) \\iff ad = bc$を定める。

1. $3$つの組$(\\overline{1}, \\overline{1}),\\ (\\overline{2}, \\overline{2}),\\ (\\overline{4}, \\overline{1})$について、$(\\overline{1}, \\overline{1}) \\sim (\\overline{2}, \\overline{2})$かつ$(\\overline{2}, \\overline{2}) \\sim (\\overline{4}, \\overline{1})$であるにもかかわらず$(\\overline{1}, \\overline{1}) \\not\\sim (\\overline{4}, \\overline{1})$となることを確かめ、<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (2)の推移律の証明のどの段階が$d = \\overline{2}$で破綻するかを説明せよ。
2. 単項イデアル$M := (\\overline{2}) = \\{\\overline{0}, \\overline{2}, \\overline{4}\\} \\subseteq R$の剰余環$R/M$が素体$\\mathbb{F}_2$と同型であり$M$が極大イデアルであることを示したうえで、商$R/M$へ移ると上の$3$つの組と交差積の関係$\\sim$がどのように変化するかを説明せよ。

::: details ヒント
1. $R = \\mathbb{Z}/6\\mathbb{Z}$では$\\overline{4}\\cdot\\overline{2} = \\overline{8} = \\overline{2}$であり、$\\overline{2}$は$\\overline{2}\\cdot\\overline{3} = \\overline{0}$となる零因子であることから簡約律がどう崩れるかを見る。
2. 準同型$\\varphi\\colon \\mathbb{Z}/6\\mathbb{Z} \\to \\mathbb{F}_2$（$\\overline{a} \\mapsto a \\bmod 2$）と<!--ref:polynomial-rings#prop-32-1|命題 {n}.1-->[命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)・<!--ref:polynomial-rings#lem-32-1|補題 {n}.1-->[補題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (2)で$R/M \\cong \\mathbb{F}_2$を示し、零因子$\\overline{2}$が$M$に潰れることで分母集合に何が起きるかを確認する。
:::

::: details 解答
1. $R = \\mathbb{Z}/6\\mathbb{Z}$で$3$つの組の交差積をそれぞれ計算すると、分母はいずれも$\\overline{0}$ではないにもかかわらず、
   $$
   \\begin{aligned}
   \\overline{1}\\cdot\\overline{2} &= \\overline{2} = \\overline{2}\\cdot\\overline{1}
   &&\\implies (\\overline{1}, \\overline{1}) \\sim (\\overline{2}, \\overline{2}), \\\\
   \\overline{2}\\cdot\\overline{1} &= \\overline{2} = \\overline{8} = \\overline{4}\\cdot\\overline{2}
   &&\\implies (\\overline{2}, \\overline{2}) \\sim (\\overline{4}, \\overline{1}), \\\\
   \\overline{1}\\cdot\\overline{1} &= \\overline{1} \\ne \\overline{4} = \\overline{4}\\cdot\\overline{1}
   &&\\implies (\\overline{1}, \\overline{1}) \\not\\sim (\\overline{4}, \\overline{1})
   \\end{aligned}
   $$
   となり、推移律が崩壊する。
   <!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (2)の推移律の証明では、$(a, b) \\sim (c, d)$かつ$(c, d) \\sim (e, f)$から$d(af) = d(be)$を導いたあと、分母$d \\ne 0_R$と$R$の整域性から**簡約律によって両辺の$d$を約して$af = be$を得る段階**を使っている。いまの組では$d = \\overline{2} \\ne \\overline{0}$に対して$\\overline{2}(\\overline{1}\\cdot\\overline{1}) = \\overline{2} = \\overline{2}(\\overline{4}\\cdot\\overline{1})$、すなわち$\\overline{2}(\\overline{1} - \\overline{4}) = \\overline{2}\\cdot(-\\overline{3}) = \\overline{0}$までは成り立つが、$\\overline{2}$が零因子であるため簡約律が効かず、$\\overline{1} = \\overline{4}$を引き出すことができない。

2. 写像$\\varphi\\colon \\mathbb{Z}/6\\mathbb{Z} \\to \\mathbb{F}_2$を$\\varphi(\\overline{a}) := a \\bmod 2 \\in \\mathbb{F}_2$で定める。もし$\\overline{a} = \\overline{a'}$なら$6 \\mid (a - a')$、よって$2 \\mid (a - a')$であるから$\\varphi$は代表元に依らず良定義であり、加積と単位元$\\varphi(\\overline{1}) = 1$を保つ全射環準同型である。さらに$\\varphi(\\overline{a}) = 0 \\iff 2 \\mid a \\iff \\overline{a} \\in \\{\\overline{0}, \\overline{2}, \\overline{4}\\} = (\\overline{2}) = M$ゆえ$\\ker\\varphi = M$となる。したがって<!--ref:polynomial-rings#prop-32-1|命題 {n}.1-->[命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)により
   $$
   R/M = (\\mathbb{Z}/6\\mathbb{Z})/(\\overline{2}) \\cong \\mathbb{F}_2
   $$
   は体であり、<!--ref:polynomial-rings#lem-32-1|第{n}章 補題 {n}.1-->[第32章 補題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-1)<!--/ref--> (2)より$M = (\\overline{2})$は$R$の極大イデアルである。

   商$R/M \\cong \\mathbb{F}_2$へ移ると、次の$2$つのことが同時に起こる。第$1$に、悪さをしていた零因子分母$\\overline{2}$は$\\overline{2} + M = 0_{R/M}$となって零元に潰れるため、分母集合$(R/M) \\setminus \\{0_{R/M}\\} = \\{1\\}$から自動的に除外され、組$(\\overline{2}, \\overline{2})$は$(0, 0)$となって形式分数の対象から消える。第$2$に、残る組$(\\overline{1}, \\overline{1})$と$(\\overline{4}, \\overline{1})$はそれぞれ$R/M \\cong \\mathbb{F}_2$上の$(1, 1)$と$(0, 1)$に移り、$1/1 \\ne 0/1$のまま矛盾なく共存する。こうして商$R/M$が整域（体）となることで乗法の簡約律が回復し、交差積の関係$\\sim$が再び推移律を満たす同値関係となって分数体$\\operatorname{Frac}(R/M) \\cong \\mathbb{F}_2$が成立する。$\\blacksquare$
:::

---

<a id="exr-32-4"></a>
### 問題 32.4（計算｜★☆☆）
素体$\\mathbb{F}_3 = \\{0, 1, 2\\}$上の多項式環$\\mathbb{F}_3[T]$において、$P(T) := T^2 + 1$が$\\mathbb{F}_3$上で既約であることを確かめよ。さらに<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)のユークリッドの互除法および逆算を実行して$A(T)(T + 1) + B(T)(T^2 + 1) = 1$を満たす$A, B \\in \\mathbb{F}_3[T]$を求め、剰余体$\\mathbb{F}_3[T]/(T^2 + 1)$における$T + 1 + (T^2 + 1)$の乗法逆元を決定・検算せよ。

::: details ヒント
1. $\\deg(T^2 + 1) = 2$なので、$\\mathbb{F}_3 = \\{0, 1, 2\\}$の各元を代入して根がないことを確認すれば既約性がわかる。
2. $T^2 + 1$を$T + 1$で割った余りは非零定数$2 \\in \\mathbb{F}_3^\\times$になるため、$\\mathbb{F}_3$での逆元$2^{-1} = 2$を掛けてモニック化し、そのまま$A, B$を求める。
:::

::: details 解答
$\\mathbb{F}_3 = \\{0, 1, 2\\}$において$3 = 0$である。$P(T) = T^2 + 1$に$\\mathbb{F}_3$のすべての元を代入すると、
$$
\\begin{aligned}
P(0) &= 0^2 + 1 = 1 \\ne 0, \\\\
P(1) &= 1^2 + 1 = 2 \\ne 0, \\\\
P(2) &= 2^2 + 1 = 5 = 2 \\ne 0
\\end{aligned}
$$
となり、$P(T)$は$\\mathbb{F}_3$内に根を持たない。$\\deg P = 2$であるから、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)の既約判定法より$P(T) = T^2 + 1$は$\\mathbb{F}_3[T]$で既約であり、<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)により$\\mathbb{F}_3[T]/(T^2 + 1)$は体である。

次に$P(T) = T^2 + 1$と$g(T) := T + 1$に対してユークリッドの互除法を実行する。$(T + 2)(T + 1) = T^2 + 3T + 2 = T^2 + 2$および$1 - 2 = -1 = 2$に注意すると、
$$
\\begin{aligned}
T^2 + 1 &= (T + 2)(T + 1) + 2, \\\\
T + 1 &= (2T + 2)\\cdot 2 + 0
\\end{aligned}
$$
となり、$2$段階で余り$0$に達する。最後の非零余り$2$をその最高次係数$2$で割る（すなわち逆元$2^{-1} = 2 \\in \\mathbb{F}_3^\\times$を掛ける）と$2^{-1} \\cdot 2 = 2 \\cdot 2 = 4 = 1$とモニック化されるから、$\\gcd(T^2 + 1, T + 1) = 1$である。

第$1$段階の等式を$2 = (T^2 + 1) - (T + 2)(T + 1)$と書き直し、両辺に$2$を掛けてモニック化に合わせると（$\\mathbb{F}_3$で$-2 = 1$および$2 \\cdot 2 = 1$）、
$$
\\begin{aligned}
1 &= 2\\cdot 2 \\\\
&= 2\\bigl((T^2 + 1) - (T + 2)(T + 1)\\bigr) \\\\
&= (T + 2)(T + 1) + 2(T^2 + 1)
\\end{aligned}
$$
を得る。よって$A(T) = T + 2,\\ B(T) = 2$が求める多項式であり、剰余体$\\mathbb{F}_3[T]/(T^2 + 1)$における$T + 1 + (T^2 + 1)$の乗法逆元は
$$
\\bigl(T + 1 + (T^2 + 1)\\bigr)^{-1} = T + 2 + (T^2 + 1)
$$
である。実際に積を展開して検算すると、
$$
\\begin{aligned}
(T + 1)(T + 2) &= T^2 + 3T + 2 \\\\
&= T^2 + 2 \\\\
&= (T^2 + 1) + 1 \\equiv 1 \\pmod{T^2 + 1}
\\end{aligned}
$$
となり、確かに一致する。$\\blacksquare$
:::
`,r={"fig-32-01":$};export{r as figures,m as rawExerciseMarkdown,b as rawMarkdown};
