# 第<!--chnum:complex-powers-->6<!--/chnum-->章 虚数の次元へ漕ぎ出す——複素微分・べき級数と「波」を生む複素べき$n^{-s}$

<!--ch:zeta-euler..zeta-wall-->[第4章](./ch04-zeta-and-euler-product.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->で私たちは、実変数$s > 1$のゼータ関数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$がオイラー積によって素数の掛け算を映し出し、$\zeta(2) = \frac{\pi^2}{6}$のような特殊値を与えることを見た。しかし<!--ref:zeta-wall#sec-5-4|第{n}章 §{n}.4-->[第5章 §5.4](./ch05-log-derivative-and-real-wall.md#sec-5-4)<!--/ref-->の最後に確かめたとおり、ここまでの実軸上の手順だけでは先へ進めない**2つの限界**があった。

第1の限界は、いま得た$s \to 1+$という一つの重み付き平均の極限だけでは比$\frac{\psi(x)}{x}$の個々の振動を排除できず、また固定した実数$s > 1$の重み$n^{-s}$は正の単調減少列としてすべての項を同じ向きに足し合わせるため、そのままでは誤差$\psi(x) - x$の振動成分を直接取り出しにくいことであった。実際、たとえば$n = 2, 4$の2項をとると、実軸上では$2^{-\sigma} + 4^{-\sigma}$と正の数が並ぶだけだが、虚部$t = \frac{\pi}{\log 2}$を乗せて$s = \sigma + it$へずらせば、項の符号が反転・回転して互いに打ち消し合う成分が現れる。第2の限界は、1次元の実直線上では$s = 1$の発散が左右を分断するうえ、実軸上で単に滑らか（$C^\infty$級）という条件だけを課したのでは、$s > 1$の値を変えずに$s < 1$側を書き換えた**無数の延長**が作れてしまい、延長を一意に定められないことであった。

変数$s$を**複素数$s = \sigma + it\ (\sigma, t \in \mathbb{R})$の2次元平面**へ広げると、$n^{-s} = n^{-\sigma} e^{-it\log n}$に虚部$t$による**回転（波）**が宿る。また平面上では実軸の$s = 1$を回り込む道が描けるものの、迂回路があるだけでは元の級数が収束しない領域へ関数を延ばせるとは限らない。特定の表示式に頼らず複素関数を領域上の局所的な微分可能性（正則性）で捉えるという、リーマンが1851年の学位論文（[`[Rie1851]`](../references/bibliography.md#bib-rie1851)）で打ち出した視点に立つことで、初めて延長の存在と一意性を厳密に問えるようになる。

本章から始まる第II部（<!--ch:complex-powers..infinite-products-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->）では、大学初年次の微分積分学・線形代数・集合と位相だけを出発点として、複素解析の基礎を一から組み上げる。本章ではまず複素微分とコーシー＝リーマンの方程式を確立し、べき級数から複素指数関数・オイラーの公式を厳密に定義して、複素対数の枝の扱いと複素べき$n^{-s} = n^{-\sigma}e^{-it\log n}$が虚部によって「波」を生む仕組みを確かめる。その上で、後の章へかけて$\zeta(s)$をまず$\operatorname{Re}(s) > 0$（$s = 1$の単純極を除く）へ一意に延長し、実数$t \ne 0$での$\zeta(1 + it) \ne 0$へ迫る舞台を整えていく。

---

<a id="sec-6-1"></a>
## §6.1 複素平面の領域と複素微分——全方向からの極限が一致する条件

::: prereq
### 定義 2.4（漸近記号） | <!--ref:arithmetic-abel#def-2-4|第{n}章 §{n}.3 定義 {n}.4-->[第2章 §2.3 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->
十分大きい変数または指定された極限点の近傍におけるランダウの記号$O(\cdot), o(\cdot)$の定義。本節では$h \to 0$における$o(\lvert h\rvert)$の記法を用いる。
:::

複素平面$\mathbb{C} = \{x + iy : x, y \in \mathbb{R}\}$をユークリッド距離$\lvert z_1 - z_2\rvert$を備えた距離空間とみなし、まずは関数の舞台となる開集合・連結性・領域という言葉を正確に揃えておこう。たとえば閉円板$\{z \in \mathbb{C} : \lvert z\rvert \le 1\}$では境界点$z = 1$から外側へ近づく余地がなくなり、また互いに交わらない2つの円板の合併$\{z : \lvert z + 2\rvert < 1\} \cup \{z : \lvert z - 2\rvert < 1\}$では左側で値$0$・右側で値$1$と選んでもどこでも局所的には定数で微分が$0$になるため、全体の振る舞いを1つに繋げない。こうした不便を避けるために「開いていて、ひとつながり」である領域を定義する。

<a id="def-6-1"></a>
> **定義 6.1（開円板・開集合・領域）**
> 1. 中心$z_0 \in \mathbb{C}$、半径$r > 0$の**開円板**（open disk）および**閉円板**（closed disk）をそれぞれ
>
>    $$
>    \begin{aligned}
>    D(z_0, r) &:= \{z \in \mathbb{C} : \lvert z - z_0\rvert < r\}, \\
>    \overline{D(z_0, r)} &:= \{z \in \mathbb{C} : \lvert z - z_0\rvert \le r\}
>    \end{aligned}
>    $$
>
>    と定める。
> 2. 部分集合$\Omega \subset \mathbb{C}$の各点$z_0 \in \Omega$に対して、ある半径$r > 0$が存在して$D(z_0, r) \subset \Omega$となるとき、$\Omega$を**開集合**（open set）という。
> 3. 空でない開集合$\Omega \subset \mathbb{C}$が**連結**（connected）であるとは、$\Omega = U \cup V$、$U \cap V = \emptyset$を満たす2つの開集合$U, V \subset \mathbb{C}$が存在するならば必ず$U = \emptyset$または$V = \emptyset$となることをいう。空でない連結開集合$\Omega \subset \mathbb{C}$を**領域**（domain）という<!--mn:mn-6-1-->。
>
> ::: margin mn-6-1 | 用語の補足 | 領域
> 一般の位相空間論で単に「領域（region）」というときは連結な集合や開集合全般を指すこともありますが、複素解析の本書では標準的な慣例に従い、**空でない連結開集合**を「領域」と定義します。
>
> 連結性のおかげで、領域の内部で局所的に決まった性質を連鎖的に全体へ波及させることができます（後の<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](#prop-6-1)<!--/ref-->や<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）。
> :::

空でない連結開集合（領域）が複素解析で扱いやすい理由の1つは、$\Omega$内の任意の2点を$\Omega$からはみ出さない有限本の折れ線で結べるという幾何学的性質にある。まずこれを位相の基礎だけから証明しておこう。

<a id="lem-6-1"></a>
> **補題 6.1（領域の折れ線連結性）**
> 領域$\Omega \subset \mathbb{C}$の任意の2点$a, b \in \Omega$に対して、$\Omega$内に完全に含まれる有限本の線分の連結（**折れ線**、polygonal path）であって始点が$a$、終点が$b$であるものが存在する。さらに各線分を実軸または虚軸に平行な線分だけから選ぶこともできる。

**証明.** 始点$a \in \Omega$を固定し、$\Omega$内の点であって$a$から実軸または虚軸に平行な線分のみからなる$\Omega$内の折れ線で到達できる点全体の集合を$U$とおき、その補集合を$V := \Omega \setminus U$とおく。$a$自身は長さ$0$の折れ線で到達できるため$a \in U$、すなわち$U \ne \emptyset$である。

ここで$U$と$V$がともに開集合であることを示そう。任意の点$z_0 \in \Omega$をとると、$\Omega$が開集合ゆえ、ある$r > 0$に対して$D(z_0, r) \subset \Omega$が成り立つ。開円板$D(z_0, r)$内の任意の点$z = x + iy$と中心$z_0 = x_0 + iy_0$に対して、中間点$w := x + iy_0$とおけば、
$$
\lvert w - z_0\rvert = \lvert x - x_0\rvert \le \lvert z - z_0\rvert < r
$$
となるため$w \in D(z_0, r) \subset \Omega$である。しかも$D(z_0, r)$の凸性より、水平線分$[z_0, w]$と垂直線分$[w, z]$はともに$D(z_0, r) \subset \Omega$に含まれる<!--mn:mn-6-2-->。

::: margin mn-6-2 | 幾何学的確認 | 水平線分$[z_0, w]$と垂直線分$[w, z]$はともに$D(z_0, r) \subset \Omega$に含まれる
$z_0, w$は円板$D(z_0, r)$に属するので、$t \in [0, 1]$に対し$\lvert (1-t)z_0 + tw - z_0\rvert = t\lvert w - z_0\rvert < r$となり$[z_0, w] \subset D(z_0, r)$です。

同様に$[w, z]$上の点$w + t(z - w) = x + i\bigl((1-t)y_0 + ty\bigr)$についても、$\lvert x - x_0\rvert^2 + \bigl((1-t)y_0 + ty - y_0\bigr)^2 = (x-x_0)^2 + t^2(y-y_0)^2 \le \lvert z - z_0\rvert^2 < r^2$ゆえ$[w, z] \subset D(z_0, r)$となります。
:::

したがって、もし$z_0 \in U$ならば、$a$から$z_0$への折れ線の後ろに$[z_0, w]$と$[w, z]$を繋ぐことで$z \in U$となり、$D(z_0, r) \subset U$、すなわち$U$は開集合である。一方、もし$z_0 \in V$のとき$D(z_0, r)$内に$z \in U$なる点があったと仮定すると、$a$から$z$への折れ線の後ろに$[z, w]$と$[w, z_0]$を繋ぐことで$z_0 \in U$となってしまい矛盾する。よって$D(z_0, r) \subset V$、すなわち$V$も開集合である。

以上により$\Omega = U \cup V$、$U \cap V = \emptyset$かつ$U, V$は開集合であり、$a \in U \ne \emptyset$である。$\Omega$は連結であるから$V = \emptyset$、すなわち$U = \Omega$が従う。$\blacksquare$

---

いよいよ複素解析の主役である「複素微分」と「正則関数」を定義する。見かけは実数の微分の定義とそっくりだが、複素平面の上では$h \to 0$の近づき方が「右から・左から」の2方向だけでなく**360度あらゆる方向（さらには渦を巻く曲線に沿って）**に広がっている点が決定的な違いを生む。

<a id="def-6-2"></a>
> **定義 6.2（複素微分可能性・正則関数・整関数）**
> 開集合$\Omega \subset \mathbb{C}$上で定義された複素数値関数$f\colon \Omega \to \mathbb{C}$を考える。
>
> 1. 点$z_0 \in \Omega$において、極限
>
>    $$
>    f'(z_0) := \lim_{h \to 0} \frac{f(z_0 + h) - f(z_0)}{h} \qquad (h \in \mathbb{C} \setminus \{0\},\ z_0 + h \in \Omega)
>    $$
>
>    が有限の複素数として存在するとき、$f$は$z_0$で**複素微分可能**（complex differentiable）であるといい、極限値$f'(z_0)$を$z_0$における$f$の**微分係数**（derivative）という。
> 2. $f$が開集合$\Omega$のすべての点$z_0 \in \Omega$で複素微分可能であるとき、$f$は$\Omega$上で**正則**（holomorphic）であるといい、$\Omega$上の**正則関数**（holomorphic function）という<!--mn:mn-6-3-->。とくに$\Omega = \mathbb{C}$全域で正則な関数を**整関数**（entire function）という。
>
> ::: margin mn-6-3 | 用語の整理 | $\Omega$上の正則関数
> 1点$z_0$だけで複素微分可能でも、その周囲で複素微分可能でなければ正則とは呼びません（直後の例 $f(z) = \lvert z\rvert^2$ 参照）。ある開集合$\Omega$の**すべての点**で複素微分可能であることが「正則」の条件です。
>
> なお、文脈によっては「$z_0$で正則」を「$z_0$のある開近傍で正則」という意味で使うこともあります。また本書では実数や多項式と同じく$\frac{df}{dz}$の記法も併用します。
> :::

定義から直ちに分かる基本性質を確認しておこう。$f$が$z_0$で複素微分可能であることは、ある複素数$c = f'(z_0) \in \mathbb{C}$と$\lim_{h \to 0}\eta(h) = 0$を満たす関数$\eta$が存在して、$z_0$の十分小さな近傍で
$$
\begin{aligned}
f(z_0 + h) &= f(z_0) + c h + \eta(h) h \\
&\qquad \bigl(\text{すなわち } f(z_0 + h) = f(z_0) + c h + o(\lvert h\rvert)\bigr)
\end{aligned}
$$
が成り立つことと同値である。この式で$h \to 0$とすれば$f(z_0 + h) \to f(z_0)$となるから、**複素微分可能な関数は必ず連続である**。さらに実微分と同様の差商の計算により、次の微分法則が成り立つ：

- **線形性・積・逆数・商の微分法則**：$f, g$が$z_0$で複素微分可能ならば、極限の線形性より$\alpha f + \beta g\ (\alpha, \beta \in \mathbb{C})$も$z_0$で複素微分可能で$(\alpha f + \beta g)'(z_0) = \alpha f'(z_0) + \beta g'(z_0)$が成り立つ。積$fg$についても、$g$の$z_0$での連続性$\lim_{h \to 0}g(z_0 + h) = g(z_0)$を用いると
  $$
  \begin{aligned}
  \frac{f(z_0 + h)g(z_0 + h) - f(z_0)g(z_0)}{h}
  &= \frac{f(z_0 + h) - f(z_0)}{h}\,g(z_0 + h) \\
  &\qquad + f(z_0)\frac{g(z_0 + h) - g(z_0)}{h} \\
  &\xrightarrow{h \to 0} f'(z_0)g(z_0) + f(z_0)g'(z_0)
  \end{aligned}
  $$
  となり、$(fg)'(z_0) = f'(z_0)g(z_0) + f(z_0)g'(z_0)$を得る。さらに$g(z_0) \ne 0$ならば、$g$の連続性より$z_0$の十分小さな近傍で$g(z_0 + h) \ne 0$であり、逆数$1/g$の差商は
  $$
  \begin{aligned}
  \frac{\frac{1}{g(z_0 + h)} - \frac{1}{g(z_0)}}{h}
  &= -\frac{g(z_0 + h) - g(z_0)}{h}\cdot\frac{1}{g(z_0 + h)g(z_0)} \\
  &\xrightarrow{h \to 0} -\frac{g'(z_0)}{g(z_0)^2}
  \end{aligned}
  $$
  となるから$(1/g)'(z_0) = -\frac{g'(z_0)}{g(z_0)^2}$である。これに積の微分法則を合わせれば$f/g = f \cdot (1/g)$も$z_0$で複素微分可能であり、$(f/g)'(z_0) = \frac{f'(z_0)g(z_0) - f(z_0)g'(z_0)}{g(z_0)^2}$を満たす。とくにすべての多項式は整関数、すべての有理関数は分母の零点を除いた開集合上で正則である。
- **合成関数の微分法則（連鎖律）**：$f\colon \Omega \to \mathbb{C}$が$z_0 \in \Omega$で複素微分可能、$g\colon U \to \mathbb{C}$が$f(\Omega) \subset U$を満たし$w_0 = f(z_0)$で複素微分可能ならば、合成関数$g \circ f$は$z_0$で複素微分可能で$(g \circ f)'(z_0) = g'\bigl(f(z_0)\bigr)f'(z_0)$を満たす。実際、$k(h) := f(z_0 + h) - f(z_0)$とおくと$\lim_{h\to 0}k(h) = 0$であり、$g(w_0 + k) - g(w_0) = \bigl(g'(w_0) + \eta_g(k)\bigr)k$（$\eta_g(0) := 0$と定めれば$\lim_{k\to 0}\eta_g(k) = 0$）が$k = 0$の場合も含めて成立するため、$h \ne 0$に対して
  $$
  \begin{aligned}
  \frac{g(f(z_0 + h)) - g(f(z_0))}{h}
  &= \bigl(g'(w_0) + \eta_g(k(h))\bigr)\frac{f(z_0 + h) - f(z_0)}{h} \\
  &\xrightarrow{h \to 0} g'(w_0)f'(z_0)
  \end{aligned}
  $$
  となる（$k(h) = 0$となり得る点でも$k(h)$で割らずにそのまま扱える）。

ここで、複素微分可能性が実関数の微分可能性と比べていかに厳しい条件であるかを、2つの身近な具体例で体感しよう。

1. **共役写像$f(z) = \overline{z}$はどの点でも複素微分可能でない**

   点$z_0 \in \mathbb{C}$を任意にとる。実数$t \in \mathbb{R} \setminus \{0\}$に対して$h = t$（実軸方向）から$0$へ近づけると$\frac{\overline{z_0 + t} - \overline{z_0}}{t} = \frac{t}{t} = 1$となる。一方、$h = it$（虚軸方向）から$0$へ近づけると$\frac{\overline{z_0 + it} - \overline{z_0}}{it} = \frac{-it}{it} = -1$となる。$1 \ne -1$であるから極限は存在しない。
2. **絶対値の2乗$f(z) = \lvert z\rvert^2 = z\overline{z}$は$z_0 = 0$でのみ複素微分可能で、どこでも正則でない**

   $z_0 = 0$では$\frac{\lvert h\rvert^2 - 0}{h} = \overline{h} \xrightarrow{h \to 0} 0$なので$f'(0) = 0$である。しかし$z_0 \ne 0$では、$\frac{\lvert z_0 + h\rvert^2 - \lvert z_0\rvert^2}{h} = \overline{z_0} + \overline{h} + z_0\frac{\overline{h}}{h}$となり、$h = t \to 0$で$\overline{z_0} + z_0$、$h = it \to 0$で$\overline{z_0} - z_0$へ近づくため、$z_0 \ne 0$では極限が存在しない。したがって$f(z) = \lvert z\rvert^2$は空でないどの開集合上でも正則ではない。

---

<a id="sec-6-2"></a>
## §6.2 コーシー＝リーマンの方程式——正則性を偏微分で捉える

::: prereq
### 定義 6.1（開円板・開集合・領域） | <!--ref:complex-powers#def-6-1|第{n}章 §{n}.1 定義 {n}.1-->[第6章 §6.1 定義 6.1](#def-6-1)<!--/ref-->
開円板・開集合および空でない連結開集合としての領域の定義。

### 補題 6.1（領域の折れ線連結性） | <!--ref:complex-powers#lem-6-1|第{n}章 §{n}.1 補題 {n}.1-->[第6章 §6.1 補題 6.1](#lem-6-1)<!--/ref-->
領域内の任意の2点が実軸・虚軸に平行な折れ線で結べること。

### 定義 6.2（複素微分可能性と正則関数） | <!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](#def-6-2)<!--/ref-->
複素微分可能性、開集合上の正則関数、整関数、および微分法則。
:::

実座標$(x, y)$で書けば$\overline{z} = x - iy$も$\lvert z\rvert^2 = x^2 + y^2$も無限回微分可能な滑らかさを持っているのに、どちらも空でない開集合で正則にはならない。その理由は、複素微分が**「1次近似が複素数$f'(z_0)$の掛け算$h \mapsto f'(z_0)h$になること」**を要求しているからである。$f'(z_0) \ne 0$のときこの複素数倍は拡大と回転のみの相似変換（向きを保つ等角な線形写像）となり、$f'(z_0) = 0$のときは零写像となる。

ただし偏微分係数と「1次近似が定まること」の間には1つ落とし穴がある。たとえば原点で$0$、それ以外で$f(x + iy) := \frac{xy}{x^2 + y^2}$と定めると、$x$軸上と$y$軸上では恒等的に$0$ゆえ$(0, 0)$での実部・虚部の4つの偏微分係数はすべて$0$となり、複素微分可能なら成り立つ偏微分の等式（直後のコーシー＝リーマンの方程式）は満たしている。しかし斜めの直線$y = x$に沿って近づくと$f(x + ix) = \frac{1}{2}$のまま$0$へ収束せず、原点で連続ですらない。したがって偏微分の関係式だけでなく、$\mathbb{R}^2$上の線形写像による1次近似（全微分可能性）そのものを条件に含めておく必要がある。この幾何学的条件を実部$u(x, y)$と虚部$v(x, y)$で書き下したものが、次の基本定理である。

<a id="thm-6-1"></a>
> **定理 6.1（コーシー＝リーマンの方程式）**
> 開集合$\Omega \subset \mathbb{C}$上で定義された関数$f\colon \Omega \to \mathbb{C}$を、実部$u(x, y) := \operatorname{Re} f(x + iy)$と虚部$v(x, y) := \operatorname{Im} f(x + iy)$に分けて$f(x + iy) = u(x, y) + i v(x, y)$と表す。また点$z_0 = x_0 + iy_0 \in \Omega$をとる。
>
> 1. **複素微分可能性の必要十分条件**：$f$が$z_0$で複素微分可能であるための必要十分条件は、実2変数関数$u, v$がともに$(x_0, y_0)$で$\mathbb{R}^2$の意味で**全微分可能**（totally differentiable）であり、かつ**コーシー＝リーマンの方程式**（Cauchy–Riemann equations）
>
>    $$
>    \begin{aligned}
>    \frac{\partial u}{\partial x}(x_0, y_0) &= \frac{\partial v}{\partial y}(x_0, y_0), \\
>    \frac{\partial u}{\partial y}(x_0, y_0) &= -\frac{\partial v}{\partial x}(x_0, y_0)
>    \end{aligned}
>    $$
>
>    を満たすことである。このとき微分係数は
>
>    $$
>    \begin{aligned}
>    f'(z_0)
>    &= \frac{\partial u}{\partial x}(x_0, y_0) + i\frac{\partial v}{\partial x}(x_0, y_0) \\
>    &= \frac{\partial v}{\partial y}(x_0, y_0) - i\frac{\partial u}{\partial y}(x_0, y_0)
>    \end{aligned}
>    $$
>
>    で与えられる。
> 2. **実$C^1$級からの十分条件**：とくに$(x_0, y_0)$のある近傍で偏導関数$\frac{\partial u}{\partial x}, \frac{\partial u}{\partial y}, \frac{\partial v}{\partial x}, \frac{\partial v}{\partial y}$がすべて存在して$(x_0, y_0)$で連続であり、かつ$(x_0, y_0)$でコーシー＝リーマンの方程式が成り立つならば、$f$は$z_0$で複素微分可能である<!--mn:mn-6-4-->。
>
> ::: margin mn-6-4 | 落とし穴への注意 | 実$C^1$級からの十分条件
> 単に「点$(x_0, y_0)$で偏導関数が存在し、コーシー＝リーマンの方程式を満たす」というだけでは、全微分可能性どころか連続性すら保証されず、したがって複素微分可能になるとは限りません。
>
> 具体的な反例は<!--ex:complex-powers#exr-6-1|問題 {n}.1-->[問題 6.1](../exercises/ex06.md#exr-6-1)<!--/ex--> (3)で確かめます。だからこそ<!--ref:complex-powers#thm-6-1|定理 {n}.1-->[定理 6.1](#thm-6-1)<!--/ref--> (1)では「全微分可能性」を、また(2)では「偏導関数の連続性」を明示しています。
> :::

**証明.** **(1)** まず$f$が$z_0 = x_0 + iy_0$で複素微分可能であり、$f'(z_0) = a + ib\ (a, b \in \mathbb{R})$であるとする。$h = \Delta x + i\Delta y\ (\Delta x, \Delta y \in \mathbb{R})$とおくと、
$$
(a + ib)(\Delta x + i\Delta y) = (a\Delta x - b\Delta y) + i(b\Delta x + a\Delta y)
$$
である。複素微分可能性の定義より、$z_0 + h \in \Omega$に対して$f(z_0 + h) - f(z_0) - f'(z_0)h = o(\lvert h\rvert)\ (h \to 0)$が成り立つ。これの実部と虚部を取り出すと、$\lvert h\rvert = \sqrt{(\Delta x)^2 + (\Delta y)^2}$に対して
$$
\begin{aligned}
u(x_0 + \Delta x, y_0 + \Delta y) - u(x_0, y_0) - (a\Delta x - b\Delta y)
&= o\bigl(\sqrt{(\Delta x)^2 + (\Delta y)^2}\bigr), \\
v(x_0 + \Delta x, y_0 + \Delta y) - v(x_0, y_0) - (b\Delta x + a\Delta y)
&= o\bigl(\sqrt{(\Delta x)^2 + (\Delta y)^2}\bigr)
\end{aligned}
$$
が得られる。これはまさに$u, v$が$(x_0, y_0)$で全微分可能であり、偏微分係数が$\frac{\partial u}{\partial x}(x_0, y_0) = a$, $\frac{\partial u}{\partial y}(x_0, y_0) = -b$, $\frac{\partial v}{\partial x}(x_0, y_0) = b$, $\frac{\partial v}{\partial y}(x_0, y_0) = a$であることを示している。したがって$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y}$、$\frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x}$、および$f'(z_0) = a + ib = \frac{\partial u}{\partial x} + i\frac{\partial v}{\partial x}$が成り立つ。

