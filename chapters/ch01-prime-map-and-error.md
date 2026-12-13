# 第<!--chnum:prime-map-->1<!--/chnum-->章 素数分布の地図と「誤差」という問い

<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->で私たちは、素数の出現がミクロには気まぐれでありながら、マクロには$\pi(x) \approx \operatorname{Li}(x)$という驚くほど滑らかな曲線に寄り添うことを観察した。しかし、表を眺めて「とても近い」と感心するだけでは、まだ数学の入り口に立ったにすぎない。この実験的な見取り図を厳密な数式と定理の舞台へ引き上げるのが本章の役目である。

実をいうと、素数を単純に$1$個ずつ数え上げる素数計数関数$\pi(x)$は、素数の「掛け算」の性質と直接かみ合いにくい。そこで本章では視点をわずかにずらし、素数$p$を「$1$」ではなく「$\log p$」という対数の重みで数え、さらに素数冪$p^k$も込めた**チェビシェフの階段関数**$\psi(x)$を主役に据える。すると、掛け算の基本法則である算術の基本定理が$\log n = \sum_{d \mid n}\Lambda(d)$という劇的に美しい等式へ姿を変え、階乗$\log(n!)$や**アーベルの部分和分**と結びついて、素数の個数の真の成長オーダー（$\pi(x) \asymp \frac{x}{\log x}$）と素数逆数和の発散を初等的な解析だけで完全に捉えられるようになる。

そして本章の最後に、初等的な道具がぶつかる限界を確認し、「平均$\psi(x) \sim x$の先に潜む『誤差$\psi(x)-x$』は一体どこまで小さくなるのか」という、<!--ch:zeta-euler-->[第2章](./ch02-zeta-and-euler-product.md)<!--/ch-->のゼータ関数へ乗り出すための決定的な問いを立てる。

---

<a id="sec-1-1"></a>
## §1.1 算術の基本定理と数論的関数——掛け算を足し算に翻訳する

::: prereq
### 定義 0.1（素数・合成数） | <!--ref:preface#def-0-1|{label} §{n}.1 定義 {n}.1-->[序文 §0.1 定義 0.1](./ch00-preface.md#def-0-1)<!--/ref-->
$2$以上の自然数で、$1$と自分自身以外に正の約数を持たないものを素数といい、素数全体の集合を$\mathcal{P}$と表す。$1$は素数にも合成数にも含めない。

### 補題 0.1（素因数の存在） | <!--ref:preface#lem-0-1|{label} §{n}.1 補題 {n}.1-->[序文 §0.1 補題 0.1](./ch00-preface.md#lem-0-1)<!--/ref-->
$2$以上のすべての自然数$n \in \mathbb{N}$は、少なくとも$1$つの素数$p \in \mathcal{P}$で割り切れる。
:::

<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->では、$2$以上のすべての自然数が素数の積で表せることまでは確認したが、「その分解が順番を除いてただ一通りである」という事実はまだ証明していなかった。まずは整数論の土台となるこの定理を、最小限の前提（自然数の整列性）から完全に証明しよう。

<a id="def-1-1"></a>
> **定義 1.1（整除・最大公約数・互いに素）**
> 整数$a \in \mathbb{Z}$と自然数$d \in \mathbb{N}$に対し、$a = dk$となる整数$k \in \mathbb{Z}$が存在するとき「$d$は$a$を割り切る」<!--mn:mn-1-1-->といい、$d \mid a$と書く。また、$d$が$a$を割り切らないときは$d \nmid a$と書く。
>
> ::: margin mn-1-1 | 定義の補足 | $d$は$a$を割り切る
> 割られる数$a$は$0$や負の整数でも構いません。たとえば任意の自然数$d \in \mathbb{N}$に対して$0 = d \cdot 0$が成り立つため、すべての自然数は$0$を割り切ります。なお一般の環論では$d \le 0$も含めて$a = dk$により整除を定めますが、素因数分解や約数和$\sum_{d \mid n}$を扱う本章では、割る数を自然数$d \in \mathbb{N}$に限ることで符号や$0$による曖昧さを排しています。
>
> また整数$a, b \in \mathbb{Z}$について$(a, b) \ne (0, 0)$のとき、少なくとも一方は$0$でないため、両方を割り切る自然数$d \in \mathbb{N}$は$1 \le d \le \max(\lvert a\rvert, \lvert b\rvert)$の範囲に有限個しかなく、常に$1$を含むことから最大値$\gcd(a, b)$が一意に定まります。
> :::
>
> 整数$a, b \in \mathbb{Z}$が$(a, b) \ne (0, 0)$を満たすとき、$d \mid a$かつ$d \mid b$を満たす自然数$d \in \mathbb{N}$を$a$と$b$の公約数といい、その最大値を**最大公約数**（greatest common divisor）と呼んで$\gcd(a, b)$と表す。特に$\gcd(a, b) = 1$のとき、$a$と$b$は**互いに素**（coprime）であるという。

<a id="lem-1-1"></a>
> **補題 1.1（ベズーの補題とユークリッドの補題）**
> 1. 任意の$(a, b) \in \mathbb{Z}^2 \setminus \{(0, 0)\}$に対して、
>
>    $$
>    ax + by = \gcd(a, b)
>    $$
>
>    を満たす整数$x, y \in \mathbb{Z}$が存在する。この関係式を**ベズーの等式**（Bézout's identity）という。さらに、$a$と$b$の任意の公約数$c \in \mathbb{N}$は$\gcd(a, b)$を割り切る。
> 2. 素数$p \in \mathcal{P}$と整数$a, b \in \mathbb{Z}$について、$p \mid ab$ならば$p \mid a$または$p \mid b$が成り立つ。この性質を**ユークリッドの補題**（Euclid's lemma）という。より一般に、$p \mid a_1 a_2 \cdots a_m$ならば、ある$1 \le j \le m$に対して$p \mid a_j$が成り立つ。

**証明.** まず整数における除法の原理を確認しておく。任意の$a \in \mathbb{Z}$と$d \in \mathbb{N}$に対して、集合$S := \{a - kd : k \in \mathbb{Z},\ a - kd \ge 0\}$は非空である（実際、$a \ge 0$なら$k = 0$、$a < 0$なら$k = a$とおけば$a - ad = a(1-d) \ge 0$となる）。もし$0 \in S$なら$r = 0$、そうでなければ自然数の整列性から最小元$r \in S$がとれるので、いずれにせよ$a = qd + r\ (r \ge 0)$なる$q \in \mathbb{Z}$が存在する。もし$r \ge d$であれば$r - d = a - (q+1)d \ge 0$も$S$に属し$r$の最小性に反するため、$0 \le r < d$となる。

1. $(a, b) \ne (0, 0)$に対し、集合

   $$
   I_+ := \{ax + by : x, y \in \mathbb{Z}\} \cap \mathbb{N}
   $$

   を考える。$a \ne 0$なら$x = \pm 1, y = 0$のいずれかで$\lvert a\rvert \in I_+$となり、$b \ne 0$なら同様に$\lvert b\rvert \in I_+$となるから、$I_+$は空でない。整列性により最小元$g = \min I_+$をとり、$g = a x_0 + b y_0\ (x_0, y_0 \in \mathbb{Z})$と書く。

   $a$を$g$で割った余りを$r$として$a = qg + r\ (0 \le r < g)$とおくと、

   $$
   r = a - q(ax_0 + by_0) = a(1 - qx_0) + b(-qy_0).
   $$

   もし$r > 0$であれば$r \in I_+$となって$g$の最小性に矛盾する。したがって$r = 0$、すなわち$g \mid a$である。同様に$g \mid b$も成り立つので、$g$は$a$と$b$の公約数である。一方、$a$と$b$の任意の公約数$c$は$a x_0 + b y_0 = g$も割り切るため$c \mid g$となり、とくに$c \le g$である。よって$g = \gcd(a, b)$であり、ベズーの等式と公約数の整除性が同時に示された。
2. 素数$p$が$ab$を割り切るとする。$p \mid a$であれば直ちに主張が成り立つので、$p \nmid a$と仮定して$p \mid b$を示せばよい。$p$の正の約数は$1$と$p$のみであり、$p$は$a$を割り切らないので$\gcd(a, p) = 1$である。したがって(1)より$ax + py = 1$を満たす整数$x, y$が存在する。両辺に$b$を掛けると

   $$
   abx + pby = b
   $$

   となる。仮定より$p \mid ab$であり、また$p \mid pby$であるから、左辺全体が$p$で割り切れる。ゆえに$p \mid b$である（$a$と$b$の役割を入れ替えて、$p \nmid b$から$p \mid a$を導く場合も同様である）。後半の一般形は$m$に関する数学的帰納法による。$m = 1$では自明であり、$m \ge 2$では$p \mid (a_1 \cdots a_{m-1})a_m$に上の結果を適用すれば$p \mid a_1 \cdots a_{m-1}$または$p \mid a_m$となり、前者の場合は帰納法の仮定から結論を得る。$\blacksquare$

このユークリッドの補題を手にすれば、自然数を掛け算の「原子」である素数の積へ分解する**素因数分解**（prime factorization）が、かける順序を除いてただ一通りに決まることは直ちに証明できる。

<a id="thm-1-1"></a>
> **定理 1.1（算術の基本定理）**
> $2$以上の任意の自然数$n \ge 2$は、素数の冪の積としてかける順序を除きただ1通りに表される。これを**算術の基本定理**（Fundamental Theorem of Arithmetic）、または**素因数分解の一意性**（uniqueness of prime factorization）という。すなわち、各$n \ge 2$に対して、相異なる素数$p_1 < p_2 < \dots < p_r\ (r \in \mathbb{N})$と正の整数$e_1, e_2, \dots, e_r \in \mathbb{N}$の組がただ1通り存在して
>
> $$
> n = p_1^{e_1} p_2^{e_2} \cdots p_r^{e_r}
> $$
>
> が成り立つ。
>
> また各素数$p \in \mathcal{P}$に対し、$n \ge 2$の素因数分解における$p$の指数（$p$が素因数に現れないときは$0$）を$\nu_p(n)$と書き、$n = 1$に対してはすべての素数$p$について$\nu_p(1) := 0$と定める<!--mn:mn-1-2-->。この$\nu_p(n) \in \mathbb{Z}_{\ge 0}$を$n$の**$p$-進付値**（$p$-adic valuation）という。
>
> ::: margin mn-1-2 | 記号の約束 | $n = 1$に対してはすべての素数$p$について$\nu_p(1) := 0$と定める
> $1$は素数ではないため素因数を$1$つも持ちませんが、$\nu_p(1) = 0$と定めることで$p^{\nu_p(1)} = p^0 = 1$となり、続く積表示や加法性$\nu_p(mn) = \nu_p(m) + \nu_p(n)$が$n = 1$を含めたすべての自然数で統一的に成り立ちます。
>
> なお数学の一般の記号規約として、かける因子が$1$つもない$0$個の数の積を**空積**（empty product）と呼んで乗法の単位元$1$と定め、足す項が$1$つもない$0$個の数の和を**空和**（empty sum）と呼んで加法の単位元$0$と定めます。この規約のもとでは$n = 1$を$0$個の素数の積とみなすこともでき、対数$\log 1 = 0$とも自然に整合します。
> :::
>
> このとき任意の$n \in \mathbb{N}$について有限個の素数を除けば$\nu_p(n) = 0$（すなわち$p^{\nu_p(n)} = 1$）であり、
>
> $$
> n = \prod_{p \in \mathcal{P}} p^{\nu_p(n)}, \qquad \nu_p(mn) = \nu_p(m) + \nu_p(n) \quad (m, n \in \mathbb{N})
> $$
>
> が成り立つ。

**証明.** まず$n \ge 2$に対する分解の存在を、$n$に関する強い帰納法<!--mn:mn-1-3-->で示す。$n = 2$はそれ自身が素数である。$n \ge 3$とし、$2$以上$n - 1$以下のすべての自然数が素数の積で表せると仮定する。<!--ref:preface#lem-0-1|補題 {n}.1-->[補題 0.1](./ch00-preface.md#lem-0-1)<!--/ref-->より$n$を割り切る素数$p$が存在する。$n = p$ならばそれ自体が素数であり、$p < n$ならば$2 \le n/p < n$に帰納法の仮定を適用して$n/p$が素数の積で表せるから、$n = p \cdot (n/p)$も素数の積で表せる。

