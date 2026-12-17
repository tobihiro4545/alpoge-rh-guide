# 第<!--chnum:improper-schwartz-->19<!--/chnum-->章 シュワルツ空間$\mathcal{S}(\mathbb{R})$とガウス関数——滑らかさ・急減少と自己双対性

<!--ch:improper-integrals-fubini-->[第18章](./ch18-improper-integrals-and-fubini.md)<!--/ch-->で私たちは、ルベーグ積分を仮定せず大学初年次の微積分学だけで無限積分の極限交換と順序交換を保証する2本の定理（<!--ref:improper-integrals-fubini#thm-18-1|定理 {n}.1-->[定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->・<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->）を確立し、シュワルツ関数のフーリエ変換$\widehat{f}$が再びシュワルツ関数になる舞台**シュワルツ空間$\mathcal{S}(\mathbb{R})$**を手に入れた。

関数$f(x)$を周波数成分$\widehat{f}(y) = \int_{-\infty}^\infty f(x)e^{-2\pi i x y}\,dx$へ分解したとき、波の積分から元の$f(x)$を復元できるだろうか。無限に長い棒の熱の広がりを扱ったフーリエも1822年刊行の著書（[`[Fou1822]`](../references/bibliography.md#bib-fou1822)）で初期の温度分布を波から復元する問題に直面したが、収束の厳密な基礎はまだなかった。シュワルツ関数に対するガウス近似によって本書で証明するのは、その復元を表す等式、すなわち

$$
f(x) = \int_{-\infty}^{\infty} \widehat{f}(y) e^{2\pi i x y}\,dy
$$

という**フーリエ反転公式**（Fourier inversion formula）である。もしこれが証明できれば、フーリエ変換$\mathcal{F}\colon \mathcal{S}(\mathbb{R}) \to \mathcal{S}(\mathbb{R})$は単なる線型写像ではなく、構造を丸ごと保存する**全単射**であり、空間側と周波数側が完全に1対1で対応する「双対の鏡」になる。さらにこの反転公式こそが、<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->のポアソン和公式やテータ変換、<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->のメリン反転公式を通じて、最終的に素数の階段とゼータ零点を結びつける核心である。

ところが、反転公式を正面から計算しようとすると、いきなり壁にぶつかる。右辺の$\int_{-\infty}^\infty \widehat{f}(y)e^{2\pi i x y}\,dy$に$\widehat{f}(y) = \int_{-\infty}^\infty f(t)e^{-2\pi i t y}\,dt$をそのまま代入すると、

$$
\int_{-\infty}^{\infty} \left(\int_{-\infty}^{\infty} f(t) e^{2\pi i (x - t) y}\,dt\right)dy
$$

という2重積分になるが、被積分関数の絶対値は$\lvert f(t)\rvert$であり、$f(t) \ne 0$なる点では$y$について積分すると$\int_{-\infty}^\infty \lvert f(t)\rvert\,dy = +\infty$と発散してしまう（したがって$f \not\equiv 0$である限り絶対積分が収束しない）！ そのためそのままではフビニの定理（<!--ref:improper-integrals-fubini#thm-18-2|第{n}章 定理 {n}.2-->[第18章 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->）が使えない。

この壁を突破する鮮やかなアイデアが、**ガウス関数による「ぼかし（正則化）」**である。まず<!--ref:improper-schwartz#sec-19-2|§{n}.2-->[§19.2](#sec-19-2)<!--/ref-->で、複素線積分の長方形周回路（<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）を用いて、ガウス関数$g(x) = e^{-\pi x^2}$がフーリエ変換しても完全に同じ形に戻る**自己双対性**$\widehat{e^{-\pi x^2}}(y) = e^{-\pi y^2}$を完全証明する。続いて<!--ref:fourier#sec-20-1|第{n}章 §{n}.1-->[第20章 §20.1](./ch20-fourier-transform-and-inversion.md#sec-20-1)<!--/ref-->で、周波数側に減衰因子$e^{-\pi \varepsilon^2 y^2}$を掛けてフビニの定理を安全に発動し、空間側に現れる幅$\varepsilon$の鋭い釣鐘**ガウス近似単位元**（Gaussian approximate identity）の極限$\varepsilon \to 0+$をとることで、**フーリエ反転公式**を1行の濁りもなく証明する。最後に<!--ref:fourier#sec-20-3|第{n}章 §{n}.3-->[第20章 §20.3](./ch20-fourier-transform-and-inversion.md#sec-20-3)<!--/ref-->で、空間と周波数の間で内積と$L^2$エネルギーが完全に保存される**パーセバルの等式**と**プランシュレル等式**を証明しよう。

---

<a id="sec-19-1"></a>
## §19.1 シュワルツ空間$\mathcal{S}(\mathbb{R})$とフーリエ変換の双対性

::: prereq
### 広義リーマン積分の極限交換と積分記号下微分 | <!--ref:improper-integrals-fubini#thm-18-1|第{n}章 §{n}.1 定理 {n}.1-->[第18章 §18.1 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->
優関数のもとでの極限交換および$\partial_y$に関する積分記号下微分。

### 無限領域上のフビニ型積分順序交換 | <!--ref:improper-integrals-fubini#thm-18-2|第{n}章 §{n}.3 定理 {n}.2-->[第18章 §18.3 定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->
反復絶対収束のもとでの2重積分の順序交換。
:::

無限積分の極限交換と順序交換という「解析学の安全ベルト」を完全に手に入れたところで、いよいよ関数を「波（周波数）」へ分解する**フーリエ変換**の舞台を整えよう。

任意の絶対可積分関数$f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$に対してそのフーリエ変換

$$
\widehat{f}(y) := \int_{-\infty}^{\infty} f(x) e^{-2\pi i x y}\,dx
$$

を定めたとき、次章以降でやりたいのは「周波数側$\widehat{f}(y)$を足し戻して元の$f(x)$を復元する（フーリエ反転公式）」や「整数点の和$\sum_{n\in\mathbb{Z}} f(n)$を$\sum_{n\in\mathbb{Z}} \widehat{f}(n)$へ変換する（ポアソン和公式）」といった操作である。ところがここで$1$つの大問題が生じる。もし$f(x)$が単に絶対可積分であるにすぎない場合、そのフーリエ変換$\widehat{f}(y)$は必ずしも絶対可積分になるとは限らないのだ。たとえば不連続な矩形窓$f(x) = \mathbf{1}_{[-1, 1]}(x)$は絶対可積分だが、そのフーリエ変換は$y = 0$で$\widehat{f}(0) = 2$、$y \ne 0$で$\widehat{f}(y) = \frac{\sin(2\pi y)}{\pi y}$となる。この関数は各区間$[n/2, (n+1)/2]$（$n \in \mathbb{N}$）上の絶対値の積分が$\frac{2}{\pi^2(n+1)}$以上で下から抑えられ調和級数により発散するため、**$\widehat{f}(y)$自身が絶対可積分ではなくなってしまう**！

- たとえば跳び（不連続点）を持つ矩形窓$f(x) = \mathbf{1}_{[-1, 1]}(x)$では、$\widehat{f}(0) = 2$、$\widehat{f}(y) = \frac{\sin(2\pi y)}{\pi y}$（$y \ne 0$）となり、高周波での減衰は$O(\lvert y\rvert^{-1})$にとどまる。
- 連続だが角（$C^1$でない折れ目）を持つ三角窓$\Delta(x) := \max(0, 1 - \lvert x\rvert)$では、$\widehat{\Delta}(0) = 1$、$\widehat{\Delta}(y) = \bigl(\frac{\sin(\pi y)}{\pi y}\bigr)^2$（$y \ne 0$）となり、減衰は$O(\lvert y\rvert^{-2})$に改善する。
- さらに$f$がコンパクト台を持つ$C^k$級関数（$f \in C_c^k(\mathbb{R})$）である場合、より一般に$f \in C^k(\mathbb{R})$かつ$f, f', \dots, f^{(k)}$がすべて絶対可積分で、$\lvert x\rvert \to \infty$で$f^{(j)}(x) \to 0$（$0 \le j \le k - 1$）を満たす場合には、部分積分を$k$回繰り返すことで境界項が消え、$\widehat{f}(y) = O(\lvert y\rvert^{-k})$と速く減衰する。

つまり、**「空間側での滑らかさ（微分可能性の階数）」が「周波数側での無限遠減衰の速さ」に翻訳され、逆に「空間側での無限遠減衰の速さ（$x^m$を掛けても可積分）」が「周波数側での微分可能性の階数」に翻訳される**<!--mn:mn-19-1-->。

::: margin mn-19-1 | なぜ$C^\infty$かつ急減少を両方要求するのか | 空間側での滑らかさ
「滑らかさ（$C^k$）」と「無限遠の減衰（$x^{-m}$）」がフーリエ変換によってちょうど逆に入れ替わります。もし片方だけを制限すると、フーリエ変換で写した先の空間が元の空間より狭くなったり広くなったりして対称性が崩れます。両方をまとめて**無限回（$\forall m, k \ge 0$）**課した空間こそが、フーリエ変換で自分自身へぴったり写り合う理想の舞台$\mathcal{S}(\mathbb{R})$です。
:::

この見事な鏡像構造から、1940年代後半にフランスの数学者**ローラン・シュワルツ**（Laurent Schwartz）は「無限回微分可能であり、すべての導関数が任意の多項式よりも速く$0$に減衰する関数全体の空間」を定義した。今日**シュワルツ空間**（Schwartz space）と呼ばれる空間$\mathcal{S}(\mathbb{R})$である。

<a id="def-19-1"></a>
> **定義 19.1（シュワルツ空間$\mathcal{S}(\mathbb{R})$・半ノルム・フーリエ変換）**
> 1. **シュワルツ空間$\mathcal{S}(\mathbb{R})$**
>    複素数値関数$f \in C^\infty(\mathbb{R})$が、すべての非負整数$m, k \in \mathbb{Z}_{\ge 0}$に対して
>
>    $$
>    \lVert f\rVert_{m, k}
>    := \sup_{x \in \mathbb{R}} \bigl\lvert x^m f^{(k)}(x)\bigr\rvert < \infty
>    $$
>
>    を満たすとき、$f$を**急減少関数**（rapidly decreasing function）または**シュワルツ関数**といい、その全体を**シュワルツ空間**$\mathcal{S}(\mathbb{R})$と記す（$\lVert \cdot\rVert_{m, k}$を**シュワルツ半ノルム**という）。
> 2. **フーリエ変換（本書の正規化規約）**
>    任意の絶対可積分関数$f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$（$\int_{-\infty}^\infty \lvert f(x)\rvert\,dx < \infty$）に対して、すべての$y \in \mathbb{R}$におけるその**フーリエ変換**（Fourier transform）$\widehat{f}\colon \mathbb{R} \to \mathbb{C}$を
>
>    $$
>    \widehat{f}(y) := \int_{-\infty}^{\infty} f(x) e^{-2\pi i x y}\,dx
>    $$
>
>    と定める（本書では完備化ゼータ関数$\xi(s)$との衝突を避けるため、周波数変数には$\xi$を用いず$y$などを用いる）。

実際に$\mathcal{S}(\mathbb{R})$が空でない豊かな空間であることを確かめておこう。まず任意の$a > 0$に対するガウス関数$g_a(x) := e^{-\pi a x^2}$は$C^\infty(\mathbb{R})$に属し、帰納法より$k$階導関数は$k$次多項式$P_k(x)$によって$g_a^{(k)}(x) = P_k(x)e^{-\pi a x^2}$の形に書ける。さらに任意の$n \in \mathbb{Z}_{\ge 0}$に対して指数級数$e^u \ge \frac{u^n}{n!}$（$u = \pi a x^2 \ge 0$）より

$$
\lvert x\rvert^{2n} e^{-\pi a x^2} \le \frac{n!}{(\pi a)^n}
$$

がすべての$x \in \mathbb{R}$で成り立つため、すべての$m, k \in \mathbb{Z}_{\ge 0}$で$\lVert g_a\rVert_{m, k} < \infty$、すなわち$g_a \in \mathcal{S}(\mathbb{R})$である。さらに多項式と$g_a$の積$P(x)e^{-\pi a x^2}$も、あるいは<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->で構成するコンパクト台を持つ滑らかな関数族$C_c^\infty(\mathbb{R})$（台が有界閉区間$[-R, R]$に収まる$C^\infty$級関数は$\lvert x\rvert > R$で恒等的に$0$ゆえ、自動的に$\lVert f\rVert_{m,k} < \infty$となる）もすべて$\mathcal{S}(\mathbb{R})$に属する！

また、任意の$f \in \mathcal{S}(\mathbb{R})$に対して、$\lvert x\rvert \le 1$では$\lvert f(x)\rvert \le \lVert f\rVert_{0,0}$、$\lvert x\rvert > 1$では$\lvert f(x)\rvert \le \lVert f\rVert_{2,0} x^{-2}$であるから、すべての$x \in \mathbb{R}$で

$$
\lvert f(x)\rvert \le \frac{\lVert f\rVert_{0,0} + \lVert f\rVert_{2,0}}{1 + x^2}
$$

（より一般に任意の$m \in \mathbb{Z}_{\ge 0}$と$k \in \mathbb{Z}_{\ge 0}$に対し$\lvert f^{(k)}(x)\rvert \le \frac{\lVert f\rVert_{0,k} + \lVert f\rVert_{m,k}}{1 + \lvert x\rvert^m}$）が成り立つ。$\int_{-\infty}^{\infty}\frac{dx}{1 + x^2} = \pi < \infty$ゆえ、$f$およびすべての導関数$x^m f^{(k)}(x)$は$\mathbb{R}$上で**絶対可積分**であり、$\widehat{f}(y)$はすべての$y \in \mathbb{R}$で絶対収束する。

さらに$\mathcal{S}(\mathbb{R})$は線型空間であり、$f, g \in \mathcal{S}(\mathbb{R})$の積$fg$（ライプニッツ則より）、多項式乗算$x^m f(x)$、微分$f^{(k)}(x)$について閉じている（<!--ex:improper-schwartz#exr-19-2|問題 {n}.2-->[問題 19.2](../exercises/ex19.md#exr-19-2)<!--/ex-->）。加えて平行移動$f_h(x) := f(x - h)$（$h \in \mathbb{R}$）と定数倍スケーリング$D_a f(x) := f(ax)$（$a \in \mathbb{R} \setminus \{0\}$）についても閉じている：実際、$u = x - h$とおいて$x^m = (u + h)^m$を二項展開すれば$\lVert f_h\rVert_{m, k} \le \sum_{j=0}^m \binom{m}{j}\lvert h\rvert^{m-j}\lVert f\rVert_{j, k} < \infty$が得られ、また$u = ax$とおけば$(D_a f)^{(k)}(x) = a^k f^{(k)}(u)$より$\lVert D_a f\rVert_{m, k} = \lvert a\rvert^{k - m}\lVert f\rVert_{m, k} < \infty$となる。

ではいよいよ、フーリエ変換が$\mathcal{S}(\mathbb{R})$の上でどのように作用し、なぜ**$\mathcal{S}(\mathbb{R})$を$\mathcal{S}(\mathbb{R})$自身へ写す**のかを証明しよう。

<a id="thm-19-1"></a>
> **定理 19.1（微分と多項式乗算の交換則と$\mathcal{S}(\mathbb{R})$の不変性）**
> 任意の$f \in \mathcal{S}(\mathbb{R})$に対して次が成り立つ：
>
> 1. **微分のフーリエ変換（滑らかさ$\to$高周波減衰）**
>    すべての$k \in \mathbb{Z}_{\ge 0}$と$y \in \mathbb{R}$に対し、
>
>    $$
>    \widehat{f^{(k)}}(y) = (2\pi i y)^k \widehat{f}(y).
>    $$
>
> 2. **フーリエ変換の微分（空間減衰$\to$周波数側の滑らかさ）**
>    $\widehat{f} \in C^\infty(\mathbb{R})$であり、すべての$m \in \mathbb{Z}_{\ge 0}$と$y \in \mathbb{R}$に対し、
>
>    $$
>    \begin{aligned}
>    (\widehat{f})^{(m)}(y)
>    &= \widehat{(-2\pi i x)^m f(x)}(y) \\
>    &= \int_{-\infty}^{\infty} (-2\pi i x)^m f(x) e^{-2\pi i x y}\,dx.
>    \end{aligned}
>    $$
>
> 3. **$\mathcal{S}(\mathbb{R})$の不変性と半ノルム評価**
>    $\widehat{f} \in \mathcal{S}(\mathbb{R})$である。具体的にはすべての$m, k \in \mathbb{Z}_{\ge 0}$に対して
>
>    $$
>    \begin{aligned}
>    \lVert \widehat{f}\rVert_{k, m}
>    &\le (2\pi)^{m - k} \pi \bigl(\lVert x^m f\rVert_{0, k} + \lVert x^m f\rVert_{2, k}\bigr) \\
>    &< \infty
>    \end{aligned}
>    $$
>
>    が成り立つ（ここで$x^m f$も$\mathcal{S}(\mathbb{R})$に属するから右辺は有限、さらに明示的な$\lVert f\rVert_{p, q}$たちの線形結合でも抑えられる）。
> 4. **基本対称性（平行移動・変調・スケーリング・共役反転）**
>    任意の実数$h \in \mathbb{R}$および$a \in \mathbb{R} \setminus \{0\}$に対して、$f_h(x) := f(x - h)$、$M_h f(x) := e^{2\pi i h x}f(x)$、$D_a f(x) := f(ax)$とおくと、
>
>    $$
>    \begin{aligned}
>    \widehat{f_h}(y) &= e^{-2\pi i h y}\widehat{f}(y), \\
>    \widehat{M_h f}(y) &= \widehat{f}(y - h), \\
>    \widehat{D_a f}(y) &= \frac{1}{\lvert a\rvert}\widehat{f}\!\left(\frac{y}{a}\right), \\
>    \widehat{\overline{f}}(y) &= \overline{\widehat{f}(-y)}.
>    \end{aligned}
>    $$

**証明.** **(1)** $k = 0$は自明である。$k = 1$を示す。任意の有界閉区間$[-R, R]$（$R > 0$）上で部分積分を実行すると、

$$
\begin{aligned}
\int_{-R}^{R} f'(x) e^{-2\pi i x y}\,dx
&= \Bigl[f(x) e^{-2\pi i x y}\Bigr]_{-R}^{R} \\
&\quad + 2\pi i y \int_{-R}^{R} f(x) e^{-2\pi i x y}\,dx.
\end{aligned}
$$

ここで$\lvert f(\pm R)e^{\mp 2\pi i R y}\rvert = \lvert f(\pm R)\rvert \le \frac{\lVert f\rVert_{0,0} + \lVert f\rVert_{2,0}}{1 + R^2} \xrightarrow{R \to \infty} 0$であり、右辺第2項も$f$の絶対可積分性より$2\pi i y\,\widehat{f}(y)$へ収束する（左辺の$f'$も$\mathcal{S}(\mathbb{R})$に属するため独立に$R_1 \to -\infty,\ R_2 \to +\infty$をとってもよいが、同じ極限値ゆえ両側極限は$R \to \infty$で一致する<!--mn:mn-19-2-->）。よって$\widehat{f'}(y) = 2\pi i y\,\widehat{f}(y)$がすべての$y \in \mathbb{R}$で成り立つ。一般の$k \in \mathbb{Z}_{\ge 0}$は$f \in \mathcal{S}(\mathbb{R}) \implies f^{(j)} \in \mathcal{S}(\mathbb{R})$と$k$に関する数学的帰納法より直ちに従う。

