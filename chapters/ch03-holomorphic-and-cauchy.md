# 第<!--chnum:holomorphic-->3<!--/chnum-->章 虚数の次元へ漕ぎ出す——正則関数・コーシーの積分定理・一致の定理

<!--ch:zeta-euler-->[第2章](./ch02-zeta-and-euler-product.md)<!--/ch-->で私たちは、実変数$s > 1$のゼータ関数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$がオイラー積によって素数全体の掛け算を映し出し、$\zeta(2) = \frac{\pi^2}{6}$という奇跡的な架橋を見せたあと、ついには実数の世界で登れる頂の縁に突き当たった。そこには、越えがたい**2つの壁**が立ち塞がっていたのである。

第1の壁は、**「素数の揺らぎを聴き取れない」**という壁であった。実数$s$に対する重み$n^{-s}$は単調に減衰する正の数にすぎず、素数の階段$\psi(x)$が刻む細かい増減の周波数を取り出すことができない。第2の壁は、**「$s = 1$の通行止めと延長の非一意性」**であった。1次元の実数直線上では$s = 1$の無限大の壁が左右を完全に分断しており、しかも実関数の世界の$C^\infty$級関数には「$s > 1$の値を少しも変えずに$s < 1$側だけを好きなように書き換えた別の延長」がいくらでも作れてしまう。

ところが、変数$s$を実軸から**複素数$s = \sigma + it\ (\sigma, t \in \mathbb{R})$の2次元平面**へ解き放った瞬間、この2つの壁は同時に姿を変える。まず$n^{-s} = n^{-\sigma} e^{-it\log n}$に虚部$t$による**回転（波）**が宿り、素数分布のスペクトルを分解するための波長が現れる。さらに2次元平面では、$s = 1$は道を塞ぐ壁ではなく「ぐるりと回り込んで反対側へ渡れるたった1つの点」になる。そして何より驚くべきことに、複素数の意味で微分可能な関数——**正則関数**——には、**「ある小さな領域で値が一致すれば、延長先の形はただ1通りにしか決まらない（一致の定理）」**という鉄壁の剛性が備わっている。

本章から始まる第II部では、大学初年次の微分積分学・線形代数・集合と位相だけを出発点として、この強力な複素解析の船を自分の手で一から組み上げる。まず§3.1で複素微分とコーシー＝リーマンの方程式を確立し、§3.2でべき級数・複素対数の枝・複素べき$n^{-s}$を定義する。続いて§3.3で複素線積分とコーシーの積分定理（グルサの補題・星形領域・周回路の連続変形）を証明し、§3.4でコーシーの積分公式・解析性・**一致の定理**・パラメータ付き広義積分の正則性を完成させる。その総決算として、章末には$\zeta(s)$を実軸$s > 1$から$s = 1$を迂回して半平面$\operatorname{Re}(s) > 0$（とくに臨界帯$0 < \operatorname{Re}(s) < 1$の入り口）まで**一意的に解析接続**するところまで到達しよう。

---

<a id="sec-3-1"></a>
## §3.1 複素微分と正則関数——「どの方向から近づいても同じ微分係数」が生む剛性

::: prereq
### 定義 1.4（漸近記号） | <!--ref:prime-map#def-1-4|第{n}章 §{n}.2 定義 {n}.4-->[第1章 §1.2 定義 1.4](./ch01-prime-map-and-error.md#def-1-4)<!--/ref-->
十分大きい変数または指定された極限点の近傍におけるランダウの記号$O(\cdot), o(\cdot)$の定義。本節では$h \to 0$における$o(\lvert h\rvert)$の記法を用いる。
:::

複素平面$\mathbb{C} = \{x + iy : x, y \in \mathbb{R}\}$をユークリッド距離$\lvert z_1 - z_2\rvert$を備えた距離空間とみなし、まずは関数の舞台となる開集合・連結性・領域という言葉を正確に揃えておこう。

<a id="def-3-1"></a>
> **定義 3.1（開円板・開集合・領域）**
> 1. 中心$z_0 \in \mathbb{C}$、半径$r > 0$の**開円板**（open disk）および**閉円板**（closed disk）をそれぞれ
>
>    $$
>    D(z_0, r) := \{z \in \mathbb{C} : \lvert z - z_0\rvert < r\}, \qquad \overline{D(z_0, r)} := \{z \in \mathbb{C} : \lvert z - z_0\rvert \le r\}
>    $$
>
>    と定める。
> 2. 部分集合$\Omega \subset \mathbb{C}$の各点$z_0 \in \Omega$に対して、ある半径$r > 0$が存在して$D(z_0, r) \subset \Omega$となるとき、$\Omega$を**開集合**（open set）という。
> 3. 空でない開集合$\Omega \subset \mathbb{C}$が**連結**（connected）であるとは、$\Omega = U \cup V$、$U \cap V = \emptyset$を満たす2つの開集合$U, V \subset \mathbb{C}$が存在するならば必ず$U = \emptyset$または$V = \emptyset$となることをいう。空でない連結開集合$\Omega \subset \mathbb{C}$を**領域**（domain）という<!--mn:mn-3-1-->。
>
> ::: margin mn-3-1 | 用語の補足 | 領域
> 一般の位相空間論で単に「領域（region）」というときは連結な集合や開集合全般を指すこともありますが、複素解析の本書では標準的な慣例に従い、**空でない連結開集合**を「領域」と定義します。
>
> 連結性のおかげで、領域の内部で局所的に決まった性質を連鎖的に全体へ波及させることができます（後の命題 3.1 や定理 3.9）。
> :::

連結開集合（領域）が複素解析で扱いやすい理由の1つは、$\Omega$内の任意の2点を$\Omega$からはみ出さない有限本の折れ線で結べるという幾何学的性質にある。まずこれを位相の基礎だけから証明しておこう。

<a id="lem-3-1"></a>
> **補題 3.1（領域の折れ線連結性）**
> 領域$\Omega \subset \mathbb{C}$の任意の2点$a, b \in \Omega$に対して、$\Omega$内に完全に含まれる有限本の線分の連結（**折れ線**、polygonal path）であって始点が$a$、終点が$b$であるものが存在する。さらに各線分を実軸または虚軸に平行な線分だけから選ぶこともできる。

**証明.** 始点$a \in \Omega$を固定し、$\Omega$内の点であって$a$から実軸または虚軸に平行な線分のみからなる$\Omega$内の折れ線で到達できる点全体の集合を$U$とおき、その補集合を$V := \Omega \setminus U$とおく。$a$自身は長さ$0$の折れ線で到達できるため$a \in U$、すなわち$U \ne \emptyset$である。

ここで$U$と$V$がともに開集合であることを示そう。任意の点$z_0 \in \Omega$をとると、$\Omega$が開集合ゆえ、ある$r > 0$に対して$D(z_0, r) \subset \Omega$が成り立つ。開円板$D(z_0, r)$内の任意の点$z = x + iy$と中心$z_0 = x_0 + iy_0$に対して、中間点$w := x + iy_0$とおけば、
$$
\lvert w - z_0\rvert = \lvert x - x_0\rvert \le \lvert z - z_0\rvert < r
$$
となるため$w \in D(z_0, r) \subset \Omega$である。しかも$D(z_0, r)$の凸性より、水平線分$[z_0, w]$と垂直線分$[w, z]$はともに$D(z_0, r) \subset \Omega$に含まれる<!--mn:mn-3-2-->。

::: margin mn-3-2 | 幾何学的確認 | 水平線分$[z_0, w]$と垂直線分$[w, z]$はともに$D(z_0, r) \subset \Omega$に含まれる
$z_0, w$は円板$D(z_0, r)$に属するので、$t \in [0, 1]$に対し$\lvert (1-t)z_0 + tw - z_0\rvert = t\lvert w - z_0\rvert < r$となり$[z_0, w] \subset D(z_0, r)$です。

同様に$[w, z]$上の点$w + t(z - w) = x + i\bigl((1-t)y_0 + ty\bigr)$についても、$\lvert x - x_0\rvert^2 + \bigl((1-t)y_0 + ty - y_0\bigr)^2 = (x-x_0)^2 + t^2(y-y_0)^2 \le \lvert z - z_0\rvert^2 < r^2$ゆえ$[w, z] \subset D(z_0, r)$となります。
:::

したがって、もし$z_0 \in U$ならば、$a$から$z_0$への折れ線の後ろに$[z_0, w]$と$[w, z]$を繋ぐことで$z \in U$となり、$D(z_0, r) \subset U$、すなわち$U$は開集合である。一方、もし$z_0 \in V$のとき$D(z_0, r)$内に$z \in U$なる点があったと仮定すると、$a$から$z$への折れ線の後ろに$[z, w]$と$[w, z_0]$を繋ぐことで$z_0 \in U$となってしまい矛盾する。よって$D(z_0, r) \subset V$、すなわち$V$も開集合である。

以上により$\Omega = U \cup V$、$U \cap V = \emptyset$かつ$U, V$は開集合であり、$a \in U \ne \emptyset$である。$\Omega$は連結であるから$V = \emptyset$、すなわち$U = \Omega$が従う。$\blacksquare$

---

いよいよ複素解析の主役である「複素微分」と「正則関数」を定義する。見かけは実数の微分の定義とそっくりだが、複素平面の上では$h \to 0$の近づき方が「右から・左から」の2方向だけでなく**360度あらゆる方向（さらには渦を巻く曲線に沿って）**に広がっている点が決定的な違いを生む。

<a id="def-3-2"></a>
> **定義 3.2（複素微分可能性・正則関数・整関数）**
> 開集合$\Omega \subset \mathbb{C}$上で定義された複素数値関数$f\colon \Omega \to \mathbb{C}$を考える。
>
> 1. 点$z_0 \in \Omega$において、極限
>
>    $$
>    f'(z_0) := \lim_{h \to 0} \frac{f(z_0 + h) - f(z_0)}{h} \qquad (h \in \mathbb{C} \setminus \{0\},\ z_0 + h \in \Omega)
>    $$
>
>    が有限の複素数として存在するとき、$f$は$z_0$で**複素微分可能**（complex differentiable）であるといい、極限値$f'(z_0)$を$z_0$における$f$の**微分係数**（derivative）という。
> 2. $f$が開集合$\Omega$のすべての点$z_0 \in \Omega$で複素微分可能であるとき、$f$は$\Omega$上で**正則**（holomorphic）であるといい、$\Omega$上の**正則関数**（holomorphic function）という<!--mn:mn-3-3-->。とくに$\Omega = \mathbb{C}$全域で正則な関数を**整関数**（entire function）という。
>
> ::: margin mn-3-3 | 用語の整理 | $\Omega$上の正則関数
> 1点$z_0$だけで複素微分可能でも、その周囲で複素微分可能でなければ正則とは呼びません（直後の例 $f(z) = \lvert z\rvert^2$ 参照）。ある開集合$\Omega$の**すべての点**で複素微分可能であることが「正則」の条件です。
>
> なお、文脈によっては「$z_0$で正則」を「$z_0$のある開近傍で正則」という意味で使うこともあります。また本書では実数や多項式と同じく$\frac{df}{dz}$の記法も併用します。
> :::

定義から直ちに分かる基本性質を確認しておこう。$f$が$z_0$で複素微分可能であることは、ある複素数$c = f'(z_0) \in \mathbb{C}$と$\lim_{h \to 0}\eta(h) = 0$を満たす関数$\eta$が存在して、$z_0$の十分小さな近傍で
$$
f(z_0 + h) = f(z_0) + c h + \eta(h) h \qquad \bigl(\text{すなわち } f(z_0 + h) = f(z_0) + c h + o(\lvert h\rvert)\bigr)
$$
が成り立つことと同値である。この式で$h \to 0$とすれば$f(z_0 + h) \to f(z_0)$となるから、**複素微分可能な関数は必ず連続である**。さらに実微分と全く同じ代数計算により、次の微分法則が成り立つ（詳細確認は読者に委ねられる程度に標準的だが、合成関数だけは$\eta$の扱いに小さな注意がいるので簡潔に確かめておこう）：

- **線形性・積・商の微分法則**：$f, g$が$z_0$で複素微分可能ならば、$\alpha f + \beta g\ (\alpha, \beta \in \mathbb{C})$および$fg$も$z_0$で複素微分可能であり、$(\alpha f + \beta g)'(z_0) = \alpha f'(z_0) + \beta g'(z_0)$、$(fg)'(z_0) = f'(z_0)g(z_0) + f(z_0)g'(z_0)$が成り立つ。さらに$g(z_0) \ne 0$ならば$f/g$も$z_0$の近傍で定義されて$z_0$で複素微分可能であり、$(f/g)'(z_0) = \frac{f'(z_0)g(z_0) - f(z_0)g'(z_0)}{g(z_0)^2}$を満たす。とくにすべての多項式は整関数、すべての有理関数は分母の零点を除いた開集合上で正則である。
- **合成関数の微分法則（連鎖律）**：$f\colon \Omega \to \mathbb{C}$が$z_0 \in \Omega$で複素微分可能、$g\colon U \to \mathbb{C}$が$f(\Omega) \subset U$を満たし$w_0 = f(z_0)$で複素微分可能ならば、合成関数$g \circ f$は$z_0$で複素微分可能で$(g \circ f)'(z_0) = g'\bigl(f(z_0)\bigr)f'(z_0)$を満たす。実際、$k(h) := f(z_0 + h) - f(z_0)$とおくと$\lim_{h\to 0}k(h) = 0$であり、$g(w_0 + k) - g(w_0) = \bigl(g'(w_0) + \eta_g(k)\bigr)k$（$\eta_g(0) := 0$と定めれば$\lim_{k\to 0}\eta_g(k) = 0$）が$k = 0$の場合も含めて成立するため、$h \ne 0$に対して
  $$
  \frac{g(f(z_0 + h)) - g(f(z_0))}{h} = \bigl(g'(w_0) + \eta_g(k(h))\bigr)\frac{f(z_0 + h) - f(z_0)}{h} \xrightarrow{h \to 0} g'(w_0)f'(z_0)
  $$
  となる（$k(h) = 0$となり得る点でも$0/h$の議論を割らずに回避できる）。

ここで、複素微分可能性が実関数の微分可能性と比べていかに厳しい条件であるかを、2つの身近な具体例で体感しよう。

1. **共役写像$f(z) = \overline{z}$はどの点でも複素微分可能でない**

   点$z_0 \in \mathbb{C}$を任意にとる。実数$t \in \mathbb{R} \setminus \{0\}$に対して$h = t$（実軸方向）から$0$へ近づけると$\frac{\overline{z_0 + t} - \overline{z_0}}{t} = \frac{t}{t} = 1$となる。一方、$h = it$（虚軸方向）から$0$へ近づけると$\frac{\overline{z_0 + it} - \overline{z_0}}{it} = \frac{-it}{it} = -1$となる。$1 \ne -1$であるから極限は存在しない。
2. **絶対値の2乗$f(z) = \lvert z\rvert^2 = z\overline{z}$は$z_0 = 0$でのみ複素微分可能で、どこでも正則でない**

   $z_0 = 0$では$\frac{\lvert h\rvert^2 - 0}{h} = \overline{h} \xrightarrow{h \to 0} 0$なので$f'(0) = 0$である。しかし$z_0 \ne 0$では、$\frac{\lvert z_0 + h\rvert^2 - \lvert z_0\rvert^2}{h} = \overline{z_0} + \overline{h} + z_0\frac{\overline{h}}{h}$となり、$h = t \to 0$で$\overline{z_0} + z_0$、$h = it \to 0$で$\overline{z_0} - z_0$へ近づくため、$z_0 \ne 0$では極限が存在しない。したがって$f(z) = \lvert z\rvert^2$はいかなる開集合上でも正則ではない。

実座標$(x, y)$で書けば$\overline{z} = x - iy$も$\lvert z\rvert^2 = x^2 + y^2$も無限回微分可能な滑らかさを持っているのに、複素微分の関門を潜り抜けられない。その理由は、複素微分が**「1次近似が複素数$f'(z_0)$の掛け算$h \mapsto f'(z_0)h$（拡大と回転のみの相似変換）になること」**を要求しているからである。この幾何学的条件を実部$u(x, y)$と虚部$v(x, y)$の偏微分で書き下したものが、次の基本定理である。

<a id="thm-3-1"></a>
> **定理 3.1（コーシー＝リーマンの方程式）**
> 開集合$\Omega \subset \mathbb{C}$上で定義された関数$f\colon \Omega \to \mathbb{C}$を、実部$u(x, y) := \operatorname{Re} f(x + iy)$と虚部$v(x, y) := \operatorname{Im} f(x + iy)$に分けて$f(x + iy) = u(x, y) + i v(x, y)$と表す。また点$z_0 = x_0 + iy_0 \in \Omega$をとる。
>
> 1. **複素微分可能性の必要十分条件**：$f$が$z_0$で複素微分可能であるための必要十分条件は、実2変数関数$u, v$がともに$(x_0, y_0)$で$\mathbb{R}^2$の意味で**全微分可能**（totally differentiable）であり、かつ**コーシー＝リーマンの方程式**（Cauchy–Riemann equations）
>
>    $$
>    \frac{\partial u}{\partial x}(x_0, y_0) = \frac{\partial v}{\partial y}(x_0, y_0), \qquad \frac{\partial u}{\partial y}(x_0, y_0) = -\frac{\partial v}{\partial x}(x_0, y_0)
>    $$
>
>    を満たすことである。このとき微分係数は
>
>    $$
>    f'(z_0) = \frac{\partial u}{\partial x}(x_0, y_0) + i\frac{\partial v}{\partial x}(x_0, y_0) = \frac{\partial v}{\partial y}(x_0, y_0) - i\frac{\partial u}{\partial y}(x_0, y_0)
>    $$
>
>    で与えられる。
> 2. **実$C^1$級からの十分条件**：とくに$(x_0, y_0)$のある近傍で偏導関数$\frac{\partial u}{\partial x}, \frac{\partial u}{\partial y}, \frac{\partial v}{\partial x}, \frac{\partial v}{\partial y}$がすべて存在して$(x_0, y_0)$で連続であり、かつ$(x_0, y_0)$でコーシー＝リーマンの方程式が成り立つならば、$f$は$z_0$で複素微分可能である<!--mn:mn-3-4-->。
>
> ::: margin mn-3-4 | 落とし穴への注意 | $(x_0, y_0)$でコーシー＝リーマンの方程式が成り立つならば、$f$は$z_0$で複素微分可能である
> 単に「点$(x_0, y_0)$で偏導関数が存在し、コーシー＝リーマンの方程式を満たす」というだけでは、全微分可能性どころか連続性すら保証されず、したがって複素微分可能になるとは限りません。
>
> 具体的な反例は<!--ex:holomorphic#exr-3-1|問題 {n}.1-->[問題 3.1](../exercises/ex03.md#exr-3-1)<!--/ex--> (3)で確かめます。だからこそ定理 3.1 (1)では「全微分可能性」を、また(2)では「偏導関数の連続性」を明示しています。
> :::

**証明.** **(1)** まず$f$が$z_0 = x_0 + iy_0$で複素微分可能であり、$f'(z_0) = a + ib\ (a, b \in \mathbb{R})$であるとする。$h = \Delta x + i\Delta y\ (\Delta x, \Delta y \in \mathbb{R})$とおくと、
$$
(a + ib)(\Delta x + i\Delta y) = (a\Delta x - b\Delta y) + i(b\Delta x + a\Delta y)
$$
である。複素微分可能性の定義より、$z_0 + h \in \Omega$に対して$f(z_0 + h) - f(z_0) - f'(z_0)h = o(\lvert h\rvert)\ (h \to 0)$が成り立つ。これの実部と虚部を取り出すと、$\lvert h\rvert = \sqrt{(\Delta x)^2 + (\Delta y)^2}$に対して
$$
\begin{aligned}
u(x_0 + \Delta x, y_0 + \Delta y) - u(x_0, y_0) - (a\Delta x - b\Delta y) &= o\bigl(\sqrt{(\Delta x)^2 + (\Delta y)^2}\bigr), \\
v(x_0 + \Delta x, y_0 + \Delta y) - v(x_0, y_0) - (b\Delta x + a\Delta y) &= o\bigl(\sqrt{(\Delta x)^2 + (\Delta y)^2}\bigr)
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
f(z_0 + h) - f(z_0) = (a + ib)(\Delta x + i\Delta y) + o(\lvert h\rvert) = (a + ib)h + o(\lvert h\rvert) \qquad (h \to 0)
$$
となるから、$h \ne 0$で割って$h \to 0$とすれば$f'(z_0) = a + ib$が存在する。

**(2)** $(x_0, y_0)$の開円板近傍で$u, v$の偏導関数が存在して$(x_0, y_0)$で連続であるとする。その円板内の$(x_0 + \Delta x, y_0 + \Delta y)$に対して、1変数の平均値の定理を$x$方向と$y$方向に順に適用すると、$x_0$と$x_0 + \Delta x$の間の$\xi$、および$y_0$と$y_0 + \Delta y$の間の$\eta$が存在して
$$
\begin{aligned}
u(x_0 + \Delta x, y_0 + \Delta y) - u(x_0, y_0)
&= \bigl(u(x_0 + \Delta x, y_0 + \Delta y) - u(x_0, y_0 + \Delta y)\bigr) + \bigl(u(x_0, y_0 + \Delta y) - u(x_0, y_0)\bigr) \\
&= \frac{\partial u}{\partial x}(\xi, y_0 + \Delta y)\Delta x + \frac{\partial u}{\partial y}(x_0, \eta)\Delta y
\end{aligned}
$$
が成り立つ。ここで$a := \frac{\partial u}{\partial x}(x_0, y_0)$、$c := \frac{\partial u}{\partial y}(x_0, y_0)$とおき、$\lvert \Delta x\rvert \le \lvert h\rvert$、$\lvert \Delta y\rvert \le \lvert h\rvert$を用いると、
$$
\left\lvert u(x_0 + \Delta x, y_0 + \Delta y) - u(x_0, y_0) - (a\Delta x + c\Delta y)\right\rvert \le \left(\left\lvert \frac{\partial u}{\partial x}(\xi, y_0 + \Delta y) - a\right\rvert + \left\lvert \frac{\partial u}{\partial y}(x_0, \eta) - c\right\rvert\right)\lvert h\rvert
$$
となる。偏導関数の$(x_0, y_0)$での連続性により括弧内は$h \to 0$で$0$へ収束するから、$u$は$(x_0, y_0)$で全微分可能である。$v$も全く同様に全微分可能となり、(1)より$f$は$z_0$で複素微分可能である。$\blacksquare$

コーシー＝リーマンの方程式の威力をさっそく味わうため、領域上で正則な関数について「導関数が消えていること」「実部・虚部・絶対値が一定であること」から関数自体が定数に潰れることを示しておこう。

<a id="prop-3-1"></a>
> **命題 3.1（導関数が零の正則関数と定数判定）**
> 領域$\Omega \subset \mathbb{C}$上で正則な関数$f = u + iv$を考える。
>
> 1. $\Omega$上のすべての点$z$で$f'(z) = 0$であるならば、$f$は$\Omega$上で定数関数である。
> 2. $u$、$v$、または絶対値$\lvert f\rvert$のいずれかが$\Omega$上で定数であるならば、$f$は$\Omega$上で定数関数である。

**証明.** **(1)** <!--ref:holomorphic#thm-3-1|定理 3.1-->[定理 3.1](#thm-3-1)<!--/ref--> (1)より、$\Omega$上のすべての点$(x, y)$において$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial x} = \frac{\partial u}{\partial y} = \frac{\partial v}{\partial y} = 0$が成り立つ。したがって$\Omega$に含まれる任意の水平線分上では$y$を固定した$x$の1変数関数として$u, v$の導関数が恒等的に$0$であり、任意の垂直線分上でも$x$を固定した$y$の1変数関数として$u, v$の導関数が恒等的に$0$である。平均値の定理により、$u, v$は水平線分上でも垂直線分上でも定数である。ここで1点$a \in \Omega$を固定し、任意の$b \in \Omega$をとると、<!--ref:holomorphic#lem-3-1|補題 3.1-->[補題 3.1](#lem-3-1)<!--/ref-->によって$a$と$b$を結ぶ水平・垂直線分のみからなる$\Omega$内の折れ線が存在する。折れ線の各線分上で$f = u + iv$の値は変わらないため$f(b) = f(a)$となり、$f$は$\Omega$上で定数である。

**(2)** まず$u$が定数$C$ならば$\frac{\partial u}{\partial x} = \frac{\partial u}{\partial y} = 0$であるから、コーシー＝リーマンの方程式により$\frac{\partial v}{\partial y} = \frac{\partial v}{\partial x} = 0$、よって$f'(z) = \frac{\partial u}{\partial x} + i\frac{\partial v}{\partial x} = 0$となる。(1)から$f$は定数である。$v$が定数の場合も全く同様である。

次に$\lvert f(z)\rvert = R$が$\Omega$上で定数であるとする。$R = 0$なら$f \equiv 0$なので明らかである。$R > 0$のときは$u^2 + v^2 = R^2$の両辺を$x$および$y$で偏微分すると（$u, v$は全微分可能ゆえ偏微分可能である）、
$$
2u\frac{\partial u}{\partial x} + 2v\frac{\partial v}{\partial x} = 0, \qquad 2u\frac{\partial u}{\partial y} + 2v\frac{\partial v}{\partial y} = 0
$$
を得る。コーシー＝リーマンの方程式$\frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x}$、$\frac{\partial v}{\partial y} = \frac{\partial u}{\partial x}$を第2式に代入して整理すると、$\Omega$の各点で次の連立1次方程式が成り立つ：
$$
u\frac{\partial u}{\partial x} + v\frac{\partial v}{\partial x} = 0, \qquad -v\frac{\partial u}{\partial x} + u\frac{\partial v}{\partial x} = 0.
$$
この係数行列の行列式は$u^2 + v^2 = R^2 > 0$であるため、唯一の解$\frac{\partial u}{\partial x} = \frac{\partial v}{\partial x} = 0$を得る。したがって$\Omega$上で$f'(z) = \frac{\partial u}{\partial x} + i\frac{\partial v}{\partial x} = 0$となり、(1)によって$f$は定数関数である。$\blacksquare$

