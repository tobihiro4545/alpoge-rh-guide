const $=`# 第<!--chnum:gram-upper-bound-->75<!--/chnum-->章 局所素数和の分解と短い整形式——グラム行列式の解析的上界（定理A）

前章（<!--ch:covolume-simultaneous-index-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)<!--/ch-->）では、$n$本のベクトル組$y$の大きさを測る$2$つの対数尺度を整えた。第$1$に、各列の$\\sigma$-捻り二乗ノルム$\\lVert \\Theta_1 y_i\\rVert_\\sigma^2$を上から抑えれば、アダマールの不等式（<!--ref:covolume-simultaneous-index#thm-74-1|第{n}章 定理 {n}.1-->[第74章 定理 74.1](./ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref-->）によりすべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対する$\\det G_\\sigma(y) \\le \\exp(c)$そのもの、すなわち$\\operatorname{CovolumeLe}(y, c)$が得られ、続いて<!--ref:covolume-simultaneous-index#lem-74-1|補題 {n}.1-->[補題 74.1](./ch74-gram-determinant-and-simultaneous-index.md#lem-74-1)<!--/ref-->から共役グラム行列式の上界$\\lvert\\sigma(\\det G_{\\mathrm{id}}(y))\\rvert \\le \\exp(c)$が従う。第$2$に、各素数$\\ell$についてレベル積が$\\ell$と互いに素なすべての$m$重許容捻り$\\xi$の像を各$\\iota \\mid \\ell$で共通の行結合行列により整化する費用を$\\operatorname{IndexLe}(y, \\delta)$で測った。

しかし前章までの道具だけでは、まだ肝心のベクトル組$y$が選ばれておらず、<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->（定理B）が保証した平行移動の集合$I \\subseteq G$のもとで分岐出発空間$S$の勝手な基底から独立列を抜き出したのでは、歪んだ長い像によってアダマール上界が膨らんでしまう。しかも、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->以来私たちが上から抑えたい二次ひねり素数冪和の残差が、まだ余体積の対数尺度上界$c$の中にどこにも現れていない。

そこで本章では、第XIV部の締めくくりとして次の問いを解く：定理Bの同じ平行移動集合$I$を保ったまま、無捻り終点像が短い整形式の生成系から$n$本の一次独立列$y$を選び直せば、非分解素数の素数冪和がグラム行列式上界$\\exp(c)$の対数尺度$c$の中に**負号付き**で引き出され、同時に整化費用$\\delta$も許容規模に収まるだろうか。<!--ref:gram-upper-bound#sec-75-1|§{n}.1-->[§75.1](#sec-75-1)<!--/ref-->〜<!--ref:gram-upper-bound#sec-75-2|§{n}.2-->[§75.2](#sec-75-2)<!--/ref-->では、<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->で正規化ポアンカレ写像$\\mathfrak{p}_h$に導入した有理正規化因子$c_{\\mathrm{B}}$の具体的な定義を与え、局所素数和を二乗ノルムの対数上界へ組み込む仕組みを証明したうえで、<!--ref:gram-upper-bound#sec-75-3|§{n}.3-->[§75.3](#sec-75-3)<!--/ref-->で**ルーク・サーナウ**（Luke Sernau）の短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の**定理A**を導入し、独立列$y$の抽出とグラム行列式の解析的上界を完結させる。

---

<a id="sec-75-1"></a>
## §75.1 余体積主項$h_{\\mathrm{main}}$・合計残差$R$と有理正規化因子$c_{\\mathrm{B}}$

::: prereq
### 二次ひねり残差と定数$c_1$ | <!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref-->
対数微分結合の$s = 1$での実数定数$c_q = H(1)$（とくに$q = 1$のときの$c_1$）の定義と基本性質。

### 素数$d \\equiv 7 \\pmod 8$の虚$2$次体での分解法則 | <!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->
$K = \\mathbb{Q}(\\sqrt{-d})$で$p = 2$は分解、$p = d$は分岐、$p \\notin \\{2, d\\}$は$\\chi_{-d}(p) = \\left(\\frac{p}{d}\\right)$で定まり、$q_0$の各素因数が$K$で分解すること。

### 周期尺度$J$と原点微分の付値下界 | <!--ref:cm-theta-behrend#sec-66-2|第{n}章 §{n}.2-->[第66章 §66.2](./ch66-cm-theta-and-inert-divisibility.md#sec-66-2)<!--/ref-->・<!--ref:inert-prime-divisibility#prop-67-2|第{n}章 命題 {n}.2-->[第67章 命題 67.2](./ch67-cm-normal-form-and-inert-divisibility.md#prop-67-2)<!--/ref-->
変数スケーリングの周期尺度$J$と$\\lvert J\\rvert^2 = 1/\\Omega$に使う量$\\Omega$（CM周期$\\Omega_0$とは別）、および非分解素数でのCMテータ原点微分の付値下界。

### 円分CM体のレベル構造と繊維 | <!--ref:behrend-iwasawa-tower#def-68-1|第{n}章 定義 {n}.1-->[第68章 定義 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#def-68-1)<!--/ref-->
レベル$q_1 = D_s q_0$、CM型$\\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$、および繊維$\\Phi_\\pm = \\{\\tau \\in \\Phi : \\tau \\equiv \\pm 1 \\pmod{q_0}\\}$。

### 許容データと尺度パラメータ | <!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#thm-69-1|定理 {n}.1-->[定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->
十分大きな$x$に対する許容データ$D$、疎集合$T \\subseteq \\Phi_-$、重み$\\kappa$、尺度$x, x_1, b, a = xb$、および補助素数$N$。

### 正規化ポアンカレ写像と$\\sigma$-捻り二乗ノルム | <!--ref:theta-lifts#sec-73-2|第{n}章 §{n}.2-->[第73章 §73.2](./ch73-chained-theta-lifts-and-second-moment.md#sec-73-2)<!--/ref-->・<!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->
正規化ポアンカレ写像$\\mathfrak{p}_h = c_{\\mathrm{B}} c_{\\mathrm{ss}}^{-1}(F_h|_S)$（<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->では$c_B$と記した定数）と$\\lVert \\Theta_1 y\\rVert_\\sigma^2$の定義。
:::

なぜ<!--ref:theta-lifts#sec-73-2|第{n}章 §{n}.2-->[第73章 §73.2](./ch73-chained-theta-lifts-and-second-moment.md#sec-73-2)<!--/ref-->では正の有理定数$c_{\\mathrm{B}}$（\`invGainFactor\`）を掛けて正規化したポアンカレ写像$\\mathfrak{p}_h = c_{\\mathrm{B}} c_{\\mathrm{ss}}^{-1} (F_h|_S)$を導入したのだろうか。上段$m$段での高階微分から来るアルキメデス側の大きさ（階乗の対数$\\log(j!)$由来）と、<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->で見た非分解素数ごとの可除性の利得（分母として割れる素数冪和）とを収支勘定すると、正規化後の$1$本あたり二乗ノルム上界$\\exp(h_{\\mathrm{main}} - m R + \\mathcal{E})$の対数尺度（指数部）は次の$3$つの役割と尺度をもつ量に分かれる。

第$1$は、全$\\Phi$にわたるアルキメデス主項から微分方向の素数冪和を引いた和に段数・階数の因子$m k$まで掛けた、$1$本あたり対数二乗ノルム尺度の余体積主項$h_{\\mathrm{main}}$である。これは後の<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->（定理C）で下界側にも同じ形で現れるが、上界側の独立列の本数$n$と下界側の標的空間次元$d_{\\mathrm{T}}$（$n \\le d_{\\mathrm{T}}$）が異なり得るため比較時に差$(n - d_{\\mathrm{T}})h_{\\mathrm{main}}$が残り、<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->で$h_{\\mathrm{main}} \\ge 0$を示して非正項として落とされる。第$2$は、繊維$\\Phi_a = \\Phi_+ \\subseteq \\Phi$上で尺度$a$の素数冪和から期待主項$s_{\\mathrm{main}}$を引いた合計残差$R$（段数因子$m$を掛ける前の尺度）である。これが$1$本あたり対数上界の中に$m$倍の**負号$-m R$**を伴って現れ、<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->で単独の$R_{q_0}(x)$そのものではなく後述の二尺度分解式へと展開されたのち、<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で副尺度項を抑えて<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の$R_{q_0}(u)$の上界へつながる。第$3$は、可除性の目減りや丸め誤差を受け止める$1$本あたり対数尺度の誤差量$\\mathcal{E}_0 = f a(\\log b)^3,\\ \\mathcal{E} = f a(\\log b)^4$であり、基本因子$f a$をくくり出した後が$\\log b$の冪にとどまるため、残差の上界を解く際に段数因子$m \\ge \\sqrt{x}$で割るとたとえば$\\frac{\\mathcal{E}}{m f a} = \\frac{(\\log b)^4}{m} \\le \\frac{(\\log b)^4}{\\sqrt{x}}$の尺度に抑えられる。これらの正確な定義をまとめて確認しよう。

<a id="def-75-1"></a>
> **定義 75.1（ジェット量・有限素数和・主項および合計残差）**
> <!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->のデータ$D$において、<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#thm-69-1|定理 {n}.1-->[定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->の十分大きな自然数$x$に対する諸不変量を用いる（$(z)_+ := \\max(z, 0)$）。
>
> 1. **CM型・重み$\\kappa$および尺度パラメータ**
>    虚$2$次体$K = \\mathbb{Q}(\\sqrt{-d})$（二次指標$\\chi_K = \\chi_{-d}$）、CM体$E$（レベル$q_1 \\in \\mathbb{N}$、根判別式$\\mathrm{rd}_E > 0$）、CM型$\\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$（$f := \\#\\Phi \\in \\mathbb{N}$）、繊維$\\Phi_a := \\Phi_+$、および疎集合$T \\subseteq \\Phi_-$を固定する。整数尺度$1 \\le x \\le x_1 \\le b$は$a := xb$、$a/x_1 \\in \\mathbb{N}$、$x^{99} \\le b$、$\\log b \\ge 5$を満たし、$m \\in \\mathbb{N}$と$k := r + 1 - m \\in \\mathbb{N}$、レベル$M \\in \\mathbb{N}$、補助素数$N > x_1$が定まっている。重み$\\kappa\\colon \\Phi \\to \\mathbb{N}$を
>
>    $$
>    \\kappa(\\tau) :=
>    \\begin{cases}
>    b & (\\tau \\in T), \\\\
>    \\dfrac{a}{x_1} & (\\tau \\in \\Phi \\setminus T)
>    \\end{cases}
>    $$
>
>    と定める（全$\\tau \\in \\Phi$で$\\kappa(\\tau) \\ge \\frac{a}{x_1}$である）。また$\\gcd(\\nu, q_1) = 1$のとき$-\\nu\\tau \\in \\Phi$は法$q_1$の積$-\\nu\\tau \\bmod q_1$を表し、$\\gcd(\\nu, q_1) > 1$のときの$-\\nu$倍の作用は恒等写像（$-\\nu\\tau := \\tau$）と約束する。
>
> 2. **ジェット量$s_\\infty$・有限素数冪和$s_{\\mathrm{fin}}$と主量$h_{\\mathrm{main}}$**
>    <!--ref:cm-theta-behrend#sec-66-2|第{n}章 §{n}.2-->[第66章 §66.2](./ch66-cm-theta-and-inert-divisibility.md#sec-66-2)<!--/ref-->の周期尺度$J$に対し$\\lvert J\\rvert^2 = 1/\\Omega$に使う正の実数量$\\Omega := \\exp\\bigl(\\gamma_{\\mathrm{E}} - \\operatorname{Re}\\frac{L'(1, \\chi_K)}{L(1, \\chi_K)}\\bigr)\\frac{2\\pi}{\\mathrm{rd}_E} > 0$（CM周期$\\Omega_0$とは別）に対して、\`New.Data.jetSize\`を
>
>    $$
>    s_\\infty(j) := \\log(j!) + j\\log\\!\\left(\\frac{M}{\\Omega}\\right) \\qquad (j \\in \\mathbb{N})
>    $$
>
>    と定める。また実数$y \\in \\mathbb{R}$と$\\tau \\in \\Phi$に対し、\`New.Data.primeSum\`を
>
>    $$
>    s_{\\mathrm{fin}}(y, \\tau) := \\sum_{1 \\le \\nu \\le a} \\Lambda(\\nu)\\bigl(1 - \\chi_K(\\nu)\\bigr)\\left(\\frac{y}{\\nu} - \\kappa(-\\nu\\tau)\\right)_+
>    $$
>
>    と定める（$\\gcd(\\nu, q_1) > 1$の素数冪では底が$q_1$を割る分解素数ゆえ$1 - \\chi_K(\\nu) = 0$であり、規約通りに項が消える）。さらに\`New.Data.mainAmount\`を
>
>    $$
>    h_{\\mathrm{main}} := m k \\sum_{\\tau \\in \\Phi}\\bigl(s_\\infty(\\kappa(\\tau)) - s_{\\mathrm{fin}}(\\kappa(\\tau), \\tau)\\bigr)
>    $$
>
>    と定義する。
>
> 3. **主素数和$s_{\\mathrm{main}}$・合計残差$R$と誤差尺度$\\mathcal{E}_0, \\mathcal{E}$**
>    $\\log\\bar{\\kappa} := \\frac{1}{f}\\sum_{\\tau \\in \\Phi}\\log\\kappa(\\tau)$と<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->（$q = 1$）の定数$c_1 = H(1)\\rvert_{q=1} \\in \\mathbb{R}$を用いて、\`New.Data.mainPrimeSum\`と合計残差\`New.Data.totalRemainder\`を
>
>    $$
>    \\begin{aligned}
>    s_{\\mathrm{main}} &:= a\\left(\\log\\frac{a}{\\bar{\\kappa}} + c_1\\right), \\\\
>    R &:= \\sum_{\\tau \\in \\Phi_a}\\bigl(s_{\\mathrm{fin}}(a, \\tau) - s_{\\mathrm{main}}\\bigr)
>    \\end{aligned}
>    $$
>
>    と定め、$\\mathcal{E}_0 := f a (\\log b)^3$、$\\mathcal{E} := \\mathcal{E}_0 \\log b = f a (\\log b)^4$と記す。

ここで$h_{\\mathrm{main}}$と$R$の符号の向きを確かめておこう。$h_{\\mathrm{main}}$では最初から各$\\tau \\in \\Phi$について$s_\\infty(\\kappa(\\tau)) - s_{\\mathrm{fin}}(\\kappa(\\tau), \\tau)$と有限素数和が負号で引かれているのに対し、合計残差$R$では$\\tau \\in \\Phi_a$について$+s_{\\mathrm{fin}}(a, \\tau) - s_{\\mathrm{main}}$と有限素数和が正符号で置かれている。したがって正規化後の$1$本あたり対数二乗ノルム上界$h_{\\mathrm{main}} - m R + \\mathcal{E}$の中で$-m R$をとると、$m\\,s_{\\mathrm{fin}}(a, \\tau)$と$m k\\,s_{\\mathrm{fin}}(\\kappa(\\tau), \\tau)$の双方に負号が揃い、次節の<!--ref:gram-upper-bound#sec-75-2|§{n}.2-->[§75.2](#sec-75-2)<!--/ref-->（定理 75.1）で見る通り、二乗ノルムから出る$2\\log c_{\\mathrm{B}}$の主な部分$-2\\sum_{\\ell \\in P} g_\\ell \\log\\ell$（そこから整除性損失$\\varepsilon_\\ell$と床関数による整数への丸めの分だけずれた誤差は$\\mathcal{E}$に吸収される）と一斉に噛み合う。

なお十分大きな$x$に対する$x^{99} \\le b$、$\\log b \\ge 5$、$N > x_1$は<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->（式\`(69.1)\`と\`(69.3)\`）から直接導かれる。実際、$\\log b \\ge x^\\varepsilon$は十分大きな$x$で$99\\log x$および$5$を上回るため$x^{99} \\le b$かつ$\\log b \\ge 5$が成り立つ。また各$\\kappa(\\tau) \\ge \\frac{a}{x_1} \\ge \\frac{b}{x_1}$と$\\log x_1 = O(x^{\\varepsilon/6})$、$\\log b \\ge x^\\varepsilon$から十分大きな$x$で$\\log\\bar{\\kappa} \\ge \\log b - \\log x_1 \\ge \\frac{1}{2}\\log b$となる。これと$M, \\mathrm{rd}_E \\ge 1$を式\`(69.3)\`に代入すれば、十分大きな$x$（$m \\ge \\sqrt{x}$）で

$$
\\log N \\ge \\left(\\frac{m}{2} - \\frac{15}{2}\\right)\\log b - (m - 1)\\log(2\\pi) > \\log x_1
$$

が成り立ち、$N > x_1$を得る。なお合計残差$R$は単独の$R_{q_0}(x)$そのものではなく、<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->で二尺度分解され$R = a\\bigl[\\#T\\bigl(R_{q_0}(x) - R_{q_0}(x_1)\\bigr) + \\#\\Phi_a R_1(x_1)\\bigr]$となる。

素数ごとの寄与を分離するため、各素数$\\ell \\in \\mathcal{P}$に対する局所素数和を

$$
s_\\ell(y, \\tau) := \\sum_{e=1}^\\infty \\frac{1 - \\chi_K(\\ell^e)}{2}\\left(\\frac{y}{\\ell^e} - \\kappa(-\\ell^e\\tau)\\right)_+
$$

と定める（$\\kappa \\ge 1$より有限和である）。分解素数（$\\chi_K(\\ell) = +1$）では係数が$0$、不活性素数（$\\chi_K(\\ell) = -1$）では奇数冪で$1$・偶数冪で$0$になる一方、分岐素数$\\ell = d$（$\\chi_K(d) = 0$）では全$e \\ge 1$で係数$\\frac{1}{2}$が残るため落とせない。

そこで$P := \\{\\ell \\in \\mathcal{P} : \\ell < x_1,\\ \\chi_K(\\ell) \\ne +1\\}$とおき、各$\\ell \\in P$の**利得**（gain）を

$$
g_\\ell := m \\sum_{\\tau \\in \\Phi_a} s_\\ell(a, \\tau) + m k \\sum_{\\tau \\in \\Phi} s_\\ell\\bigl(\\kappa(\\tau), \\tau\\bigr) \\ge 0
$$

と定め、$N > x_1$（$N \\notin P$）では$g_N := 0$と規約する。

$c_{\\mathrm{B}}$の上界を評価するため、サーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の局所整除性損失$\\varepsilon_\\ell := \\mathrm{divisibilityError}(\\ell)$に関する\`New.Data.divisibilityError_nonneg\`（$\\varepsilon_\\ell \\ge 0$）、\`New.Data.sum_divisibilityError_mul_log_le\`（$\\sum_{\\ell \\in P \\cup \\{N\\}} \\varepsilon_\\ell \\log \\ell \\le \\mathcal{E}_0$）、および\`New.Data.sum_log_smallNonsplitPrimes_union_le\`（$\\sum_{\\ell \\in P \\cup \\{N\\}} \\log \\ell \\le b$）を本書では証明せず用いる。これらのもとで、\`invGainFactor\`と呼ばれる有理正規化因子を

$$
c_{\\mathrm{B}} := \\prod_{\\ell \\in P \\cup \\{N\\}} \\ell^{-\\lfloor g_\\ell - \\varepsilon_\\ell\\rfloor} \\in \\mathbb{Q}_{>0}
$$

と定める。

たった$1$つの素数が$c_{\\mathrm{B}}$を通じて指数部にどんな**負の寄与**を生むのかを、<!--ex:gram-upper-bound#exr-75-1|問題 {n}.1-->[問題 75.1](../exercises/ex75.md#exr-75-1)<!--/ex-->と同じ計算用の玩具模型（許容データ$D$の尺度条件からは外した小数値）で追ってみよう。$d = 7 \\equiv 7 \\pmod 8$（$K = \\mathbb{Q}(\\sqrt{-7})$、$\\chi_{-7}$）、$\\Phi = \\{1, 3\\} = (\\mathbb{Z}/4\\mathbb{Z})^\\times$、$\\Phi_a = \\{1\\}$、$T = \\{3\\}$、$x = 2,\\ x_1 = 8,\\ b = 12,\\ a = xb = 24$とおくと、重みは$\\kappa(1) = \\frac{24}{8} = 3,\\ \\kappa(3) = 12$になる。この設定で不活性素数$\\ell = 3$（$\\chi_{-7}(3) = \\left(\\frac{3}{7}\\right) = -1$）の寄与だけを取り出すと、$e = 1$では$-3 \\cdot 1 \\equiv 1 \\pmod 4$ゆえ$\\kappa(1) = 3$が効いて$\\bigl(\\frac{24}{3} - 3\\bigr)_+ = 5$となり、$e \\ge 2$では$3^e \\ge 9 > 8$（$\\frac{24}{3^e} < 3 \\le \\kappa$）で消えるから$s_3(24, 1) = 5$を得る。また$\\kappa(\\tau)$側では$s_3(3, 1) = (1 - 3)_+ = 0$、および$-3 \\cdot 3 \\equiv 3 \\pmod 4$より$s_3(12, 3) = (4 - 12)_+ = 0$となるため、$\\ell = 3$の利得は$g_3 = 5m$である。

このとき$s_{\\mathrm{fin}}(24, 1)$（したがって$R$）への$\\ell = 3$の寄与は$\\nu = 3$の項$\\Lambda(3)\\bigl(1 - \\chi_{-7}(3)\\bigr)\\bigl(\\frac{24}{3} - 3\\bigr)_+ = (\\log 3) \\cdot 2 \\cdot 5 = 10\\log 3$であり、指数部$-m R$には$-10 m\\log 3$として現れる。他方、$c_{\\mathrm{B}}$に含まれる$\\ell = 3$の因子は（損失・丸めを除いた主値で）$3^{-g_3} = 3^{-5m}$であり、二乗ノルム$\\lVert \\Theta_1(c_{\\mathrm{B}}\\widetilde{y})\\rVert_\\sigma^2 = c_{\\mathrm{B}}^2 \\lVert \\Theta_1 \\widetilde{y}\\rVert_\\sigma^2$では$2$乗されるため、対数は$2\\log(3^{-5m}) = -10 m\\log 3$とちょうど一致して負の寄与$-m R$側の$-10 m\\log 3$を作り出す（残りの$\\ell = 5$と分岐素数$\\ell = 7$も含めた全素数の検算は<!--ex:gram-upper-bound#exr-75-1|問題 {n}.1-->[問題 75.1](../exercises/ex75.md#exr-75-1)<!--/ex--> (1)で行う）。

正の利得$g_\\ell - \\varepsilon_\\ell > 0$があるときは、評価から保証できる範囲で引き出す最大の整数冪をとるため床関数で整数へ切り下げる。床関数の丸め方だけを見る架空の小数値の例として、不活性素数$\\ell = 19$に仮に$g_{19} = 2.7,\\ \\varepsilon_{19} = 0.4$を置けば$\\lfloor 2.3\\rfloor = 2$より$19^{-2} < 1$が掛かり、一方$g_N = 0$の補助素数$N$に仮に$\\varepsilon_N = 0.3$を置けば負の非整数に対する床関数は小さい整数へ丸める<!--mn:mn-75-1-->ため$\\lfloor -0.3\\rfloor = -1$、すなわち指数$+1$の$N^{+1} > 1$が掛かって分母を払う形になる。実際の許容データでも丸めの結果すべての指数が整数となって$c_{\\mathrm{B}} \\in \\mathbb{Q}_{>0}$が定まり、すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で$\\sigma(c_{\\mathrm{B}}) = c_{\\mathrm{B}}$が不変に保たれる。

::: margin mn-75-1 | 負の床関数と有理正規化因子 | 負の非整数に対する床関数は小さい整数へ丸める
実数$t$に対する床関数は$t - 1 < \\lfloor t\\rfloor \\le t$を満たすため、$t = -0.3$では$\\lfloor -0.3\\rfloor = -1$になります。よって$g_\\ell - \\varepsilon_\\ell < 0$となる素数では$-\\lfloor g_\\ell - \\varepsilon_\\ell\\rfloor$が正の整数になり、最大で$(\\varepsilon_\\ell + 1)\\log\\ell$の誤差が対数上界へ乗ります。
:::

次の定理では、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data.localPrimeSum_eq_tsum\`および\`New.Data.two_mul_sum_gain_mul_log\`にあたる局所素数和分解・利得恒等式と、$c_{\\mathrm{B}}$による利得項の相殺および尺度吸収を証明する。

---

<a id="sec-75-2"></a>
## §75.2 局所素数和の分解恒等式と$c_{\\mathrm{B}}$による利得の整合

::: prereq
### 算術の基本定理とフォン・マンゴルト関数 | <!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->・<!--ref:arithmetic-abel#def-2-2|定義 {n}.2-->[定義 2.2](./ch02-arithmetic-and-abel-summation.md#def-2-2)<!--/ref-->
素数冪の一意表示と、素数冪$\\nu = \\ell^e$（$e \\ge 1$）で$\\Lambda(\\nu) = \\log\\ell$・それ以外で$0$となるフォン・マンゴルト関数。

### 保型シーソー恒等式 | <!--ref:seesaw-theta-chains#thm-71-1|第{n}章 定理 {n}.1-->[第71章 定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->
上下$2$本のテータリフト鎖を結ぶ保型シーソー恒等式（定理 75.1の後の接続で用いる）。

### 体自己同型の捻り二乗ノルム | <!--ref:covolume-simultaneous-index#def-74-2|第{n}章 §{n}.3 定義 {n}.2-->[第74章 §74.3 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->
有理定数$c_{\\mathrm{B}} \\in \\mathbb{Q}_{>0}$が不変に保たれる体自己同型$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$による二乗ノルム$\\lVert \\Theta_1 y\\rVert_\\sigma^2$。

### 主項・合計残差・局所素数和と有理正規化因子 | <!--ref:gram-upper-bound#sec-75-1|§{n}.1-->[§75.1](#sec-75-1)<!--/ref-->・<!--ref:gram-upper-bound#def-75-1|定義 {n}.1-->[定義 75.1](#def-75-1)<!--/ref-->
$h_{\\mathrm{main}}$、$R$、$\\mathcal{E}_0, \\mathcal{E}$、局所素数和$s_\\ell(y, \\tau)$、利得$g_\\ell$、および有理正規化因子$c_{\\mathrm{B}}$の定義。
:::

<!--ref:gram-upper-bound#sec-75-1|§{n}.1-->[§75.1](#sec-75-1)<!--/ref-->では、$1 \\le \\nu \\le a$の素数冪を走る大域の和$s_{\\mathrm{fin}}(y, \\tau)$（これにより$h_{\\mathrm{main}}$と$R$が定まる）と、素数$\\ell \\in P$ごとの局所和$s_\\ell(y, \\tau)$・利得$g_\\ell$（これにより有理正規化因子$c_{\\mathrm{B}}$が定まる）を別々に定義した。次の定理では、これら$2$つの系統を厳密な恒等式で互いに結び合わせる。

なぜ$g_\\ell$を$m\\sum_{\\tau \\in \\Phi_a} s_\\ell(a, \\tau) + m k\\sum_{\\tau \\in \\Phi} s_\\ell(\\kappa(\\tau), \\tau)$とおき、式(75.1)で係数$2$を掛けて$2\\sum_{\\ell \\in P} g_\\ell\\log\\ell$の形にまとめるのか。それは、正規化前の$\\widetilde{y}$に対する対数二乗ノルム上界の滑らかな主量$m\\,\\#\\Phi_a\\,s_{\\mathrm{main}} + m k\\sum_{\\tau \\in \\Phi} s_\\infty(\\kappa(\\tau))$に対し、有理正規化因子$c_{\\mathrm{B}}$を掛けた像$c_{\\mathrm{B}}\\widetilde{y}$の**二乗ノルム**$\\lVert\\Theta_1(c_{\\mathrm{B}}\\widetilde{y})\\rVert_\\sigma^2 = \\exp(2\\log c_{\\mathrm{B}})\\lVert\\Theta_1\\widetilde{y}\\rVert_\\sigma^2$をとると、対数尺度に加わる$2\\log c_{\\mathrm{B}}$の主な部分として$-2\\sum_{\\ell \\in P} g_\\ell\\log\\ell$（および損失$\\varepsilon_\\ell$と整数への丸めによるずれ高々$2\\mathcal{E}_0 + 2b$）が現れるからである。この係数$2$が$s_{\\mathrm{fin}} = 2\\sum_{\\ell \\in P} s_\\ell\\log\\ell$の係数$2$と一致することで滑らかな主量が$h_{\\mathrm{main}} - m R$へ変換され、残る損失・丸め・尺度誤差は基本因子$f a$に対数冪$(\\log b)^4$を掛けた$\\mathcal{E} = f a(\\log b)^4$の内部にすべて吸収される。

<a id="thm-75-1"></a>
> **定理 75.1（局所素数和分解・利得恒等式と正規化因子による消去）**
> 定義 75.1のデータ$D$において次が成り立つ。
>
> 1. **局所素数和への分解**
>    任意の実数$y \\le a$と$\\tau \\in \\Phi$に対し、素数$\\ell \\in \\mathcal{P}$と整数$e \\ge 1$が$\\ell^e \\ge x_1$を満たすならば$\\bigl(\\frac{y}{\\ell^e} - \\kappa(-\\ell^e\\tau)\\bigr)_+ = 0$である。とくに$\\ell \\ge x_1$または$\\chi_K(\\ell) = +1$のとき$s_\\ell(y, \\tau) = 0$となり、
>
>    $$
>    s_{\\mathrm{fin}}(y, \\tau) = 2 \\sum_{\\ell \\in P} s_\\ell(y, \\tau)\\log \\ell
>    $$
>
>    が成り立つ。
>
> 2. **利得恒等式**
>    次の等式が成り立つ：
>
>    $$
>    \\begin{aligned}
>    &h_{\\mathrm{main}} - m R + 2\\sum_{\\ell \\in P} g_\\ell \\log \\ell \\\\
>    &\\qquad = m\\,\\#\\Phi_a\\,s_{\\mathrm{main}} + m k \\sum_{\\tau \\in \\Phi} s_\\infty\\bigl(\\kappa(\\tau)\\bigr).
>    \\end{aligned} \\tag{75.1}
>    $$
>
> 3. **$c_{\\mathrm{B}}$による相殺と尺度吸収**
>    損失評価$\\sum_{\\ell \\in P \\cup \\{N\\}} \\varepsilon_\\ell \\log \\ell \\le \\mathcal{E}_0$および素数対数和評価$\\sum_{\\ell \\in P \\cup \\{N\\}} \\log \\ell \\le b$のもとで、
>
>    $$
>    \\log c_{\\mathrm{B}} \\le -\\sum_{\\ell \\in P} g_\\ell \\log \\ell + \\mathcal{E}_0 + b
>    $$
>
>    が成り立つ。さらに$D$の尺度条件（$f \\ge 1,\\ a = xb,\\ 1 \\le x \\le x_1,\\ x^{99} \\le b,\\ \\log b \\ge 5$）より$x^{99} + 4\\mathcal{E}_0 + 2b \\le \\mathcal{E}$が成立する。したがって、もし$\\widetilde{y} \\in \\mathcal{H}_0$がすべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で
>
>    $$
>    \\begin{aligned}
>    \\lVert \\Theta_1 \\widetilde{y}\\rVert_\\sigma^2
>    \\le \\exp\\Bigl(&x^{99} + 2\\mathcal{E}_0 + m\\,\\#\\Phi_a\\,s_{\\mathrm{main}} \\\\
>    &+ m k \\sum_{\\tau \\in \\Phi} s_\\infty\\bigl(\\kappa(\\tau)\\bigr)\\Bigr)
>    \\end{aligned}
>    $$
>
>    を満たせば、すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対して$\\lVert \\Theta_1(c_{\\mathrm{B}}\\widetilde{y})\\rVert_\\sigma^2 \\le \\exp(h_{\\mathrm{main}} - m R + \\mathcal{E})$が成り立つ。

**証明.**
**(1)**
$y \\le a$と$\\ell^e \\ge x_1$より、全$\\sigma \\in \\Phi$で$\\kappa(\\sigma) \\ge \\frac{a}{x_1}$であるから

$$
\\frac{y}{\\ell^e} \\le \\frac{a}{x_1} \\le \\kappa(-\\ell^e\\tau)
$$

となり、$\\bigl(\\frac{y}{\\ell^e} - \\kappa(-\\ell^e\\tau)\\bigr)_+ = 0$を得る。

とくに$\\ell \\ge x_1$なら全$e \\ge 1$で$\\ell^e \\ge x_1$ゆえ$s_\\ell(y, \\tau) = 0$であり、また$\\chi_K(\\ell) = +1$なら全$e \\ge 1$で$1 - \\chi_K(\\ell^e) = 0$ゆえ$s_\\ell(y, \\tau) = 0$となる。$s_{\\mathrm{fin}}(y, \\tau)$では$\\nu = \\ell^e \\le a$（$\\Lambda(\\ell^e) = \\log \\ell$）のみが残り、$\\ell \\ge x_1$および大なる$e$で項が消えるから、

$$
\\begin{aligned}
s_{\\mathrm{fin}}(y, \\tau)
&= \\sum_{\\ell \\in P} \\sum_{e=1}^\\infty (\\log \\ell)\\bigl(1 - \\chi_K(\\ell^e)\\bigr)\\left(\\frac{y}{\\ell^e} - \\kappa(-\\ell^e\\tau)\\right)_+ \\\\
&= 2\\sum_{\\ell \\in P} s_\\ell(y, \\tau)\\log \\ell
\\end{aligned}
$$

を得る。

**(2)**
$y = a$および$y = \\kappa(\\tau)$（$\\kappa(\\tau) \\in \\{b, a/x_1\\}$は$a = xb$以下）の双方に(1)を適用し、和の順序を交換すると、

$$
\\begin{aligned}
2\\sum_{\\ell \\in P} g_\\ell \\log \\ell
&= m \\sum_{\\tau \\in \\Phi_a} \\left(2\\sum_{\\ell \\in P} s_\\ell(a, \\tau)\\log \\ell\\right) \\\\
&\\quad + m k \\sum_{\\tau \\in \\Phi} \\left(2\\sum_{\\ell \\in P} s_\\ell\\bigl(\\kappa(\\tau), \\tau\\bigr)\\log \\ell\\right) \\\\
&= m \\sum_{\\tau \\in \\Phi_a} s_{\\mathrm{fin}}(a, \\tau) + m k \\sum_{\\tau \\in \\Phi} s_{\\mathrm{fin}}\\bigl(\\kappa(\\tau), \\tau\\bigr)
\\end{aligned}
$$

が成り立つ。ここへ定義 75.1 (2), (3)の

$$
\\begin{aligned}
h_{\\mathrm{main}} &= m k \\sum_{\\tau \\in \\Phi} s_\\infty\\bigl(\\kappa(\\tau)\\bigr) - m k \\sum_{\\tau \\in \\Phi} s_{\\mathrm{fin}}\\bigl(\\kappa(\\tau), \\tau\\bigr), \\\\
m R &= m \\sum_{\\tau \\in \\Phi_a} s_{\\mathrm{fin}}(a, \\tau) - m\\,\\#\\Phi_a\\,s_{\\mathrm{main}}
\\end{aligned}
$$

を用いて$h_{\\mathrm{main}}$を足し、$m R$を引いて整理すれば式(75.1)を得る。

**(3)**
各$\\ell \\in P \\cup \\{N\\}$で$-\\lfloor g_\\ell - \\varepsilon_\\ell\\rfloor < -(g_\\ell - \\varepsilon_\\ell) + 1$が成り立つから、$c_{\\mathrm{B}}$の対数をとって$g_N = 0$を用いれば、

$$
\\begin{aligned}
\\log c_{\\mathrm{B}}
&= \\sum_{\\ell \\in P \\cup \\{N\\}} -\\lfloor g_\\ell - \\varepsilon_\\ell\\rfloor \\log \\ell \\\\
&\\le -\\sum_{\\ell \\in P} g_\\ell \\log \\ell + \\sum_{\\ell \\in P \\cup \\{N\\}} \\varepsilon_\\ell \\log \\ell + \\sum_{\\ell \\in P \\cup \\{N\\}} \\log \\ell \\\\
&\\le -\\sum_{\\ell \\in P} g_\\ell \\log \\ell + \\mathcal{E}_0 + b
\\end{aligned}
$$

を得る。次に$x^{99} \\le b \\le a$、$f \\ge 1$、$\\log b \\ge 5$から、

$$
\\begin{aligned}
x^{99} + 4\\mathcal{E}_0 + 2b
&\\le 3b + 4 f a (\\log b)^3 \\\\
&\\le f a\\bigl(3 + 4(\\log b)^3\\bigr) \\\\
&\\le f a (\\log b)^3 \\left(\\frac{3}{125} + 4\\right) \\\\
&< 5 f a (\\log b)^3 \\le f a (\\log b)^4 = \\mathcal{E}
\\end{aligned}
$$

が成立する。最後に$c_{\\mathrm{B}} \\in \\mathbb{Q}_{>0}$ゆえ$\\sigma(c_{\\mathrm{B}}) = c_{\\mathrm{B}}$であり、$\\lVert\\Theta_1(c_{\\mathrm{B}}\\widetilde{y})\\rVert_\\sigma^2 = \\exp(2\\log c_{\\mathrm{B}})\\lVert\\Theta_1\\widetilde{y}\\rVert_\\sigma^2$となる。上の$2$つの不等式と仮定の指数上界および式(75.1)を指数部で合わせると、

$$
\\begin{aligned}
&2\\log c_{\\mathrm{B}} + x^{99} + 2\\mathcal{E}_0 + m\\,\\#\\Phi_a\\,s_{\\mathrm{main}} + m k \\sum_{\\tau \\in \\Phi} s_\\infty\\bigl(\\kappa(\\tau)\\bigr) \\\\
&\\qquad \\le m\\,\\#\\Phi_a\\,s_{\\mathrm{main}} + m k \\sum_{\\tau \\in \\Phi} s_\\infty\\bigl(\\kappa(\\tau)\\bigr) \\\\
&\\qquad \\quad - 2\\sum_{\\ell \\in P} g_\\ell \\log \\ell + x^{99} + 4\\mathcal{E}_0 + 2b \\\\
&\\qquad \\le h_{\\mathrm{main}} - m R + \\mathcal{E}
\\end{aligned}
$$

となるため、$\\lVert\\Theta_1(c_{\\mathrm{B}}\\widetilde{y})\\rVert_\\sigma^2 \\le \\exp(h_{\\mathrm{main}} - m R + \\mathcal{E})$が従う（$\\Theta_1\\widetilde{y} = 0$でも成立する）。$\\blacksquare$

定理 75.1が本書内で完全に証明したのは、定義 75.1の局所素数和への分解、利得恒等式、および$c_{\\mathrm{B}}$を掛けたときの指数相殺と誤差吸収という組み合わせ論的・解析的恒等式である。一方、<!--ref:inert-prime-divisibility#prop-67-2|第{n}章 命題 {n}.2-->[第67章 命題 67.2](./ch67-cm-normal-form-and-inert-divisibility.md#prop-67-2)<!--/ref-->で手計算したのも、単一の不活性素数・高さ$1$の小行列式積に対する付値下界という特殊化に限られていた。したがって<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->の例や定理 75.1の恒等式だけから一般の定理Aを導くことはできない。定理 75.1 (3)の仮定に現れた正規化前の二乗ノルム上界（その指数部の$x^{99}$は、良い型への射影・平行移動・$\\#G$倍を経て目標空間へ送る際に原典の\`h_target\`で見込む損失にあたる）、上段$m$段の一般シューア多項式ジェット評価、分岐素数$d$・補助素数$N$を含む全素数での損失評価$\\varepsilon_\\ell$、ならびに<!--ref:seesaw-theta-chains#thm-71-1|第{n}章 定理 {n}.1-->[第71章 定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->の保型シーソー恒等式を介した全$h \\in G,\\ \\sigma \\in \\operatorname{Aut}(\\mathbb{C})$一様評価は、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data.span_short_integralRamified_eq_top\`（内部で\`span_isShort_ramifiedSourceForms_eq_top\`と\`h_target\`を結合）および\`New.Data.indexLe_normalizedPoincare\`として外部から受け取り、次節の定理 75.2（定理A）にまとめる。

---

<a id="sec-75-3"></a>
## §75.3 短い整形式への張り直しとグラム上界

::: prereq
### 和空間の生成系からの独立列抽出と定理B | <!--ref:theta-lifts#lem-73-2|第{n}章 補題 {n}.2-->[第73章 補題 73.2](./ch73-chained-theta-lifts-and-second-moment.md#lem-73-2)<!--/ref-->・<!--ref:theta-lifts#thm-73-2|定理 {n}.2-->[定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->
有限生成系が張る和空間からの線形独立列抽出、および平行移動集合$I \\subseteq G$による$(\\#I)\\dim_{\\mathbb{C}} S \\le 5d_{\\mathrm{T}}\\log(1 + 2b^2)$・次元下界$(1 - 4/b^2)d_{\\mathrm{T}}$（定理B）。

### アダマールの不等式 | <!--ref:covolume-simultaneous-index#thm-74-1|第{n}章 §{n}.1 定理 {n}.1-->[第74章 §74.1 定理 74.1](./ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref-->
任意の$n$本のベクトル列のグラム行列式に対する上界$\\det G(v_1, \\dots, v_n) \\le \\prod_{j=1}^n \\lVert v_j\\rVert^2$。

### 捻り余体積上界と共役グラム行列式 | <!--ref:covolume-simultaneous-index#def-74-2|第{n}章 §{n}.3 定義 {n}.2-->[第74章 §74.3 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->・<!--ref:covolume-simultaneous-index#lem-74-1|補題 {n}.1-->[補題 74.1](./ch74-gram-determinant-and-simultaneous-index.md#lem-74-1)<!--/ref-->
$\\operatorname{CovolumeLe}(y, c)$からの共役グラム行列式上界$\\lvert\\sigma(\\det G_{\\mathrm{id}}(y))\\rvert \\le \\exp(c)$。

### 出発側整形式と同時整化指数 | <!--ref:covolume-simultaneous-index#def-74-3|第{n}章 §{n}.4 定義 {n}.3-->[第74章 §74.4 定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->
出発側整形式$S_{\\mathbb{Z}}$と、各素数$\\ell$についてレベル積が$\\ell$と互いに素な全$m$重許容捻りに対する$\\operatorname{IndexLe}(y, \\delta)$の定義。

### 合計残差と正規化因子 | <!--ref:gram-upper-bound#def-75-1|§{n}.1 定義 {n}.1-->[§75.1 定義 75.1](#def-75-1)<!--/ref-->・<!--ref:gram-upper-bound#thm-75-1|§{n}.2 定理 {n}.1-->[§75.2 定理 75.1](#thm-75-1)<!--/ref-->
合計残差$R$と誤差尺度$\\mathcal{E}_0, \\mathcal{E}$、および$c_{\\mathrm{B}}$による利得項の相殺。
:::

ここまでで$c_{\\mathrm{B}}$による正規化が、定理 75.1 (3)の仮定を満たす無捻り終点像$\\Theta_1(c_{\\mathrm{B}}\\widetilde{y})$の$\\sigma$-捻り二乗ノルムを$\\exp(h_{\\mathrm{main}} - m R + \\mathcal{E})$以下に抑える仕組みが見えた。以下で出発元$\\varphi \\in S_{\\mathbb{Z}}$に対する「短さ」と呼ぶ条件は、$\\varphi$そのものの出発空間上のノルムではなく、すべての$h \\in G,\\ \\sigma \\in \\operatorname{Aut}(\\mathbb{C})$にわたる無捻り終点像$\\Theta_1(\\mathfrak{p}_h\\varphi)$のこの二乗ノルム上界を指す。ただし、<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->の高さ$1$特殊化と定理 75.1だけでは$S$全体の生成や各$\\ell$と互いに素なレベル積をもつ全$m$重許容捻りの同時整化までは届かないため、一般の保型・算術評価であるサーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data.span_short_integralRamified_eq_top\`および\`New.Data.indexLe_normalizedPoincare\`（ルビンスタイン[\`[Rub26]\`](../references/bibliography.md#bib-rub26)短縮版解説v1.5.15 §12 定理12.1にまとめられた**定理A**）を本書では証明せず用い、定理Bと組み合わせてグラム行列式の解析的上界（定理 75.3）を証明する。

<a id="thm-75-2"></a>
> **定理 75.2（短い整形式による生成と同時整化指数の上界——定理A）**
> <!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->および定義 75.1のデータ$D$において、次が成り立つ。
>
> 1. **短い分岐整形式による生成**
>    出発側の整形式集合$S_{\\mathbb{Z}} \\subseteq S$のうち、すべての平行移動$h \\in G$とすべての体自己同型$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対して正規化リフト像の二乗ノルム上界を満たす元の集合
>
>    $$
>    \\begin{aligned}
>    \\mathcal{F}_{\\mathrm{short}} := \\Bigl\\{\\varphi \\in S_{\\mathbb{Z}} :\\ &\\forall h \\in G,\\ \\forall \\sigma \\in \\operatorname{Aut}(\\mathbb{C}), \\\\
>    &\\bigl\\lVert \\Theta_1(\\mathfrak{p}_h \\varphi)\\bigr\\rVert_\\sigma^2 \\le \\exp(h_{\\mathrm{main}} - m R + \\mathcal{E})\\Bigr\\}
>    \\end{aligned}
>    $$
>
>    は、$S$を複素線形空間として張る：$\\operatorname{span}_{\\mathbb{C}}(\\mathcal{F}_{\\mathrm{short}}) = S$。
>
> 2. **正規化ポアンカレ像の同時整化指数**
>    任意の有限部分集合$I \\subseteq G$、任意の正整数$n \\in \\mathbb{N}$、および任意の$h_1, \\dots, h_n \\in I$と$\\varphi_1, \\dots, \\varphi_n \\in S_{\\mathbb{Z}}$に対し、像の$n$組$y := (\\mathfrak{p}_{h_1}\\varphi_1, \\dots, \\mathfrak{p}_{h_n}\\varphi_n) \\in \\mathcal{H}_0^n$は
>
>    $$
>    \\operatorname{IndexLe}\\bigl(y,\\ 2(\\#I)(\\dim_{\\mathbb{C}} S)\\mathcal{E}_0\\bigr)
>    $$
>
>    を満たす。

定理 75.2を読む際の$2$つの要点に注意しよう。第$1$に、(1)は「$S_{\\mathbb{Z}}$の元すべてが$\\mathcal{F}_{\\mathrm{short}}$に入る」という主張ではない（非零像をもつ$\\varphi \\in S_{\\mathbb{Z}}$を大きな整数倍$k\\varphi \\in S_{\\mathbb{Z}}$にすれば上界を超える）。主張しているのは、出発元そのもののノルムではなく全$h \\in G,\\ \\sigma \\in \\operatorname{Aut}(\\mathbb{C})$での無捻り像$\\Theta_1(\\mathfrak{p}_h\\varphi)$がこの二乗ノルム評価を満たす元$\\varphi \\in \\mathcal{F}_{\\mathrm{short}}$が$S_{\\mathbb{Z}}$の中に存在し、それだけで$S$全体を生成できることである。第$2$に、(2)の上界$2(\\#I)(\\dim_{\\mathbb{C}} S)\\mathcal{E}_0$は列$y$の独立性も$\\varphi_i \\in \\mathcal{F}_{\\mathrm{short}}$も仮定せず成り立ち、上限に本数$n$が現れない。

ここで平行移動の集合$I$を残して短い生成系へ張り直す意味を$2$次元模型で確かめよう。$S = \\mathbb{C}^2$（$S_{\\mathbb{Z}} = \\mathbb{Z}^2$）、$\\mathcal{H}_0 = \\mathbb{C}^2$（標準エルミート内積、$\\Theta_1 = \\operatorname{id}_{\\mathbb{C}^2}$）、$I = \\{h_1, h_2\\}$とおき、$\\mathfrak{p}_{h_1}(z_1, z_2) := (z_1, 0)^{\\mathsf{T}}$、$\\mathfrak{p}_{h_2}(z_1, z_2) := (z_1, z_2)^{\\mathsf{T}}$、短さ条件を$\\forall h \\in I,\\ \\lVert\\mathfrak{p}_h\\varphi\\rVert^2 \\le 1$とする。

定理B（<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->）は集合$I$のもとでの和空間の次元下界に加え、任意の有限生成系から独立列を抽出できることを保証するが、選んだ生成系の短さまでは保証しない（一方で一つの生成系しか固定できないわけではなく、$I$を保ったまま別の生成系へ差し替えられる）。もし歪んだ整基底$\\psi_1 = (1, 0)^{\\mathsf{T}},\\ \\psi_2 = (1000, 1)^{\\mathsf{T}} \\in \\mathbb{Z}^2$から$y_1' = \\mathfrak{p}_{h_1}\\psi_1 = (1, 0)^{\\mathsf{T}}$および$y_2' = \\mathfrak{p}_{h_2}\\psi_2 = (1000, 1)^{\\mathsf{T}}$を選ぶと、グラム行列は$G(y_1', y_2') = \\begin{pmatrix} 1 & 1000 \\\\ 1000 & 1000001 \\end{pmatrix}$で$\\det G(y_1', y_2') = 1$であるにもかかわらず、アダマールの不等式による上界$\\lVert y_1'\\rVert^2 \\lVert y_2'\\rVert^2 = 1 \\cdot 1000001 = 1000001$は$100$万倍以上に膨らんでしまう。

そこで集合$I$自体は保ったまま、和空間$W_I := \\sum_{h \\in I} \\mathfrak{p}_h(S)$を短さ条件を満たす$(1, 0)^{\\mathsf{T}}, (0, 1)^{\\mathsf{T}} \\in \\mathbb{Z}^2$の像で張り直せば、$y_1 = \\mathfrak{p}_{h_1}(1, 0)^{\\mathsf{T}} = (1, 0)^{\\mathsf{T}}$と$y_2 = \\mathfrak{p}_{h_2}(0, 1)^{\\mathsf{T}} = (0, 1)^{\\mathsf{T}}$が抜き直せ、アダマール上界が$1 \\cdot 1 = 1 = \\det G(y_1, y_2)$へ回復する。これを一般次元で実行するのが次の主定理である。

<a id="thm-75-3"></a>
> **定理 75.3（短い線形独立列の抽出とグラム行列式の解析的上界）**
> <!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->および定義 75.1のデータ$D$（とくに$d_{\\mathrm{T}} = \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0,\\ \\log b \\ge 5$）において、<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->（定理B）と定理 75.2（定理A）を用いれば、整数$n \\in \\mathbb{N}$と$\\mathcal{H}_0$内の$\\mathbb{C}$-線形独立な$n$組$y = (y_1, \\dots, y_n) \\in \\mathcal{H}_0^n$が存在して次の$3$条件をすべて満たす。
>
> 1. **次元下界・上界**：$\\left(1 - \\dfrac{4}{b^2}\\right)d_{\\mathrm{T}} \\le n \\le d_{\\mathrm{T}}$。
> 2. **捻り余体積上界**：$c := n(h_{\\mathrm{main}} - m R + \\mathcal{E})$とおくとき$\\operatorname{CovolumeLe}(y, c)$が成り立つ（この段階では括弧内の符号が未定であるため、$n \\le d_{\\mathrm{T}}$を使って係数$n$を$d_{\\mathrm{T}}$へ置き換えてはならない）。とくに<!--ref:covolume-simultaneous-index#lem-74-1|第{n}章 補題 {n}.1-->[第74章 補題 74.1](./ch74-gram-determinant-and-simultaneous-index.md#lem-74-1)<!--/ref-->より、すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対して
>
>    $$
>    \\bigl\\lvert\\sigma\\bigl(\\det G_{\\mathrm{id}}(y)\\bigr)\\bigr\\rvert \\le \\exp\\bigl(n(h_{\\mathrm{main}} - m R + \\mathcal{E})\\bigr)
>    $$
>
>    が成り立つ。
> 3. **同時整化指数上界**：$\\delta := 10 d_{\\mathrm{T}}\\log(1 + 2b^2)\\,\\mathcal{E}_0$とおくとき$\\operatorname{IndexLe}(y, \\delta)$が成り立つ。

**証明.**
**(1)**
仮定$\\log b \\ge 5$と$e > 2$より$b \\ge e^5 > 32$、したがって$b^2 > 1024 \\ge 72$が成り立つため、<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->（定理B）を適用できる。これにより有限部分集合$I \\subseteq G$であって、
- $(\\#I)\\dim_{\\mathbb{C}} S \\le 5 d_{\\mathrm{T}}\\log(1 + 2b^2)$、かつ
- 和部分空間$W_I := \\sum_{h \\in I}\\mathfrak{p}_h(S) \\subseteq \\mathcal{H}_0$の次元$n := \\dim_{\\mathbb{C}} W_I$が$n \\ge \\bigl(1 - \\frac{4}{b^2}\\bigr)d_{\\mathrm{T}}$を満たす

ものを$1$つとる。$b^2 > 4$より$1 - \\frac{4}{b^2} > 0$であり、$d_{\\mathrm{T}} > 0$から$n \\ge 1$（$n \\in \\mathbb{N}$）かつ$W_I \\subseteq \\mathcal{H}_0$より$n \\le d_{\\mathrm{T}}$が成り立つ。

次に、定理 75.2 (1)を用いて$\\mathcal{F}_{\\mathrm{short}}$から$S$の有限生成系を切り出そう。$W_I = \\sum_{h \\in I}\\mathfrak{p}_h(S)$は線形写像による$S$の像の和であり$\\dim_{\\mathbb{C}} W_I = n \\ge 1$だから$S \\ne \\{0\\}$、すなわち$d_S := \\dim_{\\mathbb{C}} S \\ge 1$である。そこで$S$の$\\mathbb{C}$-基底$(\\psi_1, \\dots, \\psi_{d_S})$をとると、$\\operatorname{span}_{\\mathbb{C}}(\\mathcal{F}_{\\mathrm{short}}) = S$より各$\\psi_r$は有限線形結合$\\psi_r = \\sum_{s=1}^{m_r} \\alpha_{r, s}\\varphi_{r, s}$（$\\varphi_{r, s} \\in \\mathcal{F}_{\\mathrm{short}}$）と書ける。そこで有限合併

$$
\\mathcal{F}_0 := \\bigcup_{r=1}^{d_S}\\bigl\\{\\varphi_{r, 1}, \\dots, \\varphi_{r, m_r}\\bigr\\} \\subseteq \\mathcal{F}_{\\mathrm{short}}
$$

をとれば$\\mathcal{F}_0$は$S$を張る有限生成系になる。これに<!--ref:theta-lifts#lem-73-2|第{n}章 補題 {n}.2-->[第73章 補題 73.2](./ch73-chained-theta-lifts-and-second-moment.md#lem-73-2)<!--/ref--> (2)を適用すると、有限集合$\\{\\mathfrak{p}_h\\varphi : h \\in I,\\ \\varphi \\in \\mathcal{F}_0\\}$から$W_I$の基底をなす$\\mathbb{C}$-線形独立な$n$組$y = (y_1, \\dots, y_n)$を選べる。各成分は$y_i = \\mathfrak{p}_{h_i}\\varphi_i$（$h_i \\in I,\\ \\varphi_i \\in \\mathcal{F}_0 \\subseteq \\mathcal{F}_{\\mathrm{short}} \\subseteq S_{\\mathbb{Z}}$）の形である。

**(2)**
任意の$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$をとり、$\\mathbb{C}^K$に内積$\\langle u, w\\rangle_H := u^* H w$を入れたうえで、$z_\\sigma(y)$に<!--ref:covolume-simultaneous-index#thm-74-1|第{n}章 定理 {n}.1-->[第74章 定理 74.1](./ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref--> (3)のアダマールの不等式(74.3)と定理 75.2 (1)の二乗ノルム上界を適用すると、

$$
\\begin{aligned}
\\det G_\\sigma(y)
&\\le \\prod_{i=1}^n \\lVert \\Theta_1 y_i\\rVert_\\sigma^2 \\\\
&= \\prod_{i=1}^n \\bigl\\lVert \\Theta_1(\\mathfrak{p}_{h_i}\\varphi_i)\\bigr\\rVert_\\sigma^2 \\\\
&\\le \\prod_{i=1}^n \\exp(h_{\\mathrm{main}} - m R + \\mathcal{E}) \\\\
&= \\exp\\!\\bigl(n(h_{\\mathrm{main}} - m R + \\mathcal{E})\\bigr) = \\exp(c)
\\end{aligned}
$$

を得る。これが全$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で成り立つため$\\operatorname{CovolumeLe}(y, c)$が成立し、<!--ref:covolume-simultaneous-index#lem-74-1|第{n}章 補題 {n}.1-->[第74章 補題 74.1](./ch74-gram-determinant-and-simultaneous-index.md#lem-74-1)<!--/ref-->から$\\lvert\\sigma(\\det G_{\\mathrm{id}}(y))\\rvert \\le \\exp(c)$が従う。

**(3)**
上の$y_i = \\mathfrak{p}_{h_i}\\varphi_i$（$h_i \\in I,\\ \\varphi_i \\in S_{\\mathbb{Z}}$）に定理 75.2 (2)を適用すると$\\operatorname{IndexLe}\\bigl(y,\\ 2(\\#I)(\\dim_{\\mathbb{C}} S)\\mathcal{E}_0\\bigr)$が成り立つ。$\\mathcal{E}_0 > 0$と$(\\#I)\\dim_{\\mathbb{C}} S \\le 5 d_{\\mathrm{T}}\\log(1 + 2b^2)$より

$$
2(\\#I)(\\dim_{\\mathbb{C}} S)\\mathcal{E}_0 \\le 10 d_{\\mathrm{T}}\\log(1 + 2b^2)\\,\\mathcal{E}_0 = \\delta
$$

となるため、<!--ref:covolume-simultaneous-index#def-74-3|第{n}章 定義 {n}.3-->[第74章 定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref--> (3)で同じ指数族$(e_\\ell)_{\\ell \\in \\mathcal{P}}$がそのまま使えて上界を緩められることから、$\\operatorname{IndexLe}(y, \\delta)$が成り立つ。$\\blacksquare$

ここで定理 75.3 (2)の$c = n(h_{\\mathrm{main}} - m R + \\mathcal{E})$において、$n \\le d_{\\mathrm{T}}$だからといって係数$n$を$d_{\\mathrm{T}}$へ置き換えてはならない。この上界を導く段階では括弧内の符号を仮定しない<!--mn:mn-75-2-->ためである。たとえば$n = 99 < 100 = d_{\\mathrm{T}}$のとき括弧内が$-10 < 0$であれば、$99 \\cdot (-10) = -990 > -1000 = 100 \\cdot (-10)$となり、勝手に$d_{\\mathrm{T}}$へ取り替えると上界の保証が失われる。係数$n$をそのまま保って<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の算術的下界と突き合わせ、<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->で左辺へ$n m R$を移した後に$(n - d_{\\mathrm{T}})(h_{\\mathrm{main}} + \\mathcal{E})$を捨てる段階で初めて$n \\le d_{\\mathrm{T}}$が生きる。

::: margin mn-75-2 | 次元係数を保ったまま後続章へ渡す理由 | この上界を導く段階では括弧内の符号を仮定しない
もし$h_{\\mathrm{main}} - m R + \\mathcal{E} < 0$であれば、$n$をそれより大きい$d_{\\mathrm{T}}$に替えると右辺は小さくなり、上界の保証が失われます。後の定理Cとの結合で左辺へ$n m R$を移し、右辺に$(n - d_{\\mathrm{T}})(h_{\\mathrm{main}} + \\mathcal{E})$をまとめた上で、$h_{\\mathrm{main}} + \\mathcal{E} \\ge 0$と$n \\le d_{\\mathrm{T}}$によりこの項を$0$以下として捨てます。
:::

::: tip ここを覚えておこう（後の章への伏線）：なぜ許容捻りとヘッケ$L$値が次章以降で必要になるのか
定理 75.3で得た$n$本の線形独立列$y$と自明な捻り$\\Theta_1 y$だけでは、終点像が線形独立に残ること（$\\det G_{\\mathrm{id}}(y) > 0$）も、全$\\sigma$に共通の上界$c$が整化費用$\\delta$に比べて小さくなりすぎないことも保証されません。$\\operatorname{IndexLe}(y, \\delta)$で制御した行列$u$は、$\\gcd(\\operatorname{normQ}(\\xi), \\ell) = 1$なる**すべての$m$重許容捻り$\\xi$の像$\\Theta_\\xi y$をも同時に整化**します。まず<!--ch:doubling-rallis..chain-determinant-hecke-ratios-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->で二重化法・ラリス内積公式と比較リフトによって許容捻りのグラム行列式比を部分ヘッケ$L$値の比へ橋渡しし、続く<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->では$n < d_{\\mathrm{T}}$なら補充して$\\mathcal{H}_0$の基底を完成させるとともに、場所ごとに正則な比較用の$m$重許容捻り族を選んで積公式と高さ評価から算術的下界$d_{\\mathrm{T}}(h_{\\mathrm{main}} - 3\\mathcal{E}) \\le c + 2\\delta$（定理C）を組み立てます。
:::

第XIV部の到達点を§75.3の小さな$2$次元例へ引き戻して見直そう。歪んだ整基底から抜き出した列を捨て、定理Bの平行移動集合$I$を保ったまま無捻り像が短い生成系$\\mathcal{F}_{\\mathrm{short}}$から選び直したことで、私たちが抑えたい合計残差$R$（<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で二尺度分解を経て<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の二次ひねり残差$R_{q_0}(u)$の上界へつながる量）が、ついに全$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に共通の余体積上界$\\exp(c)$の対数尺度$c = n(h_{\\mathrm{main}} - m R + \\mathcal{E})$の中に負号付きで現れた。もし$R$が過大なら、この$n$本の列$y$を無捻りで終点へ送った像$\\Theta_1 y$のグラム行列式$\\det G_\\sigma(y)$（したがって$\\lvert\\sigma(\\det G_{\\mathrm{id}}(y))\\rvert$も）は、すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で一斉に極端に小さくなるはずである。

しかし出発側$\\mathcal{H}_0$で$y$が線形独立であっても、終点へ送った像$\\Theta_1 y$が潰れない保証はまだなく、<!--ch:covolume-simultaneous-index-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)<!--/ch-->冒頭の$\\det G = \\sin^2 t \\to 0+$が示した通り、上界だけでは終点の像同士が平行に近づいて体積が$0$へ縮む余地も残る。**いま選び出したこの同じ$n$本の独立列$y$を送った先の像について、すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に共通の上界を表す$c$が、分母を払う費用$\\delta$に比べて小さくなりすぎることを防げるだろうか。**この問い（個々の$\\det G_{\\mathrm{id}}(y)$単独ではなく$c + 2\\delta$に対する算術的下界）に答えるため、定理 75.3 (3)の同時整化指数$\\operatorname{IndexLe}(y, \\delta)$を携えて次章から**第XV部「体積の下限から零点へ」**（<!--ch:doubling-rallis..grh-rh-completion-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）へ進む。

---

<a id="sec-75-4"></a>
## §75.4 演習問題

---

<a id="col-75-01"></a>
::: info 章末余白コラム：最短の独立ベクトルを並べても整基底になるとは限らない——5次元で起きる逆転
§75.3の$2$次元模型では、歪んだ基底$(1, 0)^{\\mathsf{T}}, (1000, 1)^{\\mathsf{T}}$を短い元$(1, 0)^{\\mathsf{T}}, (0, 1)^{\\mathsf{T}}$へ張り直すことで、元の整数格子$\\mathbb{Z}^2$の基底もアダマールの等号も一挙に回復した。では一般に、ある格子$L \\subset \\mathbb{R}^d$の中で**最短の非零ベクトルばかりを$d$本線形独立に選べば**、それで$L$全体の$\\mathbb{Z}$-基底が得られるだろうか。実は次の格子族$L_d$を調べると、$d = 4$では最短独立組の選び方によって$\\mathbb{Z}$-基底にも非基底（指数$2$）にもなり、さらに**$d = 5$になると$L_5$の最短独立組はどれを選んでも$\\mathbb{Z}$-基底にならない**という逆転が起きる。

標準ユークリッド内積をもつ$\\mathbb{R}^d$（$d \\ge 2$）において、整数格子$\\mathbb{Z}^d$に半整数ベクトル$v_* := \\frac{1}{2}(1, 1, \\dots, 1)^{\\mathsf{T}}$を付け加えて生成される格子

$$
L_d := \\mathbb{Z}^d + \\mathbb{Z}v_*
$$

を手計算してみよう。標準基底$e_1, \\dots, e_d$について$e_d = 2v_* - (e_1 + \\cdots + e_{d-1})$と書けるから、$(e_1, \\dots, e_{d-1}, v_*)$は$L_d$の$\\mathbb{Z}$-基底をなす。この基底を列に並べた行列を$B := (e_1, \\dots, e_{d-1}, v_*) \\in M_d(\\mathbb{R})$とおき、部分格子$\\mathbb{Z}^d \\subseteq L_d$の基底$(e_1, \\dots, e_d)$の旧基底$B$に関する座標を列に並べた上三角整数行列$U \\in M_d(\\mathbb{Z})$（第$d$列が$(-1, \\dots, -1, 2)^{\\mathsf{T}}$、対角成分が$1, \\dots, 1, 2$）をとると$B U = I_d$（$\\det U = 2$）が成り立つ。よって<!--ref:covolume-simultaneous-index#prop-74-1|第{n}章 命題 {n}.1-->[第74章 命題 74.1](./ch74-gram-determinant-and-simultaneous-index.md#prop-74-1)<!--/ref-->により指数は$[L_d : \\mathbb{Z}^d] = \\lvert\\det U\\rvert = 2$であり、$L_d$のグラム行列式は$\\det G(e_1, \\dots, e_{d-1}, v_*) = (\\det B)^2 = \\frac{1}{4}$になる。

ここで$L_d \\setminus \\{0\\}$に属するベクトルの長さの二乗を、$2$つの剰余類に分けて比べる：
- **整数点$m \\in \\mathbb{Z}^d \\setminus \\{0\\}$**：少なくとも$1$つの座標が絶対値$1$以上の整数ゆえ$\\lVert m\\rVert^2 \\ge 1$であり、最小値$1$は$\\pm e_1, \\dots, \\pm e_d$の$2d$本だけで達成される。
- **半整数点$v_* + m$（$m \\in \\mathbb{Z}^d$）**：各座標が$\\frac{1}{2} + m_j \\in \\mathbb{Z} + \\frac{1}{2}$であるから絶対値は少なくとも$\\frac{1}{2}$以上になり、最小二乗ノルムは

  $$
  \\lVert v_* + m\\rVert^2 \\ge d \\cdot \\left(\\frac{1}{2}\\right)^2 = \\frac{d}{4}
  $$

  となる（等号は各座標が$\\pm\\frac{1}{2}$の$2^d$本で達成）。

$d = 2, 3$では$\\frac{d}{4} < 1$ゆえ半整数点側が最短（二乗ノルム$\\frac{d}{4}$）になり、その最短ベクトルだけから$L_d$の$\\mathbb{Z}$-基底が取れる（$d = 2$では$\\frac{1}{2}(1, \\pm 1)^{\\mathsf{T}}$の$2$本、$d = 3$では$v_*$と$\\frac{1}{2}(-1, 1, 1)^{\\mathsf{T}}, \\frac{1}{2}(1, -1, 1)^{\\mathsf{T}}$の$3$本）。$d = 4$では$\\frac{4}{4} = 1$で両剰余類の最小二乗ノルムが$1$に並ぶため、$(e_1, e_2, e_3, v_*)$のようにすべて最短の$\\mathbb{Z}$-基底が取れると同時に、$(e_1, e_2, e_3, e_4)$もすべて最短でありながら指数$2$の$\\mathbb{Z}^4 \\subsetneq L_4$しか張らず$\\mathbb{Z}$-基底にはならない。そして**$d = 5$になると$\\frac{5}{4} > 1$と大小が逆転する**。この結果、$L_5$の中で最短の非零ベクトルから線形独立な$5$本をどう選んでも整数軸の$\\pm e_1, \\dots, \\pm e_5$（二乗ノルムすべて$1$、アダマール積$1$）に限られ、どれも指数$2$の真部分格子$\\mathbb{Z}^5 \\subsetneq L_5$にとどまって$L_5$の$\\mathbb{Z}$-基底にはならない。逆に$L_5$の任意の$\\mathbb{Z}$-基底$(b_1, \\dots, b_5)$は各$\\lVert b_j\\rVert^2 \\ge 1$かつ半整数剰余類（$\\lVert b_j\\rVert^2 \\ge \\frac{5}{4}$）を少なくとも$1$本含むため、アダマール積$\\prod_{j=1}^5 \\lVert b_j\\rVert^2$は必ず$\\frac{5}{4}$以上になる。

「体の上で空間を張る短い独立組」と「格子全体を$\\mathbb{Z}$上で張る整基底」とが高次元では一致しないというこの現象は、定理 75.2 (1)が短い像をもつ整形式の集合$\\mathcal{F}_{\\mathrm{short}} \\subseteq S_{\\mathbb{Z}}$に$\\mathbb{Z}$-基底ではなく$\\operatorname{span}_{\\mathbb{C}}(\\mathcal{F}_{\\mathrm{short}}) = S$だけを要求する理由を照らしている。なお定理 75.2 (2)の$\\operatorname{IndexLe}$は、格子の部分指数$[L_d : \\mathbb{Z}^d]$そのものと同一視する量ではなく、任意の整な出発元$\\varphi_i \\in S_{\\mathbb{Z}}$を送った像$\\mathfrak{p}_{h_i}\\varphi_i$について、各素数$\\ell$に対しレベル積が$\\ell$と互いに素なすべての$m$重許容捻りの終点像を同時に$\\ell$進整化する費用を制御する量である。
:::
`,a=`# 第<!--chnum:gram-upper-bound-->75<!--/chnum-->章 演習問題

<a id="exr-75-1"></a>
### 問題 75.1（計算・証明｜★★★）
本編<!--ref:gram-upper-bound#sec-75-1|第{n}章 §{n}.1-->[第75章 §75.1](../chapters/ch75-inert-factor-extraction-and-gram-upper-bound.md#sec-75-1)<!--/ref-->で定めた局所素数和・合計残差$R$と、<!--ref:gram-upper-bound#sec-75-2|§{n}.2-->[§75.2](../chapters/ch75-inert-factor-extraction-and-gram-upper-bound.md#sec-75-2)<!--/ref-->の<!--ref:gram-upper-bound#thm-75-1|定理 {n}.1-->[定理 75.1](../chapters/ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-1)<!--/ref--> (1)による局所素数和への分解および合計残差$R$の尺度分解について、次の各問に答えよ。

1. $d = 7 \\equiv 7 \\pmod 8$（$K = \\mathbb{Q}(\\sqrt{-7})$、二次指標$\\chi_K = \\chi_{-7}$は<!--ref:gauss-sums-functional-eq#def-48-2|第{n}章 定義 {n}.2-->[第48章 定義 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#def-48-2)<!--/ref-->・<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->で定まる）に対する計算用の玩具模型（許容データ$D$の尺度条件とは異なる）を考える。フォン・マンゴルト関数$\\Lambda(\\nu)$は<!--ref:arithmetic-abel#def-2-2|第{n}章 定義 {n}.2-->[第2章 定義 2.2](../chapters/ch02-arithmetic-and-abel-summation.md#def-2-2)<!--/ref-->により、$\\Phi := \\{1, 3\\} = (\\mathbb{Z}/4\\mathbb{Z})^\\times$（奇整数$\\nu$は$-\\nu\\tau \\bmod 4$として作用し、偶整数$\\nu$に対する$-\\nu$倍は恒等写像と約束する）、$\\Phi_a := \\{1\\}$、$T := \\{3\\}$、$x = 2,\\ x_1 = 8,\\ b = 12,\\ a = xb = 24$（$\\kappa(1) = a/x_1 = 3,\\ \\kappa(3) = b = 12$）とおく。

   $x_1 = 8$未満の非分解素数集合$P = \\{\\ell \\in \\mathcal{P} : \\ell < 8,\\ \\chi_{-7}(\\ell) \\ne +1\\}$を決定せよ。また各$\\ell \\in P$の局所素数和$s_\\ell(24, 1)$と定義式からの$s_{\\mathrm{fin}}(24, 1)$を計算し、分岐素数$\\ell = 7$の寄与が残って<!--ref:gram-upper-bound#thm-75-1|第{n}章 定理 {n}.1-->[第75章 定理 75.1](../chapters/ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-1)<!--/ref--> (1)の等式$s_{\\mathrm{fin}}(24, 1) = 2\\sum_{\\ell \\in P} s_\\ell(24, 1)\\log \\ell$が成り立つことを確かめよ。

2. 一般の定義 75.1の設定（$1 \\le x \\le x_1 \\le a = xb$、$a/x_1 \\in \\mathbb{N}$、$\\kappa(\\tau) = b\\ (\\tau \\in T)$かつ$\\kappa(\\tau) = a/x_1\\ (\\tau \\in \\Phi \\setminus T)$、$\\gcd(\\nu, q_1) > 1$では$-\\nu\\tau := \\tau$とし、$\\gcd(\\nu, q_1) = 1$では$-\\nu\\tau \\bmod q_1 \\in \\Phi$とする）において、任意の$\\tau \\in \\Phi$と$\\nu \\in \\mathbb{N}$に対して恒等式

   $$
   \\begin{aligned}
   \\left(\\frac{a}{\\nu} - \\kappa(-\\nu\\tau)\\right)_+
   &= a\\left(\\frac{1}{\\nu} - \\frac{1}{x_1}\\right)_+ \\\\
   &\\quad + a\\,\\mathbf{1}_{-\\nu\\tau \\in T}\\left[\\left(\\frac{1}{\\nu} - \\frac{1}{x}\\right)_+ - \\left(\\frac{1}{\\nu} - \\frac{1}{x_1}\\right)_+\\right]
   \\end{aligned}
   $$

   を証明せよ。さらに$N_T(\\nu) := \\#\\{\\tau \\in \\Phi_a : -\\nu\\tau \\in T\\}$とおき、この恒等式を用いて$\\sum_{\\tau \\in \\Phi_a} s_{\\mathrm{fin}}(a, \\tau)$を尺度$x_1$のみの和と尺度$x, x_1$の差の和に分解せよ。

::: details ヒント
1. <!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (1)より、$\\ell = 2$では$\\chi_{-7}(2) = +1$、分岐素数$\\ell = 7$では$\\chi_{-7}(7) = 0$（$1 - \\chi_{-7}(7^e) = 1$ゆえ係数$\\frac{1}{2}$が残る）、奇素数$\\ell = 3, 5$ではルジャンドル記号$\\left(\\frac{\\ell}{7}\\right)$（法$7$の平方剰余かどうか）で$\\chi_{-7}(\\ell)$を判定して$P$を決めます。
2. $-\\nu\\tau \\notin T$の場合と$-\\nu\\tau \\in T$の場合の$2$通りに分けて$a = xb$と$\\kappa$の定義を代入します。
:::

::: details 解答
1. <!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (1)より、$d = 7 \\equiv 7 \\pmod 8$では$\\chi_{-7}(2) = +1$、奇素数$\\ell \\ne 7$では$\\chi_{-7}(\\ell) = \\left(\\frac{\\ell}{7}\\right)$、$\\chi_{-7}(7) = 0$である。$\\bmod\\,7$の非零平方剰余は$1^2 \\equiv 1,\\ 2^2 \\equiv 4,\\ 3^2 \\equiv 2 \\pmod 7$ゆえ、$\\ell < 8$で$\\chi_{-7}(2) = +1$（$2 \\notin P$）、$\\chi_{-7}(3) = -1$、$\\chi_{-7}(5) = -1$、$\\chi_{-7}(7) = 0$となり、$P = \\{3, 5, 7\\}$である。

   $\\tau = 1$と各$\\ell \\in P$について評価する（$\\kappa \\ge 3 = \\frac{24}{8}$より$\\ell^e \\ge 8$の項はすべて$\\bigl(\\frac{24}{\\ell^e} - \\kappa(-\\ell^e\\tau)\\bigr)_+ = 0$となって消える）。
   - **$\\ell = 3$**：
     $\\chi_{-7}(3) = -1$ゆえ奇数冪のみ残り、$3^3 = 27 > 8$で$e = 1$のみ。$-3 \\equiv 1 \\pmod 4$で$\\kappa(1) = 3$より$s_3(24, 1) = \\bigl(\\frac{24}{3} - 3\\bigr)_+ = 5$（<!--ref:gram-upper-bound#sec-75-1|本編§{n}.1-->[本編§75.1](../chapters/ch75-inert-factor-extraction-and-gram-upper-bound.md#sec-75-1)<!--/ref-->の手計算と一致）。
   - **$\\ell = 5$**：
     $e = 1$で$-5 \\equiv 3 \\pmod 4$（$3 \\in T$）となり、$\\kappa(3) = 12$から$\\frac{24}{5} - 12 < 0$、すなわち$s_5(24, 1) = 0$。
   - **$\\ell = 7$**：
     分岐素数ゆえ$e = 1$で係数$\\frac{1}{2}$が残り、$-7 \\equiv 1 \\pmod 4$で$\\kappa(1) = 3$より

     $$
     s_7(24, 1) = \\frac{1}{2}\\left(\\frac{24}{7} - 3\\right)_+ = \\frac{1}{2} \\cdot \\frac{3}{7} = \\frac{3}{14}
     $$

     を得る。

   したがって$2\\sum_{\\ell \\in P} s_\\ell(24, 1)\\log \\ell = 10\\log 3 + \\frac{3}{7}\\log 7$となる。

   一方、$1 \\le \\nu \\le 24$の素数冪（$\\Lambda(\\nu) > 0$となる$13$個：$\\{2, 3, 4, 5, 7, 8, 9, 11, 13, 16, 17, 19, 23\\}$）の直接和では、$8 \\le \\nu \\le 24$の$8$個はすべて$\\frac{24}{\\nu} \\le 3 \\le \\kappa(-\\nu\\cdot 1)$ゆえ正部分が$0$となる。残る$\\{2, 3, 4, 5, 7\\}$のうち、$\\nu = 2, 4$は$\\chi_{-7}(2) = +1$より$1 - \\chi_{-7}(\\nu) = 0$、$\\nu = 5$は$-5 \\cdot 1 \\equiv 3 \\pmod 4$から$\\bigl(\\frac{24}{5} - \\kappa(3)\\bigr)_+ = \\bigl(\\frac{24}{5} - 12\\bigr)_+ = 0$で落ちる。よって$\\nu = 3$（重み$2\\log 3$・値$5$）と$\\nu = 7$（重み$\\log 7$・値$\\frac{3}{7}$）のみが残り、

   $$
   s_{\\mathrm{fin}}(24, 1) = 10\\log 3 + \\frac{3}{7}\\log 7
   $$

   となって定理 75.1 (1)と一致する。

2. $a = xb$より$b = \\frac{a}{x}$であるから、$2$通りに分けて調べる。
   - **$-\\nu\\tau \\notin T$（$\\mathbf{1}_{-\\nu\\tau \\in T} = 0$）のとき**：
     $\\kappa(-\\nu\\tau) = \\frac{a}{x_1}$ゆえ左辺は$\\bigl(\\frac{a}{\\nu} - \\frac{a}{x_1}\\bigr)_+ = a\\bigl(\\frac{1}{\\nu} - \\frac{1}{x_1}\\bigr)_+$であり、右辺第$2$項が$0$で一致する。
   - **$-\\nu\\tau \\in T$（$\\mathbf{1}_{-\\nu\\tau \\in T} = 1$）のとき**：
     $\\kappa(-\\nu\\tau) = b = \\frac{a}{x}$ゆえ左辺は$\\bigl(\\frac{a}{\\nu} - \\frac{a}{x}\\bigr)_+ = a\\bigl(\\frac{1}{\\nu} - \\frac{1}{x}\\bigr)_+$であり、右辺の括弧の展開と一致する。

   これを$s_{\\mathrm{fin}}(a, \\tau)$に代入して$\\tau \\in \\Phi_a$について和をとり、有限和の順序を交換すれば、

   $$
   \\begin{aligned}
   \\sum_{\\tau \\in \\Phi_a} s_{\\mathrm{fin}}(a, \\tau)
   &= a\\,\\#\\Phi_a \\sum_{1 \\le \\nu \\le a} \\Lambda(\\nu)\\bigl(1 - \\chi_K(\\nu)\\bigr)\\left(\\frac{1}{\\nu} - \\frac{1}{x_1}\\right)_+ \\\\
   &\\quad + a \\sum_{1 \\le \\nu \\le a} N_T(\\nu)\\Lambda(\\nu)\\bigl(1 - \\chi_K(\\nu)\\bigr) \\\\
   &\\qquad \\times \\left[\\left(\\frac{1}{\\nu} - \\frac{1}{x}\\right)_+ - \\left(\\frac{1}{\\nu} - \\frac{1}{x_1}\\right)_+\\right]
   \\end{aligned}
   $$

   を得る（$x \\le x_1 \\le a$より$\\nu > x_1$の項は$0$になり、和は$1 \\le \\nu \\le x_1$に帰着する）。

   実際に(1)の玩具模型（$\\Phi_a = \\{1\\},\\ T = \\{3\\},\\ x = 2,\\ x_1 = 8,\\ a = 24$）をこの分解式へ代入してみよう。第$1$項（尺度$x_1 = 8$の和）は$\\nu = 3, 5, 7$のみが残り、$24\\bigl[2(\\log 3)\\bigl(\\frac{1}{3} - \\frac{1}{8}\\bigr) + 2(\\log 5)\\bigl(\\frac{1}{5} - \\frac{1}{8}\\bigr) + (\\log 7)\\bigl(\\frac{1}{7} - \\frac{1}{8}\\bigr)\\bigr] = 10\\log 3 + \\frac{18}{5}\\log 5 + \\frac{3}{7}\\log 7$となる。第$2$項では$-3 \\equiv -7 \\equiv 1 \\pmod 4$より$N_T(3) = N_T(7) = 0$、$-5 \\equiv 3 \\pmod 4$より$N_T(5) = 1$となり、$24 \\cdot 1 \\cdot (2\\log 5)\\bigl[0 - \\bigl(\\frac{1}{5} - \\frac{1}{8}\\bigr)\\bigr] = -\\frac{18}{5}\\log 5$が$\\nu = 5$を打ち消して(1)の結果$10\\log 3 + \\frac{3}{7}\\log 7$が再現される。$\\blacksquare$
:::
`,n={};export{n as figures,a as rawExerciseMarkdown,$ as rawMarkdown};
