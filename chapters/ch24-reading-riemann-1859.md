# 第<!--chnum:riemann-1859-->24<!--/chnum-->章 1859年、リーマンの原論文を読み解く——8ページの設計図とミッシングリンク

1859年11月、33歳の誕生日を過ぎたばかりの**ベルンハルト・リーマン**（Bernhard Riemann）が、ベルリン科学アカデミーへの通信会員選出を記念して公表した短編論文『与えられた数より小さい素数の個数について』（*Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse*、[`[Rie1859]`](../references/bibliography.md#bib-rie1859)、標準英訳[`[Wilk]`](../references/bibliography.md#bib-wilk)）。俗に「わずか8ページ」と呼ばれるこの長さは『リーマン全集』第2版（pp. 145–153）での約8ページ分を指しており、初出のベルリン科学アカデミー月報（*Monatsberichte*）ではpp. 671–680の10ページ分、クレイ数学研究所（CMI）がデジタル公開しているゲッティンゲン大学図書館所蔵の自筆草稿では6頁にあたる（[`[Rie1859]`](../references/bibliography.md#bib-rie1859), [`[Edw74]`](../references/bibliography.md#bib-edw74)）。

この歴史的短編には、現代の解析的整数論のほとんどすべての種子が詰め込まれている。実に本書第I部〜第III部で私たちが学んできた複素解析のハンケル積分路（<!--ch:continuation-->[第12章](./ch12-hankel-continuation-and-trivial-zeros.md)<!--/ch-->）、関数等式と$\xi(s)$（<!--ch:functional-equation-->[第13章](./ch13-functional-equation-and-xi.md)<!--/ch-->）、零点の個数公式$N(T)$（<!--ch:zeros-->[第16章](./ch16-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）、ヤコビのテータ変換（<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->）、そして前章の明示公式（<!--ch:explicit-formula-->[第23章](./ch23-explicit-formula-and-spectrum.md)<!--/ch-->）は、この全集第2版約8ページ分の設計図を読み解くための装備にほかならなかった。

本章では、リーマン原論文の記述そのものと後世による厳密な現代的再構成を明確に区別しながら、**第1段階：原論文の記号対照表**、**第2段階：テータ変換による関数等式の第2証明（原論文前半）**、**第3段階：$\Pi_0(x)$の明示公式と近似関数$R(x)$（原論文後半）**を順に完全読解する。さらにこの第2証明で現れる「テータ核による正則化メリン積分」と反転対称性の活用が、第V部（<!--ch:gauss-sums-functional-eq-->[第40章](../outline.md#ch-gauss-sums-functional-eq)<!--/ch-->）の指標付きテータ反転や第VI部（<!--ch:lattice-theta-poincare-->[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->）の格子テータ級数を経て、第VII部（<!--ch:theta-lifts..main-inequality-->[第49章](../outline.md#ch-theta-lifts)〜[第52章](../outline.md#ch-main-inequality)<!--/ch-->）で扱う**レヴェント・アルポゲ**（Levent Alpöge）らの「連鎖テータリフト（chained theta lifts）」という構想とも着想の系譜で響き合うことを確認し、1859年から現在に至る「ミッシングリンク」の全体像を見渡そう。

---

<a id="sec-24-1"></a>
## §24.1 原論文の記号と現代記号の完全対照表

::: prereq
### 完備化関数$\xi(s)$とハンケル表示 | <!--ref:continuation#thm-12-1|第{n}章 §{n}.2 定理 {n}.1-->[第12章 §12.2 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->・<!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->
$\zeta(s)$の全平面有理型接続、$\xi(s)$の定義と$\Xi(t) = \xi(\frac{1}{2} + it)$。
### 素数計数関数とチェビシェフ関数 | <!--ref:preface#def-0-1|{label} §{n}.1 定義 {n}.1-->[序文 §0.1 定義 0.1](./ch00-preface.md#def-0-1)<!--/ref-->・<!--ref:prime-map#def-2-1|第{n}章 §{n}.1 定義 {n}.1-->[第2章 §2.1 定義 2.1](./ch02-chebyshev-and-prime-error.md#def-2-1)<!--/ref-->
素数計数関数$\pi(x)$およびチェビシェフ関数$\vartheta(x),\ \psi(x)$の定義（中点規約の$\pi_0(x),\ \Pi_0(x)$は本節で定義する）。
:::

1859年のリーマン原論文を読み始める際に最大の障壁となるのは、**当時の記号法が現代の記号法と大きく食い違っている**点である。とくにリーマンはチェビシェフの意味の$\psi(x)$ではなくテータ和を$\psi(x)$と書き<!--mn:mn-24-1-->、逆に素数冪の階段関数$\Pi_0(x)$を$f(x)$、$\pi_0(x)$を$F(x)$、そして完備化関数$\Xi(t)$を$\xi(t)$と呼んでいた。

::: margin mn-24-1 | 記号の食い違いに注意 | テータ和を$\psi(x)$と書き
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

<a id="table-24-1"></a>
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
   まずハンケル路を用いて$\zeta(s)$を全平面に接続し（<!--ch:continuation-->[第12章](./ch12-hankel-continuation-and-trivial-zeros.md)<!--/ch-->・<!--ch:functional-equation-->[第13章](./ch13-functional-equation-and-xi.md)<!--/ch-->）、続いてすぐにヤコビのテータ変換を用いた**関数等式の第2証明**と$\xi(s)$の対称表示を提示する（次節<!--ref:riemann-1859#sec-24-2|§{n}.2-->[§24.2](#sec-24-2)<!--/ref-->）。
2. **$\xi(t)$の零点個数と対数和展開の提唱**
   $0$から$T$の間の根の個数がおよそ$\frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi}$であることを述べ、「すべての根$\alpha$が実数であることは非常に確からしい（*sehr wahrscheinlich*）が、いくつかの試みの後では厳密な証明をひとまず差し置いた」と記した。さらに原文では、対をなす根$\pm\alpha$のうち一方（たとえば$\operatorname{Re}(\alpha) > 0$を満たす根）を重複度込みでわたる対数の和$\log\xi(t) = \log\xi(0) + \sum_{\alpha}\log(1 - t^2/\alpha^2)$（積の形では$\xi(t) = \xi(0)\prod_{\alpha}(1 - t^2/\alpha^2)$に対応する形）を書いた。なおこの対数の和は、零点$\pm\alpha$を避ける領域で原点$t = 0$付近から各因子の対数分枝を整合させて読む必要がある。現代の厳密な表現では、収束因子$e^{s/\rho}$を添えた標準積$\xi(s) = e^{A + Bs}\prod_{\rho}(1 - s/\rho)e^{s/\rho}$として確立する（<!--ch:hadamard-product..zeros-->[第15章](./ch15-borel-caratheodory-and-hadamard-product.md)〜[第16章](./ch16-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）。
3. **$\log\zeta(s)$と$\Pi_0(x)$の関係、フーリエ反転、および部分積分**
   オイラー積の対数から$\frac{\log\zeta(s)}{s} = \int_1^\infty \Pi_0(x)x^{-s - 1}\,dx$を導き、フーリエ／メリン反転により$\Pi_0(x)$の複素積分表示を書き下した。しかし原論文では、$\log\zeta(s)$を$\log\xi(t)$やガンマ因子に分解してそのまま項別に積分しようとすると個別の積分が発散することをリーマン自身が指摘し、**部分積分**を施して$\frac{d}{ds}\log\zeta(s)$を含む収束積分へ変形する手順を採っている。
4. **$\Pi_0(x)$の明示公式とメビウス反転による近似**
   部分積分した形に$\log\xi(t)$の零点展開を項別に差し込んで再び計算を進め、$\Pi_0(x)$の明示公式と、有限和メビウス反転に基づく$\pi_0(x)$の近似表示を導いた（<!--ref:riemann-1859#sec-24-3|§{n}.3-->[§24.3](#sec-24-3)<!--/ref-->）。

---

<a id="sec-24-2"></a>
## §24.2 テータ変換による関数等式の第2証明（原論文前半）

::: prereq
### 項別積分交換とパラメータ正則性 | <!--ref:improper-schwartz#cor-17-1|第{n}章 §{n}.2 系 {n}.1-->[第17章 §17.2 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-4|第{n}章 §{n}.3 定理 {n}.4-->[第7章 §7.3 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->
絶対収束する級数・広義積分の順序交換と、整関数の正則性判定。
### ヤコビのテータ関数と反転公式 | <!--ref:poisson-theta#thm-19-3|第{n}章 §{n}.3 定理 {n}.3-->[第19章 §19.3 定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref-->
$\theta(1/x) = \sqrt{x}\,\theta(x)$（$x > 0$）と$x \ge 1$での指数急減衰評価$\theta(x) - 1 < 3e^{-\pi x}$。
### $\Gamma$積分表示と一致の定理 | <!--ref:gamma-function#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->
$\operatorname{Re}(w) > 0$での$\Gamma(w) = \int_0^\infty e^{-t}t^{w - 1}\,dt$と一意延長。
:::

リーマンが第1証明（ハンケル路の留数和）の直後にあえて書き加えた**第2証明**は、数学史上で最も美しい計算の一つである。<!--ch:continuation-->[第12章](./ch12-hankel-continuation-and-trivial-zeros.md)<!--/ch-->の$\Gamma(s)\zeta(s) = \int_0^\infty \frac{x^{s - 1}}{e^x - 1}\,dx$が$\frac{1}{e^x - 1} = \sum_{n=1}^{\infty} e^{-nx}$と等比展開されたように、今度は$\pi^{-s/2}\Gamma(\frac{s}{2})$のメリン積分へ$n^2$を差し込むと、被積分関数が**ヤコビのテータ関数**$\theta(x) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 x}$そのものになる。そこに<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->のテータ反転$\theta(1/x) = \sqrt{x}\,\theta(x)$を当てて$[0, 1]$の積分区間を$[1, \infty)$へ折り返すと、全複素平面で収束する完璧に対称な$\xi(s) = \xi(1 - s)$の表示が誕生する。

<a id="thm-24-1"></a>
> **定理 24.1（リーマン原論文の第2証明：テータ変換による$\xi(s)$の対称積分表示）**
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

**証明.** **(1)** $\operatorname{Re}(s) = \sigma > 1$を固定し、各自然数$n \in \mathbb{N}$に対して<!--ref:gamma-function#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->（$\operatorname{Re}(s/2) > \frac{1}{2} > 0$）で$t = \pi n^2 x$（$dt = \pi n^2\,dx$）と変数変換すると、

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

かつ$\sum_{n=1}^\infty e^{-\pi n^2 a} \le \sum_{n=1}^\infty e^{-\pi n a} < \infty$であるから、級数$\sum_{n=1}^\infty u_n(x)$は$(0, \infty)$上の任意の有界閉区間$[a, b]$で一様収束する（局所一様収束）。したがって項別積分交換定理（<!--ref:improper-schwartz#cor-17-1|第{n}章 系 {n}.1-->[第17章 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->）により無限和と広義積分を交換でき、$\sum_{n=1}^\infty e^{-\pi n^2 x} = \frac{1}{2}(\theta(x) - 1)$より

$$
\begin{aligned}
\pi^{-s / 2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s)
&= \int_0^\infty \left(\sum_{n = 1}^{\infty} e^{-\pi n^2 x}\right)x^{s / 2 - 1}\,dx \\
&= \frac{1}{2}\int_0^\infty \bigl(\theta(x) - 1\bigr)x^{s / 2 - 1}\,dx
\end{aligned}
$$

を得る。

**(2)** 引き続き$\operatorname{Re}(s) > 1$のもとで、右辺の積分を$x = 1$で$\int_0^1 + \int_1^\infty$に分割する（$x \in [1, \infty)$上では<!--ref:poisson-theta#thm-19-3|第{n}章 定理 {n}.3-->[第19章 定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref--> (3)より$0 < \theta(x) - 1 < 3e^{-\pi x}$ゆえ明らかに絶対収束し、$x \in (0, 1]$上も(1)との差として収束する）。まず区間$(0, 1]$において、<!--ref:poisson-theta#thm-19-3|第{n}章 定理 {n}.3-->[第19章 定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref--> (2)（$\theta(x) = x^{-1/2}\theta(1/x)$）を代入して分解すると、

$$
\frac{1}{2}\bigl(\theta(x) - 1\bigr)
= \frac{1}{2\sqrt{x}}\bigl(\theta(1/x) - 1\bigr) + \frac{1}{2\sqrt{x}} - \frac{1}{2}
$$

となる。ここで極項に対応する初等積分を$\operatorname{Re}(s) > 1$で直接計算しよう<!--mn:mn-24-2-->。

::: margin mn-24-2 | 発散を引いて正則化する技術 | ここで極項に対応する初等積分を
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

が証明された。両辺に$\frac{1}{2}s(s - 1) = -\frac{1}{2}s(1 - s)$を掛ければ、左辺は<!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->の$\xi(s)$そのものであり、右辺は$\frac{1}{2} - \frac{s(1 - s)}{4}\int_1^\infty (\theta(x) - 1)(x^{s/2} + x^{(1 - s)/2})\frac{dx}{x}$となる。

最後に、任意のコンパクト集合$K \subset \mathbb{C}$をとると、$R := \max_{s \in K}\max(\lvert s\rvert, \lvert 1 - s\rvert) < \infty$に対して$x \ge 1$上で$\lvert x^{s/2} + x^{(1 - s)/2}\rvert \le 2x^{R/2}$であり、<!--ref:poisson-theta#thm-19-3|第{n}章 定理 {n}.3-->[第19章 定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref--> (3)より$0 < \theta(x) - 1 < 3e^{-\pi x}$ゆえ$\int_1^\infty 6e^{-\pi x}x^{R/2 - 1}\,dx < \infty$である。したがって<!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->により右辺の積分は**全複素平面$\mathbb{C}$上の整関数**を定義し、定数項$\frac{1}{2}$および係数$-\frac{s(1 - s)}{4}$を含めた右辺の式全体もまた$\mathbb{C}$上の整関数となる。この式全体が$\operatorname{Re}(s) > 1$で整関数$\xi(s)$と一致するため、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって$\mathbb{C}$全域で等号が成り立つ。さらに$s$と$1 - s$を入れ替えても$s(1 - s)$と$x^{s/2} + x^{(1 - s)/2}$が不変であるため、$\xi(s) = \xi(1 - s)$が直ちに従う（また$s = 0$または$s = 1$を代入すれば$s(1 - s) = 0$より$\xi(0) = \xi(1) = \frac{1}{2}$も同時に確かめられる）。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線：テータ核の変換と第VI部・第VII部への展望）
<!--ref:riemann-1859#thm-24-1|定理 {n}.1-->[定理 24.1](#thm-24-1)<!--/ref-->のからくりをもう一度眺めてみてください。

- **空間側の関数**
  1次元格子$\mathbb{Z}$上のガウス和$\theta(x) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 x}$は$\theta(1/x) = \sqrt{x}\,\theta(x)$という反転対称性を持ちます。
- **メリン積分による変換**
  この$\theta(x)$から極成分を引いて核$x^{s/2}$と積分することで、$\zeta(s)$の完備化関数$\xi(s)$が現れ、テータ反転の対称性がそのまま$\xi(s) = \xi(1 - s)$へ翻訳されました。

このテータ反転の原理は、第V部（<!--ch:gauss-sums-functional-eq-->[第40章](../outline.md#ch-gauss-sums-functional-eq)<!--/ch-->）で原始指標の指標付きテータ反転とディリクレ$L$関数の関数等式を生み、さらに第VI部（<!--ch:lattice-theta-poincare-->[第46章](../outline.md#ch-lattice-theta-poincare)<!--/ch-->）で多次元ポアソン和公式による格子テータ級数の変換法則へと一般化されます。そして第VII部（<!--ch:cm-theta-behrend..main-inequality-->[第47章](../outline.md#ch-cm-theta-behrend)〜[第52章](../outline.md#ch-main-inequality)<!--/ch-->）では、2026年11月20日に公表されたレヴェント・アルポゲらの概説ノート（[`[Alp26]`](../references/bibliography.md#bib-alp26)）および短縮版（[`[Ser26]`](../references/bibliography.md#bib-ser26)）が柱に据える、ユニタリ群間の**連鎖テータリフト**（chained theta lifts、<!--ch:theta-lifts-->[第49章](../outline.md#ch-theta-lifts)<!--/ch-->）へと発展します。もちろん第VII部の証明にはCM体の不活性素数や外部定理の引用を含む有限次元空間上の議論が加わりますが、テータ核の変換と対称性から数論的情報を引き出すという着想の遠い出発点として、1859年のリーマンのこの第2証明を心に留めておきましょう。
:::

---

<a id="sec-24-3"></a>
## §24.3 $\Pi_0(x)$の明示公式とリーマンの近似関数$R(x)$（原論文後半）

::: prereq
### メビウス関数と基本反転恒等式 | <!--ref:arithmetic-abel#prop-1-1|第{n}章 §{n}.2 命題 {n}.1-->[第1章 §1.2 命題 1.1](./ch01-arithmetic-and-abel-summation.md#prop-1-1)<!--/ref-->
乗法畳み込みの逆転公式$\sum_{d \mid n} \mu(d) = [n = 1]$。
### 非自明零点の配置・収束指数・局所密度 | <!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:zeros#thm-16-2|§{n}.2 定理 {n}.2-->[§16.2 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref-->・<!--ref:zeros#thm-16-3|§{n}.3 定理 {n}.3-->[§16.3 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref-->
閉帯$0 \le \beta \le 1$と実軸上の無零点性（$\gamma \ne 0$）、$\sum_\rho \lvert\rho\rvert^{-2} < \infty$、および単位高さの零点個数上界$O(\log T)$。
### 項別積分交換定理 | <!--ref:improper-schwartz#cor-17-1|第{n}章 §{n}.2 系 {n}.1-->[第17章 §17.2 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->
絶対積分の総和有限性と局所一様収束のもとでの無限和と広義積分の交換。
### 打ち切りペロン公式・水平路評価・フォン・マンゴルトの明示公式 | <!--ref:perron-distributions#thm-22-1|第{n}章 §{n}.1 定理 {n}.1-->[第22章 §22.1 定理 22.1](./ch22-perron-formula-and-horizontal-contours.md#thm-22-1)<!--/ref-->・<!--ref:perron-distributions#thm-22-2|§{n}.2 定理 {n}.2-->[§22.2 定理 22.2](./ch22-perron-formula-and-horizontal-contours.md#thm-22-2)<!--/ref-->・<!--ref:perron-distributions#lem-22-2|§{n}.3 補題 {n}.2-->[§22.3 補題 22.2](./ch22-perron-formula-and-horizontal-contours.md#lem-22-2)<!--/ref-->・<!--ref:explicit-formula#thm-23-1|第{n}章 §{n}.2 定理 {n}.1-->[第23章 §23.2 定理 23.1](./ch23-explicit-formula-and-spectrum.md#thm-23-1)<!--/ref-->
一般ディリクレ級数の打ち切りペロン公式、良い高さ$T_*$の水平評価・左半平面評価、および全$x > 1$での$\psi_0(x)$の明示公式。
:::

原論文の後半で、リーマンはいよいよ「与えられた数$x$以下の素数の個数$\pi_0(x)$」そのものを計算する明示公式へ踏み込む。前章のコラムでも触れた通り、リーマンはチェビシェフの$\psi_0(x)$ではなく**素数冪に重み$1/k$を付けた関数**$\Pi_0(x) = \sum'_{p^k \le x} \frac{1}{k}$を経由して$\pi_0(x)$を復元した。まず有限和のメビウス反転と部分積分によって、前章の$\psi_0(x)$の理論とリーマンの$\Pi_0(x)$・$\pi_0(x)$を正確に結び付けよう。

<a id="lem-24-1"></a>
> **補題 24.1（$\Pi_0(x)$と$\pi_0(x)$の有限和メビウス反転、および$\psi_0(x)$との積分変換）**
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

ここで<!--ref:arithmetic-abel#prop-1-1|第{n}章 命題 {n}.1-->[第1章 命題 1.1](./ch01-arithmetic-and-abel-summation.md#prop-1-1)<!--/ref--> (2)より$\sum_{m \mid r} \mu(m)$は$r = 1$のとき$1$、$r \ge 2$のとき$0$であるから、$r = 1$の項$\pi_0(x)$のみが残る（$x = p^{r_0}$の場合も、素数のべき乗の性質から$x^{1/m}$が素数冪になり得るのは$m \mid r_0$のときに限るため、跳びの中点寄与もまったく同じ重み$\sum_{m \mid r_0}\mu(m)$で$r_0 = 1$以外の寄与が消える）。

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

いま、前章で確立した$\psi_0(x)$の明示公式の手法を実パラメータ$v \ge 0$付きの重み和$A_v(x) := \sum'_{n \le x} \Lambda(n)n^{-v}$へ一般化し、$v \in [0, \infty)$にわたって積分することで、1859年のリーマン原論文が提示した$\Pi_0(x)$の明示公式を現代的に再構成し、原文とは異なる定数項$-\log 2$も含めて全$x > 1$で厳密に決める。ただし複素数べきの対数積分$\operatorname{Li}(x^\rho)$を厳密に定義するには、被積分関数$\frac{e^w}{w}$が持つ$w = 0$の極を避ける水平積分路を曖昧さなく指定しておく必要がある<!--mn:mn-24-3-->。

::: margin mn-24-3 | 複素対数積分$\operatorname{Li}(x^\rho)$の厳密定義 | $w = 0$の極を避ける水平積分路
$\rho = \beta + i\gamma$（$\gamma \ne 0$）に対して$\operatorname{Li}(x^\rho)$は多価関数のように書かれることがありますが、被積分関数$\frac{e^w}{w}$は$\mathbb{C} \setminus \{0\}$上で一価正則であり、虚部$\gamma\log x \ne 0$を固定して負の無限遠$-\infty + i\gamma\log x$から$w = 0$の極を避けつつ水平に$\rho\log x$へ至る複素指数積分$E_{\operatorname{sgn}(\gamma)}(\rho\log x)$として一意に定義されます。この水平積分の部分積分から、$\lvert E_\pm(\rho\log x) - \frac{x^\rho}{\rho\log x}\rvert \le \frac{x^\beta}{\gamma^2(\log x)^2}$という明快な誤差評価が即座に得られます。
:::

<a id="thm-24-2"></a>
> **定理 24.2（複素指数積分による$\Pi_0(x)$の明示公式とリーマンの近似関数$R(x)$）**
>
> 1. **複素指数積分$\operatorname{Li}(x^\rho)$の厳密定義と部分積分評価**
>    実軸外の複素数$z = u + iv$（$v \ne 0$）に対して、$w = 0$の極を避ける水平路に沿う複素指数積分を
>
>    $$
>    \begin{aligned}
>    E_{\operatorname{sgn}(v)}(z)
>    &:= \int_{-\infty + iv}^{u + iv} \frac{e^w}{w}\,dw \\
>    &= \int_{-\infty}^{u} \frac{e^{\tau + iv}}{\tau + iv}\,d\tau
>    \end{aligned}
>    $$
>
>    と定め、$x > 1$と非自明零点$\rho = \beta + i\gamma$（$\gamma \ne 0$）に対し$\operatorname{Li}(x^\rho) := E_{\operatorname{sgn}(\gamma)}(\rho\log x)$と定義する。このとき$t > 1$について$\frac{d}{dt}\operatorname{Li}(t^\rho) = \frac{t^{\rho - 1}}{\log t}$が成り立ち、さらに部分積分により
>
>    $$
>    \begin{aligned}
>    \operatorname{Li}(x^\rho) &= \frac{x^\rho}{\rho\log x} + R_\rho(x), \\
>    \bigl\lvert R_\rho(x)\bigr\rvert &\le \frac{x^\beta}{\gamma^2(\log x)^2}
>    \end{aligned}
>    $$
>
>    が成立する。
> 2. **リーマンの$\Pi_0(x)$明示公式（全$x > 1$、定数項$-\log 2$の厳密確定）**
>    すべての実数$x > 1$に対して対称和の極限$\lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \operatorname{Li}(x^\rho)$が存在し、次の等式が成り立つ：
>
>    $$
>    \begin{aligned}
>    \Pi_0(x)
>    &= \operatorname{li}(x) - \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \operatorname{Li}(x^\rho) \\
>    &\quad - \log 2 + \int_x^\infty \frac{dt}{t(t^2 - 1)\log t}.
>    \end{aligned}
>    $$
>
>    注：リーマン原論文[`[Rie1859]`](../references/bibliography.md#bib-rie1859)・英訳[`[Wilk]`](../references/bibliography.md#bib-wilk) p. 8が最終式に記した定数項は原論文の記号で$+\log\xi(0)$、すなわち現代記号の$\log\Xi(0) = \log\xi(\frac{1}{2})$にあたり、本書の定数項$-\log 2$（$= \log\lvert\zeta(0)\rvert$、現代の完備化関数では$\log\xi(0) = \log\frac{1}{2}$）とは異なるため混同してはならない。後世の厳密化としては、フォン・マンゴルトが1895年に$\psi_0(x)$の明示公式を証明し、1905年に零点個数公式$N(T)$の誤差評価を確立した（それぞれ[`[Man1895]`](../references/bibliography.md#bib-man1895), [`[Man1905]`](../references/bibliography.md#bib-man1905)；解説は[`[Edw74]`](../references/bibliography.md#bib-edw74)）。
> 3. **リーマンのグラム級数$R(x)$の収束と滑らかさ**
>    **グラム級数**（Gram series）と呼ばれるべき級数
>
>    $$
>    R(x)
>    := 1 + \sum_{k = 1}^{\infty} \frac{(\log x)^k}{k \cdot k!\,\zeta(k + 1)}
>    $$
>
>    はすべての$x > 0$に対して絶対収束し（任意のコンパクト区間$[a, b] \subset (0, \infty)$上で絶対かつ一様収束し）、$(0, \infty)$上の$C^\infty$級関数を定める。
>
>    注：有限和のメビウス反転（<!--ref:riemann-1859#lem-24-1|補題 {n}.1-->[補題 24.1](#lem-24-1)<!--/ref--> (1)）において$\Pi_0(t)$を主要項$\operatorname{li}(t)$に置き換え、$x > 1$に対して上限$m = \lfloor\log_2 x\rfloor$まで足した**有限和近似**
>
>    $$
>    \sum_{m = 1}^{\lfloor\log_2 x\rfloor} \frac{\mu(m)}{m}\,\operatorname{li}(x^{1/m})
>    $$
>
>    （$1 < x < 2$では空和$= 0$であり、$x \ge 2$で第1項$\operatorname{li}(x)$、$x \ge 4$で第2項$-\frac{1}{2}\operatorname{li}(x^{1/2})$、$x \ge 8$で第3項$-\frac{1}{3}\operatorname{li}(x^{1/3})$が現れる）は$R(x)$とは別の関数である。無限和$\lim_{M \to \infty}\sum_{m=1}^M \frac{\mu(m)}{m}\operatorname{li}(x^{1/m})$が2つの条件収束級数恒等式のもとで$R(x)$と結びつく仕組みは<!--ex:riemann-1859#exr-24-3|問題 24.3-->[問題 24.3](../exercises/ex24.md#exr-24-3)<!--/ex-->で調べる。

**証明.** **(1)** $\tau \le u$上で$\lvert\frac{e^{\tau + iv}}{\tau + iv}\rvert \le \frac{e^\tau}{\lvert v\rvert}$ゆえ広義積分は絶対収束する。部分積分を$[A, u]$（$A < u$）上で実行し$A \to -\infty$とすると、

$$
\begin{aligned}
\int_{-\infty}^{u} \frac{e^{\tau + iv}}{\tau + iv}\,d\tau
&= \left[\frac{e^{\tau + iv}}{\tau + iv}\right]_{-\infty}^{u} + \int_{-\infty}^{u} \frac{e^{\tau + iv}}{(\tau + iv)^2}\,d\tau \\
&= \frac{e^{u + iv}}{u + iv} + \int_{-\infty}^{u} \frac{e^{\tau + iv}}{(\tau + iv)^2}\,d\tau
\end{aligned}
$$

が得られる。$z = \rho\log x$（$u = \beta\log x,\ v = \gamma\log x$）とおくと主項は$\frac{x^\rho}{\rho\log x}$、残余項は

$$
\begin{aligned}
\lvert R_\rho(x)\rvert
&\le \int_{-\infty}^{\beta\log x} \frac{e^\tau}{\gamma^2(\log x)^2}\,d\tau \\
&= \frac{x^\beta}{\gamma^2(\log x)^2}
\end{aligned}
$$

で抑えられる。

次に$E_\pm(z)$が開半平面$H_\pm := \{z \in \mathbb{C} : \pm\operatorname{Im}(z) > 0\}$上で正則かつ$E_\pm'(z) = \frac{e^z}{z}$を満たすことを確認する。任意の2点$z_0 = u_0 + iv_0,\ z = u + iv \in H_\pm$に対し、$\delta := \min(\lvert v_0\rvert, \lvert v\rvert) > 0$とおく。十分大きい$R > \max(\lvert u_0\rvert, \lvert u\rvert)$をとると、水平線分$[-R + iv_0, z_0]$、線分$[z_0, z]$、水平線分$[z, -R + iv]$、および**左端を結ぶ垂直線分$[-R + iv, -R + iv_0]$**から成る閉折れ線は全体が$\{\pm\operatorname{Im}(w) \ge \delta\}$に収まって極$w = 0$を含まないため、コーシーの積分定理（<!--ref:cauchy-integral#thm-6-2|第{n}章 定理 {n}.2-->[第6章 定理 6.2](./ch06-cauchy-integral-and-analyticity.md#thm-6-2)<!--/ref-->）よりその周回積分は$0$である。左端の垂直線分$w = -R + iy$（$y$は$v$と$v_0$の間）上では$\lvert\frac{e^w}{w}\rvert \le \frac{e^{-R}}{\delta}$ゆえ、その積分の絶対値は

$$
\begin{aligned}
\left\lvert\int_{-R + iv}^{-R + iv_0} \frac{e^w}{w}\,dw\right\rvert
&\le \frac{\lvert v - v_0\rvert}{\delta}\,e^{-R} \\
&\xrightarrow{R \to \infty} 0
\end{aligned}
$$

と消滅する。したがって$R \to \infty$とすれば$E_\pm(z) - E_\pm(z_0) = \int_{z_0}^z \frac{e^w}{w}\,dw$が得られ、$E_\pm$は$H_\pm$上で正則かつ$E_\pm'(z) = \frac{e^z}{z}$である。よって連鎖律から、すべての$t > 1$に対し$\frac{d}{dt}\operatorname{Li}(t^\rho) = \frac{d}{dt}E_{\operatorname{sgn}(\gamma)}(\rho\log t) = \frac{e^{\rho\log t}}{\rho\log t}\cdot\frac{\rho}{t} = \frac{t^{\rho - 1}}{\log t}$を得る。

**(2)** 任意の実数$x > 1$を固定する。まず実パラメータ$v \ge 0,\ v \ne 1$を固定して重み付き階段和

$$
A_v(x) := \sum_{n \le x}{}' \Lambda(n)\,n^{-v}
$$

の明示公式を導き、続いて両辺を$v \in [0, \infty)$で積分することで、$1 < x < 2$を含めすべての$x > 1$に対して定数項$-\log 2$まで一挙に確定させよう。

**ステップ1（$A_v(x)$の打ち切りペロン公式と変数置換）.**
実数$v \ge 0,\ v \ne 1$を固定する。係数$a_n := \Lambda(n)n^{-v}$のディリクレ級数は$\operatorname{Re}(w) > 1 - v$（とくに$c := 2$）で絶対収束して$F_v(w) = \sum_{n=1}^\infty \Lambda(n)n^{-(w + v)} = -\frac{\zeta'(w + v)}{\zeta(w + v)}$に一致する。<!--ref:perron-distributions#thm-22-1|第{n}章 定理 {n}.1-->[第22章 定理 22.1](./ch22-perron-formula-and-horizontal-contours.md#thm-22-1)<!--/ref--> (1)を$c = 2$および係数$a_n = \Lambda(n)n^{-v}$に適用すると、任意の$T \ge 2$に対して

$$
\begin{aligned}
A_v(x)
&= \frac{1}{2\pi i}\int_{2 - iT}^{2 + iT} \left(-\frac{\zeta'(w + v)}{\zeta(w + v)}\right)\frac{x^w}{w}\,dw \\
&\quad + E_v(x, T)
\end{aligned}
$$

が成り立つ。固定した$x > 1$に対して$\delta_x := \min\{\lvert\log(x/n)\rvert : n \ge 2,\ n \ne x\} > 0$（$1 < x < 2$では$\delta_x = \log(2/x) > 0$）ゆえ、誤差項は

$$
\begin{aligned}
\bigl\lvert E_v(x, T)\bigr\rvert
&\le \frac{x^2}{\pi T\delta_x}\sum_{n = 2}^{\infty} \frac{\Lambda(n)}{n^{2 + v}} \\
&\quad + \frac{2\Lambda(x)x^{-v}}{\pi T} \\
&= O_{x, v}\!\left(\frac{1}{T}\right)
\end{aligned}
$$

（$x \notin \mathbb{N}$のとき$\Lambda(x) := 0$）と抑えられる。ここで積分の変数を$s = w + v$（すなわち$w = s - v$）と置換すれば、積分路は直線$\operatorname{Re}(s) = v + 2$に移って

$$
\begin{aligned}
A_v(x)
&= \frac{1}{2\pi i}\int_{v + 2 - iT}^{v + 2 + iT} \left(-\frac{\zeta'(s)}{\zeta(s)}\right)\frac{x^{s - v}}{s - v}\,ds \\
&\quad + O_{x, v}\!\left(\frac{1}{T}\right)
\end{aligned}
$$

を得る。

**ステップ2（長方形移動による$A_v(x)$の明示公式）.**
任意の$T \ge 2$に対し<!--ref:perron-distributions#thm-22-2|第{n}章 定理 {n}.2-->[第22章 定理 22.2](./ch22-perron-formula-and-horizontal-contours.md#thm-22-2)<!--/ref--> (2)の良い高さ$T_* \in (T, T + 1)$をとり、ステップ1を高さ$T_*$で適用する（$T_* \asymp T$ゆえ誤差は依然$O_{x, v}(1/T)$）。任意の自然数$K \in \mathbb{N}$に対して、右辺$\operatorname{Re}(s) = v + 2$、左辺$\operatorname{Re}(s) = -(2K + 1)$、上下の水平辺$\operatorname{Im}(s) = \pm T_*$で囲まれた正の向きの長方形$\Gamma_{K, T_*}^v$を考え、被積分関数$g_v(s) := \bigl(-\frac{\zeta'(s)}{\zeta(s)}\bigr)\frac{x^{s - v}}{s - v}$に留数定理（<!--ref:residues#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-laurent-series-and-residues.md#thm-8-3)<!--/ref-->）を適用する。

$v \ge 0,\ v \ne 1$であり、さらに<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)より実軸$[0, \infty)$上に$\zeta(s)$の零点はないため、$\Gamma_{K, T_*}^v$の境界上に極はなく、内部の特異点はすべて1位の極（または$s = v$での可除特異点）に限られる（$v = 1$のときだけ$s = 1$と$s = v$の2つの極が合流して2位の極になる）。各特異点の留数は次の通りである：

- $s = 1$：$-\frac{\zeta'(s)}{\zeta(s)} = \frac{1}{s - 1} + O(1)$より留数$\dfrac{x^{1 - v}}{1 - v}$。
- $s = v$：$-\frac{\zeta'(s)}{\zeta(s)}$は$s = v$で正則ゆえ$s = v$は単純極の候補である（仮に対数微分$-\frac{\zeta'(v)}{\zeta(v)}$が$0$なら可除特異点となって留数$0$となるが、いずれの場合も以下の留数式は同じ$-\dfrac{\zeta'(v)}{\zeta(v)}$で与えられる）。
- 非自明零点$\rho = \beta + i\gamma$（$\lvert\gamma\rvert < T_*$）：$\gamma \ne 0$ゆえ$\rho \ne v$であり、$\rho$の重複度を$m_\rho$とすれば留数は$-\dfrac{m_\rho x^{\rho - v}}{\rho - v}$となる（以下の零点和では重複度込みで数えることにより$-\dfrac{x^{\rho - v}}{\rho - v}$の和として表す）。
- 自明零点$s = -2k$（$1 \le k \le K$）：<!--ref:functional-equation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-functional-equation-and-xi.md#thm-13-1)<!--/ref-->より単純零点ゆえ、留数$-\dfrac{x^{-2k - v}}{-2k - v} = +\dfrac{x^{-2k - v}}{2k + v}$。

残りの3辺の積分を<!--ref:perron-distributions#lem-22-2|第{n}章 補題 {n}.2-->[第22章 補題 22.2](./ch22-perron-formula-and-horizontal-contours.md#lem-22-2)<!--/ref-->の証明と同様に評価しよう：

- **左垂直辺**
  $s = -(2K + 1) + it$（$-T_* \le t \le T_*$）では$v \ge 0$より$\lvert s - v\rvert \ge 2K + 1 + v \ge 2K + 1$。同補題の証明で得た$\lvert\zeta'(s)/\zeta(s)\rvert \le C_2\log(\lvert s\rvert + 2)$（ここで$\lvert s\rvert \le 2K + 1 + T_*$）より、左垂直辺の積分の絶対値は高々$\frac{C_2 T_*}{\pi(2K + 1)}\log(2K + 3 + T_*)x^{-(2K + 1) - v}$となり、固定した$x > 1$に対し$K \to \infty$で$0$に収束する。
- **上下の水平辺**
  $[-(2K + 1), v + 2] \pm i T_*$では全区間で分母は$\lvert s - v\rvert \ge T_* > T$を満たす。
  - $\sigma \in [-(2K + 1), -1]$では同補題の証明と同じく$\lvert\zeta'(s)/\zeta(s)\rvert \le C_2(\log(3T) + \lvert\sigma\rvert)$より、$u = -\sigma \ge 1$として$\frac{C_2 x^{-v}}{2\pi T}\int_1^\infty (\log(3T) + u)x^{-u}\,du = O_{x, v}\!\left(\frac{\log T}{T}\right)$（$K$に依らず一様）。
  - $\sigma \in [-1, 2]$では<!--ref:perron-distributions#thm-22-2|第{n}章 定理 {n}.2-->[第22章 定理 22.2](./ch22-perron-formula-and-horizontal-contours.md#thm-22-2)<!--/ref--> (2)より$\lvert\zeta'(s)/\zeta(s)\rvert \le C_1(\log T)^2$ゆえ、$\frac{C_1(\log T)^2 x^{-v}}{2\pi T}\int_{-1}^2 x^\sigma\,d\sigma = O_{x, v}\!\left(\frac{(\log T)^2}{T}\right)$。
  - $\sigma \in [2, v + 2]$（$v > 0$のとき）では$\lvert\zeta'(s)/\zeta(s)\rvert \le \sum_{n=2}^\infty \Lambda(n)n^{-2} = -\frac{\zeta'(2)}{\zeta(2)}$と有界であるから、$\frac{1}{2\pi T}\bigl(-\frac{\zeta'(2)}{\zeta(2)}\bigr)\int_2^{v + 2} x^{\sigma - v}\,d\sigma \le \frac{1}{2\pi T}\bigl(-\frac{\zeta'(2)}{\zeta(2)}\bigr)\frac{x^2}{\log x} = O_x\!\left(\frac{1}{T}\right)$。

したがってまず$K \to \infty$をとると左垂直辺は消え、自明零点和は$\sum_{k=1}^\infty \frac{x^{-2k - v}}{2k + v}$に絶対収束する。さらに$T < \lvert\gamma\rvert < T_* < T + 1$の端の零点は<!--ref:zeros#thm-16-3|第{n}章 定理 {n}.3-->[第16章 定理 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-3)<!--/ref--> (3)より$O(\log T)$個以下であり、各項は$0 \le \beta \le 1$および$\lvert\rho - v\rvert \ge \lvert\gamma\rvert > T$ゆえ$\lvert x^{\rho - v}/(\rho - v)\rvert \le x^{1 - v}/T$で抑えられるため、和の範囲を$\lvert\gamma\rvert \le T$に戻す誤差は$O_{x, v}\!\left(\frac{\log T}{T}\right)$に収まる。最後に$T \to \infty$の極限をとれば、すべての$v \ge 0,\ v \ne 1$に対して

$$
\begin{aligned}
A_v(x)
&= \frac{x^{1 - v}}{1 - v} - \frac{\zeta'(v)}{\zeta(v)} \\
&\quad - \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \frac{x^{\rho - v}}{\rho - v}
+ \sum_{k = 1}^{\infty} \frac{x^{-2k - v}}{2k + v}
\end{aligned}
$$

が成立する（とくに$v = 0$のとき<!--ref:explicit-formula#thm-23-1|第{n}章 定理 {n}.1-->[第23章 定理 23.1](./ch23-explicit-formula-and-spectrum.md#thm-23-1)<!--/ref-->に一致する）。

**ステップ3（$v \in [0, \infty)$での積分と各項の厳密評価）.**
任意の$\varepsilon \in (0, \frac{1}{2})$と$V > 2$をとり、ステップ2の等式の両辺を$v = 1$の前後を対称に抜いた区間$I_{\varepsilon, V} := [0, 1 - \varepsilon] \cup [1 + \varepsilon, V]$上で積分し、まず$\varepsilon \to 0+$、次に$V \to \infty$の極限をとる。各項を順に調べよう：

1. **左辺$A_v(x)$の積分**
   固定した$x > 1$に対して$A_v(x) = \sum'_{2 \le n \le x}\Lambda(n)n^{-v}$は有限和（$1 < x < 2$では恒等的に$0$）かつ各$n \ge 2$で$\int_0^\infty n^{-v}\,dv = \frac{1}{\log n}$であるから、

   $$
   \begin{aligned}
   \lim_{V \to \infty}\lim_{\varepsilon \to 0+} \int_{I_{\varepsilon, V}} A_v(x)\,dv
   &= \int_0^\infty A_v(x)\,dv \\
   &= \sum_{2 \le n \le x}{}' \frac{\Lambda(n)}{\log n} \\
   &= \Pi_0(x).
   \end{aligned}
   $$

2. **第1項$\frac{x^{1 - v}}{1 - v}$の積分（主値$\operatorname{li}(x)$の出現）**
   置換$t = x^{1 - v}$（$\log t = (1 - v)\log x,\ \frac{x^{1 - v}}{1 - v}\,dv = -\frac{dt}{\log t}$）を行うと、

   $$
   \int_{I_{\varepsilon, V}} \frac{x^{1 - v}}{1 - v}\,dv
   = \int_{x^{1 - V}}^{x^{-\varepsilon}} \frac{dt}{\log t}
   + \int_{x^{\varepsilon}}^{x} \frac{dt}{\log t}
   $$

   となる。ここで穴$(x^{-\varepsilon}, x^\varepsilon)$の両幅$\delta_-(\varepsilon) := 1 - x^{-\varepsilon}$と$\delta_+(\varepsilon) := x^\varepsilon - 1$は$\delta_-(\varepsilon) < \delta_+(\varepsilon)$かつ比$\frac{\delta_+(\varepsilon)}{\delta_-(\varepsilon)} = x^\varepsilon \xrightarrow{\varepsilon \to 0+} 1$を満たす。実際、$\eta := \delta_-(\varepsilon) = 1 - x^{-\varepsilon}$とおき、すべての$t > 1$で成り立つ初等不等式$\log t = -\log\!\bigl(1 - \frac{t - 1}{t}\bigr) \ge \frac{t - 1}{t}$（すなわち$\frac{1}{\log t} \le \frac{t}{t - 1}$）を用いると、

   $$
   \begin{aligned}
   0
   < \int_{1 + \eta}^{x^\varepsilon} \frac{dt}{\log t}
   &\le x^\varepsilon \int_{1 + \eta}^{x^\varepsilon} \frac{dt}{t - 1} \\
   &= x^\varepsilon \log\!\left(\frac{x^\varepsilon - 1}{1 - x^{-\varepsilon}}\right) \\
   &= \varepsilon x^\varepsilon \log x
   \xrightarrow{\varepsilon \to 0+} 0
   \end{aligned}
   $$

   である。したがって$\varepsilon \to 0+$の極限は標準の対称主値と完全に一致し、続けて$V \to \infty$（$x^{1 - V} \to 0+$）をとれば、

   $$
   \begin{aligned}
   \lim_{V \to \infty}\lim_{\varepsilon \to 0+} \int_{I_{\varepsilon, V}} \frac{x^{1 - v}}{1 - v}\,dv
   &= \mathrm{p.v.}\int_0^x \frac{dt}{\log t} \\
   &= \operatorname{li}(x).
   \end{aligned}
   $$

3. **第2項$-\frac{\zeta'(v)}{\zeta(v)}$の積分（定数項$-\log 2$の確定）**
   <!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)および<!--ref:continuation#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref-->より$[0, 1)$上で$\zeta(v) < 0$、また$(1, \infty)$上で$\zeta(v) = \sum_{n=1}^\infty n^{-v} > 1 > 0$であって$[0, 1) \cup (1, \infty)$上に零点はない。よって各区間で$-\frac{\zeta'(v)}{\zeta(v)} = \frac{d}{dv}\bigl(-\log\lvert\zeta(v)\rvert\bigr)$を積分すると、

   $$
   \begin{aligned}
   \int_{I_{\varepsilon, V}} \left(-\frac{\zeta'(v)}{\zeta(v)}\right)dv
   &= \Bigl[-\log\lvert\zeta(v)\rvert\Bigr]_0^{1 - \varepsilon}
   + \Bigl[-\log\lvert\zeta(v)\rvert\Bigr]_{1 + \varepsilon}^{V} \\
   &= \log\lvert\zeta(0)\rvert - \log\zeta(V) \\
   &\quad + \log\left\lvert\frac{\zeta(1 + \varepsilon)}{\zeta(1 - \varepsilon)}\right\rvert.
   \end{aligned}
   $$

   <!--ref:identity-continuation#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](./ch07-identity-theorem-and-zeta-extension.md#thm-7-5)<!--/ref--> (3)の単純極$\lim_{s \to 1}(s - 1)\zeta(s) = 1$より、$v = 1$の両側で

   $$
   \begin{aligned}
   \left\lvert\frac{\zeta(1 + \varepsilon)}{\zeta(1 - \varepsilon)}\right\rvert
   &= \left\lvert\frac{\varepsilon\,\zeta(1 + \varepsilon)}{(-\varepsilon)\,\zeta(1 - \varepsilon)}\right\rvert \\
   &\xrightarrow{\varepsilon \to 0+} 1
   \end{aligned}
   $$

   となって極の対数発散が相殺する。さらに<!--ref:continuation#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref-->より$\zeta(0) = -\frac{1}{2}$ゆえ$\log\lvert\zeta(0)\rvert = -\log 2$であり、<!--ref:zeta-euler#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref--> (1)より$\lim_{V \to \infty}\zeta(V) = 1$ゆえ$\lim_{V \to \infty}\log\zeta(V) = 0$となる。以上より

   $$
   \lim_{V \to \infty}\lim_{\varepsilon \to 0+} \int_{I_{\varepsilon, V}} \left(-\frac{\zeta'(v)}{\zeta(v)}\right)dv
   = -\log 2.
   $$

4. **第3項（非自明零点の和）の積分**
   すべての非自明零点$\rho = \beta + i\gamma$とすべての$v \ge 0$に対して$\frac{1}{\rho - v} = \frac{1}{\rho} + \frac{v}{\rho(\rho - v)}$と分解する。まず<!--ref:explicit-formula#thm-23-1|第{n}章 定理 {n}.1-->[第23章 定理 23.1](./ch23-explicit-formula-and-spectrum.md#thm-23-1)<!--/ref--> (1)より、$v$に依らない対称和の極限$S_0(x) := \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\frac{x^\rho}{\rho}$は有限値として存在する。一方、第2の部分の一般項$u_\rho(v) := \frac{v x^{\rho - v}}{\rho(\rho - v)}$を評価しよう。<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)よりすべての非自明零点は$0 \le \beta \le 1$かつ$\gamma \ne 0$を満たす。また<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (1)より非自明零点は少なくとも1つ存在するので、1つ選んで$\rho_* = \beta_* + i\gamma_*$とおき$H := \lvert\gamma_*\rvert > 0$とする。有界閉領域$[0, 1] \times [-H, H]$内の零点は零点の孤立性（<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref-->）より有限個かつ$\rho_*$を含むため非空であり、その高さ以下の有限個の中で最小をとることで正の最小値$\gamma_0 := \min_{\lvert\gamma\rvert \le H}\lvert\gamma\rvert = \min_\rho \lvert\gamma\rvert > 0$が存在する。ゆえに$c_* := \min\!\bigl(\frac{1}{\sqrt{2}}, \frac{\gamma_0}{\sqrt{2}}\bigr) > 0$とおくと、すべての$\rho$とすべての$v \ge 0$に対して$\lvert\rho - v\rvert \ge \lvert\gamma\rvert \ge c_*\lvert\rho\rvert$が成り立つ。これと$\lvert x^\rho\rvert = x^\beta \le x$より、すべての$v \ge 0$で

   $$
   \bigl\lvert u_\rho(v)\bigr\rvert
   \le \frac{x}{c_*}\,\frac{v x^{-v}}{\lvert\rho\rvert^2}.
   $$

   ここで<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (1)より$\sum_\rho \lvert\rho\rvert^{-2} < \infty$、また$\int_0^\infty v x^{-v}\,dv = \frac{1}{(\log x)^2}$かつ$[0, \infty)$上で$v x^{-v} \le \frac{1}{e\log x}$であるから、

   $$
   \begin{aligned}
   \sum_{\rho} \int_0^\infty \bigl\lvert u_\rho(v)\bigr\rvert\,dv
   &\le \frac{x}{c_*(\log x)^2}\sum_{\rho} \frac{1}{\lvert\rho\rvert^2} \\
   &< \infty
   \end{aligned}
   $$

   であり、同時に級数$\sum_\rho u_\rho(v)$は$[0, \infty)$全体（とくに任意の有界閉区間上）で絶対かつ一様収束して連続関数を定める。よってすべての$v \ge 0$で

   $$
   \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \frac{x^{\rho - v}}{\rho - v}
   = x^{-v}S_0(x) + \sum_{\rho} u_\rho(v)
   $$

   は$[0, \infty)$上の連続かつ絶対可積分な関数となり（$v = 1$に特異点はない）、$I_{\varepsilon, V}$上の積分の2段階極限$\lim_{V\to\infty}\lim_{\varepsilon\to 0+}$は通常の広義積分$\int_0^\infty$に一致する。第2項に<!--ref:improper-schwartz#cor-17-1|第{n}章 系 {n}.1-->[第17章 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->を適用して無限和と積分を交換すると、

   $$
   \begin{aligned}
   \int_0^\infty \left(\lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\frac{x^{\rho - v}}{\rho - v}\right)dv
   &= \frac{S_0(x)}{\log x} + \sum_{\rho} \int_0^\infty \frac{v x^{\rho - v}}{\rho(\rho - v)}\,dv \\
   &= \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \biggl(\int_0^\infty \frac{x^{\rho - v}}{\rho}\,dv \\
   &\qquad + \int_0^\infty \frac{v x^{\rho - v}}{\rho(\rho - v)}\,dv\biggr) \\
   &= \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \int_0^\infty \frac{x^{\rho - v}}{\rho - v}\,dv.
   \end{aligned}
   $$

   各零点$\rho = \beta + i\gamma$の積分において$w = (\rho - v)\log x$（$\tau = (\beta - v)\log x$は$\beta\log x$から$-\infty$へ動き、$\frac{dv}{\rho - v} = -\frac{dw}{w}$）と変数変換すれば、

   $$
   \begin{aligned}
   \int_0^\infty \frac{x^{\rho - v}}{\rho - v}\,dv
   &= \int_{-\infty + i\gamma\log x}^{\rho\log x} \frac{e^w}{w}\,dw \\
   &= E_{\operatorname{sgn}(\gamma)}(\rho\log x) \\
   &= \operatorname{Li}(x^\rho)
   \end{aligned}
   $$

   となる。したがって元の式のマイナス符号と合わせて$-\lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T}\operatorname{Li}(x^\rho)$を得る（極限の存在も同時に従う）。

5. **第4項（自明零点項）の積分**
   各$k \ge 1$と$v \ge 0$に対して正の連続関数$w_k(v) := \frac{x^{-2k - v}}{2k + v}$を考える。$[0, \infty)$上で$0 < w_k(v) \le \frac{x^{-2k}}{2k}x^{-v} \le x^{-2k}$かつ$\sum_{k=1}^\infty x^{-2k} = \frac{1}{x^2 - 1} < \infty$ゆえ、級数$\sum_{k=1}^\infty w_k(v)$は$[0, \infty)$上で一様収束して連続であり、さらに$\sum_{k=1}^\infty \int_0^\infty w_k(v)\,dv \le \sum_{k=1}^\infty \frac{x^{-2k}}{2k\log x} = -\frac{\log(1 - x^{-2})}{2\log x} < \infty$である。また各項の積分で変数変換$t = x^{1 + v/(2k)}$（$v = 0 \implies t = x,\ v \to \infty \implies t \to \infty,\ \log t = \frac{2k + v}{2k}\log x,\ \frac{dt}{t} = \frac{\log x}{2k}\,dv,\ t^{-2k} = x^{-2k - v}$）を行えば、

   $$
   \int_0^\infty \frac{x^{-2k - v}}{2k + v}\,dv
   = \int_x^\infty \frac{t^{-2k - 1}}{\log t}\,dt.
   $$

   $t \in [x, \infty)$上でも$0 < \frac{t^{-2k - 1}}{\log t} \le \frac{x^{-2k - 1}}{\log x}$ゆえ一様収束し、かつ絶対積分の総和は上と同じ有限値である。したがって<!--ref:improper-schwartz#cor-17-1|第{n}章 系 {n}.1-->[第17章 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->を2度適用し、幾何級数の和$\sum_{k=1}^\infty t^{-2k - 1} = \frac{t^{-3}}{1 - t^{-2}} = \frac{1}{t(t^2 - 1)}$を代入すれば、

   $$
   \begin{aligned}
   \int_0^\infty \left(\sum_{k = 1}^{\infty} \frac{x^{-2k - v}}{2k + v}\right)dv
   &= \sum_{k = 1}^{\infty} \int_x^\infty \frac{t^{-2k - 1}}{\log t}\,dt \\
   &= \int_x^\infty \left(\sum_{k = 1}^{\infty} t^{-2k - 1}\right)\frac{dt}{\log t} \\
   &= \int_x^\infty \frac{dt}{t(t^2 - 1)\log t} > 0
   \end{aligned}
   $$

   を得る（正の積分として符号も確定する）。

以上1〜5を合算することで、すべての$x > 1$に対して(2)の明示公式と定数項$-\log 2$が完全に証明された。

**(3)** すべての整数$k \ge 1$に対して$\zeta(k + 1) = \sum_{n=1}^\infty n^{-k - 1} > 1$であるから、各$x > 0$に対して

$$
\left\lvert \frac{(\log x)^k}{k \cdot k!\,\zeta(k + 1)}\right\rvert
\le \frac{\lvert\log x\rvert^k}{k!}
$$

が成り立つ。任意の有界閉区間$[a, b] \subset (0, \infty)$上で$L := \max(\lvert\log a\rvert, \lvert\log b\rvert) < \infty$とおくと$\sum_{k=1}^\infty \frac{L^k}{k!} = e^L - 1 < \infty$であるから、ワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref--> (1)）により、$u = \log x$に関するべき級数$1 + \sum_{k=1}^\infty \frac{u^k}{k\cdot k!\,\zeta(k+1)}$は$\mathbb{R}$の任意の有界閉区間上で絶対かつ一様収束し、収束半径$\infty$のべき級数として$u \in \mathbb{R}$の$C^\infty$級関数を定める。合成$u = \log x \in C^\infty((0, \infty))$より、グラム級数$R(x)$は$(0, \infty)$上で絶対収束し、$C^\infty((0, \infty))$級である。

なお有限和近似$\sum_{m=1}^{\lfloor\log_2 x\rfloor} \frac{\mu(m)}{m}\operatorname{li}(x^{1/m})$は$R(x)$とは異なる関数であるが、その第2項$-\frac{1}{2}\operatorname{li}(x^{1/2})$はたとえば$x = 10^6$で$-\frac{1}{2}\operatorname{li}(10^3) \approx -88.8$のように負の大きな補正項として働く（こうした補正項の存在が、小さい$x$の範囲で$\pi(x) < \operatorname{li}(x)$が観察されやすい一つの発見的な目安になる。ただし非自明零点の和が振動するため、どの$x$でも常に近似が改善されることや$\pi(x) - \operatorname{li}(x)$の符号の偏りが常に消えることは保証されない）。$\blacksquare$

<a id="fig-24-01"></a>
::: figure fig-24-01 対話型図解 24.1：$\pi(x)$、$\operatorname{li}(x)$（主値）、およびリーマンの近似関数$R(x)$の比較
1. 比較区間を小規模$[10, 1000]$（$\pi(x)$は篩による右連続の厳密階段、誤差は素数位置で跳ぶ折れ線近似）、中規模$[10^2, 10^5]$（等間隔201標本）、対数スケール$[10^2, 10^6]$（既定・対数等間隔201標本）で切り替え、実際の素数個数$\pi(x)$に対して、実主値$\operatorname{li}(x)$、2項近似$\operatorname{li}_2(x) = \operatorname{li}(x) - \frac{1}{2}\operatorname{li}(\sqrt{x})$、およびリーマンのグラム級数$R(x)$（いずれも45項打切り近似）がこの有限範囲でどのように追尾するかを比較しよう。
2. 座標軸モードを「絶対値グラフ（左：個数 / 右：誤差）」と「誤差プロット（左：全体 / 右：ゼロ近傍拡大、または2項近似と$R(x)$非表示時は$\operatorname{li}(x)$の相対誤差を百分率で表示）」で切り替え、すべて$\text{近似}(x) - \pi(x)$の符号で統一した差と$\pi(x)$で割った相対誤差を調査点$x_0$で読み取ろう。観察範囲での$-\frac{1}{2}\operatorname{li}(\sqrt{x})$水準の偏りと$R(x) - \pi(x)$のゼロ軸近傍の振動を確認できるが、有限範囲と45項近似による数値実験であり、すべての$x$での改善や偏りの継続を保証するものではない（厳密な証明の代わりにはならない）。
:::

---

<a id="sec-24-4"></a>
## §24.4 原論文の総括と167年残されたミッシングリンク

1859年の原論文（全集第2版で約8ページ分、[`[Rie1859]`](../references/bibliography.md#bib-rie1859), [`[Wilk]`](../references/bibliography.md#bib-wilk)）の中で、**原論文が与えた導出**と、**将来の解析学へ託した宿題**、そして**今日への到達点**を誤解なく区別して整理しておこう：

1. **1859年の原論文が与えた導出**
   ハンケル路による$\zeta(s)$の全平面有理型接続、テータ変換による$\xi(s) = \xi(1 - s)$および整関数対称表示の導出（現代の証明の収束・積分交換の補足を踏まえた定式化が<!--ref:riemann-1859#thm-24-1|定理 {n}.1-->[定理 24.1](#thm-24-1)<!--/ref-->）、および$\frac{\log\zeta(s)}{s}$と$\Pi_0(x)$の接続式。
2. **リーマンが洞察・宣言し、後世の数学者が厳密に埋めたこと（1893–1932年）**
   - $\xi(s)$のアダマール因数分解（<!--ch:hadamard-product-->[第15章](./ch15-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）：1893年、**ジャック・アダマール**（[`[Had1893]`](../references/bibliography.md#bib-had1893)）が整関数の位数理論で完全証明。
   - 零点個数公式$N(T)$（<!--ch:zeros-->[第16章](./ch16-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）と明示公式（<!--ch:explicit-formula-->[第23章](./ch23-explicit-formula-and-spectrum.md)<!--/ch-->・本章<!--ref:riemann-1859#thm-24-2|定理 {n}.2-->[定理 24.2](#thm-24-2)<!--/ref-->）：**ハンス・フォン・マンゴルト**（1895年[`[Man1895]`](../references/bibliography.md#bib-man1895), 1905年[`[Man1905]`](../references/bibliography.md#bib-man1905)；解説[`[Edw74]`](../references/bibliography.md#bib-edw74)）が1895年に$\psi_0(x)$の明示公式を証明し、1905年に$N(T)$の誤差評価を確立した（なお本章の$\Pi_0(x)$明示公式の定数項$-\log 2$は原論文の$+\log\xi(0) = \log\Xi(0)$とは異なるため混同しないよう注意を要する）。
   - 数値計算の舞台裏（リーマン＝ジーゲル公式）：1932年、**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）がゲッティンゲン大学のリーマン遺稿（*Nachlass*）から鞍点法に基づく漸近計算公式を復元・証明（[`[Sie1932]`](../references/bibliography.md#bib-sie1932)）。
3. **167年間残されたただ一つの核心：リーマン予想（1859年〜2026年）**
   「$\xi(\frac{1}{2} + it)$の零点がすべて実数である（$\operatorname{Re}(\rho) = \frac{1}{2}$）」というリーマンの予想（*sehr wahrscheinlich*）は、1896年の素数定理の証明（次章<!--ch:pnt-->[第25章](./ch25-pnt-and-classical-wall.md)<!--/ch-->）をもってしても未解決のまま167年間残り続けた。そして**2026年11月20日**に**レヴェント・アルポゲ**（Levent Alpöge）らがリーマン予想およびディリクレ$L$関数の一般化リーマン予想に対するLean 4形式証明と概説ノートを公表し（[`[Alp26]`](../references/bibliography.md#bib-alp26)）、コミュニティの整理リポジトリ（[`[LeanComm26]`](../references/bibliography.md#bib-leancomm26)）やLean FRO & Mathlib Initiativeの共同声明（[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)）、さらには独立した証明チェッカーによる機械検証（[`[Sut26]`](../references/bibliography.md#bib-sut26)）が報告された。一方で、クレイ数学研究所（CMI）の2026年12月4日の公式声明およびミレニアム懸賞問題の公式規定（[`[CMI26]`](../references/bibliography.md#bib-cmi26)）が明示する通り、形式証明の公開とLean 4カーネル・独立チェッカーによる機械検証の報告は、人間の数学者による深い数学的理解・書き直し、査読付き学術誌での出版と査読、ならびにCMIによるミレニアム懸賞問題の正式認定とは厳密に区別される段階にある。

---

<a id="sec-24-5"></a>
## §24.5 演習問題

原論文の対称テータ表示・$\log\zeta(s)$のメリン変換・グラム級数の再配列構造・そして自明零点積分項の漸近挙動を手計算で確かめよう。解答は各問のリンク先にある折りたたみ欄を参照せよ。

1. **問題 24.1（証明｜★★☆）**
   <!--ref:riemann-1859#thm-24-1|定理 {n}.1-->[定理 24.1](#thm-24-1)<!--/ref--> (2)の積分表示において$s = \frac{1}{2} + it$（$t \in \mathbb{R}$）を代入し、$\Xi(t) := \xi(\frac{1}{2} + it)$が実数$t$に対して実数値をとる偶関数であること（したがって奇数階導関数がすべて$\xi^{(2k + 1)}(\frac{1}{2}) = 0$）、および$t = 0$で$\xi(\frac{1}{2}) = \Xi(0) > 0$であることを直接積分表示から確かめよ（<!--ex:riemann-1859#exr-24-1|問題 24.1-->[問題 24.1](../exercises/ex24.md#exr-24-1)<!--/ex-->）。
2. **問題 24.2（証明｜★★☆）**
   $\operatorname{Re}(s) > 1$のすべての$s$に対して、リーマン原論文が$\Pi_0(x)$を取り出す出発点とした関係式$\frac{\log\zeta(s)}{s} = \int_1^\infty \Pi_0(x)x^{-s - 1}\,dx$（および$\frac{\log\zeta(s)}{s} = \int_0^\infty \Pi_0(e^u)e^{-su}\,du$）を、<!--ref:zeta-wall#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-log-derivative-and-real-wall.md#thm-4-1)<!--/ref--> (3)（実軸$s > 1$）と一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）を併用して厳密に導け（<!--ex:riemann-1859#exr-24-2|問題 24.2-->[問題 24.2](../exercises/ex24.md#exr-24-2)<!--/ex-->）。
3. **問題 24.3（計算・評価｜★★☆）**
   $x > 1$に対し対数積分のべき級数表示$\operatorname{li}(e^u) = \gamma_{\mathrm{E}} + \log u + \sum_{k=1}^\infty \frac{u^k}{k\cdot k!}$を用いて有限和$S_M(x) := \sum_{m=1}^M \frac{\mu(m)}{m}\operatorname{li}(x^{1/m})$を展開し、2つの条件収束級数$\sum_{m=1}^\infty \frac{\mu(m)}{m} = 0$および$\sum_{m=1}^\infty \frac{\mu(m)\log m}{m} = -1$を追加仮定したもとで、極限$\lim_{M \to \infty} S_M(x)$が<!--ref:riemann-1859#thm-24-2|定理 {n}.2-->[定理 24.2](#thm-24-2)<!--/ref--> (3)のグラム級数$R(x)$に一致することを条件付きで導け（<!--ex:riemann-1859#exr-24-3|問題 24.3-->[問題 24.3](../exercises/ex24.md#exr-24-3)<!--/ex-->）。
4. **問題 24.4（計算・評価｜★★☆）**
   <!--ref:riemann-1859#thm-24-2|定理 {n}.2-->[定理 24.2](#thm-24-2)<!--/ref--> (2)に現れる自明零点積分項$T(x) := \int_x^\infty \frac{dt}{t(t^2 - 1)\log t}$について、すべての$x > 1$で$T(x) > 0$かつ$x \to 1+$で$T(x) \sim \frac{1}{2(x - 1)}$、さらに$x \ge 2$のとき$T(x) = \frac{1}{2x^2\log x} + O\!\left(\frac{1}{x^2(\log x)^2}\right)$となることを示せ（<!--ex:riemann-1859#exr-24-4|問題 24.4-->[問題 24.4](../exercises/ex24.md#exr-24-4)<!--/ex-->）。

---

<a id="col-24-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――1859年・ベルリン学士院での「未完の設計図」とリーマン遺稿の発掘
#### 1. 通信会員選出を記念した短い論文（1859年）

1859年、恩師ディリクレの後任としてゲッティンゲン大学正教授に就任し、ベルリン科学アカデミーの通信会員に選出されたリーマンは、同年11月公刊のアカデミー月報（pp. 671–680；全集第2版pp. 145–153で約8ページ分、CMI公開の自筆稿6頁）に『与えられた数より小さい素数の個数について』（[`[Rie1859]`](../references/bibliography.md#bib-rie1859), [`[Wilk]`](../references/bibliography.md#bib-wilk)）を発表した。

複素関数論・リーマン幾何学・微分方程式論の広範な研究で知られるリーマンが公刊した整数論の論文はこの1編に限られるが、その短い紙幅の中に複素解析と素数分布を結び合わせる解析的整数論の主要課題（解析接続・関数等式・零点分布・明示公式・リーマン予想）が凝縮されている（[`[Edw74]`](../references/bibliography.md#bib-edw74)）。

#### 2. ゲッティンゲンの遺稿から復元された計算手法（1932年）

1866年に39歳でリーマンが没した後、ゲッティンゲン大学図書館所蔵の計算草稿（*Nachlass*）を1932年に精査した**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）は、リーマンが複素積分の鞍点法に通じる漸近展開、すなわち今日**リーマン＝ジーゲル公式**（Riemann–Siegel formula）と呼ばれる計算手法をすでに導出し、最初のいくつかの非自明零点の高さを数値的に手計算していたことを報告・証明した（[`[Sie1932]`](../references/bibliography.md#bib-sie1932), [`[Edw74]`](../references/bibliography.md#bib-edw74)）。リーマンが原論文に記した「*sehr wahrscheinlich*（非常に確からしい）」という言葉と並んで、遺稿には具体的な数値計算の痕跡が残されていたのである。
:::