---

<a id="sec-3-2"></a>
## §3.2 べき級数・複素対数の枝・複素べき$n^{-s}$——虚数が「波」を生む瞬間

::: prereq
### 定義 1.4（漸近記号・上極限と下極限） | <!--ref:prime-map#def-1-4|第{n}章 §{n}.2 定義 {n}.4-->[第1章 §1.2 定義 1.4](./ch01-prime-map-and-error.md#def-1-4)<!--/ref-->
実数列の上極限$\limsup_{n\to\infty}$の考え方。

### 補題 2.2（一様収束とワイエルシュトラスのM判定法） | <!--ref:zeta-euler#lem-2-2|第{n}章 §{n}.1 補題 {n}.2-->[第2章 §2.1 補題 2.2](./ch02-zeta-and-euler-product.md#lem-2-2)<!--/ref-->
M判定法による絶対一様収束および極限関数の連続性の保存（複素変数上の集合にもそのまま成立する）。

### 定義 3.2・定理 3.1・命題 3.1（複素微分・正則性・定数判定） | <!--ref:holomorphic#prop-3-1|第{n}章 §{n}.1 命題 {n}.1-->[第3章 §3.1 命題 3.1](#prop-3-1)<!--/ref-->
複素微分可能の定義、コーシー＝リーマンの方程式、および$f' \equiv 0$ならば領域上で定数になること。
:::

実数$s > 1$のディリクレ級数$n^{-s}$を複素数$s \in \mathbb{C}$へ拡張するには、まず$a > 0$に対する$a^s := e^{s\log a}$の土台となる**複素指数関数$e^z$**と**複素対数関数**を定義しなければならない。その最も確実な出発点が、複素数係数の**べき級数**（power series）である。

複素平面上の集合$E \subset \mathbb{C}$における関数級数$\sum_{n=0}^\infty u_n(z)$の一様収束とワイエルシュトラスのM判定法は、<!--ref:zeta-euler#lem-2-2|第2章 補題 2.2-->[第2章 補題 2.2](./ch02-zeta-and-euler-product.md#lem-2-2)<!--/ref-->の(1), (2)の証明（絶対値と三角不等式のみを用いた論法）をそのまま適用することで、区間$I$だけでなく任意の距離空間・複素平面の部分集合$E \subset \mathbb{C}$上でも全く同じ形で成り立つ。すなわち$\sup_{z \in E}\lvert u_n(z)\rvert \le M_n$かつ$\sum M_n < \infty$ならば級数は$E$上で絶対かつ一様に収束し、各項$u_n$が$E$上で連続ならば極限関数も$E$上で連続である。これを用いてべき級数の収束円板を確定しよう。

<a id="thm-3-2"></a>
> **定理 3.2（べき級数の収束半径とコーシー＝アダマールの公式）**
> 複素数列$\{c_n\}_{n=0}^\infty \subset \mathbb{C}$と中心$z_0 \in \mathbb{C}$に対して、べき級数$\sum_{n=0}^\infty c_n(z - z_0)^n$を考える。上極限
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
> と定める（**コーシー＝アダマールの公式**、Cauchy–Hadamard formula）。このとき次が成り立つ：
>
> 1. $\lvert z - z_0\rvert < R$を満たすすべての点$z \in D(z_0, R)$において、級数$\sum_{n=0}^\infty c_n(z - z_0)^n$は絶対収束する。さらに任意の$0 < r < R$に対して、閉円板$\overline{D(z_0, r)}$上で級数は絶対かつ一様に収束し、その和関数は$D(z_0, R)$上で連続である。
> 2. $\lvert z - z_0\rvert > R$を満たすすべての点$z$において（$R < +\infty$のとき）、級数$\sum_{n=0}^\infty c_n(z - z_0)^n$は発散する。

**証明.** まず$w := z - z_0$とおけば$z_0 = 0$の場合に帰着する。

**(1)** $R > 0$と仮定し、任意の$r \in (0, R)$をとる。定義により$\alpha < \frac{1}{r}$であるから、ある$\rho \in (\alpha, \frac{1}{r})$を選べる（$\alpha = 0$なら$\rho := \frac{1}{2r}$とする）。上極限の性質より、ある番号$N \in \mathbb{N}$が存在して、すべての$n \ge N$で$\lvert c_n\rvert^{1/n} \le \rho$、すなわち$\lvert c_n\rvert \le \rho^n$が成り立つ。したがって$z \in \overline{D(0, r)}$（すなわち$\lvert z\rvert \le r$）と$n \ge N$に対して、
$$
\lvert c_n z^n\rvert \le (\rho r)^n =: M_n
$$
が成り立つ。ここで$0 \le \rho r < 1$ゆえ等比級数$\sum_{n=N}^\infty (\rho r)^n$は収束し、M判定法によって$\sum_{n=0}^\infty c_n z^n$は$\overline{D(0, r)}$上で絶対かつ一様に収束する。また各項$c_n z^n$は連続なので、和関数は$\overline{D(0, r)}$上で連続であり、$0 < r < R$の任意性から開円板$D(0, R)$全体で連続かつ各点絶対収束する。

**(2)** $R < +\infty$かつ$\lvert z\rvert > R$とする。すると$\frac{1}{\lvert z\rvert} < \frac{1}{R} = \alpha$（$R = 0$の場合は$\frac{1}{\lvert z\rvert} < +\infty = \alpha$）である。したがって上極限$\alpha = \limsup_{n\to\infty}\lvert c_n\rvert^{1/n}$の性質により、無限に多くの$n$に対して$\lvert c_n\rvert^{1/n} > \frac{1}{\lvert z\rvert}$、すなわち$\lvert c_n z^n\rvert > 1$が成り立つ。一般項$c_n z^n$が$n \to \infty$で$0$に収束しないため、級数$\sum_{n=0}^\infty c_n z^n$は発散する。$\blacksquare$

続いて、べき級数の和が収束円板内で自動的に正則になり、しかも何度でも項別微分できることを示そう。ここでも線積分はまだ使わず、初等的な代数恒等式だけで完全に証明できる。

<a id="thm-3-3"></a>
> **定理 3.3（べき級数の正則性と項別微分）**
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

**(1)** 任意の$n \ge 2$について$n^{1/n} = 1 + \delta_n\ (\delta_n > 0)$とおくと、二項定理より$n = (1 + \delta_n)^n \ge \binom{n}{2}\delta_n^2 = \frac{n(n-1)}{2}\delta_n^2$、ゆえに$0 < \delta_n \le \sqrt{\frac{2}{n-1}} \xrightarrow{n \to \infty} 0$である。したがって$\lim_{n \to \infty} n^{1/n} = 1$が成り立つ。$g(z) = \sum_{m=0}^\infty (m+1)c_{m+1}z^m$の収束半径を決める上極限を計算すると、$(m+1)^{1/m} = \bigl((m+1)^{1/(m+1)}\bigr)^{(m+1)/m} \to 1$と$\lvert z\rvert^{1/m}$の計算と同様に
$$
\limsup_{n \to \infty} \lvert n c_n\rvert^{1/(n-1)} = \limsup_{n \to \infty} \bigl(n^{1/n}\lvert c_n\rvert^{1/n}\bigr)^{\frac{n}{n-1}} = \limsup_{n \to \infty} \lvert c_n\rvert^{1/n}
$$
となるから、$g(z)$の収束半径も$R$である<!--mn:mn-3-5-->。

::: margin mn-3-5 | 極限の補足 | $g(z)$の収束半径も$R$である
正の数列$a_n \to 1$と非負数列$b_n$に対し、$\limsup (a_n b_n) = \limsup b_n$が成り立ちます。

実際、任意の$\varepsilon > 0$に対し十分大きい$n$で$1 - \varepsilon \le a_n \le 1 + \varepsilon$ゆえ$(1-\varepsilon)\limsup b_n \le \limsup(a_n b_n) \le (1+\varepsilon)\limsup b_n$となり、$\varepsilon \to 0$で一致します（$\limsup b_n = +\infty$の場合も$(1-\varepsilon)b_n \to \infty$から従います）。指数$\frac{n}{n-1} \to 1$についても同様です。
:::

**(2)** 任意の点$a \in D(0, R)$を固定し、$\lvert a\rvert < r < R$となる半径$r$を選ぶ。$b \in D(0, r) \setminus \{a\}$をとると、$n \ge 2$に対して次の代数恒等式が成り立つ：
$$
\frac{b^n - a^n}{b - a} - n a^{n-1} = \sum_{j=0}^{n-1} b^j a^{n-1-j} - \sum_{j=0}^{n-1} a^{n-1} = \sum_{j=1}^{n-1} a^{n-1-j}(b^j - a^j) = (b - a)\sum_{j=1}^{n-1} a^{n-1-j}\sum_{l=0}^{j-1} b^l a^{j-1-l}.
$$
ここで$\lvert a\rvert \le r$かつ$\lvert b\rvert \le r$であるから、内側の和の各項は$\lvert a^{n-1-j} b^l a^{j-1-l}\rvert \le r^{n-2}$で抑えられ、項の総数は$\sum_{j=1}^{n-1} j = \frac{n(n-1)}{2}$である。よって
$$
\left\lvert \frac{b^n - a^n}{b - a} - n a^{n-1}\right\rvert \le \frac{n(n-1)}{2} r^{n-2} \lvert b - a\rvert \qquad (n \ge 2)
$$
が成り立つ（$n = 0, 1$では左辺は$0$である）。したがって
$$
\left\lvert \frac{f(b) - f(a)}{b - a} - g(a)\right\rvert = \left\lvert \sum_{n=2}^\infty c_n\left(\frac{b^n - a^n}{b - a} - n a^{n-1}\right)\right\rvert \le \lvert b - a\rvert \sum_{n=2}^\infty \frac{n(n-1)}{2}\lvert c_n\rvert r^{n-2}
$$
を得る。(1)を2回適用すれば$\sum_{n=2}^\infty n(n-1)c_n z^{n-2}$の収束半径も$R > r$であるから、右辺の級数$S := \sum_{n=2}^\infty \frac{n(n-1)}{2}\lvert c_n\rvert r^{n-2}$は有限値に収束する。ゆえに$b \to a$のとき右辺は$S\lvert b - a\rvert \to 0$となり、$f'(a) = g(a)$が証明された。

**(3)** (1)と(2)を$f', f'', \dots$に繰り返し適用すれば、$f$は$D(0, R)$上で何回でも複素微分可能であり、
$$
f^{(k)}(z) = \sum_{n=k}^\infty n(n-1)\cdots(n-k+1) c_n z^{n-k} \qquad (z \in D(0, R))
$$
が成り立つ。$z = 0$を代入すると$n = k$の項だけが残り、$f^{(k)}(0) = k!\, c_k$、すなわち$c_k = \frac{f^{(k)}(0)}{k!}$を得る。$\blacksquare$

定理 3.3 を手に入れた今、複素指数関数と複素三角関数をべき級数によって定義し、その基本性質を一挙に確立することができる。

<a id="def-3-3"></a>
> **定義 3.3（複素指数関数と複素三角関数）**
> すべての複素数$z \in \mathbb{C}$に対して収束半径が$+\infty$であるべき級数として、**複素指数関数**（complex exponential function）、**複素余弦関数**（complex cosine）、**複素正弦関数**（complex sine）をそれぞれ次のように定める：
>
> $$
> \exp(z) := \sum_{n=0}^\infty \frac{z^n}{n!}, \qquad \cos z := \sum_{n=0}^\infty \frac{(-1)^n}{(2n)!}z^{2n}, \qquad \sin z := \sum_{n=0}^\infty \frac{(-1)^n}{(2n + 1)!}z^{2n+1}.
> $$
>
> （$e^z := \exp(z)$とも書く。実数$x \in \mathbb{R}$に対しては微積分学で学んだ通常の実関数$e^x, \cos x, \sin x$のテイラー展開に一致する。）

これらのべき級数が実際に収束半径$+\infty$を持つことは、次のように初等的に確かめられる。任意の自然数$K \in \mathbb{N}$と$n \ge K$に対して$n! \ge K!\,K^{n-K} \ge K^{n-K}$ゆえ$\left(\frac{1}{n!}\right)^{1/n} \le K^{K/n - 1} \xrightarrow{n \to \infty} \frac{1}{K}$が成り立つ。したがって$\limsup_{n\to\infty}\left(\frac{1}{n!}\right)^{1/n} \le \frac{1}{K}$であり、$K \to \infty$とすれば上極限が$0$となり、<!--ref:holomorphic#thm-3-2|定理 3.2-->[定理 3.2](#thm-3-2)<!--/ref-->より収束半径$R = +\infty$を得る（$\cos z, \sin z$も各係数の絶対値が$\frac{1}{n!}$以下なので同様である）。よって<!--ref:holomorphic#thm-3-3|定理 3.3-->[定理 3.3](#thm-3-3)<!--/ref-->により$\exp(z), \cos z, \sin z$はいずれも**整関数**であり、項別微分によって
$$
\frac{d}{dz}\exp(z) = \exp(z), \qquad \frac{d}{dz}\cos z = -\sin z, \qquad \frac{d}{dz}\sin z = \cos z
$$
を満たす。ここから<!--ref:holomorphic#prop-3-1|命題 3.1-->[命題 3.1](#prop-3-1)<!--/ref-->を使うと、複素指数関数の最も重要な性質である加法定理と無零点性が驚くほど鮮やかに証明できる。