逆に、$u, v$が$(x_0, y_0)$で全微分可能であり、コーシー＝リーマンの方程式を満たすとする。ここで$a := \frac{\partial u}{\partial x}(x_0, y_0) = \frac{\partial v}{\partial y}(x_0, y_0)$、$b := \frac{\partial v}{\partial x}(x_0, y_0) = -\frac{\partial u}{\partial y}(x_0, y_0)$とおけば、全微分可能性の定義より
$$
\begin{aligned}
u(x_0 + \Delta x, y_0 + \Delta y) - u(x_0, y_0) &= a\Delta x - b\Delta y + o\bigl(\lvert h\rvert\bigr), \\
v(x_0 + \Delta x, y_0 + \Delta y) - v(x_0, y_0) &= b\Delta x + a\Delta y + o\bigl(\lvert h\rvert\bigr)
\end{aligned}
$$
が成り立つ。第2式に$i$を掛けて第1式に加えると、
$$
\begin{aligned}
f(z_0 + h) - f(z_0)
&= (a + ib)(\Delta x + i\Delta y) + o(\lvert h\rvert) \\
&= (a + ib)h + o(\lvert h\rvert) \qquad (h \to 0)
\end{aligned}
$$
となるから、$h \ne 0$で割って$h \to 0$とすれば$f'(z_0) = a + ib$が存在する。

