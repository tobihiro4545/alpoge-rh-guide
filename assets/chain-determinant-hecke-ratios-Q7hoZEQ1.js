const $=`# 第<!--chnum:chain-determinant-hecke-ratios-->77<!--/chnum-->章 比較リフトと鎖のグラム行列式比——部分ヘッケ$L$値比と比較作用素の積公式

前章<!--ref:doubling-rallis#thm-76-2|第{n}章 §{n}.3 定理 {n}.2-->[第76章 §76.3 定理 76.2](./ch76-doubling-method-and-rallis-formula.md#thm-76-2)<!--/ref-->（式\`(76.1)\`）および<!--ref:doubling-rallis#thm-76-3|§{n}.4 定理 {n}.3-->[§76.4 定理 76.3](./ch76-doubling-method-and-rallis-formula.md#thm-76-3)<!--/ref-->（式\`(76.2)\`）により、ヴェイユデータ（\`WeilData\`）やユニモジュラー指定データ、分離条件\`IsSharp\`・急減少性・右$J$-不変性などの前提のもと、安定範囲$u > 2n$では$2$つのテータリフトの内積が無限素点の連続積分と有限アデールのラリス級数$\\mathcal{R}y$の作用へ分離された。とくに<!--ref:doubling-rallis#sec-76-2|第{n}章 §{n}.2-->[第76章 §76.2](./ch76-doubling-method-and-rallis-formula.md#sec-76-2)<!--/ref-->の有限巡回群$C_4$の類比を思い浮かべれば、可換な$1$次元ユニタリ群$\\mathrm{U}(1)$上の定数関数$1$では$\\mathcal{R}1$が単一のスカラー倍へ落ちて$L$値を直接取り出せるように見える。

ところが<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->で無捻り像$\\Theta_1 y$の上界と同時整化指数を得た列$y$を捻り像$\\Theta_\\xi y$と比べるには、前章までの道具だけでは$2$つの壁を越えられない。第$1$に、$n = 1$の$\\mathrm{U}(1)$から階数$u = 2z$への補助リフトでさえ、境界点$z = 1$では$u = 2 = 2n$となって安定範囲$u > 2n$の外に出てしまい、オイラー積の収束域$\\operatorname{Re}(z) > 1$からも外れる。第$2$に、<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->の下段の鎖は非可換な高階ユニタリ群を渡り、しかも途中の保型形式空間はどの段も同次元という保証がないため、$1$次元指標で同時対角化することも正方行列の行列式積法則$\\det(AB) = \\det A\\det B$を段ごとに直接使うこともできず、グラム行列式$Z(\\xi)$が$0$に潰れない保証すらない。

そこで本章では次の問いに答える：個々の保型形式の内積を一つずつ計算せずに、なぜ鎖のグラム行列式の正値性$Z(\\xi) > 0$を確定させたうえで逆比$Z(1)/Z(\\xi)$から素数ごとの局所因子を取り出せるのか。ここで外部入力の範囲を先に添えておくと、$z > 1$での補助リフトの真空和公式（定理 77.1）と、正値性$Z(\\xi) > 0,\\ Z_j(\\xi^j) > 0$および比較用リフトへの因数分解（定理 77.2、ならびに比較作用素の引き戻し関係と部分ヘッケ$L$値比表示）は短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から受け取り、基礎体素点ごとのオイラー積の集約（命題 77.1）や比較作用素の積公式（定理 77.3）から逆比を整理する計算は本書で示す。

まず<!--ref:chain-determinant-hecke-ratios#sec-77-1|§{n}.1-->[§77.1](#sec-77-1)<!--/ref-->で$1$次元補助リフトの真空和から部分ヘッケ$L$関数が出る条件と分岐素点・境界点$z = 1$の扱いを確かめる。次に<!--ref:chain-determinant-hecke-ratios#sec-77-2|§{n}.2-->[§77.2](#sec-77-2)<!--/ref-->で鎖とは別に組む$m$個の比較用リフトに関する定理 77.2を受け取って正値性と比$Z(\\xi)/Z(1)$の分解を確認し、<!--ref:chain-determinant-hecke-ratios#sec-77-3|§{n}.3-->[§77.3](#sec-77-3)<!--/ref-->で定理 77.3を証明して逆比$Z(1)/Z(\\xi)$の$3$因子の向きを導く。

---

<a id="sec-77-1"></a>
## §77.1 補助リフトの真空和と部分ヘッケ$L$値

::: prereq
### 平方剰余の相互法則と2次体の素数分解 | <!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->・<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->
奇素数に対するルジャンドル記号の相互法則・第$2$補充法則、および$2$次体における素数の分解・不活性・分岐。

### イデール類指標と$\\mathbb{Q}(i)$の無限位数ヘッケ量指標 | <!--ref:hecke-l-functions#def-57-1|第{n}章 定義 {n}.1-->[第57章 定義 57.1](./ch57-hecke-characters-and-l-functions.md#def-57-1)<!--/ref-->・<!--ref:hecke-l-functions#prop-57-1|命題 {n}.1-->[命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->
イデール類指標と量指標の対応、および$\\mathbb{Q}(i)$上の$\\psi_{\\mathrm{H}}((\\alpha)) = (\\alpha/\\lvert\\alpha\\rvert)^4$の素イデアルでの値。

### ヘッケ$L$関数とオイラー積 | <!--ref:hecke-l-functions#def-57-2|第{n}章 定義 {n}.2-->[第57章 定義 57.2](./ch57-hecke-characters-and-l-functions.md#def-57-2)<!--/ref-->・<!--ref:hecke-l-functions#prop-57-2|命題 {n}.2-->[命題 57.2](./ch57-hecke-characters-and-l-functions.md#prop-57-2)<!--/ref-->
ヘッケ$L$関数$L(z, \\psi_{\\mathrm{H}})$の定義、$\\operatorname{Re}(z) > 1$での絶対収束・非零性とオイラー積表示。

### ラリス内積公式とラリス級数への分離 | <!--ref:doubling-rallis#thm-76-2|第{n}章 §{n}.3 定理 {n}.2-->[第76章 §76.3 定理 76.2](./ch76-doubling-method-and-rallis-formula.md#thm-76-2)<!--/ref-->・<!--ref:doubling-rallis#thm-76-3|§{n}.4 定理 {n}.3-->[§76.4 定理 76.3](./ch76-doubling-method-and-rallis-formula.md#thm-76-3)<!--/ref-->
安定範囲$u > 2n$でのラリス内積公式(76.1)と、条件\`IsSharp\`による実積分およびラリス級数$\\mathcal{R}y$への分離(76.2)。
:::

### ノルム1トーラスの指標移送と部分$L$関数

$1$次元エルミート空間のユニタリ群$\\mathrm{U}(1)$（ノルム$1$トーラス、有理点は$\\{x \\in E^\\times : \\tau_E(x)x = 1\\}$）は可換群である。一般の$\\mathrm{U}(1)$保型指標$\\nu$に対して<!--ref:doubling-rallis#thm-76-3|第{n}章 §{n}.4 定理 {n}.3-->[第76章 §76.4 定理 76.3](./ch76-doubling-method-and-rallis-formula.md#thm-76-3)<!--/ref-->の式\`(76.2)\`で分離したラリス級数$(\\mathcal{R}y)(g) = \\sum_t \\operatorname{mc}(t)\\,y(gt)$を作用させると、$\\nu(gt) = \\nu(g)\\nu(t)$より固有値は$\\sum_t \\operatorname{mc}(t)\\,\\nu(t)$となり、無条件に$\\nu(t)$を含まない和になるわけではない。これに対し、**ルーク・サーナウ**（Luke Sernau）らによる短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`Lib/SiegelWeil/UnramifiedSeries/RallisSeries.lean\`における**真空和**（\`vacuumSum\`）は定数関数$1$を入力にとったときの和$\\sum_t \\operatorname{mc}(t)$である。後述の定理 77.1では、行列係数$\\operatorname{mc}(t)$を決めるヴェイユ表現側の指標$b$に分裂指標$\\upsilon$でずらした$b = \\nu\\upsilon^z$をとり、その真空和$\\sum_t \\operatorname{mc}(t)$を評価することで$\\nu$に付随する$L$値を取り出す。

この真空和をヘッケ$L$関数で表すため、$\\mathrm{U}(1)$の保型指標$\\nu$をヒルベルトの定理$90$型の移送写像（ベースチェンジ）

$$
\\widetilde{\\nu}(x) := \\nu\\!\\left(\\frac{x}{\\tau_E(x)}\\right) \\qquad (x \\in \\mathbb{A}_E^\\times)
$$

によって$E$のイデール類指標（<!--ref:hecke-l-functions#def-57-1|第{n}章 定義 {n}.1-->[第57章 定義 57.1](./ch57-hecke-characters-and-l-functions.md#def-57-1)<!--/ref-->および<!--ref:hecke-l-functions#sec-57-1|§{n}.1-->[§57.1](./ch57-hecke-characters-and-l-functions.md#sec-57-1)<!--/ref-->）へ移す。主元$\\alpha \\in E^\\times$に対して$\\alpha/\\tau_E(\\alpha) \\in \\mathrm{U}(1)(F)$ゆえ$\\widetilde{\\nu}$は主イデール上自明である（たとえば$E = \\mathbb{Q}(i)$で$\\alpha = 2 + i$を試すと$\\alpha/\\overline{\\alpha} = \\frac{3 + 4i}{5} \\in \\mathrm{U}(1)(\\mathbb{Q})$となり$\\widetilde{\\nu}(2 + i) = 1$と消える）。以下では記号$\\nu$や$\\widetilde{\\nu}$と$L$関数の値とを区別しつつ、移送指標$\\widetilde{\\nu}$の$L$関数を$L(z, \\nu) := L(z, \\widetilde{\\nu})$と記す。

さらに$E$の有限素点の有限集合$S$に対して、記号$L^S(z, \\nu)$は**$S$だけでなくその複素共役$\\tau_E(S)$に属する素点も合わせた$S \\cup \\tau_E(S)$の局所因子を除いた部分$L$関数**として定義する<!--mn:mn-77-1-->（たとえば$5\\mathbb{Z}[i] = \\mathfrak{p}_5\\overline{\\mathfrak{p}}_5$で$S = \\{\\mathfrak{p}_5\\}$をとると$S \\cup \\tau_E(S) = \\{\\mathfrak{p}_5, \\overline{\\mathfrak{p}}_5\\}$の両素点が除かれる）。

::: margin mn-77-1 | 共役素点を含む除外規約 | 局所因子を除いた部分$L$関数
$w \\in S$の共役$\\tau_E(w)$は$\\mathrm{U}(1)(F_v)$の局所構造では同じ$F$の素点$v$の上に載っています。そのため$\\mathrm{U}(1)$の局所因子を1つ落とすと$E$側では$w$と$\\tau_E(w)$の双方を除くことになります。
:::

一般のヘッケ$L$関数（<!--ref:hecke-l-functions#def-57-2|第{n}章 定義 {n}.2-->[第57章 定義 57.2](./ch57-hecke-characters-and-l-functions.md#def-57-2)<!--/ref-->）では、$\\widetilde{\\nu}$の分岐素点$w$（単数群$\\mathcal{O}_{E_w}^\\times$上で$\\widetilde{\\nu}$が非自明な素点）における本来の局所オイラー因子は$1$であり、完備化$E_w$の一様化元$\\varpi_w$の選び方に依存する素朴な因子$(1 - \\widetilde{\\nu}(\\varpi_w)(\\mathrm{N}w)^{-z})^{-1}$とは異なる。したがって**$S \\cup \\tau_E(S)$によって$\\widetilde{\\nu}$の分岐素点をすべて取り除いた場合**（すなわちすべての$w \\notin S \\cup \\tau_E(S)$で$\\widetilde{\\nu}$が未分岐であり、$\\widetilde{\\nu}(\\varpi_w)$が一様化元の選び方に依らない場合）に、部分$L$関数は未分岐オイラー積

$$
L^S(z, \\nu) = \\prod_{w \\notin S \\cup \\tau_E(S)} \\left(1 - \\frac{\\widetilde{\\nu}(\\varpi_w)}{(\\mathrm{N}w)^z}\\right)^{-1} \\qquad (\\operatorname{Re}(z) > 1)
$$

と一致する（$S \\cup \\tau_E(S)$の外に$\\widetilde{\\nu}$の分岐素点が残っている場合は、分岐素点の本来の局所因子が$1$になるためこの素朴な未分岐オイラー積と混同してはならない）。なお$z > 1$の実点では<!--ref:hecke-l-functions#prop-57-2|第{n}章 命題 {n}.2-->[第57章 命題 57.2](./ch57-hecke-characters-and-l-functions.md#prop-57-2)<!--/ref--> (1)よりこの積は絶対収束して非零となる。一方、境界点$z = 1$は絶対収束域に入らないため、次節で$z = 1$の値を扱う際には使う指標に対して実軸上の右極限$\\lim_{\\sigma \\to 1+} L^S(\\sigma, \\nu)$として評価する。

### 真空和のオイラー積商公式と分岐素点の注意

$n = 1$の$\\mathrm{U}(1)$から階数$u = 2z$の標準総正定値空間$\\mathrm{U}(2z)$への補助リフトに<!--ref:doubling-rallis#thm-76-2|第{n}章 定理 {n}.2-->[第76章 定理 76.2](./ch76-doubling-method-and-rallis-formula.md#thm-76-2)<!--/ref-->・<!--ref:doubling-rallis#thm-76-3|定理 {n}.3-->[定理 76.3](./ch76-doubling-method-and-rallis-formula.md#thm-76-3)<!--/ref-->を適用する際には、前章<!--ref:doubling-rallis#sec-76-3|§{n}.3-->[§76.3](./ch76-doubling-method-and-rallis-formula.md#sec-76-3)<!--/ref-->のヴェイユデータ（\`WeilData\`）を前提としたうえで、整数パラメータ$z$が十分条件$u > 2n$を満たすかを確認しなければならない。整数$z \\ge 2$では$u = 2z \\ge 4 > 2 = 2n$となって安定範囲に入るが、**$z = 1$では$u = 2 = 2n$となって安定範囲$u > 2n$の外に出る**うえ、オイラー積の絶対収束域$\\operatorname{Re}(z) > 1$の境界上にも位置する。したがって以下の[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`SharpData.lean\`）の宣言\`vacuumSum_eq_L_div_eulerProd\`は\`WeilData\`と整数$z > 1$（$z \\ge 2$）のもとで成り立ち、$z = 1$の項は次節で右極限と別の周期計算により補う。

<a id="thm-77-1"></a>
> **定理 77.1（$1$次元補助リフトの真空和と部分ヘッケ$L$値）**
> <!--ref:doubling-rallis#sec-76-3|第{n}章 §{n}.3-->[第76章 §76.3](./ch76-doubling-method-and-rallis-formula.md#sec-76-3)<!--/ref-->のヴェイユデータ（\`WeilData\`、とくにCM体$E$は原始$5040$乗根を含み$E/F$はすべての有限素点で不分岐）を仮定する。整数$z > 1$、$E$の有限素点の有限集合$S$、および$\\mathrm{U}(1)$の保型指標$\\nu$をとり、$\\nu$が指定された無限重み条件（\`HasWeight\`）を満たし、剰余指標が$S$の外で自明であると仮定する（したがって$\\widetilde{\\nu}$は$S \\cup \\tau_E(S)$の外で未分岐である）。このとき[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の分裂指標$\\upsilon$を用いて指標$b = \\nu\\upsilon^z$から作る$n = 1,\\ u = 2z$の補助リフトの$S \\cup \\tau_E(S)$外真空和（\`vacuumSum\`）は、
>
> $$
> \\frac{L^S(z, \\nu^{-1})}{\\displaystyle\\prod_{w \\notin S \\cup \\tau_E(S)} \\bigl(1 - s_w (\\mathrm{N}w)^{-z}\\bigr)^{-1}}
> \\tag{77.1}
> $$
>
> に等しい。ここで符号$s_w \\in \\{\\pm 1\\}$は、$\\tau_E(w) \\ne w$の共役対$\\{w, \\tau_E(w)\\}$では一方が$s_w = -1$・他方が$s_{\\tau_E(w)} = +1$であり、$\\tau_E(w) = w$なる自己共役素点では$s_w = +1$をとる。

定理 77.1の\`WeilData\`のもとでは$E/F$がすべての有限素点で不分岐であるため、基礎の総実体$F$の有限素点$v$は$E$で分解または不活性のいずれかになり、式\`(77.1)\`の分母は$S \\cup \\tau_E(S)$の下にある$F$の素点を除いた部分デデキントゼータ値$\\zeta_F(2z)$に一致する。その集約の仕組みを確かめるとともに、同じ符号規則のオイラー積を一般のCM二次拡大へ広げたときに分岐素点で何が起きるかを、独立した初等計算として示しておこう。

<a id="prop-77-1"></a>
> **命題 77.1（同じ符号規則のオイラー積の基礎体素点ごとの集約と分岐素点の例外）**
> 任意のCM体$E$とその総実部分体$F = E^+$（原始$5040$乗根の仮定は置かない）、$E$の有限素点の有限集合$S$、および実数$z > 1$に対し、定理 77.1と同じ符号規則（$\\tau_E(w) \\ne w$の共役対では$\\{s_w, s_{\\tau_E(w)}\\} = \\{-1, +1\\}$、$\\tau_E(w) = w$では$s_w = +1$）で定めたオイラー積$\\prod_{w \\notin S \\cup \\tau_E(S)} (1 - s_w (\\mathrm{N}w)^{-z})^{-1}$を$F$の有限素点$v$ごとに集約すると、$v$の上の素点が$S \\cup \\tau_E(S)$に属さないとき各局所因子は次の$3$通りに分類される（$z > 1$で絶対収束）。
>
> 1. **$v$が$E/F$で分解するとき**（$v\\mathcal{O}_E = w \\bar{w},\\ w \\ne \\bar{w},\\ \\mathrm{N}w = \\mathrm{N}\\bar{w} = \\mathrm{N}v$）：$\\{s_w, s_{\\bar{w}}\\} = \\{-1, +1\\}$より積は
>
>    $$
>    \\bigl(1 + (\\mathrm{N}v)^{-z}\\bigr)^{-1}\\bigl(1 - (\\mathrm{N}v)^{-z}\\bigr)^{-1} = \\bigl(1 - (\\mathrm{N}v)^{-2z}\\bigr)^{-1}.
>    $$
>
> 2. **$v$が$E/F$で不活性のとき**（$v\\mathcal{O}_E = w,\\ \\mathrm{N}w = (\\mathrm{N}v)^2$）：$s_w = +1$より因子は
>
>    $$
>    \\bigl(1 - (\\mathrm{N}v)^{-2z}\\bigr)^{-1}.
>    $$
>
> 3. **$v$が$E/F$で分岐するとき**（$v\\mathcal{O}_E = w^2,\\ \\mathrm{N}w = \\mathrm{N}v$）：$s_w = +1$より因子は
>
>    $$
>    \\bigl(1 - (\\mathrm{N}v)^{-z}\\bigr)^{-1} \\ne \\bigl(1 - (\\mathrm{N}v)^{-2z}\\bigr)^{-1}.
>    $$

**証明.** 剰余次数と絶対ノルムの関係から、(1)では$\\mathrm{N}w = \\mathrm{N}\\bar{w} = \\mathrm{N}v$かつ$\\{s_w, s_{\\bar{w}}\\} = \\{-1, +1\\}$ゆえ和差の積$(1 + x)(1 - x) = 1 - x^2$（$x = (\\mathrm{N}v)^{-z}$）により$(1 - (\\mathrm{N}v)^{-2z})^{-1}$を得る。(2)では$\\mathrm{N}w = (\\mathrm{N}v)^2$かつ$s_w = +1$から直接$(1 - (\\mathrm{N}v)^{-2z})^{-1}$となる。ところが(3)では$w = \\tau_E(w)$ゆえ$s_w = +1$かつ剰余次数$1$より$\\mathrm{N}w = \\mathrm{N}v$であり、$(1 - (\\mathrm{N}v)^{-z})^{-1}$が残る。$\\blacksquare$

定理 77.1では\`WeilData\`の仮定により(3)の分岐素点が現れないため、式\`(77.1)\`の分母は該当素点を除いた$\\zeta_F(2z)$になる。一方、原始$5040$乗根を含まない一般のCM拡大$E/F$でこの形式のオイラー積を計算する場合には、命題 77.1 (3)の通り**分岐素点を$S$で除かない限り**$\\zeta_F(2z)$の局所因子とは一致しない。

### ガウス数体 $\\mathbb{Q}(i)$ における $s = 2$ の部分オイラー積比の手計算

ガウス数体$E = \\mathbb{Q}(i)$（$F = \\mathbb{Q}$）は原始$5040$乗根を含まないため定理 77.1を直接適用する対象ではないが、式\`(77.1)\`の右辺と同じ形式のオイラー積商において「有限素点集合の除外」と「指標による捻り」が有限積の比にどう効くかを、**本番の許容捻りの条件外にある比較用の模型**で手計算してみよう。本番（<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->の\`MFoldTwist\`）では円分CM体上の分岐素点集合$Q$に共役素点と交わらない条件$Q \\cap \\tau_E(Q) = \\varnothing$を課すが、ここでは既習の$\\mathbb{Q}(i)$上の無限位数ヘッケ量指標$\\psi_{\\mathrm{H}}((\\alpha)) = (\\alpha/\\lvert\\alpha\\rvert)^4$（<!--ref:hecke-l-functions#prop-57-1|第{n}章 命題 {n}.1-->[第57章 命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->）に、素数$7$を法とするイデアルノルムのルジャンドル記号

$$
\\eta(\\mathfrak{a}) := \\left(\\frac{\\mathrm{N}\\mathfrak{a}}{7}\\right)
$$

を掛けた捻りをとる。$7 \\equiv 3 \\pmod 4$は$\\mathbb{Q}(i)$で不活性な自己共役素点（$(7) = \\tau_E((7))$）を与えるため、$Q = \\{(7)\\}$は$Q \\cap \\tau_E(Q) = \\varnothing$を満たさず本番の許容捻りとは異なる。さらに以下で計算するのは無限オイラー積全体ではなく、素数$p \\le 7$の$4$素数だけの有限部分積である点にも注意する。

いま$s = 2$において、捻り付き部分$L$関数（素点$(7)$の局所因子を除いたもの）と無捻り$L$関数（素点$(7)$の局所因子を残したもの）の比、すなわち「$7$の上の素点は分子では除き、分母では残す」オイラー積比の素数$p \\le 7$の寄与$r_p$を順に計算する。

- **$p = 2$（分岐）**：$2\\mathbb{Z}[i] = \\mathfrak{p}_2^2$、$\\mathfrak{p}_2 = (1 + i)$、$\\mathrm{N}(\\mathfrak{p}_2) = 2$。$\\eta(\\mathfrak{p}_2) = \\left(\\frac{2}{7}\\right) = +1$（$3^2 \\equiv 2 \\pmod 7$）ゆえ分子と分母の因子が一致し、$r_2 = 1$である。
- **$p = 3$（不活性）**：$(3)$は素イデアルで$\\mathrm{N}((3)) = 9$。$\\eta((3)) = \\left(\\frac{9}{7}\\right) = +1$より同じく$r_3 = 1$となる。
- **$p = 5$（分解）**：$5\\mathbb{Z}[i] = \\mathfrak{p}_5 \\overline{\\mathfrak{p}}_5$（$\\mathfrak{p}_5 = (2 + i)$）、$\\mathrm{N}(\\mathfrak{p}_5) = \\mathrm{N}(\\overline{\\mathfrak{p}}_5) = 5$、<!--ref:hecke-l-functions#prop-57-1|第{n}章 命題 {n}.1-->[第57章 命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref--> (2)より$\\psi_{\\mathrm{H}}(\\mathfrak{p}_5) = \\frac{-7 + 24i}{25}$、$\\psi_{\\mathrm{H}}(\\overline{\\mathfrak{p}}_5) = \\frac{-7 - 24i}{25}$である。両者の和は$-\\frac{14}{25}$、積は$\\frac{(-7)^2 + 24^2}{25^2} = 1$となる。さらに$\\eta(\\mathfrak{p}_5) = \\eta(\\overline{\\mathfrak{p}}_5) = \\left(\\frac{5}{7}\\right) = -1$である。よって$s = 2$（$5^{-2} = \\frac{1}{25}$）での対の$2$局所因子の逆数は、分母（無捻り）と分子（捻り）でそれぞれ

  $$
  \\begin{aligned}
  \\left(1 - \\frac{\\psi_{\\mathrm{H}}(\\mathfrak{p}_5)}{25}\\right)\\left(1 - \\frac{\\psi_{\\mathrm{H}}(\\overline{\\mathfrak{p}}_5)}{25}\\right)
  &= 1 - \\left(-\\frac{14}{25}\\right)\\frac{1}{25} + \\frac{1}{625} \\\\
  &= \\frac{640}{625}, \\\\
  \\left(1 - \\frac{\\eta(\\mathfrak{p}_5)\\psi_{\\mathrm{H}}(\\mathfrak{p}_5)}{25}\\right)\\left(1 - \\frac{\\eta(\\overline{\\mathfrak{p}}_5)\\psi_{\\mathrm{H}}(\\overline{\\mathfrak{p}}_5)}{25}\\right)
  &= 1 + \\left(-\\frac{14}{25}\\right)\\frac{1}{25} + \\frac{1}{625} \\\\
  &= \\frac{612}{625}
  \\end{aligned}
  $$

  となり、それらの逆数の比（捻り／無捻り）は

  $$
  \\begin{aligned}
  r_5
  &= \\frac{625/612}{625/640} \\\\
  &= \\frac{640}{612} \\\\
  &= \\frac{160}{153}
  \\end{aligned}
  $$

  である。
- **$p = 7$（不活性・分子から除外）**：$\\mathrm{N}((7)) = 49$かつ$\\psi_{\\mathrm{H}}((7)) = 1$ゆえ、分母の局所因子は$(1 - 49^{-2})^{-1} = \\frac{2401}{2400}$、分子は除外のため$1$であり、比は$r_7 = \\frac{2400}{2401}$となる。

したがって$p \\le 7$の部分積は

$$
r_2 r_3 r_5 r_7 = 1 \\cdot 1 \\cdot \\frac{160}{153} \\cdot \\frac{2400}{2401} = \\frac{128000}{122451}
$$

である（なおこれは$p \\le 7$の有限積であり、$p = 13$で$\\frac{7200}{7081}$が現れるような無限積全体とは別である。一般式と$p = 13, 17$の計算は<!--ex:chain-determinant-hecke-ratios#exr-77-1|問題 {n}.1-->[問題 77.1](../exercises/ex77.md#exr-77-1)<!--/ex-->で確かめる）。

---

<a id="sec-77-2"></a>
## §77.2 比較リフトと鎖のグラム行列式比

::: prereq
### 下段のテータリフト鎖と許容捻り | <!--ref:seesaw-theta-chains#sec-71-3|第{n}章 §{n}.3-->[第71章 §71.3](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-3)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-71-1|定理 {n}.1-->[定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->
下段のテータリフト鎖$\\iota_\\xi$、許容捻り$\\xi$（\`MFoldTwist\`）、および素点集合$Q$と$q = \\prod_{w \\in Q}\\mathrm{N}w$の条件。

### 中心直交射影 $e_0$ と目標形式空間 $\\mathcal{H}_0$ | <!--ref:second-moment-preimage#def-72-2|第{n}章 定義 {n}.2-->[第72章 定義 72.2](./ch72-second-moment-and-preimage-dimension.md#def-72-2)<!--/ref-->・<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->
中心冪等元が定める直交射影$e_0$、標的空間$\\mathcal{H}_0$（次元$d_T = \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$）、および定理B。

### 終点の類和内積と短い独立列の抽出 | <!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->・<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->
終点の標準類和内積規約、制限リフト$\\Theta_\\xi$、および短い独立列の解析的上界。

### 補助リフトの真空和と部分ヘッケ$L$関数 | <!--ref:chain-determinant-hecke-ratios#thm-77-1|§{n}.1 定理 {n}.1-->[§77.1 定理 77.1](#thm-77-1)<!--/ref-->
ノルム$1$トーラスの指標移送、$S \\cup \\tau_E(S)$を除く部分$L$関数$L^S(z, \\nu)$、および真空和公式(77.1)。
:::

### 鎖のグラム行列式 $Z(\\xi)$ とは別に用意する比較用リフト

<!--ch:behrend-iwasawa-tower..gram-upper-bound-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の全条件を満たすデータ$D$を固定する。<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->の標的空間を$\\mathcal{H}_0$とし、その次元を$d_T := \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$とおく。許容捻り$\\xi$は<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->の$m$重許容捻り（\`MFoldTwist\`）である。

すなわち$\\xi$は重み$0$の$\\mathrm{U}(1)$保型指標であり、有限素点の有限集合$Q$は$Q \\cap \\tau_E(Q) = \\varnothing$を満たし、$q := \\prod_{w \\in Q}\\mathrm{N}w$は$MN$と互いに素であり、各$w \\in Q$に指定する剰余指標の$1$乗から$m$乗までの各冪がいずれも非自明で、指定する剰余指標は$Q$の外で自明である（これにより$\\xi$は$Q \\cup \\tau_E(Q)$の外の有限素点の局所整単元上で自明となるが、$Q$の外で$\\xi$自体が自明になるわけではない）。

この$m$重条件により、$1 \\le j \\le m$の範囲で冪$\\eta = \\xi^j$をとっても指定剰余指標が非自明となる素点集合$Q$とノルム積$q$はそのまま保たれる（$Q = \\varnothing$では$q = 1$となり、$w \\in Q$に関する冪条件は空になるため自明指標$\\xi = 1$も含まれる）。

各許容捻り$\\xi$に対し、<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->の下段の鎖の合成$\\iota_\\xi$を$\\mathcal{H}_0$に制限した線形写像を$\\Theta_\\xi$と書き（<!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->）、$\\mathcal{H}_0$全体の$d_T$本の正規直交基底の像が定めるグラム行列式（外積ノルムの二乗）を

$$
Z(\\xi) := \\det(\\Theta_\\xi^* \\Theta_\\xi)
$$

とおく（比$Z(\\xi)/Z(1)$が$\\mathcal{H}_0$の任意の基底に対するグラム行列式比に一致することは<!--ex:chain-determinant-hecke-ratios#exr-77-2|問題 {n}.2-->[問題 77.2](../exercises/ex77.md#exr-77-2)<!--/ex-->で確かめる）。ここで$Z(\\xi)$は$\\mathcal{H}_0$の$d_T$本全体の像が定める量であり、<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->で選んだ独立列$n$本（$n \\le d_T$、前半のエルミート空間の階数$n$とは別）のグラム行列式とは異なる。また同定理で無捻り像$\\Theta_1 y$に作用させた体自己同型$\\sigma \\in \\operatorname{Aut}(\\mathbb{C})$と指標捻り$\\xi$は別の操作であるため、各$\\Theta_\\xi$の単射性は後述の定理 77.2で$Z(\\xi) > 0$を得て初めて保証される。

終域$\\mathcal{A}(Y_m)$や次段の比較リフト終域の内積は、<!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`Lib/Adelic/AutomorphicForms/PAdicGauge.lean\`、\`New/Reduction/IntegralTargetForms.lean\`）と同じ各レベルの標準類和（安定化群の位数の逆数重み）である。<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の式\`(65.1)\`と異なり体積因子$\\operatorname{vol}(U)$を掛けず、<!--ref:doubling-rallis#sec-76-3|第{n}章 §{n}.3-->[第76章 §76.3](./ch76-doubling-method-and-rallis-formula.md#sec-76-3)<!--/ref-->の式\`(76.1)\`の商積分とも別規約であるため区別する。

<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->の下段の鎖は階数$r,\\ r + t,\\ r + 2t,\\ \\dots,\\ r + mt$（$t = 5r$）の空間を順に渡っていく。途中の保型形式空間どうしに同じ次元や正方行列でつなぐ前提はないため、$Z(\\xi)$を「鎖の途中の矢印の行列式の積」へ分解することも、そこから直ちに$Z(\\xi) > 0$を読むこともできない。実際、次元の変わる線形写像の合成$\\mathbb{C}^1 \\xrightarrow{A} \\mathbb{C}^2 \\xrightarrow{B} \\mathbb{C}^2$を$2$例で試してみよう。$A = (1, 1)^t,\\ B = \\operatorname{diag}(1, 3)$なら$\\det(A^* A) = 2,\\ \\det(B^* B) = 9$だが$\\det((BA)^*(BA)) = \\lVert (1, 3)^t\\rVert^2 = 10 \\ne 2 \\cdot 9$となって積公式は成り立たない。また同じ単射$A = (1, 1)^t$に非零の射影$B = \\begin{pmatrix} 1 & -1 \\\\ 0 & 0 \\end{pmatrix}$を合成すれば$(BA)^*(BA) = 0$と潰れてしまい、各段が非零でも合成の正値性は自明でない。

そこで[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（宣言\`targetDim_eq_finrank_goodForms_spaceW\`および\`New.Data.exists_chainDeterminant_pos_and_div_chainDeterminant_one_eq\`）では、鎖の途中の段$Y_{j-1} \\to Y_j$どうしを結ぶ写像とは別に、$1 \\le j \\le m$と$\\eta := \\xi^j$に対して$m$個の独立した**比較用リフト**

$$
u_{j, \\eta}\\colon \\mathcal{W}_j \\longrightarrow \\mathcal{V}_{j, \\eta}
$$

を構成する。始域$\\mathcal{W}_j$はすべて階数$r$の空間$W_j$上で<!--ref:second-moment-preimage#def-72-2|第{n}章 定義 {n}.2-->[第72章 定義 72.2](./ch72-second-moment-and-preimage-dimension.md#def-72-2)<!--/ref-->の射影$e_0$に対応する良い型を切り出した内積空間で、\`targetDim_eq_finrank_goodForms_spaceW\`により$\\dim_{\\mathbb{C}} \\mathcal{W}_j = d_T$を満たす。終域$\\mathcal{V}_{j, \\eta}$は階数$r + t$（$t = 5r$ゆえ$r + t = 6r > 2r$）の標準総正定値空間$V_j$側の内積空間であり、重み・レベル・中心指標を通じて$\\eta$に依存し得る。各$j$について$u_{j, \\eta}$のグラム行列式を

$$
Z_j(\\eta) := \\det(u_{j, \\eta}^* u_{j, \\eta})
$$

と定める。ここで明確に区別しておくと、$Z_j(\\xi^j)$は下段の鎖で連続する段$Y_{j-1}$と$Y_j$を結ぶ写像の行列式ではなく、すべて階数$r$の同じ始域次元$d_T$から階数$r + t$の総正定値空間へ$1$段で持ち上げる$m$個の別個の比較用リフトのグラム行列式である。

### 鎖の行列式比の分解定理

次に$Z(\\xi)/Z(1)$と$\\prod_{j=1}^m Z_j(\\xi^j)/Z_j(1)$の差を埋める部分$L$値の比を定義しよう。$S_M$をレベル$\\pi_M$を割る指定素点集合とする。指定された$\\mathrm{U}(1)$保型指標$\\nu$と整数$z \\ge 1$（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)で現れる\`CriticalPair\`）、および非自明な剰余指標の素点集合$Q$（$Q \\cap \\tau_E(Q) = \\varnothing$かつ$q = \\prod_{w \\in Q}\\mathrm{N}w$が$MN$と互いに素）をもつ重み$0$の適切な捻り指標$\\eta$に対し、部分$L$値の絶対値比を

$$
\\rho(\\nu, \\eta, z) := \\frac{\\bigl\\lvert L^{S_M \\cup Q}\\bigl(z, (\\nu\\eta)^{-1}\\bigr)\\bigr\\rvert}{\\bigl\\lvert L^{S_M}(z, \\nu^{-1})\\bigr\\rvert}
$$

とおく（直後の$D_{ij}(\\xi)$で$\\eta = \\xi^{j - i}$、次節の\`heckeValueProd\`の比$\\Gamma_j(\\eta)/\\Gamma_j(1)$で$\\eta = \\xi^j$を代入する際は、いずれも指数が$1$以上$m$以下であるため冒頭の\`MFoldTwist\`の条件により同じ$Q$と$q$が保たれる）。ここで適用前に、整数$z \\ge 1$の境界を明記しておく。$n = 1,\\ u = 2z$の補助リフトでは$z \\ge 2$のとき$u = 2z > 2 = 2n$となり<!--ref:doubling-rallis#thm-76-2|第{n}章 定理 {n}.2-->[第76章 定理 76.2](./ch76-doubling-method-and-rallis-formula.md#thm-76-2)<!--/ref-->の安定範囲$u > 2n$に入るが、**$z = 1$では$u = 2 = 2n$となって安定範囲$u > 2n$の外に出る**。そのため$z = 1$での値$\\rho(\\nu, \\eta, 1)$は<!--ref:chain-determinant-hecke-ratios#sec-77-1|§{n}.1-->[§77.1](#sec-77-1)<!--/ref-->の通り実軸上の右極限$\\lim_{\\sigma \\to 1+}$として読み、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`Lib/ClassField/Avatar/HeckeBaseChange.lean\`内の\`HasWeight.L_ne_zero\`（非零無限重み・有限素点の有限集合・実点$s \\ge 1$に対する非零性）および\`Lib/ClassField/HeckeL/EulerProduct.lean\`・\`New/Determinant/Chain/Moduli.lean\`によって分子・分母の極限の有限性と分母の非零性が保証される。

この安定範囲の内外の違いは、補助リフトの規格化ノルムとの関係にもそのまま現れる。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New/OneLift/HeckeValues/TwistedRatio.lean\`の宣言\`ratio_eq_algPart_div\`が与える等式

$$
\\begin{aligned}
\\rho(\\nu, \\eta, z)
&= \\frac{\\operatorname{algPart}(\\eta)}{\\operatorname{algPart}(1)}, \\\\
\\operatorname{algPart}(\\eta)
&:= \\frac{\\lVert\\operatorname{trivialLift}(\\eta)\\rVert^2}{q^{2z - 1}}
\\end{aligned}
$$

（無捻り側の$\\operatorname{algPart}(1)$では$Q = \\varnothing$に対応して分母の$q$を$1$と読む）は、指定された組$(\\nu, z)$が階数$2z$の条件\`HasLiftRank\`（とくに$z \\ge 2$で$u = 2z > 2 = 2n$が成立する場合）に限って成り立つ。これに対し、安定範囲$u > 2n$の外にある$z = 1$（$u = 2 = 2n$）では定理 77.1の安定範囲公式を使えず、**マイケル・ルビンスタイン**（Michael Rubinstein）の短縮版解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26) v1.5.15 §14(4) で扱われる別の階数$2$の周期計算が用いられる。

さらに$1 \\le j \\le m$の無捻りの各段に対応する指標を$\\mu_j^0$と記す。任意の異なる$2$段$1 \\le i < j \\le m$の指標の比は

$$
\\frac{\\mu_j^0}{\\mu_i^0} = \\bigl(\\upsilon^{-\\Delta}\\chi_M\\bigr)^{j - i} \\qquad (1 \\le i < j \\le m)
$$

で与えられ（ここで$\\Delta := 2r^8$は正整数指数、$\\chi_M$はデータ$D$に固定された重み$0$の補助指標）、これらから交差因子（\`quotientRatio\`）を

$$
D_{ij}(\\xi) := \\prod_{z=1}^t \\rho\\!\\left(\\frac{\\mu_j^0}{\\mu_i^0},\\ \\xi^{j - i},\\ z\\right) \\qquad (1 \\le i < j \\le m)
$$

と定める。すると[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の宣言\`New.Data.exists_chainDeterminant_pos_and_div_chainDeterminant_one_eq\`は、次の正値性と行列式比の因数分解を保証する（適用範囲はデータ$D$と許容捻り\`MFoldTwist\`である）。

<a id="thm-77-2"></a>
> **定理 77.2（連鎖テータリフトのグラム行列式比と比較リフトへの分解）**
> <!--ch:behrend-iwasawa-tower..gram-upper-bound-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の条件を満たすデータ$D$に対して、ある整数$e \\in \\mathbb{Z}$が存在し、すべての許容捻り$\\xi$（\`MFoldTwist\`）について次の$2$点が成り立つ。
>
> 1. **正値性（非退化性）**
>    鎖のグラム行列式および$m$個の比較用リフトのグラム行列式はすべて正であり、
>
>    $$
>    \\begin{aligned}
>    Z(\\xi) &> 0, \\\\
>    Z_j(\\xi^j) &> 0 \\qquad (1 \\le j \\le m).
>    \\end{aligned}
>    $$
>
> 2. **比較リフトへの因数分解**
>
>    $$
>    \\frac{Z(\\xi)}{Z(1)}
>    = \\left(q^{e/2} \\prod_{1 \\le i < j \\le m} D_{ij}(\\xi)\\right)^{d_T} \\prod_{j=1}^m \\frac{Z_j(\\xi^j)}{Z_j(1)}.
>    \\tag{77.2}
>    $$

定理 77.2の正値性(1)が果たす役割は二重に決定的である。第$1$に、$Z(\\xi)$は$d_T$次元空間$\\mathcal{H}_0$全体の正規直交基底に対する像のグラム行列式であり、各$Z_j(\\xi^j)$（$1 \\le j \\le m$）は$\\mathcal{H}_0$と等次元（次元$d_T$）ながら別の始域である$\\mathcal{W}_j$全体の正規直交基底に対する像のグラム行列式である。したがって自明捻り$\\xi = 1$を含むすべての許容捻り$\\xi$について、$Z(\\xi) > 0$から各鎖の制限写像$\\Theta_\\xi\\colon \\mathcal{H}_0 \\to \\mathcal{A}(Y_m)$が$\\mathcal{H}_0$全体の上で単射になり、$Z_j(\\xi^j) > 0$から各比較用リフト$u_{j, \\xi^j}\\colon \\mathcal{W}_j \\to \\mathcal{V}_{j, \\xi^j}$が$\\mathcal{W}_j$全体の上で単射になる。

このうち鎖の制限写像$\\Theta_\\xi$の$\\mathcal{H}_0$全体での単射性から、<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->で実際に抜き出した$n$本（$n \\le d_T$）の線形独立列$y$についても、その終点像$\\Theta_\\xi y_1, \\dots, \\Theta_\\xi y_n$が各$\\xi$ごとに線形独立であることがここで初めて保証される（$n < d_T$のときに不足分$d_T - n$本を補って全基底の量$Z(\\xi)$と結ぶ一般論は<!--ch:height-product-formula-->[第78章](./ch78-basis-completion-and-product-formula.md)<!--/ch-->で整え、この鎖の列への実際の適用は<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で行う）。

第$2$に、全基底の量である分母側$Z(1), Z_j(1)$だけでなく捻り側$Z(\\xi), Z_j(\\xi^j)$の厳密な正値性が保証されたことで、初めて式\`(77.2)\`の逆数をとって逆比$Z(1)/Z(\\xi)$や$Z_j(1)/Z_j(\\xi^j)$を作ることができ、<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->での対数高さ評価へ渡すことが許される。また途中の空間が同次元とは限らない鎖のグラム行列式比には単純な行列式積法則が使えないため、内積空間での展開を二重化法で組み直すことで初めて式\`(77.2)\`の因数分解が現れる。

---

<a id="sec-77-3"></a>
## §77.3 比較作用素の積公式と逆比の帰結

::: prereq
### 許容データの基本尺度 $m, r, k, t$ | <!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->
$2$冪$m$、$3$冪$r$、基本尺度$k = r + 1 - m$、および$t = 5r$の定義と偶奇性。

### 直交射影とグラム行列の表現 | <!--ref:second-moment-preimage#lem-72-1|第{n}章 補題 {n}.1-->[第72章 補題 72.1](./ch72-second-moment-and-preimage-dimension.md#lem-72-1)<!--/ref-->・<!--ref:covolume-simultaneous-index#thm-74-1|第{n}章 定理 {n}.1-->[第74章 定理 74.1](./ch74-gram-determinant-and-simultaneous-index.md#thm-74-1)<!--/ref-->
部分空間$\\mathfrak{M} \\subseteq \\mathcal{V}_{j, \\eta}$への直交射影$P_\\eta\\colon \\mathcal{V}_{j, \\eta} \\to \\mathfrak{M}$（随伴$P_\\eta^*\\colon \\mathfrak{M} \\hookrightarrow \\mathcal{V}_{j, \\eta}$は包含写像であり、終域を含め直した射影$P_\\eta^* P_\\eta$が自己随伴）、表現行列、および正方行列の行列式積法則。

### 連鎖テータリフトと比較リフトへの分解 | <!--ref:chain-determinant-hecke-ratios#thm-77-2|§{n}.2 定理 {n}.2-->[§77.2 定理 77.2](#thm-77-2)<!--/ref-->
グラム行列式の正値性$Z(\\xi) > 0,\\ Z_j(\\xi^j) > 0$と因数分解公式(77.2)。
:::

### 特別に構成された比較作用素族と圧縮行列式

残る因子$Z_j(\\xi^j)/Z_j(1)$を読み解くため、$1 \\le j \\le m$と$\\eta := \\xi^j$を固定し、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New/OneLift/LiftVolumeHeight.lean\`（宣言\`isComparisonOperator_comparisonOp\`および\`IsComparisonOperator.exists_normDet_sq_mul_det_eq\`、ルビンスタインの短縮版解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26) v1.5.15 式(8.28)にも対応）で与えられる比較作用素の線形代数へ進もう。定理 77.2 (1)により$Z_j(\\eta) > 0$であるため比較用リフト$u_{j, \\eta}\\colon \\mathcal{W}_j \\to \\mathcal{V}_{j, \\eta}$は単射であり、次の圧縮行列式が意味をもつ。

ここでの$U_\\eta \\in \\operatorname{End}_{\\mathbb{C}}(\\mathcal{V}_{j, \\eta})$は任意の線形作用素ではなく、\`isComparisonOperator_comparisonOp\`により特別に構成された**比較作用素**（\`comparisonOp\`）の族である。レベル記号$M$や行列空間$M_{d_T}(\\mathbb{C})$との衝突を避けて像部分空間を$\\mathfrak{M} := \\operatorname{im} u_{j, \\eta} \\subseteq \\mathcal{V}_{j, \\eta}$と書き、$\\mathfrak{M}$への直交射影を$P_\\eta\\colon \\mathcal{V}_{j, \\eta} \\to \\mathfrak{M}$とする。このとき$P_\\eta U_\\eta|_{\\mathfrak{M}}$は$\\mathfrak{M}$上の線形変換であり、その行列式（圧縮行列式）を

$$
D_j(\\eta) := \\det\\bigl(P_\\eta U_\\eta|_{\\mathfrak{M}}\\bigr)
$$

と定める。$\\mathcal{V}_{j, \\eta}$上でのラリス内積評価（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`IsComparisonOperator\`）から、始域$\\mathcal{W}_j$上に**$\\eta$に依らない正定値自己随伴作用素**$U^\\circ \\in \\operatorname{End}_{\\mathbb{C}}(\\mathcal{W}_j)$とヘッケ値積の比で定まる正の実数スカラー$\\rho_j(\\eta) > 0$が存在して

$$
u_{j, \\eta}^*\\,U_\\eta\\,u_{j, \\eta} = \\rho_j(\\eta)\\,U^\\circ
$$

が成り立つことが導かれる。スカラー$\\rho_j(\\eta)$が厳密に正となるのは、比較作用素族そのものではなくヘッケ値比そのものの非零性（\`ratio_ne_zero\`）から$\\rho_j(\\eta) \\ne 0$が従い、後述する積\`heckeValueProd\`の比の表示（$q$冪と部分$L$値絶対値比の二乗の積）から非負性$\\rho_j(\\eta) \\ge 0$が従うためである。ここで$U_\\eta$が終域$\\mathcal{V}_{j, \\eta}$上の作用素であるのに対し、$U^\\circ$は始域$\\mathcal{W}_j$上の$\\eta$不変な基準作用素であり、働く空間そのものが異なる<!--mn:mn-77-2-->。

::: margin mn-77-2 | 比較作用素と基準作用素 | 働く空間そのものが異なる
$U_\\eta$は階数$r + t$側の終域$\\mathcal{V}_{j, \\eta}$上に働く比較作用素であり、$U^\\circ$は階数$r$側の始域$\\mathcal{W}_j$（次元$d_T$）上に働く$\\eta$に依らない正定値自己随伴作用素です。
:::

なぜ$u_{j, \\eta}^* U_\\eta u_{j, \\eta} = \\rho_j(\\eta) U^\\circ$から$Z_j(\\eta) D_j(\\eta)$が決まるのかを、$d_T = 1$（$u\\colon \\mathbb{C} \\to \\mathbb{C}^2$）の極小例で確かめよう。$u(1) = (1, 1)^t \\in \\mathbb{C}^2$、$U_\\eta = \\operatorname{diag}(3, 1)$とおくと$Z_j(\\eta) = u^* u = 2$であり、像$\\mathfrak{M} = \\mathbb{C}(1, 1)^t$の単位基底ベクトルは$f_1 = \\frac{1}{\\sqrt{2}}(1, 1)^t$ゆえ、$u(1) = \\sqrt{2} f_1$および

$$
D_j(\\eta) = \\langle f_1, U_\\eta f_1 \\rangle = \\frac{1}{2}(3 + 1) = 2
$$

を得る。一方$u^* U_\\eta u = (1, 1)\\operatorname{diag}(3, 1)(1, 1)^t = 4$であるから、$1$次元ではスカラーとして$Z_j(\\eta)D_j(\\eta) = 2 \\cdot 2 = 4 = u^* U_\\eta u$と一致し、$1$次元を超えると行列式の等式$Z_j(\\eta)D_j(\\eta) = \\det(u^* U_\\eta u)$になる。一般の次元$d_T \\ge 1$でこの行列式の等式を線形代数のみで証明しよう。

<a id="thm-77-3"></a>
> **定理 77.3（比較作用素の圧縮行列式とグラム行列式の積公式）**
> $\\dim_{\\mathbb{C}} \\mathcal{W}_j = d_T \\ge 1$とする。単射線形写像$u := u_{j, \\eta}\\colon \\mathcal{W}_j \\to \\mathcal{V}_{j, \\eta}$、終域上の線形作用素$U_\\eta \\in \\operatorname{End}_{\\mathbb{C}}(\\mathcal{V}_{j, \\eta})$、像$\\mathfrak{M} := \\operatorname{im} u$への直交射影$P_\\eta\\colon \\mathcal{V}_{j, \\eta} \\to \\mathfrak{M}$、および$\\mathcal{W}_j$上の正定値自己随伴作用素$U^\\circ$とスカラー$\\rho_j(\\eta) > 0$が
>
> $$
> u^* U_\\eta u = \\rho_j(\\eta)\\,U^\\circ
> $$
>
> を満たすとき、$Z_j(\\eta) = \\det(u^* u)$および$D_j(\\eta) = \\det(P_\\eta U_\\eta|_{\\mathfrak{M}})$に対して
>
> $$
> Z_j(\\eta)\\,D_j(\\eta) = (\\det U^\\circ)\\,\\rho_j(\\eta)^{d_T}
> \\tag{77.3}
> $$
>
> が成り立つ。

**証明.** $u$は単射であるから$\\dim_{\\mathbb{C}} \\mathfrak{M} = d_T$である。$\\mathcal{W}_j$の正規直交基底$(e_1, \\dots, e_{d_T})$と$\\mathfrak{M}$の正規直交基底$(f_1, \\dots, f_{d_T})$をそれぞれ$1$組ずつ固定する。各$1 \\le l \\le d_T$に対し$u e_l \\in \\mathfrak{M}$を$(f_1, \\dots, f_{d_T})$で展開し、

$$
u e_l = \\sum_{b=1}^{d_T} A_{bl}\\,f_b \\qquad \\bigl(A = (A_{bl}) \\in M_{d_T}(\\mathbb{C})\\bigr)
$$

とおく。また$\\mathfrak{M}$上の圧縮作用素$P_\\eta U_\\eta|_{\\mathfrak{M}}$の基底$(f_1, \\dots, f_{d_T})$に関する表現行列を$B = (B_{ab}) \\in M_{d_T}(\\mathbb{C})$とすると、直交射影$P_\\eta$の定義（任意の$f_a \\in \\mathfrak{M}$と任意の$w \\in \\mathcal{V}_{j, \\eta}$で$\\langle f_a, P_\\eta w \\rangle = \\langle f_a, w \\rangle$）より、

$$
B_{ab} = \\langle f_a, P_\\eta U_\\eta f_b \\rangle = \\langle f_a, U_\\eta f_b \\rangle
$$

が成り立つ。すると正規直交性から、$u^* u$と$u^* U_\\eta u$の$(e_1, \\dots, e_{d_T})$に関する表現行列の$(k, l)$成分はそれぞれ

$$
\\begin{aligned}
\\langle e_k, u^* u e_l \\rangle
&= \\langle u e_k, u e_l \\rangle \\\\
&= \\sum_{a, b=1}^{d_T} \\overline{A_{ak}} A_{bl} \\langle f_a, f_b \\rangle \\\\
&= (A^* A)_{kl}, \\\\
\\langle e_k, u^* U_\\eta u e_l \\rangle
&= \\langle u e_k, U_\\eta u e_l \\rangle \\\\
&= \\sum_{a, b=1}^{d_T} \\overline{A_{ak}} A_{bl} \\langle f_a, U_\\eta f_b \\rangle \\\\
&= (A^* B A)_{kl}
\\end{aligned}
$$

と計算される。よって正方行列の行列式の乗法性$\\det(A^* B A) = \\det(A^* A)\\det B$により、

$$
\\det(u^* U_\\eta u) = \\det(u^* u)\\,\\det(P_\\eta U_\\eta|_{\\mathfrak{M}}) = Z_j(\\eta)\\,D_j(\\eta)
$$

を得る。一方、仮定$u^* U_\\eta u = \\rho_j(\\eta) U^\\circ$の行列式をとれば$\\dim_{\\mathbb{C}} \\mathcal{W}_j = d_T$ゆえ$\\det(\\rho_j(\\eta) U^\\circ) = \\rho_j(\\eta)^{d_T}\\det U^\\circ$となるから、両者を等値して式\`(77.3)\`が証明された。$\\blacksquare$

ここで定理 77.2 (1)により$Z_j(\\eta) > 0$であり、さらに$U^\\circ$の正定値性から$\\det U^\\circ > 0$、および$\\rho_j(\\eta) > 0$であるから、式\`(77.3)\`よりすべての$1 \\le j \\le m$と$\\eta = \\xi^j$（とくに$\\eta = 1$を含む）に対して$D_j(\\eta) > 0$が従う。したがって比較リフトのグラム行列式$Z_j(\\xi^j)$でも圧縮行列式$D_j(1)$でも分母が$0$になることはなく、次に取る逆比の計算がすべて正当化される。

### 係数 $\\rho_j(\\eta)$ の分解と逆比 $Z(1)/Z(\\xi)$

スカラー係数$\\rho_j(\\eta)$は[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New/OneLift/HeckeValues/TwistedValueHeights.lean\`における宣言\`heckeValueProd_eq_mul_prod_ratio_sq\`により、量\`heckeValueProd\`を$\\Gamma_j(\\eta)$と記して$\\rho_j(\\eta) = \\Gamma_j(\\eta)/\\Gamma_j(1)$（とくに$\\eta = 1$では$\\rho_j(1) = 1$）と表される。具体的には、交換対（\`exchangePair\`）の$3$つの添字$a \\in \\{-, +, *\\}$ごとに$\\prod_{z=1}^{z_a} q^{2z - 1} = q^{z_a^2}$の$q$冪と部分ヘッケ$L$値の比が組み合わさって

$$
\\begin{aligned}
\\Gamma_j(\\eta)
&= \\Gamma_j(1)\\,q^{\\sum_{a \\in \\{-, +, *\\}} z_a^2}
\\prod_{a \\in \\{-, +, *\\}} \\prod_{z=1}^{z_a} \\rho(\\nu_a, \\eta^{s_a}, z)^2, \\\\
\\rho_j(\\eta)
&= q^{\\sum_{a \\in \\{-, +, *\\}} z_a^2}
\\prod_{a \\in \\{-, +, *\\}} \\prod_{z=1}^{z_a} \\rho(\\nu_a, \\eta^{s_a}, z)^2
\\end{aligned}
$$

と分解する。各添字の上限$z_a$、符号$s_a$、無捻り指標$\\nu_a$は次の表の通りに与えられる（ただし$k$は<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->の基本尺度$k = r + 1 - m$であり、$m$は$2$以上の$2$冪で偶数、$r$は$3$冪で奇数ゆえ$k$も偶数、$t = 5r$は奇数であるため、表中の$m/2$、$(7m + k)/2$、$(t - 11m - 1)/2$はいずれも整数になる）。

| 添字 $a$ | 上限 $z_a$ | 符号 $s_a$ | 指標 $\\nu_a$ |
| :--- | :--- | :--- | :--- |
| $-$ | $m/2$ | $-1$ | $\\upsilon^{-z_-}\\chi_M^{-j}$ |
| $+$ | $m$ | $+1$ | $\\upsilon^{-z_+}\\chi_M^{+j}$ |
| $*$ | $(7m + k)/2$ | $+1$ | $\\mu_j^0\\,\\upsilon^{j + (t - 11m - 1)/2}$ |

<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で基底補充を経て数体の積公式へ渡すのは、無捻りを分子に置いた逆比$Z(1)/Z(\\xi)$である。式\`(77.2)\`から逆比をとったとき、右辺の$3$種類の因子（$q$冪と交差因子$D_{ij}(\\xi)$、比較定数比$\\rho_j(\\xi^j)$、圧縮行列式比$D_j$）の向きがどう変わるかを実際に追ってみよう。各$1 \\le j \\le m$について式\`(77.3)\`を$\\eta = \\xi^j$と$\\eta = 1$（$\\rho_j(1) = 1$ゆえ$Z_j(1)D_j(1) = \\det U^\\circ$）へ適用して$Z_j(\\xi^j)/Z_j(1)$を解くと、正定値基準作用素の行列式$\\det U^\\circ > 0$が約分されて

$$
\\frac{Z_j(\\xi^j)}{Z_j(1)} = \\rho_j(\\xi^j)^{d_T}\\cdot\\frac{D_j(1)}{D_j(\\xi^j)}
$$

となる。この時点で積$Z_j D_j$を解いたために圧縮行列式だけは分子が無捻り$D_j(1)$・分母が捻り$D_j(\\xi^j)$へとすでに反転している。したがって式\`(77.2)\`全体の逆数をとり、

$$
\\frac{Z_j(1)}{Z_j(\\xi^j)} = \\frac{1}{\\rho_j(\\xi^j)^{d_T}}\\cdot\\frac{D_j(\\xi^j)}{D_j(1)}
$$

を代入すれば、

$$
\\frac{Z(1)}{Z(\\xi)}
= \\left(q^{-e/2} \\prod_{1 \\le i < j \\le m} D_{ij}(\\xi)^{-1} \\prod_{j=1}^m \\rho_j(\\xi^j)^{-1}\\right)^{d_T}
\\prod_{j=1}^m \\frac{D_j(\\xi^j)}{D_j(1)}
\\tag{77.4}
$$

が得られる。すなわち無捻り$Z(1)$を分子に反転させると、①$q$冪と交差因子$D_{ij}(\\xi)$は逆数$q^{-e/2}\\prod_{1 \\le i < j \\le m} D_{ij}(\\xi)^{-1}$になり、②比較定数比$\\rho_j(\\xi^j)$も逆数$\\rho_j(\\xi^j)^{-1}$になる一方、③圧縮行列式比だけは二度反転して**捻り側が分子・無捻り側が分母の$D_j(\\xi^j)/D_j(1)$**という向きで残る。この三因子の向きは<!--ref:arithmetic-lower-bound#sec-79-3|第{n}章 §{n}.3-->[第79章 §79.3](./ch79-rallis-inner-product-and-lower-bound.md#sec-79-3)<!--/ref-->の高さ評価へ同じ順で渡される。

ここで定理 77.3直前に置いた$d_T = 1$の極小例（$U^\\circ = (1)$）へ戻り、逆比での向きの反転を手計算で確かめよう。無捻り側の模型として$u_1(1) = (\\frac{1}{2}, 0)^t$と$U_1 = \\operatorname{diag}(4, 1)$をとれば$Z_j(1) = \\frac{1}{4},\\ D_j(1) = 4,\\ u_1^* U_1 u_1 = 1 = \\rho_j(1) U^\\circ$（$\\rho_j(1) = 1$）であり、捻り側の模型として先ほどの$u_\\eta(1) = (1, 1)^t$と$U_\\eta = \\operatorname{diag}(3, 1)$をとれば$Z_j(\\eta) = 2,\\ D_j(\\eta) = 2,\\ u_\\eta^* U_\\eta u_\\eta = 4 = \\rho_j(\\eta) U^\\circ$（$\\rho_j(\\eta) = 4$）となる。両者の逆比は確かに

$$
\\frac{Z_j(1)}{Z_j(\\eta)}
= \\frac{1/4}{2}
= \\frac{1}{8}
= \\frac{1}{4}\\cdot\\frac{2}{4}
= \\rho_j(\\eta)^{-1}\\,\\frac{D_j(\\eta)}{D_j(1)}
$$

と一致し、分子に$D_j(\\eta)$・分母に$D_j(1)$が載る向きを確認できる。

以上で章冒頭の問い「個々の保型形式の内積を一つずつ計算せずに、なぜ鎖のグラム行列式の正値性$Z(\\xi) > 0$を確定させたうえで逆比$Z(1)/Z(\\xi)$から素数ごとの局所因子を取り出せるのか」への答えが揃った。安定範囲$z \\ge 2$では\`WeilData\`のもとでの$1$次元補助リフトの真空和のオイラー積商（定理 77.1）、範囲外の境界点$z = 1$では実軸上の右極限$\\lim_{\\sigma \\to 1+}$と階数$2$の周期評価によって素数ごとの部分ヘッケ$L$値比が取り出される。さらに比較リフトへの分解（定理 77.2）がすべての$m$重許容捻りで正値性$Z(\\xi) > 0$と$Z_j(\\xi^j) > 0$を先に確定させて比$Z(\\xi)/Z(1)$を因数分解し、比較作用素の積公式（定理 77.3）と合わせて逆比$Z(1)/Z(\\xi)$を式\`(77.4)\`の$3$因子（$q$冪と交差因子、比較定数比、圧縮行列式比）へ分解する。

しかし、ここで$1$つの疑問が残る。式\`(77.4)\`の比$Z(1)/Z(\\xi)$は、正規直交とは限らない基底に対しても基底変換因子が相殺して$\\det G_1(\\mathbf{v})/\\det G_\\xi(\\mathbf{v}) = Z(1)/Z(\\xi)$を与えるものの（<!--ex:chain-determinant-hecke-ratios#exr-77-2|問題 {n}.2-->[問題 77.2](../exercises/ex77.md#exr-77-2)<!--/ex--> (2)）、あくまで$d_T$次元空間$\\mathcal{H}_0$**全体の基底**$\\mathbf{v}$に対する比である。一方、<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->で無捻り像$\\Theta_1 y$の上界と同時整化指数を握っている列$y = (y_1, \\dots, y_n)$は$n \\le d_T$本の独立列にとどまり、$\\mathcal{H}_0$全体の基底とは限らない。もし捻り$\\Theta_\\xi$が$y$の張る方向の長さは変えずに残りの$n' = d_T - n$次元の方向だけを縮めていれば、$n$本だけのグラム行列式比ではその残り方向の縮小が見えず、全体の比$Z(1)/Z(\\xi)$と結び付かない。欠けた$n'$本を同じ列$y$へどう補って$\\mathcal{H}_0$の基底を組み、さらに各素数$\\ell$の整性が与える上界を数体の積公式でどう下界へ反転させるかを、次章<!--ch:height-product-formula-->[第78章](./ch78-basis-completion-and-product-formula.md)<!--/ch-->（$2$次元小例と基底補充・積公式の一般論）および<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->（鎖への実際の適用）で順に解いていく。

---

<a id="sec-77-4"></a>
## §77.4 演習問題

---

<a id="col-77-01"></a>
::: info 章末余白コラム：像は消えるか、体積はどこまで縮むか——ラリスの内積公式から2026年の行列式比へ
<!--ref:doubling-rallis#sec-76-2|第{n}章 §{n}.2-->[第76章 §76.2](./ch76-doubling-method-and-rallis-formula.md#sec-76-2)<!--/ref-->の有限群$C_4$の計算では、$L = I + R_1$が指標$c_2$を$L c_2 = 0$と消し、係数を変えた$L' = I + i R_1$は$c_1$を消した。「テータリフトによって送った先で、保型形式の像は消えずに生き残るのか」——この問いこそ、20世紀後半のテータ対応を牽引した基本問題であった。

1984年の論文 *Injectivity properties of liftings associated to Weil representations*（[\`[Ral84]\`](../references/bibliography.md#bib-ral84)）において、ラリスはシンプレクティック群$\\mathrm{Sp}$と直交群$\\mathrm{O}$の双対対に対し、テータリフトの像の内積を元の空間上の積分に結び付ける視点から持ち上げの非消滅条件や単射性を体系的に調べた。続いて1987年には、ピアテツキ＝シャピロとの共著論考 *L-functions for the classical groups*（[\`[PSR87]\`](../references/bibliography.md#bib-psr87)、LNM 1254 所収 pp. 1–52）およびラリス単著の講義録 *L-Functions and the Oscillator Representation*（[\`[Ral87]\`](../references/bibliography.md#bib-ral87)、LNM 1245）という異なる$2$著作において、二重化空間$V \\oplus (-V)$の退化アイゼンシュタイン級数とゼータ積分を開展して内積を保型$L$関数の特殊値に結び付ける枠組みが展開された（なお、ユニタリ群上の条件\`IsClean\`や\`IsSharp\`といった2026年の証明特有の定式化は、これら1984年・1987年の著作に直接含まれるものではなく現代の再構成に属する）。

それからおよそ40年後の2026年、**レヴェント・アルポゲ**（Levent Alpöge）らの形式証明[\`[Alp26]\`](../references/bibliography.md#bib-alp26)およびサーナウらの短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)は、ラリスの内積公式を連鎖テータリフトの定量評価へと接続した。古典理論でも$1$つの方向で像が非零に残ることと空間全体での単射性は一般には別問題であるが、2026年の証明ではさらに進んで、$\\mathcal{H}_0$の$d_T$本の正規直交基底の像が張る体積の二乗——すなわちグラム行列式$Z(\\xi)$——が、無捻りのときと捻り$\\xi$を掛けたときとでどう比をとるかを測った。行列式の比の分解（定理 77.2）と比較作用素の圧縮行列式（定理 77.3）を組み合わせて得た式\`(77.4)\`は、<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の$n$本（$n \\le d_T$）に不足分$d_T - n$本を補った基底の上で積公式と高さ評価に結び付き、無捻り像に対する全自己同型$\\sigma$共通の上界$c$と同時整化費用$\\delta$の組合せ$c + 2\\delta$を下から抑える算術的下界（定理C）を生む。
:::
`,a=`# 第<!--chnum:chain-determinant-hecke-ratios-->77<!--/chnum-->章 演習問題

<a id="exr-77-1"></a>
### 問題 77.1（ガウス数体$\\mathbb{Q}(i)$の部分ヘッケ$L$値比の一般式と分岐因子の検算｜★★☆）
<!--ref:chain-determinant-hecke-ratios#sec-77-1|第{n}章 §{n}.1-->[第77章 §77.1](../chapters/ch77-comparison-lifts-and-hecke-ratios.md#sec-77-1)<!--/ref-->末尾で扱った$\\mathbb{Q}(i)$上のヘッケ量指標$\\psi_{\\mathrm{H}}((\\alpha)) = (\\alpha/\\lvert\\alpha\\rvert)^4$とノルム模型の捻り$\\eta(\\mathfrak{a}) = \\left(\\frac{\\mathrm{N}\\mathfrak{a}}{7}\\right)$に対し、$s = 2$におけるオイラー積比（分子は素点$(7)$を除き、分母は残す）の各素数$p$ごとの局所比を$r_p$と記す。

1. $p = 7$を除く任意の奇素数$p$について、(a) $p \\equiv 3 \\pmod 4$または「$p \\equiv 1 \\pmod 4$かつ$\\left(\\frac{p}{7}\\right) = +1$」のときは常に$r_p = 1$となり、(b) $p \\equiv 1 \\pmod 4$かつ$\\left(\\frac{p}{7}\\right) = -1$（正整数$a, b$で$p = a^2 + b^2$と表す）のときは

   $$
   r_p = \\frac{(p^2 - 1)^2 + 16a^2 b^2}{(p^2 + 1)^2 - 16a^2 b^2}
   $$

   が成り立つことを証明せよ。
2. (1)を用いて$p = 11, 13, 17, 29$に対する$r_p$を既約分数で求めよ。また$E = \\mathbb{Q}(i),\\ F = \\mathbb{Q}$は原始$5040$乗根を含まないため<!--ref:chain-determinant-hecke-ratios#thm-77-1|第{n}章 §{n}.1 定理 {n}.1-->[第77章 §77.1 定理 77.1](../chapters/ch77-comparison-lifts-and-hecke-ratios.md#thm-77-1)<!--/ref-->を直接適用する対象ではないが、同定理の式\`(77.1)\`の右辺と同じ形式のオイラー積商を$\\nu = 1,\\ z = 2,\\ S = \\varnothing$で作り<!--ref:chain-determinant-hecke-ratios#prop-77-1|命題 {n}.1-->[命題 77.1](../chapters/ch77-comparison-lifts-and-hecke-ratios.md#prop-77-1)<!--/ref-->で分母を集約するとき、$p = 2$（分岐素点）の分母因子を誤って$\\zeta(4)$の$2$-因子$(1 - 2^{-4})^{-1}$に置き換えると、本来の商との間に何倍のずれが生じるか計算せよ。

::: details ヒント
1. $p \\equiv 1 \\pmod 4$では$\\psi_{\\mathrm{H}}(\\mathfrak{p}_p) = \\frac{(a + bi)^4}{p^2}$の実部が$\\frac{a^4 - 6a^2 b^2 + b^4}{p^2} = \\frac{p^2 - 8a^2 b^2}{p^2}$になることと、$(1 - \\alpha x)(1 - \\overline{\\alpha}x) = 1 - (\\alpha + \\overline{\\alpha})x + x^2$（$\\lvert\\alpha\\rvert = 1$）を使います。
2. 平方剰余の判定は法$7$の非零平方$\\{1, 2, 4\\}$で行い、式\`(77.1)\`の右辺と同形式の分母における$p = 2$の分岐因子は命題 77.1 (3)より$(1 - 2^{-2})^{-1}$です。
:::

::: details 解答
1. **(a) $r_p = 1$の場合**：$p \\equiv 3 \\pmod 4$（$p \\ne 7$）は$\\mathbb{Q}(i)$で不活性であり、素イデアル$(p)$のノルムは$\\mathrm{N}((p)) = p^2$ゆえ$\\eta((p)) = \\left(\\frac{p^2}{7}\\right) = \\left(\\frac{p}{7}\\right)^2 = +1$となる（$7 \\nmid p$）。よって分子と分母の局所因子が完全に一致し$r_p = 1$である。また$p \\equiv 1 \\pmod 4$かつ$\\left(\\frac{p}{7}\\right) = +1$のときも、$p\\mathbb{Z}[i] = \\mathfrak{p}_p\\overline{\\mathfrak{p}}_p$上の$2$素点のノルムがともに$p$ゆえ$\\eta(\\mathfrak{p}_p) = \\eta(\\overline{\\mathfrak{p}}_p) = \\left(\\frac{p}{7}\\right) = +1$となり、やはり分子と分母の局所因子が一致して$r_p = 1$を得る。

   **(b) $p \\equiv 1 \\pmod 4$かつ$\\left(\\frac{p}{7}\\right) = -1$の場合**：$p = a^2 + b^2$より$\\mathfrak{p}_p = (a + bi)$と$\\overline{\\mathfrak{p}}_p = (a - bi)$が$\\mathrm{N}(\\mathfrak{p}_p) = \\mathrm{N}(\\overline{\\mathfrak{p}}_p) = p$をもつ。$\\alpha := \\psi_{\\mathrm{H}}(\\mathfrak{p}_p) = \\frac{(a + bi)^4}{p^2}$とおくと$\\lvert\\alpha\\rvert = 1$かつ$\\psi_{\\mathrm{H}}(\\overline{\\mathfrak{p}}_p) = \\overline{\\alpha}$であり、

   $$
   (a + bi)^4 = (a^4 - 6a^2 b^2 + b^4) + 4ab(a^2 - b^2)i
   $$

   と$(a^2 + b^2)^2 = p^2$から$a^4 - 6a^2 b^2 + b^4 = p^2 - 8a^2 b^2$となるため、

   $$
   \\alpha + \\overline{\\alpha} = \\frac{2(p^2 - 8a^2 b^2)}{p^2}
   $$

   を得る。さらに$\\eta(\\mathfrak{p}_p) = \\eta(\\overline{\\mathfrak{p}}_p) = \\left(\\frac{p}{7}\\right) = -1$である。$s = 2$すなわち$x := p^{-2}$を代入すると、無捻り（分母）と捻り（分子）の局所因子の逆数はそれぞれ

   $$
   \\begin{aligned}
   (1 - \\alpha p^{-2})(1 - \\overline{\\alpha} p^{-2})
   &= 1 - \\frac{2(p^2 - 8a^2 b^2)}{p^4} + \\frac{1}{p^4} \\\\
   &= \\frac{(p^2 - 1)^2 + 16a^2 b^2}{p^4}, \\\\
   (1 + \\alpha p^{-2})(1 + \\overline{\\alpha} p^{-2})
   &= 1 + \\frac{2(p^2 - 8a^2 b^2)}{p^4} + \\frac{1}{p^4} \\\\
   &= \\frac{(p^2 + 1)^2 - 16a^2 b^2}{p^4}
   \\end{aligned}
   $$

   となる。局所比$r_p$は（分子の局所因子）／（分母の局所因子）$=$（分母因子の逆数）／（分子因子の逆数）ゆえ、

   $$
   r_p = \\frac{(p^2 - 1)^2 + 16a^2 b^2}{(p^2 + 1)^2 - 16a^2 b^2}
   $$

   が証明された。

2. **各素数の局所比**：法$7$の非零平方剰余は$1, 2, 4$であり、非平方剰余は$3, 5, 6$である。
   - **$p = 11$**：$11 \\equiv 3 \\pmod 4$ゆえ(1)(a)より$r_{11} = 1$（なお$11 \\equiv 4 \\pmod 7$も平方）。
   - **$p = 13$**：$13 \\equiv 1 \\pmod 4$、$13 \\equiv 6 \\pmod 7$より$\\left(\\frac{13}{7}\\right) = -1$、$13 = 3^2 + 2^2$（$a = 3, b = 2$）。$16a^2 b^2 = 576$ゆえ

     $$
     \\begin{aligned}
     r_{13}
     &= \\frac{(169 - 1)^2 + 576}{(169 + 1)^2 - 576} \\\\
     &= \\frac{28224 + 576}{28900 - 576} \\\\
     &= \\frac{28800}{28324} \\\\
     &= \\frac{7200}{7081}.
     \\end{aligned}
     $$

     ここで$7200 - 7081 = 119 = 7 \\cdot 17$であり、$7081 = 7 \\cdot 1011 + 4 = 17 \\cdot 416 + 9$ゆえ$\\gcd(7200, 7081) = 1$で既約である。
   - **$p = 17$**：$17 \\equiv 1 \\pmod 4$、$17 \\equiv 3 \\pmod 7$より$\\left(\\frac{17}{7}\\right) = -1$、$17 = 4^2 + 1^2$（$a = 4, b = 1$）。$16a^2 b^2 = 256$ゆえ

     $$
     \\begin{aligned}
     r_{17}
     &= \\frac{(289 - 1)^2 + 256}{(289 + 1)^2 - 256} \\\\
     &= \\frac{82944 + 256}{84100 - 256} \\\\
     &= \\frac{83200}{83844} \\\\
     &= \\frac{20800}{20961}.
     \\end{aligned}
     $$

     ここで$20800 = 2^6 \\cdot 5^2 \\cdot 13$であり、$20961$は$2$でも$5$でも割り切れず$20961 = 13 \\cdot 1612 + 5$ゆえ$\\gcd(20800, 20961) = 1$で既約である。
   - **$p = 29$**：$29 \\equiv 1 \\pmod 7$より$\\left(\\frac{29}{7}\\right) = +1$ゆえ(1)(a)より$r_{29} = 1$。

   **分岐素点$p = 2$の取り違えによるずれ**：$E = \\mathbb{Q}(i),\\ F = \\mathbb{Q},\\ \\nu = 1,\\ z = 2,\\ S = \\varnothing$に対して式\`(77.1)\`の右辺と同じ形式のオイラー積商をとると、分子は$L^\\varnothing(2, 1) > 0$であり、$2$は$E/\\mathbb{Q}$で分岐して唯一の素点$w_2 = (1 + i)$が$\\mathrm{N}(w_2) = 2$かつ自己共役ゆえ$s_{w_2} = +1$を満たす。<!--ref:chain-determinant-hecke-ratios#prop-77-1|第{n}章 §{n}.1 命題 {n}.1-->[第77章 §77.1 命題 77.1](../chapters/ch77-comparison-lifts-and-hecke-ratios.md#prop-77-1)<!--/ref--> (3)より$z = 2$での本来の分母の$2$-因子は$(1 - 2^{-2})^{-1} = \\frac{4}{3}$である。一方、誤って$\\zeta(4)$の$2$-因子$(1 - 2^{-4})^{-1} = \\frac{16}{15}$に置き換えると、誤った分母は本来の分母の$\\frac{16/15}{4/3} = \\frac{4}{5}$倍になり、その結果として分子を分母で割ったオイラー積商は本来の値の$\\frac{5}{4}$倍になる。$\\blacksquare$
:::

---

<a id="exr-77-2"></a>
### 問題 77.2（比較作用素の圧縮行列式の手計算・基底不変性と斜交射影の反例｜★★★）
<!--ref:chain-determinant-hecke-ratios#thm-77-3|第{n}章 §{n}.3 定理 {n}.3-->[第77章 §77.3 定理 77.3](../chapters/ch77-comparison-lifts-and-hecke-ratios.md#thm-77-3)<!--/ref-->（$Z_j(\\eta)D_j(\\eta) = (\\det U^\\circ)\\rho_j(\\eta)^{d_T}$）における直交射影と基底不変性の役割を具体的な行列で確認する。

1. ともに標準エルミート内積をもつ$\\mathcal{W}_j = \\mathbb{C}^2$と$\\mathcal{V}_{j, \\eta} = \\mathbb{C}^3$に対し、線形写像$u\\colon \\mathbb{C}^2 \\to \\mathbb{C}^3$と$\\mathcal{V}_{j, \\eta}$上の比較作用素$U_\\eta$を

   $$
   \\begin{aligned}
   u &= \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\\\ 0 & 1 \\end{pmatrix}, \\\\
   U_\\eta &= \\operatorname{diag}(6, 3, 0)
   \\end{aligned}
   $$

   と定める（$\\det U_\\eta = 0$であり、また$U_\\eta(\\operatorname{im} u) \\not\\subseteq \\operatorname{im} u$である）。グラム行列式$Z = \\det(u^* u)$、基準作用素分解$u^* U_\\eta u = \\rho\\,U^\\circ$（$\\rho = 3$とする）、および像$\\mathfrak{M} := \\operatorname{im} u$の正規直交基底をグラム＝シュミット法で直接構成して圧縮行列式$D := \\det(P_\\eta U_\\eta|_{\\mathfrak{M}})$（$P_\\eta$は$\\mathfrak{M}$への直交射影）を求め、$Z \\cdot D = (\\det U^\\circ)\\rho^2$が成り立つことを確かめよ。
2. 一般に$d_T$次元内積空間$\\mathcal{H}_0$から内積空間への線形写像$\\Theta_\\xi$（$\\xi = 1, \\eta$で$\\Theta_\\xi$はいずれも単射とする）について、正規直交基底の代わりに任意の（正規直交とは限らない）基底$\\mathbf{v} = (v_1, \\dots, v_{d_T})$をとり、$G_\\xi(\\mathbf{v}) := \\bigl(\\langle \\Theta_\\xi v_k, \\Theta_\\xi v_l \\rangle\\bigr)_{1 \\le k, l \\le d_T}$とおいても、比$\\frac{\\det G_1(\\mathbf{v})}{\\det G_\\eta(\\mathbf{v})} = \\frac{Z(1)}{Z(\\eta)}$が基底$\\mathbf{v}$の選び方に依らないことを証明せよ。さらに(1)の模型において、直交射影$P_\\eta$の代わりにベクトル$w_0 := (0, 0, 1)^t$の方向に沿う斜交射影$Q\\colon \\mathbb{C}^3 \\to \\mathfrak{M}$（すべての$x \\in \\mathbb{C}^3$で$x - Qx \\in \\mathbb{C}w_0$かつ$Qx \\in \\mathfrak{M}$）を用いると$\\det(Q U_\\eta|_{\\mathfrak{M}}) = 18$となって等式$Z \\cdot \\det(Q U_\\eta|_{\\mathfrak{M}}) = (\\det U^\\circ)\\rho^2$が破綻することを確かめ、直交性がなぜ不可欠かを説明せよ。

::: details ヒント
1. $u$の$2$列をグラム＝シュミット法で正規直交化して$\\mathfrak{M}$の正規直交基底$(f_1, f_2)$を構成し、$2 \\times 2$行列$(\\langle f_a, U_\\eta f_b \\rangle)$の行列式として$D$を計算します。
2. 前半は正規直交基底との間の基底変換行列$C$で$G_\\xi(\\mathbf{v}) = C^* G_\\xi(\\mathbf{e}) C$となることを使います。後半は$\\mathfrak{M}$を線形方程式$x_1 - x_2 - x_3 = 0$で表し、条件$x - c w_0 \\in \\mathfrak{M}$から斜交射影$Q$の式を決定します。
:::

::: details 解答
1. **$Z$および$u^* U_\\eta u$の計算**：直接の行列積より

   $$
   u^* u = \\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}
   $$

   ゆえ、$Z = \\det(u^* u) = 4 - 1 = 3$である。また

   $$
   \\begin{aligned}
   u^* U_\\eta u
   &= \\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 0 & 1 \\end{pmatrix}\\begin{pmatrix} 6 & 6 \\\\ 3 & 0 \\\\ 0 & 0 \\end{pmatrix} \\\\
   &= \\begin{pmatrix} 9 & 6 \\\\ 6 & 6 \\end{pmatrix} \\\\
   &= 3\\begin{pmatrix} 3 & 2 \\\\ 2 & 2 \\end{pmatrix}
   \\end{aligned}
   $$

   となるから、$\\rho = 3$に対して$U^\\circ = \\begin{pmatrix} 3 & 2 \\\\ 2 & 2 \\end{pmatrix}$（正定値対称行列）かつ$\\det U^\\circ = 6 - 4 = 2$である。

   **$\\mathfrak{M}$の正規直交基底と$D$の計算**：$v_1 := (1, 1, 0)^t$と$v_2 := (1, 0, 1)^t$にグラム＝シュミット法を適用する。まず$f_1 := \\frac{1}{\\sqrt{2}}(1, 1, 0)^t$とおく。次に$v_2 - \\langle f_1, v_2 \\rangle f_1 = (1, 0, 1)^t - \\frac{1}{2}(1, 1, 0)^t = \\left(\\frac{1}{2}, -\\frac{1}{2}, 1\\right)^t$のノルム$2$乗が$\\frac{1}{4} + \\frac{1}{4} + 1 = \\frac{3}{2}$ゆえ、正規化して$f_2 := \\frac{1}{\\sqrt{6}}(1, -1, 2)^t$を得る。すると$U_\\eta f_1 = \\frac{1}{\\sqrt{2}}(6, 3, 0)^t$、$U_\\eta f_2 = \\frac{1}{\\sqrt{6}}(6, -3, 0)^t$であるから、$B_{ab} = \\langle f_a, U_\\eta f_b \\rangle$の各成分は

   $$
   \\begin{aligned}
   B_{11} &= \\frac{1}{2}(6 + 3) = \\frac{9}{2}, \\\\
   B_{12} &= \\frac{1}{\\sqrt{12}}(6 - 3) = \\frac{\\sqrt{3}}{2}, \\\\
   B_{21} &= \\frac{\\sqrt{3}}{2}, \\\\
   B_{22} &= \\frac{1}{6}(6 + 3) = \\frac{3}{2}
   \\end{aligned}
   $$

   となる。よって

   $$
   \\begin{aligned}
   D
   &= \\det B \\\\
   &= \\frac{9}{2}\\cdot\\frac{3}{2} - \\left(\\frac{\\sqrt{3}}{2}\\right)^2 \\\\
   &= \\frac{27 - 3}{4} \\\\
   &= 6
   \\end{aligned}
   $$

   であり、たしかに$Z \\cdot D = 3 \\cdot 6 = 18 = 2 \\cdot 3^2 = (\\det U^\\circ)\\rho^2$が成り立つ。

2. **グラム行列式比の基底不変性**：$\\mathcal{H}_0$の正規直交基底$\\mathbf{e} = (e_1, \\dots, e_{d_T})$と任意の基底$\\mathbf{v} = (v_1, \\dots, v_{d_T})$を正則な基底変換行列$C = (C_{al}) \\in \\mathrm{GL}_{d_T}(\\mathbb{C})$で$v_l = \\sum_{a=1}^{d_T} C_{al} e_a$と結ぶ。各$\\xi \\in \\{1, \\eta\\}$で$G_\\xi(\\mathbf{e})_{ab} = \\langle \\Theta_\\xi e_a, \\Theta_\\xi e_b \\rangle = \\langle e_a, \\Theta_\\xi^* \\Theta_\\xi e_b \\rangle$ゆえ$\\det G_\\xi(\\mathbf{e}) = Z(\\xi)$であり、第$1$変数反線形・第$2$変数線形性から

   $$
   \\begin{aligned}
   G_\\xi(\\mathbf{v})_{kl}
   &= \\left\\langle \\sum_{a=1}^{d_T} C_{ak}\\Theta_\\xi e_a,\\ \\sum_{b=1}^{d_T} C_{bl}\\Theta_\\xi e_b \\right\\rangle \\\\
   &= \\sum_{a, b=1}^{d_T} \\overline{C_{ak}}\\,G_\\xi(\\mathbf{e})_{ab}\\,C_{bl} \\\\
   &= \\bigl(C^* G_\\xi(\\mathbf{e}) C\\bigr)_{kl}
   \\end{aligned}
   $$

   を得る。したがって$\\det G_\\xi(\\mathbf{v}) = \\lvert\\det C\\rvert^2 Z(\\xi)$となり、$\\det C \\ne 0$および$Z(\\eta) > 0$のもとで

   $$
   \\frac{\\det G_1(\\mathbf{v})}{\\det G_\\eta(\\mathbf{v})}
   = \\frac{\\lvert\\det C\\rvert^2 Z(1)}{\\lvert\\det C\\rvert^2 Z(\\eta)}
   = \\frac{Z(1)}{Z(\\eta)}
   $$

   が基底$\\mathbf{v}$に依らず一定となる。

   **斜交射影での反例と直交性の役割**：$\\mathfrak{M} = \\operatorname{span}_{\\mathbb{C}}\\{(1, 1, 0)^t, (1, 0, 1)^t\\} = \\{x \\in \\mathbb{C}^3 : x_1 - x_2 - x_3 = 0\\}$である。任意の$x = (x_1, x_2, x_3)^t \\in \\mathbb{C}^3$に対し$x - c w_0 = (x_1, x_2, x_3 - c)^t \\in \\mathfrak{M}$となる条件は$x_1 - x_2 - (x_3 - c) = 0$すなわち$c = x_2 + x_3 - x_1$ゆえ、斜交射影は$Q(x_1, x_2, x_3)^t = (x_1, x_2, x_1 - x_2)^t$となる。$\\mathfrak{M}$の基底$(v_1, v_2)$に$Q U_\\eta$を作用させると、

   $$
   \\begin{aligned}
   Q U_\\eta v_1 &= Q(6, 3, 0)^t = (6, 3, 3)^t = 3v_1 + 3v_2, \\\\
   Q U_\\eta v_2 &= Q(6, 0, 0)^t = (6, 0, 6)^t = 6v_2
   \\end{aligned}
   $$

   となるから、基底$(v_1, v_2)$に関する$Q U_\\eta|_{\\mathfrak{M}}$の表現行列は$\\begin{pmatrix} 3 & 0 \\\\ 3 & 6 \\end{pmatrix}$となり、$\\det(Q U_\\eta|_{\\mathfrak{M}}) = 18$である。よって$Z \\cdot \\det(Q U_\\eta|_{\\mathfrak{M}}) = 3 \\cdot 18 = 54 \\ne 18 = (\\det U^\\circ)\\rho^2$と破綻する。

   定理 77.3の証明で$\\det(u^* U_\\eta u)$が$Z \\cdot D$へ分解できた鍵は、直交射影$P_\\eta$の性質$w - P_\\eta w \\perp \\mathfrak{M}$（すなわち$P_\\eta^* f_a = f_a$）により、任意の$f_a \\in \\mathfrak{M}$と任意の$w \\in \\mathcal{V}_{j, \\eta}$に対して$\\langle f_a, w \\rangle = \\langle f_a, P_\\eta w \\rangle$が成り立つことにある。このため$w = U_\\eta f_b$とおいても表現行列の成分$B_{ab} = \\langle f_a, P_\\eta U_\\eta f_b \\rangle$が$\\langle f_a, U_\\eta f_b \\rangle$と一致し、$u^* U_\\eta u$の表現行列が$A^* B A$となって行列式が分解する。斜交射影$Q$では$w - Qw \\in \\mathbb{C}w_0$が$\\mathfrak{M}$と直交しない場合があり（たとえば$w = w_0$では$Qw_0 = 0$ゆえ$w_0 - Qw_0 = w_0$となり、$\\langle v_2, w_0 \\rangle = 1 \\ne 0$から$\\mathfrak{M}$と直交しない）、一般の$w \\in \\mathcal{V}_{j, \\eta}$で$\\langle f_a, w \\rangle = \\langle f_a, Qw \\rangle$が成り立たないため随伴$u^*$との整合性が失われるのである。$\\blacksquare$
:::
`,e={};export{e as figures,a as rawExerciseMarkdown,$ as rawMarkdown};
