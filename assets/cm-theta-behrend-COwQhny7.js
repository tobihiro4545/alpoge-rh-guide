const $=`# 第<!--chnum:cm-theta-behrend-->66<!--/chnum-->章 CM周期正規化とテータ級数の原点微分——ジェット展開と全素数での$p$進整性

<!--ch:mass-inner-product-theta-->[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->では、総定値ユニタリ群上の代数的保型形式空間にレベル精密化で不変な質量重み付き内積を定め、同じ属のエルミート格子の重み付き平均から上半平面上のテータ級数$\\Theta(f)(\\tau)$（$\\tau \\in \\mathbb{H}$）を作る$1$変数模型を調べた。後続のリフトへ持ち越す基盤はこの質量と質量重み付き内積であり、あの$2$類模型で最初の$2$係数から見えた単射性が一般のリフトにそのまま移るわけではない。第XIII部（<!--ch:cm-theta-behrend..admissible-data-scales-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）では、素数ごとの割り切れ方をテータ関数の原点における高階偏微分から引き出す局所的な仕組みと、その評価を動かす尺度・補助素数の組を整える。

まず<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 §{n}.4 系 {n}.1-->[第51章 §51.4 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->の目標を確認しよう。対象法$q' \\in \\mathbb{N}$と境界の実数$\\beta \\in (\\frac{1}{2}, 1)$を任意に固定し、補助法$q_0 = 18480 q'$（$d_0 = q_0/2 - 1$）とおく。ここで$\\beta$は右半平面を切り出す境界の実数であって、実零点や特定の零点そのものではない。仮定するのではなくこれから示すべき目標は、各素数$d \\equiv d_0 \\pmod{q_0}$ごとに、ある閾値$X_d \\ge 1$（$q', \\beta, d$に依存してよい）をとって、すべての実数$u \\ge X_d$で片側上界$R_{q_0}(u) \\le u^{\\beta - 1}$を成り立たせることである。

<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->まででこの上界を示せば、<!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 定理 {n}.2-->[第51章 定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->と誘導指標の零点一致により、法$q'$のすべてのディリクレ指標$\\chi \\bmod q'$（誘導指標を含む）の$L$関数$L(s, \\chi)$について半平面$\\operatorname{Re}(s) > \\beta$（$s \\ne 1$）での無零点性が得られ、最後にすべての$q' \\in \\mathbb{N}$と$\\beta \\in (\\frac{1}{2}, 1)$にわたって<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->を適用することでディリクレGRH（$q' = 1$でリーマン予想）が従う。そのために、独立な列を送った先の像の体積の二乗（<!--ch:covolume-simultaneous-index-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)<!--/ch-->で定める複素内積のグラム行列式を、座標の体自己同型すべてにわたって測った量）に共通の上界と、分母を払う費用を組み合わせた量に下限を付けて突き合わせる道筋は次の四段階からなる。

1. **どの素数が効くかの選別**
   補助組$P = (q_0, d)$に付随する虚$2$次体$K = \\mathbb{Q}(\\sqrt{-d})$の分解法則（<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->）を使い、不活性素数・分解素数・分岐素数のそれぞれでどの評価が働くかを切り分ける。
2. **微分の分母制御と不活性素数での可除性**
   変数の尺度を揃えたテータ関数を原点で高階偏微分し、まずすべての素数$p$に関して原点微分に分母が現れないこと（本章）を確かめ、続いて不活性素数で微分の階数と損失の差し引きから正の$p$進付値下界が出る条件と、複数座標の衝突でその利得が削られること（<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->）を調べる。
3. **衝突を抑える座標配置と補助データの同時確保**
   球面上の格子点配置を使って座標の衝突を半数以下に抑えつつ、後続の評価に必要な尺度と補助素数の組を十分大きな自然数$x$ごとに同時に確保する（<!--ch:behrend-iwasawa-tower..admissible-data-scales-->[第68章](./ch68-behrend-sphere-and-iwasawa-tower.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）。ただし第XIII部（<!--ch:cm-theta-behrend..admissible-data-scales-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）で示すのはこの局所的な微分模型とデータの存在までであり、独立列の存在やリフト全体にわたる算術的評価まで示すわけではない（後者への一般化は原典[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の入力である）。
4. **同じ独立列での上下界の突き合わせと実数補間**
   第XIV部・第XV部（<!--ch:theta-kernels-seesaw..grh-rh-completion-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）では、まず<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->で十分多くの独立方向を確保し、<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で原典の算術的評価と合わせて短い独立列$y$を選び直すことで、分母を払う費用を抑えつつ、素数冪残差が**負号付きで**入る共通の対数上界を得る。続いて<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->でその**同じ列$y$**に対し、この共通の上界と分母の費用を組み合わせた量に積公式から算術的下界を導く。先に選んだ同じ列$y$に対する上界と下界をこの順で突き合わせるからこそ共通の主項が相殺し、<!--ch:main-inequality-->[第80章](./ch80-main-inequality-and-completion.md)<!--/ch-->で離散尺度の残差を取り出したのち、<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で副尺度項の処理と実数への補間を行って<!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->の目標を閉じる。

では、標数$0$の数体上でどうやって素数ごとの割り切れ方を引き出すのか。<!--ch:hasse-derivatives..stepanov-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->のステパノフ法では、標数$p$で$p$乗写像が加法を保つ性質とハッセ微分を組み合わせて高い重複度を得たが、標数$0$では$a = b = 1$で$(1 + 1)^p = 2^p \\ne 2 = 1^p + 1^p$となるため$(a + b)^p = a^p + b^p$を恒等式として使えず、同じ手は取れない。そこで第XIII部の最初の二章では、通常の有理数で素数$19$に対する$\\frac{2}{19}$、$2$、$38 = 2 \\cdot 19$を順に「分母に$19$がある（指数$-1$）」「分母に$19$はない（指数$0$）」「分子に$19$が正の指数で残る（指数$+1$）」と見分けるのと同じ二段階を踏む。まず本章で、すべての素数$p$に関して原点微分の値に**分母が現れない**（$p$進付値が$0$以上になる）ことを確かめ、次章<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->で、不活性素数において**分子側にどれだけ素数の因子が残るか**（付値がどれだけ正に伸びるか）を計算する。

ここで「分母がない」とは注目している素数$p$に関して既約分母が$p$で割れないこと（<!--ref:hermitian-lattices#lem-62-1|第{n}章 補題 {n}.1-->[第62章 補題 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#lem-62-1)<!--/ref-->の$\\mathbb{Z}_{(p)}$；たとえば$\\frac{2}{3}$も$p = 19$に関しては分母がない）を指す。また<!--ref:cm-theta-behrend#sec-66-3|§{n}.3-->[§66.3](#sec-66-3)<!--/ref-->で素数のべき根まで含む体$\\mathbb{C}_p$へ付値を広げると分数付値も現れるため、一般の$\\mathbb{C}_p$の数では付値が正（$> 0$）であることと$1$以上（$\\ge 1$）であることを混同してはならない。本章では$1$変数の平行移動と原点微分の手計算から出発して数体と尺度の設定（原典[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の周期評価を含む）を導入し（<!--ref:cm-theta-behrend#sec-66-1|§{n}.1-->[§66.1](#sec-66-1)<!--/ref-->〜<!--ref:cm-theta-behrend#sec-66-2|§{n}.2-->[§66.2](#sec-66-2)<!--/ref-->）、展開係数が最初から整であるべき級数の形式的な整性（<!--ref:cm-theta-behrend#sec-66-3|§{n}.3-->[§66.3](#sec-66-3)<!--/ref-->）と、展開係数に分母が現れ得る実際のテータ級数に対して原典[\`[Ser26]\`](../references/bibliography.md#bib-ser26)が与える算術的な整性評価（<!--ref:cm-theta-behrend#sec-66-4|§{n}.4-->[§66.4](#sec-66-4)<!--/ref-->）とを切り分けて、<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->へ渡す土台を固めよう。

---

<a id="sec-66-1"></a>
## §66.1 補助組$P = (q_0, d)$と円分CM体上のテータ級数

::: prereq
### ワイエルシュトラスのM判定法と項別微分 | <!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->
優級数による一様収束判定と、広義一様収束する正則関数列の正則性・項別微分。

### 素数 $d \\equiv 7 \\pmod 8$ が定める実奇指標 | <!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->
素数$d \\equiv 7 \\pmod 8$が定める実奇原始指標$\\chi_{-d}$と導手。

### 補助法 $18480 \\mid q_0$ の分解条件と円分体の素数分解 | <!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref-->
$18480 \\mid q_0$に対する虚$2$次体$\\mathbb{Q}(\\sqrt{-d})$での素数分解条件と、円分体における素イデアル分解。

### 2次体の整基底とCM体の内在的複素共役 | <!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-55-1|第{n}章 命題 {n}.1-->[第55章 命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->
虚$2$次体の整数環・整基底・ノルム、および内在的複素共役によるCM体の特徴づけ。

### 格子テータ級数とCM体上のエルミート空間 | <!--ref:lattice-poisson-theta#def-58-4|第{n}章 定義 {n}.4-->[第58章 定義 58.4](./ch58-lattice-poisson-and-theta-series.md#def-58-4)<!--/ref-->・<!--ref:hermitian-lattices#def-62-1|第{n}章 定義 {n}.1-->[第62章 定義 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-1)<!--/ref-->
上半平面上の格子テータ級数と、CM体上の総正定値エルミート空間の枠組み。
:::

### テータ関数の平行移動座標と1変数模型

<!--ref:lattice-poisson-theta#def-58-4|第{n}章 定義 {n}.4-->[第58章 定義 58.4](./ch58-lattice-poisson-and-theta-series.md#def-58-4)<!--/ref-->の格子テータ級数$\\theta_L(\\tau) = \\sum_{v \\in L} e(\\tau Q(v))$では、固定された格子$L$に対して上半平面の変数$\\tau \\in \\mathbb{H}$が各項の位相とガウス減衰の強さを動かしていた。これに対し本章で微分するのは$\\tau$ではなく、平行移動に関わる複素座標$z$である。まず$1$変数模型として、複素数$z \\in \\mathbb{C}$に対して級数

$$
\\vartheta_1(z) := \\sum_{n \\in \\mathbb{Z}} e^{-\\pi n^2} \\exp(nz)
$$

をおく（指数部分を$-\\pi n^2 + nz = -\\pi\\bigl(n - \\frac{z}{2\\pi}\\bigr)^2 + \\frac{z^2}{4\\pi}$と平方完成すれば、

$$
\\vartheta_1(z) = \\exp\\!\\left(\\frac{z^2}{4\\pi}\\right) \\sum_{n \\in \\mathbb{Z}} \\exp\\!\\left(-\\pi\\left(n - \\frac{z}{2\\pi}\\right)^2\\right)
$$

となり、<!--ex:lattice-poisson-theta#exr-58-3|第{n}章 問題 {n}.3-->[第58章 問題 58.3](../exercises/ex58.md#exr-58-3)<!--/ex-->の平行移動変数の複素化$n - \\frac{z}{2\\pi}$と外側のガウス因子$\\exp\\bigl(\\frac{z^2}{4\\pi}\\bigr)$が現れる；ただしこの$1$変数式だけで後述するアデール上のハイゼンベルク作用全体を表すわけではない）。

任意の$R > 0$と$k \\in \\mathbb{Z}_{\\ge 0}$を固定する（$k = 0,\\ n = 0$では$0^0 := 1$とし、定数項$n = 0$は$1$をとる）。閉円板$\\overline{D(0, R)} = \\{z \\in \\mathbb{C} : \\lvert z\\rvert \\le R\\}$上のすべての$z$と$n \\in \\mathbb{Z}$に対して$\\lvert n^k e^{-\\pi n^2}\\exp(nz)\\rvert \\le \\lvert n\\rvert^k \\exp(-\\pi n^2 + R\\lvert n\\rvert)$が成り立つ。$\\lvert n\\rvert \\ge R$では$-\\pi n^2 + R\\lvert n\\rvert \\le -(\\pi - 1)n^2$となるから、優級数$\\sum_{n \\in \\mathbb{Z}} \\lvert n\\rvert^k \\exp(-\\pi n^2 + R\\lvert n\\rvert)$は$k = 0$の$n = 0$定数項を含めて収束する。

<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)のM判定法の証明（$\\sup$を尾部の優級数和で抑える評価）は閉円板$\\overline{D(0, R)}$上でも同様に成り立つため、対称部分和$S_N(z) := \\sum_{n=-N}^N e^{-\\pi n^2}\\exp(nz)$は任意の$\\overline{D(0, R)}$上で絶対かつ一様に収束する。<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)により$\\vartheta_1$は$\\mathbb{C}$上の整関数であり、すべての$k \\in \\mathbb{Z}_{\\ge 0}$について項別微分できる：

$$
\\vartheta_1^{(k)}(z) = \\sum_{n \\in \\mathbb{Z}} n^k e^{-\\pi n^2} \\exp(nz).
$$

原点$z = 0$を代入すると$k = 1$では$\\vartheta_1'(0) = 0$、$k = 2$では

$$
\\vartheta_1''(0) = \\sum_{n \\in \\mathbb{Z}} n^2 e^{-\\pi n^2} = 2\\sum_{n=1}^{\\infty} n^2 e^{-\\pi n^2} > 0
$$

となる。このように平行移動したガウス和に外側の因子$\\exp\\bigl(\\frac{z^2}{4\\pi}\\bigr)$を掛けた$\\vartheta_1(z)$の原点微分は、格子ベクトルの座標モーメント$\\sum_{n \\in \\mathbb{Z}} n^k e^{-\\pi n^2}$を取り出す操作にほかならない。実際、<!--ex:cm-theta-behrend#exr-66-1|問題 {n}.1-->[問題 66.1](../exercises/ex66.md#exr-66-1)<!--/ex--> (1)で示す通り$\\vartheta_1''(0)/\\vartheta_1(0) = \\frac{1}{4\\pi}$と計算できる。もっとも、後述の<!--ref:cm-theta-behrend#sec-66-3|§{n}.3-->[§66.3](#sec-66-3)<!--/ref-->で環準同型$\\iota_p\\colon \\mathbb{C} \\to \\mathbb{C}_p$を一つ選べば展開の各係数を$\\mathbb{C}_p$へ移すこと自体はできるものの、複素平面での級数収束だけでは値の$p$整性は保証されず、$\\pi$などの因子を含む無正規化の式のままでは後述の算術的評価を適用できない。高次元のテータ級数$\\Theta_f(z)$において、変数を周期尺度$J$でスケーリングして整えることで初めて、原典[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の算術的な$p$進整性評価（<!--ref:cm-theta-behrend#sec-66-4|§{n}.4-->[§66.4](#sec-66-4)<!--/ref-->）とCM正規形（<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->）を適用できるようになる<!--mn:mn-66-1-->。

::: margin mn-66-1 | 変数の役割の違い | 変数を周期尺度$J$でスケーリングして整える
<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->の格子テータ級数は上半平面の変数$\\tau$の関数ですが、本章の$\\Theta_f(z)$は平行移動の複素座標$z$を変数にとります。後述の評価を適用できるよう、基準の周期尺度$J$を座標$z$に掛けて正規化します。
:::

---

### 補助組 $P = (q_0, d)$・円分CM体 $E$ と無限素点の座標

<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の二重フィルタと<!--ch:prime-splitting-quadratic-->[第54章](./ch54-prime-splitting-and-quadratic-laws.md)<!--/ch-->の分解法則を受けて、**ルーク・サーナウ**（Luke Sernau）らによる短縮版の形式証明[\`[Ser26]\`](../references/bibliography.md#bib-ser26)が用いる数体・CM型・標準エルミート空間を定めよう。ここで記号$\\tau$の役割の変化を明確にしておく。<!--ch:mass-inner-product-theta-->[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->までの保型形式の文脈では$\\tau \\in \\mathbb{H}$が上半平面上の複素変数であったが、本章以降では円分CM体$E = K(e(1/q_1))$の複素共役をなす埋め込みの対それぞれから$K$上で$\\iota_K$となる埋め込み$\\sigma_\\tau$を選んだ**CM型$\\Phi$の添字$\\tau \\in (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$**（指標ではない）を表し、微分する側の複素変数には$z = (z_{\\tau, i})_{\\tau \\in \\Phi,\\, 1 \\le i \\le n}$を用いる。

下の定義 66.1 では、$V.\\mathrm{finitePart}$に属するテストベクトル$f$にハイゼンベルク平行移動作用$\\varrho(z)$を施してテータ汎関数$\\theta$を作用させ、ガウス補正因子$\\exp(\\lVert z\\rVert^2/2)$を掛けて$\\Theta_f(z)$を作る（因子$\\exp(\\lVert z\\rVert^2/2)$自体は$\\lVert z\\rVert^2 = \\sum_{\\tau, i} \\lvert z_{\\tau, i}\\rvert^2$に複素共役も含み正則ではないが、補正後の積$\\Theta_f(z)$全体が各座標$z_{\\tau, i}$について正則な整関数になることが[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の外部入力である）。先ほどの$1$変数例$\\vartheta_1(z)$とは、平行移動の変数に沿って原点で微分する点が共通している。

なお本節では標準エルミート空間の条件\`IsStd\`および整テータ関数$\\Theta_f$と直線テイラー展開の定理\`taylor_line_eq_subst_jetSeries\`を[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から用い、非分解素数に対する$p \\nmid q_1$、$K \\cap \\mathbb{Q}(e(1/q_1)) = \\mathbb{Q}$、および$E$のCM体構造を本書で証明する（周期尺度\`jetScale\`の絶対値公式\`norm_jetScale_sq\`は次節<!--ref:cm-theta-behrend#sec-66-2|§{n}.2-->[§66.2](#sec-66-2)<!--/ref-->で[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の外部結果として導入し、そこから従う命題 66.1 の初等的なノルム変換と区別する）。

<a id="def-66-1"></a>
> **定義 66.1（補助組 $P = (q_0, d)$・円分CM体 $E$・CM型 $\\Phi$ とテータ核 $\\Theta_f$）**
>
> 1. **補助組 $P = (q_0, d)$ と虚$2$次体 $K$**
>    $q_0 \\in \\mathbb{N}$を$18480 = 2^4 \\cdot 3 \\cdot 5 \\cdot 7 \\cdot 11$の正の倍数とし、$d \\in \\mathcal{P}$を合同条件
>
>    $$
>    d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}
>    $$
>
>    を満たす素数とする。$P := (q_0, d)$とおき、虚$2$次体$K := \\mathbb{Q}(\\sqrt{-d})$を定める（<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->より$d \\equiv 7 \\pmod 8$、基本判別式$-d$、$\\mathcal{O}_K = \\mathbb{Z}\\bigl[\\frac{1 + \\sqrt{-d}}{2}\\bigr]$、かつ$q_0$の全素因数は$K$で分解する）。複素埋め込み$\\iota_K\\colon K \\hookrightarrow \\mathbb{C}$を$\\iota_K(\\sqrt{-d}) := i\\sqrt{d}$で固定する。
> 2. **スケール法 $q_1$ と円分CM体 $E$**
>    正の整数$s \\in \\mathbb{N}$に対し、$\\lfloor\\log_3 s\\rfloor \\in \\mathbb{Z}_{\\ge 0}$を用いて
>
>    $$
>    \\begin{aligned}
>    \\ell_0 &:= 3^{\\lfloor\\log_3 s\\rfloor + 4}, \\\\
>    q_1 &:= 3\\ell_0\\, 2^s q_0
>    \\end{aligned}
>    $$
>
>    と定め、円分体$K_{q_1} := \\mathbb{Q}(e(1/q_1)) \\subset \\mathbb{C}$と合成体$E := K(e(1/q_1)) \\subset \\mathbb{C}$を置く（$e(1/q_1) = e^{2\\pi i / q_1}$）。
> 3. **CM型 $\\Phi$ の単元群との同一視**
>    体埋め込みの集合$\\Phi := \\{\\sigma\\colon E \\hookrightarrow \\mathbb{C} : \\sigma|_K = \\iota_K\\}$をとる。各$\\tau \\in (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$に対し$\\sigma_\\tau|_K = \\iota_K$かつ$\\sigma_\\tau\\bigl(e(1/q_1)\\bigr) := e(\\tau/q_1)$を満たす埋め込み$\\sigma_\\tau \\in \\Phi$を通じて、$\\Phi$を$(\\mathbb{Z}/q_1\\mathbb{Z})^\\times$と同一視する（添字$\\tau \\in (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$は上半平面の変数$\\tau \\in \\mathbb{H}$と文脈で区別する）。
> 4. **標準エルミート空間 $V$ と整テータ関数 $\\Theta_f(z)$**
>    階数$n \\in \\mathbb{N}$に対し、$V$を$E$上の標準エルミート空間（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`IsStd\`、すなわちすべての無限素点で符号がすべて正の$(n, 0)$であり、局所エルミート構造を指定するアデールの基点が単位元$1$である総正定値エルミート空間）とする。無限素点$\\Phi$上の座標空間$\\mathbb{C}^{\\Phi \\times \\{1, \\dots, n\\}}$の元$z = (z_{\\tau, i})_{\\tau \\in \\Phi,\\, 1 \\le i \\le n}$にユークリッドノルム$\\lVert z\\rVert^2 := \\sum_{\\tau \\in \\Phi}\\sum_{i=1}^n \\lvert z_{\\tau, i}\\rvert^2$を定める。
>
>    [\`[Ser26]\`](../references/bibliography.md#bib-ser26)において真空ベクトルの有限成分ハイゼンベルク平行移動たちが張る複素線形包を$V.\\mathrm{finitePart}$と記す。テストベクトル$f \\in V.\\mathrm{finitePart}$に対し、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)のテータ汎関数$\\theta$と無限成分上のハイゼンベルク平行移動作用$\\varrho(z)$を用いて
>
>    $$
>    \\Theta_f(z) := \\theta\\bigl(\\varrho(z)f\\bigr)\\exp\\!\\left(\\frac{\\lVert z\\rVert^2}{2}\\right)
>    $$
>
>    と定める（これが各変数$z_{\\tau, i}$について$\\mathbb{C}^{\\Phi \\times \\{1, \\dots, n\\}}$上の整関数になることは[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の入力である）。

定義 66.1 (2), (3)の整合性を手で証明しよう。まず$18480 \\mid q_0$より$2$と$3$はすでに$q_0$を割っており、$q_1 = 3\\ell_0 2^s q_0$（$\\ell_0 = 3^{\\lfloor\\log_3 s\\rfloor + 4}$）で新たな素因数は一つも加わらないから、$q_1$と$q_0$はまったく同じ素因数集合を持つ。したがって素数$p \\in \\mathcal{P}$が$K$で分解しない（$\\chi_{-d}(p) \\ne +1$、すなわち不活性または分岐$p = d$）ならば、<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (2)の対偶により$p \\nmid q_0$、ゆえに自動的に

$$
p \\nmid q_1
$$

が成り立つ。よって$(p \\bmod q_1) \\in (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$であり、後に現れる$-p^e \\tau \\pmod{q_1}$はすべての$e \\in \\mathbb{Z}_{\\ge 0}$でつねに$\\Phi = (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$に属する。

次に$K \\cap K_{q_1} = \\mathbb{Q}$と$\\Phi$の構成を確かめる。$d$自身も$d \\nmid q_1$を満たすため、円分体$K_{q_1} = \\mathbb{Q}(e(1/q_1))$では<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (2)（$\\nu_d(q_1) = 0,\\ e = \\varphi(1) = 1$）より$d$は不分岐であり、$d\\mathcal{O}_{K_{q_1}} = \\mathfrak{P}_1 \\cdots \\mathfrak{P}_g$は相異なる素イデアルの積に分かれる。一方、$K = \\mathbb{Q}(\\sqrt{-d})$では<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref--> (3)より$d\\mathcal{O}_K = \\mathfrak{p}^2$（$\\mathfrak{p}$は$\\mathcal{O}_K$の素イデアル）と分岐する。

$[K : \\mathbb{Q}] = 2$ゆえ、部分体$K \\cap K_{q_1}$は$\\mathbb{Q}$か$K$に一致する。もし$K \\subseteq K_{q_1}$なら$\\mathcal{O}_K \\subseteq \\mathcal{O}_{K_{q_1}}$であり、$d\\mathcal{O}_K = \\mathfrak{p}^2$を$\\mathcal{O}_{K_{q_1}}$へ拡大したイデアルは

$$
d\\mathcal{O}_{K_{q_1}} = (\\mathfrak{p}\\mathcal{O}_{K_{q_1}})^2
$$

を満たす。$d \\ne 0$かつ$d \\notin \\mathcal{O}_{K_{q_1}}^\\times$（$d\\mathcal{O}_{K_{q_1}} \\subsetneq \\mathcal{O}_{K_{q_1}}$）と直前の$2$乗の等式より、$\\mathfrak{p}\\mathcal{O}_{K_{q_1}}$も非零真イデアルである。よってその素イデアル分解を$2$乗すれば$d\\mathcal{O}_{K_{q_1}}$のすべての素イデアル指数が$2$以上の偶数となり、一意分解（<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 §{n}.2 定理 {n}.1-->[第53章 §53.2 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)）のもとで上の不分岐分解と矛盾する。

したがって$K \\cap K_{q_1} = \\mathbb{Q}$である。とくに$\\sqrt{-d} \\notin K_{q_1}$ゆえ、$X^2 + d \\in K_{q_1}[X]$は$K_{q_1}$に根を持たず既約である（<!--ref:polynomial-rings#lem-32-2|第{n}章 補題 {n}.2-->[第32章 補題 32.2](./ch32-ideals-and-polynomial-rings.md#lem-32-2)<!--/ref--> (2)）。ゆえに$E = K_{q_1}(\\sqrt{-d}) \\cong K_{q_1}[X]/(X^2 + d)$は$K_{q_1}$-基底$(1, \\sqrt{-d})$を持ち、$[E : K_{q_1}] = 2$、$[E : \\mathbb{Q}] = 2\\varphi(q_1)$、$[E : K] = \\varphi(q_1)$が成り立つ。

各$\\tau \\in (\\mathbb{Z}/q_1\\mathbb{Z})^\\times$が定める$K_{q_1}$の埋め込み$\\sigma_\\tau^0\\bigl(e(1/q_1)\\bigr) = e(\\tau/q_1)$は、基底$(1, \\sqrt{-d})$（$x, y \\in K_{q_1}$）上で次の$2$通りに$E$へ延長され、これら$2\\varphi(q_1)$個が$E$の複素埋め込み全体を尽くす：

$$
\\begin{aligned}
\\sigma_\\tau\\bigl(x + y\\sqrt{-d}\\bigr) &:= \\sigma_\\tau^0(x) + i\\sqrt{d}\\,\\sigma_\\tau^0(y), \\\\
\\widetilde{\\sigma}_\\tau\\bigl(x + y\\sqrt{-d}\\bigr) &:= \\sigma_\\tau^0(x) - i\\sqrt{d}\\,\\sigma_\\tau^0(y).
\\end{aligned}
$$

どの埋め込みでも$\\sqrt{-d} \\mapsto \\pm i\\sqrt{d} \\notin \\mathbb{R}$となるため$E$は総虚体である。さらに$K_{q_1}$の内在的複素共役$\\tau_{K_{q_1}}\\bigl(e(1/q_1)\\bigr) = e(-1/q_1)$（<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (1)）を用いて

$$
\\tau_E\\bigl(x + y\\sqrt{-d}\\bigr) := \\tau_{K_{q_1}}(x) - \\tau_{K_{q_1}}(y)\\,\\sqrt{-d}
$$

と定めれば、$\\tau_E \\in \\operatorname{Aut}(E)$はすべての埋め込みで$\\sigma_\\tau \\circ \\tau_E = \\overline{\\sigma_\\tau} = \\widetilde{\\sigma}_{-\\tau}$および$\\widetilde{\\sigma}_\\tau \\circ \\tau_E = \\overline{\\widetilde{\\sigma}_\\tau} = \\sigma_{-\\tau}$を満たすから、<!--ref:cm-fields-inert-primes#prop-55-1|第{n}章 命題 {n}.1-->[第55章 命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref--> (2)により$E$はCM体である。

また各複素共役対$\\{\\sigma_\\tau, \\overline{\\sigma_\\tau}\\} = \\{\\sigma_\\tau, \\widetilde{\\sigma}_{-\\tau}\\}$のうち、$K$への制限が$\\iota_K$に一致するのは$\\sigma_\\tau$の側ちょうど$1$つである。したがって$\\Phi = \\{\\sigma_\\tau : \\tau \\in (\\mathbb{Z}/q_1\\mathbb{Z})^\\times\\}$は共役対の完全代表系（要素数$\\#\\Phi = \\varphi(q_1)$のCM型）をなす。

最小の補助組$q_0 = 18480,\\ d = 9239$（<!--ref:prime-splitting-quadratic#sec-54-4|第{n}章 §{n}.4-->[第54章 §54.4](./ch54-prime-splitting-and-quadratic-laws.md#sec-54-4)<!--/ref-->）で$s = 1$（$\\ell_0 = 3^4 = 81$）とおくと、$q_1 = 3 \\cdot 81 \\cdot 2^1 \\cdot 18480 = 8{,}981{,}280$となる（$s = 1$は仕組みを調べる最小例であり、<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->以降で十分大きい$x$に合わせてとる$s$とは異なる）。

また定義 66.1 (4)のテストベクトル$f \\in V.\\mathrm{finitePart}$に対して、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の定理\`taylor_line_eq_subst_jetSeries\`により、任意の倍率$a \\in \\mathbb{C}$と方向$v = (v_{\\tau, i}) \\in \\mathbb{C}^{\\Phi \\times \\{1, \\dots, n\\}}$に対する$1$変数関数$t \\mapsto \\Theta_f(a t v)$の原点$t = 0$におけるテイラー展開は、倍率$a$込みで定まる多変数形式べき級数\`V.jetSeries a f\`（数式では$V.\\mathrm{jetSeries}\\;a\\;f$）に$z_{\\tau, i} = t v_{\\tau, i}$を代入した級数と一致する（なお$V$の各因子および$\\theta, \\varrho(z), \\Theta_f$の表現論的構成の詳細は[\`[Ser26]\`](../references/bibliography.md#bib-ser26)による）。

---

<a id="sec-66-2"></a>
## §66.2 CM周期$\\Omega_0$と正規化尺度$J$のノルム恒等式

::: prereq
### 実非主指標の非消滅 | <!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->
実奇原始指標$\\chi_{-d}$に対して$L(1, \\chi_{-d}) > 0$であること（これにより量$\\Omega$に現れる対数微分比$L'(1, \\chi_{-d})/L(1, \\chi_{-d})$の分母が消えない；なおCM周期$\\Omega_0 \\in \\mathbb{C}^\\times$の非零性は周期格子の定義による別事項である）。

### 2次体の整基底とノルム | <!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->
虚$2$次体$K = \\mathbb{Q}(\\sqrt{-d})$の整数環$\\mathcal{O}_K$、整基底、およびノルム（基本平行四辺形の面積は本節で計算する）。

### CM座標とエルミート空間 | <!--ref:cm-theta-behrend#def-66-1|§{n}.1 定義 {n}.1-->[§66.1 定義 66.1](#def-66-1)<!--/ref-->
補助組$P = (q_0, d)$、虚$2$次体の複素埋め込み$\\iota_K\\colon K \\hookrightarrow \\mathbb{C}$、円分CM体$E = K(e(1/q_1))$とCM埋め込み$\\Phi$、および標準エルミート空間$V$（基準尺度$J$の絶対値公式は本節で外部結果として導入し、そこから従うノルム変換を命題 66.1 で証明する）。
:::

<!--ref:cm-theta-behrend#sec-66-4|§{n}.4-->[§66.4](#sec-66-4)<!--/ref-->の$p$進評価や<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->のCM正規形を適用できるよう、変数$z$に掛かる基準の周期尺度$J$を定めよう。<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (2)より$\\mathcal{O}_K = \\mathbb{Z} \\oplus \\mathbb{Z}\\frac{1 + \\sqrt{-d}}{2}$であり、$\\iota_K(1) = 1,\\ \\iota_K\\bigl(\\frac{1 + \\sqrt{-d}}{2}\\bigr) = \\frac{1 + i\\sqrt{d}}{2}$は底辺$1$・高さ$\\frac{\\sqrt{d}}{2}$を張るから、埋め込み像$\\iota_K(\\mathcal{O}_K) \\subset \\mathbb{C}$の基本平行四辺形面積（余体積）は$1 \\cdot \\frac{\\sqrt{d}}{2} = \\frac{\\sqrt{d}}{2}$と計算できる。したがってCM楕円曲線に付随するCM周期$\\Omega_0 \\in \\mathbb{C}^\\times$による周期格子$\\Omega_0\\,\\iota_K(\\mathcal{O}_K) \\subset \\mathbb{C}$は

$$
\\operatorname{covol}\\bigl(\\Omega_0\\,\\iota_K(\\mathcal{O}_K)\\bigr) = \\frac{\\lvert\\Omega_0\\rvert^2\\sqrt{d}}{2}
$$

を持つ。そこで[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の定義\`jetScale\`に従い、モデル選択から定まる非零定数$\\mathrm{periodFactor} \\in \\mathbb{C}^\\times$を用いて周期尺度$J \\in \\mathbb{C}^\\times$を

$$
J := \\mathrm{periodFactor}\\cdot\\frac{\\sqrt{2\\pi/\\sqrt{d}}}{\\Omega_0}
$$

と定める（$\\Omega_0,\\ J$および次の$\\Omega$は数体$E$の元とは仮定しない）。

この尺度$J$の通常の絶対値平方は、$E$の根判別式$\\mathrm{rd}_E := \\lvert d_E\\rvert^{1/[E:\\mathbb{Q}]} > 0$と対数微分$L'(1, \\chi_{-d})/L(1, \\chi_{-d})$で記述される。ここで$d \\equiv 7 \\pmod 8$は奇素数ゆえ、<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (1)および<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->より$\\chi_{-d}(n) = \\left(\\frac{n}{d}\\right)$は法$d$の実ディリクレ指標であり、$\\gcd(-1, d) = 1$で$\\chi_{-d}(-1) = -1 \\ne 1 = \\chi_{0, d}(-1)$を満たすから**実非主指標**である。よって実非主指標に対する<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (1)により$L(1, \\chi_{-d}) > 0$（とくに$L(1, \\chi_{-d}) \\ne 0$）が保証される。

これと<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)の$\\gamma_{\\mathrm{E}}$から正の実数

$$
\\Omega := \\exp\\!\\left(\\gamma_{\\mathrm{E}} - \\operatorname{Re}\\frac{L'(1, \\chi_{-d})}{L(1, \\chi_{-d})}\\right)\\cdot\\frac{2\\pi}{\\mathrm{rd}_E}
$$

（CM周期$\\Omega_0$とは別）を定めると、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の定理\`norm_jetScale_sq\`はチョウラ＝セルバーグの周期公式に基づき

$$
\\lvert J\\rvert^2 = \\frac{1}{\\Omega}
$$

を与える。ここから次のノルムスケーリングが直ちに従う。

<a id="prop-66-1"></a>
> **命題 66.1（周期尺度 $J$ の絶対値とノルムスケーリング）**
> 定義 66.1 の設定と$\\Omega$の定義のもとで、$\\lvert J\\rvert^2 = \\frac{1}{\\Omega}$が成り立つとする。このとき$\\mathrm{N}_{K/\\mathbb{Q}}(u) = M$（$M \\ge 0$）を満たす任意の元$u \\in K$に対して、
>
> $$
> \\lvert\\iota_K(u)J\\rvert^2 = \\frac{M}{\\Omega}
> $$
>
> が成り立つ。

**証明.** $u \\in K = \\mathbb{Q}(\\sqrt{-d})$は有理数$a, b \\in \\mathbb{Q}$により$u = a + b\\sqrt{-d}$と書ける。定義 66.1 (1)の$\\iota_K(\\sqrt{-d}) = i\\sqrt{d}$と<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (1)より$\\lvert\\iota_K(u)\\rvert^2 = a^2 + d b^2 = \\mathrm{N}_{K/\\mathbb{Q}}(u) = M$である。よって

$$
\\lvert\\iota_K(u)J\\rvert^2 = \\lvert\\iota_K(u)\\rvert^2\\,\\lvert J\\rvert^2 = \\frac{M}{\\Omega}
$$

を得る。$\\blacksquare$

たとえば<!--ex:cm-theta-behrend#exr-66-1|問題 {n}.1-->[問題 66.1](../exercises/ex66.md#exr-66-1)<!--/ex--> (2)では$u_1 = 2 + \\frac{1 + \\sqrt{-9239}}{2} \\in \\mathcal{O}_K$で$M = 2316$、$\\lvert\\iota_K(u_1)J\\rvert^2 = \\frac{2316}{\\Omega}$となる。

このように解析側と付値側の双方で同じ尺度$J$を置くことで、付値側では次節以降の原点微分の$p$進整性評価（命題 66.2）とCM正規形（<!--ref:inert-prime-divisibility#prop-67-1|第{n}章 命題 {n}.1-->[第67章 命題 67.1](./ch67-cm-normal-form-and-inert-divisibility.md#prop-67-1)<!--/ref-->）が使え、解析側では$\\lvert\\iota_K(u)J\\rvert^2 = M/\\Omega$が<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->のグラム行列式上界に現れる（さらに$\\Omega$内の$\\gamma_{\\mathrm{E}} - \\operatorname{Re}\\bigl(L'(1, \\chi_{-d})/L(1, \\chi_{-d})\\bigr)$が<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->の定数$c_1$と結びつく）<!--mn:mn-66-2-->。

::: margin mn-66-2 | 二つの評価を結ぶ尺度 | 解析側と付値側の双方で同じ尺度$J$を置く
付値側では$J$を入れた級数展開に対して<!--ref:cm-theta-behrend#sec-66-4|§{n}.4-->[§66.4](#sec-66-4)<!--/ref-->の$p$進評価を適用し、解析側では$\\lvert J\\rvert^2 = 1/\\Omega$を通じてグラム行列式のサイズと$c_1$の項へ接続します。
:::

---

<a id="sec-66-3"></a>
## §66.3 多変数形式べき級数の原点微分と$p$進整性

::: prereq
### 算術の基本定理と自然数の$p$進付値$\\nu_p(n)$ | <!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](./ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->
素因数分解の一意性と素因数指数$\\nu_p(n)$の加法性。

### $p$進整数環$\\mathbb{Z}_p$とその分数体$\\mathbb{Q}_p$上の付値 | <!--ref:hermitian-lattices#def-62-3|第{n}章 定義 {n}.3-->[第62章 定義 62.3](./ch62-hermitian-lattices-and-definite-unitary.md#def-62-3)<!--/ref-->・<!--ref:hermitian-lattices#lem-62-1|補題 {n}.1-->[補題 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#lem-62-1)<!--/ref-->
$\\mathbb{Z}_p$と$\\mathbb{Q}_p$上の$p$進付値の基本性質。

### 補助組$P = (q_0, d)$・円分CM体$E$と整テータ関数$\\Theta_f$ | <!--ref:cm-theta-behrend#def-66-1|§{n}.1 定義 {n}.1-->[§66.1 定義 66.1](#def-66-1)<!--/ref-->
$K, E, \\Phi$および$V$上の$\\Theta_f(z)$と\`jetSeries\`の定義。
:::

ここで注意すべきなのは、複素数値関数の「連続性」をそのまま$p$進完備体$\\mathbb{C}_p$へ持ち込むことはできないという点である。$\\mathbb{C}_p$の$p$進絶対値は$\\lvert\\sqrt{p}\\rvert_p = p^{-1/2}$のように有理数乗$p^{\\mathbb{Q}}$（分数次の指数）まで値をとり、しかも$1, 1/p, 1/p^2, \\dots$は実数としては$0$に近づいても$p$進ノルムとしては$1, p, p^2, \\dots$と発散する。したがって収束半径の議論はいったん脇へ置き、まずは多変数形式べき級数$F(z) = \\sum_{\\nu} c_\\nu z^\\nu \\in \\mathbb{C}_p[[z]]$という純代数的な枠組みの上で、階乗$\\nu!$を掛け合わせた原点微分$(\\partial^\\nu F)(0) = \\nu!\\,c_\\nu$の$p$進整性を定式化しよう。

### $p$進絶対値の小ささと通常の大きさ・$\\mathbb{C}_p$の規約

非零整数$a \\in \\mathbb{Z} \\setminus \\{0\\}$が$\\nu_p(a) \\ge k$（$k \\in \\mathbb{Z}_{\\ge 0}$）を満たせば$p^k \\mid a$ゆえ、通常の絶対値は

$$
\\lvert a\\rvert \\ge p^{\\nu_p(\\lvert a\\rvert)} = \\lvert a\\rvert_p^{-1} \\ge p^k
$$

と下から抑えられる（たとえば$p = 19,\\ k = 2$で$\\lvert a\\rvert_{19} \\le 19^{-2}$なら$\\lvert a\\rvert \\ge 361$）。ただし$a = 0$では$\\nu_p(0) = +\\infty$でも$\\lvert 0\\rvert = 0$となるため、非零性・線形独立性の保証（<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）と、一般の代数的数へ拡張する積公式（<!--ch:height-product-formula-->[第78章](./ch78-basis-completion-and-product-formula.md)<!--/ch-->）が不可欠になる。

<!--ref:hermitian-lattices#lem-62-1|第{n}章 補題 {n}.1-->[第62章 補題 62.1](./ch62-hermitian-lattices-and-definite-unitary.md#lem-62-1)<!--/ref-->の$\\mathbb{Z}_p, \\mathbb{Q}_p$を代数閉包の完備化$\\mathbb{C}_p$へ延長し、さらに$\\mathbb{C}$からの埋め込みを固定するには、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の$p$進素点設定\`PadicPlace\`（付値の延長と固定埋め込みの枠組み）を用いる。

<a id="def-66-2"></a>
> **定義 66.2（$\\mathbb{C}_p$上の付値・固定環準同型 $\\iota_p$ と多変数原点微分）**
> 素数$p \\in \\mathcal{P}$を固定する。
>
> 1. **$\\mathbb{C}_p$上の$p$進付値と$p$整性**
>    $\\mathbb{Q}_p$の代数閉包$\\overline{\\mathbb{Q}_p}$の完備化を$\\mathbb{C}_p$とし、$v_p(p) = 1$と正規化された拡張加法付値$v_p\\colon \\mathbb{C}_p \\to \\mathbb{R} \\cup \\{+\\infty\\}$（$v_p(0) = +\\infty$、$v_p(xy) = v_p(x) + v_p(y)$、$v_p(x + y) \\ge \\min(v_p(x), v_p(y))$）と、対応する$p$進絶対値
>
>    $$
>    \\lvert x\\rvert_p := p^{-v_p(x)} \\qquad (\\lvert 0\\rvert_p := 0)
>    $$
>
>    を考える（強三角不等式$\\lvert x + y\\rvert_p \\le \\max(\\lvert x\\rvert_p, \\lvert y\\rvert_p)$を満たす）。部分環$\\mathcal{O}_{\\mathbb{C}_p} := \\{x \\in \\mathbb{C}_p : v_p(x) \\ge 0\\} = \\{x \\in \\mathbb{C}_p : \\lvert x\\rvert_p \\le 1\\}$の元を**$p$整**（$p$-integral）という。
> 2. **固定環準同型 $\\iota_p\\colon \\mathbb{C} \\to \\mathbb{C}_p$**
>    単位元$1$を保つ環準同型$\\iota_p\\colon \\mathbb{C} \\to \\mathbb{C}_p$を各素数$p$ごとに$1$つ固定する（体$\\mathbb{C}$からの単位的環準同型ゆえ$\\iota_p$は自動的に単射であり、全射である必要はない）。形式べき級数$G(z) = \\sum_\\nu c_\\nu z^\\nu \\in \\mathbb{C}[[z]]$に対し、$\\iota_p G \\in \\mathbb{C}_p[[z]]$は各係数へ$\\iota_p$を施した形式べき級数$\\sum_\\nu \\iota_p(c_\\nu)z^\\nu$を表す。
> 3. **多重添字と原点微分（ジェット）**
>    有限な座標添字集合$I$に対し、多重添字$\\nu = (\\nu_j)_{j \\in I} \\in \\mathbb{Z}_{\\ge 0}^I$の大きさ・階乗・単項式・形式偏微分を次で定める：
>
>    $$
>    \\begin{aligned}
>    \\lvert\\nu\\rvert &:= \\sum_{j \\in I} \\nu_j, \\\\
>    \\nu! &:= \\prod_{j \\in I} \\nu_j!, \\\\
>    z^\\nu &:= \\prod_{j \\in I} z_j^{\\nu_j}, \\\\
>    \\partial^\\nu &:= \\prod_{j \\in I} \\left(\\frac{\\partial}{\\partial z_j}\\right)^{\\nu_j}.
>    \\end{aligned}
>    $$
>
>    多項式$Q(z) = \\sum_\\nu Q_\\nu z^\\nu \\in \\mathbb{C}_p[z]$と形式べき級数$F(z) = \\sum_\\nu c_\\nu z^\\nu \\in \\mathbb{C}_p[[z]]$に対し、作用素$Q(\\partial) := \\sum_\\nu Q_\\nu\\,\\partial^\\nu$を$F$に施して原点$z = 0$で評価した値を$\\bigl(Q(\\partial)F\\bigr)(0) \\in \\mathbb{C}_p$と記す。

ここで$4$点を確認しておこう。第$1$に、$v_p$の値は整数に限らない。$\\mathbb{Q}_p$の代数閉包$\\overline{\\mathbb{Q}_p} \\subset \\mathbb{C}_p$内で多項式$X^{p^2 - 1} - p = 0$の根$\\varpi \\in \\overline{\\mathbb{Q}_p}$をとれば、$(p^2 - 1)v_p(\\varpi) = v_p(p) = 1$より$v_p(\\varpi) = \\frac{1}{p^2 - 1} \\in \\mathbb{Q}$となる。

第$2$に、$\\iota_p\\colon \\mathbb{C} \\to \\mathbb{C}_p$は純粋に代数的な環準同型であり**連続写像ではない**。たとえば有理数列$p^{-k}$は通常の絶対値では$0$へ収束するが、$p$進ノルムは$\\lvert p^{-k}\\rvert_p = p^k$と発散する。そのため解析的無限和の記号を$\\iota_p$でそのまま移送せず、定義 66.2 (2)のように原点での形式べき級数の各係数を$\\iota_p$で移して扱う<!--mn:mn-66-3-->。

::: margin mn-66-3 | 代数準同型と距離の違い | 原点での形式べき級数の各係数を$\\iota_p$で移して扱う
$\\mathbb{C}$の通常距離と$\\mathbb{C}_p$の$p$進距離は両立せず、$\\iota_p$は連続ではありません。そのため無限級数の和に$\\iota_p$をそのまま通せる保証は一般になく、原点テイラー展開の各係数という代数的なデータを取り出してから$\\iota_p$を施します。
:::

第$3$に、$p$整性（$\\mathcal{O}_{\\mathbb{C}_p}$への所属）は素数$p$ごとの局所条件であり、たとえば$p = 19$では$v_{19}(1/2) = 0$ゆえ$\\frac{1}{2} \\in \\mathcal{O}_{\\mathbb{C}_{19}}$だが$\\frac{1}{2} \\notin \\mathbb{Z}$である。第$4$に、$2$変数$\\nu = (2, 3)$では$\\lvert\\nu\\rvert = 5,\\ \\nu! = 2!\\,3! = 12$、$\\partial_1^2\\partial_2^3(z_1^2 z_2^3) = 12$となる。

---

### 1変数と多変数の原点微分・$p$進整性定理

$1$変数の形式べき級数$f(z) = \\sum_{m=0}^\\infty c_m z^m$（$c_m \\in \\mathcal{O}_{\\mathbb{C}_p}$）の変数$z$に$h \\in \\mathbb{C}_p$を掛けて$f_h(z) := f(hz)$とし、原点で$l$回微分すると

$$
f_h^{(l)}(0) = l!\\,c_l\\,h^l
$$

を得る。$l! \\in \\mathbb{N}$より$\\nu_p(l!) \\ge 0$、すなわち$\\lvert l!\\rvert_p = p^{-\\nu_p(l!)} \\le 1$であるから、**階乗$l!$は$p$進ノルムを決して大きくしない**（$0 \\le l < p$では$\\lvert l!\\rvert_p = 1$で変わらず、$l \\ge p$、たとえば$p = 19,\\ l = 19$では$\\lvert 19!\\rvert_{19} = \\frac{1}{19} < 1$と実際に縮める）。次の定理はこれを一般の有限変数へ拡張する。

<a id="thm-66-1"></a>
> **定理 66.1（多変数形式べき級数の原点微分・斉次変換と $p$ 進整性）**
> 有限添字集合$I$上の変数$z = (z_j)_{j \\in I}$に関する形式べき級数$F(z) = \\sum_{\\nu \\in \\mathbb{Z}_{\\ge 0}^I} c_\\nu z^\\nu \\in \\mathbb{C}_p[[z]]$と、次数$l \\in \\mathbb{Z}_{\\ge 0}$の斉次多項式$Q(z) = \\sum_{\\lvert\\nu\\rvert = l} Q_\\nu z^\\nu \\in \\mathbb{C}_p[z]$を考える。
>
> 1. **原点微分公式とスケーリング則**
>    形式偏微分による原点評価は
>
>    $$
>    \\bigl(Q(\\partial)F\\bigr)(0) = \\sum_{\\lvert\\nu\\rvert = l} Q_\\nu\\,\\nu!\\,c_\\nu \\tag{66.1}
>    $$
>
>    で与えられる。さらに任意のスカラー$h \\in \\mathbb{C}_p$に対し$F_h(z) := F(hz) = \\sum_\\nu c_\\nu h^{\\lvert\\nu\\rvert} z^\\nu$とおくと、
>
>    $$
>    \\bigl(Q(\\partial)F_h\\bigr)(0) = h^l\\,\\bigl(Q(\\partial)F\\bigr)(0)
>    $$
>
>    が成り立つ（$l = 0,\\ h = 0$のときは$0^0 := 1$と規約する）。
> 2. **$p$進整性の十分条件**
>    $\\lvert\\nu\\rvert = l$を満たすすべての多重添字$\\nu$について$Q_\\nu \\in \\mathcal{O}_{\\mathbb{C}_p}$かつ$c_\\nu \\in \\mathcal{O}_{\\mathbb{C}_p}$であるならば、
>
>    $$
>    \\bigl\\lvert\\bigl(Q(\\partial)F\\bigr)(0)\\bigr\\rvert_p \\le 1
>    $$
>
>    すなわち$\\bigl(Q(\\partial)F\\bigr)(0) \\in \\mathcal{O}_{\\mathbb{C}_p}$であり、さらに任意の$h \\in \\mathbb{C}_p$に対して
>
>    $$
>    \\bigl\\lvert\\bigl(Q(\\partial)F_h\\bigr)(0)\\bigr\\rvert_p \\le \\lvert h\\rvert_p^l
>    $$
>
>    が成り立つ。

**証明.** **(1)** 偏微分と原点評価は$\\mathbb{C}_p$-線形であり、各$\\mu \\in \\mathbb{Z}_{\\ge 0}^I$を固定したとき$1$変数の計算を座標ごとに積にすれば

$$
(\\partial^\\mu z^\\nu)(0)
= \\prod_{j \\in I} \\left(\\left(\\frac{d}{dz_j}\\right)^{\\mu_j} z_j^{\\nu_j}\\right)\\!(0)
= \\begin{cases}
\\nu! & (\\nu = \\mu), \\\\
0 & (\\nu \\ne \\mu)
\\end{cases}
$$

を得る。$Q(z) = \\sum_{\\lvert\\mu\\rvert = l} Q_\\mu z^\\mu$は有限和ゆえ項別適用でき、式\`(66.1)\`が従う。$F_h$の係数$c_\\nu h^{\\lvert\\nu\\rvert}$を式\`(66.1)\`に代入すれば、すべての$\\nu$で$\\lvert\\nu\\rvert = l$ゆえ$\\bigl(Q(\\partial)F_h\\bigr)(0) = h^l\\,\\bigl(Q(\\partial)F\\bigr)(0)$を得る（$l = 0$では$\\nu = 0$のみで成立）。

**(2)** 各$\\nu$（$\\lvert\\nu\\rvert = l$）について$\\lvert Q_\\nu\\rvert_p \\le 1$、$\\lvert c_\\nu\\rvert_p \\le 1$、かつ$\\nu! \\in \\mathbb{N}$より$\\lvert\\nu!\\rvert_p \\le 1$であるから、$\\lvert Q_\\nu\\,\\nu!\\,c_\\nu\\rvert_p \\le 1$となる。強三角不等式$\\lvert x + y\\rvert_p \\le \\max(\\lvert x\\rvert_p, \\lvert y\\rvert_p)$を有限和に繰り返し適用すれば、和の項目数に関わらず$\\bigl\\lvert(Q(\\partial)F)(0)\\bigr\\rvert_p \\le 1$が従い、(1)のスケーリング則から$\\bigl\\lvert(Q(\\partial)F_h)(0)\\bigr\\rvert_p \\le \\lvert h\\rvert_p^l$を得る。$\\blacksquare$

強三角不等式のおかげで、変数の個数や次数$l$が増えても項数による増大が一切起きない点が要である。

---

<a id="sec-66-4"></a>
## §66.4 正規化CMテータ級数の原点微分と$p$進評価

::: prereq
### 2次体の素数分解法則と内在的複素共役 | <!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#prop-55-1|第{n}章 命題 {n}.1-->[第55章 命題 55.1](./ch55-cm-fields-and-inert-primes.md#prop-55-1)<!--/ref-->
$2$次体$K$における素数の分解・不活性・分岐、および複素共役自己同型（特に分解素数$p \\mid \\mathrm{N}_{K/\\mathbb{Q}}(\\delta)$における$\\delta$と$\\overline{\\delta}$の付値の区別）。

### テータ座標と尺度変換 | <!--ref:cm-theta-behrend#def-66-1|定義 {n}.1-->[定義 66.1](#def-66-1)<!--/ref-->・<!--ref:cm-theta-behrend#prop-66-1|命題 {n}.1-->[命題 66.1](#prop-66-1)<!--/ref-->・<!--ref:cm-theta-behrend#sec-66-2|§{n}.2-->[§66.2](#sec-66-2)<!--/ref-->
標準エルミート空間上の整テータ関数$\\Theta_f$、直線テイラー展開、および周期尺度$J$。

### 形式べき級数の原点微分 | <!--ref:cm-theta-behrend#def-66-2|定義 {n}.2-->[定義 66.2](#def-66-2)<!--/ref-->・<!--ref:cm-theta-behrend#thm-66-1|定理 {n}.1-->[定理 66.1](#thm-66-1)<!--/ref-->
原点微分$Q(\\partial)F(0)$の定義、スケーリング則、および係数$p$整性からの形式評価。
:::

続いて、定理 66.1 の形式微分の枠組みのもとで、CMテータ関数の原点微分に対する$p$進整性を導入しよう（テータ級数の原点微分の整性そのものは定理 66.1 だけから従うものではなく、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の算術的評価を用いる）。素数$p \\in \\mathcal{P}$と固定環準同型$\\iota_p\\colon \\mathbb{C} \\to \\mathbb{C}_p$をとるごとに、$\\mathbb{C}$の部分環

$$
R_p := \\bigl\\{z \\in \\mathbb{C} : \\lvert\\iota_p(z)\\rvert_p \\le 1\\bigr\\} = \\iota_p^{-1}(\\mathcal{O}_{\\mathbb{C}_p})
$$

をおく。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)では非零の整レベルパラメータ$\\delta \\in \\mathcal{O}_K \\setminus \\{0\\}$に対し、階数$n$の真空ベクトルに定数\`vacuumScale\`の$n$乗を乗じたベクトル\`intVacuum\`を定める。そして、固定した素数$p$の上にある有限素点$w \\mid p$すべてで$\\delta x$が整となるアデール点$x$を動かしたとき、\`intVacuum\`の有限側ハイゼンベルク平行移動たちが生成する**$R_p$-加群（有限$R_p$-線形結合の全体）**を\`standardData\`（$\\mathrm{standardData}(V, \\delta)$）と定義している。

この$\\mathrm{standardData}(V, \\delta)$は素数$p$と$\\iota_p$ごとに定まる$R_p$-加群（複素ベクトル空間ではない）であって$V.\\mathrm{finitePart}$に含まれ、有限成分の平行移動作用には交換関係由来の位相因子が伴う。任意の$f \\in \\mathrm{standardData}(V, \\delta)$と$c \\in \\mathbb{C}$に対し、\`V.jetSeries (cJ) f\`（$\\in \\mathbb{C}[[z]]$）の各係数を$\\iota_p$で移した形式べき級数を

$$
F_{f, cJ}(z) := \\iota_p\\bigl(V.\\mathrm{jetSeries}\\;(cJ)\\;f\\bigr)(z) \\in \\mathbb{C}_p[[z]]
$$

と記す。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)は、任意の素数$p \\in \\mathcal{P}$（および固定した$\\iota_p$）に対し、その素数$p$ごとに上記の$R_p$、$f \\in \\mathrm{standardData}(V, \\delta)$、および$R_p$係数多項式$P \\in R_p[z]$をとるとき、次の2定理を示している：
1. 基準倍率$c_0 := \\iota_K(\\overline{\\delta})\\,d$（$\\overline{\\delta} := \\tau_K(\\delta) \\in \\mathcal{O}_K$）において、**非斉次多項式も含む**任意の$P \\in R_p[z]$に対し、$\\bigl\\lvert\\bigl((\\iota_p P)(\\partial)F_{f, c_0 J}\\bigr)(0)\\bigr\\rvert_p \\le 1$が成り立つ（\`norm_jet_jetSeries_le_one\`）。
2. 任意の$l \\in \\mathbb{Z}_{\\ge 0}$次**斉次多項式**$P \\in R_p[z]$と任意の$c \\in \\mathbb{C}$に対し、$\\iota_p$を介して$\\bigl\\lvert\\bigl((\\iota_p P)(\\partial)F_{f, cJ}\\bigr)(0)\\bigr\\rvert_p \\le \\bigl\\lvert\\iota_p\\bigl(\\frac{c}{\\iota_K(\\overline{\\delta})\\,d}\\bigr)\\bigr\\rvert_p^l$が成り立つ（\`norm_jet_jetSeries_le_pow\`）。

単項式への適用と強三角不等式を用いれば、これらを$\\mathcal{O}_{\\mathbb{C}_p}$係数の任意の多項式$Q \\in \\mathcal{O}_{\\mathbb{C}_p}[z]$へ拡張できる。

<a id="prop-66-2"></a>
> **命題 66.2（正規化CMテータ級数の原点微分の $p$ 進評価）**
> 定義 66.1 の標準エルミート空間$V$、素数$p \\in \\mathcal{P}$、固定環準同型$\\iota_p\\colon \\mathbb{C} \\to \\mathbb{C}_p$、および$\\delta \\in \\mathcal{O}_K \\setminus \\{0\\}$をとる。$f \\in \\mathrm{standardData}(V, \\delta)$と$F_{f, cJ}(z) := \\iota_p\\bigl(V.\\mathrm{jetSeries}\\;(cJ)\\;f\\bigr)(z)$に対し、次が成り立つ。
>
> 1. **基準スケール $c_0 = \\iota_K(\\overline{\\delta})\\,d$ での $p$ 整性**
>    非斉次も含む任意の多項式$Q \\in \\mathcal{O}_{\\mathbb{C}_p}[z]$に対し、
>
>    $$
>    \\Bigl\\lvert \\bigl(Q(\\partial)F_{f, \\iota_K(\\overline{\\delta}) d J}\\bigr)(0) \\Bigr\\rvert_p \\le 1
>    $$
>
>    が成り立つ。
> 2. **一般の $c \\in \\mathbb{C}$ に対する斉次スケール評価**
>    任意の$l \\in \\mathbb{Z}_{\\ge 0}$次斉次多項式$Q \\in \\mathcal{O}_{\\mathbb{C}_p}[z]$と任意の$c \\in \\mathbb{C}$に対し、
>
>    $$
>    \\Bigl\\lvert \\bigl(Q(\\partial)F_{f, cJ}\\bigr)(0) \\Bigr\\rvert_p \\le \\left\\lvert \\iota_p\\!\\left(\\frac{c}{\\iota_K(\\overline{\\delta})\\,d}\\right)\\right\\rvert_p^l
>    $$
>
>    が成り立つ（$\\overline{\\delta} = \\tau_K(\\delta)$は埋め込み$\\iota_K$のもとで$\\overline{\\iota_K(\\delta)}$に一致する）。

**証明.** 各多重添字$\\nu$に対する単項式$P_\\nu(z) := z^\\nu$は係数$1 \\in R_p$（$\\iota_p(1) = 1$）を持つ斉次多項式$P_\\nu \\in R_p[z]$であるから、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`norm_jet_jetSeries_le_one\`よりすべての$\\nu$で$\\bigl\\lvert(\\partial^\\nu F_{f, c_0 J})(0)\\bigr\\rvert_p \\le 1$、また\`norm_jet_jetSeries_le_pow\`より$\\lvert\\nu\\rvert = l$なるすべての$\\nu$で

$$
\\bigl\\lvert(\\partial^\\nu F_{f, cJ})(0)\\bigr\\rvert_p \\le \\left\\lvert\\iota_p\\!\\left(\\frac{c}{\\iota_K(\\overline{\\delta})\\,d}\\right)\\right\\rvert_p^l
$$

が成り立つ。よって係数$Q_\\nu \\in \\mathcal{O}_{\\mathbb{C}_p}$（$\\lvert Q_\\nu\\rvert_p \\le 1$）を持つ任意の有限和$Q(z) = \\sum_\\nu Q_\\nu z^\\nu \\in \\mathcal{O}_{\\mathbb{C}_p}[z]$に対し、原点微分の$\\mathbb{C}_p$-線形性$\\bigl(Q(\\partial)F\\bigr)(0) = \\sum_\\nu Q_\\nu (\\partial^\\nu F)(0)$と強三角不等式から(1), (2)がともに従う。$\\blacksquare$

ここで$3$点を明確にしておこう。第$1$に、命題 66.2 の(1)と全次数$l \\in \\mathbb{Z}_{\\ge 0}$にわたる(2)は互いに導き合える。(2)を全次数$l$で既知とすれば、$c = c_0$とおいて一般の$Q = \\sum_l Q_l \\in \\mathcal{O}_{\\mathbb{C}_p}[z]$を斉次成分$Q_l$へ分解し、強三角不等式を適用して(1)を回収できる。逆に(1)からも、$h := \\iota_p(c/c_0)$に対する$F_{f, cJ}(z) = F_{f, c_0 J}(hz)$と定理 66.1 (1)のスケーリング則を単項式ごとに適用することで(2)が従う。

ここで**形式計算と実際の算術的整性の違い**もはっきり分けておこう。定理 66.1 は「展開係数$c_\\nu$が最初からすべて$p$整であれば、原点微分$Q(\\partial)F(0)$も$p$整である」という**形式べき級数環上の初等的な推論**にすぎない。これに対して命題 66.2 (1)が主張しているのは、分解素数・分岐素数・不活性素数を含む**すべての素数$p \\in \\mathcal{P}$**において、各素数$p$（と$\\iota_p$）ごとにその$p$の標準データ$f \\in \\mathrm{standardData}(V, \\delta)$をとり基準尺度$c_0 = \\iota_K(\\overline{\\delta})\\,d$で正規化したCMテータ級数$F_{f, c_0 J}(z)$の原点微分が$p$整になるという深い算術的事実（\`norm_jet_jetSeries_le_one\`）である。この性質は定理 66.1 だけからも、<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->で扱う非分解素数限定の正規形計算だけからも自動的に得られるものではない。

第$2$に、**原点微分の整性は展開係数すべての整性とは異なる**<!--mn:mn-66-4-->。たとえば$1$変数べき級数$F(z) = \\frac{z^p}{p} \\in \\mathbb{C}_p[[z]]$は展開係数$\\frac{1}{p} \\notin \\mathcal{O}_{\\mathbb{C}_p}$を持つが、$p$階原点微分は$p!\\cdot\\frac{1}{p} = (p - 1)! \\in \\mathcal{O}_{\\mathbb{C}_p}$（他階は$0$）ゆえ、任意の$Q \\in \\mathcal{O}_{\\mathbb{C}_p}[z]$で$\\bigl\\lvert(Q(\\partial)F)(0)\\bigr\\rvert_p \\le 1$となる。

::: margin mn-66-4 | 原点微分と展開係数の違い | 原点微分の整性は展開係数すべての整性とは異なる
定理 66.1 (2)は全係数$c_\\nu$が$p$整なら原点微分も$p$整であることを与えますが、命題 66.2 (1)が保証するのは階乗を伴う原点微分$(Q(\\partial)F)(0)$の$p$整性です。実際、<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->の正規形では指数部分に$1/p$の分母が現れ、展開係数自体は$p$整とは限りません。
:::

第$3$に、分母$\\iota_K(\\overline{\\delta})\\,d$の働きを確認しよう。$\\delta = 1$としたとき、$c_0 = d$が$p$進単元（$\\lvert d\\rvert_p = 1$）になるのは**$p \\ne d$の場合に限られる**。このとき$\\iota_p(c) \\in \\mathcal{O}_{\\mathbb{C}_p}$なら(2)の右辺は$1$以下（$v_p \\ge 0$）となるが、分岐素数$p = d$（$\\delta = 1,\\ \\lvert\\iota_d(c)\\rvert_d = 1$）では右辺に$d^l$が残る。また基準尺度$c_0 = \\iota_K(\\overline{\\delta})\\,d$（したがって(2)の分母）には$\\delta$ではなく共役$\\overline{\\delta}$が現れるが、分解素数$p \\mid \\mathrm{N}_{K/\\mathbb{Q}}(\\delta)$では$p$上の二つの共役素イデアルに対応して$\\iota_p\\bigl(\\iota_K(\\delta)\\bigr)$と$\\iota_p\\bigl(\\iota_K(\\overline{\\delta})\\bigr)$の$p$進付値が一般に異なるため、分解時に分母の$\\overline{\\delta}$を$\\delta$と取り違えることはできない（<!--ex:cm-theta-behrend#exr-66-2|問題 {n}.2-->[問題 66.2](../exercises/ex66.md#exr-66-2)<!--/ex--> (2)で計算する）。

演習へ進む前に、本章の到達点を具体例$K = \\mathbb{Q}(\\sqrt{-9239})$（$d = 9239$；<!--ref:prime-splitting-quadratic#sec-54-4|第{n}章 §{n}.4-->[第54章 §54.4](./ch54-prime-splitting-and-quadratic-laws.md#sec-54-4)<!--/ref-->）で整理し、<!--ref:cm-theta-behrend#prop-66-2|命題 {n}.2-->[命題 66.2](#prop-66-2)<!--/ref-->の二つの評価を切り分けておこう。各素数$p \\in \\mathcal{P}$（と$\\iota_p$）ごとにその$p$の標準データ$f \\in \\mathrm{standardData}(V, \\delta)$をとり、基準尺度$c_0 = \\iota_K(\\overline{\\delta})\\,d$（$\\delta = 1$なら$c_0 = 9239$）で評価すれば、<!--ref:cm-theta-behrend#prop-66-2|命題 {n}.2-->[命題 66.2](#prop-66-2)<!--/ref--> (1)は分岐素数$p = 9239$を含む**すべての素数$p \\in \\mathcal{P}$**に対して原点微分の$p$進付値が$v_p \\ge 0$（$p$整）となることを保証する。

これに対し、同じく各素数$p$の標準データ$f \\in \\mathrm{standardData}(V, 1)$（$\\delta = 1$）に対して$\\lvert\\iota_p(c)\\rvert_p = 1$とおき、$l$次斉次多項式$Q \\in \\mathcal{O}_{\\mathbb{C}_p}[z]$へ斉次評価の<!--ref:cm-theta-behrend#prop-66-2|命題 {n}.2-->[命題 66.2](#prop-66-2)<!--/ref--> (2)を当てた場合は、右辺が$\\lvert d\\rvert_p^{-l}$となるため、分解素数$p = 13$や不活性素数$p = 19, 23$のような$p \\ne d$では$v_p \\ge 0$が得られる一方、分岐素数$p = d = 9239$ではこの評価からは$v_{9239} \\ge -l$までしか言えない。

したがって各$p$の標準データに対して基準尺度$c_0 = \\iota_K(\\overline{\\delta})\\,d$で全素数の$v_p \\ge 0$を与える整性(1)と、$\\delta = 1,\\ \\lvert\\iota_p(c)\\rvert_p = 1$での斉次評価(2)を混同してはならない。

また$v_p \\ge 0$が成り立つ場面であっても、それだけでは分母が現れないという土台にとどまる。この局所評価を多列のリフト鎖へ一般化したうえで<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の定理Aへ渡し、分母を制御しながら素数冪和を短い独立列$y$の余体積上界へ引き出す（その同じ独立列$y$に対する下界側に<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の積公式を適用するのであって、個々の微分値に積公式を直に当てるのではない）には、不活性素数で微分の階数とともに伸びる**正の付値下界**（$v_p > 0$）が要る。しかも次章<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->で見る通り、正の下界は不活性素数で微分すれば無条件に出るものではなく、非分解素数のCM正規形の仮定と十分な微分階数・座標配置の条件が揃い、さらに$p$進桁和や相手座標$-p^e\\tau$との衝突による損失を差し引いた後に初めて得られる。非分解素数のCM正規形からどの条件のもとで正の付値下界が残り、座標の衝突でどれだけ失われるのかを定量化するのが、続く<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->の主題である。

---

<a id="sec-66-5"></a>
## §66.5 演習問題

---

<a id="col-66-01"></a>
::: info 章末余白コラム：クロネッカーの青春の夢、チョウラとセルバーグの符号確認、そして周期尺度 $J$
#### 1. クロネッカーの青春の夢と高木貞治（1920年）

有理数体$\\mathbb{Q}$の有限次アーベル拡大はすべて円分体$\\mathbb{Q}(e(1/m))$の部分体として得られ、指数関数$e(x) = e^{2\\pi i x}$の有理点における特殊値がアーベル拡大を生成する。**レオポルト・クロネッカー**（Leopold Kronecker）は、虚$2$次体$K$に対してもモジュラー関数$j$の特殊値などによって同様にアーベル拡大を生成できると夢見、この構想を「愛する青春の夢」（*mein liebster Jugendtraum*）と呼んだ（ただし$j$の特殊値と$1$のべき根だけでは$K$のアーベル拡大全体は得られず、実際にはさらに他の楕円関数の特殊値も要る；[\`[CFT20]\`](../references/bibliography.md#bib-cft20), p. 176）。

**高木貞治**（Teiji Takagi）の1920年の仕事は、一般の代数体の有限次アーベル拡大を、通常のイデアル類群に対応する不分岐拡大にとどまらず、法に応じて合同条件を課したイデアル類群の商で記述する類体論を築いた。しかし類体論は拡大の存在とガロア群の同型を与える一方、具体的にどの解析関数の特殊値を添加すればよいかという明示的構成（ヒルベルトの第12問題）は、有理数体や虚$2$次体などの場合を除いてなお深い問題として残った（[\`[CFT20]\`](../references/bibliography.md#bib-cft20), *Explicit global class field theory*, p. 176）。実際、虚$2$次体$K$においては、$\\mathcal{O}_K$による虚数乗法を持つ楕円曲線$E_0$の$j$-不変量$j(E_0)$が$K$の最大不分岐アーベル拡大（ヒルベルト類体）を生成し、さらに$E_0$の等分点における他の楕円関数値（ウェーバー関数値など）を併せて用いることで初めて$K$の一般のアーベル拡大全体が明示的に生成される。

#### 2. チョウラとセルバーグの逸話——$L(1/2, \\chi_{-163})$の符号と4倍の取り違え

虚$2$次体のCM周期と$L$関数の値をめぐる経緯については、**アトレ・セルバーグ**（Atle Selberg）自身の回想（[\`[Selberg対談]\`](../references/bibliography.md#bib-selberg-interview), pp. 7–8）に**サルヴァダマン・チョウラ**（Sarvadaman Chowla）との計算の逸話が語られており、そこから得られた周期公式の論文が1967年の共著[\`[SC1967]\`](../references/bibliography.md#bib-sc1967)である。

ここでは$\\chi_{-163}(n) := \\left(\\frac{n}{163}\\right)$と定義する。$163 \\equiv 3 \\pmod 8$ゆえ<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->の$d \\equiv 7 \\pmod 8$の条件は使わないが、オイラーの規準（<!--ref:quadratic-twists-auxiliary#lem-40-1|第{n}章 補題 {n}.1-->[第40章 補題 40.1](./ch40-quadratic-twists-and-auxiliary-polynomials.md#lem-40-1)<!--/ref--> (1)）より$(-1)^{81} = -1$すなわち$\\chi_{-163}(-1) = -1$が従い、素数法の非主指標であるため導手$163$の実原始指標である（<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)）。セルバーグの回想によれば、チョウラは$K = \\mathbb{Q}(\\sqrt{-163})$に関わる$L\\bigl(\\frac{1}{2}, \\chi_{-163}\\bigr)$を調べ、負の値になったように見えるがどう思うか、とセルバーグに尋ねた。

なぜ$L\\bigl(\\frac{1}{2}, \\chi_{-163}\\bigr) < 0$ならば重大だったのかは、本書の定理だけからも直ちに見える。$s > 1$ではオイラー積（<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (1)）より$L(s, \\chi_{-163}) > 0$であり、さらに$s = 1$では実非主指標に対する<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref--> (1)によって$L(1, \\chi_{-163}) > 0$が成り立つ。$L(s, \\chi_{-163})$は実区間$[\\frac{1}{2}, 1]$上連続な実数値関数（<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)）だから、もし$L\\bigl(\\frac{1}{2}, \\chi_{-163}\\bigr) < 0$なら中間値の定理によって$(\\frac{1}{2}, 1)$に零点が生まれ、ディリクレのGRHへの反例になってしまうのである。

セルバーグが計算を見直すと、零点が見つかったわけではなく、エプスタインゼータ関数に現れる正定値$2$元$2$次形式の表記上の**$4$倍の取り違え**があった（[\`[Selberg対談]\`](../references/bibliography.md#bib-selberg-interview), pp. 7–8）。すなわち、偶数中央係数の形式$A x^2 + 2B xy + C y^2$で正にとる行列式$AC - B^2$と、一般整数係数の形式$A x^2 + B' xy + C y^2$で正にとる判別式$4AC - B'^2$を混同していたのである。これを正すと$L\\bigl(\\frac{1}{2}, \\chi_{-163}\\bigr)$は負ではなく小さな正の数であった。そしてエプスタインゼータ関数の$s = 1$における極の近傍の展開を追究した成果が、CM周期と$\\Gamma$関数の有理点特殊値および$L'(1, \\chi_{-d})/L(1, \\chi_{-d})$を結ぶ**チョウラ＝セルバーグの公式**の論文[\`[SC1967]\`](../references/bibliography.md#bib-sc1967)としてまとめられた。

#### 3. 本書独自の再計算：途中打切りの罠と $L(1/2, \\chi_{-163}) > 1/24$ の証明

チョウラとセルバーグが用いたエプスタインゼータ関数による急速収束表示とは別に、<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref--> (1)の条件収束級数$L\\bigl(\\frac{1}{2}, \\chi_{-163}\\bigr) = \\sum_{n=1}^\\infty \\frac{\\chi(n)}{\\sqrt{n}}$と**整数演算だけ**から$L\\bigl(\\frac{1}{2}, \\chi_{-163}\\bigr) > \\frac{1}{24} > 0$を確かめよう。$\\chi(n) := \\left(\\frac{n}{163}\\right)$はオイラーの規準により$n^{81} \\bmod 163 \\in \\{0, 1, 162\\}$を$0, +1, -1$へ写して決まる。また非負整数$M$の非負平方根の床を$\\operatorname{isqrt}(M) := \\lfloor\\sqrt{M}\\rfloor$とおくと、任意の整数$k \\ge 0$と$n \\ge 1$について$k \\le 10^5/\\sqrt{n}$は$k^2 \\le 10^{10}/n$、すなわち$k^2 \\le \\lfloor 10^{10}/n\\rfloor$と同値であるから、$\\bigl\\lfloor 10^5/\\sqrt{n}\\bigr\\rfloor = \\operatorname{isqrt}\\bigl(\\lfloor 10^{10}/n\\rfloor\\bigr)$が成り立ち、小数演算は不要である。

最初の$1$周期$1 \\le n \\le 163$について累積和$A_n := \\sum_{j=1}^n \\chi(j)$、平均からの偏差累積和$B_n := \\sum_{j=1}^n (A_j - 1)$、および$10^5$倍した整数床の和$T := \\sum_{n=1}^{163} \\chi(n)\\bigl\\lfloor 10^5/\\sqrt{n}\\bigr\\rfloor$は、次の整数のみのループで計算できる：

\`\`\`text
A = 0; S_A = 0; B = 0; B_min = 0; B_max = 0; T = 0
for n = 1 .. 163:
    r = (n^81) mod 163
    chi = (0 if r == 0 else (1 if r == 1 else -1))
    A += chi; S_A += A; B += (A - 1)
    B_min = min(B_min, B); B_max = max(B_max, B)
    T += chi * isqrt(floor(10^10 / n))
\`\`\`

このループを実行すると、$1 \\le n \\le 162$に$\\chi(n) = +1$と$-1$がちょうど$81$個ずつ現れ、周期末で$A_{163} = 0$、$\\sum_{j=1}^{163} A_j = 163$、$B_{163} = 0$、かつ極値は$\\min_{1 \\le n \\le 163} B_n = -124$、$\\max_{1 \\le n \\le 163} B_n = 126$となる（$T = -553$）。とくに$\\chi$の周期$163$と$A_{163} = B_{163} = 0$から、数列$A_n, B_n$は全$n \\ge 0$で周期$163$を持ち、すべての$n \\ge 0$で$-124 \\le B_n \\le 126$が成り立つ。

まず最初の$1$周期$1 \\le n \\le 163$の和を見よう。各$n$の端数$\\frac{10^5}{\\sqrt{n}} - \\operatorname{isqrt}(\\lfloor 10^{10}/n\\rfloor) \\in [0, 1)$は$\\chi(n) = \\pm 1$がそれぞれ$81$個あることから、誤差の総和は$[-81, +81]$に収まる。したがって$T = -553$より、

$$
\\sum_{n=1}^{163} \\frac{\\chi(n)}{\\sqrt{n}} \\in \\left[\\frac{-553 - 81}{10^5},\\ \\frac{-553 + 81}{10^5}\\right] = \\left[-\\frac{634}{10^5},\\ -\\frac{472}{10^5}\\right]
$$

となり、**第$1$周期を打ち切っただけの部分和は負になる**。$L\\bigl(\\frac{1}{2}, \\chi_{-163}\\bigr)$が小さい正数であるため、途中の打切りだけでは符号が反転して見える例になっている。

次に$n \\ge 164$の尾部を$2$度の部分和変形で下から評価する。$u_n := \\frac{1}{\\sqrt{n}}$、$D_n := u_n - u_{n+1}$とおく。関数$x \\mapsto x^{-1/2}$への平均値の定理より、各$n \\ge 1$に対しある$\\xi_n \\in (n, n + 1)$が存在して$D_n = \\frac{1}{2\\xi_n^{3/2}} > 0$となる。$\\xi_n < n + 1 < \\xi_{n+1}$より$D_n$は正かつ狭義単調減少（$D_n - D_{n+1} > 0$）であり、とくに$n = 164$では$\\xi_{164} > 164$から

$$
D_{164} < \\frac{1}{2 \\cdot 164^{3/2}} = \\frac{u_{164}}{328}
$$

が成り立つ。$N \\ge 164$に対する部分和に$\\chi(n) = A_n - A_{n-1}$（$A_{163} = 0$）で第$1$の部分和変形を施し、さらに$A_n = 1 + (B_n - B_{n-1})$（$B_{163} = 0$）で第$2$の部分和変形を施すと、有界な$A_N, B_N$と$u_{N+1}, D_{N+1} \\to 0$により$N \\to \\infty$で境界項$A_N u_{N+1}$と$-u_{N+1} + B_N D_{N+1}$がすべて$0$へ消えるため、

$$
\\begin{aligned}
\\sum_{n=164}^{\\infty} \\frac{\\chi(n)}{\\sqrt{n}}
&= \\sum_{n=164}^{\\infty} A_n D_n \\\\
&= u_{164} + \\sum_{n=164}^{\\infty} B_n(D_n - D_{n+1}) \\\\
&\\ge u_{164} - 124\\sum_{n=164}^{\\infty}(D_n - D_{n+1}) \\\\
&= u_{164} - 124\\,D_{164} \\ge \\left(1 - \\frac{124}{328}\\right) u_{164}
\\end{aligned}
$$

を得る。ここで$164 \\cdot 39^2 = 249{,}444 < 250{,}000 = 500^2$ゆえ$u_{164} > \\frac{39}{500}$である。第$1$周期の下界と合わせれば、

$$
\\begin{aligned}
L\\!\\left(\\frac{1}{2}, \\chi_{-163}\\right)
&> -\\frac{634}{10^5} + \\frac{39}{500}\\left(1 - \\frac{124}{328}\\right) \\\\
&= \\frac{86{,}453}{2{,}050{,}000} > \\frac{1}{24}
\\end{aligned}
$$

（$86{,}453 \\times 24 = 2{,}074{,}872 > 2{,}050{,}000$）となり、正の下界$L\\bigl(\\frac{1}{2}, \\chi_{-163}\\bigr) > \\frac{1}{24} > 0$が得られる。

#### 4. 周期尺度 $J$ の絶対値公式と2026年の証明路線

チョウラとセルバーグが$s = 1$で結んだCM周期$\\Omega_0$と対数微分比$L'(1, \\chi_{-d})/L(1, \\chi_{-d})$（<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->の非消滅によって定義が支えられる）の関係こそ、<!--ref:cm-theta-behrend#sec-66-1|§{n}.1-->[§66.1](#sec-66-1)<!--/ref-->で動機を述べ<!--ref:cm-theta-behrend#sec-66-2|§{n}.2-->[§66.2](#sec-66-2)<!--/ref-->で定数$\\mathrm{periodFactor}$も込めて定義した周期尺度$J = \\mathrm{periodFactor}\\cdot\\frac{\\sqrt{2\\pi/\\sqrt{d}}}{\\Omega_0}$の絶対値公式$\\lvert J\\rvert^2 = 1/\\Omega$（$\\Omega$は$\\Omega_0$とは別の正実数；[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`norm_jetScale_sq\`）の源流である。

なお2026年の関連資料については、**レヴェント・アルポゲ**（Levent Alpöge）らによる原版の形式証明[\`[Alp26]\`](../references/bibliography.md#bib-alp26)、本編が定式化の基準としたサーナウらによる短縮・再構成版の形式証明[\`[Ser26]\`](../references/bibliography.md#bib-ser26)、および**マイケル・ルビンスタイン**（Michael Rubinstein）による人間向けの数学的書き直し・解説資料[\`[Rub26]\`](../references/bibliography.md#bib-rub26)の役割を区別して扱う。チョウラ＝セルバーグの周期公式を源流とする絶対値公式$\\lvert J\\rvert^2 = 1/\\Omega$（$J$には$\\mathrm{periodFactor}$も入る）を土台として、本章では$J$で正規化したCMテータ関数の原点における高階偏微分を組み立て、各素数$p$でその$p$の標準データに属する$f$と基準尺度$c_0$をとったときの全素数にわたる$p$進整性の土台を確立した。続く<!--ch:inert-prime-divisibility..admissible-data-scales-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->で不活性素数上の正の$p$進付値下界と疎配置・許容データを整え、この局所利得を一般化したうえで<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の定理Aにおいて分母と素数冪和を制御する短い独立列$y$を構成し、さらに<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の積公式によるその同じ列$y$の下界評価へと繋げていく。
:::
`,n=`# 第<!--chnum:cm-theta-behrend-->66<!--/chnum-->章 演習問題

<a id="exr-66-1"></a>
### 問題 66.1（計算・証明｜★★☆）
$1$次元の平行移動付きテータ級数と、虚$2$次体におけるCM周期尺度$J$のスケーリングについて、次の各問に答えよ。

1. 実数$\\alpha > 0$を固定し、複素変数$z \\in \\mathbb{C}$に対して
   $$
   \\vartheta_\\alpha(z) := \\sum_{n \\in \\mathbb{Z}} e^{-\\pi \\alpha n^2} \\exp(nz)
   $$
   を定める。$\\vartheta_\\alpha(z)$が$\\mathbb{C}$上の整関数であり、すべての$k \\in \\mathbb{Z}_{\\ge 0}$で$(\\partial_z^k \\vartheta_\\alpha)(0) = \\sum_{n \\in \\mathbb{Z}} n^k e^{-\\pi \\alpha n^2}$となることを示したうえで、ヤコビのテータ反転公式$\\theta(1/\\alpha) = \\sqrt{\\alpha}\\,\\theta(\\alpha)$（<!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (2)）を$\\alpha$で項別微分することにより、
   $$
   \\begin{aligned}
   \\vartheta_{1/\\alpha}''(0) + \\alpha^{5/2} \\vartheta_\\alpha''(0) &= \\frac{\\alpha^{3/2}}{2\\pi}\\,\\vartheta_\\alpha(0), \\\\
   \\frac{\\vartheta_1''(0)}{\\vartheta_1(0)} &= \\frac{1}{4\\pi}
   \\end{aligned}
   $$
   を導け。
2. 補助組$q_0 = 18480,\\ d = 9239$と虚$2$次体$K = \\mathbb{Q}(\\sqrt{-9239})$（整基底$(1, \\omega)$、$\\omega := \\frac{1 + \\sqrt{-9239}}{2}$）において、$u_1 := 2 + \\omega \\in \\mathcal{O}_K$および$u_2 := 19 \\in \\mathcal{O}_K$のノルム$M_j := \\mathrm{N}_{K/\\mathbb{Q}}(u_j)$を求めよ。さらにCM楕円曲線の周期格子$\\Omega_0\\,\\iota_K(\\mathcal{O}_K) \\subset \\mathbb{C}$と、$\\iota_K(u_1)$倍して得られる部分格子$\\iota_K(u_1)\\Omega_0\\,\\iota_K(\\mathcal{O}_K)$の基本平行四辺形面積の比を確認したうえで、<!--ref:cm-theta-behrend#prop-66-1|第{n}章 §{n}.2 命題 {n}.1-->[第66章 §66.2 命題 66.1](../chapters/ch66-cm-theta-and-inert-divisibility.md#prop-66-1)<!--/ref-->を用いて$\\lvert\\iota_K(u_1)J\\rvert^2$と$\\lvert\\iota_K(u_2)J\\rvert^2$を$\\Omega$で表せ。

::: details ヒント
1. 任意の閉円板$\\lvert z\\rvert \\le R$上で$\\sum_{n\\in\\mathbb{Z}} \\lvert n\\rvert^k e^{-\\pi\\alpha n^2 + R\\lvert n\\rvert} < \\infty$（$0^0 = 1$）となることから、M判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](../chapters/ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->）と項別微分（<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->）を用います。$\\theta(\\alpha) = \\sum_{n\\in\\mathbb{Z}} e^{-\\pi\\alpha n^2} = \\vartheta_\\alpha(0)$を$\\alpha > 0$で項別微分するには有界閉区間$[\\alpha_0, \\alpha_1] \\subset (0, \\infty)$上の一様収束を確かめます。
2. $\\omega = \\frac{1 + \\sqrt{-d}}{2}$に対し$\\mathrm{N}_{K/\\mathbb{Q}}(a + b\\omega) = \\bigl(a + \\frac{b}{2}\\bigr)^2 + \\frac{d b^2}{4} = a^2 + ab + \\frac{1 + d}{4}b^2$です。$u_1 \\in \\mathcal{O}_K$ゆえ$\\iota_K(u_1)\\Omega_0\\,\\iota_K(\\mathcal{O}_K)$は元の周期格子の部分格子であり、$\\iota_K(u_1)$を掛ける操作は$\\mathbb{C} \\cong \\mathbb{R}^2$の$\\lvert\\iota_K(u_1)\\rvert$倍の相似拡大と回転なので、基本平行四辺形の面積は$\\lvert\\iota_K(u_1)\\rvert^2 = M_1$倍になります。
:::

::: details 解答
1. 任意の実数$R > 0$と整数$k \\in \\mathbb{Z}_{\\ge 0}$を固定する。閉円板$\\overline{D(0, R)}$上のすべての$z$と$n \\in \\mathbb{Z}$に対して$\\lvert n^k e^{-\\pi\\alpha n^2} \\exp(nz)\\rvert \\le \\lvert n\\rvert^k \\exp(-\\pi\\alpha n^2 + R\\lvert n\\rvert)$が成り立つ（$k = 0$では$0^0 = 1$とする）。$\\lvert n\\rvert \\ge \\frac{2R}{\\pi\\alpha}$のとき$R\\lvert n\\rvert \\le \\frac{\\pi\\alpha}{2}n^2$ゆえ$-\\pi\\alpha n^2 + R\\lvert n\\rvert \\le -\\frac{\\pi\\alpha}{2}n^2$であり、$\\lvert n\\rvert^k e^{-\\frac{\\pi\\alpha}{4}n^2}$は$n \\to \\pm\\infty$で有界だから$\\sum_{n\\in\\mathbb{Z}} \\lvert n\\rvert^k \\exp(-\\pi\\alpha n^2 + R\\lvert n\\rvert) < \\infty$となる。

   $k = 0$のM判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](../chapters/ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)）より$\\vartheta_\\alpha(z)$は任意の閉円板$\\overline{D(0, R)}$上で絶対一様収束し、<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)より$\\mathbb{C}$上の整関数である。さらに$k$に関する帰納法と同定理(2)の項別微分により、すべての$k \\in \\mathbb{Z}_{\\ge 0}$で$\\vartheta_\\alpha^{(k)}(z) = \\sum_{n\\in\\mathbb{Z}} n^k e^{-\\pi\\alpha n^2} \\exp(nz)$が得られ、$z = 0$を代入して$(\\partial_z^k \\vartheta_\\alpha)(0) = \\sum_{n\\in\\mathbb{Z}} n^k e^{-\\pi\\alpha n^2}$となる。

   次に実変数$\\alpha > 0$に対して$\\theta(\\alpha) = \\vartheta_\\alpha(0) = \\sum_{n\\in\\mathbb{Z}} e^{-\\pi\\alpha n^2}$を微分する。任意の有界閉区間$[\\alpha_0, \\alpha_1] \\subset (0, \\infty)$上で$\\lvert -\\pi n^2 e^{-\\pi\\alpha n^2}\\rvert \\le \\pi n^2 e^{-\\pi\\alpha_0 n^2}$であり、$\\sum_{n\\in\\mathbb{Z}} n^2 e^{-\\pi\\alpha_0 n^2} < \\infty$ゆえ、項別微分の定理（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](../chapters/ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (3)）から$\\theta(\\alpha)$は$(0, \\infty)$上$C^1$級で

   $$
   \\theta'(\\alpha) = -\\pi \\sum_{n\\in\\mathbb{Z}} n^2 e^{-\\pi\\alpha n^2} = -\\pi\\,\\vartheta_\\alpha''(0)
   $$

   を満たす。<!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (2)の反転公式$\\theta(1/\\alpha) = \\alpha^{1/2}\\theta(\\alpha)$の両辺を$\\alpha > 0$で微分すると、

   $$
   -\\frac{1}{\\alpha^2}\\theta'\\!\\left(\\frac{1}{\\alpha}\\right)
   = \\frac{1}{2\\sqrt{\\alpha}}\\theta(\\alpha) + \\sqrt{\\alpha}\\,\\theta'(\\alpha)
   $$

   となる。ここに$\\theta'(1/\\alpha) = -\\pi\\,\\vartheta_{1/\\alpha}''(0)$、$\\theta'(\\alpha) = -\\pi\\,\\vartheta_\\alpha''(0)$、$\\theta(\\alpha) = \\vartheta_\\alpha(0)$を代入すると、

   $$
   \\frac{\\pi}{\\alpha^2}\\,\\vartheta_{1/\\alpha}''(0)
   = \\frac{1}{2\\sqrt{\\alpha}}\\,\\vartheta_\\alpha(0) - \\pi\\sqrt{\\alpha}\\,\\vartheta_\\alpha''(0)
   $$

   を得る。両辺に$\\frac{\\alpha^2}{\\pi}$を掛けて移項すれば、

   $$
   \\vartheta_{1/\\alpha}''(0) + \\alpha^{5/2}\\,\\vartheta_\\alpha''(0) = \\frac{\\alpha^{3/2}}{2\\pi}\\,\\vartheta_\\alpha(0)
   $$

   が成り立つ。とくに$\\alpha = 1$を代入すると$2\\,\\vartheta_1''(0) = \\frac{1}{2\\pi}\\,\\vartheta_1(0)$、すなわち$\\frac{\\vartheta_1''(0)}{\\vartheta_1(0)} = \\frac{1}{4\\pi}$（$\\frac{1}{\\pi}$に対する比が$\\frac{1}{4}$）を得る。$\\blacksquare$

2. $d = 9239 \\equiv 7 \\pmod 8$より、<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](../chapters/ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (2)および<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](../chapters/ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (1)から$\\mathcal{O}_K = \\mathbb{Z} \\oplus \\mathbb{Z}\\omega$（$\\omega = \\frac{1 + \\sqrt{-9239}}{2}$）である。ここで$\\frac{1 + 9239}{4} = \\frac{9240}{4} = 2310$ゆえ、任意の$a, b \\in \\mathbb{Z}$に対して

   $$
   \\mathrm{N}_{K/\\mathbb{Q}}(a + b\\omega) = a^2 + ab + 2310\\,b^2
   $$

   となる。したがって$u_1 = 2 + \\omega$（$a = 2,\\ b = 1$）および$u_2 = 19$（$a = 19,\\ b = 0$）のノルムはそれぞれ

   $$
   \\begin{aligned}
   M_1 &= \\mathrm{N}_{K/\\mathbb{Q}}(2 + \\omega) = 2^2 + 2\\cdot 1 + 2310 \\cdot 1^2 = 2316, \\\\
   M_2 &= \\mathrm{N}_{K/\\mathbb{Q}}(19) = 19^2 = 361
   \\end{aligned}
   $$

   である。

   また$\\Omega_0\\,\\iota_K(\\mathcal{O}_K) \\subset \\mathbb{C}$の$\\mathbb{Z}$-基底$(\\Omega_0, \\Omega_0\\iota_K(\\omega))$が張る基本平行四辺形の面積は$\\operatorname{covol}\\bigl(\\Omega_0\\,\\iota_K(\\mathcal{O}_K)\\bigr) = \\frac{\\lvert\\Omega_0\\rvert^2\\sqrt{9239}}{2}$である。乗法$\\mathbb{C} \\to \\mathbb{C},\\ w \\mapsto \\iota_K(u_1)w$は実線形変換として行列式$\\lvert\\iota_K(u_1)\\rvert^2 = M_1 = 2316$を持つ（指数$[\\mathcal{O}_K : u_1\\mathcal{O}_K] = \\mathrm{N}(u_1\\mathcal{O}_K) = 2316$とも一致する）から、指数$2316$の部分格子$\\iota_K(u_1)\\Omega_0\\,\\iota_K(\\mathcal{O}_K)$の基本平行四辺形面積は元の格子の$2316$倍（$1158\\lvert\\Omega_0\\rvert^2\\sqrt{9239}$）である。

   最後に<!--ref:cm-theta-behrend#prop-66-1|第{n}章 §{n}.2 命題 {n}.1-->[第66章 §66.2 命題 66.1](../chapters/ch66-cm-theta-and-inert-divisibility.md#prop-66-1)<!--/ref-->を適用すると、

   $$
   \\begin{aligned}
   \\lvert\\iota_K(u_1)J\\rvert^2 &= \\frac{2316}{\\Omega}, \\\\
   \\lvert\\iota_K(u_2)J\\rvert^2 &= \\frac{361}{\\Omega}
   \\end{aligned}
   $$

   を得る。$\\blacksquare$
:::

---

<a id="exr-66-2"></a>
### 問題 66.2（証明・計算｜★★☆）
一次形式のべきによる原点微分の$p$進整性と、複数の素数での$p$進絶対値の上界から通常の整数の絶対値の下界を引き出す原理について、次を解け。

1. $n \\in \\mathbb{N}$変数$z = (z_1, \\dots, z_n)$と係数$y = (y_1, \\dots, y_n) \\in \\mathbb{C}_p^n$に対し、$l \\in \\mathbb{Z}_{\\ge 0}$次の同次多項式$Q(z) := \\bigl(\\sum_{a=1}^n y_a z_a\\bigr)^l$を考える。$l$に関する数学的帰納法で多項展開
   $$
   Q(z) = \\sum_{\\lvert\\nu\\rvert = l} \\frac{l!}{\\nu!}\\,y^\\nu z^\\nu
   $$
   を示したうえで、形式べき級数$F(z) = \\sum_{\\nu \\in \\mathbb{Z}_{\\ge 0}^n} c_\\nu z^\\nu \\in \\mathbb{C}_p[[z]]$と$h \\in \\mathbb{C}_p$（$F_h(z) := F(hz)$）に対して
   $$
   \\bigl(Q(\\partial)F\\bigr)(0) = l!\\sum_{\\lvert\\nu\\rvert = l} y^\\nu c_\\nu
   $$
   を導き、さらにすべての$a$と$\\lvert\\nu\\rvert = l$で$y_a, c_\\nu \\in \\mathcal{O}_{\\mathbb{C}_p}$ならば
   $$
   v_p\\bigl((Q(\\partial)F_h)(0)\\bigr) \\ge \\nu_p(l!) + l\\,v_p(h)
   $$
   が成り立つことを証明せよ（ただし$0^0 := 1$とし、$l\\,v_p(h) := v_p(h^l)$、すなわち$l = 0$かつ$h = 0$のときは$0 \\cdot (+\\infty) := 0$と規約する）。
2. 非零整数$A \\in \\mathbb{Z} \\setminus \\{0\\}$が、相異なる素数の有限集合$S_0 \\subset \\mathcal{P}$のすべての$p \\in S_0$に対して$\\lvert\\iota_p(A)\\rvert_p \\le p^{-\\kappa_p}$（$\\kappa_p \\in \\mathbb{R}_{\\ge 0}$）を満たすならば、$\\lvert A\\rvert \\ge \\prod_{p \\in S_0} p^{\\lceil\\kappa_p\\rceil} \\ge \\prod_{p \\in S_0} p^{\\kappa_p}$が成り立つことを証明せよ（$\\lceil x\\rceil$は$x$以上の最小整数）。

   また$K = \\mathbb{Q}(\\sqrt{-9239})$上の<!--ref:cm-theta-behrend#prop-66-2|第{n}章 §{n}.4 命題 {n}.2-->[第66章 §66.4 命題 66.2](../chapters/ch66-cm-theta-and-inert-divisibility.md#prop-66-2)<!--/ref--> (2)の上界$\\bigl\\lvert\\iota_p\\bigl(\\frac{c}{\\iota_K(\\overline{\\delta})\\,d}\\bigr)\\bigr\\rvert_p^l$（$c = 1$）を、次の$3$通りの素数について計算せよ（ただし(c)では固定する単位的環準同型$\\iota_{13}\\colon \\mathbb{C} \\to \\mathbb{C}_{13}$を複素共役と合成して取り替えた$2$通りの場合をともに求めよ）：
   - (a) $p = 19$（不活性）、$\\delta = 1$、$l = 19$。
   - (b) $p = 9239$（分岐）、$\\delta = 1$、$l = 3$。
   - (c) $p = 13$（分解）、$\\delta := 1 + 2\\omega$（$\\omega = \\frac{1 + \\sqrt{-9239}}{2}$）、$l = 2$。

::: details ヒント
1. 帰納段階では$\\bigl(\\sum_{a=1}^n y_a z_a\\bigr)^{l+1} = \\bigl(\\sum_{a=1}^n y_a z_a\\bigr)\\sum_{\\lvert\\mu\\rvert = l}\\frac{l!}{\\mu!}y^\\mu z^\\mu$を展開し、単項式$y^\\nu z^\\nu$（$\\lvert\\nu\\rvert = l + 1$）の係数を集めるとき$\\nu - e_a \\in \\mathbb{Z}_{\\ge 0}^n$となる$a$（$\\nu_a \\ge 1$）に対して$\\frac{l!}{(\\nu - e_a)!} = \\frac{\\nu_a l!}{\\nu!}$となることを使います。最後は<!--ref:cm-theta-behrend#thm-66-1|第{n}章 定理 {n}.1-->[第66章 定理 66.1](../chapters/ch66-cm-theta-and-inert-divisibility.md#thm-66-1)<!--/ref--> (1)と強三角不等式、および$l = 0$と$h = 0$の場合分けを用います。
2. $A \\in \\mathbb{Z} \\setminus \\{0\\}$なら$v_p(\\iota_p(A)) = \\nu_p(\\lvert A\\rvert) \\in \\mathbb{Z}_{\\ge 0}$であり、$\\nu_p(\\lvert A\\rvert) \\ge \\kappa_p \\implies \\nu_p(\\lvert A\\rvert) \\ge \\lceil\\kappa_p\\rceil$です。また(c)では$x := \\iota_{13}\\bigl(\\iota_K(\\sqrt{-9239})\\bigr) \\in \\mathbb{C}_{13}$とおくと$x^2 = -9239$より$v_{13}(x) = 0$であり、$\\alpha := 2 + x$と$\\beta := 2 - x$の和が$4$、積が$9243 = 13 \\cdot 711$になることから$2$つの付値の組$(v_{13}(\\alpha), v_{13}(\\beta))$が決まります。
:::

::: details 解答
1. $l = 0$では$Q(z) = 1$、$\\lvert\\nu\\rvert = 0$の多重添字は$\\nu = 0$のみで$\\frac{0!}{0!}y^0 z^0 = 1$ゆえ成立する。ある$l \\ge 0$で成り立つと仮定すると、$e_a \\in \\mathbb{Z}_{\\ge 0}^n$を第$a$成分のみ$1$、他成分$0$の単位ベクトルとして

   $$
   \\begin{aligned}
   \\left(\\sum_{a=1}^n y_a z_a\\right)^{\\!l+1}
   &= \\left(\\sum_{a=1}^n y_a z_a\\right) \\sum_{\\lvert\\mu\\rvert = l} \\frac{l!}{\\mu!}\\,y^\\mu z^\\mu \\\\
   &= \\sum_{\\lvert\\nu\\rvert = l + 1} \\left(\\sum_{\\substack{1 \\le a \\le n \\\\ \\nu_a \\ge 1}} \\frac{l!}{(\\nu - e_a)!}\\right) y^\\nu z^\\nu
   \\end{aligned}
   $$

   となる。$\\nu_a \\ge 1$のとき$(\\nu - e_a)! = \\frac{\\nu!}{\\nu_a}$であるから、括弧内の和は$\\sum_{a=1}^n \\frac{\\nu_a\\,l!}{\\nu!} = \\frac{(\\sum_{a=1}^n \\nu_a)l!}{\\nu!} = \\frac{(l+1)!}{\\nu!}$に一致し、帰納法が完了する。

   よって$Q_\\nu = \\frac{l!}{\\nu!}y^\\nu$であり、<!--ref:cm-theta-behrend#thm-66-1|第{n}章 定理 {n}.1-->[第66章 定理 66.1](../chapters/ch66-cm-theta-and-inert-divisibility.md#thm-66-1)<!--/ref--> (1)の式\`(66.1)\`より

   $$
   \\bigl(Q(\\partial)F\\bigr)(0)
   = \\sum_{\\lvert\\nu\\rvert = l} \\left(\\frac{l!}{\\nu!}y^\\nu\\right)\\nu!\\,c_\\nu
   = l!\\sum_{\\lvert\\nu\\rvert = l} y^\\nu c_\\nu
   $$

   を得る。さらに$F_h(z) = F(hz)$に定理 66.1 (1)のスケーリング則を適用すれば、規約$0^0 = 1$のもとで

   $$
   \\bigl(Q(\\partial)F_h\\bigr)(0) = h^l\\,l!\\sum_{\\lvert\\nu\\rvert = l} y^\\nu c_\\nu
   $$

   となる。$y_a, c_\\nu \\in \\mathcal{O}_{\\mathbb{C}_p}$より各$y^\\nu c_\\nu$も$v_p(y^\\nu c_\\nu) \\ge 0$を満たすから、強三角不等式（<!--ref:cm-theta-behrend#def-66-2|第{n}章 定義 {n}.2-->[第66章 定義 66.2](../chapters/ch66-cm-theta-and-inert-divisibility.md#def-66-2)<!--/ref--> (1)）より$v_p\\bigl(\\sum_{\\lvert\\nu\\rvert = l} y^\\nu c_\\nu\\bigr) \\ge 0$である（空和・$0$のときも$+\\infty \\ge 0$）。ゆえに付値の加法性と$l\\,v_p(h) = v_p(h^l)$より、

   $$
   \\begin{aligned}
   v_p\\bigl((Q(\\partial)F_h)(0)\\bigr)
   &= v_p(h^l) + v_p(l!) + v_p\\!\\left(\\sum_{\\lvert\\nu\\rvert = l} y^\\nu c_\\nu\\right) \\\\
   &\\ge \\nu_p(l!) + v_p(h^l) = \\nu_p(l!) + l\\,v_p(h)
   \\end{aligned}
   $$

   が従う（$l = 0$のときは任意の$h \\in \\mathbb{C}_p$で$h^0 = 1,\\ v_p(h^0) = 0 = 0\\cdot v_p(h)$であり、$l \\ge 1,\\ h = 0$では両辺ともに$+\\infty$として成立する）。$\\blacksquare$

2. まず前半を示す。$A \\in \\mathbb{Z} \\setminus \\{0\\}$について、$\\iota_p\\colon \\mathbb{C} \\to \\mathbb{C}_p$は単位的環準同型ゆえ有理整数をそのまま$\\mathbb{C}_p$内の$\\mathbb{Z}$へ写し、$\\mathbb{C}_p$上の$v_p$は$\\mathbb{Q}$上で標準の$p$進付値と一致する（$v_p(p) = 1$）。したがって各$p \\in S_0$で$v_p(\\iota_p(A)) = \\nu_p(\\lvert A\\rvert) \\in \\mathbb{Z}_{\\ge 0}$である。仮定$\\lvert\\iota_p(A)\\rvert_p = p^{-\\nu_p(\\lvert A\\rvert)} \\le p^{-\\kappa_p}$の両辺の対数をとれば$\\nu_p(\\lvert A\\rvert) \\ge \\kappa_p$となり、$\\nu_p(\\lvert A\\rvert)$が整数であることから$\\nu_p(\\lvert A\\rvert) \\ge \\lceil\\kappa_p\\rceil$が従う。<!--ref:arithmetic-abel#thm-2-1|第{n}章 定理 {n}.1-->[第2章 定理 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#thm-2-1)<!--/ref-->（算術の基本定理）により$\\lvert A\\rvert = \\prod_{q \\in \\mathcal{P}} q^{\\nu_q(\\lvert A\\rvert)}$かつ各因子$q^{\\nu_q(\\lvert A\\rvert)} \\ge 1$であるから、有限集合$S_0$上の積だけに落として

   $$
   \\lvert A\\rvert \\ge \\prod_{p \\in S_0} p^{\\nu_p(\\lvert A\\rvert)} \\ge \\prod_{p \\in S_0} p^{\\lceil\\kappa_p\\rceil} \\ge \\prod_{p \\in S_0} p^{\\kappa_p}
   $$

   を得る。

   次に後半の$3$通りについて<!--ref:cm-theta-behrend#prop-66-2|第{n}章 命題 {n}.2-->[第66章 命題 66.2](../chapters/ch66-cm-theta-and-inert-divisibility.md#prop-66-2)<!--/ref--> (2)の上界$\\bigl\\lvert\\iota_p\\bigl(\\frac{1}{\\iota_K(\\overline{\\delta})\\,d}\\bigr)\\bigr\\rvert_p^l$（$c = 1,\\ d = 9239$）を計算する。
   - **（a）** 素数$p = 19,\\ \\delta = 1,\\ l = 19$：$d = 9239 = 19 \\cdot 486 + 5$より$19 \\nmid d$、$\\overline{\\delta} = 1$ゆえ$\\lvert\\iota_{19}(1/9239)\\rvert_{19}^{19} = 1^{19} = 1$（$19$整）。
   - **（b）** 素数$p = 9239,\\ \\delta = 1,\\ l = 3$：$p = d = 9239$、$\\overline{\\delta} = 1$ゆえ$\\lvert\\iota_{9239}(1/9239)\\rvert_{9239}^3 = 9239^3 = 788{,}632{,}918{,}919$（$v_{9239} \\ge -3$となり、$p = d$では分母$d^l$が残る）。
   - **（c）** 素数$p = 13,\\ \\delta = 1 + 2\\omega = 2 + \\sqrt{-9239},\\ l = 2$：まず$9239 = 13 \\cdot 710 + 9$より$13 \\nmid 9239$であり（$\\chi_{-9239}(13) = \\left(\\frac{-9}{13}\\right) = \\left(\\frac{4}{13}\\right) = +1$ゆえ$13$は分解）、$v_{13}(9239) = 0$である。

     $x := \\iota_{13}\\bigl(\\iota_K(\\sqrt{-9239})\\bigr) \\in \\mathbb{C}_{13}$とおくと、$x^2 = \\iota_{13}(-9239) = -9239$ゆえ$2v_{13}(x) = v_{13}(-9239) = 0$、すなわち$v_{13}(x) = 0$（$x \\in \\mathcal{O}_{\\mathbb{C}_{13}}$）となる。したがって$\\alpha := \\iota_{13}\\bigl(\\iota_K(\\delta)\\bigr) = 2 + x$および$\\beta := \\iota_{13}\\bigl(\\iota_K(\\overline{\\delta})\\bigr) = 2 - x$はともに$\\mathcal{O}_{\\mathbb{C}_{13}}$に属し、$v_{13}(\\alpha) \\ge 0,\\ v_{13}(\\beta) \\ge 0$を満たす。さらに和と積をとると、

     $$
     \\begin{aligned}
     \\alpha + \\beta &= 4, \\\\
     \\alpha\\beta &= 4 - x^2 = 9243 = 13 \\cdot 711
     \\end{aligned}
     $$

     （$711 = 13 \\cdot 54 + 9$より$13 \\nmid 711$）となる。もし$v_{13}(\\alpha) > 0$かつ$v_{13}(\\beta) > 0$なら$v_{13}(\\alpha + \\beta) = v_{13}(4) > 0$となって$v_{13}(4) = 0$に矛盾する。一方$v_{13}(\\alpha) + v_{13}(\\beta) = v_{13}(13 \\cdot 711) = 1$であるから、非負性と合わせて$2$つの付値の組$\\bigl(v_{13}(\\alpha), v_{13}(\\beta)\\bigr)$は$(0, 1)$または$(1, 0)$のいずれかである。しかも単位的環準同型$\\iota_{13}\\colon \\mathbb{C} \\to \\mathbb{C}_{13}$を複素共役との合成$z \\mapsto \\iota_{13}(\\overline{z})$に取り替えると$x \\mapsto -x$となって$\\alpha$と$\\beta$が入れ替わるため、その両方の組が実現する。

     ここで$\\beta = \\iota_{13}\\bigl(\\iota_K(\\overline{\\delta})\\bigr) \\in \\mathbb{C}_{13}$ゆえ$\\iota_{13}\\bigl(1/(\\iota_K(\\overline{\\delta})\\cdot 9239)\\bigr) = 1/(\\beta \\cdot 9239)$であるから、$v_{13}(\\beta) = 1$となる向きを選べば上界は$\\lvert 1/(\\beta \\cdot 9239)\\rvert_{13}^2 = 13^2 = 169$、$v_{13}(\\beta) = 0$となる向きを選べば上界は$\\lvert 1/(\\beta \\cdot 9239)\\rvert_{13}^2 = 1^2 = 1$となる。このように分解素数$p \\mid \\mathrm{N}_{K/\\mathbb{Q}}(\\delta)$では、埋め込み$\\iota_p$の向きによって共役$\\overline{\\delta}$の付値が変わる。$\\blacksquare$
:::
`,a={};export{a as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