**(2)** $(x_0, y_0)$の開円板近傍で$u, v$の偏導関数が存在して$(x_0, y_0)$で連続であるとする。その円板内の$(x_0 + \Delta x, y_0 + \Delta y)$に対して、$\Delta x \ne 0$のときは$x$方向に1変数の平均値の定理を適用して$x_0$と$x_0 + \Delta x$の間の中間点$\xi$をとり（$\Delta x = 0$のときは端点$\xi := x_0$とする）、同様に$\Delta y \ne 0$のときは$y$方向に平均値の定理を適用して$y_0$と$y_0 + \Delta y$の間の中間点$\eta$をとる（$\Delta y = 0$のときは端点$\eta := y_0$とする）。するといずれの場合も
$$
\begin{aligned}
u(x_0 + \Delta x, y_0 + \Delta y) - u(x_0, y_0)
&= \bigl(u(x_0 + \Delta x, y_0 + \Delta y) - u(x_0, y_0 + \Delta y)\bigr) \\
&\qquad + \bigl(u(x_0, y_0 + \Delta y) - u(x_0, y_0)\bigr) \\
&= \frac{\partial u}{\partial x}(\xi, y_0 + \Delta y)\Delta x + \frac{\partial u}{\partial y}(x_0, \eta)\Delta y
\end{aligned}
$$
が成り立つ。ここで$a := \frac{\partial u}{\partial x}(x_0, y_0)$、$c := \frac{\partial u}{\partial y}(x_0, y_0)$とおき、$\lvert \Delta x\rvert \le \lvert h\rvert$、$\lvert \Delta y\rvert \le \lvert h\rvert$を用いると、
$$
\begin{aligned}
&\left\lvert u(x_0 + \Delta x, y_0 + \Delta y) - u(x_0, y_0) - (a\Delta x + c\Delta y)\right\rvert \\
&\qquad \le \left(\left\lvert \frac{\partial u}{\partial x}(\xi, y_0 + \Delta y) - a\right\rvert + \left\lvert \frac{\partial u}{\partial y}(x_0, \eta) - c\right\rvert\right)\lvert h\rvert
\end{aligned}
$$
となる。偏導関数の$(x_0, y_0)$での連続性により括弧内は$h \to 0$で$0$へ収束するから、$u$は$(x_0, y_0)$で全微分可能である。$v$も全く同様に全微分可能となり、(1)より$f$は$z_0$で複素微分可能である。$\blacksquare$

コーシー＝リーマンの方程式の威力をさっそく味わうため、領域上で正則な関数について「導関数が消えていること」「実部・虚部・絶対値が一定であること」から関数自体が定数に潰れることを示しておこう。

<a id="prop-6-1"></a>
> **命題 6.1（導関数が零の正則関数と定数判定）**
> 領域$\Omega \subset \mathbb{C}$上で正則な関数$f = u + iv$を考える。
>
> 1. $\Omega$上のすべての点$z$で$f'(z) = 0$であるならば、$f$は$\Omega$上で定数関数である。
> 2. $u$、$v$、または絶対値$\lvert f\rvert$のいずれかが$\Omega$上で定数であるならば、$f$は$\Omega$上で定数関数である。

**証明.** **(1)** <!--ref:complex-powers#thm-6-1|定理 {n}.1-->[定理 6.1](#thm-6-1)<!--/ref--> (1)より、$\Omega$上のすべての点$(x, y)$において$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial x} = \frac{\partial u}{\partial y} = \frac{\partial v}{\partial y} = 0$が成り立つ。したがって$\Omega$に含まれる任意の水平線分上では$y$を固定した$x$の1変数関数として$u, v$の導関数が恒等的に$0$であり、任意の垂直線分上でも$x$を固定した$y$の1変数関数として$u, v$の導関数が恒等的に$0$である。平均値の定理により、$u, v$は水平線分上でも垂直線分上でも定数である。ここで1点$a \in \Omega$を固定し、任意の$b \in \Omega$をとると、<!--ref:complex-powers#lem-6-1|補題 {n}.1-->[補題 6.1](#lem-6-1)<!--/ref-->によって$a$と$b$を結ぶ水平・垂直線分のみからなる$\Omega$内の折れ線が存在する。折れ線の各線分上で$f = u + iv$の値は変わらないため$f(b) = f(a)$となり、$f$は$\Omega$上で定数である。

**(2)** まず$u$が定数$C$ならば$\frac{\partial u}{\partial x} = \frac{\partial u}{\partial y} = 0$であるから、コーシー＝リーマンの方程式により$\frac{\partial v}{\partial y} = \frac{\partial v}{\partial x} = 0$、よって$f'(z) = \frac{\partial u}{\partial x} + i\frac{\partial v}{\partial x} = 0$となる。(1)から$f$は定数である。$v$が定数の場合も全く同様である。

次に$\lvert f(z)\rvert = R$が$\Omega$上で定数であるとする。$R = 0$なら$f \equiv 0$なので明らかである。$R > 0$のときは$u^2 + v^2 = R^2$の両辺を$x$および$y$で偏微分すると（$u, v$は全微分可能ゆえ偏微分可能である）、
$$
\begin{aligned}
2u\frac{\partial u}{\partial x} + 2v\frac{\partial v}{\partial x} &= 0, \\
2u\frac{\partial u}{\partial y} + 2v\frac{\partial v}{\partial y} &= 0
\end{aligned}
$$
を得る。コーシー＝リーマンの方程式$\frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x}$、$\frac{\partial v}{\partial y} = \frac{\partial u}{\partial x}$を第2式に代入して整理すると、$\Omega$の各点で次の連立1次方程式が成り立つ：
$$
\begin{aligned}
u\frac{\partial u}{\partial x} + v\frac{\partial v}{\partial x} &= 0, \\
-v\frac{\partial u}{\partial x} + u\frac{\partial v}{\partial x} &= 0.
\end{aligned}
$$
この係数行列の行列式は$u^2 + v^2 = R^2 > 0$であるため、唯一の解$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial x} = 0$を得る。したがって$\Omega$上で$f'(z) = \frac{\partial u}{\partial x} + i\frac{\partial v}{\partial x} = 0$となり、(1)によって$f$は定数関数である。$\blacksquare$

---

<a id="sec-6-3"></a>
## §6.3 べき級数の正則性と複素指数関数——オイラーの公式を厳密に築く

::: prereq
### 定義 2.4（漸近記号・上極限と下極限） | <!--ref:arithmetic-abel#def-2-4|第{n}章 §{n}.3 定義 {n}.4-->[第2章 §2.3 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->
実数列の上極限$\limsup_{n\to\infty}$の考え方。

