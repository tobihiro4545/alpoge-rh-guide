const $=`# 巻末補遺 初等的定義から専門書の標準的定義への架け橋

関数の値をたった一点だけ書き換えても、リーマン積分の値は変わらない。それなら、自然数の各点に重みを載せるアーベルの部分和分では何が起きるのだろうか。また、有限体の上の代数曲線で「一点」と見えていた場所は、基礎体を拡大したときにも一点のまま留まるのだろうか。

本書の本編（<!--ch:preface..epilogue-->[第1章](./ch01-preface.md)〜[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）では、大学初年次の微積分・線形代数・集合と位相を出発点とし、外部文献の結果を入力として用いる箇所でも出典・仮定・適用範囲を明示した上で証明を進めている。そのため、本編のどの証明も本補遺の一般理論を後から前提とはせず、補遺なしで通読できる。

一方で、本編で用いる道具立ては専門書で使われる標準的な定義と表裏一体をなしている。本補遺は全体を通読する必要はなく、何を知りたいかに応じて次の5つの節を個別に引ける。

- **<!--ref:appendix#sec-A-1|§{n}.1-->[§A.1](#sec-A-1)<!--/ref-->　極限を先にとるとなぜ積分できなくなることがあるか、極限と積分はいつ交換できるか**
  <!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->・<!--ch:improper-integrals-fubini..fourier-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->・<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->から、積分の順序交換や、滑らかな関数の変換を二乗積分できる関数全体へ延ばす仕組みを確かめたいときに引く。末尾で一度使う<!--ref:appendix#thm-A-2|定理 {n}.2-->[定理 A.2](#thm-A-2)<!--/ref--> (2)の証明も、<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->や<!--ref:appendix#sec-A-2|§{n}.2-->[§A.2](#sec-A-2)<!--/ref-->の他の箇所を前提にせず単独で追える。
- **<!--ref:appendix#sec-A-2|§{n}.2-->[§A.2](#sec-A-2)<!--/ref-->　一点の値を変えたら和は変わるか、階段の跳びをどう積分で扱うか**
  <!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->の部分和分、<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->の階段の微分、<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->の非負の級数と積分の統一を知りたいときに引く。補遺の中では、大きさ$0$の集合と積分を定める<!--ref:appendix#def-A-1|定義 {n}.1-->[定義 A.1](#def-A-1)<!--/ref-->を先に参照する。
- **<!--ref:appendix#sec-A-3|§{n}.3-->[§A.3](#sec-A-3)<!--/ref-->　体を広げると曲線の一点はいくつに分かれ、点の個数はどう行列の跡になるか**
  <!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->の二枚の座標チャートの貼り合わせ、閉点と拡大体上の有理点の数の関係、固有値の絶対値評価を一般の定式化と見比べたいときに引く。
- **<!--ref:appendix#sec-A-4|§{n}.4-->[§A.4](#sec-A-4)<!--/ref-->　素数ごとの割り切れ方と複素平面の向きをどう一組に束ね、生成元に依らない指標にするか**
  <!--ch:prime-ideal-factorization-->[第53章](./ch53-ideals-and-prime-ideal-factorization.md)<!--/ch-->・<!--ch:dedekind-hecke..hecke-l-functions-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->から、数体の同じ$0$でない数について各素点での正規化した大きさをすべて掛けると$1$になる仕組みや、無限側の指数が逆符号になる理由を確かめたいときに引く。
- **<!--ref:appendix#sec-A-5|§{n}.5-->[§A.5](#sec-A-5)<!--/ref-->　有限個の格子類の上の重み付き和が、どう群全体の関数や変換の核に対応するのか**
  <!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->・<!--ch:theta-kernels-seesaw..seesaw-theta-chains-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->・<!--ch:doubling-rallis-->[第76章](./ch76-doubling-method-and-rallis-formula.md)<!--/ch-->から、有限集合$X_K$上の関数を群全体へ引き上げる条件や、半分次元の部分空間だけで和をとる理由を知りたいときに引く。補遺の中では、先に<!--ref:appendix#def-A-2|定義 {n}.2-->[定義 A.2](#def-A-2)<!--/ref-->を参照する。<!--ex:appendix#exr-A-4|問題 {n}.4-->[問題 A.4](../exercises/ex-appendix.md#exr-A-4)<!--/ex-->は<!--ref:appendix#sec-A-4|§{n}.4-->[§A.4](#sec-A-4)<!--/ref-->と本節の二節分の検算を兼ねる。

---

<a id="sec-A-1"></a>
## §A.1 広義リーマン積分からルベーグ積分・$L^2(\\mathbb{R})$への架け橋

::: prereq
### パラメータ積分の正則性と区分的連続関数 | <!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->・<!--ref:improper-integrals-fubini#def-18-1|第{n}章 定義 {n}.1-->[第18章 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->
コンパクト一様収束する広義パラメータ積分の正則性、および局所区分的連続関数族$\\mathrm{PC}_{\\mathrm{loc}}(I)$の定義。

### 広義リーマン積分の極限交換と順序交換 | <!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->・<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->
$\\mathrm{PC}_{\\mathrm{loc}}(I)$上の優収束定理と積分の順序交換定理の条件および結論。

### シュワルツ空間上のフーリエ反転とプランシュレル等式 | <!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->・<!--ref:fourier#thm-20-2|定理 {n}.2-->[定理 20.2](./ch20-fourier-transform-and-inversion.md#thm-20-2)<!--/ref-->
$\\mathcal{S}(\\mathbb{R})$上の自己同型写像としてのフーリエ変換（核$e(-x\\xi)$）と等長性。

### コンパクト台軟化子による平滑化 | <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->
対称軟化子$\\rho_\\varepsilon \\in C_c^\\infty(\\mathbb{R})$による平滑化（エルミート内積は第1変数反線形・第2変数線形の規約をとる）。
:::

### リーマン積分の二つの破綻——各点極限での可積分性の破綻と$L^2$ノルムの非完備性

<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->（<!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->）および<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->では、右へ逃げる箱$\\mathbf{1}_{[n, n+1]}$や横に広がるテント$n^{-1}\\max(0, 1 - \\lvert x\\rvert/n)$のように無限区間で面積が逃げ出す反例を踏まえ、関数族$\\mathrm{PC}_{\\mathrm{loc}}(I)$と局所一様尾部評価を組み合わせることで広義リーマン積分のもとでの極限交換と順序交換を正当化した。古典的なリーマン積分・関数列の一様収束・距離空間の完備化自体は**ウォルター・ルーディン**（Walter Rudin）の教科書[\`[Rud76]\`](../references/bibliography.md#bib-rud76)（*Principles of Mathematical Analysis* 第3版、Chapter 6 および Chapter 7）の枠組みに属するが、なぜあれほど細心の制約が必要だったのか、また有界区間$[0, 1]$の上ですらリーマン積分がどこで破綻するのかを、二つの異なる反例で切り分けよう。

第一の破綻は**有界な関数列の各点極限**で起こる。$[0, 1] \\cap \\mathbb{Q} = \\{q_1, q_2, \\dots\\}$と番号付けし、最初の$n$個だけに値$1$をとる指示関数$f_n := \\mathbf{1}_{\\{q_1, \\dots, q_n\\}}$を定める。

各$f_n$は$0 \\le f_n \\le 1$であり、不連続点が有限個しかないためリーマン可積分で$\\int_0^1 f_n(x)\\,dx = 0$を満たす。しかし単調増加な各点極限$f(x) := \\lim_{n \\to \\infty} f_n(x) = \\mathbf{1}_{\\mathbb{Q} \\cap [0, 1]}(x)$は、任意の正の長さの閉区間に有理数と無理数の両方を含むため、どの分割をとっても上和が$1$、下和が$0$となってリーマン可積分ではない。

ここで見落としてはならない点がある。二乗平均の指標$\\lVert h\\rVert_2 := \\bigl(\\int_0^1 \\lvert h(x)\\rvert^2\\,dx\\bigr)^{1/2}$は、点ごとのリーマン可積分関数上では半ノルム（$f_n \\ne 0$でも$\\lVert f_n\\rVert_2 = 0$となり得る）にとどまり、連続関数空間$C([0, 1])$上ではノルムを定める。この半ノルムで測ると各$n$について$\\int_0^1 \\lvert f_n(x) - 0\\rvert^2\\,dx = 0$であるため、列$\\{f_n\\}$と定数関数$0 \\in C([0, 1])$の二乗平均差は$0$である。したがって有理数指示関数の例は各点極限が存在しながらリーマン可積分性が壊れる例ではあっても、距離空間の完備性の反例ではない<!--mn:mn-A-1-->。

::: margin mn-A-1 | 二つの反例の区別 | 距離空間の完備性の反例ではない
有理数指示関数の列はすべての点で極限が存在するもののリーマン可積分性が壊れる例であり、点ごとの関数上の半ノルム$\\lVert\\cdot\\rVert_2$では定数関数$0$との差が$0$になります。$\\lVert\\cdot\\rVert_2$がノルムとなる連続関数空間$C([0, 1])$の非完備性を示すには、下の連続折れ線列のように極限が連続関数で表せない例が必要です。
:::

第二の破綻が**$C([0, 1])$の$L^2$ノルムにおける非完備性**である。整数$n \\ge 3$に対し、連続な折れ線関数$g_n \\in C([0, 1])$を

$$
g_n(x) := \\begin{cases}
1 & \\bigl(0 \\le x \\le \\frac{1}{2} - \\frac{1}{n}\\bigr), \\\\
1 - n\\!\\left(x - \\frac{1}{2} + \\frac{1}{n}\\right) & \\bigl(\\frac{1}{2} - \\frac{1}{n} \\le x \\le \\frac{1}{2}\\bigr), \\\\
0 & \\bigl(\\frac{1}{2} \\le x \\le 1\\bigr)
\\end{cases}
$$

と定め、目標の関数を半開区間の指示関数$\\varphi := \\mathbf{1}_{[0, 1/2)}$とおく。すると誤差の絶対値$\\lvert g_n(x) - \\varphi(x)\\rvert$は区間$[\\frac{1}{2} - \\frac{1}{n}, \\frac{1}{2})$上で$0$から$1$へ直線的に増え、$x = \\frac{1}{2}$（およびその外側）では$0$となるため、

$$
\\int_0^1 \\lvert g_n(x) - \\varphi(x)\\rvert^2\\,dx = \\int_{1/2 - 1/n}^{1/2} n^2\\!\\left(x - \\frac{1}{2} + \\frac{1}{n}\\right)^2 dx = \\frac{1}{3n}
$$

となり、三角不等式から$\\lVert g_n - g_m\\rVert_2 \\le (3n)^{-1/2} + (3m)^{-1/2} \\to 0$（$n, m \\to \\infty$）が従い、$\\{g_n\\}$はコーシー列をなす。もしある連続関数$g \\in C([0, 1])$へ$\\lVert g_n - g\\rVert_2 \\to 0$で収束すれば、$[0, \\frac{1}{2})$上では$g(x) = 1$、$(\\frac{1}{2}, 1]$上では$g(x) = 0$が強制されて$x = \\frac{1}{2}$の連続性に反するため、連続な代表元は存在しない（手計算の詳細は<!--ex:appendix#exr-A-1|問題 {n}.1-->[問題 A.1](../exercises/ex-appendix.md#exr-A-1)<!--/ex--> (1)で確かめる）。

### ルベーグ測度・可測関数と$L^1_{\\mathrm{loc}}$・$L^2$空間

これらの極限操作に耐える関数空間を作るには、定義域を細かい区間ではなく「可算加法的な測度が定まる集合族」で測り、面積$0$の集合上の違いを同一視する必要がある。**テレンス・タオ**（Terence Tao）の教科書[\`[Tao11]\`](../references/bibliography.md#bib-tao11)（§1.4）および**ジョン・ハンター**（John K. Hunter）の講義録[\`[HunMT]\`](../references/bibliography.md#bib-hunmt)（§3–§5）に沿った標準的定義を整理しよう。

<a id="def-A-1"></a>
> **定義 A.1（ボレル集合・ルベーグ積分・零集合と$L^1_{\\mathrm{loc}}, L^2$空間）**
> 1. **完全加法的な測度とボレル・ルベーグ測度**
>    集合$X$の部分集合族$\\mathcal{M}$が空集合を含み、補集合と可算合併について閉じているとき$\\mathcal{M}$を**$\\sigma$-加法族**という。写像$\\mu\\colon \\mathcal{M} \\to [0, \\infty]$が$\\mu(\\varnothing) = 0$および互いに素な可算族$\\{E_k\\}_{k=1}^\\infty \\subset \\mathcal{M}$に対する**完全加法性**$\\mu\\bigl(\\bigsqcup_{k=1}^\\infty E_k\\bigr) = \\sum_{k=1}^\\infty \\mu(E_k)$を満たすとき、$\\mu$を**測度**という。$\\mathbb{R}$の開集合すべてを含む最小の$\\sigma$-加法族を**ボレル$\\sigma$-加法族**$\\mathcal{B}(\\mathbb{R})$といい、すべての閉区間$[a, b]$に対して$m([a, b]) = b - a$を満たす$\\mathcal{B}(\\mathbb{R})$上の一意のボレル測度を、その零集合の任意の部分集合も可測集合（測度$0$）に加えた完備化$\\sigma$-加法族$\\mathcal{L}(\\mathbb{R})$へ拡張した完備化測度を**ルベーグ測度**$m$という。
>
> 2. **可測関数と単関数からの積分**
>    開区間$I \\subseteq \\mathbb{R}$上の関数$f\\colon I \\to \\mathbb{C}$は、任意の開集合$U \\subseteq \\mathbb{C}$の逆像$f^{-1}(U)$が$I$のボレル集合に属するとき**ボレル可測**、完備化後のルベーグ可測集合に属するとき**ルベーグ可測**という（以下、単関数や$L^p$空間ではルベーグ可測関数を扱う）。有限個のルベーグ可測集合$E_j \\subseteq I$の指示関数の非負線形結合である**単関数**$s = \\sum_{j=1}^N c_j \\mathbf{1}_{E_j}$（$c_j \\ge 0$）に対し、規約$0 \\cdot \\infty = 0$のもとで$\\int_I s\\,dm := \\sum_{j=1}^N c_j m(E_j) \\in [0, \\infty]$と定め、非負ルベーグ可測関数$u\\colon I \\to [0, \\infty]$の積分を
>
>    $$
>    \\int_I u\\,dm := \\sup\\!\\left\\{\\int_I s\\,dm : 0 \\le s \\le u,\\ s\\text{は単関数}\\right\\} \\in [0, \\infty]
>    $$
>
>    と定義する。一般の複素可測関数$f = (u_1^+ - u_1^-) + i(u_2^+ - u_2^-)$（$u_\\alpha^\\pm \\ge 0$は実部・虚部の正負部分）については、$\\int_I \\lvert f\\rvert\\,dm < \\infty$のとき**ルベーグ可積分**といい、$\\int_I f(x)\\,dx := \\int_I f\\,dm := \\int_I u_1^+\\,dm - \\int_I u_1^-\\,dm + i\\bigl(\\int_I u_2^+\\,dm - \\int_I u_2^-\\,dm\\bigr)$と定める。
>
> 3. **零集合・ほとんど至る所と関数空間$L^1_{\\mathrm{loc}}, L^1, L^2$**
>    $m(Z) = 0$を満たす可測集合$Z$を**零集合**といい、ある零集合の外側全体で成り立つ性質を**ほとんど至る所**（almost everywhere、**a.e.**と略記）成り立つという。$I$のすべてのコンパクト部分区間$K \\subset I$に対して$\\int_K \\lvert f(x)\\rvert\\,dx < \\infty$を満たす可測関数の同値類（a.e.で一致する関数を同一視する）の空間を$L^1_{\\mathrm{loc}}(I)$、$\\int_I \\lvert f(x)\\rvert\\,dx < \\infty$の空間を$L^1(I)$（ノルム$\\lVert f\\rVert_1 := \\int_I \\lvert f(x)\\rvert\\,dx$）、そして$\\int_{\\mathbb{R}} \\lvert f(x)\\rvert^2\\,dx < \\infty$の空間を$L^2(\\mathbb{R})$と定める。<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の規約に合わせ、$L^2(\\mathbb{R})$には第1変数反線形・第2変数線形の内積
>
>    $$
>    \\begin{aligned}
>    \\langle f, g\\rangle_{L^2} &:= \\int_{\\mathbb{R}} \\overline{f(x)}\\,g(x)\\,dx, \\\\
>    \\lVert f\\rVert_2 &:= \\langle f, f\\rangle_{L^2}^{1/2}
>    \\end{aligned}
>    $$
>
>    を入れる。

完全加法性から、可算集合$\\mathbb{Q} \\cap [0, 1] = \\bigsqcup_{k=1}^\\infty \\{q_k\\}$は$m(\\mathbb{Q} \\cap [0, 1]) = \\sum_{k=1}^\\infty 0 = 0$の零集合であり、冒頭の極限関数$\\mathbf{1}_{\\mathbb{Q} \\cap [0, 1]}$は$0$とa.e.で一致して積分値$0$を持つ。また[\`[HunMT]\`](../references/bibliography.md#bib-hunmt)（定理 7.10）のリース＝フィッシャーの定理によれば、ノルム空間$L^1(I)$および$L^2(\\mathbb{R})$は**完備**（任意のコーシー列が空間内に収束先を持つ）であり、とくに$L^2(\\mathbb{R})$はヒルベルト空間をなす。さきの折れ線列$\\{g_n\\}$は$C([0, 1])$の中には収束先を持たなかったが、完備化である$L^2([0, 1])$の中では明確な極限$\\mathbf{1}_{[0, 1/2)}$を得る。

### 区分的連続関数・優収束・トネリとフビニの比較

<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->と<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->で用いた区分的連続関数の広義リーマン積分が、定義A.1のルベーグ積分とどこで一致し、どこから一般理論が真に強くなるかを比較しよう。

まず任意の$f \\in \\mathrm{PC}_{\\mathrm{loc}}(I)$（<!--ref:improper-integrals-fubini#def-18-1|第{n}章 定義 {n}.1-->[第18章 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->）は、任意のコンパクト区間$[c, d] \\subset I$上で有限個の点を除き連続かつ有界であるからボレル可測（したがってルベーグ可測）であり、$\\int_c^d \\lvert f(x)\\rvert\\,dx < \\infty$ゆえ$L^1_{\\mathrm{loc}}(I)$に属する。有界閉区間上の非負リーマン可積分関数がルベーグ可積分で両者の積分値が一致すること（[\`[Tao11]\`](../references/bibliography.md#bib-tao11) Exercise 1.3.17；一般の複素値関数には実部・虚部の正負部分$u_\\alpha^\\pm$へ適用する。[\`[HunMT]\`](../references/bibliography.md#bib-hunmt) 定理 4.28 も参照）を用いれば、任意のコンパクト区間上でリーマン積分とルベーグ積分は等しい。

開区間$I = (a, b)$（$-\\infty \\le a < b \\le +\\infty$）全体へ広げるときは、$[a_k, b_k] \\uparrow (a, b)$となる増大閉区間列をとる。単調収束定理（[\`[HunMT]\`](../references/bibliography.md#bib-hunmt) 定理 4.6）を$\\lvert f\\rvert\\mathbf{1}_{[a_k, b_k]}$および実部・虚部の各成分$u_\\alpha^\\pm \\mathbf{1}_{[a_k, b_k]}$に適用すると、広義リーマン積分が**絶対収束**すること（$\\int_a^b \\lvert f(x)\\rvert\\,dx < \\infty$）と$f \\in L^1(I)$とは同値であり、そのとき両者の積分値も一致する。

これに対し、$\\int_1^\\infty \\frac{\\sin x}{x}\\,dx$のように符号の打ち消し合いによってのみ極限が存在する**条件収束**の広義リーマン積分は、正の部分の積分と負の部分の積分がいずれも$+\\infty$になるため$L^1((1, \\infty))$には属さない（<!--ex:appendix#exr-A-1|問題 {n}.1-->[問題 A.1](../exercises/ex-appendix.md#exr-A-1)<!--/ex--> (2)）。ルベーグ積分が「絶対可積分」を基礎に置くのは、和の順序交換や零集合の無視によって値が変わらないようにするためである。

次に極限操作を<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->および<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->と比べてみよう。定理18.1(1)ではリーマン可積分性を保つために「各コンパクト区間で共通の有限例外集合を除く一様収束」「$\\mathrm{PC}_{\\mathrm{loc}}$の可積分優関数」「極限関数も$\\mathrm{PC}_{\\mathrm{loc}}(I)$」という3つの制約を課したが、仮に各$f_n$の有限個の不連続点集合$S_n$が$n$とともに変わっても、その可算合併$\\bigcup_{n=1}^\\infty S_n$はルベーグ零集合に収まる。したがって[\`[HunMT]\`](../references/bibliography.md#bib-hunmt)（定理 4.24）の**ルベーグの優収束定理**では、可測関数列がa.e.各点収束$f_n(x) \\to f(x)$し、かつ可積分優関数$\\lvert f_n(x)\\rvert \\le G(x) \\in L^1(I)$に支配されていれば、極限$f \\in L^1(I)$の可積分性と$\\lim_{n \\to \\infty}\\int_I f_n(x)\\,dx = \\int_I f(x)\\,dx$が直ちに従う（同様に<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->のパラメータ積分もa.e.正則性と局所一様可積分優関数に拡張される）。

積分の順序交換も対比が明瞭である。定理18.2では固定した局所有限格子・両向きの局所一様尾部支配・片側の反復絶対積分有限性を仮定し、その見返りとして**すべての点**で内積分が確定した。これに対し完備な$\\sigma$-有限測度空間とその完備化直積測度上の**トネリの定理**（[\`[Tao11]\`](../references/bibliography.md#bib-tao11) 定理 1.7.18）は非負直積可測関数$F \\ge 0$に対して値$+\\infty$を許容したまま無条件にほとんどすべての切片の可測性と順序交換を保証し、同じ設定での**フビニの定理**（[\`[Tao11]\`](../references/bibliography.md#bib-tao11) 定理 1.7.21；ユークリッド空間上のルベーグ測度版は[\`[HunMT]\`](../references/bibliography.md#bib-hunmt) 定理 5.21、完備化前の一般$\\sigma$-有限直積空間におけるフビニの定理は同 定理 5.18）は直積可積分性$F \\in L^1(X \\times Y)$（まず$\\lvert F\\rvert$にトネリを適用して片側の反復積分有限性を確かめればよい）のもとで、**ほとんどすべての切片**で内積分が存在して順序交換が成り立つと主張する。一般のフビニの定理では零集合上の切片で内積分が発散する余地を残す点が、すべての点での内積分を保証した<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->の定式化との相違点である。

### $\\mathcal{S}(\\mathbb{R})$の稠密性とフーリエ＝プランシュレル変換のユニタリ拡張

<!--ch:improper-schwartz-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->のガウス関数を軸に、<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->および<!--ref:fourier#thm-20-2|定理 {n}.2-->[定理 20.2](./ch20-fourier-transform-and-inversion.md#thm-20-2)<!--/ref-->では、シュワルツ空間$\\mathcal{S}(\\mathbb{R})$上のフーリエ変換の反転公式とプランシュレル等式を証明した。そこで用いた周波数変数$y$を専門書の慣習に合わせて$\\xi$と記すと、$\\mathcal{F}_0 f(\\xi) := \\widehat{f}(\\xi) := \\int_{\\mathbb{R}} f(x)e(-x\\xi)\\,dx$（$e(t) = e^{2\\pi it}$）は前者の定理により$\\mathcal{S}(\\mathbb{R})$上の全単射線形写像であり、後者の定理により$\\int_{\\mathbb{R}} \\widehat{f}(\\xi)\\overline{\\widehat{g}(\\xi)}\\,d\\xi = \\int_{\\mathbb{R}} f(x)\\overline{g(x)}\\,dx$を満たす。定義A.1の第1変数反線形内積に合わせると、この等式で$f$と$g$の役割を入れ替えることで

$$
\\begin{aligned}
\\langle \\mathcal{F}_0 f, \\mathcal{F}_0 g\\rangle_{L^2}
&= \\int_{\\mathbb{R}} \\overline{\\widehat{f}(\\xi)}\\,\\widehat{g}(\\xi)\\,d\\xi \\\\
&= \\int_{\\mathbb{R}} \\overline{f(x)}\\,g(x)\\,dx = \\langle f, g\\rangle_{L^2} \\qquad \\bigl(f, g \\in \\mathcal{S}(\\mathbb{R})\\bigr)
\\end{aligned}
$$

となる。$\\mathcal{F}_0$を$L^2(\\mathbb{R})$全体へ延ばすための最初の鍵は、$\\mathcal{S}(\\mathbb{R})$が$L^2(\\mathbb{R})$の中で**稠密**（任意の$f \\in L^2(\\mathbb{R})$と$\\varepsilon > 0$に対し$\\lVert f - \\varphi\\rVert_2 < \\varepsilon$となる$\\varphi \\in \\mathcal{S}(\\mathbb{R})$が存在する）であることを手計算の近似手続きで確かめることである。

任意の$f \\in L^2(\\mathbb{R})$に対し、次の3段階で$\\mathcal{S}(\\mathbb{R})$の元へ近似できる。

1. **区間と高さでの切断**：正数$R, M > 0$に対し$f_{R, M}(x) := f(x)\\mathbf{1}_{[-R, R]}(x)\\mathbf{1}_{\\{\\lvert f\\rvert \\le M\\}}(x)$とおくと、$\\lvert f(x) - f_{R, M}(x)\\rvert^2 \\le \\lvert f(x)\\rvert^2 \\in L^1(\\mathbb{R})$かつ各点で$R, M \\to \\infty$とともに$0$へ収束するため、優収束定理（[\`[HunMT]\`](../references/bibliography.md#bib-hunmt) 定理 4.24）により$\\lVert f - f_{R, M}\\rVert_2 \\to 0$となる。
2. **有界関数$f_{R, M}$の$C_c(\\mathbb{R})$による$L^2$近似**：$f_{R, M}$は台が$[-R, R]$に含まれ有界ゆえ$L^1(\\mathbb{R})$にも属する。コンパクト台連続関数空間$C_c(\\mathbb{R})$の$L^1(\\mathbb{R})$における稠密性（[\`[HunMT]\`](../references/bibliography.md#bib-hunmt) 定理 4.27）により、任意の$\\eta > 0$に対して$\\lVert f_{R, M} - g\\rVert_1 < \\eta$なる$g \\in C_c(\\mathbb{R})$がとれる。ここで$g(x)$の値を半径$M$の閉円板$\\overline{D(0, M)}$へ動径射影して$g_M(x) := g(x)$（$\\lvert g(x)\\rvert \\le M$のとき）、$g_M(x) := M g(x)/\\lvert g(x)\\rvert$（$\\lvert g(x)\\rvert > M$のとき）と定めると、$g_M \\in C_c(\\mathbb{R})$である。$\\lvert z\\rvert \\le M < r$および$\\lvert u\\rvert = 1$に対して$\\lvert ru - z\\rvert^2 - \\lvert Mu - z\\rvert^2 = (r - M)(r + M - 2\\operatorname{Re}(\\overline{u}z)) \\ge (r - M)^2 > 0$が成り立つから、各点$x$で$\\lvert f_{R, M}(x) - g_M(x)\\rvert \\le \\lvert f_{R, M}(x) - g(x)\\rvert$かつ$\\lvert f_{R, M}(x) - g_M(x)\\rvert \\le 2M$が従い、二乗誤差は

$$
\\int_{\\mathbb{R}} \\lvert f_{R, M}(x) - g_M(x)\\rvert^2\\,dx \\le 2M \\int_{\\mathbb{R}} \\lvert f_{R, M}(x) - g(x)\\rvert\\,dx < 2M\\eta
$$

と抑えられる。

3. **軟化子による$C_c^\\infty(\\mathbb{R})$への平滑化**：<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->の対称軟化子$\\rho_\\delta \\in C_c^\\infty(\\mathbb{R})$（台は$[-\\delta, \\delta]$、$0 < \\delta \\le 1$）を$g_M$に畳み込むと、$g_M \\star \\rho_\\delta \\in C_c^\\infty(\\mathbb{R}) \\subset \\mathcal{S}(\\mathbb{R})$は共通のコンパクト台に支えられ$\\delta \\to 0^+$で$g_M$に一様収束するから、$\\lVert g_M - g_M \\star \\rho_\\delta\\rVert_2 \\to 0$を得る。

以上の稠密性と$L^2(\\mathbb{R})$の完備性を組み合わせると、$\\mathcal{S}(\\mathbb{R})$上のフーリエ変換は$L^2(\\mathbb{R})$全体のユニタリ作用素へただ一通りに延長される（プランシュレルの定理）。証明を完成させよう。

<a id="thm-A-1"></a>
> **定理 A.1（稠密部分空間上の全単射等長写像のユニタリ拡張とプランシュレル変換）**
> 定義A.1のヒルベルト空間$L^2(\\mathbb{R})$とその稠密な線形部分空間$\\mathcal{S}(\\mathbb{R})$に対し、<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->・<!--ref:fourier#thm-20-2|定理 {n}.2-->[定理 20.2](./ch20-fourier-transform-and-inversion.md#thm-20-2)<!--/ref-->のフーリエ変換$\\mathcal{F}_0\\colon \\mathcal{S}(\\mathbb{R}) \\to \\mathcal{S}(\\mathbb{R})$は、次の性質をすべて満たす全単射線形写像$\\mathcal{F}\\colon L^2(\\mathbb{R}) \\to L^2(\\mathbb{R})$へ一意的に連続拡張される。
>
> 1. すべての$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対して$\\mathcal{F}\\varphi = \\mathcal{F}_0\\varphi$が成り立つ。
> 2. すべての$f, g \\in L^2(\\mathbb{R})$に対してユニタリ等式
>
>    $$
>    \\begin{aligned}
>    \\langle \\mathcal{F}f, \\mathcal{F}g\\rangle_{L^2} &= \\langle f, g\\rangle_{L^2}, \\\\
>    \\lVert\\mathcal{F}f\\rVert_2 &= \\lVert f\\rVert_2
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 3. 逆写像$\\mathcal{F}^{-1}\\colon L^2(\\mathbb{R}) \\to L^2(\\mathbb{R})$は$\\mathcal{S}(\\mathbb{R})$上の逆フーリエ変換$\\mathcal{F}_0^{-1}$の連続拡張に一致し、とくに$f \\in L^1(\\mathbb{R}) \\cap L^2(\\mathbb{R})$ではa.e.の$\\xi \\in \\mathbb{R}$で$\\mathcal{F}f(\\xi) = \\int_{\\mathbb{R}} f(x)e(-x\\xi)\\,dx$に等しい。

**証明.** まず$f \\in L^2(\\mathbb{R})$の近似列から極限を一意に定め、線形性と等長性を確立する。$\\mathcal{S}(\\mathbb{R})$の稠密性から$\\lVert \\varphi_n - f\\rVert_2 \\to 0$となる列$\\{\\varphi_n\\}_{n=1}^\\infty \\subset \\mathcal{S}(\\mathbb{R})$をとる。$\\mathcal{F}_0$の線形等長性から$\\lVert\\mathcal{F}_0\\varphi_n - \\mathcal{F}_0\\varphi_m\\rVert_2 = \\lVert\\varphi_n - \\varphi_m\\rVert_2 \\to 0$（$n, m \\to \\infty$）となるため$\\{\\mathcal{F}_0\\varphi_n\\}$は$L^2(\\mathbb{R})$のコーシー列であり、[\`[HunMT]\`](../references/bibliography.md#bib-hunmt)（定理 7.10）の完備性によって極限$F \\in L^2(\\mathbb{R})$が一意に定まる。

同じ$f$に対する別の近似列$\\{\\widetilde{\\varphi}_n\\} \\subset \\mathcal{S}(\\mathbb{R})$が$\\lVert\\widetilde{\\varphi}_n - f\\rVert_2 \\to 0$を満たせば、$\\lVert\\mathcal{F}_0\\varphi_n - \\mathcal{F}_0\\widetilde{\\varphi}_n\\rVert_2 = \\lVert\\varphi_n - \\widetilde{\\varphi}_n\\rVert_2 \\to 0$より極限は列の選び方に依らない。そこで$\\mathcal{F}f := F$と定義すれば、$f = \\varphi \\in \\mathcal{S}(\\mathbb{R})$には定数近似列$\\varphi_n \\equiv \\varphi$がとれて(1)が従う。また任意の$g \\in L^2(\\mathbb{R})$を近似する列$\\{\\psi_n\\} \\subset \\mathcal{S}(\\mathbb{R})$（$\\lVert\\psi_n - g\\rVert_2 \\to 0$）をとって$\\alpha\\varphi_n + \\beta\\psi_n \\to \\alpha f + \\beta g$に極限をとることで$\\mathcal{F}$の線形性と$\\lVert\\mathcal{F}f\\rVert_2 = \\lim_{n \\to \\infty}\\lVert\\mathcal{F}_0\\varphi_n\\rVert_2 = \\lim_{n \\to \\infty}\\lVert\\varphi_n\\rVert_2 = \\lVert f\\rVert_2$（よって$\\mathcal{F}$の連続性と一意性、さらに単射性）を得る。

次に内積の保存と全単射性（ユニタリ性）を導く。偏極恒等式$\\langle u, v\\rangle_{L^2} = \\frac{1}{4}\\sum_{k=0}^3 (-i)^k \\lVert u + i^k v\\rVert_2^2$に$\\mathcal{F}$の線形等長性を代入すれば$\\langle \\mathcal{F}f, \\mathcal{F}g\\rangle_{L^2} = \\langle f, g\\rangle_{L^2}$となり(2)が成り立つ。さらに$\\mathcal{F}_0^{-1}\\colon \\mathcal{S}(\\mathbb{R}) \\to \\mathcal{S}(\\mathbb{R})$も全単射線形等長写像（$\\langle \\mathcal{F}_0^{-1}\\varphi, \\mathcal{F}_0^{-1}\\psi\\rangle_{L^2} = \\langle \\varphi, \\psi\\rangle_{L^2}$）であるから、まったく同じ構成で一意の連続線形等長写像$\\mathcal{G}\\colon L^2(\\mathbb{R}) \\to L^2(\\mathbb{R})$へ延びる。

合成$\\mathcal{G}\\circ\\mathcal{F}$および$\\mathcal{F}\\circ\\mathcal{G}$は$L^2(\\mathbb{R})$上の連続写像であって稠密部分空間$\\mathcal{S}(\\mathbb{R})$上で恒等写像に一致するから、$L^2(\\mathbb{R})$全体で$\\mathcal{G}\\circ\\mathcal{F} = \\mathcal{F}\\circ\\mathcal{G} = \\operatorname{id}_{L^2(\\mathbb{R})}$となり、$\\mathcal{F}$の全単射性と$\\mathcal{F}^{-1} = \\mathcal{G}$が示された。最後に$L^1(\\mathbb{R}) \\cap L^2(\\mathbb{R})$上の積分表示を確かめる。$f \\in L^1(\\mathbb{R}) \\cap L^2(\\mathbb{R})$のとき、任意の$\\psi \\in \\mathcal{S}(\\mathbb{R})$との対に対し、$f \\in L^1(\\mathbb{R})$と$\\psi \\in L^1(\\mathbb{R}) \\cap L^\\infty(\\mathbb{R})$ゆえ$(x, \\xi) \\mapsto \\overline{f(x)}e(x\\xi)\\psi(\\xi)$は$L^1(\\mathbb{R}^2)$に属し、フビニの定理（[\`[HunMT]\`](../references/bibliography.md#bib-hunmt) 定理 5.21）と(2)より

$$
\\int_{\\mathbb{R}} \\overline{\\mathcal{F}f(\\xi)}\\,\\psi(\\xi)\\,d\\xi = \\langle \\mathcal{F}f, \\psi\\rangle_{L^2} = \\langle f, \\mathcal{F}_0^{-1}\\psi\\rangle_{L^2} = \\int_{\\mathbb{R}} \\overline{\\left(\\int_{\\mathbb{R}} f(x)e(-x\\xi)\\,dx\\right)}\\psi(\\xi)\\,d\\xi
$$

となる。ここで差の共役$h(\\xi) := \\overline{\\mathcal{F}f(\\xi) - \\int_{\\mathbb{R}} f(x)e(-x\\xi)\\,dx}$を考えると、第$1$項は$L^2(\\mathbb{R})$に属するため有界区間上でコーシー＝シュワルツの不等式により可積分、第$2$項は$\\lVert f\\rVert_1$で一様有界であるから$h \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$に属する。上の等式がすべてのコンパクト台滑らか関数$\\psi \\in C_c^\\infty(\\mathbb{R}) \\subset \\mathcal{S}(\\mathbb{R})$に対して$\\int_{\\mathbb{R}} h(\\xi)\\psi(\\xi)\\,d\\xi = 0$を与えるため、次節の<!--ref:appendix#thm-A-2|定理 {n}.2-->[定理 A.2](#thm-A-2)<!--/ref--> (2)（そこでの$\\varphi \\in \\mathcal{D}(\\mathbb{R})$に対する$\\langle T_f, \\varphi\\rangle = 0$は任意の$\\varphi \\in C_c^\\infty(\\mathbb{R})$に対する$\\int_{\\mathbb{R}} f(x)\\varphi(x)\\,dx = 0$を表し、証明も<!--ref:appendix#def-A-1|定義 {n}.1-->[定義 A.1](#def-A-1)<!--/ref-->・軟化子・優収束定理・ルベーグ微分定理のみを用いて<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->や本節のプランシュレル拡張を使わないため、独立かつ非循環に読める）により$h = 0$ a.e.、すなわち$\\mathcal{F}f(\\xi) = \\int_{\\mathbb{R}} f(x)e(-x\\xi)\\,dx$ a.e.が従う。$\\blacksquare$

なお$L^2(\\mathbb{R})$には$(1 + \\lvert x\\rvert)^{-1}$のように$L^1(\\mathbb{R})$に属さない関数も多く含まれ、また逆に矩形窓$\\mathbf{1}_{[-1, 1]} \\in L^1(\\mathbb{R}) \\cap L^2(\\mathbb{R})$のフーリエ変換$\\frac{\\sin(2\\pi\\xi)}{\\pi\\xi}$（$\\xi = 0$では値$2$）は$\\lvert\\xi\\rvert \\to \\infty$で$L^1(\\mathbb{R})$には入らず$L^2(\\mathbb{R})$に留まる（<!--ex:appendix#exr-A-1|問題 {n}.1-->[問題 A.1](../exercises/ex-appendix.md#exr-A-1)<!--/ex--> (2)参照）。そうした一般の$f \\in L^2(\\mathbb{R})$では、各点の積分$\\int_{\\mathbb{R}} f(x)e(-x\\xi)\\,dx$が絶対収束するとは限らないため、定理A.1の意味での$L^2$極限$\\lim_{R \\to \\infty}\\mathcal{F}(f\\mathbf{1}_{[-R, R]})$として理解しなければならない。こうして完備空間$L^2(\\mathbb{R})$と優収束・フビニ・プランシュレル拡張の舞台を確認したところで、<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->および<!--ch:improper-integrals-fubini..fourier-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->（ならびに<!--ex:appendix#exr-A-1|問題 {n}.1-->[問題 A.1](../exercises/ex-appendix.md#exr-A-1)<!--/ex-->）の本編の積分・フーリエ解析へ安心して戻ることができる。

---

<a id="sec-A-2"></a>
## §A.2 区分的連続関数から標準的シュワルツ超関数・ボレル測度への架け橋

::: prereq
### スティルチェス積分とアーベルの部分和分 | <!--ref:arithmetic-abel#def-2-5|第{n}章 定義 {n}.5-->[第2章 定義 2.5](./ch02-arithmetic-and-abel-summation.md#def-2-5)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-3|定理 {n}.3-->[定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->
階段関数$A(t)$に関する部分和分公式とスティルチェス積分記号$\\int_{y+}^x f(t)\\,dA(t)$の意味。

### コンパクト台軟化子による平滑化近似 | <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->
$C_c^\\infty(\\mathbb{R})$の近似単位元$\\rho_\\varepsilon$と畳み込みによる平滑化。

### シュワルツ超関数・ジャンプ微分公式と緩増加超関数 | <!--ref:distributions-weil#def-24-1|第{n}章 定義 {n}.1-->[第24章 定義 24.1](./ch24-distributions-and-weil-explicit-formula.md#def-24-1)<!--/ref-->・<!--ref:distributions-weil#thm-24-1|定理 {n}.1-->[定理 24.1](./ch24-distributions-and-weil-explicit-formula.md#thm-24-1)<!--/ref-->
テスト空間$\\mathcal{D}(\\mathbb{R})$、列連続性による超関数空間$\\mathcal{D}'(\\mathbb{R})$、および跳躍点での超関数微分公式。

### 緩増加超関数空間と非負ディリクレ級数・メリン積分の正値性 | <!--ref:distributions-weil#def-24-2|第{n}章 定義 {n}.2-->[第24章 定義 24.2](./ch24-distributions-and-weil-explicit-formula.md#def-24-2)<!--/ref-->・<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->
半ノルム$p_{m, k}$による$\\mathcal{S}'(\\mathbb{R})$の定義、および非負係数ディリクレ級数に対するランダウの定理。

### ボレル測度・ルベーグ積分と局所可積分空間 | <!--ref:appendix#def-A-1|§{n}.1 定義 {n}.1-->[§A.1 定義 A.1](#def-A-1)<!--/ref-->
ルベーグ零集合、ほとんど至る所（a.e.）、および局所ルベーグ可積分関数空間$L^1_{\\mathrm{loc}}(\\mathbb{R})$。
:::

### $L^1_{\\mathrm{loc}}(\\mathbb{R})$の正則超関数と単射性定理

<!--ref:distributions-weil#sec-24-1|第{n}章 §{n}.1-->[第24章 §24.1](./ch24-distributions-and-weil-explicit-formula.md#sec-24-1)<!--/ref-->では、$x = 8 = 2^3$を跨ぎ開区間$(7.5, 8.5)$内に台をもつ試験関数$\\varphi \\in \\mathcal{D}(\\mathbb{R})$に対して$-\\int_{7.5}^{8.5}\\psi(x)\\varphi'(x)\\,dx = (\\log 840 - \\log 420)\\varphi(8) = (\\log 2)\\varphi(8)$を計算し、$x = 8$一点の関数値を中点正規化に変えても跳びの重み$\\Lambda(8) = \\log 2$だけが拾われることを見た。<!--ref:distributions-weil#def-24-1|同章 定義 {n}.1-->[同章 定義 24.1](./ch24-distributions-and-weil-explicit-formula.md#def-24-1)<!--/ref-->では、テスト関数空間$\\mathcal{D}(\\mathbb{R}) := C_c^\\infty(\\mathbb{R})$上に列収束$\\varphi_j \\xrightarrow{\\mathcal{D}} \\varphi$（ある共通の有界閉区間$[-R, R]$内にすべての$\\operatorname{supp}\\varphi_j$が収まり、各階導関数$\\varphi_j^{(k)} \\to \\varphi^{(k)}$が一様収束する）を導入し、列連続な線形汎関数の全体を$\\mathcal{D}'(\\mathbb{R})$と定めた。**ローラン・シュワルツ**（Laurent Schwartz）の原著[\`[Sch50]\`](../references/bibliography.md#bib-sch50)で与えられる局所凸位相（LF位相）のもとでも、線形汎関数の連続性は列連続性と完全に一致するため、<!--ref:distributions-weil#def-24-1|定義 {n}.1-->[定義 24.1](./ch24-distributions-and-weil-explicit-formula.md#def-24-1)<!--/ref-->は標準的なシュワルツ超関数の定義そのものである。

<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->では局所可積分性の仮定を簡明にするため$\\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$の関数$f$から正則超関数$T_f$を定めたが（孤立点での値の違いは積分で消えるため、点ごとの関数上では単射ではない）、定義A.1でa.e.一致を同一視した一般の$f \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$に対しても、複素共役をとらない双線形ペアリング

$$
\\langle T_f, \\varphi\\rangle := \\int_{\\mathbb{R}} f(x)\\varphi(x)\\,dx \\qquad \\bigl(\\varphi \\in \\mathcal{D}(\\mathbb{R})\\bigr)
$$

によって**正則超関数**（regular distribution）$T_f \\in \\mathcal{D}'(\\mathbb{R})$が定まる。ここで$L^2$内積と異なり$f$に複素共役を掛けないのは、写像$f \\mapsto T_f$を$\\mathbb{C}$-線形に保ち、かつ超関数微分$\\langle T_f', \\varphi\\rangle := -\\langle T_f, \\varphi'\\rangle$を部分積分の形のまま扱うためである<!--mn:mn-A-2-->。

::: margin mn-A-2 | 双線形と半双線形の規約 | を部分積分の形のまま扱うためである
半双線形ペアリング（片方に複素共役を入れる規約）を採る流儀も可能ですが、その場合は一方の変数のスカラー倍に複素共役が現れます。本書の<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->および標準的な超関数論ではペアリング$\\langle T, \\varphi\\rangle$を純粋に複素双線形にとります。
:::

同じ超関数を定める局所可積分関数がa.e.の意味でただ一つに決まることを示すため、前節の軟化子とルベーグ微分定理を組み合わせて次の基本定理を証明しよう。

<a id="thm-A-2"></a>
> **定理 A.2（正則超関数$T_f$の$\\varphi$に関する連続性と$L^1_{\\mathrm{loc}}(\\mathbb{R}) \\hookrightarrow \\mathcal{D}'(\\mathbb{R})$のa.e.単射性）**
> 1. 各$f \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$に対して$T_f \\in \\mathcal{D}'(\\mathbb{R})$が定まり、$f_1 = f_2$ a.e.ならば$T_{f_1} = T_{f_2}$である。
> 2. 逆に、$f \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$がすべての$\\varphi \\in \\mathcal{D}(\\mathbb{R})$に対して$\\langle T_f, \\varphi\\rangle = 0$を満たすならば、$f = 0$ a.e.である。

**証明.** **(1)** $f_1 = f_2$ a.e.なら零集合上の積分に依らず$\\int_{\\mathbb{R}} f_1\\varphi\\,dx = \\int_{\\mathbb{R}} f_2\\varphi\\,dx$ゆえ$T_f$は$L^1_{\\mathrm{loc}}(\\mathbb{R})$の同値類に対して良定義かつ線形である。$\\varphi_j \\xrightarrow{\\mathcal{D}} \\varphi$かつすべての$\\operatorname{supp}\\varphi_j \\subseteq [-R, R]$とすると、$f \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$より$\\int_{-R}^R \\lvert f(x)\\rvert\\,dx < \\infty$であるから、

$$
\\lvert\\langle T_f, \\varphi_j - \\varphi\\rangle\\rvert \\le \\sup_{x \\in [-R, R]}\\lvert\\varphi_j(x) - \\varphi(x)\\rvert \\int_{-R}^R \\lvert f(x)\\rvert\\,dx \\xrightarrow{j \\to \\infty} 0
$$

となり$T_f \\in \\mathcal{D}'(\\mathbb{R})$を得る。

**(2)** まず軟化指示関数を用いてすべての有界閉区間上の積分$\\int_a^b f(x)\\,dx = 0$を導き、続いてルベーグ微分定理でa.e.の点値へ落とし込む。すべての$\\varphi \\in \\mathcal{D}(\\mathbb{R})$で$\\langle T_f, \\varphi\\rangle = 0$とする。任意の有界閉区間$[a, b]$（$a < b$）をとり、<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->の対称軟化子$\\rho_\\varepsilon \\in C_c^\\infty(\\mathbb{R})$（$0 < \\varepsilon < 1$、$\\operatorname{supp}\\rho_\\varepsilon \\subseteq [-\\varepsilon, \\varepsilon]$、$\\rho_\\varepsilon \\ge 0$、$\\int_{\\mathbb{R}} \\rho_\\varepsilon\\,dt = 1$）を用いて、指示関数$\\mathbf{1}_{[a, b]}$の畳み込み

$$
\\varphi_\\varepsilon(x) := (\\mathbf{1}_{[a, b]} \\star \\rho_\\varepsilon)(x) = \\int_a^b \\rho_\\varepsilon(x - t)\\,dt
$$

を定義する。$\\varphi_\\varepsilon$は無限回微分可能で$\\operatorname{supp}\\varphi_\\varepsilon \\subseteq [a - 1, b + 1]$を満たすため$\\varphi_\\varepsilon \\in \\mathcal{D}(\\mathbb{R})$であり、仮定から$\\int_{\\mathbb{R}} f(x)\\varphi_\\varepsilon(x)\\,dx = 0$である。

しかも$0 \\le \\varphi_\\varepsilon(x) \\le \\int_{\\mathbb{R}}\\rho_\\varepsilon\\,dt = 1$である上、$x \\in (a, b)$では十分小さい$\\varepsilon$で$[x - \\varepsilon, x + \\varepsilon] \\subset [a, b]$となり$\\varphi_\\varepsilon(x) = 1$、$x \\in \\mathbb{R} \\setminus [a, b]$では十分小さい$\\varepsilon$で$[x - \\varepsilon, x + \\varepsilon] \\cap [a, b] = \\varnothing$となり$\\varphi_\\varepsilon(x) = 0$である。境界$\\{a, b\\}$は測度$0$ゆえ$f\\varphi_\\varepsilon \\to f\\mathbf{1}_{[a, b]}$ a.e.であり、可積分優関数$\\lvert f\\varphi_\\varepsilon\\rvert \\le \\lvert f\\rvert\\mathbf{1}_{[a - 1, b + 1]} \\in L^1(\\mathbb{R})$をもつため、優収束定理（[\`[HunMT]\`](../references/bibliography.md#bib-hunmt) 定理 4.24）により

$$
0 = \\lim_{\\varepsilon \\to 0^+} \\int_{\\mathbb{R}} f(x)\\varphi_\\varepsilon(x)\\,dx = \\int_a^b f(x)\\,dx
$$

がすべての有界区間$[a, b]$で成り立つ。ここで任意の整数$N \\in \\mathbb{N}$に対し切断$f_N := f\\mathbf{1}_{[-N, N]} \\in L^1(\\mathbb{R})$をとると、開区間$(-N, N)$の点$x$では十分小さい$r > 0$で$[x - r, x + r] \\subset (-N, N)$ゆえ$\\frac{1}{2r}\\int_{x - r}^{x + r} f_N(t)\\,dt = 0$となる。タオ[\`[Tao11]\`](../references/bibliography.md#bib-tao11)（定理 1.6.11）の1変数ルベーグ微分定理によれば、任意の$g \\in L^1(\\mathbb{R})$に対してa.e.の$x \\in \\mathbb{R}$で$\\lim_{r \\to 0^+}\\frac{1}{2r}\\int_{x - r}^{x + r} g(t)\\,dt = g(x)$が成り立つから、$f_N = 0$ a.e. on $(-N, N)$であり、$N \\in \\mathbb{N}$の可算合併をとって$f = 0$ a.e. on $\\mathbb{R}$を得る。$\\blacksquare$

### 特異超関数と緩増加超関数$\\mathcal{S}'(\\mathbb{R})$の増大度条件

正則超関数は$\\mathcal{D}'(\\mathbb{R})$のほんの一部にすぎない。たとえばディラック超関数$\\delta_0 \\in \\mathcal{D}'(\\mathbb{R})$（$\\langle \\delta_0, \\varphi\\rangle := \\varphi(0)$）がどのような$f \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$の正則超関数$T_f$とも一致しないことは、原点で値$1$をとり台が$[-1/k, 1/k]$へ縮むテスト関数$\\varphi_k(x) := \\eta_0(kx)$（$\\eta_0 \\in \\mathcal{D}(\\mathbb{R})$、$\\eta_0(0) = 1$、$\\operatorname{supp}\\eta_0 \\subseteq [-1, 1]$）に優収束定理を適用すると$\\langle T_f, \\varphi_k\\rangle \\to 0 \\ne 1 = \\langle\\delta_0, \\varphi_k\\rangle$となることから確かめられる（<!--ex:appendix#exr-A-2|問題 {n}.2-->[問題 A.2](../exercises/ex-appendix.md#exr-A-2)<!--/ex--> (1)）。このように$T_f$で書けない超関数を**特異超関数**と呼ぶ。

また、すべての$f \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$が<!--ref:distributions-weil#def-24-2|第{n}章 定義 {n}.2-->[第24章 定義 24.2](./ch24-distributions-and-weil-explicit-formula.md#def-24-2)<!--/ref-->の緩増加超関数空間$\\mathcal{S}'(\\mathbb{R})$に属するわけではないことにも注意が要る。$\\mathcal{S}(\\mathbb{R})$の元は無限遠で任意べきより速く減衰するものの指数関数よりは遅くしか減衰しない場合を含むため、たとえば$f(x) = e^x \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$は$T_f \\in \\mathcal{D}'(\\mathbb{R})$を定める一方で、$T_f$は$\\mathcal{S}(\\mathbb{R})$の半ノルム族$p_{m, k}(\\varphi) = \\sup_{x \\in \\mathbb{R}}(1 + \\lvert x\\rvert)^m \\lvert\\varphi^{(k)}(x)\\rvert$が定める位相に関して連続でなく$\\mathcal{S}'(\\mathbb{R})$へ延長できない（<!--ref:distributions-weil#thm-24-2|第{n}章 定理 {n}.2-->[第24章 定理 24.2](./ch24-distributions-and-weil-explicit-formula.md#thm-24-2)<!--/ref--> (2)で対数座標の素数階段が$\\psi(e^u) \\asymp e^u$と指数増大して$\\mathcal{S}'(\\mathbb{R})$に入らなかったのと同じ理由である）。

これに対し、ある非負整数$M \\in \\mathbb{Z}_{\\ge 0}$が存在して

$$
C_M := \\int_{\\mathbb{R}} (1 + \\lvert x\\rvert)^{-M}\\lvert f(x)\\rvert\\,dx < \\infty
$$

を満たす可測関数$f$（たとえば多項式増大条件$\\lvert f(x)\\rvert \\le A(1 + \\lvert x\\rvert)^k$を満たす$f \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$は$M = k + 2$でこれを満たす）であれば、任意の$\\varphi \\in \\mathcal{S}(\\mathbb{R})$に対して

$$
\\lvert\\langle T_f, \\varphi\\rangle\\rvert \\le \\int_{\\mathbb{R}} \\frac{\\lvert f(x)\\rvert}{(1 + \\lvert x\\rvert)^M} (1 + \\lvert x\\rvert)^M \\lvert\\varphi(x)\\rvert\\,dx \\le C_M\\, p_{M, 0}(\\varphi)
$$

が成り立つため、$\\langle T_f, \\cdot\\rangle$は$\\mathcal{S}(\\mathbb{R})$上に連続延長されて$T_f \\in \\mathcal{S}'(\\mathbb{R})$となる。

### 離散ボレル測度・右連続階段と一点の質量

ここで本補遺冒頭の第一の問い「一点を変えても積分は変わらないのに、なぜ部分和分では一点の振る舞いが効いてくるのか」に答え、<!--ref:arithmetic-abel#def-2-5|第{n}章 定義 {n}.5-->[第2章 定義 2.5](./ch02-arithmetic-and-abel-summation.md#def-2-5)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-3|定理 {n}.3-->[定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->および<!--ref:distributions-weil#thm-24-1|第{n}章 定理 {n}.1-->[第24章 定理 24.1](./ch24-distributions-and-weil-explicit-formula.md#thm-24-1)<!--/ref-->、<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->をボレル測度の言葉で結び直そう。

複素数列$\\{a_n\\}_{n=1}^\\infty$に対して、形式和$\\mu = \\sum_{n=1}^\\infty a_n \\delta_n$を測度として扱うには、$a_n$の符号に応じて空間の範囲を正確に分ける必要がある。すべての$n \\ge 1$で$a_n \\ge 0$のときには、任意のボレル集合$E \\in \\mathcal{B}(\\mathbb{R})$に対して$\\mu(E) := \\sum_{n \\in E \\cap \\mathbb{N}} a_n \\in [0, \\infty]$と定めれば、任意のコンパクト集合$K \\subset \\mathbb{R}$上で$\\mu(K) < \\infty$となる**局所有限な正ボレル測度**が得られる。一方、一般の複素数列では総変動$\\sum_{n=1}^\\infty \\lvert a_n\\rvert$が有限とは限らず、とくにメビウス関数$\\mu(n)$や$\\chi(n)\\Lambda(n)$の二つの例では総変動が無限大になるため、これらを**$\\mathbb{R}$全体の有限複素測度として定めてはならない**。その代わりに、各コンパクト区間$K = [-R, R]$ごとに制限した有限複素ボレル測度$\\mu_K(E) := \\sum_{n \\in E \\cap K \\cap \\mathbb{N}} a_n$の整合的な族（局所ラドン測度、あるいはテスト関数$\\varphi \\in \\mathcal{D}(\\mathbb{R})$に$\\sum_{n=1}^\\infty a_n \\varphi(n)$を対応させる0階超関数）として扱う。

この離散測度$\\mu$と右連続な階段関数$A(t) := \\sum_{1 \\le n \\le t} a_n$（$t \\in \\mathbb{R}$、負側を含め$t < 1$では空和により$A(t) = 0$と延長；各整数$n$で右極限$A(n+) = A(n)$に一致する）を比べよう。任意の$0 \\le y < x$に対して、左端を除き右端を含めた半開区間$(y, x]$上の測度はちょうど

$$
\\mu\\bigl((y, x]\\bigr) = \\sum_{y < n \\le x} a_n = A(x) - A(y)
$$

に等しく、任意の有界ボレル関数$f$に対するルベーグ＝スティルチェス積分は

$$
\\int_{(y, x]} f(t)\\,d\\mu(t) = \\sum_{y < n \\le x} a_n f(n) = \\int_{y+}^x f(t)\\,dA(t) \\tag{A.1}
$$

となる（リーマン＝スティルチェス積分の古典的定式化についてはルーディン[\`[Rud76]\`](../references/bibliography.md#bib-rud76) Chapter 6 を参照）。一般の数列$\\{a_n\\}$に対し半開区間$(y, x]$で左端$y$を除き右端$x$を含める理由は、$a_n \\ne 0$なる整数が端にくるとき境界の質量の有無で値が変わるからである<!--mn:mn-A-3-->。各整数点$n$には一点の**質量**（測度）$\\mu(\\{n\\}) = a_n = A(n) - A(n-)$が集中しており（$a_n = 0$の端点は質量$0$ゆえ他の区間とも値が一致し得る）、積分の計算では各点$n$の質量$a_n$に関数値$f(n)$を掛けた**寄与**$a_n f(n)$が加算される。したがって$y, x \\in \\mathbb{N}$（$y < x$）に対し両端の開閉を実際に動かすと、積分は次のように変わる：

$$
\\begin{aligned}
\\int_{(y, x]} f(t)\\,d\\mu(t) &= \\sum_{y < n \\le x} a_n f(n), \\\\
\\int_{[y, x]} f(t)\\,d\\mu(t) &= \\sum_{y \\le n \\le x} a_n f(n) = \\int_{(y, x]} f(t)\\,d\\mu(t) + a_y f(y), \\\\
\\int_{(y, x)} f(t)\\,d\\mu(t) &= \\sum_{y < n < x} a_n f(n) = \\int_{(y, x]} f(t)\\,d\\mu(t) - a_x f(x), \\\\
\\int_{[y, x)} f(t)\\,d\\mu(t) &= \\sum_{y \\le n < x} a_n f(n) = \\int_{(y, x]} f(t)\\,d\\mu(t) + a_y f(y) - a_x f(x).
\\end{aligned}
$$

たとえば$y = 1, x = 3$ととると、$(1, 3]$の積分は$a_2 f(2) + a_3 f(3)$であるのに対し、左端を閉じた$[1, 3]$では左端点$\\{1\\}$の質量$\\mu(\\{1\\}) = a_1$に由来する寄与$a_1 f(1)$が加わり、逆に右端を開いた$(1, 3)$では右端点$\\{3\\}$の質量$\\mu(\\{3\\}) = a_3$に対応する寄与$a_3 f(3)$が落ちて$a_2 f(2)$のみになる（$a_n = \\Lambda(n)$とした具体的計算は<!--ex:appendix#exr-A-2|問題 {n}.2-->[問題 A.2](../exercises/ex-appendix.md#exr-A-2)<!--/ex--> (2)で確かめる）。

::: margin mn-A-3 | 半開区間が選ばれる理由 | 境界の質量の有無で値が変わるからである
右連続階段$A(t)$が実際に跳躍するのは$a_n \\ne 0$となる整数点です。端の質量が$0$なら閉区間$[y, x]$などとも一致し得ますが、任意の$\\{a_n\\}$と$0 \\le y < x$に対して常に差$A(x) - A(y)$と測度が一致するのは半開区間$(y, x]$であり、これが和分範囲$y < n \\le x$と一対一に対応しています。
:::

これで最初の問いへの答えがはっきりする。関数$f$の値を整数の一点$n_0 \\in (y, x] \\cap \\mathbb{N}$だけで$\\Delta f(n_0)$だけ書き換えると、ルベーグ測度$m$では一点集合の測度が$m(\\{n_0\\}) = 0$ゆえ積分$\\int_y^x f(t)\\,dt$は微動だにしないのに対し、離散測度$\\mu$では一点集合に質量$\\mu(\\{n_0\\}) = a_{n_0}$が集中しているため、式$\\text{(A.1)}$の積分は寄与$a_{n_0}\\Delta f(n_0)$だけ変化する。さらに古典的なリーマン＝スティルチェス和（[\`[Rud76]\`](../references/bibliography.md#bib-rud76) Chapter 6）では、<!--ex:appendix#exr-A-2|問題 {n}.2-->[問題 A.2](../exercises/ex-appendix.md#exr-A-2)<!--/ex--> (2)のように共通の内点$n_0 \\in (y, x)$でともに右連続に跳ぶ関数と階段に対しては、分割幅を$0$へ近づけても任意の代表点の選び方に対して一意な値に定まらないが、式$\\text{(A.1)}$の積分は有界ボレル関数$f$に対して一意に定まる。とくにコンパクト台の試験関数$\\varphi \\in \\mathcal{D}(\\mathbb{R})$では境界項が消えて<!--ref:distributions-weil#thm-24-1|第{n}章 定理 {n}.1-->[第24章 定理 24.1](./ch24-distributions-and-weil-explicit-formula.md#thm-24-1)<!--/ref-->のジャンプ微分公式$\\langle (T_A)', \\varphi\\rangle = -\\int_{\\mathbb{R}} A(t)\\varphi'(t)\\,dt = \\sum_{n=1}^\\infty a_n\\varphi(n)$が得られ、有界閉区間上の$f \\in C^1([y, x])$では端点項$A(x)f(x) - A(y)f(y)$を伴って<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->の部分和分公式に対応する。

同様の統合は<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->の正値性定理にも現れる。同章では非負数列$a_n \\ge 0$のディリクレ級数$\\sum_{n=1}^\\infty a_n n^{-s}$（<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (1)）と、$x \\ge x_0$（$x_0 \\ge 1$）で非負な局所区分的連続関数$B(x) \\ge 0$のメリン積分$\\int_{x_0}^\\infty B(x)x^{-s-1}\\,dx$（同 定理 42.1 (2)；<!--ref:landau-positivity#cor-42-1|系 {n}.1-->[系 42.1](./ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref-->はその片側上界への応用）をそれぞれ別に扱ったが、前者は正測度$\\nu_1 = \\sum_{n=1}^\\infty a_n \\delta_n$、後者は$t \\ge x_0$で$B(t)/t$、$1 \\le t < x_0$で$0$を密度にもつ正測度$d\\nu_2(t) = \\mathbf{1}_{[x_0, \\infty)}(t)B(t)t^{-1}\\,dt$にほかならない。専門書では両者を$[1, \\infty)$上の局所有限な正ボレル測度$\\nu$のメリン＝スティルチェス積分$\\int_{[1, \\infty)} t^{-s}\\,d\\nu(t)$として統一し、前節のトネリの定理によって実軸上のテイラー展開と正値係数の項別積分を単一の枠組みで扱う（<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->のように区間$[1, X_0]$の有限部分と尾部$(X_0, \\infty)$を切り分ける操作も、正測度$\\nu$の可算加法性による区間分解に対応する）。以上を踏まえて、<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->・<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->・<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->の本編へ戻ることができる。

---

<a id="sec-A-3"></a>
## §A.3 曲線の滑らかな射影モデルからスキーム・エタールコホモロジーへの架け橋

::: prereq
### 有限体の拡大・既約多項式とフロベニウス軌道 | <!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref-->
位数$q^n$の有限体の構成・一意性と、$\\mathbb{F}_q$上の既約多項式とフロベニウス軌道の対応。

### 二重被覆曲線の射影モデル・閉点軌道とオイラー積 | <!--ref:curve-models-zeta#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-2|補題 {n}.2-->[補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref-->
二枚のチャートによる曲線モデル$C$の定義、閉点のフロベニウス軌道分解$N_n = \\sum_{d \\mid n} d\\,B_d$（補題 37.1）、および合同ゼータの収束・閉点オイラー積・展開係数の非負整数性（補題 37.2）。

### 合同ゼータの有理性・関数等式とハッセ微分 | <!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->
超楕円曲線の分子多項式$P(u)$と関数等式、および$1$変数局所環の重複度とハッセ微分の対応。

### ステパノフ法による二重被覆曲線のリーマン予想 | <!--ref:stepanov#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](./ch41-stepanov-method-proof.md#thm-41-1)<!--/ref-->・<!--ref:stepanov#thm-41-2|定理 {n}.2-->[定理 41.2](./ch41-stepanov-method-proof.md#thm-41-2)<!--/ref-->
非分岐点の重複度評価と拡大体増幅による曲線版リーマン予想$\\lvert\\alpha_j\\rvert = \\sqrt{q}$の証明。
:::

### アフィンスキーム$\\operatorname{Spec} R$と二枚の貼り合わせ・$d = 4$の無限遠特異点

<!--ch:curve-models-zeta..closed-points-euler-product-->[第36章](./ch36-curves-and-closed-points.md)〜[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->では奇素数冪$q$上の無平方多項式$f \\in \\mathbb{F}_q[x]$（$\\deg f = d \\ge 1$）に対して二枚のアフィン座標チャート$U_0, U_\\infty$を貼り合わせ、さらに<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](./ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->〜<!--ref:closed-points-euler-product#sec-37-2|§{n}.2-->[§37.2](./ch37-rational-points-and-congruence-euler-product.md#sec-37-2)<!--/ref-->では$\\mathbb{F}_5$上の楕円曲線$E\\colon y^2 = x^3 + x + 1$の有理点数$N_1 = 9,\\ N_2 = 27$から$2$次拡大体で増えた$18$点が$B_2 = 9$組のフロベニウス軌道（次数$2$の閉点）をなすことを直接数えた。しかし一般の代数幾何学では、座標の値の組$(x, y) \\in \\mathbb{F}_{q^n}^2$だけを並べる代わりに、座標環の素イデアル全体を空間の点とする**スキーム**の言葉を用いる。

単位元をもつ可換環$R$に対し、$R$の素イデアル全体の集合を**素スペクトル**$\\operatorname{Spec} R$と書く。各イデアル$I \\subseteq R$に対して$V(I) := \\{\\mathfrak{p} \\in \\operatorname{Spec} R : I \\subseteq \\mathfrak{p}\\}$を閉集合と定め（ザリスキ位相）、元$h \\in R$に対し主開集合を$D(h) := \\operatorname{Spec} R \\setminus V((h)) = \\{\\mathfrak{p} \\in \\operatorname{Spec} R : h \\notin \\mathfrak{p}\\}$とおく。$h$の冪を分母とする局所化環$R_h := \\{r/h^k : r \\in R,\\ k \\ge 0\\}$（一般の可換環では、ある$m \\ge 0$に対して$h^m(h^j r - h^i s) = 0$となるとき$r/h^i = s/h^j$とみなす）上の環準同型$R \\to R_h$は素イデアルの引き戻しにより$D(h) \\cong \\operatorname{Spec} R_h$という位相同型を誘導し、開集合$D(h)$上の正則関数の環を$\\mathcal{O}_{\\operatorname{Spec} R}(D(h)) := R_h$と定めることで空間と関数環の組$(\\operatorname{Spec} R, \\mathcal{O}_{\\operatorname{Spec} R})$、すなわち**アフィンスキーム**が定まる（アフィンスキームと主開集合に沿う貼り合わせの標準的な定式化については The Stacks Project [\`[StacksSch]\`](../references/bibliography.md#bib-stackssch) §26.5、Lemma 26.6.4 および §26.14 Lemmas 26.14.1–26.14.2 を参照）。

これを<!--ref:curve-models-zeta#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->と<!--ref:curve-models-zeta#prop-36-1|命題 {n}.1-->[命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->へ適用しよう。$g := \\lfloor(d - 1)/2\\rfloor$、$m := g + 1$、$\\widetilde{f}(w) := w^{2m}f(1/w) \\in \\mathbb{F}_q[w]$とおき、二つの座標環

$$
\\begin{aligned}
R_0 &:= \\mathbb{F}_q[x, y]/(y^2 - f(x)), \\\\
R_\\infty &:= \\mathbb{F}_q[w, z]/(z^2 - \\widetilde{f}(w))
\\end{aligned}
$$

から定まるアフィンスキーム$U_0 := \\operatorname{Spec} R_0$、$U_\\infty := \\operatorname{Spec} R_\\infty$をとる。$U_0$の主開集合$D_{U_0}(x) \\cong \\operatorname{Spec}(R_0)_x$と$U_\\infty$の主開集合$D_{U_\\infty}(w) \\cong \\operatorname{Spec}(R_\\infty)_w$の間には、$w \\mapsto x^{-1},\\ z \\mapsto y x^{-m}$で定まる$\\mathbb{F}_q$-代数同型$\\vartheta\\colon (R_\\infty)_w \\xrightarrow{\\sim} (R_0)_x$が存在する（関係式$z^2 - \\widetilde{f}(w)$の像が$x^{-2m}(y^2 - f(x)) = 0$となるため良定義であり、逆写像は$x \\mapsto w^{-1},\\ y \\mapsto z w^{-m}$である）。この貼り合わせによって、定義36.1の二枚チャート模型は$\\mathbb{F}_q$上の$1$次元スキーム$C = U_0 \\cup U_\\infty$としてそのまま再現される。

なぜ単純に射影平面$\\mathbb{P}^2_{\\mathbb{F}_q}$内で斉次化して閉包をとるだけでは足りなかったのかを、$d = 4$の具体計算で確かめよう。$\\mathbb{F}_q$上の$4$次式$f(x) = a_4 x^4 + a_3 x^3 + a_2 x^2 + a_1 x + a_0$（$a_4 \\ne 0$）による曲線$y^2 = f(x)$を斉次座標$[X : Y : Z]$（$x = X/Z,\\ y = Y/Z$）へそのまま埋め込むと、次数$4$の斉次多項式

$$
F(X, Y, Z) = Y^2 Z^2 - a_4 X^4 - a_3 X^3 Z - a_2 X^2 Z^2 - a_1 X Z^3 - a_0 Z^4 = 0
$$

を得る。無限遠直線$Z = 0$との交点は$a_4 X^4 = 0$より$[0 : 1 : 0]$の$1$点のみであり、そのまわりのアフィン座標$Y = 1$（$\\tilde{x} := X/Y,\\ \\tilde{z} := Z/Y$）に書き直すと定義方程式は

$$
\\widetilde{F}(\\tilde{x}, \\tilde{z}) = \\tilde{z}^2 - a_4 \\tilde{x}^4 - a_3 \\tilde{x}^3 \\tilde{z} - a_2 \\tilde{x}^2 \\tilde{z}^2 - a_1 \\tilde{x}\\tilde{z}^3 - a_0 \\tilde{z}^4 = 0
$$

となる。原点$(\\tilde{x}, \\tilde{z}) = (0, 0)$では$\\widetilde{F}$の全項の総次数が$2$以上ゆえ$\\widetilde{F}(0, 0) = \\frac{\\partial \\widetilde{F}}{\\partial \\tilde{x}}(0, 0) = \\frac{\\partial \\widetilde{F}}{\\partial \\tilde{z}}(0, 0) = 0$となり、平面射影閉包の無限遠には特異点が現れる<!--mn:mn-A-4-->。これに対し$U_\\infty$では$m = 2$として$z = y x^{-2}$の重み付き変換を行うことで$z^2 = a_4 + a_3 w + a_2 w^2 + a_1 w^3 + a_0 w^4$が得られ、$w = 0$上で$z^2 = a_4 \\ne 0$ゆえ偏微分$2z \\ne 0$となって特異点が解消され、さらに$\\mathbb{F}_q$上に平方根$\\pm\\sqrt{a_4}$があるか否かで無限遠の$2$つの点の違いが見えてくる。

::: margin mn-A-4 | 重み付き貼り合わせの役割 | 平面射影閉包の無限遠には特異点が現れる
$d \\ge 4$の曲線$y^2 = f(x)$では、$Y^2 Z^{d-2} = Z^d f(X/Z)$による平面$\\mathbb{P}^2$への素朴な閉包は$[0 : 1 : 0]$で必ず特異点（しかも$d = 4$では代数閉包$\\overline{\\mathbb{F}}_q$上で$2$本の分枝が交わる特異点）を持ちます。重み付き貼り合わせ$z = y x^{-m}$は特異点解消（正規化）を与えています。
:::

### 有理点・閉点とフロベニウス軌道、局所環の一様化元とハッセ微分

では、こうして定めたスキーム$C$において「$\\mathbb{F}_{q^n}$-有理点」と「閉点」は何を意味し、冒頭の第二の問い「有限体の一点は拡大しても一点なのか」にどう答えるだろうか。次の命題を証明しよう。

<a id="prop-A-1"></a>
> **命題 A.1（スキームの有理点と閉点のフロベニウス軌道分解）**
> $q$を奇素数冪、$C = U_0 \\cup U_\\infty$を上で構成した$\\mathbb{F}_q$上のスキームとする。
>
> 1. **有理点と射の同一視**：任意の$n \\in \\mathbb{N}$に対し、$\\mathbb{F}_q$-スキーム射の集合$\\operatorname{Hom}_{\\mathbb{F}_q}(\\operatorname{Spec}\\mathbb{F}_{q^n}, C)$は、<!--ref:curve-models-zeta#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->の有理点集合$C(\\mathbb{F}_{q^n}) = C^{\\mathrm{aff}}(\\mathbb{F}_{q^n}) \\sqcup C^\\infty(\\mathbb{F}_{q^n})$と自然に全単射である。
> 2. **閉点とフロベニウス軌道**：$C$の任意の閉点$P \\in \\lvert C\\rvert$（座標環$R_i$の極大イデアル$\\mathfrak{m}_P$に対応する$1$点閉集合）に対し、剰余体$\\kappa(P) := R_i / \\mathfrak{m}_P$は$\\mathbb{F}_q$の有限次拡大体であり、その次数を$e := \\deg(P) := [\\kappa(P) : \\mathbb{F}_q] \\in \\mathbb{N}$とおく。このとき$P$上に像をもつ$\\mathbb{F}_{q^n}$-有理点（$\\mathbb{F}_q$-代数準同型$\\kappa(P) \\hookrightarrow \\mathbb{F}_{q^n}$）の個数は
>
>    $$
>    \\#\\operatorname{Hom}_{\\mathbb{F}_q\\text{-alg}}\\bigl(\\kappa(P), \\mathbb{F}_{q^n}\\bigr) = \\begin{cases} e & (e \\mid n), \\\\ 0 & (e \\nmid n) \\end{cases}
>    $$
>
>    であり、$e \\mid n$のときこの$e$個の有理点は<!--ref:closed-points-euler-product#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->における長さ$e$の$\\Phi_q$-軌道$1$組に一致する。

**証明.** **(1)** $\\operatorname{Spec}\\mathbb{F}_{q^n}$は一意の素イデアル$(0)$からなる$1$点集合ゆえ、$\\mathbb{F}_q$-スキーム射$\\operatorname{Spec}\\mathbb{F}_{q^n} \\to C$の像は$U_0$または$U_\\infty$に含まれる。アフィンスキームへの射の集合$\\operatorname{Hom}_{\\mathbb{F}_q}(\\operatorname{Spec}\\mathbb{F}_{q^n}, \\operatorname{Spec} R_i)$は環準同型の反変対応により$\\mathbb{F}_q$-代数準同型集合$\\operatorname{Hom}_{\\mathbb{F}_q\\text{-alg}}(R_i, \\mathbb{F}_{q^n})$と全単射であり、$R_0$に対しては$(x, y)$の像$(a, b) \\in \\mathbb{F}_{q^n}^2$（$b^2 = f(a)$）の選択と、$R_\\infty$に対しては$(w, z)$の像$(u, v) \\in \\mathbb{F}_{q^n}^2$（$v^2 = \\widetilde{f}(u)$）の選択と一対一に対応する。

しかも重なり$D_{U_0}(x) \\cap D_{U_\\infty}(w)$上の射は$x \\mapsto a \\ne 0$かつ$w \\mapsto u \\ne 0$に対応し、貼り合わせ同型$\\vartheta$により$(a, b)$と$(a^{-1}, b a^{-m})$が同一視されるため、貼り合わせた集合はちょうど定義36.1の$C(\\mathbb{F}_{q^n}) = C^{\\mathrm{aff}}(\\mathbb{F}_{q^n}) \\sqcup C^\\infty(\\mathbb{F}_{q^n})$に一致する。

**(2)** まず剰余体$\\kappa(P)$が$\\mathbb{F}_q$上有限次元の体になることを確かめ、次に$\\mathbb{F}_q$-代数準同型$R_i \\to \\mathbb{F}_{q^n}$を$\\kappa(P)$の定義多項式の根の$\\mathrm{Frob}_q$-軌道へ帰着させる。極大イデアル$\\mathfrak{m}_P \\subset R_0$に対し$I_0 := \\mathfrak{m}_P \\cap \\mathbb{F}_q[x]$をとる（$\\mathfrak{m}_P \\subset R_\\infty$で$w \\in \\mathfrak{m}_P$なら、$R_\\infty/(w) \\cong \\mathbb{F}_q[z]/(z^2 - \\widetilde{f}(0))$は$2$次元$\\mathbb{F}_q$-代数であり、$\\kappa(P) = R_\\infty/\\mathfrak{m}_P$はこの環を極大イデアルで割った剰余体ゆえ、$z^2 - \\widetilde{f}(0)$が分裂または重根をもつ場合の$1$次元を含め$\\dim_{\\mathbb{F}_q}\\kappa(P) \\le 2$）。もし$I_0 = (0)$と仮定すると、$x \\notin \\mathfrak{m}_P$ゆえ体$\\kappa(P)$内で$\\bar{x}$は逆元をもち、ある$A, B \\in \\mathbb{F}_q[x]$で$\\bar{x}(A(\\bar{x}) + B(\\bar{x})\\bar{y}) = 1$と書ける。

そこで$1 - \\bar{x}A(\\bar{x}) = \\bar{x}B(\\bar{x})\\bar{y}$の両辺を$2$乗し、$\\bar{y}^2 = f(\\bar{x})$を用いると$(1 - xA(x))^2 - x^2 B(x)^2 f(x) \\in \\mathfrak{m}_P \\cap \\mathbb{F}_q[x] = (0)$が従う。$x = 0$を代入すれば$1 = 0$となって矛盾するから$I_0 \\ne (0)$であり、$\\mathbb{F}_q[x]/I_0$は$\\kappa(P)$の部分整域かつ有限次元$\\mathbb{F}_q$-空間ゆえ体となり、$I_0$は零でない既約多項式$h(x)$で生成されて$\\dim_{\\mathbb{F}_q}\\kappa(P) \\le 2\\deg h < \\infty$を得る。

したがって$\\kappa(P)$は位数$q^e$（$e = [\\kappa(P) : \\mathbb{F}_q]$）の有限体である。任意の$\\mathbb{F}_q$-代数準同型$\\varphi\\colon R_i \\to \\mathbb{F}_{q^n}$はその像が有限整域ゆえ体になり、$\\ker\\varphi$は極大イデアル$\\mathfrak{m}_P$であって誘導される単射$\\overline{\\varphi}\\colon \\kappa(P) \\hookrightarrow \\mathbb{F}_{q^n}$をただ一つ定める。<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->により$\\kappa(P) \\cong \\mathbb{F}_{q^e}$は$e$次既約多項式$H(T) \\in \\mathbb{F}_q[T]$の商環$\\mathbb{F}_q[T]/(H(T))$に同型であるため、単射$\\overline{\\varphi}$の組は$\\mathbb{F}_{q^n}$内における$H(T) = 0$の根の選択と一対一に対応する。<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (3), (4)より$H(T)$の根は$e \\mid n$のとき$\\mathbb{F}_{q^n}$内にちょうど$e$個存在し、それらが$\\mathrm{Frob}_q$の反復で移り合う$1$つの長さ$e$の軌道をなし、$e \\nmid n$のときは$0$個である（$\\varphi$を$R_i$の座標$(x, y)$または$(w, z)$で評価すれば、$\\mathrm{Frob}_q$による置換が$\\Phi_q$による座標の$q$乗に一致する）。$\\blacksquare$

これで冒頭の第二の問いが氷解する。スキーム$C$上の$1$つの閉点$P$（次数$e \\ge 2$）は、基礎体$\\mathbb{F}_q$の上では有理点を持たない（$e \\nmid 1$）にもかかわらず閉点として厳然と存在し、拡大体$\\mathbb{F}_{q^e}$の上へ移ると$e$個の互いに共役な有理点へと分裂する。<!--ref:closed-points-euler-product#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->で「長さ$e$のフロベニウス軌道$1$組を閉点と呼ぶ」と約束した理由は、まさにスキーム$C$上の$1$点$P$に台をもつ$\\operatorname{Spec}\\mathbb{F}_{q^n} \\to C$の射を軌道ごとに束ねて計数公式$N_n = \\sum_{d \\mid n} d\\,B_d$を立て、続く<!--ref:closed-points-euler-product#lem-37-2|補題 {n}.2-->[補題 37.2](./ch37-rational-points-and-congruence-euler-product.md#lem-37-2)<!--/ref--> (2)の閉点オイラー積$\\prod_{P \\in \\lvert C\\rvert}(1 - u^{\\deg P})^{-1}$へつなげていたからである。

<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->のハッセ微分についても、曲線への移行に伴う注意をここで明確にしておこう。<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->では$1$変数関数体$K(X)$（$K = \\overline{\\mathbb{F}}_q$）における点$a \\in K$の局所環$\\mathcal{O}_a$を扱い、極大イデアル$\\mathfrak{m}_a = (X - a)\\mathcal{O}_a$が単一の生成元$X - a$で生成されるため、$X - a$に関するハッセ微分$D^{(k)}R(a) = 0$（$0 \\le k < M$）がそのまま$\\operatorname{ord}_a(R) \\ge M$（すなわち$R \\in \\mathfrak{m}_a^M$）と同値になった。

では係数体を$K = \\overline{\\mathbb{F}}_q$へ拡大したアフィン座標環$R_{0, K} := K[x, y]/(y^2 - f(x))$をとり、曲線$C_K\\colon y^2 = f(x)$の幾何学的な点$P = (a, b) \\in C_K(K)$の局所環$\\mathcal{O}_{C_K, P} := (R_{0, K})_{\\mathfrak{m}_{P, 0}}$（極大イデアル$\\mathfrak{m}_{P, 0} := (x - a, y - b)R_{0, K}$に属さない、すなわち点$P$で消えない元$s \\notin \\mathfrak{m}_{P, 0}$を分母とする分数$r/s$の環；$\\mathcal{O}_{C_K, P}$の極大イデアルを$\\mathfrak{m}_P := (x - a, y - b)\\mathcal{O}_{C_K, P}$と書く）ではどうなるだろうか。$b \\ne 0$の非分岐点では$y + b \\notin \\mathfrak{m}_{P, 0}$ゆえ$y + b \\in \\mathcal{O}_{C_K, P}^\\times$であり、関係式$y^2 - b^2 = f(x) - f(a)$から$y - b = \\frac{f(x) - f(a)}{y + b} \\in (x - a)\\mathcal{O}_{C_K, P}$となるため、$\\mathfrak{m}_P = (x - a)\\mathcal{O}_{C_K, P}$と生成され、$x - a$がそのまま局所座標（**一様化元**）になる（<!--ref:stepanov#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](./ch41-stepanov-method-proof.md#thm-41-1)<!--/ref-->が$f(x_0) \\ne 0$の点に限定して$x$のハッセ微分を適用したのはこのためである）。

これに対し**分岐点**$b = 0$（$f(a) = 0$）では、$f$の無平方性から$f(x) = (x - a)u(x)$（$u(a) = f'(a) \\ne 0$、よって$u(x) \\in \\mathcal{O}_{C_K, P}^\\times$）と書けるため、$x - a = u(x)^{-1}y^2 \\in (y)\\mathcal{O}_{C_K, P}$が成り立つ。したがってまず$\\varpi_P := y$が極大イデアル$\\mathfrak{m}_P = (x - a, y)\\mathcal{O}_{C_K, P} = (y)\\mathcal{O}_{C_K, P}$の生成元（一様化元）になり、そのことから

$$
x - a = u(x)^{-1} y^2 \\in y^2 \\mathcal{O}_{C_K, P} = \\mathfrak{m}_P^2
$$

となって$x - a$は付値$2$をもつため一様化元としては使うことができない<!--mn:mn-A-5-->。したがって一般の滑らかな代数曲線上の幾何学的な点（$K = \\overline{\\mathbb{F}}_q$上の点）$P$で零点の重複度（$\\mathfrak{m}_P^M$への所属）を測るには、各点ごとに定まる一様化元$\\varpi_P$に関する展開係数としてハッセ微分をとる必要がある。

::: margin mn-A-5 | 曲線上の局所座標 | 一様化元としては使うことができない
$y^2 = f(x)$の分岐点$y = 0$は$x$座標への射影の臨界点であり、曲線に沿った接線が垂直になるため$x - a$の付値が$2$に跳ね上がります。曲線の接線方向を正しく測る局所座標は$x - a$ではなく$y$自身です。
:::

### エタールコホモロジー・幾何フロベニウスと純性、$\\mathbb{F}_5$上の具体例

最後に、曲線版リーマン予想が現代の代数幾何学でどのようなコホモロジー的定式化をもつかを整理し、本書が<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->〜<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で証明したことと一般論の境界をはっきりさせよう。

**ビョルン・プーネン**（Bjorn Poonen）の教科書[\`[Poo17]\`](../references/bibliography.md#bib-poo17)（§7.4–7.5）および**ジェームズ・ミルン**（James S. Milne）の講義録[\`[MilneEC13]\`](../references/bibliography.md#bib-milneec13)（v2.21）の枠組みにおいて、$\\mathbb{F}_q$（$q = p^f$、$p = \\operatorname{char}(\\mathbb{F}_q)$）上の滑らかな射影幾何学的既約曲線$C$（種数$g$）と$q$と素な素数$\\ell \\ne p$をとる。代数閉包$\\overline{\\mathbb{F}}_q$への基底変換$C_{\\overline{\\mathbb{F}}_q} := C \\times_{\\operatorname{Spec}\\mathbb{F}_q}\\operatorname{Spec}\\overline{\\mathbb{F}}_q$に対し、まずフロベニウス作用の向き——点の座標$q$乗と射の引き戻し——を厳密に区別しよう。

1. **点の$q$乗写像と相対フロベニウス射**：標数$p$のスキーム$X$の絶対フロベニウス射$\\mathrm{Frob}_X\\colon X \\to X$は位相空間上で恒等写像・構造層上で$p$乗写像であり、$C$上での$f$回反復$F_{C/\\mathbb{F}_q} := \\mathrm{Frob}_C^f\\colon C \\to C$（[\`[StacksFrob]\`](../references/bibliography.md#bib-stacksfrob) §64.3 Tag 03SL, Definition 64.3.4）は$\\mathbb{F}_q$の元を固定して$C$上の関数を$q = p^f$乗する$\\mathbb{F}_q$-スキーム射を定める（<!--ref:closed-points-euler-product#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->の座標の$q$乗写像$\\Phi_q$に対応）。それを$\\overline{\\mathbb{F}}_q$へ基底変換した$\\overline{\\mathbb{F}}_q$-スキーム射$F := F_{C/\\mathbb{F}_q} \\times_{\\operatorname{Spec}\\mathbb{F}_q} \\operatorname{id}_{\\operatorname{Spec}\\overline{\\mathbb{F}}_q}\\colon C_{\\overline{\\mathbb{F}}_q} \\to C_{\\overline{\\mathbb{F}}_q}$は、基底変換後の係数$\\overline{\\mathbb{F}}_q$を固定したまま曲線側の座標関数を$q$乗するため、$\\overline{\\mathbb{F}}_q$-有理点を$(x, y) \\mapsto (x^q, y^q)$と移し、$F^n$の固定点集合がちょうど$C(\\mathbb{F}_{q^n})$に一致する。
2. **射の引き戻し（幾何フロベニウス）と算術フロベニウスの逆関係**：この$\\overline{\\mathbb{F}}_q$-射$F$がエタールコホモロジーに反変的に誘導する**射の引き戻し**$F^*$が**幾何フロベニウス**（geometric Frobenius）作用である。一方、係数体$\\overline{\\mathbb{F}}_q$に$c \\mapsto c^q$と働くガロア群の**算術フロベニウス**$\\mathrm{frob}_{\\mathbb{F}_q} \\in \\operatorname{Gal}(\\overline{\\mathbb{F}}_q/\\mathbb{F}_q)$（Definition 64.3.8）が第2因子を通じて誘導する射$\\operatorname{id}_C \\times_{\\operatorname{Spec}\\mathbb{F}_q}\\operatorname{Spec}(\\mathrm{frob}_{\\mathbb{F}_q})$と$F$を合成すると、$C_{\\overline{\\mathbb{F}}_q}$全体の**絶対フロベニウス射の$f$回反復**$\\mathrm{Frob}_{C_{\\overline{\\mathbb{F}}_q}}^f$になる。絶対フロベニウスの引き戻しはエタールコホモロジー上で恒等写像として働く（Theorem 64.3.3）ため、[\`[StacksFrob]\`](../references/bibliography.md#bib-stacksfrob)（§64.3 Tag 03SL, Theorem 64.3.3, Definitions 64.3.4, 64.3.8 および Theorem 64.3.9）が一般のアーベル層に対して確立している通り、算術フロベニウスのガロア作用は幾何フロベニウスの引き戻しと互いに逆の関係になる<!--mn:mn-A-6-->。

::: margin mn-A-6 | フロベニウスの引き戻しの向き | 引き戻しと互いに逆の関係になる
アフィン座標環$R_i \\otimes_{\\mathbb{F}_q} \\overline{\\mathbb{F}}_q$で見ると、$F$は曲線側の元だけを$q$乗して係数$\\overline{\\mathbb{F}}_q$を固定し（$r \\otimes c \\mapsto r^q \\otimes c$）、算術フロベニウス側は係数体$\\overline{\\mathbb{F}}_q$だけを$q$乗します（$r \\otimes c \\mapsto r \\otimes c^q$）。両者の合成は$C_{\\overline{\\mathbb{F}}_q}$上の絶対フロベニウス（$p$乗射）の$f$回反復（$q = p^f$乗）となり、そのエタールコホモロジーへの引き戻しが恒等写像になるため、$F^*$と算術フロベニウスの作用は互いに逆元になります。
:::

ここで有限係数層の結果から$\\mathbb{Q}_\\ell$係数の公式へ進むために外部文献から借りる入力を明示しておこう。[\`[StacksFrob]\`](../references/bibliography.md#bib-stacksfrob) Theorem 64.3.9 はアーベル層一般に対する定理であり、ここではその有限定数層$\\mathbb{Z}/\\ell^r\\mathbb{Z}$の場合を用いる。また[\`[MilneEC13]\`](../references/bibliography.md#bib-milneec13) §14 Proposition 14.2 は$1$の$\\ell^r$乗根の層$\\mu_{\\ell^r}$に対するエタールコホモロジー$H^i_{\\mathrm{\\acute{e}t}}(C_{\\overline{\\mathbb{F}}_q}, \\mu_{\\ell^r})$を計算しており、代数閉体$\\overline{\\mathbb{F}}_q$（$\\ell \\ne p$）上では原始$\\ell^r$乗根を$1$つ選ぶことで層として$\\mu_{\\ell^r} \\cong \\mathbb{Z}/\\ell^r\\mathbb{Z}$と同型になる（ただしガロア作用やフロベニウス作用はそのまま同一視できない）ため、ここから$i = 0, 1, 2$で階数$1, 2g, 1$の自由$\\mathbb{Z}/\\ell^r\\mathbb{Z}$-加群（$i > 2$で$0$）であることを読み取る。そこから標数$0$の$\\mathbb{Q}_\\ell$-ベクトル空間$H^i_{\\mathrm{\\acute{e}t}}(C_{\\overline{\\mathbb{F}}_q}, \\mathbb{Q}_\\ell) := \\bigl(\\varprojlim_r H^i_{\\mathrm{\\acute{e}t}}(C_{\\overline{\\mathbb{F}}_q}, \\mathbb{Z}/\\ell^r\\mathbb{Z})\\bigr) \\otimes_{\\mathbb{Z}_\\ell} \\mathbb{Q}_\\ell$の次元（$1, 2g, 1$）と幾何フロベニウス$F^*$の行列跡による点数表示へ移るには、逆極限と$\\otimes_{\\mathbb{Z}_\\ell}\\mathbb{Q}_\\ell$をとる標準的な$\\ell$進移行に加え、ポアンカレ双対性と跡写像を経由する[\`[MilneEC13]\`](../references/bibliography.md#bib-milneec13) §27（Proposition 27.3・Lemma 27.5・Theorem 27.6）のレフシェッツのトレース公式を入力として用いる。これによって$F^*$は$H^0$に$1$倍、$H^2$に$q$倍として作用し、$H^1$上の固有値を$\\alpha_1, \\dots, \\alpha_{2g}$と記すとき、任意の$n \\in \\mathbb{N}$に対して

$$
N_n = \\#C(\\mathbb{F}_{q^n}) = \\sum_{i=0}^2 (-1)^i \\operatorname{Tr}\\bigl((F^*)^n \\mid H^i_{\\mathrm{\\acute{e}t}}(C_{\\overline{\\mathbb{F}}_q}, \\mathbb{Q}_\\ell)\\bigr) = 1 - \\operatorname{Tr}\\bigl((F^*)^n \\mid H^1_{\\mathrm{\\acute{e}t}}(C_{\\overline{\\mathbb{F}}_q}, \\mathbb{Q}_\\ell)\\bigr) + q^n \\tag{A.2}
$$

および合同ゼータ関数の行列式表示

$$
Z(C, u) = \\frac{\\det\\!\\left(1 - u F^* \\mid H^1_{\\mathrm{\\acute{e}t}}(C_{\\overline{\\mathbb{F}}_q}, \\mathbb{Q}_\\ell)\\right)}{(1 - u)(1 - qu)}
$$

が得られる。ここで本質的に切り分けておくべきは、**トレース公式と純性の違い**である。トレース公式とポアンカレ双対性が与えるのは合同ゼータ関数$Z(C, u)$の有理性と関数等式までであり、固有値$\\alpha_1, \\dots, \\alpha_{2g}$（$P(u) = \\prod_{j=1}^{2g}(1 - \\alpha_j u)$の逆根）が代数的整数であって、しかも**すべての複素埋め込みのもとで複素絶対値$\\lvert\\alpha_j\\rvert = q^{1/2}$をもつ**という主張（**純性**）はトレース公式だけからは出ない。

本書の<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->・<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->（<!--ref:stepanov#thm-41-2|定理 {n}.2-->[定理 41.2](./ch41-stepanov-method-proof.md#thm-41-2)<!--/ref-->）で与えた証明は、奇標数の二重被覆曲線$y^2 = f(x)$という具体的な族に対し、プーネン[\`[Poo06]\`](../references/bibliography.md#bib-poo06)と**セーレン・ハーヴェ・ハンセン**（Søren Have Hansen）[\`[Han96]\`](../references/bibliography.md#bib-han96)の議論に基づく有理性・関数等式とステパノフの補助多項式法を組み合わせて純性を導いたものであった。これに対し、**アンドレ・ヴェイユ**（André Weil）による一般の滑らかな射影曲線での証明（直積曲面$C \\times C$上の交点理論に基づく構成；[\`[Poo17]\`](../references/bibliography.md#bib-poo17) §7.5.1）は任意の種数の滑らかな射影曲線を扱い、続いてヴェイユの1949年の論文[\`[Weil1949]\`](../references/bibliography.md#bib-weil1949)が高次元射影多様体への一般化（ヴェイユ予想）を定式化し、さらに**ピエール・ドリーニュ**（Pierre Deligne）の1974年の定理（[\`[Del74]\`](../references/bibliography.md#bib-del74) Theorem (1.6)、[\`[Poo17]\`](../references/bibliography.md#bib-poo17) Theorem 7.4.1）が**任意次元の滑らかな射影多様体**$X/\\mathbb{F}_q$において$H^i_{\\mathrm{\\acute{e}t}}(X_{\\overline{\\mathbb{F}}_q}, \\mathbb{Q}_\\ell)$上の$F^*$の全固有値の複素絶対値が$q^{i/2}$となる純性を確立した。

$\\mathbb{F}_5$上の曲線$C\\colon y^2 = 2x^4 + 1$（$d = 4,\\ g = 1,\\ m = 2$）で具体的に確かめよう。$\\mathbb{F}_5^\\times$の平方元は$\\{1, 4\\}$であり最高次係数$2$は非平方元ゆえ、無限遠チャート$w = 0, z^2 = 2$には$\\mathbb{F}_5$-有理点がなく$N_1^\\infty = 0$である。アフィン部分でも$x \\in \\mathbb{F}_5^\\times$では$x^4 = 1$から$2x^4 + 1 = 3 \\notin \\{1, 4\\}$で解がなく、$x = 0$の$y = \\pm 1$のみが残り$N_1 = 2$となる。

これを<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->（$S_1 = q + 1 - N_1 = 6 - 2 = 4$）へ代入すると$H^1$の特性多項式の反転は$P(u) = 1 - 4u + 5u^2$となり、その逆根は$\\alpha_{1, 2} = 2 \\pm i$（$\\lvert 2 \\pm i\\rvert = \\sqrt{5}$）と求まる。したがって式$\\text{(A.2)}$を$n = 2$で用いれば

$$
N_2 = 1 - \\bigl((2 + i)^2 + (2 - i)^2\\bigr) + 25 = 1 - (3 + 4i + 3 - 4i) + 25 = 20
$$

が得られ、命題A.1(2)の軌道数え上げ公式$N_2 = B_1 + 2B_2$（$B_1 = N_1 = 2$）から次数$2$の閉点の総数は$B_2 = (20 - 2)/2 = 9$個となる（うち$1$個が無限遠$w = 0, z^2 = 2$の次数$2$閉点であり、残り$8$個がアフィン閉点である；$\\mathbb{F}_{25}$上の直接計数による検算は<!--ex:appendix#exr-A-3|問題 {n}.3-->[問題 A.3](../exercises/ex-appendix.md#exr-A-3)<!--/ex-->で行う）。こうしてスキーム論の閉点・一様化元・幾何フロベニウスの意味を確認した上で、<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->の曲線版リーマン予想の議論へ戻ることができる。

---

<a id="sec-A-4"></a>
## §A.4 イデアルとヘッケ量指標からアデール・イデール類群指標への架け橋

::: prereq
### 素イデアル一意分解・逆イデアルと中国剰余定理 | <!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#prop-53-1|命題 {n}.1-->[命題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#prop-53-1)<!--/ref-->
整数環$\\mathcal{O}_K$の素イデアル一意分解（定理 53.1 (1)）、逆イデアルと整除関係（同(2)）、および中国剰余定理と素イデアル冪の互いの素性（命題 53.1 (1), (2)）。

### 絶対ノルムの乗法性・単項イデアルのノルムと積公式 | <!--ref:prime-ideal-factorization#thm-53-2|第{n}章 定理 {n}.2-->[第53章 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->・<!--ref:height-product-formula#lem-78-1|第{n}章 補題 {n}.1-->[第78章 補題 78.1](./ch78-basis-completion-and-product-formula.md#lem-78-1)<!--/ref-->
イデアルの絶対ノルム$\\mathrm{N}(\\mathfrak{a}) = \\#(\\mathcal{O}_K/\\mathfrak{a})$の乗法性（定理 53.2 (1)）、単項イデアルのノルム公式$\\mathrm{N}(\\alpha\\mathcal{O}_K) = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\alpha)\\rvert$（同(2)）、および有理数体・一般代数体の積公式（補題 78.1）。

### ヘッケ量指標・ガウス整数上の例とヘッケ$L$関数 | <!--ref:hecke-l-functions#def-57-1|第{n}章 定義 {n}.1-->[第57章 定義 57.1](./ch57-hecke-characters-and-l-functions.md#def-57-1)<!--/ref-->・<!--ref:hecke-l-functions#prop-57-1|命題 {n}.1-->[命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->・<!--ref:hecke-l-functions#thm-57-1|定理 {n}.1-->[定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->
原始ユニタリ・ヘッケ量指標の無限型と導手、$\\mathbb{Q}(i)$の無限型$4$の例における具体値計算、および完備化ヘッケ$L$関数の解析接続・関数等式。
:::

### 数体の素点・正規化絶対値とアデール・イデールの制限直積位相

<!--ch:hecke-l-functions-->[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->ではイデアルの上でヘッケ量指標を定義し、<!--ref:hecke-l-functions#prop-57-1|命題 {n}.1-->[命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->のガウス数体$K = \\mathbb{Q}(i)$上で無限型$4$の量指標$\\psi_{\\mathrm{H}}(\\alpha\\mathbb{Z}[i]) = (\\alpha/\\lvert\\alpha\\rvert)^4$（$\\mathfrak{p}_5 = (2 + i)$で値$\\frac{-7 + 24i}{25}$）を計算した上で、イデール類指標との対応および無限成分の逆符号則に触れた。本節では、その約束の土台である数体のすべての素点・アデール環・イデール群の標準的構成を与え、量指標との正確な対応と$\\mathbb{Q}(i)$の検算までを結ぶ（<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->の総定値ユニタリ群上の代数的保型形式の引き上げは次節<!--ref:appendix#sec-A-5|§{n}.5-->[§A.5](#sec-A-5)<!--/ref-->で扱う）。

**アレクサンダー・ポーリン**（Alexander Paulin）の講義録[\`[Paulin]\`](../references/bibliography.md#bib-paulin)（§10.1）に従い、拡大次数$m := [K : \\mathbb{Q}] = r_1 + 2r_2$の代数体$K$に対して、その**素点**（place）の集合を次の2種類に分けて定める。

1. **有限素点$v = \\mathfrak{p}$**：整数環$\\mathcal{O}_K$の非零素イデアル$\\mathfrak{p}$に対し、剰余位数$q_{\\mathfrak{p}} := \\mathrm{N}(\\mathfrak{p}) = \\#(\\mathcal{O}_K/\\mathfrak{p})$（<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 定理 {n}.2-->[第53章 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)）と$\\mathfrak{p}$-進付値$\\operatorname{ord}_{\\mathfrak{p}}(x) \\in \\mathbb{Z}$（<!--ref:prime-ideal-factorization#thm-53-1|同章 定理 {n}.1-->[同章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1), (2)の素イデアル一意分解と逆イデアルにより非零元$x = a/b \\in K^\\times$に対して定まる分解指数）によって、正規化絶対値を$\\lvert x\\rvert_{\\mathfrak{p}} := q_{\\mathfrak{p}}^{-\\operatorname{ord}_{\\mathfrak{p}}(x)}$（$\\lvert 0\\rvert_{\\mathfrak{p}} := 0$）と定める。距離$d_{\\mathfrak{p}}(x, y) := \\lvert x - y\\rvert_{\\mathfrak{p}}$による$K$の完備化を$K_{\\mathfrak{p}}$、その整数環を$\\mathcal{O}_{\\mathfrak{p}} := \\{x \\in K_{\\mathfrak{p}} : \\lvert x\\rvert_{\\mathfrak{p}} \\le 1\\}$、極大イデアルを$\\mathfrak{p}\\mathcal{O}_{\\mathfrak{p}} = \\varpi_{\\mathfrak{p}}\\mathcal{O}_{\\mathfrak{p}}$（$\\varpi_{\\mathfrak{p}}$は$\\operatorname{ord}_{\\mathfrak{p}}(\\varpi_{\\mathfrak{p}}) = 1$の素元）、単元群を$\\mathcal{O}_{\\mathfrak{p}}^\\times := \\{x \\in K_{\\mathfrak{p}} : \\lvert x\\rvert_{\\mathfrak{p}} = 1\\}$とおく。
2. **無限素点$v \\mid \\infty$**：$r_1$個の実埋め込み$\\sigma_v\\colon K \\hookrightarrow \\mathbb{R}$には完備化$K_v \\cong \\mathbb{R}$と正規化絶対値$\\lvert x\\rvert_v := \\lvert\\sigma_v(x)\\rvert_{\\mathbb{R}}$を対応させる。また$r_2$組の共役な非実複素埋め込み$\\{\\tau_w, \\overline{\\tau}_w\\}$には、**通常のユークリッド距離$\\lvert z_1 - z_2\\rvert_{\\mathbb{C}}$による完備化**$K_w \\cong \\mathbb{C}$を与え、その一方、正規化絶対値は通常の絶対値の二乗$\\lvert x\\rvert_w := \\lvert\\tau_w(x)\\rvert_{\\mathbb{C}}^2 = \\tau_w(x)\\overline{\\tau_w(x)}$と定める。

複素素点で完備化に使う距離（$\\lvert\\cdot\\rvert_{\\mathbb{C}}$）と正規化絶対値（$\\lvert\\cdot\\rvert_{\\mathbb{C}}^2$）を分ける理由は2つある。二乗$\\lvert\\cdot\\rvert_{\\mathbb{C}}^2$は三角不等式を満たさない（因子$2$を伴う$\\lvert z + w\\rvert_{\\mathbb{C}}^2 \\le 2\\lvert z\\rvert_{\\mathbb{C}}^2 + 2\\lvert w\\rvert_{\\mathbb{C}}^2$しか成り立たない）ため位相と完備化には通常の距離を使う必要がある一方、絶対値の平方を正規化付値に採用する<!--mn:mn-A-7-->ことで共役2本分の埋め込みと$\\mathbb{C} \\cong \\mathbb{R}^2$の面積倍率を正しく捉え、すべての$\\alpha \\in K^\\times$に対する一般の数体の**積公式**$\\prod_v \\lvert\\alpha\\rvert_v = 1$（<!--ref:height-product-formula#lem-78-1|第{n}章 補題 {n}.1-->[第78章 補題 78.1](./ch78-basis-completion-and-product-formula.md#lem-78-1)<!--/ref--> (2)；ガウス数体$K = \\mathbb{Q}(i)$での検算は<!--ex:appendix#exr-A-4|問題 {n}.4-->[問題 A.4](../exercises/ex-appendix.md#exr-A-4)<!--/ex--> (1)）が成り立つ。

::: margin mn-A-7 | 複素素点の正規化規約 | 絶対値の平方を正規化付値に採用する
実素点のハール測度$dx$はスカラー倍$x \\mapsto ax$で$\\lvert a\\rvert_{\\mathbb{R}}$倍され、複素素点のハール測度$d\\operatorname{Re}(z)\\,d\\operatorname{Im}(z)$は$z \\mapsto az$で$\\lvert a\\rvert_{\\mathbb{C}}^2$倍されます。測度倍率と付値を一致させるため、複素素点では$\\lvert a\\rvert_w = \\lvert a\\rvert_{\\mathbb{C}}^2$をとります。
:::

全素点を束ねるための制限直積とその位相を定義しよう。

<a id="def-A-2"></a>
> **定義 A.2（アデール環$\\mathbb{A}_K$・イデール群$\\mathbb{A}_K^\\times$・主イデールとイデアル写像）**
> 1. **アデール環$\\mathbb{A}_K$**
>    直積$\\prod_v K_v$の部分集合で、有限個を除くすべての有限素点$v = \\mathfrak{p}$において$x_{\\mathfrak{p}} \\in \\mathcal{O}_{\\mathfrak{p}}$を満たす元$(x_v)_v$の全体を$K$の**アデール環**$\\mathbb{A}_K := \\prod^{\\prime}_v (K_v, \\mathcal{O}_v) = \\mathbb{A}_{K, \\infty} \\times \\mathbb{A}_{K, f}$と定める（$\\mathbb{A}_{K, \\infty} := \\prod_{v \\mid \\infty} K_v \\cong \\mathbb{R}^{r_1} \\times \\mathbb{C}^{r_2}$、$\\mathbb{A}_{K, f} := \\prod^{\\prime}_{\\mathfrak{p}}(K_{\\mathfrak{p}}, \\mathcal{O}_{\\mathfrak{p}})$）。すべての無限素点を含む有限個の素点の任意の集合$S$と開集合$U_v \\subseteq K_v$（$v \\in S$）に対し$\\prod_{v \\in S} U_v \\times \\prod_{v \\notin S} \\mathcal{O}_v$を開基とすることで、$\\mathbb{A}_K$は局所コンパクト位相環になる。
>
> 2. **イデール群$\\mathbb{A}_K^\\times$とイデール位相**
>    $\\mathbb{A}_K$の乗法的可逆元全体の群、すなわち各素点で$x_v \\in K_v^\\times$かつ有限個を除くすべての有限素点$\\mathfrak{p}$で$x_{\\mathfrak{p}} \\in \\mathcal{O}_{\\mathfrak{p}}^\\times$（$x_{\\mathfrak{p}}$と$x_{\\mathfrak{p}}^{-1}$の双方が整）を満たす元$(x_v)_v$の全体を$K$の**イデール群**$\\mathbb{A}_K^\\times := \\prod^{\\prime}_v (K_v^\\times, \\mathcal{O}_v^\\times)$という。位相としては、$\\prod_{v \\in S} V_v \\times \\prod_{v \\notin S} \\mathcal{O}_v^\\times$（$V_v \\subseteq K_v^\\times$は開集合）を開基とする制限直積位相（埋め込み$x \\mapsto (x, x^{-1}) \\in \\mathbb{A}_K \\times \\mathbb{A}_K$の誘導位相に一致）を入れる。
>
> 3. **主イデールと有限イデールのイデアル写像**
>    対角埋め込み$K^\\times \\hookrightarrow \\mathbb{A}_K^\\times$（$\\alpha \\mapsto (\\alpha)_v$）の像を**主イデール**、商群$C_K := \\mathbb{A}_K^\\times / K^\\times$を**イデール類群**という。また有限イデール群$\\mathbb{A}_{K, f}^\\times := \\prod^{\\prime}_{\\mathfrak{p}}(K_{\\mathfrak{p}}^\\times, \\mathcal{O}_{\\mathfrak{p}}^\\times)$から$K$の分数イデアル群$J_K$への全射群準同型（**イデアル写像**）を
>
>    $$
>    \\operatorname{id}_K\\colon \\mathbb{A}_{K, f}^\\times \\twoheadrightarrow J_K, \\qquad (x_{\\mathfrak{p}})_{\\mathfrak{p}} \\longmapsto \\prod_{\\mathfrak{p}} \\mathfrak{p}^{\\operatorname{ord}_{\\mathfrak{p}}(x_{\\mathfrak{p}})}
>    $$
>
>    で定めると（ほとんどすべての$\\mathfrak{p}$で$\\operatorname{ord}_{\\mathfrak{p}}(x_{\\mathfrak{p}}) = 0$ゆえ有限積）、その核はコンパクト単元群$\\widehat{\\mathcal{O}}_K^\\times := \\prod_{\\mathfrak{p}} \\mathcal{O}_{\\mathfrak{p}}^\\times$に一致する。

イデール群$\\mathbb{A}_K^\\times$にアデール環$\\mathbb{A}_K$からの部分空間位相をそのまま入れると、たとえば有理数体$\\mathbb{Q}$の素数の増大列$p_1 < p_2 < \\cdots$に対して$p_k$成分だけ$p_k$・他は$1$とした列が$\\mathbb{A}_{\\mathbb{Q}}$では単位元$1$へ収束する一方、その逆元列は$p_k$成分が$p_k^{-1} \\notin \\mathbb{Z}_{p_k}$となって$1$へ収束せず、群の逆元写像が連続にならない（<!--ex:appendix#exr-A-4|問題 {n}.4-->[問題 A.4](../exercises/ex-appendix.md#exr-A-4)<!--/ex--> (1)）。連続な群演算を保つため逆元側も同時に見る<!--mn:mn-A-8-->制限直積位相を入れる点に注意が要る。

::: margin mn-A-8 | イデール群の位相 | 連続な群演算を保つため逆元側も同時に見る
イデール群の開基$\\prod_{v \\in S} V_v \\times \\prod_{v \\notin S} \\mathcal{O}_v^\\times$は$\\mathbb{A}_K$の相対位相より真に細かく、写像$x \\mapsto (x, x^{-1})$による$\\mathbb{A}_K \\times \\mathbb{A}_K$の閉部分集合としての相対位相に一致します。これにより$\\mathbb{A}_K^\\times$が局所コンパクト位相群になります。
:::

### ヘッケ量指標からイデール類群指標へ——符号の向きとガウス整数の検算

定義A.2の言葉を用いると、<!--ref:hecke-l-functions#def-57-1|第{n}章 定義 {n}.1-->[第57章 定義 57.1](./ch57-hecke-characters-and-l-functions.md#def-57-1)<!--/ref-->の原始ユニタリ・ヘッケ量指標$\\psi_{\\mathrm{H}}^*$とイデール類群の連続ユニタリ指標$\\chi = \\prod_v \\chi_v\\colon \\mathbb{A}_K^\\times / K^\\times \\to S^1$の対応における導手・未分岐成分・無限成分の符号の向きが明らかになる。ここでは両者の全単射対応自体および$\\psi_{\\mathrm{H}}^*$から$\\chi$への逆構成は**デイヴィッド・ローリック**（David E. Rohrlich）の講義録[\`[Rohr]\`](../references/bibliography.md#bib-rohr)（Lecture 1 式 (1.10) と直後の稠密性、Lecture 2 式 (2.14) と Proposition 2.1）および[\`[Paulin]\`](../references/bibliography.md#bib-paulin)（§10.1・§10.7）の結果として受け取り、$\\chi$から$\\psi_{\\mathrm{H}}^*$がどう読み取れるかを確かめよう。

円周群$S^1$の開近傍$V_+ := \\{z \\in S^1 : \\operatorname{Re} z > 0\\}$に含まれる部分群は自明群$\\{1\\}$のみ（$z \\ne 1$なら適当な整数冪で$\\operatorname{Re}(z^m) \\le 0$となる）であるため、$\\chi|_{\\widehat{\\mathcal{O}}_K^\\times}$の連続性から$1$の開近傍$\\chi|_{\\widehat{\\mathcal{O}}_K^\\times}^{-1}(V_+)$の中に基本開部分群$W := \\prod_{\\mathfrak{p} \\in S_0}(1 + \\mathfrak{p}^{c_{\\mathfrak{p}}}\\mathcal{O}_{\\mathfrak{p}}) \\times \\prod_{\\mathfrak{p} \\notin S_0}\\mathcal{O}_{\\mathfrak{p}}^\\times$（$S_0$は有限個の有限素点の集合、$\\mathfrak{p} \\in S_0$で整数$c_{\\mathfrak{p}} \\ge 1$）をとれば$\\chi(W) = \\{1\\}$、すなわち$W \\subseteq \\ker(\\chi|_{\\widehat{\\mathcal{O}}_K^\\times})$となる。局所単元群の開部分群列を$U_{\\mathfrak{p}}^{(0)} := \\mathcal{O}_{\\mathfrak{p}}^\\times$、$c \\ge 1$で$U_{\\mathfrak{p}}^{(c)} := 1 + \\mathfrak{p}^c\\mathcal{O}_{\\mathfrak{p}}$と規約すれば、有限個を除くすべての$\\mathfrak{p}$で$\\chi_{\\mathfrak{p}}|_{\\mathcal{O}_{\\mathfrak{p}}^\\times} = 1$（**未分岐**）となり、$U_{\\mathfrak{p}}^{(c)} \\subseteq \\ker\\chi_{\\mathfrak{p}}$を満たす最小の非負整数$c_{\\mathfrak{p}} \\ge 0$から導手$\\mathfrak{f}_\\chi := \\prod_{\\mathfrak{p}} \\mathfrak{p}^{c_{\\mathfrak{p}}}$が定まる。

未分岐な素イデアル$\\mathfrak{p} \\nmid \\mathfrak{f}_\\chi$では、任意の局所素元$\\varpi_{\\mathfrak{p}}$を取り替えても比が$\\mathcal{O}_{\\mathfrak{p}}^\\times$に入るため$\\chi_{\\mathfrak{p}}(\\varpi_{\\mathfrak{p}})$の値は素元の選び方に依らない。そこで[\`[Rohr]\`](../references/bibliography.md#bib-rohr) Lecture 2 式 (2.14) および Proposition 2.1 の対応

$$
\\chi_{\\mathfrak{p}}(\\varpi_{\\mathfrak{p}}) = \\psi_{\\mathrm{H}}^*(\\mathfrak{p}) \\qquad (\\mathfrak{p} \\nmid \\mathfrak{f}_\\chi) \\tag{A.3}
$$

によって未分岐成分と素イデアル上の値が直結し、イデアル写像$\\operatorname{id}_K$を通じて$\\mathfrak{f}_\\chi$と互いに素な分数イデアル全体への乗法的拡張が定まる。

では無限成分$\\chi_\\infty$は定義57.1の無限型指標$\\psi_\\infty$とどう関係するだろうか。$\\mathfrak{f}_\\chi$と互いに素で$\\alpha \\equiv 1 \\pmod*{\\mathfrak{f}_\\chi}$を満たす主元$\\alpha \\in K^\\times$をとると、分岐する各$\\mathfrak{p} \\mid \\mathfrak{f}_\\chi$では局所的に$\\alpha \\in 1 + \\mathfrak{p}^{c_{\\mathfrak{p}}}\\mathcal{O}_{\\mathfrak{p}} \\subseteq \\ker\\chi_{\\mathfrak{p}}$ゆえ$\\chi_{\\mathfrak{p}}(\\alpha) = 1$となり、未分岐な$\\mathfrak{p} \\nmid \\mathfrak{f}_\\chi$では$\\chi_{\\mathfrak{p}}(\\alpha) = \\psi_{\\mathrm{H}}^*(\\mathfrak{p})^{\\operatorname{ord}_{\\mathfrak{p}}(\\alpha)}$となる。すると**主イデール上の自明性**$\\chi(\\alpha) = 1$が

$$
1 = \\chi(\\alpha) = \\chi_\\infty(\\alpha) \\prod_{\\mathfrak{p} \\nmid \\mathfrak{f}_\\chi} \\psi_{\\mathrm{H}}^*(\\mathfrak{p})^{\\operatorname{ord}_{\\mathfrak{p}}(\\alpha)} = \\chi_\\infty(\\alpha)\\,\\psi_{\\mathrm{H}}^*(\\alpha\\mathcal{O}_K)
$$

を課すため、定義57.1の$\\psi_{\\mathrm{H}}^*(\\alpha\\mathcal{O}_K) = \\psi_\\infty(\\alpha)$と合わせると合同条件を満たす主元上で$\\chi_\\infty(\\alpha) = \\psi_\\infty(\\alpha)^{-1}$となり、無限素点では逆数として現れる<!--mn:mn-A-9-->。さらに[\`[Rohr]\`](../references/bibliography.md#bib-rohr) Lecture 1 式 (1.10) 直後に記された通り、この合同条件付き主元集合は$\\mathbb{A}_{K, \\infty}^\\times \\cong (\\mathbb{R}^\\times)^{r_1} \\times (\\mathbb{C}^\\times)^{r_2}$で稠密であるため、両無限指標の連続性から無限成分全体で$\\chi_\\infty = \\psi_\\infty^{-1}$（とくに全$\\alpha \\in K^\\times$で一致）が従う。また単元$u \\in \\mathcal{O}_K^\\times$に対する整合条件（$(u\\mathcal{O}_K) = \\mathcal{O}_K$が変わらないこと）も主イデール$u \\in K^\\times$上の条件$1 = \\chi(u) = \\chi_\\infty(u)\\prod_{\\mathfrak{p} \\mid \\mathfrak{f}_\\chi}\\chi_{\\mathfrak{p}}(u)$へ一本化される。こうして**ジョン・テイト**（John Tate）の学位論文[\`[Tat1950]\`](../references/bibliography.md#bib-tat1950)のアデール調和解析がヘッケの$L$関数を統一的に扱い、<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->を介した<!--ref:epilogue#thm-90-1|{label} 定理 {n}.1-->[終章 定理 90.1](./ch90-beyond-riemann-hypothesis.md#thm-90-1)<!--/ref-->におけるデデキントゼータの二定式化の照合へもつながっていく。

::: margin mn-A-9 | 無限成分の符号の向き | 無限素点では逆数として現れる
イデール類群上の指標$\\chi$で「主イデール$\\alpha$を掛けると積が$1$になる」という条件を課すと、$\\psi_{\\mathrm{H}}^*(\\alpha\\mathcal{O}_K) = \\psi_\\infty(\\alpha)$を満たすには$\\chi_{\\mathfrak{p}}(\\varpi_{\\mathfrak{p}}) = \\psi_{\\mathrm{H}}^*(\\mathfrak{p})$と組にして$\\chi_\\infty = \\psi_\\infty^{-1}$と置く必要があります。
:::

これを<!--ref:hecke-l-functions#prop-57-1|第{n}章 命題 {n}.1-->[第57章 命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->のガウス整数$K = \\mathbb{Q}(i)$（導手$(1)$、無限型$4$、$\\psi_\\infty(\\alpha) = (\\alpha/\\lvert\\alpha\\rvert)^4$）の例で検算しよう。式$\\text{(A.3)}$と上の逆数則から、対応するイデール類群指標$\\chi$は全有限素点で未分岐、$\\chi_\\infty(z) = (z/\\lvert z\\rvert)^{-4}$である。

素元$\\alpha = 2 + i$（素イデアル$\\mathfrak{p}_5 = (2 + i)$、$\\lvert 2 + i\\rvert = \\sqrt{5}$）に対して**局所素元イデール**$x_{\\mathrm{loc}} := (1, \\dots, 2 + i, \\dots, 1)$（$\\mathfrak{p}_5$成分のみ$2 + i$で他の全素点成分は$1$）と**主イデール**$\\alpha_{\\mathrm{prin}} := (2 + i, 2 + i, \\dots)$の値を比べると、両者の違いが明瞭に分かる。前者では$\\mathfrak{p}_5$成分だけが効くため

$$
\\chi(x_{\\mathrm{loc}}) = \\chi_{\\mathfrak{p}_5}(2 + i) = \\psi_{\\mathrm{H}}(\\mathfrak{p}_5) = \\left(\\frac{2 + i}{\\sqrt{5}}\\right)^4 = \\frac{(3 + 4i)^2}{25} = \\frac{-7 + 24i}{25} \\ne 1
$$

であるのに対し、後者では$\\mathfrak{p}_5$以外のすべての有限素点$\\mathfrak{q}$で$2 + i \\in \\mathcal{O}_{\\mathfrak{q}}^\\times$ゆえ$\\chi_{\\mathfrak{q}}(2 + i) = 1$となり、無限成分$\\chi_\\infty(2 + i) = \\frac{-7 - 24i}{25}$が掛かる結果、

$$
\\chi(\\alpha_{\\mathrm{prin}}) = \\chi_\\infty(2 + i)\\,\\chi_{\\mathfrak{p}_5}(2 + i) = \\frac{-7 - 24i}{25}\\cdot\\frac{-7 + 24i}{25} = \\frac{49 + 576}{625} = 1
$$

となって主イデールの自明性が回復される（単元$u \\in \\{\\pm 1, \\pm i\\}$でも$\\chi_\\infty(u) = u^{-4} = 1$である）。この$\\mathbb{Q}(i)$の検算（および<!--ex:appendix#exr-A-4|問題 {n}.4-->[問題 A.4](../exercises/ex-appendix.md#exr-A-4)<!--/ex--> (1)の積公式・イデール位相）を確かめたところで、<!--ch:hecke-l-functions-->[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->のヘッケ量指標の理論へ戻ることができる（一方、総定値ユニタリ群のアデール保型形式へ進む場合は次節<!--ref:appendix#sec-A-5|§{n}.5-->[§A.5](#sec-A-5)<!--/ref-->へ移る）。

---

<a id="sec-A-5"></a>
## §A.5 有限集合$X_K$上の代数的保型形式からアデール保型表現への架け橋

::: prereq
### CM体の共役・古典的モジュラー形式と総正定値エルミート空間 | <!--ref:cm-fields-inert-primes#prop-55-1|第{n}章 命題 {n}.1-->[第55章 命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->・<!--ref:modular-forms-theta#def-59-2|第{n}章 定義 {n}.2-->[第59章 定義 59.2](./ch59-lattice-theta-and-modular-forms.md#def-59-2)<!--/ref-->・<!--ref:hermitian-lattices#def-62-1|第{n}章 定義 {n}.1-->[第62章 定義 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-1)<!--/ref-->
CM体の最大総実部分体$F = E^+$と内在的複素共役$\\tau_E$、上半平面$\\mathbb{H}$上の重さ$k$のモジュラー形式$M_k(\\mathrm{SL}_2(\\mathbb{Z}))$、および総正定値エルミート形式のユニタリ群$\\mathrm{U}(V, h)$。

### 総定値ユニタリ群上の二重剰余類と代数的保型形式 | <!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref-->・<!--ref:algebraic-automorphic-forms#def-64-2|定義 {n}.2-->[定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-64-2|定理 {n}.2-->[定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->
実素点コンパクト群$G_\\infty$と二重剰余類$X_K = G(F)\\backslash G_f/K$の有限性、重み表現$(\\rho, W)$に対する空間$M(K, W)$、および有限直和分解$M(K, W) \\cong \\bigoplus_{x \\in X_K} W^{\\Gamma_x}$。

### 質量重み付き内積・格子テータ写像とシンプレクティック双対対 | <!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->・<!--ref:mass-inner-product-theta#thm-65-2|定理 {n}.2-->[定理 65.2](./ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref-->・<!--ref:theta-kernels-seesaw#def-70-1|第{n}章 定義 {n}.1-->[第70章 定義 70.1](./ch70-theta-kernels-and-seesaw-duality.md#def-70-1)<!--/ref-->・<!--ref:theta-kernels-seesaw#sec-70-3|§{n}.3-->[§70.3](./ch70-theta-kernels-and-seesaw-duality.md#sec-70-3)<!--/ref-->
安定化群の位数逆数を重みとする内積$\\langle\\cdot, \\cdot\\rangle_K$と格子テータ生成関数、有限重み付きモデル、およびエルミート空間のテンソル積上のシンプレクティック空間とシーソー双対対。

### 数体の素点・アデール環と制限直積位相 | <!--ref:appendix#def-A-2|§{n}.4 定義 {n}.2-->[§A.4 定義 A.2](#def-A-2)<!--/ref-->
数体の有限素点・無限素点における完備化と、制限直積によるアデール環$\\mathbb{A}_F = \\mathbb{A}_{F, \\infty} \\times \\mathbb{A}_{F, f}$。
:::

### テンソル積$E \\otimes_{\\mathbb{Q}} \\mathbb{Q}_p$と総定値ユニタリ群のアデール保型形式・保型表現

<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->では、整基底による$\\mathbb{Q}_p^R$の上で有限アデール群$G_f$を構成し、ガウス整数上の$2$類$L_1, L_2$（$\\#\\Gamma_1 = 16,\\ \\#\\Gamma_2 = 8$）とベクトル\${}^t(2, -1)$を用いた質量重み付き内積およびテータ写像$\\Theta$を具体的に調べた。本節は同章および<!--ch:theta-kernels-seesaw..seesaw-theta-chains-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->・<!--ch:doubling-rallis-->[第76章](./ch76-doubling-method-and-rallis-formula.md)<!--/ch-->からの入口として、総定値ユニタリ群上の代数的保型形式をアデール群$G(\\mathbb{A}_F)$上の表現論へ接続する。まず<!--ref:algebraic-automorphic-forms#sec-64-1|第{n}章 §{n}.1-->[第64章 §64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-1)<!--/ref-->で整基底$\\mathcal{U} = (u_1, \\dots, u_R)$を用いて作った局所空間$V_p = \\mathbb{Q}_p^R$は基底に依らないテンソル積$V \\otimes_{\\mathbb{Q}} \\mathbb{Q}_p$の座標表示であり、同様に整数環の整基底から定めた$\\mathbb{Q}_p$-代数$E_p$は$E \\otimes_{\\mathbb{Q}} \\mathbb{Q}_p$に一致する。**アンドリュー・サザーランド**（Andrew V. Sutherland）の講義録[\`[Sut17]\`](../references/bibliography.md#bib-sut17)（Lecture 13 Theorem 13.5；<!--ref:prime-ideal-factorization#prop-53-1|第{n}章 命題 {n}.1-->[第53章 命題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#prop-53-1)<!--/ref-->の中国剰余定理の完備化版）が示す通り、これは$p$の上にある$E$の素点$w \\mid p$における完備化の直積への標準的な環同型

$$
E_p \\cong E \\otimes_{\\mathbb{Q}} \\mathbb{Q}_p \\cong \\prod_{w \\mid p} E_w
$$

を与える（<!--ref:algebraic-automorphic-forms#sec-64-3|第{n}章 §{n}.3-->[第64章 §64.3](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-3)<!--/ref-->で$\\mathbb{Q}_5[i] \\cong \\mathbb{Q}_5 \\times \\mathbb{Q}_5$に零因子$(i - \\alpha)(i + \\alpha) = 0$が現れたのは、$5 = (2 + i)(2 - i)$で素点$w \\mid 5$が$2$つに分かれるからにほかならない）。同様の同型を基礎総実体$F$の素点ごとに束ねることで、<!--ch:algebraic-automorphic-forms-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->の有限アデール群$G_f$は標準定義$G(\\mathbb{A}_{F, f}) = \\prod^{\\prime}_{v \\nmid \\infty} G(F_v)$と一致し、実素点成分のコンパクト群$G_\\infty := \\prod_{\\sigma\\colon F \\hookrightarrow \\mathbb{R}} G(F_\\sigma) \\cong \\mathrm{U}(r)^d$（<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (1)）と合わせてアデール群$G(\\mathbb{A}_F) := G_\\infty \\times G_f$が定まる。

ここで<!--ref:algebraic-automorphic-forms#def-64-2|第{n}章 定義 {n}.2-->[第64章 定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref-->の有限次元空間$M(K, W) \\cong \\bigoplus_{x \\in X_K} W^{\\Gamma_x}$（<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->）をアデール群$G(\\mathbb{A}_F)$上の関数空間へ引き上げるとき、**重み表現$(\\rho, W)$に対する不可欠な条件**が浮かび上がる。定義64.2では$(\\rho, W)$を離散群$G(F)$の任意の有限次元複素表現として許したが、一般の離散群表現がコンパクト群$G_\\infty$の連続表現へ延びるとは限らない。次の命題は、$\\rho$が連続表現からの制限として与えられるときに限る<!--mn:mn-A-10-->ことを明示しつつ、アデール空間への同型を確立する。

::: margin mn-A-10 | 離散表現から無限表現への条件 | 連続表現からの制限として与えられるときに限る
たとえば<!--ex:appendix#exr-A-4|問題 {n}.4-->[問題 A.4](../exercises/ex-appendix.md#exr-A-4)<!--/ex--> (2)と同じ$G(\\mathbb{Q}) = \\{z \\in \\mathbb{Q}(i)^\\times : \\overline{z}z = 1\\} \\subset G_\\infty = S^1$上の$1$次元表現$\\rho(z) := 2^{\\operatorname{ord}_{(2+i)}(z)}$は、$z_0 = \\frac{2+i}{2-i} \\in G(\\mathbb{Q})$の冪$z_0^k$上で$2^k$と非有界になるため、コンパクト群$S^1$の連続表現へ延長できません。命題A.2は無限成分を$G_\\infty$の作用で引き上げるため対象を$\\rho = \\rho_\\infty|_{G(F)}$に限りますが、離散群の一般の表現に対して何も扱えないと主張するものではありません。
:::

<a id="prop-A-2"></a>
> **命題 A.2（$G_\\infty$表現からの制限としての重みに対する$M(K, W)$のアデール引き上げ）**
> <!--ref:algebraic-automorphic-forms#def-64-2|第{n}章 定義 {n}.2-->[第64章 定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref-->の設定において、$G(F)$上の有限次元複素表現$(\\rho, W)$がコンパクト群$G_\\infty$の連続有限次元表現$\\rho_\\infty\\colon G_\\infty \\to \\mathrm{GL}_{\\mathbb{C}}(W)$の対角埋め込み$G(F) \\hookrightarrow G_\\infty$への制限$\\rho = \\rho_\\infty|_{G(F)}$として与えられていると仮定する。レベル$K \\subset G_f$に対して、関数$f \\in M(K, W)$にアデール関数
>
> $$
> F_f(g_\\infty, g_f) := \\rho_\\infty(g_\\infty)^{-1} f(g_f) \\qquad \\bigl((g_\\infty, g_f) \\in G_\\infty \\times G_f\\bigr)
> $$
>
> を対応させる写像$f \\mapsto F_f$は、$M(K, W)$から次の$3$条件を満たす関数$F\\colon G(\\mathbb{A}_F) \\to W$全体の空間$\\mathcal{A}(K, \\rho_\\infty)$への$\\mathbb{C}$-線形同型（逆写像は$F \\mapsto f_F$、ただし$f_F(g_f) := F(1_\\infty, g_f)$）である。
>
> 1. 全$\\gamma = (\\gamma_\\infty, \\gamma_f) \\in G(F)$と$(g_\\infty, g_f) \\in G(\\mathbb{A}_F)$に対し$F(\\gamma_\\infty g_\\infty, \\gamma_f g_f) = F(g_\\infty, g_f)$（対角$G(F)$左不変性）。
> 2. 全$k \\in K$に対し$F(g_\\infty, g_f k) = F(g_\\infty, g_f)$（レベル$K$右不変性）。
> 3. 全$u_\\infty \\in G_\\infty$に対し$F(g_\\infty u_\\infty, g_f) = \\rho_\\infty(u_\\infty)^{-1} F(g_\\infty, g_f)$（無限成分の右同変性）。

**証明.** まず$f \\in M(K, W)$に対して$F_f$が(1)–(3)を満たすことを確かめる。定義64.2の変換則$f(\\gamma_f g_f) = \\rho(\\gamma)f(g_f)$および仮定$\\rho(\\gamma) = \\rho_\\infty(\\gamma_\\infty)$を用いると、任意の$\\gamma \\in G(F)$に対し

$$
\\begin{aligned}
F_f(\\gamma_\\infty g_\\infty, \\gamma_f g_f)
&= \\rho_\\infty(\\gamma_\\infty g_\\infty)^{-1} f(\\gamma_f g_f) \\\\
&= \\rho_\\infty(g_\\infty)^{-1}\\rho_\\infty(\\gamma_\\infty)^{-1}\\rho(\\gamma)f(g_f) \\\\
&= \\rho_\\infty(g_\\infty)^{-1} f(g_f) = F_f(g_\\infty, g_f)
\\end{aligned}
$$

となり(1)が成り立つ。また$k \\in K$では$f(g_f k) = f(g_f)$より(2)が直ちに従い、$u_\\infty \\in G_\\infty$では$\\rho_\\infty(g_\\infty u_\\infty)^{-1} = \\rho_\\infty(u_\\infty)^{-1}\\rho_\\infty(g_\\infty)^{-1}$より

$$
F_f(g_\\infty u_\\infty, g_f) = \\rho_\\infty(u_\\infty)^{-1}\\rho_\\infty(g_\\infty)^{-1} f(g_f) = \\rho_\\infty(u_\\infty)^{-1} F_f(g_\\infty, g_f)
$$

となって(3)も成り立つ。

逆に$F \\in \\mathcal{A}(K, \\rho_\\infty)$から$f_F(g_f) := F(1_\\infty, g_f)$を定めると、(2)より$f_F(g_f k) = f_F(g_f)$であり、(1)と(3)を順に用いれば全$\\gamma \\in G(F)$で

$$
f_F(\\gamma_f g_f) = F(1_\\infty, \\gamma_f g_f) = F(\\gamma_\\infty^{-1}, g_f) = F(1_\\infty \\cdot \\gamma_\\infty^{-1}, g_f) = \\rho_\\infty(\\gamma_\\infty)F(1_\\infty, g_f) = \\rho(\\gamma)f_F(g_f)
$$

となるため$f_F \\in M(K, W)$である。さらに(3)から$F_{f_F}(g_\\infty, g_f) = \\rho_\\infty(g_\\infty)^{-1} F(1_\\infty, g_f) = F(g_\\infty, g_f)$、かつ$f_{F_f}(g_f) = \\rho_\\infty(1_\\infty)^{-1} f(g_f) = f(g_f)$となるから、双方が互いに逆な線形同型を与える。$\\blacksquare$

### 固定レベルを越えて群全体をどう作用させ、テータ核をどこで足すか

ここで「固定レベル空間$M(K, W)$」「群$G_f$・全群$G(\\mathbb{A}_F)$の表現」「既約保型表現」という階層と作用の範囲を順に区別しよう。まず固定レベルで有限アデール元$h_f \\in G_f$による右平行移動$R_{h_f}\\colon F \\mapsto F(\\cdot h_f)$を施すと、任意の$k \\in K$で$F\\bigl(g_\\infty, g_f(h_f k h_f^{-1})h_f\\bigr) = F(g_\\infty, g_f h_f k) = F(g_\\infty, g_f h_f)$となるため、右不変性のレベルは$K$から共役群$h_f K h_f^{-1}$へ動く。したがって$h_f$による右移動は普通は固定レベルを保たず、一方で$K$の正規化群の元なら保つ。これに対し、両側$K$-不変なヘッケ環によるヘッケ作用は固定レベルの空間$M(K, W) \\cong \\mathcal{A}(K, \\rho_\\infty)$を保つ。

次にレベル$K$を動かし、すべての開コンパクト部分群$K \\subset G_f$にわたる合併空間$M^\\infty(W) := \\bigcup_K \\mathcal{A}(K, \\rho_\\infty)$へ移れば、共役群$h_f K h_f^{-1}$も開コンパクト部分群ゆえ有限アデール群$G_f$の滑らかな右平行移動表現が得られる。しかし$W$-値関数$F \\in M^\\infty(W)$はなお命題A.2(3)の無限成分右同変性$F(g_\\infty u_\\infty, g_f) = \\rho_\\infty(u_\\infty)^{-1} F(g_\\infty, g_f)$に固定されているため、このままでは無限成分$u_\\infty \\in G_\\infty$の自由な右移動表現にはなっていない。

そこで全群$G(\\mathbb{A}_F) = G_\\infty \\times G_f$が右移動$(R_{(u_\\infty, h_f)}\\phi)(g) := \\phi\\bigl(g(u_\\infty, h_f)\\bigr)$で作用する舞台を得るには、双対空間$W^\\vee := \\operatorname{Hom}_{\\mathbb{C}}(W, \\mathbb{C})$の線形汎関数$\\ell \\in W^\\vee$とのペアリングによって定まるスカラー数値関数$\\phi_{F, \\ell}(g) := \\ell(F(g))$（$F \\in M^\\infty(W)$）をとり、それらの有限線形結合が張る部分空間$\\mathcal{A}_{\\mathrm{scal}}(\\rho_\\infty) := \\operatorname{Span}_{\\mathbb{C}}\\{\\phi_{F, \\ell} : F \\in M^\\infty(W),\\ \\ell \\in W^\\vee\\}$を考える。各$F \\in M^\\infty(W)$はある開コンパクト部分群$K \\subset G_f$の$\\mathcal{A}(K, \\rho_\\infty)$に属し、二重剰余類$X_K$の有限性（<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (4)）により有限個の代表元での値とコンパクト群$G_\\infty$上の連続表現$\\rho_\\infty$から決まるため、$\\phi_{F, \\ell}$は有限測度の商空間$G(F)\\backslash G(\\mathbb{A}_F)$上で有界可測となり$L^2\\bigl(G(F)\\backslash G(\\mathbb{A}_F)\\bigr)$に属する。また反傾表現$\\bigl(\\rho_\\infty^\\vee(u_\\infty)\\ell\\bigr)(w) := \\ell\\bigl(\\rho_\\infty(u_\\infty)^{-1}w\\bigr)$と命題A.2(3)から$R_{(u_\\infty, h_f)}\\phi_{F, \\ell} = \\phi_{R_{h_f}F,\\, \\rho_\\infty^\\vee(u_\\infty)\\ell}$となるため、$\\mathcal{A}_{\\mathrm{scal}}(\\rho_\\infty)$は全群$G(\\mathbb{A}_F)$の右移動で閉じ、無限成分の右$G_\\infty$-作用は反傾表現$\\rho_\\infty^\\vee$を通じて働く（有限次元表現$\\rho_\\infty$のこの空間は$\\rho_\\infty$に依る部分的断面であり、$L^2\\bigl(G(F)\\backslash G(\\mathbb{A}_F)\\bigr)$全体を得るにはあらゆる既約型にわたる直和と閉包を要する）。

なお、命題A.2および$1$次元ユニタリ群の具体例を含む<!--ex:appendix#exr-A-4|問題 {n}.4-->[問題 A.4](../exercises/ex-appendix.md#exr-A-4)<!--/ex--> (2)が証明したのは固定レベルでの引き上げと内積までであり、ここから先の既約表現への分解と局所因子については文献の紹介にとどめる。**ベネディクト・グロス**（Benedict H. Gross）[\`[Gro99]\`](../references/bibliography.md#bib-gro99)や**マシュー・グリーンバーグ**（Matthew Greenberg）＝**ジョン・ヴォイト**（John Voight）[\`[GV]\`](../references/bibliography.md#bib-gv)で扱う**代数的保型表現**とは、$L^2\\bigl(G(F)\\backslash G(\\mathbb{A}_F)\\bigr)$の右平行移動表現に現れる既約部分表現$\\pi \\cong \\pi_\\infty \\otimes \\bigotimes'_{v \\nmid \\infty} \\pi_v$のうち無限成分が有限次元代数的（連続）表現に属するものである。有限アデール成分$\\pi_f$の$K$-不変部分をとって固定レベルへ戻れば、固定レベル$K$と無限型$\\rho_\\infty$の空間$M(K, W)$は、対応する型と$\\pi_f^K \\ne \\{0\\}$を満たす既約保型表現の寄与を有限次元の断面として取り出す。

<!--ref:modular-forms-theta#def-59-2|第{n}章 定義 {n}.2-->[第59章 定義 59.2](./ch59-lattice-theta-and-modular-forms.md#def-59-2)<!--/ref-->の古典的モジュラー形式$M_k(\\mathrm{SL}_2(\\mathbb{Z}))$と<!--ref:mass-inner-product-theta#thm-65-2|第{n}章 定理 {n}.2-->[第65章 定理 65.2](./ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref-->の接続も、レベルと重さの条件を限定すると明瞭に見渡せる。古典的なレベル$1$（極大開コンパクト部分群$\\mathrm{GL}_2(\\widehat{\\mathbb{Z}})$、フルモジュラー群$\\mathrm{SL}_2(\\mathbb{Z})$）と正則整数重さ$k$の空間$M_k(\\mathrm{SL}_2(\\mathbb{Z}))$では、$\\det\\colon \\mathrm{GL}_2(\\widehat{\\mathbb{Z}}) \\twoheadrightarrow \\widehat{\\mathbb{Z}}^\\times$の全射性と$\\mathrm{SL}_2$に対する強い近似定理により単一の剰余類分解$\\mathrm{GL}_2(\\mathbb{A}_{\\mathbb{Q}}) = \\mathrm{GL}_2(\\mathbb{Q})\\bigl(\\mathrm{GL}_2(\\mathbb{R})^+ \\times \\mathrm{GL}_2(\\widehat{\\mathbb{Z}})\\bigr)$が成り立つため、無限素点$\\mathrm{GL}_2(\\mathbb{R})^+/\\mathbb{R}_{>0}\\mathrm{SO}(2) \\cong \\mathbb{H}$上で尖点$\\infty$での正則性（定義59.2(3)）を満たす$\\mathrm{SL}_2(\\mathbb{Z})$-同変正則関数$1$本だけで正則モジュラー形式に対応するアデール保型形式を表せる（一般の合同レベル$K \\subset \\mathrm{GL}_2(\\widehat{\\mathbb{Z}})$でも単一成分に帰着するのは$\\det(K) = \\widehat{\\mathbb{Z}}^\\times$の場合に限られ、また無限素点にはマース形式のような非正則表現型も別に存在する）。これに対し総定値ユニタリ群では、$G_\\infty$がコンパクトであって強い近似定理が成り立たないため、基準レベル$K_0$ですら複数の格子類からなる有限集合$X_{K_0} = G(F)\\backslash G_f/K_0$（たとえば<!--ref:algebraic-automorphic-forms#sec-64-3|第{n}章 §{n}.3-->[第64章 §64.3](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-3)<!--/ref-->の$L_1, L_2$）上の関数が本質的に必要となったのである。

また<!--ref:theta-kernels-seesaw#sec-70-3|第{n}章 §{n}.3-->[第70章 §70.3](./ch70-theta-kernels-and-seesaw-duality.md#sec-70-3)<!--/ref-->で導入したシンプレクティック空間$(\\mathbb{W}, B)$（$\\mathbb{W} = V \\otimes_E V'$）上のテータ核については、シュレーディンガー模型における和の範囲に厳格な注意が要る。**完全偏極**（complete polarization）$\\mathbb{W} = \\mathbb{X} \\oplus \\mathbb{Y}$（互いに相補的な極大全等方$F$-部分空間への直和分解、$\\dim_F \\mathbb{X} = \\dim_F \\mathbb{Y} = \\frac{1}{2}\\dim_F \\mathbb{W}$）を$1$つ選んで構成するシュレーディンガー模型では、**ヴェイユ**（[\`[Weil1964]\`](../references/bibliography.md#bib-weil1964)）の表現$\\omega_\\psi$（一般にはメタプレクティック二重被覆上の表現、適切な分裂指標をとったユニタリ双対対では群の直積上の表現）は全空間$\\mathbb{W}$ではなく半分次元の極大全等方部分空間上のシュワルツ＝ブリュア空間$\\mathcal{S}\\bigl(\\mathbb{X}(\\mathbb{A}_F)\\bigr)$に作用する（たとえば<!--ref:doubling-rallis#sec-76-3|第{n}章 §{n}.3-->[第76章 §76.3](./ch76-doubling-method-and-rallis-formula.md#sec-76-3)<!--/ref-->の二重化空間のシュレーディンガー模型における半分次元の$\\operatorname{Hom}_E(V, W)(\\mathbb{A}_F)$；なお同章の$W$は相手側のエルミート空間であり、本節の重み表現空間$W$やシンプレクティック空間$\\mathbb{W}$とは別である）。この模型の$2$変数テータ核は、試験関数$\\varphi \\in \\mathcal{S}\\bigl(\\mathbb{X}(\\mathbb{A}_F)\\bigr)$に対して全空間$\\mathbb{W}(F)$ではなく**半分次元の極大全等方部分空間の有理点$x \\in \\mathbb{X}(F)$にわたって和をとる**

$$
\\theta_\\varphi(g, g') := \\sum_{x \\in \\mathbb{X}(F)} \\bigl(\\omega_\\psi(g, g')\\varphi\\bigr)(x)
$$

として定義される。この式が定める$\\theta_\\varphi(g, g')$は、双対対をなす$2$つの群それぞれの有理点に関して左不変な$2$変数の保型関数であり、一方の群上の保型形式を積分によって他方の群へ移す積分核を表している。

この$\\theta_\\varphi(g, g')$が、**ロジャー・ハウ**（Roger Howe）[\`[How79]\`](../references/bibliography.md#bib-how79)と**スティーヴン・クドラ**（Stephen S. Kudla）[\`[Kud84]\`](../references/bibliography.md#bib-kud84)による双対対の理論、および<!--ch:doubling-rallis-->[第76章](./ch76-doubling-method-and-rallis-formula.md)<!--/ch-->で扱う**スティーヴン・ラリス**（Stephen Rallis）[\`[Ral84]\`](../references/bibliography.md#bib-ral84)の二重化法における積分リフトの核である。とくに<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->の交差シーソー図式では、可換な斜めの組ごとに定まる$2$つのテータ核を共通部分上で一致させることで内積を移し替える。また2026年の証明では、**レヴェント・アルポゲ**（Levent Alpöge）らの原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)、ならびに**ルーク・サーナウ**（Luke Sernau）らの短縮版Lean 4形式化[\`[Ser26]\`](../references/bibliography.md#bib-ser26)と**マイケル・ルビンスタイン**（Michael Rubinstein）の短縮版解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26)において、連鎖テータリフトの枠組みが定式化された。<!--ref:mass-inner-product-theta#thm-65-2|第{n}章 定理 {n}.2-->[第65章 定理 65.2](./ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref-->で見た格子テータ級数をはじめとする本書のテータ核は、このアデール表現論が指し示すリフトと内積の構造を有限集合$X_K$上の明示的な和と格子のテータ係数へ落とし込んだものである。

これらの対応を見渡してから本編へ戻ると、各章の有限和が担う表現論的な意味がいっそう読みやすくなる。<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->では二重剰余類$X_K$上の質量重み付き内積と格子テータ写像がアデール保型形式の有限次元断面として見通せ、$1$次元ユニタリ群での具体例と内積の比較は<!--ex:appendix#exr-A-4|問題 {n}.4-->[問題 A.4](../exercises/ex-appendix.md#exr-A-4)<!--/ex--> (2)でも確かめられる。さらに<!--ch:theta-kernels-seesaw..seesaw-theta-chains-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->ではシンプレクティック双対対上のテータ核と交差シーソー図式による随伴等式の由来が、<!--ch:doubling-rallis-->[第76章](./ch76-doubling-method-and-rallis-formula.md)<!--/ch-->では二重化空間の偏極からラリス内積公式へ至る道筋が明瞭になる。

---

<a id="sec-A-6"></a>
## §A.6 演習問題

---

<a id="col-A-01"></a>
::: info 章末余白コラム：手計算の灯を消さないための抽象化——積分からEGA I、そしてラングランズの手紙へ
現代数学の標準的な教科書を開くと、ボレル$\\sigma$-加法族、超関数、スキーム、アデール群といった抽象的な定義が冒頭から並び、これから何を計算しようとしているのか見失いそうになることがある。しかし本書の補遺でたどってきた通り、それらの定義はいずれも「具体的な対象を手で計算して見つけた事実を、極限や係数体の拡大の向こう側でも壊さずに持ち運ぶため」に選び抜かれた器であった。

解析学の側をふり返ろう。1854年、**ベルンハルト・リーマン**（Bernhard Riemann）は三角級数の表現可能性を問う教授資格請求論文[\`[Rie1854]\`](../references/bibliography.md#bib-rie1854)において有界関数に対するリーマン可積分条件を定式化したが、その枠組みは「各点極限で可積分性が壊れる」「二乗ノルムのもとで連続関数空間が閉じていない」という壁を抱えていた。1902年の学位論文『積分・長さ・面積』[\`[Leb1902]\`](../references/bibliography.md#bib-leb1902)で**アンリ・ルベーグ**（Henri Lebesgue）は定義域の区間分割ではなく値域側の分割と可算加法性へ発想を移し、点の集合としての大きさゼロを明確に切り離した。

さらに1910年の**ミシェル・プランシュレル**（Michel Plancherel）[\`[Pla1910]\`](../references/bibliography.md#bib-pla1910)は$L^2$完備性のうえでフーリエ変換をユニタリ対称性として整理し、1950年から1951年にかけてシュワルツは主著『超関数論』[\`[Sch50]\`](../references/bibliography.md#bib-sch50)によって、階段関数の微分（跳びの点では通常の点値を持たない）やディラックの質量$\\delta_n$をも滑らかな試験関数とのペアリングという一つの舞台に統合した。

代数学と数論の側でも同じ精神が貫かれている。1960年、**アレクサンドル・グロタンディーク**（Alexander Grothendieck）は**ジャン・ディユドネ**（Jean Dieudonné）の協力を得て『代数幾何学原論』I（EGA I）「スキームの言葉」[\`[EGAI60]\`](../references/bibliography.md#bib-egai60)を世に出した。可換環$R$の素イデアル全体$\\operatorname{Spec} R$を幾何学的空間と見なすこの定義によって、有限体$\\mathbb{F}_q$上で有理点としては姿を現さなかった次数$e$の閉点も、整数環$\\mathbb{Z}[i]$の素イデアル分解も、拡大体や局所化に対応する射の引き戻しとして一点の曖昧さもなく扱えるようになった。

そして1967年1月、**ロバート・ラングランズ**（Robert P. Langlands）がヴェイユに宛てた有名な手紙[\`[Lang67]\`](../references/bibliography.md#bib-lang67)は、アデール環とイデール類群を舞台に、ヘッケの量指標や古典的モジュラー形式を統一的な保型表現と$L$関数の言葉へ織り上げた。後年2026年11月の形式証明でも、アルポゲの概説ノート[\`[Alp26]\`](../references/bibliography.md#bib-alp26)は有限体上のステパノフ法の整数版代替としてユニタリ群間の連鎖テータリフトの戦略を提示しており、サーナウによる短縮版形式化[\`[Ser26]\`](../references/bibliography.md#bib-ser26)や**レオニダス・アスキアナキス**（Leonidas Askianakis）の監査研究[\`[Ask26]\`](../references/bibliography.md#bib-ask26)は、既存のテータ対応・ラリス内積公式・ベーレント構成などと有限集合$X_K$上の類和・局所条件を再結合して構築された論理構造を記録している。抽象的な定義とは手計算を覆い隠す幕ではなく、$[0, 1]$の階段や$\\mathbb{F}_5$の曲線や$\\mathbb{Z}[i]$の素元で灯した小さな明かりを、数学全体の見取り図へとつなぎ止めるための架け橋なのである。
:::
`,a=`# 巻末補遺 演習問題

<a id="exr-A-1"></a>
### 問題 A.1（$C([0, 1])$の$L^2$非完備性と条件収束広義積分の非ルベーグ可積分性）

<!--ref:appendix#sec-A-1|{label} §{n}.1-->[巻末補遺 §A.1](../chapters/appendix.md#sec-A-1)<!--/ref-->のルベーグ空間とリーマン積分の比較に関して、次の問いに答えよ。

(1) 各整数$n \\ge 3$に対し、連続関数$g_n \\in C([0, 1])$を

$$
g_n(x) := \\begin{cases}
1 & \\bigl(0 \\le x \\le \\frac{1}{2} - \\frac{1}{n}\\bigr), \\\\
1 - n\\!\\left(x - \\frac{1}{2} + \\frac{1}{n}\\right) & \\bigl(\\frac{1}{2} - \\frac{1}{n} \\le x \\le \\frac{1}{2}\\bigr), \\\\
0 & \\bigl(\\frac{1}{2} \\le x \\le 1\\bigr)
\\end{cases}
$$

と定め、$\\varphi := \\mathbf{1}_{[0, 1/2)}$とおく。$C([0, 1])$上でノルム（区分的連続関数上では半ノルム）を定める$\\lVert h\\rVert_2 := \\bigl(\\int_0^1 \\lvert h(x)\\rvert^2\\,dx\\bigr)^{1/2}$について$\\lVert g_n - \\varphi\\rVert_2^2 = \\frac{1}{3n}$を示して$\\{g_n\\}$が$L^2$ノルムのコーシー列であることを確かめ、さらに$\\int_0^1 \\lvert g(x) - \\varphi(x)\\rvert^2\\,dx = 0$を満たす連続関数$g \\in C([0, 1])$は存在しないことを連続性から初等的に証明せよ。

(2) 関数$f(x) := \\frac{\\sin x}{x}$（$x \\ge \\pi$）について、部分積分により広義リーマン積分$\\lim_{R \\to \\infty}\\int_\\pi^R \\frac{\\sin x}{x}\\,dx$が有限値に収束することを示し、一方で$\\int_\\pi^\\infty \\frac{\\lvert\\sin x\\rvert}{x}\\,dx = +\\infty$、すなわち$f \\notin L^1((\\pi, \\infty))$を証明せよ。

::: details ヒント
(1) $g_n - \\varphi$が非零となる小区間上で$2$乗を直接積分し、非存在は$[0, \\frac{1}{2})$と$(\\frac{1}{2}, 1]$でそれぞれ値が定まることを連続点の近傍での正値積分で導きます。

(2) 収束には$\\sin x = (-\\cos x)'$を部分積分して$O(x^{-2})$の絶対収束積分へ落とし、発散には区間$[\\pi, N\\pi]$を長さ$\\pi$の小区間$[k\\pi, (k+1)\\pi]$に分割して$\\frac{1}{x} \\ge \\frac{1}{(k+1)\\pi}$で下から抑えます。
:::

::: details 解答
**(1)** $x \\in [0, \\frac{1}{2} - \\frac{1}{n}]$では$g_n(x) = 1 = \\varphi(x)$、$x \\in [\\frac{1}{2}, 1]$では$g_n(x) = 0 = \\varphi(x)$である。残る区間$[\\frac{1}{2} - \\frac{1}{n}, \\frac{1}{2})$上では$\\varphi(x) = 1$ゆえ$g_n(x) - \\varphi(x) = -n(x - \\frac{1}{2} + \\frac{1}{n})$、あるいは$t := \\frac{1}{2} - x \\in (0, \\frac{1}{n}]$とおけば$\\lvert g_n(x) - \\varphi(x)\\rvert = 1 - nt$となる。よって直接積分すると

$$
\\begin{aligned}
\\lVert g_n - \\varphi\\rVert_2^2
&= \\int_{1/2 - 1/n}^{1/2} n^2\\!\\left(x - \\frac{1}{2} + \\frac{1}{n}\\right)^2 dx \\\\
&= \\int_0^{1/n} (1 - nt)^2\\,dt \\\\
&= \\left[-\\frac{(1 - nt)^3}{3n}\\right]_0^{1/n} = \\frac{1}{3n}
\\end{aligned}
$$

を得る。したがって任意の$n, m \\ge 3$に対し、区分的連続関数上の三角不等式より

$$
\\lVert g_n - g_m\\rVert_2 \\le \\lVert g_n - \\varphi\\rVert_2 + \\lVert g_m - \\varphi\\rVert_2 = \\frac{1}{\\sqrt{3n}} + \\frac{1}{\\sqrt{3m}} \\xrightarrow{n, m \\to \\infty} 0
$$

となり、$\\{g_n\\}_{n \\ge 3}$は$C([0, 1])$内の$L^2$コーシー列である。

次に$\\lVert g_n - g\\rVert_2 \\to 0$となる$g \\in C([0, 1])$が存在したと仮定すると、$\\lVert g - \\varphi\\rVert_2 \\le \\lVert g - g_n\\rVert_2 + \\frac{1}{\\sqrt{3n}} \\to 0$より$\\int_0^1 \\lvert g(x) - \\varphi(x)\\rvert^2\\,dx = 0$が成り立つ。もしある$x_0 \\in [0, \\frac{1}{2})$で$g(x_0) \\ne 1$ならば、$\\varepsilon := \\lvert g(x_0) - 1\\rvert > 0$に対して$g$の連続性から正数$\\delta > 0$と長さ$L > 0$の区間$J \\subseteq [0, \\frac{1}{2}) \\cap [x_0 - \\delta, x_0 + \\delta]$がとれて、全$x \\in J$で$\\lvert g(x) - 1\\rvert \\ge \\frac{\\varepsilon}{2}$を満たす。すると

$$
\\int_0^1 \\lvert g(x) - \\varphi(x)\\rvert^2\\,dx \\ge \\int_J \\lvert g(x) - 1\\rvert^2\\,dx \\ge \\frac{L\\varepsilon^2}{4} > 0
$$

となって矛盾するため、すべての$x \\in [0, \\frac{1}{2})$で$g(x) = 1$でなければならない。まったく同様に$x \\in (\\frac{1}{2}, 1]$上でも$g(x) = 0$が強制される。しかし$g$は$x = \\frac{1}{2}$で連続なので左極限$g(\\frac{1}{2}) = \\lim_{x \\to 1/2^-} g(x) = 1$と右極限$g(\\frac{1}{2}) = \\lim_{x \\to 1/2^+} g(x) = 0$が一致するはずであり、$1 = 0$という矛盾に至る。ゆえに$C([0, 1])$は$\\lVert\\cdot\\rVert_2$に関して完備でない。

**(2)** 任意の$R > \\pi$に対して部分積分を行うと、$\\sin x = (-\\cos x)'$より

$$
\\begin{aligned}
\\int_\\pi^R \\frac{\\sin x}{x}\\,dx
&= \\left[-\\frac{\\cos x}{x}\\right]_\\pi^R - \\int_\\pi^R \\frac{\\cos x}{x^2}\\,dx \\\\
&= -\\frac{1}{\\pi} - \\frac{\\cos R}{R} - \\int_\\pi^R \\frac{\\cos x}{x^2}\\,dx
\\end{aligned}
$$

となる。$R \\to \\infty$で$\\lvert \\frac{\\cos R}{R}\\rvert \\le \\frac{1}{R} \\to 0$であり、また$\\lvert \\frac{\\cos x}{x^2}\\rvert \\le \\frac{1}{x^2}$かつ$\\int_\\pi^\\infty x^{-2}\\,dx = \\frac{1}{\\pi} < \\infty$であるから広義積分$\\int_\\pi^\\infty \\frac{\\cos x}{x^2}\\,dx$は絶対収束する。よって$\\lim_{R \\to \\infty}\\int_\\pi^R \\frac{\\sin x}{x}\\,dx = -\\frac{1}{\\pi} - \\int_\\pi^\\infty \\frac{\\cos x}{x^2}\\,dx$が有限値として存在する。

一方、各整数$k \\ge 1$と区間$x \\in [k\\pi, (k + 1)\\pi]$では$\\frac{1}{x} \\ge \\frac{1}{(k + 1)\\pi}$かつ$\\int_{k\\pi}^{(k+1)\\pi} \\lvert\\sin x\\rvert\\,dx = \\int_0^\\pi \\sin u\\,du = 2$であるため、

$$
\\int_{k\\pi}^{(k+1)\\pi} \\frac{\\lvert\\sin x\\rvert}{x}\\,dx \\ge \\frac{1}{(k + 1)\\pi}\\int_{k\\pi}^{(k+1)\\pi}\\lvert\\sin x\\rvert\\,dx = \\frac{2}{(k + 1)\\pi}
$$

が成り立つ。任意の整数$N \\ge 2$に対して$k = 1, \\dots, N - 1$で和をとれば

$$
\\int_\\pi^{N\\pi} \\frac{\\lvert\\sin x\\rvert}{x}\\,dx = \\sum_{k=1}^{N-1}\\int_{k\\pi}^{(k+1)\\pi} \\frac{\\lvert\\sin x\\rvert}{x}\\,dx \\ge \\frac{2}{\\pi}\\sum_{k=1}^{N-1} \\frac{1}{k + 1} \\xrightarrow{N \\to \\infty} +\\infty
$$

となる（調和級数の発散）。したがって$\\int_\\pi^\\infty \\lvert f(x)\\rvert\\,dx = +\\infty$であり、$f \\notin L^1((\\pi, \\infty))$である。
:::

---

<a id="exr-A-2"></a>
### 問題 A.2（ディラック超関数の非正則性・$e^x$の非緩増加性と離散測度の端点計算）

<!--ref:appendix#sec-A-2|{label} §{n}.2-->[巻末補遺 §A.2](../chapters/appendix.md#sec-A-2)<!--/ref-->の超関数および離散ボレル測度に関して、次の問いに答えよ。

(1) 任意の$f \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$が定める<!--ref:appendix#thm-A-2|{label} 定理 {n}.2-->[巻末補遺 定理 A.2](../chapters/appendix.md#thm-A-2)<!--/ref-->の正則超関数$T_f \\in \\mathcal{D}'(\\mathbb{R})$について、次の2点を証明せよ。
- (a) ディラック超関数$\\delta_0 \\in \\mathcal{D}'(\\mathbb{R})$（$\\langle\\delta_0, \\varphi\\rangle := \\varphi(0)$）は、どのような$f \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$に対しても$\\delta_0 = T_f$と表せない。
- (b) $f(x) := e^x \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$は$T_f \\in \\mathcal{D}'(\\mathbb{R})$を定めるが、シュワルツ空間$\\mathcal{S}(\\mathbb{R})$上の連続線形汎関数（<!--ref:distributions-weil#def-24-2|第{n}章 定義 {n}.2-->[第24章 定義 24.2](../chapters/ch24-distributions-and-weil-explicit-formula.md#def-24-2)<!--/ref-->の緩増加超関数空間$\\mathcal{S}'(\\mathbb{R})$の元）へ延長できない。

(2) フォン・マンゴルト関数$a_n := \\Lambda(n)$が定める離散測度$\\mu = \\sum_{n=1}^\\infty \\Lambda(n)\\delta_n$と右連続階段$A(t) := \\psi(t) = \\sum_{1 \\le n \\le t}\\Lambda(n)$を区間$[1, 3]$上で考える。関数$f_0(t) := t^2$と、$t = 2$のみ値を変えた$f_1(t)$（$t \\ne 2$で$t^2$、$f_1(2) := 0$）に対して、$\\int_1^3 f_j(t)\\,dt$、$\\int_{(1, 3]} f_j(t)\\,d\\mu(t)$、$\\int_{[1, 3]} f_j(t)\\,d\\mu(t)$の値をそれぞれ求めよ（さらに$a_1$のみ一般の値に変えたときの$\\int_{[1, 3]} - \\int_{(1, 3]}$の差も述べよ）。また階段状の試験関数$h(t) := \\mathbf{1}_{[2, 3]}(t)$と分割幅$\\max_{1 \\le k \\le N}(t_k - t_{k-1}) < 1$を満たす分割$1 = t_0 < t_1 < \\cdots < t_N = 3$（各$k = 1, \\dots, N - 1$で$t_k \\notin \\mathbb{Z}$かつ$t_{r-1} < 2 < t_r$；よって$1 \\le r < N$）に対し、リーマン＝スティルチェス和$\\sum_{k=1}^N h(\\xi_k)\\bigl(\\psi(t_k) - \\psi(t_{k-1})\\bigr)$が代表点$\\xi_r \\in [t_{r-1}, t_r]$の選び方でどの$2$つの値を取りうるかを示し、分割幅$\\to 0$で一意な極限をもたないことを確かめた上で$\\int_{(1, 3]} h(t)\\,d\\mu(t)$と比べよ。

::: details ヒント
(1) (a) $\\eta_0(0) = 1$・台$[-1, 1]$のテスト関数を$k$倍に縮めた$\\eta_0(kx)$に優収束定理を適用します。(b) <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](../chapters/ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->の$\\rho_1 \\in C_c^\\infty(\\mathbb{R})$を平行移動した$\\varphi_j(x) := e^{-j/2}\\rho_1(x - j)$について半ノルム$p_{m, k}(\\varphi_j)$と$\\langle T_f, \\varphi_j\\rangle$を比較します。

(2) $\\Lambda(1) = 0,\\ \\Lambda(2) = \\log 2,\\ \\Lambda(3) = \\log 3$を用います。$k = r$番目の小区間$[t_{r-1}, t_r]$では$\\psi$が$t = 2$で跳躍$\\log 2$をもち、同じ点$2$で$h$も不連続になるため、$\\xi_r < 2$か$\\xi_r \\ge 2$かで和の値が変わります。
:::

::: details 解答
**(1)** **(a)** $\\delta_0 = T_f$となる$f \\in L^1_{\\mathrm{loc}}(\\mathbb{R})$が存在したと仮定する。<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](../chapters/ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref--> (2)の明示式$\\rho_1(x) = \\eta(1 - x^2)/I_\\beta \\in C_c^\\infty(\\mathbb{R})$（$\\rho_1 \\ge 0$、$\\operatorname{supp}\\rho_1 = [-1, 1]$）をとると$\\rho_1(0) = e^{-1}/I_\\beta > 0$であるから、$\\eta_0(x) := \\rho_1(x)/\\rho_1(0) \\in \\mathcal{D}(\\mathbb{R})$（$\\eta_0(0) = 1$、$0 \\le \\eta_0 \\le M_0 := \\lVert\\eta_0\\rVert_\\infty$、$\\operatorname{supp}\\eta_0 = [-1, 1]$）が構成できる。各整数$k \\ge 1$に対し$\\varphi_k(x) := \\eta_0(kx) \\in \\mathcal{D}(\\mathbb{R})$とおけば、$\\langle\\delta_0, \\varphi_k\\rangle = \\eta_0(0) = 1$である。

一方、すべての$k \\ge 1$で$\\operatorname{supp}\\varphi_k = [-1/k, 1/k] \\subseteq [-1, 1]$ゆえ$\\lvert f(x)\\varphi_k(x)\\rvert \\le M_0\\lvert f(x)\\rvert\\mathbf{1}_{[-1, 1]}(x) \\in L^1(\\mathbb{R})$であり、かつすべての$x \\ne 0$（よってa.e.）で$k > \\lvert x\\rvert^{-1}$とすれば$\\varphi_k(x) = 0$となる。したがって優収束定理により

$$
1 = \\langle\\delta_0, \\varphi_k\\rangle = \\langle T_f, \\varphi_k\\rangle = \\int_{\\mathbb{R}} f(x)\\varphi_k(x)\\,dx \\xrightarrow{k \\to \\infty} 0
$$

という矛盾を得る。ゆえに$\\delta_0$は正則超関数ではない。

**(b)** $e^x$は連続ゆえ$L^1_{\\mathrm{loc}}(\\mathbb{R})$に属し、定理A.2(1)から$T_f \\in \\mathcal{D}'(\\mathbb{R})$である。いま<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](../chapters/ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->の$\\rho_1 \\in C_c^\\infty(\\mathbb{R})$（$\\rho_1 \\ge 0$、$\\operatorname{supp}\\rho_1 = [-1, 1]$、$\\int_{-1}^1 \\rho_1(t)\\,dt = 1$）を用いて、各整数$j \\in \\mathbb{N}$に対し

$$
\\varphi_j(x) := e^{-j/2}\\rho_1(x - j) \\in \\mathcal{D}(\\mathbb{R}) \\subset \\mathcal{S}(\\mathbb{R})
$$

と定める。$\\operatorname{supp}\\varphi_j = [j - 1, j + 1]$上で$1 + \\lvert x\\rvert \\le j + 2$が成り立つから、<!--ref:distributions-weil#def-24-2|第{n}章 定義 {n}.2-->[第24章 定義 24.2](../chapters/ch24-distributions-and-weil-explicit-formula.md#def-24-2)<!--/ref-->の任意の非負整数$m, k \\in \\mathbb{Z}_{\\ge 0}$に対して半ノルムは

$$
p_{m, k}(\\varphi_j) = \\sup_{x \\in [j - 1, j + 1]} (1 + \\lvert x\\rvert)^m \\bigl\\lvert\\varphi_j^{(k)}(x)\\bigr\\rvert \\le (j + 2)^m e^{-j/2} \\lVert\\rho_1^{(k)}\\rVert_\\infty \\xrightarrow{j \\to \\infty} 0
$$

となり、$\\varphi_j \\xrightarrow{\\mathcal{S}} 0$である。もし$T_f$が$\\widetilde{T} \\in \\mathcal{S}'(\\mathbb{R})$へ延長できたなら、列連続性により$\\langle\\widetilde{T}, \\varphi_j\\rangle \\to 0$となるはずである。ところが$[j - 1, j + 1]$上で$e^x \\ge e^{j - 1}$かつ$\\rho_1 \\ge 0$ゆえ

$$
\\langle T_f, \\varphi_j\\rangle = \\int_{j - 1}^{j + 1} e^x e^{-j/2}\\rho_1(x - j)\\,dx \\ge e^{j/2 - 1}\\int_{-1}^1 \\rho_1(t)\\,dt = e^{j/2 - 1} \\xrightarrow{j \\to \\infty} +\\infty
$$

となって矛盾する。よって$T_{e^x}$は$\\mathcal{S}'(\\mathbb{R})$の元へ延長できない。

**(2)** 一点集合$\\{2\\}$のルベーグ測度は$0$であるため、$\\int_1^3 f_0(t)\\,dt = \\int_1^3 f_1(t)\\,dt = \\bigl[\\frac{t^3}{3}\\bigr]_1^3 = \\frac{26}{3}$と一致する。これに対し、$\\Lambda(1) = 0,\\ \\Lambda(2) = \\log 2,\\ \\Lambda(3) = \\log 3$を用いると、半開区間$(1, 3]$に含まれる整数は$n = 2, 3$であるから

$$
\\begin{aligned}
\\int_{(1, 3]} f_0(t)\\,d\\mu(t) &= \\Lambda(2)f_0(2) + \\Lambda(3)f_0(3) = 4\\log 2 + 9\\log 3, \\\\
\\int_{(1, 3]} f_1(t)\\,d\\mu(t) &= \\Lambda(2)f_1(2) + \\Lambda(3)f_1(3) = 9\\log 3
\\end{aligned}
$$

となり、$t = 2$の一点の変更で積分の値が$4\\log 2$だけ変わる。また$\\Lambda(1) = 0$のため$[1, 3]$と$(1, 3]$で値は変わらず$\\int_{[1, 3]} f_0\\,d\\mu = 4\\log 2 + 9\\log 3$、$\\int_{[1, 3]} f_1\\,d\\mu = 9\\log 3$であるが、一般に$n = 1$に質量$a_1$が載っていれば$\\int_{[1, 3]} f_j\\,d\\mu - \\int_{(1, 3]} f_j\\,d\\mu = a_1 f_j(1) = a_1$だけの差が生じる。

次に$h(t) = \\mathbf{1}_{[2, 3]}(t)$と与えられた分割を考える。分割幅$\\max_{1 \\le k \\le N}(t_k - t_{k-1}) < 1$と$t_{r-1} < 2$から$t_r < t_{r-1} + 1 < 3 = t_N$となるため$1 \\le r < N$であり、$2 \\in (t_{r-1}, t_r)$と$3 \\in (t_{N-1}, 3]$は別の小区間に含まれる。また$t_k \\notin \\mathbb{Z}$（$1 \\le k \\le N - 1$）より分点が整数と重ならず、$k < r$では$[t_{k-1}, t_k] \\subset [1, 2)$ゆえ$h(\\xi_k) = 0$、$k > r$では$[t_{k-1}, t_k] \\subset (2, 3]$ゆえ$h(\\xi_k) = 1$となって

$$
\\sum_{k = r + 1}^N h(\\xi_k)\\bigl(\\psi(t_k) - \\psi(t_{k-1})\\bigr) = \\psi(3) - \\psi(t_r) = \\log 3
$$

を得る（$3 \\in (t_{N-1}, 3]$で唯一の跳躍$\\Lambda(3) = \\log 3$が拾われる）。一方、$k = r$番目の小区間$[t_{r-1}, t_r]$では$\\psi(t_r) - \\psi(t_{r-1}) = \\Lambda(2) = \\log 2$となるため、和全体は代表点$\\xi_r \\in [t_{r-1}, t_r]$に応じて

$$
\\sum_{k=1}^N h(\\xi_k)\\bigl(\\psi(t_k) - \\psi(t_{k-1})\\bigr) = \\begin{cases}
\\log 3 & (\\xi_r < 2), \\\\
\\log 2 + \\log 3 = \\log 6 & (\\xi_r \\ge 2)
\\end{cases}
$$

となる。したがって分割幅$\\max_{1 \\le k \\le N}(t_k - t_{k-1}) < 1$をどれだけ小さくしても代表点$\\xi_r$の選び方で$\\log 3$と$\\log 6$の$2$値を取りうるため、リーマン＝スティルチェス和は分割幅$\\to 0$で一意な極限をもたない。他方、<!--ref:appendix#sec-A-2|{label} §{n}.2-->[巻末補遺 §A.2](../chapters/appendix.md#sec-A-2)<!--/ref-->の式$\\text{(A.1)}$のルベーグ＝スティルチェス積分は有界ボレル関数$h$に対しても曖昧さなく定まり、

$$
\\int_{(1, 3]} h(t)\\,d\\mu(t) = \\Lambda(2)h(2) + \\Lambda(3)h(3) = \\log 2 + \\log 3 = \\log 6
$$

と確定する。
:::

---

<a id="exr-A-3"></a>
### 問題 A.3（$\\mathbb{F}_5$上の$4$次二重被覆$y^2 = 2x^4 + 1$の無限遠解消・跡公式と次数$2$閉点）

$\\mathbb{F}_5$上の多項式$f(x) := 2x^4 + 1 \\in \\mathbb{F}_5[x]$が定める<!--ref:curve-models-zeta#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](../chapters/ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->の滑らかな射影曲線$C$（$d = 4,\\ g = 1,\\ m = 2$；定数項の異なる曲線$y^2 = 2(x^4 - 1)$は<!--ex:curve-models-zeta#exr-36-1|第{n}章 問題 {n}.1-->[第36章 問題 36.1](./ex36.md#exr-36-1)<!--/ex-->を参照）について、次の問いに答えよ。

(1) $f(x)$が$\\mathbb{F}_5[x]$で無平方であることを示し、平面射影閉包$Y^2 Z^2 - 2X^4 - Z^4 = 0 \\subset \\mathbb{P}^2_{\\mathbb{F}_5}$の無限遠点$[0 : 1 : 0]$がアフィン座標$Y = 1$で特異点となる一方、<!--ref:appendix#sec-A-3|{label} §{n}.3-->[巻末補遺 §A.3](../chapters/appendix.md#sec-A-3)<!--/ref-->の無限遠チャート$U_\\infty = \\operatorname{Spec} R_\\infty$の$w = 0$上は非特異であり、極大イデアル$\\mathfrak{m}_\\infty := (w, z^2 - 2) \\subset R_\\infty$が剰余体$\\kappa(P_\\infty) \\cong \\mathbb{F}_{25}$をもつただ$1$つの次数$2$閉点$P_\\infty$を定め、$N_1^\\infty = 0,\\ N_2^\\infty = 2$となることを示せ。

(2) $N_1 = \\#C(\\mathbb{F}_5)$を直接数え、<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->の分子多項式$P(u)$とその逆根$\\alpha_1, \\alpha_2$、さらに<!--ref:appendix#sec-A-3|{label} §{n}.3-->[巻末補遺 §A.3](../chapters/appendix.md#sec-A-3)<!--/ref-->のトレース公式から$N_2 = \\#C(\\mathbb{F}_{25})$および次数$2$閉点の総数$B_2$（無限遠とアフィンの内訳を含む）を求めよ。その上で$\\mathbb{F}_{25} = \\mathbb{F}_5(\\theta)$（$\\theta^2 = 2$）のノルム判定によりアフィン点数$N_2^{\\mathrm{aff}}$を直接数えて$N_2$を検算せよ。

::: details ヒント
(1) $f'(x) = 3x^3$との最大公約数を調べ、$Y = 1$での変数$\\tilde{x} = X/Y,\\ \\tilde{z} = Z/Y$で定義式の$1$階偏微分が$(0, 0)$で消えることを確かめます。$U_\\infty$は$z^2 = w^4 + 2$となります。

(2) $\\mathbb{F}_{25} = \\{a + b\\theta : a, b \\in \\mathbb{F}_5\\}$（$\\theta^2 = 2$）では$(a + b\\theta)^4$自体は$(1 \\pm \\theta)^4 \\equiv 2 \\pm 2\\theta \\pmod 5$のように$a^2, b^2$だけでは決まりませんが、ノルム$\\mathrm{N}\\bigl(2(a + b\\theta)^4 + 1\\bigr) \\bmod 5$は$a^2 \\bmod 5$と$b^2 \\bmod 5$だけで決まります。$b = 0$（$x \\in \\mathbb{F}_5$）、$a = 0$（$b \\in \\mathbb{F}_5^\\times$）、および$a^2, b^2 \\in \\{1, 4\\}$の組に分けると手計算が速く進みます。
:::

::: details 解答
**(1)** $\\mathbb{F}_5[x]$で$f'(x) = 8x^3 = 3x^3$である。$x = 0$のとき$f(0) = 1 \\ne 0$ゆえ$x$は$f(x)$を割らず、$3 \\in \\mathbb{F}_5^\\times$と合わせて$\\gcd(f, f') = 1$、よって$f$は無平方である。

次に平面射影閉包$F(X, Y, Z) := Y^2 Z^2 - 2X^4 - Z^4 = 0$を調べよう。$Z = 0$とおくと$-2X^4 = 0$より$X = 0$となり、無限遠の交点は$[0 : 1 : 0]$ただ$1$つである。アフィンチャート$Y = 1$（$\\tilde{x} := X/Y,\\ \\tilde{z} := Z/Y$）では定義式は$\\widetilde{F}(\\tilde{x}, \\tilde{z}) = \\tilde{z}^2 - 2\\tilde{x}^4 - \\tilde{z}^4 = 0$となり、原点$(0, 0)$で

$$
\\begin{aligned}
\\widetilde{F}(0, 0) &= 0, \\\\
\\frac{\\partial \\widetilde{F}}{\\partial \\tilde{x}}(0, 0) &= \\left.-8\\tilde{x}^3\\right|_{(0, 0)} = 0, \\\\
\\frac{\\partial \\widetilde{F}}{\\partial \\tilde{z}}(0, 0) &= \\left.(2\\tilde{z} - 4\\tilde{z}^3)\\right|_{(0, 0)} = 0
\\end{aligned}
$$

がすべて消えるため特異点となる。

他方、$m = 2$に対する無限遠座標環は$\\widetilde{f}(w) = w^4(2w^{-4} + 1) = w^4 + 2$より$R_\\infty = \\mathbb{F}_5[w, z]/(z^2 - w^4 - 2)$である。関係式$G(w, z) := z^2 - w^4 - 2 = 0$の$w = 0$上の点は$\\overline{\\mathbb{F}}_5$内で$z^2 = 2 \\ne 0$を満たし、ヤコビ行列$\\bigl(\\frac{\\partial G}{\\partial w}, \\frac{\\partial G}{\\partial z}\\bigr) = (-4w^3, 2z) = (0, 2z) \\ne (0, 0)$（標数$5 \\ne 2$）ゆえ非特異である。$\\mathbb{F}_5^\\times$の平方元は$\\{1, 4\\}$であり$2$は非平方元ゆえ$z^2 - 2 \\in \\mathbb{F}_5[z]$は既約多項式であり、

$$
R_\\infty / (w, z^2 - 2) \\cong \\mathbb{F}_5[z]/(z^2 - 2) \\cong \\mathbb{F}_{25}
$$

は体になる。よって$\\mathfrak{m}_\\infty = (w, z^2 - 2)$は$w = 0$を含む唯一の極大イデアル（次数$e = 2$の閉点$P_\\infty$）であり、<!--ref:appendix#prop-A-1|{label} 命題 {n}.1-->[巻末補遺 命題 A.1](../chapters/appendix.md#prop-A-1)<!--/ref--> (2)より$N_1^\\infty = 0$および$N_2^\\infty = 2$（$\\mathbb{F}_{25}$内の$z = \\pm\\theta$の$2$点）が従う。

**(2)** $\\mathbb{F}_5$上で$x = 0$のとき$f(0) = 1 \\implies y = \\pm 1$（$2$点）、$x \\in \\mathbb{F}_5^\\times$のとき$x^4 = 1$ゆえ$f(x) = 2 \\cdot 1 + 1 = 3 \\notin \\{1, 4\\}$（解なし）である。よって$N_1^{\\mathrm{aff}} = 2$、$N_1^\\infty = 0$と合わせて$N_1 = 2$を得る。<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->によれば$g = 1$の超楕円曲線の分子は$P(u) = 1 + c_1 u + q u^2$（$S_1 = (q + 1) - N_1 = 6 - 2 = 4,\\ c_1 = -S_1 = -4$、すなわち逆根$\\alpha_1, \\alpha_2$の和が$\\alpha_1 + \\alpha_2 = S_1 = 4$、積が$\\alpha_1\\alpha_2 = 5$）であるから、

$$
P(u) = 1 - 4u + 5u^2 = \\bigl(1 - (2 + i)u\\bigr)\\bigl(1 - (2 - i)u\\bigr)
$$

となって逆根は$\\alpha_{1, 2} = 2 \\pm i$（$\\lvert 2 \\pm i\\rvert = \\sqrt{5}$）となる。<!--ref:appendix#sec-A-3|{label} §{n}.3-->[巻末補遺 §A.3](../chapters/appendix.md#sec-A-3)<!--/ref-->の式$\\text{(A.2)}$に$n = 2$を代入すると

$$
N_2 = 1 - \\bigl((2 + i)^2 + (2 - i)^2\\bigr) + 5^2 = 1 - (3 + 4i + 3 - 4i) + 25 = 20
$$

であり、<!--ref:closed-points-euler-product#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref--> (2)および<!--ref:appendix#prop-A-1|{label} 命題 {n}.1-->[巻末補遺 命題 A.1](../chapters/appendix.md#prop-A-1)<!--/ref--> (2)の軌道公式$N_2 = B_1 + 2B_2$（$B_1 = N_1 = 2$）より次数$2$閉点の総数は$B_2 = \\frac{20 - 2}{2} = 9$個となる。(1)で求めた通りこのうち$1$個が無限遠の閉点$P_\\infty$であるから、残る$8$個がアフィン閉点である。

$\\mathbb{F}_{25} = \\mathbb{F}_5(\\theta)$（$\\theta^2 = 2$）上で$N_2^{\\mathrm{aff}}$を直接検算しよう。<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->の通り、$\\xi = A + B\\theta \\in \\mathbb{F}_{25}$に対しノルム$\\mathrm{N}(\\xi) := A^2 - 2B^2 \\bmod 5$をとると、$y^2 = \\xi$の解の個数は$\\xi = 0$なら$1$個、$\\mathrm{N}(\\xi) \\in \\{1, 4\\}$なら$2$個、$\\mathrm{N}(\\xi) \\in \\{2, 3\\}$なら$0$個である。

- $x \\in \\mathbb{F}_5$（$5$個）：$f(0) = 1$および$x \\ne 0$の$f(x) = 3$はいずれも非零で、$\\mathrm{N}(1) = 1,\\ \\mathrm{N}(3) = 9 \\equiv 4$となるため各$x$に$2$点ずつ、計$5 \\times 2 = 10$個を得る（$\\mathbb{F}_{25}$では$(2\\theta)^2 = 8 \\equiv 3$）。
- $x = b\\theta$（$a = 0,\\ b \\in \\mathbb{F}_5^\\times$の$4$個）：$b^4 = 1$より$x^4 = 4b^4 = 4$、よって$f(b\\theta) = 2 \\cdot 4 + 1 = 9 \\equiv 4$（$\\mathrm{N}(4) = 1$）となり、$4 \\times 2 = 8$個を得る。
- $x = a + b\\theta$（$a, b \\in \\mathbb{F}_5^\\times$の$16$個）：$(a + b\\theta)^2 = u + v\\theta$（$u := a^2 + 2b^2,\\ v := 2ab$）と書き、さらに$f(x) = \\bigl(2(u^2 + 2v^2) + 1\\bigr) + 4uv\\theta \\bmod 5$を$(a^2, b^2) \\in \\{1, 4\\}^2$の$4$通りで分類すると次の表となる（$a$と$-a$、$b$と$-b$は$v$の符号のみ変え$\\mathrm{N}$を保つ）。

| $(a^2, b^2) \\bmod 5$ | $u \\bmod 5$ | $v^2 = 4a^2 b^2$ | $A = 2(u^2 + 2v^2) + 1$ | $B^2 = 16u^2 v^2$ | $\\mathrm{N} = A^2 - 2B^2 \\bmod 5$ | 解数 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $(1, 1)$ | $3$ | $4$ | $2(9 + 8) + 1 \\equiv 0$ | $16 \\cdot 9 \\cdot 4 \\equiv 1$ | $0 - 2 = 3$ | $0$ |
| $(1, 4)$ | $4$ | $1$ | $2(16 + 2) + 1 \\equiv 2$ | $16 \\cdot 16 \\cdot 1 \\equiv 1$ | $4 - 2 = 2$ | $0$ |
| $(4, 1)$ | $1$ | $1$ | $2(1 + 2) + 1 \\equiv 2$ | $16 \\cdot 1 \\cdot 1 \\equiv 1$ | $4 - 2 = 2$ | $0$ |
| $(4, 4)$ | $2$ | $4$ | $2(4 + 8) + 1 \\equiv 0$ | $16 \\cdot 4 \\cdot 4 \\equiv 1$ | $0 - 2 = 3$ | $0$ |

以上より$a, b \\in \\mathbb{F}_5^\\times$からは$0$個となり、$N_2^{\\mathrm{aff}} = 10 + 8 = 18$、無限遠$N_2^\\infty = 2$を加えて$N_2 = 18 + 2 = 20$が直接確かめられた。
:::

---

<a id="exr-A-4"></a>
### 問題 A.4（$\\mathbb{Q}(i)$の積公式・イデール位相の細かさとアデール引き上げの内積照合）

<!--ref:appendix#sec-A-4|{label} §{n}.4-->[巻末補遺 §A.4](../chapters/appendix.md#sec-A-4)<!--/ref-->および<!--ref:appendix#sec-A-5|§{n}.5-->[§A.5](../chapters/appendix.md#sec-A-5)<!--/ref-->のアデール・イデール理論および保型形式の引き上げに関して、次の問いに答えよ。

(1) ガウス数体$K = \\mathbb{Q}(i)$（$\\mathcal{O}_K = \\mathbb{Z}[i]$）に対し、<!--ref:appendix#def-A-2|{label} 定義 {n}.2-->[巻末補遺 定義 A.2](../chapters/appendix.md#def-A-2)<!--/ref-->で定めた複素素点の正規化絶対値$\\lvert\\alpha\\rvert_\\infty = \\lvert\\alpha\\rvert_{\\mathbb{C}}^2$と有限素点の正規化絶対値$\\lvert\\alpha\\rvert_{\\mathfrak{p}} = \\mathrm{N}(\\mathfrak{p})^{-\\operatorname{ord}_{\\mathfrak{p}}(\\alpha)}$がすべての$\\alpha \\in K^\\times$で積公式$\\lvert\\alpha\\rvert_\\infty \\prod_{\\mathfrak{p}} \\lvert\\alpha\\rvert_{\\mathfrak{p}} = 1$を満たすことを$\\mathbb{Z}[i]$の素イデアル分解から証明し、$\\alpha = 2 + i$で$\\lvert\\alpha\\rvert_{\\mathbb{C}}$を用いると積が$1$にならないことも確かめよ。また有理数体$\\mathbb{Q}$の素数列$p_1 < p_2 < \\cdots$に対して、$p_k$成分だけ$p_k$、他の全素点成分を$1$としたイデール列$x^{(k)} \\in \\mathbb{A}_{\\mathbb{Q}}^\\times$を考えることにより、イデール群$\\mathbb{A}_{\\mathbb{Q}}^\\times$の制限直積位相がアデール環$\\mathbb{A}_{\\mathbb{Q}}$からの部分空間位相より真に細かいことを証明せよ。

(2) <!--ref:appendix#prop-A-2|{label} 命題 {n}.2-->[巻末補遺 命題 A.2](../chapters/appendix.md#prop-A-2)<!--/ref-->の設定で$F = \\mathbb{Q},\\ E = \\mathbb{Q}(i),\\ V = E,\\ h(x, y) = \\overline{x}y,\\ L_0 = \\mathbb{Z}[i]$とおく（ユニタリ群$G(\\mathbb{Q}) = \\{z \\in \\mathbb{Q}(i)^\\times : \\overline{z}z = 1\\}$、$G_\\infty = S^1$、基準レベル$K_0 = \\prod_p G(\\mathbb{Z}_p)$）。このとき<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (3)を用いて$\\#X_{K_0} = 1$および安定化群$\\Gamma_1 = \\{\\pm 1, \\pm i\\}$を導き、整数$m \\in \\mathbb{Z}$に対する無限成分表現$\\rho_{\\infty, m}(u) := u^m$（$W = \\mathbb{C}$）の制限$\\rho_m := \\rho_{\\infty, m}|_{G(\\mathbb{Q})}$について$\\dim_{\\mathbb{C}} M(K_0, \\rho_m)$を決定せよ。さらに一般の$(G, K, \\rho_\\infty)$（$\\rho_\\infty$はコンパクト群$G_\\infty$のユニタリ表現）において、$G_\\infty$のハール測度を全測度$1$、$G_f$のハール測度を$\\int_{K_0} dg_f = 1$に正規化した積測度$dg = dg_\\infty\\,dg_f$のもとで、$f_1, f_2 \\in M(K, W)$のアデール引き上げ$F_1, F_2$の商空間積分$\\int_{G(F)\\backslash G(\\mathbb{A}_F)} \\langle F_1(g), F_2(g)\\rangle_W\\,dg$が<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](../chapters/ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の質量重み付き内積$\\langle f_1, f_2\\rangle_K$に一致することを示せ。

::: details ヒント
(1) $\\alpha = \\beta/\\gamma$（$\\beta, \\gamma \\in \\mathbb{Z}[i] \\setminus \\{0\\}$）に帰着し、<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)の素イデアル一意分解と、<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1), (2)の絶対ノルムの乗法性および単項イデアルのノルム公式$\\mathrm{N}(\\beta\\mathbb{Z}[i]) = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\beta)\\rvert = \\lvert\\beta\\rvert_{\\mathbb{C}}^2$を結びます。$x^{(k)}$は$\\mathbb{A}_{\\mathbb{Q}}$では任意の開基$\\prod_{v \\in S} U_v \\times \\prod_{p \\notin S}\\mathbb{Z}_p$に大きな$k$で入ります。

(2) $\\mathbb{Z}[i]$が単項イデアル整域であることから$\\operatorname{Gen}(\\mathbb{Z}[i])$の各格子は$\\alpha\\mathbb{Z}[i]$と書けます。アデール商は$G(F)\\backslash G(\\mathbb{A}_F) = \\bigsqcup_{i=1}^t \\Gamma_i \\backslash (G_\\infty \\times g_i K)$に分解し、$G(F) \\hookrightarrow G_\\infty$の単射性から$\\Gamma_i$は$G_\\infty \\times g_i K$に自由に左作用します。
:::

::: details 解答
**(1)** 積公式の左辺は乗法的であるため、任意の$\\alpha \\in \\mathbb{Q}(i)^\\times$を$\\alpha = \\beta/\\gamma$（$\\beta, \\gamma \\in \\mathbb{Z}[i] \\setminus \\{0\\}$）と書いておけば、非零のガウス整数$\\beta \\in \\mathbb{Z}[i] \\setminus \\{0\\}$の場合に帰着する。<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)よりイデアル$\\beta\\mathbb{Z}[i]$は有限個の素イデアル積$\\beta\\mathbb{Z}[i] = \\prod_{\\mathfrak{p}} \\mathfrak{p}^{\\operatorname{ord}_{\\mathfrak{p}}(\\beta)}$と一意分解され（単元$\\beta \\in \\mathbb{Z}[i]^\\times$では空積$\\mathbb{Z}[i]$）、<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)の絶対ノルムの乗法性と同(2)の単項イデアルの絶対ノルム公式$\\mathrm{N}(\\beta\\mathbb{Z}[i]) = \\lvert\\mathrm{N}_{K/\\mathbb{Q}}(\\beta)\\rvert = \\beta\\overline{\\beta} = \\lvert\\beta\\rvert_{\\mathbb{C}}^2 = \\lvert\\beta\\rvert_\\infty$より

$$
\\lvert\\beta\\rvert_\\infty = \\mathrm{N}(\\beta\\mathbb{Z}[i]) = \\prod_{\\mathfrak{p}} \\mathrm{N}(\\mathfrak{p})^{\\operatorname{ord}_{\\mathfrak{p}}(\\beta)} = \\prod_{\\mathfrak{p}} \\lvert\\beta\\rvert_{\\mathfrak{p}}^{-1}
$$

が成り立つ。両辺に$\\prod_{\\mathfrak{p}} \\lvert\\beta\\rvert_{\\mathfrak{p}}$を掛ければ$\\lvert\\beta\\rvert_\\infty \\prod_{\\mathfrak{p}} \\lvert\\beta\\rvert_{\\mathfrak{p}} = 1$（よって全$\\alpha \\in \\mathbb{Q}(i)^\\times$で積公式）を得る。$\\alpha = 2 + i$では$\\mathfrak{p}_5 = (2 + i)$のみ$\\operatorname{ord}_{\\mathfrak{p}_5}(2 + i) = 1$で他は$0$ゆえ、もし通常の絶対値$\\lvert 2 + i\\rvert_{\\mathbb{C}} = \\sqrt{5}$を使うと積は$\\sqrt{5} \\cdot \\frac{1}{5} = \\frac{1}{\\sqrt{5}} \\ne 1$となり積公式が崩れる。

次にイデール列$x^{(k)} \\in \\mathbb{A}_{\\mathbb{Q}}^\\times$（$x^{(k)}_{p_k} = p_k$、$v \\ne p_k$で$x^{(k)}_v = 1$）を調べる。まず定義A.2(2)の埋め込み$x \\mapsto (x, x^{-1}) \\in \\mathbb{A}_{\\mathbb{Q}} \\times \\mathbb{A}_{\\mathbb{Q}}$と第$1$射影の連続性により包含写像$\\mathbb{A}_{\\mathbb{Q}}^\\times \\hookrightarrow \\mathbb{A}_{\\mathbb{Q}}$は連続であるため、部分空間位相の開集合はすべてイデール位相でも開である。一方、$\\mathbb{A}_{\\mathbb{Q}}$における単位元$1 = (1)_v$の任意の基本開近傍は、すべての無限素点（ここでは$\\infty$）を含む有限個の素点の集合$S$と各$v \\in S$の$1 \\in U_v \\subseteq \\mathbb{Q}_v$を用いて$W = \\prod_{v \\in S} U_v \\times \\prod_{p \\notin S} \\mathbb{Z}_p$と書ける。$S$が有限であるため、十分大きいすべての$k$で$p_k \\notin S$となり、そのとき$v \\in S$では$x^{(k)}_v = 1 \\in U_v$、$p = p_k$では$p_k \\in \\mathbb{Z}_{p_k}$、それ以外の$p \\notin S$では$1 \\in \\mathbb{Z}_p$となって$x^{(k)} \\in W$に入る。ゆえに$\\mathbb{A}_{\\mathbb{Q}}$からの部分空間位相では$x^{(k)} \\to 1$と収束する。しかしイデール位相の開集合$U_{\\mathrm{id}} := \\mathbb{R}^\\times \\times \\prod_p \\mathbb{Z}_p^\\times$は$1$の開近傍であるにもかかわらず、すべての$k \\ge 1$について$\\lvert x^{(k)}_{p_k}\\rvert_{p_k} = p_k^{-1} \\ne 1$（すなわち$x^{(k)}_{p_k} \\notin \\mathbb{Z}_{p_k}^\\times$）ゆえ$x^{(k)} \\notin U_{\\mathrm{id}}$である。したがってイデール位相の開集合$U_{\\mathrm{id}}$は$\\mathbb{A}_{\\mathbb{Q}}$の部分空間位相では開でなく、イデール位相は部分空間位相より真に細かい（同様の議論は一般の数体$K$でも成り立つ）。

**(2)** <!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (3)より$X_{K_0}$は属$\\operatorname{Gen}(L_0)$内の大域等長同型類集合と一対一に対応する。いま$L_0 = \\mathbb{Z}[i]$は単項イデアル整域であるため、$E = \\mathbb{Q}(i)$内の任意の$\\mathbb{Z}[i]$-格子$L$は$L = \\alpha\\mathbb{Z}[i]$（$\\alpha \\in E^\\times$）と書ける。さらに$L \\in \\operatorname{Gen}(\\mathbb{Z}[i])$ならば各素数$p$で$L_p = g_p L_{0, p}$（$g_p \\in G_p$）ゆえ、局所的に$g_p^{-1}\\alpha \\in \\mathbb{Z}_p[i]^\\times$（$\\mathbb{Z}_p[i] := \\mathbb{Z}[i] \\otimes_{\\mathbb{Z}} \\mathbb{Z}_p$の単元）となり、$g_p\\overline{g_p} = 1$と合わせてノルム$\\alpha\\overline{\\alpha} = (g_p^{-1}\\alpha)\\overline{(g_p^{-1}\\alpha)} \\in \\mathbb{Z}_p^\\times$が各素数$p$で単元になる。よって$\\alpha\\overline{\\alpha} \\in \\mathbb{Q}^\\times \\cap \\bigcap_p \\mathbb{Z}_p^\\times = \\{\\pm 1\\}$となり、正定値性から$\\alpha\\overline{\\alpha} = 1$、よって$\\alpha \\in G(\\mathbb{Q})$で$L = \\alpha L_0 \\cong L_0$が従う。したがって$\\#X_{K_0} = 1$であり、代表元$g_1 = 1$の安定化群は$\\Gamma_1 = \\operatorname{Aut}(\\mathbb{Z}[i]) = \\{u \\in \\mathbb{Z}[i]^\\times : \\overline{u}u = 1\\} = \\{\\pm 1, \\pm i\\}$（位数$4$）である。<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->より$M(K_0, \\rho_m) \\cong \\mathbb{C}^{\\Gamma_1}$であり、$i^m = 1 \\iff 4 \\mid m$（このとき$(-1)^m = 1$も成立）であるから、

$$
\\dim_{\\mathbb{C}} M(K_0, \\rho_m) = \\begin{cases}
1 & (4 \\mid m), \\\\
0 & (4 \\nmid m)
\\end{cases}
$$

を得る。

最後に一般の$(G, K, \\rho_\\infty)$に対する内積の一致を示す。有限アデール群の分解$G_f = \\bigsqcup_{i=1}^t G(F) g_i K$に対応して、アデール群全体は$G(\\mathbb{A}_F) = \\bigsqcup_{i=1}^t G(F)(G_\\infty \\times g_i K)$と互いに素な開集合に直和分解される。$\\gamma \\in G(F)$と$(g_\\infty, g_i k) \\in G_\\infty \\times g_i K$について$\\gamma(g_\\infty, g_i k) \\in G_\\infty \\times g_i K$となるのは$\\gamma g_i k \\in g_i K$すなわち$\\gamma \\in \\Gamma_i = G(F) \\cap g_i K g_i^{-1}$のときに限られ、さらに$G(F) \\hookrightarrow G_\\infty$が単射ゆえ$\\Gamma_i$の非恒等元$\\gamma \\in \\Gamma_i \\setminus \\{1\\}$は$\\gamma_\\infty \\ne 1_\\infty$となって$G_\\infty \\times g_i K$上に固定点をもたない。よって商空間は直和分解

$$
G(F)\\backslash G(\\mathbb{A}_F) \\cong \\bigsqcup_{i=1}^t \\Gamma_i \\backslash (G_\\infty \\times g_i K)
$$

をもち、離散群$G(F)$に数え上げ測度を入れて定めた$G(F)\\backslash G(\\mathbb{A}_F)$の商測度$dg$のもとで、不変測度$dg_f$による$g_i K$の体積が$\\operatorname{vol}(g_i K) = \\operatorname{vol}(K)$（$\\int_{K_0} dg_f = 1$という正規化のもとで<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](../chapters/ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の$\\operatorname{vol}(K)$と一致する）、$\\operatorname{vol}(G_\\infty) = 1$である。ここで$\\rho_\\infty$がユニタリ表現ゆえ任意の$g_\\infty \\in G_\\infty$と$k \\in K$に対し、

$$
\\begin{aligned}
\\bigl\\langle F_1(g_\\infty, g_i k),\\ F_2(g_\\infty, g_i k)\\bigr\\rangle_W
&= \\bigl\\langle \\rho_\\infty(g_\\infty)^{-1} f_1(g_i k),\\ \\rho_\\infty(g_\\infty)^{-1} f_2(g_i k)\\bigr\\rangle_W \\\\
&= \\bigl\\langle f_1(g_i),\\ f_2(g_i)\\bigr\\rangle_W
\\end{aligned}
$$

となって被積分関数は各直和成分$G_\\infty \\times g_i K$上で定数になる。したがって各成分上の商測度による積分を、固定点をもたない有限群$\\Gamma_i$による$\\#\\Gamma_i$対$1$の被覆で割って足し合わせれば

$$
\\begin{aligned}
\\int_{G(F)\\backslash G(\\mathbb{A}_F)} \\bigl\\langle F_1(g),\\ F_2(g)\\bigr\\rangle_W\\,dg
&= \\sum_{i=1}^t \\frac{1}{\\#\\Gamma_i}\\int_{G_\\infty \\times g_i K} \\bigl\\langle f_1(g_i),\\ f_2(g_i)\\bigr\\rangle_W\\,dg_\\infty\\,dg_f \\\\
&= \\operatorname{vol}(K) \\sum_{i=1}^t \\frac{1}{\\#\\Gamma_i}\\bigl\\langle f_1(g_i),\\ f_2(g_i)\\bigr\\rangle_W \\\\
&= \\langle f_1, f_2\\rangle_K
\\end{aligned}
$$

となり、<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](../chapters/ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の質量重み付き内積と完全に一致する。
:::
`,t={};export{t as figures,a as rawExerciseMarkdown,$ as rawMarkdown};
