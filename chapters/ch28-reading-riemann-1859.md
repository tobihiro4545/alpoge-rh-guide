# 第<!--chnum:riemann-1859-->28<!--/chnum-->章 1859年リーマン原論文を読む——テータ変換による関数等式と$\Pi_0(x)$の積分表示

1859年11月、33歳の誕生日を過ぎたばかりの**ベルンハルト・リーマン**（Bernhard Riemann）が、ベルリン科学アカデミーへの通信会員選出を記念して公表した短編論文『与えられた数より小さい素数の個数について』（*Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse*、[`[Rie1859]`](../references/bibliography.md#bib-rie1859)、標準英訳[`[Wilk]`](../references/bibliography.md#bib-wilk)）。俗に「わずか8ページ」と呼ばれるこの長さは『リーマン全集』第2版（pp. 145–153）での約8ページ分を指しており、初出のベルリン科学アカデミー月報（*Monatsberichte*）ではpp. 671–680の10ページ分、クレイ数学研究所（CMI）がデジタル公開しているゲッティンゲン大学図書館所蔵の自筆草稿では6頁にあたる（[`[Rie1859]`](../references/bibliography.md#bib-rie1859), [`[Edw74]`](../references/bibliography.md#bib-edw74)）。

この歴史的短編には、現代の解析的整数論のほとんどすべての種子が詰め込まれている。実に本書第I部〜第III部で私たちが学んできた複素解析のハンケル積分路（<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->）、関数等式と$\xi(s)$（<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->）、零点の個数公式$N(T)$（<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）、ヤコビのテータ変換（<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->）、そして前章の明示公式（<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->）は、この全集第2版約8ページ分の設計図を読み解くための装備にほかならなかった。

本章では、リーマン原論文の記述そのものと後世による厳密な現代的再構成を明確に区別しながら、**第1段階：原論文の記号対照表**、**第2段階：テータ変換による関数等式の第2証明（原論文前半）**、**第3段階：$\Pi_0(x)$の明示公式と近似関数$R(x)$（原論文後半）**を順に完全読解する。さらにこの第2証明で現れる「テータ核による正則化メリン積分」と反転対称性の活用が、第V部（<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->）の指標付きテータ反転や第VII部（<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->）の格子テータ級数を経て、第VIII部（<!--ch:theta-kernels-seesaw..grh-rh-completion-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）で扱う**レヴェント・アルポゲ**（Levent Alpöge）らの「連鎖テータリフト（chained theta lifts）」という構想とも着想の系譜で響き合うことを確認し、1859年から現在に至る「ミッシングリンク」の全体像を見渡そう。

---

<a id="sec-28-1"></a>
## §28.1 原論文の記号と現代記号の完全対照表

::: prereq
### 完備化関数$\xi(s)$とハンケル表示 | <!--ref:continuation#thm-13-1|第{n}章 §{n}.2 定理 {n}.1-->[第13章 §13.2 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->・<!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->
$\zeta(s)$の全平面有理型接続、$\xi(s)$の定義と$\Xi(t) = \xi(\frac{1}{2} + it)$。
### 素数計数関数とチェビシェフ関数 | <!--ref:preface#def-1-1|{label} §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-preface.md#def-1-1)<!--/ref-->・<!--ref:prime-map#def-3-1|第{n}章 §{n}.1 定義 {n}.1-->[第3章 §3.1 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->
素数計数関数$\pi(x)$およびチェビシェフ関数$\vartheta(x),\ \psi(x)$の定義（中点規約の$\pi_0(x),\ \Pi_0(x)$は本節で定義する）。
:::

1859年のリーマン原論文を読み始める際に最大の障壁となるのは、**当時の記号法が現代の記号法と大きく食い違っている**点である。とくにリーマンはチェビシェフの意味の$\psi(x)$ではなくテータ和を$\psi(x)$と書き<!--mn:mn-28-1-->、逆に素数冪の階段関数$\Pi_0(x)$を$f(x)$、$\pi_0(x)$を$F(x)$、そして完備化関数$\Xi(t)$を$\xi(t)$と呼んでいた。

::: margin mn-28-1 | 記号の食い違いに注意 | テータ和を$\psi(x)$と書き
本書では現代の標準記法に合わせ、$\xi(s)$を複素変数$s$の整関数に割り当て、リーマンの複素変数関数（$s = \frac{1}{2} + it$で定義され、実軸$t \in \mathbb{R}$上で実数値をとる整関数）を$\Xi(t) := \xi(\frac{1}{2} + it)$と書き分けているため、原論文を直接開くときには「リーマンの$\xi(t)$は現代の$\Xi(t)$（$t$は複素変数）」「リーマンの$\psi(x)$は現代の$\frac{1}{2}(\theta(x) - 1)$」という読み替えが必須になります。
:::

ここで本節の基準として、実数$x > 0$に対する右連続な素数冪重み和$\Pi(x)$と、跳び点で左右極限の平均をとる中点規約の階段関数$\pi_0(x),\ \Pi_0(x)$を明示的に定義しておく：

$$
\begin{aligned}
\Pi(x)
&:= \sum_{p^k \le x} \frac{1}{k}
= \sum_{2 \le n \le x} \frac{\Lambda(n)}{\log n}, \\
\pi_0(x)
&:= \frac{1}{2}\bigl(\pi(x+) + \pi(x-)\bigr)
= \sum_{p \le x}{}' 1, \\
\Pi_0(x)
&:= \frac{1}{2}\bigl(\Pi(x+) + \Pi(x-)\bigr) \\
&= \sum_{p^k \le x}{}' \frac{1}{k}
= \sum_{2 \le n \le x}{}' \frac{\Lambda(n)}{\log n}
\end{aligned}
$$

（プライム付きの和$\sum'$は、$x$が素数$p$または素数冪$p^k$に一致するとき終項に重み$\frac{1}{2}$を掛ける規約であり、$0 < x < 2$ではいずれも空和$= 0$である）。原論文の記述（[`[Rie1859]`](../references/bibliography.md#bib-rie1859), [`[Wilk]`](../references/bibliography.md#bib-wilk), [`[Edw74]`](../references/bibliography.md#bib-edw74)）と本書の現代記号を次の完全対照表に整理しておこう。

<a id="table-28-1"></a>
| 概念・対象 | リーマン原論文（1859）の記法 | 本書・現代の標準記法 | 関係・補足 |
| --- | --- | --- | --- |
| 階乗の連続補間 | $\Pi(s)$ | $\Gamma(s + 1)$ | ガウスのパイ関数$\Pi(s) = s\,\Gamma(s)$ |
| ヤコビ型テータ和 | $\psi(x) = \sum_{n=1}^{\infty} e^{-n^2 \pi x}$ | $\frac{1}{2}\bigl(\theta(x) - 1\bigr)$ | $\theta(x) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 x} = 1 + 2\psi_{\mathrm{R}}(x)$ |
| 臨界線基準の整関数 | $\xi(t)$（複素変数$t$、$s = \frac{1}{2} + ti$） | $\Xi(t) = \xi(\frac{1}{2} + it)$ | 現代では$\xi(s) = \frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(\frac{s}{2})\zeta(s)$ |
| 素数個数階段（中点） | $F(x)$ | $\pi_0(x) = \sum'_{p \le x} 1$ | 素数$p$で$+1$（跳び点では$\frac{1}{2}$） |
| 素数冪重み和（中点） | $f(x) = \sum \frac{1}{m} F(x^{1/m})$ | $\Pi_0(x) = \sum'_{p^k \le x} \frac{1}{k}$ | リーマンが明示公式の主役に選んだ関数 |
| 対数積分 | $\operatorname{Li}(x) = \int_0^x \frac{dt}{\log t}$（主値） | $\operatorname{li}(x) = \mathrm{p.v.}\int_0^x \frac{dt}{\log t}$ | 原論文の$\operatorname{Li}$は実主値$\operatorname{li}$と対応。本書の$\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t}$はオフセット$-\operatorname{li}(2)$付き |
| 非自明零点の座標 | $\alpha$（$\xi(\alpha) = 0$の複素根） | $\rho = \beta + i\gamma = \frac{1}{2} + i\alpha$ | 一般に複素数で$\alpha = \gamma + i(\frac{1}{2} - \beta)$。$\alpha = \gamma$となるのは臨界線$\beta = \frac{1}{2}$上のみ |