### 定理 4.1（一様収束とワイエルシュトラスのM判定法） | <!--ref:zeta-euler#thm-4-1|第{n}章 §{n}.1 定理 {n}.1-->[第4章 §4.1 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref-->
M判定法による絶対一様収束および一様収束による連続性の保存（これらは複素平面の部分集合にも同様に成立する；項別積分は有界閉区間上の結果）。

### 定義 6.2（複素微分可能性と正則関数） | <!--ref:complex-powers#def-6-2|第{n}章 §{n}.1 定義 {n}.2-->[第6章 §6.1 定義 6.2](#def-6-2)<!--/ref-->
複素微分可能性、開集合上の正則関数、整関数、および積・合成関数の微分法則。

### 定理 6.1（コーシー＝リーマンの方程式） | <!--ref:complex-powers#thm-6-1|第{n}章 §{n}.2 定理 {n}.1-->[第6章 §6.2 定理 6.1](#thm-6-1)<!--/ref-->
複素微分可能性と実部・虚部の全微分可能性およびコーシー＝リーマンの方程式との同値性。

### 命題 6.1（導関数が零の正則関数と定数判定） | <!--ref:complex-powers#prop-6-1|第{n}章 §{n}.2 命題 {n}.1-->[第6章 §6.2 命題 6.1](#prop-6-1)<!--/ref-->
領域上の正則関数について、$f' \equiv 0$ならば定数関数になること。
:::

実数$s > 1$のディリクレ級数の各項$n^{-s}$を複素数$s \in \mathbb{C}$へ拡張するには、正の底$a > 0$に限れば実自然対数$\log a$を用いて$a^s := e^{s\log a}$と定められるため、まずはその土台となる**複素指数関数$e^z$**を厳密に定義する必要がある（一般の複素底のべきや複素対数の枝は次節<!--ref:complex-powers#sec-6-4|§{n}.4-->[§6.4](#sec-6-4)<!--/ref-->で扱う）。その最も確実な出発点が、複素数係数の**べき級数**（power series）である。

複素平面上の空でない部分集合$E \subset \mathbb{C}$における関数級数$\sum_{n=0}^\infty u_n(z)$に対しても、ワイエルシュトラスのM判定法（<!--ref:zeta-euler#thm-4-1|第{n}章 定理 {n}.1-->[第4章 定理 4.1](./ch04-zeta-and-euler-product.md#thm-4-1)<!--/ref--> (1)）は絶対値と三角不等式のみに基づくため、任意の距離空間・複素平面の部分集合$E$上で全く同じ形で成り立つ。すなわち$\sup_{z \in E}\lvert u_n(z)\rvert \le M_n$かつ$\sum_{n=0}^\infty M_n < \infty$ならば級数は$E$上で絶対かつ一様に収束する。また同定理(2)の帰結のうち、**連続性の保存**（各項$u_n$が$E$上で連続ならば極限関数も$E$上で連続であること）も距離構造だけで同様に成立する一方、**項別積分**は実数の有界閉区間$[a, b]$（あるいは<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->の線積分）など積分が定義された場面に限って適用される。

もっとも、同じべき級数でも係数$c_n$の増え方次第で収束する範囲は大きく変わる。たとえば$\sum_{n=0}^\infty n!\,z^n$は$z \ne 0$ならば$n!\lvert z\rvert^n \to \infty$ゆえ$z = 0$の一点でしか収束せず、等比級数$\sum_{n=0}^\infty z^n$は$\lvert z\rvert < 1$の開円板でのみ収束して$\lvert z\rvert \ge 1$では発散する一方、$\sum_{n=0}^\infty \frac{z^n}{n!}$は任意の$z \in \mathbb{C}$に対して$\lvert z\rvert^n / n!$が急速に縮むため全平面で収束する。一般にべき級数には収束と発散を分ける半径$R \in [0, +\infty]$が定まり、$R > 0$なら開円板$\lvert z - z_0\rvert < R$（$R = +\infty$のときは全平面$\mathbb{C}$）の内部で絶対収束し、$R < +\infty$なら外側$\lvert z - z_0\rvert > R$で発散する（$R = 0$のときは中心$z = z_0$のみで収束する）。ただし$0 < R < +\infty$の境界円周$\lvert z - z_0\rvert = R$上の収束・発散は別問題であり、たとえば同じ$R = 1$でも$z = 1$において$\sum_{n=1}^\infty \frac{z^n}{n^2}$は収束し$\sum_{n=0}^\infty z^n$は発散する。この半径$R$を係数から直接読み取る公式が、次のコーシー＝アダマールの公式である。

<a id="thm-6-2"></a>
> **定理 6.2（べき級数の収束半径とコーシー＝アダマールの公式）**
> 複素数列$\{c_n\}_{n=0}^\infty \subset \mathbb{C}$と中心$z_0 \in \mathbb{C}$に対して、べき級数$\sum_{n=0}^\infty c_n(z - z_0)^n$を考える（$z = z_0$における定数項は$c_0(z - z_0)^0 := c_0$と規約する）。$n \ge 1$に対する非負数列$\{\lvert c_n\rvert^{1/n}\}_{n=1}^\infty$の上極限
>
> $$
> \alpha := \limsup_{n \to \infty} \lvert c_n\rvert^{1/n} \in [0, +\infty]
> $$
>
> を用いて、**収束半径**（radius of convergence）$R \in [0, +\infty]$を
>
> $$
> R := \begin{cases} +\infty & (\alpha = 0), \\ \dfrac{1}{\alpha} & (0 < \alpha < +\infty), \\ 0 & (\alpha = +\infty) \end{cases}
> $$
>
> と定める（**コーシー＝アダマールの公式**、Cauchy–Hadamard formula）。また$R = +\infty$のときは$D(z_0, +\infty) := \mathbb{C}$と表す。このとき次が成り立つ：
>
> 1. $R > 0$のとき、$\lvert z - z_0\rvert < R$を満たすすべての点$z \in D(z_0, R)$（$R = +\infty$ならば全平面$\mathbb{C}$）において、級数$\sum_{n=0}^\infty c_n(z - z_0)^n$は絶対収束する。さらに任意の$0 < r < R$に対して、閉円板$\overline{D(z_0, r)}$上で級数は絶対かつ一様に収束し、その和関数は$D(z_0, R)$上で連続である。なお$R = 0$の場合でも中心$z = z_0$では値$c_0$に収束する。
> 2. $R < +\infty$のとき、$\lvert z - z_0\rvert > R$を満たすすべての点$z$において、級数$\sum_{n=0}^\infty c_n(z - z_0)^n$は発散する（有限の正の収束半径$0 < R < +\infty$に対する境界円周$\lvert z - z_0\rvert = R$上の収束・発散は級数ごとに異なり、一般には別途判定する必要がある）。

**証明.** まず$w := z - z_0$とおけば$z_0 = 0$の場合に帰着する。

**(1)** $R = 0$のときは$z = z_0$（すなわち$w = 0$）で定数項$c_0$のみが残るため明らかに収束する。以下$R > 0$とし、任意の$r \in (0, R)$をとる。定義により$\alpha < \frac{1}{r}$であるから、ある$\rho \in (\alpha, \frac{1}{r})$を選べる（$\alpha = 0$なら$\rho := \frac{1}{2r}$とする）。上極限の性質より、ある番号$N \in \mathbb{N}$が存在して、すべての$n \ge N$で$\lvert c_n\rvert^{1/n} \le \rho$、すなわち$\lvert c_n\rvert \le \rho^n$が成り立つ。したがって$z \in \overline{D(0, r)}$（すなわち$\lvert z\rvert \le r$）と$n \ge N$に対して、
$$
\lvert c_n z^n\rvert \le (\rho r)^n =: M_n
$$
が成り立つ。ここで$0 \le \rho r < 1$ゆえ等比級数$\sum_{n=N}^\infty (\rho r)^n$は収束し、M判定法によって$\sum_{n=0}^\infty c_n z^n$は$\overline{D(0, r)}$上で絶対かつ一様に収束する。また各項$c_n z^n$は連続なので、和関数は$\overline{D(0, r)}$上で連続であり、$0 < r < R$の任意性から開円板$D(0, R)$全体で連続かつ各点絶対収束する。

**(2)** $R < +\infty$かつ$\lvert z\rvert > R$とする。すると$\frac{1}{\lvert z\rvert} < \frac{1}{R} = \alpha$（$R = 0$の場合は$\frac{1}{\lvert z\rvert} < +\infty = \alpha$）である。したがって上極限$\alpha = \limsup_{n\to\infty}\lvert c_n\rvert^{1/n}$の性質により、無限に多くの$n \ge 1$に対して$\lvert c_n\rvert^{1/n} > \frac{1}{\lvert z\rvert}$、すなわち$\lvert c_n z^n\rvert > 1$が成り立つ。一般項$c_n z^n$が$n \to \infty$で$0$に収束しないため、級数$\sum_{n=0}^\infty c_n z^n$は発散する。$\blacksquare$

続いて、べき級数の和が収束円板内で自動的に正則になり、しかも何度でも項別微分できることを示そう。ここでも線積分はまだ使わず、初等的な代数恒等式だけで完全に証明できる。

<a id="thm-6-3"></a>
> **定理 6.3（べき級数の正則性と項別微分）**
> べき級数$f(z) = \sum_{n=0}^\infty c_n(z - z_0)^n$の収束半径を$R > 0$とする。
>
> 1. 項別微分して得られるべき級数$g(z) := \sum_{n=1}^\infty n c_n (z - z_0)^{n-1}$の収束半径もまた$R$に等しい。
> 2. $f$は開円板$D(z_0, R)$上で正則であり、すべての$z \in D(z_0, R)$で$f'(z) = g(z) = \sum_{n=1}^\infty n c_n(z - z_0)^{n-1}$が成り立つ。
> 3. 帰納的に$f$は$D(z_0, R)$上で無限回複素微分可能であり、各$k \in \mathbb{Z}_{\ge 0}$に対して$f^{(k)}(z)$は正則で、とくに中心$z_0$において係数公式
>
>    $$
>    c_k = \frac{f^{(k)}(z_0)}{k!} \qquad (k = 0, 1, 2, \dots)
>    $$
>
>    が成り立つ。

**証明.** 平行移動して$z_0 = 0$としてよい。

**(1)** 導級数$g(z) = \sum_{n=1}^\infty n c_n z^{n-1}$の収束半径を$R' \in [0, +\infty]$とおき、$R' \ge R$と$R' \le R$を直接比較で示す。