::: margin mn-19-2 | 上下限を別々に飛ばすこととの整合性 | 両側極限は$R \to \infty$で一致する
すでに$f' \in \mathcal{S}(\mathbb{R})$ゆえ広義積分$\int_{-\infty}^\infty f'(x)e^{-2\pi i x y}\,dx$の収束自体（$\lim_{A\to -\infty,\ B\to +\infty}\int_A^B$の存在）が保証されているため、その値を計算する段になって対称区間$[-R, R]$で$R \to \infty$の極限をとっても、極限値が変わることはありません。
:::

**(2)** $m = 1$を<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2)（積分記号下の微分）を用いて示す。被積分関数$K(y, x) := f(x) e^{-2\pi i x y}$は$\mathbb{R} \times \mathbb{R}$上連続であり、$y$に関する偏導関数

$$
\frac{\partial K}{\partial y}(y, x) = (-2\pi i x) f(x) e^{-2\pi i x y}
$$

も$\mathbb{R} \times \mathbb{R}$上連続である。そしてすべての$(y, x) \in \mathbb{R} \times \mathbb{R}$に対して$y$に依らない優関数

$$
\begin{aligned}
\lvert K(y, x)\rvert
&= \lvert f(x)\rvert \\
&\le \frac{\lVert f\rVert_{0, 0} + \lVert f\rVert_{2, 0}}{1 + x^2}, \\
\left\lvert \frac{\partial K}{\partial y}(y, x)\right\rvert
&= 2\pi \lvert x f(x)\rvert \\
&\le 2\pi \frac{\lVert f\rVert_{1, 0} + \lVert f\rVert_{3, 0}}{1 + x^2}
\end{aligned}
$$