原論文（全集第2版で約8ページ分）の論理構造は、大きく分けて次の4つの段落群から成る（[`[Rie1859]`](../references/bibliography.md#bib-rie1859), [`[Wilk]`](../references/bibliography.md#bib-wilk), [`[Edw74]`](../references/bibliography.md#bib-edw74)）：

1. **解析接続と第1証明・第2証明**
   まずハンケル路を用いて$\zeta(s)$を全平面に接続し（<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->・<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->）、続いてすぐにヤコビのテータ変換を用いた**関数等式の第2証明**と$\xi(s)$の対称表示を提示する（次節<!--ref:riemann-1859#sec-28-2|§{n}.2-->[§28.2](#sec-28-2)<!--/ref-->）。
2. **$\xi(t)$の零点個数と対数和展開の提唱**
   $0$から$T$の間の根の個数がおよそ$\frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi}$であることを述べ、「すべての根$\alpha$が実数であることは非常に確からしい（*sehr wahrscheinlich*）が、いくつかの試みの後では厳密な証明をひとまず差し置いた」と記した。さらに原文では、対をなす根$\pm\alpha$のうち一方（たとえば$\operatorname{Re}(\alpha) > 0$を満たす根）を重複度込みでわたる対数の和$\log\xi(t) = \log\xi(0) + \sum_{\alpha}\log(1 - t^2/\alpha^2)$（積の形では$\xi(t) = \xi(0)\prod_{\alpha}(1 - t^2/\alpha^2)$に対応する形）を書いた。なおこの対数の和は、零点$\pm\alpha$を避ける領域で原点$t = 0$付近から各因子の対数分枝を整合させて読む必要がある。現代の厳密な表現では、収束因子$e^{s/\rho}$を添えた標準積$\xi(s) = e^{A + Bs}\prod_{\rho}(1 - s/\rho)e^{s/\rho}$として確立する（<!--ch:hadamard-product..zeros-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)〜[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）。
3. **$\log\zeta(s)$と$\Pi_0(x)$の関係、フーリエ反転、および部分積分**
   オイラー積の対数から$\frac{\log\zeta(s)}{s} = \int_1^\infty \Pi_0(x)x^{-s - 1}\,dx$を導き、フーリエ／メリン反転により$\Pi_0(x)$の複素積分表示を書き下した。しかし原論文では、$\log\zeta(s)$を$\log\xi(t)$やガンマ因子に分解してそのまま項別に積分しようとすると個別の積分が発散することをリーマン自身が指摘し、**部分積分**を施して$\frac{d}{ds}\log\zeta(s)$を含む収束積分へ変形する手順を採っている。
4. **$\Pi_0(x)$の明示公式とメビウス反転による近似**
   部分積分した形に$\log\xi(t)$の零点展開を項別に差し込んで再び計算を進め、$\Pi_0(x)$の明示公式と、有限和メビウス反転に基づく$\pi_0(x)$の近似表示を導いた（<!--ref:riemann-1859#sec-28-3|§{n}.3-->[§28.3](#sec-28-3)<!--/ref-->）。

---

<a id="sec-28-2"></a>
## §28.2 テータ変換による関数等式の第2証明（原論文前半）

::: prereq
### 項別積分交換とパラメータ正則性 | <!--ref:improper-integrals-fubini#cor-18-1|第{n}章 §{n}.3 系 {n}.1-->[第18章 §18.3 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->
絶対収束する級数・広義積分の順序交換と、整関数の正則性判定。
### ヤコビのテータ関数と反転公式 | <!--ref:poisson-theta#thm-21-3|第{n}章 §{n}.3 定理 {n}.3-->[第21章 §21.3 定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref-->
$\theta(1/x) = \sqrt{x}\,\theta(x)$（$x > 0$）と$x \ge 1$での指数急減衰評価$\theta(x) - 1 < 3e^{-\pi x}$。
### $\Gamma$積分表示と一致の定理 | <!--ref:gamma-function#lem-12-1|第{n}章 §{n}.1 補題 {n}.1-->[第12章 §12.1 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-1|第{n}章 §{n}.1 定理 {n}.1-->[第8章 §8.1 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->
$\operatorname{Re}(w) > 0$での$\Gamma(w) = \int_0^\infty e^{-t}t^{w - 1}\,dt$と一意延長。
:::

リーマンが第1証明（ハンケル路の留数和）の直後にあえて書き加えた**第2証明**は、数学史上で最も美しい計算の一つである。<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->の$\Gamma(s)\zeta(s) = \int_0^\infty \frac{x^{s - 1}}{e^x - 1}\,dx$が$\frac{1}{e^x - 1} = \sum_{n=1}^{\infty} e^{-nx}$と等比展開されたように、今度は$\pi^{-s/2}\Gamma(\frac{s}{2})$のメリン積分へ$n^2$を差し込むと、被積分関数が**ヤコビのテータ関数**$\theta(x) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 x}$そのものになる。そこに<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->のテータ反転$\theta(1/x) = \sqrt{x}\,\theta(x)$を当てて$[0, 1]$の積分区間を$[1, \infty)$へ折り返すと、全複素平面で収束する完璧に対称な$\xi(s) = \xi(1 - s)$の表示が誕生する。

