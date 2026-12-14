# 第<!--chnum:riemann-1859-->24<!--/chnum-->章 1859年、リーマンの原論文を読み解く——8ページの設計図とミッシングリンク

1859年11月、33歳の誕生日を過ぎたばかりの**ベルンハルト・リーマン**（Bernhard Riemann）が、ベルリン科学アカデミーへの通信会員選出を記念して提出したわずか8ページの論文『与えられた数より小さい素数の個数について』（*Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse*、[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）。

この歴史的短編には、現代の解析的整数論のほとんどすべての種子が詰め込まれている。実に本書第I部〜第III部で私たちが学んできた複素解析のハンケル積分路（<!--ch:continuation-->[第12章](./ch12-hankel-continuation-and-trivial-zeros.md)<!--/ch-->）、関数等式と $\xi(s)$（<!--ch:functional-equation-->[第13章](./ch13-functional-equation-and-xi.md)<!--/ch-->）、零点の個数公式 $N(T)$（<!--ch:zeros-->[第16章](./ch16-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）、ヤコビのテータ変換（<!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->）、そして前章の明示公式（<!--ch:explicit-formula-->[第23章](./ch23-explicit-formula-and-spectrum.md)<!--/ch-->）は、この8ページを読み解くための装備にほかならなかった。

本章では、リーマン原論文の記述そのものと後世による厳密な現代的再構成を明確に区別しながら、**第1段階：原論文の記号対照表**、**第2段階：テータ変換による関数等式の第2証明（原論文前半）**、**第3段階：$\Pi_0(x)$ の明示公式と近似関数 $R(x)$（原論文後半）**を順に完全読解する。さらにこの第2証明で現れる「テータ核による正則化メリン積分」こそが、第V部（<!--ch:lattice-theta-poincare..main-inequality-->[第38章](../outline.md#ch-lattice-theta-poincare)〜[第44章](../outline.md#ch-main-inequality)<!--/ch-->）で**レヴェント・アルポゲ**（Levent Alpöge）らが駆使する連鎖テータリフトの原型であることを確かめ、167年間にわたって残された「ミッシングリンク」の全体像を見渡そう。

---

<a id="sec-24-1"></a>
## §24.1 原論文の記号と現代記号の完全対照表

::: prereq
### 完備化関数 $\xi(s)$ とハンケル表示 | <!--ref:continuation#thm-12-1|第{n}章 §{n}.2 定理 {n}.1-->[第12章 §12.2 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->・<!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->
$\zeta(s)$ の全平面有理型接続、$\xi(s)$ の定義と $\Xi(t) = \xi(\frac{1}{2} + it)$。
### 中点規約の素数計数関数 | <!--ref:prime-map#def-2-1|第{n}章 §{n}.1 定義 {n}.1-->[第2章 §2.1 定義 2.1](./ch02-chebyshev-and-prime-error.md#def-2-1)<!--/ref-->
素数計数関数 $\pi(x)$ とチェビシェフ関数 $\psi(x)$、および中点規約 $\pi_0(x),\ \Pi_0(x)$ の定義。
:::

1859年のリーマン原論文を読み始める際に最大の障壁となるのは、**当時の記号法が現代の記号法と大きく食い違っている**点である。とくにリーマンはチェビシェフの意味の $\psi(x)$ ではなく「テータ級数」を $\psi(x)$ と書き、逆に素数冪の階段関数 $\Pi_0(x)$ を $f(x)$、$\pi_0(x)$ を $F(x)$、そして完備化関数 $\Xi(t)$ を $\xi(t)$ と呼んでいた<!--mn:mn-24-1-->！ 原論文の記述（[`[Rie1859]`](../references/bibliography.md#bib-rie1859), [`[Edw74]`](../references/bibliography.md#bib-edw74)）と本書の現代記号（`NOTATION.md`）を次の完全対照表に整理しておこう。

::: margin mn-24-1 | 記号の食い違いに注意 | リーマンはチェビシェフの意味の $\psi(x)$ ではなく「テータ級数」を $\psi(x)$ と書き
後のランダウや現代数論が $\xi(s)$ を複素変数 $s$ の整関数に割り当て、リーマンの実変数関数を $\Xi(t) := \xi(\frac{1}{2} + it)$ と書き改めたため、原論文を直接開くときには「リーマンの $\xi(t)$ は現代の $\Xi(t)$」「リーマンの $\psi(x)$ は現代の $\frac{1}{2}(\theta(x) - 1)$」という読み替えが必須になります。
:::

<a id="table-24-1"></a>
| 概念・対象 | リーマン原論文（1859）の記法 | 本書・現代の標準記法 | 関係・補足 |
| --- | --- | --- | --- |
| 階乗の連続補間 | $\Pi(s)$ | $\Gamma(s + 1)$ | ガウスのパイ関数 $\Pi(s) = s\,\Gamma(s)$ |
| ヤコビ型テータ和 | $\psi(x) = \sum_{n=1}^{\infty} e^{-n^2 \pi x}$ | $\frac{1}{2}\bigl(\theta(x) - 1\bigr)$ | $\theta(x) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 x} = 1 + 2\psi_{\mathrm{R}}(x)$ |
| 臨界線上の整関数 | $\xi(t)$（変数 $s = \frac{1}{2} + ti$） | $\Xi(t) = \xi(\frac{1}{2} + it)$ | 現代では $\xi(s) = \frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(\frac{s}{2})\zeta(s)$ |
| 素数個数階段（中点） | $F(x)$ | $\pi_0(x) = \sum'_{p \le x} 1$ | 素数 $p$ で $+1$（跳び点では $\frac{1}{2}$） |
| 素数冪重み和（中点） | $f(x) = \sum \frac{1}{m} F(x^{1/m})$ | $\Pi_0(x) = \sum'_{p^k \le x} \frac{1}{k}$ | リーマンが明示公式の主役に選んだ関数 |
| 対数積分（主値） | $\operatorname{Li}(x) = \int_0^x \frac{dt}{\log t}$ | $\operatorname{li}(x)$ または $\operatorname{Li}(x)$ | 本書では $\operatorname{li}(x) = \mathrm{p.v.}\int_0^x \frac{dt}{\log t}$、$\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t}$ |
| 非自明零点の虚部 | $\alpha$（$\xi(\alpha) = 0$ の根） | $\gamma$（$\rho = \frac{1}{2} + i\gamma$ の虚部） | リーマンは「すべての $\alpha$ が実数であることは非常に確からしい」と書いた |

原論文全8ページの論理構造は、大きく分けて次の4つの段落群から成る：
1. **解析接続と第1証明・第2証明**
   まずハンケル路を用いて $\zeta(s)$ を全平面に接続し（<!--ch:continuation-->[第12章](./ch12-hankel-continuation-and-trivial-zeros.md)<!--/ch-->・<!--ch:functional-equation-->[第13章](./ch13-functional-equation-and-xi.md)<!--/ch-->）、続いてすぐにヤコビのテータ変換を用いた**関数等式の第2証明**と $\xi(s)$ の対称表示を提示する（次節 <!--ref:riemann-1859#sec-24-2|§{n}.2-->[§24.2](#sec-24-2)<!--/ref-->）。
2. **$\xi(t)$ の零点個数と無限積展開の提唱**
   $N(T) \sim \frac{T}{2\pi}\log\frac{T}{2\pi e}$ を宣言し、「すべての零点 $\alpha$ が実数であることは非常に確からしい（*sehr wahrscheinlich*）が、しばらくの試行錯誤の後では厳密な証明を差し控えた」と述べ、$\xi(t) = \xi(0)\prod_\alpha(1 - t^2/\alpha^2)$ という積表示を書いた（現代の完全証明は <!--ch:hadamard-product..zeros-->[第15章](./ch15-borel-caratheodory-and-hadamard-product.md)〜[第16章](./ch16-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch--> で与えた）。
3. **$\log\zeta(s)$ と $\Pi_0(x)$ の関係およびフーリエ反転**
   オイラー積の対数から $\frac{\log\zeta(s)}{s} = \int_1^\infty \Pi_0(x)x^{-s-1}\,dx$ を導き、メリン反転により $\Pi_0(x)$ の公式を書き下した。
4. **$\Pi_0(x)$ の明示公式とメビウス反転 $R(x)$**
   $\log\xi(s)$ の零点展開を項別に差し込んで $\Pi_0(x)$ の明示公式と $\pi_0(x)$ の近似級数 $R(x)$ を導いた（<!--ref:riemann-1859#sec-24-3|§{n}.3-->[§24.3](#sec-24-3)<!--/ref-->）。

---

<a id="sec-24-2"></a>
## §24.2 テータ変換による関数等式の第2証明（原論文前半）

::: prereq
### 項別積分交換とパラメータ正則性 | <!--ref:improper-schwartz#cor-17-1|第{n}章 §{n}.2 系 {n}.1-->[第17章 §17.2 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-4|第{n}章 §{n}.2 定理 {n}.4-->[第7章 §7.2 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref-->
絶対収束する級数・広義積分の順序交換と、整関数の正則性判定。
### ヤコビのテータ関数と反転公式 | <!--ref:poisson-theta#thm-19-3|第{n}章 §{n}.3 定理 {n}.3-->[第19章 §19.3 定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref-->
$\theta(1/x) = \sqrt{x}\,\theta(x)$（$x > 0$）と $x \ge 1$ での指数急減衰評価 $\theta(x) - 1 < 3 e^{-\pi x}$。
### $\Gamma$ 積分表示と一致の定理 | <!--ref:gamma-function#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->
$\operatorname{Re}(w) > 0$ での $\Gamma(w) = \int_0^\infty e^{-t}t^{w-1}\,dt$ と一意延長。
:::

リーマンが第1証明（ハンケル路の留数和）の直後にあえて書き加えた**第2証明**は、数学史上で最も美しい計算の一つである。<!--ch:continuation-->[第12章](./ch12-hankel-continuation-and-trivial-zeros.md)<!--/ch-->の $\Gamma(s)\zeta(s) = \int_0^\infty \frac{x^{s-1}}{e^x - 1}\,dx$ が $e^x - 1 = \sum n\cdots$ と等比展開されたように、今度は $\pi^{-s/2}\Gamma(\frac{s}{2})$ のメリン積分へ $n^2$ を差し込むと、被積分関数が**ヤコビのテータ関数** $\theta(x) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 x}$ そのものになる！ そこに <!--ch:poisson-theta-->[第19章](./ch19-fourier-series-poisson-and-theta.md)<!--/ch-->のテータ反転 $\theta(1/x) = \sqrt{x}\,\theta(x)$ を当てて $[0, 1]$ の積分区間を $[1, \infty)$ へ折り返すと、全複素平面で収束する完璧に対称な $\xi(s) = \xi(1 - s)$ の表示が誕生する。

<a id="thm-24-1"></a>
> **定理 24.1（リーマン原論文の第2証明：テータ変換による $\xi(s)$ の対称積分表示）**
> 1. **メリン変換とテータ関数の結合（$\operatorname{Re}(s) > 1$）**
>    $\operatorname{Re}(s) > 1$ を満たすすべての複素数 $s$ に対して、$\theta(x) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 x}$ を用いた広義積分は絶対収束し、
>    $$
>    \pi^{-s / 2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s)
>    = \frac{1}{2}\int_0^\infty \bigl(\theta(x) - 1\bigr)x^{s / 2 - 1}\,dx
>    $$
>    が成り立つ。
> 2. **全平面における整関数対称表示（関数等式の第2証明）**
>    右辺を $[0, 1]$ と $[1, \infty)$ に分割し、$[0, 1]$ 上でヤコビのテータ変換公式 $\theta(x) = x^{-1/2}\theta(1/x)$ を適用して $x \mapsto 1/x$ と折り返すことで、$\operatorname{Re}(s) > 1$ 上でまず
>    $$
>    \pi^{-s / 2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s)
>    = \frac{1}{s(s - 1)} + \frac{1}{2}\int_1^\infty \bigl(\theta(x) - 1\bigr)\bigl(x^{s / 2} + x^{(1 - s) / 2}\bigr)\frac{dx}{x}
>    $$
>    が得られる。さらに右辺に $\frac{1}{2}s(s - 1) = -\frac{1}{2}s(1 - s)$ を掛けた式
>    $$
>    \xi(s)
>    = \frac{1}{2} - \frac{s(1 - s)}{4}\int_1^\infty \bigl(\theta(x) - 1\bigr)\bigl(x^{s / 2} + x^{(1 - s) / 2}\bigr)\frac{dx}{x}
>    $$
>    の右辺の積分は**すべての $s \in \mathbb{C}$ に対して絶対かつ広義一様収束**して整関数を定めるため、一致の定理によりこの対称表示が全平面 $\mathbb{C}$ 上で成立し、とくに $\xi(s) = \xi(1 - s)$ および $\xi(0) = \xi(1) = \frac{1}{2}$ が直ちに従う。

**証明.** **(1)** $\operatorname{Re}(s) = \sigma > 1$ を固定し、各自然数 $n \in \mathbb{N}$ に対して <!--ref:gamma-function#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->（$\operatorname{Re}(s/2) > \frac{1}{2} > 0$）で $t = \pi n^2 x$（$dt = \pi n^2 dx$）と変数変換すると、

$$
\int_0^\infty e^{-\pi n^2 x}\,x^{s / 2 - 1}\,dx
= (\pi n^2)^{-s / 2}\int_0^\infty e^{-t} t^{s / 2 - 1}\,dt
= \pi^{-s / 2}\Gamma\!\left(\frac{s}{2}\right)n^{-s}.
$$

同じ計算を絶対値に施せば $\int_0^\infty \lvert e^{-\pi n^2 x} x^{s/2 - 1}\rvert\,dx = \pi^{-\sigma/2}\Gamma(\sigma/2)n^{-\sigma}$ であり、$\sigma > 1$ ゆえ $\sum_{n=1}^\infty n^{-\sigma} = \zeta(\sigma) < \infty$ となるため、

$$
\sum_{n = 1}^{\infty} \int_0^\infty \left\lvert e^{-\pi n^2 x} x^{s / 2 - 1}\right\rvert\,dx
= \pi^{-\sigma / 2}\Gamma\!\left(\frac{\sigma}{2}\right)\zeta(\sigma) < \infty
$$

が成り立つ。各 $n \ge 1$ の被積分関数は $(0, \infty)$ 上で連続ゆえ、項別積分交換定理（<!--ref:improper-schwartz#cor-17-1|第{n}章 系 {n}.1-->[第17章 系 17.1](./ch17-improper-integrals-and-schwartz-space.md#cor-17-1)<!--/ref-->）により無限和と広義積分を交換でき、$\sum_{n=1}^\infty e^{-\pi n^2 x} = \frac{1}{2}(\theta(x) - 1)$ より

$$
\pi^{-s / 2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s)
= \int_0^\infty \left(\sum_{n = 1}^{\infty} e^{-\pi n^2 x}\right) x^{s / 2 - 1}\,dx
= \frac{1}{2}\int_0^\infty \bigl(\theta(x) - 1\bigr)x^{s / 2 - 1}\,dx
$$

を得る。

**(2)** 引き続き $\operatorname{Re}(s) > 1$ のもとで、右辺の積分を $x = 1$ で $\int_0^1 + \int_1^\infty$ に分割する（$x \in [1, \infty)$ 上では <!--ref:poisson-theta#thm-19-3|第{n}章 定理 {n}.3-->[第19章 定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref--> (3) より $0 < \theta(x) - 1 < 3 e^{-\pi x}$ ゆえ明らかに絶対収束し、$x \in (0, 1]$ 上も (1) との差として収束する）。まず区間 $(0, 1]$ において、<!--ref:poisson-theta#thm-19-3|第{n}章 定理 {n}.3-->[第19章 定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref--> (2)（$\theta(x) = x^{-1/2}\theta(1/x)$）を代入して分解すると、

$$
\frac{1}{2}\bigl(\theta(x) - 1\bigr)
= \frac{1}{2\sqrt{x}}\bigl(\theta(1/x) - 1\bigr) + \frac{1}{2\sqrt{x}} - \frac{1}{2}
$$

となる。ここで極項に対応する初等積分を $\operatorname{Re}(s) > 1$ で直接計算すると、$\lim_{a \to 0+} a^{(s - 1)/2} = 0$ および $\lim_{a \to 0+} a^{s/2} = 0$ より

$$
\begin{aligned}
\int_0^1 \left(\frac{1}{2\sqrt{x}} - \frac{1}{2}\right) x^{s / 2 - 1}\,dx
&= \frac{1}{2}\int_0^1 \left(x^{(s - 1)/2 - 1} - x^{s / 2 - 1}\right)dx \\
&= \frac{1}{s - 1} - \frac{1}{s}
= \frac{1}{s(s - 1)}
\end{aligned}
$$

となる<!--mn:mn-24-2-->！ 一方、残る積分 $\frac{1}{2}\int_0^1 (\theta(1/x) - 1)x^{(s - 1)/2 - 1}\,dx$ において $y = 1/x$（$\frac{dx}{x} = -\frac{dy}{y}$）と置換すると、区間 $(0, 1]$ は $[1, \infty)$ に写って

$$
\frac{1}{2}\int_0^1 \bigl(\theta(1/x) - 1\bigr)x^{(s - 1)/2}\frac{dx}{x}
= \frac{1}{2}\int_1^\infty \bigl(\theta(y) - 1\bigr)y^{(1 - s)/2}\frac{dy}{y}
$$

となる。以上を区間 $[1, \infty)$ の元の積分と合算すれば、$\operatorname{Re}(s) > 1$ 上で

$$
\pi^{-s / 2}\Gamma\!\left(\frac{s}{2}\right)\zeta(s)
= \frac{1}{s(s - 1)} + \frac{1}{2}\int_1^\infty \bigl(\theta(x) - 1\bigr)\bigl(x^{s / 2} + x^{(1 - s) / 2}\bigr)\frac{dx}{x}
$$

が証明された。両辺に $\frac{1}{2}s(s - 1) = -\frac{1}{2}s(1 - s)$ を掛ければ、左辺は <!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref--> の $\xi(s)$ そのものであり、右辺は $\frac{1}{2} - \frac{s(1 - s)}{4}\int_1^\infty (\theta(x) - 1)(x^{s/2} + x^{(1-s)/2})\frac{dx}{x}$ となる。

最後に、任意のコンパクト集合 $K \subset \mathbb{C}$ をとると、$R := \max_{s \in K}\max(\lvert s\rvert, \lvert 1 - s\rvert) < \infty$ に対して $x \ge 1$ 上で $\lvert x^{s/2} + x^{(1-s)/2}\rvert \le 2 x^{R/2}$ であり、<!--ref:poisson-theta#thm-19-3|第{n}章 定理 {n}.3-->[第19章 定理 19.3](./ch19-fourier-series-poisson-and-theta.md#thm-19-3)<!--/ref--> (3) より $0 < \theta(x) - 1 < 3 e^{-\pi x}$ ゆえ $\int_1^\infty 6 e^{-\pi x} x^{R/2 - 1}\,dx < \infty$ である。したがって <!--ref:identity-continuation#thm-7-4|第{n}章 定理 {n}.4-->[第7章 定理 7.4](./ch07-identity-theorem-and-zeta-extension.md#thm-7-4)<!--/ref--> により右辺の積分は**全複素平面 $\mathbb{C}$ 上の整関数**を定義し、$\operatorname{Re}(s) > 1$ で整関数 $\xi(s)$ と一致するため、一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）によって $\mathbb{C}$ 全域で等号が成り立つ。さらに $s$ と $1 - s$ を入れ替えても $s(1 - s)$ と $x^{s/2} + x^{(1-s)/2}$ が完全に不変であるため、$\xi(s) = \xi(1 - s)$ が一目で従う（また $s = 0$ または $s = 1$ を代入すれば $s(1 - s) = 0$ より $\xi(0) = \xi(1) = \frac{1}{2}$ も同時に確かめられる）。$\blacksquare$

::: margin mn-24-2 | 発散を引いて正則化する技術 | ここで極項に対応する初等積分を
$x \to 0+$ で $\theta(x) \sim x^{-1/2}$ と発散する「主要部」と、引いてある定数 $1$ との差 $(\frac{1}{2\sqrt{x}} - \frac{1}{2})$ だけを $[0, 1]$ で切り出して陽に積分 $\frac{1}{s - 1} - \frac{1}{s}$ として取り出し、残りを $\theta(1/x) - 1$ として指数減衰の海 $[1, \infty)$ へ押し込む——この操作こそ「発散するメリン積分の正則化」の原型であり、後の保型形式論ではランキン＝セルバーグ法やアルポゲのテータリフトで同じ構造が何度も現れます。
:::

::: tip ここを覚えておこう（後の章への伏線：テータリフトへの道）
<!--ref:riemann-1859#thm-24-1|定理 {n}.1-->[定理 24.1](#thm-24-1)<!--/ref--> のからくりをもう一度眺めてみてください。
- **空間側の関数**
  1次元格子 $\mathbb{Z}$ 上のガウス和 $\theta(x) = \sum_{n\in\mathbb{Z}} e^{-\pi n^2 x}$ は $\theta(1/x) = \sqrt{x}\,\theta(x)$ という反転対称性を持ちます。
- **メリン積分による持ち上げ（リフト）**
  この $\theta(x)$ から極成分を引いて整関数核 $x^{s/2}$ と積分した瞬間に、$\zeta(s)$ の完備化関数 $\xi(s)$ が生まれ、テータ反転の対称性がそのまま $\xi(s) = \xi(1 - s)$ へ翻訳されました！

実は第V部（<!--ch:lattice-theta-poincare..main-inequality-->[第38章](../outline.md#ch-lattice-theta-poincare)〜[第44章](../outline.md#ch-main-inequality)<!--/ch-->）で**レヴェント・アルポゲ**（Levent Alpöge）らが実行する証明は、この1859年リーマンの仕掛けを $1$ 次元格子 $\mathbb{Z}$ から**高次元のエルミート格子上の総定値ユニタリ群と連鎖テータリフト**へ進化させ、ゼータ／$L$ 関数の臨界点や零点に関する情報を正値性を持つ行列式の内積へと持ち上げる壮大な拡張にほかなりません！
:::

---

<a id="sec-24-3"></a>
## §24.3 $\Pi_0(x)$ の明示公式とリーマンの近似関数 $R(x)$（原論文後半）

::: prereq
### メビウス関数と基本反転恒等式 | <!--ref:arithmetic-abel#prop-1-1|第{n}章 §{n}.2 命題 {n}.1-->[第1章 §1.2 命題 1.1](./ch01-arithmetic-and-abel-summation.md#prop-1-1)<!--/ref-->
乗法畳み込みの逆転公式 $\sum_{d \mid n} \mu(d) = [n = 1]$。
### 打ち切り・フォン・マンゴルトの明示公式 | <!--ref:perron-distributions#thm-22-3|第{n}章 §{n}.3 定理 {n}.3-->[第22章 §22.3 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref-->・<!--ref:explicit-formula#thm-23-1|第{n}章 §{n}.2 定理 {n}.1-->[第23章 §23.2 定理 23.1](./ch23-explicit-formula-and-spectrum.md#thm-23-1)<!--/ref-->
$\psi_0(x)$ に対する一様打ち切り明示公式と極限公式。
:::

原論文の後半で、リーマンはいよいよ「与えられた数 $x$ 以下の素数の個数 $\pi_0(x)$」そのものを計算する明示公式へ踏み込む。前章のコラムでも触れた通り、リーマンはチェビシェフの $\psi_0(x)$ ではなく**素数冪に重み $1/k$ を付けた関数** $\Pi_0(x) = \sum'_{p^k \le x} \frac{1}{k}$ を経由して $\pi_0(x)$ を復元した。まず有限和のメビウス反転と部分積分によって、前章の $\psi_0(x)$ の理論とリーマンの $\Pi_0(x)$・$\pi_0(x)$ を正確に結び付けよう。

<a id="lem-24-1"></a>
> **補題 24.1（$\Pi_0(x)$ と $\pi_0(x)$ の有限和メビウス反転、および $\psi_0(x)$ との積分変換）**
> すべての実数 $x > 1$ に対して次が成り立つ：
>
> 1. **有限和のメビウス反転**
>    $$
>    \begin{aligned}
>    \Pi_0(x) &= \sum_{m = 1}^{\lfloor\log_2 x\rfloor} \frac{1}{m}\,\pi_0(x^{1/m}), \\
>    \pi_0(x) &= \sum_{m = 1}^{\lfloor\log_2 x\rfloor} \frac{\mu(m)}{m}\,\Pi_0(x^{1/m}).
>    \end{aligned}
>    $$
> 2. **$\psi_0(x)$ から $\Pi_0(x)$ への厳密積分表示**
>    $$
>    \Pi_0(x)
>    = \frac{\psi_0(x)}{\log x} + \int_2^x \frac{\psi_0(t)}{t(\log t)^2}\,dt.
>    $$

**証明.** **(1)** $p^m \le x$ となる素数 $p \ge 2$ と整数 $m \ge 1$ が存在すれば $2^m \le p^m \le x$、すなわち $m \le \log_2 x$ ゆえ和は $m \le \lfloor\log_2 x\rfloor$ で終わる有限和である。定義 $\pi_0(y) = \sum'_{p \le y} 1$（ただし $p = y$ のとき $\frac{1}{2}$）より、$p \le x^{1/m} \iff p^m \le x$ かつ $p = x^{1/m} \iff p^m = x$ であるから、

$$
\sum_{m = 1}^{\lfloor\log_2 x\rfloor} \frac{1}{m}\,\pi_0(x^{1/m})
= \sum_{m = 1}^{\lfloor\log_2 x\rfloor} \sum_{p^m \le x}{}' \frac{1}{m}
= \Pi_0(x).
$$

逆に第2式に上の第1式（または $\Pi_0(x^{1/m}) = \sum'_{p^k \le x^{1/m}} \frac{1}{k} = \sum'_{p^{mk} \le x} \frac{1}{k}$）を代入して、整数組 $(m, k)$ を積 $r := mk$ でまとめると、

$$
\sum_{m = 1}^{\lfloor\log_2 x\rfloor} \frac{\mu(m)}{m}\,\Pi_0(x^{1/m})
= \sum_{r = 1}^{\lfloor\log_2 x\rfloor} \left(\sum_{m \mid r} \mu(m)\right) \frac{1}{r}\,\pi_0(x^{1/r}).
$$

ここで <!--ref:arithmetic-abel#prop-1-1|第{n}章 命題 {n}.1-->[第1章 命題 1.1](./ch01-arithmetic-and-abel-summation.md#prop-1-1)<!--/ref--> (2) より $\sum_{m \mid r} \mu(m)$ は $r = 1$ のとき $1$、$r \ge 2$ のとき $0$ であるから、$r = 1$ の項 $\pi_0(x)$ のみが残る（$x = p^{r_0}$ の場合も、素数のべき乗の性質から $x^{1/m}$ が整数・素数冪になり得るのは $m \mid r_0$ のときに限るため、跳びの中点寄与もまったく同じ重み $\sum_{m \mid r_0}\mu(m)$ で $r_0 = 1$ 以外の寄与が消える）。

**(2)** 整数 $n \ge 2$ に対して $\Lambda(n)$ は $n = p^k$ で $\log p = \frac{1}{k}\log(p^k)$、その他で $0$ ゆえ、$\frac{\Lambda(n)}{\log n} = \frac{1}{k}$（$n = p^k$）、$0$（その他）であり、したがって $\Pi_0(x) = \sum'_{2 \le n \le x} \frac{\Lambda(n)}{\log n}$ である（ただし $x = n$ なら重み $\frac{1}{2}$）。各 $n \in [2, x]$ に対して微積分の恒等式

$$
\frac{1}{\log n}
= \frac{1}{\log x} + \int_n^x \frac{dt}{t(\log t)^2}
$$

が成り立つ（$n = x$ では積分区間が $0$ で一致する）。中点重み $c_n(x) := 1\ (n < x),\ \frac{1}{2}\ (n = x)$ を掛けて $2 \le n \le x$ で足し合わせると、$\sum_{2 \le n \le x} c_n(x)\Lambda(n) = \psi_0(x)$ および $n = x$ の寄与は積分値に関わらない（また開区間 $(t - 0, t + 0)$ での違いは有限個ゆえ積分値に影響しない）ため、

$$
\begin{aligned}
\Pi_0(x)
&= \sum_{2 \le n \le x} c_n(x)\frac{\Lambda(n)}{\log x}
+ \int_2^x \left(\sum_{n \le t} \Lambda(n)\right)\frac{dt}{t(\log t)^2} \\
&= \frac{\psi_0(x)}{\log x} + \int_2^x \frac{\psi_0(t)}{t(\log t)^2}\,dt
\end{aligned}
$$

が得られる。$\blacksquare$

いま、フォン・マンゴルトの明示公式（<!--ref:explicit-formula#thm-23-1|第{n}章 定理 {n}.1-->[第23章 定理 23.1](./ch23-explicit-formula-and-spectrum.md#thm-23-1)<!--/ref-->）を <!--ref:riemann-1859#lem-24-1|補題 {n}.1-->[補題 24.1](#lem-24-1)<!--/ref--> (2) に差し込むと、1859年のリーマン原論文が記した $\Pi_0(x)$ の明示公式が現代の水準で完全に立ち現れる！ ただし複素数べきの対数積分 $\operatorname{Li}(x^\rho)$ を定義するには、負の実軸の特異点（分岐切断）を迂回する積分路を曖昧さなく指定しておく必要がある<!--mn:mn-24-3-->。

::: margin mn-24-3 | 複素対数積分 $\operatorname{Li}(x^\rho)$ の厳密定義 | 負の実軸の特異点（分岐切断）を迂回する
$\rho = \beta + i\gamma$（$\gamma \ne 0$）に対して $\operatorname{Li}(x^\rho)$ は多価関数のように書かれることがありますが、実際には虚部 $\gamma\log x$ を固定して負の無限遠 $-\infty + i\gamma\log x$ から水平に $\rho\log x$ へ至る複素指数積分 $E_{\operatorname{sgn}(\gamma)}(\rho\log x)$ として一意に定義されます。この水平積分の部分積分から、$\lvert E_\pm(\rho\log x) - \frac{x^\rho}{\rho\log x}\rvert \le \frac{x^\beta}{\gamma^2(\log x)^2}$ という美しい誤差評価が即座に得られます。
:::

<a id="thm-24-2"></a>
> **定理 24.2（複素指数積分による $\Pi_0(x)$ の明示公式とリーマンの近似関数 $R(x)$）**
> 1. **複素指数積分 $\operatorname{Li}(x^\rho)$ の厳密定義と部分積分評価**
>    実軸外の複素数 $z = u + iv$（$v \ne 0$）に対して水平指数積分を
>    $$
>    E_{\operatorname{sgn}(v)}(z)
>    := \int_{-\infty + iv}^{u + iv} \frac{e^w}{w}\,dw
>    = \int_{-\infty}^{u} \frac{e^{\tau + iv}}{\tau + iv}\,d\tau
>    $$
>    と定め、$x > 1$ と非自明零点 $\rho = \beta + i\gamma$（$\gamma \ne 0$）に対し $\operatorname{Li}(x^\rho) := E_{\operatorname{sgn}(\gamma)}(\rho\log x)$ と定義する。このとき $t > 1$ について $\frac{d}{dt}\operatorname{Li}(t^\rho) = \frac{t^{\rho - 1}}{\log t}$ が成り立ち、さらに部分積分により
>    $$
>    \begin{aligned}
>    \operatorname{Li}(x^\rho) &= \frac{x^\rho}{\rho\log x} + R_\rho(x), \\
>    \bigl\lvert R_\rho(x)\bigr\rvert &\le \frac{x^\beta}{\gamma^2 (\log x)^2}
>    \end{aligned}
>    $$
>    が成立する。
> 2. **リーマンの $\Pi_0(x)$ 明示公式（現代の再構成）**
>    任意の $x > 1$ に対して、定数 $C_0 \in \mathbb{R}$ が存在して次の等式が成り立つ：
>    $$
>    \Pi_0(x)
>    = \operatorname{li}(x) - \lim_{T \to \infty}\sum_{\lvert\gamma\rvert \le T} \operatorname{Li}(x^\rho) + C_0 + \int_x^\infty \frac{dt}{t(t^2 - 1)\log t}.
>    $$
>    （注：リーマン原論文 [`[Rie1859]`](../references/bibliography.md#bib-rie1859) は右辺の定数項を $-\log 2$ と記した。前章の関数等式経由の検証とは別に、この定数 $C_0 = -\log 2$ の厳密確定と項別積分交換の完全証明は 1895年のフォン・マンゴルトによって初めて与えられた。）
> 3. **リーマンの近似関数 $R(x)$ とグラム級数の絶対収束性**
>    **グラム級数**（Gram series）と呼ばれるべき級数
>    $$
>    R(x)
>    := 1 + \sum_{k = 1}^{\infty} \frac{(\log x)^k}{k \cdot k!\,\zeta(k + 1)}
>    $$
>    はすべての $x > 0$ に対して絶対収束し、$(0, \infty)$ 上の $C^\infty$ 級関数を定める。有限和のメビウス反転（<!--ref:riemann-1859#lem-24-1|補題 {n}.1-->[補題 24.1](#lem-24-1)<!--/ref--> (1)）において $\Pi_0(t)$ を主要項 $\operatorname{li}(t)$ に置き換えた**リーマンの素数計数近似**
>    $$
>    \sum_{m = 1}^{\lfloor\log_2 x\rfloor} \frac{\mu(m)}{m}\,\operatorname{li}(x^{1/m})
>    = \operatorname{li}(x) - \frac{1}{2}\operatorname{li}(x^{1/2}) - \frac{1}{3}\operatorname{li}(x^{1/3}) - \cdots
>    $$
>    は、$\pi_0(x)$ が平均として $\operatorname{li}(x)$ より約 $\frac{1}{2}\operatorname{li}(\sqrt{x}) \sim \frac{\sqrt{x}}{\log x}$ だけ小さく偏る理由（チェビシェフの偏り現象）を鮮やかに説明する。

**証明.** **(1)** $\tau \le u$ 上で $\lvert\frac{e^{\tau + iv}}{\tau + iv}\rvert \le \frac{e^\tau}{\lvert v\rvert}$ ゆえ広義積分は絶対収束する。部分積分を $[A, u]$（$A < u$）上で実行し $A \to -\infty$ とすると、

$$
\begin{aligned}
\int_{-\infty}^{u} \frac{e^{\tau + iv}}{\tau + iv}\,d\tau
&= \left[\frac{e^{\tau + iv}}{\tau + iv}\right]_{-\infty}^{u} + \int_{-\infty}^{u} \frac{e^{\tau + iv}}{(\tau + iv)^2}\,d\tau \\
&= \frac{e^{u + iv}}{u + iv} + \int_{-\infty}^{u} \frac{e^{\tau + iv}}{(\tau + iv)^2}\,d\tau
\end{aligned}
$$

が得られる。$z = \rho\log x$（$u = \beta\log x,\ v = \gamma\log x$）と置くと主項は $\frac{x^\rho}{\rho\log x}$、残余項は

$$
\lvert R_\rho(x)\rvert
\le \int_{-\infty}^{\beta\log x} \frac{e^\tau}{\gamma^2(\log x)^2}\,d\tau
= \frac{x^\beta}{\gamma^2(\log x)^2}
$$

で抑えられる。また $E_{\operatorname{sgn}(\gamma)}(\rho\log t)$ を $t$ で微分するには、$u(t) = \beta\log t,\ v(t) = \gamma\log t$ とおいて（あるいは複素指数積分 $E_\pm(z)$ が正則領域 $\{\pm\operatorname{Im}(z) > 0\}$ で導関数 $E_\pm'(z) = \frac{e^z}{z}$ を持つこと——なぜなら $E_\pm(z) - E_\pm(z_0) = \int_{z_0}^z \frac{e^w}{w}\,dw$ は水平積分路変形で正則原始関数になる——から）、連鎖律 $\frac{d}{dt}E_{\operatorname{sgn}(\gamma)}(\rho\log t) = \frac{e^{\rho\log t}}{\rho\log t}\cdot\frac{\rho}{t} = \frac{t^{\rho - 1}}{\log t}$ を得る。

**(2)** <!--ref:riemann-1859#lem-24-1|補題 {n}.1-->[補題 24.1](#lem-24-1)<!--/ref--> (2) に <!--ref:perron-distributions#thm-22-3|第{n}章 定理 {n}.3-->[第22章 定理 22.3](./ch22-perron-formula-and-horizontal-contours.md#thm-22-3)<!--/ref--> (1)（全 $t \ge 2,\ T \ge 2$ で一様な打ち切り明示公式）を代入する。残余誤差 $E_{\mathrm{unif}}(t, T) \ll \frac{t(\log(tT))^2}{T} + (\log t)\min\!\left(1,\, \frac{t}{T\langle t\rangle}\right)$ を $[2, x]$ 上で $\frac{dt}{t(\log t)^2}$ について積分すると、第1部は $\ll_x \frac{(\log T)^2}{T}$、第2部も $2 \le n \le \lfloor x\rfloor + 1$ への近傍積分 $\int_{-1/2}^{1/2}\min(1, \frac{x}{T\lvert u\rvert})\,du \ll \frac{x\log(xT)}{T}$ の高々 $x$ 個の和として $O_x\!\left(\frac{\log T}{T}\right)$ となるため、$T \to \infty$ で完全に $0$ へ消える！ したがって

$$
\Pi_0(x)
= \lim_{T \to \infty} \left(\frac{\psi_{T}(x)}{\log x} + \int_2^x \frac{\psi_{T}(t)}{t(\log t)^2}\,dt\right)
$$

（ただし $\psi_T(t) := t - \sum_{\lvert\gamma\rvert \le T}\frac{t^\rho}{\rho} - \log(2\pi) - \frac{1}{2}\log(1 - t^{-2})$）が成り立つ。各項を計算しよう：
- 主項：部分積分 $\operatorname{li}(x) - \operatorname{li}(2) = \int_2^x \frac{dt}{\log t} = \frac{x}{\log x} - \frac{2}{\log 2} + \int_2^x \frac{dt}{(\log t)^2}$ より、$\frac{x}{\log x} + \int_2^x \frac{dt}{(\log t)^2} = \operatorname{li}(x) + \bigl(\frac{2}{\log 2} - \operatorname{li}(2)\bigr)$。
- 原点定数項：$-\frac{\log(2\pi)}{\log x} - \log(2\pi)\int_2^x \frac{dt}{t(\log t)^2} = -\frac{\log(2\pi)}{\log 2}$（$\frac{1}{\log x}$ が相殺する）。
- 自明零点項：$\frac{d}{dt}\bigl(\frac{1}{2}\frac{\log(1-t^{-2})}{\log t}\bigr) = \frac{1}{t(t^2-1)\log t} - \frac{1}{2}\frac{\log(1-t^{-2})}{t(\log t)^2}$ を $[x, \infty)$ で積分し整理すると、$-\frac{1}{2}\frac{\log(1-x^{-2})}{\log x} - \frac{1}{2}\int_2^x \frac{\log(1-t^{-2})}{t(\log t)^2}\,dt = C_2 + \int_x^\infty \frac{dt}{t(t^2-1)\log t}$（$C_2 := -\frac{\log(3/4)}{2\log 2} - \int_2^\infty \frac{dt}{t(t^2-1)\log t}$）。
- 非自明零点項：(1) の $\frac{d}{dt}\operatorname{Li}(t^\rho) = \frac{t^{\rho - 1}}{\log t}$ と $\frac{d}{dt}\bigl(\frac{t^\rho}{\rho\log t}\bigr) = \frac{t^{\rho - 1}}{\log t} - \frac{t^\rho}{\rho t(\log t)^2}$ より、各 $\rho$ ごとに
  $$
  -\frac{x^\rho}{\rho\log x} - \int_2^x \frac{t^\rho}{\rho t(\log t)^2}\,dt
  = -\operatorname{Li}(x^\rho) + \left(\operatorname{Li}(2^\rho) - \frac{2^\rho}{\rho\log 2}\right)
  = -\operatorname{Li}(x^\rho) + R_\rho(2)
  $$
  となる！ ここで $\lvert R_\rho(2)\rvert \le \frac{2}{\gamma^2(\log 2)^2}$ かつ $\sum_\rho \lvert\rho\rvert^{-2} < \infty$（<!--ref:zeros#thm-16-2|第{n}章 定理 {n}.2-->[第16章 定理 16.2](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-2)<!--/ref--> (1)）ゆえ、**余項の和 $\sum_\rho R_\rho(2)$ は絶対収束する実定数**である！

ゆえにすべての定数部分を $C_0 := \frac{2}{\log 2} - \operatorname{li}(2) - \frac{\log(2\pi)}{\log 2} + C_2 + \sum_\rho R_\rho(2)$ にまとめれば、$\lim_{T\to\infty}\sum_{\lvert\gamma\rvert\le T}\operatorname{Li}(x^\rho)$ の存在と (2) の等式がすべての $x > 1$ で厳密に証明される（定数 $C_0$ が実際に $-\log 2$ であることは 1895年にフォン・マンゴルトが確定させた）。

**(3)** すべての整数 $k \ge 1$ に対して $\zeta(k + 1) = \sum_{n=1}^\infty n^{-k - 1} > 1$ であるから、各 $x > 0$ に対し

$$
\left\lvert \frac{(\log x)^k}{k \cdot k!\,\zeta(k + 1)}\right\rvert
\le \frac{\lvert\log x\rvert^k}{k!}
$$

が成り立つ。$\sum_{k=0}^\infty \frac{\lvert\log x\rvert^k}{k!} = e^{\lvert\log x\rvert} < \infty$ ゆえ、グラム級数 $R(x)$ は $(0, \infty)$ の任意のコンパクト区間上で絶対かつ一様収束し、べき級数の項別微分可能性より $C^\infty((0, \infty))$ 級である（実際これは対数積分のべき級数展開 $\operatorname{li}(e^u) = \gamma_{\mathrm{E}} + \log u + \sum_{k=1}^\infty \frac{u^k}{k\cdot k!}$ を $\sum_{m=1}^\infty \frac{\mu(m)}{m}\operatorname{li}(x^{1/m})$ へ形式的に代入し、素数定理と同値な級数等式 $\sum_{m=1}^\infty \frac{\mu(m)}{m} = 0$ および $\sum_{m=1}^\infty \frac{\mu(m)\log m}{m} = -1$ を適用して項別交換した姿にほかならない；なおこの無限級数の正当化自体は <!--ch:pnt-->[第25章](../outline.md#ch-pnt)<!--/ch-->・<!--ex:pnt#exr-25-3|第{n}章 問題 {n}.3-->[第25章 問題 25.3](../outline.md#ch-pnt)<!--/ex--> で素数定理を確立した後に初めて可能となる）。また有限和近似における第2項 $-\frac{1}{2}\operatorname{li}(x^{1/2})$ は正の大きな値（例えば $x = 10^6$ でも $-\frac{1}{2}\operatorname{li}(10^3) \approx -89$）を引くため、非自明零点の和が小さい初期範囲では $\pi(x) < \operatorname{li}(x)$ の負の偏りが圧倒的に現れるのである。$\blacksquare$

<a id="fig-24-01"></a>
::: figure fig-24-01 対話型図解 24.1：$\pi(x)$、$\operatorname{Li}(x)$、およびリーマンの近似関数 $R(x)$ の精度比較（未実装）
1. $x$ の範囲を $[10, 10^6]$（対数表示選択可）で切り替え、実際の素数個数 $\pi(x)$ に対して、ガウスの近似 $\operatorname{li}(x)$、第2項まで引いた $\operatorname{li}(x) - \frac{1}{2}\operatorname{li}(\sqrt{x})$、およびリーマンのグラム級数 $R(x)$ がどれほど驚異的な精度で $\pi(x)$ を追尾するかを比較しよう。
2. 相対誤差 $(\pi(x) - \operatorname{li}(x))$ と $(\pi(x) - R(x))$ を並べてプロットし、$-\frac{1}{2}\operatorname{li}(\sqrt{x})$ の引き算が「$\pi(x) < \operatorname{li}(x)$ の偏り」を綺麗に取り除く仕組みを確かめよう。
:::

---

<a id="sec-24-4"></a>
## §24.4 原論文の総括と167年残されたミッシングリンク

1859年のわずか8ページの原論文の中で、リーマンが**実際に厳密証明を書き切ったこと**と、**将来の解析学へ託した宿題**、そして**今日への到達点**を誤解なく区別して整理しておこう：

1. **リーマンが1859年に厳密に確立したこと**
   ハンケル路による $\zeta(s)$ の全平面有理型接続、テータ変換による $\xi(s) = \xi(1 - s)$ の完全証明と整関数対称表示（<!--ref:riemann-1859#thm-24-1|定理 {n}.1-->[定理 24.1](#thm-24-1)<!--/ref-->）、および $\frac{\log\zeta(s)}{s}$ と $\Pi_0(x)$ の接続式。
2. **リーマンが洞察・宣言し、後世の数学者が厳密に埋めたこと（1893–1932年）**
   - $\xi(s)$ のアダマール因数分解（<!--ch:hadamard-product-->[第15章](./ch15-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）：1893年、**ジャック・アダマール**（[`[Had1893]`](../references/bibliography.md#bib-had1893)）が整関数の位数理論で完全証明。
   - 零点個数公式 $N(T)$（<!--ch:zeros-->[第16章](./ch16-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）と明示公式（<!--ch:explicit-formula-->[第23章](./ch23-explicit-formula-and-spectrum.md)<!--/ch-->）：1895–1905年、**ハンス・フォン・マンゴルト**（[`[Man1905]`](../references/bibliography.md#bib-man1905)）が $\psi_0(x)$ 経由で完全証明し定数 $-\log 2$ も確定。
   - 数値計算の舞台裏（リーマン＝ジーゲル公式）：1932年、**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）がゲッティンゲン大学のリーマン遺稿（*Nachlass*）から驚くべき漸近計算公式を発掘して証明（[`[Sie1932]`](../references/bibliography.md#bib-sie1932)）。
3. **167年間残されたただ一つの核心——リーマン予想（1859年〜2026年）**
   「$\xi(\frac{1}{2} + it)$ の零点がすべて実数である（$\operatorname{Re}(\rho) = \frac{1}{2}$）」というリーマンの予想（*sehr wahrscheinlich*）だけは、1896年の素数定理の証明（次章 <!--ch:pnt-->[第25章](../outline.md#ch-pnt)<!--/ch-->）をもってしても手が出ず、2026年11月の**レヴェント・アルポゲ**（Levent Alpöge）らによる Lean 4 形式検証を伴う証明（[`[Alp26]`](../references/bibliography.md#bib-alp26)——検証区分は同参考文献項目の通り「形式証明の公開および Lean 4 機械検証済み」段階として扱う）の登場まで、実に167年間にわたり未解決の最高峰として立ちはだかり続けたのである。

---

<a id="sec-24-5"></a>
## §24.5 演習問題

原論文の対称テータ表示・$\log\zeta(s)$ のメリン変換・グラム級数の数値的威力・そして自明零点積分項の漸近挙動を手計算で確かめよう。解答は各問下の折りたたみ欄を参照せよ（[`ex24.md`](../exercises/ex24.md)）。

1. **問題 24.1（証明｜★★☆）**
   <!--ref:riemann-1859#thm-24-1|定理 {n}.1-->[定理 24.1](#thm-24-1)<!--/ref--> (2) の積分表示において $s = \frac{1}{2} + it$ を代入し、$\Xi(t) := \xi(\frac{1}{2} + it)$ が実数値の偶関数であること（したがって奇数階導関数がすべて $\xi^{(2k + 1)}(\frac{1}{2}) = 0$）、および $\xi(\frac{1}{2}) > 0$ を直接積分表示から確かめよ（<!--ex:riemann-1859#exr-24-1|問題 24.1-->[問題 24.1](../exercises/ex24.md#exr-24-1)<!--/ex-->）。
2. **問題 24.2（証明｜★★☆）**
   $\operatorname{Re}(s) > 1$ のすべての $s$ に対して、リーマン原論文が $\Pi_0(x)$ を取り出す出発点とした関係式 $\frac{\log\zeta(s)}{s} = \int_1^\infty \Pi_0(x)x^{-s - 1}\,dx$（および $\frac{\log\zeta(s)}{s} = \int_0^\infty \Pi_0(e^u)e^{-su}\,du$）を <!--ref:zeta-wall#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-log-derivative-and-real-wall.md#thm-4-1)<!--/ref--> (3) から厳密に導け（<!--ex:riemann-1859#exr-24-2|問題 24.2-->[問題 24.2](../exercises/ex24.md#exr-24-2)<!--/ex-->）。
3. **問題 24.3（計算・評価｜★★☆）**
   <!--ref:riemann-1859#thm-24-2|定理 {n}.2-->[定理 24.2](#thm-24-2)<!--/ref--> (3) のグラム級数 $R(x)$ に対し、$R(x)$ がなぜ $\operatorname{li}(x)$ より小さな値を与えるのか、初項と $1/\zeta(k + 1) = \sum_{m=1}^\infty \mu(m)m^{-k-1}$ の関係（有限 $m$ での項別展開）を使って式変形で確かめよ（<!--ex:riemann-1859#exr-24-3|問題 24.3-->[問題 24.3](../exercises/ex24.md#exr-24-3)<!--/ex-->）。
4. **問題 24.4（計算・評価｜★★☆）**
   <!--ref:riemann-1859#thm-24-2|定理 {n}.2-->[定理 24.2](#thm-24-2)<!--/ref--> (2) に現れる自明零点積分項 $T(x) := \int_x^\infty \frac{dt}{t(t^2 - 1)\log t}$ について、すべての $x > 1$ で $T(x) > 0$ であり、さらに $x \to \infty$ のとき $T(x) = \frac{1}{2 x^2 \log x} + O\!\left(\frac{1}{x^2(\log x)^2}\right)$ となることを示せ（<!--ex:riemann-1859#exr-24-4|問題 24.4-->[問題 24.4](../exercises/ex24.md#exr-24-4)<!--/ex-->）。

---

<a id="col-24-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――32歳・ベルリン学士院での「未完の設計図」とリーマン遺稿の発掘
#### 1. 就任記念論文としてのわずか8ページ（1859年）

1859年8月、恩師ディリクレの後任としてゲッティンゲン大学正教授に就任した直後のリーマンは、ベルリン科学アカデミーの通信会員に選出された。その返礼として提出された唯一の整数論論文が、同年11月の『与えられた数より小さい素数の個数について』（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）である。

複素関数論・リーマン幾何学・微分方程式論の大家であったリーマンが書いた数論の論文は生涯にこの1編だけであったが、彼はわずか8ページの中で複素解析と素数分布を一気に結び合わせ、その後1世紀半以上続く研究分野の設計図をたった1人で描き切ったのである。

#### 2. ゲッティンゲンの遺稿から蘇った「計算の達人」リーマン（1932年）

1866年に39歳の若さでリーマンが亡くなった後、彼の書斎に残された膨大な計算メモ（*Nachlass*）は長らく「雑多な数値計算の書き散らし」と見過ごされていた。ところが1932年、**カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）がその難解な草稿を精読したところ、リーマンは「予想をただ空想で述べた」のではなく、すでに当時としては信じがたい精度の鞍点法による漸近展開——今日**リーマン＝ジーゲル公式**（Riemann–Siegel formula）と呼ばれる高速計算公式——を自力で導出し、最初のいくつかの非自明零点が実際に臨界線 $\operatorname{Re}(s) = \frac{1}{2}$ 上にあることを手計算で確かめていたことが判明した（[`[Sie1932]`](../references/bibliography.md#bib-sie1932), [`[Edw74]`](../references/bibliography.md#bib-edw74)）。リーマンの「*sehr wahrscheinlich*（非常に確からしい）」という言葉の背後には、圧倒的な手計算の実感があったのである。
:::
