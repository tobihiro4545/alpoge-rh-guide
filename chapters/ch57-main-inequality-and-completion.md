# 第<!--chnum:main-inequality-->57<!--/chnum-->章 主要不等式$(\star)$からディリクレGRHとリーマン予想へ

1859年11月、**ベルンハルト・リーマン**（Bernhard Riemann）は論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)（pp. 671–680；<!--ref:riemann-1859#sec-24-1|第{n}章 §{n}.1-->[第24章 §24.1](./ch24-reading-riemann-1859.md#sec-24-1)<!--/ref-->参照）の中で、$s = \frac{1}{2} + it$に対応する完備化関数$\xi(t)$（本書の記号では$\Xi(t) = \xi(\frac{1}{2} + it)$）のすべての零点$t$が実数であろうという予想を記した。これを現代の複素変数$s$へ翻訳すると、ゼータ関数$\zeta(s)$の非自明零点がすべて臨界線$\operatorname{Re}(s) = \frac{1}{2}$上に並ぶという主張になる。数値計算でどれほど多くの零点が臨界線上にあると確かめても、無限に続く残りすべての零点に対する保証にはならない。

零点を1つずつ追う代わりに、**レヴェント・アルポゲ**（Levent Alpöge）らの2026年の証明[`[Alp26]`](../references/bibliography.md#bib-alp26)および、それを短縮・再構成した**ルーク・サーナウ**（Luke Sernau）の短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説は**マイケル・ルビンスタイン**[`[Rub26]`](../references/bibliography.md#bib-rub26)の短縮版解説v1.5.15）では、ある有限次元複素内積空間の一次独立列から定まるグラム行列式の評価に問いを移す。原版[`[Alp26]`](../references/bibliography.md#bib-alp26)の長い窓による経路（<!--ch:long-window-comparison-->[第58章](../outline.md#ch-long-window-comparison)<!--/ch-->で対比する）とは異なり、本章は[`[Ser26]`](../references/bibliography.md#bib-ser26)の二次ひねり経路を辿る。

この経路で比べるのはベクトル1本ずつの長さではない。複素空間におけるグラム行列式は複素外積ノルムの二乗（実$2n$次元体積の二乗ではない；<!--ref:gram-upper-bound#sec-54-1|第{n}章 §{n}.1-->[第54章 §54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#sec-54-1)<!--/ref-->）であり、抽出した列$y$の制限テータリフト像$\Theta_1 y$について全$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\det G_\sigma(y) \le \exp(c)$を満たすグラム行列式の対数の上界パラメータ$c$（<!--ref:gram-upper-bound#def-54-2|同章 定義 {n}.2-->[同章 定義 54.2](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ref-->）と、すべての有限集合$U \subset \mathcal{P}$にわたる同時整化指数の対数和$\sum_{\ell \in U} e_\ell \log\ell$の上界$\delta$（<!--ref:gram-upper-bound#def-54-3|定義 {n}.3-->[定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->）を用い、$c + 2\delta$を上下から突き合わせる。

さらに、この比較から素数冪和の残差へ戻る段階では絶対値による両側評価ではなく片側の上界だけで足り、しかも$\zeta(s)$自身の零点を調べるためにも補助法$18480$と素数$d$の二次ひねりが関わる。本章では[`[Ser26]`](../references/bibliography.md#bib-ser26)から用いる定理群および無条件の対数任意冪誤差評価を土台として受け取り、三定理の結合、二尺度分解、および実数変数への直接補間を本書で証明することで、<!--ref:main-inequality#sec-57-5|§{n}.5-->[§57.5](#sec-57-5)<!--/ref-->においてディリクレ$L$関数の一般化リーマン予想（GRH）とリーマン予想（RH）への帰着を完結させる。

---

<a id="sec-57-1"></a>
## §57.1 三定理の結合と主要不等式$(\star)$

::: prereq
### オイラー定数・実非主指標と周期因子 | <!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref-->・<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->・<!--ref:cm-theta-behrend#sec-50-1|第{n}章 §{n}.1-->[第50章 §50.1](./ch50-cm-theta-and-inert-divisibility.md#sec-50-1)<!--/ref-->・<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->
オイラー定数$\gamma_{\mathrm{E}}$、実非主指標の$L(1, \chi_K) > 0$、周期因子$\Omega$の定義、および体判別式$d_E$が非零整数である性質。

### 許容データの条件と存在 | <!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#prop-51-2|命題 {n}.2-->[命題 51.2](./ch51-behrend-sphere-and-iwasawa-tower.md#prop-51-2)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-51-3|定理 {n}.3-->[定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->
補助レベル・不活性素数・拡大尺度を揃えた許容データの組、十分大きな自然数$x$における尺度評価、および存在定理。

### 独立列の抽出とグラム行列式・整化指数の対数上界 | <!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->・<!--ref:gram-upper-bound#sec-54-1|第{n}章 §{n}.1-->[第54章 §54.1](./ch54-inert-factor-extraction-and-gram-upper-bound.md#sec-54-1)<!--/ref-->・<!--ref:gram-upper-bound#def-54-2|定義 {n}.2-->[定義 54.2](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ref-->・<!--ref:gram-upper-bound#def-54-3|定義 {n}.3-->[定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->・<!--ref:gram-upper-bound#def-54-4|定義 {n}.4-->[定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->・<!--ref:gram-upper-bound#thm-54-4|定理 {n}.4-->[定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->
複素外積ノルムの二乗としてのグラム行列式、標的空間$\mathcal{H}_0$（次元$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）における$n$本の一次独立列$y$の抽出、主項$h_{\mathrm{main}}$・合計残差$R$の定義、ならびにグラム行列式の対数の上界$c$（$\operatorname{CovolumeLe}(y, c)$）と同時整化指数の対数の上界$\delta$（$\operatorname{IndexLe}(y, \delta)$）（定理A＋B）。

### グラム行列式の算術的下界 | <!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->
同じ一次独立列$y$に対し、グラム行列式の対数の上界$c$と同時整化指数の対数の上界$\delta$の$2$倍の和$c + 2\delta$を下から抑える定理C。
:::

<!--ch:theta-lifts..arithmetic-lower-bound-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)〜[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->の主定理は、標的空間$\mathcal{H}_0$から抽出した同じ$n$本の一次独立列$y$に対し、一方で対数上界の組$(c, \delta)$（定理A＋B）を与え、他方で同じ$(y, c, \delta)$に対する$c + 2\delta$を下から支える算術的下界（定理C）を与えている。

本節の問いは明快である。この上界と下界を突き合わせたとき、$n < d_T$の場合に生じる余次元$d_T - n$のずれと余体積の主項$h_{\mathrm{main}}$はどのように処理され、合計残差$R$に対する片側の不等式$mR \le 128\mathcal{E}$だけが残るのか。

### 補助レベル$q_0$の固定と標準尺度への制限

後の<!--ref:main-inequality#sec-57-5|§{n}.5-->[§57.5](#sec-57-5)<!--/ref-->でGRHを論じるとき、零点を調べたいディリクレ指標本来の法を$q' \in \mathbb{N}$と記すのに対し、テータリフト鎖を構成する補助レベルを$q_0 \in \mathbb{N}$と記す。まず補助レベルと対象の法を切り分ける<!--mn:mn-57-1-->ことで、2種類の法の混同を防ぐ。

::: margin mn-57-1 | 二種類の法と固定組の役割 | 補助レベルと対象の法を切り分ける
本節から<!--ref:main-inequality#sec-57-4|§{n}.4-->[§57.4](#sec-57-4)<!--/ref-->までは、$18480 \mid q_0$と素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$の組$P = (q_0, d)$を固定して残差$R_{q_0}(u)$の片側評価を確立します。任意の対象法$q' \in \mathbb{N}$から$q_0 = 18480 q'$を選び、$L(s, \chi)$の非消滅へ戻すのは<!--ref:main-inequality#sec-57-5|§{n}.5-->[§57.5](#sec-57-5)<!--/ref-->の役割です。
:::

ここで$18480 \mid q_0$を満たす正整数$q_0 \in \mathbb{N}$と、$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$を満たす素数$d \in \mathcal{P}$を1組とり、組$P = (q_0, d)$として固定する。また後の冪調整に用いる指数幅として、実数$0 < \varepsilon < \frac{1}{100}$を1つ固定する。

一般の許容データ（`New.Data`）全体ではなく、固定した$(P, \varepsilon)$に対して十分大きな自然数$x \in \mathbb{N}$ごとに<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->が供給する標準列に限るのは、2つの理由による。第1に、後節で残差$R_{q_0}(x)$を十分大きなすべての自然数$x$について評価するには、各$x$につき1組の許容データがあれば足りるためである。第2に、十分大きな自然数$x$（とくに$x^\varepsilon \ge 128$をも満たす閾値以上）では、<!--ref:behrend-iwasawa-tower#prop-51-2|第{n}章 命題 {n}.2-->[第51章 命題 51.2](./ch51-behrend-sphere-and-iwasawa-tower.md#prop-51-2)<!--/ref-->および同章の追加尺度条件により、標準列が次の尺度条件を満たすからである：

$$
\begin{aligned}
m &\ge \sqrt{x}, \\
x_1 &= \bigl\lfloor\exp(x^{\varepsilon/6})\bigr\rfloor, \\
x^\varepsilon &\le \log b \le 2x^\varepsilon, \\
\log b &\ge 128, \\
a &= xb, \\
M &= p_0 p_1 \ge b^{20}.
\end{aligned}
$$

ここで$x_1$と$\log b$の増大度の違いに注意しよう。$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$は、$x$のどの固定冪よりも、また$\log b \asymp x^\varepsilon$よりも遥かに速く大きくなる。ゆっくり育つのは$x_1$ではなくその対数$\log x_1 \le x^{\varepsilon/6}$であり、$(\log x_1)^2 \le x^{\varepsilon/3} = o(\log b)$が成り立つおかげで、本節の補題で主項$h_{\mathrm{main}}$の非負性を初等的に確かめられる。他方で十分大きな$x$では$\log x_1 \ge x^{\varepsilon/12}$が成り立つため（<!--ref:main-inequality#sec-57-4|§{n}.4-->[§57.4](#sec-57-4)<!--/ref-->で示す）、無条件の対数任意冪評価から$x^{-2}$を引き出せる。この両立が証明の要になる。なお、誤差尺度は$f = \varphi(q_1)$、$\mathcal{E}_0 = f a (\log b)^3$、$\mathcal{E} = \mathcal{E}_0 \log b = f a (\log b)^4$である。

### なぜ$h_{\mathrm{main}}$を下から制御するのか——手計算の模型

三定理を結合する前に、許容データの制約を離れた小さな数値模型で、余次元$d_T - n$のずれがどう振る舞うかを見よう。<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->（定理A＋B）が与える独立列の本数$n$は$\bigl(1 - \frac{4}{b^2}\bigr)d_T \le n \le d_T$を満たすが、厳密に$n = d_T$とは限らない。一方、この列$y$の解析的上界$c = n(h_{\mathrm{main}} - mR + \mathcal{E})$を<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->（定理C）の不等式$d_T(h_{\mathrm{main}} - 3\mathcal{E}) \le c + 2\delta$へ代入すると、次の不等式が得られる：

$$
d_T(h_{\mathrm{main}} - 3\mathcal{E}) \le n(h_{\mathrm{main}} - mR + \mathcal{E}) + 2\delta.
$$

ここで記号の符号だけを見るための模型（許容データではない）として、$d_T = 100$、$n = 99$、$\mathcal{E} = 1$、$2\delta = 50$とおく。

まず$h_{\mathrm{main}} = 1000 \ge 0$の場合を代入すると、左辺は$100(1000 - 3) = 99700$、右辺は$99(1000 - mR + 1) + 50 = 99149 - 99mR$となる。移項して整理すれば、

$$
\begin{aligned}
99mR
&\le (99 - 100)(1000 + 1) + 100 \cdot 4 + 50 \\
&= -1001 + 450 = -551
\end{aligned}
$$

となり、余次元項$(n - d_T)(h_{\mathrm{main}} + \mathcal{E}) = -1001 \le 0$を右辺を大きくする方向へ捨てて$99mR \le 450$が得られる。

これに対し、もし$h_{\mathrm{main}} = -2000$のように大きく負であったならどうだろうか。同じ変形をたどると、

$$
\begin{aligned}
(n - d_T)(h_{\mathrm{main}} + \mathcal{E})
&= (-1)(-1999) \\
&= +1999 > 0
\end{aligned}
$$

となって余次元項が正の大きな数へ反転し、$99mR \le 1999 + 450 = 2449$と膨らんで捨てられなくなる。もっとも、余次元項を非正に抑えるだけなら$h_{\mathrm{main}} \ge -\mathcal{E}$でも足りるが、何らかの下からの制御がなければ$d_T - n$のずれを落とせない。ここでは十分に強い下からの制御として、実際に$h_{\mathrm{main}} \ge 0$が成り立つことを示す。

### 主項$h_{\mathrm{main}}$の非負性

次の補題は、サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)における宣言`New.Data.mainAmount_nonneg`に対応する主張であり、ここでは十分大きな自然数$x$に対する許容データに限った初等的な証明を本書で与える。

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
<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->の定義により、$h_{\mathrm{main}}$は$\Phi_a$ではなくCM型$\Phi$全体を走る和

$$
h_{\mathrm{main}} = m k \sum_{\tau \in \Phi}\Bigl(s_\infty\bigl(\kappa(\tau)\bigr) - s_{\mathrm{fin}}\bigl(\kappa(\tau), \tau\bigr)\Bigr)
$$

である。ここで$m, k \in \mathbb{N}$は正整数ゆえ、すべての$\tau \in \Phi$について同時に$s_\infty(y) \ge s_{\mathrm{fin}}(y, \tau)$（ただし$y := \kappa(\tau) \in \mathbb{N}$）を示せば十分である。

まず有限側の項$s_{\mathrm{fin}}(y, \tau)$を上から抑える。許容データの定義よりすべての$\sigma \in \Phi$で$\frac{a}{x_1} \le \kappa(\sigma) \le a$（とくに$\frac{a}{x_1} \le y \le a$）が成り立つ。また同定義の規約により、$\gcd(\nu, q_1) > 1$のときの$-\nu$作用は恒等写像として$\kappa(\tau) \ge \frac{a}{x_1}$を与える。したがって$\nu > x_1$のときは常に

$$
\frac{y}{\nu} \le \frac{a}{\nu} < \frac{a}{x_1} \le \kappa(-\nu\tau)
$$

となるため、正部分$\bigl(\frac{y}{\nu} - \kappa(-\nu\tau)\bigr)_+$が消える。さらに$1 \le \nu \le x_1$では$\kappa(-\nu\tau) > 0$ゆえ$\bigl(\frac{y}{\nu} - \kappa(-\nu\tau)\bigr)_+ \le \frac{y}{\nu}$であるから、

$$
s_{\mathrm{fin}}(y, \tau) \le \sum_{1 \le \nu \le x_1} \Lambda(\nu)\bigl(1 - \chi_K(\nu)\bigr)\frac{y}{\nu}
$$

が成り立つ。$1 \le \nu \le x_1$の各整数$\nu$で$\chi_K(\nu) = \chi_{-d}(\nu) \in \{-1, 0, 1\}$より$0 \le 1 - \chi_K(\nu) \le 2$、かつ$\Lambda(\nu) \le \log\nu \le \log x_1$である。これと$t \mapsto \frac{1}{t}$の単調減少性による和の上界$\sum_{1 \le \nu \le x_1} \frac{1}{\nu} \le 1 + \int_1^{x_1} \frac{dt}{t} = 1 + \log x_1$を合わせると、

$$
s_{\mathrm{fin}}(y, \tau) \le 2y\log x_1\,(1 + \log x_1)
$$

を得る。ここで$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor \le \exp(x^{\varepsilon/6})$より$\log x_1 \le x^{\varepsilon/6}$、また$x^\varepsilon \le \log b$より$x^{\varepsilon/6} \le (\log b)^{1/6}$であるから、$x \to \infty$で

$$
2\log x_1\,(1 + \log x_1) \le 2x^{\varepsilon/6}(1 + x^{\varepsilon/6}) = o(x^\varepsilon) = o(\log b)
$$

となる。

次に無限側の項$s_\infty(y) = \log(y!) + y\log\bigl(\frac{M}{\Omega}\bigr)$を下から評価する。$y \in \mathbb{N}$より$y! \ge 1$、したがって$\log(y!) \ge 0$である。一方、<!--ref:gram-upper-bound#def-54-4|定義 {n}.4-->[定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref--> (2)（および<!--ref:cm-theta-behrend#sec-50-1|第{n}章 §{n}.1-->[第50章 §50.1](./ch50-cm-theta-and-inert-divisibility.md#sec-50-1)<!--/ref-->）の通り、正の実数量$\Omega$はオイラー定数$\gamma_{\mathrm{E}}$（<!--ref:zeta-wall#thm-4-3|第{n}章 定理 {n}.3-->[第4章 定理 4.3](./ch04-log-derivative-and-real-wall.md#thm-4-3)<!--/ref-->）および$L(1, \chi_K) > 0$（<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->）を用いて

$$
\Omega = \frac{2\pi}{\mathrm{rd}_E}\exp\!\left(\gamma_{\mathrm{E}} - \operatorname{Re}\frac{L'(1, \chi_K)}{L(1, \chi_K)}\right)
$$

で与えられる。

この式において円分CM体$E = K\bigl(e(1/q_1)\bigr)$は尺度$x$とともに変動するものの、素数$d$と虚$2$次体$K = \mathbb{Q}(\sqrt{-d})$は固定されている。さらに体判別式$d_E$は非零整数（<!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref--> (3)）であるから$\lvert d_E\rvert \ge 1$、よって根判別式は$\mathrm{rd}_E = \lvert d_E\rvert^{1/[E:\mathbb{Q}]} \ge 1$を常に満たす。したがって素数$d$のみに依存する正定数を

$$
C_d := 2\pi\exp\!\left(\gamma_{\mathrm{E}} - \operatorname{Re}\frac{L'(1, \chi_K)}{L(1, \chi_K)}\right) > 0
$$

と定めれば、すべての$x$に対して$0 < \Omega = \frac{C_d}{\mathrm{rd}_E} \le C_d$が成り立つ。これに$M = p_0 p_1 \ge b^{20}$を合わせると、

$$
\begin{aligned}
s_\infty(y)
&\ge y\log\!\left(\frac{b^{20}}{C_d}\right) \\
&= y\bigl(20\log b - \log C_d\bigr)
\end{aligned}
$$

を得る。$x \to \infty$で$\log b \ge x^\varepsilon \to \infty$かつ$2\log x_1\,(1 + \log x_1) = o(\log b)$であるから、$(P, \varepsilon)$に依存する十分大きな閾値$X_0 \in \mathbb{N}$をとれば、すべての$x \ge X_0$に対して

$$
20\log b - \log C_d \ge 2\log x_1\,(1 + \log x_1)
$$

が成立する。両辺に$y = \kappa(\tau) > 0$を掛ければ全$\tau \in \Phi$で$s_\infty(\kappa(\tau)) \ge s_{\mathrm{fin}}(\kappa(\tau), \tau)$となり、$h_{\mathrm{main}} \ge 0$が証明された。$\blacksquare$

### 定理A・定理B・定理Cの結合と主要不等式$(\star)$

補題 57.1 で主項の非負性が押さえられたので、<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->（定理A＋B）と<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->（定理C）を同じ独立列$y$上で結合する。比較できるのは、同じ格子構造・同じ内積・同じ$n$本の一次独立列$y$と同じ組$(c, \delta)$を両定理へ渡し、$c$単独ではなく$2\delta$を加えた共通量$c + 2\delta$を挟み込むからである。

この結合から導かれるのが、[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.star_inequality`に対応する次の**主要不等式$(\star)$**である。

<a id="thm-57-1"></a>
> **定理 57.1（主要不等式$(\star)$）**
> $18480 \mid q_0$なる正整数$q_0$と素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$の組$P = (q_0, d)$、および$0 < \varepsilon < \frac{1}{100}$を固定する。このとき閾値$X_0' = X_0'(P, \varepsilon) \in \mathbb{N}$を、<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->・<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->・補題 57.1 の各閾値および$x^\varepsilon \ge 128$を満たすように十分大きくとると、すべての自然数$x \ge X_0'$に対する許容データについて
>
> $$
> mR \le 128\mathcal{E} \le f a (\log b)^5
> \tag{57.1}
> $$
>
> が成り立つ。

**証明.**
$x \ge X_0'$に対する標準の許容データをとる。まず<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->（<!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->の定理Bと<!--ref:gram-upper-bound#thm-54-3|第{n}章 定理 {n}.3-->[第54章 定理 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-3)<!--/ref-->の定理Aを結合した結果）により、標的空間$\mathcal{H}_0$（$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）の中に一次独立な$n$本の列$y$が存在して

$$
\left(1 - \frac{4}{b^2}\right)d_T \le n \le d_T
$$

を満たす。さらに同じ列$y$に対し、

$$
\begin{aligned}
c &:= n(h_{\mathrm{main}} - mR + \mathcal{E}), \\
\delta &:= 10 d_T \log(1 + 2b^2)\,\mathcal{E}_0
\end{aligned}
$$

とおくと、<!--ref:gram-upper-bound#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ref-->の$\operatorname{CovolumeLe}(y, c)$（グラム行列式の対数の上界）および<!--ref:gram-upper-bound#def-54-3|定義 {n}.3-->[定義 54.3](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ref-->の$\operatorname{IndexLe}(y, \delta)$（同時整化指数の対数の上界）がともに成立する。

この同じ独立列$y$と同じ対$(c, \delta)$へ<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->（定理C）を適用すると、$x \ge X_0'$のもとで

$$
d_T(h_{\mathrm{main}} - 3\mathcal{E}) \le c + 2\delta = n(h_{\mathrm{main}} - mR + \mathcal{E}) + 2\delta
$$

が成り立つ。$n m R$を左辺へ移し、$h_{\mathrm{main}}$と$\mathcal{E}$の項を整理すると、

$$
\begin{aligned}
n m R
&\le n h_{\mathrm{main}} + n\mathcal{E} - d_T h_{\mathrm{main}} + 3d_T\mathcal{E} + 2\delta \\
&= (n - d_T)(h_{\mathrm{main}} + \mathcal{E}) \\
&\quad + d_T\bigl(4\mathcal{E} + 20\log(1 + 2b^2)\,\mathcal{E}_0\bigr)
\end{aligned}
$$

を得る。ここで$n = d_T$とは仮定していないが、$n \le d_T$から$n - d_T \le 0$であり、補題 57.1 より$h_{\mathrm{main}} \ge 0$、さらに$\mathcal{E} = f a (\log b)^4 > 0$であるから、余次元項は非正$(n - d_T)(h_{\mathrm{main}} + \mathcal{E}) \le 0$である。これを落とせば、

$$
n m R \le d_T\bigl(4\mathcal{E} + 20\log(1 + 2b^2)\,\mathcal{E}_0\bigr)
$$

が従う。

続いて$d_T$を$n$で抑える。$x^\varepsilon \ge 128$より$\log b \ge x^\varepsilon \ge 128$、すなわち$b \ge e^{128} > 3$であるから、$b^2 > 8$すなわち$\frac{4}{b^2} < \frac{1}{2}$となる。したがって$1 - \frac{4}{b^2} > \frac{1}{2}$であり、$d_T > 0$と合わせて

$$
n \ge \left(1 - \frac{4}{b^2}\right)d_T > \frac{1}{2}d_T > 0
$$

すなわち$n > 0$かつ$\frac{d_T}{n} < 2$が成り立つ。両辺を正数$n$で割り、右辺括弧内の非負性（$\mathcal{E} > 0,\ \mathcal{E}_0 > 0,\ \log(1 + 2b^2) > 0$）を用いると、

$$
\begin{aligned}
m R
&\le 2\bigl(4\mathcal{E} + 20\log(1 + 2b^2)\,\mathcal{E}_0\bigr) \\
&= 8\mathcal{E} + 40\log(1 + 2b^2)\,\mathcal{E}_0
\end{aligned}
$$

となる。

さらに$b \ge 3$より$1 + 2b^2 \le b^2 + 2b^2 = 3b^2 \le b^3$であるから、$\log(1 + 2b^2) \le 3\log b$を得る。また$\mathcal{E} = \mathcal{E}_0 \log b$であるから、これを上の右辺に代入すると、

$$
\begin{aligned}
m R
&\le 8\mathcal{E} + 40 \cdot (3\log b)\,\mathcal{E}_0 \\
&= 8\mathcal{E} + 120\mathcal{E} = 128\mathcal{E}
\end{aligned}
$$

が導かれる。最後に$\log b \ge 128$と$\mathcal{E} = f a (\log b)^4 > 0$より$128\mathcal{E} \le (\log b)\mathcal{E} = f a (\log b)^5$が従い、式`(57.1)`の全体が証明された。$\blacksquare$

式`(57.1)`には絶対値記号$\lvert R\rvert$が現れず、また証明のどこでも$R \ge 0$を仮定していない。この純粋に片側の上界$mR \le 128\mathcal{E}$こそが、<!--ref:main-inequality#sec-57-5|§{n}.5-->[§57.5](#sec-57-5)<!--/ref-->でランダウの正値性論法と噛み合う向きに一致する。結合の全体構造は<!--ref:main-inequality#fig-57-01|静止図 57.1-->[静止図 57.1](#fig-57-01)<!--/ref-->にまとめた。

<a id="fig-57-01"></a>
::: figure fig-57-01 静止図 57.1：同じ独立列に対する上下界の結合と指数補正
同じ一次独立列$y$に対する共通量$c + 2\delta$が定理B・Aの上界と定理Cの下界に挟まれ、「比較結果」の枠で非正の積$(n - d_T)(h_{\mathrm{main}} + \mathcal{E}) \le 0$を除いて片側上界$mR \le 128\mathcal{E} \le f a (\log b)^5$だけが残る流れに注目しよう。
:::

---

<a id="sec-57-2"></a>
## §57.2 法付き残差の切り捨て和と有限模型

::: prereq
### ルジャンドル記号と基本判別式 | <!--ref:gauss-sums-functional-eq#def-40-2|第{n}章 定義 {n}.2-->[第40章 定義 40.2](./ch40-gauss-sums-and-functional-equation.md#def-40-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#def-43-2|第{n}章 定義 {n}.2-->[第43章 定義 43.2](./ch43-cm-fields-and-inert-primes.md#def-43-2)<!--/ref-->
奇素数に対するルジャンドル記号$\left(\frac{n}{p}\right)$と、2次体の基本判別式$\Delta$に付随する記号$\chi_\Delta$の定義。

### 二次ひねり残差$R_q(u)$と定数$c_q$ | <!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->・<!--ref:dirichlet-grh#prop-41-2|命題 {n}.2-->[命題 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-2)<!--/ref-->
素数$d \equiv 7 \pmod 8$と$\gcd(q, d) = 1$に対する対数微分結合の定数$c_q = H(1) \in \mathbb{R}$、および残差$R_q(u)$の定義。

### 合計残差$R$と主要不等式$(\star)$ | <!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->・<!--ref:main-inequality#thm-57-1|§{n}.1 定理 {n}.1-->[§57.1 定理 57.1](#thm-57-1)<!--/ref-->
合計残差$R = \sum_{\tau \in \Phi_a} \bigl(s_{\mathrm{fin}}(a, \tau) - s_{\mathrm{main}}\bigr)$の定義と、片側上界$mR \le f a (\log b)^5$。
:::

<!--ref:main-inequality#thm-57-1|定理 {n}.1-->[定理 57.1](#thm-57-1)<!--/ref-->で得たのは、まだレベル$q_1$の剰余類$\tau \in \Phi_a$と2つの尺度$x, x_1$が絡み合った合計残差$R$の上界である。<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の片側帰着（<!--ref:dirichlet-grh#thm-41-3|定理 {n}.3-->[定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->）へ渡すには、$R$から単一法$q_0$・小尺度$x$の残差$R_{q_0}(x)$と補助尺度$x_1$の残差$R_{q_0}(x_1), R_1(x_1)$を切り出す必要がある。本節ではその翻訳公式を整えたうえで、小さな有限模型で式がどう噛み合うかを手計算で確かめる。

### 法付き重み$\lambda_q(\nu)$と残差$R_q(u)$の切り捨て和

本節から先では、$q = 1$と$q = q_0$の2種類の残差が同じ式に同時に登場する。固定組$P = (q_0, d)$では$18480 \mid q_0$かつ$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$ゆえ$d \equiv 7 \pmod 8$および$\gcd(q_0, d) = \gcd(1, d) = 1$が満たされ、$K := \mathbb{Q}(\sqrt{-d})$の指標は$\chi_K = \chi_{-d}$に一致する。そこで<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->の記号を拡張し、二つの法を添字で明示して区別する<!--mn:mn-57-2-->。

::: margin mn-57-2 | 法を添えた重み記号の導入 | 二つの法を添字で明示して区別する
<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->では法$q$を固定して$\lambda(n)$と記しましたが、二尺度分解ではレベル$1$の和（全素数冪$\lambda_1(\nu)$）とレベル$q_0$の和（合同類$\nu \equiv 1 \pmod{q_0}$に絞った$\lambda_{q_0}(\nu)$）が同じ展開に並びます。添字$q \in \{1, q_0\}$を明記することで、どの段階で合同条件が入ったかを追跡しやすくします。
:::

すなわち、$q \in \{1, q_0\}$に対して非負の重みを

$$
\lambda_q(\nu) := \Lambda(\nu)\bigl(1 - \chi_K(\nu)\bigr)\mathbf{1}_{\nu \equiv 1 \pmod q} \qquad (\nu \in \mathbb{N})
$$

と定め、<!--ref:dirichlet-grh#def-41-2|定義 {n}.2-->[定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->の定数$c_q := H(1) \in \mathbb{R}$（$q, d$に依存）を用いて、任意の実数$u > 0$に対し

$$
R_q(u) := \sum_{1 \le \nu \le u} \lambda_q(\nu)\left(\frac{1}{\nu} - \frac{1}{u}\right) - \frac{\log u}{\varphi(q)} - c_q
$$

とする（$0 < u < 1$では空和を$0$と規約し、また$\varphi(1) = 1$である）。

ここで実数$r \in \mathbb{R}$の正部分$(r)_+ := \max(r, 0)$を用い、$0 < z \le a$（実際に使うのは$z = x$と$z = x_1$であり、ともに$z \ge 1$）をとる。$\nu > z$では$\frac{a}{\nu} - \frac{a}{z} < 0$ゆえ$\bigl(\frac{a}{\nu} - \frac{a}{z}\bigr)_+ = 0$であり、端点$\nu = z$でも値が$0$となって消える。したがって和の上限を$a$まで延ばしても値が変わらず、次を得る：

$$
\begin{aligned}
\sum_{1 \le \nu \le a} \lambda_q(\nu)\left(\frac{a}{\nu} - \frac{a}{z}\right)_+
&= a \sum_{1 \le \nu \le z} \lambda_q(\nu)\left(\frac{1}{\nu} - \frac{1}{z}\right) \\
&= a\left(R_q(z) + \frac{\log z}{\varphi(q)} + c_q\right).
\end{aligned}
$$

これが$s_{\mathrm{fin}}(a, \tau)$の和を$R_1(x_1)$や$R_{q_0}(x) - R_{q_0}(x_1)$へ翻訳する基本等式である。

### 有限模型による構造の手計算

一般の証明に入る前に、小さな有限模型で記号の動きを手計算しておこう。次の数値をとる：

$$
\begin{aligned}
q_0 &= 3, & q_1 &= 9, & d &= 11, \\
\Phi_a &= \{1, 4, 7\}, & T &= \{2, 8\}, & x &= 4, \\
x_1 &= a = 12, & b &= 3.
\end{aligned}
$$

ここでは$d = 11 \equiv 3 \pmod 8$（また$18480 \nmid 3$）であるため、$d \equiv 7 \pmod 8$を仮定した<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->は適用しない。この模型では指標$\chi$を単にルジャンドル記号$\chi(\nu) := \left(\frac{\nu}{11}\right)$と置き（$-11$は基本判別式であり<!--ref:cm-fields-inert-primes#def-43-2|第{n}章 定義 {n}.2-->[第43章 定義 43.2](./ch43-cm-fields-and-inert-primes.md#def-43-2)<!--/ref-->の$\chi_{-11}$に一致する）、定数$c_1, c_3 \in \mathbb{R}$は任意の実数として、$R_q(u)$、$s_{\mathrm{fin}}(12, \tau)$、$s_{\mathrm{main}}$をそれぞれ同じ式通りに置くだけの模型として計算する。

いま$\varphi(3) = 2$、$\varphi(9) = 6$、$D_s = \#\Phi_a = 3$、$\#T = 2$である。$\Phi_- = \{2, 5, 8\}$の部分集合$T$に重み$b = \frac{a}{x} = 3$を、$\Phi_- \setminus T = \{5\}$および残りの$\sigma \in (\mathbb{Z}/9\mathbb{Z})^\times$に基準重み$\frac{a}{x_1} = 1$を割り当てると、$-\nu\tau \bmod 9 \in T$のとき重み$3$、そうでないとき重み$1$となる。

まず$\bmod\,11$の非零平方剰余は$1^2 \equiv 1$、$2^2 \equiv 4$、$3^2 \equiv 9$、$4^2 \equiv 5$、$5^2 \equiv 3$の$5$個（$\{1, 3, 4, 5, 9\}$）であるから、$2 \le \nu \le 12$の素数冪$\nu$に対する$\lambda_1(\nu) = \Lambda(\nu)\bigl(1 - \left(\frac{\nu}{11}\right)\bigr)$は次のようになる：

- $\nu = 2$：$\left(\frac{2}{11}\right) = -1$ゆえ$\lambda_1(2) = 2\log 2$。
- $\nu = 3, 4, 5, 9$：いずれも$\bmod\,11$で平方剰余なので$\lambda_1(\nu) = 0$。
- $\nu = 7$：$\left(\frac{7}{11}\right) = -1$ゆえ$\lambda_1(7) = 2\log 7$。
- $\nu = 8 = 2^3$：$\left(\frac{8}{11}\right) = -1$ゆえ$\lambda_1(8) = 2\log 2$。
- $\nu = 11$：$\left(\frac{11}{11}\right) = 0$ゆえ$\lambda_1(11) = \log 11$。

ここでとくに$\nu = 7$（$\gcd(7, 9) = 1$かつ$7 \equiv 1 \pmod 3$）の動きを追おう。写像$\tau \mapsto -7\tau \equiv 2\tau \pmod 9$で$\Phi_a = \{1, 4, 7\}$の元を送ると、像は順に$2, 8, 5$となる。

このうち$T = \{2, 8\}$に入る逆像は$\tau \in \{1, 4\}$のちょうど$\#T = 2$個であり（$-7^{-1}t \equiv 5t \pmod 9$で$2 \mapsto 1,\ 8 \mapsto 4$）、そこでは重み$3$により$\bigl(\frac{12}{7} - 3\bigr)_+ = 0$に落ちる。残る$\tau = 7$の$1$個だけで基準重み$1$が生き、$\frac{12}{7} - 1 = \frac{5}{7}$が残るから、$\nu = 7$の寄与は

$$
\lambda_1(7) \cdot 1 \cdot \frac{5}{7} = \frac{10}{7}\log 7
$$

となる。

次に$\nu = 2, 8, 11$はいずれも$2 \pmod 3$（$\not\equiv 1 \pmod 3$）であるから、$-2\tau \in \{7, 1, 4\}$、$-8\tau \in \{1, 4, 7\}$、$-11\tau \in \{7, 1, 4\}$となって$T$に$1$つも入らず、全$3$個の$\tau \in \Phi_a$に基準重み$1$が効く。それぞれの寄与は次の通りである：

- $\nu = 2$：$3 \cdot (2\log 2) \cdot \left(\frac{12}{2} - 1\right) = 30\log 2$。
- $\nu = 8$：$3 \cdot (2\log 2) \cdot \left(\frac{12}{8} - 1\right) = 3\log 2$。
- $\nu = 11$：$3 \cdot (\log 11) \cdot \left(\frac{12}{11} - 1\right) = \frac{3}{11}\log 11$。

また非単元$\nu = 3, 9$は$\left(\frac{3}{11}\right) = +1$により$\lambda_1(\nu) = 0$で消えている。これらを合計すると、

$$
\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(12, \tau) = 33\log 2 + \frac{10}{7}\log 7 + \frac{3}{11}\log 11
$$

となる（二尺度分解の右辺と定数$c_1, c_3$・対数項ごと一致することは<!--ex:main-inequality#exr-57-2|問題 {n}.2-->[問題 57.2](../exercises/ex57.md#exr-57-2)<!--/ex-->で検算する）。

---

<a id="sec-57-3"></a>
## §57.3 剰余類の逆像計数と二尺度分解

::: prereq
### 単元群の還元と平方剰余の法則 | <!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#cor-40-1|第{n}章 系 {n}.1-->[第40章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->
既約剰余類群の還元写像と、素数$d \equiv 7 \pmod 8$の二次指標$\chi_{-d}$および$18480 \mid q_0$の分解法則。

### 円分CM体の繊維と許容データの個数条件 | <!--ref:behrend-iwasawa-tower#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#prop-51-1|命題 {n}.1-->[命題 51.1](./ch51-behrend-sphere-and-iwasawa-tower.md#prop-51-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#def-51-3|定義 {n}.3-->[定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->
素因数集合の一致$\operatorname{rad}(q_1) = \operatorname{rad}(q_0)$、繊維の大きさ$\#\Phi_+ = D_s$・$\varphi(q_1) = D_s\varphi(q_0)$、および$\#T\log b \ge D_s$。

### 合計残差・主要不等式$(\star)$と切り捨て和の変換 | <!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->・<!--ref:main-inequality#thm-57-1|§{n}.1 定理 {n}.1-->[§57.1 定理 57.1](#thm-57-1)<!--/ref-->・<!--ref:main-inequality#sec-57-2|§{n}.2-->[§57.2](#sec-57-2)<!--/ref-->
合計残差$R$と$s_{\mathrm{main}}$の定義、片側上界$mR \le f a (\log b)^5$、および$R_q(z)$への切り捨て和変換式。
:::

<!--ref:main-inequality#sec-57-2|§{n}.2-->[§57.2](#sec-57-2)<!--/ref-->の有限模型で見えた「$\nu \equiv 1 \pmod{q_0}$の単元だけ$T$への逆像が$\#T$個現れること」と「非単元$\gcd(\nu, q_1) > 1$では$\lambda_1(\nu) = 0$となること」を、一般の許容データについて証明し、合計残差$R$の二尺度分解を導こう。

### 剰余類のシフト計数と非単元での重み消滅

<!--ref:behrend-iwasawa-tower#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-1)<!--/ref-->および<!--ref:behrend-iwasawa-tower#prop-51-1|命題 {n}.1-->[命題 51.1](./ch51-behrend-sphere-and-iwasawa-tower.md#prop-51-1)<!--/ref--> (4)より、CM型$\Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$の部分繊維は

$$
\begin{aligned}
\Phi_a &= \Phi_+ = \bigl\{\tau \in (\mathbb{Z}/q_1\mathbb{Z})^\times : \tau \equiv 1 \pmod{q_0}\bigr\}, \\
\Phi_- &= \bigl\{\sigma \in (\mathbb{Z}/q_1\mathbb{Z})^\times : \sigma \equiv -1 \pmod{q_0}\bigr\}
\end{aligned}
$$

であり、$D_s := \#\Phi_a$と$f := \varphi(q_1) = D_s\,\varphi(q_0)$、さらに$T = \Phi_b \subseteq \Phi_-$が成り立つ。各$\nu \in \mathbb{N}$に対して逆像の集合を

$$
A_\nu := \{\tau \in \Phi_a : -\nu\tau \bmod q_1 \in T\}
$$

と定めるとき、ここで用いる$-\nu\tau \bmod q_1$は法$q_1$における通常の積である。一方、<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref--> (2)の$s_{\mathrm{fin}}(y, \tau)$で$\kappa(-\nu\tau)$を定めるときには、非単元$\gcd(\nu, q_1) > 1$に対する$-\nu$作用を恒等写像（$\kappa(\tau)$）とする規約が置かれている。しかし、非単元に対する二つの規約が整合する<!--mn:mn-57-3-->ことが次の補題から分かる。

::: margin mn-57-3 | 逆像計数と基準重みの両立 | 非単元に対する二つの規約が整合する
$\gcd(\nu, q_1) > 1$のとき、法$q_1$の普通の積では$-\nu\tau \notin T$となって$A_\nu = \emptyset$であり、恒等作用と規約する$s_{\mathrm{fin}}(a, \tau)$でも$\tau \in \Phi_a \subseteq \Phi \setminus T$ゆえ基準重み$\kappa(\tau) = \frac{a}{x_1}$が入ります。さらに次の補題(2)よりそもそも$\lambda_1(\nu) = 0$となるため、非単元項の寄与は両側で$0$になります。
:::

<a id="lem-57-2"></a>
> **補題 57.2（剰余類のシフト計数と非単元での重み消滅）**
> 固定した$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$）に対する<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->の許容データにおいて、各$\nu \in \mathbb{N}$に対し$A_\nu := \{\tau \in \Phi_a : -\nu\tau \bmod q_1 \in T\}$とおくと、次が成り立つ。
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
まず$\gcd(\nu, q_1) > 1$のとき、任意の$\tau \in \Phi_a$で$\gcd(-\nu\tau, q_1) \ge \gcd(\nu, q_1) > 1$となるため、$-\nu\tau \bmod q_1 \notin (\mathbb{Z}/q_1\mathbb{Z})^\times$である。$T \subseteq (\mathbb{Z}/q_1\mathbb{Z})^\times$より$A_\nu = \emptyset$（$\#A_\nu = 0$）を得る。

次に$\gcd(\nu, q_1) = 1$かつ$\nu \not\equiv 1 \pmod{q_0}$のとき、任意の$\tau \in \Phi_a$は$\tau \equiv 1 \pmod{q_0}$を満たすから$-\nu\tau \equiv -\nu \not\equiv -1 \pmod{q_0}$となり、$\Phi_-$（したがって$T \subseteq \Phi_-$）に属さないため再び$\#A_\nu = 0$である。

残る$\gcd(\nu, q_1) = 1$かつ$\nu \equiv 1 \pmod{q_0}$の場合を考える。このとき$\nu$は単元群$(\mathbb{Z}/q_1\mathbb{Z})^\times$内に乗法逆元$\nu^{-1}$をもち、$q_0 \mid q_1$より$\nu^{-1} \equiv 1 \pmod{q_0}$を満たす。

そこで乗算写像$\mu_\nu\colon A_\nu \to T$を$\mu_\nu(\tau) := -\nu\tau \bmod q_1$で定め、任意の$t \in T \subseteq \Phi_-$に対して$\tau_t := -\nu^{-1} t \bmod q_1 \in (\mathbb{Z}/q_1\mathbb{Z})^\times$とおく。$t \equiv -1 \pmod{q_0}$より$\tau_t \equiv -1 \cdot (-1) \equiv 1 \pmod{q_0}$、すなわち$\tau_t \in \Phi_a$であり、かつ$-\nu\tau_t \equiv t \pmod{q_1} \in T$ゆえ$\tau_t \in A_\nu$が成り立つ。この$t \mapsto \tau_t$が$\mu_\nu$の逆写像を与えるため$\mu_\nu$は全単射であり、$\#A_\nu = \#T$である。

**(2)**
$\gcd(\nu, q_1) > 1$とする。$\nu$が素数冪でなければ$\Lambda(\nu) = 0$より直ちに$\lambda_1(\nu) = 0$である。よって$\nu = p^k$（$p \in \mathcal{P},\ k \in \mathbb{N}$）かつ$p \mid q_1$の場合を考えればよい。

<!--ref:behrend-iwasawa-tower#prop-51-1|第{n}章 命題 {n}.1-->[第51章 命題 51.1](./ch51-behrend-sphere-and-iwasawa-tower.md#prop-51-1)<!--/ref--> (2)より$q_1$の素因子集合は$q_0$のそれと一致するため、$p \mid q_0$である。<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref--> (2)により$q_0$を割るすべての素数は$K = \mathbb{Q}(\sqrt{-d})$で分解し、$\chi_K(p) = +1$を満たす（実際$p = 2$では$d \equiv 7 \pmod 8$より$\chi_K(2) = 1$、奇素数$p \mid q_0$では$-d \equiv 1 \pmod p$より$\left(\frac{p}{d}\right) = \left(\frac{-d}{p}\right) = 1$）。

よって完全乗法性からすべての$k \ge 1$で$\chi_K(p^k) = 1$となり、$\lambda_1(p^k) = (\log p)(1 - 1) = 0$を得る。したがって非単元の場合は$\lambda_1(\nu)\#A_\nu = 0 = \#T\,\lambda_{q_0}(\nu)$、単元の場合は(1)より$\#A_\nu = \#T\,\mathbf{1}_{\nu \equiv 1 \pmod{q_0}}$となり、すべての$\nu \in \mathbb{N}$で$\lambda_1(\nu)\#A_\nu = \#T\,\lambda_{q_0}(\nu)$が成り立つ。$\blacksquare$

### 二尺度分解公式と単一残差$R_{q_0}(x)$の上界

補題 57.2 により、合計残差$R$は$R_{q_0}(x)$、$R_{q_0}(x_1)$、$R_1(x_1)$の3項へ厳密に分解される。次の定理はサーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.Data.totalRemainder_eq`および`New.Data.primeRemainder_le`に対応する。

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
まず$\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau)$を計算する。<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->では、$1 \le \nu \le a$と$\tau \in \Phi_a$の組について、$\gcd(\nu, q_1) = 1$かつ$-\nu\tau \bmod q_1 \in T$（すなわち$\tau \in A_\nu$）のときは重み$\kappa(-\nu\tau) = b = \frac{a}{x}$、$\tau \in \Phi_a \setminus A_\nu$のときは基準重み$\frac{a}{x_1}$が入る（非単元では補題 57.2 (2)の$\lambda_1(\nu) = 0$により項が消える）。

そこで$z \in \{x, x_1\}$に対して切り捨て因子を

$$
w_z(\nu) := \left(\frac{a}{\nu} - \frac{a}{z}\right)_+
$$

と略記する。各$\nu \in \{1, \dots, a\}$について、まず全$\tau \in \Phi_a$（$D_s$個）を基準重み$\frac{a}{x_1}$で足し、次に$\tau \in A_\nu$の分だけ差$w_x(\nu) - w_{x_1}(\nu)$を補うと、補題 57.2 (2)の等式$\lambda_1(\nu)\#A_\nu = \#T\,\lambda_{q_0}(\nu)$より

$$
\begin{aligned}
\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau)
&= \sum_{1 \le \nu \le a} \lambda_1(\nu)\Bigl\{D_s w_{x_1}(\nu) + \#A_\nu\bigl(w_x(\nu) - w_{x_1}(\nu)\bigr)\Bigr\} \\
&= D_s \sum_{1 \le \nu \le a} \lambda_1(\nu) w_{x_1}(\nu) \\
&\quad + \#T \sum_{1 \le \nu \le a} \lambda_{q_0}(\nu) w_x(\nu) \\
&\quad - \#T \sum_{1 \le \nu \le a} \lambda_{q_0}(\nu) w_{x_1}(\nu)
\end{aligned}
$$

となる。

許容データでは$1 \le x \le x_1 \le a$であるから、<!--ref:main-inequality#sec-57-2|§{n}.2-->[§57.2](#sec-57-2)<!--/ref-->で導いた切り捨て和の変換式を$z = x$および$z = x_1$に代入すると、定数$c_{q_0}$が$\#T(c_{q_0} - c_{q_0}) = 0$と相殺し、

$$
\begin{aligned}
\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau)
&= a D_s\bigl(R_1(x_1) + \log x_1 + c_1\bigr) \\
&\quad + a\#T\left(R_{q_0}(x) - R_{q_0}(x_1) + \frac{\log x - \log x_1}{\varphi(q_0)}\right)
\end{aligned}
$$

が得られる。

一方、基準の主要項$s_{\mathrm{main}}$は<!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref--> (3)より

$$
\begin{aligned}
s_{\mathrm{main}} &= a\left(\log\frac{a}{\bar{\kappa}} + c_1\right), \\
\log\bar{\kappa} &= \frac{1}{f}\sum_{\sigma \in \Phi} \log\kappa(\sigma)
\end{aligned}
$$

である。ここで$T$上で$\kappa(\sigma) = \frac{a}{x}$、$\Phi \setminus T$上で$\kappa(\sigma) = \frac{a}{x_1}$であり、<!--ref:behrend-iwasawa-tower#prop-51-1|第{n}章 命題 {n}.1-->[第51章 命題 51.1](./ch51-behrend-sphere-and-iwasawa-tower.md#prop-51-1)<!--/ref--> (4)より$\#\Phi = \varphi(q_1) = f = D_s\,\varphi(q_0)$かつ$\#\Phi_a = D_s$であるから、

$$
\begin{aligned}
\#\Phi_a\,s_{\mathrm{main}}
&= D_s \cdot \frac{a}{f}\Bigl\{\#T(\log x + c_1) \\
&\qquad + (f - \#T)(\log x_1 + c_1)\Bigr\} \\
&= \frac{a}{\varphi(q_0)}\Bigl\{D_s\,\varphi(q_0)(\log x_1 + c_1) \\
&\qquad + \#T(\log x - \log x_1)\Bigr\} \\
&= a\left\{D_s(\log x_1 + c_1) + \frac{\#T}{\varphi(q_0)}(\log x - \log x_1)\right\}
\end{aligned}
$$

となる。$\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau)$から$\#\Phi_a\,s_{\mathrm{main}}$を引くと、$\log x_1$、$\log x$、および$c_1$の項がすべて相殺して式`(57.2)`を得る。

**(2)**
<!--ref:main-inequality#thm-57-1|定理 {n}.1-->[定理 57.1](#thm-57-1)<!--/ref-->の式`(57.1)`と式`(57.2)`を結び、$a > 0,\ m > 0$で割ると、

$$
\#T\bigl(R_{q_0}(x) - R_{q_0}(x_1)\bigr) + D_s R_1(x_1) \le \frac{f(\log b)^5}{m}
$$

となる。許容データ（<!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->）は$\#T\log b \ge D_s > 0$（とくに$\#T > 0$かつ$\frac{D_s}{\#T} \le \log b$）を満たすため、正数$\#T$で両辺を割り、$f = D_s\,\varphi(q_0)$と$\frac{D_s}{\#T} \le \log b$を用いれば、

$$
\begin{aligned}
R_{q_0}(x)
&\le \frac{D_s\,\varphi(q_0)(\log b)^5}{\#T\,m} + R_{q_0}(x_1) - \frac{D_s}{\#T}R_1(x_1) \\
&\le \frac{\varphi(q_0)(\log b)^6}{m} \\
&\quad + \lvert R_{q_0}(x_1)\rvert + (\log b)\lvert R_1(x_1)\rvert
\end{aligned}
$$

が得られ、式`(57.3)`が証明された。$\blacksquare$

式`(57.3)`の右辺を眺めてみよう。第1項は$m \ge \sqrt{x}$と$\log b \le 2x^\varepsilon$によって$O(x^{-1/2 + 6\varepsilon})$へと減衰する。これに対し、残る2つの項$\lvert R_{q_0}(x_1)\rvert$と$\lvert R_1(x_1)\rvert$には絶対値が付いている。次節（<!--ref:main-inequality#sec-57-4|§{n}.4-->[§57.4](#sec-57-4)<!--/ref-->）では、$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$という巨大な第2尺度を活かして無条件の対数任意冪評価から$\lvert R_{q_0}(x_1)\rvert \le x^{-2}$および$\lvert R_1(x_1)\rvert \le x^{-2}$を得て、係数$\log b \le 2x^\varepsilon$付きの項も$(\log b)\lvert R_1(x_1)\rvert \le 2x^{\varepsilon - 2}$へと押し潰す。

---

<a id="sec-57-4"></a>
## §57.4 無条件の対数冪評価と実数への補間

::: prereq
### 二次ひねり残差$R_q(u)$の定義 | <!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->
$u \ge 1$における残差$R_q(u)$と重み$\lambda_q(\nu)$の定義。

### 許容データの尺度条件と存在 | <!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-51-3|定理 {n}.3-->[定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->
自然数$x$に対する許容データの存在と、$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$および$m \ge \sqrt{x},\ \log b \le 2x^\varepsilon$の条件。

### 単一残差$R_{q_0}(x)$の二尺度上界 | <!--ref:main-inequality#thm-57-2|§{n}.3 定理 {n}.2-->[§57.3 定理 57.2](#thm-57-2)<!--/ref-->
閾値$X_0'$以上の自然数$x \ge X_0'$に対する上界$R_{q_0}(x) \le \frac{\varphi(q_0)(\log b)^6}{m} + \lvert R_{q_0}(x_1)\rvert + (\log b)\lvert R_1(x_1)\rvert$。
:::

ここで循環論法を避けるための境界線を引いておく必要がある。最終目標は$R_{q_0}(u)$の冪型の片側上界$u^{\beta - 1}$（$\beta < 1$）からGRHを導くことであるから、補助尺度の誤差項$\lvert R_{q_0}(x_1)\rvert$や$\lvert R_1(x_1)\rvert$を抑える際にGRHや任意の冪減衰を仮定してはならない。

使えるのは、GRHを仮定しない無条件の評価だけである。サーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）では、一般の奇素数$d$（指標$\left(\frac{n}{d}\right)$を用いる）、$\gcd(q, d) = 1$なる固定法$q \in \mathbb{N}$、および任意の自然数$B \in \mathbb{N}$に対し、$q, d, B$に依存する閾値以上のすべての実数$u$で

$$
\lvert R_q(u)\rvert \le \frac{1}{(\log u)^B}
$$

が成り立つことを宣言`New.eventually_abs_primeRemainder_le`として証明している。これはディリクレ$L$関数に対する無条件の定量的な無零点領域と対数微分の上界を用い、ラプラス変換へのタウバー型定理から導かれる評価であり、$\zeta(s)$単体を扱った<!--ref:pnt#thm-25-2|第{n}章 定理 {n}.2-->[第25章 定理 25.2](./ch25-pnt-and-classical-wall.md#thm-25-2)<!--/ref-->の直接の帰結ではない。本書ではこの無条件の対数任意冪評価を、<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->の設定に合わせて素数$d \equiv 7 \pmod 8$に限定し、証明せずに用いる。

### なぜ対数の任意冪だけで$x^{-2}$が得られるのか

対数の任意冪$(\log u)^{-B}$は、$u$そのものの冪に比べれば遥かに弱い減衰にすぎない（<!--ex:main-inequality#exr-57-3|問題 {n}.3-->[問題 57.3](../exercises/ex57.md#exr-57-3)<!--/ex--> (1)で確かめる通り、この対数評価を使う限りいかなる多項式尺度$u = x^A$を選んでも$x^{-1/2 + 6\varepsilon}$には届かない）。ところが第2尺度$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$であれば、対数$\log x_1$が$x$の正の冪$x^{\varepsilon/12}$以上になるため、$B \ge 24/\varepsilon$という十分大きな自然数$B$を1つ選ぶだけで$x^{-2}$という十分な冪減衰が手に入る。この計算を命題として確立しよう（[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.eventually_primeRemainder_natCast_le`に対応する）。

<a id="prop-57-1"></a>
> **命題 57.1（十分大きな自然数$x$における残差$R_{q_0}(x)$の冪上界）**
> $18480 \mid q_0$なる正整数$q_0$、素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$、および$0 < \varepsilon < \frac{1}{100}$を固定する。このとき、$(q_0, d, \varepsilon)$に依存する閾値$X_1 = X_1(q_0, d, \varepsilon) \in \mathbb{N}$が存在して、すべての自然数$x \ge X_1$に対して
>
> $$
> R_{q_0}(x) \le \bigl(64\varphi(q_0) + 3\bigr)x^{-1/2 + 6\varepsilon}
> \tag{57.4}
> $$
>
> が成り立つ。

**証明.**
まず床関数を含む$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$の下界を確認する。$x \ge 2^{12/\varepsilon}$のとき$x^{\varepsilon/12} \ge 2$であるから、$x^{\varepsilon/6} = (x^{\varepsilon/12})^2 \ge 2x^{\varepsilon/12} \ge 4 > 2\log 2$が成り立ち、$\exp(x^{\varepsilon/6}) \ge e^4 > 2$および$\frac{1}{2}x^{\varepsilon/6} \ge x^{\varepsilon/12}$を得る。任意の実数$t \ge 2$に対し$\lfloor t\rfloor > t - 1 \ge \frac{t}{2}$であるから、$x \ge 2^{12/\varepsilon}$では

$$
\begin{aligned}
x_1 = \bigl\lfloor\exp(x^{\varepsilon/6})\bigr\rfloor
&\ge \frac{1}{2}\exp(x^{\varepsilon/6}) \\
&= \exp(x^{\varepsilon/6} - \log 2) \\
&\ge \exp\!\left(\frac{1}{2}x^{\varepsilon/6}\right) \ge \exp(x^{\varepsilon/12})
\end{aligned}
$$

が成り立つ。両辺の自然対数をとれば$\log x_1 \ge x^{\varepsilon/12} \ge 2$を得る。

ここで自然数$B := \lceil 24/\varepsilon\rceil \in \mathbb{N}$とおく（$B \ge 24/\varepsilon > 0$）。固定した$q_0, d$（$d \equiv 7 \pmod 8$かつ$\gcd(q_0, d) = \gcd(1, d) = 1$）とこの$B$に対して`New.eventually_abs_primeRemainder_le`を$q = q_0$および$q = 1$へ適用すると、閾値$U_0 = U_0(q_0, d, \varepsilon) \ge 2$が存在して、$u \ge U_0$を満たすすべての実数$u$で$\lvert R_{q_0}(u)\rvert \le (\log u)^{-B}$および$\lvert R_1(u)\rvert \le (\log u)^{-B}$が成り立つ。

そこで$X_1 \in \mathbb{N}$を、<!--ref:main-inequality#thm-57-2|定理 {n}.2-->[定理 57.2](#thm-57-2)<!--/ref-->の閾値$X_0'$以上、$2^{12/\varepsilon}$以上、かつ$x \ge X_1 \implies x_1 \ge U_0$を満たすように選ぶ（$x_1 \ge \exp(x^{\varepsilon/12}) \to \infty$ゆえ有限の閾値で実現する）。すると$x \ge X_1$なるすべての自然数$x$に対して、

$$
\begin{aligned}
\lvert R_{q_0}(x_1)\rvert &\le (\log x_1)^{-B} \le (x^{\varepsilon/12})^{-24/\varepsilon} = x^{-2}, \\
\lvert R_1(x_1)\rvert &\le (\log x_1)^{-B} \le x^{-2}
\end{aligned}
$$

が成り立つ。

他方、許容データの尺度条件$m \ge \sqrt{x} = x^{1/2}$および$\log b \le 2x^\varepsilon$を式`(57.3)`に代入し、$x \ge 1$より$x^{-2} \le x^{-1/2 + 6\varepsilon}$かつ$x^{\varepsilon - 2} \le x^{-1/2 + 6\varepsilon}$であることに注意すると、すべての自然数$x \ge X_1$に対し

$$
\begin{aligned}
R_{q_0}(x)
&\le \frac{\varphi(q_0)(2x^\varepsilon)^6}{x^{1/2}} + x^{-2} + (2x^\varepsilon)x^{-2} \\
&= 64\varphi(q_0)x^{-1/2 + 6\varepsilon} + x^{-2} + 2x^{\varepsilon - 2} \\
&\le \bigl(64\varphi(q_0) + 3\bigr)x^{-1/2 + 6\varepsilon}
\end{aligned}
$$

が得られ、式`(57.4)`が証明された。$\blacksquare$

### 離散点から実数点への直接補間

<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の帰着定理（<!--ref:dirichlet-grh#thm-41-3|定理 {n}.3-->[定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->）は十分大きな**すべての実数$u \ge X_d$**について$R_{q_0}(u) \le u^{\beta - 1}$を要求する一方、命題 57.1 が与えたのは自然数$x \in \mathbb{N}$上の評価である。許容データ（<!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->）は自然数$x$に対して組まれているため、離散の構成へ実数を直接代入しない<!--mn:mn-57-4-->ことが重要になる。

::: margin mn-57-4 | 離散パラメータと連続変数の分離 | 離散の構成へ実数を直接代入しない
テータリフト鎖の許容データでは$a = xb$や合同類・素数選択が整数変数に依拠しています。そのため実数$u$をそのまま許容データへ入れることはせず、まず整数$x = \lfloor u\rfloor$で命題 57.1 を適用したうえで、$u$と$x$の差を$R_{q_0}$の定義式から直接補間します。
:::

実数$u \ge 2$に対し$x := \lfloor u\rfloor$とおくと、たとえば$u = 4.5$では$x = 4$となり、$4 < \nu \le 4.5$を満たす整数$\nu$は存在しない。この仕組みを初等的な補間不等式として確かめよう。

<a id="lem-57-3"></a>
> **補題 57.3（自然数点から実数点への直接補間評価）**
> 素数$d \equiv 7 \pmod 8$と$\gcd(q_0, d) = 1$なる正整数$q_0 \in \mathbb{N}$をとる。任意の実数$u \ge 2$に対して$x := \lfloor u\rfloor \in \mathbb{N}$とおくと、$x \ge 2$および$x \ge \frac{u}{2}$が成り立ち、さらに
>
> $$
> \begin{aligned}
> R_{q_0}(u) - R_{q_0}(x)
> &= \left(\frac{1}{x} - \frac{1}{u}\right)\sum_{1 \le \nu \le x} \lambda_{q_0}(\nu) - \frac{\log(u/x)}{\varphi(q_0)} \\
> &\le \frac{2\log x}{x}
> \end{aligned}
> $$
>
> が成り立つ。

**証明.**
$u \ge 2$より$x = \lfloor u\rfloor \ge 2$であり、$u < x + 1 \le 2x$より$x \ge \frac{u}{2}$を得る。整数$\nu \in \mathbb{N}$については$\nu \le u \iff \nu \le \lfloor u\rfloor = x$が成り立つため、$R_{q_0}(u)$の和と$R_{q_0}(x)$の和はまったく同じ添字集合$\{1, \dots, x\}$を走る。

したがって定義式を辺々引くと定数$c_{q_0}$が消え、

$$
R_{q_0}(u) - R_{q_0}(x) = \left(\frac{1}{x} - \frac{1}{u}\right)\sum_{1 \le \nu \le x} \lambda_{q_0}(\nu) - \frac{\log(u/x)}{\varphi(q_0)}
$$

となる。ここで$u \ge x$ゆえ$\log(u/x) \ge 0$、すなわち$-\frac{\log(u/x)}{\varphi(q_0)} \le 0$であり、また$0 \le u - x < 1$と$u \ge x$から

$$
0 \le \frac{1}{x} - \frac{1}{u} = \frac{u - x}{xu} \le \frac{1}{x^2}
$$

が成り立つ。さらに各$1 \le \nu \le x$で$\Lambda(\nu) \le \log\nu \le \log x$、$0 \le 1 - \chi_{-d}(\nu) \le 2$、$\mathbf{1}_{\nu \equiv 1 \pmod{q_0}} \le 1$ゆえ$\lambda_{q_0}(\nu) \le 2\log x$となり、総和は$0 \le \sum_{1 \le \nu \le x} \lambda_{q_0}(\nu) \le 2x\log x$で抑えられる。以上を合わせると、

$$
R_{q_0}(u) - R_{q_0}(x) \le \frac{1}{x^2}(2x\log x) = \frac{2\log x}{x}
$$

が得られ、補題が証明された。$\blacksquare$

### 定数$1$を伴う実数上の片側上界

命題 57.1 と補題 57.3 を合わせ、さらに十分大きな$u$の余力で前置定数を$1$に吸収すれば、<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の帰着定理が要求する実数$u$上の片側上界が得られる（[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.eventually_primeRemainder_le_rpow`に対応する）。

<a id="thm-57-3"></a>
> **定理 57.3（十分大きなすべての実数$u$における残差$R_{q_0}(u)$の片側上界）**
> $18480 \mid q_0$なる正整数$q_0 \in \mathbb{N}$、$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$を満たす素数$d \in \mathcal{P}$、および実数$\beta \in (\frac{1}{2}, 1)$を任意に固定する。このとき、`New.eventually_abs_primeRemainder_le`と<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->・定理B・定理A・定理Cを用いると、$(q_0, d, \beta)$に依存する閾値$X_d = X_d(q_0, d, \beta) \ge 1$が存在して、すべての実数$u \ge X_d$に対して
>
> $$
> R_{q_0}(u) \le u^{\beta - 1}
> \tag{57.5}
> $$
>
> が成り立つ。

**証明.**
$\beta \in (\frac{1}{2}, 1)$より$\beta - \frac{1}{2} > 0$である。そこで正の実数$\varepsilon$を

$$
\varepsilon := \frac{1}{2}\min\!\left(\frac{1}{100},\ \frac{\beta - \frac{1}{2}}{6}\right)
$$

と選んで固定すると、$0 < \varepsilon < \frac{1}{100}$かつ$6\varepsilon < \beta - \frac{1}{2}$が成り立つ。指数$t := -\frac{1}{2} + 6\varepsilon$とおけば、

$$
-1 < -\frac{1}{2} < t < \beta - 1 < 0
$$

である（とくに$t \in (-1, 0)$かつ$\beta - 1 - t > 0$）。

この$(q_0, d, \varepsilon)$に対して命題 57.1 を適用し、閾値$X_1 = X_1(q_0, d, \varepsilon) \in \mathbb{N}$（必要なら$\max(X_1, 2)$に置き換えて$X_1 \ge 2$とする）をとる。実数$u \ge X_1$を任意にとり、$x := \lfloor u\rfloor \in \mathbb{N}$とおくと$x \ge X_1 \ge 2$かつ$x \ge \frac{u}{2}$が成り立つ。$t < 0$かつ$-t < 1$より

$$
x^t \le \left(\frac{u}{2}\right)^t = 2^{-t} u^t \le 2 u^t
$$

であり、また$u \ge x$より$\log x \le \log u$、$x \ge \frac{u}{2}$より$\frac{1}{x} \le \frac{2}{u}$である。

したがって命題 57.1 の式`(57.4)`と補題 57.3 を組み合わせると、すべての実数$u \ge X_1$に対して

$$
\begin{aligned}
R_{q_0}(u)
&= R_{q_0}(x) + \bigl(R_{q_0}(u) - R_{q_0}(x)\bigr) \\
&\le \bigl(64\varphi(q_0) + 3\bigr)x^t + \frac{2\log x}{x} \\
&\le \bigl(128\varphi(q_0) + 6\bigr)u^t + \frac{4\log u}{u}
\end{aligned}
$$

が成り立つ。

ここで$t > -1$ゆえ$\delta_1 := t + 1 > 0$とおく。任意の$u \ge 1$に対し$v := u^{\delta_1} \ge 1$へ基本不等式$\log v \le v$を適用すると、$\log u \le \frac{1}{\delta_1} u^{\delta_1} = \frac{1}{t + 1} u^{t + 1}$、したがって

$$
\frac{4\log u}{u} \le \frac{4}{t + 1} u^t
$$

が成り立つ。そこで定数$K := 128\varphi(q_0) + 6 + \frac{4}{t + 1} > 0$および$\delta_0 := \beta - 1 - t > 0$とおけば、すべての$u \ge X_1$で

$$
R_{q_0}(u) \le K u^t = K u^{-\delta_0} u^{\beta - 1}
$$

と抑えられる。最後に$X_d := \max(X_1,\ K^{1/\delta_0}) \ge 1$と定めれば、すべての実数$u \ge X_d$に対して$K u^{-\delta_0} \le 1$となり、式`(57.5)`が証明された。$\blacksquare$

閾値$X_d$が$q_0, d, \beta$のすべてに依存し得ることは、次節（<!--ref:main-inequality#sec-57-5|§{n}.5-->[§57.5](#sec-57-5)<!--/ref-->）で適用する<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の帰着定理（<!--ref:dirichlet-grh#thm-41-3|定理 {n}.3-->[定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->および<!--ref:dirichlet-grh#cor-41-1|系 {n}.1-->[系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->）の仮定と完全に一致している。

---

<a id="sec-57-5"></a>
## §57.5 ディリクレ$L$関数のGRHとリーマン予想の帰着完結

::: prereq
### リーマンゼータ関数の非自明零点とリーマン予想 | <!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->
$\zeta(s)$の非自明零点がすべて$\operatorname{Re}(\rho) = \frac{1}{2}$を満たすというリーマン予想の定式化。

### ランダウの正値性定理と算術級数定理 | <!--ref:landau-positivity#thm-35-1|第{n}章 定理 {n}.1-->[第35章 定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref-->・<!--ref:primes-in-progressions#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#thm-39-2)<!--/ref-->
非負尾部積分の収束軸上の実点特異性と、既約剰余類に属する素数の無限性。

### ディリクレ$L$関数の零点配置とGRHの同値条件 | <!--ref:dirichlet-grh#def-41-1|第{n}章 定義 {n}.1-->[第41章 定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->・<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-1|定理 {n}.1-->[定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->
誘導元の原始指標との零点関係、関数等式と共役対称性、および全$\beta \in (\frac{1}{2}, 1)$の$\operatorname{Re}(s) > \beta$無零点性との同値。

### メリン表示・同時非消滅と片側帰着 | <!--ref:dirichlet-grh#lem-41-1|第{n}章 補題 {n}.1-->[第41章 補題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#lem-41-1)<!--/ref-->・<!--ref:dirichlet-grh#prop-41-2|命題 {n}.2-->[命題 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-2)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-2|定理 {n}.2-->[定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-3|定理 {n}.3-->[定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->・<!--ref:dirichlet-grh#cor-41-1|系 {n}.1-->[系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->
$L^*$の正則化、$I_{q_0}(s)$の$s = 1$での除去可能性と留数公式、良い素数$d$を選ぶ同時非消滅定理、および$q_0 = 18480 q'$への帰着。

### 補助法$18480 \mid q_0$の分解条件と実数上の片側上界 | <!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#lem-51-3|第{n}章 補題 {n}.3-->[第51章 補題 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#lem-51-3)<!--/ref-->・<!--ref:main-inequality#thm-57-3|§{n}.4 定理 {n}.3-->[§57.4 定理 57.3](#thm-57-3)<!--/ref-->
$18480 \mid q_0$のもとでの素数分解と$2$-進条件、および各素数$d \equiv d_0 \pmod{q_0}$ごとの$R_{q_0}(u) \le u^{\beta - 1}$。
:::

いよいよ第V部（<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）で準備した帰着機構と、前節の<!--ref:main-inequality#thm-57-3|定理 {n}.3-->[定理 57.3](#thm-57-3)<!--/ref-->を接続する地点へ到達した。本節では、ここで3つの問い——「なぜ$1$個の素数$d$では足りないのか」「なぜ片側だけでよいのか」「なぜ法$18480$が関わるのか」——に答えを与えたうえで、ディリクレGRHとリーマン予想への帰着を完結させる。

### なぜ基準類$d_0 = q_0/2 - 1$に属する「すべての素数$d$」が必要なのか

任意の対象法$q' \in \mathbb{N}$に対し、<!--ref:dirichlet-grh#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->では

$$
\begin{aligned}
q_0 &:= 18480 q', \\
d_0 &:= \frac{q_0}{2} - 1 = 9240 q' - 1
\end{aligned}
$$

とおく。$18480 = 16 \times 1155 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$であるから$18480 \mid q_0$（とくに$8 \mid q_0$）が成り立ち、$d_0 \equiv 7 \pmod 8$かつ$q_0 - 2d_0 = 2$ゆえ$\gcd(d_0, q_0) = 1$である。

ここで$d_0$自身は素数とは限らない。たとえば$q' = 2$では$q_0 = 36960$・$d_0 = 18479 = 17 \times 1087$と合成数になるが、$\gcd(d_0, q_0) = 1$と算術級数定理（<!--ref:primes-in-progressions#thm-39-2|第{n}章 定理 {n}.2-->[第39章 定理 39.2](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#thm-39-2)<!--/ref-->）により剰余類$d \equiv d_0 \pmod{q_0}$には無数の素数が含まれる（$q' = 2$なら$18479 + 36960 = 55439$が素数である）。

さらに$q' = 1$のように$d_0 = 9239$自身が素数であっても、この帰着の論法ではあらかじめ$1$個の素数$d$を固定した評価だけでは足りない。その理由は<!--ref:dirichlet-grh#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->の量化の順序にある。

任意の実数$\beta \in (\frac{1}{2}, 1)$と、$\operatorname{Re}(\rho) > \beta$かつ$\rho \ne 1$を満たす零点候補$\rho$が与えられたとき、同定理は高さ$H_0 := \lvert\operatorname{Im}(\rho)\rvert \ge 0$を先に見てから良い素数$d \equiv d_0 \pmod{q_0}$を1つ選び、領域$\{\operatorname{Re}(s) \ge \beta,\ \lvert\operatorname{Im}(s)\rvert \le H_0\}$内の**すべての点$s$**と**すべての指標$\psi \bmod q_0$**に対して同時に$L(s, \psi\chi_{-d}) \ne 0$、すなわち$N_{\mathrm{tw}}(s) = 0$を保証する。$1$つ固定した$d$だけではあらゆる高さ$H_0$にわたる同時非消滅が保証されないため、<!--ref:main-inequality#thm-57-3|定理 {n}.3-->[定理 57.3](#thm-57-3)<!--/ref-->を「$d \equiv d_0 \pmod{q_0}$を満たす各素数$d$ごとに閾値$X_d$（$d$に依存してよい）をもつ」形で証明しておく必要があったのである。

### 片側評価・法$18480$・主指標と$\zeta(s)$の仕組み

残る問いにもこれまでの証明に沿って答えよう。

第1に、**なぜ上からの片側評価$R_{q_0}(u) \le u^{\beta - 1}$だけで十分なのか**。<!--ref:dirichlet-grh#thm-41-3|第{n}章 定理 {n}.3-->[第41章 定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->の核心を辿ると、$A(u) := u\bigl(u^{\beta - 1} - R_{q_0}(u)\bigr)$（$u \ge 1$；$u \ge X_d$で$A(u) \ge 0$）に対し、まず$\operatorname{Re}(s) > 1$において$[1, \infty)$全体のメリン変換を

$$
M_A(s) := \int_1^\infty A(u)u^{-s - 1}\,du = \frac{1}{s - \beta} - I_{q_0}(s)
$$

と表す。積分を有限区間$[1, X_d]$と尾部$[X_d, \infty)$に分ければ、有限区間分は$\mathbb{C}$上の整関数であり、非負尾部の収束軸は$\sigma_c \le 1$を満たし、右辺の有理型接続は収束領域$\operatorname{Re}(s) > \sigma_c$で積分に一致する。

もし$\sigma_c > \beta$であったと仮定すると、<!--ref:landau-positivity#thm-35-1|第{n}章 定理 {n}.1-->[第35章 定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref-->により実点$s = \sigma_c$で$I_{q_0}(s)$が極をもたねばならない。ここで<!--ref:dirichlet-grh#prop-41-2|第{n}章 命題 {n}.2-->[第41章 命題 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-2)<!--/ref--> (3)の$H(1) = c_{q_0}$により$s = 1$は$I_{q_0}(s)$の除去可能特異点であるため（<!--ref:dirichlet-grh#lem-41-1|同章 補題 {n}.1-->[同章 補題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#lem-41-1)<!--/ref--> (2)は各$L^*$の正則化を担う）、$\beta < \sigma_c < 1$となる。

さらに$s = \sigma_c$は$\operatorname{Im}(\sigma_c) = 0 \le H_0$より$N_{\mathrm{tw}}(\sigma_c) = 0$かつ極ゆえ$N_{\mathrm{un}}(\sigma_c) \ge 1$であるから、<!--ref:dirichlet-grh#prop-41-2|命題 {n}.2-->[命題 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-2)<!--/ref--> (3)の留数公式により

$$
\operatorname{Res}_{s = \sigma_c} I_{q_0}(s) = \frac{N_{\mathrm{un}}(\sigma_c) - N_{\mathrm{tw}}(\sigma_c)}{\varphi(q_0)\,\sigma_c(1 - \sigma_c)} > 0
$$

となる。すると右辺$\frac{1}{s - \beta} - I_{q_0}(s)$の$s = \sigma_c$での留数は負になり、$\sigma \to \sigma_c+$で$M_A(\sigma) \to -\infty$へ発散する。一方で非負尾部$A(u) \ge 0$（$u \ge X_d$）の積分はそのような$-\infty$発散を許さないため矛盾が生じる（逆向きの下界$R_{q_0}(u) \ge -u^{\beta - 1}$で矛盾が起きない理由は<!--ex:main-inequality#exr-57-4|問題 {n}.4-->[問題 57.4](../exercises/ex57.md#exr-57-4)<!--/ex--> (2)で確かめる）。

したがって$\sigma_c \le \beta$が従い、$\operatorname{Re}(s) > \beta$では$M_A(s)$、ゆえに$I_{q_0}(s)$は正則である。選んだ高さ$H_0$内の零点候補$\rho$（$\operatorname{Re}(\rho) > \beta,\ \rho \ne 1$）では$N_{\mathrm{tw}}(\rho) = 0$であるから、留数公式は$N_{\mathrm{un}}(\rho) = 0$を強制し、すべての$\psi \bmod q_0$で$L(\rho, \psi) \ne 0$が導かれる。

第2に、**なぜ$\zeta(s)$を調べるのにも補助法$18480 = 2^4 \cdot 3 \cdot 5 \cdot 7 \cdot 11$が関わるのか**。<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->〜<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->で構成した許容データと連鎖テータリフトは、$18480 \mid q_0$と$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$によって多くの局所・合同条件を一括して満たすよう組まれている。

たとえば$v := \nu_2(q_0) \ge 4$（$16 \mid q_0$）のもとでは、<!--ref:behrend-iwasawa-tower#lem-51-3|第{n}章 補題 {n}.3-->[第51章 補題 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#lem-51-3)<!--/ref--> (1)において$g = 1 + 3\ell_0 q_0$が$\nu_2(g - 1) = v \ge 2$を満たし、$g \bmod 2^{s+v}$および$g \bmod q_1$の乗法位数がちょうど$2^s$に定まる。これとは別に、<!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref--> (2)では$16 \mid q_0$から$\frac{q_0}{2}$が$8$の倍数となって$d \equiv 7 \pmod 8$が従い、素数$2$が$K = \mathbb{Q}(\sqrt{-d})$で分解する。さらに$q_0$の各奇素因数$p$も$p \mid \frac{q_0}{2}$より$-d \equiv 1 \pmod p$を満たして$K$で分解するため、$p \mid q_0$なる全素数の分解が<!--ref:main-inequality#lem-57-2|補題 {n}.2-->[補題 57.2](#lem-57-2)<!--/ref--> (2)の非単元消滅を支える（[`[Ser26]`](../references/bibliography.md#bib-ser26)の鎖構成でこれらを一括して満たす補助倍数として$18480$を用いている）。

任意の法$q' \in \mathbb{N}$は$q_0 = 18480 q'$を割り切るから、$\chi \bmod q'$を法$q_0$の指標$\psi(n) = \chi_{0, q_0}(n)\chi(n)$へ誘導すると、両者は同じ導手$f$と原始指標$\chi^*$を共有する。誘導で掛かる有限オイラー因子

$$
\prod_{\substack{p \in \mathcal{P} \\ p \mid q_0,\ p \nmid f}} \bigl(1 - \chi^*(p)p^{-s}\bigr)
$$

の零点はすべて$\lvert p^{-s}\rvert = 1$すなわち虚軸$\operatorname{Re}(s) = 0$上にあるため、$\operatorname{Re}(s) > 0\ (s \ne 1)$の零点を隠さない（<!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (3)）。

第3に、**$q' = 1$における主指標$L(s, \chi_{0, 18480})$と$\zeta(s)$の関係**を確認しよう。$q' = 1$では本来の対象は$L(s, \chi_{0, 1}) = \zeta(s)$であるが、補助法$q_0 = 18480$（基準類$d_0 = 9239$）のもとで直接零点が排除されるのは、有限個の素数因子を除いた主指標<!--mn:mn-57-5-->の$L$関数である。

::: margin mn-57-5 | 補助法の主指標とゼータ関数の違い | 有限個の素数因子を除いた主指標
法$18480$の主指標$\chi_{0, 18480}$は$2, 3, 5, 7, 11$のいずれかで割り切れる整数で$0$になるため、$L(s, \chi_{0, 18480})$は$\zeta(s)$に$5$つの有限オイラー因子$(1 - p^{-s})$を掛けた関数になります。$s = 1$の極の留数は$1$から$\frac{16}{77}$へ変わりますが、$0 < \operatorname{Re}(s) < 1$内の零点集合は$\zeta(s)$と完全に一致します。
:::

具体的には、

$$
L(s, \chi_{0, 18480}) = \zeta(s)\prod_{p \in \{2, 3, 5, 7, 11\}} (1 - p^{-s})
$$

であり、$s = 1$では$\zeta(s)$の単純極（留数$1$）も$L(s, \chi_{0, 18480})$の単純極（留数$\frac{\varphi(18480)}{18480} = \frac{16}{77}$）も零点ではない。他方で$s = 0$や虚軸$\operatorname{Re}(s) = 0$上に生じる追加零点はすべて臨界帯$0 < \operatorname{Re}(s) < 1$の外側にあるため（<!--ex:main-inequality#exr-57-4|問題 {n}.4-->[問題 57.4](../exercises/ex57.md#exr-57-4)<!--/ex--> (1)）、$\operatorname{Re}(s) > \beta$における$L(s, \chi_{0, 18480})$の無零点性はそのまま$\zeta(s)$の無零点性を与える。

第4に、**$\operatorname{Re}(s) > \frac{1}{2}$の無零点性から非自明零点について臨界線$\operatorname{Re}(\rho) = \frac{1}{2}$が従う理由**である。すべての$\beta \in (\frac{1}{2}, 1)$で$\operatorname{Re}(s) > \beta\ (s \ne 1)$に零点がなければ$\operatorname{Re}(s) > \frac{1}{2}\ (s \ne 1)$に零点はない。さらに**非自明零点**$\rho$（$0 < \operatorname{Re}(\rho) < 1$；自明な零点や虚軸上の追加零点は$\operatorname{Re}(s) \le 0$に属する）に限れば、原始指標$\chi^* \bmod f$の関数等式と複素共役対称性（<!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (3)・<!--ref:dirichlet-grh#thm-41-1|定理 {n}.1-->[定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->）によって$\rho$と$1 - \overline{\rho}$がともに同じ$L(s, \chi^*)$の非自明零点になるため、$0 < \operatorname{Re}(\rho) < \frac{1}{2}$も排除されて$\operatorname{Re}(\rho) = \frac{1}{2}$のみが残る。

### ディリクレGRHとリーマン予想の帰着の完結

以上で<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の帰着の仮定がすべて揃った。本書が[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）から証明を省いて用いた諸定理と、それらを基に本書で証明した三定理の結合・二尺度分解・実数補間・ランダウ型片側帰着の境界を明確に区別した形で、最終定理を述べよう。

<a id="thm-57-4"></a>
> **定理 57.4（ディリクレ$L$関数の一般化リーマン予想とリーマン予想への帰着の完結）**
> サーナウの短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説[`[Rub26]`](../references/bibliography.md#bib-rub26)）における次の諸結果——
> 1. 二次ひねり族の同時非消滅（<!--ref:dirichlet-grh#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->）、
> 2. 許容データの存在（<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->）、
> 3. <!--ch:theta-lifts..arithmetic-lower-bound-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)〜[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->で用いた定理B・定理A・定理Cの保型および算術的結果、
> 4. <!--ref:main-inequality#sec-57-4|§{n}.4-->[§57.4](#sec-57-4)<!--/ref-->で用いた無条件の対数任意冪誤差評価`New.eventually_abs_primeRemainder_le`
>
> ——を用いると、次が成り立つ。
>
> - **ディリクレ$L$関数の一般化リーマン予想（GRH）**
>   すべての正整数$q' \in \mathbb{N}$とすべてのディリクレ指標$\chi \bmod q'$に対し、$L(s, \chi)$のすべての非自明零点$\rho$（$0 < \operatorname{Re}(\rho) < 1$）は$\operatorname{Re}(\rho) = \frac{1}{2}$を満たす（<!--ref:dirichlet-grh#def-41-1|第{n}章 定義 {n}.1-->[第41章 定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->）。
> - **リーマン予想（RH）**
>   とくに$q' = 1$（$L(s, \chi_{0, 1}) = \zeta(s)$）の場合として、リーマンゼータ関数$\zeta(s)$のすべての非自明零点$\rho$は$\operatorname{Re}(\rho) = \frac{1}{2}$を満たす（<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->）。

**証明.**
任意の対象法$q' \in \mathbb{N}$と任意の実数$\beta \in (\frac{1}{2}, 1)$をとる。<!--ref:dirichlet-grh#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->の通りに

$$
\begin{aligned}
q_0 &:= 18480 q', \\
d_0 &:= \frac{q_0}{2} - 1 = 9240 q' - 1
\end{aligned}
$$

とおくと、$18480 \mid q_0$（とくに$8 \mid q_0$）、$d_0 \equiv 7 \pmod 8$、$\gcd(d_0, q_0) = 1$、および$q' \mid q_0$が成り立つ。

続いて$d \equiv d_0 \pmod{q_0}$を満たす各素数$d \in \mathcal{P}$を任意にとる。この$(q_0, d, \beta)$は<!--ref:main-inequality#thm-57-3|定理 {n}.3-->[定理 57.3](#thm-57-3)<!--/ref-->の仮定を満たすため、$(q_0, d, \beta)$すなわち$(q', \beta, d)$に依存する閾値$X_d \ge 1$が存在して、すべての実数$u \ge X_d$に対し$R_{q_0}(u) \le u^{\beta - 1}$が成り立つ。

これで<!--ref:dirichlet-grh#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->の仮定がすべての$q' \in \mathbb{N}$、すべての$\beta \in (\frac{1}{2}, 1)$、および各素数$d \equiv d_0 \pmod{q_0}$に対して満たされた。したがって同系（内部で<!--ref:dirichlet-grh#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-3|定理 {n}.3-->[定理 41.3](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-3)<!--/ref-->および<!--ref:dirichlet-grh#thm-41-1|定理 {n}.1-->[定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->を経由する）により、ディリクレ$L$関数の一般化リーマン予想、および$q' = 1$の特別場合として$\zeta(s)$のリーマン予想が従う。$\blacksquare$

ここで定理 57.4 が示す範囲と限界を明確に区切っておこう。第1に、本書の論証は前半で構築した解析・整数論・代数的保型形式とランダウ型片側帰着の上に、[`[Ser26]`](../references/bibliography.md#bib-ser26)の形式証明で与えられた諸定理を結合して帰着を完結させたものであり、入力となった全定理を本書の紙幅だけで証明したわけではない。第2に、結論の対象は$\zeta(s)$とすべてのディリクレ$L$関数$L(s, \chi)$に限られ、一般の代数体のデデキントゼータ関数や保型$L$関数に対するGRH（<!--ch:unconditional-consequences-->[第61章](../outline.md#ch-unconditional-consequences)<!--/ch-->以降で射程を整理する）まで自動的に従うわけではない。第3に、Lean 4形式検証の完了と、学術誌での査読やクレイ数学研究所の公式規定に基づく認定とは別の段階に属する（<!--ch:verification-stages-->[第60章](../outline.md#ch-verification-stages)<!--/ch-->で詳しく扱う）。

次章（<!--ch:long-window-comparison-->[第58章](../outline.md#ch-long-window-comparison)<!--/ch-->）では、ここで完走した[`[Ser26]`](../references/bibliography.md#bib-ser26)の二次ひねり経路と対比して、原版解説[`[Rub26]`](../references/bibliography.md#bib-rub26)v2が採る$\zeta(s)$単体の長い窓における主要不等式$(M)$を比較する。

---

<a id="sec-57-6"></a>
## §57.6 演習問題

---

<a id="col-57-01"></a>
::: info 章末余白コラム：1859年の問いから2026年の形式証明へ
1859年11月にベルリン科学アカデミーへ提出された論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)（pp. 671–680）で、リーマンは$s = \frac{1}{2} + it$に関する整関数$\xi(t)$のすべての零点$t$が実数であるという予想（現代の複素変数$s$では$\zeta(s)$の非自明零点がすべて$\operatorname{Re}(s) = \frac{1}{2}$上に並ぶというリーマン予想）を記しつつ、当時は厳密な証明には至らなかったことを書き残した。その後、整関数の分解や素数定理を経て、本章の帰着を直接支えた3つの道具が現代へ連なっている。

第1に、1905年に**エドムント・ランダウ**（Edmund Landau）が発表した非負係数の収束軸上における実点特異性定理（[`[Lan1905]`](../references/bibliography.md#bib-lan1905)）がある。これがなければ、$mR \le 128\mathcal{E}$という絶対値のない片側不等式だけで実極を退ける<!--ref:main-inequality#sec-57-5|§{n}.5-->[§57.5](#sec-57-5)<!--/ref-->の帰着は成り立たなかった。

第2に、1946年に**フェリックス・ベーレント**（Felix A. Behrend）が$3$項等差数列を避けるために構成した高次元球面（[`[Beh1946]`](../references/bibliography.md#bib-beh1946)）がある。これが<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->で不活性素数の軌道衝突を半数以下に抑え、疎集合$T \subseteq \Phi_-$だけで$\kappa = \frac{a}{x}$、$\Phi$全体の残り$\Phi \setminus T$で$\kappa = \frac{a}{x_1}$とおく$2$尺度構成の土台になった。

第3に、**スティーヴン・ラリス**（Stephen Rallis）による1984年のテータリフトの単射性研究（[`[Ral84]`](../references/bibliography.md#bib-ral84)）、および1987年の**イリヤ・ピアテツキ＝シャピロ**（Ilya Piatetski-Shapiro）との二重化法（[`[PSR87]`](../references/bibliography.md#bib-psr87)）と単独講義録の内積公式（[`[Ral87]`](../references/bibliography.md#bib-ral87)）がある。これらが<!--ch:doubling-rallis-->[第55章](./ch55-doubling-method-and-rallis-formula.md)<!--/ch-->でグラム行列式の比をヘッケ$L$値の比へ結び付ける道を開いた。

2026年11月20日、**レヴェント・アルポゲ**（Levent Alpöge）は内部版Claudeとの共同作業により作成した、リーマン予想（RH）およびディリクレ$L$関数の一般化リーマン予想（GRH）のLean 4形式証明と概説ノート`remark.pdf`を公開した（[`[Alp26]`](../references/bibliography.md#bib-alp26)）。翌11月21日にはLean FRO & Mathlib Initiativeの共同声明（[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)）が公表され、この原版コードがエラーなくコンパイルされ、Leanの標準3公理のみを用いて`Mathlib`に登録された`RiemannHypothesis`の命題を論理的に導いていることが確認された。

その4日後の11月25日、**ルーク・サーナウ**（Luke Sernau）は[`[Alp26]`](../references/bibliography.md#bib-alp26)の形式証明を整理・圧縮した短縮・再構成版`grh-lean`を公開し（[`[Ser26]`](../references/bibliography.md#bib-ser26)）、これが本章で辿った主要不等式$(\star)$と二尺度分解・実数補間の骨格を与えている（あわせて**マイケル・ルビンスタイン**[`[Rub26]`](../references/bibliography.md#bib-rub26)による短縮版解説と原版ゼータ専用解説が公開されている）。なお2026年12月4日には**クレイ数学研究所**（Clay Mathematics Institute）が公式声明（[`[CMI26]`](../references/bibliography.md#bib-cmi26)）を出し、計算機による形式検証の完了と人間の数学者による理解・学術的検証とは区別されることを表明した（賞の規定や査読・受容の段階については<!--ch:verification-stages-->[第60章](../outline.md#ch-verification-stages)<!--/ch-->で扱う）。私たちが本章で1行ずつ確かめた$n \le d_T$と$h_{\mathrm{main}} \ge 0$の符号、定数$c_{q_0}$の相殺、床関数の補間評価、そして$\rho \mapsto 1 - \overline{\rho}$の鏡像対称性は、機械が検証した骨格を人間の手で腑に落とす作業そのものである。
:::
