const $=`# 第<!--chnum:cm-fields-inert-primes-->55<!--/chnum-->章 CM体と円分体の素数分解——内在的複素共役と「相対不活性素数」

<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->では、虚$2$次体$\\mathbb{Q}(\\sqrt{-d})$で素数$p$が分解・不活性・分岐に分かれる法則を定め、同章の設定のもとで残差$R_{q_0}(x)$に$\\lambda(p^k) = 2\\log p$として生き残るのが、合同条件$p^k \\equiv 1 \\pmod{q_0}$も満たす不活性素数$p$の奇数冪に限られることを確かめた。しかし虚$2$次体の$\\mathbb{C}$への埋め込みは$\\sqrt{-d} \\mapsto \\pm i\\sqrt{d}$と複素共役の$1$組しか選べない。

まず$\\mathbb{Q}$に$1$の冪根$e(1/m) = e^{2\\pi i/m}$だけを付け加えた例を見よう。$m$乗して初めて$1$になるどの原始$m$乗根へ移すかによって何通りも座標を区別でき、たとえば後で扱う$K_5 = \\mathbb{Q}(e(1/5))$では、$e(1/5)$の行き先$e(1/5), e(2/5), e(3/5), e(4/5)$に応じて$4$通りの埋め込みが共役$2$組に分かれる（ただし$K_5$自身の$2$次部分体は実$2$次体である）。後の<!--ch:inert-prime-divisibility..behrend-iwasawa-tower-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)〜[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->では虚$2$次体$\\mathbb{Q}(\\sqrt{-d})$に$1$の冪根を添えた拡大体へ乗り換え、複数の座標を選んで不活性素数からの割り切れ方を集めるときに、選んだ場所の「相手」がまた選んだ場所に入って可除性の見積りで損をする重なりを抑える。

高次の代数体$E$（$[E : \\mathbb{Q}] = n$）へ移ると、$2$次体にはなかった$2$つの問いが現れる。$1$つ目は、$n$通りある複素埋め込み$\\iota\\colon E \\hookrightarrow \\mathbb{C}$のどれで見ても、外側の複素共役が$E$内部の**ただ$1$つの自己同型$\\tau_E$**と一致するのはどのような体かである。一般の総虚体では複素共役が像$\\iota(E)$を保たず$E$の自己同型すら誘導しないことがあり、誘導しても埋め込み$\\iota$ごとに自己同型が変わり得る。埋め込みによらず同じ$\\tau_E$を与え、固定体である総実な基礎体$F$（$[E : F] = 2$）を一意に決める体が**CM体**である。

$2$つ目は、基礎体が$\\mathbb{Q}$から総実体$F$へ変わり、素数の分解が$\\mathbb{Z} \\subseteq \\mathcal{O}_F \\subset \\mathcal{O}_E$の$2$段階になるとき、不活性素数と剰余体上の共役がどう変わるかである。$p\\mathcal{O}_E$の上に複数の素イデアルが載る意味で$E/\\mathbb{Q}$では分解している素数$p$でも、$E/F$の段では$F$の各素イデアル$\\mathfrak{p}$が素イデアルのまま残る（**相対不活性**になる）ことがあり、基礎剰余体$\\mathcal{O}_F/\\mathfrak{p} \\cong \\mathbb{F}_q$が素体$\\mathbb{F}_p$より大きければ、剰余体上に誘導される$\\tau_E$の作用は何乗写像になるかを確かめる必要がある。

本章では**CM体**と**円分体**$K_m = \\mathbb{Q}(e(1/m))$においてこの$2$つの問いに答える。<!--ref:cm-fields-inert-primes#sec-55-1|§{n}.1-->[§55.1](#sec-55-1)<!--/ref-->でCM体・内在的複素共役$\\tau_E$・最大総実部分体の一意性を証明し、<!--ref:cm-fields-inert-primes#sec-55-2|§{n}.2-->[§55.2](#sec-55-2)<!--/ref-->で円分体$K_m$のCM構造と素数$p$の分解法則を導いたうえで、<!--ref:cm-fields-inert-primes#sec-55-3|§{n}.3-->[§55.3](#sec-55-3)<!--/ref-->で相対不活性素イデアル上の複素共役が一般に$p$乗とは限らず$q = \\mathrm{N}\\mathfrak{p}$乗フロベニウスに一致することを標数$2$も含めて証明する。

---

<a id="sec-55-1"></a>
## §55.1 CM体と内在的複素共役

::: prereq
### 素因数分解の一意性とオイラーの公式 | <!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->・<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
整数の素因数分解の一意性と指数関数$e^{2\\pi i x}$の性質。

### 代数学の基本定理と形式微分による単純根判定 | <!--ref:argument-products#thm-10-2|第{n}章 §{n}.3 定理 {n}.2-->[第10章 §10.3 定理 10.2](./ch10-argument-principle-and-rouche.md#thm-10-2)<!--/ref-->・<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref-->
ルーシェの定理による$\\mathbb{C}[T]$の非定数多項式の根の存在（代数学の基本定理）、および$\\gcd(g, g') = 1$による単純根判定。

### 準同型定理と低次既約判定 | <!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->
環準同型定理、ベズーの等式、および体上の$2$次・$3$次多項式の既約判定。

### 代数体・整数環と2次体の分類 | <!--ref:number-fields#def-52-1|第{n}章 定義 {n}.1-->[第52章 定義 52.1](./ch52-number-fields-and-inert-primes.md#def-52-1)<!--/ref-->・<!--ref:number-fields#thm-52-1|定理 {n}.1-->[定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->
代数体の定義・最小多項式と、実$2$次体・虚$2$次体の区別。
:::

### 複素埋め込み・総実体・総虚体・CM体

$2$次体$\\mathbb{Q}(\\sqrt{D})$にもすでに$\\sqrt{D} \\mapsto \\pm\\sqrt{D}$という$2$個の複素埋め込みがあり、実$2$次体（$D > 0$）ではともに$\\mathbb{R}$に入り、虚$2$次体（$D < 0$）では互いに複素共役で結ばれた$2$個の虚埋め込みになる。高次の代数体では埋め込みの組合せがより豊かになるため、まず代数体の拡大$E/F$における複素埋め込みの延長を確かめよう。

代数体$F, E$（$\\mathbb{Q} \\subseteq F \\subseteq E$）と$F$の複素埋め込み（単射環準同型）$\\iota_0\\colon F \\hookrightarrow \\mathbb{C}$をとる。$E$は$F$上の有限次元ベクトル空間ゆえ、$F$-基底の元を前の体に含まれないものだけ順に$1$つずつ付け加えることで、単拡大の鎖$F = K_0 \\subset K_1 \\subset \\cdots \\subset K_s = E$（$K_j = K_{j-1}(\\alpha_j)$；$E = F$なら$s = 0$）で結べる。各段で代入写像$\\operatorname{ev}_{\\alpha_j}\\colon K_{j-1}[T] \\to K_j$の像$K_{j-1}[\\alpha_j]$は$\\mathbb{Q}$上有限次元の整域ゆえ体となり$K_j$に一致し、準同型定理（<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)）から多項式環の商による表示

$$
K_{j-1}[T]/\\bigl(g_j(T)\\bigr) \\xrightarrow{\\sim} K_j
$$

を得る（$g_j \\in K_{j-1}[T]$はモニック既約で$\\deg g_j = [K_j : K_{j-1}]$）。標数$0$より$\\deg g_j' = \\deg g_j - 1 \\ge 0$かつ$g_j$の既約性から$\\gcd(g_j, g_j') = 1$となり、ベズーの等式（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (3)）は埋め込み$\\iota_{j-1}$で送った$\\iota_{j-1}(g_j)(T) \\in \\mathbb{C}[T]$でも保たれる。代数学の基本定理（<!--ref:argument-products#sec-10-3|第{n}章 §{n}.3-->[第10章 §10.3](./ch10-argument-principle-and-rouche.md#sec-10-3)<!--/ref-->；別証は<!--ex:cauchy-integral#exr-7-3|第{n}章 問題 {n}.3-->[第7章 問題 7.3](../exercises/ex07.md#exr-7-3)<!--/ex--> (1)）と形式微分判定（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (2)）により$\\iota_{j-1}(g_j)$は$\\mathbb{C}$内に相異なる$\\deg g_j$個の単純根を持ち、上の多項式環の商による表示を通して$\\alpha_j$を各根へ送ることで$\\iota_{j-1}$はちょうど$[K_j : K_{j-1}]$通りに延長される。帰納的に$\\iota_0$は$E$のちょうど$[E : F]$個の複素埋め込み$\\iota\\colon E \\hookrightarrow \\mathbb{C}$へ延長される（$F = \\mathbb{Q}$ととれば代数体$E$の複素埋め込みは$[E : \\mathbb{Q}]$個ある）。

<a id="def-55-1"></a>
> **定義 55.1（複素埋め込み・総実体・総虚体・CM体）**
> 代数体$E$とその複素埋め込み$\\iota\\colon E \\hookrightarrow \\mathbb{C}$を考える。
>
> 1. **実埋め込みと虚埋め込み**：$\\iota(E) \\subseteq \\mathbb{R}$（全$x \\in E$で$\\overline{\\iota(x)} = \\iota(x)$）のとき**実埋め込み**（real embedding）、そうでないとき**虚埋め込み**（complex embedding）という。
> 2. **総実体と総虚体**：すべての複素埋め込みが実埋め込みである代数体を**総実体**（totally real number field）、実埋め込みを持たない代数体を**総虚体**（totally imaginary number field）という。
> 3. **CM体（虚数乗法体）**：総実体$F$上の$2$次拡大体$E$（$[E : F] = 2$）であって、$E$自身が総虚体であるとき、$E$（または$E/F$）を**CM体**（CM field、**虚数乗法体**）という。

たとえば$\\mathbb{Q}$や実$2$次体$\\mathbb{Q}(\\sqrt{D})$（$D > 1$）は総実体、虚$2$次体$\\mathbb{Q}(\\sqrt{D})$（$D < 0$）は$\\mathbb{Q}$上のCM体である。$\\mathbb{Q}(\\sqrt[3]{2})$は$1$個の実埋め込みと$2$個の虚埋め込みを持つためどちらでもない。

では、総虚体であれば常にCM体になるのか。CM体の本質は、どの複素埋め込み$\\iota$で見ても複素共役が同じ体自己同型$\\tau_E$（上半平面の変数$\\tau$と区別して$\\tau_E$と書く）として働く点にある。

<a id="prop-55-1"></a>
> **命題 55.1（CM体の内在的複素共役 $\\tau_E$ と最大総実部分体の一意性）**
>
> 1. **CM拡大が導く内在的複素共役**
>    $E/F$をCM体（$F$は総実体、$E$は総虚体、$[E : F] = 2$）とする。このときある$\\beta \\in E \\setminus F$が存在して$E = F(\\beta)$かつ$\\delta := \\beta^2 \\in F^\\times$は$F$のすべての実埋め込み$\\iota_0\\colon F \\hookrightarrow \\mathbb{R}$に対して$\\iota_0(\\delta) < 0$（総負）を満たす。$F$-自己同型$\\tau_E\\colon E \\to E$を$\\tau_E(x + y\\beta) := x - y\\beta$（$x, y \\in F$）で定めると、$\\tau_E^2 = \\operatorname{id}_E$、固定体$\\operatorname{Fix}_E(\\tau_E) = F$、$\\tau_E(\\mathcal{O}_E) = \\mathcal{O}_E$、$\\mathcal{O}_F = \\mathcal{O}_E \\cap F$であり、**$E$のすべての複素埋め込み$\\iota\\colon E \\hookrightarrow \\mathbb{C}$に対して**
>
>    $$
>    \\iota\\bigl(\\tau_E(z)\\bigr) = \\overline{\\iota(z)} \\qquad (\\forall z \\in E)
>    $$
>
>    が成り立つ（$\\tau_E$を**内在的複素共役** intrinsic complex conjugation という）。
> 2. **特徴づけと最大総実部分体 $E^+$ の一意性**
>    逆に、代数体$E$上に$\\tau_E \\in \\operatorname{Aut}(E) \\setminus \\{\\operatorname{id}_E\\}$が存在し、$E$のすべての複素埋め込み$\\iota\\colon E \\hookrightarrow \\mathbb{C}$で$\\iota \\circ \\tau_E = \\overline{\\iota}$を満たすならば、そのような$\\tau_E$はただ$1$つに定まり（$\\tau_E^2 = \\operatorname{id}_E$）、固定体$E^+ := \\operatorname{Fix}_E(\\tau_E)$は総実体であって$E$は$E^+$上のCM体（$[E : E^+] = 2$）となる。さらに$E$の任意の総実部分体$M \\subseteq E$は$M \\subseteq E^+$を満たし（$E^+$は最大総実部分体）、CM拡大の基礎体は$F = E^+$に一意に定まる。

**証明.** **(1)** $[E : F] = 2$ゆえ$\\alpha \\in E \\setminus F$をとると$F$上の最小多項式は$T^2 + bT + c \\in F[T]$であり、$\\beta := \\alpha + \\frac{b}{2} \\in E \\setminus F$とおけば$\\beta^2 = \\frac{b^2}{4} - c =: \\delta \\in F^\\times$かつ$E = F(\\beta)$である。もしある実埋め込み$\\iota_0\\colon F \\hookrightarrow \\mathbb{R}$で$\\iota_0(\\delta) > 0$なら$\\beta \\mapsto \\sqrt{\\iota_0(\\delta)} \\in \\mathbb{R}$により$E$の実埋め込みが作れて$E$の総虚性に反するため、常に$\\iota_0(\\delta) < 0$である。

$\\tau_E(x + y\\beta) := x - y\\beta$（$x, y \\in F$）は$\\beta^2 = \\delta \\in F$より$\\tau_E^2 = \\operatorname{id}_E$かつ$\\operatorname{Fix}_E(\\tau_E) = F$なる環自己同型であり、代数的整数の定義から$\\tau_E(\\mathcal{O}_E) = \\mathcal{O}_E$、$\\mathcal{O}_E \\cap F = \\mathcal{O}_F$が成り立つ。また任意の$\\iota\\colon E \\hookrightarrow \\mathbb{C}$で$\\iota(F) \\subseteq \\mathbb{R}$かつ$\\iota(\\beta)^2 = \\iota(\\delta) < 0$ゆえ$\\overline{\\iota(\\beta)} = -\\iota(\\beta)$となり、任意の$x, y \\in F$に対し

$$
\\begin{aligned}
\\overline{\\iota(x + y\\beta)}
&= \\overline{\\iota(x)} + \\overline{\\iota(y)}\\,\\overline{\\iota(\\beta)} \\\\
&= \\iota(x) - \\iota(y)\\iota(\\beta) \\\\
&= \\iota\\bigl(\\tau_E(x + y\\beta)\\bigr)
\\end{aligned}
$$

が成立する。

**(2)** $\\tau, \\tau' \\in \\operatorname{Aut}(E)$がともに全$\\iota$で$\\iota \\circ \\tau = \\overline{\\iota} = \\iota \\circ \\tau'$を満たせば、$\\iota$の単射性から$\\tau = \\tau'$と一意に定まり、$\\iota \\circ \\tau_E^2 = \\overline{\\overline{\\iota}} = \\iota$より$\\tau_E^2 = \\operatorname{id}_E$である。

$E^+ := \\operatorname{Fix}_E(\\tau_E)$上の任意の複素埋め込み$\\iota_0\\colon E^+ \\hookrightarrow \\mathbb{C}$は$E$の埋め込み$\\iota\\colon E \\hookrightarrow \\mathbb{C}$へ延長でき、$x \\in E^+$で$\\overline{\\iota_0(x)} = \\overline{\\iota(x)} = \\iota(\\tau_E(x)) = \\iota_0(x)$ゆえ$E^+$は総実体である。また$\\tau_E \\ne \\operatorname{id}_E$より$\\tau_E(w_0) \\ne w_0$なる$w_0 \\in E$をとると$\\beta := w_0 - \\tau_E(w_0) \\ne 0$は$\\tau_E(\\beta) = -\\beta$を満たす。したがって全埋め込み$\\iota$で$\\overline{\\iota(\\beta)} = -\\iota(\\beta) \\ne 0$となり$E$は総虚体であって、任意の$z \\in E$が

$$
z = \\frac{z + \\tau_E(z)}{2} + \\frac{z - \\tau_E(z)}{2\\beta}\\beta \\qquad \\left(\\frac{z + \\tau_E(z)}{2},\\ \\frac{z - \\tau_E(z)}{2\\beta} \\in E^+\\right)
$$

と書けるため$[E : E^+] = 2$となる。最後に$E$の任意の総実部分体$M \\subseteq E$の元$x \\in M$は、埋め込み$\\iota\\colon E \\hookrightarrow \\mathbb{C}$の制限$\\iota|_M$が実埋め込みゆえ$\\iota(\\tau_E(x)) = \\overline{\\iota(x)} = \\iota(x)$を満たし、$\\iota$の単射性から$\\tau_E(x) = x$、すなわち$M \\subseteq E^+$である。そして(2)冒頭で示した$\\tau_E$の一意性と(1)の$\\operatorname{Fix}_E(\\tau_E) = F$から、任意のCM拡大$E/F$の基礎体は$F = E^+$に一意に定まる。$\\blacksquare$

ここで総虚体でありながらCM体でない例を確かめよう<!--mn:mn-55-1-->。多項式$T^3 - 2 \\in \\mathbb{Q}[T]$は、仮に有理根$u/v$（$\\gcd(u, v) = 1$）を持てば$u^3 = 2v^3$となり、素数$2$の指数を$3$で割った余りが左辺で$0$・右辺で$1$となって<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->に反するから、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$\\mathbb{Q}$上既約で、実体$F_0 := \\mathbb{Q}(\\sqrt[3]{2}) \\subset \\mathbb{R}$は次数$3$を持つ。

::: margin mn-55-1 | 総虚体とCM体の違い | 総虚体でありながらCM体でない例
複素数としての共役は「$\\mathbb{C}$への埋め込み$\\iota$」を固定した外側の操作です。CM体ではそれが体の内部のただ$1$つの自己同型$\\tau_E$と両立して埋め込みに依りませんが、一般の総虚体では複素共役が$\\iota(E)$を保たず体の自己同型すら誘導しないことがあり、誘導する場合でも埋め込みごとに異なる自己同型になり得ます。
:::

これに非実の$3$乗根$e(1/3) := e^{2\\pi i/3}$を付加した$L := F_0(e(1/3)) = \\mathbb{Q}(\\sqrt[3]{2}, e(1/3))$では、$T^2 + T + 1$が実部分体$F_0 \\subset \\mathbb{R}$に根を持たず既約なため$[L : F_0] = 2$、よって$[L : \\mathbb{Q}] = 6$である。しかも任意の埋め込み先で$e(1/3)$の像は$T^2 + T + 1 = 0$の非実根となるため$L$は総虚体である。しかし標準包含$\\iota_1\\colon L \\hookrightarrow \\mathbb{C}$（$\\iota_1(\\sqrt[3]{2}) = \\sqrt[3]{2} \\in \\mathbb{R}$）と、$F_0$の埋め込み$\\sqrt[3]{2} \\mapsto \\sqrt[3]{2}\\,e(1/3)$を本節冒頭の延長によって$L$へ延ばした埋め込み$\\iota_2\\colon L \\hookrightarrow \\mathbb{C}$を比べると、内在的複素共役$\\tau_L$があるなら$\\iota_1$から$\\tau_L(\\sqrt[3]{2}) = \\sqrt[3]{2}$が強制される一方、$\\iota_2$では$\\overline{\\iota_2(\\sqrt[3]{2})} = \\sqrt[3]{2}\\,e(-1/3) \\ne \\iota_2(\\sqrt[3]{2})$となって矛盾する。

---

<a id="sec-55-2"></a>
## §55.2 円分体での素数の分解

::: prereq
### オイラーの公式と周期性 | <!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
$e(x) = e^{2\\pi i x}$の指数法則と$\\exp(z) = 1 \\iff z \\in 2\\pi i\\mathbb{Z}$による$1$の冪根の記述。

### 形式微分・二項べき公式と乗法位数 | <!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref-->・<!--ref:finite-fields#lem-33-2|§{n}.2 補題 {n}.2-->[§33.2 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->
形式微分による単純根判定、標数$p$の$(x + y)^{p^m} = x^{p^m} + y^{p^m}$、および有限体乗法群の巡回構造。

### フロベニウス軌道長と最小多項式 | <!--ref:frobenius-orbits#thm-34-1|第{n}章 §{n}.2 定理 {n}.1-->[第34章 §34.2 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref-->
$\\mathbb{F}_p$上の拡大体において$\\varphi_p$-軌道長が最小多項式の次数に等しいこと。

### 単生成分解定理とCM体の特徴づけ | <!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 §{n}.2 定理 {n}.1-->[第54章 §54.2 定理 54.1](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-55-1|§{n}.1 命題 {n}.1-->[§55.1 命題 55.1](#prop-55-1)<!--/ref-->
単生成整数環における法$p$分解定理と、内在的複素共役$\\tau_E$によるCM体の特徴づけ。
:::

### 円分多項式と円分体のCM構造・分解法則

任意の$m \\in \\mathbb{N}$に対して$e(1/m) := e^{2\\pi i/m}$が生成する体$K_m := \\mathbb{Q}(e(1/m))$を**円分体**（cyclotomic field）といい（$m = 1, 2$では$K_1 = K_2 = \\mathbb{Q}$）、$m \\ge 3$の円分体$K_m$はCM体の代表的な無限族をなす。<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->を用いると、$z = r e^{i\\theta} \\in \\mathbb{C}$（$r > 0,\\ \\theta \\in \\mathbb{R}$）に対して$z^m = 1 \\iff r^m = 1 \\text{ かつ } e^{im\\theta} = 1 \\iff r = 1 \\text{ かつ } m\\theta \\in 2\\pi\\mathbb{Z}$となる。したがって$1$の$m$乗根全体$\\boldsymbol{\\mu}_m := \\{z \\in \\mathbb{C} : z^m = 1\\}$は$e(1/m)$が生成する位数$m$の巡回群$\\{e(k/m) : 0 \\le k \\le m - 1\\}$をなす。

そのうち乗法位数$m$を持つ元（$\\gcd(k, m) = 1$の原始$m$乗根）だけを集めて、第$m$**円分多項式**（cyclotomic polynomial）を

$$
\\Phi_m(T) := \\prod_{\\substack{1 \\le k \\le m \\\\ \\gcd(k, m) = 1}} \\bigl(T - e(k/m)\\bigr)
$$

と定めると、$\\deg \\Phi_m = \\varphi(m)$であり、$1$の$m$乗根を位数$d \\mid m$ごとにまとめることで

$$
T^m - 1 = \\prod_{d \\mid m} \\Phi_d(T)
$$

が成り立つ。$m$に関する強い帰納法とモニック多項式による$\\mathbb{Z}[T]$での除算から、すべての$m \\in \\mathbb{N}$で$\\Phi_m(T)$はモニック整数係数多項式$\\Phi_m(T) \\in \\mathbb{Z}[T]$になる（例：$\\Phi_1(T) = T - 1$、$\\Phi_2(T) = T + 1$、$\\Phi_4(T) = T^2 + 1$、$\\Phi_6(T) = T^2 - T + 1$）。

円分体$K_m = \\mathbb{Q}(e(1/m))$については、ミルンの講義録[\`[Milne20]\`](../references/bibliography.md#bib-milne20) Theorem 6.4(a), (b) が、任意の$m \\in \\mathbb{N}$と原始$m$乗根$e(1/m) \\in \\mathbb{C}$に対して拡大次数$[K_m : \\mathbb{Q}] = \\varphi(m)$および単生成整数環$\\mathcal{O}_{K_m} = \\mathbb{Z}[e(1/m)]$を与えている。本書ではこれら$2$つの事実を証明せずに用い、そこから$\\Phi_m(T)$の既約性および定理 55.1（CM構造と全素数$p$の分解法則、<!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 §{n}.2 定理 {n}.1-->[第54章 §54.2 定理 54.1](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref--> (2)の適用）を直接導く。$\\Phi_m(e(1/m)) = 0$から$e(1/m)$の$\\mathbb{Q}$上最小多項式はモニック多項式$\\Phi_m(T)$を割り切り、両者の次数が$[K_m : \\mathbb{Q}] = \\varphi(m) = \\deg \\Phi_m$で一致するため、$\\Phi_m(T)$自身が$e(1/m)$の最小多項式、すなわち$\\mathbb{Q}$上既約であることが従う。これを土台として、次の定理を証明しよう。

<a id="thm-55-1"></a>
> **定理 55.1（円分体のCM構造と素数分解法則）**
> 整数$m \\in \\mathbb{N}$に対して円分体$K_m := \\mathbb{Q}(e(1/m))$を考える。
>
> 1. **CM体としての構造（$m \\ge 3$）**
>    $m \\ge 3$のとき$K_m$はCM体であり、内在的複素共役は$\\tau_{K_m}\\bigl(e(1/m)\\bigr) = e(-1/m) = e(1/m)^{-1}$、最大総実部分体は
>
>    $$
>    K_m^+ = \\mathbb{Q}\\bigl(e(1/m) + e(-1/m)\\bigr) = \\mathbb{Q}\\!\\left(\\cos\\frac{2\\pi}{m}\\right)
>    $$
>
>    （次数$[K_m^+ : \\mathbb{Q}] = \\frac{\\varphi(m)}{2}$）である。
> 2. **円分体における素数 $p$ の分解法則**
>    任意の素数$p \\in \\mathcal{P}$に対し$m = p^a h$（$a := \\nu_p(m) \\in \\mathbb{Z}_{\\ge 0},\\ h \\in \\mathbb{N},\\ \\gcd(p, h) = 1$）と書くと、$p\\mathcal{O}_{K_m}$は相異なる$g$個の素イデアルへ等しい分岐指数$e$と剰余次数$f$をもって分解する：
>
>    $$
>    \\begin{aligned}
>    p\\mathcal{O}_{K_m} &= (\\mathfrak{p}_1 \\mathfrak{p}_2 \\cdots \\mathfrak{p}_g)^e, \\\\
>    \\mathrm{N}(\\mathfrak{p}_i) &= p^f.
>    \\end{aligned}
>    $$
>
>    ここで$h = 1$のときは$f = 1$とし、$(e, f, g)$は次で与えられる：
>
>    $$
>    \\begin{aligned}
>    e &= \\varphi(p^a), \\\\
>    f &= \\begin{cases} 1 & (h = 1), \\\\ \\operatorname{ord}_{(\\mathbb{Z}/h\\mathbb{Z})^\\times}(p) & (h \\ge 2), \\end{cases} \\\\
>    g &= \\frac{\\varphi(h)}{f}.
>    \\end{aligned}
>    $$

**証明.** **(1)** $\\mathbb{C}$上の通常の複素共役は$K_m = \\mathbb{Q}(e(1/m)) \\subseteq \\mathbb{C}$の生成元$e(1/m)$を$\\overline{e(1/m)} = e(-1/m) = e(1/m)^{-1} \\in K_m$へ写すため$K_m$を保ち、制限によって自己同型$\\tau_{K_m} \\in \\operatorname{Aut}(K_m)$を定める。任意の複素埋め込み$\\iota\\colon K_m \\hookrightarrow \\mathbb{C}$では$\\iota(e(1/m))^m = 1$より$\\lvert\\iota(e(1/m))\\rvert = 1$、すなわち$\\overline{\\iota(e(1/m))} = \\iota(e(1/m))^{-1} = \\iota\\bigl(\\tau_{K_m}(e(1/m))\\bigr)$が成り立つため、$K_m$全体で$\\iota \\circ \\tau_{K_m} = \\overline{\\iota}$となる。$m \\ge 3$より$e(1/m) \\ne e(-1/m)$なので$\\tau_{K_m} \\ne \\operatorname{id}_{K_m}$であり、<!--ref:cm-fields-inert-primes#prop-55-1|§{n}.1 命題 {n}.1-->[§55.1 命題 55.1](#prop-55-1)<!--/ref--> (2)から$K_m$はCM体である。

また$M := \\mathbb{Q}(e(1/m) + e(-1/m))$とおくと、$e(1/m) + e(-1/m) = 2\\cos(2\\pi/m)$は$\\tau_{K_m}$で固定されるため$M \\subseteq K_m^+$であり、$e(1/m)$は$M$上の$2$次方程式$T^2 - \\bigl(e(1/m) + e(-1/m)\\bigr)T + 1 = 0$を満たすから$[K_m : M] \\le 2$となる。総実体$K_m^+ \\subseteq \\mathbb{R}$は$e(1/m) \\notin \\mathbb{R}$を含まず$[K_m : K_m^+] = 2$であるため、$M = K_m^+$および$[K_m^+ : \\mathbb{Q}] = \\frac{\\varphi(m)}{2}$を得る。

**(2)** $\\mathcal{O}_{K_m} = \\mathbb{Z}[e(1/m)]$と最小多項式$\\Phi_m(T)$へ<!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 §{n}.2 定理 {n}.1-->[第54章 §54.2 定理 54.1](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref--> (2)を適用する。まず$a \\ge 1$のとき$\\mathbb{F}_p[T]$で

$$
\\overline{\\Phi}_{p^a h}(T) = \\overline{\\Phi}_h(T)^{\\varphi(p^a)}
$$

が成り立つことを$h$の正の約数に関する強い帰納法で示す（$a = 0$では$\\varphi(1) = 1$より明らか）。恒等式$T^{p^a h} - 1 = (T^{p^{a-1} h} - 1)\\prod_{d \\mid h}\\Phi_{p^a d}(T)$を法$p$へ写すと、<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (3)より$T^{p^a h} - 1 = (T^h - 1)^{p^a}$かつ$T^{p^{a-1} h} - 1 = (T^h - 1)^{p^{a-1}}$となるため、整域$\\mathbb{F}_p[T]$で$(T^h - 1)^{p^{a-1}}$を約して

$$
\\begin{aligned}
\\prod_{d \\mid h} \\overline{\\Phi}_{p^a d}(T)
&= (T^h - 1)^{p^a - p^{a-1}} \\\\
&= (T^h - 1)^{\\varphi(p^a)} = \\prod_{d \\mid h} \\overline{\\Phi}_d(T)^{\\varphi(p^a)}
\\end{aligned}
$$

を得る。$h = 1$なら直ちに$\\overline{\\Phi}_{p^a} = \\overline{\\Phi}_1^{\\varphi(p^a)}$であり、$h \\ge 2$では真の約数$d < h$に対する帰納法の仮定を約して$\\overline{\\Phi}_{p^a h} = \\overline{\\Phi}_h^{\\varphi(p^a)}$が導かれる。

次に$\\gcd(p, h) = 1$のもとで$\\overline{\\Phi}_h(T) \\in \\mathbb{F}_p[T]$の既約分解を求める。$h = 1$なら$\\overline{\\Phi}_1(T) = T - 1$ゆえ$f = g = 1$である。$h \\ge 2$とし、$G(T) := T^h - 1 \\in \\mathbb{F}_p[T]$の分解体$L \\supseteq \\mathbb{F}_p$（<!--ref:finite-fields#lem-33-1|第{n}章 補題 {n}.1-->[第33章 補題 33.1](./ch33-polynomial-rings-and-finite-fields.md#lem-33-1)<!--/ref--> (1)）をとる。$L$は有限体であり、形式微分$G'(T) = h T^{h-1}$は$p \\nmid h$かつ$G(0) = -1 \\ne 0$より$G$と共通根を持たないため、同補題(2)から$T^h - 1 = \\prod_{c \\mid h}\\overline{\\Phi}_c(T)$は$L$内に$h$個の相異なる単純根を持つ。

この分離性（および$G(0) = -1 \\ne 0$より$\\overline{\\Phi}_h(0) \\ne 0$であること）から、有限体$L$の非零元$\\zeta \\in L^\\times$に対し$\\overline{\\Phi}_h(\\zeta) = 0 \\iff \\operatorname{ord}_{L^\\times}(\\zeta) = h$が成り立つ。実際、$\\overline{\\Phi}_h(\\zeta) = 0$なら$\\zeta^h = 1$ゆえ$d := \\operatorname{ord}_{L^\\times}(\\zeta) \\mid h$であり、もし$d < h$なら$0 = \\zeta^d - 1 = \\prod_{c \\mid d}\\overline{\\Phi}_c(\\zeta)$からある$c \\mid d$（$c < h$）で$\\overline{\\Phi}_c(\\zeta) = 0$となって$T^h - 1$が重根を持たないことに矛盾する。逆に$\\operatorname{ord}_{L^\\times}(\\zeta) = h$なら$0 = \\zeta^h - 1 = \\prod_{c \\mid h}\\overline{\\Phi}_c(\\zeta)$からある$c \\mid h$で$\\overline{\\Phi}_c(\\zeta) = 0$となり、$\\zeta^c = 1$から$h \\mid c$すなわち$c = h$が確定する。

<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (3)を$\\mathbb{F}_p$と$\\varphi_p(x) = x^p$へ適用すると、$\\overline{\\Phi}_h$の任意の根$\\zeta \\in L$の$\\varphi_p$-軌道長（最小多項式の次数）は

$$
\\begin{aligned}
\\varphi_p^k(\\zeta) = \\zeta
&\\iff \\zeta^{p^k - 1} = 1 \\\\
&\\iff h \\mid (p^k - 1) \\\\
&\\iff p^k \\equiv 1 \\pmod h
\\end{aligned}
$$

の最小正整数$k \\in \\mathbb{N}$、すなわち$f := \\operatorname{ord}_{(\\mathbb{Z}/h\\mathbb{Z})^\\times}(p)$に等しい。よって$\\overline{\\Phi}_h(T)$の$\\varphi(h)$個の根は長さ$f$の$g = \\frac{\\varphi(h)}{f}$本の軌道に分かれて$\\overline{\\Phi}_h(T) = \\overline{P}_1(T)\\cdots\\overline{P}_g(T)$（相異なる$f$次モニック既約因子）と分解し、$\\overline{\\Phi}_m(T) = \\prod_{i=1}^g \\overline{P}_i(T)^{\\varphi(p^a)}$と<!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 定理 {n}.1-->[第54章 定理 54.1](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref--> (2)より主張の$(e, f, g)$を得る。$\\blacksquare$

$m = 6$の円分体$K_6 = \\mathbb{Q}(e(1/6)) = \\mathbb{Q}(\\sqrt{-3})$で$p = 2$を確かめよう<!--mn:mn-55-2-->。$6 = 2^1 \\cdot 3$（$a = 1,\\ h = 3$）より$e = \\varphi(2) = 1$、$2^2 \\equiv 1 \\pmod 3$より$f = 2$、$g = \\frac{\\varphi(3)}{2} = 1$となり、$2 \\mid 6$であっても$p = 2$は分岐せず不活性である（<!--ref:prime-splitting-quadratic#sec-54-3|第{n}章 §{n}.3-->[第54章 §54.3](./ch54-prime-splitting-and-quadratic-laws.md#sec-54-3)<!--/ref-->の結果と一致）。分岐が起きるのは$\\varphi(p^a) \\ge 2$、すなわち奇素数$p \\mid m$または$4 \\mid m$（$p = 2$）のときに限られる。

::: margin mn-55-2 | 典型的な落とし穴 | 分岐が起きるのは
「$p \\mid m$ならば必ず分岐する」という誤解に注意しましょう。$\\varphi(2) = 1$のため、$m = 2h$（$h$は奇数）では$\\mathbb{Q}(e(1/(2h))) = \\mathbb{Q}(e(1/h))$となり、$p = 2$は分岐しません。
:::

次に$m = 5$の円分体$K_5 = \\mathbb{Q}(e(1/5))$（$[K_5 : \\mathbb{Q}] = 4$）を見る。$\\zeta := e(1/5)$とおき$\\alpha := \\zeta + \\zeta^{-1} = 2\\cos\\frac{2\\pi}{5} > 0$をとると、$\\Phi_5(\\zeta) = \\zeta^4 + \\zeta^3 + \\zeta^2 + \\zeta + 1 = 0$を$\\zeta^2$で割り$\\zeta^2 + \\zeta^{-2} = \\alpha^2 - 2$を代入して$\\alpha^2 + \\alpha - 1 = 0$を得る。$\\alpha > 0$より正の根$\\alpha = \\frac{-1 + \\sqrt{5}}{2}$が選ばれ、$K_5^+ = \\mathbb{Q}(\\alpha) = \\mathbb{Q}(\\sqrt{5})$（$D = 5 \\equiv 5 \\pmod 8,\\ \\Delta = 5$）と確定する。$K_5/\\mathbb{Q}$では$p = 2$が$f = \\operatorname{ord}(2) = 4,\\ e = g = 1$（不活性、$\\mathrm{N}(2\\mathcal{O}_{K_5}) = 16$）、$p = 5$が$e = 4$（完全分岐）、$p = 11$が$11 \\equiv 1 \\pmod 5$より$(e, f, g) = (1, 1, 4)$（完全分解）となる。

---

<a id="sec-55-3"></a>
## §55.3 相対不活性とフロベニウス

::: prereq
### 根の個数上界と有限体の冪 | <!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref-->
体上の$2$次多項式が持つ根は高々$2$個であること、および位数$q$の有限体上の$a^q = a$。

### フロベニウス自己同型と固定体 | <!--ref:frobenius-orbits#prop-34-1|第{n}章 命題 {n}.1-->[第34章 命題 34.1](./ch34-frobenius-orbits.md#prop-34-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-34-1|定理 {n}.1-->[定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref-->
有限体上の$q$乗写像の全単射性（とくに標数$2$での平方写像の全単射性）、および$\\operatorname{Fix}_{\\mathbb{F}_{q^2}}(\\mathrm{Frob}_q) = \\mathbb{F}_q$。

### 素イデアル分解と2次体の分解法則 | <!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#prop-53-1|命題 {n}.1-->[命題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#prop-53-1)<!--/ref-->・<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 §{n}.3 定理 {n}.2-->[第54章 §54.3 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->
素イデアル分解の一意性・中国剰余定理、および$2$次体における素数の分解判定。

### CM体の内在的複素共役と円分体 | <!--ref:cm-fields-inert-primes#prop-55-1|§{n}.1 命題 {n}.1-->[§55.1 命題 55.1](#prop-55-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-55-1|§{n}.2 定理 {n}.1-->[§55.2 定理 55.1](#thm-55-1)<!--/ref-->
CM拡大$E/F$における$\\tau_E$の性質と、円分体$\\mathbb{Q}(e(1/5))$での素数$2$の不活性性。
:::

### CM拡大での相対分解と定義 55.2

CM拡大$E/F$（$F$は総実体、$E$は総虚$2$次拡大、内在的複素共役$\\tau_E$）をとり、$\\mathcal{O}_F$の非零素イデアル$\\mathfrak{p}$が$\\mathcal{O}_E$でどう振る舞うかを調べる。剰余体$\\kappa(\\mathfrak{p}) := \\mathcal{O}_F/\\mathfrak{p}$は要素数$q := \\mathrm{N}(\\mathfrak{p}) = \\#\\kappa(\\mathfrak{p}) = p^{f(\\mathfrak{p}/p)}$（$\\mathfrak{p} \\cap \\mathbb{Z} = p\\mathbb{Z}$）の有限体である。$z \\in \\mathcal{O}_E$の相対トレースと相対ノルムを

$$
\\begin{aligned}
\\operatorname{Tr}_{E/F}(z) &:= z + \\tau_E(z), \\\\
\\mathrm{N}_{E/F}(z) &:= z\\,\\tau_E(z)
\\end{aligned}
$$

とおくと、<!--ref:cm-fields-inert-primes#prop-55-1|§{n}.1 命題 {n}.1-->[§55.1 命題 55.1](#prop-55-1)<!--/ref--> (1)より$\\operatorname{Tr}_{E/F}(z), \\mathrm{N}_{E/F}(z) \\in \\mathcal{O}_E \\cap F = \\mathcal{O}_F$となる。

ここで任意の元$x \\in \\mathfrak{p}\\mathcal{O}_E \\cap \\mathcal{O}_F$を$x = \\sum_{j=1}^k a_j z_j$（$a_j \\in \\mathfrak{p},\\ z_j \\in \\mathcal{O}_E$）と書くと、$\\tau_E(x) = x$かつ$\\tau_E(a_j) = a_j$より

$$
\\begin{aligned}
x^2 &= \\left(\\sum_{j=1}^k a_j z_j\\right)\\left(\\sum_{l=1}^k a_l \\tau_E(z_l)\\right) \\\\
&= \\sum_{j=1}^k a_j^2 \\mathrm{N}_{E/F}(z_j) + \\sum_{1 \\le j < l \\le k} a_j a_l \\operatorname{Tr}_{E/F}\\bigl(z_j \\tau_E(z_l)\\bigr) \\in \\mathfrak{p}^2 \\subseteq \\mathfrak{p}
\\end{aligned}
$$

が成り立つ。$\\mathfrak{p}$は素イデアルゆえ$x \\in \\mathfrak{p}$であり、$\\mathfrak{p}\\mathcal{O}_E \\cap \\mathcal{O}_F = \\mathfrak{p}$を得る。とくに$x = 1 \\notin \\mathfrak{p}$をこの式に当てはめれば$1 \\notin \\mathfrak{p}\\mathcal{O}_E$、すなわち$\\mathfrak{p}\\mathcal{O}_E$は非零真イデアル$\\mathfrak{p}\\mathcal{O}_E \\subsetneq \\mathcal{O}_E$である。また$\\mathfrak{p}\\mathcal{O}_E$の任意の素因子$\\mathfrak{P}$に対して$\\mathfrak{p} \\subseteq \\mathfrak{P} \\cap \\mathcal{O}_F \\subsetneq \\mathcal{O}_F$と$\\mathfrak{p}$の極大性から$\\mathfrak{P} \\cap \\mathcal{O}_F = \\mathfrak{p}$となり、自然な埋め込み$\\kappa(\\mathfrak{p}) \\hookrightarrow \\kappa(\\mathfrak{P}) := \\mathcal{O}_E/\\mathfrak{P}$が定まる。

ここで$\\mathbb{Q}$上の有理素数$p$と、中間体$F$の素イデアル$\\mathfrak{p}$の関係を$2$段階の塔として整理しておこう。まず$p\\mathcal{O}_F$が$\\mathcal{O}_F$で素イデアル分解され、その因子の$1$つ$\\mathfrak{p}$の上に$\\mathfrak{p}\\mathcal{O}_E = \\mathfrak{P}_1^{e_1}\\cdots\\mathfrak{P}_g^{e_g}$が載る：

$$
\\begin{aligned}
\\mathbb{Z} &\\subseteq \\mathcal{O}_F \\subset \\mathcal{O}_E, \\\\
p\\mathbb{Z} &\\longleftarrow \\mathfrak{p} \\mid p\\mathcal{O}_F \\longleftarrow \\mathfrak{P} \\mid \\mathfrak{p}\\mathcal{O}_E, \\\\
\\mathbb{F}_p &\\subseteq \\kappa(\\mathfrak{p}) = \\mathcal{O}_F/\\mathfrak{p}\\ \\bigl(\\text{位数 } q = \\mathrm{N}\\mathfrak{p} = p^{f(\\mathfrak{p}/p)}\\bigr) \\subseteq \\kappa(\\mathfrak{P}) = \\mathcal{O}_E/\\mathfrak{P}.
\\end{aligned}
$$

一般の代数体の有限次拡大$E/F$において$\\mathfrak{p}\\mathcal{O}_E = \\mathfrak{P}_1^{e_1}\\cdots\\mathfrak{P}_g^{e_g}$を素イデアル分解するとき、相対分岐指数$e(\\mathfrak{P}_i/\\mathfrak{p}) = e_i$と相対剰余次数$f(\\mathfrak{P}_i/\\mathfrak{p}) := [\\kappa(\\mathfrak{P}_i) : \\kappa(\\mathfrak{p})]$は相対次数等式

$$
\\sum_{i=1}^g e(\\mathfrak{P}_i/\\mathfrak{p})f(\\mathfrak{P}_i/\\mathfrak{p}) = [E : F]
$$

を満たす（$F = \\mathbb{Q}$の場合は<!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 §{n}.2 定理 {n}.1-->[第54章 §54.2 定理 54.1](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref--> (1)で証明済みである）。一般の基礎体$F$については、<!--ref:prime-ideal-factorization#lem-53-1|第{n}章 補題 {n}.1-->[第53章 補題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#lem-53-1)<!--/ref--> (2)により$\\mathcal{O}_F$がデデキント環であり、標数$0$の有限次拡大$E/F$は分離的である。また$\\mathbb{Z} \\subseteq \\mathcal{O}_F$より$\\mathcal{O}_E$の元は$\\mathcal{O}_F$上整であり、逆に$z \\in E$が$\\mathcal{O}_F$上整（モニック多項式$f \\in \\mathcal{O}_F[T]$の根）ならば$\\mathcal{O}_F[z]$は有限生成$\\mathcal{O}_F$加群、したがって$\\mathcal{O}_F$の整基底（<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (3)）を通じて$1$を含む有限生成$\\mathbb{Z}$加群となって<!--ref:number-fields#lem-52-1|同章 補題 {n}.1-->[同章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (1)から$z \\in \\mathcal{O}_E$が従うため、$\\mathcal{O}_E$は$E$における$\\mathcal{O}_F$の整閉包に一致する。ゆえにミルンの講義録[\`[Milne20]\`](../references/bibliography.md#bib-milne20) Theorem 3.34 の仮定がすべて満たされ、上の相対次数等式が適用できる（本書ではこの定理を証明せずに用いる）。これを$[E : F] = 2$のCM拡大に適用すると、次の$3$通りのみが起こる。

<a id="def-55-2"></a>
> **定義 55.2（CM拡大 $E/F$ における相対分解・相対不活性・相対分岐）**
> $E/F$をCM体（$[E : F] = 2$）、$\\mathfrak{p} \\subset \\mathcal{O}_F$を非零素イデアル、$\\kappa(\\mathfrak{p}) := \\mathcal{O}_F/\\mathfrak{p}$（位数$q := \\mathrm{N}(\\mathfrak{p})$）とする。非零真イデアル$\\mathfrak{p}\\mathcal{O}_E = \\mathfrak{P}_1^{e_1} \\cdots \\mathfrak{P}_g^{e_g}$（$f_i := [\\kappa(\\mathfrak{P}_i) : \\kappa(\\mathfrak{p})]$）の分解は$\\sum_{i=1}^g e_i f_i = 2$より次の$3$通りに分類される。
>
> 1. **相対分解**（split in $E/F$）：$g = 2,\\ e_1 = e_2 = 1,\\ f_1 = f_2 = 1$、すなわち$\\mathfrak{p}\\mathcal{O}_E = \\mathfrak{P}_1 \\mathfrak{P}_2$（$\\mathfrak{P}_1 \\ne \\mathfrak{P}_2$、$\\kappa(\\mathfrak{P}_i) \\cong \\kappa(\\mathfrak{p}) \\cong \\mathbb{F}_q$）。
> 2. **相対不活性**（inert in $E/F$）：$g = 1,\\ e_1 = 1,\\ f_1 = 2$、すなわち$\\mathfrak{P} := \\mathfrak{p}\\mathcal{O}_E$が素イデアルのまま残り、$\\kappa(\\mathfrak{P})$は$\\kappa(\\mathfrak{p})$上の$2$次拡大体（$\\#\\kappa(\\mathfrak{P}) = q^2$）となる。
> 3. **相対分岐**（ramified in $E/F$）：$g = 1,\\ e_1 = 2,\\ f_1 = 1$、すなわち$\\mathfrak{p}\\mathcal{O}_E = \\mathfrak{P}^2$（$\\kappa(\\mathfrak{P}) \\cong \\kappa(\\mathfrak{p}) \\cong \\mathbb{F}_q$）。

---

### 相対不活性素イデアル上の $\\mathrm{N}\\mathfrak{p}$ 乗フロベニウス作用

基礎体$F \\ne \\mathbb{Q}$では、$\\kappa(\\mathfrak{p}) \\cong \\mathbb{F}_p$（$q = p$）となる場合だけでなく、素体の真の拡大体$\\mathbb{F}_{p^r}$（$r \\ge 2$、すなわち$q = p^r > p$）になる場合もある<!--mn:mn-55-3-->。$\\mathfrak{p}$が$E/F$で相対不活性（$\\kappa(\\mathfrak{P}) \\cong \\mathbb{F}_{q^2}$）のとき、$\\tau_E$は$F$を各点固定する自己同型だから、剰余体に誘導される写像$\\overline{\\tau}_E$も基礎剰余体$\\kappa(\\mathfrak{p}) \\cong \\mathbb{F}_q$（$q = \\mathrm{N}\\mathfrak{p}$）の全元を固定する（とくに$q > p$では素体$\\mathbb{F}_p$しか固定しない$p$乗写像にはなり得ない）。ただし$\\kappa(\\mathfrak{p})$を各点固定する$\\kappa(\\mathfrak{P})$の自己同型には恒等写像と$q$乗写像の$2$つがあるため、相対不活性のもとで$\\overline{\\tau}_E$が$\\kappa(\\mathfrak{P})$上の恒等写像でないことも標数$2$を含めて示すことで、初めて$\\overline{\\tau}_E$が$q = \\mathrm{N}\\mathfrak{p}$乗フロベニウスに確定する。これを次の定理で証明しよう。

::: margin mn-55-3 | 素体 $\\mathbb{F}_p$ との区別 | 素体の真の拡大体
$\\tau_E$は$\\mathcal{O}_F$を各点固定するため、誘導写像$\\overline{\\tau}_E$も基礎剰余体$\\kappa(\\mathfrak{p}) \\cong \\mathbb{F}_q$（$q = \\mathrm{N}\\mathfrak{p}$）を各点固定します。$q > p$では$p$乗写像の固定点が素体$\\mathbb{F}_p$に限られるため$\\overline{\\tau}_E$は$p$乗にはなりませんが、基礎剰余体を固定することだけでは恒等写像の可能性が残ります。相対不活性（$\\kappa(\\mathfrak{P}) \\cong \\mathbb{F}_{q^2}$）のもとで$\\overline{\\tau}_E \\ne \\operatorname{id}$も確かめることで、$\\overline{\\tau}_E$が$q$乗写像であることが決まり、$q > p$では$p$乗と区別されます。
:::

<a id="thm-55-2"></a>
> **定理 55.2（相対不活性素イデアル上の剰余体における複素共役と $\\mathrm{N}\\mathfrak{p}$ 乗フロベニウス）**
> $E/F$をCM体、$\\tau_E \\in \\operatorname{Aut}(E)$を内在的複素共役とし、$\\mathfrak{p} \\subset \\mathcal{O}_F$を非零素イデアル、$q := \\mathrm{N}(\\mathfrak{p}) = \\#\\kappa(\\mathfrak{p})$とする。
>
> 1. **$\\tau_E$ による素イデアルの置換と不変性**
>    $\\tau_E$は$\\mathfrak{p}\\mathcal{O}_E$の素因子集合を置換する。とくに$\\mathfrak{p}$が相対不活性または相対分岐で$\\mathfrak{p}$上の素イデアルが$\\mathfrak{P}$ただ$1$つのとき、$\\tau_E(\\mathfrak{P}) = \\mathfrak{P}$が成り立ち、$\\tau_E$は$\\kappa(\\mathfrak{p})$-体自己同型
>
>    $$
>    \\begin{aligned}
>    \\overline{\\tau}_E\\colon \\kappa(\\mathfrak{P}) &\\to \\kappa(\\mathfrak{P}), \\\\
>    \\overline{\\tau}_E(z + \\mathfrak{P}) &:= \\tau_E(z) + \\mathfrak{P}
>    \\end{aligned}
>    $$
>
>    を誘導する（一方、相対分解$\\mathfrak{p}\\mathcal{O}_E = \\mathfrak{P}_1 \\mathfrak{P}_2$では$\\tau_E(\\mathfrak{P}_1) = \\mathfrak{P}_2$となる）。
> 2. **相対不活性での $\\mathrm{N}\\mathfrak{p}$ 乗フロベニウス恒等式（標数 $2$ を含む）**
>    $\\mathfrak{p}$が$E/F$で相対不活性（$\\mathfrak{P} = \\mathfrak{p}\\mathcal{O}_E$が素イデアル、$[\\kappa(\\mathfrak{P}) : \\kappa(\\mathfrak{p})] = 2$）のとき、$\\operatorname{char}(\\kappa(\\mathfrak{p})) = 2$の場合を含め、すべての$\\overline{z} \\in \\kappa(\\mathfrak{P})$に対して
>
>    $$
>    \\overline{\\tau}_E(\\overline{z}) = \\overline{z}^q = \\overline{z}^{\\mathrm{N}\\mathfrak{p}} = \\mathrm{Frob}_{\\mathrm{N}\\mathfrak{p}}(\\overline{z})
>    $$
>
>    が成り立つ。

**証明.** **(1)** $\\tau_E(\\mathcal{O}_E) = \\mathcal{O}_E$かつ$\\tau_E|_{\\mathcal{O}_F} = \\operatorname{id}_{\\mathcal{O}_F}$ゆえ$\\tau_E(\\mathfrak{p}\\mathcal{O}_E) = \\mathfrak{p}\\mathcal{O}_E$である。$\\mathfrak{p}\\mathcal{O}_E = \\prod_{i=1}^g \\mathfrak{P}_i^{e_i}$に$\\tau_E$を施せば$\\mathfrak{p}\\mathcal{O}_E = \\prod_{i=1}^g \\tau_E(\\mathfrak{P}_i)^{e_i}$となり、素イデアル分解の一意性（<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)）から$\\tau_E$は$\\{\\mathfrak{P}_1, \\dots, \\mathfrak{P}_g\\}$を置換する。とくに$g = 1$では$\\tau_E(\\mathfrak{P}) = \\mathfrak{P}$となり、$\\overline{\\tau}_E$は良定義で$\\kappa(\\mathfrak{p})$を各点固定する体自己同型になる。

相対分解$\\mathfrak{p}\\mathcal{O}_E = \\mathfrak{P}_1\\mathfrak{P}_2$（$\\mathfrak{P}_1 \\ne \\mathfrak{P}_2$）で仮に$\\tau_E(\\mathfrak{P}_1) = \\mathfrak{P}_1$なら、中国剰余定理から$z \\equiv 0 \\pmod{\\mathfrak{P}_1}$かつ$z \\equiv 1 \\pmod{\\mathfrak{P}_2}$なる$z \\in \\mathcal{O}_E$をとると$\\mathrm{N}_{E/F}(z) = z\\,\\tau_E(z) \\in \\mathfrak{P}_1 \\cap \\mathcal{O}_F = \\mathfrak{p} \\subseteq \\mathfrak{P}_2$となる一方、$z \\equiv \\tau_E(z) \\equiv 1 \\pmod{\\mathfrak{P}_2}$より$\\mathrm{N}_{E/F}(z) \\equiv 1 \\pmod{\\mathfrak{P}_2}$となって矛盾する。ゆえに$\\tau_E(\\mathfrak{P}_1) = \\mathfrak{P}_2$である。

**(2)** $\\mathfrak{p}$が相対不活性で$\\mathfrak{P} = \\mathfrak{p}\\mathcal{O}_E$、$\\#\\kappa(\\mathfrak{p}) = q$、$\\#\\kappa(\\mathfrak{P}) = q^2$とする。$\\overline{z} \\in \\kappa(\\mathfrak{p})$では<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)と(1)より$\\overline{\\tau}_E(\\overline{z}) = \\overline{z} = \\overline{z}^q$である。

次に$\\overline{z} \\in \\kappa(\\mathfrak{P}) \\setminus \\kappa(\\mathfrak{p})$をとり、代表元$z \\in \\mathcal{O}_E$へ持ち上げて$t := \\operatorname{Tr}_{E/F}(z) \\in \\mathcal{O}_F$、$n_0 := \\mathrm{N}_{E/F}(z) \\in \\mathcal{O}_F$とおくと、$z$は$P(T) := T^2 - tT + n_0 \\in \\mathcal{O}_F[T]$の根である。係数還元$\\overline{P}(T) := T^2 - \\overline{t}T + \\overline{n}_0 \\in \\kappa(\\mathfrak{p})[T]$は$\\kappa(\\mathfrak{P})[T]$で

$$
\\overline{P}(T) = (T - \\overline{z})\\bigl(T - \\overline{\\tau}_E(\\overline{z})\\bigr)
$$

と分解する。まず$\\overline{\\tau}_E(\\overline{z}) \\ne \\overline{z}$を確かめよう。もし$\\overline{\\tau}_E(\\overline{z}) = \\overline{z}$なら$\\overline{t} = 2\\overline{z}$かつ$\\overline{n}_0 = \\overline{z}^2$が成り立つ。

- $\\operatorname{char}(\\kappa(\\mathfrak{p})) = p \\ge 3$のとき：$2$が可逆ゆえ$\\overline{z} = 2^{-1}\\overline{t} \\in \\kappa(\\mathfrak{p})$となり矛盾する。
- $\\operatorname{char}(\\kappa(\\mathfrak{p})) = 2$のとき：有限体$\\kappa(\\mathfrak{p})$上では<!--ref:frobenius-orbits#prop-34-1|第{n}章 命題 {n}.1-->[第34章 命題 34.1](./ch34-frobenius-orbits.md#prop-34-1)<!--/ref--> (2)より平方写像$x \\mapsto x^2$が全単射であるため、$c^2 = \\overline{n}_0$となる$c \\in \\kappa(\\mathfrak{p})$が存在する。標数$2$より$(\\overline{z} - c)^2 = \\overline{z}^2 - c^2 = 0$、よって$\\overline{z} = c \\in \\kappa(\\mathfrak{p})$となり矛盾する。

したがってすべての標数で$\\overline{\\tau}_E(\\overline{z}) \\ne \\overline{z}$である。

一方、$\\overline{t}, \\overline{n}_0 \\in \\kappa(\\mathfrak{p})$は$\\overline{t}^q = \\overline{t},\\ \\overline{n}_0^q = \\overline{n}_0$を満たし、$q = p^{f(\\mathfrak{p}/p)}$乗写像$\\mathrm{Frob}_q$は体準同型ゆえ

$$
\\begin{aligned}
\\overline{P}(\\overline{z}^q)
&= (\\overline{z}^q)^2 - \\overline{t}(\\overline{z}^q) + \\overline{n}_0 \\\\
&= \\bigl(\\overline{z}^2 - \\overline{t}\\overline{z} + \\overline{n}_0\\bigr)^q = \\bigl(\\overline{P}(\\overline{z})\\bigr)^q = 0
\\end{aligned}
$$

となり、$\\overline{z}^q$も$\\overline{P}(T)$の根である。ところが<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (1)より$\\operatorname{Fix}_{\\kappa(\\mathfrak{P})}(\\mathrm{Frob}_q) = \\kappa(\\mathfrak{p})$であり、$\\overline{z} \\notin \\kappa(\\mathfrak{p})$ゆえ$\\overline{z}^q \\ne \\overline{z}$である。<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)より$\\overline{P}(T)$の根は高々$2$個で、$\\{\\overline{z}, \\overline{\\tau}_E(\\overline{z})\\}$がちょうどその$2$根ゆえ、$\\overline{\\tau}_E(\\overline{z}) = \\overline{z}^q = \\overline{z}^{\\mathrm{N}\\mathfrak{p}}$が確定する。$\\blacksquare$

標数$2$での$q = 2$と$q = 4$の例を比べておこう。
- **$q = 2$の例（$E/F = \\mathbb{Q}(\\sqrt{-3})/\\mathbb{Q},\\ \\mathfrak{p} = 2\\mathbb{Z}$）**：$\\mathcal{O}_E = \\mathbb{Z}[\\omega]$（$\\omega = \\frac{1 + \\sqrt{-3}}{2},\\ \\omega^2 - \\omega + 1 = 0$）で$2\\mathcal{O}_E$は素イデアル（$\\kappa(2\\mathcal{O}_E) \\cong \\mathbb{F}_4$）であり、$\\overline{\\tau}_E(\\overline{\\omega}) = 1 + \\overline{\\omega} = \\overline{\\omega}^2$となる。
- **$q = 4$の例（$E/F = \\mathbb{Q}(e(1/5))/\\mathbb{Q}(\\sqrt{5}),\\ \\mathfrak{p} = 2\\mathcal{O}_F$）**：$F = \\mathbb{Q}(\\sqrt{5})$（$D = 5 \\equiv 5 \\pmod 8$）では<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref--> より$2\\mathcal{O}_F$が素イデアルで$q = \\mathrm{N}(2\\mathcal{O}_F) = 4$、さらに<!--ref:cm-fields-inert-primes#sec-55-2|§{n}.2-->[§55.2](#sec-55-2)<!--/ref-->で見た通り$2\\mathcal{O}_E$も素イデアル（$\\mathrm{N}(2\\mathcal{O}_E) = 16$）ゆえ$\\mathfrak{p}$は$E/F$で相対不活性である。$\\kappa(2\\mathcal{O}_E) \\cong \\mathbb{F}_{16}$の元$u := e(1/5) + 2\\mathcal{O}_E$は既約多項式$\\overline{\\Phi}_5(T)$の根ゆえ$u \\ne 1$かつ$u^5 = 1$を満たし、$\\overline{\\tau}_E(u) = u^{-1} = u^4$となる。もし$u^2 = u^4$なら$1 = u^2$から$u = u(u^2)^2 = u^5 = 1$となり矛盾するため$u^2 \\ne u^4$であり、$\\overline{\\tau}_E$は素数$2$乗ではなく$\\mathrm{N}\\mathfrak{p} = 4$乗フロベニウスである。

ここまでで、任意の代数体の素イデアル分解と絶対ノルム、$2$次体の分解法則、そしてCM体の内在的複素共役と相対不活性素イデアル上のフロベニウス作用が揃った。それでは素イデアルとその絶対ノルム$\\mathrm{N}(\\mathfrak{p})$を用いて、リーマンゼータ関数やディリクレ$L$関数に対応する解析的関数（**デデキントゼータ関数**）を代数体上に組み立てると何が見えてくるだろうか——これが次章<!--ch:dedekind-hecke-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->の問いである。

::: tip ここを覚えておこう（後の章への伏線）：不活性素数とCM体がつなぐ次の一手
本章の結果は、同じ第X部の後半から第XI〜XV部にかけて次の役割を担います。

1. **デデキントゼータ関数とCM体上の格子（<!--ch:dedekind-hecke..mass-inner-product-theta-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）**
   同じ第X部の後半（<!--ch:dedekind-hecke..hecke-l-functions-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）では、<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref--> の分解法則から$\\zeta_{\\mathbb{Q}(\\sqrt{D})}(s) = \\zeta(s)L(s, \\chi_\\Delta)$を導き、ヘッケ量指標とヘッケ$L$関数を定義します。さらに第XI部で格子テータ級数とモジュラー形式（<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）を築いたあと、第XII部ではCM体$E/F$と内在的複素共役$\\tau_E$を舞台に正定値エルミート格子（<!--ch:hermitian-lattices..hermitian-class-finiteness-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第63章](./ch63-hermitian-reduction-and-class-finiteness.md)<!--/ch-->）と総定値ユニタリ群上の代数的保型形式（<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）を構築します。
2. **不活性素数・補助法と連鎖テータリフト（<!--ch:cm-theta-behrend..grh-rh-completion-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）**
   定理 55.2 が示すのはCM拡大$E/F$の相対不活性素イデアルにおける相対剰余体上の$\\mathrm{N}\\mathfrak{p}$乗作用（虚$2$次体$K = \\mathbb{Q}(\\sqrt{-d})$の不活性素数$p$では$p$乗）であり、第XIII部<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->で$K$に$1$の冪根を添えた体の各座標が「相手」の座標へ移る作用そのものの証明ではありません。厳密な式は同章冒頭に譲りますが、相手座標の対応と原点微分の可除性を導くには、この剰余体上の一般論だけでなく、円分体での直接の計算と[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から引用する正規形存在定理が必要になります。

   また<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->では<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->で示した$p \\mid q_0$の分解条件が補助法側の条件との非干渉を支え、第XIV〜XV部を経て<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->の主要不等式と片側上界へ合流します。
:::

---

<a id="sec-55-4"></a>
## §55.4 演習問題

---

<a id="col-55-01"></a>
::: info 章末余白コラム：格子の虚数乗法と1955年の東京
#### 1. 虚$2$次体の格子が持つ「余分な掛け算」

複素平面$\\mathbb{C}$の中に正方形の格子$\\Lambda = \\mathbb{Z}[i] = \\mathbb{Z} \\cdot 1 \\oplus \\mathbb{Z} \\cdot i$を思い浮かべよう。任意の格子に対して整数$n \\in \\mathbb{Z}$を掛ければ$n\\Lambda \\subseteq \\Lambda$となるが、$\\mathbb{Z}[i]$では虚数単位$i$を掛けて$90^\\circ$回転させても$i\\Lambda = \\Lambda$、さらには$(2 + i)\\Lambda \\subseteq \\Lambda$のように、**実数ではない複素数の掛け算でも格子が自分自身の中に写る**。同様に$\\mathbb{Z}\\bigl[\\frac{1 + \\sqrt{-3}}{2}\\bigr]$は正三角形の格子であり、$60^\\circ$回転の掛け算で自分自身を保つ。

楕円曲線や楕円関数の周期格子としてこのような対称性を持つ現象は古くから**虚数乗法**（complex multiplication, CM）と呼ばれ、$\\mathbb{Z}[i]$のように通常の整数環$\\mathbb{Z}$より広い自己準同型環を持つ対象が数論の深い不変量を担うことが知られていた。

#### 2. 1955年の東京——ヴェイユ、志村五郎、谷山豊

1955年、<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->・<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で出会ったヴェイユが、$1$次元の楕円曲線からより高次元の**アーベル多様体**（複素数上なら射影空間に埋め込める複素トーラス）への虚数乗法の一般化について話す予定で東京に着いたとき、**志村五郎**（Goro Shimura）と**谷山豊**（Yutaka Taniyama）がすでにこの問題で大きな進展を遂げていたことを知った（[\`[CMHist]\`](../references/bibliography.md#bib-cmhist), p. 1）。

志村と谷山はこの高次元の虚数乗法の研究を日本語の著書にまとめ、総実体$F$上の総虚$2$次拡大体$E$（本編で定義したCM体）を基礎に、一定の条件を満たすCM型アーベル多様体のゼータ関数が**ヘッケ$L$級数**によって記述される理論へと発展させた。本書ではこのアーベル多様体の高次元理論そのものには立ち入らないが、その解析側の主役であるデデキントゼータ関数（とくに$2$次体のゼータ分解）と、ヘッケ量指標およびヘッケ$L$関数の導入・解析的性質は、続く<!--ch:dedekind-hecke..hecke-l-functions-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->で学ぶ。また本編<!--ref:cm-fields-inert-primes#sec-55-1|§{n}.1-->[§55.1](#sec-55-1)<!--/ref-->（<!--ref:cm-fields-inert-primes#prop-55-1|命題 {n}.1-->[命題 55.1](#prop-55-1)<!--/ref-->）で証明したCM体の内在的複素共役$\\tau_E$と最大総実部分体$E^+$の剛性は、後の<!--ch:hermitian-lattices-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)<!--/ch-->でCM体上の正定値エルミート格子を定義する直接の足場となる。
:::
`,a=`# 第<!--chnum:cm-fields-inert-primes-->55<!--/chnum-->章 演習問題

<a id="exr-55-1"></a>
### 問題 55.1（計算・証明｜★★★）
$m = 8$の円分体$E := \\mathbb{Q}(e(1/8))$について、次の各問に答えよ。

1. 第$8$円分多項式が$\\Phi_8(T) = T^4 + 1$であることを確かめ、<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 §{n}.2 定理 {n}.1-->[第55章 §55.2 定理 55.1](../chapters/ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (1)を用いて$E$の最大総実部分体が$E^+ = \\mathbb{Q}(\\sqrt{2})$（よって$\\mathcal{O}_{E^+} = \\mathbb{Z}[\\sqrt{2}]$）となることを証明せよ。
2. 定理 55.1 (2)により$E/\\mathbb{Q}$における素数$p = 2, 3, 5, 7, 17$の$(e, f, g)$を決定し、さらに**どの有理素数$p \\in \\mathcal{P}$も$E/\\mathbb{Q}$で不活性（$f = 4$）になり得ない**ことを証明せよ。また$p = 3, 5, 7$それぞれについて、中間体$E^+ = \\mathbb{Q}(\\sqrt{2})$での分解（<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->と平方剰余の第2補充法則）と$E/E^+$での相対分解・相対不活性（<!--ref:cm-fields-inert-primes#def-55-2|§{n}.3 定義 {n}.2-->[§55.3 定義 55.2](../chapters/ch55-cm-fields-and-inert-primes.md#def-55-2)<!--/ref-->）の$2$段階を比較せよ。

::: details ヒント
1. $T^8 - 1 = (T^4 - 1)(T^4 + 1)$と$T^4 - 1 = \\prod_{d \\mid 4}\\Phi_d(T)$から$\\Phi_8$を求め、$e(1/8) = \\frac{1 + i}{\\sqrt{2}}$を使って$e(1/8) + e(-1/8)$を計算します。
2. 既約剰余類群$(\\mathbb{Z}/8\\mathbb{Z})^\\times = \\{\\overline{1}, \\overline{3}, \\overline{5}, \\overline{7}\\}$の元の位数がすべて$2$以下であることを使います。$E^+ = \\mathbb{Q}(\\sqrt{2})$での分解は<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref--> (2)から$\\chi_8(p) = \\left(\\frac{2}{p}\\right)$で決まります。$p = 7$では$7\\mathcal{O}_{E^+} = \\mathfrak{p}_1 \\mathfrak{p}_2$から$7\\mathcal{O}_E = (\\mathfrak{p}_1\\mathcal{O}_E)(\\mathfrak{p}_2\\mathcal{O}_E)$と$E/\\mathbb{Q}$の素因子数を比べます。
:::

::: details 解答
1. 恒等式$T^8 - 1 = \\prod_{d \\mid 8}\\Phi_d(T) = \\bigl(\\prod_{d \\mid 4}\\Phi_d(T)\\bigr)\\Phi_8(T) = (T^4 - 1)\\Phi_8(T)$と$T^8 - 1 = (T^4 - 1)(T^4 + 1)$より、整域$\\mathbb{Z}[T]$の簡約律から$\\Phi_8(T) = T^4 + 1$である。

   <!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 §{n}.2 定理 {n}.1-->[第55章 §55.2 定理 55.1](../chapters/ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (1)より、$E = \\mathbb{Q}(e(1/8))$はCM体であり、その最大総実部分体は$E^+ = \\mathbb{Q}\\bigl(e(1/8) + e(-1/8)\\bigr)$である。ここで

   $$
   e(1/8) + e(-1/8) = 2\\cos\\frac{2\\pi}{8} = 2\\cos\\frac{\\pi}{4} = \\sqrt{2}
   $$

   が成り立つため、$E^+ = \\mathbb{Q}(\\sqrt{2})$である。したがって<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](../chapters/ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->より$\\mathcal{O}_{E^+} = \\mathbb{Z}[\\sqrt{2}]$（基本判別式$\\Delta_{E^+} = 8$）となる。

2. 定理 55.1 (2)を用いて各素数$p$に対し$8 = p^a h$（$\\gcd(p, h) = 1$）と書き、$(e, f, g)$を求める。

   - **$p = 2$**：$8 = 2^3 \\cdot 1$（$a = 3,\\ h = 1$）より、$e = \\varphi(8) = 4,\\ f = 1,\\ g = 1$（完全分岐、$2\\mathcal{O}_E = \\mathfrak{P}^4$）。
   - **$p = 3$**：$a = 0,\\ h = 8$。$3^1 \\equiv 3,\\ 3^2 = 9 \\equiv 1 \\pmod 8$ゆえ$f = \\operatorname{ord}(3) = 2$、$e = 1,\\ g = \\frac{\\varphi(8)}{2} = 2$。
   - **$p = 5$**：$a = 0,\\ h = 8$。$5^1 \\equiv 5,\\ 5^2 = 25 \\equiv 1 \\pmod 8$ゆえ$f = \\operatorname{ord}(5) = 2$、$e = 1,\\ g = 2$。
   - **$p = 7$**：$a = 0,\\ h = 8$。$7^1 \\equiv 7,\\ 7^2 = 49 \\equiv 1 \\pmod 8$ゆえ$f = \\operatorname{ord}(7) = 2$、$e = 1,\\ g = 2$。
   - **$p = 17$**：$a = 0,\\ h = 8$。$17 \\equiv 1 \\pmod 8$ゆえ$f = 1,\\ e = 1,\\ g = 4$（完全分解）。

   次にどの素数$p \\in \\mathcal{P}$も$E/\\mathbb{Q}$で不活性（$g = 1, e = 1, f = 4$）になり得ないことを示す。$p = 2$では$h = 1$ゆえ$f = 1$（かつ$e = 4$）であり不活性ではない。$p \\ge 3$（奇素数）では$8 = p^0 \\cdot 8$（$h = 8$）ゆえ定理 55.1 (2)から$f = \\operatorname{ord}_{(\\mathbb{Z}/8\\mathbb{Z})^\\times}(p)$となる。ところが$(\\mathbb{Z}/8\\mathbb{Z})^\\times = \\{\\overline{1}, \\overline{3}, \\overline{5}, \\overline{7}\\}$では$\\overline{1}^2 = \\overline{3}^2 = \\overline{5}^2 = \\overline{7}^2 = \\overline{1}$とすべての元の位数が$1$または$2$であるため、任意の奇素数$p$で$f \\le 2 < 4$（かつ$g = 4/f \\ge 2$）となる。よって$E/\\mathbb{Q}$には不活性素数が$1$つも存在しない。

   最後に$\\mathbb{Q} \\subset E^+ = \\mathbb{Q}(\\sqrt{2}) \\subset E$の$2$段階を比べる。$E^+$（$\\Delta_{E^+} = 8$）では奇素数$p$の分解は$\\chi_8(p) = \\left(\\frac{2}{p}\\right)$で決まり、平方剰余の第2補充法則（<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref--> (2)）から$\\left(\\frac{2}{3}\\right) = \\left(\\frac{2}{5}\\right) = -1$、$\\left(\\frac{2}{7}\\right) = +1$である。

   - **$p = 3$ および $p = 5$**：
     $\\chi_8(p) = -1$ゆえ、$p$はまず$E^+/\\mathbb{Q}$で**不活性**（$\\mathfrak{p} = p\\mathcal{O}_{E^+}$が素イデアル、$\\#\\kappa(\\mathfrak{p}) = p^2$）となる。

     一方$E/\\mathbb{Q}$では$p\\mathcal{O}_E = \\mathfrak{P}_1\\mathfrak{P}_2$（$\\mathfrak{P}_1 \\ne \\mathfrak{P}_2,\\ \\#\\kappa(\\mathfrak{P}_i) = p^2$）であり、$\\mathfrak{p}\\mathcal{O}_E = p\\mathcal{O}_E = \\mathfrak{P}_1\\mathfrak{P}_2$ゆえ$E/E^+$で**相対分解**する。各$i = 1, 2$で基礎体$\\kappa(\\mathfrak{p})$と拡大体$\\kappa(\\mathfrak{P}_i)$の位数がともに$p^2$で等しいため、自然な単射埋め込み$\\kappa(\\mathfrak{p}) \\hookrightarrow \\kappa(\\mathfrak{P}_i)$は全射（同型）となり、$[\\kappa(\\mathfrak{P}_i) : \\kappa(\\mathfrak{p})] = 1$である。

   - **$p = 7$**：
     $\\chi_8(7) = +1$ゆえ、$7$はまず$E^+/\\mathbb{Q}$で$7\\mathcal{O}_{E^+} = \\mathfrak{p}_1 \\mathfrak{p}_2$（$\\mathfrak{p}_1 \\ne \\mathfrak{p}_2,\\ \\#\\kappa(\\mathfrak{p}_j) = 7$）と**分解**する。<!--ref:cm-fields-inert-primes#sec-55-3|§{n}.3-->[§55.3](../chapters/ch55-cm-fields-and-inert-primes.md#sec-55-3)<!--/ref-->で確認した通り各$\\mathfrak{p}_j\\mathcal{O}_E$は$\\mathcal{O}_E$の非零真イデアルゆえ少なくとも$1$個の素因子を持ち、さらに$\\mathfrak{p}_1 + \\mathfrak{p}_2 = \\mathcal{O}_{E^+}$から$\\mathfrak{p}_1\\mathcal{O}_E + \\mathfrak{p}_2\\mathcal{O}_E = \\mathcal{O}_E$（共通素因子を持たない）となる。

     他方$E/\\mathbb{Q}$の計算より

     $$
     7\\mathcal{O}_E = (\\mathfrak{p}_1\\mathcal{O}_E)(\\mathfrak{p}_2\\mathcal{O}_E) = \\mathfrak{P}_1\\mathfrak{P}_2
     $$

     は相異なる$2$個の素イデアルの積（両者の指数は$1$）であるから、<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)の素イデアル分解の一意性より、必要なら添字を付け替えて$\\mathfrak{p}_1\\mathcal{O}_E = \\mathfrak{P}_1$および$\\mathfrak{p}_2\\mathcal{O}_E = \\mathfrak{P}_2$と各$1$個の素イデアルにならねばならない。

     したがって各$j = 1, 2$で$\\#\\kappa(\\mathfrak{P}_j) = 7^2 = (\\#\\kappa(\\mathfrak{p}_j))^2$ゆえ$[\\kappa(\\mathfrak{P}_j) : \\kappa(\\mathfrak{p}_j)] = 2$となり、$\\mathfrak{p}_1, \\mathfrak{p}_2$はともに$E/E^+$で**相対不活性**である。$\\blacksquare$
:::

---

<a id="exr-55-2"></a>
### 問題 55.2（証明・計算｜★★★）
相対不活性素イデアル上のフロベニウス作用と、虚$2$次体の不活性素数によるノルムの可除性について、次の各問に答えよ。

1. $m = 5$の円分CM拡大$E/F = \\mathbb{Q}(e(1/5))/\\mathbb{Q}(\\sqrt{5})$と$F$の素イデアル$\\mathfrak{p} = 2\\mathcal{O}_F$（$\\mathrm{N}\\mathfrak{p} = 4$）を考える（<!--ref:cm-fields-inert-primes#sec-55-2|第{n}章 §{n}.2-->[第55章 §55.2](../chapters/ch55-cm-fields-and-inert-primes.md#sec-55-2)<!--/ref-->より$\\mathcal{O}_E = \\mathbb{Z}[e(1/5)]$）。$\\mathfrak{p}$が$E/F$で相対不活性となることを確かめたうえ、剰余体$\\kappa(2\\mathcal{O}_E) = \\mathcal{O}_E/2\\mathcal{O}_E \\cong \\mathbb{F}_2[T]/(\\Phi_5(T))$上で$u := e(1/5) + 2\\mathcal{O}_E$および基礎剰余体$\\kappa(\\mathfrak{p}) \\cong \\mathbb{F}_4$の生成元$v := u + u^{-1}$に$\\overline{\\tau}_E$、$2$乗写像、$4$乗写像を施して、<!--ref:cm-fields-inert-primes#thm-55-2|第{n}章 §{n}.3 定理 {n}.2-->[第55章 §55.3 定理 55.2](../chapters/ch55-cm-fields-and-inert-primes.md#thm-55-2)<!--/ref--> (2)の$\\overline{\\tau}_E(\\overline{z}) = \\overline{z}^{\\mathrm{N}\\mathfrak{p}}$が素数$2$乗ではなく$\\mathrm{N}\\mathfrak{p} = 4$乗であることを直接検算せよ。
2. $K = \\mathbb{Q}(\\sqrt{D})$（$D < 0$は無平方整数）を虚$2$次体とし、素数$p \\in \\mathcal{P}$が$K$で不活性（$\\chi_\\Delta(p) = -1$）であるとする。このとき任意の元$z \\in \\mathcal{O}_K$に対して
   $$
   p \\mid \\mathrm{N}_{K/\\mathbb{Q}}(z) \\implies z \\in p\\mathcal{O}_K
   $$
   が成り立ち、とくに$z \\in \\mathcal{O}_K \\setminus \\{0\\}$に対して$p$-進付値$\\nu_p\\bigl(\\mathrm{N}_{K/\\mathbb{Q}}(z)\\bigr)$が常に**偶数**になることを証明せよ。さらに<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 §{n}.4 系 {n}.1-->[第54章 §54.4 系 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->の具体例$d = 9239$（$\\Delta = -9239$）に対し、素数$p = 37, 41, 43$が$\\mathbb{Q}(\\sqrt{-9239})$で分解・不活性のいずれになるかを判定せよ。

::: details ヒント
1. $\\Phi_5(T) = T^4 + T^3 + T^2 + T + 1$が$\\mathbb{F}_2[T]$で既約（根がなく$(T^2 + T + 1)^2 \\ne \\Phi_5(T)$）であることから$\\kappa(2\\mathcal{O}_E) \\cong \\mathbb{F}_{16}$を得ます。$u \\ne 1$かつ$u^5 = 1$を使って$u^{-1} = u^4$と$u^2, v^2$を比べます。
2. $z = 0$を別扱いしたうえで非零元$z \\in \\mathcal{O}_K \\setminus \\{0\\}$に対し、<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)の主イデアル$z\\mathcal{O}_K$の素イデアル分解と、<!--ref:prime-ideal-factorization#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)の$\\mathrm{N}(z\\mathcal{O}_K) = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(z)\\rvert$（虚$2$次体では$\\mathrm{N}_{K/\\mathbb{Q}}(z) \\ge 0$）を使います。$d = 9239$では$9239 \\bmod p$を求め、平方剰余の相互法則を適用します。
:::

::: details 解答
1. $F = \\mathbb{Q}(\\sqrt{5})$では$D = 5 \\equiv 5 \\pmod 8$ゆえ<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref--> (2)より$\\mathfrak{p} = 2\\mathcal{O}_F$は素イデアルであり、$\\mathrm{N}(\\mathfrak{p}) = 4$、$\\kappa(\\mathfrak{p}) \\cong \\mathbb{F}_4$である。一方$E = \\mathbb{Q}(e(1/5))$では$\\Phi_5(T) = T^4 + T^3 + T^2 + T + 1$について、$\\Phi_5(0) = 1,\\ \\Phi_5(1) = 1$（$\\mathbb{F}_2$に根なし）かつ$\\mathbb{F}_2[T]$唯一の$2$次既約式$T^2 + T + 1$の平方が$(T^2 + T + 1)^2 = T^4 + T^2 + 1 \\ne \\Phi_5(T)$ゆえ$\\overline{\\Phi}_5(T)$は$\\mathbb{F}_2[T]$で既約である（<!--ref:cm-fields-inert-primes#thm-55-1|定理 {n}.1-->[定理 55.1](../chapters/ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (2)の$2^4 \\equiv 1 \\pmod 5$とも一致）。よって<!--ref:prime-splitting-quadratic#thm-54-1|第{n}章 定理 {n}.1-->[第54章 定理 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-1)<!--/ref--> (2)より$2\\mathcal{O}_E = \\mathfrak{p}\\mathcal{O}_E$は素イデアルのまま残り（相対不活性）、$\\kappa(2\\mathcal{O}_E) = \\mathcal{O}_E/2\\mathcal{O}_E \\cong \\mathbb{F}_2[T]/(\\Phi_5(T)) \\cong \\mathbb{F}_{16}$である。

   $u := e(1/5) + 2\\mathcal{O}_E \\in \\kappa(2\\mathcal{O}_E)$とおくと$u^5 = 1$かつ$u^4 + u^3 + u^2 + u + 1 = 0$が成り立ち、$u \\ne 1$である（$1^4 + 1^3 + 1^2 + 1 + 1 = 1 \\ne 0$）。<!--ref:cm-fields-inert-primes#thm-55-1|定理 {n}.1-->[定理 55.1](../chapters/ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (1)より$\\tau_E(e(1/5)) = e(1/5)^{-1}$ゆえ、

   $$
   \\overline{\\tau}_E(u) = u^{-1} = u^4 = u^{\\mathrm{N}\\mathfrak{p}}
   $$

   となる。もし$u^2 = u^4$なら$u^2 = 1$（よって$u = u(u^2)^2 = u^5 = 1$）となって$u \\ne 1$に反するため$u^2 \\ne u^4$であり、素数$2$乗ではない。さらに$v := u + u^{-1} = u + u^4$（$\\omega_F := e(1/5) + e(-1/5) = \\frac{-1 + \\sqrt{5}}{2} \\in \\mathcal{O}_F$の剰余類）について、標数$2$で計算すると

   $$
   \\begin{aligned}
   v^2 &= (u + u^4)^2 = u^2 + u^8 = u^2 + u^3, \\\\
   v^4 &= (u^2 + u^3)^2 = u^4 + u^6 = u^4 + u = v, \\\\
   v^2 + v + 1 &= (u^2 + u^3) + (u + u^4) + 1 = 0
   \\end{aligned}
   $$

   となる。したがって$v \\in \\kappa(\\mathfrak{p}) \\cong \\mathbb{F}_4$は$v^2 \\ne v$を満たす一方、$\\overline{\\tau}_E(v) = \\overline{\\tau}_E(u + u^{-1}) = u^{-1} + u = v = v^4$と固定されており、確かに$\\overline{\\tau}_E$は$\\mathrm{Frob}_2$ではなく$\\mathrm{Frob}_{\\mathrm{N}\\mathfrak{p}} = \\mathrm{Frob}_4$として作用する。

2. 虚$2$次体$K = \\mathbb{Q}(\\sqrt{D})$（$D < 0$）では任意の$z = x + y\\sqrt{D} \\in K$（$x, y \\in \\mathbb{Q}$）に対して$\\mathrm{N}_{K/\\mathbb{Q}}(z) = x^2 - D y^2 \\ge 0$（非負）である。よって**非零元 $z \\in \\mathcal{O}_K \\setminus \\{0\\}$**に対し、<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 §{n}.3 定理 {n}.2-->[第53章 §53.3 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)の公式$\\mathrm{N}(z\\mathcal{O}_K) = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(z)\\rvert$より、主イデアル$z\\mathcal{O}_K$の絶対ノルムは$\\mathrm{N}(z\\mathcal{O}_K) = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(z)\\rvert = \\mathrm{N}_{K/\\mathbb{Q}}(z)$に等しい。

   $z \\in \\mathcal{O}_K$が$p \\mid \\mathrm{N}_{K/\\mathbb{Q}}(z)$を満たすと仮定する。$z = 0$なら$0 \\in p\\mathcal{O}_K$で明らかゆえ以下$z \\in \\mathcal{O}_K \\setminus \\{0\\}$とする。もし$z \\in \\mathcal{O}_K^\\times$なら$\\mathrm{N}(z\\mathcal{O}_K) = \\mathrm{N}(\\mathcal{O}_K) = 1$より$\\mathrm{N}_{K/\\mathbb{Q}}(z) = 1$となり$p \\mid 1$で矛盾するため、$z\\mathcal{O}_K$は非零真イデアルである。<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)と<!--ref:prime-ideal-factorization#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)より主イデアル$z\\mathcal{O}_K$の素イデアル分解$z\\mathcal{O}_K = \\mathfrak{q}_1^{b_1} \\cdots \\mathfrak{q}_s^{b_s}$（$b_j \\in \\mathbb{N}$）と$\\mathrm{N}_{K/\\mathbb{Q}}(z) = \\mathrm{N}(z\\mathcal{O}_K) = \\prod_{j=1}^s \\mathrm{N}(\\mathfrak{q}_j)^{b_j}$が成り立つ。素数$p$がこの積を割り切るため、ある$j$で$p \\mid \\mathrm{N}(\\mathfrak{q}_j)$となる。<!--ref:prime-splitting-quadratic#def-54-1|第{n}章 §{n}.2 定義 {n}.1-->[第54章 §54.2 定義 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#def-54-1)<!--/ref-->より各$\\mathrm{N}(\\mathfrak{q}_j)$はある素数$\\ell_j$のべき$\\ell_j^{f_j}$であるため$\\ell_j = p$、すなわち$\\mathfrak{q}_j$は$p$の上にある素イデアルでなければならない。ところが$p$は$K$で不活性（<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](../chapters/ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref--> (2)）ゆえ、$p$の上にある唯一の素イデアルは$\\mathfrak{p} := p\\mathcal{O}_K$のみである。したがって$\\mathfrak{q}_j = p\\mathcal{O}_K$であり、$z\\mathcal{O}_K \\subseteq p\\mathcal{O}_K$、すなわち$z \\in p\\mathcal{O}_K$が従う。

   さらに任意の$z \\in \\mathcal{O}_K \\setminus \\{0\\}$に対し、主イデアル$z\\mathcal{O}_K$の素イデアル分解（$z \\in \\mathcal{O}_K^\\times$のときは空積$\\mathcal{O}_K$）において素イデアル$p\\mathcal{O}_K$の指数を$a_0 \\in \\mathbb{Z}_{\\ge 0}$（現れないときは$0$）と書く。$p$は不活性ゆえ$p$の上にある素イデアルは$p\\mathcal{O}_K$（$\\mathrm{N}(p\\mathcal{O}_K) = p^2$）のみであり、$p\\mathcal{O}_K$以外の任意の素イデアル$\\mathfrak{q}$では$p \\nmid \\mathrm{N}(\\mathfrak{q})$となるから、上の定理 53.2 (1), (2)より$\\mathrm{N}_{K/\\mathbb{Q}}(z) = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(z)\\rvert = \\mathrm{N}(z\\mathcal{O}_K) = (p^2)^{a_0} M$（$M \\in \\mathbb{N},\\ p \\nmid M$）を得る。よって$\\nu_p\\bigl(\\mathrm{N}_{K/\\mathbb{Q}}(z)\\bigr) = 2a_0$は常に偶数である。

   最後に$d = 9239 \\equiv 7 \\pmod 8$（$\\Delta = -9239$）に対して、<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 §{n}.4 系 {n}.1-->[第54章 §54.4 系 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (1)と<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->を用いて$p = 37, 41, 43$を判定する。

   - **$p = 37$**：$9239 = 37 \\cdot 249 + 26$ゆえ$-9239 \\equiv -26 \\equiv 11 \\pmod{37}$である。$37 \\equiv 1 \\pmod 4$より

     $$
     \\begin{aligned}
     \\chi_{-9239}(37)
     &= \\left(\\frac{11}{37}\\right) \\\\
     &= \\left(\\frac{37}{11}\\right) \\\\
     &= \\left(\\frac{4}{11}\\right) = +1
     \\end{aligned}
     $$

     となり、$37$は**分解**する。
   - **$p = 41$**：$9239 = 41 \\cdot 225 + 14$ゆえ$-9239 \\equiv -14 \\equiv 27 \\pmod{41}$である。$41 \\equiv 1 \\pmod 4$および$\\left(\\frac{9}{41}\\right) = +1$より

     $$
     \\begin{aligned}
     \\chi_{-9239}(41)
     &= \\left(\\frac{27}{41}\\right) \\\\
     &= \\left(\\frac{3}{41}\\right) \\\\
     &= \\left(\\frac{41}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1
     \\end{aligned}
     $$

     となり、$41$は**不活性**である。
   - **$p = 43$**：$9239 = 43 \\cdot 214 + 37$ゆえ$-9239 \\equiv -37 \\equiv 6 \\pmod{43}$である。$43 \\equiv 3 \\pmod 8$より$\\left(\\frac{2}{43}\\right) = -1$、かつ$43 \\equiv 3 \\pmod 4$より$\\left(\\frac{3}{43}\\right) = -\\left(\\frac{43}{3}\\right) = -\\left(\\frac{1}{3}\\right) = -1$であるから、

     $$
     \\begin{aligned}
     \\chi_{-9239}(43)
     &= \\left(\\frac{2}{43}\\right)\\left(\\frac{3}{43}\\right) \\\\
     &= (-1)(-1) = +1
     \\end{aligned}
     $$

     となり、$43$は**分解**する。$\\blacksquare$
:::
`,t={};export{t as figures,a as rawExerciseMarkdown,$ as rawMarkdown};
