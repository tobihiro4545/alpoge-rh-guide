const n=`# 第<!--chnum:improper-integrals-fubini-->18<!--/chnum-->章 広義リーマン積分の極限交換——微分との順序交換とフビニ型反復積分

<!--ch:complex-powers..zeros-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の長い航海を経て、私たちはリーマンゼータ関数$\\zeta(s)$と完備化関数$\\xi(s)$を複素平面全域へ解き放ち、<!--ref:zeros#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->で$-\\frac{\\zeta'(s)}{\\zeta(s)}$の部分分数展開を得て、<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->で高さ$T$までの非自明零点の個数$N(T)$を数えた。さらに$-\\frac{\\zeta'(s)}{\\zeta(s)}\\frac{x^s}{s}$の特異点ごとの留数を計算すれば、$s = 1$から主項$x$、重複度$m_\\rho = \\operatorname{ord}_\\rho(\\zeta)$の非自明零点$\\rho$から$-m_\\rho\\frac{x^\\rho}{\\rho}$が現れることもすでに分かる。しかし零点を数えたり留数を$1$個ずつ拾ったりしただけでは、<!--ref:zeta-wall#thm-5-2|第{n}章 定理 {n}.2-->[第5章 定理 5.2](./ch05-log-derivative-and-real-wall.md#thm-5-2)<!--/ref-->で得た積分変換$-\\frac{\\zeta'(s)}{\\zeta(s)} = s\\int_1^\\infty \\psi(x)x^{-s-1}\\,dx$（$s > 1$）を**逆向きに解いて素数階段$\\psi(x)$や誤差$\\psi(x) - x$を取り戻す**ことはまだできない。

ここからは第IV部「滑らかな窓で階段を戻す」に入り、不連続な素数階段を滑らかな波（周波数）へ分解して復元する**フーリエ解析**と**メリン変換**へ踏み込む。ところが、これまで手にしていた極限操作の道具だけではすぐに壁に突き当たる。<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->の項別微積分は**有界閉区間$[a, b]$**に限られており、無限区間の広義積分を扱った<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->はパラメータ$s$に関する**正則性**と円周上のコーシーの積分公式に頼っていた。波の分解と復元では、正則でない**実パラメータ**の極限交換や積分記号下の微分、$2$つの無限区間が交差する広義$2$重積分の順序交換、そして無限区間上の級数の項別積分をひっきりなしに行わなければならない。

現代の専門書ならここでルベーグ積分を一から導入して優収束定理とフビニの定理を引用するところだが、本書は大学初年次の微積分・線形代数・集合と位相だけを前提としている。そこで本章では、交換が実際に破綻する具体的な反例から出発し、区分的連続関数の**広義リーマン積分**の枠内だけで極限交換・微分交換・順序交換・項別積分を完全証明する。まず<!--ref:improper-integrals-fubini#sec-18-1|§{n}.1-->[§18.1](#sec-18-1)<!--/ref-->で一様収束すら通用しない無限積分の落とし穴を見抜いたうえで優収束型極限交換定理と積分記号下の微分公式を証明し、<!--ref:improper-integrals-fubini#sec-18-2|§{n}.2-->[§18.2](#sec-18-2)<!--/ref-->で反復積分の順序を変えると値が$+\\frac{\\pi}{4}$と$-\\frac{\\pi}{4}$に割れる反例と有界長方形の補題を整え、<!--ref:improper-integrals-fubini#sec-18-3|§{n}.3-->[§18.3](#sec-18-3)<!--/ref-->で無限領域上のフビニ型順序交換定理と項別積分交換定理を完結させる。

---

<a id="sec-18-1"></a>
## §18.1 なぜ無限積分の極限交換は危険なのか——広義リーマン積分の優収束型極限交換定理

::: prereq
### 一様収束と有界閉区間上の項別微積分 | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->
一様収束する連続関数列の極限の連続性と有界閉区間$[a, b]$上の積分との極限交換。

### パラメータ付き広義積分の正則性 | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->
有限閉区間上の近似積分$F_n$と可積分な優関数$M_K(t)$を用いて無限区間の尾部を一様に抑える証明手法。
:::

大学初年次の微分積分学で最初に学ぶ強力な定理の1つに、「有界閉区間$[a, b]$上で関数列$f_n(x)$が$f(x)$に一様収束すれば、極限と積分を交換して$\\lim_{n\\to\\infty}\\int_a^b f_n(x)\\,dx = \\int_a^b f(x)\\,dx$が成り立つ」という事実がある（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->の連続版）。これは$\\bigl\\lvert \\int_a^b (f_n - f)\\,dx \\bigr\\rvert \\le (b - a)\\sup_{x\\in[a,b]}\\lvert f_n(x) - f(x)\\rvert \\to 0$という単純明快な評価による。

ところが積分範囲を$(-\\infty, \\infty)$や$[0, \\infty)$のような**無限区間**へ広げた瞬間、区間の長さ$b - a$が$\\infty$に発散するため、この論法は木っ端微塵に砕け散る。どれほど単純な関数列であっても、次の2つの典型的な「逃亡劇」が簡単に起きてしまうのだ。

1. **右へ逃げる箱（コンパクト集合上の一様収束でも失敗する例）**
   各$n \\in \\mathbb{N}$に対し、幅$1$・高さ$1$の長方形の山$f_n(x) := \\mathbf{1}_{[n, n + 1]}(x)$を考える。任意の有界閉区間$[c, d] \\subset \\mathbb{R}$を固定すると、$n > d$となるやいなや$[c, d]$上で$f_n(x) \\equiv 0$となるため、$f_n$は任意の有界閉区間上で$f(x) \\equiv 0$に**一様収束**する。にもかかわらず、面積はずっと右へ移動していくだけで消えず、

   $$
   \\begin{aligned}
   \\lim_{n \\to \\infty}\\int_{-\\infty}^{\\infty} f_n(x)\\,dx
   &= 1 \\ne 0 \\\\
   &= \\int_{-\\infty}^{\\infty} \\left(\\lim_{n \\to \\infty} f_n(x)\\right)dx
   \\end{aligned}
   $$

   となる。
2. **薄く横に広がるテント（$\\mathbb{R}$全体で一様収束しても失敗する例）**
   さらに衝撃的なのは、実数直線$\\mathbb{R}$全体で一様収束すらしている関数列でも、極限交換が破綻することである。各$n \\in \\mathbb{N}$に対し、高さ$\\frac{1}{n}$、底辺$[-n, n]$の二等辺三角形（または平らな箱$\\frac{1}{2n}\\mathbf{1}_{[-n, n]}(x)$）

   $$
   g_n(x) := \\frac{1}{n}\\max\\!\\left(0,\\, 1 - \\frac{\\lvert x\\rvert}{n}\\right)
   $$

   をとろう。すべての$x \\in \\mathbb{R}$で$0 \\le g_n(x) \\le \\frac{1}{n}$ゆえ、$\\sup_{x\\in\\mathbb{R}}\\lvert g_n(x) - 0\\rvert = \\frac{1}{n} \\to 0$であり、$g_n$は$\\mathbb{R}$全体で$0$に**一様収束**している。それなのに三角形の面積は常に$\\frac{1}{2}\\cdot (2n)\\cdot \\frac{1}{n} = 1$のままであり、やはり

   $$
   \\begin{aligned}
   \\lim_{n \\to \\infty}\\int_{-\\infty}^{\\infty} g_n(x)\\,dx
   &= 1 \\ne 0 \\\\
   &= \\int_{-\\infty}^{\\infty} 0\\,dx
   \\end{aligned}
   $$

   と食い違い、$\\mathbb{R}$全体で一様収束しても極限と広義積分は交換できない<!--mn:mn-18-1-->。

   ::: margin mn-18-1 | 面積が無限遠へ逃げる仕組み | $\\mathbb{R}$全体で一様収束しても極限と広義積分は交換できない
   1つ目の例では「面積$1$の塊がそのまま無限遠へ歩いて去る」ため、2つ目の例では「高さを$1/n$に押し潰す代わりに幅を$2n$へ広げて無限遠の裾野に面積$1$を薄く隠す」ため、極限関数の積分値と食い違います。どちらも、すべての関数を上から一斉に被せる可積分な「天井」$M(x)$を持たないため、無限遠へ逃げる面積を食い止められません。実際、$g_n(x)$をすべて上から押さえる最小の包絡関数は$x = 0$の近傍を除いてもおよそ$\\frac{1}{4\\lvert x\\rvert}$の速さでしか減衰せず、$\\int_1^\\infty \\frac{dx}{x} = \\infty$と発散してしまいます。
   :::

この2つの反例が教えてくれる教訓は明快である。無限区間上の積分極限を安全に交換するための強力な十分条件として、「有限区間（有界領域）での良い収束」に加えて、**無限遠の裾野に面積が逃げ出せないよう、関数列全体を一括で上から押さえ込むただ1つの可積分な「天井」$M(x)$の存在**を課すのが有効である（なお$n^{-1}\\mathbf{1}_{[n, n + 1]}(x)$は積分が$0$へ収束して極限交換が成り立つものの共通の可積分優関数を持たないため、優関数の存在は必要条件ではなく、実用上きわめて扱いやすい十分条件である）。

この考え方を厳密な定義に据えるため、まず本書で扱う関数のクラスと**広義リーマン積分**（improper Riemann integral）の定義を明確にしておこう<!--mn:mn-18-2-->。

::: margin mn-18-2 | 専門書との対応関係 | 広義リーマン積分
本書では学部の微分積分学だけで完結するため、区分的連続関数に対する広義リーマン積分を基礎に据えます。一般的な大学院・専門書で標準的な**ルベーグ積分**および局所可積分関数空間$L^1_{\\mathrm{loc}}$との正確な対応関係については、<!--ref:appendix#sec-A-1|{label} §{n}.1-->[巻末補遺 §A.1](./appendix.md#sec-A-1)<!--/ref-->で詳しく橋渡しします。
:::

<a id="def-18-1"></a>
> **定義 18.1（区分的連続関数と無限区間上の広義リーマン積分・絶対収束）**
> 1. **有界閉区間上の区分的連続関数**
>    有界閉区間$[c, d]$（$c < d$）上の複素数値関数$f\\colon [c, d] \\to \\mathbb{C}$が**区分的連続**（piecewise continuous）であるとは、有限個の分割点$c = t_0 < t_1 < \\cdots < t_m = d$が存在し、各開区間$(t_{j-1}, t_j)$上で$f$が連続であり、かつすべての片側極限
>
>    $$
>    \\begin{aligned}
>    \\lim_{t \\to t_{j-1}+} f(t), \\\\
>    \\lim_{t \\to t_j-} f(t)
>    \\end{aligned}
>    $$
>
>    （$j = 1, \\dots, m$）が有限値として存在することをいう。そのような関数全体の集合を$\\mathrm{PC}([c, d])$と記す。$f \\in \\mathrm{PC}([c, d])$は各分割小区間で連続関数と端点値のみが異なるためリーマン積分可能であり、有限個の点での値の変更は積分値に影響しない。
> 2. **開区間上の局所区分的連続関数**
>    開区間$I = (a, b)$（$-\\infty \\le a < b \\le +\\infty$）上の関数$f\\colon I \\to \\mathbb{C}$が**局所区分的連続**（locally piecewise continuous）であるとは、$I$に含まれる任意の有界閉区間$[c, d] \\subset I$に対して制限$f|_{[c, d]}$が$\\mathrm{PC}([c, d])$に属することをいう。その全体を$\\mathrm{PC}_{\\mathrm{loc}}(I)$と記す。とくに実数直線全体$I = \\mathbb{R}$では$\\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$と書く。
> 3. **広義リーマン積分と絶対収束**
>    $f \\in \\mathrm{PC}_{\\mathrm{loc}}(I)$と定点$p_0 \\in I$をとる。両側の片側極限
>
>    $$
>    \\begin{aligned}
>    \\int_{a+}^{p_0} f(x)\\,dx &:= \\lim_{c \\to a+} \\int_c^{p_0} f(x)\\,dx, \\\\
>    \\int_{p_0}^{b-} f(x)\\,dx &:= \\lim_{d \\to b-} \\int_{p_0}^d f(x)\\,dx
>    \\end{aligned}
>    $$
>
>    がともに有限複素数として存在するとき、$f$は$I$上で**広義リーマン可積分**（improperly Riemann integrable）であるといい、その和を
>
>    $$
>    \\int_a^b f(x)\\,dx := \\int_{a+}^{p_0} f(x)\\,dx + \\int_{p_0}^{b-} f(x)\\,dx
>    $$
>
>    と定める（この値は$p_0 \\in I$の選び方に依らず、また任意の$c_n \\downarrow a,\\ d_n \\uparrow b$に対する$\\lim_{n\\to\\infty}\\int_{c_n}^{d_n} f(x)\\,dx$に一致する）。さらに$\\lvert f\\rvert$が$I$上で広義リーマン可積分であるとき、すなわち$\\int_a^b \\lvert f(x)\\rvert\\,dx < \\infty$が成り立つとき、$\\int_a^b f(x)\\,dx$は**絶対収束**（absolutely convergent）するという。

<!--ref:improper-integrals-fubini#def-18-1|定義 {n}.1-->[定義 18.1](#def-18-1)<!--/ref--> (3) で「両端$c \\to a+$と$d \\to b-$を**独立に**近づける」という点は極めて重要である。たとえば$f(x) = x$は$\\lim_{R\\to\\infty}\\int_{-R}^R x\\,dx = 0$（コーシーの主値）を持つが、$\\int_0^d x\\,dx = \\frac{d^2}{2} \\to +\\infty$なので広義リーマン可積分ではない。また絶対収束するならば、$\\operatorname{Re} f$と$\\operatorname{Im} f$（各$u$）をそれぞれ正部分$\\max(u, 0)$と負部分$\\max(-u, 0)$（いずれも非負）の差$u = \\max(u, 0) - \\max(-u, 0)$に分解して単調収束性（上に有界な単調増加関数の極限存在）を適用することで、元の広義リーマン積分$\\int_a^b f(x)\\,dx$も必ず収束し、$\\bigl\\lvert \\int_a^b f(x)\\,dx\\bigr\\rvert \\le \\int_a^b \\lvert f(x)\\rvert\\,dx$が成り立つ<!--mn:mn-18-3-->。さらに半開区間$[a, b)$（$a \\in \\mathbb{R},\\ b = +\\infty$等）で$a$まで含めて区分的連続な場合も、左端では極限操作が不要なだけで同様に扱える。

::: margin mn-18-3 | 絶対収束ならば通常の広義積分も収束する理由 | 単調収束性
$u \\colon [p_0, b) \\to \\mathbb{R}$が局所区分的連続かつ$\\int_{p_0}^b \\lvert u(x)\\rvert\\,dx < \\infty$のとき、$u_+ := \\max(u, 0)$と$u_- := \\max(-u, 0)$も局所区分的連続であり、$0 \\le u_\\pm(x) \\le \\lvert u(x)\\rvert$を満たします。したがって$d \\mapsto \\int_{p_0}^d u_\\pm(x)\\,dx$は単調非減少かつ$\\int_{p_0}^b \\lvert u(x)\\rvert\\,dx$で上から有界になるため、$d \\to b-$で有限極限を持ち、その差$\\int_{p_0}^b u(x)\\,dx = \\int_{p_0}^b u_+ - \\int_{p_0}^b u_-$も必ず収束します。複素数値関数も実部と虚部に分ければ同じです。
:::

それでは、本節の主定理（ルベーグ積分なしでも第IV部の無限積分計算を支える**広義リーマン積分の優収束型極限交換定理**と**積分記号下の微分定理**）を定式化し、完全に証明しよう。ここで(2)の積分記号下の微分では、元の関数$f(y, x)$の優関数$M_K(x)$とは別に、**偏導関数$\\partial_y f(y, x)$にも可積分な優関数$N_K(x)$が要る**ことに注意しよう。実際、$[1, \\infty)$上で$f(y, x) := \\frac{\\sin(yx)}{x^2}$とすれば$\\lvert f(y, x)\\rvert \\le \\frac{1}{x^2}$より絶対収束するが、$y$で偏微分すると$\\partial_y f(y, x) = \\frac{\\cos(yx)}{x}$となって分母の次数が$1$つ下がり、絶対可積分ではなくなってしまう（同様に波の積分$\\int_{-\\infty}^\\infty g(x)e^{-2\\pi i x y}\\,dx$を$y$で微分すると$-2\\pi i x\\,g(x)$が現れるため、$\\lvert g(x)\\rvert$だけでなく$\\lvert x\\,g(x)\\rvert$まで可積分であることを確かめる必要がある）。

<a id="thm-18-1"></a>
> **定理 18.1（広義リーマン積分の優収束型極限交換定理と積分記号下の微分）**
> $I = (a, b)$（$-\\infty \\le a < b \\le +\\infty$）を開区間とする（片側または両側の端点が有限で閉端点を含む半開区間$[a, b),\\ (a, b]$や有界閉区間$[a, b]$の場合も、閉端点側の極限操作を固定値に読み替え、$\\mathrm{PC}_{\\mathrm{loc}}(I)$を閉端点まで含めて区分的連続な関数族、有界閉区間なら$\\mathrm{PC}([a, b])$として同様に成り立つ）。
>
> 1. **数列版（優収束型極限交換定理）**
>    関数列$f_n \\in \\mathrm{PC}_{\\mathrm{loc}}(I)$（$n \\in \\mathbb{N}$）と極限関数$f \\in \\mathrm{PC}_{\\mathrm{loc}}(I)$が次の2条件を満たすと仮定する：
>    - **コンパクト一様収束**
>      $I$に含まれる任意の有界閉区間$[c, d] \\subset I$に対して、$n$に依らない共通の有限個の例外点集合$S_{c, d} \\subset [c, d]$が存在して、
>
>      $$
>      \\lim_{n \\to \\infty}\\sup_{x \\in [c, d] \\setminus S_{c, d}} \\lvert f_n(x) - f(x)\\rvert = 0
>      $$
>
>      が成り立つ（とくに各$f_n$と$f$が$I$上で連続で各$[c, d] \\subset I$上に一様収束する場合は$S_{c, d} = \\emptyset$で満たされる）。
>    - **共通の可積分優関数**
>      非負関数$M \\in \\mathrm{PC}_{\\mathrm{loc}}(I)$が存在して、$\\int_a^b M(x)\\,dx < \\infty$であり、任意の有界閉区間$[c, d] \\subset I$に対して$n$に依らない共通の有限個の例外点集合$E_{c, d} \\subset [c, d]$が存在して、すべての$n \\in \\mathbb{N}$とすべての$x \\in [c, d] \\setminus E_{c, d}$で
>
>      $$
>      \\lvert f_n(x)\\rvert \\le M(x)
>      $$
>
>      が成り立つ。
>
>    このとき、各$f_n$および$f$の$I$上の広義リーマン積分は絶対収束し、極限と積分を交換して
>
>    $$
>    \\lim_{n \\to \\infty}\\int_a^b f_n(x)\\,dx = \\int_a^b f(x)\\,dx
>    $$
>
>    が成り立つ。さらに$\\lim_{n\\to\\infty}\\int_a^b \\lvert f_n(x) - f(x)\\rvert\\,dx = 0$も成り立つ。
> 2. **連続パラメータ版（連続性と積分記号下の微分）**
>    $J \\subset \\mathbb{R}$を開区間または有界閉区間（長さ正）とし、関数$f\\colon J \\times I \\to \\mathbb{C}$は次の条件を満たすとする：
>    - （a）任意の固定した$y \\in J$に対し$x \\mapsto f(y, x)$は$\\mathrm{PC}_{\\mathrm{loc}}(I)$に属し、さらに任意の有界閉区間$[c, d] \\subset I$に対し有限個の分割点$c = t_0 < t_1 < \\cdots < t_m = d$が存在して各$J \\times (t_{j-1}, t_j)$上で$f$は連続、かつ両端極限$\\lim_{x\\to t_{j-1}+}f(y,x)$と$\\lim_{x\\to t_j-}f(y,x)$が$J$の任意のコンパクト部分集合上で一様に存在する（$f$が$J \\times I$上で連続なら無条件に満たされる）。
>    - （b）$J$内の任意のコンパクト部分区間$K \\subset J$に対して$\\int_a^b M_K(x)\\,dx < \\infty$を満たす優関数$M_K \\in \\mathrm{PC}_{\\mathrm{loc}}(I)$が存在し、任意の$[c, d] \\subset I$で（a）の分割点を除くすべての$(y, x) \\in K \\times ([c, d] \\setminus \\{t_0, \\dots, t_m\\})$において$\\lvert f(y, x)\\rvert \\le M_K(x)$が成り立つ。
>
>    このとき$F(y) := \\int_a^b f(y, x)\\,dx$は$J$上絶対収束して連続である。さらに任意の$[c, d] \\subset I$に対し有限個の分割点を除き偏導関数$\\partial_y f(y, x)$が存在し（$J$が端点を含む場合、端点での$\\partial_y f$は片側微分とみなす）、分割点上で適当な有限値に補完したものが同じ条件（a）, （b）（ある優関数$N_K \\in \\mathrm{PC}_{\\mathrm{loc}}(I)$に対し$\\lvert \\partial_y f(y, x)\\rvert \\le N_K(x)$かつ$\\int_a^b N_K(x)\\,dx < \\infty$）を満たすならば、$F$は$J$上$C^1$級であり、すべての$y \\in J$に対して積分記号下の微分（$J$の端点では片側微分）
>
>    $$
>    F'(y) = \\int_a^b \\frac{\\partial f}{\\partial y}(y, x)\\,dx
>    $$
>
>    が成り立つ。

**証明.** **(1)** 任意の$[c, d] \\subset I$に対し、$n$に依らない有限集合$F_{c, d} := S_{c, d} \\cup E_{c, d} \\subset [c, d]$をおく。すべての$n \\in \\mathbb{N}$と$x \\in [c, d] \\setminus F_{c, d}$で$\\lvert f_n(x)\\rvert \\le M(x)$であり、有限個の例外点はリーマン積分を変えないから$\\int_c^d \\lvert f_n(x)\\rvert\\,dx \\le \\int_c^d M(x)\\,dx \\le \\int_a^b M(x)\\,dx < \\infty$ゆえ、各$f_n$は$I$上で絶対収束する。極限関数$f$も、すべての$x \\in [c, d] \\setminus F_{c, d}$で各点収束$\\lvert f(x)\\rvert = \\lim_{n\\to\\infty}\\lvert f_n(x)\\rvert \\le M(x)$を満たすため、同様に$\\int_c^d \\lvert f(x)\\rvert\\,dx \\le \\int_c^d M(x)\\,dx$となり$I$上で絶対収束する。また同じ$x \\in [c, d] \\setminus F_{c, d}$で$\\lvert f_n(x) - f(x)\\rvert \\le 2M(x)$が成り立つから、$[c', c] \\subset I$や$[d, d'] \\subset I$上で積分して$c' \\to a+,\\ d' \\to b-$をとれば尾部でも$\\int_{a+}^c \\lvert f_n - f\\rvert\\,dx \\le 2\\int_{a+}^c M\\,dx$および$\\int_d^{b-} \\lvert f_n - f\\rvert\\,dx \\le 2\\int_d^{b-} M\\,dx$が従う。

任意の$\\varepsilon > 0$をとる。$\\int_a^b M(x)\\,dx < \\infty$であるから、ある有界閉区間$[c, d] \\subset I$を選べば、左右の尾部の積分を

$$
\\begin{aligned}
\\int_{a+}^{c} M(x)\\,dx &< \\frac{\\varepsilon}{6}, \\\\
\\int_{d}^{b-} M(x)\\,dx &< \\frac{\\varepsilon}{6}
\\end{aligned}
$$

と抑えることができる。この区間$[c, d]$を固定すると、有限個の点$S_{c, d}$での値の違いはリーマン積分を変えないから、

$$
\\begin{aligned}
\\int_a^b \\lvert f_n(x) - f(x)\\rvert\\,dx
&= \\int_{a+}^c \\lvert f_n - f\\rvert\\,dx \\\\
&\\quad + \\int_c^d \\lvert f_n - f\\rvert\\,dx \\\\
&\\quad + \\int_d^{b-} \\lvert f_n - f\\rvert\\,dx \\\\
&\\le 2\\int_{a+}^c M(x)\\,dx + 2\\int_d^{b-} M(x)\\,dx \\\\
&\\quad + (d - c)\\sup_{x \\in [c, d] \\setminus S_{c, d}}\\lvert f_n(x) - f(x)\\rvert \\\\
&< \\frac{2\\varepsilon}{3} \\\\
&\\quad + (d - c)\\sup_{x \\in [c, d] \\setminus S_{c, d}}\\lvert f_n(x) - f(x)\\rvert.
\\end{aligned}
$$

仮定の一様収束より、ある番号$N \\in \\mathbb{N}$が存在して、すべての$n \\ge N$で

$$
(d - c)\\sup_{x \\in [c, d] \\setminus S_{c, d}}\\lvert f_n(x) - f(x)\\rvert < \\frac{\\varepsilon}{3}
$$

となる。したがって$n \\ge N$で$\\int_a^b \\lvert f_n(x) - f(x)\\rvert\\,dx < \\varepsilon$、とくに三角不等式より

$$
\\begin{aligned}
\\left\\lvert \\int_a^b f_n(x)\\,dx - \\int_a^b f(x)\\,dx\\right\\rvert
&\\le \\int_a^b \\lvert f_n(x) - f(x)\\rvert\\,dx \\\\
&< \\varepsilon
\\end{aligned}
$$

が成り立ち、主張(1)が証明された。

**(2)** まず$F(y)$の連続性を示す。任意の$y_0 \\in J$をとり、$K := [y_0 - \\delta, y_0 + \\delta] \\cap J \\subset J$が$J$内のコンパクト部分区間となるよう$\\delta > 0$を十分小さくとり（とくに$J$が開区間なら$[y_0 - \\delta, y_0 + \\delta] \\subset J$となるように選ぶ）、その上の優関数$M_K$を固定する。$K$内の$y_0$へ収束する任意の点列$\\{y_n\\}_{n=1}^\\infty \\subset K$をとると、任意の$[c, d] \\subset I$に対して仮定（a）の分割点$c = t_0 < \\cdots < t_m = d$上で$f$は各小閉区間$[t_{j-1}, t_j]$に端点極限を補えば$K \\times [t_{j-1}, t_j]$上連続であり、コンパクト集合上の一様連続性より$\\sup_{x \\in (t_{j-1}, t_j)}\\lvert f(y_n, x) - f(y_0, x)\\rvert \\to 0$（$n \\to \\infty$）が成り立つ。有限個の$j = 1, \\dots, m$の最大をとれば、$n$に依らない共通の分割点集合$\\{t_0, \\dots, t_m\\}$を除く$[c, d]$上で$f(y_n, x) \\to f(y_0, x)$が一様収束し、かつ$\\lvert f(y_n, x)\\rvert \\le M_K(x)$が成立する。よって(1)より$F(y_n) \\to F(y_0)$となり、点列連続性から$F$は$y_0$で連続である<!--mn:mn-18-4-->。

::: margin mn-18-4 | 複素数値関数での平均値の定理回避 | 点列連続性から$F$は$y_0$で連続である
実数値関数なら平均値の定理で$\\frac{f(y_0+h)-f(y_0)}{h} = f'(y_0+\\theta h)$と書けますが、複素数値関数では実部と虚部で別々の$\\theta$が出てしまい1つの点に揃えられません。その代わりに微積分学の基本定理を実部・虚部に適用して$\\int_0^1 \\partial_y f(y_0 + \\theta h, x)\\,d\\theta$と積分表示すれば、複素数値のまま1本の式で優関数$N_K(x)$による抑え込みが完了します。
:::

次に任意の$y_0 \\in J$における微分可能性を示す（$J$が閉区間$[y_1, y_2]$の端点を含む場合、$y_0 = y_1$では右微分$h_n \\to 0+$、$y_0 = y_2$では左微分$h_n \\to 0-$である）。$K := [y_0 - \\delta, y_0 + \\delta] \\cap J \\subset J$がコンパクト部分区間となるよう十分小さい$\\delta > 0$をとり、$h_n \\ne 0$かつ$y_0 + h_n \\in K$を満たす任意の実数列$h_n \\to 0$をとる。任意の有界閉区間$[c, d] \\subset I$を固定し、$f$および$\\partial_y f$に対する仮定（a）の分割点の**共通細分**$c = s_0 < s_1 < \\cdots < s_r = d$をとって$S_{c, d} := \\{s_0, s_1, \\dots, s_r\\}$とおく。$x \\in [c, d] \\setminus S_{c, d}$にあるとき、$y \\mapsto f(y, x)$は$K$上$C^1$級であるから、実部と虚部にそれぞれ微積分学の基本定理を適用することで

$$
\\frac{f(y_0 + h_n, x) - f(y_0, x)}{h_n}
= \\int_0^1 \\frac{\\partial f}{\\partial y}(y_0 + \\theta h_n, x)\\,d\\theta
$$

が成り立つ。この右辺の絶対値は$\\int_0^1 N_K(x)\\,d\\theta = N_K(x)$で上から抑えられるから、差分商関数

$$
q_n(x) := \\frac{f(y_0 + h_n, x) - f(y_0, x)}{h_n}
$$

は$\\mathrm{PC}_{\\mathrm{loc}}(I)$に属し、$n$に依らない有限集合$S_{c, d}$を除くすべての$x \\in [c, d] \\setminus S_{c, d}$で共通の広義可積分優関数$N_K(x)$によって$\\lvert q_n(x)\\rvert \\le N_K(x)$を満たす。さらに各開小区間$(s_{j-1}, s_j)$上で、$\\partial_y f$の連続延長がコンパクト集合$K \\times [s_{j-1}, s_j]$上一様連続であるから、任意の$x \\in (s_{j-1}, s_j)$に対し

$$
\\begin{aligned}
\\left\\lvert q_n(x) - \\frac{\\partial f}{\\partial y}(y_0, x)\\right\\rvert
&\\le \\int_0^1 \\left\\lvert \\frac{\\partial f}{\\partial y}(y_0 + \\theta h_n, x) - \\frac{\\partial f}{\\partial y}(y_0, x)\\right\\rvert d\\theta \\\\
&\\le \\sup_{\\substack{\\theta \\in [0, 1] \\\\ x' \\in (s_{j-1}, s_j)}} \\left\\lvert \\frac{\\partial f}{\\partial y}(y_0 + \\theta h_n, x') - \\frac{\\partial f}{\\partial y}(y_0, x')\\right\\rvert \\\\
&\\xrightarrow{n \\to \\infty} 0
\\end{aligned}
$$

となり、有限個の$j = 1, \\dots, r$の最大をとって$[c, d] \\setminus S_{c, d}$上で一様に収束する。したがって(1)を$q_n(x)$と優関数$N_K(x)$に適用すれば、

$$
\\begin{aligned}
\\lim_{n \\to \\infty}\\frac{F(y_0 + h_n) - F(y_0)}{h_n}
&= \\lim_{n \\to \\infty}\\int_a^b q_n(x)\\,dx \\\\
&= \\int_a^b \\frac{\\partial f}{\\partial y}(y_0, x)\\,dx
\\end{aligned}
$$

が得られる。これは条件を満たす任意の零列$h_n \\to 0$で成立するから$F'(y_0) = \\int_a^b \\partial_y f(y_0, x)\\,dx$である（$J$の端点では片側微分）。さらに$\\partial_y f$も条件（a）, （b）を満たすから、前半の連続性により$y \\mapsto F'(y)$も$J$上で連続、すなわち$F \\in C^1(J)$である。$\\blacksquare$

この定理を$1$度手にしてしまえば、以後の章で「$e^{-\\pi \\varepsilon^2 y^2}$というガウス因子のぼかしを外す極限$\\varepsilon \\to 0+$」や「メリン変換・フーリエ変換のパラメータ微分」に出会っても、その都度、局所での一様収束（または連続延長の収束）とパラメータに依らない尾部の可積分優関数$M(x)$（微分する場合は偏導関数側の可積分優関数$N_K(x)$）を確かめることで、極限交換と微分を厳密に実行できる。

---

<a id="sec-18-2"></a>
## §18.2 順序交換が破綻する反例と有界長方形の反復積分

::: prereq
### 広義リーマン積分の優収束型極限交換定理 | <!--ref:improper-integrals-fubini#thm-18-1|§{n}.1 定理 {n}.1-->[§18.1 定理 18.1](#thm-18-1)<!--/ref-->
共通の広義可積分優関数とコンパクト一様収束のもとでの積分と極限の交換。
:::

極限と積分の交換に続いて、もう1つ解析学で絶対に欠かせないのが**2重積分の順序交換**（$dx\\,dy$と$dy\\,dx$の入れ替え）である。有界閉長方形$[a, b] \\times [c, d]$上の連続関数$f(x, y)$であれば、順序交換$\\int_a^b\\bigl(\\int_c^d f\\,dy\\bigr)\\,dx = \\int_c^d\\bigl(\\int_a^b f\\,dx\\bigr)\\,dy$は無条件で成り立つ。しかし、積分領域が$[1, \\infty) \\times [1, \\infty)$のように**無限に広がっている**ときはどうだろうか。

次の古典的な反例を自分の手で計算してみよう。領域$[1, \\infty) \\times [1, \\infty)$上の連続関数

$$
f(x, y) := \\frac{x^2 - y^2}{(x^2 + y^2)^2}
$$

を考える。実はこの$f(x, y)$は$x$についての導関数を使って$\\frac{\\partial}{\\partial x}\\left(\\frac{-x}{x^2 + y^2}\\right) = \\frac{x^2 - y^2}{(x^2 + y^2)^2}$と書け、同時に$y$についての導関数を使って$\\frac{\\partial}{\\partial y}\\left(\\frac{y}{x^2 + y^2}\\right) = \\frac{x^2 - y^2}{(x^2 + y^2)^2}$とも書ける（$x$と$y$が反対称であることに注意しよう）。それぞれ先に内側の積分を計算すると、

$$
\\begin{aligned}
\\int_1^\\infty \\left(\\int_1^\\infty \\frac{x^2 - y^2}{(x^2 + y^2)^2}\\,dx\\right)dy
&= \\int_1^\\infty \\left[\\frac{-x}{x^2 + y^2}\\right]_{x=1}^{x\\to\\infty} dy \\\\
&= \\int_1^\\infty \\frac{dy}{1 + y^2} \\\\
&= \\frac{\\pi}{2} - \\frac{\\pi}{4} \\\\
&= +\\frac{\\pi}{4}
\\end{aligned}
$$

となるのに対し、積分の順番を入れ替えると符号が反転して

$$
\\begin{aligned}
\\int_1^\\infty \\left(\\int_1^\\infty \\frac{x^2 - y^2}{(x^2 + y^2)^2}\\,dy\\right)dx
&= \\int_1^\\infty \\left[\\frac{y}{x^2 + y^2}\\right]_{y=1}^{y\\to\\infty} dx \\\\
&= \\int_1^\\infty \\left(-\\frac{1}{1 + x^2}\\right)dx \\\\
&= -\\frac{\\pi}{4}
\\end{aligned}
$$

と、**値が正反対に食い違ってしまう**<!--mn:mn-18-5-->！

::: margin mn-18-5 | なぜ反復積分が$+\\pi/4$と$-\\pi/4$に割れたのか | 値が正反対に食い違ってしまう
背景には$\\int_1^\\infty\\bigl(\\int_1^\\infty \\lvert f(x, y)\\rvert\\,dx\\bigr)\\,dy = \\infty$（絶対発散）があります。極座標$(x, y) = (r\\cos\\theta, r\\sin\\theta)$で$f(x, y) = \\frac{\\cos(2\\theta)}{r^2}$であり、固定した角度幅$\\theta \\in [\\frac{\\pi}{6}, \\frac{\\pi}{4}]$に制限すれば$r \\ge 2$で$x, y \\ge 1$かつ$\\cos(2\\theta) \\ge 0$となるため、$[1, R] \\times [1, R]$上の正の寄与の積分だけで$\\int_2^R \\int_{\\pi/6}^{\\pi/4} \\frac{\\cos(2\\theta)}{r}\\,d\\theta\\,dr = \\frac{2 - \\sqrt{3}}{4}\\log\\frac{R}{2} \\to +\\infty$と対数発散します。対称に$\\theta \\in [\\frac{\\pi}{4}, \\frac{\\pi}{3}]$側でも符号付きの負の寄与（非負の負部分$\\max(-f, 0)$とは区別して$f \\le 0$の側の積分）が$-\\infty$へ発散するため、切り出し方（$x$軸方向に先に足すか$y$軸方向に先に足すか）によって$\\infty - \\infty$の打ち消し合いが変わり、反復積分の値が食い違ってしまうのです。
:::

つまり無限領域上の積分順序交換を安全に保証するための中心となる条件が、**「絶対値$\\lvert f(x, y)\\rvert$の積分が有限であること（絶対収束）」**である（絶対収束しなくても順序交換が偶然成り立つ例はあるが、一般には絶対収束なしに交換は保証できない）。さらにルベーグ積分を経由せず広義リーマン積分の枠内で順序交換を保証する十分条件として、この証明では、絶対値の反復積分が有限であることに加えて、下記の<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](#thm-18-2)<!--/ref-->で課す固定した局所有限格子に基づく区分的連続性（格子条件）と、両方向の局所一様尾部支配（両方向の可積分優関数の存在）も仮定する。まずは有限長方形の場合の反復積分交換（<!--ref:improper-integrals-fubini#lem-18-1|補題 {n}.1-->[補題 18.1](#lem-18-1)<!--/ref-->）を確認したうえで、無限長方形上の**フビニ型積分順序交換定理**を証明しよう。

<a id="lem-18-1"></a>
> **補題 18.1（有界閉長方形上の格子区分的連続関数の反復積分交換）**
> 有界閉長方形$R = [c, d] \\times [u, v]$（$c < d,\\ u < v$）において、有限個の分割点$c = x_0 < x_1 < \\cdots < x_p = d$および$u = y_0 < y_1 < \\cdots < y_q = v$が存在し、複素数値関数$f\\colon R \\to \\mathbb{C}$が次の2条件を満たすと仮定する（とくに$f$が$R$全体で連続な場合を含む）：
>
> - 各開小長方形$(x_{i-1}, x_i) \\times (y_{j-1}, y_j)$上で$f$は連続であり、かつ閉小長方形$[x_{i-1}, x_i] \\times [y_{j-1}, y_j]$全体へ連続関数$f_{i, j}$として連続延長できる。
> - 各縦の格子線$x = x_i$（$0 \\le i \\le p$）上で$y \\mapsto f(x_i, y)$は$\\mathrm{PC}([u, v])$に属し、各横の格子線$y = y_j$（$0 \\le j \\le q$）上で$x \\mapsto f(x, y_j)$は$\\mathrm{PC}([c, d])$に属する。
>
> このとき、すべての$x \\in [c, d]$に対して$G(x) := \\int_u^v f(x, y)\\,dy$が、すべての$y \\in [u, v]$に対して$H(y) := \\int_c^d f(x, y)\\,dx$が存在してそれぞれ$\\mathrm{PC}([c, d])$、$\\mathrm{PC}([u, v])$に属し、両方向の反復積分が存在して等しい：
>
> $$
> \\int_c^d \\left(\\int_u^v f(x, y)\\,dy\\right)dx
> = \\int_u^v \\left(\\int_c^d f(x, y)\\,dx\\right)dy.
> $$

**証明.** まず内側の積分$G(x) = \\int_u^v f(x, y)\\,dy$がすべての$x \\in [c, d]$で存在することを確認する。各開区間$x \\in (x_{i-1}, x_i)$では、$y \\mapsto f(x, y)$は各$(y_{j-1}, y_j)$上で連続関数$f_{i, j}(x, y)$に一致し端点$y_0, \\dots, y_q$で有限な片側極限を持つため$\\mathrm{PC}([u, v])$に属し、有限点$y_0, \\dots, y_q$での値は1次元積分を変えないから

$$
\\begin{aligned}
G(x) &= \\sum_{j=1}^q \\int_{y_{j-1}}^{y_j} f_{i, j}(x, y)\\,dy \\\\
&=: G_i(x) \\qquad \\bigl(x \\in (x_{i-1}, x_i)\\bigr)
\\end{aligned}
$$

となる。また各格子線$x = x_i$（$0 \\le i \\le p$）上でも仮定より$y \\mapsto f(x_i, y) \\in \\mathrm{PC}([u, v])$ゆえ$G(x_i)$が有限値として存在する。各$f_{i, j}$はコンパクト集合$[x_{i-1}, x_i] \\times [y_{j-1}, y_j]$上で一様連続であるから$G_i$は閉区間$[x_{i-1}, x_i]$上で連続（$x' \\to x$で$\\bigl\\lvert \\int_{y_{j-1}}^{y_j}(f_{i, j}(x', y) - f_{i, j}(x, y))\\,dy\\bigr\\rvert \\le (y_j - y_{j-1})\\sup_y\\lvert f_{i, j}(x', y) - f_{i, j}(x, y)\\rvert \\to 0$）である。よって$G$は各$(x_{i-1}, x_i)$上で連続かつ各分割点で有限な片側極限を持ち$G \\in \\mathrm{PC}([c, d])$となる。外側のリーマン積分は有限個の分割点$x_0, \\dots, x_p$での値$G(x_i)$の変更に影響されないため、

$$
\\begin{aligned}
\\int_c^d G(x)\\,dx
&= \\sum_{i=1}^p \\int_{x_{i-1}}^{x_i} G_i(x)\\,dx \\\\
&= \\sum_{i=1}^p \\sum_{j=1}^q \\int_{x_{i-1}}^{x_i}\\left(\\int_{y_{j-1}}^{y_j} f_{i, j}(x, y)\\,dy\\right)dx.
\\end{aligned}
$$

まったく対称に$H(y) = \\int_c^d f(x, y)\\,dx$もすべての$y \\in [u, v]$で存在して$H \\in \\mathrm{PC}([u, v])$に属し、$\\int_u^v H(y)\\,dy = \\sum_{j=1}^q \\sum_{i=1}^p \\int_{y_{j-1}}^{y_j}\\bigl(\\int_{x_{i-1}}^{x_i} f_{i, j}(x, y)\\,dx\\bigr)\\,dy$となる。

したがって、最初から$f$が$R = [c, d] \\times [u, v]$全体で連続である場合（各連続延長$f_{i, j}$）について両辺の一致を示せば十分である。このとき$G(x) = \\int_u^v f(x, y)\\,dy$は$[c, d]$上連続、$H(y) = \\int_c^d f(x, y)\\,dx$も$[u, v]$上連続である。等しさを示すため、$F(t) := \\int_c^t \\bigl(\\int_u^v f(x, y)\\,dy\\bigr)\\,dx - \\int_u^v \\bigl(\\int_c^t f(x, y)\\,dx\\bigr)\\,dy$（$t \\in [c, d]$）とおく。明らかに$F(c) = 0$である。第1項は$G$の連続性より$t$に関して微分可能で導関数は$G(t) = \\int_u^v f(t, y)\\,dy$。第2項の積分核$K(t, y) := \\int_c^t f(x, y)\\,dx$は$R$上で連続、かつ$\\partial_t K(t, y) = f(t, y)$も$R$上で連続であるから、<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](#thm-18-1)<!--/ref--> (2)（有界閉区間$[u, v]$と$[c, d]$に対する積分記号下微分）により第2項の導関数も$\\int_u^v f(t, y)\\,dy$に一致する。したがってすべての$t \\in [c, d]$で$F'(t) = 0$となり、$F(d) = F(c) = 0$が従う。$\\blacksquare$

---

<a id="sec-18-3"></a>
## §18.3 フビニ型広義積分順序交換と級数の項別積分

::: prereq
### 区分的連続関数の広義リーマン積分と優収束型極限交換定理 | <!--ref:improper-integrals-fubini#thm-18-1|§{n}.1 定理 {n}.1-->[§18.1 定理 18.1](#thm-18-1)<!--/ref-->
<!--ref:improper-integrals-fubini#def-18-1|定義 {n}.1-->[定義 18.1](#def-18-1)<!--/ref-->の単調収束性、および共通の可積分優関数と局所一様収束のもとでの極限と広義積分の交換。

### 有界閉長方形上の格子区分的連続関数の反復積分交換 | <!--ref:improper-integrals-fubini#lem-18-1|§{n}.2 補題 {n}.1-->[§18.2 補題 18.1](#lem-18-1)<!--/ref-->
局所有限分割で連続延長できる$2$変数関数の有界閉長方形上における反復積分の交換。
:::

いま<!--ref:improper-integrals-fubini#lem-18-1|補題 {n}.1-->[補題 18.1](#lem-18-1)<!--/ref-->と<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](#thm-18-1)<!--/ref-->を組み合わせると、無限領域上の反復積分交換がすっきり証明でき、続いてその離散版にあたる無限級数との項別積分交換も得られる。

<a id="thm-18-2"></a>
> **定理 18.2（無限領域上の広義リーマン積分のフビニ型順序交換定理）**
> $I_1 = (a, b)$および$I_2 = (c, d)$を開区間とする（$-\\infty \\le a < b \\le +\\infty,\\ -\\infty \\le c < d \\le +\\infty$。閉端点を含む半開・半無限区間や有界閉区間も同様）。関数$f\\colon I_1 \\times I_2 \\to \\mathbb{C}$が次の3条件を満たすと仮定する：
>
> 1. **固定した局所有限格子に基づく区分的連続性**
>    各軸に固定した局所有限な分割点集合$P_1 \\subset I_1$および$P_2 \\subset I_2$（任意の有界閉区間$K_1 \\subset I_1,\\ K_2 \\subset I_2$に対して$P_1 \\cap K_1,\\ P_2 \\cap K_2$が有限集合となる点集合。$f$が$I_1 \\times I_2$全体で連続なら$P_1 = P_2 = \\emptyset$）が存在して、次を満たす：
>    - $I_1 \\setminus P_1$の各連結成分$U$と$I_2 \\setminus P_2$の各連結成分$V$の積$U \\times V$上で$f$は連続であり、任意の有界閉長方形$[p, q] \\times [r, s] \\subset I_1 \\times I_2$に対して非空な各開小長方形$(U \\cap (p, q)) \\times (V \\cap (r, s))$上の制限は閉小長方形$\\overline{U \\cap (p, q)} \\times \\overline{V \\cap (r, s)}$へ連続延長できる（片側連続延長が可能）。
>    - 各縦の格子線$x \\in P_1$に対して$y \\mapsto f(x, y)$は$\\mathrm{PC}_{\\mathrm{loc}}(I_2)$に属し、各横の格子線$y \\in P_2$に対して$x \\mapsto f(x, y)$は$\\mathrm{PC}_{\\mathrm{loc}}(I_1)$に属する。
> 2. **両方向の局所一様尾部支配**
>    - $I_1$内の任意の有界閉区間$K_1 \\subset I_1$に対し$\\int_c^d M_{K_1}(y)\\,dy < \\infty$なる非負関数$M_{K_1} \\in \\mathrm{PC}_{\\mathrm{loc}}(I_2)$が存在し、すべての$(x, y) \\in K_1 \\times I_2$で$\\lvert f(x, y)\\rvert \\le M_{K_1}(y)$が成り立つ。
>    - $I_2$内の任意の有界閉区間$K_2 \\subset I_2$に対し$\\int_a^b L_{K_2}(x)\\,dx < \\infty$なる非負関数$L_{K_2} \\in \\mathrm{PC}_{\\mathrm{loc}}(I_1)$が存在し、すべての$(x, y) \\in I_1 \\times K_2$で$\\lvert f(x, y)\\rvert \\le L_{K_2}(x)$が成り立つ。
> 3. **絶対値の反復可積分性**
>    片側の反復絶対積分が有限である、すなわち
>
>    $$
>    \\int_a^b \\left(\\int_c^d \\lvert f(x, y)\\rvert\\,dy\\right)dx < \\infty
>    $$
>
>    （または$x$と$y$を入れ替えた反復絶対積分が有限である）。
>
> このとき、内側の積分$G(x) := \\int_c^d f(x, y)\\,dy$（すべての$x \\in I_1$）および$H(y) := \\int_a^b f(x, y)\\,dx$（すべての$y \\in I_2$）は全点で絶対収束して存在し、それぞれ局所区分的連続かつ$I_1, I_2$上で絶対収束し、両方向の反復積分が存在して一致する：
>
> $$
> \\int_a^b \\left(\\int_c^d f(x, y)\\,dy\\right)dx
> = \\int_c^d \\left(\\int_a^b f(x, y)\\,dx\\right)dy.
> $$

**証明.** 対称性より仮定(3)は$\\int_a^b\\bigl(\\int_c^d \\lvert f(x, y)\\rvert\\,dy\\bigr)\\,dx < \\infty$の形で与えられているとしてよい。

まず内側の積分が全点で絶対収束することを確認する。任意の$x \\in I_1$に対し$x$を含む有界閉区間$K_1 \\subset I_1$をとると、仮定(1)より$y \\mapsto f(x, y)$は（$x \\in P_1$でも$x \\notin P_1$でも）$\\mathrm{PC}_{\\mathrm{loc}}(I_2)$に属し、仮定(2)よりすべての$y \\in I_2$で$\\lvert f(x, y)\\rvert \\le M_{K_1}(y)$（$\\int_c^d M_{K_1}(y)\\,dy < \\infty$）を満たす。したがって$G(x) = \\int_c^d f(x, y)\\,dy$および$\\widetilde{G}(x) := \\int_c^d \\lvert f(x, y)\\rvert\\,dy$はすべての$x \\in I_1$で絶対収束して存在する。まったく対称に、$H(y) = \\int_a^b f(x, y)\\,dx$および$\\widetilde{H}(y) := \\int_a^b \\lvert f(x, y)\\rvert\\,dx$もすべての$y \\in I_2$で絶対収束して存在する。

次に$I_1, I_2$を尽くす有界閉区間列$A_k = [p_k, q_k] \\subset I_1$（$p_k \\downarrow a,\\ q_k \\uparrow b$）および$B_m = [r_m, s_m] \\subset I_2$（$r_m \\downarrow c,\\ s_m \\uparrow d$）を固定し、截断した関数

$$
\\begin{aligned}
G_m(x) &:= \\int_{r_m}^{s_m} f(x, y)\\,dy, \\\\
\\widetilde{G}_m(x) &:= \\int_{r_m}^{s_m} \\lvert f(x, y)\\rvert\\,dy, \\\\
H_k(y) &:= \\int_{p_k}^{q_k} f(x, y)\\,dx, \\\\
\\widetilde{H}_k(y) &:= \\int_{p_k}^{q_k} \\lvert f(x, y)\\rvert\\,dx
\\end{aligned}
$$

を用いて$G, \\widetilde{G} \\in \\mathrm{PC}_{\\mathrm{loc}}(I_1)$および$H, \\widetilde{H} \\in \\mathrm{PC}_{\\mathrm{loc}}(I_2)$を示す。任意の有界閉区間$K_1 = [p, q] \\subset I_1$を固定し、$\\{p, q\\} \\cup (P_1 \\cap K_1)$を並べて$m$に依らない同じ有限分割$p = x_0 < x_1 < \\cdots < x_N = q$をとる。各$m \\in \\mathbb{N}$に対し長方形$K_1 \\times B_m$上で$f$と$\\lvert f\\rvert$はいずれも<!--ref:improper-integrals-fubini#lem-18-1|補題 {n}.1-->[補題 18.1](#lem-18-1)<!--/ref-->の仮定を満たす（縦線$x = x_i \\notin P_1$は端点$p, q$のみであり、各$y$小開区間上の片側連続性から自動的に$\\mathrm{PC}(B_m)$に属する）。よって<!--ref:improper-integrals-fubini#lem-18-1|補題 {n}.1-->[補題 18.1](#lem-18-1)<!--/ref-->の証明より、各$G_m$（および$\\widetilde{G}_m$）は同じ分割$x_0 < \\cdots < x_N$に関して$\\mathrm{PC}(K_1)$に属し、各開小区間$(x_{i-1}, x_i)$上で連続であって閉小区間$[x_{i-1}, x_i]$へ連続関数$G_{m, i}$（および$\\widetilde{G}_{m, i}$）として片側連続延長できる（ただし分割点$x_i$での関数値$G_m(x_i)$自体は左右極限$G_{m, i}(x_i), G_{m, i+1}(x_i)$とは一般に区別される）。一方、仮定(2)によりすべての$x \\in K_1$に対して一様な尾部評価

$$
\\begin{aligned}
\\lvert G_m(x) - G(x)\\rvert
&\\le \\int_{c+}^{r_m} M_{K_1}(y)\\,dy + \\int_{s_m}^{d-} M_{K_1}(y)\\,dy \\\\
&\\xrightarrow{m \\to \\infty} 0, \\\\
\\lvert \\widetilde{G}_m(x) - \\widetilde{G}(x)\\rvert
&\\le \\int_{c+}^{r_m} M_{K_1}(y)\\,dy + \\int_{s_m}^{d-} M_{K_1}(y)\\,dy \\\\
&\\xrightarrow{m \\to \\infty} 0
\\end{aligned}
$$

が成り立つ。とくに各$(x_{i-1}, x_i)$上で$G_m \\to G$が一様収束するため、連続延長$G_{m, i}$は$[x_{i-1}, x_i]$全体でも一様コーシー列（$\\sup_{x\\in[x_{i-1}, x_i]}\\lvert G_{m, i}(x) - G_{m', i}(x)\\rvert = \\sup_{x\\in(x_{i-1}, x_i)}\\lvert G_m(x) - G_{m'}(x)\\rvert \\to 0$）となり、閉区間$[x_{i-1}, x_i]$上の連続関数$G_{\\infty, i}$へ一様収束する。$G_{\\infty, i}$は$(x_{i-1}, x_i)$上で$G$に一致するから、$G$は各$(x_{i-1}, x_i)$上で連続かつ各分割点で有限な左右極限$G_{\\infty, i}(x_i),\\ G_{\\infty, i+1}(x_i)$を持ち（分割点での値$G(x_i)$自体もすでに有限値として存在するため）、$G \\in \\mathrm{PC}(K_1)$である。$\\widetilde{G}$についてもまったく同様であり、$K_1$の任意性から$G, \\widetilde{G} \\in \\mathrm{PC}_{\\mathrm{loc}}(I_1)$が従う。さらに$\\lvert G(x)\\rvert \\le \\widetilde{G}(x)$と仮定(3)より$\\int_a^b \\lvert G(x)\\rvert\\,dx \\le \\int_a^b \\widetilde{G}(x)\\,dx < \\infty$ゆえ、左辺の反復積分$\\int_a^b G(x)\\,dx$は絶対収束する。まったく対称に、任意の$K_2 = [r, s] \\subset I_2$上でも固定分割$\\{r, s\\} \\cup (P_2 \\cap K_2)$と$L_{K_2}(x)$による一様尾部評価から、$H_k, \\widetilde{H}_k \\in \\mathrm{PC}(K_2)$の片側延長がそれぞれ一様収束して$H, \\widetilde{H} \\in \\mathrm{PC}_{\\mathrm{loc}}(I_2)$となる。

いま各$k, m \\in \\mathbb{N}$に対し長方形$A_k \\times B_m$上で<!--ref:improper-integrals-fubini#lem-18-1|補題 {n}.1-->[補題 18.1](#lem-18-1)<!--/ref-->を適用すると、

$$
\\int_{p_k}^{q_k}\\left(\\int_{r_m}^{s_m} f(x, y)\\,dy\\right)dx
= \\int_{r_m}^{s_m}\\left(\\int_{p_k}^{q_k} f(x, y)\\,dx\\right)dy
$$

が成り立つ。この等式でまず$k \\to \\infty$、続けて$m \\to \\infty$の極限をとって、両方向の反復積分がともに有限極限に一致することを示そう<!--mn:mn-18-6-->。

::: margin mn-18-6 | 極限$k \\to \\infty$と$m \\to \\infty$を2段階でとる手順 | 両方向の反復積分がともに有限極限に一致する
いきなり$k, m$を同時に動かすのではなく、まず$m$を固定して$k \\to \\infty$をとり、そのあとで$m \\to \\infty$をとるのが鍵です。第1段では有限区間$B_m$上の優関数$L_{B_m}(x)$が、第2段では全体の反復可積分性$\\widetilde{G}(x)$と$M_{K_1}(y)$が、それぞれ<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](#thm-18-1)<!--/ref-->の発動条件を完璧に満たしてくれます。
:::

**ステップ1（$m$を固定して$k \\to \\infty$をとる）.**
左辺について、$G_m \\in \\mathrm{PC}_{\\mathrm{loc}}(I_1)$かつすべての$x \\in I_1$で$\\lvert G_m(x)\\rvert \\le \\widetilde{G}(x)$であり、仮定(3)から$\\int_a^b \\widetilde{G}(x)\\,dx < \\infty$ゆえ$G_m$の$I_1$上の広義積分は絶対収束して$k \\to \\infty$で$\\int_a^b G_m(x)\\,dx$へ収束する。一方右辺については、$H_k, H \\in \\mathrm{PC}(B_m)$であり、すべての$y \\in B_m$で

$$
\\begin{aligned}
\\lvert H_k(y) - H(y)\\rvert
&\\le \\int_{a+}^{p_k} L_{B_m}(x)\\,dx + \\int_{q_k}^{b-} L_{B_m}(x)\\,dx \\\\
&\\xrightarrow{k \\to \\infty} 0
\\end{aligned}
$$

が$y \\in B_m$に関し一様に成り立つ。したがって有界閉区間$B_m$上で極限と積分が交換でき（<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](#thm-18-1)<!--/ref--> (1)の有界閉区間版）、すべての$m \\in \\mathbb{N}$に対して

$$
\\int_a^b \\left(\\int_{r_m}^{s_m} f(x, y)\\,dy\\right)dx
= \\int_{r_m}^{s_m} H(y)\\,dy
$$

が確定する。

**ステップ2（$m \\to \\infty$をとる）.**
まず上の式の$f$を$\\lvert f\\rvert$に置き換えて同じステップ1（$\\widetilde{G}_m, \\widetilde{H}_k, \\widetilde{H}$を用いる）を繰り返すと、すべての$m \\in \\mathbb{N}$で

$$
\\begin{aligned}
\\int_{r_m}^{s_m} \\widetilde{H}(y)\\,dy
&= \\int_a^b \\left(\\int_{r_m}^{s_m} \\lvert f(x, y)\\rvert\\,dy\\right)dx \\\\
&\\le \\int_a^b \\widetilde{G}(x)\\,dx < \\infty
\\end{aligned}
$$

が得られる。$\\widetilde{H}(y) \\ge 0$と$r_m \\downarrow c,\\ s_m \\uparrow d$および$\\lvert H(y)\\rvert \\le \\widetilde{H}(y)$から、$\\int_c^d \\lvert H(y)\\rvert\\,dy \\le \\int_c^d \\widetilde{H}(y)\\,dy \\le \\int_a^b \\widetilde{G}(x)\\,dx < \\infty$、すなわち右辺の反復積分$\\int_c^d H(y)\\,dy$も絶対収束し、$m \\to \\infty$でステップ1の右辺は$\\int_c^d H(y)\\,dy$へ収束する。

最後にステップ1の左辺$\\int_a^b G_m(x)\\,dx$の$m \\to \\infty$の極限を<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](#thm-18-1)<!--/ref--> (1)で評価しよう。すでに示した通り、任意の有界閉区間$K_1 \\subset I_1$上で

$$
\\begin{aligned}
\\lvert G_m(x) - G(x)\\rvert
&\\le \\int_{c+}^{r_m} M_{K_1}(y)\\,dy + \\int_{s_m}^{d-} M_{K_1}(y)\\,dy \\\\
&\\xrightarrow{m \\to \\infty} 0
\\end{aligned}
$$

がすべての$x \\in K_1$に関し一様に成り立つ。さらにすべての$m \\in \\mathbb{N}$とすべての$x \\in I_1$で$\\lvert G_m(x)\\rvert \\le \\widetilde{G}(x)$であり、$\\widetilde{G} \\in \\mathrm{PC}_{\\mathrm{loc}}(I_1)$かつ$\\int_a^b \\widetilde{G}(x)\\,dx < \\infty$である。ゆえに<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](#thm-18-1)<!--/ref--> (1)より

$$
\\lim_{m \\to \\infty}\\int_a^b G_m(x)\\,dx = \\int_a^b G(x)\\,dx
$$

となり、以上を合わせて$\\int_a^b G(x)\\,dx = \\int_c^d H(y)\\,dy$が完全に証明された。$\\blacksquare$

なお、本定理の離散版にあたる「無限級数（数え上げの和）と広義積分の交換」も、有限部分和に対する絶対積分評価から同じ精神で導くことができる。<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式や<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->の平滑化ペロン公式、<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->のテータ積分表示で何度も使う基本道具なので、系として刻んでおこう。

<a id="cor-18-1"></a>
> **系 18.1（無限級数と広義リーマン積分の項別積分交換）**
> $I = (a, b)$を開区間とし（閉端点を含む半開・有界閉区間も同様）、関数列$u_n \\in \\mathrm{PC}_{\\mathrm{loc}}(I)$（$n \\in \\mathbb{N}$）が次の2条件を満たすとする：
>
> 1. 各$u_n$は$I$上で絶対可積分であり、さらに総和が有限である：$\\sum_{n=1}^\\infty \\int_a^b \\lvert u_n(x)\\rvert\\,dx < \\infty$。
> 2. 任意の有界閉区間$[c, d] \\subset I$に対して、ある有限個の例外点集合$S_{c, d} \\subset [c, d]$を除いた$[c, d] \\setminus S_{c, d}$上で級数$\\sum_{n=1}^\\infty u_n(x)$が一様収束し、その和関数$S(x) := \\sum_{n=1}^\\infty u_n(x)$（例外点上では必要に応じて任意の有限値で補完したもの）は$\\mathrm{PC}_{\\mathrm{loc}}(I)$に属する（とくに各$u_n$が$I$上で連続かつ任意の$[c, d] \\subset I$上で$\\sum_{n=1}^\\infty \\sup_{x\\in[c, d]} \\lvert u_n(x)\\rvert < \\infty$を満たせば、級数は各$[c, d]$上で一様収束して和$S$も連続となるため、この条件は自動的に満たされる）。
>
> このとき$S$は$I$上絶対可積分であり（有限個の例外点での補完値の選び方は積分に影響しない）、項別積分
>
> $$
> \\int_a^b S(x)\\,dx
> = \\sum_{n=1}^\\infty \\int_a^b u_n(x)\\,dx
> $$
>
> が成り立つ（各点で級数が収束するとき左辺は$\\int_a^b \\bigl(\\sum_{n=1}^\\infty u_n(x)\\bigr)\\,dx$であり、$\\sum_{n\\in\\mathbb{Z}}$や$\\sum_{n=0}^\\infty$も番号付けを直せば同一）。

**証明.** 有限部分和$S_N(x) := \\sum_{n=1}^N u_n(x) \\in \\mathrm{PC}_{\\mathrm{loc}}(I)$（ただし$S_0(x) := 0$）をおく。任意の$N \\in \\mathbb{Z}_{\\ge 0}$と有界閉区間$[c, d] \\subset I$を固定し、条件(2)の有限例外点集合$S_{c, d} \\subset [c, d]$をとる。任意の整数$M > N$に対し、有限和の三角不等式と非負性より

$$
\\begin{aligned}
\\int_c^d \\lvert S_M(x) - S_N(x)\\rvert\\,dx
&\\le \\sum_{n=N+1}^M \\int_c^d \\lvert u_n(x)\\rvert\\,dx \\\\
&\\le \\sum_{n=N+1}^\\infty \\int_a^b \\lvert u_n(x)\\rvert\\,dx.
\\end{aligned}
$$

一方、$[c, d] \\setminus S_{c, d}$上で$S_M \\to S$が一様収束するから、逆三角不等式$\\bigl\\lvert \\lvert S_M - S_N\\rvert - \\lvert S - S_N\\rvert\\bigr\\rvert \\le \\lvert S_M - S\\rvert$および有限点$S_{c, d}$がリーマン積分を変えないことにより、

$$
\\begin{aligned}
&\\left\\lvert \\int_c^d \\lvert S_M(x) - S_N(x)\\rvert\\,dx - \\int_c^d \\lvert S(x) - S_N(x)\\rvert\\,dx\\right\\rvert \\\\
&\\qquad \\le (d - c)\\sup_{x \\in [c, d] \\setminus S_{c, d}} \\lvert S_M(x) - S(x)\\rvert \\\\
&\\qquad \\xrightarrow{M \\to \\infty} 0.
\\end{aligned}
$$

よって$M \\to \\infty$とすれば、任意の有界閉区間$[c, d] \\subset I$と$N \\in \\mathbb{Z}_{\\ge 0}$に対し

$$
\\int_c^d \\lvert S(x) - S_N(x)\\rvert\\,dx
\\le \\sum_{n=N+1}^\\infty \\int_a^b \\lvert u_n(x)\\rvert\\,dx
$$

が成り立つ。右辺は$[c, d]$に依らない有限定数であり被積分関数は非負ゆえ、定点$p_0 \\in I$の左右で$c \\to a+,\\ d \\to b-$と区間を尽くせば単調収束性により$S - S_N$は$I$上絶対可積分であり、

$$
\\int_a^b \\lvert S(x) - S_N(x)\\rvert\\,dx
\\le \\sum_{n=N+1}^\\infty \\int_a^b \\lvert u_n(x)\\rvert\\,dx
$$

を得る。とくに$N = 0$とすれば$\\int_a^b \\lvert S(x)\\rvert\\,dx \\le \\sum_{n=1}^\\infty \\int_a^b \\lvert u_n(x)\\rvert\\,dx < \\infty$より$S$は$I$上絶対可積分である。さらに$N \\ge 1$では有限和の線形性$\\int_a^b S_N(x)\\,dx = \\sum_{n=1}^N \\int_a^b u_n(x)\\,dx$より

$$
\\begin{aligned}
\\left\\lvert \\int_a^b S(x)\\,dx - \\sum_{n=1}^N \\int_a^b u_n(x)\\,dx\\right\\rvert
&\\le \\int_a^b \\lvert S(x) - S_N(x)\\rvert\\,dx \\\\
&\\le \\sum_{n=N+1}^\\infty \\int_a^b \\lvert u_n(x)\\rvert\\,dx \\\\
&\\xrightarrow{N \\to \\infty} 0
\\end{aligned}
$$

となり、結論の等式が従う。$\\blacksquare$

ここで最初の反例と次の出番に立ち返って、<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](#thm-18-2)<!--/ref-->の条件を確かめておこう。<!--ref:improper-integrals-fubini#sec-18-2|§{n}.2-->[§18.2](#sec-18-2)<!--/ref-->で見た反例$f(x, y) = \\frac{x^2 - y^2}{(x^2 + y^2)^2}$（$[1, \\infty) \\times [1, \\infty)$）は全領域で連続（条件1）であり、たとえば$x \\in K_1 = [1, R]$に制限すると$\\lvert f(x, y)\\rvert \\le \\frac{R^2 + y^2}{(1 + y^2)^2}$（$y \\in [1, \\infty)$上可積分）となって$x$方向・$y$方向とも局所一様尾部支配（条件2）すら満たしている。破れていたのはただ$1$つ、条件3の反復絶対積分$\\int_1^\\infty\\bigl(\\int_1^\\infty \\lvert f(x, y)\\rvert\\,dy\\bigr)\\,dx < \\infty$だけであった。これに対して、<!--ref:fourier#sec-20-2|第{n}章 §{n}.2-->[第20章 §20.2](./ch20-fourier-transform-and-inversion.md#sec-20-2)<!--/ref-->で扱う積$g(t)e^{-\\pi\\varepsilon^2 y^2}e^{2\\pi i(x - t)y}$（$\\varepsilon > 0$固定、$g \\in \\mathrm{PC}_{\\mathrm{loc}}(\\mathbb{R})$は有界かつ絶対可積分）では、実数直線全体での$g$の不連続点集合（各有界閉区間では有限）を$P_1$、$P_2 = \\emptyset$とすれば格子条件（条件1）が成り立ち、$\\sup\\lvert g\\rvert\\,e^{-\\pi\\varepsilon^2 y^2}$と$\\lvert g(t)\\rvert$が両方向の優関数（条件2）を与え、積$\\bigl(\\int_{\\mathbb{R}}\\lvert g(t)\\rvert\\,dt\\bigr)\\bigl(\\int_{\\mathbb{R}} e^{-\\pi\\varepsilon^2 y^2}\\,dy\\bigr) < \\infty$が条件3を保証するため、安全に積分順序を交換できる。

こうして無限積分の極限・微分・順序交換・項別積分を扱う基礎は揃った。しかし、これから関数$f(x)$を波$\\widehat{f}(y) = \\int_{-\\infty}^\\infty f(x)e^{-2\\pi i xy}\\,dx$へ移して微分や部分積分を繰り返すと、空間側には$x^m f^{(k)}(x)$が、周波数側には$y^k (\\widehat{f})^{(m)}(y)$が次々と現れる。**何回微分しても何次の多項式を掛けても可積分優関数の条件を壊さず、しかも波の側へ写しても同じ性質を保ち続ける理想の関数空間**をどう選べばよいだろうか——この問いを次章（<!--ch:improper-schwartz-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->）で解く。

---

<a id="sec-18-4"></a>
## §18.4 演習問題

---

<a id="col-18-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――無限積分の厳密化と「良い関数空間」の追求
#### 1. 19世紀の解析学を悩ませた「極限と積分の交換」

18世紀の**レオンハルト・オイラー**（Leonhard Euler）や19世紀初頭の**ジョゼフ・フーリエ**（Jean-Baptiste Joseph Fourier）たちは、無限級数や無限積分の微分・極限・順序交換をほとんど形式的な計算規則として縦横に使いこなし、驚くべき公式を次々と発見した。しかし19世紀半ばに入ると、項別積分や反復積分の順序交換が破綻する反例が次々と見つかり、解析学は「いつ交換してよいのか」を厳密に問い直す時代へ入る。

**ベルンハルト・リーマン**（Bernhard Riemann）は1854年の教授資格論文（三角級数に関する論考、没後の1867年刊 [\`[Rie1854]\`](../references/bibliography.md#bib-rie1854)）で積分の定義を精密化し、今日「リーマン積分」と呼ばれる枠組みを与えた。ところが19世紀後半には、リーマン積分の枠内で極限操作を扱う際の窮屈さ（たとえば各点収束する有界関数列の極限がリーマン可積分になるとは限らない問題）が露わになり、**アンリ・ルベーグ**（Henri Lebesgue）は1902年に測度論に基づく**ルベーグ積分**の理論を築き[\`[Leb1902]\`](../references/bibliography.md#bib-leb1902)、続いて一般の**優収束定理**を1908年に発表して1910年に詳述することになる（標準的定義との橋渡しは<!--ref:appendix#sec-A-1|{label} §{n}.1-->[巻末補遺 §A.1](./appendix.md#sec-A-1)<!--/ref-->参照）。

本書の<!--chtext:improper-integrals-fubini-->第18章<!--/chtext-->で採ったアプローチ、すなわち有界閉区間上で区分的連続枠組みにおける一様収束を課し、無限遠の尾部を一斉に押さえる可積分優関数$M(x)$を置くことで、リーマン積分だけで優収束型定理とフビニ型定理を完結させる方法は、古典的な広義積分論や初等フーリエ解析の手法を踏まえた本章独自の組立てである（関連する広義積分の扱いや「適度な減衰関数」の枠組みについては、杉浦光夫『解析入門』[\`[Sug]\`](../references/bibliography.md#bib-sug) や Stein–Shakarchi [\`[SS03-FA]\`](../references/bibliography.md#bib-ss03-fa) も参照）。

#### 2. ローラン・シュワルツと「シュワルツ空間$\\mathcal{S}(\\mathbb{R})$」の発明

フーリエ解析の舞台として$\\mathcal{S}(\\mathbb{R})$が決定的な役割を果たすことを定式化したのは、フランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）である。シュワルツは1945年以降の論文で理論を発表し、1950–1951年の大著 *Théorie des distributions* [\`[Sch50]\`](../references/bibliography.md#bib-sch50) に体系化する中で、ディラックのデルタ関数や階段関数の微分を厳密に扱うための「超関数論」を構築した。

超関数論における重要な課題の1つが、「超関数にフーリエ変換をどう定義するか」という問題であった。台が有界な試験関数空間$\\mathcal{D}(\\mathbb{R}) = C_c^\\infty(\\mathbb{R})$は微分に対しては非常に扱いやすいが、フーリエ変換では閉じていない。その見通しは次の通りである。$f \\in \\mathcal{D}(\\mathbb{R})$では積分範囲が有限区間に限られ、複素パラメータに延ばした被積分関数が各コンパクト集合上でその有限区間上一様に有界となるため、複素パラメータに関する<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->によりフーリエ変換は複素変数の整関数へ延びる。もし変換もコンパクト台を持つとすれば実軸上の開区間で消えることになり、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）より変換は恒等的に$0$、さらに<!--ch:fourier-->[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->で証明するフーリエ反転公式（<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->）によって元の関数自身も恒等的に$0$となる。したがって恒等的に$0$でない限り、フーリエ変換は**コンパクトな台を持たなくなってしまう**のである。

そこでシュワルツは、「台が有界である」という条件を緩め、「関数自身だけでなくすべての階数の導関数も無限遠で任意の多項式より速く$0$へ減衰する（急減少する）」という条件に差し替えることで、フーリエ変換のもとで完全に自分自身へ写る美しい空間$\\mathcal{S}(\\mathbb{R})$を定式化した（次章<!--ch:improper-schwartz-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->で導入し、後の<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->で学ぶ緩増加超関数$\\mathcal{S}'(\\mathbb{R})$の双対舞台となる空間である）。この単純だが絶妙な空間の設計によって、フーリエ反転公式、ポアソン和公式、そして素数分布の明示公式までが、淀みない1本の直線で結ばれることになったのである。
:::
`,$=`# 第<!--chnum:improper-integrals-fubini-->18<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:improper-integrals-fubini#sec-18-1|{label}（§{n}.1〜§{n}.3）-->[第18章（§18.1〜§18.3）](../chapters/ch18-improper-integrals-and-fubini.md#sec-18-1)<!--/ref-->の定義・補題・命題・定理・系および大学初年次の微分積分学・線形代数・集合と位相のみで解くことができる。

---

<a id="exr-18-1"></a>
### 問題 18.1（反例・証明｜★☆☆）
無限区間上の広義リーマン積分において、<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (1) の仮定である「優関数$M(x)$の存在」を外した場合と満たした場合の違いを、次の2つの関数列で調べよ（(1)は開区間$(0, \\infty)$上の広義積分とみたとき、コンパクト一様収束は成り立ち優関数だけの仮定が破れる）。

1. $n \\in \\mathbb{N}$に対し、$f_n(x) := \\frac{n x}{1 + n^2 x^4}$（$x \\ge 0$）とおく。
   - 各$x \\ge 0$に対する極限$f(x) := \\lim_{n \\to \\infty} f_n(x)$を求め、任意の$c > 0$に対して区間$[c, \\infty)$上で$f_n \\to 0$が一様収束する（とくに開区間$(0, \\infty)$上では各コンパクト閉区間上で局所一様収束する）一方、区間$[0, 1]$上では一様収束しないことを示せ。
   - 各$n \\in \\mathbb{N}$について$\\int_0^\\infty f_n(x)\\,dx$を直接計算し、$\\lim_{n \\to \\infty}\\int_0^\\infty f_n(x)\\,dx \\ne \\int_0^\\infty f(x)\\,dx$となることを確かめよ。またなぜ$f_n(x)$全体を抑える可積分優関数$M(x)$が$[0, \\infty)$上に存在しないか説明せよ。
2. 一方、$g_n(x) := \\frac{1}{1 + x^2 + x^4/n}$（$x \\in \\mathbb{R},\\ n \\in \\mathbb{N}$）とおく。すべての$x \\in \\mathbb{R}$で成り立つ優関数$M(x)$を見つけ、<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (1) を用いて

   $$
   \\lim_{n \\to \\infty}\\int_{-\\infty}^{\\infty} \\frac{dx}{1 + x^2 + x^4/n} = \\pi
   $$

   を厳密に証明せよ。

::: details ヒント
1. $x = 0$では$f_n(0) = 0$、$x > 0$では分母が$n^2$で増えるので$f_n(x) \\to 0$。一方$x_n = n^{-1/2} \\in (0, 1]$という一点での値$f_n(n^{-1/2})$が$+\\infty$へ発散することから、$[0, 1]$上で一様収束しないと分かる。積分は置換$u = n x^2$で計算でき、$n$に依らない定数になる。
2. 分母の$x^4/n \\ge 0$を落とせば$\\lvert g_n(x)\\rvert \\le \\frac{1}{1 + x^2}$という定数$n$に依存しない優関数が得られ、任意の有界閉区間$[-R, R]$上での一様収束は$\\lvert g_n(x) - \\frac{1}{1+x^2}\\rvert \\le \\frac{R^4}{n}$からただちに示せる。
:::

::: details 解答
1. $x = 0$のときすべての$n \\in \\mathbb{N}$で$f_n(0) = 0$、$x > 0$のとき

   $$
   \\begin{aligned}
   0 \\le f_n(x)
   &\\le \\frac{n x}{n^2 x^4} \\\\
   &= \\frac{1}{n x^3} \\\\
   &\\xrightarrow{n \\to \\infty} 0
   \\end{aligned}
   $$

   であるから、すべての$x \\ge 0$で各点極限は$f(x) = 0$である。さらに任意の$c > 0$に対して、$x \\in [c, \\infty)$上で$\\lvert f_n(x) - 0\\rvert \\le \\frac{1}{n c^3} \\to 0$（$n \\to \\infty$）が$x$に依らず成り立つため、$[c, \\infty)$上で一様収束する（とくに開区間$(0, \\infty)$上の任意の有界閉区間$[c, d] \\subset (0, \\infty)$上で一様収束、すなわち$(0, \\infty)$上局所一様収束する）。一方$x_n := n^{-1/2} \\in (0, 1]$における値は

   $$
   \\begin{aligned}
   f_n(n^{-1/2})
   &= \\frac{\\sqrt{n}}{1 + 1} \\\\
   &= \\frac{\\sqrt{n}}{2} \\\\
   &\\xrightarrow{n \\to \\infty} +\\infty
   \\end{aligned}
   $$

   となるため、$\\sup_{x\\in[0,1]}\\lvert f_n(x) - 0\\rvert \\ge \\frac{\\sqrt{n}}{2} \\to +\\infty$であり、$[0, 1]$上では一様収束しない。

   次に各$n \\in \\mathbb{N}$の広義積分を計算する。置換$u = n x^2$を実行すると$du = 2n x\\,dx$（すなわち$n x\\,dx = \\frac{1}{2}\\,du$）であり、$x \\colon 0 \\to B$で$u \\colon 0 \\to n B^2$となるから、

   $$
   \\begin{aligned}
   \\int_0^B \\frac{n x}{1 + n^2 x^4}\\,dx
   &= \\frac{1}{2}\\int_0^{n B^2} \\frac{du}{1 + u^2} \\\\
   &= \\frac{1}{2}\\arctan(n B^2) \\\\
   &\\xrightarrow{B \\to \\infty} \\frac{\\pi}{4}.
   \\end{aligned}
   $$

   ゆえに$\\lim_{n \\to \\infty}\\int_0^\\infty f_n(x)\\,dx = \\frac{\\pi}{4} \\ne 0 = \\int_0^\\infty f(x)\\,dx$である。また開区間$(0, \\infty)$上の広義積分として見れば局所一様収束の仮定は満たされているにもかかわらず極限交換が破綻する理由は、可積分な優関数$M(x)$が存在しないことにある。実際、$x \\in (0, 1]$を固定して$n = \\lceil 1/x^2\\rceil \\in \\mathbb{N}$をとると$1 \\le n x^2 < 1 + x^2 \\le 2$ゆえ、

   $$
   \\begin{aligned}
   \\sup_{n \\in \\mathbb{N}} f_n(x)
   &\\ge f_{\\lceil 1/x^2\\rceil}(x) \\\\
   &\\ge \\frac{(1/x^2)x}{1 + 2^2} \\\\
   &= \\frac{1}{5x}
   \\end{aligned}
   $$

   が成り立つ。したがって共通の優関数$M \\in \\mathrm{PC}_{\\mathrm{loc}}((0, \\infty))$が存在したとすると、任意の$c \\in (0, 1)$に対し（有限個の例外点を除き）$M(x) \\ge \\frac{1}{5x}$より$\\int_c^1 M(x)\\,dx \\ge \\frac{1}{5}\\log\\frac{1}{c} \\xrightarrow{c \\to 0+} +\\infty$となり、$0$の近傍で広義可積分な優関数$M(x)$は存在し得ない（$0$の近くに有限面積$\\frac{\\pi}{4}$が集中して逃げる例）。

2. $g(x) := \\frac{1}{1 + x^2}$および$M(x) := \\frac{1}{1 + x^2}$とおく。$g_n, g, M$はすべて$\\mathbb{R}$上で連続であり、$\\int_{-\\infty}^{\\infty} M(x)\\,dx = \\bigl[\\arctan x\\bigr]_{-\\infty}^{\\infty} = \\pi < \\infty$である。すべての$n \\in \\mathbb{N}$と$x \\in \\mathbb{R}$に対し、$x^4/n \\ge 0$より

   $$
   \\begin{aligned}
   0 < g_n(x)
   &= \\frac{1}{1 + x^2 + x^4/n} \\\\
   &\\le \\frac{1}{1 + x^2} \\\\
   &= M(x).
   \\end{aligned}
   $$

   さらに任意の有界閉区間$[c, d] \\subset \\mathbb{R}$に対して$R := \\max(\\lvert c\\rvert, \\lvert d\\rvert)$とおくと、$x \\in [c, d]$で

   $$
   \\begin{aligned}
   \\lvert g_n(x) - g(x)\\rvert
   &= \\frac{x^4/n}{(1 + x^2)(1 + x^2 + x^4/n)} \\\\
   &\\le \\frac{R^4}{n} \\\\
   &\\xrightarrow{n \\to \\infty} 0
   \\end{aligned}
   $$

   となり、任意の有界閉区間上で$g_n \\to g$が一様収束する。よって<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (1) より極限と積分を交換でき、

   $$
   \\begin{aligned}
   \\lim_{n \\to \\infty}\\int_{-\\infty}^{\\infty} g_n(x)\\,dx
   &= \\int_{-\\infty}^{\\infty} \\frac{dx}{1 + x^2} \\\\
   &= \\pi
   \\end{aligned}
   $$

   が成り立つ。$\\blacksquare$
:::

---

<a id="exr-18-2"></a>
### 問題 18.2（証明・計算｜★★☆）
ディリクレ積分$\\int_0^\\infty \\frac{\\sin x}{x}\\,dx = \\frac{\\pi}{2}$は、絶対収束しない（$\\int_0^\\infty \\frac{\\lvert\\sin x\\rvert}{x}\\,dx = \\infty$）代表例である。<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->および<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->のみを用いて、以下の2通りの方法でこの等式を厳密に証明せよ（ただし$x = 0$では$\\frac{\\sin x}{x}$の値を$1$と補完する）。

1. **積分記号下微分による証明**
   $a > 0$に対し$F(a) := \\int_0^\\infty e^{-ax}\\frac{\\sin x}{x}\\,dx$とおく。
   - $F(a)$は$(0, \\infty)$上$C^1$級であり、$F'(a) = -\\frac{1}{1 + a^2}$かつ$\\lim_{a \\to \\infty} F(a) = 0$であることを示し、$F(a) = \\arctan(1/a)$（$a > 0$）を導け。
   - 部分積分を用いて任意の$0 < a \\le 1$および$B > 0$に対し尾部評価

     $$
     \\left\\lvert \\int_B^\\infty e^{-ax}\\frac{\\sin x}{x}\\,dx\\right\\rvert \\le \\frac{2}{B}
     $$

     （$a$に依らない一様評価）が成り立つことを示し、$a \\to 0+$をとって$\\int_0^\\infty \\frac{\\sin x}{x}\\,dx = \\frac{\\pi}{2}$を証明せよ。
2. **フビニ型順序交換定理による別証**
   任意の固定した$0 < c < B$に対し、長方形$[c, B] \\times (0, \\infty)$上の関数$e^{-x y}\\sin x$に<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->を適用したうえで$c \\to 0+$の極限をとり、$\\int_0^B \\frac{\\sin x}{x}\\,dx = \\frac{\\pi}{2} - \\int_0^\\infty \\frac{e^{-B y}(\\cos B + y\\sin B)}{1 + y^2}\\,dy$を導け。さらに$B \\to \\infty$で右辺第2項が$0$へ収束することから$\\int_0^\\infty \\frac{\\sin x}{x}\\,dx = \\frac{\\pi}{2}$を別証せよ。

::: details ヒント
1. 任意の$a_0 > 0$に対しコンパクト区間$[a_0, A] \\subset (0, \\infty)$上では$\\lvert e^{-ax}\\frac{\\sin x}{x}\\rvert \\le e^{-a_0 x}$および$\\lvert \\partial_a(e^{-ax}\\frac{\\sin x}{x})\\rvert = \\lvert -e^{-ax}\\sin x\\rvert \\le e^{-a_0 x}$が$[0, \\infty)$上で広義可積分な優関数を与える。後半の一様収束では$\\int_B^R e^{-ax}\\frac{\\sin x}{x}\\,dx$に$e^{-ax}/x$と$\\sin x$の部分積分を施すと、$x \\mapsto e^{-ax}/x$が単調減少であることから$\\int_B^R \\bigl\\lvert \\frac{d}{dx}\\bigl(\\frac{e^{-ax}}{x}\\bigr)\\bigr\\rvert\\,dx = \\frac{e^{-aB}}{B} - \\frac{e^{-aR}}{R}$と符号が揃う！
2. $[0, B] \\times (0, \\infty)$全体では$x = 1/y$付近で$\\lvert e^{-xy}\\sin x\\rvert$が$1/y$程度の大きさになるため、$y \\in (0, \\infty)$上の共通の可積分優関数が存在せず<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->を直接適用できない。そこで$0 < c < B$をとって$[c, B] \\times (0, \\infty)$に制限すると、優関数$e^{-c y}$（$\\int_0^\\infty e^{-c y}\\,dy = 1/c < \\infty$）が取れて順序交換が正当化できる。そのあと$c \\to 0+$の極限をとるため、$\\bigl\\lvert \\int_0^c e^{-xy}\\sin x\\,dx\\bigr\\rvert \\le \\int_0^c x e^{-xy}\\,dx$を$y \\le 1/c$では$\\frac{c^2}{2}$で、$y > 1/c$では$\\frac{1}{y^2}$で上から抑えればよい。
:::

::: details 解答
1. $a_0 > 0$を任意にとり、コンパクト区間$K = [a_0, A] \\subset (0, \\infty)$を固定する。$f(a, x) := e^{-ax}\\frac{\\sin x}{x}$（$x = 0$では$e^{-ax}\\cdot 1$とする）と$\\partial_a f(a, x) = -e^{-ax}\\sin x$はともに$K \\times [0, \\infty)$上で連続であり、$\\lvert \\frac{\\sin x}{x}\\rvert \\le 1$（$x \\ge 0$）ゆえすべての$(a, x) \\in K \\times [0, \\infty)$に対して

   $$
   \\begin{aligned}
   \\lvert f(a, x)\\rvert &\\le e^{-a_0 x}, \\\\
   \\lvert \\partial_a f(a, x)\\rvert &\\le e^{-a_0 x}
   \\end{aligned}
   $$

   が成り立つ。$\\int_0^\\infty e^{-a_0 x}\\,dx = \\frac{1}{a_0} < \\infty$であるから、<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2) より$F$は$(0, \\infty)$上$C^1$級であり、すべての$a > 0$で

   $$
   F'(a) = -\\int_0^\\infty e^{-ax}\\sin x\\,dx
   $$

   が成り立つ。2回の部分積分（あるいは$\\operatorname{Im}\\int_0^\\infty e^{-(a - i)x}\\,dx = \\operatorname{Im}\\frac{1}{a - i}$）により、すべての$a > 0$で

   $$
   F'(a) = -\\frac{1}{1 + a^2}
   $$

   を得る。さらに$a \\ge 1$では$\\lvert F(a)\\rvert \\le \\int_0^\\infty e^{-ax}\\,dx = \\frac{1}{a} \\xrightarrow{a \\to \\infty} 0$である。一方$(-\\arctan a)' = -\\frac{1}{1 + a^2}$かつ$\\arctan(1/a) = \\frac{\\pi}{2} - \\arctan a \\xrightarrow{a \\to \\infty} 0$であるから、定数の差が$0$となりすべての$a > 0$で

   $$
   \\begin{aligned}
   F(a) &= \\frac{\\pi}{2} - \\arctan a \\\\
   &= \\arctan\\frac{1}{a}
   \\end{aligned}
   $$

   が確定する。

   次に$a \\to 0+$を正当化する。任意の$a \\in (0, 1]$と$0 < B < R$に対して、$u(x) := \\frac{e^{-ax}}{x}$は$[B, R]$上単調減少な$C^1$級正関数であり、$u'(x) < 0$である。部分積分を実行すると、$\\int \\sin x\\,dx = -\\cos x$より

   $$
   \\begin{aligned}
   \\int_B^R e^{-ax}\\frac{\\sin x}{x}\\,dx
   &= \\left[-\\frac{e^{-ax}\\cos x}{x}\\right]_B^R \\\\
   &\\quad + \\int_B^R \\left(\\frac{d}{dx}\\frac{e^{-ax}}{x}\\right)\\cos x\\,dx.
   \\end{aligned}
   $$

   $\\lvert\\cos x\\rvert \\le 1$と$\\frac{d}{dx}\\bigl(\\frac{e^{-ax}}{x}\\bigr) < 0$を用いれば、

   $$
   \\begin{aligned}
   \\left\\lvert \\int_B^R e^{-ax}\\frac{\\sin x}{x}\\,dx\\right\\rvert
   &\\le \\frac{e^{-aB}}{B} + \\frac{e^{-aR}}{R} \\\\
   &\\quad + \\int_B^R \\left(-\\frac{d}{dx}\\frac{e^{-ax}}{x}\\right)dx \\\\
   &= \\frac{2 e^{-aB}}{B} \\\\
   &\\le \\frac{2}{B}.
   \\end{aligned}
   $$

   $R \\to \\infty$として$\\bigl\\lvert \\int_B^\\infty e^{-ax}\\frac{\\sin x}{x}\\,dx\\bigr\\rvert \\le \\frac{2}{B}$（$a \\in (0, 1]$で一様、しかも$a = 0$のときは$\\int_0^\\infty \\frac{\\sin x}{x}\\,dx$の収束性もコーシー判定法から同時に従う）。よって任意の$\\varepsilon > 0$に対し$B := \\frac{6}{\\varepsilon}$を固定すれば、すべての$a \\in (0, 1]$で

   $$
   \\begin{aligned}
   \\left\\lvert \\int_0^\\infty \\frac{\\sin x}{x}\\,dx - F(a)\\right\\rvert
   &\\le \\int_0^B \\bigl(1 - e^{-ax}\\bigr)\\,dx \\\\
   &\\quad + \\left\\lvert \\int_B^\\infty \\frac{\\sin x}{x}\\,dx\\right\\rvert \\\\
   &\\quad + \\left\\lvert \\int_B^\\infty e^{-ax}\\frac{\\sin x}{x}\\,dx\\right\\rvert \\\\
   &\\le \\frac{a B^2}{2} + \\frac{2}{B} + \\frac{2}{B}.
   \\end{aligned}
   $$

   $0 < a < \\min\\bigl(1, \\frac{2\\varepsilon}{3 B^2}\\bigr)$とすれば右辺$< \\frac{\\varepsilon}{3} + \\frac{\\varepsilon}{3} + \\frac{\\varepsilon}{3} = \\varepsilon$となるため、

   $$
   \\begin{aligned}
   \\int_0^\\infty \\frac{\\sin x}{x}\\,dx
   &= \\lim_{a \\to 0+} F(a) \\\\
   &= \\lim_{a \\to 0+}\\left(\\frac{\\pi}{2} - \\arctan a\\right) \\\\
   &= \\frac{\\pi}{2}.
   \\end{aligned}
   $$

2. まず任意の$0 < c < B$を固定し、領域$[c, B] \\times (0, \\infty)$上の連続関数$h(x, y) := e^{-x y}\\sin x$を考える。すべての$(x, y) \\in [c, B] \\times (0, \\infty)$で$\\lvert h(x, y)\\rvert \\le e^{-c y}$かつ$\\int_0^\\infty e^{-c y}\\,dy = \\frac{1}{c} < \\infty$、また任意の有界区間$K_2 \\subset (0, \\infty)$上で$\\lvert h(x, y)\\rvert \\le 1$（$[c, B]$上可積分）であるから、<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->の全仮定が満たされる（反復絶対積分も$\\le \\frac{B - c}{c} < \\infty$）。よって

   $$
   \\begin{aligned}
   \\int_c^B \\left(\\int_0^\\infty e^{-xy}\\sin x\\,dy\\right)dx
   &= \\int_0^\\infty \\left(\\int_c^B e^{-xy}\\sin x\\,dx\\right)dy.
   \\end{aligned}
   $$

   左辺は$\\int_c^B \\frac{\\sin x}{x}\\,dx$である。右辺について、任意の$y > 0$と$0 < c \\le \\min(1, B)$に対し、$\\lvert\\sin x\\rvert \\le x$（$x \\ge 0$）より

   $$
   \\left\\lvert \\int_0^c e^{-xy}\\sin x\\,dx\\right\\rvert \\le \\int_0^c x e^{-xy}\\,dx
   $$

   が成り立つ。この右辺は一方では$e^{-xy} \\le 1$より$\\frac{c^2}{2}$以下であり、他方では部分積分により

   $$
   \\begin{aligned}
   \\int_0^c x e^{-xy}\\,dx
   &= \\frac{1 - (1 + c y)e^{-cy}}{y^2} \\\\
   &\\le \\frac{1}{y^2}
   \\end{aligned}
   $$

   以下である（$u = c y \\ge 0$で$e^u \\ge 1 + u$ゆえ分子は$[0, 1]$に収まる）。したがって

   $$
   \\begin{aligned}
   \\int_0^\\infty \\left\\lvert \\int_0^c e^{-xy}\\sin x\\,dx\\right\\rvert dy
   &\\le \\int_0^{1/c} \\frac{c^2}{2}\\,dy + \\int_{1/c}^\\infty \\frac{dy}{y^2} \\\\
   &= \\frac{c}{2} + c \\\\
   &= \\frac{3c}{2} \\\\
   &\\xrightarrow{c \\to 0+} 0
   \\end{aligned}
   $$

   となり、$c \\to 0+$の極限をとることで

   $$
   \\int_0^B \\frac{\\sin x}{x}\\,dx
   = \\int_0^\\infty \\left(\\int_0^B e^{-xy}\\sin x\\,dx\\right)dy
   $$

   が得られる。内側の積分を計算すると

   $$
   \\begin{aligned}
   \\int_0^B e^{-xy}\\sin x\\,dx
   &= \\frac{1}{1 + y^2} \\\\
   &\\quad - \\frac{e^{-By}(\\cos B + y\\sin B)}{1 + y^2}.
   \\end{aligned}
   $$

   第1項の積分は$\\int_0^\\infty \\frac{dy}{1 + y^2} = \\frac{\\pi}{2}$である。残る第2項については、$\\lvert\\cos B + y\\sin B\\rvert \\le 1 + y$より$B \\ge 1$で

   $$
   \\left\\lvert \\frac{e^{-By}(\\cos B + y\\sin B)}{1 + y^2}\\right\\rvert \\le \\frac{e^{-y}(1 + y)}{1 + y^2},
   $$

   さらに$1 + y \\le 2(1 + y^2)$（$y \\ge 0$）ゆえ$(0, \\infty)$の各コンパクト集合$[r, s] \\subset (0, \\infty)$上で$\\frac{e^{-By}(1 + y)}{1 + y^2} \\le 2 e^{-Br} \\to 0$（$B \\to \\infty$一様収束）であり、優関数$\\frac{e^{-y}(1+y)}{1+y^2}$は$(0, \\infty)$上可積分ゆえ<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](../chapters/ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (1) より第2項の積分は$B \\to \\infty$で$0$へ収束する。よって$\\int_0^\\infty \\frac{\\sin x}{x}\\,dx = \\frac{\\pi}{2}$が示された。$\\blacksquare$
:::
`,t={};export{t as figures,$ as rawExerciseMarkdown,n as rawMarkdown};
