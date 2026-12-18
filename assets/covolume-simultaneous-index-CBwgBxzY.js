const $=`# 第<!--chnum:covolume-simultaneous-index-->74<!--/chnum-->章 複素グラム行列式と同時整化指数——体自己同型下の余体積上界と$\\ell$進整化

平面$\\mathbb{R}^2$で同じ長さ$1$をもつ$2$本のベクトル$u = (1, 0)^{\\mathsf{T}}$と$v = (\\cos t, \\sin t)^{\\mathsf{T}}$（$0 < t \\le \\frac{\\pi}{2}$）を考えてみよう。互いの内積を並べた行列$G$とその行列式は

$$
\\begin{aligned}
G &= \\begin{pmatrix} 1 & \\cos t \\\\ \\cos t & 1 \\end{pmatrix}, \\\\
\\det G &= \\sin^2 t
\\end{aligned}
$$

であり、$\\det G$は$u$と$v$が張る平行四辺形の面積$\\sin t$の二乗を表す。

角度が直角のとき（$t = \\frac{\\pi}{2}$）には$\\det G$は最大値$1$をとる一方、$t \\to 0+$で向きが揃うにつれて平行四辺形は潰れ、$\\det G$はいくらでも$0$に近づく。各ベクトルの長さが$1$であるという情報だけでは、体積$\\sqrt{\\det G}$の上界が$1$であることは言えても、体積が$0$へ潰れないという下界は決して出てこないのである。

<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->（定理B；同章では目標空間次元と独立列の本数を$d_T, r_I$と記したが、本章以降では$d_{\\mathrm{T}}, n$と書く）は、少数の平行移動の集合$I$を選べば、目標空間$\\mathcal{H}_0$の中で$n \\ge (1 - 4/b^2)d_{\\mathrm{T}}$本の線形独立列$y = (y_1, \\dots, y_n)$を抜き出せることを保証した。これに対し本章以降で実際に測るのは、制限リフト$\\Theta_1$で終点空間へ送った像$\\Theta_1 y = (\\Theta_1 y_1, \\dots, \\Theta_1 y_n)$のグラム行列式である（送った像$\\Theta_1 y$自身の線形独立性は後の<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->で別途示す必要がある）。しかも、ただ「$\\mathcal{H}_0$内で独立な本数が多い」というだけでは、終点像の長さも座標に現れる分母の大きさも制御されておらず、歪んだ長い列を取れば長さの積はいくらでも大きくなり、さらに上の$\\sin^2 t$の例の通り、たとえ像が一次独立（$\\det G > 0$）であってもそれだけでは体積が$0$近くへ潰れることを防げないのである。

後続の章で目指すのは、一つの埋め込みだけのグラム行列式に個別の下界をつけることではない。$\\mathcal{H}_0$の同じ$n$本の組$y$に対し、「終点像$\\Theta_1 y$の座標を各体自己同型で移したグラム行列式すべてに共通の対数上界」と「各素数$\\ell$ごとにレベル積が$\\ell$と互いに素な$m$重許容捻り$\\xi$にわたる像$\\Theta_\\xi y$の分母払いの対数費用」の$2$つを測る。共通の上界だけを知っても、個々の値が$0$からどれだけ離れるかは分からない。以下で算術的な下界を与えるのもこの$2$つを合わせた量に対してであり、それを解析的な上界と突き合わせて上下から挟む。

本章で行うのは、その$2$つの物差しの定式化までである。まず体積を測る複素グラム行列式とアダマールの不等式（<!--ref:covolume-simultaneous-index#sec-74-1|§{n}.1-->[§74.1](#sec-74-1)<!--/ref-->）、および部分格子の指数と分母払いに現れる二乗の単位（<!--ref:covolume-simultaneous-index#sec-74-2|§{n}.2-->[§74.2](#sec-74-2)<!--/ref-->）を確立する。そのうえで**ルーク・サーナウ**（Luke Sernau）の短縮版形式証明[\`[Ser26]\`](../references/bibliography.md#bib-ser26)に沿って、体自己同型下の余体積上界$c$（<!--ref:covolume-simultaneous-index#sec-74-3|§{n}.3-->[§74.3](#sec-74-3)<!--/ref-->）と同時$\\ell$進整化指数$\\delta$（<!--ref:covolume-simultaneous-index#sec-74-4|§{n}.4-->[§74.4](#sec-74-4)<!--/ref-->）を定義する。これにより、次章<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で**定理A**（**マイケル・ルビンスタイン**［Michael Rubinstein］の短縮版解説v1.5.15[\`[Rub26]\`](../references/bibliography.md#bib-rub26) §12 定理12.1）と結び合わせて短い独立列を選び直す準備を整える。

---

<a id="sec-74-1"></a>
## §74.1 グラム行列式とアダマールの不等式

::: prereq
### 実正定値対称形式と格子の余体積 | <!--ref:lattice-poisson-theta#def-58-1|第{n}章 定義 {n}.1-->[第58章 定義 58.1](./ch58-lattice-poisson-and-theta-series.md#def-58-1)<!--/ref-->・<!--ref:lattice-poisson-theta#prop-58-1|命題 {n}.1-->[命題 58.1](./ch58-lattice-poisson-and-theta-series.md#prop-58-1)<!--/ref-->
実内積空間上のフルランク格子、グラム行列式$\\det G$、および格子の余体積$\\operatorname{vol}(L) = \\sqrt{\\det G}$の基底不変性。

### 正定値エルミート内積・正規直交化と直交射影 | <!--ref:theta-kernels-seesaw#thm-70-1|第{n}章 定理 {n}.1-->[第70章 定理 70.1](./ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref-->・<!--ref:second-moment-preimage#lem-72-1|第{n}章 補題 {n}.1-->[第72章 補題 72.1](./ch72-second-moment-and-preimage-dimension.md#lem-72-1)<!--/ref-->
第$1$変数共役線形・第$2$変数線形の複素エルミート内積、正規直交基底の構成、および直交補空間の直交分解。
:::

<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->では実内積空間$(V, B)$上の格子の余体積を$\\sqrt{\\det G}$と定めたが、保型形式の空間は高次元の複素内積空間である。ここでいきなり座標展開の小行列式和を書く前に、なぜ正方行列ではなく長方形の表現行列と混合グラム行列が要るのかを$2$つの点から確かめておこう。第$1$に、たとえば$\\mathbb{C}^3$内の$2$本のベクトル$v_1 = (1, 0, 0)^{\\mathsf{T}},\\ v_2 = (0, 1, 1)^{\\mathsf{T}}$を正規直交基底で並べると表現行列$M_v = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\\\ 0 & 1 \\end{pmatrix} \\in M_{3, 2}(\\mathbb{C})$は正方でないため単一の行列式がとれない。しかし$2 \\times 2$小行列式をすべて集めると絶対値の二乗和が$1^2 + 1^2 + 0^2 = 2$となり、張る長方形の面積$\\sqrt{2}$の二乗$\\det G(v_1, v_2) = 2$に一致する。第$2$に、後の<!--ref:covolume-simultaneous-index#sec-74-3|§{n}.3-->[§74.3](#sec-74-3)<!--/ref-->で非連続な体自己同型を成分ごとに作用させると、複素共役と自己同型のずれから内積の左右に異なるベクトル組$u, v$が現れるため、一般の混合グラム行列$G(u; v)$が必要になる。これを一般的な設定で定義しよう。

<a id="def-74-1"></a>
> **定義 74.1（グラム行列・混合グラム行列と複素外積ノルム）**
> $N \\in \\mathbb{N}$とし、$(W, \\langle \\cdot, \\cdot \\rangle)$を$N$次元複素エルミート内積空間（第$1$変数共役線形・第$2$変数線形、ノルム$\\lVert w\\rVert := \\sqrt{\\langle w, w\\rangle}$；実内積空間では複素共役を恒等写像とみなす）とする。
>
> 1. **グラム行列と混合グラム行列**
>    任意の$n \\in \\mathbb{N}$と$2$組のベクトル列$u = (u_1, \\dots, u_n) \\in W^n$および$v = (v_1, \\dots, v_n) \\in W^n$に対し、$n \\times n$の**混合グラム行列**（mixed Gram matrix）を
>
>    $$
>    G(u; v) := \\bigl(\\langle u_i, v_j\\rangle\\bigr)_{1 \\le i, j \\le n} \\in M_n(\\mathbb{C})
>    $$
>
>    と定める。とくに$u = v$のときのエルミート行列$G(v) = G(v_1, \\dots, v_n) := G(v; v)$を$v$の**グラム行列**（Gram matrix）という。
>
> 2. **正規直交基底による外積座標**
>    $W$の正規直交基底$\\mathcal{E} = (e_1, \\dots, e_N)$を$1$つとる。$v = (v_1, \\dots, v_n) \\in W^n$を$v_j = \\sum_{a=1}^N m_{aj} e_a$（$1 \\le j \\le n$）と表した表現行列を$M_v := (m_{aj}) \\in M_{N, n}(\\mathbb{C})$とする。
>    厳密増加添字組の集合$\\mathcal{I}_{n, N} := \\{J = (a_1, \\dots, a_n) \\in \\mathbb{Z}^n : 1 \\le a_1 < \\cdots < a_n \\le N\\}$（$n > N$では空集合）の各$J \\in \\mathcal{I}_{n, N}$に対し、$M_v$の第$a_1, \\dots, a_n$行を取り出した$n \\times n$小行列を$M_{v, J}$と記す。列ベクトル$\\mathbf{w}_{\\mathcal{E}}(v) := (\\det M_{v, J})_{J \\in \\mathcal{I}_{n, N}} \\in \\mathbb{C}^{\\binom{N}{n}}$（$n > N$では零ベクトル）の標準エルミートノルム二乗を
>
>    $$
>    \\lVert v_1 \\wedge \\cdots \\wedge v_n\\rVert_{\\mathcal{E}}^2
>    := \\sum_{J \\in \\mathcal{I}_{n, N}} \\lvert\\det M_{v, J}\\rvert^2
>    $$
>
>    と定める（これが$\\mathcal{E}$に依らないことは直後の定理 74.1で示す）。

ここで複素内積空間と実内積空間における列の変換則と体積の違いを確認しよう。第$1$に、変換行列$U \\in M_n(\\mathbb{C})$による列の組み替え$v_j' = \\sum_{k=1}^n U_{kj} v_k$を施すと、半双線形性から$G(v') = U^* G(v) U$（$U^* := {}^t\\overline{U}$）が成り立つ。したがって行列式は

$$
\\det G(v') = \\lvert\\det U\\rvert^2 \\det G(v)
$$

と変わる（実内積空間で$U \\in M_n(\\mathbb{R})$のときは$G(v') = U^{\\mathsf{T}} G(v) U$、$\\det G(v') = (\\det U)^2 \\det G(v)$である）。

第$2$に、$W = \\mathbb{C}$（$\\langle x, y\\rangle = \\overline{x}y$）で$n = 1$本の非零ベクトル$v_1 = z \\in \\mathbb{C} \\setminus \\{0\\}$をとると、複素グラム行列式は$\\det G(v_1) = \\lvert z\\rvert^2 > 0$に等しい。一方、同じ$\\mathbb{C}$を実内積空間$\\mathbb{R}^2$（実内積$\\operatorname{Re}(\\overline{x}y)$）とみなすと、$z$と$iz$が直交して$\\mathbb{Z}[i]z = \\mathbb{Z}z \\oplus \\mathbb{Z}(iz)$の実$2$次元平行四辺形を張り、底辺と高さがともに$\\lvert z\\rvert$ゆえ面積は$\\lvert z\\rvert^2$、その二乗は$\\lvert z\\rvert^4 = \\bigl(\\det G(v_1)\\bigr)^2$になる。したがって$\\det G(v_1, \\dots, v_n)$は複素空間における外積ノルムの二乗であり、実空間へ忘却した余体積の二乗とは一般には異なる<!--mn:mn-74-1-->。

::: margin mn-74-1 | 複素外積ノルムと実余体積の区別 | 実空間へ忘却した余体積の二乗とは一般には異なる
複素線形独立な$v_1, \\dots, v_n$に対し、実内積$\\operatorname{Re}\\langle \\cdot, \\cdot\\rangle$を入れた実空間で実$2n$次元の平行多面体を張るのは、$v_1, \\dots, v_n$と$iv_1, \\dots, iv_n$を合わせた計$2n$本のベクトルです。複素グラム行列式$\\det G(v_1, \\dots, v_n)$が測るのはその実$2n$次元体積の二乗ではなく、列の$\\mathbb{C}$-線形な組み替え$U \\in M_n(\\mathbb{C})$で$\\lvert\\det U\\rvert^2$倍される複素外積ノルムの二乗です。両者を混同すると指数が$2$倍にずれてしまいます。
:::

次の定理で、複素外積ノルム、外積版コーシー＝シュワルツ型不等式、およびアダマールの不等式を証明する。

<a id="thm-74-1"></a>
> **定理 74.1（小行列式展開・外積版コーシー＝シュワルツとアダマールの不等式）**
> $(W, \\langle \\cdot, \\cdot\\rangle)$を$N$次元複素エルミート内積空間とし、$n \\in \\mathbb{N}$、$u, v \\in W^n$とする。
>
> 1. **小行列式展開と基底不変性**
>    $W$の任意の正規直交基底$\\mathcal{E}$に関する表現行列$M_u, M_v \\in M_{N, n}(\\mathbb{C})$に対し、$G(u; v) = M_u^* M_v$が成り立ち、
>
>    $$
>    \\begin{aligned}
>    \\det G(u; v)
>    &= \\sum_{J \\in \\mathcal{I}_{n, N}} \\overline{\\det M_{u, J}}\\,\\det M_{v, J} \\\\
>    &= \\langle \\mathbf{w}_{\\mathcal{E}}(u), \\mathbf{w}_{\\mathcal{E}}(v)\\rangle
>    \\end{aligned}
>    $$
>
>    が成立する（$n > N$では右辺の空和は$0$）。とくに
>
>    $$
>    \\begin{aligned}
>    \\det G(v_1, \\dots, v_n)
>    &= \\sum_{J \\in \\mathcal{I}_{n, N}} \\lvert\\det M_{v, J}\\rvert^2 \\\\
>    &= \\lVert v_1 \\wedge \\cdots \\wedge v_n\\rVert^2 \\ge 0
>    \\end{aligned} \\tag{74.1}
>    $$
>
>    は$\\mathcal{E}$に依らず非負実数となる。実内積空間で$n = N$ならば$\\det G(v_1, \\dots, v_N) = \\lvert\\det M_v\\rvert^2$である。
>
> 2. **外積版コーシー＝シュワルツの不等式**
>    任意の$u, v \\in W^n$に対して次が成り立つ：
>
>    $$
>    \\bigl\\lvert\\det G(u; v)\\bigr\\rvert^2 \\le \\det G(u_1, \\dots, u_n)\\,\\det G(v_1, \\dots, v_n). \\tag{74.2}
>    $$
>
> 3. **線形従属判定とアダマールの不等式**
>    $\\det G(v_1, \\dots, v_n) = 0$となるのは、$v_1, \\dots, v_n$が$\\mathbb{C}$上線形従属のときかつそのときに限る。また常に**アダマールの不等式**（Hadamard's inequality）
>
>    $$
>    \\det G(v_1, \\dots, v_n) \\le \\prod_{j=1}^n \\lVert v_j\\rVert^2 \\tag{74.3}
>    $$
>
>    が成り立つ。等号が成立するための必要十分条件は、「ある$j$で$v_j = 0$であるか、または$v_1, \\dots, v_n$が対ごとに直交する（すべての$i \\ne j$で$\\langle v_i, v_j\\rangle = 0$）」ことである。

**証明.**
**(1)**
正規直交基底$\\mathcal{E} = (e_1, \\dots, e_N)$で$u_i = \\sum_{a=1}^N (M_u)_{ai} e_a$、$v_j = \\sum_{b=1}^N (M_v)_{bj} e_b$と展開し、$\\langle e_a, e_b\\rangle = \\delta_{ab}$を使うと、

$$
\\langle u_i, v_j\\rangle = \\sum_{a=1}^N \\overline{(M_u)_{ai}}(M_v)_{aj} = (M_u^* M_v)_{ij}
$$

より$G(u; v) = M_u^* M_v$を得る。$n$次対称群$S_n$と行列式のライプニッツ展開を用い、添字列を$\\mathbf{a} = (a_1, \\dots, a_n) \\in \\{1, \\dots, N\\}^n$と書くと、

$$
\\begin{aligned}
\\det(M_u^* M_v)
&= \\sum_{\\pi \\in S_n} \\operatorname{sgn}(\\pi)\\prod_{j=1}^n \\left(\\sum_{a_j=1}^N \\overline{(M_u)_{a_j j}}(M_v)_{a_j \\pi(j)}\\right) \\\\
&= \\sum_{\\mathbf{a} \\in \\{1, \\dots, N\\}^n} \\left(\\prod_{j=1}^n \\overline{(M_u)_{a_j j}}\\right)\\sum_{\\pi \\in S_n}\\operatorname{sgn}(\\pi)\\prod_{j=1}^n (M_v)_{a_j \\pi(j)}
\\end{aligned}
$$

と展開できる。内側の$\\pi$の和は、$a_1, \\dots, a_n$を行添字に並べた$n \\times n$行列$(M_v)_{(a_1, \\dots, a_n)}$の行列式に等しい。同じ行添字$a_i = a_k$（$i \\ne k$）が重複する組では行列式が$0$になるため、とくに$n > N$では鳩の巣原理により全項が消えて$\\det(M_u^* M_v) = 0$となる。

$n \\le N$のとき、互いに相異なる$n$個組$(a_1, \\dots, a_n)$は厳密増加組$J = (c_1 < \\cdots < c_n) \\in \\mathcal{I}_{n, N}$と置換$\\tau \\in S_n$により$(a_1, \\dots, a_n) = (c_{\\tau(1)}, \\dots, c_{\\tau(n)})$と一意に書け、行の置換から$\\det (M_v)_{(c_{\\tau(1)}, \\dots, c_{\\tau(n)})} = \\operatorname{sgn}(\\tau)\\det M_{v, J}$となる。したがって和を$J \\in \\mathcal{I}_{n, N}$でまとめれば、

$$
\\begin{aligned}
\\det(M_u^* M_v)
&= \\sum_{J \\in \\mathcal{I}_{n, N}} \\left(\\sum_{\\tau \\in S_n} \\operatorname{sgn}(\\tau)\\prod_{j=1}^n \\overline{(M_u)_{c_{\\tau(j)} j}}\\right)\\det M_{v, J} \\\\
&= \\sum_{J \\in \\mathcal{I}_{n, N}} \\overline{\\det M_{u, J}}\\,\\det M_{v, J}
\\end{aligned}
$$

を得る。右辺は$\\mathbb{C}^{\\binom{N}{n}}$の標準エルミート内積$\\langle \\mathbf{w}_{\\mathcal{E}}(u), \\mathbf{w}_{\\mathcal{E}}(v)\\rangle$であり、$u = v$とおけば式(74.1)および基底不変性（左辺の$\\det G(v)$が$\\mathcal{E}$に依らないこと）が直ちに従う。実内積空間で$n = N$なら$\\mathcal{I}_{N, N} = \\{(1, \\dots, N)\\}$の$1$元のみゆえ$\\lvert\\det M_v\\rvert^2$に一致する。

**(2)**
$m := \\binom{N}{n}$（$n > N$なら$m = 0$で両辺$0$）とおき、$\\mathbb{C}^m$の標準内積における$2$つのベクトル$x := \\mathbf{w}_{\\mathcal{E}}(u),\\ y := \\mathbf{w}_{\\mathcal{E}}(v)$にコーシー＝シュワルツの不等式を適用する。実際、$y = 0$なら両辺$0$、$y \\ne 0$なら$t := \\frac{\\langle y, x\\rangle}{\\lVert y\\rVert^2}$を代入した非負式

$$
0 \\le \\lVert x - ty\\rVert^2 = \\lVert x\\rVert^2 - \\frac{\\lvert\\langle x, y\\rangle\\rvert^2}{\\lVert y\\rVert^2}
$$

より$\\lvert\\langle x, y\\rangle\\rvert^2 \\le \\lVert x\\rVert^2 \\lVert y\\rVert^2$を得る。ここへ(1)の等式を代入すれば不等式(74.2)が成り立つ。

**(3)**
まず線形従属判定を示す。もし$\\sum_{j=1}^n c_j v_j = 0$となる非零係数$\\mathbf{c} = (c_1, \\dots, c_n)^{\\mathsf{T}} \\in \\mathbb{C}^n \\setminus \\{\\mathbf{0}\\}$があれば、全$1 \\le i \\le n$で$(G(v)\\mathbf{c})_i = \\langle v_i, \\sum_{j=1}^n c_j v_j\\rangle = 0$ゆえ$\\det G(v) = 0$である。逆に$\\det G(v) = 0$なら$G(v)\\mathbf{c} = \\mathbf{0}$を満たす$\\mathbf{c} \\ne \\mathbf{0}$が存在し、$w := \\sum_{j=1}^n c_j v_j$に対して$\\lVert w\\rVert^2 = \\mathbf{c}^* G(v)\\mathbf{c} = 0$、正定値性より$w = 0$となって$v_1, \\dots, v_n$は線形従属である。

次に不等式(74.3)と等号条件を示す。$v_1, \\dots, v_n$が線形従属ならば、左辺は$0$で右辺は非負ゆえ(74.3)が成り立つ。このとき等号が成り立つのは右辺も$0$になるとき、すなわちある$j$で$v_j = 0$のときかつそのときに限る（対ごとに直交する非零ベクトル列は線形独立ゆえ等号条件と整合する）。

残る$v_1, \\dots, v_n$が線形独立の場合（全$v_j \\ne 0$）には、グラム行列式$\\det G(v_1, \\dots, v_n)$を各列の直交成分の長さの積へほどくのが転換点となる。そこで<!--ref:theta-kernels-seesaw#thm-70-1|第{n}章 定理 {n}.1-->[第70章 定理 70.1](./ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref--> (3)の証明と同様に、$V_n := \\operatorname{span}_{\\mathbb{C}}(v_1, \\dots, v_n)$の正規直交基底$(q_1, \\dots, q_n)$をグラム＝シュミット直交化で構成する。$V_0 := \\{0\\}$、$V_{j-1} := \\operatorname{span}_{\\mathbb{C}}(v_1, \\dots, v_{j-1})$とおき、$q_1 := \\frac{v_1}{\\lVert v_1\\rVert}$から順に、直交射影$p_{j-1} := \\sum_{i=1}^{j-1} \\langle q_i, v_j\\rangle q_i \\in V_{j-1}$と直交成分$v_j^\\perp := v_j - p_{j-1} \\ne 0$を定め、$q_j := \\frac{v_j^\\perp}{\\lVert v_j^\\perp\\rVert}$とおく。

さらに<!--ref:second-moment-preimage#lem-72-1|第{n}章 補題 {n}.1-->[第72章 補題 72.1](./ch72-second-moment-and-preimage-dimension.md#lem-72-1)<!--/ref--> (3)により直交補空間$V_n^\\perp$の正規直交基底$(q_{n+1}, \\dots, q_N)$を補えば、最初の$n$個が$q_1, \\dots, q_n$である$W$全体の正規直交基底$\\mathcal{E} = (q_1, \\dots, q_N)$が得られる。$\\mathcal{E}$で表現すると$v_j$は$q_1, \\dots, q_j$のみで表されるため、表現行列$M_v$は最初の$n$行が対角成分$r_{jj} = \\lVert v_j^\\perp\\rVert > 0$の上三角行列$R$、残りの$N - n$行が零になる。よって(1)で$J = (1, \\dots, n)$だけが残り、

$$
\\det G(v_1, \\dots, v_n) = \\lvert\\det R\\rvert^2 = \\prod_{j=1}^n \\lVert v_j^\\perp\\rVert^2
$$

を得る。さらに各$j$で$p_{j-1} \\in V_{j-1}$と$v_j^\\perp \\perp V_{j-1}$が直交するから、ピタゴラスの定理より

$$
\\lVert v_j\\rVert^2 = \\lVert p_{j-1}\\rVert^2 + \\lVert v_j^\\perp\\rVert^2 \\ge \\lVert v_j^\\perp\\rVert^2 > 0
$$

が成り立つ。全$j$について掛け合わせればアダマールの不等式(74.3)が従う。また等号が成立するための必要十分条件は、すべての$j$で$\\lVert p_{j-1}\\rVert^2 = 0$すなわち$p_{j-1} = 0$となること、言い換えれば各$v_j = v_j^\\perp$が前の$v_1, \\dots, v_{j-1}$すべてと直交することである。これは$v_1, \\dots, v_n$が対ごとに直交することと同値である。$\\blacksquare$

ここで歴史的背景に触れておこう。**ジャック・アダマール**（Jacques Hadamard）が1893年に発表した整関数論文[\`[Had1893]\`](../references/bibliography.md#bib-had1893)（<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）とは別の1893年論文[\`[HadDet93]\`](../references/bibliography.md#bib-haddet93) §§1–3では、各成分が$\\lvert a_{ij}\\rvert \\le 1$を満たす$n$次複素正方行列$A = (a_{ij}) \\in M_n(\\mathbb{C})$に対し、$\\lvert\\det A\\rvert$の最大値がいくらになるかという問題が論じられた。定理 74.1 (1), (3)を$A$の列ベクトル$v_1, \\dots, v_n \\in \\mathbb{C}^n$へ当てはめれば、各列で$\\lVert v_j\\rVert^2 = \\sum_{i=1}^n \\lvert a_{ij}\\rvert^2 \\le n$であるから、直ちに

$$
\\lvert\\det A\\rvert = \\sqrt{\\det G(v_1, \\dots, v_n)} \\le \\prod_{j=1}^n \\lVert v_j\\rVert \\le n^{n/2}
$$

が導かれる。

複素数成分を許せば、この最大値$n^{n/2}$は任意の次数$n \\in \\mathbb{N}$で実際に達成される。$0 \\le j, k \\le n - 1$で添字づけた行列$A = (A_{jk})$を$A_{jk} := e(jk/n)$で定めると、すべての成分で$\\lvert A_{jk}\\rvert = 1$ゆえ各列$v_k$は$\\lVert v_k\\rVert^2 = n$を満たす。相異なる列$0 \\le k \\ne l \\le n - 1$に対して$\\zeta := e\\bigl((l - k)/n\\bigr)$とおくと$0 < \\lvert l - k\\rvert < n$より$\\zeta \\ne 1$かつ$\\zeta^n = 1$であるから、

$$
\\begin{aligned}
\\langle v_k, v_l\\rangle
&= \\sum_{j=0}^{n-1} \\overline{e(jk/n)}\\,e(jl/n) \\\\
&= \\sum_{j=0}^{n-1} \\zeta^j = \\frac{1 - \\zeta^n}{1 - \\zeta} = 0
\\end{aligned}
$$

となり、全列が対ごとに直交して定理 74.1 (3)から$\\lvert\\det A\\rvert = n^{n/2}$が成り立つ。

さらに$n = 2, 3$で実数成分と複素数成分の違いを手計算で確かめよう。$n = 2$では実数成分だけで$\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$の列が直交し、$\\lvert\\det\\rvert = 2 = 2^{2/2}$を達成する。

これに対し$n = 3$の実数行列$A = (a_{ij}) \\in M_3(\\mathbb{R})$（$\\lvert a_{ij}\\rvert \\le 1$）が上界$3^{3/2} = 3\\sqrt{3}$を達成するには、不等式鎖$\\lvert\\det A\\rvert \\le \\prod_{j=1}^3 \\lVert v_j\\rVert \\le 3^{3/2}$の双方で等号が成り立つ必要がある。とくに各列の二乗ノルムの上界$\\sum_{i=1}^3 a_{ij}^2 \\le 3$でも等号が必要となるため、全成分が$a_{ij} = \\pm 1$でなければならない。ところが$\\pm 1$のみからなる$2$本の列の内積は$3$つの$\\pm 1$の和ゆえ必ず奇数になり$0$になれないため、実数成分の$3$次行列は上界$3\\sqrt{3}$には届かない。

一方、複素数成分を許して$1$の原始$3$乗根$\\omega := e(1/3)$を用いた$A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & \\omega & \\omega^2 \\\\ 1 & \\omega^2 & \\omega \\end{pmatrix}$をとると、列同士の内積が$1 + \\omega + \\omega^2 = 0$で直交する。行列式そのものは$\\det A = 3(\\omega^2 - \\omega) = -3\\sqrt{3}\\,i$であり、絶対値$\\lvert\\det A\\rvert = 3\\sqrt{3} = 3^{3/2}$が達成される。

---

<a id="sec-74-2"></a>
## §74.2 部分格子の指数と整化

::: prereq
### 整数の除法の原理とベズーの補題 | <!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->
<!--ref:arithmetic-abel#lem-2-1|補題 {n}.1-->[補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->の証明冒頭で示された任意の整数$a \\in \\mathbb{Z}$と自然数$d \\in \\mathbb{N}$に対する商・余り表示$a = qd + r$（$q, r \\in \\mathbb{Z},\\ 0 \\le r < d$）、および最大公約数のベズー表示。

### エルミート格子の$\\mathbb{Z}$-自由性と自由アーベル群の部分群 | <!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->・<!--ref:hermitian-lattices#thm-62-1|第{n}章 定理 {n}.1-->[第62章 定理 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#thm-62-1)<!--/ref-->
総正定値エルミート空間内の$\\mathcal{O}_E$-格子が有限階数の自由$\\mathbb{Z}$-加群$\\bigoplus_{a=1}^r \\mathbb{Z} u_a$をなすこと、および階数$r$の自由$\\mathbb{Z}$-加群の部分群が階数$k \\le r$の自由$\\mathbb{Z}$-加群になる性質。

### グラム行列と列の変換 | <!--ref:covolume-simultaneous-index#thm-74-1|§{n}.1 定理 {n}.1-->[§74.1 定理 74.1](#thm-74-1)<!--/ref-->
表現行列とグラム行列の関係および行列式の変換則。
:::

自由$\\mathbb{Z}$-加群（格子）$L$の中に同じ階数の部分格子$L' \\subseteq L$があるとき、指数$[L : L']$は基底変換行列の行列式で与えられる。逆に分母をもつベクトル組に整数行列を掛けて格子へ収める整化では、必要な行列式の大きさの下界が決まる。<!--ref:prime-ideal-factorization#thm-53-2|第{n}章 定理 {n}.2-->[第53章 定理 53.2](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (2)の証明では表現行列の行を整数基本変形して指数を保ったが、今度は基底の取り替えにあたる列を整数基本変形して部分格子$L'$そのものを保ったまま指数公式を証明しよう。

<a id="prop-74-1"></a>
> **命題 74.1（同階数部分格子の指数とグラム行列式）**
> $n \\in \\mathbb{N}$とし、$L = \\bigoplus_{i=1}^n \\mathbb{Z}b_i$を階数$n$の自由$\\mathbb{Z}$-加群、$L' = \\bigoplus_{j=1}^n \\mathbb{Z}b_j'$を$L' \\subseteq L$なる同階数の部分格子とする。基底の変換関係を$b_j' = \\sum_{i=1}^n U_{ij} b_i$（$U = (U_{ij}) \\in M_n(\\mathbb{Z})$、$\\det U \\ne 0$）と表すとき、次が成り立つ。
>
> 1. **列基本変形による上三角化と指数公式**
>    ある可逆整数行列$P \\in \\mathrm{GL}_n(\\mathbb{Z})$が存在して、積$T := UP \\in M_n(\\mathbb{Z})$は対角成分$d_1, \\dots, d_n \\in \\mathbb{N}$がすべて正である上三角行列になる。さらに集合$\\mathcal{R} := \\bigl\\{\\sum_{i=1}^n r_i b_i : r_i \\in \\mathbb{Z},\\ 0 \\le r_i < d_i\\bigr\\}$は剰余群$L/L'$の完全代表系を与え、
>
>    $$
>    [L : L'] = \\prod_{i=1}^n d_i = \\lvert\\det U\\rvert \\in \\mathbb{N}
>    $$
>
>    が成り立つ。
>
> 2. **実格子と複素格子の対比**
>    とくに$L$が実内積空間上の格子であるとき$\\det G(b_1', \\dots, b_n') = [L : L']^2 \\det G(b_1, \\dots, b_n)$が成り立つ。一方、複素内積空間上で複素係数の変換$v_j' = \\sum_{k=1}^n U_{kj} v_k$（$U \\in M_n(\\mathbb{C})$）を施した場合は$\\det G(v') = \\lvert\\det U\\rvert^2 \\det G(v)$である。

**証明.**
**(1)**
まず$U \\in M_n(\\mathbb{Z})$（$\\det U \\ne 0$）に対し、列に関する$3$種類の整数基本変形——(a) $2$列の交換、(b) ある列の$-1$倍、(c) 第$k$列に第$j$列（$j \\ne k$）の整数倍を加える操作——はそれぞれ行列式$\\pm 1$の整数行列を右から掛ける操作に対応し、いずれも$L'$（$U$の列が生成する$\\mathbb{Z}$-部分加群）と$\\lvert\\det U\\rvert$を不変に保つ。

$n$に関する帰納法で、このような列操作の合成$P \\in \\mathrm{GL}_n(\\mathbb{Z})$により$T = UP$を対角成分が正の上三角行列にできることを示す。$n = 1$では$U = (u_{11})$（$u_{11} \\ne 0$）に対し、$u_{11} > 0$なら$P = (1)$、$u_{11} < 0$なら$P = (-1)$で成り立つ。

$n \\ge 2$とする。$U$に列基本変形を有限回施して得られる任意の行列$U' = (u'_{ij}) \\in M_n(\\mathbb{Z})$も$\\det U' = \\pm\\det U \\ne 0$を満たすため、第$n$行（最下行）に少なくとも$1$つ非零成分をもつ。したがって最下行の非零成分の絶対値の最小値

$$
m(U') := \\min\\bigl\\{\\lvert u'_{nj}\\rvert : 1 \\le j \\le n,\\ u'_{nj} \\ne 0\\bigr\\} \\in \\mathbb{N}
$$

が正整数として定まる。

基本変形(a), (b)で$m(U')$を与える列を右端の第$n$列へ移し、符号を正にして$u'_{nn} = m(U') > 0$とおく。残りの各列$1 \\le j \\le n - 1$について、<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](./ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->の証明冒頭の除法の原理により$u'_{nj} = q_j u'_{nn} + r_j$（$q_j, r_j \\in \\mathbb{Z},\\ 0 \\le r_j < u'_{nn}$）と書き、基本変形(c)で第$j$列から第$n$列の$q_j$倍を引くと、最下行は$(r_1, \\dots, r_{n-1}, u'_{nn})$になる。

もしある$j$で余り$0 < r_j < u'_{nn}$が残れば、得られた行列$U''$では最下行の最小正成分が$1 \\le m(U'') = \\min_{r_j > 0} r_j < u'_{nn} = m(U')$と真に減少する。そこで再び新しい最小正成分を与える列を右端の第$n$列へ移し、同様の除算操作を繰り返す。正整数値$m(\\cdot)$の狭義減少は有限回（高々$m(U)$回）で必ず止まるから、有限回の列基本変形の後にすべての余りが$r_1 = \\cdots = r_{n-1} = 0$となって停止し、最下行が$(0, \\dots, 0, d_n)$（$d_n \\in \\mathbb{N}$）に揃う。

このとき最下行で余因子展開すれば、左上$(n - 1) \\times (n - 1)$小行列$U_1 \\in M_{n-1}(\\mathbb{Z})$について$d_n \\det U_1 = \\pm\\det U \\ne 0$となるため$\\det U_1 \\ne 0$である。帰納法の仮定により左側の$n - 1$列だけへの列操作$P_1 \\in \\mathrm{GL}_{n-1}(\\mathbb{Z})$（最下行$(0, \\dots, 0, d_n)$を動かさない）で$U_1 P_1$も対角成分$d_1, \\dots, d_{n-1} \\in \\mathbb{N}$の上三角行列へ移せる。以上より所望の$P \\in \\mathrm{GL}_n(\\mathbb{Z})$と上三角行列$T = UP = (t_{ij})$（$t_{ii} = d_i \\in \\mathbb{N},\\ i > j \\implies t_{ij} = 0$）が得られる。

$T$の第$1, \\dots, n$列が定める新しい$L'$の$\\mathbb{Z}$-基底を$(t_1, \\dots, t_n)$（$t_j = \\sum_{i=1}^j t_{ij} b_i$）と書く。任意の$x = \\sum_{i=1}^n x_i b_i \\in L$から$\\mathcal{R}$の代表元を$1$つ取り出せることを示そう。まず第$n$成分を$x_n = q_n d_n + r_n$（$0 \\le r_n < d_n$）と割って$x - q_n t_n$を作ると、第$n$成分が$r_n$になる。

次に$i = n - 1$から$1$まで降順に、残りの第$i$成分を$d_i$で割った商$q_i \\in \\mathbb{Z}$を用いて$q_i t_i$を引いていく。$t_i$は$b_1, \\dots, b_i$の線形結合ゆえすでに確定した第$i + 1, \\dots, n$成分を変えず、第$i$成分だけを$0 \\le r_i < d_i$に収める。したがって$x - \\sum_{i=1}^n q_i t_i \\in \\mathcal{R}$、すなわち$x \\in \\mathcal{R} + L'$である。

一意性を確かめるため、$r = \\sum_{i=1}^n r_i b_i,\\ r' = \\sum_{i=1}^n r_i' b_i \\in \\mathcal{R}$について$r - r' \\in L'$と仮定する。整数係数$c_1, \\dots, c_n \\in \\mathbb{Z}$で$r - r' = \\sum_{j=1}^n c_j t_j$と書けるから、第$n$成分から順に降順に比較すると、$r_n - r_n' = c_n d_n$と$\\lvert r_n - r_n'\\rvert < d_n$から$c_n = 0$・$r_n = r_n'$が強制される。以下同様に$i = n - 1, \\dots, 1$で順に$c_i = 0$かつ$r_i = r_i'$が従い、$r = r'$を得る。よって$\\mathcal{R}$は$L/L'$の完全代表系であり、

$$
\\begin{aligned}
[L : L'] &= \\#\\mathcal{R} = \\prod_{i=1}^n d_i \\\\
&= \\det T = \\lvert\\det U\\rvert \\lvert\\det P\\rvert = \\lvert\\det U\\rvert
\\end{aligned}
$$

が成立する。

**(2)**
実内積空間では$b_j' = \\sum_{i=1}^n U_{ij} b_i$のグラム行列が$G(b') = U^{\\mathsf{T}} G(b) U$ゆえ$\\det G(b') = (\\det U)^2 \\det G(b) = [L : L']^2 \\det G(b)$となる。複素空間では$G(v') = U^* G(v) U$より$\\det G(v') = \\lvert\\det U\\rvert^2 \\det G(v)$である。$\\blacksquare$

小例$U = \\begin{pmatrix} 2 & 1 \\\\ 4 & 5 \\end{pmatrix}$（$\\det U = 6$）で命題 74.1を確かめよう。最下行$(4, 5)$の最小正成分$4$が第$1$列にあるため、まず$C_2 \\leftarrow C_2 - C_1$を施すと$\\begin{pmatrix} 2 & -1 \\\\ 4 & 1 \\end{pmatrix}$となり、続いて$C_1 \\leftarrow C_1 - 4 C_2$で上三角行列$T = \\begin{pmatrix} 6 & -1 \\\\ 0 & 1 \\end{pmatrix}$（$d_1 = 6,\\ d_2 = 1$）に達する。対応する変換行列は

$$
P = \\begin{pmatrix} 1 & -1 \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ -4 & 1 \\end{pmatrix} = \\begin{pmatrix} 5 & -1 \\\\ -4 & 1 \\end{pmatrix}
$$

（$\\det P = 1$）であり、$UP = T$が成り立つ。代表系は$0 \\le r_2 < d_2 = 1$より$r_2 = 0$に限られ、$\\mathcal{R} = \\{r_1 b_1 : r_1 \\in \\mathbb{Z},\\ 0 \\le r_1 \\le 5\\}$のちょうど$6 = \\lvert\\det U\\rvert$個になる。

命題 74.1は単一の部分格子の指数$[L : L']$を扱った。逆に、$\\mathbb{Q}$上線形独立な有理ベクトル組$y_1, \\dots, y_n \\in \\mathbb{Q}^n$をとり、その座標を行に並べた行列$Y \\in M_n(\\mathbb{Q})$（よって$\\det Y \\ne 0$）に、$u \\in M_n(\\mathbb{Z})$かつ$\\det u \\ne 0$なる整数行列を左から掛けて$u Y \\in M_n(\\mathbb{Z})$と整化する場合には、$\\det(u Y) = (\\det u)(\\det Y)$が非零整数ゆえ$\\lvert\\det(u Y)\\rvert \\ge 1$となり、$\\lvert\\det u\\rvert \\ge \\lvert\\det Y\\rvert^{-1}$という下界が現れる。

ここで、命題 74.1 (2)に現れた**指数の二乗**と、続く$2$つの対数尺度$c, \\delta$の単位の違いを具体的な$2$本の組$y = (y_1, y_2)$で確かめておこう。標準エルミート内積を入れた$\\mathbb{C}^2$で$y_1 = (\\frac{1}{2}, 0)^{\\mathsf{T}},\\ y_2 = (0, \\frac{1}{3})^{\\mathsf{T}}$をとると、グラム行列式は$\\det G(y) = \\frac{1}{36}$で、その対数は$\\log\\det G(y) = -\\log 36 = -2\\log 6$である。一方、$\\mathbb{C}^2$上の座標変換ではなく組$y$の行結合$y_i' := \\sum_{k=1}^2 u_{ik} y_k$として対角行列$u = \\operatorname{diag}(2, 3) \\in M_2(\\mathbb{Z})$を施し、$y' = (2y_1, 3y_2)$を作って各ベクトルを$\\mathbb{Z}^2$に収めると、行列式は$\\lvert\\det u\\rvert = 6$、すなわち片側の対数は$\\log\\lvert\\det u\\rvert = \\log 6$である。内積の両変数にこの結合係数が掛かるため、命題 74.1 (2)を$U = u^{\\mathsf{T}}$へ適用すれば整化後のグラム行列式は$\\det G(y') = \\lvert\\det u\\rvert^2 \\det G(y) = 36 \\cdot \\frac{1}{36} = 1$となり、対数をとれば$0 = \\log\\det G(y) + 2\\log\\lvert\\det u\\rvert$が成り立つ。

このように、行列式$6$で分母を払うと、内積の両側に掛かるためグラム行列式には二乗の$36$倍で効く。続く後半では、余体積上界$c$をグラム行列式そのものの対数尺度（値が$0$になる場合も含めて$\\le \\exp(c)$の形）で測り、<!--ref:covolume-simultaneous-index#sec-74-4|§{n}.4-->[§74.4](#sec-74-4)<!--/ref-->の同時整化指数$\\delta$を片側の整化行列式の対数尺度で測るため、後の<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で両者を同じグラム行列式の尺度に揃えて突き合わせるときには$\\delta$側に$2$倍の$2\\delta$が現れる。

ところで上の有理ベクトルの例では、分母さえ払えば行列式が非零整数になって絶対値が$1$以上になった。では一般の代数的数が座標に現れる場面でも、一つの体の複素埋め込みだけで大きさを測って下界を出せるのだろうか。次節ではまず、この問いを小さな代数的整数の単元で確かめよう。

---

<a id="sec-74-3"></a>
## §74.3 体自己同型の捻りと余体積上界

::: prereq
### 総定値ユニタリ群上の代数的保型形式と質量重み付き内積 | <!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->・<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->
有限二重剰余類集合上の代数的保型形式の座標分解と、安定化群の位数逆数および体積因子による質量重み付き内積。

### 下の鎖の合成テータリフトと目標空間 | <!--ref:seesaw-theta-chains#sec-71-3|第{n}章 §{n}.3-->[第71章 §71.3](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-3)<!--/ref-->・<!--ref:second-moment-preimage#def-72-2|第{n}章 定義 {n}.2-->[第72章 定義 72.2](./ch72-second-moment-and-preimage-dimension.md#def-72-2)<!--/ref-->
許容捻り$\\xi$に対する下の鎖の合成リフト$\\iota_\\xi\\colon \\mathcal{P}(Y_0) \\to \\mathcal{A}(Y_m)$、および目標空間$\\mathcal{H}_0 \\subseteq \\mathcal{P}(Y_0)$（$d_{\\mathrm{T}} = \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$）。

### 複素グラム行列式と外積版コーシー＝シュワルツの不等式 | <!--ref:covolume-simultaneous-index#thm-74-1|§{n}.1 定理 {n}.1-->[§74.1 定理 74.1](#thm-74-1)<!--/ref-->
複素グラム行列式と混合グラム行列式の外積版コーシー＝シュワルツの不等式(74.2)。
:::

なぜ<!--ch:second-moment-preimage..theta-lifts-->[第72章](./ch72-second-moment-and-preimage-dimension.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->の固定内積だけでなく、連続とは限らない複素数体の全自己同型$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$を持ち出すのだろうか。小さな数で確かめてみよう。代数的整数$\\alpha_m := (1 - \\sqrt{2})^{2m} = (3 - 2\\sqrt{2})^m > 0$（$m \\in \\mathbb{N}$）は、分母をもたない整数係数の数である。しかし$1 < \\sqrt{2} < \\frac{3}{2}$ゆえ$0 < 3 - 2\\sqrt{2} < 1$となり、$m \\to \\infty$で通常の絶対値$\\lvert\\alpha_m\\rvert$はいくらでも$0$に近づく。したがって、どの$m$にも通用する一定の正の下限は存在しない。ところがこの例は$\\mathbb{Z}[\\sqrt{2}]$の単元であり、共役写像$\\sqrt{2} \\mapsto -\\sqrt{2}$を施した相手の値$(3 + 2\\sqrt{2})^m > 1$との積が$\\alpha_m \\cdot (3 + 2\\sqrt{2})^m = 1$に保たれるため、ここでは**相手の共役の上界から直ちに**$\\alpha_m$の下界が出る。

この小例で、両共役が共通の上界$\\exp(c)$（$c \\in \\mathbb{R}$）をもち、$\\alpha_m \\le \\exp(c)$かつ$(3 + 2\\sqrt{2})^m \\le \\exp(c)$を満たすとする。積が$1$であるから、$1 = \\alpha_m(3 + 2\\sqrt{2})^m \\le \\exp(2c)$より$c \\ge 0$が従う。さらに固定した$c$のもとでは、$\\alpha_m = (3 + 2\\sqrt{2})^{-m} \\ge \\exp(-c)$と$(3 + 2\\sqrt{2})^m = \\alpha_m^{-1} \\ge \\exp(-c)$も従う。$m$を動かして$\\alpha_m$を$0$に近づけるには$(3 + 2\\sqrt{2})^m$が増大するため、$c \\ge m\\log(3 + 2\\sqrt{2})$も大きくせざるを得ない。このように、どの$m$にも通用する一定の正の下限と、$c$を固定した下限$\\exp(-c)$とは区別する必要がある。

ただし、この例では$2$つの値の積が$1$と分かっている。後の<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で積公式を用いて導く定理Cでは、こうした簡単な等式を仮定しない。本章で行うのは、全自己同型にわたるグラム行列式に共通の対数上界$c$（本節）と、全素数での分母払いの対数尺度$\\delta$（次節）を定めるところまでである。そして定理Cの直接の結論は、一つの共役だけのグラム行列式の下界ではなく、分母払いの費用を合わせた対数尺度$c + 2\\delta$に対する下界である。

サーナウ[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（宣言\`New.Data.targetLattice\`, \`New.TwistedLattice.normSqAt\`, \`New.TwistedLattice.CovolumeLe\`）は各数体の追跡を省くため、すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$で座標を捻ったグラム行列式を一斉に抑える。<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->の下の鎖$\\iota_\\xi\\colon \\mathcal{P}(Y_0) \\to \\mathcal{A}(Y_m)$を目標空間$\\mathcal{H}_0 \\subseteq \\mathcal{P}(Y_0)$へ制限した写像

$$
\\Theta_\\xi := \\iota_\\xi|_{\\mathcal{H}_0}\\colon \\mathcal{H}_0 \\to \\mathcal{A}(Y_m)
$$

を定め、とくに自明な捻り$\\xi = 1$では$\\Theta_1 := \\iota_1|_{\\mathcal{H}_0}$と記す（終点$Y_m$の重み表現は共通で、$\\mathcal{A}(Y_m)$はその共通の大きな代数的保型形式空間を表し、像が満たすレベルや中心指標などの条件が捻り$\\xi$ごとに定まる）。

<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の式\`(65.1)\`では固定レベル$U$の類和に$\\operatorname{vol}(U)$を掛けたが、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`LevelForm.inner_eq_stdClassSum\`, \`inner_eq_valueCoord\`, \`normSqAt_targetLattice\`）は安定化群の位数の逆数を掛けた類和自体を終点空間の内積とする（ここだけ固定した最終レベル$U$で同じ値のペアリングなら式\`(65.1)\`の右辺を$\\operatorname{vol}(U)$で割った規約である）。<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](./ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->と同様に代表元ごとの値を並べ、重み表現である**ワイル加群**（Weyl module）の標準基底で像$\\Theta_1 y \\in \\mathcal{A}(Y_m)$（$y \\in \\mathcal{H}_0$）を展開した座標列を$z(y) \\in \\mathbb{C}^K$とおく。最終レベルでは安定化群が自明（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`classAut_lastResidueLevel_eq_bot\`）で重みが$1$となるため、この類和内積はワイル加群の有理グラム行列を対角に並べた正定値有理対称行列$H \\in M_K(\\mathbb{Q})$により$z(y')^* H z(y)$と表される。

<a id="def-74-2"></a>
> **定義 74.2（$\\sigma$-捻りグラム行列と余体積上界$\\operatorname{CovolumeLe}$）**
> <!--ch:behrend-iwasawa-tower..theta-lifts-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->の許容データ$D$を固定する。$S := \\mathcal{A}_0^{\\mathrm{ram}}(X_0)$は分岐出発形式空間、$\\mathcal{H}_0 \\subseteq \\mathcal{P}(Y_0)$は標的空間（$d_{\\mathrm{T}} := \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$）、$\\mathfrak{p}_h = c_B c_{\\mathrm{ss}}^{-1}(F_h|_S)\\colon S \\to \\mathcal{H}_0$は<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->で導入した非零定数$c_{\\mathrm{ss}}^{-1} \\in \\mathbb{C}^\\times$と有理定数$c_B \\in \\mathbb{Q}_{>0}$（次章では$c_{\\mathrm{B}}$と書く）を含む正規化ポアンカレ写像、また$\\Theta_\\xi := \\iota_\\xi|_{\\mathcal{H}_0}$とする。
>
> 1. **自明な捻りの最終座標と重み行列$H$**
>    各$y \\in \\mathcal{H}_0$に対し、像$\\Theta_1 y \\in \\mathcal{A}(Y_m)$がとる標準座標の列ベクトルを$z(y) := \\operatorname{coord}(\\Theta_1 y) \\in \\mathbb{C}^K$（$K \\in \\mathbb{N}$）とおき、上の類和規約（$\\operatorname{vol}(U)$を掛けない類和）による終点空間のエルミート内積を与える正定値有理対称行列を$H \\in M_K(\\mathbb{Q})$（$H^{\\mathsf{T}} = H$）とする。
>
> 2. **体自己同型$\\sigma$による捻りとグラム行列式**
>    任意の体自己同型$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対し、$z(y)$の成分ごとに$\\sigma$を施した列ベクトルを$z_\\sigma(y) := \\sigma\\bigl(z(y)\\bigr) \\in \\mathbb{C}^K$と書き、$\\sigma$-捻り二乗ノルムを
>
>    $$
>    \\lVert \\Theta_1 y\\rVert_\\sigma^2 := z_\\sigma(y)^* H z_\\sigma(y) \\ge 0
>    $$
>
>    と定める。$n \\in \\mathbb{N}$と$y = (y_1, \\dots, y_n) \\in \\mathcal{H}_0^n$に対し、$\\sigma$-捻りグラム行列を
>
>    $$
>    G_\\sigma(y) := \\bigl(z_\\sigma(y_i)^* H z_\\sigma(y_j)\\bigr)_{1 \\le i, j \\le n} \\in M_n(\\mathbb{C})
>    $$
>
>    と定める（$\\mathbb{C}^K$に内積$\\langle u, w\\rangle_H := u^* H w$を入れれば定理 74.1 (1)より$\\det G_\\sigma(y) \\in \\mathbb{R}_{\\ge 0}$）。
>
> 3. **余体積上界$\\operatorname{CovolumeLe}$**
>    実数$c \\in \\mathbb{R}$に対し、すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$について
>
>    $$
>    \\det G_\\sigma(y) \\le \\exp(c)
>    $$
>
>    が成り立つことを$\\operatorname{CovolumeLe}(y, c)$と記す。

非連続な$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$は複素共役を保つとは限らず、$\\sigma(\\det G_{\\mathrm{id}}(y))$と$\\det G_\\sigma(y)$は一般に一致しない。たとえば$\\omega := e(1/3)$、$\\alpha := \\sqrt[3]{2} \\in \\mathbb{R}_{>0}$、$F_0 := \\mathbb{Q}(\\alpha, \\omega) \\subset \\mathbb{C}$を考えよう。$3$次多項式が体上で可約なら必ず$1$次因子をもち、<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)によりその体内に根をもつ。$X^3 - 2$は$\\mathbb{Q}$上に有理根をもたず$\\mathbb{Q}$上既約であり、もし$\\mathbb{Q}(\\omega)$内に根$\\beta$をもてば拡大次数の乗法性から$[\\mathbb{Q}(\\beta) : \\mathbb{Q}] = 3$が$[\\mathbb{Q}(\\omega) : \\mathbb{Q}] = 2$を割ることになって矛盾するため$\\mathbb{Q}(\\omega)$上でも既約となり、$\\sigma_0(\\omega) = \\omega,\\ \\sigma_0(\\alpha) = \\omega\\alpha$を満たす$\\sigma_0 \\in \\operatorname{Aut}(F_0)$が定まる（構成と一意性は<!--ex:covolume-simultaneous-index#exr-74-3|問題 {n}.3-->[問題 74.3](../exercises/ex74.md#exr-74-3)<!--/ex--> (1)）。

**ジェームズ・ミルン**（James S. Milne）の講義録[\`[MilneFT22]\`](../references/bibliography.md#bib-milneft22)（*Fields and Galois Theory*, v5.10, 2022年9月）の結果（超越基底の存在 Theorem 9.13 p. 116、純超越拡大への自己同型延長 Proposition 9.16・Remarks 9.17–9.18 p. 117、代数閉包への埋め込み延長 Theorem 6.6 p. 90）を本書では証明せず用いると、$\\mathbb{C}/F_0$の超越基底$B$（$F_0$上代数的に独立な部分集合であって、$\\mathbb{C}$の各元が生成体$F_0(B)$上代数的となるもの）を固定して$\\sigma_0$を$F_0(B)$の自己同型へ延ばしたのち、体埋め込み$\\sigma\\colon \\mathbb{C} \\to \\mathbb{C}$へ延長できる。このとき像$\\sigma(\\mathbb{C})$は$F_0(B)$を含む代数閉体であり、$\\mathbb{C}$は$F_0(B)$上代数的であるため$\\sigma(\\mathbb{C}) = \\mathbb{C}$となって$\\sigma$は全射でもあり、$\\sigma|_{F_0} = \\sigma_0$を満たす$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$が得られる。$K = 1,\\ H = (1),\\ z = (\\alpha)$にとると、$\\sigma(\\det G_{\\mathrm{id}}) = (\\omega\\alpha)^2 = \\omega^2\\sqrt[3]{4} \\notin \\mathbb{R}$である一方、$\\det G_\\sigma = \\lvert\\omega\\alpha\\rvert^2 = \\sqrt[3]{4} \\in \\mathbb{R}_{>0}$となる。

このように体自己同型と複素共役は一般に可換でない<!--mn:mn-74-2-->ため、$\\sigma(\\det G_{\\mathrm{id}}(y))$の絶対値を抑えるには、複素共役を挟んでねじれを打ち消す別の自己同型$\\sigma'$と混合グラム行列を組む必要がある。

::: margin mn-74-2 | 非連続な体自己同型と混合グラム行列 | 体自己同型と複素共役は一般に可換でない
複素数体$\\mathbb{C}$の体自己同型で連続なものは恒等写像と複素共役の$2$つだけですが、超越基底を介して構成される非連続な自己同型$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$には、$\\sqrt[3]{2} \\mapsto \\omega\\sqrt[3]{2}$のように実数を非実数へ移すものが存在します（[\`[MilneFT22]\`](../references/bibliography.md#bib-milneft22) Remark 9.18）。そのため一般には$\\sigma(\\overline{w}) = \\overline{\\sigma(w)}$とならず、$\\sigma'(w) := \\overline{\\sigma(\\overline{w})}$とおいて$\\sigma(\\overline{w}) = \\overline{\\sigma'(w)}$と書き換えます。
:::

<a id="lem-74-1"></a>
> **補題 74.1（$\\operatorname{CovolumeLe}$からの共役グラム行列式上界）**
> 定義 74.2のデータ$D$において、$y = (y_1, \\dots, y_n) \\in \\mathcal{H}_0^n$と$c \\in \\mathbb{R}$が$\\operatorname{CovolumeLe}(y, c)$を満たすならば、すべての$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対して
>
> $$
> \\bigl\\lvert\\sigma\\bigl(\\det G_{\\mathrm{id}}(y)\\bigr)\\bigr\\rvert \\le \\exp(c)
> $$
>
> が成り立つ。なおこの証明では、$\\Theta_1$の単射性も$\\det G_{\\mathrm{id}}(y)$の下界も用いない。

**証明.**
$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$を$1$つ固定し、写像$\\sigma'\\colon \\mathbb{C} \\to \\mathbb{C}$を$\\sigma'(w) := \\overline{\\sigma(\\overline{w})}$と定める。複素共役と$\\sigma$はいずれも全単射かつ環準同型であるため、合成$\\sigma' \\in \\operatorname{Aut}(\\mathbb{C})$も$\\mathbb{C}$の体自己同型であり、任意の$w \\in \\mathbb{C}$について$\\sigma(\\overline{w}) = \\overline{\\sigma'(w)}$が成り立つ。

$G_{\\mathrm{id}}(y)$の$(i, j)$成分は$z(y_i)^* H z(y_j) = \\sum_{a, b = 1}^K \\overline{z_a(y_i)}\\,H_{ab}\\,z_b(y_j)$であり、$H \\in M_K(\\mathbb{Q})$の成分は任意の体準同型$\\sigma$で固定されるため、

$$
\\begin{aligned}
\\sigma\\bigl((G_{\\mathrm{id}}(y))_{ij}\\bigr)
&= \\sum_{a, b = 1}^K \\sigma\\bigl(\\overline{z_a(y_i)}\\bigr)\\,H_{ab}\\,\\sigma\\bigl(z_b(y_j)\\bigr) \\\\
&= \\sum_{a, b = 1}^K \\overline{\\sigma'\\bigl(z_a(y_i)\\bigr)}\\,H_{ab}\\,\\sigma\\bigl(z_b(y_j)\\bigr) \\\\
&= z_{\\sigma'}(y_i)^* H z_\\sigma(y_j)
\\end{aligned}
$$

となる。行列式は成分の多項式ゆえ、$\\mathbb{C}^K$に内積$\\langle u, w\\rangle_H := u^* H w$を入れた混合グラム行列$G\\bigl(z_{\\sigma'}(y); z_\\sigma(y)\\bigr)$について$\\sigma\\bigl(\\det G_{\\mathrm{id}}(y)\\bigr) = \\det G\\bigl(z_{\\sigma'}(y); z_\\sigma(y)\\bigr)$が成り立つ。

ここに定理 74.1 (2)の外積版コーシー＝シュワルツの不等式(74.2)を適用し、仮定$\\operatorname{CovolumeLe}(y, c)$を$\\sigma'$と$\\sigma$の双方に使えば、

$$
\\begin{aligned}
\\bigl\\lvert\\sigma\\bigl(\\det G_{\\mathrm{id}}(y)\\bigr)\\bigr\\rvert^2
&= \\bigl\\lvert\\det G\\bigl(z_{\\sigma'}(y); z_\\sigma(y)\\bigr)\\bigr\\rvert^2 \\\\
&\\le \\det G_{\\sigma'}(y)\\,\\det G_\\sigma(y) \\\\
&\\le \\exp(c)\\exp(c) = \\exp(2c)
\\end{aligned}
$$

を得る。非負平方根をとれば$\\lvert\\sigma(\\det G_{\\mathrm{id}}(y))\\rvert \\le \\exp(c)$となる。$\\blacksquare$

なお<!--ex:covolume-simultaneous-index#exr-74-3|問題 {n}.3-->[問題 74.3](../exercises/ex74.md#exr-74-3)<!--/ex-->では、重み行列$H$に無理成分を許すと補題 74.1が破綻し得ることを反例で確かめる。

---

<a id="sec-74-4"></a>
## §74.4 $\\ell$進同型と同時整化指数

::: prereq
### $\\mathbb{C}_\\ell$上の付値と許容捻り指標 | <!--ref:cm-theta-behrend#def-66-2|第{n}章 定義 {n}.2-->[第66章 定義 66.2](./ch66-cm-theta-and-inert-divisibility.md#def-66-2)<!--/ref-->・<!--ref:seesaw-theta-chains#sec-71-3|第{n}章 §{n}.3-->[第71章 §71.3](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-3)<!--/ref-->
$\\ell$進絶対値による整性と、有限素点集合$Q$・指定剰余指標$\\psi_w$・ノルム積を伴う許容捻り指標$\\xi$の定義。

### 目標空間上の制限リフト$\\Theta_\\xi$ | <!--ref:covolume-simultaneous-index#def-74-2|§{n}.3 定義 {n}.2-->[§74.3 定義 74.2](#def-74-2)<!--/ref-->
許容データ$D$における分岐出発空間$S$、標的空間$\\mathcal{H}_0$、および制限リフト$\\Theta_\\xi = \\iota_\\xi|_{\\mathcal{H}_0}$。
:::

続いて有限素点での整性と分母の制御を定式化しよう。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.PrimePadicIso\`, \`New.Data.mem_integralVectors_targetLattice\`, \`New.PrimePadicIso.Carries\`, \`New.TwistedLattice.IndexLe\`に従い、抽象体同型$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$と$2$種類の整性を定義する。$\\mathbb{C}$と$\\overline{\\mathbb{Q}_\\ell}$はともに標数$0$かつ濃度が連続体である非可算な代数閉体であるため、$\\mathbb{Q}$上の超越次数が双方で連続体濃度として一致し、ミルン[\`[MilneFT22]\`](../references/bibliography.md#bib-milneft22) Proposition 9.16 および Remark 9.17（p. 117）によって抽象体同型$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$の存在が保証される。

<a id="def-74-3"></a>
> **定義 74.3（$\\ell$進同型$\\iota$・$2$種類の整性と同時整化指数$\\operatorname{IndexLe}$）**
> 定義 74.2のデータ$D$において、各素数$\\ell \\in \\mathcal{P}$に対し$\\overline{\\mathbb{Q}_\\ell} \\subset \\mathbb{C}_\\ell$へ$\\lvert\\ell\\rvert_\\ell = \\ell^{-1}$で正規化した$\\ell$進絶対値$\\lvert\\cdot\\rvert_\\ell$を入れる。体同型$\\iota\\colon \\mathbb{C} \\xrightarrow{\\sim} \\overline{\\mathbb{Q}_\\ell}$を「$\\iota \\mid \\ell$」と記し、付値環を
>
> $$
> \\mathcal{O}_\\iota := \\bigl\\{z \\in \\mathbb{C} : \\lvert\\iota(z)\\rvert_\\ell \\le 1\\bigr\\}
> $$
>
> と定める。出発側と標的側の整構造には[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の定義を用いる。
>
> 1. **出発側と標的側の$2$種類の整性**
>    - **出発側（\`integralRamified\`）**
>      [\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`integralSourceForms\`は、各素点$\\iota \\mid \\ell$で出発側の重み表現に入れた整構造（$\\ell$進ゲージ）に関し、形式の各点での値が整（ゲージが$1$以下）であることを測る。分岐出発空間$S = \\mathcal{A}_0^{\\mathrm{ram}}(X_0)$において、すべての素数$\\ell \\in \\mathcal{P}$とすべての$\\iota \\mid \\ell$について$\\iota$の素点でこの\`integralSourceForms\`に属する元全体の集合を$S_{\\mathbb{Z}} \\subseteq S$と記す。
>    - **標的側（$\\iota$-整性）**
>      素数$\\ell \\in \\mathcal{P}$と$\\iota \\mid \\ell$を固定する。<!--ref:seesaw-theta-chains#sec-71-3|第{n}章 §{n}.3-->[第71章 §71.3](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-3)<!--/ref-->の許容捻り指標$\\xi$（素点集合$Q$、$Q \\cap \\overline{Q} = \\varnothing$、各$w \\in Q$の剰余指標$\\psi_w$、およびノルム積$\\operatorname{normQ}(\\xi) := \\prod_{w \\in Q}\\mathrm{N}(w)$；$Q = \\varnothing$では空積$\\operatorname{normQ}(\\xi) = 1$）が、すべての$w \\in Q$と$1 \\le j \\le m$に対して$\\psi_w^j \\ne 1$を満たすとき、$\\xi$を$m$重許容捻り（\`MFoldTwist\`）と呼ぶ。$Q = \\varnothing$では冪非自明の条件が空条件として満たされるため自明指標$\\xi = 1$も含むが、同節と同じく$Q = \\varnothing$でも$\\xi$が大域的に自明指標とは限らない。ここで$\\mathcal{A}(Y_m)$は共通の終点重み（ワイル加群）に値をとる滑らかな代数的保型形式の共通の大きな空間であり、各捻り$\\xi$の像$\\Theta_\\xi y$はその中の$\\xi$ごとに定まるレベル部分空間に属する。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`integralForms\`はそのワイル加群値の$\\ell$進ゲージが$\\iota$の素点で各点$1$以下となる整性を測り、$y \\in \\mathcal{H}_0$が**$\\iota$-整**（$\\iota$-integral）であるとは、$\\gcd(\\operatorname{normQ}(\\xi), \\ell) = 1$を満たすすべての$m$重許容捻り$\\xi$に対して$\\Theta_\\xi y \\in \\mathcal{A}(Y_m)$が$\\iota$の素点における\`integralForms\`に**同時に**属することをいう。
>
> 2. **同時整化（\`Carries\`）**
>    $y = (y_1, \\dots, y_n) \\in \\mathcal{H}_0^n$、$\\iota \\mid \\ell$、および$e_\\ell \\ge 0$に対し、ある$u = (u_{ik}) \\in M_n(\\mathcal{O}_\\iota)$が存在して次の$2$条件を満たすとき、$\\iota$は指数$e_\\ell$で$y$を**同時整化する**（carries）という：
>
>    - (a) 行列式の絶対値下界：$\\lvert\\iota(\\det u)\\rvert_\\ell \\ge \\ell^{-e_\\ell}$。
>    - (b) 行結合の同時整性：すべての$1 \\le i \\le n$について$\\sum_{k=1}^n u_{ik} y_k \\in \\mathcal{H}_0$が(1)の意味で$\\iota$-整である。
>
>    ここで$u \\in M_n(\\mathcal{O}_\\iota)$は$y$と$\\iota$ごとに選び直してよいが、$\\gcd(\\operatorname{normQ}(\\xi), \\ell) = 1$なるすべての$m$重許容捻り$\\xi$に共通でなければならない。
>
> 3. **同時整化指数上界$\\operatorname{IndexLe}$**
>    実数$\\delta \\in \\mathbb{R}$に対し、非負実数の族$(e_\\ell)_{\\ell \\in \\mathcal{P}}$（各$e_\\ell \\ge 0$、有限台は仮定しない）が存在して、次の$2$条件を満たすとき$\\operatorname{IndexLe}(y, \\delta)$と定める：
>
>    - (i) 任意の有限集合$U \\subset \\mathcal{P}$について$\\sum_{\\ell \\in U} e_\\ell \\log \\ell \\le \\delta$が成り立つ。
>    - (ii) すべての$\\ell \\in \\mathcal{P}$と$\\iota \\mid \\ell$が指数$e_\\ell$で$y$を同時整化する。

定義 74.3 (2)が行結合による同時整化になっている意味を、$\\ell = 2,\\ \\iota \\mid 2$の$2$次元模型（$\\mathcal{O}_\\iota^2 \\subset \\mathbb{C}^2$を整とする）で確かめよう。自明な捻り$\\Theta_1 = \\operatorname{id}$だけについて

$$
\\begin{aligned}
y_1 &= \\begin{pmatrix} 1/2 \\\\ 0 \\end{pmatrix}, \\\\
y_2 &= \\begin{pmatrix} 1/2 \\\\ 1 \\end{pmatrix}
\\end{aligned}
$$

をとると、列ごとに分母を払う$u_{\\mathrm{diag}} = \\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$では$\\lvert\\iota(\\det u_{\\mathrm{diag}})\\rvert_2 = 2^{-2}$すなわち指数$e_2 = 2$を要する。しかし行結合$u = \\begin{pmatrix} 2 & 0 \\\\ -1 & 1 \\end{pmatrix} \\in M_2(\\mathcal{O}_\\iota)$をとれば

$$
\\begin{aligned}
2y_1 &= \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix} \\in \\mathcal{O}_\\iota^2, \\\\
-y_1 + y_2 &= \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix} \\in \\mathcal{O}_\\iota^2
\\end{aligned}
$$

となり、$\\det u = 2$ゆえ**指数$e_2 = 1$**で済む。実際、行座標行列$Y := \\begin{pmatrix} 1/2 & 0 \\\\ 1/2 & 1 \\end{pmatrix}$では$u Y \\in M_2(\\mathcal{O}_\\iota)$より$1 \\ge \\lvert\\iota(\\det(uY))\\rvert_2 = 2\\lvert\\iota(\\det u)\\rvert_2$となるため$e_2 = 1$が最小である。

さらに$\\gcd(\\operatorname{normQ}(\\xi), 2) = 1$なる非自明な捻り$\\Theta_\\xi$も同時に整化する条件が加わるとどうなるか。$\\Theta_\\xi(w_1, w_2) := (w_1 + w_2, w_2)^{\\mathsf{T}}$のように$\\mathcal{O}_\\iota^2$を保つなら上の同じ$u$で$e_2 = 1$が保たれる。逆に$\\Theta_\\xi(w_1, w_2) := (w_1, \\frac{1}{2}w_2)^{\\mathsf{T}}$なら$-\\Theta_\\xi y_1 + \\Theta_\\xi y_2 = (0, \\frac{1}{2})^{\\mathsf{T}} \\notin \\mathcal{O}_\\iota^2$となって同じ$u$は使えず、行座標行列

$$
Y_\\xi := \\begin{pmatrix} 1/2 & 0 \\\\ 1/2 & 1/2 \\end{pmatrix}
$$

（$\\det Y_\\xi = \\frac{1}{4}$）に対し$u Y_\\xi \\in M_2(\\mathcal{O}_\\iota)$から$1 \\ge 4\\lvert\\iota(\\det u)\\rvert_2$すなわち$e_2 \\ge 2$が強制され、$u = 2I_2$で最小指数$e_2 = 2$になる。

ではなぜ、無捻り像$\\Theta_1 y$の分母だけを払うのではなく、$\\gcd(\\operatorname{normQ}(\\xi), \\ell) = 1$なる**すべての$m$重許容捻り$\\xi$の像$\\Theta_\\xi y$を共通の行列$u$で同時に整化**し、しかも定義 74.3 (3)で**同じ素数$\\ell$に共通の指数$e_\\ell$**を置くのだろうか。第$1$に、制限リフトの単射性と$\\det G_{\\mathrm{id}}(y) > 0$の正値性自体は<!--ch:chain-determinant-hecke-ratios-->[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->で別途示すが、帰着に必要なのは単に正であることではなく、同じ$n$本の組$y$に対する$c + 2\\delta$を下から定量的に制限する算術的下界である。そのため<!--ch:doubling-rallis..arithmetic-lower-bound-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->（とくに<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->）では場所$\\iota \\mid \\ell$ごとにレベル積$\\operatorname{normQ}(\\xi_\\iota)$が$\\ell$と互いに素な$m$重許容捻り$\\xi_\\iota$（非自明指標には限定しない）を選んで像$\\Theta_{\\xi_\\iota} y$と無捻り側を比較する必要があり、その比較を積公式に載せるには同じ$u$が選んだ$\\xi_\\iota$にも効くことが不可欠になる。

第$2$に、後の<!--ref:arithmetic-lower-bound#sec-79-1|第{n}章 §{n}.1-->[第79章 §79.1](./ch79-rallis-inner-product-and-lower-bound.md#sec-79-1)<!--/ref-->でエルミート内積（第$1$変数共役線形・第$2$変数線形）のグラム行列に$\\iota \\mid \\ell$を適用すると、第$2$変数のスカラーには$\\iota$が掛かる一方、第$1$変数の複素共役スカラーには同じ素数$\\ell$上の共役同型$\\iota'(a) := \\iota(\\overline{a})$（$\\iota' \\mid \\ell$）が掛かる。たとえば$\\ell = 5$で$(2 + i)(2 - i) = 5$をとると、両因子は代数的整数で絶対値$1$以下かつ和$4$が$5$進単元なので片方だけが非単元となり、$\\lvert\\iota(2 + i)\\rvert_5 \\cdot \\lvert\\iota'(2 + i)\\rvert_5 = \\frac{1}{5}$のうち一方が$\\frac{1}{5}$、他方が$1$となって$\\lvert\\iota(w)\\rvert_\\ell$と$\\lvert\\iota'(w)\\rvert_\\ell$は一般には等しくない。そのため<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->では$\\iota$用の行結合行列$u \\in M_n(\\mathcal{O}_\\iota)$と$\\iota'$用の行結合行列$u' \\in M_n(\\mathcal{O}_{\\iota'})$を別々に選ぶが、定義 74.3 (3)が同じ素数$\\ell$の全$\\tilde{\\iota} \\mid \\ell$に共通の$e_\\ell$を保証するため、双方の行列式の積は$\\lvert\\iota(\\det u)\\rvert_\\ell\\,\\lvert\\iota'(\\det u')\\rvert_\\ell \\ge \\ell^{-2e_\\ell}$で下から抑えられる。これが<!--ref:covolume-simultaneous-index#sec-74-2|§{n}.2-->[§74.2](#sec-74-2)<!--/ref-->で確かめた指数の二乗の単位とも噛み合い、<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の算術的下界に**$2\\delta$**（$\\delta$の$2$倍）を生む原因になる。

こうして$n$本の組$y$を測る$2$つの物差し——全共役での余体積上界$c$と、各素数$\\ell$ごとにレベル積が$\\ell$と互いに素な$m$重許容捻りにわたる同時整化指数$\\delta$——が定まった。しかし本章ではまだ肝心の列$y$を選び出しておらず、抑えたい素数冪和も$c$の中に現れていない。<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->で確保した平行移動の集合$I$を保ったまま、どの生成系から$y$を選び直せば素数冪和の残差が$c$に負号付きで現れるのか。その答えとなる**定理A**の適用とグラム行列式の解析的上界を次章<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で完成させる。

---

<a id="sec-74-5"></a>
## §74.5 演習問題

---

<a id="col-74-01"></a>
::: info 章末余白コラム：行列式と体積——ミンコフスキーの格子点定理とディオファントス近似
#### 1. ミンコフスキーの1896年論文における格子点の発見

本編<!--ref:covolume-simultaneous-index#sec-74-1|§{n}.1-->[§74.1](#sec-74-1)<!--/ref-->〜<!--ref:covolume-simultaneous-index#sec-74-2|§{n}.2-->[§74.2](#sec-74-2)<!--/ref-->ではグラム行列式と体積の上界・格子指数を扱ったが、格子の余体積が「ある大きさの領域に非零格子点を強制的に捉える」という幾何学的数論の基礎を築いたのが**ヘルマン・ミンコフスキー**（Hermann Minkowski）である。ミンコフスキーは1896年の論文[\`[Min1896]\`](../references/bibliography.md#bib-min1896) §§I, IIIにおいて、$3$次元空間内の格子と原点を中心とする中心対称な凸領域の体積を比較し、体積が格子の基本平行六面体の体積の$8 = 2^3$倍より大きければ原点以外の格子点が必ず含まれること、およびそれを用いた数論的応用を論じた。

ここでは平面$\\mathbb{R}^2$の特別な場合を取り上げ、初等解析で凸体定理を証明してディリクレのディオファントス近似定理を導こう。

#### 2. 平面における凸体定理（特別な場合）と開集合の境界

$\\mathbb{R}^2$の線形独立な基底$b_1, b_2 \\in \\mathbb{R}^2$を列に並べた行列$M := (b_1\\;\\;b_2) \\in \\mathrm{GL}_2(\\mathbb{R})$が張る格子を$L := M(\\mathbb{Z}^2)$とする（余体積$\\operatorname{vol}(L) = \\sqrt{\\det G(b_1, b_2)} = \\lvert\\det M\\rvert > 0$）。また$K \\subset \\mathbb{R}^2$は非空・有界かつ開集合であり、次の$2$性質と面積条件を満たすとする。
- **中心対称性**：
  $x \\in K \\implies -x \\in K$。
- **凸性**：
  $x, y \\in K$と$0 \\le \\lambda \\le 1$に対し$(1 - \\lambda)x + \\lambda y \\in K$。
- **面積条件**：
  $\\operatorname{area}(K) > 4\\operatorname{vol}(L)$。

ここで平面内の任意の非空な有界開凸集合$V \\subset \\mathbb{R}^2$に対して面積$\\operatorname{area}(V)$が反復リーマン積分で定まり、ジョルダン可測であることを確かめておこう。第$2$座標への射影$J_V := \\{y \\in \\mathbb{R} : \\exists x \\in \\mathbb{R},\\ (x, y) \\in V\\}$は非空な有界開凸集合ゆえ有界開区間$(c_V, d_V)$になる。各$y \\in (c_V, d_V)$に対する水平断面$I_V(y) := \\{x \\in \\mathbb{R} : (x, y) \\in V\\}$も非空な有界開区間$(a_V(y), b_V(y))$（$a_V(y) < b_V(y)$）である。

$V$の凸性から下端$a_V$は有界な凸関数、上端$b_V$は有界な凹関数になり、断面長$\\ell_V(y) := b_V(y) - a_V(y)$も$(c_V, d_V)$上の有界な凹関数である。開区間上の凸関数・凹関数は割線の傾きが単調なため任意の閉部分区間上で傾きが有界で連続になり、端点$c_V, d_V$での値の違いは積分に寄与しないため、面積$\\operatorname{area}(V) := \\int_{c_V}^{d_V} \\ell_V(y)\\,dy$が定まる。さらに上下の端$y = c_V, d_V$（両端の線分を含む）を幅が任意に小さい帯で除けば、残る閉区間上で連続な$a_V, b_V$は一様連続ゆえそのグラフも面積零で覆える。したがって境界$\\partial V$は面積零となり、$V$はジョルダン可測で、その面積は$2$重リーマン積分$\\iint_{\\mathbb{R}^2} \\mathbf{1}_V(w)\\,dw$に一致する。

縮小集合$U := M^{-1}\\bigl(\\frac{1}{2}K\\bigr) = \\{u \\in \\mathbb{R}^2 : 2Mu \\in K\\}$も有界開凸集合であり、ヤコビアンが$4\\lvert\\det M\\rvert = 4\\operatorname{vol}(L)$の可逆線形変換$w = 2Mu$による変数変換公式から

$$
\\operatorname{area}(U) = \\frac{\\operatorname{area}(K)}{4\\operatorname{vol}(L)} > 1
$$

となる。$U$は有界なので、ある整数$M_0 \\in \\mathbb{N}$に対して有限箱$F_0 := \\{-M_0, \\dots, M_0\\}^2 \\subset \\mathbb{Z}^2$をとれば、単位正方形$[0, 1]^2$の平行移動$\\{[0, 1]^2 + m : m \\in F_0\\}$が$U$全体を覆う。

そこで正方形$t = (t_1, t_2) \\in [0, 1]^2$上の重なり個数関数を$N(t) := \\sum_{m \\in F_0} \\mathbf{1}_U(t + m) \\in \\mathbb{Z}_{\\ge 0}$と定める。各箱の開正方形との交差$U_m := U \\cap \\bigl((0, 1)^2 + m\\bigr)$について、空の$U_m$は面積$0$、非空の$U_m$は上と同様にジョルダン可測であり、単位箱の境界は有限本の線分ゆえ面積には影響しない。したがって

$$
\\int_0^1 \\left(\\int_0^1 N(t_1, t_2)\\,dt_1\\right)dt_2
= \\sum_{m \\in F_0} \\operatorname{area}(U_m)
= \\operatorname{area}(U) > 1
$$

が成り立つ。もしすべての$t \\in [0, 1]^2$で$N(t) \\le 1$なら左辺の反復積分も$1$以下になるため矛盾し、ある点$t_0 \\in [0, 1]^2$で$N(t_0) \\ge 2$が成立する。

したがって相異なる$2$つの整数格子点$m \\ne m' \\in F_0$が存在して、$t_0 + m \\in U$かつ$t_0 + m' \\in U$、すなわち$x := 2M(t_0 + m) \\in K$および$y := 2M(t_0 + m') \\in K$が成り立つ。$t_0$が$[0, 1]^2$の境界上に落ちていても差をとると$t_0$自身が消え、中心対称性から$-y \\in K$、さらに凸性（$\\lambda = \\frac{1}{2}$）から

$$
v := M(m - m') = \\frac{1}{2}x + \\frac{1}{2}(-y) \\in K
$$

を得る。$m \\ne m'$かつ$M$が可逆ゆえ$v \\in L \\setminus \\{0\\}$、よって$K$は原点以外の格子点を含む。

ここで等号と境界の注意を確かめよう。開集合$K$に対して面積条件を等号$\\operatorname{area}(K) = 4\\operatorname{vol}(L)$に緩めると定理は成り立たない。実際、$L = \\mathbb{Z}^2$（$\\operatorname{vol}(L) = 1$）と開正方形$K = (-1, 1)^2$では面積がちょうど$4$であるが、原点を除く整数点は少なくとも一方の座標の絶対値が$1$以上であるためすべて$K$の外または境界$\\partial K$上にあり、$K \\cap (\\mathbb{Z}^2 \\setminus \\{0\\}) = \\varnothing$となる。

#### 3. ディリクレのディオファントス近似と本章への連絡

上の平面の定理を使って、任意の実数$\\alpha \\in \\mathbb{R}$と任意の正整数$N \\in \\mathbb{N}$に対するディリクレの近似不等式を導こう。行列$M := \\begin{pmatrix} 1 & -\\alpha \\\\ 0 & 1 \\end{pmatrix}$が張る格子$L_\\alpha = \\{(p - \\alpha q, q)^{\\mathsf{T}} : p, q \\in \\mathbb{Z}\\}$の余体積は$\\det M = 1$である。開長方形

$$
K_N := \\left(-\\frac{1}{N},\\ \\frac{1}{N}\\right) \\times \\bigl(-(N + 1),\\ N + 1\\bigr) \\subset \\mathbb{R}^2
$$

は有界・中心対称・凸な開集合であり、面積は$\\operatorname{area}(K_N) = \\frac{2}{N} \\cdot 2(N + 1) = 4\\bigl(1 + \\frac{1}{N}\\bigr) > 4 = 4\\operatorname{vol}(L_\\alpha)$である。

ゆえに上の定理から$(p, q) \\in \\mathbb{Z}^2 \\setminus \\{(0, 0)\\}$が存在して$\\lvert p - \\alpha q\\rvert < \\frac{1}{N}$かつ$\\lvert q\\rvert < N + 1$、すなわち整数性より$\\lvert q\\rvert \\le N$を満たす。もし$q = 0$なら$\\lvert p\\rvert < \\frac{1}{N} \\le 1$から$p = 0$となって$(p, q) \\ne (0, 0)$に反するため$q \\ne 0$であり、必要なら$(p, q)$を$-(p, q)$に替えて

$$
\\begin{aligned}
1 \\le q &\\le N, \\\\
\\lvert q\\alpha - p\\rvert &< \\frac{1}{N}
\\end{aligned}
$$

（したがって$\\bigl\\lvert\\alpha - \\frac{p}{q}\\bigr\\rvert < \\frac{1}{qN} \\le \\frac{1}{q^2}$）を得る。

体積（行列式）の上界と格子の離散性がぶつかると非自明な数論的不等式が生まれるという構図は、形を変えて第XIV部から第XV部へ至る中心にも現れる。本章で準備したアダマールの不等式と全共役・全素数にわたる$2$つの計量（$\\operatorname{CovolumeLe}$と$\\operatorname{IndexLe}$）を受け、続く<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->ではまず、全$h \\in G,\\ \\sigma \\in \\operatorname{Aut}(\\mathbb{C})$での無捻り像$\\Theta_1(\\mathfrak{p}_h\\varphi)$が短い整形式の集合$\\mathcal{F}_{\\mathrm{short}}$によって分岐出発空間$S$を張り（<!--ref:gram-upper-bound#thm-75-2|定理 {n}.2-->[定理 75.2](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-2)<!--/ref-->）、その正規化ポアンカレ像から$n$本の線形独立列$y$を選び直してグラム行列式の解析的上界を導く（<!--ref:gram-upper-bound#thm-75-3|定理 {n}.3-->[定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->）。そしてこの同じ独立列$y$に対する上界が、第XV部の<!--ch:doubling-rallis..arithmetic-lower-bound-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で数体の積公式とヘッケ$L$値から導かれる算術的下界と<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->で衝突し、素数冪和の残差を縛る主要不等式へと結晶していく。
:::
`,e=`# 第<!--chnum:covolume-simultaneous-index-->74<!--/chnum-->章 演習問題

<a id="exr-74-1"></a>
### 問題 74.1（計算・証明｜★★☆）
本編<!--ref:covolume-simultaneous-index#thm-74-1|第{n}章 §{n}.1 定理 {n}.1-->[第74章 §74.1 定理 74.1](../chapters/ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref-->（第$1$変数共役線形・第$2$変数線形のエルミート内積規約）について、次の各問に答えよ。

1. $\\mathbb{C}^3$に標準エルミート内積$\\langle x, y\\rangle := \\sum_{a=1}^3 \\overline{x_a}y_a$を入れ、$v_1 := (1, i, 0)^{\\mathsf{T}},\\ v_2 := (1, 0, 1)^{\\mathsf{T}},\\ v_3 := (0, i, 1)^{\\mathsf{T}}$をとる。

   グラム行列$G(v_1, v_2, v_3)$、その行列式$\\det G(v_1, v_2, v_3)$、およびアダマールの積$\\prod_{j=1}^3 \\lVert v_j\\rVert^2$を計算せよ。さらにグラム＝シュミットの直交化による直交成分$v_1^\\perp, v_2^\\perp, v_3^\\perp$を求め、$\\prod_{j=1}^3 \\lVert v_j^\\perp\\rVert^2 = \\det G(v_1, v_2, v_3)$を直接検算せよ。

2. 有限次元複素エルミート内積空間$(W, \\langle \\cdot, \\cdot\\rangle)$において、線形独立な$v_1, \\dots, v_p \\in W$が張る部分空間$V := \\operatorname{span}_{\\mathbb{C}}(v_1, \\dots, v_p)$への直交射影を$P_V\\colon W \\to V$とし、$w_1, \\dots, w_q \\in W$に対し$w_k^\\perp := w_k - P_V(w_k) \\in V^\\perp$とおく。ブロック版アダマール不等式（フィッシャーの不等式）

   $$
   \\begin{aligned}
   \\det G(v_1, \\dots, v_p, w_1, \\dots, w_q)
   &= \\det G(v_1, \\dots, v_p)\\,\\det G(w_1^\\perp, \\dots, w_q^\\perp) \\\\
   &\\le \\det G(v_1, \\dots, v_p)\\,\\det G(w_1, \\dots, w_q)
   \\end{aligned}
   $$

   を証明せよ。さらに$v_1, \\dots, v_p, w_1, \\dots, w_q$が線形独立のとき、等号成立の必要十分条件が「全$1 \\le i \\le p,\\ 1 \\le k \\le q$で$\\langle v_i, w_k\\rangle = 0$」であることを示せ。

::: details ヒント
1. $\\langle v_1, v_3\\rangle$では第$1$変数の複素共役に注意し、直交射影を順に引きます。
2. 上三角ブロックの列操作$w_k \\mapsto w_k^\\perp$で等式を示し、不等式と等号条件は直交分解の小行列式展開で見てみましょう。
:::

::: details 解答
1. $\\langle v_1, v_3\\rangle = \\overline{i}\\cdot i = (-i)i = 1$に注意して各内積を計算すると、

   $$
   G(v_1, v_2, v_3) = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}
   $$

   となる。よって$\\det G(v_1, v_2, v_3) = 2(4 - 1) - 1(2 - 1) + 1(1 - 2) = 4$、アダマールの積は$\\prod_{j=1}^3 \\lVert v_j\\rVert^2 = 2 \\cdot 2 \\cdot 2 = 8$である。

   直交成分はまず$v_1^\\perp := v_1 = (1, i, 0)^{\\mathsf{T}}$より$\\lVert v_1^\\perp\\rVert^2 = 2$。次に$p_1(v_2) = \\frac{\\langle v_1^\\perp, v_2\\rangle}{\\lVert v_1^\\perp\\rVert^2} v_1^\\perp = \\frac{1}{2}(1, i, 0)^{\\mathsf{T}}$ゆえ、

   $$
   \\begin{aligned}
   v_2^\\perp &:= v_2 - p_1(v_2) = \\left(\\frac{1}{2},\\ -\\frac{i}{2},\\ 1\\right)^{\\mathsf{T}}, \\\\
   \\lVert v_2^\\perp\\rVert^2 &= \\frac{1}{4} + \\frac{1}{4} + 1 = \\frac{3}{2}
   \\end{aligned}
   $$

   を得る。続いて$\\langle v_1^\\perp, v_3\\rangle = 1$および$\\langle v_2^\\perp, v_3\\rangle = \\frac{1}{2}\\cdot 0 + \\frac{i}{2}\\cdot i + 1\\cdot 1 = \\frac{1}{2}$より、

   $$
   \\begin{aligned}
   p_2(v_3) &= \\frac{1}{2}(1, i, 0)^{\\mathsf{T}} + \\frac{1/2}{3/2}\\left(\\frac{1}{2},\\ -\\frac{i}{2},\\ 1\\right)^{\\mathsf{T}} \\\\
   &= \\left(\\frac{2}{3},\\ \\frac{i}{3},\\ \\frac{1}{3}\\right)^{\\mathsf{T}}
   \\end{aligned}
   $$

   となるため、

   $$
   \\begin{aligned}
   v_3^\\perp &:= v_3 - p_2(v_3) = \\left(-\\frac{2}{3},\\ \\frac{2i}{3},\\ \\frac{2}{3}\\right)^{\\mathsf{T}}, \\\\
   \\lVert v_3^\\perp\\rVert^2 &= \\frac{4}{9} + \\frac{4}{9} + \\frac{4}{9} = \\frac{4}{3}
   \\end{aligned}
   $$

   を得る。積を計算すると$2 \\cdot \\frac{3}{2} \\cdot \\frac{4}{3} = 4 = \\det G(v_1, v_2, v_3)$と一致する。

2. 各$k$で$P_V(w_k) = \\sum_{i=1}^p c_{ik} v_i$（$C = (c_{ik}) \\in M_{p, q}(\\mathbb{C})$）と書くと、$U := \\begin{pmatrix} I_p & -C \\\\ O & I_q \\end{pmatrix}$（$\\det U = 1$）を用いて$(v_1, \\dots, v_p, w_1^\\perp, \\dots, w_q^\\perp) = (v_1, \\dots, v_p, w_1, \\dots, w_q) U$と表せる。全$i, k$で$\\langle v_i, w_k^\\perp\\rangle = 0$ゆえ、<!--ref:covolume-simultaneous-index#prop-74-1|第{n}章 §{n}.2 命題 {n}.1-->[第74章 §74.2 命題 74.1](../chapters/ch74-gram-determinant-and-simultaneous-index.md#prop-74-1)<!--/ref--> (2)により

   $$
   \\begin{aligned}
   \\det G(v_1, \\dots, v_p, w_1, \\dots, w_q)
   &= \\lvert\\det U\\rvert^{-2}\\det G(v_1, \\dots, v_p, w_1^\\perp, \\dots, w_q^\\perp) \\\\
   &= \\det \\begin{pmatrix} G(v_1, \\dots, v_p) & O \\\\ O & G(w_1^\\perp, \\dots, w_q^\\perp) \\end{pmatrix} \\\\
   &= \\det G(v_1, \\dots, v_p)\\,\\det G(w_1^\\perp, \\dots, w_q^\\perp)
   \\end{aligned}
   $$

   を得る。

   次に$w_1^\\perp, \\dots, w_q^\\perp$が線形従属なら<!--ref:covolume-simultaneous-index#thm-74-1|第{n}章 定理 {n}.1-->[第74章 定理 74.1](../chapters/ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref--> (1), (3)より$\\det G(w_1^\\perp, \\dots, w_q^\\perp) = 0 \\le \\det G(w_1, \\dots, w_q)$となる。線形独立のときは$D := \\operatorname{span}_{\\mathbb{C}}(w_1^\\perp, \\dots, w_q^\\perp) \\subseteq V^\\perp$（$\\dim_{\\mathbb{C}} D = q$）とおく。

   $D$の正規直交基底$(q_1, \\dots, q_q)$と$V$の正規直交基底$(u_1, \\dots, u_p)$を合わせた$\\mathcal{E} := (q_1, \\dots, q_q, u_1, \\dots, u_p)$は直交直和$D \\oplus V$の正規直交基底であり、各$w_k = w_k^\\perp + P_V(w_k) \\in D \\oplus V$に定理 74.1 (1)の式(74.1)を適用する。表現行列$M_w \\in M_{q + p, q}(\\mathbb{C})$の最初の$q$行は$(w_1^\\perp, \\dots, w_q^\\perp)$の表現行列$M_{w^\\perp} \\in \\mathrm{GL}_q(\\mathbb{C})$そのものである。よって$J_0 := (1, \\dots, q) \\in \\mathcal{I}_{q, q + p}$の項が$\\lvert\\det M_{w^\\perp}\\rvert^2 = \\det G(w_1^\\perp, \\dots, w_q^\\perp)$を与え、

   $$
   \\begin{aligned}
   \\det G(w_1, \\dots, w_q)
   &= \\det G(w_1^\\perp, \\dots, w_q^\\perp) + \\sum_{\\substack{J \\in \\mathcal{I}_{q, q + p} \\\\ J \\ne J_0}} \\lvert\\det M_{w, J}\\rvert^2 \\\\
   &\\ge \\det G(w_1^\\perp, \\dots, w_q^\\perp)
   \\end{aligned}
   $$

   が成り立つ。線形独立性より$\\det G(v_1, \\dots, v_p) > 0$（定理 74.1 (3)）ゆえ辺々掛けて所望の不等式を得る。

   さらに$(v_1, \\dots, v_p, w_1, \\dots, w_q)$が線形独立なら、定理 74.1 (3)と前半の等式から$\\det G(w_1^\\perp, \\dots, w_q^\\perp) > 0$となり、$(w_1^\\perp, \\dots, w_q^\\perp)$も線形独立（$M_{w^\\perp} \\in \\mathrm{GL}_q(\\mathbb{C})$）になる。等号成立は上式第$2$項の全小行列式$\\det M_{w, J}$（$J \\ne J_0$）が$0$になることと同値である。

   各$i \\in \\{1, \\dots, p\\}$で$M_w$の第$q + i$行（$P_V(w_k)$の$u_i$成分の行ベクトル）を$\\mathbf{r}_i \\in \\mathbb{C}^{1 \\times q}$、$M_{w^\\perp}$の行を$\\mathbf{m}_1, \\dots, \\mathbf{m}_q$とおくと、可逆性より$\\mathbf{r}_i = \\sum_{t=1}^q c_t \\mathbf{m}_t$と一意に書ける。$J_0$から第$s$行を除いて第$q + i$行を加えた組$J = (1, \\dots, s - 1, s + 1, \\dots, q, q + i)$では、行の並べ替えから$\\det M_{w, J} = (-1)^{q - s} c_s \\det M_{w^\\perp}$となる。全$J \\ne J_0$でこれが$0$なら$\\det M_{w^\\perp} \\ne 0$より全$c_s = 0$、すなわち$\\mathbf{r}_i = \\mathbf{0}$が従う。よって全$k$で$P_V(w_k) = 0$（全$i, k$で$\\langle v_i, w_k\\rangle = 0$）となり、逆も$w_k^\\perp = w_k$より明らかである。$\\blacksquare$
:::

---

<a id="exr-74-2"></a>
### 問題 74.2（計算・証明｜★★☆）
本編<!--ref:covolume-simultaneous-index#def-74-3|第{n}章 §{n}.4 定義 {n}.3-->[第74章 §74.4 定義 74.3](../chapters/ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->の同時整化指数$\\operatorname{IndexLe}$について、次の各問に答えよ。

1. $\\mathcal{H}_0 = \\mathbb{C}^2$上の$2$つの線形写像$\\Theta_1 := \\operatorname{id}_{\\mathbb{C}^2}$（レベル積$\\operatorname{normQ}(1) = 1$）および$\\Theta_\\xi(z_1, z_2) := \\bigl(z_1 + \\frac{1}{5}z_2,\\ \\frac{3}{2}z_2\\bigr)$（レベル積$\\operatorname{normQ}(\\xi) = 5$）のみからなる有限捻り模型を考える。各素数$\\ell \\in \\mathcal{P}$と$\\iota \\mid \\ell$に対し、$y \\in \\mathbb{C}^2$が$\\iota$-整であることを「$\\gcd(\\operatorname{normQ}(\\eta), \\ell) = 1$を満たすすべての$\\eta \\in \\{1, \\xi\\}$について$\\Theta_\\eta y \\in \\mathcal{O}_\\iota^2$」と定める。

   $y_1 := \\bigl(\\frac{1}{6}, 0\\bigr)^{\\mathsf{T}},\\ y_2 := \\bigl(\\frac{1}{6}, \\frac{1}{3}\\bigr)^{\\mathsf{T}}$の組$y = (y_1, y_2)$に対し、全素数$\\ell \\in \\mathcal{P}$で同時整化（\`Carries\`）が可能となる最小の$e_\\ell \\ge 0$とそれを達成する行列$u^{(\\ell)} \\in M_2(\\mathbb{Z}) \\subseteq M_2(\\mathcal{O}_\\iota)$を求め、$\\operatorname{IndexLe}(y, \\delta)$を満たす最小の$\\delta$を決定せよ。

2. 一般の定義 74.3において、全素数$\\ell \\in \\mathcal{P}$で$e_\\ell := \\frac{1}{\\ell^2 \\log \\ell} > 0$と定めると、$(e_\\ell)_{\\ell \\in \\mathcal{P}}$は有限台をもたないにもかかわらず、任意の有限集合$U \\subset \\mathcal{P}$について$\\sum_{\\ell \\in U} e_\\ell \\log \\ell < 1$を満たすことを示せ。

   また一般のデータ$D$において、$y = (y_1, \\dots, y_n) \\in \\mathcal{H}_0^n$が$\\operatorname{IndexLe}(y, \\delta)$を満たし、整数行列$A = (A_{kj}) \\in M_n(\\mathbb{Z})$（$d_0 := \\lvert\\det A\\rvert \\in \\mathbb{N}$）と$y' = (y_1', \\dots, y_n') \\in \\mathcal{H}_0^n$に対して$y_k = \\sum_{j=1}^n A_{kj} y_j'$（$1 \\le k \\le n$）が成り立つならば、$\\operatorname{IndexLe}(y', \\delta + \\log d_0)$が成り立つことを証明せよ。

::: details ヒント
1. $\\ell = 2, 3$では$\\gcd(5, \\ell) = 1$ゆえ$\\Theta_1$と$\\Theta_\\xi$の双方を同時に整化する必要があり、一方$\\ell = 5$では$\\Theta_\\xi$が条件から外れる点に注意して座標行列の行列式を$\\ell$進絶対値で評価します。
2. 前半は$\\sum_{n=2}^\\infty \\frac{1}{n^2} < \\sum_{n=2}^\\infty \\frac{1}{(n - 1)n}$の望遠鏡和で評価し、後半は$y$を整化する行列$u \\in M_n(\\mathcal{O}_\\iota)$に$A$を右から掛けて行列式の乗法性$\\lvert\\iota(\\det(uA))\\rvert_\\ell = \\lvert\\iota(\\det u)\\rvert_\\ell \\lvert d_0\\rvert_\\ell$を調べます。
:::

::: details 解答
1. $\\Theta_1, \\Theta_\\xi$による$y_1, y_2$の像は

   $$
   \\begin{aligned}
   \\Theta_1 y_1 &= \\begin{pmatrix} 1/6 \\\\ 0 \\end{pmatrix}, &
   \\Theta_1 y_2 &= \\begin{pmatrix} 1/6 \\\\ 1/3 \\end{pmatrix}, \\\\
   \\Theta_\\xi y_1 &= \\begin{pmatrix} 1/6 \\\\ 0 \\end{pmatrix}, &
   \\Theta_\\xi y_2 &= \\begin{pmatrix} 7/30 \\\\ 1/2 \\end{pmatrix}
   \\end{aligned}
   $$

   である。これらを行に並べた座標行列（行結合$u_{i1} y_1 + u_{i2} y_2$に合わせる）は

   $$
   \\begin{aligned}
   Y_1 &:= \\begin{pmatrix} 1/6 & 0 \\\\ 1/6 & 1/3 \\end{pmatrix}, \\\\
   Y_\\xi &:= \\begin{pmatrix} 1/6 & 0 \\\\ 7/30 & 1/2 \\end{pmatrix}
   \\end{aligned}
   $$

   であり、$\\det Y_1 = \\frac{1}{18}$、$\\det Y_\\xi = \\frac{1}{12}$となる。各素数$\\ell$と$\\iota \\mid \\ell$ごとに最小の$e_\\ell \\ge 0$を調べる。

   - **$\\ell = 2$**：
     $\\gcd(5, 2) = 1$ゆえ$u \\in M_2(\\mathcal{O}_\\iota)$は$u Y_1, u Y_\\xi \\in M_2(\\mathcal{O}_\\iota)$の双方を要する。よって$\\det(u Y_\\xi) \\in \\mathcal{O}_\\iota$より$1 \\ge \\lvert\\iota(\\det(u Y_\\xi))\\rvert_2 = 4\\lvert\\iota(\\det u)\\rvert_2$となり、$\\lvert\\iota(\\det u)\\rvert_2 \\le 2^{-2}$すなわち$e_2 \\ge 2$が必須である。逆に$u^{(2)} := 2I_2$をとれば$2\\Theta_1 y_1, 2\\Theta_1 y_2, 2\\Theta_\\xi y_1, 2\\Theta_\\xi y_2$の各成分の既約分母はいずれも$15$の約数（奇数）ゆえ$\\mathcal{O}_\\iota^2$に属し、$\\lvert\\iota(\\det u^{(2)})\\rvert_2 = \\lvert 4\\rvert_2 = 2^{-2}$を達成する。よって最小値は$e_2 = 2$。
   - **$\\ell = 3$**：
     $\\gcd(5, 3) = 1$ゆえ再び両方が対象になる。$u Y_1 \\in M_2(\\mathcal{O}_\\iota)$より$1 \\ge \\lvert\\iota(\\det(u Y_1))\\rvert_3 = 9\\lvert\\iota(\\det u)\\rvert_3$、よって$e_3 \\ge 2$が必要である。$u^{(3)} := 3I_2$をとると$3\\Theta_1 y_1, 3\\Theta_1 y_2, 3\\Theta_\\xi y_1, 3\\Theta_\\xi y_2$の各成分の既約分母はいずれも$10$の約数（$3$と互いに素）で$\\mathcal{O}_\\iota^2$に入り、$\\lvert\\iota(\\det u^{(3)})\\rvert_3 = \\lvert 9\\rvert_3 = 3^{-2}$を達成する。よって最小値は$e_3 = 2$。
   - **$\\ell = 5$**：
     $\\gcd(5, 5) = 5 > 1$より$\\Theta_\\xi$は条件から外れ、$\\Theta_1$のみを見ればよい。$\\Theta_1 y_k$の分母$3, 6$は$5$と互いに素なのですでに$\\mathcal{O}_\\iota^2$に属し、$u^{(5)} := I_2$で最小値$e_5 = 0$。
   - **$\\ell \\ge 7$**：
     全分母$2, 3, 6, 15, 30$が$\\ell$と互いに素ゆえ$u^{(\\ell)} := I_2$で最小値$e_\\ell = 0$。

   以上より最小の$\\delta$は$2\\log 2 + 2\\log 3 = \\log 36$である。

2. **有限台でない指数族の和評価**：
   任意の有限集合$U \\subset \\mathcal{P}$に対し、$\\ell \\ge 2$で$\\frac{1}{\\ell^2} < \\frac{1}{(\\ell - 1)\\ell} = \\frac{1}{\\ell - 1} - \\frac{1}{\\ell}$が成り立つ。$N := \\max(U \\cup \\{2\\})$とおくと、

   $$
   \\begin{aligned}
   \\sum_{\\ell \\in U} e_\\ell \\log \\ell
   &= \\sum_{\\ell \\in U} \\frac{1}{\\ell^2} \\le \\sum_{n=2}^N \\frac{1}{n^2} \\\\
   &< \\sum_{n=2}^N \\left(\\frac{1}{n - 1} - \\frac{1}{n}\\right)
   = 1 - \\frac{1}{N} < 1
   \\end{aligned}
   $$

   となるため、全素数で$e_\\ell > 0$でも任意有限和が$1$未満に抑えられる。

   **整数線形変換による$\\operatorname{IndexLe}$の保存**：
   仮定$\\operatorname{IndexLe}(y, \\delta)$より条件(i), (ii)を満たす非負実数族$(e_\\ell)_{\\ell \\in \\mathcal{P}}$がとれる。各$\\ell \\in \\mathcal{P}$に$e_\\ell' := e_\\ell + \\nu_\\ell(d_0) \\ge 0$（$\\nu_\\ell(d_0)$は$d_0 = \\lvert\\det A\\rvert \\in \\mathbb{N}$の$\\ell$進付値）を定めると、$d_0 = \\prod_{\\ell \\in \\mathcal{P}} \\ell^{\\nu_\\ell(d_0)}$（<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->）より任意の有限集合$U \\subset \\mathcal{P}$に対し

   $$
   \\begin{aligned}
   \\sum_{\\ell \\in U} e_\\ell' \\log \\ell
   &= \\sum_{\\ell \\in U} e_\\ell \\log \\ell + \\sum_{\\ell \\in U} \\nu_\\ell(d_0)\\log \\ell \\\\
   &\\le \\delta + \\log d_0
   \\end{aligned}
   $$

   が成り立つ。

   次に任意の$\\ell \\in \\mathcal{P}$と$\\iota \\mid \\ell$を固定し、$y$に対する同時整化行列$u = (u_{ik}) \\in M_n(\\mathcal{O}_\\iota)$（$\\lvert\\iota(\\det u)\\rvert_\\ell \\ge \\ell^{-e_\\ell}$）をとって$u' := u A \\in M_n(\\mathcal{O}_\\iota)$とおく（$A \\in M_n(\\mathbb{Z}) \\subseteq M_n(\\mathcal{O}_\\iota)$）。任意の$1 \\le i \\le n$について

   $$
   \\begin{aligned}
   \\sum_{j=1}^n u'_{ij} y_j'
   &= \\sum_{j=1}^n \\left(\\sum_{k=1}^n u_{ik} A_{kj}\\right)y_j' \\\\
   &= \\sum_{k=1}^n u_{ik} \\left(\\sum_{j=1}^n A_{kj} y_j'\\right)
   = \\sum_{k=1}^n u_{ik} y_k
   \\end{aligned}
   $$

   ゆえ、この行結合は定義 74.3 (1)の意味で$\\iota$-整である。さらに$\\lvert\\iota(d_0)\\rvert_\\ell = \\ell^{-\\nu_\\ell(d_0)}$から

   $$
   \\begin{aligned}
   \\lvert\\iota(\\det u')\\rvert_\\ell
   &= \\lvert\\iota(\\det u)\\rvert_\\ell\\,\\lvert\\iota(\\det A)\\rvert_\\ell \\\\
   &\\ge \\ell^{-e_\\ell} \\cdot \\ell^{-\\nu_\\ell(d_0)} = \\ell^{-e_\\ell'}
   \\end{aligned}
   $$

   を得る。したがって$\\operatorname{IndexLe}(y', \\delta + \\log d_0)$が成り立つ。$\\blacksquare$
:::

---

<a id="exr-74-3"></a>
### 問題 74.3（計算・証明｜★★★）
本編<!--ref:covolume-simultaneous-index#lem-74-1|第{n}章 §{n}.3 補題 {n}.1-->[第74章 §74.3 補題 74.1](../chapters/ch74-gram-determinant-and-simultaneous-index.md#lem-74-1)<!--/ref-->の仕組みを確かめるため、$\\alpha := \\sqrt[3]{2} \\in \\mathbb{R}_{>0}$、$\\omega := e(1/3) = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$、および体$F_0 := \\mathbb{Q}(\\alpha, \\omega) \\subset \\mathbb{C}$を考える。

1. 拡大次数が$[F_0 : \\mathbb{Q}] = 6$であり、$\\sigma_0(\\alpha) = \\omega\\alpha$かつ$\\sigma_0(\\omega) = \\omega$を満たす体自己同型$\\sigma_0 \\in \\operatorname{Aut}(F_0)$がただ$1$つ存在することを<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->・<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref-->・<!--ref:polynomial-rings#thm-32-1|定理 {n}.1-->[定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref-->を用いて証明せよ。

   また$\\sigma_0'(w) := \\overline{\\sigma_0(\\overline{w})}$（$w \\in F_0$）が$\\sigma_0'(\\alpha) = \\omega^2\\alpha \\ne \\sigma_0(\\alpha)$を満たすことを示し、$H = I_2$のもとで$z_1 := (\\alpha, 1)^{\\mathsf{T}},\\ z_2 := (1, 1)^{\\mathsf{T}} \\in F_0^2$に対して$\\det G_{\\mathrm{id}}$、$\\sigma_0(\\det G_{\\mathrm{id}})$、$\\det G_{\\sigma_0}$、$\\det G_{\\sigma_0'}$を計算し、$\\det G_{\\mathrm{id}} < \\lvert\\sigma_0(\\det G_{\\mathrm{id}})\\rvert$と$\\lvert\\sigma_0(\\det G_{\\mathrm{id}})\\rvert^2 = \\det G_{\\sigma_0'}\\det G_{\\sigma_0}$を確かめよ。

2. 補題 74.1の有理行列仮定を外し、実対称行列$H_{\\mathrm{irr}} := \\begin{pmatrix} 2 & \\alpha \\\\ \\alpha & 1 \\end{pmatrix}$による次元$K = 2$の座標空間上の内積と$n = 1$本の有理ベクトル$z := (1, -1)^{\\mathsf{T}} \\in \\mathbb{Q}^2$を考える。

   $H_{\\mathrm{irr}}$が$\\mathbb{C}^2$上の正定値エルミート内積を定めることを証明し、任意の$\\tau \\in \\operatorname{Aut}(\\mathbb{C})$で$z_\\tau^* H_{\\mathrm{irr}} z_\\tau = 3 - 2\\alpha < 1$となるにもかかわらず、本編<!--ref:covolume-simultaneous-index#sec-74-3|§{n}.3-->[§74.3](../chapters/ch74-gram-determinant-and-simultaneous-index.md#sec-74-3)<!--/ref-->と同様に[\`[MilneFT22]\`](../references/bibliography.md#bib-milneft22)で$\\sigma_0$を$\\mathbb{C}$へ延長した$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$に対して$\\lvert\\sigma(z^* H_{\\mathrm{irr}} z)\\rvert > 4$となり補題 74.1の結論が成り立たないことを示せ。

::: details ヒント
1. $X^3 - 2 \\in \\mathbb{Q}[X]$には有理根の不在を、$Y^2 + Y + 1 \\in \\mathbb{Q}(\\alpha)[Y]$には$\\mathbb{Q}(\\alpha) \\subset \\mathbb{R}$に注目して<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)の割り算から既約性を示し、<!--ref:polynomial-rings#thm-32-1|定理 {n}.1-->[定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)と<!--ref:polynomial-rings#prop-32-1|命題 {n}.1-->[命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)で$\\mathbb{Q}(\\alpha)$・$F_0$・$\\sigma_0$を構成します。$F_0$は複素共役で閉じるため$\\sigma_0'$が$F_0$上で定義されます。
2. 平方完成で$H_{\\mathrm{irr}}$の正定値性と$2 - \\alpha^2 > 0$（$8 > 4$）を確認し、$z \\in \\mathbb{Q}^2$ゆえ任意の$\\tau$で$z_\\tau = z$となる一方、$\\sigma(z^* H_{\\mathrm{irr}} z)$には$\\sigma(\\alpha) = \\omega\\alpha$が効く点に注目します。
:::

::: details 解答
1. $f(X) := X^3 - 2 \\in \\mathbb{Q}[X]$が有理根$p/q$（$p \\in \\mathbb{Z},\\ q \\in \\mathbb{N},\\ \\gcd(p, q) = 1$）をもてば$p^3 = 2q^3$より$2 \\mid p$、さらに$2^3 \\mid 2q^3$より$2 \\mid q$となって矛盾する。$2, 3$次多項式が可約なら$1$次因子をもち<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)の割り算（因数定理）から係数体内に根をもつため、$f$は$\\mathbb{Q}[X]$上既約である。

   したがって<!--ref:polynomial-rings#thm-32-1|第{n}章 定理 {n}.1-->[第32章 定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)により$(X^3 - 2)$は$\\mathbb{Q}[X]$の極大イデアルであり、代入準同型$\\operatorname{ev}_\\alpha\\colon \\mathbb{Q}[X] \\to \\mathbb{C}$の核は極大性から$\\ker(\\operatorname{ev}_\\alpha) = (X^3 - 2)$となる。<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)（第一同型定理）から$\\mathbb{Q}[X]/(X^3 - 2) \\xrightarrow{\\sim} \\mathbb{Q}[\\alpha] = \\mathbb{Q}(\\alpha)$が定まり、<!--ref:polynomial-rings#thm-32-1|定理 {n}.1-->[定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)（剰余類の次数$3$未満の一意代表）より$\\mathbb{Q}$-基底$(1, \\alpha, \\alpha^2)$すなわち$[\\mathbb{Q}(\\alpha) : \\mathbb{Q}] = 3$が従う。

   また$\\mathbb{Q}(\\alpha) \\subset \\mathbb{R}$であるから、$2$次多項式$g(Y) := Y^2 + Y + 1$の複素根$\\omega, \\omega^2$はいずれも非実数で、$\\mathbb{Q}(\\alpha)$に属さない。再び$1$次因子の不在と<!--ref:polynomial-rings#lem-32-2|補題 {n}.2-->[補題 32.2](../chapters/ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)から$g$は$\\mathbb{Q}(\\alpha)[Y]$上既約であり、代入$\\operatorname{ev}_\\omega\\colon \\mathbb{Q}(\\alpha)[Y] \\to \\mathbb{C}$へ<!--ref:polynomial-rings#thm-32-1|定理 {n}.1-->[定理 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#thm-32-1)<!--/ref--> (1)と<!--ref:polynomial-rings#prop-32-1|命題 {n}.1-->[命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)を適用すれば$\\mathbb{Q}(\\alpha)[Y]/(Y^2 + Y + 1) \\xrightarrow{\\sim} \\mathbb{Q}(\\alpha)[\\omega] = F_0$および$\\mathbb{Q}(\\alpha)$-基底$(1, \\omega)$（$[F_0 : \\mathbb{Q}(\\alpha)] = 2$）が得られる。よって$\\mathbb{Q}$-基底$\\{\\alpha^j \\omega^k : 0 \\le j \\le 2,\\ 0 \\le k \\le 1\\}$より$[F_0 : \\mathbb{Q}] = 6$である。

   次に代入準同型$\\psi_1\\colon \\mathbb{Q}[X] \\to F_0$（$X \\mapsto \\omega\\alpha$）は$(\\omega\\alpha)^3 - 2 = 0$と$(X^3 - 2)$の極大性から$\\ker\\psi_1 = (X^3 - 2)$となり、<!--ref:polynomial-rings#prop-32-1|命題 {n}.1-->[命題 32.1](../chapters/ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref--> (1)により単射$\\tau_1\\colon \\mathbb{Q}(\\alpha) \\hookrightarrow F_0$（$\\tau_1(\\alpha) = \\omega\\alpha$）を誘導する。さらに係数を$\\tau_1$で移して$Y \\mapsto \\omega$を代入する$\\psi_2\\colon \\mathbb{Q}(\\alpha)[Y] \\to F_0$では$\\omega^2 + \\omega + 1 = 0$と$(Y^2 + Y + 1)$の極大性から$\\ker\\psi_2 = (Y^2 + Y + 1)$となり、単射準同型$\\sigma_0\\colon F_0 \\to F_0$（$\\sigma_0(\\alpha) = \\omega\\alpha,\\ \\sigma_0(\\omega) = \\omega$）が定まる。有限次元$\\mathbb{Q}$-線形空間$F_0$上の単射$\\mathbb{Q}$-線形写像は全射でもあるため$\\sigma_0 \\in \\operatorname{Aut}(F_0)$であり、基底$\\{\\alpha^j \\omega^k\\}$上の値でただ$1$つに定まる。

   次に$\\overline{\\alpha} = \\alpha,\\ \\overline{\\omega} = \\omega^2 \\in F_0$ゆえ$F_0$は複素共役で閉じ、$\\sigma_0'(w) := \\overline{\\sigma_0(\\overline{w})}$（$w \\in F_0$）で定まる$\\sigma_0' \\in \\operatorname{Aut}(F_0)$は

   $$
   \\begin{aligned}
   \\sigma_0'(\\alpha) &= \\overline{\\sigma_0(\\alpha)} = \\overline{\\omega\\alpha} = \\omega^2\\alpha \\ne \\sigma_0(\\alpha), \\\\
   \\sigma_0'(\\omega) &= \\overline{\\sigma_0(\\omega^2)} = \\overline{\\omega^2} = \\omega
   \\end{aligned}
   $$

   を満たす。$G_{\\mathrm{id}} = \\begin{pmatrix} \\alpha^2 + 1 & \\alpha + 1 \\\\ \\alpha + 1 & 2 \\end{pmatrix}$より

   $$
   \\begin{aligned}
   \\det G_{\\mathrm{id}} &= 2(\\alpha^2 + 1) - (\\alpha + 1)^2 = (\\alpha - 1)^2, \\\\
   \\sigma_0(\\det G_{\\mathrm{id}}) &= (\\omega\\alpha - 1)^2
   \\end{aligned}
   $$

   となる。$1 + \\omega + \\omega^2 = 0$から$\\lvert\\sigma_0(\\det G_{\\mathrm{id}})\\rvert = \\lvert\\omega\\alpha - 1\\rvert^2 = (\\omega\\alpha - 1)(\\omega^2\\alpha - 1) = \\alpha^2 + \\alpha + 1$であり、$1 < \\alpha < 2$より$(\\alpha - 1)^2 < 1 < \\alpha^2 + \\alpha + 1$すなわち$\\det G_{\\mathrm{id}} < \\lvert\\sigma_0(\\det G_{\\mathrm{id}})\\rvert$が成り立つ。

   一方、$G_{\\sigma_0} = \\begin{pmatrix} \\alpha^2 + 1 & \\omega^2\\alpha + 1 \\\\ \\omega\\alpha + 1 & 2 \\end{pmatrix}$と$G_{\\sigma_0'} = \\begin{pmatrix} \\alpha^2 + 1 & \\omega\\alpha + 1 \\\\ \\omega^2\\alpha + 1 & 2 \\end{pmatrix}$からは

   $$
   \\begin{aligned}
   \\det G_{\\sigma_0} &= \\det G_{\\sigma_0'} \\\\
   &= 2(\\alpha^2 + 1) - (\\omega\\alpha + 1)(\\omega^2\\alpha + 1) \\\\
   &= 2\\alpha^2 + 2 - (\\alpha^2 - \\alpha + 1) = \\alpha^2 + \\alpha + 1
   \\end{aligned}
   $$

   を得るため、$\\lvert\\sigma_0(\\det G_{\\mathrm{id}})\\rvert^2 = (\\alpha^2 + \\alpha + 1)^2 = \\det G_{\\sigma_0'}\\det G_{\\sigma_0}$が成立する。

2. 任意の$w = (w_1, w_2)^{\\mathsf{T}} \\in \\mathbb{C}^2$に対し平方完成すると、

   $$
   \\begin{aligned}
   w^* H_{\\mathrm{irr}} w
   &= 2\\lvert w_1\\rvert^2 + 2\\alpha\\operatorname{Re}(\\overline{w_1}w_2) + \\lvert w_2\\rvert^2 \\\\
   &= \\bigl(2 - \\alpha^2\\bigr)\\lvert w_1\\rvert^2 + \\lvert \\alpha w_1 + w_2\\rvert^2
   \\end{aligned}
   $$

   が成り立つ。$2^3 = 8 > 4 = (\\alpha^2)^3$より$2 - \\alpha^2 > 0$ゆえ、$w^* H_{\\mathrm{irr}} w \\ge 0$かつ等号は$w = \\mathbf{0}$に限る。よって$H_{\\mathrm{irr}}$は正定値エルミート内積を定める。

   $z = (1, -1)^{\\mathsf{T}} \\in \\mathbb{Q}^2$は任意の$\\tau \\in \\operatorname{Aut}(\\mathbb{C})$で固定される（$z_\\tau = z$）ため、

   $$
   z_\\tau^* H_{\\mathrm{irr}} z_\\tau
   = (1, -1)\\begin{pmatrix} 2 & \\alpha \\\\ \\alpha & 1 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}
   = 3 - 2\\alpha
   $$

   は$\\tau$に依らず一定である。$1 < \\alpha < \\frac{3}{2}$（$1 < 2 < \\frac{27}{8}$）より$0 < 3 - 2\\alpha < 1$ゆえ、全$\\tau \\in \\operatorname{Aut}(\\mathbb{C})$で$\\det G_\\tau(z) = 3 - 2\\alpha < 1 = \\exp(0)$が成り立つ。

   ところが<!--ref:covolume-simultaneous-index#sec-74-3|§{n}.3-->[§74.3](../chapters/ch74-gram-determinant-and-simultaneous-index.md#sec-74-3)<!--/ref-->と同様に[\`[MilneFT22]\`](../references/bibliography.md#bib-milneft22)（Theorem 9.13, Proposition 9.16, Theorem 6.6）で$\\sigma_0$を$\\mathbb{C}$へ延長した$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$（$\\sigma(\\alpha) = \\omega\\alpha$）を$\\det G_{\\mathrm{id}}(z) = 3 - 2\\alpha$に施すと、$\\sigma(3 - 2\\alpha) = 3 - 2\\omega\\alpha = (3 + \\alpha) - i\\sqrt{3}\\alpha$となり、$\\alpha > 1$より

   $$
   \\begin{aligned}
   \\lvert\\sigma(3 - 2\\alpha)\\rvert^2
   &= (3 + \\alpha)^2 + 3\\alpha^2 \\\\
   &= 9 + 6\\alpha + 4\\alpha^2 > 19 > 16
   \\end{aligned}
   $$

   すなわち$\\lvert\\sigma(\\det G_{\\mathrm{id}}(z))\\rvert > 4 > 1 = \\exp(0)$となって補題 74.1の結論は成り立たない。これは$H_{\\mathrm{irr}}$が有理成分でないため$\\sigma$が$\\alpha$をも動かし、混合グラム行列$z_{\\sigma'}^* H_{\\mathrm{irr}} z_\\sigma$にならなかったことによる。$\\blacksquare$
:::
`,n={};export{n as figures,e as rawExerciseMarkdown,$ as rawMarkdown};