<a id="prop-3-2"></a>
> **命題 3.2（複素指数関数の基本性質とオイラーの公式）**
> すべての複素数$z, w \in \mathbb{C}$および$x, y \in \mathbb{R}$に対して、次が成り立つ：
>
> 1. **指数法則と無零点性**：$\exp(z + w) = \exp(z)\exp(w)$、$\exp(0) = 1$、$\exp(-z) = \frac{1}{\exp(z)}$、および$\exp(z) \ne 0$。
> 2. **オイラーの公式**（Euler's formula）：$\exp(iz) = \cos z + i\sin z$、および$\cos z = \frac{e^{iz} + e^{-iz}}{2}$、$\sin z = \frac{e^{iz} - e^{-iz}}{2i}$。とくに$z = x + iy$に対して
>
>    $$
>    e^{x + iy} = e^x(\cos y + i\sin y), \qquad \lvert e^{x+iy}\rvert = e^x.
>    $$
>
> 3. **周期性**：$\exp(z) = 1 \iff z = 2\pi i k\ (k \in \mathbb{Z})$。したがって$\exp(z) = \exp(w) \iff z - w \in 2\pi i\mathbb{Z}$。

**証明.** **(1)** 任意の複素定数$c \in \mathbb{C}$を固定し、整関数$h(z) := \exp(z)\exp(c - z)$を考える。積の微分法則と連鎖律から
$$
h'(z) = \exp(z)\exp(c - z) + \exp(z)\bigl(-\exp(c - z)\bigr) = 0 \qquad (\forall z \in \mathbb{C})
$$
となる。$\mathbb{C}$は領域であるから<!--ref:holomorphic#prop-3-1|命題 3.1-->[命題 3.1](#prop-3-1)<!--/ref--> (1)により$h$は定数関数であり、$h(z) = h(0) = \exp(0)\exp(c) = \exp(c)$がすべての$z \in \mathbb{C}$で成り立つ。ここで$c = z + w$とおけば$\exp(z)\exp(w) = \exp(z + w)$が得られ、$w = -z$とおけば$\exp(z)\exp(-z) = \exp(0) = 1$となるため$\exp(z) \ne 0$かつ$\exp(-z) = 1/\exp(z)$が従う。

**(2)** $\exp(iz)$のべき級数は$\mathbb{C}$全域で絶対収束するので、偶数番目の項と奇数番目の項に分けることができる。$i^{2n} = (-1)^n$、$i^{2n+1} = i(-1)^n$であるから、
$$
\exp(iz) = \sum_{n=0}^\infty \frac{(-1)^n}{(2n)!}z^{2n} + i\sum_{n=0}^\infty \frac{(-1)^n}{(2n+1)!}z^{2n+1} = \cos z + i\sin z
$$
がすべての$z \in \mathbb{C}$で成り立つ。$z$を$-z$に置き換えて$\cos(-z) = \cos z$、$\sin(-z) = -\sin z$を用いれば$\exp(-iz) = \cos z - i\sin z$となり、辺々を足し引きして$\cos z = \frac{e^{iz} + e^{-iz}}{2}$、$\sin z = \frac{e^{iz} - e^{-iz}}{2i}$を得る。また$z = x + iy\ (x, y \in \mathbb{R})$では(1)より$e^{x+iy} = e^x e^{iy} = e^x(\cos y + i\sin y)$であり、$e^x > 0$と$\cos^2 y + \sin^2 y = 1$から$\lvert e^{x+iy}\rvert = e^x$である。

**(3)** $\exp(x + iy) = 1$ならば$\lvert e^{x+iy}\rvert = e^x = 1$より$x = 0$である。さらに$e^{iy} = \cos y + i\sin y = 1$より$\cos y = 1$かつ$\sin y = 0$、すなわち実数の三角関数の周期性から$y = 2\pi k\ (k \in \mathbb{Z})$、ゆえに$z = 2\pi i k$を得る。逆も明らかである。最後の主張は$\exp(z) = \exp(w) \iff \exp(z - w) = 1$から直ちに従う。$\blacksquare$

---

複素指数関数$w = e^z$が手に入ると、次はその逆関数である**複素対数**を定義したくなる。ところがここで、実数にはなかった複素平面特有の現象が現れる。実数では$e^x = y\ (y > 0)$の解$x = \log y$はただ1つだったが、複素平面では<!--ref:holomorphic#prop-3-2|命題 3.2-->[命題 3.2](#prop-3-2)<!--/ref--> (3)のとおり$e^{w + 2\pi i k} = e^w$であるため、$e^w = z\ (z \ne 0)$を満たす$w$は$2\pi i$の整数倍だけずれて無限個存在する。そこで、開集合上で連続（実は自動的に正則）になるようにその中から1つの値を一貫して選び取ったものを、複素対数の**枝**（branch）と呼ぶ。

<a id="def-3-4"></a>
> **定義 3.4（複素対数の枝と主値）**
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

ここで重要な疑問が3つ湧く。「そもそも$\mathbb{C} \setminus \{0\}$全体で連続な枝は作れないのか」「連続な枝はいつでも正則になるのか」「2つの枝はどこまで異なるのか」。次の定理がすべてに答える。

<a id="thm-3-4"></a>
> **定理 3.4（複素対数の枝の存在・正則性・一意性）**
> 1. 原点を除いた全平面$\mathbb{C} \setminus \{0\}$全体の上で定義された複素対数の枝は存在しない。
> 2. 領域$U \subset \mathbb{C} \setminus \{0\}$上の任意の連続な複素対数の枝$g\colon U \to \mathbb{C}$は、自動的に$U$上で正則であり、$g'(z) = \frac{1}{z}$を満たす。さらに同じ領域$U$上の2つの複素対数の枝$g_1, g_2$の差は、ある整数$k \in \mathbb{Z}$に対して定数$2\pi i k$に等しい。
> 3. スリット平面$U_0 = \mathbb{C} \setminus (-\infty, 0]$上の主値$\operatorname{Log} z$は$U_0$上の正則な複素対数の枝であり、$(\operatorname{Log} z)' = \frac{1}{z}$および$\lvert w\rvert < 1$でのべき級数展開
>
>    $$
>    \operatorname{Log}(1 + w) = \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n} w^n
>    $$
>
>    を満たす。同様に、任意の角$\alpha \in \mathbb{R}$に対して半直線$L_\alpha := \{r e^{i\alpha} : r \ge 0\}$を除いた領域$\mathbb{C} \setminus L_\alpha$上にも正則な複素対数の枝が存在する<!--mn:mn-3-6-->。
>
> ::: margin mn-3-6 | 予告 | 領域$\mathbb{C} \setminus L_\alpha$上にも正則な複素対数の枝が存在する
> さらに一般の「穴の開いていない領域（単連結領域）」に対しても常に正則な複素対数の枝が作れることは、§3.3で複素線積分を確立した直後の<!--ref:holomorphic#cor-3-1|系 3.1-->[系 3.1](#cor-3-1)<!--/ref-->で完全に証明します。
> :::

**証明.** **(2)** 先に一般性質(2)を示す。$g$は$U$上で連続かつ$\exp(g(z)) = z$を満たす。任意の$z_0 \in U$を固定し、$z \in U \setminus \{z_0\}$をとって$k := g(z) - g(z_0)$とおくと、$g$の連続性より$z \to z_0$で$k \to 0$である。またもし$k = 0$なら$\exp(g(z)) = \exp(g(z_0))$より$z = z_0$となって反するため、$z \ne z_0$では常に$k \ne 0$である。さらに
$$
\frac{z - z_0}{g(z) - g(z_0)} = \frac{\exp\bigl(g(z_0) + k\bigr) - \exp\bigl(g(z_0)\bigr)}{k} \xrightarrow{z \to z_0} \exp'\bigl(g(z_0)\bigr) = \exp\bigl(g(z_0)\bigr) = z_0 \ne 0
$$
が成り立つ（$\exp$の微分可能性と$k \to 0$の合成）。両辺の逆数をとれば$\lim_{z \to z_0}\frac{g(z) - g(z_0)}{z - z_0} = \frac{1}{z_0}$が存在する。よって$g$は$U$上で正則で$g'(z) = \frac{1}{z}$である。

また2つの枝$g_1, g_2$について、$\exp(g_1(z)) = z = \exp(g_2(z))$ゆえ<!--ref:holomorphic#prop-3-2|命題 3.2-->[命題 3.2](#prop-3-2)<!--/ref--> (3)から、各$z \in U$に対してある整数$k(z) \in \mathbb{Z}$が存在し$\frac{g_1(z) - g_2(z)}{2\pi i} = k(z)$となる。あるいは正則性から$(g_1 - g_2)'(z) = \frac{1}{z} - \frac{1}{z} = 0$であるから、<!--ref:holomorphic#prop-3-1|命題 3.1-->[命題 3.1](#prop-3-1)<!--/ref--> (1)により$g_1 - g_2$は領域$U$上で定数であり、その定数は$2\pi i k\ (k \in \mathbb{Z})$の形をとる。

**(3)** $z = x + iy \in U_0 = \mathbb{C} \setminus (-\infty, 0]$とおくと、$r := \lvert z\rvert = \sqrt{x^2 + y^2} > 0$かつ$z \notin (-\infty, 0]$ゆえ$r + x > 0$である（$x \le 0$でも$y \ne 0$なので$\sqrt{x^2+y^2} > \lvert x\rvert = -x$）。ここで半角の正接公式$\tan\frac{\theta}{2} = \frac{\sin\theta}{1 + \cos\theta}\ (\theta \in (-\pi, \pi))$を用いると、$\cos\theta = \frac{x}{r}$、$\sin\theta = \frac{y}{r}$に対して
$$
\operatorname{Arg}(x + iy) = 2\arctan\left(\frac{y}{\sqrt{x^2 + y^2} + x}\right) \in (-\pi, \pi)
$$
と明示的に表される。右辺は$\sqrt{x^2 + y^2} + x > 0$上での初等関数の合成ゆえ$U_0$上で連続であり、$\log\lvert z\rvert = \frac{1}{2}\log(x^2 + y^2)$も連続であるから、$\operatorname{Log} z$は$U_0$上で連続である。さらに$\exp(\operatorname{Log} z) = \lvert z\rvert(\cos\operatorname{Arg} z + i\sin\operatorname{Arg} z) = z$が成り立つため、$\operatorname{Log} z$は$U_0$上の複素対数の枝であり、(2)により正則で$(\operatorname{Log} z)' = \frac{1}{z}$を満たす。

べき級数展開については、開円板$D(0, 1)$上で$L(w) := \sum_{n=1}^\infty \frac{(-1)^{n-1}}{n}w^n$を考える。収束半径は$\limsup_{n\to\infty} n^{-1/n} = 1$より$R = 1$である。<!--ref:holomorphic#thm-3-3|定理 3.3-->[定理 3.3](#thm-3-3)<!--/ref-->から$L(w)$は$D(0, 1)$上で正則かつ$L'(w) = \sum_{n=1}^\infty (-1)^{n-1}w^{n-1} = \frac{1}{1+w}$となる。一方、$\lvert w\rvert < 1$のとき$\operatorname{Re}(1 + w) > 0$ゆえ$1 + w \in U_0$であり、$w \mapsto \operatorname{Log}(1 + w)$も$D(0, 1)$上で正則かつ導関数は$\frac{1}{1+w}$である。したがって$D(0, 1)$上で$\bigl(\operatorname{Log}(1+w) - L(w)\bigr)' = 0$となり、<!--ref:holomorphic#prop-3-1|命題 3.1-->[命題 3.1](#prop-3-1)<!--/ref--> (1)と$w = 0$での値$\operatorname{Log} 1 = 0 = L(0)$から$\operatorname{Log}(1+w) = L(w)$が従う。

一般の半直線$L_\alpha$に対しては、回転$z \mapsto e^{i(\pi - \alpha)}z$が$\mathbb{C} \setminus L_\alpha$を$U_0$へ移すことに着目して$g_\alpha(z) := \operatorname{Log}\bigl(e^{i(\pi - \alpha)}z\bigr) - i(\pi - \alpha)$とおけば、$g_\alpha$は$\mathbb{C} \setminus L_\alpha$上で連続（かつ正則）であり、$\exp(g_\alpha(z)) = e^{i(\pi - \alpha)}z \cdot e^{-i(\pi - \alpha)} = z$を満たす。

**(1)** もし$\mathbb{C} \setminus \{0\}$全体に連続な枝$g$が存在したと仮定する。任意の$\theta \in (-\pi, \pi)$について$e^{i\theta} \in U_0$ゆえ、連続領域$U_0$上で(2)を$g$と$\operatorname{Log}$に適用すると、ある定数$k \in \mathbb{Z}$が存在して$g(e^{i\theta}) = i\theta + 2\pi i k\ (\forall \theta \in (-\pi, \pi))$となる。$g$の点$-1 \in \mathbb{C} \setminus \{0\}$における連続性から、$\theta \to \pi - 0$の極限は$i\pi + 2\pi i k$に、$\theta \to -\pi + 0$の極限は$-i\pi + 2\pi i k$に一致しなければならず、$g(-1) = i\pi + 2\pi i k = -i\pi + 2\pi i k$となって$2\pi i = 0$という矛盾が生じる。$\blacksquare$

これで、実軸から複素平面へ漕ぎ出すための核心である**複素べき**$a^s$（特に$n^{-s}$）を、一点の曖昧さもなく定義できる。

<a id="def-3-5"></a>
> **定義 3.5（複素べき$a^s$および$z^s$）**
> 1. 正の実数$a > 0$と任意の複素数$s \in \mathbb{C}$に対して、**複素べき**（complex power）を
>
>    $$
>    a^s := \exp(s \log a)
>    $$
>
>    と定義する（ただし$\log a \in \mathbb{R}$は正の実数に対する標準的な実自然対数であり、$\operatorname{Log} a = \log a$に等しい）。
> 2. より一般に、領域$U \subset \mathbb{C} \setminus \{0\}$上で複素対数の枝$g(z)$を選んだとき、$z \in U$と$s \in \mathbb{C}$に対して枝$g$に基づく複素べきを$z^s := \exp(s g(z))$と定義する（とくに断りのない限り、$z \in \mathbb{C} \setminus (-\infty, 0]$上で主値$\operatorname{Log} z$を用いた$z^s = \exp(s\operatorname{Log} z)$を**主値**という）。

<a id="prop-3-3"></a>
> **命題 3.3（正底の複素べき$a^s$とディリクレ項$n^{-s}$の性質）**
> 任意の正の実数$a, b > 0$および複素数$s, s_1, s_2 \in \mathbb{C}$（$s = \sigma + it,\ \sigma, t \in \mathbb{R}$）に対して、次が成り立つ：
>
> 1. **整関数性と導関数**：写像$s \mapsto a^s$は$\mathbb{C}$上の整関数であり、$\frac{d}{ds}(a^s) = (\log a) a^s$を満たす。
> 2. **指数法則**：$a^{s_1 + s_2} = a^{s_1}a^{s_2}$、$a^{-s} = \frac{1}{a^s}$、$(ab)^s = a^s b^s$、および$(a^{s_1})^{s_2}$は一般の複素数$s_1$については枝の選択に依存し得るが、実数$r \in \mathbb{R}$に対しては$(a^r)^s = a^{rs}$が常に成り立つ。
> 3. **振幅と回転の分離**：$a^s = a^\sigma e^{it\log a} = a^\sigma\bigl(\cos(t\log a) + i\sin(t\log a)\bigr)$であり、とくに絶対値は
>
>    $$
>    \lvert a^s\rvert = a^\sigma = a^{\operatorname{Re}(s)}
>    $$
>
>    を満たす。ゆえにゼータ級数の各項は$n^{-s} = n^{-\sigma} e^{-it\log n}$、$\lvert n^{-s}\rvert = n^{-\operatorname{Re}(s)}$となる。

**証明.** **(1)** $s \mapsto s\log a$は整関数であり、$\exp$も整関数であるから、合成関数$s \mapsto \exp(s\log a)$は連鎖律により整関数で、導関数は$\exp'(s\log a) \cdot \log a = (\log a)a^s$である。

**(2)** <!--ref:holomorphic#prop-3-2|命題 3.2-->[命題 3.2](#prop-3-2)<!--/ref--> (1)より、
$$
\begin{aligned}
a^{s_1 + s_2} &= \exp\bigl((s_1 + s_2)\log a\bigr) = \exp(s_1\log a + s_2\log a) = \exp(s_1\log a)\exp(s_2\log a) = a^{s_1}a^{s_2}, \\
(ab)^s &= \exp\bigl(s\log(ab)\bigr) = \exp(s\log a + s\log b) = \exp(s\log a)\exp(s\log b) = a^s b^s
\end{aligned}
$$
が成り立つ。$s_1 = s,\ s_2 = -s$とおけば$a^{-s} = \frac{1}{a^s}$である。さらに$r \in \mathbb{R}$なら$a^r = \exp(r\log a) > 0$ゆえ実対数$\log(a^r) = r\log a$がそのまま使え、$(a^r)^s = \exp(s\log(a^r)) = \exp(rs\log a) = a^{rs}$となる（一般の複素底$z_1, z_2$に対する主値では、$\operatorname{Log}(z_1 z_2) - \operatorname{Log} z_1 - \operatorname{Log} z_2$が$\pm 2\pi i$だけずれ得るため$(z_1 z_2)^s = z_1^s z_2^s$が破れることがある。具体例は<!--ex:holomorphic#exr-3-2|問題 {n}.2-->[問題 3.2](../exercises/ex03.md#exr-3-2)<!--/ex-->で調べる）。

**(3)** $s = \sigma + it$に対して$a^s = \exp(\sigma\log a + it\log a) = e^{\sigma\log a}e^{it\log a} = a^\sigma\bigl(\cos(t\log a) + i\sin(t\log a)\bigr)$であり、<!--ref:holomorphic#prop-3-2|命題 3.2-->[命題 3.2](#prop-3-2)<!--/ref--> (2)より$\lvert a^s\rvert = e^{\sigma\log a} = a^\sigma$を得る。$a = n$、$s$を$-s = -\sigma - it$に置き換えれば$n^{-s} = n^{-\sigma}e^{-it\log n}$および$\lvert n^{-s}\rvert = n^{-\sigma}$が得られる。$\blacksquare$

ここで立ち止まって、この式$n^{-s} = n^{-\sigma}e^{-it\log n}$の美しさを味わっておこう。実部$\sigma$は$n^{-\sigma}$という「ベクトルの長さ（減衰の強さ）」だけを決め、虚部$t$は$e^{-it\log n}$という「長さ$1$の回転角（対数軸上の波の位相）」だけを決める。$n = 1, 2, 3, \dots$と足し合わせる操作は、複素平面上で長さが縮みながらくるくると向きを変える矢印を次々に繋いでいく作業にほかならない。