が存在し、右辺はいずれも$\mathbb{R}$上で広義リーマン可積分である。よって<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2)より$\widehat{f} \in C^1(\mathbb{R})$かつ$(\widehat{f})'(y) = \widehat{(-2\pi i x)f(x)}(y)$を得る。$x f(x)$もまた$\mathcal{S}(\mathbb{R})$に属するから、$m$に関する帰納法によりすべての$m \in \mathbb{Z}_{\ge 0}$で$\widehat{f} \in C^m(\mathbb{R})$（ゆえに$\widehat{f} \in C^\infty(\mathbb{R})$）かつ$(\widehat{f})^{(m)}(y) = \widehat{(-2\pi i x)^m f(x)}(y)$が成り立つ。

**(3)** 任意の$m, k \in \mathbb{Z}_{\ge 0}$を固定する。$g(x) := (-2\pi i x)^m f(x)$とおくと$g \in \mathcal{S}(\mathbb{R})$であり、(2)と(1)を順に適用すれば、すべての$y \in \mathbb{R}$に対して

$$
\begin{aligned}
(2\pi i y)^k (\widehat{f})^{(m)}(y)
&= (2\pi i y)^k \widehat{g}(y) \\
&= \widehat{g^{(k)}}(y) \\
&= (-2\pi i)^m \int_{-\infty}^{\infty} \bigl(x^m f(x)\bigr)^{(k)} e^{-2\pi i x y}\,dx
\end{aligned}
$$