<a id="thm-28-1"></a>
> **定理 28.1（リーマン原論文の第2証明：テータ変換による$\xi(s)$の対称積分表示）**
>
> 1. **メリン変換とテータ関数の結合（$\operatorname{Re}(s) > 1$）**
>    $\operatorname{Re}(s) > 1$を満たすすべての複素数$s$に対して、$\theta(x) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 x}$を用いた広義積分は絶対収束し、
>
>    $$
>    \pi^{-s / 2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s)
>    = \frac{1}{2}\int_0^\infty \bigl(\theta(x) - 1\bigr)x^{s / 2 - 1}\,dx
>    $$
>
>    が成り立つ。
> 2. **全平面における整関数対称表示（関数等式の第2証明）**
>    右辺を$[0, 1]$と$[1, \infty)$に分割し、$[0, 1]$上でヤコビのテータ変換公式$\theta(x) = x^{-1/2}\theta(1/x)$を適用して$x \mapsto 1/x$と折り返すことで、$\operatorname{Re}(s) > 1$上でまず
>
>    $$
>    \begin{aligned}
>    \pi^{-s / 2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s)
>    &= \frac{1}{s(s - 1)} \\
>    &\quad + \frac{1}{2}\int_1^\infty \bigl(\theta(x) - 1\bigr)\bigl(x^{s / 2} + x^{(1 - s) / 2}\bigr)\frac{dx}{x}
>    \end{aligned}
>    $$
>
>    が得られる。さらに右辺に$\frac{1}{2}s(s - 1) = -\frac{1}{2}s(1 - s)$を掛けた式
>
>    $$
>    \begin{aligned}
>    \xi(s)
>    &= \frac{1}{2} \\
>    &\quad - \frac{s(1 - s)}{4}\int_1^\infty \bigl(\theta(x) - 1\bigr)\bigl(x^{s / 2} + x^{(1 - s) / 2}\bigr)\frac{dx}{x}
>    \end{aligned}
>    $$
>
>    の右辺の積分は**すべての$s \in \mathbb{C}$に対して絶対かつ広義一様収束**し、係数を含めた右辺全体が整関数を定めるため、一致の定理によりこの対称表示が全平面$\mathbb{C}$上で成立し、とくに$\xi(s) = \xi(1 - s)$および$\xi(0) = \xi(1) = \frac{1}{2}$が直ちに従う。