<a id="fig-03-01"></a>
::: figure fig-03-01 対話型図解 3.1：$n^{-\sigma - it}$の回転ベクトルとDomain Coloring入門（未実装）
実部$\sigma$と虚部$t$のスライダーを動かしながら、$n = 1, 2, 3, \dots$に対応するベクトル$n^{-\sigma - it}$が長さ$n^{-\sigma}$・偏角$-t\log n$で折れ曲がりつつ和$\sum_{n=1}^N n^{-s}$を描く様子と、複素関数の偏角を色相・絶対値を明度で可視化するDomain Coloringの仕組みを体験する図解（未実装）。
:::

---

<a id="sec-3-3"></a>
## §3.3 複素線積分とコーシーの積分定理——特異点を跨がない限り積分路は自由に動かせる

::: prereq
### 定義 3.1・定義 3.2（開集合・領域・正則関数） | <!--ref:holomorphic#def-3-2|第{n}章 §{n}.1 定義 {n}.2-->[第3章 §3.1 定義 3.2](#def-3-2)<!--/ref-->
領域の定義と正則関数の定義。

### 命題 3.2・定理 3.4（複素指数関数と複素対数の枝） | <!--ref:holomorphic#thm-3-4|第{n}章 §{n}.2 定理 {n}.4-->[第3章 §3.2 定理 3.4](#thm-3-4)<!--/ref-->
$\exp(z)$の周期性と、スリット平面および半直線を除いた領域上の複素対数の枝の存在。
:::

実数上のリーマン積分を複素平面の曲線上に拡張しよう。実変数$t \in [a, b]$の複素数値関数$\phi(t) = u(t) + iv(t)$（$u, v$は区間$[a, b]$上で区分的連続な実数値関数）の積分は、実部と虚部を別々に積分して
$$
\int_a^b \phi(t)\,dt := \int_a^b u(t)\,dt + i\int_a^b v(t)\,dt
$$
と定義する。すると積分の線形性に加え、次の基本不等式（複素積分の三角不等式）が成り立つ：
$$
\left\lvert \int_a^b \phi(t)\,dt\right\rvert \le \int_a^b \lvert \phi(t)\rvert\,dt.
$$
念のため1行で確かめておこう。$I := \int_a^b \phi(t)\,dt$とおくとき、$I = 0$なら自明であり、$I \ne 0$なら偏角を揃える単位複素数$\alpha := \frac{\overline{I}}{\lvert I\rvert}$（$\lvert \alpha\rvert = 1$かつ$\alpha I = \lvert I\rvert \in \mathbb{R}$）を掛けて実部をとると、
$$
\left\lvert \int_a^b \phi(t)\,dt\right\rvert = \alpha \int_a^b \phi(t)\,dt = \operatorname{Re}\int_a^b \alpha\phi(t)\,dt = \int_a^b \operatorname{Re}\bigl(\alpha\phi(t)\bigr)\,dt \le \int_a^b \lvert \alpha\phi(t)\rvert\,dt = \int_a^b \lvert \phi(t)\rvert\,dt
$$
となる。この「偏角を回転させて実部へ落とす」技巧は複素解析で頻繁に使うので覚えておくとよい。

<a id="def-3-6"></a>
> **定義 3.6（区分的$C^1$級曲線・弧長・複素線積分）**
> 1. 有界閉区間$[a, b]\ (a < b)$上の連続写像$\gamma\colon [a, b] \to \mathbb{C}$について、分割$a = t_0 < t_1 < \dots < t_m = b$が存在し、各小区間$[t_{j-1}, t_j]$上で$\gamma$の制限が$C^1$級（両端点では片側導関数が存在し連続）であるとき、$\gamma$を**区分的$C^1$級曲線**（piecewise $C^1$ curve）という。このとき$\gamma$の**弧長**（arc length）を
>
>    $$
>    L(\gamma) := \int_a^b \lvert \gamma'(t)\rvert\,dt = \sum_{j=1}^m \int_{t_{j-1}}^{t_j} \lvert \gamma'(t)\rvert\,dt
>    $$
>
>    と定める。さらに$\gamma(a) = \gamma(b)$のとき$\gamma$を**閉曲線**（closed curve）または**周回路**（contour）という。
> 2. 曲線$\gamma\colon [a, b] \to \mathbb{C}$の像（集合$\gamma([a, b])$）を含む集合上で定義された連続関数$f$に対して、$\gamma$に沿う$f$の**複素線積分**（complex line integral）を
>
>    $$
>    \int_\gamma f(z)\,dz := \int_a^b f\bigl(\gamma(t)\bigr)\gamma'(t)\,dt = \sum_{j=1}^m \int_{t_{j-1}}^{t_j} f\bigl(\gamma(t)\bigr)\gamma'(t)\,dt
>    $$
>
>    と定義する。
> 3. 代表的な曲線として、$z_1, z_2 \in \mathbb{C}$を結ぶ線分$[z_1, z_2]$（$\gamma(t) = (1-t)z_1 + t z_2,\ t \in [0, 1]$）、正の向き（反時計回り）の円周$C(z_0, r)$（$\gamma(t) = z_0 + r e^{it},\ t \in [0, 2\pi]$）、および3頂点$z_1, z_2, z_3$の張る閉三角形$\Delta$の正の向きの境界$\partial\Delta := [z_1, z_2] + [z_2, z_3] + [z_3, z_1]$をよく用いる<!--mn:mn-3-7-->。
>
> ::: margin mn-3-7 | 記法の補足 | 境界$\partial\Delta := [z_1, z_2] + [z_2, z_3] + [z_3, z_1]$
> 2つの曲線$\gamma_1\colon [a_1, b_1] \to \mathbb{C}$と$\gamma_2\colon [a_2, b_2] \to \mathbb{C}$が$\gamma_1(b_1) = \gamma_2(a_2)$を満たすとき、順に辿る連結曲線を$\gamma_1 + \gamma_2$と書き、向きを逆にした曲線を$-\gamma$（パラメータ$t \mapsto \gamma(a+b-t)$）と書きます。
>
> また実線の積分と異なり、複素線積分$\int_\gamma f(z)\,dz$には重み$\gamma'(t)$が掛かっています（1形式の積分です）。
> :::

<a id="lem-3-2"></a>
> **補題 3.2（複素線積分の基本性質・原始関数・ML評価）**
> 区分的$C^1$級曲線$\gamma\colon [a, b] \to \mathbb{C}$とその像の上で連続な関数$f, g$に対して、次が成り立つ。
>
> 1. **線形性・連結・逆向き・パラメータ変換不変性**：任意の$\alpha, \beta \in \mathbb{C}$に対して$\int_\gamma (\alpha f + \beta g)\,dz = \alpha\int_\gamma f\,dz + \beta\int_\gamma g\,dz$が成り立つ。また$\int_{\gamma_1 + \gamma_2} f\,dz = \int_{\gamma_1} f\,dz + \int_{\gamma_2} f\,dz$、$\int_{-\gamma} f\,dz = -\int_\gamma f\,dz$であり、微分可能な全単射$\tau\colon [c, d] \to [a, b]$（$\tau' > 0$）による向きを保つパラメータ付け替え$\widetilde{\gamma} = \gamma \circ \tau$に対して$\int_{\widetilde{\gamma}} f\,dz = \int_\gamma f\,dz$である。
> 2. **原始関数による微積分学の基本定理**：開集合$\Omega \supset \gamma([a, b])$上で正則な関数$F$が$F'(z) = f(z)\ (\forall z \in \Omega)$を満たすとき（このような$F$を$f$の**原始関数**、antiderivativeという）、
>
>    $$
>    \int_\gamma f(z)\,dz = F\bigl(\gamma(b)\bigr) - F\bigl(\gamma(a)\bigr)
>    $$
>
>    が成り立つ。とくに$\gamma$が閉曲線ならば$\int_\gamma f(z)\,dz = 0$である。
> 3. **円周上のべき積分**：任意の$z_0 \in \mathbb{C}$、$r > 0$、および整数$n \in \mathbb{Z}$に対して、正の向きの円周$C(z_0, r)$上で
>
>    $$
>    \int_{C(z_0, r)} (z - z_0)^n\,dz = \begin{cases} 2\pi i & (n = -1), \\ 0 & (n \in \mathbb{Z} \setminus \{-1\}). \end{cases}
>    $$
>
> 4. **ML評価（M-L inequality）**：曲線$\gamma$上のすべての点$z \in \gamma([a, b])$で$\lvert f(z)\rvert \le M$が成り立つならば、
>
>    $$
>    \left\lvert \int_\gamma f(z)\,dz\right\rvert \le M L(\gamma)
>    $$
>
>    が成り立つ。とくに連続関数列$\{f_n\}$が像$\gamma([a, b])$上で$f$に一様収束するならば、$\lim_{n\to\infty}\int_\gamma f_n(z)\,dz = \int_\gamma f(z)\,dz$（項別積分）が成り立つ。

**証明.** **(1)** 積分の線形性と置換積分$\int_c^d f(\gamma(\tau(u)))\gamma'(\tau(u))\tau'(u)\,du = \int_a^b f(\gamma(t))\gamma'(t)\,dt$（小区間ごと）から直ちに従う。

**(2)** 各小区間$[t_{j-1}, t_j]$上で合成関数$t \mapsto F(\gamma(t))$は連続かつ微分の連鎖律（定義より$F(\gamma(t+h)) - F(\gamma(t)) = F'(\gamma(t))(\gamma(t+h) - \gamma(t)) + o(\lvert h\rvert)$を実部・虚部ごとに見ればよい）によって微分可能で、導関数は$F'(\gamma(t))\gamma'(t) = f(\gamma(t))\gamma'(t)$となる。よって微積分学の基本定理を実部・虚部ごとに適用して$\int_{t_{j-1}}^{t_j} f(\gamma(t))\gamma'(t)\,dt = F(\gamma(t_j)) - F(\gamma(t_{j-1}))$を得、$j = 1, \dots, m$について足し合わせると中間項が打ち消し合って$F(\gamma(b)) - F(\gamma(a))$となる。

**(3)** $\gamma(t) = z_0 + re^{it}\ (t \in [0, 2\pi])$とおくと$\gamma'(t) = ire^{it}$である。$n \ne -1$のときは$(z - z_0)^n$の原始関数$\frac{(z - z_0)^{n+1}}{n+1}$が$\mathbb{C} \setminus \{z_0\}$全体で存在するため(2)より積分は$0$になる（直接$\int_0^{2\pi} r^n e^{int} \cdot ire^{it}\,dt = \left[\frac{r^{n+1}e^{i(n+1)t}}{n+1}\right]_0^{2\pi} = 0$と計算してもよい）。$n = -1$のときは
$$
\int_{C(z_0, r)} \frac{dz}{z - z_0} = \int_0^{2\pi} \frac{ire^{it}}{re^{it}}\,dt = i\int_0^{2\pi} dt = 2\pi i
$$
となる。

**(4)** 上で証明した複素積分の三角不等式を各小区間$[t_{j-1}, t_j]$に適用すると、
$$
\left\lvert \int_\gamma f(z)\,dz\right\rvert \le \sum_{j=1}^m \left\lvert \int_{t_{j-1}}^{t_j} f(\gamma(t))\gamma'(t)\,dt\right\rvert \le \sum_{j=1}^m \int_{t_{j-1}}^{t_j} \lvert f(\gamma(t))\rvert\lvert \gamma'(t)\rvert\,dt \le M\sum_{j=1}^m \int_{t_{j-1}}^{t_j} \lvert \gamma'(t)\rvert\,dt = M L(\gamma)
$$
を得る。また$\varepsilon_n := \sup_{z \in \gamma([a, b])}\lvert f_n(z) - f(z)\rvert \to 0$ならば$\left\lvert \int_\gamma f_n\,dz - \int_\gamma f\,dz\right\rvert \le \varepsilon_n L(\gamma) \to 0$となる。$\blacksquare$

補題 3.2 (3)から、$\int_{\lvert z\rvert = r} \frac{dz}{z} = 2\pi i \ne 0$であることが分かった。つまり**囲んだ領域の中に「$1/z$のような特異点」があれば、閉曲線上の積分は$0$にはならない**。では逆に、領域の内部がくまなく正則で特異点が1つもなければ、どんな閉曲線で積分しても必ず$0$になるのではないか？——これが複素解析最大の柱である**コーシーの積分定理**である。

かつて**オーギュスタン＝ルイ・コーシー**（Augustin-Louis Cauchy）は、この定理をグリーンの定理（すなわち「$f'(z)$の連続性」を仮定した上での偏微分交換）によって証明した。しかし後に**エドゥアール・グルサ**（Édouard Goursat）は、三角形を4等分して無限に縮めていくだけで、**「$f'(z)$の連続性」すら仮定せず正則関数の定義だけから**次の基本補題が成り立つことを鮮やかに示した（[`[Gou1900]`](../references/bibliography.md#bib-gou1900)）。さらに後のコーシーの積分公式のために、「ただ1点$p$を除いて正則で、点$p$では連続である」という場合にも成り立つ拡張版を一緒に証明しておこう。

<a id="lem-3-3"></a>
> **補題 3.3（グルサの補題と1点例外版）**
> 1. **グルサの補題**（Goursat's lemma）：開集合$\Omega \subset \mathbb{C}$上で正則な関数$f\colon \Omega \to \mathbb{C}$と、閉三角形$\Delta$（3頂点$z_1, z_2, z_3$の凸包）であって$\Delta \subset \Omega$を満たすものに対して、
>
>    $$
>    \int_{\partial\Delta} f(z)\,dz = 0
>    $$
>
>    が成り立つ。
> 2. **1点例外版**：開集合$\Omega$内のある点$p \in \Omega$に対して、$f$が$\Omega$上で連続であり、かつ$\Omega \setminus \{p\}$上で正則であるとする。このときも$\Delta \subset \Omega$を満たすすべての閉三角形$\Delta$に対して$\int_{\partial\Delta} f(z)\,dz = 0$が成り立つ。

**証明.** **(1)** 三角形$\Delta_0 := \Delta$の周長を$L_0 := L(\partial\Delta_0)$とおき、$I_0 := \int_{\partial\Delta_0} f(z)\,dz$とおく。$\Delta_0$の3辺の中点を結んで4つの合同な小三角形$\Delta_0^{(1)}, \Delta_0^{(2)}, \Delta_0^{(3)}, \Delta_0^{(4)}$に分割すると、内部に追加された3本の中点線分はいずれも隣り合う小三角形の境界で逆向きに2回ずつ辿られて相殺するため、
$$
I_0 = \sum_{j=1}^4 \int_{\partial\Delta_0^{(j)}} f(z)\,dz
$$
が成り立つ。よって三角不等式から、4つの小三角形の中に少なくとも1つ、$\left\lvert \int_{\partial\Delta_0^{(j)}} f(z)\,dz\right\rvert \ge \frac{\lvert I_0\rvert}{4}$を満たすものが存在する。これを$\Delta_1$と名づける。この操作を帰納的に繰り返すと、減少列$\Delta_0 \supset \Delta_1 \supset \Delta_2 \supset \cdots$であって、各$n \ge 0$に対し
$$
L(\partial\Delta_n) = \frac{L_0}{2^n}, \qquad \operatorname{diam}(\Delta_n) = \frac{\operatorname{diam}(\Delta_0)}{2^n}, \qquad \left\lvert \int_{\partial\Delta_n} f(z)\,dz\right\rvert \ge \frac{\lvert I_0\rvert}{4^n}
$$
を満たすものが得られる（$\operatorname{diam}(\Delta_n) := \sup_{z, w \in \Delta_n}\lvert z - w\rvert$は最大辺の長さである）。

各$\Delta_n$は空でない有界閉集合（コンパクト集合）であり、直径が$0$へ収束しながら入れ子になっているため、共通部分$\bigcap_{n=0}^\infty \Delta_n$はただ1つの点$z_* \in \Delta_0 \subset \Omega$を含む<!--mn:mn-3-8-->。$f$は$z_*$で複素微分可能であるから、定義より$f(z) = f(z_*) + f'(z_*)(z - z_*) + \eta(z)(z - z_*)$（ただし$\lim_{z \to z_*}\eta(z) = 0$）と表せる。任意の$\varepsilon > 0$をとると、ある$\delta > 0$が存在して$\lvert z - z_*\rvert < \delta$（$z \in \Omega$）ならば$\lvert \eta(z)\rvert < \varepsilon$となる。十分大きい$n$を選んで$\operatorname{diam}(\Delta_n) < \delta$とすれば、すべての$z \in \Delta_n$に対して$\lvert z - z_*\rvert \le \operatorname{diam}(\Delta_n) < \delta$ゆえ$\lvert \eta(z)\rvert < \varepsilon$が成り立つ。

::: margin mn-3-8 | 位相の補足 | 共通部分$\bigcap_{n=0}^\infty \Delta_n$はただ1つの点$z_* \in \Delta_0 \subset \Omega$を含む
各$\Delta_n$から1点$a_n \in \Delta_n$を選ぶと、$\Delta_0$は有界閉集合ゆえボルツァーノ＝ワイエルシュトラスの定理から収束部分列$a_{n_k} \to z_* \in \Delta_0$がとれます。

任意の$m$に対し$k$が十分大きければ$a_{n_k} \in \Delta_m$であり$\Delta_m$は閉集合なので、極限$z_* \in \Delta_m$となります。しかも$z, w \in \bigcap \Delta_n$なら$\lvert z - w\rvert \le \operatorname{diam}(\Delta_n) \to 0$ゆえ一点のみです。
:::

ここで定数関数$1$と1次関数$z$の原始関数はそれぞれ$z$と$\frac{z^2}{2}$であるため、<!--ref:holomorphic#lem-3-2|補題 3.2-->[補題 3.2](#lem-3-2)<!--/ref--> (2)より$\int_{\partial\Delta_n} f(z_*)\,dz = 0$および$\int_{\partial\Delta_n} f'(z_*)(z - z_*)\,dz = 0$である。したがって誤差項のみが残り、<!--ref:holomorphic#lem-3-2|補題 3.2-->[補題 3.2](#lem-3-2)<!--/ref--> (4)のML評価から
$$
\frac{\lvert I_0\rvert}{4^n} \le \left\lvert \int_{\partial\Delta_n} f(z)\,dz\right\rvert = \left\lvert \int_{\partial\Delta_n} \eta(z)(z - z_*)\,dz\right\rvert \le \varepsilon \cdot \operatorname{diam}(\Delta_n) \cdot L(\partial\Delta_n) = \varepsilon \cdot \frac{\operatorname{diam}(\Delta_0) L_0}{4^n}
$$
を得る。両辺に$4^n$を掛けると$\lvert I_0\rvert \le \varepsilon\,\operatorname{diam}(\Delta_0)L_0$となるが、$\varepsilon > 0$は任意であるため$I_0 = 0$が証明された。

**(2)** まず$p \notin \Delta$ならば、$\Delta \subset \Omega \setminus \{p\}$上では$f$は正則であるから(1)より直ちに$\int_{\partial\Delta} f(z)\,dz = 0$となる。次に$p \in \Delta$の場合を考える。閉三角形$\Delta$は有界閉集合ゆえ連続関数$f$は$\Delta$上で有界であり、$M := \sup_{z \in \Delta}\lvert f(z)\rvert < \infty$とおける。まず$p$が$\Delta$の頂点$z_1$に一致するとしよう（$p$が辺上にあるなら対角頂点と$p$を結び$\Delta$を2つの小三角形に、内部にあるなら3頂点と$p$を結んで3つの小三角形に分割すれば、いずれも境界の内部辺が逆向きに相殺し頂点に$p$を持つ場合へ帰着する）。任意の縮小率$\lambda \in (0, 1)$に対して、辺上の点$z_2' := (1-\lambda)z_1 + \lambda z_2$および$z_3' := (1-\lambda)z_1 + \lambda z_3$をとり、$\Delta$を小三角形$\widetilde{\Delta} := \operatorname{conv}\{z_1, z_2', z_3'\}$、および$p = z_1$を含まない2つの三角形$\Delta' := \operatorname{conv}\{z_2', z_2, z_3\}$と$\Delta'' := \operatorname{conv}\{z_2', z_3, z_3'\}$に分割する。すると内部の分割線分は相殺し、$\Delta', \Delta'' \subset \Omega \setminus \{p\}$上では(1)により積分が$0$になるため、
$$
\left\lvert \int_{\partial\Delta} f(z)\,dz\right\rvert = \left\lvert \int_{\partial\widetilde{\Delta}} f(z)\,dz\right\rvert \le M L(\partial\widetilde{\Delta}) = M \lambda L(\partial\Delta)
$$
を得る。$\lambda \in (0, 1)$は任意であるため$\lambda \to 0+$として$\int_{\partial\Delta} f(z)\,dz = 0$が従う。$\blacksquare$