が成り立つ。絶対値をとると、$\lvert (2\pi i y)^k (\widehat{f})^{(m)}(y)\rvert = (2\pi)^k \lvert y^k (\widehat{f})^{(m)}(y)\rvert$より

$$
\begin{aligned}
\lvert y^k (\widehat{f})^{(m)}(y)\rvert
&\le (2\pi)^{m - k} \int_{-\infty}^{\infty} \bigl\lvert (x^m f(x))^{(k)}\bigr\rvert\,dx \\
&\le (2\pi)^{m - k} \bigl(\lVert x^m f\rVert_{0, k} + \lVert x^m f\rVert_{2, k}\bigr)\int_{-\infty}^{\infty} \frac{dx}{1 + x^2} \\
&= (2\pi)^{m - k} \pi \bigl(\lVert x^m f\rVert_{0, k} + \lVert x^m f\rVert_{2, k}\bigr).
\end{aligned}
$$

右辺は$y \in \mathbb{R}$に依らない有限定数であるから、$y$について上限をとって$\lVert \widehat{f}\rVert_{k, m} < \infty$、すなわち$\widehat{f} \in \mathcal{S}(\mathbb{R})$が証明された。

**(4)** いずれも$\mathbb{R}$上の変数変換で直接導かれる。平行移動では$u = x - h$（$du = dx$）とおくと

