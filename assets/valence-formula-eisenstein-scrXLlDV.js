const $=`# 第<!--chnum:valence-formula-eisenstein-->60<!--/chnum-->章 零点の位数公式とアイゼンシュタイン級数——空間の有限次元性と$E_8$の点数公式

<!--ch:modular-forms-theta-->[第59章](./ch59-lattice-theta-and-modular-forms.md)<!--/ch-->では、$8$次元の偶自己双対格子$E_8$のテータ級数$\\theta_{E_8}(\\tau)$が重さ$4$のモジュラー形式空間$M_4(\\mathrm{SL}_2(\\mathbb{Z}))$に属すること（<!--ref:modular-forms-theta#thm-59-2|定理 {n}.2-->[定理 59.2](./ch59-lattice-theta-and-modular-forms.md#thm-59-2)<!--/ref-->）と、楕円点$\\rho = e(1/3)$での変換則から$\\theta_{E_8}(\\rho) = 0$が強制されることを確かめた。しかし、$\\theta_{E_8}(\\tau) = 1 + 240u + 2160u^2 + \\cdots$と同じ定数項$1$をもつ重さ$4$のモジュラー形式が他にも存在しないのかは、変換則と固定点の評価だけではまだ決められない。

もし基本領域$\\mathcal{F}$の境界を一周して零点の総数を数え上げ、重さ$k$の空間の自由度そのものを有限次元に縛り切れれば何が起こるだろうか。とくに$\\dim_{\\mathbb{C}} M_4(\\mathrm{SL}_2(\\mathbb{Z})) = 1$が従えば、格子とは独立に定義した定数項$1$の重さ$4$モジュラー形式（アイゼンシュタイン級数$E_4$）と$\\theta_{E_8}$が恒等的に一致し、$n = 1$の$240$本や$n = 2$の$2160$本だけでなくすべての$n \\in \\mathbb{N}$に対する殻の点数$r_{E_8}(n) = 240\\sigma_3(n)$が同時に決定される。

本章では<!--ref:valence-formula-eisenstein#sec-60-1|§{n}.1-->[§60.1](#sec-60-1)<!--/ref-->〜<!--ref:valence-formula-eisenstein#sec-60-2|§{n}.2-->[§60.2](#sec-60-2)<!--/ref-->で境界上の小円弧が切り取る角度の割合から**零点の位数公式**と空間$M_k$・$S_k$の有限次元性を証明し、<!--ref:valence-formula-eisenstein#sec-60-3|§{n}.3-->[§60.3](#sec-60-3)<!--/ref-->でアイゼンシュタイン級数を構成して$E_8$格子の全殻点数公式を導く。さらに重さ$12$では定数項$0$の**尖点形式**$\\Delta \\in S_{12}$が現れて定数項だけでは形式が決まらなくなることを確認し、一般のフーリエ係数を取り出す次章<!--ch:lattice-theta-poincare-->[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->の問いへとつなぐ。

---

<a id="sec-60-1"></a>
## §60.1 尖点と楕円点における零点の位数と小円弧積分

::: prereq
### 複素線積分とML評価 | <!--ref:cauchy-integral#def-7-1|第{n}章 §{n}.1 定義 {n}.1-->[第7章 §7.1 定義 7.1](./ch07-cauchy-integral-and-analyticity.md#def-7-1)<!--/ref-->・<!--ref:cauchy-integral#lem-7-1|補題 {n}.1-->[補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->
区分的$C^1$級曲線に沿う複素線積分、逆向き曲線の符号反転、および弧長によるML評価。

### 零点の位数と対数微分の留数 | <!--ref:argument-products#def-10-1|第{n}章 §{n}.1 定義 {n}.1-->[第10章 §10.1 定義 10.1](./ch10-argument-principle-and-rouche.md#def-10-1)<!--/ref-->・<!--ref:argument-products#lem-10-1|補題 {n}.1-->[補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->
恒等的に零でない正則関数の局所因数分解、コンパクト集合上の零点の有限性、および$\\operatorname{Res}_{z = a}(f'/f) = \\operatorname{ord}_a(f)$。

### 基本領域・境界の貼り合わせとモジュラー形式 | <!--ref:modular-forms-theta#thm-59-1|第{n}章 §{n}.1 定理 {n}.1-->[第59章 §59.1 定理 59.1](./ch59-lattice-theta-and-modular-forms.md#thm-59-1)<!--/ref-->・<!--ref:modular-forms-theta#def-59-2|§{n}.2 定義 {n}.2-->[§59.2 定義 59.2](./ch59-lattice-theta-and-modular-forms.md#def-59-2)<!--/ref-->
$\\mathcal{F}$による被覆と境界同値分類、および空間$M_k$・$S_k$の定義。
:::

<!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->（偏角の原理）を基本領域$\\mathcal{F}$に適用したいが、そのままでは$2$つの障害がある。第$1$に$\\mathcal{F}$は上方（$\\operatorname{Im}(\\tau) \\to +\\infty$）へ非有界に伸びていること、第$2$に前章末尾で見た$\\theta_{E_8}(\\rho) = 0$のように零点が楕円点$i$や両端の角$\\rho, \\rho + 1$を含む境界$\\partial\\mathcal{F}$上に乗りうることである。そこでまず、恒等的に零でないモジュラー形式$f \\in M_k$（$f \\not\\equiv 0$）に対して$\\mathbb{H}$内の各点における位数$\\operatorname{ord}_{\\tau_0}(f)$（<!--ref:argument-products#def-10-1|第{n}章 定義 {n}.1-->[第10章 定義 10.1](./ch10-argument-principle-and-rouche.md#def-10-1)<!--/ref-->(2)）と無限遠点の位数を定める<!--mn:mn-60-1-->。これにより、十分高い水平線より上では零点がなくなることを示して$\\mathcal{F}$を有界に切り取れる。

::: margin mn-60-1 | 無限遠点の局所座標 | 無限遠点の位数を定める
写像$u = e(\\tau)$は幅$1$の半開帯$\\{\\tau \\in \\mathbb{H} : -\\frac{1}{2} \\le \\operatorname{Re}(\\tau) < \\frac{1}{2}\\}$を穿孔開円板$D^*(0, 1)$へ全単射で写し、無限遠点$\\infty$に$u = 0$を補います。よって無限遠点での零点位数は$\\widetilde{f}(u)$の$u = 0$における零点位数として定めます。
:::

<a id="lem-60-1"></a>
> **補題 60.1（零点位数の軌道不変性と上方無零点性・零点軌道の有限性）**
> 整数$k \\in \\mathbb{Z}$と$0 \\ne f \\in M_k$（$f(\\tau) = \\widetilde{f}(u) = \\sum_{n=0}^\\infty a_n u^n$）をとる。このとき$\\widetilde{f} \\not\\equiv 0$であり、**無限遠点における零点の位数**を
>
> $$
> \\operatorname{ord}_\\infty(f) := \\operatorname{ord}_0(\\widetilde{f}) = \\min\\{n \\in \\mathbb{Z}_{\\ge 0} : a_n \\ne 0\\} \\in \\mathbb{Z}_{\\ge 0}
> $$
>
> と定める。さらに次が成り立つ：
>
> 1. **軌道不変性**：すべての$\\tau_0 \\in \\mathbb{H}$と$\\gamma \\in \\mathrm{SL}_2(\\mathbb{Z})$に対して、$\\operatorname{ord}_{\\gamma\\tau_0}(f) = \\operatorname{ord}_{\\tau_0}(f)$（とくに$\\operatorname{ord}_{\\rho + 1}(f) = \\operatorname{ord}_\\rho(f)$）。
> 2. **上方無零点性と有限性**：ある実数$Y_0 > 1$が存在して$\\operatorname{Im}(\\tau) \\ge Y_0$上で$f(\\tau) \\ne 0$となり、$\\mathcal{F}_{Y_0} := \\{\\tau \\in \\mathcal{F} : \\operatorname{Im}(\\tau) \\le Y_0\\}$内の$f$の零点は有限個（よって$\\mathrm{SL}_2(\\mathbb{Z}) \\backslash \\mathbb{H}$内の零点軌道も有限個）である。

**証明.** $f \\not\\equiv 0$ゆえ$\\widetilde{f} \\not\\equiv 0$であり$\\operatorname{ord}_\\infty(f)$は良定義である。

**(1)** $\\tau_0 \\in \\mathbb{H}$と$\\gamma = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\mathrm{SL}_2(\\mathbb{Z})$に対し$m := \\operatorname{ord}_{\\gamma\\tau_0}(f)$とおく。<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)より開円板$D(\\gamma\\tau_0, r_1) \\subset \\mathbb{H}$上で$f(w) = (w - \\gamma\\tau_0)^m h(w)$（$h$は正則かつ$h(\\gamma\\tau_0) \\ne 0$）と書ける。十分小さい$r_2 > 0$の$D(\\tau_0, r_2) \\subset \\mathbb{H}$上では$\\gamma\\tau \\in D(\\gamma\\tau_0, r_1)$かつ$c\\tau + d \\ne 0$であり、

$$
\\gamma\\tau - \\gamma\\tau_0 = \\frac{\\tau - \\tau_0}{(c\\tau + d)(c\\tau_0 + d)}
$$

を$f(\\tau) = (c\\tau + d)^{-k} f(\\gamma\\tau)$へ代入すれば

$$
\\begin{aligned}
f(\\tau) &= (\\tau - \\tau_0)^m H(\\tau), \\\\
H(\\tau) &:= \\frac{h(\\gamma\\tau)}{(c\\tau + d)^{k + m}(c\\tau_0 + d)^m}
\\end{aligned}
$$

となる。$H$は$D(\\tau_0, r_2)$上正則かつ$H(\\tau_0) = \\frac{h(\\gamma\\tau_0)}{(c\\tau_0 + d)^{k + 2m}} \\ne 0$ゆえ$\\operatorname{ord}_{\\tau_0}(f) = m$が従う。

**(2)** $m_\\infty := \\operatorname{ord}_\\infty(f)$に対し$D(0, 1)$上で$\\widetilde{f}(u) = u^{m_\\infty} g(u)$（$g$は正則かつ$g(0) \\ne 0$）と書ける。ある$\\delta_0 \\in (0, e^{-2\\pi})$に対し$\\lvert u\\rvert \\le \\delta_0$で$g(u) \\ne 0$となるから、$Y_0 := -\\frac{\\log\\delta_0}{2\\pi} > 1$とおけば$\\operatorname{Im}(\\tau) \\ge Y_0$で$f(\\tau) \\ne 0$である。さらに$\\mathcal{F}_{Y_0}$は$\\mathbb{H}$のコンパクト部分集合ゆえ、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)より$\\mathcal{F}_{Y_0}$内の零点は有限個である。任意の零点軌道は<!--ref:modular-forms-theta#thm-59-1|第{n}章 定理 {n}.1-->[第59章 定理 59.1](./ch59-lattice-theta-and-modular-forms.md#thm-59-1)<!--/ref-->(1)により$\\mathcal{F}$と交わり、本補題(1)の軌道不変性と上方無零点性からその代表元は$\\mathcal{F}_{Y_0}$内の零点になるため、零点軌道も有限個である。$\\blacksquare$

続いて第$2$の障害、すなわち境界$\\partial\\mathcal{F}$上の点を小円板でくりぬいて迂回する際の極限公式と、$T, S$による境界の切り口の対応を準備する。<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->より、位数$m$の零点$z_0$の近傍で$f'/f$は$\\frac{m}{z - z_0} + \\psi(z)$（$\\psi$は正則）と書ける。反時計回りの全周（角度$2\\pi$）なら<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->により$\\frac{1}{2\\pi i}\\int \\frac{m}{z - z_0}\\,dz = m$を返すが、境界上の点$z_0$を領域の内側から**時計回り**に迂回する小円弧は、半径$\\varepsilon \\to 0+$における角度幅の極限が$\\Delta\\theta$のとき全周の割合$-\\frac{\\Delta\\theta}{2\\pi}$に対応する。たとえば垂直辺の内点（半円迂回）や単位円弧上の点$i$では小円弧の角度幅の極限が$\\Delta\\theta = \\pi$となって全周の半分$-\\frac{1}{2}m$を、両端の角$\\rho$や$\\rho + 1$では角度幅の極限が$\\Delta\\theta = \\frac{\\pi}{3}$となって全周の$\\frac{1}{6}$にあたる$-\\frac{1}{6}m$を切り出すことになる。これを厳密な誤差評価とともに定式化しよう。

<a id="lem-60-2"></a>
> **補題 60.2（時計回り小円弧極限と境界の切り口）**
> 1. **閉円板条件のもとでの時計回り小円弧極限**：$z_0 \\in \\mathbb{C}$と$R > 0$に対し、$g$が$D^*(z_0, R)$上で$g(z) = \\frac{c_{-1}}{z - z_0} + \\psi(z)$（$c_{-1} \\in \\mathbb{C}$、$\\psi$は$D(z_0, R)$上正則）と表されるとする。$\\overline{D(z_0, r_0)} \\subset D(z_0, R)$なる$r_0 \\in (0, R)$を固定し、各$\\varepsilon \\in (0, r_0]$に対し$0 \\le \\beta_\\varepsilon - \\alpha_\\varepsilon \\le 2\\pi$かつ$\\lim_{\\varepsilon \\to 0+}(\\beta_\\varepsilon - \\alpha_\\varepsilon) = \\Delta\\theta$なる実数$\\alpha_\\varepsilon, \\beta_\\varepsilon$をとる。時計回りの円弧$\\gamma_\\varepsilon^-(t) := z_0 + \\varepsilon e^{i(\\beta_\\varepsilon - t(\\beta_\\varepsilon - \\alpha_\\varepsilon))}$（$t \\in [0, 1]$）に沿う積分は次を満たす：
>
>    $$
>    \\lim_{\\varepsilon \\to 0+} \\frac{1}{2\\pi i}\\int_{\\gamma_\\varepsilon^-} g(z)\\,dz = -\\frac{\\Delta\\theta}{2\\pi}\\,c_{-1}.
>    $$
>
> 2. **単位円上の弦角関係と切り口の一致**：単位円周上の$2$点$e^{i\\phi}, e^{i\\phi_0}$（$\\lvert\\phi - \\phi_0\\rvert \\le \\pi$）と$0 < \\varepsilon < 1$に対し、$\\delta(\\varepsilon) := 2\\arcsin(\\varepsilon/2)$とおけば
>
>    $$
>    \\bigl\\lvert e^{i\\phi} - e^{i\\phi_0}\\bigr\\rvert \\le \\varepsilon \\quad \\Longleftrightarrow \\quad \\lvert\\phi - \\phi_0\\rvert \\le \\delta(\\varepsilon)
>    $$
>
>    が成り立つ（開円板の不等号$<$でも同値）。さらに切断高さ$Y > 1$に対し、$\\partial\\mathcal{F}_Y$上の有限集合$B_0$が左右開縦辺の対（$-\\frac{1}{2} + iy_m,\\ \\frac{1}{2} + iy_m$）、左右開半弧の対（$e^{i\\phi_j},\\ e^{i(\\pi - \\phi_j)}$）、および$\\{i, \\rho, \\rho + 1\\}$からなるとする。$B_0$の有限性により、$\\varepsilon_0 \\in (0, \\frac{1}{2})$を$B_0$の相異なる中心間の距離の半分より小さく、かつ各$z \\in B_0$について上辺（$\\operatorname{Im}(\\tau) = Y$）および$z$を通らない$\\partial\\mathcal{F}$の辺（$L_-, L_+, C_-, C_+$のうち$z$を含まないもの）にも届かないように選ぶと、閉円板$\\overline{D(z, \\varepsilon_0)}$（$z \\in B_0$）は互いに素となる。このとき任意の$\\varepsilon \\in (0, \\varepsilon_0]$について、$\\partial\\mathcal{F}_Y$から開円板$\\bigcup_{z \\in B_0} D(z, \\varepsilon)$を除き切り口の端点を残した境界片は$T(L_{-,\\varepsilon}) = -L_{+,\\varepsilon}$および$S(C_{-,\\varepsilon}) = -C_{+,\\varepsilon}$を満たす。

**証明.** **(1)** $\\gamma_\\varepsilon^-$は$\\overline{D(z_0, r_0)}$内にあり、$M := \\max_{z \\in \\overline{D(z_0, r_0)}}\\lvert\\psi(z)\\rvert < \\infty$とおく。$\\int_{\\gamma_\\varepsilon^-}\\frac{dz}{z - z_0} = -i(\\beta_\\varepsilon - \\alpha_\\varepsilon)$かつ弧長$L(\\gamma_\\varepsilon^-) \\le 2\\pi\\varepsilon$ゆえ、<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->(4)より

$$
\\left\\lvert \\frac{1}{2\\pi i}\\int_{\\gamma_\\varepsilon^-} g(z)\\,dz + \\frac{\\beta_\\varepsilon - \\alpha_\\varepsilon}{2\\pi}\\,c_{-1}\\right\\rvert
= \\frac{1}{2\\pi}\\left\\lvert \\int_{\\gamma_\\varepsilon^-} \\psi(z)\\,dz\\right\\rvert \\le \\varepsilon M
$$

となる。$\\varepsilon \\to 0+$とすれば極限公式を得る。

**(2)** $\\lvert e^{i\\phi} - e^{i\\phi_0}\\rvert = 2\\bigl\\lvert\\sin\\frac{\\phi - \\phi_0}{2}\\bigr\\rvert$と$[0, \\frac{\\pi}{2}]$上での$\\sin$の狭義単調増加性より前半が従う。$T(\\tau) = \\tau + 1$はユークリッド距離を保つため左右縦辺から開円板を切り取った切り口を対応させ、$T(L_{-,\\varepsilon}) = -L_{+,\\varepsilon}$を与える。

一方、$S$は中心$z$の開円板全体を$Sz$中心の同半径円板に写すわけではないが、単位円周上の$2$点$z_1, z_2$に対しては$S(z_k) = -\\overline{z_k}$ゆえ距離$\\lvert S z_1 - S z_2\\rvert = \\lvert z_1 - z_2\\rvert$を保つ。したがって$S$は各開円板と単位円周との交わり（切り取った開円弧）どうしを対応させ、$\\varepsilon_0$の分離条件のもとで切り口の端点を残した$C_{-,\\varepsilon}, C_{+,\\varepsilon}$について$S(C_{-,\\varepsilon}) = -C_{+,\\varepsilon}$が成り立つ。$\\blacksquare$

各$z_0 \\in B_0$を$\\mathcal{F}$内部側から時計回りに迂回する小円弧の角度幅$\\beta_\\varepsilon - \\alpha_\\varepsilon$を計算しておく（$\\delta := \\delta(\\varepsilon) = 2\\arcsin(\\varepsilon/2)$）：
- **垂直辺上の点$z_0 = \\pm\\frac{1}{2} + iy_m$**（$\\frac{\\sqrt{3}}{2} < y_m < Y$）：垂直辺の切り口$z_0 \\pm i\\varepsilon$を結ぶ半円弧であり$\\beta_\\varepsilon - \\alpha_\\varepsilon = \\pi$。
- **単位円弧上の点$z_0 = e^{i\\phi_0}$**（$\\frac{\\pi}{3} < \\phi_0 < \\frac{2\\pi}{3}$、$i$を含む）：円弧上の$2$交点は$e^{i(\\phi_0 \\pm \\delta)}$であり、$e^{i(\\phi_0 \\pm \\delta)} - e^{i\\phi_0} = \\varepsilon e^{i(\\phi_0 \\pm (\\pi/2 + \\delta/2))}$ゆえ、左交点から$\\mathcal{F}$内部を通って右交点へ時計回りに回る角度幅は$\\bigl(\\phi_0 + \\frac{\\pi}{2} + \\frac{\\delta}{2}\\bigr) - \\bigl(\\phi_0 - \\frac{\\pi}{2} - \\frac{\\delta}{2}\\bigr) = \\pi + \\delta(\\varepsilon) \\to \\pi$。
- **端点$\\rho = e^{2\\pi i/3}$と$\\rho + 1 = e^{\\pi i/3}$**：$\\rho$では左縦辺交点$\\rho + \\varepsilon e^{i\\pi/2}$から円弧交点$e^{i(2\\pi/3 - \\delta)} = \\rho + \\varepsilon e^{i(\\pi/6 - \\delta/2)}$へ回るため角度幅は$\\frac{\\pi}{2} - \\bigl(\\frac{\\pi}{6} - \\frac{\\delta}{2}\\bigr) = \\frac{\\pi}{3} + \\frac{\\delta(\\varepsilon)}{2} \\to \\frac{\\pi}{3}$であり、$\\rho + 1$でも円弧交点$\\rho + 1 + \\varepsilon e^{i(5\\pi/6 + \\delta/2)}$から右縦辺交点$\\rho + 1 + \\varepsilon e^{i\\pi/2}$へ回り同じく$\\frac{\\pi}{3} + \\frac{\\delta(\\varepsilon)}{2} \\to \\frac{\\pi}{3}$となる。

---

<a id="sec-60-2"></a>
## §60.2 零点公式と有限次元性

::: prereq
### 巻き数と偏角の原理 | <!--ref:residues#prop-9-2|第{n}章 §{n}.3 命題 {n}.2-->[第9章 §9.3 命題 9.2](./ch09-laurent-series-and-residues.md#prop-9-2)<!--/ref-->・<!--ref:argument-products#thm-10-1|第{n}章 §{n}.2 定理 {n}.1-->[第10章 §10.2 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->
半直線の横断符号による巻き数$\\operatorname{Ind}(\\gamma, a)$の計算、および$f'/f$の周回積分による内部零点計数。

### 基本領域の境界同値関係 | <!--ref:modular-forms-theta#thm-59-1|第{n}章 §{n}.1 定理 {n}.1-->[第59章 §59.1 定理 59.1](./ch59-lattice-theta-and-modular-forms.md#thm-59-1)<!--/ref-->
$T$による左右縦辺の対と$S$による左右単位円半弧の逆向き対。

### モジュラー形式と$\\theta_{E_8} \\in M_4$ | <!--ref:modular-forms-theta#def-59-2|第{n}章 §{n}.2 定義 {n}.2-->[第59章 §59.2 定義 59.2](./ch59-lattice-theta-and-modular-forms.md#def-59-2)<!--/ref-->・<!--ref:modular-forms-theta#thm-59-2|定理 {n}.2-->[定理 59.2](./ch59-lattice-theta-and-modular-forms.md#thm-59-2)<!--/ref-->
空間$M_k,\\ S_k$の定義と$\\theta_{E_8} \\in M_4$。

### 安定化群・零点位数の不変性と小円弧極限 | <!--ref:modular-forms-theta#prop-59-1|第{n}章 §{n}.3 命題 {n}.1-->[第59章 §59.3 命題 59.1](./ch59-lattice-theta-and-modular-forms.md#prop-59-1)<!--/ref-->・<!--ref:valence-formula-eisenstein#lem-60-1|補題 {n}.1-->[補題 60.1](#lem-60-1)<!--/ref-->・<!--ref:valence-formula-eisenstein#lem-60-2|補題 {n}.2-->[補題 60.2](#lem-60-2)<!--/ref-->
楕円点軌道$[i], [\\rho]$、零点位数の軌道不変性と有限性、および時計回り小円弧極限。
:::

<!--ref:modular-forms-theta#fig-59-01|第{n}章 静止図 {n}.1-->[第59章 静止図 59.1](./ch59-lattice-theta-and-modular-forms.md#fig-59-01)<!--/ref-->で見た境界の対応と<!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->（偏角の原理）を結びつけ、重さ$k$の非零モジュラー形式に対する零点の位数公式（ザギエ[\`[ZagMF]\`](../references/bibliography.md#bib-zagmf) Proposition 2, p. 9 に対応する定理）を証明しよう。

<a id="thm-60-1"></a>
> **定理 60.1（モジュラー形式の零点の位数公式）**
> 整数$k \\in \\mathbb{Z}$と恒等的に零でないモジュラー形式$f \\in M_k$に対して、次が成り立つ：
>
> $$
> \\operatorname{ord}_\\infty(f) + \\frac{1}{2}\\operatorname{ord}_i(f) + \\frac{1}{3}\\operatorname{ord}_\\rho(f) + \\sum_{[\\tau]}^{\\prime} \\operatorname{ord}_\\tau(f) = \\frac{k}{12}. \\tag{60.1}
> $$
>
> ここで$\\sum^{\\prime}$は楕円点軌道$[i], [\\rho]$を除く$\\mathrm{SL}_2(\\mathbb{Z}) \\backslash \\mathbb{H}$の各軌道$[\\tau]$から代表元$\\tau$を$1$つずつ選んでとる和（有限個を除き$0$）である。位数$e_\\tau = \\#\\overline{\\Gamma}_\\tau$を用いれば、式$(60.1)$は$\\operatorname{ord}_\\infty(f) + \\sum_{[\\tau] \\in \\mathrm{SL}_2(\\mathbb{Z}) \\backslash \\mathbb{H}} \\frac{\\operatorname{ord}_\\tau(f)}{e_\\tau} = \\frac{k}{12}$とも表される。

**証明.** **ステップ1（切断高さ$Y$とくりぬき周回路$\\Gamma_{Y, \\varepsilon}$）.** <!--ref:valence-formula-eisenstein#lem-60-1|補題 {n}.1-->[補題 60.1](#lem-60-1)<!--/ref-->(2)の$Y := Y_0 > 1$を固定すると、$\\operatorname{Im}(\\tau) \\ge Y$上で$f(\\tau) \\ne 0$（よって$0 < \\lvert u\\rvert \\le e^{-2\\pi Y}$で$\\widetilde{f}(u) \\ne 0$）である。有界凸開長方形$\\Omega := \\{\\tau = x + iy : -1 < x < 1,\\ \\frac{1}{2} < y < Y + 1\\}$は$\\overline{\\Omega} \\subset \\mathbb{H}$なる単連結領域であり、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)より零点集合$Z_f \\cap \\Omega$は有限である。

補題 60.1(1)より$i$を除く$\\partial\\mathcal{F}$上の零点は対をなす。端点を含めない開縦辺上の零点$-\\frac{1}{2} + iy_m,\\ \\frac{1}{2} + iy_m$（$\\frac{\\sqrt{3}}{2} < y_m < Y,\\ 1 \\le m \\le r$）と開半弧上の零点$e^{i\\phi_j},\\ e^{i(\\pi - \\phi_j)}$（$\\frac{\\pi}{2} < \\phi_j < \\frac{2\\pi}{3},\\ 1 \\le j \\le s$）のすべてに、零点かどうかによらず$\\{i, \\rho, \\rho + 1\\}$を加えた有限集合を$B_0 \\subset \\partial\\mathcal{F}_Y$とおく。

補題 60.2(2)の$\\varepsilon_0 \\in (0, \\frac{1}{2})$をとり、さらに有限性から次を満たす半径$r_0 \\in (0, \\min(\\varepsilon_0, \\frac{1}{4}))$を小さく選ぶ：すべての$z \\in B_0$で$\\overline{D(z, r_0)} \\subset \\Omega$は$(Z_f \\cap \\Omega) \\setminus B_0$と交わらず、さらに有限集合$Z_f \\cap \\mathcal{F}^\\circ$のすべての内点零点$a = x_a + iy_a$について$\\frac{1}{2} - \\lvert x_a\\rvert > r_0$かつ$\\lvert a\\rvert - 1 > r_0$が成り立つようにする。

各$\\varepsilon \\in (0, r_0]$に対し、$\\mathcal{F}_Y \\setminus \\bigcup_{z \\in B_0} D(z, \\varepsilon)$の正の向き（反時計回り）の境界閉曲線$\\Gamma_{Y, \\varepsilon}$を、上端水平辺$H_Y$（$t \\mapsto -t + iY,\\ t \\in [-\\frac{1}{2}, \\frac{1}{2}]$）の右端$\\frac{1}{2} + iY$（$t = -\\frac{1}{2}$）を始点かつ終点としてとる。$\\Gamma_{Y, \\varepsilon}$は$H_Y$、残存縦辺$L_{-,\\varepsilon}, L_{+,\\varepsilon}$、残存円弧$C_{-,\\varepsilon}, C_{+,\\varepsilon}$、および$B_0$の各点$z$を$\\mathcal{F}$内部側から時計回りに迂回する小円弧$\\gamma_{z, \\varepsilon}^-$からなる。

各内点零点$a = x_a + iy_a \\in Z_f \\cap \\mathcal{F}^\\circ$から上向き開半直線$R_{a, \\pi/2} = \\{x_a + it : t > y_a\\}$を引く。$R_{a, \\pi/2}$上の任意の点$w = x_a + it$は縦辺上の中心$z$との距離が実部差より$\\lvert w - z\\rvert \\ge \\frac{1}{2} - \\lvert x_a\\rvert > r_0$、底弧上の中心$z$（$\\lvert z\\rvert = 1$）との距離が$\\lvert w\\rvert > \\lvert a\\rvert > 1 + r_0$より$\\lvert w - z\\rvert \\ge \\lvert w\\rvert - 1 > r_0$となるため、縦辺・底弧・全小円弧および始点$\\frac{1}{2} + iY$を避け、$H_Y$の内点$t_* = -x_a$のみと横断符号$+1$で交わる。よって<!--ref:residues#prop-9-2|第{n}章 命題 {n}.2-->[第9章 命題 9.2](./ch09-laurent-series-and-residues.md#prop-9-2)<!--/ref-->より$\\operatorname{Ind}(\\Gamma_{Y, \\varepsilon}, a) = 1$である。

一方$b \\in (Z_f \\cap \\Omega) \\setminus \\mathcal{F}^\\circ$に対しては、$\\Gamma_{Y, \\varepsilon}$の像が$\\{\\tau \\in \\mathbb{H} : \\lvert\\operatorname{Re}(\\tau)\\rvert \\le \\frac{1}{2},\\ \\lvert\\tau\\rvert \\ge 1\\}$に含まれるため、$\\operatorname{Re}(b) \\le -\\frac{1}{2}$なら左向き、$\\operatorname{Re}(b) \\ge \\frac{1}{2}$なら右向き、$\\lvert\\operatorname{Re}(b)\\rvert < \\frac{1}{2}$かつ$\\lvert b\\rvert \\le 1$なら下向き（$\\mathbb{H}$内では$\\lvert\\tau\\rvert < \\lvert b\\rvert \\le 1$と単位円の内側に入る）の半直線を選べば$\\Gamma_{Y, \\varepsilon}$と交わらず$\\operatorname{Ind}(\\Gamma_{Y, \\varepsilon}, b) = 0$である。ゆえに<!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->(1)より、すべての$\\varepsilon \\in (0, r_0]$で

$$
\\sum_{a \\in Z_f \\cap \\mathcal{F}^\\circ} \\operatorname{ord}_a(f) = \\frac{1}{2\\pi i}\\int_{\\Gamma_{Y, \\varepsilon}} \\frac{f'(\\tau)}{f(\\tau)}\\,d\\tau
$$

が成り立つ。

**ステップ2（上端水平辺$H_Y$の積分）.** $e^{-2\\pi Y} < r < 1$なる半径$r$をとり、$\\widetilde{f}$を$\\overline{D(0, r)} \\subset D(0, 1)$なる有界単連結領域$D(0, r)$へ制限すると、<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)より$D(0, r)$内の$\\widetilde{f}$の零点は有限個（原点を含め無零でもよい）である。$H_Y$上の$\\tau(t) = -t + iY$（$t\\colon -\\frac{1}{2} \\to \\frac{1}{2}$）の像$u(t) = e^{-2\\pi Y} e^{-2\\pi i t}$は円周$C(0, e^{-2\\pi Y})$を時計回りに$1$周し、$\\frac{f'(\\tau)}{f(\\tau)}\\,d\\tau = \\frac{\\widetilde{f}'(u)}{\\widetilde{f}(u)}\\,du$である。$0 < \\lvert u\\rvert \\le e^{-2\\pi Y}$で$\\widetilde{f}(u) \\ne 0$ゆえ$C(0, e^{-2\\pi Y})$の内部にあり得る零点は原点$u = 0$のみであるため、<!--ref:argument-products#thm-10-1|第{n}章 定理 {n}.1-->[第10章 定理 10.1](./ch10-argument-principle-and-rouche.md#thm-10-1)<!--/ref-->(1)より

$$
\\frac{1}{2\\pi i}\\int_{H_Y} \\frac{f'(\\tau)}{f(\\tau)}\\,d\\tau
= -\\frac{1}{2\\pi i}\\int_{C(0, e^{-2\\pi Y})} \\frac{\\widetilde{f}'(u)}{\\widetilde{f}(u)}\\,du
= -\\operatorname{ord}_\\infty(f)
$$

となる。

**ステップ3（有限の$\\varepsilon > 0$における縦辺対と底弧対の合算）.** 零点への接近に伴う積分値の発散を避けるため、半径$\\varepsilon > 0$を固定したまま対応する辺を先に合算する<!--mn:mn-60-2-->。

::: margin mn-60-2 | 合算と極限の順序 | 半径$\\varepsilon > 0$を固定したまま対応する辺を先に合算する
境界上の零点に向かって$\\lvert f'/f\\rvert$を一方から積分すると対数発散するため、各辺を別々の絶対収束広義積分としては扱えません（$f'/f$そのものの積分なら、同じ辺の内点零点を対称に除いた両側で相殺しえますが、端点$\\rho$の零点では片側のみです）。同じ半径$\\varepsilon > 0$のまま$L_{-,\\varepsilon} + L_{+,\\varepsilon}$と$C_{-,\\varepsilon} + C_{+,\\varepsilon}$を先に足し合わせることで、発散部分が厳密に相殺します。
:::

垂直辺では補題 60.2(2)の$T(L_{-,\\varepsilon}) = -L_{+,\\varepsilon}$と$f(\\tau + 1) = f(\\tau)$より$\\frac{f'(\\tau + 1)}{f(\\tau + 1)} = \\frac{f'(\\tau)}{f(\\tau)}$となるため、

$$
\\int_{L_{-,\\varepsilon}} \\frac{f'(\\tau)}{f(\\tau)}\\,d\\tau + \\int_{L_{+,\\varepsilon}} \\frac{f'(\\tau)}{f(\\tau)}\\,d\\tau = 0
$$

である。単位円弧では$S\\tau = -\\frac{1}{\\tau}$と$f(S\\tau) = \\tau^k f(\\tau)$の対数微分から$\\frac{f'(S\\tau)}{f(S\\tau)} S'(\\tau) = \\frac{k}{\\tau} + \\frac{f'(\\tau)}{f(\\tau)}$を得る。$S(C_{-,\\varepsilon}) = -C_{+,\\varepsilon}$に沿って置換すると$f'/f$の積分が相殺し、$\\tau = e^{i\\theta}$（$\\theta$は$\\frac{2\\pi}{3}$から$\\frac{\\pi}{2}$へ減少、全長$\\frac{\\pi}{6}$）から両端と$s$個の零点周りの合計$2(s + 1)\\delta(\\varepsilon)$を除いた弧群の上で

$$
\\begin{aligned}
\\frac{1}{2\\pi i}\\left(\\int_{C_{-,\\varepsilon}} \\frac{f'(\\tau)}{f(\\tau)}\\,d\\tau + \\int_{C_{+,\\varepsilon}} \\frac{f'(\\tau)}{f(\\tau)}\\,d\\tau\\right)
&= -\\frac{k}{2\\pi i}\\int_{C_{-,\\varepsilon}} \\frac{d\\tau}{\\tau} \\\\
&= \\frac{k}{2\\pi}\\left(\\frac{\\pi}{6} - 4(s + 1)\\arcsin\\!\\left(\\frac{\\varepsilon}{2}\\right)\\right) \\\\
&\\xrightarrow{\\varepsilon \\to 0+} \\frac{k}{12}
\\end{aligned}
$$

となる。

**ステップ4（時計回り小円弧の寄与と極限）.** 各$z \\in B_0$において$g(\\tau) := \\frac{f'(\\tau)}{f(\\tau)}$は<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(2)より$\\operatorname{Res}_{\\tau = z} g(\\tau) = \\operatorname{ord}_z(f)$をもつ。<!--ref:valence-formula-eisenstein#sec-60-1|§{n}.1-->[§60.1](#sec-60-1)<!--/ref-->で求めた各角度幅と補題 60.2(1)（重み$-\\frac{\\Delta\\theta}{2\\pi}$）を適用して$\\varepsilon \\to 0+$をとると、同じ軌道の点について合計した小円弧の寄与は
- $z = i$（$\\Delta\\theta = \\pi$、重み$-\\frac{1}{2}$）：$-\\frac{1}{2}\\operatorname{ord}_i(f)$、
- 両端$z = \\rho,\\ \\rho + 1$（各$\\Delta\\theta = \\frac{\\pi}{3}$で重み$-\\frac{1}{6}$、$\\operatorname{ord}_{\\rho + 1}(f) = \\operatorname{ord}_\\rho(f)$より両端の合計の重み$-\\frac{1}{3}$）：$-\\frac{1}{3}\\operatorname{ord}_\\rho(f)$、
- 開縦辺・開半弧の通常の対（各$\\Delta\\theta = \\pi$で重み$-\\frac{1}{2}$、対の合計の重み$-1$）：$-\\operatorname{ord}_z(f)$

となる。ステップ1〜4を合わせて左辺へ移項すれば、<!--ref:modular-forms-theta#prop-59-1|第{n}章 命題 {n}.1-->[第59章 命題 59.1](./ch59-lattice-theta-and-modular-forms.md#prop-59-1)<!--/ref-->(2)の軌道代表の分類より式$(60.1)$が従う。$\\blacksquare$

式$(60.1)$の右辺$\\frac{k}{12}$は重さ$k$だけで決まり、左辺の$4$項は非負整数の$\\operatorname{ord}$に正の重み$1, \\frac{1}{2}, \\frac{1}{3}, 1$を掛けた和である。たとえば$k = 2$を入れると右辺は$\\frac{1}{6}$になるが、左辺の各項は$0$か$\\frac{1}{3}$以上しかとれないため非零形式は存在しない（$M_2 = \\{0\\}$）。また$k = 4$では右辺が$\\frac{1}{3}$に抑えられるため非零形式では$\\operatorname{ord}_\\infty(f) = 0$（定数項$a_0 \\ne 0$）しか許されず、$2$つの形式の定数項$a_0$を定数倍で揃えて差をとると零に潰れてしまう。こうして空間$M_k$の有限次元性と$\\dim_{\\mathbb{C}} M_4 = 1$が導かれる。

<a id="thm-60-2"></a>
> **定理 60.2（モジュラー形式の有限次元性・先頭係数による一意決定と$M_4 = \\mathbb{C}\\theta_{E_8}$）**
> 1. **消滅する重さ**：$k < 0$、$k$が奇数、または$k = 2$のとき$M_k = \\{0\\}$である。また$k < 12$のすべての整数$k$に対して$S_k = \\{0\\}$である。
> 2. **先頭係数による一意決定と有限次元性**：任意の整数$k \\ge 0$に対し、線形写像
>
>    $$
>    \\begin{aligned}
>    \\Phi_k\\colon M_k &\\to \\mathbb{C}^{\\lfloor k/12\\rfloor + 1}, \\\\
>    \\sum_{n=0}^\\infty a_n u^n &\\longmapsto \\bigl(a_0, a_1, \\dots, a_{\\lfloor k/12\\rfloor}\\bigr)
>    \\end{aligned}
>    $$
>
>    は単射である。したがって$M_k$と$S_k$は有限次元複素ベクトル空間であり、
>
>    $$
>    \\begin{aligned}
>    \\dim_{\\mathbb{C}} M_k &\\le \\left\\lfloor\\frac{k}{12}\\right\\rfloor + 1, \\\\
>    \\dim_{\\mathbb{C}} S_k &\\le \\left\\lfloor\\frac{k}{12}\\right\\rfloor \\qquad (k \\in \\mathbb{Z}_{\\ge 0})
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 3. **重さ$0, 4$の次元決定と$\\theta_{E_8}$の零点**：$M_0 = \\mathbb{C}$（定数関数全体、$\\dim_{\\mathbb{C}} M_0 = 1$）であり、重さ$4$では
>
>    $$
>    \\begin{aligned}
>    \\dim_{\\mathbb{C}} M_4 &= 1, \\\\
>    M_4 &= \\mathbb{C}\\,\\theta_{E_8}
>    \\end{aligned}
>    $$
>
>    が成り立つ。さらに$\\theta_{E_8}$の$\\mathbb{H}$上の零点集合は単一の軌道$[\\rho]$（$\\mathcal{F}$内では$\\rho$と$\\rho + 1$の$2$点）のみからなり、いずれも単純零点である（$\\operatorname{ord}_\\rho(\\theta_{E_8}) = \\operatorname{ord}_{\\rho + 1}(\\theta_{E_8}) = 1$）。

**証明.** **(1)** $k < 0$で$0 \\ne f \\in M_k$があれば式$(60.1)$の非負な左辺と$\\frac{k}{12} < 0$が矛盾する。$k$が奇数のときは<!--ref:modular-forms-theta#lem-59-1|第{n}章 補題 {n}.1-->[第59章 補題 59.1](./ch59-lattice-theta-and-modular-forms.md#lem-59-1)<!--/ref-->(1)より$M_k = \\{0\\}$である。

$k = 2$では右辺が$\\frac{1}{6}$であるのに対し、左辺の各項は$0$か$\\frac{1}{3}$以上ゆえ一致し得ず$M_2 = \\{0\\}$となる。また$k < 12$で$0 \\ne f \\in S_k$があれば$\\operatorname{ord}_\\infty(f) \\ge 1 > \\frac{k}{12}$となり式$(60.1)$に反するため$S_k = \\{0\\}$である。

**(2)** $f \\in \\ker\\Phi_k$（$2$つの形式の先頭$\\lfloor k/12\\rfloor + 1$個の係数が一致すれば、その差は$\\ker\\Phi_k$に属する）をとる。もし$f \\not\\equiv 0$なら$\\operatorname{ord}_\\infty(f) \\ge \\left\\lfloor\\frac{k}{12}\\right\\rfloor + 1 > \\frac{k}{12}$となり式$(60.1)$の$\\operatorname{ord}_\\infty(f) \\le \\frac{k}{12}$に反するため$f \\equiv 0$、よって$\\Phi_k$は単射である。これより$\\dim_{\\mathbb{C}} M_k \\le \\lfloor k/12\\rfloor + 1$が従い、$S_k$上では$a_0 = 0$ゆえ$(a_1, \\dots, a_{\\lfloor k/12\\rfloor})\\colon S_k \\to \\mathbb{C}^{\\lfloor k/12\\rfloor}$も単射となって$\\dim_{\\mathbb{C}} S_k \\le \\lfloor k/12\\rfloor$を得る。

**(3)** $k = 0$では$1 \\in M_0 \\setminus \\{0\\}$と(2)より$M_0 = \\mathbb{C}$である。$k = 4$では(2)より$\\dim_{\\mathbb{C}} M_4 \\le 1$である一方、<!--ref:modular-forms-theta#thm-59-2|第{n}章 定理 {n}.2-->[第59章 定理 59.2](./ch59-lattice-theta-and-modular-forms.md#thm-59-2)<!--/ref--> より$\\theta_{E_8} \\in M_4$は$a_0(\\theta_{E_8}) = 1 \\ne 0$ゆえ非零であり、$\\dim_{\\mathbb{C}} M_4 = 1$かつ$M_4 = \\mathbb{C}\\,\\theta_{E_8}$が確定する。また$\\operatorname{ord}_\\infty(\\theta_{E_8}) = 0$を式$(60.1)$へ代入すると

$$
\\frac{1}{2}\\operatorname{ord}_i(\\theta_{E_8}) + \\frac{1}{3}\\operatorname{ord}_\\rho(\\theta_{E_8}) + \\sum_{[\\tau]}^{\\prime} \\operatorname{ord}_\\tau(\\theta_{E_8}) = \\frac{1}{3}
$$

となり、非負整数性から$\\operatorname{ord}_\\rho(\\theta_{E_8}) = 1$、その他はすべて$0$と一意に決まる。補題 60.1(1)と<!--ref:modular-forms-theta#prop-59-1|第{n}章 命題 {n}.1-->[第59章 命題 59.1](./ch59-lattice-theta-and-modular-forms.md#prop-59-1)<!--/ref-->(2)より$\\mathbb{H}$上の零点は単一軌道$[\\rho]$（すべて単純零点）に限られる。$\\blacksquare$

こうして<!--ch:modular-forms-theta-->[第59章](./ch59-lattice-theta-and-modular-forms.md)<!--/ch-->末尾の$2$つの問い、「$\\theta_{E_8}$が軌道$[\\rho]$以外に零点を持つか」と「非零の重さ$4$尖点形式が存在するか」に完全に答えられた。$\\theta_{E_8}$の零点はちょうど軌道$[\\rho]$の点で、いずれも単純である。基本領域の閉包$\\mathcal{F}$での代表が$\\rho$と$\\rho + 1$の$2$点であり、あわせて$S_4 = \\{0\\}$かつ$\\dim_{\\mathbb{C}} M_4 = 1$も確定した。しかし、$\\theta_{E_8}$自身が張る$1$次元空間$M_4$の中で、私たちが実際に係数計算へ持ち込めるのは今のところ$\\theta_{E_8}$ただ一つである。

もし格子$E_8$とはまったく別の方法で、定数項$1$をもつ重さ$4$のモジュラー形式$F \\in M_4$をもう一つ構成できれば、その瞬間に$\\theta_{E_8} - F \\in S_4 = \\{0\\}$から$\\theta_{E_8} = F$が成り立ち、$E_8$のすべての殻の点数が$F$の係数として一斉に読み取れる。同章の次節<!--ref:valence-formula-eisenstein#sec-60-3|§{n}.3-->[§60.3](#sec-60-3)<!--/ref-->では、その相手となる**アイゼンシュタイン級数**を構成して$E_8$の全殻点数を決定する。

::: tip ここを覚えておこう（後の章への伏線）：重さ$4$の$1$次元性から$E_8$の全係数と代数的保型形式へ
次節<!--ref:valence-formula-eisenstein#sec-60-3|§{n}.3-->[§60.3](#sec-60-3)<!--/ref-->で構成する定数項$1$・重さ$4$のアイゼンシュタイン級数$E_4(\\tau)$は、<!--ref:valence-formula-eisenstein#thm-60-2|定理 {n}.2-->[定理 60.2](#thm-60-2)<!--/ref-->(3)より直ちに$\\theta_{E_8} = E_4$を与え、$E_8$格子の長さの二乗$2n$のベクトル個数を$240\\sigma_3(n)$本と確定します。さらに第XII部（<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）では、本章で扱った安定化群と有限次元空間の構造が総定値ユニタリ群上の代数的保型形式と対比されます。
:::

---

<a id="sec-60-3"></a>
## §60.3 $E_8$の点数と約数和

::: prereq
### 複素指数関数・正則関数列と余接関数の部分分数展開 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->・<!--ref:identity-continuation#thm-8-3|第{n}章 §{n}.2 定理 {n}.3-->[第8章 §8.2 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->・<!--ref:infinite-products#prop-11-1|第{n}章 §{n}.2 命題 {n}.1-->[第11章 §11.2 命題 11.1](./ch11-infinite-products-and-sine.md#prop-11-1)<!--/ref-->
$e(z)$の絶対値と周期性、広義一様収束する正則関数列の極限の正則性と項別微分、および$\\pi\\cot(\\pi z)$の部分分数展開。

### ゼータ級数の収束とベルヌーイ数・正偶数の特殊値 | <!--ref:zeta-euler#lem-4-1|第{n}章 §{n}.1 補題 {n}.1-->[第4章 §4.1 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->・<!--ref:continuation#lem-13-2|第{n}章 §{n}.3 補題 {n}.2-->[第13章 §13.3 補題 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#lem-13-2)<!--/ref-->・<!--ref:continuation#thm-13-2|定理 {n}.2-->[定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref-->・<!--ref:functional-equation#thm-14-1|第{n}章 §{n}.1 定理 {n}.1-->[第14章 §14.1 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref-->
実数$s$に対する級数$\\sum_{n=1}^\\infty n^{-s}$の収束判定（$s > 1$で収束、$s \\le 1$で発散）、ベルヌーイ数$B_6 = \\frac{1}{42}$、$\\zeta(-5) = -\\frac{1}{252}$、および非対称形関数等式。

### 格子テータ級数と$E_8$格子 | <!--ref:lattice-poisson-theta#def-58-4|第{n}章 §{n}.4 定義 {n}.4-->[第58章 §58.4 定義 58.4](./ch58-lattice-poisson-and-theta-series.md#def-58-4)<!--/ref-->・<!--ref:lattice-poisson-theta#thm-58-4|§{n}.5 定理 {n}.4-->[§58.5 定理 58.4](./ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref-->
偶格子の殻計数関数$r_L(n)$と$\\theta_L(\\tau)$、および$E_8$格子の偶自己双対性と$r_{E_8}(1) = 240$。

### モジュラー形式と零点の位数公式 | <!--ref:modular-forms-theta#lem-59-1|第{n}章 §{n}.2 補題 {n}.1-->[第59章 §59.2 補題 59.1](./ch59-lattice-theta-and-modular-forms.md#lem-59-1)<!--/ref-->・<!--ref:modular-forms-theta#def-59-2|定義 {n}.2-->[定義 59.2](./ch59-lattice-theta-and-modular-forms.md#def-59-2)<!--/ref-->・<!--ref:modular-forms-theta#thm-59-2|定理 {n}.2-->[定理 59.2](./ch59-lattice-theta-and-modular-forms.md#thm-59-2)<!--/ref-->・<!--ref:valence-formula-eisenstein#lem-60-1|§{n}.1 補題 {n}.1-->[§60.1 補題 60.1](#lem-60-1)<!--/ref-->・<!--ref:valence-formula-eisenstein#thm-60-1|§{n}.2 定理 {n}.1-->[§60.2 定理 60.1](#thm-60-1)<!--/ref-->
$T, S$による変換則と$u = e(\\tau)$展開の判定、$M_k$の積の性質、$\\theta_{E_8} \\in M_4$、零点位数の軌道不変性、および零点の位数公式。

### モジュラー形式空間の次元上界と$M_4$ | <!--ref:valence-formula-eisenstein#thm-60-2|§{n}.2 定理 {n}.2-->[§60.2 定理 60.2](#thm-60-2)<!--/ref-->
整数$k \\ge 0$に対する$M_k$の有限次元性と先頭$\\lfloor k/12\\rfloor + 1$係数による一意決定、$S_k = \\{0\\}$（$k < 12$）、および$\\dim_{\\mathbb{C}} M_4 = 1$。
:::

### アイゼンシュタイン級数の構成と周期格子和

以下、本節では$\\Gamma := \\mathrm{SL}_2(\\mathbb{Z})$、$u := e(\\tau) = e^{2\\pi i\\tau}$（$\\tau \\in \\mathbb{H}$）と略記し、$f \\in M_k$のフーリエ展開を$f(\\tau) = \\sum_{n=0}^\\infty a_f(n)u^n$と書く（係数$a_f(n)$は<!--ch:modular-forms-theta-->[第59章](./ch59-lattice-theta-and-modular-forms.md)<!--/ch-->の$a_n$と同じである）。また$n \\in \\mathbb{N}$と$r \\in \\mathbb{Z}_{\\ge 0}$に対し、約数べき和を$\\sigma_r(n) := \\sum_{d \\mid n} d^r$と定める。

$\\dim_{\\mathbb{C}} M_4 = 1$から$\\theta_{E_8}$を特定するため、$(a\\tau + b)^{-k}$を$(a, b) \\in \\mathbb{Z}^2 \\setminus \\{(0, 0)\\}$全体にわたって足し上げ、和の添字の入れ替えで$T, S$の変換則を保つ級数を構成する。この級数の構成と$E_8$格子への応用は、ザギエの講義録[\`[ZagMF]\`](../references/bibliography.md#bib-zagmf) Proposition 12 直後およびミルンの講義録[\`[MilneMF]\`](../references/bibliography.md#bib-milnemf) §§3–4（<!--ch:modular-forms-theta-->[第59章](./ch59-lattice-theta-and-modular-forms.md)<!--/ch-->で注記した通り同書も変換則の指数を重さと呼び、Proposition 4.7 の$G_k$の添字が本書の$G_{2k}$に対応するだけである）に沿う。

ここで記号の混同に注意しよう。**$8$次元格子$E_8$**に付随するテータ級数$\\theta_{E_8}(\\tau)$は重さ$8/2 = 4$の空間$M_4$に属して重さ$4$の正規化級数**$E_4(\\tau)$**に一致する一方、重さ$8$の正規化アイゼンシュタイン級数**$E_8(\\tau) \\in M_8$**は格子$E_8$とは別の対象（$16$次元偶自己双対格子$E_8 \\oplus E_8$などのテータ級数に対応する級数）である。

<a id="def-60-1"></a>
> **定義 60.1（アイゼンシュタイン級数$G_k(\\tau)$と正規化級数$E_k(\\tau)$）**
> 偶数$k \\ge 4$と$\\tau \\in \\mathbb{H}$に対して、非零整数格子点の和（収束は<!--ref:valence-formula-eisenstein#thm-60-3|定理 {n}.3-->[定理 60.3](#thm-60-3)<!--/ref-->で示す）を
>
> $$
> \\begin{aligned}
> G_k(\\tau) &:= \\sum_{(a, b) \\in \\mathbb{Z}^2}^{\\prime} \\frac{1}{(a\\tau + b)^k}, \\\\
> E_k(\\tau) &:= \\frac{G_k(\\tau)}{2\\zeta(k)}
> \\end{aligned}
> $$
>
> と定め、それぞれ重さ$k$の**アイゼンシュタイン級数**（Eisenstein series）および**正規化アイゼンシュタイン級数**という（$\\sum^{\\prime}$は$(a, b) \\ne (0, 0)$を走る和であり、$\\zeta(k) = \\sum_{n=1}^\\infty n^{-k} > 1$）。

偶数$k \\ge 4$に限る理由は次の通りである。<!--ref:valence-formula-eisenstein#thm-60-3|定理 {n}.3-->[定理 60.3](#thm-60-3)<!--/ref-->(1)の証明で見る同じ殻の上界から級数は$k > 2$で絶対収束するため、奇数$k \\ge 3$では$(a, b)$と$(-a, -b)$の項が打ち消し合って$G_k(\\tau) \\equiv 0$となる。一方$k = 1$では対$(a, b), (-a, -b)$ごとの打ち消ししか言えず、$k = 1, 2$では級数が絶対収束しない<!--mn:mn-60-3-->。

::: margin mn-60-3 | 重さ2以下を除外する理由 | 級数が絶対収束しない
二重級数が絶対収束しない場合、項を足し上げる順序を自由に変えることができません。これに対し$k \\ge 4$では半帯領域上で絶対かつ一様に収束するため、変換則やフーリエ展開での添字の並べ替えがそのまま正当化できます。
:::

実際、$\\tau \\in \\mathbb{H}$を固定して正方形の殻$C_M := \\{(a, b) \\in \\mathbb{Z}^2 : \\max(\\lvert a\\rvert, \\lvert b\\rvert) = M\\}$（$M \\in \\mathbb{N}$）を数えると、辺上の格子点数は$(2M + 1)^2 - (2M - 1)^2 = 8M$個あり、任意の$(a, b) \\in C_M$で$\\lvert a\\tau + b\\rvert \\le (\\lvert\\tau\\rvert + 1)M$である。よって$k = 2$では

$$
\\begin{aligned}
\\sum_{(a, b) \\in C_M} \\frac{1}{\\lvert a\\tau + b\\rvert^2}
&\\ge \\frac{8M}{(\\lvert\\tau\\rvert + 1)^2 M^2} \\\\
&= \\frac{8}{(\\lvert\\tau\\rvert + 1)^2 M}
\\end{aligned}
$$

となり、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->(1)から$\\sum^{\\prime}_{(a, b)}\\lvert a\\tau + b\\rvert^{-2} = +\\infty$となる。また$k = 1$の場合も、各殻$C_M$における絶対値の和は$\\frac{8M}{(\\lvert\\tau\\rvert + 1)M} = \\frac{8}{\\lvert\\tau\\rvert + 1} > 0$以上となるため、$\\sum^{\\prime}_{(a, b)}\\lvert a\\tau + b\\rvert^{-1} = +\\infty$と発散する。

$G_k(\\tau)$（$k \\ge 4$）のフーリエ展開を求めるため、$a \\ge 1$を固定した内側の和$\\sum_{b \\in \\mathbb{Z}}(z + b)^{-k}$（$z = a\\tau \\in \\mathbb{H}$）を計算しよう。

<a id="lem-60-3"></a>
> **補題 60.3（余接関数の高階微分と周期格子和のフーリエ展開）**
> 任意の整数$k \\ge 2$とすべての$z \\in \\mathbb{H}$に対して、次が成り立つ：
>
> $$
> \\sum_{b \\in \\mathbb{Z}} \\frac{1}{(z + b)^k}
> = \\frac{(-2\\pi i)^k}{(k - 1)!}\\sum_{m=1}^\\infty m^{k - 1} e(mz).
> \\tag{60.2}
> $$
>
> ここで両辺の無限和は$\\mathbb{H}$上で絶対かつ広義一様収束する。

**証明.** $\\mathbb{H}$上の点$z$（$\\operatorname{Im}(z) > 0$ゆえ$z \\notin \\mathbb{Z}$）に対し、<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->(2)より$w := e(z)$は$\\lvert w\\rvert = e^{-2\\pi\\operatorname{Im}(z)} < 1$を満たす。任意のコンパクト集合$K \\subset \\mathbb{H}$上で$y_0 := \\min_{z \\in K}\\operatorname{Im}(z) > 0$ゆえ$\\lvert w\\rvert \\le e^{-2\\pi y_0} < 1$となり、

$$
\\pi\\cot(\\pi z)
= \\pi i\\,\\frac{w + 1}{w - 1}
= -\\pi i - 2\\pi i\\sum_{m=1}^\\infty e(mz)
$$

は$\\mathbb{H}$上で広義一様収束する。他方、<!--ref:infinite-products#prop-11-1|第{n}章 命題 {n}.1-->[第11章 命題 11.1](./ch11-infinite-products-and-sine.md#prop-11-1)<!--/ref-->より

$$
\\pi\\cot(\\pi z)
= \\frac{1}{z} + \\sum_{b=1}^\\infty \\left(\\frac{1}{z - b} + \\frac{1}{z + b}\\right)
$$

も$\\mathbb{H} \\subset \\mathbb{C} \\setminus \\mathbb{Z}$上で広義一様収束する正則関数項級数である。

<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->(2)により両辺を$k - 1$回項別微分すると、指数級数側は定数$-\\pi i$が消えて

$$
\\frac{d^{k - 1}}{dz^{k - 1}}\\bigl(\\pi\\cot(\\pi z)\\bigr)
= -(2\\pi i)^k \\sum_{m=1}^\\infty m^{k - 1} e(mz)
$$

（各$K$上$\\sum m^{k - 1} e^{-2\\pi m y_0} < \\infty$で絶対・一様収束）となり、部分分数側は

$$
\\begin{aligned}
&\\frac{d^{k - 1}}{dz^{k - 1}}\\bigl(\\pi\\cot(\\pi z)\\bigr) \\\\
&\\quad = (-1)^{k - 1}(k - 1)!
\\left(\\frac{1}{z^k} + \\sum_{b=1}^\\infty \\left(\\frac{1}{(z - b)^k} + \\frac{1}{(z + b)^k}\\right)\\right)
\\end{aligned}
$$

となる。$z \\in K$で$\\lvert z \\pm b\\rvert \\ge \\lvert b\\rvert - \\max_{w \\in K}\\lvert w\\rvert$および$k \\ge 2$より$\\sum_{b \\in \\mathbb{Z}}\\lvert z + b\\rvert^{-k}$も$K$上絶対かつ一様に収束するため、項の順序をまとめて$(-1)^{k - 1}(k - 1)!$で割れば、係数$\\frac{-(2\\pi i)^k}{(-1)^{k - 1}(k - 1)!} = \\frac{(-2\\pi i)^k}{(k - 1)!}$が得られて式$(60.2)$が成立する。$\\blacksquare$

たとえば$k = 4$（$3$回微分）では、指数級数側の係数$-(2\\pi i)^4 = -(2\\pi)^4$を部分分数側の係数$(-1)^3 3! = -6$で割ると正になるため、式$(60.2)$から$\\sum_{b \\in \\mathbb{Z}}(z + b)^{-4} = \\frac{(2\\pi)^4}{6}\\sum_{m=1}^\\infty m^3 e(mz)$が得られる。

### $E_8$の全殻点数公式と重さ$12$の尖点形式$\\Delta$

<a id="thm-60-3"></a>
> **定理 60.3（アイゼンシュタイン級数・$E_8$の点数公式と判別式形式$\\Delta$）**
> 1. **モジュラー性とフーリエ展開および直和分解**
>    任意の偶数$k \\ge 4$に対し、$G_k(\\tau)$は任意の半帯領域$V_{A, y_0} := \\{\\tau = x + iy \\in \\mathbb{H} : \\lvert x\\rvert \\le A,\\ y \\ge y_0\\}$（$A > 0,\\ y_0 > 0$）上で絶対かつ一様に収束し、$G_k, E_k \\in M_k$を定める。$u = e(\\tau)$に対し展開
>
>    $$
>    \\begin{aligned}
>    G_k(\\tau)
>    &= 2\\zeta(k) + \\frac{2(-2\\pi i)^k}{(k - 1)!}\\sum_{n=1}^\\infty \\sigma_{k - 1}(n)\\,u^n, \\\\
>    E_k(\\tau)
>    &= 1 + c_k \\sum_{n=1}^\\infty \\sigma_{k - 1}(n)\\,u^n
>    \\end{aligned}
>    \\tag{60.3}
>    $$
>
>    （ただし$c_k := \\frac{(-2\\pi i)^k}{(k - 1)!\\,\\zeta(k)}$）が成り立ち、さらに$M_k = \\mathbb{C}E_k \\oplus S_k$と直和分解される。
> 2. **$E_8$格子の全殻計数公式**
>    $\\mathbb{H}$全体で$\\theta_{E_8}(\\tau) = E_4(\\tau)$が成り立つ。さらに$\\zeta(4)$の値を仮定せず$r_{E_8}(1) = 240$との比較から$c_4 = 240$および
>
>    $$
>    r_{E_8}(n) = 240\\,\\sigma_3(n) \\qquad (\\forall n \\in \\mathbb{N})
>    \\tag{60.4}
>    $$
>
>    が従う（あわせて$\\zeta(4) = \\frac{\\pi^4}{90}$が得られる）。
> 3. **判別式形式$\\Delta$の構成と$S_{12}$の決定**
>    $E_6(\\tau) = 1 - 504\\sum_{n=1}^\\infty \\sigma_5(n)u^n$であり、**判別式形式**（discriminant modular form）
>
>    $$
>    \\begin{aligned}
>    \\Delta(\\tau) &:= \\frac{E_4(\\tau)^3 - E_6(\\tau)^2}{1728} \\\\
>    &= u - 24u^2 + \\cdots
>    \\end{aligned}
>    \\tag{60.5}
>    $$
>
>    は$\\Delta \\in S_{12}$を満たして$S_{12} = \\mathbb{C}\\Delta$（したがって$M_{12} = \\mathbb{C}E_{12} \\oplus \\mathbb{C}\\Delta$）を与え、さらにすべての$\\tau \\in \\mathbb{H}$に対して$\\Delta(\\tau) \\ne 0$が成り立つ。

**証明.** **(1) 絶対一様収束とフーリエ展開.** $A > 0,\\ y_0 > 0$と$\\tau = x + iy \\in V_{A, y_0}$をとる。任意の$(a, b) \\in \\mathbb{Z}^2 \\setminus \\{(0, 0)\\}$に対し虚部と実部を評価すると、$\\lvert a\\rvert \\le \\frac{\\lvert a\\tau + b\\rvert}{y_0}$および$\\lvert b\\rvert \\le \\lvert ax + b\\rvert + \\lvert ax\\rvert \\le \\lvert a\\tau + b\\rvert + A\\lvert a\\rvert$が成り立つ。よって$M := \\max(\\lvert a\\rvert, \\lvert b\\rvert) \\le \\bigl(1 + \\frac{A + 1}{y_0}\\bigr)\\lvert a\\tau + b\\rvert$となり、$c_{A, y_0} := \\bigl(1 + \\frac{A + 1}{y_0}\\bigr)^{-1} > 0$とおけばすべての$\\tau \\in V_{A, y_0}$と$(a, b) \\in C_M$で$\\lvert a\\tau + b\\rvert \\ge c_{A, y_0} M$を得る。

各殻$C_M$には$8M$個の点があるため、任意の実数$k > 2$（とくに偶数$k \\ge 4$）に対して

$$
\\begin{aligned}
\\sum_{(a, b) \\in \\mathbb{Z}^2}^{\\prime} \\sup_{\\tau \\in V_{A, y_0}} \\frac{1}{\\lvert a\\tau + b\\rvert^k}
&\\le \\sum_{M=1}^\\infty \\frac{8M}{c_{A, y_0}^k M^k} \\\\
&= \\frac{8}{c_{A, y_0}^k}\\,\\zeta(k - 1) < \\infty
\\end{aligned}
$$

となる。$\\mathbb{H}$内の任意のコンパクト集合はある$V_{A, y_0}$に含まれるから、M判定法と<!--ref:identity-continuation#thm-8-3|第{n}章 定理 {n}.3-->[第8章 定理 8.3](./ch08-identity-theorem-and-zeta-extension.md#thm-8-3)<!--/ref-->(2)より$G_k(\\tau)$は$V_{A, y_0}$上絶対かつ一様に収束し、$\\mathbb{H}$上で正則である。

絶対収束により級数の項を自由に並べ替えられる。$\\tau \\mapsto \\tau + 1$では全単射$(a, b) \\mapsto (a, a + b)$から$G_k(\\tau + 1) = G_k(\\tau)$、$\\tau \\mapsto -1/\\tau$では全単射$(a, b) \\mapsto (b, -a)$から

$$
\\begin{aligned}
G_k\\!\\left(-\\frac{1}{\\tau}\\right)
&= \\sum_{(a, b) \\in \\mathbb{Z}^2}^{\\prime} \\frac{\\tau^k}{(-a + b\\tau)^k} \\\\
&= \\tau^k \\sum_{(b, -a) \\in \\mathbb{Z}^2}^{\\prime} \\frac{1}{(b\\tau + (-a))^k} \\\\
&= \\tau^k G_k(\\tau)
\\end{aligned}
$$

が成り立つ。

次に$G_k(\\tau)$を$a = 0$と$a \\ne 0$に分ける。$k$が偶数ゆえ$a = 0$からは$\\sum_{b \\ne 0} b^{-k} = 2\\zeta(k)$が生じ、$a \\ne 0$では$(-a, -b)$が$(a, b)$と同じ値を与えるため$a \\ge 1$の和の$2$倍となる。各$a \\ge 1$で$z = a\\tau \\in \\mathbb{H}$に<!--ref:valence-formula-eisenstein#lem-60-3|補題 {n}.3-->[補題 60.3](#lem-60-3)<!--/ref-->を適用すれば、

$$
G_k(\\tau)
= 2\\zeta(k) + \\frac{2(-2\\pi i)^k}{(k - 1)!}\\sum_{a=1}^\\infty \\sum_{m=1}^\\infty m^{k - 1} e(am\\tau)
$$

を得る。

任意の$r \\in (0, 1)$に対して$\\sum_{n=1}^\\infty n^k r^n$は比の判定法（$\\frac{(n + 1)^k r^{n + 1}}{n^k r^n} \\to r < 1$）により収束する。各$n \\in \\mathbb{N}$で$n = am$となる組$(a, m)$は高々$n$個かつ$m^{k - 1} \\le n^{k - 1}$ゆえ、$u = e(\\tau)$で$\\lvert u\\rvert \\le r$とおくと二重和の絶対値和は$\\sum_{n=1}^\\infty n^k r^n < \\infty$で抑えられる。よって絶対収束のもとで二重和$\\sum_{a=1}^\\infty \\sum_{m=1}^\\infty m^{k - 1}u^{am}$を$n = am$ごとに括り直せる。各$n \\in \\mathbb{N}$に対し$m$は$n$の正の約数全体を動くため、二重和の前に掛かる共通係数$\\frac{2(-2\\pi i)^k}{(k - 1)!}$とは別に、二重和内部の$u^n$の係数が$\\sum_{m \\mid n} m^{k - 1} = \\sigma_{k - 1}(n)$へまとまる。

たとえば$k = 4,\\ n = 6$なら、$am = 6$を満たす組$(a, m) = (1, 6), (2, 3), (3, 2), (6, 1)$から、この二重和内部における$u^6$の係数は$6^3 + 3^3 + 2^3 + 1^3 = 252 = \\sigma_3(6)$となる。

一般の$n \\in \\mathbb{N}$でこの$\\sigma_{k - 1}(n)$に共通係数$\\frac{2(-2\\pi i)^k}{(k - 1)!}$を掛ければ$G_k(\\tau)$の展開が得られ、さらに全体を定数項$2\\zeta(k)$で割って正規化すれば$2$が約分されて係数$c_k = \\frac{(-2\\pi i)^k}{(k - 1)!\\,\\zeta(k)}$の$E_k(\\tau)$となり、式$(60.3)$が従う。また$\\sigma_{k - 1}(n)\\lvert u\\rvert^n \\le n^k r^n$からべき級数$1 + c_k\\sum_{n=1}^\\infty \\sigma_{k - 1}(n)u^n$は$D(0, 1)$上正則である。<!--ref:modular-forms-theta#lem-59-1|第{n}章 補題 {n}.1-->[第59章 補題 59.1](./ch59-lattice-theta-and-modular-forms.md#lem-59-1)<!--/ref-->より$G_k, E_k \\in M_k$であり、任意の$f \\in M_k$は$f - a_f(0)E_k \\in S_k$を満たし$\\mathbb{C}E_k \\cap S_k = \\{0\\}$（$a_{E_k}(0) = 1$）ゆえ$M_k = \\mathbb{C}E_k \\oplus S_k$となる。

**(2) $E_8$の全殻計数公式.** <!--ref:lattice-poisson-theta#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](./ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref-->および<!--ref:modular-forms-theta#thm-59-2|第{n}章 定理 {n}.2-->[第59章 定理 59.2](./ch59-lattice-theta-and-modular-forms.md#thm-59-2)<!--/ref-->・<!--ref:valence-formula-eisenstein#thm-60-2|定理 {n}.2-->[定理 60.2](#thm-60-2)<!--/ref-->(1), (3)より$\\theta_{E_8} \\in M_4$、$S_4 = \\{0\\}$、および$\\dim_{\\mathbb{C}} M_4 = 1$である。(1)より$E_4 \\in M_4$かつ$a_{E_4}(0) = 1 = a_{\\theta_{E_8}}(0)$ゆえ$\\theta_{E_8} - E_4 \\in S_4 = \\{0\\}$、すなわち$\\mathbb{H}$全体で$\\theta_{E_8}(\\tau) = E_4(\\tau)$が成り立つ。

$D(0, 1)$上のべき級数係数の一意性から全$n \\in \\mathbb{N}$で$r_{E_8}(n) = c_4\\sigma_3(n)$であり、$n = 1$で$\\sigma_3(1) = 1$と$r_{E_8}(1) = 240$を比べれば$c_4 = 240$および式$(60.4)$が定まる。さらに$c_4 = \\frac{(2\\pi)^4}{3!\\,\\zeta(4)} = 240$を解けば$\\zeta(4) = \\frac{\\pi^4}{90}$も従う。

**(3) 判別式形式$\\Delta$と無零点性.** $k = 6$の係数を得るため、<!--ref:continuation#lem-13-2|第{n}章 補題 {n}.2-->[第13章 補題 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#lem-13-2)<!--/ref--> (1)の$B_6 = \\frac{1}{42}$と<!--ref:continuation#thm-13-2|定理 {n}.2-->[定理 13.2](./ch13-hankel-continuation-and-trivial-zeros.md#thm-13-2)<!--/ref--> (1)の$\\zeta(-5) = -\\frac{B_6}{6} = -\\frac{1}{252}$を、<!--ref:functional-equation#thm-14-1|第{n}章 定理 {n}.1-->[第14章 定理 14.1](./ch14-functional-equation-and-xi.md#thm-14-1)<!--/ref--> (1)の$s = -5$における式$-\\frac{1}{252} = \\zeta(-5) = 2^{-5}\\pi^{-6}\\sin\\bigl(-\\frac{5\\pi}{2}\\bigr)\\cdot 5!\\,\\zeta(6) = -\\frac{120}{32\\pi^6}\\zeta(6)$へ代入すると、$\\zeta(6) = \\frac{32\\pi^6}{120 \\cdot 252} = \\frac{\\pi^6}{945}$が直ちに求まる。よって

$$
\\begin{aligned}
c_6
&= \\frac{(-2\\pi i)^6}{5!\\,\\zeta(6)} \\\\
&= -\\frac{64\\pi^6}{120 \\cdot (\\pi^6/945)} \\\\
&= -504
\\end{aligned}
$$

を得る。<!--ref:modular-forms-theta#def-59-2|第{n}章 定義 {n}.2-->[第59章 定義 59.2](./ch59-lattice-theta-and-modular-forms.md#def-59-2)<!--/ref-->直後の積の性質から$E_4^3, E_6^2 \\in M_{12}$である。$\\sigma_3(2) = 9,\\ \\sigma_5(2) = 33$を用いて$u^2$まで展開すると、

$$
\\begin{aligned}
E_4(\\tau)^3
&= (1 + 240u + 2160u^2 + \\cdots)^3 \\\\
&= 1 + 720u + 179280u^2 + \\cdots, \\\\
E_6(\\tau)^2
&= (1 - 504u - 16632u^2 - \\cdots)^2 \\\\
&= 1 - 1008u + 220752u^2 + \\cdots
\\end{aligned}
$$

となり、$u$の係数の差は$720 - (-1008) = 1728$、$u^2$の係数の差は$179280 - 220752 = -41472 = -24 \\times 1728$である。よって$1728$で割った$\\Delta := (E_4^3 - E_6^2)/1728$は式$(60.5)$を満たし、$\\Delta \\in S_{12} \\setminus \\{0\\}$かつ$\\operatorname{ord}_\\infty(\\Delta) = 1$である。

<!--ref:valence-formula-eisenstein#thm-60-2|第{n}章 定理 {n}.2-->[第60章 定理 60.2](#thm-60-2)<!--/ref-->(2)より$\\dim_{\\mathbb{C}} S_{12} \\le 1$ゆえ$S_{12} = \\mathbb{C}\\Delta$、および(1)から$M_{12} = \\mathbb{C}E_{12} \\oplus \\mathbb{C}\\Delta$が従う。さらに<!--ref:valence-formula-eisenstein#thm-60-1|第{n}章 定理 {n}.1-->[第60章 定理 60.1](#thm-60-1)<!--/ref-->（零点の位数公式）を$k = 12$の$\\Delta$へ適用すると、

$$
\\operatorname{ord}_\\infty(\\Delta)
+ \\frac{1}{2}\\operatorname{ord}_i(\\Delta)
+ \\frac{1}{3}\\operatorname{ord}_\\rho(\\Delta)
+ \\sum_{[\\tau]}^{\\prime}\\operatorname{ord}_\\tau(\\Delta)
= \\frac{12}{12} = 1
$$

となる。すでに$\\operatorname{ord}_\\infty(\\Delta) = 1$であり、$\\Delta$は$\\mathbb{H}$上正則ゆえ残りの各位数は非負整数であるから、それらはすべて$0$でなければならない。したがって$\\Delta$は$\\mathcal{F}$上に零点をもたず、<!--ref:valence-formula-eisenstein#lem-60-1|第{n}章 補題 {n}.1-->[第60章 補題 60.1](#lem-60-1)<!--/ref-->(1)の軌道不変性から$\\mathbb{H}$全体で$\\Delta(\\tau) \\ne 0$である。$\\blacksquare$

公式$(60.4)$により、$n = 1$の最短ベクトル$240$本だけでなく、$n = 2$の$r_{E_8}(2) = 240(1 + 2^3) = 2160$本（<!--ex:lattice-poisson-theta#exr-58-2|第{n}章 問題 {n}.2-->[第58章 問題 58.2](../exercises/ex58.md#exr-58-2)<!--/ex-->の座標計数と一致する）や$n = 3$の$r_{E_8}(3) = 240(1 + 3^3) = 6720$本をはじめ、すべての正整数$n$の表現個数が一度に決定された。たとえば$n = 6$（長さの二乗$12$）では、(1)で確かめた$\\sigma_3(6) = 252$から$r_{E_8}(6) = 240 \\times 252 = 60480$本となる。

しかし定数項だけで全係数を決める手法は$S_k = \\{0\\}$の場合に限られる。重さ$12$では$M_{12} = \\mathbb{C}E_{12} \\oplus \\mathbb{C}\\Delta$となるため、無限遠の定数項に加えて$u$の係数をもう$1$個知る必要がある（重さ$8$と$12$の対比およびラマヌジャンの合同式は<!--ex:valence-formula-eisenstein#exr-60-5|問題 {n}.5-->[問題 60.5](../exercises/ex60.md#exr-60-5)<!--/ex-->で調べる）。より一般に偶数$k \\ge 4$の尖点形式$f \\in S_k$と整数$m \\ge 1$について、モジュラー変換則と両立する方法でフーリエ係数$a_f(m)$を取り出すにはどうすればよいだろうか。それが次章<!--ch:lattice-theta-poincare-->[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->の主題である。

---

<a id="sec-60-4"></a>
## §60.4 演習問題

---

<a id="col-60-01"></a>
::: info 章末余白コラム：正方格子の$90^\\circ$回転と六角格子の$120^\\circ$回転——級数の和が自分で消える瞬間
<!--ref:valence-formula-eisenstein#thm-60-1|定理 {n}.1-->[定理 60.1](#thm-60-1)<!--/ref-->や<!--ref:modular-forms-theta#sec-59-3|第{n}章 §{n}.3-->[第59章 §59.3](./ch59-lattice-theta-and-modular-forms.md#sec-59-3)<!--/ref-->の固定点計算は、$E_6(i) = 0$と$E_4(\\rho) = 0$を半ば機械的に導いた。実はこの$2$つの零点は、アイゼンシュタイン級数$G_k(\\tau) = \\sum_{(a, b) \\in \\mathbb{Z}^2}^{\\prime} (a\\tau + b)^{-k}$を既習の$2$つの格子の上の和として眺めるだけで、ほとんど計算せずに見つかる。

$\\tau = i$を代入すると、和を走る点$z = ai + b$の集合は<!--ch:dedekind-hecke-->[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)<!--/ch-->のガウス整数格子$\\mathbb{Z}[i] \\setminus \\{0\\}$になる。$90^\\circ$回転$z \\mapsto iz$はこの集合を自分自身へ全単射で写すから、絶対収束する$k \\ge 4$では和の並べ替えにより

$$
G_k(i) = \\sum_{z \\in \\mathbb{Z}[i] \\setminus \\{0\\}} \\frac{1}{(iz)^k} = i^{-k} G_k(i)
$$

が成り立つ。$k = 6$では$i^{-6} = -1$となるため、たとえば最小の半径$1$にある$4$点$\\{1, i, -1, -i\\}$だけを集めても$1^{-6} + i^{-6} + (-1)^{-6} + (-i)^{-6} = 1 - 1 + 1 - 1 = 0$と互いに打ち消し合い、すべての$4$点軌道が$0$へ潰れて$G_6(i) = 0$（よって$E_6(i) = 0$）が直接に確かめられる。一方$k = 4$では$i^{-4} = +1$ゆえ同じ$4$点回転軌道の中では項が打ち消し合わず、半径$1$の$4$点から$+4$、対角の$4$点$\\{\\pm 1 \\pm i\\}$から$4\\cdot(1 + i)^{-4} = -1$が出る（一般の$4$点軌道$\\{z, iz, -z, -iz\\}$の寄与$4z^{-4}$は$z = 2 + i$のように実数とは限らず、複素共役な軌道と合算して実数になる）。軌道ごとの非消滅だけでは軌道間の相殺を排除できないが、<!--ref:valence-formula-eisenstein#thm-60-3|定理 {n}.3-->[定理 60.3](#thm-60-3)<!--/ref--> (3)の$\\Delta(i) = (E_4(i)^3 - E_6(i)^2)/1728 = E_4(i)^3/1728 \\ne 0$により級数全体の非消滅$E_4(i) \\ne 0$も確定する。

立場がちょうど入れ替わるのが$\\tau = \\rho = e(1/3)$である。点$z = a\\rho + b$の集合は<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->の$A_2$格子に対応する六角格子$\\mathbb{Z}[\\rho] \\setminus \\{0\\}$をなし、$120^\\circ$回転$z \\mapsto \\rho z$のもとで閉じている。$k = 4$では$(\\rho z)^{-4} = \\rho^2 z^{-4}$が掛かるため、半径$1$の$6$点のうち$3$点組$\\{1, \\rho, \\rho^2\\}$だけを見ても$1 + \\rho^2 + \\rho = 0$と打ち消し合い、すべての$3$点軌道が消えて$G_4(\\rho) = 0$（$E_4(\\rho) = 0$）となる。これに対し$k = 6$では$(\\rho z)^{-6} = z^{-6}$と値が揃うため同じ$3$点回転軌道内では消えず、級数全体の非消滅も再び$\\Delta(\\rho) = -E_6(\\rho)^2/1728 \\ne 0$から$E_6(\\rho) \\ne 0$として従う。$4$回対称な正方格子では重さ$6$が、$6$回対称な六角格子では重さ$4$がそれぞれ回転対称性によって自ら消えるのである。
:::
`,a=`# 第<!--chnum:valence-formula-eisenstein-->60<!--/chnum-->章 演習問題

<a id="exr-60-1"></a>
### 問題 60.1（証明｜★★☆）
偶数$k \\in 2\\mathbb{Z}$と恒等的に零でないモジュラー形式$f \\in M_k$について、<!--ref:valence-formula-eisenstein#thm-60-1|第{n}章 §{n}.2 定理 {n}.1-->[第60章 §60.2 定理 60.1](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-1)<!--/ref-->（零点の位数公式）を用いずに、変換則の局所因数分解を比較することによって次の各問を証明せよ。

1. 点$\\tau = i$の周りの変換則$f(-1/\\tau) = \\tau^k f(\\tau)$と等式$-\\frac{1}{\\tau} - i = -\\frac{i}{\\tau}(\\tau - i)$を用いて、合同式$\\operatorname{ord}_i(f) \\equiv \\frac{k}{2} \\pmod 2$を証明せよ。とくに$k \\equiv 2 \\pmod 4$のとき、すべての$g \\in M_k$に対して$g(i) = 0$となることを導け。
2. 点$\\tau = \\rho = e(1/3)$の周りの変換則$f(W(\\tau)) = (\\tau + 1)^k f(\\tau)$（ただし$W(\\tau) := (ST)\\tau = -\\frac{1}{\\tau + 1}$）と等式$W(\\tau) - \\rho = -\\frac{\\rho}{\\tau + 1}(\\tau - \\rho)$、および$\\rho + 1 = -\\rho^2$を用いて、合同式$\\operatorname{ord}_\\rho(f) = \\operatorname{ord}_{\\rho + 1}(f) \\equiv k \\pmod 3$を証明せよ。とくに$3 \\nmid k$のとき、すべての$g \\in M_k$に対して$g(\\rho) = g(\\rho + 1) = 0$（さらに$k \\equiv 2 \\pmod 6$かつ$g \\not\\equiv 0$なら$\\rho, \\rho + 1$で少なくとも$2$位の零点をもつこと）を導け。

::: details ヒント
1. <!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)による$\\tau = i$での局所因数分解$f(\\tau) = (\\tau - i)^{m_i} h(\\tau)$を$f(-1/\\tau) = \\tau^k f(\\tau)$へ代入します。穿孔近傍で$(\\tau - i)^{m_i}$を約分してから$\\tau \\to i$の極限をとって係数を比較します。
2. 同様に$\\tau = \\rho$での局所因数分解を$f(W(\\tau)) = (\\tau + 1)^k f(\\tau)$へ代入し、穿孔近傍で$(\\tau - \\rho)^{m_\\rho}$を約分してから$\\tau \\to \\rho$の極限をとります。$1$の原始$3$乗根$\\rho$のべきを比べます。
:::

::: details 解答
1. $m_i := \\operatorname{ord}_i(f) \\in \\mathbb{Z}_{\\ge 0}$とおく。<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](../chapters/ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->(1)より開円板$D(i, r_1) \\subset \\mathbb{H}$上で$f(\\tau) = (\\tau - i)^{m_i} h(\\tau)$（$h$は正則かつ$h(i) \\ne 0$）と表される。$S(i) = i$ゆえ十分小さい$r_2 \\in (0, r_1)$の穿孔開円板$D^*(i, r_2)$上では$S(\\tau) = -\\frac{1}{\\tau} \\in D^*(i, r_1)$である。$-\\frac{1}{\\tau} - i = -\\frac{i}{\\tau}(\\tau - i)$を用いて両辺を書き換えると、$D^*(i, r_2)$上で

   $$
   \\left(-\\frac{i}{\\tau}\\right)^{m_i} (\\tau - i)^{m_i} h\\!\\left(-\\frac{1}{\\tau}\\right)
   = \\tau^k (\\tau - i)^{m_i} h(\\tau)
   $$

   となる。$(\\tau - i)^{m_i} \\ne 0$で両辺を割り、$\\tau \\to i$の極限をとると、$-\\frac{i}{i} = -1$および$k \\in 2\\mathbb{Z}$より$i^k = (-1)^{k/2}$であるから

   $$
   (-1)^{m_i} h(i) = (-1)^{k/2} h(i)
   $$

   を得る。$h(i) \\ne 0$で割れば$\\operatorname{ord}_i(f) = m_i \\equiv \\frac{k}{2} \\pmod 2$が従う。とくに$k \\equiv 2 \\pmod 4$では$g \\equiv 0$なら自明に$g(i) = 0$であり、$g \\not\\equiv 0$でも$\\operatorname{ord}_i(g) \\equiv 1 \\pmod 2$から$\\operatorname{ord}_i(g) \\ge 1$ゆえ$g(i) = 0$となる。

2. $\\rho^2 + \\rho + 1 = 0$すなわち$\\rho(\\rho + 1) = -1$より$W(\\rho) = -\\frac{1}{\\rho + 1} = \\rho$であり、任意の$\\tau \\in \\mathbb{H}$で

   $$
   \\begin{aligned}
   W(\\tau) - \\rho
   &= \\frac{-1 - \\rho(\\tau + 1)}{\\tau + 1} \\\\
   &= \\frac{\\rho(\\rho + 1) - \\rho(\\tau + 1)}{\\tau + 1} \\\\
   &= -\\frac{\\rho}{\\tau + 1}(\\tau - \\rho)
   \\end{aligned}
   $$

   が成り立つ。行列$ST = \\begin{pmatrix} 0 & -1 \\\\ 1 & 1 \\end{pmatrix} \\in \\mathrm{SL}_2(\\mathbb{Z})$が定める一次分数変換が$W(\\tau) = (ST)\\tau$であるから、全$\\tau \\in \\mathbb{H}$で$f(W(\\tau)) = (\\tau + 1)^k f(\\tau)$を満たす。

   $m_\\rho := \\operatorname{ord}_\\rho(f)$とおき、$D(\\rho, r_1) \\subset \\mathbb{H}$上で$f(\\tau) = (\\tau - \\rho)^{m_\\rho} h_1(\\tau)$（$h_1(\\rho) \\ne 0$）と表す。十分小さい$r_2 \\in (0, r_1)$の$D^*(\\rho, r_2)$上で$W(\\tau) \\in D^*(\\rho, r_1)$となり、両辺を$(\\tau - \\rho)^{m_\\rho} \\ne 0$で割って

   $$
   \\left(-\\frac{\\rho}{\\tau + 1}\\right)^{m_\\rho} h_1\\bigl(W(\\tau)\\bigr)
   = (\\tau + 1)^k h_1(\\tau)
   $$

   を得る。$\\rho + 1 = -\\rho^2$より$-\\frac{\\rho}{\\rho + 1} = \\rho^2$、偶数$k$では$(\\rho + 1)^k = \\rho^{2k}$ゆえ、$\\tau \\to \\rho$として$h_1(\\rho) \\ne 0$で割ると$\\rho^{2m_\\rho} = \\rho^{2k}$が従う。$\\rho = e^{2\\pi i/3}$と$\\gcd(2, 3) = 1$より$m_\\rho \\equiv k \\pmod 3$であり、<!--ref:valence-formula-eisenstein#lem-60-1|第{n}章 補題 {n}.1-->[第60章 補題 60.1](../chapters/ch60-valence-formula-and-eisenstein-series.md#lem-60-1)<!--/ref-->(1)より$\\operatorname{ord}_{\\rho + 1}(f) = \\operatorname{ord}_\\rho(f)$である。

   とくに$3 \\nmid k$では$g \\equiv 0$でも非零でも$g(\\rho) = g(\\rho + 1) = 0$となり、さらに$k \\equiv 2 \\pmod 6$かつ$g \\not\\equiv 0$なら$\\operatorname{ord}_\\rho(g) = \\operatorname{ord}_{\\rho + 1}(g) \\equiv 2 \\pmod 3$より位数が$2$以上となる。$\\blacksquare$
:::

---

<a id="exr-60-2"></a>
### 問題 60.2（証明｜★★☆）
<!--ref:valence-formula-eisenstein#sec-60-3|第{n}章 §{n}.3-->[第60章 §60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#sec-60-3)<!--/ref-->で導入するアイゼンシュタイン級数や判別式形式に依存せず、<!--ref:modular-forms-theta#thm-59-2|第{n}章 定理 {n}.2-->[第59章 定理 59.2](../chapters/ch59-lattice-theta-and-modular-forms.md#thm-59-2)<!--/ref-->、<!--ref:valence-formula-eisenstein#thm-60-1|定理 {n}.1-->[定理 60.1](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-1)<!--/ref-->、<!--ref:valence-formula-eisenstein#thm-60-2|定理 {n}.2-->[定理 60.2](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-2)<!--/ref-->、<!--ex:valence-formula-eisenstein#exr-60-1|問題 {n}.1-->[問題 60.1](#exr-60-1)<!--/ex-->、および$\\theta_{E_8} \\in M_4$（$a_0(\\theta_{E_8}) = 1$）とそのべき乗を用いて、次の各問を証明せよ。

1. 重さ$k = 8$について$\\dim_{\\mathbb{C}} M_8 = 1$かつ$M_8 = \\mathbb{C}\\,\\theta_{E_8}^2$であることを示し、任意の$0 \\ne f \\in M_8$の全零点の位置と位数を決定せよ。また$k = 6, 10$について、もし$0 \\ne f \\in M_k$が存在するならばその全零点の位置と位数が一意に決まり$f(\\infty) \\ne 0$となることを示せ。
2. 任意の$m \\in \\mathbb{Z}_{\\ge 0}$に対する重さ$k = 12m + 2$について、次元上界が$\\dim_{\\mathbb{C}} M_{12m + 2} \\le m$（とくに$m = 0$で$M_2 = \\{0\\}$）へ$1$だけ縮まることを証明せよ。
3. 重さ$k = 12$について、$\\theta_{E_8}^3 \\in M_{12} \\setminus S_{12}$を用いて直和分解

   $$
   M_{12} = \\mathbb{C}\\,\\theta_{E_8}^3 \\oplus S_{12}
   $$

   および次元評価$1 \\le \\dim_{\\mathbb{C}} M_{12} \\le 2,\\ \\dim_{\\mathbb{C}} S_{12} \\le 1$を証明せよ。さらに$0 \\ne g \\in S_{12}$が存在するならば、$g$は上半平面$\\mathbb{H}$上に零点をもたず$\\operatorname{ord}_\\infty(g) = 1$（$a_1(g) \\ne 0$）を満たすことを示せ。

::: details ヒント
1. $\\theta_{E_8}^2 \\in M_8$の非零性と定理 60.2(2)を合わせます。$k = 6, 10$では式 (60.1) の両辺を$6$倍して非負整数解を探します。
2. $k = 12m + 2$が$4$と$6$を法として何に合同かを調べ、問題 60.1 から$\\operatorname{ord}_i(f)$と$\\operatorname{ord}_\\rho(f)$の下界を出して式 (60.1) へ代入します。
3. 任意の$f \\in M_{12}$から$a_0(f)\\theta_{E_8}^3$を引いて尖点形式を作ります。後半は$\\operatorname{ord}_\\infty(g) \\ge 1$を式 (60.1) に入れます。
:::

::: details 解答
1. **重さ$k = 8$の決定**：<!--ref:modular-forms-theta#thm-59-2|第{n}章 定理 {n}.2-->[第59章 定理 59.2](../chapters/ch59-lattice-theta-and-modular-forms.md#thm-59-2)<!--/ref-->と<!--ref:modular-forms-theta#def-59-2|定義 {n}.2-->[定義 59.2](../chapters/ch59-lattice-theta-and-modular-forms.md#def-59-2)<!--/ref-->直後の積の性質より、$\\theta_{E_8}^2 \\in M_8$であり$a_0(\\theta_{E_8}^2) = 1 \\ne 0$である。一方<!--ref:valence-formula-eisenstein#thm-60-2|定理 {n}.2-->[定理 60.2](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-2)<!--/ref-->(2)より$\\dim_{\\mathbb{C}} M_8 \\le \\lfloor 8/12\\rfloor + 1 = 1$ゆえ、$\\dim_{\\mathbb{C}} M_8 = 1$かつ$M_8 = \\mathbb{C}\\,\\theta_{E_8}^2$となる。任意の$0 \\ne f \\in M_8$は$c\\,\\theta_{E_8}^2$（$c \\in \\mathbb{C}^\\times$）と書けるから、定理 60.2(3)より$\\operatorname{ord}_\\infty(f) = 0$であり、$\\mathbb{H}$上の零点集合は軌道$[\\rho]$のみ（$\\operatorname{ord}_\\rho(f) = \\operatorname{ord}_{\\rho + 1}(f) = 2$）である。

   **重さ$k = 6, 10$の零点**：$0 \\ne f \\in M_k$に対し、<!--ref:valence-formula-eisenstein#thm-60-1|定理 {n}.1-->[定理 60.1](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-1)<!--/ref-->の式 (60.1) の両辺を$6$倍すると

   $$
   6\\operatorname{ord}_\\infty(f) + 3\\operatorname{ord}_i(f) + 2\\operatorname{ord}_\\rho(f) + 6\\sum_{[\\tau]}^{\\prime} \\operatorname{ord}_\\tau(f) = \\frac{k}{2}
   $$

   となる。各$\\operatorname{ord}$が非負整数であることから、$k = 6$（右辺$3$）では$\\operatorname{ord}_i(f) = 1$かつ他の全項が$0$（とくに$f(\\infty) \\ne 0$）に限られる。$k = 10$（右辺$5$）では$3\\operatorname{ord}_i(f) + 2\\operatorname{ord}_\\rho(f) = 5$の非負整数解が$\\operatorname{ord}_i(f) = \\operatorname{ord}_\\rho(f) = 1$のみであるため、他の全項は$0$（$f(\\infty) \\ne 0$）と一意に決まる。

2. $0 \\ne f \\in M_{12m + 2}$が存在すると仮定する。$12m + 2 \\equiv 2 \\pmod 4$かつ$12m + 2 \\equiv 2 \\pmod 6$であるから、<!--ex:valence-formula-eisenstein#exr-60-1|問題 {n}.1-->[問題 60.1](#exr-60-1)<!--/ex-->より$\\operatorname{ord}_i(f) \\ge 1$かつ$\\operatorname{ord}_\\rho(f) \\ge 2$が従う。式 (60.1) に代入すれば

   $$
   \\operatorname{ord}_\\infty(f) \\le \\left(m + \\frac{1}{6}\\right) - \\frac{1}{2}\\cdot 1 - \\frac{1}{3}\\cdot 2 = m - 1
   $$

   を得る。よって$m = 0$なら$\\operatorname{ord}_\\infty(f) \\le -1$となり矛盾するため$M_2 = \\{0\\}$である。$m \\ge 1$なら先頭$m$個の係数写像$(a_0, \\dots, a_{m-1})\\colon M_{12m + 2} \\to \\mathbb{C}^m$の核に非零元$f$があれば$\\operatorname{ord}_\\infty(f) \\ge m$となり$\\operatorname{ord}_\\infty(f) \\le m - 1$と矛盾するため、単射性から$\\dim_{\\mathbb{C}} M_{12m + 2} \\le m$を得る。

3. $\\theta_{E_8}^3 \\in M_{12}$は$a_0(\\theta_{E_8}^3) = 1 \\ne 0$ゆえ$\\theta_{E_8}^3 \\notin S_{12}$である。任意の$f \\in M_{12}$に対して$g := f - a_0(f)\\theta_{E_8}^3 \\in M_{12}$とおけば$a_0(g) = 0$すなわち$g \\in S_{12}$となり、また$\\mathbb{C}\\,\\theta_{E_8}^3 \\cap S_{12} = \\{0\\}$ゆえ直和分解$M_{12} = \\mathbb{C}\\,\\theta_{E_8}^3 \\oplus S_{12}$が成り立つ。定理 60.2(2)の$\\dim_{\\mathbb{C}} M_{12} \\le 2$および$\\theta_{E_8}^3 \\ne 0$から$1 \\le \\dim_{\\mathbb{C}} M_{12} \\le 2$、よって$\\dim_{\\mathbb{C}} S_{12} = \\dim_{\\mathbb{C}} M_{12} - 1 \\le 1$を得る。

   さらに$0 \\ne g \\in S_{12}$が存在するとすると$\\operatorname{ord}_\\infty(g) \\ge 1$であり、$k = 12$の式 (60.1) は

   $$
   \\operatorname{ord}_\\infty(g) + \\frac{1}{2}\\operatorname{ord}_i(g) + \\frac{1}{3}\\operatorname{ord}_\\rho(g) + \\sum_{[\\tau]}^{\\prime} \\operatorname{ord}_\\tau(g) = 1
   $$

   となる。各非負項の比較から$\\operatorname{ord}_\\infty(g) = 1$（$a_1(g) \\ne 0$）および全$\\tau \\in \\mathbb{H}$での$\\operatorname{ord}_\\tau(g) = 0$（$\\mathbb{H}$上に零点なし）が直ちに導かれる。$\\blacksquare$
:::

---

<a id="exr-60-3"></a>
### 問題 60.3（証明｜★★★）
<!--ex:lattice-poisson-theta#exr-58-4|第{n}章 問題 {n}.4-->[第58章 問題 58.4](./ex58.md#exr-58-4)<!--/ex-->で調べた$16$次元の直交直和格子$E_8 \\oplus E_8$と比べるため、標準内積$B(x, y) := \\sum_{j=1}^{16} x_j y_j$（$\\lVert x\\rVert^2 := B(x, x)$、標準正規直交基底$e_1, \\dots, e_{16}$）を備えた$\\mathbb{R}^{16}$において、

$$
\\begin{aligned}
D_{16} &:= \\left\\{x = (x_1, \\dots, x_{16}) \\in \\mathbb{Z}^{16} : \\sum_{j=1}^{16} x_j \\in 2\\mathbb{Z}\\right\\}, \\\\
D_{16}^+ &:= D_{16} \\cup (v + D_{16})
\\end{aligned}
$$

（ただし$v := \\bigl(\\frac{1}{2}, \\frac{1}{2}, \\dots, \\frac{1}{2}\\bigr) \\in \\mathbb{R}^{16}$）と定める。次の各問に答えよ。

1. $D_{16}^+$が$\\mathbb{R}^{16}$の偶自己双対格子であることを証明し、<!--ref:modular-forms-theta#thm-59-2|第{n}章 §{n}.2 定理 {n}.2-->[第59章 §59.2 定理 59.2](../chapters/ch59-lattice-theta-and-modular-forms.md#thm-59-2)<!--/ref-->および<!--ref:valence-formula-eisenstein#thm-60-2|§{n}.2 定理 {n}.2-->[§60.2 定理 60.2](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-2)<!--/ref-->（重さ$8$の次元上界$1$）を用いて、すべての$\\tau \\in \\mathbb{H}$で$\\theta_{E_8 \\oplus E_8}(\\tau) = \\theta_{D_{16}^+}(\\tau)$（すなわち任意の$n \\in \\mathbb{Z}_{\\ge 0}$に対し半径$\\sqrt{2n}$の球面上の格子点個数が一致すること）を証明せよ。
2. 格子$L \\subset \\mathbb{R}^{16}$について、二乗長$2$のベクトル全体の集合$R(L) := \\{x \\in L : B(x, x) = 2\\}$を頂点集合とし、$B(x, y) \\ne 0$を満たす相異なる$2$頂点$x, y \\in R(L)$を辺で結んだグラフ$G(L)$を考える。$R(E_8 \\oplus E_8)$と$R(D_{16}^+)$（いずれも要素数$480$）を明示的に決定したうえで、$G(E_8 \\oplus E_8)$は非連結であるのに対し$G(D_{16}^+)$は連結（任意の$2$頂点が長さ$2$以下の道で結ばれる）であることを示し、$E_8 \\oplus E_8$と$D_{16}^+$はユークリッド格子として等長ではないことを証明せよ。

::: details ヒント
1. $2v \\in D_{16}$から$D_{16}^+$が加法群をなすことを確かめ、<!--ref:lattice-poisson-theta#sec-58-5|第{n}章 §{n}.5-->[第58章 §58.5](../chapters/ch58-lattice-poisson-and-theta-series.md#sec-58-5)<!--/ref-->のチェッカーボード格子$D_{16}$の基底を使って$D_{16}^+$の基底と体積$\\operatorname{vol}(D_{16}^+) = 1$を求めます。偶性と<!--ref:lattice-poisson-theta#prop-58-3|第{n}章 命題 {n}.3-->[第58章 命題 58.3](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref-->(1)から自己双対性を導き、$\\theta_{E_8 \\oplus E_8} - \\theta_{D_{16}^+} \\in M_8$の定数項を比べます。
2. $v + D_{16}$の元の二乗長を下から抑えて$R(D_{16}^+)$を決定します。相異なる$2$頂点の非零座標の組が$1$個を共有するかどうかで直接辺か第$3$頂点を経由する長さ$2$の道に分けます。
:::

::: details 解答
1. **$D_{16}^+$の格子性と体積$1$**：$2v = (1, \\dots, 1) \\in \\mathbb{Z}^{16}$は座標和$16 \\in 2\\mathbb{Z}$より$2v \\in D_{16}$を満たす。ゆえに$D_{16}^+ = D_{16} \\cup (v + D_{16})$は加法群をなし（$(v + x) + (v + y) = 2v + x + y \\in D_{16}$、$-(v + x) = v + (-2v - x) \\in v + D_{16}$）、さらに$D_{16}^+ \\subset \\frac{1}{2}\\mathbb{Z}^{16}$ゆえ離散部分群である。

   <!--ref:lattice-poisson-theta#sec-58-5|第{n}章 §{n}.5-->[第58章 §58.5](../chapters/ch58-lattice-poisson-and-theta-series.md#sec-58-5)<!--/ref-->の一般論より$D_{16}$は$d_j := e_j - e_{16}$（$1 \\le j \\le 15$）および$d_{16} := 2e_{16}$を$\\mathbb{Z}$-基底にもち$\\operatorname{vol}(D_{16}) = 2$である。ここで$2v = d_1 + \\cdots + d_{15} + 8d_{16}$（$d_1$の係数$1$）より$d_1 = 2v - \\sum_{j=2}^{15} d_j - 8d_{16}$となるから、$v$の係数の偶奇分けにより$(v, d_2, \\dots, d_{16})$は$D_{16}^+$の$\\mathbb{Z}$-基底をなす。その表現行列の第$1$行は$(\\frac{1}{2}, 0, \\dots, 0)$、第$2$〜$16$行・第$2$〜$16$列の小行列は対角成分$(1, \\dots, 1, 2)$の下三角行列であるから、第$1$行展開より$\\operatorname{vol}(D_{16}^+) = \\frac{1}{2}\\cdot 2 = 1$を得る。

   **偶性と自己双対性**：任意の$z \\in D_{16}^+$の二乗長を調べる。$z \\in D_{16}$なら$z_j^2 \\equiv z_j \\pmod 2$より$B(z, z) \\equiv \\sum_{j=1}^{16} z_j \\equiv 0 \\pmod 2$である。$z = v + x$（$x \\in D_{16}$）なら$B(v, v) = 16 \\cdot \\frac{1}{4} = 4$および$B(v, x) = \\frac{1}{2}\\sum_{j=1}^{16} x_j \\in \\mathbb{Z}$ゆえ

   $$
   B(z, z) = B(v, v) + 2B(v, x) + B(x, x) \\in 2\\mathbb{Z}
   $$

   となる。よって$D_{16}^+$は偶格子（とくに整格子）かつ$\\operatorname{vol}(D_{16}^+) = 1$であり、<!--ref:lattice-poisson-theta#prop-58-3|第{n}章 命題 {n}.3-->[第58章 命題 58.3](../chapters/ch58-lattice-poisson-and-theta-series.md#prop-58-3)<!--/ref-->(1)から自己双対格子（$(D_{16}^+)^\\vee = D_{16}^+$）である。

   **テータ級数の一致**：<!--ex:lattice-poisson-theta#exr-58-4|第{n}章 問題 {n}.4-->[第58章 問題 58.4](./ex58.md#exr-58-4)<!--/ex-->より$E_8 \\oplus E_8$も階数$16$の偶自己双対格子であるから、<!--ref:modular-forms-theta#thm-59-2|第{n}章 定理 {n}.2-->[第59章 定理 59.2](../chapters/ch59-lattice-theta-and-modular-forms.md#thm-59-2)<!--/ref-->(2)より$\\theta_{E_8 \\oplus E_8},\\ \\theta_{D_{16}^+} \\in M_8$であり、ともに定数項$1$をもつ。<!--ref:valence-formula-eisenstein#thm-60-2|定理 {n}.2-->[定理 60.2](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-2)<!--/ref-->(2)より$\\dim_{\\mathbb{C}} M_8 \\le 1$（$\\Phi_8$が単射）であるため、$a_0(\\theta_{E_8 \\oplus E_8} - \\theta_{D_{16}^+}) = 0$からすべての$\\tau \\in \\mathbb{H}$で$\\theta_{E_8 \\oplus E_8}(\\tau) = \\theta_{D_{16}^+}(\\tau)$が従い、$u = e(\\tau)$展開の係数の一致より全$n \\in \\mathbb{Z}_{\\ge 0}$で球面$B(z, z) = 2n$上の格子点個数が一致する。

2. **等長写像によるグラフの保存**：$L_1, L_2 \\subset \\mathbb{R}^{16}$の間に線形等長写像$\\Phi\\colon \\mathbb{R}^{16} \\to \\mathbb{R}^{16}$（$\\Phi(L_1) = L_2$かつ$B(\\Phi(x), \\Phi(y)) = B(x, y)$）があれば、$\\Phi$は$R(L_1)$から$R(L_2)$へのグラフ同型を誘導するため、連結性などのグラフの性質が保たれる。

   **$R(E_8 \\oplus E_8)$と$G(E_8 \\oplus E_8)$の非連結性**：$E_8$は偶正定値格子ゆえ非零元の二乗長は$2$以上である。したがって$(x, y) \\in E_8 \\oplus E_8$が$B(x, x) + B(y, y) = 2$を満たすのは$(x \\in R(E_8),\\, y = 0)$または$(x = 0,\\, y \\in R(E_8))$に限られ、<!--ref:lattice-poisson-theta#thm-58-4|第{n}章 定理 {n}.4-->[第58章 定理 58.4](../chapters/ch58-lattice-poisson-and-theta-series.md#thm-58-4)<!--/ref-->より$\\#R(E_8) = 240$ゆえ

   $$
   R(E_8 \\oplus E_8) = \\bigl(R(E_8) \\times \\{0\\}\\bigr) \\sqcup \\bigl(\\{0\\} \\times R(E_8)\\bigr) \\qquad \\bigl(\\#R(E_8 \\oplus E_8) = 480\\bigr)
   $$

   となる。$(x, 0)$と$(0, y)$の内積は常に$0$であるため$2$つの非空集合間に辺はなく、$G(E_8 \\oplus E_8)$は非連結である。

   **$R(D_{16}^+)$の決定と$G(D_{16}^+)$の連結性**：任意の$z \\in v + D_{16}$は各成分が$\\mathbb{Z} + \\frac{1}{2}$に属するため$\\lvert z_j\\rvert \\ge \\frac{1}{2}$であり、$\\lVert z\\rVert^2 \\ge 16 \\cdot \\frac{1}{4} = 4 > 2$となる。ゆえに$R(D_{16}^+) \\subset D_{16} \\subset \\mathbb{Z}^{16}$であり、整数平方和が$2$になるのは

   $$
   R(D_{16}^+) = \\bigl\\{\\varepsilon_1 e_i + \\varepsilon_2 e_j : 1 \\le i < j \\le 16,\\ \\varepsilon_1, \\varepsilon_2 \\in \\{\\pm 1\\}\\bigr\\}
   $$

   （要素数$\\binom{16}{2}\\cdot 2^2 = 480$）に限られる。

   相異なる任意の$2$頂点$u = \\varepsilon_1 e_i + \\varepsilon_2 e_j$（支え$S(u) := \\{i, j\\}$）と$w = \\eta_1 e_k + \\eta_2 e_l$（支え$S(w) := \\{k, l\\}$）をとり、$c := \\#(S(u) \\cap S(w)) \\in \\{0, 1, 2\\}$で分ける。
   - **$c = 1$のとき**：唯一の共通添字を$h$（$S(u) \\cap S(w) = \\{h\\}$）とおけば$B(u, w) = u_h w_h = \\pm 1 \\ne 0$ゆえ長さ$1$の辺で結ばれる。
   - **$c = 2$のとき**：$S(u) = S(w) = \\{i, j\\}$ゆえ$m \\notin \\{i, j\\}$を選び$z := e_i + e_m \\in R(D_{16}^+)$とおくと、$S(u) \\cap S(z) = S(w) \\cap S(z) = \\{i\\}$より道$u - z - w$（長さ$2$）で結ばれる。
   - **$c = 0$のとき**：$i, j, k, l$が相異なるため$z := e_i + e_k \\in R(D_{16}^+)$とおくと、$S(u) \\cap S(z) = \\{i\\}$かつ$S(w) \\cap S(z) = \\{k\\}$より道$u - z - w$（長さ$2$）で結ばれる。

   またたとえば$e_1 + e_2$と$e_3 + e_4$は直交して距離$2$であるから、$G(D_{16}^+)$は連結（直径$2$）である。よって$G(E_8 \\oplus E_8)$と$G(D_{16}^+)$はグラフとして同型でなく、$E_8 \\oplus E_8$と$D_{16}^+$はユークリッド格子として等長ではない。$\\blacksquare$
:::

---

<a id="exr-60-4"></a>
### 問題 60.4（証明・計算｜★★☆）
<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(3)で構成した判別式形式$\\Delta \\in S_{12}$（$\\Gamma := \\mathrm{SL}_2(\\mathbb{Z}),\\ M_k := M_k(\\Gamma),\\ S_k := S_k(\\Gamma)$）を用いて、次の各問に答えよ。

1. 任意の整数$k \\in \\mathbb{Z}$に対し、$\\Delta$を掛ける写像$\\mu_\\Delta\\colon M_{k - 12} \\to S_k$、$\\mu_\\Delta(g) := \\Delta g$が$\\mathbb{C}$-線形同型であることを証明せよ。
2. すべての偶数$0 \\le k \\le 26$に対する$\\dim_{\\mathbb{C}} M_k$と$\\dim_{\\mathbb{C}} S_k$を決定せよ。さらに整数$k \\in \\mathbb{Z}$全体の中で$\\dim_{\\mathbb{C}} S_k \\ge 2$となる最小の重さが$k = 24$であり、このとき$S_{24}$の基底として$\\Delta E_4^3,\\ \\Delta^2$がとれ、$k = 26$では再び$1$次元へ戻ることを示せ。

::: details ヒント
1. $\\mathbb{H}$上での$\\Delta$の無零点性から単射性が従います。全射性は$u = e(\\tau)$の単位開円板上で$\\widetilde{f}(u)$と$\\widetilde{\\Delta}(u)$をともに$u$で割った比を考えます。
2. $k < 0$、奇数$k$、$k = 2$で$M_k = \\{0\\}$となること、$k \\ge 4$での$M_k = \\mathbb{C}E_k \\oplus S_k$、および(1)の同型を順に組み合わせます。
:::

::: details 解答
1. $g \\in M_{k - 12}$に対し、$\\Delta g$は$\\mathbb{H}$上正則であり、任意の$\\gamma = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\Gamma$で

   $$
   \\begin{aligned}
   (\\Delta g)(\\gamma\\tau)
   &= (c\\tau + d)^{12}\\Delta(\\tau)\\,(c\\tau + d)^{k - 12}g(\\tau) \\\\
   &= (c\\tau + d)^k(\\Delta g)(\\tau)
   \\end{aligned}
   $$

   を満たす。$u = e(\\tau)$に対して$\\widetilde{\\Delta}(u)\\widetilde{g}(u)$は$D(0, 1)$上正則かつ$\\widetilde{\\Delta}(0) = 0$ゆえ$u = 0$で消えるため$\\Delta g \\in S_k$であり、積の定義から$\\mu_\\Delta$は$\\mathbb{C}$-線形写像である。

   <!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(3)より$\\mathbb{H}$全体で$\\Delta(\\tau) \\ne 0$である。$\\Delta g = 0$なら$\\Delta(\\tau)$で割って$g = 0$となるため$\\mu_\\Delta$は単射である。

   逆に任意の$f \\in S_k$をとり、$g(\\tau) := f(\\tau)/\\Delta(\\tau)$とおく。$\\Delta$は$\\mathbb{H}$上無零点ゆえ$g$は$\\mathbb{H}$上正則であり、変換則からすべての$\\gamma \\in \\Gamma$で$g(\\gamma\\tau) = (c\\tau + d)^{k - 12}g(\\tau)$を満たす。$D(0, 1)$上の正則展開を$\\widetilde{f}(u) = \\sum_{n=1}^\\infty a_f(n)u^n$および$\\widetilde{\\Delta}(u) = u + \\sum_{n=2}^\\infty a_\\Delta(n)u^n$と書くと、$\\widetilde{f}_1(u) := \\sum_{n=1}^\\infty a_f(n)u^{n - 1}$と$\\widetilde{\\Delta}_1(u) := 1 + \\sum_{n=2}^\\infty a_\\Delta(n)u^{n - 1}$はともに$D(0, 1)$上正則である。

   ここで写像$\\tau \\mapsto u = e(\\tau)$は$\\mathbb{H}$から穿孔円板$D^*(0, 1)$への全射（<!--ref:modular-forms-theta#lem-59-1|第{n}章 補題 {n}.1-->[第59章 補題 59.1](../chapters/ch59-lattice-theta-and-modular-forms.md#lem-59-1)<!--/ref-->(2)）であり、$\\mathbb{H}$上$\\Delta(\\tau) \\ne 0$ゆえ$D^*(0, 1)$全体で$\\widetilde{\\Delta}(u) \\ne 0$（したがって$\\widetilde{\\Delta}_1(u) \\ne 0$）が成り立つ。さらに$\\widetilde{\\Delta}_1(0) = 1 \\ne 0$ゆえ$\\widetilde{\\Delta}_1$は$D(0, 1)$全体で零点をもたない。よって商$\\widetilde{g}(u) := \\widetilde{f}_1(u)/\\widetilde{\\Delta}_1(u)$は$D(0, 1)$上正則で$\\widetilde{g}(e(\\tau)) = g(\\tau)$を満たすため、$g \\in M_{k - 12}$かつ$\\mu_\\Delta(g) = f$となり全射性も従う。$\\blacksquare$

2. <!--ref:valence-formula-eisenstein#thm-60-2|第{n}章 定理 {n}.2-->[第60章 定理 60.2](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-2)<!--/ref-->(1), (2)より、負の重さ$k < 0$、すべての奇数$k$、および$k = 2$で$S_k \\subseteq M_k = \\{0\\}$（$\\dim_{\\mathbb{C}} S_k = \\dim_{\\mathbb{C}} M_k = 0$）である。また$k = 0$では$\\dim_{\\mathbb{C}} M_0 \\le 1$かつ$1 \\in M_0$より$\\dim_{\\mathbb{C}} M_0 = 1,\\ \\dim_{\\mathbb{C}} S_0 = 0$となる。偶数$k \\ge 4$では<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(1)の直和分解から$\\dim_{\\mathbb{C}} M_k = 1 + \\dim_{\\mathbb{C}} S_k$、また(1)から$\\dim_{\\mathbb{C}} S_k = \\dim_{\\mathbb{C}} M_{k - 12}$が成り立つ。$k = 4$から順に計算すると次表を得る。

   | 偶数$k$ | $\\dim_{\\mathbb{C}} S_k$ | $\\dim_{\\mathbb{C}} M_k$ |
   | :--- | :--- | :--- |
   | $0$ | $0$ | $1$ |
   | $2$ | $0$ | $0$ |
   | $4, 6, 8, 10$ | $0$ | $1$ |
   | $12$ | $1$ | $2$ |
   | $14$ | $0$ | $1$ |
   | $16, 18, 20, 22$ | $1$ | $2$ |
   | $24$ | $2$ | $3$ |
   | $26$ | $1$ | $2$ |

   表および負・奇数重さでの消滅により、整数$k < 24$ではすべて$\\dim_{\\mathbb{C}} S_k \\le 1$であり、$\\dim_{\\mathbb{C}} S_k \\ge 2$となる最小の重さは$k = 24$（$\\dim_{\\mathbb{C}} S_{24} = \\dim_{\\mathbb{C}} M_{12} = 2$）である。このとき$\\Delta E_4^3 = u + \\cdots$と$\\Delta^2 = u^2 + \\cdots$は$S_{24}$に属し先頭次数が異なるため線形独立であり、$\\dim_{\\mathbb{C}} S_{24} = 2$より$S_{24}$の基底をなす。また$k = 26$では$\\dim_{\\mathbb{C}} S_{26} = \\dim_{\\mathbb{C}} M_{14} = 1$に戻る。$\\blacksquare$
:::

---

<a id="exr-60-5"></a>
### 問題 60.5（ラマヌジャンの表を再現する｜★★★）
モジュラー形式空間の次元を用いて、ラマヌジャンの1916年の論文[\`[Ram1916]\`](../references/bibliography.md#bib-ram1916) Table 1 の第$4$式・第$6$式（原著の記号$Q, R$は本書の$E_4, E_6$にあたる）を再現し、そこからさらに本問でタウ関数の合同式を導く（ポアンカレ級数・$\\Delta$の無限積表示・ベルヌーイ数$B_{12}$は使わない）。タウ関数$\\tau(n)$との混同を避けるため、本問では上半平面の変数を$z \\in \\mathbb{H}$、$u = e(z) = e^{2\\pi i z}$と記す。

1. 重さ$8$の正規化アイゼンシュタイン級数$E_8(z)$（$8$次元格子$E_8$とは別）について$E_4(z)^2 = E_8(z)$を示し、$E_8(z) = 1 + c_8\\sum_{n=1}^\\infty \\sigma_7(n)u^n$の係数$c_8$と$\\zeta(8)$の値を求めよ。さらにすべての$n \\in \\mathbb{N}$に対する畳み込み恒等式

   $$
   \\sum_{m=1}^{n - 1} \\sigma_3(m)\\sigma_3(n - m)
   = \\frac{\\sigma_7(n) - \\sigma_3(n)}{120}
   $$

   を導け（$n = 1$の左辺は空和$0$と規約する）。
2. $\\Delta(z) = \\sum_{n=1}^\\infty \\tau(n)u^n$（$\\tau(1) = 1,\\ \\tau(2) = -24$）、および$E_{12}(z) = 1 + c_{12}\\sum_{n=1}^\\infty \\sigma_{11}(n)u^n$とおく。$E_4(z)^3 = E_{12}(z) + \\alpha\\Delta(z)$を満たす定数$c_{12}, \\alpha$を求め、さらに$\\Delta(z)$を消去して

   $$
   441\\,E_4(z)^3 + 250\\,E_6(z)^2
   = 691 + 65520\\sum_{n=1}^\\infty \\sigma_{11}(n)u^n
   $$

   を導け。
3. $A(u) := \\sum_{n=1}^\\infty \\sigma_3(n)u^n$、$B(u) := \\sum_{n=1}^\\infty \\sigma_5(n)u^n$を用いて$\\Delta(z)$を$A(u), B(u)$の多項式で表し、すべての$n \\in \\mathbb{N}$に対し$\\tau(n) \\in \\mathbb{Z}$であることを証明せよ。
4. 2と3から、すべての$n \\in \\mathbb{N}$に対してラマヌジャンの合同式

   $$
   \\tau(n) \\equiv \\sigma_{11}(n) \\pmod{691}
   $$

   を証明し、$n = 2$で両辺を直接検算せよ。

::: details ヒント
1. $E_4^2, E_8 \\in M_8$と$S_8 = \\{0\\}$から一致を示し、$E_4(z)^2$の展開と$c_8$の定義式を比べます。
2. $E_4^3 - E_{12} = \\alpha\\Delta$の$u, u^2$係数から$c_{12}, \\alpha$を決め、$1728\\Delta = E_4^3 - E_6^2$で$\\Delta$を消去します。
3. $\\Delta = (E_4^3 - E_6^2)/1728$へ$E_4 = 1 + 240A,\\ E_6 = 1 - 504B$を代入し、分数係数の分子が法$4$・法$3$で割り切れることを確かめます。
4. 2の途中で得る$691 E_4^3$の表示から$u^n$係数を法$691$で比べ、$\\gcd(65520, 691) = 1$を用います。
:::

::: details 解答
1. $E_4 \\in M_4$より$E_4^2 \\in M_8$であり、<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(1)より$E_8 \\in M_8$である（なお<!--ex:lattice-poisson-theta#exr-58-4|第{n}章 問題 {n}.4-->[第58章 問題 58.4](./ex58.md#exr-58-4)<!--/ex-->の$\\theta_{E_8 \\oplus E_8} = \\theta_{E_8}^2$とも一致する）。両者の定数項はともに$1$ゆえ$E_4^2 - E_8 \\in S_8$となり、<!--ref:valence-formula-eisenstein#thm-60-2|第{n}章 定理 {n}.2-->[第60章 定理 60.2](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-2)<!--/ref-->(1)の$S_8 = \\{0\\}$から$E_4(z)^2 = E_8(z)$が従う。

   $A(u) = \\sum_{n=1}^\\infty \\sigma_3(n)u^n$と$E_4(z) = 1 + 240A(u)$の$D(0, 1)$上の絶対収束展開を比べると、

   $$
   \\begin{aligned}
   E_4(z)^2
   &= 1 + 480\\sum_{n=1}^\\infty \\sigma_3(n)u^n \\\\
   &\\quad + 57600\\sum_{n=2}^\\infty \\left(\\sum_{m=1}^{n - 1}\\sigma_3(m)\\sigma_3(n - m)\\right)u^n, \\\\
   E_8(z)
   &= 1 + c_8\\sum_{n=1}^\\infty \\sigma_7(n)u^n.
   \\end{aligned}
   $$

   $u^1$係数から$c_8 = 480$が定まり、<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(1)の$c_8 = \\frac{(2\\pi)^8}{7!\\,\\zeta(8)} = \\frac{16\\pi^8}{315\\,\\zeta(8)}$を解けば$\\zeta(8) = \\frac{16\\pi^8}{315 \\cdot 480} = \\frac{\\pi^8}{9450}$を得る。さらに$u^n$係数で$480\\sigma_7(n) = 480\\sigma_3(n) + 57600\\sum_{m=1}^{n - 1}\\sigma_3(m)\\sigma_3(n - m)$となり、$480\\sigma_3(n)$を移項して両辺を$57600$で割れば目的の畳み込み恒等式が従う。

2. $E_4^3, E_{12} \\in M_{12}$の定数項はともに$1$ゆえ$E_4^3 - E_{12} \\in S_{12} = \\mathbb{C}\\Delta$（<!--ref:valence-formula-eisenstein#thm-60-3|第{n}章 定理 {n}.3-->[第60章 定理 60.3](../chapters/ch60-valence-formula-and-eisenstein-series.md#thm-60-3)<!--/ref-->(3)）であり、ある定数$\\alpha \\in \\mathbb{C}$で$E_4(z)^3 = E_{12}(z) + \\alpha\\Delta(z)$と書ける。$E_4(z)^3 = 1 + 720u + 179280u^2 + \\cdots$、$\\Delta(z) = u - 24u^2 + \\cdots$、$\\sigma_{11}(1) = 1,\\ \\sigma_{11}(2) = 1 + 2^{11} = 2049$から、$u, u^2$の係数を比べて

   $$
   \\begin{cases}
   c_{12} + \\alpha = 720, \\\\
   2049\\,c_{12} - 24\\alpha = 179280
   \\end{cases}
   $$

   を得る。第$1$式の$24$倍を第$2$式に加えると$2073\\,c_{12} = 196560$、$3$で割って$691\\,c_{12} = 65520$となり、

   $$
   \\begin{aligned}
   c_{12} &= \\frac{65520}{691}, \\\\
   \\alpha &= 720 - \\frac{65520}{691} = \\frac{432000}{691}
   \\end{aligned}
   $$

   が定まる。両辺に$691$を掛けると

   $$
   691\\,E_4(z)^3
   = 691 + 65520\\sum_{n=1}^\\infty \\sigma_{11}(n)u^n + 432000\\Delta(z)
   $$

   となる。ここに$432000 = 250 \\cdot 1728$と$1728\\Delta = E_4^3 - E_6^2$を代入し、$250 E_4^3$を左辺へ移項すれば$441\\,E_4(z)^3 + 250\\,E_6(z)^2 = 691 + 65520\\sum_{n=1}^\\infty \\sigma_{11}(n)u^n$が得られる。

3. $E_4 = 1 + 240A,\\ E_6 = 1 - 504B$を$\\Delta = (E_4^3 - E_6^2)/1728$へ代入すると、分子は

   $$
   \\begin{aligned}
   (1 + 240A)^3 - (1 - 504B)^2
   &= 720A + 1008B + 172800A^2 \\\\
   &\\quad + 13824000A^3 - 254016B^2
   \\end{aligned}
   $$

   となる。各項を$1728$で割って

   $$
   \\Delta(z)
   = \\frac{5A + 7B}{12} + 100A^2 + 8000A^3 - 147B^2
   $$

   を得る。$A, B$は整数係数べき級数ゆえ後半$3$項の係数は整数である。また$\\frac{5A + 7B}{12}$の$u^n$係数は$\\sum_{d \\mid n}\\frac{d^3(5 + 7d^2)}{12}$である。各$d \\in \\mathbb{N}$で、法$4$では$2 \\mid d$なら$4 \\mid d^3$、$2 \\nmid d$なら$d^2 \\equiv 1 \\pmod 4$より$5 + 7d^2 \\equiv 0 \\pmod 4$となり、法$3$でも$3 \\mid d$なら$3 \\mid d^3$、$3 \\nmid d$なら$d^2 \\equiv 1 \\pmod 3$より$5 + 7d^2 \\equiv 0 \\pmod 3$となる。$\\gcd(3, 4) = 1$より$12 \\mid d^3(5 + 7d^2)$ゆえ全$n \\in \\mathbb{N}$で$\\tau(n) \\in \\mathbb{Z}$である。

4. $E_4(z) = 1 + 240A(u)$は整数係数べき級数ゆえ$691 E_4(z)^3$の$u^n$（$n \\ge 1$）の係数はすべて$691$の倍数である。2の等式$691 E_4(z)^3 = 691 + 65520\\sum \\sigma_{11}(n)u^n + 432000\\Delta(z)$の$u^n$係数を比べ、3の$\\tau(n) \\in \\mathbb{Z}$と$432000 + 65520 = 720 \\times 691$を用いれば、

   $$
   65520\\bigl(\\sigma_{11}(n) - \\tau(n)\\bigr) \\equiv 0 \\pmod{691}
   $$

   が従う。ユークリッドの互除法で$65520 = 691 \\cdot 94 + 566$、$691 = 566 + 125$、$566 = 125 \\cdot 4 + 66$、$125 = 66 + 59$、$66 = 59 + 7$、$59 = 7 \\cdot 8 + 3$、$7 = 3 \\cdot 2 + 1$となるため$\\gcd(65520, 691) = 1$であり、<!--ref:arithmetic-abel#lem-2-1|第{n}章 補題 {n}.1-->[第2章 補題 2.1](../chapters/ch02-arithmetic-and-abel-summation.md#lem-2-1)<!--/ref-->より$\\tau(n) \\equiv \\sigma_{11}(n) \\pmod{691}$を得る。とくに$n = 2$では$\\tau(2) = -24$、$\\sigma_{11}(2) = 1 + 2^{11} = 2049$であり、$2049 - (-24) = 2073 = 3 \\times 691$と一致する。なお[\`[Ram1916]\`](../references/bibliography.md#bib-ram1916) Table 1 と対応するのは1・2で再現した第$4$式・第$6$式であり、本問では$M_8, S_{12}$の$1$次元性からこの$2$式を導いたうえで、3の$\\tau(n) \\in \\mathbb{Z}$と組み合わせて法$691$の合同式を得た。$\\blacksquare$
:::
`,n={};export{n as figures,a as rawExerciseMarkdown,$ as rawMarkdown};