グルサの補題が手に入ると、幾何学的に見通しの良い「星形領域」の上で正則関数が必ず原始関数を持つことが直ちに導かれ、**コーシーの積分定理**が確立される。

<a id="thm-3-5"></a>
> **定理 3.5（星形領域における原始関数の存在とコーシーの積分定理）**
> 領域$\Omega \subset \mathbb{C}$が**星形領域**（star-shaped domain）であるとは、ある中心点$c \in \Omega$が存在して、任意の$z \in \Omega$に対して線分$[c, z]$全体が$\Omega$に含まれることをいう（とくに開円板・半平面・開長方形・垂直帯などの凸領域はすべて星形領域であり、スリット平面$\mathbb{C} \setminus (-\infty, 0]$も$c = 1$を中心とする星形領域である）。
>
> 星形領域$\Omega$上で正則な関数$f$（あるいは1点$p \in \Omega$を除き正則で$\Omega$上で連続な関数$f$）に対して、次が成り立つ：
>
> 1. $\Omega$上に$f$の原始関数$F$が存在する（すなわち$F$は$\Omega$上で正則であり$F'(z) = f(z)$を満たす）。
> 2. **コーシーの積分定理**（Cauchy's integral theorem）：$\Omega$内の任意の区分的$C^1$級閉曲線$\gamma$に対して、
>
>    $$
>    \int_\gamma f(z)\,dz = 0.
>    $$

**証明.** **(1)** 星形の中心$c \in \Omega$を固定し、各$z \in \Omega$に対して
$$
F(z) := \int_{[c, z]} f(w)\,dw
$$
と定義する。任意の$z_0 \in \Omega$をとり、$D(z_0, r) \subset \Omega$となる半径$r > 0$を選ぶ。任意の$z \in D(z_0, r)$に対し、線分$[z_0, z]$は円板$D(z_0, r) \subset \Omega$に含まれ、さらに星形性より$[c, z_0]$も$[c, z]$も$\Omega$に含まれる。もっと強く、$[z_0, z]$上のすべての点$w$に対して線分$[c, w]$が$\Omega$に含まれるため、3頂点$c, z_0, z$が張る閉三角形$\Delta$全体が$\Omega$にすっぽり含まれる<!--mn:mn-3-9-->。

::: margin mn-3-9 | 幾何学的確認 | 3頂点$c, z_0, z$が張る閉三角形$\Delta$全体が$\Omega$にすっぽり含まれる
閉三角形$\Delta$の任意の点は、$t \in [0, 1]$と$w \in [z_0, z]$を用いて$(1-t)c + t w$と表されます。

$[z_0, z] \subset D(z_0, r) \subset \Omega$ゆえ$w \in \Omega$であり、$c$を中心とする星形性から線分$[c, w]$全体が$\Omega$に含まれるため、$\Delta \subset \Omega$が保証されます（$c, z_0, z$が同一直線上にある退化場合も線分積分の相殺から同じく$0$です）。
:::

したがって<!--ref:holomorphic#lem-3-3|補題 3.3-->[補題 3.3](#lem-3-3)<!--/ref-->（通常版または1点例外版）を$\Delta$に適用すると、
$$
F(z) - F(z_0) = \int_{[c, z]} f(w)\,dw - \int_{[c, z_0]} f(w)\,dw = \int_{[z_0, z]} f(w)\,dw
$$
が得られる。$z \ne z_0$として両辺から$f(z_0)(z - z_0) = \int_{[z_0, z]} f(z_0)\,dw$を引き、$z - z_0$で割って<!--ref:holomorphic#lem-3-2|補題 3.2-->[補題 3.2](#lem-3-2)<!--/ref--> (4)のML評価を適用すると、
$$
\left\lvert \frac{F(z) - F(z_0)}{z - z_0} - f(z_0)\right\rvert = \frac{1}{\lvert z - z_0\rvert}\left\lvert \int_{[z_0, z]} \bigl(f(w) - f(z_0)\bigr)\,dw\right\rvert \le \sup_{w \in [z_0, z]} \lvert f(w) - f(z_0)\rvert
$$
となる。$f$は$z_0$で連続であるため、右辺は$z \to z_0$で$0$に収束する。よって$F'(z_0) = f(z_0)$がすべての$z_0 \in \Omega$で成り立つ。

**(2)** (1)で得られた原始関数$F$に<!--ref:holomorphic#lem-3-2|補題 3.2-->[補題 3.2](#lem-3-2)<!--/ref--> (2)を適用すれば、任意の閉曲線$\gamma$に対して$\int_\gamma f(z)\,dz = F(\gamma(b)) - F(\gamma(a)) = 0$が直ちに従う。$\blacksquare$

ここで重要な確認をしておこう。スリット平面$\mathbb{C} \setminus (-\infty, 0]$は$c = 1$を中心とする星形領域であった。実際、任意の$z \in \mathbb{C} \setminus (-\infty, 0]$に対して、もし線分$[1, z]$上の点$(1-t) + tz$（$t \in (0, 1]$）が$(-\infty, 0]$に入ったとすれば、虚部が$0$ゆえ$\operatorname{Im}(z) = 0$、よって$z > 0$となり矛盾するからである。

さらに本書では、第II部・第III部・第IV部を通じて「長方形の積分路を横や縦にずらす」「分岐切断の周りを鍵穴型の路で回り込む」「大きな円弧やハンケル路を縮めたり膨らませたりする」といった**積分路の連続変形**を縦横無尽に使いこなす。その際、折れ角を持つ曲線どうしでも間に$C^2$級や$C^1$級の滑らかなホモトピーを仮定せずに済むよう、単に**連続写像によるホモトピー**のもとで線積分の不変性を証明しておこう。

<a id="thm-3-6"></a>
> **定理 3.6（周回路の連続変形定理と単連結領域）**
> 開集合$\Omega \subset \mathbb{C}$上で正則な関数$f\colon \Omega \to \mathbb{C}$を考える。
>
> 1. **ホモトピー不変性（閉曲線版）**：2つの区分的$C^1$級閉曲線$\gamma_0, \gamma_1\colon [0, 1] \to \Omega$の間に、連続写像$H\colon [0, 1] \times [0, 1] \to \Omega$が存在して、すべての$t, s \in [0, 1]$に対し
>
>    $$
>    H(t, 0) = \gamma_0(t), \qquad H(t, 1) = \gamma_1(t), \qquad H(0, s) = H(1, s)
>    $$
>
>    を満たすとする（すなわち$\gamma_0$と$\gamma_1$は$\Omega$内の閉曲線として**自由ホモトープ**、freely homotopicである）。このとき
>
>    $$
>    \int_{\gamma_0} f(z)\,dz = \int_{\gamma_1} f(z)\,dz
>    $$
>
>    が成り立つ。
> 2. **端点固定ホモトピー不変性**：2つの区分的$C^1$級曲線$\gamma_0, \gamma_1\colon [0, 1] \to \Omega$が同じ始点$z_0$と終点$z_1$を持ち、連続写像$H\colon [0, 1]^2 \to \Omega$が$H(t, 0) = \gamma_0(t)$、$H(t, 1) = \gamma_1(t)$、$H(0, s) = z_0$、$H(1, s) = z_1$を満たすときも、$\int_{\gamma_0} f(z)\,dz = \int_{\gamma_1} f(z)\,dz$が成り立つ。
> 3. **単連結領域**（simply connected domain）：領域$\Omega$内の任意の閉曲線$\gamma\colon [0, 1] \to \Omega$が$\Omega$内で一点$c \in \Omega$（定数曲線$t \mapsto c$）に自由ホモトープであるとき、$\Omega$を**単連結領域**という。単連結領域$\Omega$上の任意の正則関数$f$に対して、すべての閉曲線$\gamma$上で$\int_\gamma f(z)\,dz = 0$が成り立ち、したがって$\Omega$上には$f$の原始関数$F$が存在する。

**証明.** **(1)および(2)** まず写像$H\colon [0, 1]^2 \to \Omega$の像$K := H([0, 1]^2)$は、有界閉集合$[0, 1]^2$の連続像ゆえ$\Omega$内のコンパクト集合である。したがって$K$と$\mathbb{C} \setminus \Omega$の距離は正であり（もし$\Omega = \mathbb{C}$なら任意の$\delta_0 > 0$をとれる、そうでなければ連続関数$z \mapsto \inf_{w \in \mathbb{C} \setminus \Omega}\lvert z - w\rvert$が$K$上で最小値$\delta_0 > 0$をとる）、すべての点$z \in K$に対して$D(z, \delta_0) \subset \Omega$が成り立つ。

$H$はコンパクト集合$[0, 1]^2$上で連続ゆえ一様連続であるから、十分大きな自然数$N \in \mathbb{N}$を選べば、$\lvert t - t'\rvert \le \frac{1}{N}$かつ$\lvert s - s'\rvert \le \frac{1}{N}$なる任意の2点$(t, s), (t', s') \in [0, 1]^2$に対して$\lvert H(t, s) - H(t', s')\rvert < \delta_0$となる。格子点$t_j := \frac{j}{N},\ s_k := \frac{k}{N}\ (0 \le j, k \le N)$とおき、各格子点での像を$z_{j, k} := H(t_j, s_k)$と書く。

すると各小正方形$Q_{j, k} := [t_{j-1}, t_j] \times [s_{k-1}, s_k]$の像$H(Q_{j, k})$は、その左下の点の像$z_{j-1, k-1}$を中心とする開円板$D_{j, k} := D(z_{j-1, k-1}, \delta_0) \subset \Omega$に完全に含まれる。開円板$D_{j, k}$は凸ゆえ星形領域であるから、<!--ref:holomorphic#thm-3-5|定理 3.5-->[定理 3.5](#thm-3-5)<!--/ref--> (1)によって$D_{j, k}$上には$f$の原始関数$F_{j, k}$が存在する。これにより、任意の線分対・曲線対に対して「同じ円板$D_{j, k}$内に含まれる始点と終点が同じ曲線どうしは積分が等しい」ことが保証される。

まず各段$k \in \{0, 1, \dots, N\}$の横方向の折れ線$P_k := \sum_{j=1}^N [z_{j-1, k}, z_{j, k}]$を考えよう。

- $k = 0$と$\gamma_0$の比較：各区間$[t_{j-1}, t_j]$に沿う$\gamma_0$の部分曲線$\gamma_0|_{[t_{j-1}, t_j]}$と線分$[z_{j-1, 0}, z_{j, 0}]$はともに円板$D_{j, 1}$（$j=1,\dots,N$）に含まれ、始点$z_{j-1, 0}$と終点$z_{j, 0}$を共有するため、<!--ref:holomorphic#lem-3-2|補題 3.2-->[補題 3.2](#lem-3-2)<!--/ref--> (2)を$F_{j, 1}$に適用して積分値が等しい。全区間を足し合わせれば$\int_{\gamma_0} f\,dz = \int_{P_0} f\,dz$である。同様に$k = N$でも各小片が$D_{j, N}$に収まるため$\int_{\gamma_1} f\,dz = \int_{P_N} f\,dz$である。
- $P_{k-1}$と$P_k$の比較：各$1 \le k \le N$、$1 \le j \le N$に対し、4頂点$z_{j-1, k-1}, z_{j, k-1}, z_{j, k}, z_{j-1, k}$を結ぶ閉折れ線$\square_{j, k}$は$D_{j, k} \subset \Omega$に含まれるので、<!--ref:holomorphic#thm-3-5|定理 3.5-->[定理 3.5](#thm-3-5)<!--/ref--> (2)より$\int_{\square_{j, k}} f\,dz = 0$である。ここで$j = 1, \dots, N$について$\sum_{j=1}^N \int_{\square_{j, k}} f\,dz = 0$を足し合わせると、隣り合う正方形の内側の縦線分$[z_{j, k-1}, z_{j, k}]\ (1 \le j \le N-1)$は逆向きに相殺し、

  $$
  \int_{P_{k-1}} f\,dz - \int_{P_k} f\,dz + \int_{[z_{N, k-1}, z_{N, k}]} f\,dz - \int_{[z_{0, k-1}, z_{0, k}]} f\,dz = 0
  $$

  を得る。ここで(1)の閉曲線ホモトピーでは$z_{0, s} = z_{N, s}$ゆえ両端の縦線分$[z_{N, k-1}, z_{N, k}]$と$[z_{0, k-1}, z_{0, k}]$が一致して相殺し、(2)の端点固定ホモトピーでは$z_{0, k-1} = z_{0, k} = z_0$かつ$z_{N, k-1} = z_{N, k} = z_1$ゆえ両端の縦線分は長さ$0$で積分が$0$になる。いずれの場合も$\int_{P_{k-1}} f\,dz = \int_{P_k} f\,dz$がすべての$1 \le k \le N$で成り立つ。

以上を$k = 1, \dots, N$まで連鎖させれば、$\int_{\gamma_0} f\,dz = \int_{P_0} f\,dz = \int_{P_N} f\,dz = \int_{\gamma_1} f\,dz$が証明された。

**(3)** 定数曲線$\gamma_1(t) = c$に対する積分は$\gamma_1'(t) = 0$より$0$であるため、(1)から$\Omega$内の任意の閉曲線$\gamma$について$\int_\gamma f(z)\,dz = 0$が成り立つ。そこで基点$z_0 \in \Omega$を固定し、任意の$z \in \Omega$に対して、<!--ref:holomorphic#lem-3-1|補題 3.1-->[補題 3.1](#lem-3-1)<!--/ref-->により$z_0$と$z$を結ぶ区分的$C^1$級曲線$\alpha_z$を選んで$F(z) := \int_{\alpha_z} f(w)\,dw$と定義する。同じ2点を結ぶ別の曲線$\widetilde{\alpha}_z$を選ぶと$\alpha_z - \widetilde{\alpha}_z$は閉曲線ゆえ積分が$0$になり、$F(z)$の値は経路$\alpha_z$の選び方によらない。すると$z_0$に依存せず$F(z) - F(z_0) = \int_{[z_0, z]} f(w)\,dw$（十分近い$z$に対し）となるため、<!--ref:holomorphic#thm-3-5|定理 3.5-->[定理 3.5](#thm-3-5)<!--/ref--> (1)の後半と全く同じ評価で$F'(z) = f(z)$が示される。$\blacksquare$

ここで前節<!--ref:holomorphic#thm-3-4|定理 3.4-->[定理 3.4](#thm-3-4)<!--/ref-->で予告していた「一般の単連結領域における複素対数の枝の構成」が、たった数行の系として完結する。

<a id="cor-3-1"></a>
> **系 3.1（単連結領域における複素対数の枝と複素べきの存在）**
> $\Omega \subset \mathbb{C} \setminus \{0\}$を原点を含まない単連結領域とする。点$z_0 \in \Omega$と$e^{w_0} = z_0$を満たす$w_0 \in \mathbb{C}$を1つ選んで固定するとき、$\Omega$上にただ1つの正則な複素対数の枝$g\colon \Omega \to \mathbb{C}$であって$g(z_0) = w_0$を満たすものが存在し、
>
> $$
> g(z) = w_0 + \int_{z_0}^z \frac{dw}{w}
> $$
>
> で与えられる（積分は$z_0$から$z$への$\Omega$内の任意の区分的$C^1$級曲線に沿う線積分）。したがって任意の複素数$s \in \mathbb{C}$に対して$\Omega$上で正則な複素べき$z^s = \exp(s g(z))$が定まる。

**証明.** 関数$f(w) := \frac{1}{w}$は$\Omega \subset \mathbb{C} \setminus \{0\}$上で正則であるから、<!--ref:holomorphic#thm-3-6|定理 3.6-->[定理 3.6](#thm-3-6)<!--/ref--> (3)によって$g(z) := w_0 + \int_{z_0}^z \frac{dw}{w}$は経路に依らずに定まり、$\Omega$上で正則で$g'(z) = \frac{1}{z}$および$g(z_0) = w_0$を満たす。ここで関数$h(z) := z \exp\bigl(-g(z)\bigr)$を微分すると、
$$
h'(z) = \exp\bigl(-g(z)\bigr) + z\bigl(-g'(z)\bigr)\exp\bigl(-g(z)\bigr) = \exp\bigl(-g(z)\bigr)\left(1 - z\cdot\frac{1}{z}\right) = 0
$$
となる。<!--ref:holomorphic#prop-3-1|命題 3.1-->[命題 3.1](#prop-3-1)<!--/ref--> (1)より$h$は$\Omega$上で定数であり、$h(z) = h(z_0) = z_0 e^{-w_0} = 1$、すなわち$\exp(g(z)) = z$がすべての$z \in \Omega$で成り立つ。一意性は<!--ref:holomorphic#thm-3-4|定理 3.4-->[定理 3.4](#thm-3-4)<!--/ref--> (2)と$g(z_0) = w_0$から従う。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：本書を貫く3大周回路——長方形路・鍵穴路・ハンケル路
<!--ref:holomorphic#thm-3-6|定理 3.6-->[定理 3.6](#thm-3-6)<!--/ref-->が保証する「特異点を跨がない限り積分値は変わらない」という原理は、本書でこれから登場するほぼすべての複素積分の計算を支えます。とくに次の**3つの標準周回路**は、あとの章で何度も主役になるため、いま名前のイメージを掴んでおきましょう。

