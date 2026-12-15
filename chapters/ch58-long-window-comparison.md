# 第<!--chnum:long-window-comparison-->58<!--/chnum-->章 原版の主要不等式$(M)$と長い窓——ゼータ直接経路との比較と全論理の総括

ある実数$x = 100$の一点（あるいは固定した有界区間$[100, 1000]$）だけで素数冪和の残差を$G(x) \le C x^\theta$と上から抑えるだけなら、点や区間を決めたあとで定数$C > 0$を大きくとれば零点が臨界線の外にあっても成り立つ。これに対し、$\theta \in (0, 1)$と**同じ定数**$C > 0$を**先に**固定し、任意の$Y_0 \ge 1$に対してある$Z \ge Y_0$が存在して乗法的な長い窓$[Z, Z^{3/2}]$に属する**すべての実数$x$**で$G(x) \le C x^\theta$が成り立てば、<!--ref:smoothed-reduction#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#thm-36-1)<!--/ref-->によって$\zeta(s)$の$\{\operatorname{Re}(s) > \theta\}$における無零点性が従う。

さらに、評価区間が半直線全体か長い窓かという違いだけで残差の形が変わるのではなく、どの素数冪フィルタを用い、比較不等式の両辺でどの主項や指標成分を相殺するかによって、主項の引き算の後に残る余りの構造が変わってくる。

