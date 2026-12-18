const $=`# 第<!--chnum:admissible-data-scales-->69<!--/chnum-->章 許容データの尺度設計と分解素数の選択——二尺度パラメータの存在定理

<!--ref:behrend-iwasawa-tower#thm-68-2|第{n}章 定理 {n}.2-->[第68章 定理 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->は、条件\`(68.4)\`のもとで疎な集合$T \\subseteq \\Phi_-$を構成する一般的な道具を与えた。しかし$x = 5$の検算で確かめた通り、前章末で選んだ箱$(n, H) = (3, 5)$では大きさ$5^3 = 125$に由来して$\\#T \\le 125$にとどまり、$D_s = 3\\ell_0 2^s = 6561 \\cdot 2^{44}$に対して窓条件$\\log b \\in [x^\\varepsilon, x^\\varepsilon + 1]$（$0 < \\varepsilon < 1/100$）と個数条件$\\#T \\log b \\ge D_s$を同時には満たせない。そこで本章では動く自然数$x \\ge 2$に応じて全パラメータの尺度を具体的に設計し（<!--ref:admissible-data-scales#sec-69-1|§{n}.1-->[§69.1](#sec-69-1)<!--/ref-->）、対数窓内に合同条件付きの素数が存在すること自体は原典[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の外部結果として用いたうえで、十分大きな$x$に対してその適用仮定に加えて分解素数$p_0$と$p_1$の積$M$、および別に選ぶ素数$N$の相対ノルム表示まで一組のデータ上に同時に実現できることを示す（<!--ref:admissible-data-scales#sec-69-2|§{n}.2-->[§69.2](#sec-69-2)<!--/ref-->〜<!--ref:admissible-data-scales#sec-69-3|§{n}.3-->[§69.3](#sec-69-3)<!--/ref-->）。

ここで設計に組み込む三つの工夫が、後の評価のどこに効くかを先に押さえておこう。

第$1$に、<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->で組むテータリフト鎖の段数$m$を$x$に応じて$\\sqrt{x} \\le m < 2\\sqrt{x}$と$\\sqrt{x}$程度にとることで、$\\log b \\asymp x^\\varepsilon$に対して主項に現れる$\\varphi(q_0)(\\log b)^6 / m$の規模を$x^{-1/2 + 6\\varepsilon}$へ小さくする。

第$2$に、衝突を避けようとして集合$T$を疎にしすぎ、法$q_0$への還元写像の繊維の大きさ$D_s = \\#\\Phi_+ = \\#\\Phi_-$に対する比$D_s / \\#T$が大きくなると、$\\#T$個の座標の和から単一の残差を取り出す割り算でせっかくの利得を失ってしまうため、個数条件$\\#T \\log b \\ge D_s$によって比$D_s / \\#T$を$\\log b$以下に抑える。

第$3$に、$T$の外に軽い重みを置いても重み比が小さいというだけで誤差が消えるわけではなく、大きな副尺度$x_1 = \\lfloor \\exp(x^{\\varepsilon/6}) \\rfloor$での副尺度項が別に残るため、後で固定法に対する無条件の対数任意冪評価を別途適用して抑えられるよう$x_1$を大きくとっておく（二尺度分解と副尺度項の評価は<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で行う）。

<a id="sec-69-1"></a>
## §69.1 尺度と疎集合の個数

::: prereq
### 漸近記号と暗黙定数の依存関係 | <!--ref:arithmetic-abel#def-2-4|第{n}章 定義 {n}.4-->[第2章 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->
記号$\\ll, \\asymp, o(\\cdot)$の定義、および暗黙定数がどのパラメータに依存するかを添字または本文で明記する規約。

### 二次ひねり残差の片側帰着と閾値$X_d$ | <!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 定理 {n}.2-->[第51章 定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->
$(q_0, d_0, \\beta)$を固定し、各素数$d$ごとに閾値$X_d$以遠で片側上界を用いる帰着順序。

### 円分CM体$E$と根判別式$\\mathrm{rd}_E$ | <!--ref:cm-theta-behrend#def-66-1|第{n}章 定義 {n}.1-->[第66章 定義 66.1](./ch66-cm-theta-and-inert-divisibility.md#def-66-1)<!--/ref-->・<!--ref:cm-theta-behrend#sec-66-1|§{n}.1-->[§66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->
標準エルミート空間、CM型$\\Phi$、および$E$の根判別式$\\mathrm{rd}_E = \\lvert d_E \\rvert^{1/[E:\\mathbb{Q}]}$。

### 円分CM体の繊維と疎集合の構成 | <!--ref:behrend-iwasawa-tower#prop-68-1|第{n}章 命題 {n}.1-->[第68章 命題 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-68-2|定理 {n}.2-->[定理 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->
$\\#\\Phi_\\pm = D_s$、$\\varphi(q_1) = D_s \\varphi(q_0)$、および条件\`(68.4)\`による疎集合$T$の構成。
:::

ここからは補助組$P = (q_0, d)$と実数$\\varepsilon \\in (0, 1/100)$を固定し、動く自然数$x$に応じてテータリフト鎖に必要なパラメータ一式を組む。

**ルーク・サーナウ**（Luke Sernau）の形式証明[\`[Ser26]\`](../references/bibliography.md#bib-ser26)では、後続の解析・算術評価が直接入力として受け取る一般の許容組\`New.Data\`と、具体的な$2$冪・$3$冪などの尺度選択のもとで条件を課す\`New.Parameters.IsAdmissibleData\`とが区別されている。対応する数学的解説は**マイケル・ルビンスタイン**（Michael Rubinstein）[\`[Rub26]\`](../references/bibliography.md#bib-rub26)の短縮版解説 v1.5.15 にある。すべての\`New.Data\`の定義に「最小の$2$冪・$3$冪」といった具体的な選び方が入っているわけではない。次の定義 69.1は後者の具体的な尺度選択と基本条件の組を定式化したものであり、\`New.Data\`がさらに要求する追加の尺度不等式群は、十分大きな$x$において同じ選択から従う別の帰結として命題 69.1の直後で個別に確かめる。

構成の手順は「固定した$P = (q_0, d)$と$\\varepsilon$に対し、十分大きな$x$をとって基本尺度$(m, r, s, L, q_2)$と体$E$を定め $\\to$ 疎集合$T$と重み$(b, a, \\kappa_\\tau)$を決め $\\to$ 分解素数対$p_0, p_1$から$M = \\alpha\\overline{\\alpha}$を作り $\\to$ $(\\bar{\\kappa}, M, \\mathrm{rd}_E)$から定まる窓$[\\log N_-, \\log N_- + \\sqrt{\\log b}]$内で素数$N = \\beta\\overline{\\beta}$を選ぶ」という一方向の順序になっている。

<a id="def-69-1"></a>
> **定義 69.1（許容データ）**
> 補助組$P = (q_0, d)$（$18480 \\mid q_0$、素数$d \\equiv q_0/2 - 1 \\pmod{q_0}$、$K = \\mathbb{Q}(\\sqrt{-d})$）と実数$\\varepsilon \\in (0, \\frac{1}{100})$を固定し、自然数$x \\ge 2$をとる。
>
> 1. **基本尺度**：
>
>    $$
>    \\begin{aligned}
>    W &:= x^{\\varepsilon/6}, \\\\
>    x_1 &:= \\lfloor \\exp W \\rfloor
>    \\end{aligned}
>    $$
>
>    とおき、$m$を$\\sqrt{x}$以上の最小の$2$冪（$m = 2^{\\lceil \\frac{1}{2}\\log_2 x \\rceil}$）、$r$を$x^5$以上の最小の$3$冪（$r = 3^{\\lceil 5\\log_3 x \\rceil}$）と定める。これらを用いて、$s \\in \\mathbb{N}$および関連尺度を
>
>    $$
>    \\begin{aligned}
>    2^s &:= m^{22}, & k &:= r + 1 - m, \\\\
>    t &:= 5r, & L &:= kt, \\\\
>    q_2 &:= (q_0 d)^{s + 6} &&
>    \\end{aligned}
>    $$
>
>    と定める（$m$が$2$冪ゆえ$s = 22\\lceil \\frac{1}{2}\\log_2 x \\rceil \\in \\mathbb{N}$であり、よって$\\ell_0, D_s, q_1, E, \\Phi, \\Phi_-$は<!--ref:behrend-iwasawa-tower#def-68-1|第{n}章 定義 {n}.1-->[第68章 定義 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#def-68-1)<!--/ref-->により確定する）。
> 2. **重み尺度$b, a$と重み分布$\\kappa$**：
>    $b \\in \\mathbb{N}$を$\\exp(x^\\varepsilon)$を厳密に超える最小の$q_1 x_1$の正の倍数と定め、$a := xb$とおく。$\\log b$が窓
>
>    $$
>    \\log b \\in \\bigl[x^\\varepsilon,\\ x^\\varepsilon + 1\\bigr] \\tag{69.1}
>    $$
>
>    に入ることを要請する。また$T \\subseteq \\Phi_-$は上限$L = kt$まで疎であり、かつ要素数の下界
>
>    $$
>    \\#T \\log b \\ge D_s \\tag{69.2}
>    $$
>
>    を満たすものとする。これに対し各$\\tau \\in \\Phi$上の重み$\\kappa_\\tau \\in \\mathbb{N}$を
>
>    $$
>    \\kappa_\\tau := \\begin{cases} b & (\\tau \\in T), \\\\ a / x_1 & (\\tau \\in \\Phi \\setminus T) \\end{cases}
>    $$
>
>    （$q_1 x_1 \\mid b$より$a / x_1 = x(b / x_1) \\in \\mathbb{N}$である）と定め、全$\\Phi$にわたる幾何平均を$\\bar{\\kappa} := \\left(\\prod_{\\tau \\in \\Phi} \\kappa_\\tau\\right)^{1/\\varphi(q_1)}$とおく。
> 3. **分解素数対$p_0, p_1$と数$M$**：
>    相異なる素数$p_0, p_1 \\in [b^{10}, b^{11}]$であって$p_0 \\equiv p_1 \\equiv 1 \\pmod{q_2^2}$を満たすものが存在し、さらに$M := p_0 p_1$が$K$の代数的整数$\\alpha \\in \\mathcal{O}_K$とその共役$\\overline{\\alpha} = \\tau_E(\\alpha)$を用いて$M = \\alpha\\overline{\\alpha}$と書ける。
> 4. **素数$N$の窓と相対ノルム表示**：
>    <!--ref:cm-theta-behrend#def-66-1|第{n}章 定義 {n}.1-->[第66章 定義 66.1](./ch66-cm-theta-and-inert-divisibility.md#def-66-1)<!--/ref-->で定めた円分CM体$E = K(e(1/q_1))$の拡大次数を$n_E := [E : \\mathbb{Q}] = 2\\varphi(q_1)$、体判別式を$d_E$とし、根判別式を$\\mathrm{rd}_E := \\lvert d_E \\rvert^{1/n_E}$とおく（$16 \\mid q_1$より$E$は$d_E > 0$の総虚CM体ゆえ$\\mathrm{rd}_E = d_E^{1/n_E}$であり、その上界評価は<!--ref:admissible-data-scales#sec-69-2|§{n}.2-->[§69.2](#sec-69-2)<!--/ref-->で証明する）。下端$\\log N_-$を
>
>    $$
>    \\log N_- := m\\log\\bar{\\kappa} + (m - 1)\\log\\!\\left(\\frac{M\\,\\mathrm{rd}_E}{2\\pi}\\right) - \\frac{15}{2}\\log b \\tag{69.3}
>    $$
>
>    と定める。このとき素数$N \\in \\mathcal{P}$が存在して、$N \\equiv 1 \\pmod{q_2^2}$、窓条件
>
>    $$
>    \\log N \\in \\bigl[\\log N_-,\\ \\log N_- + \\sqrt{\\log b}\\bigr]
>    $$
>
>    を満たし、かつ$E$の代数的整数$\\beta \\in \\mathcal{O}_E$とその内在的複素共役$\\overline{\\beta} := \\tau_E(\\beta)$によって
>
>    $$
>    N = \\beta\\overline{\\beta}
>    $$
>
>    と表される。なお$N = \\beta\\overline{\\beta} \\in \\mathbb{Q}$は$E/E^+$の相対ノルムであり、有理数体への絶対ノルム$\\mathrm{N}_{E/\\mathbb{Q}}(\\beta) = N^{\\varphi(q_1)}$ではない。

$b$を$\\exp(x^\\varepsilon)$を超える最小の$q_1 x_1$の倍数にとることで、$q_1 x_1 \\mid b$から$\\Phi \\setminus T$上の重み$a/x_1 = x(b/x_1)$が正整数になり、$b$と$a/x_1$がともに$q_1$の倍数になると同時に、$\\exp(x^\\varepsilon)$からの丸め幅が高々$q_1 x_1$に抑えられる。さらに$x_1 = \\lfloor \\exp(x^{\\varepsilon/6}) \\rfloor$、$a = xb$、$q_1 \\ll_{q_0} x^{11}\\log x$、および$\\exp(x^\\varepsilon)$という尺度の選択によって、$x \\to \\infty$で$\\Phi \\setminus T$と$T$の重み比$(a/x_1)/b = x/x_1$も丸め幅の比$q_1 x_1/\\exp(x^\\varepsilon)$もともに$0$へ近づく。また式\`(69.2)\`の$\\#T \\log b \\ge D_s$は、疎な配置を保って大きな重み$b$を置ける場所$T$の必要な個数を確保する条件であり、式\`(69.3)\`に現れる$\\mathrm{rd}_E = \\lvert d_E \\rvert^{1/n_E}$は体判別式$d_E$そのものでも尺度$r$との積でもなく単一の根判別式（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Parameters.logLevelMin\`）である。

### 尺度の漸近評価と疎集合条件\`(69.1)\`・\`(69.2)\`の証明

定義 69.1の諸条件のうち、尺度評価と条件\`(69.1)\`, \`(69.2)\`は<!--ref:behrend-iwasawa-tower#thm-68-2|第{n}章 定理 {n}.2-->[第68章 定理 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->から初等的に証明できる。暗黙定数が絶対定数か$q_0, \\varepsilon$に依存するかを区別して示そう。

<a id="prop-69-1"></a>
> **命題 69.1（尺度の漸近評価と疎集合の個数条件の充足）**
> 定義 69.1の記号（固定した$P = (q_0, d)$と$0 < \\varepsilon < \\frac{1}{100}$）のもとで、次が成り立つ。
>
> 1. **基本尺度のオーダー（絶対定数による評価）**：すべての自然数$x \\ge 2$に対して、
>
>    $$
>    \\begin{aligned}
>    \\sqrt{x} &\\le m < 2\\sqrt{x}, \\\\
>    x^5 &\\le r < 3x^5, \\\\
>    x^{11} &\\le 2^s < 2^{22} x^{11}, \\\\
>    L &= kt \\asymp x^{10}, \\\\
>    \\ell_0 &\\ll \\log x
>    \\end{aligned}
>    $$
>
>    が成り立つ（ここに現れる$\\asymp$と$\\ll$の暗黙定数は$q_0, d, \\varepsilon$のいずれにも依らない絶対定数である）。
> 2. **窓\`(69.1)\`と疎集合$T$の構成\`(69.2)\`**：十分大きなすべての自然数$x \\ge X_0(q_0, \\varepsilon)$に対して$\\log b \\in [x^\\varepsilon, x^\\varepsilon + 1]$が成立する。さらに次元$n$と桁上限$H$を
>
>    $$
>    \\begin{aligned}
>    n &:= \\left\\lfloor \\frac{22}{\\varepsilon} \\right\\rfloor + 1, \\\\
>    H &:= \\left\\lfloor \\frac{2^{s/n}}{2\\ell_0} \\right\\rfloor
>    \\end{aligned}
>    $$
>
>    と選べば、$n$は$\\varepsilon$のみに依存する固定整数で$\\frac{22}{\\varepsilon} < n$を満たし、十分大きなすべての$x \\ge X_0(q_0, \\varepsilon)$に対して<!--ref:behrend-iwasawa-tower#thm-68-2|第{n}章 定理 {n}.2-->[第68章 定理 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->の仮定\`(68.4)\`および構成される集合$T$の個数条件$\\#T \\log b \\ge D_s$がともに成り立つ。

**証明.** **(1)** $m$は$\\sqrt{x}$以上最小の$2$冪ゆえ$\\sqrt{x} \\le m < 2\\sqrt{x}$、$r$は$x^5$以上最小の$3$冪ゆえ$x^5 \\le r < 3x^5$である。$2^s = m^{22}$に代入して$x^{11} \\le 2^s < 2^{22} x^{11}$を得る。また$x \\ge 2$より$m < 2\\sqrt{x} \\le \\frac{1}{2}x^5 \\le \\frac{r}{2}$（$x^{9/2} \\ge 2^{9/2} > 4$）であるから$\\frac{r}{2} < k = r + 1 - m \\le r$となり、$t = 5r$と合わせて$\\frac{5}{2}x^{10} < L = kt < 45 x^{10}$すなわち$L \\asymp x^{10}$を得る。さらに$2^s < 2^{22}x^{11}$と$x \\ge 2$における$22 \\le \\frac{22}{\\log 2}\\log x$および$\\frac{33}{\\log 2} < 48$（$\\log 2 > 0.69 > \\frac{33}{48}$）から$s < 22 + 11\\log_2 x \\le \\frac{33}{\\log 2}\\log x < 48\\log x$であるから、<!--ref:behrend-iwasawa-tower#prop-68-1|第{n}章 命題 {n}.1-->[第68章 命題 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref--> (1)より$\\ell_0 \\le 81 s < 3888\\log x \\ll \\log x$となる。

**(2)** まず式\`(69.1)\`を示す。$b$の最小性から$\\exp(x^\\varepsilon) < b \\le \\exp(x^\\varepsilon) + q_1 x_1$である。(1)と<!--ref:behrend-iwasawa-tower#prop-68-1|第{n}章 命題 {n}.1-->[第68章 命題 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref--> (1)より$q_1 = 3\\ell_0 2^s q_0 \\ll q_0 x^{11}\\log x$、かつ$x_1 \\le \\exp W = \\exp(x^{\\varepsilon/6})$ゆえ、

$$
\\frac{q_1 x_1}{\\exp(x^\\varepsilon)} \\ll q_0\\, x^{11}(\\log x) \\exp(W - x^\\varepsilon)
$$

を得る。十分大きな$x$では$x^\\varepsilon - x^{\\varepsilon/6} \\ge \\frac{1}{2}x^\\varepsilon$が成り立ち、$\\exp(W - x^\\varepsilon) = \\exp(x^{\\varepsilon/6} - x^\\varepsilon)$は任意の固定した$A > 0$に対して$x^{-A}$より速く$0$に近づくため、右辺は$x \\to \\infty$で$0$に収束する。したがって十分大きな$x$で$q_1 x_1 < (e - 1)\\exp(x^\\varepsilon)$となり、$b \\le \\exp(x^\\varepsilon) + q_1 x_1 < \\exp(x^\\varepsilon + 1)$が従う。よって式\`(69.1)\`の$\\log b \\in [x^\\varepsilon, x^\\varepsilon + 1]$が成り立つ。

次に条件\`(68.4)\`を確かめる。$n = \\lfloor 22/\\varepsilon \\rfloor + 1 > 22/\\varepsilon > 2200$に対し、(1)より$\\frac{2^{s/n}}{2\\ell_0} \\gg \\frac{x^{11/n}}{\\log x} \\xrightarrow{x \\to \\infty} +\\infty$であるから、十分大きな$x$で$\\frac{2^{s/n}}{2\\ell_0} \\ge 2$となり、$H \\ge 1$かつ

$$
\\frac{2^{s/n}}{4\\ell_0} \\le H \\le \\frac{2^{s/n}}{2\\ell_0}
$$

を満たす。右側を$n$乗すれば$(2\\ell_0 H)^n \\le 2^s$であり、また(1)から$2\\ell_0(L + 1) \\ll x^{10}\\log x$に対し$2^s \\ge x^{11}$ゆえ、十分大きな$x$で$2\\ell_0(L + 1) < 2^s$も成り立つ。

よって<!--ref:behrend-iwasawa-tower#thm-68-2|第{n}章 定理 {n}.2-->[第68章 定理 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->が適用でき、得られる疎集合$T \\subseteq \\Phi_-$は$\\#T \\ge H^{n-2}/n$を満たす。$\\log b \\ge x^\\varepsilon$、$D_s = 3\\ell_0 2^s$、および$2^s < 2^{22} x^{11}$を用いると、

$$
\\begin{aligned}
\\frac{\\#T \\log b}{D_s}
&\\ge \\frac{x^\\varepsilon}{3n \\ell_0 2^s} \\left(\\frac{2^{s/n}}{4\\ell_0}\\right)^{n-2} \\\\
&= \\frac{16}{3n \\cdot 4^n}\\,\\frac{\\ell_0}{\\ell_0^n}\\,\\frac{x^\\varepsilon}{(2^s)^{2/n}} \\\\
&> \\frac{16}{3n \\cdot 4^n \\cdot 2^{44/n}}\\,\\frac{x^{\\varepsilon - 22/n}}{\\ell_0^{n-1}}
\\end{aligned}
$$

となる。$\\delta := \\varepsilon - \\frac{22}{n} > 0$は$\\varepsilon$のみによる正定数、$\\ell_0^{n-1} \\ll_\\varepsilon (\\log x)^{n-1}$は対数の固定べきであるため、右辺は$x \\to \\infty$で$+\\infty$へ発散する。ゆえに十分大きなすべての$x \\ge X_0(q_0, \\varepsilon)$に対して$\\#T \\log b \\ge D_s$が成り立つ。$\\blacksquare$

### \`New.Data\`の追加尺度条件

[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data\`では、補助組$P = (q_0, d)$のみに依存する定数$c(P) > 0$（\`P.constantBound\`）とともに、次の$6$つの追加尺度条件が要請される：

$$
\\begin{aligned}
10^{12} c(P) &\\le \\log\\log b, & 100\\log\\log b &\\le \\log x, \\\\
x^{10^6} &\\le x_1, & x_1^{10^6} &\\le b, \\\\
(\\log x_1)^6 &\\le \\log b, & s &\\le 32\\log x.
\\end{aligned}
$$

これらはいずれも定義 69.1の尺度選択と命題 69.1から、十分大きな$x$に対して次のように従う：
- **$s \\le 32\\log x$**：命題 69.1 (1)の$2^s < 2^{22}x^{11}$から$s < 22 + \\frac{11}{\\log 2}\\log x$であり、$\\frac{11}{\\log 2} \\approx 15.87 < 32$ゆえ十分大きな$x$で成り立つ。
- **$(\\log x_1)^6 \\le \\log b$**：$1 \\le x_1 = \\lfloor \\exp W \\rfloor \\le \\exp W$（$W = x^{\\varepsilon/6}$）より$0 \\le \\log x_1 \\le x^{\\varepsilon/6}$、$6$乗して$(\\log x_1)^6 \\le x^\\varepsilon < \\log b$（$b > \\exp(x^\\varepsilon)$）が従う。
- **$x^{10^6} \\le x_1$および$x_1^{10^6} \\le b$**：十分大きな$x$では$x_1 > \\exp W - 1 > \\exp(W - 1)$かつ$10^6 \\log x \\le x^{\\varepsilon/6} - 1 < \\log x_1$、さらに$10^6 \\log x_1 \\le 10^6 x^{\\varepsilon/6} \\le x^\\varepsilon \\le \\log b$となるから双方成り立つ。
- **$10^{12} c(P) \\le \\log\\log b$および$100\\log\\log b \\le \\log x$**：式\`(69.1)\`より十分大きな$x$（$x^\\varepsilon \\ge 1$）で$x^\\varepsilon \\le \\log b \\le x^\\varepsilon + 1 \\le 2x^\\varepsilon$、よって$\\varepsilon\\log x \\le \\log\\log b \\le \\varepsilon\\log x + \\log 2$が成り立つ。左側から十分大きな$x$で$10^{12} c(P) \\le \\varepsilon\\log x \\le \\log\\log b$が従い、右側から仮定$0 < \\varepsilon < \\frac{1}{100}$（すなわち$100\\varepsilon < 1$）により十分大きな$x$で$100\\log\\log b \\le 100\\varepsilon\\log x + 100\\log 2 \\le \\log x$が従う。

なお、命題 69.1の閾値$X_0$は$q_0$と$\\varepsilon$に依存して決まるが、<!--ref:admissible-data-scales#sec-69-2|§{n}.2-->[§69.2](#sec-69-2)<!--/ref-->の有界ノルム整イデアルの候補数・根判別式評価および<!--ref:admissible-data-scales#sec-69-3|§{n}.3-->[§69.3](#sec-69-3)<!--/ref-->の素数窓で法$q_2 = (q_0 d)^{s+6}$を扱う際に$d$への依存が入る。この順序は、<!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 定理 {n}.2-->[第51章 定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->が固定した$\\beta > \\frac{1}{2}$に対して剰余類$d \\equiv d_0 \\pmod{q_0}$の各素数$d$ごとに閾値$X_d$が異なってよいことと整合する。ただし$\\varepsilon$は本章で導入したパラメータであり、<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->には現れない。

---

<a id="sec-69-2"></a>
## §69.2 分解素数のノルム表示と根判別式・窓下端の評価

::: prereq
### 有限群の位数とラグランジュの定理 | <!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->
有限加法群$G$における任意の元の位数（$\\#G$倍が$0$になること）。

### 虚$2$次体の整基底・素イデアル分解と絶対ノルム | <!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->・<!--ref:prime-ideal-factorization#lem-53-1|第{n}章 補題 {n}.1-->[第53章 補題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#lem-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-1|定理 {n}.1-->[定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->
$K = \\mathbb{Q}(\\sqrt{-d})$の整基底$(1, \\omega)$と体ノルム、与えられたイデアルを含む整イデアルの有限性、包含と整除の同値性・逆イデアルによる消去、および絶対ノルムの乗法性と単項イデアルのノルム公式。

### トレース判別式・整基底とCM体の複素埋め込み | <!--ref:number-fields#def-52-2|第{n}章 定義 {n}.2-->[第52章 定義 52.2](./ch52-number-fields-and-inert-primes.md#def-52-2)<!--/ref-->・<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->・<!--ref:hermitian-lattices#sec-62-1|第{n}章 §{n}.1-->[第62章 §62.1](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-1)<!--/ref-->・<!--ref:cm-theta-behrend#sec-66-1|第{n}章 §{n}.1-->[第66章 §66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->
代数体のトレース判別式、基底変換則$\\operatorname{disc}(\\mathcal{E}) = (\\det P)^2 d_E$、整数環$\\mathcal{O}_E$の$\\mathbb{Z}$-基底の存在、CM体における有理トレースと全複素埋め込みの和の一致、および$K \\cap \\mathbb{Q}(e(1/q_1)) = \\mathbb{Q}$による複素埋め込みの構成。

### 虚$2$次体と円分体の素数分解法則 | <!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref-->
$p \\equiv 1 \\pmod d$の$K$での分解、および$p \\equiv 1 \\pmod{q_1}$の円分体$K_{q_1}$での完全分解。

### ガウス数体$\\mathbb{Q}(i)$の二平方和公式 | <!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->
ヤコビの二平方和公式$r_2(N) = 4\\sum_{a \\mid N}\\chi_{-4}(a)$。

### 許容データの定義と尺度評価 | <!--ref:admissible-data-scales#def-69-1|§{n}.1 定義 {n}.1-->[§69.1 定義 69.1](#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](#prop-69-1)<!--/ref-->
基本尺度・$q_2$・窓\`(69.3)\`、および尺度評価と\`(69.1)\`, \`(69.2)\`の充足。
:::

<!--ref:admissible-data-scales#sec-69-1|§{n}.1-->[§69.1](#sec-69-1)<!--/ref-->では<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](#prop-69-1)<!--/ref-->により、十分大きな$x$に対して基本尺度と疎集合$T$の個数条件\`(69.1)\`, \`(69.2)\`が満たされることを示した。次に立ちはだかるのは<!--ref:admissible-data-scales#def-69-1|定義 {n}.1-->[定義 69.1](#def-69-1)<!--/ref-->の条件(3), (4)の2つの問題である。第1に、$K = \\mathbb{Q}(\\sqrt{-d})$のイデアル類数は一般に$1$とは限らないため、分解素数$1$個だけでは$p = \\alpha_0\\overline{\\alpha}_0$という表示を保証できず、何個の分解素数を集めれば積$M = p_0 p_1 = \\alpha\\overline{\\alpha}$を作れるかを確定しなければならない。第2に、式\`(69.3)\`が定める窓下端$\\log N_-$には拡大次数とともに変わる根判別式$\\mathrm{rd}_E$と未選択の$M = p_0 p_1$が入るため、後の素数選択に向けて$(p_0, p_1)$の選び方に依存しない一様な上下界を押さえる必要がある。本節ではまずこれら2つを代数・評価の両面から片付け、補題 69.1としてまとめよう。

### 分解素数の積と窓素数のノルム表示

まずは素数が見つかれば初等的に閉じる代数部分を先に押さえる。$K = \\mathbb{Q}(\\sqrt{-d})$ではイデアル類数が$1$とは限らないため、個々の分解素数$p$を単独で$p = \\alpha_0\\overline{\\alpha}_0$と書けるとは限らない。しかし、次のように$K$の整基底と鳩の巣原理だけで、$\\mathrm{N}(J) \\le C_K$を満たす非零整イデアル$J \\subseteq \\mathcal{O}_K$の候補数$h = h(d)$（類数そのものではない）に対し、相異なる分解素数$h + 1$個から共通の補助イデアル$J$をもつ$2$個を選び、選んだ一方の素イデアルと他方の共役の積を単項イデアルにできる（これは[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`Parameters.exists_prime_pair_norm\`内の論法を、一般のイデアル類群の有限性を使わずに具体化したものである）。

1. **有界ノルムの整イデアル$J$による因数切り出し**
   <!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (2)より$\\mathcal{O}_K$は整基底$(1, \\omega)$（$\\omega = \\frac{1 + \\sqrt{-d}}{2}$）をもつ。定数$C_K := (1 + \\lvert\\iota_K(\\omega)\\rvert)^2$とおく（$d$のみに依存）。
   $K$で$p\\mathcal{O}_K = \\mathfrak{p}\\overline{\\mathfrak{p}}$（$\\mathrm{N}(\\mathfrak{p}) = p$）と分解する素数$p$に対し、上の素イデアル$\\mathfrak{p}$をひとつ選ぶ。整数対$(u, v)$（$0 \\le u, v \\le \\lfloor\\sqrt{p}\\rfloor$）の個数は$(\\lfloor\\sqrt{p}\\rfloor + 1)^2 > p = \\#(\\mathcal{O}_K/\\mathfrak{p})$であるから、$u + v\\omega$を$\\mathfrak{p}$で還元すると鳩の巣原理により同じ剰余類に落ちる相異なる$2$組$(u_1, v_1) \\ne (u_2, v_2)$が見つかる。
   このとき差$\\gamma := (u_1 - u_2) + (v_1 - v_2)\\omega \\in \\mathcal{O}_K$は$\\gamma \\ne 0$かつ$\\gamma \\in \\mathfrak{p}$を満たし、$\\lvert\\iota_K(\\gamma)\\rvert \\le \\sqrt{p}(1 + \\lvert\\iota_K(\\omega)\\rvert)$である。したがって<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (2)より$\\gamma\\mathcal{O}_K = \\mathfrak{p}J$となる非零整イデアル$J \\subseteq \\mathcal{O}_K$が存在し、<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1), (2)および<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (1)より、

   $$
   p\\,\\mathrm{N}(J) = \\mathrm{N}(\\mathfrak{p})\\,\\mathrm{N}(J) = \\mathrm{N}(\\gamma\\mathcal{O}_K) = \\lvert\\iota_K(\\gamma)\\rvert^2 \\le p\\,C_K
   $$

   すなわち$1 \\le \\mathrm{N}(J) \\le C_K$が成り立つ。
2. **候補イデアルの有限性と積の単項化**
   指数$n := \\mathrm{N}(J) = \\#(\\mathcal{O}_K/J)$の加法商群$\\mathcal{O}_K/J$では<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref--> (1)より任意の元の$n$倍が$0$になるから$n\\mathcal{O}_K \\subseteq J$であり、<!--ref:prime-ideal-factorization#lem-53-1|第{n}章 補題 {n}.1-->[第53章 補題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#lem-53-1)<!--/ref--> (1)より各$n \\le \\lfloor C_K \\rfloor$ごとに$n\\mathcal{O}_K$を含む整イデアルは有限個に限られる。よって$\\mathrm{N}(J) \\le C_K$を満たす非零整イデアル$J \\subseteq \\mathcal{O}_K$の候補数$h = h(d) \\in \\mathbb{N}$（$K$のイデアル類数そのものではなく有界ノルム整イデアルの総数）は有限である。

   したがって$K$で分解する相異なる$h + 1$個の素数があれば、鳩の巣原理によりそのうちの相異なる二つの素数が同じ整イデアルを共有する<!--mn:mn-69-1-->。

   ::: margin mn-69-1 | 共通の補助イデアルによる単項化 | 二つの素数が同じ整イデアルを共有する
   $K$の類数が$1$とは限らないため、素数$p_0$単独では上の素イデアルが単項にならず$p_0 = \\alpha_0\\overline{\\alpha}_0$と書けるとは限りません（別の虚$2$次体$\\mathbb{Q}(\\sqrt{-5})$の整数環$\\mathbb{Z}[\\sqrt{-5}]$で分解素数$3$の上の素イデアルが非単項になる例は<!--ex:prime-ideal-factorization#exr-53-1|第{n}章 問題 {n}.1-->[第53章 問題 53.1](../exercises/ex53.md#exr-53-1)<!--/ex-->で確認しました）。しかし共通の補助イデアル$J$をもつ$2$素数を選べば、選んだ一方の素イデアル$\\mathfrak{p}_0$と他方の共役$\\overline{\\mathfrak{p}}_1$の積$\\mathfrak{p}_0\\overline{\\mathfrak{p}}_1$が単項イデアルになります。
   :::

   その$2$素数を$p_0 \\ne p_1$、選んだ素イデアルを$\\mathfrak{p}_0, \\mathfrak{p}_1$、共通の整イデアルを$J$とすると、ある$\\gamma_0, \\gamma_1 \\in \\mathcal{O}_K \\setminus \\{0\\}$に対して$\\gamma_0\\mathcal{O}_K = \\mathfrak{p}_0 J$かつ$\\gamma_1\\mathcal{O}_K = \\mathfrak{p}_1 J$が成り立つ。ここで$p_1\\mathcal{O}_K = \\mathfrak{p}_1\\overline{\\mathfrak{p}}_1$を掛けると

   $$
   (p_1\\gamma_0)\\mathcal{O}_K = \\mathfrak{p}_1\\overline{\\mathfrak{p}}_1\\mathfrak{p}_0 J = (\\mathfrak{p}_0\\overline{\\mathfrak{p}}_1)(\\gamma_1\\mathcal{O}_K)
   $$

   より$p_1\\gamma_0 \\in \\gamma_1\\mathcal{O}_K$すなわち$\\alpha := \\frac{p_1\\gamma_0}{\\gamma_1} \\in \\mathcal{O}_K \\setminus \\{0\\}$となり、<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (2)で逆イデアルを掛けて$\\gamma_1\\mathcal{O}_K$を消去すれば$\\mathfrak{p}_0\\overline{\\mathfrak{p}}_1 = \\alpha\\mathcal{O}_K$を得る。<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1), (2)と<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (1)により絶対ノルムをとれば

   $$
   \\alpha\\overline{\\alpha} = \\mathrm{N}(\\alpha\\mathcal{O}_K) = \\mathrm{N}(\\mathfrak{p}_0)\\,\\mathrm{N}(\\overline{\\mathfrak{p}}_1) = p_0 p_1 = M
   $$

   が従う。

3. **法$q_2^2$での分解条件と$N = \\beta\\overline{\\beta}$**
   $q_1 = 2^s 3^{\\lfloor\\log_3 s\\rfloor + 5} q_0$において$\\lfloor\\log_3 s\\rfloor \\le s$かつ$6 \\mid q_0$であるから、$q_1 \\mid q_0^{s + 6} \\mid (q_0 d)^{s + 6} = q_2$であり、また明らかに$d \\mid q_2$である。ゆえに$p \\equiv 1 \\pmod{q_2^2}$を満たす素数$p$は$p \\equiv 1 \\pmod{q_1}$かつ$p \\equiv 1 \\pmod d$（奇素数）を満たし、<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (2)および<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (1)より円分体$K_{q_1}$と$K$の双方で完全分解する。
   さらに素数$N \\equiv 1 \\pmod{q_2^2}$では$4 \\mid 16 \\mid q_0 \\mid q_2$より$N \\equiv 1 \\pmod 4$となるため、<!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref--> (3)（ヤコビの二平方和公式）により

   $$
   r_2(N) = 4\\bigl(\\chi_{-4}(1) + \\chi_{-4}(N)\\bigr) = 4(1 + 1) = 8 > 0
   $$

   が成り立ち、$N = u^2 + v^2$を満たす整数$u, v \\in \\mathbb{Z}$が存在する。$4 \\mid q_1$より$i = e(1/4) \\in \\mathcal{O}_E$であり$\\tau_E(i) = -i$ゆえ、$\\beta := u + iv \\in \\mathcal{O}_E$とおけば$\\beta\\overline{\\beta} = u^2 + v^2 = N$を得る。

ここまでで、法$q_2^2$で$1$に合同な素数の候補さえあれば、$M = \\alpha\\overline{\\alpha}$を得るには相異なる$h + 1$個から$2$つ、$N = \\beta\\overline{\\beta}$には$1$個の素数でよいことが分かった。残るのはこの候補を本当に選べる区間かどうかであり、次は式\`(69.3)\`から確かめる。

### 幾何平均重み$\\bar{\\kappa}$・根判別式$\\mathrm{rd}_E$と窓下端$\\log N_-$の評価

<!--ref:admissible-data-scales#def-69-1|定義 {n}.1-->[定義 69.1](#def-69-1)<!--/ref--> (4)の式\`(69.3)\`には$\\log\\bar{\\kappa}$、根判別式$\\mathrm{rd}_E$、および未確定の積$M = p_0 p_1$が含まれるため、$x$や$T \\subseteq \\Phi$、個々の分解素数対$(p_0, p_1) \\in [b^{10}, b^{11}]^2$の選び方に依らない暗黙定数で$\\log N_-$を$x^{1/2 + \\varepsilon}$の上下界に挟む評価を順に示そう。

1. **幾何平均重み$\\log\\bar{\\kappa}$の上下界**：
   定義 69.1 (2)および$\\#\\Phi = \\varphi(q_1)$、$a/x_1 = x b/x_1$から、$\\theta := \\#T/\\varphi(q_1) \\in [0, 1]$とおくと

   $$
   \\log\\bar{\\kappa} = \\frac{1}{\\varphi(q_1)}\\sum_{\\tau \\in \\Phi} \\log \\kappa_\\tau = \\theta\\log b + (1 - \\theta)\\log\\!\\left(\\frac{xb}{x_1}\\right) = \\log b + (1 - \\theta)\\log\\!\\left(\\frac{x}{x_1}\\right)
   $$

   が成り立つ。十分大きな$x$では$x_1 = \\lfloor \\exp(x^{\\varepsilon/6}) \\rfloor \\ge x \\ge 1$ゆえ$\\log(x/x_1) \\le 0$であり、$0 \\le 1 - \\theta \\le 1$および$x_1 \\le \\exp(x^{\\varepsilon/6})$から

   $$
   \\log b - x^{\\varepsilon/6} \\le \\log b - \\log\\!\\left(\\frac{x_1}{x}\\right) \\le \\log\\bar{\\kappa} \\le \\log b
   $$

   を得る。とくに式\`(69.1)\`（$\\log b \\in [x^\\varepsilon, x^\\varepsilon + 1]$）および$0 < \\varepsilon < \\frac{1}{100}$により、十分大きな$x$で$\\log\\bar{\\kappa} \\in [x^\\varepsilon - x^{\\varepsilon/6},\\ x^\\varepsilon + 1]$すなわち$\\log\\bar{\\kappa} \\asymp x^\\varepsilon$となる。

2. **代数的整数の$\\mathbb{Q}$-基底とトレース行列式による$d_E > 0$および$\\mathrm{rd}_E$の評価**：
   $\\zeta := e(1/q_1)$とおく。<!--ref:cm-theta-behrend#sec-66-1|第{n}章 §{n}.1-->[第66章 §66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->で示した通り$K \\cap \\mathbb{Q}(\\zeta) = \\mathbb{Q}$であるから、$[\\mathbb{Q}(\\zeta) : \\mathbb{Q}] = \\varphi(q_1)$かつ$n_E = [E : \\mathbb{Q}] = 2\\varphi(q_1)$である。また$\\zeta^{q_1} - 1 = 0$および$(\\sqrt{-d})^2 + d = 0$より$\\zeta, \\sqrt{-d} \\in \\mathcal{O}_E$であり、よって$n_E$個の元の組

   $$
   \\mathcal{E} = (e_1, \\dots, e_{n_E}) := \\bigl(1, \\zeta, \\dots, \\zeta^{\\varphi(q_1)-1},\\ \\sqrt{-d}, \\zeta\\sqrt{-d}, \\dots, \\zeta^{\\varphi(q_1)-1}\\sqrt{-d}\\bigr) \\subset \\mathcal{O}_E
   $$

   はすべて代数的整数からなる$E$の$\\mathbb{Q}$-基底をなす（ここで$\\mathcal{E}$が$\\mathcal{O}_E$の$\\mathbb{Z}$-整基底そのものであることは仮定しない；実際、$\\frac{1 + \\sqrt{-d}}{2} \\in \\mathcal{O}_K \\subseteq \\mathcal{O}_E$の存在などにより一般には$\\mathbb{Z}$-張りが真部分格子になり得る）。

   <!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (3)により整数環$\\mathcal{O}_E$には$\\mathbb{Z}$-基底$\\mathcal{B} = (b_1, \\dots, b_{n_E})$が存在し、$\\mathcal{E} \\subset \\mathcal{O}_E$から各$e_i$は$\\mathcal{B}$の$\\mathbb{Z}$-線形結合として$e_i = \\sum_{j=1}^{n_E} P_{ji} b_j$（$P \\in M_{n_E}(\\mathbb{Z})$）と表せる。$\\mathcal{E}$が$\\mathbb{Q}$-基底ゆえ$\\det P \\in \\mathbb{Z} \\setminus \\{0\\}$、したがって$(\\det P)^2 \\in \\mathbb{Z}_{\\ge 1}$であり、<!--ref:number-fields#def-52-2|第{n}章 定義 {n}.2-->[第52章 定義 52.2](./ch52-number-fields-and-inert-primes.md#def-52-2)<!--/ref-->および<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (2)の変換則から

   $$
   \\operatorname{disc}(\\mathcal{E}) := \\det\\bigl(\\mathrm{Tr}_{E/\\mathbb{Q}}(e_i e_j)\\bigr)_{1 \\le i,j \\le n_E} = (\\det P)^2\\,d_E
   $$

   が従う。また$16 \\mid q_1$より$E$は実埋め込みを持たない総虚CM体であり、全$n_E$個の複素埋め込み$E \\hookrightarrow \\mathbb{C}$は$r_2 := n_E/2 = \\varphi(q_1)$組の複素共役対$(\\sigma_1, \\overline{\\sigma_1}, \\dots, \\sigma_{r_2}, \\overline{\\sigma_{r_2}})$に並ぶ。<!--ref:hermitian-lattices#sec-62-1|第{n}章 §{n}.1-->[第62章 §62.1](./ch62-hermitian-lattices-and-definite-unitary.md#sec-62-1)<!--/ref-->で示した通りCM体$E$の有理トレースは全複素埋め込みの和$\\mathrm{Tr}_{E/\\mathbb{Q}}(\\gamma) = \\sum_{\\sigma\\colon E \\hookrightarrow \\mathbb{C}} \\sigma(\\gamma)$に一致する（上の基底$\\mathcal{E}$の各元の積についても$\\sum_\\sigma \\sigma(e_i e_j) = \\mathrm{Tr}_{E/\\mathbb{Q}}(e_i e_j)$である）。したがって任意の組$\\mathcal{V} = (v_1, \\dots, v_{n_E}) \\in E^{n_E}$とその埋め込み行列$M_{\\mathcal{V}} := \\bigl(\\sigma(v_j)\\bigr)_{\\sigma, j} \\in M_{n_E}(\\mathbb{C})$に対し、複素共役をとらない転置行列\${}^t M_{\\mathcal{V}}$との積が$({}^t M_{\\mathcal{V}} M_{\\mathcal{V}})_{ij} = \\sum_\\sigma \\sigma(v_i)\\sigma(v_j) = \\mathrm{Tr}_{E/\\mathbb{Q}}(v_i v_j)$を与え、$\\operatorname{disc}(\\mathcal{V}) = \\det({}^t M_{\\mathcal{V}} M_{\\mathcal{V}}) = (\\det M_{\\mathcal{V}})^2$が成り立つ。とくに整基底$\\mathcal{B}$について$d_E = \\det({}^t M_{\\mathcal{B}} M_{\\mathcal{B}}) = (\\det M_{\\mathcal{B}})^2$であり、各共役対$k \\in \\{1, \\dots, r_2\\}$の実部行$\\bigl(\\operatorname{Re}\\sigma_k(b_j)\\bigr)_{1 \\le j \\le n_E}$と虚部行$\\bigl(\\operatorname{Im}\\sigma_k(b_j)\\bigr)_{1 \\le j \\le n_E}$を第$2k - 1$行・第$2k$行に並べた実行列$A \\in M_{n_E}(\\mathbb{R})$を作ると、各$2$行ブロックは$\\begin{pmatrix} \\sigma_k(b_j) \\\\ \\overline{\\sigma_k}(b_j) \\end{pmatrix} = \\begin{pmatrix} 1 & i \\\\ 1 & -i \\end{pmatrix}\\begin{pmatrix} \\operatorname{Re}\\sigma_k(b_j) \\\\ \\operatorname{Im}\\sigma_k(b_j) \\end{pmatrix}$を満たす。$\\det\\begin{pmatrix} 1 & i \\\\ 1 & -i \\end{pmatrix} = -2i$より$\\det M_{\\mathcal{B}} = (-2i)^{r_2}\\det A$であり、$16 \\mid q_1$より$8 \\mid \\varphi(q_1) = r_2$（とくに$r_2$は偶数）ゆえ$(-4)^{r_2} = 4^{r_2} > 0$となる。よって<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (3)の$d_E \\in \\mathbb{Z} \\setminus \\{0\\}$と$\\det A \\in \\mathbb{R}$から$d_E = (\\det M_{\\mathcal{B}})^2 = (-4)^{r_2}(\\det A)^2 = 4^{r_2}(\\det A)^2 \\in \\mathbb{Z}_{\\ge 1}$すなわち$d_E \\ge 1$を得る。ゆえに

   $$
   1 \\le d_E \\le (\\det P)^2 d_E = \\operatorname{disc}(\\mathcal{E})
   $$

   が成り立つ。

   次に$\\operatorname{disc}(\\mathcal{E})$を$M_{\\mathcal{E}} = \\bigl(\\sigma(e_j)\\bigr)_{\\sigma, j}$の列だけで上から押さえよう。$E$の各複素埋め込み$\\sigma\\colon E \\hookrightarrow \\mathbb{C}$に対して$\\sigma(\\zeta)$は$1$の冪根（$\\lvert\\sigma(\\zeta)\\rvert = 1$）、$\\sigma(\\sqrt{-d}) = \\pm i\\sqrt{d}$（$\\lvert\\sigma(\\sqrt{-d})\\rvert = \\sqrt{d}$）であるから、すべての$e_j \\in \\mathcal{E}$および埋め込み$\\sigma$で$\\lvert\\sigma(e_j)\\rvert \\le \\sqrt{d}$が成り立つ。したがって$M_{\\mathcal{E}}$のどの列ベクトル$\\mathbf{m}_j \\in \\mathbb{C}^{n_E}$も、$\\mathbb{C}^{n_E}$の標準エルミート内積$\\langle \\mathbf{u}, \\mathbf{v} \\rangle := \\sum_\\sigma \\overline{u_\\sigma} v_\\sigma$に関するノルム平方$\\lVert \\mathbf{m}_j \\rVert^2 = \\sum_\\sigma \\lvert\\sigma(e_j)\\rvert^2 \\le n_E d$を満たす（$\\zeta^k$の列は$n_E$、$\\zeta^k\\sqrt{-d}$の列は$n_E d$に等しい）。$(\\det M_{\\mathcal{E}})^2 = \\operatorname{disc}(\\mathcal{E}) \\ge 1$より列$\\mathbf{m}_1, \\dots, \\mathbf{m}_{n_E}$は$\\mathbb{C}$上一次独立であるから、グラム＝シュミット直交化$\\mathbf{m}_j^\\perp := \\mathbf{m}_j - \\sum_{l=1}^{j-1} \\langle \\mathbf{q}_l, \\mathbf{m}_j \\rangle \\mathbf{q}_l$、$\\mathbf{q}_j := \\mathbf{m}_j^\\perp / \\lVert \\mathbf{m}_j^\\perp \\rVert$を施すと、正規直交列からなるユニタリ行列$Q = (\\mathbf{q}_1, \\dots, \\mathbf{q}_{n_E})$（$Q^* Q = I_{n_E}$より$\\lvert\\det Q\\rvert = 1$）と対角成分$R_{jj} = \\lVert \\mathbf{m}_j^\\perp \\rVert$の上三角行列$R$で$M_{\\mathcal{E}} = QR$と書ける。直交分解$\\lVert \\mathbf{m}_j \\rVert^2 = \\lVert \\mathbf{m}_j - \\mathbf{m}_j^\\perp \\rVert^2 + \\lVert \\mathbf{m}_j^\\perp \\rVert^2 \\ge \\lVert \\mathbf{m}_j^\\perp \\rVert^2$により直交化で各列の長さは伸びない（アダマールの不等式）ため、

   $$
   \\operatorname{disc}(\\mathcal{E}) = \\lvert\\det M_{\\mathcal{E}}\\rvert^2 = \\prod_{j=1}^{n_E} \\lVert \\mathbf{m}_j^\\perp \\rVert^2 \\le \\prod_{j=1}^{n_E} \\lVert \\mathbf{m}_j \\rVert^2 \\le (n_E d)^{n_E} \\le (n_E^2 d)^{n_E}
   $$

   が得られる。両辺の$n_E$乗根と対数をとると

   $$
   1 \\le \\mathrm{rd}_E = d_E^{1/n_E} \\le n_E^2 d \\implies 0 \\le \\log\\mathrm{rd}_E \\le \\log(n_E^2 d)
   $$

   となる。ここで$n_E = 2\\varphi(q_1) \\le 2 q_1$かつ命題 69.1 (1), (2)の証明より$q_1 = 3\\ell_0 2^s q_0 \\ll q_0 x^{11}\\log x$であるから、十分大きな$x$で

   $$
   0 \\le \\log\\mathrm{rd}_E \\le \\log(n_E^2 d) \\le 2\\log(2 q_1) + \\log d \\ll_{q_0, d} \\log x
   $$

   が成り立つ（暗黙定数は$q_0, d$のみに依存し$x$には依らない）。

3. **窓下端$\\log N_-$の$p_0, p_1$に関する一様評価**：
   $p_0, p_1 \\in [b^{10}, b^{11}]$となる任意の組に対し$M = p_0 p_1 \\in [b^{20}, b^{22}]$すなわち$\\log M \\in [20\\log b, 22\\log b]$が成り立つ。上の$\\log\\bar{\\kappa} \\in [\\log b - W, \\log b]$（$W = x^{\\varepsilon/6}$）および$0 \\le \\log\\mathrm{rd}_E \\le \\log(n_E^2 d)$を式\`(69.3)\`に代入すると、まず上からは

   $$
   \\log N_- \\le m\\log b + m\\bigl(22\\log b + \\log(n_E^2 d) - \\log(2\\pi)\\bigr) \\le 23\\,m\\log b + m\\log(n_E^2 d)
   $$

   と抑えられる。下からは$x \\ge 4$で$m \\ge \\sqrt{x} \\ge 2$ゆえ$m - 1 \\ge \\frac{1}{2}m$であり、$\\log\\mathrm{rd}_E \\ge 0$と合わせて

   $$
   \\log N_- \\ge m(\\log b - W) + \\frac{m}{2}\\bigl(20\\log b - \\log(2\\pi)\\bigr) - \\frac{15}{2}\\log b \\ge m\\bigl(11\\log b - W - \\log(2\\pi)\\bigr) - \\frac{15}{2}\\log b
   $$

   を得る。命題 69.1 (1), (2)により$\\sqrt{x} \\le m < 2\\sqrt{x}$かつ$\\log b \\in [x^\\varepsilon, x^\\varepsilon + 1]$、また$W = x^{\\varepsilon/6} = o(x^\\varepsilon)$、$\\log(n_E^2 d) \\ll_{q_0, d} \\log x = o(x^\\varepsilon)$であるから、十分大きな$x$では$p_0, p_1 \\in [b^{10}, b^{11}]$の取り方に依らず一様に

   $$
   \\log N_- \\asymp_{q_0, d, \\varepsilon} x^{1/2 + \\varepsilon}
   $$

   が成立する（上下界の暗黙定数は$q_0, d, \\varepsilon$のみに依存し、$x, T, (p_0, p_1)$には依らない）。

以上の代数的構成と漸近評価を、次節の素数選択へ引き渡す補題としてまとめておく（仮定を一切省かず明記する）。

<a id="lem-69-1"></a>
> **補題 69.1（分解素数のノルム表示・根判別式・窓下端の一様評価）**
> 補助組$P = (q_0, d)$（$q_0 \\in \\mathbb{N}$、$18480 \\mid q_0$、素数$d \\equiv q_0/2 - 1 \\pmod{q_0}$、$K = \\mathbb{Q}(\\sqrt{-d})$）と実数$\\varepsilon \\in (0, \\frac{1}{100})$を固定する。各自然数$x \\ge 2$に対して<!--ref:admissible-data-scales#def-69-1|定義 {n}.1-->[定義 69.1](#def-69-1)<!--/ref--> (1), (2)および<!--ref:behrend-iwasawa-tower#def-68-1|第{n}章 定義 {n}.1-->[第68章 定義 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#def-68-1)<!--/ref-->に従って$W, x_1, m, r, s, q_2, q_1, E, n_E = 2\\varphi(q_1), d_E, \\mathrm{rd}_E, \\Phi, b, a$を定め、任意の部分集合$T \\subseteq \\Phi$に対し<!--ref:admissible-data-scales#def-69-1|定義 {n}.1-->[定義 69.1](#def-69-1)<!--/ref--> (2)の重み$\\kappa_\\tau$と幾何平均$\\bar{\\kappa}$を定める。このとき次が成り立つ。
>
> 1. **法$q_2^2$での完全分解と相対ノルム表示**：
>    すべての$x \\ge 2$に対して$q_1 \\mid q_2$かつ$d \\mid q_2$が成り立ち、$p \\equiv 1 \\pmod{q_2^2}$を満たす任意の素数$p$は円分体$K_{q_1}$と$K$の双方で完全分解する。さらに$d$のみに依存する自然数$h = h(d) \\in \\mathbb{N}$（有界ノルム整イデアルの候補数）が存在して、$K$で分解する互いに相異なる任意の$h + 1$個の素数の中から相異なる$2$素数$p_0 \\ne p_1$と$\\alpha \\in \\mathcal{O}_K \\setminus \\{0\\}$を選んで$M := p_0 p_1 = \\alpha\\overline{\\alpha}$（$\\overline{\\alpha} = \\tau_E(\\alpha)$）と表せる。また$N \\equiv 1 \\pmod{q_2^2}$を満たす任意の素数$N$に対して$\\beta \\in \\mathcal{O}_E$が存在し、$N = \\beta\\overline{\\beta}$（$\\overline{\\beta} = \\tau_E(\\beta)$）と表せる。
> 2. **体判別式の正値性と根判別式の上界**：
>    すべての$x \\ge 2$に対して$d_E \\in \\mathbb{Z}_{\\ge 1}$かつ$1 \\le \\mathrm{rd}_E = d_E^{1/n_E} \\le n_E^2 d$が成り立ち、十分大きな$x$に対して$0 \\le \\log\\mathrm{rd}_E \\le \\log(n_E^2 d) \\ll_{q_0, d} \\log x$を満たす（暗黙定数は$x$に依らない）。
> 3. **幾何平均重みと窓下端$\\log N_-$の一様評価**：
>    $(P, \\varepsilon)$に依存する閾値$X_* = X_*(P, \\varepsilon) \\in \\mathbb{N}$が存在し、すべての$x \\ge X_*$において任意の$T \\subseteq \\Phi$に対し$\\log b - W \\le \\log\\bar{\\kappa} \\le \\log b$が成り立つ。さらに$p_0, p_1 \\in [b^{10}, b^{11}]$を満たす任意の素数対と$M = p_0 p_1$に対し、式\`(69.3)\`で定まる窓下端$\\log N_-$は上下界の暗黙定数も含めて$x, T, (p_0, p_1)$の選び方に依らず一様に
>
>    $$
>    \\log N_- \\asymp_{q_0, d, \\varepsilon} x^{1/2 + \\varepsilon}
>    $$
>
>    を満たす。

**証明.** 上の「分解素数の積と窓素数のノルム表示」および「幾何平均重み$\\bar{\\kappa}$・根判別式$\\mathrm{rd}_E$と窓下端$\\log N_-$の評価」の(1)–(3)で証明済みである。$\\blacksquare$

ここで式\`(69.3)\`の窓下端を$W = x^{\\varepsilon/6}$のべきで書き直してみよう。補題 69.1 (2), (3)と<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](#prop-69-1)<!--/ref--> (2)より、$\\log b \\asymp x^\\varepsilon = W^6$に対して$\\log\\mathrm{rd}_E \\ll_{q_0, d} \\log x$は無限遠で無視できるほど小さく、$M \\in [b^{20}, b^{22}]$と$\\log\\bar{\\kappa} \\asymp W^6$が主項を支配するため、$\\log N_- \\asymp_{q_0, d, \\varepsilon} x^{1/2 + \\varepsilon} = W^{3/\\varepsilon + 6}$が$(p_0, p_1)$に依らず確定する。あとは法$q_2^2$の合同条件を保ったまま、$W$の固定べき乗の範囲内にある対数区間から実際に素数$p_0, p_1$と$N$を選び出す段階へ進む。

---

<a id="sec-69-3"></a>
## §69.3 対数窓における素数存在と許容データの存在定理

::: prereq
### 許容データの定義と基本尺度・疎集合の評価 | <!--ref:admissible-data-scales#def-69-1|§{n}.1 定義 {n}.1-->[§69.1 定義 69.1](#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](#prop-69-1)<!--/ref-->
基本尺度$W = x^{\\varepsilon/6}, m, r, s, q_2 = (q_0 d)^{s+6}$と窓条件\`(69.1)\`–\`(69.3)\`の定式化、および$s < 48\\log x$・$\\log b \\in [x^\\varepsilon, x^\\varepsilon + 1]$・$\\#T\\log b \\ge D_s$の成立。

### 分解素数のノルム表示と根判別式・窓下端の一様評価 | <!--ref:admissible-data-scales#lem-69-1|§{n}.2 補題 {n}.1-->[§69.2 補題 69.1](#lem-69-1)<!--/ref-->
相異なる$h(d) + 1$個の分解素数からの$M = p_0 p_1 = \\alpha\\overline{\\alpha}$の抽出、$N \\equiv 1 \\pmod{q_2^2}$に対する$N = \\beta\\overline{\\beta}$の表示、および$p_0, p_1 \\in [b^{10}, b^{11}]$に依らない一様評価$\\log N_- \\asymp_{q_0, d, \\varepsilon} x^{1/2 + \\varepsilon}$。
:::

<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](#prop-69-1)<!--/ref-->と<!--ref:admissible-data-scales#lem-69-1|補題 {n}.1-->[補題 69.1](#lem-69-1)<!--/ref-->によって、基本尺度・疎集合$T$・$M$と$N$の相対ノルム表示、さらに窓下端$\\log N_-$の一様評価までが整った。あとは、増大する法$q_2^2 = (q_0 d)^{2(s+6)}$のもとで、実際に幅$W = x^{\\varepsilon/6}$の短い対数窓から$p \\equiv 1 \\pmod{q_2^2}$を満たす素数を取り出し、許容データ全体の存在定理を確立するだけである。

ここではサーナウら[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の定理\`New.exists_prime_modEq_one_log_mem\`が**ドナルド・ニューマン**（Donald J. Newman）の積分路法で直接証明している次の帰結を本書では証明せずそのまま用いる：
「$4 \\mid m_0 > 0$および$A \\ge 1$を固定した自然数とするとき、十分大きなすべての実数$W$について、自然数$a_0 > 1$と実数$U$が$m_0^{a_0} \\le W^A$かつ$W \\le U \\le W^A$を満たすならば、$p \\equiv 1 \\pmod{m_0^{a_0}}$かつ$\\log p \\in [U, U + W]$を満たす素数$p$が存在する。」

ここで量化子の順序に注意しよう。上の命題が与える閾値$W \\ge W_0(m_0, A)$は指数$A$に依存するため、$A$は動かす$x$や区間番号$i$、さらには選択される素数$(p_0, p_1)$のどれにも依らずに**先に$1$つだけ固定**しておかねばならない。<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](#prop-69-1)<!--/ref-->と<!--ref:admissible-data-scales#lem-69-1|補題 {n}.1-->[補題 69.1](#lem-69-1)<!--/ref-->を上の素数存在定理に噛み合わせることで、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.eventually_exists_data\`に対応する次の定理が導かれる（<!--ref:admissible-data-scales#sec-69-1|§{n}.1-->[§69.1](#sec-69-1)<!--/ref-->で確かめた\`New.Data\`の追加尺度条件も同時に成り立つ）。

<a id="thm-69-1"></a>
> **定理 69.1（十分大きな自然数$x$に対する許容データの存在）**
> 補助組$P = (q_0, d)$（$18480 \\mid q_0$、素数$d \\equiv q_0/2 - 1 \\pmod{q_0}$）および実数$\\varepsilon \\in (0, \\frac{1}{100})$を固定する。このときある閾値$X_1 = X_1(P, \\varepsilon) \\in \\mathbb{N}$が存在して、すべての自然数$x \\ge X_1$に対し、定義 69.1のすべての条件（ならびに\`New.Data\`の追加尺度条件）を満たす許容データが存在する。

**証明.** <!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](#prop-69-1)<!--/ref--> (2)および<!--ref:admissible-data-scales#sec-69-1|§{n}.1-->[§69.1](#sec-69-1)<!--/ref-->の追加尺度条件は、固定した$(P, \\varepsilon)$のもとで十分大きなすべての$x$で満たされる。$W = x^{\\varepsilon/6}$、$m_0 := q_0 d$（$4 \\mid 16 \\mid q_0$より$4 \\mid m_0 > 0$は固定）、$a_0 := 2(s + 6) > 1$とおくと$m_0^{a_0} = q_2^2$である。

**ステップ1（$W$の共通べき指数$A$の選択）.**
指数を$P = (q_0, d)$と$\\varepsilon \\in (0, \\frac{1}{100})$のみから

$$
A := \\left\\lceil \\frac{648}{\\varepsilon}\\max\\!\\bigl(1,\\ \\log(q_0 d)\\bigr) \\right\\rceil \\in \\mathbb{N}
$$

と先に固定する（$x$や$i$、$(p_0, p_1)$には依らない）。<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](#prop-69-1)<!--/ref--> (1)の証明で得た$s < 48\\log x$より、$x \\ge 3$（$\\log x \\ge 1$）では$a_0 = 2(s + 6) < 96\\log x + 12 \\le 108\\log x = \\frac{648}{\\varepsilon}\\log W$が成り立つから、$q_2^2 = (q_0 d)^{a_0} \\le \\exp\\bigl(\\frac{648}{\\varepsilon}\\log(q_0 d)\\log W\\bigr) \\le W^A$となる。さらに$\\varepsilon < \\frac{1}{100}$より$A \\ge \\frac{648}{\\varepsilon} > \\frac{3}{\\varepsilon} + 7$であり、<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](#prop-69-1)<!--/ref--> (2)より十分大きな$x$で$\\log b \\in [x^\\varepsilon, x^\\varepsilon + 1] = [W^6, W^6 + 1]$ゆえ$11\\log b \\le W^A$も成り立つ。また<!--ref:admissible-data-scales#lem-69-1|補題 {n}.1-->[補題 69.1](#lem-69-1)<!--/ref--> (3)により任意の$p_0, p_1 \\in [b^{10}, b^{11}]$について一様に$\\log N_- \\asymp_{q_0, d, \\varepsilon} x^{1/2 + \\varepsilon} = W^{3/\\varepsilon + 6}$が成立するから、この同じ固定指数$A = A(P, \\varepsilon)$のもとで十分大きなすべての$x$に対し

$$
\\begin{aligned}
q_2^2 &\\le W^A, \\\\
11\\log b &\\le W^A, \\\\
\\log N_- &\\le W^A
\\end{aligned}
$$

が（$p_0, p_1 \\in [b^{10}, b^{11}]$の選択に依らず一様に）同時に成立する。たとえば$\\varepsilon = \\frac{1}{200}$をとると$W = x^{\\varepsilon/6} = x^{1/1200}$であり、$\\log b \\in [W^6, W^6 + 1]$は$W^6$の大きさ、$\\log N_- \\asymp_{q_0, d, \\varepsilon} x^{1/2 + 1/200} = W^{606}$は$W^{606}$の大きさになる一方、$\\frac{648}{\\varepsilon} = 648 \\cdot 200 = 129600$および$q_0 \\ge 18480,\\ d \\ge 9239$から$\\log(q_0 d) > 1$ゆえ$A \\ge 129600$となり、$11\\log b$の$W^6$や$\\log N_-$の$W^{606}$、さらに$q_2^2$の増大もすべて共通の固定べき$W^A$の内に余裕をもって収まる。こうして固定された$(m_0, A)$に対して\`New.exists_prime_modEq_one_log_mem\`の適用閾値$W \\ge W_0(m_0, A)$が確定し、$W = x^{\\varepsilon/6} \\ge W_0(m_0, A)$となるよう$x$を十分大きくとれる。

**ステップ2（分解素数対$p_0, p_1$と$M = \\alpha\\overline{\\alpha}$）.**
<!--ref:admissible-data-scales#lem-69-1|補題 {n}.1-->[補題 69.1](#lem-69-1)<!--/ref--> (1)で$d$のみから定まった固定自然数$h = h(d) \\in \\mathbb{N}$に対し、

$$
U_i := 10\\log b + 2i W \\qquad (i = 0, 1, \\dots, h)
$$

とおく。$W > 0$より$h + 1$個の区間$[U_i, U_i + W]$は互いに交わらない。十分大きな$x$では$(2h + 1)W = (2h + 1)x^{\\varepsilon/6} \\le x^\\varepsilon \\le \\log b$ゆえ全区間が$[10\\log b, 11\\log b]$に収まり、$W \\le 10 x^\\varepsilon \\le U_i \\le 11\\log b \\le W^A$も満たされる。したがって\`New.exists_prime_modEq_one_log_mem\`を各$U = U_i$に適用すると、$p^{(i)} \\equiv 1 \\pmod{q_2^2}$かつ$p^{(i)} \\in [b^{10}, b^{11}]$を満たす互いに相異なる$h + 1$個の素数$p^{(0)}, \\dots, p^{(h)}$（<!--ref:admissible-data-scales#lem-69-1|補題 {n}.1-->[補題 69.1](#lem-69-1)<!--/ref--> (1)よりすべて$K$で分解）が得られ、再び同補題(1)により相異なる$p_0, p_1 \\in [b^{10}, b^{11}]$と$\\alpha \\in \\mathcal{O}_K$で$M = p_0 p_1 = \\alpha\\overline{\\alpha}$となる組がとれる。

**ステップ3（窓素数$N$と$N = \\beta\\overline{\\beta}$）.**
この$M$に対する$\\log N_- \\asymp_{q_0, d, \\varepsilon} x^{1/2 + \\varepsilon}$は十分大きな$x$で$W \\le \\log N_- \\le W^A$を満たすため、\`New.exists_prime_modEq_one_log_mem\`を$U = \\log N_-$に適用すると$N \\equiv 1 \\pmod{q_2^2}$かつ$\\log N \\in [\\log N_-, \\log N_- + W]$となる素数$N$が存在する。ここで$\\log b \\ge x^\\varepsilon$より$W = x^{\\varepsilon/6} \\le x^{\\varepsilon/2} \\le \\sqrt{\\log b}$ゆえ$\\log N \\in [\\log N_-, \\log N_- + \\sqrt{\\log b}]$が成り立つ。また、$\\log N \\gg_{q_0, d, \\varepsilon} x^{1/2 + \\varepsilon}$である一方、$\\log p_i \\le 11\\log b \\ll x^\\varepsilon$より十分大きな$x$で$N > p_0, p_1$であり、<!--ref:admissible-data-scales#lem-69-1|補題 {n}.1-->[補題 69.1](#lem-69-1)<!--/ref--> (1)より$p_0, p_1, N$の$3$素数は円分体$K_{q_1}$と$K$で分解し、$N \\equiv 1 \\pmod{q_2^2}$から$N = \\beta\\overline{\\beta}$（$\\beta \\in \\mathcal{O}_E$）を得る。$\\blacksquare$

以上により、固定した$(P, \\varepsilon)$のもとで任意の十分大きな自然数$x \\ge X_1$ごとに、$\\Phi_+$の元$g = 1 + 3\\ell_0 q_0$から組んだ疎集合$T = \\{-g^e \\bmod q_1 : e \\in S\\} \\subseteq \\Phi_-$、重み分布$\\kappa_\\tau$、全素数$\\ell \\le L$への疎条件の上限$L$、分解素数対$(p_0, p_1)$、および窓素数$N$に関する**すべての条件を同時に満たす許容データが少なくとも一組は存在すること**が導かれた。この定理では外部の窓素数存在定理（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.exists_prime_modEq_one_log_mem\`）を採用しており、本書で示したのはその仮定の照合と、個別に準備してきた尺度・疎集合・ノルム表示の各条件を一組の許容データへ組み合わせる部分である。

こうして揃えた許容データは、第XIII部の不活性素数の可除性と衝突を抑えた重み配置を、後続の$m$段のリフト鎖で動かす土台になる。その狙いは、終点像の座標を各埋め込み（複素数体の各自己同型）で移した体積の二乗（グラム行列式）すべてに共通の対数上界へ、調べたい素数冪の和を負号付きで組み込むことにある。しかし、どれほど強い可除性があっても、像が少数の従属な方向へ重なったり終点で$0$に潰れたりすれば、グラム行列式は$0$になって何の制約も引き出せない。

しかも終点のグラム行列式が$0$でなくても、たとえば分母をもたない$3 - 2\\sqrt{2} > 0$のべき乗は、共役$3 + 2\\sqrt{2}$の同じべき乗との積を$1$に保ったまま通常の値だけをいくらでも小さくできる。さらに座標の分母でも値が縮み得るため、通常の埋め込み一つのグラム行列式や個々の体積には特定の下界がつかず、単独では上下から比較できない。

そこで独立な列を十分多く確保し、終点で$0$に潰れないことも別途確かめたうえで、**各埋め込みに共通の対数上界と分母を払う費用の合計**を考える。この合計について、上からの評価と、全埋め込みで同時に小さくなりすぎないことから出る下界とを比較し、主項を整理して<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の目標（素数冪残差の片側上界）へ戻す。

後続の部では、定理A・定理B・定理Cのうち原典[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から受け取る保型・算術的入力と本書で証明する部分を分けて進む。第XIV部（<!--ch:theta-kernels-seesaw..gram-upper-bound-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）では、二本の鎖を結ぶ恒等式（<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->）や像の集中・部分空間の次元評価（<!--ch:second-moment-preimage..theta-lifts-->[第72章](./ch72-second-moment-and-preimage-dimension.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）を原典から受け取り、独立列を選び出す定理B（<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）を本書で証明する。さらに$m$段鎖上の短い整形式と分母の上界を与える一般の定理Aを原典から導入し、選んだ独立列に対し、終点像の共通の対数上界と、分母を払う対数尺度の上界（<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の定理A＋B）を導く。

続く第XV部（<!--ch:doubling-rallis..grh-rh-completion-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）では、鎖全体のグラム行列式が$0$にならない正値性や、指標で捻った鎖との内積・行列式比、補充用の形式に関する入力を原典から受け取る。これに欠けた方向の補充と数体の積公式を本書で結びつけ、同じ独立列について、共通の対数上界と分母を払う費用（内積の両側に掛かるため片側の対数尺度の$2$倍）の合計に下界を与える（<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の定理C）。そのうえで<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で、この合計の上界と下界を突き合わせて素数冪残差の片側上界とリーマン予想へ到達する。まずは可除性を担う鎖と独立な方向を取り出す鎖という二つの操作を、同じ終点でどう結び合わせるかが最初の問いになる。次章（<!--ch:theta-kernels-seesaw-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)<!--/ch-->）では有限集合上の重み付き内積に戻り、順方向の和と逆向きの和が部分空間への制限を介してどう釣り合うかを手で計算しよう。

---

<a id="sec-69-4"></a>
## §69.4 演習問題

---

<a id="col-69-01"></a>
::: info 章末余白コラム：80年後の再登場——ベーレントの球面と二つの構成
#### 1. 1946年のベーレントと「$3$項等差数列の壁」

1936年、**パウル・エルデシュ**（Paul Erdős）と**パール・トゥラーン**（Pál Turán）は、長さ$3$の等差数列を含まない$\\{1, \\dots, N\\}$の部分集合の最大の大きさを問う問題を提起した[\`[ET36]\`](../references/bibliography.md#bib-et36)。1946年にベーレントが*Proceedings of the National Academy of Sciences*誌に発表したわずか$2$ページの論文[\`[Beh1946]\`](../references/bibliography.md#bib-beh1946)（pp. 331–332）は、球面の狭義凸性と$B$-進符号化だけで$N\\exp(-c\\sqrt{\\log N})$型の大きさの集合が取れることを示した（<!--ref:behrend-iwasawa-tower#cor-68-1|第{n}章 系 {n}.1-->[第68章 系 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#cor-68-1)<!--/ref-->はその簡易版である）。この下界は、任意の固定された$\\delta > 0$に対し十分大きな$N$で$N^{1 - \\delta}$を超える。

その後2006年のシャピラ[\`[Shapira06]\`](../references/bibliography.md#bib-shapira06)などにより、係数の和が$0$の整数係数線形方程式の、非自明な解を避ける集合にもベーレント型の構成が研究された。

#### 2. 80年後の再登場と、原版・短縮版における構成の対比

ベーレントの発表から80年後の2026年、**レヴェント・アルポゲ**（Levent Alpöge）の概説ノート[\`[Alp26]\`](../references/bibliography.md#bib-alp26)（\`remark.pdf\` item 19）および形式証明を逆向きに監査した**レオニダス・アスキアナキス**（Leonidas Askianakis）の論文[\`[Ask26]\`](../references/bibliography.md#bib-ask26)の冒頭§1が記す通り、原版の証明における**岩澤塔**（Iwasawa tower）の選択に1946年のベーレントの構成が用いられた。不活性素数の軌道が同じ重みの座標に繰り返し入って可除性を打ち消し合うのを防ぐため、80年前の組合せ論の古典的技法が保型形式のただ中へ呼び戻されたのである。

ただし、原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)の補助体構成と、本章で解説したサーナウ短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（およびルビンスタイン[\`[Rub26]\`](../references/bibliography.md#bib-rub26)）の構成は同一ではない。短縮版では具体的な円分CM体$E = K(e(1/q_1))$（$q_1 = 3\\ell_0 2^s q_0$）の上で、$\\Phi_+$の元$g = 1 + 3\\ell_0 q_0$を用いて$T = \\{-g^e \\bmod q_1 : e \\in S\\} \\subseteq \\Phi_-$を直接構成しているのに対し、原版では岩澤塔の選択に基づく別の補助構成がとられており、両者の体の取り方や数値パラメータは区別して扱う必要がある。
:::
`,a=`# 第<!--chnum:admissible-data-scales-->69<!--/chnum-->章 演習問題

<a id="exr-69-1"></a>
### 問題 69.1（計算・証明｜★★☆）

<!--ref:admissible-data-scales#sec-69-1|第{n}章 §{n}.1-->[第69章 §69.1](../chapters/ch69-admissible-data-and-scale-parameters.md#sec-69-1)<!--/ref-->・<!--ref:admissible-data-scales#sec-69-2|§{n}.2-->[§69.2](../chapters/ch69-admissible-data-and-scale-parameters.md#sec-69-2)<!--/ref-->の重み幾何平均・最小補助法と、根判別式評価および補助イデアルによる単項化の仕組みを、計算用の小さい模型を交えて検算しよう。

1. **重み幾何平均比の計算と最小補助法**：
   <!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](../chapters/ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref--> (2)の記号のもとで$\\theta := \\#T / \\varphi(q_1) \\in [0, 1]$とおくとき、$\\log(a / \\bar{\\kappa})$を$\\theta, x, x_1$だけで表せ。また最小の補助法$q_0 = 18480$に対し$\\varphi(18480)$を計算せよ。

2. **小さいCM体でのトレース行列式と整基底への指数変化**：
   許容組（$18480 \\mid q_0,\\ d \\equiv q_0/2 - 1 \\pmod{q_0}$）の例ではなく、$(q_1, d)$を小さい値$(4, 7)$に置き換えた計算の模型として総虚CM体$E_0 := \\mathbb{Q}(\\sqrt{-7}, i)$をとり、代数的整数の$\\mathbb{Q}$-基底を

   $$
   \\mathcal{E}_0 := (1,\\ i,\\ \\sqrt{-7},\\ i\\sqrt{-7})
   $$

   ととる。$\\mathcal{E}_0$に関する$4 \\times 4$トレース行列$\\bigl(\\mathrm{Tr}_{E_0/\\mathbb{Q}}(e_i e_j)\\bigr)$を書き下して$\\operatorname{disc}(\\mathcal{E}_0)$を計算せよ。次に$\\omega := \\frac{1 + \\sqrt{-7}}{2}$として組$\\mathcal{B}_0 := (1,\\ i,\\ \\omega,\\ i\\omega)$が$E_0$の整数環$\\mathcal{O}_{E_0}$の整基底であることを示し、$\\mathcal{E}_0$を$\\mathcal{B}_0$で表す変換行列$P \\in M_4(\\mathbb{Z})$から$d_{E_0} = 784$および$\\operatorname{disc}(\\mathcal{E}_0) = 12544 = (\\det P)^2 d_{E_0}$を検算せよ。

3. **イデアル類の打ち消しによる$M = p_0 p_1 = \\alpha\\overline{\\alpha}$の実演**：
   同じく許容組の例ではなく、類数が$1$より大きい計算用の小さい虚$2$次体模型として$K := \\mathbb{Q}(\\sqrt{-23})$をとる。整数環$\\mathcal{O}_K = \\mathbb{Z}[\\omega]$（$\\omega := \\frac{1 + \\sqrt{-23}}{2},\\ \\omega^2 - \\omega + 6 = 0$）において、素数$p_0 = 3$と$p_1 = 13$はいずれも$K$で分解する。$\\mathfrak{p}_3 := (3, \\omega)$および$\\mathfrak{p}_{13} := (13, \\omega - 5)$がいずれも$K$の素イデアルであって単項でないこと（ノルム方程式$a^2 + ab + 6b^2 = 3, 13$が整数解を持たないこと）を確かめ、さらに$J := (2, \\omega)$を補助イデアルとして積$\\mathfrak{p}_3\\mathfrak{p}_{13}$が単項イデアル$(3 + 2\\omega)$になり、$M = 3 \\cdot 13 = 39 = \\alpha\\overline{\\alpha}$（$\\alpha = 3 + 2\\omega$）と表せることを示せ。

::: details ヒント
1. $a = xb$と$\\log(x b / x_1) = \\log b + \\log(x/x_1)$を用いれば$\\log b$が消える。また$18480 = 2^4 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11$である。
2. $\\mathrm{Tr}_{E_0/\\mathbb{Q}}(1) = 4$および$1, i, \\sqrt{-7}, i\\sqrt{-7}$の他の$3$元のトレースが$0$になることからトレース行列は対角になる。$\\mathcal{B}_0$の整基底性は$\\operatorname{disc}(\\mathcal{B}_0) = 2^4 \\cdot 7^2$から指数$[\\mathcal{O}_{E_0} : M_{\\mathcal{B}_0}]$を割る素数$m \\in \\{2, 7\\}$を相対トレース$\\mathrm{Tr}_{E_0/\\mathbb{Q}(i)}$と相対ノルムで排除すれば示せる。
3. $\\omega(\\omega - 5) = (\\omega - 6) - 5\\omega = -2(3 + 2\\omega)$を確かめよ。あるいは$(\\omega) = J\\mathfrak{p}_3$と$(\\omega - 5) = \\overline{J}\\,\\mathfrak{p}_{13}$を掛けて$J\\overline{J} = (2)$で両辺を割る。
:::

::: details 解答
**(1)** 定義より$\\bar{\\kappa}^{\\varphi(q_1)} = b^{\\#T} (xb/x_1)^{\\varphi(q_1) - \\#T}$ゆえ、対数をとり$\\varphi(q_1)$で割ると$\\theta = \\#T / \\varphi(q_1)$に対して

$$
\\log\\bar{\\kappa} = \\theta\\log b + (1 - \\theta)\\log\\!\\left(\\frac{xb}{x_1}\\right) = \\log b + (1 - \\theta)\\log\\!\\left(\\frac{x}{x_1}\\right)
$$

を得る。一方$\\log a = \\log(xb) = \\log x + \\log b$であるから、差し引くと

$$
\\log\\!\\left(\\frac{a}{\\bar{\\kappa}}\\right) = \\log x + (1 - \\theta)\\log\\!\\left(\\frac{x_1}{x}\\right) = \\theta\\log x + (1 - \\theta)\\log x_1
$$

となる。差の式$\\log x_1 - \\log(a/\\bar{\\kappa}) = \\theta\\log(x_1/x)$と書き換えれば、$\\theta$が小さいときに$\\log(a/\\bar{\\kappa})$が$\\log x_1$からどれだけずれるかがそのまま読み取れる。なお<!--ref:admissible-data-scales#def-69-1|定義 {n}.1-->[定義 69.1](../chapters/ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref--> (2)の$T \\subseteq \\Phi_-$のもとでは<!--ref:behrend-iwasawa-tower#prop-68-1|第{n}章 命題 {n}.1-->[第68章 命題 68.1](../chapters/ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref--> (4)より$\\theta \\le D_s / \\varphi(q_1) = 1/\\varphi(q_0) < 1$であるため$\\theta = 1$は不可であるが、<!--ref:admissible-data-scales#lem-69-1|第{n}章 補題 {n}.1-->[第69章 補題 69.1](../chapters/ch69-admissible-data-and-scale-parameters.md#lem-69-1)<!--/ref-->のように一般の部分集合$T \\subseteq \\Phi$へ重みの定義を拡張すれば$T = \\Phi$（$\\theta = 1$）のとき$\\log(a/\\bar{\\kappa}) = \\log x$となる。

また$18480 = 2^4 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11$であるから、オイラーの$\\varphi$関数の乗法性より

$$
\\varphi(18480) = \\varphi(2^4)\\,\\varphi(3)\\,\\varphi(5)\\,\\varphi(7)\\,\\varphi(11) = 8 \\cdot 2 \\cdot 4 \\cdot 6 \\cdot 10 = 3840
$$

を得る。

**(2)** $E_0/\\mathbb{Q}$の$4$つの複素埋め込みは$\\sigma_{\\epsilon_1, \\epsilon_2}(i) = \\epsilon_1 i$、$\\sigma_{\\epsilon_1, \\epsilon_2}(\\sqrt{-7}) = \\epsilon_2\\sqrt{-7}$（$\\epsilon_1, \\epsilon_2 \\in \\{\\pm 1\\}$）で与えられる。よって$\\mathrm{Tr}_{E_0/\\mathbb{Q}}(1) = 4$、また$i,\\ \\sqrt{-7},\\ i\\sqrt{-7}$のトレースはいずれも$0$である。基底$\\mathcal{E}_0 = (e_1, e_2, e_3, e_4) = (1, i, \\sqrt{-7}, i\\sqrt{-7})$の積表から、$i \\ne j$のときは$e_i e_j \\in \\mathbb{Q}^\\times \\{i, \\sqrt{-7}, i\\sqrt{-7}\\}$ゆえ$\\mathrm{Tr}_{E_0/\\mathbb{Q}}(e_i e_j) = 0$、対角成分は

$$
\\mathrm{Tr}(1^2) = 4,\\quad \\mathrm{Tr}(i^2) = -4,\\quad \\mathrm{Tr}\\bigl((\\sqrt{-7})^2\\bigr) = -28,\\quad \\mathrm{Tr}\\bigl((i\\sqrt{-7})^2\\bigr) = +28
$$

となる。したがってトレース行列は対角行列$\\operatorname{diag}(4, -4, -28, 28)$であり、その行列式は

$$
\\operatorname{disc}(\\mathcal{E}_0) = 4 \\cdot (-4) \\cdot (-28) \\cdot 28 = 12544
$$

である。

次に$\\omega = \\frac{1 + \\sqrt{-7}}{2}$について$\\omega^2 - \\omega + 2 = 0$ゆえ$\\omega, i\\omega \\in \\mathcal{O}_{E_0}$であり、基底$\\mathcal{B}_0 = (1, i, \\omega, i\\omega)$を用いて$\\mathcal{E}_0$を表すと$\\sqrt{-7} = 2\\omega - 1$、$i\\sqrt{-7} = 2(i\\omega) - i$となるから、変換行列$P \\in M_4(\\mathbb{Z})$は

$$
P = \\begin{pmatrix}
1 & 0 & -1 & 0 \\\\
0 & 1 & 0 & -1 \\\\
0 & 0 & 2 & 0 \\\\
0 & 0 & 0 & 2
\\end{pmatrix},
\\qquad \\det P = 4
$$

である。よって<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (2)より

$$
\\operatorname{disc}(\\mathcal{B}_0) = \\frac{\\operatorname{disc}(\\mathcal{E}_0)}{(\\det P)^2} = \\frac{12544}{16} = 784 = 2^4 \\cdot 7^2
$$

が従う。実際、$\\mathcal{B}_0$のトレース行列は順序$(1, \\omega, i, i\\omega)$で$\\begin{pmatrix} 4 & 2 \\\\ 2 & -6 \\end{pmatrix} \\oplus \\begin{pmatrix} -4 & -2 \\\\ -2 & 6 \\end{pmatrix}$となり、$(-28)(-28) = 784$に一致する。

最後に組$\\mathcal{B}_0 = (b_1, b_2, b_3, b_4) = (1, i, \\omega, i\\omega)$が$\\mathcal{O}_{E_0}$の整基底であることを確認しよう。$\\mathcal{B}_0$の整数張りを$M_{\\mathcal{B}_0} := \\bigoplus_{k=1}^4 \\mathbb{Z} b_k \\subseteq \\mathcal{O}_{E_0}$とおき、<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](../chapters/ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (3)による$\\mathcal{O}_{E_0}$の整基底$\\mathcal{W} = (w_1, \\dots, w_4)$で$b_j = \\sum_{l=1}^4 Q_{lj} w_l$（$Q \\in M_4(\\mathbb{Z})$）と表す。同命題(2)より$\\operatorname{disc}(\\mathcal{B}_0) = (\\det Q)^2 d_{E_0}$（$d_{E_0} \\in \\mathbb{Z} \\setminus \\{0\\}$）であり、また<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 定理 {n}.2-->[第53章 定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)の証明の整数行基本変形（上三角化）により有限加法群$G := \\mathcal{O}_{E_0}/M_{\\mathcal{B}_0} \\cong \\mathbb{Z}^4/Q\\mathbb{Z}^4$の位数は$\\#G = \\lvert\\det Q\\rvert$に等しいから、$(\\#G)^2 = (\\det Q)^2 \\mid \\operatorname{disc}(\\mathcal{B}_0) = 2^4 \\cdot 7^2$、すなわち$\\#G \\mid 2^2 \\cdot 7 = 28$が成り立つ。もし$\\mathcal{O}_{E_0}$が$M_{\\mathcal{B}_0}$より真に大きければ、非零元$\\gamma + M_{\\mathcal{B}_0} \\in G \\setminus \\{0\\}$がとれ、その加法位数$k \\ge 2$はラグランジュの定理（<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](../chapters/ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref--> (1)）より$\\#G$、ひいては$28$を割り切る。よって$k$を割る素数$m \\in \\{2, 7\\}$を$1$つ選んで$\\alpha := (k/m)\\gamma \\in \\mathcal{O}_{E_0}$とおけば、$\\alpha + M_{\\mathcal{B}_0}$は$G$で位数$m$（$\\alpha \\notin M_{\\mathcal{B}_0}$かつ$m\\alpha \\in M_{\\mathcal{B}_0}$）をもつ。したがってある素数$m \\in \\{2, 7\\}$に対し$\\alpha = \\frac{a + bi + c\\omega + di\\omega}{m} \\in \\mathcal{O}_{E_0}$（$a, b, c, d \\in \\mathbb{Z}$、$a, b, c, d$は少なくとも$1$つ$m$の倍数でない）が存在する。$\\mathbb{Q}(i)$への相対トレースをとると$\\mathrm{Tr}_{E_0/\\mathbb{Q}(i)}(\\omega) = 1$および$\\mathrm{Tr}_{E_0/\\mathbb{Q}(i)}(\\omega^2) = \\mathrm{Tr}_{E_0/\\mathbb{Q}(i)}(\\omega - 2) = -3$より、

$$
\\begin{aligned}
\\mathrm{Tr}_{E_0/\\mathbb{Q}(i)}(\\alpha) &= \\frac{2a + c + (2b + d)i}{m} \\in \\mathbb{Z}[i], \\\\
\\mathrm{Tr}_{E_0/\\mathbb{Q}(i)}(\\omega\\alpha) &= \\frac{(a - 3c) + (b - 3d)i}{m} \\in \\mathbb{Z}[i]
\\end{aligned}
$$

を得る。よって$2a + c \\equiv 0 \\pmod m$かつ$a \\equiv 3c \\pmod m$より$7c \\equiv 0 \\pmod m$、同様に$7d \\equiv 0 \\pmod m$が従う。$m = 2$のときは直ちに$2 \\mid c, d$さらに$2 \\mid a, b$となって矛盾する。$m = 7$のときは$a \\equiv 3c,\\ b \\equiv 3d \\pmod 7$より$a = 3c + 7u,\\ b = 3d + 7v$（$u, v \\in \\mathbb{Z}$）とおくと、$2\\omega = 1 + \\sqrt{-7}$から

$$
2\\alpha = \\frac{2(a + bi) + (c + di)(1 + \\sqrt{-7})}{7} = (c + di) + \\frac{(c + di)\\sqrt{-7}}{7} + 2(u + vi)
$$

が成り立ち、$2\\alpha \\in \\mathcal{O}_{E_0}$および$(c + di) + 2(u + vi) \\in \\mathbb{Z}[i] \\subseteq \\mathcal{O}_{E_0}$より直ちに$\\alpha' := \\frac{(c + di)\\sqrt{-7}}{7} \\in \\mathcal{O}_{E_0}$を得る。しかし$\\mathrm{N}_{E_0/\\mathbb{Q}(i)}(\\alpha') = \\frac{(c + di)^2}{7} = \\frac{c^2 - d^2 + 2cdi}{7} \\in \\mathbb{Z}[i]$は$7 \\mid cd$かつ$7 \\mid c^2 - d^2$を強いるため$7 \\mid c, d$、よって$a = 3c + 7u,\\ b = 3d + 7v$から$7 \\mid a, b$も従い矛盾する。したがって整数張りとして$M_{\\mathcal{B}_0} = \\mathcal{O}_{E_0}$が成り立ち、組$\\mathcal{B}_0$は$\\mathcal{O}_{E_0}$の整基底である。ゆえに$d_{E_0} = \\operatorname{disc}(\\mathcal{B}_0) = 784$、$M_{\\mathcal{E}_0} := \\bigoplus_{k=1}^4 \\mathbb{Z} e_k$に対する指数$[\\mathcal{O}_{E_0} : M_{\\mathcal{E}_0}] = \\det P = 4$、そして$\\operatorname{disc}(\\mathcal{E}_0) = 12544 = 4^2 \\cdot 784$が成り立つ。

**(3)** $\\omega^2 - \\omega + 6 \\equiv \\omega(\\omega - 1) \\pmod 3$より$3\\mathcal{O}_K = \\mathfrak{p}_3\\overline{\\mathfrak{p}_3}$（$\\mathfrak{p}_3 = (3, \\omega)$）、また$\\omega^2 - \\omega + 6 \\equiv (\\omega - 5)(\\omega + 4) \\pmod{13}$より$13\\mathcal{O}_K = \\mathfrak{p}_{13}\\overline{\\mathfrak{p}_{13}}$（$\\mathfrak{p}_{13} = (13, \\omega - 5)$）と分解する（いずれも異なる共役素イデアルに分解し、商環は$\\mathbb{F}_3, \\mathbb{F}_{13}$ゆえ素イデアルである）。元$a + b\\omega \\in \\mathcal{O}_K$のノルムは$\\mathrm{N}_{K/\\mathbb{Q}}(a + b\\omega) = a^2 + ab + 6b^2 = \\left(a + \\frac{b}{2}\\right)^2 + \\frac{23}{4}b^2$である。これが$3$または$13$に等しいとすると$\\frac{23}{4}b^2 \\le 13 \\implies b^2 \\le \\frac{52}{23} < 3$ゆえ$b \\in \\{0, \\pm 1\\}$に限られる。
- $b = 0$なら$a^2 \\in \\{3, 13\\}$となり不適。
- $b = \\pm 1$なら$a^2 \\pm a + 6 \\in \\{3, 13\\}$すなわち$a^2 \\pm a \\in \\{-3, 7\\}$となるが、実数として$a^2 \\pm a \\ge -\\frac{1}{4}$ゆえ$-3$は不可、また$a^2 \\pm a = 7$も$a(a \\pm 1)$が偶数（$7$は奇数）より整数解を持たない。

よって$\\mathfrak{p}_3$も$\\mathfrak{p}_{13}$も単項イデアルではない。次に$\\omega^2 - \\omega + 6 \\equiv \\omega(\\omega - 1) \\pmod 2$より、法$2$の根$\\omega \\equiv 0, 1$に対応して$2$の上には素イデアル$J := (2, \\omega)$と共役$\\overline{J} = (2, 1 - \\omega) = (2, \\omega - 1)$（ともに絶対ノルム$2$）があり、その積$J\\overline{J} = (4, 2(1 - \\omega), 2\\omega, \\omega(1 - \\omega)) = (4, 2 - 2\\omega, 2\\omega, 6)$は$2 = (2 - 2\\omega) + 2\\omega \\in J\\overline{J}$かつ全生成元が$2$の倍数ゆえ$J\\overline{J} = (2)$を満たす。また$\\omega^2 = \\omega - 6$より$6 = \\omega - \\omega^2 \\in (\\omega)$かつ$\\omega = 3\\omega - 2\\omega$だから$J\\mathfrak{p}_3 = (6, 2\\omega, 3\\omega, \\omega^2) = (\\omega)$を得る。一方$\\omega - 5$については、法$2$の$\\omega \\equiv 0, 1$のうち$\\omega \\equiv 1$に対応する$\\overline{J} = (2, \\omega - 1)$に$\\omega - 5 = (\\omega - 1) - 4 \\in \\overline{J}$として属し（$\\omega \\equiv 0$側の$J$には属さない）、同時に$\\omega - 5 \\in (13, \\omega - 5) = \\mathfrak{p}_{13}$でもある。$\\mathrm{N}(\\overline{J}) = 2$と$\\mathrm{N}(\\mathfrak{p}_{13}) = 13$は互いに素なノルムゆえ$\\overline{J} \\ne \\mathfrak{p}_{13}$は相異なる素イデアルであり、ともに$(\\omega - 5)$を割り切るから$\\overline{J}\\,\\mathfrak{p}_{13} \\mid (\\omega - 5)$が成り立ち、さらに$(\\omega - 5)(\\omega + 4) = \\omega^2 - \\omega - 20 = -26$から$\\mathrm{N}((\\omega - 5)) = \\mathrm{N}_{K/\\mathbb{Q}}(\\omega - 5) = 26 = 2 \\cdot 13 = \\mathrm{N}(\\overline{J}\\,\\mathfrak{p}_{13})$となって$(\\omega - 5) = \\overline{J}\\,\\mathfrak{p}_{13}$が確定する（共役をとれば$(\\overline{\\omega} - 5) = J\\overline{\\mathfrak{p}_{13}}$となって$\\mathfrak{p}_3$と$\\overline{\\mathfrak{p}_{13}}$が同じ$J$を共有し、以下の$\\mathfrak{p}_3\\mathfrak{p}_{13} = \\mathfrak{p}_3\\overline{(\\overline{\\mathfrak{p}_{13}})}$は<!--ref:admissible-data-scales#sec-69-2|第{n}章 §{n}.2-->[第69章 §69.2](../chapters/ch69-admissible-data-and-scale-parameters.md#sec-69-2)<!--/ref-->の「一方と他方の共役の積」に一致する）。両式$(\\omega) = J\\mathfrak{p}_3$と$(\\omega - 5) = \\overline{J}\\,\\mathfrak{p}_{13}$を掛け合わせると

$$
\\bigl(\\omega(\\omega - 5)\\bigr) = (J\\overline{J})\\mathfrak{p}_3\\mathfrak{p}_{13} = 2\\,\\mathfrak{p}_3\\mathfrak{p}_{13}
$$

となり、一方$\\omega(\\omega - 5) = (\\omega - 6) - 5\\omega = -6 - 4\\omega = -2(3 + 2\\omega)$であるから、$2$で割って

$$
(3 + 2\\omega) = \\mathfrak{p}_3\\mathfrak{p}_{13}
$$

を得る。実際に$\\alpha := 3 + 2\\omega$と共役$\\overline{\\alpha} = 3 + 2\\overline{\\omega}$を掛けると、

$$
\\alpha\\overline{\\alpha} = \\mathrm{N}_{K/\\mathbb{Q}}(3 + 2\\omega) = 3^2 + 3 \\cdot 2 + 6 \\cdot 2^2 = 9 + 6 + 24 = 39 = 3 \\cdot 13 = M
$$

が成立する。
:::
`,e={};export{e as figures,a as rawExerciseMarkdown,$ as rawMarkdown};
