const $=`# 第<!--chnum:original-main-inequality-cells-->82<!--/chnum-->章 原版の二行の表と主要不等式$(M)$——四残差分解とセルの$u$平均

直前の<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->（<!--ref:grh-rh-completion#thm-81-1|定理 {n}.1-->[定理 81.1](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|定理 {n}.2-->[定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->）では、同章に明示した外部入力のもとで、補助法$q_0 = 18480 q'$と各素数$d \\equiv \\frac{q_0}{2} - 1 \\pmod{q_0}$を固定した二次ひねり残差$R_{q_0}(u)$を十分大きいすべての実数$u$で抑え、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の片側帰着からすべてのディリクレ$L$関数の一般化リーマン予想（GRH）と$\\zeta(s)$のリーマン予想（RH）を導いた。この主経路の帰着は<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->までで閉じており、本章や次章から不足した証明や追加の仮定を補うものではない。では、すでに主経路が閉じたあとで、なぜさらに別の経路を学ぶのだろうか。

思い返すと、<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の<!--ref:smoothed-reduction#thm-43-1|定理 {n}.1-->[定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->では、法$q_0$の合同条件を残さず半直線全域の評価も求めないもう一つの受け皿を用意していた。定数$\\theta \\in (0, 1)$と$C > 0$を固定したとき、任意に大きい$Z$（任意の$Y_0 \\ge 1$に対しある$Z \\ge Y_0$）の長い窓$[Z, Z^{3/2}]$に属するすべての$x$で単一の平滑化残差$G(x)$を$G(x) \\le C x^\\theta$と上から抑えさえすれば、$\\zeta(s)$は$\\{\\operatorname{Re}(s) > \\theta\\}$に零点をもたないという帰着である。

しかし<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の時点では、二次ひねりの補助素数を伴う不等式からどうやってひねりを剥がし、長い窓の上で**単一の固定された関数$G(x)$**の上界として<!--ref:smoothed-reduction#thm-43-1|定理 {n}.1-->[定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->へ渡せるのかは未解決のまま残していた。補助組$(q_0, d)$を固定して十分大きいすべての実数$u$で$R_{q_0}(u)$を抑える主経路と、窓の各点$x$ごとに補助素数対$(q, d)$を動かして最後に$G(x)$へ戻す長い窓経路を自分の手で計算し比べることは、ここからの**第XVI部「証明の版と検証」**（<!--ch:original-main-inequality-cells..verification-stages-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->）で形式証明の版の違いとLean 4上の検証内容（<!--ch:lean-verification..verification-stages-->[第84章](./ch84-lean-formal-verification.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->）を読み解く確かな足場になる。

扱う版と仮定の区別をここで固定しておこう。**レヴェント・アルポゲ**（Levent Alpöge）らが2026年11月20日に公開した原版のLean 4形式証明[\`[Alp26]\`](../references/bibliography.md#bib-alp26)は、ディリクレ$L$関数のGRHおよび$\\zeta(s)$のRHの双方を対象としている。これに対し、<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->までで辿った本筋は、原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)から整理・圧縮によって派生し、同じくディリクレ$L$関数のGRHと$\\zeta(s)$のRHの双方を導く**ルーク・サーナウ**（Luke Sernau）の短縮・再構成版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（readable edition \`grh/\` コミット\`72fead102f663d5c7a407964a13dc0cf9d977207\`）と**マイケル・ルビンスタイン**（Michael Rubinstein）の短縮版解説v1.5.15[\`[Rub26]\`](../references/bibliography.md#bib-rub26)に基づく経路である。

一方、本章と次章で比較のために辿るのは、同じ[\`[Rub26]\`](../references/bibliography.md#bib-rub26)に収められた**原版ゼータ専用解説v2**（2026年12月9日改訂、Part II §§3–5およびPart III §III.11 §§4–7）である。こちらは対象をリーマンゼータ関数$\\zeta(s)$のみに絞り、前章までに得たGRHやRHを一切仮定せずに独立して議論を進める。長い窓$[Z, Z^{3/2}]$の点$x$ごとにデータを選び、その$x$で全$u$に共通のデータのもとで各$u$の$(\\mathrm{H}0)$〜$(\\mathrm{H}11)$や補助評価を束ねる窓仮定$(\\mathrm{H}12)$をおいた仮定付き再構成として、そこから従う**主要不等式$(M)$**に加え$3$本のひねり評価（評価B）と大尺度評価（評価C）も用いて、<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->から1859年のリーマン原論文[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)の問いへ至る含意を確かめる。

<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->へ$G(x)$の上界を渡すための第$1$歩として、本章ではまず、補助奇素数対$(q, d)$と商群$H = (\\mathbb{Z}/4n\\mathbb{Z})^\\times / \\{\\pm 1\\}$が作る$2$行$n$列のセル表上で、$2n$個のセルに散らばった重み付き素数冪和$P_{u, t, j}$からどうやって巨大な主項$M_{u, t, j}$を誤差なく打ち消し、さらに$u \\in H$にわたる平均によって$4n$個の原始指標を$G(x)$と$3$つの二次ひねり残差だけの四残差結合$R_{q, d}$へ集約できるのかを具体的な手計算とともに証明する（$(M)$単独ではなく$(\\mathrm{H}12)$下の評価B・評価Cを併用する誤差評価と長い窓帰着の含意は、次章<!--ch:long-window-comparison-->[第83章](./ch83-long-window-comparison.md)<!--/ch-->で完結させる）。

---

<a id="sec-82-1"></a>
## §82.1 原版の二行の表と四つの残差

::: prereq
### 平滑化残差$G(x)$の定義と性質 | <!--ref:smoothed-reduction#def-43-1|第{n}章 定義 {n}.1-->[第43章 定義 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#def-43-1)<!--/ref-->・<!--ref:smoothed-reduction#lem-43-1|補題 {n}.1-->[補題 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#lem-43-1)<!--/ref-->
重み$(x/r - 1)_+$による平滑化残差$G(x)$、オイラー定数$\\gamma_{\\mathrm{E}}$、および$x \\ge 1$での連続性。

### 単元群の直積分解・導手とラグランジュの定理 | <!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->・<!--ref:dirichlet-characters#lem-44-2|補題 {n}.2-->[補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-2|定理 {n}.2-->[定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->
有限群の剰余類分割、$\\gcd(q_1, q_2) = 1$に対する直積分解$(\\mathbb{Z}/(q_1 q_2)\\mathbb{Z})^\\times \\cong (\\mathbb{Z}/q_1\\mathbb{Z})^\\times \\times (\\mathbb{Z}/q_2\\mathbb{Z})^\\times$、および局所成分ごとの導手の積。

### 非主指標に対する$L(1, \\chi) \\ne 0$ | <!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->・<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->
非主指標$\\chi \\ne \\chi_0$の$\\operatorname{Re}(s) > 0$上での正則性と$L(1, \\chi) \\ne 0$。

### ルジャンドル記号・相互法則と二次ひねり残差 | <!--ref:gauss-sums-functional-eq#def-48-2|第{n}章 定義 {n}.2-->[第48章 定義 48.2](./ch48-gauss-sums-and-functional-equation.md#def-48-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#thm-48-2|定理 {n}.2-->[定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->・<!--ref:gauss-sums-functional-eq#cor-48-1|系 {n}.1-->[系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->・<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->
奇素数$D$に対するルジャンドル記号$\\left(\\frac{n}{D}\\right)$、補充法則と相互法則、$d \\equiv 7 \\pmod 8$の指標$\\chi_{-d}$、および短縮版の残差$R_{q_0}(x)$。
:::

### 小さな例$(q, d, n) = (11, 1319, 4)$の二行の表と$23$の冪

一般の記号を並べる前に、まず小さな数で表の配置と符号の仕組みを手計算してみよう。素数対を$(q, d) = (11, 1319)$、列数を決める$2$の冪を$n = 4$（$4n = 16$）にとる。$11 = 8 \\times 1 + 3 \\equiv 3 \\pmod 8$であり、$1319$は素数で$1319 = 16 \\times 82 + 7 \\equiv 7 \\pmod{16}$、かつ$1319 + 1 = 1320 = 11 \\times 120$ゆえ$q \\mid (d + 1)$が成り立つ。ただしこの$(11, 1319, 4)$は表の配置規則と符号を確かめるための小規模な例であり、後述する$(\\mathrm{H}0)$〜$(\\mathrm{H}12)$の漸近的な尺度条件（$n \\ge x^{2 + 8\\varepsilon}$等）まで満たすものではない。

商群$H := (\\mathbb{Z}/16\\mathbb{Z})^\\times / \\{\\pm 1\\}$は剰余類$[a] := \\{\\pm a \\bmod 16\\}$からなる$4$つの元

$$
\\begin{aligned}
[1] &= \\{1, 15 \\bmod 16\\}, \\\\
[3] &= \\{3, 13 \\bmod 16\\}, \\\\
[5] &= \\{5, 11 \\bmod 16\\}, \\\\
[7] &= \\{7, 9 \\bmod 16\\}
\\end{aligned}
$$

をもち、ここでは基準元を$t = [1] \\in H$とする。$2$行$4$列の表$\\{0, 1\\} \\times H$の各セル$i = (v, s)$に素数冪$r = p^\\alpha$を配置するとき、行を$v(r) := \\frac{1 + \\chi_{11}(r)}{2}$、列を$s = t[r] = [r] \\in H$、重みを$c(r) := \\bigl(1 - \\chi_{1319}(r)\\bigr)\\log p$で定めたい。ここで奇素数$D$に対するルジャンドル記号を$\\chi_D(r) := \\left(\\frac{r}{D}\\right)$と記す。

するとまず、$23$の冪$r = 23, 23^2, 23^3$（および同じ行に入る$r = 47$）が次のように配置される。

1. **$r = 23$と$r = 47$の$\\bmod\\,11$と$\\bmod\\,16$**
   $23 \\equiv 1 \\pmod{11}$かつ$23 \\equiv 7 \\pmod{16}$、$47 = 4 \\times 11 + 3 \\equiv 3 \\pmod{11}$かつ$47 = 2 \\times 16 + 15 \\equiv -1 \\pmod{16}$である。$\\bmod\\,11$の非零平方剰余は$1^2 \\equiv 1,\\ 2^2 \\equiv 4,\\ 3^2 \\equiv 9,\\ 4^2 \\equiv 5,\\ 5^2 \\equiv 3$ゆえ、$\\chi_{11}(23) = \\left(\\frac{1}{11}\\right) = +1$、$\\chi_{11}(47) = \\left(\\frac{3}{11}\\right) = +1$となる。よってどちらも行$v = 1$に入り、列は$t = [1]$よりそれぞれ$[23] = [7]$、$[47] = [1]$である。
2. **重み$c(23)$と$c(47)$の計算**
   $23 \\equiv 3 \\pmod 4$かつ$1319 \\equiv 3 \\pmod 4$、$1319 = 57 \\times 23 + 8 \\equiv 8 \\pmod{23}$ゆえ、<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->（平方剰余の相互法則・補充法則）から

   $$
   \\chi_{1319}(23) = -\\left(\\frac{1319}{23}\\right) = -\\left(\\frac{8}{23}\\right) = -\\left(\\frac{2}{23}\\right)^3 = -1
   $$

   となる（$23 \\equiv 7 \\pmod 8$より$\\left(\\frac{2}{23}\\right) = 1$）。また$47 \\equiv 3 \\pmod 4$、$1319 = 28 \\times 47 + 3 \\equiv 3 \\pmod{47}$ゆえ、

   $$
   \\chi_{1319}(47) = -\\left(\\frac{1319}{47}\\right) = -\\left(\\frac{3}{47}\\right) = \\left(\\frac{47}{3}\\right) = \\left(\\frac{2}{3}\\right) = -1
   $$

   を得る。したがって$c(23) = 2\\log 23$、$c(47) = 2\\log 47$である。
3. **$23$の高次冪$r = 23^2$と$r = 23^3$**
   $23^2 \\equiv 1 \\pmod{11}$、$[23^2] = [7]^2 = [49] = [1]$、$\\chi_{1319}(23^2) = (-1)^2 = +1$ゆえ$c(23^2) = 0$となる。一方$23^3 \\equiv 1 \\pmod{11}$、$[23^3] = [7]^3 = [7]$、$\\chi_{1319}(23^3) = (-1)^3 = -1$ゆえ$c(23^3) = 2\\log 23$が再び現れる。

| 素数冪$r$ | $\\chi_{11}(r)$ | 行$v(r)$ | 列$s = [r]$ | セル$(v, s)$ | $\\chi_{1319}(r)$ | 重み$c(r)$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $23$ | $+1$ | $1$ | $[7]$ | $(1, [7])$ | $-1$ | $2\\log 23$ |
| $47$ | $+1$ | $1$ | $[1]$ | $(1, [1])$ | $-1$ | $2\\log 47$ |
| $23^2$ | $+1$ | $1$ | $[1]$ | $(1, [1])$ | $+1$ | $0$ |
| $23^3$ | $+1$ | $1$ | $[7]$ | $(1, [7])$ | $-1$ | $2\\log 23$ |

また行$v = 0$に入る例も比べておこう。たとえば$r = 7$では$\\chi_{11}(7) = -1$より$v(7) = 0$、列は$[7]$、$1319 \\equiv 3 \\pmod 7$より$\\chi_{1319}(7) = -\\left(\\frac{3}{7}\\right) = +1$となって$c(7) = 0$である。同様に$r = 19$では$19 \\equiv 8 \\pmod{11}$より$\\chi_{11}(19) = -1$で$v(19) = 0$、列は$[3]$、$\\chi_{1319}(19) = -\\left(\\frac{8}{19}\\right) = +1$（$19 \\equiv 3 \\pmod 8$）で$c(19) = 0$となる。これに対し$r = 13$は$13 \\equiv 2 \\pmod{11}$より$\\chi_{11}(13) = -1$で行$v(13) = 0$・列$[13] = [3]$に入り、$13 \\equiv 1 \\pmod 4$かつ$1319 = 101 \\times 13 + 6 \\equiv 6 \\pmod{13}$ゆえ$\\chi_{1319}(13) = \\left(\\frac{6}{13}\\right) = \\left(\\frac{2}{13}\\right)\\left(\\frac{3}{13}\\right) = (-1)(+1) = -1$となって重み$c(13) = 2\\log 13 > 0$をもつ（ただし行$v = 0$にあるため、二重フィルタ側では$1 + \\chi_{11}(13) = 0$により消える；また$t \\ne [1]$の作用で列が置換される例は<!--ex:original-main-inequality-cells#exr-82-1|問題 {n}.1-->[問題 82.1](../exercises/ex82.md#exr-82-1)<!--/ex-->で扱う）。

ここで、すべての素数冪$r = p^\\alpha$を無条件に表へ入れようとすると困る$2$つの例が現れる。第$1$に偶素数$p = 2$の冪（$r = 2, 4, \\dots$）は$\\gcd(r, 16) > 1$ゆえ単元群の商$H$に列$[r]$をもたない。第$2$に$p = q = 11$の冪（$r = 11, 11^2, \\dots$）は$\\chi_{11}(r) = 0$ゆえ$v(r) = \\frac{1}{2} \\notin \\{0, 1\\}$となり、どちらの行にも入らない。ところが条件$1319 \\equiv 7 \\pmod 8$から$\\chi_{1319}(2) = +1$であり、さらに$1319 \\equiv -1 \\pmod{11}$と平方剰余の相互法則から$\\chi_{1319}(11) = -\\left(\\frac{-1}{11}\\right) = +1$となるため、重み因子$1 - \\chi_{1319}(r)$が$p = 2, 11$のすべての冪で自動的に$0$になり、表からも二重フィルタ和からも消えてくれる。

### ひねり平滑化残差と四残差分解

上の手計算を一般化し、ルビンスタインの原版ゼータ専用解説v2[\`[Rub26]\`](../references/bibliography.md#bib-rub26) Part II \`(II.7)\`–\`(II.11)\`の設計を定義する。同解説では$0 < \\varepsilon < \\varepsilon_1 \\le \\frac{1}{52}$を保ちつつ、十分大きな窓の点$x$ごとに相異なる奇素数$q, d$を次の合同条件でとる：

$$
\\begin{aligned}
q &\\equiv 3 \\pmod 8, \\\\
d &\\equiv 7 \\pmod{16}, \\\\
q &\\mid (d + 1).
\\end{aligned}
$$

奇素数$D$に対するルジャンドル記号$\\chi_D(n) := \\left(\\frac{n}{D}\\right)$は導手$D$の実原始ディリクレ指標である（<!--ref:gauss-sums-functional-eq#def-48-2|第{n}章 定義 {n}.2-->[第48章 定義 48.2](./ch48-gauss-sums-and-functional-equation.md#def-48-2)<!--/ref-->）。とくに$d \\equiv 7 \\pmod{16}$は$d \\equiv 7 \\pmod 8$を含むため、<!--ref:gauss-sums-functional-eq#cor-48-1|同章 系 {n}.1-->[同章 系 48.1](./ch48-gauss-sums-and-functional-equation.md#cor-48-1)<!--/ref-->および<!--ref:quadratic-twist-reduction#sec-51-1|第{n}章 §{n}.1-->[第51章 §51.1](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-1)<!--/ref-->の指標$\\chi_{-d}$と同じ関数$\\chi_d = \\chi_{-d}$に一致する。相異なる奇素数$q \\ne d$では<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (1)の直積分解$U_{qd} \\xrightarrow{\\sim} U_q \\times U_d$のもとで$q$成分と$d$成分が互いに独立に非自明（導手$q, d$）であるため、<!--ref:dirichlet-characters#thm-44-2|同章 定理 {n}.2-->[同章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)により点ごとの積$\\eta(r) := \\chi_q(r)\\chi_d(r)$も導手$qd$の実原始ディリクレ指標となる。さらに$\\chi_q(-1) = -1$かつ$\\chi_d(-1) = -1$から$\\eta(-1) = +1$、すなわち$\\eta$は偶指標になる。

非主原始ディリクレ指標$\\chi$に対しては、<!--ref:dirichlet-l-continuation#thm-45-1|第{n}章 定理 {n}.1-->[第45章 定理 45.1](./ch45-dirichlet-l-and-prime-sums.md#thm-45-1)<!--/ref-->および<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->により$L(s, \\chi)$は$s = 1$で正則かつ$L(1, \\chi) \\ne 0$であるため、対数微分値$c_\\chi := \\frac{L'(1, \\chi)}{L(1, \\chi)} \\in \\mathbb{C}$（実指標では実数）が有限値として定まる。これを用いて原版の4つの残差と二行の表を定義しよう。

<a id="def-82-1"></a>
> **定義 82.1（ひねり平滑化残差$G_\\chi(y)$・四残差結合$R_{q, d}(x)$および二行のセル表）**
> 1. **非主原始指標の残差$G_\\chi(y)$と自明指標の規約**
>    非主原始ディリクレ指標$\\chi$に対し、定数$c_\\chi := \\frac{L'(1, \\chi)}{L(1, \\chi)}$を用いて、すべての実数$y > 0$に対し
>
>    $$
>    G_\\chi(y) := \\sum_{r = 1}^{\\infty} \\Lambda(r)\\chi(r)\\left(\\frac{y}{r} - 1\\right)_+ + c_\\chi y
>    $$
>
>    と定める（任意の有界区間$(0, Y]$上で$r \\le Y$に限った共通の有限個の連続関数の和となるため、$(0, \\infty)$上の連続関数である）。導手$1$の自明指標$\\mathbf{1}$に対しては、<!--ref:smoothed-reduction#def-43-1|第{n}章 定義 {n}.1-->[第43章 定義 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#def-43-1)<!--/ref-->の式をすべての$y > 0$にそのまま用いて$G_{\\mathbf{1}}(y) := G(y)$と記す（とくに$y \\ge 1$では同定義の$G(y)$と一致する）。
> 2. **原版の二重フィルタ和$S_{q, d}(x)$と結合残差$R_{q, d}(x)$**
>    $q \\equiv 3 \\pmod 8,\\ d \\equiv 7 \\pmod{16},\\ q \\mid (d + 1)$を満たす相異なる奇素数$q, d$、および実数$x \\ge 1$に対し、$\\eta := \\chi_q \\chi_d$とおいて
>
>    $$
>    \\begin{aligned}
>    S_{q, d}(x) &:= \\sum_{r = 1}^{\\infty} \\Lambda(r)\\bigl(1 + \\chi_q(r)\\bigr)\\bigl(1 - \\chi_d(r)\\bigr)\\left(\\frac{x}{r} - 1\\right)_+, \\\\
>    R_{q, d}(x) &:= S_{q, d}(x) - x\\log x + \\bigl(1 + \\gamma_{\\mathrm{E}} + c_{\\chi_q} - c_{\\chi_d} - c_\\eta\\bigr)x
>    \\end{aligned} \\tag{82.1}
>    $$
>
>    と定める。
> 3. **商群$H$と二行のセル表**
>    整数$e \\ge 2$による$2$の冪$n = 2^e$（尺度条件$x^{2 + 8\\varepsilon} \\le n \\le 2 x^{2 + 8\\varepsilon}$）に対し、商群
>
>    $$
>    H := (\\mathbb{Z}/4n\\mathbb{Z})^\\times / \\{\\pm 1\\}
>    $$
>
>    （各剰余類を$[a] := \\{\\pm a \\bmod 4n\\}$と記す）と、空でない部分集合$T, T_2 \\subseteq H$をとる。元$t \\in T$を$1$つ固定するとき、$p \\ne 2, q$なる素数の冪$r = p^\\alpha$（$\\alpha \\in \\mathbb{N}$）を、行$v(r) := \\frac{1 + \\chi_q(r)}{2} \\in \\{0, 1\\}$、列$s = t[r] \\in H$の**セル**$i = (v, s) \\in \\{0, 1\\} \\times H$に配置し、重み$c(r) := \\bigl(1 - \\chi_d(r)\\bigr)\\log p \\ge 0$を割り当てる（以下、素数冪$r = p^\\alpha$で$p \\ne 2, q$かつ$(v(r), t[r]) = i$となることを略して$r \\in i$と書く）。

なお、各$r = p^\\alpha$（$p \\ne 2, q$）は$p \\ne 2$より$\\gcd(r, 4n) = 1$ゆえ$[r] \\in H$が定まり、$p \\ne q$より$\\chi_q(r) \\in \\{\\pm 1\\}$ゆえ$v(r) \\in \\{0, 1\\}$が必ず$0$または$1$に決まる。さらに群$H$の位数、素数$p = 2, q, d$の振る舞い、および$R_{q, d}(x)$の分解を次の補題で確かめよう。

<a id="lem-82-1"></a>
> **補題 82.1（補助素数対$(q, d)$での偶素数・$q$の消滅と四残差分解）**
> 定義 82.1の仮定のもとで次が成り立つ。
>
> 1. **群$H$の位数**
>    $n = 2^e \\ge 4$に対し、$\\#H = n$である。
> 2. **素数$p = 2, q$の消滅と$p = d$の振る舞い**
>    $q \\equiv 3 \\pmod 8,\\ d \\equiv 7 \\pmod{16},\\ q \\mid (d + 1)$のとき、$\\chi_d(2) = 1$および$\\chi_d(q) = 1$が成り立つ。したがって$p \\in \\{2, q\\}$のすべての冪$r = p^\\alpha$（$\\alpha \\in \\mathbb{N}$）で$1 - \\chi_d(r) = 0$となる。一方、$p = d$では$\\chi_d(d^\\alpha) = 0$かつ$\\chi_q(d) = -1$ゆえ、奇数冪$r = d^{2\\nu - 1}$（$\\nu \\in \\mathbb{N}$）は$v(r) = 0$・$c(r) = \\log d$として表の行$v = 0$に残るが$1 + \\chi_q(r) = 0$により$S_{q, d}(x)$には寄与せず、偶数冪$r = d^{2\\nu}$は$v(r) = 1$・$c(r) = \\log d$として表の行$v = 1$に残り、$r < x$のとき$S_{q, d}(x)$に寄与する。
> 3. **四つの残差への分解**
>    すべての実数$x \\ge 1$に対して
>
>    $$
>    R_{q, d}(x) = G(x) + G_{\\chi_q}(x) - G_{\\chi_d}(x) - G_\\eta(x) \\tag{82.2}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $4n = 2^{e+2} \\ge 16$であるから、$(\\mathbb{Z}/4n\\mathbb{Z})^\\times$の位数は$\\varphi(4n) = 2^{e+1} = 2n$（<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (1)）である。また$4n \\ge 16$では$1 \\not\\equiv -1 \\pmod{4n}$ゆえ$\\{\\pm 1\\}$は位数$2$の部分群であり、<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref--> (1)より$\\#H = 2n / 2 = n$を得る。

**(2)** $d \\equiv 7 \\pmod{16}$より$d \\equiv 7 \\pmod 8$であるから、第$2$補充法則（<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref--> (2)）により$\\chi_d(2) = \\left(\\frac{2}{d}\\right) = 1$となる。また$q \\equiv 3 \\pmod 8$かつ$d \\equiv 3 \\pmod 4$ゆえ、平方剰余の相互法則・$q \\mid (d + 1)$（すなわち$d \\equiv -1 \\pmod q$）・第$1$補充法則（<!--ref:gauss-sums-functional-eq#thm-48-2|同章 定理 {n}.2-->[同章 定理 48.2](./ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref--> (1), (3)）から

$$
\\begin{aligned}
\\chi_d(q)
&= \\left(\\frac{q}{d}\\right) = (-1)^{\\frac{q-1}{2}\\cdot\\frac{d-1}{2}}\\left(\\frac{d}{q}\\right) \\\\
&= -\\left(\\frac{-1}{q}\\right) = -(-1)^{\\frac{q-1}{2}} = +1
\\end{aligned}
$$

が成り立つ。完全乗法性から$p \\in \\{2, q\\}$のすべての冪$r = p^\\alpha$で$\\chi_d(r) = 1$すなわち$1 - \\chi_d(r) = 0$となる。一方、$p = d$では$\\chi_d(d^\\alpha) = 0$（$\\alpha \\in \\mathbb{N}$）かつ$\\chi_q(d) = \\left(\\frac{-1}{q}\\right) = -1$ゆえ、$\\chi_q(d^\\alpha) = (-1)^\\alpha$となり、$v(d^\\alpha) = \\frac{1 + (-1)^\\alpha}{2}$は$\\alpha$が奇数で$0$、偶数で$1$、重みは$c(d^\\alpha) = (1 - 0)\\log d = \\log d$である。したがって奇数冪$d^{2\\nu - 1}$では$1 + \\chi_q(d^{2\\nu - 1}) = 0$となって$S_{q, d}(x)$には現れず、偶数冪$d^{2\\nu}$では$1 + \\chi_q(d^{2\\nu}) = 2$となって$d^{2\\nu} < x$のとき$S_{q, d}(x)$に寄与する。

**(3)** $(1 + \\chi_q(r))(1 - \\chi_d(r)) = 1 + \\chi_q(r) - \\chi_d(r) - \\eta(r)$を$S_{q, d}(x)$の定義へ代入し、有限和を$4$つの和へ分けると、

$$
\\begin{aligned}
R_{q, d}(x)
&= \\left(\\sum_{r \\le x}\\Lambda(r)\\left(\\frac{x}{r} - 1\\right) - x\\log x + (1 + \\gamma_{\\mathrm{E}})x\\right) \\\\
&\\quad + \\left(\\sum_{r \\le x}\\Lambda(r)\\chi_q(r)\\left(\\frac{x}{r} - 1\\right) + c_{\\chi_q}x\\right) \\\\
&\\quad - \\left(\\sum_{r \\le x}\\Lambda(r)\\chi_d(r)\\left(\\frac{x}{r} - 1\\right) + c_{\\chi_d}x\\right) \\\\
&\\quad - \\left(\\sum_{r \\le x}\\Lambda(r)\\eta(r)\\left(\\frac{x}{r} - 1\\right) + c_\\eta x\\right) \\\\
&= G(x) + G_{\\chi_q}(x) - G_{\\chi_d}(x) - G_\\eta(x)
\\end{aligned}
$$

を得る（$r \\le x$の外では$(x/r - 1)_+ = 0$であり、$x \\ge 1$で第1括弧は<!--ref:smoothed-reduction#def-43-1|第{n}章 定義 {n}.1-->[第43章 定義 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#def-43-1)<!--/ref-->の$G(x)$に一致する）。$\\blacksquare$

ここで、<!--ref:quadratic-twist-reduction#def-51-1|第{n}章 定義 {n}.1-->[第51章 定義 51.1](./ch51-quadratic-twist-one-sided-reduction.md#def-51-1)<!--/ref-->の残差$R_{q_0}(x)$と本節の$R_{q, d}(x)$を比べておこう。$R_{q_0}(x)$も二次ひねり因子$1 - \\chi_{-d}(r)$を共通にもつものの、もう一方のフィルタが合同類$r \\equiv 1 \\pmod{q_0}$であり、$x$で割った重み$\\bigl(\\frac{1}{r} - \\frac{1}{x}\\bigr)_+$から$\\frac{\\log x}{\\varphi(q_0)} + c_{q_0}$を引いた残差である。これに対し本節の$R_{q, d}(x)$は$x$で割らず、かつ行を$1 + \\chi_q(r)$で選ぶ点に違いがある。

式\`(82.2)\`を$G(x)$について解くと、

$$
G(x) = R_{q, d}(x) - G_{\\chi_q}(x) + G_{\\chi_d}(x) + G_\\eta(x)
$$

となる。$G(x)$を上から抑えるには、本体$R_{q, d}(x)$と$G_{\\chi_d}(x),\\ G_\\eta(x)$の上界に加えて$G_{\\chi_q}(x)$の下界があれば足りる。これに対し、<!--ref:long-window-comparison#sec-83-1|第{n}章 §{n}.1-->[第83章 §83.1](./ch83-long-window-comparison.md#sec-83-1)<!--/ref-->で扱うルビンスタイン[\`[Rub26]\`](../references/bibliography.md#bib-rub26) Part III §III.11 §7の\`(III.366)\`における$3$本のひねり評価（評価B、Estimate B）は、同解説が置いた仮定$(\\mathrm{H}12)(\\mathrm{b})$の$y' = x$の場合として$3$つのひねり残差に共通の絶対値上界を仮定し、両方の向きを一括して処理する<!--mn:mn-82-1-->。なお、非指定セルの評価で別に用いる評価C（Estimate C、\`(III.367)\`）は、そのデータの下で同解説のTheorem III.2.1から得られる。また補題 82.1 (2)より、$S_{q, d}(x)$および表からは$p = 2, q$の寄与が自動的に消えるため、$2$行の表には$p \\ne 2, q$だけを入れる。他方、$\\chi_d(d^\\alpha) = 0$である分岐素数$p = d$は表の行$v = 0$（奇数冪）と行$v = 1$（偶数冪）の双方に入る一方、$S_{q, d}(x)$では$1 + \\chi_q(d^\\alpha)$の因子により$d^{2\\nu} < x$の偶数冪だけが寄与する。

::: margin mn-82-1 | 片側評価と三つのひねり残差 | 両方の向きを一括して処理する
$G(x) = R_{q, d} - G_{\\chi_q} + G_{\\chi_d} + G_\\eta$を上から抑えるだけなら、$G_{\\chi_q}$には下界、$G_{\\chi_d}$と$G_\\eta$には上界があれば足ります。[\`[Rub26]\`](../references/bibliography.md#bib-rub26) Part III §III.11 §7の評価B（Estimate B、\`(III.366)\`）は解説が置いた仮定$(\\mathrm{H}12)(\\mathrm{b})$の$y' = x$の場合として$3$つのひねりに共通の絶対値上界を課すため、符号の向きをまとめて処理できます。なお評価C（\`(III.367)\`）は別にそのデータの下でTheorem III.2.1から得られます。
:::

### 行を選ぶこととセル内の重みの違い

冒頭の$(q, d, n) = (11, 1319, 4)$（$t = [1]$）の例へ立ち戻ると、二重フィルタ和$S_{11, 1319}(x)$でどの素数冪が生き残るかは「行を選ぶこと」と「セル内の重み」の$2$段階に分かれている。たとえば$r = 13$はセル内で正の重み$c(13) = 2\\log 13 > 0$をもつにもかかわらず、行$v(13) = 0$（セル$(0, [3])$）に入るため行選択因子$1 + \\chi_{11}(13) = 0$で落とされる。逆に$r = 23^2$は行$v(23^2) = 1$（セル$(1, [1])$）に入るものの、セル内の重み自体が$c(23^2) = 0$となって消える。両方を通過する$r = 23$（セル$(1, [7])$、$c(23) = 2\\log 23 > 0$）は、打ち切り因子$(x/23 - 1)_+$が正になる$x > 23$の範囲で$S_{11, 1319}(x)$に生き残る（同じセルに入る$23^3 = 12167$も$c(23^3) = 2\\log 23 > 0$をもつが、$x \\le 23^3$のうちは打ち切りによって$0$になる）。したがって、もし$2$行$n$列の全$2n$セルを同じ打ち切り$x$のまま単純に足し合わせてしまえば、$x > 13$で行$v = 0$の$r = 13$までそのまま合算されて行選択の因子$1 + \\chi_q(r)$が外れ、$S_{q, d}(x)$ではなく$1 - \\chi_d(r)$だけの和になってしまう。全$2n$セルを足し合わせる対称な枠組みを保ちながら、どうやって行$v = 1$の狙ったセルだけを尺度$x$で切り出すのか。次節§82.2では、そのために各セルへ割り当てる重み$w_i > 0$を導入しよう。

---

<a id="sec-82-2"></a>
## §82.2 主要不等式$(M)$と共通主項の消去

::: prereq
### 平滑化残差$G(x)$の主項 | <!--ref:smoothed-reduction#def-43-1|第{n}章 定義 {n}.1-->[第43章 定義 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#def-43-1)<!--/ref-->
$G(y)$に現れる主項$-y\\log y + (1 + \\gamma_{\\mathrm{E}})y$の形。

### 二行のセル表と四残差分解 | <!--ref:original-main-inequality-cells#def-82-1|§{n}.1 定義 {n}.1-->[§82.1 定義 82.1](#def-82-1)<!--/ref-->
商群$H$、部分集合$T, T_2 \\subseteq H$、セル$i = (v, s)$、および重み$c(r)$の定義。

### 短縮版の主項非負性と上下界結合 | <!--ref:gram-upper-bound#def-75-1|第{n}章 定義 {n}.1-->[第75章 定義 75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#def-75-1)<!--/ref-->・<!--ref:gram-upper-bound#thm-75-3|定理 {n}.3-->[定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->・<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->・<!--ref:main-inequality#lem-80-1|第{n}章 補題 {n}.1-->[第80章 補題 80.1](./ch80-main-inequality-and-completion.md#lem-80-1)<!--/ref-->・<!--ref:main-inequality#thm-80-1|定理 {n}.1-->[定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->
短縮版の主項$h_{\\mathrm{main}}$、誤差尺度$\\mathcal{E}$、および$n \\le d_T,\\ h_{\\mathrm{main}} \\ge 0$による余次元項の消去。
:::

### セル重み付きの和と主要不等式$(M)$

前節の二行の表から四残差結合$R_{q, d}(x)$を取り出すため、原版ゼータ専用解説v2[\`[Rub26]\`](../references/bibliography.md#bib-rub26) Part II \`(II.14)\`, \`(II.16)\`およびPart III §III.11 \`(III.364)\`では、各セル$i = (v, s) \\in \\{0, 1\\} \\times H$へ正の重み$w_i > 0$を割り当てた素数冪和$P_{u, t, j}$を作り、その主項$M_{u, t, j}$との差を保型形式の比較不等式で上から抑える。

重み$w_i > 0$をあえて大きく二通りに振り分ける理由は、両極端な選択肢を比べるとすぐ分かる。もし全$2n$セルに同じ重み$w_i = b$（打ち切り$a_t / b \\approx x$）を置けば、行$v = 0$と行$v = 1$が等重みで合算されて$(1 - \\chi_q(r)) + (1 + \\chi_q(r)) = 2$となり、行を選ぶ因子$\\chi_q$が消えてしまう。かといって非指定セルの重みを$w_i = 0$に落とすと、正部分$(a_t/r - w_i)_+$が$(a_t/r - 0)_+ = a_t/r$となって有限和への打ち切りを失ううえ、$\\log w_i$が未定義となって全セルに対称な主項$\\sum_i \\log w_i$も組めなくなる。そこで行$v = 1$の選んだ列集合に対応する指定セル$\\mathcal{D}_u = \\{(1, s) : s \\in u T_2\\}$だけを$w_i \\approx b$（尺度$a_t/w_i \\approx x$）に置き、残りすべての非指定セル$i \\notin \\mathcal{D}_u$は正の重み$w_i > 0$を保ったまま打ち切り尺度$a_t/w_i \\ge \\frac{1}{3}\\exp(x^{\\varepsilon/3})$を指数的に大きくとることで、全セル有限和と主項の対称性を維持しつつ尺度$x$の行$v = 1$成分だけを切り出す。

<a id="def-82-2"></a>
> **定義 82.2（セル重み付き和$P_{u, t, j}$・主項$M_{u, t, j}$および正規化因子$B$）**
> 定義 82.1の記号（$x,\\ \\varepsilon,\\ q,\\ d,\\ n = 2^e,\\ H,\\ T,\\ T_2 \\subseteq H$）のもとで、$b := \\exp(x^\\varepsilon)$、および各$t \\in T$に対する正の実数$a_t > 0$（$\\lvert a_t/b - x\\rvert \\le 1$）をとる。また正整数$m \\in \\mathbb{N}$（リフト数）と$k \\in \\mathbb{N}$（初期階数）を定める。
>
> 1. **セルの重み$w_i$と指定セル$\\mathcal{D}_u$**
>    各$u \\in H$と添字$j \\in \\{1, \\dots, m\\}$に対し、$2n$個のセル$i = (v, s) \\in \\{0, 1\\} \\times H$上の正の実数重み$w_i = w_{u, j}(v, s) > 0$が与えられているとする。このうち**指定セル**の集合$\\mathcal{D}_u := \\{(1, s) : s \\in u T_2\\}$（要素数$\\#T_2$）に対しては
>
>    $$
>    b \\le w_i \\le b + \\frac{b}{n x^2} \\qquad (i \\in \\mathcal{D}_u),
>    $$
>
>    それ以外の**非指定セル**$i \\notin \\mathcal{D}_u$に対しては
>
>    $$
>    \\frac{a_t}{w_i} \\ge \\frac{1}{3}\\exp\\bigl(x^{\\varepsilon/3}\\bigr) \\qquad (i \\notin \\mathcal{D}_u,\\ \\forall t \\in T)
>    $$
>
>    が満たされるとする。
> 2. **重み付き素数冪和$P_{u, t, j}$・主項$M_{u, t, j}$・正規化因子$B$**
>    各$r = p^\\alpha$（$\\alpha \\in \\mathbb{N},\\ p \\ne 2, q$）が$t \\in T$の表で属するセルを$i_t(r) := (v(r), t[r])$と記し、
>
>    $$
>    \\begin{aligned}
>    P_{u, t, j} &:= \\sum_{\\substack{r = p^\\alpha \\\\ p \\ne 2, q}} c(r)\\left(\\frac{a_t}{r} - w_{i_t(r)}\\right)_+, \\\\
>    M_{u, t, j} &:= a_t\\left(\\log a_t - 1 - \\gamma_{\\mathrm{E}} + c_{\\chi_d} - \\frac{1}{2n}\\sum_{i \\in \\{0, 1\\} \\times H} \\log w_i\\right)
>    \\end{aligned} \\tag{82.3}
>    $$
>
>    と定める（$w_i = w_{u, j}(v, s)$、どのセルでも$w_i > 0$ゆえ$r \\le a_t/w_i$の有限項のみが非零であり和は有限和である）。また密度$\\delta := \\frac{\\#T_2}{n}$（条件$\\delta \\ge x^{-\\varepsilon}$および$\\frac{\\#T}{n} \\ge \\frac{1}{2}x^{-\\varepsilon/8}$を課す）を用いて、正規化因子を
>
>    $$
>    B := \\frac{1}{2}(\\#T)\\,m b \\delta
>    $$
>
>    とおく（本章で用いる$B$は格子テータ級数の双線形形式やベルヌーイ数とは別の正の実数であり、以降の証明では正規化分母としてのみ用いる）。

指定セルでは$w_i \\approx b$ゆえ$\\frac{a_t}{w_i} \\approx x$となって残差が尺度$x$の素数和を拾う。逆に非指定セルでは$\\frac{a_t}{w_i}$が下限$\\frac{1}{3}\\exp(x^{\\varepsilon/3})$以上であり、その下限自体が十分大きい$x$で$x$より桁違いに大きくなるため、後の誤差評価で寄与が小さくなる（しかも重みの和はセルごとに有限和である）。

ここで、[\`[Rub26]\`](../references/bibliography.md#bib-rub26)の原版ゼータ専用解説v2における**主要不等式$(M)$**の位置づけを整理しておこう。同解説Part III §III.11では、十分大きい尺度条件\`(III.348)\`を満たす$x$と単一の$u \\in H$に対し仮定$(\\mathrm{H}0)$〜$(\\mathrm{H}11)$の下で上界を与える主張が**Theorem M**であり、同一の十分大きい$x$ですべての$u \\in H$に共通のデータ$(q, d, n, m, k, b, T, T_2, (a_t)_{t \\in T})$をとり、かつ各$u \\in H$の重み族ごとに$(\\mathrm{H}0)$〜$(\\mathrm{H}11)$が成り立つときに$u \\in H$にわたり平均した帰結が**Corollary M9**である。したがって仮定$(\\mathrm{H}12)(\\mathrm{c})(\\mathrm{d})$（共通データと各$u$での$(\\mathrm{H}0)$〜$(\\mathrm{H}11)$の供給）と十分大きい$x$のもとでCorollary M9を適用した主張が\`(III.364)\`、すなわち次の**主要不等式$(M)$**である：

$$
\\begin{aligned}
\\frac{1}{n}\\sum_{u \\in H}\\sum_{t \\in T}\\sum_{j = 1}^{m} \\bigl(P_{u, t, j} - M_{u, t, j}\\bigr) &\\le E, \\\\
0 \\le \\frac{E}{B} &\\le x^{(C_{\\mathrm{abs}} + e_L + 6)\\varepsilon}\\left(\\frac{x}{m} + \\frac{xm}{k} + m + \\frac{k}{n^2}\\right).
\\end{aligned} \\tag{82.4}
$$

ここで$C_{\\mathrm{abs}}, e_L \\ge 0$は$(\\mathrm{H}12)$で先に固定される絶対定数である。式\`(82.4)\`が片側の不等式（上界のみ）であること、そして巨大な主項$M_{u, t, j}$をどう処理するかは、<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->の短縮版と構造が対比される。

短縮版では<!--ref:gram-upper-bound#thm-75-3|第{n}章 定理 {n}.3-->[第75章 定理 75.3](./ch75-inert-factor-extraction-and-gram-upper-bound.md#thm-75-3)<!--/ref-->（定理A＋B）と<!--ref:arithmetic-lower-bound#thm-79-3|第{n}章 定理 {n}.3-->[第79章 定理 79.3](./ch79-rallis-inner-product-and-lower-bound.md#thm-79-3)<!--/ref-->（定理C）を比較する<!--ref:main-inequality#thm-80-1|第{n}章 定理 {n}.1-->[第80章 定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->において、$n \\le d_T$かつ$h_{\\mathrm{main}} + \\mathcal{E} \\ge 0$（<!--ref:main-inequality#lem-80-1|同章 補題 {n}.1-->[同章 補題 80.1](./ch80-main-inequality-and-completion.md#lem-80-1)<!--/ref-->の$h_{\\mathrm{main}} \\ge 0$と$\\mathcal{E} > 0$）を用いて余次元項$(n - d_T)(h_{\\mathrm{main}} + \\mathcal{E}) \\le 0$を消去した。これに対し原版ゼータ解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26) Part III §III.11 \`(III.343)\`, \`(III.346)\`–\`(III.347)\`では、同じ格子の平均傾斜$\\mu_{\\mathrm{CC}}$が上下の評価式の両辺に共通に現れ、引き算によって相殺する。この共通主項の相殺の骨格だけを誤差$D_1, D_2, D_3 \\ge 0$で表すと、次の初等的な補題になる（これは引き算の骨格のみを示す模型であり、原版の$\\mu_{\\mathrm{CC}}$に関する解析的詳証に代わるものではない）。

<a id="lem-82-2"></a>
> **補題 82.2（共通主項の打ち消しによる片側評価の骨格）**
> 実数$\\mu, s, U, M, P \\in \\mathbb{R}$と非負実数$D_1, D_2, D_3 \\ge 0$が
>
> $$
> \\begin{aligned}
> \\mu + U - M &\\le s + D_1, \\\\
> s &\\le \\mu + D_2, \\\\
> P &\\le U + D_3
> \\end{aligned}
> $$
>
> を満たすならば、$\\mu$と$s$の値によらず$U - M \\le D_1 + D_2$および$P - M \\le D_1 + D_2 + D_3$が成り立つ。

**証明.** 最初の$2$式を辺々足し合わせると$\\mu + s + U - M \\le s + \\mu + D_1 + D_2$となるから、両辺から$\\mu + s$を引けば$U - M \\le D_1 + D_2$を得る。さらに$P \\le U + D_3$と合わせて$P - M \\le (U - M) + D_3 \\le D_1 + D_2 + D_3$となる。$\\blacksquare$

---

<a id="sec-82-3"></a>
## §82.3 セルの指標展開と$u$平均

::: prereq
### 平滑化残差$G(x)$とオイラー定数$\\gamma_{\\mathrm{E}}$ | <!--ref:smoothed-reduction#def-43-1|第{n}章 定義 {n}.1-->[第43章 定義 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#def-43-1)<!--/ref-->
$G(y)$の定義と主項$-y\\log y + (1 + \\gamma_{\\mathrm{E}})y$の形。

### 有限アーベル群の双対群と第1・第2直交関係 | <!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->
有限アーベル群$H$の指標総数$\\#\\widehat{H} = \\#H$、および第$1$・第$2$直交関係。

### 単元群の直積分解・導手と原始指標 | <!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-2|定理 {n}.2-->[定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->
互いに素な法に対する直積分解と、局所成分ごとの導手の積による誘導元原始指標の一意存在。

### 二行のセル表・四残差分解と重み付き和 | <!--ref:original-main-inequality-cells#def-82-1|§{n}.1 定義 {n}.1-->[§82.1 定義 82.1](#def-82-1)<!--/ref-->・<!--ref:original-main-inequality-cells#lem-82-1|補題 {n}.1-->[補題 82.1](#lem-82-1)<!--/ref-->・<!--ref:original-main-inequality-cells#def-82-2|§{n}.2 定義 {n}.2-->[§82.2 定義 82.2](#def-82-2)<!--/ref-->
定義 82.1のセル$i = (v, s)$・重み$c(r)$、四残差分解\`(82.2)\`、および$P_{u, t, j}, M_{u, t, j}$。
:::

### セルの指標展開と主項$M_{u, t, j}$の相殺

次に、式\`(82.4)\`の左辺$P_{u, t, j} - M_{u, t, j}$がどのように4つの残差$G, G_{\\chi_q}, G_{\\chi_d}, G_\\eta$と直結するかを証明しよう（[\`[Rub26]\`](../references/bibliography.md#bib-rub26) Part II \`(II.20)\`–\`(II.30)\`, \`(II.33)\`–\`(II.36)\`）。素朴に$2n$セルの和をそのまま扱うのではなく、各セルの和を**導手が$4nqd$の約数である原始指標**で展開することで、主項$\\frac{y\\log y}{2n} + C_i y$が近似なしの恒等式として分離され、さらに次章（<!--ref:long-window-comparison#sec-83-1|第{n}章 §{n}.1-->[第83章 §83.1](./ch83-long-window-comparison.md#sec-83-1)<!--/ref-->）で非指定セルに原始指標一斉の評価を適用できるようになる。

展開の準備として、定義 82.1の群$H = (\\mathbb{Z}/4n\\mathbb{Z})^\\times / \\{\\pm 1\\}$上の指標$\\xi \\in \\widehat{H}$とディリクレ指標の対応を固定する。自然な商準同型$\\pi_H\\colon (\\mathbb{Z}/4n\\mathbb{Z})^\\times \\to H$（$a \\bmod 4n \\mapsto [a]$）との合成$\\xi \\circ \\pi_H$を単元$\\gcd(r, 4n) = 1$上で$(\\xi \\circ \\pi_H)(r) := \\xi([r])$と定義し、非単元$\\gcd(r, 4n) > 1$で$0$に延長すれば、法$4n$のディリクレ指標（とくに$(\\xi \\circ \\pi_H)(-1) = \\xi([1]) = 1$の偶指標；以下この$0$延長も同じ記号$\\xi \\circ \\pi_H$で表す）が得られる。<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->により、この法$4n$の指標には一意の導手$f_\\xi \\mid 4n$と誘導元の原始指標$\\xi_{\\mathrm{prim}} \\bmod f_\\xi$が対応する。とくに自明指標$\\xi_0 \\in \\widehat{H}$では$f_{\\xi_0} = 1$ゆえ$\\xi_{0, \\mathrm{prim}} = \\mathbf{1}$（全整数で$1$、導手$1$）であり、$\\xi \\ne \\xi_0$では$f_\\xi \\mid 4n$が$1$より大きい$2$の冪（よって$f_\\xi$と$4n$は同じ素因数$2$のみを持つ）ゆえ$\\gcd(r, 4n) = 1 \\iff \\gcd(r, f_\\xi) = 1$が成り立つ。

したがって$\\xi \\ne \\xi_0$のときはすべての整数$r \\in \\mathbb{Z}$で、また$\\xi = \\xi_0$のときはすべての奇数$r$で$\\xi_{\\mathrm{prim}}(r) = (\\xi \\circ \\pi_H)(r)$が成り立ち、$\\xi = \\xi_0$かつ偶数の$r$でも$\\xi_{0, \\mathrm{prim}}(r) = 1$となる（以下、$\\gcd(r, 4n) = 1$上の値や群$H$の指標の表記では略して$\\xi$と記す）。同様に、奇素数$q, d$のルジャンドル指標についても、指数$0$はすべての整数$r \\in \\mathbb{Z}$（素点$r = q, d$を含む）で常に$1$をとる定数指標$\\chi_q^0 := \\mathbf{1},\\ \\chi_d^0 := \\mathbf{1}$と規約する。こうして$(\\xi, \\ell, h) \\in \\widehat{H} \\times \\{0, 1\\} \\times \\{0, 1\\}$に対し、積

$$
\\chi_{\\xi, \\ell, h} := \\xi_{\\mathrm{prim}}\\,\\chi_q^\\ell\\,\\chi_d^h
$$

を定めよう。導手$f_\\xi, q^\\ell, d^h$が互いに素であることから、<!--ref:dirichlet-characters#lem-44-2|第{n}章 補題 {n}.2-->[第44章 補題 44.2](./ch44-dirichlet-characters-and-l-functions.md#lem-44-2)<!--/ref--> (1)の直積分解$U_{f_\\xi q^\\ell d^h} \\xrightarrow{\\sim} U_{f_\\xi} \\times U_{q^\\ell} \\times U_{d^h}$と<!--ref:dirichlet-characters#thm-44-2|同章 定理 {n}.2-->[同章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)の局所成分ごとの導手の積により、$\\chi_{\\xi, \\ell, h}$は導手$f_\\xi q^\\ell d^h \\mid 4nqd$の**原始指標**に一致する。たとえば$n = 4$（$4n = 16$）のとき、$\\widehat{H}$の$4$つの指標を$(\\mathbb{Z}/16\\mathbb{Z})^\\times$へ引き戻すと$2$部分の導手は$1, 8, 16$と混在するが、あらかじめ誘導元の原始指標$\\xi_{\\mathrm{prim}}$へ移しておくことで$4n = 16$個すべてが導手$f_\\xi q^\\ell d^h \\mid 16qd$の原始指標$\\chi_{\\xi, \\ell, h}$になり、定義 82.1 (1)の$G_\\chi$を一斉に適用できる。また$(\\xi, \\ell, h)$が異なれば導手または$(\\mathbb{Z}/4n\\mathbb{Z})^\\times,\\ (\\mathbb{Z}/q\\mathbb{Z})^\\times,\\ (\\mathbb{Z}/d\\mathbb{Z})^\\times$での値が異なるため、これらは相異なる$4n$個の原始指標であり、導手$1$の自明指標$\\mathbf{1}$は$(\\xi_0, 0, 0)$のときだけ現れる。

<a id="thm-82-1"></a>
> **定理 82.1（各セルの原始指標展開・主項の相殺と$u$平均恒等式）**
> 定義 82.1および定義 82.2の仮定のもとで、各セル$i = (v, s) \\in \\{0, 1\\} \\times H$に対し、行符号を$\\beta := 2v - 1 \\in \\{\\pm 1\\}$とおき、
>
> $$
> \\begin{aligned}
> S_i(y) &:= \\sum_{r \\in i} c(r)\\left(\\frac{y}{r} - 1\\right)_+, \\\\
> \\kappa_{i, t}(\\xi, \\ell, h) &:= \\frac{1}{2n}\\,\\overline{\\xi(t^{-1}s)}\\,\\beta^\\ell (-1)^h
> \\end{aligned}
> $$
>
> と定める（$r = p^\\alpha,\\ \\alpha \\in \\mathbb{N},\\ p \\ne 2, q$）。このとき次が成り立つ。
>
> 1. **係数和とセル指示関数の展開**
>    $\\kappa_{i, t}(\\xi_0, 0, 0) = \\frac{1}{2n}$かつ$\\sum_{\\xi \\in \\widehat{H}}\\sum_{\\ell = 0}^1\\sum_{h = 0}^1 \\lvert\\kappa_{i, t}(\\xi, \\ell, h)\\rvert = 2$であり、**すべての自然数$r \\in \\mathbb{N}$**に対して
>
>    $$
>    \\Lambda(r)\\sum_{\\xi \\in \\widehat{H}}\\sum_{\\ell = 0}^1\\sum_{h = 0}^1 \\kappa_{i, t}(\\xi, \\ell, h)\\,\\chi_{\\xi, \\ell, h}(r)
>    = \\begin{cases}
>    c(r) & (r = p^\\alpha,\\ p \\ne 2, q,\\ r \\in i), \\\\
>    0 & (\\text{それ以外})
>    \\end{cases} \\tag{82.5}
>    $$
>
>    が成り立つ。
> 2. **残差$R_i(y)$と主項の相殺**
>    すべての実数$y > 0$（とくに$y \\ge 1$）に対して、
>
>    $$
>    \\begin{aligned}
>    R_i(y) &:= \\frac{1}{2n}G(y) + \\sum_{(\\xi, \\ell, h) \\ne (\\xi_0, 0, 0)} \\kappa_{i, t}(\\xi, \\ell, h)\\,G_{\\chi_{\\xi, \\ell, h}}(y), \\\\
>    C_i &:= -\\frac{1 + \\gamma_{\\mathrm{E}}}{2n} - \\sum_{(\\xi, \\ell, h) \\ne (\\xi_0, 0, 0)} \\kappa_{i, t}(\\xi, \\ell, h)\\,c_{\\chi_{\\xi, \\ell, h}}
>    \\end{aligned}
>    $$
>
>    とおくと、$S_i(y) = \\frac{y\\log y}{2n} + C_i y + R_i(y)$および$\\sum_{i \\in \\{0, 1\\} \\times H} C_i = -1 - \\gamma_{\\mathrm{E}} + c_{\\chi_d}$が成り立つ。したがって任意の$u \\in H,\\ t \\in T,\\ j \\in \\{1, \\dots, m\\}$に対し
>
>    $$
>    \\begin{aligned}
>    \\sum_{i \\in \\{0, 1\\} \\times H} w_i\\,S_i\\!\\left(\\frac{a_t}{w_i}\\right) &= P_{u, t, j}, \\\\
>    P_{u, t, j} - M_{u, t, j} &= \\sum_{i \\in \\{0, 1\\} \\times H} w_i\\,R_i\\!\\left(\\frac{a_t}{w_i}\\right)
>    \\end{aligned} \\tag{82.6}
>    $$
>
>    が誤差なしの恒等式として成り立つ。
> 3. **$u$平均による指定セルの集約**
>    指定セル$\\mathcal{D}_u = \\{(1, s) : s \\in u T_2\\}$（$\\#T_2 = n\\delta$）について$u \\in H$にわたり平均をとると、$a_t / b \\ge 1$のもとで
>
>    $$
>    \\frac{1}{n}\\sum_{u \\in H}\\sum_{i \\in \\mathcal{D}_u} b\\,R_i\\!\\left(\\frac{a_t}{b}\\right) = \\frac{\\delta b}{2}\\,R_{q, d}\\!\\left(\\frac{a_t}{b}\\right) \\tag{82.7}
>    $$
>
>    が係数式の直交性から直接成り立つ。

**証明.** **(1)** $\\kappa_{i, t}(\\xi_0, 0, 0) = \\frac{1}{2n}$は定義から明らかであり、各指標値が単位円上にあるから$\\lvert\\kappa_{i, t}(\\xi, \\ell, h)\\rvert = \\frac{1}{2n}$、和の項数は$\\#H \\times 2 \\times 2 = 4n$ゆえ総和は$4n \\cdot \\frac{1}{2n} = 2$である。

式\`(82.5)\`左辺（$\\Lambda(r)$を含む和全体）を

$$
K(r) := \\Lambda(r)\\sum_{\\xi \\in \\widehat{H}}\\sum_{\\ell = 0}^1\\sum_{h = 0}^1 \\kappa_{i, t}(\\xi, \\ell, h)\\,\\chi_{\\xi, \\ell, h}(r)
$$

とおき、$\\ell, h$の和を因数分解して整理する。$r$が素数冪$p^\\alpha$（$\\alpha \\in \\mathbb{N}$）でないときは$\\Lambda(r) = 0$で両辺$0$となる。以下$r = p^\\alpha$とし、$p$を$3$通りに分ける。

- **$p \\in \\{2, q\\}$のとき**
  $\\chi_{\\xi, \\ell, h}(r) = \\xi_{\\mathrm{prim}}(r)\\chi_q^\\ell(r)\\chi_d^h(r)$で、補題 82.1 (2)より$\\chi_d(r) = 1$である。ゆえに$h = 0, 1$について$\\sum_{h=0}^1 (-1)^h \\chi_d^h(r) = 1 - 1 = 0$となり、$K(r)$全体が$0$になる。
- **$p = d$のとき**
  $\\gcd(d, 4nq) = 1$ゆえ$\\xi_{\\mathrm{prim}}(d^\\alpha) = \\xi([d^\\alpha])$かつ$\\chi_q(d^\\alpha) \\in \\{\\pm 1\\}$であり、

  $$
  K(d^\\alpha) = \\frac{\\log d}{2n}\\left(\\sum_{\\xi \\in \\widehat{H}} \\overline{\\xi(t^{-1}s)}\\,\\xi([d^\\alpha])\\right)\\bigl(1 + \\beta\\chi_q(d^\\alpha)\\bigr)
  $$

  となる。<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->（$H$の第$2$直交関係）より$\\xi$の和は$[d^\\alpha] = t^{-1}s$（すなわち$t[d^\\alpha] = s$）のとき$n$、それ以外で$0$である。また$1 + \\beta\\chi_q(d^\\alpha)$は$\\chi_q(d^\\alpha) = \\beta = 2v - 1$（すなわち$v(d^\\alpha) = v$）のとき$2$、それ以外で$0$ゆえ、$K(d^\\alpha) = (\\log d)\\mathbf{1}_{d^\\alpha \\in i} = c(d^\\alpha)\\mathbf{1}_{d^\\alpha \\in i}$を得る。
- **$p \\notin \\{2, q, d\\}$のとき**
  $\\gcd(r, 4nqd) = 1$ゆえ$\\xi_{\\mathrm{prim}}(r) = \\xi([r])$、$\\chi_q(r) \\in \\{\\pm 1\\}$、$\\chi_d(r) \\in \\{\\pm 1\\}$であり、同様に

  $$
  K(r) = \\frac{\\log p}{2n}\\left(\\sum_{\\xi \\in \\widehat{H}} \\overline{\\xi(t^{-1}s)}\\,\\xi([r])\\right)\\bigl(1 + \\beta\\chi_q(r)\\bigr)\\bigl(1 - \\chi_d(r)\\bigr)
  $$

  となる。$H$の第$2$直交関係と$1 + \\beta\\chi_q(r) = 2\\mathbf{1}_{v(r) = v}$より$K(r) = (1 - \\chi_d(r))(\\log p)\\mathbf{1}_{r \\in i} = c(r)\\mathbf{1}_{r \\in i}$を得る。

**(2)** すべての$y > 0$に対し、式\`(82.5)\`の両辺に$\\bigl(\\frac{y}{r} - 1\\bigr)_+$を掛けて$r \\ge 1$で和をとる（$r \\le y$の有限和）と、

$$
\\begin{aligned}
S_i(y)
&= \\frac{1}{2n}\\sum_{r = 1}^{\\infty}\\Lambda(r)\\left(\\frac{y}{r} - 1\\right)_+ \\\\
&\\quad + \\sum_{(\\xi, \\ell, h) \\ne (\\xi_0, 0, 0)} \\kappa_{i, t}(\\xi, \\ell, h)\\sum_{r = 1}^{\\infty}\\Lambda(r)\\chi_{\\xi, \\ell, h}(r)\\left(\\frac{y}{r} - 1\\right)_+
\\end{aligned}
$$

となる。定義 82.1 (1)を代入すれば、自明指標から主項$\\frac{1}{2n}\\bigl(y\\log y - (1 + \\gamma_{\\mathrm{E}})y\\bigr)$が、各非主原始指標和$\\chi = \\chi_{\\xi, \\ell, h}$から線形項$-c_\\chi y$が分離され、$S_i(y) = \\frac{y\\log y}{2n} + C_i y + R_i(y)$を得る。

続いて$C_i$を全$2n$セル$i = (v, s) \\in \\{0, 1\\} \\times H$で足し上げる。<!--ref:dirichlet-characters#thm-44-1|第{n}章 定理 {n}.1-->[第44章 定理 44.1](./ch44-dirichlet-characters-and-l-functions.md#thm-44-1)<!--/ref-->（$H$の第$1$直交関係）より、$t \\in H$を固定したとき$\\sum_{s \\in H}\\overline{\\xi(t^{-1}s)} = \\xi(t)\\sum_{s \\in H}\\overline{\\xi(s)}$は$\\xi = \\xi_0$で$n$、$\\xi \\ne \\xi_0$で$0$である。さらに行の和では$\\sum_{v \\in \\{0, 1\\}} (2v - 1)^\\ell = (-1)^\\ell + 1^\\ell$が$\\ell = 0$で$2$、$\\ell = 1$で$0$になる。よって

$$
\\begin{aligned}
\\sum_{i \\in \\{0, 1\\} \\times H} \\kappa_{i, t}(\\xi, \\ell, h)
&= \\frac{1}{2n}(n\\mathbf{1}_{\\xi = \\xi_0})(2\\mathbf{1}_{\\ell = 0})(-1)^h \\\\
&= \\begin{cases} (-1)^h & (\\xi = \\xi_0,\\ \\ell = 0), \\\\ 0 & (\\text{それ以外}) \\end{cases}
\\end{aligned}
$$

となる。$(\\xi, \\ell, h) \\ne (\\xi_0, 0, 0)$の項では$(\\xi_0, 0, 1)$すなわち$\\chi_{\\xi_0, 0, 1} = \\chi_d$だけが係数$-1$で残り、$2n$セル分の$-(1 + \\gamma_{\\mathrm{E}})/(2n)$と合わせて

$$
\\sum_{i \\in \\{0, 1\\} \\times H} C_i = -(1 + \\gamma_{\\mathrm{E}}) + c_{\\chi_d}
$$

を得る。正数$w_i > 0$に対する正部分の正斉次性$w_i\\bigl(\\frac{a_t}{w_i r} - 1\\bigr)_+ = \\bigl(\\frac{a_t}{r} - w_i\\bigr)_+$と$S_i(y)$の定義より$\\sum_i w_i S_i(a_t / w_i) = P_{u, t, j}$であり、他方$\\frac{w_i}{2n}\\bigl(\\frac{a_t}{w_i}\\log\\frac{a_t}{w_i}\\bigr) = \\frac{a_t\\log a_t - a_t\\log w_i}{2n}$ゆえ、全$2n$セルの和は

$$
\\begin{aligned}
\\sum_{i \\in \\{0, 1\\} \\times H} w_i\\,S_i\\!\\left(\\frac{a_t}{w_i}\\right)
&= a_t\\left(\\log a_t - \\frac{1}{2n}\\sum_{i} \\log w_i + \\sum_{i} C_i\\right) + \\sum_{i} w_i\\,R_i\\!\\left(\\frac{a_t}{w_i}\\right) \\\\
&= M_{u, t, j} + \\sum_{i} w_i\\,R_i\\!\\left(\\frac{a_t}{w_i}\\right)
\\end{aligned}
$$

となり、式\`(82.6)\`が従う。

**(3)** (2)の式\`(82.6)\`によって各$(u, t, j)$ごとに主項$M_{u, t, j}$は完全に消え、残差の重み付き和$\\sum_{i} w_i R_i(a_t/w_i)$だけが残った。このうち目標の尺度$y := \\frac{a_t}{b} \\ge 1$（$y \\approx x$）を担うのは指定セル$i \\in \\mathcal{D}_u = \\{(1, s) : s \\in u T_2\\}$の基準重み部分$\\sum_{i \\in \\mathcal{D}_u} b\\,R_i(y)$であるが、$T_2 \\subsetneq H$のときは$u \\in H$を$1$つ固定したままでは行$v = 1$の一部の列$u T_2$しか走らないため、$R_i(y)$に含まれる非自明な列指標$\\xi \\ne \\xi_0$の項が一般には消えずに残ってしまう。そこで次の難所は、行$v = 1$（$\\beta = +1$）を保ったまま$u \\in H$全体にわたる平均をとることで各列$s \\in H$を均等に走らせ、$\\xi \\ne \\xi_0$の寄与を一斉に相殺して四残差結合$R_{q, d}(y)$だけを取り出すことである。$\\mathcal{D}_u = \\{(1, s) : s \\in u T_2\\}$（$\\beta = 2\\cdot 1 - 1 = +1$）を全$u \\in H$で足し上げるとき、各$s \\in H$は$u = s r_2^{-1}$（$r_2 \\in T_2$）のときに限り$s \\in u T_2$に属するため、どの列$s \\in H$もちょうど$\\#T_2 = n\\delta$回ずつ数えられる。よって

$$
\\begin{aligned}
\\frac{1}{n}\\sum_{u \\in H}\\sum_{i \\in \\mathcal{D}_u} b\\,R_i(y)
&= \\frac{b}{n}(\\#T_2)\\sum_{s \\in H} R_{(1, s)}(y) \\\\
&= \\delta b\\sum_{s \\in H}\\biggl(\\frac{1}{2n}G(y) \\\\
&\\qquad + \\sum_{(\\xi, \\ell, h) \\ne (\\xi_0, 0, 0)} \\frac{1}{2n}\\overline{\\xi(t^{-1}s)}(-1)^h G_{\\chi_{\\xi, \\ell, h}}(y)\\biggr)
\\end{aligned}
$$

となる。$s \\in H$の和で第$1$直交関係を再び用いれば$\\xi \\ne \\xi_0$の項がすべて消えて$\\xi = \\xi_0$（$\\sum_{s \\in H} 1 = n$）のみが残り、$(\\ell, h) \\in \\{(0, 0), (1, 0), (0, 1), (1, 1)\\}$の$4$項がそれぞれ$\\chi_{\\xi_0, 0, 0} = \\mathbf{1}$、$\\chi_{\\xi_0, 1, 0} = \\chi_q$、$\\chi_{\\xi_0, 0, 1} = \\chi_d$、$\\chi_{\\xi_0, 1, 1} = \\eta$として残る。ゆえに補題 82.1 (3)の式\`(82.2)\`から

$$
\\begin{aligned}
\\frac{1}{n}\\sum_{u \\in H}\\sum_{i \\in \\mathcal{D}_u} b\\,R_i(y)
&= \\frac{\\delta b}{2}\\bigl(G(y) + G_{\\chi_q}(y) - G_{\\chi_d}(y) - G_\\eta(y)\\bigr) \\\\
&= \\frac{\\delta b}{2}\\,R_{q, d}(y)
\\end{aligned}
$$

を得る（$y = a_t / b \\ge 1$）。$\\blacksquare$

ここで$u$の平均がどこまで必要かも確認しておこう。$T_2 = H$であれば単一の$u = [1]$だけで全列を尽くすため式\`(82.7)\`に十分であり、また$T_2$が$H$の部分群であれば商群$H/T_2$の剰余類の代表元だけを動かしても各列が均等に現れて相殺する（<!--ex:original-main-inequality-cells#exr-82-2|問題 {n}.2-->[問題 82.2](../exercises/ex82.md#exr-82-2)<!--/ex--> (1)の$n = 4,\\ T_2 = \\{[1], [7]\\}$の例でも、$H/T_2$の代表元$u = [1], [3]$の$2$通りの平均ですでに相殺が起きる）。しかし一般の部分集合$T_2 \\subseteq H$では単一の$u$（や単一のセル）だけで$\\xi \\ne \\xi_0$の項が消えて式\`(82.7)\`が成り立つ保証はないのに対し、$u \\in H$全体の平均をとれば$T_2$の構造によらず各列が均等に現れる<!--mn:mn-82-2-->。$T_2 \\subsetneq H$で単一の$u = [1]$に固定したときに余分な指標項が残る様子と、平均でそれが消える計算は<!--ex:original-main-inequality-cells#exr-82-2|問題 {n}.2-->[問題 82.2](../exercises/ex82.md#exr-82-2)<!--/ex-->の$n = 4$の具体例で直接確かめる。

::: margin mn-82-2 | 平均をとる理由 | $T_2$の構造によらず各列が均等に現れる
$T_2 = H$なら単一の$u = [1]$で十分ですが、一般の$T_2 \\subseteq H$では単一の$u$だけで$\\xi \\ne \\xi_0$の項が消える保証はありません。$H$全体で$u$平均をとることで、どんな$T_2$でも各列がちょうど$\\#T_2$回ずつ現れ、$R_{q, d}$の$4$項が抽出されます。
:::

ここで§82.1冒頭の小さな例$(q, d, n) = (11, 1319, 4)$（$H = \\{[1], [3], [5], [7]\\},\\ t = [1]$）へ戻り、四残差・二行・$u$平均に至る符号の動きを確かめよう。個々のセル（たとえば$23, 23^3$が入る$(1, [7])$）の残差$R_i(y)$には、係数$\\frac{1}{8}\\overline{\\xi(s)}\\beta^\\ell(-1)^h$付きで$4n = 16$個すべての原始指標$\\chi_{\\xi, \\ell, h}$が混ざっている。まず式\`(82.6)\`の主項相殺では、**二行**$v = 0$（$\\beta = -1$、たとえば$r = 13$が重み$2\\log 13$で入る行）と$v = 1$（$\\beta = +1$）の全$8$セルを足すため、行の和$(-1)^\\ell + (+1)^\\ell$が$\\ell = 1$（$\\chi_{11}$と$\\eta$）を消し、列の和が$\\xi \\ne \\xi_0$を消して、$h = 1$の符号$(-1)^1 = -1$から来る$+c_{\\chi_{1319}}$だけが主項$M_{u, t, j}$と正確に打ち消し合う。

次に、$47, 23^2$が入る列$[1]$と$23, 23^3$が入る列$[7]$を合わせた$T_2 = \\{[1], [7]\\}$を指定列にとると、指定セル$\\mathcal{D}_u = \\{(1, s) : s \\in u T_2\\}$は行$v = 1$（$\\beta = +1$）だけを選ぶため$\\beta^\\ell = +1$となり、$\\ell = 0, 1$の両方が生き残る。単一の$u = [1]$では導手$8$の指標$\\xi_2$（$\\chi_8$）が$\\chi_8([1]) = \\chi_8([7]) = +1$をとるため余分な$4$項が残るが、$u = [3]$（$[3]T_2 = \\{[3], [5]\\}$）では$\\chi_8([3]) = \\chi_8([5]) = -1$と符号が反転する。そのため$u \\in H$にわたる平均をとると$\\xi \\ne \\xi_0$がすべて消え、$(\\ell, h) \\in \\{0, 1\\}^2$の符号$(+1)^\\ell(-1)^h$によって$+G + G_{\\chi_{11}} - G_{\\chi_{1319}} - G_\\eta = R_{11, 1319}$の**四残差**（式\`(82.7)\`）が取り出される。

こうして、主要不等式$(M)$の左辺から<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->の長い窓帰着が扱う平滑化残差$G$を含む$R_{q, d}(a_t/b)$が代数的に抽出された。もっとも、式\`(82.7)\`が取り出したのは指定セル$\\mathcal{D}_u$の基準重み$b$の部分だけであり、元の恒等式\`(82.6)\`には非指定セル$i \\notin \\mathcal{D}_u$の寄与、指定セルの重みのずれ$w_i - b$、さらに尺度$a_t/b$と$x$の差がまだ残っている。

加えて、$R_{q, d}(x)$の上界が得られたとしても、式\`(82.2)\`を$G(x) = R_{q, d}(x) - G_{\\chi_q}(x) + G_{\\chi_d}(x) + G_\\eta(x)$と解いた右辺には、点$x$ごとに選び直される補助素数対$(q, d)$のひねり残差$-G_{\\chi_q}(x) + G_{\\chi_d}(x) + G_\\eta(x)$が残る。<!--ref:smoothed-reduction#thm-43-1|第{n}章 定理 {n}.1-->[第43章 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->へ渡すには、$3$つのひねり残差$G_{\\chi_q}(x), G_{\\chi_d}(x), G_\\eta(x)$をそれぞれ絶対値で上から抑えて**単一の固定された関数$G(x)$**の上界へ戻し、仮定$(\\mathrm{H}12)$の帰結と外部評価のもとで長い窓$[Z, Z^{3/2}]$全点の量化条件が揃うことを確かめなければならない。その誤差評価と長い窓帰着の完結、および<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->までの短縮版経路との対照を次章<!--ch:long-window-comparison-->[第83章](./ch83-long-window-comparison.md)<!--/ch-->で行う。

---

<a id="sec-82-4"></a>
## §82.4 演習問題

---

<a id="col-82-01"></a>
::: info 章末余白コラム：$\\pm 1$で割ると現れる一本道——$2$の冪を法とする商群$H$と偶指標
奇素数$p$を法とする既約剰余類群$(\\mathbb{Z}/p\\mathbb{Z})^\\times$はつねに$1$つの生成元をもつ巡回群である（<!--ch:finite-fields-->[第33章](./ch33-polynomial-rings-and-finite-fields.md)<!--/ch-->）。しかし、$2$の冪を法とすると様子が変わる。たとえば本編で用いた$n = 4$（$4n = 16$）の$(\\mathbb{Z}/16\\mathbb{Z})^\\times$は位数$8$の群でありながら、奇数の剰余類を$4$乗すると$3^4 = 81 \\equiv 1$、$5^4 = 625 \\equiv 1$、$7^4 \\equiv (-9)^4 \\equiv 1 \\pmod{16}$となり、$x^2 \\equiv 1 \\pmod{16}$が$\\{\\pm 1, \\pm 7\\}$の$4$解をもつため巡回群にならない。次の$n = 8$（$4n = 32$、位数$16$）でも、任意の奇数$a$で$a^2 \\equiv 1 \\pmod 8$から$2$乗を繰り返すと$a^4 \\equiv 1 \\pmod{16}$、$a^8 \\equiv 1 \\pmod{32}$となる（たとえば$5^4 = 625 \\equiv 17 \\pmod{32}$、$5^8 \\equiv 1 \\pmod{32}$）ため、位数$16$の元は存在しない。

ところが$\\{\\pm 1\\}$で割った商群$H = (\\mathbb{Z}/4n\\mathbb{Z})^\\times / \\{\\pm 1\\}$（$n = 2^e \\ge 4,\\ 4n = 2^{e+2}$）へ移ると景色が一変する。$4n = 16$では$[5]^2 = [25] = [9] = [7] \\ne [1]$、$4n = 32$でも$[5]^4 = [17] = [15] \\ne [1]$となり、実は**すべての$n = 2^e \\ge 4$で$[5]$が位数$n$の巡回群$H$全体を生成する**のである。

この事実は高校数学の二項展開と数学的帰納法だけで確かめられる。すべての整数$k \\ge 0$に対して、奇数$m_k$が存在して

$$
5^{2^k} = 1 + 2^{k+2} m_k
$$

が成り立つことを示そう。$k = 0$では$5^1 = 1 + 4 \\cdot 1$より$m_0 = 1$で成り立つ。ある$k \\ge 0$で成り立つと仮定して両辺を$2$乗すると、

$$
5^{2^{k+1}} = \\bigl(1 + 2^{k+2} m_k\\bigr)^2 = 1 + 2^{k+3} m_k\\bigl(1 + 2^{k+1} m_k\\bigr)
$$

を得る。$k \\ge 0$ゆえ$1 + 2^{k+1} m_k$は奇数であり、したがって$m_{k+1} := m_k(1 + 2^{k+1} m_k)$も奇数となる。

いま$n = 2^e \\ge 4$（$e \\ge 2$）に対してこの式を適用しよう。まず$k = e$とおけば$5^n = 1 + 2^{e+2} m_e = 1 + 4n m_e \\equiv 1 \\pmod{4n}$となるから、商群$H$で$[5]^n = [1]$が成り立つ。一方$k = e - 1$とおけば、$m_{e-1}$が奇数（$m_{e-1} = 2q + 1$）であることから

$$
5^{n/2} = 1 + 2^{e+1}(2q + 1) = 1 + 2n + 4n q \\equiv 1 + 2n \\pmod{4n}
$$

を得る。$n \\ge 4$のもとで$1 + 2n \\not\\equiv 1 \\pmod{4n}$かつ$1 + 2n \\not\\equiv -1 \\pmod{4n}$（$2n + 2$は$4n$で割り切れない）であるから、$[5]^{n/2} = [2n - 1] \\ne [1]$が従う。位数が$2$の冪$n = 2^e$である群において、$\\frac{n}{2}$乗が単位元にならない元の位数は必ず$n$に等しい。補題 82.1 (1)の$\\#H = n$と合わせれば、$H = \\langle [5] \\rangle$はつねに巡回群であり、すべての奇数$a$が一意の符号$\\pm 1$と指数$0 \\le r < n$を用いて$a \\equiv \\pm 5^r \\pmod{4n}$と表せることが分かる。

この構造を<!--ch:dirichlet-characters-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)<!--/ch-->の双対群の側から見直すと、$\\{\\pm 1\\}$で割る操作は、$(\\mathbb{Z}/4n\\mathbb{Z})^\\times$上の$2n$個のディリクレ指標の中から$\\chi(-1) = +1$を満たす$n$個の**偶指標**だけを一本の巡回双対群$\\widehat{H}$として抜き出す働きをしている。したがって<!--ref:original-main-inequality-cells#thm-82-1|§{n}.3 定理 {n}.1-->[§82.3 定理 82.1](#thm-82-1)<!--/ref-->で現れた$\\xi_{\\mathrm{prim}}$は、どれほど大きな$2$の冪$4n$であっても常に偶指標に限られる。
:::
`,n=`# 第<!--chnum:original-main-inequality-cells-->82<!--/chnum-->章 演習問題

<a id="exr-82-1"></a>
### 問題 82.1（計算・証明｜★★☆）
<!--ref:original-main-inequality-cells#def-82-1|第{n}章 §{n}.1 定義 {n}.1-->[第82章 §82.1 定義 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#def-82-1)<!--/ref-->および<!--ref:original-main-inequality-cells#lem-82-1|補題 {n}.1-->[補題 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#lem-82-1)<!--/ref-->（原版の二行のセル表と四残差分解）について、次の各問に答えよ。

1. $q \\equiv 3 \\pmod 8,\\ d \\equiv 7 \\pmod{16},\\ q \\mid (d + 1)$を満たす奇素数対の例として$(q, d) = (3, 23)$と$n = 4$（商群$H = (\\mathbb{Z}/16\\mathbb{Z})^\\times / \\{\\pm 1\\} = \\{[1], [3], [5], [7]\\}$）をとり、元を$t = [3] \\in H$と固定する。このとき素数冪$r \\in \\{5, 7, 11, 13, 23, 23^2\\}$のそれぞれについて、$\\chi_3(r),\\ \\chi_{23}(r)$の値、入るセル$i_t(r) = (v(r), t[r])$、および重み$c(r)$を求めよ（平方剰余の相互法則を用いた$\\chi_{23}(r)$の計算過程も示すこと）。
2. 一般の$q \\equiv 3 \\pmod 8,\\ d \\equiv 7 \\pmod{16},\\ q \\mid (d + 1)$なる相異なる奇素数$q, d$、$n = 2^e \\ge 4$、および任意の$t \\in T \\subseteq H$に対して、<!--ref:original-main-inequality-cells#lem-82-1|補題 {n}.1-->[補題 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#lem-82-1)<!--/ref--> (2)と<!--ref:original-main-inequality-cells#thm-82-1|§{n}.3 定理 {n}.1-->[§82.3 定理 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref-->のセル和$S_i(y)$の定義から、任意の素数冪$r = p^\\alpha$（$\\alpha \\in \\mathbb{N}$）に対して

   $$
   \\Lambda(r)\\bigl(1 + \\chi_q(r)\\bigr)\\bigl(1 - \\chi_d(r)\\bigr)
   = \\begin{cases}
   2 c(r) & (p \\ne 2, q\\text{ かつ }v(r) = 1), \\\\
   0 & (\\text{それ以外})
   \\end{cases}
   $$

   が成り立つことを示せ。さらに、すべての実数$y \\ge 1$について行$v = 1$全体の和が$\\sum_{s \\in H} S_{(1, s)}(y) = \\frac{1}{2}S_{q, d}(y)$に一致することを証明せよ。

::: details ヒント
1. $H = \\{[1], [3], [5], [7]\\}$では$[a] = \\{\\pm a \\bmod 16\\}$なので、$[-a] = [a]$を使って$3r \\bmod 16$を$\\{1, 3, 5, 7\\}$のいずれかの代表元へ戻します。$\\chi_{23}(r)$は$23 \\mid r$ならルジャンドル記号の定義（<!--ref:gauss-sums-functional-eq#def-48-2|第{n}章 定義 {n}.2-->[第48章 定義 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#def-48-2)<!--/ref-->）から直ちに定まり、それ以外は相互法則と補充法則（<!--ref:gauss-sums-functional-eq#thm-48-2|同章 定理 {n}.2-->[同章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->）で計算します。
2. $p \\in \\{2, q\\}$のとき<!--ref:original-main-inequality-cells#lem-82-1|補題 {n}.1-->[補題 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#lem-82-1)<!--/ref--> (2)から因子$1 - \\chi_d(r)$がどうなるかと、$p \\ne 2, q$のとき$1 + \\chi_q(r)$と$v(r)$の関係を調べます。さらに各$r = p^\\alpha$（$p \\ne 2, q$）に対して$t[r] \\in H$がちょうど$1$つの列$s \\in H$を定めることを使います。
:::

::: details 解答
1. $q = 3,\\ d = 23$は$3 \\equiv 3 \\pmod 8,\\ 23 \\equiv 7 \\pmod{16},\\ 3 \\mid 24$を満たす。まず$t = [3]$による列$s = [3][r]$を求める（$[a] = \\{\\pm a \\bmod 16\\}$ゆえ$[-a] = [a]$）：
   - $r = 5$：$3 \\times 5 = 15 \\equiv -1 \\pmod{16}$より$t[5] = [1]$。
   - $r = 7$：$3 \\times 7 = 21 \\equiv 5 \\pmod{16}$より$t[7] = [5]$。
   - $r = 11$：$3 \\times 11 = 33 \\equiv 1 \\pmod{16}$より$t[11] = [1]$。
   - $r = 13$：$3 \\times 13 = 39 \\equiv 7 \\pmod{16}$より$t[13] = [7]$。
   - $r = 23$：$23 \\equiv 7 \\pmod{16}$より$t[23] = t[7] = [5]$。
   - $r = 23^2$：$23^2 \\equiv 7^2 = 49 \\equiv 1 \\pmod{16}$より$t[23^2] = [3][1] = [3]$。

   次に行$v(r) = \\frac{1 + \\chi_3(r)}{2}$と重み$c(r) = (1 - \\chi_{23}(r))\\log p$を計算する。$\\chi_3(r)$は$r \\equiv 1 \\pmod 3$で$+1$、$r \\equiv 2 \\pmod 3$で$-1$である。$\\chi_{23}(r) = \\left(\\frac{r}{23}\\right)$は<!--ref:gauss-sums-functional-eq#thm-48-2|第{n}章 定理 {n}.2-->[第48章 定理 48.2](../chapters/ch48-gauss-sums-and-functional-equation.md#thm-48-2)<!--/ref-->（$23 \\equiv 3 \\pmod 4$）より次で定まる：
   - $r = 5$：$5 \\equiv 1 \\pmod 4,\\ 5 \\equiv 2 \\pmod 3$より$\\chi_3(5) = -1,\\ v(5) = 0$。また$\\left(\\frac{5}{23}\\right) = \\left(\\frac{23}{5}\\right) = \\left(\\frac{3}{5}\\right) = -1$ゆえ$c(5) = 2\\log 5$。
   - $r = 7$：$7 \\equiv 3 \\pmod 4,\\ 7 \\equiv 1 \\pmod 3$より$\\chi_3(7) = +1,\\ v(7) = 1$。また$\\left(\\frac{7}{23}\\right) = -\\left(\\frac{23}{7}\\right) = -\\left(\\frac{2}{7}\\right) = -1$（$7 \\equiv 7 \\pmod 8$）ゆえ$c(7) = 2\\log 7$。
   - $r = 11$：$11 \\equiv 3 \\pmod 4,\\ 11 \\equiv 2 \\pmod 3$より$\\chi_3(11) = -1,\\ v(11) = 0$。また$\\left(\\frac{11}{23}\\right) = -\\left(\\frac{23}{11}\\right) = -\\left(\\frac{1}{11}\\right) = -1$ゆえ$c(11) = 2\\log 11$。
   - $r = 13$：$13 \\equiv 1 \\pmod 4,\\ 13 \\equiv 1 \\pmod 3$より$\\chi_3(13) = +1,\\ v(13) = 1$。また$13 \\equiv 5 \\pmod 8$より$\\left(\\frac{2}{13}\\right) = -1$ゆえ

     $$
     \\begin{aligned}
     \\left(\\frac{13}{23}\\right)
     &= \\left(\\frac{23}{13}\\right) = \\left(\\frac{10}{13}\\right) \\\\
     &= \\left(\\frac{2}{13}\\right)\\left(\\frac{5}{13}\\right) = (-1)\\cdot\\left(\\frac{13}{5}\\right) \\\\
     &= (-1)\\cdot\\left(\\frac{3}{5}\\right) = +1
     \\end{aligned}
     $$

     となり、$c(13) = 0$を得る。
   - $r = 23$：$23 \\equiv 2 \\pmod 3$より$\\chi_3(23) = -1,\\ v(23) = 0$。$23 \\mid 23$より$\\chi_{23}(23) = 0$ゆえ$c(23) = \\log 23$。
   - $r = 23^2$：$23^2 \\equiv 1 \\pmod 3$より$\\chi_3(23^2) = +1,\\ v(23^2) = 1$。$\\chi_{23}(23^2) = 0$ゆえ$c(23^2) = \\log 23$。

   以上をまとめると次の表を得る。

   | $r$ | $\\chi_3(r)$ | $\\chi_{23}(r)$ | セル$i_t(r) = (v(r), t[r])$ | 重み$c(r)$ |
   | :--- | :--- | :--- | :--- | :--- |
   | $5$ | $-1$ | $-1$ | $(0, [1])$ | $2\\log 5$ |
   | $7$ | $+1$ | $-1$ | $(1, [5])$ | $2\\log 7$ |
   | $11$ | $-1$ | $-1$ | $(0, [1])$ | $2\\log 11$ |
   | $13$ | $+1$ | $+1$ | $(1, [7])$ | $0$ |
   | $23$ | $-1$ | $0$ | $(0, [5])$ | $\\log 23$ |
   | $23^2$ | $+1$ | $0$ | $(1, [3])$ | $\\log 23$ |

2. 素数冪$r = p^\\alpha$（$\\alpha \\in \\mathbb{N}$）を固定する（$\\Lambda(r) = \\log p$）。
   - $p \\in \\{2, q\\}$のとき、<!--ref:original-main-inequality-cells#lem-82-1|補題 {n}.1-->[補題 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#lem-82-1)<!--/ref--> (2)より$\\chi_d(r) = 1$であるから、$1 - \\chi_d(r) = 0$となり左辺は$0$である。
   - $p \\ne 2, q$のとき、$\\chi_q(r) \\in \\{\\pm 1\\}$ゆえ$v(r) = \\frac{1 + \\chi_q(r)}{2} \\in \\{0, 1\\}$が定まり、$1 + \\chi_q(r) = 2 v(r)$である。よって$v(r) = 0$なら左辺は$0$、$v(r) = 1$なら左辺は$2(1 - \\chi_d(r))\\log p = 2c(r)$となる。

   したがって主張の係数等式がすべての素数冪（さらに$\\Lambda(r) = 0$の自然数$r$でも両辺$0$）で成立する。次に各$p \\ne 2, q$かつ$v(r) = 1$の素数冪$r = p^\\alpha$は、$p \\ne 2$より$\\gcd(r, 4n) = 1$であるから$t[r] \\in H$がただ$1$つの列$s \\in H$に一致する。ゆえにセルの和$\\sum_{s \\in H} S_{(1, s)}(y)$には$p \\ne 2, q$かつ$v(r) = 1$を満たす各$r$がちょうど$1$回ずつ現れ、

   $$
   \\begin{aligned}
   \\sum_{s \\in H} S_{(1, s)}(y)
   &= \\sum_{\\substack{r = p^\\alpha \\\\ p \\ne 2, q,\\ v(r) = 1}} c(r)\\left(\\frac{y}{r} - 1\\right)_+ \\\\
   &= \\frac{1}{2}\\sum_{r = 1}^{\\infty}\\Lambda(r)\\bigl(1 + \\chi_q(r)\\bigr)\\bigl(1 - \\chi_d(r)\\bigr)\\left(\\frac{y}{r} - 1\\right)_+ \\\\
   &= \\frac{1}{2}S_{q, d}(y)
   \\end{aligned}
   $$

   がすべての$y \\ge 1$で成り立つ。
:::

---

<a id="exr-82-2"></a>
### 問題 82.2（計算・証明｜★★★）
<!--ref:original-main-inequality-cells#thm-82-1|第{n}章 §{n}.3 定理 {n}.1-->[第82章 §82.3 定理 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref-->（セルの指標展開と$u$平均恒等式）について、次の各問に答えよ。

1. $n = 4$の商群$H = (\\mathbb{Z}/16\\mathbb{Z})^\\times / \\{\\pm 1\\} = \\{[1], [3], [5], [7]\\}$が$[3]$を生成元とする位数$4$の巡回群であることを確かめよ。次に双対群$\\widehat{H}$の$4$つの指標$\\xi_0, \\xi_1, \\xi_2, \\xi_3$（$\\xi_k([3]) := i^k$）および$(\\mathbb{Z}/16\\mathbb{Z})^\\times$への引き戻しを誘導する原始指標$\\xi_{k, \\mathrm{prim}}$とその導手$f_k$をすべて決定せよ（$\\bmod\\,16$や$\\bmod\\,8$の合同条件で書き下すこと）。さらに$t = [1],\\ T_2 = \\{[1], [7]\\}$（$\\delta = \\frac{1}{2}$）とし、実数$y \\ge 1$に対し$u = [1]$だけを固定した和$\\sum_{s \\in T_2} R_{(1, s)}(y)$では、$2$部分の導手が$f_1 = f_3 = 16$である$\\xi_1, \\xi_3$に由来する項が$T_2$上の和だけで消える一方、$\\frac{1}{4}R_{q, d}(y)$（$\\xi_0$に由来する導手$1, q, d, qd$の$4$項）に加えて、$2$部分の導手が$f_2 = 8$である$\\xi_2$（$\\xi_{2, \\mathrm{prim}} = \\chi_8$）から生じる導手$8, 8q, 8d, 8qd$の原始指標の$4$項が余分に残り、合計$8$項になることを計算せよ。最後に、部分群$T_2$による商群$H/T_2$の剰余類の代表元$u \\in \\{[1], [3]\\}$の$2$通りの平均（したがって$u \\in H$全体の平均$\\frac{1}{4}\\sum_{u \\in H}\\sum_{s \\in u T_2} R_{(1, s)}(y)$）をとると、その余分な$\\xi_2$の$4$項も消えて$\\frac{1}{4}R_{q, d}(y)$に戻ることを検算せよ。
2. 一般の$n = 2^e \\ge 4$、任意の$t \\in H$、およびすべての$y > 0$について、<!--ref:original-main-inequality-cells#thm-82-1|定理 {n}.1-->[定理 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (2)の$2n$個の全セルにわたる残差和$\\sum_{i \\in \\{0, 1\\} \\times H} R_i(y)$が$G(y) - G_{\\chi_d}(y)$に等しいことを係数式から証明せよ。また、<!--ref:original-main-inequality-cells#def-82-2|定義 {n}.2-->[定義 82.2](../chapters/ch82-original-main-inequality-and-cell-expansion.md#def-82-2)<!--/ref--> (1)の非指定セルの下限条件を外した比較用の別模型として全$2n$セルに一様重み$w_i = b$を置いた場合に、$P_{u, t, j} - M_{u, t, j} = b\\bigl(G(a_t/b) - G_{\\chi_d}(a_t/b)\\bigr)$となることを導き、摂動$\\Delta_i := w_i - b$を落とした後の指定セル$\\mathcal{D}_u$（行$v = 1$）単独の恒等式\`(82.7)\`とで現れるひねり残差の個数が異なる理由を説明せよ。

::: details ヒント
1. $[3]$の冪を$\\bmod\\,16$で順に計算して群の位数を確かめます。導手$f_k$の判定には<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](../chapters/ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->を使い、$U_{16} \\to U_8$や$U_{16} \\to U_4$の核で指標が自明になるかどうか（たとえば$1 \\equiv 9 \\pmod 8$での値）を調べます。後半では$\\sum_{s \\in u T_2}\\overline{\\xi_k(s)}$が商群$H/T_2$の剰余類の代表元$u = [1]$と$u = [3]$でどう変化するかを比べます。
2. <!--ref:original-main-inequality-cells#thm-82-1|第{n}章 定理 {n}.1-->[第82章 定理 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (2)の証明にある全セル和$\\sum_{i \\in \\{0, 1\\} \\times H} \\kappa_{i, t}(\\xi, \\ell, h)$を列の和と行の和に因数分解して$R_i(y)$の展開に代入し、$v = 0, 1$の両行を足したとき$\\ell$のどちらの値が残るかを確認します。一様重み$w_i = b$の模型では式\`(82.6)\`の右辺に$b$を括り出せます。
:::

::: details 解答
1. $4n = 16$のもとで$[3]^1 = [3]$、$[3]^2 = [9] = [16 - 9] = [7]$、$[3]^3 = [3][7] = [21] = [5]$、$[3]^4 = [15] = [1]$となるため、$H$は$[3]$が生成する位数$4$の巡回群である。各$k \\in \\{0, 1, 2, 3\\}$に対し$\\xi_k([3]) = i^k$とおくと、$[7] = [3]^2,\\ [5] = [3]^3$ゆえ値は次の表になる（$\\xi_k \\circ \\pi_H$を法$16$のディリクレ指標とみる）。

   | 指標 | $[1] = \\{\\pm 1\\}$ | $[3] = \\{\\pm 3\\}$ | $[7] = \\{\\pm 7\\}$ | $[5] = \\{\\pm 5\\}$ | 導手$f_k$ | 原始指標$\\xi_{k, \\mathrm{prim}}$ |
   | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
   | $\\xi_0$ | $1$ | $1$ | $1$ | $1$ | $1$ | $\\mathbf{1}$（全整数で$1$） |
   | $\\xi_1$ | $1$ | $i$ | $-1$ | $-i$ | $16$ | $\\xi_1 \\circ \\pi_H$自身（$f_1 = 16$） |
   | $\\xi_2$ | $1$ | $-1$ | $1$ | $-1$ | $8$ | $\\chi_8$（直後の式で定義） |
   | $\\xi_3$ | $1$ | $-i$ | $-1$ | $i$ | $16$ | $\\xi_3 \\circ \\pi_H = \\overline{\\xi_1 \\circ \\pi_H}$（$f_3 = 16$） |

   ここで$\\chi_8\\colon \\mathbb{Z} \\to \\mathbb{C}$は合同類と偶奇によって

   $$
   \\chi_8(a) := \\begin{cases}
   +1 & (a \\equiv \\pm 1 \\pmod 8), \\\\
   -1 & (a \\equiv \\pm 3 \\pmod 8), \\\\
   0 & (2 \\mid a)
   \\end{cases}
   $$

   と定める原始偶二次指標である。実際、$\\xi_2$では$a \\equiv \\pm 1 \\pmod{16}$および$a \\equiv \\pm 7 \\equiv \\mp 1 \\pmod 8$で$+1$、$a \\equiv \\pm 3 \\pmod{16}$および$a \\equiv \\pm 5 \\equiv \\mp 3 \\pmod 8$で$-1$をとるため$a \\bmod 8$のみで決まる。一方、法$4$では$1 \\equiv 5 \\pmod 4$に対して$(\\xi_2 \\circ \\pi_H)(1) = 1 \\ne -1 = (\\xi_2 \\circ \\pi_H)(5)$となるため法$4$に降りず、導手は$f_2 = 8$である。

   また$\\xi_1, \\xi_3$については、$1 \\equiv 9 \\pmod 8$と法$8$で合同であるにもかかわらず、$1 \\in [1]$かつ$9 \\equiv -7 \\in [7]$より$(\\xi_k \\circ \\pi_H)(1) = 1 \\ne -1 = (\\xi_k \\circ \\pi_H)(9)$（$k = 1, 3$）と異なる値をとる。したがって法$8$に降りず、導手は$f_1 = f_3 = 16$である。

   次に$y \\ge 1$、$t = [1],\\ T_2 = \\{[1], [7]\\}$、行$v = 1$（$\\beta = +1$）で$u = [1]$の和をとる。$\\sum_{s \\in T_2}\\overline{\\xi_k(s)} = 1 + (-1)^k$は$k = 1, 3$（$2$部分の導手$f_1 = f_3 = 16$）で$0$、$k = 0, 2$で$2$となる。よって$\\xi_1, \\xi_3$に由来する項（掛け合わせた原始指標の導手が$16, 16q, 16d, 16qd$の計$8$項）は$T_2$上の和だけで消え、<!--ref:original-main-inequality-cells#thm-82-1|定理 {n}.1-->[定理 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (2)より（$2n = 8$）

   $$
   \\begin{aligned}
   \\sum_{s \\in T_2} R_{(1, s)}(y)
   &= \\frac{1}{8}\\sum_{\\ell = 0}^1\\sum_{h = 0}^1 (-1)^h\\bigl(2 G_{\\chi_{\\xi_0, \\ell, h}}(y) + 2 G_{\\chi_{\\xi_2, \\ell, h}}(y)\\bigr) \\\\
   &= \\frac{1}{4}\\bigl(G(y) + G_{\\chi_q}(y) - G_{\\chi_d}(y) - G_\\eta(y)\\bigr) \\\\
   &\\quad + \\frac{1}{4}\\bigl(G_{\\chi_8}(y) + G_{\\chi_8 \\chi_q}(y) - G_{\\chi_8 \\chi_d}(y) - G_{\\chi_8 \\eta}(y)\\bigr)
   \\end{aligned}
   $$

   となり、第$1$括弧$\\frac{1}{4}R_{q, d}(y)$（$\\xi_0$の$4$項）に加えて、$2$部分の導手が$f_2 = 8$である$\\xi_2$（$\\xi_{2, \\mathrm{prim}} = \\chi_8$）に$\\chi_q^\\ell\\chi_d^h$を掛け合わせた原始指標（導手$8, 8q, 8d, 8qd$）の$4$項（第$2$括弧）が余分に残り、合計$8$項が現れる。

   ここで$T_2 = \\{[1], [7]\\}$（$[7]^2 = [1]$）は$H$の位数$2$の部分群であり、$u = [1], [3]$は商群$H/T_2$の$2$つの剰余類$[1]T_2 = \\{[1], [7]\\}$（$u = [1], [7]$に対応）と$[3]T_2 = \\{[3], [5]\\}$（$u = [3], [5]$に対応）の代表元である。$u = [3]$では$1 + (-1)^k = 0$（$k = 1, 3$）かつ$\\overline{\\xi_2([3])} + \\overline{\\xi_2([5])} = -1 - 1 = -2$ゆえ、第$2$括弧の符号が反転する。したがって代表元$u \\in \\{[1], [3]\\}$の$2$通りの平均をとるだけで$\\xi_2$（$\\chi_8$）に由来する余分な$4$項が打ち消し合い、さらに$u \\in H$全体の平均でも同じ値が保たれて

   $$
   \\begin{aligned}
   \\frac{1}{4}\\sum_{u \\in H}\\sum_{s \\in u T_2} R_{(1, s)}(y)
   &= \\frac{1}{2}\\left(\\sum_{s \\in [1]T_2} R_{(1, s)}(y) + \\sum_{s \\in [3]T_2} R_{(1, s)}(y)\\right) \\\\
   &= \\frac{1}{4}\\bigl(G(y) + G_{\\chi_q}(y) - G_{\\chi_d}(y) - G_\\eta(y)\\bigr) \\\\
   &= \\frac{1}{4}R_{q, d}(y) = \\frac{\\delta}{2}R_{q, d}(y)
   \\end{aligned}
   $$

   （$\\delta = \\frac{2}{4} = \\frac{1}{2}$）に戻る。

2. <!--ref:original-main-inequality-cells#thm-82-1|定理 {n}.1-->[定理 82.1](../chapters/ch82-original-main-inequality-and-cell-expansion.md#thm-82-1)<!--/ref--> (2)の定義より、

   $$
   \\begin{aligned}
   \\sum_{i \\in \\{0, 1\\} \\times H} R_i(y)
   &= \\left(\\sum_{i \\in \\{0, 1\\} \\times H} \\frac{1}{2n}\\right)G(y) \\\\
   &\\quad + \\sum_{(\\xi, \\ell, h) \\ne (\\xi_0, 0, 0)} \\left(\\sum_{i \\in \\{0, 1\\} \\times H} \\kappa_{i, t}(\\xi, \\ell, h)\\right)G_{\\chi_{\\xi, \\ell, h}}(y)
   \\end{aligned}
   $$

   である。同定理の証明で示した通り、

   $$
   \\begin{aligned}
   \\sum_{i \\in \\{0, 1\\} \\times H} \\kappa_{i, t}(\\xi, \\ell, h)
   &= \\frac{1}{2n}\\left(\\sum_{s \\in H}\\overline{\\xi(t^{-1}s)}\\right)\\left(\\sum_{v = 0}^1 (2v - 1)^\\ell\\right)(-1)^h \\\\
   &= \\begin{cases} (-1)^h & (\\xi = \\xi_0,\\ \\ell = 0), \\\\ 0 & (\\text{それ以外}) \\end{cases}
   \\end{aligned}
   $$

   が成り立つ。$(\\xi, \\ell, h) \\ne (\\xi_0, 0, 0)$のうち非零に残るのは$(\\xi_0, 0, 1)$すなわち$\\chi_{\\xi_0, 0, 1} = \\chi_d$（係数$-1$）のみであるから、

   $$
   \\sum_{i \\in \\{0, 1\\} \\times H} R_i(y) = G(y) - G_{\\chi_d}(y)
   $$

   を得る。

   非指定セルの下限条件を外した比較用の別模型として全$2n$セルに一様重み$w_i = b$を置くと、式\`(82.6)\`の右辺から共通因子$b$を括り出して

   $$
   P_{u, t, j} - M_{u, t, j}
   = b\\sum_{i \\in \\{0, 1\\} \\times H} R_i\\!\\left(\\frac{a_t}{b}\\right)
   = b\\bigl(G(a_t/b) - G_{\\chi_d}(a_t/b)\\bigr)
   $$

   となる。このように全$2n$セルを一様な重みで足し合わせると、行$v = 0$（$\\beta = -1$）と行$v = 1$（$\\beta = +1$）が同重みで合算され$(1 - \\chi_q(r)) + (1 + \\chi_q(r)) = 2$となって$\\chi_q$のフィルタ（$\\ell = 1$）が相殺するため、ひねり残差は$\\chi_d$の$1$個だけが残る。これに対し原版ゼータ専用解説v2では非指定セルの下限条件によって指定セル$\\mathcal{D}_u$（行$v = 1$のみ）だけが尺度$a_t/b$で生き、$\\Delta_i = w_i - b$を落とした後の指定セル単独の恒等式\`(82.7)\`では$\\ell = 0, 1$の両方が残るため、$u$平均で$\\xi \\ne \\xi_0$だけを落とした結果として$G$に加えて$\\chi_q, \\chi_d, \\eta$の$3$つのひねりが現れる。なお、ここで得た差$G(y) - G_{\\chi_d}(y)$が$y \\ge 1$において短縮版の法$q = 1$における残差$R_1(y)$を$y$倍した$y R_1(y)$と一致することは、計算を終えた後の次章の<!--ex:long-window-comparison#exr-83-2|第{n}章 問題 {n}.2-->[第83章 問題 83.2](./ex83.md#exr-83-2)<!--/ex--> (1)で改めて確かめる。
:::
`,i={};export{i as figures,n as rawExerciseMarkdown,$ as rawMarkdown};