**証明.** **(1)** $\operatorname{Re}(s) = \sigma > 1$を固定し、各自然数$n \in \mathbb{N}$に対して<!--ref:gamma-function#lem-12-1|第{n}章 補題 {n}.1-->[第12章 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->（$\operatorname{Re}(s/2) > \frac{1}{2} > 0$）で$t = \pi n^2 x$（$dt = \pi n^2\,dx$）と変数変換すると、

$$
\begin{aligned}
\int_0^\infty e^{-\pi n^2 x}\,x^{s / 2 - 1}\,dx
&= (\pi n^2)^{-s / 2}\int_0^\infty e^{-t}t^{s / 2 - 1}\,dt \\
&= \pi^{-s / 2}\Gamma\!\left(\frac{s}{2}\right)n^{-s}.
\end{aligned}
$$

同じ計算を絶対値に施せば$\int_0^\infty \lvert e^{-\pi n^2 x}x^{s/2 - 1}\rvert\,dx = \pi^{-\sigma/2}\Gamma(\sigma/2)n^{-\sigma}$であり、$\sigma > 1$ゆえ$\sum_{n=1}^\infty n^{-\sigma} = \zeta(\sigma) < \infty$となるため、

$$
\begin{aligned}
\sum_{n = 1}^{\infty} \int_0^\infty \left\lvert e^{-\pi n^2 x}x^{s / 2 - 1}\right\rvert\,dx
&= \pi^{-\sigma / 2}\Gamma\!\left(\frac{\sigma}{2}\right)\zeta(\sigma) \\
&< \infty
\end{aligned}
$$

が成り立つ。さらに各$n \ge 1$の被積分関数$u_n(x) := e^{-\pi n^2 x}x^{s/2 - 1}$は$(0, \infty)$上で連続であり、任意の有界閉区間$[a, b] \subset (0, \infty)$上では$x \ge a > 0$ゆえ

$$
\sup_{x \in [a, b]} \lvert u_n(x)\rvert
\le \max\!\left(a^{\sigma / 2 - 1},\, b^{\sigma / 2 - 1}\right)e^{-\pi n^2 a}
$$

