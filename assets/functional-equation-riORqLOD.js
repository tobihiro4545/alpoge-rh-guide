import{X as $}from"./ChapterElevenFigures-OrTnJ4F3.js";import"./index-Ckdvc-NH.js";import"./katex-Dc8nsIP1.js";import"./complexZeta-Bx_Ih30y.js";const r=`# 第<!--chnum:functional-equation-->14<!--/chnum-->章 臨界線を映す鏡——リーマンの関数等式と「無限素数」$\\Gamma$因子の秘密

<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->でハンケル積分$H(s)$によってゼータ関数$\\zeta(s)$を$\\mathbb{C} \\setminus \\{1\\}$へ一意に解析接続し、負の整数値$\\zeta(-n) = (-1)^n \\frac{B_{n+1}}{n+1}$と自明な零点$\\zeta(-2k) = 0$を手に入れた。だがそこには、次のような問いがすぐ残った。負の偶数$s = -2k$は本当に単純零点なのか、$\\operatorname{Re}(s) < 0$にこれ以外の零点は一切ないのか、そして有理数$\\zeta(-1) = -\\frac{1}{12}$や$\\zeta(-3) = \\frac{1}{120}$がなぜ右半平面の$\\zeta(2) = \\frac{\\pi^2}{6}$や$\\zeta(4) = \\frac{\\pi^4}{90}$を$\\pi$の冪で割った有理数$\\frac{1}{6}, \\frac{1}{90}$と同じベルヌーイ数で結びつくのか。

交代級数の形式計算からオイラーが予見した$s$と$1 - s$のつながり（[\`[Eul1749]\`](../references/bibliography.md#bib-eul1749)）を、本章では1859年のリーマン原論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）の第$1$証明の道筋に沿って厳密に確かめ、これらの問いに一挙に答える。あわせて、左半平面には負の偶数の自明な零点$\\zeta(-2k) = 0$が並び、右半平面には$\\operatorname{Re}(s) > 1$のオイラー積と$s = 1$の極があるという左右の歪みを消す**完備化**（completion）とは何かを明らかにする。

この章の主役は$2$つの定理である。第$1$に、ハンケル路の外円を無限大へ膨らませて虚軸上の極$\\pm 2\\pi i k$の留数を残らず拾い上げることで、$\\zeta(s)$と$\\zeta(1 - s)$を直結する**リーマンの非対称形関数等式**を証明する。これによって、左半平面$\\operatorname{Re}(s) < 0$の零点が単純な自明な零点$-2, -4, \\dots$に限られることと、オイラーの正偶数公式$\\zeta(2k) = (-1)^{k-1}\\frac{(2\\pi)^{2k}B_{2k}}{2(2k)!}$が一気に確定する。

第$2$に、ルジャンドルの倍数公式とオイラーの相補公式で$\\Gamma$因子を整え、$\\zeta(s)$の左右の非対称性を完全に中和する**リーマンのクシー関数**
$$
\\xi(s) := \\frac{1}{2}s(s - 1)\\pi^{-s/2}\\Gamma\\left(\\frac{s}{2}\\right)\\zeta(s)
$$
を導入する。$\\xi(s)$は極も自明な零点もすべて相殺した**整関数**となり、対称性$\\xi(s) = \\xi(1 - s)$および$\\xi(\\overline{s}) = \\overline{\\xi(s)}$を満たす。<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->でオイラー積から示した$\\operatorname{Re}(s) > 1$の無零点性を$s \\mapsto 1 - s$で$\\operatorname{Re}(s) < 0$へ移すことで、すべての非自明零点は閉帯$0 \\le \\operatorname{Re}(s) \\le 1$に絞られる。さらに複素共役も組み合わせた$s \\mapsto 1 - \\overline{s}$が同じ高さでの臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$に関する鏡映を与え、非自明零点は臨界線上では共役な$2$点組、線外では$4$点組をなすが、対称性だけで線外の$4$点組を消すことはできない。

<!--ref:functional-equation#sec-14-1|§{n}.1-->[§14.1](#sec-14-1)<!--/ref-->で外円展開と非対称形関数等式を、<!--ref:functional-equation#sec-14-2|§{n}.2-->[§14.2](#sec-14-2)<!--/ref-->で完備化関数$\\xi(s)$と対称形関数等式を証明したうえで、対称性だけでは臨界線外の零点を排除できないことを多項式の反例で確かめる。続く<!--ref:functional-equation#sec-14-3|§{n}.3-->[§14.3](#sec-14-3)<!--/ref-->では、「なぜ$\\pi^{-s/2}\\Gamma(s/2)$という因子が有限素数のオイラー積を完備化するのか」という数論的な意味と閉帯への絞り込みを整理し、無限個の零点を扱うために必要な次章以降の定量評価へつなぐ。

---

<a id="sec-14-1"></a>
## §14.1 外円展開とリーマンの非対称形関数等式

::: prereq
### 指数関数とML評価 | <!--ref:cauchy-integral#lem-7-1|第{n}章 §{n}.1 補題 {n}.1-->[第7章 §7.1 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
線積分の分解とML評価、および$e^z = 1 \\iff z \\in 2\\pi i\\mathbb{Z}$（<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->）。

### オイラー積による無零点性 | <!--ref:identity-continuation#thm-8-5|第{n}章 §{n}.4 定理 {n}.5-->[第8章 §8.4 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\\operatorname{Re}(s) > 1$における$\\zeta(s) = \\sum_{n=1}^\\infty n^{-s} \\ne 0$。

### 留数定理と巻き数の横断計算法 | <!--ref:residues#thm-9-3|第{n}章 §{n}.3 定理 {n}.3-->[第9章 §9.3 定理 9.3](./ch09-laurent-series-and-residues.md#thm-9-3)<!--/ref-->
単純極の商公式（<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref-->）、半直線横断法による巻き数計算（<!--ref:residues#prop-9-2|命題 {n}.2-->[命題 9.2](./ch09-laurent-series-and-residues.md#prop-9-2)<!--/ref-->）、および単連結領域上の留数定理。

### 有理型関数の一致の定理 | <!--ref:argument-products#prop-10-1|第{n}章 §{n}.1 命題 {n}.1-->[第10章 §10.1 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->
有理型関数の積の有理型性と一致の定理。

### ハンケル積分表示と自明な零点 | <!--ref:continuation#thm-13-2|第{n}章 §{n}.3 定理 {n}.2-->[第13章 §13.3 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->
ハンケル積分$H(s)$の定義（<!--ref:continuation#def-13-1|定義 {n}.1-->[定義 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#def-13-1)<!--/ref-->）、$\\zeta(s) = \\Gamma(1 - s)H(s)$（<!--ref:continuation#thm-13-1|定理 {n}.1-->[定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->）、および$\\zeta(-2k) = 0$。
:::

<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->の<!--ref:continuation#fig-13-01|対話型図解 {n}.1-->[対話型図解 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#fig-13-01)<!--/ref-->で観察した実験を定理へ変えよう。小円半径$r \\in (0, 2\\pi)$で定義されたハンケル積分$H(s)$に対し、まず最小の外円半径$R_1 := 3\\pi$をとって考えてみると、小円と外円の間に捕まる$\\frac{(-z)^{s - 1}}{e^z - 1}$の極は最初の共役対$z = \\pm 2\\pi i$の$2$個だけである。一般に巨大な外円半径$R_N := (2N + 1)\\pi$を組み合わせると、その間にある極は虚軸上の$\\pm 2\\pi i k$（$k = 1, \\dots, N$）だけになり、外円半径$R_N = (2N + 1)\\pi$はちょうど隣り合う極$2\\pi i N$と$2\\pi i (N + 1)$の真中を通るため、外円上で分母$e^z - 1$が$0$に近づくのを防ぎ、$\\left|\\frac{1}{e^z - 1}\\right| < 2$という$N$に依らない絶対定数で一様に抑えられる。こうして$N \\to \\infty$で拾い上げた$\\pm 2\\pi i k$の留数和が、そっくりそのままディリクレ級数$\\zeta(1 - s) = \\sum_{k=1}^\\infty k^{s - 1}$に姿を変えるのである。

<a id="lem-14-1"></a>
> **補題 14.1（外円$|z| = (2N + 1)\\pi$上における$\\frac{1}{e^z - 1}$の一様有界性）**
> 任意の$N \\in \\mathbb{N}$に対し$R_N := (2N + 1)\\pi$とおく。円周$|z| = R_N$上のすべての点$z \\in \\mathbb{C}$に対して、$N$に依存しない絶対定数評価
>
> $$
> \\left|\\frac{1}{e^z - 1}\\right| \\le \\frac{e}{e - 1} < 2
> $$
>
> が成り立つ。

**証明.** まず指数級数より$e = \\sum_{k=0}^\\infty \\frac{1}{k!} > 1 + 1 = 2$、ゆえに$e - 1 > 1$かつ$\\frac{e}{e - 1} = 1 + \\frac{1}{e - 1} < 2$であることに注意し、$z = x + iy$（$x^2 + y^2 = R_N^2$）を実部$x$で$3$通りに場合分けする。

1. **$x \\ge 1$のとき**
   $|e^z - 1| \\ge e^x - 1 \\ge e - 1 > 1$ゆえ$\\left|\\frac{1}{e^z - 1}\\right| < 1$。
2. **$x \\le -1$のとき**
   $|e^z - 1| \\ge 1 - e^x \\ge 1 - e^{-1} = \\frac{e - 1}{e}$ゆえ$\\left|\\frac{1}{e^z - 1}\\right| \\le \\frac{e}{e - 1} < 2$。
3. **$|x| < 1$のとき**
   $R_N \\ge 3\\pi > 9 > 1$ゆえ$|y| = \\sqrt{R_N^2 - x^2} > 0$であり、$\\delta := R_N - |y|$とおくと
   $$
   \\begin{aligned}
   0 \\le \\delta
   &= \\frac{x^2}{R_N + \\sqrt{R_N^2 - x^2}} \\\\
   &< \\frac{1}{R_N} \\le \\frac{1}{3\\pi} < \\frac{\\pi}{2}.
   \\end{aligned}
   $$
   $|y| = (2N + 1)\\pi - \\delta$と余弦の偶関数性・周期性より
   $$
   \\begin{aligned}
   \\cos y
   &= \\cos\\bigl((2N + 1)\\pi - \\delta\\bigr) \\\\
   &= -\\cos\\delta < 0.
   \\end{aligned}
   $$
   よって$\\operatorname{Re}(e^z - 1) = e^x\\cos y - 1 < -1$となり、$|e^z - 1| > 1$、すなわち$\\left|\\frac{1}{e^z - 1}\\right| < 1$を得る。

$3$つの場合を合わせれば主張が成り立つ。$\\blacksquare$

では$N \\to \\infty$としたとき何が起きるか。$\\operatorname{Re}(s) < 0$の領域では、次の**二重の奇跡**が同時に起こる<!--mn:mn-14-1-->：
1. 外円の積分の大きさは$O_s(R_N^{\\operatorname{Re}(s)}) \\xrightarrow{N \\to \\infty} 0$と消え去り、ハンケル積分$H(s)$が虚軸上の無限個の極$\\pm 2\\pi i k$の留数和にぴったり等しくなる。
2. 各対$\\pm 2\\pi i k$の留数和は$(2\\pi k)^{s - 1} \\cdot 2\\sin(\\frac{\\pi s}{2}) \\propto k^{-(1 - s)}$を与え、$\\operatorname{Re}(1 - s) > 1$なのでまさに反対側のゼータ関数$\\zeta(1 - s) = \\sum_{k=1}^\\infty k^{-(1 - s)}$が絶対収束して現れる！

こうして非対称形関数等式が得られ、左半平面の零点が完全に分類される。

::: margin mn-14-1 | なぜ$\\operatorname{Re}(s) < 0$で極限をとるのか | 二重の奇跡
$\\tau := \\operatorname{Im}(s)$とおくと、$\\operatorname{Re}(s) < 0$では外円評価$2e^{\\pi|\\tau|}R_N^{\\operatorname{Re}(s)}$が$0$へ落ちるのと同時に、$\\operatorname{Re}(1 - s) > 1$となって留数和の級数$\\sum_{k=1}^\\infty k^{-(1 - s)}$も絶対収束します。こうして左開半平面$\\{\\operatorname{Re}(s) < 0\\}$で等式を確定させてしまえば、あとは有理型関数の一致の定理が自動的に$\\mathbb{C}$全域へ延長してくれます。
:::

<a id="thm-14-1"></a>
> **定理 14.1（リーマンの非対称形関数等式と自明な零点の単純性）**
> 1. **非対称形関数等式**
>    $\\mathbb{C}$上の有理型関数の恒等式として、すべての$s \\in \\mathbb{C} \\setminus \\{1\\}$に対して（右辺の各因子が有限に定まる$s \\in \\mathbb{C} \\setminus \\mathbb{Z}_{\\ge 0}$では点ごとの積として、$s \\in \\mathbb{Z}_{\\ge 0} \\setminus \\{1\\}$では除去可能特異点の補完値として）
>
>    $$
>    \\zeta(s)
>    = 2^s \\pi^{s - 1}\\sin\\left(\\frac{\\pi s}{2}\\right)\\Gamma(1 - s)\\zeta(1 - s)
>    $$
>
>    が成り立つ。
> 2. **自明な零点の単純性と左半平面の零点分布**
>    すべての$k \\in \\mathbb{N}$に対して
>
>    $$
>    \\zeta'(-2k)
>    = \\frac{(-1)^k (2k)!}{2(2\\pi)^{2k}}\\zeta(2k + 1) \\ne 0
>    $$
>
>    であり、各$s = -2k$は重複度$1$の**単純零点**である。さらに$\\operatorname{Re}(s) < 0$における$\\zeta(s)$の零点は自明な零点$\\{-2k : k \\in \\mathbb{N}\\}$のみである。

**証明.** **ステップ1（切断を避けた単連結領域・閉路・巻き数と留数定理）.** $s \\in \\mathbb{C}$、$r \\in (0, 2\\pi)$、$N \\in \\mathbb{N}$を固定し、$R := R_N = (2N + 1)\\pi$とおく。開集合
$$
\\Omega_N := D\\bigl(0, (2N + 2)\\pi\\bigr) \\setminus [0, (2N + 2)\\pi)
$$
は凸集合$D\\bigl(0, (2N + 2)\\pi\\bigr)$と$-1$中心の星形領域$\\mathbb{C} \\setminus [0, +\\infty)$の共通部分ゆえ$-1$中心の星形領域、したがって単連結領域である。$f_s(z) := \\frac{(-z)^{s - 1}}{e^z - 1}$の$\\Omega_N$内の特異点はちょうど有限集合$P_N := \\{2\\pi i k : k = \\pm 1, \\dots, \\pm N\\}$の$2N$点のみであり、$f_s$は$\\Omega_N \\setminus P_N$上で正則である。

小角$\\varepsilon \\in (0, \\frac{\\pi}{4})$に対し、$\\Omega_N \\setminus P_N$内の曲線片をとる：
- **打ち切りハンケル路**$\\mathcal{H}_{r, R, \\varepsilon} := \\gamma_+^\\varepsilon + C_{r, \\varepsilon} + \\gamma_-^\\varepsilon$
  上岸$\\gamma_+^\\varepsilon$（$t e^{i\\varepsilon},\\ t\\colon R \\to r$、内向き）、内円弧$C_{r, \\varepsilon}$（$r e^{i\\theta},\\ \\theta\\colon \\varepsilon \\to 2\\pi - \\varepsilon$）、下岸$\\gamma_-^\\varepsilon$（$t e^{-i\\varepsilon},\\ t\\colon r \\to R$、外向き）の連結。
- **正向き外円弧**$C_{R, \\varepsilon}$
  $R e^{i\\theta}$（$\\theta\\colon \\varepsilon \\to 2\\pi - \\varepsilon$）。

両者は始点$R e^{i\\varepsilon}$・終点$R e^{i(2\\pi - \\varepsilon)}$を共有するから、$\\Gamma_{N, \\varepsilon} := C_{R, \\varepsilon} + (-\\mathcal{H}_{r, R, \\varepsilon})$は$\\Omega_N \\setminus P_N$内の区分的$C^1$級閉曲線であり、
$$
\\begin{aligned}
\\int_{\\Gamma_{N, \\varepsilon}} f_s(z)\\,dz
&= \\int_{C_{R, \\varepsilon}} f_s(z)\\,dz \\\\
&\\quad - \\int_{\\mathcal{H}_{r, R, \\varepsilon}} f_s(z)\\,dz.
\\end{aligned}
$$

各$a_k := 2\\pi i k \\in P_N$の巻き数を半直線横断法で求める。開半直線$R_{a_k, \\pi} = \\{-\\rho + 2\\pi i k : \\rho > 0\\}$をとると、両岸$-\\gamma_+^\\varepsilon, -\\gamma_-^\\varepsilon$上の点（始点・終点含む）は$\\operatorname{Re}(z) > 0$ゆえ交わらず、内円弧$-C_{r, \\varepsilon}$上の点も$|z| = r < 2\\pi \\le |2\\pi k| < |w|$（$\\forall w \\in R_{a_k, \\pi}$）ゆえ交わらない。外円弧$C_{R, \\varepsilon}$上では$R\\cos\\theta < 0$かつ$R\\sin\\theta = 2\\pi k$を満たす内点$\\theta_* \\in (\\frac{\\pi}{2}, \\frac{3\\pi}{2}) \\subset (\\varepsilon, 2\\pi - \\varepsilon)$がただ$1$つ存在し、$e^{-i\\pi} = -1$と$C_{R, \\varepsilon}'(\\theta_*) = i R e^{i\\theta_*}$より
$$
\\begin{aligned}
\\operatorname{Im}\\bigl(e^{-i\\pi} C_{R, \\varepsilon}'(\\theta_*)\\bigr)
&= -R\\cos\\theta_* \\\\
&= R\\sqrt{1 - \\left(\\frac{2\\pi k}{R}\\right)^2} > 0.
\\end{aligned}
$$
よってすべての$a_k \\in P_N$で$\\operatorname{Ind}(\\Gamma_{N, \\varepsilon}, a_k) = +1$。留数和を
$$
\\begin{aligned}
S_N(s)
:= \\sum_{k=1}^N \\Bigl(&\\operatorname{Res}_{z = 2\\pi i k} f_s(z) \\\\
&+ \\operatorname{Res}_{z = -2\\pi i k} f_s(z)\\Bigr)
\\end{aligned}
$$
とおき、留数定理を適用して$2\\pi i$で割り移項すると、
$$
\\begin{aligned}
&-\\frac{1}{2\\pi i}\\int_{\\mathcal{H}_{r, R, \\varepsilon}} f_s(z)\\,dz \\\\
&\\quad = S_N(s) - \\frac{1}{2\\pi i}\\int_{C_{R, \\varepsilon}} f_s(z)\\,dz.
\\end{aligned}
$$

ここで$r, R$を固定して$\\varepsilon \\to 0+$とする。<!--ref:continuation#thm-13-1|第{n}章 定理 {n}.1-->[第13章 定理 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-1)<!--/ref-->ステップ2と同じ一様連続性より左辺は打ち切りハンケル積分
$$
\\begin{aligned}
H_R(s)
&:= \\frac{\\sin(\\pi s)}{\\pi}\\int_r^R \\frac{t^{s - 1}}{e^t - 1}\\,dt \\\\
&\\quad - \\frac{1}{2\\pi i} I_{\\mathrm{circ}}(s; r)
\\end{aligned}
$$
へ収束する。右辺の外円積分も、<!--ref:functional-equation#lem-14-1|補題 {n}.1-->[補題 14.1](#lem-14-1)<!--/ref-->より円周$|z| = R$上で分母$e^{R e^{i\\theta}} - 1$に零点がなく、両端$\\theta = 0, 2\\pi$で片側値（偏角$-\\pi, +\\pi$）をとれば被積分関数が閉区間$[0, 2\\pi]$上で連続（ゆえに有界）となるため、<!--ref:continuation#def-13-1|第{n}章 定義 {n}.1-->[第13章 定義 13.1](./ch13-hankel-continuation-and-trivial-zeros.md#def-13-1)<!--/ref-->の$I_{\\mathrm{circ}}(s; r)$の式へ半径$R$をそのまま代入した外円積分$I_{\\mathrm{circ}}(s; R)$へ収束する。よってすべての$s \\in \\mathbb{C}$と$N \\in \\mathbb{N}$に対し
$$
H_R(s) = S_N(s) - \\frac{1}{2\\pi i} I_{\\mathrm{circ}}(s; R).
$$

**ステップ2（留数和・外円消滅と非対称形関数等式(1)）.** 各$k \\in \\mathbb{N}$に対し$h(z) := e^z - 1$は$h(\\pm 2\\pi i k) = 0,\\ h'(\\pm 2\\pi i k) = 1 \\ne 0$ゆえ、商の留数公式より$\\operatorname{Res}_{z = \\pm 2\\pi i k} f_s(z) = (\\mp 2\\pi i k)^{s - 1}$。主値対数は$-(2\\pi i k) = 2\\pi k e^{-i\\pi/2}$で$\\log(2\\pi k) - i\\frac{\\pi}{2}$、$-(-2\\pi i k) = 2\\pi k e^{+i\\pi/2}$で$\\log(2\\pi k) + i\\frac{\\pi}{2}$である。よって$e^{-i\\frac{\\pi}{2}(s - 1)} + e^{i\\frac{\\pi}{2}(s - 1)} = 2\\cos\\bigl(\\frac{\\pi}{2}(s - 1)\\bigr) = 2\\sin\\bigl(\\frac{\\pi s}{2}\\bigr)$より、
$$
\\begin{aligned}
&\\operatorname{Res}_{z = 2\\pi i k} f_s(z)
+ \\operatorname{Res}_{z = -2\\pi i k} f_s(z) \\\\
&\\quad = (2\\pi k)^{s - 1}\\Bigl(e^{-i\\frac{\\pi}{2}(s - 1)} + e^{i\\frac{\\pi}{2}(s - 1)}\\Bigr) \\\\
&\\quad = 2(2\\pi k)^{s - 1}\\sin\\left(\\frac{\\pi s}{2}\\right) \\\\
&\\quad = 2^s \\pi^{s - 1}\\sin\\left(\\frac{\\pi s}{2}\\right) k^{-(1 - s)},
\\end{aligned}
$$
したがって$S_N(s) = 2^s \\pi^{s - 1}\\sin\\bigl(\\frac{\\pi s}{2}\\bigr)\\sum_{k=1}^N k^{-(1 - s)}$である。

いま$\\sigma := \\operatorname{Re}(s) < 0$（$\\tau := \\operatorname{Im}(s)$）と仮定する。<!--ref:functional-equation#lem-14-1|補題 {n}.1-->[補題 14.1](#lem-14-1)<!--/ref-->の$|1/(e^z - 1)| < 2$と$|(-z)^{s - 1}| \\le R_N^{\\sigma - 1} e^{\\pi|\\tau|}$を用いて外円弧$C_{R_N, \\varepsilon}$にML評価を適用し$\\varepsilon \\to 0+$とすれば、
$$
\\begin{aligned}
\\left|\\frac{1}{2\\pi i} I_{\\mathrm{circ}}(s; R_N)\\right|
&\\le \\frac{1}{2\\pi}\\cdot 2 R_N^{\\sigma - 1} e^{\\pi|\\tau|} \\cdot 2\\pi R_N \\\\
&= 2 e^{\\pi|\\tau|} R_N^\\sigma.
\\end{aligned}
$$
$\\sigma < 0$ゆえ$N \\to \\infty$で外円積分の寄与は$0$へ収束する。一方$\\operatorname{Re}(1 - s) > 1$より$S_N(s)$内の級数$\\sum_{k=1}^N k^{-(1 - s)}$は絶対収束して$\\zeta(1 - s)$へ、$H_{R_N}(s)$は$H(s)$へ収束する。よってすべての$\\operatorname{Re}(s) < 0$で
$$
H(s) = 2^s \\pi^{s - 1}\\sin\\left(\\frac{\\pi s}{2}\\right)\\zeta(1 - s)
$$
を得る。両辺に$\\Gamma(1 - s)$を掛けて$\\zeta(s) = \\Gamma(1 - s)H(s)$を用いれば、$\\operatorname{Re}(s) < 0$全域で非対称形関数等式が成り立つ。両辺は$\\mathbb{C}$上の有理型関数ゆえ、有理型関数の一致の定理により真の極集合も一致し（右辺の$s = 0, 2, 3, \\dots$は除去可能特異点として解消）、すべての$s \\in \\mathbb{C} \\setminus \\{1\\}$で(1)が成り立つ。

**ステップ3（自明な零点の単純性と左半平面の零点(2)）.** $F(s) := 2^s \\pi^{s - 1}\\Gamma(1 - s)\\zeta(1 - s)$とおくと、$\\operatorname{Re}(s) < 0$上で$F$は正則かつ非零である（$\\Gamma$の無零点性と$\\operatorname{Re}(1 - s) > 1$での$\\zeta(1 - s) \\ne 0$による）。非対称形関数等式$\\zeta(s) = \\sin\\bigl(\\frac{\\pi s}{2}\\bigr)F(s)$より、$\\operatorname{Re}(s) < 0$では$\\zeta(s) = 0 \\iff \\sin\\bigl(\\frac{\\pi s}{2}\\bigr) = 0 \\iff s \\in \\{-2k : k \\in \\mathbb{N}\\}$である。また$s = -2k$では$\\sin(-\\pi k) = 0$ゆえ、積の微分法則より
$$
\\begin{aligned}
\\zeta'(-2k)
&= \\frac{\\pi}{2}\\cos(-\\pi k) F(-2k) \\\\
&= \\frac{(-1)^k \\pi}{2} \\cdot 2^{-2k}\\pi^{-2k - 1}(2k)!\\,\\zeta(2k + 1) \\\\
&= \\frac{(-1)^k (2k)!}{2(2\\pi)^{2k}}\\zeta(2k + 1) \\ne 0
\\end{aligned}
$$
となり、各$s = -2k$は重複度$1$の単純零点である。$\\blacksquare$

<!--ref:functional-equation#thm-14-1|定理 {n}.1-->[定理 14.1](#thm-14-1)<!--/ref-->の威力は、直ちに$2$つの方向へ放たれる。$1$つは**正偶数におけるゼータ特殊値$\\zeta(2k)$の解明**である<!--mn:mn-14-2-->：$s = 1 - 2k$を代入すると左辺は<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->のベルヌーイ数$-B_{2k}/(2k)$であり、右辺には$(-1)^k\\frac{2(2k - 1)!}{(2\\pi)^{2k}}\\zeta(2k)$が現れるため、**オイラーの正偶数公式**
$$
\\zeta(2k) = (-1)^{k - 1}\\frac{(2\\pi)^{2k} B_{2k}}{2(2k)!}
$$
がただの$2$行で導かれる（<!--ex:functional-equation#exr-14-1|問題 {n}.1-->[問題 14.1](../exercises/ex14.md#exr-14-1)<!--/ex-->）。これにより、ベルヌーイ数$B_{2k}$の有理性から、すべての正の偶数$2k$に対して$\\zeta(2k)/\\pi^{2k}$が有理数となる（すなわち$\\zeta(2k)$が$\\pi^{2k}$の有理数倍で表される）理由が完全に理解できる。もう$1$つは、臨界帯の左右のバランスを取り戻す**完備化関数$\\xi(s)$**の構成である。

::: margin mn-14-2 | 正の偶数$\\zeta(2k)$と負の奇数$\\zeta(1 - 2k)$を結ぶ橋 | オイラーの正偶数公式
<!--ref:infinite-products#cor-11-1|第{n}章 系 {n}.1-->[第11章 系 11.1](./ch11-infinite-products-and-sine.md#cor-11-1)<!--/ref--> (2)では$\\pi\\cot(\\pi z)$の部分分数展開から、極の項$1/z$を引いた正則部分の原点での微分係数を$2$通りに計算して$\\zeta(2) = \\frac{\\pi^2}{6}$を導きました。関数等式を手に入れた今、$\\zeta(2k)$の公式はベルヌーイ数$B_{2k}$と$\\zeta(1 - 2k)$の鏡像にほかならず、$\\zeta(2k) > 0$と$k \\to \\infty$での$\\zeta(2k) \\to 1$を合わせれば、$B_{2k}$が$k$ごとに符号を変えながら$|B_{2k}| \\sim \\frac{2(2k)!}{(2\\pi)^{2k}}$の速さで増大することまで直ちに読めます（<!--ex:functional-equation#exr-14-1|問題 {n}.1-->[問題 14.1](../exercises/ex14.md#exr-14-1)<!--/ex-->）。
:::

---

<a id="sec-14-2"></a>
## §14.2 完備化関数$\\xi(s)$と鏡像対称性

::: prereq
### 除去可能特異点と局所因数分解 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
除去可能特異点定理および局所因数分解による零点重複度の一致（<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->）。

### $\\Gamma(s)$の留数・相補公式・倍数公式 | <!--ref:gamma-function#thm-12-3|第{n}章 §{n}.3 定理 {n}.3-->[第12章 §12.3 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->
$\\Gamma(s)$の極の留数と共役対称性（<!--ref:gamma-function#thm-12-1|定理 {n}.1-->[定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->）、相補公式、ルジャンドルの倍数公式。

### 非対称形関数等式と$\\zeta(0)$ | <!--ref:functional-equation#thm-14-1|§{n}.1 定理 {n}.1-->[§14.1 定理 14.1](#thm-14-1)<!--/ref-->
非対称形関数等式および$\\zeta(0) = -\\frac{1}{2}$、$\\zeta(-2k) = 0$（<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->）。
:::

非対称形関数等式$\\zeta(s) = 2^s \\pi^{s - 1}\\sin(\\frac{\\pi s}{2})\\Gamma(1 - s)\\zeta(1 - s)$は左右の値を結びつけたが、右辺の係数が複雑で見通しが悪い。ここに<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の**ルジャンドルの倍数公式**と**オイラーの相補公式**を当てはめてみよう。

$s \\in \\mathbb{C} \\setminus \\mathbb{Z}$に対して、倍数公式により$2^s \\Gamma(1 - s)$を$\\frac{1}{\\sqrt{\\pi}}\\Gamma\\bigl(\\frac{1 - s}{2}\\bigr)\\Gamma\\bigl(1 - \\frac{s}{2}\\bigr)$に書き換え、現れた$\\Gamma\\bigl(1 - \\frac{s}{2}\\bigr)$を$\\sin\\bigl(\\frac{\\pi s}{2}\\bigr)$と組にして相補公式で$\\frac{\\pi}{\\Gamma(s/2)}$に置き換えると、なんと$2$のべきも$\\sin$も跡形もなく消えて
$$
\\pi^{-s/2}\\Gamma\\left(\\frac{s}{2}\\right)\\zeta(s)
= \\pi^{-(1 - s)/2}\\Gamma\\left(\\frac{1 - s}{2}\\right)\\zeta(1 - s)
$$
という完璧な左右対称の式が現れる！

このように、$s \\leftrightarrow 1 - s$の対称性は$\\zeta(s)$単独では成り立たず（左半平面には自明な零点があり右半平面には$s = 1$の極があるため）、$\\Gamma_\\mathbb{R}(s) := \\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)$を添えて初めて現れる。さらに驚くべきことに、この組合せ$\\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)\\zeta(s)$は「極と自明な零点の整理」まで自動でやってのける<!--mn:mn-14-3-->：
- 負の偶数$s = -2k$（$k \\in \\mathbb{N}$）では、$\\zeta(s)$の$1$位の自明な零点と$\\Gamma(s/2)$の$1$位の極が**$1$対$1$にぶつかって互いに相殺し**、正則で$0$でない有限値へ変わる。たとえば$s = -2 + h$（$h \\to 0$）と近づけると$\\Gamma(s/2) = \\Gamma(-1 + h/2) = -\\frac{2}{h} + O(1)$である一方$\\zeta(-2 + h) = \\zeta'(-2)h + O(h^2)$となるため、積$\\Gamma(s/2)\\zeta(s)$では$1/h$と$h$がちょうど打ち消し合い、関数等式から$\\xi(-2) = \\xi(3) = \\frac{3}{2\\pi}\\zeta(3) > 0$と確かめられる。
- 残る極は$\\zeta(s)$の$s = 1$（単純極）と$\\Gamma(s/2)$の$s = 0$（単純極）の$2$個だけだが、対称多項式$\\frac{1}{2}s(s - 1)$を掛けさえすればその$2$個の極もきれいに包み込まれて、**$\\mathbb{C}$全体の整関数**$\\xi(s)$が完成する！

::: margin mn-14-3 | $\\Gamma(s/2)$の極と自明な零点の1対1相殺 | 極と自明な零点の整理
$s = 1$では$\\zeta(s)$が単純極を持つため$(s - 1)\\zeta(s) \\to 1$と打消し、$s = 0$では$\\Gamma(s/2)$が単純極を持つため$s\\Gamma(s/2) = 2\\Gamma(s/2 + 1) \\to 2$と打消します（残りの$\\frac{1}{2}$や$\\zeta(0) = -\\frac{1}{2}$と掛かって$\\xi(0) = \\xi(1) = \\frac{1}{2}$）。さらに$s = -2k$の自明な零点も$\\Gamma(s/2)$の極と相殺するため、$\\xi(s)$の零点は「非自明零点」だけになります。
:::

<a id="thm-14-2"></a>
> **定理 14.2（対称形関数等式・完備化関数$\\xi(s)$・複素共役対称性）**
> 1. **対称形関数等式と完備化関数$\\xi(s)$の整関数性**
>    領域$\\mathbb{C} \\setminus \\{1, 0, -2, -4, \\dots\\}$上で定義される**リーマンのクシー関数**（Riemann xi function）
>
>    $$
>    \\xi(s)
>    := \\frac{1}{2}s(s - 1)\\pi^{-s/2}\\Gamma\\left(\\frac{s}{2}\\right)\\zeta(s)
>    $$
>
>    は孤立特異点$s = 1, 0$およびすべての負の偶数$s = -2k$（$k \\in \\mathbb{N}$）を除去可能特異点として補完することで**$\\mathbb{C}$上の整関数**となり、$\\xi(0) = \\xi(1) = \\frac{1}{2}$を満たす。さらにすべての$s \\in \\mathbb{C}$に対して**対称形関数等式**
>
>    $$
>    \\xi(s) = \\xi(1 - s)
>    $$
>
>    が成り立つ（$s \\in \\mathbb{C} \\setminus \\mathbb{Z}$では$\\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)\\zeta(s) = \\pi^{-(1 - s)/2}\\Gamma\\bigl(\\frac{1 - s}{2}\\bigr)\\zeta(1 - s)$と同値）。
> 2. **複素共役対称性と臨界線上の実数値性**
>    すべての$s \\in \\mathbb{C} \\setminus \\{1\\}$に対し$\\zeta(\\overline{s}) = \\overline{\\zeta(s)}$、すべての$s \\in \\mathbb{C}$に対し$\\xi(\\overline{s}) = \\overline{\\xi(s)}$が成り立つ。とくに臨界線上の関数
>
>    $$
>    \\Xi(t) := \\xi\\left(\\frac{1}{2} + it\\right) \\qquad (t \\in \\mathbb{R})
>    $$
>
>    はすべての実数$t \\in \\mathbb{R}$で実数値をとる偶関数である。

**証明.** **(1)** $s \\in \\mathbb{C} \\setminus \\mathbb{Z}$をとる。ルジャンドルの倍数公式へ$\\frac{1 - s}{2}$を、オイラーの相補公式へ$\\frac{s}{2}$をそれぞれ代入すると、
$$
\\begin{aligned}
\\Gamma\\left(\\frac{1 - s}{2}\\right)\\Gamma\\left(1 - \\frac{s}{2}\\right)
&= 2^s\\sqrt{\\pi}\\,\\Gamma(1 - s), \\\\
\\sin\\left(\\frac{\\pi s}{2}\\right)\\Gamma\\left(1 - \\frac{s}{2}\\right)
&= \\frac{\\pi}{\\Gamma(s/2)}.
\\end{aligned}
$$
第$1$式より$2^s\\Gamma(1 - s) = \\frac{1}{\\sqrt{\\pi}}\\Gamma\\bigl(\\frac{1 - s}{2}\\bigr)\\Gamma\\bigl(1 - \\frac{s}{2}\\bigr)$を<!--ref:functional-equation#thm-14-1|定理 {n}.1-->[定理 14.1](#thm-14-1)<!--/ref--> (1)の非対称形関数等式へ代入し、現れる積$\\sin\\bigl(\\frac{\\pi s}{2}\\bigr)\\Gamma\\bigl(1 - \\frac{s}{2}\\bigr)$を第$2$式によって$\\frac{\\pi}{\\Gamma(s/2)}$で置き換えると、
$$
\\begin{aligned}
\\zeta(s)
&= \\pi^{s - 1}\\cdot \\frac{1}{\\sqrt{\\pi}}\\,\\Gamma\\left(\\frac{1 - s}{2}\\right) \\\\
&\\quad \\times \\sin\\left(\\frac{\\pi s}{2}\\right)\\Gamma\\left(1 - \\frac{s}{2}\\right)\\zeta(1 - s) \\\\
&= \\pi^{s - 1/2}\\frac{\\Gamma\\bigl((1 - s)/2\\bigr)}{\\Gamma(s/2)}\\,\\zeta(1 - s).
\\end{aligned}
$$
両辺に$\\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)$を掛ければ、すべての$s \\in \\mathbb{C} \\setminus \\mathbb{Z}$で
$$
\\begin{aligned}
&\\pi^{-s/2}\\Gamma\\left(\\frac{s}{2}\\right)\\zeta(s) \\\\
&\\quad = \\pi^{-(1 - s)/2}\\Gamma\\left(\\frac{1 - s}{2}\\right)\\zeta(1 - s)
\\end{aligned}
$$
を得る。さらに$\\frac{1}{2}s(s - 1)$は$s \\mapsto 1 - s$で不変ゆえ、すべての$s \\in \\mathbb{C} \\setminus \\mathbb{Z}$で$\\xi(s) = \\xi(1 - s)$である。

次に、$\\xi(s)$の定義域で除外した孤立特異点候補$\\{1, 0, -2, -4, \\dots\\}$（$\\zeta(s)$の極$s = 1$および$\\Gamma\\bigl(\\frac{s}{2}\\bigr)$の極$s \\in 2\\mathbb{Z}_{\\le 0}$）がすべて除去可能であることを確認する：
- **$s = 1$**
  $\\frac{1}{2}s\\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)$は$s = 1$で正則・値$\\frac{1}{2}\\cdot 1\\cdot \\pi^{-1/2}\\Gamma(\\frac{1}{2}) = \\frac{1}{2}$、$(s - 1)\\zeta(s) \\to 1$ゆえ除去可能特異点で$\\xi(1) = \\frac{1}{2}$。
- **$s = 0$**
  $\\frac{1}{2}(s - 1)\\pi^{-s/2}\\zeta(s)$は$s = 0$で正則・値$\\frac{1}{2}(-1)\\cdot 1\\cdot (-\\frac{1}{2}) = \\frac{1}{4}$、$s\\Gamma\\bigl(\\frac{s}{2}\\bigr) = 2\\Gamma\\bigl(\\frac{s}{2} + 1\\bigr) \\to 2$ゆえ除去可能特異点で$\\xi(0) = \\frac{1}{2}$。
- **負の偶数$s = -2k$（$k \\in \\mathbb{N}$）**
  $(s + 2k)\\Gamma\\bigl(\\frac{s}{2}\\bigr) \\to 2\\operatorname{Res}_{w = -k}\\Gamma(w) = \\frac{2(-1)^k}{k!}$であり、一方$\\zeta(-2k) = 0$ゆえ$\\frac{\\zeta(s)}{s + 2k} \\to \\zeta'(-2k)$が有限に存在する。よって$\\Gamma\\bigl(\\frac{s}{2}\\bigr)\\zeta(s)$は有限極限$\\frac{2(-1)^k}{k!}\\zeta'(-2k)$を持ち、$s = -2k$も除去可能特異点である。

以上より$\\xi(s)$は$\\mathbb{C}$上の整関数へ延長され、連続性からすべての$s \\in \\mathbb{C}$で$\\xi(s) = \\xi(1 - s)$が成り立つ。

**(2)** 連結領域$\\mathbb{C} \\setminus \\{1\\}$上の関数$g(s) := \\overline{\\zeta(\\overline{s})}$は、各$s_0 \\in \\mathbb{C} \\setminus \\{1\\}$で
$$
\\begin{aligned}
\\frac{g(s_0 + h) - g(s_0)}{h}
&= \\overline{\\left(\\frac{\\zeta(\\overline{s_0} + \\overline{h}) - \\zeta(\\overline{s_0})}{\\overline{h}}\\right)} \\\\
&\\xrightarrow{h \\to 0} \\overline{\\zeta'(\\overline{s_0})}
\\end{aligned}
$$
ゆえ正則であり、$\\operatorname{Re}(s) > 1$では$\\overline{n^{-\\overline{s}}} = n^{-s}$から$g(s) = \\zeta(s)$。一致の定理よりすべての$s \\in \\mathbb{C} \\setminus \\{1\\}$で$\\zeta(\\overline{s}) = \\overline{\\zeta(s)}$を得る。さらに$\\overline{\\pi^{-s/2}} = \\pi^{-\\overline{s}/2}$と$\\overline{\\Gamma(s/2)} = \\Gamma(\\overline{s}/2)$を合わせ、連続性からすべての$s \\in \\mathbb{C}$で$\\xi(\\overline{s}) = \\overline{\\xi(s)}$が従う。

最後に$t \\in \\mathbb{R}$に対し$s := \\frac{1}{2} + it$とおけば$1 - s = \\frac{1}{2} - it = \\overline{s}$ゆえ、
$$
\\begin{aligned}
\\overline{\\Xi(t)}
&= \\overline{\\xi\\left(\\frac{1}{2} + it\\right)} \\\\
&= \\xi\\left(\\frac{1}{2} - it\\right) \\\\
&= \\xi\\left(1 - \\left(\\frac{1}{2} + it\\right)\\right) \\\\
&= \\Xi(t)
\\end{aligned}
$$
となり、$\\Xi(t) \\in \\mathbb{R}$かつ$\\Xi(-t) = \\xi\\bigl(\\frac{1}{2} - it\\bigr) = \\Xi(t)$を得る。$\\blacksquare$

<a id="fig-14-01"></a>
::: figure fig-14-01 対話型図解 14.1：$\\xi(s) = \\xi(1 - s)$と複素共役の対称性マップ
1. 点$s$を動かし、点対称$1 - s$と鏡映$\\overline{s},\\ 1 - \\overline{s}$の組で$\\xi(1 - s) = \\xi(s)$や$\\xi(\\overline{s}) = \\overline{\\xi(s)}$が成り立つ様子を観察し、いま証明した対称性を数値で確かめよう。
2. $s$を臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$上へ重ねると$1 - s = \\overline{s}$となり、$\\Xi(t) = \\xi\\bigl(\\frac{1}{2} + it\\bigr)$が実数値の偶関数となる観察を定理の結論と結びつけて確認しよう。
:::

しかし、ここで自然な疑問が生じる。美しい対称性$\\xi(s) = \\xi(1 - s)$と$\\xi(\\overline{s}) = \\overline{\\xi(s)}$を手に入れただけで、「すべての非自明零点は臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$上に乗らざるを得ない」とまで言えるのだろうか。答えは**否**である。たとえば臨界線から外れた仮想の零点$\\rho_0 = \\frac{3}{4} + it$（$t > 0$）と、その反射像を含む$4$点組$\\bigl\\{\\frac{3}{4} \\pm it,\\ \\frac{1}{4} \\pm it\\bigr\\}$を根に持つ$4$次多項式
$$
Q(s) := \\left(\\left(s - \\frac{1}{2}\\right)^2 - \\left(\\frac{1}{4} + it\\right)^2\\right)\\left(\\left(s - \\frac{1}{2}\\right)^2 - \\left(\\frac{1}{4} - it\\right)^2\\right)
$$
を作ろう。$z = s - \\frac{1}{2}$、$a = \\frac{1}{4} + it$と置くと、$Q(s)$は互いに複素共役な定数項を持つ$2$つの因子$(z^2 - a^2)$と$(z^2 - \\overline{a}^2)$の積$z^4 - (a^2 + \\overline{a}^2)z^2 + |a|^4$となって$z^2$について実係数の多項式であり、したがって$z$の偶関数である。ゆえに反射$s \\mapsto 1 - s$では$z \\mapsto -z$となることから$z$の偶関数性により$Q(1 - s) = Q(s)$が成り立ち、複素共役$s \\mapsto \\overline{s}$では$z \\mapsto \\overline{z}$となることから実係数性により$Q(\\overline{s}) = \\overline{Q(s)}$が成り立つ。それでも根の実部は$\\frac{1}{4}$と$\\frac{3}{4}$であって臨界線上にはないから、これら$2$つの対称性だけでは臨界線外の$4$点組を排除できないのである。

---

<a id="sec-14-3"></a>
## §14.3 有限素数と「無限素点」の調和――なぜ$\\pi^{-s/2}\\Gamma(s/2)$が現れるのか

::: prereq
### 実区間$(0, 1)$上の符号 | <!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->
すべての$x \\in (0, 1)$に対する$\\zeta(x) < 0$。

### オイラー積と無零点領域 | <!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->
$\\operatorname{Re}(s) > 1$における$\\zeta(s) = \\prod_{p \\in \\mathcal{P}}(1 - p^{-s})^{-1}$と$\\zeta(s) \\ne 0$。

### ガンマ関数の積分表示 | <!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref-->
$\\operatorname{Re}(w) > 0$における積分表示$\\Gamma(w) = \\int_0^\\infty e^{-u} u^{w - 1}\\,du$。

### $\\xi(s)$の整関数性と対称性 | <!--ref:functional-equation#thm-14-2|§{n}.2 定理 {n}.2-->[§14.2 定理 14.2](#thm-14-2)<!--/ref-->
$\\xi(s)$の整関数性、$\\xi(s) = \\xi(1 - s)$、および$\\xi(\\overline{s}) = \\overline{\\xi(s)}$。
:::

ここで<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->で掲げた疑問に立ち返ろう。なぜ$\\operatorname{Re}(s) > 1$で素数の積$\\zeta(s) = \\prod_{p \\in \\mathcal{P}}(1 - p^{-s})^{-1}$として与えられるゼータ関数の対称性を取り出すのに、素数とは一見無関係な$\\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)$という超越関数が必要になるのだろうか。

ヒントは「$\\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)$そのものをメリン積分で書き下してみる」と浮かび上がる。$\\operatorname{Re}(s) > 0$のとき、積分表示$\\Gamma\\bigl(\\frac{s}{2}\\bigr) = \\int_0^\\infty e^{-u} u^{s/2 - 1}\\,du$において$u = \\pi x^2$（$du = 2\\pi x\\,dx$）と置換すると、
$$
\\begin{aligned}
\\pi^{-s/2}\\Gamma\\left(\\frac{s}{2}\\right)
&= 2\\int_0^\\infty e^{-\\pi x^2} x^{s - 1}\\,dx \\\\
&= \\int_{-\\infty}^\\infty e^{-\\pi x^2} |x|^{s - 1}\\,dx
\\end{aligned}
$$
となる！ すなわち、$\\Gamma_\\mathbb{R}(s) := \\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)$は$\\operatorname{Re}(s) > 0$において**実数直線$\\mathbb{R}$全体にわたるガウス関数$e^{-\\pi x^2}$のメリン型積分**（のちの<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->で定義する正半直線$(0, \\infty)$上のメリン変換$\\int_0^\\infty e^{-\\pi x^2}x^{s - 1}\\,dx$の$2$倍）として表される。

**ジョン・テイト**（John Tate）の1950年学位論文（[\`[Tat1950]\`](../references/bibliography.md#bib-tat1950)）や大域体の保型論に代表される現代の数論の視点で見ると、有理数体$\\mathbb{Q}$の「大きさの測り方（絶対値）」は、素数$p = 2, 3, 5, \\dots$ごとに定まる$p$進絶対値（**有限素点**）と、通常の実数としての実絶対値$|x|$（**無限素点**）が対等に並んでいる。ここで整数$12 = 2^2 \\cdot 3$で小さな数値実験をしてみよう。素数$p$で何回割り切れるかを指数$v_p(m)$とし$p$進絶対値を$|m|_p := p^{-v_p(m)}$と測ると、$|12|_2 = 2^{-2} = \\frac{1}{4}$、$|12|_3 = 3^{-1} = \\frac{1}{3}$、$p \\ge 5$で$|12|_p = 1$となり、通常の実絶対値$|12|_\\infty = 12$とすべて掛け合わせると$12 \\cdot \\frac{1}{4} \\cdot \\frac{1}{3} = 1$に釣り合う。すべての有限素点と無限素点を並べて初めて大域的な釣り合いが現れるのだ。
- $\\operatorname{Re}(s) > 1$におけるオイラー積$\\zeta(s) = \\prod_{p \\in \\mathcal{P}}(1 - p^{-s})^{-1}$は各有限素点の局所因子だけを掛け合わせたものであり、実数方向の「無限素点」の因子を含まない。そこに無限素点を代表するガウス関数$e^{-\\pi x^2}$（フーリエ変換しても自分自身に戻る自己双対性を持つ；厳密な証明は第IV部の<!--ch:improper-schwartz-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)<!--/ch-->で与える）の全実線メリン型積分$\\Gamma_\\mathbb{R}(s) = \\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)$を添えて**完備化**した積$\\Gamma_\\mathbb{R}(s)\\zeta(s)$は、$s \\leftrightarrow 1 - s$の鏡像対称性を持ち、$s = 0, 1$にのみ単純極を持つ（逆に、$\\Gamma_\\mathbb{R}(s)\\zeta(s)$が$s = -2k$で正則かつ非零である一方で$\\Gamma_\\mathbb{R}(s)$が$s = -2k$に単純極を持つため、$\\Gamma_\\mathbb{R}(s)$を欠く$\\zeta(s)$には自明な零点$-2, -4, \\dots$が現れて左右非対称になる）。
- さらに、$\\Gamma_\\mathbb{R}(s)\\zeta(s)$に残る$s = 0, 1$の$2$つの単純極を対称多項式$\\frac{1}{2}s(s - 1)$で取り除いたものが整関数$\\xi(s) = \\frac{1}{2}s(s - 1)\\Gamma_\\mathbb{R}(s)\\zeta(s)$であり、極も自明な零点もすべて除かれたうえで対称性$\\xi(s) = \\xi(1 - s)$を保つ大域対象となるのである。

さらに<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->のオイラー積から$\\operatorname{Re}(s) > 1$には$\\zeta(s)$（ゆえに$\\xi(s)$）の零点がなく、$\\operatorname{Re}(s) < 0$も<!--ref:functional-equation#thm-14-2|定理 {n}.2-->[定理 14.2](#thm-14-2)<!--/ref-->の$\\xi(s) = \\xi(1 - s)$によって右側の$\\operatorname{Re}(1 - s) > 1$へ移るから、整関数$\\xi(s)$の零点（すなわち$\\zeta(s)$の自明でない零点、<!--ex:functional-equation#exr-14-3|問題 {n}.3-->[問題 14.3](../exercises/ex14.md#exr-14-3)<!--/ex-->）はすべて**閉帯$0 \\le \\operatorname{Re}(s) \\le 1$**に絞られる。変換$s \\mapsto 1 - s$は虚部の符号も反転させる中心$s = \\frac{1}{2}$に関する**点対称**であり、実軸に関する**鏡映**$s \\mapsto \\overline{s}$を合成した$s \\mapsto 1 - \\overline{s}$が同じ高さでの臨界線$\\operatorname{Re}(s) = \\frac{1}{2}$に関する**鏡映**を与える。また実軸上ではすべての$x \\in \\mathbb{R}$で$\\xi(x) > 0$となるため（実際、$x > 1$では各因子が正、$x = 1$では$\\xi(1) = \\frac{1}{2} > 0$、$x \\in (0, 1)$では$\\frac{1}{2}x(x - 1) < 0$と<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (3)の$\\zeta(x) < 0$から正、さらに$x \\le 0$は$\\xi(x) = \\xi(1 - x) > 0$で直ちに従う；細部は<!--ex:functional-equation#exr-14-3|問題 {n}.3-->[問題 14.3](../exercises/ex14.md#exr-14-3)<!--/ex--> (3)）、$\\operatorname{Im}(\\rho) \\ne 0$が成り立ち、非自明零点は臨界線外では相異なる$4$点組$\\{\\rho, 1 - \\rho, \\overline{\\rho}, 1 - \\overline{\\rho}\\}$をなし、臨界線$\\operatorname{Re}(\\rho) = \\frac{1}{2}$上では$1 - \\rho = \\overline{\\rho} \\ne \\rho$となって相異なる$2$点組$\\{\\rho, \\overline{\\rho}\\}$へ退化する。左右の境界$\\operatorname{Re}(s) = 0, 1$上に零点がないことは第V部（<!--ch:pnt..zero-free-classical-wall-->[第30章](./ch30-pnt-and-classical-wall.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）で証明する（開帯$0 < \\operatorname{Re}(s) < 1$を**臨界帯**、中央の鏡$\\operatorname{Re}(s) = \\frac{1}{2}$を**臨界線**と呼び、閉帯と区別する）。

こうして非自明零点の閉帯への絞り込みと対称性は示されたが、<!--ref:functional-equation#sec-14-2|§{n}.2-->[§14.2](#sec-14-2)<!--/ref-->末の多項式$Q(s)$の反例で確かめた通り、対称性だけでは臨界線外の$4$点組を排除できない。また<!--ch:argument-products-->[第10章](./ch10-argument-principle-and-rouche.md)<!--/ch-->で見た通り、同じ高さ$\\gamma > 0$に並ぶ線外の単純零点対$\\frac{3}{4} + i\\gamma, \\frac{1}{4} + i\\gamma$と臨界線上の$2$重零点$\\frac{1}{2} + i\\gamma$はいずれも重複度込みで$2$個と数えられるから、零点の個数だけでもこの反例は排除できない。他方で<!--ch:complex-powers-->[第6章](./ch06-holomorphic-and-complex-powers.md)<!--/ch-->で確かめた$|x^\\rho| = x^{\\operatorname{Re}(\\rho)}$（$x > 1$）を思い起こせば、素数の階段へ戻る際に各零点$\\rho = \\beta + i\\gamma$が作る波の$x$に関する増え方$x^\\beta$には零点の実部$\\beta$も直接効いてくる。そして$\\xi(s)$を無限個の零点因子から組み立てるにも、のちに無限個の波を扱うにも、まず半径や高さごとにどれだけ多くの零点や項が現れるかを上から抑えなければならない。そこで次章（<!--ch:stirling-jensen-->[第15章](./ch15-stirling-formula-and-jensen.md)<!--/ch-->）では、高い虚部での$\\Gamma(s/2)$の大きさと偏角の回転を測る複素スターリング公式（のちに高さ$T$までの零点個数の主部を与える）と、円周上の増大度から円内の零点個数を上から抑えるイェンセンの公式を準備する。

::: tip ここを覚えておこう（後の章への伏線）：整関数$\\xi(s)$から零点積・明示公式・リーマン予想へ
本章で完成した整関数$\\xi(s)$と関数等式は、ここから本書全体を貫く背骨になります：
1. <!--ch:stirling-jensen-->[第15章](./ch15-stirling-formula-and-jensen.md)<!--/ch-->〜<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->では、イェンセンの公式をもとに築くアダマール分解定理（<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）と、スターリング公式を使わない$\\xi(s)$の初等的な上下評価による位数$1$の証明から無限積$\\xi(s) = e^{A + Bs}\\prod_\\rho(1 - s/\\rho)e^{s/\\rho}$を導き、他方で複素スターリング公式とイェンセンの公式を組み合わせて高さ$T$までの零点個数公式$N(T)$を示し、リーマン予想を定式化します。
2. 第IV部の<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->および第V部の<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->では、いま直感に触れたガウス関数$e^{-\\pi x^2}$とヤコビのテータ関数$\\theta(x) = \\sum_{n\\in\\mathbb{Z}} e^{-\\pi n^2 x}$の反転公式から$\\xi(s) = \\xi(1 - s)$を導く**リーマンの第$2$証明**（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）を厳密に読み解きます。
:::

---

<a id="sec-14-4"></a>
## §14.4 演習問題

---

<a id="col-14-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――発散級数で関数等式を予見したオイラー（1749年）と、ハンケル路で厳密化したリーマン（1859年）
#### 1. 発散級数の向こうに鏡を見たオイラー（1749年）

リーマンが複素解析で関数等式を証明する110年前、1749年執筆・1768年刊行の論文『正と負のべきの級数の間の美しい関係について』（[\`[Eul1749]\`](../references/bibliography.md#bib-eul1749)）の中で、オイラーはすでにこの対称性を予見していた。

当時のオイラーは複素変数の解析接続を持たず、通常の意味では発散する交代級数$1 - 2^n + 3^n - 4^n + \\cdots$に対して形式的な操作で有限値を割り当て、正負の整数や分数での比を検算した。この予見を本章の複素解析の言葉で厳密に裏付けると、例えば整数$n \\ge 2$では、交代ゼータ関数$\\eta(s) = (1 - 2^{1 - s})\\zeta(s)$と<!--ref:functional-equation#thm-14-1|定理 {n}.1-->[定理 14.1](#thm-14-1)<!--/ref--> (1)（$s = 1 - n$）、さらに$\\Gamma(n) = (n - 1)!$および$\\sin\\bigl(\\frac{\\pi(1 - n)}{2}\\bigr) = \\cos\\bigl(\\frac{\\pi n}{2}\\bigr)$の代入から、
$$
\\frac{\\eta(1 - n)}{\\eta(n)}
= \\frac{-(n - 1)!\\,(2^n - 1)}{(2^{n - 1} - 1)\\pi^n}\\cos\\left(\\frac{\\pi n}{2}\\right)
$$
が成り立つ（分母$2^{n - 1} - 1$が消える$n = 1$などへは範囲条件なしに直接代入できない）。オイラーは形式計算によってこの比に相当する関係式を見出し、一般の指数での成立を推測している。形式操作自体は厳密な証明ではなかったが、$s$と$1 - s$を結ぶ構造を18世紀半ばに見抜いていた慧眼は際立っている。

#### 2. 1859年リーマン原論文の複素積分と、本書の現代的再構成

この予見を複素解析の定理へ昇華させたのが、1859年11月のリーマン原論文（[\`[Rie1859]\`](../references/bibliography.md#bib-rie1859)）である。リーマンは$\\int_0^\\infty \\frac{x^{s-1}}{e^x - 1}\\,dx$から正の実軸を回り込む複素積分へ移って$\\zeta(s)$を$\\mathbb{C} \\setminus \\{1\\}$へ解析接続し、さらに積分路を外側へ広げて虚軸上の極の留数和から関数等式を導いた（直後にテータ関数による第$2$証明も与えており、両者は第V部の<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->で詳しく読む）。

もっとも1859年論文は凝縮された短い論考であり、対数枝の切断領域、外円の一様有界性、巻き数や極限操作の細部は多くが行間に委ねられていた。前章と本章で、メリン積分の剰余評価、単連結領域$\\Omega_N$内の閉曲線の巻き数計算、外円上での実部別の一様評価を明示して組み上げた証明は、リーマンの着想に基づく**現代的な再構成**である。オイラーの1749年の予見、リーマンの1859年の議論、そして本書の現代的厳密化という$3$つの時代と論証の層を区別して捉えることが大切である。
:::
`,t=`# 第<!--chnum:functional-equation-->14<!--/chnum-->章 演習問題

以下の各問題は、<!--ref:preface#sec-1-1|{label}-->[第1章](../chapters/ch01-preface.md#sec-1-1)<!--/ref-->〜<!--ref:functional-equation#sec-14-1|{label}（§{n}.1〜§{n}.3）-->[第14章（§14.1〜§14.3）](../chapters/ch14-functional-equation-and-xi.md#sec-14-1)<!--/ref-->の定義・補題・定理および大学初年次の微分積分学・線形代数・集合と位相のみで解くことができる。

---

<a id="exr-14-1"></a>
### 問題 14.1（計算・証明｜★★☆）
ベルヌーイ数の漸化式（<!--ref:continuation#lem-13-2|第{n}章 補題 {n}.2-->[第13章 補題 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#lem-13-2)<!--/ref-->）、負の整数値公式（<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->）、および非対称形関数等式（<!--ref:functional-equation#thm-14-1|定理 {n}.1-->[定理 14.1](../chapters/ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref--> (1)）を用いて、正の偶数におけるゼータ特殊値$\\zeta(2k)$とベルヌーイ数の漸近的挙動を導け。

1. すべての正の整数$k \\in \\mathbb{N}$に対して、オイラーの正偶数公式
   $$
   \\zeta(2k) = (-1)^{k - 1}\\frac{(2\\pi)^{2k} B_{2k}}{2(2k)!}
   $$
   が成り立つことを証明せよ。
2. (1)と既知の$B_2 = \\frac{1}{6},\\ B_4 = -\\frac{1}{30},\\ B_6 = \\frac{1}{42}$を用いて$\\zeta(2) = \\frac{\\pi^2}{6}$、$\\zeta(4) = \\frac{\\pi^4}{90}$、$\\zeta(6) = \\frac{\\pi^6}{945}$を求めよ。
3. すべての$k \\in \\mathbb{N}$に対して$(-1)^{k - 1} B_{2k} > 0$（符号交替）および
   $$
   \\lim_{k \\to \\infty}\\frac{|B_{2k}|(2\\pi)^{2k}}{2(2k)!} = 1
   $$
   が成り立つことを証明せよ。

::: details ヒント
1. 非対称形関数等式に$s = 1 - 2k$を代入し、左辺を$\\zeta(1 - 2k) = -\\frac{B_{2k}}{2k}$、右辺の$\\sin\\bigl(\\frac{\\pi(1 - 2k)}{2}\\bigr) = (-1)^k$および$\\Gamma(2k) = (2k - 1)!$で整理する。
2. (1)へ$k = 1, 2, 3$を順に代入する。
3. $\\zeta(2k) = 1 + \\sum_{n=2}^\\infty n^{-2k} > 1$と、積分比較$\\sum_{n=2}^\\infty n^{-2k} \\le 2^{-2k} + \\int_2^\\infty x^{-2k}\\,dx$から$\\lim_{k \\to \\infty}\\zeta(2k) = 1$を確かめる。
:::

::: details 解答
1. $k \\in \\mathbb{N}$を固定し、$s := 1 - 2k < 0$を非対称形関数等式へ代入する（$s \\notin \\mathbb{Z}_{\\ge 0}$ゆえ各因子が有限値として定まる）。すると$1 - s = 2k$、$\\Gamma(2k) = (2k - 1)!$、および
   $$
   \\begin{aligned}
   \\sin\\left(\\frac{\\pi(1 - 2k)}{2}\\right)
   &= \\sin\\left(\\frac{\\pi}{2} - k\\pi\\right) \\\\
   &= (-1)^k
   \\end{aligned}
   $$
   であるから、
   $$
   \\zeta(1 - 2k)
   = (-1)^k \\frac{2}{(2\\pi)^{2k}}(2k - 1)!\\,\\zeta(2k).
   $$
   他方、<!--ref:continuation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](../chapters/ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref--> (1)に$n = 2k - 1$を代入すると$\\zeta(1 - 2k) = (-1)^{2k - 1}\\frac{B_{2k}}{2k} = -\\frac{B_{2k}}{2k}$である。両辺を等置して$(2k)\\cdot(2k - 1)! = (2k)!$と整理すれば、
   $$
   \\begin{aligned}
   \\zeta(2k)
   &= (-1)^{k - 1}\\frac{(2\\pi)^{2k}}{2(2k - 1)!}\\cdot\\frac{B_{2k}}{2k} \\\\
   &= (-1)^{k - 1}\\frac{(2\\pi)^{2k} B_{2k}}{2(2k)!}
   \\end{aligned}
   $$
   を得る。

2. (1)に$k = 1, 2, 3$を代入すると、
   $$
   \\begin{aligned}
   \\zeta(2)
   &= \\frac{4\\pi^2}{2 \\cdot 2}\\cdot\\frac{1}{6}
   = \\frac{\\pi^2}{6}, \\\\
   \\zeta(4)
   &= -\\frac{16\\pi^4}{2 \\cdot 24}\\left(-\\frac{1}{30}\\right)
   = \\frac{\\pi^4}{90}, \\\\
   \\zeta(6)
   &= \\frac{64\\pi^6}{2 \\cdot 720}\\cdot\\frac{1}{42}
   = \\frac{\\pi^6}{945}
   \\end{aligned}
   $$
   となり、<!--ref:infinite-products#cor-11-1|第{n}章 系 {n}.1-->[第11章 系 11.1](../chapters/ch11-infinite-products-and-sine.md#cor-11-1)<!--/ref-->の$\\zeta(2) = \\frac{\\pi^2}{6}$とも一致する。

3. 任意の$k \\in \\mathbb{N}$に対して$\\zeta(2k) = 1 + \\sum_{n=2}^\\infty n^{-2k} > 1 > 0$であり、$\\frac{(2\\pi)^{2k}}{2(2k)!} > 0$ゆえ、(1)から直ちに$(-1)^{k - 1} B_{2k} > 0$（符号交替）が従う。したがって$\\frac{|B_{2k}|(2\\pi)^{2k}}{2(2k)!} = \\zeta(2k)$である。さらに$x \\mapsto x^{-2k}$は$[2, \\infty)$で単調減少ゆえ、
   $$
   \\begin{aligned}
   0 < \\zeta(2k) - 1
   &= 2^{-2k} + \\sum_{n=3}^\\infty n^{-2k} \\\\
   &\\le 2^{-2k} + \\int_2^\\infty x^{-2k}\\,dx \\\\
   &= 2^{-2k} + \\frac{2^{1 - 2k}}{2k - 1}
   \\xrightarrow{k \\to \\infty} 0.
   \\end{aligned}
   $$
   よって$\\lim_{k \\to \\infty}\\frac{|B_{2k}|(2\\pi)^{2k}}{2(2k)!} = \\lim_{k \\to \\infty}\\zeta(2k) = 1$である。$\\blacksquare$
:::

---

<a id="exr-14-2"></a>
### 問題 14.2（計算・証明｜★★☆）
本章の関数等式および完備化関数$\\xi(s)$の性質を用いて、原点における導関数$\\zeta'(0)$および負の偶数における$\\xi(-2k)$の厳密値を求めよ。

1. <!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)と<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](../chapters/ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (3)を用いて、複素穿孔近傍$0 < |w - 1| \\le \\frac{1}{2}$において
   $$
   \\zeta(w) = \\frac{1}{w - 1} + \\gamma_{\\mathrm{E}} + O(|w - 1|)
   $$
   が成り立つことを示せ（暗黙定数は絶対定数）。
2. (1)と$\\Gamma'(1) = -\\gamma_{\\mathrm{E}}$（<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](../chapters/ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (3)）および非対称形関数等式を用いて、
   $$
   \\zeta'(0) = -\\frac{1}{2}\\log(2\\pi)
   $$
   を証明せよ。
3. 自明な零点の微分値公式（<!--ref:functional-equation#thm-14-1|定理 {n}.1-->[定理 14.1](../chapters/ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref--> (2)）・対称形関数等式および<!--ex:gamma-function#exr-12-1|第{n}章 問題 {n}.1-->[第12章 問題 12.1](./ex12.md#exr-12-1)<!--/ex--> (1)を用いて、すべての$k \\in \\mathbb{N}$に対して
   $$
   \\xi(-2k)
   = k(2k + 1)\\frac{(2k)!}{(4\\pi)^k k!}\\zeta(2k + 1) > 0
   $$
   が成り立つことを示し（除去可能特異点極限と関数等式$\\xi(-2k) = \\xi(2k + 1)$の双方で一致することも確かめよ）、とくに$\\zeta'(-2) = -\\frac{\\zeta(3)}{4\\pi^2}$および$\\xi(-2) = \\frac{3}{2\\pi}\\zeta(3)$を求めよ。

::: details ヒント
1. $I(w) := \\int_1^\\infty \\{x\\}x^{-w-1}\\,dx$に対し、$h(w) := 1 - w I(w)$は$\\operatorname{Re}(w) > 0$上で正則であり、$\\Omega_+$上の$\\zeta(w) - \\frac{1}{w - 1}$を$w = 1$で補完した関数である。この$h(w)$を$w = 1$の周りでテイラー展開する。
2. $0 < |s| \\le \\frac{1}{2}$で$2^s \\pi^{s - 1},\\ \\sin\\bigl(\\frac{\\pi s}{2}\\bigr),\\ \\Gamma(1 - s)$をテイラー展開し、$\\zeta(1 - s)$をローラン展開して掛けると、$\\gamma_{\\mathrm{E}} s$の項が相殺する。
3. 除去可能特異点極限では$\\xi(-2k) = \\frac{1}{2}(-2k)(-2k - 1)\\pi^k \\cdot \\frac{2(-1)^k}{k!}\\zeta'(-2k)$を計算し、他方$\\xi(2k + 1)$へ$\\Gamma\\bigl(k + \\frac{1}{2}\\bigr) = \\frac{(2k)!}{4^k k!}\\sqrt{\\pi}$を代入して比較する。
:::

::: details 解答
1. $\\Omega_+$上の積分表示より、$I(w) := \\int_1^\\infty \\{x\\}x^{-w-1}\\,dx$は$\\operatorname{Re}(w) > 0$上で正則であり、$\\Omega_+$上で
   $$
   \\zeta(w) - \\frac{1}{w - 1}
   = 1 - w I(w).
   $$
   右辺$h(w) := 1 - w I(w)$は$w = 1$で補完済みの関数として$\\operatorname{Re}(w) > 0$（とくに$D(1, 1)$）上で正則であり、オイラー・マスケローニ定数の積分表示より$h(1) = 1 - I(1) = \\gamma_{\\mathrm{E}}$である。<!--ref:cauchy-integral#thm-7-5|第{n}章 定理 {n}.5-->[第7章 定理 7.5](../chapters/ch07-cauchy-integral-and-analyticity.md#thm-7-5)<!--/ref--> (1)の$D(1, 1)$上のテイラー展開により、$|w - 1| \\le \\frac{1}{2}$上で$h(w) = \\gamma_{\\mathrm{E}} + O(|w - 1|)$（暗黙定数は絶対定数）が成り立つ。よって$0 < |w - 1| \\le \\frac{1}{2}$で$\\zeta(w) = \\frac{1}{w - 1} + \\gamma_{\\mathrm{E}} + O(|w - 1|)$を得る。

2. $0 < |s| \\le \\frac{1}{2}$とする。非対称形関数等式の右辺の因子のうち、前の$3$因子は$s = 0$の周りでテイラー展開でき（$\\Gamma(1 - s)$は$D(0, 1)$上正則で$\\Gamma(1) = 1,\\ \\left.\\frac{d}{ds}\\Gamma(1 - s)\\right|_{s=0} = -\\Gamma'(1) = \\gamma_{\\mathrm{E}}$）、$\\zeta(1 - s)$は(1)へ$w = 1 - s$を代入してローラン展開できる（以下の剰余の暗黙定数はすべて絶対定数）：
   $$
   \\begin{aligned}
   2^s \\pi^{s - 1}
   &= \\pi^{-1} e^{s\\log(2\\pi)} \\\\
   &= \\pi^{-1}\\bigl(1 + s\\log(2\\pi) + O(|s|^2)\\bigr), \\\\
   \\sin\\left(\\frac{\\pi s}{2}\\right)
   &= \\frac{\\pi s}{2}\\bigl(1 + O(|s|^2)\\bigr), \\\\
   \\Gamma(1 - s)
   &= 1 + \\gamma_{\\mathrm{E}} s + O(|s|^2), \\\\
   \\zeta(1 - s)
   &= -\\frac{1}{s} + \\gamma_{\\mathrm{E}} + O(|s|) \\\\
   &= -\\frac{1}{s}\\bigl(1 - \\gamma_{\\mathrm{E}} s + O(|s|^2)\\bigr).
   \\end{aligned}
   $$
   これらを非対称形関数等式へ代入すると、$(1 + \\gamma_{\\mathrm{E}} s)(1 - \\gamma_{\\mathrm{E}} s) = 1 + O(|s|^2)$となって$\\gamma_{\\mathrm{E}}$の$1$次項が相殺し、
   $$
   \\begin{aligned}
   \\zeta(s)
   &= \\pi^{-1}\\bigl(1 + s\\log(2\\pi) + O(|s|^2)\\bigr) \\\\
   &\\quad \\times \\frac{\\pi s}{2}\\bigl(1 + O(|s|^2)\\bigr) \\\\
   &\\quad \\times \\bigl(1 + \\gamma_{\\mathrm{E}} s + O(|s|^2)\\bigr) \\\\
   &\\quad \\times \\left(-\\frac{1}{s}\\right)\\bigl(1 - \\gamma_{\\mathrm{E}} s + O(|s|^2)\\bigr) \\\\
   &= -\\frac{1}{2} - \\frac{1}{2}\\log(2\\pi)\\,s + O(|s|^2).
   \\end{aligned}
   $$
   $\\zeta(s)$は$s = 0$で正則かつ$\\zeta(0) = -\\frac{1}{2}$ゆえ、両辺から$-\\frac{1}{2}$を引いて$s$で割り$s \\to 0$とすれば$\\zeta'(0) = -\\frac{1}{2}\\log(2\\pi)$を得る。

3. $k \\in \\mathbb{N}$を固定する。まず$\\xi(-2k)$の除去可能特異点の極限と自明な零点の微分値公式$\\zeta'(-2k) = \\frac{(-1)^k (2k)!}{2(2\\pi)^{2k}}\\zeta(2k + 1)$を用いると、
   $$
   \\begin{aligned}
   \\xi(-2k)
   &= \\frac{1}{2}(-2k)(-2k - 1)\\pi^k \\\\
   &\\quad \\times \\frac{2(-1)^k}{k!}
   \\cdot \\frac{(-1)^k (2k)!}{2(2\\pi)^{2k}}\\zeta(2k + 1) \\\\
   &= k(2k + 1)\\frac{(2k)!}{(4\\pi)^k k!}\\zeta(2k + 1).
   \\end{aligned}
   $$
   他方、対称形関数等式$\\xi(-2k) = \\xi(2k + 1)$と半整数のガンマ値公式$\\Gamma\\bigl(k + \\frac{1}{2}\\bigr) = \\frac{(2k)!}{4^k k!}\\sqrt{\\pi}$からも
   $$
   \\begin{aligned}
   \\xi(2k + 1)
   &= \\frac{1}{2}(2k + 1)(2k)\\pi^{-k - 1/2} \\\\
   &\\quad \\times \\frac{(2k)!}{4^k k!}\\sqrt{\\pi}\\,\\zeta(2k + 1) \\\\
   &= k(2k + 1)\\frac{(2k)!}{(4\\pi)^k k!}\\zeta(2k + 1)
   \\end{aligned}
   $$
   となり、両者は一致する。$\\zeta(2k + 1) > 1$ゆえこの値はすべての$k \\in \\mathbb{N}$で正である。とくに$k = 1$では$\\zeta'(-2) = \\frac{(-1)\\cdot 2!}{2(2\\pi)^2}\\zeta(3) = -\\frac{\\zeta(3)}{4\\pi^2}$、$\\xi(-2) = 1 \\cdot 3 \\cdot \\frac{2!}{4\\pi \\cdot 1!}\\zeta(3) = \\frac{3}{2\\pi}\\zeta(3)$を得る。$\\blacksquare$
:::

---

<a id="exr-14-3"></a>
### 問題 14.3（証明｜★★★）
完備化関数$\\xi(s) = \\frac{1}{2}s(s - 1)\\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)\\zeta(s)$の零点構造と実軸上の符号を、本章の関数等式・$\\xi(s)$の性質および前章までに本書で証明した定理から完全に証明せよ。

1. 整関数$\\xi(s)$の全零点は集合$S := \\{s \\in \\mathbb{C} : 0 \\le \\operatorname{Re}(s) \\le 1\\} \\setminus \\{0, 1\\}$に含まれ、$S$上では$\\xi(s)$の零点と$\\zeta(s)$の零点が重複度込みで完全に一致する（すなわちすべての$\\rho \\in S$で$\\operatorname{ord}_\\rho(\\xi) = \\operatorname{ord}_\\rho(\\zeta)$）ことを証明せよ。ここで$S$は左右の境界$\\operatorname{Re}(s) = 0, 1$上の非実点も含み、境界上の無零点性は本章では未証明のため用いない。
2. 複素数$\\rho \\in \\mathbb{C}$が$\\xi(s)$の$m$位の零点（$m \\in \\mathbb{N}$）であるならば、$1 - \\rho,\\ \\overline{\\rho},\\ 1 - \\overline{\\rho}$もすべて$\\xi(s)$の$m$位の零点であることを証明せよ（$4$点は互いに重複する場合がある）。
3. すべての実数$x \\in \\mathbb{R}$に対して$\\xi(x) > 0$が成り立つことを証明せよ（とくに実軸上には$\\xi(s)$の零点は$1$つも存在しない）。

::: details ヒント
1. $s = 0, 1$は$\\xi(0) = \\xi(1) = \\frac{1}{2} \\ne 0$、$\\operatorname{Re}(s) > 1$は全因子非零、$\\operatorname{Re}(s) < 0$は$\\xi(s) = \\xi(1 - s)$で$\\operatorname{Re}(1 - s) > 1$へ帰着する。$S$上では前因子$\\frac{1}{2}s(s - 1)\\pi^{-s/2}\\Gamma\\bigl(\\frac{s}{2}\\bigr)$が正則かつ非零である。
2. $\\xi(1 - s) = \\xi(s)$は連鎖律で繰り返し微分する。一方$\\xi(\\overline{s}) = \\overline{\\xi(s)}$は$s \\mapsto \\overline{s}$が複素微分可能でないためそのまま微分せず、差商の極限と$k$に関する数学的帰納法で$\\xi^{(k)}(\\overline{s}) = \\overline{\\xi^{(k)}(s)}$を示し、$0 \\le k \\le m - 1$での消滅と$k = m$での非零性を確かめる。
3. $x > 1$、$x < 0$（関数等式）、$x \\in \\{0, 1\\}$、および$x \\in (0, 1)$の$4$つに分け、$(0, 1)$では実軸上の$\\zeta(x) < 0$を使う。
:::

::: details 解答
1. まず$\\xi(s) \\ne 0$となる範囲を確認する。$s = 0, 1$では$\\xi(0) = \\xi(1) = \\frac{1}{2} \\ne 0$である。$\\operatorname{Re}(s) > 1$では、$s \\ne 0, 1$、$\\pi^{-s/2} \\ne 0$（<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](../chapters/ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (1)）、$\\operatorname{Re}\\bigl(\\frac{s}{2}\\bigr) > \\frac{1}{2} > 0$ゆえ$\\Gamma\\bigl(\\frac{s}{2}\\bigr)$は正則かつ非零、かつオイラー積による無零点性から$\\zeta(s) \\ne 0$である。よって全因子が非零で$\\xi(s) \\ne 0$となる。$\\operatorname{Re}(s) < 0$では$\\operatorname{Re}(1 - s) > 1$ゆえ、対称形関数等式$\\xi(s) = \\xi(1 - s)$より$\\xi(s) \\ne 0$である（負の偶数$s = -2k$も含めて非零）。

   以上により、$\\xi(s)$の全零点は集合$S = \\{s \\in \\mathbb{C} : 0 \\le \\operatorname{Re}(s) \\le 1\\} \\setminus \\{0, 1\\}$に含まれる（$S$は左右の境界$\\operatorname{Re}(s) = 0, 1$上の非実点も含み、境界上の無零点性は本章では未証明である）。任意の$\\rho \\in S$に対し$\\rho \\ne 0, 1$かつ$\\frac{\\rho}{2} \\notin \\mathbb{Z}_{\\le 0}$であるから、前因子
   $$
   \\Phi(s) := \\frac{1}{2}s(s - 1)\\pi^{-s/2}\\Gamma\\left(\\frac{s}{2}\\right)
   $$
   は$\\rho$の十分小さい開近傍$D(\\rho, \\delta)$上で正則かつ非零であり、$\\xi(s) = \\Phi(s)\\zeta(s)$が成り立つ。また$\\zeta(s)$は$\\rho \\ne 1$で正則ゆえ$m := \\operatorname{ord}_\\rho(\\zeta) \\ge 0$（$m = 0$は$\\zeta(\\rho) \\ne 0$に、$m \\in \\mathbb{N}$は$m$位の零点に対応）とおくと、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (1)の局所因数分解$\\zeta(s) = (s - \\rho)^m h(s)$（$h$は$\\rho$の近傍で正則かつ$h(\\rho) \\ne 0$）から
   $$
   \\xi(s) = (s - \\rho)^m\\bigl(\\Phi(s)h(s)\\bigr)
   $$
   を得る。$\\Phi(\\rho)h(\\rho) \\ne 0$と位数の一意性より$\\operatorname{ord}_\\rho(\\xi) = m = \\operatorname{ord}_\\rho(\\zeta)$である（とくに$S$上で$\\xi(\\rho) = 0 \\iff \\zeta(\\rho) = 0$であり、零点と重複度が一致する）。

2. 正則関数$\\xi$が点$a$に$m$位の零点を持つことは、テイラー展開よりすべての$0 \\le k \\le m - 1$で$\\xi^{(k)}(a) = 0$かつ$\\xi^{(m)}(a) \\ne 0$であることと同値である。

   まず関数等式$\\xi(1 - s) = \\xi(s)$を$k$回微分すると、連鎖律からすべての$s \\in \\mathbb{C}$と$k \\in \\mathbb{Z}_{\\ge 0}$で
   $$
   (-1)^k \\xi^{(k)}(1 - s) = \\xi^{(k)}(s).
   $$
   $s = \\rho$を代入すれば$\\xi^{(k)}(1 - \\rho) = (-1)^k \\xi^{(k)}(\\rho)$ゆえ、$0 \\le k \\le m - 1$で$0$、$k = m$で非零となり、$1 - \\rho$は$\\xi$の$m$位の零点である。

   次に共役対称性$\\xi(\\overline{s}) = \\overline{\\xi(s)}$に対し、帰納法で$\\xi^{(k)}(\\overline{s}) = \\overline{\\xi^{(k)}(s)}$（$\\forall k \\in \\mathbb{Z}_{\\ge 0},\\ s \\in \\mathbb{C}$）を示す。$k = 0$は共役対称性そのものである。$k$での成立を仮定すると、$h \\to 0$で
   $$
   \\begin{aligned}
   \\xi^{(k + 1)}(\\overline{s})
   &= \\lim_{h \\to 0}\\frac{\\xi^{(k)}(\\overline{s} + h) - \\xi^{(k)}(\\overline{s})}{h} \\\\
   &= \\lim_{h \\to 0}\\overline{\\left(\\frac{\\xi^{(k)}(s + \\overline{h}) - \\xi^{(k)}(s)}{\\overline{h}}\\right)} \\\\
   &= \\overline{\\xi^{(k + 1)}(s)}.
   \\end{aligned}
   $$
   $s = \\rho$を代入すれば$\\xi^{(k)}(\\overline{\\rho}) = \\overline{\\xi^{(k)}(\\rho)}$ゆえ$\\overline{\\rho}$も$m$位の零点である。最後に$\\overline{\\rho}$へ前半を適用すれば$1 - \\overline{\\rho}$も$m$位の零点となる（なお$\\operatorname{Re}(\\rho) = \\frac{1}{2}$のとき$1 - \\rho = \\overline{\\rho}$となるように、$4$点は互いに重複する場合がある）。

3. 実数$x \\in \\mathbb{R}$を$4$つの範囲に分けて符号を確かめる。

   $x > 1$のときは、$\\frac{1}{2}x(x - 1) > 0$、$\\pi^{-x/2} > 0$、$\\Gamma\\bigl(\\frac{x}{2}\\bigr) > 0$（<!--ref:gamma-function#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](../chapters/ch12-gamma-function-and-reflection.md#thm-12-1)<!--/ref--> (3)）、かつ$\\zeta(x) = \\sum_{n=1}^\\infty n^{-x} > 1 > 0$である。よって以上の積$\\xi(x) > 0$が成り立つ。

   $x < 0$のときは、$1 - x > 1$ゆえ対称形関数等式より$\\xi(x) = \\xi(1 - x) > 0$である。

   $x = 0$または$x = 1$のときは、$\\xi(0) = \\xi(1) = \\frac{1}{2} > 0$である。

   $0 < x < 1$のときは、$\\frac{1}{2}x(x - 1) < 0$、$\\pi^{-x/2} > 0$、$\\frac{x}{2} > 0$ゆえ$\\Gamma\\bigl(\\frac{x}{2}\\bigr) > 0$であり、さらに実軸上の負値性（<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](../chapters/ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (3)および$\\Omega_+$上の接続との一致）より$\\zeta(x) < 0$である。負と負の積は正ゆえ$\\xi(x) > 0$である。

   以上によりすべての実数$x \\in \\mathbb{R}$で$\\xi(x) > 0$が成り立つ。$\\blacksquare$
:::

---

<a id="exr-14-4"></a>
### 問題 14.4（計算・証明｜★★☆）
非対称形関数等式$\\zeta(s) = \\chi_{\\mathrm{FE}}(s)\\zeta(1 - s)$の乗法因子
$$
\\chi_{\\mathrm{FE}}(s) := 2^s \\pi^{s - 1}\\sin\\left(\\frac{\\pi s}{2}\\right)\\Gamma(1 - s)
$$
の代数構造と、臨界線$s = \\frac{1}{2} + it$上での絶対値の挙動を調べよ（後の<!--ch:zeros-->[第17章](../chapters/ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->でハーディの$Z$関数を理解する直接の準備となる）。

1. <!--ref:functional-equation#thm-14-2|定理 {n}.2-->[定理 14.2](../chapters/ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->の対称形関数等式（あるいは相補公式と倍数公式の直接計算）を用いて、$\\mathbb{C}$上の有理型関数の恒等式
   $$
   \\chi_{\\mathrm{FE}}(s) = \\frac{\\pi^{s - 1/2}\\Gamma\\bigl((1 - s)/2\\bigr)}{\\Gamma(s/2)}
   $$
   を確かめ、さらにすべての$s \\in \\mathbb{C} \\setminus \\mathbb{Z}$で$\\chi_{\\mathrm{FE}}(s)\\chi_{\\mathrm{FE}}(1 - s) = 1$が成り立つことを証明せよ。
2. 除去可能特異点（正の偶数$s = 2, 4, \\dots$）を補完した有理型関数として、真の極集合$\\{1, 3, 5, \\dots\\}$を除くすべての$s \\in \\mathbb{C} \\setminus \\{2k + 1 : k \\in \\mathbb{Z}_{\\ge 0}\\}$に対して複素共役対称性$\\chi_{\\mathrm{FE}}(\\overline{s}) = \\overline{\\chi_{\\mathrm{FE}}(s)}$が成り立つことを示し、臨界線上の任意の点$s = \\frac{1}{2} + it$（$t \\in \\mathbb{R}$）に対して
   $$
   \\begin{aligned}
   \\left|\\chi_{\\mathrm{FE}}\\left(\\frac{1}{2} + it\\right)\\right| &= 1, \\\\
   \\left|\\zeta\\left(\\frac{1}{2} + it\\right)\\right| &= \\left|\\zeta\\left(\\frac{1}{2} - it\\right)\\right|
   \\end{aligned}
   $$
   が成り立つことを証明せよ。

::: details ヒント
1. <!--ref:functional-equation#thm-14-2|定理 {n}.2-->[定理 14.2](../chapters/ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref--> (1)の証明冒頭にある式変形そのものである。$\\chi_{\\mathrm{FE}}(s)\\chi_{\\mathrm{FE}}(1 - s)$では$s$と$1 - s$を入れ替えた比の積で分母・分子がそのまま約分される。
2. $s = \\frac{1}{2} + it$では$1 - s = \\frac{1}{2} - it = \\overline{s}$ゆえ、$\\chi_{\\mathrm{FE}}(1 - s) = \\chi_{\\mathrm{FE}}(\\overline{s}) = \\overline{\\chi_{\\mathrm{FE}}(s)}$となり、(1)の$\\chi_{\\mathrm{FE}}(s)\\chi_{\\mathrm{FE}}(1 - s) = 1$が$|\\chi_{\\mathrm{FE}}(s)|^2 = 1$に化ける！
:::

::: details 解答
1. $s \\in \\mathbb{C} \\setminus \\mathbb{Z}$に対し、<!--ref:functional-equation#thm-14-2|定理 {n}.2-->[定理 14.2](../chapters/ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref--> (1)の証明のとおりルジャンドルの倍数公式$\\Gamma\\bigl(\\frac{1 - s}{2}\\bigr)\\Gamma\\bigl(1 - \\frac{s}{2}\\bigr) = 2^s\\sqrt{\\pi}\\,\\Gamma(1 - s)$と相補公式$\\sin\\bigl(\\frac{\\pi s}{2}\\bigr)\\Gamma\\bigl(1 - \\frac{s}{2}\\bigr) = \\frac{\\pi}{\\Gamma(s/2)}$を用いると、
   $$
   \\begin{aligned}
   \\chi_{\\mathrm{FE}}(s)
   &= \\pi^{s - 1}\\cdot \\frac{1}{\\sqrt{\\pi}}\\,\\Gamma\\left(\\frac{1 - s}{2}\\right)\\sin\\left(\\frac{\\pi s}{2}\\right)\\Gamma\\left(1 - \\frac{s}{2}\\right) \\\\
   &= \\frac{\\pi^{s - 1/2}\\Gamma\\bigl((1 - s)/2\\bigr)}{\\Gamma(s/2)}.
   \\end{aligned}
   $$
   両辺は$\\mathbb{C}$上の有理型関数で$\\mathbb{C} \\setminus \\mathbb{Z}$上一致するため有理型関数として等しい。ここで$s \\in \\mathbb{C} \\setminus \\mathbb{Z}$に対しては$1 - s \\in \\mathbb{C} \\setminus \\mathbb{Z}$かつ分母・分子の$\\Gamma$値もすべて非零の有限値ゆえ、上の比の$s$と$1 - s$を掛け合わせると$\\pi^{(s - 1/2) + (1 - s - 1/2)} = \\pi^0 = 1$、$\\Gamma$因子も分子・分母が斜めに約分されて
   $$
   \\chi_{\\mathrm{FE}}(s)\\chi_{\\mathrm{FE}}(1 - s)
   = \\frac{\\pi^{s - 1/2}\\Gamma\\bigl((1 - s)/2\\bigr)}{\\Gamma(s/2)}
   \\cdot \\frac{\\pi^{1/2 - s}\\Gamma(s/2)}{\\Gamma\\bigl((1 - s)/2\\bigr)}
   = 1
   $$
   を得る（直接$2^s\\pi^{s-1}\\sin\\bigl(\\frac{\\pi s}{2}\\bigr)\\Gamma(1 - s) \\cdot 2^{1-s}\\pi^{-s}\\cos\\bigl(\\frac{\\pi s}{2}\\bigr)\\Gamma(s) = \\frac{2}{\\pi}\\frac{\\sin(\\pi s)}{2}\\cdot\\frac{\\pi}{\\sin(\\pi s)} = 1$と計算しても同様に確かめられる）。

2. (1)の有理型表示$\\chi_{\\mathrm{FE}}(s) = \\frac{\\pi^{s - 1/2}\\Gamma\\bigl((1 - s)/2\\bigr)}{\\Gamma(s/2)}$において、$1/\\Gamma(s/2)$は整関数（<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](../chapters/ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->）であり、分子$\\Gamma\\bigl(\\frac{1 - s}{2}\\bigr)$の極は$s \\in P := \\{2k + 1 : k \\in \\mathbb{Z}_{\\ge 0}\\} = \\{1, 3, 5, \\dots\\}$に限る（元の定義式で正の偶数$s = 2, 4, \\dots$に現れる見かけの特異点は$\\sin\\bigl(\\frac{\\pi s}{2}\\bigr)$の零点と$\\Gamma(1 - s)$の極が相殺する除去可能特異点である）。$\\overline{\\pi^{s - 1/2}} = \\pi^{\\overline{s} - 1/2}$および$\\overline{\\Gamma(w)} = \\Gamma(\\overline{w})$より、まず非整数$s \\in \\mathbb{C} \\setminus \\mathbb{Z}$で$\\chi_{\\mathrm{FE}}(\\overline{s}) = \\overline{\\chi_{\\mathrm{FE}}(s)}$が成り立ち、上の比の表示（または連続性による補完）から真の極集合$P$を除くすべての$s \\in \\mathbb{C} \\setminus P$で$\\chi_{\\mathrm{FE}}(\\overline{s}) = \\overline{\\chi_{\\mathrm{FE}}(s)}$が成り立つ。

   いま任意の$t \\in \\mathbb{R}$に対して$s := \\frac{1}{2} + it \\notin \\mathbb{Z}$をとると、$1 - s = \\frac{1}{2} - it = \\overline{s}$である。したがって(1)の恒等式と共役対称性より
   $$
   \\begin{aligned}
   1
   &= \\chi_{\\mathrm{FE}}(s)\\chi_{\\mathrm{FE}}(1 - s) \\\\
   &= \\chi_{\\mathrm{FE}}(s)\\chi_{\\mathrm{FE}}(\\overline{s}) \\\\
   &= \\chi_{\\mathrm{FE}}(s)\\overline{\\chi_{\\mathrm{FE}}(s)} \\\\
   &= \\left|\\chi_{\\mathrm{FE}}\\left(\\frac{1}{2} + it\\right)\\right|^2.
   \\end{aligned}
   $$
   絶対値は非負ゆえ$\\bigl|\\chi_{\\mathrm{FE}}\\bigl(\\frac{1}{2} + it\\bigr)\\bigr| = 1$を得る。ゆえに$\\zeta(s) = \\chi_{\\mathrm{FE}}(s)\\zeta(1 - s)$の絶対値をとれば
   $$
   \\begin{aligned}
   \\left|\\zeta\\left(\\frac{1}{2} + it\\right)\\right|
   &= \\left|\\chi_{\\mathrm{FE}}\\left(\\frac{1}{2} + it\\right)\\right|\\cdot\\left|\\zeta\\left(\\frac{1}{2} - it\\right)\\right| \\\\
   &= \\left|\\zeta\\left(\\frac{1}{2} - it\\right)\\right|
   \\end{aligned}
   $$
   を得る（もちろん$\\zeta(\\overline{s}) = \\overline{\\zeta(s)}$からも同じ等式が直ちに従う）。$\\blacksquare$
:::
`,s={"fig-14-01":$};export{s as figures,t as rawExerciseMarkdown,r as rawMarkdown};