1. **長方形周回路（rectangle contour）**

   横幅$[-R, R]$の上下を水平線分で結んだ長方形（あるいは垂直帯$\sigma_1 \le \operatorname{Re}(s) \le \sigma_2$の左右を水平辺で結んだ長方形）です。<!--ch:fourier-->[第7章](../outline.md#ch-fourier)<!--/ch-->のガウス自己双対性（<!--ex:holomorphic#exr-3-3|問題 {n}.3-->[問題 3.3](../exercises/ex03.md#exr-3-3)<!--/ex-->で先取りします）や<!--ch:explicit-formula-->[第9章](../outline.md#ch-explicit-formula)<!--/ch-->の明示公式では、長方形を閉じた積分が$0$（または内部の留数の和）になることを使い、上下または左右の辺を無限遠へ飛ばして積分路を平行移動します。
2. **鍵穴周回路（keyhole contour）**

   複素べき$z^s$や$\log z$のように負の実軸（または正の実軸）に分岐切断がある関数を扱うとき、原点周りの小円$\lvert z\rvert = \varepsilon$と大円$\lvert z\rvert = R$の間を切断の上岸と下岸の2本の線分で繋いだ「鍵穴型」の閉曲線をとります。スリット平面内で切断を跨がずに一周でき、上岸と下岸の対数の差$2\pi i$を取り出せるため、<!--ch:residues-->[第4章](../outline.md#ch-residues)<!--/ch-->のオイラーの反射積分などで活躍します。
3. **ハンケル路（Hankel contour）**

   19世紀の数学者**ヘルマン・ハンケル**（Hermann Hankel）が導入した、$+\infty$から実軸の上側を通り、原点周りを小さな円周$\lvert w\rvert = r$で反時計回りに回って再び$+\infty$へ戻る開いた経路$\mathcal{H}$です。これは<!--ch:continuation-->[第5章](../outline.md#ch-continuation)<!--/ch-->でリーマンゼータ関数$\zeta(s)$を$s = 1$の壁を越えて全平面へ解析接続し、さらに<!--ch:riemann-1859-->[第10章](../outline.md#ch-riemann-1859)<!--/ch-->でリーマンの1859年論文を読み解く際の決定的な道具になります。

   形式的には無限長ですが、厳密には任意に大きな$R > 0$と任意の正半径$r > 0$で打ち切った有限長方形（または鍵穴路）に対し、定理 3.6 を適用することで「半径$r$を小さくしても大きくしても（他の特異点を跨がない限り）積分の値は変わらない」ことを保証し、その後$R \to \infty$の極限をとって扱います。
:::

<a id="fig-03-02"></a>
::: figure fig-03-02 対話型図解 3.2：特異点を跨がない周回路の連続変形（未実装）
複素平面上に1つまたは複数の特異点（極）を配置し、閉曲線$\gamma$の制御点をドラッグして自由に変形しながら、特異点を跨がない限り周回積分$\int_\gamma f(z)\,dz$の実部・虚部が完全に不変に保たれる様子、および長方形路・鍵穴路・ハンケル路の形状プリセットを比較できる図解（未実装）。
:::

---

<a id="sec-3-4"></a>
## §3.4 コーシーの積分公式と一致の定理——局所が全体を縛り上げ、$\zeta(s)$が壁を越える

::: prereq
### 定理 2.1・定理 2.2・定理 2.4・定理 2.6（実変数ゼータ関数の諸性質） | <!--ref:zeta-euler#thm-2-6|第{n}章 §{n}.5 定理 {n}.6-->[第2章 §2.5 定理 2.6](./ch02-zeta-and-euler-product.md#thm-2-6)<!--/ref-->
実数$s > 1$におけるディリクレ級数の性質・オイラー積・対数微分、および$s > 0$への積分表示$\frac{s}{s-1} - s\int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx$。

### 定理 3.2・定理 3.3（べき級数の収束と正則性） | <!--ref:holomorphic#thm-3-3|第{n}章 §{n}.2 定理 {n}.3-->[第3章 §3.2 定理 3.3](#thm-3-3)<!--/ref-->
収束円板内でのべき級数の正則性・項別微分および係数公式。

### 補題 3.2・補題 3.3・定理 3.5・定理 3.6（線積分・グルサの補題・コーシーの積分定理） | <!--ref:holomorphic#thm-3-6|第{n}章 §{n}.3 定理 {n}.6-->[第3章 §3.3 定理 3.6](#thm-3-6)<!--/ref-->
ML評価、1点例外版グルサの補題、星形領域でのコーシーの積分定理、および周回路のホモトピー不変性。
:::

コーシーの積分定理が「中を見ずに一周すると$0$になる」定理だとすれば、次の**コーシーの積分公式**は**「境界を一周する値を知るだけで、内側の任意の点の値が完全に再現できてしまう」**という魔法のような再現公式である。ここから、正則関数の「無限回微分可能性」「べき級数展開可能性」「一致の定理」が怒涛のように流れ出す。

<a id="thm-3-7"></a>
> **定理 3.7（コーシーの積分公式）**
> 開集合$\Omega \subset \mathbb{C}$上で正則な関数$f\colon \Omega \to \mathbb{C}$と、閉円板$\overline{D(z_0, r)} \subset \Omega$（$r > 0$）をとる。このとき開円板内部の任意の点$z \in D(z_0, r)$に対して、**コーシーの積分公式**（Cauchy's integral formula）
>
> $$
> f(z) = \frac{1}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{w - z}\,dw
> $$
>
> が成り立つ（$C(z_0, r)$は正の向きの円周）。とくに$z = z_0$とおけば**平均値の性質**（mean value property）
>
> $$
> f(z_0) = \frac{1}{2\pi}\int_0^{2\pi} f\bigl(z_0 + re^{i\theta}\bigr)\,d\theta
> $$
>
> が得られる。

**証明.** 点$z \in D(z_0, r)$を固定する。$\overline{D(z_0, r)}$はコンパクト集合であり$\Omega$は開集合であるから、ある$R > r$が存在して$D(z_0, R) \subset \Omega$となる。そこで補助関数$g\colon D(z_0, R) \to \mathbb{C}$を
$$
g(w) := \begin{cases} \dfrac{f(w) - f(z)}{w - z} & (w \ne z), \\[1ex] f'(z) & (w = z) \end{cases}
$$
と定義しよう。すると$g$は$D(z_0, R) \setminus \{z\}$上で商の法則により正則であり、さらに$f$の点$z$での複素微分可能性$\lim_{w \to z}\frac{f(w) - f(z)}{w - z} = f'(z)$により点$z$でも連続である。すなわち$g$は**1点$z$を除いて正則かつ$D(z_0, R)$全体で連続**である！

開円板$D(z_0, R)$は星形領域であるから、1点例外版グルサの補題に基づく<!--ref:holomorphic#thm-3-5|定理 3.5-->[定理 3.5](#thm-3-5)<!--/ref--> (2)を$D(z_0, R)$上の$g$と閉曲線$C(z_0, r) \subset D(z_0, R)$に適用すると、
$$
0 = \int_{C(z_0, r)} g(w)\,dw = \int_{C(z_0, r)} \frac{f(w)}{w - z}\,dw - f(z)\int_{C(z_0, r)} \frac{dw}{w - z}
$$
を得る。ここで$\int_{C(z_0, r)} \frac{dw}{w - z}$を計算しよう。$z \in D(z_0, r)$なので、$\lvert w - z_0\rvert = r$上では$\left\lvert \frac{z - z_0}{w - z_0}\right\rvert = \frac{\lvert z - z_0\rvert}{r} < 1$ゆえ等比級数
$$
\frac{1}{w - z} = \frac{1}{(w - z_0)\left(1 - \frac{z - z_0}{w - z_0}\right)} = \sum_{n=0}^\infty \frac{(z - z_0)^n}{(w - z_0)^{n+1}}
$$
が$w \in C(z_0, r)$上で一様に収束する！ したがって<!--ref:holomorphic#lem-3-2|補題 3.2-->[補題 3.2](#lem-3-2)<!--/ref--> (4)の項別積分と(3)の円周上のべき積分により、
$$
\int_{C(z_0, r)} \frac{dw}{w - z} = \sum_{n=0}^\infty (z - z_0)^n \int_{C(z_0, r)} \frac{dw}{(w - z_0)^{n+1}} = 2\pi i
$$
となる。これを上の式に代入すれば$2\pi i f(z) = \int_{C(z_0, r)} \frac{f(w)}{w - z}\,dw$が得られる。$z = z_0$とおき$w = z_0 + re^{i\theta},\ dw = ire^{i\theta}\,d\theta$を代入すれば平均値の性質も直ちに従う。$\blacksquare$

いまの証明の最後の等比級数展開を$\frac{1}{w - z}$だけでなく$\frac{f(w)}{w - z}$全体に適用すれば、**「たった1回複素微分可能（正則）な関数は、実は自動的にべき級数で表され（解析的であり）、したがって無限回微分可能である」**という複素解析最大の奇跡が証明される。実解析の世界では$1$回微分可能でも$2$回微分できない関数が山ほどあることを思えば、これは驚異的な飛躍である。

<a id="thm-3-8"></a>
> **定理 3.8（正則関数の解析性・高階導関数の積分公式・コーシーの評価式）**
> 開集合$\Omega \subset \mathbb{C}$上で正則な関数$f\colon \Omega \to \mathbb{C}$と、$D(z_0, R) \subset \Omega$（$R > 0$）を満たす任意の開円板をとる。
>
> 1. **べき級数展開可能性（解析性、analyticity）**：$f$は$D(z_0, R)$全体において収束するべき級数
>
>    $$
>    f(z) = \sum_{n=0}^\infty c_n(z - z_0)^n \qquad \bigl(z \in D(z_0, R)\bigr)
>    $$
>
>    として一意に表される。したがって$f$は$\Omega$上で無限回複素微分可能であり、すべての導関数$f^{(n)}$もまた$\Omega$上で正則である。
> 2. **高階導関数の積分公式**：任意の$0 < r < R$（すなわち$\overline{D(z_0, r)} \subset \Omega$）と非負整数$n \in \mathbb{Z}_{\ge 0}$に対して、
>
>    $$
>    c_n = \frac{f^{(n)}(z_0)}{n!} = \frac{1}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{(w - z_0)^{n+1}}\,dw.
>    $$
>
>    さらに円周内の任意の点$z \in D(z_0, r)$に対しても$f^{(n)}(z) = \frac{n!}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{(w - z)^{n+1}}\,dw$が成り立つ。
> 3. **コーシーの評価式**（Cauchy's estimate）：$M(r) := \sup_{\lvert w - z_0\rvert = r}\lvert f(w)\rvert$とおくと、すべての$n \in \mathbb{Z}_{\ge 0}$に対して
>
>    $$
>    \lvert f^{(n)}(z_0)\rvert \le \frac{n!\, M(r)}{r^n}.
>    $$

**証明.** **(1)および(2)** まず任意の$r \in (0, R)$をとると$\overline{D(z_0, r)} \subset D(z_0, R) \subset \Omega$である。点$z \in D(z_0, r)$を固定し、$\rho := \lvert z - z_0\rvert < r$とおく。円周$w \in C(z_0, r)$上の点に対しては$\left\lvert \frac{z - z_0}{w - z_0}\right\rvert = \frac{\rho}{r} < 1$であり、また連続関数$f$はコンパクト集合$C(z_0, r)$上で有界ゆえ$M(r) := \sup_{\lvert w - z_0\rvert = r}\lvert f(w)\rvert < \infty$である。したがって
$$
\frac{f(w)}{w - z} = \frac{f(w)}{w - z_0}\cdot\frac{1}{1 - \frac{z - z_0}{w - z_0}} = \sum_{n=0}^\infty \frac{f(w)}{(w - z_0)^{n+1}}(z - z_0)^n
$$
の各項の大きさは$\frac{M(r)}{r}\left(\frac{\rho}{r}\right)^n$で抑えられ、この右辺の和は$\frac{\rho}{r} < 1$より収束するから、上の級数は$w \in C(z_0, r)$に関して一様に収束する。よって<!--ref:holomorphic#thm-3-7|定理 3.7-->[定理 3.7](#thm-3-7)<!--/ref-->（コーシーの積分公式）と<!--ref:holomorphic#lem-3-2|補題 3.2-->[補題 3.2](#lem-3-2)<!--/ref--> (4)の項別積分により、
$$
f(z) = \frac{1}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{w - z}\,dw = \sum_{n=0}^\infty \left(\frac{1}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{(w - z_0)^{n+1}}\,dw\right)(z - z_0)^n
$$
を得る。ここで括弧内の係数$c_n(r) := \frac{1}{2\pi i}\int_{C(z_0, r)} \frac{f(w)}{(w - z_0)^{n+1}}\,dw$は$z$に依存しない。しかも<!--ref:holomorphic#thm-3-3|定理 3.3-->[定理 3.3](#thm-3-3)<!--/ref--> (3)によってこのべき級数の係数は$c_n(r) = \frac{f^{(n)}(z_0)}{n!}$に一致し、実は$r$の選び方にも依存しないことが直ちに分かる（したがってこのべき級数は$0 < r < R$の和集合である$D(z_0, R)$全体で収束して$f(z)$に一致する）。

また$z \in D(z_0, r)$に対する$f^{(n)}(z)$の公式については、$\varepsilon := \frac{r - \lvert z - z_0\rvert}{2} > 0$とおき、円周$C(z, \varepsilon)$と$C(z_0, r)$を結ぶホモトピー$H(t, s) := (1-s)(z + \varepsilon e^{it}) + s(z_0 + r e^{it})\ (t \in [0, 2\pi],\ s \in [0, 1])$を考える。この像はすべて$\overline{D(z_0, r)} \subset \Omega$に収まり、しかも$H(t, s) - z = \bigl((1-s)\varepsilon + sr\bigr)e^{it} + s(z_0 - z)$であるから、三角不等式より
$$
\lvert H(t, s) - z\rvert \ge (1-s)\varepsilon + sr - s\lvert z - z_0\rvert = (1-s)\varepsilon + 2s\varepsilon \ge \varepsilon > 0
$$
がすべての$(t, s)$で成り立つ。したがって被積分関数$w \mapsto \frac{f(w)}{(w - z)^{n+1}}$は$H$の像の近傍を含む$\Omega \setminus \{z\}$上で正則であり、<!--ref:holomorphic#thm-3-6|定理 3.6-->[定理 3.6](#thm-3-6)<!--/ref--> (1)により積分路を$C(z_0, r)$から$C(z, \varepsilon)$へ移して、上の$z_0 \mapsto z$の場合を適用すれば直ちに$f^{(n)}(z) = \frac{n!}{2\pi i}\int_{C(z_0, r)}\frac{f(w)}{(w - z)^{n+1}}\,dw$が得られる。

**(3)** (2)の式に<!--ref:holomorphic#lem-3-2|補題 3.2-->[補題 3.2](#lem-3-2)<!--/ref--> (4)のML評価を適用する。円周$C(z_0, r)$上で$\left\lvert \frac{f(w)}{(w - z_0)^{n+1}}\right\rvert \le \frac{M(r)}{r^{n+1}}$であり、弧長は$L(C(z_0, r)) = 2\pi r$であるから、
$$
\lvert f^{(n)}(z_0)\rvert \le \frac{n!}{2\pi}\cdot \frac{M(r)}{r^{n+1}}\cdot 2\pi r = \frac{n!\,M(r)}{r^n}
$$
が証明された。$\blacksquare$

コーシーの評価式を$n = 1$として使うと、フランスの数学者**ジョゼフ・リュービル**（Joseph Liouville）による驚くべき定理——$\sin x$や$\cos x$のように実軸上では有界だった関数も複素平面全体では決して有界ではいられない（定数でない限り必ずどこかで無限大へ吹き上がる）——が一瞬で導かれる。

<a id="cor-3-2"></a>
> **系 3.2（リュービルの定理）**
> 複素平面$\mathbb{C}$全体で有界な整関数は定数関数に限る。すなわち、整関数$f\colon \mathbb{C} \to \mathbb{C}$に対して定数$M > 0$が存在してすべての$z \in \mathbb{C}$で$\lvert f(z)\rvert \le M$が成り立つならば、$f$は定数である。

**証明.** 任意の点$z_0 \in \mathbb{C}$を固定する。$f$は整関数ゆえ任意の半径$r > 0$に対して$\overline{D(z_0, r)} \subset \mathbb{C}$上で<!--ref:holomorphic#thm-3-8|定理 3.8-->[定理 3.8](#thm-3-8)<!--/ref--> (3)（$n = 1$）を適用でき、
$$
\lvert f'(z_0)\rvert \le \frac{M}{r}
$$
を得る。$r \to +\infty$とすれば右辺は$0$に収束するため$f'(z_0) = 0$である。$z_0 \in \mathbb{C}$は任意であり、$\mathbb{C}$は領域であるため、<!--ref:holomorphic#prop-3-1|命題 3.1-->[命題 3.1](#prop-3-1)<!--/ref--> (1)により$f$は$\mathbb{C}$上で定数関数である。$\blacksquare$

さて、いよいよ本章でゼータ関数にとって最も重要な定理——**一致の定理**——に到達する。実数の世界では「$(1, \infty)$上で同じ値でも$(0, 1)$上で違う$C^\infty$級関数」がいくらでも作れたが、正則関数の世界ではそのような継ぎ接ぎは一切許されない。

<a id="thm-3-9"></a>
> **定理 3.9（一致の定理と零点の孤立性）**
> 領域$\Omega \subset \mathbb{C}$上で正則な2つの関数$f, g\colon \Omega \to \mathbb{C}$を考える。一致集合$Z := \{z \in \Omega : f(z) = g(z)\}$に対して、次の3条件は互いに同値である：
>
> 1. $\Omega$全体で$f(z) = g(z)$が成り立つ（すなわち$Z = \Omega$）。
> 2. $Z$は$\Omega$の内部に少なくとも1つの**集積点**（accumulation point）を持つ。すなわち、ある点$a \in \Omega$と点列$\{z_n\}_{n=1}^\infty \subset Z \setminus \{a\}$が存在して$\lim_{n \to \infty} z_n = a$が成り立つ。
> 3. ある点$a \in \Omega$において、すべての非負整数$k \in \mathbb{Z}_{\ge 0}$に対し$f^{(k)}(a) = g^{(k)}(a)$が成り立つ。
>
> とくに、領域$\Omega$上で恒等的には$0$でない正則関数$h$の零点集合$\{z \in \Omega : h(z) = 0\}$は、$\Omega$内に集積点を持たない（各零点$z_0 \in \Omega$の十分小さな近傍には他の零点が含まれないという意味で、零点は$\Omega$内で**孤立**している）。

**証明.** 差$h := f - g$を考えることで$g \equiv 0$の場合に帰着する（$Z = \{z \in \Omega : h(z) = 0\}$）。

- **(1) $\implies$ (2)**：$\Omega$は空でない開集合なので任意の点$a \in \Omega$の開円板$D(a, r) \subset \Omega$から$z_n := a + \frac{r}{n+1} \in Z \setminus \{a\}$をとれば$z_n \to a$となる。
- **(2) $\implies$ (3)**：$a \in \Omega$を$Z$の集積点とする（$z_n \in Z \setminus \{a\},\ z_n \to a$）。$D(a, R) \subset \Omega$となる半径$R > 0$を1つ選んで固定すると、<!--ref:holomorphic#thm-3-8|定理 3.8-->[定理 3.8](#thm-3-8)<!--/ref--> (1)により$D(a, R)$上でべき級数展開$h(z) = \sum_{k=0}^\infty c_k(z - a)^k$（$c_k = \frac{h^{(k)}(a)}{k!}$）が成り立つ。

  もしすべての$k \ge 0$について$c_k = 0$であるという結論が成り立たないと仮定しよう（背理法）。すると$c_k \ne 0$となる最小の非負整数$m \ge 0$が存在し、$D(a, R)$上で
  $$
  h(z) = (z - a)^m \psi(z), \qquad \psi(z) := \sum_{j=0}^\infty c_{m+j}(z - a)^j
  $$
  と括り出せる。べき級数$\psi(z)$の収束半径は$R$以上ゆえ$\psi$は$D(a, R)$上で連続であり、$\psi(a) = c_m \ne 0$である。したがって連続性からある$\delta \in (0, R)$が存在し、すべての$z \in D(a, \delta)$で$\lvert \psi(z)\rvert \ge \frac{\lvert c_m\rvert}{2} > 0$となる。ところが$z_n \to a$かつ$z_n \ne a$ゆえ十分大きい$n$をとると$z_n \in D(a, \delta) \setminus \{a\}$となり、$0 = h(z_n) = (z_n - a)^m \psi(z_n) \ne 0$という矛盾が生じる。よってすべての$k \ge 0$で$c_k = 0$、すなわち$h^{(k)}(a) = 0$でなければならない。
- **(3) $\implies$ (1)**：集合
  $$
  U := \bigl\{z \in \Omega : \text{すべての } k \in \mathbb{Z}_{\ge 0} \text{ に対し } h^{(k)}(z) = 0\bigr\}
  $$
  およびその補集合$V := \Omega \setminus U$を定義する。仮定(3)より$a \in U$、すなわち$U \ne \emptyset$である。

  まず$U$が開集合であることを示す。任意の$z_0 \in U$に対し$D(z_0, R) \subset \Omega$をとると、<!--ref:holomorphic#thm-3-8|定理 3.8-->[定理 3.8](#thm-3-8)<!--/ref--> (1)の展開$h(z) = \sum_{k=0}^\infty \frac{h^{(k)}(z_0)}{k!}(z - z_0)^k$の各係数がすべて$0$であるから、$D(z_0, R)$全体で$h(z) = 0$となる。したがってその開円板内のすべての点$z \in D(z_0, R)$でも全階導関数$h^{(k)}(z)$は$0$となり、$D(z_0, R) \subset U$である。

  次に$V$も開集合であることを示す。任意の$w_0 \in V$をとると、ある$k \in \mathbb{Z}_{\ge 0}$が存在して$h^{(k)}(w_0) \ne 0$である。$h^{(k)}$は$\Omega$上で正則ゆえ連続であるため、ある$r > 0$が存在して$D(w_0, r) \subset \Omega$かつすべての$z \in D(w_0, r)$で$h^{(k)}(z) \ne 0$となる。よって$D(w_0, r) \subset V$である。

  以上より$\Omega = U \cup V$は2つの交わらない開集合に分割され、$U \ne \emptyset$かつ$\Omega$は連結であるから、$V = \emptyset$すなわち$U = \Omega$となる。とくに$k = 0$として$\Omega$全体で$h(z) = 0$が成り立つ。

最後の零点の孤立性は、(1)$\iff$(2)の対偶「$h \not\equiv 0$ならば零点集合$Z$は$\Omega$内に集積点を持たない」そのものである。$\blacksquare$

一致の定理について、仮定を外した場合の反例を2つ確認しておこう（`AGENTS.md` §2.4 項目16の精神である）。第1に、**「$\Omega$の連結性」を外すと成り立たない**：たとえば$\Omega = D(0, 1) \cup D(3, 1)$の上で$f$を$D(0, 1)$では$0$、$D(3, 1)$では$1$とおけば正則だが、$D(0, 1)$上で$0$に一致しても全体では$0$にならない。第2に、**「集積点$a$が境界点ではなく$\Omega$の内部に属する」という仮定を外すと成り立たない**：たとえば領域$\Omega = \mathbb{C} \setminus \{0\}$上の正則関数$h(z) = \sin(\pi/z)$は、$z_n = 1/n \in \Omega\ (n \in \mathbb{N})$で$h(z_n) = 0$となり、点列$\{z_n\}$は$0$に収束する。しかし$0 \notin \Omega$であるため一致の定理は適用できず、実際$h$は恒等的に$0$ではない。

::: tip ここを覚えておこう（後の章への伏線）：一致の定理が保証する「解析接続の絶対的一意性」
実軸上の開区間$(1, \infty)$の任意の点列（たとえば$s = 2, 3, 4, \dots$ではなく、$s = 2 + \frac{1}{n}$のように区間内に集積点を持つ列、あるいは開区間$(1, \infty)$全体）の上で一致する2つの正則関数が、ともに大きな領域$\Omega \supset (1, \infty)$上で正則であるならば、<!--ref:holomorphic#thm-3-9|定理 3.9-->[定理 3.9](#thm-3-9)<!--/ref-->によって$\Omega$全体で完全に一致します。

つまり、**実数$s > 1$の素数和$\sum_{n=1}^\infty n^{-s}$という「たった1本の半直線上の情報」だけで、複素平面の反対側（臨界帯$0 < \operatorname{Re}(s) < 1$や負の整数点$\operatorname{Re}(s) < 0$）における$\zeta(s)$の値も、非自明零点がどこに現れるかも、最初からただ1通りに運命づけられている**のです。この意味で、第II部〜第V部の主役は「私たちが都合よく作った延長」ではなく、素数の世界がもともと内包している唯一無二の関数$\zeta(s)$です。
:::

一致の定理と平均値の性質を組み合わせると、領域上の正則関数の絶対値が内点で極大値をとれないという**最大値の原理**も瞬時に得られる。

<a id="thm-3-10"></a>
> **定理 3.10（最大値の原理）**
> 領域$\Omega \subset \mathbb{C}$上の正則関数$f\colon \Omega \to \mathbb{C}$について、もし$\lvert f(z)\rvert$がある内点$z_0 \in \Omega$において$\Omega$全体での最大値（あるいは局所最大値、すなわちある$\delta > 0$に対し$z \in D(z_0, \delta) \subset \Omega$で$\lvert f(z)\rvert \le \lvert f(z_0)\rvert$）をとるならば、$f$は$\Omega$上で定数関数である。

**証明.** 局所最大値をとる点$z_0 \in \Omega$と$D(z_0, \delta) \subset \Omega$をとる。任意の$r \in (0, \delta)$に対して<!--ref:holomorphic#thm-3-7|定理 3.7-->[定理 3.7](#thm-3-7)<!--/ref-->の平均値の性質を用いると、
$$
\lvert f(z_0)\rvert = \left\lvert \frac{1}{2\pi}\int_0^{2\pi} f(z_0 + re^{i\theta})\,d\theta\right\rvert \le \frac{1}{2\pi}\int_0^{2\pi} \lvert f(z_0 + re^{i\theta})\rvert\,d\theta \le \lvert f(z_0)\rvert
$$
となる。したがって$\int_0^{2\pi} \bigl(\lvert f(z_0)\rvert - \lvert f(z_0 + re^{i\theta})\rvert\bigr)\,d\theta = 0$である。被積分関数は連続かつ非負であるから、すべての$\theta \in [0, 2\pi]$で$\lvert f(z_0 + re^{i\theta})\rvert = \lvert f(z_0)\rvert$が成り立つ。$r \in (0, \delta)$は任意ゆえ開円板$D(z_0, \delta)$全体で$\lvert f(z)\rvert = \lvert f(z_0)\rvert$（定数）となり、<!--ref:holomorphic#prop-3-1|命題 3.1-->[命題 3.1](#prop-3-1)<!--/ref--> (2)により$f$は$D(z_0, \delta)$上で定数関数$c := f(z_0)$である。よって$f$と定数関数$c$は領域$\Omega$内の開円板$D(z_0, \delta)$上で一致し、<!--ref:holomorphic#thm-3-9|定理 3.9-->[定理 3.9](#thm-3-9)<!--/ref-->（一致の定理）により$f$は$\Omega$全体で定数$c$に等しい。$\blacksquare$

次に、積分や極限で新しい正則関数を次々と作り出すための3つの基本定理——**モレラの定理**、**ワイエルシュトラスの収束定理**、そして**パラメータ付き広義積分の正則性**——を確立しよう。これが手に入れば、ディリクレ級数もガンマ関数もゼータの積分表示もすべて自由に正則関数として扱えるようになる。

<a id="thm-3-11"></a>
> **定理 3.11（モレラの定理とワイエルシュトラスの収束定理）**
> 1. **モレラの定理**（Morera's theorem）：開集合$\Omega \subset \mathbb{C}$上の連続関数$f\colon \Omega \to \mathbb{C}$が、$\Omega$に含まれるすべての閉三角形$\Delta \subset \Omega$に対して$\int_{\partial\Delta} f(z)\,dz = 0$を満たすならば、$f$は$\Omega$上で正則である。
> 2. **ワイエルシュトラスの収束定理**（Weierstrass's convergence theorem）：開集合$\Omega \subset \mathbb{C}$上で正則な関数の列$\{f_n\}_{n=1}^\infty$が、$\Omega$内の任意のコンパクト集合（とくに任意の閉円板$\overline{D(z_0, r)} \subset \Omega$）上で関数$f$に一様収束する（この収束を$\Omega$上の**広義一様収束**、compact uniform convergenceという）とする。このとき極限関数$f$は$\Omega$上で正則であり、さらに任意の$k \in \mathbb{N}$に対して導関数の列$\{f_n^{(k)}\}_{n=1}^\infty$もまた$\Omega$上で$f^{(k)}$に広義一様収束する。

**証明.** **(1)** **ジャチント・モレラ**（Giacinto Morera）の名を冠するこの定理は局所的な性質なので、任意の$z_0 \in \Omega$に対してある開円板$D(z_0, r) \subset \Omega$上で$f$が正則であることを示せばよい。<!--ref:holomorphic#thm-3-5|定理 3.5-->[定理 3.5](#thm-3-5)<!--/ref--> (1)の証明は、実は「星形領域$D(z_0, r)$上で$f$が連続であり、$D(z_0, r)$内のすべての閉三角形$\Delta$で$\int_{\partial\Delta} f(w)\,dw = 0$であること」しか使っていない。したがって$F(z) := \int_{[z_0, z]} f(w)\,dw$は$D(z_0, r)$上で正則かつ$F'(z) = f(z)$を満たす。ここで<!--ref:holomorphic#thm-3-8|定理 3.8-->[定理 3.8](#thm-3-8)<!--/ref--> (1)により正則関数$F$の導関数$f = F'$もまた$D(z_0, r)$上で正則である。

**(2)** 各コンパクト集合上の一様収束から、$f$は$\Omega$上で連続である。$\Omega$内の任意の閉三角形$\Delta \subset \Omega$をとると、境界$\partial\Delta$はコンパクト集合ゆえ$\{f_n\}$は$\partial\Delta$上で$f$に一様収束する。各$f_n$は$\Omega$上で正則であるため<!--ref:holomorphic#lem-3-3|補題 3.3-->[補題 3.3](#lem-3-3)<!--/ref--> (1)より$\int_{\partial\Delta} f_n(z)\,dz = 0$であり、<!--ref:holomorphic#lem-3-2|補題 3.2-->[補題 3.2](#lem-3-2)<!--/ref--> (4)の項別積分によって$\int_{\partial\Delta} f(z)\,dz = \lim_{n\to\infty}\int_{\partial\Delta} f_n(z)\,dz = 0$となる。ゆえに(1)のモレラの定理から$f$は$\Omega$上で正則である。

次に任意のコンパクト集合$K \subset \Omega$と階数$k \in \mathbb{N}$に対して$\sup_{z \in K}\lvert f_n^{(k)}(z) - f^{(k)}(z)\rvert \to 0$を示す。$K$の各点$z \in K$に対し$\overline{D(z, 2r_z)} \subset \Omega$となる半径$r_z > 0$をとると、開被覆$\{D(z, r_z)\}_{z \in K}$から有限部分被覆$D(z_1, r_1), \dots, D(z_m, r_m)$（$r_j := r_{z_j}$）を選べる。そこで$r_{\min} := \min_{1 \le j \le m} r_j > 0$とおき、合併集合$K' := \bigcup_{j=1}^m \overline{D(z_j, 2r_j)} \subset \Omega$を考えると、$K'$は有限個の閉円板の和集合ゆえコンパクト集合である。しかも任意の$z \in K$に対してある$j$が存在して$z \in D(z_j, r_j)$であり、したがって$\overline{D(z, r_{\min})} \subset \overline{D(z_j, 2r_j)} \subset K'$が成り立つ。$f_n - f$に$D(z, r_{\min})$上で<!--ref:holomorphic#thm-3-8|定理 3.8-->[定理 3.8](#thm-3-8)<!--/ref--> (3)（コーシーの評価式）を適用すると、
$$
\sup_{z \in K} \lvert f_n^{(k)}(z) - f^{(k)}(z)\rvert \le \frac{k!}{r_{\min}^k} \sup_{w \in K'} \lvert f_n(w) - f(w)\rvert \xrightarrow{n \to \infty} 0
$$
となる。よって$f_n^{(k)}$は$\Omega$上で$f^{(k)}$に広義一様収束する。$\blacksquare$

定理 3.11 を用いると、ゼータ関数やガンマ関数の積分表示の正則性を一発で保証する**パラメータ付き広義積分の正則性定理**が、ルベーグ積分を一切仮定せずに次のように完全に証明できる。

<a id="thm-3-12"></a>
> **定理 3.12（パラメータ付き広義積分の正則性と積分記号下の微分）**
> $\Omega \subset \mathbb{C}$を開集合、$I = (a, b)$（$-\infty \le a < b \le +\infty$）を開区間とする。関数$f\colon \Omega \times I \to \mathbb{C}$が次の3条件を満たすと仮定する：
>
> 1. 任意の固定した$t \in I$に対して、写像$s \mapsto f(s, t)$は$\Omega$上で正則である。
> 2. $I$内の任意の有界閉区間$[c, d] \subset I$に対して、$t$の有限個の分割点$c = t_0 < t_1 < \dots < t_m = d$が存在し、各$\Omega \times (t_{j-1}, t_j)$上で$f(s, t)$は連続、かつ各端点の極限$\lim_{t \to t_{j-1}+}f(s, t)$および$\lim_{t \to t_j-}f(s, t)$が$\Omega$の任意のコンパクト集合上で一様に存在する（とくに$f$が$\Omega \times I$全体で連続な場合や、$\{x\}$のように$t \in \mathbb{N}$のみで跳ぶ区分的連続な重みを含む場合をカバーする）。
> 3. **局所可積分優関数**：$\Omega$内の任意のコンパクト集合$K \subset \Omega$に対して、$(a, b)$上の各有限閉区間上で区分的連続な非負関数$M_K\colon I \to [0, \infty)$が存在して、
>
>    $$
>    \lvert f(s, t)\rvert \le M_K(t) \quad (\forall (s, t) \in K \times I), \qquad \text{かつ} \qquad \int_a^b M_K(t)\,dt < \infty
>    $$
>
>    が成り立つ<!--mn:mn-3-10-->。
>
> このとき広義リーマン積分
>
> $$
> F(s) := \int_a^b f(s, t)\,dt = \lim_{\substack{c \to a+ \\ d \to b-}} \int_c^d f(s, t)\,dt
> $$
>
> は$\Omega$上で収束して正則関数を定め、任意の$k \in \mathbb{N}$と$s \in \Omega$に対して積分記号下の微分
>
> $$
> F^{(k)}(s) = \int_a^b \frac{\partial^k f}{\partial s^k}(s, t)\,dt
> $$
>
> が成り立ち、右辺の広義積分もまた絶対収束する。
>
> ::: margin mn-3-10 | 補遺との接続 | 広義リーマン積分
> 実変数に対する広義リーマン積分の一般の極限交換定理とルベーグ積分への橋渡しは、<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.2〜§A.3 で体系的に扱います。
>
> なお定理 3.12 自体は、下の証明のとおり、有界閉区間上のリーマン積分の基本性質と定理 3.11（モレラの定理・ワイエルシュトラスの収束定理）および定理 3.8（コーシーの評価式）だけで自己完結に証明されます。
> :::

**証明.** まず単調な列$c_n \downarrow a$と$d_n \uparrow b$（$a < c_n < d_n < b$）を選び、有界閉区間上の積分
$$
F_n(s) := \int_{c_n}^{d_n} f(s, t)\,dt
$$
を考える。

**ステップ1：$F_n(s)$が$\Omega$上で正則であること。**
$n$を固定する。条件(2)により$[c_n, d_n]$を有限個の部分閉区間$[t_{j-1}, t_j]$に分けると、各部分区間上では両端点に極限値を補うことで$f$を$\Omega \times [t_{j-1}, t_j]$上の連続関数$\widetilde{f}_j$とみなせる。したがって$F_n$がこれらの和であることから、$F_n(s) = \int_\alpha^\beta g(s, t)\,dt$（$g$は$\Omega \times [\alpha, \beta]$上連続、かつ各$t$で$s \mapsto g(s, t)$は正則）の正則性を示せば十分である。

まず任意のコンパクト集合$K \subset \Omega$上で$g$は一様連続であるから、$s' \to s$のとき$\sup_{t \in [\alpha, \beta]}\lvert g(s', t) - g(s, t)\rvert \to 0$となり、$F_n$は$\Omega$上で連続である。次に$\Omega$内の任意の閉三角形$\Delta \subset \Omega$をとると、境界$\partial\Delta$のパラメータ曲線$\gamma\colon [0, 1] \to \Omega$上で関数$(u, t) \mapsto g(\gamma(u), t)\gamma'(u)$は各小区間で連続であるから、リーマン積分のフビニの定理（有界閉長方形上の連続関数の反復積分順序交換、実部・虚部ごとに適用）と仮定(1)（<!--ref:holomorphic#lem-3-3|補題 3.3-->[補題 3.3](#lem-3-3)<!--/ref--> (1)）により、
$$
\int_{\partial\Delta} F_n(s)\,ds = \int_{\partial\Delta}\left(\int_\alpha^\beta g(s, t)\,dt\right)ds = \int_\alpha^\beta \left(\int_{\partial\Delta} g(s, t)\,ds\right)dt = \int_\alpha^\beta 0\,dt = 0
$$
が成り立つ。よって<!--ref:holomorphic#thm-3-11|定理 3.11-->[定理 3.11](#thm-3-11)<!--/ref--> (1)（モレラの定理）により$F_n$は$\Omega$上で正則である。さらに任意の$s_0 \in \Omega$と$D(s_0, R) \subset \Omega$（$0 < r < R$）に対し、上と同様に$C(s_0, r) \times [\alpha, \beta]$上で積分順序を交換して<!--ref:holomorphic#thm-3-8|定理 3.8-->[定理 3.8](#thm-3-8)<!--/ref--> (2)を適用すれば、
$$
F_n^{(k)}(s_0) = \frac{k!}{2\pi i}\int_{C(s_0, r)}\frac{F_n(s)}{(s - s_0)^{k+1}}\,ds = \int_\alpha^\beta \left(\frac{k!}{2\pi i}\int_{C(s_0, r)}\frac{g(s, t)}{(s - s_0)^{k+1}}\,ds\right)dt = \int_\alpha^\beta \frac{\partial^k g}{\partial s^k}(s_0, t)\,dt
$$
が成り立ち、元に戻して$F_n^{(k)}(s) = \int_{c_n}^{d_n} \frac{\partial^k f}{\partial s^k}(s, t)\,dt$が得られる。

**ステップ2：$F_n(s)$が広義一様収束し、$F$が正則であること。**
任意のコンパクト集合$K \subset \Omega$をとると、条件(3)の優関数$M_K(t)$により任意の$s \in K$と$c \in (a, c_n],\ d \in [d_n, b)$に対して
$$
\left\lvert \int_c^d f(s, t)\,dt - \int_{c_n}^{d_n} f(s, t)\,dt\right\rvert \le \int_c^{c_n} M_K(t)\,dt + \int_{d_n}^d M_K(t)\,dt \xrightarrow{n \to \infty} 0
$$
が成り立つ（$\int_a^b M_K(t)\,dt < \infty$ゆえ広義積分のコーシー判定条件が$s \in K$に依らず一様に成り立つ）。したがって$F(s) = \int_a^b f(s, t)\,dt$は各点で絶対収束し、かつ$F_n(s)$は$K$上で$F(s)$に一様収束する。<!--ref:holomorphic#thm-3-11|定理 3.11-->[定理 3.11](#thm-3-11)<!--/ref--> (2)（ワイエルシュトラスの収束定理）により、$F$は$\Omega$上で正則であり、任意の$k \in \mathbb{N}$に対して$F_n^{(k)}$も$\Omega$上で$F^{(k)}$に広義一様収束する。

**ステップ3：$\frac{\partial^k f}{\partial s^k}(s, t)$に対する広義積分の収束と一致。**
任意の点$s_0 \in \Omega$を固定し、$\overline{D(s_0, r)} \subset \Omega$（$r > 0$）をとる。$K_r := \overline{D(s_0, r)}$は$\Omega$のコンパクト部分集合であるから、条件(3)より可積分優関数$M_{K_r}(t)$が存在する。任意の$t \in I$について$s \mapsto f(s, t)$は$\Omega$上で正則ゆえ、<!--ref:holomorphic#thm-3-8|定理 3.8-->[定理 3.8](#thm-3-8)<!--/ref--> (3)（コーシーの評価式）から
$$
\left\lvert \frac{\partial^k f}{\partial s^k}(s_0, t)\right\rvert \le \frac{k!}{r^k}\sup_{w \in C(s_0, r)} \lvert f(w, t)\rvert \le \frac{k!}{r^k} M_{K_r}(t) \qquad (\forall t \in I)
$$
が得られる。右辺は$(a, b)$上で可積分であるから、広義積分$\int_a^b \frac{\partial^k f}{\partial s^k}(s_0, t)\,dt$は絶対収束し、したがって$n \to \infty$における極限$\lim_{n\to\infty}\int_{c_n}^{d_n} \frac{\partial^k f}{\partial s^k}(s_0, t)\,dt = \lim_{n\to\infty} F_n^{(k)}(s_0) = F^{(k)}(s_0)$に一致する。$\blacksquare$

---

いよいよ本章で築き上げたすべての武器——複素べき$n^{-s}$、ワイエルシュトラスの収束定理、一致の定理、パラメータ付き広義積分の正則性——を総動員して、**ゼータ関数を実数の壁$s = 1$の向こう側へ、すなわち臨界帯$0 < \operatorname{Re}(s) < 1$へと解き放つ**。

<a id="thm-3-13"></a>
> **定理 3.13（ディリクレ級数の正則性と$\zeta(s)$の$\operatorname{Re}(s) > 0$への一意的解析接続）**
> 1. **ディリクレ級数の正則性**：数論的関数$f\colon \mathbb{N} \to \mathbb{C}$に対するディリクレ級数$F(s) = \sum_{n=1}^\infty \frac{f(n)}{n^s}$が、ある実数$\sigma_1 \in \mathbb{R}$において絶対収束すると仮定する。このとき$F(s)$は開半平面$\operatorname{Re}(s) > \sigma_1$上で絶対かつ広義一様収束し、したがって$\operatorname{Re}(s) > \sigma_1$上の正則関数であり、任意の$k \in \mathbb{N}$に対し項別微分$F^{(k)}(s) = (-1)^k \sum_{n=1}^\infty \frac{f(n)(\log n)^k}{n^s}$が成り立つ。
> 2. **$\operatorname{Re}(s) > 1$における複素ゼータ関数・オイラー積・無零点性**：$\zeta(s) = \sum_{n=1}^\infty \frac{1}{n^s}$は開半平面$\operatorname{Re}(s) > 1$上で正則であり、そこでは実変数の場合と全く同様に、絶対収束する積・級数表示
>
>    $$
>    \zeta(s) = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}}, \qquad \frac{1}{\zeta(s)} = \sum_{n=1}^\infty \frac{\mu(n)}{n^s}, \qquad -\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}
>    $$
>
>    が成り立つ。とくに$\operatorname{Re}(s) > 1$上には$\zeta(s)$の零点は1つも存在しない（$\zeta(s) \ne 0$）。
> 3. **$\operatorname{Re}(s) > 0$への一意的解析接続**：開半平面$\operatorname{Re}(s) > 0$から$1$を除いた穿孔領域$\Omega_+ := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\} \setminus \{1\}$上で、次の関数を定義する：
>
>    $$
>    \zeta(s) := \frac{s}{s - 1} - s \int_1^\infty \frac{\{x\}}{x^{s+1}}\,dx \qquad (s \in \Omega_+).
>    $$
>
>    このとき右辺の広義積分は$\operatorname{Re}(s) > 0$全体で正則であり、$\zeta(s)$は$\Omega_+$上の正則関数であって$\operatorname{Re}(s) > 1$上では(2)の級数$\sum_{n=1}^\infty n^{-s}$と一致する。しかも<!--ref:holomorphic#thm-3-9|定理 3.9-->[定理 3.9](#thm-3-9)<!--/ref-->（一致の定理）により、$\Omega_+$上の正則関数として$\operatorname{Re}(s) > 1$（あるいは実軸区間$(1, \infty)$のみ）の$\zeta(s)$と一致する延長は、この関数ただ1つに限られる。

