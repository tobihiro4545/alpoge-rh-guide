# 第<!--chnum:main-inequality-->57<!--/chnum-->章 主要不等式$(\star)$からディリクレGRHとリーマン予想へ

1859年11月、**ベルンハルト・リーマン**（Bernhard Riemann）は8ページの短い論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)の中で、複素変数$s$のゼータ関数$\zeta(s)$の非自明零点がすべて実部$\frac{1}{2}$の直線上に並ぶという予想を記した。数値計算で最初の数千個、さらには何億個もの零点の実部を$\frac{1}{2}$と確かめても、無限に続く零点列の残りすべてが同じ直線上に留まる保証にはならない。

零点を1つずつ追いかける代わりに、**レヴェント・アルポゲ**（Levent Alpöge）らの2026年の証明[`[Alp26]`](../references/bibliography.md#bib-alp26)と**ルーク・サーナウ**（Luke Sernau）の短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説は**マイケル・ルビンスタイン**[`[Rub26]`](../references/bibliography.md#bib-rub26)の短縮版解説v1.5.15）では、ある有限次元空間の中で抽出した一次独立なベクトル列に問いを移す。その同じベクトル列は、解析的な重みの評価からどれほど短く抑えられ、また数論的な高さの評価からどれほど長くなければならないのか。

さらに、2つの長さの比較から素数冪和の残差へ戻る場面では、絶対値による両側の評価ではなく片側の不等式だけで十分であり、しかも$\zeta(s)$自身の零点を調べるためにも補助法$18480$と素数$d$の二次ひねりが関わる。本章では[`[Ser26]`](../references/bibliography.md#bib-ser26)で形式証明された定理A・定理B・定理Cと二次ひねり族の同時非消滅および無条件の素数定理誤差評価を土台として受け取り、それらを結合して主要不等式$(\star)$を導き、二尺度分解と実数上の直接補間を証明することで<!--ref:main-inequality#sec-57-4|§{n}.4-->[§57.4](#sec-57-4)<!--/ref-->において最初の問いに答える。

---

<a id="sec-57-1"></a>
## §57.1 三定理の結合と主要不等式$(\star)$

::: prereq
### 許容データの条件と存在 | <!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-51-3|定理 {n}.3-->[定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->
補助レベル・不活性素数・拡大尺度を揃えた許容データの組と、十分大きな自然数に対する存在。

### 標的空間と平行移動像の線形独立性 | <!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->
標的空間$\mathcal{H}_0$（次元$d_T = \dim\mathcal{H}_0 > 0$）における一次独立列を抽出する定理B。

### 余体積・同時整化指数と解析的上界 | <!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->・<!--ref:gram-upper-bound#thm-54-4|定理 {n}.4-->[定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->
余体積量$h_{\mathrm{main}}$・合計残差$R$の定義、および定理Aと定理Bを合わせた独立列の上界。

### グラム行列式の算術的下界 | <!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->
十分な本数の一次独立列に対し、余体積と同時整化指数の和$c + 2\delta$を下から抑える定理C。
:::

<!--ch:theta-lifts..arithmetic-lower-bound-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)〜[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->の主定理は、同じ有限次元エルミート空間$\mathcal{H}_0$から抽出した$n$本の一次独立なベクトル列$y$を、一方では「テータリフト像のノルムと同時整化指数による上界」（定理B＋定理A）、他方では「ラリス内積公式と数体の積公式による下界」（定理C）という2つの方向から挟み込む準備を整えてくれた。

本節の問いは明快である。この解析的上界と算術的下界を突き合わせたとき、主項$h_{\mathrm{main}}$と余次元$d_T - n$のずれはなぜ消去でき、合計残差$R$に対する片側の不等式$mR \le 128\mathcal{E}$がなぜ残るのか。

### 補助レベル$q_0$の固定と標準尺度への制限

後の<!--ref:main-inequality#sec-57-4|§{n}.4-->[§57.4](#sec-57-4)<!--/ref-->でGRHを論じるとき、私たちが零点を調べたいディリクレ指標本来の法を$q' \in \mathbb{N}$と記すのに対し、テータリフト鎖を構成する補助レベルを$q_0 \in \mathbb{N}$と記す。まず補助レベルと対象の法を切り分ける<!--mn:mn-57-1-->ことで、2種類の法の混同を防ぐ。

::: margin mn-57-1 | 二種類の法と固定組の役割 | 補助レベルと対象の法を切り分ける
本節から§57.3までは、まず$18480 \mid q_0$と素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$の組$P = (q_0, d)$を固定して残差$R_{q_0}(u)$の片側評価を確立します。任意の対象法$q' \in \mathbb{N}$から$q_0 = 18480 q'$を作り、$L(s, \chi)$の非消滅へ戻すのは§57.4の役割です。
:::

ここで$18480 \mid q_0$を満たす正整数$q_0 \in \mathbb{N}$と、$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$を満たす素数$d \in \mathcal{P}$を1組とり、組$P = (q_0, d)$として固定する。また後の冪の調整に用いる指数幅として、$0 < \varepsilon < \frac{1}{100}$を満たす実数$\varepsilon$を1つ固定しておく。

一般の許容データ（<!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->）の空間全体ではなく、固定した$(P, \varepsilon)$に対して十分大きな自然数$x \in \mathbb{N}$ごとに<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->が供給する標準の許容データ列に限って考えるのはなぜか。理由は2つある。第1に、後節で残差$R_{q_0}(x)$を十分大きなすべての自然数$x$について評価するには、各$x$につき1組の許容データがあれば足りるからである。第2に、この標準列が満たす具体的な尺度条件

$$
\begin{aligned}
m &\ge \sqrt{x}, \\
x_1 &= \bigl\lfloor\exp(x^{\varepsilon/6})\bigr\rfloor, \\
x^\varepsilon &\le \log b \le 2x^\varepsilon, \\
a &= xb, \\
M &= p_0 p_1 \ge b^{20}, \\
\log b &\ge 128
\end{aligned}
$$

のもとでは、$x_1$が$\log b$に比べて遥かにゆっくり育つため、主項$h_{\mathrm{main}}$の非負性を初等的な積分で直ちに確かめられるからである。なお$f = \varphi(q_1)$、$\mathcal{E}_0 = f a (\log b)^3$、$\mathcal{E} = \mathcal{E}_0 \log b = f a (\log b)^4$である。

### なぜ$h_{\mathrm{main}} \ge 0$が必要なのか——手計算の模型

三定理を結合する前に、小さな具体数値の模型で$n < d_T$のずれがどう振る舞うかを計算してみよう。<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->（定理A＋B）は標的空間$\mathcal{H}_0$（$d_T = \dim\mathcal{H}_0 > 0$）の中から一次独立な$n$本の列$y$を抽出するが、保証される本数は$(1 - 4/b^2)d_T \le n \le d_T$の範囲にあり、ちょうど$n = d_T$になるとは限らない。

仮に$d_T = 100$、$n = 99$、$\mathcal{E} = 1$、$2\delta = 50$であるとし、<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->（定理C）の不等式$d_T(h_{\mathrm{main}} - 3\mathcal{E}) \le n(h_{\mathrm{main}} - mR + \mathcal{E}) + 2\delta$へ代入する。まず$h_{\mathrm{main}} = 1000 \ge 0$のとき、左辺は$100(1000 - 3) = 99700$、右辺は$99(1000 - mR + 1) + 50 = 99149 - 99mR$となるから、移項して

$$
99mR \le (99 - 100)(1000 + 1) + 100 \cdot 4 + 50 = -1001 + 450 = -551
$$

が得られ、符号が負の項$(n - d_T)(h_{\mathrm{main}} + \mathcal{E}) = -1001$は右辺を大きくする方向へ捨てても安全に$99mR \le 450$が保たれる。

これに対し、もし$h_{\mathrm{main}} = -2000$のように大きく負であったならどうだろうか。同じ変形をたどると、

$$
\begin{aligned}
(n - d_T)(h_{\mathrm{main}} + \mathcal{E}) &= (-1)(-1999) \\
&= +1999 > 0
\end{aligned}
$$

となって余次元の項が正の大きな数へ反転し、$99mR \le 1999 + 450 = 2449$と膨らんで捨てられなくなる。つまり、$n = d_T$を仮定せずに$d_T - n$のずれを切り捨てるためには、**$h_{\mathrm{main}} \ge 0$という下からの符号制御が不可欠**なのである。

### 主項$h_{\mathrm{main}}$の非負性

上の手計算で確認した要請に応えるのが次の補題である。これは[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.Data.mainAmount_nonneg`に対応する主張であり、ここでは十分大きな自然数$x$における許容データに限った初等的別証を与える。

<a id="lem-57-1"></a>
> **補題 57.1（十分大きな尺度における主項$h_{\mathrm{main}}$の非負性）**
> $18480 \mid q_0$なる正整数$q_0$と素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$の組$P = (q_0, d)$、および$0 < \varepsilon < \frac{1}{100}$を固定する。このとき、$(P, \varepsilon)$に依存する閾値$X_0 = X_0(P, \varepsilon) \in \mathbb{N}$が存在して、すべての自然数$x \ge X_0$に対する<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->の許容データについて、<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->の余体積主項は
>
> $$
> h_{\mathrm{main}} \ge 0
> $$
>
> を満たす。

**証明.**
<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->の定義により、$h_{\mathrm{main}}$は$\tau \in \Phi_a$を走る正の正規化係数$\kappa(\tau)$ごとの差$s_\infty\bigl(\kappa(\tau)\bigr) - s_{\mathrm{fin}}\bigl(\kappa(\tau), \tau\bigr)$の重み付き平均（非負線形結合）として与えられる。したがって、すべての$\tau$について同時に$s_\infty(y) \ge s_{\mathrm{fin}}(y, \tau)$（ただし$y := \kappa(\tau) \in \mathbb{N}$）を示せば十分である。

まず有限側の項$s_{\mathrm{fin}}(y, \tau)$を上から抑える。許容データの条件よりすべての$\tau$で$\frac{a}{x_1} \le y = \kappa(\tau) \le a$が成り立ち、<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->の$s_{\mathrm{fin}}(y, \tau)$は$\nu > x_1$で消失するため、非零項は$1 \le \nu \le x_1$の範囲に収まり、

$$
s_{\mathrm{fin}}(y, \tau) \le \sum_{1 \le \nu \le x_1} \Lambda(\nu)\bigl(1 - \chi_{-d}(\nu)\bigr)\frac{y}{\nu}
$$

を満たす。各$\nu \in \mathbb{N}$で$\chi_{-d}(\nu) \in \{-1, 0, 1\}$より$0 \le 1 - \chi_{-d}(\nu) \le 2$であり、また$\Lambda(\nu) \le \log\nu \le \log x_1$が成り立つ。さらに$t \mapsto \frac{1}{t}$の単調減少性から$\sum_{1 \le \nu \le x_1} \frac{1}{\nu} \le 1 + \int_1^{x_1} \frac{dt}{t} = 1 + \log x_1$であるから、

$$
s_{\mathrm{fin}}(y, \tau) \le 2y\log x_1 (1 + \log x_1)
$$

を得る。ここで$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor \le \exp(x^{\varepsilon/6})$より$\log x_1 \le x^{\varepsilon/6}$、また$x^\varepsilon \le \log b$より$x^{\varepsilon/6} \le (\log b)^{1/6}$であるから、$x \to \infty$のとき$2\log x_1(1 + \log x_1) \le 2 x^{\varepsilon/6}(1 + x^{\varepsilon/6}) = o(x^\varepsilon) = o(\log b)$、すなわち$s_{\mathrm{fin}}(y, \tau) = o(y\log b)$となる。

次に無限側の項$s_\infty(y) = \log(y!) + y\log\bigl(\frac{M}{\Omega}\bigr)$を下から評価する。$y \in \mathbb{N}$より$y! \ge 1$したがって$\log(y!) \ge 0$である。

一方、<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->で構成したCM周期因子$\Omega > 0$の分母は、CM体$E$の根判別式$\mathrm{rd}_E = \lvert d_E\rvert^{1/[E:\mathbb{Q}]}$を含む。体判別式$d_E$は非零整数（<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (3)）であるから$\lvert d_E\rvert \ge 1$、ゆえに$\mathrm{rd}_E \ge 1$が常に成り立つ。

分子に現れるガンマ関数や$\pi$の冪の因子は固定した素数$d$が定めるCM体構造のみに依存するため、$d$のみに依存する正定数$C_d \ge 1$が存在して、尺度$x$に依らず$\Omega \le C_d$が成り立つ。これに$M = p_0 p_1 \ge b^{20}$を合わせると、

$$
\begin{aligned}
s_\infty(y)
&\ge y\log\!\left(\frac{b^{20}}{C_d}\right) \\
&= y(20\log b - \log C_d)
\end{aligned}
$$

を得る。$x \to \infty$で$\log b \ge x^\varepsilon \to \infty$かつ$2\log x_1(1 + \log x_1) = o(\log b)$であるから、$(P, \varepsilon)$に依存する十分大きな閾値$X_0 \in \mathbb{N}$をとれば、すべての$x \ge X_0$に対して

$$
20\log b - \log C_d \ge 2\log x_1 (1 + \log x_1)
$$

が成立する。$y = \kappa(\tau) > 0$を掛ければ全$\tau$で$s_\infty(\kappa(\tau)) \ge s_{\mathrm{fin}}(\kappa(\tau), \tau)$となり、$h_{\mathrm{main}} \ge 0$が証明された。$\blacksquare$

### 定理A・定理B・定理Cの結合と主要不等式$(\star)$

補題 57.1 で主項の符号が押さえられたので、<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->（定理A＋B）と<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->（定理C）を同じベクトル列$y$上で突き合わせる。ここで比較できるのは、**同じ格子構造・同じ質量内積・同じ$n$本の一次独立列$y$・同じ上界パラメータ$(c, \delta)$**に対して両定理を適用したからであり、また定理Cの下界は余体積パラメータ$c$単独ではなく同時整化指数の補正を加えた$c + 2\delta$に対するものである点を見落としてはならない。

この結合から導かれるのが、[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.star_inequality`に対応する次の**主要不等式$(\star)$**である。

<a id="thm-57-1"></a>
> **定理 57.1（主要不等式$(\star)$）**
> $18480 \mid q_0$なる正整数$q_0$と素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$の組$P = (q_0, d)$、および$0 < \varepsilon < \frac{1}{100}$を固定する。このとき、補題 57.1 の閾値および<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->が要求する尺度の下限以上に閾値$X_0' = X_0'(P, \varepsilon) \in \mathbb{N}$をとると、すべての自然数$x \ge X_0'$に対する<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->の許容データについて、<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->および<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->を用いると、
>
> $$
> mR \le 128\mathcal{E} \le f a (\log b)^5
> \tag{57.1}
> $$
>
> が成り立つ。

**証明.**
$x \ge X_0'$に対する標準の許容データをとる。<!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->（定理B）と<!--ref:gram-upper-bound#thm-54-3|第{n}章 定理 {n}.3-->[第54章 定理 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-3)<!--/ref-->（定理A）を組み合わせた<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->により、標的空間$\mathcal{H}_0$（$d_T = \dim\mathcal{H}_0 > 0$）の中に一次独立な$n$本の列$y$が存在して、

$$
\left(1 - \frac{4}{b^2}\right)d_T \le n \le d_T
$$

を満たし、かつ<!--ref:gram-upper-bound#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ref-->の$\operatorname{CovolumeLe}(y, c)$および<!--ref:gram-upper-bound#def-54-3|定義 {n}.3-->[定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->の$\operatorname{IndexLe}(y, \delta)$が、

$$
\begin{aligned}
c &:= n(h_{\mathrm{main}} - mR + \mathcal{E}), \\
\delta &:= 10 d_T \log(1 + 2b^2)\,\mathcal{E}_0
\end{aligned}
$$

に対して成立する。

この同じ独立列$y$と同じ対$(c, \delta)$に<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->（定理C）を適用すると、$x \ge X_0'$のもとで

$$
d_T(h_{\mathrm{main}} - 3\mathcal{E}) \le c + 2\delta = n(h_{\mathrm{main}} - mR + \mathcal{E}) + 2\delta
$$

が成り立つ。$n m R$を左辺へ移し、$n h_{\mathrm{main}}$と$d_T h_{\mathrm{main}}$および$\mathcal{E}$の項を整理すると、

$$
\begin{aligned}
n m R
&\le n h_{\mathrm{main}} + n\mathcal{E} - d_T h_{\mathrm{main}} + 3d_T\mathcal{E} + 2\delta \\
&= (n - d_T)(h_{\mathrm{main}} + \mathcal{E}) + d_T\bigl(4\mathcal{E} + 20\log(1 + 2b^2)\,\mathcal{E}_0\bigr)
\end{aligned}
$$

を得る。ここで$n = d_T$とは仮定していないが、$n \le d_T$から$n - d_T \le 0$であり、補題 57.1 より$h_{\mathrm{main}} \ge 0$、さらに$\mathcal{E} = f a (\log b)^4 > 0$であるから、第1項は非正$(n - d_T)(h_{\mathrm{main}} + \mathcal{E}) \le 0$である。これを落とせば、

$$
n m R \le d_T\bigl(4\mathcal{E} + 20\log(1 + 2b^2)\,\mathcal{E}_0\bigr)
$$

が従う。

続いて$d_T$を$n$で抑える。許容データの条件$\log b \ge 128$より$b \ge e^{128} > 3$であるから、$b^2 > 9 > 8$すなわち$\frac{4}{b^2} < \frac{1}{2}$となる。したがって$1 - \frac{4}{b^2} > \frac{1}{2}$であり、$d_T > 0$と合わせて

$$
n \ge \left(1 - \frac{4}{b^2}\right)d_T > \frac{1}{2}d_T > 0
$$

すなわち$n > 0$かつ$d_T < 2n$が成り立つ。両辺を正数$n$で割り、$d_T/n < 2$および右辺括弧内の非負性（$\mathcal{E} > 0,\ \mathcal{E}_0 > 0,\ \log(1 + 2b^2) > 0$）を用いると、

$$
m R \le 2\bigl(4\mathcal{E} + 20\log(1 + 2b^2)\,\mathcal{E}_0\bigr) = 8\mathcal{E} + 40\log(1 + 2b^2)\,\mathcal{E}_0
$$

となる。

さらに$b \ge 3$より$1 + 2b^2 \le b^2 + 2b^2 = 3b^2 \le b^3$であるから、$\log(1 + 2b^2) \le 3\log b$を得る。また$\mathcal{E} = \mathcal{E}_0 \log b$であるから、これを上の右辺に代入すると、

$$
\begin{aligned}
m R
&\le 8\mathcal{E} + 40 \cdot (3\log b)\,\mathcal{E}_0 \\
&= 8\mathcal{E} + 120\mathcal{E} \\
&= 128\mathcal{E}
\end{aligned}
$$

が導かれる。最後に$\log b \ge 128$と$\mathcal{E} = f a (\log b)^4 > 0$より$128\mathcal{E} \le (\log b)\mathcal{E} = f a (\log b)^5$が従い、式(57.1)の全体が証明された。$\blacksquare$

式(57.1)には絶対値記号$\lvert R\rvert$が一切現れず、また証明のどこでも$R \ge 0$を仮定していない点に注意しよう。この不等式は純粋に片側の上界$mR \le 128\mathcal{E}$のみを与えており、まさにその片側性こそが第V部で準備したランダウの正値性定理と噛み合う。

以上の三定理の結合構造を言葉でたどると、<!--ref:main-inequality#fig-57-01|静止図 57.1-->[静止図 57.1](#fig-57-01)<!--/ref-->の通りである。定理Bと定理Aが同じ一次独立列$y$に対して余体積と整化指数の上界$(c, \delta)$を供給し、定理Cがまったく同じ$y$と$c + 2\delta$を下から支えるため、両者を繋いだ瞬間に余体積の主項$h_{\mathrm{main}}$（$n < d_T$の非正残余を含む）が相殺されて$mR$の片側上界だけが残る。

<a id="fig-57-01"></a>
::: figure fig-57-01 静止図 57.1：同じ独立列に対する上下界の結合と指数補正（未実装）
定理Bと定理Aが同じ一次独立列$y$（$n$本）について余体積$c$と整化指数$\delta$の上界を与え、定理Cが同じ$c + 2\delta$を下から支えることで主項$h_{\mathrm{main}}$が相殺され、片側の関係$mR \le 128\mathcal{E} \le f a (\log b)^5$だけが残る対応図。
:::

---

<a id="sec-57-2"></a>
## §57.2 合計残差$R$の二尺度分解と単一残差の上界

::: prereq
### 中国剰余定理と平方剰余の法則 | <!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->
既約剰余類群の分解と、素数$d \equiv 7 \pmod 8$の二次指標$\chi_{-d}(p)$に対する平方剰余の相互法則・第2補充法則。

### 二次ひねり残差$R_q(u)$と定数$c_q$ | <!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->・<!--ref:dirichlet-grh#prop-41-2|命題 {n}.2-->[命題 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-2)<!--/ref-->
対数微分結合$c_q = H(1)$と、$\lambda(n)$の切り捨て和から定まる残差$R_q(u)$の定義。

### 合計残差$R$と主要不等式$(\star)$ | <!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->・<!--ref:main-inequality#thm-57-1|§{n}.1 定理 {n}.1-->[§57.1 定理 57.1](#thm-57-1)<!--/ref-->
合計残差$R = \sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau) - \#\Phi_a\,s_{\mathrm{main}}$の定義と、片側上界$mR \le f a (\log b)^5$。
:::

<!--ref:main-inequality#thm-57-1|定理 {n}.1-->[定理 57.1](#thm-57-1)<!--/ref-->で得たのは、まだレベル$q_1$の乗数類$\tau \in \Phi_a$と2つの尺度$x, x_1$が絡み合った合計残差$R$に関する上界である。<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の帰着定理（<!--ref:dirichlet-grh#thm-41-3|定理 {n}.3-->[定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->）へ持ち込むには、$R$を「私たちが評価したい単一法$q_0$・小尺度$x$の残差$R_{q_0}(x)$」と「遙かに大きい補助尺度$x_1$の残差$R_{q_0}(x_1), R_1(x_1)$」に過不足なく切り分けなければならない。

### 法付き重み$\lambda_q(\nu)$と残差$R_q(u)$の切り捨て和

本節から先では、$q = 1$と$q = q_0$の2種類の残差が同じ式に同時に登場する。そこで<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->の記号を拡張し、固定した素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$（$K := \mathbb{Q}(\sqrt{-d})$）に対する基本判別式$-d$の二次指標を$\chi_K := \chi_{-d}$と書いたうえで、二つの法を添字で明示して区別する<!--mn:mn-57-2-->。

::: margin mn-57-2 | 法を添えた重み記号の導入 | 二つの法を添字で明示して区別する
<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->では法$q$を固定して$\lambda(n)$と記しましたが、二尺度分解ではレベル$1$の和（全素数冪$\lambda_1(\nu)$）とレベル$q_0$の和（合同類$\nu \equiv 1 \pmod{q_0}$に絞った$\lambda_{q_0}(\nu)$）が同じ展開に並びます。添字$q \in \{1, q_0\}$を明記することで、どの段階の変換で合同条件が入ったかを追跡しやすくします。
:::

すなわち、$q \in \{1, q_0\}$に対して非負の重み

$$
\lambda_q(\nu) := \Lambda(\nu)\bigl(1 - \chi_K(\nu)\bigr)\mathbf{1}_{\nu \equiv 1 \pmod q} \qquad (\nu \in \mathbb{N})
$$

を定め、<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->の$H(s)$（$q$および$d$に依存）における値$c_q := H(1) \in \mathbb{R}$を用いて、任意の実数$u > 0$（<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->では$u \ge 1$としていたが、$0 < u < 1$でも空和を$0$と規約すれば同じ式で定まる）に対し

$$
R_q(u) := \sum_{1 \le \nu \le u} \lambda_q(\nu)\left(\frac{1}{\nu} - \frac{1}{u}\right) - \frac{\log u}{\varphi(q)} - c_q
$$

とする。なお$\varphi(1) = 1$である。

ここで$x \le x_1 \le a$のもとで、任意の$0 < z \le a$（本節で実際に用いるのは$z = x$と$z = x_1$であり、ともに$z \ge 1$）をとる。正の実数部分$(r)_+ := \max(r, 0)$を用いれば、$\nu > z$のときは$\frac{a}{\nu} - \frac{a}{z} < 0$から$(\frac{a}{\nu} - \frac{a}{z})_+ = 0$となり、また端点$\nu = z$でも$\frac{a}{z} - \frac{a}{z} = 0$となって消えるため、和の上限を$a$で打ち切っても値が変わらない。よって

$$
\begin{aligned}
\sum_{1 \le \nu \le a} \lambda_q(\nu)\left(\frac{a}{\nu} - \frac{a}{z}\right)_+
&= a \sum_{1 \le \nu \le z} \lambda_q(\nu)\left(\frac{1}{\nu} - \frac{1}{z}\right) \\
&= a\left(R_q(z) + \frac{\log z}{\varphi(q)} + c_q\right)
\end{aligned}
$$

が成り立つ。これが$s_{\mathrm{fin}}(a, \tau)$の和を$R_1(x_1)$や$R_{q_0}(x) - R_{q_0}(x_1)$へ翻訳する変換式である。

### 有限モデルによる構造の手計算

一般の証明に入る前に、許容データではない小さな有限モデルで記号の動きを手計算しておこう。次の数値をとる：

$$
\begin{aligned}
q_0 &= 3, \quad q_1 = 9, \quad d = 11, \\
\Phi_a &= \{1, 4, 7\}, \quad T = \{2, 8\}, \\
x &= 4, \quad x_1 = a = 12, \quad b = 3.
\end{aligned}
$$

この模型では$\varphi(3) = 2,\ \varphi(9) = 6,\ D_s = \#\Phi_a = 3,\ \#T = 2$であり、$\Phi_- = \{2, 5, 8\}$の部分集合$T$に重み$b = \frac{a}{x} = 3$を、$\Phi_- \setminus T = \{5\}$および残りの$\sigma \bmod 9$に基準重み$\frac{a}{x_1} = 1$を割り当てる（すなわち$-\nu\tau \bmod 9 \in T$のとき重み$\frac{a}{x} = 3$、そうでないとき重み$1$として$\bigl(\frac{a}{\nu} - w(\tau, \nu)\bigr)_+$を足し上げる）。

まず$\chi_K(\nu) = \left(\frac{\nu}{11}\right)$の値を確認しよう。$\bmod\,11$の非零平方剰余は$1^2 \equiv 1,\ 2^2 \equiv 4,\ 3^2 \equiv 9,\ 4^2 \equiv 5,\ 5^2 \equiv 3$の$5$個（$\{1, 3, 4, 5, 9\}$）であるから、$2 \le \nu \le 12$の素数冪$\nu$に対する$\lambda_1(\nu) = \Lambda(\nu)(1 - \chi_{-11}(\nu))$は次のようになる：

- $\nu = 2$：$\chi_{-11}(2) = -1$ゆえ$\lambda_1(2) = 2\log 2$。
- $\nu = 3$：$\chi_{-11}(3) = +1$ゆえ$\lambda_1(3) = 0$。
- $\nu = 4 = 2^2$：$\chi_{-11}(4) = +1$ゆえ$\lambda_1(4) = 0$。
- $\nu = 5$：$\chi_{-11}(5) = +1$ゆえ$\lambda_1(5) = 0$。
- $\nu = 7$：$\chi_{-11}(7) = -1$ゆえ$\lambda_1(7) = 2\log 7$。
- $\nu = 8 = 2^3$：$\chi_{-11}(8) = -1$ゆえ$\lambda_1(8) = 2\log 2$。
- $\nu = 9 = 3^2$：$\chi_{-11}(9) = +1$ゆえ$\lambda_1(9) = 0$。
- $\nu = 11$：分岐素数ゆえ$\chi_{-11}(11) = 0$、したがって$\lambda_1(11) = \log 11$。

ここでとくに$\nu = 7$に注目しよう。$\gcd(7, 9) = 1$かつ$7 \equiv 1 \pmod 3$であるから、$\tau \in \Phi_a = \{1, 4, 7\}$を写像$\tau \mapsto -7\tau \equiv 2\tau \pmod 9$で送ると、像は順に$2, 8, 5$となる。このうち$T = \{2, 8\}$に当たる逆像は$\tau \in \{1, 4\}$のちょうど$\#T = 2$個であり（逆写像$t \mapsto -7^{-1} t \equiv -4t \equiv 5t \pmod 9$で$t = 2 \mapsto 1,\ t = 8 \mapsto 4$）、これらの$\tau$では重みが$3$となるため$(\frac{12}{7} - 3)_+ = 0$に落ちる。残る$\tau = 7$（1個）では基準重み$1$が生き、$\frac{12}{7} - 1 = \frac{5}{7}$に寄与するから、$\nu = 7$の寄与は$\lambda_1(7) \cdot 1 \cdot \frac{5}{7} = \frac{10}{7}\log 7$となる。

他の非零項も同様に計算しよう。$\nu = 2$（$2 \equiv 2 \not\equiv 1 \pmod 3$）では$-2\tau \bmod 9 \in \{7, 1, 4\}$となり1つも$T$に入らないため、全$3$個の$\tau$で$(\frac{12}{2} - 1)_+ = 5$が効き、寄与は$3 \cdot (2\log 2) \cdot 5 = 30\log 2$である。$\nu = 8$（$8 \equiv 2 \not\equiv 1 \pmod 3$）も$-8\tau \equiv \tau \pmod 9 \in \{1, 4, 7\}$が$T$に入らず全$3$個で$(\frac{12}{8} - 1)_+ = \frac{1}{2}$が効くため、寄与は$3 \cdot (2\log 2) \cdot \frac{1}{2} = 3\log 2$となる（$2$冪の合計は$33\log 2$）。最後に$\nu = 11$（$11 \equiv 2 \not\equiv 1 \pmod 3$）も$T$に当たらず全$3$個で$\frac{12}{11} - 1 = \frac{1}{11}$が効くため、寄与は$3 \cdot (\log 11) \cdot \frac{1}{11} = \frac{3}{11}\log 11$である。

非単元$\nu = 3, 9$は$\chi_{-11}(3) = +1$により$\lambda_1(\nu) = 0$で消えているため、これらを合計すると

$$
\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(12, \tau) = 33\log 2 + \frac{10}{7}\log 7 + \frac{3}{11}\log 11
$$

となる（二尺度分解の右辺と実際に一致することは<!--ex:main-inequality#exr-57-2|問題 {n}.2-->[問題 57.2](../exercises/ex57.md#exr-57-2)<!--/ex-->で検算する）。

### シフトの逆像数え上げと非単元での重み消滅

上の模型で見た「$\nu \equiv 1 \pmod{q_0}$のときだけ$T$への逆像が$\#T$個現れること」と「非単元$\gcd(\nu, q_1) > 1$では$\lambda_1(\nu) = 0$となること」を、一般の許容データについて証明しよう。

<a id="lem-57-2"></a>
> **補題 57.2（剰余類のシフト計数と非単元での重み消滅）**
> 固定した$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$）に対する<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->の許容データにおいて、$\Phi_a = \Phi_+ = \{\tau \in (\mathbb{Z}/q_1\mathbb{Z})^\times : \tau \equiv 1 \pmod{q_0}\}$（$D_s := \#\Phi_a$、$f = \varphi(q_1) = D_s\varphi(q_0)$）、$T = \Phi_b \subseteq \Phi_- = \{\sigma \in (\mathbb{Z}/q_1\mathbb{Z})^\times : \sigma \equiv -1 \pmod{q_0}\}$とおく。各$\nu \in \mathbb{N}$に対し集合
>
> $$
> A_\nu := \{\tau \in \Phi_a : -\nu\tau \bmod q_1 \in T\}
> $$
>
> を定めると、次が成り立つ。
>
> 1. $\gcd(\nu, q_1) = 1$かつ$\nu \equiv 1 \pmod{q_0}$ならば$\#A_\nu = \#T$であり、それ以外の場合（$\nu \not\equiv 1 \pmod{q_0}$または$\gcd(\nu, q_1) > 1$）は$\#A_\nu = 0$である。
> 2. $\gcd(\nu, q_1) > 1$を満たすすべての$\nu \in \mathbb{N}$に対して$\lambda_1(\nu) = 0$が成り立つ。とくにすべての$\nu \in \mathbb{N}$について
>
>    $$
>    \lambda_1(\nu)\#A_\nu = \#T\,\lambda_{q_0}(\nu)
>    $$
>
>    が成り立つ。

**証明.**
**(1)**
まず$\gcd(\nu, q_1) > 1$のとき、任意の$\tau \in \Phi_a$に対して$\gcd(-\nu\tau, q_1) \ge \gcd(\nu, q_1) > 1$ゆえ$-\nu\tau \bmod q_1 \notin (\mathbb{Z}/q_1\mathbb{Z})^\times$、とくに$T \subseteq (\mathbb{Z}/q_1\mathbb{Z})^\times$に入らないから$A_\nu = \emptyset$（$\#A_\nu = 0$）である。

次に$\gcd(\nu, q_1) = 1$かつ$\nu \not\equiv 1 \pmod{q_0}$のとき、任意の$\tau \in \Phi_a$は$\tau \equiv 1 \pmod{q_0}$ゆえ$-\nu\tau \equiv -\nu \not\equiv -1 \pmod{q_0}$となり、$\Phi_-$（したがって$T \subseteq \Phi_-$）に属さないため再び$\#A_\nu = 0$である。

残る$\gcd(\nu, q_1) = 1$かつ$\nu \equiv 1 \pmod{q_0}$の場合には、乗算写像$\mu_\nu\colon A_\nu \to T$を$\mu_\nu(\tau) := -\nu\tau \bmod q_1$と定めると、$\nu$は$\bmod\,q_1$の単元$\nu^{-1} \in (\mathbb{Z}/q_1\mathbb{Z})^\times$をもつ。任意の$t \in T \subseteq \Phi_-$に対して$\tau_t := -\nu^{-1} t \bmod q_1 \in (\mathbb{Z}/q_1\mathbb{Z})^\times$とおけば、$q_0 \mid q_1$より$\nu^{-1} \equiv 1 \pmod{q_0}$かつ$t \equiv -1 \pmod{q_0}$であるから$\tau_t \equiv -1 \cdot (-1) \equiv 1 \pmod{q_0}$、すなわち$\tau_t \in \Phi_a$であり、$-\nu\tau_t \equiv t \pmod{q_1} \in T$より$\tau_t \in A_\nu$が成り立つ。この$t \mapsto -\nu^{-1} t \bmod q_1$が$\mu_\nu$の逆写像を与えるため$\mu_\nu$は全単射であり、$\#A_\nu = \#T$である。

**(2)**
$\gcd(\nu, q_1) > 1$とする。$\nu$が素数冪でなければ$\Lambda(\nu) = 0$より直ちに$\lambda_1(\nu) = 0$である。よって$\nu = p^k$（$p \in \mathcal{P},\ k \in \mathbb{N}$）かつ$p \mid q_1$の場合に限って考えればよい。

許容データの円分塔構成（<!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->）では$q_1$の素因子集合は$q_0$のそれと一致する（$\operatorname{rad}(q_1) = \operatorname{rad}(q_0)$）ため、$p \mid q_0$である。ここで$18480 \mid q_0$（とくに$16 \mid q_0$）および$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$を用いる：

- **$p = 2$のとき**：$16 \mid q_0$より$8 \mid \frac{q_0}{2}$であるから$d \equiv -1 \equiv 7 \pmod 8$となり、<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->（第2補充法則）より$\chi_K(2) = \left(\frac{2}{d}\right) = 1$である。
- **$p$が奇素数のとき**：$2 \mid q_0$かつ$p \mid q_0$より$2p \mid q_0$、すなわち$p \mid \frac{q_0}{2}$であるから、$d \equiv -1 \pmod p$すなわち$-d \equiv 1 \pmod p$となる。とくに$p \ne d$であり、<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->（相互法則）より
  $$
  \chi_K(p) = \left(\frac{p}{d}\right) = \left(\frac{-d}{p}\right) = \left(\frac{1}{p}\right) = 1
  $$
  を得る。

いずれの場合も$\chi_K(p) = 1$であるから、完全乗法性によりすべての$k \ge 1$で$\chi_K(p^k) = 1$、ゆえに$\lambda_1(p^k) = (\log p)(1 - 1) = 0$となる。したがって(1)の非単元の場合は$\lambda_1(\nu)\#A_\nu = 0 = \#T\,\lambda_{q_0}(\nu)$であり、単元$\gcd(\nu, q_1) = 1$の場合には(1)より$\#A_\nu = \#T\,\mathbf{1}_{\nu \equiv 1 \pmod{q_0}}$であるから、すべての$\nu \in \mathbb{N}$で$\lambda_1(\nu)\#A_\nu = \#T\,\lambda_{q_0}(\nu)$が成り立つ。$\blacksquare$

### 二尺度分解公式と単一残差$R_{q_0}(x)$の上界

補題 57.2 の2つの式により、合計残差$R$は$R_{q_0}(x)$、$R_{q_0}(x_1)$、$R_1(x_1)$の3項へ厳密に分解され、定数$c_{q_0}, c_1$の振る舞いまで見通すことができる。これは[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.Data.totalRemainder_eq`および`New.Data.primeRemainder_le`に対応する定理である。

<a id="thm-57-2"></a>
> **定理 57.2（合計残差$R$の二尺度分解と単一残差$R_{q_0}(x)$の上界）**
> 固定した$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$）と$0 < \varepsilon < \frac{1}{100}$に対し、<!--ref:main-inequality#thm-57-1|定理 {n}.1-->[定理 57.1](#thm-57-1)<!--/ref-->の閾値$X_0' \in \mathbb{N}$以上のすべての自然数$x \ge X_0'$に対する許容データについて、次が成り立つ。
>
> 1. **合計残差$R$の二尺度分解**：
>
>    $$
>    R = a\bigl\{\#T\bigl(R_{q_0}(x) - R_{q_0}(x_1)\bigr) + D_s R_1(x_1)\bigr\}.
>    \tag{57.2}
>    $$
>
> 2. **単一残差$R_{q_0}(x)$の上界**：
>
>    $$
>    R_{q_0}(x) \le \frac{\varphi(q_0)(\log b)^6}{m} + \lvert R_{q_0}(x_1)\rvert + (\log b)\lvert R_1(x_1)\rvert.
>    \tag{57.3}
>    $$

**証明.**
**(1)**
まず$\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau)$を計算する。<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->では、各$\tau \in \Phi_a$と$\nu \in \mathbb{N}$に対し、$\sigma := -\nu\tau \bmod q_1 \in T$ならば$\kappa(\sigma) = b = \frac{a}{x}$、そうでなければ基準値$\frac{a}{x_1}$を用いて切り捨て和をとる（すなわち$s_{\mathrm{fin}}(a, \tau)$の和を$\nu \le a$でとると、重みは$\tau \in A_\nu$のとき$\frac{a}{x}$、$\tau \in \Phi_a \setminus A_\nu$のとき$\frac{a}{x_1}$であり、非単元$\gcd(\nu, q_1) > 1$の項は補題 57.2 (2)の$\lambda_1(\nu) = 0$により消える）。

そこで各$\nu \in \{1, \dots, a\}$について、全$\tau \in \Phi_a$をいったん基準重み$\frac{a}{x_1}$で足したうえで、$-\nu\tau \bmod q_1 \in T$に当たった$\tau \in A_\nu$の分だけ基準重みの寄与を引き、本来の重み$\frac{a}{x}$の寄与を足し直す：

$$
\begin{aligned}
\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau)
&= \sum_{1 \le \nu \le a} \lambda_1(\nu)\left\{ D_s\left(\frac{a}{\nu} - \frac{a}{x_1}\right)_+ + \#A_\nu\left(\left(\frac{a}{\nu} - \frac{a}{x}\right)_+ - \left(\frac{a}{\nu} - \frac{a}{x_1}\right)_+\right)\right\} \\
&= D_s \sum_{1 \le \nu \le a} \lambda_1(\nu)\left(\frac{a}{\nu} - \frac{a}{x_1}\right)_+ \\
&\quad + \#T \sum_{1 \le \nu \le a} \lambda_{q_0}(\nu)\left(\frac{a}{\nu} - \frac{a}{x}\right)_+
- \#T \sum_{1 \le \nu \le a} \lambda_{q_0}(\nu)\left(\frac{a}{\nu} - \frac{a}{x_1}\right)_+.
\end{aligned}
$$

第2の等号では補題 57.2 (2)の等式$\lambda_1(\nu)\#A_\nu = \#T\,\lambda_{q_0}(\nu)$を用いた。これに$z = x$および$z = x_1$（許容データでは$1 \le x \le x_1 \le a$）における先の切り捨て和の変換式を代入すると、定数$c_{q_0}$が$\#T(c_{q_0} - c_{q_0}) = 0$と相殺して、

$$
\begin{aligned}
\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau)
&= a D_s(R_1(x_1) + \log x_1 + c_1) \\
&\quad + a\#T\left(R_{q_0}(x) - R_{q_0}(x_1) + \frac{\log x - \log x_1}{\varphi(q_0)}\right)
\end{aligned}
$$

が得られる。

一方、基準の主要項$s_{\mathrm{main}}$（<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->）は、$(\mathbb{Z}/q_1\mathbb{Z})^\times$上の重み$\kappa(\sigma)$（$\sigma \in T$で$\frac{a}{x}$、$\sigma \in (\mathbb{Z}/q_1\mathbb{Z})^\times \setminus T$で$\frac{a}{x_1}$）に対する$a(\log\frac{a}{\kappa(\sigma)} + c_1)$の平均であり、$\#(\mathbb{Z}/q_1\mathbb{Z})^\times = \varphi(q_1) = f = D_s\varphi(q_0)$と$\#\Phi_a = D_s$より、

$$
\begin{aligned}
\#\Phi_a\,s_{\mathrm{main}}
&= D_s \cdot \frac{a}{f}\Bigl\{\#T(\log x + c_1) + (f - \#T)(\log x_1 + c_1)\Bigr\} \\
&= \frac{a}{\varphi(q_0)}\Bigl\{D_s\varphi(q_0)(\log x_1 + c_1) + \#T(\log x - \log x_1)\Bigr\} \\
&= a\left\{D_s(\log x_1 + c_1) + \frac{\#T}{\varphi(q_0)}(\log x - \log x_1)\right\}
\end{aligned}
$$

となる。$\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau)$から$\#\Phi_a\,s_{\mathrm{main}}$を引くと、$\log x_1$、$\log x$、および$c_1$の項がすべて相殺して式(57.2)を得る。

**(2)**
<!--ref:main-inequality#thm-57-1|定理 {n}.1-->[定理 57.1](#thm-57-1)<!--/ref-->の式(57.1)と式(57.2)を結び、$a > 0,\ m > 0$で割ると、

$$
\#T\bigl(R_{q_0}(x) - R_{q_0}(x_1)\bigr) + D_s R_1(x_1) \le \frac{f(\log b)^5}{m}
$$

となる。許容データ（<!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->）は$\#T\log b \ge D_s > 0$（とくに$\#T > 0$かつ$\frac{D_s}{\#T} \le \log b$）を満たすため、正数$\#T$で両辺を割り、$f = D_s\varphi(q_0)$と$\frac{D_s}{\#T} \le \log b$を用いれば、

$$
\begin{aligned}
R_{q_0}(x)
&\le \frac{D_s\varphi(q_0)(\log b)^5}{\#T\,m} + R_{q_0}(x_1) - \frac{D_s}{\#T}R_1(x_1) \\
&\le \frac{\varphi(q_0)(\log b)^6}{m} + \lvert R_{q_0}(x_1)\rvert + (\log b)\lvert R_1(x_1)\rvert
\end{aligned}
$$

が得られ、式(57.3)が証明された。$\blacksquare$

式(57.3)の右辺を眺めてみよう。第1項は$m \ge \sqrt{x}$と$\log b \le 2x^\varepsilon$によって$O(x^{-1/2 + 6\varepsilon})$へと急速に減衰する。これに対し、残る2つの項$\lvert R_{q_0}(x_1)\rvert$と$\lvert R_1(x_1)\rvert$には絶対値が付いている。なぜ許容データの構成であえて$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$という$x$よりはるかに巨大な第2尺度を選んだのか。その答えが、次節で無条件の素数定理誤差評価を使ってこの2項を$x^{-2}$以下へ押し潰す段階に現れる。

---

<a id="sec-57-3"></a>
## §57.3 大きな尺度での無条件評価と実数への補間移行

::: prereq
### 無条件の素数定理と対数減衰 | <!--ref:pnt#thm-25-2|第{n}章 定理 {n}.2-->[第25章 定理 25.2](./ch25-pnt-and-classical-wall.md#thm-25-2)<!--/ref-->
古典的無零点領域から無条件に従う$\psi(x) = x + O\bigl(x\exp(-c_1\sqrt{\log x})\bigr)$型の対数任意冪より速い誤差評価。

### 二次ひねり残差$R_q(u)$の定義 | <!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->
$u \ge 1$における残差$R_q(u)$と重み$\lambda_q(\nu)$の定義。

### 単一残差$R_{q_0}(x)$の二尺度上界 | <!--ref:main-inequality#thm-57-2|§{n}.2 定理 {n}.2-->[§57.2 定理 57.2](#thm-57-2)<!--/ref-->
許容データの自然数$x \ge X_0$に対する上界$R_{q_0}(x) \le \frac{\varphi(q_0)(\log b)^6}{m} + \lvert R_{q_0}(x_1)\rvert + (\log b)\lvert R_1(x_1)\rvert$。
:::

ここで循環論法を避けるための境界線をはっきりと引いておく必要がある。私たちの最終目標は$R_{q_0}(u)$の冪型の片側上界$u^{\beta - 1}$（$\beta < 1$）からGRHを導くことであるから、補助尺度の誤差項$\lvert R_{q_0}(x_1)\rvert$や$\lvert R_1(x_1)\rvert$を抑える際にGRHや任意の冪減衰を仮定してはならない。

使えるのは、GRHを一切仮定しない無条件の素数定理型の誤差評価だけである。サーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）では、**定理`New.eventually_abs_primeRemainder_le`**として、奇素数$d$、$\gcd(q, d) = 1$なる固定法$q \in \mathbb{N}$、および任意の自然数$B \in \mathbb{N}$に対し、$q, d, B$に依存する閾値以上の十分大きなすべての実数$u$で

$$
\lvert R_q(u)\rvert \le \frac{1}{(\log u)^B}
$$

が成り立つことを、変換へのタウバー型定理（無条件に$\operatorname{Re}(s) \ge 1$上で$L$関数が非零であることのみに基づく議論、<!--ref:pnt#thm-25-2|第{n}章 定理 {n}.2-->[第25章 定理 25.2](./ch25-pnt-and-classical-wall.md#thm-25-2)<!--/ref-->と同水準の古典的評価）から証明している。本書ではこの無条件の対数任意冪評価を証明せずに用いる。

### なぜ対数の任意冪だけで$x^{-2}$が得られるのか

対数の任意冪$(\log u)^{-B}$は、$u$そのものの冪に比べれば遥かに弱い減衰にすぎない（<!--ex:main-inequality#exr-57-3|問題 {n}.3-->[問題 57.3](../exercises/ex57.md#exr-57-3)<!--/ex--> (1)で確かめる通り、もし$x_1 = x^A$のように多項式尺度を選んでいたなら、$(\log x_1)^{-B} = (A\log x)^{-B}$は決して$x^{-1/2 + 6\varepsilon}$に勝てない）。ところが、第2尺度が準指数関数$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$であれば、対数$\log x_1$が$x$の正の冪$x^{\varepsilon/12}$以上になるため、$B \ge 24/\varepsilon$という十分大きな自然数$B$を1つ選んで`New.eventually_abs_primeRemainder_le`を適用するだけで、$x^{-2}$という十分な冪減衰が手に入る。この計算を命題として正確に書き下そう（[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.eventually_primeRemainder_natCast_le`に対応する）。

<a id="prop-57-1"></a>
> **命題 57.1（十分大きな自然数$x$における残差$R_{q_0}(x)$の冪上界）**
> $18480 \mid q_0$なる正整数$q_0$、素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$、および$0 < \varepsilon < \frac{1}{100}$を固定する。このとき、`New.eventually_abs_primeRemainder_le`を用いると、$(q_0, d, \varepsilon)$に依存する閾値$X_1 = X_1(q_0, d, \varepsilon) \in \mathbb{N}$が存在して、すべての自然数$x \ge X_1$に対して
>
> $$
> R_{q_0}(x) \le \bigl(64\varphi(q_0) + 3\bigr)x^{-1/2 + 6\varepsilon}
> \tag{57.4}
> $$
>
> が成り立つ。

**証明.**
まず床関数を含む$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$の下界を精密に確認する。$x \ge 2^{12/\varepsilon}$のとき$x^{\varepsilon/12} \ge 2$であるから、$x^{\varepsilon/6} = (x^{\varepsilon/12})^2 \ge 2x^{\varepsilon/12} \ge 4 > 2\log 2$、よって$\exp(x^{\varepsilon/6}) \ge 2$および$\frac{1}{2}x^{\varepsilon/6} \ge x^{\varepsilon/12}$が成り立つ。任意の実数$t \ge 1$に対し$\lfloor t\rfloor > t - 1 \ge \frac{t}{2}$であるから、$x \ge 2^{12/\varepsilon}$では

$$
\begin{aligned}
x_1 = \bigl\lfloor\exp(x^{\varepsilon/6})\bigr\rfloor
&\ge \frac{1}{2}\exp(x^{\varepsilon/6}) \\
&= \exp(x^{\varepsilon/6} - \log 2) \\
&\ge \exp\!\left(\frac{1}{2}x^{\varepsilon/6}\right) \\
&\ge \exp(x^{\varepsilon/12})
\end{aligned}
$$

が成り立つ。両辺の自然対数をとれば$\log x_1 \ge x^{\varepsilon/12} \ge 2$を得る。

ここで自然数$B := \lceil 24/\varepsilon\rceil \in \mathbb{N}$とおく（$B \ge 24/\varepsilon > 0$）。固定した$q_0, d$（$\gcd(q_0, d) = \gcd(1, d) = 1$かつ$d$は奇素数）とこの$B$に対して`New.eventually_abs_primeRemainder_le`を$q = q_0$および$q = 1$へ適用すると、閾値$U_0 = U_0(q_0, d, \varepsilon) \ge 2$が存在して、$u \ge U_0$を満たすすべての実数$u$で$\lvert R_{q_0}(u)\rvert \le (\log u)^{-B}$および$\lvert R_1(u)\rvert \le (\log u)^{-B}$が成り立つ。

そこで$X_1 \in \mathbb{N}$を、<!--ref:main-inequality#thm-57-2|定理 {n}.2-->[定理 57.2](#thm-57-2)<!--/ref-->の閾値$X_0'$以上、$2^{12/\varepsilon}$以上、かつ$x \ge X_1 \implies x_1 \ge U_0$（これは$x_1 \ge \exp(x^{\varepsilon/12}) \to \infty$ゆえ有限の閾値で実現する）を満たすように選ぶ。すると$x \ge X_1$なるすべての自然数$x$に対して、

$$
\begin{aligned}
\lvert R_{q_0}(x_1)\rvert &\le (\log x_1)^{-B} \le (x^{\varepsilon/12})^{-24/\varepsilon} = x^{-2}, \\
\lvert R_1(x_1)\rvert &\le (\log x_1)^{-B} \le x^{-2}
\end{aligned}
$$

が成り立つ。

他方、許容データの尺度条件$m \ge \sqrt{x} = x^{1/2}$および$\log b \le 2x^\varepsilon$を式(57.3)に代入し、$x \ge 1$より$x^{-2} \le x^{-1/2 + 6\varepsilon}$かつ$x^{\varepsilon - 2} \le x^{-1/2 + 6\varepsilon}$であることに注意すると、すべての自然数$x \ge X_1$に対し

$$
\begin{aligned}
R_{q_0}(x)
&\le \frac{\varphi(q_0)(2x^\varepsilon)^6}{x^{1/2}} + x^{-2} + (2x^\varepsilon)x^{-2} \\
&= 64\varphi(q_0)x^{-1/2 + 6\varepsilon} + x^{-2} + 2x^{\varepsilon - 2} \\
&\le \bigl(64\varphi(q_0) + 3\bigr)x^{-1/2 + 6\varepsilon}
\end{aligned}
$$

が得られ、式(57.4)が証明された。$\blacksquare$

### 離散点から実数点への直接補間

ここで一歩立ち止まり、命題 57.1 で証明したことと<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の帰着定理が要求している条件との間の隙間を確かめよう。同章の<!--ref:dirichlet-grh#thm-41-3|定理 {n}.3-->[定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->は、**十分大きなすべての実数$u \ge X_d$**について$R_{q_0}(u) \le u^{\beta - 1}$が成り立つことを要求している。これに対し命題 57.1 が与えたのは、**自然数$x \in \mathbb{N}$**に限った上界である。

しかも注意すべき点として、許容データ（<!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->）は自然数のパラメータ$x \in \mathbb{N}$に対して構成されているため、離散の構成へ実数を直接代入しない<!--mn:mn-57-3-->ことが重要になる。その代わり、任意の実数$u \ge 2$のすぐ左隣にある自然数$x := \lfloor u\rfloor$との差$R_{q_0}(u) - R_{q_0}(x)$を初等計算だけで直接抑えてしまえばよい。

::: margin mn-57-3 | 離散パラメータと連続変数の分離 | 離散の構成へ実数を直接代入しない
テータリフト鎖の許容データでは$a = xb$や合同類・素数選択が整数変数に依拠しています。そのため実数$u$をそのまま許容データへ放り込むことはせず、まず整数$x = \lfloor u\rfloor$で命題 57.1 を適用したうえで、$u$と$x$の差を$R_{q_0}$の定義式から直接補間します。
:::

小さな数値例で補間差の中身を覗いておこう。$u = 4.5$とおけば$x = \lfloor 4.5\rfloor = 4$である。和$\sum_{1 \le \nu \le u} \lambda_{q_0}(\nu)(\frac{1}{\nu} - \frac{1}{u})$と$\sum_{1 \le \nu \le x} \lambda_{q_0}(\nu)(\frac{1}{\nu} - \frac{1}{x})$を比べると、$4 < \nu \le 4.5$を満たす整数$\nu$は存在しないので、2つの和はまったく同じ添字範囲$1 \le \nu \le 4$を走る。またもし$u = 5$のような整数端点を比べても、$u = x$ゆえ差は完全に$0$になる。つまり端で増える項は常に$0$であり、変わるのは各係数の$\frac{1}{x} - \frac{1}{u}$と負の符号をもつ対数差$-\frac{\log(u/x)}{\varphi(q_0)}$だけである。この事実は素数定理すら不要の初等的不等式として次のように証明できる。

<a id="lem-57-3"></a>
> **補題 57.3（自然数点から実数点への直接補間評価）**
> 奇素数$d$と$\gcd(q_0, d) = 1$なる正整数$q_0 \in \mathbb{N}$をとる。任意の実数$u \ge 2$に対して$x := \lfloor u\rfloor \in \mathbb{N}$とおくと、$x \ge 2$および$x \ge \frac{u}{2}$が成り立ち、さらに
>
> $$
> R_{q_0}(u) - R_{q_0}(x) = \left(\frac{1}{x} - \frac{1}{u}\right)\sum_{1 \le \nu \le x} \lambda_{q_0}(\nu) - \frac{\log(u/x)}{\varphi(q_0)} \le \frac{2\log x}{x}
> $$
>
> が成り立つ。

**証明.**
$u \ge 2$より$x = \lfloor u\rfloor \ge 2$である。また$u < x + 1 \le 2x$より$x \ge \frac{u}{2}$を得る。さらに整数$\nu \in \mathbb{N}$について$\nu \le u \iff \nu \le \lfloor u\rfloor = x$であるため、$R_{q_0}(u)$の和と$R_{q_0}(x)$の和は完全に同じ有限集合$\{1, \dots, x\}$を走り、端点で新たな項が増えることはない（仮に整数$u = x$を考えても差は$0$である）。

したがって定義式を辺々引くと定数$c_{q_0}$が消え、

$$
R_{q_0}(u) - R_{q_0}(x) = \left(\frac{1}{x} - \frac{1}{u}\right)\sum_{1 \le \nu \le x} \lambda_{q_0}(\nu) - \frac{\log(u/x)}{\varphi(q_0)}
$$

という等式が成り立つ。ここで$x \le u < x + 1$から$u/x \ge 1$ゆえ$\log(u/x) \ge 0$、すなわち$-\frac{\log(u/x)}{\varphi(q_0)} \le 0$である。また$0 \le u - x < 1$と$u \ge x$から

$$
0 \le \frac{1}{x} - \frac{1}{u} = \frac{u - x}{xu} \le \frac{1}{x^2}
$$

が成り立つ。和の各項については、$\Lambda(\nu) \le \log\nu \le \log x$かつ$0 \le 1 - \chi_{-d}(\nu) \le 2$、$\mathbf{1}_{\nu \equiv 1 \pmod{q_0}} \le 1$ゆえ$\lambda_{q_0}(\nu) \le 2\log x$である（さらに$\nu = 1$では$\Lambda(1) = 0$だが、安全に$x$個すべての項に$2\log x$を当てても$0 \le \sum_{1 \le \nu \le x} \lambda_{q_0}(\nu) \le 2x\log x$となる）。以上を合わせると、

$$
R_{q_0}(u) - R_{q_0}(x) \le \frac{1}{x^2}(2x\log x) = \frac{2\log x}{x}
$$

が得られ、補題が証明された。$\blacksquare$

### 定数$1$を伴う実数上の片側上界

命題 57.1 と補題 57.3 を合わせ、さらに十分大きな$u$の余力で前置定数を$1$に吸収すれば、<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の帰着定理が要求する実数$u$上の片側上界がそのまま得られる（[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.eventually_primeRemainder_le_rpow`に対応する定理である）。

<a id="thm-57-3"></a>
> **定理 57.3（十分大きなすべての実数$u$における残差$R_{q_0}(u)$の片側上界）**
> $18480 \mid q_0$なる正整数$q_0 \in \mathbb{N}$、$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$を満たす素数$d \in \mathcal{P}$、および実数$\beta \in (\frac{1}{2}, 1)$を任意に固定する。このとき、`New.eventually_abs_primeRemainder_le`と定理A・B・C・許容データ存在を用いると、$(q_0, d, \beta)$に依存する閾値$X_d = X_d(q_0, d, \beta) \ge 1$が存在して、すべての実数$u \ge X_d$に対して
>
> $$
> R_{q_0}(u) \le u^{\beta - 1}
> \tag{57.5}
> $$
>
> が成り立つ。

**証明.**
$\beta \in (\frac{1}{2}, 1)$が与えられているので、$\beta - \frac{1}{2} > 0$である。そこで正の実数$\varepsilon$を

$$
\varepsilon := \frac{1}{2}\min\!\left(\frac{1}{100},\ \frac{\beta - \frac{1}{2}}{6}\right)
$$

と選んで固定する。すると$0 < \varepsilon < \frac{1}{100}$かつ$6\varepsilon < \beta - \frac{1}{2}$が成り立つ。そこで指数$t := -\frac{1}{2} + 6\varepsilon$とおけば、

$$
-1 < -\frac{1}{2} < t < \beta - 1 < 0
$$

である（とくに$t \in (-1, 0)$かつ$\beta - 1 - t > 0$）。

この$(q_0, d, \varepsilon)$に対して命題 57.1 を適用し、閾値$X_1 = X_1(q_0, d, \varepsilon) \in \mathbb{N}$（$X_1 \ge 2$ととっておく）をとる。実数$u \ge X_1$を任意にとり、$x := \lfloor u\rfloor \in \mathbb{N}$とおくと$x \ge X_1 \ge 2$かつ$x \ge \frac{u}{2}$が成り立つ。$t < 0$かつ$-t < 1$であるから、

$$
x^t \le \left(\frac{u}{2}\right)^t = 2^{-t} u^t \le 2 u^t
$$

である。また$u \ge x$より$\log x \le \log u$、かつ$\frac{1}{x} \le \frac{2}{u}$である。

したがって、命題 57.1 の式(57.4)と補題 57.3 の補間不等式を組み合わせると、すべての実数$u \ge X_1$に対して

$$
\begin{aligned}
R_{q_0}(u)
&= R_{q_0}(x) + \bigl(R_{q_0}(u) - R_{q_0}(x)\bigr) \\
&\le \bigl(64\varphi(q_0) + 3\bigr)x^t + \frac{2\log x}{x} \\
&\le \bigl(128\varphi(q_0) + 6\bigr)u^t + \frac{4\log u}{u}
\end{aligned}
$$

が成り立つ。ここで$t > -1$ゆえ$\delta_1 := t + 1 > 0$とおくと、任意の$u \ge 1$に対し$v := u^{\delta_1} \ge 1$へ基本不等式$\log v \le v$を適用して$\log u \le \frac{1}{\delta_1} u^{\delta_1} = \frac{1}{\delta_1} u^{t + 1}$を得るため、$\frac{4\log u}{u} \le \frac{4}{t + 1} u^t$が成り立つ。そこで定数$K := 128\varphi(q_0) + 6 + \frac{4}{t + 1} > 0$および$\delta_0 := \beta - 1 - t > 0$とおけば、すべての$u \ge X_1$で

$$
R_{q_0}(u) \le K u^t = K u^{t - (\beta - 1)} \cdot u^{\beta - 1} = K u^{-\delta_0} u^{\beta - 1}
$$

と抑えられる。最後に$X_d := \max(X_1,\ K^{1/\delta_0}) \ge 1$と定めれば、すべての実数$u \ge X_d$に対して$K u^{-\delta_0} \le 1$となり、式(57.5)の$R_{q_0}(u) \le u^{\beta - 1}$が証明された。$\blacksquare$

閾値$X_d$が$q_0, d, \beta$のすべてに依存し得ることは、次節で適用する<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の帰着定理（<!--ref:dirichlet-grh#thm-41-3|定理 {n}.3-->[定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->および<!--ref:dirichlet-grh#cor-41-1|系 {n}.1-->[系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->）の仮定と完全に一致している。

---

<a id="sec-57-4"></a>
## §57.4 ディリクレ$L$関数のGRHとリーマン予想の帰着完結

::: prereq
### リーマンゼータ関数の非自明零点とリーマン予想 | <!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->
$\zeta(s)$の非自明零点がすべて$\operatorname{Re}(\rho) = \frac{1}{2}$を満たすというリーマン予想の定式化。

### ディリクレ$L$関数の零点配置とGRHの同値条件 | <!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-1|定理 {n}.1-->[定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->
任意の指標と誘導元の原始指標の零点関係、関数等式と共役対称性、および全$\beta \in (\frac{1}{2}, 1)$の$\operatorname{Re}(s) > \beta$無零点性との同値。

### 二次ひねり族の同時非消滅と片側帰着 | <!--ref:dirichlet-grh#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-3|定理 {n}.3-->[定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->
良い素数$d$を選ぶ同時非消滅定理と、実数上の片側上界から$\operatorname{Re}(s) > \beta$の無零点性を導く帰着定理。

### 補助法への帰着と実数上の片側上界 | <!--ref:dirichlet-grh#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->・<!--ref:main-inequality#thm-57-3|§{n}.3 定理 {n}.3-->[§57.3 定理 57.3](#thm-57-3)<!--/ref-->
$q_0 = 18480 q'$、$d_0 = q_0/2 - 1$への適用と、各素数$d \equiv d_0 \pmod{q_0}$ごとの実数上の片側上界$R_{q_0}(u) \le u^{\beta - 1}$。
:::

いよいよ第V部（<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）で準備した帰着機構と、前節の<!--ref:main-inequality#thm-57-3|定理 {n}.3-->[定理 57.3](#thm-57-3)<!--/ref-->を接続する地点へ到達した。本節では、まず具体的な法$q' = 2$や$q' = 1$の手計算を通じて章冒頭に掲げた「なぜ片側だけでよいのか」「なぜ法$18480$が関わるのか」「なぜ$1$個の素数$d$では足りないのか」という疑問にすべて答えを与えたうえで、ディリクレGRHとリーマン予想への帰着を完結させる。

### なぜ基準類$d_0 = q_0/2 - 1$に属する「すべての素数$d$」が必要なのか

任意の対象法$q' \in \mathbb{N}$に対し、<!--ref:dirichlet-grh#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->では

$$
q_0 := 18480 q', \qquad d_0 := \frac{q_0}{2} - 1 = 9240 q' - 1
$$

とおく。$18480 = 16 \times 1155 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$であるから$18480 \mid q_0$（とくに$8 \mid q_0$）が成り立ち、$d_0 \equiv 7 \pmod 8$かつ$q_0 - 2d_0 = 2$ゆえ$\gcd(d_0, q_0) = 1$である。

ここで注意すべきなのは、$d_0$という数そのものは素数とは限らず、また仮に素数であっても固定した$1$個の素数$d$だけでは足りないという事実である。たとえば$q' = 2$をとると$q_0 = 36960$、$d_0 = 18479$となるが、$18479$を割り切ってみると

$$
18479 = 17 \times 1087
$$

と合成数になる。それでも同じ剰余類$d \equiv 18479 \pmod{36960}$には、たとえば$18479 + 36960 = 55439$（最小素因子の候補$\le \sqrt{55439} < 236$で割り切れない素数）をはじめ無限に多くの素数が含まれている。

さらに$q' = 1$の場合には$q_0 = 18480$、$d_0 = 9239$自身が素数であるが、それでも$d = 9239$ただ$1$つに固定した評価だけでは不十分である。なぜなら、<!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->で任意の高さの零点候補$\rho$（$\lvert\operatorname{Im}(\rho)\rvert = H_0$）を排除するには、二次ひねり族の同時非消滅定理（<!--ref:dirichlet-grh#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->）によって高さ$H_0$ごとに良い素数$d \equiv d_0 \pmod{q_0}$を選び直すからである。<!--ref:main-inequality#thm-57-3|定理 {n}.3-->[定理 57.3](#thm-57-3)<!--/ref-->を「$d \equiv d_0 \pmod{q_0}$を満たす**各素数$d$ごと**」に証明したのは、まさにこの要求に過不足なく応えるためであった。

### 片側評価・法$18480$・主指標と$\zeta(s)$の仕組み

章の冒頭で立てた残りの問いにも、これまでの証明を辿って答えを明確にしておこう。

第1に、**なぜ絶対値や下界ではなく上からの片側評価$R_{q_0}(u) \le u^{\beta - 1}$だけでよいのか**。<!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->で見たランダウの正値性論法（<!--ref:landau-positivity#thm-35-1|第{n}章 定理 {n}.1-->[第35章 定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref-->）では、$A(u) := u\bigl(u^{\beta - 1} - R_{q_0}(u)\bigr)$が$u \ge X_d$で非負でありさえすれば、そのメリン変換$M_A(s) = \frac{1}{s - \beta} - I_{q_0}(s)$は収束軸$\sigma_c$へ右から近づいたとき$-\infty$へ発散できない。

もし仮に下界$R_{q_0}(u) \ge -u^{\beta - 1}$しか得られていなかったなら（<!--ex:main-inequality#exr-57-4|問題 {n}.4-->[問題 57.4](../exercises/ex57.md#exr-57-4)<!--/ex--> (2)）、符号が逆転して発散方向が$+\infty$になり矛盾が起きないため、実極を排除できない。定理 57.1 で$h_{\mathrm{main}} \ge 0$と$n \le d_T$から得られた片側上界$mR \le 128\mathcal{E}$の向きは、まさにランダウ論法が必要とする向きと一致していたのである。

第2に、**なぜ$\zeta(s)$を調べるのにも補助法$18480 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$が関わるのか**。<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->以降で構成した連鎖テータリフトの幾何学と非干渉条件は、$18480 \mid q_0$という素因子と$2$-進条件を基盤としており、それによって補助データの存在や補題 57.2 (2)の非単元消滅が保たれている。

任意の対象法$q' \in \mathbb{N}$は$q_0 = 18480 q'$を割り切るから、法$q'$の任意の指標$\chi \bmod q'$は法$q_0$の指標$\psi(n) = \chi_{0, q_0}(n)\chi(n)$へ誘導でき、同じ導手$f$と原始指標$\chi^*$を共有する。誘導によって掛けられる有限オイラー因子$\prod_{p \mid q_0,\, p \nmid f}(1 - \chi^*(p)p^{-s})$の零点はすべて$\lvert p^{-s}\rvert = 1$すなわち虚軸$\operatorname{Re}(s) = 0$上にあるため、$\operatorname{Re}(s) > 0\ (s \ne 1)$の零点を一切隠さない（<!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (3)）。

第3に、**$q' = 1$における主指標$L(s, \chi_{0, 18480})$と$\zeta(s)$の違いは何か**。$q' = 1$では対象となる関数は$L(s, \chi_{0, 1}) = \zeta(s)$であるが、補助法$q_0 = 18480$（基準類$d_0 = 9239$）のもとで直接零点が排除されるのは、次の有限個の素数因子を落とした主指標<!--mn:mn-57-4-->の$L$関数である。

::: margin mn-57-4 | 補助法の主指標とゼータ関数の違い | 有限個の素数因子を落とした主指標
法$18480$の主指標$\chi_{0, 18480}$は$2, 3, 5, 7, 11$のいずれかで割り切れる整数で$0$になるため、$L(s, \chi_{0, 18480})$は$\zeta(s)$に$5$つの有限オイラー因子$(1 - p^{-s})$を掛けた関数になります。$s = 1$の極の留数は$1$から$\frac{16}{77}$へ変わりますが、$0 < \operatorname{Re}(s) < 1$内の零点集合は$\zeta(s)$と完全に一致します。
:::

すなわち、

$$
L(s, \chi_{0, 18480}) = \zeta(s)\prod_{p \in \{2, 3, 5, 7, 11\}} (1 - p^{-s})
$$

であり、$s = 1$では$\zeta(s)$の単純極（留数$1$）も$L(s, \chi_{0, 18480})$の単純極（留数$\frac{\varphi(18480)}{18480} = \frac{16}{77}$）も零点ではなく、<!--ref:dirichlet-grh#lem-41-1|第{n}章 補題 {n}.1-->[第41章 補題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#lem-41-1)<!--/ref--> (2)により$L^*$側で正則補完されたうえで$I_{q_0}(1)$が除去可能特異点となる。他方、$s = 0$や虚軸$\operatorname{Re}(s) = 0$上に生じる追加零点はすべて臨界帯$0 < \operatorname{Re}(s) < 1$の外側にあるため、$\operatorname{Re}(s) > \beta$における$L(s, \chi_{0, 18480})$の無零点性はそのまま$\zeta(s)$の無零点性を与える。

第4に、**なぜ$\operatorname{Re}(s) > \frac{1}{2}$だけの無零点性から臨界線$\operatorname{Re}(\rho) = \frac{1}{2}$が従うのか**。すべての$\beta \in (\frac{1}{2}, 1)$で$\operatorname{Re}(s) > \beta\ (s \ne 1)$に零点がなければ$\operatorname{Re}(s) > \frac{1}{2}\ (s \ne 1)$に零点はなく、さらに原始指標$\chi^* \bmod f$の関数等式と複素共役対称性を組み合わせると臨界帯の零点$\rho$に対して鏡像$1 - \overline{\rho}$も同じ$L(s, \chi^*)$の零点になり、$\operatorname{Re}(\rho) < \frac{1}{2}$も排除される（<!--ref:dirichlet-grh#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->）。

### ディリクレGRHとリーマン予想の帰着の完結

以上で、<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の帰着の仮定がすべて揃った。本書が[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）から証明を省いて用いた外部の諸定理と、本書で証明した結合・二尺度分解・実数補間・ランダウ論法を明確に区別した形で、最終定理を述べよう。

<a id="thm-57-4"></a>
> **定理 57.4（ディリクレ$L$関数の一般化リーマン予想とリーマン予想への帰着の完結）**
> サーナウの短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）における次の文献結果——すなわち<!--ref:dirichlet-grh#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->（二次ひねり族の同時非消滅）、<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->（許容データの存在）、<!--ch:theta-lifts..arithmetic-lower-bound-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)〜[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->で用いた定理B・定理A・定理Cの保型および算術的入力、ならびに<!--ref:main-inequality#sec-57-3|§{n}.3-->[§57.3](#sec-57-3)<!--/ref-->で用いた無条件の誤差評価`New.eventually_abs_primeRemainder_le`——を用いると、次が成り立つ。
>
> 1. **ディリクレ$L$関数の一般化リーマン予想（GRH）**：すべての正整数$q' \in \mathbb{N}$とすべてのディリクレ指標$\chi \bmod q'$に対し、$L(s, \chi)$のすべての非自明零点$\rho$（$0 < \operatorname{Re}(\rho) < 1$）は$\operatorname{Re}(\rho) = \frac{1}{2}$を満たす（<!--ref:dirichlet-grh#def-41-1|第{n}章 定義 {n}.1-->[第41章 定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->）。
> 2. **リーマン予想（RH）**：とくに$q' = 1$（$L(s, \chi_{0, 1}) = \zeta(s)$）の場合として、リーマンゼータ関数$\zeta(s)$のすべての非自明零点$\rho$は$\operatorname{Re}(\rho) = \frac{1}{2}$を満たす（<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->）。

**証明.**
任意の対象法$q' \in \mathbb{N}$と任意の実数$\beta \in (\frac{1}{2}, 1)$をとる。<!--ref:dirichlet-grh#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->の通りに

$$
q_0 := 18480 q', \qquad d_0 := \frac{q_0}{2} - 1 = 9240 q' - 1
$$

とおくと、$18480 \mid q_0$（とくに$8 \mid q_0$）、$d_0 \equiv 7 \pmod 8$、$\gcd(d_0, q_0) = 1$、および$q' \mid q_0$が成り立つ。

続いて$d \equiv d_0 \pmod{q_0}$を満たす各素数$d \in \mathcal{P}$を任意にとる。この$(q_0, d, \beta)$は<!--ref:main-inequality#thm-57-3|定理 {n}.3-->[定理 57.3](#thm-57-3)<!--/ref-->の仮定を満たすため（<!--ref:main-inequality#lem-57-1|補題 {n}.1-->[補題 57.1](#lem-57-1)<!--/ref-->〜<!--ref:main-inequality#thm-57-3|定理 {n}.3-->[定理 57.3](#thm-57-3)<!--/ref-->およびそれらを通じた上記文献結果により）、$(q_0, d, \beta)$すなわち$(q', \beta, d)$に依存する閾値$X_d \ge 1$が存在して、すべての実数$u \ge X_d$に対し$R_{q_0}(u) \le u^{\beta - 1}$が成り立つ。

これで<!--ref:dirichlet-grh#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->の仮定がすべての$q' \in \mathbb{N}$、すべての$\beta \in (\frac{1}{2}, 1)$、および各素数$d \equiv d_0 \pmod{q_0}$に対して満たされた。したがって同系（内部で<!--ref:dirichlet-grh#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-3|定理 {n}.3-->[定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->および<!--ref:dirichlet-grh#thm-41-1|定理 {n}.1-->[定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->を経由する）により、ディリクレ$L$関数の一般化リーマン予想（1）、および$q' = 1$の特別場合として$\zeta(s)$のリーマン予想（2）が従う。$\blacksquare$

ここで定理 57.4 が示す範囲と限界を明確に区切っておこう。第1に、この定理は本書が前半で構築した解析・整数論・代数的保型形式の基礎とランダウ型片側帰着のうえに、[`[Ser26]`](../references/bibliography.md#bib-ser26)の形式証明で与えられた保型・算術・零点密度の諸定理を結合して帰着を完結させたものであり、入力となった全定理を本書の紙幅だけで最初から最後まで証明したわけではない。第2に、結論の対象はリーマンゼータ関数$\zeta(s)$とすべてのディリクレ$L$関数$L(s, \chi)$に限られ、一般の代数体のデデキントゼータ関数や保型$L$関数に対するGRH（<!--ch:unconditional-consequences-->[第61章](../outline.md#ch-unconditional-consequences)<!--/ch-->以降で射程を整理する）まで自動的に従うわけではない。第3に、計算機上でのLean 4形式検証の完了と、学術誌での査読やクレイ数学研究所の規則に基づく公式認定とは別の段階に属する（この検証段階の違いは<!--ch:verification-stages-->[第60章](../outline.md#ch-verification-stages)<!--/ch-->で詳しく扱う）。

なお次章（<!--ch:long-window-comparison-->[第58章](../outline.md#ch-long-window-comparison)<!--/ch-->）では、ここで完走したサーナウ短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の二次ひねり経路と対比して、原版解説[`[Rub26]`](../references/bibliography.md#bib-rub26)v2が採る$\zeta(s)$単体の長い窓における主要不等式$(M)$を比較する。

---

<a id="sec-57-5"></a>
## §57.5 演習問題

---

<a id="col-57-01"></a>
::: info 章末余白コラム：1859年の問いから2026年の二つの形式証明へ
1859年11月にベルリン科学アカデミーへ提出された論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)で、リーマンは$\xi(s)$の零点の実部がすべて$\frac{1}{2}$に等しいという予想を記し、「厳密な証明はなお望ましいが、幾度かの手短な試みの後に差し当たり探索を脇へ置いた」と書き残した。当時の数学には整関数の種数と無限積分解の厳密理論もなく、素数定理すらまだ証明されていなかった。

その後の167年間に、解析的整数論と数論幾何・保型形式の道具が1つずつ積み上げられた。1893年に**ジャック・アダマール**（[`[Had1893]`](../references/bibliography.md#bib-had1893)）が整関数の無限積分解を確立し、1896年にはアダマール（[`[Had1896]`](../references/bibliography.md#bib-had1896)）と**シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（[`[dlVP1896]`](../references/bibliography.md#bib-dlvp1896)）が独立に素数定理を証明した。1905年には**エドムント・ランダウ**（[`[Lan1905]`](../references/bibliography.md#bib-lan1905)）が非負係数に対する収束軸上の実点特異性定理（片側評価の鍵）を与え、1949年の**アンドレ・ヴェイユ**による合同ゼータ関数の予想（[`[Weil1949]`](../references/bibliography.md#bib-weil1949)）を経て、1969年に**S. A. ステパノフ**（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)）が有限体上の曲線に対する補助多項式法を拓いた。さらに1979年の**ロジャー・ホウ**による双対対の理論（[`[How79]`](../references/bibliography.md#bib-how79)）と1984年の**スティーヴン・ラリス**による内積公式（[`[Ral84]`](../references/bibliography.md#bib-ral84)）が、テータリフトと$L$関数特殊値を結ぶ枠組みを整えた。

2026年11月20日、**レヴェント・アルポゲ**（[`[Alp26]`](../references/bibliography.md#bib-alp26)）は内部版Claudeとの共同作業により作成した、リーマン予想（RH）およびディリクレ$L$関数の一般化リーマン予想（GRH）のLean 4形式証明（約1,700万行規模）と概説ノート`remark.pdf`を公開した。翌11月21日にはLean FRO & Mathlib Initiativeの共同声明（[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)）が公表され、公開されたコードがエラーなくコンパイルされ、`Mathlib`の標準公理のみを用いて`Mathlib`に登録された`RiemannHypothesis`の命題を論理的に導いていることが確認された。

続いて11月25日、**ルーク・サーナウ**（[`[Ser26]`](../references/bibliography.md#bib-ser26)）は同じ定理に対する短縮・再構成版`grh-lean`を公開し、これが本章で辿った主要不等式$(\star)$と二尺度分解・実数補間の明快な骨格を形作っている（解説は**マイケル・ルビンスタイン**[`[Rub26]`](../references/bibliography.md#bib-rub26)による短縮版解説v1.5.15および原版ゼータ専用解説v2が公開されている）。

一方、2026年12月4日に**クレイ数学研究所**（Clay Mathematics Institute）が発表した公式声明（[`[CMI26]`](../references/bibliography.md#bib-cmi26)）は、2026年11月の成果を歴史的に重要な節目と位置づけつつ、計算機による形式証明の検証と、人間の数学者による深い理解および専門誌での査読・公式規定の要件（査読付き媒体での出版後最低2年間の経過と国際数学界での広範な受容）とは明確に区別されることを表明した。私たちが本章で1行ずつ確かめた$n \le d_T$と$h_{\mathrm{main}} \ge 0$の符号、$c_{q_0}$の相殺、床関数の誤差評価、そして$\rho \mapsto 1 - \overline{\rho}$の鏡像対称性は、機械が通した論理骨格を人間の手で「なぜ成り立つのか」まで腑に落とす作業そのものである。
:::
