const n=`# 第<!--chnum:riemann-1859-->28<!--/chnum-->章 1859年リーマン原論文を読む——テータ変換による関数等式と$\\Pi_0(x)$の積分表示

<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->で私たちはチェビシェフの階段関数$\\psi_0(x) = \\sum'_{p^k \\le x}\\log p$の明示公式を確立した。しかし、なぜ素数の個数$\\pi(x)$（跳び点である素数端点$x = p$の寄与を半分にする中点規約では$\\pi_0(x)$）ではなく、対数重み$\\log p$の付いた$\\psi_0(x)$が本書で先に現れたのかと言えば、一価有理型な対数微分$-\\zeta'(s)/\\zeta(s) = \\sum_{n=1}^\\infty \\Lambda(n)n^{-s}$の係数が$\\Lambda(p^k) = \\log p$だからであった。ではここから素数の個数（中点規約の$\\pi_0(x)$）へ戻るにはどうすればよいか。この問いの源流である1859年の原論文を開いてみよう。

1859年11月、33歳の誕生日を過ぎたばかりの**ベルンハルト・リーマン**（Bernhard Riemann）が、ベルリン科学アカデミーへの通信会員選出を記念して公表した短編論文『与えられた数より小さい素数の個数について』（*Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse*、[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)、標準英訳[\`[Wilk]\`](../references/bibliography.md#bib-wilk)）。この短編は、版によってページ数が異なり、初出のベルリン科学アカデミー月報（*Monatsberichte*）ではpp. 671–680（両端を含めて10ページにまたがる）、『リーマン全集』第2版ではpp. 145–153（両端を含めて9ページにまたがる）、クレイ数学研究所（CMI）がデジタル公開しているゲッティンゲン大学図書館所蔵の自筆草稿では6頁にあたる（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859), [\`[Edw74]\`](../references/bibliography.md#bib-edw74)）。

この歴史的短編には、現代の解析的整数論のほとんどすべての種子が詰め込まれている。これまで<!--ch:continuation..functional-equation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)〜[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->・<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->（第III部）、<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->（第IV部）、そして前章<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->（第V部）で学んできたハンケル積分路、関数等式と$\\xi(s)$、零点個数公式$N(T)$、ヤコビのテータ変換、明示公式の枠組みは、この全集第2版pp. 145–153の設計図を読み解くための装備にほかならなかった。

もっとも、リーマン自身はこの論文（英訳[\`[Wilk]\`](../references/bibliography.md#bib-wilk) pp. 4–5）で$\\psi_0(x)$を出発点にしたのではなく、オイラー積の対数$\\log\\zeta(s) = -\\sum_p \\log(1 - p^{-s}) = \\sum_p \\sum_{k=1}^\\infty \\frac{1}{k}p^{-ks}$を展開した係数$\\frac{1}{k}$から直接、重み付き計数関数$\\Pi_0(x) = \\sum'_{p^k \\le x}\\frac{1}{k}$を導入して$\\pi_0(x)$へ迫っている（$\\psi_0(x)$の各跳び$\\log p$を$\\log(p^k) = k\\log p$で割り直して$\\Pi_0(x)$と結ぶのは、対数微分を先に据えた現代から見た理解である）。原論文の記述と後世の現代的再構成を区別しながら、**本章**（<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->）では①原論文の記号対照表と対数積分の規約（§28.1）、②ヤコビのテータ変換による関数等式の第2証明（§28.2）、③$\\Pi_0(x)$と$\\pi_0(x)$の有限メビウス反転および$\\psi_0(x)$との積分翻訳補題（§28.3）までを扱い、原論文後半に対応する$\\Pi_0(x)$の明示公式の現代的証明とグラム級数$R(x)$および原論文の総括を次章<!--ch:riemann-prime-formula-->[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->で完成させる。あわせて§28.2の「テータ核による正則化メリン積分と反転対称性」という着想が、後の第IX部（<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->）の指標付きテータ反転、第XI部（<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->）の格子テータ級数、さらには第XIII部〜第XV部（とくに第XIV部<!--ch:theta-kernels-seesaw..theta-lifts-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）の連鎖テータリフトへと引き継がれる見取り図も押さえよう。

---

<a id="sec-28-1"></a>
## §28.1 原論文の記号と現代記号の完全対照表

::: prereq
### 完備化関数$\\xi(s)$とハンケル表示 | <!--ref:continuation#thm-13-1|第{n}章 §{n}.2 定理 {n}.1-->[第13章 §13.2 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->・<!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->
$\\zeta(s)$の全平面有理型接続、$\\xi(s)$の定義と$\\Xi(t) = \\xi(\\frac{1}{2} + it)$。
### 素数計数関数とチェビシェフ関数 | <!--ref:preface#def-1-1|{label} §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-preface.md#def-1-1)<!--/ref-->・<!--ref:prime-map#def-3-1|第{n}章 §{n}.1 定義 {n}.1-->[第3章 §3.1 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->
素数計数関数$\\pi(x)$およびチェビシェフ関数$\\vartheta(x),\\ \\psi(x)$の定義（中点規約の$\\pi_0(x),\\ \\Pi_0(x)$は本節で定義する）。
:::

1859年のリーマン原論文を読み始める際に最大の障壁となるのは、**当時の記号法が現代の記号法と大きく食い違っている**点である。とくにリーマンはチェビシェフの意味の$\\psi(x)$ではなくテータ和を$\\psi(x)$と書き<!--mn:mn-28-1-->、逆に素数冪の階段関数$\\Pi_0(x)$を$f(x)$、$\\pi_0(x)$を$F(x)$、そして完備化関数$\\Xi(t)$を$\\xi(t)$と呼んでいた。

::: margin mn-28-1 | 記号の食い違いに注意 | テータ和を$\\psi(x)$と書き
本書では現代の標準記法に合わせ、$\\xi(s)$を複素変数$s$の整関数に割り当て、リーマンの複素変数関数（$s = \\frac{1}{2} + it$で定義され、実軸$t \\in \\mathbb{R}$上で実数値をとる整関数）を$\\Xi(t) := \\xi(\\frac{1}{2} + it)$と書き分けているため、原論文を直接開くときには「リーマンの$\\xi(t)$は現代の$\\Xi(t)$（$t$は複素変数）」「リーマンの$\\psi(x)$は現代の$\\frac{1}{2}(\\theta(x) - 1)$」という読み替えが必須になります。
:::

ここで本節の基準として、実数$x > 0$に対する右連続な素数冪重み和$\\Pi(x)$と、跳び点で左右極限の平均をとる中点規約の階段関数$\\pi_0(x),\\ \\Pi_0(x)$を明示的に定義しておく：

$$
\\begin{aligned}
\\Pi(x)
&:= \\sum_{p^k \\le x} \\frac{1}{k}
= \\sum_{2 \\le n \\le x} \\frac{\\Lambda(n)}{\\log n}, \\\\
\\pi_0(x)
&:= \\frac{1}{2}\\bigl(\\pi(x+) + \\pi(x-)\\bigr)
= \\sum_{p \\le x}{}' 1, \\\\
\\Pi_0(x)
&:= \\frac{1}{2}\\bigl(\\Pi(x+) + \\Pi(x-)\\bigr) \\\\
&= \\sum_{p^k \\le x}{}' \\frac{1}{k}
= \\sum_{2 \\le n \\le x}{}' \\frac{\\Lambda(n)}{\\log n}
\\end{aligned}
$$

（プライム付きの和$\\sum'$は、$\\pi_0(x)$では$p = x$、$\\Pi_0(x)$では$p^k = x$または$n = x$のように、それぞれの和の添字がちょうど$x$に一致した項だけに重み$\\frac{1}{2}$を掛ける規約である。たとえば後の<!--ref:riemann-1859#sec-28-3|§{n}.3-->[§28.3](#sec-28-3)<!--/ref-->で検算する$x = 8 = 2^3$では、$\\Pi_0(8)$の$2^3 = 8$の項$\\frac{1}{3}$だけが半分になって$\\frac{1}{6}$となる一方、$\\pi_0(8)$では$p = 8$となる項がないため最後の素数$7$も丸々$1$と数える。なお$0 < x < 2$ではいずれも空和$= 0$である）。原論文の記述（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859), [\`[Wilk]\`](../references/bibliography.md#bib-wilk), [\`[Edw74]\`](../references/bibliography.md#bib-edw74)）と本書の現代記号を次の完全対照表に整理しておこう。

<a id="table-28-1"></a>
| 概念・対象 | リーマン原論文（1859）の記法 | 本書・現代の標準記法 | 関係・補足 |
| --- | --- | --- | --- |
| 階乗の連続補間 | $\\Pi(s)$ | $\\Gamma(s + 1)$ | ガウスのパイ関数$\\Pi(s) = s\\,\\Gamma(s)$ |
| ヤコビ型テータ和 | $\\psi(x) = \\sum_{n=1}^{\\infty} e^{-n^2 \\pi x}$ | $\\frac{1}{2}\\bigl(\\theta(x) - 1\\bigr)$ | $\\theta(x) = \\sum_{n\\in\\mathbb{Z}} e^{-\\pi n^2 x} = 1 + 2\\psi_{\\mathrm{R}}(x)$ |
| 臨界線基準の整関数 | $\\xi(t)$（複素変数$t$、$s = \\frac{1}{2} + ti$） | $\\Xi(t) = \\xi(\\frac{1}{2} + it)$ | 現代では$\\xi(s) = \\frac{1}{2}s(s-1)\\pi^{-s/2}\\Gamma(\\frac{s}{2})\\zeta(s)$ |
| 素数個数階段（中点） | $F(x)$ | $\\pi_0(x) = \\sum'_{p \\le x} 1$ | 素数$p$で$+1$（跳び点では$\\frac{1}{2}$） |
| 素数冪重み和（中点） | $f(x) = \\sum \\frac{1}{m} F(x^{1/m})$ | $\\Pi_0(x) = \\sum'_{p^k \\le x} \\frac{1}{k}$ | リーマンが明示公式の主役に選んだ関数 |
| 対数積分 | $\\operatorname{Li}(x) = \\int_0^x \\frac{dt}{\\log t}$（主値） | $\\operatorname{li}(x) = \\mathrm{p.v.}\\int_0^x \\frac{dt}{\\log t}$ | 原論文の$\\operatorname{Li}$は実主値$\\operatorname{li}$と対応。本書の$\\operatorname{Li}(x) = \\int_2^x \\frac{dt}{\\log t}$はオフセット$-\\operatorname{li}(2)$付き |
| 非自明零点の座標 | $\\alpha$（$\\xi(\\alpha) = 0$の複素根） | $\\rho = \\beta + i\\gamma = \\frac{1}{2} + i\\alpha$ | 一般に複素数で$\\alpha = \\gamma + i(\\frac{1}{2} - \\beta)$。$\\alpha = \\gamma$となるのは臨界線$\\beta = \\frac{1}{2}$上のみ |

ここで本章と次章<!--ch:riemann-prime-formula-->[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->をまたぐ対数積分記号の約束を$3$つに分けて明確にしておきたい。第$1$は、本書が<!--ref:prime-map#def-3-1|第{n}章 定義 {n}.1-->[第3章 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->以来用いている特異点なしのオフセット付き実定積分$\\operatorname{Li}(x) := \\int_2^x \\frac{dt}{\\log t}$（$x \\ge 2$）である。第$2$は、原論文が$\\operatorname{Li}(x)$と記している$t = 1$の単純極を対称にくり抜いた**コーシーの主値**$\\operatorname{li}(x) := \\lim_{\\varepsilon \\to 0+}\\bigl(\\int_0^{1 - \\varepsilon}\\frac{dt}{\\log t} + \\int_{1 + \\varepsilon}^x \\frac{dt}{\\log t}\\bigr)$（$x > 1$；$x \\ge 2$では$\\operatorname{li}(x) = \\operatorname{Li}(x) + \\operatorname{li}(2)$）である。第$3$は、複素零点$\\rho = \\beta + i\\gamma$（$\\gamma \\ne 0$）に対する原論文の$\\operatorname{Li}(x^\\rho)$である。単に$0$から$x^\\rho$への複素積分と書くと置換$w = \\log t$の原点$w = 0$が留数$1$の極であるため経路の上回り・下回りで$2\\pi i$だけ枝がずれる。次章<!--ref:riemann-prime-formula#sec-29-1|第{n}章 §{n}.1-->[第29章 §29.1](./ch29-riemann-explicit-formula-and-gram-series.md#sec-29-1)<!--/ref-->では、極$w = 0$を通らない水平半直線$(-\\infty + i\\gamma\\log x, \\rho\\log x]$に沿う複素指数積分として枝を一意に固定する。

原論文（全集第2版pp. 145–153）の論理構造は、大きく分けて次の4つの段落群から成る（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859), [\`[Wilk]\`](../references/bibliography.md#bib-wilk), [\`[Edw74]\`](../references/bibliography.md#bib-edw74)）：

1. **解析接続と第1証明・第2証明**
   まずハンケル路を用いて$\\zeta(s)$を全平面に接続し（<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->・<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->）、続いてすぐにヤコビのテータ変換を用いた**関数等式の第2証明**と$\\xi(s)$の対称表示を提示する（次節<!--ref:riemann-1859#sec-28-2|§{n}.2-->[§28.2](#sec-28-2)<!--/ref-->）。
2. **$\\xi(t)$の零点個数と対数和展開の提唱**
   実数根に限らず、複素根$\\alpha$のうち実部$\\operatorname{Re}(\\alpha)$が$0$と$T$の間にあるもの（$\\rho = \\frac{1}{2} + i\\alpha$では虚部$\\operatorname{Im}(\\rho) = \\gamma$がこの範囲にある非自明零点に対応）の個数がおよそ$\\frac{T}{2\\pi}\\log\\frac{T}{2\\pi} - \\frac{T}{2\\pi}$であることを述べ、「すべての根$\\alpha$が実数であることは非常に確からしい（*sehr wahrscheinlich*）が、いくつかの試みの後では厳密な証明をひとまず差し置いた」と記した。さらに原文では、対をなす根$\\pm\\alpha$のうち一方（たとえば$\\operatorname{Re}(\\alpha) > 0$を満たす根）を重複度込みでわたる対数の和$\\log\\xi(t) = \\log\\xi(0) + \\sum_{\\alpha}\\log(1 - t^2/\\alpha^2)$（積の形では$\\xi(t) = \\xi(0)\\prod_{\\alpha}(1 - t^2/\\alpha^2)$に対応する形）を書いた。なおこの対数の和は、零点$\\pm\\alpha$を避ける領域で原点$t = 0$付近から各因子の対数分枝を整合させて読む必要がある。現代の厳密な表現では、収束因子$e^{s/\\rho}$を添えた標準積$\\xi(s) = e^{A + Bs}\\prod_{\\rho}(1 - s/\\rho)e^{s/\\rho}$として確立する（<!--ch:hadamard-product..zeros-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)〜[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）。
3. **$\\log\\zeta(s)$と$\\Pi_0(x)$の関係、フーリエ反転、および部分積分**
   オイラー積の対数から$\\frac{\\log\\zeta(s)}{s} = \\int_1^\\infty \\Pi_0(x)x^{-s - 1}\\,dx$を導き、フーリエ／メリン反転により$\\Pi_0(x)$の複素積分表示を書き下した。しかし原論文では、$\\log\\zeta(s)$を$\\log\\xi(t)$やガンマ因子に分解してそのまま項別に積分しようとすると個別の積分が発散することをリーマン自身が指摘し、**部分積分**を施して$\\frac{d}{ds}\\log\\zeta(s)$を含む収束積分へ変形する手順を採っている。
4. **$\\Pi_0(x)$の明示公式とメビウス反転による近似**
   原論文は部分積分後の式に零点展開を代入して$\\Pi_0(x)$の明示公式を書き下し、さらにメビウス反転を項別に施して$\\pi_0(x)$の表示・近似式を導いたのち、素数密度における$-\\frac{1}{2}x^{-1/2}$の負の補正（経験的に$\\pi(x) < \\operatorname{li}(x)$となりやすい理由）や零点由来の周期項が生む素数の粗密についての観察を述べて締めくくる。本書ではまず有限和メビウス反転による$\\Pi_0(x)$と$\\pi_0(x)$の厳密な変換を<!--ref:riemann-1859#sec-28-3|§{n}.3-->[§28.3](#sec-28-3)<!--/ref-->で固め、続く<!--ch:riemann-prime-formula-->[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->の<!--ref:riemann-prime-formula#sec-29-1|§{n}.1-->[§29.1](./ch29-riemann-explicit-formula-and-gram-series.md#sec-29-1)<!--/ref-->〜<!--ref:riemann-prime-formula#sec-29-3|§{n}.3-->[§29.3](./ch29-riemann-explicit-formula-and-gram-series.md#sec-29-3)<!--/ref-->で原論文の後半に対応する内容を現代的な別手順で厳密に再構成する。具体的には、複素指数積分と固定した$v$での重み付き階段和の準備（<!--ref:riemann-prime-formula#sec-29-1|§{n}.1-->[§29.1](./ch29-riemann-explicit-formula-and-gram-series.md#sec-29-1)<!--/ref-->）から$\\Pi_0(x)$の明示公式を証明し（<!--ref:riemann-prime-formula#sec-29-2|§{n}.2-->[§29.2](./ch29-riemann-explicit-formula-and-gram-series.md#sec-29-2)<!--/ref-->）、続いて本文では$R(x)$をグラム級数によって直接定義して収束性を示したうえで原論文全体を総括する（<!--ref:riemann-prime-formula#sec-29-3|§{n}.3-->[§29.3](./ch29-riemann-explicit-formula-and-gram-series.md#sec-29-3)<!--/ref-->）。なお、無限和メビウス反転$\\lim_{M \\to \\infty}\\sum_{m = 1}^M \\frac{\\mu(m)}{m}\\operatorname{li}(x^{1/m})$とグラム級数$R(x)$の同定は<!--ex:riemann-prime-formula#exr-29-1|第{n}章 問題 {n}.1-->[第29章 問題 29.1](../exercises/ex29.md#exr-29-1)<!--/ex-->で2つの級数仮定付きの命題として示し、その仮定自体は素数定理を経た<!--ex:zero-free-classical-wall#exr-31-1|第{n}章 問題 {n}.1-->[第31章 問題 31.1](../exercises/ex31.md#exr-31-1)<!--/ex-->で無条件に回収する。

---

<a id="sec-28-2"></a>
## §28.2 テータ変換による関数等式の第2証明（原論文前半）

::: prereq
### 項別積分交換とパラメータ正則性 | <!--ref:improper-integrals-fubini#cor-18-1|第{n}章 §{n}.3 系 {n}.1-->[第18章 §18.3 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->
絶対収束する級数・広義積分の順序交換と、整関数の正則性判定。
### ヤコビのテータ関数と反転公式 | <!--ref:poisson-theta#thm-21-3|第{n}章 §{n}.3 定理 {n}.3-->[第21章 §21.3 定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref-->
$\\theta(1/x) = \\sqrt{x}\\,\\theta(x)$（$x > 0$）と$x \\ge 1$での指数急減衰評価$\\theta(x) - 1 < 3e^{-\\pi x}$。
### $\\Gamma$積分表示と一致の定理 | <!--ref:gamma-function#lem-12-1|第{n}章 §{n}.1 補題 {n}.1-->[第12章 §12.1 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->
$\\operatorname{Re}(w) > 0$での$\\Gamma(w) = \\int_0^\\infty e^{-t}t^{w - 1}\\,dt$と一意延長。
:::

リーマンが第1証明（ハンケル路の留数和）の直後にあえて書き加えた**第2証明**は、数学史上で最も美しい計算の一つである。$\\operatorname{Re}(s) > 1$において、<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->の$\\Gamma(s)\\zeta(s) = \\int_0^\\infty \\frac{x^{s - 1}}{e^x - 1}\\,dx$が$\\frac{1}{e^x - 1} = \\sum_{n=1}^{\\infty} e^{-nx}$と等比展開されたように、今度は各$n \\ge 1$に対する$\\pi^{-s/2}\\Gamma(\\frac{s}{2})n^{-s}$のメリン積分を足し合わせると、被積分関数には<!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref-->で学んだ**ヤコビのテータ関数**（全整数にわたるテータ和）$\\theta(x) = \\sum_{n\\in\\mathbb{Z}} e^{-\\pi n^2 x} = 1 + 2\\sum_{n=1}^\\infty e^{-\\pi n^2 x}$から$n = 0$の定数項$1$を引いた半分$\\psi_{\\mathrm{R}}(x) = \\frac{1}{2}(\\theta(x) - 1) = \\sum_{n=1}^\\infty e^{-\\pi n^2 x}$が現れる。もしテータ和$\\theta(x)$から定数項$1$を引かずに残せば$\\operatorname{Re}(s) > 1$での積分は$x \\to \\infty$で発散するが、定数項$1$を引いたからこそ、$\\operatorname{Re}(s) > 1$のもとで広義積分の特異端点$x = 0$を除いた区間$0 < x \\le 1$にテータ反転$\\theta(1/x) = \\sqrt{x}\\,\\theta(x)$を当てて$x \\mapsto 1/x$で$[1, \\infty)$へ折り返したとき、残余$\\frac{1}{2\\sqrt{x}} - \\frac{1}{2}$の$(0, 1]$上の広義積分が極項$\\frac{1}{s(s - 1)}$を生み出す。さらに同定理(3)の指数減衰評価$0 < \\theta(x) - 1 < 3e^{-\\pi x}$（$x \\ge 1$）のおかげで折り返し後の$[1, \\infty)$上の積分は全複素平面で収束し、解析接続によって対称表示と関数等式$\\xi(s) = \\xi(1 - s)$が誕生する。

<a id="thm-28-1"></a>
> **定理 28.1（リーマン原論文の第2証明：テータ変換による$\\xi(s)$の対称積分表示）**
>
> 1. **メリン変換とテータ関数の結合（$\\operatorname{Re}(s) > 1$）**
>    $\\operatorname{Re}(s) > 1$を満たすすべての複素数$s$に対して、$\\theta(x) = \\sum_{n\\in\\mathbb{Z}} e^{-\\pi n^2 x}$を用いた広義積分は絶対収束し、
>
>    $$
>    \\pi^{-s / 2}\\Gamma\\!\\left(\\frac{s}{2}\\right)\\zeta(s)
>    = \\frac{1}{2}\\int_0^\\infty \\bigl(\\theta(x) - 1\\bigr)x^{s / 2 - 1}\\,dx
>    $$
>
>    が成り立つ。
> 2. **全平面における整関数対称表示（関数等式の第2証明）**
>    右辺を$(0, 1]$と$[1, \\infty)$に分割し、$0 < x \\le 1$上でヤコビのテータ変換公式$\\theta(x) = x^{-1/2}\\theta(1/x)$を適用して$x \\mapsto 1/x$と折り返すことで、$\\operatorname{Re}(s) > 1$上でまず
>
>    $$
>    \\begin{aligned}
>    \\pi^{-s / 2}\\Gamma\\!\\left(\\frac{s}{2}\\right)\\zeta(s)
>    &= \\frac{1}{s(s - 1)} \\\\
>    &\\quad + \\frac{1}{2}\\int_1^\\infty \\bigl(\\theta(x) - 1\\bigr)\\bigl(x^{s / 2} + x^{(1 - s) / 2}\\bigr)\\frac{dx}{x}
>    \\end{aligned}
>    $$
>
>    が得られる。さらに右辺に$\\frac{1}{2}s(s - 1) = -\\frac{1}{2}s(1 - s)$を掛けた式
>
>    $$
>    \\begin{aligned}
>    \\xi(s)
>    &= \\frac{1}{2} \\\\
>    &\\quad - \\frac{s(1 - s)}{4}\\int_1^\\infty \\bigl(\\theta(x) - 1\\bigr)\\bigl(x^{s / 2} + x^{(1 - s) / 2}\\bigr)\\frac{dx}{x}
>    \\end{aligned}
>    $$
>
>    の右辺の積分は**すべての$s \\in \\mathbb{C}$に対して絶対かつ広義一様収束**し、係数を含めた右辺全体が整関数を定めるため、一致の定理によりこの対称表示が全平面$\\mathbb{C}$上で成立し、とくに$\\xi(s) = \\xi(1 - s)$および$\\xi(0) = \\xi(1) = \\frac{1}{2}$が直ちに従う。

**証明.** **(1)** $\\operatorname{Re}(s) = \\sigma > 1$を固定し、各自然数$n \\in \\mathbb{N}$に対して<!--ref:gamma-function#lem-12-1|第{n}章 補題 {n}.1-->[第12章 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->（$\\operatorname{Re}(s/2) > \\frac{1}{2} > 0$）で$t = \\pi n^2 x$（$dt = \\pi n^2\\,dx$）と変数変換すると、

$$
\\begin{aligned}
\\int_0^\\infty e^{-\\pi n^2 x}\\,x^{s / 2 - 1}\\,dx
&= (\\pi n^2)^{-s / 2}\\int_0^\\infty e^{-t}t^{s / 2 - 1}\\,dt \\\\
&= \\pi^{-s / 2}\\Gamma\\!\\left(\\frac{s}{2}\\right)n^{-s}.
\\end{aligned}
$$

同じ計算を絶対値に施せば$\\int_0^\\infty \\lvert e^{-\\pi n^2 x}x^{s/2 - 1}\\rvert\\,dx = \\pi^{-\\sigma/2}\\Gamma(\\sigma/2)n^{-\\sigma}$であり、$\\sigma > 1$ゆえ$\\sum_{n=1}^\\infty n^{-\\sigma} = \\zeta(\\sigma) < \\infty$となるため、

$$
\\begin{aligned}
\\sum_{n = 1}^{\\infty} \\int_0^\\infty \\left\\lvert e^{-\\pi n^2 x}x^{s / 2 - 1}\\right\\rvert\\,dx
&= \\pi^{-\\sigma / 2}\\Gamma\\!\\left(\\frac{\\sigma}{2}\\right)\\zeta(\\sigma) \\\\
&< \\infty
\\end{aligned}
$$

が成り立つ。さらに各$n \\ge 1$の被積分関数$u_n(x) := e^{-\\pi n^2 x}x^{s/2 - 1}$は$(0, \\infty)$上で連続であり、任意の有界閉区間$[a, b] \\subset (0, \\infty)$上では$x \\ge a > 0$ゆえ

$$
\\sup_{x \\in [a, b]} \\lvert u_n(x)\\rvert
\\le \\max\\!\\left(a^{\\sigma / 2 - 1},\\, b^{\\sigma / 2 - 1}\\right)e^{-\\pi n^2 a}
$$

かつ$\\sum_{n=1}^\\infty e^{-\\pi n^2 a} \\le \\sum_{n=1}^\\infty e^{-\\pi n a} < \\infty$であるから、級数$\\sum_{n=1}^\\infty u_n(x)$は$(0, \\infty)$上の任意の有界閉区間$[a, b]$で一様収束する（局所一様収束）。したがって項別積分交換定理（<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->）により無限和と広義積分を交換でき、$\\sum_{n=1}^\\infty e^{-\\pi n^2 x} = \\frac{1}{2}(\\theta(x) - 1)$より

$$
\\begin{aligned}
\\pi^{-s / 2}\\Gamma\\!\\left(\\frac{s}{2}\\right)\\zeta(s)
&= \\int_0^\\infty \\left(\\sum_{n = 1}^{\\infty} e^{-\\pi n^2 x}\\right)x^{s / 2 - 1}\\,dx \\\\
&= \\frac{1}{2}\\int_0^\\infty \\bigl(\\theta(x) - 1\\bigr)x^{s / 2 - 1}\\,dx
\\end{aligned}
$$

を得る。

**(2)** 引き続き$\\operatorname{Re}(s) > 1$のもとで、右辺の積分を$x = 1$で$\\int_0^1 + \\int_1^\\infty$に分割する（$x \\in [1, \\infty)$上では<!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (3)より$0 < \\theta(x) - 1 < 3e^{-\\pi x}$ゆえ明らかに絶対収束し、$x \\in (0, 1]$上も(1)との差として収束する）。まず区間$(0, 1]$において、<!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (2)（$\\theta(x) = x^{-1/2}\\theta(1/x)$）を代入して分解すると、

$$
\\frac{1}{2}\\bigl(\\theta(x) - 1\\bigr)
= \\frac{1}{2\\sqrt{x}}\\bigl(\\theta(1/x) - 1\\bigr) + \\frac{1}{2\\sqrt{x}} - \\frac{1}{2}
$$

となる。ここで極項に対応する初等積分を$\\operatorname{Re}(s) > 1$で直接計算しよう<!--mn:mn-28-2-->。

::: margin mn-28-2 | 発散を引いて正則化する技術 | ここで極項に対応する初等積分を
$x \\to 0+$で$\\theta(x) \\sim x^{-1/2}$と発散する主要部と、引いてある定数$1$との差$(\\frac{1}{2\\sqrt{x}} - \\frac{1}{2})$だけを$(0, 1]$上で切り出して陽に積分$\\frac{1}{s - 1} - \\frac{1}{s}$として取り出し、残りを$\\theta(1/x) - 1$として指数減衰の区間$[1, \\infty)$へ押し込む。この操作は「発散するメリン積分の正則化」の原型であり、後の保型形式論やテータ対応の諸手法にも共通する構造です。
:::

$\\operatorname{Re}(s) > 1$では$\\lim_{a \\to 0+} a^{(s - 1)/2} = 0$および$\\lim_{a \\to 0+} a^{s/2} = 0$が成り立つから、

$$
\\begin{aligned}
\\int_0^1 \\left(\\frac{1}{2\\sqrt{x}} - \\frac{1}{2}\\right)x^{s / 2 - 1}\\,dx
&= \\frac{1}{2}\\int_0^1 \\left(x^{(s - 1)/2 - 1} - x^{s / 2 - 1}\\right)dx \\\\
&= \\frac{1}{s - 1} - \\frac{1}{s} \\\\
&= \\frac{1}{s(s - 1)}
\\end{aligned}
$$

となる。一方、残る積分$\\frac{1}{2}\\int_0^1 (\\theta(1/x) - 1)x^{(s - 1)/2 - 1}\\,dx$において$y = 1/x$（$\\frac{dx}{x} = -\\frac{dy}{y}$）と置換すると、区間$(0, 1]$は$[1, \\infty)$に写って

$$
\\begin{aligned}
&\\frac{1}{2}\\int_0^1 \\bigl(\\theta(1/x) - 1\\bigr)x^{(s - 1)/2}\\frac{dx}{x} \\\\
&\\quad = \\frac{1}{2}\\int_1^\\infty \\bigl(\\theta(y) - 1\\bigr)y^{(1 - s)/2}\\frac{dy}{y}
\\end{aligned}
$$

となる。以上を区間$[1, \\infty)$の元の積分と合算すれば、$\\operatorname{Re}(s) > 1$上で

$$
\\begin{aligned}
\\pi^{-s / 2}\\Gamma\\!\\left(\\frac{s}{2}\\right)\\zeta(s)
&= \\frac{1}{s(s - 1)} \\\\
&\\quad + \\frac{1}{2}\\int_1^\\infty \\bigl(\\theta(x) - 1\\bigr)\\bigl(x^{s / 2} + x^{(1 - s) / 2}\\bigr)\\frac{dx}{x}
\\end{aligned}
$$

が証明された。両辺に$\\frac{1}{2}s(s - 1) = -\\frac{1}{2}s(1 - s)$を掛ければ、左辺は<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->の$\\xi(s)$そのものであり、右辺は$\\frac{1}{2} - \\frac{s(1 - s)}{4}\\int_1^\\infty (\\theta(x) - 1)(x^{s/2} + x^{(1 - s)/2})\\frac{dx}{x}$となる。

最後に、任意のコンパクト集合$K \\subset \\mathbb{C}$をとると、$R := \\max_{s \\in K}\\max(\\lvert s\\rvert, \\lvert 1 - s\\rvert) < \\infty$に対して$x \\ge 1$上で$\\lvert x^{s/2} + x^{(1 - s)/2}\\rvert \\le 2x^{R/2}$であり、<!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (3)より$0 < \\theta(x) - 1 < 3e^{-\\pi x}$ゆえ$\\int_1^\\infty 6e^{-\\pi x}x^{R/2 - 1}\\,dx < \\infty$である。したがって<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->により右辺の積分は**全複素平面$\\mathbb{C}$上の整関数**を定義し、定数項$\\frac{1}{2}$および係数$-\\frac{s(1 - s)}{4}$を含めた右辺の式全体もまた$\\mathbb{C}$上の整関数となる。この式全体が$\\operatorname{Re}(s) > 1$で整関数$\\xi(s)$と一致するため、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）によって$\\mathbb{C}$全域で等号が成り立つ。さらに$s$と$1 - s$を入れ替えても$s(1 - s)$と$x^{s/2} + x^{(1 - s)/2}$が不変であるため、$\\xi(s) = \\xi(1 - s)$が直ちに従う（また$s = 0$または$s = 1$を代入すれば$s(1 - s) = 0$より$\\xi(0) = \\xi(1) = \\frac{1}{2}$も同時に確かめられる）。$\\blacksquare$

::: tip ここを覚えておこう（後の章への伏線：テータ核の変換と第IX部・第XI部・第XIV部への展望）
<!--ref:riemann-1859#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref-->のからくりをもう一度眺めてみてください。

- **空間側の関数**
  1次元格子$\\mathbb{Z}$上のガウス和$\\theta(x) = \\sum_{n\\in\\mathbb{Z}} e^{-\\pi n^2 x}$は$\\theta(1/x) = \\sqrt{x}\\,\\theta(x)$という反転対称性を持ちます。
- **メリン積分による変換**
  この$\\theta(x)$から定数項$1$を引いたテータ和$\\frac{1}{2}\\bigl(\\theta(x) - 1\\bigr)$をメリン積分し、$(0, 1]$でのテータ反転から$s = 0, 1$の極項$\\frac{1}{s(s - 1)}$を取り出したうえで$\\frac{1}{2}s(s - 1)$を掛けると完備化関数$\\xi(s)$が現れ、テータ反転の対称性がそのまま$\\xi(s) = \\xi(1 - s)$へ翻訳されました。

このテータ反転の原理は、第IX部の<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->で指標付きテータ反転とディリクレ$L$関数の関数等式を生み、さらに第XI部の<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->で多次元ポアソン和公式による格子テータ級数の変換法則へと一般化されます。そして第XIV部の<!--ch:theta-kernels-seesaw..theta-lifts-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->では、2026年11月20日に公表されたレヴェント・アルポゲらの概説ノート[\`[Alp26]\`](../references/bibliography.md#bib-alp26)と、11月25日に公開された**ルーク・サーナウ**（Luke Sernau）の短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)が柱に据える**連鎖テータリフト**（chained theta lifts）へと発展します。もちろん後半の証明はテータ変換だけで閉じるわけではなく、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)等で示された外部の評価も出典と仮定を明示して証明なしで併用しますが、テータ核の変換と対称性から数論的情報を引き出すという着想の遠い出発点として、1859年のリーマンのこの第2証明を心に留めておきましょう。
:::

---

<a id="sec-28-3"></a>
## §28.3 重み付き素数階段$\\Pi_0(x)$のメビウス反転と$\\psi_0(x)$による積分表示

::: prereq
### メビウス関数と基本反転恒等式 | <!--ref:arithmetic-abel#prop-2-1|第{n}章 §{n}.2 命題 {n}.1-->[第2章 §2.2 命題 2.1](./ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref-->
乗法畳み込みの逆転公式$\\sum_{d \\mid n} \\mu(d) = [n = 1]$。
### フォン・マンゴルト関数とチェビシェフ階段 | <!--ref:prime-map#def-3-1|第{n}章 §{n}.1 定義 {n}.1-->[第3章 §3.1 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->
$\\Lambda(n)$および$\\psi(x)$の定義。
### 中点正規化階段関数の規約 | <!--ref:riemann-1859#sec-28-1|§{n}.1-->[§28.1](#sec-28-1)<!--/ref-->
$\\pi_0(x),\\ \\Pi_0(x),\\ \\psi_0(x)$における跳び点の重み$\\frac{1}{2}$。
:::

原論文の後半で、リーマンはいよいよ素数の個数（ただし$x$自身が素数のときはその端点の寄与を半分にする中点規約の$\\pi_0(x)$）を表す明示公式へ踏み込む。冒頭と前章のコラムでも触れた通り、リーマン自身は$\\log\\zeta(s)$の展開から直接現れる**素数冪に重み$1/k$を付けた関数**$\\Pi_0(x) = \\sum'_{p^k \\le x} \\frac{1}{k}$を経由して$\\pi_0(x)$を復元しており、前章の$\\psi_0(x)$の跳びを$\\log(p^k) = k\\log p$で割り直して$\\Pi_0(x)$へ移るのは現代からの橋渡しである。まず本章を締めくくる準備として、有限和のメビウス反転と部分積分によって前章の$\\psi_0(x)$の理論とリーマンの$\\Pi_0(x)$・$\\pi_0(x)$を正確に結び付けよう。

<a id="lem-28-1"></a>
> **補題 28.1（$\\Pi_0(x)$と$\\pi_0(x)$の有限和メビウス反転、および$\\psi_0(x)$との積分変換）**
> すべての実数$x > 1$に対して次が成り立つ：
>
> 1. **有限和のメビウス反転**
>
>    $$
>    \\begin{aligned}
>    \\Pi_0(x) &= \\sum_{m = 1}^{\\lfloor\\log_2 x\\rfloor} \\frac{1}{m}\\,\\pi_0(x^{1/m}), \\\\
>    \\pi_0(x) &= \\sum_{m = 1}^{\\lfloor\\log_2 x\\rfloor} \\frac{\\mu(m)}{m}\\,\\Pi_0(x^{1/m})
>    \\end{aligned}
>    $$
>
>    （ただし$1 < x < 2$のときは$\\lfloor\\log_2 x\\rfloor = 0$であり、右辺はいずれも空和$= 0$として両辺一致する）。
> 2. **$\\psi_0(x)$から$\\Pi_0(x)$への厳密積分表示**
>
>    $$
>    \\Pi_0(x)
>    = \\frac{\\psi_0(x)}{\\log x} + \\int_2^x \\frac{\\psi_0(t)}{t(\\log t)^2}\\,dt.
>    $$

**証明.** **(1)** $1 < x < 2$のときは$\\lfloor\\log_2 x\\rfloor = 0$ゆえ右辺はいずれも空和$= 0$であり、定義より$\\Pi_0(x) = \\pi_0(x) = 0$と一致する。以下$x \\ge 2$とする。$p^m \\le x$となる素数$p \\ge 2$と整数$m \\ge 1$が存在すれば$2^m \\le p^m \\le x$、すなわち$m \\le \\log_2 x$ゆえ和は$m \\le \\lfloor\\log_2 x\\rfloor$で終わる有限和である。定義$\\pi_0(y) = \\sum'_{p \\le y} 1$（ただし$p = y$のとき$\\frac{1}{2}$）より、$p \\le x^{1/m} \\iff p^m \\le x$かつ$p = x^{1/m} \\iff p^m = x$であるから、

$$
\\begin{aligned}
\\sum_{m = 1}^{\\lfloor\\log_2 x\\rfloor} \\frac{1}{m}\\,\\pi_0(x^{1/m})
&= \\sum_{m = 1}^{\\lfloor\\log_2 x\\rfloor} \\sum_{p^m \\le x}{}' \\frac{1}{m} \\\\
&= \\Pi_0(x).
\\end{aligned}
$$

逆に第2式に上の第1式を代入して、整数組$(m, k)$を積$r := mk$でまとめると、

$$
\\begin{aligned}
&\\sum_{m = 1}^{\\lfloor\\log_2 x\\rfloor} \\frac{\\mu(m)}{m}\\,\\Pi_0(x^{1/m}) \\\\
&\\quad = \\sum_{r = 1}^{\\lfloor\\log_2 x\\rfloor} \\left(\\sum_{m \\mid r} \\mu(m)\\right)\\frac{1}{r}\\,\\pi_0(x^{1/r}).
\\end{aligned}
$$

ここで<!--ref:arithmetic-abel#prop-2-1|第{n}章 命題 {n}.1-->[第2章 命題 2.1](./ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref--> (2)より$\\sum_{m \\mid r} \\mu(m)$は$r = 1$のとき$1$、$r \\ge 2$のとき$0$であるから、$r = 1$の項$\\pi_0(x)$のみが残る（$x = p^{r_0}$の場合も、素数のべき乗の性質から$x^{1/m}$が素数冪になり得るのは$m \\mid r_0$のときに限るため、跳びの中点寄与もまったく同じ重み$\\sum_{m \\mid r_0}\\mu(m)$で$r_0 = 1$以外の寄与が消える）。

**(2)** まず$1 < x < 2$のときは、定義より$\\Pi_0(x) = \\psi_0(x) = 0$であり、区間$[x, 2]$上で$\\psi_0(t)$は$t \\in [x, 2)$で恒等的に$0$（端点$t = 2$でのみ$\\frac{1}{2}\\log 2$）ゆえ$\\int_2^x \\frac{\\psi_0(t)}{t(\\log t)^2}\\,dt = -\\int_x^2 \\frac{\\psi_0(t)}{t(\\log t)^2}\\,dt = 0$となって両辺とも$0$で成り立つ。

次に$x \\ge 2$とする。整数$n \\ge 2$に対して$\\Lambda(n)$は$n = p^k$で$\\log p = \\frac{1}{k}\\log(p^k)$、その他で$0$ゆえ、$\\frac{\\Lambda(n)}{\\log n} = \\frac{1}{k}$（$n = p^k$）、$0$（その他）であり、したがって$\\Pi_0(x) = \\sum'_{2 \\le n \\le x} \\frac{\\Lambda(n)}{\\log n}$である（ただし$x = n$なら重み$\\frac{1}{2}$）。各$n \\in [2, x]$に対して微積分の恒等式

$$
\\frac{1}{\\log n}
= \\frac{1}{\\log x} + \\int_n^x \\frac{dt}{t(\\log t)^2}
$$

が成り立つ（$n = x$では積分区間が$[x, x]$となって積分値が$0$で一致する）。中点重み$c_n(x) := 1\\ (n < x),\\ \\frac{1}{2}\\ (n = x)$を用いて両辺に$c_n(x)\\Lambda(n)$を掛け、$2 \\le n \\le x$で足し合わせる。このとき$\\sum_{2 \\le n \\le x} c_n(x)\\Lambda(n) = \\psi_0(x)$であり、さらに各$t \\in (2, x) \\setminus \\mathbb{N}$に対して$n \\le t \\implies n < x$（ゆえに$c_n(x) = 1$）であるから、

$$
\\begin{aligned}
\\sum_{2 \\le n \\le x} c_n(x)\\Lambda(n)\\mathbf{1}_{[n, x]}(t)
&= \\sum_{2 \\le n \\le t} \\Lambda(n) \\\\
&= \\psi_0(t)
\\end{aligned}
$$

が有限個の整数点$t \\in \\mathbb{N} \\cap [2, x]$を除いて成り立つ。有限個の点での値の変更はリーマン積分値を変えないため、

$$
\\begin{aligned}
\\Pi_0(x)
&= \\sum_{2 \\le n \\le x} c_n(x)\\frac{\\Lambda(n)}{\\log x} \\\\
&\\quad + \\int_2^x \\left(\\sum_{2 \\le n \\le x} c_n(x)\\Lambda(n)\\mathbf{1}_{[n, x]}(t)\\right)\\frac{dt}{t(\\log t)^2} \\\\
&= \\frac{\\psi_0(x)}{\\log x} + \\int_2^x \\frac{\\psi_0(t)}{t(\\log t)^2}\\,dt
\\end{aligned}
$$

が得られる。$\\blacksquare$

ここで$x = 8 = 2^3$を手で検算し、中点規約まで含めて<!--ref:riemann-1859#lem-28-1|補題 {n}.1-->[補題 28.1](#lem-28-1)<!--/ref--> (1)がどう噛み合うかを確かめておこう。$8$以下の素数は$2, 3, 5, 7$の$4$個（$8$は合成数ゆえ端点寄与はなく$\\pi_0(8) = 4$）、真の素数冪は$4 = 2^2$（重み$\\frac{1}{2}$）と端点$8 = 2^3$（重み$\\frac{1}{3}$に中点規約の$\\frac{1}{2}$が掛かって$\\frac{1}{6}$）であるから、$\\Pi_0(8) = 4 + \\frac{1}{2} + \\frac{1}{6} = \\frac{14}{3}$となる。一方、$\\lfloor\\log_2 8\\rfloor = 3$で有限メビウス反転をとると、$m = 2$では$8^{1/2} = \\sqrt{8} \\in (2, 3)$より$\\Pi_0(\\sqrt{8}) = 1$、$m = 3$では$8^{1/3} = 2$がちょうど素数の跳び点に乗るため$\\Pi_0(2) = \\frac{1}{2}$となり、

$$
\\sum_{m = 1}^{3} \\frac{\\mu(m)}{m}\\,\\Pi_0(8^{1/m})
= \\frac{14}{3} - \\frac{1}{2}\\cdot 1 - \\frac{1}{3}\\cdot\\frac{1}{2}
= \\frac{28 - 3 - 1}{6}
= 4
= \\pi_0(8)
$$

と、跳び点での重み$\\frac{1}{2}$まで寸分違わず$\\pi_0(8)$へ戻る。

ところが(2)の積分表示$\\Pi_0(x) = \\frac{\\psi_0(x)}{\\log x} + \\int_2^x \\frac{\\psi_0(t)}{t(\\log t)^2}\\,dt$へ前章の$\\psi_0(t)$の明示公式（<!--ref:explicit-formula#thm-27-1|第{n}章 定理 {n}.1-->[第27章 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->）をそのまま代入して項別積分しようとすると、素数冪を跨ぐ区間$[2, x]$では零点級数が一様収束しないうえ、下端$t = 2$に現れる無数の定数項をどう整理するかという障害が残る。そこで次章<!--ch:riemann-prime-formula-->[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->では、$\\frac{1}{\\log n} = \\int_0^\\infty n^{-v}\\,dv$によって最初からディリクレ級数を$v$だけ右へずらし、ペロン積分をそのまま$\\Pi_0(x)$の明示公式へと導こう。

---

<a id="sec-28-4"></a>
## §28.4 演習問題

---

<a id="col-28-01"></a>
::: info 章末余白コラム：自己双対点$x = 1$での微分――テータ反転から電卓なしで出る級数恒等式
<!--ref:riemann-1859#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref-->では、積分を$x = 1$で二つに割ってテータ反転$\\theta(x^{-1}) = x^{1/2}\\theta(x)$を使った。もし$x = 1$をそのまま代入すれば$\\theta(1) = \\theta(1)$という自明な等式しか出ない。ところが、両辺を$x > 0$で一度だけ微分してから$x = 1$を代入すると、思いがけない級数恒等式が立ち上がる。

実際、左辺の微分は$-x^{-2}\\theta'(x^{-1})$、右辺の微分は$\\frac{1}{2}x^{-1/2}\\theta(x) + x^{1/2}\\theta'(x)$であるから、$x = 1$を代入すれば$-\\theta'(1) = \\frac{1}{2}\\theta(1) + \\theta'(1)$、すなわち

$$
\\theta(1) + 4\\theta'(1) = 0
$$

を得る。ここで$\\theta(x) = 1 + 2\\sum_{n = 1}^\\infty e^{-\\pi n^2 x}$に対し、任意の$a > 0$をとると、$x \\ge a$上で各項の導関数は$\\lvert -2\\pi n^2 e^{-\\pi n^2 x}\\rvert \\le 2\\pi n^2 e^{-\\pi n^2 a}$を満たし、$u > 0$での$e^u > \\frac{u^2}{2}$から$2\\pi n^2 e^{-\\pi n^2 a} < \\frac{4}{\\pi a^2 n^2}$となって$\\sum_{n = 1}^\\infty 2\\pi n^2 e^{-\\pi n^2 a} < \\infty$と可和である。よって導関数の級数$\\sum_{n = 1}^\\infty (-2\\pi n^2)e^{-\\pi n^2 x}$は$[a, \\infty)$（とくに任意の有界閉区間$[a, b] \\subset (0, \\infty)$）上で一様収束するから（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->）、項別微分により$\\theta'(1) = -2\\pi\\sum_{n = 1}^\\infty n^2 e^{-\\pi n^2}$となる。これを上式に代入すれば、

$$
\\sum_{n = 1}^{\\infty} (4\\pi n^2 - 1)e^{-\\pi n^2} = \\frac{1}{2}
$$

（同じことだが、1次元格子$\\mathbb{Z}$上のガウス重みに対する2次モーメント比$\\dfrac{\\sum_{n\\in\\mathbb{Z}} n^2 e^{-\\pi n^2}}{\\sum_{n\\in\\mathbb{Z}} e^{-\\pi n^2}} = \\dfrac{1}{4\\pi}$）が厳密に成り立つ。驚くほど収束が速く、$e^\\pi \\approx 23.1407$（$e^{-\\pi} \\approx 0.043214$）と$4\\pi - 1 \\approx 11.5664$を使って最初の$n = 1$の1項だけを掛けても$(4\\pi - 1)e^{-\\pi} \\approx 0.49983$となり、すでに$\\frac{1}{2}$に小数第3位まで迫る。次の$n = 2$の項$(16\\pi - 1)e^{-4\\pi} \\approx 0.00017$を足せば、わずか2項で小数第9位まで$\\frac{1}{2}$に一致してしまう。
:::
`,$=`# 第<!--chnum:riemann-1859-->28<!--/chnum-->章 演習問題

<a id="exr-28-1"></a>
### 問題 28.1（証明・計算｜★★☆）
<!--ref:riemann-1859#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](../chapters/ch28-reading-riemann-1859.md#thm-28-1)<!--/ref--> (2)で得た全平面収束表示

$$
\\begin{aligned}
\\xi(s)
&= \\frac{1}{2} \\\\
&\\quad - \\frac{s(1 - s)}{4}\\int_1^\\infty \\bigl(\\theta(x) - 1\\bigr)\\bigl(x^{s / 2} + x^{(1 - s) / 2}\\bigr)\\frac{dx}{x}
\\end{aligned}
$$

に$s = \\frac{1}{2} + it$（$t \\in \\mathbb{R}$）を代入し、リーマンが定義した関数$\\Xi(t) := \\xi(\\frac{1}{2} + it)$の性質を調べよう。

1. $t \\in \\mathbb{R}$に対して積分表示を書き直し、

   $$
   \\begin{aligned}
   \\Xi(t)
   &= \\frac{1}{2} \\\\
   &\\quad - \\frac{1 + 4t^2}{8}\\int_1^\\infty \\bigl(\\theta(x) - 1\\bigr)x^{-3 / 4}\\cos\\!\\left(\\frac{t}{2}\\log x\\right)dx
   \\end{aligned}
   $$

   が成り立つことを示せ。
2. (1)の表示から直ちに$\\Xi(t) \\in \\mathbb{R}$（$t \\in \\mathbb{R}$）、$\\Xi(-t) = \\Xi(t)$（偶関数）、およびすべての非負整数$k \\in \\mathbb{Z}_{\\ge 0}$に対する奇数階導関数の消滅$\\xi^{(2k + 1)}(\\frac{1}{2}) = 0$が従うことを示せ。
3. <!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (3)の上界$\\theta(x) - 1 < \\frac{2001}{1000}e^{-\\pi x}$（$x \\ge 1$）を用いて積分を上から抑え、臨界点$s = \\frac{1}{2}$において$\\xi(\\frac{1}{2}) = \\Xi(0) > 0.49 > 0$（したがって$\\zeta(\\frac{1}{2}) < 0$と整合すること）を証明せよ。

::: details ヒント
1. $s(1 - s) = (\\frac{1}{2} + it)(\\frac{1}{2} - it) = \\frac{1}{4} + t^2 = \\frac{1 + 4t^2}{4}$、および$x^{s/2} + x^{(1 - s)/2} = x^{1/4}(e^{i\\frac{t}{2}\\log x} + e^{-i\\frac{t}{2}\\log x}) = 2x^{1/4}\\cos(\\frac{t}{2}\\log x)$となる。そこに$dx/x$を掛けると$x^{1/4}/x = x^{-3/4}$である。
2. $\\Xi(t)$が$t \\in \\mathbb{R}$で実数値偶関数なら、べき級数展開$\\Xi(t) = \\sum_{m=0}^\\infty \\frac{\\Xi^{(m)}(0)}{m!}t^m$で奇数の係数$\\Xi^{(2k + 1)}(0) = i^{2k + 1}\\xi^{(2k + 1)}(\\frac{1}{2})$は必ず$0$になる。
3. $x \\ge 1$上で$0 < x^{-3/4} \\le 1$ゆえ$\\int_1^\\infty (\\theta(x) - 1)x^{-3/4}\\,dx \\le \\frac{2001}{1000}\\int_1^\\infty e^{-\\pi x}\\,dx = \\frac{2001}{1000\\pi e^\\pi}$。$e^\\pi > 23,\\ \\pi > 3$を入れれば$\\frac{1}{8}$を掛けても$0.004$未満となる。
:::

::: details 解答
1. $s = \\frac{1}{2} + it$（$t \\in \\mathbb{R}$）のとき$1 - s = \\frac{1}{2} - it$であるから、

   $$
   \\begin{aligned}
   s(1 - s)
   &= \\left(\\frac{1}{2} + it\\right)\\left(\\frac{1}{2} - it\\right) \\\\
   &= \\frac{1}{4} + t^2 \\\\
   &= \\frac{1 + 4t^2}{4},
   \\end{aligned}
   $$

   また$x^{1/4 + it/2} + x^{1/4 - it/2} = 2x^{1/4}\\cos\\!\\left(\\frac{t}{2}\\log x\\right)$が成り立つ。したがって$x^{1/4}\\frac{dx}{x} = x^{-3/4}\\,dx$より、

   $$
   \\begin{aligned}
   \\Xi(t)
   &= \\frac{1}{2} - \\frac{1 + 4t^2}{16}\\int_1^\\infty \\bigl(\\theta(x) - 1\\bigr) \\\\
   &\\qquad \\cdot 2x^{1/4}\\cos\\!\\left(\\frac{t}{2}\\log x\\right)\\frac{dx}{x} \\\\
   &= \\frac{1}{2} - \\frac{1 + 4t^2}{8}\\int_1^\\infty \\bigl(\\theta(x) - 1\\bigr) \\\\
   &\\qquad \\cdot x^{-3 / 4}\\cos\\!\\left(\\frac{t}{2}\\log x\\right)dx
   \\end{aligned}
   $$

   を得る。

2. $x \\ge 1$かつ$t \\in \\mathbb{R}$で被積分関数$(\\theta(x) - 1)x^{-3/4}\\cos(\\frac{t}{2}\\log x)$はすべて実数かつ$t \\mapsto -t$で不変（$\\cos$が偶関数）であるから、$\\Xi(t)$は実数値の偶関数である。整関数$\\xi(s)$は$s = \\frac{1}{2}$のまわりでべき級数展開$\\xi(\\frac{1}{2} + z) = \\sum_{m=0}^\\infty \\frac{\\xi^{(m)}(\\frac{1}{2})}{m!}z^m$（全平面収束）を持ち、$z = it$に対して$\\Xi(t) = \\Xi(-t)$より奇数次の係数$\\frac{\\xi^{(2k + 1)}(\\frac{1}{2})}{(2k + 1)!}i^{2k + 1}$はすべて$0$、ゆえに$\\xi^{(2k + 1)}(\\frac{1}{2}) = 0$がすべての$k \\in \\mathbb{Z}_{\\ge 0}$で成り立つ。

3. (1)で$t = 0$とおくと、

   $$
   \\begin{aligned}
   \\xi\\!\\left(\\frac{1}{2}\\right)
   &= \\Xi(0) \\\\
   &= \\frac{1}{2} - \\frac{1}{8}\\int_1^\\infty \\bigl(\\theta(x) - 1\\bigr)x^{-3 / 4}\\,dx.
   \\end{aligned}
   $$

   $x \\ge 1$では$0 < x^{-3/4} \\le 1$、かつ<!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](../chapters/ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (3)より$0 < \\theta(x) - 1 < \\frac{2001}{1000}e^{-\\pi x}$であるから、

   $$
   \\begin{aligned}
   \\frac{1}{8}\\int_1^\\infty \\bigl(\\theta(x) - 1\\bigr)x^{-3 / 4}\\,dx
   &< \\frac{2001}{8000}\\int_1^\\infty e^{-\\pi x}\\,dx \\\\
   &= \\frac{2001}{8000\\,\\pi e^\\pi}.
   \\end{aligned}
   $$

   $\\pi > 3$かつ$e^\\pi > 23$より$8000\\,\\pi e^\\pi > 8000 \\cdot 69 = 552000$であるから、右辺$< \\frac{2001}{552000} < 0.004$となる。よって$\\xi(\\frac{1}{2}) > 0.5 - 0.004 = 0.496 > 0.49 > 0$が証明された（なお$\\xi(\\frac{1}{2}) = -\\frac{1}{8}\\pi^{-1/4}\\Gamma(\\frac{1}{4})\\zeta(\\frac{1}{2}) > 0$より<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (3)の$\\zeta(\\frac{1}{2}) < 0$と整合している）。$\\blacksquare$
:::

---

<a id="exr-28-2"></a>
### 問題 28.2（証明｜★★☆）
リーマンが1859年論文の後半で$\\Pi_0(x)$の明示公式を導き出した出発点である$\\operatorname{Re}(s) > 1$に対する関係式

$$
\\frac{\\log\\zeta(s)}{s}
= \\int_1^\\infty \\Pi_0(x)\\,x^{-s - 1}\\,dx
$$

を厳密に証明せよ（ただし$\\operatorname{Re}(s) > 1$ではオイラー積各因子の対数和$\\log\\zeta(s) := \\sum_{p \\in \\mathcal{P}} \\sum_{k=1}^\\infty \\frac{1}{k\\,p^{ks}}$が絶対収束正則関数として実軸$(1, \\infty)$の$\\log\\zeta(\\sigma)$と一致する）。

1. $\\operatorname{Re}(s) > 1$のとき、<!--ref:zeta-wall#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (3)（および一致の定理<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）より$\\log\\zeta(s) = \\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{\\log n}n^{-s}$が絶対収束することを確かめよ。
2. 各$n \\ge 2$と$\\operatorname{Re}(s) > 1$に対して$\\frac{n^{-s}}{s} = \\int_n^\\infty x^{-s - 1}\\,dx$が成り立つこと、および<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->（無限和と広義積分の順序交換）を適用できることをチェビシェフ型の自明上界$\\Pi_0(x) \\le x$を通さず直接$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{\\log n}\\int_n^\\infty x^{-\\operatorname{Re}(s) - 1}\\,dx < \\infty$から正当化し、求める積分表示を導け。
3. 変数変換$x = e^u$により$\\frac{\\log\\zeta(s)}{s} = \\int_0^\\infty \\Pi_0(e^u)e^{-su}\\,du$（片側ラプラス変換）になることを確かめよ。

::: details ヒント
1. $\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{(\\log n)n^\\sigma} \\le \\sum_{n=2}^\\infty n^{-\\sigma} < \\infty$（$\\sigma = \\operatorname{Re}(s) > 1$）。また$(1, \\infty)$上で$\\exp(\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{\\log n}n^{-s}) = \\zeta(s)$が実数$s > 1$で成り立つため、$\\operatorname{Re}(s) > 1$全体でも一致の定理によりその指数が$\\zeta(s)$（すなわち対数の標準分枝が定まる）。
2. $\\int_n^\\infty x^{-s - 1}\\,dx = [-\\frac{x^{-s}}{s}]_n^\\infty = \\frac{n^{-s}}{s}$（$\\operatorname{Re}(s) > 0$）。また$n \\ge 2$に対して$f_n(x) := \\frac{\\Lambda(n)}{\\log n}\\mathbf{1}_{[n, \\infty)}(x)x^{-s - 1}$とおくと、和$\\sum_{n=2}^\\infty f_n(x)$は各有限区間上で有限和になって右連続な階段関数$\\Pi(x)$に$x^{-s - 1}$を掛けたものに一致し、絶対積分和$\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{\\log n}\\int_n^\\infty x^{-\\sigma - 1}\\,dx = \\frac{1}{\\sigma}\\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{(\\log n)n^\\sigma} < \\infty$により<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->がそのまま使える。右連続な$\\Pi(x)$と中点規約$\\Pi_0(x)$の違いは可算孤立点（各有限区間では有限個）だけなので積分値に影響しない。
:::

::: details 解答
1. $L_1(s) := \\sum_{n=2}^\\infty \\frac{\\Lambda(n)}{\\log n}n^{-s}$を考える。各$n \\ge 2$で$\\frac{\\Lambda(n)}{\\log n} \\in [0, 1]$ゆえ、$\\operatorname{Re}(s) = \\sigma > 1$で絶対収束し、かつ<!--ref:zeta-wall#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-1)<!--/ref--> (3)より実軸$s > 1$上で$\\exp(L_1(s)) = \\zeta(s)$を満たす。$L_1(s)$は任意の$\\sigma_0 > 1$に対し半平面$\\operatorname{Re}(s) \\ge \\sigma_0$上で一様絶対収束して正則であるから、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）により$\\operatorname{Re}(s) > 1$全域で$\\exp(L_1(s)) = \\zeta(s)$が成り立つ（よって対数微分$L_1'(s) = \\zeta'(s)/\\zeta(s)$も含め$L_1(s) = \\log\\zeta(s)$の標準分枝を与える）。

2. $\\operatorname{Re}(s) = \\sigma > 1$を固定する。各整数$n \\ge 2$に対して$\\int_n^\\infty x^{-s - 1}\\,dx = \\lim_{B \\to \\infty}\\bigl[-\\frac{x^{-s}}{s}\\bigr]_n^B = \\frac{n^{-s}}{s}$である。さらに、各$n \\ge 2$に対する関数$f_n(x) := \\frac{\\Lambda(n)}{\\log n}\\mathbf{1}_{[n, \\infty)}(x)x^{-s - 1}$（$x \\in (1, \\infty)$上で$x = n$以外の連続かつ区分的連続）に対して

   $$
   \\begin{aligned}
   \\sum_{n = 2}^{\\infty} \\int_1^\\infty \\lvert f_n(x)\\rvert\\,dx
   &= \\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{\\log n}\\int_n^\\infty x^{-\\sigma - 1}\\,dx \\\\
   &= \\frac{1}{\\sigma}\\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{\\log n}\\,n^{-\\sigma} \\\\
   &< \\infty
   \\end{aligned}
   $$

   が成り立つ。また任意の有界閉区間$[a, b] \\subset (1, \\infty)$上では$n > b$の項が恒等的に$0$となるため、級数$\\sum_{n=2}^\\infty f_n(x)$は有限和として$[a, b]$上で一様収束し、その和$\\Pi(x)x^{-s - 1}$（ここで$\\Pi(x) = \\sum_{2 \\le n \\le x}\\frac{\\Lambda(n)}{\\log n}$は右連続な階段関数）は$\\mathrm{PC}_{\\mathrm{loc}}((1, \\infty))$に属する。よって無限和と広義積分の項別積分交換定理（<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](../chapters/ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->）が適用できる。さらに右連続な$\\Pi(x)$と中点規約$\\Pi_0(x)$が異なり得るのは各有限閉区間$[a, b] \\subset (1, \\infty)$内に有限個しかない整数点$x = n$のみであるため、すべての有界閉区間上のリーマン積分、ひいては広義積分値が一致する。ゆえに

   $$
   \\begin{aligned}
   \\frac{\\log\\zeta(s)}{s}
   &= \\sum_{n = 2}^{\\infty} \\frac{\\Lambda(n)}{\\log n}\\int_n^\\infty x^{-s - 1}\\,dx \\\\
   &= \\int_1^\\infty \\left(\\sum_{2 \\le n \\le x} \\frac{\\Lambda(n)}{\\log n}\\right)x^{-s - 1}\\,dx \\\\
   &= \\int_1^\\infty \\Pi(x)\\,x^{-s - 1}\\,dx \\\\
   &= \\int_1^\\infty \\Pi_0(x)\\,x^{-s - 1}\\,dx
   \\end{aligned}
   $$

   が完全に証明された。

3. 変数変換$x = e^u$（$u = \\log x \\in [0, \\infty),\\ dx = e^u\\,du$）を行うと、$x^{-s - 1}\\,dx = e^{-(s + 1)u}e^u\\,du = e^{-su}\\,du$となるため、

   $$
   \\frac{\\log\\zeta(s)}{s}
   = \\int_0^\\infty \\Pi_0(e^u)\\,e^{-su}\\,du
   $$

   となる（この形式をメリン反転／ラプラス反転したのがリーマンの第3段階であった）。$\\blacksquare$
:::
`,i={};export{i as figures,$ as rawExerciseMarkdown,n as rawMarkdown};