::: margin mn-1-3 | 証明技法 | 強い帰納法
通常の数学的帰納法では「$n-1$の成立」だけから「$n$の成立」を導きますが、**強い帰納法**（累積帰納法）では「$n$より真に小さいすべての自然数での成立」を仮定して「$n$の成立」を示します。

$n/p$が$n-1$よりずっと小さくなる素因数分解の証明ではこの形が自然に使えます（論理的には通常の帰納法と同値です）。
:::

次に$n \ge 2$に対する一意性を強い帰納法で示す。もし

$$
n = p_1 p_2 \cdots p_k = q_1 q_2 \cdots q_l \qquad (k, l \ge 1,\ p_1 \le \dots \le p_k,\ q_1 \le \dots \le q_l,\ p_i, q_j \in \mathcal{P})
$$

と2通りに表せたとする。$p_1$は左辺を割り切るので$p_1 \mid q_1 q_2 \cdots q_l$である。<!--ref:prime-map#lem-1-1|補題 {n}.1-->[補題 1.1](#lem-1-1)<!--/ref--> (2)より、ある$j$に対して$p_1 \mid q_j$となる。$q_j$は素数で$p_1 \ge 2$なので$p_1 = q_j \ge q_1$が成り立つ。全く同様に$q_1 \mid p_1 \cdots p_k$から$q_1 \ge p_1$を得る。よって$p_1 = q_1$である。

もし$k = 1$であれば$p_1 = q_1 q_2 \cdots q_l$より、$l \ge 2$とすると$q_2 \ge 2$ゆえ右辺は$2q_1$以上となり、$p_1 \ge 2q_1 = 2p_1 > p_1$となって矛盾するから、$l = 1$かつ$p_1 = q_1$で一意に決まる（$l = 1$の場合も同様である）。$k \ge 2$かつ$l \ge 2$のときは、両辺を$p_1$で割れば

$$
2 \le \frac{n}{p_1} = p_2 \cdots p_k = q_2 \cdots q_l < n
$$

となるため、$\frac{n}{p_1}$に帰納法の仮定を適用して$k - 1 = l - 1$（すなわち$k = l$）かつ$p_i = q_i\ (2 \le i \le k)$を得る。同じ素数同士を冪にまとめれば$n = p_1^{e_1}\cdots p_r^{e_r}$の標準分解がただ1通りに定まる。

最後に、$m = 1$または$n = 1$のときは$\nu_p(1) = 0$の定義から$\nu_p(mn) = \nu_p(m) + \nu_p(n)$が成り立ち、$m, n \ge 2$のときは一意性により積$mn$の素因数分解が$m$と$n$の分解を並べ合わせたものになるから、各素数$p$の指数は$\nu_p(mn) = \nu_p(m) + \nu_p(n)$を満たす。$\blacksquare$

ここで視点を変えて、自然数$n$に**対数$\log n$**をとってみよう。<!--ref:prime-map#thm-1-1|定理 {n}.1-->[定理 1.1](#thm-1-1)<!--/ref-->の積を対数に通すと、掛け算は素数の指数の和へとほどける：

$$
\log n = \sum_{p \in \mathcal{P}} \nu_p(n)\log p.
$$

この式をさらによく眺めると、$\nu_p(n)$とは「$1 \le k \le \nu_p(n)$」、すなわち**「$p^k \mid n$を満たす素数冪$p^k\ (k \ge 1)$の個数」**にほかならない。そこで、約数$d \mid n$を走らせたときに「$d$が素数冪$p^k$のときだけ$\log p$を返し、それ以外の合成数や$1$のときは$0$を返す関数」を定義してしまえば、$\log n$を約数和として一瞬で書き下せるはずだ。この着想から生まれる関数と、約数和を逆に解く鍵となる関数をまとめて導入しよう。

<a id="def-1-2"></a>
> **定義 1.2（数論的関数・メビウス関数・フォン・マンゴルト関数）**
> 自然数全体$\mathbb{N}$から複素数全体$\mathbb{C}$（または実数$\mathbb{R}$）への写像$f\colon \mathbb{N} \to \mathbb{C}$を**数論的関数**（arithmetic function）という。本書で基本となる次の5つの数論的関数を定義する。
>
> 1. **単位関数** $\delta_1(n) := \begin{cases} 1 & (n = 1), \\ 0 & (n > 1). \end{cases}$
> 2. **定数関数** $\mathbf{1}(n) := 1\ (n \in \mathbb{N})$、および**恒等関数** $\operatorname{id}(n) := n\ (n \in \mathbb{N})$。
> 3. **メビウス関数**（Möbius function）$\mu(n)$：正の整数$n$が$1$より大きい平方数で割り切れない（すなわちすべての素数$p$について$\nu_p(n) \le 1$である）とき、$n$は**無平方**（square-free）であるという。$n$の標準分解を用いて
>
>    $$
>    \mu(n) := \begin{cases} 1 & (n = 1), \\ (-1)^r & (n = p_1 p_2 \cdots p_r\text{：相異なる}r\text{個の素数の積}), \\ 0 & (n\text{が}p^2\text{で割り切れる素数}p\text{が存在するとき}). \end{cases}
>    $$
>
> 4. **フォン・マンゴルト関数**（von Mangoldt function）<!--mn:mn-1-4-->$\Lambda(n)$：
>
>    $$
>    \Lambda(n) := \begin{cases} \log p & (n = p^k\text{、}p \in \mathcal{P},\ k \in \mathbb{N}\text{のとき}), \\ 0 & (\text{それ以外のとき}). \end{cases}
>    $$
>
>    ::: margin mn-1-4 | 定義の整合性 | フォン・マンゴルト関数
>    <!--ref:prime-map#thm-1-1|定理 {n}.1-->[定理 1.1](#thm-1-1)<!--/ref-->により、もし$n = p^k\ (k \ge 1)$と表せるならば素数$p$と指数$k$はただ1通りに定まるため、$\Lambda(n) = \log p$の値は表示の仕方に依らず矛盾なく定義されます（良定義性）。
>    :::

小さな$n$について$\mu(n)$と$\Lambda(n)$の値を並べて感覚を掴んでおこう。

<a id="table-1-1"></a>

| $n$ | 素因数分解 | $\mu(n)$ | $\Lambda(n)$ | 備考 |
| :--- | :--- | :--- | :--- | :--- |
| $1$ | —（素因数なし） | $1$ | $0$ | 畳み込みの単位元基準 |
| $2$ | $2$ | $-1$ | $\log 2$ | 素数 |
| $3$ | $3$ | $-1$ | $\log 3$ | 素数 |
| $4$ | $2^2$ | $0$ | $\log 2$ | $2$の冪（平方因子あり） |
| $5$ | $5$ | $-1$ | $\log 5$ | 素数 |
| $6$ | $2 \cdot 3$ | $1$ | $0$ | 異なる2素数の積（$\Lambda$は沈黙） |
| $7$ | $7$ | $-1$ | $\log 7$ | 素数 |
| $8$ | $2^3$ | $0$ | $\log 2$ | $2$の冪 |
| $9$ | $3^2$ | $0$ | $\log 3$ | $3$の冪 |
| $10$ | $2 \cdot 5$ | $1$ | $0$ | 異なる2素数の積 |
| $11$ | $11$ | $-1$ | $\log 11$ | 素数 |
| $12$ | $2^2 \cdot 3$ | $0$ | $0$ | 平方因子あり・混成合成数 |

数論的関数同士を組み合わせる標準的な演算が、**アウグスト・フェルディナント・メビウス**（August Ferdinand Möbius）の反転公式やゼータ関数の積を記述する**ディリクレ畳み込み**である。

<a id="def-1-3"></a>
> **定義 1.3（ディリクレ畳み込み）**
> 2つの数論的関数$f, g\colon \mathbb{N} \to \mathbb{C}$に対して、その**ディリクレ畳み込み**（Dirichlet convolution）$f * g\colon \mathbb{N} \to \mathbb{C}$を
>
> $$
> (f * g)(n) := \sum_{d \mid n} f(d) g\left(\frac{n}{d}\right) = \sum_{\substack{a, b \in \mathbb{N} \\ ab = n}} f(a) g(b)
> $$
>
> で定義する（和$\sum_{d \mid n}$は$n$の正の約数すべてを走る）。

<a id="prop-1-1"></a>
> **命題 1.1（ディリクレ畳み込みの基本性質とメビウスの恒等式）**
> 1. 任意の数論的関数$f, g, h$に対して、交換律$f * g = g * f$、結合律$(f * g) * h = f * (g * h)$、および単位元律$f * \delta_1 = \delta_1 * f = f$が成り立つ。
> 2. メビウス関数$\mu$について、
>
>    $$
>    (\mu * \mathbf{1})(n) = \sum_{d \mid n} \mu(d) = \delta_1(n) \qquad (n \in \mathbb{N})
>    $$
>
>    が成り立つ。すなわち$\mu * \mathbf{1} = \mathbf{1} * \mu = \delta_1$である。

**証明.** 1. $(f * g)(n) = \sum_{ab=n} f(a)g(b) = \sum_{ba=n} g(b)f(a) = (g * f)(n)$より交換律が成り立つ。また

$$
\bigl((f * g) * h\bigr)(n) = \sum_{mc=n}\left(\sum_{ab=m} f(a)g(b)\right)h(c) = \sum_{abc=n} f(a)g(b)h(c) = \bigl(f * (g * h)\bigr)(n)
$$

より結合律が成り立つ。さらに$(f * \delta_1)(n) = \sum_{d \mid n} f(d)\delta_1(n/d)$では、因子$\delta_1(n/d)$は$n/d = 1$すなわち$d = n$のときのみ$1$（それ以外で$0$）となり、残る項全体は$f(n)$に等しい。

2. $n = 1$のときは約数が$d = 1$のみなので$\sum_{d \mid 1}\mu(d) = \mu(1) = 1 = \delta_1(1)$。$n \ge 2$とし、素因数分解を$n = p_1^{e_1} \cdots p_r^{e_r}\ (r \ge 1,\ e_i \ge 1)$とする。約数$d \mid n$のうち$\mu(d) \ne 0$となるのは、$d$が無平方であるとき、すなわち各素数$p_i$の指数が$0$か$1$であるものに限られる。そのような無平方な約数$d$のうちちょうど$k$個の素因子を持つものは$\binom{r}{k}$個あり、いずれも$\mu(d) = (-1)^k$を与える。したがって二項定理より

$$
\sum_{d \mid n} \mu(d) = \sum_{k=0}^r \binom{r}{k} (-1)^k = (1 - 1)^r = 0 = \delta_1(n)
$$

となる。$\blacksquare$

<a id="thm-1-2"></a>
> **定理 1.2（メビウスの反転公式と対数の分解恒等式）**
> 1. **メビウスの反転公式**（Möbius inversion formula）：数論的関数$f, g\colon \mathbb{N} \to \mathbb{C}$に対して、次の2つの条件は同値である：
>
>    $$
>    g(n) = \sum_{d \mid n} f(d)\quad (\forall n \in \mathbb{N}) \iff f(n) = \sum_{d \mid n} \mu(d) g\left(\frac{n}{d}\right)\quad (\forall n \in \mathbb{N}).
>    $$
>
>    ディリクレ畳み込みで書けば、$g = f * \mathbf{1} \iff f = g * \mu$である。
> 2. すべての$n \in \mathbb{N}$に対して次の恒等式が成り立つ：
>
>    $$
>    \log n = \sum_{d \mid n} \Lambda(d) \qquad (\text{すなわち } \log = \mathbf{1} * \Lambda).
>    $$
>
>    さらにメビウスの反転公式により、
>
>    $$
>    \Lambda(n) = \sum_{d \mid n} \mu(d)\log\left(\frac{n}{d}\right) = -\sum_{d \mid n} \mu(d)\log d
>    $$
>
>    が成り立つ。

**証明.** 1. $g = f * \mathbf{1}$と仮定すると、<!--ref:prime-map#prop-1-1|命題 {n}.1-->[命題 1.1](#prop-1-1)<!--/ref-->より

