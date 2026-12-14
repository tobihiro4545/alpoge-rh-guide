# 第<!--chnum:improper-schwartz-->17<!--/chnum-->章 無限積分を自在に操る——広義リーマン積分の極限交換とシュワルツ空間$\mathcal{S}(\mathbb{R})$

<!--ch:complex-powers..zeros-->[第5章](./ch05-holomorphic-and-complex-powers.md)〜[第16章](./ch16-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の長い航海を経て、私たちはリーマンゼータ関数$\zeta(s)$と完備化関数$\xi(s)$を複素平面全域へ解き放ち、その非自明零点の個数公式$N(T)$とリーマン予想の厳密な定式化にまで到達した。しかし、ここまで手に入れたのは「ゼータ関数の側の景色」にすぎない。素数の階段$\psi(x)$の誤差$\psi(x) - x$とゼータ零点$\rho = \beta + i\gamma$を1本の等号で結びつける**明示公式**（explicit formula）へ踏み込むには、離散的な階段を滑らかな波（周波数）へ分解し、あるいは滑らかな窓関数で撫でるための新しい解析の道具（**フーリエ解析**、**ポアソン和公式**、**メリン変換**、そして**超関数**）が必要になる。

ところが、これらの道具はどれも実数直線全体$(-\infty, \infty)$や半直線$(0, \infty)$にわたる**無限区間の広義積分**と、さらにその上の**極限操作・積分記号下の微分・2重積分の順序交換**をひっきりなしに要求する。現代の大学院レベルの専門書なら、ここで**ルベーグ積分**（Lebesgue integral）を一から導入し、ルベーグの優収束定理とフビニの定理を引用して話を進めるのが常道である。しかし本書は「大学初年次の微分積分学・線形代数・集合と位相だけで、行間ゼロでリーマン予想の証明を完走する」ことを約束した。ルベーグ積分をブラックボックスとして引用したり、あるいは証明の厳密性を犠牲にして無限積分の極限交換を雰囲気で済ませたりするわけにはいかない。

そこで本章では、この第III部全体の解析的土台を自分の手でゼロから築き上げる。しかも無味乾燥な補題集に終わらせるのではなく、「なぜ無限区間の極限交換は有限区間と違ってこれほど危ういのか」「どんな仕掛けがあればルベーグ積分を使わずに優収束型定理やフビニの定理を完全証明できるのか」、そして「なぜ**シュワルツ空間**$\mathcal{S}(\mathbb{R})$という魔法の関数空間を導入すると、フーリエ変換が恐ろしいほど美しく閉じて機能するのか」を、具体的な反例と直感で掴みながら1つずつ証明する。

<!--ref:improper-schwartz#sec-17-1|§{n}.1-->[§17.1](#sec-17-1)<!--/ref-->では、一様収束すら通用しない無限積分の落とし穴を2つの反例で見抜いたうえで、本編自己完結な**広義リーマン積分の優収束型極限交換定理**と**積分記号下の微分公式**を完全証明する。<!--ref:improper-schwartz#sec-17-2|§{n}.2-->[§17.2](#sec-17-2)<!--/ref-->では、反復積分の順序を変えると値が$+\frac{\pi}{4}$から$-\frac{\pi}{4}$へひっくり返る悪名高い反例から出発し、**無限領域上のフビニ型積分順序交換定理**と無限級数との**項別積分交換定理**を証明する。そして<!--ref:improper-schwartz#sec-17-3|§{n}.3-->[§17.3](#sec-17-3)<!--/ref-->で、無限回微分可能かつあらゆる多項式より速く減衰する関数たちの舞台**シュワルツ空間$\mathcal{S}(\mathbb{R})$**と**フーリエ変換**を導入し、「空間側の滑らかさ」と「周波数側の減衰」が入れ替わる見事な双対性と$\mathcal{S}(\mathbb{R})$の不変性を完全証明する。

---

<a id="sec-17-1"></a>
## §17.1 なぜ無限積分の極限交換は危険なのか——広義リーマン積分の優収束型極限交換定理

::: prereq
### 一様収束と有界閉区間上の項別微積分 | <!--ref:zeta-euler#thm-3-1|第{n}章 §{n}.1 定理 {n}.1-->[第3章 §3.1 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->
一様収束する連続関数列の極限の連続性と有界閉区間$[a, b]$上の積分との極限交換。

### パラメータ付き広義積分の正則性 | <!--ref:identity-continuation#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->
有限閉区間上の近似積分$F_n$と可積分な優関数$M_K(t)$を用いて無限区間の尾部を一様に抑える証明手法。
:::

大学初年次の微分積分学で最初に学ぶ強力な定理の1つに、「有界閉区間$[a, b]$上で関数列$f_n(x)$が$f(x)$に一様収束すれば、極限と積分を交換して$\lim_{n\to\infty}\int_a^b f_n(x)\,dx = \int_a^b f(x)\,dx$が成り立つ」という事実がある（<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->の連続版）。これは$\bigl\lvert \int_a^b (f_n - f)\,dx \bigr\rvert \le (b - a)\sup_{x\in[a,b]}\lvert f_n(x) - f(x)\rvert \to 0$という単純明快な評価による。

ところが積分範囲を$(-\infty, \infty)$や$[0, \infty)$のような**無限区間**へ広げた瞬間、区間の長さ$b - a$が$\infty$に発散するため、この論法は木っ端微塵に砕け散る。どれほど単純な関数列であっても、次の2つの典型的な「逃亡劇」が簡単に起きてしまうのだ。

1. **右へ逃げる箱（コンパクト集合上の一様収束でも失敗する例）**
   各$n \in \mathbb{N}$に対し、幅$1$・高さ$1$の長方形の山$f_n(x) := \mathbf{1}_{[n, n + 1]}(x)$を考える。任意の有界閉区間$[c, d] \subset \mathbb{R}$を固定すると、$n > d$となるやいなや$[c, d]$上で$f_n(x) \equiv 0$となるため、$f_n$は任意の有界閉区間上で$f(x) \equiv 0$に**一様収束**する。にもかかわらず、面積はずっと右へ移動していくだけで消えず、

   $$
   \begin{aligned}
   \lim_{n \to \infty}\int_{-\infty}^{\infty} f_n(x)\,dx
   &= 1 \ne 0 \\
   &= \int_{-\infty}^{\infty} \left(\lim_{n \to \infty} f_n(x)\right)dx
   \end{aligned}
   $$

   となる。
2. **薄く横に広がるテント（$\mathbb{R}$全体で一様収束しても失敗する例）**
   さらに衝撃的なのは、実数直線$\mathbb{R}$全体で一様収束すらしている関数列でも、極限交換が破綻することである。各$n \in \mathbb{N}$に対し、高さ$\frac{1}{n}$、底辺$[-n, n]$の二等辺三角形（または平らな箱$\frac{1}{2n}\mathbf{1}_{[-n, n]}(x)$）

   $$
   g_n(x) := \frac{1}{n}\max\!\left(0,\, 1 - \frac{\lvert x\rvert}{n}\right)
   $$

   をとろう。すべての$x \in \mathbb{R}$で$0 \le g_n(x) \le \frac{1}{n}$ゆえ、$\sup_{x\in\mathbb{R}}\lvert g_n(x) - 0\rvert = \frac{1}{n} \to 0$であり、$g_n$は$\mathbb{R}$全体で$0$に**一様収束**している。それなのに三角形の面積は常に$\frac{1}{2}\cdot (2n)\cdot \frac{1}{n} = 1$のままであり、やはり

   $$
   \begin{aligned}
   \lim_{n \to \infty}\int_{-\infty}^{\infty} g_n(x)\,dx
   &= 1 \ne 0 \\
   &= \int_{-\infty}^{\infty} 0\,dx
   \end{aligned}
   $$

   と食い違い、$\mathbb{R}$全体で一様収束しても極限と広義積分は交換できない<!--mn:mn-17-1-->。

   ::: margin mn-17-1 | 面積が無限遠へ逃げる仕組み | $\mathbb{R}$全体で一様収束しても極限と広義積分は交換できない
   1つ目の例では「面積$1$の塊がそのまま無限遠へ歩いて去る」ため、2つ目の例では「高さを$1/n$に押し潰す代わりに幅を$2n$へ広げて無限遠の裾野に面積$1$を薄く隠す」ため、極限関数の積分値と食い違います。どちらも、すべての関数を上から一斉に被せる可積分な「天井」$M(x)$を持たないため、無限遠へ逃げる面積を食い止められません。実際、$g_n(x)$をすべて上から押さえる最小の包絡関数は$x = 0$の近傍を除いてもおよそ$\frac{1}{4\lvert x\rvert}$の速さでしか減衰せず、$\int_1^\infty \frac{dx}{x} = \infty$と発散してしまいます。
   :::

この2つの反例が教えてくれる教訓は明快である。無限区間上の積分極限を安全に交換するための強力な十分条件として、「有限区間（有界領域）での良い収束」に加えて、**無限遠の裾野に面積が逃げ出せないよう、関数列全体を一括で上から押さえ込むただ1つの可積分な「天井」$M(x)$の存在**を課すのが有効である（なお$n^{-1}\mathbf{1}_{[n, n + 1]}(x)$は積分が$0$へ収束して極限交換が成り立つものの共通の可積分優関数を持たないため、優関数の存在は必要条件ではなく、実用上きわめて扱いやすい十分条件である）。

この考え方を厳密な定義に据えるため、まず本書で扱う関数のクラスと**広義リーマン積分**（improper Riemann integral）の定義を明確にしておこう<!--mn:mn-17-2-->。

::: margin mn-17-2 | 専門書との対応関係 | 広義リーマン積分
本書では学部の微分積分学だけで完結するため、区分的連続関数に対する広義リーマン積分を基礎に据えます。一般的な大学院・専門書で標準的な**ルベーグ積分**および局所可積分関数空間$L^1_{\mathrm{loc}}$との正確な対応関係については、<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.1 で詳しく橋渡しします。
:::

<a id="def-17-1"></a>
> **定義 17.1（区分的連続関数と無限区間上の広義リーマン積分・絶対収束）**
> 1. **有界閉区間上の区分的連続関数**
>    有界閉区間$[c, d]$（$c < d$）上の複素数値関数$f\colon [c, d] \to \mathbb{C}$が**区分的連続**（piecewise continuous）であるとは、有限個の分割点$c = t_0 < t_1 < \cdots < t_m = d$が存在し、各開区間$(t_{j-1}, t_j)$上で$f$が連続であり、かつすべての片側極限
>
>    $$
>    \begin{aligned}
>    \lim_{t \to t_{j-1}+} f(t), \\
>    \lim_{t \to t_j-} f(t)
>    \end{aligned}
>    $$
>
>    （$j = 1, \dots, m$）が有限値として存在することをいう。そのような関数全体の集合を$\mathrm{PC}([c, d])$と記す。$f \in \mathrm{PC}([c, d])$は各分割小区間で連続関数と端点値のみが異なるためリーマン積分可能であり、有限個の点での値の変更は積分値に影響しない。
> 2. **開区間上の局所区分的連続関数**
>    開区間$I = (a, b)$（$-\infty \le a < b \le +\infty$）上の関数$f\colon I \to \mathbb{C}$が**局所区分的連続**（locally piecewise continuous）であるとは、$I$に含まれる任意の有界閉区間$[c, d] \subset I$に対して制限$f|_{[c, d]}$が$\mathrm{PC}([c, d])$に属することをいう。その全体を$\mathrm{PC}_{\mathrm{loc}}(I)$と記す。とくに実数直線全体$I = \mathbb{R}$では$\mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$と書く。
> 3. **広義リーマン積分と絶対収束**
>    $f \in \mathrm{PC}_{\mathrm{loc}}(I)$と定点$p_0 \in I$をとる。両側の片側極限
>
>    $$
>    \begin{aligned}
>    \int_{a+}^{p_0} f(x)\,dx &:= \lim_{c \to a+} \int_c^{p_0} f(x)\,dx, \\
>    \int_{p_0}^{b-} f(x)\,dx &:= \lim_{d \to b-} \int_{p_0}^d f(x)\,dx
>    \end{aligned}
>    $$
>
>    がともに有限複素数として存在するとき、$f$は$I$上で**広義リーマン可積分**（improperly Riemann integrable）であるといい、その和を
>
>    $$
>    \int_a^b f(x)\,dx := \int_{a+}^{p_0} f(x)\,dx + \int_{p_0}^{b-} f(x)\,dx
>    $$
>
>    と定める（この値は$p_0 \in I$の選び方に依らず、また任意の$c_n \downarrow a,\ d_n \uparrow b$に対する$\lim_{n\to\infty}\int_{c_n}^{d_n} f(x)\,dx$に一致する）。さらに$\lvert f\rvert$が$I$上で広義リーマン可積分であるとき、すなわち$\int_a^b \lvert f(x)\rvert\,dx < \infty$が成り立つとき、$\int_a^b f(x)\,dx$は**絶対収束**（absolutely convergent）するという。

<!--ref:improper-schwartz#def-17-1|定義 {n}.1-->[定義 17.1](#def-17-1)<!--/ref--> (3) で「両端$c \to a+$と$d \to b-$を**独立に**近づける」という点は極めて重要である。たとえば$f(x) = x$は$\lim_{R\to\infty}\int_{-R}^R x\,dx = 0$（コーシーの主値）を持つが、$\int_0^d x\,dx = \frac{d^2}{2} \to +\infty$なので広義リーマン可積分ではない。また絶対収束するならば、$\operatorname{Re} f$と$\operatorname{Im} f$（各$u$）をそれぞれ正部分$\max(u, 0)$と負部分$\max(-u, 0)$（いずれも非負）の差$u = \max(u, 0) - \max(-u, 0)$に分解して単調収束性（上に有界な単調増加関数の極限存在）を適用することで、元の広義リーマン積分$\int_a^b f(x)\,dx$も必ず収束し、$\bigl\lvert \int_a^b f(x)\,dx\bigr\rvert \le \int_a^b \lvert f(x)\rvert\,dx$が成り立つ<!--mn:mn-17-3-->。さらに半開区間$[a, b)$（$a \in \mathbb{R},\ b = +\infty$等）で$a$まで含めて区分的連続な場合も、左端では極限操作が不要なだけで同様に扱える。

::: margin mn-17-3 | 絶対収束ならば通常の広義積分も収束する理由 | 単調収束性
$u \colon [p_0, b) \to \mathbb{R}$が局所区分的連続かつ$\int_{p_0}^b \lvert u(x)\rvert\,dx < \infty$のとき、$u_+ := \max(u, 0)$と$u_- := \max(-u, 0)$も局所区分的連続であり、$0 \le u_\pm(x) \le \lvert u(x)\rvert$を満たします。したがって$d \mapsto \int_{p_0}^d u_\pm(x)\,dx$は単調非減少かつ$\int_{p_0}^b \lvert u(x)\rvert\,dx$で上から有界になるため、$d \to b-$で有限極限を持ち、その差$\int_{p_0}^b u(x)\,dx = \int_{p_0}^b u_+ - \int_{p_0}^b u_-$も必ず収束します。複素数値関数も実部と虚部に分ければ同じです。
:::

それでは、本節の主定理（ルベーグ積分なしでもこれ1本あれば第III部の無限積分計算がすべて厳密に回る**広義リーマン積分の優収束型極限交換定理**と**積分記号下の微分定理**）を定式化し、完全に証明しよう。

<a id="thm-17-1"></a>
> **定理 17.1（広義リーマン積分の優収束型極限交換定理と積分記号下の微分）**
> $I = (a, b)$（$-\infty \le a < b \le +\infty$）を開区間とする（片側または両側の端点が有限で閉端点を含む半開区間$[a, b),\ (a, b]$や有界閉区間$[a, b]$の場合も、閉端点側の極限操作を固定値に読み替え、$\mathrm{PC}_{\mathrm{loc}}(I)$を閉端点まで含めて区分的連続な関数族、有界閉区間なら$\mathrm{PC}([a, b])$として同様に成り立つ）。
>
> 1. **数列版（優収束型極限交換定理）**
>    関数列$f_n \in \mathrm{PC}_{\mathrm{loc}}(I)$（$n \in \mathbb{N}$）と極限関数$f \in \mathrm{PC}_{\mathrm{loc}}(I)$が次の2条件を満たすと仮定する：
>    - **コンパクト一様収束**
>      $I$に含まれる任意の有界閉区間$[c, d] \subset I$に対して、$n$に依らない共通の有限個の例外点集合$S_{c, d} \subset [c, d]$が存在して、
>
>      $$
>      \lim_{n \to \infty}\sup_{x \in [c, d] \setminus S_{c, d}} \lvert f_n(x) - f(x)\rvert = 0
>      $$
>
>      が成り立つ（とくに各$f_n$と$f$が$I$上で連続で各$[c, d] \subset I$上に一様収束する場合は$S_{c, d} = \emptyset$で満たされる）。
>    - **共通の可積分優関数**
>      非負関数$M \in \mathrm{PC}_{\mathrm{loc}}(I)$が存在して、$\int_a^b M(x)\,dx < \infty$であり、任意の有界閉区間$[c, d] \subset I$に対して$n$に依らない共通の有限個の例外点集合$E_{c, d} \subset [c, d]$が存在して、すべての$n \in \mathbb{N}$とすべての$x \in [c, d] \setminus E_{c, d}$で
>
>      $$
>      \lvert f_n(x)\rvert \le M(x)
>      $$
>
>      が成り立つ。
>
>    このとき、各$f_n$および$f$の$I$上の広義リーマン積分は絶対収束し、極限と積分を交換して
>
>    $$
>    \lim_{n \to \infty}\int_a^b f_n(x)\,dx = \int_a^b f(x)\,dx
>    $$
>
>    が成り立つ。さらに$\lim_{n\to\infty}\int_a^b \lvert f_n(x) - f(x)\rvert\,dx = 0$も成り立つ。
> 2. **連続パラメータ版（連続性と積分記号下の微分）**
>    $J \subset \mathbb{R}$を開区間または有界閉区間（長さ正）とし、関数$f\colon J \times I \to \mathbb{C}$は次の条件を満たすとする：
>    - （a）任意の固定した$y \in J$に対し$x \mapsto f(y, x)$は$\mathrm{PC}_{\mathrm{loc}}(I)$に属し、さらに任意の有界閉区間$[c, d] \subset I$に対し有限個の分割点$c = t_0 < t_1 < \cdots < t_m = d$が存在して各$J \times (t_{j-1}, t_j)$上で$f$は連続、かつ両端極限$\lim_{x\to t_{j-1}+}f(y,x)$と$\lim_{x\to t_j-}f(y,x)$が$J$の任意のコンパクト部分集合上で一様に存在する（$f$が$J \times I$上で連続なら無条件に満たされる）。
>    - （b）$J$内の任意のコンパクト部分区間$K \subset J$に対して$\int_a^b M_K(x)\,dx < \infty$を満たす優関数$M_K \in \mathrm{PC}_{\mathrm{loc}}(I)$が存在し、任意の$[c, d] \subset I$で（a）の分割点を除くすべての$(y, x) \in K \times ([c, d] \setminus \{t_0, \dots, t_m\})$において$\lvert f(y, x)\rvert \le M_K(x)$が成り立つ。
>
>    このとき$F(y) := \int_a^b f(y, x)\,dx$は$J$上絶対収束して連続である。さらに任意の$[c, d] \subset I$に対し有限個の分割点を除き偏導関数$\partial_y f(y, x)$が存在し（$J$が端点を含む場合、端点での$\partial_y f$は片側微分とみなす）、分割点上で適当な有限値に補完したものが同じ条件（a）, （b）（ある優関数$N_K \in \mathrm{PC}_{\mathrm{loc}}(I)$に対し$\lvert \partial_y f(y, x)\rvert \le N_K(x)$かつ$\int_a^b N_K(x)\,dx < \infty$）を満たすならば、$F$は$J$上$C^1$級であり、すべての$y \in J$に対して積分記号下の微分（$J$の端点では片側微分）
>
>    $$
>    F'(y) = \int_a^b \frac{\partial f}{\partial y}(y, x)\,dx
>    $$
>
>    が成り立つ。

**証明.** **(1)** 任意の$[c, d] \subset I$に対し、$n$に依らない有限集合$F_{c, d} := S_{c, d} \cup E_{c, d} \subset [c, d]$をおく。すべての$n \in \mathbb{N}$と$x \in [c, d] \setminus F_{c, d}$で$\lvert f_n(x)\rvert \le M(x)$であり、有限個の例外点はリーマン積分を変えないから$\int_c^d \lvert f_n(x)\rvert\,dx \le \int_c^d M(x)\,dx \le \int_a^b M(x)\,dx < \infty$ゆえ、各$f_n$は$I$上で絶対収束する。極限関数$f$も、すべての$x \in [c, d] \setminus F_{c, d}$で各点収束$\lvert f(x)\rvert = \lim_{n\to\infty}\lvert f_n(x)\rvert \le M(x)$を満たすため、同様に$\int_c^d \lvert f(x)\rvert\,dx \le \int_c^d M(x)\,dx$となり$I$上で絶対収束する。また同じ$x \in [c, d] \setminus F_{c, d}$で$\lvert f_n(x) - f(x)\rvert \le 2M(x)$が成り立つから、$[c', c] \subset I$や$[d, d'] \subset I$上で積分して$c' \to a+,\ d' \to b-$をとれば尾部でも$\int_{a+}^c \lvert f_n - f\rvert\,dx \le 2\int_{a+}^c M\,dx$および$\int_d^{b-} \lvert f_n - f\rvert\,dx \le 2\int_d^{b-} M\,dx$が従う。

任意の$\varepsilon > 0$をとる。$\int_a^b M(x)\,dx < \infty$であるから、ある有界閉区間$[c, d] \subset I$を選べば、左右の尾部の積分を

$$
\begin{aligned}
\int_{a+}^{c} M(x)\,dx &< \frac{\varepsilon}{6}, \\
\int_{d}^{b-} M(x)\,dx &< \frac{\varepsilon}{6}
\end{aligned}
$$

と抑えることができる。この区間$[c, d]$を固定すると、有限個の点$S_{c, d}$での値の違いはリーマン積分を変えないから、

$$
\begin{aligned}
\int_a^b \lvert f_n(x) - f(x)\rvert\,dx
&= \int_{a+}^c \lvert f_n - f\rvert\,dx \\
&\quad + \int_c^d \lvert f_n - f\rvert\,dx \\
&\quad + \int_d^{b-} \lvert f_n - f\rvert\,dx \\
&\le 2\int_{a+}^c M(x)\,dx + 2\int_d^{b-} M(x)\,dx \\
&\quad + (d - c)\sup_{x \in [c, d] \setminus S_{c, d}}\lvert f_n(x) - f(x)\rvert \\
&< \frac{2\varepsilon}{3} \\
&\quad + (d - c)\sup_{x \in [c, d] \setminus S_{c, d}}\lvert f_n(x) - f(x)\rvert.
\end{aligned}
$$

仮定の一様収束より、ある番号$N \in \mathbb{N}$が存在して、すべての$n \ge N$で

$$
(d - c)\sup_{x \in [c, d] \setminus S_{c, d}}\lvert f_n(x) - f(x)\rvert < \frac{\varepsilon}{3}
$$

となる。したがって$n \ge N$で$\int_a^b \lvert f_n(x) - f(x)\rvert\,dx < \varepsilon$、とくに三角不等式より

$$
\begin{aligned}
\left\lvert \int_a^b f_n(x)\,dx - \int_a^b f(x)\,dx\right\rvert
&\le \int_a^b \lvert f_n(x) - f(x)\rvert\,dx \\
&< \varepsilon
\end{aligned}
$$

が成り立ち、主張(1)が証明された。

**(2)** まず$F(y)$の連続性を示す。任意の$y_0 \in J$をとり、$K := [y_0 - \delta, y_0 + \delta] \cap J \subset J$が$J$内のコンパクト部分区間となるよう$\delta > 0$を十分小さくとり（とくに$J$が開区間なら$[y_0 - \delta, y_0 + \delta] \subset J$となるように選ぶ）、その上の優関数$M_K$を固定する。$K$内の$y_0$へ収束する任意の点列$\{y_n\}_{n=1}^\infty \subset K$をとると、任意の$[c, d] \subset I$に対して仮定（a）の分割点$c = t_0 < \cdots < t_m = d$上で$f$は各小閉区間$[t_{j-1}, t_j]$に端点極限を補えば$K \times [t_{j-1}, t_j]$上連続であり、コンパクト集合上の一様連続性より$\sup_{x \in (t_{j-1}, t_j)}\lvert f(y_n, x) - f(y_0, x)\rvert \to 0$（$n \to \infty$）が成り立つ。有限個の$j = 1, \dots, m$の最大をとれば、$n$に依らない共通の分割点集合$\{t_0, \dots, t_m\}$を除く$[c, d]$上で$f(y_n, x) \to f(y_0, x)$が一様収束し、かつ$\lvert f(y_n, x)\rvert \le M_K(x)$が成立する。よって(1)より$F(y_n) \to F(y_0)$となり、点列連続性から$F$は$y_0$で連続である<!--mn:mn-17-4-->。

::: margin mn-17-4 | 複素数値関数での平均値の定理回避 | 点列連続性から$F$は$y_0$で連続である
実数値関数なら平均値の定理で$\frac{f(y_0+h)-f(y_0)}{h} = f'(y_0+\theta h)$と書けますが、複素数値関数では実部と虚部で別々の$\theta$が出てしまい1つの点に揃えられません。その代わりに微積分学の基本定理を実部・虚部に適用して$\int_0^1 \partial_y f(y_0 + \theta h, x)\,d\theta$と積分表示すれば、複素数値のまま1本の式で優関数$N_K(x)$による抑え込みが完了します。
:::

次に任意の$y_0 \in J$における微分可能性を示す（$J$が閉区間$[y_1, y_2]$の端点を含む場合、$y_0 = y_1$では右微分$h_n \to 0+$、$y_0 = y_2$では左微分$h_n \to 0-$である）。$K := [y_0 - \delta, y_0 + \delta] \cap J \subset J$がコンパクト部分区間となるよう十分小さい$\delta > 0$をとり、$h_n \ne 0$かつ$y_0 + h_n \in K$を満たす任意の実数列$h_n \to 0$をとる。任意の有界閉区間$[c, d] \subset I$を固定し、$f$および$\partial_y f$に対する仮定（a）の分割点の**共通細分**$c = s_0 < s_1 < \cdots < s_r = d$をとって$S_{c, d} := \{s_0, s_1, \dots, s_r\}$とおく。$x \in [c, d] \setminus S_{c, d}$にあるとき、$y \mapsto f(y, x)$は$K$上$C^1$級であるから、実部と虚部にそれぞれ微積分学の基本定理を適用することで

$$
\frac{f(y_0 + h_n, x) - f(y_0, x)}{h_n}
= \int_0^1 \frac{\partial f}{\partial y}(y_0 + \theta h_n, x)\,d\theta
$$

が成り立つ。この右辺の絶対値は$\int_0^1 N_K(x)\,d\theta = N_K(x)$で上から抑えられるから、差分商関数

$$
q_n(x) := \frac{f(y_0 + h_n, x) - f(y_0, x)}{h_n}
$$

は$\mathrm{PC}_{\mathrm{loc}}(I)$に属し、$n$に依らない有限集合$S_{c, d}$を除くすべての$x \in [c, d] \setminus S_{c, d}$で共通の広義可積分優関数$N_K(x)$によって$\lvert q_n(x)\rvert \le N_K(x)$を満たす。さらに各開小区間$(s_{j-1}, s_j)$上で、$\partial_y f$の連続延長がコンパクト集合$K \times [s_{j-1}, s_j]$上一様連続であるから、任意の$x \in (s_{j-1}, s_j)$に対し

$$
\begin{aligned}
\left\lvert q_n(x) - \frac{\partial f}{\partial y}(y_0, x)\right\rvert
&\le \int_0^1 \left\lvert \frac{\partial f}{\partial y}(y_0 + \theta h_n, x) - \frac{\partial f}{\partial y}(y_0, x)\right\rvert d\theta \\
&\le \sup_{\substack{\theta \in [0, 1] \\ x' \in (s_{j-1}, s_j)}} \left\lvert \frac{\partial f}{\partial y}(y_0 + \theta h_n, x') - \frac{\partial f}{\partial y}(y_0, x')\right\rvert \\
&\xrightarrow{n \to \infty} 0
\end{aligned}
$$

となり、有限個の$j = 1, \dots, r$の最大をとって$[c, d] \setminus S_{c, d}$上で一様に収束する。したがって(1)を$q_n(x)$と優関数$N_K(x)$に適用すれば、

$$
\begin{aligned}
\lim_{n \to \infty}\frac{F(y_0 + h_n) - F(y_0)}{h_n}
&= \lim_{n \to \infty}\int_a^b q_n(x)\,dx \\
&= \int_a^b \frac{\partial f}{\partial y}(y_0, x)\,dx
\end{aligned}
$$

が得られる。これは条件を満たす任意の零列$h_n \to 0$で成立するから$F'(y_0) = \int_a^b \partial_y f(y_0, x)\,dx$である（$J$の端点では片側微分）。さらに$\partial_y f$も条件（a）, （b）を満たすから、前半の連続性により$y \mapsto F'(y)$も$J$上で連続、すなわち$F \in C^1(J)$である。$\blacksquare$

この定理を1度手にしてしまえば、今後の章で「$e^{-\pi \varepsilon^2 y^2}$というガウス因子のぼかしを外す極限$\varepsilon \to 0+$」や「メリン変換・フーリエ変換のパラメータ微分」に出会うたび、何の後ろめたさもなくただちに極限交換と微分が実行できる。

---

<a id="sec-17-2"></a>
## §17.2 無限領域上のフビニ型積分順序交換定理

::: prereq
### 広義リーマン積分の優収束型極限交換定理 | <!--ref:improper-schwartz#thm-17-1|§{n}.1 定理 {n}.1-->[§17.1 定理 17.1](#thm-17-1)<!--/ref-->
共通の広義可積分優関数とコンパクト一様収束のもとでの積分と極限の交換。
:::

極限と積分の交換に続いて、もう1つ解析学で絶対に欠かせないのが**2重積分の順序交換**（$dx\,dy$と$dy\,dx$の入れ替え）である。有界閉長方形$[a, b] \times [c, d]$上の連続関数$f(x, y)$であれば、順序交換$\int_a^b\bigl(\int_c^d f\,dy\bigr)\,dx = \int_c^d\bigl(\int_a^b f\,dx\bigr)\,dy$は無条件で成り立つ。しかし、積分領域が$[1, \infty) \times [1, \infty)$のように**無限に広がっている**ときはどうだろうか。

次の古典的な反例を自分の手で計算してみよう。領域$[1, \infty) \times [1, \infty)$上の連続関数

$$
f(x, y) := \frac{x^2 - y^2}{(x^2 + y^2)^2}
$$

を考える。実はこの$f(x, y)$は$x$についての導関数を使って$\frac{\partial}{\partial x}\left(\frac{-x}{x^2 + y^2}\right) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$と書け、同時に$y$についての導関数を使って$\frac{\partial}{\partial y}\left(\frac{y}{x^2 + y^2}\right) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$とも書ける（$x$と$y$が反対称であることに注意しよう）。それぞれ先に内側の積分を計算すると、

$$
\begin{aligned}
\int_1^\infty \left(\int_1^\infty \frac{x^2 - y^2}{(x^2 + y^2)^2}\,dx\right)dy
&= \int_1^\infty \left[\frac{-x}{x^2 + y^2}\right]_{x=1}^{x\to\infty} dy \\
&= \int_1^\infty \frac{dy}{1 + y^2} \\
&= \frac{\pi}{2} - \frac{\pi}{4} \\
&= +\frac{\pi}{4}
\end{aligned}
$$

となるのに対し、積分の順番を入れ替えると符号が反転して

$$
\begin{aligned}
\int_1^\infty \left(\int_1^\infty \frac{x^2 - y^2}{(x^2 + y^2)^2}\,dy\right)dx
&= \int_1^\infty \left[\frac{y}{x^2 + y^2}\right]_{y=1}^{y\to\infty} dx \\
&= \int_1^\infty \left(-\frac{1}{1 + x^2}\right)dx \\
&= -\frac{\pi}{4}
\end{aligned}
$$

と、**値が正反対に食い違ってしまう**<!--mn:mn-17-5-->！

::: margin mn-17-5 | なぜ反復積分が$+\pi/4$と$-\pi/4$に割れたのか | 値が正反対に食い違ってしまう
背景には$\int_1^\infty\bigl(\int_1^\infty \lvert f(x, y)\rvert\,dx\bigr)\,dy = \infty$（絶対発散）があります。極座標$(x, y) = (r\cos\theta, r\sin\theta)$で$f(x, y) = \frac{\cos(2\theta)}{r^2}$であり、固定した角度幅$\theta \in [\frac{\pi}{6}, \frac{\pi}{4}]$に制限すれば$r \ge 2$で$x, y \ge 1$かつ$\cos(2\theta) \ge 0$となるため、$[1, R] \times [1, R]$上の正の寄与の積分だけで$\int_2^R \int_{\pi/6}^{\pi/4} \frac{\cos(2\theta)}{r}\,d\theta\,dr = \frac{2 - \sqrt{3}}{4}\log\frac{R}{2} \to +\infty$と対数発散します。対称に$\theta \in [\frac{\pi}{4}, \frac{\pi}{3}]$側でも符号付きの負の寄与（非負の負部分$\max(-f, 0)$とは区別して$f \le 0$の側の積分）が$-\infty$へ発散するため、切り出し方（$x$軸方向に先に足すか$y$軸方向に先に足すか）によって$\infty - \infty$の打ち消し合いが変わり、反復積分の値が食い違ってしまうのです。
:::

つまり無限領域上の積分順序交換を安全に保証するための中心となる条件が、**「絶対値$\lvert f(x, y)\rvert$の積分が有限であること（絶対収束）」**である（絶対収束しなくても順序交換が偶然成り立つ例はあるが、一般には絶対収束なしに交換は保証できない）。さらにルベーグ積分を経由せず広義リーマン積分の枠内で順序交換を保証する十分条件としては、絶対値の反復積分が有限であることに加えて、下記の<!--ref:improper-schwartz#thm-17-2|定理 {n}.2-->[定理 17.2](#thm-17-2)<!--/ref-->で課す固定した局所有限格子に基づく区分的連続性（格子条件）と、両方向の局所一様尾部支配（両方向の可積分優関数の存在）の仮定が必要になる。まずは有限長方形の場合の反復積分交換（<!--ref:improper-schwartz#lem-17-1|補題 {n}.1-->[補題 17.1](#lem-17-1)<!--/ref-->）を確認したうえで、無限長方形上の**フビニ型積分順序交換定理**を証明しよう。

<a id="lem-17-1"></a>
> **補題 17.1（有界閉長方形上の格子区分的連続関数の反復積分交換）**
> 有界閉長方形$R = [c, d] \times [u, v]$（$c < d,\ u < v$）において、有限個の分割点$c = x_0 < x_1 < \cdots < x_p = d$および$u = y_0 < y_1 < \cdots < y_q = v$が存在し、複素数値関数$f\colon R \to \mathbb{C}$が次の2条件を満たすと仮定する（とくに$f$が$R$全体で連続な場合を含む）：
>
> - 各開小長方形$(x_{i-1}, x_i) \times (y_{j-1}, y_j)$上で$f$は連続であり、かつ閉小長方形$[x_{i-1}, x_i] \times [y_{j-1}, y_j]$全体へ連続関数$f_{i, j}$として連続延長できる。
> - 各縦の格子線$x = x_i$（$0 \le i \le p$）上で$y \mapsto f(x_i, y)$は$\mathrm{PC}([u, v])$に属し、各横の格子線$y = y_j$（$0 \le j \le q$）上で$x \mapsto f(x, y_j)$は$\mathrm{PC}([c, d])$に属する。
>
> このとき、すべての$x \in [c, d]$に対して$G(x) := \int_u^v f(x, y)\,dy$が、すべての$y \in [u, v]$に対して$H(y) := \int_c^d f(x, y)\,dx$が存在してそれぞれ$\mathrm{PC}([c, d])$、$\mathrm{PC}([u, v])$に属し、両方向の反復積分が存在して等しい：
>
> $$
> \int_c^d \left(\int_u^v f(x, y)\,dy\right)dx
> = \int_u^v \left(\int_c^d f(x, y)\,dx\right)dy.
> $$

**証明.** まず内側の積分$G(x) = \int_u^v f(x, y)\,dy$がすべての$x \in [c, d]$で存在することを確認する。各開区間$x \in (x_{i-1}, x_i)$では、$y \mapsto f(x, y)$は各$(y_{j-1}, y_j)$上で連続関数$f_{i, j}(x, y)$に一致し端点$y_0, \dots, y_q$で有限な片側極限を持つため$\mathrm{PC}([u, v])$に属し、有限点$y_0, \dots, y_q$での値は1次元積分を変えないから

$$
\begin{aligned}
G(x) &= \sum_{j=1}^q \int_{y_{j-1}}^{y_j} f_{i, j}(x, y)\,dy \\
&=: G_i(x) \qquad \bigl(x \in (x_{i-1}, x_i)\bigr)
\end{aligned}
$$

となる。また各格子線$x = x_i$（$0 \le i \le p$）上でも仮定より$y \mapsto f(x_i, y) \in \mathrm{PC}([u, v])$ゆえ$G(x_i)$が有限値として存在する。各$f_{i, j}$はコンパクト集合$[x_{i-1}, x_i] \times [y_{j-1}, y_j]$上で一様連続であるから$G_i$は閉区間$[x_{i-1}, x_i]$上で連続（$x' \to x$で$\bigl\lvert \int_{y_{j-1}}^{y_j}(f_{i, j}(x', y) - f_{i, j}(x, y))\,dy\bigr\rvert \le (y_j - y_{j-1})\sup_y\lvert f_{i, j}(x', y) - f_{i, j}(x, y)\rvert \to 0$）である。よって$G$は各$(x_{i-1}, x_i)$上で連続かつ各分割点で有限な片側極限を持ち$G \in \mathrm{PC}([c, d])$となる。外側のリーマン積分は有限個の分割点$x_0, \dots, x_p$での値$G(x_i)$の変更に影響されないため、

$$
\begin{aligned}
\int_c^d G(x)\,dx
&= \sum_{i=1}^p \int_{x_{i-1}}^{x_i} G_i(x)\,dx \\
&= \sum_{i=1}^p \sum_{j=1}^q \int_{x_{i-1}}^{x_i}\left(\int_{y_{j-1}}^{y_j} f_{i, j}(x, y)\,dy\right)dx.
\end{aligned}
$$

まったく対称に$H(y) = \int_c^d f(x, y)\,dx$もすべての$y \in [u, v]$で存在して$H \in \mathrm{PC}([u, v])$に属し、$\int_u^v H(y)\,dy = \sum_{j=1}^q \sum_{i=1}^p \int_{y_{j-1}}^{y_j}\bigl(\int_{x_{i-1}}^{x_i} f_{i, j}(x, y)\,dx\bigr)\,dy$となる。

したがって、最初から$f$が$R = [c, d] \times [u, v]$全体で連続である場合（各連続延長$f_{i, j}$）について両辺の一致を示せば十分である。このとき$G(x) = \int_u^v f(x, y)\,dy$は$[c, d]$上連続、$H(y) = \int_c^d f(x, y)\,dx$も$[u, v]$上連続である。等しさを示すため、$F(t) := \int_c^t \bigl(\int_u^v f(x, y)\,dy\bigr)\,dx - \int_u^v \bigl(\int_c^t f(x, y)\,dx\bigr)\,dy$（$t \in [c, d]$）とおく。明らかに$F(c) = 0$である。第1項は$G$の連続性より$t$に関して微分可能で導関数は$G(t) = \int_u^v f(t, y)\,dy$。第2項の積分核$K(t, y) := \int_c^t f(x, y)\,dx$は$R$上で連続、かつ$\partial_t K(t, y) = f(t, y)$も$R$上で連続であるから、<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref--> (2)（有界閉区間$[u, v]$と$[c, d]$に対する積分記号下微分）により第2項の導関数も$\int_u^v f(t, y)\,dy$に一致する。したがってすべての$t \in [c, d]$で$F'(t) = 0$となり、$F(d) = F(c) = 0$が従う。$\blacksquare$

いま<!--ref:improper-schwartz#lem-17-1|補題 {n}.1-->[補題 17.1](#lem-17-1)<!--/ref-->と<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref-->を組み合わせると、無限領域上の反復積分交換がすっきり証明でき、続いてその離散版にあたる無限級数との項別積分交換も得られる。

<a id="thm-17-2"></a>
> **定理 17.2（無限領域上の広義リーマン積分のフビニ型順序交換定理）**
> $I_1 = (a, b)$および$I_2 = (c, d)$を開区間とする（$-\infty \le a < b \le +\infty,\ -\infty \le c < d \le +\infty$。閉端点を含む半開・半無限区間や有界閉区間も同様）。関数$f\colon I_1 \times I_2 \to \mathbb{C}$が次の3条件を満たすと仮定する：
>
> 1. **固定した局所有限格子に基づく区分的連続性**
>    各軸に固定した局所有限な分割点集合$P_1 \subset I_1$および$P_2 \subset I_2$（任意の有界閉区間$K_1 \subset I_1,\ K_2 \subset I_2$に対して$P_1 \cap K_1,\ P_2 \cap K_2$が有限集合となる点集合。$f$が$I_1 \times I_2$全体で連続なら$P_1 = P_2 = \emptyset$）が存在して、次を満たす：
>    - $I_1 \setminus P_1$の各連結成分$U$と$I_2 \setminus P_2$の各連結成分$V$の積$U \times V$上で$f$は連続であり、任意の有界閉長方形$[p, q] \times [r, s] \subset I_1 \times I_2$に対して非空な各開小長方形$(U \cap (p, q)) \times (V \cap (r, s))$上の制限は閉小長方形$\overline{U \cap (p, q)} \times \overline{V \cap (r, s)}$へ連続延長できる（片側連続延長が可能）。
>    - 各縦の格子線$x \in P_1$に対して$y \mapsto f(x, y)$は$\mathrm{PC}_{\mathrm{loc}}(I_2)$に属し、各横の格子線$y \in P_2$に対して$x \mapsto f(x, y)$は$\mathrm{PC}_{\mathrm{loc}}(I_1)$に属する。
> 2. **両方向の局所一様尾部支配**
>    - $I_1$内の任意の有界閉区間$K_1 \subset I_1$に対し$\int_c^d M_{K_1}(y)\,dy < \infty$なる非負関数$M_{K_1} \in \mathrm{PC}_{\mathrm{loc}}(I_2)$が存在し、すべての$(x, y) \in K_1 \times I_2$で$\lvert f(x, y)\rvert \le M_{K_1}(y)$が成り立つ。
>    - $I_2$内の任意の有界閉区間$K_2 \subset I_2$に対し$\int_a^b L_{K_2}(x)\,dx < \infty$なる非負関数$L_{K_2} \in \mathrm{PC}_{\mathrm{loc}}(I_1)$が存在し、すべての$(x, y) \in I_1 \times K_2$で$\lvert f(x, y)\rvert \le L_{K_2}(x)$が成り立つ。
> 3. **絶対値の反復可積分性**
>    片側の反復絶対積分が有限である、すなわち
>
>    $$
>    \int_a^b \left(\int_c^d \lvert f(x, y)\rvert\,dy\right)dx < \infty
>    $$
>
>    （または$x$と$y$を入れ替えた反復絶対積分が有限である）。
>
> このとき、内側の積分$G(x) := \int_c^d f(x, y)\,dy$（すべての$x \in I_1$）および$H(y) := \int_a^b f(x, y)\,dx$（すべての$y \in I_2$）は全点で絶対収束して存在し、それぞれ局所区分的連続かつ$I_1, I_2$上で絶対収束し、両方向の反復積分が存在して一致する：
>
> $$
> \int_a^b \left(\int_c^d f(x, y)\,dy\right)dx
> = \int_c^d \left(\int_a^b f(x, y)\,dx\right)dy.
> $$

**証明.** 対称性より仮定(3)は$\int_a^b\bigl(\int_c^d \lvert f(x, y)\rvert\,dy\bigr)\,dx < \infty$の形で与えられているとしてよい。

まず内側の積分が全点で絶対収束することを確認する。任意の$x \in I_1$に対し$x$を含む有界閉区間$K_1 \subset I_1$をとると、仮定(1)より$y \mapsto f(x, y)$は（$x \in P_1$でも$x \notin P_1$でも）$\mathrm{PC}_{\mathrm{loc}}(I_2)$に属し、仮定(2)よりすべての$y \in I_2$で$\lvert f(x, y)\rvert \le M_{K_1}(y)$（$\int_c^d M_{K_1}(y)\,dy < \infty$）を満たす。したがって$G(x) = \int_c^d f(x, y)\,dy$および$\widetilde{G}(x) := \int_c^d \lvert f(x, y)\rvert\,dy$はすべての$x \in I_1$で絶対収束して存在する。まったく対称に、$H(y) = \int_a^b f(x, y)\,dx$および$\widetilde{H}(y) := \int_a^b \lvert f(x, y)\rvert\,dx$もすべての$y \in I_2$で絶対収束して存在する。

次に$I_1, I_2$を尽くす有界閉区間列$A_k = [p_k, q_k] \subset I_1$（$p_k \downarrow a,\ q_k \uparrow b$）および$B_m = [r_m, s_m] \subset I_2$（$r_m \downarrow c,\ s_m \uparrow d$）を固定し、截断した関数

$$
\begin{aligned}
G_m(x) &:= \int_{r_m}^{s_m} f(x, y)\,dy, \\
\widetilde{G}_m(x) &:= \int_{r_m}^{s_m} \lvert f(x, y)\rvert\,dy, \\
H_k(y) &:= \int_{p_k}^{q_k} f(x, y)\,dx, \\
\widetilde{H}_k(y) &:= \int_{p_k}^{q_k} \lvert f(x, y)\rvert\,dx
\end{aligned}
$$

を用いて$G, \widetilde{G} \in \mathrm{PC}_{\mathrm{loc}}(I_1)$および$H, \widetilde{H} \in \mathrm{PC}_{\mathrm{loc}}(I_2)$を示す。任意の有界閉区間$K_1 = [p, q] \subset I_1$を固定し、$\{p, q\} \cup (P_1 \cap K_1)$を並べて$m$に依らない同じ有限分割$p = x_0 < x_1 < \cdots < x_N = q$をとる。各$m \in \mathbb{N}$に対し長方形$K_1 \times B_m$上で$f$と$\lvert f\rvert$はいずれも<!--ref:improper-schwartz#lem-17-1|補題 {n}.1-->[補題 17.1](#lem-17-1)<!--/ref-->の仮定を満たす（縦線$x = x_i \notin P_1$は端点$p, q$のみであり、各$y$小開区間上の片側連続性から自動的に$\mathrm{PC}(B_m)$に属する）。よって<!--ref:improper-schwartz#lem-17-1|補題 {n}.1-->[補題 17.1](#lem-17-1)<!--/ref-->の証明より、各$G_m$（および$\widetilde{G}_m$）は同じ分割$x_0 < \cdots < x_N$に関して$\mathrm{PC}(K_1)$に属し、各開小区間$(x_{i-1}, x_i)$上で連続であって閉小区間$[x_{i-1}, x_i]$へ連続関数$G_{m, i}$（および$\widetilde{G}_{m, i}$）として片側連続延長できる（ただし分割点$x_i$での関数値$G_m(x_i)$自体は左右極限$G_{m, i}(x_i), G_{m, i+1}(x_i)$とは一般に区別される）。一方、仮定(2)によりすべての$x \in K_1$に対して一様な尾部評価

$$
\begin{aligned}
\lvert G_m(x) - G(x)\rvert
&\le \int_{c+}^{r_m} M_{K_1}(y)\,dy + \int_{s_m}^{d-} M_{K_1}(y)\,dy \\
&\xrightarrow{m \to \infty} 0, \\
\lvert \widetilde{G}_m(x) - \widetilde{G}(x)\rvert
&\le \int_{c+}^{r_m} M_{K_1}(y)\,dy + \int_{s_m}^{d-} M_{K_1}(y)\,dy \\
&\xrightarrow{m \to \infty} 0
\end{aligned}
$$

が成り立つ。とくに各$(x_{i-1}, x_i)$上で$G_m \to G$が一様収束するため、連続延長$G_{m, i}$は$[x_{i-1}, x_i]$全体でも一様コーシー列（$\sup_{x\in[x_{i-1}, x_i]}\lvert G_{m, i}(x) - G_{m', i}(x)\rvert = \sup_{x\in(x_{i-1}, x_i)}\lvert G_m(x) - G_{m'}(x)\rvert \to 0$）となり、閉区間$[x_{i-1}, x_i]$上の連続関数$G_{\infty, i}$へ一様収束する。$G_{\infty, i}$は$(x_{i-1}, x_i)$上で$G$に一致するから、$G$は各$(x_{i-1}, x_i)$上で連続かつ各分割点で有限な左右極限$G_{\infty, i}(x_i),\ G_{\infty, i+1}(x_i)$を持ち（分割点での値$G(x_i)$自体もすでに有限値として存在するため）、$G \in \mathrm{PC}(K_1)$である。$\widetilde{G}$についてもまったく同様であり、$K_1$の任意性から$G, \widetilde{G} \in \mathrm{PC}_{\mathrm{loc}}(I_1)$が従う。さらに$\lvert G(x)\rvert \le \widetilde{G}(x)$と仮定(3)より$\int_a^b \lvert G(x)\rvert\,dx \le \int_a^b \widetilde{G}(x)\,dx < \infty$ゆえ、左辺の反復積分$\int_a^b G(x)\,dx$は絶対収束する。まったく対称に、任意の$K_2 = [r, s] \subset I_2$上でも固定分割$\{r, s\} \cup (P_2 \cap K_2)$と$L_{K_2}(x)$による一様尾部評価から、$H_k, \widetilde{H}_k \in \mathrm{PC}(K_2)$の片側延長がそれぞれ一様収束して$H, \widetilde{H} \in \mathrm{PC}_{\mathrm{loc}}(I_2)$となる。

いま各$k, m \in \mathbb{N}$に対し長方形$A_k \times B_m$上で<!--ref:improper-schwartz#lem-17-1|補題 {n}.1-->[補題 17.1](#lem-17-1)<!--/ref-->を適用すると、

$$
\int_{p_k}^{q_k}\left(\int_{r_m}^{s_m} f(x, y)\,dy\right)dx
= \int_{r_m}^{s_m}\left(\int_{p_k}^{q_k} f(x, y)\,dx\right)dy
$$

が成り立つ。この等式でまず$k \to \infty$、続けて$m \to \infty$の極限をとって、両方向の反復積分がともに有限極限に一致することを示そう<!--mn:mn-17-6-->。

::: margin mn-17-6 | 極限$k \to \infty$と$m \to \infty$を2段階でとる手順 | 両方向の反復積分がともに有限極限に一致する
いきなり$k, m$を同時に動かすのではなく、まず$m$を固定して$k \to \infty$をとり、そのあとで$m \to \infty$をとるのが鍵です。第1段では有限区間$B_m$上の優関数$L_{B_m}(x)$が、第2段では全体の反復可積分性$\widetilde{G}(x)$と$M_{K_1}(y)$が、それぞれ<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref-->の発動条件を完璧に満たしてくれます。
:::

**ステップ1（$m$を固定して$k \to \infty$をとる）.**
左辺について、$G_m \in \mathrm{PC}_{\mathrm{loc}}(I_1)$かつすべての$x \in I_1$で$\lvert G_m(x)\rvert \le \widetilde{G}(x)$であり、仮定(3)から$\int_a^b \widetilde{G}(x)\,dx < \infty$ゆえ$G_m$の$I_1$上の広義積分は絶対収束して$k \to \infty$で$\int_a^b G_m(x)\,dx$へ収束する。一方右辺については、$H_k, H \in \mathrm{PC}(B_m)$であり、すべての$y \in B_m$で

$$
\begin{aligned}
\lvert H_k(y) - H(y)\rvert
&\le \int_{a+}^{p_k} L_{B_m}(x)\,dx + \int_{q_k}^{b-} L_{B_m}(x)\,dx \\
&\xrightarrow{k \to \infty} 0
\end{aligned}
$$

が$y \in B_m$に関し一様に成り立つ。したがって有界閉区間$B_m$上で極限と積分が交換でき（<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref--> (1)の有界閉区間版）、すべての$m \in \mathbb{N}$に対して

$$
\int_a^b \left(\int_{r_m}^{s_m} f(x, y)\,dy\right)dx
= \int_{r_m}^{s_m} H(y)\,dy
$$

が確定する。

**ステップ2（$m \to \infty$をとる）.**
まず上の式の$f$を$\lvert f\rvert$に置き換えて同じステップ1（$\widetilde{G}_m, \widetilde{H}_k, \widetilde{H}$を用いる）を繰り返すと、すべての$m \in \mathbb{N}$で

$$
\begin{aligned}
\int_{r_m}^{s_m} \widetilde{H}(y)\,dy
&= \int_a^b \left(\int_{r_m}^{s_m} \lvert f(x, y)\rvert\,dy\right)dx \\
&\le \int_a^b \widetilde{G}(x)\,dx < \infty
\end{aligned}
$$

が得られる。$\widetilde{H}(y) \ge 0$と$r_m \downarrow c,\ s_m \uparrow d$および$\lvert H(y)\rvert \le \widetilde{H}(y)$から、$\int_c^d \lvert H(y)\rvert\,dy \le \int_c^d \widetilde{H}(y)\,dy \le \int_a^b \widetilde{G}(x)\,dx < \infty$、すなわち右辺の反復積分$\int_c^d H(y)\,dy$も絶対収束し、$m \to \infty$でステップ1の右辺は$\int_c^d H(y)\,dy$へ収束する。

最後にステップ1の左辺$\int_a^b G_m(x)\,dx$の$m \to \infty$の極限を<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref--> (1)で評価しよう。すでに示した通り、任意の有界閉区間$K_1 \subset I_1$上で

$$
\begin{aligned}
\lvert G_m(x) - G(x)\rvert
&\le \int_{c+}^{r_m} M_{K_1}(y)\,dy + \int_{s_m}^{d-} M_{K_1}(y)\,dy \\
&\xrightarrow{m \to \infty} 0
\end{aligned}
$$

がすべての$x \in K_1$に関し一様に成り立つ。さらにすべての$m \in \mathbb{N}$とすべての$x \in I_1$で$\lvert G_m(x)\rvert \le \widetilde{G}(x)$であり、$\widetilde{G} \in \mathrm{PC}_{\mathrm{loc}}(I_1)$かつ$\int_a^b \widetilde{G}(x)\,dx < \infty$である。ゆえに<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref--> (1)より

$$
\lim_{m \to \infty}\int_a^b G_m(x)\,dx = \int_a^b G(x)\,dx
$$

となり、以上を合わせて$\int_a^b G(x)\,dx = \int_c^d H(y)\,dy$が完全に証明された。$\blacksquare$

なお、本定理の離散版にあたる「無限級数（数え上げの和）と広義積分の交換」も、有限部分和に対する絶対積分評価から同じ精神で導くことができる。<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式や<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->の平滑化ペロン公式、<!--ch:riemann-1859-->[第24章](./ch24-reading-riemann-1859.md)<!--/ch-->のテータ積分表示で何度も使う基本道具なので、系として刻んでおこう。

<a id="cor-17-1"></a>
> **系 17.1（無限級数と広義リーマン積分の項別積分交換）**
> $I = (a, b)$を開区間とし（閉端点を含む半開・有界閉区間も同様）、関数列$u_n \in \mathrm{PC}_{\mathrm{loc}}(I)$（$n \in \mathbb{N}$）が次の2条件を満たすとする：
>
> 1. 各$u_n$は$I$上で絶対可積分であり、さらに総和が有限である：$\sum_{n=1}^\infty \int_a^b \lvert u_n(x)\rvert\,dx < \infty$。
> 2. 任意の有界閉区間$[c, d] \subset I$に対して、ある有限個の例外点集合$S_{c, d} \subset [c, d]$を除いた$[c, d] \setminus S_{c, d}$上で級数$\sum_{n=1}^\infty u_n(x)$が一様収束し、その和関数$S(x) := \sum_{n=1}^\infty u_n(x)$（例外点上では必要に応じて任意の有限値で補完したもの）は$\mathrm{PC}_{\mathrm{loc}}(I)$に属する（とくに各$u_n$が$I$上で連続かつ任意の$[c, d] \subset I$上で$\sum_{n=1}^\infty \sup_{x\in[c, d]} \lvert u_n(x)\rvert < \infty$を満たせば、級数は各$[c, d]$上で一様収束して和$S$も連続となるため、この条件は自動的に満たされる）。
>
> このとき$S$は$I$上絶対可積分であり（有限個の例外点での補完値の選び方は積分に影響しない）、項別積分
>
> $$
> \int_a^b S(x)\,dx
> = \sum_{n=1}^\infty \int_a^b u_n(x)\,dx
> $$
>
> が成り立つ（各点で級数が収束するとき左辺は$\int_a^b \bigl(\sum_{n=1}^\infty u_n(x)\bigr)\,dx$であり、$\sum_{n\in\mathbb{Z}}$や$\sum_{n=0}^\infty$も番号付けを直せば同一）。

**証明.** 有限部分和$S_N(x) := \sum_{n=1}^N u_n(x) \in \mathrm{PC}_{\mathrm{loc}}(I)$（ただし$S_0(x) := 0$）をおく。任意の$N \in \mathbb{Z}_{\ge 0}$と有界閉区間$[c, d] \subset I$を固定し、条件(2)の有限例外点集合$S_{c, d} \subset [c, d]$をとる。任意の整数$M > N$に対し、有限和の三角不等式と非負性より

$$
\begin{aligned}
\int_c^d \lvert S_M(x) - S_N(x)\rvert\,dx
&\le \sum_{n=N+1}^M \int_c^d \lvert u_n(x)\rvert\,dx \\
&\le \sum_{n=N+1}^\infty \int_a^b \lvert u_n(x)\rvert\,dx.
\end{aligned}
$$

一方、$[c, d] \setminus S_{c, d}$上で$S_M \to S$が一様収束するから、逆三角不等式$\bigl\lvert \lvert S_M - S_N\rvert - \lvert S - S_N\rvert\bigr\rvert \le \lvert S_M - S\rvert$および有限点$S_{c, d}$がリーマン積分を変えないことにより、

$$
\begin{aligned}
&\left\lvert \int_c^d \lvert S_M(x) - S_N(x)\rvert\,dx - \int_c^d \lvert S(x) - S_N(x)\rvert\,dx\right\rvert \\
&\qquad \le (d - c)\sup_{x \in [c, d] \setminus S_{c, d}} \lvert S_M(x) - S(x)\rvert \\
&\qquad \xrightarrow{M \to \infty} 0.
\end{aligned}
$$

よって$M \to \infty$とすれば、任意の有界閉区間$[c, d] \subset I$と$N \in \mathbb{Z}_{\ge 0}$に対し

$$
\int_c^d \lvert S(x) - S_N(x)\rvert\,dx
\le \sum_{n=N+1}^\infty \int_a^b \lvert u_n(x)\rvert\,dx
$$

が成り立つ。右辺は$[c, d]$に依らない有限定数であり被積分関数は非負ゆえ、定点$p_0 \in I$の左右で$c \to a+,\ d \to b-$と区間を尽くせば単調収束性により$S - S_N$は$I$上絶対可積分であり、

$$
\int_a^b \lvert S(x) - S_N(x)\rvert\,dx
\le \sum_{n=N+1}^\infty \int_a^b \lvert u_n(x)\rvert\,dx
$$

を得る。とくに$N = 0$とすれば$\int_a^b \lvert S(x)\rvert\,dx \le \sum_{n=1}^\infty \int_a^b \lvert u_n(x)\rvert\,dx < \infty$より$S$は$I$上絶対可積分である。さらに$N \ge 1$では有限和の線形性$\int_a^b S_N(x)\,dx = \sum_{n=1}^N \int_a^b u_n(x)\,dx$より

$$
\begin{aligned}
\left\lvert \int_a^b S(x)\,dx - \sum_{n=1}^N \int_a^b u_n(x)\,dx\right\rvert
&\le \int_a^b \lvert S(x) - S_N(x)\rvert\,dx \\
&\le \sum_{n=N+1}^\infty \int_a^b \lvert u_n(x)\rvert\,dx \\
&\xrightarrow{N \to \infty} 0
\end{aligned}
$$

となり、結論の等式が従う。$\blacksquare$

---

<a id="sec-17-3"></a>
## §17.3 シュワルツ空間$\mathcal{S}(\mathbb{R})$とフーリエ変換の双対性

::: prereq
### 広義リーマン積分の極限交換と積分記号下微分 | <!--ref:improper-schwartz#thm-17-1|§{n}.1 定理 {n}.1-->[§17.1 定理 17.1](#thm-17-1)<!--/ref-->
優関数のもとでの極限交換および$\partial_y$に関する積分記号下微分。

### 無限領域上のフビニ型積分順序交換 | <!--ref:improper-schwartz#thm-17-2|§{n}.2 定理 {n}.2-->[§17.2 定理 17.2](#thm-17-2)<!--/ref-->
反復絶対収束のもとでの2重積分の順序交換。
:::

無限積分の極限交換と順序交換という「解析学の安全ベルト」を完全に手に入れたところで、いよいよ関数を「波（周波数）」へ分解する**フーリエ変換**の舞台を整えよう。

任意の絶対可積分関数$f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$に対してそのフーリエ変換

$$
\widehat{f}(y) := \int_{-\infty}^{\infty} f(x) e^{-2\pi i x y}\,dx
$$

を定めたとき、次章以降でやりたいのは「周波数側$\widehat{f}(y)$を足し戻して元の$f(x)$を復元する（フーリエ反転公式）」や「整数点の和$\sum_{n\in\mathbb{Z}} f(n)$を$\sum_{n\in\mathbb{Z}} \widehat{f}(n)$へ変換する（ポアソン和公式）」といった操作である。ところがここで$1$つの大問題が生じる。もし$f(x)$が単に絶対可積分であるにすぎない場合、そのフーリエ変換$\widehat{f}(y)$は必ずしも絶対可積分になるとは限らないのだ。たとえば不連続な矩形窓$f(x) = \mathbf{1}_{[-1, 1]}(x)$は絶対可積分だが、そのフーリエ変換は$y = 0$で$\widehat{f}(0) = 2$、$y \ne 0$で$\widehat{f}(y) = \frac{\sin(2\pi y)}{\pi y}$となる。この関数は各区間$[n/2, (n+1)/2]$（$n \in \mathbb{N}$）上の絶対値の積分が$\frac{2}{\pi^2(n+1)}$以上で下から抑えられ調和級数により発散するため、**$\widehat{f}(y)$自身が絶対可積分ではなくなってしまう**！

- たとえば跳び（不連続点）を持つ矩形窓$f(x) = \mathbf{1}_{[-1, 1]}(x)$では、$\widehat{f}(0) = 2$、$\widehat{f}(y) = \frac{\sin(2\pi y)}{\pi y}$（$y \ne 0$）となり、高周波での減衰は$O(\lvert y\rvert^{-1})$にとどまる。
- 連続だが角（$C^1$でない折れ目）を持つ三角窓$\Delta(x) := \max(0, 1 - \lvert x\rvert)$では、$\widehat{\Delta}(0) = 1$、$\widehat{\Delta}(y) = \bigl(\frac{\sin(\pi y)}{\pi y}\bigr)^2$（$y \ne 0$）となり、減衰は$O(\lvert y\rvert^{-2})$に改善する。
- さらに$f$がコンパクト台を持つ$C^k$級関数（$f \in C_c^k(\mathbb{R})$）である場合、より一般に$f \in C^k(\mathbb{R})$かつ$f, f', \dots, f^{(k)}$がすべて絶対可積分で、$\lvert x\rvert \to \infty$で$f^{(j)}(x) \to 0$（$0 \le j \le k - 1$）を満たす場合には、部分積分を$k$回繰り返すことで境界項が消え、$\widehat{f}(y) = O(\lvert y\rvert^{-k})$と速く減衰する。

つまり、**「空間側での滑らかさ（微分可能性の階数）」が「周波数側での無限遠減衰の速さ」に翻訳され、逆に「空間側での無限遠減衰の速さ（$x^m$を掛けても可積分）」が「周波数側での微分可能性の階数」に翻訳される**<!--mn:mn-17-7-->。

::: margin mn-17-7 | なぜ$C^\infty$かつ急減少を両方要求するのか | 空間側での滑らかさ
「滑らかさ（$C^k$）」と「無限遠の減衰（$x^{-m}$）」がフーリエ変換によってちょうど逆に入れ替わります。もし片方だけを制限すると、フーリエ変換で写した先の空間が元の空間より狭くなったり広くなったりして対称性が崩れます。両方をまとめて**無限回（$\forall m, k \ge 0$）**課した空間こそが、フーリエ変換で自分自身へぴったり写り合う理想の舞台$\mathcal{S}(\mathbb{R})$です。
:::

この見事な鏡像構造から、1940年代後半にフランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）は「無限回微分可能であり、すべての導関数が任意の多項式よりも速く$0$に減衰する関数全体の空間」を定義した。今日**シュワルツ空間**（Schwartz space）と呼ばれる空間$\mathcal{S}(\mathbb{R})$である。

<a id="def-17-2"></a>
> **定義 17.2（シュワルツ空間$\mathcal{S}(\mathbb{R})$・半ノルム・フーリエ変換）**
> 1. **シュワルツ空間$\mathcal{S}(\mathbb{R})$**
>    複素数値関数$f \in C^\infty(\mathbb{R})$が、すべての非負整数$m, k \in \mathbb{Z}_{\ge 0}$に対して
>
>    $$
>    \lVert f\rVert_{m, k}
>    := \sup_{x \in \mathbb{R}} \bigl\lvert x^m f^{(k)}(x)\bigr\rvert < \infty
>    $$
>
>    を満たすとき、$f$を**急減少関数**（rapidly decreasing function）または**シュワルツ関数**といい、その全体を**シュワルツ空間**$\mathcal{S}(\mathbb{R})$と記す（$\lVert \cdot\rVert_{m, k}$を**シュワルツ半ノルム**という）。
> 2. **フーリエ変換（本書の正規化規約）**
>    任意の絶対可積分関数$f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$（$\int_{-\infty}^\infty \lvert f(x)\rvert\,dx < \infty$）に対して、すべての$y \in \mathbb{R}$におけるその**フーリエ変換**（Fourier transform）$\widehat{f}\colon \mathbb{R} \to \mathbb{C}$を
>
>    $$
>    \widehat{f}(y) := \int_{-\infty}^{\infty} f(x) e^{-2\pi i x y}\,dx
>    $$
>
>    と定める（本書では完備化ゼータ関数$\xi(s)$との衝突を避けるため、周波数変数には$\xi$を用いず$y$などを用いる）。

実際に$\mathcal{S}(\mathbb{R})$が空でない豊かな空間であることを確かめておこう。まず任意の$a > 0$に対するガウス関数$g_a(x) := e^{-\pi a x^2}$は$C^\infty(\mathbb{R})$に属し、帰納法より$k$階導関数は$k$次多項式$P_k(x)$によって$g_a^{(k)}(x) = P_k(x)e^{-\pi a x^2}$の形に書ける。さらに任意の$n \in \mathbb{Z}_{\ge 0}$に対して指数級数$e^u \ge \frac{u^n}{n!}$（$u = \pi a x^2 \ge 0$）より

$$
\lvert x\rvert^{2n} e^{-\pi a x^2} \le \frac{n!}{(\pi a)^n}
$$

がすべての$x \in \mathbb{R}$で成り立つため、すべての$m, k \in \mathbb{Z}_{\ge 0}$で$\lVert g_a\rVert_{m, k} < \infty$、すなわち$g_a \in \mathcal{S}(\mathbb{R})$である。さらに多項式と$g_a$の積$P(x)e^{-\pi a x^2}$も、あるいは<!--ch:mellin-->[第20章](./ch20-mellin-transform-and-smoothing.md)<!--/ch-->で構成するコンパクト台を持つ滑らかな関数族$C_c^\infty(\mathbb{R})$（台が有界閉区間$[-R, R]$に収まる$C^\infty$級関数は$\lvert x\rvert > R$で恒等的に$0$ゆえ、自動的に$\lVert f\rVert_{m,k} < \infty$となる）もすべて$\mathcal{S}(\mathbb{R})$に属する！

また、任意の$f \in \mathcal{S}(\mathbb{R})$に対して、$\lvert x\rvert \le 1$では$\lvert f(x)\rvert \le \lVert f\rVert_{0,0}$、$\lvert x\rvert > 1$では$\lvert f(x)\rvert \le \lVert f\rVert_{2,0} x^{-2}$であるから、すべての$x \in \mathbb{R}$で

$$
\lvert f(x)\rvert \le \frac{\lVert f\rVert_{0,0} + \lVert f\rVert_{2,0}}{1 + x^2}
$$

（より一般に任意の$m \in \mathbb{Z}_{\ge 0}$と$k \in \mathbb{Z}_{\ge 0}$に対し$\lvert f^{(k)}(x)\rvert \le \frac{\lVert f\rVert_{0,k} + \lVert f\rVert_{m,k}}{1 + \lvert x\rvert^m}$）が成り立つ。$\int_{-\infty}^{\infty}\frac{dx}{1 + x^2} = \pi < \infty$ゆえ、$f$およびすべての導関数$x^m f^{(k)}(x)$は$\mathbb{R}$上で**絶対可積分**であり、$\widehat{f}(y)$はすべての$y \in \mathbb{R}$で絶対収束する。

さらに$\mathcal{S}(\mathbb{R})$は線型空間であり、$f, g \in \mathcal{S}(\mathbb{R})$の積$fg$（ライプニッツ則より）、多項式乗算$x^m f(x)$、微分$f^{(k)}(x)$について閉じている（<!--ex:improper-schwartz#exr-17-4|問題 {n}.4-->[問題 17.4](../exercises/ex17.md#exr-17-4)<!--/ex-->）。加えて平行移動$f_h(x) := f(x - h)$（$h \in \mathbb{R}$）と定数倍スケーリング$D_a f(x) := f(ax)$（$a \in \mathbb{R} \setminus \{0\}$）についても閉じている：実際、$u = x - h$とおいて$x^m = (u + h)^m$を二項展開すれば$\lVert f_h\rVert_{m, k} \le \sum_{j=0}^m \binom{m}{j}\lvert h\rvert^{m-j}\lVert f\rVert_{j, k} < \infty$が得られ、また$u = ax$とおけば$(D_a f)^{(k)}(x) = a^k f^{(k)}(u)$より$\lVert D_a f\rVert_{m, k} = \lvert a\rvert^{k - m}\lVert f\rVert_{m, k} < \infty$となる。

ではいよいよ、フーリエ変換が$\mathcal{S}(\mathbb{R})$の上でどのように作用し、なぜ**$\mathcal{S}(\mathbb{R})$を$\mathcal{S}(\mathbb{R})$自身へ写す**のかを証明しよう。

<a id="thm-17-3"></a>
> **定理 17.3（微分と多項式乗算の交換則と$\mathcal{S}(\mathbb{R})$の不変性）**
> 任意の$f \in \mathcal{S}(\mathbb{R})$に対して次が成り立つ：
>
> 1. **微分のフーリエ変換（滑らかさ$\to$高周波減衰）**
>    すべての$k \in \mathbb{Z}_{\ge 0}$と$y \in \mathbb{R}$に対し、
>
>    $$
>    \widehat{f^{(k)}}(y) = (2\pi i y)^k \widehat{f}(y).
>    $$
>
> 2. **フーリエ変換の微分（空間減衰$\to$周波数側の滑らかさ）**
>    $\widehat{f} \in C^\infty(\mathbb{R})$であり、すべての$m \in \mathbb{Z}_{\ge 0}$と$y \in \mathbb{R}$に対し、
>
>    $$
>    \begin{aligned}
>    (\widehat{f})^{(m)}(y)
>    &= \widehat{(-2\pi i x)^m f(x)}(y) \\
>    &= \int_{-\infty}^{\infty} (-2\pi i x)^m f(x) e^{-2\pi i x y}\,dx.
>    \end{aligned}
>    $$
>
> 3. **$\mathcal{S}(\mathbb{R})$の不変性と半ノルム評価**
>    $\widehat{f} \in \mathcal{S}(\mathbb{R})$である。具体的にはすべての$m, k \in \mathbb{Z}_{\ge 0}$に対して
>
>    $$
>    \begin{aligned}
>    \lVert \widehat{f}\rVert_{k, m}
>    &\le (2\pi)^{m - k} \pi \bigl(\lVert x^m f\rVert_{0, k} + \lVert x^m f\rVert_{2, k}\bigr) \\
>    &< \infty
>    \end{aligned}
>    $$
>
>    が成り立つ（ここで$x^m f$も$\mathcal{S}(\mathbb{R})$に属するから右辺は有限、さらに明示的な$\lVert f\rVert_{p, q}$たちの線形結合でも抑えられる）。
> 4. **基本対称性（平行移動・変調・スケーリング・共役反転）**
>    任意の実数$h \in \mathbb{R}$および$a \in \mathbb{R} \setminus \{0\}$に対して、$f_h(x) := f(x - h)$、$M_h f(x) := e^{2\pi i h x}f(x)$、$D_a f(x) := f(ax)$とおくと、
>
>    $$
>    \begin{aligned}
>    \widehat{f_h}(y) &= e^{-2\pi i h y}\widehat{f}(y), \\
>    \widehat{M_h f}(y) &= \widehat{f}(y - h), \\
>    \widehat{D_a f}(y) &= \frac{1}{\lvert a\rvert}\widehat{f}\!\left(\frac{y}{a}\right), \\
>    \widehat{\overline{f}}(y) &= \overline{\widehat{f}(-y)}.
>    \end{aligned}
>    $$

**証明.** **(1)** $k = 0$は自明である。$k = 1$を示す。任意の有界閉区間$[-R, R]$（$R > 0$）上で部分積分を実行すると、

$$
\begin{aligned}
\int_{-R}^{R} f'(x) e^{-2\pi i x y}\,dx
&= \Bigl[f(x) e^{-2\pi i x y}\Bigr]_{-R}^{R} \\
&\quad + 2\pi i y \int_{-R}^{R} f(x) e^{-2\pi i x y}\,dx.
\end{aligned}
$$

ここで$\lvert f(\pm R)e^{\mp 2\pi i R y}\rvert = \lvert f(\pm R)\rvert \le \frac{\lVert f\rVert_{0,0} + \lVert f\rVert_{2,0}}{1 + R^2} \xrightarrow{R \to \infty} 0$であり、右辺第2項も$f$の絶対可積分性より$2\pi i y\,\widehat{f}(y)$へ収束する（左辺の$f'$も$\mathcal{S}(\mathbb{R})$に属するため独立に$R_1 \to -\infty,\ R_2 \to +\infty$をとってもよいが、同じ極限値ゆえ両側極限は$R \to \infty$で一致する<!--mn:mn-17-8-->）。よって$\widehat{f'}(y) = 2\pi i y\,\widehat{f}(y)$がすべての$y \in \mathbb{R}$で成り立つ。一般の$k \in \mathbb{Z}_{\ge 0}$は$f \in \mathcal{S}(\mathbb{R}) \implies f^{(j)} \in \mathcal{S}(\mathbb{R})$と$k$に関する数学的帰納法より直ちに従う。

::: margin mn-17-8 | 上下限を別々に飛ばすこととの整合性 | 両側極限は$R \to \infty$で一致する
すでに$f' \in \mathcal{S}(\mathbb{R})$ゆえ広義積分$\int_{-\infty}^\infty f'(x)e^{-2\pi i x y}\,dx$の収束自体（$\lim_{A\to -\infty,\ B\to +\infty}\int_A^B$の存在）が保証されているため、その値を計算する段になって対称区間$[-R, R]$で$R \to \infty$の極限をとっても、極限値が変わることはありません。
:::

**(2)** $m = 1$を<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref--> (2)（積分記号下の微分）を用いて示す。被積分関数$K(y, x) := f(x) e^{-2\pi i x y}$は$\mathbb{R} \times \mathbb{R}$上連続であり、$y$に関する偏導関数

$$
\frac{\partial K}{\partial y}(y, x) = (-2\pi i x) f(x) e^{-2\pi i x y}
$$

も$\mathbb{R} \times \mathbb{R}$上連続である。そしてすべての$(y, x) \in \mathbb{R} \times \mathbb{R}$に対して$y$に依らない優関数

$$
\begin{aligned}
\lvert K(y, x)\rvert
&= \lvert f(x)\rvert \\
&\le \frac{\lVert f\rVert_{0, 0} + \lVert f\rVert_{2, 0}}{1 + x^2}, \\
\left\lvert \frac{\partial K}{\partial y}(y, x)\right\rvert
&= 2\pi \lvert x f(x)\rvert \\
&\le 2\pi \frac{\lVert f\rVert_{1, 0} + \lVert f\rVert_{3, 0}}{1 + x^2}
\end{aligned}
$$

が存在し、右辺はいずれも$\mathbb{R}$上で広義リーマン可積分である。よって<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref--> (2)より$\widehat{f} \in C^1(\mathbb{R})$かつ$(\widehat{f})'(y) = \widehat{(-2\pi i x)f(x)}(y)$を得る。$x f(x)$もまた$\mathcal{S}(\mathbb{R})$に属するから、$m$に関する帰納法によりすべての$m \in \mathbb{Z}_{\ge 0}$で$\widehat{f} \in C^m(\mathbb{R})$（ゆえに$\widehat{f} \in C^\infty(\mathbb{R})$）かつ$(\widehat{f})^{(m)}(y) = \widehat{(-2\pi i x)^m f(x)}(y)$が成り立つ。

**(3)** 任意の$m, k \in \mathbb{Z}_{\ge 0}$を固定する。$g(x) := (-2\pi i x)^m f(x)$とおくと$g \in \mathcal{S}(\mathbb{R})$であり、(2)と(1)を順に適用すれば、すべての$y \in \mathbb{R}$に対して

$$
\begin{aligned}
(2\pi i y)^k (\widehat{f})^{(m)}(y)
&= (2\pi i y)^k \widehat{g}(y) \\
&= \widehat{g^{(k)}}(y) \\
&= (-2\pi i)^m \int_{-\infty}^{\infty} \bigl(x^m f(x)\bigr)^{(k)} e^{-2\pi i x y}\,dx
\end{aligned}
$$

が成り立つ。絶対値をとると、$\lvert (2\pi i y)^k (\widehat{f})^{(m)}(y)\rvert = (2\pi)^k \lvert y^k (\widehat{f})^{(m)}(y)\rvert$より

$$
\begin{aligned}
\lvert y^k (\widehat{f})^{(m)}(y)\rvert
&\le (2\pi)^{m - k} \int_{-\infty}^{\infty} \bigl\lvert (x^m f(x))^{(k)}\bigr\rvert\,dx \\
&\le (2\pi)^{m - k} \bigl(\lVert x^m f\rVert_{0, k} + \lVert x^m f\rVert_{2, k}\bigr)\int_{-\infty}^{\infty} \frac{dx}{1 + x^2} \\
&= (2\pi)^{m - k} \pi \bigl(\lVert x^m f\rVert_{0, k} + \lVert x^m f\rVert_{2, k}\bigr).
\end{aligned}
$$

右辺は$y \in \mathbb{R}$に依らない有限定数であるから、$y$について上限をとって$\lVert \widehat{f}\rVert_{k, m} < \infty$、すなわち$\widehat{f} \in \mathcal{S}(\mathbb{R})$が証明された。

**(4)** いずれも$\mathbb{R}$上の変数変換で直接導かれる。平行移動では$u = x - h$（$du = dx$）とおくと

$$
\begin{aligned}
\widehat{f_h}(y)
&= \int_{-\infty}^{\infty} f(u) e^{-2\pi i (u + h) y}\,du \\
&= e^{-2\pi i h y}\widehat{f}(y).
\end{aligned}
$$

変調は$\int f(x)e^{2\pi i h x}e^{-2\pi i x y}\,dx = \int f(x)e^{-2\pi i x(y - h)}\,dx = \widehat{f}(y - h)$。スケーリングは$a > 0$のとき$u = ax$（$dx = a^{-1}du$）で積分の向きはそのまま、$a < 0$のとき$u = ax$（$dx = a^{-1}du = -\lvert a\rvert^{-1}du$）で積分の上下限が$\infty$から$-\infty$へ反転するため符号が打ち消し合い、いずれの場合も$\frac{1}{\lvert a\rvert}\widehat{f}\bigl(\frac{y}{a}\bigr)$となる。最後の共役は積分の複素共役をとれば$\overline{e^{-2\pi i x y}} = e^{-2\pi i x(-y)}$ゆえ$\overline{\widehat{f}(-y)}$を得る<!--mn:mn-17-9-->。$\blacksquare$

::: margin mn-17-9 | 2π のついた正規化がなぜ美しいのか | スケーリング
フーリエ変換の指数に$e^{-2\pi i x y}$と$2\pi$を含めたことで、平行移動$f_h \leftrightarrow e^{-2\pi i h y}\widehat{f}$の指数とスケーリング則の対称性がきれいになり、さらに次章以降で$\widehat{e^{-\pi x^2}}(y) = e^{-\pi y^2}$やポアソン和公式$\sum f(n) = \sum \widehat{f}(n)$に一切の$\sqrt{2\pi}$や$(2\pi)^{-1}$の余分な係数が付かなくなります。
:::

<!--ref:improper-schwartz#thm-17-3|定理 {n}.3-->[定理 17.3](#thm-17-3)<!--/ref-->の(4)にあるスケーリング則$\widehat{D_a f}(y) = \frac{1}{\lvert a\rvert}\widehat{f}\bigl(\frac{y}{a}\bigr)$は、波の解析において極めて重要な直観を表している。空間側で関数$f(ax)$（$a > 1$）のように横幅を$\frac{1}{a}$倍にぎゅっと**縮めて**狭い領域に閉じ込めると、周波数側では$y/a$となってグラフが横に$a$倍に**広がる**。逆に空間側でゆっくり広がる波を作ると、周波数側では原点近くに鋭く集中する。この「位置の局在と周波数の広がりの反比例」と「滑らかさ$\leftrightarrow$減衰の双対性」を、以下の対話型図解で確認しておこう。

<a id="fig-17-01"></a>
::: figure fig-17-01 対話型図解 17.1：滑らかさと無限遠減衰のフーリエ双対性
1. 不連続な矩形窓$\mathbf{1}_{[-a, a]}(x)$（$O(\lvert y\rvert^{-1})$減衰）、折れ目のある三角窓$\max(0, 1 - \lvert x\rvert/a)$（$O(\lvert y\rvert^{-2})$減衰）、および$\mathcal{S}(\mathbb{R})$に属するガウス関数$e^{-\pi a x^2}$・1次エルミート×ガウス関数$2\pi x e^{-\pi a x^2}$を切り替え、空間側の滑らかさが周波数側の減衰速度を決める様子を比較しよう。なお$f(x) = 2\pi x e^{-\pi a x^2}$のフーリエ像$(-2\pi i y)a^{-3/2}e^{-\pi y^2/a}$は純虚関数のため、線形プロットでは虚部$\operatorname{Im}\widehat{f}(y)$を描画している。
2. パラメータ$a \in [0.25, 4.0]$を動かして、スケーリング則$\widehat{D_a f}(y) = \frac{1}{\lvert a\rvert}\widehat{f}(y/a)$による空間幅と周波数幅の反比例関係を観察しよう。半幅を表す矩形窓・三角窓では$a$の増加で空間側が拡幅・周波数側が縮小し、指数係数を表すガウス系2種では$a$の増加で空間側が縮小・周波数側が拡幅する。
3. 冪指数$k \in \{0, 1, 2, 3\}$の重み付き裾野$\lvert y\rvert^k\lvert\widehat{f}(y)\rvert$や対数減衰プロットを確かめよう。矩形窓の$k \ge 2$や三角窓の$k = 3$では$\widehat{f}(y)$の零点列上で$0$をとりつつ振幅が非有界に増大して$\sup_{y\in\mathbb{R}}\lvert y\rvert^k\lvert\widehat{f}(y)\rvert = \infty$となり（$+\infty$への極限ではない）、一方$\mathcal{S}(\mathbb{R})$の2関数では任意の$k$で有界に抑えられる。なお有限区間上の数値描画は直観の確認であり、全実軸上の<!--ref:improper-schwartz#thm-17-3|定理 {n}.3-->[定理 17.3](#thm-17-3)<!--/ref-->の証明に代わるものではない。
:::

::: tip ここを覚えておこう（後の章への伏線）：シュワルツ空間$\mathcal{S}(\mathbb{R})$が第III部全体を貫く共通舞台になる
本章で築いた3つの柱（<!--ref:improper-schwartz#thm-17-1|定理 {n}.1-->[定理 17.1](#thm-17-1)<!--/ref-->、<!--ref:improper-schwartz#thm-17-2|定理 {n}.2-->[定理 17.2](#thm-17-2)<!--/ref-->、<!--ref:improper-schwartz#thm-17-3|定理 {n}.3-->[定理 17.3](#thm-17-3)<!--/ref-->）は、第III部すべての定理を駆動するエンジンです。<!--ch:fourier-->[第18章](./ch18-fourier-transform-and-inversion.md)<!--/ch-->ではガウス関数$e^{-\pi x^2}$の自己双対性と反転公式を証明して$\mathcal{S}(\mathbb{R}) \to \mathcal{S}(\mathbb{R})$が全単射であることを示し、<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->では$\mathcal{S}(\mathbb{R})$の関数を周期化してポアソン和公式とヤコビのテータ反転を導きます。さらに<!--ch:distributions-weil-->[第21章](./ch21-distributions-and-weil-explicit-formula.md)<!--/ch-->では、$\mathcal{S}(\mathbb{R})$を試験関数として受け取る連続線形汎関数こそが「緩増加超関数$\mathcal{S}'(\mathbb{R})$」の正体であり、素数の階段$\psi(x)$を微分したスパイク列$\sum \Lambda(n)\delta_n$もこの双対性の上で明示公式へと化けます。
:::

---

<a id="sec-17-4"></a>
## §17.4 演習問題

無限積分の極限交換・順序交換の落とし穴を見極め、シュワルツ空間$\mathcal{S}(\mathbb{R})$の計算を手で身につけるため4問を用意した。<!--ex:improper-schwartz#exr-17-1|問題 {n}.1-->[問題 17.1](../exercises/ex17.md#exr-17-1)<!--/ex-->は極限交換が成り立たない反例と優関数の見つけ方、<!--ex:improper-schwartz#exr-17-2|問題 {n}.2-->[問題 17.2](../exercises/ex17.md#exr-17-2)<!--/ex-->はパラメータ付き積分の微分・順序交換を用いたディリクレ積分$\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$の厳密証明、<!--ex:improper-schwartz#exr-17-3|問題 {n}.3-->[問題 17.3](../exercises/ex17.md#exr-17-3)<!--/ex-->はエルミート多項式を伴うガウス関数の$\mathcal{S}(\mathbb{R})$所属と半ノルム評価、<!--ex:improper-schwartz#exr-17-4|問題 {n}.4-->[問題 17.4](../exercises/ex17.md#exr-17-4)<!--/ex-->は$\mathcal{S}(\mathbb{R})$が微分・多項式乗算・積のもとで閉じることの一般証明を扱う。

---

<a id="col-17-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――無限積分の厳密化と「良い関数空間」の追求
#### 1. 19世紀の解析学を悩ませた「極限と積分の交換」

18世紀の**レオンハルト・オイラー**（Leonhard Euler）や19世紀初頭の**ジョゼフ・フーリエ**（Jean-Baptiste Joseph Fourier）たちは、無限級数や無限積分の微分・極限・順序交換をほとんど形式的な計算規則として縦横に使いこなし、驚くべき公式を次々と発見した。しかし19世紀半ばに入ると、項別積分や反復積分の順序交換が破綻する反例が次々と見つかり、解析学は「いつ交換してよいのか」を厳密に問い直す時代へ入る。

**ベルンハルト・リーマン**（Bernhard Riemann）は1854年の教授資格論文（三角級数に関する論考、没後の1867年刊 [`[Rie1854]`](../references/bibliography.md#bib-rie1854)）で積分の定義を精密化し、今日「リーマン積分」と呼ばれる枠組みを与えた。ところが19世紀後半には、リーマン積分の枠内で極限操作を扱う際の窮屈さ（たとえば各点収束する有界関数列の極限がリーマン可積分になるとは限らない問題）が露わになり、**アンリ・ルベーグ**（Henri Lebesgue）は1902年に測度論に基づく**ルベーグ積分**の理論を築き[`[Leb1902]`](../references/bibliography.md#bib-leb1902)、続いて一般の**優収束定理**を1908年に発表して1910年に詳述することになる（標準的定義との橋渡しは<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.1 参照）。

本書の<!--chtext:improper-schwartz-->第17章<!--/chtext-->で採ったアプローチ、すなわち有界閉区間上で区分的連続枠組みにおける一様収束を課し、無限遠の尾部を一斉に押さえる可積分優関数$M(x)$を置くことで、リーマン積分だけで優収束型定理とフビニ型定理を完結させる方法は、古典的な広義積分論や初等フーリエ解析の手法を踏まえた本章独自の組立てである（関連する広義積分の扱いや「適度な減衰関数」の枠組みについては、杉浦光夫『解析入門』[`[Sug]`](../references/bibliography.md#bib-sug) や Stein–Shakarchi [`[SS03-FA]`](../references/bibliography.md#bib-ss03-fa) も参照）。

#### 2. ローラン・シュワルツと「シュワルツ空間$\mathcal{S}(\mathbb{R})$」の発明

フーリエ解析の舞台として$\mathcal{S}(\mathbb{R})$が決定的な役割を果たすことを定式化したのは、フランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）である。シュワルツは1945年以降の論文で理論を発表し、1950–1951年の大著 *Théorie des distributions* [`[Sch50]`](../references/bibliography.md#bib-sch50) に体系化する中で、ディラックのデルタ関数や階段関数の微分を厳密に扱うための「超関数論」を構築した。

超関数論における重要な課題の1つが、「超関数にフーリエ変換をどう定義するか」という問題であった。台が有界な試験関数空間$\mathcal{D}(\mathbb{R}) = C_c^\infty(\mathbb{R})$は微分に対しては非常に扱いやすいが、フーリエ変換では閉じていない。その見通しは次の通りである。$f \in \mathcal{D}(\mathbb{R})$では積分範囲が有限区間に限られ、複素パラメータに延ばした被積分関数が各コンパクト集合上でその有限区間上一様に有界となるため、複素パラメータに関する<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->によりフーリエ変換は複素変数の整関数へ延びる。もし変換もコンパクト台を持つとすれば実軸上の開区間で消えることになり、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）より変換は恒等的に$0$、さらに次章で証明するフーリエ反転公式（<!--ref:fourier#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-fourier-transform-and-inversion.md#thm-18-2)<!--/ref-->）によって元の関数自身も恒等的に$0$となる。したがって恒等的に$0$でない限り、フーリエ変換は**コンパクトな台を持たなくなってしまう**のである。

そこでシュワルツは、「台が有界である」という条件を緩め、「関数自身だけでなくすべての階数の導関数も無限遠で任意の多項式より速く$0$へ減衰する（急減少する）」という条件に差し替えることで、フーリエ変換のもとで完全に自分自身へ写る美しい空間$\mathcal{S}(\mathbb{R})$を定式化した（後の<!--ch:distributions-weil-->[第21章](./ch21-distributions-and-weil-explicit-formula.md)<!--/ch-->で学ぶ緩増加超関数$\mathcal{S}'(\mathbb{R})$の双対舞台である）。この単純だが絶妙な空間の設計によって、フーリエ反転公式、ポアソン和公式、そして素数分布の明示公式までが、淀みない1本の直線で結ばれることになったのである。
:::
