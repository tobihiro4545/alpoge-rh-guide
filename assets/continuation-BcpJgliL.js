import{H as $}from"./ChapterElevenFigures-OrTnJ4F3.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";import"./complexZeta-Bx_Ih30y.js";const i=`# 第<!--chnum:continuation-->13<!--/chnum-->章 壁の向こうの全域へ——ハンケル積分表示・ベルヌーイ数と自明な零点

<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->でリーマンゼータ関数$\\zeta(s)$は$s = 1$の壁を越えて穿孔右半平面$\\Omega_+ = \\{\\operatorname{Re}(s) > 0\\} \\setminus \\{1\\}$へ一意に解析接続され、<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->では相棒となる$\\Gamma(s)$の解析接続・無零点性・相補公式$\\frac{\\sin(\\pi s)}{\\pi}\\Gamma(s) = \\frac{1}{\\Gamma(1 - s)}$・倍数公式が揃った。

しかし、$\\operatorname{Re}(s) = 0$というもう$1$枚の壁がまだ立ちはだかっている。部分和分から導いた積分表示$\\zeta(s) = \\frac{s}{s - 1} - s\\int_1^\\infty \\{x\\}x^{-s - 1}\\,dx$では、$\\operatorname{Re}(s) \\le 0$に踏み込むと各区間$[k + \\frac{1}{2}, k + 1)$（$k \\in \\mathbb{N}$）上で$\\{x\\} \\ge \\frac{1}{2}$かつ$\\lvert x^{-s - 1}\\rvert = x^{-\\operatorname{Re}(s) - 1} \\ge (k + 1)^{-1}$となるため、各区間の絶対値積分の和が$\\sum_{k=1}^\\infty \\frac{1}{4(k + 1)} = +\\infty$で下から抑えられてこの積分の絶対収束が失われる（もっとも、部分積分を繰り返して左方向へ一段ずつ延ばすこともできるが、全平面を一息に見通す式にはなりにくい）。私たちは$\\zeta(s)$を$\\operatorname{Re}(s) \\le 0$まで一気に押し広げて**全平面$\\mathbb{C}$上の有理型関数**として確定し、左半平面で$\\zeta(s)$がどんな値をとるのか――そして「$1 + 2 + 3 + \\cdots = -\\frac{1}{12}$」と俗に言われる謎めいた負の整数値の正体――を突き止めたい。

手がかりは<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の冒頭で見た$\\Gamma(s) = \\int_0^\\infty e^{-t} t^{s - 1}\\,dt$と等比級数の組合せにある。$\\operatorname{Re}(s) > 1$のとき各$n \\in \\mathbb{N}$に対して$\\Gamma(s)n^{-s} = \\int_0^\\infty e^{-nt} t^{s - 1}\\,dt$となり、和と積分の交換を正当化できれば、等比級数$\\sum_{n=1}^\\infty e^{-nt} = \\frac{1}{e^t - 1}$によって
$$
\\Gamma(s)\\zeta(s) = \\int_0^\\infty \\frac{t^{s - 1}}{e^t - 1}\\,dt
$$
というたった$1$本の積分へ凝縮される。しかしこの実積分もまた、$t \\to 0+$で分母$e^t - 1 \\sim t$が$0$になるせいで被積分関数の絶対値が$t^{\\operatorname{Re}(s) - 2}$のように振る舞い、やはり$\\operatorname{Re}(s) > 1$でしか絶対収束しない。

どうすれば$t = 0$の壁を消せるだろうか。答えは**「実軸上の$t = 0$を踏むのをやめ、複素平面から小さな円で原点をくるりと迂回する」**ことにある。正の実軸に沿って切り込みを入れ、上岸から原点へ近づいて小円で回り込み、下岸から無限遠へ戻る**ハンケル路**（Hankel contour）をとれば、複素積分はすべての$s \\in \\mathbb{C}$で収束する**整関数**$H(s)$へ生まれ変わる。しかもそこへ前章の相補公式$\\frac{\\sin(\\pi s)}{\\pi}\\Gamma(s) = \\frac{1}{\\Gamma(1 - s)}$が噛み合うことで$\\zeta(s) = \\Gamma(1 - s)H(s)$が得られ、このハンケル積分$H(s)$は次章の**リーマンの関数等式**をも生み出す二刀流の鍵になる。

本章では<!--ref:continuation#sec-13-1|§{n}.1-->[§13.1](#sec-13-1)<!--/ref-->で**メリン積分表示**の正当化とハンケル路の設計を、<!--ref:continuation#sec-13-2|§{n}.2-->[§13.2](#sec-13-2)<!--/ref-->で全平面への一意的な有理型解析接続を、<!--ref:continuation#sec-13-3|§{n}.3-->[§13.3](#sec-13-3)<!--/ref-->で**ベルヌーイ数**を通じた負の整数値$\\zeta(-n)$と**自明な零点**$\\zeta(-2k) = 0$を完全証明する。

---

<a id="sec-13-1"></a>
## §13.1 メリン積分とハンケル路の設計

::: prereq
### 対数主値と正底の複素べき | <!--ref:complex-powers#thm-6-4|第{n}章 §{n}.4 定理 {n}.4-->[第6章 §6.4 定理 6.4](./ch06-holomorphic-and-complex-powers.md#thm-6-4)<!--/ref-->
主値$\\operatorname{Log} z$の正則性、$e^z = 1 \\iff z \\in 2\\pi i\\mathbb{Z}$（<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->）、および正底$a^s$の指数法則と$|a^s| = a^{\\operatorname{Re}(s)}$（<!--ref:complex-powers#prop-6-3|命題 {n}.3-->[命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->）。

### オイラー積分と階乗補間 | <!--ref:gamma-function#lem-12-1|第{n}章 §{n}.1 補題 {n}.1-->[第12章 §12.1 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->
$\\operatorname{Re}(s) > 0$における$\\Gamma(s) = \\int_0^\\infty e^{-t} t^{s - 1}\\,dt$の絶対収束性。
:::

まず章頭の**メリン積分**（Mellin integral）による表示を、有限等比級数と剰余積分の直接評価によって厳密に証明しよう（項別積分を安易に用いず、剰余が$0$へ収束することを手で確かめる）。

<a id="lem-13-1"></a>
> **補題 13.1（$\\operatorname{Re}(s) > 1$における$\\Gamma(s)\\zeta(s)$のメリン積分表示）**
> $\\operatorname{Re}(s) > 1$を満たすすべての$s \\in \\mathbb{C}$に対して、広義リーマン積分$\\int_0^\\infty \\frac{t^{s - 1}}{e^t - 1}\\,dt$は絶対収束し、
>
> $$
> \\Gamma(s)\\zeta(s) = \\int_0^\\infty \\frac{t^{s - 1}}{e^t - 1}\\,dt
> $$
>
> が成り立つ（$t^{s - 1} = \\exp\\bigl((s - 1)\\log t\\bigr)$）。

**証明.** $s = \\sigma + i\\tau$（$\\sigma > 1$）を固定する。$t > 0$で$e^t - 1 = \\sum_{k=1}^\\infty \\frac{t^k}{k!} > t$、また$t \\ge 1$で$e^t - 1 = e^t(1 - e^{-t}) \\ge (1 - e^{-1})e^t$ゆえ、
$$
\\left|\\frac{t^{s - 1}}{e^t - 1}\\right|
\\le \\begin{cases}
t^{\\sigma - 2} & (0 < t \\le 1), \\\\
(1 - e^{-1})^{-1} e^{-t} t^{\\sigma - 1} & (t > 1).
\\end{cases}
$$
$\\sigma - 2 > -1$より$\\int_0^1 t^{\\sigma - 2}\\,dt = \\frac{1}{\\sigma - 1} < \\infty$、またオイラー積分の収束より$\\int_1^\\infty e^{-t} t^{\\sigma - 1}\\,dt \\le \\Gamma(\\sigma) < \\infty$だから絶対収束する。

各$n \\in \\mathbb{N}$と$0 < \\varepsilon < R$で置換$u = nt$を行い$\\varepsilon \\to 0+,\\ R \\to +\\infty$とすれば$\\int_0^\\infty e^{-nt} t^{s - 1}\\,dt = \\Gamma(s)n^{-s}$（絶対収束）を得る。任意の$N \\in \\mathbb{N}$と$t > 0$に対し有限等比級数より
$$
\\frac{1}{e^t - 1} - \\sum_{n=1}^N e^{-nt}
= \\frac{e^{-Nt}}{e^t - 1}.
$$
両辺に$t^{s - 1}$を掛けて$(0, \\infty)$で積分する（各項は絶対収束するから線形性が成り立つ）：
$$
\\begin{aligned}
&\\int_0^\\infty \\frac{t^{s - 1}}{e^t - 1}\\,dt
- \\Gamma(s)\\sum_{n=1}^N n^{-s} \\\\
&\\quad = \\int_0^\\infty \\frac{e^{-Nt} t^{s - 1}}{e^t - 1}\\,dt.
\\end{aligned}
$$
右辺を$R_N(s)$とおくと、$e^t - 1 > t$と$\\sigma - 1 > 0$、および置換$u = Nt$より
$$
\\begin{aligned}
|R_N(s)|
&\\le \\int_0^\\infty e^{-Nt} t^{\\sigma - 2}\\,dt \\\\
&= N^{1 - \\sigma}\\Gamma(\\sigma - 1)
\\xrightarrow{N \\to \\infty} 0.
\\end{aligned}
$$
一方$\\sum_{n=1}^N n^{-s} \\to \\zeta(s)$ゆえ主張を得る。$\\blacksquare$

一方$0 < t \\le 1$では$m \\ge 1$に対し$t^m \\le t$ゆえ、指数級数に代入して$e^t - 1 = \\sum_{m=1}^\\infty \\frac{t^m}{m!} \\le (e - 1)t$を得る。よって実数$\\sigma \\le 1$では$t^{\\sigma - 1} \\ge 1$より$\\frac{t^{\\sigma - 1}}{e^t - 1} \\ge \\frac{1}{(e - 1)t}$となって原点側で発散し、一般の複素数$s = \\sigma + i\\tau$でも$\\left|\\frac{t^{s - 1}}{e^t - 1}\\right| = \\frac{t^{\\sigma - 1}}{e^t - 1}$ゆえ$\\operatorname{Re}(s) \\le 1$では絶対収束しない。

そこで発想を切り替えよう。$t^{s - 1}$ではなく、正の実軸$[0, +\\infty)$に沿って切り込みを入れた領域$\\mathbb{C} \\setminus [0, +\\infty)$上の正則関数
$$
(-z)^{s - 1} := \\exp\\bigl((s - 1)\\operatorname{Log}(-z)\\bigr)
$$
を考える（$-z \\in \\mathbb{C} \\setminus (-\\infty, 0]$に対する主値対数$\\operatorname{Log}(-z) = \\log|z| + i\\operatorname{Arg}(-z)$、$\\operatorname{Arg}(-z) \\in (-\\pi, \\pi)$を用いる）。なぜ<!--ch:residues-->[第9章](./ch09-laurent-series-and-residues.md)<!--/ch-->の鍵穴積分のように同じ切断領域$\\mathbb{C} \\setminus [0, +\\infty)$上で開区間$0 < \\arg z < 2\\pi$にとった正則枝$z^{s - 1}$（両岸での極限$\\arg z \\to 0+,\\ 2\\pi-$）ではなく、$(-z)^{s - 1}$を使うのか。どちらの枝も$\\mathbb{C} \\setminus [0, +\\infty)$上で正則につながり不連続ではないが、$-z$の主値にとれば負の実軸上の点$z = -r$（$-z = r > 0$）を偏角$0$の基準として上岸極限$-\\pi$と下岸極限$+\\pi$が対称に振り分けられ、両岸の位相差から余分な因子$e^{i\\pi s}$を伴わずに直接$e^{i\\pi(s - 1)} - e^{-i\\pi(s - 1)} = -2i\\sin(\\pi s)$が現れて相補公式と噛み合うからである！ 正の実数$t > 0$と小角$\\delta \\in (0, \\frac{\\pi}{2})$で具体的に追うと次の通りである：
- **上岸**（$z = t e^{i\\delta}$）
  $-z = t e^{i(-\\pi + \\delta)}$（第$3$象限）ゆえ$\\operatorname{Arg}(-z) = -\\pi + \\delta \\to -\\pi$、したがって$(-z)^{s - 1} \\to t^{s - 1}e^{-i\\pi(s - 1)}$。
- **原点周りの正向き円周**（$z = r e^{i\\theta},\\ \\theta \\in (0, 2\\pi)$）
  $-z = r e^{i(\\theta - \\pi)}$で$\\theta - \\pi \\in (-\\pi, \\pi)$ゆえ$\\operatorname{Arg}(-r e^{i\\theta}) = \\theta - \\pi$となり、$\\theta \\to 0+$で$-\\pi$、$\\theta \\to 2\\pi-$で$+\\pi$へ連続に繋がる。
- **下岸**（$z = t e^{-i\\delta}$）
  $-z = t e^{i(\\pi - \\delta)}$（第$2$象限）ゆえ$\\operatorname{Arg}(-z) = \\pi - \\delta \\to +\\pi$、したがって$(-z)^{s - 1} \\to t^{s - 1}e^{+i\\pi(s - 1)}$。

上岸は$\\infty \\to r$の向き、下岸は$r \\to \\infty$の向きに進むため、両岸の寄与を足し合わせると
$$
-\\int_r^\\infty \\frac{t^{s - 1}e^{-i\\pi(s - 1)}}{e^t - 1}\\,dt + \\int_r^\\infty \\frac{t^{s - 1}e^{i\\pi(s - 1)}}{e^t - 1}\\,dt
= \\bigl(e^{i\\pi(s - 1)} - e^{-i\\pi(s - 1)}\\bigr)\\int_r^\\infty \\frac{t^{s - 1}}{e^t - 1}\\,dt
$$
となり、$e^{i\\pi(s - 1)} - e^{-i\\pi(s - 1)} = 2i\\sin(\\pi(s - 1)) = -2i\\sin(\\pi s)$が現れて、ちょうどオイラーの相補公式$\\frac{\\sin(\\pi s)}{\\pi}\\Gamma(s) = \\frac{1}{\\Gamma(1 - s)}$が噛み合う仕組みになっている<!--mn:mn-13-1-->！

::: margin mn-13-1 | 定義冒頭の負号と半径$r < 2\\pi$の理由 | オイラーの相補公式$\\frac{\\sin(\\pi s)}{\\pi}\\Gamma(s) = \\frac{1}{\\Gamma(1 - s)}$が噛み合う仕組みになっている
上岸（向き$\\infty \\to r$・偏角$-\\pi$）と下岸（向き$r \\to \\infty$・偏角$+\\pi$）の係数の和は$e^{i\\pi(s-1)} - e^{-i\\pi(s-1)} = 2i\\sin(\\pi(s - 1)) = -2i\\sin(\\pi s)$と負符号を伴います。そのため定義冒頭に負号$-\\frac{1}{2\\pi i}$を置くことで直線部の係数が正の$+\\frac{\\sin(\\pi s)}{\\pi}$になります。また$e^z - 1 = 0 \\iff z \\in 2\\pi i\\mathbb{Z}$なので、原点の次の極$\\pm 2\\pi i$を避けるため$0 < r < 2\\pi$にとります。
:::

<a id="def-13-1"></a>
> **定義 13.1（ハンケル路$\\mathcal{H}_r$とハンケル積分$H(s)$）**
> $r \\in (0, 2\\pi)$と$s \\in \\mathbb{C}$に対し、上岸・小円・下岸の$3$つの積分
>
> $$
> \\begin{aligned}
> I_{\\mathrm{top}}(s; r)
> &:= -\\int_r^\\infty \\frac{t^{s - 1} e^{-i\\pi(s - 1)}}{e^t - 1}\\,dt, \\\\
> I_{\\mathrm{circ}}(s; r)
> &:= \\int_0^{2\\pi} \\frac{e^{(s - 1)(\\log r + i(\\theta - \\pi))}}{e^{r e^{i\\theta}} - 1}\\,i r e^{i\\theta}\\,d\\theta, \\\\
> I_{\\mathrm{bot}}(s; r)
> &:= \\int_r^\\infty \\frac{t^{s - 1} e^{i\\pi(s - 1)}}{e^t - 1}\\,dt
> \\end{aligned}
> $$
>
> の和を$\\int_{\\mathcal{H}_r} \\frac{(-z)^{s - 1}}{e^z - 1}\\,dz$と表し、**ハンケル積分**（Hankel integral）を
>
> $$
> \\begin{aligned}
> H^{(r)}(s)
> &:= -\\frac{1}{2\\pi i}\\int_{\\mathcal{H}_r} \\frac{(-z)^{s - 1}}{e^z - 1}\\,dz \\\\
> &= \\frac{\\sin(\\pi s)}{\\pi}\\int_r^\\infty \\frac{t^{s - 1}}{e^t - 1}\\,dt \\\\
> &\\quad - \\frac{1}{2\\pi i} I_{\\mathrm{circ}}(s; r)
> \\end{aligned}
> $$
>
> と定める（$I_{\\mathrm{top}} + I_{\\mathrm{bot}}$の係数が$e^{i\\pi(s - 1)} - e^{-i\\pi(s - 1)} = -2i\\sin(\\pi s)$であることによる）。

定義冒頭の負号がどう効くか、整数$s = 1, 0, -1$で見通しを立てておこう。いずれの点でも$\\sin(\\pi s) = 0$で無限遠へ向かう直線部が丸ごと消え、小円上で分子の$(-z)^{s - 1}$が一価の整数べきに戻るため、
$$
\\begin{aligned}
H^{(r)}(1)
&= -\\frac{1}{2\\pi i}\\int_{C(0, r)} \\frac{dz}{e^z - 1}
= -\\operatorname{Res}_{z = 0}\\frac{1}{e^z - 1} = -1, \\\\
H^{(r)}(0)
&= +\\frac{1}{2\\pi i}\\int_{C(0, r)} \\frac{dz}{z(e^z - 1)}
= +\\operatorname{Res}_{z = 0}\\frac{1}{z(e^z - 1)}, \\\\
H^{(r)}(-1)
&= -\\frac{1}{2\\pi i}\\int_{C(0, r)} \\frac{dz}{z^2(e^z - 1)}
= -\\operatorname{Res}_{z = 0}\\frac{1}{z^2(e^z - 1)}
\\end{aligned}
$$
という符号付きの原点留数に帰着する<!--mn:mn-13-2-->。なんと$\\zeta(s)$の$s = 1$での挙動も、負の整数での値も、すべて原点$z = 0$の留数としてこの小円の中に畳み込まれているのである！

::: margin mn-13-2 | 小円がすべてを記憶している理由 | 符号付きの原点留数に帰着する
整数点$s \\in \\mathbb{Z}$では$(-z)^{s - 1} = (-1)^{s - 1} z^{s - 1}$が一価関数に戻るため、上岸と下岸の積分が完全に打ち消し合って消えます。つまり、本来$t = 0$の壁の向こうに隠れていた$\\zeta(-n)$の情報が、原点を囲む小円周の$1$周積分へ純粋に抽出されるのです。
:::

---

<a id="sec-13-2"></a>
## §13.2 ハンケル積分表示と$\\zeta(s)$の全平面有理型接続

::: prereq
### 星形領域のコーシーの積分定理 | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->
星形領域内の閉曲線積分の消滅と線積分の基本性質（<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->）。

### 一致の定理・パラメータ積分・$\\Omega_+$への接続 | <!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
一致の定理（<!--ref:identity-continuation#thm-8-1|定理 {n}.1-->[定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）、可積分優関数による広義積分の正則性（<!--ref:identity-continuation#thm-8-4|定理 {n}.4-->[定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->）、および$\\Omega_+$上の$\\zeta(s)$の正則性。

### 除去可能特異点と留数公式 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
除去可能特異点定理と商の留数公式（<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref-->）。

### 有理型関数の演算と一致の定理 | <!--ref:argument-products#prop-10-1|第{n}章 §{n}.1 命題 {n}.1-->[第10章 §10.1 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->
有理型関数の積の有理型性と一致の定理。

### $\\Gamma(s)$の極と整関数版相補公式 | <!--ref:gamma-function#thm-12-3|第{n}章 §{n}.3 定理 {n}.3-->[第12章 §12.3 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->
極の留数（<!--ref:gamma-function#thm-12-1|定理 {n}.1-->[定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->）、整関数$\\frac{1}{\\Gamma(s)}$の補完値（<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）、整関数版相補公式$\\frac{1}{\\Gamma(s)}\\cdot\\frac{1}{\\Gamma(1 - s)} = \\frac{\\sin(\\pi s)}{\\pi}$。

### メリン積分とハンケル積分$H^{(r)}(s)$ | <!--ref:continuation#lem-13-1|§{n}.1 補題 {n}.1-->[§13.1 補題 13.1](#lem-13-1)<!--/ref-->
$\\operatorname{Re}(s) > 1$のメリン積分表示とハンケル積分$H^{(r)}(s)$（<!--ref:continuation#def-13-1|定義 {n}.1-->[定義 13.1](#def-13-1)<!--/ref-->）。
:::

いまや準備は整った。ここで小円半径$r \\in (0, 2\\pi)$の果たす$3$つの役割を整理しておこう。まず任意の$r \\in (0, 2\\pi)$を$1$つ固定すれば（原点以外の最初の極$\\pm 2\\pi i$を避けるため$2\\pi$未満にとる）、$H^{(r)}(s)$は$\\mathbb{C}$上の整関数になる。次にコーシーの積分定理から$H^{(r)}(s)$は$r \\in (0, 2\\pi)$に依存せず、ただ$1$つの**$\\mathbb{C}$上の整関数**$H(s)$を定める。最後に$\\operatorname{Re}(s) > 1$のときに限って$r \\to 0+$の極限をとると、小円積分が消えて恒等式$H(s) = \\frac{\\sin(\\pi s)}{\\pi}\\Gamma(s)\\zeta(s) = \\frac{1}{\\Gamma(1 - s)}\\zeta(s)$が得られる。したがって、これを裏返した
$$
\\zeta(s) := \\Gamma(1 - s)H(s)
$$
によって、$\\zeta(s)$が一挙に$\\mathbb{C}$全体の有理型関数へ解析接続される！

ここで読者が自然に抱くであろう疑問を先に確認しておこう。右辺の$\\Gamma(1 - s)$はすべての正の整数$s = 1, 2, 3, \\dots$で極を持つ。それなのに、なぜ$s = 1$の極だけが生き残り、$s = 2, 3, 4, \\dots$の極はきれいに消えるのか。理由は、正の整数$m \\ge 2$では$\\operatorname{Re}(m) > 1$ですでに$\\zeta(m)$が有限値として収束しているから$H(m) = \\frac{1}{\\Gamma(1 - m)}\\zeta(m) = 0$（相補公式から$\\frac{1}{\\Gamma(1 - m)} = 0$）となり、$H(s)$の零点が$m \\ge 2$における$\\Gamma(1 - s)$の極をすべて打ち消すからである<!--mn:mn-13-3-->。たとえば$s = 2$では$\\Gamma(1 - s)$が$s = 2$で$1$位の極を持つのに対し、$H(2) = 0$で相殺されて有限値$\\zeta(2) = \\frac{\\pi^2}{6}$に落ち着く。一方$s = 1$だけは$\\zeta(s)$自体が極を持っていた場所なので、$H(1) = -1 \\ne 0$となって打ち消されず、$(s - 1)\\Gamma(1 - s) \\to -1$と掛け合わされて$\\operatorname{Res}_{s=1}\\zeta(s) = (-1)(-1) = +1$が正確に復元される。

::: margin mn-13-3 | 正の整数$m \\ge 2$の極が消え$s = 1$だけが生き残る理由 | $H(s)$の零点が$m \\ge 2$における$\\Gamma(1 - s)$の極をすべて打ち消すからである
ハンケル積分そのもので見ても、正の整数$s = m \\in \\mathbb{N}$では$\\sin(\\pi m) = 0$ゆえ直線部が消え、小円上の被積分関数$\\frac{(-z)^{m - 1}}{e^z - 1}$だけが残ります。分母$e^z - 1$は常に原点$z = 0$に単純零点を持ちますが、$m \\ge 2$なら分子$(-z)^{m - 1}$に因子$z$があるため打ち消し合って$z = 0$で正則（留数$0$）となり、$H(m) = 0$となります。一方$m = 1$だけは分子が定数$1$となって$z = 0$に留数$+1$の単純極が残るため、前置係数$-\\frac{1}{2\\pi i}$と合わせて$H(1) = -1 \\ne 0$になります。
:::

<a id="thm-13-1"></a>
> **定理 13.1（ハンケル積分表示と$\\zeta(s)$の全平面への一意的有理型接続）**
> 1. **整関数性と半径$r$からの独立性**
>    任意の$r \\in (0, 2\\pi)$に対して$H^{(r)}(s)$は$\\mathbb{C}$上の**整関数**であり、その値は$r \\in (0, 2\\pi)$に依存しない。以下これを$H(s)$と記す。
> 2. **右半平面での一致**
>    $\\operatorname{Re}(s) > 1$を満たすすべての$s \\in \\mathbb{C}$に対して（$\\frac{1}{\\Gamma(1 - s)}$は$s = 2, 3, \\dots$での補完値$0$を含む整関数としての値）
>
>    $$
>    \\begin{aligned}
>    H(s)
>    &= \\frac{\\sin(\\pi s)}{\\pi}\\Gamma(s)\\zeta(s) \\\\
>    &= \\frac{1}{\\Gamma(1 - s)}\\zeta(s)
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 3. **全平面への一意的有理型解析接続**
>    $\\mathbb{C} \\setminus \\mathbb{N}$上で
>
>    $$
>    \\zeta(s) := \\Gamma(1 - s)H(s)
>    $$
>
>    と定めると、$s = 2, 3, 4, \\dots$はすべて**除去可能特異点**となって解消し、$\\zeta(s)$は$\\mathbb{C} \\setminus \\{1\\}$上正則な$\\mathbb{C}$上の有理型関数へ延長される。この延長は<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)の$\\Omega_+$上の延長と一致し、$s = 1$は唯一の極（**単純極**）であって$\\operatorname{Res}_{s=1}\\zeta(s) = 1$を満たす（また$H(1) = -1$、整数$m \\ge 2$で$H(m) = 0$）。さらに$\\mathbb{C} \\setminus \\{1\\}$上の正則関数として$\\operatorname{Re}(s) > 1$で$\\sum_{n=1}^\\infty n^{-s}$と一致するものはこの関数に限られる。

**証明.** **ステップ1（整関数性）.** $r \\in (0, 2\\pi)$を固定し、$J_r(s) := \\int_r^\\infty \\frac{t^{s - 1}}{e^t - 1}\\,dt$にパラメータ積分の正則性定理を$\\Omega = \\mathbb{C},\\ I = (r, \\infty)$で適用する。被積分関数$(s, t) \\mapsto \\frac{t^{s - 1}}{e^t - 1}$は$\\mathbb{C} \\times (r, \\infty)$上で連続であり、各$t > r$を固定すると$s$について整関数である。任意の非空コンパクト集合$K \\subset \\mathbb{C}$に対し$\\sigma_1 := \\min_{s \\in K}\\operatorname{Re}(s),\\ \\sigma_2 := \\max_{s \\in K}\\operatorname{Re}(s)$とおき、自然数$m \\ge \\sigma_2 - 1$を選ぶ。$t > r$では$e^t - 1 \\ge (1 - e^{-r})e^t$であり、また$r < t \\le 1$では$t^{\\operatorname{Re}(s) - 1} \\le t^{\\sigma_1 - 1} \\le \\max(r^{\\sigma_1 - 1}, 1)$、$t > \\max(r, 1)$では$t^{\\operatorname{Re}(s) - 1} \\le t^{\\sigma_2 - 1} \\le t^m < 2^m m!\\, e^{t/2}$ゆえ、
$$
M_K(t) := \\frac{\\max(r^{\\sigma_1 - 1}, 1) + 2^m m!\\, e^{t/2}}{(1 - e^{-r})e^t}
$$
が$K \\times (r, \\infty)$上で被積分関数を抑え、$\\int_r^\\infty M_K(t)\\,dt < \\infty$を満たす。よって$J_r(s)$は整関数である。

小円部$I_{\\mathrm{circ}}(s; r)$も、$|z| = r \\in (0, 2\\pi)$上で分母に零点がなく$c_r := \\min_{\\theta \\in [0, 2\\pi]}|e^{r e^{i\\theta}} - 1| > 0$であり、両端$\\theta = 0, 2\\pi$で片側値（偏角$-\\pi, +\\pi$）をとることで被積分関数は$\\mathbb{C} \\times [0, 2\\pi]$上で連続かつ各$\\theta \\in [0, 2\\pi]$で$s$の整関数となる。したがって任意のコンパクト集合$K$上で定数優関数がとれて$I_{\\mathrm{circ}}(s; r)$も整関数となり、$H^{(r)}(s)$は整関数である。

**ステップ2（$r \\in (0, 2\\pi)$からの独立性）.** $0 < r_1 < r_2 < 2\\pi$と$s \\in \\mathbb{C}$を固定する。開集合$U_0 := D(0, 2\\pi) \\setminus [0, 2\\pi)$は$-r_1$中心の星形領域であり（凸集合$D(0, 2\\pi)$と$-r_1$中心の星形領域$\\mathbb{C} \\setminus [0, +\\infty)$の共通部分）、$D(0, 2\\pi)$内の$e^z - 1$の零点は$z = 0 \\notin U_0$のみゆえ$f_s(z) := \\frac{(-z)^{s - 1}}{e^z - 1}$は$U_0$上で正則である。

各$\\delta \\in (0, \\frac{\\pi}{4})$に対し、$U_0$内の閉曲線$\\Gamma_\\delta := \\gamma_+^\\delta + C_{r_1, \\delta} + \\gamma_-^\\delta + (-C_{r_2, \\delta})$を、上岸$\\gamma_+^\\delta$（$z = t e^{i\\delta},\\ dz = e^{i\\delta}\\,dt,\\ t\\colon r_2 \\to r_1$）、内円弧$C_{r_1, \\delta}$（$r_1 e^{i\\theta},\\ \\theta\\colon \\delta \\to 2\\pi - \\delta$）、下岸$\\gamma_-^\\delta$（$z = t e^{-i\\delta},\\ dz = e^{-i\\delta}\\,dt,\\ t\\colon r_1 \\to r_2$）、外円弧$-C_{r_2, \\delta}$（$r_2 e^{i\\theta},\\ \\theta\\colon 2\\pi - \\delta \\to \\delta$）の連結で定める。星形領域のコーシーの積分定理より$\\int_{\\Gamma_\\delta} f_s(z)\\,dz = 0$である。

直線部分の被積分関数は上岸で$\\frac{e^{(s - 1)(\\log t + i(-\\pi + \\delta))}}{e^{t e^{i\\delta}} - 1} e^{i\\delta}$、下岸で$\\frac{e^{(s - 1)(\\log t + i(\\pi - \\delta))}}{e^{t e^{-i\\delta}} - 1} e^{-i\\delta}$である。コンパクト集合$[r_1, r_2] \\times [0, \\frac{\\pi}{4}]$上では$\\operatorname{Re}(t e^{\\pm i\\delta}) = t\\cos\\delta \\ge \\frac{r_1}{\\sqrt{2}} > 0$ゆえ$|e^{t e^{\\pm i\\delta}} - 1| \\ge e^{r_1/\\sqrt{2}} - 1 > 0$であり、$\\delta = 0$には上岸と下岸で別々の片側極限（偏角$-\\pi$と$+\\pi$）を与えることでそれぞれの被積分関数は$[r_1, r_2] \\times [0, \\frac{\\pi}{4}]$上で連続（ゆえに一様連続）になる。したがって$\\delta \\to 0+$で$e^{\\pm i\\delta} \\to 1$のもと$t \\in [r_1, r_2]$上一様収束して、両岸の極限は$I_{\\mathrm{top}}(s; r_1) - I_{\\mathrm{top}}(s; r_2)$と$I_{\\mathrm{bot}}(s; r_1) - I_{\\mathrm{bot}}(s; r_2)$になる。また両円弧の被積分関数も両端$\\theta = 0, 2\\pi$で片側値をとれば分母に零点のない閉区間$[0, 2\\pi]$上で連続（ゆえに有界）だから、$\\delta \\to 0+$の極限は$I_{\\mathrm{circ}}(s; r_1)$と$-I_{\\mathrm{circ}}(s; r_2)$になる。合計が$0$であるから$-\\frac{1}{2\\pi i}$を掛けて$H^{(r_1)}(s) = H^{(r_2)}(s)$を得る。

**ステップ3（$\\operatorname{Re}(s) > 1$での$r \\to 0+$極限と(2)）.** $s = \\sigma + i\\tau$（$\\sigma > 1$）を固定し、$r \\in (0, \\frac{1}{2}]$をとる。$|z| = r \\le \\frac{1}{2}$では
$$
\\begin{aligned}
\\left|\\frac{e^z - 1}{z} - 1\\right|
&\\le r\\sum_{k=2}^\\infty \\frac{1}{k!} \\\\
&= r(e - 2) < \\frac{1}{2}
\\end{aligned}
$$
ゆえ$|e^z - 1| \\ge \\frac{r}{2}$である。また$\\theta \\in (0, 2\\pi)$で$\\left|e^{(s - 1)(\\log r + i(\\theta - \\pi))}\\right| \\le r^{\\sigma - 1} e^{\\pi|\\tau|}$だから、
$$
\\begin{aligned}
|I_{\\mathrm{circ}}(s; r)|
&\\le \\int_0^{2\\pi} \\frac{r^{\\sigma - 1} e^{\\pi|\\tau|}}{r/2} r\\,d\\theta \\\\
&= 4\\pi e^{\\pi|\\tau|} r^{\\sigma - 1}
\\xrightarrow{r \\to 0+} 0.
\\end{aligned}
$$
一方<!--ref:continuation#lem-13-1|補題 {n}.1-->[補題 13.1](#lem-13-1)<!--/ref-->の絶対収束から$J_r(s) \\to \\Gamma(s)\\zeta(s)$ゆえ、$r$独立性よりすべての$\\operatorname{Re}(s) > 1$で$H(s) = \\frac{\\sin(\\pi s)}{\\pi}\\Gamma(s)\\zeta(s)$を得る。ここで$1/\\Gamma(w)$を$w \\in \\mathbb{Z}_{\\le 0}$での値$0$で補完して整関数へ延長したものを$W(w)$とおく。整関数版相補公式は$W(s)W(1 - s) = \\frac{\\sin(\\pi s)}{\\pi}$であり、$\\operatorname{Re}(s) > 1$では$\\Gamma(s)$が正則かつ非零で$\\Gamma(s)W(s) = 1$ゆえ、両辺に$\\Gamma(s)$を掛けて$\\frac{\\sin(\\pi s)}{\\pi}\\Gamma(s) = W(1 - s)$、すなわち$H(s) = W(1 - s)\\zeta(s)$（$s = 2, 3, \\dots$では補完値$W(1 - s) = 0$）を得る。

**ステップ4（全平面への接続と極の確定）.** $Z(s) := \\Gamma(1 - s)H(s)$は有理型関数と整関数の積ゆえ、有理型関数の積の有理型性より$\\mathbb{C}$上の有理型関数であり、極の候補は$\\Gamma(1 - s)$の極集合$\\mathbb{N}$に限られる。

各整数$m \\ge 2$では、ステップ3の$H(s) = W(1 - s)\\zeta(s)$（$\\operatorname{Re}(s) > 1$）と$W(1 - m) = 0$から$H(m) = 0$であり、穿孔近傍$D^*(m, \\frac{1}{2})$で$Z(s)$が正則関数$\\zeta(s)$に一致するため、除去可能特異点定理より$s = m$は除去可能特異点となって$\\zeta(m)$で補完される。

$s = 1$では$\\sin\\pi = 0$かつ$(-z)^0 = 1$ゆえ、商の留数公式より
$$
\\begin{aligned}
H(1)
&= -\\frac{1}{2\\pi i}\\int_{C(0, r)} \\frac{dz}{e^z - 1} \\\\
&= -\\operatorname{Res}_{z=0}\\frac{1}{e^z - 1} \\\\
&= -1.
\\end{aligned}
$$
また$w := 1 - s$とおけば$(s - 1)\\Gamma(1 - s) = -w\\Gamma(w) \\xrightarrow{s \\to 1} -1$ゆえ、
$$
\\begin{aligned}
\\lim_{s \\to 1}(s - 1)Z(s)
&= (-1)\\cdot H(1) \\\\
&= 1 \\ne 0.
\\end{aligned}
$$
したがって$s = 1$は$Z(s)$の単純極で$\\operatorname{Res}_{s=1}Z(s) = 1$である。

最後に、$Z(s)$は$\\mathbb{C} \\setminus \\{1\\}$上正則で$\\operatorname{Re}(s) > 1$において$\\Omega_+$上の延長$\\zeta(s)$に一致するから、連結領域$\\Omega_+$上の一致の定理より$\\Omega_+$全域で一致する。$\\mathbb{C} \\setminus \\{1\\}$も連結領域（任意の$2$点を線分と$1$を迂回する小半円で結べる）ゆえ、$\\operatorname{Re}(s) > 1$で$\\sum_{n=1}^\\infty n^{-s}$と一致する$\\mathbb{C} \\setminus \\{1\\}$上の正則関数は$Z(s)$ただ$1$つに限られる。$\\blacksquare$

ここで小円半径$r$の壁に注目しよう。$0 < r < 2\\pi$の範囲では$H^{(r)}(s)$は一定値$H(s)$に保たれるが、外円半径$R$を$2\\pi$より外側へ広げていくと、虚軸上の極$z = \\pm 2\\pi i k$を$1$対ずつ次々に拾い上げる。次章（<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->）の関数等式へ進む前に、このハンケル路の変形と極拾い上げの幾何学的感覚を図解で掴んでおこう。

<a id="fig-13-01"></a>
::: figure fig-13-01 対話型図解 13.1：ハンケル路の変形と極$\\pm 2\\pi i n$の拾い上げ
1. $r = 1.5$を固定して外円半径$R$を$2.5$〜$29$で動かし、極上の$R = 2\\pi$（外円積分は未定義）と極手前の$R = 6.28$の違いや、極対$\\pm 2\\pi i k$の通過で留数和$S_N(s)$が段差状に変わる様子を観察しよう。
2. $s = -1$で$R$を$3\\pi, 5\\pi, 7\\pi, 9\\pi$に近い値へ順に動かし、留数和$S_N(s)$と外円積分の寄与$-\\frac{1}{2\\pi i}I_{\\mathrm{circ}}(s; R)$の大きさを比べよう（数値観察であり、厳密な極限証明は次章で行う）。
:::

::: tip ここを覚えておこう（後の章への伏線）：ハンケル積分$H(s)$の2つの顔
<!--ref:continuation#thm-13-1|定理 {n}.1-->[定理 13.1](#thm-13-1)<!--/ref-->の$\\zeta(s) = \\Gamma(1 - s)H(s)$には$2$つの使い方があります。第$1$に、$s = -n$（負の整数）では直線部が消えて原点$z = 0$の小円留数だけになり、次節で求める特殊値と自明な零点を生み出します。第$2$に、$\\operatorname{Re}(s) < 0$では外円を無限大へ膨らませて虚軸上の極$\\pm 2\\pi i k$の留数を拾うことで、次章（<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->）のリーマンの関数等式、すなわち1859年原論文の第$1$証明を現代化した等式が導かれます（原論文全体の読解とテータ変換による第$2$証明は第V部の<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->で扱います）。
:::

---

<a id="sec-13-3"></a>
## §13.3 負の整数値・ベルヌーイ数と自明な零点

::: prereq
### テイラー展開と係数の一意性 | <!--ref:cauchy-integral#thm-7-5|第{n}章 §{n}.4 定理 {n}.5-->[第7章 §7.4 定理 7.5](./ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref-->
開円板$D(0, 2\\pi)$上の正則関数のべき級数展開可能性と、項別微分・テイラー係数の一意性（<!--ref:complex-powers#thm-6-3|第{n}章 定理 {n}.3-->[第6章 定理 6.3](./ch06-holomorphic-and-complex-powers.md#thm-6-3)<!--/ref-->）。

### ローラン展開と留数 | <!--ref:residues#def-9-2|第{n}章 §{n}.2 定義 {n}.2-->[第9章 §9.2 定義 9.2](./ch09-laurent-series-and-residues.md#def-9-2)<!--/ref-->
ローラン展開の一意性（<!--ref:residues#thm-9-1|定理 {n}.1-->[定理 9.1](./ch09-laurent-series-and-residues.md#thm-9-1)<!--/ref-->）と留数$c_{-1} = \\frac{1}{2\\pi i}\\int_{C(0, r)} f(w)\\,dw$。

### 階乗補間 | <!--ref:gamma-function#lem-12-1|第{n}章 §{n}.1 補題 {n}.1-->[第12章 §12.1 補題 12.1](./ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref-->
すべての$n \\in \\mathbb{Z}_{\\ge 0}$に対する$\\Gamma(n + 1) = n!$。

### ハンケル積分表示 | <!--ref:continuation#thm-13-1|§{n}.2 定理 {n}.1-->[§13.2 定理 13.1](#thm-13-1)<!--/ref-->
$\\mathbb{C} \\setminus \\mathbb{N}$上の表示$\\zeta(s) = \\Gamma(1 - s)H(s)$。
:::

「$1 + 2 + 3 + \\cdots = -\\frac{1}{12}$」という不思議な等式を見かけたことがあるかもしれない。むろん級数$\\sum_{n=1}^\\infty n$自体は$+\\infty$へ発散するので文字通りの和が$-\\frac{1}{12}$になるわけではない。この式の正確な数学的意味は、$\\operatorname{Re}(s) > 1$の$\\sum_{n=1}^\\infty n^{-s}$を全平面へ一意に解析接続した$\\zeta(s)$の$s = -1$における値が$\\zeta(-1) = -\\frac{1}{12}$である、ということである。

$s = -n$（$n \\in \\mathbb{Z}_{\\ge 0}$）では$\\sin(-\\pi n) = 0$で直線部が丸ごと消え、原点周りの小円留数だけが残る。その係数を担うのがベルヌーイ数である。

<a id="def-13-2"></a>
> **定義 13.2（ベルヌーイ数$B_n$）**
> $e^z - 1 = 0 \\iff z \\in 2\\pi i\\mathbb{Z}$より$\\lvert z\\rvert < 2\\pi$における分母の零点は$z = 0$のみであるから、関数$g(z) := \\frac{z}{e^z - 1}$は$D^*(0, 2\\pi)$上で正則であり、$\\lim_{z \\to 0} g(z) = 1$ゆえ$g(0) := 1$と補完すれば$D(0, 2\\pi)$上で正則である。そのテイラー展開
>
> $$
> \\frac{z}{e^z - 1} = \\sum_{n=0}^\\infty \\frac{B_n}{n!} z^n
> \\qquad (\\lvert z\\rvert < 2\\pi)
> $$
>
> において$z^n$の係数の$n!$倍、すなわち$\\frac{z^n}{n!}$の係数として定まる$\\{B_n\\}_{n=0}^\\infty$を**ヤコブ・ベルヌーイ**（Jacob Bernoulli）に因み**ベルヌーイ数**（Bernoulli numbers）という（本書では$B_1 = -\\frac{1}{2}$となるこの標準規約を用いる<!--mn:mn-13-4-->）。

::: margin mn-13-4 | ベルヌーイ数の符号規約 | 本書では$B_1 = -\\frac{1}{2}$となるこの標準規約を用いる
文献によっては$\\frac{z}{1 - e^{-z}} = \\frac{z}{e^z - 1} + z$を母関数として$B_1^+ = +\\frac{1}{2}$とする規約もあります。$n \\ne 1$では両規約は一致しますが$n = 1$だけ符号が反転します。$B_1 = -\\frac{1}{2}$規約では$\\zeta(-n) = (-1)^n\\frac{B_{n+1}}{n+1}$が$n = 0$を含め例外なく1本の式で表せます。
:::

<a id="lem-13-2"></a>
> **補題 13.2（ベルヌーイ数の漸化式・有理性・奇数番の消滅）**
> 1. **初期値と漸化式**
>
>    $B_0 = 1$であり、任意の$m \\in \\mathbb{N}$に対して
>
>    $$
>    \\sum_{k=0}^m \\binom{m + 1}{k} B_k = 0
>    $$
>
>    が成り立つ。とくにすべての$n \\in \\mathbb{Z}_{\\ge 0}$で$B_n \\in \\mathbb{Q}$であり、
>
>    $$
>    \\begin{aligned}
>    B_0 &= 1, & B_1 &= -\\frac{1}{2}, & B_2 &= \\frac{1}{6}, \\\\
>    B_3 &= 0, & B_4 &= -\\frac{1}{30}, & B_6 &= \\frac{1}{42}.
>    \\end{aligned}
>    $$
>
> 2. **$3$以上の奇数番の消滅**
>
>    すべての正の整数$k \\in \\mathbb{N}$に対して$B_{2k+1} = 0$である。

**証明.** **(1)** $D(0, 2\\pi)$上で$z = (e^z - 1)g(z) = \\left(\\sum_{j=1}^\\infty \\frac{z^j}{j!}\\right)\\left(\\sum_{k=0}^\\infty \\frac{B_k}{k!} z^k\\right)$が絶対収束する。べき級数展開の係数比較により、$z^1$の係数から$B_0 = 1$、また$m \\ge 1$の$z^{m+1}$の係数から$\\sum_{k=0}^m \\frac{B_k}{k!(m + 1 - k)!} = 0$を得る。両辺に$(m + 1)!$を掛ければ漸化式が従い、$\\binom{m+1}{m} = m + 1 \\ne 0$ゆえ帰納的に$B_n \\in \\mathbb{Q}$である。$m = 1, 2, 3, 4$を順に解くと、
$$
\\begin{aligned}
1 + 2B_1 &= 0 &&\\implies B_1 = -\\frac{1}{2}, \\\\
1 + 3B_1 + 3B_2 &= 0 &&\\implies B_2 = \\frac{1}{6}, \\\\
1 + 4B_1 + 6B_2 + 4B_3 &= 0 &&\\implies B_3 = 0, \\\\
1 + 5B_1 + 10B_2 + 5B_4 &= 0 &&\\implies B_4 = -\\frac{1}{30}
\\end{aligned}
$$
を得る。さらに$m = 5$では$1 + 6B_1 + 15B_2 + 15B_4 + 6B_5 = 6B_5 = 0$より$B_5 = 0$となり、$m = 6$では
$$
\\begin{aligned}
1 + 7B_1 + 21B_2 + 35B_4 + 7B_6 &= 0, \\\\
1 - \\frac{7}{2} + \\frac{7}{2} - \\frac{7}{6} + 7B_6 &= 0
\\end{aligned}
$$
から$B_6 = \\frac{1}{42}$を得る（$B_8, B_{10}$の計算と$\\zeta(-7), \\zeta(-9)$の導出は<!--ex:continuation#exr-13-1|問題 {n}.1-->[問題 13.1](../exercises/ex13.md#exr-13-1)<!--/ex-->で扱う）。

**(2)** $D^*(0, 2\\pi)$上で
$$
\\begin{aligned}
h(z)
&:= g(z) + \\frac{z}{2} \\\\
&= \\frac{z(e^{z/2} + e^{-z/2})}{2(e^{z/2} - e^{-z/2})}
\\end{aligned}
$$
とおき$h(0) := 1$と定める。$z \\mapsto -z$で分子・分母とも符号が反転するため$h(-z) = h(z)$（偶関数）である。他方$B_1 = -\\frac{1}{2}$より
$$
\\begin{aligned}
h(z) &= 1 + \\sum_{n=2}^\\infty \\frac{B_n}{n!} z^n, \\\\
h(-z) &= 1 + \\sum_{n=2}^\\infty (-1)^n \\frac{B_n}{n!} z^n.
\\end{aligned}
$$
係数を比較すれば、すべての$k \\in \\mathbb{N}$で$B_{2k+1} = -B_{2k+1}$、ゆえに$B_{2k+1} = 0$を得る。$\\blacksquare$

<a id="thm-13-2"></a>
> **定理 13.2（負の整数における$\\zeta(s)$の値と自明な零点）**
> 1. **ベルヌーイ数による特殊値公式**
>
>    すべての非負整数$n \\in \\mathbb{Z}_{\\ge 0}$に対して
>
>    $$
>    \\begin{aligned}
>    H(-n) &= (-1)^n \\frac{B_{n+1}}{(n + 1)!}, \\\\
>    \\zeta(-n) &= (-1)^n \\frac{B_{n+1}}{n + 1}
>    \\end{aligned}
>    $$
>
>    が成り立つ。とくに
>
>    $$
>    \\begin{aligned}
>    \\zeta(0) &= -\\frac{1}{2}, & \\zeta(-1) &= -\\frac{1}{12}, \\\\
>    \\zeta(-3) &= \\frac{1}{120}, & \\zeta(-5) &= -\\frac{1}{252}.
>    \\end{aligned}
>    $$
>
> 2. **負の偶数での消滅**
>
>    すべての正の整数$k \\in \\mathbb{N}$に対して$\\zeta(-2k) = 0$が成り立つ。これらの点$s = -2, -4, -6, \\dots$を$\\zeta(s)$の**自明な零点**（trivial zeros）という。

**証明.** **(1)** $s = -n$（$n \\in \\mathbb{Z}_{\\ge 0}$）を代入すると$\\sin(-\\pi n) = 0$ゆえ<!--ref:continuation#thm-13-1|定理 {n}.1-->[定理 13.1](#thm-13-1)<!--/ref-->の直線部が消え、小円上では$\\theta \\in (0, 2\\pi)$で
$$
e^{-(n + 1)(\\log r + i(\\theta - \\pi))}
= (-1)^{n + 1}(r e^{i\\theta})^{-(n + 1)}.
$$
ゆえに小円積分は正向き円周$C(0, r)$上の線積分となり、
$$
\\begin{aligned}
H(-n)
&= -\\frac{1}{2\\pi i}\\int_{C(0, r)} \\frac{(-1)^{n + 1}}{z^{n + 1}(e^z - 1)}\\,dz \\\\
&= (-1)^n \\cdot \\frac{1}{2\\pi i}\\int_{C(0, r)} \\frac{dz}{z^{n + 1}(e^z - 1)}.
\\end{aligned}
$$
$D^*(0, 2\\pi)$上で<!--ref:continuation#def-13-2|定義 {n}.2-->[定義 13.2](#def-13-2)<!--/ref-->より
$$
\\begin{aligned}
\\frac{1}{z^{n + 1}(e^z - 1)}
&= \\frac{1}{z^{n + 2}}\\cdot\\frac{z}{e^z - 1} \\\\
&= \\sum_{m=0}^\\infty \\frac{B_m}{m!} z^{m - n - 2}.
\\end{aligned}
$$
ローラン展開の一意性と留数の定義から$z^{-1}$の係数（$m = n + 1$の項）を読み取って
$$
\\operatorname{Res}_{z=0}\\frac{1}{z^{n + 1}(e^z - 1)}
= \\frac{B_{n + 1}}{(n + 1)!},
$$
よって$H(-n) = (-1)^n \\frac{B_{n + 1}}{(n + 1)!}$を得る。さらに$-n \\notin \\mathbb{N}$かつ$\\Gamma(n + 1) = n!$ゆえ、<!--ref:continuation#thm-13-1|定理 {n}.1-->[定理 13.1](#thm-13-1)<!--/ref--> (3)より
$$
\\begin{aligned}
\\zeta(-n)
&= \\Gamma(n + 1)H(-n) \\\\
&= (-1)^n \\frac{B_{n + 1}}{n + 1}.
\\end{aligned}
$$
$n = 0, 1, 3, 5$に<!--ref:continuation#lem-13-2|補題 {n}.2-->[補題 13.2](#lem-13-2)<!--/ref--> (1)の値を代入すれば、とくに$H(0) = B_1 = -\\frac{1}{2}$、$H(-1) = -\\frac{B_2}{2!} = -\\frac{1}{12}$および$\\zeta(0) = \\Gamma(1)H(0) = -\\frac{1}{2}$、$\\zeta(-1) = \\Gamma(2)H(-1) = -\\frac{1}{12}$、さらに$\\zeta(-3) = \\frac{1}{120}$、$\\zeta(-5) = -\\frac{1}{252}$を得る。

**(2)** 任意の$k \\in \\mathbb{N}$に対し$n = 2k$とおくと$n + 1 = 2k + 1 \\ge 3$ゆえ<!--ref:continuation#lem-13-2|補題 {n}.2-->[補題 13.2](#lem-13-2)<!--/ref--> (2)より$B_{2k + 1} = 0$、よって$\\zeta(-2k) = \\frac{B_{2k + 1}}{2k + 1} = 0$である。$\\blacksquare$

こうして左半平面への道が完全に開かれた。得られた代表値を並べると$\\zeta(0) = -\\frac{1}{2}$、$\\zeta(-1) = -\\frac{1}{12}$、$\\zeta(-2) = 0$であり、いずれも発散級数の和ではなく一意的な解析接続が与える確定値である（$s = 0$は偶数だが$B_1 = -\\frac{1}{2} \\ne 0$ゆえ自明な零点ではない）。またなぜ負の偶数で**自明な零点**が生じるのかを構造で振り返れば、$s = -n$（$n \\in \\mathbb{Z}_{\\ge 0}$）のときハンケル路の上岸と下岸の値が一致して直線部の積分が互いに打ち消し合い、小円留数として残る$\\frac{z}{e^z - 1}$の$z^{n+1}$のべき係数$\\frac{B_{n+1}}{(n+1)!}$に符号$(-1)^n$と$\\Gamma(n + 1) = n!$が掛かって$\\zeta(-n) = (-1)^n \\frac{B_{n+1}}{n + 1}$となるところへ、$\\frac{z}{e^z - 1} + \\frac{z}{2}$が偶関数であるため奇数次の$B_{2k+1}$（$k \\ge 1$）がすべて$0$になるからであった。すると次に問いたくなるのは、「では各$s = -2k$は本当に単純零点か」「$\\operatorname{Re}(s) < 0$にこれ以外の零点は一切ないのか」「しかも有理数$\\zeta(-1), \\zeta(-3)$がなぜ$\\zeta(2), \\zeta(4)$を$\\pi$の冪で割った有理数と同じベルヌーイ数で結びつくのか」という疑問である。これらのすべてを一気に結びつけるのが、次章（<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->）の**リーマンの関数等式**である。

---

<a id="sec-13-4"></a>
## §13.4 演習問題

---

<a id="col-13-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――リーマンの積分路（1859年）とハンケルの積分表示（1863–1864年）、そして発散級数の意味
#### 1. リーマンの原論文とハンケルの教授資格論文

正の実軸に沿って切り込みを入れ、上岸から原点へ近づいて小円で回り込み下岸へ戻る積分路を$\\zeta(s)$の解析接続に使ったのは**ベルンハルト・リーマン**（Bernhard Riemann）の**1859年11月の論文**（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）である。一方、**ヘルマン・ハンケル**（Hermann Hankel）は1863年にライプツィヒ大学へ提出した教授資格論文（博士論文とは別の研究論文）――その抄録が1864年に学術誌へ掲載された（[\`[Han1864]\`](../references/bibliography.md#bib-han1864)）――の中で、この型の積分路を用いて$1/\\Gamma(s)$（<!--ex:continuation#exr-13-3|問題 {n}.3-->[問題 13.3](../exercises/ex13.md#exr-13-3)<!--/ex-->）の積分表示を論じた。現在、この型の積分路は「ハンケル路」と呼ばれている。

リーマン自身の1859年論文はわずか数ページの凝縮された論考であり、切断領域上の対数枝、半径$r$からの独立性、$r \\to 0+$の剰余評価といった細部は読者の補完に委ねられていた。本章で星形領域のコーシーの積分定理と一様連続性によって組み立てた議論は、リーマンの着想を現代の複素解析の基準で精密化したものである。

#### 2. 発散級数「$1 + 2 + 3 + \\cdots = -\\frac{1}{12}$」と解析接続の節度

$\\zeta(-1) = -\\frac{1}{12}$をめぐっては、「自然数を全部足すと$-\\frac{1}{12}$になる」といった扇情的な表現が広まることがある。しかし数学的には、級数$\\sum_{n=1}^\\infty n$は通常の極限として$+\\infty$へ発散し、収束和としての値は存在しない。

正しい表現は、複素半平面$\\operatorname{Re}(s) > 1$上の正則関数$\\sum_{n=1}^\\infty n^{-s}$が、$\\mathbb{C} \\setminus \\{1\\}$上の正則関数へ**ただ$1$通り**に解析接続され（一致の定理）、その延長先である$s = -1$での値が$-\\frac{1}{12}$になる、という点にある。理論物理学の文脈などでこの値$-\\frac{1}{12}$が言及される場合も、発散級数に通常の和を与えているのではなく、発散部分を差し引く**正則化**（regularization）によって取り出される有限部分を見ているのである。

その一例として、$\\varepsilon > 0$に対する指数減衰付きの収束級数$\\sum_{n=1}^\\infty n e^{-\\varepsilon n}$を考えよう。$\\lvert x\\rvert < 1$でのべき級数$\\sum_{n=1}^\\infty x^n = \\frac{x}{1 - x}$の項別微分により$\\sum_{n=1}^\\infty n x^n = \\frac{x}{(1 - x)^2}$が成り立つから、$x = e^{-\\varepsilon} \\in (0, 1)$を代入すれば

$$
\\begin{aligned}
\\sum_{n=1}^\\infty n e^{-\\varepsilon n}
&= \\frac{e^{-\\varepsilon}}{(1 - e^{-\\varepsilon})^2} \\\\
&= -\\frac{d}{d\\varepsilon}\\left(\\frac{1}{e^\\varepsilon - 1}\\right)
\\end{aligned}
$$

を得る。一方、有理型関数$\\frac{1}{e^z - 1}$の$0 < \\lvert z\\rvert < 2\\pi$におけるローラン展開は<!--ref:continuation#def-13-2|定義 {n}.2-->[定義 13.2](#def-13-2)<!--/ref-->と<!--ref:continuation#lem-13-2|補題 {n}.2-->[補題 13.2](#lem-13-2)<!--/ref-->より

$$
\\begin{aligned}
\\frac{1}{e^z - 1}
&= \\frac{1}{z} - \\frac{1}{2} + \\frac{1}{12}z \\\\
&\\quad + \\sum_{k=2}^\\infty \\frac{B_{2k}}{(2k)!}z^{2k - 1}
\\end{aligned}
$$

であり、正則部分$\\frac{1}{e^z - 1} - \\frac{1}{z}$は$D(0, 2\\pi)$上で項別微分できるから、$z = \\varepsilon \\in (0, 1]$で微分して符号を反転すると

$$
\\sum_{n=1}^\\infty n e^{-\\varepsilon n}
= \\varepsilon^{-2} - \\frac{1}{12} + O(\\varepsilon^2)
$$

となる（暗黙定数は絶対定数）。このように$\\varepsilon \\to 0+$で発散する主項$\\varepsilon^{-2}$を除いた定数項（有限部分）として$-\\frac{1}{12} = \\zeta(-1)$が現れるのであって、発散級数そのものが$-\\frac{1}{12}$に収束するわけではない。
:::
`,r=`# 第<!--chnum:continuation-->13<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:continuation#sec-13-1|{label}（§{n}.1〜§{n}.3）-->[第13章（§13.1〜§13.3）](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#sec-13-1)<!--/ref-->の定義・補題・定理および大学初年次の微分積分学・線形代数・集合と位相のみで解くことができる。

---

<a id="exr-13-1"></a>
### 問題 13.1（計算｜★☆☆）
ハンケル積分$H(s)$（<!--ref:continuation#thm-13-1|定理 {n}.1-->[定理 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->）の正の整数での留数表示と、ベルヌーイ数の漸化式（<!--ref:continuation#lem-13-2|補題 {n}.2-->[補題 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#lem-13-2)<!--/ref-->）による負の整数値の計算を直接確かめよ。

1. $s = m \\in \\mathbb{N}$に対してハンケル積分$H(m)$の直線部が消えることを確かめ、$C(0, r)$（$0 < r < 2\\pi$）上の留数計算のみによって$H(1) = -1$およびすべての整数$m \\ge 2$で$H(m) = 0$となることを直接示せ（さらに$\\zeta(s) = \\Gamma(1 - s)H(s)$の$s \\to 1$極限から$\\operatorname{Res}_{s=1}\\zeta(s) = 1$を検算せよ）。
2. ベルヌーイ数の漸化式を用いて$B_8 = -\\frac{1}{30}$および$B_{10} = \\frac{5}{66}$を計算し、<!--ref:continuation#thm-13-2|定理 {n}.2-->[定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->から$\\zeta(-7) = \\frac{1}{240}$、$\\zeta(-9) = -\\frac{1}{132}$を求めよ。

::: details ヒント
1. $s = m \\in \\mathbb{N}$で$\\sin(\\pi m) = 0$、小円上では$(-z)^{m - 1} = (-1)^{m - 1}z^{m - 1}$。$m = 1$は$\\frac{1}{e^z - 1} = \\frac{1}{z}\\cdot\\frac{z}{e^z - 1}$の留数、$m \\ge 2$は$\\frac{z^{m - 1}}{e^z - 1} = z^{m - 2}\\frac{z}{e^z - 1}$が$D(0, 2\\pi)$上で正則なことを使う。
2. $B_0 = 1,\\ B_1 = -\\frac{1}{2},\\ B_2 = \\frac{1}{6},\\ B_4 = -\\frac{1}{30},\\ B_6 = \\frac{1}{42}$と$B_3 = B_5 = B_7 = B_9 = 0$を漸化式$\\sum_{k=0}^m \\binom{m+1}{k} B_k = 0$（$m = 8, 10$）に代入する。
:::

::: details 解答
1. $s = m \\in \\mathbb{N}$では$\\sin(\\pi m) = 0$ゆえ<!--ref:continuation#def-13-1|定義 {n}.1-->[定義 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#def-13-1)<!--/ref-->の直線部$\\frac{\\sin(\\pi m)}{\\pi}\\int_r^\\infty \\frac{t^{m-1}}{e^t - 1}\\,dt$は$0$になる。一方、小円$z = r e^{i\\theta}$（$\\theta \\in (0, 2\\pi)$）では$(-z)^{m - 1} = e^{(m - 1)(\\log r + i(\\theta - \\pi))} = (-1)^{m - 1} z^{m - 1}$ゆえ、
   $$
   \\begin{aligned}
   H(m)
   &= -\\frac{(-1)^{m - 1}}{2\\pi i}\\int_{C(0, r)} \\frac{z^{m - 1}}{e^z - 1}\\,dz \\\\
   &= (-1)^m \\operatorname{Res}_{z=0}\\left(\\frac{z^{m - 1}}{e^z - 1}\\right).
   \\end{aligned}
   $$
   $D(0, 2\\pi)$上で$g(z) := \\frac{z}{e^z - 1}$は正則かつ$g(0) = 1$である（<!--ref:continuation#def-13-2|定義 {n}.2-->[定義 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#def-13-2)<!--/ref-->）。
   - **$m = 1$のとき**：$\\frac{1}{e^z - 1} = \\frac{g(z)}{z}$は$z = 0$に$1$位の極を持ち、留数は$g(0) = 1$。ゆえに$H(1) = (-1)^1 \\cdot 1 = -1$。また$w := 1 - s$とおくと$(s - 1)\\Gamma(1 - s) = -w\\Gamma(w) = -\\Gamma(w + 1) \\xrightarrow{s \\to 1} -\\Gamma(1) = -1$ゆえ、$\\lim_{s \\to 1}(s - 1)\\zeta(s) = (-1)H(1) = 1$となり、$\\operatorname{Res}_{s=1}\\zeta(s) = 1$が復元される。
   - **$m \\ge 2$のとき**：$\\frac{z^{m - 1}}{e^z - 1} = z^{m - 2} g(z)$は$m - 2 \\ge 0$より$D(0, 2\\pi)$全域で正則であり、コーシーの積分定理（あるいはローラン展開に$z^{-1}$項がないこと）から留数は$0$。よってすべての整数$m \\ge 2$で$H(m) = 0$である。

2. 既知の$B_0 = 1,\\ B_1 = -\\frac{1}{2},\\ B_2 = \\frac{1}{6},\\ B_4 = -\\frac{1}{30},\\ B_6 = \\frac{1}{42}$および奇数番の消滅$B_3 = B_5 = B_7 = B_9 = 0$を用いる。$m = 8$の漸化式$\\sum_{k=0}^8 \\binom{9}{k} B_k = 0$より、
   $$
   \\begin{aligned}
   0 &= 1 + 9\\left(-\\frac{1}{2}\\right) + 36\\left(\\frac{1}{6}\\right) \\\\
     &\\quad + 126\\left(-\\frac{1}{30}\\right) + 84\\left(\\frac{1}{42}\\right) + 9 B_8 \\\\
     &= 1 - \\frac{9}{2} + 6 - \\frac{21}{5} + 2 + 9 B_8 \\\\
     &= \\frac{3}{10} + 9 B_8,
   \\end{aligned}
   $$
   よって$B_8 = -\\frac{1}{30}$。続いて$m = 10$の漸化式$\\sum_{k=0}^{10} \\binom{11}{k} B_k = 0$より（二項係数$\\binom{11}{2} = 55,\\ \\binom{11}{4} = 330,\\ \\binom{11}{6} = 462,\\ \\binom{11}{8} = 165$）、
   $$
   \\begin{aligned}
   0 &= 1 + 11\\left(-\\frac{1}{2}\\right) + 55\\left(\\frac{1}{6}\\right) + 330\\left(-\\frac{1}{30}\\right) \\\\
     &\\quad + 462\\left(\\frac{1}{42}\\right) + 165\\left(-\\frac{1}{30}\\right) + 11 B_{10} \\\\
     &= 1 - \\frac{11}{2} + \\frac{55}{6} - 11 + 11 - \\frac{11}{2} + 11 B_{10} \\\\
     &= 1 - 11 + \\frac{55}{6} + 11 B_{10} \\\\
     &= -\\frac{5}{6} + 11 B_{10},
   \\end{aligned}
   $$
   よって$B_{10} = \\frac{5}{66}$を得る。<!--ref:continuation#thm-13-2|定理 {n}.2-->[定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->の$\\zeta(-n) = (-1)^n \\frac{B_{n + 1}}{n + 1}$に$n = 7, 9$を代入すると、
   $$
   \\begin{aligned}
   \\zeta(-7) &= -\\frac{B_8}{8} = \\frac{1}{240}, \\\\
   \\zeta(-9) &= -\\frac{B_{10}}{10} = -\\frac{1}{132}
   \\end{aligned}
   $$
   を得る。$\\blacksquare$
:::

---

<a id="exr-13-2"></a>
### 問題 13.2（計算・証明｜★★☆）
ディリクレの交代ゼータ関数$\\eta(s) := \\sum_{n=1}^\\infty \\frac{(-1)^{n - 1}}{n^s}$（$\\operatorname{Re}(s) > 0$）に対して、ハンケル路を用いた整関数への解析接続と負の整数値を導け。

1. $\\operatorname{Re}(s) > 1$に対して$\\eta(s) = (1 - 2^{1 - s})\\zeta(s)$およびメリン積分表示
   $$
   \\Gamma(s)\\eta(s) = \\int_0^\\infty \\frac{t^{s - 1}}{e^t + 1}\\,dt
   $$
   が成り立つことを証明せよ。
2. 半径$r \\in (0, \\pi)$のハンケル路$\\mathcal{H}_r$上で
   $$
   H_\\eta^{(r)}(s) := -\\frac{1}{2\\pi i}\\int_{\\mathcal{H}_r} \\frac{(-z)^{s - 1}}{e^z + 1}\\,dz
   $$
   とおく（因子$\\frac{1}{e^z + 1}$の極は$z = \\pm i\\pi, \\pm 3i\\pi, \\dots$にあり原点$z = 0$で正則である一方、$(-z)^{s - 1}$は$s$に応じて原点に分岐点や極を持ち得る点に注意）。$H_\\eta^{(r)}(s)$が$r \\in (0, \\pi)$に依らない整関数$H_\\eta(s)$であることを確かめたうえで、$\\eta(s) := \\Gamma(1 - s)H_\\eta(s)$が$s = 1$を含め**$\\mathbb{C}$全体の整関数**に延長され、$\\operatorname{Re}(s) > 0$の$\\sum_{n=1}^\\infty (-1)^{n - 1} n^{-s}$と一致し、とくに$\\eta(1) = \\log 2$となることを証明せよ（<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)や<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->も用いよ）。
3. 整数点$s = -n$（$n \\in \\mathbb{Z}_{\\ge 0}$）で小円留数を計算し、$\\eta(0) = \\frac{1}{2}$、$\\eta(-1) = \\frac{1}{4}$、$\\eta(-2) = 0$を求めよ（$\\eta(-n) = (1 - 2^{1 + n})\\zeta(-n)$が成り立つことも確認せよ）。

::: details ヒント
1. $\\operatorname{Re}(s) > 1$では$\\sum_{n=1}^\\infty \\frac{(-1)^{n - 1}}{n^s} = \\sum_{n=1}^\\infty n^{-s} - 2\\sum_{m=1}^\\infty (2m)^{-s}$。さらに$\\frac{1}{e^t + 1} = \\sum_{n=1}^\\infty (-1)^{n - 1} e^{-nt}$の有限和と剰余$\\frac{(-1)^N e^{-Nt}}{e^t + 1}$を使うか、または$\\frac{1}{e^t + 1} = \\frac{1}{e^t - 1} - \\frac{2}{e^{2t} - 1}$で置換$u = 2t$を行う！
2. 整関数性と$r \\in (0, \\pi)$からの独立性は<!--ref:continuation#thm-13-1|定理 {n}.1-->[定理 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->とまったく同様である。今回は因子$\\frac{1}{e^z + 1}$が$e^0 + 1 = 2 \\ne 0$ゆえ$z = 0$で正則である（一般の$s$では$(-z)^{s - 1}$に分岐や極が生じ得るが、$s = 1$では$(-z)^0 = 1$となる）。よって$s = 1$では$\\frac{1}{e^z + 1}$の原点留数が$0$となり$H_\\eta(1) = 0$、したがって$\\Gamma(1 - s)H_\\eta(s)$は$s = 1$も除去可能特異点となる。また$\\operatorname{Re}(s) > 0$の交代級数の正則性は、隣接$2$項$(2k - 1)^{-s} - (2k)^{-s} = s\\int_{2k - 1}^{2k} x^{-s - 1}\\,dx$を組にしてワイエルシュトラスの収束定理と一致の定理を使う。
3. $\\frac{1}{e^z + 1} = \\frac{1}{2} - \\frac{z}{4} + \\frac{z^3}{48} - \\dots$と展開して$H_\\eta(-n) = (-1)^n \\operatorname{Res}_{z=0}\\frac{1}{z^{n + 1}(e^z + 1)}$を読む。
:::

::: details 解答
1. $\\operatorname{Re}(s) > 1$のとき$\\sum_{n=1}^\\infty n^{-s}$は絶対収束するため、偶数項を抜き出して項を組み替えることができ、
   $$
   \\begin{aligned}
   \\eta(s)
   &= \\sum_{n=1}^\\infty \\frac{1}{n^s} - 2\\sum_{m=1}^\\infty \\frac{1}{(2m)^s} \\\\
   &= (1 - 2^{1 - s})\\zeta(s).
   \\end{aligned}
   $$
   また任意の$t > 0$で$e^t + 1 > 1,\\ e^t - 1 > 0$かつ$\\frac{1}{e^t - 1} - \\frac{2}{e^{2t} - 1} = \\frac{(e^t + 1) - 2}{e^{2t} - 1} = \\frac{e^t - 1}{(e^t - 1)(e^t + 1)} = \\frac{1}{e^t + 1}$が成り立つ。$t^{s - 1}/(e^t - 1)$および$t^{s - 1}/(e^{2t} - 1)$はいずれも$(0, \\infty)$上で絶対可積分（置換$u = 2t$より$\\int_0^\\infty \\frac{t^{s - 1}}{e^{2t} - 1}\\,dt = 2^{-s}\\int_0^\\infty \\frac{u^{s - 1}}{e^u - 1}\\,du = 2^{-s}\\Gamma(s)\\zeta(s)$）ゆえ、<!--ref:continuation#lem-13-1|補題 {n}.1-->[補題 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#lem-13-1)<!--/ref-->を差し引けば
   $$
   \\begin{aligned}
   \\int_0^\\infty \\frac{t^{s - 1}}{e^t + 1}\\,dt
   &= \\int_0^\\infty \\frac{t^{s - 1}}{e^t - 1}\\,dt - 2\\cdot 2^{-s}\\int_0^\\infty \\frac{u^{s - 1}}{e^u - 1}\\,du \\\\
   &= (1 - 2^{1 - s})\\Gamma(s)\\zeta(s) \\\\
   &= \\Gamma(s)\\eta(s)
   \\end{aligned}
   $$
   を得る（絶対収束も直ちに従う）。

2. $r \\in (0, \\pi)$に対し、$e^z + 1 = 0 \\iff z \\in (2\\mathbb{Z} + 1)\\pi i$ゆえ、開円板$D(0, \\pi)$および円周$|z| = r$上に分母の零点は存在しない（とくに原点$z = 0$で$e^0 + 1 = 2 \\ne 0$）。<!--ref:continuation#thm-13-1|定理 {n}.1-->[定理 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->ステップ1, 2と同じく、$e^t + 1 \\ge e^t$（$t > r$）から直線部・小円部ともに任意のコンパクト集合上で可積分優関数を持ち$H_\\eta^{(r)}(s)$は整関数であり、星形領域$D(0, \\pi) \\setminus [0, \\pi)$内に特異点を持たないため$r \\in (0, \\pi)$に依存しない同一の整関数$H_\\eta(s)$を定める。

   $s = \\sigma + i\\tau$（$\\sigma > 1$）を固定する。$|z| = r \\le \\frac{1}{2}$では$|e^z - 1| \\le e^r - 1 \\le e^{1/2} - 1 < 1$より$|e^z + 1| \\ge 2 - (e^{1/2} - 1) > 1$であり、小円上の被積分関数の絶対値は$r^{\\sigma - 1} e^{\\pi|\\tau|}$で抑えられるため、小円積分の絶対値は$2\\pi e^{\\pi|\\tau|} r^\\sigma$以下となって$r \\to 0+$で$0$へ収束する。一方、直線部は(1)より$\\frac{\\sin(\\pi s)}{\\pi}\\Gamma(s)\\eta(s)$へ収束するから、$r$独立性により$\\operatorname{Re}(s) > 1$で

   $$
   \\begin{aligned}
   H_\\eta(s)
   &= \\frac{\\sin(\\pi s)}{\\pi}\\Gamma(s)\\eta(s) \\\\
   &= W(1 - s)\\eta(s)
   \\end{aligned}
   $$

   を得る（$W$は$1/\\Gamma$の整関数補完）。以下、有理型関数$\\widetilde{\\eta}(s) := \\Gamma(1 - s)H_\\eta(s)$の特異点候補$s \\in \\mathbb{N}$を$m \\ge 2$と$s = 1$に分けて確認する。
   - **整数$m \\ge 2$のとき**：$\\operatorname{Re}(m) > 1$ゆえ上の式から$H_\\eta(m) = W(1 - m)\\eta(m) = 0$であり、穿孔近傍$D^*(m, \\frac{1}{2})$で$\\widetilde{\\eta}(s)$は正則関数$(1 - 2^{1 - s})\\zeta(s)$と一致するから、$s = m$は除去可能特異点である。
   - **$s = 1$のとき**：$\\operatorname{Re}(s) > 1$の式は直接使えないが、$\\sin\\pi = 0$より直線部が消え、小円上では$(-z)^0 = 1$かつ因子$\\frac{1}{e^z + 1}$は$D(0, \\pi)$上で正則ゆえ、コーシーの積分定理より$H_\\eta(1) = -\\frac{1}{2\\pi i}\\int_{C(0, r)} \\frac{dz}{e^z + 1} = 0$を得る。$H_\\eta$は整関数だから$\\lim_{s \\to 1}\\frac{H_\\eta(s)}{s - 1} = H_\\eta'(1)$は有限値であり、$(s - 1)\\Gamma(1 - s) \\to -1$と合わせて$\\lim_{s \\to 1}\\widetilde{\\eta}(s) = -H_\\eta'(1)$が有限極限として存在する。よって$s = 1$も除去可能特異点である。

   以上により$\\widetilde{\\eta}(s)$はすべての$s \\in \\mathbb{N}$を補完して**$\\mathbb{C}$全体の整関数**へ延長される。

   次に、$\\operatorname{Re}(s) > 0$における交代級数$E(s) := \\sum_{n=1}^\\infty \\frac{(-1)^{n - 1}}{n^s}$が正則関数を定めることを直接示す（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (1)は絶対収束域に限られるため、$\\operatorname{Re}(s) > 1$では絶対収束するものの条件収束域$0 < \\operatorname{Re}(s) \\le 1$も含む半平面$\\operatorname{Re}(s) > 0$全体にわたる交代級数には直接適用できない）。部分和を$S_N(s) := \\sum_{n=1}^N (-1)^{n - 1} n^{-s}$とおき、隣接$2$項を組にした整関数

   $$
   \\begin{aligned}
   a_k(s)
   &:= (2k - 1)^{-s} - (2k)^{-s} \\\\
   &= s\\int_{2k - 1}^{2k} x^{-s - 1}\\,dx \\qquad (k \\in \\mathbb{N})
   \\end{aligned}
   $$

   を考える。$\\{\\operatorname{Re}(s) > 0\\}$内の任意の非空コンパクト集合$K$に対し、$\\delta := \\min_{s \\in K}\\operatorname{Re}(s) > 0$、$M_K := \\max_{s \\in K}\\lvert s\\rvert$とおくと、すべての$s \\in K$と$k \\in \\mathbb{N}$に対して

   $$
   \\begin{aligned}
   \\lvert a_k(s)\\rvert
   &\\le \\lvert s\\rvert\\int_{2k - 1}^{2k} x^{-\\operatorname{Re}(s) - 1}\\,dx \\\\
   &\\le M_K (2k - 1)^{-\\delta - 1}
   \\end{aligned}
   $$

   が成り立つ。$\\sum_{k=1}^\\infty (2k - 1)^{-\\delta - 1} \\le \\sum_{n=1}^\\infty n^{-\\delta - 1} < \\infty$ゆえ、級数$\\sum_{k=1}^\\infty a_k(s)$は$K$上で絶対かつ一様収束（正規収束）し、偶数部分和$S_{2m}(s) = \\sum_{k=1}^m a_k(s)$は$K$上で一様収束する。また奇数部分和の末項も

   $$
   \\begin{aligned}
   \\sup_{s \\in K}\\lvert S_{2m + 1}(s) - S_{2m}(s)\\rvert
   &= \\sup_{s \\in K}\\lvert (2m + 1)^{-s}\\rvert \\\\
   &\\le (2m + 1)^{-\\delta}
   \\xrightarrow{m \\to \\infty} 0
   \\end{aligned}
   $$

   と一様に$0$へ収束するため、部分和列$\\{S_N(s)\\}$全体が$K$上で一様収束する。よって<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)（ワイエルシュトラスの収束定理）により、$E(s)$は$\\{\\operatorname{Re}(s) > 0\\}$上で正則である。

   いま整関数$\\widetilde{\\eta}(s)$と$\\{\\operatorname{Re}(s) > 0\\}$上正則な$E(s)$は$\\{\\operatorname{Re}(s) > 1\\}$で一致するから、<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->（一致の定理）によりすべての$\\operatorname{Re}(s) > 0$で$\\widetilde{\\eta}(s) = E(s)$が成り立つ。同様に$\\mathbb{C} \\setminus \\{1\\}$上で$\\widetilde{\\eta}(s) = (1 - 2^{1 - s})\\zeta(s)$が成り立ち、$\\widetilde{\\eta}$の$s = 1$での連続性と$\\lim_{s \\to 1}(s - 1)\\zeta(s) = 1$、$\\lim_{s \\to 1}\\frac{1 - 2^{1 - s}}{s - 1} = \\log 2$より、

   $$
   \\begin{aligned}
   \\widetilde{\\eta}(1)
   &= \\lim_{s \\to 1}\\frac{1 - 2^{1 - s}}{s - 1}\\cdot (s - 1)\\zeta(s) \\\\
   &= \\log 2
   \\end{aligned}
   $$

   を得る（$\\sum_{n=1}^\\infty \\frac{(-1)^{n - 1}}{n} = E(1) = \\log 2$とも一致する）。以下この整関数延長を改めて$\\eta(s)$と記す。

3. $s = -n$（$n \\in \\mathbb{Z}_{\\ge 0}$）では$\\sin(-\\pi n) = 0$ゆえ直線部が消え、小円上は$(-z)^{-n - 1} = (-1)^{n + 1} z^{-(n + 1)}$より
   $$
   H_\\eta(-n) = (-1)^n \\operatorname{Res}_{z=0}\\frac{1}{z^{n + 1}(e^z + 1)}, \\qquad
   \\eta(-n) = (-1)^n n! \\operatorname{Res}_{z=0}\\frac{1}{z^{n + 1}(e^z + 1)}.
   $$
   $|z| < \\pi$で$f(z) := \\frac{1}{e^z + 1}$のテイラー展開を$e^z + 1 = 2 + z + \\frac{z^2}{2} + \\frac{z^3}{6} + \\dots$の逆数として$z^3$の項まで求める（または$f(z) - \\frac{1}{2} = -\\frac{1}{2}\\tanh\\frac{z}{2}$は奇関数ゆえ偶数の$z^2$項が消えることを見てもよい）：
   $$
   \\begin{aligned}
   \\frac{1}{e^z + 1}
   &= \\frac{1}{2}\\left(1 + \\frac{z}{2} + \\frac{z^2}{4} + \\frac{z^3}{12} + O(z^4)\\right)^{-1} \\\\
   &= \\frac{1}{2}\\Biggl(1 - \\left(\\frac{z}{2} + \\frac{z^2}{4} + \\frac{z^3}{12}\\right) \\\\
   &\\quad + \\left(\\frac{z^2}{4} + \\frac{z^3}{4}\\right) - \\frac{z^3}{8} + O(z^4)\\Biggr) \\\\
   &= \\frac{1}{2} - \\frac{1}{4}z + 0\\cdot z^2 + \\frac{1}{48}z^3 + O(z^4).
   \\end{aligned}
   $$
   $z^n$の係数を読み取れば、
   - $\\eta(0) = (-1)^0 0! \\cdot \\frac{1}{2} = \\frac{1}{2}$
   - $\\eta(-1) = (-1)^1 1! \\cdot \\left(-\\frac{1}{4}\\right) = \\frac{1}{4}$
   - $\\eta(-2) = (-1)^2 2! \\cdot 0 = 0$
   を得る（$\\eta(-3) = (-1)^3 3! \\cdot \\frac{1}{48} = -\\frac{1}{8}$も即座に従う）。他方$\\eta(-n) = (1 - 2^{1 + n})\\zeta(-n)$に$\\zeta(0) = -\\frac{1}{2},\\ \\zeta(-1) = -\\frac{1}{12},\\ \\zeta(-2) = 0$を入れると、$(1 - 2)(-\\frac{1}{2}) = \\frac{1}{2}$、$(1 - 4)(-\\frac{1}{12}) = \\frac{1}{4}$、$(1 - 8)\\cdot 0 = 0$となり完全に一致する。$\\blacksquare$
:::

---

<a id="exr-13-3"></a>
### 問題 13.3（証明｜★★☆）
被積分関数を$(-z)^{-s} e^{-z}$に替え、<!--ref:continuation#sec-13-1|§{n}.1-->[§13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#sec-13-1)<!--/ref-->と同じ向きのハンケル路$\\mathcal{H}_r$（半径は任意の$r > 0$、正の実軸の上岸$\\infty \\to r$、原点周りの反時計回りの円周、下岸$r \\to \\infty$、主値$\\operatorname{Log}(-z)$）を用いることで、$1/\\Gamma(s)$の**ハンケル積分表示**を証明せよ。

任意の$r > 0$と$s \\in \\mathbb{C}$に対して、小円積分を
$$
\\begin{aligned}
I_r(s)
&:= \\int_0^{2\\pi} e^{-s(\\log r + i(\\theta - \\pi))} \\\\
&\\qquad \\times e^{-r e^{i\\theta}}\\,i r e^{i\\theta}\\,d\\theta
\\end{aligned}
$$
とおき、
$$
\\begin{aligned}
F_r(s)
&:= -\\frac{1}{2\\pi i}\\int_{\\mathcal{H}_r} (-z)^{-s} e^{-z}\\,dz \\\\
&= \\frac{\\sin(\\pi s)}{\\pi}\\int_r^\\infty t^{-s} e^{-t}\\,dt \\\\
&\\quad - \\frac{1}{2\\pi i} I_r(s)
\\end{aligned}
$$
と定める（上岸・小円・下岸の積分の和の$-\\frac{1}{2\\pi i}$倍が右辺に一致することも最初に確かめよ）。

1. 任意の$r > 0$に対して$F_r(s)$は$\\mathbb{C}$上の整関数であり、しかも$r > 0$の選び方に依存しないことを証明せよ。
2. $\\operatorname{Re}(s) < 1$のもとで$r \\to 0+$の極限をとり、オイラーの相補公式（<!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](../chapters/ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref--> (1)）と一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）を用いて、すべての$s \\in \\mathbb{C}$に対して
   $$
   F_r(s) = \\frac{1}{\\Gamma(s)}
   $$
   が成り立つことを証明せよ。
3. 整数点$s = n \\in \\mathbb{Z}$では直線部が消えることを用い、小円積分を直接留数計算することで、$n \\in \\mathbb{N}$に対し$F_r(n) = \\frac{1}{(n - 1)!}$、$n \\in \\mathbb{Z}_{\\le 0}$に対し$F_r(n) = 0$が再現されることを確かめよ。

::: details ヒント
1. 上岸で$(-z)^{-s} \\to t^{-s} e^{i\\pi s}$（向き$\\infty \\to r$）、下岸で$t^{-s} e^{-i\\pi s}$（向き$r \\to \\infty$）より係数の和は$e^{-i\\pi s} - e^{i\\pi s} = -2i\\sin(\\pi s)$。整関数性はパラメータ積分の正則性定理、$r$独立性は星形領域$\\mathbb{C} \\setminus [0, +\\infty)$上のコーシーの積分定理による。
2. $s = \\sigma + i\\tau,\\ \\sigma < 1$のとき$|I_r(s)|$は$r^{1 - \\sigma} e^{\\pi|\\tau| + r}$の定数倍で抑えられて$r \\to 0+$で$0$へ消え、直線部は$\\frac{\\sin(\\pi s)}{\\pi}\\Gamma(1 - s)$へ収束する。
3. $s = n \\in \\mathbb{Z}$では$(-z)^{-n} = (-1)^n z^{-n}$が一価になり、$C(0, r)$上の留数公式に帰着する。
:::

::: details 解答
1. まず直線部の係数を確認する。主値$\\operatorname{Log}(-z)$は上岸で$\\log t - i\\pi$、下岸で$\\log t + i\\pi$へ近づくから、$(-z)^{-s} = \\exp(-s\\operatorname{Log}(-z))$は上岸で$t^{-s} e^{i\\pi s}$、下岸で$t^{-s} e^{-i\\pi s}$となる。上岸（$\\infty \\to r$）と下岸（$r \\to \\infty$）の和は
   $$
   \\begin{aligned}
   &\\bigl(e^{-i\\pi s} - e^{i\\pi s}\\bigr)\\int_r^\\infty t^{-s} e^{-t}\\,dt \\\\
   &\\quad = -2i\\sin(\\pi s)\\int_r^\\infty t^{-s} e^{-t}\\,dt
   \\end{aligned}
   $$
   となり、$-\\frac{1}{2\\pi i}$を掛けると$+\\frac{\\sin(\\pi s)}{\\pi}\\int_r^\\infty t^{-s} e^{-t}\\,dt$を得る。小円$\\theta \\in (0, 2\\pi)$でも$\\operatorname{Log}(-r e^{i\\theta}) = \\log r + i(\\theta - \\pi)$ゆえ小円積分は$I_r(s)$となり、上岸・小円・下岸の和の$-\\frac{1}{2\\pi i}$倍が右辺と一致する。

   次に$r > 0$を固定する。直線部の被積分関数$(s, t) \\mapsto t^{-s} e^{-t} = e^{-s\\log t} e^{-t}$は$\\mathbb{C} \\times (r, \\infty)$上で連続であり、各固定された$t \\in (r, \\infty)$に対し$s$の整関数である。任意の非空コンパクト集合$K \\subset \\mathbb{C}$に対し$\\sigma_1 := \\min_{s \\in K}\\operatorname{Re}(s),\\ \\sigma_2 := \\max_{s \\in K}\\operatorname{Re}(s)$とおき、$m \\in \\mathbb{N}$を$m \\ge \\max(-\\sigma_1, 0)$と選ぶ。$r < t \\le 1$なら$t^{-\\operatorname{Re}(s)} \\le t^{-\\sigma_2} \\le \\max(r^{-\\sigma_2}, 1)$、$t > 1$なら$t^{-\\operatorname{Re}(s)} \\le t^m$であり、さらに$e^{t/2} \\ge \\frac{t^m}{2^m m!}$より$t^m e^{-t} \\le 2^m m!\\,e^{-t/2}$だから、すべての$(s, t) \\in K \\times (r, \\infty)$で
   $$
   \\begin{aligned}
   |t^{-s} e^{-t}|
   &\\le \\bigl(\\max(r^{-\\sigma_2}, 1) + t^m\\bigr)e^{-t} \\\\
   &\\le \\max(r^{-\\sigma_2}, 1)e^{-t}
   + 2^m m!\\,e^{-t/2}.
   \\end{aligned}
   $$
   右辺は$(r, \\infty)$上で広義可積分ゆえ、<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->より$\\int_r^\\infty t^{-s} e^{-t}\\,dt$は整関数である。小円部$I_r(s)$も被積分関数が$\\mathbb{C} \\times [0, 2\\pi]$で連続かつ各固定$\\theta$で$s$の整関数ゆえ同定理から整関数である。よって$F_r(s)$は整関数である。

   $r$独立性を示すため$0 < r_1 < r_2$と$s \\in \\mathbb{C}$を固定する。$g_s(z) := (-z)^{-s} e^{-z}$は$-1$中心の星形領域$\\mathbb{C} \\setminus [0, +\\infty)$全域で正則である（$e^{-z}$は整関数なので$r < 2\\pi$の制限は不要）。<!--ref:continuation#thm-13-1|定理 {n}.1-->[定理 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->ステップ2と同じ閉曲線$\\Gamma_\\delta = \\gamma_+^\\delta + C_{r_1, \\delta} + \\gamma_-^\\delta + (-C_{r_2, \\delta})$（$0 < \\delta < \\frac{\\pi}{4}$）に星形領域のコーシーの積分定理（<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref--> (2)）を適用して$\\int_{\\Gamma_\\delta} g_s(z)\\,dz = 0$を得る。

   上岸の被積分関数$e^{-s(\\log t + i(-\\pi + \\delta)) - t e^{i\\delta}} e^{i\\delta}$および下岸の被積分関数$e^{-s(\\log t + i(\\pi - \\delta)) - t e^{-i\\delta}} e^{-i\\delta}$は、$\\delta = 0$にそれぞれ片側境界値$t^{-s} e^{i\\pi s} e^{-t}$、$t^{-s} e^{-i\\pi s} e^{-t}$をとることでコンパクト集合$[r_1, r_2] \\times [0, \\frac{\\pi}{4}]$上で連続（ゆえに一様連続）となる。したがって$\\delta \\to 0+$のとき、両岸の被積分関数は$t \\in [r_1, r_2]$上でそれぞれの境界値へ一様収束する。よって両岸の積分の和は直線部の差へ、両円弧の積分の和も閉区間での連続性から$I_{r_1}(s) - I_{r_2}(s)$へ収束し、$-\\frac{1}{2\\pi i}$を掛けて$F_{r_1}(s) = F_{r_2}(s)$が従う。

2. $s = \\sigma + i\\tau$（$\\sigma < 1$）を固定し、$r \\in (0, 1]$をとる。$\\theta \\in [0, 2\\pi]$上で$|e^{-r e^{i\\theta}}| = e^{-r\\cos\\theta} \\le e^r \\le e$および$|e^{-s(\\log r + i(\\theta - \\pi))}| = r^{-\\sigma} e^{\\tau(\\theta - \\pi)} \\le r^{-\\sigma} e^{\\pi|\\tau|}$ゆえ、$1 - \\sigma > 0$より
   $$
   \\begin{aligned}
   \\left|\\frac{1}{2\\pi i} I_r(s)\\right|
   &\\le \\frac{1}{2\\pi}\\cdot 2\\pi \\cdot r^{-\\sigma} e^{\\pi|\\tau|} e \\cdot r \\\\
   &= e^{1 + \\pi|\\tau|} r^{1 - \\sigma}
   \\xrightarrow{r \\to 0+} 0.
   \\end{aligned}
   $$
   一方、$\\operatorname{Re}(1 - s) = 1 - \\sigma > 0$ゆえ<!--ref:gamma-function#lem-12-1|第{n}章 補題 {n}.1-->[第12章 補題 12.1](../chapters/ch12-gamma-function-and-reflection.md#lem-12-1)<!--/ref--> (1)より直線部は
   $$
   \\begin{aligned}
   &\\frac{\\sin(\\pi s)}{\\pi}\\int_r^\\infty t^{(1 - s) - 1} e^{-t}\\,dt \\\\
   &\\quad \\xrightarrow{r \\to 0+} \\frac{\\sin(\\pi s)}{\\pi}\\Gamma(1 - s).
   \\end{aligned}
   $$
   (1)の$r$独立性から、すべての$\\operatorname{Re}(s) < 1$で$F_r(s) = \\frac{\\sin(\\pi s)}{\\pi}\\Gamma(1 - s)$が成り立つ。ここで$1/\\Gamma(s)$を$\\mathbb{Z}_{\\le 0}$上で$0$と補完して$\\mathbb{C}$上の整関数へ延長した関数を$W(s)$とおく（$\\Gamma(s)$は非正整数$\\mathbb{Z}_{\\le 0}$で極を持つため、$\\operatorname{Re}(s) < 1$では$\\Gamma(s)$を分母に置かない）。整関数版の相補公式$W(s)W(1 - s) = \\frac{\\sin(\\pi s)}{\\pi}$を用いると、$\\operatorname{Re}(s) < 1$では$\\operatorname{Re}(1 - s) > 0$ゆえ$1 - s \\notin \\mathbb{Z}_{\\le 0}$であり$\\Gamma(1 - s)W(1 - s) = 1$が成り立つから、
   $$
   \\begin{aligned}
   F_r(s)
   &= W(s)W(1 - s)\\Gamma(1 - s) \\\\
   &= W(s).
   \\end{aligned}
   $$
   $F_r(s)$と$W(s)$はいずれも$\\mathbb{C}$上の整関数で、開集合$\\{\\operatorname{Re}(s) < 1\\}$上で一致するから、一致の定理よりすべての$s \\in \\mathbb{C}$で$F_r(s) = W(s) = \\frac{1}{\\Gamma(s)}$が成り立つ。

3. $s = n \\in \\mathbb{Z}$では$\\sin(\\pi n) = 0$ゆえ直線部が消え、$\\theta \\in (0, 2\\pi)$で$e^{-n(\\log r + i(\\theta - \\pi))} = (-1)^n (r e^{i\\theta})^{-n}$となる。したがって正向き円周$C(0, r)$上で
   $$
   \\begin{aligned}
   F_r(n)
   &= -\\frac{(-1)^n}{2\\pi i}\\int_{C(0, r)} z^{-n} e^{-z}\\,dz \\\\
   &= (-1)^{n - 1}\\operatorname{Res}_{z=0}\\bigl(z^{-n} e^{-z}\\bigr).
   \\end{aligned}
   $$
   全平面収束する展開$e^{-z} = \\sum_{k=0}^\\infty \\frac{(-1)^k}{k!} z^k$を用いる。$n \\in \\mathbb{Z}_{\\le 0}$のとき、$z^{-n} e^{-z}$は$\\mathbb{C}$上の整関数であり$z^{-1}$の係数は$0$ゆえ$F_r(n) = 0$。一方$n \\in \\mathbb{N}$のとき、$z^{-n} e^{-z} = \\sum_{k=0}^\\infty \\frac{(-1)^k}{k!} z^{k - n}$の$z^{-1}$の係数は$k = n - 1$の項$\\frac{(-1)^{n - 1}}{(n - 1)!}$であるから、$F_r(n) = (-1)^{n - 1}\\cdot\\frac{(-1)^{n - 1}}{(n - 1)!} = \\frac{1}{(n - 1)!}$を得る。$\\blacksquare$
:::

---

<a id="exr-13-4"></a>
### 問題 13.4（証明・計算｜★★★）
固定したパラメータ$a \\in (0, 1]$に対し、**フルヴィッツゼータ関数**（Hurwitz zeta function）$\\zeta(s, a) := \\sum_{n=0}^\\infty (n + a)^{-s}$（$\\operatorname{Re}(s) > 1$）のハンケル解析接続と負の整数値を求めよ（後の第VIII部〜第IX部で学ぶディリクレ$L$関数の解析接続や第XVI部の定義監査とも結びつく関数である）。

1. $\\operatorname{Re}(s) > 1$でメリン積分表示
   $$
   \\Gamma(s)\\zeta(s, a) = \\int_0^\\infty \\frac{e^{(1 - a)t}}{e^t - 1} t^{s - 1}\\,dt
   $$
   を証明せよ。
2. 半径$r \\in (0, 2\\pi)$のハンケル路$\\mathcal{H}_r$上で
   $$
   H_a(s) := -\\frac{1}{2\\pi i}\\int_{\\mathcal{H}_r} \\frac{(-z)^{s - 1} e^{(1 - a)z}}{e^z - 1}\\,dz
   $$
   （ただし$e^{(1 - a)t}/(e^t - 1)$の$t \\to +\\infty$減衰を保つため$a > 0$が必要である点に注意）を定義し、$H_a(s)$が$r$に依らない整関数であり、$\\zeta(s, a) := \\Gamma(1 - s)H_a(s)$が$s = 1$に留数$1$の単純極のみを持つ$\\mathbb{C}$上の有理型関数を与えることを証明せよ。
3. **ベルヌーイ多項式**$B_m(x)$を$\\frac{z e^{xz}}{e^z - 1} = \\sum_{m=0}^\\infty \\frac{B_m(x)}{m!} z^m$（$|z| < 2\\pi$）で定義するとき、すべての$n \\in \\mathbb{Z}_{\\ge 0}$に対して
   $$
   \\zeta(-n, a) = -\\frac{B_{n + 1}(a)}{n + 1}
   $$
   （とくに$\\zeta(0, a) = \\frac{1}{2} - a$、$\\zeta(-1, a) = -\\frac{1}{2}\\bigl(a^2 - a + \\frac{1}{6}\\bigr)$）を示し、$a = 1$では<!--ref:continuation#thm-13-2|定理 {n}.2-->[定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->の$\\zeta(-n)$と一致すること、また$a = \\frac{1}{2}$では$\\zeta(0, \\frac{1}{2}) = 0,\\ \\zeta(-1, \\frac{1}{2}) = \\frac{1}{24}$となることを確かめよ。

::: details ヒント
1. $\\sum_{n=0}^N e^{-(n + a)t} = \\frac{e^{-at}(1 - e^{-(N + 1)t})}{1 - e^{-t}} = \\frac{e^{(1 - a)t}}{e^t - 1} - \\frac{e^{-(N + a)t}}{e^t - 1}$と剰余積分を使う。$e^t - 1 > t$より剰余積分は$\\Gamma(\\sigma - 1)(N + a)^{1 - \\sigma}$以下で抑えられる。また$a \\in (0, 1]$ゆえ$1 - a < 1$より$t \\to +\\infty$で$e^{(1 - a)t}/(e^t - 1) = O(e^{-at})$と指数減衰する！
2. <!--ref:continuation#thm-13-1|定理 {n}.1-->[定理 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->と同じ。ただし$e^{(1 - a)z}/(e^z - 1)$の$z = 0$における留数は$1$ゆえ$H_a(1) = -1$、したがって$\\operatorname{Res}_{s=1}\\zeta(s, a) = 1$（$a$に依らず一定！）。
3. $z \\mapsto -z$の置き換えに注意：$\\frac{z e^{(1 - a)z}}{e^z - 1} = \\frac{(-z) e^{a(-z)}}{e^{-z} - 1} = \\sum_{m=0}^\\infty \\frac{(-1)^m B_m(a)}{m!} z^m$！ これにより$H_a(-n) = (-1)^n \\operatorname{Res}_{z=0}\\frac{e^{(1 - a)z}}{z^{n + 1}(e^z - 1)} = (-1)^n \\frac{(-1)^{n + 1} B_{n + 1}(a)}{(n + 1)!} = -\\frac{B_{n + 1}(a)}{(n + 1)!}$となり、美しい単一符号の式$\\zeta(-n, a) = -\\frac{B_{n + 1}(a)}{n + 1}$が得られる。
:::

::: details 解答
1. $s = \\sigma + i\\tau$（$\\sigma > 1$）、$a \\in (0, 1]$を固定する。$t > 0$で$e^t - 1 > t$かつ$e^{(1 - a)t} \\le e^t$であり、$t \\ge 1$では$\\frac{e^{(1 - a)t}}{e^t - 1} = \\frac{e^{-at}}{1 - e^{-t}} \\le (1 - e^{-1})^{-1} e^{-at}$であるから、$a > 0$より被積分関数は$(0, \\infty)$上で絶対可積分である。

   各$n \\in \\mathbb{Z}_{\\ge 0}$に対し置換$u = (n + a)t$から$\\int_0^\\infty e^{-(n + a)t} t^{s - 1}\\,dt = \\Gamma(s)(n + a)^{-s}$が成り立つ。$N \\in \\mathbb{N}$と$t > 0$に対し有限等比級数より

   $$
   \\begin{aligned}
   \\sum_{n=0}^N e^{-(n + a)t}
   &= \\frac{e^{-at}\\bigl(1 - e^{-(N + 1)t}\\bigr)}{1 - e^{-t}} \\\\
   &= \\frac{e^{(1 - a)t}}{e^t - 1} - \\frac{e^{-(N + 1 + a)t}}{1 - e^{-t}} \\\\
   &= \\frac{e^{(1 - a)t}}{e^t - 1} - \\frac{e^{-(N + a)t}}{e^t - 1}.
   \\end{aligned}
   $$

   両辺に$t^{s - 1}$を掛けて$(0, \\infty)$で積分すると、剰余積分$R_N(s, a) := \\int_0^\\infty \\frac{e^{-(N + a)t}}{e^t - 1} t^{s - 1}\\,dt$は$e^t - 1 \\ge t$（$t > 0$）と置換$u = (N + a)t$より

   $$
   \\begin{aligned}
   \\lvert R_N(s, a)\\rvert
   &\\le \\int_0^\\infty e^{-(N + a)t} t^{\\sigma - 2}\\,dt \\\\
   &= \\Gamma(\\sigma - 1)(N + a)^{1 - \\sigma}
   \\xrightarrow{N \\to \\infty} 0.
   \\end{aligned}
   $$

   よって$N \\to \\infty$で$\\Gamma(s)\\zeta(s, a) = \\int_0^\\infty \\frac{e^{(1 - a)t}}{e^t - 1} t^{s - 1}\\,dt$を得る。

2. $r \\in (0, 2\\pi)$とする。$t > r$では$\\frac{e^{(1 - a)t}}{e^t - 1} \\le (1 - e^{-r})^{-1} e^{-at}$と指数減衰が保たれるため、<!--ref:continuation#thm-13-1|定理 {n}.1-->[定理 13.1](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->ステップ1, 2とまったく同様に$H_a(s)$は$r \\in (0, 2\\pi)$に依存しない$\\mathbb{C}$上の整関数である。また$\\{\\operatorname{Re}(s) > 1\\}$の任意の非空コンパクト集合$K$上で$\\sigma_0 := \\min_{s \\in K}\\operatorname{Re}(s) > 1$とおけば、$n \\ge 1$に対し$\\lvert (n + a)^{-s}\\rvert \\le n^{-\\sigma_0}$かつ$\\sum_{n=1}^\\infty n^{-\\sigma_0} < \\infty$ゆえ、$\\zeta(s, a) = a^{-s} + \\sum_{n=1}^\\infty (n + a)^{-s}$は$K$上で一様収束し、<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref--> (2)より$\\operatorname{Re}(s) > 1$で正則である。

   $s = \\sigma + i\\tau$（$\\sigma > 1$）で$r \\to 0+$とすれば、$|z| = r \\le \\frac{1}{2}$で$|e^{(1 - a)z}| \\le e^{1/2},\\ |e^z - 1| \\ge \\frac{r}{2}$より小円部の絶対値は$4\\pi e^{1/2 + \\pi|\\tau|} r^{\\sigma - 1} \\to 0$へ消え、

   $$
   \\begin{aligned}
   H_a(s)
   &= \\frac{\\sin(\\pi s)}{\\pi}\\Gamma(s)\\zeta(s, a) \\\\
   &= W(1 - s)\\zeta(s, a)
   \\end{aligned}
   $$

   を得る（$W$は$1/\\Gamma$の整関数補完）。ゆえに$m \\in \\{2, 3, \\dots\\}$では$W(1 - m) = 0$から$H_a(m) = 0$かつ$D^*(m, \\frac{1}{2})$上で$\\Gamma(1 - s)H_a(s)$が正則関数$\\zeta(s, a)$と一致して除去可能特異点となる。一方$s = 1$では$\\sin\\pi = 0$より
   $$
   H_a(1) = -\\operatorname{Res}_{z=0}\\frac{e^{(1 - a)z}}{e^z - 1} = -\\frac{e^0}{1} = -1
   $$
   ゆえ、$\\lim_{s \\to 1}(s - 1)\\zeta(s, a) = (-1)(-1) = 1$。したがって$\\zeta(s, a) = \\Gamma(1 - s)H_a(s)$は$\\mathbb{C} \\setminus \\{1\\}$上正則で$s = 1$に留数$1$の単純極のみを持つ$\\mathbb{C}$上の有理型関数に一意接続される。

3. $|z| < 2\\pi$上で$z$を$-z$に置き換える恒等式
   $$
   \\frac{z e^{(1 - a)z}}{e^z - 1}
   = \\frac{z e^{(1 - a)z}}{e^z(1 - e^{-z})}
   = \\frac{(-z) e^{a(-z)}}{e^{-z} - 1}
   = \\sum_{m=0}^\\infty \\frac{(-1)^m B_m(a)}{m!} z^m
   $$
   を用いる。$s = -n$（$n \\in \\mathbb{Z}_{\\ge 0}$）では直線部が消え、小円積分から
   $$
   \\begin{aligned}
   H_a(-n)
   &= (-1)^n \\operatorname{Res}_{z=0}\\frac{e^{(1 - a)z}}{z^{n + 1}(e^z - 1)} \\\\
   &= (-1)^n \\operatorname{Res}_{z=0}\\left(\\frac{1}{z^{n + 2}}\\sum_{m=0}^\\infty \\frac{(-1)^m B_m(a)}{m!} z^m\\right) \\\\
   &= (-1)^n \\cdot \\frac{(-1)^{n + 1} B_{n + 1}(a)}{(n + 1)!} \\\\
   &= -\\frac{B_{n + 1}(a)}{(n + 1)!}.
   \\end{aligned}
   $$
   $\\Gamma(n + 1) = n!$を掛ければ、すべての$n \\in \\mathbb{Z}_{\\ge 0}$で$\\zeta(-n, a) = -\\frac{B_{n + 1}(a)}{n + 1}$を得る。

   さらに$\\frac{z e^{xz}}{e^z - 1} = \\bigl(1 + xz + \\frac{x^2 z^2}{2} + \\dots\\bigr)\\bigl(1 - \\frac{z}{2} + \\frac{z^2}{12} - \\dots\\bigr) = 1 + \\bigl(x - \\frac{1}{2}\\bigr)z + \\bigl(\\frac{x^2 - x}{2} + \\frac{1}{12}\\bigr)z^2 + \\dots$より
   $$
   B_0(x) = 1, \\qquad B_1(x) = x - \\frac{1}{2}, \\qquad B_2(x) = x^2 - x + \\frac{1}{6}.
   $$
   ゆえに$\\zeta(0, a) = -B_1(a) = \\frac{1}{2} - a$、$\\zeta(-1, a) = -\\frac{B_2(a)}{2} = -\\frac{1}{2}\\bigl(a^2 - a + \\frac{1}{6}\\bigr)$。
   - $a = 1$のとき：$\\zeta(s, 1) = \\zeta(s)$であり、$\\zeta(0, 1) = -\\frac{1}{2}$、$\\zeta(-1, 1) = -\\frac{1}{12}$となって<!--ref:continuation#thm-13-2|定理 {n}.2-->[定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->と一致する（一般に$\\frac{z e^z}{e^z - 1} - \\frac{z}{e^z - 1} = z$の係数比較より$B_1(1) = B_1 + 1 = -B_1$、$m \\ne 1$で$B_m(1) = B_m$となる。$3$以上の奇数番の消滅$B_{2k + 1} = 0$も合わせると、すべての$n \\in \\mathbb{Z}_{\\ge 0}$で$B_{n + 1}(1) = (-1)^{n + 1} B_{n + 1}$ゆえ$-\\frac{B_{n + 1}(1)}{n + 1} = (-1)^n \\frac{B_{n + 1}}{n + 1} = \\zeta(-n)$が成り立つ）。
   - $a = \\frac{1}{2}$のとき：$\\zeta(0, \\frac{1}{2}) = 0$、$\\zeta(-1, \\frac{1}{2}) = -\\frac{1}{2}\\bigl(\\frac{1}{4} - \\frac{1}{2} + \\frac{1}{6}\\bigr) = \\frac{1}{24}$となる。なお$\\operatorname{Re}(s) > 1$では奇数項の和が$\\zeta(s) - 2^{-s}\\zeta(s)$であるから、

     $$
     \\begin{aligned}
     \\zeta\\left(s, \\frac{1}{2}\\right)
     &= 2^s \\sum_{n=0}^\\infty (2n + 1)^{-s} \\\\
     &= 2^s\\bigl(1 - 2^{-s}\\bigr)\\zeta(s) \\\\
     &= (2^s - 1)\\zeta(s)
     \\end{aligned}
     $$

     が成り立ち、一致の定理により$\\mathbb{C} \\setminus \\{1\\}$全域へ伝播するため、$s = 0, -1$での値とも整合する。$\\blacksquare$
:::
`,s={"fig-13-01":$};export{s as figures,r as rawExerciseMarkdown,i as rawMarkdown};