**レヴェント・アルポゲ**（Levent Alpöge）らが2026年11月20日に公開した原版のLean 4形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)では、ディリクレ$L$関数の一般化リーマン予想（GRH）およびリーマン予想（RH）が扱われている。一方、**マイケル・ルビンスタイン**（Michael Rubinstein）の解説[`[Rub26]`](../references/bibliography.md#bib-rub26)には二つの系列があり、原版ゼータ専用解説v2（2026年12月9日改訂、Part II §§3–5およびPart III §III.11 §§4–7）は、対象をリーマンゼータ関数$\zeta(s)$のみに絞り、仮定$(\mathrm{H}0)$〜$(\mathrm{H}12)$をおいた仮定付き再構成として、長い窓$[Z, Z^{3/2}]$における**主要不等式$(M)$**と$\zeta(s)$の平滑化残差$G(x)$を直接結びつけている。

これに対して本書が<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->まで辿ってきた本筋は、原版[`[Alp26]`](../references/bibliography.md#bib-alp26)から整理・圧縮によって派生した**ルーク・サーナウ**（Luke Sernau）の短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（readable edition `grh/` コミット`72fead102f663d5c7a407964a13dc0cf9d977207`）とルビンスタインの短縮版解説v1.5.15[`[Rub26]`](../references/bibliography.md#bib-rub26)に基づく経路である。そこでは補助法$q_0$の二重フィルタ残差$R_{q_0}(x)$を十分大きいすべての実数$x$で抑えることで、すべての法$q'$のディリクレGRHと$\zeta(s)$のRHへ到達した。本章で追う原版ゼータ解説の主要不等式$(M)$は、<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->の結論に必要な追加入力ではなく、1859年のリーマン論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)の問いへ至るもう一方の経路である。

したがって本章の経路を辿る際には、前章までに得たGRHやRHを仮定せず独立に議論を進める。なぜ原版では$G(x)$に加えて$3$つの二次指標ひねりが現れ、どのようにして$2$行の表のセル和の引き算が長い窓のRH帰着へつながるのかを、具体的な手計算とともに追い、最後に<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->からの全論理依存を$1$枚の地図に総括しよう。

---

<a id="sec-58-1"></a>
## §58.1 原版の二行の表と四つの残差

::: prereq
### 平滑化残差$G(x)$の定義と性質 | <!--ref:smoothed-reduction#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#def-36-1)<!--/ref-->・<!--ref:smoothed-reduction#lem-36-1|補題 {n}.1-->[補題 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#lem-36-1)<!--/ref-->
重み$(x/r - 1)_+$による平滑化残差$G(x)$、オイラー定数$\gamma_{\mathrm{E}}$、および$x \ge 1$での連続性。

### 単元群の直積分解・導手とラグランジュの定理 | <!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-37-2|補題 {n}.2-->[補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->
有限群の剰余類分割、$\gcd(q_1, q_2) = 1$に対する直積分解$(\mathbb{Z}/(q_1 q_2)\mathbb{Z})^\times \cong (\mathbb{Z}/q_1\mathbb{Z})^\times \times (\mathbb{Z}/q_2\mathbb{Z})^\times$、および局所成分ごとの導手の積。

### 非主指標に対する$L(1, \chi) \ne 0$ | <!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->・<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->
非主指標$\chi \ne \chi_0$の$\operatorname{Re}(s) > 0$上での正則性と$L(1, \chi) \ne 0$。

### ルジャンドル記号・相互法則と二次ひねり残差 | <!--ref:gauss-sums-functional-eq#def-40-2|第{n}章 定義 {n}.2-->[第40章 定義 40.2](./ch40-gauss-sums-and-functional-equation.md#def-40-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#thm-40-2|定理 {n}.2-->[定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#cor-40-1|系 {n}.1-->[系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->・<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->
奇素数$D$に対するルジャンドル記号$\left(\frac{n}{D}\right)$、補充法則と相互法則、$d \equiv 7 \pmod 8$の指標$\chi_{-d}$、および短縮版の残差$R_{q_0}(x)$。
:::

### ひねり平滑化残差と二行の表

これを踏まえ、具体的な設定を定めよう。ルビンスタインの原版ゼータ専用解説v2[`[Rub26]`](../references/bibliography.md#bib-rub26) Part II `(II.7)`–`(II.11)`の設計では、$0 < \varepsilon < \varepsilon_1 \le \frac{1}{52}$を保ちつつ、十分大きな窓の点$x$ごとに相異なる奇素数$q, d$を次の合同条件でとる：

$$
\begin{aligned}
q &\equiv 3 \pmod 8, \\
d &\equiv 7 \pmod{16}, \\
q &\mid (d + 1).
\end{aligned}
$$

奇素数$D$に対するルジャンドル記号$\chi_D(n) := \left(\frac{n}{D}\right)$は導手$D$の実原始ディリクレ指標である（<!--ref:gauss-sums-functional-eq#def-40-2|第{n}章 定義 {n}.2-->[第40章 定義 40.2](./ch40-gauss-sums-and-functional-equation.md#def-40-2)<!--/ref-->）。とくに$d \equiv 7 \pmod{16}$は$d \equiv 7 \pmod 8$を含むため、<!--ref:gauss-sums-functional-eq#cor-40-1|同章 系 {n}.1-->[同章 系 40.1](./ch40-gauss-sums-and-functional-equation.md#cor-40-1)<!--/ref-->および<!--ref:dirichlet-grh#sec-41-2|第{n}章 §{n}.2-->[第41章 §41.2](./ch41-gauss-sums-and-dirichlet-grh.md#sec-41-2)<!--/ref-->の指標$\chi_{-d}$と同じ関数$\chi_d = \chi_{-d}$に一致する。相異なる奇素数$q \ne d$では<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (1)の直積分解$U_{qd} \xrightarrow{\sim} U_q \times U_d$のもとで$q$成分と$d$成分が互いに独立に非自明（導手$q, d$）であるため、<!--ref:dirichlet-characters#thm-37-2|同章 定理 {n}.2-->[同章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)により点ごとの積$\eta(r) := \chi_q(r)\chi_d(r)$も導手$qd$の実原始ディリクレ指標となる。さらに$\chi_q(-1) = -1$かつ$\chi_d(-1) = -1$から$\eta(-1) = +1$、すなわち$\eta$は偶指標になる。

非主原始ディリクレ指標$\chi$に対しては、<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->および<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->により$L(s, \chi)$は$s = 1$で正則かつ$L(1, \chi) \ne 0$であるため、対数微分値$c_\chi := \frac{L'(1, \chi)}{L(1, \chi)} \in \mathbb{C}$（実指標では実数）が有限値として定まる。これを用いて原版の4つの残差と二行の表を定義しよう。

<a id="def-58-1"></a>
> **定義 58.1（ひねり平滑化残差$G_\chi(y)$・四残差結合$R_{q, d}(x)$および二行のセル表）**
> 1. **非主原始指標の残差$G_\chi(y)$と自明指標の規約**
>    非主原始ディリクレ指標$\chi$に対し、定数$c_\chi := \frac{L'(1, \chi)}{L(1, \chi)}$を用いて、すべての実数$y > 0$に対し
>
>    $$
>    G_\chi(y) := \sum_{r = 1}^{\infty} \Lambda(r)\chi(r)\left(\frac{y}{r} - 1\right)_+ + c_\chi y
>    $$
>
>    と定める（任意の有界区間$(0, Y]$上で$r \le Y$に限った共通の有限個の連続関数の和となるため、$(0, \infty)$上の連続関数である）。導手$1$の自明指標$\mathbf{1}$に対しては、<!--ref:smoothed-reduction#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#def-36-1)<!--/ref-->の式をすべての$y > 0$にそのまま用いて$G_{\mathbf{1}}(y) := G(y)$と記す（とくに$y \ge 1$では同定義の$G(y)$と一致する）。
> 2. **原版の二重フィルタ和$S_{q, d}(x)$と結合残差$R_{q, d}(x)$**
>    $q \equiv 3 \pmod 8,\ d \equiv 7 \pmod{16},\ q \mid (d + 1)$を満たす相異なる奇素数$q, d$、および実数$x \ge 1$に対し、$\eta := \chi_q \chi_d$とおいて
>
>    $$
>    \begin{aligned}
>    S_{q, d}(x) &:= \sum_{r = 1}^{\infty} \Lambda(r)\bigl(1 + \chi_q(r)\bigr)\bigl(1 - \chi_d(r)\bigr)\left(\frac{x}{r} - 1\right)_+, \\
>    R_{q, d}(x) &:= S_{q, d}(x) - x\log x + \bigl(1 + \gamma_{\mathrm{E}} + c_{\chi_q} - c_{\chi_d} - c_\eta\bigr)x
>    \end{aligned} \tag{58.1}
>    $$
>
>    と定める。
> 3. **商群$H$と二行のセル表**
>    整数$e \ge 2$による$2$の冪$n = 2^e$（尺度条件$x^{2 + 8\varepsilon} \le n \le 2 x^{2 + 8\varepsilon}$）に対し、商群
>
>    $$
>    H := (\mathbb{Z}/4n\mathbb{Z})^\times / \{\pm 1\}
>    $$
>
>    （各剰余類を$[a] := \{\pm a \bmod 4n\}$と記す）と、空でない部分集合$T, T_2 \subseteq H$をとる。元$t \in T$を$1$つ固定するとき、$p \ne 2, q$なる素数の冪$r = p^\alpha$（$\alpha \in \mathbb{N}$）を、行$v(r) := \frac{1 + \chi_q(r)}{2} \in \{0, 1\}$、列$s = t[r] \in H$の**セル**$i = (v, s) \in \{0, 1\} \times H$に配置し、重み$c(r) := \bigl(1 - \chi_d(r)\bigr)\log p \ge 0$を割り当てる（以下、素数冪$r = p^\alpha$で$p \ne 2, q$かつ$(v(r), t[r]) = i$となることを略して$r \in i$と書く）。

なお、各$r = p^\alpha$（$p \ne 2, q$）は$p \ne 2$より$\gcd(r, 4n) = 1$ゆえ$[r] \in H$が定まり、$p \ne q$より$\chi_q(r) \in \{\pm 1\}$ゆえ$v(r) \in \{0, 1\}$が必ず$0$または$1$に決まる。さらに群$H$の位数、素数$p = 2, q, d$の振る舞い、および$R_{q, d}(x)$の分解を次の補題で確かめよう。

<a id="lem-58-1"></a>
> **補題 58.1（補助素数対$(q, d)$での偶素数・$q$の消滅と四残差分解）**
> 定義 58.1の仮定のもとで次が成り立つ。
>
> 1. **群$H$の位数**
>    $n = 2^e \ge 4$に対し、$\#H = n$である。
> 2. **素数$p = 2, q$の消滅と$p = d$の振る舞い**
>    $q \equiv 3 \pmod 8,\ d \equiv 7 \pmod{16},\ q \mid (d + 1)$のとき、$\chi_d(2) = 1$および$\chi_d(q) = 1$が成り立つ。したがって$p \in \{2, q\}$のすべての冪$r = p^\alpha$（$\alpha \in \mathbb{N}$）で$1 - \chi_d(r) = 0$となる。一方、$p = d$では$\chi_d(d^\alpha) = 0$かつ$\chi_q(d) = -1$ゆえ、奇数冪$r = d^{2\nu - 1}$（$\nu \in \mathbb{N}$）は$v(r) = 0$・$c(r) = \log d$として表の行$v = 0$に残るが$1 + \chi_q(r) = 0$により$S_{q, d}(x)$には寄与せず、偶数冪$r = d^{2\nu}$は$v(r) = 1$・$c(r) = \log d$として表の行$v = 1$に残り、$r < x$のとき$S_{q, d}(x)$に寄与する。
> 3. **四つの残差への分解**
>    すべての実数$x \ge 1$に対して
>
>    $$
>    R_{q, d}(x) = G(x) + G_{\chi_q}(x) - G_{\chi_d}(x) - G_\eta(x) \tag{58.2}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $4n = 2^{e+2} \ge 16$であるから、$(\mathbb{Z}/4n\mathbb{Z})^\times$の位数は$\varphi(4n) = 2^{e+1} = 2n$（<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (1)）である。また$4n \ge 16$では$1 \not\equiv -1 \pmod{4n}$ゆえ$\{\pm 1\}$は位数$2$の部分群であり、<!--ref:dirichlet-characters#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](./ch37-dirichlet-characters-and-l-functions.md#lem-37-1)<!--/ref--> (1)より$\#H = 2n / 2 = n$を得る。

**(2)** $d \equiv 7 \pmod{16}$より$d \equiv 7 \pmod 8$であるから、第$2$補充法則（<!--ref:gauss-sums-functional-eq#thm-40-2|第{n}章 定理 {n}.2-->[第40章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref--> (2)）により$\chi_d(2) = \left(\frac{2}{d}\right) = 1$となる。また$q \equiv 3 \pmod 8$かつ$d \equiv 3 \pmod 4$ゆえ、平方剰余の相互法則・$q \mid (d + 1)$（すなわち$d \equiv -1 \pmod q$）・第$1$補充法則（<!--ref:gauss-sums-functional-eq#thm-40-2|同章 定理 {n}.2-->[同章 定理 40.2](./ch40-gauss-sums-and-functional-equation.md#thm-40-2)<!--/ref--> (1), (3)）から

$$
\begin{aligned}
\chi_d(q)
&= \left(\frac{q}{d}\right) = (-1)^{\frac{q-1}{2}\cdot\frac{d-1}{2}}\left(\frac{d}{q}\right) \\
&= -\left(\frac{-1}{q}\right) = -(-1)^{\frac{q-1}{2}} = +1
\end{aligned}
$$

が成り立つ。完全乗法性から$p \in \{2, q\}$のすべての冪$r = p^\alpha$で$\chi_d(r) = 1$すなわち$1 - \chi_d(r) = 0$となる。一方、$p = d$では$\chi_d(d^\alpha) = 0$（$\alpha \in \mathbb{N}$）かつ$\chi_q(d) = \left(\frac{-1}{q}\right) = -1$ゆえ、$\chi_q(d^\alpha) = (-1)^\alpha$となり、$v(d^\alpha) = \frac{1 + (-1)^\alpha}{2}$は$\alpha$が奇数で$0$、偶数で$1$、重みは$c(d^\alpha) = (1 - 0)\log d = \log d$である。したがって奇数冪$d^{2\nu - 1}$では$1 + \chi_q(d^{2\nu - 1}) = 0$となって$S_{q, d}(x)$には現れず、偶数冪$d^{2\nu}$では$1 + \chi_q(d^{2\nu}) = 2$となって$d^{2\nu} < x$のとき$S_{q, d}(x)$に寄与する。

**(3)** $(1 + \chi_q(r))(1 - \chi_d(r)) = 1 + \chi_q(r) - \chi_d(r) - \eta(r)$を$S_{q, d}(x)$の定義へ代入し、有限和を$4$つの和へ分けると、

$$
\begin{aligned}
R_{q, d}(x)
&= \left(\sum_{r \le x}\Lambda(r)\left(\frac{x}{r} - 1\right) - x\log x + (1 + \gamma_{\mathrm{E}})x\right) \\
&\quad + \left(\sum_{r \le x}\Lambda(r)\chi_q(r)\left(\frac{x}{r} - 1\right) + c_{\chi_q}x\right) \\
&\quad - \left(\sum_{r \le x}\Lambda(r)\chi_d(r)\left(\frac{x}{r} - 1\right) + c_{\chi_d}x\right) \\
&\quad - \left(\sum_{r \le x}\Lambda(r)\eta(r)\left(\frac{x}{r} - 1\right) + c_\eta x\right) \\
&= G(x) + G_{\chi_q}(x) - G_{\chi_d}(x) - G_\eta(x)
\end{aligned}
$$

を得る（$r \le x$の外では$(x/r - 1)_+ = 0$であり、$x \ge 1$で第1括弧は<!--ref:smoothed-reduction#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#def-36-1)<!--/ref-->の$G(x)$に一致する）。$\blacksquare$

ここで、<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->の残差$R_{q_0}(x)$と本節の$R_{q, d}(x)$を比べておこう。$R_{q_0}(x)$も二次ひねり因子$1 - \chi_{-d}(r)$を共通にもつものの、もう一方のフィルタが合同類$r \equiv 1 \pmod{q_0}$であり、$x$で割った重み$\bigl(\frac{1}{r} - \frac{1}{x}\bigr)_+$から$\frac{\log x}{\varphi(q_0)} + c_{q_0}$を引いた残差である。これに対し本節の$R_{q, d}(x)$は$x$で割らず、かつ行を$1 + \chi_q(r)$で選ぶ点に違いがある。

式`(58.2)`を$G(x)$について解くと、

$$
G(x) = R_{q, d}(x) - G_{\chi_q}(x) + G_{\chi_d}(x) + G_\eta(x)
$$

となる。$G(x)$を上から抑えるには、本体$R_{q, d}(x)$と$G_{\chi_d}(x),\ G_\eta(x)$の上界に加えて$G_{\chi_q}(x)$の下界があれば足りる。これに対し、<!--ref:long-window-comparison#sec-58-4|§{n}.4-->[§58.4](#sec-58-4)<!--/ref-->で扱うルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26) Part III §III.11 §7の`(III.366)`における$3$本のひねり評価（評価B、Estimate B）は、同解説が置いた仮定$(\mathrm{H}12)(\mathrm{b})$の$y' = x$の場合として$3$つのひねり残差に共通の絶対値上界を仮定し、両方の向きを一括して処理する<!--mn:mn-58-1-->。なお、非指定セルの評価で別に用いる評価C（Estimate C、`(III.367)`）は、そのデータの下で同解説のTheorem III.2.1から得られる。また補題 58.1 (2)より、$S_{q, d}(x)$および表からは$p = 2, q$の寄与が自動的に消えるため、$2$行の表には$p \ne 2, q$だけを入れる。他方、$\chi_d(d^\alpha) = 0$である分岐素数$p = d$は表の行$v = 0$（奇数冪）と行$v = 1$（偶数冪）の双方に入る一方、$S_{q, d}(x)$では$1 + \chi_q(d^\alpha)$の因子により$d^{2\nu} < x$の偶数冪だけが寄与する。

::: margin mn-58-1 | 片側評価と三つのひねり残差 | 両方の向きを一括して処理する
$G(x) = R_{q, d} - G_{\chi_q} + G_{\chi_d} + G_\eta$を上から抑えるだけなら、$G_{\chi_q}$には下界、$G_{\chi_d}$と$G_\eta$には上界があれば足ります。[`[Rub26]`](../references/bibliography.md#bib-rub26) Part III §III.11 §7の評価B（Estimate B、`(III.366)`）は解説が置いた仮定$(\mathrm{H}12)(\mathrm{b})$の$y' = x$の場合として$3$つのひねりに共通の絶対値上界を課すため、符号の向きをまとめて処理できます。なお評価C（`(III.367)`）は別にそのデータの下でTheorem III.2.1から得られます。
:::

### 具体例$(q, d) = (11, 1319)$と$n = 4$での手計算

2行の表に素数冪がどう配置されるかを、小さな数で手計算して確かめよう。$q = 11$、$d = 1319$、$n = 4$（$4n = 16$）、$t = [1] \in H$をとる。$11 = 8 \times 1 + 3 \equiv 3 \pmod 8$であり、$1319$は素数で$1319 = 16 \times 82 + 7 \equiv 7 \pmod{16}$かつ$1319 + 1 = 1320 = 11 \times 120$ゆえ合同条件をすべて満たす。ただしこの$(11, 1319)$は表の配置を確かめるための小規模な例であり、後述する$(\mathrm{H}0)$〜$(\mathrm{H}12)$の尺度や解析的条件全体を満たすものではない。

商群$H = (\mathbb{Z}/16\mathbb{Z})^\times / \{\pm 1\}$は$4$つの元

$$
\begin{aligned}
[1] &= \{1, 15 \bmod 16\}, \\
[3] &= \{3, 13 \bmod 16\}, \\
[5] &= \{5, 11 \bmod 16\}, \\
[7] &= \{7, 9 \bmod 16\}
\end{aligned}
$$

からなる。素数冪$r = 23, 47, 23^2, 23^3$がどのセルに入り、いくらの重み$c(r)$を持つかを順に計算する。

1. **$r = 23$と$r = 47$の$\bmod\,11$と$\bmod\,16$**
   $23 \equiv 1 \pmod{11}$かつ$23 \equiv 7 \pmod{16}$、$47 = 4 \times 11 + 3 \equiv 3 \pmod{11}$かつ$47 = 2 \times 16 + 15 \equiv -1 \pmod{16}$である。$\bmod\,11$の非零平方剰余は$1^2 \equiv 1,\ 2^2 \equiv 4,\ 3^2 \equiv 9,\ 4^2 \equiv 5,\ 5^2 \equiv 3$ゆえ、$\chi_{11}(23) = \left(\frac{1}{11}\right) = +1$、$\chi_{11}(47) = \left(\frac{3}{11}\right) = +1$となる。よってどちらも行$v = 1$に入り、列は$t = [1]$よりそれぞれ$[23] = [7]$、$[47] = [1]$である。
2. **重み$c(23)$と$c(47)$の計算**
   $23 \equiv 3 \pmod 4$かつ$1319 \equiv 3 \pmod 4$、$1319 = 57 \times 23 + 8 \equiv 8 \pmod{23}$ゆえ、相互法則から

   $$
   \chi_{1319}(23) = -\left(\frac{1319}{23}\right) = -\left(\frac{8}{23}\right) = -\left(\frac{2}{23}\right)^3 = -1
   $$

   となる（$23 \equiv 7 \pmod 8$より$\left(\frac{2}{23}\right) = 1$）。また$47 \equiv 3 \pmod 4$、$1319 = 28 \times 47 + 3 \equiv 3 \pmod{47}$ゆえ、

   $$
   \chi_{1319}(47) = -\left(\frac{1319}{47}\right) = -\left(\frac{3}{47}\right) = \left(\frac{47}{3}\right) = \left(\frac{2}{3}\right) = -1
   $$

   を得る。したがって$c(23) = 2\log 23$、$c(47) = 2\log 47$である。
3. **高次冪$r = 23^2$と$r = 23^3$**
   $23^2 \equiv 1 \pmod{11}$、$[23^2] = [7]^2 = [49] = [1]$、$\chi_{1319}(23^2) = (-1)^2 = +1$ゆえ$c(23^2) = 0$となる。一方$23^3 \equiv 1 \pmod{11}$、$[23^3] = [7]^3 = [7]$、$\chi_{1319}(23^3) = (-1)^3 = -1$ゆえ$c(23^3) = 2\log 23$が再び現れる。

| 素数冪$r$ | $\chi_{11}(r)$ | 行$v(r)$ | 列$s = [r]$ | セル$(v, s)$ | $\chi_{1319}(r)$ | 重み$c(r)$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $23$ | $+1$ | $1$ | $[7]$ | $(1, [7])$ | $-1$ | $2\log 23$ |
| $47$ | $+1$ | $1$ | $[1]$ | $(1, [1])$ | $-1$ | $2\log 47$ |
| $23^2$ | $+1$ | $1$ | $[1]$ | $(1, [1])$ | $+1$ | $0$ |
| $23^3$ | $+1$ | $1$ | $[7]$ | $(1, [7])$ | $-1$ | $2\log 23$ |

なお行$v = 0$の例を挙げると、たとえば$r = 7$は$\chi_{11}(7) = -1$より$v(7) = 0$、列は$[7]$、また$1319 \equiv 3 \pmod 7$より$\chi_{1319}(7) = -\left(\frac{3}{7}\right) = +1$となって$c(7) = 0$である。同様に$r = 19$では$19 \equiv 8 \pmod{11}$より$\chi_{11}(19) = -1$で$v(19) = 0$、列は$[3]$、$\chi_{1319}(19) = -\left(\frac{8}{19}\right) = +1$（$19 \equiv 3 \pmod 8$）で$c(19) = 0$となる（$t \ne [1]$の作用で列が置換される例は<!--ex:long-window-comparison#exr-58-1|問題 {n}.1-->[問題 58.1](../exercises/ex58.md#exr-58-1)<!--/ex-->で扱う）。

---

<a id="sec-58-2"></a>
## §58.2 主要不等式$(M)$と共通主項の消去

::: prereq
### 平滑化残差$G(x)$の主項 | <!--ref:smoothed-reduction#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#def-36-1)<!--/ref-->
$G(y)$に現れる主項$-y\log y + (1 + \gamma_{\mathrm{E}})y$の形。

### 二行のセル表と四残差分解 | <!--ref:long-window-comparison#def-58-1|§{n}.1 定義 {n}.1-->[§58.1 定義 58.1](#def-58-1)<!--/ref-->
商群$H$、部分集合$T, T_2 \subseteq H$、セル$i = (v, s)$、および重み$c(r)$の定義。

### 短縮版の主項非負性と上下界結合 | <!--ref:gram-upper-bound#def-54-4|第{n}章 定義 {n}.4-->[第54章 定義 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ref-->・<!--ref:gram-upper-bound#thm-54-4|定理 {n}.4-->[定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->・<!--ref:main-inequality#lem-57-1|第{n}章 補題 {n}.1-->[第57章 補題 57.1](./ch57-main-inequality-and-completion.md#lem-57-1)<!--/ref-->・<!--ref:main-inequality#thm-57-1|定理 {n}.1-->[定理 57.1](./ch57-main-inequality-and-completion.md#thm-57-1)<!--/ref-->
短縮版の主項$h_{\mathrm{main}}$、誤差尺度$\mathcal{E}$、および$n \le d_T,\ h_{\mathrm{main}} \ge 0$による余次元項の消去。
:::

### セル重み付きの和と主要不等式$(M)$

前節の二行の表に対し、原版の証明は各セル$i = (v, s) \in \{0, 1\} \times H$へ正の重み$w_i > 0$を割り当てた素数冪和$P_{u, t, j}$を作り、その主項$M_{u, t, j}$との差を保型形式の比較不等式で上から抑える（ルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26) Part II `(II.14)`, `(II.16)`およびPart III §III.11 `(III.364)`）。

<a id="def-58-2"></a>
> **定義 58.2（セル重み付き和$P_{u, t, j}$・主項$M_{u, t, j}$および正規化因子$B$）**
> 定義 58.1の記号（$x,\ \varepsilon,\ q,\ d,\ n = 2^e,\ H,\ T,\ T_2 \subseteq H$）のもとで、$b := \exp(x^\varepsilon)$、および各$t \in T$に対する正の実数$a_t > 0$（$\lvert a_t/b - x\rvert \le 1$）をとる。また正整数$m \in \mathbb{N}$（リフト数）と$k \in \mathbb{N}$（初期階数）を定める。
>
> 1. **セルの重み$w_i$と指定セル$\mathcal{D}_u$**
>    各$u \in H$と添字$j \in \{1, \dots, m\}$に対し、$2n$個のセル$i = (v, s) \in \{0, 1\} \times H$上の正の実数重み$w_i = w_{u, j}(v, s) > 0$が与えられているとする。このうち**指定セル**の集合$\mathcal{D}_u := \{(1, s) : s \in u T_2\}$（要素数$\#T_2$）に対しては
>
>    $$
>    b \le w_i \le b + \frac{b}{n x^2} \qquad (i \in \mathcal{D}_u),
>    $$
>
>    それ以外の**非指定セル**$i \notin \mathcal{D}_u$に対しては
>
>    $$
>    \frac{a_t}{w_i} \ge \frac{1}{3}\exp\bigl(x^{\varepsilon/3}\bigr) \qquad (i \notin \mathcal{D}_u,\ \forall t \in T)
>    $$
>
>    が満たされるとする。
> 2. **重み付き素数冪和$P_{u, t, j}$・主項$M_{u, t, j}$・正規化因子$B$**
>    各$r = p^\alpha$（$\alpha \in \mathbb{N},\ p \ne 2, q$）が$t \in T$の表で属するセルを$i_t(r) := (v(r), t[r])$と記し、
>
>    $$
>    \begin{aligned}
>    P_{u, t, j} &:= \sum_{\substack{r = p^\alpha \\ p \ne 2, q}} c(r)\left(\frac{a_t}{r} - w_{i_t(r)}\right)_+, \\
>    M_{u, t, j} &:= a_t\left(\log a_t - 1 - \gamma_{\mathrm{E}} + c_{\chi_d} - \frac{1}{2n}\sum_{i \in \{0, 1\} \times H} \log w_i\right)
>    \end{aligned} \tag{58.3}
>    $$
>
>    と定める（$w_i = w_{u, j}(v, s)$、どのセルでも$w_i > 0$ゆえ$r \le a_t/w_i$の有限項のみが非零であり和は有限和である）。また密度$\delta := \frac{\#T_2}{n}$（条件$\delta \ge x^{-\varepsilon}$および$\frac{\#T}{n} \ge \frac{1}{2}x^{-\varepsilon/8}$を課す）を用いて、正規化因子を
>
>    $$
>    B := \frac{1}{2}(\#T)\,m b \delta
>    $$
>
>    とおく（本章で用いる$B$は格子テータ級数の双線形形式やベルヌーイ数とは別の正の実数であり、以降の証明では正規化分母としてのみ用いる）。

指定セルでは$w_i \approx b$ゆえ$\frac{a_t}{w_i} \approx x$となって残差が尺度$x$の素数和を拾う。逆に非指定セルでは$\frac{a_t}{w_i}$が下限$\frac{1}{3}\exp(x^{\varepsilon/3})$以上であり、その下限自体が十分大きい$x$で$x$より桁違いに大きくなるため、後の誤差評価で寄与が小さくなる（しかも重みの和はセルごとに有限和である）。

ここで、[`[Rub26]`](../references/bibliography.md#bib-rub26)原版ゼータ解説v2における**主要不等式$(M)$**の位置づけを整理しておこう。同解説Part III §III.11では、同一の$x$の各$u \in H$ごとに仮定$(\mathrm{H}0)$〜$(\mathrm{H}11)$の下で上界を与える主張が**Theorem M**であり、すべての$u \in H$で共通の$(m, k, b, T, T_2, (a_t)_{t \in T})$をとって$u \in H$にわたり平均した帰結が**Corollary M9**である。さらに仮定$(\mathrm{H}12)(\mathrm{c})(\mathrm{d})$のもとで十分大きい$x$にCorollary M9を適用した主張が`(III.364)`、すなわち次の**主要不等式$(M)$**である：

$$
\begin{aligned}
\frac{1}{n}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m} \bigl(P_{u, t, j} - M_{u, t, j}\bigr) &\le E, \\
0 \le \frac{E}{B} &\le x^{(C_{\mathrm{abs}} + e_L + 6)\varepsilon}\left(\frac{x}{m} + \frac{xm}{k} + m + \frac{k}{n^2}\right).
\end{aligned} \tag{58.4}
$$

ここで$C_{\mathrm{abs}}, e_L \ge 0$は$(\mathrm{H}12)$で先に固定される絶対定数である。式`(58.4)`が片側の不等式（上界のみ）であること、そして巨大な主項$M_{u, t, j}$をどう処理するかは、<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->の短縮版と構造が対比される。

短縮版では<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->（定理A＋B）と<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->（定理C）を比較する<!--ref:main-inequality#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-main-inequality-and-completion.md#thm-57-1)<!--/ref-->において、$n \le d_T$かつ$h_{\mathrm{main}} + \mathcal{E} \ge 0$（<!--ref:main-inequality#lem-57-1|同章 補題 {n}.1-->[同章 補題 57.1](./ch57-main-inequality-and-completion.md#lem-57-1)<!--/ref-->の$h_{\mathrm{main}} \ge 0$と$\mathcal{E} > 0$）を用いて余次元項$(n - d_T)(h_{\mathrm{main}} + \mathcal{E}) \le 0$を消去した。これに対し原版ゼータ解説[`[Rub26]`](../references/bibliography.md#bib-rub26) Part III §III.11 `(III.343)`, `(III.346)`–`(III.347)`では、同じ格子の平均傾斜$\mu_{\mathrm{CC}}$が上下の評価式の両辺に共通に現れ、引き算によって相殺する。この共通主項の相殺の骨格だけを誤差$D_1, D_2, D_3 \ge 0$で表すと、次の初等的な補題になる（これは引き算の骨格のみを示す模型であり、原版の$\mu_{\mathrm{CC}}$に関する解析的詳証に代わるものではない）。

<a id="lem-58-2"></a>
> **補題 58.2（共通主項の打ち消しによる片側評価の骨格）**
> 実数$\mu, s, U, M, P \in \mathbb{R}$と非負実数$D_1, D_2, D_3 \ge 0$が
>
> $$
> \begin{aligned}
> \mu + U - M &\le s + D_1, \\
> s &\le \mu + D_2, \\
> P &\le U + D_3
> \end{aligned}
> $$
>
> を満たすならば、$\mu$と$s$の値によらず$U - M \le D_1 + D_2$および$P - M \le D_1 + D_2 + D_3$が成り立つ。

**証明.** 最初の$2$式を辺々足し合わせると$\mu + s + U - M \le s + \mu + D_1 + D_2$となるから、両辺から$\mu + s$を引けば$U - M \le D_1 + D_2$を得る。さらに$P \le U + D_3$と合わせて$P - M \le (U - M) + D_3 \le D_1 + D_2 + D_3$となる。$\blacksquare$

---

<a id="sec-58-3"></a>
## §58.3 セルの指標展開と$u$平均

::: prereq
### 平滑化残差$G(x)$とオイラー定数$\gamma_{\mathrm{E}}$ | <!--ref:smoothed-reduction#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#def-36-1)<!--/ref-->
$G(y)$の定義と主項$-y\log y + (1 + \gamma_{\mathrm{E}})y$の形。

### 有限アーベル群の双対群と第1・第2直交関係 | <!--ref:dirichlet-characters#thm-37-1|第{n}章 定理 {n}.1-->[第37章 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref-->
有限アーベル群$H$の指標総数$\#\widehat{H} = \#H$、および第$1$・第$2$直交関係。

### 単元群の直積分解・導手と原始指標 | <!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->
互いに素な法に対する直積分解と、局所成分ごとの導手の積による誘導元原始指標の一意存在。

### 二行のセル表・四残差分解と重み付き和 | <!--ref:long-window-comparison#def-58-1|§{n}.1 定義 {n}.1-->[§58.1 定義 58.1](#def-58-1)<!--/ref-->・<!--ref:long-window-comparison#lem-58-1|補題 {n}.1-->[補題 58.1](#lem-58-1)<!--/ref-->・<!--ref:long-window-comparison#def-58-2|§{n}.2 定義 {n}.2-->[§58.2 定義 58.2](#def-58-2)<!--/ref-->
定義 58.1のセル$i = (v, s)$・重み$c(r)$、四残差分解`(58.2)`、および$P_{u, t, j}, M_{u, t, j}$。
:::

### セルの指標展開と主項$M_{u, t, j}$の相殺

次に、式`(58.4)`の左辺$P_{u, t, j} - M_{u, t, j}$がどのように4つの残差$G, G_{\chi_q}, G_{\chi_d}, G_\eta$と直結するかを証明しよう（[`[Rub26]`](../references/bibliography.md#bib-rub26) Part II `(II.20)`–`(II.30)`, `(II.33)`–`(II.36)`）。素朴に$2n$セルの和をそのまま扱うのではなく、各セルの和を**導手が$4nqd$の約数である原始指標**で展開することで、主項$\frac{y\log y}{2n} + C_i y$が近似なしの恒等式として分離され、さらに次節で非指定セルに原始指標一斉の評価を適用できるようになる。

展開の準備として、定義 58.1の群$H = (\mathbb{Z}/4n\mathbb{Z})^\times / \{\pm 1\}$上の指標$\xi \in \widehat{H}$とディリクレ指標の対応を固定する。自然な商準同型$\pi_H\colon (\mathbb{Z}/4n\mathbb{Z})^\times \to H$（$a \bmod 4n \mapsto [a]$）を通して合成$\xi \circ \pi_H$をとれば、法$4n$のディリクレ指標（とくに$\xi(-1) = 1$の偶指標）が得られる。<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->により、この法$4n$の指標には一意の導手$f_\xi \mid 4n$と誘導元の原始指標$\xi_{\mathrm{prim}} \bmod f_\xi$が対応する。とくに自明指標$\xi_0 \in \widehat{H}$では$f_{\xi_0} = 1$ゆえ$\xi_{0, \mathrm{prim}} = \mathbf{1}$（全整数で$1$、導手$1$）であり、$\xi \ne \xi_0$では$f_\xi \mid 4n$が$1$より大きい$2$の冪（よって$f_\xi$と$4n$は同じ素因数$2$のみを持つ）ゆえ$\gcd(r, 4n) = 1 \iff \gcd(r, f_\xi) = 1$が成り立つ。

したがって$\xi \ne \xi_0$のときはすべての整数$r \in \mathbb{Z}$で、また$\xi = \xi_0$のときはすべての奇数$r$で$\xi_{\mathrm{prim}}(r) = (\xi \circ \pi_H)(r)$が成り立ち、$\xi = \xi_0$かつ偶数の$r$でも$\xi_{0, \mathrm{prim}}(r) = 1$となる（以下、$\gcd(r, 4n) = 1$上の値や群$H$の指標の表記では略して$\xi$と記す）。同様に、奇素数$q, d$のルジャンドル指標についても、指数$0$はすべての整数$r \in \mathbb{Z}$（素点$r = q, d$を含む）で常に$1$をとる定数指標$\chi_q^0 := \mathbf{1},\ \chi_d^0 := \mathbf{1}$と規約する。こうして$(\xi, \ell, h) \in \widehat{H} \times \{0, 1\} \times \{0, 1\}$に対し、積

$$
\chi_{\xi, \ell, h} := \xi_{\mathrm{prim}}\,\chi_q^\ell\,\chi_d^h
$$

を定めよう。導手$f_\xi, q^\ell, d^h$が互いに素であることから、<!--ref:dirichlet-characters#lem-37-2|第{n}章 補題 {n}.2-->[第37章 補題 37.2](./ch37-dirichlet-characters-and-l-functions.md#lem-37-2)<!--/ref--> (1)の直積分解$U_{f_\xi q^\ell d^h} \xrightarrow{\sim} U_{f_\xi} \times U_{q^\ell} \times U_{d^h}$と<!--ref:dirichlet-characters#thm-37-2|同章 定理 {n}.2-->[同章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)の局所成分ごとの導手の積により、$\chi_{\xi, \ell, h}$は導手$f_\xi q^\ell d^h \mid 4nqd$の**原始指標**に一致する。また$(\xi, \ell, h)$が異なれば導手または$(\mathbb{Z}/4n\mathbb{Z})^\times,\ (\mathbb{Z}/q\mathbb{Z})^\times,\ (\mathbb{Z}/d\mathbb{Z})^\times$での値が異なるため、これらは相異なる$4n$個の原始指標であり、導手$1$の自明指標$\mathbf{1}$は$(\xi_0, 0, 0)$のときだけ現れる。

<a id="thm-58-1"></a>
> **定理 58.1（各セルの原始指標展開・主項の相殺と$u$平均恒等式）**
> 定義 58.1および定義 58.2の仮定のもとで、各セル$i = (v, s) \in \{0, 1\} \times H$に対し、行符号を$\beta := 2v - 1 \in \{\pm 1\}$とおき、
>
> $$
> \begin{aligned}
> S_i(y) &:= \sum_{r \in i} c(r)\left(\frac{y}{r} - 1\right)_+, \\
> \kappa_{i, t}(\xi, \ell, h) &:= \frac{1}{2n}\,\overline{\xi(t^{-1}s)}\,\beta^\ell (-1)^h
> \end{aligned}
> $$
>
> と定める（$r = p^\alpha,\ \alpha \in \mathbb{N},\ p \ne 2, q$）。このとき次が成り立つ。
>
> 1. **係数和とセル指示関数の展開**
>    $\kappa_{i, t}(\xi_0, 0, 0) = \frac{1}{2n}$かつ$\sum_{\xi \in \widehat{H}}\sum_{\ell = 0}^1\sum_{h = 0}^1 \lvert\kappa_{i, t}(\xi, \ell, h)\rvert = 2$であり、**すべての自然数$r \in \mathbb{N}$**に対して
>
>    $$
>    \Lambda(r)\sum_{\xi \in \widehat{H}}\sum_{\ell = 0}^1\sum_{h = 0}^1 \kappa_{i, t}(\xi, \ell, h)\,\chi_{\xi, \ell, h}(r)
>    = \begin{cases}
>    c(r) & (r = p^\alpha,\ p \ne 2, q,\ r \in i), \\
>    0 & (\text{それ以外})
>    \end{cases} \tag{58.5}
>    $$
>
>    が成り立つ。
> 2. **残差$R_i(y)$と主項の相殺**
>    すべての実数$y > 0$（とくに$y \ge 1$）に対して、
>
>    $$
>    \begin{aligned}
>    R_i(y) &:= \frac{1}{2n}G(y) + \sum_{(\xi, \ell, h) \ne (\xi_0, 0, 0)} \kappa_{i, t}(\xi, \ell, h)\,G_{\chi_{\xi, \ell, h}}(y), \\
>    C_i &:= -\frac{1 + \gamma_{\mathrm{E}}}{2n} - \sum_{(\xi, \ell, h) \ne (\xi_0, 0, 0)} \kappa_{i, t}(\xi, \ell, h)\,c_{\chi_{\xi, \ell, h}}
>    \end{aligned}
>    $$
>
>    とおくと、$S_i(y) = \frac{y\log y}{2n} + C_i y + R_i(y)$および$\sum_{i \in \{0, 1\} \times H} C_i = -1 - \gamma_{\mathrm{E}} + c_{\chi_d}$が成り立つ。したがって任意の$u \in H,\ t \in T,\ j \in \{1, \dots, m\}$に対し
>
>    $$
>    \begin{aligned}
>    \sum_{i \in \{0, 1\} \times H} w_i\,S_i\!\left(\frac{a_t}{w_i}\right) &= P_{u, t, j}, \\
>    P_{u, t, j} - M_{u, t, j} &= \sum_{i \in \{0, 1\} \times H} w_i\,R_i\!\left(\frac{a_t}{w_i}\right)
>    \end{aligned} \tag{58.6}
>    $$
>
>    が誤差なしの恒等式として成り立つ。
> 3. **$u$平均による指定セルの集約**
>    指定セル$\mathcal{D}_u = \{(1, s) : s \in u T_2\}$（$\#T_2 = n\delta$）について$u \in H$にわたり平均をとると、$a_t / b \ge 1$のもとで
>
>    $$
>    \frac{1}{n}\sum_{u \in H}\sum_{i \in \mathcal{D}_u} b\,R_i\!\left(\frac{a_t}{b}\right) = \frac{\delta b}{2}\,R_{q, d}\!\left(\frac{a_t}{b}\right) \tag{58.7}
>    $$
>
>    が係数式の直交性から直接成り立つ。

**証明.** **(1)** $\kappa_{i, t}(\xi_0, 0, 0) = \frac{1}{2n}$は定義から明らかであり、各指標値が単位円上にあるから$\lvert\kappa_{i, t}(\xi, \ell, h)\rvert = \frac{1}{2n}$、和の項数は$\#H \times 2 \times 2 = 4n$ゆえ総和は$4n \cdot \frac{1}{2n} = 2$である。

式`(58.5)`左辺（$\Lambda(r)$を含む和全体）を

$$
K(r) := \Lambda(r)\sum_{\xi \in \widehat{H}}\sum_{\ell = 0}^1\sum_{h = 0}^1 \kappa_{i, t}(\xi, \ell, h)\,\chi_{\xi, \ell, h}(r)
$$

とおき、$\ell, h$の和を因数分解して整理する。$r$が素数冪$p^\alpha$（$\alpha \in \mathbb{N}$）でないときは$\Lambda(r) = 0$で両辺$0$となる。以下$r = p^\alpha$とし、$p$を$3$通りに分ける。

- **$p \in \{2, q\}$のとき**
  $\chi_{\xi, \ell, h}(r) = \xi_{\mathrm{prim}}(r)\chi_q^\ell(r)\chi_d^h(r)$で、補題 58.1 (2)より$\chi_d(r) = 1$である。ゆえに$h = 0, 1$について$\sum_{h=0}^1 (-1)^h \chi_d^h(r) = 1 - 1 = 0$となり、$K(r)$全体が$0$になる。
- **$p = d$のとき**
  $\gcd(d, 4nq) = 1$ゆえ$\xi_{\mathrm{prim}}(d^\alpha) = \xi([d^\alpha])$かつ$\chi_q(d^\alpha) \in \{\pm 1\}$であり、

  $$
  K(d^\alpha) = \frac{\log d}{2n}\left(\sum_{\xi \in \widehat{H}} \overline{\xi(t^{-1}s)}\,\xi([d^\alpha])\right)\bigl(1 + \beta\chi_q(d^\alpha)\bigr)
  $$

  となる。<!--ref:dirichlet-characters#thm-37-1|第{n}章 定理 {n}.1-->[第37章 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref-->（$H$の第$2$直交関係）より$\xi$の和は$[d^\alpha] = t^{-1}s$（すなわち$t[d^\alpha] = s$）のとき$n$、それ以外で$0$である。また$1 + \beta\chi_q(d^\alpha)$は$\chi_q(d^\alpha) = \beta = 2v - 1$（すなわち$v(d^\alpha) = v$）のとき$2$、それ以外で$0$ゆえ、$K(d^\alpha) = (\log d)\mathbf{1}_{d^\alpha \in i} = c(d^\alpha)\mathbf{1}_{d^\alpha \in i}$を得る。
- **$p \notin \{2, q, d\}$のとき**
  $\gcd(r, 4nqd) = 1$ゆえ$\xi_{\mathrm{prim}}(r) = \xi([r])$、$\chi_q(r) \in \{\pm 1\}$、$\chi_d(r) \in \{\pm 1\}$であり、同様に

  $$
  K(r) = \frac{\log p}{2n}\left(\sum_{\xi \in \widehat{H}} \overline{\xi(t^{-1}s)}\,\xi([r])\right)\bigl(1 + \beta\chi_q(r)\bigr)\bigl(1 - \chi_d(r)\bigr)
  $$

  となる。$H$の第$2$直交関係と$1 + \beta\chi_q(r) = 2\mathbf{1}_{v(r) = v}$より$K(r) = (1 - \chi_d(r))(\log p)\mathbf{1}_{r \in i} = c(r)\mathbf{1}_{r \in i}$を得る。

**(2)** すべての$y > 0$に対し、式`(58.5)`の両辺に$\bigl(\frac{y}{r} - 1\bigr)_+$を掛けて$r \ge 1$で和をとる（$r \le y$の有限和）と、

$$
\begin{aligned}
S_i(y)
&= \frac{1}{2n}\sum_{r = 1}^{\infty}\Lambda(r)\left(\frac{y}{r} - 1\right)_+ \\
&\quad + \sum_{(\xi, \ell, h) \ne (\xi_0, 0, 0)} \kappa_{i, t}(\xi, \ell, h)\sum_{r = 1}^{\infty}\Lambda(r)\chi_{\xi, \ell, h}(r)\left(\frac{y}{r} - 1\right)_+
\end{aligned}
$$

となる。定義 58.1 (1)を代入すれば、自明指標から主項$\frac{1}{2n}\bigl(y\log y - (1 + \gamma_{\mathrm{E}})y\bigr)$が、各非主原始指標和$\chi = \chi_{\xi, \ell, h}$から線形項$-c_\chi y$が分離され、$S_i(y) = \frac{y\log y}{2n} + C_i y + R_i(y)$を得る。

続いて$C_i$を全$2n$セル$i = (v, s) \in \{0, 1\} \times H$で足し上げる。<!--ref:dirichlet-characters#thm-37-1|第{n}章 定理 {n}.1-->[第37章 定理 37.1](./ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ref-->（$H$の第$1$直交関係）より、$t \in H$を固定したとき$\sum_{s \in H}\overline{\xi(t^{-1}s)} = \xi(t)\sum_{s \in H}\overline{\xi(s)}$は$\xi = \xi_0$で$n$、$\xi \ne \xi_0$で$0$である。さらに行の和では$\sum_{v \in \{0, 1\}} (2v - 1)^\ell = (-1)^\ell + 1^\ell$が$\ell = 0$で$2$、$\ell = 1$で$0$になる。よって

$$
\begin{aligned}
\sum_{i \in \{0, 1\} \times H} \kappa_{i, t}(\xi, \ell, h)
&= \frac{1}{2n}(n\mathbf{1}_{\xi = \xi_0})(2\mathbf{1}_{\ell = 0})(-1)^h \\
&= \begin{cases} (-1)^h & (\xi = \xi_0,\ \ell = 0), \\ 0 & (\text{それ以外}) \end{cases}
\end{aligned}
$$

となる。$(\xi, \ell, h) \ne (\xi_0, 0, 0)$の項では$(\xi_0, 0, 1)$すなわち$\chi_{\xi_0, 0, 1} = \chi_d$だけが係数$-1$で残り、$2n$セル分の$-(1 + \gamma_{\mathrm{E}})/(2n)$と合わせて

$$
\sum_{i \in \{0, 1\} \times H} C_i = -(1 + \gamma_{\mathrm{E}}) + c_{\chi_d}
$$

を得る。正数$w_i > 0$に対する正部分の正斉次性$w_i\bigl(\frac{a_t}{w_i r} - 1\bigr)_+ = \bigl(\frac{a_t}{r} - w_i\bigr)_+$と$S_i(y)$の定義より$\sum_i w_i S_i(a_t / w_i) = P_{u, t, j}$であり、他方$\frac{w_i}{2n}\bigl(\frac{a_t}{w_i}\log\frac{a_t}{w_i}\bigr) = \frac{a_t\log a_t - a_t\log w_i}{2n}$ゆえ、全$2n$セルの和は

$$
\begin{aligned}
\sum_{i \in \{0, 1\} \times H} w_i\,S_i\!\left(\frac{a_t}{w_i}\right)
&= a_t\left(\log a_t - \frac{1}{2n}\sum_{i} \log w_i + \sum_{i} C_i\right) + \sum_{i} w_i\,R_i\!\left(\frac{a_t}{w_i}\right) \\
&= M_{u, t, j} + \sum_{i} w_i\,R_i\!\left(\frac{a_t}{w_i}\right)
\end{aligned}
$$

となり、式`(58.6)`が従う。

**(3)** $y := \frac{a_t}{b} \ge 1$とおく。$\mathcal{D}_u = \{(1, s) : s \in u T_2\}$（$\beta = 2\cdot 1 - 1 = +1$）を全$u \in H$で足し上げるとき、各$s \in H$は$u = s r_2^{-1}$（$r_2 \in T_2$）のときに限り$s \in u T_2$に属するため、どの列$s \in H$もちょうど$\#T_2 = n\delta$回ずつ数えられる。よって

$$
\begin{aligned}
\frac{1}{n}\sum_{u \in H}\sum_{i \in \mathcal{D}_u} b\,R_i(y)
&= \frac{b}{n}(\#T_2)\sum_{s \in H} R_{(1, s)}(y) \\
&= \delta b\sum_{s \in H}\biggl(\frac{1}{2n}G(y) \\
&\qquad + \sum_{(\xi, \ell, h) \ne (\xi_0, 0, 0)} \frac{1}{2n}\overline{\xi(t^{-1}s)}(-1)^h G_{\chi_{\xi, \ell, h}}(y)\biggr)
\end{aligned}
$$

となる。$s \in H$の和で第$1$直交関係を再び用いれば$\xi \ne \xi_0$の項がすべて消えて$\xi = \xi_0$（$\sum_{s \in H} 1 = n$）のみが残り、$(\ell, h) \in \{(0, 0), (1, 0), (0, 1), (1, 1)\}$の$4$項がそれぞれ$\chi_{\xi_0, 0, 0} = \mathbf{1}$、$\chi_{\xi_0, 1, 0} = \chi_q$、$\chi_{\xi_0, 0, 1} = \chi_d$、$\chi_{\xi_0, 1, 1} = \eta$として残る。ゆえに補題 58.1 (3)の式`(58.2)`から

$$
\begin{aligned}
\frac{1}{n}\sum_{u \in H}\sum_{i \in \mathcal{D}_u} b\,R_i(y)
&= \frac{\delta b}{2}\bigl(G(y) + G_{\chi_q}(y) - G_{\chi_d}(y) - G_\eta(y)\bigr) \\
&= \frac{\delta b}{2}\,R_{q, d}(y)
\end{aligned}
$$

を得る（$y = a_t / b \ge 1$）。$\blacksquare$

ここで$u$の平均がどこまで必要かも確認しておこう。$T_2 = H$であれば単一の$u = [1]$だけで全列を尽くすため式`(58.7)`に十分であり、また$T_2$が$H$の部分群であれば商群$H/T_2$の剰余類の代表元だけを動かしても各列が均等に現れて相殺する（<!--ex:long-window-comparison#exr-58-2|問題 {n}.2-->[問題 58.2](../exercises/ex58.md#exr-58-2)<!--/ex--> (1)の$n = 4,\ T_2 = \{[1], [7]\}$の例でも、$H/T_2$の代表元$u = [1], [3]$の$2$通りの平均ですでに相殺が起きる）。しかし一般の部分集合$T_2 \subseteq H$では単一の$u$（や単一のセル）だけで$\xi \ne \xi_0$の項が消えて式`(58.7)`が成り立つ保証はないのに対し、$u \in H$全体の平均をとれば$T_2$の構造によらず各列が均等に現れる<!--mn:mn-58-2-->。$T_2 \subsetneq H$で単一の$u = [1]$に固定したときに余分な指標項が残る様子と、平均でそれが消える計算は<!--ex:long-window-comparison#exr-58-2|問題 {n}.2-->[問題 58.2](../exercises/ex58.md#exr-58-2)<!--/ex-->の$n = 4$の具体例で直接確かめる。

::: margin mn-58-2 | 平均をとる理由 | $T_2$の構造によらず各列が均等に現れる
$T_2 = H$なら単一の$u = [1]$で十分ですが、一般の$T_2 \subseteq H$では単一の$u$だけで$\xi \ne \xi_0$の項が消える保証はありません。$H$全体で$u$平均をとることで、どんな$T_2$でも各列がちょうど$\#T_2$回ずつ現れ、$R_{q, d}$の$4$項が抽出されます。
:::

---

<a id="sec-58-4"></a>
## §58.4 三段階の誤差評価と結合残差の抽出

::: prereq
### アーベルの部分和分とチェビシェフの上界 | <!--ref:arithmetic-abel#thm-1-3|第{n}章 定理 {n}.3-->[第1章 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref-->・<!--ref:prime-map#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->
階段和の積分変換とすべての$t \ge 1$に対するチェビシェフ評価$\psi(t) = O(t)$。

### セルの定義と指標展開・$u$平均恒等式 | <!--ref:long-window-comparison#def-58-1|§{n}.1 定義 {n}.1-->[§58.1 定義 58.1](#def-58-1)<!--/ref-->・<!--ref:long-window-comparison#def-58-2|§{n}.2 定義 {n}.2-->[§58.2 定義 58.2](#def-58-2)<!--/ref-->・<!--ref:long-window-comparison#thm-58-1|§{n}.3 定理 {n}.1-->[§58.3 定理 58.1](#thm-58-1)<!--/ref-->
定義 58.1と定義 58.2の尺度・重み条件、式`(58.6)`、および式`(58.7)`。
:::

### 誤差評価の三段階と$R_{q, d}(x)$の取り出し

前節の式`(58.6)`を$u, t, j$で足し上げると、各項は指定セル$\mathcal{D}_u$での和と非指定セル$i \notin \mathcal{D}_u$での和に分かれる。主要不等式$(M)$（式`(58.4)`）から目的の$R_{q, d}(x)$を引き出すためには、非指定セルの寄与、指定セルの重み$w_i = b + \Delta_i$を基準値$b$へ丸める誤差、そして$a_t / b$を$x$へ丸める誤差の$3$つを抑える必要がある。

ルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)原版ゼータ解説v2 Part III §III.11 §7（同節「What the proof uses」）で整理されている通り、この段階では次の$2$つの評価を用いる。ここで**評価B**（Estimate B、同節`(III.366)`）は同解説が置いた仮定$(\mathrm{H}12)(\mathrm{b})$における範囲$Y_{\mathrm{aux}} \le y' \le x$（同節の記号では$Y \le y' \le x$）の$y' = x$の場合を取り出した$3$本のひねり評価であり、**評価C**（Estimate C、同節`(III.367)`）は別にそのデータの下で同解説のTheorem III.2.1を適用して導かれる評価である（Theorem III.1.1自体から窓上のデータとの同時存在を導くものではない）。以下、表記の重複を避けて定数付き$O_\varepsilon$の暗黙定数が固定した$\varepsilon$にのみ依存し、窓の位置や選択される$(q, d)$には依存しないことを明記する。

- **評価B（[`[Rub26]`](../references/bibliography.md#bib-rub26) `(III.366)`）**
  $3$つの補助原始指標$\chi \in \{\chi_q, \chi_d, \eta\}$のそれぞれに対して

  $$
  \begin{aligned}
  \lvert G_\chi(x)\rvert &\le x^{1/2 + \varepsilon/2}, \\
  \lvert c_\chi\rvert &\le 4\log x.
  \end{aligned}
  $$

- **評価C（[`[Rub26]`](../references/bibliography.md#bib-rub26) `(III.367)`）**
  導手が$4nqd$を割り切る**すべての**原始指標$\chi$（導手$1$の$G_{\mathbf{1}}(y) = G(y)$も含む）と、$y \ge \frac{1}{3}\exp(x^{\varepsilon/3})$を満たすすべての実数$y$に対して

  $$
  \lvert G_\chi(y)\rvert \le y\exp\bigl(-x^{\varepsilon/8}\bigr).
  $$

これらの評価を定理 58.1の恒等式と組み合わせ、$3$段階の誤差評価を本書で証明しよう。

<a id="lem-58-3"></a>
> **補題 58.3（非指定セル・指定セル摂動・尺度置換の三段階誤差評価）**
> 定義 58.1および定義 58.2の条件（$x^{2 + 8\varepsilon} \le n \le 2 x^{2 + 8\varepsilon},\ \delta \ge x^{-\varepsilon},\ \lvert a_t/b - x\rvert \le 1,\ B = \frac{1}{2}(\#T) m b \delta$）に加え、$x \ge 3$かつ$\frac{1}{3}\exp(x^{\varepsilon/3}) \ge 1$を満たす十分大きな実数$x$のもとで、**評価B**と**評価C**が成り立つと仮定する。このとき次が成り立つ。
>
> 1. **非指定セルの誤差**
>
>    $$
>    \begin{aligned}
>    \frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\sum_{i \notin \mathcal{D}_u} w_i\left\lvert R_i\!\left(\frac{a_t}{w_i}\right)\right\rvert
>    &\le 8n(x + 1)\delta^{-1}\exp\bigl(-x^{\varepsilon/8}\bigr) \\
>    &= o_\varepsilon(1) \qquad (x \to \infty).
>    \end{aligned}
>    $$
>
> 2. **指定セルでの重み摂動誤差**
>    $i \in \mathcal{D}_u$における$w_i = b + \Delta_i$（$0 \le \Delta_i \le \frac{b}{n x^2}$）を$b$に置き換える誤差は
>
>    $$
>    \begin{aligned}
>    \frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\sum_{i \in \mathcal{D}_u} \left\lvert w_i\,R_i\!\left(\frac{a_t}{w_i}\right) - b\,R_i\!\left(\frac{a_t}{b}\right)\right\rvert
>    &= O\!\left(\frac{1}{x}\right).
>    \end{aligned}
>    $$
>
> 3. **尺度$a_t/b$から$x$への置換と平均式の評価**
>    $\lvert a_t/b - x\rvert \le 1$ゆえ各$t \in T$で$\bigl\lvert R_{q, d}(a_t/b) - R_{q, d}(x)\bigr\rvert = O(\log x)$であり、式`(58.6)`および`(58.7)`と合わせて
>
>    $$
>    \begin{aligned}
>    \frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\bigl(P_{u, t, j} - M_{u, t, j}\bigr)
>    &= R_{q, d}(x) + O_\varepsilon(1 + \log x)
>    \end{aligned}
>    $$
>
>    が成り立つ（$O_\varepsilon(1 + \log x)$の暗黙定数は$\varepsilon$のみに依存する）。

**証明.** **(1)** 非指定セル$i \notin \mathcal{D}_u$では$y_i := \frac{a_t}{w_i} \ge \frac{1}{3}\exp(x^{\varepsilon/3}) \ge 1$である。定理 58.1 (2)の$R_i(y_i)$の各項の指標$\chi_{\xi, \ell, h}$は導手が$4nqd$の約数である原始指標ゆえ、評価Cと定理 58.1 (1)の係数絶対値総和$2$を適用すると、

$$
\begin{aligned}
w_i\left\lvert R_i\!\left(\frac{a_t}{w_i}\right)\right\rvert
&\le w_i \cdot 2 \cdot \frac{a_t}{w_i}\exp\bigl(-x^{\varepsilon/8}\bigr) \\
&= 2 a_t \exp\bigl(-x^{\varepsilon/8}\bigr) \\
&\le 2b(x + 1)\exp\bigl(-x^{\varepsilon/8}\bigr)
\end{aligned}
$$

を得る（$\lvert a_t/b - x\rvert \le 1$より$a_t \le b(x + 1)$）。非指定セルの個数は高々$2n$個であるため、$u, t, j$で足して$n B = \frac{1}{2}n(\#T) m b \delta$で割れば、

$$
\begin{aligned}
\frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\sum_{i \notin \mathcal{D}_u} w_i\left\lvert R_i\!\left(\frac{a_t}{w_i}\right)\right\rvert
&\le \frac{n(\#T)m\cdot 2n\cdot 2b(x + 1)\exp(-x^{\varepsilon/8})}{\frac{1}{2}n(\#T)m b \delta} \\
&= 8n(x + 1)\delta^{-1}\exp\bigl(-x^{\varepsilon/8}\bigr)
\end{aligned}
$$

となる。さらに$n \le 2x^{2 + 8\varepsilon}$と$\delta^{-1} \le x^\varepsilon$を代入すれば、右辺は$16(x + 1)x^{2 + 9\varepsilon}\exp(-x^{\varepsilon/8})$で抑えられ、固定した$\varepsilon > 0$のもとで$x \to \infty$のとき$0$へ収束する（すなわち$o_\varepsilon(1)$）。

**(2)** 指定セル$i \in \mathcal{D}_u$では$w_i = b + \Delta_i$（$0 \le \Delta_i \le \frac{b}{n x^2}$）である。定理 58.1 (2)の$S_i(y) = \frac{y\log y}{2n} + C_i y + R_i(y)$の両辺に$w_i$を掛けて$y = a_t/w_i$を代入し、同様に$b$を掛けて$y = a_t/b$を代入して引き算すると、$\frac{a_t\log a_t}{2n}$および$C_i a_t$の項が相殺し、

$$
\begin{aligned}
w_i R_i\!\left(\frac{a_t}{w_i}\right) - b R_i\!\left(\frac{a_t}{b}\right)
&= \left(w_i S_i\!\left(\frac{a_t}{w_i}\right) - b S_i\!\left(\frac{a_t}{b}\right)\right) \\
&\quad + \frac{a_t}{2n}(\log w_i - \log b)
\end{aligned}
$$

を得る。この右辺の第$1$項を評価するため、$y \mapsto (y)_+$の$1$-リプシッツ性$\lvert (A)_+ - (B)_+\rvert \le \lvert A - B\rvert$と、$r > a_t/b$のとき$r > a_t/w_i$も成り立って両方の正部分が$0$になることに注意する。$a_t/b \le x + 1$かつ$0 \le c(r) \le 2\Lambda(r)$（定義 58.1）であるから、チェビシェフ評価$\psi(x + 1) = \sum_{r \le x+1}\Lambda(r) = O(x)$（<!--ref:prime-map#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-chebyshev-and-prime-error.md#thm-2-2)<!--/ref-->）より

$$
\begin{aligned}
\left\lvert w_i S_i\!\left(\frac{a_t}{w_i}\right) - b S_i\!\left(\frac{a_t}{b}\right)\right\rvert
&\le \sum_{\substack{r \in i \\ r \le x + 1}} c(r)\left\lvert\left(\frac{a_t}{r} - w_i\right)_+ - \left(\frac{a_t}{r} - b\right)_+\right\rvert \\
&\le 2\psi(x + 1)\,\Delta_i = O(x\Delta_i)
\end{aligned}
$$

となる。一方、第$2$項（主項の差）は$\log w_i - \log b = \log(1 + \Delta_i/b) \in [0, \Delta_i/b]$および$a_t \le b(x + 1)$より

$$
0 \le \frac{a_t}{2n}(\log w_i - \log b) \le \frac{a_t \Delta_i}{2n b} \le \frac{(x + 1)\Delta_i}{2n} = O(x\Delta_i)
$$

で抑えられる。よってセルごとに$\bigl\lvert w_i R_i(a_t/w_i) - b R_i(a_t/b)\bigr\rvert = O(x\Delta_i) = O\bigl(\frac{b}{nx}\bigr)$である。各$(u, t, j)$には指定セルが$\#T_2 = n\delta$個しかなく、総和を$n B = \frac{1}{2}n(\#T) m b \delta$で割ると因子$n, \#T, m, b, \delta$がすべて約分され、$O(1/x)$を得る。

**(3)** $y := a_t / b$とおくと$\lvert y - x\rvert \le 1$（とくに$x \ge 3$より$y \ge x - 1 \ge 2 \ge 1$、かつ$y \le x + 1$）である。式`(58.1)`における$R_{q, d}(y) - R_{q, d}(x)$の差を$3$つに分けて評価する。

第$1$に素数冪和$S_{q, d}$の差は、係数$(1 + \chi_q(r))(1 - \chi_d(r)) \in [0, 4]$と正部分の$1$-リプシッツ性、さらに$\max(x, y) \le x + 1$より

$$
\begin{aligned}
\left\lvert S_{q, d}(y) - S_{q, d}(x)\right\rvert
&\le 4\sum_{1 \le r \le x + 1}\frac{\Lambda(r)}{r}\lvert y - x\rvert \\
&\le 4\sum_{1 \le r \le x + 1}\frac{\Lambda(r)}{r}
\end{aligned}
$$

となる。アーベルの部分和分（<!--ref:arithmetic-abel#thm-1-3|第{n}章 定理 {n}.3-->[第1章 定理 1.3](./ch01-arithmetic-and-abel-summation.md#thm-1-3)<!--/ref-->）を$f(u) = 1/u$に適用すれば、$\psi(u) = O(u)$より

$$
\begin{aligned}
\sum_{1 \le r \le x + 1}\frac{\Lambda(r)}{r}
&= \frac{\psi(x + 1)}{x + 1} + \int_1^{x + 1}\frac{\psi(u)}{u^2}\,du \\
&= O(1 + \log x) \\
&= O(\log x)
\end{aligned}
$$

である（$x \ge 3$）。第$2$に主項$u \log u$の差は、平均値の定理からある$u_0 \in [x - 1, x + 1]$に対して$\lvert y\log y - x\log x\rvert = (\log u_0 + 1)\lvert y - x\rvert \le \log(x + 1) + 1 = O(\log x)$である。

第$3$に$1$次項の差は$\lvert 1 + \gamma_{\mathrm{E}} + c_{\chi_q} - c_{\chi_d} - c_\eta\rvert \lvert y - x\rvert$であり、評価Bの$\lvert c_\chi\rvert \le 4\log x$を$3$項に適用すれば$O(\log x)$（定数も絶対定数）となる。ゆえにすべての$t \in T$で$\lvert R_{q, d}(a_t/b) - R_{q, d}(x)\rvert = O(\log x)$である。

最後に式`(58.6)`を$u, t, j$で和をとり$n B$で割ると、定理 58.1 (3)の式`(58.7)`（$\sum_{t \in T}\sum_{j=1}^m \frac{\delta b}{2} R_{q, d}(a_t/b)$を$B = \frac{1}{2}(\#T) m b \delta$で割ると平均$\frac{1}{\#T}\sum_{t \in T} R_{q, d}(a_t/b)$になる）と(1), (2), (3)の誤差評価より

$$
\begin{aligned}
\frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\bigl(P_{u, t, j} - M_{u, t, j}\bigr)
&= R_{q, d}(x) + O(\log x) + O\!\left(\frac{1}{x}\right) + o_\varepsilon(1) \\
&= R_{q, d}(x) + O_\varepsilon(1 + \log x)
\end{aligned}
$$

を得る（$o_\varepsilon(1)$は$\varepsilon$のみに依存する閾値以降で有界、$O(\log x)$と$O(1/x)$の暗黙定数は絶対定数である）。$\blacksquare$

---

<a id="sec-58-5"></a>
## §58.5 長い窓からの帰着と短縮版経路との比較

::: prereq
### リーマン予想・ランダウの正値性と長い窓帰着 | <!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->・<!--ref:landau-positivity#thm-35-1|第{n}章 定理 {n}.1-->[第35章 定理 35.1](./ch35-landau-positivity-and-oscillation.md#thm-35-1)<!--/ref-->・<!--ref:smoothed-reduction#lem-36-1|第{n}章 補題 {n}.1-->[第36章 補題 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#lem-36-1)<!--/ref-->・<!--ref:smoothed-reduction#prop-36-1|命題 {n}.1-->[命題 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#prop-36-1)<!--/ref-->・<!--ref:smoothed-reduction#thm-36-1|定理 {n}.1-->[定理 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#thm-36-1)<!--/ref-->
リーマン予想の定式化、メリン変換$F(s)$の正の実軸$(0, \infty)$上の無極性、および任意に大きい窓$[Y, Y^{3/2}]$全体での片側上界$G(x) \le C x^\theta$からの無零点帰着。

### 短縮版経路の残差と帰着完結 | <!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-2|定理 {n}.2-->[定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->・<!--ref:dirichlet-grh#cor-41-1|系 {n}.1-->[系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->・<!--ref:main-inequality#lem-57-1|第{n}章 補題 {n}.1-->[第57章 補題 57.1](./ch57-main-inequality-and-completion.md#lem-57-1)<!--/ref-->・<!--ref:main-inequality#lem-57-3|補題 {n}.3-->[補題 57.3](./ch57-main-inequality-and-completion.md#lem-57-3)<!--/ref-->・<!--ref:main-inequality#thm-57-1|定理 {n}.1-->[定理 57.1](./ch57-main-inequality-and-completion.md#thm-57-1)<!--/ref-->〜<!--ref:main-inequality#thm-57-4|定理 {n}.4-->[定理 57.4](./ch57-main-inequality-and-completion.md#thm-57-4)<!--/ref-->
法$q_0 = 18480 q'$と$q = 1$での残差$R_q(x)$、高さ$H_0$ごとの素数$d$選択、および短縮版の二尺度分解・実数補間と帰着。

### 本章の主要不等式$(M)$と三段階誤差評価 | <!--ref:long-window-comparison#lem-58-1|§{n}.1 補題 {n}.1-->[§58.1 補題 58.1](#lem-58-1)<!--/ref-->・<!--ref:long-window-comparison#sec-58-2|§{n}.2-->[§58.2](#sec-58-2)<!--/ref-->・<!--ref:long-window-comparison#lem-58-3|§{n}.4 補題 {n}.3-->[§58.4 補題 58.3](#lem-58-3)<!--/ref-->
四残差分解`(58.2)`、主要不等式$(M)$の`(58.4)`、および補題 58.3の誤差評価。
:::

### 窓データ仮定$(\mathrm{H}12)$からの帰結と長い窓によるRHへの道筋

ルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)原版ゼータ解説v2 Part III §III.11 §7では、仮定$(\mathrm{H}12)(\mathrm{a})$〜$(\mathrm{e})$として長い窓上のデータ供給条件を定めている。ここからは$(\mathrm{H}12)$全体を再現せず、次の導出に使う帰結だけを量化順序に沿って抜き出して仮定しよう（別の存在主張から別々の変数を組み替えることはしない）：

1. 先に絶対定数$C_{\mathrm{abs}}, e_L \ge 0$と閾値$\varepsilon_1 \in (0, \frac{1}{52}]$が固定される。
2. 各$\varepsilon \in (0, \varepsilon_1)$に対して定数$J = J(\varepsilon) \ge 1$等が固定され、補題 58.3の誤差閾値も$\varepsilon$のみで一様に決まる。
3. 任意の$Y_0 \ge 1$に対してある実数$Z \ge Y_0$が存在して、長い窓$[Z, Z^{3/2}]$内の**すべての実数$x \in [Z, Z^{3/2}]$**に対し、ある内部補助規模$Y_{\mathrm{aux}} \in [x^{1/J}, x]$（<!--ref:smoothed-reduction#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#thm-36-1)<!--/ref-->の窓左端記号$Y$とは別であり、$Z$と一致する必要はない）と、次の性質を満たすデータ$(q, d, n, m, k, b, T, T_2, (a_t)_{t \in T}, (w_{u, j}))$が存在する（$q, d$等は$x$に依存してよい）：
   - $q, d, n, m, k, b, T, T_2, (a_t)_{t \in T}$はその$x$におけるすべての$u \in H$と$j \in \{1, \dots, m\}$に共通であり、セル重み$w_{u, j}$は$u \in H$と$j \in \{1, \dots, m\}$に依存する。
   - その$x$で$(\mathrm{H}0)$および全$u \in H$にわたる共通供給条件$(\mathrm{H}12)(\mathrm{d})$により、<!--ref:long-window-comparison#def-58-1|§{n}.1 定義 {n}.1-->[§58.1 定義 58.1](#def-58-1)<!--/ref-->および<!--ref:long-window-comparison#def-58-2|§{n}.2 定義 {n}.2-->[§58.2 定義 58.2](#def-58-2)<!--/ref-->の条件（奇素数$q, d$の相異性と合同条件$q \equiv 3 \pmod 8,\ d \equiv 7 \pmod{16},\ q \mid (d + 1)$、$n = 2^e$、尺度$b = \exp(x^\varepsilon)$、$\lvert a_t/b - x\rvert \le 1$、指定セル・非指定セルにおける正の重み$w_{u, j}(v, s) > 0$の上下界条件）をすべて満たす。
   - 主要不等式$(M)$（式`(58.4)`）、仮定$(\mathrm{H}12)(\mathrm{b})$の$y' = x$の場合である評価B、そのデータの下でTheorem III.2.1から従う評価C、ならびに$n$の大きさに関する$(\mathrm{H}12)(\mathrm{c})$、密度に関する$(\mathrm{H}0)(\mathrm{h})$、$m$の上界と$xm \le k$に関する$(\mathrm{H}0)(\mathrm{b})$、$m$の下界と$k$の上界に関する$(\mathrm{H}12)(\mathrm{e})$の諸条件

     $$
     \begin{aligned}
     x^{2 + 8\varepsilon} &\le n \le 2 x^{2 + 8\varepsilon}, \\
     \delta &= \frac{\#T_2}{n} \ge x^{-\varepsilon}, \\
     \frac{\#T}{n} &\ge \frac{1}{2}x^{-\varepsilon/8}, \\
     x^{1/2 - \varepsilon} &\le m \le x^{1/2 + \varepsilon/2}, \\
     x m &\le k \le n^2 x^{1/2 - \varepsilon}
     \end{aligned}
     $$

     を同時に満たす。

この仮定のもとで、[`[Rub26]`](../references/bibliography.md#bib-rub26)の`(III.370)`とCorollary M11にあたる次の定理を、細部まで手で追える形で証明しよう。

<a id="thm-58-2"></a>
> **定理 58.2（主要不等式$(M)$と仮定$(\mathrm{H}12)$からの長い窓評価とRHの導出）**
> 上記の窓データ仮定$(\mathrm{H}12)$の帰結と主要不等式$(M)$（式`(58.4)`）が成り立つと仮定する。
>
> 1. **長い窓$[Z, Z^{3/2}]$における$G(x)$の片側上界（`(III.370)`）**
>    固定した各$\varepsilon \in (0, \varepsilon_1)$に対して十分大きな閾値$X_0(\varepsilon) \ge 3$（一様で窓$Z$や$(q, d)$に依存しない）が存在し、$Z \ge X_0(\varepsilon)$となる任意の上記の窓$[Z, Z^{3/2}]$上の**すべての実数$x \in [Z, Z^{3/2}]$**に対して
>
>    $$
>    G(x) \le x^{1/2 + (C_{\mathrm{abs}} + e_L + 8)\varepsilon} \tag{58.8}
>    $$
>
>    が成り立つ。
> 2. **リーマン予想の導出（Corollary M11）**
>    上記仮定のもとで<!--ref:smoothed-reduction#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#thm-36-1)<!--/ref-->を適用すると、リーマンゼータ関数$\zeta(s)$のリーマン予想（<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->）が従う。

**証明.** **(1)** $\varepsilon \in (0, \varepsilon_1)$を固定し、$X_{\mathrm{lem}}(\varepsilon) \ge \max\bigl(3, (\log 3)^{3/\varepsilon}\bigr)$を補題 58.3の誤差$o_\varepsilon(1)$が有界となる$\varepsilon$依存の閾値以上にとる。$Z \ge X_{\mathrm{lem}}(\varepsilon)$なる窓の各$x \in [Z, Z^{3/2}]$では、$(\mathrm{H}0)$と$(\mathrm{H}12)(\mathrm{d})$による定義 58.2の$b = \exp(x^\varepsilon) > 0$および$x \ge X_{\mathrm{lem}}(\varepsilon)$から$x \ge 3$かつ$\frac{1}{3}\exp(x^{\varepsilon/3}) \ge 1$が満たされ、さらに$(\mathrm{H}0)(\mathrm{h})$と$(\mathrm{H}12)(\mathrm{c})(\mathrm{e})$より$\#T > 0,\ m > 0,\ \delta > 0$ゆえ$B = \frac{1}{2}(\#T) m b \delta > 0$となる。ここで$E/B$の$4$項のうち$m$の下界と$k$の上界を$(\mathrm{H}12)(\mathrm{e})$から、$xm \le k$と$m$の上界を$(\mathrm{H}0)(\mathrm{b})$からそれぞれ抑える：

$$
\begin{aligned}
\frac{x}{m} &\le \frac{x}{x^{1/2 - \varepsilon}} = x^{1/2 + \varepsilon}, \\
\frac{xm}{k} &\le \frac{xm}{xm} = 1 \le x^{1/2 + \varepsilon}, \\
m &\le x^{1/2 + \varepsilon/2} \le x^{1/2 + \varepsilon}, \\
\frac{k}{n^2} &\le \frac{n^2 x^{1/2 - \varepsilon}}{n^2} = x^{1/2 - \varepsilon} \le x^{1/2 + \varepsilon}.
\end{aligned}
$$

これら$4$項の和は$4 x^{1/2 + \varepsilon}$以下であるから、式`(58.4)`より

$$
\begin{aligned}
\frac{1}{n B}\sum_{u \in H}\sum_{t \in T}\sum_{j = 1}^{m}\bigl(P_{u, t, j} - M_{u, t, j}\bigr)
&\le \frac{E}{B} \\
&\le 4 x^{1/2 + (C_{\mathrm{abs}} + e_L + 7)\varepsilon}
\end{aligned}
$$

を得る。補題 58.3 (3)を組み合わせれば、$\varepsilon$のみに依存する定数$K_1(\varepsilon) > 0$に対して

$$
R_{q, d}(x) \le 4 x^{1/2 + (C_{\mathrm{abs}} + e_L + 7)\varepsilon} + K_1(\varepsilon)(1 + \log x)
$$

が成り立つ。さらに補題 58.1 (3)（式`(58.2)`）から$G(x) = R_{q, d}(x) - G_{\chi_q}(x) + G_{\chi_d}(x) + G_\eta(x)$であり、仮定$(\mathrm{H}12)(\mathrm{b})$（$y' = x$）の評価Bを$3$つのひねり残差に適用すると$\lvert -G_{\chi_q}(x) + G_{\chi_d}(x) + G_\eta(x)\rvert \le 3 x^{1/2 + \varepsilon/2} \le 3 x^{1/2 + (C_{\mathrm{abs}} + e_L + 7)\varepsilon}$となるから、

$$
G(x) \le 7 x^{1/2 + (C_{\mathrm{abs}} + e_L + 7)\varepsilon} + K_1(\varepsilon)(1 + \log x)
$$

が従う。ここで$x^\varepsilon \to +\infty$（$x \to \infty$）かつ$K_1(\varepsilon)(1 + \log x) x^{-1/2 - (C_{\mathrm{abs}} + e_L + 7)\varepsilon} \to 0$であるから、$\varepsilon$のみに依存する十分大きな閾値$X_0(\varepsilon) \ge X_{\mathrm{lem}}(\varepsilon)$を一度選んでおけば、すべての$x \ge X_0(\varepsilon)$で右辺全体が$x^{1/2 + (C_{\mathrm{abs}} + e_L + 8)\varepsilon}$以下に吸収される。ゆえに$Z \ge X_0(\varepsilon)$なら窓$[Z, Z^{3/2}]$のすべての$x$で式`(58.8)`が成り立つ。

**(2)** 任意の$\theta \in (\frac{1}{2}, 1)$を固定し、まず$\varepsilon \in (0, \varepsilon_1)$を

$$
\frac{1}{2} + (C_{\mathrm{abs}} + e_L + 8)\varepsilon \le \theta
$$

となるように小さく選ぶ（$C_{\mathrm{abs}}, e_L \ge 0$は$\varepsilon$より先に固定されているため必ず選べる）。

次に任意に与えた$Y_0 \ge 1$に対し、$Y_1 := \max\bigl(Y_0, X_0(\varepsilon)\bigr)$とすれば、(1)と仮定$(\mathrm{H}12)$から$Z \ge Y_1 \ge Y_0$なる窓$[Z, Z^{3/2}]$が存在し、すべての$x \in [Z, Z^{3/2}]$で$G(x) \le x^\theta$が成り立つ。<!--ref:smoothed-reduction#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#thm-36-1)<!--/ref-->を$Y = Z,\ C = 1$で適用すれば、$\zeta(s)$は$\{\operatorname{Re}(s) > \theta\}$に零点を持たない。これがすべての$\theta \in (\frac{1}{2}, 1)$で成り立つため、$\Theta = \frac{1}{2}$すなわちリーマン予想が従う。$\blacksquare$

### 窓の穴をもつ連続関数と固定した$G(x)$への還元

なぜ定理 58.2の最後で、半直線$[X_0, \infty)$全体を要する<!--ref:smoothed-reduction#prop-36-1|第{n}章 命題 {n}.1-->[第36章 命題 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#prop-36-1)<!--/ref-->ではなく、高階微分局所化による<!--ref:smoothed-reduction#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#thm-36-1)<!--/ref-->が使われたのか。対数座標$u = \log x$上で各$k \in \mathbb{N}$の窓$[4^k, \frac{3}{2}\cdot 4^k]$には触れない区間$I_k = [\frac{7}{4}\cdot 4^k, \frac{9}{4}\cdot 4^k]$の上だけにテント型の山$\tau(u) \in [0, 1]$（中点$2\cdot 4^k$で値$1$）を置いた連続関数

$$
f(x) := x^{1/2} + \tau(\log x)\,x^{3/4} \qquad (x \ge 1)
$$

を考えよう。$Z_k = \exp(4^k)$の窓$[Z_k, Z_k^{3/2}]$上では$\tau(\log x) = 0$ゆえ$f(x) = x^{1/2}$がぴったり成り立つが、窓の間の「穴」$x_k^* = \exp(2\cdot 4^k)$では$f(x_k^*) > (x_k^*)^{3/4}$となり、$\theta < \frac{3}{4}$では半直線全体での一様評価が破綻する<!--mn:mn-58-3-->。<!--ex:long-window-comparison#exr-58-3|問題 {n}.3-->[問題 58.3](../exercises/ex58.md#exr-58-3)<!--/ex--> (2)では、$f(x) - x^{1/2}$のメリン積分$M_A(s)$が$s = \frac{3}{4}$に実特異点をもち、正の実軸上で正則な$F(s)$（<!--ref:smoothed-reduction#lem-36-1|第{n}章 補題 {n}.1-->[第36章 補題 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#lem-36-1)<!--/ref--> (3)）とどう異なるかを検算する。

::: margin mn-58-3 | 長い窓帰着の量化条件と対象関数$G$ | 半直線全体での一様評価が破綻する
<!--ref:smoothed-reduction#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#thm-36-1)<!--/ref-->の対象は上のテント型反例$f$ではなく、メリン変換$F(s)$が正の実軸上で正則となる特定の残差$G$です。また$1$つの窓だけでは同定理に足りず、固定した$\theta, C$のもとですべての$Y_0 \ge 1$に対しある$Z \ge Y_0$が存在して窓$[Z, Z^{3/2}]$の全域で$G(x) \le C x^\theta$が成り立つことを要します。
:::

同時に、<!--ref:smoothed-reduction#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#thm-36-1)<!--/ref-->で積分される$G$は<!--ref:smoothed-reduction#def-36-1|同章 定義 {n}.1-->[同章 定義 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#def-36-1)<!--/ref-->の式を先に固定し各点$x$でその値$G(x)$をとる単一の関数である点に注意しよう。原版経路では各点$x \in [Z, Z^{3/2}]$ごとに補助素数対$(q, d)$や表のパラメータが動いてよいものの、最後の評価Bで$3$つのひねりをすべて絶対値で切り落として**固定した同一の関数$G$**の上界`(58.8)`へ戻したからこそ、同定理が適用できる。

### 短縮版経路との比較

本章の原版ゼータ直接経路（[`[Rub26]`](../references/bibliography.md#bib-rub26) v2）と、<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->の短縮版経路（[`[Ser26]`](../references/bibliography.md#bib-ser26)）の違いを4つの軸で対照しよう。

1. **残差の定義と規格化**
   原版の式`(58.1)`と$G(x)$は重み$(x/r - 1)_+$（$x$を掛けた尺度）であり、式`(58.8)`の片側上界は正べき$x^{1/2 + O(\varepsilon)}$で表される。これに対し短縮版の<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->が用いる$R_q(u)$は重み$(\frac{1}{n} - \frac{1}{u})_+$（$u$で割った尺度）ゆえ、<!--ref:main-inequality#thm-57-3|第{n}章 定理 {n}.3-->[第57章 定理 57.3](./ch57-main-inequality-and-completion.md#thm-57-3)<!--/ref-->の片側上界は負べき$R_{q_0}(u) \le u^{\beta - 1}$（$\frac{1}{2} < \beta < 1$）をとる。なお、補助組の法$q_0$（$18480 \mid q_0$）とは別に、<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->では法$q = 1$も扱えるため、$x R_1(x) = G(x) - G_{\chi_d}(x)$の換算を<!--ex:long-window-comparison#exr-58-4|問題 {n}.4-->[問題 58.4](../exercises/ex58.md#exr-58-4)<!--/ex-->で確認する。
2. **評価区間と二尺度分解**
   原版経路は任意に大きい$Z$に対する飛び飛びの長い窓$[Z, Z^{3/2}]$の上界から<!--ref:smoothed-reduction#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#thm-36-1)<!--/ref-->で無零点性を得る。一方、短縮版経路は<!--ref:main-inequality#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-main-inequality-and-completion.md#thm-57-1)<!--/ref-->の主要不等式$(\star)$と<!--ref:main-inequality#thm-57-2|定理 {n}.2-->[定理 57.2](./ch57-main-inequality-and-completion.md#thm-57-2)<!--/ref-->の合計残差の二尺度分解に続き、自然数点から実数点への直接補間（<!--ref:main-inequality#lem-57-3|補題 {n}.3-->[補題 57.3](./ch57-main-inequality-and-completion.md#lem-57-3)<!--/ref-->および<!--ref:main-inequality#thm-57-3|定理 {n}.3-->[定理 57.3](./ch57-main-inequality-and-completion.md#thm-57-3)<!--/ref-->）によって、**十分大きいすべての実数$u$**に対する片側上界を直接得る。
3. **固定された組$P = (q_0, d)$と良い素数$d$の選択**
   短縮版の関数$R_{q_0}(u)$は固定した補助組$P = (q_0, d)$に依存するため、$u$ごとに$d$を取り替えては<!--ref:dirichlet-grh#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->が使えない。また二次ひねり同時非消滅を与える<!--ref:dirichlet-grh#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->は、$\beta > \frac{1}{2}$や高さ上限$H_0 \ge 0$によらない単一の素数$d$までは保証しない。そこで<!--ref:main-inequality#thm-57-3|第{n}章 定理 {n}.3-->[第57章 定理 57.3](./ch57-main-inequality-and-completion.md#thm-57-3)<!--/ref-->では、任意の法$q'$から定まる$q_0 = 18480 q'$と$d \equiv q_0/2 - 1 \pmod{q_0}$を満たす**各素数$d$ごとに**十分大きいすべての実数$u$で片側評価を揃えておき、与えられた$\beta \in (\frac{1}{2}, 1)$や零点候補の高さ$H_0 \ge 0$ごとに<!--ref:dirichlet-grh#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->で良い素数$d$を選んで全ディリクレ$L$関数のGRHとRHを得る（<!--ref:main-inequality#thm-57-4|第{n}章 定理 {n}.4-->[第57章 定理 57.4](./ch57-main-inequality-and-completion.md#thm-57-4)<!--/ref-->）。
4. **主項の相殺方式**
   原版解説が格子平均傾斜$\mu_{\mathrm{CC}}$の両辺相殺（補題 58.2の骨格）を用いるのに対し、短縮版は$n \le d_T$および<!--ref:main-inequality#lem-57-1|第{n}章 補題 {n}.1-->[第57章 補題 57.1](./ch57-main-inequality-and-completion.md#lem-57-1)<!--/ref-->の$h_{\mathrm{main}} \ge 0$（よって$h_{\mathrm{main}} + \mathcal{E} \ge 0$）によって、同じ独立列上の定理A＋Bと定理Cの差から余次元項を非正として落とす。

---

<a id="sec-58-6"></a>
## §58.6 本編の振り返りと論理構造の地図

::: prereq
### リーマン予想とディリクレGRHの定式化 | <!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->・<!--ref:dirichlet-grh#def-41-1|第{n}章 定義 {n}.1-->[第41章 定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->
$\zeta(s)$の非自明零点に対するRH、および$q' = 1$を特別な場合として含むディリクレ$L$関数のGRH。

### 曲線版RHと片側帰着の二本柱 | <!--ref:stepanov#thm-34-2|第{n}章 定理 {n}.2-->[第34章 定理 34.2](./ch34-stepanov-method-proof.md#thm-34-2)<!--/ref-->・<!--ref:smoothed-reduction#thm-36-1|第{n}章 定理 {n}.1-->[第36章 定理 36.1](./ch36-landau-theorem-and-smoothed-reduction.md#thm-36-1)<!--/ref-->・<!--ref:dirichlet-grh#cor-41-1|第{n}章 系 {n}.1-->[第41章 系 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#cor-41-1)<!--/ref-->
奇標数二重被覆曲線のハッセ＝ヴェイユ境界、長い窓$[Y, Y^{3/2}]$の片側帰着、および十分大きいすべての実数における$R_{q_0}(x)$の片側上界によるGRH帰着。

### ヘッケ$L$関数・シーソー恒等式と三定理の結合 | <!--ref:dedekind-hecke#thm-44-3|第{n}章 定理 {n}.3-->[第44章 定理 44.3](./ch44-dedekind-zeta-and-hecke-l-functions.md#thm-44-3)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-52-3|第{n}章 定理 {n}.3-->[第52章 定理 52.3](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-3)<!--/ref-->・<!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->・<!--ref:gram-upper-bound#thm-54-4|第{n}章 定理 {n}.4-->[第54章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->・<!--ref:doubling-rallis#thm-55-2|第{n}章 定理 {n}.2-->[第55章 定理 55.2](./ch55-doubling-method-and-rallis-formula.md#thm-55-2)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-56-4|第{n}章 定理 {n}.4-->[第56章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->
完備ヘッケ$L$関数の関数等式、定数$c_{\mathrm{ss}}$を吸収した全捻り一斉等式、定理Bの独立列抽出、定理Aに基づくグラム上界、ラリス内積公式、および定理Cの算術的下界。

### 短縮版の主要不等式とGRH・RHの帰着完結 | <!--ref:main-inequality#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-main-inequality-and-completion.md#thm-57-1)<!--/ref-->・<!--ref:main-inequality#thm-57-4|定理 {n}.4-->[定理 57.4](./ch57-main-inequality-and-completion.md#thm-57-4)<!--/ref-->
$m R \le f a(\log b)^5$の導出から、全ディリクレ$L$関数のGRHおよびRHへの到達。
:::

### 全体マップ（序文から本編の到達点まで）

ここまでで、<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->から<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->までの数学的本編と、本章における原版ゼータ経路との対比が揃った。全体の論理構造を見渡すため、各段階で本書が自力で証明した核と、正確な適用条件のもとで用いた文献の証明済み定理、ならびに本章で仮定からの含意として辿った比較経路の役割分担を表にまとめる<!--mn:mn-58-4-->。

::: margin mn-58-4 | 証明した核・文献定理の適用・仮定からの含意 | 表にまとめる
本書は形式証明の膨大なコードを逐語的に書き写すのではなく、帰着の骨格、指標展開、球面疎配置、貪欲法、積公式による結合を学部数学から辿れる形で証明し、大域的な保型評価や高さ評価は適用条件を明示して文献の定理を用いています。また本章の比較経路は、仮定$(\mathrm{H}12)$の必要な帰結と主要不等式$(M)$からの含意として整理しています。
:::

| 範囲 | 中心対象 | 本書で証明した論理の核 | 適用した文献定理・比較経路の仮定 | 後続への出力 |
| :--- | :--- | :--- | :--- | :--- |
| <!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->・第I〜III部（<!--ch:arithmetic-abel..pnt-->[第1章](./ch01-arithmetic-and-abel-summation.md)〜[第25章](./ch25-pnt-and-classical-wall.md)<!--/ch-->） | 複素解析・$\zeta(s)$・明示公式 | 解析接続、$\xi(s) = \xi(1 - s)$、アダマール積、明示公式、素数定理 | 主に古典解析的基礎を本書内で構成（[`[Rie1859]`](../references/bibliography.md#bib-rie1859) 原論文対照） | RH定式化と古典手法の限界 |
| 第IV部（<!--ch:polynomial-rings..stepanov-->[第26章](./ch26-ideals-and-polynomial-rings.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->） | 有限体と二重被覆曲線 | 有限体構造、ハッセ微分、ステパノフの補助多項式法による二重被覆の曲線RH | [`[Poo06]`](../references/bibliography.md#bib-poo06) §2.8.1 射影モデル、[`[Han96]`](../references/bibliography.md#bib-han96) Thm. 2.4 有理性・関数等式を適用 | 標数$p$での重複度法の原型 |
| 第V部（<!--ch:landau-positivity..dirichlet-grh-->[第35章](./ch35-landau-positivity-and-oscillation.md)〜[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->） | 片側帰着と$L(s, \chi)$ | ランダウ定理、長い窓帰着、非主指標の$L(1, \chi) \ne 0$、相互法則、$R_{q_0}(x)$帰着 | [`[Ser26]`](../references/bibliography.md#bib-ser26) 二次ひねり同時非消滅を適用 | 二本の帰着定理（<!--chtext:smoothed-reduction-->第36章<!--/chtext-->と<!--chtext:dirichlet-grh-->第41章<!--/chtext-->） |
| 第VI〜VII部（<!--ch:number-fields..algebraic-automorphic-forms-->[第42章](./ch42-number-fields-and-inert-primes.md)〜[第49章](./ch49-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->） | 数体・格子・保型形式 | 素イデアル分解、CM体、ポアソン反転、零点の位数公式、エルミート格子の類数有限性、二重剰余類集合・安定化群の有限性、直和分解・質量内積 | [`[Milne20]`](../references/bibliography.md#bib-milne20) 円分体次数、[`[Paulin]`](../references/bibliography.md#bib-paulin) Thm. 10.7.2・[`[RV99]`](../references/bibliography.md#bib-rv99) Thm. 7-19 関数等式を適用（[`[GV]`](../references/bibliography.md#bib-gv) Def. 3.4, Prop. 2.3, Lem. 2.4 は照合のみ） | 不活性素数と代数的保型形式の舞台 |
| 第VIII部前半（<!--ch:cm-theta-behrend..seesaw-theta-chains-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)〜[第52章](./ch52-theta-lifts-and-seesaw-duality.md)<!--/ch-->） | CM微分・疎集合・シーソー | 不活性素数付値下界、球面疎集合$T$、リース表現、定数$c_{\mathrm{ss}}$吸収 | [`[Ser26]`](../references/bibliography.md#bib-ser26) 原点微分整性・尺度条件・対数窓素数存在・保型シーソー恒等式を適用 | 許容データ$D$と一斉等式$\iota_\xi(z_\varphi) = B_{\xi, \Psi_\xi}\varphi$ |
| 第VIII部後半（<!--ch:theta-lifts..main-inequality-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)〜[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->） | 三定理と主要不等式$(\star)$ | 貪欲法（定理B）、グラム上界、積公式下界、$m R \le f a(\log b)^5$、二尺度補間 | [`[Ser26]`](../references/bibliography.md#bib-ser26) 1次/2次評価・定理A・ラリス公式と行列式比・ヘッケ比・高さ評価・対数冪評価を適用 | 全ディリクレGRHと$\zeta(s)$のRHへの帰着完結 |
| 比較経路（<!--ch:long-window-comparison-->[第58章](./ch58-long-window-comparison.md)<!--/ch-->） | 原版の主要不等式$(M)$ | 四残差分解、セル指標展開、$u$平均恒等式、三段階誤差評価、RH導出 | 比較経路の仮定として [`[Rub26]`](../references/bibliography.md#bib-rub26) v2 の主要不等式$(M)$と$(\mathrm{H}12)$の必要な帰結・$y' = x$の評価Bを採用し、同データとThm. III.2.1の帰結である評価Cを併用 | ゼータ直接経路（<!--chtext:main-inequality-->第57章<!--/chtext-->の追加入力ではない） |

### 各部の工夫と歴史のつながり

上の表に沿って、各部の工夫が次の難問をどう切り開いたかを歴史とあわせて振り返ろう。

第I〜III部（<!--ch:arithmetic-abel..pnt-->[第1章](./ch01-arithmetic-and-abel-summation.md)〜[第25章](./ch25-pnt-and-classical-wall.md)<!--/ch-->）では、1859年のリーマン原論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)に至る複素解析・関数等式・明示公式と素数定理を築いた上で、古典的無零点領域では臨界線$\sigma = \frac{1}{2}$に届かない壁を見極めた。

第IV部（<!--ch:polynomial-rings..stepanov-->[第26章](./ch26-ideals-and-polynomial-rings.md)〜[第34章](./ch34-stepanov-method-proof.md)<!--/ch-->）では有限体上の曲線へ舞台を移した。標数$p$でも零点の重複度を測れるハッセ微分作用素は1936年に**ヘルムート・ハッセ**（Helmut Hasse）が導入したものであり（[`[Has1936]`](../references/bibliography.md#bib-has1936)、<!--ch:hasse-derivatives-->[第32章](./ch32-character-sums-and-hasse-derivatives.md)<!--/ch-->）、これとは別に1969年に**セルゲイ・ステパノフ**（S. A. Stepanov）は素体上の超楕円曲線に対して補助多項式により有理点誤差の平方根評価を与えた（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)）。

本書の<!--ref:stepanov#thm-34-2|第{n}章 定理 {n}.2-->[第34章 定理 34.2](./ch34-stepanov-method-proof.md#thm-34-2)<!--/ref-->では、奇素数冪上の平方因子を持たない非常数多項式$f$に対する二重被覆$y^2 = f(x)$について、[`[Poo06]`](../references/bibliography.md#bib-poo06)（§2.8.1）の滑らかな射影モデルと[`[Han96]`](../references/bibliography.md#bib-han96)（Theorem 2.4）の合同ゼータ有理性・関数等式のもとでハッセ微分と補助多項式を用いて曲線版RHを証明した。曲面$C \times C$上の交点理論を用いるヴェイユ自身の証明と異なるこの構成と、標数$0$における<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->のCMテータ原点微分の議論が「高い重複度や可除性をもつ補助構成を作り、解析的上界と算術的下界で挟む」という点で相通ずるという見方は、本書（教材）における構造の比較であって、歴史的な影響関係を推定するものではない。

第V部（<!--ch:landau-positivity..dirichlet-grh-->[第35章](./ch35-landau-positivity-and-oscillation.md)〜[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）では、1905年の**エドムント・ランダウ**（Edmund Landau）の正値性定理[`[Lan1905]`](../references/bibliography.md#bib-lan1905)をメリン積分版へ拡張し、$\zeta(s)$の長い窓帰着（<!--ch:smoothed-reduction-->[第36章](./ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）と、[`[Ser26]`](../references/bibliography.md#bib-ser26)の二次ひねり族同時非消滅（<!--ref:dirichlet-grh#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-2)<!--/ref-->）を用いた十分大きいすべての実数上の片側帰着（<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->）を整えた。

続く第VI〜VII部（<!--ch:number-fields..algebraic-automorphic-forms-->[第42章](./ch42-number-fields-and-inert-primes.md)〜[第49章](./ch49-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->）では、CM体と不活性素数、デデキントゼータとヘッケ$L$関数（<!--ref:dedekind-hecke#thm-44-3|第{n}章 定理 {n}.3-->[第44章 定理 44.3](./ch44-dedekind-zeta-and-hecke-l-functions.md#thm-44-3)<!--/ref-->の関数等式の定式化は[`[Paulin]`](../references/bibliography.md#bib-paulin) Theorem 10.7.2、証明は[`[RV99]`](../references/bibliography.md#bib-rv99) §7.4 Theorem 7-19による）、ポアソン和と格子テータ、モジュラー形式の零点の位数公式（<!--ref:modular-forms-theta#thm-46-3|第{n}章 定理 {n}.3-->[第46章 定理 46.3](./ch46-lattice-theta-and-modular-forms.md#thm-46-3)<!--/ref-->）を整備した。さらに属を固定したエルミート格子の類数有限性（<!--ref:hermitian-lattices#thm-48-3|第{n}章 定理 {n}.3-->[第48章 定理 48.3](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-3)<!--/ref-->）と総定値ユニタリ群上の二重剰余類集合・安定化群の有限性（<!--ref:algebraic-automorphic-forms#thm-49-1|第{n}章 定理 {n}.1-->[第49章 定理 49.1](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-1)<!--/ref--> (1)〜(4)、なお[`[GV]`](../references/bibliography.md#bib-gv) Definition 3.4, Proposition 2.3, Lemma 2.4は定式化の照合のみ）をすべて本書で証明し、代数的保型形式の舞台を築いた。

第VIII部の<!--ch:cm-theta-behrend..gram-upper-bound-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)〜[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->では、<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->の不活性素数による原点微分の付値下界に対し、<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->では1946年の**フェリックス・ベーレント**（Felix A. Behrend）の球面構成[`[Beh1946]`](../references/bibliography.md#bib-beh1946)から疎集合$T$を組み立てた。ここでは衝突を完全に避けるのではなく、<!--ref:behrend-iwasawa-tower#lem-51-2|同章 補題 {n}.2-->[同章 補題 51.2](./ch51-behrend-sphere-and-iwasawa-tower.md#lem-51-2)<!--/ref-->で示した通り、上限$L$以下の不活性素数$p$と正奇数$1 \le e < \ell_0/2$を固定したとき、$-p^e\tau \in T$となる$\tau \in T$の個数を全体の高々半数に抑える。続いて<!--ch:seesaw-theta-chains-->[第52章](./ch52-theta-lifts-and-seesaw-duality.md)<!--/ch-->では**スティーヴン・クドラ**（Stephen S. Kudla）のシーソー双対[`[Kud84]`](../references/bibliography.md#bib-kud84)に基づく[`[Ser26]`](../references/bibliography.md#bib-ser26)の保型シーソー恒等式へ定数$c_{\mathrm{ss}}$を吸収させた。

その上で、<!--ch:theta-lifts-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)<!--/ch-->の<!--ref:theta-lifts#thm-53-5|定理 {n}.5-->[定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->（定理B）が像の和の次元下界と任意の有限生成系からの独立列抽出を与え、<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->がそれを`[Ser26]`の短い整形式生成系（定理A）へ適用して短い独立列を取り直し、グラム行列式の解析的上界（<!--ref:gram-upper-bound#thm-54-4|同章 定理 {n}.4-->[同章 定理 54.4](./ch54-inert-factor-extraction-and-gram-upper-bound.md#thm-54-4)<!--/ref-->）を得た。

続く<!--ch:doubling-rallis..main-inequality-->[第55章](./ch55-doubling-method-and-rallis-formula.md)〜[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->では、<!--ch:doubling-rallis-->[第55章](./ch55-doubling-method-and-rallis-formula.md)<!--/ch-->がテータリフトの単射性研究[`[Ral84]`](../references/bibliography.md#bib-ral84)とは区別される**スティーヴン・ラリス**（Stephen Rallis）らの二重化内積公式[`[Ral87]`](../references/bibliography.md#bib-ral87)・[`[PSR87]`](../references/bibliography.md#bib-psr87)に連なる[`[Ser26]`](../references/bibliography.md#bib-ser26)の行列式比公式から部分ヘッケ$L$値比を抽出した。さらに<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->の基底補充・高さ評価・数体の積公式（背景に[`[AW45]`](../references/bibliography.md#bib-aw45)）による定理C（<!--ref:arithmetic-lower-bound#thm-56-4|同章 定理 {n}.4-->[同章 定理 56.4](./ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ref-->）を経て、<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->で主要不等式$(\star)$・二尺度分解・実数補間を結び、ディリクレGRHと$\zeta(s)$のRHへ到達した。

これで全9部構成のうち第VIII部までの数学的本編を終えた。続く**第IX部「形式検証とリーマン予想のその先」**（<!--ch:lean-verification..epilogue-->[第59章](./ch59-lean-formal-verification.md)〜[終章](../outline.md#ch-epilogue)<!--/ch-->）では、Lean 4の命題定義・仮定・量化範囲を監査する技法（<!--ch:lean-verification-->[第59章](./ch59-lean-formal-verification.md)<!--/ch-->）、信頼計算基盤と独立チェッカーおよび公開検証の6段階の区別（<!--ch:verification-stages-->[第60章](../outline.md#ch-verification-stages)<!--/ch-->）、ディリクレGRHとRHから開ける固定法算術級数・2次体デデキントゼータ・短区間評価（<!--ch:unconditional-consequences-->[第61章](../outline.md#ch-unconditional-consequences)<!--/ch-->）、導手に一様な最小平方非剰余・素数判定証人評価（<!--ch:least-nonresidue-primality-->[第62章](../outline.md#ch-least-nonresidue-primality)<!--/ch-->）、ならびに一般の保型$L$関数GRHや篩の偶奇障壁など残る未解決問題の仕分け（<!--ch:epilogue-->[終章](../outline.md#ch-epilogue)<!--/ch-->）へと進む。

---

<a id="sec-58-7"></a>
## §58.7 演習問題

---

<a id="col-58-01"></a>
::: info 章末余白コラム：58個の推論を遡る——先行研究の再結合と人間による解読
#### 1. 五つの結論から遡った58個の推論

2026年11月20日にアルポゲらが原版のLean 4形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)を公開した直後、その巨大な証明ツリーの中で「本当に新しい考え方はどこにあり、過去のどの数学技法がどう組み合わされているのか」を読み解く試みが始まった。**レオニダス・アスキアナキス**（Leonidas Askianakis）の2026年12月1日公開論文[`[Ask26]`](../references/bibliography.md#bib-ask26)（§§1–4およびTable 1）はその代表的な分析の一つである。

アスキアナキスは11月20日の原版リポジトリ（$17{,}374{,}215$物理行、physical lines）を調べ、原版が証明する$5$つの最終宣言から依存関係を逆向きに辿ることで、証明の骨格を担う**$58$個の推論**を選び出して分類した（同論文Table 1）。まず第$1$の軸である先行文献との比較では、選ばれた$58$個の推論の**すべて**においてその構成要素が既存の文献に現れており、さらにそのうち**$48$個**については同様の目的のために推論全体を行う例が先行研究に見つかると報告されている。

ここで2つの注意が必要である。第$1$に、この$58$個は$5$つの結論から逆算して選び出された主要な推論の集合であって、原版全体からの無作為抽出や全体割合の統計的推定ではない。第$2$に、これは数学的構造の先行例との対比であり、実際に著者がどの文献を読んで着想を得たかという歴史的影響を断定するものではない。

#### 2. 局所導出の分類と「未解決」「誤り」の違い

同論文Table 1では、これとは別の軸として「提示された入力（定理の仮定や周辺の補題）から、その推論を人間向けに局所的に導出・再構成できるか」という解読状況も分類している。その結果は、**局所導出済みが$52$個、未解決（同論文の調査報告時点で人間向けの局所導出が未完了であったもの）が$5$個、適用範囲の訂正を要するものが$1$個**（計$58$個）であった。

この数値を読む際には、表現を取り違えないことが大切である。「$58$個の推論で形式証明のすべてが証明された」わけではないのはもちろん、この「未解決$5$・範囲訂正$1$」は調査報告時点における人間による局所的な数学的再構成の進行状況を示す区分であって、**「Leanの形式証明に$5$つの論理的誤りが見つかった」という意味とはまったく異なる**。計算機による形式検証（カーネルや独立チェッカーによる型検査の通過）と、人間が一つひとつの論証の必然性を理解して書き直す作業とは別の段階に属しており、両者の区別は続く<!--ch:verification-stages-->[第60章](../outline.md#ch-verification-stages)<!--/ch-->で公開検証の6段階として詳しく整理する。

それにしても、なぜ先行研究に現れていた部品を並べただけでは届かなかった問題が、この組合せによって動き出したのか。象徴的な例が<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->で見た1946年のベーレントの球面構成[`[Beh1946]`](../references/bibliography.md#bib-beh1946)の利用である。

球面の狭義凸性で線形関係を避ける技法自体は80年前から知られていたが、アスキアナキスが分析した$58$個の推論はあくまで原版[`[Alp26]`](../references/bibliography.md#bib-alp26)における最終$5$宣言への依存経路から抜き出されたものであり、サーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)における定理A・B・Cの直接の経路を指すものではない。

他方で、本書の<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->〜<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->で追った短縮版では、まず<!--ch:behrend-iwasawa-tower-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->で衝突座標を制御した上で、二次モーメントによる定理B（<!--ch:theta-lifts-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)<!--/ch-->）で独立な列を取り出し、短い像と同時整化指数の上界を与える定理A（<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->・<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）を使ってグラム行列式を上側から抑える。続いて定理C（<!--ch:doubling-rallis-->[第55章](./ch55-doubling-method-and-rallis-formula.md)<!--/ch-->・<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->）では、行列式の積公式・ヘッケ$L$値比・高さ評価によって同じ列を下から評価する。個々の部品に先行例があっても、短縮版において**相反する上下二つの評価でまったく同じ一組の補助データを両立させる**設計にこそ、人間による解読がなお挑み続けている難しさが凝縮されている。
:::
