const $=`# 第<!--chnum:doubling-rallis-->76<!--/chnum-->章 エルミート空間の二重化とラリス内積公式——有限群相関と二重化ゼータ積分

直前の<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->（および<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->）では、$d_T$次元の標的空間$\\mathcal{H}_0$から$n \\ge (1 - 4/b^2)d_T$本の線形独立列$y = (y_1, \\dots, y_n)$（この列数$n \\le d_T$は<!--ref:doubling-rallis#sec-76-1|§{n}.1-->[§76.1](#sec-76-1)<!--/ref-->以降でエルミート空間$V$の階数に用いる記号$n$とは別である）を抜き出し、すべての体自己同型$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対して無捻り制限リフトの終点像$\\Theta_1 y = (\\Theta_1 y_1, \\dots, \\Theta_1 y_n)$のグラム行列式を上界

$$
\\bigl\\lvert\\sigma\\bigl(\\det G_{\\mathrm{id}}(y)\\bigr)\\bigr\\rvert \\le \\exp\\bigl(n(h_{\\mathrm{main}} - m R + \\mathcal{E})\\bigr)
$$

で抑え（$c := n(h_{\\mathrm{main}} - m R + \\mathcal{E})$による全$\\sigma$共通の上界$\\operatorname{CovolumeLe}(y, c)$）、さらに同じ列$y$について、各素数$\\ell$に対し、レベル積が$\\ell$と互いに素な$m$重許容捻り$\\xi$全体にわたる同時整化指数上界$\\operatorname{IndexLe}(y, \\delta)$を得た。ここで上から抑えたい素数冪和の合計残差$R$（<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で導入した二尺度への分解を<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->で使い、<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の二次ひねり残差の上界に結び付く量）は、この共通上界の対数尺度$c$に**負号$-m R$**で現れている。もし$R$が大きすぎれば、$c$が大きく負へ下がり、無捻り像$\\Theta_1 y$の$\\sigma$-捻りグラム行列式$\\det G_\\sigma(y)$（したがって$\\lvert\\sigma(\\det G_{\\mathrm{id}}(y))\\rvert$も）はすべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で一斉に極端に小さくなる。

しかし第XIV部までの道具だけでは、この全$\\sigma$共通の上界$c$が小さくなりすぎることをまだ阻めない。<!--ch:covolume-simultaneous-index-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)<!--/ch-->冒頭で$\\mathbb{R}^2$の単位ベクトル$u = (1, 0)^{\\mathsf{T}}$と$v = (\\cos t, \\sin t)^{\\mathsf{T}}$のグラム行列式が$\\det G(u, v) = \\sin^2 t \\to 0+$（$t \\to 0+$）となるのを見たように、出発側での一次独立性と各列の長さの上界だけでは像の向きが近づいて体積が$0$へ潰れる危険を排除できず、そもそも制限リフト$\\Theta_1$の単射性、ひいては終点像$\\Theta_1 y_1, \\dots, \\Theta_1 y_n$が線形独立に保たれること（$\\det G_{\\mathrm{id}}(y) > 0$）すらまだ示していない。

ここで**第XV部「体積の下限から零点へ」**へ進む。これから導く下界は、恒等埋め込みだけでの$\\det G_{\\mathrm{id}}(y)$や個々の体積に特定の下界をつけるものではなく、終点像の単射性を確かめたうえで、全$\\sigma$に共通の上界$c$と分母を払う費用$\\delta$の組合せ$c + 2\\delta$を下から制限し、$c$が全$\\sigma$で同時に小さくなりすぎることを許さない評価である。<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref--> (3)が同じ列$y$に与えた「各素数$\\ell$に対し、レベル積が$\\ell$と互いに素な$m$重許容捻り$\\xi$全体にわたる分母の同時制御」を数体の積公式（<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->）へ載せてこの下界を得るには、無捻りリフトと$\\xi$で捻ったリフトの内積・グラム行列式を比べなければならない。ところが階数$2$以上のユニタリ群は非可換であるため、$1$次元指標で空間全体を対角化して固有値の積へ落とすことはできず、リフト像どうしの内積を比較可能な形にまとめる仕組みが必要になる。

そこで本章では次の問いに答える：群$\\mathrm{U}(V)$から別の群$\\mathrm{U}(W)$へテータ核で持ち上げた$2$つの像$\\Theta_{f'} y', \\Theta_f y$の内積$\\langle \\Theta_{f'} y', \\Theta_f y \\rangle_{[\\mathrm{U}(W)]}$を、どうすれば元の群$\\mathrm{U}(V)(\\mathbb{A}_F)$上の「相対位置$1$変数」の積分へ畳み込み、実素点の連続積分と有限素点の離散級数へ切り分けられるだろうか。その仕組みがエルミート空間$V$に符号を反転させた$-V$を直和する**二重化法**（doubling method）と**ラリス内積公式**である。

前半の<!--ref:doubling-rallis#sec-76-1|§{n}.1-->[§76.1](#sec-76-1)<!--/ref-->と<!--ref:doubling-rallis#sec-76-2|§{n}.2-->[§76.2](#sec-76-2)<!--/ref-->は線形代数だけで自力で示す。<!--ref:doubling-rallis#sec-76-1|§{n}.1-->[§76.1](#sec-76-1)<!--/ref-->で$V \\oplus (-V)$の幾何と等長写像のグラフにならない部分空間が現れる条件を調べ、<!--ref:doubling-rallis#sec-76-2|§{n}.2-->[§76.2](#sec-76-2)<!--/ref-->で有限群の模型により相対位置展開と捻りによる潰れの仕組みを手計算する。後半の<!--ref:doubling-rallis#sec-76-3|§{n}.3-->[§76.3](#sec-76-3)<!--/ref-->と<!--ref:doubling-rallis#sec-76-4|§{n}.4-->[§76.4](#sec-76-4)<!--/ref-->では、短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の$2$つの公式（グラフ以外の軌道を消して保型商上の内積を相対位置$1$変数のアデール積分へまとめる定理 76.2と、それを実素点の連続積分および有限アデールの離散ラリス級数へ切り分ける定理 76.3）を仮定ごと外部入力として受け取り、各仮定の役割と適用範囲$u > 2n$を照合する（部分ヘッケ$L$値比と鎖のグラム行列式比への分解は次章<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->で扱う）。

---

<a id="sec-76-1"></a>
## §76.1 二重化エルミート空間と等長写像のグラフ

::: prereq
### 2次体の素イデアル分解と絶対ノルム | <!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref-->・<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->
素イデアル一意分解と絶対ノルムの乗法性、および$\\mathbb{Q}(i)$における素数の不活性判定。

### CM体の内在的複素共役とエルミート形式 | <!--ref:cm-fields-inert-primes#prop-55-1|第{n}章 命題 {n}.1-->[第55章 命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->・<!--ref:hermitian-lattices#def-62-1|第{n}章 定義 {n}.1-->[第62章 定義 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-1)<!--/ref-->
CM拡大$E/F$の内在的複素共役$\\tau_E$、第$1$変数反線形・第$2$変数線形のエルミート形式$h$、およびユニタリ群$\\mathrm{U}(V, h)$。
:::

### なぜ非退化空間と二重化空間から始めるのか

<!--ch:hermitian-lattices-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)<!--/ch-->では非退化エルミート形式の基本定義を置いたうえで、各実素点で非零ベクトルに対し常に正の値をとる**総正定値**エルミート空間を中心に扱った。しかし<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->の下段の鎖には不定値エルミート空間が現れるうえ、たとえもとの空間$(V, h)$が総正定値であっても、符号を反転させた$-V$を直和した空間$V \\oplus (-V)$は$v \\in V \\setminus \\{0\\}$に対して必ず非零の等方ベクトル$(v, v)$をもつ。したがって二重化の幾何学を組む段階では、総正定値性を仮定せず、一般の正次元・非退化エルミート空間から出発する必要がある。

以下、$E/F$をCM体（$F = E^+$は総実体、$\\tau_E$は内在的複素共役）とし、$V$を$E$上の正次元ベクトル空間（$n := \\dim_E V \\in \\mathbb{N}$、すなわち$n \\ge 1$）とする。$V$上のエルミート形式$h\\colon V \\times V \\to E$は本書を通じて第$1$変数$\\tau_E$-反線形・第$2$変数$E$-線形とし、基底$\\mathcal{E} = (e_1, \\dots, e_n)$に関するグラム行列$H := \\bigl(h(e_i, e_j)\\bigr) \\in M_n(E)$が$\\det H \\ne 0$を満たす**非退化**（non-degenerate）形式とする。

座標列ベクトル$\\mathbf{x}, \\mathbf{y} \\in E^n$に対し$h(x, y) = \\mathbf{x}^* H \\mathbf{y}$（$\\mathbf{x}^* := {}^t\\tau_E(\\mathbf{x})$）と書けるため、非退化性$\\det H \\ne 0$は「任意の$y \\in V$について、すべての$x \\in V$で$h(x, y) = 0$が成り立つならば$y = 0$である」（座標で$H\\mathbf{y} = \\mathbf{0} \\implies \\mathbf{y} = \\mathbf{0}$）と同値になる。また任意の部分空間$U \\subseteq V$（$U = \\{0\\}$を含む）に対して直交補空間を$U^\\perp := \\{v \\in V : h(u, v) = 0\\ (\\forall u \\in U)\\}$と定めると、次元公式

$$
\\dim_E U + \\dim_E U^\\perp = n
$$

が成り立つ。実際、$d := \\dim_E U = 0$（$U = \\{0\\}$）なら$U^\\perp = V$より$\\dim_E U^\\perp = n = n - 0$であり、$1 \\le d \\le n$のときは$U$の基底の$\\mathcal{E}$-座標列ベクトルを並べた行列$C \\in M_{n, d}(E)$が$\\operatorname{rank} C = d$をもつ。よって随伴$C^* \\in M_{d, n}(E)$も$\\operatorname{rank} C^* = d$であり、正則行列$H \\in \\mathrm{GL}_n(E)$を右から掛けた$C^* H \\in M_{d, n}(E)$の階数も$d$である。$v \\in U^\\perp \\iff C^* H \\mathbf{v} = \\mathbf{0}$であるから、線形写像$\\mathbf{v} \\mapsto C^* H \\mathbf{v}$（$E^n \\to E^d$）の次元定理より$\\dim_E U^\\perp = \\dim_E \\ker(C^* H) = n - d$を得る。

$2$つのテータ核の積$\\overline{\\theta_{f'}}\\,\\theta_f$を$1$つの空間に束ねるとき、なぜ単なる直和$V \\oplus V$ではなく第$2$成分の符号を反転させた$V \\oplus (-V)$をとるのだろうか。$1$次元の例$E = \\mathbb{Q}(i)$、$V = E$、$h(x, y) = \\overline{x}y$で試してみよう。符号を変えない直和$h(x_1, y_1) + h(x_2, y_2)$では$h(x, x) + h(y, y) = \\lvert x\\rvert^2 + \\lvert y\\rvert^2 = 0$から$x = y = 0$が強制され、形式が恒等的に$0$になる非零の部分空間を作れない。これに対し、複素共役による位相の符号反転に合わせて第$2$成分の符号を引いた$h^{\\square}\\bigl((x_1, x_2), (y_1, y_2)\\bigr) := h(x_1, y_1) - h(x_2, y_2)$をとれば、等長写像$g \\in \\mathrm{U}(1)$（$\\overline{g}g = 1$）のグラフ$\\{(gy, y) : y \\in E\\}$の上で

$$
h^{\\square}\\bigl((gy, y), (gy, y)\\bigr) = (\\overline{g}g - 1)\\lvert y\\rvert^2 = 0
$$

となり、ユニタリ群の元がちょうど「形式が恒等的に消える最大次元の部分空間」として幾何学的に捉えられる。この構造を一般の次元$n$で定式化しよう。

<a id="def-76-1"></a>
> **定義 76.1（二重化エルミート空間・全等方部分空間・対角と反対角）**
> $(V, h)$をCM体$E/F$上の$n$次元非退化エルミート空間（$n \\in \\mathbb{N}$）とする。
>
> 1. **二重化空間と直積群の埋め込み**
>    台空間$V^{\\square} := V \\oplus V$上に符号反転和のエルミート形式
>
>    $$
>    h^{\\square}\\bigl((x_1, x_2),\\ (y_1, y_2)\\bigr) := h(x_1, y_1) - h(x_2, y_2)
>    $$
>
>    を定めたエルミート空間$(V^{\\square}, h^{\\square}) = V \\oplus (-V)$を$(V, h)$の**二重化エルミート空間**（doubled Hermitian space）という。直積群$\\mathrm{U}(V, h) \\times \\mathrm{U}(V, h)$は写像
>
>    $$
>    \\iota^{\\square}(g_1, g_2)(v_1, v_2) := (g_1 v_1,\\ g_2 v_2)
>    $$
>
>    により$\\mathrm{U}(V^{\\square}, h^{\\square})$の部分群へ埋め込まれる。
>
> 2. **全等方部分空間と極大全等方部分空間**
>    部分空間$L \\subseteq V^{\\square}$が任意の$z, w \\in L$で$h^{\\square}(z, w) = 0$を満たすとき、$L$は**全等方**（totally isotropic、すなわち$L \\subseteq L^\\perp$）であるという。全等方部分空間のうち包含に関して極大なものを**極大全等方部分空間**（maximal totally isotropic subspace、ラグランジアンともいう）と呼ぶ。
>
> 3. **対角部分空間と反対角部分空間**
>    $V^{\\square}$の$2$つの$n$次元部分空間
>
>    $$
>    \\begin{aligned}
>    V^\\Delta &:= \\{(v, v) : v \\in V\\}, \\\\
>    V^{-\\Delta} &:= \\{(v, -v) : v \\in V\\}
>    \\end{aligned}
>    $$
>
>    をそれぞれ**対角部分空間**および**反対角部分空間**という。

$V^\\Delta$の上では$h^{\\square}((v, v), (w, w)) = h(v, w) - h(v, w) = 0$、$V^{-\\Delta}$の上でも$h^{\\square}((v, -v), (w, -w)) = h(v, w) - h(-v, -w) = 0$となり、$V$の符号によらず両者が全等方になる。次の命題により、$V^{\\square}$の極大全等方部分空間の次元と、それがユニタリ変換のグラフで表される条件が決まる。

<a id="prop-76-1"></a>
> **命題 76.1（対角双対分解・極大全等方次元と等長写像のグラフ）**
> $(V, h)$を$n$次元非退化エルミート空間（$n \\in \\mathbb{N}$）とし、$(V^{\\square}, h^{\\square})$をその二重化空間とする。
>
> 1. **対角と反対角による完全双対分解**
>    $V^\\Delta$と$V^{-\\Delta}$はともに$n$次元全等方部分空間であり、直和分解$V^{\\square} = V^\\Delta \\oplus V^{-\\Delta}$が成り立つ。さらに$V^\\Delta \\times V^{-\\Delta} \\to E$を$(z, w) \\mapsto h^{\\square}(z, w)$で定めると、
>
>    $$
>    h^{\\square}\\bigl((x, x),\\ (y, -y)\\bigr) = 2h(x, y) \\qquad (x, y \\in V)
>    $$
>
>    により$V^\\Delta$と$V^{-\\Delta}$の間の非退化なペアリング（完全ペアリング）を与える。
>
> 2. **極大全等方部分空間の次元**
>    $V^{\\square}$の任意の全等方部分空間$L$は$\\dim_E L \\le n$を満たす。さらに$L$が極大全等方部分空間であることは$\\dim_E L = n$（同値に$L = L^\\perp$）であることと同値である。
>
> 3. **等長写像のグラフによる特徴づけ**
>    $n$次元部分空間$L \\subseteq V^{\\square}$の第$2$射影$\\mathrm{pr}_2(v_1, v_2) := v_2$の制限$\\mathrm{pr}_2|_L\\colon L \\to V$が同型写像であるとき（$L \\cap (V \\oplus \\{0\\}) = \\{(0, 0)\\}$と同値）、$L$が全等方であることは、ある一意の等長写像$g \\in \\mathrm{U}(V, h)$を用いて
>
>    $$
>    L = \\Gamma_+(g) := \\{(gy, y) : y \\in V\\}
>    $$
>
>    と表されること（$\\delta := -g \\in \\mathrm{U}(V, h)$を用いて反対角基準で$\\Gamma_-(\\delta) := \\{(\\delta y, -y) : y \\in V\\}$と表すこと）と同値である。とくに$(V, h)$が非零の等方ベクトルを持たないとき（総正定値または総負定値の場合を含む）、$V^{\\square}$のすべての極大全等方部分空間で$\\mathrm{pr}_2|_L$が自動的に同型となり、必ずこの形のグラフになる。

**証明.** **(1)** 任意の$(v_1, v_2) \\in V^{\\square}$は

$$
(v_1, v_2)
= \\left(\\frac{v_1 + v_2}{2},\\ \\frac{v_1 + v_2}{2}\\right)
+ \\left(\\frac{v_1 - v_2}{2},\\ -\\frac{v_1 - v_2}{2}\\right)
$$

と分解でき、$V^\\Delta \\cap V^{-\\Delta} = \\{(0, 0)\\}$ゆえ$V^{\\square} = V^\\Delta \\oplus V^{-\\Delta}$である。全等方性は直前に確かめた通りであり、ペアリングも

$$
h^{\\square}\\bigl((x, x),\\ (y, -y)\\bigr)
= h(x, y) - h(x, -y)
= 2h(x, y)
$$

と従う。$h$が非退化で$2 \\ne 0$ゆえ、このペアリングも非退化である。

**(2)** $h$の非退化性から$h^{\\square}$も非退化である。よって全等方部分空間$L \\subseteq L^\\perp$に対し$2\\dim_E L \\le \\dim_E L + \\dim_E L^\\perp = 2n$、すなわち$\\dim_E L \\le n$が従い、$\\dim_E L = n$なら$\\dim_E L^\\perp = n$ゆえ$L = L^\\perp$となって極大である。

逆に$d := \\dim_E L < n$と仮定し、$L$が真に大きい全等方部分空間へ延ばせることを示す。この向きの鍵は、既知の$n$次元全等方空間$V^\\Delta$を補助に使い、$L$と直交しつつ$L$の外に出る等方ベクトル$z \\in (L^\\perp \\cap V^\\Delta) \\setminus L$を$1$本取り出すところにある。$V^\\Delta$は$n$次元全等方ゆえ$(V^\\Delta)^\\perp = V^\\Delta$である。もし$L^\\perp \\cap V^\\Delta \\subseteq L$と仮定すると$L^\\perp \\cap V^\\Delta = L \\cap V^\\Delta$となり、直交補空間の性質から

$$
(L + V^\\Delta)^\\perp
= L^\\perp \\cap (V^\\Delta)^\\perp
= L^\\perp \\cap V^\\Delta
= L \\cap V^\\Delta
$$

が従う。すると$\\dim_E(L + V^\\Delta) = d + n - \\dim_E(L \\cap V^\\Delta)$と非退化空間$V^{\\square}$の次元公式を合わせて

$$
2n = \\dim_E(L + V^\\Delta) + \\dim_E(L + V^\\Delta)^\\perp = n + d < 2n
$$

となり矛盾する。ゆえに$z \\in (L^\\perp \\cap V^\\Delta) \\setminus L$がとれる。この$z$は$z \\in L^\\perp$かつ$h^{\\square}(z, z) = 0$を満たすため、$L' := L \\oplus Ez$は$L$を真に含む$(d + 1)$次元全等方部分空間となり、$L$は極大ではない。

**(3)** $\\mathrm{pr}_2|_L\\colon L \\to V$が同型であるとき、$g := \\mathrm{pr}_1 \\circ (\\mathrm{pr}_2|_L)^{-1} \\in \\operatorname{End}_E(V)$とおけば$L = \\{(gy, y) : y \\in V\\}$と一意に書ける。任意の$x, y \\in V$に対し

$$
h^{\\square}\\bigl((gx, x),\\ (gy, y)\\bigr) = h(gx, gy) - h(x, y)
$$

であるから、$L$が全等方であることはすべての$x, y \\in V$で$h(gx, gy) = h(x, y)$となること、すなわち$g$が$h$を保つことと同値である。さらに$gx = 0$ならすべての$y \\in V$で$h(x, y) = h(gx, gy) = 0$ゆえ非退化性から$x = 0$となり、有限次元空間上の単射線形写像として$g \\in \\mathrm{U}(V, h)$を得る。反対角基準では$\\delta := -g \\in \\mathrm{U}(V, h)$と$y' := -y$により$(gy, y) = (\\delta y', -y')$と表せる。

最後に$(V, h)$が非零の等方ベクトルを持たないとする。極大全等方部分空間$L \\subseteq V^{\\square}$において$(x, 0) \\in L \\cap (V \\oplus \\{0\\})$をとると、$0 = h^{\\square}((x, 0), (x, 0)) = h(x, x)$より$x = 0$が強制される。よって$\\ker(\\mathrm{pr}_2|_L) = \\{(0, 0)\\}$であり、$\\dim_E L = n = \\dim_E V$から$\\mathrm{pr}_2|_L$は自動的に同型となる。$\\blacksquare$

ここで短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の記号規約に注意しよう。命題 76.1では対角部分空間$V^\\Delta = \\{(v, v)\\}$とグラフ$\\Gamma_+(g) = \\{(gy, y)\\}$を主に用いたが、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)では$V \\oplus (-V)$を扱う際に反対角部分空間を基準にとる符号規約<!--mn:mn-76-1-->として、等長写像$\\delta \\in \\mathrm{U}(V, h)$のグラフを$\\Gamma_-(\\delta) = \\{(\\delta y', -y')\\}$と書く。しかし$y' := -y$と変数を取り替えれば$\\delta = -g$に対して$(\\delta y', -y') = (gy, y)$となるから、$\\Gamma_-(-g) = \\Gamma_+(g)$は符号の反転$\\delta = -g$だけで同じ部分空間に対応する。

::: margin mn-76-1 | 反対角基準の符号規約 | 反対角部分空間を基準にとる符号規約
$\\Gamma_+(g)$と$\\Gamma_-(-g)$は同じ部分空間であり、単に$-1 \\in \\mathrm{U}(V, h)$を掛けて単位元$1$のグラフを$V^\\Delta$にとるか$V^{-\\Delta}$にとるかという座標の向きだけの違いです。
:::

不定値空間$(V, h)$ではどうだろうか。「不定値空間ならば必ず非グラフの極大全等方部分空間が現れる」とは限らない点に注意が必要である。たとえば$E = \\mathbb{Q}(i)$、$V = E^2$上に実素点で不定値となる形式$H = \\operatorname{diag}(1, -3)$（$h(x, y) = \\overline{x}_1 y_1 - 3\\overline{x}_2 y_2$）を入れると、実は$E$上に非零の等方ベクトルが存在しない。もし$(x_1, x_2)^t \\ne (0, 0)^t$が$h(x, x) = 0$を満たせば$\\overline{x}_1 x_1 = 3\\overline{x}_2 x_2$より$x_2 \\ne 0$であり、商$z := x_1 / x_2 \\in \\mathbb{Q}(i)^\\times$のノルムが$\\overline{z}z = 3$になる。ところが<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->より$3 \\equiv 3 \\pmod 4$は$\\mathbb{Q}(i)$で不活性（$\\mathfrak{p}_3 := 3\\mathbb{Z}[i]$は素イデアル）であるため、<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)の素イデアル一意分解において$z\\mathbb{Z}[i]$と$\\overline{z}\\mathbb{Z}[i]$の$\\mathfrak{p}_3$-指数は同じ整数$e \\in \\mathbb{Z}$になり、$(\\overline{z}z)\\mathbb{Z}[i] = \\mathfrak{p}_3^1$から$2e = 1$という矛盾が生じる。よってこの空間では命題 76.1 (3)の末尾がそのまま成り立ち、極大全等方部分空間はすべてグラフになる。

一方、不定値空間が**$E$上に非零の等方ベクトルをもつ場合**には、どの等長写像のグラフにもならない極大全等方部分空間が実際に現れる。一般にも等方ベクトル$v \\in V \\setminus \\{0\\}$があれば、$(v, 0)$が張る$1$次元全等方部分空間$E(v, 0) \\subseteq V^{\\square}$を命題 76.1 (2)の証明の手順で極大全等方部分空間$L$まで延ばすことで、$(v, 0) \\in \\ker(\\mathrm{pr}_2|_L)$より非グラフとなる$L$が得られる。具体例として、$E = \\mathbb{Q}(i)$、$V = E^2$に形式$H = \\operatorname{diag}(1, -1)$（$h(x, y) = \\overline{x}_1 y_1 - \\overline{x}_2 y_2$）を入れた同じ空間の二重化$V^{\\square} = V \\oplus (-V)$の中で、**グラフになる極大全等方部分空間**と**グラフにならない極大全等方部分空間**の双方を並べて手計算しよう。

1. **等長写像のグラフになる例**：$g_0 := \\operatorname{diag}(i, 1)$とおくと$g_0^* H g_0 = H$ゆえ$g_0 \\in \\mathrm{U}(V, h)$である。対角空間$V^\\Delta = \\Gamma_+(I_2)$および$g_0$のグラフ

   $$
   \\Gamma_+(g_0) = \\bigl\\{\\bigl((iy_1, y_2)^t,\\ (y_1, y_2)^t\\bigr) : y_1, y_2 \\in E\\bigr\\} \\subset V^{\\square}
   $$

   は、$\\dim_E \\Gamma_+(g_0) = 2$、$h^{\\square} = 0$であり、第$2$射影$\\mathrm{pr}_2|_{\\Gamma_+(g_0)}$が$V$への同型写像を与えるグラフ型の極大全等方部分空間である。
2. **どの等長写像のグラフにもならない例**：同じ$V$内のベクトル$v_0 := (1, 1)^t \\in V \\setminus \\{0\\}$は$h(v_0, v_0) = 1 - 1 = 0$を満たす等方ベクトルであり、$D := E v_0 \\subset V$は$1$次元全等方部分空間である。これを用いて$V^{\\square}$内の部分空間

   $$
   D \\oplus D := \\bigl\\{(\\alpha v_0,\\ \\beta v_0) : \\alpha, \\beta \\in E\\bigr\\} \\subset V^{\\square}
   $$

   をとると、$\\dim_E(D \\oplus D) = 2 = \\dim_E V$であり、任意の$2$元に対し

   $$
   h^{\\square}\\bigl((\\alpha v_0, \\beta v_0),\\ (\\gamma v_0, \\delta v_0)\\bigr)
   = \\overline{\\alpha}\\gamma\\,h(v_0, v_0) - \\overline{\\beta}\\delta\\,h(v_0, v_0) = 0
   $$

   ゆえ、命題 76.1 (2)から$D \\oplus D$も極大全等方部分空間である。ところが$(v_0, 0) \\in (D \\oplus D) \\cap (V \\oplus \\{0\\})$が非零であり$\\mathrm{pr}_2(v_0, 0) = 0$となるため、$\\mathrm{pr}_2|_{D \\oplus D}$は同型ではなく、$D \\oplus D$はいかなる$g \\in \\mathrm{U}(V, h)$のグラフ$\\Gamma_+(g)$にも一致しない（一般的な分類は<!--ex:doubling-rallis#exr-76-1|問題 {n}.1-->[問題 76.1](../exercises/ex76.md#exr-76-1)<!--/ex-->）。

後の<!--ref:doubling-rallis#sec-76-3|§{n}.3-->[§76.3](#sec-76-3)<!--/ref-->でテータ核の共役積を積分するとき、全極大全等方部分空間の和に混ざり込むのはまさにこの$D \\oplus D$のような非グラフ型部分空間であり、それらを消去する役割を条件\`IsClean\`が担うことになる。

### 相対位置の1変数化と安定化群の乗数

二重化空間の幾何がなぜ二変数の積を「相対位置$1$変数」に畳み込むのかを見ておこう。$G := \\mathrm{U}(V, h)$とおき、直積の元$(g_1, g_2) \\in G \\times G$の埋め込み像$\\iota^{\\square}(g_1, g_2) \\in \\mathrm{U}(V^{\\square}, h^{\\square})$（大きい群の元）を対角部分空間$V^\\Delta = \\Gamma_+(1)$へ作用させると、

$$
\\iota^{\\square}(g_1, g_2)(V^\\Delta)
= \\bigl\\{(g_1 v, g_2 v) : v \\in V\\bigr\\}
= \\bigl\\{(g_1 g_2^{-1} y, y) : y \\in V\\bigr\\}
= \\Gamma_+(g_1 g_2^{-1})
$$

となる。したがって$\\iota^{\\square}(g_1, g_2)(V^\\Delta) = V^\\Delta$となるための必要十分条件は$g_1 g_2^{-1} = 1$、すなわち$(g_1, g_2)$が**対角部分群**$\\Delta G := \\{(h, h) : h \\in G\\} \\subset G \\times G$に属することである。

商集合には左剰余類$(G \\times G)/\\Delta G$と右剰余類$\\Delta G \\backslash (G \\times G)$の$2$通りがあり、非可換群$G$では両者を同じ商集合の上で取り替えられない。まず左剰余類では、$(g_1', g_2') \\in (g_1, g_2)\\Delta G$は$g_1' = g_1 h,\\ g_2' = g_2 h$（$\\exists h \\in G$）と同値で$g_1'(g_2')^{-1} = g_1 g_2^{-1}$を満たし、逆に$g_1'(g_2')^{-1} = g_1 g_2^{-1}$なら$h := g_1^{-1}g_1' = g_2^{-1}g_2' \\in G$が$(g_1', g_2') = (g_1 h, g_2 h)$を与える。さらに任意の$g \\in G$は$(g, 1)\\Delta G$の像$g \\cdot 1^{-1} = g$として得られるため全射でもあり、写像$(g_1, g_2)\\Delta G \\mapsto g_1 g_2^{-1}$が全単射$(G \\times G)/\\Delta G \\xrightarrow{\\sim} G$（幾何の相対位置）を定める。

これに対して右剰余類では、$(g_1', g_2') \\in \\Delta G(g_1, g_2) \\iff (g_1')^{-1}g_2' = g_1^{-1}g_2$（$h := g_1' g_1^{-1} = g_2' g_2^{-1}$）から単射性が従い、任意の$g \\in G$が$\\Delta G(1, g)$の像$1^{-1} \\cdot g = g$となることから全射性も従う。よって写像$\\Delta G(g_1, g_2) \\mapsto g_1^{-1}g_2$が全単射$\\Delta G \\backslash (G \\times G) \\xrightarrow{\\sim} G$を定め、次節の右移動作用素の内積計算に直接つながる。

大きな群$\\mathrm{U}(V^{\\square}, h^{\\square})$の中で$V^\\Delta$の安定化群と$V^{-\\Delta}$の安定化群は$\\iota^{\\square}(1, -1)$による共役で移り合う。以下では反対角空間の安定化群$P := \\operatorname{Stab}_{\\mathrm{U}(V^{\\square}, h^{\\square})}(V^{-\\Delta})$（ジーゲル放物型部分群）に統一し、$P$の元と長さの伸縮を$1$次元実素点（$V_{\\mathbb{R}} = \\mathbb{C},\\ h(x, y) = \\overline{x}y$）で手計算しよう。

直和分解$V^{\\square}_{\\mathbb{R}} = V^\\Delta_{\\mathbb{R}} \\oplus V^{-\\Delta}_{\\mathbb{R}}$（対角、反対角の順）に沿う基底$e_+ = (1, 1) \\in V^\\Delta_{\\mathbb{R}}$と$e_- = (1, -1) \\in V^{-\\Delta}_{\\mathbb{R}}$をとると、命題 76.1 (1)より$h^{\\square}$のグラム行列は$H^{\\square} = \\begin{pmatrix} 0 & 2 \\\\ 2 & 0 \\end{pmatrix}$となる。任意の$a \\in \\mathbb{C}^\\times$および純虚数$z \\in i\\mathbb{R}$（$\\overline{z} = -z$）に対して行列

$$
\\begin{aligned}
m(a) &:= \\begin{pmatrix} \\overline{a}^{-1} & 0 \\\\ 0 & a \\end{pmatrix}, \\\\
N_z &:= \\begin{pmatrix} 1 & 0 \\\\ z & 1 \\end{pmatrix}
\\end{aligned}
$$

をとると、いずれも第$2$基底$e_-$の張る$V^{-\\Delta}_{\\mathbb{R}}$を保ち（$m(a)e_- = a e_-,\\ N_z e_- = e_-$）、$H^{\\square}m(a) = \\begin{pmatrix} 0 & 2a \\\\ 2\\overline{a}^{-1} & 0 \\end{pmatrix}$および$H^{\\square}N_z = \\begin{pmatrix} 2z & 2 \\\\ 2 & 0 \\end{pmatrix}$より

$$
\\begin{aligned}
m(a)^* H^{\\square} m(a)
&= \\begin{pmatrix} a^{-1} & 0 \\\\ 0 & \\overline{a} \\end{pmatrix}
\\begin{pmatrix} 0 & 2a \\\\ 2\\overline{a}^{-1} & 0 \\end{pmatrix}
= H^{\\square}, \\\\
N_z^* H^{\\square} N_z
&= \\begin{pmatrix} 1 & -z \\\\ 0 & 1 \\end{pmatrix}
\\begin{pmatrix} 2z & 2 \\\\ 2 & 0 \\end{pmatrix}
= H^{\\square}
\\end{aligned}
$$

を満たして形式$h^{\\square}$を保つから、$m(a), N_z \\in P$である。とくに$z \\in i\\mathbb{R} \\setminus \\{0\\}$のとき$N_z e_+ = e_+ + z e_- \\notin V^\\Delta_{\\mathbb{R}}$となって対角空間$V^\\Delta_{\\mathbb{R}}$を保たないため、$V^{-\\Delta}$と$V^\\Delta$の安定化群は実際に異なる部分群である。さらに$m(a)$で$N_z$を共役すると

$$
\\begin{aligned}
m(a)\\,N_z\\,m(a)^{-1}
&= \\begin{pmatrix} \\overline{a}^{-1} & 0 \\\\ az & a \\end{pmatrix}
\\begin{pmatrix} \\overline{a} & 0 \\\\ 0 & a^{-1} \\end{pmatrix} \\\\
&= \\begin{pmatrix} 1 & 0 \\\\ \\lvert a\\rvert^2 z & 1 \\end{pmatrix}
= N_{\\lvert a\\rvert^2 z}
\\end{aligned}
$$

となり、純虚軸$z = it$（$t \\in \\mathbb{R}$）上の長さ要素$dt$は$\\lvert a\\rvert^2$倍に伸びる。これに対して対角部分群$\\Delta\\mathrm{U}(1)$上では$a \\in \\mathrm{U}(1)$ゆえ$\\lvert a\\rvert = 1$となり、長さ要素の倍率は常に$1$に保たれる。

---

<a id="sec-76-2"></a>
## §76.2 有限群の相関展開と指標対角化

::: prereq
### 有限アーベル群の群指標と第1直交関係 | <!--ref:dirichlet-characters#prop-44-1|第{n}章 命題 {n}.1-->[第44章 命題 44.1](./ch44-dirichlet-characters-and-l-functions.md#prop-44-1)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-1|定理 {n}.1-->[定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->
有限アーベル群$G$の双対群$\\widehat{G}$、群指標全体の位数$\\#\\widehat{G} = \\#G$、および群上の第1直交関係。

### 複素グラム行列式と列の変換則 | <!--ref:covolume-simultaneous-index#def-74-1|第{n}章 定義 {n}.1-->[第74章 定義 74.1](./ch74-gram-determinant-and-simultaneous-index.md#def-74-1)<!--/ref-->・<!--ref:covolume-simultaneous-index#thm-74-1|定理 {n}.1-->[定理 74.1](./ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref-->
グラム行列$G(\\mathbf{y})$、行列式$\\det G(\\mathbf{y})$、および線形変換による$\\lvert\\det C\\rvert^2$倍の変換則。

### 相対位置による商集合の縮約 | <!--ref:doubling-rallis#sec-76-1|§{n}.1-->[§76.1](#sec-76-1)<!--/ref-->
右剰余類空間$\\Delta G \\backslash (G \\times G)$の点$\\Delta G(g_1, g_2)$と相対位置$g_1^{-1}g_2 \\in G$の対応。
:::

### 巡回群 $C_4$ での相関と捻りによる潰れ

本番の非可換アデール群に進む前に、有限群の線形代数によって「二変数の内積を相対位置の相関和に展開し、固有値の積として像の体積の二乗（グラム行列式）を読む」仕組みを手計算で確かめよう。

巡回群$C_4 := \\mathbb{Z}/4\\mathbb{Z} = \\{0, 1, 2, 3\\}$上の複素数値関数空間$\\mathcal{F}(C_4) := \\mathbb{C}^{C_4}$に、平均内積（第$1$変数反線形・第$2$変数線形）と右移動作用素を

$$
\\begin{aligned}
\\langle f_1, f_2 \\rangle_{C_4} &:= \\frac{1}{4}\\sum_{x \\in C_4} \\overline{f_1(x)}\\,f_2(x), \\\\
(R_h f)(x) &:= f(x + h) \\qquad (h \\in C_4)
\\end{aligned}
$$

で定める。$4$個の群指標$c_j(x) := i^{jx}$（$j = 0, 1, 2, 3$）は第$1$直交関係により$\\mathcal{F}(C_4)$の正規直交基底をなし、$R_h c_j = i^{jh} c_j$かつ$R_h^* = R_{-h}$を満たす。

ここで$L := I + R_1$とおくと、随伴との合成は

$$
L^* L = (I + R_{-1})(I + R_1) = 2I + R_1 + R_{-1}
$$

となる。各$c_j$への作用を計算すると$L c_j = (1 + i^j)c_j$であり、

$$
\\begin{aligned}
L^* L c_0 &= (2 + 1 + 1)c_0 = 4c_0, \\\\
L^* L c_1 &= (2 + i - i)c_1 = 2c_1, \\\\
L^* L c_2 &= (2 - 1 - 1)c_2 = 0, \\\\
L^* L c_3 &= (2 - i + i)c_3 = 2c_3
\\end{aligned}
$$

となって$L^* L$の固有値は順に$4, 2, 0, 2$である。とくに$c_2$は$L c_2 = 0$と消える一方、$2$列$(c_0, c_1)$の像のグラム行列は$\\operatorname{diag}(4, 2)$となり行列式は$8$である。

次に$R_1$の係数に位数$4$の$1$の冪根$i$を掛けた$L' := I + i R_1$を比べよう。$(L')^* = I - i R_{-1}$より

$$
(L')^* L' = (I - i R_{-1})(I + i R_1) = 2I + i R_1 - i R_{-1}
$$

となり、$L' c_j = (1 + i^{j+1})c_j$から$(L')^* L'$の固有値は$j = 0, 1, 2, 3$の順に$2, 0, 2, 4$へずれる。その結果、先の$2$列$(c_0, c_1)$を$L'$で送った像のグラム行列は$\\operatorname{diag}(2, 0)$となって体積が$0$に潰れる（他方$(c_0, c_3)$を選べば$L$でも$L'$でも行列式$8$が保たれる）。

正規化の違いによる定数倍も確認しておこう。上の平均内積$\\frac{1}{\\#G}\\sum_{x \\in G}\\overline{f_1(x)}f_2(x)$の代わりに$\\frac{1}{\\#G}$を付けない和の内積$\\sum_{x \\in G}\\overline{f_1(x)}f_2(x)$をとる場合（$L = \\sum_{h \\in G} a_h R_h$はそのまま）、作用素$L$および$L^* L$の固有値は変わらないがグラム行列の各成分が$\\#G$倍になるため、$d$本の列の像のグラム行列式は$(\\#G)^d$倍になる。逆に平均内積を保ったまま作用素を平均化作用素$\\frac{1}{\\#G}L$に替えると、$L$の固有値は$(\\#G)^{-1}$倍、$L^* L$の固有値と直後の定理 76.1 (1)で定義する相関係数$c_L(g)$は$(\\#G)^{-2}$倍、$d$本の像のグラム行列式は$(\\#G)^{-2d}$倍になる。

### 一般の有限群の相関展開とアーベル群の対角化

<a id="thm-76-1"></a>
> **定理 76.1（畳み込み作用素の相関展開・有限アーベル群での対角化とグラム行列式）**
> $G$を有限群とし、$\\mathcal{F}(G) := \\mathbb{C}^G$に平均内積$\\langle f_1, f_2 \\rangle_G := \\frac{1}{\\#G}\\sum_{x \\in G}\\overline{f_1(x)}f_2(x)$と右移動$(R_h f)(x) := f(xh)$を与える。複素数族$\\{a_h\\}_{h \\in G}$に対し作用素$L := \\sum_{h \\in G} a_h R_h \\in \\operatorname{End}_{\\mathbb{C}}(\\mathcal{F}(G))$を定める。
>
> 1. **相対位置への相関展開（任意の有限群$G$）**
>    任意の$f_1, f_2 \\in \\mathcal{F}(G)$に対して、
>
>    $$
>    \\begin{aligned}
>    \\langle L f_1, L f_2 \\rangle_G &= \\sum_{g \\in G} c_L(g)\\,\\langle f_1, R_g f_2 \\rangle_G, \\\\
>    c_L(g) &:= \\sum_{h \\in G} \\overline{a_h}\\,a_{hg}
>    \\end{aligned}
>    $$
>
>    が成り立つ。
>
> 2. **指標基底による対角化（有限アーベル群$G$）**
>    さらに$G$が有限アーベル群であるとき、双対群$\\widehat{G}$は$\\mathcal{F}(G)$の正規直交基底をなし、フーリエ係数$\\widehat{a}(\\chi) := \\sum_{h \\in G} a_h \\chi(h)$（$\\chi \\in \\widehat{G}$）に対して
>
>    $$
>    \\begin{aligned}
>    L\\chi &= \\widehat{a}(\\chi)\\chi, \\\\
>    L^* L \\chi &= \\lvert\\widehat{a}(\\chi)\\rvert^2 \\chi
>    \\end{aligned}
>    $$
>
>    が成り立つ。
>
> 3. **部分空間上のグラム行列式（有限アーベル群$G$）**
>    $G$が有限アーベル群のとき、相異なる指標$\\chi_1, \\dots, \\chi_d \\in \\widehat{G}$が張る部分空間$\\mathcal{H} := \\operatorname{span}_{\\mathbb{C}}\\{\\chi_1, \\dots, \\chi_d\\}$の任意の基底$\\mathbf{y} = (y_1, \\dots, y_d)$に対し、像$L\\mathbf{y} = (Ly_1, \\dots, Ly_d)$のグラム行列式は
>
>    $$
>    \\det G(L\\mathbf{y}) = \\det G(\\mathbf{y})\\,\\prod_{s=1}^d \\lvert\\widehat{a}(\\chi_s)\\rvert^2
>    $$
>
>    を満たす。とくに$L\\mathbf{y}$が線形独立であるための必要十分条件はすべての$1 \\le s \\le d$で$\\widehat{a}(\\chi_s) \\ne 0$となることである。

**証明.** **(1)** 任意の$h_1, h_2 \\in G$に対し、和の変数$x$を$y = x h_1$に取り替えると$x h_2 = y h_1^{-1} h_2$ゆえ

$$
\\langle R_{h_1} f_1, R_{h_2} f_2 \\rangle_G
= \\frac{1}{\\#G}\\sum_{y \\in G} \\overline{f_1(y)}\\,f_2(y h_1^{-1} h_2)
= \\langle f_1, R_{h_1^{-1}h_2} f_2 \\rangle_G
$$

となる（この変数変換は$G$の可換性を用いない）。半双線形性（第$1$変数反線形・第$2$変数線形性）で展開し、$g := h_1^{-1}h_2$（$h_2 = h_1 g$）とおいて$h_1 = h$と記せば

$$
\\begin{aligned}
\\langle L f_1, L f_2 \\rangle_G
&= \\sum_{h_1, h_2 \\in G} \\overline{a_{h_1}} a_{h_2}\\,\\langle f_1, R_{h_1^{-1}h_2} f_2 \\rangle_G \\\\
&= \\sum_{g \\in G} \\left(\\sum_{h \\in G} \\overline{a_h} a_{hg}\\right)\\langle f_1, R_g f_2 \\rangle_G
\\end{aligned}
$$

を得る。

**(2)** <!--ref:dirichlet-characters#prop-44-1|第{n}章 命題 {n}.1-->[第44章 命題 44.1](./ch44-dirichlet-characters-and-l-functions.md#prop-44-1)<!--/ref--> (2)と<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref--> (1)より、$\\#\\widehat{G} = \\#G = \\dim_{\\mathbb{C}} \\mathcal{F}(G)$かつ$\\langle \\chi_1, \\chi_2 \\rangle_G = \\delta_{\\chi_1, \\chi_2}$ゆえ$\\widehat{G}$は$\\mathcal{F}(G)$の正規直交基底をなす。また任意の$\\chi \\in \\widehat{G}$と$x \\in G$で

$$
(L\\chi)(x)
= \\sum_{h \\in G} a_h \\chi(xh)
= \\left(\\sum_{h \\in G} a_h \\chi(h)\\right)\\chi(x)
= \\widehat{a}(\\chi)\\chi(x)
$$

となり、$\\langle \\chi', L^* L \\chi \\rangle_G = \\langle L\\chi', L\\chi \\rangle_G = \\overline{\\widehat{a}(\\chi')}\\widehat{a}(\\chi)\\delta_{\\chi', \\chi}$から$L^* L \\chi = \\lvert\\widehat{a}(\\chi)\\rvert^2 \\chi$を得る。

**(3)** 正規直交基底$\\chi_1, \\dots, \\chi_d$に関して$y_k = \\sum_{s=1}^d C_{sk}\\chi_s$（$C \\in \\mathrm{GL}_d(\\mathbb{C})$）と展開すると、$\\mathcal{H}$の内積から$G(\\mathbf{y}) = C^* C$である。一方(2)より$Ly_k = \\sum_{s=1}^d \\widehat{a}(\\chi_s) C_{sk} \\chi_s$であるから、対角行列$D := \\operatorname{diag}\\bigl(\\widehat{a}(\\chi_1), \\dots, \\widehat{a}(\\chi_d)\\bigr)$を用いて

$$
G(L\\mathbf{y}) = (DC)^*(DC) = C^* (D^* D) C
$$

となる。したがって行列式の積法則により

$$
\\det G(L\\mathbf{y})
= \\lvert\\det C\\rvert^2 \\det(D^* D)
= \\det G(\\mathbf{y})\\,\\prod_{s=1}^d \\lvert\\widehat{a}(\\chi_s)\\rvert^2
$$

が成り立ち、$\\det G(\\mathbf{y}) > 0$ゆえ線形独立性の同値条件も直ちに従う。$\\blacksquare$

ここで一度立ち止まり、定理 76.1のうち何を本番へ持ち越せるかを区別しておこう。$1$次元指標の正規直交基底による対角化(2)・(3)は可換群に限られる（非可換群$S_3$での反例は<!--ex:doubling-rallis#exr-76-2|問題 {n}.2-->[問題 76.2](../exercises/ex76.md#exr-76-2)<!--/ex-->で調べる）。本番のテータリフト鎖に現れる階数$2$以上のユニタリ群は非可換な連続アデール群であり、テータリフトは異なる$2$群の保型商を結ぶ作用素でもあるため、$1$次元指標による同時対角化は一般には持ち越せない（鎖のグラム行列式比の分解は<!--ref:chain-determinant-hecke-ratios#sec-77-2|第{n}章 §{n}.2-->[第77章 §77.2](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-2)<!--/ref-->で別途扱う）。

これに対し、$2$つの像の内積を元の群上の「相対位置$1$変数」の和へまとめる定理 76.1 (1)の相関展開は、群の可換性を一切使わずに成り立っていた。そこで次節ではこの相対位置への展開だけを本番の連続群へ移し、アデール群上で$2$つのリフトの内積を相対位置$1$変数の積分へ畳み込むラリス内積公式を確認する。

---

<a id="sec-76-3"></a>
## §76.3 二重化ゼータ積分とラリス内積公式

::: prereq
### シュワルツ関数と開展公式 | <!--ref:improper-schwartz#def-19-1|第{n}章 定義 {n}.1-->[第19章 定義 19.1](./ch19-improper-integrals-and-schwartz-space.md#def-19-1)<!--/ref-->・<!--ref:lattice-theta-poincare#lem-61-3|第{n}章 補題 {n}.3-->[第61章 補題 61.3](./ch61-lattice-theta-and-poincare-series.md#lem-61-3)<!--/ref-->
多項式尺度より速く減衰する急減少関数の考え方、および剰余類和を基本領域上の積分で開展して軌道積分へ変える手法。

### テータリフトと二重化エルミート空間 | <!--ref:theta-kernels-seesaw#thm-70-1|第{n}章 定理 {n}.1-->[第70章 定理 70.1](./ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref-->・<!--ref:doubling-rallis#prop-76-1|§{n}.1 命題 {n}.1-->[§76.1 命題 76.1](#prop-76-1)<!--/ref-->
第$2$変数線形の内積規約とテータリフト、および二重化空間$V^{\\square} = V \\oplus (-V)$の極大全等方部分空間。

### 有限群の相対位置相関展開 | <!--ref:doubling-rallis#thm-76-1|§{n}.2 定理 {n}.1-->[§76.2 定理 76.1](#thm-76-1)<!--/ref-->
右移動作用素による畳み込みの内積を相対位置の相関和へ展開する公式。
:::

### ジーゲル＝ヴェイユ公式と二重化ゼータ積分の発想

群$\\mathrm{U}(V)$から別の群$\\mathrm{U}(W)$へのテータリフト$\\Theta_{f'} y', \\Theta_f y$の保型商$[\\mathrm{U}(W)] := \\mathrm{U}(W)(F)\\backslash \\mathrm{U}(W)(\\mathbb{A}_F)$上の内積$\\langle \\Theta_{f'} y', \\Theta_f y \\rangle_{[\\mathrm{U}(W)]}$を、個々のフーリエ係数や有限類和に戻さずに直接計算したい。そのために$2$つのテータ核の積を二重化空間$V^{\\square} = V \\oplus (-V)$上の単一のテータ核と見なし、まず$[\\mathrm{U}(W)]$上の積分を計算してから残りの変数を整理する二重化ゼータ積分を用いる。

ここで<!--ref:doubling-rallis#sec-76-2|§{n}.2-->[§76.2](#sec-76-2)<!--/ref-->の有限群$C_4$および定理 76.1 (1)の相対位置展開を、実際のアデール積分と$3$組に分けて対比しておこう（ただし同一有限群上の畳み込みはあくまで構造を見通すための類比であり、異なる$2$群を結ぶ連続なアデール積分の証明そのものではない）。

- 有限群模型の畳み込み像$L f_1, L f_2$は相手側の保型商$[\\mathrm{U}(W)]$上のリフト像$\\Theta_{f'} y', \\Theta_f y$に対応し、右移動の相対位置$h_1^{-1} h_2 \\in G$は有理点$\\gamma \\in \\mathrm{U}(V)(F)$を挟んだ相対位置$(g')^{-1}\\gamma g \\in \\mathrm{U}(V)(\\mathbb{A}_F)$になぞらえられる。
- 定理 76.1 (1)の相関係数$c_L(g) = \\sum_{h \\in G}\\overline{a_h}\\,a_{hg}$は試験データのヴェイユ表現行列係数$\\langle f', \\omega_{1, b}(g, 1)f \\rangle$に、有限群上の内積$\\langle f_1, R_g f_2 \\rangle_G$は元の保型商上の内積$\\langle y', R_g y \\rangle_{[\\mathrm{U}(V)]}$にそれぞれ対応づけて読める。
- $C_4$で$L = I + R_1$を$L' = I + i R_1$へ変えて固有値の組をずらした操作が、ヴェイユ表現に組む指標$b$を捻りで動かす操作の類比にあたる。

しかし有限群の類比から連続なアデール群の実際の証明へ渡るとき、本書自身の線形代数で追える範囲と、専門文献から外部入力として借りる範囲には明確な境界がある。そこで本節と次節では、まず何をする仮定と公式が必要かを整理したうえで、対応する結果を**ルーク・サーナウ**（Luke Sernau）らによる短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（名前空間\`New.SiegelWeil\`、ファイル\`Lib/SiegelWeil/RallisInner/Doubling.lean\`および\`SharpData.lean\`）から外部入力として受け取る。

1. 有限和の単なる順序交換と異なり、$2$空間の階数が絶対収束の条件を満たすもとで、$[\\mathrm{U}(W)]$上のテータ核共役積の積分を二重化空間$V^{\\square}$の極大全等方部分空間$L$にわたる原点評価の無限和へ移す**ジーゲル＝ヴェイユ公式**（宣言\`siegel_weil\`）。
2. その空間和に混ざる<!--ref:doubling-rallis#sec-76-1|§{n}.1-->[§76.1](#sec-76-1)<!--/ref-->の$D \\oplus D$のような**グラフ以外の項をすべて$0$に消す試験データ仮定**（条件\`IsClean\`）と、非コンパクトになり得る$[\\mathrm{U}(V)] \\times [\\mathrm{U}(V)]$上での積分・無限和交換の正当化により、相対位置$1$変数のアデール積分へ畳み込む内積公式（宣言\`integral_conj_theta_mul_theta\`、\`inner_product_formula\`）。
3. 得られた$\\mathrm{U}(V)(\\mathbb{A}_F)$上の積分を素数ごとの局所因子へ接続するため、**実素点の連続積分と有限アデール側の離散級数を切り分ける試験データ仮定**（次節の条件\`IsSharp\`）と分離公式（宣言\`IsSharp.petersson_lift_eq_integral\`）。

これらに共通する土台として、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)では原始$5040$乗根を含むCM体$E$（総実部分体$F = E^+$）を仮定し、その上に分裂指標・純虚元・有限イデールを指定するヴェイユデータ（\`WeilData\`、\`Lib/Weil/Construction/WeilData.lean\`）を固定する。この仮定のもとで$E/F$はすべての有限素点で不分岐となり（\`Lib/Adelic/Adeles/Basic.lean\`）、本書のパラメータでは$18480 \\mid q_0$かつ$3q_0 \\mid q_1$、$3 \\times 18480 = 11 \\times 5040$より$5040 \\mid q_1$となって実際に満たされる。なおヴェイユ表現・テータ汎関数・正規化されたハール測度等もこのデータと併せて用いるが、\`WeilData\`構造体そのもののフィールドではない。さらにエルミート空間$V$（階数$n$）と$W$（階数$u$）はいずれもユニモジュラーな指定データ（各無限素点での指定符号と、グラム行列を無限素点ではその符号の対角行列に、すべての有限素点では単位行列に移すアデール基点の組）をもつとする。

ここで階数の間に課す**絶対収束域（安定範囲）$u > 2n$**の位置づけを確認しよう。二重化空間$V^{\\square} = V \\oplus (-V)$の次元は$2n$であり、相手空間$W$の階数$u$が$2n$を真に上回るヴェイユ収束域$u > 2n$は、$V^{\\square}$の極大全等方部分空間全体にわたる空間和（退化アイゼンシュタイン級数に相当する軌道和）の正則化・解析接続なしの絶対収束、$[\\mathrm{U}(W)]$上のテータ核共役積の可積分性、および両者の一致（\`siegel_weil\`）を保証するために本書が採用する外部定理の**十分条件**である。したがって$u \\le 2n$（たとえば次章に現れる$n = 1,\\ u = 2$）はこの十分条件の範囲外となり、以下の外部定理を適用することはできない。

初読者向けに、以下の定理に現れる減衰条件と関数空間の基本用語を項目ごとに補足しておこう。まず不定値群では保型商$[\\mathrm{U}(V)]$が非コンパクトになり得るため、保型関数に課す**急減少**（rapidly decreasing）とは、直観的には無限遠の方向へ任意の多項式尺度より速い減衰を要求する条件であり、そのもとでテータ核との積の可積分性が以下の各定理で保証される。

次にテータ核の入力に用いる**試験データ空間**$\\mathcal{S}\\bigl(\\operatorname{Hom}_E(V, W)(\\mathbb{A}_F)\\bigr)$は、直観としては実素点側のシュワルツ関数と有限アデール側で局所定数かつコンパクト台をもつ関数（ほとんどの有限素点では基準格子の指示関数である標準**真空**にとる）を組み合わせた具体例を思い描けばよい。ただし厳密には、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`WeilRange.lean\`の\`siegel_weil\`注および\`Lib/Weil/Construction/CanonicalTheta.lean\`）において再生条件を満たす$L^1$型バナッハ空間として構成されており、通常の**シュワルツ＝ブリュア関数**（Schwartz–Bruhat function）全体の空間とは異なる。以下ではこのバナッハ空間に属する試験データ$f, f', f_0$（および次節の有限アデール部分のデータ$F_0$）と、有限素点集合上のシュワルツ＝ブリュア条件（\`IsSchwartzBruhat\`）を満たす関数$\\Psi$とを明確に区別する。

また無限素点側の**フォック空間**（Fock space、\`Lib/Weil/Fock/Basic.lean\`）は、次節で実素点の連続積分を切り分ける際に無限素点成分のベクトル$v$が属する空間であり、エルミート形式の符号に応じた座標$\\zeta(x)$（正の座標を複素共役にとる）の多項式$P$に対する$P(\\zeta(x))\\exp(-\\lvert x\\rvert^2 / 2)$がこれに属する。

$2$つのテータ関数の共役積$\\overline{\\theta_{f'}(g', h)}\\,\\theta_f(g, h)$を$[\\mathrm{U}(W)]$上で積分し、**体積$\\operatorname{vol}([\\mathrm{U}(W)])$で割った平均値**をとると（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`siegel_weil\`）、十分条件$u > 2n$のもとで、二重化空間$V^{\\square} = V \\oplus (-V)$のすべての$n$次元極大全等方部分空間$L$（命題 76.1 (2)）にわたる空間和に一致する。したがって体積で割らない通常の積分には$\\operatorname{vol}([\\mathrm{U}(W)])$が掛かる。各$L$に対応するのは、$L$に合わせた完全分裂のシュレーディンガー模型においてベクトル$0$で試験データを評価した$1$つの**原点での評価値**（フーリエ展開の定数項そのものとは別の量）であり、空間和はそれらの総和として$u > 2n$で絶対収束する。なお、$L$の集合を反対角安定化群$P(F)$の剰余類$P(F)\\backslash\\mathrm{U}(V^{\\square})(F)$と結ぶ場合（$\\gamma \\mapsto \\gamma^{-1}(V^{-\\Delta})$）でも、その全射性を主張するには全等方基底への双対基底を直交補正して双曲基底へ延ばす証明などが必要になるため、ここでは和の添字を直接$V^{\\square}$の極大全等方部分空間全体にとる。

歴史的な背景を補うと、**イリヤ・ピアテツキ＝シャピロ**（Ilya Piatetski-Shapiro）と**スティーヴン・ラリス**（Stephen Rallis）の1987年の共著論考[\`[PSR87]\`](../references/bibliography.md#bib-psr87)（LNM 1254 所収、pp. 1–52）およびラリスの別の著作[\`[Ral87]\`](../references/bibliography.md#bib-ral87)（LNM 1245）は、極大全等方部分空間の和に複素変数$s \\in \\mathbb{C}$を入れた退化アイゼンシュタイン級数$E(g, s)$と二重化ゼータ積分を論じた（ただし一般の$s$における正規化規約は文献により異なるため、以下では絶対収束域$u > 2n$に限定した[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の定式化のみを用いる）。

### 非グラフ軌道を消す条件 \`IsClean\` とラリス内積公式

$V^{\\square}$の極大全等方部分空間$L$を$\\mathrm{U}(V)(F) \\times \\mathrm{U}(V)(F)$の軌道に分けると、命題 76.1 (3)のグラフ軌道$\\Gamma_-(\\delta)$（$\\delta \\in \\mathrm{U}(V)(F)$）のほかに、<!--ref:doubling-rallis#sec-76-1|§{n}.1-->[§76.1](#sec-76-1)<!--/ref-->の$D \\oplus D$のように$\\mathrm{pr}_2|_L$が同型にならない非グラフ軌道が現れることがある。条件**\`IsClean\`**の用途は、こうした余分な非グラフ軌道が空間和に与える原点評価の寄与をすべて$0$に落とし、等長写像のグラフ軌道$\\gamma \\in \\mathrm{U}(V)(F)$だけを残すことにある。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`Lib/SiegelWeil/RallisInner/Doubling.lean\`）において、試験データ$f \\in \\mathcal{S}\\bigl(\\operatorname{Hom}_E(V, W)(\\mathbb{A}_F)\\bigr)$が\`IsClean\`を満たすとは、次のいずれかが成り立つことをいう：

- $V$のすべての無限素点とすべての基底方向にわたって、エルミート形式の対角符号が互いに等しく揃う（すなわち総正定値または総負定値である。各素点の正負の個数が素点間で同一という意味ではない）。このとき$V$は非零の等方ベクトルを持たず、命題 76.1 (3)の末尾により$V^{\\square}$の極大全等方部分空間はすべてグラフになり、非グラフ軌道自体が存在しない。
- または、自身の複素共役と交わらない有限素点の集合$A$（$A \\cap \\tau_E(A) = \\varnothing$、有限集合に限らない）、$A$上のシュワルツ＝ブリュア条件（\`IsSchwartzBruhat\`）を満たす関数$\\Psi$、有限素点$w$、および試験データ$f_0 \\in \\mathcal{S}\\bigl(\\operatorname{Hom}_E(V, W)(\\mathbb{A}_F)\\bigr)$が存在して$f = \\operatorname{schrodingerOp}(A, \\Psi, f_0)$と表され、かつすべての$y$について「$\\Psi(y) \\ne 0$ならば局所成分$y_w$（局所$u \\times n$行列）が左逆元をもつ」が成り立つ（とくに$A$を有限集合にとり$w \\in A$を選ぶ構成は、この十分条件の特殊な場合である）。

第$2$条件で非グラフ軌道が消える仕組みの要点を、\`Doubling.lean\`の\`mul_eq_zero_of_zeroTerm_ne_zero\`に沿って確認しておこう（証明の詳細は外部入力とする）。命題 76.1 (3)より、非グラフ部分空間$L$は非零元$(v, 0) \\in L \\cap (V \\oplus \\{0\\})$をもつ。この$(v, 0)$が引き起こす平行移動によって$L$の原点評価の汎関数は不変に保たれる一方、$\\Psi$の台の上では局所成分$y_w$が左逆元をもつため、この平行移動全体と両立する点は$\\Psi$の台上に存在せず、原点評価が$0$に消える。

このように外部定理（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`siegel_weil\`と\`integral_conj_theta_mul_theta\`）を\`IsClean\`と$u > 2n$のもとで適用すると、非グラフ軌道の寄与がすべて消えてグラフ軌道$\\gamma \\in \\mathrm{U}(V)(F)$のみが残り、次の等式が成立する：

$$
\\begin{aligned}
&\\int_{[\\mathrm{U}(W)]} \\overline{\\theta_{f'}(g', h)}\\,\\theta_f(g, h)\\,dh \\\\
&\\qquad = \\operatorname{vol}\\bigl([\\mathrm{U}(W)]\\bigr)
\\sum_{\\gamma \\in \\mathrm{U}(V)(F)} \\bigl\\langle f',\\ \\omega_{1, b}\\bigl((g')^{-1}\\gamma g,\\ 1\\bigr)f \\bigr\\rangle.
\\end{aligned}
$$

ここで$g', g \\in \\mathrm{U}(V)(\\mathbb{A}_F)$はアデール群の元である。商$[\\mathrm{U}(V)] := \\mathrm{U}(V)(F)\\backslash \\mathrm{U}(V)(\\mathbb{A}_F)$上の積分では各剰余類の代表元$g', g \\in \\mathrm{U}(V)(\\mathbb{A}_F)$をとるが、代表元を左から有理点$\\delta', \\delta \\in \\mathrm{U}(V)(F)$倍しても$(\\delta' g')^{-1}\\gamma(\\delta g) = (g')^{-1}\\bigl((\\delta')^{-1}\\gamma\\delta\\bigr)g$は和の添字$\\gamma \\in \\mathrm{U}(V)(F)$の置換を与えるだけであり、保型関数$y', y$も左$\\mathrm{U}(V)(F)$-不変である。したがってこの等式に$\\overline{y'(g')}\\,y(g)$を掛けた被積分関数が代表元に依らないことは初等的に確かめられ、続いて急減少仮定のもとで$[\\mathrm{U}(V)] \\times [\\mathrm{U}(V)]$上の積分と$\\gamma \\in \\mathrm{U}(V)(F)$の無限和の絶対収束・順序交換を文献の\`inner_product_formula\`から受け取る。

その交換のもとで、代表元$g', g \\in \\mathrm{U}(V)(\\mathbb{A}_F)$に対して$x := (g')^{-1}\\gamma g \\in \\mathrm{U}(V)(\\mathbb{A}_F)$とおくと$\\gamma g = g' x$であり、$y$の左$\\mathrm{U}(V)(F)$-不変性から$y(g) = y(\\gamma g) = y(g' x) = (R_x y)(g')$となる。$\\gamma \\in \\mathrm{U}(V)(F)$の和と$[\\mathrm{U}(V)]$上の代表元$g$の積分を開展（<!--ref:lattice-theta-poincare#lem-61-3|第{n}章 補題 {n}.3-->[第61章 補題 61.3](./ch61-lattice-theta-and-poincare-series.md#lem-61-3)<!--/ref-->と同型の剰余類展開）すれば$\\gamma g$がアデール群$\\mathrm{U}(V)(\\mathbb{A}_F)$全体を覆い、ハール測度の左移動不変性から外側の積分変数は$x \\in \\mathrm{U}(V)(\\mathbb{A}_F)$へ移る。残る内側の$[\\mathrm{U}(V)]$上の積分（代表元$g'$）がちょうど$\\langle y', R_x y \\rangle_{[\\mathrm{U}(V)]}$にまとまり、次のラリス内積公式を得る。

<a id="thm-76-2"></a>
> **定理 76.2（安定範囲におけるラリス内積公式）**
> CM体$E/F$上に上記ヴェイユデータとユニモジュラーな指定データをもつ階数$n$のエルミート空間$V$および階数$u$のエルミート空間$W$をとり、絶対収束域$u > 2n$を仮定する。$a, b$を$\\mathrm{U}(1)$の保型指標、$f', f \\in \\mathcal{S}\\bigl(\\operatorname{Hom}_E(V, W)(\\mathbb{A}_F)\\bigr)$を試験データとして$f$が上記\`IsClean\`を満たすとし、$y', y$を保型商$[\\mathrm{U}(V)]$上急減少な保型関数とする。対核\`pairThetaKer V W a b\`から定まるテータリフト$\\Theta_{f'} y', \\Theta_f y$（内積は第$1$変数反線形・第$2$変数線形）について、右辺の積分は絶対収束し、
>
> $$
> \\begin{aligned}
> &\\bigl\\langle \\Theta_{f'} y',\\ \\Theta_f y \\bigr\\rangle_{[\\mathrm{U}(W)]} \\\\
> &\\qquad = \\operatorname{vol}\\bigl([\\mathrm{U}(W)]\\bigr)
> \\int_{\\mathrm{U}(V)(\\mathbb{A}_F)} \\bigl\\langle f',\\ \\omega_{1, b}(g, 1)f \\bigr\\rangle\\,\\bigl\\langle y',\\ R_g y \\bigr\\rangle_{[\\mathrm{U}(V)]}\\,dg
> \\end{aligned}
> \\tag{76.1}
> $$
>
> が成り立つ。ただし$(R_g y)(h) := y(hg)$（$g, h \\in \\mathrm{U}(V)(\\mathbb{A}_F)$）であり、$\\omega_{1, b}$は対応するヴェイユ表現である。

式\`(76.1)\`の左辺および右辺内側の内積$\\langle y', R_g y \\rangle_{[\\mathrm{U}(V)]}$が有理点群で割った保型商の上で評価されるのに対し<!--mn:mn-76-2-->、外側の積分は有理点群で割る前のアデール群$\\mathrm{U}(V)(\\mathbb{A}_F)$全体にわたる点に注意しよう。この区別は<!--ref:doubling-rallis#thm-76-1|§{n}.2 定理 {n}.1-->[§76.2 定理 76.1](#thm-76-1)<!--/ref--> (1)における「$x \\in G$の和と$g \\in G$の相対位置和」の対比に対応している。

::: margin mn-76-2 | 保型商とアデール群の区別 | 有理点群で割った保型商の上で評価されるのに対し
左辺の内積は$[\\mathrm{U}(W)] = \\mathrm{U}(W)(F)\\backslash\\mathrm{U}(W)(\\mathbb{A}_F)$、内側の内積は$[\\mathrm{U}(V)] = \\mathrm{U}(V)(F)\\backslash\\mathrm{U}(V)(\\mathbb{A}_F)$上の積分（総定値でレベルと重み型を指定した場合は有限類和）ですが、外側の変数$g$は商空間ではなく群$\\mathrm{U}(V)(\\mathbb{A}_F)$全体を走ります。
:::

定理 76.2を後続の計算へ適用する際は、各仮定の保証元を明確に分けておく。まず十分条件$u > 2n$はその都度適用する$2$空間の階数から直接確かめる。たとえば<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->の$1$次元補助リフト（$n = 1,\\ u = 2z$）では整数$z \\ge 2$のとき$2z \\ge 4 > 2$となって満たされる一方、$z = 1$では$u = 2 = 2n$となって範囲外に出るため定理 76.2を適用できない。階数$r$から$r + t$（$t = 5r$）への比較用リフトでは$r + t = 6r > 2r$で満たされる。次に\`IsClean\`は、$V$が総定値なら第$1$条件により自動的に成立し、不定値空間では分裂有限素点上で左可逆行列に台をもつ\`schrodingerOp\`の選択（第$2$条件）として[\`[Ser26]\`](../references/bibliography.md#bib-ser26)が保証する。また$y', y$の急減少性は、$V$が総定値であれば商$[\\mathrm{U}(V)]$がコンパクトゆえ自動的に成り立ち、不定値空間では一般の離散系列の性質としてではなく、本書の前提条件を満たす指定データの保型形式に対する急減少性として同文献が保証する。

もっとも式\`(76.1)\`の外側の積分は、無限素点と全有限素点が混ざったアデール群$\\mathrm{U}(V)(\\mathbb{A}_F)$全体にわたっている。ここから素数ごとのオイラー積因子を取り出すには、実素点の連続積分と有限アデールの離散和をどう切り離すかが次節の条件\`IsSharp\`の課題として残る。

---

<a id="sec-76-4"></a>
## §76.4 実積分とラリス級数への分離

::: prereq
### 代数的保型形式の右不変性とレベル体積 | <!--ref:algebraic-automorphic-forms#def-64-2|第{n}章 定義 {n}.2-->[第64章 定義 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#def-64-2)<!--/ref-->・<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->・<!--ref:mass-inner-product-theta#thm-65-1|定理 {n}.1-->[定理 65.1](./ch65-mass-inner-product-and-genus-theta.md#thm-65-1)<!--/ref-->
有限アデール群のコンパクト開部分群による右不変性と、基準レベル$\\operatorname{vol}(K_0) = 1$に対する指数比体積$\\operatorname{vol}(J \\cap K_0) = [K_0 : J \\cap K_0]^{-1}$。

### 安定範囲におけるラリス内積公式 | <!--ref:doubling-rallis#thm-76-2|§{n}.3 定理 {n}.2-->[§76.3 定理 76.2](#thm-76-2)<!--/ref-->
条件\`IsClean\`と$u > 2n$のもとでのアデール群$\\mathrm{U}(V)(\\mathbb{A}_F)$上の相対位置積分表示(76.1)。
:::

### 条件 \`IsSharp\` と有限アデール積分の離散化

式\`(76.1)\`の積分を実際の計算や$L$値評価に結び付けるには、無限素点（アルキメデス部分）のフォック空間ベクトルと有限アデール部分のデータを切り分ける必要がある。条件**\`IsSharp\`**の用途は、$\\mathrm{U}(V)(\\mathbb{A}_F)$全体にわたる式\`(76.1)\`の積分のうち有限素点側の作用を離散級数（ラリス級数）$\\mathcal{R}y$にまとめ、無限素点群$\\mathrm{U}(V)_\\infty$上の実積分の中に内積$\\langle y', R_x \\mathcal{R}y \\rangle_{[\\mathrm{U}(V)]}$を残す形へ分離することにある（積分の外に出ているのは商$[\\mathrm{U}(W)]$の体積と正規化定数$c$である）。一般の保型関数$y$では$\\mathcal{R}y$そのものは関数であってスカラー定数化されておらず、次章（<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->）で$\\mathrm{U}(1)$の保型指標（とくに定数関数$1$）への作用を単一の数値へ落とせるのは、指標の乗法性により各右移動がスカラー倍として働くためである。

$S_0$を$E$の有限素点の有限集合とする。内在的複素共役$\\tau_E$は素イデアルの対応$\\mathfrak{p}_w \\mapsto \\tau_E(\\mathfrak{p}_w)$により$E$の有限素点全体の集合に対合$w \\mapsto \\tau_E(w)$を誘導するが、ここでは$S_0$の共役安定性$\\tau_E(S_0) = S_0$は仮定しない。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`Lib/Adelic/Unitary/Defs.lean\`・\`Doubling.lean\`・\`SharpData.lean\`）では、試験データ$f = f' = v \\otimes F_0$（$v$はフォック空間ベクトル、$F_0$は前節の試験データ空間に対応する有限アデール部分のデータ）、標準レベル$K_0 \\subset \\mathrm{U}(V)(\\mathbb{A}_{F, f})$、コンパクト開部分群$J \\subseteq \\mathrm{U}(V)(\\mathbb{A}_{F, f})$、および$S_0$に対して次の分離条件\`IsSharp\`を用いる：

1. 任意のフォック空間ベクトル$v$に対して、$v \\otimes F_0$は$S_0$の外側で真空（球面標準元）であり、かつ\`IsClean\`を満たす。
2. $F_0$は真空の有限アデール平行移動が張る空間に属し、かつ自己内積$\\langle F_0, F_0 \\rangle \\ne 0$を満たす。
3. $S_0$の外で整な有限アデール元のなす部分群（\`localLevel\`、すなわち$w \\notin S_0$なるすべての有限素点$w$で成分と逆行列がともに整であることを課し、$S_0$内の素点には直接の整条件を課さない$\\mathrm{U}(V)(\\mathbb{A}_{F, f})$の部分群。ただしユニタリ群の元であるため$w$と$\\tau_E(w)$の成分どうしは共役で結ばれる）の任意の元$g_f$に対して、有限部分の行列係数が指示関数

   $$
   \\bigl\\langle F_0,\\ \\omega_{1, b}(g_f, 1)F_0 \\bigr\\rangle
   = \\langle F_0, F_0 \\rangle\\,\\mathbf{1}_{J \\cap K_0}(g_f)
   $$

   に落ちる。

直積試験データ$f = v \\otimes F_0$と元$g = (x, g_f) \\in \\mathrm{U}(V)_\\infty \\times \\mathrm{U}(V)(\\mathbb{A}_{F, f})$のもとで、式\`(76.1)\`の行列係数$\\langle f, \\omega_{1, b}(g, 1)f \\rangle$は無限素点因子$\\langle v, \\Omega(x)v \\rangle$と有限アデール因子$\\langle F_0, \\omega_{1, b}(g_f, 1)F_0 \\rangle$の積に分解する。有限アデール群$\\mathrm{U}(V)(\\mathbb{A}_{F, f})$を第$3$条件の部分群\`localLevel\`の剰余類に分け、各剰余類には任意の代表元ではなく[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の指定代表元$t$（\`cosetRep\`）をとる。$E$の有限素点全体における$S_0$の補集合を$(S_0)^c$と表すとき、原典の台条件\`Gf.supportedOn\`（集合$A$に対し$w \\notin A$かつ$\\tau_E(w) \\notin A$なるすべての有限素点$w$で成分が単位元$1$）を$A = (S_0)^c$に適用するため、各代表元$t$の台は$(S_0)^c \\cup \\tau_E\\bigl((S_0)^c\\bigr)$に含まれ、$w$と共役$\\tau_E(w)$の両方が$S_0$に入る素点（$w \\in S_0 \\cap \\tau_E(S_0)$）では$t$の成分が単位元$1$になる。これは$S_0$内に直接の整条件や単位元条件を課さない第$3$条件の$g_f$（とくに$w \\in S_0 \\cap \\tau_E(S_0)$でも単位元とは限らない）とは区別される。

この剰余類分解の上で、指標$b$の剰余指標条件のもと第$1$条件と第$3$条件を結び付けるのが\`SharpData.lean\`の外部等式\`IsSharp.weilMatrixCoeff_integrated_mul\`である。右$J$-固定（よって右$(J \\cap K_0)$-固定）な関数との積を$\\mathrm{U}(V)(\\mathbb{A}_{F, f})$上で積分するとき、第$1$条件の$S_0$外真空性から各指定代表元$t$に対する真空の行列係数$\\operatorname{mc}(t)$が生まれ、第$3$条件の指示関数$\\mathbf{1}_{J \\cap K_0}$と$\\operatorname{vol}(K_0) = 1$のもとでの体積$\\operatorname{vol}(J \\cap K_0) = [K_0 : J \\cap K_0]^{-1}$から正規化定数$c := \\frac{\\langle F_0, F_0 \\rangle}{[K_0 : J \\cap K_0]}$が一律に括り出される。こうして**ラリス級数**（\`rallisSeries\`）$\\mathcal{R}y$を

$$
(\\mathcal{R}y)(g) := \\sum_t \\operatorname{mc}(t)\\,y(gt)
$$

と定めれば、有限アデール部分が$c$と$\\mathcal{R}y$へ切り離され、次の分離公式（\`IsSharp.petersson_lift_eq_integral\`）に至る。

<a id="thm-76-3"></a>
> **定理 76.3（実積分とラリス級数への分離公式）**
> 定理 76.2と同じ$E/F, V, W$（$u > 2n$）のもとで、$f = f' = v \\otimes F_0$が上記の条件\`IsSharp\`を有限素点集合$S_0$とコンパクト開部分群$J \\subseteq \\mathrm{U}(V)(\\mathbb{A}_{F, f})$に関して満たし、$a, b$は$\\mathrm{U}(1)$の保型指標であって$b$が指定された無限素点重みと剰余指標条件を満たし、保型関数$y, y'$がともに$[\\mathrm{U}(V)]$上急減少であって$y$が右$J$-固定であると仮定する。正規化定数を$c := \\frac{\\langle F_0, F_0 \\rangle}{[K_0 : J \\cap K_0]}$とおくと、右辺の積分は絶対収束し、
>
> $$
> \\begin{aligned}
> &\\bigl\\langle \\Theta_f y',\\ \\Theta_f y \\bigr\\rangle_{[\\mathrm{U}(W)]} \\\\
> &\\qquad = \\operatorname{vol}\\bigl([\\mathrm{U}(W)]\\bigr)\\,c
> \\int_{\\mathrm{U}(V)_\\infty} \\bigl\\langle v,\\ \\Omega(x)v \\bigr\\rangle\\,\\bigl\\langle y',\\ R_x \\mathcal{R}y \\bigr\\rangle_{[\\mathrm{U}(V)]}\\,dx
> \\end{aligned}
> \\tag{76.2}
> $$
>
> が成り立つ。ここで$\\Omega$は無限素点側のヴェイユ作用素であり、$\\mathcal{R}y$は上記指定代表元\`cosetRep\`にわたるラリス級数である。

式\`(76.2)\`の右辺の絶対収束と等式自体は、$u > 2n$のもとで\`IsSharp\`・指標$b$の重みと剰余条件・急減少性と右$J$-不変性を検証したうえで[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`SharpData.lean\`（\`IsSharp.petersson_lift_eq_integral\`）が保証する（同ファイルは標準試験データの構成も与える）。

ここで<!--ref:doubling-rallis#sec-76-2|§{n}.2-->[§76.2](#sec-76-2)<!--/ref-->の有限群$C_4$の類比と対比しておこう。式\`(76.2)\`は十分条件$u > 2n$のもとで実成分の積分と有限アデールの作用素$\\mathcal{R}$を切り分ける公式である。もし階数$n = 1$であれば、群$\\mathrm{U}(1)$は可換群であるため定数関数$y = y' = 1$を入力にとると$\\mathcal{R}1$は単一のスカラー倍（真空和）$\\sum_t \\operatorname{mc}(t)$に落ち、さらに次章で明示する重み・未分岐条件および$u = 2z$（整数$z \\ge 2$）の仮定のもとで部分オイラー積の商へ書き直せる。これに対し一般の$n \\ge 2$では群$\\mathrm{U}(V)$が非可換で、<!--ref:doubling-rallis#thm-76-1|定理 {n}.1-->[定理 76.1](#thm-76-1)<!--/ref--> (1)になぞらえた相対位置展開（式\`(76.1)\`・\`(76.2)\`）までは成り立っても、$1$次元指標で空間全体を対角化できないため、そのままヘッケ$L$値の積にはならない。

それでも本章のラリス内積公式\`(76.1)\`と分離公式\`(76.2)\`が揃ったことで、<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->が無捻り像$\\Theta_1 y$の上界と同時整化指数を与えた標的空間$\\mathcal{H}_0$について、各素数$\\ell$に対し、レベル積が$\\ell$と互いに素な$m$重許容捻り$\\xi$のリフトと無捻りリフトの内積・グラム行列式を比較可能な形にまとめ、素数ごとの局所因子（部分ヘッケ$L$値比）を介して数体の積公式へ持ち込む舞台が整った——ひいては<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の素数冪残差を縛って零点を臨界線へ追い込む道が開けた。そこで次章（<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->）へ進み、まず$n = 1,\\ u = 2z$の補助リフト（ただし十分条件$u > 2n$を満たす整数$z \\ge 2$と、定理 76.2・定理 76.3を適用できない$z = 1$の境界を区別する）で部分ヘッケ$L$値を実際に取り出し、続いて非可換な下段の鎖のグラム行列式の正値性$Z(\\xi) > 0$と逆比$Z(1)/Z(\\xi)$の分解を導こう。

---

<a id="sec-76-5"></a>
## §76.5 演習問題

---

<a id="col-76-01"></a>
::: info 章末余白コラム：対角・反対角座標とケーリー変換——単位円の有理点と「見かけの無限遠」
<!--ref:doubling-rallis#prop-76-1|命題 {n}.1-->[命題 76.1](#prop-76-1)<!--/ref--> (1)で得た二重化空間の直和分解$V^{\\square} = V^\\Delta \\oplus V^{-\\Delta}$には、もう一つ思いがけない線形代数の顔がある。等長写像$g \\in \\mathrm{U}(V, h)$のグラフ$\\Gamma_+(g) = \\{(gy, y) : y \\in V\\}$を、対角座標$V^\\Delta$と反対角座標$V^{-\\Delta}$に分解してみよう。

命題 76.1 (1)の分解式より、任意の$y \\in V$に対して$(gy, y) = (x_+, x_+) + (x_-, -x_-)$とおくと

$$
\\begin{aligned}
x_+ &= \\frac{1}{2}(g + I)y, \\\\
x_- &= \\frac{1}{2}(g - I)y
\\end{aligned}
$$

となる。もし$g + I \\in \\mathrm{GL}_E(V)$（すなわち$-1$が$g$の固有値でない）ならば$y$を消去して$x_- = Z x_+$（ただし$Z := (g - I)(g + I)^{-1} \\in \\operatorname{End}_E(V)$）と書け、グラフ$\\Gamma_+(g)$は直和分解$V^\\Delta \\oplus V^{-\\Delta}$の上で「$V^\\Delta$上の線形写像$Z$のグラフ」$\\{(x + Zx,\\ x - Zx) : x \\in V\\}$に姿を変える。

この新しい座標で$\\Gamma_+(g)$が全等方である条件を書き下してみよう。$V^\\Delta$と$V^{-\\Delta}$がそれぞれ全等方であり、命題 76.1 (1)のペアリングが$h^{\\square}((x, x), (w, -w)) = 2h(x, w)$で与えられるため、任意の$x, w \\in V$について

$$
\\begin{aligned}
h^{\\square}\\bigl((x + Zx, x - Zx),\\ (w + Zw, w - Zw)\\bigr)
&= h^{\\square}\\bigl((x, x), (Zw, -Zw)\\bigr) + h^{\\square}\\bigl((Zx, -Zx), (w, -w)\\bigr) \\\\
&= 2\\bigl(h(x, Zw) + h(Zx, w)\\bigr)
\\end{aligned}
$$

となる。二次式であった等長条件$h(gx, gy) = h(x, y)$が、対角・反対角座標では**固定体$F$上線形の歪エルミート条件**$h(Zx, w) + h(x, Zw) = 0$（$\\forall x, w \\in V$、すなわち$h$に関する随伴$Z^*$を用いて$Z^* = -Z$）へ一気に平らになったのである。逆に$Z^* = -Z$かつ$I - Z \\in \\mathrm{GL}_E(V)$を満たす任意の$Z$から$g := (I + Z)(I - Z)^{-1}$（**ケーリー変換**、Cayley transform）を定めれば、$u_k := (I - Z)^{-1}y_k$（$k = 1, 2$）とおくだけで

$$
\\begin{aligned}
h(gy_1, gy_2) - h(y_1, y_2)
&= h\\bigl((I + Z)u_1, (I + Z)u_2\\bigr) - h\\bigl((I - Z)u_1, (I - Z)u_2\\bigr) \\\\
&= 2\\bigl(h(Zu_1, u_2) + h(u_1, Zu_2)\\bigr) \\\\
&= 0
\\end{aligned}
$$

が直ちに成り立ち、$g \\in \\mathrm{U}(V, h)$が作れる。

既習の$1$次元例$E = \\mathbb{Q}(i)$、$V = E$、$h(x, y) = \\overline{x}y$で手計算してみよう。条件$\\overline{Z} + Z = 0$は$Z = it$（$t \\in \\mathbb{Q}$）と同値であり、

$$
g = \\frac{1 + it}{1 - it} = \\frac{1 - t^2}{1 + t^2} + \\frac{2t}{1 + t^2}i
$$

となって有理単位円$\\mathrm{U}(1)(\\mathbb{Q}) \\setminus \\{-1\\}$の有理点（ピタゴラス数の比）をすべて生成する。実際、$t = \\frac{1}{2}$すなわち$Z = \\frac{i}{2}$を入れると<!--ex:algebraic-automorphic-forms#exr-64-1|第{n}章 問題 {n}.1-->[第64章 問題 64.1](../exercises/ex64.md#exr-64-1)<!--/ex-->および<!--ex:doubling-rallis#exr-76-1|問題 {n}.1-->[問題 76.1](../exercises/ex76.md#exr-76-1)<!--/ex-->に登場した無限位数の元$\\gamma_0 = \\frac{3 + 4i}{5}$が現れ、逆に$\\frac{\\gamma_0 - 1}{\\gamma_0 + 1} = \\frac{-2 + 4i}{8 + 4i} = \\frac{i}{2}$から$t = \\frac{1}{2}$が復元する。

ただ$1$つ除外された$g = -1$では$x_+ = 0$となるため、$V^\\Delta$上の写像のグラフ$x_- = Z x_+$としては表せず「傾きが無限大へ飛んだ」ように見える。しかしこれは$V^\\Delta \\oplus V^{-\\Delta}$という座標軸の選び方に由来する見かけの特異点にすぎない。元の$V \\oplus (-V)$の座標で見れば$\\Gamma_+(-1) = \\{(-y, y) : y \\in V\\} = V^{-\\Delta}$の$\\mathrm{pr}_2$は完全に同型であり、<!--ref:doubling-rallis#sec-76-1|§{n}.1-->[§76.1](#sec-76-1)<!--/ref-->の$H = \\operatorname{diag}(1, -1)$で現れた真の非グラフ極大全等方部分空間$D \\oplus D$（$\\mathrm{pr}_2$自体が退化し、条件\`IsClean\`で消去すべき対象）とはまったく別の現象である。
:::
`,n=`# 第<!--chnum:doubling-rallis-->76<!--/chnum-->章 演習問題

<a id="exr-76-1"></a>
### 問題 76.1（二重化空間における非グラフ極大全等方部分空間の構造と分類｜★★☆）
$(V, h)$をCM体$E/F$上の$n$次元非退化エルミート空間とし、<!--ref:doubling-rallis#def-76-1|第{n}章 §{n}.1 定義 {n}.1-->[第76章 §76.1 定義 76.1](../chapters/ch76-doubling-method-and-rallis-formula.md#def-76-1)<!--/ref-->の二重化エルミート空間$(V^{\\square}, h^{\\square}) = V \\oplus (-V)$を考える。

1. $V^{\\square}$の任意の極大全等方部分空間$L$（<!--ref:doubling-rallis#prop-76-1|命題 {n}.1-->[命題 76.1](../chapters/ch76-doubling-method-and-rallis-formula.md#prop-76-1)<!--/ref--> (2)より$\\dim_E L = n$かつ$L = L^\\perp$）に対し、第$1$成分・第$2$成分への射影を$\\mathrm{pr}_1(x, y) := x$、$\\mathrm{pr}_2(x, y) := y$とおき、核部分空間を

   $$
   \\begin{aligned}
   K_1 &:= \\bigl\\{x \\in V : (x, 0) \\in L\\bigr\\}, \\\\
   K_2 &:= \\bigl\\{y \\in V : (0, y) \\in L\\bigr\\}
   \\end{aligned}
   $$

   と定める。このとき$K_1, K_2$がともに$(V, h)$の全等方部分空間であり、$(V, h)$の直交補空間のもとで$K_1 = \\mathrm{pr}_1(L)^\\perp$、$K_2 = \\mathrm{pr}_2(L)^\\perp$、および次元等式$\\dim_E K_1 = \\dim_E K_2 = n - \\dim_E \\mathrm{pr}_2(L)$が成り立つことを証明せよ。
2. $E = \\mathbb{Q}(i)$、$V = E^2$、$H = \\operatorname{diag}(1, -1)$（$h(x, y) = \\overline{x}_1 y_1 - \\overline{x}_2 y_2$）において、$(V, h)$の$1$次元全等方部分空間全体が、$\\mathrm{U}(1)(\\mathbb{Q}) = \\{u \\in \\mathbb{Q}(i)^\\times : \\overline{u}u = 1\\}$の元で添字付けられた直線$D_u := E(u, 1)^t$に一致することを確かめよ。さらに<!--ex:algebraic-automorphic-forms#exr-64-1|第{n}章 問題 {n}.1-->[第64章 問題 64.1](./ex64.md#exr-64-1)<!--/ex--> (1)を用いて、$V^{\\square}$の極大全等方部分空間のうち等長写像のグラフでないものが$D_{u_1} \\oplus D_{u_2}$（$(u_1, u_2) \\in \\mathrm{U}(1)(\\mathbb{Q})^2$）の形に限られ、しかも無限個存在することを証明せよ。

::: details ヒント
1. $x \\in K_1$に対し$(x, 0) \\in L = L^\\perp$と任意の$(v_1, v_2) \\in L$の$h^{\\square}$-直交性を書き下し、次元定理$\\dim_E L = \\dim_E \\ker(\\mathrm{pr}_2|_L) + \\dim_E \\mathrm{pr}_2(L)$と組み合わせます。
2. 非零の$(z_1, z_2)^t \\in V \\setminus \\{0\\}$に対する等方条件$h((z_1, z_2)^t, (z_1, z_2)^t) = 0$から$z_2 \\ne 0$を導いて$D_u$の形を確定させ、グラフでないなら$K_1 \\ne \\{0\\}$となることと$\\dim_E V = 2$での非退化性・非零形式性から$\\dim_E K_1 = \\dim_E K_2 = 1$を導きます。
:::

::: details 解答
1. **全等方性**：任意の$x, x' \\in K_1$をとると$(x, 0), (x', 0) \\in L$であり、$L$の全等方性から$h(x, x') = h^{\\square}((x, 0), (x', 0)) = 0$となる。同様に任意の$y, y' \\in K_2$で$(0, y), (0, y') \\in L$ゆえ$-h(y, y') = h^{\\square}((0, y), (0, y')) = 0$すなわち$h(y, y') = 0$が成り立つ。したがって$K_1, K_2$はともに$(V, h)$の全等方部分空間である。

   **直交補空間表示と次元等式**：$x \\in V$に対して、

   $$
   \\begin{aligned}
   x \\in K_1
   &\\iff (x, 0) \\in L = L^\\perp \\\\
   &\\iff \\forall (v_1, v_2) \\in L,\\ h^{\\square}\\bigl((v_1, v_2), (x, 0)\\bigr) = 0 \\\\
   &\\iff \\forall v_1 \\in \\mathrm{pr}_1(L),\\ h(v_1, x) = 0 \\\\
   &\\iff x \\in \\mathrm{pr}_1(L)^\\perp
   \\end{aligned}
   $$

   が成り立つため、$K_1 = \\mathrm{pr}_1(L)^\\perp$である。同様に

   $$
   \\begin{aligned}
   y \\in K_2
   &\\iff (0, y) \\in L = L^\\perp \\\\
   &\\iff \\forall (v_1, v_2) \\in L,\\ h^{\\square}\\bigl((v_1, v_2), (0, y)\\bigr) = 0 \\\\
   &\\iff \\forall v_2 \\in \\mathrm{pr}_2(L),\\ -h(v_2, y) = 0 \\\\
   &\\iff y \\in \\mathrm{pr}_2(L)^\\perp
   \\end{aligned}
   $$

   となる。

   ここで$\\mathrm{pr}_1|_L\\colon L \\to V$の核は$\\{0\\} \\oplus K_2 \\cong K_2$であり、$\\mathrm{pr}_2|_L\\colon L \\to V$の核は$K_1 \\oplus \\{0\\} \\cong K_1$である。<!--ref:doubling-rallis#prop-76-1|第{n}章 §{n}.1 命題 {n}.1-->[第76章 §76.1 命題 76.1](../chapters/ch76-doubling-method-and-rallis-formula.md#prop-76-1)<!--/ref--> (2)より$\\dim_E L = n$であるから、線形写像の次元定理を$\\mathrm{pr}_2|_L$に適用すると$\\dim_E K_1 + \\dim_E \\mathrm{pr}_2(L) = n$、すなわち$\\dim_E K_1 = n - \\dim_E \\mathrm{pr}_2(L)$を得る。さらに$K_2 = \\mathrm{pr}_2(L)^\\perp$と$(V, h)$の非退化性から$\\dim_E K_2 = n - \\dim_E \\mathrm{pr}_2(L) = \\dim_E K_1$が従う。

2. **$1$次元全等方部分空間の決定**：$V = \\mathbb{Q}(i)^2$の非零元$z = (z_1, z_2)^t \\ne (0, 0)^t$が等方的であることは$\\overline{z_1}z_1 - \\overline{z_2}z_2 = 0$と同値である。もし$z_2 = 0$なら$z_1 = a + bi$（$a, b \\in \\mathbb{Q}$）について$a^2 + b^2 = \\overline{z_1}z_1 = 0$から$a = b = 0$となり$z = (0, 0)^t$となって反する。ゆえに$z_2 \\ne 0$であり、$u := z_1 / z_2 \\in \\mathbb{Q}(i)^\\times$とおけば$\\overline{u}u = 1$すなわち$u \\in \\mathrm{U}(1)(\\mathbb{Q})$かつ$Ez = E(u, 1)^t = D_u$と一意に表される。逆に任意の$u \\in \\mathrm{U}(1)(\\mathbb{Q})$で$h((u, 1)^t, (u, 1)^t) = \\overline{u}u - 1 = 0$ゆえ$D_u$は$1$次元全等方部分空間を与える。

   **非グラフ極大全等方部分空間の分類**：$L \\subseteq V^{\\square}$を等長写像のグラフでない極大全等方部分空間とする（$\\dim_E L = 2$）。<!--ref:doubling-rallis#prop-76-1|第{n}章 §{n}.1 命題 {n}.1-->[第76章 §76.1 命題 76.1](../chapters/ch76-doubling-method-and-rallis-formula.md#prop-76-1)<!--/ref--> (3)より$\\mathrm{pr}_2|_L\\colon L \\to V$は同型ではなく、$\\dim_E L = \\dim_E V = 2$ゆえ$\\ker(\\mathrm{pr}_2|_L) = K_1 \\oplus \\{0\\} \\ne \\{(0, 0)\\}$、よって$K_1$と$\\ker(\\mathrm{pr}_2|_L)$を同一視すれば$\\dim_E K_1 \\ge 1$である。ところが$(V, h)$は$\\det H = -1 \\ne 0$より非退化であり、さらに$h((1, 0)^t, (1, 0)^t) = 1 \\ne 0$より非零形式であって$V$全体は全等方ではない。したがって(1)の全等方部分空間$K_1$は$\\dim_E K_1 = 1$に限られる。このとき(1)の次元等式より$\\dim_E K_2 = \\dim_E K_1 = 1$となるため、前段からある$u_1, u_2 \\in \\mathrm{U}(1)(\\mathbb{Q})$により$K_1 = D_{u_1}$、$K_2 = D_{u_2}$と表せる。

   定義より$D_{u_1} \\oplus D_{u_2} = (K_1 \\oplus \\{0\\}) + (\\{0\\} \\oplus K_2) \\subseteq L$であり、両辺の$E$-次元はともに$1 + 1 = 2$に等しいから$L = D_{u_1} \\oplus D_{u_2}$が確定する。逆に任意の$(u_1, u_2) \\in \\mathrm{U}(1)(\\mathbb{Q})^2$に対し$D_{u_1} \\oplus D_{u_2}$は$2$次元全等方部分空間であって$((u_1, 1)^t, 0) \\in \\ker(\\mathrm{pr}_2|_{D_{u_1} \\oplus D_{u_2}})$ゆえグラフではない。最後に<!--ex:algebraic-automorphic-forms#exr-64-1|第{n}章 問題 {n}.1-->[第64章 問題 64.1](./ex64.md#exr-64-1)<!--/ex--> (1)で示した通り$\\gamma_0 := \\frac{3 + 4i}{5} \\in \\mathrm{U}(1)(\\mathbb{Q})$は無限位数をもつため、対$(\\gamma_0^a, \\gamma_0^b)$（$a, b \\in \\mathbb{Z}$）は相異なる無限個の非グラフ極大全等方部分空間$D_{\\gamma_0^a} \\oplus D_{\\gamma_0^b}$を与える。$\\blacksquare$
:::

---

<a id="exr-76-2"></a>
### 問題 76.2（非巡回アーベル群での行列式比と非可換群$S_3$における指標対角化の反例｜★★☆）
有限群$G$上の複素数値関数空間$\\mathcal{F}(G) := \\mathbb{C}^G$に平均内積$\\langle f_1, f_2 \\rangle_G := \\frac{1}{\\#G}\\sum_{x \\in G}\\overline{f_1(x)}f_2(x)$と右移動$(R_h f)(x) := f(xh)$を与える。

1. 非巡回アーベル群であるクラインの四元群$G := (\\mathbb{Z}/2\\mathbb{Z})^2 = \\{(0, 0), (1, 0), (0, 1), (1, 1)\\}$上で、$L := 3 R_{(0, 0)} + 2 R_{(1, 0)} + R_{(0, 1)}$および指標$\\xi \\in \\widehat{G}$による捻り作用素$L_\\xi := 3\\xi(0, 0)R_{(0, 0)} + 2\\xi(1, 0)R_{(1, 0)} + \\xi(0, 1)R_{(0, 1)}$を考える。$4$個の指標$\\chi_{\\alpha, \\beta}(x, y) := (-1)^{\\alpha x + \\beta y}$（$\\alpha, \\beta \\in \\{0, 1\\}$）について$L^* L$の固有値をすべて求め、非消滅$3$次元部分空間$\\mathcal{H}_0 := \\operatorname{span}_{\\mathbb{C}}\\{\\chi_{0, 0}, \\chi_{1, 0}, \\chi_{0, 1}\\}$上の無捻りグラム行列式$Z(1) := \\det(L|_{\\mathcal{H}_0}^* L|_{\\mathcal{H}_0})$および各$\\xi \\in \\widehat{G}$での$Z(\\xi)$を決定せよ。また$\\mathcal{H}_1 := \\operatorname{span}_{\\mathbb{C}}\\{\\chi_{0, 0}, \\chi_{0, 1}\\}$に制限したときの比$Z_{\\mathcal{H}_1}(\\xi)/Z_{\\mathcal{H}_1}(1)$も求め、像のグラム行列式が$0$になる捻りと保たれる捻りを比べよ。
2. 位数$6$の非可換な対称群$G := S_3$（積$\\sigma\\tau$は写像の合成$(\\sigma\\tau)(k) := \\sigma(\\tau(k))$）上の畳み込み作用素$L = \\sum_{h \\in S_3} a_h R_h$について、<!--ref:doubling-rallis#thm-76-1|第{n}章 §{n}.2 定理 {n}.1-->[第76章 §76.2 定理 76.1](../chapters/ch76-doubling-method-and-rallis-formula.md#thm-76-1)<!--/ref--> (1)の相対位置展開

   $$
   \\langle L f_1, L f_2 \\rangle_{S_3}
   = \\sum_{g \\in S_3} c_L(g)\\,\\langle f_1, R_g f_2 \\rangle_{S_3}
   \\qquad \\left(c_L(g) = \\sum_{h \\in S_3}\\overline{a_h}\\,a_{hg}\\right)
   $$

   は依然成り立つ。一方、展開前の$2$重和の相対位置$h_1^{-1}h_2$を逆順の$h_2 h_1^{-1}$に取り替えた和

   $$
   \\sum_{h_1, h_2 \\in S_3}\\overline{a_{h_1}}\\,a_{h_2}\\,\\bigl\\langle f_1,\\ R_{h_2 h_1^{-1}}f_2\\bigr\\rangle_{S_3}
   $$

   が$\\langle L f_1, L f_2 \\rangle_{S_3} = \\sum_{h_1, h_2 \\in S_3}\\overline{a_{h_1}}\\,a_{h_2}\\,\\langle f_1, R_{h_1^{-1}h_2}f_2\\rangle_{S_3}$と一致しない反例を与えよ。さらに$S_3$の$1$次元群指標の個数または右移動の非可換性から、$\\{R_h\\}_{h \\in S_3}$を同時対角化する基底が$\\mathcal{F}(S_3)$に存在しないことを証明せよ。

::: details ヒント
1. $\\widehat{a}(\\chi_{\\alpha, \\beta}) = 3 + 2(-1)^\\alpha + (-1)^\\beta$を計算すると$1$つの指標だけで$0$になり、捻り$\\xi = \\chi_{u, v}$は$L_\\xi \\chi_{\\alpha, \\beta} = \\widehat{a}(\\xi\\chi_{\\alpha, \\beta})\\chi_{\\alpha, \\beta}$と指標の添字を平行移動します。
2. 互換$2$つだけの和（$h_1^2 = h_2^2 = e$）では実係数にすると交差項が入れ替わって差が消えてしまうため、非可換な互換$h_1 = (1\\;2),\\ h_2 = (2\\;3)$を用いる場合は複素係数を入れた$L = R_{h_1} + i R_{h_2}$を$f_1 = \\mathbf{1}_{\\{e\\}},\\ f_2 = \\mathbf{1}_{\\{(1\\;2\\;3)\\}}$に試します。後半は同時対角化可能なら全$R_h$が可換になること、または$1$次元指標が交換子$[S_3, S_3]$で$1$になることを用います。
:::

::: details 解答
1. **$L^* L$の固有値と$\\mathcal{H}_0$のグラム行列式**：<!--ref:doubling-rallis#thm-76-1|第{n}章 §{n}.2 定理 {n}.1-->[第76章 §76.2 定理 76.1](../chapters/ch76-doubling-method-and-rallis-formula.md#thm-76-1)<!--/ref--> (2)より、各指標$\\chi_{\\alpha, \\beta}$に対する$L$の固有値は

   $$
   \\widehat{a}(\\chi_{\\alpha, \\beta}) = 3 + 2(-1)^\\alpha + (-1)^\\beta
   $$

   であるから、$4$つの指標での$L$および$L^* L$の固有値$\\lvert\\widehat{a}(\\chi_{\\alpha, \\beta})\\rvert^2$は順に次のようになる。
   - $(\\alpha, \\beta) = (0, 0)$：$\\widehat{a}(\\chi_{0, 0}) = 3 + 2 + 1 = 6$、$\\lvert\\widehat{a}(\\chi_{0, 0})\\rvert^2 = 36$。
   - $(\\alpha, \\beta) = (1, 0)$：$\\widehat{a}(\\chi_{1, 0}) = 3 - 2 + 1 = 2$、$\\lvert\\widehat{a}(\\chi_{1, 0})\\rvert^2 = 4$。
   - $(\\alpha, \\beta) = (0, 1)$：$\\widehat{a}(\\chi_{0, 1}) = 3 + 2 - 1 = 4$、$\\lvert\\widehat{a}(\\chi_{0, 1})\\rvert^2 = 16$。
   - $(\\alpha, \\beta) = (1, 1)$：$\\widehat{a}(\\chi_{1, 1}) = 3 - 2 - 1 = 0$、$\\lvert\\widehat{a}(\\chi_{1, 1})\\rvert^2 = 0$。

   したがって正規直交基底$(\\chi_{0, 0}, \\chi_{1, 0}, \\chi_{0, 1})$が張る$\\mathcal{H}_0$上で$Z(1) = 36 \\cdot 4 \\cdot 16 = 2304$である。次に捻り$\\xi = \\chi_{u, v}$（$u, v \\in \\{0, 1\\}$）を入れると、$L_\\xi$の$\\chi_{\\alpha, \\beta}$上の固有値は$\\sum_h a_h \\xi(h)\\chi_{\\alpha, \\beta}(h) = \\widehat{a}(\\chi_{\\alpha + u, \\beta + v})$（添字の和は$\\bmod\\,2$）となる。よって$(u, v) \\ne (0, 0)$ならば$\\mathcal{H}_0$の$3$点集合$\\{(0, 0), (1, 0), (0, 1)\\}$に$(u, v)$を足した集合は必ず$(1, 1)$を含むため、$\\xi \\ne \\chi_{0, 0}$である限り$Z(\\xi) = 0$となる（$(u, v) = (0, 0)$のときのみ$Z(\\chi_{0, 0}) = 2304$）。

   一方、$2$次元部分空間$\\mathcal{H}_1 = \\operatorname{span}_{\\mathbb{C}}\\{\\chi_{0, 0}, \\chi_{0, 1}\\}$に制限すると、無捻りは$Z_{\\mathcal{H}_1}(1) = 36 \\cdot 16 = 576$となる。ここで$\\xi = \\chi_{0, 1}$のときは$\\{(0, 0), (0, 1)\\}$が$\\{(0, 1), (0, 0)\\}$へ移るため$Z_{\\mathcal{H}_1}(\\chi_{0, 1}) = 16 \\cdot 36 = 576$、比$Z_{\\mathcal{H}_1}(\\chi_{0, 1})/Z_{\\mathcal{H}_1}(1) = 1$と保たれるのに対し、$\\xi = \\chi_{1, 0}$または$\\chi_{1, 1}$のときは移った先が$(1, 1)$を含むため$Z_{\\mathcal{H}_1}(\\xi) = 0$と潰れる。

2. **非可換群での相対位置の向き**：定理 76.1 (1)の証明における変数置換$y = x h_1 \\iff x = y h_1^{-1}$は可換性を一切使わないため、任意の有限群$G$で$\\langle R_{h_1}f_1, R_{h_2}f_2 \\rangle_G = \\langle f_1, R_{h_1^{-1}h_2}f_2 \\rangle_G$が成り立ち、したがって$\\langle L f_1, L f_2 \\rangle_G = \\sum_{g \\in G} c_L(g)\\langle f_1, R_g f_2 \\rangle_G$（$c_L(g) = \\sum_{h \\in G}\\overline{a_h}a_{hg}$）は$S_3$でも成立する。

   これに対し$h_r^{-1}h_s$を逆順の$h_s h_r^{-1}$に換えると破綻する。実際、$h_1 := (1\\;2)$、$h_2 := (2\\;3)$とおき、$L := R_{h_1} + i R_{h_2}$（すなわち$a_{h_1} = 1,\\ a_{h_2} = i$、他の$h \\in S_3$では$a_h = 0$）と$f_1 := \\mathbf{1}_{\\{e\\}}$、$f_2 := \\mathbf{1}_{\\{(1\\;2\\;3)\\}}$（$e = \\operatorname{id}$）をとる。任意の$g \\in S_3$に対して

   $$
   \\langle f_1, R_g f_2 \\rangle_{S_3}
   = \\frac{1}{6}\\overline{f_1(e)}f_2(eg)
   = \\begin{cases} \\dfrac{1}{6} & \\bigl(g = (1\\;2\\;3)\\bigr), \\\\[1.2ex] 0 & \\bigl(g \\ne (1\\;2\\;3)\\bigr) \\end{cases}
   $$

   となる。また$h_1^{-1} = h_1$、$h_2^{-1} = h_2$より、$h_1^{-1}h_1 = h_2^{-1}h_2 = h_1 h_1^{-1} = h_2 h_2^{-1} = e$であり、交差項の積は

   $$
   \\begin{aligned}
   h_1^{-1}h_2 &= (1\\;2)(2\\;3) = (1\\;2\\;3), \\\\
   h_2^{-1}h_1 &= (2\\;3)(1\\;2) = (1\\;3\\;2), \\\\
   h_2 h_1^{-1} &= (2\\;3)(1\\;2) = (1\\;3\\;2), \\\\
   h_1 h_2^{-1} &= (1\\;2)(2\\;3) = (1\\;2\\;3)
   \\end{aligned}
   $$

   と計算される。よって全$4$項のうち対角$2$項は正順・逆順ともに$0$であり、正しい展開による値$\\langle L f_1, L f_2 \\rangle_{S_3}$は

   $$
   \\begin{aligned}
   \\langle L f_1, L f_2 \\rangle_{S_3}
   &= \\sum_{r, s \\in \\{1, 2\\}} \\overline{a_{h_r}}\\,a_{h_s}\\,\\langle f_1, R_{h_r^{-1}h_s} f_2 \\rangle_{S_3} \\\\
   &= \\overline{1}\\cdot i\\cdot \\frac{1}{6} + \\overline{i}\\cdot 1\\cdot 0 \\\\
   &= \\frac{i}{6}
   \\end{aligned}
   $$

   となる一方、$h_r^{-1}h_s$を逆順の$h_s h_r^{-1}$型に換えた和は

   $$
   \\begin{aligned}
   \\sum_{r, s \\in \\{1, 2\\}} \\overline{a_{h_r}}\\,a_{h_s}\\,\\langle f_1, R_{h_s h_r^{-1}} f_2 \\rangle_{S_3}
   &= \\overline{1}\\cdot i\\cdot 0 + \\overline{i}\\cdot 1\\cdot \\frac{1}{6} \\\\
   &= -\\frac{i}{6}
   \\end{aligned}
   $$

   となり、$\\frac{i}{6} \\ne -\\frac{i}{6}$ゆえ一致しない。

   **同時対角化基底の非存在**：もし$\\{R_h\\}_{h \\in S_3}$が$\\mathcal{F}(S_3)$に同時固有基底をもつならば、どの$2$つの作用素$R_{h_1}, R_{h_2}$もその基底のもとで対角行列で表されるため互いに可換（$R_{h_1}R_{h_2} = R_{h_2}R_{h_1}$）でなければならない。ところが$(R_{h_1}R_{h_2}f)(x) = (R_{h_2}f)(xh_1) = f(x h_1 h_2) = (R_{h_1 h_2}f)(x)$であるから、$h_1 = (1\\;2),\\ h_2 = (2\\;3)$に対して

   $$
   (R_{h_1}R_{h_2}\\mathbf{1}_{\\{(1\\;2\\;3)\\}})(e) = \\mathbf{1}_{\\{(1\\;2\\;3)\\}}\\bigl((1\\;2\\;3)\\bigr) = 1
   $$

   となる一方、

   $$
   (R_{h_2}R_{h_1}\\mathbf{1}_{\\{(1\\;2\\;3)\\}})(e) = \\mathbf{1}_{\\{(1\\;2\\;3)\\}}\\bigl((1\\;3\\;2)\\bigr) = 0
   $$

   となって可換でなく矛盾する（さらに$1$次元群指標$\\chi\\colon S_3 \\to \\mathbb{C}^\\times$を数えても、交換子$(1\\;2)(2\\;3)(1\\;2)(2\\;3) = (1\\;3\\;2)$で$\\chi((1\\;3\\;2)) = 1$、互換$\\tau$の$\\tau^2 = e$で$\\chi(\\tau) \\in \\{\\pm 1\\}$ゆえ自明指標と符号指標の$2$個しかなく、$\\dim_{\\mathbb{C}} \\mathcal{F}(S_3) = 6$にまったく届かない）。$\\blacksquare$
:::
`,a={};export{a as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