まず任意の$r$（$0 < r < R$）をとり、$r < \rho < R$を満たす実数$\rho$を選ぶ（$R = +\infty$のときは$\rho := r + 1$とすればよい）。$q := \frac{r}{\rho} \in (0, 1)$および$q_1 := \frac{1 + q}{2} \in (q, 1)$とおき、正の数列$a_n := n q^{n-1}\ (n \ge 1)$を考える。隣り合う項の比は
$$
\frac{a_{n+1}}{a_n} = \left(1 + \frac{1}{n}\right)q
$$
であるから、$N \in \mathbb{N}$を$N \ge \frac{2q}{1 - q}$となるように選べば、すべての$n \ge N$に対して$\left(1 + \frac{1}{n}\right)q \le q + \frac{1 - q}{2} = q_1 < 1$が成り立つ。帰納的に$n \ge N$では$a_n \le a_N q_1^{n-N} \le a_N$となるため、$M := \max\{a_1, a_2, \dots, a_N\} < \infty$とおけば、すべての$n \ge 1$で$n(r/\rho)^{n-1} \le M$が成り立つ。したがって
$$
\begin{aligned}
n\lvert c_n\rvert r^{n-1}
&= \frac{1}{\rho}\cdot n\left(\frac{r}{\rho}\right)^{n-1}\lvert c_n\rvert \rho^n \\
&\le \frac{M}{\rho}\lvert c_n\rvert \rho^n \qquad (n \ge 1)
\end{aligned}
$$
を得る。$0 < \rho < R$より<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (1)から$\sum_{n=1}^\infty \lvert c_n\rvert \rho^n < \infty$であるから、比較判定法によって$\sum_{n=1}^\infty n\lvert c_n\rvert r^{n-1} < \infty$となり、$g(z)$は$z = r$で絶対収束する。<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (2)より$R' \ge r$でなければならず、$0 < r < R$の任意性から$R' \ge R$が従う（$R = +\infty$のときも任意の$r > 0$で$R' \ge r$ゆえ$R' = +\infty$である）。

逆に、任意の$r$（$0 < r < R'$）をとると、<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (1)より導級数$g(z)$は$z = r$で絶対収束し、$\sum_{n=1}^\infty n\lvert c_n\rvert r^{n-1} < \infty$が成り立つ。すべての$n \ge 1$について
$$
\lvert c_n\rvert r^n \le r \cdot n\lvert c_n\rvert r^{n-1}
$$
が成り立つから、$\sum_{n=1}^\infty \lvert c_n\rvert r^n \le r\sum_{n=1}^\infty n\lvert c_n\rvert r^{n-1} < \infty$となり、元のべき級数$f(z)$も$z = r$で絶対収束する。再び<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref--> (2)より$R \ge r$であり、$0 < r < R'$の任意性から$R \ge R'$が従う（$R' = +\infty$のときも$R = +\infty$となる）。以上により、$R = +\infty$の場合も含めて$g(z)$の収束半径も$R$に等しい<!--mn:mn-6-5-->。

::: margin mn-6-5 | 証明方針の補足 | $R = +\infty$の場合も含めて$g(z)$の収束半径も$R$に等しい
項別微分で現れる因子$n$は線形に増大するだけですが、$0 < r < \rho < R$となる半径をとると生じる幾何的減衰$\left(\frac{r}{\rho}\right)^{n-1}$の方がはるかに速く、積$n\left(\frac{r}{\rho}\right)^{n-1}$はすべての$n \ge 1$で有界に抑えられます。

この競争で幾何的減衰が勝つため収束円板の内側での絶対収束は保たれ、<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref-->の「$r < R$で絶対収束・$r > R$で発散」という特徴づけとの直接比較により、$R = +\infty$の場合も含めて$R' = R$が従います。
:::

**(2)** ここでの難所は、有限和と違って「各項の微分$\frac{d}{dz}(c_n z^n) = n c_n z^{n-1}$が極限と交換できること」を一挙に示す点にある。そのために差商と候補$g(a)$の差から因子$(b - a)$を括り出し、残りの係数を収束級数で一括して抑えよう。任意の点$a \in D(0, R)$を固定し、$\lvert a\rvert < r < R$となる半径$r$を選ぶ。$b \in D(0, r) \setminus \{a\}$をとると、$f(a), f(b), g(a)$はいずれも収束級数であり、定数項（$n = 0$）は差$f(b) - f(a)$で打ち消し合い、1次の項（$n = 1$）の差商$c_1\frac{b - a}{b - a} = c_1$は$g(a) = c_1 + \sum_{n=2}^\infty n c_n a^{n-1}$の先頭項$c_1$と打ち消し合う。したがって$n = 0, 1$の項を先に除くと
$$
\frac{f(b) - f(a)}{b - a} - g(a) = \sum_{n=2}^\infty c_n\left(\frac{b^n - a^n}{b - a} - n a^{n-1}\right)
$$
が成り立つ（以下はすべて$n \ge 2$のみを扱うため、$a = 0$でも$a^{n-1}$に負べきは現れない）。各$n \ge 2$に対して次の代数恒等式が成り立つ：
$$
\begin{aligned}
\frac{b^n - a^n}{b - a} - n a^{n-1}
&= \sum_{j=0}^{n-1} b^j a^{n-1-j} - \sum_{j=0}^{n-1} a^{n-1} \\
&= \sum_{j=1}^{n-1} a^{n-1-j}(b^j - a^j) \\
&= (b - a)\sum_{j=1}^{n-1} a^{n-1-j}\sum_{l=0}^{j-1} b^l a^{j-1-l}.
\end{aligned}
$$
ここで$\lvert a\rvert \le r$かつ$\lvert b\rvert \le r$であるから、内側の和の各項は$\lvert a^{n-1-j} b^l a^{j-1-l}\rvert \le r^{n-2}$で抑えられ、項の総数は$\sum_{j=1}^{n-1} j = \frac{n(n-1)}{2}$である。よって
$$
\left\lvert \frac{b^n - a^n}{b - a} - n a^{n-1}\right\rvert \le \frac{n(n-1)}{2} r^{n-2} \lvert b - a\rvert \qquad (n \ge 2)
$$
が成り立つ。したがって
$$
\begin{aligned}
\left\lvert \frac{f(b) - f(a)}{b - a} - g(a)\right\rvert
&= \left\lvert \sum_{n=2}^\infty c_n\left(\frac{b^n - a^n}{b - a} - n a^{n-1}\right)\right\rvert \\
&\le \lvert b - a\rvert \sum_{n=2}^\infty \frac{n(n-1)}{2}\lvert c_n\rvert r^{n-2}
\end{aligned}
$$
を得る。(1)を2回適用すれば$\sum_{n=2}^\infty n(n-1)c_n z^{n-2}$の収束半径も$R > r$であるから、右辺の級数$S := \sum_{n=2}^\infty \frac{n(n-1)}{2}\lvert c_n\rvert r^{n-2}$は有限値に収束する。ゆえに$b \to a$のとき右辺は$S\lvert b - a\rvert \to 0$となり、$f'(a) = g(a)$が証明された。

**(3)** (1)と(2)を$f', f'', \dots$に繰り返し適用すれば、$f$は$D(0, R)$上で何回でも複素微分可能であり、
$$
f^{(k)}(z) = \sum_{n=k}^\infty n(n-1)\cdots(n-k+1) c_n z^{n-k} \qquad (z \in D(0, R))
$$
が成り立つ。$z = 0$を代入すると$n = k$の項だけが残り、$f^{(k)}(0) = k!\, c_k$、すなわち$c_k = \frac{f^{(k)}(0)}{k!}$を得る。$\blacksquare$