かつ$\sum_{n=1}^\infty e^{-\pi n^2 a} \le \sum_{n=1}^\infty e^{-\pi n a} < \infty$であるから、級数$\sum_{n=1}^\infty u_n(x)$は$(0, \infty)$上の任意の有界閉区間$[a, b]$で一様収束する（局所一様収束）。したがって項別積分交換定理（<!--ref:improper-integrals-fubini#cor-18-1|第{n}章 系 {n}.1-->[第18章 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->）により無限和と広義積分を交換でき、$\sum_{n=1}^\infty e^{-\pi n^2 x} = \frac{1}{2}(\theta(x) - 1)$より

$$
\begin{aligned}
\pi^{-s / 2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s)
&= \int_0^\infty \left(\sum_{n = 1}^{\infty} e^{-\pi n^2 x}\right)x^{s / 2 - 1}\,dx \\
&= \frac{1}{2}\int_0^\infty \bigl(\theta(x) - 1\bigr)x^{s / 2 - 1}\,dx
\end{aligned}
$$

を得る。

**(2)** 引き続き$\operatorname{Re}(s) > 1$のもとで、右辺の積分を$x = 1$で$\int_0^1 + \int_1^\infty$に分割する（$x \in [1, \infty)$上では<!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (3)より$0 < \theta(x) - 1 < 3e^{-\pi x}$ゆえ明らかに絶対収束し、$x \in (0, 1]$上も(1)との差として収束する）。まず区間$(0, 1]$において、<!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (2)（$\theta(x) = x^{-1/2}\theta(1/x)$）を代入して分解すると、

$$
\frac{1}{2}\bigl(\theta(x) - 1\bigr)
= \frac{1}{2\sqrt{x}}\bigl(\theta(1/x) - 1\bigr) + \frac{1}{2\sqrt{x}} - \frac{1}{2}
$$

となる。ここで極項に対応する初等積分を$\operatorname{Re}(s) > 1$で直接計算しよう<!--mn:mn-28-2-->。

::: margin mn-28-2 | 発散を引いて正則化する技術 | ここで極項に対応する初等積分を
$x \to 0+$で$\theta(x) \sim x^{-1/2}$と発散する主要部と、引いてある定数$1$との差$(\frac{1}{2\sqrt{x}} - \frac{1}{2})$だけを$[0, 1]$で切り出して陽に積分$\frac{1}{s - 1} - \frac{1}{s}$として取り出し、残りを$\theta(1/x) - 1$として指数減衰の区間$[1, \infty)$へ押し込む。この操作は「発散するメリン積分の正則化」の原型であり、後の保型形式論やテータ対応の諸手法にも共通する構造です。
:::

$\operatorname{Re}(s) > 1$では$\lim_{a \to 0+} a^{(s - 1)/2} = 0$および$\lim_{a \to 0+} a^{s/2} = 0$が成り立つから、

$$
\begin{aligned}
\int_0^1 \left(\frac{1}{2\sqrt{x}} - \frac{1}{2}\right)x^{s / 2 - 1}\,dx
&= \frac{1}{2}\int_0^1 \left(x^{(s - 1)/2 - 1} - x^{s / 2 - 1}\right)dx \\
&= \frac{1}{s - 1} - \frac{1}{s} \\
&= \frac{1}{s(s - 1)}
\end{aligned}
$$

となる。一方、残る積分$\frac{1}{2}\int_0^1 (\theta(1/x) - 1)x^{(s - 1)/2 - 1}\,dx$において$y = 1/x$（$\frac{dx}{x} = -\frac{dy}{y}$）と置換すると、区間$(0, 1]$は$[1, \infty)$に写って

$$
\begin{aligned}
&\frac{1}{2}\int_0^1 \bigl(\theta(1/x) - 1\bigr)x^{(s - 1)/2}\frac{dx}{x} \\
&\quad = \frac{1}{2}\int_1^\infty \bigl(\theta(y) - 1\bigr)y^{(1 - s)/2}\frac{dy}{y}
\end{aligned}
$$

となる。以上を区間$[1, \infty)$の元の積分と合算すれば、$\operatorname{Re}(s) > 1$上で

$$
\begin{aligned}
\pi^{-s / 2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s)
&= \frac{1}{s(s - 1)} \\
&\quad + \frac{1}{2}\int_1^\infty \bigl(\theta(x) - 1\bigr)\bigl(x^{s / 2} + x^{(1 - s) / 2}\bigr)\frac{dx}{x}
\end{aligned}
$$

が証明された。両辺に$\frac{1}{2}s(s - 1) = -\frac{1}{2}s(1 - s)$を掛ければ、左辺は<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->の$\xi(s)$そのものであり、右辺は$\frac{1}{2} - \frac{s(1 - s)}{4}\int_1^\infty (\theta(x) - 1)(x^{s/2} + x^{(1 - s)/2})\frac{dx}{x}$となる。