$$
\begin{aligned}
\widehat{f_h}(y)
&= \int_{-\infty}^{\infty} f(u) e^{-2\pi i (u + h) y}\,du \\
&= e^{-2\pi i h y}\widehat{f}(y).
\end{aligned}
$$

変調は$\int f(x)e^{2\pi i h x}e^{-2\pi i x y}\,dx = \int f(x)e^{-2\pi i x(y - h)}\,dx = \widehat{f}(y - h)$。スケーリングは$a > 0$のとき$u = ax$（$dx = a^{-1}du$）で積分の向きはそのまま、$a < 0$のとき$u = ax$（$dx = a^{-1}du = -\lvert a\rvert^{-1}du$）で積分の上下限が$\infty$から$-\infty$へ反転するため符号が打ち消し合い、いずれの場合も$\frac{1}{\lvert a\rvert}\widehat{f}\bigl(\frac{y}{a}\bigr)$となる。最後の共役は積分の複素共役をとれば$\overline{e^{-2\pi i x y}} = e^{-2\pi i x(-y)}$ゆえ$\overline{\widehat{f}(-y)}$を得る<!--mn:mn-19-3-->。$\blacksquare$

::: margin mn-19-3 | 2π のついた正規化がなぜ美しいのか | スケーリング
フーリエ変換の指数に$e^{-2\pi i x y}$と$2\pi$を含めたことで、平行移動$f_h \leftrightarrow e^{-2\pi i h y}\widehat{f}$の指数とスケーリング則の対称性がきれいになり、さらに次章以降で$\widehat{e^{-\pi x^2}}(y) = e^{-\pi y^2}$やポアソン和公式$\sum f(n) = \sum \widehat{f}(n)$に一切の$\sqrt{2\pi}$や$(2\pi)^{-1}$の余分な係数が付かなくなります。
:::