$$
g * \mu = (f * \mathbf{1}) * \mu = f * (\mathbf{1} * \mu) = f * \delta_1 = f
$$

となる。逆に$f = g * \mu$と仮定すれば、$f * \mathbf{1} = (g * \mu) * \mathbf{1} = g * (\mu * \mathbf{1}) = g * \delta_1 = g$が得られる。

2. $n = 1$では$\log 1 = 0 = \Lambda(1)$で成り立つ。$n \ge 2$とし、$n$を割り切る素数$p$（$\nu_p(n) \ge 1$）ごとに$p$の冪$d = p^k\ (1 \le k \le \nu_p(n))$をまとめると、それ以外の約数$d$では$\Lambda(d) = 0$であるから、

$$
\sum_{d \mid n} \Lambda(d) = \sum_{p \mid n} \sum_{k=1}^{\nu_p(n)} \Lambda(p^k) = \sum_{p \mid n} \sum_{k=1}^{\nu_p(n)} \log p = \sum_{p \mid n} \nu_p(n)\log p = \log\left(\prod_{p \mid n} p^{\nu_p(n)}\right) = \log n.
$$

よって$\log = \mathbf{1} * \Lambda$である。これに(1)の反転公式を適用すれば$\Lambda = \mu * \log$、すなわち$\Lambda(n) = \sum_{d \mid n}\mu(d)\log(n/d)$を得る。最後に$\log(n/d) = \log n - \log d$より

$$
\Lambda(n) = (\log n)\sum_{d \mid n}\mu(d) - \sum_{d \mid n}\mu(d)\log d
$$

となり、$n = 1$では両辺が$0$、$n \ge 2$では$\sum_{d \mid n}\mu(d) = 0$（<!--ref:prime-map#prop-1-1|命題 {n}.1-->[命題 1.1](#prop-1-1)<!--/ref--> (2)）によって第1項が消えるため、$\Lambda(n) = -\sum_{d \mid n}\mu(d)\log d$が従う。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：ディリクレ畳み込みはゼータ関数の掛け算に化ける
この節で見たディリクレ畳み込みの2本の恒等式

$$
\mu * \mathbf{1} = \delta_1, \qquad \log = \mathbf{1} * \Lambda
$$

は、<!--ch:zeta-euler-->[第2章](./ch02-zeta-and-euler-product.md)<!--/ch-->で絶対収束するディリクレ級数$\sum_{n=1}^\infty a_n n^{-s}$を導入した瞬間に、ただの掛け算へと一変します。

具体的には、絶対収束域$\operatorname{Re}(s) > 1$における$\zeta(s) = \sum_{n=1}^\infty \mathbf{1}(n) n^{-s}$に対して、$\mu * \mathbf{1} = \delta_1$は逆数公式

$$
\frac{1}{\zeta(s)} = \sum_{n=1}^\infty \frac{\mu(n)}{n^s} \qquad (\operatorname{Re}(s) > 1)
$$

を生む根拠になり、$\log = \mathbf{1} * \Lambda$は対数微分の公式

$$
-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s} \qquad (\operatorname{Re}(s) > 1)
$$