最後に、任意のコンパクト集合$K \subset \mathbb{C}$をとると、$R := \max_{s \in K}\max(\lvert s\rvert, \lvert 1 - s\rvert) < \infty$に対して$x \ge 1$上で$\lvert x^{s/2} + x^{(1 - s)/2}\rvert \le 2x^{R/2}$であり、<!--ref:poisson-theta#thm-21-3|第{n}章 定理 {n}.3-->[第21章 定理 21.3](./ch21-fourier-series-poisson-and-theta.md#thm-21-3)<!--/ref--> (3)より$0 < \theta(x) - 1 < 3e^{-\pi x}$ゆえ$\int_1^\infty 6e^{-\pi x}x^{R/2 - 1}\,dx < \infty$である。したがって<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->により右辺の積分は**全複素平面$\mathbb{C}$上の整関数**を定義し、定数項$\frac{1}{2}$および係数$-\frac{s(1 - s)}{4}$を含めた右辺の式全体もまた$\mathbb{C}$上の整関数となる。この式全体が$\operatorname{Re}(s) > 1$で整関数$\xi(s)$と一致するため、一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）によって$\mathbb{C}$全域で等号が成り立つ。さらに$s$と$1 - s$を入れ替えても$s(1 - s)$と$x^{s/2} + x^{(1 - s)/2}$が不変であるため、$\xi(s) = \xi(1 - s)$が直ちに従う（また$s = 0$または$s = 1$を代入すれば$s(1 - s) = 0$より$\xi(0) = \xi(1) = \frac{1}{2}$も同時に確かめられる）。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線：テータ核の変換と第VII部・第VIII部への展望）
<!--ref:riemann-1859#thm-28-1|定理 {n}.1-->[定理 28.1](#thm-28-1)<!--/ref-->のからくりをもう一度眺めてみてください。

- **空間側の関数**
  1次元格子$\mathbb{Z}$上のガウス和$\theta(x) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 x}$は$\theta(1/x) = \sqrt{x}\,\theta(x)$という反転対称性を持ちます。
- **メリン積分による変換**
  この$\theta(x)$から極成分を引いて核$x^{s/2}$と積分することで、$\zeta(s)$の完備化関数$\xi(s)$が現れ、テータ反転の対称性がそのまま$\xi(s) = \xi(1 - s)$へ翻訳されました。

