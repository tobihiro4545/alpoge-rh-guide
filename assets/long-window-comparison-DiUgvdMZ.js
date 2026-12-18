const e=`# 第<!--chnum:long-window-comparison-->83<!--/chnum-->章 長い窓からの帰着と二経路の比較——誤差評価と全論理構造の総括

前章<!--ch:original-main-inequality-cells-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)<!--/ch-->では、**マイケル・ルビンスタイン**（Michael Rubinstein）の原版ゼータ専用解説v2[\`[Rub26]\`](../references/bibliography.md#bib-rub26)の主要不等式$(M)$（<!--ref:original-main-inequality-cells#sec-82-2|第{n}章 §{n}.2-->[第82章 §82.2](./ch82-original-main-inequality-and-cell-expansion.md#sec-82-2)<!--/ref-->の式\`(82.4)\`）を出発点とし、各セルを$4n$個の原始指標で展開した恒等式\`(82.6)\`によって主項$M_{u, t, j}$を誤差なく打ち消したうえで、指定セル$\\mathcal{D}_u$の基準重み部分を$u \\in H$で平均して四残差結合$R_{q, d}(a_t/b) = G(a_t/b) + G_{\\chi_q}(a_t/b) - G_{\\chi_d}(a_t/b) - G_\\eta(a_t/b)$を取り出す恒等式\`(82.7)\`を証明した（<!--ref:original-main-inequality-cells#thm-82-1|同章 定理 {n}.1-->[同章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref-->）。

しかし、この代数的恒等式だけでは、まだ<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->の長い窓帰着を使って$\\zeta(s)$の無零点性を結論することはできない。越えるべき壁は$3$つある。

第$1$に、式\`(82.6)\`には指定セルの基準重み以外に、非指定セル$i \\notin \\mathcal{D}_u$の寄与、指定セルの重み摂動$w_i = b + \\Delta_i$のずれ、そして尺度$a_t/b$と$x$のずれが残っており、$u, t, j$にわたる和を$n B$で割った後の値が目標の大きさ$x^{1/2}$より十分小さいことを示さなければならない。

第$2$に、点$x$ごとに異なる補助素数対$(q, d)$をとってよい枠組みのなかで、$3$つのひねり残差$-G_{\\chi_q}(x) + G_{\\chi_d}(x) + G_\\eta(x)$をどう切り落として、同定理が要求する**単一の固定された関数$G(x)$**の上界へ戻すのかが問題になる。

第$3$に、長い窓の定理は「$\\theta, C$を先に固定し、任意の$Y_0 \\ge 1$に対して$Z \\ge Y_0$を満たす窓$[Z, Z^{3/2}]$が存在し、その窓に属するすべての点$x$で一様に$G(x) \\le C x^\\theta$が成り立つこと」を要求するため、この量化順序が満たされるかを見極めなければならない。

本章でも、<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->までで閉じた**ルーク・サーナウ**（Luke Sernau）の短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の帰着、**レヴェント・アルポゲ**（Levent Alpöge）らの原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)全体、および原版ゼータ専用解説v2[\`[Rub26]\`](../references/bibliography.md#bib-rub26)の仮定群$(\\mathrm{H}0)$〜$(\\mathrm{H}12)$を明確に分ける。まず<!--ref:long-window-comparison#sec-83-1|§{n}.1-->[§83.1](#sec-83-1)<!--/ref-->〜<!--ref:long-window-comparison#sec-83-2|§{n}.2-->[§83.2](#sec-83-2)<!--/ref-->で、仮定$(\\mathrm{H}12)$のどの帰結とどの外部評価が入力として使われるかを切り分けたうえで長い窓帰着を完結させ、<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->までの短縮版経路と$4$つの軸で比較する。続いて<!--ref:long-window-comparison#sec-83-3|§{n}.3-->[§83.3](#sec-83-3)<!--/ref-->で<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->からここまでの全論理構造を$7$つの働きに整理して最初の問いに答え合わせをし、次章<!--ch:lean-verification-->[第84章](./ch84-lean-formal-verification.md)<!--/ch-->以降の形式検証監査へ橋渡ししよう。

---

<a id="sec-83-1"></a>
## §83.1 三段階の誤差評価と結合残差の抽出

::: prereq
### アーベルの部分和分とチェビシェフの上界 | <!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->・<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->
階段和の積分変換とすべての$t \\ge 1$に対するチェビシェフ評価$\\psi(t) = O(t)$。

### セルの定義・主要不等式$(M)$と指標展開・$u$平均恒等式 | <!--ref:original-main-inequality-cells#def-82-1|第{n}章 §{n}.1 定義 {n}.1-->[第82章 §82.1 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->・<!--ref:original-main-inequality-cells#def-82-2|§{n}.2 定義 {n}.2-->[§82.2 定義 82.2](./ch82-original-main-inequality-and-cell-expansion.md#def-82-2)<!--/ref-->・<!--ref:original-main-inequality-cells#sec-82-2|§{n}.2-->[§82.2](./ch82-original-main-inequality-and-cell-expansion.md#sec-82-2)<!--/ref-->・<!--ref:original-main-inequality-cells#thm-82-1|§{n}.3 定理 {n}.1-->[§82.3 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref-->
<!--ref:original-main-inequality-cells#def-82-1|第{n}章 定義 {n}.1-->[第82章 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->と<!--ref:original-main-inequality-cells#def-82-2|第{n}章 定義 {n}.2-->[第82章 定義 82.2](./ch82-original-main-inequality-and-cell-expansion.md#def-82-2)<!--/ref-->の尺度・重み条件、主要不等式$(M)$の式\`(82.4)\`、式\`(82.6)\`、および式\`(82.7)\`。
:::

### 誤差評価の三段階と$R_{q, d}(x)$の取り出し

前章の<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 §{n}.3 定理 {n}.1-->[第82章 §82.3 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (2)で得た式\`(82.6)\`を$u, t, j$で足し上げると、各項は指定セル$\\mathcal{D}_u$での和と非指定セル$i \\notin \\mathcal{D}_u$での和に分かれる。主要不等式$(M)$（<!--ref:original-main-inequality-cells#sec-82-2|第{n}章 §{n}.2-->[第82章 §82.2](./ch82-original-main-inequality-and-cell-expansion.md#sec-82-2)<!--/ref-->の式\`(82.4)\`）から目的の$R_{q, d}(x)$を引き出すためには、非指定セルの寄与、指定セルの重み$w_i = b + \\Delta_i$を基準値$b$へ丸める誤差、そして$a_t / b$を$x$へ丸める誤差の$3$つを抑える必要がある。

ルビンスタイン[\`[Rub26]\`](../references/bibliography.md#bib-rub26)の原版ゼータ専用解説v2 Part III §III.11 §7（同節「What the proof uses」）で整理されている通り、この段階では性質の異なる次の$2$つの外部入力を用いる。第$1$の**評価B**（Estimate B、同節\`(III.366)\`）は、同解説が未証明の仮定として置いた$(\\mathrm{H}12)(\\mathrm{b})$における範囲$Y_{\\mathrm{aux}} \\le y' \\le x$（同節の記号では$Y \\le y' \\le x$）のうち$y' = x$の場合を取り出した$3$本のひねり評価（比較経路の仮定入力）である。これに対し第$2$の**評価C**（Estimate C、同節\`(III.367)\`）は、導手が$4nqd$を割り切るすべての原始指標に対する大尺度評価であり、同節Corollary M11 Step 3の通り次の適用条件を確かめて同解説の**Theorem III.2.1**から導かれる。すなわち$Q := 4n$は$8$の倍数である$2$の冪ゆえ奇素数積$qd$と互いに素で奇数部分は$1$（$c' = 1$）であり、$(\\mathrm{H}12)(\\mathrm{a})(\\mathrm{b})(\\mathrm{c})$から十分大きな$x$で$\\log(Qqd) \\le 2 x^{\\varepsilon/5}(\\log x)^2$が成り立つ。さらに導手が$Qqd$を割り切り$q$または$d$を含む実原始指標$\\chi$は、$2$部分にあたる導手$1, 4, 8$のいずれかの実原始指標と、$\\chi_q, \\chi_d, \\eta$のうちいずれか$1$つとの積である。ゆえに$(\\mathrm{H}12)(\\mathrm{b})$が引用する**Theorem III.1.1(e)**により対応する$L$関数$L(\\beta, \\chi)$は実$\\beta > 1 - \\frac{1}{400}$で非零となり、そこで範囲$y \\ge \\frac{1}{3}\\exp(x^{\\varepsilon/3})$にTheorem III.2.1を適用する（Theorem III.1.1自体から窓上のデータとの同時存在を導くものではない）。以下、表記の重複を避けて定数付き$O_\\varepsilon$の暗黙定数が固定した$\\varepsilon$にのみ依存し、窓の位置や選択される$(q, d)$には依存しないことを明記する。

- **評価B（[\`[Rub26]\`](../references/bibliography.md#bib-rub26) \`(III.366)\`）**
  $3$つの補助原始指標$\\chi \\in \\{\\chi_q, \\chi_d, \\eta\\}$のそれぞれに対して

  $$
  \\begin{aligned}
  \\lvert G_\\chi(x)\\rvert &\\le x^{1/2 + \\varepsilon/2}, \\\\
  \\lvert c_\\chi\\rvert &\\le 4\\log x.
  \\end{aligned}
  $$

- **評価C（[\`[Rub26]\`](../references/bibliography.md#bib-rub26) \`(III.367)\`）**
  導手が$4nqd$を割り切る**すべての**原始指標$\\chi$（導手$1$の$G_{\\mathbf{1}}(y) = G(y)$も含む）と、$y \\ge \\frac{1}{3}\\exp(x^{\\varepsilon/3})$を満たすすべての実数$y$に対して

  $$
  \\lvert G_\\chi(y)\\rvert \\le y\\exp\\bigl(-x^{\\varepsilon/8}\\bigr).
  $$

これらの評価を<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref-->の恒等式と組み合わせ、$3$段階の誤差評価を本書で証明しよう。$u, t, j$で和をとって$n B = \\frac{1}{2}n(\\#T)m b\\delta$で割った後のこれら$3$つの誤差が、なぜ目標尺度$x^{1/2}$より十分小さくなるかは各項のスケールを見れば見通せる。非指定セルでは$w_i$が小さくとも積$w_i \\cdot (a_t/w_i) = a_t \\approx bx$によって小さい$w_i$が約分され、$n B$の因子$b$も消えて評価Cの指数減衰$\\exp(-x^{\\varepsilon/8})$で押し潰される。指定セルの重み摂動は$\\Delta_i \\le \\frac{b}{n x^2}$を保っているため$n B$で割ると$O(1/x)$に縮み、幅$1$以内の尺度置換$a_t/b \\to x$も評価Bの$\\lvert c_\\chi\\rvert \\le 4\\log x$と合わせて$O(\\log x)$に収まる。

<a id="lem-83-1"></a>
> **補題 83.1（非指定セル・指定セル摂動・尺度置換の三段階誤差評価）**
> <!--ref:original-main-inequality-cells#def-82-1|第{n}章 定義 {n}.1-->[第82章 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->および<!--ref:original-main-inequality-cells#def-82-2|第{n}章 定義 {n}.2-->[第82章 定義 82.2](./ch82-original-main-inequality-and-cell-expansion.md#def-82-2)<!--/ref-->の条件（$x^{2 + 8\\varepsilon} \\le n \\le 2 x^{2 + 8\\varepsilon},\\ \\delta \\ge x^{-\\varepsilon},\\ \\lvert a_t/b - x\\rvert \\le 1,\\ B = \\frac{1}{2}(\\#T) m b \\delta$）に加え、$x \\ge 3$かつ$\\frac{1}{3}\\exp(x^{\\varepsilon/3}) \\ge 1$を満たす十分大きな実数$x$のもとで、**評価B**と**評価C**が成り立つと仮定する。このとき次が成り立つ。
>
> 1. **非指定セルの誤差**
>
>    $$
>    \\begin{aligned}
>    \\frac{1}{n B}\\sum_{u \\in H}\\sum_{t \\in T}\\sum_{j = 1}^{m}\\sum_{i \\notin \\mathcal{D}_u} w_i\\left\\lvert R_i\\!\\left(\\frac{a_t}{w_i}\\right)\\right\\rvert
>    &\\le 8n(x + 1)\\delta^{-1}\\exp\\bigl(-x^{\\varepsilon/8}\\bigr) \\\\
>    &= o_\\varepsilon(1) \\qquad (x \\to \\infty).
>    \\end{aligned}
>    $$
>
> 2. **指定セルでの重み摂動誤差**
>    $i \\in \\mathcal{D}_u$における$w_i = b + \\Delta_i$（$0 \\le \\Delta_i \\le \\frac{b}{n x^2}$）を$b$に置き換える誤差は
>
>    $$
>    \\begin{aligned}
>    \\frac{1}{n B}\\sum_{u \\in H}\\sum_{t \\in T}\\sum_{j = 1}^{m}\\sum_{i \\in \\mathcal{D}_u} \\left\\lvert w_i\\,R_i\\!\\left(\\frac{a_t}{w_i}\\right) - b\\,R_i\\!\\left(\\frac{a_t}{b}\\right)\\right\\rvert
>    &= O\\!\\left(\\frac{1}{x}\\right).
>    \\end{aligned}
>    $$
>
> 3. **尺度$a_t/b$から$x$への置換と平均式の評価**
>    $\\lvert a_t/b - x\\rvert \\le 1$ゆえ各$t \\in T$で$\\bigl\\lvert R_{q, d}(a_t/b) - R_{q, d}(x)\\bigr\\rvert = O(\\log x)$であり、<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref-->の式\`(82.6)\`および\`(82.7)\`と合わせて
>
>    $$
>    \\begin{aligned}
>    \\frac{1}{n B}\\sum_{u \\in H}\\sum_{t \\in T}\\sum_{j = 1}^{m}\\bigl(P_{u, t, j} - M_{u, t, j}\\bigr)
>    &= R_{q, d}(x) + O_\\varepsilon(1 + \\log x)
>    \\end{aligned}
>    $$
>
>    が成り立つ（$O_\\varepsilon(1 + \\log x)$の暗黙定数は$\\varepsilon$のみに依存する）。

**証明.** **(1)** 非指定セル$i \\notin \\mathcal{D}_u$では$y_i := \\frac{a_t}{w_i} \\ge \\frac{1}{3}\\exp(x^{\\varepsilon/3}) \\ge 1$である。<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (2)の$R_i(y_i)$の各項の指標$\\chi_{\\xi, \\ell, h}$は導手が$4nqd$の約数である原始指標ゆえ、評価Cと<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (1)の係数絶対値総和$2$を適用すると、

$$
\\begin{aligned}
w_i\\left\\lvert R_i\\!\\left(\\frac{a_t}{w_i}\\right)\\right\\rvert
&\\le w_i \\cdot 2 \\cdot \\frac{a_t}{w_i}\\exp\\bigl(-x^{\\varepsilon/8}\\bigr) \\\\
&= 2 a_t \\exp\\bigl(-x^{\\varepsilon/8}\\bigr) \\\\
&\\le 2b(x + 1)\\exp\\bigl(-x^{\\varepsilon/8}\\bigr)
\\end{aligned}
$$

を得る（$\\lvert a_t/b - x\\rvert \\le 1$より$a_t \\le b(x + 1)$）。非指定セルの個数は高々$2n$個であるため、$u, t, j$で足して$n B = \\frac{1}{2}n(\\#T) m b \\delta$で割れば、

$$
\\begin{aligned}
\\frac{1}{n B}\\sum_{u \\in H}\\sum_{t \\in T}\\sum_{j = 1}^{m}\\sum_{i \\notin \\mathcal{D}_u} w_i\\left\\lvert R_i\\!\\left(\\frac{a_t}{w_i}\\right)\\right\\rvert
&\\le \\frac{n(\\#T)m\\cdot 2n\\cdot 2b(x + 1)\\exp(-x^{\\varepsilon/8})}{\\frac{1}{2}n(\\#T)m b \\delta} \\\\
&= 8n(x + 1)\\delta^{-1}\\exp\\bigl(-x^{\\varepsilon/8}\\bigr)
\\end{aligned}
$$

となる。さらに$n \\le 2x^{2 + 8\\varepsilon}$と$\\delta^{-1} \\le x^\\varepsilon$を代入すれば、右辺は$16(x + 1)x^{2 + 9\\varepsilon}\\exp(-x^{\\varepsilon/8})$で抑えられ、固定した$\\varepsilon > 0$のもとで$x \\to \\infty$のとき$0$へ収束する（すなわち$o_\\varepsilon(1)$）。

**(2)** 指定セル$i \\in \\mathcal{D}_u$では$w_i = b + \\Delta_i$（$0 \\le \\Delta_i \\le \\frac{b}{n x^2}$）である。<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (2)の$S_i(y) = \\frac{y\\log y}{2n} + C_i y + R_i(y)$の両辺に$w_i$を掛けて$y = a_t/w_i$を代入し、同様に$b$を掛けて$y = a_t/b$を代入して引き算すると、$\\frac{a_t\\log a_t}{2n}$および$C_i a_t$の項が相殺し、

$$
\\begin{aligned}
w_i R_i\\!\\left(\\frac{a_t}{w_i}\\right) - b R_i\\!\\left(\\frac{a_t}{b}\\right)
&= \\left(w_i S_i\\!\\left(\\frac{a_t}{w_i}\\right) - b S_i\\!\\left(\\frac{a_t}{b}\\right)\\right) \\\\
&\\quad + \\frac{a_t}{2n}(\\log w_i - \\log b)
\\end{aligned}
$$

を得る。この右辺の第$1$項を評価するため、$y \\mapsto (y)_+$の$1$-リプシッツ性$\\lvert (A)_+ - (B)_+\\rvert \\le \\lvert A - B\\rvert$と、$r > a_t/b$のとき$r > a_t/w_i$も成り立って両方の正部分が$0$になることに注意する。$a_t/b \\le x + 1$かつ$0 \\le c(r) \\le 2\\Lambda(r)$（<!--ref:original-main-inequality-cells#def-82-1|第{n}章 定義 {n}.1-->[第82章 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->）であるから、チェビシェフ評価$\\psi(x + 1) = \\sum_{r \\le x+1}\\Lambda(r) = O(x)$（<!--ref:prime-map#thm-3-2|第{n}章 定理 {n}.2-->[第3章 定理 3.2](./ch03-chebyshev-and-prime-error.md#thm-3-2)<!--/ref-->）より

$$
\\begin{aligned}
\\left\\lvert w_i S_i\\!\\left(\\frac{a_t}{w_i}\\right) - b S_i\\!\\left(\\frac{a_t}{b}\\right)\\right\\rvert
&\\le \\sum_{\\substack{r \\in i \\\\ r \\le x + 1}} c(r)\\left\\lvert\\left(\\frac{a_t}{r} - w_i\\right)_+ - \\left(\\frac{a_t}{r} - b\\right)_+\\right\\rvert \\\\
&\\le 2\\psi(x + 1)\\,\\Delta_i = O(x\\Delta_i)
\\end{aligned}
$$

となる。一方、第$2$項（主項の差）は$\\log w_i - \\log b = \\log(1 + \\Delta_i/b) \\in [0, \\Delta_i/b]$および$a_t \\le b(x + 1)$より

$$
0 \\le \\frac{a_t}{2n}(\\log w_i - \\log b) \\le \\frac{a_t \\Delta_i}{2n b} \\le \\frac{(x + 1)\\Delta_i}{2n} = O(x\\Delta_i)
$$

で抑えられる。よってセルごとに$\\bigl\\lvert w_i R_i(a_t/w_i) - b R_i(a_t/b)\\bigr\\rvert = O(x\\Delta_i) = O\\bigl(\\frac{b}{nx}\\bigr)$である。各$(u, t, j)$には指定セルが$\\#T_2 = n\\delta$個しかなく、総和を$n B = \\frac{1}{2}n(\\#T) m b \\delta$で割ると因子$n, \\#T, m, b, \\delta$がすべて約分され、$O(1/x)$を得る。

**(3)** $y := a_t / b$とおくと$\\lvert y - x\\rvert \\le 1$（とくに$x \\ge 3$より$y \\ge x - 1 \\ge 2 \\ge 1$、かつ$y \\le x + 1$）である。<!--ref:original-main-inequality-cells#def-82-1|第{n}章 定義 {n}.1-->[第82章 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->の式\`(82.1)\`における$R_{q, d}(y) - R_{q, d}(x)$の差を$3$つに分けて評価する。

第$1$に素数冪和$S_{q, d}$の差は、係数$(1 + \\chi_q(r))(1 - \\chi_d(r)) \\in [0, 4]$と正部分の$1$-リプシッツ性、さらに$\\max(x, y) \\le x + 1$より

$$
\\begin{aligned}
\\left\\lvert S_{q, d}(y) - S_{q, d}(x)\\right\\rvert
&\\le 4\\sum_{1 \\le r \\le x + 1}\\frac{\\Lambda(r)}{r}\\lvert y - x\\rvert \\\\
&\\le 4\\sum_{1 \\le r \\le x + 1}\\frac{\\Lambda(r)}{r}
\\end{aligned}
$$

となる。アーベルの部分和分（<!--ref:arithmetic-abel#thm-2-3|第{n}章 定理 {n}.3-->[第2章 定理 2.3](./ch02-arithmetic-and-abel-summation.md#thm-2-3)<!--/ref-->）を$f(u) = 1/u$に適用すれば、$\\psi(u) = O(u)$より

$$
\\begin{aligned}
\\sum_{1 \\le r \\le x + 1}\\frac{\\Lambda(r)}{r}
&= \\frac{\\psi(x + 1)}{x + 1} + \\int_1^{x + 1}\\frac{\\psi(u)}{u^2}\\,du \\\\
&= O(1 + \\log x) \\\\
&= O(\\log x)
\\end{aligned}
$$

である（$x \\ge 3$）。第$2$に主項$u \\log u$の差は、平均値の定理からある$u_0 \\in [x - 1, x + 1]$に対して$\\lvert y\\log y - x\\log x\\rvert = (\\log u_0 + 1)\\lvert y - x\\rvert \\le \\log(x + 1) + 1 = O(\\log x)$である。

第$3$に$1$次項の差は$\\lvert 1 + \\gamma_{\\mathrm{E}} + c_{\\chi_q} - c_{\\chi_d} - c_\\eta\\rvert \\lvert y - x\\rvert$であり、評価Bの$\\lvert c_\\chi\\rvert \\le 4\\log x$を$3$項に適用すれば$O(\\log x)$（定数も絶対定数）となる。ゆえにすべての$t \\in T$で$\\lvert R_{q, d}(a_t/b) - R_{q, d}(x)\\rvert = O(\\log x)$である。

最後に式\`(82.6)\`を$u, t, j$で和をとり$n B$で割ると、<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (3)の式\`(82.7)\`（$\\sum_{t \\in T}\\sum_{j=1}^m \\frac{\\delta b}{2} R_{q, d}(a_t/b)$を$B = \\frac{1}{2}(\\#T) m b \\delta$で割ると平均$\\frac{1}{\\#T}\\sum_{t \\in T} R_{q, d}(a_t/b)$になる）と(1), (2), (3)の誤差評価より

$$
\\begin{aligned}
\\frac{1}{n B}\\sum_{u \\in H}\\sum_{t \\in T}\\sum_{j = 1}^{m}\\bigl(P_{u, t, j} - M_{u, t, j}\\bigr)
&= R_{q, d}(x) + O(\\log x) + O\\!\\left(\\frac{1}{x}\\right) + o_\\varepsilon(1) \\\\
&= R_{q, d}(x) + O_\\varepsilon(1 + \\log x)
\\end{aligned}
$$

を得る（$o_\\varepsilon(1)$は$\\varepsilon$のみに依存する閾値以降で有界、$O(\\log x)$と$O(1/x)$の暗黙定数は絶対定数である）。$\\blacksquare$

---

<a id="sec-83-2"></a>
## §83.2 長い窓からの帰着と短縮版経路との比較

::: prereq
### リーマン予想・ランダウの正値性と長い窓帰着 | <!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->・<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](./ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref-->・<!--ref:smoothed-reduction#lem-43-1|第{n}章 補題 {n}.1-->[第43章 補題 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref-->・<!--ref:smoothed-reduction#prop-43-1|命題 {n}.1-->[命題 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#prop-43-1)<!--/ref-->・<!--ref:smoothed-reduction#thm-43-1|定理 {n}.1-->[定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->
リーマン予想の定式化、メリン変換$F(s)$の正の実軸$(0, \\infty)$上の無極性、および任意に大きい窓$[Y, Y^{3/2}]$全体での片側上界$G(x) \\le C x^\\theta$からの無零点帰着。

### 短縮版経路の残差と帰着完結 | <!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#thm-51-1|定理 {n}.1-->[定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#cor-51-1|系 {n}.1-->[系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->・<!--ref:main-inequality#lem-80-1|第{n}章 補題 {n}.1-->[第80章 補題 80.1](./ch80-main-inequality-and-completion.md#lem-80-1)<!--/ref-->・<!--ref:grh-rh-completion#lem-81-1|第{n}章 補題 {n}.1-->[第81章 補題 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#lem-81-1)<!--/ref-->・<!--ref:main-inequality#thm-80-1|第{n}章 定理 {n}.1-->[第80章 定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->〜<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->
法$q_0 = 18480 q'$と$q = 1$での残差$R_q(x)$、高さ$H_0$ごとの素数$d$選択、および短縮版の二尺度分解・実数補間と帰着。

### 四残差分解・主要不等式$(M)$と三段階誤差評価 | <!--ref:original-main-inequality-cells#lem-82-1|第{n}章 §{n}.1 補題 {n}.1-->[第82章 §82.1 補題 82.1](./ch82-original-main-inequality-and-cell-expansion.md#lem-82-1)<!--/ref-->・<!--ref:original-main-inequality-cells#sec-82-2|同章 §{n}.2-->[同章 §82.2](./ch82-original-main-inequality-and-cell-expansion.md#sec-82-2)<!--/ref-->・<!--ref:long-window-comparison#lem-83-1|§{n}.1 補題 {n}.1-->[§83.1 補題 83.1](#lem-83-1)<!--/ref-->
四残差分解\`(82.2)\`、主要不等式$(M)$の\`(82.4)\`、および補題 83.1の誤差評価。
:::

### 窓データ仮定$(\\mathrm{H}12)$からの帰結と長い窓によるRHへの道筋

ルビンスタイン[\`[Rub26]\`](../references/bibliography.md#bib-rub26)の原版ゼータ専用解説v2 Part III §III.11 §7では、仮定$(\\mathrm{H}12)(\\mathrm{a})$〜$(\\mathrm{e})$として長い窓上のデータ供給条件を定めている。ここでは$(\\mathrm{H}12)$全体を無批判に並べるのではなく、次の定理の導出に実際に必要な**仮定からの帰結**と**外部入力の評価**を量化順序に沿って切り出し、そのうえで後の導出（<!--ref:long-window-comparison#thm-83-1|定理 {n}.1-->[定理 83.1](#thm-83-1)<!--/ref-->）を本書内で証明する（別の存在主張から別々の変数を組み替えることはしない）：

1. 先に絶対定数$C_{\\mathrm{abs}}, e_L \\ge 0$と閾値$\\varepsilon_1 \\in (0, \\frac{1}{52}]$が固定される。
2. 各$\\varepsilon \\in (0, \\varepsilon_1)$に対して定数$J = J(\\varepsilon) \\ge 1$等が固定され、補題 83.1の誤差閾値も$\\varepsilon$のみで一様に決まる。
3. 仮定$(\\mathrm{H}12)(\\mathrm{a})$〜$(\\mathrm{e})$がすべて同時に成り立つ帰結として、任意の$Y_0 \\ge 1$に対してある実数$Z \\ge Y_0$が存在し、長い窓$[Z, Z^{3/2}]$内の**すべての実数$x \\in [Z, Z^{3/2}]$**に対し、$(\\mathrm{H}12)(\\mathrm{a})$の内部補助規模$Y_{\\mathrm{aux}} \\in [x^{1/J}, x]$（<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->の窓左端記号$Y$とは別であり、$Z$と一致する必要はない）と、次の性質をすべて同時に満たすデータ$(q, d, n, m, k, b, T, T_2, (a_t)_{t \\in T}, (w_{u, j}))$が存在する（$q, d$等は$x$に依存してよい）：
   - $(\\mathrm{H}12)(\\mathrm{b})$により、<!--ref:original-main-inequality-cells#def-82-1|第{n}章 §{n}.1 定義 {n}.1-->[第82章 §82.1 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->の相異なる奇素数$q, d$の合同条件$q \\equiv 3 \\pmod 8,\\ d \\equiv 7 \\pmod{16},\\ q \\mid (d + 1)$と、範囲$Y_{\\mathrm{aux}} \\le y' \\le x$（とくに$y' = x$）における**評価B**（$3$本のひねり評価）が成り立つ。
   - $(\\mathrm{H}12)(\\mathrm{c})$により$n = 2^e$を含む$q, d, n, m, k, b, T, T_2, (a_t)_{t \\in T}$はその$x$におけるすべての$u \\in H$と$j \\in \\{1, \\dots, m\\}$に共通であり（セル重み$w_{u, j}$は$u \\in H$と$j \\in \\{1, \\dots, m\\}$に依存）、$(\\mathrm{H}12)(\\mathrm{d})$により各$u \\in H$で$(\\mathrm{H}0)$〜$(\\mathrm{H}11)$（正の重み$w_{u, j}(v, s) > 0$を含む）が成り立ち、さらに$(\\mathrm{H}12)(\\mathrm{e})$により<!--ref:original-main-inequality-cells#def-82-2|第{n}章 §{n}.2 定義 {n}.2-->[第82章 §82.2 定義 82.2](./ch82-original-main-inequality-and-cell-expansion.md#def-82-2)<!--/ref-->の尺度$b = \\exp(x^\\varepsilon)$、$\\lvert a_t/b - x\\rvert \\le 1$、および指定セル・非指定セルにおける$w_{u, j}(v, s)$の上下界条件がすべて満たされる。
   - 十分大きい尺度$x$のもとで$(\\mathrm{H}12)(\\mathrm{c})(\\mathrm{d})$の帰結（Theorem Mの平均であるCorollary M9）として従う**主要不等式$(M)$**（式\`(82.4)\`）、同じく$(\\mathrm{H}12)(\\mathrm{a})(\\mathrm{b})(\\mathrm{c})$の下で<!--ref:long-window-comparison#sec-83-1|§{n}.1-->[§83.1](#sec-83-1)<!--/ref-->の通り外部定理Theorem III.2.1を適用して得られる**評価C**、ならびに$n$の大きさに関する$(\\mathrm{H}12)(\\mathrm{c})$、$(\\mathrm{H}12)(\\mathrm{d})$下の密度に関する$(\\mathrm{H}0)(\\mathrm{h})$および$m$の上界と$xm \\le k$に関する$(\\mathrm{H}0)(\\mathrm{b})$、$m$の下限と$k$の上限に関する$(\\mathrm{H}12)(\\mathrm{e})$の諸条件

     $$
     \\begin{aligned}
     x^{2 + 8\\varepsilon} &\\le n \\le 2 x^{2 + 8\\varepsilon}, \\\\
     \\delta &= \\frac{\\#T_2}{n} \\ge x^{-\\varepsilon}, \\\\
     \\frac{\\#T}{n} &\\ge \\frac{1}{2}x^{-\\varepsilon/8}, \\\\
     x^{1/2 - \\varepsilon} &\\le m \\le x^{1/2 + \\varepsilon/2}, \\\\
     x m &\\le k \\le n^2 x^{1/2 - \\varepsilon}
     \\end{aligned}
     $$

     を同時に満たす。

この仮定のもとで、[\`[Rub26]\`](../references/bibliography.md#bib-rub26)の\`(III.370)\`とCorollary M11にあたる次の定理を、細部まで手で追える形で証明しよう。

<a id="thm-83-1"></a>
> **定理 83.1（主要不等式$(M)$と仮定$(\\mathrm{H}12)$からの長い窓評価とRHの導出）**
> 上記の窓データ仮定$(\\mathrm{H}12)$の帰結と主要不等式$(M)$（式\`(82.4)\`）が成り立つと仮定する。
>
> 1. **長い窓$[Z, Z^{3/2}]$における$G(x)$の片側上界（\`(III.370)\`）**
>    固定した各$\\varepsilon \\in (0, \\varepsilon_1)$に対して十分大きな閾値$X_0(\\varepsilon) \\ge 3$（一様で窓$Z$や$(q, d)$に依存しない）が存在し、$Z \\ge X_0(\\varepsilon)$となる任意の上記の窓$[Z, Z^{3/2}]$上の**すべての実数$x \\in [Z, Z^{3/2}]$**に対して
>
>    $$
>    G(x) \\le x^{1/2 + (C_{\\mathrm{abs}} + e_L + 8)\\varepsilon} \\tag{83.1}
>    $$
>
>    が成り立つ。
> 2. **リーマン予想の導出（Corollary M11）**
>    上記仮定のもとで<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->を適用すると、リーマンゼータ関数$\\zeta(s)$のリーマン予想（<!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->）が従う。

**証明.** **(1)** $\\varepsilon \\in (0, \\varepsilon_1)$を固定し、$X_{\\mathrm{lem}}(\\varepsilon) \\ge \\max\\bigl(3, (\\log 3)^{3/\\varepsilon}\\bigr)$を補題 83.1の誤差$o_\\varepsilon(1)$が有界となり主要不等式$(M)$と評価Cの十分大きい尺度条件も満たされる$\\varepsilon$依存の閾値以上にとる。$Z \\ge X_{\\mathrm{lem}}(\\varepsilon)$なる窓の各$x \\in [Z, Z^{3/2}]$では、$(\\mathrm{H}12)(\\mathrm{b})$〜$(\\mathrm{e})$による<!--ref:original-main-inequality-cells#def-82-1|第{n}章 定義 {n}.1-->[第82章 定義 82.1](./ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->・<!--ref:original-main-inequality-cells#def-82-2|定義 {n}.2-->[定義 82.2](./ch82-original-main-inequality-and-cell-expansion.md#def-82-2)<!--/ref-->の条件（とくに$(\\mathrm{H}12)(\\mathrm{e})$の$b = \\exp(x^\\varepsilon) > 0$）および$x \\ge X_{\\mathrm{lem}}(\\varepsilon)$から$x \\ge 3$かつ$\\frac{1}{3}\\exp(x^{\\varepsilon/3}) \\ge 1$が満たされ、さらに$(\\mathrm{H}12)(\\mathrm{d})$下の$(\\mathrm{H}0)(\\mathrm{h})$と$(\\mathrm{H}12)(\\mathrm{c})(\\mathrm{e})$より$\\#T > 0,\\ m > 0,\\ \\delta > 0$ゆえ$B = \\frac{1}{2}(\\#T) m b \\delta > 0$となる。ここで$E/B$の$4$項のうち$m$の下限と$k$の上限を$(\\mathrm{H}12)(\\mathrm{e})$から、$xm \\le k$と$m$の上界を$(\\mathrm{H}12)(\\mathrm{d})$下の$(\\mathrm{H}0)(\\mathrm{b})$からそれぞれ抑える：

$$
\\begin{aligned}
\\frac{x}{m} &\\le \\frac{x}{x^{1/2 - \\varepsilon}} = x^{1/2 + \\varepsilon}, \\\\
\\frac{xm}{k} &\\le \\frac{xm}{xm} = 1 \\le x^{1/2 + \\varepsilon}, \\\\
m &\\le x^{1/2 + \\varepsilon/2} \\le x^{1/2 + \\varepsilon}, \\\\
\\frac{k}{n^2} &\\le \\frac{n^2 x^{1/2 - \\varepsilon}}{n^2} = x^{1/2 - \\varepsilon} \\le x^{1/2 + \\varepsilon}.
\\end{aligned}
$$

これら$4$項の和は$4 x^{1/2 + \\varepsilon}$以下であるから、式\`(82.4)\`より

$$
\\begin{aligned}
\\frac{1}{n B}\\sum_{u \\in H}\\sum_{t \\in T}\\sum_{j = 1}^{m}\\bigl(P_{u, t, j} - M_{u, t, j}\\bigr)
&\\le \\frac{E}{B} \\\\
&\\le 4 x^{1/2 + (C_{\\mathrm{abs}} + e_L + 7)\\varepsilon}
\\end{aligned}
$$

を得る。補題 83.1 (3)を組み合わせれば、$\\varepsilon$のみに依存する定数$K_1(\\varepsilon) > 0$に対して

$$
R_{q, d}(x) \\le 4 x^{1/2 + (C_{\\mathrm{abs}} + e_L + 7)\\varepsilon} + K_1(\\varepsilon)(1 + \\log x)
$$

が成り立つ。さらに<!--ref:original-main-inequality-cells#lem-82-1|第{n}章 補題 {n}.1-->[第82章 補題 82.1](./ch82-original-main-inequality-and-cell-expansion.md#lem-82-1)<!--/ref--> (3)（式\`(82.2)\`）から$G(x) = R_{q, d}(x) - G_{\\chi_q}(x) + G_{\\chi_d}(x) + G_\\eta(x)$であり、仮定$(\\mathrm{H}12)(\\mathrm{b})$（$y' = x$）の評価Bを$3$つのひねり残差に適用すると$\\lvert -G_{\\chi_q}(x) + G_{\\chi_d}(x) + G_\\eta(x)\\rvert \\le 3 x^{1/2 + \\varepsilon/2} \\le 3 x^{1/2 + (C_{\\mathrm{abs}} + e_L + 7)\\varepsilon}$となるから、

$$
G(x) \\le 7 x^{1/2 + (C_{\\mathrm{abs}} + e_L + 7)\\varepsilon} + K_1(\\varepsilon)(1 + \\log x)
$$

が従う。ここで$x^\\varepsilon \\to +\\infty$（$x \\to \\infty$）かつ$K_1(\\varepsilon)(1 + \\log x) x^{-1/2 - (C_{\\mathrm{abs}} + e_L + 7)\\varepsilon} \\to 0$であるから、$\\varepsilon$のみに依存する十分大きな閾値$X_0(\\varepsilon) \\ge X_{\\mathrm{lem}}(\\varepsilon)$を一度選んでおけば、すべての$x \\ge X_0(\\varepsilon)$で右辺全体が$x^{1/2 + (C_{\\mathrm{abs}} + e_L + 8)\\varepsilon}$以下に吸収される。ゆえに$Z \\ge X_0(\\varepsilon)$なら窓$[Z, Z^{3/2}]$のすべての$x$で式\`(83.1)\`が成り立つ。

**(2)** 任意の$\\theta \\in (\\frac{1}{2}, 1)$を固定し、まず$\\varepsilon \\in (0, \\varepsilon_1)$を

$$
\\frac{1}{2} + (C_{\\mathrm{abs}} + e_L + 8)\\varepsilon \\le \\theta
$$

となるように小さく選ぶ（$C_{\\mathrm{abs}}, e_L \\ge 0$は$\\varepsilon$より先に固定されているため必ず選べる）。

次に任意に与えた$Y_0 \\ge 1$に対し、$Y_1 := \\max\\bigl(Y_0, X_0(\\varepsilon)\\bigr)$とすれば、(1)と仮定$(\\mathrm{H}12)$から$Z \\ge Y_1 \\ge Y_0$なる窓$[Z, Z^{3/2}]$が存在し、すべての$x \\in [Z, Z^{3/2}]$で$G(x) \\le x^\\theta$が成り立つ。<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->を$Y = Z,\\ C = 1$で適用すれば、$\\zeta(s)$は$\\{\\operatorname{Re}(s) > \\theta\\}$に零点を持たない。これがすべての$\\theta \\in (\\frac{1}{2}, 1)$で成り立つため、$\\Theta = \\frac{1}{2}$すなわちリーマン予想が従う。$\\blacksquare$

### 窓の穴をもつ連続関数と固定した$G(x)$への還元

なぜ定理 83.1の最後で、半直線$[X_0, \\infty)$全体を要する<!--ref:smoothed-reduction#prop-43-1|第{n}章 命題 {n}.1-->[第43章 命題 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#prop-43-1)<!--/ref-->ではなく、高階微分局所化による<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->が使われたのか。対数座標$u = \\log x$上で各$k \\in \\mathbb{N}$の窓$[4^k, \\frac{3}{2}\\cdot 4^k]$には触れない区間$I_k = [\\frac{7}{4}\\cdot 4^k, \\frac{9}{4}\\cdot 4^k]$の上だけにテント型の山$\\tau(u) \\in [0, 1]$（中点$2\\cdot 4^k$で値$1$）を置いた連続関数

$$
f(x) := x^{1/2} + \\tau(\\log x)\\,x^{3/4} \\qquad (x \\ge 1)
$$

を考えよう。$Z_k = \\exp(4^k)$の窓$[Z_k, Z_k^{3/2}]$上では$\\tau(\\log x) = 0$ゆえ$f(x) = x^{1/2}$がぴったり成り立つが、窓の間の「穴」$x_k^* = \\exp(2\\cdot 4^k)$では$f(x_k^*) > (x_k^*)^{3/4}$となり、$\\theta < \\frac{3}{4}$では半直線全体での一様評価が破綻する<!--mn:mn-83-1-->。<!--ex:long-window-comparison#exr-83-1|問題 {n}.1-->[問題 83.1](../exercises/ex83.md#exr-83-1)<!--/ex--> (2)では、$f(x) - x^{1/2}$のメリン積分$M_A(s)$が$s = \\frac{3}{4}$に実特異点をもち、正の実軸上で正則な$F(s)$（<!--ref:smoothed-reduction#lem-43-1|第{n}章 補題 {n}.1-->[第43章 補題 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref--> (3)）とどう異なるかを検算する。

::: margin mn-83-1 | 長い窓帰着の量化条件と対象関数$G$ | 半直線全体での一様評価が破綻する
<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->の対象は上のテント型反例$f$ではなく、メリン変換$F(s)$が正の実軸上で正則となる特定の残差$G$です。また$1$つの窓だけでは同定理に足りず、固定した$\\theta, C$のもとですべての$Y_0 \\ge 1$に対しある$Z \\ge Y_0$が存在して窓$[Z, Z^{3/2}]$の全域で$G(x) \\le C x^\\theta$が成り立つことを要します。
:::

同時に、量化順序と対象関数の固定が<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->の仮定とどう噛み合うかを確かめよう。第$1$に、定理 83.1 (2)の証明では、目標の$\\theta \\in (\\frac{1}{2}, 1)$と定数$C = 1 > 0$を**先に固定**し（絶対定数$C_{\\mathrm{abs}}, e_L \\ge 0$と$\\varepsilon_1$がさらに前に固定されているため、$\\frac{1}{2} + (C_{\\mathrm{abs}} + e_L + 8)\\varepsilon \\le \\theta$となる$\\varepsilon$と一様閾値$X_0(\\varepsilon)$が窓より先に決まる）、そのあとで任意に与えられた$Y_0 \\ge 1$から$Y_1 := \\max(Y_0, X_0(\\varepsilon))$によって窓$[Z, Z^{3/2}]$（$Z \\ge Y_1 \\ge Y_0$）を$1$つ選び、最後にその窓内の**すべての点$x \\in [Z, Z^{3/2}]$**で$G(x) \\le C x^\\theta$を確かめている。

第$2$に、<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->で積分される$G$は<!--ref:smoothed-reduction#def-43-1|同章 定義 {n}.1-->[同章 定義 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#def-43-1)<!--/ref-->の式を先に固定し各点$x$でその値$G(x)$をとる単一の関数である。もし不等式が$R_{q, d}(x)$のままなら、点$x$ごとに変動する補助素数対$(q(x), d(x))$を選んで定めた関数が仮に積分できたとしても、<!--ref:smoothed-reduction#lem-43-1|第{n}章 補題 {n}.1-->[第43章 補題 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref-->が固定した$G$に対して与える有理型接続や極・留数公式は保証されず、定理 43.1へ入れない。原版ゼータ専用解説v2の経路では各点$x \\in [Z, Z^{3/2}]$ごとに$(q, d)$や表のパラメータを取り替えてよいものの、最後の評価Bで$x$に依存する$3$つのひねり$-G_{\\chi_q}(x) + G_{\\chi_d}(x) + G_\\eta(x)$をすべて絶対値で上から抑えて上界へ吸収し、**どの点$x$でも同じ固定された関数$G$**の上界\`(83.1)\`へ戻したからこそ、同定理が適用できる。

この「点$x$ごとに補助対$(q, d)$を動かして最後に固定した$G(x)$へ戻す」長い窓経路と、補助組$P = (q_0, d)$を固定したまま半直線全体で$R_{q_0}(u)$を抑える短縮版経路とは、対照的な設計をとっている。次の比較でその違いを確かめよう。

### 短縮版経路との比較

<!--ch:original-main-inequality-cells-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)<!--/ch-->と本章で辿った原版ゼータ専用解説v2の直接経路（[\`[Rub26]\`](../references/bibliography.md#bib-rub26) v2）と、<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で完走した短縮版経路（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）の違いを$4$つの軸で対照しよう。

1. **残差の定義と規格化**
   原版ゼータ専用解説v2の式\`(82.1)\`と$G(x)$は重み$(x/r - 1)_+$（$x$を掛けた尺度）であり、式\`(83.1)\`の片側上界は正べき$x^{1/2 + O(\\varepsilon)}$で表される。これに対し短縮版の<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->が用いる$R_q(u)$は重み$(\\frac{1}{n} - \\frac{1}{u})_+$（$u$で割った尺度）ゆえ、<!--ref:grh-rh-completion#thm-81-1|第{n}章 定理 {n}.1-->[第81章 定理 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->の片側上界は負べき$R_{q_0}(u) \\le u^{\\beta - 1}$（$\\frac{1}{2} < \\beta < 1$）をとる。なお、補助組の法$q_0$（$18480 \\mid q_0$）とは別に、<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->では法$q = 1$も扱えるため、$x R_1(x) = G(x) - G_{\\chi_d}(x)$の換算を<!--ex:long-window-comparison#exr-83-2|問題 {n}.2-->[問題 83.2](../exercises/ex83.md#exr-83-2)<!--/ex-->で確認する。
2. **評価区間と二尺度分解**
   原版ゼータ専用解説v2の経路は任意に大きい$Z$に対する飛び飛びの長い窓$[Z, Z^{3/2}]$の上界から<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->で無零点性を得る。一方、短縮版経路は<!--ref:main-inequality#thm-80-1|第{n}章 定理 {n}.1-->[第80章 定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->の主要不等式$(\\star)$と<!--ref:main-inequality#thm-80-2|定理 {n}.2-->[定理 80.2](./ch80-main-inequality-and-completion.md#thm-80-2)<!--/ref-->の合計残差の二尺度分解に続き、自然数点から実数点への直接補間（<!--ref:grh-rh-completion#lem-81-1|補題 {n}.1-->[補題 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#lem-81-1)<!--/ref-->および<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->）によって、**十分大きいすべての実数$u$**に対する片側上界を直接得る。
3. **固定された組$P = (q_0, d)$と良い素数$d$の選択**
   短縮版の関数$R_{q_0}(u)$は固定した補助組$P = (q_0, d)$に依存するため、$u$ごとに$d$を取り替えては<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->が使えない。また二次ひねり同時非消滅を与える<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->は、$\\beta > \\frac{1}{2}$や高さ上限$H_0 \\ge 0$によらない単一の素数$d$までは保証しない。そこで<!--ref:grh-rh-completion#thm-81-1|第{n}章 定理 {n}.1-->[第81章 定理 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->では、任意の法$q'$から定まる$q_0 = 18480 q'$と$d \\equiv q_0/2 - 1 \\pmod{q_0}$を満たす**各素数$d$ごとに**十分大きいすべての実数$u$で片側評価を揃えておき、与えられた$\\beta \\in (\\frac{1}{2}, 1)$や零点候補の高さ$H_0 \\ge 0$ごとに<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->で良い素数$d$を選んで全ディリクレ$L$関数のGRHとRHを得る（<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->）。
4. **主項の相殺方式**
   原版ゼータ専用解説v2が格子平均傾斜$\\mu_{\\mathrm{CC}}$の両辺相殺（<!--ref:original-main-inequality-cells#lem-82-2|第{n}章 補題 {n}.2-->[第82章 補題 82.2](./ch82-original-main-inequality-and-cell-expansion.md#lem-82-2)<!--/ref-->の骨格）を用いるのに対し、短縮版は$n \\le d_T$および<!--ref:main-inequality#lem-80-1|第{n}章 補題 {n}.1-->[第80章 補題 80.1](./ch80-main-inequality-and-completion.md#lem-80-1)<!--/ref-->の$h_{\\mathrm{main}} \\ge 0$（よって$h_{\\mathrm{main}} + \\mathcal{E} \\ge 0$）によって、同じ独立列上の定理A＋Bと定理Cの差から余次元項を非正として落とす。

---

<a id="sec-83-3"></a>
## §83.3 本編の振り返りと論理構造の地図

::: prereq
### リーマン予想・ディリクレGRHと素数誤差の同値性 | <!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->・<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->・<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->
$\\zeta(s)$の非自明零点に対するRH、無零点半平面と$\\pi(x) - \\operatorname{Li}(x)$の同値性、および$q' = 1$を特別な場合として含むディリクレ$L$関数のGRH。

### 曲線版RHと片側帰着の二本柱 | <!--ref:stepanov#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-stepanov-method-proof.md#thm-41-2)<!--/ref-->・<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->
奇標数二重被覆曲線のハッセ＝ヴェイユ境界、長い窓$[Y, Y^{3/2}]$の片側帰着、および十分大きいすべての実数における$R_{q_0}(x)$の片側上界によるGRH帰着。

### ヘッケ$L$関数・シーソー恒等式と三定理の結合 | <!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-71-2|第{n}章 定理 {n}.2-->[第71章 定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->・<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->・<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->・<!--ref:doubling-rallis#thm-76-2|第{n}章 定理 {n}.2-->[第76章 定理 76.2](./ch76-doubling-method-and-rallis-formula.md#thm-76-2)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->
完備ヘッケ$L$関数の関数等式、定数$c_{\\mathrm{ss}}$を吸収した全捻り一斉等式、定理Bの独立列抽出、定理Aに基づくグラム上界、ラリス内積公式、および定理Cの算術的下界。

### 短縮版帰着の完結と比較経路 | <!--ref:main-inequality#thm-80-1|第{n}章 定理 {n}.1-->[第80章 定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](./ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref-->・<!--ref:long-window-comparison#thm-83-1|§{n}.2 定理 {n}.1-->[§83.2 定理 83.1](#thm-83-1)<!--/ref-->
$m R \\le f a(\\log b)^5$の導出から全ディリクレ$L$関数のGRHとRHへの到達、および原版ゼータ専用解説v2の長い窓比較経路。
:::

### 全体マップ（<!--chtext:preface-->第1章<!--/chtext-->から本編の到達点まで）

ここまでで、<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->から<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->までの数学的本編（第I〜XV部）と、<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->における原版ゼータ専用解説v2との比較（第XVI部前半）が揃った。全体の論理構造を見渡すため、各段階で本書が自力で証明した核と、正確な適用条件のもとで用いた文献の証明済み定理、ならびに比較経路で仮定からの含意として辿った入力の役割分担を、$7$つの働きに分けて整理する<!--mn:mn-83-2-->。

::: margin mn-83-2 | 証明した核・文献定理の適用・仮定からの含意 | $7$つの働きに分けて整理する
本書は形式証明の膨大なコードを逐語的に書き写すのではなく、帰着の骨格、指標展開、球面疎配置、貪欲法、積公式による結合を学部数学から辿れる形で証明し、大域的な保型評価や高さ評価は適用条件を明示して文献の定理を用いています。また比較経路は、仮定$(\\mathrm{H}12)$の必要な帰結と主要不等式$(M)$からの含意として整理しています。
:::

| 働きと本書の範囲 | 中心対象 | 本書で証明した論理の核 | 適用した文献定理・比較経路の仮定 | 何の答えが得られ、次のどの働きに効いたか |
| :--- | :--- | :--- | :--- | :--- |
| 働き1：第I〜V部（<!--ch:preface..zero-free-classical-wall-->[第1章](./ch01-preface.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->） | 複素解析・$\\zeta(s)$・明示公式・素数定理 | 部分和分・複素積分・解析接続、$\\xi(s) = \\xi(1 - s)$、アダマール積、平滑化と明示公式、無条件の素数定理とフォン・コッホ同値性 | 主要な帰着は本書で証明（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859) 原論文対照） | RHの定式化（<!--chtext:zeros-->第17章<!--/chtext-->）と、$\\Theta \\le \\Theta_0$・$\\psi$の誤差$O(x^{\\Theta_0}(\\log x)^2)$（$\\pi$では$O(x^{\\Theta_0}\\log x)$）の同値性および局所法の壁（<!--chtext:zero-free-classical-wall-->第31章<!--/chtext-->） |
| 働き2：第VI〜VII部（<!--ch:polynomial-rings..stepanov-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->） | 有限体と二重被覆曲線 | 有限体構造・フロベニウス軌道、閉点オイラー積、ハッセ微分、ステパノフの補助多項式法による二重被覆の曲線版RH | [\`[Poo06]\`](../references/bibliography.md#bib-poo06) §2.8.1 射影モデル・種数、[\`[Han96]\`](../references/bibliography.md#bib-han96) Thm. 2.4 有理性・関数等式を適用 | 高い重複度を上下界で挟む模型と、$q$乗が和を保つ議論を整数環へ移せない壁（<!--chtext:stepanov-->第41章<!--/chtext-->） |
| 働き3：第VIII〜IX部（<!--ch:landau-positivity..quadratic-twist-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->） | 正値性帰着とディリクレ$L$関数 | ランダウ定理、長い窓帰着、指標直交性・$L(1, \\chi) \\ne 0$・算術級数定理、相互法則、$L(s, \\chi)$関数等式、GRH定式化と$R_{q_0}(x)$片側帰着 | [\`[Ser26]\`](../references/bibliography.md#bib-ser26) 二次ひねり同時非消滅・零点密度評価を適用 | 二本の片側帰着目標（長い窓の<!--chtext:smoothed-reduction-->第43章<!--/chtext-->と全実数の<!--chtext:quadratic-twist-reduction-->第51章<!--/chtext-->） |
| 働き4：第X〜XII部（<!--ch:number-fields..mass-inner-product-theta-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->） | 数体・格子テータ・代数的保型形式 | 素イデアル分解・CM体、ポアソン反転・零点位数公式・係数抽出、エルミート格子の類数有限性、二重剰余類・安定化群の有限性と質量内積 | [\`[Milne20]\`](../references/bibliography.md#bib-milne20) 円分体次数、[\`[Paulin]\`](../references/bibliography.md#bib-paulin) Thm. 10.7.2・[\`[RV99]\`](../references/bibliography.md#bib-rv99) Thm. 7-19 関数等式を適用（[\`[GV]\`](../references/bibliography.md#bib-gv) は定式化照合のみ） | 相対不活性素数・ヘッケ$L$関数と代数的保型形式の内積舞台 |
| 働き5：第XIII〜XIV部（<!--ch:cm-theta-behrend..gram-upper-bound-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->） | CM微分・疎集合・シーソー・グラム上界 | 不活性素数付値下界、球面疎集合$T$の明示構成（<!--ch:behrend-iwasawa-tower#thm-68-2-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ch-->定理 <!--chnum:behrend-iwasawa-tower-->68<!--/chnum-->.2）と不活性素数$p \\le L$・正奇数$e < \\ell_0/2$を$1$つ固定したとき$-p^e\\tau \\in T$となる$\\tau \\in T$が半数以下にとどまる評価（同補題 <!--chnum:behrend-iwasawa-tower-->68<!--/chnum-->.2 (3)）、リース表現と定数$c_{\\mathrm{ss}}$吸収、二次モーメントと貪欲法による独立列抽出（定理B）、同時整化指数と短い列のグラム上界 | [\`[Ser26]\`](../references/bibliography.md#bib-ser26) 原点微分整性・尺度・対数窓素数存在・保型シーソー恒等式・1次／2次モーメント評価・短い整形式生成系（定理A）を適用 | 許容データ$D$上の独立列と負号付き合計残差$-mR$を含むグラム上界（<!--chtext:gram-upper-bound-->第75章<!--/chtext-->） |
| 働き6：第XV部（<!--ch:doubling-rallis..grh-rh-completion-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->） | 二重化下界・主要不等式$(\\star)$・完結 | 有限群相関模型、基底補充・対数高さと積公式による結合（定理C）、$h_{\\mathrm{main}} \\ge 0$による余次元項消去・二尺度分解・実数補間 | [\`[Ser26]\`](../references/bibliography.md#bib-ser26) ラリス内積公式・鎖の行列式比・ヘッケ比・正則捻り族と高さ評価・補助形式生成・無条件対数冪評価を適用 | 全ディリクレ$L$関数のGRHと$\\zeta(s)$のRHの帰着完結（<!--chtext:grh-rh-completion-->第81章<!--/chtext-->） |
| 働き7：第XVI部前半（<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->） | 原版ゼータ専用解説の主要不等式$(M)$ | 四残差分解、セル指標展開・主項相殺・$u$平均恒等式、三段階誤差評価、固定した$G(x)$の長い窓評価からのRH導出 | 比較経路の仮定として [\`[Rub26]\`](../references/bibliography.md#bib-rub26) v2 の主要不等式$(M)$と$(\\mathrm{H}12)$の使用帰結・評価Bを採用し、同データ下のThm. III.2.1の帰結である評価Cを併用 | 長い窓による$\\zeta(s)$直接経路の対照（<!--chtext:grh-rh-completion-->第81章<!--/chtext-->の追加入力ではない） |

### 各部の問いのつながりと最初の命題への答え合わせ

上の表の$7$つの働きに沿って、各段階の終わりで次に何が足りなかったのか、その不足を次のどの仕組みが埋めたのか、そして最初の素数の問いへどう戻ったのかを短い流れで辿り直そう。

- **働き1：第I部（<!--ch:preface..zeta-wall-->[第1章](./ch01-preface.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->）・第II部（<!--ch:complex-powers..infinite-products-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->）・第III部（<!--ch:gamma-function..zeros-->[第12章](./ch12-gamma-function-and-reflection.md)〜[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）・第IV部（<!--ch:improper-integrals-fubini..weil-explicit-formula-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）・第V部（<!--ch:perron-distributions..zero-free-classical-wall-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）**
  第I部で素因数分解と対数微分により素数階段$\\psi(x)$を$\\zeta(s)$へ結び付けたが、実変数だけでは$s = 1$の壁を越えられなかった。そこで第II〜III部で複素解析・解析接続・関数等式$\\xi(s) = \\xi(1 - s)$を築いてリーマン予想を定式化し（<!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->）、第IV〜V部で平滑化と明示公式（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)の設計図を含む）を経て無条件の素数定理とフォン・コッホ同値性（<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->）を確立した。しかし、<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->の三角多項式の非負性による$\\operatorname{Re}(s) = 1$付近の局所評価だけでは、臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$まで零点を押し込めない壁が残った。
- **働き2：第VI部（<!--ch:polynomial-rings..frobenius-function-field-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）・第VII部（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）**
  なぜ局所評価だけでは届かない平方根誤差が別世界では証明できるのかを見るため、有限体上の多項式環と二重被覆曲線へ移り、[\`[Poo06]\`](../references/bibliography.md#bib-poo06)（§2.8.1）と[\`[Han96]\`](../references/bibliography.md#bib-han96)（Theorem 2.4）のもとで**ヘルムート・ハッセ**（Helmut Hasse）の高階微分[\`[Has1936]\`](../references/bibliography.md#bib-has1936)（<!--ch:hasse-derivatives-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)<!--/ch-->）と**セルゲイ・ステパノフ**（S. A. Stepanov）の補助多項式法[\`[Ste1969]\`](../references/bibliography.md#bib-ste1969)から曲線版RH（<!--ref:stepanov#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-stepanov-method-proof.md#thm-41-2)<!--/ref-->）を証明した。ところが決め手となった「$q$乗が足し算を保つ」性質は整数環$\\mathbb{Z}$では壊れるため、整数側にはまず零点を縛る不等式の形そのものを変える工夫が足りなかった（後のCMテータ原点微分の議論との対比は本書内の構造比較であり、歴史的影響を推定するものではない）。
- **働き3：第VIII部（<!--ch:landau-positivity..primes-in-progressions-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）・第IX部（<!--ch:gauss-sums-functional-eq..quadratic-twist-reduction-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）**
  そこで誤差を上下から挟む方針を改め、1905年の**エドムント・ランダウ**（Edmund Landau）の正値性定理[\`[Lan1905]\`](../references/bibliography.md#bib-lan1905)から**上からの片側評価だけで零点を排除する**帰着を作った。$\\zeta(s)$単独の長い窓帰着（<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->）と並び、ディリクレGRH（<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->）に向けては[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の二次ひねり同時非消滅（<!--ref:quadratic-twist-reduction#thm-51-1|第{n}章 定理 {n}.1-->[第51章 定理 51.1](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-1)<!--/ref-->）を組み込み、二次ひねり残差$R_{q_0}(x)$を十分大きい全実数で上から抑えればよい地点（<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->）まで目標を絞った。次に足りなかったのは、この$R_{q_0}(x)$の片側上界を実際に生み出す算術的な仕掛けである。
- **働き4：第X部（<!--ch:number-fields..hecke-l-functions-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）・第XI部（<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）・第XII部（<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）**
  <!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の残差（$d \\equiv 7 \\pmod 8$）に現れる重み$1 - \\chi_{-d}(p)$は、虚$2$次体$K = \\mathbb{Q}(\\sqrt{-d})$で分解する素数では$0$になり、不活性な素数$p$（$\\chi_{-d}(p) = -1$）で値$2$をとって残る（分岐素数$p = d$では値$1$）。この重みに現れる不活性素数$p$において**CMテータ級数の原点微分値の$p$進付値を大きくする**狙いを実現するため、まず第X部で数体・CM体の素イデアル分解とヘッケ$L$関数の関数等式（<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->；文献入力に[\`[Milne20]\`](../references/bibliography.md#bib-milne20)、[\`[Paulin]\`](../references/bibliography.md#bib-paulin) Thm. 10.7.2、[\`[RV99]\`](../references/bibliography.md#bib-rv99) Thm. 7-19）を整え、第XI〜XII部で格子テータ級数とモジュラー形式の零点の位数公式（<!--ref:valence-formula-eisenstein#thm-60-1|第{n}章 定理 {n}.1-->[第60章 定理 60.1](./ch60-valence-formula-and-eisenstein-series.md#thm-60-1)<!--/ref-->）を経て、エルミート格子の類数有限性（<!--ref:hermitian-class-finiteness#thm-63-1|第{n}章 定理 {n}.1-->[第63章 定理 63.1](./ch63-hermitian-reduction-and-class-finiteness.md#thm-63-1)<!--/ref-->）と有限次元・質量内積つきの代数的保型形式の空間（<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref-->、[\`[GV]\`](../references/bibliography.md#bib-gv)は定式化照合のみ）を作った。しかし舞台を用意しただけでは、微分値の付値を実際にどれだけ稼げるかも、取り出した像が$0$に潰れない保証もまだない。
- **働き5：第XIII部（<!--ch:cm-theta-behrend..admissible-data-scales-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）・第XIV部（<!--ch:theta-kernels-seesaw..gram-upper-bound-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）**
  単なる$p$整性$v_p \\ge 0$（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)）では利得が出ないため、<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->では$K$の不活性素数$p$（$p \\nmid q_1$）と相手方向を避けた非干渉座標の条件のもとで、高階微分の階数とともに伸びる$\\mathbb{C}_p$上の$p$進付値下界（分数付値を含む）を導き、相手座標との衝突損失も<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->で**フェリックス・ベーレント**（Felix A. Behrend）の球面構成[\`[Beh1946]\`](../references/bibliography.md#bib-beh1946)（<!--ref:behrend-iwasawa-tower#thm-68-2|同章 定理 {n}.2-->[同章 定理 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->・<!--ref:behrend-iwasawa-tower#lem-68-2|同補題 {n}.2-->[同補題 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#lem-68-2)<!--/ref--> (3)）により同章の範囲の不活性素数・正奇数指数ごとに半数以下へ抑えて許容データ（<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->）にまとめた。さらに像が全部$0$や少数の方向へ潰れれば上界が空回りするため、**スティーヴン・クドラ**（Stephen S. Kudla）のシーソー双対[\`[Kud84]\`](../references/bibliography.md#bib-kud84)に基づく[\`[Ser26]\`](../references/bibliography.md#bib-ser26)のシーソー恒等式（<!--ch:theta-kernels-seesaw..seesaw-theta-chains-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->）に加え、<!--ch:second-moment-preimage-->[第72章](./ch72-second-moment-and-preimage-dimension.md)<!--/ch-->の二次モーメント評価・逆像の次元上界を経て<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->の定理B（<!--ref:theta-lifts#thm-73-2|定理 {n}.2-->[定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->）で出発側$\\mathcal{H}_0$に$n$本の線形独立列$y$を確保し、<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の短い整形式生成系（分岐素数$d$や補助素数$N$の損失評価を含む）へ張り直した。その結果、不活性素数で稼いだ因子を括り出す正規化により、同じ列$y$を送った終点像$\\Theta_1 y$の座標を体自己同型$\\sigma$で移したグラム行列式すべてに共通の上界$\\exp(c)$（$\\operatorname{CovolumeLe}(y, c)$、<!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref--> (3)）の指数$c = n(h_{\\mathrm{main}} - m R + \\mathcal{E})$において、$-mR$が$n$を掛ける括弧内に生じ、同時整化の対数尺度$\\delta$（<!--ref:covolume-simultaneous-index#def-74-3|同章 定義 {n}.3-->[同章 定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->）の上界も揃った（<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->）。それでも、列$y$の終点像に対するこの共通上界$c$がいくらでも小さくなり得るなら$R$の上界は出ないため、次に足りなかったのは**同じ列$y$の終点像の側で上界と突き合わせる下からの評価**である。
- **働き6：第XV部（<!--ch:doubling-rallis..grh-rh-completion-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）**
  そこで**スティーヴン・ラリス**（Stephen Rallis）らの二重化内積公式[\`[Ral87]\`](../references/bibliography.md#bib-ral87)・[\`[PSR87]\`](../references/bibliography.md#bib-psr87)（単射性研究[\`[Ral84]\`](../references/bibliography.md#bib-ral84)とは区別される）に連なる[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の比・高さ評価と、欠けた基底の補充および数体の積公式（背景に[\`[AW45]\`](../references/bibliography.md#bib-aw45)）を結び、鎖のグラム行列式が零でないこと（<!--ref:chain-determinant-hecke-ratios#thm-77-2|第{n}章 定理 {n}.2-->[第77章 定理 77.2](./ch77-comparison-lifts-and-hecke-ratios.md#thm-77-2)<!--/ref-->）とは別に、恒等埋め込み単独のグラム行列式や個々の体積ではなく$c + 2\\delta$を直接下から抑えて、上界$c$が全$\\sigma$で同時に小さすぎることを阻んだ（<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->、定理C）。同じ列$y$の終点像に対する$c, \\delta$の上界とこの$c + 2\\delta$の下界を突き合わせ、$h_{\\mathrm{main}} \\ge 0$で余次元項を落として$-mR$から$R$の片側上界を取り出し（<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->）、巨大な第$2$尺度$x_1$に残った$2$項を[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の無条件対数冪評価で消して自然数から十分大きいすべての実数$u$へ補間することで（<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）、<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->が求めた条件をすべて満たした。

ここで出発点の<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->・<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->で立てた素数の$2$つの問いへ戻ろう。第$1$の問いであった「比$\\pi(x)/\\operatorname{Li}(x)$が$1$に近づくか」は、<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->の素数定理ですでに無条件に決着していた。

残っていた第$2$の問い「差$\\pi(x) - \\operatorname{Li}(x)$の大きさがどこまで膨らみ得るか」に対しては、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の外部入力のもとで閉じた<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->で$q' = 1$をとればリーマン予想（$\\Theta = \\frac{1}{2}$、<!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->）が得られ、無条件の同値定理である<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->（$\\Theta_0 = \\frac{1}{2}$）によって$\\pi(x) = \\operatorname{Li}(x) + O(\\sqrt{x}\\log x)$（$x \\ge 2$）と答えられる。しかも<!--ref:zero-free-classical-wall#thm-31-1|定理 {n}.1-->[定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->は双方向の同値であるため、逆にこの平方根型の誤差評価からも$\\Theta \\le \\frac{1}{2}$すなわちリーマン予想そのものへ戻ることができる。なお、1859年のリーマン原論文[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)に加えて2000年のミレニアム懸賞問題設定当時に問題がどのように定式化されていたかを確かめたい場合は、**エンリコ・ボンビエリ**（Enrico Bombieri）によるクレイ数学研究所の当初の問題解説[\`[Bom00]\`](../references/bibliography.md#bib-bom00)を参照できる。

### 検証（第XVI部後半）と素数の帰結（第XVII部）へ

働き6で[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の形式証明済み外部入力を受け取って閉じた固定法$q_0$の主経路と、働き7（**第XVI部「証明の版と検証」**前半の<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->）で$(q, d, n) = (11, 1319, 4)$の$23$の冪から出発し仮定$(\\mathrm{H}12)$と主要不等式$(M)$のもとでの含意として辿った[\`[Rub26]\`](../references/bibliography.md#bib-rub26) v2の長い窓比較経路を並べたことで、本書が自力で証明した帰着・結合の論理と、外部定理や比較用の仮定との境目がはっきり見えた。では、主経路が入力として借りた形式証明の定理群や最終結論の命題は、Lean 4のコードの中で本当に本書の解析接続された$\\zeta(s)$や$L(s, \\chi)$と同じ対象を語り、循環や隠れた公理なしに検査されているのだろうか。

同じ**第XVI部「証明の版と検証」**の後半（<!--ch:lean-verification..verification-stages-->[第84章](./ch84-lean-formal-verification.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->）ではこの問いに直接答える。まず次章<!--ch:lean-verification-->[第84章](./ch84-lean-formal-verification.md)<!--/ch-->で級数が発散する点での規約も含めて$\\zeta(s)$・$L(s, \\chi)$のコード上の定義が本書の関数と一致するかを確かめ、<!--ch:final-theorems-statement-comparison-->[第85章](./ch85-final-theorems-and-statement-comparison.md)<!--/ch-->で最終$5$定理の命題照合と循環のない導出を、<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->で証明検査器・独立チェッカーが何を検査し、形式検証の完了と人間の学術査読・認定とがどう区別されるかを確かめる。その上で最後の**第XVII部「素数の問いに帰る」**（<!--ch:unconditional-consequences..least-nonresidue-primality-->[第87章](./ch87-consequences-for-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->および<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）へ進み、法$q$の算術級数における素数の平方根誤差（<!--ch:unconditional-consequences-->[第87章](./ch87-consequences-for-primes.md)<!--/ch-->）、代数体の素イデアル計数と短い区間の素数の限界（<!--ch:abelian-dedekind-short-intervals-->[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->）、法が動く問題でも使える評価と素数判定の小さな証人（<!--ch:least-nonresidue-primality-->[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->）、そして双子素数などなお残る未解決の問い（<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）へと帰還しよう。

---

<a id="sec-83-4"></a>
## §83.4 演習問題

---

<a id="col-83-01"></a>
::: info 章末余白コラム：58個の推論を遡る——先行研究の再結合と人間による解読
#### 1. 五つの結論から遡った58個の推論

2026年11月20日にアルポゲらが原版のLean 4形式証明[\`[Alp26]\`](../references/bibliography.md#bib-alp26)を公開した直後、その巨大な証明ツリーの中で「本当に新しい考え方はどこにあり、過去のどの数学技法がどう組み合わされているのか」を読み解く試みが始まった。**レオニダス・アスキアナキス**（Leonidas Askianakis）の2026年12月1日公開論文[\`[Ask26]\`](../references/bibliography.md#bib-ask26)（§§1–4およびTable 1）はその代表的な分析の一つである。

アスキアナキスは11月20日の原版リポジトリ（$17{,}374{,}215$物理行、physical lines）を調べ、原版が証明する$5$つの最終宣言から依存関係を逆向きに辿ることで、証明の骨格を担う**$58$個の推論**を選び出して分類した（同論文Table 1）。まず第$1$の軸である先行文献との比較では、選ばれた$58$個の推論の**すべて**に既存の文献に現れる少なくとも$1$つの実質的な手法が含まれており、さらにそのうち**$48$個**については同様の目的のために推論全体を行う先行例が見つかると報告されている。

ここで2つの注意が必要である。第$1$に、この$58$個は$5$つの結論から逆算して選び出された主要な推論の集合であって、原版全体からの無作為抽出や全体割合の統計的推定ではない。第$2$に、これは数学的構造の先行例との対比であり、実際に著者がどの文献を読んで着想を得たかという歴史的影響を断定するものではない。

#### 2. 局所導出の分類と「未解決」「誤り」の違い

同論文Table 1では、これとは別の軸として「提示された入力（定理の仮定や周辺の補題）から、その推論を人間向けに局所的に導出・再構成できるか」という解読状況も分類している。その結果は、**局所導出済みが$52$個、未解決（同論文の調査報告時点で人間向けの局所導出が未完了であったもの）が$5$個、適用範囲の訂正を要するものが$1$個**（計$58$個）であった。

この数値を読む際には、表現を取り違えないことが大切である。「$58$個の推論で形式証明のすべてが証明された」わけではないのはもちろん、この「未解決$5$・範囲訂正$1$」は調査報告時点における人間による局所的な数学的再構成の進行状況を示す区分であって、**「Leanの形式証明に$5$つの論理的誤りが見つかった」という意味とはまったく異なる**。計算機による形式検証（カーネルや独立チェッカーによる型検査の通過）と、人間が一つひとつの論証の必然性を理解して書き直す作業とは別の段階に属しており、両者の区別は続く<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->で公開検証の6段階として詳しく整理する。

それにしても、なぜ先行研究に現れていた部品を並べただけでは届かなかった問題が、この組合せによって動き出したのか。象徴的な例が<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->で見た1946年のベーレントの球面構成[\`[Beh1946]\`](../references/bibliography.md#bib-beh1946)の利用である。

球面の狭義凸性で線形関係を避ける技法自体は80年前から知られていたが、アスキアナキスが分析した$58$個の推論はあくまで原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)における最終$5$宣言への依存経路から抜き出されたものであり、サーナウの短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)における定理A・B・Cの直接の経路を指すものではない。

他方で、本書の<!--ch:behrend-iwasawa-tower-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->〜<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で追った短縮版では、<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->で見た局所の不活性可除性を背景に<!--ch:behrend-iwasawa-tower..admissible-data-scales-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->で衝突座標を制御した上で、二次モーメントによる定理B（<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）で独立な列を取り出し、短い像と同時整化指数の上界を与える定理A（<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で引用）を使ってグラム行列式を上側から抑える。続いて定理C（<!--ch:doubling-rallis..chain-determinant-hecke-ratios-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->・<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->）では、行列式の積公式・ヘッケ$L$値比・高さ評価によって同じ列を下から評価する。個々の部品に先行例があっても、短縮版において**相反する上下二つの評価でまったく同じ一組の補助データを両立させる**設計にこそ、人間による解読がなお挑み続けている難しさが凝縮されている。
:::
`,n=`# 第<!--chnum:long-window-comparison-->83<!--/chnum-->章 演習問題

<a id="exr-83-1"></a>
### 問題 83.1（計算・証明｜★★☆）
<!--ref:long-window-comparison#lem-83-1|第{n}章 §{n}.1 補題 {n}.1-->[第83章 §83.1 補題 83.1](../chapters/ch83-long-window-comparison.md#lem-83-1)<!--/ref-->および<!--ref:long-window-comparison#thm-83-1|§{n}.2 定理 {n}.1-->[§83.2 定理 83.1](../chapters/ch83-long-window-comparison.md#thm-83-1)<!--/ref-->（誤差評価と窓の穴）について、次の各問に答えよ。

1. $x \\ge 2,\\ \\varepsilon > 0$に対し$x^{2 + 8\\varepsilon} \\le n \\le 2 x^{2 + 8\\varepsilon}$および$x^{1/2 - \\varepsilon} \\le m \\le x^{1/2 + \\varepsilon/2}$が成り立つとする。まず区間$[xm, n^2 x^{1/2 - \\varepsilon}]$内に必ず正整数$k \\in \\mathbb{N}$が存在することを示し、次に$xm \\le k \\le n^2 x^{1/2 - \\varepsilon}$を満たす任意の$k$に対して

   $$
   \\frac{x}{m} + \\frac{xm}{k} + m + \\frac{k}{n^2} \\le 4 x^{1/2 + \\varepsilon}
   $$

   を証明せよ。また$0 < b \\le w \\le b + \\Delta$（$\\Delta \\ge 0$）と$a > 0$に対して、

   $$
   0 \\le a(\\log w - \\log b) \\le \\frac{a\\Delta}{b}
   $$

   および任意の実数$r > 0$に対する$\\bigl\\lvert (a/r - w)_+ - (a/r - b)_+\\bigr\\rvert \\le \\Delta\\cdot\\mathbf{1}_{r \\le a/b}$を証明せよ。
2. 対数座標$u = \\log x \\ge 0$に対し、各$k \\in \\mathbb{N}$の区間$I_k := \\bigl[\\frac{7}{4}\\cdot 4^k,\\ \\frac{9}{4}\\cdot 4^k\\bigr]$上で中点$u_k := 2\\cdot 4^k$で値$1$、両端で値$0$をとる区分線形なテント関数$\\tau_k(u) := \\bigl(1 - \\frac{4}{4^k}\\lvert u - 2\\cdot 4^k\\rvert\\bigr)_+$を足し合わせて$\\tau(u) := \\sum_{k=1}^\\infty \\tau_k(u) \\in [0, 1]$とし、$f(x) := x^{1/2} + \\tau(\\log x)x^{3/4}$（$x \\ge 1$）とおく。このとき、
   - (a) すべての$k \\in \\mathbb{N}$と$Z_k := \\exp(4^k)$に対し、窓$[Z_k, Z_k^{3/2}]$上のすべての$x$で$f(x) = x^{1/2}$が成り立つ一方、任意の$\\theta < \\frac{3}{4}$に対し$\\limsup_{x \\to \\infty} f(x)/x^\\theta = +\\infty$となることを示せ。
   - (b) 非負関数$A(x) := f(x) - x^{1/2}$のメリン積分$M_A(s) := \\int_1^\\infty A(x)x^{-s-1}\\,dx$の収束軸（<!--ref:landau-positivity#def-42-1|第{n}章 定義 {n}.1-->[第42章 定義 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#def-42-1)<!--/ref--> (2)）が$\\sigma_c = \\frac{3}{4}$に等しいことを証明し、<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (2)より$s = \\frac{3}{4} \\in (0, \\infty)$が正則延長不能な実特異点になることを確かめよ。

::: details ヒント
1. 整数$k$の存在では、$n^2 x^{1/2 - \\varepsilon} - xm$をそれぞれ$n$の下界と$m$の上界で下から押さえ、共通の因子を括り出して$x \\ge 2$のときに差が$1$を超えることを確かめます。対数の上界には$t \\ge 0$での$\\log(1 + t) \\le t$、正部分の評価には$r > a/b$のとき$a/r < b \\le w$となることを用います。
2. 各$k \\ge 1$について$I_k$と対数窓$[4^k, \\frac{3}{2}\\cdot 4^k]$の端点の大小を比べ、台$I_k$どうしが互いに交わらないことを確かめます。(b)では$u = \\log x$に置換したあと、有界区間$[0, U]$と交わる$I_k$が有限個であることから広義リーマン積分を$I_N$の右端に沿う有限和の極限として評価し、$\\sigma > \\frac{3}{4}$と$\\sigma \\le \\frac{3}{4}$に分けて収束・発散を調べます。
:::

::: details 解答
1. **整数$k$の存在と4項の評価**：$n \\ge x^{2 + 8\\varepsilon}$と$m \\le x^{1/2 + \\varepsilon/2}$より、区間$[xm, n^2 x^{1/2 - \\varepsilon}]$の上端と下端の差は

   $$
   \\begin{aligned}
   n^2 x^{1/2 - \\varepsilon} - xm
   &\\ge x^{9/2 + 15\\varepsilon} - x^{3/2 + \\varepsilon/2} \\\\
   &= x^{3/2 + \\varepsilon/2}\\bigl(x^{3 + 29\\varepsilon/2} - 1\\bigr)
   \\end{aligned}
   $$

   となる。$x \\ge 2$かつ$\\varepsilon > 0$より$x^{3/2 + \\varepsilon/2} > 2^{3/2} > 1$および$x^{3 + 29\\varepsilon/2} - 1 > 2^3 - 1 = 7 > 1$であるから、区間の長さは$1$より大きく、その間に正整数$k \\in \\mathbb{N}$が少なくとも$1$個存在する（$xm \\ge x^{3/2 - \\varepsilon} > 0$）。

   次に$xm \\le k \\le n^2 x^{1/2 - \\varepsilon}$を満たす任意の$k$に対して、与えられた範囲から

   $$
   \\begin{aligned}
   \\frac{x}{m} &\\le x^{1/2 + \\varepsilon}, \\\\
   \\frac{xm}{k} &\\le \\frac{xm}{xm} = 1 \\le x^{1/2 + \\varepsilon}, \\\\
   m &\\le x^{1/2 + \\varepsilon/2} \\le x^{1/2 + \\varepsilon}, \\\\
   \\frac{k}{n^2} &\\le x^{1/2 - \\varepsilon} \\le x^{1/2 + \\varepsilon}
   \\end{aligned}
   $$

   がすべて成り立つため、和は$4 x^{1/2 + \\varepsilon}$以下である。

   **対数と正部分の評価**：$\\log w - \\log b = \\log\\bigl(1 + \\frac{w - b}{b}\\bigr)$とおくと$0 \\le \\frac{w - b}{b} \\le \\frac{\\Delta}{b}$である。すべての$t \\ge 0$で$0 \\le \\log(1 + t) \\le t$（$t = 0$で等号、導関数$\\frac{1}{1 + t} \\le 1$）が成り立つため、$0 \\le a(\\log w - \\log b) \\le \\frac{a\\Delta}{b}$を得る。

   また実数$A, B$に対し$\\lvert (A)_+ - (B)_+\\rvert \\le \\lvert A - B\\rvert$が成り立つ（双方正なら$\\lvert A - B\\rvert$、双方非正なら$0$、片方のみ正ならたとえば$A > 0 \\ge B$で$A \\le A - B$）。$r > a/b$のときは$\\frac{a}{r} - w \\le \\frac{a}{r} - b < 0$より双方の正部分が$0$であり、$r \\le a/b$のときは$A = a/r - w,\\ B = a/r - b$として差が$\\lvert b - w\\rvert \\le \\Delta$で抑えられる。

2. **(a)** 各$k \\ge 1$に対し、$I_k = [\\frac{7}{4}\\cdot 4^k, \\frac{9}{4}\\cdot 4^k]$、対数窓は$W_k := [4^k, \\frac{3}{2}\\cdot 4^k]$である。$\\frac{3}{2} < \\frac{7}{4}$かつ$\\frac{9}{4} < \\frac{7}{4}\\cdot 4 = 7$ゆえ、集合の列は

   $$
   \\begin{aligned}
   W_k \\cap I_k &= \\emptyset, \\\\
   \\max I_k = \\frac{9}{4}\\cdot 4^k &< 4^{k+1} = \\min W_{k+1} < \\frac{7}{4}\\cdot 4^{k+1} = \\min I_{k+1}
   \\end{aligned}
   $$

   と互いに交わらない。よって任意の$k$で$x \\in [Z_k, Z_k^{3/2}]$（$u = \\log x \\in W_k$）ならすべての$j$で$\\tau_j(u) = 0$、すなわち$f(x) = x^{1/2}$である。連続性は各$I_k$上で$\\tau_k$が連続（端点$0$）で各有界閉区間に有限個の$I_k$しか交わらないことから従う。一方、$x_k^* := \\exp(2\\cdot 4^k)$では$\\tau(\\log x_k^*) = \\tau_k(2\\cdot 4^k) = 1$ゆえ$f(x_k^*) > (x_k^*)^{3/4}$であり、任意の$\\theta < \\frac{3}{4}$に対し$f(x_k^*)/(x_k^*)^\\theta > (x_k^*)^{3/4 - \\theta} \\xrightarrow{k \\to \\infty} +\\infty$となる。

   **(b)** $x = e^u$（$dx/x = du$）と置換し、$A(e^u) = \\tau(u)e^{3u/4} \\ge 0$に注意する。任意の有界閉区間$[0, U]$と交わる台$I_k$は有限個に限られるため、$u \\mapsto \\tau(u)e^{(3/4 - \\sigma)u}$は$[0, \\infty)$上の連続な非負関数である。その非負性により、広義リーマン積分（<!--ref:improper-integrals-fubini#def-18-1|第{n}章 定義 {n}.1-->[第18章 定義 18.1](../chapters/ch18-improper-integrals-and-fubini.md#def-18-1)<!--/ref--> (3)）の極限は$I_N$の右端$U_N := \\frac{9}{4}\\cdot 4^N \\to \\infty$に沿う有限和の極限に一致し、台$I_k$が互いに交わらないことから

   $$
   \\begin{aligned}
   \\int_1^\\infty A(x)\\,x^{-\\sigma - 1}\\,dx
   &= \\lim_{N \\to \\infty}\\int_0^{U_N} \\tau(u)\\,e^{(3/4 - \\sigma)u}\\,du \\\\
   &= \\lim_{N \\to \\infty}\\sum_{k=1}^N \\int_{I_k} \\tau_k(u)\\,e^{(3/4 - \\sigma)u}\\,du
   \\end{aligned}
   $$

   となる（複素数$s = \\sigma + it$に対しては被積分関数の絶対値が$\\sigma$のみに依存する上式に帰着するため、絶対収束域も$\\sigma$のみで決まる）。

   $\\sigma > \\frac{3}{4}$とおき$\\delta := \\sigma - \\frac{3}{4} > 0$とすれば、$I_k$上で$0 \\le \\tau_k(u) \\le 1$かつ台$I_k$が互いに交わらないことより、任意の$N \\in \\mathbb{N}$で部分和は$\\int_0^\\infty e^{-\\delta u}\\,du = \\frac{1}{\\delta} < \\infty$で上から抑えられる。したがって$\\sigma_c \\le \\frac{3}{4}$である。

   逆に$\\sigma \\le \\frac{3}{4}$のときは、各$I_k \\subset [0, \\infty)$上で$e^{(3/4 - \\sigma)u} \\ge 1$が成り立ち、三角形の面積が$\\int_{I_k}\\tau_k(u)\\,du = \\frac{1}{2}\\cdot\\bigl(\\frac{2}{4}\\cdot 4^k\\bigr)\\cdot 1 = \\frac{1}{4}\\cdot 4^k \\ge 1$であるから、級数$\\sum_{k=1}^\\infty \\int_{I_k}\\tau_k(u)\\,e^{(3/4 - \\sigma)u}\\,du = +\\infty$が発散する。ゆえに$\\sigma_c = \\frac{3}{4}$が従う。有限実数$\\sigma_c = \\frac{3}{4}$を得たので、<!--ref:landau-positivity#thm-42-1|第{n}章 定理 {n}.1-->[第42章 定理 42.1](../chapters/ch42-landau-positivity-and-oscillation.md#thm-42-1)<!--/ref--> (2)により$M_A(s)$は実点$s = \\frac{3}{4} \\in (0, \\infty)$のいかなる開近傍へも正則延長できない実特異点をもつ。これに対し、平滑化残差$G(x)$のメリン変換$F(s)$は<!--ref:smoothed-reduction#lem-43-1|第{n}章 補題 {n}.1-->[第43章 補題 43.1](../chapters/ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref--> (3)により$\\mathbb{C}$上有理型かつ正の実軸上で正則であり、$s = \\frac{3}{4}$で特異となる$M_A(s)$とはこの点が根本的に異なる。
:::

---

<a id="exr-83-2"></a>
### 問題 83.2（証明｜★★☆）
<!--ref:long-window-comparison#sec-83-2|§{n}.2-->[§83.2](../chapters/ch83-long-window-comparison.md#sec-83-2)<!--/ref-->および<!--ref:long-window-comparison#sec-83-3|§{n}.3-->[§83.3](../chapters/ch83-long-window-comparison.md#sec-83-3)<!--/ref-->における短縮版経路との比較について、次の各問に答えよ。

1. 法$q = 1$（主指標$\\chi_{0, 1} = \\mathbf{1}$）と素数$d \\equiv 7 \\pmod 8$に対し、<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->の関数$H(s)$・定数$c_1 = H(1)$・残差$R_1(x)$を考える。<!--ref:smoothed-reduction#lem-43-1|第{n}章 補題 {n}.1-->[第43章 補題 43.1](../chapters/ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref-->の証明中に示した$h(s) := (s - 1)\\zeta(s)$の導関数値$h'(1) = \\gamma_{\\mathrm{E}}$を用いて$c_1 = c_{\\chi_d} - (1 + \\gamma_{\\mathrm{E}})$が成り立つことを示し、すべての実数$x \\ge 1$について

   $$
   x\\,R_1(x) = G(x) - G_{\\chi_d}(x)
   $$

   が成り立つことを証明せよ（ここで$G_{\\chi_d}$は$\\chi_{-d} = \\chi_d$に対する<!--ref:original-main-inequality-cells#def-82-1|第{n}章 定義 {n}.1-->[第82章 定義 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref--> (1)の残差である）。これにより、$R_1(x) \\le x^{\\beta - 1}$と$x R_1(x) \\le x^\\beta$の規格化の違いを確かめよ。
2. 二尺度分解から実数上界を導く<!--ch:main-inequality..grh-rh-completion-->[第80章](../chapters/ch80-main-inequality-and-completion.md)〜[第81章](../chapters/ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->の算術的骨格を簡略化した模型で検算しよう。正実数$a, m, f > 0$、$b > 1$、および正整数$\\#T, D_s \\in \\mathbb{N}$が$\\#T\\log b \\ge D_s$を満たし、実数$R, R_{q_0}(x), R_{q_0}(x_1), R_1(x_1)$が

   $$
   \\begin{aligned}
   R &= a\\Bigl(\\#T\\bigl(R_{q_0}(x) - R_{q_0}(x_1)\\bigr) + D_s R_1(x_1)\\Bigr), \\\\
   m R &\\le f a (\\log b)^5
   \\end{aligned}
   $$

   を満たすとする。
   - (a) 上の条件から片側評価

     $$
     R_{q_0}(x) \\le R_{q_0}(x_1) + (\\log b)\\,\\lvert R_1(x_1)\\rvert + \\frac{f(\\log b)^5}{m\\,\\#T}
     $$

     が成り立つことを証明せよ。
   - (b) さらに、$R_{q_0}, R_1\\colon [1, \\infty) \\to \\mathbb{R}$は$\\varepsilon$や補助データの選び方とは独立に先に固定された実数値関数であると仮定する（(a)で任意の実数として扱った点とは異なる）。この固定した$R_{q_0}, R_1$に対し、任意の$0 < \\varepsilon < \\frac{1}{100}$ごとに$\\varepsilon$に依存する閾値$X(\\varepsilon) \\ge 1$が存在して、すべての実数$x \\ge X(\\varepsilon)$に対して（$x$および$\\varepsilon$に依存してよい）第$2$尺度$x_1 \\ge 1$、正実数$a, m, f > 0,\\ b > 1$、正整数$\\#T, D_s \\in \\mathbb{N}$、および実数$R \\in \\mathbb{R}$が存在し、(2)の条件ならびに$\\log b \\in [x^\\varepsilon, x^\\varepsilon + 1]$、$\\frac{f}{\\#T} \\le x^{20\\varepsilon}$、$m \\ge x^{1/2 - \\varepsilon}$、$\\lvert R_{q_0}(x_1)\\rvert \\le \\exp(-x^{\\varepsilon/12})$および$\\lvert R_1(x_1)\\rvert \\le \\exp(-x^{\\varepsilon/12})$を満たすとする。このとき任意の$\\beta \\in (\\frac{1}{2}, 1)$に対し、十分大きなすべての実数$x$で$R_{q_0}(x) \\le x^{\\beta - 1}$が従うことを証明せよ。

::: details ヒント
1. $q = 1$のとき法$1$の指標は$\\mathbf{1}$ただ$1$つであり、<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->の$H(1)$から$c_1$を求めます。$R_1(x)$の両辺に$x$を掛けると$x\\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr)_+$が$\\bigl(\\frac{x}{n} - 1\\bigr)_+$へ移るので、主項を$G(x)$側と$G_{\\chi_d}(x)$側へ振り分けます。
2. (a) $R$の上界式を整理して両辺を$a\\,\\#T$で割り、$\\frac{D_s}{\\#T} \\le \\log b$と絶対値不等式を用います。(b)では$R_{q_0}, R_1$が$\\varepsilon$や補助データと独立に固定された関数であることに注意し、目標の$\\beta \\in (\\frac{1}{2}, 1)$に応じて$\\varepsilon$を十分小さく選んでからその$\\varepsilon$に対するデータ存在仮定を適用し、指数減衰する項と$m$から来る負冪の項を$x \\to \\infty$で$x^{\\beta - 1}$と比べます。
:::

::: details 解答
1. $q = 1$では$\\varphi(1) = 1$かつ法$1$の指標は$\\psi = \\mathbf{1}$ただ$1$つであり、<!--ref:quadratic-twist-reduction#lem-51-1|第{n}章 補題 {n}.1-->[第51章 補題 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#lem-51-1)<!--/ref--> (2)より$L^*(s, \\mathbf{1}) = (s - 1)\\zeta(s) = h(s)$（$s = 1$での値は$h(1) = 1$）、$L^*(s, \\chi_d) = L(s, \\chi_d)$である。したがって<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->の$H(s)$に$s = 1$を代入すると、<!--ref:smoothed-reduction#lem-43-1|第{n}章 補題 {n}.1-->[第43章 補題 43.1](../chapters/ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref--> (3)の証明にある$h(1) = 1,\\ h'(1) = \\gamma_{\\mathrm{E}}$から

   $$
   c_1 = H(1) = \\frac{L'(1, \\chi_d)}{L(1, \\chi_d)} - \\frac{h'(1)}{h(1)} - 1 = c_{\\chi_d} - (1 + \\gamma_{\\mathrm{E}})
   $$

   を得る。次にすべての実数$x \\ge 1$に対して$x\\bigl(\\frac{1}{n} - \\frac{1}{x}\\bigr)_+ = \\bigl(\\frac{x}{n} - 1\\bigr)_+$（$1 \\le n \\le x$は$\\frac{x}{n} - 1 \\ge 0$と同値）であるから、<!--ref:quadratic-twist-reduction#def-51-1|定義 {n}.1-->[定義 51.1](../chapters/ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref--> (2)の$R_1(x)$の両辺に$x$を掛けると

   $$
   \\begin{aligned}
   x\\,R_1(x)
   &= \\sum_{n = 1}^{\\infty}\\Lambda(n)\\bigl(1 - \\chi_d(n)\\bigr)\\left(\\frac{x}{n} - 1\\right)_+ - x\\log x - c_1 x \\\\
   &= \\left(\\sum_{n = 1}^{\\infty}\\Lambda(n)\\left(\\frac{x}{n} - 1\\right)_+ - x\\log x + (1 + \\gamma_{\\mathrm{E}})x\\right) \\\\
   &\\quad - \\left(\\sum_{n = 1}^{\\infty}\\Lambda(n)\\chi_d(n)\\left(\\frac{x}{n} - 1\\right)_+ + c_{\\chi_d} x\\right) \\\\
   &= G(x) - G_{\\chi_d}(x)
   \\end{aligned}
   $$

   が成り立つ。$x \\ge 1 > 0$ゆえ、$R_1(x) \\le x^{\\beta - 1}$は両辺に$x$を掛けた$x R_1(x) \\le x^\\beta$と同値である。なお$d \\equiv 7 \\pmod 8$だけでは一般に<!--ref:original-main-inequality-cells#def-82-1|第{n}章 定義 {n}.1-->[第82章 定義 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref--> (2)の$(q, d)$条件を満たさないため、さらに$d \\equiv 7 \\pmod{16}$かつ$q \\equiv 3 \\pmod 8,\\ q \\mid (d + 1)$となる奇素数$q \\ne d$をとってそのような組を選べば、二行の表においてこの右辺$G(x) - G_{\\chi_d}(x)$は<!--ex:original-main-inequality-cells#exr-82-2|第{n}章 問題 {n}.2-->[第82章 問題 82.2](./ex82.md#exr-82-2)<!--/ex--> (2)の全$2n$セル残差和$\\sum_{i \\in \\{0, 1\\} \\times H} R_i(x)$と一致する。

2. **(a)** 仮定$m R \\le f a(\\log b)^5$と$m > 0$から$R \\le \\frac{f a(\\log b)^5}{m}$である。$R$の展開式を代入して両辺を正数$a\\,\\#T > 0$で割ると、

   $$
   R_{q_0}(x) - R_{q_0}(x_1) + \\frac{D_s}{\\#T}R_1(x_1) \\le \\frac{f(\\log b)^5}{m\\,\\#T}
   $$

   となる。移項し、$0 < \\frac{D_s}{\\#T} \\le \\log b$および$-R_1(x_1) \\le \\lvert R_1(x_1)\\rvert$を用いれば、

   $$
   \\begin{aligned}
   R_{q_0}(x)
   &\\le R_{q_0}(x_1) - \\frac{D_s}{\\#T}R_1(x_1) + \\frac{f(\\log b)^5}{m\\,\\#T} \\\\
   &\\le R_{q_0}(x_1) + (\\log b)\\,\\lvert R_1(x_1)\\rvert + \\frac{f(\\log b)^5}{m\\,\\#T}
   \\end{aligned}
   $$

   を得る。

   **(b)** $R_{q_0}, R_1$は$\\varepsilon$や補助データの選び方とは独立に固定された実数値関数である。そこで任意の$\\beta \\in (\\frac{1}{2}, 1)$を先に固定し、$\\varepsilon \\in (0, \\frac{1}{100})$を

   $$
   \\begin{aligned}
   -\\frac{1}{2} + 26\\varepsilon &< \\beta - 1 \\\\
   \\text{すなわち } 0 < \\varepsilon &< \\min\\!\\left(\\frac{1}{100},\\ \\frac{\\beta - 1/2}{26}\\right)
   \\end{aligned}
   $$

   となるように選ぶ。この$\\varepsilon$に対して仮定を適用すると、$\\varepsilon$に依存する閾値$X(\\varepsilon)$以上のすべての実数$x \\ge \\max(2, X(\\varepsilon))$（ここで$\\log b \\le x^\\varepsilon + 1 \\le 2 x^\\varepsilon$）において、$x, \\varepsilon$に応じて選べる$x_1$とデータに対して(a)が成り立ち、右辺の各項は

   $$
   \\begin{aligned}
   R_{q_0}(x_1) &\\le \\lvert R_{q_0}(x_1)\\rvert \\le \\exp\\bigl(-x^{\\varepsilon/12}\\bigr), \\\\
   (\\log b)\\,\\lvert R_1(x_1)\\rvert &\\le 2 x^\\varepsilon \\exp\\bigl(-x^{\\varepsilon/12}\\bigr), \\\\
   \\frac{f(\\log b)^5}{m\\,\\#T} &\\le x^{20\\varepsilon}\\cdot\\frac{32 x^{5\\varepsilon}}{x^{1/2 - \\varepsilon}} = 32 x^{-1/2 + 26\\varepsilon}
   \\end{aligned}
   $$

   と上から抑えられる。ここで$\\delta_0 := (\\beta - 1) - (-\\frac{1}{2} + 26\\varepsilon) = \\beta - \\frac{1}{2} - 26\\varepsilon > 0$とおくと、$x \\to \\infty$のとき

   $$
   \\begin{aligned}
   x^{1 - \\beta}\\bigl(1 + 2x^\\varepsilon\\bigr)\\exp\\bigl(-x^{\\varepsilon/12}\\bigr) &\\to 0, \\\\
   32 x^{-\\delta_0} &\\to 0
   \\end{aligned}
   $$

   である。したがって十分大きなすべての$x$で和は$x^{\\beta - 1}$以下となり、$R_{q_0}(x) \\le x^{\\beta - 1}$が従う。
:::
`,a={};export{a as figures,n as rawExerciseMarkdown,e as rawMarkdown};