<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](#thm-6-3)<!--/ref-->を手に入れた今、複素指数関数と複素三角関数をべき級数によって定義し、その基本性質を一挙に確立することができる。

<a id="def-6-3"></a>
> **定義 6.3（複素指数関数と複素三角関数）**
> すべての複素数$z \in \mathbb{C}$に対して収束半径が$+\infty$であるべき級数として、**複素指数関数**（complex exponential function）、**複素余弦関数**（complex cosine）、**複素正弦関数**（complex sine）をそれぞれ次のように定める：
>
> $$
> \begin{aligned}
> \exp(z) &:= \sum_{n=0}^\infty \frac{z^n}{n!}, \\
> \cos z &:= \sum_{n=0}^\infty \frac{(-1)^n}{(2n)!}z^{2n}, \\
> \sin z &:= \sum_{n=0}^\infty \frac{(-1)^n}{(2n + 1)!}z^{2n+1}.
> \end{aligned}
> $$
>
> （$e^z := \exp(z)$とも書く。実数$x \in \mathbb{R}$に対しては微積分学で学んだ通常の実関数$e^x, \cos x, \sin x$のテイラー展開に一致する。）

これらのべき級数が実際に収束半径$+\infty$を持つことは、次のように初等的に確かめられる。任意の自然数$K \in \mathbb{N}$と$n \ge K$に対して$n! \ge K!\,K^{n-K} \ge K^{n-K}$ゆえ$\left(\frac{1}{n!}\right)^{1/n} \le K^{K/n - 1} \xrightarrow{n \to \infty} \frac{1}{K}$が成り立つ。したがって$\limsup_{n\to\infty}\left(\frac{1}{n!}\right)^{1/n} \le \frac{1}{K}$であり、$K \to \infty$とすれば上極限が$0$となり、<!--ref:complex-powers#thm-6-2|定理 {n}.2-->[定理 6.2](#thm-6-2)<!--/ref-->より収束半径$R = +\infty$を得る（$\cos z, \sin z$も各係数の絶対値が$\frac{1}{n!}$以下なので同様である）。よって<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](#thm-6-3)<!--/ref-->により$\exp(z), \cos z, \sin z$はいずれも**整関数**であり、項別微分によって
$$
\begin{aligned}
\frac{d}{dz}\exp(z) &= \exp(z), \\
\frac{d}{dz}\cos z &= -\sin z, \qquad \frac{d}{dz}\sin z = \cos z
\end{aligned}
$$
を満たす。ここから<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](#prop-6-1)<!--/ref-->を使うと、複素指数関数の最も重要な性質である加法定理と無零点性が驚くほど鮮やかに証明できる。

<a id="prop-6-2"></a>
> **命題 6.2（複素指数関数の基本性質とオイラーの公式）**
> すべての複素数$z, w \in \mathbb{C}$および$x, y \in \mathbb{R}$に対して、次が成り立つ：
>
> 1. **指数法則と無零点性**：$\exp(z + w) = \exp(z)\exp(w)$、$\exp(0) = 1$、$\exp(-z) = \frac{1}{\exp(z)}$、および$\exp(z) \ne 0$。
> 2. **オイラーの公式**（Euler's formula）：$\exp(iz) = \cos z + i\sin z$、および$\cos z = \frac{e^{iz} + e^{-iz}}{2}$、$\sin z = \frac{e^{iz} - e^{-iz}}{2i}$。とくに$z = x + iy$に対して
>
>    $$
>    \begin{aligned}
>    e^{x + iy} &= e^x(\cos y + i\sin y), \\
>    \lvert e^{x+iy}\rvert &= e^x.
>    \end{aligned}
>    $$
>
> 3. **周期性**：$\exp(z) = 1 \iff z = 2\pi i k\ (k \in \mathbb{Z})$。したがって$\exp(z) = \exp(w) \iff z - w \in 2\pi i\mathbb{Z}$。

**証明.** **(1)** 任意の複素定数$c \in \mathbb{C}$を固定し、整関数$h(z) := \exp(z)\exp(c - z)$を考える。積の微分法則と連鎖律から
$$
h'(z) = \exp(z)\exp(c - z) + \exp(z)\bigl(-\exp(c - z)\bigr) = 0 \qquad (\forall z \in \mathbb{C})
$$
となる。$\mathbb{C}$は領域であるから<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](#prop-6-1)<!--/ref--> (1)により$h$は定数関数であり、$h(z) = h(0) = \exp(0)\exp(c) = \exp(c)$がすべての$z \in \mathbb{C}$で成り立つ。ここで$c = z + w$とおけば$\exp(z)\exp(w) = \exp(z + w)$が得られ、$w = -z$とおけば$\exp(z)\exp(-z) = \exp(0) = 1$となるため$\exp(z) \ne 0$かつ$\exp(-z) = 1/\exp(z)$が従う。

**(2)** $\exp(iz)$のべき級数は$\mathbb{C}$全域で絶対収束するので、偶数番目の項と奇数番目の項に分けることができる。$i^{2n} = (-1)^n$、$i^{2n+1} = i(-1)^n$であるから、
$$
\begin{aligned}
\exp(iz)
&= \sum_{n=0}^\infty \frac{(-1)^n}{(2n)!}z^{2n} + i\sum_{n=0}^\infty \frac{(-1)^n}{(2n+1)!}z^{2n+1} \\
&= \cos z + i\sin z
\end{aligned}
$$
がすべての$z \in \mathbb{C}$で成り立つ。$z$を$-z$に置き換えて$\cos(-z) = \cos z$、$\sin(-z) = -\sin z$を用いれば$\exp(-iz) = \cos z - i\sin z$となり、辺々を足し引きして$\cos z = \frac{e^{iz} + e^{-iz}}{2}$、$\sin z = \frac{e^{iz} - e^{-iz}}{2i}$を得る。また$z = x + iy\ (x, y \in \mathbb{R})$では(1)より$e^{x+iy} = e^x e^{iy} = e^x(\cos y + i\sin y)$であり、$e^x > 0$と$\cos^2 y + \sin^2 y = 1$から$\lvert e^{x+iy}\rvert = e^x$である。

**(3)** $\exp(x + iy) = 1$ならば$\lvert e^{x+iy}\rvert = e^x = 1$より$x = 0$である。さらに$e^{iy} = \cos y + i\sin y = 1$より$\cos y = 1$かつ$\sin y = 0$、すなわち実数の三角関数の周期性から$y = 2\pi k\ (k \in \mathbb{Z})$、ゆえに$z = 2\pi i k$を得る。逆も明らかである。最後の主張は$\exp(z) = \exp(w) \iff \exp(z - w) = 1$から直ちに従う。$\blacksquare$

---

<a id="sec-6-4"></a>
## §6.4 複素対数の枝と複素べき$n^{-s}$——虚数が「波」を生む瞬間

::: prereq
### 定理 6.3（べき級数の正則性と項別微分） | <!--ref:complex-powers#thm-6-3|第{n}章 §{n}.3 定理 {n}.3-->[第6章 §6.3 定理 6.3](#thm-6-3)<!--/ref-->
べき級数の収束円板内での正則性と項別微分。

### 命題 6.2（複素指数関数の基本性質とオイラーの公式） | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](#prop-6-2)<!--/ref-->
$\exp(z)$の指数法則、無零点性、オイラーの公式、および周期性$2\pi i\mathbb{Z}$。
:::

ディリクレ級数の各項$n^{-s}$を定めるだけなら、底$n$は正の自然数なので実対数$\log n$を用いた$\exp(-s\log n)$だけで足りる。それでもここで複素指数関数$w = e^z$の逆にあたる一般の**複素対数**を扱うのは、後の章で複素平面上の積分路に沿って複素底のべきを動かしたり、零点の周りで関数の偏角の変化を追ったりする必要が生じるからである。ところが複素平面では、実数にはなかった現象が現れる。実数では$e^x = y\ (y > 0)$の解$x = \log y$はただ1つだったが、複素平面では<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](#prop-6-2)<!--/ref--> (3)のとおり$e^{w + 2\pi i k} = e^w$であるため、$e^w = z\ (z \ne 0)$を満たす$w$は$2\pi i$の整数倍だけずれて無限個存在する。そこで、開集合上で連続（実は自動的に正則）になるようにその中から1つの値を一貫して選び取ったものを、複素対数の**枝**（branch）と呼ぶ。

<a id="def-6-4"></a>
> **定義 6.4（複素対数の枝と主値）**
> 1. 領域$U \subset \mathbb{C} \setminus \{0\}$上の連続関数$g\colon U \to \mathbb{C}$が、すべての$z \in U$に対して
>
>    $$
>    \exp\bigl(g(z)\bigr) = z
>    $$
>
>    を満たすとき、$g$を$U$上の**複素対数の枝**（branch of the complex logarithm）という。
> 2. 負の実軸と原点を除いた開集合$U_0 := \mathbb{C} \setminus (-\infty, 0]$を**スリット平面**（slit plane）という。任意の$z \in U_0$は極座標表示$z = \lvert z\rvert e^{i\theta}$において$\theta \in (-\pi, \pi)$をただ1つ持つ（これを$z$の**偏角の主値**といい、$\operatorname{Arg} z$と書く）。このとき
>
>    $$
>    \operatorname{Log} z := \log\lvert z\rvert + i\operatorname{Arg} z \qquad (z \in \mathbb{C} \setminus (-\infty, 0])
>    $$
>
>    と定め、これを複素対数の**主値**（principal branch of the logarithm）という（ただし$\log\lvert z\rvert$は正の実数$\lvert z\rvert > 0$に対する実自然対数である）。

ここで正の実数$a > 0$の実対数$\log a \in \mathbb{R}$との決定的違いを、負の実軸の周りで確かめておこう。実軸の正の部分では$\operatorname{Arg} a = 0$ゆえ$\operatorname{Log} a = \log a$だが、負の実数$-r\ (r > 0)$へ上側（虚部$> 0$）から近づく点$-r + i\varepsilon\ (\varepsilon > 0)$では$\operatorname{Arg}(-r + i\varepsilon) \to +\pi$となるため極限が$\log r + i\pi$であるのに対し、下側（虚部$< 0$）から$-r - i\varepsilon$で近づく極限は$\log r - i\pi$となり、負の実軸を挟んで値が$2\pi i$だけ跳ぶ。たとえば<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->で$\zeta(s)$を全平面へ延長する際には、正の実軸を切り開いた領域で$\operatorname{Log}(-z)$を使うことで、$z$の正の実軸$r > 0$の上岸$r + i\varepsilon$と下岸$r - i\varepsilon$が$-z$の負の実軸の下側$-r - i\varepsilon$と上側$-r + i\varepsilon$に映り、偏角の境界値が$-\pi$と$+\pi$に分かれることが必要になる（詳しい導出は同章に委ねる）。こうした観察を踏まえて、重要な疑問が3つ湧く。「そもそも$\mathbb{C} \setminus \{0\}$全体で連続な枝は作れないのか」「連続な枝はいつでも正則になるのか」「2つの枝はどこまで異なるのか」。次の定理がすべてに答える。

<a id="thm-6-4"></a>
> **定理 6.4（複素対数の枝の存在・正則性・一意性）**
> 1. 原点を除いた全平面$\mathbb{C} \setminus \{0\}$全体の上で定義された複素対数の枝は存在しない。
> 2. 領域$U \subset \mathbb{C} \setminus \{0\}$上の任意の連続な複素対数の枝$g\colon U \to \mathbb{C}$は、自動的に$U$上で正則であり、$g'(z) = \frac{1}{z}$を満たす。さらに同じ領域$U$上の2つの複素対数の枝$g_1, g_2$の差は、ある整数$k \in \mathbb{Z}$に対して定数$2\pi i k$に等しい。
> 3. スリット平面$U_0 = \mathbb{C} \setminus (-\infty, 0]$上の主値$\operatorname{Log} z$は$U_0$上の正則な複素対数の枝であり、$(\operatorname{Log} z)' = \frac{1}{z}$および$\lvert w\rvert < 1$でのべき級数展開
>
>    $$
>    \operatorname{Log}(1 + w) = \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} w^n
>    $$
>
>    を満たす。同様に、任意の角$\alpha \in \mathbb{R}$に対して半直線$L_\alpha := \{r e^{i\alpha} : r \ge 0\}$を除いた領域$\mathbb{C} \setminus L_\alpha$上にも正則な複素対数の枝が存在する<!--mn:mn-6-6-->。
>
> ::: margin mn-6-6 | 予告 | 領域$\mathbb{C} \setminus L_\alpha$上にも正則な複素対数の枝が存在する
> さらに一般に、原点$0$を含まない「穴の開いていない領域（単連結領域$U \subset \mathbb{C} \setminus \{0\}$）」に対しても常に正則な複素対数の枝が作れることは、<!--ref:cauchy-integral#cor-7-1|第{n}章 §{n}.2 系 {n}.1-->[第7章 §7.2 系 7.1](./ch07-cauchy-integral-and-analyticity.md#cor-7-1)<!--/ref-->で完全に証明します。
> :::

**証明.** **(2)** 先に一般性質(2)を示す。$g$は$U$上で連続かつ$\exp(g(z)) = z$を満たす。任意の$z_0 \in U$を固定し、$z \in U \setminus \{z_0\}$をとって$k := g(z) - g(z_0)$とおくと、$g$の連続性より$z \to z_0$で$k \to 0$である。またもし$k = 0$なら$\exp(g(z)) = \exp(g(z_0))$より$z = z_0$となって反するため、$z \ne z_0$では常に$k \ne 0$である。さらに
$$
\begin{aligned}
\frac{z - z_0}{g(z) - g(z_0)}
&= \frac{\exp\bigl(g(z_0) + k\bigr) - \exp\bigl(g(z_0)\bigr)}{k} \\
&\xrightarrow{z \to z_0} \exp'\bigl(g(z_0)\bigr) = \exp\bigl(g(z_0)\bigr) = z_0 \ne 0
\end{aligned}
$$
が成り立つ（$\exp$の微分可能性と$k \to 0$の合成）。両辺の逆数をとれば$\lim_{z \to z_0}\frac{g(z) - g(z_0)}{z - z_0} = \frac{1}{z_0}$が存在する。よって$g$は$U$上で正則で$g'(z) = \frac{1}{z}$である。