**証明.** **(1)** <!--ref:holomorphic#prop-3-3|命題 3.3-->[命題 3.3](#prop-3-3)<!--/ref--> (1), (3)より、各項$u_n(s) := f(n)n^{-s}$は整関数であり、$\operatorname{Re}(s) \ge \sigma_1$上で$\lvert u_n(s)\rvert = \lvert f(n)\rvert n^{-\operatorname{Re}(s)} \le \lvert f(n)\rvert n^{-\sigma_1}$を満たす。$\sum_{n=1}^\infty \lvert f(n)\rvert n^{-\sigma_1} < \infty$であるから、級数$\sum_{n=1}^\infty u_n(s)$は閉半平面$\operatorname{Re}(s) \ge \sigma_1$全体で絶対かつ一様に収束する（とくに$\operatorname{Re}(s) > \sigma_1$内の任意のコンパクト集合上で一様収束する）。よって<!--ref:holomorphic#thm-3-11|定理 3.11-->[定理 3.11](#thm-3-11)<!--/ref--> (2)（ワイエルシュトラスの収束定理）により、$F(s)$は開半平面$\operatorname{Re}(s) > \sigma_1$上で正則であり、任意の$k \in \mathbb{N}$に対して項別微分$F^{(k)}(s) = \sum_{n=1}^\infty u_n^{(k)}(s) = (-1)^k \sum_{n=1}^\infty \frac{f(n)(\log n)^k}{n^s}$が成り立つ。

