# 第<!--chnum:lattice-theta-poincare-->46<!--/chnum-->章 モジュラー形式は何を決めるか——$E_8$格子の点数とポアンカレ級数

<!--ch:modular-forms-theta-->[第45章](../outline.md#ch-modular-forms-theta)<!--/ch-->（<!--ref:modular-forms-theta#thm-45-3|定理 {n}.3-->[定理 45.3](../outline.md#ch-modular-forms-theta)<!--/ref-->）で確かめたように、$8$次元ユークリッド空間内の偶ユニモジュラー格子$E_8$には、長さの二乗$\langle v, v\rangle = 2$をもつ最短の非零格子ベクトルがちょうど$240$本存在する。では、その次の球殻である長さの二乗$4$、$6$、一般に$2n$（$n \in \mathbb{N}$）の格子点はそれぞれ何本あるだろうか。

$8$個の座標の整数組と半整数組を直接場合分けして数える計算は、$2n = 4$や$2n = 6$へ進むだけで組合せが急増する。ところがその母関数である格子テータ級数$\theta_{E_8}(\tau) = 1 + 240\,e(\tau) + \cdots$は、<!--ref:modular-forms-theta#thm-45-5|第{n}章 定理 {n}.5-->[第45章 定理 45.5](../outline.md#ch-modular-forms-theta)<!--/ref-->により重さ$4$のモジュラー形式空間$M_4(\mathrm{SL}_2(\mathbb{Z}))$に属している。

この変換則だけから、どれほど多くの係数が縛られるのだろうか。本章の到達点として、定数項$1$と最初の係数$240$というわずか$2$個の値だけで全係数$r_{E_8}(n) = 240\,\sigma_3(n)$（たとえば$2n = 4$で$2160$本、$2n = 6$で$6720$本）が一意に決まることを証明する。さらに、先頭係数の比較だけでは届かない高次の重さ$k \ge 12$の**尖点形式**（カスプ形式、cusp form）に対し、ピーターソン内積とポアンカレ級数の開展（unfolding）を用いて任意の番号$m$のフーリエ係数を内積で取り出す方法を確立する。

---

<a id="sec-46-1"></a>
## §46.1 重さと有限次元性

::: prereq
### 孤立特異点の分類と偏角の原理 | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:argument-products#thm-9-1|第{n}章 §{n}.2 定理 {n}.1-->[第9章 §9.2 定理 9.1](./ch09-argument-principle-and-rouche.md#thm-9-1)<!--/ref-->
有界な孤立特異点の正則補完、零点・極の位数$\operatorname{ord}_a(f)$、および対数微分の周回積分による零点計数公式。

### モジュラー群の上半平面作用と基本領域 | <!--ref:modular-forms-theta#lem-45-3|第{n}章 補題 {n}.3-->[第45章 補題 45.3](../outline.md#ch-modular-forms-theta)<!--/ref-->・<!--ref:modular-forms-theta#thm-45-4|定理 {n}.4-->[定理 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->
上半平面$\mathbb{H}$への一次分数作用、生成元$S, T$、および基本領域$\mathcal{F}$の軌道構造と境界の貼り合わせ。

### スラッシュ作用素とモジュラー形式・尖点形式 | <!--ref:modular-forms-theta#lem-45-4|第{n}章 補題 {n}.4-->[第45章 補題 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->・<!--ref:modular-forms-theta#def-45-8|定義 {n}.8-->[定義 45.8](../outline.md#ch-modular-forms-theta)<!--/ref-->
重さ$k$のスラッシュ作用素、無限遠点での正則性とフーリエ展開、および$M_k(\mathrm{SL}_2(\mathbb{Z})), S_k(\mathrm{SL}_2(\mathbb{Z}))$の定義。
:::

次数$d$の多項式が重み付きの零点総数$d$をもち先頭$d + 1$個の係数で決まるように、重さ$k$のモジュラー形式$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$でも零点の個数に制限が課されるのではないか。無限に広い上半平面$\mathbb{H} := \{\tau \in \mathbb{C} : \operatorname{Im}(\tau) > 0\}$上の関数であっても、$\mathrm{SL}_2(\mathbb{Z})$の対称性により基本領域$\mathcal{F}$の上だけで値が見え、境界の対になる辺が変換則で結び付いている。ここでは**ドン・ザギエ**（Don Zagier）の講義録[`[ZagMF]`](../references/bibliography.md#bib-zagmf) Proposition 2 に従い、境界を1周する対数微分の積分から零点の位数公式と空間$M_k(\mathrm{SL}_2(\mathbb{Z}))$の有限次元性を証明する。

まず無限遠点と基本領域の境界点での振る舞いを正確に固定しよう。変数$\tau = x + iy \in \mathbb{H}$（$x \in \mathbb{R},\ y > 0$）に対し、局所変数$u := e(\tau) = e^{2\pi i\tau}$を考える。このとき$\lvert u\rvert = e^{-2\pi y} \in (0, 1)$であり、$x$が長さ$1$の区間を動く間に$u$は原点中心の半径$e^{-2\pi y}$の円周を$1$周するため、写像$\tau \mapsto u$は$\mathbb{H}$を穿孔単位円板$D^*(0, 1) = \{u \in \mathbb{C} : 0 < \lvert u\rvert < 1\}$の上へ写す。とくに半平面$\{\tau \in \mathbb{H} : \operatorname{Im}(\tau) > Y\}$（$Y > 0$）は穿孔円板$D^*(0, e^{-2\pi Y})$に正確に対応する。

重さ$k \in \mathbb{Z}$のモジュラー形式$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$は$f(\tau + 1) = f(\tau)$を満たすため、$\widetilde{f}(e(\tau)) := f(\tau)$によって$D^*(0, 1)$上に一価の正則関数$\widetilde{f}$が定まる（<!--ref:modular-forms-theta#lem-45-4|第{n}章 補題 {n}.4-->[第45章 補題 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->・<!--ref:modular-forms-theta#def-45-8|定義 {n}.8-->[定義 45.8](../outline.md#ch-modular-forms-theta)<!--/ref-->）。さらに無限遠点での正則性により$\widetilde{f}$は原点$u = 0$を除去可能特異点として補完でき、開円板$D(0, 1)$全体で正則なべき級数展開

$$
\widetilde{f}(u) = \sum_{n=0}^{\infty} a_f(n)\,u^n \qquad (\lvert u\rvert < 1)
$$

（すなわち$\mathbb{H}$上で$f(\tau) = \sum_{n=0}^{\infty} a_f(n)\,e(n\tau)$）をもつ。

次に<!--ref:modular-forms-theta#def-45-7|第{n}章 定義 {n}.7-->[第45章 定義 45.7](../outline.md#ch-modular-forms-theta)<!--/ref-->および<!--ref:modular-forms-theta#fig-45-01|第{n}章 図 {n}.1-->[第45章 図 45.1](../outline.md#ch-modular-forms-theta)<!--/ref-->で定めた基本領域$\mathcal{F} = \{\tau \in \mathbb{H} : \lvert\operatorname{Re}(\tau)\rvert \le \frac{1}{2},\ \lvert\tau\rvert \ge 1\}$の特別な境界点を記す。基本領域の左下の角にあたる複素数<!--mn:mn-46-1-->を

$$
\rho := e\!\left(\frac{1}{3}\right) = -\frac{1}{2} + i\frac{\sqrt{3}}{2}
$$

とおく。このとき$\rho^2 + \rho + 1 = 0$かつ$\lvert\rho\rvert = 1$であり、右下の角は$\rho + 1 = \frac{1}{2} + i\frac{\sqrt{3}}{2} = -\overline{\rho} = e(\frac{1}{6})$、単位円弧の中点は$i$である。

::: margin mn-46-1 | 記号$\rho$と非自明零点の区別 | 基本領域の左下の角にあたる複素数
本書の前半で$\rho = \beta + i\gamma$はゼータ関数や$L$関数の非自明零点を表しましたが、本章と第VII部では$e(1/3) = -\frac{1}{2} + i\frac{\sqrt{3}}{2}$を指す基本領域の端点として用います。文脈がモジュラー形式であるかゼータ関数であるかで区別します。
:::

恒等的に$0$でないモジュラー形式$f$に対し、各点と無限遠点における零点の重複度を定義しよう。

<a id="def-46-1"></a>
> **定義 46.1（モジュラー形式の零点位数$v_\tau(f)$と無限遠位数$v_\infty(f)$）**
> $k \in \mathbb{Z}$とし、$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$は恒等的に$0$でない（$f \not\equiv 0$）とする。
>
> 1. 各点$\tau_0 \in \mathbb{H}$に対し、<!--ref:argument-products#def-9-1|第{n}章 定義 {n}.1-->[第9章 定義 9.1](./ch09-argument-principle-and-rouche.md#def-9-1)<!--/ref-->の位数を用いて$v_{\tau_0}(f) := \operatorname{ord}_{\tau_0}(f) \in \mathbb{Z}_{\ge 0}$と定める（$f(\tau_0) \ne 0$なら$0$、$m$位の零点なら$m$）。
> 2. 無限遠点$\infty$での位数を、$D(0, 1)$上正則な展開$\widetilde{f}(u) = \sum_{n=0}^{\infty} a_f(n)u^n$の原点$u = 0$における位数として
>
>    $$
>    v_\infty(f) := \operatorname{ord}_0(\widetilde{f}) = \min\bigl\{n \in \mathbb{Z}_{\ge 0} : a_f(n) \ne 0\bigr\} \in \mathbb{Z}_{\ge 0}
>    $$
>
>    と定める。とくに$f$が尖点形式（カスプ形式）であることは$v_\infty(f) \ge 1$と同値である。

偏角の原理を基本領域の境界へ適用する前に、零点の軌道不変性・安定化群の位数・境界をくりぬく小円弧の積分極限という$3$つの事実を独立の補題として証明しておく。ここで$\mathrm{SL}_2(\mathbb{Z})$の生成元は<!--ref:modular-forms-theta#thm-45-4|第{n}章 定理 {n}.4-->[第45章 定理 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->の$S := \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$、$T := \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$であり、$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対し保型因子を$j(\gamma, \tau) := c\tau + d$と記す。

<a id="lem-46-1"></a>
> **補題 46.1（軌道上の位数不変性・安定化群の位数・小円弧の対数微分積分）**
> 1. $k \in \mathbb{Z}$、$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$、$f \not\equiv 0$とする。任意の$\gamma \in \mathrm{SL}_2(\mathbb{Z})$と$\tau_0 \in \mathbb{H}$に対し$v_{\gamma\tau_0}(f) = v_{\tau_0}(f)$が成り立つ。またある高さ$Y_0 > \frac{\sqrt{3}}{2}$が存在して$\operatorname{Im}(\tau) \ge Y_0$の領域に$f$の零点はなく、$\mathbb{H}$内の$f$の零点がなす$\mathrm{SL}_2(\mathbb{Z})$軌道は有限個に限られる。
> 2. 商群$\mathrm{PSL}_2(\mathbb{Z}) := \mathrm{SL}_2(\mathbb{Z})/\{\pm I\}$（元を$[\gamma]$と記す）の$\mathbb{H}$への作用において、各$\tau_0 \in \overline{\mathcal{F}}$の安定化群$\overline{\Gamma}_{\tau_0} := \{[\gamma] \in \mathrm{PSL}_2(\mathbb{Z}) : \gamma\tau_0 = \tau_0\}$は
>
>    $$
>    \#\overline{\Gamma}_i = 2, \qquad \#\overline{\Gamma}_\rho = \#\overline{\Gamma}_{\rho + 1} = 3,
>    $$
>
>    かつ$\tau_0 \notin \{i, \rho, \rho + 1\}$なるすべての$\tau_0 \in \overline{\mathcal{F}}$で$\#\overline{\Gamma}_{\tau_0} = 1$である（具体的に$\overline{\Gamma}_i = \{[I], [S]\}$、$\overline{\Gamma}_\rho = \{[I], [ST], [(ST)^2]\}$）。さらに$\rho$を$\rho + 1$へ移す$\mathrm{PSL}_2(\mathbb{Z})$の元は$[T]\overline{\Gamma}_\rho = \{[T], [TST], [S]\}$の$3$類からなる。
> 3. 点$\tau_0 \in \mathbb{H}$の連結な開近傍$U \subset \mathbb{H}$上で正則かつ恒等的に$0$でない関数$g$に対し、$\varepsilon_0 > 0$を$\overline{D(\tau_0, \varepsilon_0)} \subset U$かつ$\overline{D(\tau_0, \varepsilon_0)} \setminus \{\tau_0\}$上に$g$の零点がないようにとる。$0 < \varepsilon \le \varepsilon_0$で定まる時計回りの小円弧$\gamma_\varepsilon(t) := \tau_0 + \varepsilon e^{i(\alpha_1(\varepsilon) - t)}$（$0 \le t \le \Delta\alpha(\varepsilon)$、ここに$\varepsilon \to 0+$で$\Delta\alpha(\varepsilon) \to \Delta\alpha > 0$）に対して、
>
>    $$
>    \lim_{\varepsilon \to 0+}\frac{1}{2\pi i}\int_{\gamma_\varepsilon}\frac{g'(\tau)}{g(\tau)}\,d\tau = -\frac{\Delta\alpha}{2\pi}\,\operatorname{ord}_{\tau_0}(g)
>    $$
>
>    が成り立つ。

**証明.**

**(1)**
$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$と$\tau_0 \in \mathbb{H}$に対し、変換$w := \gamma\tau = \frac{a\tau + b}{c\tau + d}$は$\tau_0$の十分小さい近傍で正則であり、$ad - bc = 1$より導関数は$w'(\tau_0) = (c\tau_0 + d)^{-2} \ne 0$である。またモジュラー変換則より$f(w(\tau)) = (c\tau + d)^k f(\tau)$である。$m := v_{\tau_0}(f)$、$n := v_{\gamma\tau_0}(f)$とおき、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (1)により$f(\tau) = (\tau - \tau_0)^m h_1(\tau)$（$h_1(\tau_0) \ne 0$）および$f(w) = (w - w_0)^n h_2(w)$（$w_0 = \gamma\tau_0,\ h_2(w_0) \ne 0$）と表す。$w(\tau) - w_0 = (\tau - \tau_0)q(\tau)$（$q(\tau_0) = w'(\tau_0) \ne 0$）を代入すると、

$$
(\tau - \tau_0)^n q(\tau)^n h_2(w(\tau)) = (\tau - \tau_0)^m (c\tau + d)^k h_1(\tau)
$$

となる。$q(\tau_0)^n h_2(w_0) \ne 0$かつ$(c\tau_0 + d)^k h_1(\tau_0) \ne 0$ゆえ、位数の一意性から$n = m$、すなわち$v_{\gamma\tau_0}(f) = v_{\tau_0}(f)$が成り立つ。

また$\widetilde{f}$は$D(0, 1)$上正則かつ恒等的に$0$でないため、<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (1)より零点は孤立し、ある$r_0 \in (0, 1)$の穿孔円板$D^*(0, r_0)$上で$\widetilde{f}(u) \ne 0$である。$Y_0 := 1 + \max\bigl(1, -\frac{\log r_0}{2\pi}\bigr) > \frac{\sqrt{3}}{2}$とおけば、$\operatorname{Im}(\tau) \ge Y_0$では$0 < \lvert e(\tau)\rvert = e^{-2\pi \operatorname{Im}(\tau)} \le e^{-2\pi Y_0} < r_0$ゆえ$f(\tau) = \widetilde{f}(e(\tau)) \ne 0$となる。したがって$\overline{\mathcal{F}}$内の$f$の零点はすべてコンパクト集合$\mathcal{F}_{Y_0} := \{\tau \in \overline{\mathcal{F}} : \operatorname{Im}(\tau) \le Y_0\}$に含まれ、再び同補題より有限個に限られる。任意の$\mathbb{H}$上の零点は<!--ref:modular-forms-theta#thm-45-4|第{n}章 定理 {n}.4-->[第45章 定理 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->により$\overline{\mathcal{F}}$内の零点と同値であるから、$\mathrm{SL}_2(\mathbb{Z})$軌道も有限個である。

**(2)**
$\tau_0 \in \overline{\mathcal{F}}$を固定し、$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$が$\gamma\tau_0 = \tau_0$を満たすとする。$c = 0$ならば$ad = 1$より$a = d = \pm 1$であり、$\tau_0 \pm b = \tau_0$から$b = 0$、すなわち$\gamma = \pm I$となる。

$c \ne 0$（符号調整で$c \ge 1$としてよい）のとき、$\operatorname{Im}(\tau_0) = \operatorname{Im}(\gamma\tau_0) = \frac{\operatorname{Im}(\tau_0)}{\lvert c\tau_0 + d\rvert^2}$と$\operatorname{Im}(\tau_0) > 0$より$\lvert c\tau_0 + d\rvert = 1$を得る。$\tau_0 = x_0 + iy_0 \in \overline{\mathcal{F}}$では$y_0 \ge \frac{\sqrt{3}}{2}$ゆえ、

$$
1 = \lvert c\tau_0 + d\rvert^2 \ge (c y_0)^2 \ge \frac{3}{4}c^2
$$

となり、整数$c \ge 1$は$c = 1$に限られる。このとき$\lvert \tau_0 + d\rvert = 1$かつ$\lvert\tau_0\rvert \ge 1$、$\lvert x_0\rvert \le \frac{1}{2}$である。もし$\lvert d\rvert \ge 2$ならば$\lvert x_0 + d\rvert \ge \frac{3}{2} > 1$となって$\lvert\tau_0 + d\rvert > 1$で矛盾するから、$d \in \{-1, 0, 1\}$のみが候補となる。

- **$d = 0$のとき**
  $\lvert\tau_0\rvert = 1$であり、$\gamma\tau_0 = a - \frac{1}{\tau_0} = a - \overline{\tau_0} = \tau_0$の実部と虚部を比べると$2x_0 = a$かつ$y_0 = y_0$を得る。$\lvert x_0\rvert \le \frac{1}{2}$と整数$a$より$(a, x_0)$は$(0, 0)$、$(-1, -\frac{1}{2})$、$(1, \frac{1}{2})$の$3$通りに限られ、それぞれ$\tau_0 = i,\ \rho,\ \rho + 1$に対応する（$ad - bc = 1$より$b = -1$）。よって$\tau_0 = i$では$\gamma = \pm S$、$\tau_0 = \rho$では$\gamma = \pm\begin{pmatrix} -1 & -1 \\ 1 & 0 \end{pmatrix} = \pm(ST)^2$、$\tau_0 = \rho + 1$では$\gamma = \pm\begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}$のみが残る。
- **$d = 1$のとき**
  $\lvert\tau_0 + 1\rvert = 1$であり、$\lvert x_0\rvert \le \frac{1}{2}$と$y_0 \ge \frac{\sqrt{3}}{2}$のもとで$(x_0 + 1)^2 + y_0^2 \ge \frac{1}{4} + \frac{3}{4} = 1$の等号が成立して$\tau_0 = \rho$に限られる。$\gamma\rho = \rho$は$a\rho + b = \rho^2 + \rho = -1$（$\rho^2 + \rho + 1 = 0$）より$(a, b) = (0, -1)$、すなわち$\gamma = \pm\begin{pmatrix} 0 & -1 \\ 1 & 1 \end{pmatrix} = \pm ST$に限られる。
- **$d = -1$のとき**
  同様に$\lvert\tau_0 - 1\rvert = 1$より$\tau_0 = \rho + 1$に限られ、$(\rho + 1)^2 - (\rho + 1) = -1$から$(a, b) = (0, -1)$、すなわち$\gamma = \pm\begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$に限られる。

以上より、$\tau_0 \notin \{i, \rho, \rho + 1\}$では$\overline{\Gamma}_{\tau_0} = \{[I]\}$、$\tau_0 = i$では$\overline{\Gamma}_i = \{[I], [S]\}$、$\tau_0 = \rho$では$\overline{\Gamma}_\rho = \{[I], [ST], [(ST)^2]\}$（実際$ST\rho = -1/(\rho + 1) = \rho$かつ$(ST)^3 = -I$）、$\tau_0 = \rho + 1$では$T\rho = \rho + 1$より$\overline{\Gamma}_{\rho + 1} = [T]\overline{\Gamma}_\rho [T]^{-1}$で位数$3$を得る。

さらに$\gamma\rho = \rho + 1 = T\rho \iff T^{-1}\gamma \in \Gamma_\rho$ゆえ、$\rho$を$\rho + 1$へ移す$\mathrm{PSL}_2(\mathbb{Z})$の元は左剰余類$[T]\overline{\Gamma}_\rho$の$3$類である。具体的に積を計算すると、

$$
[T][I] = [T], \qquad
[T][ST] = [TST], \qquad
[T][(ST)^2] = [T(ST)^2] = [S]
$$

となる（最後の等式は$(ST)^3 = -I$より$T(ST)^2 = S^{-1}(ST)^3 = S$を用いた）。

**(3)**
$m := \operatorname{ord}_{\tau_0}(g) \in \mathbb{Z}_{\ge 0}$とおく。連結領域$U$上で$g$の零点は孤立し$\overline{D(\tau_0, \varepsilon_0)} \setminus \{\tau_0\}$上に零点がないから、ある$\varepsilon_1 > \varepsilon_0$が存在して$D(\tau_0, \varepsilon_1) \subset U$かつ$D^*(\tau_0, \varepsilon_1)$上に$g$の零点はない。<!--ref:argument-products#lem-9-1|第{n}章 補題 {n}.1-->[第9章 補題 9.1](./ch09-argument-principle-and-rouche.md#lem-9-1)<!--/ref--> (1), (2)より$D(\tau_0, \varepsilon_1)$上で$g(\tau) = (\tau - \tau_0)^m h(\tau)$（$h$は$D(\tau_0, \varepsilon_1)$上で正則かつ非零）と表され、

$$
\frac{g'(\tau)}{g(\tau)} = \frac{m}{\tau - \tau_0} + \frac{h'(\tau)}{h(\tau)} \qquad \bigl(\tau \in \overline{D(\tau_0, \varepsilon_0)} \setminus \{\tau_0\}\bigr)
$$

を得る。$D(\tau_0, \varepsilon_1)$上の正則関数$h'/h$はコンパクト集合$\overline{D(\tau_0, \varepsilon_0)}$上で連続ゆえ、ある定数$M > 0$が存在して$\overline{D(\tau_0, \varepsilon_0)}$上で$\lvert h'(\tau)/h(\tau)\rvert \le M$と抑えられる。第$1$項を$\gamma_\varepsilon(t) - \tau_0 = \varepsilon e^{i(\alpha_1(\varepsilon) - t)}$（$\gamma_\varepsilon'(t) = -i\varepsilon e^{i(\alpha_1(\varepsilon) - t)}$）で直接積分し、第$2$項をML評価（<!--ref:cauchy-integral#lem-6-1|第{n}章 補題 {n}.1-->[第6章 補題 6.1](./ch06-cauchy-integral-and-analyticity.md#lem-6-1)<!--/ref--> (4)）で抑えると、

$$
\begin{aligned}
\frac{1}{2\pi i}\int_{\gamma_\varepsilon}\frac{m}{\tau - \tau_0}\,d\tau
&= \frac{m}{2\pi i}\int_0^{\Delta\alpha(\varepsilon)} (-i)\,dt
= -\frac{\Delta\alpha(\varepsilon)}{2\pi}m, \\
\left\lvert\frac{1}{2\pi i}\int_{\gamma_\varepsilon}\frac{h'(\tau)}{h(\tau)}\,d\tau\right\rvert
&\le \frac{1}{2\pi}\cdot M \cdot \bigl(\varepsilon\Delta\alpha(\varepsilon)\bigr)
\xrightarrow{\varepsilon \to 0+} 0
\end{aligned}
$$

となる。$\Delta\alpha(\varepsilon) \to \Delta\alpha$と合わせて極限等式を得る。$\blacksquare$

いま証明した補題46.1と<!--ref:argument-products#thm-9-1|第{n}章 定理 {n}.1-->[第9章 定理 9.1](./ch09-argument-principle-and-rouche.md#thm-9-1)<!--/ref-->（偏角の原理）を結び、基本領域の境界に沿う対数微分積分を計算しよう。<!--ref:modular-forms-theta#fig-45-01|第{n}章 図 {n}.1-->[第45章 図 45.1](../outline.md#ch-modular-forms-theta)<!--/ref-->に描いた反時計回りの積分路では、上端を右から左へ進むため巻き数が$-1$となって$-v_\infty(f)$が現れ、左右の垂直辺が$T$で打ち消し合い、下の円弧の対が$S$の変換則によって$\frac{k}{12}$を生み出す。

<a id="thm-46-1"></a>
> **定理 46.1（モジュラー形式の零点の位数公式）**
> 整数$k \in \mathbb{Z}$と恒等的に$0$でない任意のモジュラー形式$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$に対して、次の等式（**ヴァレンス公式**、valence formula）が成り立つ：
>
> $$
> v_\infty(f) + \frac{1}{2}v_i(f) + \frac{1}{3}v_\rho(f) + \sum^{\prime}_{[\tau] \in \mathrm{SL}_2(\mathbb{Z})\backslash\mathbb{H}} v_\tau(f) = \frac{k}{12}. \tag{46.1}
> $$
>
> ここで$\sum'$は$i$の軌道および$\rho$の軌道を除く$\mathbb{H}$内の各$\mathrm{SL}_2(\mathbb{Z})$軌道$[\tau]$から代表元を$1$つずつ選んでとる和（有限和）を表す。

**証明.**
<!--ref:lattice-theta-poincare#lem-46-1|補題 {n}.1-->[補題 46.1](#lem-46-1)<!--/ref--> (1)により$\operatorname{Im}(\tau) \ge Y_0$上に$f$の零点がない高さ$Y_0 > \frac{\sqrt{3}}{2}$をとり、$Y > \max(Y_0, 2)$を$1$つ固定する。切断された閉領域$\mathcal{F}_Y := \{\tau \in \overline{\mathcal{F}} : \operatorname{Im}(\tau) \le Y\}$において、次の$4$種類の境界点（すべて有限個）を挙げる。

1. 左右上端の角$\frac{1}{2} + iY,\ -\frac{1}{2} + iY$（これらは$f \ne 0$）。
2. 下端の角$\rho,\ \rho + 1$および単位円弧中点$i$。
3. 左垂直開辺$\{\tau \in \mathbb{H} : \operatorname{Re}(\tau) = -\frac{1}{2},\ \frac{\sqrt{3}}{2} < \operatorname{Im}(\tau) < Y\}$上にある$f$の零点$\tau_1, \dots, \tau_r$、およびその$T$像である右垂直開辺上の零点$\tau_1 + 1, \dots, \tau_r + 1$。
4. 左開円弧$\{\tau \in \mathbb{H} : \lvert\tau\rvert = 1,\ -\frac{1}{2} < \operatorname{Re}(\tau) < 0\}$上にある$f$の零点$w_1, \dots, w_s$、およびその$S$像である右開円弧上の零点$Sw_1, \dots, Sw_s$（$\lvert\tau\rvert = 1$上で$S\tau = -1/\tau = -\overline{\tau}$ゆえ$\operatorname{Re}(Sw_\ell) = -\operatorname{Re}(w_\ell) \in (0, \frac{1}{2})$）。

ここで<!--ref:lattice-theta-poincare#lem-46-1|補題 {n}.1-->[補題 46.1](#lem-46-1)<!--/ref--> (1)より$v_{\tau_j + 1}(f) = v_{\tau_j}(f)$、$v_{Sw_\ell}(f) = v_{w_\ell}(f)$、$v_{\rho + 1}(f) = v_\rho(f)$であり、ほかに$\partial\mathcal{F}_Y$上に零点はない。

十分小さい共通の半径$\varepsilon > 0$を選び（各点の近傍に他の零点も他の境界辺も含まないほど小さく固定する）、点$i$、$\rho$、$\rho + 1$、$\tau_j$、$\tau_j + 1$、$w_\ell$、$Sw_\ell$のすべてについて半径$\varepsilon$の小円板を$\mathcal{F}_Y$からくりぬいた単純閉曲線$\Gamma_{Y, \varepsilon}$を反時計回りに設定する（<!--ref:modular-forms-theta#fig-45-01|第{n}章 図 {n}.1-->[第45章 図 45.1](../outline.md#ch-modular-forms-theta)<!--/ref-->参照）。小円弧で領域の内側へ回り込んで境界上の零点をすべて外部へ追い出す<!--mn:mn-46-2-->ことで、$\Gamma_{Y, \varepsilon}$上に$f$の零点は乗らず、$\Gamma_{Y, \varepsilon}$の内部にある零点は厳密内部$\operatorname{Int}(\mathcal{F})$の零点（各巻き数$+1$）のみになる。

::: margin mn-46-2 | 切り口の半径$\varepsilon$を揃える理由 | 境界上の零点をすべて外部へ追い出す
両辺で共通の半径$\varepsilon$をとると、平行移動$T$が垂直辺上の距離を保ち、$S(\tau) = -\overline{\tau}$が単位円上のユークリッド距離を保つため、左辺と右辺の残部区間および円弧の切り口が正確に一致します。これにより垂直辺の積分が$\varepsilon$を固定したまま相殺します。
:::

実際、平行移動$T(\tau) = \tau + 1$は垂直辺の距離を保つから、$\rho$と$\rho + 1$の半径$\varepsilon$円の垂直辺上の切り口$\rho + i\varepsilon$と$(\rho + 1) + i\varepsilon$、および各$\tau_j$と$\tau_j + 1$の上下の切り口$\tau_j \pm i\varepsilon$と$(\tau_j + 1) \pm i\varepsilon$はちょうど$T$で移り合う。同様に、単位円$\lvert\tau\rvert = 1$上では$S(\tau) = -\overline{\tau}$が虚軸に関する等長な鏡映であるため、左円弧上の切り口が$S$によって右円弧上の切り口へ寸分違わず移る。

$f$は単連結領域$\mathbb{H}$上で正則であり、$\Gamma_{Y, \varepsilon}$は区分的$C^1$級単純閉曲線（内部に$\operatorname{Int}(\mathcal{F})$内の零点のみを含み巻き数は$+1$）であるから、偏角の原理（<!--ref:argument-products#thm-9-1|第{n}章 定理 {n}.1-->[第9章 定理 9.1](./ch09-argument-principle-and-rouche.md#thm-9-1)<!--/ref-->）より

$$
\frac{1}{2\pi i}\int_{\Gamma_{Y, \varepsilon}}\frac{f'(\tau)}{f(\tau)}\,d\tau = \sum_{\tau \in \operatorname{Int}(\mathcal{F})} v_\tau(f)
$$

が成り立つ。左辺の積分路$\Gamma_{Y, \varepsilon}$を次の$4$つの部分に分解して計算しよう。

**1. 上端水平辺$\Gamma_{\mathrm{top}}$（$\frac{1}{2} + iY$から$-\frac{1}{2} + iY$へ右から左）**

$\tau = x + iY$（$x$が$\frac{1}{2}$から$-\frac{1}{2}$へ減少）のもとで$u = e(\tau) = r_Y e^{2\pi i x}$（$r_Y := e^{-2\pi Y}$）とおくと、$du = 2\pi i u\,d\tau$であり、$x$が$\frac{1}{2} \to -\frac{1}{2}$と動くと$u$は円周$\lvert u\rvert = r_Y$上を$-r_Y$から出発して**時計回り**（$-C(0, r_Y)$、原点周りの巻き数$-1$）に$1$周する。連鎖律より$f'(\tau) = \widetilde{f}'(u)\cdot 2\pi i u$であるから、

$$
\frac{1}{2\pi i}\int_{\Gamma_{\mathrm{top}}}\frac{f'(\tau)}{f(\tau)}\,d\tau
= \frac{1}{2\pi i}\int_{-C(0, r_Y)}\frac{\widetilde{f}'(u)}{\widetilde{f}(u)}\,du
= -v_\infty(f)
$$

を得る（$Y > Y_0$より$\overline{D(0, r_Y)} \setminus \{0\}$に$\widetilde{f}$の零点はないため、$D(0, r_Y)$内の零点は$u = 0$の重複度$v_\infty(f)$のみである）。

**2. 左右の垂直直線辺の残部**

左辺の残部$L_{\mathrm{vert}}^\varepsilon$は上から下へ向き、右辺の残部$R_{\mathrm{vert}}^\varepsilon$は下から上へ向かう。$T$が切り口を保つため$T(L_{\mathrm{vert}}^\varepsilon) = -R_{\mathrm{vert}}^\varepsilon$であり、$f(\tau + 1) = f(\tau)$から$\frac{f'(\tau + 1)}{f(\tau + 1)} = \frac{f'(\tau)}{f(\tau)}$が成り立つ。したがって置換$w = \tau + 1$（$dw = d\tau$）により、

$$
\int_{L_{\mathrm{vert}}^\varepsilon}\frac{f'(\tau)}{f(\tau)}\,d\tau + \int_{R_{\mathrm{vert}}^\varepsilon}\frac{f'(w)}{f(w)}\,dw = 0
$$

と十分小さい任意の$\varepsilon > 0$で厳密に打ち消し合う。

**3. 単位円弧の残部$C_{\mathrm{L}}^\varepsilon$と$C_{\mathrm{R}}^\varepsilon$**

左円弧の残部$C_{\mathrm{L}}^\varepsilon$（$\rho$側から$i$側）と右円弧の残部$C_{\mathrm{R}}^\varepsilon$（$i$側から$\rho + 1$側）はともに$\Gamma_{Y, \varepsilon}$全体の正の向きに沿って下端を左から右（$\theta$が減少する向き）に向き、先ほど確認した切り口の対応より$S$は$C_{\mathrm{L}}^\varepsilon$を$-C_{\mathrm{R}}^\varepsilon$へ写す。変換則$f(S\tau) = \tau^k f(\tau)$の両辺を$\tau$で微分して$f(S\tau)$で割ると、

$$
\frac{f'(S\tau)}{f(S\tau)}\,(S\tau)' = \frac{k}{\tau} + \frac{f'(\tau)}{f(\tau)}
$$

を得る。よって置換$w = S\tau$（$dw = (S\tau)'\,d\tau$）により、

$$
\begin{aligned}
\int_{C_{\mathrm{L}}^\varepsilon}\frac{f'(\tau)}{f(\tau)}\,d\tau + \int_{C_{\mathrm{R}}^\varepsilon}\frac{f'(w)}{f(w)}\,dw
&= \int_{C_{\mathrm{L}}^\varepsilon}\frac{f'(\tau)}{f(\tau)}\,d\tau - \int_{C_{\mathrm{L}}^\varepsilon}\left(\frac{k}{\tau} + \frac{f'(\tau)}{f(\tau)}\right)d\tau \\
&= -k\int_{C_{\mathrm{L}}^\varepsilon}\frac{d\tau}{\tau}
\end{aligned}
$$

となる。円弧$\tau = e^{i\theta}$上では$\frac{d\tau}{\tau} = i\,d\theta$であり、$\theta$が$\frac{2\pi}{3}$から$\frac{\pi}{2}$へ減少する向き（切り口による角度変化は$O(\varepsilon)$）に沿って積分して$\varepsilon \to 0+$をとると、

$$
\lim_{\varepsilon \to 0+}\frac{1}{2\pi i}\left(\int_{C_{\mathrm{L}}^\varepsilon} + \int_{C_{\mathrm{R}}^\varepsilon}\right)\frac{f'(\tau)}{f(\tau)}\,d\tau
= -\frac{k}{2\pi i}\int_{2\pi/3}^{\pi/2} i\,d\theta
= \frac{k}{12}
$$

を得る。

**4. 小円弧群の極限**

反時計回りの$\Gamma_{Y, \varepsilon}$が各境界点を$\mathcal{F}_Y$の内側へ迂回するとき、すべての小円弧は**時計回り**に向き、角度変化の極限$\Delta\alpha$と<!--ref:lattice-theta-poincare#lem-46-1|補題 {n}.1-->[補題 46.1](#lem-46-1)<!--/ref--> (3)から次の寄与を与える。

- 中点$i$の切り込み：単位円弧の接線は$i$で水平ゆえ$\Delta\alpha = \pi$となり、寄与は$-\frac{1}{2}v_i(f)$。
- 端点$\rho$と$\rho + 1$の切り込み：$\rho$では垂直辺と単位円弧が角度$\frac{\pi}{3}$で交わり（単位円半径$e^{2\pi i/3}$の法線から接線の偏角は$\frac{\pi}{6}$、垂直辺は$\frac{\pi}{2}$ゆえ挟角$\frac{\pi}{2} - \frac{\pi}{6} = \frac{\pi}{3}$）、$\rho + 1$でも同じく$\Delta\alpha = \frac{\pi}{3}$である。$v_{\rho + 1}(f) = v_\rho(f)$と合わせて、両端点の寄与の和は$-\frac{1}{6}v_\rho(f) - \frac{1}{6}v_\rho(f) = -\frac{1}{3}v_\rho(f)$。
- 垂直開辺上の対$\{\tau_j, \tau_j + 1\}$：いずれも直線上の点ゆえ$\Delta\alpha = \pi$であり、対の合計は$-\frac{1}{2}v_{\tau_j}(f) - \frac{1}{2}v_{\tau_j + 1}(f) = -v_{\tau_j}(f)$。
- 開円弧上の対$\{w_\ell, Sw_\ell\}$：いずれも滑らかな円弧上の点ゆえ$\Delta\alpha = \pi$であり、対の合計は$-\frac{1}{2}v_{w_\ell}(f) - \frac{1}{2}v_{Sw_\ell}(f) = -v_{w_\ell}(f)$。

以上の$4$部分の和に$\varepsilon \to 0+$の極限を適用すると、

$$
\sum_{\tau \in \operatorname{Int}(\mathcal{F})} v_\tau(f)
= -v_\infty(f) + \frac{k}{12} - \frac{1}{2}v_i(f) - \frac{1}{3}v_\rho(f) - \sum_{j=1}^r v_{\tau_j}(f) - \sum_{\ell=1}^s v_{w_\ell}(f)
$$

を得る。負の項をすべて左辺へ移項すれば、<!--ref:modular-forms-theta#thm-45-4|第{n}章 定理 {n}.4-->[第45章 定理 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->により$\operatorname{Int}(\mathcal{F})$・左垂直開辺・左開円弧の和集合が$i$と$\rho$を除く$\mathbb{H}$のすべての$\mathrm{SL}_2(\mathbb{Z})$軌道から代表元をちょうど$1$個ずつ含むため、式`(46.1)`が証明された。$\blacksquare$

式`(46.1)`の左辺は、$\frac{1}{2}$倍と$\frac{1}{3}$倍を含む非負の有理数の和であり、右辺は$\frac{k}{12}$にすぎない。この単純な算術的制約だけから、負の重さや奇数の重さの消滅と、任意の重さ$k \ge 0$における空間$M_k(\mathrm{SL}_2(\mathbb{Z}))$の有限次元性が直ちに従う。

<a id="cor-46-1"></a>
> **系 46.1（低重み空間の構造・先頭係数による一意決定と有限次元性）**
> 1. 任意の負整数$k < 0$、すべての奇数$k \in 2\mathbb{Z} + 1$、および$k = 2$に対して$M_k(\mathrm{SL}_2(\mathbb{Z})) = \{0\}$である。また$M_0(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}\cdot 1$（定数関数のみ）であり、$k < 12$または$k = 14$では$S_k(\mathrm{SL}_2(\mathbb{Z})) = \{0\}$となる。
> 2. 任意の整数$k \ge 0$に対して、フーリエ係数の先頭$\lfloor k/12\rfloor + 1$個を対応させる$\mathbb{C}$線形写像
>
>    $$
>    \Phi_k\colon M_k(\mathrm{SL}_2(\mathbb{Z})) \longrightarrow \mathbb{C}^{\lfloor k/12\rfloor + 1}, \qquad
>    f \longmapsto \bigl(a_f(0),\,a_f(1),\,\dots,\,a_f(\lfloor k/12\rfloor)\bigr)
>    $$
>
>    は単射である。したがって$\dim_{\mathbb{C}} M_k(\mathrm{SL}_2(\mathbb{Z})) \le \lfloor k/12\rfloor + 1 < \infty$が成り立つ。とくに$0 \le k < 12$では定数項$a_f(0)$のみで$f$が一意に定まり、$\dim_{\mathbb{C}} M_k(\mathrm{SL}_2(\mathbb{Z})) \le 1$である。

**証明.**

**(1)**
奇数$k$では、$-I = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対して$(-I)\tau = \tau$かつ$j(-I, \tau) = -1$ゆえ、$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$は$f(\tau) = (-1)^k f(\tau) = -f(\tau)$を満たし$f \equiv 0$となる。次に$k < 0$で$f \in M_k(\mathrm{SL}_2(\mathbb{Z})),\ f \not\equiv 0$と仮定すると、<!--ref:lattice-theta-poincare#thm-46-1|定理 {n}.1-->[定理 46.1](#thm-46-1)<!--/ref-->の左辺は非負であるのに対し右辺$\frac{k}{12} < 0$となって矛盾する。$k = 2$で$f \not\equiv 0$と仮定しても、左辺は非負整数$v_\infty(f), v_i(f), v_\rho(f), v_\tau(f) \in \mathbb{Z}_{\ge 0}$の結合で$\frac{1}{6}$を作る必要があるが、$a + \frac{b}{2} + \frac{c}{3} = \frac{1}{6}$（$a, b, c \in \mathbb{Z}_{\ge 0}$）には非負整数解が存在しないため矛盾する。

$k = 0$では定数関数$1$が$M_0(\mathrm{SL}_2(\mathbb{Z}))$に属する。任意の$f \in M_0(\mathrm{SL}_2(\mathbb{Z}))$に対し$g := f - a_f(0) \in S_0(\mathrm{SL}_2(\mathbb{Z}))$とおくと、もし$g \not\equiv 0$なら$v_\infty(g) \ge 1$ゆえ<!--ref:lattice-theta-poincare#thm-46-1|定理 {n}.1-->[定理 46.1](#thm-46-1)<!--/ref-->の左辺が$1$以上となり右辺$0$に反する。よって$g \equiv 0$すなわち$f = a_f(0)$である。また$S_k(\mathrm{SL}_2(\mathbb{Z}))$の非零元$f$は$v_\infty(f) \ge 1$を満たすから、同定理より$1 \le v_\infty(f) \le \frac{k}{12}$、すなわち$k \ge 12$が必須である。$k = 14$で$f \in S_{14}(\mathrm{SL}_2(\mathbb{Z})),\ f \not\equiv 0$なら$v_\infty(f) \ge 1$と$\frac{14}{12} = 1 + \frac{1}{6}$より残り$\frac{1}{6}$を非負整数で$\frac{b}{2} + \frac{c}{3} + \sum' v_\tau(f)$と表すことになり、やはり不可能ゆえ$S_{14}(\mathrm{SL}_2(\mathbb{Z})) = \{0\}$である。

**(2)**
$f \in \ker(\Phi_k)$と仮定する。もし$f \not\equiv 0$ならば、$a_f(0) = \cdots = a_f(\lfloor k/12\rfloor) = 0$より$v_\infty(f) \ge \lfloor k/12\rfloor + 1 > \frac{k}{12}$となる。ところが<!--ref:lattice-theta-poincare#thm-46-1|定理 {n}.1-->[定理 46.1](#thm-46-1)<!--/ref-->の左辺は$v_\infty(f)$以上であり右辺$\frac{k}{12}$と矛盾する。よって$f \equiv 0$、すなわち$\Phi_k$は単射であり、$\dim_{\mathbb{C}} M_k(\mathrm{SL}_2(\mathbb{Z})) \le \dim_{\mathbb{C}} \mathbb{C}^{\lfloor k/12\rfloor + 1} = \lfloor k/12\rfloor + 1$を得る。$\blacksquare$

この<!--ref:lattice-theta-poincare#cor-46-1|系 {n}.1-->[系 46.1](#cor-46-1)<!--/ref--> (2)を$k = 4$へ当てはめよう。このとき$\lfloor 4/12\rfloor + 1 = 1$ゆえ、$M_4(\mathrm{SL}_2(\mathbb{Z}))$の次元は高々$1$であり、定数項$a_f(0)$だけで関数全体が決まる。実際、もし$f \in M_4(\mathrm{SL}_2(\mathbb{Z}))$が非零なら$\frac{4}{12} = \frac{1}{3}$ゆえ式`(46.1)`を満たす解は$v_\rho(f) = 1$（他の軌道での位数はすべて$0$）のみであり、閉じた基本領域$\mathcal{F}$内の零点は左下端点$\rho$と右下端点$\rho + 1$における単純零点（$\mathrm{SL}_2(\mathbb{Z})$軌道としてはただ$1$つ）に絞り込まれる。次節では、この空間に属する具体的なモジュラー形式$E_4(\tau)$を構成して$E_8$格子の点数を解き明かそう。

---

<a id="sec-46-2"></a>
## §46.2 $E_8$の点数と約数和

::: prereq
### ワイエルシュトラスのM判定法と項別微分 | <!--ref:zeta-euler#thm-3-1|第{n}章 §{n}.1 定理 {n}.1-->[第3章 §3.1 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->
優級数による一様収束判定と、広義一様収束する正則関数列の極限の正則性および項別微分。

### 余接関数$\pi\cot(\pi z)$の部分分数展開 | <!--ref:infinite-products#prop-10-1|第{n}章 §{n}.2 命題 {n}.1-->[第10章 §10.2 命題 10.1](./ch10-infinite-products-and-sine.md#prop-10-1)<!--/ref-->
$\mathbb{C} \setminus \mathbb{Z}$上で広義一様収束する$\pi\cot(\pi z) = \frac{1}{z} + \sum_{n=1}^\infty \frac{2z}{z^2 - n^2}$の展開。

### ベルヌーイ数と正偶数のゼータ値 | <!--ref:continuation#lem-12-2|第{n}章 §{n}.3 補題 {n}.2-->[第12章 §12.3 補題 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#lem-12-2)<!--/ref-->・<!--ex:functional-equation#exr-13-1|第{n}章 問題 {n}.1-->[第13章 問題 13.1](../exercises/ex13.md#exr-13-1)<!--/ex-->
$B_6 = \frac{1}{42}$などのベルヌーイ数と、正の偶数におけるゼータ値公式$\zeta(2k)$。

### $E_8$格子の最短ベクトルと格子テータ級数の保型性 | <!--ref:modular-forms-theta#thm-45-3|第{n}章 定理 {n}.3-->[第45章 定理 45.3](../outline.md#ch-modular-forms-theta)<!--/ref-->・<!--ref:modular-forms-theta#thm-45-5|定理 {n}.5-->[定理 45.5](../outline.md#ch-modular-forms-theta)<!--/ref-->
$E_8$格子の偶自己双対性・最短ベクトル数$r_{E_8}(1) = 240$と、$\theta_{E_8} \in M_4(\mathrm{SL}_2(\mathbb{Z}))$の成立。

### 零点の位数公式と低重み空間の次元上界 | <!--ref:lattice-theta-poincare#thm-46-1|§{n}.1 定理 {n}.1-->[§46.1 定理 46.1](#thm-46-1)<!--/ref-->・<!--ref:lattice-theta-poincare#cor-46-1|系 {n}.1-->[系 46.1](#cor-46-1)<!--/ref-->
ヴァレンス公式と$\dim_{\mathbb{C}} M_k(\mathrm{SL}_2(\mathbb{Z})) \le \lfloor k/12\rfloor + 1$、$S_k = \{0\}$（$k < 12$）。
:::

<!--ref:lattice-theta-poincare#cor-46-1|系 {n}.1-->[系 46.1](#cor-46-1)<!--/ref-->によって$M_4(\mathrm{SL}_2(\mathbb{Z}))$の次元が高々$1$であると分かっても、$\theta_{E_8}(\tau)$以外の具体的な要素を$1$つ作らなければ係数の公式には辿り着けない。では$\mathrm{SL}_2(\mathbb{Z})$の変換則を満たす重さ$k$の関数を、格子点の座標を数えるのとは全く別のやり方、すなわち$2$次元格子$(a, b) \in \mathbb{Z}^2 \setminus \{(0, 0)\}$にわたる純粋に解析的な和として作れないだろうか。

ここで登場するのが、ザギエ[`[ZagMF]`](../references/bibliography.md#bib-zagmf) Proposition 12直後および**ジェームズ・ミルン**（James S. Milne）の講義録[`[MilneMF]`](../references/bibliography.md#bib-milnemf) Theorem 2.12・§§3–4 で扱われる**アイゼンシュタイン級数**（Eisenstein series）である。なお本書では変換則のべき指数そのものを重さと呼ぶ<!--mn:mn-46-3-->ため、重さ$4$の級数$G_4(\tau)$は$4$乗の逆数和をとる。

::: margin mn-46-3 | 文献における重さの表記の差 | 変換則のべき指数そのものを重さと呼ぶ
ザギエ[`[ZagMF]`](../references/bibliography.md#bib-zagmf)と本書では$f(\gamma\tau) = (c\tau + d)^k f(\tau)$の指数$k$を重さと呼びます。一方、ミルン[`[MilneMF]`](../references/bibliography.md#bib-milnemf)では変換則の指数を$2k$と書いてこれを重さ$2k$とするため、同書で$k = 2$の場合として扱われる級数が本節の重さ$4$に対応します。
:::

<a id="def-46-2"></a>
> **定義 46.2（べき乗約数和$\sigma_r(n)$とアイゼンシュタイン級数$G_k(\tau), E_k(\tau)$）**
> 1. 整数$r \in \mathbb{Z}_{\ge 0}$と正整数$n \in \mathbb{N}$に対し、$n$の正の約数の$r$乗和を$\sigma_r(n) := \sum_{d \mid n} d^r$と定める（$r = 1$のときは<!--ch:arithmetic-abel-->[第1章](./ch01-arithmetic-and-abel-summation.md)<!--/ch-->以来の約数和$\sigma_1(n)$に一致し、$r = 0$では約数の個数$d(n)$に一致する）。
> 2. 偶数$k \ge 4$および$\tau \in \mathbb{H}$に対して、**重さ$k$のアイゼンシュタイン級数**$G_k(\tau)$と**正規化アイゼンシュタイン級数**$E_k(\tau)$をそれぞれ
>
>    $$
>    G_k(\tau) := \sum^{\prime}_{(a, b) \in \mathbb{Z}^2} \frac{1}{(a\tau + b)^k}, \qquad
>    E_k(\tau) := \frac{G_k(\tau)}{2\zeta(k)}
>    $$
>
>    と定める。ここで$\sum'$は原点$(0, 0)$を除くすべての整数対$(a, b) \in \mathbb{Z}^2 \setminus \{(0, 0)\}$にわたる和を表す（$k \ge 4$のとき$\zeta(k) = \sum_{n=1}^\infty n^{-k} > 1$ゆえ$2\zeta(k) \ne 0$）。

重さ$k = 2$では$\sum' (a\tau + b)^{-2}$で絶対収束が崩れて和の順序交換が許されない<!--mn:mn-46-4-->ため、本章では$k \ge 4$の偶数のみを扱う（$E_2$の正規化級数は扱わない）。

::: margin mn-46-4 | 重さ$2$で起きる収束の破綻 | 絶対収束が崩れて和の順序交換が許されない
$2$次元の格子和$\sum' \lvert a\tau + b\rvert^{-k}$は、半径$R$までの円板内に約$R^2$個の点があるため、極座標の面積分$\int_1^\infty r^{-k}\cdot r\,dr$と同じく$k > 2$で初めて絶対収束します。$k = 2$では総和の順序によって値が変わり、正則性とモジュラー性が両立しません。
:::

$G_k(\tau)$のフーリエ展開を求めるには、内側の$b \in \mathbb{Z}$に関する和$\sum_{b \in \mathbb{Z}}(\tau + b)^{-k}$を指数関数$e(m\tau)$の級数へ変換する必要がある。これを実行するのが、<!--ref:infinite-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-infinite-products-and-sine.md#prop-10-1)<!--/ref-->の$\pi\cot(\pi z)$の部分分数展開である。

<a id="lem-46-2"></a>
> **補題 46.2（余接展開の高階微分と格子列和のフーリエ展開）**
> 任意の整数$k \ge 2$と任意の$\tau \in \mathbb{H}$に対して、級数$\sum_{b \in \mathbb{Z}}(\tau + b)^{-k}$は$\mathbb{H}$の各コンパクト集合上で一様かつ絶対収束し、
>
> $$
> \sum_{b \in \mathbb{Z}} \frac{1}{(\tau + b)^k} = \frac{(-2\pi i)^k}{(k - 1)!}\sum_{m=1}^{\infty} m^{k - 1}\,e(m\tau)
> $$
>
> が成り立つ。とくに$k = 4$では$\sum_{b \in \mathbb{Z}}(\tau + b)^{-4} = \frac{(2\pi)^4}{6}\sum_{m=1}^{\infty} m^3\,e(m\tau)$、$k = 6$では係数の符号が反転して$\sum_{b \in \mathbb{Z}}(\tau + b)^{-6} = -\frac{(2\pi)^6}{120}\sum_{m=1}^{\infty} m^5\,e(m\tau)$となる。

**証明.**
$\tau \in \mathbb{H}$上では$\operatorname{Im}(\tau) > 0$ゆえ$\tau \notin \mathbb{Z}$かつ$\lvert e(\tau)\rvert = e^{-2\pi \operatorname{Im}(\tau)} < 1$である。<!--ref:infinite-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-infinite-products-and-sine.md#prop-10-1)<!--/ref-->より、$\mathbb{H}$の各コンパクト集合上で一様かつ絶対収束する級数として

$$
\pi\cot(\pi\tau) = \frac{1}{\tau} + \sum_{b=1}^{\infty}\left(\frac{1}{\tau - b} + \frac{1}{\tau + b}\right)
$$

が成り立つ。一方、$u = e(\tau) = e^{2\pi i\tau}$（$\lvert u\rvert < 1$）を用いて指数表示で書くと、

$$
\pi\cot(\pi\tau)
= \pi i\,\frac{u + 1}{u - 1}
= -\pi i - 2\pi i\,\frac{u}{1 - u}
= -\pi i - 2\pi i\sum_{m=1}^{\infty} e(m\tau)
$$

となり、右辺も$\operatorname{Im}(\tau) \ge \delta > 0$上で$M$判定法により一様かつ絶対収束する。

<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref--> (2)（ワイエルシュトラスの収束定理）により、両辺の広義一様収束級数は$\mathbb{H}$上で何回でも項別微分できる。まず$1$回微分すると、

$$
-\frac{1}{\tau^2} - \sum_{b=1}^{\infty}\left(\frac{1}{(\tau - b)^2} + \frac{1}{(\tau + b)^2}\right)
= -(2\pi i)^2 \sum_{m=1}^{\infty} m\,e(m\tau)
$$

となり、両辺を$-1$で割って$b = 0, \pm 1, \dots$をまとめれば$k = 2$の等式を得る（各コンパクト集合$K \subset \mathbb{H}$上で$b$の絶対値十分大で$\lvert\tau + b\rvert^{-k} \le 2^k\lvert b\rvert^{-k}$ゆえ、$k \ge 2$で$\sum_{b \in \mathbb{Z}}(\tau + b)^{-k}$は$K$上一様・絶対収束するため括弧を外して並べ替えてよい）。一般に整数$k \ge 2$に対し、元の余接級数の等式を最初から合計$k - 1$回項別微分すると、$(\tau \pm b)^{-1}$の$k - 1$階導関数は$(-1)^{k-1}(k - 1)!(\tau \pm b)^{-k}$であり、右辺は定数項$-\pi i$が消えて$-2\pi i\sum_{m=1}^\infty (2\pi i m)^{k-1}e(m\tau) = -(2\pi i)^k\sum_{m=1}^\infty m^{k-1}e(m\tau)$となるから、

$$
(-1)^{k-1}(k - 1)!\sum_{b \in \mathbb{Z}}\frac{1}{(\tau + b)^k}
= -(2\pi i)^k \sum_{m=1}^{\infty} m^{k-1}\,e(m\tau)
$$

が成り立つ。両辺を$(-1)^{k-1}(k - 1)!$で割れば、$\frac{-(2\pi i)^k}{(-1)^{k-1}(k - 1)!} = \frac{(-1)^k(2\pi i)^k}{(k - 1)!} = \frac{(-2\pi i)^k}{(k - 1)!}$より求める一般式を得る。とくに$k = 4$（合計$3$回微分、$(-1)^3 3! = -6$）では係数が$\frac{-(2\pi i)^4}{-6} = \frac{(2\pi)^4}{6}$となり、$k = 6$（合計$5$回微分）では$\frac{(-2\pi i)^6}{5!} = -\frac{(2\pi)^6}{120} < 0$となる。$\blacksquare$

いよいよ任意の偶数$k \ge 4$について、$G_k(\tau)$が絶対収束して重さ$k$のモジュラー形式になること、そのフーリエ係数が$\sigma_{k-1}(n)$で与えられること、そして$E_k$が$M_k$から$S_k$を切り離す直和分解を証明しよう。

<a id="thm-46-2"></a>
> **定理 46.2（アイゼンシュタイン級数の保型性・フーリエ展開と直和分解）**
> 任意の偶数$k \ge 4$に対して、次が成り立つ。
>
> 1. **一様絶対収束とモジュラー形式性**：任意の$X > 0$と$\delta > 0$に対し、半帯領域$\mathcal{B}_{X, \delta} := \{\tau \in \mathbb{H} : \lvert\operatorname{Re}(\tau)\rvert \le X,\ \operatorname{Im}(\tau) \ge \delta\}$上で級数$G_k(\tau) = \sum'_{(a, b) \in \mathbb{Z}^2}(a\tau + b)^{-k}$は一様かつ絶対収束し、$G_k \in M_k(\mathrm{SL}_2(\mathbb{Z}))$を定める。さらに$\mathbb{H}$全域でフーリエ展開
>
>    $$
>    G_k(\tau) = 2\zeta(k) + \frac{2(-2\pi i)^k}{(k - 1)!}\sum_{n=1}^{\infty} \sigma_{k-1}(n)\,e(n\tau) \tag{46.2}
>    $$
>
>    が成り立つ（とくに$G_4(\tau) = 2\zeta(4) + \frac{(2\pi)^4}{3}\sum_{n=1}^{\infty}\sigma_3(n)\,e(n\tau)$）。
> 2. **直和分解**：$E_k(\tau) = 1 + c_k\sum_{n=1}^{\infty}\sigma_{k-1}(n)\,e(n\tau) \in M_k(\mathrm{SL}_2(\mathbb{Z}))$（$c_k := \frac{(-2\pi i)^k}{(k - 1)!\,\zeta(k)}$）に対して、
>
>    $$
>    M_k(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}E_k \oplus S_k(\mathrm{SL}_2(\mathbb{Z}))
>    $$
>
>    が成り立つ。とくに$k \in \{4, 6, 8, 10\}$では$M_k(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}E_k$（$1$次元）である。

**証明.**

**(1)**
まず$\mathcal{B}_{X, \delta}$上の一様絶対収束を示す。$\tau = x + iy \in \mathcal{B}_{X, \delta}$と任意の整数対$(a, b) \in \mathbb{Z}^2 \setminus \{(0, 0)\}$をとり、$M := \max(\lvert a\rvert, \lvert b\rvert) \in \mathbb{N}$とおく。

- もし$\lvert a\rvert \ge \frac{M}{2X + 1}$ならば、$\lvert a\tau + b\rvert \ge \lvert\operatorname{Im}(a\tau + b)\rvert = \lvert a\rvert y \ge \frac{\delta}{2X + 1}M$である。
- もし$\lvert a\rvert < \frac{M}{2X + 1}$ならば、$\lvert b\rvert = M$ゆえ三角不等式より$\lvert a\tau + b\rvert \ge \lvert ax + b\rvert \ge \lvert b\rvert - \lvert a\rvert X \ge \bigl(1 - \frac{X}{2X + 1}\bigr)M > \frac{1}{2X + 1}M$である。

よって定数$c_{X, \delta} := \frac{\min(\delta, 1)}{2X + 1} > 0$に対し、すべての$\tau \in \mathcal{B}_{X, \delta}$と$(a, b) \ne (0, 0)$で$\lvert a\tau + b\rvert \ge c_{X, \delta}M$が成り立つ。$\max(\lvert a\rvert, \lvert b\rvert) = M$を満たす整数対は高々$4(2M + 1) - 4 = 8M$個ゆえ、

$$
\sum^{\prime}_{(a, b) \in \mathbb{Z}^2} \sup_{\tau \in \mathcal{B}_{X, \delta}} \frac{1}{\lvert a\tau + b\rvert^k}
\le 8c_{X, \delta}^{-k} \sum_{M=1}^{\infty} \frac{1}{M^{k - 1}} < \infty
$$

となる（$k - 1 \ge 3$）。任意のコンパクト集合$K \subset \mathbb{H}$はある$\mathcal{B}_{X, \delta}$に含まれるため、ワイエルシュトラスの$M$判定法（<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->）と<!--ref:identity-continuation#thm-7-3|第{n}章 定理 {n}.3-->[第7章 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref--> (2)より$G_k$は$\mathbb{H}$上で正則であり、$\mathcal{B}_{X, \delta}$上で一様かつ絶対収束する。

次に任意の$\gamma = \begin{pmatrix} \alpha & \beta \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対し、$a\,\gamma\tau + b = \frac{(a\alpha + b c)\tau + (a\beta + b d)}{c\tau + d}$と書ける。行列$\gamma$は$\mathbb{Z}^2$上の逆行列$\gamma^{-1} \in \mathrm{SL}_2(\mathbb{Z})$をもつため、写像$(a, b) \mapsto (a', b') := (a\alpha + b c, a\beta + b d)$は$\mathbb{Z}^2 \setminus \{(0, 0)\}$上の全単射である。絶対収束級数は項の並べ替えで和が変わらないから、

$$
G_k(\gamma\tau)
= (c\tau + d)^k \sum^{\prime}_{(a, b) \in \mathbb{Z}^2} \frac{1}{\bigl((a\alpha + bc)\tau + (a\beta + bd)\bigr)^k}
= (c\tau + d)^k G_k(\tau)
$$

が成り立つ。

続いてフーリエ展開`(46.2)`を導く。$k$は偶数であるから$(-a\tau - b)^{-k} = (a\tau + b)^{-k}$が成り立つ。$a = 0$の項（$b \ne 0$で$2\zeta(k)$）と$a \ge 1$の項（$a < 0$と一致）に分けて絶対収束のもとで整理し、<!--ref:lattice-theta-poincare#lem-46-2|補題 {n}.2-->[補題 46.2](#lem-46-2)<!--/ref-->を$a\tau \in \mathbb{H}$に適用すると、

$$
\begin{aligned}
G_k(\tau)
&= \sum_{b \in \mathbb{Z} \setminus \{0\}} \frac{1}{b^k} + 2\sum_{a=1}^{\infty}\sum_{b \in \mathbb{Z}}\frac{1}{(a\tau + b)^k} \\
&= 2\zeta(k) + \frac{2(-2\pi i)^k}{(k - 1)!}\sum_{a=1}^{\infty}\sum_{m=1}^{\infty} m^{k-1}\,e(am\tau)
\end{aligned}
$$

を得る。ここで$\sum_{a=1}^\infty\sum_{m=1}^\infty m^{k-1}\lvert e(am\tau)\rvert = \sum_{a=1}^\infty\sum_{m=1}^\infty m^{k-1}e^{-2\pi a m y} < \infty$（$y = \operatorname{Im}(\tau) > 0$）であり、$n := am$とおいて和をまとめると各$n \in \mathbb{N}$の係数は$\sum_{m \mid n} m^{k-1} = \sigma_{k-1}(n)$となるため、式`(46.2)`が得られる。さらに$\sigma_{k-1}(n) \le n \cdot n^{k-1} = n^k$ゆえべき級数$2\zeta(k) + \frac{2(-2\pi i)^k}{(k-1)!}\sum_{n=1}^\infty \sigma_{k-1}(n)u^n$は収束半径が$1$以上であり、$u = 0$を含む$D(0, 1)$上で正則な関数$\widetilde{G_k}(u)$を定める。よって$G_k$は無限遠点でも正則（$a_{G_k}(0) = 2\zeta(k)$）であり、$G_k \in M_k(\mathrm{SL}_2(\mathbb{Z}))$である。

**(2)**
$E_k(\tau) = G_k(\tau)/(2\zeta(k))$も$M_k(\mathrm{SL}_2(\mathbb{Z}))$に属し、定数項は$a_{E_k}(0) = 1$、展開式は$1 + c_k\sum_{n=1}^\infty \sigma_{k-1}(n)e(n\tau)$である。任意の$f \in M_k(\mathrm{SL}_2(\mathbb{Z}))$に対し、$g := f - a_f(0)E_k \in M_k(\mathrm{SL}_2(\mathbb{Z}))$とおくと$a_g(0) = a_f(0) - a_f(0)\cdot 1 = 0$ゆえ$g \in S_k(\mathrm{SL}_2(\mathbb{Z}))$である。また$c E_k \in S_k(\mathrm{SL}_2(\mathbb{Z}))$なら$0 = a_{cE_k}(0) = c$ゆえ直和であり、$M_k(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}E_k \oplus S_k(\mathrm{SL}_2(\mathbb{Z}))$が成り立つ。$k \in \{4, 6, 8, 10\}$では<!--ref:lattice-theta-poincare#cor-46-1|系 {n}.1-->[系 46.1](#cor-46-1)<!--/ref--> (1)より$S_k(\mathrm{SL}_2(\mathbb{Z})) = \{0\}$ゆえ$M_k(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}E_k$である。$\blacksquare$

いまや冒頭の問いであった$E_8$格子の計数問題が解ける。$\theta_{E_8}(\tau)$も$E_4(\tau)$も重さ$4$の$1$次元空間$M_4(\mathrm{SL}_2(\mathbb{Z}))$に属し、しかもともに定数項$1$をもつ。したがって両者は$\mathbb{H}$全域で一致し、<!--ch:modular-forms-theta-->[第45章](../outline.md#ch-modular-forms-theta)<!--/ch-->で求めた最短ベクトル数$r_{E_8}(1) = 240$というただ$1$個の値が、$\zeta(4)$の値すら事前に仮定することなく全係数と$\zeta(4) = \frac{\pi^4}{90}$まで同時に決めてしまう。

<a id="thm-46-3"></a>
> **定理 46.3（$\theta_{E_8} = E_4$と$E_8$格子のベクトル個数公式）**
> 偶ユニモジュラー格子$E_8$の格子テータ級数$\theta_{E_8}(\tau) = 1 + \sum_{n=1}^\infty r_{E_8}(n)\,e(n\tau)$（ここに$r_{E_8}(n) = \#\{v \in E_8 : Q(v) = \frac{1}{2}\langle v, v\rangle = n\} = \#\{v \in E_8 : \langle v, v\rangle = 2n\}$）について、$\mathbb{H}$全域で
>
> $$
> \theta_{E_8}(\tau) = E_4(\tau)
> $$
>
> が成り立つ。したがってすべての正整数$n \in \mathbb{N}$に対して、長さの二乗$2n$をもつ$E_8$格子ベクトルの個数は
>
> $$
> r_{E_8}(n) = 240\,\sigma_3(n) \tag{46.3}
> $$
>
> で与えられ、同時に$\zeta(4) = \frac{\pi^4}{90}$が従う。

**証明.**
<!--ref:modular-forms-theta#thm-45-3|第{n}章 定理 {n}.3-->[第45章 定理 45.3](../outline.md#ch-modular-forms-theta)<!--/ref-->および<!--ref:modular-forms-theta#thm-45-5|定理 {n}.5-->[定理 45.5](../outline.md#ch-modular-forms-theta)<!--/ref-->より、$\theta_{E_8} \in M_4(\mathrm{SL}_2(\mathbb{Z}))$かつ定数項は原点$v = 0$の$1$本による$a_{\theta_{E_8}}(0) = 1$である。<!--ref:lattice-theta-poincare#thm-46-2|定理 {n}.2-->[定理 46.2](#thm-46-2)<!--/ref--> (2)より$M_4(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}E_4$かつ$a_{E_4}(0) = 1$であるから、差$\theta_{E_8} - E_4$は定数項$0$の$M_4(\mathrm{SL}_2(\mathbb{Z}))$の元、すなわち$S_4(\mathrm{SL}_2(\mathbb{Z})) = \{0\}$に属し、$\mathbb{H}$全域で$\theta_{E_8}(\tau) = E_4(\tau)$を得る。

$u = e(\tau) \in D^*(0, 1)$とおくと$D(0, 1)$上で$\widetilde{\theta_{E_8}}(u) = \widetilde{E_4}(u)$が成り立ち、テイラー係数の一意性（<!--ref:complex-powers#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-holomorphic-and-complex-powers.md#thm-5-3)<!--/ref--> (3)）からすべての$n \in \mathbb{N}$に対して

$$
r_{E_8}(n) = \frac{(2\pi)^4}{6\zeta(4)}\,\sigma_3(n)
$$

が成立する。ここで$n = 1$を代入すると、$\sigma_3(1) = 1$および<!--ref:modular-forms-theta#thm-45-3|第{n}章 定理 {n}.3-->[第45章 定理 45.3](../outline.md#ch-modular-forms-theta)<!--/ref-->の最短ベクトル数$r_{E_8}(1) = 240$から

$$
\frac{(2\pi)^4}{6\zeta(4)} = 240
$$

と定まり、すべての$n \in \mathbb{N}$に対して$r_{E_8}(n) = 240\,\sigma_3(n)$、さらに$\zeta(4) = \frac{16\pi^4}{6 \cdot 240} = \frac{\pi^4}{90}$を得る。$\blacksquare$

式`(46.3)`を使って、$n = 2$（長さの二乗$4$）と$n = 3$（長さの二乗$6$）の格子点数を手計算で確かめてみよう。

$$
\begin{aligned}
r_{E_8}(2) &= 240\,\sigma_3(2) = 240\,(1^3 + 2^3) = 240 \times 9 = 2160, \\
r_{E_8}(3) &= 240\,\sigma_3(3) = 240\,(1^3 + 3^3) = 240 \times 28 = 6720.
\end{aligned}
$$

<!--ch:modular-forms-theta-->[第45章](../outline.md#ch-modular-forms-theta)<!--/ch-->のように$8$個の座標を直接数え上げることなく、モジュラー性だけから$2160$本や$6720$本という正確な整数がただちに計算できる。

一方、重さ$12$以上ではもはや$S_k(\mathrm{SL}_2(\mathbb{Z}))$が$0$とは限らず、$E_4(\tau)^3$と$E_6(\tau)^2$という$2$通りの重さ$12$のモジュラー形式がともに定数項$1$をもつ。両者の差をとると先頭の定数項が消え、第$1$フーリエ係数が消えないことから**尖点形式**（カスプ形式）の最初の具体例が生まれる。

<a id="def-46-3"></a>
> **定義 46.3（判別式形式$\Delta(\tau)$）**
> 重さ$4$と重さ$6$の正規化アイゼンシュタイン級数$E_4(\tau), E_6(\tau)$に対して、<!--ref:lattice-theta-poincare#thm-46-2|定理 {n}.2-->[定理 46.2](#thm-46-2)<!--/ref-->の係数$c_4 = 240 > 0$および$c_6 = \frac{(-2\pi i)^6}{5!\,\zeta(6)} < 0$を用いると、重さ$12$の差$E_4(\tau)^3 - E_6(\tau)^2$の$e(\tau)$の係数は$3c_4 - 2c_6 > 3 \cdot 240 = 720 > 0$（より具体的に<!--ref:continuation#lem-12-2|第{n}章 補題 {n}.2-->[第12章 補題 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#lem-12-2)<!--/ref-->と<!--ex:functional-equation#exr-13-1|第{n}章 問題 {n}.1-->[第13章 問題 13.1](../exercises/ex13.md#exr-13-1)<!--/ex-->の$\zeta(6) = \frac{\pi^6}{945}$から$c_6 = -504$、よって$3c_4 - 2c_6 = 1728$）となる。先頭係数で正規化した
>
> $$
> \Delta(\tau) := \frac{E_4(\tau)^3 - E_6(\tau)^2}{3c_4 - 2c_6} = \frac{E_4(\tau)^3 - E_6(\tau)^2}{1728} \qquad (\tau \in \mathbb{H})
> $$
>
> を**モジュラー判別式**（modular discriminant、または単に**判別式形式**）という。

この$\Delta(\tau)$は$\mathbb{H}$上で決して$0$にならず、重さ$12$の尖点形式空間をただ$1$本で張ることが次の命題で直ちに確かめられる。

<a id="prop-46-1"></a>
> **命題 46.1（判別式形式$\Delta(\tau)$の非消滅と$S_{12}(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}\Delta$）**
> 1. $\Delta \in S_{12}(\mathrm{SL}_2(\mathbb{Z}))$であり、フーリエ展開の初めの$2$項は$\Delta(\tau) = e(\tau) - 24\,e(2\tau) + \cdots$、とくに$a_\Delta(1) = 1,\ a_\Delta(2) = -24$である。
> 2. $v_\infty(\Delta) = 1$であり、$\mathbb{H}$上のすべての点$\tau \in \mathbb{H}$で$\Delta(\tau) \ne 0$が成り立つ。
> 3. 重さ$12$の尖点形式空間とモジュラー形式空間はそれぞれ$S_{12}(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}\Delta$（$1$次元）および$M_{12}(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}E_{12} \oplus \mathbb{C}\Delta$（$2$次元）である。

**証明.**

**(1)**
$E_4 \in M_4(\mathrm{SL}_2(\mathbb{Z}))$と$E_6 \in M_6(\mathrm{SL}_2(\mathbb{Z}))$より、積の変換則と無限遠点正則性から$E_4^3, E_6^2 \in M_{12}(\mathrm{SL}_2(\mathbb{Z}))$、よって線形結合$\Delta \in M_{12}(\mathrm{SL}_2(\mathbb{Z}))$である。$u = e(\tau)$とおいて$E_4(\tau) = 1 + 240(u + 9u^2 + \cdots)$、$E_6(\tau) = 1 - 504(u + 33u^2 + \cdots)$（$\sigma_5(2) = 1 + 32 = 33$）をべき乗展開すると、

$$
\begin{aligned}
E_4(\tau)^3 &= 1 + 720 u + (3 \cdot 240 \cdot 9 + 3 \cdot 240^2)u^2 + \cdots \\
&= 1 + 720 u + 179280 u^2 + \cdots, \\
E_6(\tau)^2 &= 1 - 1008 u + (-2 \cdot 504 \cdot 33 + 504^2)u^2 + \cdots \\
&= 1 - 1008 u + 220752 u^2 + \cdots
\end{aligned}
$$

となる。差をとると定数項が消え、$u$の係数は$720 - (-1008) = 1728$、$u^2$の係数は$179280 - 220752 = -41472 = -24 \times 1728$であるから、$1728$で割って$\Delta(\tau) = u - 24 u^2 + \cdots \in S_{12}(\mathrm{SL}_2(\mathbb{Z}))$を得る。

**(2)**
$a_\Delta(0) = 0,\ a_\Delta(1) = 1 \ne 0$ゆえ$v_\infty(\Delta) = 1$である。<!--ref:lattice-theta-poincare#thm-46-1|定理 {n}.1-->[定理 46.1](#thm-46-1)<!--/ref-->（$k = 12$）を$\Delta$に適用すると、

$$
1 + \frac{1}{2}v_i(\Delta) + \frac{1}{3}v_\rho(\Delta) + \sum^{\prime}_{[\tau]} v_\tau(\Delta) = \frac{12}{12} = 1
$$

となり、非負性から$\mathbb{H}$上のすべての$\tau$で$v_\tau(\Delta) = 0$、すなわち$\Delta(\tau) \ne 0$が従う。

**(3)**
任意の$f \in S_{12}(\mathrm{SL}_2(\mathbb{Z}))$に対し、差$g := f - a_f(1)\Delta \in M_{12}(\mathrm{SL}_2(\mathbb{Z}))$は$a_g(0) = a_g(1) = 0$を満たす。<!--ref:lattice-theta-poincare#cor-46-1|系 {n}.1-->[系 46.1](#cor-46-1)<!--/ref--> (2)により$\Phi_{12}(g) = (a_g(0), a_g(1)) = (0, 0)$から$g \equiv 0$、すなわち$f = a_f(1)\Delta$を得る。よって$S_{12}(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}\Delta$であり、<!--ref:lattice-theta-poincare#thm-46-2|定理 {n}.2-->[定理 46.2](#thm-46-2)<!--/ref--> (2)と合わせて$M_{12}(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}E_{12} \oplus \mathbb{C}\Delta$となる。$\blacksquare$

---

<a id="sec-46-3"></a>
## §46.3 ピーターソン内積

::: prereq
### コーシー＝リーマンの方程式と一致の定理 | <!--ref:complex-powers#thm-5-1|第{n}章 §{n}.2 定理 {n}.1-->[第5章 §5.2 定理 5.1](./ch05-holomorphic-and-complex-powers.md#thm-5-1)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->
正則関数の実偏導関数が満たす関係式、および連結領域上の一致の定理。

### モジュラー群の作用と基本領域 | <!--ref:modular-forms-theta#lem-45-3|第{n}章 補題 {n}.3-->[第45章 補題 45.3](../outline.md#ch-modular-forms-theta)<!--/ref-->・<!--ref:modular-forms-theta#thm-45-4|定理 {n}.4-->[定理 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->
$\operatorname{Im}(\gamma\tau) = \operatorname{Im}(\tau)/\lvert c\tau + d\rvert^2$の変換公式と基本領域$\mathcal{F}$による被覆。

### 尖点形式の定義とモジュラー形式空間の分解 | <!--ref:modular-forms-theta#def-45-8|第{n}章 定義 {n}.8-->[第45章 定義 45.8](../outline.md#ch-modular-forms-theta)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-46-2|§{n}.2 定理 {n}.2-->[§46.2 定理 46.2](#thm-46-2)<!--/ref-->
尖点形式（カスプ形式）の無限遠点での消滅と直和分解$M_k = \mathbb{C}E_k \oplus S_k$。
:::

重さ$12$以上で$S_k(\mathrm{SL}_2(\mathbb{Z}))$が非自明になると、定数項$a_f(0)$は常に$0$であるから、先頭係数の比較とは別に、尖点形式$f(\tau) = \sum_{n=1}^\infty a_f(n)e(n\tau)$の内部から任意の番号$m$の係数$a_f(m)$を取り出す解析的な道具が欲しくなる。

仕組みを掴むため、まずは単位区間$[0, 1]$上の有限三角多項式$g(x) = \sum_{n=1}^N a_n e(nx)$を考えよう。この空間に、最初の変数で共役をとる規約を採用した<!--mn:mn-46-5-->第$2$変数について線形なエルミート内積

$$
\langle \phi, \psi\rangle_{[0, 1]} := \int_0^1 \overline{\phi(x)}\,\psi(x)\,dx
$$

を定めると、単一波$\phi_m(x) := e(mx)$（$1 \le m \le N$）に対し直交性$\int_0^1 e((n - m)x)\,dx = \delta_{n, m}$から$\langle \phi_m, g\rangle_{[0, 1]} = a_m$と第$m$成分だけが取り出せる。

::: margin mn-46-5 | 内積の線形性の向き | 最初の変数で共役をとる規約を採用した
本書では一貫して、内積の第1変数に複素共役を置き第2変数を線形とする規約（数学・量子力学の多くや<!--ch:hermitian-lattices..arithmetic-lower-bound-->[第47章](../outline.md#ch-hermitian-lattices)〜[第55章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->のエルミート内積と同じ向き）を用います。一方、後の節で参照するルドニックの講義録では第1変数線形の規約がとられています。
:::

この考えを上半平面$\mathbb{H}$上の尖点形式$S_k(\mathrm{SL}_2(\mathbb{Z}))$へ移すには、$1$変数の区間$[0, 1]$を$\mathrm{SL}_2(\mathbb{Z})$の対称性と両立する領域と積分測度に置き換える必要がある。帯領域$\{x + iy : 0 \le x \le 1,\ y > 0\}$上の素朴な面積要素$dx\,dy$は一次分数変換$\tau \mapsto \gamma\tau$で不変にならないが、**ハンス・ピーターソン**（Hans Petersson）が1939年の論文[`[Pet1939]`](../references/bibliography.md#bib-pet1939)で導入した内積は、$\operatorname{Im}(\tau)^k$と$dx\,dy/y^2$を組み合わせることで基本領域$\mathcal{F}$上の積分を$\mathrm{SL}_2(\mathbb{Z})$不変にし、さらに尖点形式の指数減衰によって収束を保証する。ピーターソンは<!--ch:dedekind-hecke-->[第44章](../outline.md#ch-dedekind-hecke)<!--/ch-->で学んだエーリッヒ・ヘッケに師事し1925年に博士号を取得した研究者（[`[Pet1939]`](../references/bibliography.md#bib-pet1939)併記の伝記に基づく）であり、1939年論文で確立されたのはこの不変内積であって、次節で扱うポアンカレ級数そのものではない。

まず一般の曲面理論を仮定せずに、$2$変数の変数変換と初等積分だけで面積要素の不変性と基本領域の面積を確かめよう。

<a id="lem-46-3"></a>
> **補題 46.3（双曲面積要素の不変性・基本領域の体積と$\Gamma_\infty$）**
> 1. 任意の$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{R})$と$\tau = x + iy \in \mathbb{H}$に対し、$w(\tau) := \gamma\tau = u(x, y) + iv(x, y)$とおく。このとき実$2$変数写像$(x, y) \mapsto (u, v)$のヤコビ行列式は$\det\frac{\partial(u, v)}{\partial(x, y)} = \lvert c\tau + d\rvert^{-4} > 0$であり、不変性
>
>    $$
>    \frac{1}{v(x, y)^2}\det\frac{\partial(u, v)}{\partial(x, y)} = \frac{1}{y^2}
>    $$
>
>    が成り立つ。また$Y \ge 1$に対し$\mathcal{F}_Y := \{\tau \in \overline{\mathcal{F}} : \operatorname{Im}(\tau) \le Y\}$とおくと、
>
>    $$
>    \iint_{\mathcal{F}_Y} \frac{dx\,dy}{y^2} = \frac{\pi}{3} - \frac{1}{Y} \xrightarrow{Y \to +\infty} \frac{\pi}{3}
>    $$
>
>    である。
> 2. 任意の整数$k \in \mathbb{Z}$、$f, g \in M_k(\mathrm{SL}_2(\mathbb{Z}))$、および$\gamma \in \mathrm{SL}_2(\mathbb{Z})$に対して、積の変換則
>
>    $$
>    \overline{f(\gamma\tau)}\,g(\gamma\tau)\,\bigl(\operatorname{Im}(\gamma\tau)\bigr)^k = \overline{f(\tau)}\,g(\tau)\,y^k
>    $$
>
>    が成り立つ。さらに$\mathbb{H}$上の虚部を保つ$\mathrm{SL}_2(\mathbb{Z})$の元の集合$\Gamma_\infty := \{\gamma \in \mathrm{SL}_2(\mathbb{Z}) : \forall \tau \in \mathbb{H},\ \operatorname{Im}(\gamma\tau) = \operatorname{Im}(\tau)\}$は$\{\pm T^n : n \in \mathbb{Z}\}$に一致する。

**証明.**

**(1)**
$w(\tau) = \frac{a\tau + b}{c\tau + d}$は$\mathbb{H}$上正則で、$ad - bc = 1$より複素導関数は$w'(\tau) = (c\tau + d)^{-2} \ne 0$である。コーシー＝リーマンの方程式（<!--ref:complex-powers#thm-5-1|第{n}章 定理 {n}.1-->[第5章 定理 5.1](./ch05-holomorphic-and-complex-powers.md#thm-5-1)<!--/ref-->）より$\partial_y u = -\partial_x v$、$\partial_y v = \partial_x u$および$w'(\tau) = \partial_x u + i\,\partial_x v$が成り立つから、

$$
\det\frac{\partial(u, v)}{\partial(x, y)}
= (\partial_x u)(\partial_y v) - (\partial_y u)(\partial_x v)
= (\partial_x u)^2 + (\partial_x v)^2
= \lvert w'(\tau)\rvert^2
= \frac{1}{\lvert c\tau + d\rvert^4} > 0
$$

となる。一方、<!--ref:modular-forms-theta#lem-45-3|第{n}章 補題 {n}.3-->[第45章 補題 45.3](../outline.md#ch-modular-forms-theta)<!--/ref-->より$v(x, y) = \operatorname{Im}(\gamma\tau) = \frac{y}{\lvert c\tau + d\rvert^2}$であるから、

$$
\frac{1}{v(x, y)^2}\det\frac{\partial(u, v)}{\partial(x, y)}
= \frac{\lvert c\tau + d\rvert^4}{y^2}\cdot\frac{1}{\lvert c\tau + d\rvert^4}
= \frac{1}{y^2}
$$

が従う。また$Y \ge 1$の$\mathcal{F}_Y = \{(x, y) : -\frac{1}{2} \le x \le \frac{1}{2},\ \sqrt{1 - x^2} \le y \le Y\}$では、累次積分で直接計算すると

$$
\begin{aligned}
\iint_{\mathcal{F}_Y}\frac{dx\,dy}{y^2}
&= \int_{-1/2}^{1/2}\left[-\frac{1}{y}\right]_{\sqrt{1 - x^2}}^Y dx \\
&= \int_{-1/2}^{1/2}\frac{dx}{\sqrt{1 - x^2}} - \frac{1}{Y} \\
&= \Bigl[\arcsin x\Bigr]_{-1/2}^{1/2} - \frac{1}{Y}
= \frac{\pi}{3} - \frac{1}{Y}
\end{aligned}
$$

となり、$Y \to +\infty$で$\frac{\pi}{3}$へ収束する。

**(2)**
$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対し$f(\gamma\tau) = (c\tau + d)^k f(\tau)$、$g(\gamma\tau) = (c\tau + d)^k g(\tau)$および$\operatorname{Im}(\gamma\tau) = y\lvert c\tau + d\rvert^{-2}$を代入すると、

$$
\begin{aligned}
\overline{f(\gamma\tau)}\,g(\gamma\tau)\,\bigl(\operatorname{Im}(\gamma\tau)\bigr)^k
&= \overline{(c\tau + d)^k}\,\overline{f(\tau)}\,(c\tau + d)^k g(\tau)\,\frac{y^k}{\lvert c\tau + d\rvert^{2k}} \\
&= \overline{f(\tau)}\,g(\tau)\,y^k
\end{aligned}
$$

を得る。また$\gamma \in \Gamma_\infty$では全$\tau \in \mathbb{H}$で$\lvert c\tau + d\rvert = 1$となり、$\tau = iy$で$y \to +\infty$とすれば$c = 0$が従う。よって$ad = 1$より$a = d = \pm 1$であり、$\gamma = \pm\begin{pmatrix} 1 & \pm b \\ 0 & 1 \end{pmatrix} = \pm T^{\pm b}$となる（逆の包含は明らかである）。$\blacksquare$

ここで$\mathcal{F}_Y$の積分が$Y \to +\infty$で収束するための解析的鍵を証明する。尖点形式$f \in S_k(\mathrm{SL}_2(\mathbb{Z}))$は無限遠点で$e^{-2\pi y}$の速さで減衰するだけでなく、その重み付き大きさ$y^{k/2}\lvert f(\tau)\rvert$が**$\mathbb{H}$全域で一様に有界**になる。この性質は次節の$y \to 0+$側の積分評価でも決定的な働きをする。

<a id="prop-46-2"></a>
> **命題 46.2（尖点形式における$y^{k/2}\lvert f(\tau)\rvert$の大域有界性）**
> 任意の整数$k \in \mathbb{Z}$と尖点形式$f \in S_k(\mathrm{SL}_2(\mathbb{Z}))$に対し、次が成り立つ。
>
> 1. ある定数$M_0 \ge 0$が存在して、$y = \operatorname{Im}(\tau) \ge \frac{1}{2}$を満たすすべての$\tau \in \mathbb{H}$で
>
>    $$
>    \lvert f(\tau)\rvert \le M_0\,e^{-2\pi y}.
>    $$
>
> 2. ある定数$M_f \ge 0$が存在して、$\mathbb{H}$全域のすべての$\tau = x + iy \in \mathbb{H}$で
>
>    $$
>    y^{k/2}\lvert f(\tau)\rvert \le M_f \qquad \bigl(\text{すなわち } \lvert f(x + iy)\rvert \le M_f\,y^{-k/2}\bigr)
>    $$
>
>    が成り立つ。

**証明.**

**(1)**
$f \in S_k(\mathrm{SL}_2(\mathbb{Z}))$より$a_f(0) = 0$であるから、$D(0, 1)$上で正則な$\widetilde{f}(u)$は$\widetilde{f}(u) = u\,h(u)$（$h(u) := \sum_{n=1}^\infty a_f(n)u^{n-1}$は$D(0, 1)$上正則）と書ける。半径$r_1 := e^{-\pi} < 1$の閉円板$\overline{D(0, r_1)}$はコンパクトゆえ連続関数$\lvert h\rvert$は最大値$M_0 := \max_{\lvert u\rvert \le r_1}\lvert h(u)\rvert \ge 0$をとる。$y \ge \frac{1}{2}$のとき$\lvert u\rvert = \lvert e(\tau)\rvert = e^{-2\pi y} \le e^{-\pi} = r_1$であるから、

$$
\lvert f(\tau)\rvert = \lvert u\rvert\,\lvert h(u)\rvert \le M_0\,e^{-2\pi y}
$$

が成り立つ。

**(2)**
$y \ge \frac{\sqrt{3}}{2} > \frac{1}{2}$上で連続な関数$y \mapsto y^{k/2}e^{-2\pi y}$は$y \to +\infty$で$0$へ収束するため、$[\frac{\sqrt{3}}{2}, \infty)$上で有界であり、定数$C_k := \sup_{y \ge \sqrt{3}/2}\bigl(y^{k/2}e^{-2\pi y}\bigr) < \infty$をとれる。$M_f := M_0 C_k \ge 0$とおくと、すべての$\tau \in \overline{\mathcal{F}}$（$\operatorname{Im}(\tau) \ge \frac{\sqrt{3}}{2}$）に対して(1)より

$$
(\operatorname{Im}\tau)^{k/2}\lvert f(\tau)\rvert \le M_0 (\operatorname{Im}\tau)^{k/2}e^{-2\pi \operatorname{Im}(\tau)} \le M_f
$$

が成り立つ。さらに任意の$\tau \in \mathbb{H}$に対して<!--ref:modular-forms-theta#thm-45-4|第{n}章 定理 {n}.4-->[第45章 定理 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->より$\gamma\tau \in \mathcal{F}$を満たす$\gamma \in \mathrm{SL}_2(\mathbb{Z})$が存在し、<!--ref:lattice-theta-poincare#lem-46-3|補題 {n}.3-->[補題 46.3](#lem-46-3)<!--/ref--> (2)（$g = f$の平方根）により

$$
y^{k/2}\lvert f(\tau)\rvert
= \bigl(\operatorname{Im}(\gamma\tau)\bigr)^{k/2}\lvert f(\gamma\tau)\rvert
\le M_f
$$

となるため、$\mathbb{H}$全域で有界性が成り立つ。$\blacksquare$

なお、定数項が消えないアイゼンシュタイン級数$E_4$では$\lim_{y \to +\infty}E_4(iy) = 1$ゆえ$y^2\lvert E_4(iy)\rvert \sim y^2 \to +\infty$となり、命題46.2 (2)は尖点形式に特有の性質であることが分かる。この大域有界性と基本領域の有限面積$\frac{\pi}{3}$により、$S_k(\mathrm{SL}_2(\mathbb{Z}))$上のピーターソン内積を広義リーマン積分として厳密に定義できる。

<a id="def-46-4"></a>
> **定義 46.4（ピーターソン内積）**
> 整数$k \in \mathbb{Z}$と$2$つの尖点形式$f, g \in S_k(\mathrm{SL}_2(\mathbb{Z}))$に対し、有界閉領域$\mathcal{F}_Y = \{\tau \in \overline{\mathcal{F}} : \operatorname{Im}(\tau) \le Y\}$（$Y \ge 1$）上の通常の$2$重リーマン積分の極限として、**ピーターソン内積**（Petersson inner product）を
>
> $$
> \langle f, g\rangle := \lim_{Y \to +\infty} \iint_{\mathcal{F}_Y} \overline{f(\tau)}\,g(\tau)\,y^k\,\frac{dx\,dy}{y^2}
> $$
>
> と定める（慣習上$\iint_{\mathcal{F}}\overline{f(\tau)}\,g(\tau)\,y^k\,\frac{dx\,dy}{y^2}$とも記す。この極限が存在して有限値になることは直後の<!--ref:lattice-theta-poincare#thm-46-4|定理 {n}.4-->[定理 46.4](#thm-46-4)<!--/ref-->で証明する）。

基本領域$\mathcal{F}$の下端は円弧$y = \sqrt{1 - x^2}$であるため、長方形領域を前提とする<!--ref:improper-schwartz#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-improper-integrals-and-schwartz-space.md#thm-17-2)<!--/ref-->を直接引用するのではなく、$\mathcal{F}_Y$上の有限切断とその単調極限によって収束と内積公理を直接証明しよう。

<a id="thm-46-4"></a>
> **定理 46.4（ピーターソン内積の収束と正定値エルミート性）**
> 任意の整数$k \in \mathbb{Z}$に対して、<!--ref:lattice-theta-poincare#def-46-4|定義 {n}.4-->[定義 46.4](#def-46-4)<!--/ref-->の極限$\langle f, g\rangle$はすべての$f, g \in S_k(\mathrm{SL}_2(\mathbb{Z}))$に対して絶対収束し、$S_k(\mathrm{SL}_2(\mathbb{Z}))$上の正定値エルミート内積（第$2$変数について線形）を定める。すなわち任意の$f, g, h \in S_k(\mathrm{SL}_2(\mathbb{Z}))$と$\alpha, \beta \in \mathbb{C}$に対して次が成り立つ。
>
> 1. $\langle f, \alpha g + \beta h\rangle = \alpha\langle f, g\rangle + \beta\langle f, h\rangle$、および$\langle g, f\rangle = \overline{\langle f, g\rangle}$。
> 2. $\langle f, f\rangle \ge 0$であり、$\langle f, f\rangle = 0 \iff f \equiv 0$。

**証明.**

**(1)**
まず$f, g \in S_k(\mathrm{SL}_2(\mathbb{Z}))$に対し$\phi(x, y) := \overline{f(x + iy)}\,g(x + iy)\,y^k$とおく。$\phi$は$\overline{\mathcal{F}}$上で連続ゆえ任意の$Y \ge 1$で$\mathcal{F}_Y$上リーマン可積分である。<!--ref:lattice-theta-poincare#prop-46-2|命題 {n}.2-->[命題 46.2](#prop-46-2)<!--/ref--> (2)より$\overline{\mathcal{F}}$上で$\lvert\phi(x, y)\rvert = \bigl(y^{k/2}\lvert f\rvert\bigr)\bigl(y^{k/2}\lvert g\rvert\bigr) \le M_f M_g$と有界であるから、<!--ref:lattice-theta-poincare#lem-46-3|補題 {n}.3-->[補題 46.3](#lem-46-3)<!--/ref--> (1)よりすべての$Y \ge 1$で

$$
\iint_{\mathcal{F}_Y} \lvert\phi(x, y)\rvert\,\frac{dx\,dy}{y^2}
\le M_f M_g \iint_{\mathcal{F}_Y}\frac{dx\,dy}{y^2}
\le \frac{\pi}{3} M_f M_g < \infty
$$

が成り立つ。実部と虚部それぞれを正部分$\max(u, 0) \ge 0$と負部分$\max(-u, 0) \ge 0$に分ければ、各部分はいずれも$Y \ge 1$に関して単調非減少かつ$\frac{\pi}{3}M_f M_g$で上に有界ゆえ$Y \to +\infty$で有限極限をもつ（あるいは$1 < Y_1 < Y_2$に対し差が$M_f M_g(\frac{1}{Y_1} - \frac{1}{Y_2}) \to 0$よりコーシーの収束判定法からも直ちに従う）。よって$\langle f, g\rangle$は絶対収束して有限複素数に定まる。

第$2$変数に関する線形性は$\mathcal{F}_Y$上の通常の$2$重積分の線形性で極限$Y \to +\infty$をとれば従う。共役対称性も各$Y \ge 1$で$\overline{\phi(x, y)} = \overline{g(\tau)}\,f(\tau)\,y^k$より極限をとって$\langle g, f\rangle = \overline{\langle f, g\rangle}$を得る。

**(2)**
$g = f$では被積分関数$\lvert f(\tau)\rvert^2 y^{k-2} \ge 0$ゆえ、$Y \ge 1$に関する積分の単調性から$\langle f, f\rangle \ge 0$である。もし$f \equiv 0$なら明らかに$\langle f, f\rangle = 0$となる。逆に$\langle f, f\rangle = 0$と仮定すると、任意の$Y \ge 2$に対し$\mathcal{F}_Y$上の非負関数の積分が$0 \le \iint_{\mathcal{F}_Y}\lvert f\rvert^2 y^{k-2}\,dx\,dy \le \langle f, f\rangle = 0$を満たす。もしある点$\tau_0 \in \operatorname{Int}(\mathcal{F}_2)$で$f(\tau_0) \ne 0$ならば、連続性により$\overline{D(\tau_0, r)} \subset \operatorname{Int}(\mathcal{F}_2)$上で$\lvert f(\tau)\rvert^2 y^{k-2} \ge c_0 > 0$となる小閉円板が存在し、$\iint_{\mathcal{F}_2}\lvert f\rvert^2 y^{k-2}\,dx\,dy \ge \pi r^2 c_0 > 0$となって矛盾する。よって非空開集合$\operatorname{Int}(\mathcal{F}_2)$上で$f = 0$であり、連結領域$\mathbb{H}$上の一致の定理（<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->）から$\mathbb{H}$全域で$f \equiv 0$が結論される。$\blacksquare$

なお本章では全モジュラー群$\mathrm{SL}_2(\mathbb{Z})$上の形式を扱うが、合同部分群$\Gamma_0(N) := \bigl\{\begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z}) : N \mid c\bigr\}$のように有限指数$[\mathrm{SL}_2(\mathbb{Z}) : \Gamma_0(N)] < \infty$をもつ部分群上でも、双曲面積要素の不変性（<!--ref:lattice-theta-poincare#lem-46-3|補題 {n}.3-->[補題 46.3](#lem-46-3)<!--/ref--> (1)）はそのまま保たれる。すべての尖点で消える尖点形式に対しては、基本領域$\mathcal{F}$を有限個の右剰余類代表で移した領域上の和をとり（必要に応じて指数で正規化して）同様の収束する内積が定義できる。

---

<a id="sec-46-4"></a>
## §46.4 ポアンカレ級数と開展

::: prereq
### ベズーの等式とガンマ関数の階乗値 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->・<!--ref:gamma-function#lem-11-1|第{n}章 §{n}.1 補題 {n}.1-->[第11章 §11.1 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->
互いに素な整数に対するベズーの等式と整除性、および正整数に対する$\Gamma(n + 1) = n!$。

### 除去可能特異点と正則関数列の収束 | <!--ref:residues#thm-8-2|第{n}章 §{n}.2 定理 {n}.2-->[第8章 §8.2 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref-->・<!--ref:identity-continuation#thm-7-3|第{n}章 §{n}.2 定理 {n}.3-->[第7章 §7.2 定理 7.3](./ch07-identity-theorem-and-zeta-extension.md#thm-7-3)<!--/ref-->
有界な孤立特異点の正則補完、および広義一様収束する正則関数列の正則性。

### スラッシュ作用素のコサイクル関係と基本領域 | <!--ref:modular-forms-theta#lem-45-4|第{n}章 補題 {n}.4-->[第45章 補題 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->・<!--ref:modular-forms-theta#thm-45-4|定理 {n}.4-->[定理 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->
$(f|_k\gamma_1)|_k\gamma_2 = f|_k(\gamma_1\gamma_2)$（コサイクル関係）と基本領域$\mathcal{F}$による被覆および境界同一視。

### 尖点形式の大域有界性とピーターソン内積 | <!--ref:lattice-theta-poincare#prop-46-2|§{n}.3 命題 {n}.2-->[§46.3 命題 46.2](#prop-46-2)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-46-4|定理 {n}.4-->[定理 46.4](#thm-46-4)<!--/ref-->
$\mathbb{H}$全域での$y^{k/2}\lvert f(\tau)\rvert \le M_f$、および$S_k(\mathrm{SL}_2(\mathbb{Z}))$上のピーターソン内積の性質。
:::

ピーターソン内積が手に入った今、空間$S_k(\mathrm{SL}_2(\mathbb{Z}))$の中に「任意の尖点形式$f$と内積をとると第$m$フーリエ係数$a_f(m)$を返してくれる要素$P_m$」を実際に構成したい。前節の有限和模型で第$m$成分を取り出した種関数$e(m\tau)$（$m \in \mathbb{N}$）は、平行移動$T$と符号反転$-I$からなる部分群$\Gamma_\infty = \{\pm T^n : n \in \mathbb{Z}\}$のもとでしか重さ$k$の変換則（偶数$k$に対して$j(\gamma, \tau)^{-k}e(m\,\gamma\tau) = e(m\tau)$）を満たさない。

そこで**アンリ・ポアンカレ**（Henri Poincaré）に遡るアイデアにより、種$e(m\tau)$を剰余類空間$\Gamma_\infty \backslash \mathrm{SL}_2(\mathbb{Z})$の代表元にわたって平均化した級数を定義する。本節の収束・尖点性と開展公式の構成は**ゼエヴ・ルドニック**（Zeev Rudnick）の講義録[`[Rud19]`](../references/bibliography.md#bib-rud19) Lemma 2.1・Theorem 2.2 に基づく（ただし[`[Rud19]`](../references/bibliography.md#bib-rud19)の内積は第$1$変数線形であるのに対し、本書では第$2$変数線形として計算する）。

まず$\Gamma_\infty \backslash \mathrm{SL}_2(\mathbb{Z})$の代表系を重複なく記述しよう。剰余類をそのまま和にすると、平行移動$\tau \mapsto \tau + n$や負の単位行列$-I$による重複を数えてしまう恐れがあるためである。

<a id="lem-46-4"></a>
> **補題 46.4（剰余類$\Gamma_\infty \backslash \mathrm{SL}_2(\mathbb{Z})$と互いに素な最下行の代表系）**
> 1. $\mathcal{C}_+ := \{(0, 1)\} \cup \{(c, d) \in \mathbb{Z}^2 : c \ge 1,\ \gcd(c, d) = 1\}$とおくと、行列の最下行を符号$\pm 1$の違いを同一視してとる写像
>
>    $$
>    \Gamma_\infty \backslash \mathrm{SL}_2(\mathbb{Z}) \longrightarrow \mathcal{C}_+, \qquad
>    \Gamma_\infty \begin{pmatrix} a & b \\ c & d \end{pmatrix} \longmapsto \pm(c, d) \in \mathcal{C}_+
>    $$
>
>    は well-defined な全単射である。
> 2. $\Gamma_\infty \backslash \mathrm{SL}_2(\mathbb{Z})$の固定した代表系を、各代表の最下行が$\mathcal{C}_+$に属するよう符号を選んだ$\mathcal{R}_\infty \subset \mathrm{SL}_2(\mathbb{Z})$（とくに$(0, 1)$の代表には単位行列$I$を選ぶ）とすると、$\mathrm{PSL}_2(\mathbb{Z})$のすべての元は$(n, \gamma) \in \mathbb{Z} \times \mathcal{R}_\infty$によって$[T^n\gamma]$の形で一意に表される。さらに偶数$k \in 2\mathbb{Z}$と$m \in \mathbb{Z}$に対し、$j(\gamma, \tau)^{-k}e(m\,\gamma\tau)$は$\gamma$の選び方に依らず右剰余類$\Gamma_\infty\gamma$のみに依存する。

**証明.**

**(1)**
任意の$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$で$ad - bc = 1$ゆえ$\gcd(c, d) = 1$である（<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->）。もし$c = 0$なら$ad = 1$ゆえ$(c, d) = (0, \pm 1)$であり、符号を合わせて$(0, 1) \in \mathcal{C}_+$に一致する。$c \ne 0$なら$(c, d)$と$-(c, d)$のちょうど一方が$c \ge 1$を満たし$\mathcal{C}_+$に入る。

次に$\gamma' = \begin{pmatrix} a' & b' \\ c' & d' \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対し、$\gamma' \in \Gamma_\infty\gamma \iff \exists \epsilon \in \{\pm 1\},\ n \in \mathbb{Z},\ \gamma' = \epsilon T^n \gamma$を調べる。

$$
\epsilon T^n \gamma = \epsilon \begin{pmatrix} a + nc & b + nd \\ c & d \end{pmatrix}
$$

であるから、$\gamma' \in \Gamma_\infty\gamma$ならば最下行は$(c', d') = \epsilon(c, d)$と一致し、写像は well-defined である。逆に$(c', d') = \epsilon(c, d)$（$\epsilon \in \{\pm 1\}$）のとき、$\gamma^{-1} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$より積$\gamma'\gamma^{-1} \in \mathrm{SL}_2(\mathbb{Z})$の最下行は$(c'd - d'c,\ -c'b + d'a) = (\epsilon(cd - dc),\ \epsilon(ad - bc)) = (0, \epsilon)$となる。$\det(\gamma'\gamma^{-1}) = 1$より左上成分も$\epsilon$と定まるから、右上成分を$\epsilon n$（$n \in \mathbb{Z}$）とおけば$\gamma'\gamma^{-1} = \begin{pmatrix} \epsilon & \epsilon n \\ 0 & \epsilon \end{pmatrix} = \epsilon T^n \in \Gamma_\infty$、すなわち$\gamma' = \epsilon T^n\gamma \in \Gamma_\infty\gamma$となる。よって写像は単射である。さらに任意の$(c, d) \in \mathcal{C}_+$に対して$\gcd(c, d) = 1$ゆえベズーの等式（<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref--> (1)）から$ad - bc = 1$なる$a, b \in \mathbb{Z}$が存在し、写像は全射である。

**(2)**
任意の$g \in \mathrm{SL}_2(\mathbb{Z})$は剰余類分解より$\Gamma_\infty\gamma$（$\gamma \in \mathcal{R}_\infty$）のただ$1$つに属し、$g = \epsilon T^n\gamma$（$\epsilon \in \{\pm 1\},\ n \in \mathbb{Z}$）と書けるから$[g] = [T^n\gamma]$である。負の単位行列も同じ剰余類に含まれる<!--mn:mn-46-6-->ため、もし$[T^{n'}\gamma'] = [T^n\gamma]$ならばある$\epsilon \in \{\pm 1\}$で$T^{n'}\gamma' = \epsilon T^n\gamma$、すなわち$\gamma' = \epsilon T^{n - n'}\gamma \in \Gamma_\infty\gamma$となる。$\mathcal{R}_\infty$は完全代表系ゆえ$\gamma' = \gamma$、したがって$\epsilon T^{n - n'} = I$である。対角成分を比較して$\epsilon = 1$、右上成分より$n - n' = 0$となり一意性が従う。

::: margin mn-46-6 | 負の単位行列による同一視 | 負の単位行列も同じ剰余類に含まれる
$\Gamma_\infty = \{\pm T^n : n \in \mathbb{Z}\}$は$-I$を含むため、$\gamma$と$-\gamma$は常に同じ右剰余類$\Gamma_\infty\gamma$に属します。そのため最下行$(c, d)$と$(-c, -d)$を$1$つにまとめる代表系$\mathcal{C}_+$では、$c > 0$と$(0, 1)$だけを残して重複を防ぎます。
:::

最後に偶数$k \in 2\mathbb{Z}$のもとでは、$\gamma' = \epsilon T^n\gamma$（$\epsilon \in \{\pm 1\},\ n \in \mathbb{Z}$）に対し$\gamma'\tau = \gamma\tau + n$かつ$j(\gamma', \tau) = \epsilon j(\gamma, \tau)$であるから、

$$
j(\gamma', \tau)^{-k}e(m\,\gamma'\tau)
= \epsilon^{-k}j(\gamma, \tau)^{-k}e(m\,\gamma\tau + mn)
= j(\gamma, \tau)^{-k}e(m\,\gamma\tau)
$$

となり、右剰余類$\Gamma_\infty\gamma$のみに依存する。$\blacksquare$

<a id="def-46-5"></a>
> **定義 46.5（ポアンカレ級数$P_m(\tau)$）**
> 偶数$k > 2$（すなわち偶数$k \ge 4$）および正整数$m \in \mathbb{N}$に対して、**ポアンカレ級数**（Poincaré series）を
>
> $$
> P_m(\tau) := \sum_{\gamma \in \Gamma_\infty \backslash \mathrm{SL}_2(\mathbb{Z})} j(\gamma, \tau)^{-k}\,e(m\,\gamma\tau)
> = \sum_{\gamma \in \mathcal{R}_\infty} (c_\gamma\tau + d_\gamma)^{-k}\,e(m\,\gamma\tau) \qquad (\tau \in \mathbb{H})
> $$
>
> と定める（ここに$(c_\gamma, d_\gamma)$は$\gamma \in \mathcal{R}_\infty$の最下行を表す）。

アイゼンシュタイン級数$G_k(\tau)$の収束評価を使えば、$P_m(\tau)$の正則性とモジュラー性だけでなく、無限遠点での消滅すなわち**尖点形式**であることも確かめられる。

<a id="prop-46-3"></a>
> **命題 46.3（ポアンカレ級数$P_m(\tau)$の局所一様絶対収束と尖点性）**
> 偶数$k > 2$（$k \ge 4$）と任意の$m \in \mathbb{N}$に対し、ポアンカレ級数$P_m(\tau)$は任意の半帯領域$\mathcal{B}_{X, \delta} = \{\tau \in \mathbb{H} : \lvert\operatorname{Re}(\tau)\rvert \le X,\ \operatorname{Im}(\tau) \ge \delta\}$（$X, \delta > 0$）上で一様かつ絶対収束し、尖点形式空間$S_k(\mathrm{SL}_2(\mathbb{Z}))$に属する。

**証明.**
任意の$\gamma \in \mathcal{R}_\infty$と$\tau \in \mathbb{H}$について$\operatorname{Im}(\gamma\tau) > 0$ゆえ、$m \ge 1$から

$$
\lvert e(m\,\gamma\tau)\rvert = e^{-2\pi m\operatorname{Im}(\gamma\tau)} < 1
$$

である。$(0, 1)$に対応する$\gamma = I$の項は$e(m\tau)$であり$\mathcal{B}_{X, \delta}$上で$\lvert e(m\tau)\rvert \le e^{-2\pi m\delta} < 1$、残る$\gamma \in \mathcal{R}_\infty \setminus \{I\}$の最下行$(c_\gamma, d_\gamma)$は<!--ref:lattice-theta-poincare#lem-46-4|補題 {n}.4-->[補題 46.4](#lem-46-4)<!--/ref--> (1)により相異なる$(c, d)$（$c \ge 1,\ \gcd(c, d) = 1$）を走るから、$\mathcal{B}_{X, \delta}$上で

$$
\sum_{\gamma \in \mathcal{R}_\infty \setminus \{I\}} \sup_{\tau \in \mathcal{B}_{X, \delta}}\bigl\lvert j(\gamma, \tau)^{-k}\,e(m\,\gamma\tau)\bigr\rvert
\le \sum_{\substack{c \ge 1,\ d \in \mathbb{Z} \\ \gcd(c, d) = 1}} \sup_{\tau \in \mathcal{B}_{X, \delta}}\frac{1}{\lvert c\tau + d\rvert^k}
\le \frac{1}{2}\sum^{\prime}_{(c, d) \in \mathbb{Z}^2} \sup_{\tau \in \mathcal{B}_{X, \delta}}\frac{1}{\lvert c\tau + d\rvert^k} < \infty
$$

となる（<!--ref:lattice-theta-poincare#thm-46-2|定理 {n}.2-->[定理 46.2](#thm-46-2)<!--/ref--> (1)の優級数評価）。よって$P_m$は$\mathcal{B}_{X, \delta}$上で一様かつ絶対収束し、$\mathbb{H}$上で正則である。

任意の$g \in \mathrm{SL}_2(\mathbb{Z})$に対し、右からの乗算$\Gamma_\infty\gamma \mapsto \Gamma_\infty(\gamma g)$は$\Gamma_\infty \backslash \mathrm{SL}_2(\mathbb{Z})$上の全単射である。さらに保型因子のコサイクル関係$j(\gamma g, \tau) = j(\gamma, g\tau)\,j(g, \tau)$（<!--ref:modular-forms-theta#lem-45-3|第{n}章 補題 {n}.3-->[第45章 補題 45.3](../outline.md#ch-modular-forms-theta)<!--/ref-->・<!--ref:modular-forms-theta#lem-45-4|補題 {n}.4-->[補題 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->）と絶対収束級数の並べ替え不変性より、

$$
\begin{aligned}
P_m(g\tau)
&= \sum_{\gamma \in \Gamma_\infty \backslash \mathrm{SL}_2(\mathbb{Z})} j(\gamma, g\tau)^{-k}\,e(m\,\gamma(g\tau)) \\
&= j(g, \tau)^k \sum_{\gamma \in \Gamma_\infty \backslash \mathrm{SL}_2(\mathbb{Z})} j(\gamma g, \tau)^{-k}\,e(m\,(\gamma g)\tau) \\
&= j(g, \tau)^k P_m(\tau)
\end{aligned}
$$

が成り立つ。

最後に$P_m$の無限遠点での消滅を示す。$\tau = x + iy \in \mathcal{B}_{1/2, 1}$（$\lvert x\rvert \le \frac{1}{2},\ y \ge 1$）をとる。先頭項は$\lvert e(m\tau)\rvert = e^{-2\pi m y} \xrightarrow{y \to +\infty} 0$であり、$\gamma \ne I$（$c_\gamma \ge 1$）の各項は$\mathcal{B}_{1/2, 1}$上の収束優級数$A_{(c_\gamma, d_\gamma)}$で一様に抑えられ、かつ各$\gamma \ne I$を固定したとき

$$
\bigl\lvert (c_\gamma\tau + d_\gamma)^{-k}\,e(m\,\gamma\tau)\bigr\rvert
\le \frac{1}{(c_\gamma y)^k}
\le \frac{1}{y^k} \xrightarrow{y \to +\infty} 0
$$

を満たす。任意の$\varepsilon > 0$に対し有限和を除いた優級数尾部を$\sum_{\gamma \notin \mathcal{F}_0} A_{(c_\gamma, d_\gamma)} < \frac{\varepsilon}{2}$ととれば、十分大きい$Y_1 \ge 1$で残りの有限項の和も$y \ge Y_1$において$\frac{\varepsilon}{2}$未満にできるため、$\lim_{y \to +\infty,\, \lvert x\rvert \le 1/2} P_m(x + iy) = 0$が成り立つ。周期性$P_m(\tau + 1) = P_m(\tau)$より$\widetilde{P_m}(u)$（$u = e(\tau) \in D^*(0, 1)$）は$\lim_{u \to 0}\widetilde{P_m}(u) = 0$を満たすから、リーマンの除去可能特異点定理（<!--ref:residues#thm-8-2|第{n}章 定理 {n}.2-->[第8章 定理 8.2](./ch08-laurent-series-and-residues.md#thm-8-2)<!--/ref--> (1)）により$u = 0$で値$0$をとる$D(0, 1)$上の正則関数へ補完され、$P_m \in S_k(\mathrm{SL}_2(\mathbb{Z}))$が示される。$\blacksquare$

いま$\langle P_m, f\rangle$を計算したい。$\mathcal{F}$上の積分へ$P_m(\tau) = \sum_{\gamma \in \mathcal{R}_\infty} j(\gamma, \tau)^{-k}e(m\,\gamma\tau)$を代入して和と積分を交換できれば、変数変換$w = \gamma\tau$によって基本領域の$\gamma$像の和が縦帯$\mathcal{S} := \{u + iv \in \mathbb{H} : -\frac{1}{2} \le u \le \frac{1}{2},\ v > 0\}$にぴったり開展（unfolding）され、$u$の積分で$a_f(m)$だけが取り出せるはずである。

しかし注意が必要である。<!--ref:improper-schwartz#thm-17-2|第{n}章 定理 {n}.2-->[第17章 定理 17.2](./ch17-improper-integrals-and-schwartz-space.md#thm-17-2)<!--/ref-->は長方形上で格子区分的連続な関数を扱う定理であり、$\mathcal{F}$や$\gamma(\mathcal{F})$のような曲線境界をもつ領域の指示関数に直接適用することはできない。そこで$2$重広義積分の一般論を重複して展開する代わりに、縦帯のコンパクトな切断$\mathcal{S}_{a, b} := [-\frac{1}{2}, \frac{1}{2}] \times [a, b]$（$0 < a < 1 < b$）が有限個のタイルの合併で覆えること（次の補題46.5）を示し、有限切断と絶対値の誤差評価だけで積分の交換を自足的に正当化しよう。

<a id="lem-46-5"></a>
> **補題 46.5（帯領域のコンパクト切断におけるタイルの局所有限被覆）**
> 縦帯$\mathcal{S} := \{u + iv \in \mathbb{H} : -\frac{1}{2} \le u \le \frac{1}{2},\ v > 0\}$と$0 < a < 1 < b < \infty$を満たすコンパクト長方形$\mathcal{S}_{a, b} := [-\frac{1}{2}, \frac{1}{2}] \times [a, b]$をとる。このとき$g(\overline{\mathcal{F}}) \cap \mathcal{S}_{a, b} \ne \emptyset$を満たす$[g] \in \mathrm{PSL}_2(\mathbb{Z})$は高々有限個に限られる。したがってある有限部分集合$\mathcal{R}_{a, b} \subset \mathcal{R}_\infty$、整数$N_{a, b} \in \mathbb{N}$、および高さ$Y_{a, b} \ge 1$が存在して、
>
> $$
> \mathcal{S}_{a, b} \subset \bigcup_{\gamma \in \mathcal{R}_{a, b}} \bigcup_{\lvert n\rvert \le N_{a, b}} \Bigl(T^{-n}\gamma(\mathcal{F}_{Y_{a, b}}) \cap \mathcal{S}\Bigr)
> $$
>
> が成り立つ。

**証明.**
$g \in \mathrm{SL}_2(\mathbb{Z})$に対し$g(\overline{\mathcal{F}}) \cap \mathcal{S}_{a, b} \ne \emptyset$であることは、$h := g^{-1} = \begin{pmatrix} a' & b' \\ c' & d' \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対しある点$w = u + iv \in \mathcal{S}_{a, b}$で$hw \in \overline{\mathcal{F}}$となることと同値である。$\overline{\mathcal{F}}$上では$\operatorname{Im}(hw) \ge \frac{\sqrt{3}}{2}$かつ$\lvert\operatorname{Re}(hw)\rvert \le \frac{1}{2}$であるから、$v \in [a, b]$より

$$
\frac{\sqrt{3}}{2} \le \operatorname{Im}(hw) = \frac{v}{(c'u + d')^2 + (c'v)^2} \le \frac{b}{(c'u + d')^2 + (c'a)^2}
$$

が成り立つ。よって$(c'a)^2 \le \frac{2b}{\sqrt{3}}$かつ$\lvert c'u + d'\rvert \le \sqrt{\frac{2b}{\sqrt{3}}}$であるから、$\lvert u\rvert \le \frac{1}{2}$を用いて

$$
\lvert c'\rvert \le \frac{1}{a}\sqrt{\frac{2b}{\sqrt{3}}}, \qquad
\lvert d'\rvert \le \frac{1}{2}\lvert c'\rvert + \sqrt{\frac{2b}{\sqrt{3}}}
$$

を得る。したがって最下行$(c', d')$の組は高々有限通りに限られる。

各候補の$(c', d')$ごとに$1$つの代表行列$h_0 \in \mathrm{SL}_2(\mathbb{Z})$を固定すると、同じ最下行をもつ一般の行列は$h = T^n h_0$（$n \in \mathbb{Z}$、符号の$\pm 1$は$[g] = [h^{-1}]$の同一視で吸収される）と書ける。コンパクト集合$\mathcal{S}_{a, b}$上で連続関数$\lvert\operatorname{Re}(h_0 w)\rvert$は最大値$M_{h_0} < \infty$をとるから、$\lvert\operatorname{Re}(hw)\rvert = \lvert\operatorname{Re}(h_0 w) + n\rvert \le \frac{1}{2}$が成り立つためには$\lvert n\rvert \le M_{h_0} + \frac{1}{2}$でなければならない。よって条件を満たす$[g] \in \mathrm{PSL}_2(\mathbb{Z})$は有限個である。

<!--ref:modular-forms-theta#thm-45-4|第{n}章 定理 {n}.4-->[第45章 定理 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->より$\bigcup_{g \in \mathrm{SL}_2(\mathbb{Z})} g(\overline{\mathcal{F}}) = \mathbb{H}$ゆえ、$\mathcal{S}_{a, b}$はこの有限個の$g(\overline{\mathcal{F}})$で覆われる。これら有限個の各$[g]$を<!--ref:lattice-theta-poincare#lem-46-4|補題 {n}.4-->[補題 46.4](#lem-46-4)<!--/ref--> (2)により$[g] = [T^{-n}\gamma]$と一意に表し、現れる$\gamma$の集合と$\lvert n\rvert$の上界である正整数をそれぞれ$\mathcal{R}_{a, b}$・$N_{a, b}$とする。さらに有限個の$g$に対する連続関数$(u, v) \mapsto \operatorname{Im}(g^{-1}(u + iv))$のコンパクト集合$\mathcal{S}_{a, b}$上の最大値以上となる$Y_{a, b} \ge 1$を選べば、各点$w \in \mathcal{S}_{a, b} \cap g(\overline{\mathcal{F}})$は$\operatorname{Im}(g^{-1}w) \le Y_{a, b}$ゆえ$g(\mathcal{F}_{Y_{a, b}}) \cap \mathcal{S}$に属し、主張の被覆を得る。$\blacksquare$

いま整った道具をすべて合わせ、ポアンカレ級数$P_m$との内積が$f$の第$m$フーリエ係数$a_f(m)$を取り出す主定理を証明しよう（[`[Rud19]`](../references/bibliography.md#bib-rud19) Theorem 2.2）。

<a id="thm-46-5"></a>
> **定理 46.5（ポアンカレ級数の開展とピーターソンの係数抽出公式）**
> 偶数$k > 2$（$k \ge 4$）、正整数$m \in \mathbb{N}$、および任意の尖点形式$f(\tau) = \sum_{n=1}^\infty a_f(n)\,e(n\tau) \in S_k(\mathrm{SL}_2(\mathbb{Z}))$に対して、
>
> $$
> \langle P_m, f\rangle = \frac{\Gamma(k - 1)}{(4\pi m)^{k - 1}}\,a_f(m) = \frac{(k - 2)!}{(4\pi m)^{k - 1}}\,a_f(m) \tag{46.4}
> $$
>
> が成り立つ。

**証明.**
各$\gamma \in \mathcal{R}_\infty$と$\tau = x + iy \in \mathbb{H}$に対して、

$$
H_\gamma(\tau) := \overline{j(\gamma, \tau)^{-k}\,e(m\,\gamma\tau)}\,f(\tau)\,y^k, \qquad
H_I(\tau) := \overline{e(m\tau)}\,f(\tau)\,y^k = e(-mx)\,e^{-2\pi m y}\,f(x + iy)\,y^k
$$

とおく。$f(\gamma\tau) = j(\gamma, \tau)^k f(\tau)$、$\operatorname{Im}(\gamma\tau) = y\,\lvert j(\gamma, \tau)\rvert^{-2}$、および$\overline{j(\gamma, \tau)^{-k}}\,j(\gamma, \tau)^{-k} = \lvert j(\gamma, \tau)\rvert^{-2k}$より、

$$
H_\gamma(\tau) = \overline{e(m\,\gamma\tau)}\,f(\gamma\tau)\,\bigl(\operatorname{Im}(\gamma\tau)\bigr)^k = H_I(\gamma\tau)
$$

が成り立つ。また任意の$n \in \mathbb{Z}$で$f(w + n) = f(w)$かつ$e(-m(u + n)) = e(-mu)$ゆえ$H_I(w + n) = H_I(w)$である。証明を$3$段階に分けて進める。

**ステップ1（帯領域$\mathcal{S}$上の絶対可積分性と尾部評価）**

<!--ref:lattice-theta-poincare#prop-46-2|命題 {n}.2-->[命題 46.2](#prop-46-2)<!--/ref--> (2)より$\mathbb{H}$全域で$\lvert f(x + iy)\rvert \le M_f y^{-k/2}$が成り立つ。したがって任意の$u + iv \in \mathbb{H}$に対して

$$
\frac{\lvert H_I(u + iv)\rvert}{v^2} = e^{-2\pi m v}\,\lvert f(u + iv)\rvert\,v^{k - 2} \le M_f\,v^{k/2 - 2}\,e^{-2\pi m v}
$$

となる。$k \ge 4$ゆえ指数$\frac{k}{2} - 2 \ge 0$であり、右辺の関数$v \mapsto M_f v^{k/2 - 2}e^{-2\pi m v}$は閉端点$v = 0$を含め$[0, \infty)$上で連続・非負・有界であって、積分の極限$\int_0^\infty v^{k/2 - 2}e^{-2\pi m v}\,dv = \frac{\Gamma(k/2 - 1)}{(2\pi m)^{k/2 - 1}} < \infty$をもつ（$y = 0+$側の特異性が$y^{k/2}\lvert f\rvert$の有界性によって有限に抑えられる）。よって

$$
I_{\mathrm{abs}} := \int_0^\infty\left(\int_{-1/2}^{1/2}\lvert H_I(u + iv)\rvert\,du\right)\frac{dv}{v^2} < \infty
$$

が成り立ち、任意に与えた$\varepsilon > 0$に対して、$a \in (0, 1)$を十分小さく、$b \in (1, \infty)$を十分大きく選ぶことで

$$
\left(\int_0^a + \int_b^\infty\right)\left(\int_{-1/2}^{1/2}\lvert H_I(u + iv)\rvert\,du\right)\frac{dv}{v^2} < \varepsilon
$$

とできる。

**ステップ2（有限切断と両側評価による開展等式の導出）**

任意の$\gamma \in \mathcal{R}_\infty$と$Y \ge 1$を固定する。コンパクト集合$\gamma(\mathcal{F}_Y) \subset \mathbb{H}$は実部が有界であるから、$- \frac{1}{2} + n \le \operatorname{Re}(w) \le \frac{1}{2} + n$となる整数$n \in \mathbb{Z}$は有限個に限られる。各$n$について$w \mapsto T^{-n}\gamma\tau$という変数変換を$\mathcal{F}_Y$の対応部分へ適用し、<!--ref:lattice-theta-poincare#lem-46-3|補題 {n}.3-->[補題 46.3](#lem-46-3)<!--/ref--> (1)（$\frac{du\,dv}{v^2} = \frac{dx\,dy}{y^2}$）および$H_\gamma(\tau) = H_I(\gamma\tau) = H_I(T^{-n}\gamma\tau)$を用いると、有限和として

$$
\iint_{\mathcal{F}_Y} H_\gamma(\tau)\,\frac{dx\,dy}{y^2} = \sum_{n \in \mathbb{Z}} \iint_{T^{-n}\gamma(\mathcal{F}_Y) \cap \mathcal{S}} H_I(w)\,\frac{du\,dv}{v^2}
$$

が成り立つ（各領域の境界は有限本の滑らかな曲線ゆえ面積$0$であり、絶対値$\lvert H_\gamma\rvert, \lvert H_I\rvert$についても同一の等式が成り立つ）。

ここで任意の有限部分集合$\mathcal{F}_{\mathrm{fin}} \subset \mathcal{R}_\infty$と$Y \ge 1$に対し、タイル群$\{T^{-n}\gamma(\mathcal{F}_Y) \cap \mathcal{S} : \gamma \in \mathcal{F}_{\mathrm{fin}},\ n \in \mathbb{Z}\}$の合併を$U(\mathcal{F}_{\mathrm{fin}}, Y) \subset \mathcal{S}$とおく。<!--ref:modular-forms-theta#thm-45-4|第{n}章 定理 {n}.4-->[第45章 定理 45.4](../outline.md#ch-modular-forms-theta)<!--/ref-->と<!--ref:lattice-theta-poincare#lem-46-4|補題 {n}.4-->[補題 46.4](#lem-46-4)<!--/ref--> (2)より、相異なる$(\gamma, n) \in \mathcal{R}_\infty \times \mathbb{Z}$に対応する$[T^{-n}\gamma] \in \mathrm{PSL}_2(\mathbb{Z})$はすべて異なるから、タイル同士は境界の面積$0$の曲線を除いて互いに素である。したがって

$$
\begin{aligned}
\sum_{\gamma \in \mathcal{F}_{\mathrm{fin}}} \iint_{\mathcal{F}_Y} \lvert H_\gamma(\tau)\rvert\,\frac{dx\,dy}{y^2}
&= \iint_{U(\mathcal{F}_{\mathrm{fin}}, Y)} \lvert H_I(w)\rvert\,\frac{du\,dv}{v^2} \\
&\le I_{\mathrm{abs}} < \infty
\end{aligned}
$$

がすべての有限部分集合$\mathcal{F}_{\mathrm{fin}}$と$Y \ge 1$で成り立つ。非負の単調極限をとれば$\sum_{\gamma \in \mathcal{R}_\infty} \iint_{\mathcal{F}} \lvert H_\gamma(\tau)\rvert\,\frac{dx\,dy}{y^2} \le I_{\mathrm{abs}} < \infty$（ここで$\iint_{\mathcal{F}} \lvert H_\gamma\rvert := \lim_{Y\to\infty}\iint_{\mathcal{F}_Y}\lvert H_\gamma\rvert$）も従う。

いま任意の$\varepsilon > 0$をとる。ステップ1の不等式を満たす$0 < a < 1 < b$を固定し、次に$\sum_{\gamma \in \mathcal{R}_\infty} \iint_{\mathcal{F}}\lvert H_\gamma\rvert\,\frac{dx\,dy}{y^2} < \infty$と<!--ref:lattice-theta-poincare#lem-46-5|補題 {n}.5-->[補題 46.5](#lem-46-5)<!--/ref-->を用いて、$\mathcal{R}_{a, b} \subseteq \mathcal{F}_{\mathrm{fin}}$かつ

$$
\sum_{\gamma \in \mathcal{R}_\infty \setminus \mathcal{F}_{\mathrm{fin}}} \iint_{\mathcal{F}} \lvert H_\gamma(\tau)\rvert\,\frac{dx\,dy}{y^2} < \varepsilon
$$

を満たす有限部分集合$\mathcal{F}_{\mathrm{fin}} \subset \mathcal{R}_\infty$をとる。さらに$Y \ge Y_{a, b}$を十分大きく選び、<!--ref:lattice-theta-poincare#lem-46-5|補題 {n}.5-->[補題 46.5](#lem-46-5)<!--/ref-->より$\mathcal{S}_{a, b} \subset U(\mathcal{F}_{\mathrm{fin}}, Y) \subset \mathcal{S}$が成立するようにする。するとコンパクト集合$\mathcal{F}_Y$上で$P_m$の級数は一様収束するため有限領域上の項別積分が可能であり、

$$
\iint_{\mathcal{F}_Y}\overline{P_m(\tau)}\,f(\tau)\,y^k\,\frac{dx\,dy}{y^2}
= \sum_{\gamma \in \mathcal{F}_{\mathrm{fin}}} \iint_{\mathcal{F}_Y} H_\gamma(\tau)\,\frac{dx\,dy}{y^2}
+ \sum_{\gamma \in \mathcal{R}_\infty \setminus \mathcal{F}_{\mathrm{fin}}} \iint_{\mathcal{F}_Y} H_\gamma(\tau)\,\frac{dx\,dy}{y^2}
$$

と書ける。右辺第$1$項は$\iint_{U(\mathcal{F}_{\mathrm{fin}}, Y)} H_I(w)\,\frac{du\,dv}{v^2}$に等しく、第$2$項の絶対値は$\varepsilon$未満である。一方、$\mathcal{S}_{a, b} \subset U(\mathcal{F}_{\mathrm{fin}}, Y) \subset \mathcal{S}$より

$$
\left\lvert\iint_{U(\mathcal{F}_{\mathrm{fin}}, Y)} H_I(w)\,\frac{du\,dv}{v^2} - \int_a^b\left(\int_{-1/2}^{1/2} H_I(u + iv)\,du\right)\frac{dv}{v^2}\right\rvert
\le \left(\int_0^a + \int_b^\infty\right)\left(\int_{-1/2}^{1/2}\lvert H_I\rvert\,du\right)\frac{dv}{v^2} < \varepsilon
$$

であり、ステップ1の積分と$(a, b)$切断の差も$\varepsilon$未満である。以上を三角不等式で合わせれば、すべての$Y \ge Y_{a, b}$に対して

$$
\left\lvert\iint_{\mathcal{F}_Y}\overline{P_m(\tau)}\,f(\tau)\,y^k\,\frac{dx\,dy}{y^2} - \int_0^\infty\left(\int_{-1/2}^{1/2} H_I(u + iv)\,du\right)\frac{dv}{v^2}\right\rvert < 3\varepsilon
$$

を得る。$Y \to +\infty$および$\varepsilon > 0$の任意性により、開展等式

$$
\langle P_m, f\rangle = \int_0^\infty \left(\int_{-1/2}^{1/2} e(-mu)\,e^{-2\pi m v}\,f(u + iv)\,du\right) v^{k - 2}\,dv
$$

が示された。

**ステップ3（フーリエ係数の抽出とガンマ積分）**

各$v > 0$を固定すると、$f(u + iv) = \sum_{n=1}^\infty a_f(n)e^{-2\pi n v}e(nu)$は$u \in [-\frac{1}{2}, \frac{1}{2}]$に関し一様収束するから、$u$積分と和を項別交換できる（<!--ref:zeta-euler#thm-3-1|第{n}章 定理 {n}.1-->[第3章 定理 3.1](./ch03-zeta-and-euler-product.md#thm-3-1)<!--/ref-->）。$\int_{-1/2}^{1/2} e((n - m)u)\,du = \delta_{n, m}$より$n = m$の項のみが残り、

$$
\int_{-1/2}^{1/2} e(-mu)\,e^{-2\pi m v}\,f(u + iv)\,du = a_f(m)\,e^{-4\pi m v}
$$

となる。最後にこれを外側の$v$積分へ代入し、変数変換$t = 4\pi m v$（$dv = \frac{dt}{4\pi m}$）と<!--ref:gamma-function#lem-11-1|第{n}章 補題 {n}.1-->[第11章 補題 11.1](./ch11-gamma-function-and-reflection.md#lem-11-1)<!--/ref-->（$k - 1 \ge 3$より$\Gamma(k - 1) = (k - 2)!$）を用いれば、

$$
\begin{aligned}
\langle P_m, f\rangle
&= a_f(m)\int_0^\infty e^{-4\pi m v}\,v^{k - 2}\,dv \\
&= \frac{a_f(m)}{(4\pi m)^{k - 1}}\int_0^\infty e^{-t}\,t^{k - 2}\,dt \\
&= \frac{\Gamma(k - 1)}{(4\pi m)^{k - 1}}\,a_f(m)
= \frac{(k - 2)!}{(4\pi m)^{k - 1}}\,a_f(m)
\end{aligned}
$$

が成り立つ。$\blacksquare$

式`(46.4)`がもつ意味は明快である。右辺に$a_f(m)$だけが現れるため、たとえば重さ$k$の尖点形式空間を張る有限個のポアンカレ級数を直ちに特定できる。

<a id="cor-46-2"></a>
> **系 46.2（有限個のポアンカレ級数による$S_k(\mathrm{SL}_2(\mathbb{Z}))$の生成）**
> 任意の偶数$k \ge 4$に対して、尖点形式空間$S_k(\mathrm{SL}_2(\mathbb{Z}))$は先頭$\lfloor k/12\rfloor$個のポアンカレ級数$\{P_m : 1 \le m \le \lfloor k/12\rfloor\}$（$k < 12$では空集合の張る$\{0\}$）によって線形に生成される。

**証明.**
$W := \operatorname{span}_{\mathbb{C}}\{P_m : 1 \le m \le \lfloor k/12\rfloor\} \subseteq S_k(\mathrm{SL}_2(\mathbb{Z}))$（<!--ref:lattice-theta-poincare#prop-46-3|命題 {n}.3-->[命題 46.3](#prop-46-3)<!--/ref-->）とおく。もし$W \subsetneq S_k(\mathrm{SL}_2(\mathbb{Z}))$ならば、有限次元正定値エルミート内積空間（<!--ref:lattice-theta-poincare#cor-46-1|系 {n}.1-->[系 46.1](#cor-46-1)<!--/ref-->・<!--ref:lattice-theta-poincare#thm-46-4|定理 {n}.4-->[定理 46.4](#thm-46-4)<!--/ref-->）において直交補空間$W^\perp$から非零元$f \in W^\perp$がとれる。すると$1 \le m \le \lfloor k/12\rfloor$なるすべての$m$に対し$\langle P_m, f\rangle = 0$であるから、<!--ref:lattice-theta-poincare#thm-46-5|定理 {n}.5-->[定理 46.5](#thm-46-5)<!--/ref-->より$a_f(m) = 0$、さらに尖点性より$a_f(0) = 0$となる。よって$\Phi_k(f) = 0$となり<!--ref:lattice-theta-poincare#cor-46-1|系 {n}.1-->[系 46.1](#cor-46-1)<!--/ref--> (2)から$f \equiv 0$となって矛盾する。ゆえに$S_k(\mathrm{SL}_2(\mathbb{Z})) = W$である。$\blacksquare$

ここで$P_m$の扱いについて$2$つの重要な手応えを確かめておこう。第$1$に、**$P_m$は恒等的に$0$になる場合もあり、また互いに直交する族をなすとも限らない**。実際、重さ$k = 4$（および$6, 8, 10, 14$）では$S_k(\mathrm{SL}_2(\mathbb{Z})) = \{0\}$であるから、<!--ref:lattice-theta-poincare#prop-46-3|命題 {n}.3-->[命題 46.3](#prop-46-3)<!--/ref-->よりすべての$m \ge 1$について無限級数$P_m(\tau)$の項が互いに打ち消し合って$P_m(\tau) \equiv 0$となる。

第$2$に、重さ$k = 12$では<!--ref:lattice-theta-poincare#prop-46-1|命題 {n}.1-->[命題 46.1](#prop-46-1)<!--/ref--> (3)より$S_{12}(\mathrm{SL}_2(\mathbb{Z})) = \mathbb{C}\Delta$（$1$次元）かつ$a_\Delta(1) = 1,\ a_\Delta(2) = -24$である。各$P_m \in S_{12}(\mathrm{SL}_2(\mathbb{Z}))$を$P_m = \lambda_m\Delta$と書いて<!--ref:lattice-theta-poincare#thm-46-5|定理 {n}.5-->[定理 46.5](#thm-46-5)<!--/ref-->を$\Delta$に適用すると、

$$
\overline{\lambda_m}\,\langle\Delta, \Delta\rangle = \langle P_m, \Delta\rangle = \frac{10!}{(4\pi m)^{11}}\,a_\Delta(m)
$$

（ここに$a_\Delta(m) \in \mathbb{R}$、さらに$\Delta$の係数は実数）より、$m = 1$では$P_1 = \frac{10!}{(4\pi)^{11}\langle\Delta, \Delta\rangle}\Delta \ne 0$、$m = 2$では$P_2 = -\frac{24}{2^{11}}P_1 = -\frac{3}{256}P_1 \ne 0$となり、$\langle P_1, P_2\rangle = -\frac{3}{256}\langle P_1, P_1\rangle \ne 0$と直交しないことも具体的に分かる（直交系を仮定しなくても生成性が成り立つ理由である）。

::: tip ここを覚えておこう（後の章への伏線）：古典内積と開展から総定値ユニタリ群とシーソーへ
本章で築いた「変換則が空間を有限次元に縛り、内積の開展がフーリエ係数を取り出す」という仕組みは、続く第VII部・第VIII部の保型形式と異なる姿で再登場します。

1. **有限集合上の重み付き内積への移行（<!--ch:algebraic-automorphic-forms-->[第48章](../outline.md#ch-algebraic-automorphic-forms)<!--/ch-->）**
   古典モジュラー形式が上半平面$\mathbb{H}$の基本領域$\mathcal{F}$上の連続積分によってピーターソン内積を定めたのに対し、総定値ユニタリ群上の代数的保型形式は有限個の格子類集合$X$上の関数へと縮退し、安定化群の位数逆数$1/\#\Gamma_x$を重みとする有限和の内積をもちます。両者は格子テータ級数によって結ばれます。
2. **シーソー恒等式とポアンカレ写像$\Pi$の区別（<!--ch:seesaw-theta-chains-->[第51章](../outline.md#ch-seesaw-theta-chains)<!--/ch-->）**
   <!--ch:seesaw-theta-chains-->[第51章](../outline.md#ch-seesaw-theta-chains)<!--/ch-->で用いる$X_0$から$Y_0$へのポアンカレ写像$\Pi$は、本章で定義した$\mathrm{SL}_2(\mathbb{Z})$上のポアンカレ級数$P_m(\tau)$そのものではありません。しかし、「局所的な種を群の剰余類で平均化し、不変内積との開展計算によって求める算術的成分を取り出す」という設計思想そのものが、シーソー恒等式と結び付いて受け継がれます。
:::

---

<a id="sec-46-5"></a>
## §46.5 演習問題

---

<a id="col-46-01"></a>
::: info 章末余白コラム：内積が取り出す係数
#### 1. ヘッケの系譜とピーターソン1939年論文

**エーリッヒ・ヘッケ**（Erich Hecke）が1917年から1920年にかけて量指標とヘッケ$L$関数の理論を打ち立てたこと（[`[HeckeHist]`](../references/bibliography.md#bib-heckehist)）は<!--ch:dedekind-hecke-->[第44章](../outline.md#ch-dedekind-hecke)<!--/ch-->で見たが、その保型形式研究を直接受け継いだ弟子の1人が**ハンス・ピーターソン**（Hans Petersson）である。論文[`[Pet1939]`](../references/bibliography.md#bib-pet1939)に併記された伝記的記載によれば、ピーターソンはヘッケの指導のもとで1925年に博士号を取得し、1939年の論文[`[Pet1939]`](../references/bibliography.md#bib-pet1939)において尖点形式の空間に$\mathrm{SL}_2(\mathbb{Z})$（および一般の合同部分群）で不変なエルミート内積を導入した。

ポアンカレ級数という名称の源流である、不連続群にわたって種関数を平均化して保型形式を作る手法自体は19世紀末のアンリ・ポアンカレに遡るものであり、1939年にピーターソンが新たに与えたのはあくまでこの不変内積の構造である。両者の役割は区別して捉える必要がある。

#### 2. 再生核としてのポアンカレ級数

有限次元の正定値エルミート内積空間$(V, \langle\cdot, \cdot\rangle)$が与えられると、$V$上の任意の線形汎関数$\ell\colon V \to \mathbb{C}$に対して「$\ell(f) = \langle R_\ell, f\rangle$（すべての$f \in V$）」を満たす表現ベクトル$R_\ell \in V$がただ$1$つ存在する。尖点形式空間$S_k(\mathrm{SL}_2(\mathbb{Z}))$では「第$m$フーリエ係数を読む」という操作$f \mapsto a_f(m)$が線形汎関数であるが、ピーターソン内積が導入される以前は、それを内積として表現する場がなかった。

ピーターソン内積（[`[Pet1939]`](../references/bibliography.md#bib-pet1939)）とポアンカレ級数の開展（<!--ref:lattice-theta-poincare#thm-46-5|定理 {n}.5-->[定理 46.5](#thm-46-5)<!--/ref-->、[`[Rud19]`](../references/bibliography.md#bib-rud19)）が結び付いた瞬間、この表現ベクトルが

$$
R_m(\tau) = \frac{(4\pi m)^{k - 1}}{(k - 2)!}\,P_m(\tau)
$$

と具体的に書き下され、フーリエ係数の解析的評価やヘッケ作用素の自己共役性、さらに現代のテータ対応へと連なる道が開かれたのである。
:::