を導く主役になります。さらに<!--ch:riemann-1859-->[第10章](../outline.md#ch-riemann-1859)<!--/ch-->でリーマンの1859年論文を読み解く際にも、素数冪計数関数$\Pi(x)$から素数計数関数$\pi(x)$と近似式$R(x)$を取り出す決定的な一手で再び**メビウスの反転公式**が登場します。ここで記号$*$と$\Lambda(n), \mu(n)$の手触りをしっかり掴んでおいてください。
:::

---

<a id="sec-1-2"></a>
## §1.2 漸近記号と「階段を積分で扱う」技法——アーベルの部分和分

::: prereq
### 定義 0.2（オフセット付き対数積分$\operatorname{Li}(x)$） | <!--ref:preface#def-0-2|{label} §{n}.2 定義 {n}.2-->[序文 §0.2 定義 0.2](./ch00-preface.md#def-0-2)<!--/ref-->
実数$x \ge 2$に対して定積分

$$
\operatorname{Li}(x) := \int_2^x \frac{dt}{\log t}
$$

をオフセット付き対数積分と定義する。
:::

素数の個数を扱うには、「大まかな増加の速さ」を簡潔かつ厳密に書き表すための**漸近記号**と、離散的な和（階段関数）を微積分の滑らかな積分へ橋渡しする**アーベルの部分和分**が欠かせない。ここで両者を厳密に揃えておこう。

<a id="def-1-4"></a>
> **定義 1.4（漸近記号）**
> 十分大きい実数$x \ge x_0$に対して定義された実数値または複素数値関数$f(x)$と、$x \ge x_0$上で常に正の値をとる関数$g(x) > 0$を考える（$x \to \infty$、または文脈で指定する極限点への接近を対象とする）。
>
> 1. **$O$記法とヴィノグラードフ記号**：ある定数$C > 0$および$x_1 \ge x_0$が存在して、すべての$x \ge x_1$で$\lvert f(x)\rvert \le C g(x)$が成り立つとき、
>
>    $$
>    f(x) = O\bigl(g(x)\bigr) \qquad \text{または} \qquad f(x) \ll g(x)
>    $$
>
>    と書く（$g(x) \gg f(x)$も同義である）。また$f(x) > 0$かつ$f(x) \ll g(x)$かつ$g(x) \ll f(x)$のとき$f(x) \asymp g(x)$と書く。
> 2. **$o$記法と漸近的同値**：$\lim_{x\to\infty}\frac{f(x)}{g(x)} = 0$のとき$f(x) = o\bigl(g(x)\bigr)$と書き、$\lim_{x\to\infty}\frac{f(x)}{g(x)} = 1$（すなわち$f(x) - g(x) = o(g(x))$）のとき$f(x) \sim g(x)$と書いて、$f$と$g$は**漸近的同値**（asymptotic equivalence）であるという。
> 3. **$\Omega$記法（$o$の否定と振動）**：実数値関数$f(x)$に対し、$\limsup_{x\to\infty}\frac{\lvert f(x)\rvert}{g(x)} > 0$のとき$f(x) = \Omega\bigl(g(x)\bigr)$と書く<!--mn:mn-1-5-->。さらに$\limsup_{x\to\infty}\frac{f(x)}{g(x)} > 0$かつ$\liminf_{x\to\infty}\frac{f(x)}{g(x)} < 0$の両方が成り立つとき、$f(x) = \Omega_\pm\bigl(g(x)\bigr)$と書く。
>
>    ::: margin mn-1-5 | 記号の補足 | $\limsup_{x\to\infty}\frac{\lvert f(x)\rvert}{g(x)} > 0$のとき$f(x) = \Omega\bigl(g(x)\bigr)$と書く
>    上極限$\limsup_{x\to\infty} h(x)$は「十分大きい$x$をとり続けたときに$h(x)$が到達し得る最大側の集積値（$\lim_{X\to\infty}\sup_{x\ge X} h(x)$）」、下極限$\liminf_{x\to\infty} h(x)$はその最小側の集積値です。
>
>    したがって$f(x) = \Omega(g(x))$は「いくら大きい$X$を選んでも$\lvert f(x)\rvert \ge c\,g(x)$となる点$x \ge X$が絶えず現れる」ことを意味し、$\Omega_\pm$は正の側にも負の側にも無限回大きく振れることを表します。
>    :::
>
> **暗黙の定数の約束**：添字のない$O(\cdot)$や$\ll$に現れる定数$C$は、特に断らない限り他のパラメータに依存しない**絶対定数**を表す。定数$C$や開始点$x_1$がパラメータ$\varepsilon, q, N$等に依存する場合は、必ず$O_\varepsilon(\cdot), \ll_{\varepsilon, q}$のように添字で明示する。

**パウル・バッハマン**（Paul Bachmann）が導入し**エドムント・ランダウ**（Edmund Landau）が広めた$O, o$記法（ランダウの記号）、ならびに**イヴァン・マトヴェーヴィチ・ヴィノグラードフ**（Ivan Matveevich Vinogradov）の$\ll$記号を使ううえで、初学者が陥りやすい落とし穴が2つある。

- **「$f(x) \sim g(x)$」は「差$f(x) - g(x)$が小さい」ことを意味しない**

  たとえば$f(x) = x + \sqrt{x}$と$g(x) = x$は、比が$1 + x^{-1/2} \to 1$となるため$f(x) \sim g(x)$を満たすが、差$f(x) - g(x) = \sqrt{x}$は無限大へ発散する。<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->の演習（<!--ex:preface#exr-0-5|問題 {n}.5-->[問題 0.5](../exercises/ex00.md#exr-0-5)<!--/ex-->）で見た$\operatorname{Li}(x)$と$\frac{x}{\log x}$も、$\operatorname{Li}(x) \sim \frac{x}{\log x}$でありながら差は無限に開いていく。
- **「$=$」は対称ではない**

  式$f(x) = h(x) + O(g(x))$は「$f(x) - h(x)$が$O(g(x))$に属する」という帰属の略記であり、$O(x) = O(x^2)$は真だが$O(x^2) = O(x)$は偽である。また式を変形して$x^2 + O(x) = x^2 + O(x^2)$と左辺から右辺へ読み替えることはできても、逆向きに使うことはできない。

次に、離散的な和と連続な積分を自在に行き来するための基本定理を証明しよう。**ニールス・ヘンリック・アーベル**（Niels Henrik Abel）が級数の収束判定のために編み出した和分変形を積分形で書いたものが次の公式である。

<a id="thm-1-3"></a>
> **定理 1.3（アーベルの部分和分公式）**
> 複素数列$\{a_n\}_{n=1}^\infty$に対して、その部分和関数を
>
> $$
> A(x) := \sum_{1 \le n \le x} a_n \qquad (x \in \mathbb{R})
> $$
>
> と定める（$x < 1$では空和とみなし$A(x) = 0$とする）。
>
> 1. 任意の実数$0 \le y < x$と、閉区間$[y, x]$上で連続微分可能な関数$f \in C^1([y, x])$に対して、**アーベルの部分和分公式**（Abel's summation formula）が成り立つ：
>
>    $$
>    \sum_{y < n \le x} a_n f(n) = A(x)f(x) - A(y)f(y) - \int_y^x A(t)f'(t)\,dt.
>    $$
>
> 2. 特に、ある自然数$m_0 \in \mathbb{N}$に対して$n < m_0$で$a_n = 0$（したがって$t < m_0$で$A(t) = 0$）であり、$x \ge m_0$かつ$f \in C^1([m_0, x])$ならば、
>
>    $$
>    \sum_{m_0 \le n \le x} a_n f(n) = A(x)f(x) - \int_{m_0}^x A(t)f'(t)\,dt
>    $$
>
>    が成り立つ（よく使うのは$m_0 = 1$または$m_0 = 2$の場合である）。

**証明.** 1. $M := \lfloor y \rfloor$、$N := \lfloor x \rfloor$とおく<!--mn:mn-1-6-->。$0 \le y < x$より$M \le N$である。

::: margin mn-1-6 | 記号の整理 | $M := \lfloor y \rfloor$、$N := \lfloor x \rfloor$とおく
記号$\lfloor x \rfloor$は**床関数**（$x$以下の最大の整数）を表し、元の数との差$\{x\} := x - \lfloor x \rfloor$を**小数部分**といいます。

常に$\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$、すなわち$0 \le \{x\} < 1$が成り立ち、後の命題 1.2 や定理 1.5 でも誤差を評価する主役になります。
:::

まず$M = N$の場合を考える。このとき$y < n \le x$を満たす整数$n$は存在せず、左辺の和は空和$0$である。一方、区間$[y, x] \subset [M, M+1)$上で$A(t)$は常に定数$A(M)$（$= A(y) = A(x)$）に等しいから、右辺は

$$
A(M)\bigl(f(x) - f(y)\bigr) - A(M)\int_y^x f'(t)\,dt = A(M)\bigl(f(x) - f(y)\bigr) - A(M)\bigl(f(x) - f(y)\bigr) = 0
$$

となり一致する。

次に$M < N$（すなわち$1 \le M + 1 \le N$）の場合を考える。各正整数$n \in \mathbb{N}$に対し$a_n = A(n) - A(n-1)$が成り立つので、和の添字をずらして整理すると

$$
\begin{aligned}
\sum_{y < n \le x} a_n f(n)
&= \sum_{n = M+1}^N \bigl(A(n) - A(n-1)\bigr)f(n) \\
&= \sum_{n = M+1}^N A(n)f(n) - \sum_{n = M}^{N-1} A(n)f(n+1) \\
&= A(N)f(N) - A(M)f(M+1) - \sum_{n = M+1}^{N-1} A(n)\bigl(f(n+1) - f(n)\bigr)
\end{aligned}
$$

となる（$M+1 = N$のとき最後の和は空和$0$と解釈する）。ここで区間$[y, M+1)$上では$A(t) = A(M) = A(y)$、各区間$[n, n+1)$上では$A(t) = A(n)$、区間$[N, x]$上では$A(t) = A(N) = A(x)$とそれぞれ定数であることに注目しよう。$f \in C^1([y, x])$に微積分学の基本定理を適用すると、

$$
\begin{aligned}
A(N)f(N) &= A(x)f(x) - A(x)\bigl(f(x) - f(N)\bigr) = A(x)f(x) - \int_N^x A(t)f'(t)\,dt, \\
-A(M)f(M+1) &= -A(y)f(y) - A(y)\bigl(f(M+1) - f(y)\bigr) = -A(y)f(y) - \int_y^{M+1} A(t)f'(t)\,dt, \\
-A(n)\bigl(f(n+1) - f(n)\bigr) &= -\int_n^{n+1} A(t)f'(t)\,dt \qquad (M+1 \le n \le N-1)
\end{aligned}
$$

が成り立つ。ここで各区間$[n, n+1]$（および$[y, M+1]$）上では、$A(t)$が右端点を除く半開区間$[n, n+1)$（および$[y, M+1)$）で一定であり、被積分関数$A(t)f'(t)$は連続関数$A(n)f'(t)$（および$A(M)f'(t)$）と右端点の1点のみで値が異なり得る区分的連続関数<!--mn:mn-1-7-->であるため、これらをすべて足し合わせれば区間$[y, x]$上の積分が繋がり、

::: margin mn-1-7 | 積分の厳密性 | 右端点の1点のみで値が異なり得る区分的連続関数
有界閉区間$[n, n+1]$上の関数について、有限個の点（ここでは右端点$n+1$の1点のみ）の値を変更してもリーマン和の極限は変わらず、積分の値は同一になります（区間$[y, M+1]$でも同様です）。

したがって$[n, n+1)$上で一定値$A(n)$をとる$A(t)$により$A(t)f'(t) = A(n)f'(t)$となるため、$A(t)f'(t)$を$[n, n+1]$上で積分した値は$\int_n^{n+1} A(n)f'(t)\,dt = A(n)\bigl(f(n+1) - f(n)\bigr)$に厳密に一致します。
:::

$$
\sum_{y < n \le x} a_n f(n) = A(x)f(x) - A(y)f(y) - \int_y^x A(t)f'(t)\,dt
$$

が得られる。

2. $N = \lfloor x \rfloor \ge m_0$とおく。仮定より$A(m_0 - 1) = 0$であるから、(1)の中盤と全く同じ変形により

$$
\begin{aligned}
\sum_{m_0 \le n \le x} a_n f(n)
&= \sum_{n = m_0}^N \bigl(A(n) - A(n-1)\bigr)f(n) \\
&= A(N)f(N) - A(m_0 - 1)f(m_0) - \sum_{n = m_0}^{N-1} A(n)\bigl(f(n+1) - f(n)\bigr) \\
&= A(x)f(x) - \int_N^x A(t)f'(t)\,dt - \sum_{n = m_0}^{N-1} \int_n^{n+1} A(t)f'(t)\,dt \\
&= A(x)f(x) - \int_{m_0}^x A(t)f'(t)\,dt
\end{aligned}
$$

が得られる。$\blacksquare$

<!--ref:prime-map#thm-1-3|定理 {n}.3-->[定理 1.3](#thm-1-3)<!--/ref-->は、通常の微積分における部分積分公式$\int_y^x f(t)a(t)\,dt = [A(t)f(t)]_y^x - \int_y^x A(t)f'(t)\,dt$において、微分可能な関数$A(t)$の代わりに**階段関数**$A(t) = \sum_{n \le t} a_n$を置いた形になっている。このアナロジーを見やすくするため、**トーマス・ヨアネス・スティルチェス**（Thomas Joannes Stieltjes）に因む次の記法を導入しておこう。

<a id="def-1-5"></a>
> **定義 1.5（階段関数に対するリーマン・スティルチェス積分の記法）**
> 数列$\{a_n\}_{n=1}^\infty$の部分和関数$A(x) = \sum_{1 \le n \le x} a_n$、実数$0 \le y < x$、および区間$[y, x]$上の関数$f$に対して、**リーマン・スティルチェス積分**（Riemann–Stieltjes integral）の記法を次のように約束する：
>
> $$
> \int_{y+}^x f(t)\,dA(t) := \sum_{y < n \le x} a_n f(n).
> $$
>
> これを用いると、$f \in C^1([y, x])$のとき<!--ref:prime-map#thm-1-3|定理 {n}.3-->[定理 1.3](#thm-1-3)<!--/ref--> (1)は通常の部分積分と同じ姿で
>
> $$
> \int_{y+}^x f(t)\,dA(t) = \bigl[A(t)f(t)\bigr]_y^x - \int_y^x A(t)f'(t)\,dt
> $$
>
> と書き表せる。

なお、一般の解析学や測度論の専門書では、リーマン・スティルチェス積分は有界変動関数に対する分割のリーマン和極限として（あるいは離散測度$\sum_{n=1}^\infty a_n \delta_n$に対するルベーグ・スティルチェス積分として）より広く定義される。本書では階段関数を扱う場面に限って上の明快な定義を採用しており、一般的な定義との対応は<!--ch:appendix-->[巻末補遺](../outline.md#ch-appendix)<!--/ch--> §A.4 で詳しく解説する。

<a id="fig-01-02"></a>
::: figure fig-01-02 対話型図解 1.1：面積分解としてのアーベルの部分和分（未実装）
$a_n \ge 0$、$f(t) \ge 0$、$f'(t) \ge 0$の例において、境界の長方形の面積差$A(x)f(x) - A(y)f(y)$を、短冊の和$\sum_{y < n \le x} a_n f(n)$と積分$\int_y^x A(t)f'(t)\,dt$の2つの領域に分解して幾何学的に確かめる図解（未実装）。
:::

アーベルの部分和分の最初の実戦として、次節でメルテンスの評価を証明するときに直ちに必要になる「階乗の対数$\log(\lfloor x \rfloor !) = \sum_{n \le x}\log n$」の漸近式を計算しておこう。

<a id="prop-1-2"></a>
> **命題 1.2（階乗の対数の漸近評価）**
> すべての実数$x \ge 2$に対して、
>
> $$
> \sum_{1 \le n \le x} \log n = x\log x - x + O(\log x)
> $$
>
> が成り立つ。

**証明.** 数列を$a_n = 1\ (n \in \mathbb{N})$にとると、$A(t) = \sum_{1 \le n \le t} 1 = \lfloor t \rfloor = t - \{t\}$である。関数$f(t) = \log t$は$[1, x]$上で$C^1$級であり、$f(1) = 0$かつ$f'(t) = 1/t$を満たす。よって<!--ref:prime-map#thm-1-3|定理 {n}.3-->[定理 1.3](#thm-1-3)<!--/ref--> (2)（$m_0 = 1$）を適用すると、

$$
\begin{aligned}
\sum_{1 \le n \le x} \log n
&= \lfloor x \rfloor \log x - \int_1^x \frac{\lfloor t \rfloor}{t}\,dt \\
&= (x - \{x\})\log x - \int_1^x \left(1 - \frac{\{t\}}{t}\right)\,dt \\
&= x\log x - \{x\}\log x - (x - 1) + \int_1^x \frac{\{t\}}{t}\,dt \\
&= x\log x - x + 1 - \{x\}\log x + \int_1^x \frac{\{t\}}{t}\,dt.
\end{aligned}
$$

ここで任意の$t$に対して$0 \le \{t\} < 1$であるから、$0 \le \{x\}\log x < \log x$および

$$
0 \le \int_1^x \frac{\{t\}}{t}\,dt \le \int_1^x \frac{dt}{t} = \log x
$$

が成り立つ。さらに$x \ge 2$より$1 \le \frac{\log x}{\log 2}$であるから、誤差項は

$$
\left\lvert 1 - \{x\}\log x + \int_1^x \frac{\{t\}}{t}\,dt \right\rvert \le 1 + \log x + \log x \le \left(2 + \frac{1}{\log 2}\right)\log x
$$

と抑えられる。したがって$\sum_{1 \le n \le x}\log n = x\log x - x + O(\log x)$である。$\blacksquare$

---

<a id="sec-1-3"></a>
## §1.3 チェビシェフの階段$\psi(x)$と初等上下界

::: prereq
### 定義 0.1（素数計数関数$\pi(x)$） | <!--ref:preface#def-0-1|{label} §{n}.1 定義 {n}.1-->[序文 §0.1 定義 0.1](./ch00-preface.md#def-0-1)<!--/ref-->
実数$x \ge 0$に対して$x$以下の素数の個数を$\pi(x) := \sum_{p \le x} 1$と定義する。

### 定理 1.1（算術の基本定理と$p$-進付値$\nu_p(n)$） | <!--ref:prime-map#thm-1-1|第{n}章 §{n}.1 定理 {n}.1-->[第1章 §1.1 定理 1.1](#thm-1-1)<!--/ref-->
任意の自然数$n \in \mathbb{N}$は素数の冪の積として順序を除き一意的に表され、$n = \prod_p p^{\nu_p(n)}$と$\nu_p(mn) = \nu_p(m) + \nu_p(n)$が成り立つ。

### 定義 1.2（フォン・マンゴルト関数$\Lambda(n)$） | <!--ref:prime-map#def-1-2|第{n}章 §{n}.1 定義 {n}.2-->[第1章 §1.1 定義 1.2](#def-1-2)<!--/ref-->
$n = p^k\ (k \ge 1)$のとき$\Lambda(n) = \log p$、それ以外で$0$をとる数論的関数。

### 定義 1.4（漸近記号） | <!--ref:prime-map#def-1-4|第{n}章 §{n}.2 定義 {n}.4-->[第1章 §1.2 定義 1.4](#def-1-4)<!--/ref-->
$O(\cdot)$、$\ll$、$\asymp$、および$\sim$の定義と、添字なしの暗黙定数が絶対定数である規約。

### 定理 1.3（アーベルの部分和分公式） | <!--ref:prime-map#thm-1-3|第{n}章 §{n}.2 定理 {n}.3-->[第1章 §1.2 定理 1.3](#thm-1-3)<!--/ref-->
階段関数$A(x) = \sum_{1 \le n \le x} a_n$と$f \in C^1([m_0, x])$に対して$\sum_{m_0 \le n \le x} a_n f(n) = A(x)f(x) - \int_{m_0}^x A(t)f'(t)\,dt$が成り立つ。

### 命題 1.2（階乗の対数の漸近評価） | <!--ref:prime-map#prop-1-2|第{n}章 §{n}.2 命題 {n}.2-->[第1章 §1.2 命題 1.2](#prop-1-2)<!--/ref-->
すべての実数$x \ge 2$に対して$\sum_{1 \le n \le x}\log n = x\log x - x + O(\log x)$が成り立つ。
:::

19世紀半ば、ロシアの数学者**パフヌティ・チェビシェフ**（Pafnuty Chebyshev）は、素数1個に1を足す$\pi(x)$の代わりに、素数$p$に重み$\log p$を付けて足し上げる次の2つの階段関数を導入した（[`[Che1852]`](../references/bibliography.md#bib-che1852)）。なぜこの重みづけがこれほど自然なのだろうか。まず定義を置き、$\pi(x)$との正確な関係を確認しよう。

<a id="def-1-6"></a>
> **定義 1.6（チェビシェフ関数）**
> 実数$x \ge 0$に対して、**第1チェビシェフ関数**（first Chebyshev function）$\vartheta(x)$と**第2チェビシェフ関数**（second Chebyshev function）$\psi(x)$を次のように定義する：
>
> $$
> \vartheta(x) := \sum_{p \le x} \log p, \qquad \psi(x) := \sum_{n \le x} \Lambda(n) = \sum_{\substack{p \in \mathcal{P},\ k \in \mathbb{N} \\ p^k \le x}} \log p.
> $$

$x < 2$では$\vartheta(x) = \psi(x) = 0$であり、たとえば$x = 10$では$2, 3, 5, 7$のほかに$2^2 = 4$, $2^3 = 8$, $3^2 = 9$が跳びに加わるため、

$$
\vartheta(10) = \log(2 \cdot 3 \cdot 5 \cdot 7) = \log 210, \qquad \psi(10) = \log(2^3 \cdot 3^2 \cdot 5 \cdot 7) = \log 2520
$$

となる。なお、$x \ge 1$に対しては$e^{\psi(x)} = \operatorname{lcm}(1, 2, \dots, \lfloor x \rfloor)$という関係も成り立つ<!--mn:mn-1-8-->。ここで$\psi(x)$と$\vartheta(x)$の差は素数冪$p^k\ (k \ge 2)$の寄与だけなので、$x$に比べて極めて小さいことが直ちに分かる。

::: margin mn-1-8 | 計算例と性質 | $e^{\psi(x)} = \operatorname{lcm}(1, 2, \dots, \lfloor x \rfloor)$
$\operatorname{lcm}(1, 2, \dots, \lfloor x \rfloor)$の素因数分解において、各素数$p \le x$の指数は「$p^k \le x$を満たす最大の整数$k = \lfloor \log x / \log p \rfloor$」に一致します。

対数をとれば$\sum_{p \le x}\lfloor \log x / \log p\rfloor \log p = \psi(x)$となり、実際に$2520 = 2^3 \cdot 3^2 \cdot 5 \cdot 7 = \operatorname{lcm}(1, 2, \dots, 10)$と一致します。
:::

<a id="lem-1-2"></a>
> **補題 1.2（$\psi(x)$と$\vartheta(x)$の差の評価）**
> すべての実数$x \ge 1$に対して次が成り立つ：
>
> 1. $\displaystyle \psi(x) = \sum_{1 \le k \le \frac{\log x}{\log 2}} \vartheta(x^{1/k}) = \sum_{p \le x} \left\lfloor \frac{\log x}{\log p}\right\rfloor \log p \le \pi(x)\log x$.
> 2. $\displaystyle 0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x$.

**証明.** 1. $p^k \le x$は$k\log p \le \log x$すなわち$p \le x^{1/k}$と同値であり、$p \ge 2$より$k > \frac{\log x}{\log 2}$ならば$p^k \ge 2^k > x$となる。したがって、和を指数$k$で切れば

$$
\psi(x) = \sum_{1 \le k \le \frac{\log x}{\log 2}} \sum_{p \le x^{1/k}} \log p = \sum_{1 \le k \le \frac{\log x}{\log 2}} \vartheta(x^{1/k})
$$

であり、逆に素数$p \le x$ごとに可能な$k$の個数を数えれば$1 \le k \le \left\lfloor \frac{\log x}{\log p}\right\rfloor$となるため

$$
\psi(x) = \sum_{p \le x} \left\lfloor \frac{\log x}{\log p}\right\rfloor \log p \le \sum_{p \le x} \frac{\log x}{\log p}\log p = \pi(x)\log x
$$

が得られる。

2. (1)の第2表示から$\vartheta(x) = \sum_{p \le x}\log p$を引くと、

$$
\psi(x) - \vartheta(x) = \sum_{p \le x} \left(\left\lfloor \frac{\log x}{\log p}\right\rfloor - 1\right)\log p \ge 0.
$$

ここで和の対象のうち$\sqrt{x} < p \le x$を満たす素数では$1 \le \frac{\log x}{\log p} < 2$となるため$\left\lfloor \frac{\log x}{\log p}\right\rfloor - 1 = 0$であり、和に残るのは$p \le \sqrt{x}$の素数のみである。各$p \le \sqrt{x}$に対して$\left\lfloor \frac{\log x}{\log p}\right\rfloor - 1 < \frac{\log x}{\log p}$を用いると、

$$
\psi(x) - \vartheta(x) \le \sum_{p \le \sqrt{x}} \left(\frac{\log x}{\log p}\right)\log p = \pi(\sqrt{x})\log x \le \sqrt{x}\log x
$$

を得る（$x \ge 1$に対し$\pi(\sqrt{x}) \le \sqrt{x}$）。$\blacksquare$

$\pi(x)$と$\vartheta(x)$の間はアーベルの部分和分でいつでも往来できるため、素数定理の主張も$\pi(x)$、$\vartheta(x)$、$\psi(x)$のどれで書いても完全に同値になる。

<a id="prop-1-3"></a>
> **命題 1.3（$\pi(x)$と$\vartheta(x)$の相互変換および素数定理の同値表現）**
> 1. すべての実数$x \ge 2$に対して、次の2つの積分公式が成り立つ：
>
>    $$
>    \vartheta(x) = \pi(x)\log x - \int_2^x \frac{\pi(t)}{t}\,dt, \qquad \pi(x) = \frac{\vartheta(x)}{\log x} + \int_2^x \frac{\vartheta(t)}{t(\log t)^2}\,dt.
>    $$
>
> 2. $x \to \infty$のとき、次の3つの条件は互いに同値である：
>
>    $$
>    \pi(x) \sim \frac{x}{\log x} \iff \vartheta(x) \sim x \iff \psi(x) \sim x.
>    $$

**証明.** 1. $n \in \mathcal{P}$のとき$a_n = 1$、それ以外で$a_n = 0$とおけば$A(t) = \pi(t)$（$t < 2$で$0$）である。$m_0 = 2$とし$f(t) = \log t \in C^1([2, x])$に<!--ref:prime-map#thm-1-3|定理 {n}.3-->[定理 1.3](#thm-1-3)<!--/ref--> (2)を適用すると、

$$
\vartheta(x) = \sum_{2 \le n \le x} a_n \log n = \pi(x)\log x - \int_2^x \frac{\pi(t)}{t}\,dt.
$$

同様に、$n \in \mathcal{P}$のとき$b_n = \log n$、それ以外で$b_n = 0$とおけば$B(t) = \vartheta(t)$（$t < 2$で$0$）である。関数$g(t) = \frac{1}{\log t}$は$[2, x]$上で$C^1$級であり$g'(t) = -\frac{1}{t(\log t)^2}$となるから、<!--ref:prime-map#thm-1-3|定理 {n}.3-->[定理 1.3](#thm-1-3)<!--/ref--> (2)より

$$
\pi(x) = \sum_{2 \le n \le x} b_n \frac{1}{\log n} = \frac{\vartheta(x)}{\log x} + \int_2^x \frac{\vartheta(t)}{t(\log t)^2}\,dt
$$

を得る。

2. まず$\vartheta(x) \sim x \iff \psi(x) \sim x$は、<!--ref:prime-map#lem-1-2|補題 {n}.2-->[補題 1.2](#lem-1-2)<!--/ref--> (2)により$0 \le \frac{\psi(x) - \vartheta(x)}{x} \le \frac{\log x}{\sqrt{x}} \to 0\ (x \to \infty)$となることから直ちに従う。

次に$\vartheta(x) \sim x \implies \pi(x) \sim \frac{x}{\log x}$を示す。$\vartheta(x) \sim x$ならば$\vartheta(t)/t$は$[2, \infty)$上で有界であるから、ある定数$C > 0$が存在してすべての$t \ge 2$で$\vartheta(t) \le Ct$が成り立つ。$x > 4$とし、積分を$[2, \sqrt{x}]$と$[\sqrt{x}, x]$に分けて評価すると、

$$
\int_2^x \frac{\vartheta(t)}{t(\log t)^2}\,dt \le \int_2^{\sqrt{x}} \frac{C}{(\log 2)^2}\,dt + \int_{\sqrt{x}}^x \frac{C}{(\log\sqrt{x})^2}\,dt \le \frac{C\sqrt{x}}{(\log 2)^2} + \frac{4Cx}{(\log x)^2}.
$$

(1)の第2式の両辺に$\frac{\log x}{x}$を掛けると、

$$
\frac{\pi(x)}{x/\log x} = \frac{\vartheta(x)}{x} + \frac{\log x}{x}\int_2^x \frac{\vartheta(t)}{t(\log t)^2}\,dt
$$

となり、第2項は$0 \le \frac{\log x}{x}\int_2^x \frac{\vartheta(t)}{t(\log t)^2}\,dt \le \frac{C\log x}{(\log 2)^2\sqrt{x}} + \frac{4C}{\log x} \to 0\ (x \to \infty)$と挟まれるため$0$に収束する。よって$\lim_{x\to\infty}\frac{\pi(x)}{x/\log x} = \lim_{x\to\infty}\frac{\vartheta(x)}{x} = 1$を得る。

逆に$\pi(x) \sim \frac{x}{\log x} \implies \vartheta(x) \sim x$を示す。仮定より定数$C' > 0$が存在してすべての$t \ge 2$で$\pi(t) \le C'\frac{t}{\log t}$が成り立つ。$x > 4$で積分を同様に2分割すると、

$$
\int_2^x \frac{\pi(t)}{t}\,dt \le \int_2^{\sqrt{x}} \frac{C'}{\log 2}\,dt + \int_{\sqrt{x}}^x \frac{C'}{\log\sqrt{x}}\,dt \le \frac{C'\sqrt{x}}{\log 2} + \frac{2C'x}{\log x}.
$$

したがって(1)の第1式を$x$で割ると$\frac{\vartheta(x)}{x} = \frac{\pi(x)}{x/\log x} - \frac{1}{x}\int_2^x \frac{\pi(t)}{t}\,dt$となり、誤差の積分項は$0 \le \frac{1}{x}\int_2^x \frac{\pi(t)}{t}\,dt \le \frac{C'}{(\log 2)\sqrt{x}} + \frac{2C'}{\log x} \to 0\ (x \to \infty)$と挟まれるため$0$に収束する。ゆえに$\lim_{x\to\infty}\frac{\vartheta(x)}{x} = 1$が成り立つ。$\blacksquare$

では、これらチェビシェフの階段関数$\vartheta(x), \psi(x)$を使って、実際に素数の分布をどれほど精密に捕まえられるだろうか。チェビシェフが突破口にしたのは、実は素数表ではなく**階乗$n!$の素因数分解**だった。

<a id="lem-1-3"></a>
> **補題 1.3（ルジャンドルの公式）**
> 任意の自然数$n \in \mathbb{N}$と素数$p \in \mathcal{P}$に対して、$n!$に含まれる素数$p$の指数は
>
> $$
> \nu_p(n!) = \sum_{k=1}^\infty \left\lfloor \frac{n}{p^k}\right\rfloor
> $$
>
> で与えられる（$p^k > n$の項は$0$なので有限和である）。これを**ルジャンドルの公式**（Legendre's formula）という。したがって対数をとれば
>
> $$
> \log(n!) = \sum_{d=1}^n \Lambda(d)\left\lfloor \frac{n}{d}\right\rfloor
> $$
>
> が成り立つ。

**証明.** <!--ref:prime-map#thm-1-1|定理 {n}.1-->[定理 1.1](#thm-1-1)<!--/ref-->より$\nu_p(n!) = \sum_{j=1}^n \nu_p(j)$である。各$j \in \{1, \dots, n\}$について、$\nu_p(j)$は$p^k \mid j$を満たす正の整数$k \in \mathbb{N}$の個数に等しい。和の順序を入れ替えると、

$$
\nu_p(n!) = \sum_{j=1}^n \sum_{\substack{k \ge 1 \\ p^k \mid j}} 1 = \sum_{k=1}^\infty \#\bigl\{1 \le j \le n : p^k \mid j\bigr\} = \sum_{k=1}^\infty \left\lfloor \frac{n}{p^k}\right\rfloor
$$

となる（$1 \le j \le n$の中の$p^k$の倍数は$p^k, 2p^k, \dots, \lfloor n/p^k\rfloor p^k$である）。ゆえに

$$
\log(n!) = \sum_{p \in \mathcal{P}} \nu_p(n!)\log p = \sum_{p \in \mathcal{P}} \sum_{k=1}^\infty \left\lfloor \frac{n}{p^k}\right\rfloor \log p = \sum_{d=1}^n \Lambda(d)\left\lfloor \frac{n}{d}\right\rfloor
$$

が成り立つ。$\blacksquare$

ここで$\binom{2m}{m} = \frac{(2m)!}{(m!)^2}$という**中心二項係数**<!--mn:mn-1-9-->の素因数分解にルジャンドルの公式を適用するだけで、素数定理の真のオーダー$x/\log x$を上下から定数倍で挟み撃ちにするチェビシェフの大定理が驚くほど鮮やかに証明できる。

::: margin mn-1-9 | 発想のポイント | 中心二項係数
$\binom{2m}{m} = \frac{2m(2m-1)\cdots(m+1)}{m!}$の形から分かる通り、$m < p \le 2m$の範囲にある素数$p$は分子には1回だけ現れ、分母の$m!$には一切現れません。

したがって中心二項係数は「区間$(m, 2m]$の素数の積」を丸ごと約数として含み、逆に各素数の指数は常に$\lfloor \log(2m)/\log p\rfloor$以下に抑えられるため、$\psi$の上下界を同時に切り出せます。
:::

<a id="thm-1-4"></a>
> **定理 1.4（チェビシェフの不等式）**
> すべての実数$x \ge 2$に対して、次の明示的な上下界が成り立つ（[`[Che1852]`](../references/bibliography.md#bib-che1852)）：
>
> $$
> \frac{\log 2}{4}x \le \psi(x) \le (4\log 2 + 2)x, \qquad \frac{\log 2}{4}\frac{x}{\log x} \le \pi(x) \le (8\log 2 + 2)\frac{x}{\log x}.
> $$
>
> とくに$\psi(x) \asymp x$および$\pi(x) \asymp \frac{x}{\log x}$である。

**証明.** 任意の正の整数$m \in \mathbb{N}$に対して中心二項係数$\binom{2m}{m}$の大きさを上下から挟もう。二項展開$(1+1)^{2m} = \sum_{k=0}^{2m}\binom{2m}{k}$においてすべての項が正なので$\binom{2m}{m} < 4^m$が成り立つ。一方、

$$
\binom{2m}{m} = \prod_{j=1}^m \frac{m + j}{j} = \prod_{j=1}^m \left(1 + \frac{m}{j}\right) \ge \prod_{j=1}^m 2 = 2^m
$$

であるから、$2^m \le \binom{2m}{m} < 4^m$を得る。

**ステップ1：$\psi(x)$の下界.** <!--ref:prime-map#lem-1-3|補題 {n}.3-->[補題 1.3](#lem-1-3)<!--/ref-->より、各素数$p$について

$$
\nu_p\binom{2m}{m} = \nu_p\bigl((2m)!\bigr) - 2\nu_p(m!) = \sum_{k=1}^\infty \left(\left\lfloor \frac{2m}{p^k}\right\rfloor - 2\left\lfloor \frac{m}{p^k}\right\rfloor\right).
$$

任意の実数$u$を$u = \lfloor u\rfloor + \{u\}$と書くと、$\lfloor 2u\rfloor - 2\lfloor u\rfloor = \lfloor 2\{u\}\rfloor$であり、$0 \le 2\{u\} < 2$ゆえこの差は$0$または$1$しかとらない。さらに$p^k > 2m$の項は$0$であるため、和の非零項の個数は最大でも$\left\lfloor \frac{\log(2m)}{\log p}\right\rfloor$個である。よって$\nu_p\binom{2m}{m} \le \left\lfloor \frac{\log(2m)}{\log p}\right\rfloor$となり、<!--ref:prime-map#lem-1-2|補題 {n}.2-->[補題 1.2](#lem-1-2)<!--/ref--> (1)を合わせれば

$$
m\log 2 \le \log\binom{2m}{m} = \sum_{p \le 2m} \nu_p\binom{2m}{m}\log p \le \sum_{p \le 2m}\left\lfloor \frac{\log(2m)}{\log p}\right\rfloor \log p = \psi(2m)
$$

を得る。任意の実数$x \ge 2$に対し$m := \lfloor x/2 \rfloor \ge 1$とおけば、$2m \le x$かつ$m + 1 > x/2$より$m \ge \frac{m+1}{2} > \frac{x}{4}$であるから、

$$
\psi(x) \ge \psi(2m) \ge m\log 2 > \frac{\log 2}{4}x.
$$

**ステップ2：$\vartheta(x)$と$\psi(x)$の上界.** 今度は$m < p \le 2m$を満たす素数$p$に注目する。このとき$p > m$ゆえ$p \nmid m!$（つまり$\nu_p(m!) = 0$）であり、さらに$m \ge 1$より$p \ge 2$なので$p^2 \ge 2p > 2m$、よって$2m$以下の$p$の倍数は$p$自身ただ1つであり$\nu_p\bigl((2m)!\bigr) = 1$となる。したがってすべての素数$p \in (m, 2m]$について$\nu_p\binom{2m}{m} = 1$が成り立ち、積$\prod_{m < p \le 2m} p$は$\binom{2m}{m}$を割り切る。対数をとれば

$$
\vartheta(2m) - \vartheta(m) = \sum_{m < p \le 2m} \log p \le \log\binom{2m}{m} < (2\log 2)m \qquad (m \in \mathbb{N})
$$

が得られる。これを用いて、すべての自然数$n \in \mathbb{N}$に対して$\vartheta(n) \le (4\log 2)n$が成り立つことを$n$に関する強い帰納法で示そう。

- $n = 1$のとき$\vartheta(1) = 0 < 4\log 2$、$n = 2$のとき$\vartheta(2) = \log 2 < 8\log 2$で成り立つ。
- $n \ge 3$が偶数$n = 2m\ (m \ge 2)$のとき、帰納法の仮定を$m$に適用して

  $$
  \vartheta(2m) = \vartheta(m) + \bigl(\vartheta(2m) - \vartheta(m)\bigr) \le (4\log 2)m + (2\log 2)m = (6\log 2)m < (4\log 2)(2m).
  $$

- $n \ge 3$が奇数$n = 2m + 1\ (m \ge 1)$のとき、$m + 1 < 2m + 1$に帰納法の仮定を適用し、上の評価を$m + 1$に使えば、$6(m+1) = 6m + 6 \le 8m + 4 = 4(2m+1)$（$m \ge 1$より成立）であるから、

  $$
  \vartheta(2m + 1) \le \vartheta(2m + 2) \le (4\log 2)(m+1) + (2\log 2)(m+1) = (6\log 2)(m+1) \le (4\log 2)(2m + 1).
  $$

これで任意の$x \ge 2$に対し$\vartheta(x) = \vartheta(\lfloor x \rfloor) \le (4\log 2)\lfloor x \rfloor \le (4\log 2)x$が示された。

次に$\psi(x)$へ移るため、$u \ge 1$上で$h(u) := u - \log u$の単調性を調べる。$h'(u) = 1 - \frac{1}{u} \ge 0$より$h(u) \ge h(1) = 1 > 0$、すなわち$\log u < u$である。$u = \sqrt{x}$に適用すれば$\log x = 2\log\sqrt{x} < 2\sqrt{x}$、よって$\sqrt{x}\log x < 2x$が成り立つ。したがって<!--ref:prime-map#lem-1-2|補題 {n}.2-->[補題 1.2](#lem-1-2)<!--/ref--> (2)より

$$
\psi(x) \le \vartheta(x) + \sqrt{x}\log x \le (4\log 2 + 2)x \qquad (x \ge 2).
$$

**ステップ3：$\pi(x)$の上下界.** 任意の$x \ge 2$に対し、<!--ref:prime-map#lem-1-2|補題 {n}.2-->[補題 1.2](#lem-1-2)<!--/ref--> (1)とステップ1より

$$
\pi(x) \ge \frac{\psi(x)}{\log x} \ge \frac{\log 2}{4}\frac{x}{\log x}.
$$

一方、$\sqrt{x} < p \le x$を満たす素数$p$は$\log p > \log\sqrt{x} = \frac{1}{2}\log x$を満たすから、

$$
\vartheta(x) \ge \sum_{\sqrt{x} < p \le x} \log p \ge \frac{\log x}{2}\bigl(\pi(x) - \pi(\sqrt{x})\bigr).
$$

これを$\pi(x)$について解き、ステップ2の$\vartheta(x) \le (4\log 2)x$と先ほどの$\sqrt{x} < \frac{2x}{\log x}$を用いると、

$$
\pi(x) \le \frac{2\vartheta(x)}{\log x} + \pi(\sqrt{x}) \le (8\log 2)\frac{x}{\log x} + \sqrt{x} \le (8\log 2 + 2)\frac{x}{\log x}
$$

が得られる。$\blacksquare$

なお、<!--ref:prime-map#thm-1-4|定理 {n}.4-->[定理 1.4](#thm-1-4)<!--/ref-->の定数は$\frac{\log 2}{4} \approx 0.173$から$4\log 2 + 2 \approx 4.773$まで開きがあるが、さらに進んだ初等評価により$\psi(x)$の定数を$1$の前後にまで近づけることができる（詳しくは章末余白コラムおよび<!--ex:prime-map#exr-1-2|問題 {n}.2-->[問題 1.2](../exercises/ex01.md#exr-1-2)<!--/ex-->を参照）。

チェビシェフの上下界と部分和分を組み合わせると、1874年に**フランツ・メルテンス**（Franz Mertens）が証明した驚異的な初等評価（[`[Mer1874]`](../references/bibliography.md#bib-mer1874)）が得られる。ここではなんと、比例定数さえ曖昧な$\psi(x) \asymp x$から出発したにもかかわらず、$\sum_{p \le x} \frac{\log p}{p}$の主要項の係数だけは**厳密に$1$**に決定され、さらに素数の逆数和$\sum_{p \le x} \frac{1}{p}$の漸近展開が$\log\log x$まで確定するのである。

<a id="thm-1-5"></a>
> **定理 1.5（メルテンスの初等評価と素数逆数和の発散）**
> すべての実数$x \ge 2$に対して、次が成り立つ（[`[Mer1874]`](../references/bibliography.md#bib-mer1874)）：
>
> 1. $\displaystyle \sum_{p \le x} \frac{\log p}{p} = \log x + O(1)$.
> 2. **メルテンス定数**（Mertens constant）と呼ばれる定数$B_{\mathrm{M}} \in \mathbb{R}$が存在して、
>
>    $$
>    \sum_{p \le x} \frac{1}{p} = \log\log x + B_{\mathrm{M}} + O\left(\frac{1}{\log x}\right)
>    $$
>
>    が成り立つ。特に、素数の逆数和は発散する（$\sum_{p \in \mathcal{P}} \frac{1}{p} = \infty$）<!--mn:mn-1-10-->。
>
>    ::: margin mn-1-10 | 後の章への伏線 | 素数の逆数和は発散する
>    たとえば平方数の逆数和$\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$は収束しますが、素数の逆数和は$\log\log x$という極めて遅い速度ながらも無限大へ発散します。
>
>    これは素数が平方数よりずっと密に分布している証拠であり、<!--ch:zeta-euler-->[第2章](./ch02-zeta-and-euler-product.md)<!--/ch-->ではオイラー積を通じてこの発散を$\zeta(s)$の極$s = 1$と直接結びつけます。
>    :::

**証明.** 1. $N := \lfloor x \rfloor \ge 2$とおく。<!--ref:prime-map#lem-1-3|補題 {n}.3-->[補題 1.3](#lem-1-3)<!--/ref-->において$\lfloor N/d\rfloor = \frac{N}{d} - \{N/d\}$を用いると、

$$
\log(N!) = \sum_{d=1}^N \Lambda(d)\left(\frac{N}{d} - \left\{\frac{N}{d}\right\}\right) = N\sum_{d=1}^N \frac{\Lambda(d)}{d} - \sum_{d=1}^N \Lambda(d)\left\{\frac{N}{d}\right\}.
$$

$0 \le \{N/d\} < 1$と<!--ref:prime-map#thm-1-4|定理 {n}.4-->[定理 1.4](#thm-1-4)<!--/ref-->の$\psi(N) = O(N)$より、第2項は$0 \le \sum_{d=1}^N \Lambda(d)\{N/d\} \le \psi(N) = O(N)$である。一方、<!--ref:prime-map#prop-1-2|命題 {n}.2-->[命題 1.2](#prop-1-2)<!--/ref-->より$\log(N!) = N\log N - N + O(\log N) = N\log N + O(N)$であるから、両辺を$N$で割ると

$$
\sum_{d=1}^N \frac{\Lambda(d)}{d} = \log N + O(1) = \log x + O(1)
$$

を得る（$0 \le \log x - \log N = \log\frac{x}{\lfloor x \rfloor} \le \log\frac{3}{2}$）。

ここで素数の項（$d = p$）と素数冪の項（$d = p^k,\ k \ge 2$）の差を評価する：

$$
0 \le \sum_{d \le x} \frac{\Lambda(d)}{d} - \sum_{p \le x} \frac{\log p}{p} = \sum_{p \le \sqrt{x}} \sum_{2 \le k \le \frac{\log x}{\log p}} \frac{\log p}{p^k} \le \sum_{p \in \mathcal{P}} \sum_{k=2}^\infty \frac{\log p}{p^k} = \sum_{p \in \mathcal{P}} \frac{\log p}{p(p - 1)}.
$$

$n \ge 4$のとき、<!--ref:prime-map#thm-1-4|定理 {n}.4-->[定理 1.4](#thm-1-4)<!--/ref-->の証明で示した不等式$\log u < u$を$u = n^{1/4}$に適用すると$\log n = 4\log(n^{1/4}) < 4n^{1/4}$であり、また$n - 1 \ge \frac{n}{2}$であるから$\frac{\log n}{n(n-1)} < \frac{8}{n^{7/4}}$となる。積分比較$\sum_{n=4}^\infty n^{-7/4} \le \int_3^\infty t^{-7/4}\,dt < \infty$より無限和$\sum_{p \in \mathcal{P}} \frac{\log p}{p(p-1)}$は収束し、$x$に依存しない定数$O(1)$に収まる。したがって$\sum_{p \le x} \frac{\log p}{p} = \log x + O(1)$である。

2. 関数$S(t) := \sum_{p \le t} \frac{\log p}{p}$とおき、残余項を$R_1(t) := S(t) - \log t$と定める。(1)よりある絶対定数$M > 0$が存在して、すべての$t \ge 2$で$\lvert R_1(t)\rvert \le M$が成り立つ。$n \in \mathcal{P}$のとき$a_n = \frac{\log n}{n}$、それ以外で$a_n = 0$とし、$f(t) = \frac{1}{\log t} \in C^1([2, x])$（$f'(t) = -\frac{1}{t(\log t)^2}$）に対して<!--ref:prime-map#thm-1-3|定理 {n}.3-->[定理 1.3](#thm-1-3)<!--/ref--> (2)（$m_0 = 2$）を適用すると、

$$
\begin{aligned}
\sum_{p \le x} \frac{1}{p}
&= \frac{S(x)}{\log x} + \int_2^x \frac{S(t)}{t(\log t)^2}\,dt \\
&= \frac{\log x + R_1(x)}{\log x} + \int_2^x \frac{\log t + R_1(t)}{t(\log t)^2}\,dt \\
&= 1 + \frac{R_1(x)}{\log x} + \int_2^x \frac{dt}{t\log t} + \int_2^x \frac{R_1(t)}{t(\log t)^2}\,dt.
\end{aligned}
$$

第3項は$\int_2^x \frac{dt}{t\log t} = \bigl[\log\log t\bigr]_2^x = \log\log x - \log\log 2$である。また第4項の被積分関数については、すべての$t \ge 2$で$\left\lvert \frac{R_1(t)}{t(\log t)^2}\right\rvert \le \frac{M}{t(\log t)^2}$が成り立ち、任意の$X > 2$に対して

$$
\int_2^X \frac{M}{t(\log t)^2}\,dt = M\left[-\frac{1}{\log t}\right]_2^X = M\left(\frac{1}{\log 2} - \frac{1}{\log X}\right) \le \frac{M}{\log 2}
$$

と単調有界であるため、広義積分$I_\infty := \int_2^\infty \frac{R_1(t)}{t(\log t)^2}\,dt$は絶対収束する。そこで定数

$$
B_{\mathrm{M}} := 1 - \log\log 2 + \int_2^\infty \frac{R_1(t)}{t(\log t)^2}\,dt
$$

とおけば、

$$
\sum_{p \le x} \frac{1}{p} - \bigl(\log\log x + B_{\mathrm{M}}\bigr) = \frac{R_1(x)}{\log x} - \int_x^\infty \frac{R_1(t)}{t(\log t)^2}\,dt
$$

となる。右辺の絶対値は

$$
\left\lvert \frac{R_1(x)}{\log x} - \int_x^\infty \frac{R_1(t)}{t(\log t)^2}\,dt\right\rvert \le \frac{M}{\log x} + M\int_x^\infty \frac{dt}{t(\log t)^2} = \frac{M}{\log x} + \frac{M}{\log x} = \frac{2M}{\log x}
$$

で抑えられるため、$\sum_{p \le x} \frac{1}{p} = \log\log x + B_{\mathrm{M}} + O\left(\frac{1}{\log x}\right)$が証明された。$x \to \infty$で$\log\log x \to +\infty$であるから、素数の逆数和は無限大に発散する。$\blacksquare$

---

<a id="sec-1-4"></a>
## §1.4 「平均」の先の「誤差」という問い——$\operatorname{Li}(x)$からリーマン予想へ

::: prereq
### 定義 0.2（オフセット付き対数積分$\operatorname{Li}(x)$） | <!--ref:preface#def-0-2|{label} §{n}.2 定義 {n}.2-->[序文 §0.2 定義 0.2](./ch00-preface.md#def-0-2)<!--/ref-->
$\operatorname{Li}(x) := \int_2^x \frac{dt}{\log t}\ (x \ge 2)$。

### 補題 1.2（$\psi(x)$と$\vartheta(x)$の差の評価） | <!--ref:prime-map#lem-1-2|第{n}章 §{n}.3 補題 {n}.2-->[第1章 §1.3 補題 1.2](#lem-1-2)<!--/ref-->
すべての$x \ge 1$に対し$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x$が成り立つ。

### 命題 1.3（$\pi(x)$と$\vartheta(x)$の相互変換と同値表現） | <!--ref:prime-map#prop-1-3|第{n}章 §{n}.3 命題 {n}.3-->[第1章 §1.3 命題 1.3](#prop-1-3)<!--/ref-->
アーベルの部分和分による$\pi(x)$と$\vartheta(x)$の相互積分公式、および$\pi(x)\sim\frac{x}{\log x} \iff \vartheta(x)\sim x \iff \psi(x)\sim x$の同値性。

### 定理 1.4・定理 1.5（チェビシェフの上下界とメルテンスの評価） | <!--ref:prime-map#thm-1-4|第{n}章 §{n}.3 定理 {n}.4-->[第1章 §1.3 定理 1.4](#thm-1-4)<!--/ref-->
すべての$x \ge 2$で$\frac{\log 2}{4}x \le \psi(x) \le (4\log 2 + 2)x$および$\sum_{p \le x}\frac{1}{p} = \log\log x + B_{\mathrm{M}} + O\bigl(\frac{1}{\log x}\bigr)$が成り立つ。
:::

<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->でガウスが見出したオフセット付き対数積分$\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t}$に、もう一度立ち返ろう。<!--ref:prime-map#prop-1-3|命題 {n}.3-->[命題 1.3](#prop-1-3)<!--/ref-->では$\pi(x) \sim \frac{x}{\log x}$が$\psi(x) \sim x$と同値であることを示した。では、より精密に見えた$\operatorname{Li}(x)$は$\frac{x}{\log x}$とどの程度異なるのだろうか。部分積分を2回繰り返すだけで、$\operatorname{Li}(x)$の漸近的な姿がはっきりと浮かび上がる。

<a id="prop-1-4"></a>
> **命題 1.4（オフセット付き対数積分$\operatorname{Li}(x)$の漸近展開）**
> すべての実数$x \ge 2$に対して、
>
> $$
> \operatorname{Li}(x) = \frac{x}{\log x} + \frac{x}{(\log x)^2} + O\left(\frac{x}{(\log x)^3}\right)
> $$
>
> が成り立つ。特に$\operatorname{Li}(x) \sim \frac{x}{\log x}$であり、したがって極限$\pi(x) \sim \operatorname{Li}(x)$は$\pi(x) \sim \frac{x}{\log x}$、$\vartheta(x) \sim x$、$\psi(x) \sim x$のいずれとも完全に同値である。

**証明.** $x \ge 2$とする。<!--ex:preface#exr-0-5|問題 0.5-->[問題 0.5](../exercises/ex00.md#exr-0-5)<!--/ex-->で導出した部分積分$\operatorname{Li}(x) = \frac{x}{\log x} - \frac{2}{\log 2} + \int_2^x \frac{dt}{(\log t)^2}$から出発し、残余積分にもう一度$(t)' = 1$として部分積分を行う：

$$
\begin{aligned}
\int_2^x \frac{dt}{(\log t)^2}
&= \left[\frac{t}{(\log t)^2}\right]_2^x - \int_2^x t\left(-\frac{2}{t(\log t)^3}\right)\,dt \\
&= \frac{x}{(\log x)^2} - \frac{2}{(\log 2)^2} + 2\int_2^x \frac{dt}{(\log t)^3}.
\end{aligned}
$$

したがって

$$
\operatorname{Li}(x) = \frac{x}{\log x} + \frac{x}{(\log x)^2} - \left(\frac{2}{\log 2} + \frac{2}{(\log 2)^2}\right) + 2\int_2^x \frac{dt}{(\log t)^3}
$$

である。ここで$x > 4$に対し積分を$[2, \sqrt{x}]$と$[\sqrt{x}, x]$に分けると、

$$
\int_2^x \frac{dt}{(\log t)^3} \le \int_2^{\sqrt{x}} \frac{dt}{(\log 2)^3} + \int_{\sqrt{x}}^x \frac{dt}{(\log\sqrt{x})^3} \le \frac{\sqrt{x}}{(\log 2)^3} + \frac{8x}{(\log x)^3}.
$$

先ほど確認した$\log u < u$を$u = x^{1/6}$に適用すると$\log x = 6\log(x^{1/6}) < 6x^{1/6}$すなわち$(\log x)^3 < 216\sqrt{x}$であるから、$\sqrt{x} < \frac{216 x}{(\log x)^3}$となる。さらに$2 \le x \le 4$では両辺の項がすべて有界なので、定数項も含めて誤差は$O\left(\frac{x}{(\log x)^3}\right)$に収まる。両辺を$\frac{x}{\log x}$で割れば$\frac{\operatorname{Li}(x)}{x/\log x} = 1 + \frac{1}{\log x} + O\left(\frac{1}{(\log x)^2}\right) \to 1\ (x \to \infty)$を得る。$\blacksquare$

なお、同じ部分積分を$N$回繰り返せば一般の漸近展開$\operatorname{Li}(x) = \frac{x}{\log x}\sum_{k=0}^{N-1}\frac{k!}{(\log x)^k} + O_N\left(\frac{x}{(\log x)^{N+1}}\right)$が得られ、<!--ref:preface#col-00-01|序文の章末余白コラム-->[序文の章末余白コラム](./ch00-preface.md#col-00-01)<!--/ref-->で触れたルジャンドルの定数の謎も明快に解ける（<!--ex:prime-map#exr-1-4|問題 {n}.4-->[問題 1.4](../exercises/ex01.md#exr-1-4)<!--/ex-->）。

<a id="fig-01-01"></a>
::: figure fig-01-01 対話型図解 1.2：$\pi(x)$、$x/\log x$、$\operatorname{Li}(x)$の精度レースとチェビシェフ帯（未実装）
対数スケールの$x$に対して$\frac{\pi(x)}{x/\log x}$と$\frac{\operatorname{Li}(x)}{x/\log x}$の推移を表示し、チェビシェフの定数バンド$[c_1, c_2]$の内側で真の値が$1$へ近づく様子と$\operatorname{Li}(x)$の圧倒的な近さを比較する図解（未実装）。
:::

さて、ここで立ち止まって<!--chtext:prime-map-->第1章<!--/chtext-->の到達点と限界を見つめ直そう。

1. **到達できたこと**

   初等的な数論と微積分の部分和分だけで、$\psi(x)$は確かに$x$に比例する大きさ（$c_1 x \le \psi(x) \le c_2 x$）を持ち、$\sum_{p\le x}1/p$の主要項が$\log\log x$になることまで厳密に証明できた。
2. **まだ届かない壁（素数定理）**

   しかし、$c_1$と$c_2$の間を埋めて**$\lim_{x\to\infty}\frac{\psi(x)}{x} = 1$（素数定理）**を言い切ることは、このままの初等的評価の延長では極めて難しい。実際、この比が$1$であることを人類が最初に証明した1896年の定理（[`[Had1896]`](../references/bibliography.md#bib-had1896)・[`[dlVP1896]`](../references/bibliography.md#bib-dlvp1896)、本書<!--ch:pnt-->[第11章](../outline.md#ch-pnt)<!--/ch-->）は、$s$を複素数に広げてリーマンゼータ関数$\zeta(s)$が$s = 1$に極を持つ一方で、すべての実数$t \ne 0$に対して$\zeta(1+it) \ne 0$であることを示すことで初めて達成された。
3. **さらにその先の真の問い（誤差の大きさ）**

   だが、素数定理$\psi(x) \sim x$さえも、まだ「平均の地図」が完成したにすぎない。私たちが本当に知りたいのは、その平均からの**誤差**

   $$
   E_\psi(x) := \psi(x) - x, \qquad E_\pi(x) := \pi(x) - \operatorname{Li}(x)
   $$

   の成長の限界である。<!--ch:preface-->[序文](./ch00-preface.md)<!--/ch-->で眺めた表では、$E_\pi(x)$はおおよそ$\sqrt{x}$程度に抑え込まれていた。これが偶然の狭い範囲の錯覚ではなく、すべての$x \ge 2$に対して対数因子を込めて$E_\pi(x) = O(\sqrt{x}\log x)$や$E_\psi(x) = O(\sqrt{x}(\log x)^2)$、あるいは両者とも任意の$\varepsilon > 0$に対し$O_\varepsilon(x^{1/2 + \varepsilon})$<!--mn:mn-1-11-->に収まっているのか——後の章で同値性を証明する通り、この平方根スケールの誤差評価こそが**リーマン予想**（RH）の核心なのである。

   ::: margin mn-1-11 | 記号の補足 | 任意の$\varepsilon > 0$に対し$O_\varepsilon(x^{1/2 + \varepsilon})$
   任意の$\varepsilon > 0$と$k > 0$について$\lim_{x\to\infty} (\log x)^k / x^\varepsilon = 0$であるため、$\log x$や$(\log x)^2$といった対数因子は$O_\varepsilon(x^\varepsilon)$に吸収されます。

   後半の平滑化された素数和の評価（<!--ch:smoothed-reduction-->[第14章](../outline.md#ch-smoothed-reduction)<!--/ch-->・<!--ch:main-inequality-->[第19章](../outline.md#ch-main-inequality)<!--/ch-->）では、非負性や滑らかさなど適切な条件を満たす重み関数に対し、この種の「任意の$\varepsilon > 0$に対する$x^{1/2+\varepsilon}$評価」がリーマン予想と同値になることを証明して活用します。
   :::

::: tip ここを覚えておこう（後の章への伏線）：なぜ$\pi(x)$ではなく$\psi(x)$が主戦場になるのか
本書ではこれ以降、$\pi(x)$よりもチェビシェフの階段関数$\psi(x) = \sum_{n\le x}\Lambda(n)$を主な舞台として議論を進めます。その理由は次の3点にあります。

1. **素数冪の誤差は平方根スケールに吸収される**

   <!--ref:prime-map#lem-1-2|補題 {n}.2-->[補題 1.2](#lem-1-2)<!--/ref-->より$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x$ですから、対数因子を含む$O(\sqrt{x}(\log x)^2)$や任意の$\varepsilon > 0$に対する$O_\varepsilon(x^{1/2+\varepsilon})$の誤差評価（後の章でリーマン予想との同値性を示す対象）において、素数冪の混入によるズレはその誤差枠に収まります。
2. **$\psi(x)$の誤差評価から$\pi(x)$の誤差評価が直ちに従う**

   <!--ref:prime-map#prop-1-3|命題 {n}.3-->[命題 1.3](#prop-1-3)<!--/ref-->の部分和分を使うだけで、「もし$\psi(x) = x + O(\sqrt{x}(\log x)^2)$ならば$\pi(x) = \operatorname{Li}(x) + O(\sqrt{x}\log x)$になる」ことが機械的に導けます（この翻訳は本書の<!--ex:prime-map#exr-1-5|問題 {n}.5-->[問題 1.5](../exercises/ex01.md#exr-1-5)<!--/ex-->で実際に体験します）。
3. **$\Lambda(n)$がゼータ関数とアルポゲの証明へ直結する**

   <!--ch:zeta-euler-->[第2章](./ch02-zeta-and-euler-product.md)<!--/ch-->で$\Lambda(n)$のディリクレ級数$\sum_{n=1}^\infty \Lambda(n)n^{-s}$は絶対収束域$\operatorname{Re}(s) > 1$において$-\zeta'(s)/\zeta(s)$に等しくなり、<!--ch:explicit-formula-->[第9章](../outline.md#ch-explicit-formula)<!--/ch-->の明示公式は$\psi_0(x)$を主項$x$と零点の波に分解します。さらに後半（<!--ch:mellin,smoothed-reduction,main-inequality-->[第8章](../outline.md#ch-mellin)・[第14章](../outline.md#ch-smoothed-reduction)・[第19章](../outline.md#ch-main-inequality)<!--/ch-->）で登場するアルポゲの証明が最終的に評価する対象も、この$\Lambda(n)$に滑らかな窓関数を掛けた「平滑化素数冪和」$\sum_{n=1}^\infty \Lambda(n)w(n/X)$です。
:::

「平均$\psi(x) \sim x$の係数$1$を確定すること」そして「誤差$\psi(x) - x$の振動を支配する正体を暴くこと」——そのためには、いま手に入れた$\Lambda(n)$と$\psi(x)$を関数の世界へ運び込む必要がある。<!--ch:zeta-euler-->[第2章](./ch02-zeta-and-euler-product.md)<!--/ch-->では、いよいよ**リーマンゼータ関数**$\zeta(s)$と**オイラー積**の扉を開く。

---

<a id="sec-1-5"></a>
## §1.5 演習問題

本章で導入したメビウス反転公式、アーベルの部分和分、ルジャンドルの公式、チェビシェフの上下界、および誤差評価の翻訳を自分の手で定着させるため、5つの演習問題（<!--ex:prime-map#exr-1-1|問題 {n}.1-->[問題 1.1](../exercises/ex01.md#exr-1-1)<!--/ex-->〜<!--ex:prime-map#exr-1-5|問題 {n}.5-->[問題 1.5](../exercises/ex01.md#exr-1-5)<!--/ex-->）を用意した。特に<!--ex:prime-map#exr-1-3|問題 {n}.3-->[問題 1.3](../exercises/ex01.md#exr-1-3)<!--/ex-->（オイラー・マスケローニ定数$\gamma_{\mathrm{E}}$）と<!--ex:prime-map#exr-1-5|問題 {n}.5-->[問題 1.5](../exercises/ex01.md#exr-1-5)<!--/ex-->（$\psi(x)$から$\pi(x)$への誤差翻訳）は、今後の章でそのまま何度も登場する基礎体力になる。

---

<a id="col-01-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――チェビシェフはなぜ$n!$と$\log p$に目をつけたのか（1848–1852年）
#### 1. 「ベルトランの仮説」とガウス・ルジャンドルの予想の壁

1845年、フランスの数学者**ジョゼフ・ベルトラン**（Joseph Bertrand）は、任意の整数$n > 3$に対して$n$と$2n - 2$の間に少なくとも$1$つの素数が存在するという予想（現代ではしばしば「任意の整数$n \ge 2$に対して$n < p < 2n$を満たす素数$p$が存在する」という形で述べられる）を数表の観察から提唱した。この主張は**ベルトランの仮説**（Bertrand's postulate）と呼ばれる。一方、ガウスやルジャンドルが素数の総数に対して$\operatorname{Li}(x)$や$\frac{x}{\log x - 1.08366}$という近似式を提案してからも、なぜ素数がそのような密度で現れるのかを証明した者は誰一人いなかった。

#### 2. 第1論文の成果——実数$s \to 1+$の極限と「比例定数$1$」（1848年）

サンクトペテルブルクのチェビシェフは、1848年提出の論文（1851年刊・1852年仏語再録 [`[Che1850]`](../references/bibliography.md#bib-che1850)）において、実数$s > 1$に対する級数$\sum_{n=1}^\infty n^{-s}$の$s \to 1+$での振る舞いを調べ、もし比$\frac{\pi(x)}{x/\log x}$が極限を持つならばその極限値は$1$以外にないこと、またこれとは別に極限$\lim_{x\to\infty}\bigl(\log x - \frac{x}{\pi(x)}\bigr)$が存在するならばルジャンドルの補正項にあたるその極限値も$1$以外にないことを証明した。この論文では既に、実軸上のゼータ級数と素数分布の結びつきが解析的道具として用いられている（本書<!--ch:zeta-euler-->[第2章](./ch02-zeta-and-euler-product.md)<!--/ch-->でその仕組みを直接見る）。

#### 3. 第2論文の手法——$n!$の対数分解から$\vartheta(x)$と$\psi(x)$へ（1850年）

しかしこの第1論文の結果だけでは、$\frac{\pi(x)}{x/\log x}$がそもそも極限を持つかどうかも、一定の幅に収まるかどうかも決まらない。1850年提出の第2論文（[`[Che1852]`](../references/bibliography.md#bib-che1852)）で、チェビシェフは別のアプローチとして$n!$の素因数分解を用いた。

階乗の対数$T(x) := \log(\lfloor x \rfloor !)$は、微積分側からは$x\log x - x$のように滑らかに増えることが分かっている。一方、素因数側から見るとルジャンドルの公式（<!--ref:prime-map#lem-1-3|補題 {n}.3-->[補題 1.3](#lem-1-3)<!--/ref-->）によって$T(x) = \sum_{m=1}^{\lfloor x \rfloor} \psi(x/m)$と表せる。つまり、**「$\psi(x)$を$1$倍、$1/2$倍、$1/3$倍、……と縮小して重ね合わせた和が$x\log x - x$に極めて近い」**のである。

本編で用いた中心二項係数の対数$\log\binom{2m}{m} = T(2m) - 2T(m)$は、この重ね合わせから$\psi$の上下界を切り出す最も単純な差分$T(x) - 2T(x/2)$にあたる。チェビシェフは第2論文において、$30$の約数を利用したより精密な線形結合

$$
T(x) - T\left(\frac{x}{2}\right) - T\left(\frac{x}{3}\right) - T\left(\frac{x}{5}\right) + T\left(\frac{x}{30}\right)
$$

を用いた。この線形結合によって、チェビシェフは$0.92129\dots \le \liminf_{x\to\infty}\frac{\psi(x)}{x} \le \limsup_{x\to\infty}\frac{\psi(x)}{x} \le 1.10555\dots$という極めて狭い上下極限の評価を示し、同時にベルトランの仮説（原形の$n > 3$に対する$(n, 2n - 2)$内の素数存在、ひいては現代の表現でいう任意の$n \ge 2$に対する$(n, 2n)$内の素数存在）を完全に証明したのである。

今回得られた上下界だけからは、極限が$1$であると結論づけることはできない。1859年、リーマンは$s$を**複素平面**へ解き放ち（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）、ゼータ関数の零点を通じて素数の分布を読み解く道を開いた。
:::