**(2)** 任意の$\sigma_1 > 1$に対して$\sum_{n=1}^\infty n^{-\sigma_1} < \infty$ゆえ、(1)により$\zeta(s)$、$M_0(s) := \sum_{n=1}^\infty \frac{\mu(n)}{n^s}$、および$L_0(s) := \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}$はいずれも開半平面$\operatorname{Re}(s) > 1$上の正則関数である。すると積$M_0(s)\zeta(s) - 1$および$\zeta(s)L_0(s) + \zeta'(s)$もともに$\operatorname{Re}(s) > 1$上の正則関数であり、<!--ref:zeta-euler#thm-2-4|第2章 定理 2.4-->[第2章 定理 2.4](./ch02-zeta-and-euler-product.md#thm-2-4)<!--/ref-->により実軸の区間$(1, \infty)$上で恒等的に$0$である。$(1, \infty)$は$\operatorname{Re}(s) > 1$の内部に集積点を持つため、<!--ref:holomorphic#thm-3-9|定理 3.9-->[定理 3.9](#thm-3-9)<!--/ref-->（一致の定理）により、開半平面$\operatorname{Re}(s) > 1$全体で
$$
M_0(s)\zeta(s) = 1, \qquad \zeta(s)L_0(s) = -\zeta'(s)
$$
が成り立つ（あるいは<!--ref:zeta-euler#thm-2-1|第2章 定理 2.1-->[第2章 定理 2.1](./ch02-zeta-and-euler-product.md#thm-2-1)<!--/ref--> (2)を複素数$s$で直接適用しても同じである）。第1式より$\operatorname{Re}(s) > 1$上で$\zeta(s) \ne 0$、$\frac{1}{\zeta(s)} = M_0(s)$、および$-\frac{\zeta'(s)}{\zeta(s)} = L_0(s)$が直ちに得られる。

またオイラー積については、$\operatorname{Re}(s) > 1$を固定して$P \ge 2$以下の素数の有限積$E_P(s) := \prod_{p \le P} (1 - p^{-s})^{-1}$を考えると、$\lvert p^{-s}\rvert = p^{-\operatorname{Re}(s)} < 1$ゆえ各因子$(1 - p^{-s})^{-1} = \sum_{k=0}^\infty p^{-ks}$は絶対収束し、有限個の絶対収束級数の積（コーシー積・分配法則の極限）によって<!--ref:zeta-euler#thm-2-2|第2章 定理 2.2-->[第2章 定理 2.2](./ch02-zeta-and-euler-product.md#thm-2-2)<!--/ref-->の証明と全く同じく
$$
E_P(s) = \sum_{n \in \mathcal{N}_P} \frac{1}{n^s}
$$
となる。したがって
$$
\lvert \zeta(s) - E_P(s)\rvert = \left\lvert \sum_{n \notin \mathcal{N}_P} \frac{1}{n^s}\right\rvert \le \sum_{n > P} \frac{1}{n^{\operatorname{Re}(s)}} \xrightarrow{P \to \infty} 0
$$
となり、すべての$\operatorname{Re}(s) > 1$で$\zeta(s) = \prod_{p \in \mathcal{P}} (1 - p^{-s})^{-1}$が成り立つ。

**(3)** 開半平面$\Omega := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$上で$I(s) := \int_1^\infty \{x\} x^{-s-1}\,dx$の正則性を示すため、<!--ref:holomorphic#thm-3-12|定理 3.12-->[定理 3.12](#thm-3-12)<!--/ref-->（$I = (1, \infty)$、被積分関数$f(s, x) := \{x\} x^{-s-1}$）の3条件を確認しよう。第1に、各固定した$x > 1$に対し$s \mapsto \{x\}x^{-s-1}$は整関数ゆえ$\Omega$上で正則である。第2に、$\{x\} = x - \lfloor x\rfloor$は整数点$x = n \in \mathbb{N}$でのみ跳びを持ち、各開区間$(n, n+1)$上で$\Omega \times (n, n+1)$上連続、かつ片側極限$\lim_{x \to n+} \{x\}x^{-s-1} = 0$および$\lim_{x \to (n+1)-} \{x\}x^{-s-1} = (n+1)^{-s-1}$が$\Omega$の任意のコンパクト集合上で一様に存在する。第3に、$\Omega$内の任意のコンパクト集合$K \subset \Omega$は閉集合かつ有界ゆえ実部の最小値$\sigma_0 := \min_{s \in K}\operatorname{Re}(s) > 0$をとる。したがってすべての$(s, x) \in K \times (1, \infty)$に対し
$$
\lvert \{x\} x^{-s-1}\rvert \le x^{-\operatorname{Re}(s)-1} \le x^{-\sigma_0 - 1} =: M_K(x), \qquad \int_1^\infty M_K(x)\,dx = \frac{1}{\sigma_0} < \infty
$$
が成り立つ。よって<!--ref:holomorphic#thm-3-12|定理 3.12-->[定理 3.12](#thm-3-12)<!--/ref-->により、$I(s)$は開半平面$\operatorname{Re}(s) > 0$上で正則である。

これより$\zeta_+(s) := \frac{s}{s - 1} - s I(s)$は穿孔領域$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$全体で正則な関数である。一方、<!--ref:zeta-euler#thm-2-6|第2章 定理 2.6-->[第2章 定理 2.6](./ch02-zeta-and-euler-product.md#thm-2-6)<!--/ref--> (1)によって実軸の区間$(1, \infty)$上では$\zeta_+(s) = \sum_{n=1}^\infty n^{-s}$が成立している。$(1, \infty)$は連結開集合$\{\operatorname{Re}(s) > 1\}$の内部に集積点を持つため、一致の定理から$\operatorname{Re}(s) > 1$全体で$\zeta_+(s) = \sum_{n=1}^\infty n^{-s}$が成り立つ。さらに$\Omega_+$自身も連結開集合（領域）であるため、$\Omega_+$上の正則関数であって$(1, \infty)$（または$\operatorname{Re}(s) > 1$）上で$\sum_{n=1}^\infty n^{-s}$と一致するものは$\zeta_+(s)$ただ1つに限られる。$\blacksquare$

ついに私たちは実数$s = 1$の壁を越え、**臨界帯$0 < \operatorname{Re}(s) < 1$の内部までゼータ関数をただ一通りに延ばすこと**に成功した！ 実軸上ではあれほど越えがたく見えた$s = 1$の無限大は、2次元の複素平面へ漕ぎ出した途端、回り込んで反対側へ渡れるたった1つの穴（孤立特異点）へと姿を変えたのである。

さらに<!--ch:residues-->[第4章](../outline.md#ch-residues)<!--/ch-->では、こうした特異点$s = 1$の周りをぐるりと回って「留数」を拾い上げ、さらには境界を一周するだけで領域の内部に潜む零点の個数を数えてしまう**偏角原理**と**無限積**を手に入れる。それらが揃えば、<!--ch:continuation-->[第5章](../outline.md#ch-continuation)<!--/ch-->でついに$\zeta(s)$は複素平面の全域$\mathbb{C} \setminus \{1\}$へと解き放たれることになる。

---

<a id="sec-3-5"></a>
## §3.5 演習問題

本章で構築した複素微分・コーシー＝リーマンの方程式、複素対数の枝と複素べき、コーシーの積分定理、一致の定理、およびパラメータ付き広義積分の正則性を自分の手で動かして定着させるため、5つの演習問題（<!--ex:holomorphic#exr-3-1|問題 {n}.1-->[問題 3.1](../exercises/ex03.md#exr-3-1)<!--/ex-->〜<!--ex:holomorphic#exr-3-5|問題 {n}.5-->[問題 3.5](../exercises/ex03.md#exr-3-5)<!--/ex-->）を用意した。

<!--ex:holomorphic#exr-3-1|問題 {n}.1-->[問題 3.1](../exercises/ex03.md#exr-3-1)<!--/ex-->ではコーシー＝リーマンの方程式からラプラス方程式（調和性）を導き、偏導関数の連続性を外した反例を具体的に検証する。<!--ex:holomorphic#exr-3-2|問題 {n}.2-->[問題 3.2](../exercises/ex03.md#exr-3-2)<!--/ex-->では複素べきの指数法則が一般の複素底では破れ得る一方、$n^{-s}$のような正の実数底では安全であることを確かめる。<!--ex:holomorphic#exr-3-3|問題 {n}.3-->[問題 3.3](../exercises/ex03.md#exr-3-3)<!--/ex-->では長方形周回路を用いた複素ガウス積分（<!--ch:fourier-->[第7章](../outline.md#ch-fourier)<!--/ch-->のフーリエ自己双対性への直結道具）を自力で証明し、<!--ex:holomorphic#exr-3-4|問題 {n}.4-->[問題 3.4](../exercises/ex03.md#exr-3-4)<!--/ex-->ではリュービルの定理から代数学の基本定理、一致の定理から交代ゼータ関数$\eta(s)$と$\zeta(s)$の繋がりを導く。最後に<!--ex:holomorphic#exr-3-5|問題 {n}.5-->[問題 3.5](../exercises/ex03.md#exr-3-5)<!--/ex-->では<!--ref:holomorphic#thm-3-12|定理 3.12-->[定理 3.12](#thm-3-12)<!--/ref-->を直接使って、<!--ch:continuation-->[第5章](../outline.md#ch-continuation)<!--/ch-->の主役となるオイラーのガンマ関数$\Gamma(s) = \int_0^\infty e^{-t}t^{s-1}\,dt$の$\operatorname{Re}(s) > 0$における正則性を証明する。

---

<a id="col-03-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――コーシーの「積分路の自由」（1825年）と24歳のリーマンが見抜いた正則関数の剛性（1851年）
#### 1. 「計算の裏ワザ」から生まれたコーシーの積分定理（1825年）とグルサの純化

18世紀のオイラーや19世紀初頭のラプラスは、実数の難しい定積分を計算するとき、積分変数に気前よく虚数$i$を代入して実部・虚部を見比べるという大胆な計算を行っていた。たとえば<!--ex:holomorphic#exr-3-3|問題 {n}.3-->[問題 3.3](../exercises/ex03.md#exr-3-3)<!--/ex-->で解く複素ガウス積分$\int_{-\infty}^\infty e^{-\pi(x+iy)^2}\,dx = \int_{-\infty}^\infty e^{-\pi x^2}\,dx$のような「積分変数の平行移動」も、当時は厳密な根拠がないまま経験的に使われていたのである。

この曖昧な計算術を一気に厳密な解析学へと引き上げたのが、フランスのコーシーだった。コーシーは1814年にパリ科学アカデミーへ最初の論文を提出したのち、1825年に刊行した小冊子『虚数の限界の間に取られた定積分に関する論文』（[`[Cau1825]`](../references/bibliography.md#bib-cau1825)）において、複素平面内の曲線に沿う線積分という概念を初めて体系的に定義し、「被積分関数が無限大（特異点）にならない領域の内部で積分路を連続的に変形しても、定積分の値は変わらない」という**積分路の自由**を明確に打ち立てた。実軸から離れた虚数の海へ踏み出すことで、実数の積分が幾何学的な経路の問題へと姿を変えたのである。

もっとも、1825年の段階ではコーシーは「導関数が連続であること」を暗黙（あるいは明示的）に仮定して変分やグリーンの定理に類する計算を行っていた。この技術的な前提が実はまったく不要であり、「すべての点で複素微分可能」という定義だけから三角形分割によって$\int_{\partial\Delta} f(z)\,dz = 0$が従うことを示したのは、約75年後の1900年（原論文は1884年）にグルサが発表したわずか3ページの論文（[`[Gou1900]`](../references/bibliography.md#bib-gou1900)）であった。私たちが§3.3で追ったあの4分割の三角形縮小法は、19世紀から20世紀への変わり目に完成された論理の結晶なのである。

#### 2. 24歳のリーマンが学位論文（1851年）で起こした思想の転換

コーシーが切り拓いた複素積分の世界を、さらに深い幾何学の視点から捉え直したのが、当時24歳のリーマンであった。1851年12月にゲッティンゲン大学で口頭試問を受けたリーマンの学位論文『複素変数の関数の一般理論の基礎』（[`[Rie1851]`](../references/bibliography.md#bib-rie1851)）は、複素解析の考え方を根底から書き換えるものであった。

それまでの数学（ワイエルシュトラス流の展開も含め）では、関数とはまず「明示的な数式や級数によって与えられるもの」と考えられがちだった。これに対してリーマンは、**「式ではなく、複素平面の各点でコーシー＝リーマンの方程式（どの方向から近づいても微分係数が同じという幾何学的条件）を満たすことこそが関数の本質である」**と宣言した。すると不思議なことに、局所的な微分条件だけで関数は強固な一体性を獲得し、1つの小さな開円板での振る舞いがその関数全体の運命を完全に縛り上げる——すなわち**一致の定理**が支配する世界が現れる。さらにリーマンは、複素対数や$\sqrt{z}$のように1価の式に収まりきらない関数を扱うために、平面を何枚も切り貼りして繋ぐ幾何学的舞台（後のリーマン面）の構想までこの学位論文で打ち出している。

そして1851年のこの学位論文からちょうど8年後、1859年11月にベルリン科学アカデミーへ提出されたのが、あの8ページの論文『与えられた数より小さい素数の個数について』（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）である。そこでは、実数$s > 1$という狭い窓に閉じ込められていたオイラーの級数$\sum_{n=1}^\infty n^{-s}$が、24歳の日に自分が鍛え上げた「積分路の自由」と「正則関数の剛性」という武器によって複素平面の全域へ解き放たれ、素数の秘密が非自明零点の配置へと変換されたのであった。
:::
