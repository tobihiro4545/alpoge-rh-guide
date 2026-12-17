# 第<!--chnum:doubling-rallis-->56<!--/chnum-->章 エルミート空間の二重化とラリス内積公式——テータリフトからヘッケ$L$値へ

個々の保型形式の内積を一つずつ計算せずに、なぜグラム行列式の比から素数ごとの局所因子を取り出せるのだろうか。<!--ref:theta-lifts#thm-54-5|第{n}章 定理 {n}.5-->[第54章 定理 54.5](./ch54-chained-theta-lifts-and-second-moment.md#thm-54-5)<!--/ref-->と<!--ref:gram-upper-bound#thm-55-4|第{n}章 定理 {n}.4-->[第55章 定理 55.4](./ch55-inert-factor-extraction-and-gram-upper-bound.md#thm-55-4)<!--/ref-->では標的空間$\mathcal{H}_0$の次元評価、無捻りリフトの余体積上界、および許容捻り指標$\xi$に対する同時整化指数の上界を得た。これらを<!--ch:arithmetic-lower-bound-->[第57章](./ch57-rallis-inner-product-and-lower-bound.md)<!--/ch-->で算術的下界へ結び付けるには、無捻りの連鎖リフトと$\xi$で捻った連鎖リフトのグラム行列式$Z(1), Z(\xi)$の比を評価する必要がある。

レベルと無限素点型を固定した保型形式空間は有限次元であるが、アデール群の非可換性のために個々の内積成分を直接書き下すことは難しい。この壁を迂回する道が、エルミート空間$V$に符号を反転させた$-V$を直和する**二重化法**（doubling method）である。$2$つのテータ核の積を二重化空間$V \oplus (-V)$上の単一のテータ核へ束ねて二変数の保型積分を相対位置の積分に畳み込み、比較リフトおよび比較作用素と組み合わせると、行列式の比$Z(1)/Z(\xi)$が（ノルム積$q$の冪や比較作用素の圧縮行列式比も伴う形で）部分ヘッケ$L$値の比を含む積公式へと分解される。

---

<a id="sec-56-1"></a>
## §56.1 二重化エルミート空間と等長写像のグラフ

::: prereq
### 2次体の素イデアル分解と絶対ノルム | <!--ref:number-fields#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-number-fields-and-inert-primes.md#thm-43-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-cm-fields-and-inert-primes.md#thm-44-2)<!--/ref-->
素イデアル一意分解と絶対ノルムの乗法性、および$\mathbb{Q}(i)$における素数の不活性判定。

### CM体の内在的複素共役とエルミート形式 | <!--ref:cm-fields-inert-primes#prop-44-1|第{n}章 命題 {n}.1-->[第44章 命題 44.1](./ch44-cm-fields-and-inert-primes.md#prop-44-1)<!--/ref-->・<!--ref:hermitian-lattices#def-49-1|第{n}章 定義 {n}.1-->[第49章 定義 49.1](./ch49-hermitian-lattices-and-definite-unitary.md#def-49-1)<!--/ref-->
CM拡大$E/F$の内在的複素共役$\tau_E$、第$1$変数反線形・第$2$変数線形のエルミート形式$h$、およびユニタリ群$\mathrm{U}(V, h)$。
:::

### なぜ非退化空間と二重化空間から始めるのか

<!--ch:hermitian-lattices-->[第49章](./ch49-hermitian-lattices-and-definite-unitary.md)<!--/ch-->では非退化エルミート形式の基本定義を置いたうえで、各実素点で非零ベクトルに対し常に正の値をとる**総正定値**エルミート空間を中心に扱った。しかし<!--ch:seesaw-theta-chains-->[第53章](./ch53-theta-lifts-and-seesaw-duality.md)<!--/ch-->の下段の鎖には不定値エルミート空間が現れるうえ、たとえもとの空間$(V, h)$が総正定値であっても、符号を反転させた$-V$を直和した空間$V \oplus (-V)$は$v \in V \setminus \{0\}$に対して必ず非零の等方ベクトル$(v, v)$をもつ。したがって二重化の幾何学を組む段階では、総正定値性を仮定せず、一般の正次元・非退化エルミート空間から出発する必要がある。

以下、$E/F$をCM体（$F = E^+$は総実体、$\tau_E$は内在的複素共役）とし、$V$を$E$上の正次元ベクトル空間（$n := \dim_E V \in \mathbb{N}$、すなわち$n \ge 1$）とする。$V$上のエルミート形式$h\colon V \times V \to E$は本書を通じて第$1$変数$\tau_E$-反線形・第$2$変数$E$-線形とし、基底$\mathcal{E} = (e_1, \dots, e_n)$に関するグラム行列$H := \bigl(h(e_i, e_j)\bigr) \in M_n(E)$が$\det H \ne 0$を満たす**非退化**（non-degenerate）形式とする。

座標列ベクトル$\mathbf{x}, \mathbf{y} \in E^n$に対し$h(x, y) = \mathbf{x}^* H \mathbf{y}$（$\mathbf{x}^* := {}^t\tau_E(\mathbf{x})$）と書けるため、非退化性$\det H \ne 0$は「任意の$y \in V$について、すべての$x \in V$で$h(x, y) = 0$が成り立つならば$y = 0$である」（座標で$H\mathbf{y} = \mathbf{0} \implies \mathbf{y} = \mathbf{0}$）と同値になる。また任意の部分空間$U \subseteq V$（$U = \{0\}$を含む）に対して直交補空間を$U^\perp := \{v \in V : h(u, v) = 0\ (\forall u \in U)\}$と定めると、次元公式

$$
\dim_E U + \dim_E U^\perp = n
$$

が成り立つ。実際、$d := \dim_E U = 0$（$U = \{0\}$）なら$U^\perp = V$より$\dim_E U^\perp = n = n - 0$であり、$1 \le d \le n$のときは$U$の基底の$\mathcal{E}$-座標列ベクトルを並べた行列$C \in M_{n, d}(E)$が$\operatorname{rank} C = d$をもつ。よって随伴$C^* \in M_{d, n}(E)$も$\operatorname{rank} C^* = d$であり、正則行列$H \in \mathrm{GL}_n(E)$を右から掛けた$C^* H \in M_{d, n}(E)$の階数も$d$である。$v \in U^\perp \iff C^* H \mathbf{v} = \mathbf{0}$であるから、線形写像$\mathbf{v} \mapsto C^* H \mathbf{v}$（$E^n \to E^d$）の次元定理より$\dim_E U^\perp = \dim_E \ker(C^* H) = n - d$を得る。

<a id="def-56-1"></a>
> **定義 56.1（二重化エルミート空間・全等方部分空間・対角と反対角）**
> $(V, h)$をCM体$E/F$上の$n$次元非退化エルミート空間（$n \in \mathbb{N}$）とする。
>
> 1. **二重化空間と直積群の埋め込み**
>    台空間$V^{\square} := V \oplus V$上に符号反転和のエルミート形式
>
>    $$
>    h^{\square}\bigl((x_1, x_2),\ (y_1, y_2)\bigr) := h(x_1, y_1) - h(x_2, y_2)
>    $$
>
>    を定めたエルミート空間$(V^{\square}, h^{\square}) = V \oplus (-V)$を$(V, h)$の**二重化エルミート空間**（doubled Hermitian space）という。直積群$\mathrm{U}(V, h) \times \mathrm{U}(V, h)$は写像
>
>    $$
>    \iota^{\square}(g_1, g_2)(v_1, v_2) := (g_1 v_1,\ g_2 v_2)
>    $$
>
>    により$\mathrm{U}(V^{\square}, h^{\square})$の部分群へ埋め込まれる。
>
> 2. **全等方部分空間と極大全等方部分空間**
>    部分空間$L \subseteq V^{\square}$が任意の$z, w \in L$で$h^{\square}(z, w) = 0$を満たすとき、$L$は**全等方**（totally isotropic、すなわち$L \subseteq L^\perp$）であるという。全等方部分空間のうち包含に関して極大なものを**極大全等方部分空間**（maximal totally isotropic subspace、ラグランジアンともいう）と呼ぶ。
>
> 3. **対角部分空間と反対角部分空間**
>    $V^{\square}$の$2$つの$n$次元部分空間
>
>    $$
>    \begin{aligned}
>    V^\Delta &:= \{(v, v) : v \in V\}, \\
>    V^{-\Delta} &:= \{(v, -v) : v \in V\}
>    \end{aligned}
>    $$
>
>    をそれぞれ**対角部分空間**および**反対角部分空間**という。

$V^\Delta$の上では$h^{\square}((v, v), (w, w)) = h(v, w) - h(v, w) = 0$、$V^{-\Delta}$の上でも$h^{\square}((v, -v), (w, -w)) = h(v, w) - h(-v, -w) = 0$となり、$V$の符号によらず両者が全等方になる。次の命題により、$V^{\square}$の極大全等方部分空間の次元と、それがユニタリ変換のグラフで表される条件が決まる。

<a id="prop-56-1"></a>
> **命題 56.1（対角双対分解・極大全等方次元と等長写像のグラフ）**
> $(V, h)$を$n$次元非退化エルミート空間（$n \in \mathbb{N}$）とし、$(V^{\square}, h^{\square})$をその二重化空間とする。
>
> 1. **対角と反対角による完全双対分解**
>    $V^\Delta$と$V^{-\Delta}$はともに$n$次元全等方部分空間であり、直和分解$V^{\square} = V^\Delta \oplus V^{-\Delta}$が成り立つ。さらに$V^\Delta \times V^{-\Delta} \to E$を$(z, w) \mapsto h^{\square}(z, w)$で定めると、
>
>    $$
>    h^{\square}\bigl((x, x),\ (y, -y)\bigr) = 2h(x, y) \qquad (x, y \in V)
>    $$
>
>    により$V^\Delta$と$V^{-\Delta}$の間の非退化なペアリング（完全ペアリング）を与える。
>
> 2. **極大全等方部分空間の次元**
>    $V^{\square}$の任意の全等方部分空間$L$は$\dim_E L \le n$を満たす。さらに$L$が極大全等方部分空間であることは$\dim_E L = n$（同値に$L = L^\perp$）であることと同値である。
>
> 3. **等長写像のグラフによる特徴づけ**
>    $n$次元部分空間$L \subseteq V^{\square}$の第$2$射影$\mathrm{pr}_2(v_1, v_2) := v_2$の制限$\mathrm{pr}_2|_L\colon L \to V$が同型写像であるとき（$L \cap (V \oplus \{0\}) = \{(0, 0)\}$と同値）、$L$が全等方であることは、ある一意の等長写像$g \in \mathrm{U}(V, h)$を用いて
>
>    $$
>    L = \Gamma_+(g) := \{(gy, y) : y \in V\}
>    $$
>
>    と表されること（$\delta := -g \in \mathrm{U}(V, h)$を用いて反対角基準で$\Gamma_-(\delta) := \{(\delta y, -y) : y \in V\}$と表すこと）と同値である。とくに$(V, h)$が非零の等方ベクトルを持たないとき（総正定値または総負定値の場合を含む）、$V^{\square}$のすべての極大全等方部分空間で$\mathrm{pr}_2|_L$が自動的に同型となり、必ずこの形のグラフになる。

**証明.** **(1)** 任意の$(v_1, v_2) \in V^{\square}$は

$$
(v_1, v_2)
= \left(\frac{v_1 + v_2}{2},\ \frac{v_1 + v_2}{2}\right)
+ \left(\frac{v_1 - v_2}{2},\ -\frac{v_1 - v_2}{2}\right)
$$

と分解でき、$V^\Delta \cap V^{-\Delta} = \{(0, 0)\}$ゆえ$V^{\square} = V^\Delta \oplus V^{-\Delta}$である。全等方性は直前に確かめた通りであり、ペアリングも

$$
h^{\square}\bigl((x, x),\ (y, -y)\bigr)
= h(x, y) - h(x, -y)
= 2h(x, y)
$$

と従う。$h$が非退化で$2 \ne 0$ゆえ、このペアリングも非退化である。

**(2)** $h$の非退化性から$h^{\square}$も非退化である。よって全等方部分空間$L \subseteq L^\perp$に対し$2\dim_E L \le \dim_E L + \dim_E L^\perp = 2n$、すなわち$\dim_E L \le n$が従い、$\dim_E L = n$なら$\dim_E L^\perp = n$ゆえ$L = L^\perp$となって極大である。

逆に$d := \dim_E L < n$と仮定し、$L$が真に大きい全等方部分空間へ延ばせることを示す。$V^\Delta$は$n$次元全等方ゆえ$(V^\Delta)^\perp = V^\Delta$である。もし$L^\perp \cap V^\Delta \subseteq L$と仮定すると$L^\perp \cap V^\Delta = L \cap V^\Delta$となり、直交補空間の性質から

$$
(L + V^\Delta)^\perp
= L^\perp \cap (V^\Delta)^\perp
= L^\perp \cap V^\Delta
= L \cap V^\Delta
$$

が従う。すると$\dim_E(L + V^\Delta) = d + n - \dim_E(L \cap V^\Delta)$と非退化空間$V^{\square}$の次元公式を合わせて

$$
2n = \dim_E(L + V^\Delta) + \dim_E(L + V^\Delta)^\perp = n + d < 2n
$$

となり矛盾する。ゆえに$z \in (L^\perp \cap V^\Delta) \setminus L$がとれる。この$z$は$z \in L^\perp$かつ$h^{\square}(z, z) = 0$を満たすため、$L' := L \oplus Ez$は$L$を真に含む$(d + 1)$次元全等方部分空間となり、$L$は極大ではない。

**(3)** $\mathrm{pr}_2|_L\colon L \to V$が同型であるとき、$g := \mathrm{pr}_1 \circ (\mathrm{pr}_2|_L)^{-1} \in \operatorname{End}_E(V)$とおけば$L = \{(gy, y) : y \in V\}$と一意に書ける。任意の$x, y \in V$に対し