また2つの枝$g_1, g_2$について、$\exp(g_1(z)) = z = \exp(g_2(z))$ゆえ<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](#prop-6-2)<!--/ref--> (3)から、各$z \in U$に対してある整数$k(z) \in \mathbb{Z}$が存在し$\frac{g_1(z) - g_2(z)}{2\pi i} = k(z)$となる。あるいは正則性から$(g_1 - g_2)'(z) = \frac{1}{z} - \frac{1}{z} = 0$であるから、<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](#prop-6-1)<!--/ref--> (1)により$g_1 - g_2$は領域$U$上で定数であり、その定数は$2\pi i k\ (k \in \mathbb{Z})$の形をとる。

**(3)** $z = x + iy \in U_0 = \mathbb{C} \setminus (-\infty, 0]$とおくと、$r := \lvert z\rvert = \sqrt{x^2 + y^2} > 0$かつ$z \notin (-\infty, 0]$ゆえ$r + x > 0$である（$x \le 0$でも$y \ne 0$なので$\sqrt{x^2+y^2} > \lvert x\rvert = -x$）。ここで半角の正接公式$\tan\frac{\theta}{2} = \frac{\sin\theta}{1 + \cos\theta}\ (\theta \in (-\pi, \pi))$を用いると、$\cos\theta = \frac{x}{r}$、$\sin\theta = \frac{y}{r}$に対して
$$
\operatorname{Arg}(x + iy) = 2\arctan\left(\frac{y}{\sqrt{x^2 + y^2} + x}\right) \in (-\pi, \pi)
$$
と明示的に表される。右辺は$\sqrt{x^2 + y^2} + x > 0$上での初等関数の合成ゆえ$U_0$上で連続であり、$\log\lvert z\rvert = \frac{1}{2}\log(x^2 + y^2)$も連続であるから、$\operatorname{Log} z$は$U_0$上で連続である。さらに$\exp(\operatorname{Log} z) = \lvert z\rvert(\cos\operatorname{Arg} z + i\sin\operatorname{Arg} z) = z$が成り立つため、$\operatorname{Log} z$は$U_0$上の複素対数の枝であり、(2)により正則で$(\operatorname{Log} z)' = \frac{1}{z}$を満たす。

べき級数展開については、開円板$D(0, 1)$上で$L(w) := \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}w^n$を考える。収束半径は、$\frac{\log n}{n} \to 0$より$n^{1/n} = \exp\bigl(\frac{\log n}{n}\bigr) \to 1$（ゆえに$\limsup_{n\to\infty} n^{-1/n} = \lim_{n\to\infty} n^{-1/n} = 1$）であるから$R = 1$である。<!--ref:complex-powers#thm-6-3|定理 {n}.3-->[定理 6.3](#thm-6-3)<!--/ref-->から$L(w)$は$D(0, 1)$上で正則かつ$L'(w) = \sum_{n=1}^\infty (-1)^{n-1}w^{n-1} = \frac{1}{1+w}$となる。一方、$\lvert w\rvert < 1$のとき$\operatorname{Re}(1 + w) > 0$ゆえ$1 + w \in U_0$であり、$w \mapsto \operatorname{Log}(1 + w)$も$D(0, 1)$上で正則かつ導関数は$\frac{1}{1+w}$である。したがって$D(0, 1)$上で$\bigl(\operatorname{Log}(1+w) - L(w)\bigr)' = 0$となり、<!--ref:complex-powers#prop-6-1|命題 {n}.1-->[命題 6.1](#prop-6-1)<!--/ref--> (1)と$w = 0$での値$\operatorname{Log} 1 = 0 = L(0)$から$\operatorname{Log}(1+w) = L(w)$が従う。

一般の半直線$L_\alpha$に対しては、回転$z \mapsto e^{i(\pi - \alpha)}z$が$\mathbb{C} \setminus L_\alpha$を$U_0$へ移すことに着目して$g_\alpha(z) := \operatorname{Log}\bigl(e^{i(\pi - \alpha)}z\bigr) - i(\pi - \alpha)$とおけば、$g_\alpha$は$\mathbb{C} \setminus L_\alpha$上で連続（かつ正則）であり、$\exp(g_\alpha(z)) = e^{i(\pi - \alpha)}z \cdot e^{-i(\pi - \alpha)} = z$を満たす。

**(1)** もし$\mathbb{C} \setminus \{0\}$全体に連続な枝$g$が存在したと仮定する。$U_0 = \mathbb{C} \setminus (-\infty, 0]$は、任意の点$z \in U_0$と点$1$を結ぶ線分$\{(1 - t) + tz : t \in [0, 1]\}$がすべて$U_0$に含まれるため（$\operatorname{Im} z \ne 0$ならば$t > 0$で虚部が非零、$\operatorname{Im} z = 0$ならば$z > 0$ゆえ実部が正）、連結な領域である。任意の$\theta \in (-\pi, \pi)$について$e^{i\theta} \in U_0$ゆえ、連結な領域$U_0$上で(2)を$g$と$\operatorname{Log}$に適用すると、ある定数$k \in \mathbb{Z}$が存在して$g(e^{i\theta}) = i\theta + 2\pi i k\ (\forall \theta \in (-\pi, \pi))$となる。$g$の点$-1 \in \mathbb{C} \setminus \{0\}$における連続性から、$\theta \to \pi - 0$の極限は$i\pi + 2\pi i k$に、$\theta \to -\pi + 0$の極限は$-i\pi + 2\pi i k$に一致しなければならず、$g(-1) = i\pi + 2\pi i k = -i\pi + 2\pi i k$となって$2\pi i = 0$という矛盾が生じる。$\blacksquare$

これで、実軸から複素平面へ漕ぎ出すための核心である**複素べき**$a^s$（特に$n^{-s}$）を、一点の曖昧さもなく定義できる。

<a id="def-6-5"></a>
> **定義 6.5（複素べき$a^s$および$z^s$）**
> 1. 正の実数$a > 0$と任意の複素数$s \in \mathbb{C}$に対して、**複素べき**（complex power）を
>
>    $$
>    a^s := \exp(s \log a)
>    $$
>
>    と定義する（ただし$\log a \in \mathbb{R}$は正の実数に対する標準的な実自然対数であり、$\operatorname{Log} a = \log a$に等しい）。
> 2. より一般に、領域$U \subset \mathbb{C} \setminus \{0\}$上で複素対数の枝$g(z)$を選んだとき、$z \in U$と$s \in \mathbb{C}$に対して枝$g$に基づく複素べきを$z^s := \exp(s g(z))$と定義する（とくに断りのない限り、$z \in \mathbb{C} \setminus (-\infty, 0]$上で主値$\operatorname{Log} z$を用いた$z^s = \exp(s\operatorname{Log} z)$を**主値**という）。

<a id="prop-6-3"></a>
> **命題 6.3（正底の複素べき$a^s$とディリクレ項$n^{-s}$の性質）**
> 任意の正の実数$a, b > 0$および複素数$s, s_1, s_2 \in \mathbb{C}$（$s = \sigma + it,\ \sigma, t \in \mathbb{R}$）に対して、次が成り立つ：
>
> 1. **整関数性と導関数**：写像$s \mapsto a^s$は$\mathbb{C}$上の整関数であり、$\frac{d}{ds}(a^s) = (\log a) a^s$を満たす。
> 2. **指数法則**：$a^{s_1 + s_2} = a^{s_1}a^{s_2}$、$a^{-s} = \frac{1}{a^s}$、$(ab)^s = a^s b^s$が成り立つ。また$(a^{s_1})^{s_2}$は一般の複素数$s_1$については枝の選択に依存し得るが、実数$r \in \mathbb{R}$に対しては$a^r > 0$となるため、正底の規約（<!--ref:complex-powers#def-6-5|定義 {n}.5-->[定義 6.5](#def-6-5)<!--/ref--> (1)）のもとで$(a^r)^s = a^{rs}$が常に成り立つ。
> 3. **振幅と回転の分離**：$a^s = a^\sigma e^{it\log a} = a^\sigma\bigl(\cos(t\log a) + i\sin(t\log a)\bigr)$であり、とくに絶対値は
>
>    $$
>    \lvert a^s\rvert = a^\sigma = a^{\operatorname{Re}(s)}
>    $$
>
>    を満たす。ゆえにゼータ級数の各項は$n^{-s} = n^{-\sigma} e^{-it\log n}$、$\lvert n^{-s}\rvert = n^{-\operatorname{Re}(s)}$となる。

**証明.** **(1)** $s \mapsto s\log a$は整関数であり、$\exp$も整関数であるから、合成関数$s \mapsto \exp(s\log a)$は連鎖律により整関数で、導関数は$\exp'(s\log a) \cdot \log a = (\log a)a^s$である。

**(2)** <!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](#prop-6-2)<!--/ref--> (1)より、
$$
\begin{aligned}
a^{s_1 + s_2}
&= \exp\bigl((s_1 + s_2)\log a\bigr) = \exp(s_1\log a + s_2\log a) \\
&= \exp(s_1\log a)\exp(s_2\log a) = a^{s_1}a^{s_2}, \\
(ab)^s
&= \exp\bigl(s\log(ab)\bigr) = \exp(s\log a + s\log b) \\
&= \exp(s\log a)\exp(s\log b) = a^s b^s
\end{aligned}
$$
が成り立つ。$s_1 = s,\ s_2 = -s$とおけば$a^{-s} = \frac{1}{a^s}$である。さらに$r \in \mathbb{R}$なら$a^r = \exp(r\log a) > 0$ゆえ、正底の規約（<!--ref:complex-powers#def-6-5|定義 {n}.5-->[定義 6.5](#def-6-5)<!--/ref--> (1)）のもとで実対数$\log(a^r) = r\log a$がそのまま使え、$(a^r)^s = \exp(s\log(a^r)) = \exp(rs\log a) = a^{rs}$となる（一般の複素底$z_1, z_2$に対する主値では、$\operatorname{Log}(z_1 z_2) - \operatorname{Log} z_1 - \operatorname{Log} z_2$が$\pm 2\pi i$だけずれ得るため$(z_1 z_2)^s = z_1^s z_2^s$が破れることがある。具体例は<!--ex:complex-powers#exr-6-2|問題 {n}.2-->[問題 6.2](../exercises/ex06.md#exr-6-2)<!--/ex-->で調べる）。

**(3)** $s = \sigma + it$に対して

$$
\begin{aligned}
a^s
&= \exp(\sigma\log a + it\log a) = e^{\sigma\log a}e^{it\log a} \\
&= a^\sigma\bigl(\cos(t\log a) + i\sin(t\log a)\bigr)
\end{aligned}
$$

であり、<!--ref:complex-powers#prop-6-2|命題 {n}.2-->[命題 6.2](#prop-6-2)<!--/ref--> (2)より$\lvert a^s\rvert = e^{\sigma\log a} = a^\sigma$を得る。$a = n$、$s$を$-s = -\sigma - it$に置き換えれば$n^{-s} = n^{-\sigma}e^{-it\log n}$および$\lvert n^{-s}\rvert = n^{-\sigma}$が得られる。$\blacksquare$

ここで立ち止まって、この式$n^{-s} = n^{-\sigma}e^{-it\log n}$の仕組みを具体的な数で確かめておこう。実部$\sigma$はベクトルの長さ$n^{-\sigma}$だけを決め（$\sigma > 0$のときに限り$n$の増大とともに長さが縮む）、虚部$t$は回転角$-t\log n$を与えて指数因子$e^{-it\log n}$という長さ$1$の単位ベクトル（対数軸上の波の位相）だけを決める。たとえば$n = 2$と$n = 4$の2項をとって比べると、実軸上（$t = 0$）では$2^{-\sigma}$も$4^{-\sigma}$も正の実軸方向を向いた矢印として同じ向きに足されるだけである。ところが虚部を$t = \frac{\pi}{\log 2}$に動かして$s = \sigma + i\frac{\pi}{\log 2}$とおくと、$t\log 2 = \pi$かつ$t\log 4 = 2\pi$より

$$
\begin{aligned}
2^{-s} &= 2^{-\sigma}e^{-i\pi} = -2^{-\sigma}, \\
4^{-s} &= 4^{-\sigma}e^{-2\pi i} = +4^{-\sigma}
\end{aligned}
$$

となり、$n = 2$と$n = 4$の矢印はそれぞれ負と正の向きを向いて互いを弱め合う（もっとも$\sigma > 0$では$2^{-\sigma} > 4^{-\sigma}$ゆえ完全な相殺ではなく、たとえば$\sigma = 2$で$n = 1, 2, 4$の3つの項だけをとれば$1 - \frac{1}{4} + \frac{1}{16} = \frac{13}{16}$となる）。$n = 1, 2, 3, \dots$と足し合わせる操作は複素平面上で矢印を次々に繋いでいく作業であり、$t \ne 0$では向きが次々に回転し、とくに$\sigma > 0$かつ$t \ne 0$の領域では長さが縮みながら渦を巻いて、実変数のときには絶対に起きなかった**位相による干渉**を生み出すのである。

もっとも、矢印が縮みながら回転しても、普通の部分和列$S_N := \sum_{n=1}^N n^{-s}$が収束するのは$\sigma > 1$に限られる。実際、$\sigma > 1$では各項の長さ$\lvert n^{-s}\rvert = n^{-\sigma}$の和が収束する（<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)）ため、実部・虚部とも$n^{-\sigma}$との絶対値比較から収束する。一方、$\sigma \le 1$では実数$t$を固定し、$\lvert t\rvert\log\lambda \le \frac{\pi}{3}$を満たす$1 < \lambda \le 2$（$t = 0$なら$\lambda = 2$、$t \ne 0$なら$\lambda = \min\bigl(2, \exp(\frac{\pi}{3\lvert t\rvert})\bigr)$）をとると、回転角$-t\log n$の進み方が遅いため、連続した区間$N < n \le \lambda N$の矢印は向きのずれ$\lvert t\rvert\log(n/N)$がすべて$\frac{\pi}{3}$以内に揃う。この区間の和$S_{\lfloor\lambda N\rfloor} - S_N$に長さ$1$の$e^{it\log N}$を掛けて基準の向きへ戻せば、各$n$（$1 \le N < n \le \lambda N$）で$\cos\bigl(t\log(n/N)\bigr) \ge \frac{1}{2}$かつ$\sigma \le 1$より$n^{-\sigma} \ge n^{-1} \ge \frac{1}{\lambda N}$であるから、各項の実部は$\frac{n^{-\sigma}}{2} \ge \frac{1}{2\lambda N}$以上となり、項数は$\lfloor\lambda N\rfloor - N > (\lambda - 1)N - 1$個ある。したがって$(\lambda - 1)N \ge 2$なるすべての自然数$N$で

