# 巻末補遺 初等的定義から専門書の標準的定義への架け橋

関数の値をたった一点だけ書き換えても、リーマン積分の値は変わらない。それなら、自然数の各点に重みを載せるアーベルの部分和分では何が起きるのだろうか。また、有限体の上の代数曲線で「一点」と見えていた場所は、基礎体を拡大したときにも一点のまま留まるのだろうか。

本書の本編（<!--ch:arithmetic-abel..seesaw-theta-chains-->[第2章](./ch02-arithmetic-and-abel-summation.md)〜[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->および<!--ch:second-moment-preimage..epilogue-->[第72章](./ch72-second-moment-and-preimage-dimension.md)〜[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）における定理と証明は、すべて初等的な定義だけで完結しており、本補遺の一般理論を後から前提とすることは一切ない。本補遺は、<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->・<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->・<!--ch:improper-integrals-fubini..improper-schwartz-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第19章](./ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->・<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->・<!--ch:curve-models-zeta..closed-points-euler-product-->[第36章](./ch36-curves-and-closed-points.md)〜[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->・<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->・<!--ch:dedekind-hecke..hecke-l-functions-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->・<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->で約束した通り、初等的な道具立てを専門書の標準的な言語へ接続し、より広い理論へ移ることで何が見えてくるかを具体的な手計算とともに確かめる。

---

<a id="sec-A-1"></a>
## §A.1 広義リーマン積分からルベーグ積分・$L^2(\mathbb{R})$への架け橋

::: prereq
### パラメータ積分の正則性と区分的連続関数 | <!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->・<!--ref:improper-integrals-fubini#def-18-1|第{n}章 定義 {n}.1-->[第18章 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->
コンパクト一様収束する広義パラメータ積分の正則性、および局所区分的連続関数族$\mathrm{PC}_{\mathrm{loc}}(I)$の定義。

### 広義リーマン積分の極限交換と順序交換 | <!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->・<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->
$\mathrm{PC}_{\mathrm{loc}}(I)$上の優収束定理と積分の順序交換定理の条件および結論。

### シュワルツ空間上のフーリエ反転とプランシュレル等式 | <!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->・<!--ref:fourier#thm-20-2|定理 {n}.2-->[定理 20.2](./ch20-fourier-transform-and-inversion.md#thm-20-2)<!--/ref-->
$\mathcal{S}(\mathbb{R})$上の自己同型写像としてのフーリエ変換（核$e(-x\xi)$）と等長性。

### コンパクト台軟化子とエルミート内積の規約 | <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->・<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->
対称軟化子$\rho_\varepsilon \in C_c^\infty(\mathbb{R})$による平滑化、および第1変数反線形・第2変数線形の内積。
:::

### リーマン積分の二つの破綻——各点極限の振動と$L^2$ノルムの非完備性

<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->では、関数族$\mathrm{PC}_{\mathrm{loc}}(I)$と局所一様尾部評価を組み合わせることで、広義リーマン積分のもとで極限交換と順序交換を正当化した。なぜそこまでの制限が必要だったのか、またリーマン積分がどこで破綻するのかを、二つの異なる反例で切り分けよう。

第一の破綻は**有界な関数列の各点極限**で起こる。$[0, 1] \cap \mathbb{Q} = \{q_1, q_2, \dots\}$と番号付けし、最初の$n$個だけに値$1$をとる指示関数$f_n := \mathbf{1}_{\{q_1, \dots, q_n\}}$を定める。

各$f_n$は$0 \le f_n \le 1$であり、不連続点が有限個しかないためリーマン可積分で$\int_0^1 f_n(x)\,dx = 0$を満たす。しかし単調増加な各点極限$f(x) := \lim_{n \to \infty} f_n(x) = \mathbf{1}_{\mathbb{Q} \cap [0, 1]}(x)$は、任意の正の長さの閉区間に有理数と無理数の両方を含むため、どの分割をとっても上和が$1$、下和が$0$となってリーマン可積分ではない。

ここで見落としてはならない点がある。二乗平均距離$\lVert h\rVert_2 := \bigl(\int_0^1 \lvert h(x)\rvert^2\,dx\bigr)^{1/2}$を測ると、各$n$について$\int_0^1 \lvert f_n(x) - 0\rvert^2\,dx = 0$であるため、列$\{f_n\}$は連続関数$0 \in C([0, 1])$に$L^2$距離で収束している。したがって有理数指示関数の例は各点極限でリーマン可積分性が壊れる例ではあっても、距離空間の完備性の反例ではない<!--mn:mn-A-1-->。

::: margin mn-A-1 | 二つの反例の区別 | 距離空間の完備性の反例ではない
有理数指示関数の列はリーマン和の枠組みで各点極限が壊れる例であり、$L^2$ノルムでは定数関数$0$と区別が付きません。$C([0, 1])$が$L^2$ノルムで完備でないことを示すには、下の連続折れ線列のように極限が連続関数で表せない例が必要です。
:::

第二の破綻が**$C([0, 1])$の$L^2$ノルムにおける非完備性**である。整数$n \ge 3$に対し、連続な折れ線関数$g_n \in C([0, 1])$を

$$
g_n(x) := \begin{cases}
1 & \bigl(0 \le x \le \frac{1}{2} - \frac{1}{n}\bigr), \\
1 - n\!\left(x - \frac{1}{2} + \frac{1}{n}\right) & \bigl(\frac{1}{2} - \frac{1}{n} \le x \le \frac{1}{2}\bigr), \\
0 & \bigl(\frac{1}{2} \le x \le 1\bigr)
\end{cases}
$$

と定め、目標の関数を半開区間の指示関数$\varphi := \mathbf{1}_{[0, 1/2)}$とおく。すると両者の差は幅$\frac{1}{n}$の区間上のみで$0$から$1$へ直線的に減るため、

$$
\int_0^1 \lvert g_n(x) - \varphi(x)\rvert^2\,dx = \int_{1/2 - 1/n}^{1/2} n^2\!\left(x - \frac{1}{2}\right)^2 dx = \frac{1}{3n}
$$

となり、三角不等式から$\lVert g_n - g_m\rVert_2 \le (3n)^{-1/2} + (3m)^{-1/2} \to 0$（$n, m \to \infty$）が従い、$\{g_n\}$はコーシー列をなす。もしある連続関数$g \in C([0, 1])$へ$\lVert g_n - g\rVert_2 \to 0$で収束すれば、$[0, \frac{1}{2})$上では$g(x) = 1$、$(\frac{1}{2}, 1]$上では$g(x) = 0$が強制されて$x = \frac{1}{2}$の連続性に反するため、連続な代表元は存在しない（手計算の詳細は<!--ex:appendix#exr-A-1|問題 {n}.1-->[問題 A.1](../exercises/ex-appendix.md#exr-A-1)<!--/ex--> (1)で確かめる）。

### ルベーグ測度・可測関数と$L^1_{\mathrm{loc}}$・$L^2$空間

これらの極限操作に耐える関数空間を作るには、定義域を細かい区間ではなく「可算加法的な測度が定まる集合族」で測り、面積$0$の集合上の違いを同一視する必要がある。テレンス・タオの教科書[`[Tao11]`](../references/bibliography.md#bib-tao11)（§1.4）およびジョン・ハンターの講義録[`[HunMT]`](../references/bibliography.md#bib-hunmt)（§3–§5）に沿った標準的定義を整理しよう。

<a id="def-A-1"></a>
> **定義 A.1（ボレル集合・ルベーグ積分・零集合と$L^1_{\mathrm{loc}}, L^2$空間）**
> 1. **完全加法的な測度とボレル・ルベーグ測度**
>    集合$X$の部分集合族$\mathcal{M}$が空集合を含み、補集合と可算合併について閉じているとき$\mathcal{M}$を**$\sigma$-加法族**という。写像$\mu\colon \mathcal{M} \to [0, \infty]$が$\mu(\varnothing) = 0$および互いに素な可算族$\{E_k\}_{k=1}^\infty \subset \mathcal{M}$に対する**完全加法性**$\mu\bigl(\bigsqcup_{k=1}^\infty E_k\bigr) = \sum_{k=1}^\infty \mu(E_k)$を満たすとき、$\mu$を**測度**という。$\mathbb{R}$の開集合すべてを含む最小の$\sigma$-加法族を**ボレル$\sigma$-加法族**$\mathcal{B}(\mathbb{R})$といい、すべての閉区間$[a, b]$に対して$m([a, b]) = b - a$を満たす一意のボレル測度（およびその零集合の部分集合をすべて加えた完備化測度）を**ルベーグ測度**$m$という。
>
> 2. **可測関数と単関数からの積分**
>    開区間$I \subseteq \mathbb{R}$上の関数$f\colon I \to \mathbb{C}$は、任意の開集合$U \subseteq \mathbb{C}$の逆像$f^{-1}(U)$がルベーグ可測（あるいはボレル可測）であるとき**可測関数**という。有限個の可測集合の指示関数の非負線形結合である**単関数**$s = \sum_{j=1}^N c_j \mathbf{1}_{E_j}$（$c_j \ge 0$）に対し$\int_I s\,dm := \sum_{j=1}^N c_j m(E_j) \in [0, \infty]$と定め、非負可測関数$u\colon I \to [0, \infty]$の積分を
>
>    $$
>    \int_I u\,dm := \sup\!\left\{\int_I s\,dm : 0 \le s \le u,\ s\text{は単関数}\right\} \in [0, \infty]
>    $$
>
>    と定義する。一般の複素可測関数$f = (u_1^+ - u_1^-) + i(u_2^+ - u_2^-)$（$u_\alpha^\pm \ge 0$は実部・虚部の正負部分）については、$\int_I \lvert f\rvert\,dm < \infty$のとき**ルベーグ可積分**といい、$\int_I f(x)\,dx := \int_I f\,dm := \int_I u_1^+\,dm - \int_I u_1^-\,dm + i\bigl(\int_I u_2^+\,dm - \int_I u_2^-\,dm\bigr)$と定める。
>
> 3. **零集合・ほとんど至る所と関数空間$L^1_{\mathrm{loc}}, L^1, L^2$**
>    $m(Z) = 0$を満たす可測集合$Z$を**零集合**といい、ある零集合の外側全体で成り立つ性質を**ほとんど至る所**（almost everywhere、**a.e.**と略記）成り立つという。$I$のすべてのコンパクト部分区間$K \subset I$に対して$\int_K \lvert f(x)\rvert\,dx < \infty$を満たす可測関数の同値類（a.e.で一致する関数を同一視する）の空間を$L^1_{\mathrm{loc}}(I)$、$\int_I \lvert f(x)\rvert\,dx < \infty$の空間を$L^1(I)$（ノルム$\lVert f\rVert_1 := \int_I \lvert f(x)\rvert\,dx$）、そして$\int_{\mathbb{R}} \lvert f(x)\rvert^2\,dx < \infty$の空間を$L^2(\mathbb{R})$と定める。<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の規約に合わせ、$L^2(\mathbb{R})$には第1変数反線形・第2変数線形の内積
>
>    $$
>    \langle f, g\rangle_{L^2} := \int_{\mathbb{R}} \overline{f(x)}\,g(x)\,dx, \qquad \lVert f\rVert_2 := \langle f, f\rangle_{L^2}^{1/2}
>    $$
>
>    を入れる。

完全加法性から、可算集合$\mathbb{Q} \cap [0, 1] = \bigsqcup_{k=1}^\infty \{q_k\}$は$m(\mathbb{Q} \cap [0, 1]) = \sum_{k=1}^\infty 0 = 0$の零集合であり、冒頭の極限関数$\mathbf{1}_{\mathbb{Q} \cap [0, 1]}$は$0$とa.e.で一致して積分値$0$を持つ。また[`[HunMT]`](../references/bibliography.md#bib-hunmt)（定理 7.10）のリース＝フィッシャーの定理によれば、ノルム空間$L^1(I)$および$L^2(\mathbb{R})$は**完備**（任意のコーシー列が空間内に収束先を持つ）であり、とくに$L^2(\mathbb{R})$はヒルベルト空間をなす。さきの折れ線列$\{g_n\}$は$C([0, 1])$の中には収束先を持たなかったが、完備化である$L^2([0, 1])$の中では明確な極限$\mathbf{1}_{[0, 1/2)}$を得る。

### 区分的連続関数・優収束・トネリとフビニの比較

<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->と<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->で用いた区分的連続関数の広義リーマン積分が、定義A.1のルベーグ積分とどこで一致し、どこから一般理論が真に強くなるかを比較しよう。

まず任意の$f \in \mathrm{PC}_{\mathrm{loc}}(I)$（<!--ref:improper-integrals-fubini#def-18-1|第{n}章 定義 {n}.1-->[第18章 定義 18.1](./ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref-->）は、任意のコンパクト区間$[c, d] \subset I$上で有限個の点を除き連続かつ有界であるからボレル可測であり、$\int_c^d \lvert f(x)\rvert\,dx < \infty$ゆえ$L^1_{\mathrm{loc}}(I)$に属する。有界閉区間上のリーマン可積分関数がルベーグ可積分で両者の積分値が一致すること（[`[Tao11]`](../references/bibliography.md#bib-tao11) §1.4）を用いれば、任意のコンパクト区間上で広義リーマン積分とルベーグ積分は等しい。

開区間$I = (a, b)$（$-\infty \le a < b \le +\infty$）全体へ広げるときは、$[a_k, b_k] \uparrow (a, b)$となる増大閉区間列をとる。単調収束定理（[`[HunMT]`](../references/bibliography.md#bib-hunmt) 定理 4.6）を$\lvert f\rvert\mathbf{1}_{[a_k, b_k]}$および実部・虚部の各成分$u_\alpha^\pm \mathbf{1}_{[a_k, b_k]}$に適用すると、広義リーマン積分が**絶対収束**すること（$\int_a^b \lvert f(x)\rvert\,dx < \infty$）と$f \in L^1(I)$とは同値であり、そのとき両者の積分値も一致する。

これに対し、$\int_1^\infty \frac{\sin x}{x}\,dx$のように符号の打ち消し合いによってのみ極限が存在する**条件収束**の広義リーマン積分は、正の部分の積分と負の部分の積分がいずれも$+\infty$になるため$L^1((1, \infty))$には属さない（<!--ex:appendix#exr-A-1|問題 {n}.1-->[問題 A.1](../exercises/ex-appendix.md#exr-A-1)<!--/ex--> (2)）。ルベーグ積分が「絶対可積分」を基礎に置くのは、和の順序交換や零集合の無視によって値が変わらないようにするためである。

次に極限操作を<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->および<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->と比べてみよう。定理18.1(1)ではリーマン可積分性を保つために「各コンパクト区間で共通の有限例外集合を除く一様収束」「$\mathrm{PC}_{\mathrm{loc}}$の可積分優関数」「極限関数も$\mathrm{PC}_{\mathrm{loc}}(I)$」という3つの制約を課したが、仮に各$f_n$の有限個の不連続点集合$S_n$が$n$とともに変わっても、その可算合併$\bigcup_{n=1}^\infty S_n$はルベーグ零集合に収まる。したがって[`[HunMT]`](../references/bibliography.md#bib-hunmt)（定理 4.24）の**ルベーグの優収束定理**では、可測関数列がa.e.各点収束$f_n(x) \to f(x)$し、かつ可積分優関数$\lvert f_n(x)\rvert \le G(x) \in L^1(I)$に支配されていれば、極限$f \in L^1(I)$の可積分性と$\lim_{n \to \infty}\int_I f_n(x)\,dx = \int_I f(x)\,dx$が直ちに従う（同様に<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->のパラメータ積分もa.e.正則性と局所一様可積分優関数に拡張される）。

積分の順序交換も対比が明瞭である。定理18.2では固定した局所有限格子・両向きの局所一様尾部支配・片側の反復絶対積分有限性を仮定し、その見返りとして**すべての点**で内積分が確定した。これに対し$\sigma$-有限測度空間上の**トネリの定理**（[`[HunMT]`](../references/bibliography.md#bib-hunmt) 定理 5.18、[`[Tao11]`](../references/bibliography.md#bib-tao11) 定理 1.7.18）は非負直積可測関数$F \ge 0$に対して値$+\infty$を許容したまま無条件に順序交換を保証し、**フビニの定理**（[`[HunMT]`](../references/bibliography.md#bib-hunmt) 定理 5.21、[`[Tao11]`](../references/bibliography.md#bib-tao11) 定理 1.7.21）は直積可積分性$F \in L^1(X \times Y)$（まず$\lvert F\rvert$にトネリを適用して片側の反復積分有限性を確かめればよい）のもとで、**ほとんどすべての切片**で内積分が存在して順序交換が成り立つと主張する。一般のフビニの定理では零集合上の切片で内積分が発散する余地を残す点が、すべての点での内積分を保証した<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->の定式化との相違点である。

### $\mathcal{S}(\mathbb{R})$の稠密性とフーリエ＝プランシュレル変換のユニタリ拡張

<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->および<!--ref:fourier#thm-20-2|定理 {n}.2-->[定理 20.2](./ch20-fourier-transform-and-inversion.md#thm-20-2)<!--/ref-->では、シュワルツ空間$\mathcal{S}(\mathbb{R})$上のフーリエ変換$\mathcal{F}_0 f(\xi) := \widehat{f}(\xi) := \int_{\mathbb{R}} f(x)e(-x\xi)\,dx$（$e(t) = e^{2\pi it}$）が$\mathcal{S}(\mathbb{R})$上の全単射線形写像であり、さらに$\int_{\mathbb{R}} \widehat{f}(\xi)\overline{\widehat{g}(\xi)}\,d\xi = \int_{\mathbb{R}} f(x)\overline{g(x)}\,dx$を満たすことを証明した。定義A.1の第1変数反線形内積に合わせると、定理20.2の$f$と$g$の役割を入れ替えることで

$$
\langle \mathcal{F}_0 f, \mathcal{F}_0 g\rangle_{L^2} = \int_{\mathbb{R}} \overline{\widehat{f}(\xi)}\,\widehat{g}(\xi)\,d\xi = \int_{\mathbb{R}} \overline{f(x)}\,g(x)\,dx = \langle f, g\rangle_{L^2} \qquad \bigl(f, g \in \mathcal{S}(\mathbb{R})\bigr)
$$

となる。$\mathcal{F}_0$を$L^2(\mathbb{R})$全体へ延ばすための最初の鍵は、$\mathcal{S}(\mathbb{R})$が$L^2(\mathbb{R})$の中で**稠密**（任意の$f \in L^2(\mathbb{R})$と$\varepsilon > 0$に対し$\lVert f - \varphi\rVert_2 < \varepsilon$となる$\varphi \in \mathcal{S}(\mathbb{R})$が存在する）であることを手計算の近似手続きで確かめることである。

任意の$f \in L^2(\mathbb{R})$に対し、次の3段階で$\mathcal{S}(\mathbb{R})$の元へ近似できる。

1. **区間と高さでの切断**：正数$R, M > 0$に対し$f_{R, M}(x) := f(x)\mathbf{1}_{[-R, R]}(x)\mathbf{1}_{\{\lvert f\rvert \le M\}}(x)$とおくと、$\lvert f(x) - f_{R, M}(x)\rvert^2 \le \lvert f(x)\rvert^2 \in L^1(\mathbb{R})$かつ各点で$R, M \to \infty$とともに$0$へ収束するため、優収束定理（[`[HunMT]`](../references/bibliography.md#bib-hunmt) 定理 4.24）により$\lVert f - f_{R, M}\rVert_2 \to 0$となる。
2. **有界関数$f_{R, M}$の$C_c(\mathbb{R})$による$L^2$近似**：$f_{R, M}$は台が$[-R, R]$に含まれ有界ゆえ$L^1(\mathbb{R})$にも属する。コンパクト台連続関数空間$C_c(\mathbb{R})$の$L^1(\mathbb{R})$における稠密性（[`[HunMT]`](../references/bibliography.md#bib-hunmt) 定理 4.27）により、任意の$\eta > 0$に対して$\lVert f_{R, M} - g\rVert_1 < \eta$なる$g \in C_c(\mathbb{R})$がとれる。ここで$g(x)$の値を半径$M$の閉円板$\overline{D(0, M)}$へ動径射影して$g_M(x) := g(x)$（$\lvert g(x)\rvert \le M$のとき）、$g_M(x) := M g(x)/\lvert g(x)\rvert$（$\lvert g(x)\rvert > M$のとき）と定めると、$g_M \in C_c(\mathbb{R})$である。$\lvert z\rvert \le M < r$および$\lvert u\rvert = 1$に対して$\lvert ru - z\rvert^2 - \lvert Mu - z\rvert^2 = (r - M)(r + M - 2\operatorname{Re}(\overline{u}z)) \ge (r - M)^2 > 0$が成り立つから、各点$x$で$\lvert f_{R, M}(x) - g_M(x)\rvert \le \lvert f_{R, M}(x) - g(x)\rvert$かつ$\lvert f_{R, M}(x) - g_M(x)\rvert \le 2M$が従い、二乗誤差は

$$
\int_{\mathbb{R}} \lvert f_{R, M}(x) - g_M(x)\rvert^2\,dx \le 2M \int_{\mathbb{R}} \lvert f_{R, M}(x) - g(x)\rvert\,dx < 2M\eta
$$

と抑えられる。

3. **軟化子による$C_c^\infty(\mathbb{R})$への平滑化**：<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->の対称軟化子$\rho_\delta \in C_c^\infty(\mathbb{R})$（台は$[-\delta, \delta]$、$0 < \delta \le 1$）を$g_M$に畳み込むと、$g_M \star \rho_\delta \in C_c^\infty(\mathbb{R}) \subset \mathcal{S}(\mathbb{R})$は共通のコンパクト台に支えられ$\delta \to 0^+$で$g_M$に一様収束するから、$\lVert g_M - g_M \star \rho_\delta\rVert_2 \to 0$を得る。

以上の稠密性と$L^2(\mathbb{R})$の完備性を組み合わせると、$\mathcal{S}(\mathbb{R})$上のフーリエ変換は$L^2(\mathbb{R})$全体のユニタリ作用素へただ一通りに延長される（プランシュレルの定理）。証明を完成させよう。

<a id="thm-A-1"></a>
> **定理 A.1（稠密部分空間上の全単射等長写像のユニタリ拡張とプランシュレル変換）**
> 定義A.1のヒルベルト空間$L^2(\mathbb{R})$とその稠密な線形部分空間$\mathcal{S}(\mathbb{R})$に対し、<!--ref:fourier#thm-20-1|第{n}章 定理 {n}.1-->[第20章 定理 20.1](./ch20-fourier-transform-and-inversion.md#thm-20-1)<!--/ref-->・<!--ref:fourier#thm-20-2|定理 {n}.2-->[定理 20.2](./ch20-fourier-transform-and-inversion.md#thm-20-2)<!--/ref-->のフーリエ変換$\mathcal{F}_0\colon \mathcal{S}(\mathbb{R}) \to \mathcal{S}(\mathbb{R})$は、次の性質をすべて満たす全単射線形写像$\mathcal{F}\colon L^2(\mathbb{R}) \to L^2(\mathbb{R})$へ一意的に連続拡張される。
>
> 1. すべての$\varphi \in \mathcal{S}(\mathbb{R})$に対して$\mathcal{F}\varphi = \mathcal{F}_0\varphi$が成り立つ。
> 2. すべての$f, g \in L^2(\mathbb{R})$に対してユニタリ等式
>
>    $$
>    \langle \mathcal{F}f, \mathcal{F}g\rangle_{L^2} = \langle f, g\rangle_{L^2}, \qquad \lVert\mathcal{F}f\rVert_2 = \lVert f\rVert_2
>    $$
>
>    が成り立つ。
> 3. 逆写像$\mathcal{F}^{-1}\colon L^2(\mathbb{R}) \to L^2(\mathbb{R})$は$\mathcal{S}(\mathbb{R})$上の逆フーリエ変換$\mathcal{F}_0^{-1}$の連続拡張に一致し、とくに$f \in L^1(\mathbb{R}) \cap L^2(\mathbb{R})$ではa.e.の$\xi \in \mathbb{R}$で$\mathcal{F}f(\xi) = \int_{\mathbb{R}} f(x)e(-x\xi)\,dx$に等しい。

**証明.** まず$f \in L^2(\mathbb{R})$に対し$\mathcal{S}(\mathbb{R})$の稠密性から$\lVert \varphi_n - f\rVert_2 \to 0$となる列$\{\varphi_n\}_{n=1}^\infty \subset \mathcal{S}(\mathbb{R})$をとる。$\mathcal{F}_0$の線形等長性から$\lVert\mathcal{F}_0\varphi_n - \mathcal{F}_0\varphi_m\rVert_2 = \lVert\varphi_n - \varphi_m\rVert_2 \to 0$（$n, m \to \infty$）となるため$\{\mathcal{F}_0\varphi_n\}$は$L^2(\mathbb{R})$のコーシー列であり、[`[HunMT]`](../references/bibliography.md#bib-hunmt)（定理 7.10）の完備性によって極限$F \in L^2(\mathbb{R})$が一意に定まる。

別の近似列$\{\psi_n\} \subset \mathcal{S}(\mathbb{R})$が$\lVert\psi_n - f\rVert_2 \to 0$を満たせば、$\lVert\mathcal{F}_0\varphi_n - \mathcal{F}_0\psi_n\rVert_2 = \lVert\varphi_n - \psi_n\rVert_2 \to 0$より極限は列の選び方に依らない。そこで$\mathcal{F}f := F$と定義すれば、$f = \varphi \in \mathcal{S}(\mathbb{R})$には定数近似列$\varphi_n \equiv \varphi$がとれて(1)が従い、$\alpha\varphi_n + \beta\psi_n$で極限をとることで$\mathcal{F}$の線形性と$\lVert\mathcal{F}f\rVert_2 = \lim_{n \to \infty}\lVert\mathcal{F}_0\varphi_n\rVert_2 = \lim_{n \to \infty}\lVert\varphi_n\rVert_2 = \lVert f\rVert_2$（よって$\mathcal{F}$の連続性と一意性、さらに単射性）を得る。

また偏極恒等式$\langle u, v\rangle_{L^2} = \frac{1}{4}\sum_{k=0}^3 (-i)^k \lVert u + i^k v\rVert_2^2$に$\mathcal{F}$の線形等長性を代入すれば$\langle \mathcal{F}f, \mathcal{F}g\rangle_{L^2} = \langle f, g\rangle_{L^2}$となり(2)が成り立つ。さらに$\mathcal{F}_0^{-1}\colon \mathcal{S}(\mathbb{R}) \to \mathcal{S}(\mathbb{R})$も全単射線形等長写像（$\langle \mathcal{F}_0^{-1}\varphi, \mathcal{F}_0^{-1}\psi\rangle_{L^2} = \langle \varphi, \psi\rangle_{L^2}$）であるから、まったく同じ構成で一意の連続線形等長写像$\mathcal{G}\colon L^2(\mathbb{R}) \to L^2(\mathbb{R})$へ延びる。

合成$\mathcal{G}\circ\mathcal{F}$および$\mathcal{F}\circ\mathcal{G}$は$L^2(\mathbb{R})$上の連続写像であって稠密部分空間$\mathcal{S}(\mathbb{R})$上で恒等写像に一致するから、$L^2(\mathbb{R})$全体で$\mathcal{G}\circ\mathcal{F} = \mathcal{F}\circ\mathcal{G} = \operatorname{id}_{L^2(\mathbb{R})}$となり、$\mathcal{F}$の全単射性と$\mathcal{F}^{-1} = \mathcal{G}$が示された。最後に$f \in L^1(\mathbb{R}) \cap L^2(\mathbb{R})$のとき、切断$f_R := f\mathbf{1}_{[-R, R]}$および上と同様の軟化近似列$\varphi_{R, \delta} \in \mathcal{S}(\mathbb{R})$は$L^1(\mathbb{R})$と$L^2(\mathbb{R})$の双方で$f$へ近づくように選べる。任意の$\psi \in \mathcal{S}(\mathbb{R})$との対に対し、$f \in L^1(\mathbb{R})$と$\psi \in L^1(\mathbb{R}) \cap L^\infty(\mathbb{R})$ゆえ$(x, \xi) \mapsto \overline{f(x)}e(x\xi)\psi(\xi)$は$L^1(\mathbb{R}^2)$に属し、フビニの定理（[`[HunMT]`](../references/bibliography.md#bib-hunmt) 定理 5.21）と(2)より

$$
\int_{\mathbb{R}} \overline{\mathcal{F}f(\xi)}\,\psi(\xi)\,d\xi = \langle \mathcal{F}f, \psi\rangle_{L^2} = \langle f, \mathcal{F}_0^{-1}\psi\rangle_{L^2} = \int_{\mathbb{R}} \overline{\left(\int_{\mathbb{R}} f(x)e(-x\xi)\,dx\right)}\psi(\xi)\,d\xi
$$

となるため、$\psi$として任意区間の軟化指示関数をとること（次節の定理A.2と同型の議論）により$\mathcal{F}f(\xi) = \int_{\mathbb{R}} f(x)e(-x\xi)\,dx$ a.e.が従う。$\blacksquare$

なお$L^2(\mathbb{R})$には$(1 + \lvert x\rvert)^{-1}$のように$L^1(\mathbb{R})$に属さない関数も多く含まれる。そうした一般の$f \in L^2(\mathbb{R})$では、各点の積分$\int_{\mathbb{R}} f(x)e(-x\xi)\,dx$が絶対収束するとは限らないため、定理A.1の意味での$L^2$極限$\lim_{R \to \infty}\mathcal{F}(f\mathbf{1}_{[-R, R]})$として理解しなければならない。

---

<a id="sec-A-2"></a>
## §A.2 区分的連続関数から標準的シュワルツ超関数・ボレル測度への架け橋

::: prereq
### スティルチェス積分とアーベルの部分和分 | <!--ref:arithmetic-abel#def-2-5|第{n}章 定義 {n}.5-->[第2章 定義 2.5](./ch02-arithmetic-and-abel-summation.md#def-2-5)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-3|定理 {n}.3-->[定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->
階段関数$A(t)$に関する部分和分公式とスティルチェス積分記号$\int_{y+}^x f(t)\,dA(t)$の意味。

### コンパクト台軟化子による平滑化近似 | <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->
$C_c^\infty(\mathbb{R})$の近似単位元$\rho_\varepsilon$と畳み込みによる平滑化。

### シュワルツ超関数・ジャンプ微分公式と緩増加超関数 | <!--ref:distributions-weil#def-24-1|第{n}章 定義 {n}.1-->[第24章 定義 24.1](./ch24-distributions-and-weil-explicit-formula.md#def-24-1)<!--/ref-->・<!--ref:distributions-weil#thm-24-1|定理 {n}.1-->[定理 24.1](./ch24-distributions-and-weil-explicit-formula.md#thm-24-1)<!--/ref-->
テスト空間$\mathcal{D}(\mathbb{R})$、列連続性による超関数空間$\mathcal{D}'(\mathbb{R})$、および跳躍点での超関数微分公式。

### 緩増加超関数空間と非負ディリクレ級数・メリン積分の正値性 | <!--ref:distributions-weil#def-24-2|第{n}章 定義 {n}.2-->[第24章 定義 24.2](./ch24-distributions-and-weil-explicit-formula.md#def-24-2)<!--/ref-->・<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->
半ノルム$p_{m, k}$による$\mathcal{S}'(\mathbb{R})$の定義、および非負係数ディリクレ級数に対するランダウの定理。
:::

### $L^1_{\mathrm{loc}}(\mathbb{R})$の正則超関数と単射性定理

<!--ref:distributions-weil#def-24-1|第{n}章 定義 {n}.1-->[第24章 定義 24.1](./ch24-distributions-and-weil-explicit-formula.md#def-24-1)<!--/ref-->では、テスト関数空間$\mathcal{D}(\mathbb{R}) := C_c^\infty(\mathbb{R})$上に列収束$\varphi_j \xrightarrow{\mathcal{D}} \varphi$（ある共通の有界閉区間$[-R, R]$内にすべての$\operatorname{supp}\varphi_j$が収まり、各階導関数$\varphi_j^{(k)} \to \varphi^{(k)}$が一様収束する）を導入し、列連続な線形汎関数の全体を$\mathcal{D}'(\mathbb{R})$と定めた。ローラン・シュワルツの原著[`[Sch50]`](../references/bibliography.md#bib-sch50)で与えられる局所凸位相（LF位相）のもとでも、線形汎関数の連続性は列連続性と完全に一致するため、定義21.1は標準的なシュワルツ超関数の定義そのものである。

<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->では局所可積分性の仮定を簡明にするため$\mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$の関数だけを超関数に埋め込んだが、定義A.1で定めた一般の$f \in L^1_{\mathrm{loc}}(\mathbb{R})$に対しても、複素共役をとらない双線形ペアリング

$$
\langle T_f, \varphi\rangle := \int_{\mathbb{R}} f(x)\varphi(x)\,dx \qquad \bigl(\varphi \in \mathcal{D}(\mathbb{R})\bigr)
$$

によって**正則超関数**（regular distribution）$T_f \in \mathcal{D}'(\mathbb{R})$が定まる。ここで$L^2$内積と異なり$f$に複素共役を掛けないのは、写像$f \mapsto T_f$を$\mathbb{C}$-線形に保ち、かつ超関数微分$\langle T_f', \varphi\rangle := -\langle T_f, \varphi'\rangle$を部分積分の形のまま扱うためである<!--mn:mn-A-2-->。

::: margin mn-A-2 | 双線形と半双線形の規約 | を部分積分の形のまま扱うためである
$L^2$内積（第1変数反線形）に引っ張られて超関数のペアリングに共役を入れると、スカラー倍が反線形になり、実解析的な公式との符号や共役の整合が崩れます。本書の<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->および標準的な超関数論ではペアリング$\langle T, \varphi\rangle$を純粋に複素双線形にとります。
:::

同じ超関数を定める局所可積分関数がa.e.の意味でただ一つに決まることを示すため、前節の軟化子とルベーグ微分定理を組み合わせて次の基本定理を証明しよう。

<a id="thm-A-2"></a>
> **定理 A.2（$L^1_{\mathrm{loc}}(\mathbb{R}) \hookrightarrow \mathcal{D}'(\mathbb{R})$の連続性とa.e.単射性）**
> 1. 各$f \in L^1_{\mathrm{loc}}(\mathbb{R})$に対して$T_f \in \mathcal{D}'(\mathbb{R})$が定まり、$f_1 = f_2$ a.e.ならば$T_{f_1} = T_{f_2}$である。
> 2. 逆に、$f \in L^1_{\mathrm{loc}}(\mathbb{R})$がすべての$\varphi \in \mathcal{D}(\mathbb{R})$に対して$\langle T_f, \varphi\rangle = 0$を満たすならば、$f = 0$ a.e.である。

**証明.** **(1)** $f_1 = f_2$ a.e.なら零集合上の積分に依らず$\int_{\mathbb{R}} f_1\varphi\,dx = \int_{\mathbb{R}} f_2\varphi\,dx$ゆえ$T_f$は$L^1_{\mathrm{loc}}(\mathbb{R})$の同値類に対して良定義かつ線形である。$\varphi_j \xrightarrow{\mathcal{D}} \varphi$かつすべての$\operatorname{supp}\varphi_j \subseteq [-R, R]$とすると、$f \in L^1_{\mathrm{loc}}(\mathbb{R})$より$\int_{-R}^R \lvert f(x)\rvert\,dx < \infty$であるから、

$$
\lvert\langle T_f, \varphi_j - \varphi\rangle\rvert \le \sup_{x \in [-R, R]}\lvert\varphi_j(x) - \varphi(x)\rvert \int_{-R}^R \lvert f(x)\rvert\,dx \xrightarrow{j \to \infty} 0
$$

となり$T_f \in \mathcal{D}'(\mathbb{R})$を得る。

**(2)** すべての$\varphi \in \mathcal{D}(\mathbb{R})$で$\langle T_f, \varphi\rangle = 0$とする。任意の有界閉区間$[a, b]$（$a < b$）をとり、<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](./ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->の対称軟化子$\rho_\varepsilon \in C_c^\infty(\mathbb{R})$（$0 < \varepsilon < 1$、$\operatorname{supp}\rho_\varepsilon \subseteq [-\varepsilon, \varepsilon]$、$\rho_\varepsilon \ge 0$、$\int_{\mathbb{R}} \rho_\varepsilon\,dt = 1$）を用いて、指示関数$\mathbf{1}_{[a, b]}$の畳み込み

$$
\varphi_\varepsilon(x) := (\mathbf{1}_{[a, b]} \star \rho_\varepsilon)(x) = \int_a^b \rho_\varepsilon(x - t)\,dt
$$

を定義する。$\varphi_\varepsilon$は無限回微分可能で$\operatorname{supp}\varphi_\varepsilon \subseteq [a - 1, b + 1]$を満たすため$\varphi_\varepsilon \in \mathcal{D}(\mathbb{R})$であり、仮定から$\int_{\mathbb{R}} f(x)\varphi_\varepsilon(x)\,dx = 0$である。

しかも$0 \le \varphi_\varepsilon(x) \le \int_{\mathbb{R}}\rho_\varepsilon\,dt = 1$である上、$x \in (a, b)$では十分小さい$\varepsilon$で$[x - \varepsilon, x + \varepsilon] \subset [a, b]$となり$\varphi_\varepsilon(x) = 1$、$x \in \mathbb{R} \setminus [a, b]$では十分小さい$\varepsilon$で$[x - \varepsilon, x + \varepsilon] \cap [a, b] = \varnothing$となり$\varphi_\varepsilon(x) = 0$である。境界$\{a, b\}$は測度$0$ゆえ$f\varphi_\varepsilon \to f\mathbf{1}_{[a, b]}$ a.e.であり、可積分優関数$\lvert f\varphi_\varepsilon\rvert \le \lvert f\rvert\mathbf{1}_{[a - 1, b + 1]} \in L^1(\mathbb{R})$をもつため、優収束定理（[`[HunMT]`](../references/bibliography.md#bib-hunmt) 定理 4.24）により

$$
0 = \lim_{\varepsilon \to 0^+} \int_{\mathbb{R}} f(x)\varphi_\varepsilon(x)\,dx = \int_a^b f(x)\,dx
$$

がすべての有界区間$[a, b]$で成り立つ。ここで任意の整数$N \in \mathbb{N}$に対し切断$f_N := f\mathbf{1}_{[-N, N]} \in L^1(\mathbb{R})$をとると、開区間$(-N, N)$の点$x$では十分小さい$r > 0$で$[x - r, x + r] \subset (-N, N)$ゆえ$\frac{1}{2r}\int_{x - r}^{x + r} f_N(t)\,dt = 0$となる。テレンス・タオ[`[Tao11]`](../references/bibliography.md#bib-tao11)（定理 1.6.11）の1変数ルベーグ微分定理によれば、任意の$g \in L^1(\mathbb{R})$に対してa.e.の$x \in \mathbb{R}$で$\lim_{r \to 0^+}\frac{1}{2r}\int_{x - r}^{x + r} g(t)\,dt = g(x)$が成り立つから、$f_N = 0$ a.e. on $(-N, N)$であり、$N \in \mathbb{N}$の可算合併をとって$f = 0$ a.e. on $\mathbb{R}$を得る。$\blacksquare$

### 特異超関数と緩増加超関数$\mathcal{S}'(\mathbb{R})$の増大度条件

正則超関数は$\mathcal{D}'(\mathbb{R})$のほんの一部にすぎない。たとえばディラック超関数$\delta_0 \in \mathcal{D}'(\mathbb{R})$（$\langle \delta_0, \varphi\rangle := \varphi(0)$）がどのような$f \in L^1_{\mathrm{loc}}(\mathbb{R})$の正則超関数$T_f$とも一致しないことは、原点で値$1$をとり台が$[-1/k, 1/k]$へ縮むテスト関数$\varphi_k(x) := \psi(kx)$に優収束定理を適用すると$\langle T_f, \varphi_k\rangle \to 0 \ne 1 = \langle\delta_0, \varphi_k\rangle$となることから確かめられる（<!--ex:appendix#exr-A-2|問題 {n}.2-->[問題 A.2](../exercises/ex-appendix.md#exr-A-2)<!--/ex--> (1)）。このように$T_f$で書けない超関数を**特異超関数**と呼ぶ。

また、すべての$f \in L^1_{\mathrm{loc}}(\mathbb{R})$が<!--ref:distributions-weil#def-24-2|第{n}章 定義 {n}.2-->[第24章 定義 24.2](./ch24-distributions-and-weil-explicit-formula.md#def-24-2)<!--/ref-->の緩増加超関数空間$\mathcal{S}'(\mathbb{R})$に属するわけではないことにも注意が要る。$\mathcal{S}(\mathbb{R})$の元は無限遠で任意べきより速く減衰するものの指数関数よりは遅くしか減衰しない場合を含むため、たとえば$f(x) = e^x \in L^1_{\mathrm{loc}}(\mathbb{R})$は$\mathcal{D}'(\mathbb{R})$を定める一方で、半ノルム$p_{m, k}(\varphi) = \sup_{x \in \mathbb{R}} \lvert x^m \varphi^{(k)}(x)\rvert$の連続性を満たさず$\mathcal{S}'(\mathbb{R})$には入らない（<!--ref:distributions-weil#thm-24-2|第{n}章 定理 {n}.2-->[第24章 定理 24.2](./ch24-distributions-and-weil-explicit-formula.md#thm-24-2)<!--/ref-->で素数階段の指数変換$\psi(e^u) = O(e^u)$を直接$\mathcal{S}'(\mathbb{R})$へ載せられなかったのと同じ理由である）。

これに対し、ある非負整数$M \in \mathbb{Z}_{\ge 0}$が存在して

$$
C_M := \int_{\mathbb{R}} (1 + \lvert x\rvert)^{-M}\lvert f(x)\rvert\,dx < \infty
$$

を満たす可測関数$f$（たとえば多項式増大条件$\lvert f(x)\rvert \le A(1 + \lvert x\rvert)^k$を満たす$f \in L^1_{\mathrm{loc}}(\mathbb{R})$は$M = k + 2$でこれを満たす）であれば、二項展開$(1 + \lvert x\rvert)^M = \sum_{j=0}^M \binom{M}{j}\lvert x\rvert^j$より任意の$\varphi \in \mathcal{S}(\mathbb{R})$に対して

$$
\lvert\langle T_f, \varphi\rangle\rvert \le \int_{\mathbb{R}} \frac{\lvert f(x)\rvert}{(1 + \lvert x\rvert)^M} (1 + \lvert x\rvert)^M \lvert\varphi(x)\rvert\,dx \le C_M \sum_{j=0}^M \binom{M}{j} p_{j, 0}(\varphi)
$$

が成り立つため、$\langle T_f, \cdot\rangle$は$\mathcal{S}(\mathbb{R})$上に連続延長されて$T_f \in \mathcal{S}'(\mathbb{R})$となる。

### 離散ボレル測度・右連続階段と一点の質量

ここで本補遺冒頭の第一の問い「一点を変えても積分は変わらないのに、なぜ部分和分では一点の振る舞いが効いてくるのか」に答え、<!--ref:arithmetic-abel#def-2-5|第{n}章 定義 {n}.5-->[第2章 定義 2.5](./ch02-arithmetic-and-abel-summation.md#def-2-5)<!--/ref-->・<!--ref:arithmetic-abel#thm-2-3|定理 {n}.3-->[定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->および<!--ref:distributions-weil#thm-24-1|第{n}章 定理 {n}.1-->[第24章 定理 24.1](./ch24-distributions-and-weil-explicit-formula.md#thm-24-1)<!--/ref-->、<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->をボレル測度の言葉で結び直そう。

複素数列$\{a_n\}_{n=1}^\infty$に対して、形式和$\mu = \sum_{n=1}^\infty a_n \delta_n$を測度として扱うには、$a_n$の符号に応じて空間の範囲を正確に分ける必要がある。すべての$n \ge 1$で$a_n \ge 0$のときには、任意のボレル集合$E \in \mathcal{B}(\mathbb{R})$に対して$\mu(E) := \sum_{n \in E \cap \mathbb{N}} a_n \in [0, \infty]$と定めれば、任意のコンパクト集合$K \subset \mathbb{R}$上で$\mu(K) < \infty$となる**局所有限な正ボレル測度**が得られる。一方、メビウス関数$\mu(n)$や$\chi(n)\Lambda(n)$のような一般の複素数列では総変動$\sum_{n=1}^\infty \lvert a_n\rvert$が無限大になるため、**$\mathbb{R}$全体の有限複素測度として定めてはならない**。その代わりに、各コンパクト区間$K = [-R, R]$ごとに制限した有限複素ボレル測度$\mu_K(E) := \sum_{n \in E \cap K \cap \mathbb{N}} a_n$の整合的な族（局所ラドン測度、あるいはテスト関数$\varphi \in \mathcal{D}(\mathbb{R})$に$\sum_{n=1}^\infty a_n \varphi(n)$を対応させる0階超関数）として扱う。

この離散測度$\mu$と右連続な階段関数$A(t) := \sum_{1 \le n \le t} a_n$（$t \ge 0$、整数$n$で右から近づく極限$A(n+) = A(n)$に一致する）を比べよう。任意の$0 \le y < x$に対して、左端を除き右端を含めた半開区間$(y, x]$上の測度はちょうど

$$
\mu\bigl((y, x]\bigr) = \sum_{y < n \le x} a_n = A(x) - A(y)
$$

に等しく、任意の有界ボレル関数$f$に対するルベーグ＝スティルチェス積分は

$$
\int_{(y, x]} f(t)\,d\mu(t) = \sum_{y < n \le x} a_n f(n) = \int_{y+}^x f(t)\,dA(t) \tag{A.1}
$$

となる。半開区間$(y, x]$で左端$y$を除き右端$x$を含める理由は、$y, x \in \mathbb{N}$のとき境界の質量が変わるからである<!--mn:mn-A-3-->。もし閉区間$[y, x]$をとれば一点$\{y\}$の質量$\mu(\{y\}) = a_y = A(y) - A(y-)$が加わって和が$n = y$から始まり、逆に開区間$(y, x)$をとれば右端点$x$の質量$a_x f(x)$が落ちるためである。

::: margin mn-A-3 | 半開区間が選ばれる理由 | 境界の質量が変わるからである
右連続階段$A(t)$の跳躍点はちょうど整数点にあり、左端を除く半開区間$(y, x]$の測度だけが差$A(x) - A(y)$と厳密に一致します。したがって和分範囲$y < n \le x$は左開き・右閉じの半開区間と一対一に対応しています。
:::

これで最初の問いへの答えがはっきりする。関数$f$の値を整数の一点$n_0 \in (y, x] \cap \mathbb{N}$だけで$\Delta f(n_0)$だけ書き換えると、ルベーグ測度$m$では一点集合の測度が$m(\{n_0\}) = 0$ゆえ積分$\int_y^x f(t)\,dt$は微動だにしないのに対し、離散測度$\mu$では一点集合に質量$\mu(\{n_0\}) = a_{n_0}$が集中しているため、式$\text{(A.1)}$の積分は$a_{n_0}\Delta f(n_0)$だけ変化する。さらに古典的なリーマン＝スティルチェス和では$f$と$A$が同じ整数$n_0$で跳躍すると極限が存在しないが、式$\text{(A.1)}$の積分は有界ボレル関数$f$に対して一意に定まり、とくに$f \in C^1([y, x])$のときには定理24.1のジャンプ微分公式$(T_A)' = \sum_{n=1}^\infty a_n\delta_n$が定理2.3の部分和分を超関数微分の定義式へ直接結びつける（具体計算は<!--ex:appendix#exr-A-2|問題 {n}.2-->[問題 A.2](../exercises/ex-appendix.md#exr-A-2)<!--/ex--> (2)）。

同様の統合は<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->の正値性定理にも現れる。同章では非負数列$a_n \ge 0$のディリクレ級数$\sum_{n=1}^\infty a_n n^{-s}$（<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->）と、$x \ge x_0$で非負な関数$B(x) \ge 0$のメリン積分$\int_{x_0}^\infty B(x)x^{-s-1}\,dx$（<!--ref:landau-positivity#cor-42-1|系 {n}.1-->[系 42.1](./ch42-landau-positivity-and-oscillation.md#cor-42-1)<!--/ref-->）をそれぞれ別に扱ったが、前者は正測度$\nu_1 = \sum_{n=1}^\infty a_n \delta_n$、後者は連続密度をもつ正測度$d\nu_2(t) = B(t)t^{-1}\,dt$にほかならない。専門書では両者を$[1, \infty)$上の局所有限な正ボレル測度$\nu$のメリン＝スティルチェス積分$\int_{[1, \infty)} t^{-s}\,d\nu(t)$として統一し、前節のトネリの定理によって実軸上のテイラー展開と正値係数の項別積分を単一の枠組みで扱う（<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->のように区間$[1, X_0]$の有限部分と尾部$(X_0, \infty)$を切り分ける操作も、正測度$\nu$の可算加法性による区間分解に対応する）。

---

<a id="sec-A-3"></a>
## §A.3 曲線の滑らかな射影モデルからスキーム・エタールコホモロジーへの架け橋

::: prereq
### 有限体の拡大・既約多項式とフロベニウス軌道 | <!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->・<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref-->
位数$q^n$の有限体の構成・一意性と、$\mathbb{F}_q$上の既約多項式とフロベニウス軌道の対応。

### 二重被覆曲線の射影モデルと閉点オイラー積 | <!--ref:curve-models-zeta#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->・<!--ref:closed-points-euler-product#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->
二枚のチャートによる曲線モデル$C$の定義、および軌道分解$N_n = \sum_{d \mid n} d\,B_d$とオイラー積。

### 合同ゼータの有理性・関数等式とハッセ微分 | <!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->・<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->
超楕円曲線の分子多項式$P(u)$と関数等式、および$1$変数局所環の重複度とハッセ微分の対応。

### ステパノフ法による二重被覆曲線のリーマン予想 | <!--ref:stepanov#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](./ch41-stepanov-method-proof.md#thm-41-1)<!--/ref-->・<!--ref:stepanov#thm-41-2|定理 {n}.2-->[定理 41.2](./ch41-stepanov-method-proof.md#thm-41-2)<!--/ref-->
非分岐点の重複度評価と拡大体増幅による曲線版リーマン予想$\lvert\alpha_j\rvert = \sqrt{q}$の証明。
:::

### アフィンスキーム$\operatorname{Spec} R$と二枚の貼り合わせ・$d = 4$の無限遠特異点

<!--ch:curve-models-zeta..closed-points-euler-product-->[第36章](./ch36-curves-and-closed-points.md)〜[第37章](./ch37-rational-points-and-congruence-euler-product.md)<!--/ch-->では奇素数冪$q$上の無平方多項式$f \in \mathbb{F}_q[x]$（$\deg f = d \ge 1$）に対して二枚のアフィン座標チャート$U_0, U_\infty$を貼り合わせ、滑らかな射影曲線$C$を具体的な点の集合として定式化した。しかし一般の代数幾何学では、座標の値の組$(x, y) \in \mathbb{F}_{q^n}^2$だけを並べる代わりに、座標環の素イデアル全体を空間の点とする**スキーム**の言葉を用いる。

単位元をもつ可換環$R$に対し、$R$の素イデアル全体の集合を**素スペクトル**$\operatorname{Spec} R$と書く。各イデアル$I \subseteq R$に対して$V(I) := \{\mathfrak{p} \in \operatorname{Spec} R : I \subseteq \mathfrak{p}\}$を閉集合と定め（ザリスキ位相）、元$h \in R$に対し主開集合を$D(h) := \operatorname{Spec} R \setminus V((h)) = \{\mathfrak{p} \in \operatorname{Spec} R : h \notin \mathfrak{p}\}$とおく。$h$の冪を分母とする局所化環$R_h := \{r/h^k : r \in R,\ k \ge 0\}$上の環準同型$R \to R_h$は素イデアルの引き戻しにより$D(h) \cong \operatorname{Spec} R_h$という位相同型を誘導し、開集合$D(h)$上の正則関数の環を$\mathcal{O}_{\operatorname{Spec} R}(D(h)) := R_h$と定めることで空間と関数環の組$(\operatorname{Spec} R, \mathcal{O}_{\operatorname{Spec} R})$、すなわち**アフィンスキーム**が定まる。

これを<!--ref:curve-models-zeta#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->と<!--ref:curve-models-zeta#prop-36-1|命題 {n}.1-->[命題 36.1](./ch36-curves-and-closed-points.md#prop-36-1)<!--/ref-->へ適用しよう。$g := \lfloor(d - 1)/2\rfloor$、$m := g + 1$、$\widetilde{f}(w) := w^{2m}f(1/w) \in \mathbb{F}_q[w]$とおき、二つの座標環

$$
\begin{aligned}
R_0 &:= \mathbb{F}_q[x, y]/(y^2 - f(x)), \\
R_\infty &:= \mathbb{F}_q[w, z]/(z^2 - \widetilde{f}(w))
\end{aligned}
$$

から定まるアフィンスキーム$U_0 := \operatorname{Spec} R_0$、$U_\infty := \operatorname{Spec} R_\infty$をとる。$U_0$の主開集合$D_{U_0}(x) \cong \operatorname{Spec}(R_0)_x$と$U_\infty$の主開集合$D_{U_\infty}(w) \cong \operatorname{Spec}(R_\infty)_w$の間には、$w \mapsto x^{-1},\ z \mapsto y x^{-m}$で定まる$\mathbb{F}_q$-代数同型$\vartheta\colon (R_\infty)_w \xrightarrow{\sim} (R_0)_x$が存在する（関係式$z^2 - \widetilde{f}(w)$の像が$x^{-2m}(y^2 - f(x)) = 0$となるため良定義であり、逆写像は$x \mapsto w^{-1},\ y \mapsto z w^{-m}$である）。この貼り合わせによって、定義36.1の二枚チャート模型は$\mathbb{F}_q$上の$1$次元スキーム$C = U_0 \cup U_\infty$としてそのまま再現される。

なぜ単純に射影平面$\mathbb{P}^2_{\mathbb{F}_q}$内で斉次化して閉包をとるだけでは足りなかったのかを、$d = 4$の具体計算で確かめよう。$\mathbb{F}_q$上の$4$次式$f(x) = a_4 x^4 + a_3 x^3 + a_2 x^2 + a_1 x + a_0$（$a_4 \ne 0$）による曲線$y^2 = f(x)$を斉次座標$[X : Y : Z]$（$x = X/Z,\ y = Y/Z$）へそのまま埋め込むと、次数$4$の斉次多項式

$$
F(X, Y, Z) = Y^2 Z^2 - a_4 X^4 - a_3 X^3 Z - a_2 X^2 Z^2 - a_1 X Z^3 - a_0 Z^4 = 0
$$

を得る。無限遠直線$Z = 0$との交点は$a_4 X^4 = 0$より$[0 : 1 : 0]$の$1$点のみであり、そのまわりのアフィン座標$Y = 1$（$\tilde{x} := X/Y,\ \tilde{z} := Z/Y$）に書き直すと定義方程式は

$$
\widetilde{F}(\tilde{x}, \tilde{z}) = \tilde{z}^2 - a_4 \tilde{x}^4 - a_3 \tilde{x}^3 \tilde{z} - a_2 \tilde{x}^2 \tilde{z}^2 - a_1 \tilde{x}\tilde{z}^3 - a_0 \tilde{z}^4 = 0
$$

となる。原点$(\tilde{x}, \tilde{z}) = (0, 0)$では$\widetilde{F}$の全項の総次数が$2$以上ゆえ$\widetilde{F}(0, 0) = \frac{\partial \widetilde{F}}{\partial \tilde{x}}(0, 0) = \frac{\partial \widetilde{F}}{\partial \tilde{z}}(0, 0) = 0$となり、平面射影閉包の無限遠には特異点が現れる<!--mn:mn-A-4-->。これに対し$U_\infty$では$m = 2$として$z = y x^{-2}$の重み付き変換を行うことで$z^2 = a_4 + a_3 w + a_2 w^2 + a_1 w^3 + a_0 w^4$が得られ、$w = 0$上で$z^2 = a_4 \ne 0$ゆえ偏微分$2z \ne 0$となって特異点が解消され、さらに$\mathbb{F}_q$上に平方根$\pm\sqrt{a_4}$があるか否かで無限遠の$2$つの点の違いが見えてくる。

::: margin mn-A-4 | 重み付き貼り合わせの役割 | 平面射影閉包の無限遠には特異点が現れる
$d \ge 4$の曲線$y^2 = f(x)$では、$Y^2 Z^{d-2} = Z^d f(X/Z)$による平面$\mathbb{P}^2$への素朴な閉包は$[0 : 1 : 0]$で必ず特異点（しかも$d = 4$では$2$本の分枝が交わる特異点）を持ちます。重み付き貼り合わせ$z = y x^{-m}$は特異点解消（正規化）を与えています。
:::

### 有理点・閉点とフロベニウス軌道、局所環の一様化元とハッセ微分

では、こうして定めたスキーム$C$において「$\mathbb{F}_{q^n}$-有理点」と「閉点」は何を意味し、冒頭の第二の問い「有限体の一点は拡大しても一点なのか」にどう答えるだろうか。次の命題を証明しよう。

<a id="prop-A-1"></a>
> **命題 A.1（スキームの有理点と閉点のフロベニウス軌道分解）**
> $q$を奇素数冪、$C = U_0 \cup U_\infty$を上で構成した$\mathbb{F}_q$上のスキームとする。
>
> 1. **有理点と射の同一視**：任意の$n \in \mathbb{N}$に対し、$\mathbb{F}_q$-スキーム射の集合$\operatorname{Hom}_{\mathbb{F}_q}(\operatorname{Spec}\mathbb{F}_{q^n}, C)$は、<!--ref:curve-models-zeta#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->の有理点集合$C(\mathbb{F}_{q^n}) = C^{\mathrm{aff}}(\mathbb{F}_{q^n}) \sqcup C^\infty(\mathbb{F}_{q^n})$と自然に全単射である。
> 2. **閉点とフロベニウス軌道**：$C$の任意の閉点$P \in \lvert C\rvert$（座標環$R_i$の極大イデアル$\mathfrak{m}_P$に対応する$1$点閉集合）に対し、剰余体$\kappa(P) := R_i / \mathfrak{m}_P$は$\mathbb{F}_q$の有限次拡大体であり、その次数を$e := \deg(P) := [\kappa(P) : \mathbb{F}_q] \in \mathbb{N}$とおく。このとき$P$上に像をもつ$\mathbb{F}_{q^n}$-有理点（$\mathbb{F}_q$-代数準同型$\kappa(P) \hookrightarrow \mathbb{F}_{q^n}$）の個数は
>
>    $$
>    \#\operatorname{Hom}_{\mathbb{F}_q\text{-alg}}\bigl(\kappa(P), \mathbb{F}_{q^n}\bigr) = \begin{cases} e & (e \mid n), \\ 0 & (e \nmid n) \end{cases}
>    $$
>
>    であり、$e \mid n$のときこの$e$個の有理点は<!--ref:closed-points-euler-product#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref-->における長さ$e$の$\Phi_q$-軌道$1$組に一致する。

**証明.** **(1)** $\operatorname{Spec}\mathbb{F}_{q^n}$は一意の素イデアル$(0)$からなる$1$点集合ゆえ、$\mathbb{F}_q$-スキーム射$\operatorname{Spec}\mathbb{F}_{q^n} \to C$の像は$U_0$または$U_\infty$に含まれる。アフィンスキームへの射の集合$\operatorname{Hom}_{\mathbb{F}_q}(\operatorname{Spec}\mathbb{F}_{q^n}, \operatorname{Spec} R_i)$は環準同型の反変対応により$\mathbb{F}_q$-代数準同型集合$\operatorname{Hom}_{\mathbb{F}_q\text{-alg}}(R_i, \mathbb{F}_{q^n})$と全単射であり、$R_0$に対しては$(x, y)$の像$(a, b) \in \mathbb{F}_{q^n}^2$（$b^2 = f(a)$）の選択と、$R_\infty$に対しては$(w, z)$の像$(u, v) \in \mathbb{F}_{q^n}^2$（$v^2 = \widetilde{f}(u)$）の選択と一対一に対応する。

しかも重なり$D_{U_0}(x) \cap D_{U_\infty}(w)$上の射は$x \mapsto a \ne 0$かつ$w \mapsto u \ne 0$に対応し、貼り合わせ同型$\vartheta$により$(a, b)$と$(a^{-1}, b a^{-m})$が同一視されるため、貼り合わせた集合はちょうど定義36.1の$C(\mathbb{F}_{q^n}) = C^{\mathrm{aff}}(\mathbb{F}_{q^n}) \sqcup C^\infty(\mathbb{F}_{q^n})$に一致する。

**(2)** 極大イデアル$\mathfrak{m}_P \subset R_0$に対し$I_0 := \mathfrak{m}_P \cap \mathbb{F}_q[x]$をとる（$\mathfrak{m}_P \subset R_\infty$で$w \in \mathfrak{m}_P$なら、$R_\infty/(w) \cong \mathbb{F}_q[z]/(z^2 - \widetilde{f}(0))$は$2$次元$\mathbb{F}_q$-代数であり、$\kappa(P) = R_\infty/\mathfrak{m}_P$はこの環を極大イデアルで割った剰余体ゆえ、$z^2 - \widetilde{f}(0)$が分裂または重根をもつ場合の$1$次元を含め$\dim_{\mathbb{F}_q}\kappa(P) \le 2$）。もし$I_0 = (0)$と仮定すると、$x \notin \mathfrak{m}_P$ゆえ体$\kappa(P)$内で$\bar{x}$は逆元をもち、ある$A, B \in \mathbb{F}_q[x]$で$\bar{x}(A(\bar{x}) + B(\bar{x})\bar{y}) = 1$と書ける。

そこで$1 - \bar{x}A(\bar{x}) = \bar{x}B(\bar{x})\bar{y}$の両辺を$2$乗し、$\bar{y}^2 = f(\bar{x})$を用いると$(1 - xA(x))^2 - x^2 B(x)^2 f(x) \in \mathfrak{m}_P \cap \mathbb{F}_q[x] = (0)$が従う。$x = 0$を代入すれば$1 = 0$となって矛盾するから$I_0 \ne (0)$であり、$\mathbb{F}_q[x]/I_0$は$\kappa(P)$の部分整域かつ有限次元$\mathbb{F}_q$-空間ゆえ体となり、$I_0$は零でない既約多項式$h(x)$で生成されて$\dim_{\mathbb{F}_q}\kappa(P) \le 2\deg h < \infty$を得る。

したがって$\kappa(P)$は位数$q^e$（$e = [\kappa(P) : \mathbb{F}_q]$）の有限体である。任意の$\mathbb{F}_q$-代数準同型$\varphi\colon R_i \to \mathbb{F}_{q^n}$はその像が有限整域ゆえ体になり、$\ker\varphi$は極大イデアル$\mathfrak{m}_P$であって誘導される単射$\overline{\varphi}\colon \kappa(P) \hookrightarrow \mathbb{F}_{q^n}$をただ一つ定める。<!--ref:finite-fields#thm-33-1|第{n}章 定理 {n}.1-->[第33章 定理 33.1](./ch33-polynomial-rings-and-finite-fields.md#thm-33-1)<!--/ref-->により$\kappa(P) \cong \mathbb{F}_{q^e}$は$e$次既約多項式$H(T) \in \mathbb{F}_q[T]$の商環$\mathbb{F}_q[T]/(H(T))$に同型であるため、単射$\overline{\varphi}$の組は$\mathbb{F}_{q^n}$内における$H(T) = 0$の根の選択と一対一に対応する。<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref--> (3), (4)より$H(T)$の根は$e \mid n$のとき$\mathbb{F}_{q^n}$内にちょうど$e$個存在し、それらが$\mathrm{Frob}_q$の反復で移り合う$1$つの長さ$e$の軌道をなし、$e \nmid n$のときは$0$個である（$\varphi$を$R_i$の座標$(x, y)$または$(w, z)$で評価すれば、$\mathrm{Frob}_q$による置換が$\Phi_q$による座標の$q$乗に一致する）。$\blacksquare$

これで冒頭の第二の問いが氷解する。スキーム$C$上の$1$つの閉点$P$（次数$e \ge 2$）は、基礎体$\mathbb{F}_q$の上では有理点を持たない（$e \nmid 1$）にもかかわらず閉点として厳然と存在し、拡大体$\mathbb{F}_{q^e}$の上へ移ると$e$個の互いに共役な有理点へと分裂する。補題37.1で「長さ$e$のフロベニウス軌道$1$組を閉点と呼ぶ」と約束した理由は、まさにスキーム$C$上の$1$点$P$に台をもつ$\operatorname{Spec}\mathbb{F}_{q^n} \to C$の射を軌道ごとに束ねて数えていたからである。

<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->のハッセ微分についても、曲線への移行に伴う注意をここで明確にしておこう。<!--ref:hasse-derivatives#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-character-sums-and-hasse-derivatives.md#thm-39-2)<!--/ref-->では$1$変数関数体$K(X)$（$K = \overline{\mathbb{F}}_q$）における点$a \in K$の局所環$\mathcal{O}_a$を扱い、極大イデアル$\mathfrak{m}_a = (X - a)\mathcal{O}_a$が単一の生成元$X - a$で生成されるため、$X - a$に関するハッセ微分$D^{(k)}R(a) = 0$（$0 \le k < M$）がそのまま$\operatorname{ord}_a(R) \ge M$（すなわち$R \in \mathfrak{m}_a^M$）と同値になった。

では曲線$C_K\colon y^2 = f(x)$の点$P = (a, b)$の局所環$\mathcal{O}_{C_K, P} := (R_{0, K})_{\mathfrak{m}_P}$（極大イデアル$\mathfrak{m}_P = (x - a, y - b)\mathcal{O}_{C_K, P}$）ではどうなるだろうか。$b \ne 0$の非分岐点では$y + b \notin \mathfrak{m}_P$ゆえ$y + b \in \mathcal{O}_{C_K, P}^\times$であり、関係式$y^2 - b^2 = f(x) - f(a)$から$y - b = \frac{f(x) - f(a)}{y + b} \in (x - a)\mathcal{O}_{C_K, P}$となるため、$\mathfrak{m}_P = (x - a)\mathcal{O}_{C_K, P}$と生成され、$x - a$がそのまま局所座標（**一様化元**）になる（<!--ref:stepanov#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](./ch41-stepanov-method-proof.md#thm-41-1)<!--/ref-->が$f(x_0) \ne 0$の点に限定して$x$のハッセ微分を適用したのはこのためである）。

これに対し**分岐点**$b = 0$（$f(a) = 0$）では、$f$の無平方性から$f(x) = (x - a)u(x)$（$u(a) = f'(a) \ne 0$、よって$u(x) \in \mathcal{O}_{C_K, P}^\times$）と書けるため、

$$
x - a = u(x)^{-1} y^2 \in y^2 \mathcal{O}_{C_K, P} = \mathfrak{m}_P^2
$$

となる。すなわち分岐点では$\varpi_P := y$が極大イデアル$\mathfrak{m}_P = (y)\mathcal{O}_{C_K, P}$の生成元（一様化元）であって、$x - a$は付値$2$をもつため一様化元としては使うことができない<!--mn:mn-A-5-->。したがって一般の代数曲線上の任意の点$P$で零点の重複度（$\mathfrak{m}_P^M$への所属）を測るには、各点ごとに定まる一様化元$\varpi_P$に関する展開係数としてハッセ微分をとる必要がある。

::: margin mn-A-5 | 曲線上の局所座標 | 一様化元としては使うことができない
$y^2 = f(x)$の分岐点$y = 0$は$x$座標への射影の臨界点であり、曲線に沿った接線が垂直になるため$x - a$の付値が$2$に跳ね上がります。曲線の接線方向を正しく測る局所座標は$x - a$ではなく$y$自身です。
:::

### エタールコホモロジー・幾何フロベニウスと純性、$\mathbb{F}_5$上の具体例

最後に、曲線版リーマン予想が現代の代数幾何学でどのようなコホモロジー的定式化をもつかを整理し、本書が<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->〜<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で証明したことと一般論の境界をはっきりさせよう。

ビョルン・プーネンの教科書[`[Poo17]`](../references/bibliography.md#bib-poo17)（§7.4–7.5）およびジェームズ・ミルンの講義録[`[MilneEC13]`](../references/bibliography.md#bib-milneec13)（v2.21）の枠組みにおいて、$\mathbb{F}_q$上の滑らかな射影幾何学的既約曲線$C$（種数$g$）と$q$と素な素数$\ell \ne p = \operatorname{char}(\mathbb{F}_q)$をとる。代数閉包$\overline{\mathbb{F}}_q$への基底変換$C_{\overline{\mathbb{F}}_q} := C \times_{\operatorname{Spec}\mathbb{F}_q}\operatorname{Spec}\overline{\mathbb{F}}_q$に対し、[`[MilneEC13]`](../references/bibliography.md#bib-milneec13) §14 Proposition 14.2 は有限ねじれ係数$\mu_{\ell^r}$に対するエタールコホモロジーが$i = 0, 1, 2$で階数$1, 2g, 1$の自由加群（$i > 2$で$0$）を与えることを示しており、逆極限と$\otimes_{\mathbb{Z}_\ell}\mathbb{Q}_\ell$による標準的な$\ell$進移行によって$\mathbb{Q}_\ell$-ベクトル空間$H^i_{\mathrm{\acute{e}t}}(C_{\overline{\mathbb{F}}_q}, \mathbb{Q}_\ell)$の次元は$i = 0, 1, 2$でそれぞれ$1, 2g, 1$（$i > 2$で$0$）となる。

ここでフロベニウス作用の向きには厳格な区別が必要である。基礎体$\mathbb{F}_q$上のスキーム$C$に対して構造層を$q$乗する相対フロベニウス射$F_{C/\mathbb{F}_q}\colon C \to C$を$\overline{\mathbb{F}}_q$へ基底変換して得られる$\overline{\mathbb{F}}_q$-射$F := F_{C/\mathbb{F}_q} \times_{\mathbb{F}_q} \operatorname{id}_{\overline{\mathbb{F}}_q}\colon C_{\overline{\mathbb{F}}_q} \to C_{\overline{\mathbb{F}}_q}$をとる（アフィン座標を$(x, y) \mapsto (x^q, y^q)$と移すが、$\overline{\mathbb{F}}_q$の係数自体は$q$乗しない点で、係数まで$q$乗する$C_{\overline{\mathbb{F}}_q}$の絶対フロベニウスの反復とは異なる）。この射$F$の引き戻し$F^*$が$H^i_{\mathrm{\acute{e}t}}(C_{\overline{\mathbb{F}}_q}, \mathbb{Q}_\ell)$上の**幾何フロベニウス**（geometric Frobenius）作用である。

The Stacks Project[`[StacksFrob]`](../references/bibliography.md#bib-stacksfrob)（§64.3 Tag 03SL、定義 64.3.4・64.3.8および定理 64.3.9）が有限係数層に対して確立している通り、エタールコホモロジー上では$\overline{\mathbb{F}}_q$に$a \mapsto a^q$として働く算術フロベニウスのガロア作用が引き戻しと互いに逆の関係になる<!--mn:mn-A-6-->。この規約は$\ell$進コホモロジーでもそのまま保たれる。

::: margin mn-A-6 | フロベニウスの引き戻しの向き | 引き戻しと互いに逆の関係になる
$C_{\overline{\mathbb{F}}_q}$上の絶対フロベニウスは基底変換前の空間全体で自明な引き戻しを誘導するため、基礎体の$q$乗写像を延ばした幾何フロベニウス$F^*$とガロア群の算術フロベニウスが互いに逆元として釣り合います。
:::

[`[MilneEC13]`](../references/bibliography.md#bib-milneec13) §27 Proposition 27.3・Lemma 27.5・Theorem 27.6 のレフシェッツのトレース公式によれば、$F^*$は$H^0$に$1$倍、$H^2$に$q$倍として作用し、$H^1$上の固有値を$\alpha_1, \dots, \alpha_{2g}$と記すとき、任意の$n \in \mathbb{N}$に対して

$$
N_n = \#C(\mathbb{F}_{q^n}) = \sum_{i=0}^2 (-1)^i \operatorname{Tr}\bigl((F^*)^n \mid H^i_{\mathrm{\acute{e}t}}(C_{\overline{\mathbb{F}}_q}, \mathbb{Q}_\ell)\bigr) = 1 - \operatorname{Tr}\bigl((F^*)^n \mid H^1_{\mathrm{\acute{e}t}}(C_{\overline{\mathbb{F}}_q}, \mathbb{Q}_\ell)\bigr) + q^n \tag{A.2}
$$

および合同ゼータ関数の行列式表示

$$
Z(C, u) = \frac{\det\!\left(1 - u F^* \mid H^1_{\mathrm{\acute{e}t}}(C_{\overline{\mathbb{F}}_q}, \mathbb{Q}_\ell)\right)}{(1 - u)(1 - qu)}
$$

が得られる。ここで本質的に切り分けておくべきは、**トレース公式と純性の違い**である。トレース公式とポアンカレ双対性が与えるのは合同ゼータ関数$Z(C, u)$の有理性と関数等式までであり、固有値$\alpha_1, \dots, \alpha_{2g}$（$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u)$の逆根）が代数的整数であって、しかも**すべての複素埋め込みのもとで複素絶対値$\lvert\alpha_j\rvert = q^{1/2}$をもつ**という主張（**純性**）はトレース公式だけからは出ない。

本書の<!--ch:congruence-zeta-->[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->・<!--ch:stepanov-->[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->（<!--ref:stepanov#thm-41-2|定理 {n}.2-->[定理 41.2](./ch41-stepanov-method-proof.md#thm-41-2)<!--/ref-->）で与えた証明は、奇標数の二重被覆曲線$y^2 = f(x)$という具体的な族に対し、プーネン[`[Poo06]`](../references/bibliography.md#bib-poo06)とハンセン＝スティヒテノス[`[Han96]`](../references/bibliography.md#bib-han96)の議論に基づく有理性・関数等式とステパノフの補助多項式法を組み合わせて純性を導いたものであった。これに対し、アンドレ・ヴェイユによる一般曲線での原証明（[`[Weil1949]`](../references/bibliography.md#bib-weil1949)、[`[Poo17]`](../references/bibliography.md#bib-poo17) §7.5.1）は直積曲面$C \times C$上の交点理論を用いて任意の滑らかな射影曲線を扱い、さらにピエール・ドリーニュの1974年の定理（[`[Del74]`](../references/bibliography.md#bib-del74) Theorem (1.6)、[`[Poo17]`](../references/bibliography.md#bib-poo17) Theorem 7.4.1）は**任意次元の滑らかな射影多様体**$X/\mathbb{F}_q$において$H^i_{\mathrm{\acute{e}t}}(X_{\overline{\mathbb{F}}_q}, \mathbb{Q}_\ell)$上の$F^*$の全固有値の複素絶対値が$q^{i/2}$となる純性を確立した。

$\mathbb{F}_5$上の曲線$C\colon y^2 = 2x^4 + 1$（$d = 4,\ g = 1,\ m = 2$）で具体的に確かめよう。$\mathbb{F}_5^\times$の平方元は$\{1, 4\}$であり最高次係数$2$は非平方元ゆえ、無限遠チャート$w = 0, z^2 = 2$には$\mathbb{F}_5$-有理点がなく$N_1^\infty = 0$である。アフィン部分でも$x \in \mathbb{F}_5^\times$では$x^4 = 1$から$2x^4 + 1 = 3 \notin \{1, 4\}$で解がなく、$x = 0$の$y = \pm 1$のみが残り$N_1 = 2$となる。

これを<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->（$S_1 = q + 1 - N_1 = 6 - 2 = 4$）へ代入すると$H^1$の特性多項式の反転は$P(u) = 1 - 4u + 5u^2$となり、その逆根は$\alpha_{1, 2} = 2 \pm i$（$\lvert 2 \pm i\rvert = \sqrt{5}$）と求まる。したがって式$\text{(A.2)}$を$n = 2$で用いれば

$$
N_2 = 1 - \bigl((2 + i)^2 + (2 - i)^2\bigr) + 25 = 1 - (3 + 4i + 3 - 4i) + 25 = 20
$$

が得られ、命題A.1(2)の軌道数え上げ公式$N_2 = B_1 + 2B_2$（$B_1 = N_1 = 2$）から次数$2$の閉点の総数は$B_2 = (20 - 2)/2 = 9$個となる（うち$1$個が無限遠$w = 0, z^2 = 2$の次数$2$閉点であり、残り$8$個がアフィン閉点である；$\mathbb{F}_{25}$上の直接計数による検算は<!--ex:appendix#exr-A-3|問題 {n}.3-->[問題 A.3](../exercises/ex-appendix.md#exr-A-3)<!--/ex-->で行う）。

---

<a id="sec-A-4"></a>
## §A.4 イデアルと有限集合$X_K$からイデール・アデール保型表現への架け橋

::: prereq
### 素イデアル一意分解とCM体の内在的複素共役 | <!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-55-1|第{n}章 命題 {n}.1-->[第55章 命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->
整数環$\mathcal{O}_K$の素イデアル分解と絶対ノルム、およびCM体の最大総実部分体$F = E^+$と共役$\tau_E$。

### ヘッケ量指標・ガウス整数上の例とヘッケ$L$関数 | <!--ref:hecke-l-functions#def-57-1|第{n}章 定義 {n}.1-->[第57章 定義 57.1](./ch57-hecke-characters-and-l-functions.md#def-57-1)<!--/ref-->・<!--ref:hecke-l-functions#prop-57-1|命題 {n}.1-->[命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->
原始ユニタリ・ヘッケ指標の無限型と導手、および$\mathbb{Q}(i)$の無限型$4$の例における値計算。

### 古典的モジュラー形式と総正定値エルミート空間 | <!--ref:modular-forms-theta#def-59-2|第{n}章 定義 {n}.2-->[第59章 定義 59.2](./ch59-lattice-theta-and-modular-forms.md#def-59-2)<!--/ref-->・<!--ref:hermitian-lattices#def-62-1|第{n}章 定義 {n}.1-->[第62章 定義 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-1)<!--/ref-->
上半平面$\mathbb{H}$上の重さ$k$のモジュラー形式、および総正定値エルミート形式のユニタリ群$\mathrm{U}(V, h)$。

### 総定値ユニタリ群上の代数的保型形式と有限分解 | <!--ref:algebraic-automorphic-forms#def-64-2|第{n}章 定義 {n}.2-->[第64章 定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-64-2|定理 {n}.2-->[定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->
重み表現$(\rho, W)$とレベル$K$の保型形式空間$M(K, W)$、および二重剰余類上の分解$M(K, W) \cong \bigoplus_{x \in X_K} W^{\Gamma_x}$。

### エルミート格子のテータ生成関数と代数的テータリフト | <!--ref:mass-inner-product-theta#thm-65-2|第{n}章 定理 {n}.2-->[第65章 定理 65.2](./ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref-->・<!--ref:theta-kernels-seesaw#def-70-1|第{n}章 定義 {n}.1-->[第70章 定義 70.1](./ch70-theta-kernels-and-seesaw-duality.md#def-70-1)<!--/ref-->
有限集合$X_K$に値をもつテータ生成関数と古典的モジュラー形式への射影、および重み付き有限モデル。
:::

### 数体の素点・正規化絶対値とアデール・イデールの制限直積位相

<!--ch:hecke-l-functions-->[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->ではイデアルの上でヘッケ量指標を定義し、<!--ch:algebraic-automorphic-forms-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->では整基底による$\mathbb{Q}_p^R$の上で有限アデール群を構成した。これらを数体のすべての素点を対等に扱う標準的なアデール・イデール理論へ架橋しよう。

ローラン・ポーリンの講義録[`[Paulin]`](../references/bibliography.md#bib-paulin)（§10.1）に従い、拡大次数$m := [K : \mathbb{Q}] = r_1 + 2r_2$の代数体$K$に対して、その**素点**（place）の集合を次の2種類に分けて定める。

1. **有限素点$v = \mathfrak{p}$**：整数環$\mathcal{O}_K$の非零素イデアル$\mathfrak{p}$に対し、剰余位数$q_{\mathfrak{p}} := \mathrm{N}(\mathfrak{p}) = \#(\mathcal{O}_K/\mathfrak{p})$と$\mathfrak{p}$-進付値$\operatorname{ord}_{\mathfrak{p}}(x) \in \mathbb{Z}$（<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->の素イデアル分解指数）により、正規化絶対値を$\lvert x\rvert_{\mathfrak{p}} := q_{\mathfrak{p}}^{-\operatorname{ord}_{\mathfrak{p}}(x)}$（$\lvert 0\rvert_{\mathfrak{p}} := 0$）と定める。距離$d_{\mathfrak{p}}(x, y) := \lvert x - y\rvert_{\mathfrak{p}}$による$K$の完備化を$K_{\mathfrak{p}}$、その整数環を$\mathcal{O}_{\mathfrak{p}} := \{x \in K_{\mathfrak{p}} : \lvert x\rvert_{\mathfrak{p}} \le 1\}$、極大イデアルを$\mathfrak{p}\mathcal{O}_{\mathfrak{p}} = \varpi_{\mathfrak{p}}\mathcal{O}_{\mathfrak{p}}$（$\varpi_{\mathfrak{p}}$は$\operatorname{ord}_{\mathfrak{p}}(\varpi_{\mathfrak{p}}) = 1$の素元）、単元群を$\mathcal{O}_{\mathfrak{p}}^\times := \{x \in K_{\mathfrak{p}} : \lvert x\rvert_{\mathfrak{p}} = 1\}$とおく。
2. **無限素点$v \mid \infty$**：$r_1$個の実埋め込み$\sigma_v\colon K \hookrightarrow \mathbb{R}$には完備化$K_v \cong \mathbb{R}$と正規化絶対値$\lvert x\rvert_v := \lvert\sigma_v(x)\rvert_{\mathbb{R}}$を対応させる。また$r_2$組の共役な非実複素埋め込み$\{\tau_w, \overline{\tau}_w\}$には、**通常のユークリッド距離$\lvert z_1 - z_2\rvert_{\mathbb{C}}$による完備化**$K_w \cong \mathbb{C}$を与え、その一方、正規化絶対値は通常の絶対値の二乗$\lvert x\rvert_w := \lvert\tau_w(x)\rvert_{\mathbb{C}}^2 = \tau_w(x)\overline{\tau_w(x)}$と定める。

複素素点で完備化に使う距離（$\lvert\cdot\rvert_{\mathbb{C}}$）と正規化絶対値（$\lvert\cdot\rvert_{\mathbb{C}}^2$）を分ける理由は2つある。二乗$\lvert\cdot\rvert_{\mathbb{C}}^2$は三角不等式を満たさない（因子$2$を伴う$\lvert z + w\rvert_{\mathbb{C}}^2 \le 2\lvert z\rvert_{\mathbb{C}}^2 + 2\lvert w\rvert_{\mathbb{C}}^2$しか成り立たない）ため位相と完備化には通常の距離を使う必要がある一方、絶対値の平方を正規化付値に採用する<!--mn:mn-A-7-->ことで共役2本分の埋め込みと$\mathbb{C} \cong \mathbb{R}^2$の面積倍率を正しく捉え、すべての$\alpha \in K^\times$に対する**積公式**$\prod_v \lvert\alpha\rvert_v = 1$（<!--ex:appendix#exr-A-4|問題 {n}.4-->[問題 A.4](../exercises/ex-appendix.md#exr-A-4)<!--/ex--> (1)）が成り立つ。

::: margin mn-A-7 | 複素素点の正規化規約 | 絶対値の平方を正規化付値に採用する
実素点のハール測度$dx$はスカラー倍$x \mapsto ax$で$\lvert a\rvert_{\mathbb{R}}$倍され、複素素点のハール測度$d\operatorname{Re}(z)\,d\operatorname{Im}(z)$は$z \mapsto az$で$\lvert a\rvert_{\mathbb{C}}^2$倍されます。測度倍率と付値を一致させるため、複素素点では$\lvert a\rvert_w = \lvert a\rvert_{\mathbb{C}}^2$をとります。
:::

全素点を束ねるための制限直積とその位相を定義しよう。

<a id="def-A-2"></a>
> **定義 A.2（アデール環$\mathbb{A}_K$・イデール群$\mathbb{A}_K^\times$・主イデールとイデアル写像）**
> 1. **アデール環$\mathbb{A}_K$**
>    直積$\prod_v K_v$の部分集合で、有限個を除くすべての有限素点$v = \mathfrak{p}$において$x_{\mathfrak{p}} \in \mathcal{O}_{\mathfrak{p}}$を満たす元$(x_v)_v$の全体を$K$の**アデール環**$\mathbb{A}_K := \prod^{\prime}_v (K_v, \mathcal{O}_v) = \mathbb{A}_{K, \infty} \times \mathbb{A}_{K, f}$と定める（$\mathbb{A}_{K, \infty} := \prod_{v \mid \infty} K_v \cong \mathbb{R}^{r_1} \times \mathbb{C}^{r_2}$、$\mathbb{A}_{K, f} := \prod^{\prime}_{\mathfrak{p}}(K_{\mathfrak{p}}, \mathcal{O}_{\mathfrak{p}})$）。無限素点すべてを含む任意の有限素点集合$S$と開集合$U_v \subseteq K_v$（$v \in S$）に対し$\prod_{v \in S} U_v \times \prod_{v \notin S} \mathcal{O}_v$を開基とすることで、$\mathbb{A}_K$は局所コンパクト位相環になる。
>
> 2. **イデール群$\mathbb{A}_K^\times$とイデール位相**
>    $\mathbb{A}_K$の乗法的可逆元全体の群、すなわち各素点で$x_v \in K_v^\times$かつ有限個を除くすべての有限素点$\mathfrak{p}$で$x_{\mathfrak{p}} \in \mathcal{O}_{\mathfrak{p}}^\times$（$x_{\mathfrak{p}}$と$x_{\mathfrak{p}}^{-1}$の双方が整）を満たす元$(x_v)_v$の全体を$K$の**イデール群**$\mathbb{A}_K^\times := \prod^{\prime}_v (K_v^\times, \mathcal{O}_v^\times)$という。位相としては、$\prod_{v \in S} V_v \times \prod_{v \notin S} \mathcal{O}_v^\times$（$V_v \subseteq K_v^\times$は開集合）を開基とする制限直積位相（埋め込み$x \mapsto (x, x^{-1}) \in \mathbb{A}_K \times \mathbb{A}_K$の誘導位相に一致）を入れる。
>
> 3. **主イデールと有限イデールのイデアル写像**
>    対角埋め込み$K^\times \hookrightarrow \mathbb{A}_K^\times$（$\alpha \mapsto (\alpha)_v$）の像を**主イデール**、商群$C_K := \mathbb{A}_K^\times / K^\times$を**イデール類群**という。また有限イデール群$\mathbb{A}_{K, f}^\times := \prod^{\prime}_{\mathfrak{p}}(K_{\mathfrak{p}}^\times, \mathcal{O}_{\mathfrak{p}}^\times)$から$K$の分数イデアル群$J_K$への全射群準同型（**イデアル写像**）を
>
>    $$
>    \operatorname{id}_K\colon \mathbb{A}_{K, f}^\times \twoheadrightarrow J_K, \qquad (x_{\mathfrak{p}})_{\mathfrak{p}} \longmapsto \prod_{\mathfrak{p}} \mathfrak{p}^{\operatorname{ord}_{\mathfrak{p}}(x_{\mathfrak{p}})}
>    $$
>
>    で定めると（ほとんどすべての$\mathfrak{p}$で$\operatorname{ord}_{\mathfrak{p}}(x_{\mathfrak{p}}) = 0$ゆえ有限積）、その核はコンパクト単元群$\widehat{\mathcal{O}}_K^\times := \prod_{\mathfrak{p}} \mathcal{O}_{\mathfrak{p}}^\times$に一致する。

イデール群$\mathbb{A}_K^\times$にアデール環$\mathbb{A}_K$からの部分空間位相をそのまま入れると、たとえば有理数体$\mathbb{Q}$の素数列$p_k$に対して$p_k$成分だけ$p_k$・他は$1$とした列が$\mathbb{A}_{\mathbb{Q}}$では単位元$1$へ収束する一方、その逆元列は$p_k$成分が$p_k^{-1} \notin \mathbb{Z}_{p_k}$となって$1$へ収束せず、群の逆元写像が連続にならない（<!--ex:appendix#exr-A-4|問題 {n}.4-->[問題 A.4](../exercises/ex-appendix.md#exr-A-4)<!--/ex--> (1)）。連続な群演算を保つため逆元側も同時に見る<!--mn:mn-A-8-->制限直積位相を入れる点に注意が要る。

::: margin mn-A-8 | イデール群の位相 | 連続な群演算を保つため逆元側も同時に見る
イデール群の開基$\prod_{v \in S} V_v \times \prod_{v \notin S} \mathcal{O}_v^\times$は$\mathbb{A}_K$の相対位相より真に細かく、写像$x \mapsto (x, x^{-1})$による$\mathbb{A}_K \times \mathbb{A}_K$の閉部分集合としての相対位相に一致します。これにより$\mathbb{A}_K^\times$が局所コンパクト位相群になります。
:::

### ヘッケ量指標からイデール類群指標へ——符号の向きとガウス整数の検算

定義A.2の言葉を用いると、<!--ref:hecke-l-functions#def-57-1|第{n}章 定義 {n}.1-->[第57章 定義 57.1](./ch57-hecke-characters-and-l-functions.md#def-57-1)<!--/ref-->の原始ユニタリ・ヘッケ量指標$\psi_{\mathrm{H}}^*$がイデール類群の連続ユニタリ指標$\chi = \prod_v \chi_v\colon \mathbb{A}_K^\times / K^\times \to S^1$と完全に一致する仕組みと符号の向きが明らかになる。ここでは[`[Paulin]`](../references/bibliography.md#bib-paulin)（§10.1・§10.7）およびデヴィッド・ローリックの講義録[`[Rohr]`](../references/bibliography.md#bib-rohr)（Lecture 1 式 (1.10)、Lecture 2 式 (2.14) と Proposition 2.1）に沿って対応関係を確かめよう。

連続性から、$\chi$の制限$\chi|_{\widehat{\mathcal{O}}_K^\times}$の核は開集合$1 \in \prod_{\mathfrak{p} \in S_0}(1 + \mathfrak{p}^{c_{\mathfrak{p}}}\mathcal{O}_{\mathfrak{p}}) \times \prod_{\mathfrak{p} \notin S_0}\mathcal{O}_{\mathfrak{p}}^\times$（$S_0$は有限集合）を含む。したがって有限個の**分岐**素イデアル$\mathfrak{p} \in S_0$を除くすべての$\mathfrak{p}$で$\chi_{\mathfrak{p}}|_{\mathcal{O}_{\mathfrak{p}}^\times} = 1$（**未分岐**）となり、各$\mathfrak{p}$での極小指数$c_{\mathfrak{p}} \ge 0$から導手$\mathfrak{f}_\chi := \prod_{\mathfrak{p}} \mathfrak{p}^{c_{\mathfrak{p}}}$が定まる。

未分岐な素イデアル$\mathfrak{p} \nmid \mathfrak{f}_\chi$では、任意の局所素元$\varpi_{\mathfrak{p}}$を取り替えても差が$\mathcal{O}_{\mathfrak{p}}^\times$に入るため$\chi_{\mathfrak{p}}(\varpi_{\mathfrak{p}})$の値は素元の選び方に依らない。そこで[`[Rohr]`](../references/bibliography.md#bib-rohr) Lecture 2 式 (2.14) および Proposition 2.1 の対応

$$
\chi_{\mathfrak{p}}(\varpi_{\mathfrak{p}}) = \psi_{\mathrm{H}}^*(\mathfrak{p}) \qquad (\mathfrak{p} \nmid \mathfrak{f}_\chi) \tag{A.3}
$$

によって未分岐成分と素イデアル上の値が直結し、イデアル写像$\operatorname{id}_K$を通じて$\mathfrak{f}_\chi$と互いに素な分数イデアル全体への乗法的拡張が定まる。

では無限成分$\chi_\infty$は定義57.1の無限型指標$\psi_\infty$とどう関係するだろうか。$\mathfrak{f}_\chi$と互いに素で$\alpha \equiv 1 \pmod*{\mathfrak{f}_\chi}$を満たす$\alpha \in K^\times$をとると、分岐する各$\mathfrak{p} \mid \mathfrak{f}_\chi$では局所的に$\alpha \in 1 + \mathfrak{p}^{c_{\mathfrak{p}}}\mathcal{O}_{\mathfrak{p}} \subseteq \ker\chi_{\mathfrak{p}}$ゆえ$\chi_{\mathfrak{p}}(\alpha) = 1$となり、未分岐な$\mathfrak{p} \nmid \mathfrak{f}_\chi$では$\chi_{\mathfrak{p}}(\alpha) = \psi_{\mathrm{H}}^*(\mathfrak{p})^{\operatorname{ord}_{\mathfrak{p}}(\alpha)}$となる。すると**主イデール上の自明性**$\chi(\alpha) = 1$が

$$
1 = \chi(\alpha) = \chi_\infty(\alpha) \prod_{\mathfrak{p} \nmid \mathfrak{f}_\chi} \psi_{\mathrm{H}}^*(\mathfrak{p})^{\operatorname{ord}_{\mathfrak{p}}(\alpha)} = \chi_\infty(\alpha)\,\psi_{\mathrm{H}}^*(\alpha\mathcal{O}_K)
$$

を課すため、定義57.1の$\psi_{\mathrm{H}}^*(\alpha\mathcal{O}_K) = \psi_\infty(\alpha)$に合わせると無限素点では逆数として現れる<!--mn:mn-A-9-->。すなわち、[`[Rohr]`](../references/bibliography.md#bib-rohr) Lecture 1 式 (1.10) が明示している通り$\chi_\infty = \psi_\infty^{-1}$であり、さらに単元$u \in \mathcal{O}_K^\times$に対する整合条件（$(u\mathcal{O}_K) = \mathcal{O}_K$が変わらないこと）も主イデール$u \in K^\times$上の条件$1 = \chi(u) = \chi_\infty(u)\prod_{\mathfrak{p} \mid \mathfrak{f}_\chi}\chi_{\mathfrak{p}}(u)$へ一本化される。こうしてジョン・テイトの学位論文[`[Tat1950]`](../references/bibliography.md#bib-tat1950)のアデール調和解析がヘッケの$L$関数を統一的に扱い、<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->を介した<!--ref:epilogue#thm-90-1|{label} 定理 {n}.1-->[終章 定理 90.1](./ch90-beyond-riemann-hypothesis.md#thm-90-1)<!--/ref-->におけるデデキントゼータの二定式化の照合へもつながっていく。

::: margin mn-A-9 | 無限成分の符号の向き | 無限素点では逆数として現れる
イデール類群上の指標$\chi$で「主イデール$\alpha$を掛けると積が$1$になる」という条件を課すと、$\psi_{\mathrm{H}}^*(\alpha\mathcal{O}_K) = \psi_\infty(\alpha)$を満たすには$\chi_{\mathfrak{p}}(\varpi_{\mathfrak{p}}) = \psi_{\mathrm{H}}^*(\mathfrak{p})$と組にして$\chi_\infty = \psi_\infty^{-1}$と置く必要があります。
:::

これを<!--ref:hecke-l-functions#prop-57-1|第{n}章 命題 {n}.1-->[第57章 命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->のガウス整数$K = \mathbb{Q}(i)$（導手$(1)$、無限型$4$、$\psi_\infty(\alpha) = (\alpha/\lvert\alpha\rvert)^4$）の例で検算しよう。式$\text{(A.3)}$と上の逆数則から、対応するイデール類群指標$\chi$は全有限素点で未分岐、$\chi_\infty(z) = (z/\lvert z\rvert)^{-4}$である。

素元$\alpha = 2 + i$（素イデアル$\mathfrak{p}_5 = (2 + i)$、$\lvert 2 + i\rvert = \sqrt{5}$）に対して**局所素元イデール**$x_{\mathrm{loc}} := (1, \dots, 2 + i, \dots, 1)$（$\mathfrak{p}_5$成分のみ$2 + i$で他の全素点成分は$1$）と**主イデール**$\alpha_{\mathrm{prin}} := (2 + i, 2 + i, \dots)$の値を比べると、両者の違いが明瞭に分かる。前者では$\mathfrak{p}_5$成分だけが効くため

$$
\chi(x_{\mathrm{loc}}) = \chi_{\mathfrak{p}_5}(2 + i) = \psi_{\mathrm{H}}(\mathfrak{p}_5) = \left(\frac{2 + i}{\sqrt{5}}\right)^4 = \frac{(3 + 4i)^2}{25} = \frac{-7 + 24i}{25} \ne 1
$$

であるのに対し、後者では$\mathfrak{p}_5$以外のすべての有限素点$\mathfrak{q}$で$2 + i \in \mathcal{O}_{\mathfrak{q}}^\times$ゆえ$\chi_{\mathfrak{q}}(2 + i) = 1$となり、無限成分$\chi_\infty(2 + i) = \frac{-7 - 24i}{25}$が掛かる結果、

$$
\chi(\alpha_{\mathrm{prin}}) = \chi_\infty(2 + i)\,\chi_{\mathfrak{p}_5}(2 + i) = \frac{-7 - 24i}{25}\cdot\frac{-7 + 24i}{25} = \frac{49 + 576}{625} = 1
$$

となって主イデールの自明性が回復される（単元$u \in \{\pm 1, \pm i\}$でも$\chi_\infty(u) = u^{-4} = 1$である）。

### テンソル積$E \otimes_{\mathbb{Q}} \mathbb{Q}_p$と総定値ユニタリ群のアデール保型形式・保型表現

最後に<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->の総定値ユニタリ群上の代数的保型形式を、アデール群$G(\mathbb{A}_F)$上の標準的な表現論へ接続しよう。まず<!--ref:algebraic-automorphic-forms#sec-64-1|第{n}章 §{n}.1-->[第64章 §64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-1)<!--/ref-->で整基底$\mathcal{U} = (u_1, \dots, u_R)$を用いて作った局所空間$V_p = \mathbb{Q}_p^R$は基底に依らないテンソル積$V \otimes_{\mathbb{Q}} \mathbb{Q}_p$の座標表示であり、同様に整数環の整基底から定めた$\mathbb{Q}_p$-代数$E_p$は$E \otimes_{\mathbb{Q}} \mathbb{Q}_p$に一致する。アンドリュー・サザーランドの講義録[`[Sut17]`](../references/bibliography.md#bib-sut17)（Lecture 13 Theorem 13.5）が示す通り、これは$p$の上にある$E$の素点$w \mid p$における完備化の直積への標準的な環同型

$$
E_p \cong E \otimes_{\mathbb{Q}} \mathbb{Q}_p \cong \prod_{w \mid p} E_w
$$

を与える（<!--ref:algebraic-automorphic-forms#sec-64-2|第{n}章 §{n}.2-->[第64章 §64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#sec-64-2)<!--/ref-->で$\mathbb{Q}_5[i] \cong \mathbb{Q}_5 \times \mathbb{Q}_5$に零因子が現れたのは、$5 = (2 + i)(2 - i)$で素点$w \mid 5$が$2$つに分かれるからにほかならない）。同様の同型を基礎総実体$F$の素点ごとに束ねることで、<!--ch:algebraic-automorphic-forms-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->の有限アデール群$G_f$は標準定義$G(\mathbb{A}_{F, f}) = \prod^{\prime}_{v \nmid \infty} G(F_v)$と一致し、実素点成分のコンパクト群$G_\infty := \prod_{\sigma\colon F \hookrightarrow \mathbb{R}} G(F_\sigma) \cong \mathrm{U}(r)^d$（<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (1)）と合わせてアデール群$G(\mathbb{A}_F) := G_\infty \times G_f$が定まる。

ここで<!--ref:algebraic-automorphic-forms#def-64-2|第{n}章 定義 {n}.2-->[第64章 定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref-->の有限次元空間$M(K, W) \cong \bigoplus_{x \in X_K} W^{\Gamma_x}$（<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->）をアデール群$G(\mathbb{A}_F)$上の関数空間へ引き上げるとき、**重み表現$(\rho, W)$に対する不可欠な条件**が浮かび上がる。定義64.2では$(\rho, W)$を離散群$G(F)$の任意の有限次元複素表現として許したが、一般の離散群表現がコンパクト群$G_\infty$の連続表現へ延びるとは限らない。次の命題は、$\rho$が連続表現からの制限として与えられるときに限る<!--mn:mn-A-10-->ことを明示しつつ、アデール空間への同型を確立する。

::: margin mn-A-10 | 離散表現から無限表現への条件 | 連続表現からの制限として与えられるときに限る
たとえば$G_\infty$の$1$次元実素点や有理点群$G(F)$には、位相的に非連続な体の自己同型や離散的商を通じて与えられる表現など、$G_\infty$へ連続延長できない表現が存在します。アデール化ができるのは$\rho = \rho_\infty|_{G(F)}$となる代数的・連続的重みに限られます。
:::

<a id="prop-A-2"></a>
> **命題 A.2（$G_\infty$表現からの制限としての重みに対する$M(K, W)$のアデール引き上げ）**
> <!--ref:algebraic-automorphic-forms#def-64-2|第{n}章 定義 {n}.2-->[第64章 定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref-->の設定において、$G(F)$上の有限次元複素表現$(\rho, W)$がコンパクト群$G_\infty$の連続有限次元表現$\rho_\infty\colon G_\infty \to \mathrm{GL}_{\mathbb{C}}(W)$の対角埋め込み$G(F) \hookrightarrow G_\infty$への制限$\rho = \rho_\infty|_{G(F)}$として与えられていると仮定する。レベル$K \subset G_f$に対して、関数$f \in M(K, W)$にアデール関数
>
> $$
> F_f(g_\infty, g_f) := \rho_\infty(g_\infty)^{-1} f(g_f) \qquad \bigl((g_\infty, g_f) \in G_\infty \times G_f\bigr)
> $$
>
> を対応させる写像$f \mapsto F_f$は、$M(K, W)$から次の$3$条件を満たす関数$F\colon G(\mathbb{A}_F) \to W$全体の空間$\mathcal{A}(K, \rho_\infty)$への$\mathbb{C}$-線形同型（逆写像は$F \mapsto f_F$、ただし$f_F(g_f) := F(1_\infty, g_f)$）である。
>
> 1. 全$\gamma = (\gamma_\infty, \gamma_f) \in G(F)$と$(g_\infty, g_f) \in G(\mathbb{A}_F)$に対し$F(\gamma_\infty g_\infty, \gamma_f g_f) = F(g_\infty, g_f)$（対角$G(F)$左不変性）。
> 2. 全$k \in K$に対し$F(g_\infty, g_f k) = F(g_\infty, g_f)$（レベル$K$右不変性）。
> 3. 全$u_\infty \in G_\infty$に対し$F(g_\infty u_\infty, g_f) = \rho_\infty(u_\infty)^{-1} F(g_\infty, g_f)$（無限成分の右同変性）。

**証明.** まず$f \in M(K, W)$に対して$F_f$が(1)–(3)を満たすことを確かめる。定義64.2の変換則$f(\gamma_f g_f) = \rho(\gamma)f(g_f)$および仮定$\rho(\gamma) = \rho_\infty(\gamma_\infty)$を用いると、任意の$\gamma \in G(F)$に対し

$$
\begin{aligned}
F_f(\gamma_\infty g_\infty, \gamma_f g_f)
&= \rho_\infty(\gamma_\infty g_\infty)^{-1} f(\gamma_f g_f) \\
&= \rho_\infty(g_\infty)^{-1}\rho_\infty(\gamma_\infty)^{-1}\rho(\gamma)f(g_f) \\
&= \rho_\infty(g_\infty)^{-1} f(g_f) = F_f(g_\infty, g_f)
\end{aligned}
$$

となり(1)が成り立つ。また$k \in K$では$f(g_f k) = f(g_f)$より(2)が直ちに従い、$u_\infty \in G_\infty$では$\rho_\infty(g_\infty u_\infty)^{-1} = \rho_\infty(u_\infty)^{-1}\rho_\infty(g_\infty)^{-1}$より

$$
F_f(g_\infty u_\infty, g_f) = \rho_\infty(u_\infty)^{-1}\rho_\infty(g_\infty)^{-1} f(g_f) = \rho_\infty(u_\infty)^{-1} F_f(g_\infty, g_f)
$$

となって(3)も成り立つ。

逆に$F \in \mathcal{A}(K, \rho_\infty)$から$f_F(g_f) := F(1_\infty, g_f)$を定めると、(2)より$f_F(g_f k) = f_F(g_f)$であり、(1)と(3)を順に用いれば全$\gamma \in G(F)$で

$$
f_F(\gamma_f g_f) = F(1_\infty, \gamma_f g_f) = F(\gamma_\infty^{-1}, g_f) = F(1_\infty \cdot \gamma_\infty^{-1}, g_f) = \rho_\infty(\gamma_\infty)F(1_\infty, g_f) = \rho(\gamma)f_F(g_f)
$$

となるため$f_F \in M(K, W)$である。さらに(3)から$F_{f_F}(g_\infty, g_f) = \rho_\infty(g_\infty)^{-1} F(1_\infty, g_f) = F(g_\infty, g_f)$、かつ$f_{F_f}(g_f) = \rho_\infty(1_\infty)^{-1} f(g_f) = f(g_f)$となるから、双方が互いに逆な線形同型を与える。$\blacksquare$

ここで「固定レベル空間$M(K, W)$」「群$G(\mathbb{A}_F)$の表現」「既約保型表現」という3つの階層をはっきり区別しておこう。固定したレベルの空間$M(K, W) \cong \mathcal{A}(K, \rho_\infty)$の上には、一般の$h \in G_f$の右平行移動$F \mapsto F(\cdot h)$は**作用しない**（右不変性のレベルが$K$から共役群$h K h^{-1}$へずれるためであり、固定レベルで作用するのは両側$K$-不変なヘッケ環の元である）。一方、すべての開コンパクト部分群$K \subset G_f$にわたる合併空間$M^\infty(W) := \bigcup_K \mathcal{A}(K, \rho_\infty)$（あるいは双対空間の試験ベクトル$\ell \in W^\vee$とのペアリング$g \mapsto \ell(F(g))$により$L^2(G(F)\backslash G(\mathbb{A}_F))$内に埋め込んだスカラー関数空間）へ移れば、右平行移動によって$G(\mathbb{A}_F)$（および$G_f$）の表現が定まる。

ベネディクト・グロス[`[Gro99]`](../references/bibliography.md#bib-gro99)やグリーンバーグ＝ヴォイト[`[GV]`](../references/bibliography.md#bib-gv)で扱う**代数的保型表現**とは、この商空間$L^2(G(F)\backslash G(\mathbb{A}_F))$内の右平行移動表現に現れる既約部分表現$\pi \cong \bigotimes'_v \pi_v$のことであり、固定レベル$K$と無限型$\rho_\infty$に対応する有限次元空間$M(K, W)$は、そのレベルと無限型に固定ベクトルをもつ複数の既約保型表現$\pi$の寄与をひとまとめに切り出した断面である（$1$次元ユニタリ群上の具体例と内積の比較は<!--ex:appendix#exr-A-4|問題 {n}.4-->[問題 A.4](../exercises/ex-appendix.md#exr-A-4)<!--/ex--> (2)で確かめる）。

<!--ref:modular-forms-theta#def-59-2|第{n}章 定義 {n}.2-->[第59章 定義 59.2](./ch59-lattice-theta-and-modular-forms.md#def-59-2)<!--/ref-->の古典的モジュラー形式$M_k(\mathrm{SL}_2(\mathbb{Z}))$と<!--ref:mass-inner-product-theta#thm-65-2|第{n}章 定理 {n}.2-->[第65章 定理 65.2](./ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref-->の接続もこの視点から一望できる。$\mathrm{GL}_2$では強い近似定理に基づく分解$\mathrm{GL}_2(\mathbb{A}_{\mathbb{Q}}) = \mathrm{GL}_2(\mathbb{Q})\bigl(\mathrm{GL}_2(\mathbb{R})^+ \times \mathrm{GL}_2(\widehat{\mathbb{Z}})\bigr)$が成り立つため、無限素点$\mathrm{GL}_2(\mathbb{R})^+/\mathbb{R}_{>0}\mathrm{SO}(2) \cong \mathbb{H}$上の$\mathrm{SL}_2(\mathbb{Z})$-同変関数$1$本だけでアデール保型形式全体を表せたのに対し、総定値ユニタリ群では$G_\infty$がコンパクトで強い近似定理が成り立たないため、有限集合$X_K = G(F)\backslash G_f/K$（属の格子類）上の関数が本質的に必要となった。

また<!--ch:theta-kernels-seesaw-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)<!--/ch-->（§70.3）で触れたように、シンプレクティック空間$\mathbb{W} = V \otimes_E V'$上のアデール的シュワルツ空間$\mathcal{S}(\mathbb{W}(\mathbb{A}_F))$にアンドレ・ヴェイユ[`[Weil1964]`](../references/bibliography.md#bib-weil1964)の表現$\omega_\psi$を作用させて和をとる2変数テータ核$\theta_\varphi(g, g') = \sum_{w \in \mathbb{W}(F)} (\omega_\psi(g, g')\varphi)(w)$は、双対対の理論（ロジャー・ハウ[`[How79]`](../references/bibliography.md#bib-how79)、スティーヴン・クドラ[`[Kud84]`](../references/bibliography.md#bib-kud84)）および<!--ch:doubling-rallis-->[第76章](./ch76-doubling-method-and-rallis-formula.md)<!--/ch-->で扱うスティーヴン・ラリス[`[Ral84]`](../references/bibliography.md#bib-ral84)の二重化法における積分リフトの核である（<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->の交差シーソー図式では可換な斜めの組ごとの2つのテータ核を共通部分上で一致させる）。<!--ref:mass-inner-product-theta#thm-65-2|第{n}章 定理 {n}.2-->[第65章 定理 65.2](./ch65-mass-inner-product-and-genus-theta.md#thm-65-2)<!--/ref-->で見た格子テータ級数や2026年の証明（アルポゲらの原版[`[Alp26]`](../references/bibliography.md#bib-alp26)に始まり、ルーク・サーナウらの短縮版Lean 4形式化[`[Ser26]`](../references/bibliography.md#bib-ser26)とマイケル・ルビンスタインの短縮版解説[`[Rub26]`](../references/bibliography.md#bib-rub26)で確立された連鎖テータリフトの枠組み）は、アデール表現論が指し示すリフトと内積の構造を、有限集合$X_K$上の明示的な和と格子のテータ係数へ落とし込むことで、初等的な解析と形式検証の土俵へ運び込んだのである。

---

<a id="sec-A-5"></a>
## §A.5 演習問題

---

<a id="col-A-01"></a>
::: info 章末余白コラム：手計算の灯を消さないための抽象化——積分からEGA I、そしてラングランズの手紙へ
現代数学の標準的な教科書を開くと、ボレル$\sigma$-加法族、超関数、スキーム、アデール群といった抽象的な定義が冒頭から並び、これから何を計算しようとしているのか見失いそうになることがある。しかし本書の補遺でたどってきた通り、それらの定義はいずれも「具体的な対象を手で計算して見つけた事実を、極限や係数体の拡大の向こう側でも壊さずに持ち運ぶため」に選び抜かれた器であった。

解析学の側をふり返ろう。1854年、ベルンハルト・リーマンは三角級数の表現可能性を問う教授資格請求論文[`[Rie1854]`](../references/bibliography.md#bib-rie1854)において初めて積分の厳密な可積分条件を定式化したが、その枠組みは「各点極限で可積分性が壊れる」「二乗ノルムのもとで連続関数空間が閉じていない」という壁を抱えていた。1902年の学位論文『積分・長さ・面積』[`[Leb1902]`](../references/bibliography.md#bib-leb1902)でアンリ・ルベーグは定義域の区間分割ではなく値域側の分割と可算加法性へ発想を移し、点の集合としての大きさゼロを明確に切り離した。

さらに1910年のミシェル・プランシュレル[`[Pla1910]`](../references/bibliography.md#bib-pla1910)は$L^2$完備性のうえでフーリエ変換をユニタリ対称性として完成させ、1950年から1951年にかけてローラン・シュワルツは主著『超関数論』[`[Sch50]`](../references/bibliography.md#bib-sch50)によって、各点の値を持たない階段関数の微分やディラックの質量$\delta_n$をも滑らかな試験関数とのペアリングという一つの舞台に統合した。

代数学と数論の側でも同じ精神が貫かれている。1960年、アレクサンドル・グロタンディークはジャン・ディユドネの協力を得て『代数幾何学原論』第I部（EGA I）「スキームの言葉」[`[EGAI60]`](../references/bibliography.md#bib-egai60)を世に出した。可換環$R$の素イデアル全体$\operatorname{Spec} R$を幾何学的空間と見なすこの定義によって、有限体$\mathbb{F}_q$上で有理点としては姿を現さなかった次数$e$の閉点も、整数環$\mathbb{Z}[i]$の素イデアル分解も、拡大体や局所化に対応する射の引き戻しとして一点の曖昧さもなく扱えるようになった。

そして1967年1月、ロバート・ラングランズがアンドレ・ヴェイユに宛てた有名な手紙[`[Lang67]`](../references/bibliography.md#bib-lang67)は、アデール環とイデール類群を舞台に、ヘッケの量指標や古典的モジュラー形式を統一的な保型表現と$L$関数の言葉へ織り上げた。そのアデール的双対対とテータ対応の枠組みがあったからこそ、2026年に完成した連鎖テータリフトの幾何学的・算術的構成も着想され、さらにそれを有限集合$X_K$と局所座標の言葉へ引き戻すことで誰の目にも確かめられる証明と形式検証が可能になったのである。抽象的な定義とは手計算を覆い隠す幕ではなく、$[0, 1]$の階段や$\mathbb{F}_5$の曲線や$\mathbb{Z}[i]$の素元で灯した小さな明かりを、数学全体の見取り図へとつなぎ止めるための架け橋なのである。
:::