$$
h^{\square}\bigl((gx, x),\ (gy, y)\bigr) = h(gx, gy) - h(x, y)
$$

であるから、$L$が全等方であることはすべての$x, y \in V$で$h(gx, gy) = h(x, y)$となること、すなわち$g$が$h$を保つことと同値である。さらに$gx = 0$ならすべての$y \in V$で$h(x, y) = h(gx, gy) = 0$ゆえ非退化性から$x = 0$となり、有限次元空間上の単射線形写像として$g \in \mathrm{U}(V, h)$を得る。反対角基準では$\delta := -g \in \mathrm{U}(V, h)$と$y' := -y$により$(gy, y) = (\delta y', -y')$と表せる。

最後に$(V, h)$が非零の等方ベクトルを持たないとする。極大全等方部分空間$L \subseteq V^{\square}$において$(x, 0) \in L \cap (V \oplus \{0\})$をとると、$0 = h^{\square}((x, 0), (x, 0)) = h(x, x)$より$x = 0$が強制される。よって$\ker(\mathrm{pr}_2|_L) = \{(0, 0)\}$であり、$\dim_E L = n = \dim_E V$から$\mathrm{pr}_2|_L$は自動的に同型となる。$\blacksquare$

ここで短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の記号規約に注意しよう。命題 56.1では対角部分空間$V^\Delta = \{(v, v)\}$とグラフ$\Gamma_+(g) = \{(gy, y)\}$を主に用いたが、`[Ser26]`では`V ⊕ (-V)`を扱う際に反対角部分空間を基準にとる符号規約<!--mn:mn-56-1-->として、等長写像$\delta \in \mathrm{U}(V, h)$のグラフを$\Gamma_-(\delta) = \{(\delta y', -y')\}$と書く。しかし$y' := -y$と変数を取り替えれば$\delta = -g$に対して$(\delta y', -y') = (gy, y)$となるから、$\Gamma_-(-g) = \Gamma_+(g)$は符号の反転$\delta = -g$だけで同じ部分空間に対応する。

::: margin mn-56-1 | 反対角基準の符号規約 | 反対角部分空間を基準にとる符号規約
$\Gamma_+(g)$と$\Gamma_-(-g)$は同じ部分空間であり、単に$-1 \in \mathrm{U}(V, h)$を掛けて単位元$1$のグラフを$V^\Delta$にとるか$V^{-\Delta}$にとるかという座標の向きだけの違いです。
:::

不定値空間$(V, h)$ではどうだろうか。「不定値空間ならば必ず非グラフの極大全等方部分空間が現れる」とは限らない点に注意が必要である。たとえば$E = \mathbb{Q}(i)$、$V = E^2$上に実素点で不定値となる形式$H = \operatorname{diag}(1, -3)$（$h(x, y) = \overline{x}_1 y_1 - 3\overline{x}_2 y_2$）を入れると、実は$E$上に非零の等方ベクトルが存在しない。もし$(x_1, x_2)^t \ne (0, 0)^t$が$h(x, x) = 0$を満たせば$\overline{x}_1 x_1 = 3\overline{x}_2 x_2$より$x_2 \ne 0$であり、商$z := x_1 / x_2 \in \mathbb{Q}(i)^\times$のノルムが$\overline{z}z = 3$になる。ところが<!--ref:cm-fields-inert-primes#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-cm-fields-and-inert-primes.md#thm-44-2)<!--/ref-->より$3 \equiv 3 \pmod 4$は$\mathbb{Q}(i)$で不活性（$\mathfrak{p}_3 := 3\mathbb{Z}[i]$は素イデアル）であるため、<!--ref:number-fields#thm-43-2|第{n}章 定理 {n}.2-->[第43章 定理 43.2](./ch43-number-fields-and-inert-primes.md#thm-43-2)<!--/ref-->の素イデアル一意分解において$z\mathbb{Z}[i]$と$\overline{z}\mathbb{Z}[i]$の$\mathfrak{p}_3$-指数は同じ整数$e \in \mathbb{Z}$になり、$(\overline{z}z)\mathbb{Z}[i] = \mathfrak{p}_3^1$から$2e = 1$という矛盾が生じる。よってこの空間では命題 56.1 (3)の末尾がそのまま成り立ち、極大全等方部分空間はすべてグラフになる。

一方、不定値空間が**$E$上に非零の等方ベクトルをもつ場合**には、どの等長写像のグラフにもならない極大全等方部分空間が実際に現れる。一般にも等方ベクトル$v \in V \setminus \{0\}$があれば、$(v, 0)$が張る$1$次元全等方部分空間$E(v, 0) \subseteq V^{\square}$を命題 56.1 (2)の証明の手順で極大全等方部分空間$L$まで延ばすことで、$(v, 0) \in \ker(\mathrm{pr}_2|_L)$より非グラフとなる$L$が得られる。具体例として、$E = \mathbb{Q}(i)$、$V = E^2$に形式$H = \operatorname{diag}(1, -1)$（$h(x, y) = \overline{x}_1 y_1 - \overline{x}_2 y_2$）を入れた空間を手計算しよう。$v_0 := (1, 1)^t \in V \setminus \{0\}$は$h(v_0, v_0) = 1 - 1 = 0$を満たす等方ベクトルであり、$D := E v_0 \subset V$は$1$次元全等方部分空間である。二重化空間$V^{\square} = V \oplus (-V)$内の部分空間

$$
D \oplus D := \bigl\{(\alpha v_0,\ \beta v_0) : \alpha, \beta \in E\bigr\} \subset V^{\square}
$$

をとると、$\dim_E(D \oplus D) = 2 = \dim_E V$であり、任意の$2$元に対し

$$
h^{\square}\bigl((\alpha v_0, \beta v_0),\ (\gamma v_0, \delta v_0)\bigr)
= \overline{\alpha}\gamma\,h(v_0, v_0) - \overline{\beta}\delta\,h(v_0, v_0) = 0
$$

ゆえ、命題 56.1 (2)から$D \oplus D$は極大全等方部分空間である。ところが$(v_0, 0) \in (D \oplus D) \cap (V \oplus \{0\})$が非零であり$\mathrm{pr}_2(v_0, 0) = 0$となるため、$\mathrm{pr}_2|_{D \oplus D}$は同型ではなく、$D \oplus D$はいかなる$g \in \mathrm{U}(V, h)$のグラフ$\Gamma_+(g)$にも一致しない（一般的な分類は<!--ex:doubling-rallis#exr-56-1|問題 {n}.1-->[問題 56.1](../exercises/ex56.md#exr-56-1)<!--/ex-->）。

### 相対位置の1変数化と安定化群の乗数

二重化空間の幾何がなぜ二変数の積を「相対位置$1$変数」に畳み込むのかを見ておこう。$G := \mathrm{U}(V, h)$とおき、直積の元$(g_1, g_2) \in G \times G$の埋め込み像$\iota^{\square}(g_1, g_2) \in \mathrm{U}(V^{\square}, h^{\square})$（大きい群の元）を対角部分空間$V^\Delta = \Gamma_+(1)$へ作用させると、

$$
\iota^{\square}(g_1, g_2)(V^\Delta)
= \bigl\{(g_1 v, g_2 v) : v \in V\bigr\}
= \bigl\{(g_1 g_2^{-1} y, y) : y \in V\bigr\}
= \Gamma_+(g_1 g_2^{-1})
$$

となる。したがって$\iota^{\square}(g_1, g_2)(V^\Delta) = V^\Delta$となるための必要十分条件は$g_1 g_2^{-1} = 1$、すなわち$(g_1, g_2)$が**対角部分群**$\Delta G := \{(h, h) : h \in G\} \subset G \times G$に属することである。

商集合には左剰余類$(G \times G)/\Delta G$と右剰余類$\Delta G \backslash (G \times G)$の$2$通りがあり、非可換群$G$では両者を同じ商集合の上で取り替えられない。まず左剰余類では、$(g_1', g_2') \in (g_1, g_2)\Delta G$は$g_1' = g_1 h,\ g_2' = g_2 h$（$\exists h \in G$）と同値で$g_1'(g_2')^{-1} = g_1 g_2^{-1}$を満たし、逆に$g_1'(g_2')^{-1} = g_1 g_2^{-1}$なら$h := g_1^{-1}g_1' = g_2^{-1}g_2' \in G$が$(g_1', g_2') = (g_1 h, g_2 h)$を与える。さらに任意の$g \in G$は$(g, 1)\Delta G$の像$g \cdot 1^{-1} = g$として得られるため全射でもあり、写像$(g_1, g_2)\Delta G \mapsto g_1 g_2^{-1}$が全単射$(G \times G)/\Delta G \xrightarrow{\sim} G$（幾何の相対位置）を定める。

これに対して右剰余類では、$(g_1', g_2') \in \Delta G(g_1, g_2) \iff (g_1')^{-1}g_2' = g_1^{-1}g_2$（$h := g_1' g_1^{-1} = g_2' g_2^{-1}$）から単射性が従い、任意の$g \in G$が$\Delta G(1, g)$の像$1^{-1} \cdot g = g$となることから全射性も従う。よって写像$\Delta G(g_1, g_2) \mapsto g_1^{-1}g_2$が全単射$\Delta G \backslash (G \times G) \xrightarrow{\sim} G$を定め、次節の右移動作用素の内積計算に直接つながる。

大きな群$\mathrm{U}(V^{\square}, h^{\square})$の中で$V^\Delta$の安定化群と$V^{-\Delta}$の安定化群は$\iota^{\square}(1, -1)$による共役で移り合う。以下では反対角空間の安定化群$P := \operatorname{Stab}_{\mathrm{U}(V^{\square}, h^{\square})}(V^{-\Delta})$（ジーゲル放物型部分群）に統一し、$P$の元と長さの伸縮を$1$次元実素点（$V_{\mathbb{R}} = \mathbb{C},\ h(x, y) = \overline{x}y$）で手計算しよう。

直和分解$V^{\square}_{\mathbb{R}} = V^\Delta_{\mathbb{R}} \oplus V^{-\Delta}_{\mathbb{R}}$（対角、反対角の順）に沿う基底$e_+ = (1, 1) \in V^\Delta_{\mathbb{R}}$と$e_- = (1, -1) \in V^{-\Delta}_{\mathbb{R}}$をとると、命題 56.1 (1)より$h^{\square}$のグラム行列は$H^{\square} = \begin{pmatrix} 0 & 2 \\ 2 & 0 \end{pmatrix}$となる。任意の$a \in \mathbb{C}^\times$および純虚数$z \in i\mathbb{R}$（$\overline{z} = -z$）に対して行列

$$
\begin{aligned}
m(a) &:= \begin{pmatrix} \overline{a}^{-1} & 0 \\ 0 & a \end{pmatrix}, \\
N_z &:= \begin{pmatrix} 1 & 0 \\ z & 1 \end{pmatrix}
\end{aligned}
$$

をとると、いずれも第$2$基底$e_-$の張る$V^{-\Delta}_{\mathbb{R}}$を保ち（$m(a)e_- = a e_-,\ N_z e_- = e_-$）、$H^{\square}m(a) = \begin{pmatrix} 0 & 2a \\ 2\overline{a}^{-1} & 0 \end{pmatrix}$および$H^{\square}N_z = \begin{pmatrix} 2z & 2 \\ 2 & 0 \end{pmatrix}$より

$$
\begin{aligned}
m(a)^* H^{\square} m(a)
&= \begin{pmatrix} a^{-1} & 0 \\ 0 & \overline{a} \end{pmatrix}
\begin{pmatrix} 0 & 2a \\ 2\overline{a}^{-1} & 0 \end{pmatrix}
= H^{\square}, \\
N_z^* H^{\square} N_z
&= \begin{pmatrix} 1 & -z \\ 0 & 1 \end{pmatrix}
\begin{pmatrix} 2z & 2 \\ 2 & 0 \end{pmatrix}
= H^{\square}
\end{aligned}
$$

を満たして形式$h^{\square}$を保つから、$m(a), N_z \in P$である。とくに$z \in i\mathbb{R} \setminus \{0\}$のとき$N_z e_+ = e_+ + z e_- \notin V^\Delta_{\mathbb{R}}$となって対角空間$V^\Delta_{\mathbb{R}}$を保たないため、$V^{-\Delta}$と$V^\Delta$の安定化群は実際に異なる部分群である。さらに$m(a)$で$N_z$を共役すると

$$
\begin{aligned}
m(a)\,N_z\,m(a)^{-1}
&= \begin{pmatrix} \overline{a}^{-1} & 0 \\ az & a \end{pmatrix}
\begin{pmatrix} \overline{a} & 0 \\ 0 & a^{-1} \end{pmatrix} \\
&= \begin{pmatrix} 1 & 0 \\ \lvert a\rvert^2 z & 1 \end{pmatrix}
= N_{\lvert a\rvert^2 z}
\end{aligned}
$$

となり、純虚軸$z = it$（$t \in \mathbb{R}$）上の長さ要素$dt$は$\lvert a\rvert^2$倍に伸びる。これに対して対角部分群$\Delta\mathrm{U}(1)$上では$a \in \mathrm{U}(1)$ゆえ$\lvert a\rvert = 1$となり、長さ要素の倍率は常に$1$に保たれる。

---

<a id="sec-56-2"></a>
## §56.2 有限群の相関展開と指標対角化

::: prereq
### 有限アーベル群の群指標と第1直交関係 | <!--ref:dirichlet-characters#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-characters-and-l-functions.md#prop-38-1)<!--/ref-->・<!--ref:dirichlet-characters#thm-38-1|定理 {n}.1-->[定理 38.1](./ch38-dirichlet-characters-and-l-functions.md#thm-38-1)<!--/ref-->
有限アーベル群$G$の双対群$\widehat{G}$、群指標全体の位数$\#\widehat{G} = \#G$、および群上の第1直交関係。

### 複素グラム行列式と列の変換則 | <!--ref:gram-upper-bound#def-55-1|第{n}章 定義 {n}.1-->[第55章 定義 55.1](./ch55-inert-factor-extraction-and-gram-upper-bound.md#def-55-1)<!--/ref-->・<!--ref:gram-upper-bound#thm-55-1|定理 {n}.1-->[定理 55.1](./ch55-inert-factor-extraction-and-gram-upper-bound.md#thm-55-1)<!--/ref-->
グラム行列$G(\mathbf{y})$、行列式$\det G(\mathbf{y})$、および線形変換による$\lvert\det C\rvert^2$倍の変換則。

### 相対位置による商集合の縮約 | <!--ref:doubling-rallis#sec-56-1|§{n}.1-->[§56.1](#sec-56-1)<!--/ref-->
右剰余類空間$\Delta G \backslash (G \times G)$の点$\Delta G(g_1, g_2)$と相対位置$g_1^{-1}g_2 \in G$の対応。
:::

### 巡回群 $C_4$ での相関と捻りによる潰れ

本番の非可換アデール群に進む前に、有限群の線形代数によって「二変数の内積を相対位置の相関和に展開し、固有値の積として像の体積の二乗（グラム行列式）を読む」仕組みを手計算で確かめよう。

巡回群$C_4 := \mathbb{Z}/4\mathbb{Z} = \{0, 1, 2, 3\}$上の複素数値関数空間$\mathcal{F}(C_4) := \mathbb{C}^{C_4}$に、平均内積（第$1$変数反線形・第$2$変数線形）と右移動作用素を

$$
\begin{aligned}
\langle f_1, f_2 \rangle_{C_4} &:= \frac{1}{4}\sum_{x \in C_4} \overline{f_1(x)}\,f_2(x), \\
(R_h f)(x) &:= f(x + h) \qquad (h \in C_4)
\end{aligned}
$$

で定める。$4$個の群指標$c_j(x) := i^{jx}$（$j = 0, 1, 2, 3$）は第$1$直交関係により$\mathcal{F}(C_4)$の正規直交基底をなし、$R_h c_j = i^{jh} c_j$かつ$R_h^* = R_{-h}$を満たす。

ここで$L := I + R_1$とおくと、随伴との合成は

$$
L^* L = (I + R_{-1})(I + R_1) = 2I + R_1 + R_{-1}
$$

となる。各$c_j$への作用を計算すると$L c_j = (1 + i^j)c_j$であり、

$$
\begin{aligned}
L^* L c_0 &= (2 + 1 + 1)c_0 = 4c_0, \\
L^* L c_1 &= (2 + i - i)c_1 = 2c_1, \\
L^* L c_2 &= (2 - 1 - 1)c_2 = 0, \\
L^* L c_3 &= (2 - i + i)c_3 = 2c_3
\end{aligned}
$$

となって$L^* L$の固有値は順に$4, 2, 0, 2$である。とくに$c_2$は$L c_2 = 0$と消える一方、$2$列$(c_0, c_1)$の像のグラム行列は$\operatorname{diag}(4, 2)$となり行列式は$8$である。

次に$R_1$の係数に位数$4$の$1$の冪根$i$を掛けた$L' := I + i R_1$を比べよう。$(L')^* = I - i R_{-1}$より

