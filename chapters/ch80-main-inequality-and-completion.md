# 第<!--chnum:main-inequality-->80<!--/chnum-->章 三定理の結合と主要不等式$(\star)$——合計残差の二尺度分解

1859年11月、**ベルンハルト・リーマン**（Bernhard Riemann）は論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)（pp. 671–680；<!--ref:riemann-1859#sec-28-1|第{n}章 §{n}.1-->[第28章 §28.1](./ch28-reading-riemann-1859.md#sec-28-1)<!--/ref-->参照）の中で、$s = \frac{1}{2} + it$に対応する完備化関数$\xi(t)$（本書の記号では$\Xi(t) = \xi(\frac{1}{2} + it)$）のすべての零点$t$が実数であろうという予想を記した。これを現代の複素変数$s$へ翻訳すると、ゼータ関数$\zeta(s)$の非自明零点がすべて臨界線$\operatorname{Re}(s) = \frac{1}{2}$上に並ぶという主張になる。数値計算でどれほど多くの零点が臨界線上にあると確かめても、無限に続く残りすべての零点に対する保証にはならない。

零点を1つずつ追う代わりに、**レヴェント・アルポゲ**（Levent Alpöge）らの2026年の証明[`[Alp26]`](../references/bibliography.md#bib-alp26)および、それを短縮・再構成した**ルーク・サーナウ**（Luke Sernau）の短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説は**マイケル・ルビンスタイン**[`[Rub26]`](../references/bibliography.md#bib-rub26)の短縮版解説v1.5.15）では、ある有限次元複素内積空間の一次独立列から定まるグラム行列式の評価に問いを移す。原版[`[Alp26]`](../references/bibliography.md#bib-alp26)の長い窓による経路（<!--ch:long-window-comparison-->[第83章](./ch83-long-window-comparison.md)<!--/ch-->で対比する）とは異なり、本章は[`[Ser26]`](../references/bibliography.md#bib-ser26)の二次ひねり経路を辿る。

この経路で比べるのはベクトル1本ずつの長さではない。複素空間におけるグラム行列式は複素外積ノルムの二乗（実$2n$次元体積の二乗ではない；<!--ref:covolume-simultaneous-index#sec-74-1|第{n}章 §{n}.1-->[第74章 §74.1](./ch74-gram-determinant-and-simultaneous-index.md#sec-74-1)<!--/ref-->）であり、抽出した列$y$の制限テータリフト像$\Theta_1 y$について全$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\det G_\sigma(y) \le \exp(c)$を満たすグラム行列式の対数の上界パラメータ$c$（<!--ref:covolume-simultaneous-index#def-74-2|同章 定義 {n}.2-->[同章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->）と、すべての有限集合$U \subset \mathcal{P}$にわたる同時整化指数の対数和$\sum_{\ell \in U} e_\ell \log\ell$の上界$\delta$（<!--ref:covolume-simultaneous-index#def-74-3|定義 {n}.3-->[定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->）を用い、$c + 2\delta$を上下から突き合わせる。

さらに、この比較から素数冪和の残差へ戻る段階では絶対値による両側評価ではなく片側の上界だけで足り、しかも$\zeta(s)$自身の零点を調べるためにも補助法$18480$と素数$d$の二次ひねりが関わる。本章では[`[Ser26]`](../references/bibliography.md#bib-ser26)から用いる定理群および無条件の対数任意冪誤差評価を土台として受け取り、三定理の結合、二尺度分解、および実数変数への直接補間を本書で証明することで、<!--ref:grh-rh-completion#sec-81-2|第{n}章 §{n}.2-->[第81章 §81.2](./ch81-two-scale-interpolation-and-grh-completion.md#sec-81-2)<!--/ref-->においてディリクレ$L$関数の一般化リーマン予想（GRH）とリーマン予想（RH）への帰着を完結させる。

---

<a id="sec-80-1"></a>
## §80.1 補助尺度条件と余体積主項$h_{\mathrm{main}}$の非負性

::: prereq
### オイラー定数・実非主指標と周期因子 | <!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->・<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->・<!--ref:cm-theta-behrend#sec-66-1|第{n}章 §{n}.1-->[第66章 §66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->・<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref-->
オイラー定数$\gamma_{\mathrm{E}}$、実非主指標の$L(1, \chi_K) > 0$、周期因子$\Omega$の定義、および体判別式$d_E$が非零整数である性質。

### 許容データの条件と存在 | <!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](./ch69-admissible-data-and-scale-parameters.md#prop-69-1)<!--/ref-->・<!--ref:admissible-data-scales#thm-69-1|定理 {n}.1-->[定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->
補助レベル・不活性素数・拡大尺度を揃えた許容データの組、十分大きな自然数$x$における尺度評価、および存在定理。

### 独立列の抽出とグラム行列式・整化指数の対数上界 | <!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->・<!--ref:covolume-simultaneous-index#sec-74-1|第{n}章 §{n}.1-->[第74章 §74.1](./ch74-gram-determinant-and-simultaneous-index.md#sec-74-1)<!--/ref-->・<!--ref:covolume-simultaneous-index#def-74-2|定義 {n}.2-->[定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->・<!--ref:covolume-simultaneous-index#def-74-3|定義 {n}.3-->[定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->・<!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref-->・<!--ref:gram-upper-bound#thm-75-3|定理 {n}.3-->[定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->
複素外積ノルムの二乗としてのグラム行列式、標的空間$\mathcal{H}_0$（次元$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）における$n$本の一次独立列$y$の抽出、主項$h_{\mathrm{main}}$・合計残差$R$の定義、ならびにグラム行列式の対数の上界$c$（$\operatorname{CovolumeLe}(y, c)$）と同時整化指数の対数の上界$\delta$（$\operatorname{IndexLe}(y, \delta)$）（定理A＋B）。

### グラム行列式の算術的下界 | <!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->
同じ一次独立列$y$に対し、グラム行列式の対数の上界$c$と同時整化指数の対数の上界$\delta$の$2$倍の和$c + 2\delta$を下から抑える定理C。
:::

<!--ch:second-moment-preimage..arithmetic-lower-bound-->[第72章](./ch72-second-moment-and-preimage-dimension.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->の主定理は、標的空間$\mathcal{H}_0$から抽出した同じ$n$本の一次独立列$y$に対し、一方で対数上界の組$(c, \delta)$（定理A＋B）を与え、他方で同じ$(y, c, \delta)$に対する$c + 2\delta$を下から支える算術的下界（定理C）を与えている。

本節の問いは明快である。この上界と下界を突き合わせたとき、$n < d_T$の場合に生じる余次元$d_T - n$のずれと余体積の主項$h_{\mathrm{main}}$はどのように処理され、合計残差$R$に対する片側の不等式$mR \le 128\mathcal{E}$だけが残るのか。

### 補助レベル$q_0$の固定と標準尺度への制限

後の<!--ref:grh-rh-completion#sec-81-2|第{n}章 §{n}.2-->[第81章 §81.2](./ch81-two-scale-interpolation-and-grh-completion.md#sec-81-2)<!--/ref-->でGRHを論じるとき、零点を調べたいディリクレ指標本来の法を$q' \in \mathbb{N}$と記すのに対し、テータリフト鎖を構成する補助レベルを$q_0 \in \mathbb{N}$と記す。まず補助レベルと対象の法を切り分ける<!--mn:mn-80-1-->ことで、2種類の法の混同を防ぐ。

::: margin mn-80-1 | 二種類の法と固定組の役割 | 補助レベルと対象の法を切り分ける
本節から<!--ref:grh-rh-completion#sec-81-1|第{n}章 §{n}.1-->[第81章 §81.1](./ch81-two-scale-interpolation-and-grh-completion.md#sec-81-1)<!--/ref-->までは、$18480 \mid q_0$と素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$の組$P = (q_0, d)$を固定して残差$R_{q_0}(u)$の片側評価を確立します。任意の対象法$q' \in \mathbb{N}$から$q_0 = 18480 q'$を選び、$L(s, \chi)$の非消滅へ戻すのは<!--ref:grh-rh-completion#sec-81-2|第{n}章 §{n}.2-->[第81章 §81.2](./ch81-two-scale-interpolation-and-grh-completion.md#sec-81-2)<!--/ref-->の役割です。
:::

ここで$18480 \mid q_0$を満たす正整数$q_0 \in \mathbb{N}$と、$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$を満たす素数$d \in \mathcal{P}$を1組とり、組$P = (q_0, d)$として固定する。また後の冪調整に用いる指数幅として、実数$0 < \varepsilon < \frac{1}{100}$を1つ固定する。

一般の許容データ（`New.Data`）全体ではなく、固定した$(P, \varepsilon)$に対して十分大きな自然数$x \in \mathbb{N}$ごとに<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->が供給する標準列に限るのは、2つの理由による。第1に、後節で残差$R_{q_0}(x)$を十分大きなすべての自然数$x$について評価するには、各$x$につき1組の許容データがあれば足りるためである。第2に、十分大きな自然数$x$（とくに$x^\varepsilon \ge 128$をも満たす閾値以上）では、<!--ref:admissible-data-scales#prop-69-1|第{n}章 命題 {n}.1-->[第69章 命題 69.1](./ch69-admissible-data-and-scale-parameters.md#prop-69-1)<!--/ref-->および同章の追加尺度条件により、標準列が次の尺度条件を満たすからである：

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

ここで$x_1$と$\log b$の増大度の違いに注意しよう。$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$は、$x$のどの固定冪よりも、また$\log b \asymp x^\varepsilon$よりも遥かに速く大きくなる。ゆっくり育つのは$x_1$ではなくその対数$\log x_1 \le x^{\varepsilon/6}$であり、$(\log x_1)^2 \le x^{\varepsilon/3} = o(\log b)$が成り立つおかげで、本節の補題で主項$h_{\mathrm{main}}$の非負性を初等的に確かめられる。他方で十分大きな$x$では$\log x_1 \ge x^{\varepsilon/12}$が成り立つため（<!--ref:grh-rh-completion#sec-81-1|第{n}章 §{n}.1-->[第81章 §81.1](./ch81-two-scale-interpolation-and-grh-completion.md#sec-81-1)<!--/ref-->で示す）、無条件の対数任意冪評価から$x^{-2}$を引き出せる。この両立が証明の要になる。なお、誤差尺度は$f = \varphi(q_1)$、$\mathcal{E}_0 = f a (\log b)^3$、$\mathcal{E} = \mathcal{E}_0 \log b = f a (\log b)^4$である。

### なぜ$h_{\mathrm{main}}$を下から制御するのか——手計算の模型

三定理を結合する前に、許容データの制約を離れた小さな数値模型で、余次元$d_T - n$のずれがどう振る舞うかを見よう。<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->（定理A＋B）が与える独立列の本数$n$は$\bigl(1 - \frac{4}{b^2}\bigr)d_T \le n \le d_T$を満たすが、厳密に$n = d_T$とは限らない。一方、この列$y$の解析的上界$c = n(h_{\mathrm{main}} - mR + \mathcal{E})$を<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->（定理C）の不等式$d_T(h_{\mathrm{main}} - 3\mathcal{E}) \le c + 2\delta$へ代入すると、次の不等式が得られる：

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

<a id="lem-80-1"></a>
> **補題 80.1（十分大きな尺度における主項$h_{\mathrm{main}}$の非負性）**
> $18480 \mid q_0$なる正整数$q_0$と素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$の組$P = (q_0, d)$、および$0 < \varepsilon < \frac{1}{100}$を固定する。このとき、$(P, \varepsilon)$に依存する閾値$X_0 = X_0(P, \varepsilon) \in \mathbb{N}$が存在して、すべての自然数$x \ge X_0$に対する<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->の許容データについて、<!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref-->の余体積主項は
>
> $$
> h_{\mathrm{main}} \ge 0
> $$
>
> を満たす。

**証明.**
<!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref-->の定義により、$h_{\mathrm{main}}$は$\Phi_a$ではなくCM型$\Phi$全体を走る和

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

次に無限側の項$s_\infty(y) = \log(y!) + y\log\bigl(\frac{M}{\Omega}\bigr)$を下から評価する。$y \in \mathbb{N}$より$y! \ge 1$、したがって$\log(y!) \ge 0$である。一方、<!--ref:gram-upper-bound#def-75-1|定義 {n}.1-->[定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref--> (2)（および<!--ref:cm-theta-behrend#sec-66-1|第{n}章 §{n}.1-->[第66章 §66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->）の通り、正の実数量$\Omega$はオイラー定数$\gamma_{\mathrm{E}}$（<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->）および$L(1, \chi_K) > 0$（<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->）を用いて

$$
\Omega = \frac{2\pi}{\mathrm{rd}_E}\exp\!\left(\gamma_{\mathrm{E}} - \operatorname{Re}\frac{L'(1, \chi_K)}{L(1, \chi_K)}\right)
$$

で与えられる。

この式において円分CM体$E = K\bigl(e(1/q_1)\bigr)$は尺度$x$とともに変動するものの、素数$d$と虚$2$次体$K = \mathbb{Q}(\sqrt{-d})$は固定されている。さらに体判別式$d_E$は非零整数（<!--ref:number-fields#prop-52-1|第{n}章 命題 {n}.1-->[第52章 命題 52.1](./ch52-number-fields-and-inert-primes.md#prop-52-1)<!--/ref--> (3)）であるから$\lvert d_E\rvert \ge 1$、よって根判別式は$\mathrm{rd}_E = \lvert d_E\rvert^{1/[E:\mathbb{Q}]} \ge 1$を常に満たす。したがって素数$d$のみに依存する正定数を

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

---

<a id="sec-80-2"></a>
## §80.2 定理A・定理B・定理Cの結合と主要不等式$(\star)$

補題 80.1 で主項の非負性が押さえられたので、<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->（定理A＋B）と<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->（定理C）を同じ独立列$y$上で結合する。比較できるのは、同じ格子構造・同じ内積・同じ$n$本の一次独立列$y$と同じ組$(c, \delta)$を両定理へ渡し、$c$単独ではなく$2\delta$を加えた共通量$c + 2\delta$を挟み込むからである。

この結合から導かれるのが、[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.star_inequality`に対応する次の**主要不等式$(\star)$**である。

<a id="thm-80-1"></a>
> **定理 80.1（主要不等式$(\star)$）**
> $18480 \mid q_0$なる正整数$q_0$と素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$の組$P = (q_0, d)$、および$0 < \varepsilon < \frac{1}{100}$を固定する。このとき閾値$X_0' = X_0'(P, \varepsilon) \in \mathbb{N}$を、<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->・<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->・補題 80.1 の各閾値および$x^\varepsilon \ge 128$を満たすように十分大きくとると、すべての自然数$x \ge X_0'$に対する許容データについて
>
> $$
> mR \le 128\mathcal{E} \le f a (\log b)^5
> \tag{80.1}
> $$
>
> が成り立つ。

**証明.**
$x \ge X_0'$に対する標準の許容データをとる。まず<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->（<!--ref:theta-lifts#thm-73-2|第{n}章 定理 {n}.2-->[第73章 定理 73.2](./ch73-chained-theta-lifts-and-second-moment.md#thm-73-2)<!--/ref-->の定理Bと<!--ref:gram-upper-bound#thm-75-2|第{n}章 定理 {n}.2-->[第75章 定理 75.2](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-2)<!--/ref-->の定理Aを結合した結果）により、標的空間$\mathcal{H}_0$（$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）の中に一次独立な$n$本の列$y$が存在して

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

とおくと、<!--ref:covolume-simultaneous-index#def-74-2|第{n}章 定義 {n}.2-->[第74章 定義 74.2](./ch74-gram-determinant-and-simultaneous-index.md#def-74-2)<!--/ref-->の$\operatorname{CovolumeLe}(y, c)$（グラム行列式の対数の上界）および<!--ref:covolume-simultaneous-index#def-74-3|定義 {n}.3-->[定義 74.3](./ch74-gram-determinant-and-simultaneous-index.md#def-74-3)<!--/ref-->の$\operatorname{IndexLe}(y, \delta)$（同時整化指数の対数の上界）がともに成立する。

この同じ独立列$y$と同じ対$(c, \delta)$へ<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->（定理C）を適用すると、$x \ge X_0'$のもとで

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

を得る。ここで$n = d_T$とは仮定していないが、$n \le d_T$から$n - d_T \le 0$であり、補題 80.1 より$h_{\mathrm{main}} \ge 0$、さらに$\mathcal{E} = f a (\log b)^4 > 0$であるから、余次元項は非正$(n - d_T)(h_{\mathrm{main}} + \mathcal{E}) \le 0$である。これを落とせば、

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

が導かれる。最後に$\log b \ge 128$と$\mathcal{E} = f a (\log b)^4 > 0$より$128\mathcal{E} \le (\log b)\mathcal{E} = f a (\log b)^5$が従い、式`(80.1)`の全体が証明された。$\blacksquare$

式`(80.1)`には絶対値記号$\lvert R\rvert$が現れず、また証明のどこでも$R \ge 0$を仮定していない。この純粋に片側の上界$mR \le 128\mathcal{E}$こそが、<!--ref:grh-rh-completion#sec-81-2|第{n}章 §{n}.2-->[第81章 §81.2](./ch81-two-scale-interpolation-and-grh-completion.md#sec-81-2)<!--/ref-->でランダウの正値性論法と噛み合う向きに一致する。結合の全体構造は<!--ref:main-inequality#fig-80-01|静止図 {n}.1-->[静止図 80.1](#fig-80-01)<!--/ref-->にまとめた。

<a id="fig-80-01"></a>
::: figure fig-80-01 静止図 80.1：同じ独立列に対する上下界の結合と指数補正
同じ一次独立列$y$に対する共通量$c + 2\delta$が定理B・Aの上界と定理Cの下界に挟まれ、「比較結果」の枠で非正の積$(n - d_T)(h_{\mathrm{main}} + \mathcal{E}) \le 0$を除いて片側上界$mR \le 128\mathcal{E} \le f a (\log b)^5$だけが残る流れに注目しよう。
:::

---

<a id="sec-80-3"></a>
## §80.3 法付き残差の切り捨て和と有限模型

::: prereq
### ルジャンドル記号と基本判別式 | <!--ref:gauss-sums-functional-eq#def-48-2|第{n}章 定義 {n}.2-->[第48章 定義 48.2](./ch48-gauss-sums-and-functional-equation.md#def-48-2)<!--/ref-->・<!--ref:prime-splitting-quadratic#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-prime-splitting-and-quadratic-laws.md#def-54-2)<!--/ref-->
奇素数に対するルジャンドル記号$\left(\frac{n}{p}\right)$と、2次体の基本判別式$\Delta$に付随する記号$\chi_\Delta$の定義。

### 二次ひねり残差$R_q(u)$と定数$c_q$ | <!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#prop-51-1|命題 {n}.1-->[命題 51.1](./ch51-quadratic-twist-one-sided-reduction.md#prop-51-1)<!--/ref-->
素数$d \equiv 7 \pmod 8$と$\gcd(q, d) = 1$に対する対数微分結合の定数$c_q = H(1) \in \mathbb{R}$、および残差$R_q(u)$の定義。

### 合計残差$R$と主要不等式$(\star)$ | <!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref-->・<!--ref:main-inequality#thm-80-1|§{n}.2 定理 {n}.1-->[§80.2 定理 80.1](#thm-80-1)<!--/ref-->
合計残差$R = \sum_{\tau \in \Phi_a} \bigl(s_{\mathrm{fin}}(a, \tau) - s_{\mathrm{main}}\bigr)$の定義と、片側上界$mR \le f a (\log b)^5$。
:::

<!--ref:main-inequality#thm-80-1|定理 {n}.1-->[定理 80.1](#thm-80-1)<!--/ref-->で得たのは、まだレベル$q_1$の剰余類$\tau \in \Phi_a$と2つの尺度$x, x_1$が絡み合った合計残差$R$の上界である。<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の片側帰着（<!--ref:quadratic-twist-reduction#thm-51-2|定理 {n}.2-->[定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->）へ渡すには、$R$から単一法$q_0$・小尺度$x$の残差$R_{q_0}(x)$と補助尺度$x_1$の残差$R_{q_0}(x_1), R_1(x_1)$を切り出す必要がある。本節ではその翻訳公式を整えたうえで、小さな有限模型で式がどう噛み合うかを手計算で確かめる。

### 法付き重み$\lambda_q(\nu)$と残差$R_q(u)$の切り捨て和

本節から先では、$q = 1$と$q = q_0$の2種類の残差が同じ式に同時に登場する。固定組$P = (q_0, d)$では$18480 \mid q_0$かつ$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$ゆえ$d \equiv 7 \pmod 8$および$\gcd(q_0, d) = \gcd(1, d) = 1$が満たされ、$K := \mathbb{Q}(\sqrt{-d})$の指標は$\chi_K = \chi_{-d}$に一致する。そこで<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->の記号を拡張し、二つの法を添字で明示して区別する<!--mn:mn-80-2-->。

::: margin mn-80-2 | 法を添えた重み記号の導入 | 二つの法を添字で明示して区別する
<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->では法$q$を固定して$\lambda(n)$と記しましたが、二尺度分解ではレベル$1$の和（全素数冪$\lambda_1(\nu)$）とレベル$q_0$の和（合同類$\nu \equiv 1 \pmod{q_0}$に絞った$\lambda_{q_0}(\nu)$）が同じ展開に並びます。添字$q \in \{1, q_0\}$を明記することで、どの段階で合同条件が入ったかを追跡しやすくします。
:::

すなわち、$q \in \{1, q_0\}$に対して非負の重みを

$$
\lambda_q(\nu) := \Lambda(\nu)\bigl(1 - \chi_K(\nu)\bigr)\mathbf{1}_{\nu \equiv 1 \pmod q} \qquad (\nu \in \mathbb{N})
$$

と定め、<!--ref:quadratic-twist-reduction#def-51-1|定義 {n}.1-->[定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->の定数$c_q := H(1) \in \mathbb{R}$（$q, d$に依存）を用いて、任意の実数$u > 0$に対し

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

ここでは$d = 11 \equiv 3 \pmod 8$（また$18480 \nmid 3$）であるため、$d \equiv 7 \pmod 8$を仮定した<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->は適用しない。この模型では指標$\chi$を単にルジャンドル記号$\chi(\nu) := \left(\frac{\nu}{11}\right)$と置き（$-11$は基本判別式であり<!--ref:prime-splitting-quadratic#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-prime-splitting-and-quadratic-laws.md#def-54-2)<!--/ref-->の$\chi_{-11}$に一致する）、定数$c_1, c_3 \in \mathbb{R}$は任意の実数として、$R_q(u)$、$s_{\mathrm{fin}}(12, \tau)$、$s_{\mathrm{main}}$をそれぞれ同じ式通りに置くだけの模型として計算する。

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

となる（二尺度分解の右辺と定数$c_1, c_3$・対数項ごと一致することは<!--ex:main-inequality#exr-80-2|問題 {n}.2-->[問題 80.2](../exercises/ex80.md#exr-80-2)<!--/ex-->で検算する）。

---

<a id="sec-80-4"></a>
## §80.4 剰余類の逆像計数と二尺度分解

::: prereq
### 単元群の還元と平方剰余の法則 | <!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#cor-48-1|第{n}章 系 {n}.1-->[第48章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->・<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->
既約剰余類群の還元写像と、素数$d \equiv 7 \pmod 8$の二次指標$\chi_{-d}$および$18480 \mid q_0$の分解法則。

### 円分CM体の繊維と許容データの個数条件 | <!--ref:behrend-iwasawa-tower#def-68-1|第{n}章 定義 {n}.1-->[第68章 定義 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#def-68-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#prop-68-1|命題 {n}.1-->[命題 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref-->・<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->
素因数集合の一致$\operatorname{rad}(q_1) = \operatorname{rad}(q_0)$、繊維の大きさ$\#\Phi_+ = D_s$・$\varphi(q_1) = D_s\varphi(q_0)$、および$\#T\log b \ge D_s$。

### 合計残差・主要不等式$(\star)$と切り捨て和の変換 | <!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref-->・<!--ref:main-inequality#thm-80-1|§{n}.2 定理 {n}.1-->[§80.2 定理 80.1](#thm-80-1)<!--/ref-->・<!--ref:main-inequality#sec-80-3|§{n}.3-->[§80.3](#sec-80-3)<!--/ref-->
合計残差$R$と$s_{\mathrm{main}}$の定義、片側上界$mR \le f a (\log b)^5$、および$R_q(z)$への切り捨て和変換式。
:::

<!--ref:main-inequality#sec-80-3|§{n}.3-->[§80.3](#sec-80-3)<!--/ref-->の有限模型で見えた「$\nu \equiv 1 \pmod{q_0}$の単元だけ$T$への逆像が$\#T$個現れること」と「非単元$\gcd(\nu, q_1) > 1$では$\lambda_1(\nu) = 0$となること」を、一般の許容データについて証明し、合計残差$R$の二尺度分解を導こう。

### 剰余類のシフト計数と非単元での重み消滅

<!--ref:behrend-iwasawa-tower#def-68-1|第{n}章 定義 {n}.1-->[第68章 定義 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#def-68-1)<!--/ref-->および<!--ref:behrend-iwasawa-tower#prop-68-1|命題 {n}.1-->[命題 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref--> (4)より、CM型$\Phi = (\mathbb{Z}/q_1\mathbb{Z})^\times$の部分繊維は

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

と定めるとき、ここで用いる$-\nu\tau \bmod q_1$は法$q_1$における通常の積である。一方、<!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref--> (2)の$s_{\mathrm{fin}}(y, \tau)$で$\kappa(-\nu\tau)$を定めるときには、非単元$\gcd(\nu, q_1) > 1$に対する$-\nu$作用を恒等写像（$\kappa(\tau)$）とする規約が置かれている。しかし、非単元に対する二つの規約が整合する<!--mn:mn-80-3-->ことが次の補題から分かる。

::: margin mn-80-3 | 逆像計数と基準重みの両立 | 非単元に対する二つの規約が整合する
$\gcd(\nu, q_1) > 1$のとき、法$q_1$の普通の積では$-\nu\tau \notin T$となって$A_\nu = \emptyset$であり、恒等作用と規約する$s_{\mathrm{fin}}(a, \tau)$でも$\tau \in \Phi_a \subseteq \Phi \setminus T$ゆえ基準重み$\kappa(\tau) = \frac{a}{x_1}$が入ります。さらに次の補題(2)よりそもそも$\lambda_1(\nu) = 0$となるため、非単元項の寄与は両側で$0$になります。
:::

<a id="lem-80-2"></a>
> **補題 80.2（剰余類のシフト計数と非単元での重み消滅）**
> 固定した$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$）に対する<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->の許容データにおいて、各$\nu \in \mathbb{N}$に対し$A_\nu := \{\tau \in \Phi_a : -\nu\tau \bmod q_1 \in T\}$とおくと、次が成り立つ。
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

<!--ref:behrend-iwasawa-tower#prop-68-1|第{n}章 命題 {n}.1-->[第68章 命題 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref--> (2)より$q_1$の素因子集合は$q_0$のそれと一致するため、$p \mid q_0$である。<!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (2)により$q_0$を割るすべての素数は$K = \mathbb{Q}(\sqrt{-d})$で分解し、$\chi_K(p) = +1$を満たす（実際$p = 2$では$d \equiv 7 \pmod 8$より$\chi_K(2) = 1$、奇素数$p \mid q_0$では$-d \equiv 1 \pmod p$より$\left(\frac{p}{d}\right) = \left(\frac{-d}{p}\right) = 1$）。

よって完全乗法性からすべての$k \ge 1$で$\chi_K(p^k) = 1$となり、$\lambda_1(p^k) = (\log p)(1 - 1) = 0$を得る。したがって非単元の場合は$\lambda_1(\nu)\#A_\nu = 0 = \#T\,\lambda_{q_0}(\nu)$、単元の場合は(1)より$\#A_\nu = \#T\,\mathbf{1}_{\nu \equiv 1 \pmod{q_0}}$となり、すべての$\nu \in \mathbb{N}$で$\lambda_1(\nu)\#A_\nu = \#T\,\lambda_{q_0}(\nu)$が成り立つ。$\blacksquare$

### 二尺度分解公式と単一残差$R_{q_0}(x)$の上界

補題 80.2 により、合計残差$R$は$R_{q_0}(x)$、$R_{q_0}(x_1)$、$R_1(x_1)$の3項へ厳密に分解される。次の定理はサーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.Data.totalRemainder_eq`および`New.Data.primeRemainder_le`に対応する。

<a id="thm-80-2"></a>
> **定理 80.2（合計残差$R$の二尺度分解と単一残差$R_{q_0}(x)$の上界）**
> 固定した$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$）と$0 < \varepsilon < \frac{1}{100}$に対し、<!--ref:main-inequality#thm-80-1|定理 {n}.1-->[定理 80.1](#thm-80-1)<!--/ref-->の閾値$X_0' \in \mathbb{N}$以上のすべての自然数$x \ge X_0'$に対する許容データについて、次が成り立つ。
>
> 1. **合計残差$R$の二尺度分解**：
>
>    $$
>    R = a\bigl\{\#T\bigl(R_{q_0}(x) - R_{q_0}(x_1)\bigr) + D_s R_1(x_1)\bigr\}.
>    \tag{80.2}
>    $$
>
> 2. **単一残差$R_{q_0}(x)$の上界**：
>
>    $$
>    R_{q_0}(x) \le \frac{\varphi(q_0)(\log b)^6}{m} + \lvert R_{q_0}(x_1)\rvert + (\log b)\lvert R_1(x_1)\rvert.
>    \tag{80.3}
>    $$

**証明.**
**(1)**
まず$\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau)$を計算する。<!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref-->では、$1 \le \nu \le a$と$\tau \in \Phi_a$の組について、$\gcd(\nu, q_1) = 1$かつ$-\nu\tau \bmod q_1 \in T$（すなわち$\tau \in A_\nu$）のときは重み$\kappa(-\nu\tau) = b = \frac{a}{x}$、$\tau \in \Phi_a \setminus A_\nu$のときは基準重み$\frac{a}{x_1}$が入る（非単元では補題 80.2 (2)の$\lambda_1(\nu) = 0$により項が消える）。

そこで$z \in \{x, x_1\}$に対して切り捨て因子を

$$
w_z(\nu) := \left(\frac{a}{\nu} - \frac{a}{z}\right)_+
$$

と略記する。各$\nu \in \{1, \dots, a\}$について、まず全$\tau \in \Phi_a$（$D_s$個）を基準重み$\frac{a}{x_1}$で足し、次に$\tau \in A_\nu$の分だけ差$w_x(\nu) - w_{x_1}(\nu)$を補うと、補題 80.2 (2)の等式$\lambda_1(\nu)\#A_\nu = \#T\,\lambda_{q_0}(\nu)$より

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

許容データでは$1 \le x \le x_1 \le a$であるから、<!--ref:main-inequality#sec-80-3|§{n}.3-->[§80.3](#sec-80-3)<!--/ref-->で導いた切り捨て和の変換式を$z = x$および$z = x_1$に代入すると、定数$c_{q_0}$が$\#T(c_{q_0} - c_{q_0}) = 0$と相殺し、

$$
\begin{aligned}
\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau)
&= a D_s\bigl(R_1(x_1) + \log x_1 + c_1\bigr) \\
&\quad + a\#T\left(R_{q_0}(x) - R_{q_0}(x_1) + \frac{\log x - \log x_1}{\varphi(q_0)}\right)
\end{aligned}
$$

が得られる。

一方、基準の主要項$s_{\mathrm{main}}$は<!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref--> (3)より

$$
\begin{aligned}
s_{\mathrm{main}} &= a\left(\log\frac{a}{\bar{\kappa}} + c_1\right), \\
\log\bar{\kappa} &= \frac{1}{f}\sum_{\sigma \in \Phi} \log\kappa(\sigma)
\end{aligned}
$$

である。ここで$T$上で$\kappa(\sigma) = \frac{a}{x}$、$\Phi \setminus T$上で$\kappa(\sigma) = \frac{a}{x_1}$であり、<!--ref:behrend-iwasawa-tower#prop-68-1|第{n}章 命題 {n}.1-->[第68章 命題 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref--> (4)より$\#\Phi = \varphi(q_1) = f = D_s\,\varphi(q_0)$かつ$\#\Phi_a = D_s$であるから、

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

となる。$\sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau)$から$\#\Phi_a\,s_{\mathrm{main}}$を引くと、$\log x_1$、$\log x$、および$c_1$の項がすべて相殺して式`(80.2)`を得る。

**(2)**
<!--ref:main-inequality#thm-80-1|定理 {n}.1-->[定理 80.1](#thm-80-1)<!--/ref-->の式`(80.1)`と式`(80.2)`を結び、$a > 0,\ m > 0$で割ると、

$$
\#T\bigl(R_{q_0}(x) - R_{q_0}(x_1)\bigr) + D_s R_1(x_1) \le \frac{f(\log b)^5}{m}
$$

となる。許容データ（<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->）は$\#T\log b \ge D_s > 0$（とくに$\#T > 0$かつ$\frac{D_s}{\#T} \le \log b$）を満たすため、正数$\#T$で両辺を割り、$f = D_s\,\varphi(q_0)$と$\frac{D_s}{\#T} \le \log b$を用いれば、

$$
\begin{aligned}
R_{q_0}(x)
&\le \frac{D_s\,\varphi(q_0)(\log b)^5}{\#T\,m} + R_{q_0}(x_1) - \frac{D_s}{\#T}R_1(x_1) \\
&\le \frac{\varphi(q_0)(\log b)^6}{m} \\
&\quad + \lvert R_{q_0}(x_1)\rvert + (\log b)\lvert R_1(x_1)\rvert
\end{aligned}
$$

が得られ、式`(80.3)`が証明された。$\blacksquare$

式`(80.3)`の右辺を眺めてみよう。第1項は$m \ge \sqrt{x}$と$\log b \le 2x^\varepsilon$によって$O(x^{-1/2 + 6\varepsilon})$へと減衰する。これに対し、残る2つの項$\lvert R_{q_0}(x_1)\rvert$と$\lvert R_1(x_1)\rvert$には絶対値が付いている。次節（<!--ref:grh-rh-completion#sec-81-1|第{n}章 §{n}.1-->[第81章 §81.1](./ch81-two-scale-interpolation-and-grh-completion.md#sec-81-1)<!--/ref-->）では、$x_1 = \lfloor\exp(x^{\varepsilon/6})\rfloor$という巨大な第2尺度を活かして無条件の対数任意冪評価から$\lvert R_{q_0}(x_1)\rvert \le x^{-2}$および$\lvert R_1(x_1)\rvert \le x^{-2}$を得て、係数$\log b \le 2x^\varepsilon$付きの項も$(\log b)\lvert R_1(x_1)\rvert \le 2x^{\varepsilon - 2}$へと押し潰す。

---

<a id="sec-80-5"></a>
## §80.5 演習問題

---

<a id="col-80-01"></a>