<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](#thm-19-1)<!--/ref-->の(4)にあるスケーリング則$\widehat{D_a f}(y) = \frac{1}{\lvert a\rvert}\widehat{f}\bigl(\frac{y}{a}\bigr)$は、波の解析において極めて重要な直観を表している。空間側で関数$f(ax)$（$a > 1$）のように横幅を$\frac{1}{a}$倍にぎゅっと**縮めて**狭い領域に閉じ込めると、周波数側では$y/a$となってグラフが横に$a$倍に**広がる**。逆に空間側でゆっくり広がる波を作ると、周波数側では原点近くに鋭く集中する。この「位置の局在と周波数の広がりの反比例」と「滑らかさ$\leftrightarrow$減衰の双対性」を、以下の対話型図解で確認しておこう。

<a id="fig-19-01"></a>
::: figure fig-19-01 対話型図解 19.1：滑らかさと無限遠減衰のフーリエ双対性
1. 不連続な矩形窓$\mathbf{1}_{[-a, a]}(x)$（$O(\lvert y\rvert^{-1})$減衰）、折れ目のある三角窓$\max(0, 1 - \lvert x\rvert/a)$（$O(\lvert y\rvert^{-2})$減衰）、および$\mathcal{S}(\mathbb{R})$に属するガウス関数$e^{-\pi a x^2}$・1次エルミート×ガウス関数$2\pi x e^{-\pi a x^2}$を切り替え、空間側の滑らかさが周波数側の減衰速度を決める様子を比較しよう。なお$f(x) = 2\pi x e^{-\pi a x^2}$のフーリエ像$(-2\pi i y)a^{-3/2}e^{-\pi y^2/a}$は純虚関数のため、線形プロットでは虚部$\operatorname{Im}\widehat{f}(y)$を描画している。
2. パラメータ$a \in [0.25, 4.0]$を動かして、スケーリング則$\widehat{D_a f}(y) = \frac{1}{\lvert a\rvert}\widehat{f}(y/a)$による空間幅と周波数幅の反比例関係を観察しよう。半幅を表す矩形窓・三角窓では$a$の増加で空間側が拡幅・周波数側が縮小し、指数係数を表すガウス系2種では$a$の増加で空間側が縮小・周波数側が拡幅する。
3. 冪指数$k \in \{0, 1, 2, 3\}$の重み付き裾野$\lvert y\rvert^k\lvert\widehat{f}(y)\rvert$や対数減衰プロットを確かめよう。矩形窓の$k \ge 2$や三角窓の$k = 3$では$\widehat{f}(y)$の零点列上で$0$をとりつつ振幅が非有界に増大して$\sup_{y\in\mathbb{R}}\lvert y\rvert^k\lvert\widehat{f}(y)\rvert = \infty$となり（$+\infty$への極限ではない）、一方$\mathcal{S}(\mathbb{R})$の2関数では任意の$k$で有界に抑えられる。なお有限区間上の数値描画は直観の確認であり、全実軸上の<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](#thm-19-1)<!--/ref-->の証明に代わるものではない。
:::

::: tip ここを覚えておこう（後の章への伏線）：シュワルツ空間$\mathcal{S}(\mathbb{R})$が第III部全体を貫く共通舞台になる
本章で築いた3つの柱（<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->、<!--ref:improper-integrals-fubini#thm-18-2|定理 {n}.2-->[定理 18.2](./ch18-improper-integrals-and-fubini.md#thm-18-2)<!--/ref-->、<!--ref:improper-schwartz#thm-19-1|定理 {n}.1-->[定理 19.1](#thm-19-1)<!--/ref-->）は、第III部すべての定理を駆動するエンジンです。<!--ch:improper-schwartz..fourier-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)〜[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->ではガウス関数$e^{-\pi x^2}$の自己双対性と反転公式を証明して$\mathcal{S}(\mathbb{R}) \to \mathcal{S}(\mathbb{R})$が全単射であることを示し、<!--ch:poisson-theta-->[第21章](./ch21-fourier-series-poisson-and-theta.md)<!--/ch-->では$\mathcal{S}(\mathbb{R})$の関数を周期化してポアソン和公式とヤコビのテータ反転を導きます。さらに<!--ch:distributions-weil..weil-explicit-formula-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)〜[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->では、$\mathcal{S}(\mathbb{R})$を試験関数として受け取る連続線形汎関数こそが「緩増加超関数$\mathcal{S}'(\mathbb{R})$」の正体であり、素数の階段$\psi(x)$を微分したスパイク列$\sum \Lambda(n)\delta_n$もこの双対性の上で明示公式へと化けます。
:::

---

<a id="sec-19-2"></a>
## §19.2 長方形周回路によるガウス関数$e^{-\pi x^2}$の自己双対性

::: prereq
### 星形領域におけるコーシーの積分定理 | <!--ref:cauchy-integral#thm-7-2|第{n}章 §{n}.2 定理 {n}.2-->[第7章 §7.2 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->
整関数$e^{-\pi z^2}$の長方形周回路に沿う複素線積分が$0$になること。

### 広義リーマン積分の積分記号下微分 | <!--ref:improper-integrals-fubini#thm-18-1|第{n}章 §{n}.1 定理 {n}.1-->[第18章 §18.1 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->
優関数のもとでの広義積分の連続性とパラメータ微分（ガウス積分の初等証明で使用）。

### シュワルツ空間とフーリエ変換の対称性 | <!--ref:improper-schwartz#thm-19-1|第{n}章 §{n}.1 定理 {n}.1-->[第19章 §19.1 定理 19.1](#thm-19-1)<!--/ref-->
フーリエ変換の定義（<!--ref:improper-schwartz#def-19-1|定義 {n}.1-->[定義 19.1](#def-19-1)<!--/ref-->）とスケーリング則・平行移動則。
:::

フーリエ変換の計算において、ガウス関数$e^{-\pi x^2}$ほど特別な存在はない。なぜなら、まず$x = 0$でのフーリエ変換の値$\widehat{g}(0) = \int_{-\infty}^\infty e^{-\pi x^2}\,dx$がぴったり$1$になるだけでなく、任意の周波数$y \in \mathbb{R}$に対しても

$$
\begin{aligned}
\widehat{g}(y)
&= \int_{-\infty}^{\infty} e^{-\pi x^2} e^{-2\pi i x y}\,dx \\
&= e^{-\pi y^2} \int_{-\infty}^{\infty} e^{-\pi (x + i y)^2}\,dx
\end{aligned}
$$

と**平方完成**（completing the square）ができるからだ！

もし積分変数$x$の右に付いた複素数のズレ$+iy$を、平行移動の変数変換$z = x + iy$で吸収してよいのなら、積分の値は$\int_{-\infty}^\infty e^{-\pi z^2}\,dz = 1$に戻り、$\widehat{g}(y) = e^{-\pi y^2}$となるはずである。しかし$x \in \mathbb{R}$を動かすとき、$z = x + iy$は実軸ではなく高さ$y$の**水平直線**$\operatorname{Im}(z) = y$を走っている。この水平直線上の積分が実軸上の積分と等しいことを保証してくれるのが、まさに<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->で証明した**コーシーの積分定理**（長方形周回路の縦辺が$R \to \infty$で消滅する議論）である<!--mn:mn-19-4-->！

::: margin mn-19-4 | 実数変数変換では不可能な移動 | 長方形周回路
実数の範囲で変数変換$u = x + c$（$c \in \mathbb{R}$）を行うのは実軸上の平行移動ですが、$c = iy$という純虚数方向のシフトは複素平面内の積分路移動にほかなりません。被積分関数$e^{-\pi z^2}$が複素平面$\mathbb{C}$全体で極を1つも持たない整関数であり、かつ横へ行くほど$e^{-\pi R^2}$の速さで暴落してくれるからこそ、長方形の左右の縦辺が完全に消えてくれます。
:::

その前にまず、ガウス積分の基本値$\int_{-\infty}^\infty e^{-\pi x^2}\,dx = 1$（すなわち$\int_0^\infty e^{-u^2}\,du = \frac{\sqrt{\pi}}{2}$）を確かめておこう。<!--ch:gamma-function-->[第12章](./ch12-gamma-function-and-reflection.md)<!--/ch-->の$\Gamma(1/2) = \sqrt{\pi}$で$t = u^2$と置換すればすぐ得られるが、実は<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref-->（積分記号下の微分）だけを使えば、2変数重積分の極座標変換（ヤコビアン）すら使わずにわずか数行で直接証明することもできる。検算も兼ねて両面を押さえておこう。

<a id="lem-19-1"></a>
> **補題 19.1（ガウス積分の厳密値）**
> 広義リーマン積分として次が成り立つ：
>
> $$
> \int_{-\infty}^{\infty} e^{-\pi x^2}\,dx = 1.
> $$

**証明.** ガウス関数$x \mapsto e^{-\pi x^2}$は$\mathbb{R}$上連続かつ偶関数であり、$\lvert x\rvert \ge 1$で$e^{-\pi x^2} \le e^{-\pi \lvert x\rvert}$ゆえ$\mathbb{R}$上で絶対収束する。変数変換$u = \sqrt{\pi}\,x$（$du = \sqrt{\pi}\,dx$）により、示すべき等式は$\int_0^\infty e^{-u^2}\,du = \frac{\sqrt{\pi}}{2}$と同値である。

方法1として<!--ref:gamma-function#thm-12-3|第{n}章 定理 {n}.3-->[第12章 定理 12.3](./ch12-gamma-function-and-reflection.md#thm-12-3)<!--/ref-->の$\Gamma(1/2) = \sqrt{\pi}$を用いれば、$t = u^2$（$dt = 2u\,du$）の置換で

$$
\begin{aligned}
\sqrt{\pi}
&= \Gamma\!\left(\frac{1}{2}\right) \\
&= \int_0^\infty e^{-t} t^{-1/2}\,dt \\
&= 2\int_0^\infty e^{-u^2}\,du
\end{aligned}
$$

となり直ちに従う。

方法2として1変数微積分のみで自己完結に示すには、$t \ge 0$に対して関数

$$
\begin{aligned}
G(t) &:= \left(\int_0^t e^{-u^2}\,du\right)^2 \\
&\quad + \int_0^1 \frac{e^{-t^2(1 + v^2)}}{1 + v^2}\,dv
\end{aligned}
$$

を考える（各$t \ge 0$に対して第2項の被積分関数は有界閉区間$[0, 1]$上で連続である）。$f(t, v) := \frac{e^{-t^2(1 + v^2)}}{1 + v^2}$と$\partial_t f(t, v) = -2t e^{-t^2(1 + v^2)}$は$[0, \infty) \times [0, 1]$上で連続であり、任意の$T > 0$に対し$[0, T] \times [0, 1]$上で有界ゆえ、各$[0, T]$に<!--ref:improper-integrals-fubini#thm-18-1|第{n}章 定理 {n}.1-->[第18章 定理 18.1](./ch18-improper-integrals-and-fubini.md#thm-18-1)<!--/ref--> (2) を適用することで$G$は$[0, \infty)$上$C^1$級となる。第1項では微積分学の基本定理と連鎖律を用いて、

$$
\begin{aligned}
G'(t)
&= 2 e^{-t^2}\int_0^t e^{-u^2}\,du \\
&\quad - 2t e^{-t^2}\int_0^1 e^{-t^2 v^2}\,dv
\end{aligned}
$$

を得る。$t = 0$では両項とも直接$0$ゆえ$G'(0) = 0$であり、$t > 0$では第2項で$w = t v$（$dw = t\,dv$）と置換することで

$$
\begin{aligned}
G'(t)
&= 2 e^{-t^2}\int_0^t e^{-u^2}\,du \\
&\quad - 2 e^{-t^2}\int_0^t e^{-w^2}\,dw \\
&= 0
\end{aligned}
$$

となる。よって$G(t)$は$[0, \infty)$上で定数であり、$G(0) = \int_0^1 \frac{dv}{1 + v^2} = \frac{\pi}{4}$に等しい。一方、$t \ge 1$では第2項について

$$
\begin{aligned}
0
&\le \int_0^1 \frac{e^{-t^2(1 + v^2)}}{1 + v^2}\,dv \\
&\le e^{-t^2}\int_0^1 dv \\
&= e^{-t^2} \xrightarrow{t \to \infty} 0
\end{aligned}
$$

であるから、$t \to \infty$の極限をとれば$\bigl(\int_0^\infty e^{-u^2}\,du\bigr)^2 = \frac{\pi}{4}$を得る。被積分関数は正ゆえ$\int_0^\infty e^{-u^2}\,du = \frac{\sqrt{\pi}}{2}$、すなわち$\int_{-\infty}^\infty e^{-\pi x^2}\,dx = 1$である。$\blacksquare$

なお、<!--ref:improper-schwartz#lem-19-1|補題 {n}.1-->[補題 19.1](#lem-19-1)<!--/ref-->を複素平面の水平直線へ広げ、複素定数$w$についての「シフト不変性」を組み込んだものが、次の**ガウス関数の自己双対性定理**である。

<a id="thm-19-2"></a>
> **定理 19.2（ガウス関数$e^{-\pi x^2}$のフーリエ自己双対性とスケール変換）**
> 1. **複素平行移動不変性**
>    すべての複素数$w \in \mathbb{C}$に対して広義リーマン積分$\int_{-\infty}^\infty e^{-\pi(x + w)^2}\,dx$は絶対収束し、その値は$w$に依らず一定である：
>
>    $$
>    \int_{-\infty}^{\infty} e^{-\pi (x + w)^2}\,dx = 1.
>    $$
>
> 2. **フーリエ自己双対性とスケール変換**
>    $g(x) := e^{-\pi x^2} \in \mathcal{S}(\mathbb{R})$とおくと、すべての$y \in \mathbb{R}$に対して
>
>    $$
>    \widehat{g}(y) = e^{-\pi y^2} = g(y)
>    $$
>
>    が成り立つ。さらに任意の正の実数$a > 0$と$g_a(x) := e^{-\pi a x^2}$に対して、すべての$y \in \mathbb{R}$で
>
>    $$
>    \widehat{g_a}(y) = \frac{1}{\sqrt{a}}e^{-\pi y^2 / a}.
>    $$

**証明.** **(1)** $w = u + i v$（$u, v \in \mathbb{R}$）とおく。実数の平行移動$x' = x + u$により

$$
\int_{-\infty}^{\infty} e^{-\pi(x + u + iv)^2}\,dx
= \int_{-\infty}^{\infty} e^{-\pi(x' + iv)^2}\,dx'
$$

と帰着でき、また$\lvert e^{-\pi(x' + iv)^2}\rvert = e^{\pi v^2} e^{-\pi (x')^2}$ゆえ任意の$w \in \mathbb{C}$に対して積分は絶対収束する。よって最初から$w = iv$（$v \in \mathbb{R}$）の場合を示せばよい。$v = 0$なら<!--ref:improper-schwartz#lem-19-1|補題 {n}.1-->[補題 19.1](#lem-19-1)<!--/ref-->そのものゆえ、以下$v \ne 0$とする（対称性または同じ手順で$v > 0,\ v < 0$の両方を一括で扱えるが、向きを明瞭にするためまず$v > 0$を扱い、$v < 0$は$\overline{e^{-\pi(x - i\lvert v\rvert)^2}} = e^{-\pi(x + i\lvert v\rvert)^2}$と複素共役から即座に出ることに注意しよう<!--mn:mn-19-5-->）。

::: margin mn-19-5 | 下半平面の場合を共役1行で片付ける理由 | $\overline{e^{-\pi(x - i\lvert v\rvert)^2}} = e^{-\pi(x + i\lvert v\rvert)^2}$と複素共役から即座に出る
$v < 0$では$v = -\lvert v\rvert$とおくと、被積分関数$e^{-\pi(x - i\lvert v\rvert)^2}$は$e^{-\pi(x + i\lvert v\rvert)^2}$の複素共役そのものです。したがって$v > 0$のケースで積分値が実数$1$であると証明できさえすれば、共役をとることで$v < 0$の積分値も$\overline{1} = 1$と自動的に確定します。
:::

いま$v > 0$を固定し、各$R > 0$に対して4頂点$-R, R, R + iv, -R + iv$を反時計回りに結ぶ長方形閉曲線$\Gamma_R := \gamma_1 + \gamma_2 + \gamma_3 + \gamma_4$を考える：
- 下辺$\gamma_1$：$z = t$（$t \colon -R \to R$）
- 右辺$\gamma_2$：$z = R + i s$（$s \colon 0 \to v$）
- 上辺$\gamma_3$：$z = t + i v$（$t \colon R \to -R$、左向き）
- 左辺$\gamma_4$：$z = -R + i s$（$s \colon v \to 0$）

被積分関数$h(z) := e^{-\pi z^2}$は$\mathbb{C}$全体で正則（整関数）であるから、星形領域$\mathbb{C}$におけるコーシーの積分定理（<!--ref:cauchy-integral#thm-7-2|第{n}章 定理 {n}.2-->[第7章 定理 7.2](./ch07-cauchy-integral-and-analyticity.md#thm-7-2)<!--/ref-->）より

$$
\int_{\Gamma_R} e^{-\pi z^2}\,dz = 0.
$$

各辺の積分を書き下すと、

$$
\begin{aligned}
\int_{-R}^{R} e^{-\pi t^2}\,dt &- \int_{-R}^{R} e^{-\pi (t + i v)^2}\,dt \\
&= -\int_{\gamma_2} e^{-\pi z^2}\,dz - \int_{\gamma_4} e^{-\pi z^2}\,dz.
\end{aligned}
$$

右辺の縦2辺$\gamma_2, \gamma_4$上の絶対値をML評価（<!--ref:cauchy-integral#lem-7-1|第{n}章 補題 {n}.1-->[第7章 補題 7.1](./ch07-cauchy-integral-and-analyticity.md#lem-7-1)<!--/ref-->）で抑えよう。$z = \pm R + i s$（$0 \le s \le v$）上では$\operatorname{Re}(z^2) = R^2 - s^2 \ge R^2 - v^2$ゆえ、

$$
\bigl\lvert e^{-\pi z^2}\bigr\rvert
= e^{-\pi (R^2 - s^2)}
\le e^{\pi v^2} e^{-\pi R^2}
$$

が成り立つ。両辺とも弧長$L(\gamma_2) = L(\gamma_4) = v$であるから、

$$
\begin{aligned}
\left\lvert \int_{\gamma_2} e^{-\pi z^2}\,dz + \int_{\gamma_4} e^{-\pi z^2}\,dz\right\rvert
&\le 2 v e^{\pi v^2} e^{-\pi R^2} \\
&\xrightarrow{R \to \infty} 0.
\end{aligned}
$$

また左辺の第1項は$R \to \infty$で<!--ref:improper-schwartz#lem-19-1|補題 {n}.1-->[補題 19.1](#lem-19-1)<!--/ref-->より$1$へ、第2項は$\int_{-\infty}^\infty e^{-\pi(t + iv)^2}\,dt$へ収束する（絶対収束ゆえ対称極限$\lim_{R\to\infty}\int_{-R}^R$は両側極限に一致する）。したがって

$$
\int_{-\infty}^{\infty} e^{-\pi(t + iv)^2}\,dt = 1.
$$

$v < 0$の場合は$v = -\lvert v\rvert$として両辺の複素共役をとれば$\overline{1} = 1$となり、すべての$w \in \mathbb{C}$で(1)が証明された。

**(2)** 任意の$y \in \mathbb{R}$に対し、指数部分を平方完成すると

$$
-\pi x^2 - 2\pi i x y
= -\pi(x + iy)^2 - \pi y^2
$$

であるから、(1)で$w = iy$とおいて

$$
\begin{aligned}
\widehat{g}(y)
&= \int_{-\infty}^{\infty} e^{-\pi x^2 - 2\pi i x y}\,dx \\
&= e^{-\pi y^2} \int_{-\infty}^{\infty} e^{-\pi(x + iy)^2}\,dx \\
&= e^{-\pi y^2}.
\end{aligned}
$$

さらに$a > 0$に対し$g_a(x) = g(\sqrt{a}\,x)$であるから、スケーリング則（<!--ref:improper-schwartz#thm-19-1|第{n}章 定理 {n}.1-->[第19章 定理 19.1](#thm-19-1)<!--/ref--> (4)）を適用すれば、

$$
\widehat{g_a}(y)
= \frac{1}{\sqrt{a}}\,\widehat{g}\!\left(\frac{y}{\sqrt{a}}\right)
= \frac{1}{\sqrt{a}} e^{-\pi y^2 / a}
$$

を得る。$\blacksquare$

<!--ref:improper-schwartz#thm-19-2|定理 {n}.2-->[定理 19.2](#thm-19-2)<!--/ref-->のスケール変換の式$\widehat{g_a}(y) = a^{-1/2}e^{-\pi y^2/a}$をじっくり眺めてみよう。もし$a$を大きくして$g_a(x)$を原点付近の狭い幅に**ぎゅっと押し縮める**と、$\widehat{g_a}(y)$の指数は$-\pi y^2/a$と緩やかになって周波数側では**横に大きく広がる**。逆に$a = \varepsilon^2$（$\varepsilon \to 0+$）を周波数側に置いた関数$h_\varepsilon(y) = e^{-\pi\varepsilon^2 y^2}$のフーリエ変換をとると、空間側では面積$1$を保ったまま幅$\varepsilon$に急峻に尖る関数

$$
K_\varepsilon(x) := \frac{1}{\varepsilon}e^{-\pi x^2 / \varepsilon^2}
$$

へと変身する！ この「幅$\varepsilon$で鋭く尖り、面積は常に$1$の釣鐘」こそが、次節でフーリエ反転公式を1発で引き出す秘密兵器である。

---

<a id="sec-19-3"></a>
## §19.3 演習問題

---

<a id="col-19-01"></a>
