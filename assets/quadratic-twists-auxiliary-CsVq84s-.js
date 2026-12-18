const $=`# 第<!--chnum:quadratic-twists-auxiliary-->40<!--/chnum-->章 二次指標とステパノフの補助多項式——高い重複度を線形代数で作る

第VII部「曲線で平方根誤差を作る」では、<!--ch:curve-models-zeta..closed-points-euler-product-->[第36章](./ch36-curves-and-closed-points.md)〜[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->と<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->を通じて有限体上の曲線$y^2 = f(x)$の有理点個数$N_n$を定め、すべての拡大次数$n \\in \\mathbb{N}$にわたる平方根誤差評価$\\lvert N_n - (q^n + 1)\\rvert \\le C_0\\,q^{n/2}$が合同ゼータ関数版のリーマン予想および鋭いハッセ＝ヴェイユ境界$\\lvert N_n - (q^n + 1)\\rvert \\le 2g\\,q^{n/2}$と同値であること（<!--ref:congruence-zeta#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](./ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->）を確かめた。また前章<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->では、標数$p$でも高階の重複度を判定できるハッセ微分作用素$D^{(k)}$と$U_k(X)$の次数評価を用意した。では、整数$\\mathbb{Z}$に値をとる有理点個数と有限体$\\mathbb{F}_q$上の多項式の微分はどう結びつき、未知の点個数そのものに依存せずに高い重複度を持つ補助多項式を線形代数で作るにはどう設計すればよいのだろうか。

対象とするのは、奇素数$p$と正の整数$r \\in \\mathbb{N}$が定める奇素数冪$q = p^r$、および次数$d \\ge 1$の無平方多項式$f \\in \\mathbb{F}_q[X]$による**奇標数の二重被覆**$y^2 = f(x)$である。なお「超楕円曲線」は通常は種数$g \\ge 2$（$d \\ge 5$）の曲線を指し、$d = 1, 2$は種数$0$、$d = 3, 4$は種数$1$の曲線にあたる。種数$1$の曲線は$\\mathbb{F}_q$-有理点を1つ基準点に指定して初めて楕円曲線となるため（$d = 3$では唯一の無限遠有理点を基準点にとれる）、基準点の存在を論じる前に$d = 3, 4$を楕円曲線と一括せず、本章では$d \\ge 1$全体を指して「奇標数の二重被覆」と呼ぶ。

**ステパノフ法**（Stepanov's method）の証明は本章と次章<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->の2章に分けて完結させる。まず本章では、二次指標とオイラーの規準で点個数を表し（<!--ref:quadratic-twists-auxiliary#sec-40-1|§{n}.1-->[§40.1](#sec-40-1)<!--/ref-->）、**二次ひねり**によって両側の誤差評価を符号集合$\\mathcal{X}_\\sigma$の上界へ帰着する（<!--ref:quadratic-twists-auxiliary#sec-40-2|§{n}.2-->[§40.2](#sec-40-2)<!--/ref-->）。続いて2ブロック形の補助多項式$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$を導入して小規模例で動作を確認し（<!--ref:quadratic-twists-auxiliary#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->）、ハッセ微分による方程式の次数縮約（<!--ref:quadratic-twists-auxiliary#sec-40-4|§{n}.4-->[§40.4](#sec-40-4)<!--/ref-->）と次元比較$U > E$によって非零の係数組$(A, B_0) \\ne (0, 0)$を構成する（<!--ref:quadratic-twists-auxiliary#sec-40-5|§{n}.5-->[§40.5](#sec-40-5)<!--/ref-->）。

なお、線形代数・多項式環・ハッセ微分のみで完結するのは、次章の$P(X) \\ne 0$（<!--ref:stepanov#sec-41-1|第{n}章 §{n}.1-->[第41章 §41.1](./ch41-stepanov-method-proof.md#sec-41-1)<!--/ref-->）、基礎体に対するアフィン版の評価$\\lvert N_1^{\\mathrm{aff}} - q\\rvert \\le (8d + 6)\\sqrt{q}$（<!--ref:stepanov#sec-41-2|§{n}.2-->[§41.2](./ch41-stepanov-method-proof.md#sec-41-2)<!--/ref-->）、およびそれを<!--ref:stepanov#sec-41-3|§{n}.3-->[§41.3](./ch41-stepanov-method-proof.md#sec-41-3)<!--/ref-->の冒頭で各拡大体$\\mathbb{F}_{q^n}$へ適用した一様評価$\\lvert N_n^{\\mathrm{aff}} - q^n\\rvert \\le (8d + 6)q^{n/2}$までである。無限遠点を補った射影点数$N_n$の表示（<!--ref:quadratic-twists-auxiliary#thm-40-1|§{n}.2 定理 {n}.1-->[§40.2 定理 40.1](#thm-40-1)<!--/ref--> (2)）には<!--ch:curve-models-zeta-->[第36章](./ch36-curves-and-closed-points.md)<!--/ch-->の滑らかな射影モデル（[\`[Poo06]\`](../references/bibliography.md#bib-poo06) §2.8.1）を、曲線版リーマン予想とハッセ＝ヴェイユ境界（<!--ref:stepanov#sec-41-3|第{n}章 §{n}.3-->[第41章 §41.3](./ch41-stepanov-method-proof.md#sec-41-3)<!--/ref-->）にはさらに<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->の有理性・関数等式（[\`[Han96]\`](../references/bibliography.md#bib-han96) Theorem 2.4）を外部入力として用いる。標数$2$の曲線や一般の代数曲線は本書の証明範囲に含めない。

歴史上の位置づけも区別しておく。**セルゲイ・ステパノフ**（Sergei Stepanov）の1969年原論文（[\`[Ste1969]\`](../references/bibliography.md#bib-ste1969)）は有限素体$\\mathbb{F}_p$上の構成であり、1973年6月に講演され1974年に刊行された**エンリコ・ボンビエリ**（Enrico Bombieri）のブルバキ・セミナー講演録（[\`[Bom1973]\`](../references/bibliography.md#bib-bom1973), pp. 234–235）は、ステパノフの特殊例とW. シュミットの一般の場合を紹介したうえで、微分を避ける方法を示している。これに対し本章と次章で用いる2ブロック形$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$と明示パラメータは、大学初年次の線形代数とハッセ微分だけで完結するように組んだ本書の初等的再構成である。

---

<a id="sec-40-1"></a>
## §40.1 二次指標とオイラーの規準

::: prereq
### 体（零因子がないこと） | <!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->
体では$1 \\ne 0$かつすべての非零元が乗法逆元を持ち、したがって零因子が存在しないこと。

### 多項式の根と有限体$\\mathbb{F}_q$の存在・一意性・乗法群の巡回性 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:finite-fields#lem-33-2|第{n}章 §{n}.2 補題 {n}.2-->[第33章 §33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->・<!--ref:finite-fields#thm-33-1|§{n}.3 定理 {n}.1-->[§33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
体上の$d$次多項式の根は重複度を込めて高々$d$個であること、位数$q = p^r$の有限体$\\mathbb{F}_q$の存在と一意性、および乗法群$\\mathbb{F}_q^\\times$が位数$q - 1$の巡回群であること。

### 奇標数の二重被覆の滑らかな射影モデルと無限遠点 | <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->
奇素数冪$q$、次数$d \\ge 1$の無平方多項式$f$による曲線$y^2 = f(x)$の滑らかな射影モデル$C$（$N_n = N_n^{\\mathrm{aff}} + N_n^\\infty$）、および無限遠点の個数$N_n^\\infty$の分類。
:::

### 具体例：$\\mathbb{F}_5$上の曲線$y^2 = x^3 - x$と二次ひねり

まず小さな有限体で計算してみよう。素体$\\mathbb{F}_5 = \\{0, 1, 2, 3, 4\\}$において、$0$以外の元の平方は

$$
\\begin{aligned}
1^2 &\\equiv 4^2 \\equiv 1 \\pmod 5, \\\\
2^2 &\\equiv 3^2 \\equiv 4 \\pmod 5
\\end{aligned}
$$

である。したがって$\\mathbb{F}_5^\\times$の元は、平方元$\\{1, 4\\}$（各々$2$通りの平方根を持つ）と非平方元$\\{2, 3\\}$（平方根を持たない）に半分ずつ分かれる。

ここで各$a \\in \\mathbb{F}_5$に対し、通常の**整数**値$\\{-1, 0, 1\\} \\subset \\mathbb{Z}$をとる記号$\\chi_2(a)$を、$a = 0$のとき$0$、平方元$a \\in \\{1, 4\\}$のとき$+1$、非平方元$a \\in \\{2, 3\\}$のとき$-1$と約束しよう（一般の有限体$\\mathbb{F}_q$での正確な定義は直後の定義 40.1 で行う）。すると整数$1 + \\chi_2(a) \\in \\{0, 1, 2\\} \\subset \\mathbb{Z}$は方程式$y^2 = a$の$\\mathbb{F}_5$上の解の個数に一致する。同時に指数$e = \\frac{5 - 1}{2} = 2$乗を計算すると、平方元では$1^2 \\equiv 1,\\ 4^2 \\equiv 1$、非平方元では$2^2 \\equiv 4 \\equiv -1,\\ 3^2 \\equiv 4 \\equiv -1 \\pmod 5$となる。

<!--ch:closed-points-euler-product..congruence-zeta-->[第37章](./ch37-rational-points-and-congruence-euler-product.md)〜[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->で扱った$x^3 + x + 1$は$\\mathbb{F}_5$に根を持たなかったが、ここでは$f(x) = 0$・平方元・非平方元の$3$通りすべてを$1$つの表で観察できるよう、$x = 0, 1, 4$に根を持つ無平方多項式$f(x) = x^3 - x = x(x - 1)(x + 1) \\in \\mathbb{F}_5[x]$を選ぶ。この楕円曲線$C_0 \\colon y^2 = x^3 - x$と、非平方元$c = 2$を掛けた**二次ひねり**（quadratic twist）の曲線$C_0^{(2)} \\colon y^2 = 2(x^3 - x)$について、各$x \\in \\mathbb{F}_5$上の解の個数を並べる。

| $x \\in \\mathbb{F}_5$ | $f(x)$ | $\\chi_2(f(x))$ | $y^2 = f(x)$の解数 | $2f(x)$ | $\\chi_2(2f(x))$ | $y^2 = 2f(x)$の解数 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $0$ | $0$ | $0$ | $1$（$y = 0$） | $0$ | $0$ | $1$（$y = 0$） |
| $1$ | $0$ | $0$ | $1$（$y = 0$） | $0$ | $0$ | $1$（$y = 0$） |
| $2$ | $1$ | $+1$ | $2$（$y = 1, 4$） | $2$ | $-1$ | $0$ |
| $3$ | $4$ | $+1$ | $2$（$y = 2, 3$） | $3$ | $-1$ | $0$ |
| $4$ | $0$ | $0$ | $1$（$y = 0$） | $0$ | $0$ | $1$（$y = 0$） |

表から、アフィン有理点の個数は$C_0$で$N_1^{\\mathrm{aff}}(C_0) = 7 = 5 + 2$、ひねり側$C_0^{(2)}$で$N_1^{\\mathrm{aff}}(C_0^{(2)}) = 3 = 5 - 2$と読み取れる。$x = 2, 3$で解が$2$個と$0$個に入れ替わるため、アフィン点数の和は$N_1^{\\mathrm{aff}}(C_0) + N_1^{\\mathrm{aff}}(C_0^{(2)}) = 10 = 2q$である。さらに$d = 3$は奇数ゆえ<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->より無限遠点はともに$1$個であり、射影モデルの点個数は$N_1(C_0) = 8$、$N_1(C_0^{(2)}) = 4$、和は$12 = 2(q + 1)$となる。

ここで計算上の重要な注意を確認しておく。各$x$上の解の個数を$1 + \\chi_2(f(x))$と書いたとき、$\\chi_2(f(x)) \\in \\{-1, 0, 1\\}$は**通常の整数$\\mathbb{Z}$の元**である。もし誤って有限体$\\mathbb{F}_5$の元$f(x)^2 \\in \\mathbb{F}_5$をそのまま$\\mathbb{F}_5$内で足し合わせてしまうと、

$$
\\begin{aligned}
\\sum_{x \\in \\mathbb{F}_5} \\bigl(1_{\\mathbb{F}_5} + f(x)^2\\bigr)
&= 5\\cdot 1_{\\mathbb{F}_5} + 2\\cdot 1_{\\mathbb{F}_5} \\\\
&= 2\\cdot 1_{\\mathbb{F}_5}
\\end{aligned}
$$

となり、真の点個数$7$と$2$の区別がつかなくなってしまう<!--mn:mn-40-1-->。

::: margin mn-40-1 | 記号の混同を防ぐ | 真の点個数$7$と$2$の区別がつかなくなってしまう
有限体$\\mathbb{F}_q$の元のべき$a^{(q-1)/2}$がとる値は$\\mathbb{F}_q$の元$0_{\\mathbb{F}_q}, 1_{\\mathbb{F}_q}, -1_{\\mathbb{F}_q}$であり、点個数$N_n^{\\mathrm{aff}}$や指標和$S_n(f)$は整数環$\\mathbb{Z}$の元です。両者を混同して指標和を$\\bmod\\, p$で計算しないよう、本書では体内の元と整数値$\\{-1, 0, 1\\} \\subset \\mathbb{Z}$を厳格に区別します。
:::

---

### 二次指標の定義と基本性質

本章を通じて、二次指標と奇標数の二重被覆$y^2 = f(x)$を扱うため、素数冪$q$は**奇数**、すなわち奇素数$p \\ge 3$と$r \\in \\mathbb{N}$に対する$q = p^r$であると仮定する。なお前章<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->の<!--ref:hasse-derivatives#sec-39-1|§{n}.1-->[§39.1](./ch39-character-sums-and-hasse-derivatives.md#sec-39-1)<!--/ref-->〜<!--ref:hasse-derivatives#sec-39-3|§{n}.3-->[§39.3](./ch39-character-sums-and-hasse-derivatives.md#sec-39-3)<!--/ref-->におけるハッセ微分の一般論は標数$p = 2$や標数$0$を含む任意の体$K$上で成り立つが、本章ではそれを奇標数の有限体$\\mathbb{F}_q$へ適用する。

<a id="def-40-1"></a>
> **定義 40.1（有限体上の二次指標$\\chi_2$と拡大体版$\\chi_{2,n}$）**
> 奇素数冪$q = p^r$（$p \\ge 3$）に対し、位数$q$の有限体$\\mathbb{F}_q$を考える。乗法群$\\mathbb{F}_q^\\times$の平方元全体のなす部分群を$(\\mathbb{F}_q^\\times)^2 := \\{y^2 : y \\in \\mathbb{F}_q^\\times\\}$と書く。このとき、整数値写像$\\chi_2\\colon \\mathbb{F}_q \\to \\{-1, 0, 1\\} \\subset \\mathbb{Z}$を
>
> $$
> \\chi_2(a) :=
> \\begin{cases}
> 0 & (a = 0_{\\mathbb{F}_q}), \\\\
> 1 & \\bigl(a \\in (\\mathbb{F}_q^\\times)^2\\bigr), \\\\
> -1 & \\bigl(a \\in \\mathbb{F}_q^\\times \\setminus (\\mathbb{F}_q^\\times)^2\\bigr)
> \\end{cases}
> $$
>
> と定め、$\\mathbb{F}_q$上の**二次指標**（quadratic character、あるいはルジャンドル記号の有限体版）という。
>
> 同様に、各拡大次数$n \\in \\mathbb{N}$に対して有限体$\\mathbb{F}_{q^n}$上の二次指標$\\chi_{2,n}\\colon \\mathbb{F}_{q^n} \\to \\{-1, 0, 1\\} \\subset \\mathbb{Z}$を、$a = 0_{\\mathbb{F}_{q^n}}$のとき$0$、$a \\in (\\mathbb{F}_{q^n}^\\times)^2$のとき$1$、それ以外のとき$-1$と定義する（とくに$\\chi_{2,1} = \\chi_2$である）。

念のため$0$や単位元の規約を確認しておく。有限体$\\mathbb{F}_q$の標数は奇素数$p \\ge 3$であるため、$1_{\\mathbb{F}_q} - (-1_{\\mathbb{F}_q}) = 2\\cdot 1_{\\mathbb{F}_q} \\ne 0_{\\mathbb{F}_q}$となり、$0_{\\mathbb{F}_q}, 1_{\\mathbb{F}_q}, -1_{\\mathbb{F}_q}$は$\\mathbb{F}_q$内で互いに異なる$3$元である。

また半数$e := \\frac{q - 1}{2}$は$q \\ge 3$より$e \\ge 1$を満たす正整数である。したがって$a = 0_{\\mathbb{F}_q}$に対して$a^e = 0_{\\mathbb{F}_q}^e = 0_{\\mathbb{F}_q}$が曖昧さなく定まり、多項式の定数項で用いる規約$0^0 := 1$との衝突は起きない。文脈が明らかな箇所では$\\mathbb{F}_q$内の$0_{\\mathbb{F}_q}, \\pm 1_{\\mathbb{F}_q}$を単に$0, \\pm 1$とも書くが、値が$\\mathbb{F}_q$と$\\mathbb{Z}$のどちらにあるかは区別して記す。

<a id="lem-40-1"></a>
> **補題 40.1（二次指標$\\chi_2$の基本性質とオイラーの規準）**
> 奇素数冪$q$と整数$e := \\frac{q - 1}{2} \\in \\mathbb{N}$に対して、次が成り立つ。
>
> 1. **$0$を除く集合の平方元・非平方元の個数とオイラーの規準**
>    $\\mathbb{F}_q^\\times = \\mathbb{F}_q \\setminus \\{0_{\\mathbb{F}_q}\\}$において、平方元の個数$\\#(\\mathbb{F}_q^\\times)^2$と非平方元の個数$\\#\\bigl(\\mathbb{F}_q^\\times \\setminus (\\mathbb{F}_q^\\times)^2\\bigr)$はいずれも$\\frac{q - 1}{2}$であり、すべての$a \\in \\mathbb{F}_q$に対して$\\mathbb{F}_q$内の等式
>
>    $$
>    a^{(q - 1)/2} = \\chi_2(a)\\cdot 1_{\\mathbb{F}_q}
>    $$
>
>    が成り立つ（ただし右辺は、整数$\\chi_2(a) \\in \\{-1, 0, 1\\}$を$\\mathbb{F}_q$の素体へ写した元$0_{\\mathbb{F}_q}, 1_{\\mathbb{F}_q}, -1_{\\mathbb{F}_q}$を意味する）。
> 2. **完全乗法性と指標和の相殺**
>    すべての$a, b \\in \\mathbb{F}_q$に対して整数$\\mathbb{Z}$内で
>
>    $$
>    \\begin{aligned}
>    \\chi_2(ab) &= \\chi_2(a)\\chi_2(b), \\\\
>    \\sum_{a \\in \\mathbb{F}_q} \\chi_2(a) &= 0
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 3. **方程式$y^2 = a$の解の個数**
>    すべての$a \\in \\mathbb{F}_q$に対して、
>
>    $$
>    \\#\\{y \\in \\mathbb{F}_q : y^2 = a\\} = 1 + \\chi_2(a)
>    $$
>
>    が成り立つ。
> 4. **拡大体の指標の基礎体への制限**
>    任意の$n \\in \\mathbb{N}$と部分体$\\mathbb{F}_q \\subset \\mathbb{F}_{q^n}$の任意の元$a \\in \\mathbb{F}_q$に対して、
>
>    $$
>    \\chi_{2,n}(a) = \\bigl(\\chi_2(a)\\bigr)^n
>    $$
>
>    が成り立つ。

**証明.** **(1)** <!--ref:finite-fields#lem-33-2|第{n}章 §{n}.2 補題 {n}.2-->[第33章 §33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->（および<!--ref:finite-fields#thm-33-1|§{n}.3 定理 {n}.1-->[§33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->）より、$0$を除いた乗法群$\\mathbb{F}_q^\\times$は位数$q - 1$の巡回群であるため、ある生成元$g \\in \\mathbb{F}_q^\\times$が存在して$\\mathbb{F}_q^\\times = \\{g^0, g^1, \\dots, g^{q - 2}\\}$と書ける。

$a = g^k \\in \\mathbb{F}_q^\\times$（$0 \\le k \\le q - 2$）が平方元であること、すなわちある$y = g^m \\in \\mathbb{F}_q^\\times$で$g^k = g^{2m}$となることは、$k \\equiv 2m \\pmod{q - 1}$を満たす整数$m$が存在することと同値である。$q - 1 = 2e$は偶数なので、この合同式に解があることと$k$が偶数であることは同値である。$0 \\le k \\le 2e - 1$のうち偶数と奇数は$e = \\frac{q - 1}{2}$個ずつあるため、$\\mathbb{F}_q^\\times$内の平方元と非平方元はともに$\\frac{q - 1}{2}$個ずつ存在する。

さらに$a = g^k$に対し、$\\mathbb{F}_q$内で$(g^e)^2 = g^{q - 1} = 1_{\\mathbb{F}_q}$かつ$g$の位数が$q - 1 > e$より$g^e \\ne 1_{\\mathbb{F}_q}$であるから、$X^2 - 1_{\\mathbb{F}_q} = (X - 1_{\\mathbb{F}_q})(X + 1_{\\mathbb{F}_q}) = 0$の解として$g^e = -1_{\\mathbb{F}_q}$が定まる（$p \\ge 3$ゆえ$1_{\\mathbb{F}_q} \\ne -1_{\\mathbb{F}_q}$）。したがって$a^e = (g^e)^k = (-1_{\\mathbb{F}_q})^k$は、$k$が偶数のとき$1_{\\mathbb{F}_q}$、奇数のとき$-1_{\\mathbb{F}_q}$となる。また$a = 0_{\\mathbb{F}_q}$のときは$e \\ge 1$より$0_{\\mathbb{F}_q}^e = 0_{\\mathbb{F}_q} = 0\\cdot 1_{\\mathbb{F}_q}$である。以上より、すべての$a \\in \\mathbb{F}_q$で$a^e = \\chi_2(a)\\cdot 1_{\\mathbb{F}_q}$が成り立つ。

**(2)** $a = 0_{\\mathbb{F}_q}$または$b = 0_{\\mathbb{F}_q}$のときは$ab = 0_{\\mathbb{F}_q}$より両辺とも$0$となる。$a = g^k,\\ b = g^\\ell \\in \\mathbb{F}_q^\\times$のときは$ab = g^{k + \\ell}$であるから、$(-1)^{k + \\ell} = (-1)^k(-1)^\\ell$より整数$\\mathbb{Z}$での乗法性が従う<!--mn:mn-40-2-->。また(1)から$\\chi_2(a) = 1$の元と$\\chi_2(a) = -1$の元が同数$\\frac{q - 1}{2}$個ずつあり、$\\chi_2(0_{\\mathbb{F}_q}) = 0$であるため、$\\sum_{a \\in \\mathbb{F}_q}\\chi_2(a) = \\frac{q - 1}{2} - \\frac{q - 1}{2} = 0$となる。

::: margin mn-40-2 | 別の証明と背景 | 整数$\\mathbb{Z}$での乗法性が従う
(1)のオイラーの規準だけからも、$(ab)^e = a^e b^e$より$\\chi_2(ab)\\cdot 1_{\\mathbb{F}_q} = \\chi_2(a)\\chi_2(b)\\cdot 1_{\\mathbb{F}_q}$となり、二つの値$\\chi_2(ab), \\chi_2(a)\\chi_2(b)$はともに$\\{-1, 0, 1\\}$に属し奇標数$p \\ge 3$でこの$3$元を体$\\mathbb{F}_q$へ写す写像$m \\mapsto m\\cdot 1_{\\mathbb{F}_q}$が単射であるため、$\\mathbb{Z}$内の乗法性が直ちに従います。これに対し、一般の指標和$S_1(f)$は三つの値に限られず、本節冒頭の例で実際に$2$になります。法$p$での値だけでは整数としての和は決まりません。
:::

**(3)** $a = 0_{\\mathbb{F}_q}$のとき体には零因子がないため$y^2 = 0_{\\mathbb{F}_q} \\iff y = 0_{\\mathbb{F}_q}$となり解は$1 = 1 + 0 = 1 + \\chi_2(0_{\\mathbb{F}_q})$個である。$a \\in (\\mathbb{F}_q^\\times)^2$のときはある$y_0 \\in \\mathbb{F}_q^\\times$で$y_0^2 = a$が成り立ち、$y^2 - y_0^2 = (y - y_0)(y + y_0) = 0$と$p \\ge 3$（すなわち$y_0 \\ne -y_0$）より相異なる$2 = 1 + 1 = 1 + \\chi_2(a)$個の解$y = \\pm y_0$を持つ。$a \\in \\mathbb{F}_q^\\times \\setminus (\\mathbb{F}_q^\\times)^2$のときは解が存在せず$0 = 1 + (-1) = 1 + \\chi_2(a)$個である。

**(4)** $a = 0_{\\mathbb{F}_q}$では$0 = 0^n$となり自明である。$a \\in \\mathbb{F}_q^\\times$に対しては、$\\mathbb{F}_{q^n}$におけるオイラーの規準（(1)を$q^n$に適用したもの）を用いると、指数部分

$$
\\frac{q^n - 1}{2} = \\frac{q - 1}{2}\\,(1 + q + q^2 + \\cdots + q^{n - 1})
$$

より$\\mathbb{F}_{q^n}$内で

$$
\\begin{aligned}
\\chi_{2,n}(a)\\cdot 1_{\\mathbb{F}_{q^n}}
&= a^{(q^n - 1)/2} \\\\
&= \\bigl(a^{(q - 1)/2}\\bigr)^{1 + q + \\cdots + q^{n - 1}} \\\\
&= \\bigl(\\chi_2(a)\\cdot 1_{\\mathbb{F}_{q^n}}\\bigr)^{1 + q + \\cdots + q^{n - 1}}
\\end{aligned}
$$

が成り立つ。ここで$q$は奇数ゆえ$1 + q + \\cdots + q^{n - 1} \\equiv n \\pmod 2$である。さらに$1_{\\mathbb{F}_{q^n}} \\ne -1_{\\mathbb{F}_{q^n}}$（標数$p \\ge 3$）ゆえ両辺の整数値$\\pm 1$は一意に決定され、$\\chi_{2,n}(a) = (\\chi_2(a))^n$を得る。$\\blacksquare$

補題 40.1 (3)の注意として、もし$q$が偶数（標数$p = 2$）ならすべての元が$y \\mapsto y^2$で$1$対$1$に写るため、解の個数は常に$1$個になり、二次指標$\\chi_2$による符号の分解自体が成立しない。本章および次章<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で二重被覆$y^2 = f(x)$の点数を扱う際に**$q$が奇数**と仮定する理由はここにある。

ここまでで整数値の二次指標$\\chi_2$とオイラーの規準$f(x)^e = \\chi_2(f(x)) \\cdot 1_{\\mathbb{F}_q}$が揃った。次節ではこれを用いて点個数$N_n$を指標和で書き表し、二次ひねりによる反転公式を確かめよう。

---

<a id="sec-40-2"></a>
## §40.2 有理点の数え上げと二次ひねり

::: prereq
### 多項式の根の個数上界 | <!--ref:polynomial-rings#lem-32-2|第{n}章 §{n}.3 補題 {n}.2-->[第32章 §32.3 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->
体上の次数$d$の非零多項式が持つ根は高々$d$個であること。

### 奇標数の二重被覆の滑らかな射影モデルと無限遠点個数 | <!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:curve-models-zeta#prop-36-1|§{n}.3 命題 {n}.1-->[§36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->
奇標数における無平方多項式$f$が定める二重被覆$y^2 = f(x)$の滑らかな射影モデル$C$（無限遠チャート重み$m = \\lceil d/2\\rceil$、$N_n = N_n^{\\mathrm{aff}} + N_n^\\infty$）、種数$g = \\lfloor(d - 1)/2\\rfloor$、および$N_n^\\infty$の分類。

### 点個数公式と曲線版リーマン予想の同値性 | <!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->・<!--ref:congruence-zeta#thm-38-2|§{n}.3 定理 {n}.2-->[§38.3 定理 38.2](./ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->
逆根べき和$S_n = \\sum_{j=1}^{2g}\\alpha_j^n = (q^n + 1) - N_n$の表示、および全拡大次数$n \\in \\mathbb{N}$にわたる評価$\\lvert N_n - (q^n + 1)\\rvert \\le C_0\\,q^{n/2}$と曲線版リーマン予想・ハッセ＝ヴェイユ境界の同値性。

### 二次指標$\\chi_2$とオイラーの規準 | <!--ref:quadratic-twists-auxiliary#def-40-1|§{n}.1 定義 {n}.1-->[§40.1 定義 40.1](#def-40-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](#lem-40-1)<!--/ref-->
整数値二次指標$\\chi_{2,n}$、方程式$y^2 = a$の解の個数$1 + \\chi_{2,n}(a)$、および基礎体への制限$\\chi_{2,n}(a) = (\\chi_2(a))^n$。
:::

### 有理点個数の二次指標和表示と二次ひねり

<!--ref:quadratic-twists-auxiliary#lem-40-1|§{n}.1 補題 {n}.1-->[§40.1 補題 40.1](#lem-40-1)<!--/ref-->と<!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->を結びつけると、奇標数の二重被覆$y^2 = f(x)$のアフィン有理点個数$N_n^{\\mathrm{aff}}$と、無限遠点を含めた滑らかな射影モデル$C$の有理点個数$N_n$が、指標和によって表される。

<a id="thm-40-1"></a>
> **定理 40.1（無条件：有理点個数の二次指標和表示と二次ひねり恒等式）**
> 奇素数冪$q$に対し、位数$q$の有限体$\\mathbb{F}_q$上の次数$d \\ge 1$の無平方多項式$f(x) = a_d x^d + \\cdots + a_0 \\in \\mathbb{F}_q[x]$（$a_d \\in \\mathbb{F}_q^\\times$）が定める奇標数の二重被覆$y^2 = f(x)$の滑らかな射影モデルを$C$とし、その$\\mathbb{F}_{q^n}$有理点個数を$N_n = N_n^{\\mathrm{aff}} + N_n^\\infty$（<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->）とする。各$n \\in \\mathbb{N}$に対して指標和
>
> $$
> S_n(f) := \\sum_{x \\in \\mathbb{F}_{q^n}} \\chi_{2,n}\\bigl(f(x)\\bigr) \\in \\mathbb{Z}
> $$
>
> を定める（とくに$S_1(f) = \\sum_{x \\in \\mathbb{F}_q}\\chi_2(f(x))$）。このとき次が成り立つ。
>
> 1. **アフィン有理点の個数表示**
>    すべての$n \\in \\mathbb{N}$に対して
>
>    $$
>    N_n^{\\mathrm{aff}} = q^n + \\sum_{x \\in \\mathbb{F}_{q^n}} \\chi_{2,n}\\bigl(f(x)\\bigr) = q^n + S_n(f)
>    $$
>
>    が成り立つ。とくに$n = 1$では$N_1^{\\mathrm{aff}} = q + S_1(f)$である。
> 2. **無限遠点を含めた射影有理点の個数$N_n$**
>    <!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->を合わせると、すべての$n \\in \\mathbb{N}$に対して
>
>    $$
>    N_n =
>    \\begin{cases}
>    q^n + 1 + S_n(f) & \\text{（$d$が奇数のとき）}, \\\\
>    q^n + 1 + \\bigl(\\chi_2(a_d)\\bigr)^n + S_n(f) & \\text{（$d$が偶数のとき）}
>    \\end{cases}
>    $$
>
>    が成り立つ。いずれの場合も$\\bigl\\lvert \\bigl(N_n - (q^n + 1)\\bigr) - S_n(f)\\bigr\\rvert \\le 1$である（なお<!--ref:congruence-zeta#thm-38-1|第{n}章 §{n}.1 定理 {n}.1-->[第38章 §38.1 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (4)の逆根べき和$S_n = \\sum_{j=1}^{2g}\\alpha_j^n = (q^n + 1) - N_n$とは、奇数$d$なら$S_n(f) = -S_n$と負号が付き、偶数$d$なら無限遠点の補正も入って$S_n(f) = -S_n - (\\chi_2(a_d))^n$という関係にある）。
> 3. **二次ひねり（quadratic twist）恒等式**
>    非平方元$c \\in \\mathbb{F}_q^\\times \\setminus (\\mathbb{F}_q^\\times)^2$（すなわち$\\chi_2(c) = -1$）をとり、無平方多項式$cf(x)$が定める曲線$y^2 = cf(x)$の滑らかな射影モデルを$C^{(c)}$と書く。このときすべての$n \\in \\mathbb{N}$に対して
>
>    $$
>    S_n(cf) = (-1)^n S_n(f)
>    $$
>
>    が成り立つ。さらに$n$の偶奇に応じて、次の関係が成立する。
>    - $n$が奇数のとき（とくに$n = 1$）：
>
>      $$
>      \\begin{aligned}
>      N_n^{\\mathrm{aff}}(C) + N_n^{\\mathrm{aff}}(C^{(c)}) &= 2q^n, \\\\
>      N_n(C) + N_n(C^{(c)}) &= 2(q^n + 1),
>      \\end{aligned}
>      $$
>
>    - $n$が偶数のとき：
>
>      $$
>      \\begin{aligned}
>      N_n^{\\mathrm{aff}}(C^{(c)}) &= N_n^{\\mathrm{aff}}(C), \\\\
>      N_n(C^{(c)}) &= N_n(C).
>      \\end{aligned}
>      $$

**証明.** **(1)** アフィン曲線$y^2 = f(x)$の$\\mathbb{F}_{q^n}$有理点全体は、各$x \\in \\mathbb{F}_{q^n}$を固定するごとに$y^2 = f(x)$を満たす$y \\in \\mathbb{F}_{q^n}$の集合へ分解される。<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](#lem-40-1)<!--/ref--> (3)を有限体$\\mathbb{F}_{q^n}$と元$a = f(x) \\in \\mathbb{F}_{q^n}$に適用すれば、各$x$上の点の個数は$1 + \\chi_{2,n}(f(x))$であるから、$x \\in \\mathbb{F}_{q^n}$全体で和をとると

$$
N_n^{\\mathrm{aff}} = \\sum_{x \\in \\mathbb{F}_{q^n}} \\bigl(1 + \\chi_{2,n}(f(x))\\bigr) = q^n + S_n(f)
$$

を得る。

**(2)** <!--ref:curve-models-zeta#prop-36-1|第{n}章 §{n}.3 命題 {n}.1-->[第36章 §36.3 命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->により、無限遠点の個数$N_n^\\infty$は、$d$が奇数ならば$1$となる。また$d$が偶数ならば、$a_d \\in \\mathbb{F}_q^\\times$が$\\mathbb{F}_{q^n}$で平方元になるとき$2$、非平方元のとき$0$である。すなわち$a_d$が$\\mathbb{F}_q$の平方元ならすべての$n$で$N_n^\\infty = 2$、非平方元なら$N_n^\\infty = 1 + (-1)^n$となる。<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](#lem-40-1)<!--/ref--> (4)より$\\chi_{2,n}(a_d) = (\\chi_2(a_d))^n$であるため、偶数$d$に対しては$\\chi_2(a_d) = 1$でも$-1$でも$N_n^\\infty = 1 + (\\chi_2(a_d))^n$と一括して書ける。これに(1)を加えれば$N_n = N_n^{\\mathrm{aff}} + N_n^\\infty$の公式が従い、$(\\chi_2(a_d))^n \\in \\{-1, 1\\}$より差の絶対値は高々$1$である。

**(3)** $c \\in \\mathbb{F}_q^\\times$かつ$f$が無平方ゆえ、$cf$も最高次係数$c a_d \\ne 0$を持つ次数$d$の無平方多項式である。<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](#lem-40-1)<!--/ref--> (2), (4)より任意の$x \\in \\mathbb{F}_{q^n}$で

$$
\\begin{aligned}
\\chi_{2,n}\\bigl(cf(x)\\bigr)
&= \\chi_{2,n}(c)\\,\\chi_{2,n}\\bigl(f(x)\\bigr) \\\\
&= \\bigl(\\chi_2(c)\\bigr)^n \\chi_{2,n}\\bigl(f(x)\\bigr) \\\\
&= (-1)^n \\chi_{2,n}\\bigl(f(x)\\bigr)
\\end{aligned}
$$

となる。これを$x \\in \\mathbb{F}_{q^n}$について和をとれば$S_n(cf) = (-1)^n S_n(f)$を得る。

したがって(1)より$N_n^{\\mathrm{aff}}(C^{(c)}) = q^n + (-1)^n S_n(f)$である。ここで次数$d = \\deg f$の偶奇は無限遠点個数$N_n^\\infty$の形を決め、拡大次数$n$の偶奇はひねりの符号反転$(-1)^n$を決める。実際、$n$が奇数ならば$N_n^{\\mathrm{aff}}(C) + N_n^{\\mathrm{aff}}(C^{(c)}) = 2q^n$となり、さらに無限遠点も$d$が奇数なら$1 + 1 = 2$、$d$が偶数なら$\\chi_2(c a_d) = -\\chi_2(a_d)$と$n$の奇偶性より$(-\\chi_2(a_d))^n = -(\\chi_2(a_d))^n$となるため、

$$
\\bigl\\{1 + (\\chi_2(a_d))^n\\bigr\\} + \\bigl\\{1 + (-\\chi_2(a_d))^n\\bigr\\} = 2
$$

から$N_n(C) + N_n(C^{(c)}) = 2(q^n + 1)$が成り立つ。

$n$が偶数ならば$(-1)^n = 1$および$(\\chi_2(c a_d))^n = (\\chi_2(a_d))^n$ゆえ$N_n^{\\mathrm{aff}}$と$N_n$の双方が一致する。実際、$n$が偶数のときは$\\chi_{2,n}(c) = (-1)^n = 1$より$c = \\gamma^2$を満たす$\\gamma \\in \\mathbb{F}_{q^n}^\\times$が存在する。ここで<!--ref:quadratic-twists-auxiliary#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->以降で用いる重複度$m$とは別に、ここだけは<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->の重み$m = \\lceil d/2\\rceil$を用いると、アフィンチャート上の写像$(x, y) \\mapsto (x, \\gamma y)$は変換$w = x^{-1},\\ z = y x^{-m}$を通じて無限遠チャート$U_\\infty$上の写像$(w, z) \\mapsto (w, z_1) := (w, \\gamma z)$（$z_1^2 = (\\gamma z)^2 = c\\widetilde{f}(w)$）にも整合的に延びるため、滑らかな射影モデル$C$と$C^{(c)}$自身が$\\mathbb{F}_{q^n}$上で同型になる（$2$つのチャート上での同型の確認と奇数次拡大との比較は<!--ex:quadratic-twists-auxiliary#exr-40-3|問題 {n}.3-->[問題 40.3](../exercises/ex40.md#exr-40-3)<!--/ex-->で行う）。$\\blacksquare$

### 偶数次数の検算：無限遠点の寄与

$d$が偶数のときに無限遠点の項$\\chi_2(a_d)$を含める必要がある理由を、$\\mathbb{F}_5$上の$g = 0$の例$f(x) = x^2 - 1 \\in \\mathbb{F}_5[x]$（$d = 2$、$a_2 = 1$）とその二次ひねり$2f(x) = 2x^2 - 2$（$a_2' = 2$）で直接検算しよう（一般の$2$次無平方多項式は<!--ex:quadratic-twists-auxiliary#exr-40-1|問題 {n}.1-->[問題 40.1](../exercises/ex40.md#exr-40-1)<!--/ex--> (2)で扱い、一般次数のハッセ＝ヴェイユ境界は次章<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で証明する）。

- **$f(x) = x^2 - 1$**：
  $x = 0$で$f(0) = 4$（$\\chi_2 = +1$、解$2$個）、$x = 1, 4$で$f(x) = 0$（$\\chi_2 = 0$、解各$1$個）、$x = 2, 3$で$f(x) = 3$（$\\chi_2 = -1$、解$0$個）。したがって$S_1(f) = 1 + 0 - 1 - 1 + 0 = -1$、$N_1^{\\mathrm{aff}}(C) = 5 + (-1) = 4$となる。ここに$a_2 = 1$（平方元）の無限遠点$N_1^\\infty(C) = 1 + \\chi_2(1) = 2$を加えると、$N_1(C) = 4 + 2 = 6 = q + 1$となる。
- **二次ひねり$2f(x) = 2(x^2 - 1)$**：
  $x = 0$で$3$（$\\chi_2 = -1$、解$0$個）、$x = 1, 4$で$0$（$\\chi_2 = 0$、解各$1$個）、$x = 2, 3$で$1$（$\\chi_2 = +1$、解各$2$個）。したがって$S_1(2f) = -1 + 0 + 1 + 1 + 0 = +1 = -S_1(f)$、$N_1^{\\mathrm{aff}}(C^{(2)}) = 5 + 1 = 6$となる。今度は$a_2' = 2$（非平方元）より$N_1^\\infty(C^{(2)}) = 1 + \\chi_2(2) = 0$であるため、射影モデルの点数もやはり$N_1(C^{(2)}) = 6 + 0 = 6 = q + 1$となる。

アフィン点だけを見ると$N_1^{\\mathrm{aff}}$は$q - 1 = 4$や$q + 1 = 6$と異なる値をとるが、無限遠点$N_1^\\infty$を加えることで種数$0$の等式$N_1 = q + 1$が保たれる。

### 符号による分割と片側評価への帰着

定理 40.1 が続く<!--ref:quadratic-twists-auxiliary#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->〜<!--ref:quadratic-twists-auxiliary#sec-40-4|§{n}.4-->[§40.4](#sec-40-4)<!--/ref-->および次章<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->のステパノフ法とどう噛み合うかを確認しよう。基礎体$\\mathbb{F}_q$上で$e := \\frac{q - 1}{2}$および$S(f) := S_1(f)$とおき、<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](#lem-40-1)<!--/ref--> (1)のオイラーの規準$f(x)^e = \\chi_2(f(x))\\cdot 1_{\\mathbb{F}_q}$を用いて$\\mathbb{F}_q$を次の$3$つの互いに素な部分集合へ分割する：

$$
\\begin{aligned}
\\mathcal{X}_0(f) &:= \\{x \\in \\mathbb{F}_q : f(x) = 0_{\\mathbb{F}_q}\\}, \\\\
\\mathcal{X}_+(f) &:= \\{x \\in \\mathbb{F}_q : \\chi_2(f(x)) = +1\\} = \\{x \\in \\mathbb{F}_q : f(x)^e = 1_{\\mathbb{F}_q}\\}, \\\\
\\mathcal{X}_-(f) &:= \\{x \\in \\mathbb{F}_q : \\chi_2(f(x)) = -1\\} = \\{x \\in \\mathbb{F}_q : f(x)^e = -1_{\\mathbb{F}_q}\\}.
\\end{aligned}
$$

多項式$f$を固定して論じるときは、これらを単に$\\mathcal{X}_0, \\mathcal{X}_+, \\mathcal{X}_-$と略記し、符号$\\sigma \\in \\{+1, -1\\}$に応じて$\\mathcal{X}_{+1} := \\mathcal{X}_+,\\ \\mathcal{X}_{-1} := \\mathcal{X}_-$と書く。それぞれの要素数を

$$
\\begin{aligned}
Z := Z(f) &:= \\#\\mathcal{X}_0(f), \\\\
N_+ := N_+(f) &:= \\#\\mathcal{X}_+(f), \\\\
N_- := N_-(f) &:= \\#\\mathcal{X}_-(f)
\\end{aligned}
$$

とおき、符号$\\sigma \\in \\{+1, -1\\}$に対して$N_\\sigma := \\#\\mathcal{X}_\\sigma$と記す（$R_0 := Z,\\ R_+ := N_+,\\ R_- := N_-$とも書く）。ここで$N_+, N_-$は基礎体の元$x \\in \\mathbb{F}_q$の個数であって、曲線$y^2 = f(x)$上の有理点$(x, y)$そのものの個数ではないことに注意しよう。各$x \\in \\mathcal{X}_+$上には$y = \\pm y_0$の$2$点が乗るため、$N_1^{\\mathrm{aff}} = Z + 2N_+$となる。このとき

$$
\\begin{aligned}
Z + N_+ + N_- &= q, \\\\
S_1(f) &= N_+ - N_-
\\end{aligned}
$$

が成り立ち、さらに$f$は次数$d$の非零多項式ゆえ$0 \\le Z \\le d$である。上の$2$式から$N_-$または$N_+$を消去すると、

$$
\\begin{aligned}
+S_1(f) &= 2N_+ - q + Z, \\\\
-S_1(f) &= 2N_- - q + Z
\\end{aligned}
$$

すなわち各符号$\\sigma \\in \\{+1, -1\\}$に対して$\\sigma S_1(f) = 2N_\\sigma - q + Z$が得られる。また非平方元$c \\in \\mathbb{F}_q^\\times \\setminus (\\mathbb{F}_q^\\times)^2$による二次ひねり$cf$を考えると、$\\chi_2(cf(x)) = -\\chi_2(f(x))$ゆえ$\\mathcal{X}_-(f) = \\mathcal{X}_+(cf)$、すなわち$N_-(f) = N_+(cf)$が成り立つ。

::: tip ここを覚えておこう（後の章への伏線）
ステパノフ法の核となる目標は、平方元を与える集合$\\mathcal{X}_+(f)$の要素数$N_+(f)$を**片側（上側）から抑えること**である。任意の次数$d$の無平方多項式$f$に対して上界$N_+(f) \\le \\frac{q}{2} + C_d\\sqrt{q}$が示せれば、それを$f$自身に当てて上界$S_1(f) \\le d + 2C_d\\sqrt{q}$を得ると同時に、二次ひねり$cf$に当てて$N_-(f) = N_+(cf)$を使えば下界$S_1(f) \\ge -d - 2C_d\\sqrt{q}$も直ちに従う（続く<!--ref:quadratic-twists-auxiliary#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->〜<!--ref:quadratic-twists-auxiliary#sec-40-4|§{n}.4-->[§40.4](#sec-40-4)<!--/ref-->のように、固定した$f$に対して符号$\\sigma = +1, -1$ごとに同じ型の補助多項式を構成して$N_+$と$N_-$をそれぞれ上から抑えても同じ両側評価に至る）。拡大体$\\mathbb{F}_{q^n}$ごとにその体の非平方元$c_n \\in \\mathbb{F}_{q^n}^\\times \\setminus (\\mathbb{F}_{q^n}^\\times)^2$を選び直して適用すれば、偶数$n$では基礎体の$c$が平方元になる点も回避でき、定理 40.1 (2)と<!--ref:congruence-zeta#thm-38-2|第{n}章 §{n}.3 定理 {n}.2-->[第38章 §38.3 定理 38.2](./ch38-congruence-zeta-and-weil-rh.md#thm-38-2)<!--/ref-->を通じて次章<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で曲線版リーマン予想が導かれる。
:::

ここまでで、有理点個数の誤差評価は符号集合の要素数$N_\\sigma$を上界で抑える問題へ帰着できた。後半（<!--ref:quadratic-twists-auxiliary#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->〜<!--ref:quadratic-twists-auxiliary#sec-40-5|§{n}.5-->[§40.5](#sec-40-5)<!--/ref-->）では、$N_\\sigma$の具体的な値を使わずに高い重複度を持つ補助多項式を線形代数で構成しよう。

---

<a id="sec-40-3"></a>
## §40.3 符号ごとに補助多項式を作る

::: prereq
### 体における乗法逆元と有限体上の元の固定性 | <!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->・<!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->・<!--ref:finite-fields#thm-33-1|§{n}.3 定理 {n}.1-->[§33.3 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->
体ではすべての非零元が乗法逆元を持つこと、位数$q = p^r$の有限体$\\mathbb{F}_q$が存在し同型を除き一意であること、およびすべての$x \\in \\mathbb{F}_q$が$x^q = x$を満たすこと。

### 二次指標・オイラーの規準と符号集合への分割 | <!--ref:quadratic-twists-auxiliary#def-40-1|§{n}.1 定義 {n}.1-->[§40.1 定義 40.1](#def-40-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](#lem-40-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#thm-40-1|§{n}.2 定理 {n}.1-->[§40.2 定理 40.1](#thm-40-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#sec-40-2|§{n}.2-->[§40.2](#sec-40-2)<!--/ref-->
奇素数冪$q$と$e := (q - 1)/2$に対し$a^e = \\chi_2(a) \\cdot 1_{\\mathbb{F}_q}$（$a \\in \\mathbb{F}_q$）が成り立つこと、指標和表示$N_1^{\\mathrm{aff}} = q + S_1(f)$、および符号集合$\\mathcal{X}_0, \\mathcal{X}_+, \\mathcal{X}_-$（要素数$Z, N_+, N_-$）に対する恒等式$\\sigma S_1(f) = 2N_\\sigma - q + Z$。

### ハッセ微分・重複度判定と根の個数不等式 | <!--ref:hasse-derivatives#def-39-1|第{n}章 §{n}.1 定義 {n}.1-->[第39章 §39.1 定義 39.1](./ch39-character-sums-and-hasse-derivatives.md#def-39-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](./ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-2|§{n}.3 定理 {n}.2-->[§39.3 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->
ハッセ微分作用素$D^{(k)}$、$0 \\le k < q$に対する$D^{(k)}(A B^q) = (D^{(k)}A)B^q$、点$x$での重複度$m$以上（$(X - x)^m \\mid P(X)$、零多項式も割り切れるとみなす）と$(D^{(k)}P)(x) = 0$（$0 \\le k < m$）の同値性、および非零多項式の重複度込み根の個数不等式。
:::

なぜ有限体$\\mathbb{F}_q$上で二次指標和$S(f) := S_1(f) = \\sum_{x \\in \\mathbb{F}_q} \\chi_2(f(x))$の大きさを$O_d(\\sqrt{q})$で抑えられるのだろうか。<!--ref:quadratic-twists-auxiliary#sec-40-2|§{n}.2-->[§40.2](#sec-40-2)<!--/ref-->で定めた分割$\\mathbb{F}_q = \\mathcal{X}_0 \\sqcup \\mathcal{X}_+ \\sqcup \\mathcal{X}_-$（要素数$Z, N_+, N_-$）のもとでは、各符号$\\sigma \\in \\{+1, -1\\}$について$\\sigma S_1(f) = 2N_\\sigma - q + Z$（$0 \\le Z \\le d$）が成り立っていた。したがって符号$\\sigma \\in \\{+1, -1\\}$を1つ固定するごとに$N_\\sigma \\le \\frac{q}{2} + O_d(\\sqrt{q})$を示せれば、両符号を合わせて$\\lvert S_1(f)\\rvert = O_d(\\sqrt{q})$が得られる。

そのために私たちが目指すのは、**$\\mathcal{X}_\\sigma$のすべての元$x$を同時に重複度$m$以上（$m \\approx \\sqrt{q}$）の根に持つ非零多項式$P(X) \\in \\mathbb{F}_q[X]$であって、しかも次数$\\deg P$がおよそ$\\frac{1}{2}qm$程度で抑えられるもの**を符号$\\sigma$ごとに作ることである。もしそんな非零多項式$P(X)$が作れれば、根の個数不等式（<!--ref:hasse-derivatives#thm-39-2|第{n}章 §{n}.3 定理 {n}.2-->[第39章 §39.3 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (3)）から$m N_\\sigma \\le \\deg P$、すなわち$N_\\sigma \\le \\frac{\\deg P}{m} \\approx \\frac{q}{2}$が導かれる。

では、どうして普通に次数$\\lfloor qm/2\\rfloor$以下の1変数多項式$P(X)$をとるだけでは足りないのだろうか。次数$\\lfloor qm/2\\rfloor$以下の多項式の未知係数は$\\lfloor qm/2\\rfloor + 1$個である。ここに$\\mathcal{X}_\\sigma$の各点$x$での消失条件$(D^{(k)}P)(x) = 0$（$0 \\le k < m$）を直接並べると、方程式の本数は$m N_\\sigma$本となり、未知の個数$N_\\sigma$自身に依存してしまう。これでは$N_\\sigma > \\frac{q}{2}$となって$m N_\\sigma > \\lfloor qm/2\\rfloor$となる状況（まさに抑えたい状況）で方程式の本数が未知数の個数$\\lfloor qm/2\\rfloor + 1$以上になるため、未知数と方程式の本数の比較だけでは非自明解の存在を保証できない。

ここで「未知数の個数$U$が方程式の本数$E$より真に大きい（$U > E$）」だけで非自明解の存在が言える理由を確認しておこう。体$\\mathbb{F}_q$ではすべての非零元が乗法逆元を持つため（<!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->）、実数体上と同じ3種類の**行基本変形**（式の入れ替え、非零スカラー倍、ある式のスカラー倍を別の式へ加える操作）がそのまま実行できる。

未知数$U$個・方程式$E$本の同次連立1次方程式$M\\mathbf{v} = \\mathbf{0}$（$M$は$\\mathbb{F}_q$成分の$E \\times U$行列）を行基本変形で階段形にすると、主成分（ピボット）の個数すなわち階数$r_M$は$r_M \\le E$を満たす。したがって解空間$\\{\\mathbf{v} \\in \\mathbb{F}_q^U : M\\mathbf{v} = \\mathbf{0}\\}$の$\\mathbb{F}_q$上の次元（主成分を持たない**自由変数**の個数）は$U - r_M \\ge U - E$、すなわち**$U - E$以上**となる。とくに$U > E$なら自由変数が少なくとも$U - E \\ge 1$個残るため、その1つに$1 \\in \\mathbb{F}_q$、残りに$0$を代入し、下のピボット行から上へ後退代入すれば主変数の値が一意に定まり、$M$の成分を具体的に求めずとも$U > E$だけで非自明解$\\mathbf{v} \\ne \\mathbf{0}$が保証される。

この線形代数の強みを活かすには、方程式の本数$E$が未知の$N_\\sigma$に依存しない形へ書き換える必要がある。そこで登場するのが、基礎体$\\mathbb{F}_q$のすべての元$x$で成り立つ恒等式$x^q = x$（<!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)）と、$x \\in \\mathcal{X}_\\sigma$でオイラーの規準（<!--ref:quadratic-twists-auxiliary#lem-40-1|§{n}.1 補題 {n}.1-->[§40.1 補題 40.1](#lem-40-1)<!--/ref--> (1)）から成り立つ$f(x)^e = \\sigma$（$e := \\frac{q - 1}{2}$）である。多項式$P(X)$をあらかじめ2変数多項式$A(X, Y),\\ B_0(X, Y) \\in \\mathbb{F}_q[X, Y]$を用いて

$$
P(X) := A(X, X^q) + f(X)^e B_0(X, X^q)
$$

の2ブロック形に組んでおくと（後の指標和の上界$B$と区別するため第2の多項式は$B_0$と書く）、見かけの次数$q$や$f^e$を含んでいても、**ハッセ微分を施して$f(X)^k$を掛けたあとに$\\mathcal{X}_\\sigma$上の点$x$を代入すると、$x^q = x$かつ$f(x)^e = \\sigma$によってずっと低い次数の1変数多項式の値へ潰れてくれる**。その低次多項式の全係数を$0$にする条件なら、方程式の本数は$\\mathcal{X}_\\sigma$の要素数$N_\\sigma$に依らず次数だけで決まる。

一般の証明に入る前に、小さな例を手計算して、なぜ未知数と方程式の個数を数えるだけで$N_\\sigma$に依存せず解が見つかるのかを確かめよう。$\\mathbb{F}_5$（$q = 5$、$a = e = \\frac{5 - 1}{2} = 2$）上で$f(X) = X$（$d = 1$）をとり、符号$\\sigma = +1$（$\\mathcal{X}_+ = \\{1, 4\\}$、$N_+ = 2$）、重複度$m = 2$とし、$Y$の次数が$b = 2$未満（かつ$X$の次数が$a = 2$未満、零多項式も含む）の2変数多項式を

$$
\\begin{aligned}
A(X, Y) &= c_{0,0} + c_{1,0}X + c_{0,1}Y + c_{1,1}XY, \\\\
B_0(X, Y) &= d_{0,0} + d_{1,0}X + d_{0,1}Y + d_{1,1}XY
\\end{aligned}
$$

とおき、$P(X) := A(X, X^5) + X^2 B_0(X, X^5)$を定める。未知係数は$U = 2ab = 8$個である。

まず$k = 0$の条件$P(x) = 0$（$x \\in \\mathcal{X}_+$）を調べる。$x \\in \\mathcal{X}_+$では$x^5 = x$かつ$x^2 = +1$なので、$P(x)$は高々2次の多項式$R_{0,+}(X)$を$X = x$で評価した値に一致する：

$$
\\begin{aligned}
R_{0,+}(X)
&= (c_{0,0} + d_{0,0}) \\\\
&\\quad + (c_{1,0} + c_{0,1} + d_{1,0} + d_{0,1})X \\\\
&\\quad + (c_{1,1} + d_{1,1})X^2.
\\end{aligned}
$$

次に$k = 1 < 5$の条件$(D^{(1)}P)(x) = 0$を調べる。<!--ref:hasse-derivatives#thm-39-1|第{n}章 定理 {n}.1-->[第39章 定理 39.1](./ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (4)より$D^{(1)}((X^5)^j) = 0$であり、さらに$D^{(1)}(X^2) = 2X$なので、両辺に$X$を掛けて$X D^{(1)}P(X)$を作ると

$$
\\begin{aligned}
X D^{(1)}P(X)
&= c_{1,0}X + c_{1,1}X \\cdot X^5 \\\\
&\\quad + X^2\\bigl(2B_0(X, X^5) + X D^{(1)}_X B_0(X, X^5)\\bigr)
\\end{aligned}
$$

となる（$D^{(1)}_X$は$X^5$を固定して$X$に関してのみ施したハッセ微分を表す）。ここでも$x \\in \\mathcal{X}_+$に対し$x^5 = x,\\ x^2 = +1$を代入すると、$x (D^{(1)}P)(x) = R_{1,+}(x)$となる多項式

$$
\\begin{aligned}
R_{1,+}(X)
&= 2d_{0,0} \\\\
&\\quad + (c_{1,0} + 3d_{1,0} + 2d_{0,1})X \\\\
&\\quad + (c_{1,1} + 3d_{1,1})X^2
\\end{aligned}
$$

が得られる。ここで$\\mathcal{X}_+ = \\{1, 4\\}$の元は$x = f(x) \\ne 0$であるため、$\\mathbb{F}_5$内で$x$で割ってよく、$R_{1,+}(x) = 0$から$(D^{(1)}P)(x) = 0$が導かれる。

そして多項式$R_{0,+}(X)$と$R_{1,+}(X)$がともに恒等的に零になるための条件は、高々2次の係数がそれぞれ3個あるため、$E = 3 + 3 = 6$本の同次1次方程式にまとまる。実際に行基本変形で解くと、

$$
\\begin{aligned}
d_{0,0} &= 0, & c_{0,0} &= 0, \\\\
d_{1,1} &= 0, & c_{1,1} &= 0, \\\\
c_{1,0} &= 2d_{1,0} + 3d_{0,1}, & c_{0,1} &= 2d_{1,0} + d_{0,1}
\\end{aligned}
$$

と整理され、$N_+ = 2$の値を一度も使うことなく$U - E = 8 - 6 = 2$個の自由変数$(d_{1,0}, d_{0,1})$が残る。とくに$(d_{1,0}, d_{0,1}) = (1, 0)$を選ぶと$A(X, Y) = 2X + 2Y,\\ B_0(X, Y) = X$が得られ、

$$
\\begin{aligned}
P(X)
&= 2X + 2X^5 + X^3 \\\\
&= 2X(X^4 + 3X^2 + 1) \\\\
&= 2X(X^2 - 1)^2 \\\\
&= 2X(X - 1)^2(X - 4)^2 \\in \\mathbb{F}_5[X]
\\end{aligned}
$$

となって、確かに$\\mathcal{X}_+ = \\{1, 4\\}$の両方の元が重複度$m = 2$の根になっている。

この計算で決定的に効いたのは、すべての$x \\in \\mathcal{X}_+$に共通して$x^5 = x$と$f(x)^2 = +1$が成り立つため、方程式の数$E = 6$が点集合$\\mathcal{X}_+$の個数$N_+$や成分を知らなくても決まる点である（有理整数環$\\mathbb{Z}$の素数集合には全点共通のこうした代数恒等式がないため、同じ仕掛けを$\\mathbb{Z}$へ直接移すことはできない）。

---

<a id="sec-40-4"></a>
## §40.4 高階ハッセ微分の多項式$R_{k,\\sigma}(X)$への還元と次数上界

::: prereq
### 体における除算と有限体上の元の固定性 | <!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->・<!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->
体$\\mathbb{F}_q$における非零元での除算、および任意の$x \\in \\mathbb{F}_q$に対する$x^q = x$。

### 二次指標とオイラーの規準 | <!--ref:quadratic-twists-auxiliary#def-40-1|§{n}.1 定義 {n}.1-->[§40.1 定義 40.1](#def-40-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](#lem-40-1)<!--/ref-->
$e := (q - 1)/2$と$f(x)^e = \\chi_2(f(x)) \\cdot 1_{\\mathbb{F}_q}$（$x \\in \\mathbb{F}_q$）。

### ハッセ微分・重複度判定と多項式列$U_k$ | <!--ref:hasse-derivatives#def-39-1|第{n}章 §{n}.1 定義 {n}.1-->[第39章 §39.1 定義 39.1](./ch39-character-sums-and-hasse-derivatives.md#def-39-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-1|定理 {n}.1-->[定理 39.1](./ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-2|§{n}.3 定理 {n}.2-->[§39.3 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->・<!--ref:hasse-derivatives#lem-39-2|§{n}.4 補題 {n}.2-->[§39.4 補題 39.2](./ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref-->
線形性・次数評価・積の法則、$0 \\le k < q$に対する$D^{(k)}(A B^q) = (D^{(k)}A)B^q$、$(X - x)^m \\mid P(X)$と$(D^{(k)}P)(x) = 0$（$0 \\le k < m$）の同値性、および$f^k D^{(k)}(f^e) = f^e U_k$（$U_k = 0$または$\\deg U_k \\le k(d - 1)$）。

### 符号集合への分割と解空間の次元下限 | <!--ref:quadratic-twists-auxiliary#sec-40-2|§{n}.2-->[§40.2](#sec-40-2)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->
$\\mathcal{X}_\\sigma$の定義、および同次連立1次方程式の解空間の次元評価（$U - E$以上）と$U > E$からの非自明解の存在。
:::

一般の$q,\\ f,\\ m$へ進む前に記号を整理する。本節以降では、2変数多項式$A(X, Y)$と$B_0(X, Y)$に含まれる未知係数の総数を添字なしの大文字$U := 2ab$で表す<!--mn:mn-40-3-->。

::: margin mn-40-3 | 記号の区別 | 未知係数の総数を添字なしの大文字$U := 2ab$で表す
前章の<!--ref:hasse-derivatives#lem-39-2|第{n}章 補題 {n}.2-->[第39章 補題 39.2](./ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref-->で定義された多項式列$U_k(X) \\in \\mathbb{F}_q[X]$（次数$k(d - 1)$以下で零多項式の可能性もある）と、本章の未知数個数$U = 2ab \\in \\mathbb{N}$は別の対象です。混同を防ぐため、前者は必ず$U_k$や$U_r$のように添字付きで記します。
:::

それでは一般の次数$d \\ge 1$の多項式$f$に対して、$f(X)^k D^{(k)}P(X)$を縮約多項式$R_{k,\\sigma}(X)$へ落とす補題を証明しよう。

<a id="lem-40-2"></a>
> **補題 40.2（$f(X)^k D^{(k)}P(X)$の縮約と次数評価）**
> 奇素数冪$q \\ge 3$、$a = e := \\frac{q - 1}{2}$、整数$b \\ge 1$、$1 \\le m \\le q$、次数$d \\ge 1$の多項式$f \\in \\mathbb{F}_q[X]$、および符号$\\sigma \\in \\{+1, -1\\}$を固定する。
>
> $$
> \\begin{aligned}
> A(X, Y) &= \\sum_{j=0}^{b - 1} A_j(X) Y^j, \\\\
> B_0(X, Y) &= \\sum_{j=0}^{b - 1} B_{0,j}(X) Y^j \\in \\mathbb{F}_q[X, Y]
> \\end{aligned}
> $$
>
> （各$A_j, B_{0,j} \\in \\mathbb{F}_q[X]$は零多項式であるか$\\deg A_j < a,\\ \\deg B_{0,j} < a$を満たすとする；すなわち$A, B_0$の各々は零多項式であるか$X$次数が$a$未満かつ$Y$次数が$b$未満である）に対し、1変数多項式
>
> $$
> P(X) := A(X, X^q) + f(X)^e B_0(X, X^q) \\in \\mathbb{F}_q[X]
> $$
>
> を定める。このとき各整数$0 \\le k < m$に対して次が成り立つ：
>
> 1. **微分展開の恒等式**
>    <!--ref:hasse-derivatives#lem-39-2|第{n}章 補題 {n}.2-->[第39章 補題 39.2](./ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref-->の多項式列$U_r \\in \\mathbb{F}_q[X]$（$f^r D^{(r)}(f^e) = f^e U_r$）を用いて、
>
>    $$
>    \\begin{aligned}
>    f(X)^k D^{(k)}P(X)
>    &= \\sum_{j=0}^{b - 1} f(X)^k\\bigl(D^{(k)}A_j(X)\\bigr)(X^q)^j \\\\
>    &\\quad + f(X)^e \\sum_{j=0}^{b - 1} S_{k,j}(X)\\,(X^q)^j
>    \\end{aligned}
>    $$
>
>    が成り立つ。ただし
>
>    $$
>    S_{k,j}(X) := \\sum_{r=0}^{k} f(X)^{k - r} U_r(X)\\bigl(D^{(k - r)}B_{0,j}(X)\\bigr)
>    $$
>
>    とおいた。
> 2. **縮約多項式$R_{k,\\sigma}(X)$の次数と一致**
>    上の右辺において$(X^q)^j$を$X^j$に、$f(X)^e$を定数$\\sigma$に置き換えた1変数多項式
>
>    $$
>    \\begin{aligned}
>    R_{k,\\sigma}(X)
>    &:= \\sum_{j=0}^{b - 1} f(X)^k\\bigl(D^{(k)}A_j(X)\\bigr)X^j \\\\
>    &\\quad + \\sigma \\sum_{j=0}^{b - 1} S_{k,j}(X)\\,X^j \\in \\mathbb{F}_q[X]
>    \\end{aligned}
>    $$
>
>    は、すべての$x \\in \\mathcal{X}_\\sigma$において$f(x)^k (D^{(k)}P)(x) = R_{k,\\sigma}(x)$を満たし、さらに$R_{k,\\sigma} = 0$であるか、または
>
>    $$
>    \\deg R_{k,\\sigma} \\le a + b - 2 + k(d - 1)
>    $$
>
>    が成り立つ。

**証明.** **(1)** $0 \\le k < m \\le q$より$0 \\le k < q$である。ハッセ微分の線形性（<!--ref:hasse-derivatives#thm-39-1|第{n}章 定理 {n}.1-->[第39章 定理 39.1](./ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (1)）より、

$$
\\begin{aligned}
D^{(k)}P(X)
&= \\sum_{j=0}^{b - 1} D^{(k)}\\bigl(A_j(X) X^{qj}\\bigr) \\\\
&\\quad + \\sum_{j=0}^{b - 1} D^{(k)}\\bigl(f(X)^e B_{0,j}(X) X^{qj}\\bigr)
\\end{aligned}
$$

と分解できる。ここで$(X^j)^q = X^{qj}$と書けば<!--ref:hasse-derivatives#thm-39-1|第{n}章 定理 {n}.1-->[第39章 定理 39.1](./ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (4)が適用でき、

$$
\\begin{aligned}
D^{(k)}\\bigl(A_j(X)(X^j)^q\\bigr) &= \\bigl(D^{(k)}A_j(X)\\bigr)(X^q)^j, \\\\
D^{(k)}\\bigl(f(X)^e B_{0,j}(X)(X^j)^q\\bigr) &= \\bigl(D^{(k)}(f(X)^e B_{0,j}(X))\\bigr)(X^q)^j
\\end{aligned}
$$

が成り立つ。さらに第2和の各項へハッセ微分の積の法則（<!--ref:hasse-derivatives#thm-39-1|第{n}章 定理 {n}.1-->[第39章 定理 39.1](./ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (2)）を適用すると、

$$
D^{(k)}\\bigl(f(X)^e B_{0,j}(X)\\bigr)
= \\sum_{r=0}^{k} \\bigl(D^{(r)}(f(X)^e)\\bigr)\\bigl(D^{(k - r)}B_{0,j}(X)\\bigr)
$$

となる。両辺に$f(X)^k$を掛け、各項の$f(X)^k$を$f(X)^{k - r} f(X)^r$と分けて<!--ref:hasse-derivatives#lem-39-2|第{n}章 補題 {n}.2-->[第39章 補題 39.2](./ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref--> (1)の$f(X)^r D^{(r)}(f(X)^e) = f(X)^e U_r(X)$を代入すれば、

$$
\\begin{aligned}
f(X)^k D^{(k)}\\bigl(f(X)^e B_{0,j}(X)\\bigr)
&= \\sum_{r=0}^{k} f(X)^{k - r}\\bigl(f(X)^r D^{(r)}(f(X)^e)\\bigr)\\bigl(D^{(k - r)}B_{0,j}(X)\\bigr) \\\\
&= f(X)^e S_{k,j}(X)
\\end{aligned}
$$

を得る。これを$j = 0, \\dots, b - 1$について足し合わせれば(1)が示される。

**(2)** 任意の$x \\in \\mathcal{X}_\\sigma \\subset \\mathbb{F}_q$をとると、<!--ref:finite-fields#prop-33-1|第{n}章 §{n}.1 命題 {n}.1-->[第33章 §33.1 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)より$x^q = x$、よって$(x^q)^j = x^j$であり、さらに<!--ref:quadratic-twists-auxiliary#lem-40-1|§{n}.1 補題 {n}.1-->[§40.1 補題 40.1](#lem-40-1)<!--/ref--> (1)より$f(x)^e = \\chi_2(f(x))\\cdot 1_{\\mathbb{F}_q} = \\sigma$が成り立つ。したがって(1)の恒等式に$X = x$を代入すれば、右辺はそのまま$R_{k,\\sigma}(x)$に一致する。

次に$R_{k,\\sigma}(X)$の次数を上界評価する。<!--ref:hasse-derivatives#thm-39-1|第{n}章 定理 {n}.1-->[第39章 定理 39.1](./ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (1)より、各$j$に対し$D^{(k)}A_j \\ne 0$のときは$\\deg(D^{(k)}A_j) \\le \\deg A_j - k \\le a - 1 - k$である（$k > \\deg A_j$または$A_j = 0$なら$D^{(k)}A_j = 0$）。また$\\deg(f^k) = kd$、$\\deg(X^j) = j \\le b - 1$ゆえ、第1和の各非零項の次数は

$$
kd + (a - 1 - k) + (b - 1) = a + b - 2 + k(d - 1)
$$

以下である。同様に第2和において$0 \\le r \\le k$かつ$0 \\le j \\le b - 1$を固定すると、$U_r = 0$または$D^{(k-r)}B_{0,j} = 0$のときはその項は$0$であり、両方とも非零のときは<!--ref:hasse-derivatives#lem-39-2|第{n}章 補題 {n}.2-->[第39章 補題 39.2](./ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref--> (2)から$\\deg U_r \\le r(d - 1)$、<!--ref:hasse-derivatives#thm-39-1|第{n}章 定理 {n}.1-->[第39章 定理 39.1](./ch39-character-sums-and-hasse-derivatives.md#thm-39-1)<!--/ref--> (1)から$\\deg(D^{(k-r)}B_{0,j}) \\le a - 1 - (k - r)$であるから、積の次数は

$$
\\begin{aligned}
(k - r)d + r(d - 1) + \\bigl(a - 1 - (k - r)\\bigr) + j
&\\le kd - r + a - 1 - k + r + (b - 1) \\\\
&= a + b - 2 + k(d - 1)
\\end{aligned}
$$

で抑えられる。すべての非零項の次数がこの値以下であるから、$R_{k,\\sigma} \\ne 0$ならば$\\deg R_{k,\\sigma} \\le a + b - 2 + k(d - 1)$が成り立つ。$\\blacksquare$

ここまでで、有限集合$\\mathcal{X}_\\sigma$の各点$x$における$0 \\le k < m$階の重複度条件$(D^{(k)}P)(x) = 0$は、次数の小さい縮約多項式の評価条件$R_{k,\\sigma}(x) = 0$へ言い換えられた。有限集合$\\mathcal{X}_\\sigma$上での消滅と多項式が恒等的に零であることとは異なるが、この評価条件が未知の$x \\in \\mathcal{X}_\\sigma$に依らず満たされる十分条件として多項式の恒等零$R_{k,\\sigma}(X) = 0$（全係数が$0$）を課せば、次節のように未知数の個数$U$と方程式の本数$E$を比較して非零解$(A, B_0) \\ne (0, 0)$を取り出せる。

---

<a id="sec-40-5"></a>
## §40.5 未知数と方程式の個数比較——補助多項式の線形代数構成

::: prereq
### 体上の同次連立1次方程式 | <!--ref:polynomial-rings#def-32-1|第{n}章 §{n}.1 定義 {n}.1-->[第32章 §32.1 定義 32.1](./ch32-ideals-and-polynomial-rings.md#def-32-1)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->
体$\\mathbb{F}_q$上の$U$個の未知数と$E$本の方程式からなる同次連立1次方程式では、$U > E$のとき常に非自明解が存在すること。

### 符号集合・補助多項式と縮約多項式$R_{k,\\sigma}$ | <!--ref:quadratic-twists-auxiliary#sec-40-2|§{n}.2-->[§40.2](#sec-40-2)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->・<!--ref:quadratic-twists-auxiliary#lem-40-2|§{n}.4 補題 {n}.2-->[§40.4 補題 40.2](#lem-40-2)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-2|第{n}章 §{n}.3 定理 {n}.2-->[第39章 §39.3 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->
$\\mathcal{X}_\\sigma$の各点$x$での評価条件$(D^{(k)}P)(x) = 0$が$R_{k,\\sigma}(x) = 0$（$R_{k,\\sigma}$は零または次数高々$a + b - 2 + k(d - 1)$）へ縮約され、未知の$x$に依らない十分条件として多項式の恒等零$R_{k,\\sigma}(X) = 0$を課せること、および重複度$m$の特徴づけ。
:::

ここで<!--ref:quadratic-twists-auxiliary#lem-40-2|補題 {n}.2-->[補題 40.2](#lem-40-2)<!--/ref-->による次数下降の効果を見極めよう。この時点では$P(X) = 0$の可能性もあり、$P(X) \\ne 0$でもその次数は$D := a - 1 + q(b - 1) + ed$以下（$qb$のスケール）であるが、縮約多項式$R_{k,\\sigma}(X)$の次数上界$a + b - 2 + k(d - 1)$では**$(X^q)^j$に由来する$qj$が$j$（最大$b - 1$）へ落ち、$f(X)^e$に由来する$ed$も次数評価に入らない**。結果として$0 \\le k < m$全体の方程式の本数$E$は$m(a + b - 1) + (d - 1)\\frac{m(m - 1)}{2}$本に収まる。

これまで繰り返し$m \\approx \\sqrt{q}$を目安にしてきたが、なぜその大きさになるのかを定数を詰める前に確かめておこう。$d$を固定し、$a = e = \\frac{q - 1}{2}$、$b = \\frac{m}{2} + O_d(1)$（$1 \\le m \\le q$）を試すと、もし$P(X) \\ne 0$であれば根の個数不等式から$N_\\sigma \\le \\frac{D}{m} = \\frac{q}{2} + O_d\\!\\left(\\frac{q}{m}\\right)$となるため、誤差$O_d(q/m)$を縮めるには$m$を大きくしたい。

他方、未知数の個数$U = 2ab = (q - 1)b$と$E = ma + m(b - 1) + (d - 1)\\frac{m(m - 1)}{2}$から共通の主項$ma = \\frac{q - 1}{2}m$を差し引くと、$E$に残るのは$m(b - 1)$と$(d - 1)\\frac{m(m - 1)}{2}$の和である。後者は$d = 1$で$0$になるが、$b = \\frac{m}{2} + O_d(1)$を代入すれば両者の和は常に$\\frac{d m^2}{2} + O_d(m)$となる。これに対し、$b$を$\\frac{m}{2}$から定数（$O_d(1)$）だけ増やしたときの$U - ma = (q - 1)\\bigl(b - \\frac{m}{2}\\bigr)$は$q$の規模であるから、この構成で個数比較$U > E$から解を保証するとき、$\\frac{d m^2}{2}$と$q$の規模の増分が釣り合うところが$m \\approx \\sqrt{q}$になり、そこでは$\\frac{d m^2}{2}$を打ち消す分だけ$b$を$\\frac{m}{2}$より増やす必要がある（実際、たとえば$q = 1009, d = 3, m = 31$で$b = 16$ととるだけでは$U = 16128 < E = 17019$となり、個数比較では解を保証できない）。主項が相殺した後の差$U - E$を次の定理で正確に計算し、$b$の具体的な選び方を決めよう。

なおあらかじめ見極めておきたいのは、$U > E$が直接与えるのは2変数多項式の組$(A, B_0) \\ne (0, 0)$の存在だけであり、$Y = X^q$を代入した1変数多項式$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$が恒等零に潰れない保証はまだ含まない点である。実際、一般には2変数式$Q(X, Y) = Y - X^q \\ne 0$が代入$Y = X^q$で恒等零$Q(X, X^q) = 0$へ消えるように、次数制限$\\deg_X < a,\\ \\deg_Y < b$（$a, b \\ge 2$、すなわち$q \\ge 5,\\ b \\ge 2$）の内側でも無平方でない例$f(X) = X^2$に対しては$A(X, Y) = Y,\\ B_0(X, Y) = -X$（$(A, B_0) \\ne (0, 0)$）が$f(X)^e = X^{q - 1}$ゆえ$P(X) = X^q - X^q = 0$と消えてしまう。それゆえ、まず本章では$f$の無平方性をまだ使わずに非零解$(A, B_0) \\ne (0, 0)$の空間を線形代数で確保し、そのうえで次章で無平方性を使って$P(X) \\ne 0$を証明するという2段階に分ける。

<a id="thm-40-2"></a>
> **定理 40.2（高い重複度条件を満たす補助多項式の構成）**
> 奇素数冪$q \\ge 3$、$a = e := \\frac{q - 1}{2}$、整数$b \\ge 1$、$1 \\le m \\le q$、次数$d \\ge 1$の多項式$f \\in \\mathbb{F}_q[X]$、および符号$\\sigma \\in \\{+1, -1\\}$をとる。未知数の個数$U := 2ab$と方程式数の上限
>
> $$
> E := m(a + b - 1) + (d - 1)\\frac{m(m - 1)}{2}
> $$
>
> が条件$U > E$を満たすならば、$(A, B_0) \\ne (0, 0)$であり、かつ各$F \\in \\{A, B_0\\}$は$F = 0$または$\\deg_X F < a$かつ$\\deg_Y F < b$を満たすような組$A, B_0 \\in \\mathbb{F}_q[X, Y]$が存在して、対応する1変数多項式
>
> $$
> P(X) := A(X, X^q) + f(X)^e B_0(X, X^q) \\in \\mathbb{F}_q[X]
> $$
>
> はすべての$x \\in \\mathcal{X}_\\sigma$において
>
> $$
> (D^{(k)}P)(x) = 0 \\qquad (0 \\le k < m)
> $$
>
> すなわち$(X - x)^m \\mid P(X)$を満たす（より強く、すべての$0 \\le k < m$で<!--ref:quadratic-twists-auxiliary#lem-40-2|補題 {n}.2-->[補題 40.2](#lem-40-2)<!--/ref-->の$R_{k,\\sigma}(X) = 0$を満たす組$(A, B_0)$全体のなす$\\mathbb{F}_q$-ベクトル空間の次元は$U - E$以上である）。
>
> とくに$q \\ge 9$のとき、パラメータを
>
> $$
> \\begin{aligned}
> m &:= \\lfloor\\sqrt{q}\\rfloor, \\\\
> a = e &:= \\frac{q - 1}{2}, \\\\
> b &:= \\left\\lceil\\frac{m}{2}\\right\\rceil + 2d + 2
> \\end{aligned}
> $$
>
> と選べば、$1 \\le m < q$および$U > E$が必ず成り立つ。

**証明.** $A(X, Y) = \\sum_{i=0}^{a-1}\\sum_{j=0}^{b-1} c_{i,j} X^i Y^j$、$B_0(X, Y) = \\sum_{i=0}^{a-1}\\sum_{j=0}^{b-1} d_{i,j} X^i Y^j$とおき、$U = 2ab$個の係数$(c_{i,j}, d_{i,j}) \\in \\mathbb{F}_q^U$を未知数とみなす（各$F \\in \\{A, B_0\\}$は係数がすべて$0$なら$F = 0$、そうでなければ$\\deg_X F < a$かつ$\\deg_Y F < b$を満たす）。

各$k \\in \\{0, 1, \\dots, m - 1\\}$に対して<!--ref:quadratic-twists-auxiliary#lem-40-2|補題 {n}.2-->[補題 40.2](#lem-40-2)<!--/ref--> (2)の$R_{k,\\sigma}(X)$の展開式を見ると、$U_r(X)$や$f(X)^k$の係数は$f$と$q$のみで決まる定数であり、$D^{(k)}A_j,\\ D^{(k-r)}B_{0,j}$の各係数は$(c_{i,j}, d_{i,j})$の線形結合であるから、$R_{k,\\sigma}(X)$における$X^t$の係数（$0 \\le t \\le a + b - 2 + k(d - 1)$）は未知数$(c_{i,j}, d_{i,j})$に関する$\\mathbb{F}_q$上の同次1次式となる。したがってすべての$0 \\le k < m$に対して多項式として$R_{k,\\sigma}(X) = 0$を課す条件は、合計

$$
\\begin{aligned}
E'
&:= \\sum_{k=0}^{m - 1} \\bigl(a + b - 1 + k(d - 1)\\bigr) \\\\
&= m(a + b - 1) + (d - 1)\\frac{m(m - 1)}{2} = E
\\end{aligned}
$$

本の同次1次方程式$M\\mathbf{v} = \\mathbf{0}$（$M$は$\\mathbb{F}_q$成分の$E \\times U$行列、$\\mathbf{v} \\in \\mathbb{F}_q^U$）に言い換えられる。仮定$U > E$と<!--ref:quadratic-twists-auxiliary#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->の議論より、$M$の階数$r_M$は$r_M \\le E < U$を満たし、解空間の$\\mathbb{F}_q$上の次元は$U - r_M \\ge U - E$、すなわち自由変数が少なくとも$U - E \\ge 1$個残る<!--mn:mn-40-4-->。よって非自明解$\\mathbf{v} \\ne \\mathbf{0}$、すなわち$(A, B_0) \\ne (0, 0)$を得る（$E$があくまで階数の上限であり解空間の次元が$U - E$以上となる意味は<!--ex:quadratic-twists-auxiliary#exr-40-4|問題 {n}.4-->[問題 40.4](../exercises/ex40.md#exr-40-4)<!--/ex-->でも具体例で確かめる）。

::: margin mn-40-4 | 次元条件は十分条件 | 自由変数が少なくとも$U - E \\ge 1$個残る
方程式の本数$E$が未知数$U$より真に小さいこと（$U > E$）は、非自明解$(A, B_0) \\ne (0, 0)$が存在するための十分条件です。逆に$U \\le E$となるパラメータであっても、係数行列$M$の階数$r_M$が$U$より小さくなれば非自明解は存在し得ます。ただし未知数と方程式の個数比較だけでは解の存在を保証できないため、本定理では$U > E$を課しています。
:::

この解から定まる$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$に対し、任意の$x \\in \\mathcal{X}_\\sigma$と$0 \\le k < m$をとると、<!--ref:quadratic-twists-auxiliary#lem-40-2|補題 {n}.2-->[補題 40.2](#lem-40-2)<!--/ref--> (2)より$f(x)^k (D^{(k)}P)(x) = R_{k,\\sigma}(x) = 0$となる。ここで$x \\in \\mathcal{X}_\\sigma$では$\\chi_2(f(x)) = \\sigma \\in \\{+1, -1\\}$より$f(x) \\ne 0$であるため、体$\\mathbb{F}_q$において$f(x)^k \\ne 0$で両辺を割ることができ、$(D^{(k)}P)(x) = 0$（$0 \\le k < m$）を得る。重複度の判定定理（<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->の(1)）は$P = 0$の場合（$0 = 0$および$(X - x)^m \\mid 0$が自明に成立）も含めて任意の多項式に適用できるため、すべての$x \\in \\mathcal{X}_\\sigma$で$(X - x)^m \\mid P(X)$が従う。

最後に$q \\ge 9$で指定のパラメータをとったときに$1 \\le m < q$と$U > E$が成り立つことを確かめる。まず$q \\ge 9$より$\\sqrt{q} \\ge 3$なので$3 \\le m = \\lfloor\\sqrt{q}\\rfloor \\le \\sqrt{q} < q$（とくに$1 \\le m < q$）である。次に$2a = q - 1$および$\\delta := b - \\frac{m}{2}$とおくと、$m$が偶数のとき$\\delta = 2d + 2$、$m$が奇数のとき$\\delta = 2d + \\frac{5}{2}$となるから、いずれの場合も

$$
2d + 2 \\le \\delta \\le 2d + \\frac{5}{2}
$$

が成り立つ。$U - E$に$2a = q - 1$と$b = \\frac{m}{2} + \\delta$を代入して展開しよう：

$$
\\begin{aligned}
U - E
&= 2ab - m(a + b - 1) - (d - 1)\\frac{m(m - 1)}{2} \\\\
&= (2a - m)b - m(a - 1) - (d - 1)\\frac{m^2 - m}{2} \\\\
&= (q - 1 - m)\\left(\\frac{m}{2} + \\delta\\right) - m\\frac{q - 3}{2} - (d - 1)\\frac{m^2 - m}{2}.
\\end{aligned}
$$

$\\delta$を含まない項を$m^2$と$m$の係数ごとに整理すると、

$$
\\begin{aligned}
&(q - 1 - m)\\frac{m}{2} - m\\frac{q - 3}{2} - (d - 1)\\frac{m^2 - m}{2} \\\\
&\\quad = \\frac{(q - 1)m - m^2 - (q - 3)m - (d - 1)m^2 + (d - 1)m}{2} \\\\
&\\quad = -\\frac{d m^2}{2} + \\frac{(d + 1)m}{2}
\\end{aligned}
$$

となるため、恒等式

$$
U - E = (q - 1 - m)\\delta - \\frac{d m^2}{2} + \\frac{(d + 1)m}{2}
$$

が得られる。ここで$t := \\sqrt{q} \\ge 3$とおくと$m \\le t$および$q = t^2$ゆえ、

$$
\\begin{aligned}
q - 1 - m - \\frac{q}{2}
&= \\frac{q}{2} - m - 1 \\\\
&\\ge \\frac{t^2}{2} - t - 1 \\\\
&= \\frac{(t - 1)^2 - 3}{2} \\ge \\frac{2^2 - 3}{2} = \\frac{1}{2} > 0
\\end{aligned}
$$

が成り立ち、したがって$q - 1 - m > \\frac{q}{2}$である。これに$\\delta \\ge 2d + 2 > 0$および$m^2 \\le q$、$m > 0$を合わせれば、

$$
\\begin{aligned}
U - E
&> \\frac{q}{2}(2d + 2) - \\frac{dq}{2} + \\frac{(d + 1)m}{2} \\\\
&= \\left(\\frac{d}{2} + 1\\right)q + \\frac{(d + 1)m}{2} > 0
\\end{aligned}
$$

となり、すべての$q \\ge 9$および$d \\ge 1$について$U > E$が成り立つ（たとえば最小の$q = 9,\\ d = 1$では$m = 3,\\ a = 4,\\ b = 6$となり、$U = 48 > E = 27$で$U - E = 21 \\ge 1$を確かめられる）。$\\blacksquare$

ここで立ち止まって論理の現在地と次章への繋がりを確認しよう。<!--ref:quadratic-twists-auxiliary#thm-40-2|定理 {n}.2-->[定理 40.2](#thm-40-2)<!--/ref-->が条件$U > E$から保証したのは、縮約多項式$R_{k,\\sigma}(X) = 0$（$0 \\le k < m$）を満たす組$(A, B_0)$の解空間が少なくとも$U - E$（$\\ge 1$）の次元を持ち、したがって2変数の係数組として**非零の解$(A, B_0) \\ne (0, 0)$が存在する**ことまでである。先ほどの$f(X) = X^2$の例が示した通り、$Y = X^q$を代入した1変数多項式$P(X) = A(X, X^q) + f(X)^e B_0(X, X^q)$が恒等零$P(X) = 0$に潰れないことはまだ示されておらず、<!--ref:hasse-derivatives#thm-39-2|第{n}章 §{n}.3 定理 {n}.2-->[第39章 §39.3 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref--> (3)の根の個数不等式もまだ適用できない。次章<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->では、まず<!--ref:stepanov#sec-41-1|§{n}.1-->[§41.1](./ch41-stepanov-method-proof.md#sec-41-1)<!--/ref-->で無平方多項式$f$の単根展開を用いて$P(X) \\ne 0$と次数上界$\\deg P \\le D := a - 1 + q(b - 1) + ed$を証明し、続く<!--ref:stepanov#sec-41-2|§{n}.2-->[§41.2](./ch41-stepanov-method-proof.md#sec-41-2)<!--/ref-->で指標和の上界$B := 2\\lfloor D/m\\rfloor - q + d$と一様平方根評価を導いたうえで、<!--ref:stepanov#sec-41-3|§{n}.3-->[§41.3](./ch41-stepanov-method-proof.md#sec-41-3)<!--/ref-->の拡大体増幅によって曲線版リーマン予想とハッセ＝ヴェイユ境界の証明を完結させる。

---

<a id="sec-40-6"></a>
## §40.6 演習問題

---

<a id="col-40-01"></a>
::: info 章末余白コラム：ディオファントス近似と有限体——トゥエ＝ジーゲルの補助多項式法との構造比較
#### 1. 1909年のトゥエと1921年のジーゲルによる2変数補助多項式

「多数の高階微分条件を同次連立1次方程式に書き換え、未知数の個数が方程式の本数を上回ることから非零の補助多項式を作る」という発想は、数論の歴史において標数$0$の**ディオファントス近似**（代数的数の有理数近似）の分野で古くから鍛えられてきた。**アラン・ベイカー**（Alan Baker）の専門書 *Transcendental Number Theory*, Chapter 7（[\`[Baker7]\`](../references/bibliography.md#bib-baker7)）に整理されている通り、1909年に**アクセル・トゥエ**（Axel Thue）は、次数$3$以上の代数的数$\\alpha$に対する有理数近似の精度に非自明な限界を与え、整数係数かつ次数$3$以上で$\\mathbb{Q}$上既約な二変数斉次形式$F(X, Y)$と固定した非零整数$m$に対するトゥエ方程式$F(x, y) = m$の整数解の有限性を示すために、点$(\\alpha, \\alpha)$の周りで高階の偏導関数が消える**2変数補助多項式**$P(X, Y) \\in \\mathbb{Z}[X, Y]$を導入した。続いて1921年には**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）が、補助多項式の次数と消失位数の釣り合いを改良することで有理近似指数の上界をさらに引き下げた（[\`[Baker7]\`](../references/bibliography.md#bib-baker7)）。

#### 2. ステパノフ法との仕組みの類似と、対象・証明の違い

本章（<!--ref:quadratic-twists-auxiliary#sec-40-3|§{n}.3-->[§40.3](#sec-40-3)<!--/ref-->〜<!--ref:quadratic-twists-auxiliary#sec-40-4|§{n}.4-->[§40.4](#sec-40-4)<!--/ref-->）から次章<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->にかけて学ぶ1969年のステパノフの手法（[\`[Ste1969]\`](../references/bibliography.md#bib-ste1969)）を、トゥエとジーゲルの補助多項式法と並べてみると、両者の間に直接の歴史的影響を断定することはしないものの、骨格の類似と舞台の違いが鮮明に浮かび上がる。

- **仕組みの類似**
  どちらの手法も、1変数だけでは足りない自由度を2変数の補助多項式によって確保し、「指定した点での高階微分の消滅」を未知係数に関する線形方程式系として立て、未知数の個数が制約の本数を上回るという次元比較から非零の解を取り出す。そして最後に「構成した補助対象が零に潰れないこと」と「上からの大きさ（または次数）の評価」を突き合わせて目的の不等式を導く。
- **対象と証明機構の違い**
  トゥエとジーゲル（[\`[Baker7]\`](../references/bibliography.md#bib-baker7)）が扱ったのは標数$0$の代数的数への有理数近似であり、そこでは鳩の巣原理（ジーゲルの補題）を用いて整数係数の絶対値まで小さく抑えた補助多項式を作り、有理点での非零値が分母のべきを掛けて絶対値$1$以上の整数になるという**アルキメデス的な大きさの下界**とテイラー展開による解析的上界を衝突させる。これに対し、有限体$\\mathbb{F}_q$上の曲線の有理点個数を扱うステパノフ法には通常の絶対値や係数の大小がない。その代わり、体$\\mathbb{F}_q$上の純粋なガウス消去法（$U > E$）だけで非零係数組$(A, B_0) \\ne (0, 0)$を取り出し、有限体特有の恒等式$x^q = x$と$f(x) \\ne 0$の点でのオイラーの規準$f(x)^{(q-1)/2} = \\pm 1$で方程式数$E$を点個数から切り離すとともに、標数$p$で$k! = 0$の壁を越えるハッセ微分$D^{(k)}$と単根展開（<!--ref:stepanov#sec-41-1|第{n}章 §{n}.1-->[第41章 §41.1](./ch41-stepanov-method-proof.md#sec-41-1)<!--/ref-->）によって多項式としての非零性$P(X) \\ne 0$と根の個数不等式$m N_\\sigma \\le \\deg P$へ結びつけている。
:::
`,n=`# 第<!--chnum:quadratic-twists-auxiliary-->40<!--/chnum-->章 演習問題

<a id="exr-40-1"></a>
### 問題 40.1（計算・証明｜★★☆）
奇素数冪$q$に対し、位数$q$の有限体$\\mathbb{F}_q$上の次数$1$および$2$の無平方多項式について、二次指標和の閉じた値と種数$0$の射影有理点個数を計算せよ。

1. $1$次多項式$f(x) = a_1 x + a_0 \\in \\mathbb{F}_q[x]$（$a_1 \\in \\mathbb{F}_q^\\times$）に対して指標和$S_1(f) := \\sum_{x \\in \\mathbb{F}_q}\\chi_2(a_1 x + a_0) = 0$が成り立つことを示し、<!--ref:quadratic-twists-auxiliary#thm-40-1|定理 {n}.1-->[定理 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref-->から$N_1^{\\mathrm{aff}} = q$および射影モデル$C$の点数$N_1 = q + 1$が従うことを確かめよ。
2. 無平方な$2$次多項式$f(x) = a_2 x^2 + a_1 x + a_0 \\in \\mathbb{F}_q[x]$（$a_2 \\in \\mathbb{F}_q^\\times$、判別式$\\Delta := a_1^2 - 4a_2 a_0 \\ne 0_{\\mathbb{F}_q}$）に対して、平方完成と変数変換を用いて

   $$
   \\sum_{x \\in \\mathbb{F}_q} \\chi_2\\bigl(a_2 x^2 + a_1 x + a_0\\bigr) = -\\chi_2(a_2)
   $$

   を証明せよ。さらに<!--ref:quadratic-twists-auxiliary#thm-40-1|定理 {n}.1-->[定理 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref--> (2)により無限遠点の個数$N_1^\\infty$を加えると、$\\chi_2(a_2) = 1$でも$\\chi_2(a_2) = -1$でも射影有理点個数が$N_1 = q + 1$に一致することを示せ。

::: details ヒント
1. $a_1 \\ne 0_{\\mathbb{F}_q}$ゆえ写像$x \\mapsto a_1 x + a_0$は$\\mathbb{F}_q$上の全単射になり、<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref--> (2)の和の相殺に帰着できる。
2. $q$が奇数なので$2a_2$で割って平方完成すると$\\sum_{u \\in \\mathbb{F}_q}\\chi_2(u^2 - \\delta)$（$\\delta \\in \\mathbb{F}_q^\\times$）に帰着する。<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref--> (3)で方程式$v^2 - u^2 = -\\delta$の解の個数に言い換え、左辺の因数分解を利用せよ。
:::

::: details 解答
1. $a_1 \\in \\mathbb{F}_q^\\times$であるため、写像$\\varphi\\colon \\mathbb{F}_q \\to \\mathbb{F}_q,\\ \\varphi(x) := a_1 x + a_0$は逆写像$\\varphi^{-1}(y) = a_1^{-1}(y - a_0)$を持つ全単射である。したがって$y = a_1 x + a_0$と変数を置き換えれば、<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref--> (2)より

   $$
   S_1(f) = \\sum_{x \\in \\mathbb{F}_q} \\chi_2(a_1 x + a_0) = \\sum_{y \\in \\mathbb{F}_q} \\chi_2(y) = 0
   $$

   が成り立つ。よって<!--ref:quadratic-twists-auxiliary#thm-40-1|定理 {n}.1-->[定理 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref--> (1), (2)（次数$d = 1$は奇数ゆえ$N_1^\\infty = 1$）から、$N_1^{\\mathrm{aff}} = q + 0 = q$および$N_1 = q + 1 + 0 = q + 1$を得る。

2. $q$は奇数であるため体$\\mathbb{F}_q$内で$2\\cdot 1_{\\mathbb{F}_q} \\ne 0_{\\mathbb{F}_q}$であり、$2$および$4a_2$の逆元が存在する。平方完成を行うと

   $$
   \\begin{aligned}
   f(x)
   &= a_2\\left(x^2 + \\frac{a_1}{a_2}x + \\frac{a_0}{a_2}\\right) \\\\
   &= a_2\\left(\\left(x + \\frac{a_1}{2a_2}\\right)^{\\!2} - \\frac{a_1^2 - 4a_2 a_0}{4a_2^2}\\right) \\\\
   &= a_2\\bigl(u^2 - \\delta\\bigr)
   \\end{aligned}
   $$

   と書ける。ただし$u := x + \\frac{a_1}{2a_2}$および$\\delta := \\frac{\\Delta}{4a_2^2}$とおいた。無平方性の仮定より$\\Delta \\ne 0_{\\mathbb{F}_q}$であるから$\\delta \\in \\mathbb{F}_q^\\times$であり、$x \\mapsto u$は$\\mathbb{F}_q$上の全単射である。

   <!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref--> (2)の乗法性$\\chi_2(a_2(u^2 - \\delta)) = \\chi_2(a_2)\\chi_2(u^2 - \\delta)$を用いると、

   $$
   S_1(f) = \\chi_2(a_2) \\sum_{u \\in \\mathbb{F}_q} \\chi_2(u^2 - \\delta)
   $$

   となる。そこで指標和$T := \\sum_{u \\in \\mathbb{F}_q} \\chi_2(u^2 - \\delta) \\in \\mathbb{Z}$を求めるため、<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref--> (3)を適用する：

   $$
   \\begin{aligned}
   q + T
   &= \\sum_{u \\in \\mathbb{F}_q} \\bigl(1 + \\chi_2(u^2 - \\delta)\\bigr) \\\\
   &= \\sum_{u \\in \\mathbb{F}_q} \\#\\{v \\in \\mathbb{F}_q : v^2 = u^2 - \\delta\\} \\\\
   &= \\#\\bigl\\{(u, v) \\in \\mathbb{F}_q^2 : v^2 - u^2 = -\\delta\\bigr\\}.
   \\end{aligned}
   $$

   ここで$\\mathbb{F}_q^2$上の線形写像$(u, v) \\mapsto (s, t) := (v - u,\\ v + u)$を考える。$2 \\in \\mathbb{F}_q^\\times$ゆえ逆写像は$u = \\frac{t - s}{2},\\ v = \\frac{s + t}{2}$と一意に定まり、$\\mathbb{F}_q^2$上の全単射である。さらに$v^2 - u^2 = (v - u)(v + u) = st$であるから、

   $$
   q + T = \\#\\bigl\\{(s, t) \\in \\mathbb{F}_q^2 : st = -\\delta\\bigr\\}
   $$

   となる。$-\\delta \\ne 0_{\\mathbb{F}_q}$であるため$s = 0_{\\mathbb{F}_q}$では解が存在せず、任意の非零元$s \\in \\mathbb{F}_q^\\times$に対して$t = -\\delta s^{-1} \\in \\mathbb{F}_q^\\times$がただ一つ定まる。よって解の個数は$\\#\\mathbb{F}_q^\\times = q - 1$個であり、$q + T = q - 1$から$T = -1$が確定する。

   以上により$S_1(f) = -\\chi_2(a_2)$が証明された。<!--ref:quadratic-twists-auxiliary#thm-40-1|定理 {n}.1-->[定理 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref--> (1), (2)（次数$d = 2$は偶数）へ代入すると、$N_1^{\\mathrm{aff}} = q - \\chi_2(a_2)$かつ$N_1^\\infty = 1 + \\chi_2(a_2)$となるため、$\\chi_2(a_2) = +1$でも$-1$でも

   $$
   \\begin{aligned}
   N_1
   &= N_1^{\\mathrm{aff}} + N_1^\\infty \\\\
   &= \\bigl(q - \\chi_2(a_2)\\bigr) + \\bigl(1 + \\chi_2(a_2)\\bigr) \\\\
   &= q + 1
   \\end{aligned}
   $$

   となる（種数$g = \\lfloor(2 - 1)/2\\rfloor = 0$であり、<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref--> (4)の$g = 0$での式$N_1 = q + 1$と一致する）。$\\blacksquare$
:::

---

<a id="exr-40-2"></a>
### 問題 40.2（具体計算・検証｜★★☆）
素体$\\mathbb{F}_7$（$q = 7,\\ a = e = \\frac{7 - 1}{2} = 3$）上の多項式$f(X) = X$（$d = 1$）に対して、重複度$m = 2$および$b = 2$の場合の補助多項式を実際に構成しよう。

1. $\\mathbb{F}_7$の非零平方元集合$\\mathcal{X}_+ := \\{x \\in \\mathbb{F}_7 : \\chi_2(x) = +1\\}$と非平方元集合$\\mathcal{X}_- := \\{x \\in \\mathbb{F}_7 : \\chi_2(x) = -1\\}$を求めよ。さらに2変数多項式の部分族

   $$
   \\begin{aligned}
   A(X, Y) &= c_1 X + c_2 Y, \\\\
   B_0(X, Y) &= d_1 X + d_2 Y
   \\end{aligned}
   $$

   （$c_1, c_2, d_1, d_2 \\in \\mathbb{F}_7$）に対して、<!--ref:quadratic-twists-auxiliary#lem-40-2|第{n}章 補題 {n}.2-->[第40章 補題 40.2](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-2)<!--/ref-->の縮約多項式$R_{0,\\sigma}(X)$および$R_{1,\\sigma}(X)$（$\\sigma \\in \\{+1, -1\\}$）を具体的に書き下せ。
2. $\\sigma = +1$と$\\sigma = -1$のそれぞれについて、$(d_1, d_2) = (1, 0)$として$R_{0,\\sigma}(X) = R_{1,\\sigma}(X) = 0$を満たす係数$(c_1, c_2)$を求め、得られる$P_+(X),\\ P_-(X) \\in \\mathbb{F}_7[X]$をそれぞれ$\\mathbb{F}_7[X]$上で因数分解して、$\\mathcal{X}_+$または$\\mathcal{X}_-$のすべての元が確かに重複度$2$以上の根になっていることを確かめよ。

::: details ヒント
1. $\\mathbb{F}_7^\\times$の各元を2乗して$\\bmod\\, 7$で分類すれば$\\mathcal{X}_+, \\mathcal{X}_-$が決まる。$k = 0$と$k = 1$のそれぞれについて、<!--ref:quadratic-twists-auxiliary#lem-40-2|第{n}章 補題 {n}.2-->[第40章 補題 40.2](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-2)<!--/ref-->に沿って$X^7 \\mapsto X$と$X^3 \\mapsto \\sigma$の置き換えを行う。
2. まず$R_{1,\\sigma}(X) = 0$から$c_1$を求め、次に$R_{0,\\sigma}(X) = 0$から$c_2$を決める。得られた多項式$P_\\sigma(X)$から$X$（および最高次係数）を括り出し、残りの6次式を$X^3$の2次式と見て因数分解しよう。
:::

::: details 解答
1. $\\mathbb{F}_7^\\times$の元を平方すると$1^2 = 1,\\ 2^2 = 4,\\ 3^2 = 2,\\ 4^2 = 2,\\ 5^2 = 4,\\ 6^2 = 1$であるから、

   $$
   \\begin{aligned}
   \\mathcal{X}_+ &= \\{1, 2, 4\\}, \\\\
   \\mathcal{X}_- &= \\{3, 5, 6\\}
   \\end{aligned}
   $$

   を得る（$\\mathcal{X}_0 = \\{0\\}$）。次に$f(X) = X,\\ e = 3,\\ m = 2,\\ b = 2$ゆえ、$P(X) = (c_1 X + c_2 X^7) + X^3(d_1 X + d_2 X^7)$である。

   まず$k = 0$では$X^7 \\mapsto X,\\ X^3 \\mapsto \\sigma$（$\\sigma \\in \\{+1, -1\\}$）と置き換えて、

   $$
   \\begin{aligned}
   R_{0,\\sigma}(X)
   &= (c_1 X + c_2 X) + \\sigma(d_1 X + d_2 X) \\\\
   &= (c_1 + c_2 + \\sigma d_1 + \\sigma d_2)X
   \\end{aligned}
   $$

   を得る。次に$k = 1 < 7$では$D^{(1)}(X^7) = 0,\\ D^{(1)}(X) = 1,\\ D^{(1)}(X^3) = 3X^2,\\ D^{(1)}(X^4) = 4X^3$より、置換前の恒等式（<!--ref:quadratic-twists-auxiliary#lem-40-2|第{n}章 補題 {n}.2-->[第40章 補題 40.2](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-2)<!--/ref--> (1)）は

   $$
   \\begin{aligned}
   X D^{(1)}P(X)
   &= c_1 X + X(4d_1 X^3 + 3d_2 X^2 \\cdot X^7) \\\\
   &= c_1 X + X^3(4d_1 X + 3d_2 X^7)
   \\end{aligned}
   $$

   となる（実際$X D^{(1)}(X^3) = 3X^3$より$U_1 = 3,\\ U_0 = 1$である）。ここに$X^7 \\mapsto X,\\ X^3 \\mapsto \\sigma$を施す（同補題 (2)）と、

   $$
   R_{1,\\sigma}(X) = (c_1 + 4\\sigma d_1 + 3\\sigma d_2)X
   $$

   が得られる。なお$\\mathcal{X}_\\sigma$の元$x$はいずれも$x \\ne 0$であるため、$x (D^{(1)}P)(x) = R_{1,\\sigma}(x) = 0$から$x$で割って$(D^{(1)}P)(x) = 0$が従う。

2. $d_1 = 1,\\ d_2 = 0$を代入する。

   - **$\\sigma = +1$の場合**
     $R_{1,+}(X) = (c_1 + 4)X = 0$より$c_1 \\equiv -4 \\equiv 3 \\pmod 7$。これを$R_{0,+}(X) = (c_1 + c_2 + 1)X = 0$へ代入すると$3 + c_2 + 1 \\equiv 0 \\pmod 7$、よって$c_2 \\equiv 3 \\pmod 7$。したがって

     $$
     \\begin{aligned}
     P_+(X)
     &= 3X^7 + X^4 + 3X \\\\
     &= 3X(X^6 + 5X^3 + 1) \\\\
     &= 3X(X^6 - 2X^3 + 1) \\\\
     &= 3X(X^3 - 1)^2
     \\end{aligned}
     $$

     となる。$\\mathbb{F}_7$において$1^3 = 1,\\ 2^3 = 8 \\equiv 1,\\ 4^3 = 64 \\equiv 1$ゆえ$X^3 - 1 = (X - 1)(X - 2)(X - 4)$と分解し、

     $$
     P_+(X) = 3X(X - 1)^2(X - 2)^2(X - 4)^2
     $$

     を得る。$\\mathcal{X}_+ = \\{1, 2, 4\\}$のすべての元が確かに重複度$2$の根になっている。

   - **$\\sigma = -1$の場合**
     $R_{1,-}(X) = (c_1 - 4)X = 0$より$c_1 \\equiv 4 \\pmod 7$。これを$R_{0,-}(X) = (c_1 + c_2 - 1)X = 0$へ代入すると$4 + c_2 - 1 \\equiv 0 \\pmod 7$、よって$c_2 \\equiv 4 \\pmod 7$。したがって

     $$
     \\begin{aligned}
     P_-(X)
     &= 4X^7 + X^4 + 4X \\\\
     &= 4X(X^6 + 2X^3 + 1) \\\\
     &= 4X(X^3 + 1)^2
     \\end{aligned}
     $$

     となる。$\\mathbb{F}_7$において$3^3 = 27 \\equiv -1,\\ 5^3 = 125 \\equiv -1,\\ 6^3 \\equiv (-1)^3 = -1$ゆえ$X^3 + 1 = (X - 3)(X - 5)(X - 6)$と分解し、

     $$
     P_-(X) = 4X(X - 3)^2(X - 5)^2(X - 6)^2
     $$

     を得る。$\\mathcal{X}_- = \\{3, 5, 6\\}$のすべての元が重複度$2$の根になっている。$\\blacksquare$
:::

---

<a id="exr-40-3"></a>
### 問題 40.3（証明・具体確認｜★★☆）
奇素数冪$q$、次数$d \\ge 1$の無平方多項式$f \\in \\mathbb{F}_q[X]$、および非平方元$c \\in \\mathbb{F}_q^\\times \\setminus (\\mathbb{F}_q^\\times)^2$（すなわち$\\chi_2(c) = -1$）をとる。曲線$C\\colon y^2 = f(x)$とその二次ひねり$C^{(c)}\\colon y_1^2 = c f(x_1)$の滑らかな射影モデル（<!--ref:curve-models-zeta#def-36-1|第{n}章 §{n}.2 定義 {n}.1-->[第36章 §36.2 定義 36.1](../chapters/ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->、無限遠チャートの重み$m_0 := \\lceil d/2\\rceil$）について次を確かめよ。

1. 拡大次数$n \\in \\mathbb{N}$が**偶数**のとき、$c = \\gamma^2$を満たす$\\gamma \\in \\mathbb{F}_{q^n}^\\times$が存在することを示せ。さらにアフィンチャート上の写像$\\Phi_0\\colon (x, y) \\mapsto (x, \\gamma y)$と無限遠チャート上の写像$\\Phi_\\infty\\colon (w, z) \\mapsto (w, \\gamma z)$がそれぞれ$U_0(\\mathbb{F}_{q^n}) \\to U_0^{(c)}(\\mathbb{F}_{q^n})$および$U_\\infty(\\mathbb{F}_{q^n}) \\to U_\\infty^{(c)}(\\mathbb{F}_{q^n})$の全単射を与え、重なり領域$x \\ne 0$（$w = x^{-1} \\ne 0$）の貼り合わせ変換と整合して$C(\\mathbb{F}_{q^n})$から$C^{(c)}(\\mathbb{F}_{q^n})$への同型全単射を定めることを確認せよ。
2. 拡大次数$n \\in \\mathbb{N}$が**奇数**のときは$c$が$\\mathbb{F}_{q^n}$内で平方元にならないことを示し、<!--ref:quadratic-twists-auxiliary#thm-40-1|定理 {n}.1-->[定理 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref--> (3)における$C$と$C^{(c)}$の有理点個数の関係を偶数次拡大と比較せよ。とくに<!--ref:quadratic-twists-auxiliary#sec-40-1|§{n}.1-->[§40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#sec-40-1)<!--/ref-->の例$q = 5,\\ f(x) = x^3 - x,\\ c = 2$について、$n = 1$（$\\mathbb{F}_5$）では同型になり得ないことを点個数から確かめ、$n = 2$（$\\mathbb{F}_{25} = \\mathbb{F}_5(\\theta),\\ \\theta^2 = 2$）での両チャート上の同型写像を具体的に書き下せ。

::: details ヒント
1. <!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref--> (4)から偶数$n$で$\\chi_{2,n}(c) = 1$を導いて$\\gamma$をとり、$C^{(c)}$の反転多項式が$c\\widetilde{f}(W)$になることと、$x \\ne 0$での変換$(x, y) \\mapsto (x^{-1}, y x^{-m_0})$と$\\Phi_0, \\Phi_\\infty$の合成順序が一致することを確かめよ。
2. 奇数$n$では$\\chi_{2,n}(c) = (-1)^n = -1$となり、点個数の誤差$N_n - (q^n + 1)$の符号が$C$と$C^{(c)}$で反転する。$q = 5,\\ n = 2$では$\\gamma = \\theta$と選べばよい。
:::

::: details 解答
1. $c \\in \\mathbb{F}_q^\\times \\setminus (\\mathbb{F}_q^\\times)^2$より$\\chi_2(c) = -1$である。$n$が偶数のとき、<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref--> (4)より

   $$
   \\chi_{2,n}(c) = \\bigl(\\chi_2(c)\\bigr)^n = (-1)^n = 1
   $$

   となるため、<!--ref:quadratic-twists-auxiliary#def-40-1|定義 {n}.1-->[定義 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#def-40-1)<!--/ref-->により$c \\in (\\mathbb{F}_{q^n}^\\times)^2$、すなわち$c = \\gamma^2$を満たす$\\gamma \\in \\mathbb{F}_{q^n}^\\times$が存在する。このような$\\gamma$を$1$つ固定する。

   - **アフィンチャート$U_0$での確認**
     任意の$(x, y) \\in U_0(\\mathbb{F}_{q^n})$（すなわち$y^2 = f(x)$）に対して$(x_1, y_1) := \\Phi_0(x, y) = (x, \\gamma y)$とおくと、

     $$
     y_1^2 = (\\gamma y)^2 = \\gamma^2 y^2 = c f(x) = c f(x_1)
     $$

     より$(x_1, y_1) \\in U_0^{(c)}(\\mathbb{F}_{q^n})$となる。また$\\gamma \\in \\mathbb{F}_{q^n}^\\times$は逆元$\\gamma^{-1}$を持ち、逆向きの写像$\\Psi_0(x_1, y_1) := (x_1, \\gamma^{-1}y_1)$についても$(\\gamma^{-1}y_1)^2 = c^{-1}(c f(x_1)) = f(x_1)$かつ$\\Psi_0 \\circ \\Phi_0 = \\mathrm{id},\\ \\Phi_0 \\circ \\Psi_0 = \\mathrm{id}$が成り立つため、$\\Phi_0$は全単射である。

   - **無限遠チャート$U_\\infty$での確認**
     $\\deg(cf) = \\deg f = d$ゆえ重み$m_0 = \\lceil d/2\\rceil$は両曲線で共通であり、$C^{(c)}$の反転多項式は

     $$
     \\widetilde{cf}(W) := W^{2m_0}\\bigl(c f(W^{-1})\\bigr) = c\\widetilde{f}(W)
     $$

     となる。任意の$(w, z) \\in U_\\infty(\\mathbb{F}_{q^n})$（すなわち$z^2 = \\widetilde{f}(w)$）に対して$(w_1, z_1) := \\Phi_\\infty(w, z) = (w, \\gamma z)$とおくと、

     $$
     z_1^2 = (\\gamma z)^2 = \\gamma^2 z^2 = c\\widetilde{f}(w) = c\\widetilde{f}(w_1)
     $$

     より$(w_1, z_1) \\in U_\\infty^{(c)}(\\mathbb{F}_{q^n})$となり、逆写像$\\Psi_\\infty(w_1, z_1) := (w_1, \\gamma^{-1}z_1)$によって$\\Phi_\\infty$も全単射となる（とくに$w = 0$へ制限すれば無限遠点集合の間の全単射$C^\\infty(\\mathbb{F}_{q^n}) \\xrightarrow{\\sim} (C^{(c)})^\\infty(\\mathbb{F}_{q^n})$を与える）。

   - **貼り合わせ変換との整合性**
     重なり領域$x \\ne 0$上の点$(x, y) \\in U_0(\\mathbb{F}_{q^n})$を貼り合わせ変換$\\tau(x, y) := (x^{-1}, y x^{-m_0})$で$U_\\infty$へ移してから$\\Phi_\\infty$を施すと、

     $$
     \\Phi_\\infty\\bigl(\\tau(x, y)\\bigr) = \\Phi_\\infty\\bigl(x^{-1},\\, y x^{-m_0}\\bigr) = \\bigl(x^{-1},\\, \\gamma y x^{-m_0}\\bigr)
     $$

     となる。一方、先に$\\Phi_0$を施して$(x_1, y_1) = (x, \\gamma y)$へ移してから$C^{(c)}$側の貼り合わせ変換$\\tau^{(c)}(x_1, y_1) := (x_1^{-1}, y_1 x_1^{-m_0})$（$x_1 = x \\ne 0$）を施しても、

     $$
     \\tau^{(c)}\\bigl(\\Phi_0(x, y)\\bigr) = \\tau^{(c)}(x,\\, \\gamma y) = \\bigl(x^{-1},\\, \\gamma y x^{-m_0}\\bigr)
     $$

     となって完全に一致する。さらに両チャート上の順逆の変換式はいずれも$\\mathbb{F}_{q^n}$係数の多項式写像で与えられているため、貼り合わせた滑らかな射影モデル$C$と$C^{(c)}$は$\\mathbb{F}_{q^n}$上で同型であり、全単射$C(\\mathbb{F}_{q^n}) \\xrightarrow{\\sim} C^{(c)}(\\mathbb{F}_{q^n})$を誘導する。

2. $n$が奇数のときは、<!--ref:quadratic-twists-auxiliary#lem-40-1|補題 {n}.1-->[補題 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref--> (4)より$\\chi_{2,n}(c) = (\\chi_2(c))^n = (-1)^n = -1$となるため、$c \\notin (\\mathbb{F}_{q^n}^\\times)^2$であり、$\\mathbb{F}_{q^n}$内に$c = \\gamma^2$を満たす元$\\gamma$は存在しない。

   有理点個数を比較すると、<!--ref:quadratic-twists-auxiliary#thm-40-1|定理 {n}.1-->[定理 40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-1)<!--/ref--> (3)により、偶数$n$では(1)の同型を反映して$S_n(cf) = S_n(f)$および$N_n(C^{(c)}) = N_n(C)$と点個数が一致するのに対し、奇数$n$では$S_n(cf) = -S_n(f)$および$N_n(C) + N_n(C^{(c)}) = 2(q^n + 1)$、すなわち

   $$
   N_n(C^{(c)}) - (q^n + 1) = -\\bigl(N_n(C) - (q^n + 1)\\bigr)
   $$

   が成り立ち、主項$q^n + 1$に対する誤差の符号が反転する。

   とくに$q = 5,\\ f(x) = x^3 - x,\\ c = 2$（$d = 3,\\ m_0 = \\lceil 3/2\\rceil = 2$、反転多項式$\\widetilde{f}(w) = w^4(w^{-3} - w^{-1}) = w - w^3$）の例では次のようになる：
   - **$n = 1$（$\\mathbb{F}_5$上）**
     <!--ref:quadratic-twists-auxiliary#sec-40-1|§{n}.1-->[§40.1](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#sec-40-1)<!--/ref-->で求めた通り$N_1(C_0) = 8$、$N_1(C_0^{(2)}) = 4$（和は$12 = 2(5 + 1)$）であり、$\\mathbb{F}_5$-有理点の個数自体が$8 \\ne 4$と異なるため、$C_0$と$C_0^{(2)}$は$\\mathbb{F}_5$上で同型になり得ない。
   - **$n = 2$（$\\mathbb{F}_{25} = \\mathbb{F}_5(\\theta),\\ \\theta^2 = 2$上）**
     $\\gamma = \\theta \\in \\mathbb{F}_{25}^\\times$をとれば$\\gamma^2 = 2 = c$を満たすため、アフィンチャート$y^2 = x^3 - x \\to y_1^2 = 2(x_1^3 - x_1)$上の$\\Phi_0(x, y) = (x, \\theta y)$と、無限遠チャート$z^2 = w - w^3 \\to z_1^2 = 2(w_1 - w_1^3)$上の$\\Phi_\\infty(w, z) = (w, \\theta z)$（重なり$x \\ne 0$で$(x^{-1}, \\theta y x^{-2})$として一致し、無限遠点$(0, 0)$を$(0, 0)$へ写す）が$\\mathbb{F}_{25}$上の同型を与える。$\\blacksquare$
:::

---

<a id="exr-40-4"></a>
### 問題 40.4（計算・構造確認｜★★☆）
素体$\\mathbb{F}_{11}$（$q = 11$）上の次数$d = 2$の無平方多項式$f(X) = X^2 + 1 \\in \\mathbb{F}_{11}[X]$と符号$\\sigma \\in \\{+1, -1\\}$に対して、<!--ref:quadratic-twists-auxiliary#thm-40-2|定理 {n}.2-->[定理 40.2](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->における未知数の個数$U$と方程式数の上限$E$を調べよう。

1. <!--ref:quadratic-twists-auxiliary#thm-40-2|定理 {n}.2-->[定理 40.2](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->の指定パラメータ$a = e = \\frac{q - 1}{2}$、$m = \\lfloor\\sqrt{q}\\rfloor$、$b = \\lceil m/2\\rceil + 2d + 2$が$a = 5,\\ m = 3,\\ b = 8$となることを確かめ、このとき$U = 80$、$E = 39$、および$U - E = 41$となることを計算せよ。さらに同じ$q = 11,\\ d = 2,\\ a = 5,\\ m = 3$のまま整数$b \\ge 1$のみを動かしたとき、条件$U > E$を満たす最小の$b$を求め、$b = 2$の場合と比較せよ。
2. $a = 5,\\ m = 3,\\ b = 8$のとき、縮約条件$R_{k,\\sigma}(X) = 0$（$k = 0, 1, 2$）を満たす組$(A, B_0)$全体のなす$\\mathbb{F}_{11}$-ベクトル空間を$V_\\sigma$とおく。数値$U - E = 41$が表すのは$\\dim_{\\mathbb{F}_{11}} V_\\sigma$の正確な値か下限かを、係数行列の階数と$E$の関係から説明せよ。また、この次元不等式から$(A, B_0)$について本章の段階で保証されることと、$1$変数多項式$P(X) = A(X, X^{11}) + f(X)^5 B_0(X, X^{11})$の非零性についてこの次元比較だけではまだ保証されないことを区別して述べよ。

::: details ヒント
1. 各$k = 0, 1, 2$に対する$R_{k,\\sigma}(X)$の次数上界$a + b - 2 + k(d - 1)$に$1$を足して足し合わせれば$E$が求まり、一般の$b$では$U = 10b,\\ E = 3b + 15$となる。
2. $E$本の同次1次方程式が定める$E \\times U$行列$M$の階数$\\operatorname{rank}(M)$は$E$以下であり、方程式間に線形従属があれば$E$より真に小さくなる点、および$(A, B_0) \\ne (0, 0)$と$P(X) \\ne 0$の違いに着目せよ。
:::

::: details 解答
1. $q = 11,\\ d = 2$を代入すると、$3^2 = 9 \\le 11 < 16 = 4^2$より$m = \\lfloor\\sqrt{11}\\rfloor = 3$、$a = e = \\frac{11 - 1}{2} = 5$、および

   $$
   b = \\left\\lceil\\frac{3}{2}\\right\\rceil + 2\\cdot 2 + 2 = 2 + 4 + 2 = 8
   $$

   となる。このとき未知数の個数は

   $$
   U = 2ab = 2 \\cdot 5 \\cdot 8 = 80
   $$

   である。一方、<!--ref:quadratic-twists-auxiliary#lem-40-2|補題 {n}.2-->[補題 40.2](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-2)<!--/ref--> (2)により$R_{k,\\sigma}(X)$（$k = 0, 1, 2$）の次数上界は$a + b - 2 + k(d - 1) = 11 + k$であるから、各$R_{k,\\sigma}(X) = 0$が課す同次1次方程式の本数は$k = 0$で$12$本、$k = 1$で$13$本、$k = 2$で$14$本となり、合計は

   $$
   \\begin{aligned}
   E &= 12 + 13 + 14 = 39 \\\\
   &= 3(5 + 8 - 1) + (2 - 1)\\frac{3 \\cdot 2}{2}
   \\end{aligned}
   $$

   となって定理の公式と一致する。よって差は$U - E = 80 - 39 = 41$である。

   次に$q = 11,\\ d = 2,\\ a = 5,\\ m = 3$を固定して整数$b \\ge 1$のみを動かすと、

   $$
   \\begin{aligned}
   U(b) &= 2 \\cdot 5 \\cdot b = 10b, \\\\
   E(b) &= 3(5 + b - 1) + (2 - 1)\\frac{3 \\cdot 2}{2} = 3b + 15, \\\\
   U(b) - E(b) &= 7b - 15
   \\end{aligned}
   $$

   となる。$7b - 15 > 0 \\iff b \\ge 3$であるから、条件$U > E$を満たす最小の整数は$b = 3$（このとき$U = 30,\\ E = 24,\\ U - E = 6 > 0$；定理 40.2 の$b = 8$はすべての$q \\ge 9,\\ d \\ge 1$で一様に$U > E$を保証するために余裕を持たせた値である）と分かる。これに対し$b = 2$まで下げると$U = 20 < E = 21$（$U - E = -1 \\le 0$）となり、未知数と方程式の本数の比較だけからは非自明解の存在を保証できなくなる。

2. $U = 80$個の未知係数ベクトル$\\mathbf{v} \\in \\mathbb{F}_{11}^{80}$に対し、条件$R_{0,\\sigma}(X) = R_{1,\\sigma}(X) = R_{2,\\sigma}(X) = 0$を表す$E = 39$本の同次1次方程式を$M\\mathbf{v} = \\mathbf{0}$（$M$は$\\mathbb{F}_{11}$成分の$39 \\times 80$行列）と書くと、線形代数の次元関係より解空間$V_\\sigma \\cong \\ker M$の次元は

   $$
   \\dim_{\\mathbb{F}_{11}} V_\\sigma = U - \\operatorname{rank}(M)
   $$

   で与えられる。ここで$E = 39$は行列$M$の行数、すなわち**階数の上限**$\\operatorname{rank}(M) \\le 39$を与える量であり、$39$本の方程式の間に線形従属関係があれば$\\operatorname{rank}(M) < 39$となって次元は$41$より真に大きくなる。したがって$U - E = 41$が意味するのは正確な次元ではなく、**解空間の次元下限**

   $$
   \\dim_{\\mathbb{F}_{11}} V_\\sigma \\ge 41
   $$

   である。

   この次元下限$\\dim_{\\mathbb{F}_{11}} V_\\sigma \\ge 41 \\ge 1$から本章の段階で直ちに保証されるのは、**2変数多項式の組として非零の解$(A, B_0) \\ne (0, 0)$が存在し**（少なくとも$11^{41} - 1$通りあり）、対応する$P(X) = A(X, X^{11}) + f(X)^5 B_0(X, X^{11})$がすべての$x \\in \\mathcal{X}_\\sigma$で$(X - x)^3 \\mid P(X)$を満たすことである。他方、$Y = X^{11}$を代入して得られる**$1$変数多項式$P(X)$自体が恒等零$P(X) = 0$にならないこと（$P(X) \\ne 0$）**は次元比較$U > E$だけではまだ保証されない（無平方性を外した多項式では実際に$(A, B_0) \\ne (0, 0)$でも$P(X) = 0$となる解が生じ得る）。

   **発展（この例で実際に方程式間に従属関係があることの手計算確認）**
   全行列を計算しなくても、$41$が正確な次元になり得ないことを多項式の剰余で直接確かめられる。<!--ref:quadratic-twists-auxiliary#lem-40-2|補題 {n}.2-->[補題 40.2](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-2)<!--/ref--> (2)の定義式を$\\mathbb{F}_{11}[X]$内で$f(X)$を法として見ると、$k \\ge 1$では$f(X)^k$や$S_{k,j}(X)$内の$f(X)^{k - r}$（$0 \\le r < k$）を含む項がすべて$f(X)$で割り切れて消え、$r = k$の項のみが残るため

   $$
   R_{k,\\sigma}(X) \\equiv \\sigma\\,U_k(X)\\sum_{j=0}^{b - 1} B_{0,j}(X)X^j = \\sigma\\,U_k(X)\\,B_0(X, X) \\pmod{f(X)}
   $$

   が成り立つ。一方、<!--ref:hasse-derivatives#lem-39-2|第{n}章 §{n}.4 補題 {n}.2-->[第39章 §39.4 補題 39.2](../chapters/ch39-character-sums-and-hasse-derivatives.md#lem-39-2)<!--/ref--> (1)の明示式から$U_1(X) = e f'(X)$および$U_2(X) = e f(X)D^{(2)}f(X) + \\binom{e}{2}(f'(X))^2 \\equiv \\binom{e}{2}(f'(X))^2 \\pmod{f(X)}$であるから、

   $$
   \\begin{aligned}
   R_{1,\\sigma}(X) &\\equiv \\sigma\\,e\\,f'(X)\\,B_0(X, X) \\pmod{f(X)}, \\\\
   R_{2,\\sigma}(X) &\\equiv \\sigma\\binom{e}{2}\\bigl(f'(X)\\bigr)^2 B_0(X, X) \\pmod{f(X)}
   \\end{aligned}
   $$

   を得る。いま$e = 5$、標数$11$では$\\binom{5}{2} = 10 = 2 \\cdot 5$ゆえ、$\\mathbb{F}_{11}[X]$内で恒等的に

   $$
   R_{2,\\sigma}(X) \\equiv 2 f'(X)\\,R_{1,\\sigma}(X) \\pmod{f(X)}
   $$

   が成り立つ。$R_{2,\\sigma}(X)$（次数高々$13$）をモニック$2$次式$f(X) = X^2 + 1$で割って$R_{2,\\sigma}(X) = Q_2(X)f(X) + r_2(X)$（商$\\deg Q_2 \\le 11$の$12$係数、剰余$\\deg r_2 \\le 1$の$2$係数）と表せば、$R_{1,\\sigma}(X) = 0$を課した時点で剰余$r_2(X)$の$2$個の係数は自動的に$0$になる。したがって$R_{0,\\sigma} = R_{1,\\sigma} = R_{2,\\sigma} = 0$は、$R_{0,\\sigma}$の$12$係数、$R_{1,\\sigma}$の$13$係数、および商$Q_2$の$12$係数を$0$にする合計$37$本の同次1次方程式と同値になり、$\\operatorname{rank}(M) \\le 37$、よって解空間の次元は少なくとも$80 - 37 = 43$以上であることが分かる（さらなる従属関係もあり得るため正確な階数は断定しない）。個々の従属関係を追わずに一様な不等式$U > E$だけで正の次元下限$U - E > 0$を保証できる点に<!--ref:quadratic-twists-auxiliary#thm-40-2|定理 {n}.2-->[定理 40.2](../chapters/ch40-quadratic-twists-and-auxiliary-polynomials.md#thm-40-2)<!--/ref-->の威力がある。$\\blacksquare$

   **展望**　ここまでは$f(X) = X^2 + 1$の無平方性をまだ使っていないが、続く<!--ref:stepanov#sec-41-1|第{n}章 §{n}.1-->[第41章 §41.1](../chapters/ch41-stepanov-method-proof.md#sec-41-1)<!--/ref-->の単根展開（<!--ref:stepanov#lem-41-1|補題 {n}.1-->[補題 41.1](../chapters/ch41-stepanov-method-proof.md#lem-41-1)<!--/ref-->）によって無平方性を投入すれば、ここで得た任意の非零解$(A, B_0) \\ne (0, 0)$から実際に$P(X) \\ne 0$が従う。
:::
`,a={};export{a as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