$$
\begin{aligned}
\bigl\lvert S_{\lfloor\lambda N\rfloor} - S_N\bigr\rvert
&\ge \sum_{N < n \le \lambda N} \operatorname{Re}\bigl(e^{it\log N} n^{-s}\bigr) \\
&\ge \frac{\lfloor\lambda N\rfloor - N}{2\lambda N}
> \frac{\lambda - 1}{4\lambda} > 0
\end{aligned}
$$

となり、連続した区間の和が$N \to \infty$で$0$に近づかないため$S_N$の収束に矛盾する。ゆえに有限部分和の動きだけで無限級数の収束や零点は判定できず、$\sigma \le 1$での有限部分和は後の章で解析接続により定める$\zeta(s)$とは明確に区別しなければならない。

<a id="fig-06-01"></a>
::: figure fig-06-01 対話型図解 6.1：$n^{-\sigma - it}$の回転ベクトルとDomain Coloring入門
実部$\sigma$と虚部$t$のスライダーを動かしながら、$n = 1, 2, 3, \dots$に対応するベクトル$n^{-\sigma - it}$が長さ$n^{-\sigma}$・回転角$-t\log n$で折れ曲がりつつ有限部分和$\sum_{n=1}^N n^{-s}$を描く様子と、複素関数の偏角を色相・絶対値を明度で可視化するDomain Coloringの仕組みを体験する図解。なお有限和$\sum_{n=1}^N n^{-s}$が$\zeta(s)$へ収束するのは$\sigma > 1$に限られ、$\sigma \le 1$における有限和の軌跡は後の章で定義する解析接続後の$\zeta(s)$の値そのものとは区別して見る必要がある。
:::
実部$\sigma$は矢印の長さ$n^{-\sigma}$を、虚部$t$は回転角$-t\log n$を決める、というこの役割分担は後半のすべてを支配する構造である。

::: tip ここを覚えておこう（後の章への伏線）：位相$-t\log n$が素数の波と零点を生む仕組み
<!--ref:complex-powers#prop-6-3|命題 {n}.3-->[命題 6.3](#prop-6-3)<!--/ref--> (3)で得た$n^{-s} = n^{-\sigma}e^{-it\log n}$は、複素変数$s = \sigma + it$の虚部$t$が**自然数$n$の対数スケール$\log n$の上を走る周波数**として働くことを告げています。

異なる素数の対数$\log 2, \log 3, \log 5, \dots$は、有限個の有理係数一次関係の分母を払って指数に戻せば素因数分解の一意性からすべての係数が$0$に限られるため、$\mathbb{Q}$上一次独立です。たとえば$\frac{\log 3}{\log 2} \notin \mathbb{Q}$なので、任意の実数$t \ne 0$に対して$2^{-it}$と$3^{-it}$の位相を両方同時に$1$へ揃えることはできません（両方$1$なら$t\log 2, t\log 3 \in 2\pi\mathbb{Z}$で矛盾します）。この位相の不一致は直感的な背景を照らしますが、直線$\operatorname{Re}(s) = 1$上の零点非存在$\zeta(1 + it) \ne 0$（$t \ne 0$）の本証明には、<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->で対数展開・対数微分や三角多項式の非負性などの解析的評価を別途組み立てる必要があり、こうして示される$\zeta(1 + it) \ne 0$が素数定理の証明における決定的な要となります。さらに<!--ch:explicit-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->の明示公式では、非自明零点$\rho = \beta + i\gamma$が$-\frac{x^\rho}{\rho} = -\frac{x^\beta}{\rho}e^{i\gamma\log x}$という項を生みます。$0 < \beta < 1$のとき、分子$x^\rho$の絶対値は$x^\beta$（主項$x$で割った比は$x^{\beta - 1}$）であり、項$-\frac{x^\rho}{\rho}$全体の絶対値は$x^\beta/\lvert\rho\rvert$と増大する一方で、主項$x$で割った相対振幅は$x^{\beta - 1}/\lvert\rho\rvert$と減衰し、零点$\rho$の虚部$\gamma$が対数軸$\log x$上の角周波数として素数の揺らぎ$\psi(x) - x$に姿を現します。
:::

これで複素微分・べき級数・複素指数関数・複素対数の枝、そしてディリクレ項$n^{-s} = n^{-\sigma}e^{-it\log n}$の土台が揃った。しかし実軸の$s = 1$の壁を越えて$\zeta(s)$を複素平面側へ一意に延長するには、ある領域で正則な関数が別の円の近傍までどう繋がり、なぜ局所の値だけで領域全体が縛られるのかを示す道具がまだ足りない。続く<!--ch:cauchy-integral-->[第7章](./ch07-cauchy-integral-and-analyticity.md)<!--/ch-->では複素線積分とコーシーの積分定理・積分公式を築き、「開集合の全点で1回複素微分可能である（正則である）だけで、なぜ自動的に無限回微分可能かつ局所べき級数展開可能になるのか」を証明する。そのうえで<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->において一致の定理を確立し、ついに$\zeta(s)$を$s = 1$の壁の向こうへただ一通りに延長する。

---

<a id="sec-6-5"></a>
## §6.5 演習問題

---

<a id="col-06-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――複素平面の発見からリーマン1851年学位論文の幾何学的視点へ
#### 1. 「想像上の数」から2次元の幾何学へ

18世紀のオイラーは$e^{ix} = \cos x + i\sin x$という驚異の公式を見出したものの、当時の多くの数学者にとって複素数$x + iy$は依然として「代数計算の途中で便宜的に現れる記号」に近かった。この見方を一変させ、複素数を「横軸が実部、縦軸が虚部の2次元平面上の点・ベクトル」として幾何学的に捉えたのが、1797年に学会発表（1799年刊行）を行った**カスパー・ヴェッセル**（Caspar Wessel）、1806年の**ジャン＝ロベール・アルガン**（Jean-Robert Argand）、そして1831年に「複素平面」を数学界に広く定着させた**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）であった。

複素数が2次元平面上の点になった瞬間、$f'(z_0) \ne 0$における掛け算$w \mapsto f'(z_0)w$は「拡大と回転の合成（相似変換）」という鮮やかな幾何学的意味を帯びた（$f'(z_0) = 0$では零写像になる）。そして全微分可能性のもとで成り立つコーシー＝リーマンの方程式（単に1点で偏微分係数が方程式を満たすだけでは不十分であることは<!--ex:complex-powers#exr-6-1|問題 {n}.1-->[問題 6.1](../exercises/ex06.md#exr-6-1)<!--/ex-->で確かめる）は、$f'(z_0) \ne 0$の点において「写像が局所的に向きと角度を保つ（向きを保つ等角性）」という幾何学的条件そのものとして姿を現したのである。

#### 2. 25歳のリーマンが学位論文（1851年）で起こした思想の転換

この幾何学的視点を複素関数論の根幹に据え直したのが、当時25歳（1826年9月17日生まれ）のリーマンであった。1851年12月のゲッティンゲン大学学位論文『複素変数の関数の一般理論の基礎』（[`[Rie1851]`](../references/bibliography.md#bib-rie1851)）は、関数の捉え方を根底から書き換えるものであった。

それまでの数学では、関数とはまず「$x$の多項式やべき級数など、明示的な式で書かれたもの」と考えられがちだった。これに対してリーマンは、具体的な表示式そのものではなく、領域上で複素微分可能であること（現代の言葉で整理すれば、全微分可能性とコーシー＝リーマンの方程式に支えられた局所的な幾何学的条件）を出発点に関数論を組み立てる立場を前面に打ち出した。さらにリーマンは、<!--ref:complex-powers#sec-6-4|§{n}.4-->[§6.4](#sec-6-4)<!--/ref-->で見たようにスリット平面上の1価の主値$\operatorname{Log} z$だけでは原点の周りを連続的に$1$周できず、$e^w = z$の解を原点の周りで反時計回りに連続的に追うと$1$周ごとに値が$+2\pi i$だけずれていく対数のような多価的現象を自然に扱うため、複素平面を何枚も切り貼りして繋ぐ舞台（後の**リーマン面**）の構想までこの学位論文で打ち出している。8年後の1859年論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）でリーマンがゼータ関数を複素平面全域へ解き放てたのは、25歳の学位論文で鍛え上げたこの幾何学的視野があったからこそであった。
:::