このテータ反転の原理は、第V部（<!--ch:twisted-theta-functional-eq-->[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->）で原始指標の指標付きテータ反転とディリクレ$L$関数の関数等式を生み、さらに第VII部（<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->）で多次元ポアソン和公式による格子テータ級数の変換法則へと一般化されます。そして第VIII部（<!--ch:cm-theta-behrend..grh-rh-completion-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）では、2026年11月20日に公表されたレヴェント・アルポゲらの概説ノート（[`[Alp26]`](../references/bibliography.md#bib-alp26)）および短縮版（[`[Ser26]`](../references/bibliography.md#bib-ser26)）が柱に据える、ユニタリ群間の**連鎖テータリフト**（chained theta lifts、<!--ch:theta-kernels-seesaw..theta-lifts-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）へと発展します。もちろん第VIII部の証明にはCM体の不活性素数（<!--ch:cm-fields-inert-primes-->[第55章](./ch55-cm-fields-and-inert-primes.md)<!--/ch-->）や総定値ユニタリ群上の有限次元代数的保型形式（<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）に加え、[`[Ser26]`](../references/bibliography.md#bib-ser26)等で示された保型・高さ評価やラリス内積公式を証明なしで用いながら線形代数で結び合わせる議論が加わりますが、テータ核の変換と対称性から数論的情報を引き出すという着想の遠い出発点として、1859年のリーマンのこの第2証明を心に留めておきましょう。
:::

---

<a id="sec-28-3"></a>
## §28.3 重み付き素数階段$\Pi_0(x)$のメビウス反転と$\psi_0(x)$による積分表示

::: prereq
### メビウス関数と基本反転恒等式 | <!--ref:arithmetic-abel#prop-2-1|第{n}章 §{n}.2 命題 {n}.1-->[第2章 §2.2 命題 2.1](./ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref-->
乗法畳み込みの逆転公式$\sum_{d \mid n} \mu(d) = [n = 1]$。
### 非自明零点の配置・収束指数・局所密度 | <!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-2|§{n}.2 定理 {n}.2-->[§17.2 定理 17.2](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-2)<!--/ref-->・<!--ref:zeros#thm-17-3|§{n}.4 定理 {n}.3-->[§17.4 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
閉帯$0 \le \beta \le 1$と実軸上の無零点性（$\gamma \ne 0$）、$\sum_\rho \lvert\rho\rvert^{-2} < \infty$、および単位高さの零点個数上界$O(\log T)$。
### 項別積分交換定理 | <!--ref:improper-integrals-fubini#cor-18-1|第{n}章 §{n}.3 系 {n}.1-->[第18章 §18.3 系 18.1](./ch18-improper-integrals-and-fubini.md#cor-18-1)<!--/ref-->
絶対積分の総和有限性と局所一様収束のもとでの無限和と広義積分の交換。
### 打ち切りペロン公式・水平路評価・フォン・マンゴルトの明示公式 | <!--ref:perron-distributions#thm-26-1|第{n}章 §{n}.1 定理 {n}.1-->[第26章 §26.1 定理 26.1](./ch26-perron-formula-and-horizontal-contours.md#thm-26-1)<!--/ref-->・<!--ref:perron-distributions#thm-26-2|§{n}.2 定理 {n}.2-->[§26.2 定理 26.2](./ch26-perron-formula-and-horizontal-contours.md#thm-26-2)<!--/ref-->・<!--ref:perron-distributions#lem-26-2|§{n}.3 補題 {n}.2-->[§26.3 補題 26.2](./ch26-perron-formula-and-horizontal-contours.md#lem-26-2)<!--/ref-->・<!--ref:explicit-formula#thm-27-1|第{n}章 §{n}.2 定理 {n}.1-->[第27章 §27.2 定理 27.1](./ch27-explicit-formula-and-spectrum.md#thm-27-1)<!--/ref-->
一般ディリクレ級数の打ち切りペロン公式、良い高さ$T_*$の水平評価・左半平面評価、および全$x > 1$での$\psi_0(x)$の明示公式。
:::

原論文の後半で、リーマンはいよいよ「与えられた数$x$以下の素数の個数$\pi_0(x)$」そのものを計算する明示公式へ踏み込む。前章のコラムでも触れた通り、リーマンはチェビシェフの$\psi_0(x)$ではなく**素数冪に重み$1/k$を付けた関数**$\Pi_0(x) = \sum'_{p^k \le x} \frac{1}{k}$を経由して$\pi_0(x)$を復元した。まず有限和のメビウス反転と部分積分によって、前章の$\psi_0(x)$の理論とリーマンの$\Pi_0(x)$・$\pi_0(x)$を正確に結び付けよう。

<a id="lem-28-1"></a>
> **補題 28.1（$\Pi_0(x)$と$\pi_0(x)$の有限和メビウス反転、および$\psi_0(x)$との積分変換）**
> すべての実数$x > 1$に対して次が成り立つ：
>
> 1. **有限和のメビウス反転**
>
>    $$
>    \begin{aligned}
>    \Pi_0(x) &= \sum_{m = 1}^{\lfloor\log_2 x\rfloor} \frac{1}{m}\,\pi_0(x^{1/m}), \\
>    \pi_0(x) &= \sum_{m = 1}^{\lfloor\log_2 x\rfloor} \frac{\mu(m)}{m}\,\Pi_0(x^{1/m})
>    \end{aligned}
>    $$
>
>    （ただし$1 < x < 2$のときは$\lfloor\log_2 x\rfloor = 0$であり、右辺はいずれも空和$= 0$として両辺一致する）。
> 2. **$\psi_0(x)$から$\Pi_0(x)$への厳密積分表示**
>
>    $$
>    \Pi_0(x)
>    = \frac{\psi_0(x)}{\log x} + \int_2^x \frac{\psi_0(t)}{t(\log t)^2}\,dt.
>    $$

**証明.** **(1)** $1 < x < 2$のときは$\lfloor\log_2 x\rfloor = 0$ゆえ右辺はいずれも空和$= 0$であり、定義より$\Pi_0(x) = \pi_0(x) = 0$と一致する。以下$x \ge 2$とする。$p^m \le x$となる素数$p \ge 2$と整数$m \ge 1$が存在すれば$2^m \le p^m \le x$、すなわち$m \le \log_2 x$ゆえ和は$m \le \lfloor\log_2 x\rfloor$で終わる有限和である。定義$\pi_0(y) = \sum'_{p \le y} 1$（ただし$p = y$のとき$\frac{1}{2}$）より、$p \le x^{1/m} \iff p^m \le x$かつ$p = x^{1/m} \iff p^m = x$であるから、

$$
\begin{aligned}
\sum_{m = 1}^{\lfloor\log_2 x\rfloor} \frac{1}{m}\,\pi_0(x^{1/m})
&= \sum_{m = 1}^{\lfloor\log_2 x\rfloor} \sum_{p^m \le x}{}' \frac{1}{m} \\
&= \Pi_0(x).
\end{aligned}
$$

逆に第2式に上の第1式を代入して、整数組$(m, k)$を積$r := mk$でまとめると、

$$
\begin{aligned}
&\sum_{m = 1}^{\lfloor\log_2 x\rfloor} \frac{\mu(m)}{m}\,\Pi_0(x^{1/m}) \\
&\quad = \sum_{r = 1}^{\lfloor\log_2 x\rfloor} \left(\sum_{m \mid r} \mu(m)\right)\frac{1}{r}\,\pi_0(x^{1/r}).
\end{aligned}
$$

ここで<!--ref:arithmetic-abel#prop-2-1|第{n}章 命題 {n}.1-->[第2章 命題 2.1](./ch02-arithmetic-and-abel-summation.md#prop-2-1)<!--/ref--> (2)より$\sum_{m \mid r} \mu(m)$は$r = 1$のとき$1$、$r \ge 2$のとき$0$であるから、$r = 1$の項$\pi_0(x)$のみが残る（$x = p^{r_0}$の場合も、素数のべき乗の性質から$x^{1/m}$が素数冪になり得るのは$m \mid r_0$のときに限るため、跳びの中点寄与もまったく同じ重み$\sum_{m \mid r_0}\mu(m)$で$r_0 = 1$以外の寄与が消える）。

**(2)** まず$1 < x < 2$のときは、定義より$\Pi_0(x) = \psi_0(x) = 0$であり、区間$[x, 2]$上で$\psi_0(t)$は$t \in [x, 2)$で恒等的に$0$（端点$t = 2$でのみ$\frac{1}{2}\log 2$）ゆえ$\int_2^x \frac{\psi_0(t)}{t(\log t)^2}\,dt = -\int_x^2 \frac{\psi_0(t)}{t(\log t)^2}\,dt = 0$となって両辺とも$0$で成り立つ。

次に$x \ge 2$とする。整数$n \ge 2$に対して$\Lambda(n)$は$n = p^k$で$\log p = \frac{1}{k}\log(p^k)$、その他で$0$ゆえ、$\frac{\Lambda(n)}{\log n} = \frac{1}{k}$（$n = p^k$）、$0$（その他）であり、したがって$\Pi_0(x) = \sum'_{2 \le n \le x} \frac{\Lambda(n)}{\log n}$である（ただし$x = n$なら重み$\frac{1}{2}$）。各$n \in [2, x]$に対して微積分の恒等式

$$
\frac{1}{\log n}
= \frac{1}{\log x} + \int_n^x \frac{dt}{t(\log t)^2}
$$

が成り立つ（$n = x$では積分区間が$[x, x]$となって積分値が$0$で一致する）。中点重み$c_n(x) := 1\ (n < x),\ \frac{1}{2}\ (n = x)$を用いて両辺に$c_n(x)\Lambda(n)$を掛け、$2 \le n \le x$で足し合わせる。このとき$\sum_{2 \le n \le x} c_n(x)\Lambda(n) = \psi_0(x)$であり、さらに各$t \in (2, x) \setminus \mathbb{N}$に対して$n \le t \implies n < x$（ゆえに$c_n(x) = 1$）であるから、

$$
\begin{aligned}
\sum_{2 \le n \le x} c_n(x)\Lambda(n)\mathbf{1}_{[n, x]}(t)
&= \sum_{2 \le n \le t} \Lambda(n) \\
&= \psi_0(t)
\end{aligned}
$$

が有限個の整数点$t \in \mathbb{N} \cap [2, x]$を除いて成り立つ。有限個の点での値の変更はリーマン積分値を変えないため、

$$
\begin{aligned}
\Pi_0(x)
&= \sum_{2 \le n \le x} c_n(x)\frac{\Lambda(n)}{\log x} \\
&\quad + \int_2^x \left(\sum_{2 \le n \le x} c_n(x)\Lambda(n)\mathbf{1}_{[n, x]}(t)\right)\frac{dt}{t(\log t)^2} \\
&= \frac{\psi_0(x)}{\log x} + \int_2^x \frac{\psi_0(t)}{t(\log t)^2}\,dt
\end{aligned}
$$

が得られる。$\blacksquare$

---

<a id="sec-28-4"></a>
## §28.4 演習問題

---

<a id="col-28-01"></a>