$$
(L')^* L' = (I - i R_{-1})(I + i R_1) = 2I + i R_1 - i R_{-1}
$$

となり、$L' c_j = (1 + i^{j+1})c_j$から$(L')^* L'$の固有値は$j = 0, 1, 2, 3$の順に$2, 0, 2, 4$へずれる。その結果、先の$2$列$(c_0, c_1)$を$L'$で送った像のグラム行列は$\operatorname{diag}(2, 0)$となって体積が$0$に潰れる（他方$(c_0, c_3)$を選べば$L$でも$L'$でも行列式$8$が保たれる）。

正規化の違いによる定数倍も確認しておこう。上の平均内積$\frac{1}{\#G}\sum_{x \in G}\overline{f_1(x)}f_2(x)$の代わりに$\frac{1}{\#G}$を付けない和の内積$\sum_{x \in G}\overline{f_1(x)}f_2(x)$をとる場合（$L = \sum_{h \in G} a_h R_h$はそのまま）、作用素$L$および$L^* L$の固有値は変わらないがグラム行列の各成分が$\#G$倍になるため、$d$本の列の像のグラム行列式は$(\#G)^d$倍になる。逆に平均内積を保ったまま作用素を平均化作用素$\frac{1}{\#G}L$に替えると、$L$の固有値は$(\#G)^{-1}$倍、$L^* L$の固有値と直後の定理 56.1 (1)で定義する相関係数$c_L(g)$は$(\#G)^{-2}$倍、$d$本の像のグラム行列式は$(\#G)^{-2d}$倍になる。

### 一般の有限群の相関展開とアーベル群の対角化

<a id="thm-56-1"></a>
> **定理 56.1（畳み込み作用素の相関展開・有限アーベル群での対角化とグラム行列式）**
> $G$を有限群とし、$\mathcal{F}(G) := \mathbb{C}^G$に平均内積$\langle f_1, f_2 \rangle_G := \frac{1}{\#G}\sum_{x \in G}\overline{f_1(x)}f_2(x)$と右移動$(R_h f)(x) := f(xh)$を与える。複素数族$\{a_h\}_{h \in G}$に対し作用素$L := \sum_{h \in G} a_h R_h \in \operatorname{End}_{\mathbb{C}}(\mathcal{F}(G))$を定める。
>
> 1. **相対位置への相関展開（任意の有限群$G$）**
>    任意の$f_1, f_2 \in \mathcal{F}(G)$に対して、
>
>    $$
>    \begin{aligned}
>    \langle L f_1, L f_2 \rangle_G &= \sum_{g \in G} c_L(g)\,\langle f_1, R_g f_2 \rangle_G, \\
>    c_L(g) &:= \sum_{h \in G} \overline{a_h}\,a_{hg}
>    \end{aligned}
>    $$
>
>    が成り立つ。
>
> 2. **指標基底による対角化（有限アーベル群$G$）**
>    さらに$G$が有限アーベル群であるとき、双対群$\widehat{G}$は$\mathcal{F}(G)$の正規直交基底をなし、フーリエ係数$\widehat{a}(\chi) := \sum_{h \in G} a_h \chi(h)$（$\chi \in \widehat{G}$）に対して
>
>    $$
>    L\chi = \widehat{a}(\chi)\chi, \qquad L^* L \chi = \lvert\widehat{a}(\chi)\rvert^2 \chi
>    $$
>
>    が成り立つ。
>
> 3. **部分空間上のグラム行列式（有限アーベル群$G$）**
>    $G$が有限アーベル群のとき、相異なる指標$\chi_1, \dots, \chi_d \in \widehat{G}$が張る部分空間$\mathcal{H} := \operatorname{span}_{\mathbb{C}}\{\chi_1, \dots, \chi_d\}$の任意の基底$\mathbf{y} = (y_1, \dots, y_d)$に対し、像$L\mathbf{y} = (Ly_1, \dots, Ly_d)$のグラム行列式は
>
>    $$
>    \det G(L\mathbf{y}) = \det G(\mathbf{y})\,\prod_{s=1}^d \lvert\widehat{a}(\chi_s)\rvert^2
>    $$
>
>    を満たす。とくに$L\mathbf{y}$が線形独立であるための必要十分条件はすべての$1 \le s \le d$で$\widehat{a}(\chi_s) \ne 0$となることである。

**証明.** **(1)** 任意の$h_1, h_2 \in G$に対し、和の変数$x$を$y = x h_1$に取り替えると$x h_2 = y h_1^{-1} h_2$ゆえ

$$
\langle R_{h_1} f_1, R_{h_2} f_2 \rangle_G
= \frac{1}{\#G}\sum_{y \in G} \overline{f_1(y)}\,f_2(y h_1^{-1} h_2)
= \langle f_1, R_{h_1^{-1}h_2} f_2 \rangle_G
$$

となる（この変数変換は$G$の可換性を用いない）。半双線形性（第$1$変数反線形・第$2$変数線形性）で展開し、$g := h_1^{-1}h_2$（$h_2 = h_1 g$）とおいて$h_1 = h$と記せば

$$
\begin{aligned}
\langle L f_1, L f_2 \rangle_G
&= \sum_{h_1, h_2 \in G} \overline{a_{h_1}} a_{h_2}\,\langle f_1, R_{h_1^{-1}h_2} f_2 \rangle_G \\
&= \sum_{g \in G} \left(\sum_{h \in G} \overline{a_h} a_{hg}\right)\langle f_1, R_g f_2 \rangle_G
\end{aligned}
$$

を得る。

**(2)** <!--ref:dirichlet-characters#prop-38-1|第{n}章 命題 {n}.1-->[第38章 命題 38.1](./ch38-dirichlet-characters-and-l-functions.md#prop-38-1)<!--/ref--> (2)と<!--ref:dirichlet-characters#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-characters-and-l-functions.md#thm-38-1)<!--/ref--> (1)より、$\#\widehat{G} = \#G = \dim_{\mathbb{C}} \mathcal{F}(G)$かつ$\langle \chi_1, \chi_2 \rangle_G = \delta_{\chi_1, \chi_2}$ゆえ$\widehat{G}$は$\mathcal{F}(G)$の正規直交基底をなす。また任意の$\chi \in \widehat{G}$と$x \in G$で

$$
(L\chi)(x)
= \sum_{h \in G} a_h \chi(xh)
= \left(\sum_{h \in G} a_h \chi(h)\right)\chi(x)
= \widehat{a}(\chi)\chi(x)
$$

となり、$\langle \chi', L^* L \chi \rangle_G = \langle L\chi', L\chi \rangle_G = \overline{\widehat{a}(\chi')}\widehat{a}(\chi)\delta_{\chi', \chi}$から$L^* L \chi = \lvert\widehat{a}(\chi)\rvert^2 \chi$を得る。

**(3)** 正規直交基底$\chi_1, \dots, \chi_d$に関して$y_k = \sum_{s=1}^d C_{sk}\chi_s$（$C \in \mathrm{GL}_d(\mathbb{C})$）と展開すると、$\mathcal{H}$の内積から$G(\mathbf{y}) = C^* C$である。一方(2)より$Ly_k = \sum_{s=1}^d \widehat{a}(\chi_s) C_{sk} \chi_s$であるから、対角行列$D := \operatorname{diag}\bigl(\widehat{a}(\chi_1), \dots, \widehat{a}(\chi_d)\bigr)$を用いて

$$
G(L\mathbf{y}) = (DC)^*(DC) = C^* (D^* D) C
$$

となる。したがって行列式の積法則により

$$
\det G(L\mathbf{y})
= \lvert\det C\rvert^2 \det(D^* D)
= \det G(\mathbf{y})\,\prod_{s=1}^d \lvert\widehat{a}(\chi_s)\rvert^2
$$

が成り立ち、$\det G(\mathbf{y}) > 0$ゆえ線形独立性の同値条件も直ちに従う。$\blacksquare$

定理 56.1で見た通り、相対位置への相関展開(1)は非可換群でもそのまま成り立つのに対し、$1$次元指標の正規直交基底による対角化(2)・(3)は可換群に限られる（非可換群$S_3$での反例は<!--ex:doubling-rallis#exr-56-2|問題 {n}.2-->[問題 56.2](../exercises/ex56.md#exr-56-2)<!--/ex-->で調べる）。本番のテータリフト鎖に現れる階数$2$以上のユニタリ群は非可換な連続アデール群であり、テータリフトは異なる$2$群の保型商を結ぶ作用素であるため、$1$次元指標で空間全体を同時対角化してそのまま移すことはできない。なお<!--ref:doubling-rallis#sec-56-5|§{n}.5-->[§56.5](#sec-56-5)<!--/ref-->に現れる補助行列式$Z_j(\xi^j)$も、<!--ch:seesaw-theta-chains-->[第53章](./ch53-theta-lifts-and-seesaw-duality.md)<!--/ch-->の鎖の途中の矢印の行列式ではない。次節では、本物のアデール群上で二変数を相対位置へ畳み込むラリス内積公式へ進む。

---

<a id="sec-56-3"></a>
## §56.3 二重化ゼータ積分とラリス内積公式

::: prereq
### シュワルツ関数と開展公式 | <!--ref:improper-schwartz#def-18-2|第{n}章 定義 {n}.2-->[第18章 定義 18.2](./ch18-improper-integrals-and-schwartz-space.md#def-18-2)<!--/ref-->・<!--ref:lattice-theta-poincare#lem-48-4|第{n}章 補題 {n}.4-->[第48章 補題 48.4](./ch48-lattice-theta-and-poincare-series.md#lem-48-4)<!--/ref-->
多項式尺度より速く減衰する急減少関数の考え方、および剰余類和を基本領域上の積分で開展して軌道積分へ変える手法。

### 代数的保型形式のレベル体積と内積 | <!--ref:algebraic-automorphic-forms#def-50-2|第{n}章 定義 {n}.2-->[第50章 定義 50.2](./ch50-definite-unitary-and-algebraic-modular-forms.md#def-50-2)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-50-3|定理 {n}.3-->[定理 50.3](./ch50-definite-unitary-and-algebraic-modular-forms.md#thm-50-3)<!--/ref-->
有限アデール群のコンパクト開部分群による右不変性と、指数比で定まるレベル体積。

### テータリフトと二重化エルミート空間 | <!--ref:seesaw-theta-chains#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-theta-lifts-and-seesaw-duality.md#thm-53-1)<!--/ref-->・<!--ref:doubling-rallis#prop-56-1|§{n}.1 命題 {n}.1-->[§56.1 命題 56.1](#prop-56-1)<!--/ref-->
第$2$変数線形の内積規約とテータリフト、および二重化空間$V^{\square} = V \oplus (-V)$の極大全等方部分空間。
:::

### ジーゲル＝ヴェイユ公式と二重化ゼータ積分の発想

群$\mathrm{U}(V)$から別の群$\mathrm{U}(W)$へのテータリフト$\Theta_{f'} y', \Theta_f y$の保型商$[\mathrm{U}(W)] := \mathrm{U}(W)(F)\backslash \mathrm{U}(W)(\mathbb{A}_F)$上の内積$\langle \Theta_{f'} y', \Theta_f y \rangle_{[\mathrm{U}(W)]}$を、個々のフーリエ係数や有限類和に戻さずに直接計算したい。そのために$2$つのテータ核の積を二重化空間$V^{\square} = V \oplus (-V)$上の単一のテータ核と見なし、まず$[\mathrm{U}(W)]$上の積分を計算してから残りの変数を整理する二重化ゼータ積分を用いる。

本節では**ルーク・サーナウ**（Luke Sernau）らによる短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の名前空間`New.SiegelWeil`およびファイル`Lib/SiegelWeil/RallisInner/Doubling.lean`・`SharpData.lean`（宣言`siegel_weil`、`integral_conj_theta_mul_theta`、`inner_product_formula`、`IsSharp.petersson_lift_eq_integral`）で定式化・証明された文献結果を用いる。そこではCM体$E$と総実部分体$F = E^+$上に、分裂指標・シュワルツ＝ブリュア空間上のヴェイユ表現とテータ汎関数・正規化されたハール測度をまとめたヴェイユデータ（`WeilData`）を固定する。さらにエルミート空間$V$（階数$n$）と$W$（階数$u$）はいずれもユニモジュラーな指定データ（各無限素点での指定符号と、グラム行列を無限素点ではその符号の対角行列に、すべての有限素点では単位行列に移すアデール基点の組）をもち、階数の間に**絶対収束域（安定範囲）$u > 2n$**を仮定する。

初読者向けに、ここに現れる表現論の基本用語を補足しておこう。不定値群では保型商$[\mathrm{U}(V)]$が非コンパクトになり得るため、**急減少**（rapidly decreasing）とは直観的には無限遠の方向へ任意の多項式尺度より速い減衰を要求する条件であり、そのもとでテータ核との積の可積分性が以下の各定理で保証される。次にアデール上の試験関数空間である**シュワルツ＝ブリュア空間**$\mathcal{S}\bigl(\operatorname{Hom}_E(V, W)(\mathbb{A}_F)\bigr)$の典型的な元は、実素点側の全座標をまとめたシュワルツ関数と、有限アデール側で局所定数かつコンパクト台をもつ関数（ほとんどの有限素点では基準格子の指示関数である標準**真空**にとる）を組み合わせた関数として与えられる。また無限素点側の**フォック空間**（Fock space、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Lib/Weil/Fock/Basic.lean`）には、エルミート形式の符号に応じた座標$\zeta(x)$（正の座標を複素共役にとる）の多項式$P$に対する$P(\zeta(x))\exp(-\lvert x\rvert^2 / 2)$が属する。

$2$つのテータ関数の共役積$\overline{\theta_{f'}(g', h)}\,\theta_f(g, h)$を$[\mathrm{U}(W)]$上で積分し、**体積$\operatorname{vol}([\mathrm{U}(W)])$で割った平均値**をとると（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`siegel_weil`）、絶対収束域$u > 2n$のもとで、二重化空間$V^{\square} = V \oplus (-V)$のすべての$n$次元極大全等方部分空間$L$（命題 56.1 (2)）にわたる空間和に一致する。したがって体積で割らない通常の積分には$\operatorname{vol}([\mathrm{U}(W)])$が掛かる。各$L$に対応するのは、$L$に合わせた完全分裂のシュレーディンガー模型においてベクトル$0$で試験関数を評価した$1$つの**原点での評価値**（フーリエ展開の定数項そのものとは別の量）であり、空間和はそれらの総和として$u > 2n$で絶対収束する。なお、$L$の集合を反対角安定化群$P(F)$の剰余類$P(F)\backslash\mathrm{U}(V^{\square})(F)$と結ぶ場合（$\gamma \mapsto \gamma^{-1}(V^{-\Delta})$）でも、その全射性を主張するには全等方基底への双対基底を直交補正して双曲基底へ延ばす証明などが必要になるため、ここでは和の添字を直接$V^{\square}$の極大全等方部分空間全体にとる。

歴史的な背景を補うと、**イリヤ・ピアテツキ＝シャピロ**（Ilya Piatetski-Shapiro）と**スティーヴン・ラリス**（Stephen Rallis）の1987年の共著論考[`[PSR87]`](../references/bibliography.md#bib-psr87)（LNM 1254 所収、pp. 1–52）およびラリスの別の著作[`[Ral87]`](../references/bibliography.md#bib-ral87)（LNM 1245）は、極大全等方部分空間の和に複素変数$s \in \mathbb{C}$を入れた退化アイゼンシュタイン級数$E(g, s)$と二重化ゼータ積分を論じた（ただし一般の$s$における正規化規約は文献により異なるため、以下では絶対収束域$u > 2n$に限定した[`[Ser26]`](../references/bibliography.md#bib-ser26)の定式化のみを用いる）。

### 非グラフ軌道を消す条件 `IsClean` とラリス内積公式

$V^{\square}$の極大全等方部分空間$L$を$\mathrm{U}(V)(F) \times \mathrm{U}(V)(F)$の軌道に分けると、命題 56.1 (3)のグラフ軌道$\Gamma_-(\delta)$（$\delta \in \mathrm{U}(V)(F)$）のほかに、§56.1の$D \oplus D$のように$\mathrm{pr}_2|_L$が同型にならない非グラフ軌道が現れることがある。そうした非グラフ軌道の寄与をすべて消すための条件が、[`[Ser26]`](../references/bibliography.md#bib-ser26)（`Lib/SiegelWeil/RallisInner/Doubling.lean`）の`IsClean`である。シュワルツ＝ブリュア関数$f \in \mathcal{S}\bigl(\operatorname{Hom}_E(V, W)(\mathbb{A}_F)\bigr)$が`IsClean`を満たすとは、次のいずれかが成り立つことをいう：

- $V$のすべての無限素点とすべての基底方向にわたって、エルミート形式の対角符号が互いに等しく揃う（すなわち総正定値または総負定値である。各素点の正負の個数が素点間で同一という意味ではない）。このとき$V$は非零の等方ベクトルを持たず、命題 56.1 (3)の末尾により$V^{\square}$の極大全等方部分空間はすべてグラフになり、非グラフ軌道自体が存在しない。
- または、自身の複素共役と交わらない有限素点の集合$A$（$A \cap \tau_E(A) = \varnothing$、有限集合に限らない）、$A$上のシュワルツ＝ブリュア条件（`IsSchwartzBruhat`）を満たす関数$\Psi$、有限素点$w$、および$f_0 \in \mathcal{S}\bigl(\operatorname{Hom}_E(V, W)(\mathbb{A}_F)\bigr)$が存在して$f = \operatorname{schrodingerOp}(A, \Psi, f_0)$と表され、かつすべての$y$について「$\Psi(y) \ne 0$ならば局所成分$y_w$（局所$u \times n$行列）が左逆元をもつ」が成り立つ（とくに$A$を有限集合にとり$w \in A$を選ぶ構成は、この十分条件の特殊な場合である）。

この条件`IsClean`と$u > 2n$のもとでは、非グラフ軌道の原点評価がすべて$0$に落ち、グラフ軌道$\gamma \in \mathrm{U}(V)(F)$のみが残って[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`integral_conj_theta_mul_theta`（`Doubling.lean`）が成立する：

$$
\begin{aligned}
&\int_{[\mathrm{U}(W)]} \overline{\theta_{f'}(g', h)}\,\theta_f(g, h)\,dh \\
&\qquad = \operatorname{vol}\bigl([\mathrm{U}(W)]\bigr)
\sum_{\gamma \in \mathrm{U}(V)(F)} \bigl\langle f',\ \omega_{1, b}\bigl((g')^{-1}\gamma g,\ 1\bigr)f \bigr\rangle.
\end{aligned}
$$

ここで$g', g \in \mathrm{U}(V)(\mathbb{A}_F)$はアデール群の元である。商$[\mathrm{U}(V)] := \mathrm{U}(V)(F)\backslash \mathrm{U}(V)(\mathbb{A}_F)$上の積分では各剰余類の代表元$g', g \in \mathrm{U}(V)(\mathbb{A}_F)$をとるが、代表元を左から有理点$\delta', \delta \in \mathrm{U}(V)(F)$倍しても$(\delta' g')^{-1}\gamma(\delta g) = (g')^{-1}\bigl((\delta')^{-1}\gamma\delta\bigr)g$は和の添字$\gamma \in \mathrm{U}(V)(F)$の置換を与えるだけであり、保型関数$y', y$も左$\mathrm{U}(V)(F)$-不変である。したがってこの等式に$\overline{y'(g')}\,y(g)$を掛けた被積分関数は代表元の選び方に依らず、$[\mathrm{U}(V)] \times [\mathrm{U}(V)]$上で積分できる（絶対収束と積分・無限和の順序交換は同文献の`inner_product_formula`で保証される）。

代表元$g', g \in \mathrm{U}(V)(\mathbb{A}_F)$に対して$x := (g')^{-1}\gamma g \in \mathrm{U}(V)(\mathbb{A}_F)$とおくと$\gamma g = g' x$であり、$y$の左$\mathrm{U}(V)(F)$-不変性から$y(g) = y(\gamma g) = y(g' x) = (R_x y)(g')$となる。$\gamma \in \mathrm{U}(V)(F)$の和と$[\mathrm{U}(V)]$上の代表元$g$の積分を開展（<!--ref:lattice-theta-poincare#lem-48-4|第{n}章 補題 {n}.4-->[第48章 補題 48.4](./ch48-lattice-theta-and-poincare-series.md#lem-48-4)<!--/ref-->と同型の剰余類展開）すれば$\gamma g$がアデール群$\mathrm{U}(V)(\mathbb{A}_F)$全体を覆い、ハール測度の左移動不変性から外側の積分変数は$x \in \mathrm{U}(V)(\mathbb{A}_F)$へ移る。残る内側の$[\mathrm{U}(V)]$上の積分（代表元$g'$）がちょうど$\langle y', R_x y \rangle_{[\mathrm{U}(V)]}$にまとまり、次のラリス内積公式を得る。

<a id="thm-56-2"></a>
> **定理 56.2（安定範囲におけるラリス内積公式）**
> CM体$E/F$上に上記ヴェイユデータとユニモジュラーな指定データをもつ階数$n$のエルミート空間$V$および階数$u$のエルミート空間$W$をとり、絶対収束域$u > 2n$を仮定する。$a, b$を$\mathrm{U}(1)$の保型指標、$f', f \in \mathcal{S}\bigl(\operatorname{Hom}_E(V, W)(\mathbb{A}_F)\bigr)$を試験関数として$f$が上記`IsClean`を満たすとし、$y', y$を保型商$[\mathrm{U}(V)]$上急減少な保型関数とする。対核`pairThetaKer V W a b`から定まるテータリフト$\Theta_{f'} y', \Theta_f y$（内積は第$1$変数反線形・第$2$変数線形）について、右辺の積分は絶対収束し、
>
> $$
> \begin{aligned}
> &\bigl\langle \Theta_{f'} y',\ \Theta_f y \bigr\rangle_{[\mathrm{U}(W)]} \\
> &\qquad = \operatorname{vol}\bigl([\mathrm{U}(W)]\bigr)
> \int_{\mathrm{U}(V)(\mathbb{A}_F)} \bigl\langle f',\ \omega_{1, b}(g, 1)f \bigr\rangle\,\bigl\langle y',\ R_g y \bigr\rangle_{[\mathrm{U}(V)]}\,dg
> \end{aligned}
> \tag{56.1}
> $$
>
> が成り立つ。ただし$(R_g y)(h) := y(hg)$（$g, h \in \mathrm{U}(V)(\mathbb{A}_F)$）であり、$\omega_{1, b}$は対応するヴェイユ表現である。

式`(56.1)`の左辺および右辺内側の内積$\langle y', R_g y \rangle_{[\mathrm{U}(V)]}$が有理点群で割った保型商の上で評価されるのに対し<!--mn:mn-56-2-->、外側の積分は有理点群で割る前のアデール群$\mathrm{U}(V)(\mathbb{A}_F)$全体にわたる点に注意しよう。この区別は<!--ref:doubling-rallis#thm-56-1|§{n}.2 定理 {n}.1-->[§56.2 定理 56.1](#thm-56-1)<!--/ref--> (1)における「$x \in G$の和と$g \in G$の相対位置和」の対比に対応している。

::: margin mn-56-2 | 保型商とアデール群の区別 | 有理点群で割った保型商の上で評価されるのに対し
左辺の内積は$[\mathrm{U}(W)] = \mathrm{U}(W)(F)\backslash\mathrm{U}(W)(\mathbb{A}_F)$、内側の内積は$[\mathrm{U}(V)] = \mathrm{U}(V)(F)\backslash\mathrm{U}(V)(\mathbb{A}_F)$上の積分（総定値でレベルと重み型を指定した場合は有限類和）ですが、外側の変数$g$は商空間ではなく群$\mathrm{U}(V)(\mathbb{A}_F)$全体を走ります。
:::

### 条件 `IsSharp` による実積分とラリス級数への分離

式`(56.1)`の積分を実際の計算や$L$値評価に結び付けるには、無限素点（アルキメデス部分）のフォック空間ベクトルと有限アデール部分のデータを切り分ける必要がある。[`[Ser26]`](../references/bibliography.md#bib-ser26)（`Lib/Adelic/Unitary/Defs.lean`・`Doubling.lean`・`SharpData.lean`の宣言`IsSharp.petersson_lift_eq_integral`）では、試験関数$f = f' = v \otimes F_0$（$v$はフォック空間ベクトル、$F_0$は有限アデール部分のシュワルツ＝ブリュア関数）に対し、標準レベル$K_0 \subset \mathrm{U}(V)(\mathbb{A}_{F, f})$、ここではコンパクト開部分群とする$J \subseteq \mathrm{U}(V)(\mathbb{A}_{F, f})$、および有限素点の有限集合$S_0$を組にした次の分離条件`IsSharp`を用いる：

1. 任意のフォック空間ベクトル$v$に対して、$v \otimes F_0$は$S_0$の外側で真空（球面標準元）であり、かつ`IsClean`を満たす。
2. $F_0$は真空の有限アデール平行移動が張る空間に属し、かつ自己内積$\langle F_0, F_0 \rangle \ne 0$を満たす。
3. **$S_0$の外で整な任意の有限アデール元$g_f \in \mathrm{U}(V)(\mathbb{A}_{F, f})$**——すなわち$w \notin S_0$なるすべての有限素点で成分と逆行列がともに整であり、$S_0$内の素点の成分には群$\mathrm{U}(V)(\mathbb{A}_{F, f})$の元である以外の追加制約を課さない元（$S_0$内で単位元という条件はない）——に対して、有限部分の行列係数が指示関数

   $$
   \bigl\langle F_0,\ \omega_{1, b}(g_f, 1)F_0 \bigr\rangle
   = \langle F_0, F_0 \rangle\,\mathbf{1}_{J \cap K_0}(g_f)
   $$

   に落ちる。

この第$3$条件が分離の要である。標準正規化$\operatorname{vol}(K_0) = 1$のもとで$\operatorname{vol}(J \cap K_0) = [K_0 : J \cap K_0]^{-1}$であり、$y$が右$J$-固定（よって右$(J \cap K_0)$-固定）であることから、「$S_0$の外で整」な元のなす部分群上の積分から因子$c := \frac{\langle F_0, F_0 \rangle}{[K_0 : J \cap K_0]}$が括り出される。残りの有限アデール積分を離散和へ書き換える際、各剰余類の代表元$t$には任意の代表元ではなく、$S_0$外とその共役上に台をもつ[`[Ser26]`](../references/bibliography.md#bib-ser26)の指定代表元`cosetRep`をとる。この指定代表元$t$と真空の行列係数$\operatorname{mc}(t)$を用いて、**ラリス級数**（`rallisSeries`）$\mathcal{R}y$を

$$
(\mathcal{R}y)(g) := \sum_t \operatorname{mc}(t)\,y(gt)
$$

と定めれば、有限アデール部分が$\mathcal{R}y$として切り離される。

<a id="thm-56-3"></a>
> **定理 56.3（実積分とラリス級数への分離公式）**
> 定理 56.2と同じ$E/F, V, W$（$u > 2n$）のもとで、$f = f' = v \otimes F_0$が上記の条件`IsSharp`を有限素点集合$S_0$とコンパクト開部分群$J \subseteq \mathrm{U}(V)(\mathbb{A}_{F, f})$に関して満たし、$a, b$は$\mathrm{U}(1)$の保型指標であって$b$が指定された無限素点重みと剰余指標条件を満たし、保型関数$y, y'$がともに$[\mathrm{U}(V)]$上急減少であって$y$が右$J$-固定であると仮定する。正規化定数を$c := \frac{\langle F_0, F_0 \rangle}{[K_0 : J \cap K_0]}$とおくと、右辺の積分は絶対収束し、
>
> $$
> \begin{aligned}
> &\bigl\langle \Theta_f y',\ \Theta_f y \bigr\rangle_{[\mathrm{U}(W)]} \\
> &\qquad = \operatorname{vol}\bigl([\mathrm{U}(W)]\bigr)\,c
> \int_{\mathrm{U}(V)_\infty} \bigl\langle v,\ \Omega(x)v \bigr\rangle\,\bigl\langle y',\ R_x \mathcal{R}y \bigr\rangle_{[\mathrm{U}(V)]}\,dx
> \end{aligned}
> \tag{56.2}
> $$
>
> が成り立つ。ここで$\Omega$は無限素点側のヴェイユ作用素であり、$\mathcal{R}y$は上記指定代表元`cosetRep`にわたるラリス級数である。

式`(56.2)`は一般の階数$n, u$で実成分の積分と有限アデールの作用素$\mathcal{R}$を切り分ける公式であるが、一般の$n \ge 2$では群$\mathrm{U}(V)$が非可換で平行移動$R_g$の行列係数が$1$次元指標の積へ崩れないため、文字通りヘッケ$L$値の積にはなっていない。そこで次節では、$n = 1$（可換群$\mathrm{U}(1)$）から標準定値空間$W$（階数$u = 2z$）へ向かう補助リフトに絞り、真空和を部分ヘッケ$L$値のオイラー積として計算する。

---

<a id="sec-56-4"></a>
## §56.4 補助リフトの真空和と部分ヘッケ$L$値

::: prereq
### 平方剰余の相互法則と2次体の素数分解 | <!--ref:gauss-sums-functional-eq#thm-41-2|第{n}章 定理 {n}.2-->[第41章 定理 41.2](./ch41-gauss-sums-and-functional-equation.md#thm-41-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-cm-fields-and-inert-primes.md#thm-44-2)<!--/ref-->
奇素数に対するルジャンドル記号の相互法則・第$2$補充法則、および$2$次体における素数の分解・不活性・分岐。

### イデール類指標と$\mathbb{Q}(i)$の無限位数ヘッケ量指標 | <!--ref:dedekind-hecke#def-45-2|第{n}章 定義 {n}.2-->[第45章 定義 45.2](./ch45-dedekind-zeta-and-hecke-l-functions.md#def-45-2)<!--/ref-->・<!--ref:dedekind-hecke#prop-45-1|命題 {n}.1-->[命題 45.1](./ch45-dedekind-zeta-and-hecke-l-functions.md#prop-45-1)<!--/ref-->
イデール類指標と量指標の対応、および$\mathbb{Q}(i)$上の$\psi_{\mathrm{H}}((\alpha)) = (\alpha/\lvert\alpha\rvert)^4$の素イデアルでの値。

### ヘッケ$L$関数とオイラー積 | <!--ref:dedekind-hecke#def-45-3|第{n}章 定義 {n}.3-->[第45章 定義 45.3](./ch45-dedekind-zeta-and-hecke-l-functions.md#def-45-3)<!--/ref-->・<!--ref:dedekind-hecke#prop-45-2|命題 {n}.2-->[命題 45.2](./ch45-dedekind-zeta-and-hecke-l-functions.md#prop-45-2)<!--/ref-->
ヘッケ$L$関数$L(z, \psi_{\mathrm{H}})$の定義、$\operatorname{Re}(z) > 1$での絶対収束・非零性とオイラー積表示。

### ラリス内積公式とラリス級数への分離 | <!--ref:doubling-rallis#thm-56-2|§{n}.3 定理 {n}.2-->[§56.3 定理 56.2](#thm-56-2)<!--/ref-->・<!--ref:doubling-rallis#thm-56-3|定理 {n}.3-->[定理 56.3](#thm-56-3)<!--/ref-->
安定範囲$u > 2n$でのラリス内積公式(56.1)と、条件`IsSharp`による実積分およびラリス級数$\mathcal{R}y$への分離(56.2)。
:::

### ノルム1トーラスの指標移送と部分$L$関数

$1$次元エルミート空間のユニタリ群$\mathrm{U}(1)$（ノルム$1$トーラス、有理点は$\{x \in E^\times : \tau_E(x)x = 1\}$）は可換群である。一般の$\mathrm{U}(1)$保型指標$\nu$に対して前節のラリス級数$(\mathcal{R}y)(g) = \sum_t \operatorname{mc}(t)\,y(gt)$を作用させると、$\nu(gt) = \nu(g)\nu(t)$より固有値は$\sum_t \operatorname{mc}(t)\,\nu(t)$となり、無条件に$\nu(t)$を含まない和になるわけではない。これに対し、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Lib/SiegelWeil/UnramifiedSeries/RallisSeries.lean`における**真空和**（`vacuumSum`）は定数関数$1$を入力にとったときの和$\sum_t \operatorname{mc}(t)$である。後述の定理 56.4では、行列係数$\operatorname{mc}(t)$を決めるヴェイユ表現側の指標$b$に分裂指標$\upsilon$でずらした$b = \nu\upsilon^z$をとり、その真空和$\sum_t \operatorname{mc}(t)$を評価することで$\nu$に付随する$L$値を取り出す。

この真空和をヘッケ$L$関数で表すため、$\mathrm{U}(1)$の保型指標$\nu$をヒルベルトの定理$90$型の移送写像（ベースチェンジ）

$$
\widetilde{\nu}(x) := \nu\!\left(\frac{x}{\tau_E(x)}\right) \qquad (x \in \mathbb{A}_E^\times)
$$

によって$E$のイデール類指標（<!--ref:dedekind-hecke#def-45-2|第{n}章 定義 {n}.2-->[第45章 定義 45.2](./ch45-dedekind-zeta-and-hecke-l-functions.md#def-45-2)<!--/ref-->および<!--ref:dedekind-hecke#sec-45-3|§{n}.3-->[§45.3](./ch45-dedekind-zeta-and-hecke-l-functions.md#sec-45-3)<!--/ref-->）へ移す。主元$\alpha \in E^\times$に対して$\alpha/\tau_E(\alpha) \in \mathrm{U}(1)(F)$ゆえ$\widetilde{\nu}$は主イデール上自明である。以下では記号$\nu$や$\widetilde{\nu}$と$L$関数の値とを区別しつつ、移送指標$\widetilde{\nu}$の$L$関数を$L(z, \nu) := L(z, \widetilde{\nu})$と記す。

さらに$E$の有限素点の有限集合$S$に対して、記号$L^S(z, \nu)$は**$S$だけでなくその複素共役$\tau_E(S)$に属する素点も合わせた$S \cup \tau_E(S)$の局所因子を除いた部分$L$関数**として定義する<!--mn:mn-56-3-->。

::: margin mn-56-3 | 共役素点を含む除外規約 | 局所因子を除いた部分$L$関数
$w \in S$の共役$\tau_E(w)$は$\mathrm{U}(1)(F_v)$の局所構造では同じ$F$の素点$v$の上に載っています。そのため$\mathrm{U}(1)$の局所因子を1つ落とすと$E$側では$w$と$\tau_E(w)$の双方を除くことになります。
:::

各有限素点$w$の完備化$E_w$における一様化元を$\varpi_w$と書くとき、**$S \cup \tau_E(S)$によって$\widetilde{\nu}$の分岐素点をすべて取り除いた場合**（すなわちすべての$w \notin S \cup \tau_E(S)$で$\widetilde{\nu}$が未分岐である場合）に限って、

$$
L^S(z, \nu) := \prod_{w \notin S \cup \tau_E(S)} \left(1 - \frac{\widetilde{\nu}(\varpi_w)}{(\mathrm{N}w)^z}\right)^{-1} \qquad (\operatorname{Re}(z) > 1)
$$

というオイラー積表示が定まる（$S \cup \tau_E(S)$の外に分岐素点が残っている場合はこのオイラー積は使えない）。なお$z > 1$の実点では<!--ref:dedekind-hecke#prop-45-2|第{n}章 命題 {n}.2-->[第45章 命題 45.2](./ch45-dedekind-zeta-and-hecke-l-functions.md#prop-45-2)<!--/ref--> (1)よりこの積は絶対収束して非零となる。一方、境界点$z = 1$は絶対収束域に入らないため、次節で$z = 1$の値を扱う際には使う指標に対して実軸上の右極限$\lim_{\sigma \to 1+} L^S(\sigma, \nu)$として評価する。

### 真空和のオイラー積商公式と分岐素点の注意

$n = 1$の$\mathrm{U}(1)$から階数$u = 2z$の標準総正定値空間$\mathrm{U}(2z)$への補助リフトにおいて、[`[Ser26]`](../references/bibliography.md#bib-ser26)（`SharpData.lean`）の宣言`vacuumSum_eq_L_div_eulerProd`は次の公式を与えている。ここでは$z > 1$の整数をとり、$u = 2z > 2 = 2n$により定理 56.2の安定範囲が満たされる。

<a id="thm-56-4"></a>
> **定理 56.4（$1$次元補助リフトの真空和と部分ヘッケ$L$値）**
> 整数$z > 1$、$E$の有限素点の有限集合$S$、および$\mathrm{U}(1)$の保型指標$\nu$をとる。$\nu$が指定された無限重み条件（`HasWeight`）を満たし、剰余指標が$S$の外で自明であると仮定する（したがって$\widetilde{\nu}$は$S \cup \tau_E(S)$の外で未分岐である）。このとき[`[Ser26]`](../references/bibliography.md#bib-ser26)の分裂指標$\upsilon$を用いて指標$b = \nu\upsilon^z$から作る$n = 1,\ u = 2z$の補助リフトの$S \cup \tau_E(S)$外真空和（`vacuumSum`）は、
>
> $$
> \frac{L^S(z, \nu^{-1})}{\displaystyle\prod_{w \notin S \cup \tau_E(S)} \bigl(1 - s_w (\mathrm{N}w)^{-z}\bigr)^{-1}}
> \tag{56.3}
> $$
>
> に等しい。ここで符号$s_w \in \{\pm 1\}$は、$\tau_E(w) \ne w$の共役対$\{w, \tau_E(w)\}$では一方が$s_w = -1$・他方が$s_{\tau_E(w)} = +1$であり、$\tau_E(w) = w$なる自己共役素点では$s_w = +1$をとる。

式`(56.3)`の分母に現れるオイラー積を基礎の総実体$F$の素点ごとにまとめると、分岐素点での違いがはっきりと見える。これはオイラー積の定義から初等的に確かめられる。

<a id="prop-56-2"></a>
> **命題 56.2（分母オイラー積の基礎体素点ごとの集約と分岐素点の例外）**
> 定理 56.4の分母$\prod_{w \notin S \cup \tau_E(S)} (1 - s_w (\mathrm{N}w)^{-z})^{-1}$を$F$の有限素点$v$ごとに集約すると、$v$の上の素点が$S \cup \tau_E(S)$に属さないとき各局所因子は次の$3$通りに分類される（$z > 1$で絶対収束）。
>
> 1. **$v$が$E/F$で分解するとき**（$v\mathcal{O}_E = w \bar{w},\ w \ne \bar{w},\ \mathrm{N}w = \mathrm{N}\bar{w} = \mathrm{N}v$）：$\{s_w, s_{\bar{w}}\} = \{-1, +1\}$より積は
>
>    $$
>    \bigl(1 + (\mathrm{N}v)^{-z}\bigr)^{-1}\bigl(1 - (\mathrm{N}v)^{-z}\bigr)^{-1} = \bigl(1 - (\mathrm{N}v)^{-2z}\bigr)^{-1}.
>    $$
>
> 2. **$v$が$E/F$で不活性のとき**（$v\mathcal{O}_E = w,\ \mathrm{N}w = (\mathrm{N}v)^2$）：$s_w = +1$より因子は
>
>    $$
>    \bigl(1 - (\mathrm{N}v)^{-2z}\bigr)^{-1}.
>    $$
>
> 3. **$v$が$E/F$で分岐するとき**（$v\mathcal{O}_E = w^2,\ \mathrm{N}w = \mathrm{N}v$）：$s_w = +1$より因子は
>
>    $$
>    \bigl(1 - (\mathrm{N}v)^{-z}\bigr)^{-1} \ne \bigl(1 - (\mathrm{N}v)^{-2z}\bigr)^{-1}.
>    $$

**証明.** 剰余次数と絶対ノルムの関係から、(1)では$\mathrm{N}w = \mathrm{N}\bar{w} = \mathrm{N}v$かつ$\{s_w, s_{\bar{w}}\} = \{-1, +1\}$ゆえ和差の積$(1 + x)(1 - x) = 1 - x^2$（$x = (\mathrm{N}v)^{-z}$）により$(1 - (\mathrm{N}v)^{-2z})^{-1}$を得る。(2)では$\mathrm{N}w = (\mathrm{N}v)^2$かつ$s_w = +1$から直接$(1 - (\mathrm{N}v)^{-2z})^{-1}$となる。ところが(3)では$w = \tau_E(w)$ゆえ$s_w = +1$かつ剰余次数$1$より$\mathrm{N}w = \mathrm{N}v$であり、$(1 - (\mathrm{N}v)^{-z})^{-1}$が残る。$\blacksquare$

命題 56.2 (3)が示す通り、$E/F$の**分岐素点を$S$で除かない限り**、式`(56.3)`の分母は一般に総実体$F$の部分デデキントゼータ$\zeta_F^S(2z)$とは一致しないため、分岐素点の有無を確認せずに分母を$\zeta_F$の値と即断してはならない。

### ガウス数体 $\mathbb{Q}(i)$ における $s = 2$ の部分オイラー積比の手計算

定理 56.4の右辺にある「有限素点集合の除外」と「指標による捻り」が有限積の比にどう効くかを、<!--ref:dedekind-hecke#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dedekind-zeta-and-hecke-l-functions.md#prop-45-1)<!--/ref-->の$\mathbb{Q}(i)$上の無限位数ヘッケ量指標$\psi_{\mathrm{H}}((\alpha)) = (\alpha/\lvert\alpha\rvert)^4$で手計算してみよう。ここでは比較用の模型として、素数$7$を法とするイデアルノルムのルジャンドル記号

$$
\eta(\mathfrak{a}) := \left(\frac{\mathrm{N}\mathfrak{a}}{7}\right)
$$

を掛けた捻りを考える（$7 \equiv 3 \pmod 4$は$\mathbb{Q}(i)$で不活性な自己共役素点であるため、この$\eta$は共役素点と交わらないことを要請する本番の許容捻りとは異なる模型である）。

いま$s = 2$において、捻り付き部分$L$関数（素点$(7)$の局所因子を除いたもの）と無捻り$L$関数（素点$(7)$の局所因子を残したもの）の比、すなわち「$7$の上の素点は分子では除き、分母では残す」オイラー積比の素数$p \le 7$の寄与$r_p$を順に計算する。

- **$p = 2$（分岐）**：$2\mathbb{Z}[i] = \mathfrak{p}_2^2$、$\mathfrak{p}_2 = (1 + i)$、$\mathrm{N}(\mathfrak{p}_2) = 2$。$\eta(\mathfrak{p}_2) = \left(\frac{2}{7}\right) = +1$（$3^2 \equiv 2 \pmod 7$）ゆえ分子と分母の因子が一致し、$r_2 = 1$である。
- **$p = 3$（不活性）**：$(3)$は素イデアルで$\mathrm{N}((3)) = 9$。$\eta((3)) = \left(\frac{9}{7}\right) = +1$より同じく$r_3 = 1$となる。
- **$p = 5$（分解）**：$5\mathbb{Z}[i] = \mathfrak{p}_5 \overline{\mathfrak{p}}_5$（$\mathfrak{p}_5 = (2 + i)$）、$\mathrm{N}(\mathfrak{p}_5) = \mathrm{N}(\overline{\mathfrak{p}}_5) = 5$、<!--ref:dedekind-hecke#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dedekind-zeta-and-hecke-l-functions.md#prop-45-1)<!--/ref--> (2)より$\psi_{\mathrm{H}}(\mathfrak{p}_5) = \frac{-7 + 24i}{25}$、$\psi_{\mathrm{H}}(\overline{\mathfrak{p}}_5) = \frac{-7 - 24i}{25}$である。両者の和は$-\frac{14}{25}$、積は$\frac{(-7)^2 + 24^2}{25^2} = 1$となる。さらに$\eta(\mathfrak{p}_5) = \eta(\overline{\mathfrak{p}}_5) = \left(\frac{5}{7}\right) = -1$である。よって$s = 2$（$5^{-2} = \frac{1}{25}$）での対の$2$局所因子の逆数は、分母（無捻り）と分子（捻り）でそれぞれ

  $$
  \begin{aligned}
  \left(1 - \frac{\psi_{\mathrm{H}}(\mathfrak{p}_5)}{25}\right)\left(1 - \frac{\psi_{\mathrm{H}}(\overline{\mathfrak{p}}_5)}{25}\right)
  &= 1 - \left(-\frac{14}{25}\right)\frac{1}{25} + \frac{1}{625} \\
  &= \frac{640}{625}, \\
  \left(1 - \frac{\eta(\mathfrak{p}_5)\psi_{\mathrm{H}}(\mathfrak{p}_5)}{25}\right)\left(1 - \frac{\eta(\overline{\mathfrak{p}}_5)\psi_{\mathrm{H}}(\overline{\mathfrak{p}}_5)}{25}\right)
  &= 1 + \left(-\frac{14}{25}\right)\frac{1}{25} + \frac{1}{625} \\
  &= \frac{612}{625}
  \end{aligned}
  $$

  となり、それらの逆数の比（捻り／無捻り）は

  $$
  r_5 = \frac{625/612}{625/640} = \frac{640}{612} = \frac{160}{153}
  $$

  である。
- **$p = 7$（不活性・分子から除外）**：$\mathrm{N}((7)) = 49$かつ$\psi_{\mathrm{H}}((7)) = 1$ゆえ、分母の局所因子は$(1 - 49^{-2})^{-1} = \frac{2401}{2400}$、分子は除外のため$1$であり、比は$r_7 = \frac{2400}{2401}$となる。

したがって$p \le 7$の部分積は

$$
r_2 r_3 r_5 r_7 = 1 \cdot 1 \cdot \frac{160}{153} \cdot \frac{2400}{2401} = \frac{128000}{122451}
$$

である（なおこれは$p \le 7$の有限積であり、$p = 13$で$\frac{7200}{7081}$が現れるような無限積全体とは別である。一般式と$p = 13, 17$の計算は<!--ex:doubling-rallis#exr-56-3|問題 {n}.3-->[問題 56.3](../exercises/ex56.md#exr-56-3)<!--/ex-->で確かめる）。

---

<a id="sec-56-5"></a>
## §56.5 比較リフトと鎖のグラム行列式比

::: prereq
### 下段のテータリフト鎖と許容捻り | <!--ref:seesaw-theta-chains#sec-53-6|第{n}章 §{n}.6-->[第53章 §53.6](./ch53-theta-lifts-and-seesaw-duality.md#sec-53-6)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-53-2|定理 {n}.2-->[定理 53.2](./ch53-theta-lifts-and-seesaw-duality.md#thm-53-2)<!--/ref-->
下段のテータリフト鎖$\iota_\xi$、許容捻り$\xi$（`MFoldTwist`）、および素点集合$Q$と$q = \prod_{w \in Q}\mathrm{N}w$の条件。

### 中心直交射影 $e_0$ と目標形式空間 $\mathcal{H}_0$ | <!--ref:theta-lifts#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-chained-theta-lifts-and-second-moment.md#def-54-2)<!--/ref-->・<!--ref:theta-lifts#thm-54-5|定理 {n}.5-->[定理 54.5](./ch54-chained-theta-lifts-and-second-moment.md#thm-54-5)<!--/ref-->
中心冪等元が定める直交射影$e_0$、標的空間$\mathcal{H}_0$（次元$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）、および定理B。

### 終点の類和内積と短い独立列の抽出 | <!--ref:gram-upper-bound#def-55-2|第{n}章 定義 {n}.2-->[第55章 定義 55.2](./ch55-inert-factor-extraction-and-gram-upper-bound.md#def-55-2)<!--/ref-->・<!--ref:gram-upper-bound#thm-55-4|定理 {n}.4-->[定理 55.4](./ch55-inert-factor-extraction-and-gram-upper-bound.md#thm-55-4)<!--/ref-->
終点の標準類和内積規約、制限リフト$\Theta_\xi$、および短い独立列の解析的上界。

### 補助リフトの真空和と部分ヘッケ$L$関数 | <!--ref:doubling-rallis#thm-56-4|§{n}.4 定理 {n}.4-->[§56.4 定理 56.4](#thm-56-4)<!--/ref-->
ノルム$1$トーラスの指標移送、$S \cup \tau_E(S)$を除く部分$L$関数$L^S(z, \nu)$、および真空和公式(56.3)。
:::

### 鎖のグラム行列式 $Z(\xi)$ とは別に用意する比較用リフト

<!--ch:behrend-iwasawa-tower..gram-upper-bound-->[第52章](./ch52-behrend-sphere-and-iwasawa-tower.md)〜[第55章](./ch55-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の全条件を満たすデータ$D$を固定する。<!--ref:theta-lifts#thm-54-5|第{n}章 定理 {n}.5-->[第54章 定理 54.5](./ch54-chained-theta-lifts-and-second-moment.md#thm-54-5)<!--/ref-->の標的空間を$\mathcal{H}_0$とし、その次元を$d_T := \dim_{\mathbb{C}} \mathcal{H}_0 > 0$とおく。許容捻り$\xi$は<!--ch:seesaw-theta-chains-->[第53章](./ch53-theta-lifts-and-seesaw-duality.md)<!--/ch-->の`MFoldTwist`である。すなわち$\xi$は重み$0$の$\mathrm{U}(1)$保型指標であり、非自明な剰余指標を与える有限素点集合$Q$は$Q \cap \tau_E(Q) = \varnothing$を満たし、$q := \prod_{w \in Q}\mathrm{N}w$は$MN$と互いに素であり、各$1 \le a \le m$に対して$\xi^a$の剰余指標がすべての$w \in Q$で非自明である（$Q = \varnothing$では$q = 1$となり、$w \in Q$に関する冪条件は空になるため自明指標$\xi = 1$も含まれる）。

各許容捻り$\xi$に対し、<!--ch:seesaw-theta-chains-->[第53章](./ch53-theta-lifts-and-seesaw-duality.md)<!--/ch-->の下段の鎖の合成$\iota_\xi$を$\mathcal{H}_0$に制限した線形写像を$\Theta_\xi$と書き（<!--ref:gram-upper-bound#def-55-2|第{n}章 定義 {n}.2-->[第55章 定義 55.2](./ch55-inert-factor-extraction-and-gram-upper-bound.md#def-55-2)<!--/ref-->）、$\mathcal{H}_0$全体の$d_T$本の正規直交基底の像が定めるグラム行列式（外積ノルムの二乗）を

$$
Z(\xi) := \det(\Theta_\xi^* \Theta_\xi)
$$

とおく（比$Z(\xi)/Z(1)$が$\mathcal{H}_0$の任意の基底に対するグラム行列式比に一致することは<!--ex:doubling-rallis#exr-56-4|問題 {n}.4-->[問題 56.4](../exercises/ex56.md#exr-56-4)<!--/ex-->で確かめる）。ここで$Z(\xi)$は$\mathcal{H}_0$の$d_T$本全体の像が定める量であり、<!--ref:gram-upper-bound#thm-55-4|第{n}章 定理 {n}.4-->[第55章 定理 55.4](./ch55-inert-factor-extraction-and-gram-upper-bound.md#thm-55-4)<!--/ref-->で選んだ独立列$n$本（$n \le d_T$、前半のエルミート空間の階数$n$とは別）のグラム行列式とは異なる。また同定理で無捻り像$\Theta_1 y$に作用させた体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$と指標捻り$\xi$は別の操作であるため、各$\Theta_\xi$の単射性は後述の定理 56.5で$Z(\xi) > 0$を得て初めて保証される。

終域$\mathcal{A}(Y_m)$や次段の比較リフト終域の内積は、<!--ref:gram-upper-bound#def-55-2|第{n}章 定義 {n}.2-->[第55章 定義 55.2](./ch55-inert-factor-extraction-and-gram-upper-bound.md#def-55-2)<!--/ref-->（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Lib/Adelic/AutomorphicForms/PAdicGauge.lean`、`New/Reduction/IntegralTargetForms.lean`）と同じ各レベルの標準類和（安定化群の位数の逆数重み）である。<!--ref:algebraic-automorphic-forms#def-50-3|第{n}章 定義 {n}.3-->[第50章 定義 50.3](./ch50-definite-unitary-and-algebraic-modular-forms.md#def-50-3)<!--/ref-->の式`(50.1)`と異なり体積因子$\operatorname{vol}(U)$を掛けず、<!--ref:doubling-rallis#sec-56-3|§{n}.3-->[§56.3](#sec-56-3)<!--/ref-->の式`(56.1)`の商積分とも別規約であるため区別する。

<!--ch:seesaw-theta-chains-->[第53章](./ch53-theta-lifts-and-seesaw-duality.md)<!--/ch-->の下段の鎖は階数$r,\ r + t,\ r + 2t,\ \dots,\ r + mt$（$t = 5r$）の空間を順に渡っていくが、途中の保型形式空間どうしに同じ次元や正方行列でつなぐ前提はないため、$Z(\xi)$に正方行列の積公式$\det(AB) = \det A\det B$をそのまま適用して「鎖の途中の矢印の行列式の積」へ分解することはできない。

そこで[`[Ser26]`](../references/bibliography.md#bib-ser26)（宣言`targetDim_eq_finrank_goodForms_spaceW`および`New.Data.exists_chainDeterminant_pos_and_div_chainDeterminant_one_eq`）では、鎖の途中の矢印とは別に、$1 \le j \le m$と$\eta := \xi^j$に対して$m$個の独立した**比較用リフト**

$$
u_{j, \eta}\colon \mathcal{W}_j \longrightarrow \mathcal{V}_{j, \eta}
$$

を構成する。始域$\mathcal{W}_j$は階数$r$の空間$W_j$上で<!--ref:theta-lifts#def-54-2|第{n}章 定義 {n}.2-->[第54章 定義 54.2](./ch54-chained-theta-lifts-and-second-moment.md#def-54-2)<!--/ref-->の射影$e_0$に対応する良い型を切り出した内積空間で、`targetDim_eq_finrank_goodForms_spaceW`により$\dim_{\mathbb{C}} \mathcal{W}_j = d_T$を満たす。終域$\mathcal{V}_{j, \eta}$は階数$r + t$の標準総正定値空間$V_j$側の内積空間であり、重み・レベル・中心指標を通じて$\eta$に依存し得る。各$j$について$u_{j, \eta}$のグラム行列式を

$$
Z_j(\eta) := \det(u_{j, \eta}^* u_{j, \eta})
$$

と定める。$Z_j(\xi^j)$はすべて同じ始域次元$d_T$をもつ$m$個の比較用リフトのグラム行列式であり、鎖の連続する段どうしを結ぶ写像の行列式ではない。

### 鎖の行列式比の分解定理

次に$Z(\xi)/Z(1)$と$\prod_{j=1}^m Z_j(\xi^j)/Z_j(1)$の差を埋める部分$L$値の比を定義しよう。$S_M$をレベル$\pi_M$を割る指定素点集合とする。指定された$\mathrm{U}(1)$保型指標$\nu$と整数$z \ge 1$（[`[Ser26]`](../references/bibliography.md#bib-ser26)で現れる`CriticalPair`）、および許容捻り指標$\eta$に対し、部分$L$値の絶対値比を

$$
\rho(\nu, \eta, z) := \frac{\bigl\lvert L^{S_M \cup Q}\bigl(z, (\nu\eta)^{-1}\bigr)\bigr\rvert}{\bigl\lvert L^{S_M}(z, \nu^{-1})\bigr\rvert}
$$

とおく。$z = 1$では<!--ref:doubling-rallis#sec-56-4|§{n}.4-->[§56.4](#sec-56-4)<!--/ref-->の通り右極限$\lim_{\sigma \to 1+}$として読む。ここで使う`CriticalPair`については、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Lib/ClassField/Avatar/HeckeBaseChange.lean`内の`HasWeight.L_ne_zero`（非零無限重み・有限素点の有限集合・実点$s \ge 1$に対する非零性）および`Lib/ClassField/HeckeL/EulerProduct.lean`・`New/Determinant/Chain/Moduli.lean`により、分子・分母の極限の有限性と分母の非零性が保証される。

ここで補助リフトの規格化ノルムとの関係も押さえておこう。[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New/OneLift/HeckeValues/TwistedRatio.lean`の宣言`ratio_eq_algPart_div`は、指定された組$(\nu, z)$が階数$2z$の条件`HasLiftRank`（とくに$z \ge 2$）を満たすとき、

$$
\begin{aligned}
\rho(\nu, \eta, z)
&= \frac{\operatorname{algPart}(\eta)}{\operatorname{algPart}(1)}, \\
\operatorname{algPart}(\eta)
&:= \frac{\lVert\operatorname{trivialLift}(\eta)\rVert^2}{q^{2z - 1}}
\end{aligned}
$$

という補助リフトの二乗ノルム比に等しいことを与えている。他方、$z = 1$では$2z = 2$なので$2z > 2$を満たさず定理 56.2の安定範囲から外れるため、そこでは**マイケル・ルビンスタイン**（Michael Rubinstein）の短縮版解説[`[Rub26]`](../references/bibliography.md#bib-rub26) v1.5.15 §14(4) で扱われる別の階数$2$の周期計算が用いられる。

さらに$1 \le j \le m$の無捻りの各段に対応する指標を$\mu_j^0$と記す。任意の異なる$2$段$1 \le i < j \le m$の指標の比は

$$
\frac{\mu_j^0}{\mu_i^0} = \bigl(\upsilon^{-\Delta}\chi_M\bigr)^{j - i} \qquad (1 \le i < j \le m)
$$

で与えられ（ここで$\Delta := 2r^8$は正整数指数、$\chi_M$はデータ$D$に固定された重み$0$の補助指標）、これらから交差因子（`quotientRatio`）を

$$
D_{ij}(\xi) := \prod_{z=1}^t \rho\!\left(\frac{\mu_j^0}{\mu_i^0},\ \xi^{j - i},\ z\right) \qquad (1 \le i < j \le m)
$$

と定める。すると[`[Ser26]`](../references/bibliography.md#bib-ser26)の宣言`New.Data.exists_chainDeterminant_pos_and_div_chainDeterminant_one_eq`は、次の正値性と行列式比の因数分解を保証する（適用範囲はデータ$D$と許容捻り`MFoldTwist`である）。

<a id="thm-56-5"></a>
> **定理 56.5（連鎖テータリフトのグラム行列式比と比較リフトへの分解）**
> <!--ch:behrend-iwasawa-tower..gram-upper-bound-->[第52章](./ch52-behrend-sphere-and-iwasawa-tower.md)〜[第55章](./ch55-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の条件を満たすデータ$D$に対して、ある整数$e \in \mathbb{Z}$が存在し、すべての許容捻り$\xi$（`MFoldTwist`）について次の$2$点が成り立つ。
>
> 1. **正値性（非退化性）**
>    鎖のグラム行列式および$m$個の比較用リフトのグラム行列式はすべて正であり、
>
>    $$
>    \begin{aligned}
>    Z(\xi) &> 0, \\
>    Z_j(\xi^j) &> 0 \qquad (1 \le j \le m).
>    \end{aligned}
>    $$
>
> 2. **比較リフトへの因数分解**
>
>    $$
>    \frac{Z(\xi)}{Z(1)}
>    = \left(q^{e/2} \prod_{1 \le i < j \le m} D_{ij}(\xi)\right)^{d_T} \prod_{j=1}^m \frac{Z_j(\xi^j)}{Z_j(1)}.
>    \tag{56.4}
>    $$

定理 56.5の正値性(1)により、各許容捻り$\xi$に対する鎖の制限写像$\Theta_\xi\colon \mathcal{H}_0 \to \mathcal{A}(Y_m)$が単射となり、<!--ref:gram-upper-bound#thm-55-4|第{n}章 定理 {n}.4-->[第55章 定理 55.4](./ch55-inert-factor-extraction-and-gram-upper-bound.md#thm-55-4)<!--/ref-->で選んだ$\mathcal{H}_0$内の$n$本の線形独立列の像$\Theta_\xi y_1, \dots, \Theta_\xi y_n$も各$\xi$ごとに線形独立であることがここで初めて保証される（$n < d_T$の不足分$d_T - n$本の補充は<!--ch:arithmetic-lower-bound-->[第57章](./ch57-rallis-inner-product-and-lower-bound.md)<!--/ch-->で行う）。また途中の空間が同次元とは限らない鎖のグラム行列式比には単純な行列式積法則が使えないため、内積空間での展開を二重化法で組み直すことで初めて式`(56.4)`の因数分解が現れる。

---

<a id="sec-56-6"></a>
## §56.6 比較作用素の積公式と逆比の帰結

::: prereq
### 許容データの基本尺度 $m, r, k, t$ | <!--ref:behrend-iwasawa-tower#def-52-3|第{n}章 定義 {n}.3-->[第52章 定義 52.3](./ch52-behrend-sphere-and-iwasawa-tower.md#def-52-3)<!--/ref-->
$2$冪$m$、$3$冪$r$、基本尺度$k = r + 1 - m$、および$t = 5r$の定義と偶奇性。

### 直交射影とグラム行列の表現 | <!--ref:theta-lifts#lem-54-1|第{n}章 補題 {n}.1-->[第54章 補題 54.1](./ch54-chained-theta-lifts-and-second-moment.md#lem-54-1)<!--/ref-->・<!--ref:gram-upper-bound#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-inert-factor-extraction-and-gram-upper-bound.md#thm-55-1)<!--/ref-->
部分空間$\mathfrak{M} \subseteq \mathcal{V}_{j, \eta}$への直交射影$P_\eta\colon \mathcal{V}_{j, \eta} \to \mathfrak{M}$（随伴$P_\eta^*\colon \mathfrak{M} \hookrightarrow \mathcal{V}_{j, \eta}$は包含写像であり、終域を含め直した射影$P_\eta^* P_\eta$が自己随伴）、表現行列、および正方行列の行列式積法則。

### 連鎖テータリフトと比較リフトへの分解 | <!--ref:doubling-rallis#thm-56-5|§{n}.5 定理 {n}.5-->[§56.5 定理 56.5](#thm-56-5)<!--/ref-->
グラム行列式の正値性$Z(\xi) > 0,\ Z_j(\xi^j) > 0$と因数分解公式(56.4)。
:::

### 特別に構成された比較作用素族と圧縮行列式

残る因子$Z_j(\xi^j)/Z_j(1)$を読み解くため、$1 \le j \le m$と$\eta := \xi^j$を固定し、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New/OneLift/LiftVolumeHeight.lean`（宣言`isComparisonOperator_comparisonOp`および`IsComparisonOperator.exists_normDet_sq_mul_det_eq`、ルビンスタインの短縮版解説[`[Rub26]`](../references/bibliography.md#bib-rub26) v1.5.15 式(8.28)にも対応）で与えられる比較作用素の線形代数へ進もう。

ここでの$U_\eta \in \operatorname{End}_{\mathbb{C}}(\mathcal{V}_{j, \eta})$は任意の線形作用素ではなく、`isComparisonOperator_comparisonOp`により特別に構成された**比較作用素**（`comparisonOp`）の族である。レベル記号$M$や行列空間$M_{d_T}(\mathbb{C})$との衝突を避けて像部分空間を$\mathfrak{M} := \operatorname{im} u_{j, \eta} \subseteq \mathcal{V}_{j, \eta}$と書き、$\mathfrak{M}$への直交射影を$P_\eta\colon \mathcal{V}_{j, \eta} \to \mathfrak{M}$とする。このとき$P_\eta U_\eta|_{\mathfrak{M}}$は$\mathfrak{M}$上の線形変換であり、その行列式（圧縮行列式）を

$$
D_j(\eta) := \det\bigl(P_\eta U_\eta|_{\mathfrak{M}}\bigr)
$$

と定める。$\mathcal{V}_{j, \eta}$上でのラリス内積評価（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`IsComparisonOperator`）から、始域$\mathcal{W}_j$上に**$\eta$に依らない正定値自己随伴作用素**$U^\circ \in \operatorname{End}_{\mathbb{C}}(\mathcal{W}_j)$と正の実数スカラー$\rho_j(\eta) > 0$が存在して

$$
u_{j, \eta}^*\,U_\eta\,u_{j, \eta} = \rho_j(\eta)\,U^\circ
$$

が成り立つことが導かれる。スカラー$\rho_j(\eta)$が厳密に正となるのは、比較作用素族の非零性（`ratio_ne_zero`）から$\rho_j(\eta) \ne 0$が従い、後述する積`heckeValueProd`の比の表示（$q$冪と部分$L$値二乗比の積）から非負性$\rho_j(\eta) \ge 0$が従うためである。ここで$U_\eta$が終域$\mathcal{V}_{j, \eta}$上の作用素であるのに対し、$U^\circ$は始域$\mathcal{W}_j$上の$\eta$不変な基準作用素であり、働く空間そのものが異なる<!--mn:mn-56-4-->。

::: margin mn-56-4 | 比較作用素と基準作用素 | 働く空間そのものが異なる
$U_\eta$は階数$r + t$側の終域$\mathcal{V}_{j, \eta}$上に働く比較作用素であり、$U^\circ$は階数$r$側の始域$\mathcal{W}_j$（次元$d_T$）上に働く$\eta$に依らない正定値自己随伴作用素です。
:::

なぜ$u_{j, \eta}^* U_\eta u_{j, \eta} = \rho_j(\eta) U^\circ$から$Z_j(\eta) D_j(\eta)$が決まるのかを、$d_T = 1$（$u\colon \mathbb{C} \to \mathbb{C}^2$）の極小例で確かめよう。$u(1) = (1, 1)^t \in \mathbb{C}^2$、$U_\eta = \operatorname{diag}(3, 1)$とおくと$Z_j(\eta) = u^* u = 2$であり、像$\mathfrak{M} = \mathbb{C}(1, 1)^t$の単位基底ベクトルは$f_1 = \frac{1}{\sqrt{2}}(1, 1)^t$ゆえ、$u(1) = \sqrt{2} f_1$および

$$
D_j(\eta) = \langle f_1, U_\eta f_1 \rangle = \frac{1}{2}(3 + 1) = 2
$$

を得る。一方$u^* U_\eta u = (1, 1)\operatorname{diag}(3, 1)(1, 1)^t = 4$であるから、$1$次元ではスカラーとして$Z_j(\eta)D_j(\eta) = 2 \cdot 2 = 4 = u^* U_\eta u$と一致し、$1$次元を超えると行列式の等式$Z_j(\eta)D_j(\eta) = \det(u^* U_\eta u)$になる。一般の次元$d_T \ge 1$でこの行列式の等式を線形代数のみで証明しよう。

<a id="thm-56-6"></a>
> **定理 56.6（比較作用素の圧縮行列式とグラム行列式の積公式）**
> $\dim_{\mathbb{C}} \mathcal{W}_j = d_T \ge 1$とする。単射線形写像$u := u_{j, \eta}\colon \mathcal{W}_j \to \mathcal{V}_{j, \eta}$、終域上の線形作用素$U_\eta \in \operatorname{End}_{\mathbb{C}}(\mathcal{V}_{j, \eta})$、像$\mathfrak{M} := \operatorname{im} u$への直交射影$P_\eta\colon \mathcal{V}_{j, \eta} \to \mathfrak{M}$、および$\mathcal{W}_j$上の正定値自己随伴作用素$U^\circ$とスカラー$\rho_j(\eta) > 0$が
>
> $$
> u^* U_\eta u = \rho_j(\eta)\,U^\circ
> $$
>
> を満たすとき、$Z_j(\eta) = \det(u^* u)$および$D_j(\eta) = \det(P_\eta U_\eta|_{\mathfrak{M}})$に対して
>
> $$
> Z_j(\eta)\,D_j(\eta) = (\det U^\circ)\,\rho_j(\eta)^{d_T}
> \tag{56.5}
> $$
>
> が成り立つ。

**証明.** $u$は単射であるから$\dim_{\mathbb{C}} \mathfrak{M} = d_T$である。$\mathcal{W}_j$の正規直交基底$(e_1, \dots, e_{d_T})$と$\mathfrak{M}$の正規直交基底$(f_1, \dots, f_{d_T})$をそれぞれ$1$組ずつ固定する。各$1 \le l \le d_T$に対し$u e_l \in \mathfrak{M}$を$(f_1, \dots, f_{d_T})$で展開し、

$$
u e_l = \sum_{b=1}^{d_T} A_{bl}\,f_b \qquad \bigl(A = (A_{bl}) \in M_{d_T}(\mathbb{C})\bigr)
$$

とおく。また$\mathfrak{M}$上の圧縮作用素$P_\eta U_\eta|_{\mathfrak{M}}$の基底$(f_1, \dots, f_{d_T})$に関する表現行列を$B = (B_{ab}) \in M_{d_T}(\mathbb{C})$とすると、直交射影$P_\eta$の定義（任意の$f_a \in \mathfrak{M}$と任意の$w \in \mathcal{V}_{j, \eta}$で$\langle f_a, P_\eta w \rangle = \langle f_a, w \rangle$）より、

$$
B_{ab} = \langle f_a, P_\eta U_\eta f_b \rangle = \langle f_a, U_\eta f_b \rangle
$$

が成り立つ。すると正規直交性から、$u^* u$と$u^* U_\eta u$の$(e_1, \dots, e_{d_T})$に関する表現行列の$(k, l)$成分はそれぞれ

$$
\begin{aligned}
\langle e_k, u^* u e_l \rangle
&= \langle u e_k, u e_l \rangle \\
&= \sum_{a, b=1}^{d_T} \overline{A_{ak}} A_{bl} \langle f_a, f_b \rangle \\
&= (A^* A)_{kl}, \\
\langle e_k, u^* U_\eta u e_l \rangle
&= \langle u e_k, U_\eta u e_l \rangle \\
&= \sum_{a, b=1}^{d_T} \overline{A_{ak}} A_{bl} \langle f_a, U_\eta f_b \rangle \\
&= (A^* B A)_{kl}
\end{aligned}
$$

と計算される。よって正方行列の行列式の乗法性$\det(A^* B A) = \det(A^* A)\det B$により、

$$
\det(u^* U_\eta u) = \det(u^* u)\,\det(P_\eta U_\eta|_{\mathfrak{M}}) = Z_j(\eta)\,D_j(\eta)
$$

を得る。一方、仮定$u^* U_\eta u = \rho_j(\eta) U^\circ$の行列式をとれば$\dim_{\mathbb{C}} \mathcal{W}_j = d_T$ゆえ$\det(\rho_j(\eta) U^\circ) = \rho_j(\eta)^{d_T}\det U^\circ$となるから、両者を等値して式`(56.5)`が証明された。$\blacksquare$

ここで定理 56.5 (1)により$Z_j(\eta) > 0$であり、さらに$U^\circ$の正定値性から$\det U^\circ > 0$、および$\rho_j(\eta) > 0$であるから、式`(56.5)`よりすべての$1 \le j \le m$と$\eta = \xi^j$（とくに$\eta = 1$を含む）に対して$D_j(\eta) > 0$が従う。したがって後の比$D_j(\xi^j)/D_j(1)$で分母が$0$になることはない。

### 係数 $\rho_j(\eta)$ の分解と逆比 $Z(1)/Z(\xi)$

スカラー係数$\rho_j(\eta)$は[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New/OneLift/HeckeValues/TwistedValueHeights.lean`における宣言`heckeValueProd_eq_mul_prod_ratio_sq`により、量`heckeValueProd`を$\Gamma_j(\eta)$と記して$\rho_j(\eta) = \Gamma_j(\eta)/\Gamma_j(1)$（とくに$\eta = 1$では$\rho_j(1) = 1$）と表される。具体的には、交換対（`exchangePair`）の$3$つの添字$a \in \{-, +, *\}$ごとに$\prod_{z=1}^{z_a} q^{2z - 1} = q^{z_a^2}$の$q$冪と部分ヘッケ$L$値の比が組み合わさって

$$
\begin{aligned}
\Gamma_j(\eta)
&= \Gamma_j(1)\,q^{\sum_{a \in \{-, +, *\}} z_a^2}
\prod_{a \in \{-, +, *\}} \prod_{z=1}^{z_a} \rho(\nu_a, \eta^{s_a}, z)^2, \\
\rho_j(\eta)
&= q^{\sum_{a \in \{-, +, *\}} z_a^2}
\prod_{a \in \{-, +, *\}} \prod_{z=1}^{z_a} \rho(\nu_a, \eta^{s_a}, z)^2
\end{aligned}
$$

と分解する。各添字の上限$z_a$、符号$s_a$、無捻り指標$\nu_a$は次の表の通りに与えられる（ただし$k$は<!--ref:behrend-iwasawa-tower#def-52-3|第{n}章 定義 {n}.3-->[第52章 定義 52.3](./ch52-behrend-sphere-and-iwasawa-tower.md#def-52-3)<!--/ref-->の基本尺度$k = r + 1 - m$であり、$m$は$2$以上の$2$冪で偶数、$r$は$3$冪で奇数ゆえ$k$も偶数、$t = 5r$は奇数であるため、表中の$m/2$、$(7m + k)/2$、$(t - 11m - 1)/2$はいずれも整数になる）。

| 添字 $a$ | 上限 $z_a$ | 符号 $s_a$ | 指標 $\nu_a$ |
| :--- | :--- | :--- | :--- |
| $-$ | $m/2$ | $-1$ | $\upsilon^{-z_-}\chi_M^{-j}$ |
| $+$ | $m$ | $+1$ | $\upsilon^{-z_+}\chi_M^{+j}$ |
| $*$ | $(7m + k)/2$ | $+1$ | $\mu_j^0\,\upsilon^{j + (t - 11m - 1)/2}$ |

<!--ch:arithmetic-lower-bound-->[第57章](./ch57-rallis-inner-product-and-lower-bound.md)<!--/ch-->で数体の積公式へ代入するのは無捻りを分子に置いた比$Z(1)/Z(\xi)$である。式`(56.4)`の逆数をとり、各$1 \le j \le m$について式`(56.5)`を$\eta = \xi^j$と$\eta = 1$（$\rho_j(1) = 1$ゆえ$Z_j(1)D_j(1) = \det U^\circ$）へ適用して$Z_j(1)/Z_j(\xi^j)$を求めると、正定値基準作用素の行列式$\det U^\circ > 0$が約分されて

$$
\frac{Z_j(1)}{Z_j(\xi^j)} = \frac{1}{\rho_j(\xi^j)^{d_T}}\cdot\frac{D_j(\xi^j)}{D_j(1)}
$$

となる。これを式`(56.4)`の逆比へ代入すれば、

$$
\frac{Z(1)}{Z(\xi)}
= \left(q^{-e/2} \prod_{1 \le i < j \le m} D_{ij}(\xi)^{-1} \prod_{j=1}^m \rho_j(\xi^j)^{-1}\right)^{d_T}
\prod_{j=1}^m \frac{D_j(\xi^j)}{D_j(1)}
\tag{56.6}
$$

が得られる。無捻り$Z(1)$を分子に反転させたため、右辺では$D_{ij}(\xi)$と$\rho_j(\xi^j)$が逆数で入り、圧縮行列式比は$D_j(\xi^j)/D_j(1)$の向きで残る。

以上で章冒頭の問い「個々の保型形式の内積を一つずつ計算せずに、なぜグラム行列式の比から素数ごとの局所因子を取り出せるのか」への答えが揃った。二重化空間$V \oplus (-V)$の幾何学と`IsClean`によるラリス内積公式（定理 56.2）が$2$つの保型商上の内積を相対位置積分に畳み込み、安定範囲$z \ge 2$では$1$次元補助リフトの真空和のオイラー積商（定理 56.4）、絶対収束域外の境界点$z = 1$では実軸上の右極限$\lim_{\sigma \to 1+}$による部分ヘッケ$L$値比と周期評価を合わせて、比較リフトと比較作用素の積公式（定理 56.5・定理 56.6）が比$Z(1)/Z(\xi)$を式`(56.6)`の$q$冪・部分ヘッケ$L$値比・圧縮行列式比へ分解する。<!--ch:arithmetic-lower-bound-->[第57章](./ch57-rallis-inner-product-and-lower-bound.md)<!--/ch-->では不足列の補充・同時整化指数・不活性素数での可除性をこの式`(56.6)`と結合し、数体の積公式からグラム行列式の算術的下界（定理C）を導く。

---

<a id="sec-56-7"></a>
## §56.7 演習問題

---

<a id="col-56-01"></a>
::: info 章末余白コラム：像は消えるか、体積はどこまで縮むか——ラリスの内積公式から2026年の行列式比へ
<!--ref:doubling-rallis#sec-56-2|§{n}.2-->[§56.2](#sec-56-2)<!--/ref-->の有限群$C_4$の計算では、$L = I + R_1$が指標$c_2$を$L c_2 = 0$と消し、係数を変えた$L' = I + i R_1$は$c_1$を消した。「テータリフトによって送った先で、保型形式の像は消えずに生き残るのか」——この問いこそ、20世紀後半のテータ対応を牽引した基本問題であった。

1984年の論文 *Injectivity properties of liftings associated to Weil representations*（[`[Ral84]`](../references/bibliography.md#bib-ral84)）において、ラリスはシンプレクティック群$\mathrm{Sp}$と直交群$\mathrm{O}$の双対対に対し、テータリフトの像の内積を元の空間上の積分に結び付ける視点から持ち上げの非消滅条件や単射性を体系的に調べた。続いて1987年には、ピアテツキ＝シャピロとの共著論考 *L-functions for the classical groups*（[`[PSR87]`](../references/bibliography.md#bib-psr87)、LNM 1254 所収 pp. 1–52）およびラリス単著の講義録 *L-Functions and the Oscillator Representation*（[`[Ral87]`](../references/bibliography.md#bib-ral87)、LNM 1245）という異なる$2$著作において、二重化空間$V \oplus (-V)$の退化アイゼンシュタイン級数とゼータ積分を開展して内積を保型$L$関数の特殊値に結び付ける枠組みが展開された（なお、ユニタリ群上の条件`IsClean`や`IsSharp`といった2026年の証明特有の定式化は、これら1984年・1987年の著作に直接含まれるものではなく現代の再構成に属する）。

それからおよそ40年後の2026年、**レヴェント・アルポゲ**（Levent Alpöge）らの形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)およびサーナウらの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)は、ラリスの内積公式を連鎖テータリフトの定量評価へと接続した。古典理論でも$1$つの方向で像が非零に残ることと空間全体での単射性は一般には別問題であるが、2026年の証明ではさらに進んで、$\mathcal{H}_0$の$d_T$本の正規直交基底の像が張る体積の二乗——すなわちグラム行列式$Z(\xi)$——が、無捻りのときと捻り$\xi$を掛けたときとでどう比をとるかを測った。行列式の比の分解（定理 56.5）と比較作用素の圧縮行列式（定理 56.6）を組み合わせて得た式`(56.6)`は、<!--ch:arithmetic-lower-bound-->[第57章](./ch57-rallis-inner-product-and-lower-bound.md)<!--/ch-->で<!--ch:gram-upper-bound-->[第55章](./ch55-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の$n$本（$n \le d_T$）に不足分$d_T - n$本を補った基底の上で積公式と高さ評価に結び付き、無捻りグラム行列式の算術的下界（定理C）を生む。
:::
