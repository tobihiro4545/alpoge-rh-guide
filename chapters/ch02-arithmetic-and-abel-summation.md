# 第<!--chnum:arithmetic-abel-->2<!--/chnum-->章 素因数分解から数論的関数と部分和分へ——離散の階段を積分で扱う

<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->で私たちは、素数の個数$\pi(x)$が大きなスケールでは対数積分$\operatorname{Li}(x)$へ驚くほど滑らかに寄り添うことを観察し、最後に数え飛ばされた合成数$12$の前で立ち止まった。$\pi(x)$は素数だけに重み$1$を置いて合成数を数え飛ばすため、自然数の掛け算の構造に直接乗らず、階段の跳びもそのままでは微積分で扱いにくい。そこで$12$を掛け算で分解してみると、$12 = 2 \times 6$から始めても$12 = 3 \times 4$から始めても、最後まで割っていけば同じ$2 \times 2 \times 3$になる。これに対数をとって和の式に訳せば、$\log 12 = 2\log 2 + \log 3$となる。なぜ途中の割り方をどう選んでも同じ素数の積に行き着くのか。そして素数を$1$個ずつ数える$\pi(x)$とは違い、ここで素数$2$を$\log 2$の重みで$2$回数えていることには、どんな意味があるのだろうか。

本章ではまず**算術の基本定理**を証明し、$2$以上の自然数が順序を除いてただ一通りに素数の積で表せることを確かめる。そのうえで、積の対数から素因数の重みを取り出す**フォン・マンゴルト関数**や逆算を担う**メビウス関数**、それらを結ぶ**ディリクレ畳み込み**を導入し、後半では離散的な階段の和を微積分の積分で扱う**アーベルの部分和分**を証明する。これらが揃えば、続く<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->で素数を対数の重み付きで数え直し、$\pi(x)$を定数倍で上下から挟む評価や誤差の問いへ踏み出す準備が整う。

---

<a id="sec-2-1"></a>
## §2.1 算術の基本定理——素因数分解はなぜただ一通りなのか

::: prereq
### 定義 1.1（素数・合成数） | <!--ref:preface#def-1-1|{label} §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-preface.md#def-1-1)<!--/ref-->
$2$以上の自然数で、$1$と自分自身以外に正の約数を持たないものを素数といい、素数全体の集合を$\mathcal{P}$と表す。$1$は素数にも合成数にも含めない。

### 補題 1.1（素因数の存在） | <!--ref:preface#lem-1-1|{label} §{n}.1 補題 {n}.1-->[第1章 §1.1 補題 1.1](./ch01-preface.md#lem-1-1)<!--/ref-->
$2$以上のすべての自然数$n \in \mathbb{N}$は、少なくとも$1$つの素数$p \in \mathcal{P}$で割り切れる。
:::

<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->の本編では、$2$以上のすべての自然数に少なくとも$1$つの素因数が存在することまでは証明したが、素数の積として表せること（分解の存在）までは扱わなかった（もっとも、分解の存在自体は<!--ex:preface#exr-1-2|問題 {n}.2-->[問題 1.2](../exercises/ex01.md#exr-1-2)<!--/ex-->の解答ですでに強い帰納法で示している）。さらに「その分解が順番を除いてただ一通りである」という事実（分解の一意性）は、まだ証明していない。

一意性を示す際に何が決定的なのかを、合成数と素数の対比で確かめておこう。合成数$6$は$4 \times 9 = 36$を割り切るが、$6 \nmid 4$かつ$6 \nmid 9$のように素因数が左右へ割れてしまうため「積を割るなら一方を割る」が成り立たない。これに対して素数$3$が$4 \times 9$を割り切るときは必ず一方の因子を割り切る。この素数特有の性質を保証する鍵が、最大公約数を整数の一次結合で表すベズーの等式である。まずは整数論の土台となる算術の基本定理を、最小限の前提（自然数の整列性）から分解の存在も含めて完全に証明しよう。

<a id="def-2-1"></a>
> **定義 2.1（整除・最大公約数・互いに素）**
> 整数$a \in \mathbb{Z}$と自然数$d \in \mathbb{N}$に対し、$a = dk$となる整数$k \in \mathbb{Z}$が存在するとき「$d$は$a$を割り切る」<!--mn:mn-2-1-->といい、$d \mid a$と書く。また、$d$が$a$を割り切らないときは$d \nmid a$と書く。
>
> ::: margin mn-2-1 | 定義の補足 | $d$は$a$を割り切る
> 割られる数$a$は$0$や負の整数でも構いません。たとえば任意の自然数$d \in \mathbb{N}$に対して$0 = d \cdot 0$が成り立つため、すべての自然数は$0$を割り切ります。なお一般の環論では$d \le 0$も含めて$a = dk$により整除を定めますが、素因数分解や約数和$\sum_{d \mid n}$を扱う本章では、割る数を自然数$d \in \mathbb{N}$に限ることで符号や$0$による曖昧さを排しています。
>
> また整数$a, b \in \mathbb{Z}$について$(a, b) \ne (0, 0)$のとき、少なくとも一方は$0$でないため、両方を割り切る自然数$d \in \mathbb{N}$は$1 \le d \le \max(\lvert a\rvert, \lvert b\rvert)$の範囲に有限個しかなく、常に$1$を含むことから最大値$\gcd(a, b)$が一意に定まります。
> :::
>
> 整数$a, b \in \mathbb{Z}$が$(a, b) \ne (0, 0)$を満たすとき、$d \mid a$かつ$d \mid b$を満たす自然数$d \in \mathbb{N}$を$a$と$b$の公約数といい、その最大値を**最大公約数**（greatest common divisor）と呼んで$\gcd(a, b)$と表す。特に$\gcd(a, b) = 1$のとき、$a$と$b$は**互いに素**（coprime）であるという。

<a id="lem-2-1"></a>
> **補題 2.1（ベズーの補題とユークリッドの補題）**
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

<a id="thm-2-1"></a>
> **定理 2.1（算術の基本定理）**
> $2$以上の任意の自然数$n \ge 2$は、素数の冪の積としてかける順序を除きただ1通りに表される。これを**算術の基本定理**（Fundamental Theorem of Arithmetic）、または**素因数分解の一意性**（uniqueness of prime factorization）という。すなわち、各$n \ge 2$に対して、相異なる素数$p_1 < p_2 < \cdots < p_r\ (r \in \mathbb{N})$と正の整数$e_1, e_2, \dots, e_r \in \mathbb{N}$の組がただ1通り存在して
>
> $$
> n = p_1^{e_1} p_2^{e_2} \cdots p_r^{e_r}
> $$
>
> が成り立つ。
>
> また各素数$p \in \mathcal{P}$に対し、$n \ge 2$の素因数分解における$p$の指数（$p$が素因数に現れないときは$0$）を$\nu_p(n)$と書き、$n = 1$に対してはすべての素数$p$について$\nu_p(1) := 0$と定める<!--mn:mn-2-2-->。この$\nu_p(n) \in \mathbb{Z}_{\ge 0}$を$n$の**$p$-進付値**（$p$-adic valuation）という。
>
> ::: margin mn-2-2 | 記号の約束 | $n = 1$に対してはすべての素数$p$について$\nu_p(1) := 0$と定める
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

**証明.** まず$n \ge 2$に対する分解の存在を、$n$に関する強い帰納法<!--mn:mn-2-3-->で示す。$n = 2$はそれ自身が素数である。$n \ge 3$とし、$2$以上$n - 1$以下のすべての自然数が素数の積で表せると仮定する。<!--ref:preface#lem-1-1|補題 {n}.1-->[補題 1.1](./ch01-preface.md#lem-1-1)<!--/ref-->より$n$を割り切る素数$p$が存在する。$n = p$ならばそれ自体が素数であり、$p < n$ならば$2 \le n/p < n$に帰納法の仮定を適用して$n/p$が素数の積で表せるから、$n = p \cdot (n/p)$も素数の積で表せる。

::: margin mn-2-3 | 証明技法 | 強い帰納法
通常の数学的帰納法では「$n-1$の成立」だけから「$n$の成立」を導きますが、**強い帰納法**（累積帰納法）では「$n$より真に小さいすべての自然数での成立」を仮定して「$n$の成立」を示します。

$n/p$が$n-1$よりずっと小さくなる素因数分解の証明ではこの形が自然に使えます（論理的には通常の帰納法と同値です）。
:::

次に$n \ge 2$に対する一意性を強い帰納法で示す。もし

$$
\begin{aligned}
&n = p_1 p_2 \cdots p_k = q_1 q_2 \cdots q_l \\
&\qquad (k, l \ge 1,\ p_1 \le \cdots \le p_k,\ q_1 \le \cdots \le q_l,\ p_i, q_j \in \mathcal{P})
\end{aligned}
$$

と2通りに表せたとする。$p_1$は左辺を割り切るので$p_1 \mid q_1 q_2 \cdots q_l$である。<!--ref:arithmetic-abel#lem-2-1|補題 {n}.1-->[補題 2.1](#lem-2-1)<!--/ref--> (2)より、ある$j$に対して$p_1 \mid q_j$となる。$q_j$は素数で$p_1 \ge 2$なので$p_1 = q_j \ge q_1$が成り立つ。全く同様に$q_1 \mid p_1 \cdots p_k$から$q_1 \ge p_1$を得る。よって$p_1 = q_1$である。

もし$k = 1$であれば$p_1 = q_1 q_2 \cdots q_l$より、$l \ge 2$とすると$q_2 \ge 2$ゆえ右辺は$2q_1$以上となり、$p_1 \ge 2q_1 = 2p_1 > p_1$となって矛盾するから、$l = 1$かつ$p_1 = q_1$で一意に決まる（$l = 1$の場合も同様である）。$k \ge 2$かつ$l \ge 2$のときは、両辺を$p_1$で割れば

$$
2 \le \frac{n}{p_1} = p_2 \cdots p_k = q_2 \cdots q_l < n
$$

となるため、$\frac{n}{p_1}$に帰納法の仮定を適用して$k - 1 = l - 1$（すなわち$k = l$）かつ$p_i = q_i\ (2 \le i \le k)$を得る。同じ素数同士を冪にまとめれば$n = p_1^{e_1}\cdots p_r^{e_r}$の標準分解がただ1通りに定まる。

最後に、$m = 1$または$n = 1$のときは$\nu_p(1) = 0$の定義から$\nu_p(mn) = \nu_p(m) + \nu_p(n)$が成り立ち、$m, n \ge 2$のときは一意性により積$mn$の素因数分解が$m$と$n$の分解を並べ合わせたものになるから、各素数$p$の指数は$\nu_p(mn) = \nu_p(m) + \nu_p(n)$を満たす。$\blacksquare$

ここで視点を変えて、自然数$n$に**対数$\log n$**をとってみよう。<!--ref:arithmetic-abel#thm-2-1|定理 {n}.1-->[定理 2.1](#thm-2-1)<!--/ref-->の積を対数に通すと、掛け算は素数の指数の和へとほどける：

$$
\log n = \sum_{p \in \mathcal{P}} \nu_p(n)\log p.
$$

冒頭の$n = 12 = 2^2 \cdot 3$でこれを確かめよう。$12$の正の約数は$1, 2, 3, 4, 6, 12$の$6$個である。もし素数$2, 3$だけを選んで重み$\log p$を足しても$\log 2 + \log 3 = \log 6$にしかならず、$4 = 2^2$を落とすと失敗する。一方、$\nu_p(n)$は「$1 \le k \le \nu_p(n)$」、すなわち**「$p^k \mid n$を満たす素数冪$p^k\ (k \ge 1)$の個数」**にほかならない。そこで、約数$d \mid n$を走らせたときに「$d$が素数冪$p^k$のときだけ$\log p$を返し、それ以外の合成数や$1$のときは$0$を返す関数」を定義してしまえば、$12$でも$d = 2, 4, 3$から$\log 2 + \log 2 + \log 3 = \log 12$と正確に復元できるはずだ。この着想から生まれる関数と、約数和を逆に解く鍵となる関数を次節で導入しよう。

---

<a id="sec-2-2"></a>
## §2.2 数論的関数とディリクレ畳み込み——掛け算を足し算に翻訳する

::: prereq
### 補題 2.1（ベズーの補題とユークリッドの補題） | <!--ref:arithmetic-abel#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](#lem-2-1)<!--/ref-->
素数$p \in \mathcal{P}$と整数$a, b \in \mathbb{Z}$について、$p \mid ab$ならば$p \mid a$または$p \mid b$が成り立つ。

### 定理 2.1（算術の基本定理） | <!--ref:arithmetic-abel#thm-2-1|第{n}章 §{n}.1 定理 {n}.1-->[第2章 §2.1 定理 2.1](#thm-2-1)<!--/ref-->
$2$以上の自然数$n$は素数の冪の積として順序を除きただ1通りに表され、$n = \prod_{p \in \mathcal{P}} p^{\nu_p(n)}$および$\nu_p(mn) = \nu_p(m) + \nu_p(n)$が成り立つ。
:::

前節の最後で見た$12$の例のように、素因数分解の情報を約数和の言葉へ書き換えるため、自然数の上で振る舞う基本的な関数たちをまとめて定義しておこう。

<a id="def-2-2"></a>
> **定義 2.2（数論的関数・メビウス関数・フォン・マンゴルト関数）**
> 自然数全体$\mathbb{N}$から複素数全体$\mathbb{C}$（または実数$\mathbb{R}$）への写像$f\colon \mathbb{N} \to \mathbb{C}$を**数論的関数**（arithmetic function）という。本書で基本となる次の5つの数論的関数を定義する。
>
> 1. **単位関数** $\delta_1(n) := \begin{cases} 1 & (n = 1), \\ 0 & (n > 1). \end{cases}$
> 2. **定数関数** $\mathbf{1}(n) := 1\ (n \in \mathbb{N})$、および**恒等関数** $\operatorname{id}(n) := n\ (n \in \mathbb{N})$。
> 3. **メビウス関数**（Möbius function）$\mu(n)$：正の整数$n$が$1$より大きい平方数で割り切れない（すなわちすべての素数$p$について$\nu_p(n) \le 1$である）とき、$n$は**無平方**（square-free）であるという。無平方な$n > 1$の標準分解を相異なる$r$個の素数の積$n = p_1 \cdots p_r$とすると、$r$はただ1通りに定まる。これを用いて
>
>    $$
>    \mu(n) := \begin{cases} 1 & (n = 1), \\ (-1)^r & (n > 1\text{ かつ無平方}), \\ 0 & (\text{無平方でない}). \end{cases}
>    $$
>
> 4. **フォン・マンゴルト関数**（von Mangoldt function）<!--mn:mn-2-4-->：
>
>    $$
>    \Lambda(n) := \begin{cases} \log p & (n = p^k\text{、}p \in \mathcal{P},\ k \in \mathbb{N}\text{のとき}), \\ 0 & (\text{それ以外のとき}). \end{cases}
>    $$
>
>    ::: margin mn-2-4 | 定義の整合性 | フォン・マンゴルト関数
>    <!--ref:arithmetic-abel#thm-2-1|定理 {n}.1-->[定理 2.1](#thm-2-1)<!--/ref-->により、もし$n = p^k\ (k \ge 1)$と表せるならば素数$p$と指数$k$はただ1通りに定まるため、$\Lambda(n) = \log p$の値は表示の仕方に依らず矛盾なく定義されます（良定義性）。
>    :::

小さな$n$について$\mu(n)$と$\Lambda(n)$の値を並べて感覚を掴んでおこう。

<a id="table-2-1"></a>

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

表の最後の行$n = 12 = 2^2 \cdot 3$で、前節末の着想が実際に噛み合うことを確かめよう。$\Lambda(12)$自身は$0$であるが、$12$の正の約数$d \in \{1, 2, 3, 4, 6, 12\}$にわたって表の値$\Lambda(d)$を足し合わせると、非零となる$d = 2, 3, 4$が$\log 2 + \log 3 + \log 2 = \log 12$を与える（$4 = 2^2$を落とすと$\log 6$にしかならず失敗する）。同じ約数上で$\mu(d)$を足し合わせれば、非零となる無平方約数$d = 1, 2, 3, 6$が$1 - 1 - 1 + 1 = 0$と完全に打ち消し合う。このように約数にわたる和を統一的に扱い、**アウグスト・フェルディナント・メビウス**（August Ferdinand Möbius）の反転公式やゼータ関数の積を記述する標準的な演算が、**ディリクレ畳み込み**である。

<a id="def-2-3"></a>
> **定義 2.3（ディリクレ畳み込み）**
> 2つの数論的関数$f, g\colon \mathbb{N} \to \mathbb{C}$に対して、その**ディリクレ畳み込み**（Dirichlet convolution）$f * g\colon \mathbb{N} \to \mathbb{C}$を
>
> $$
> (f * g)(n) := \sum_{d \mid n} f(d) g\left(\frac{n}{d}\right) = \sum_{\substack{a, b \in \mathbb{N} \\ ab = n}} f(a) g(b)
> $$
>
> で定義する（和$\sum_{d \mid n}$は$n$の正の約数すべてを走る）。

<a id="prop-2-1"></a>
> **命題 2.1（ディリクレ畳み込みの基本性質とメビウスの恒等式）**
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
\begin{aligned}
\bigl((f * g) * h\bigr)(n)
&= \sum_{mc=n}\left(\sum_{ab=m} f(a)g(b)\right)h(c) \\
&= \sum_{abc=n} f(a)g(b)h(c) = \bigl(f * (g * h)\bigr)(n)
\end{aligned}
$$

より結合律が成り立つ。さらに$(f * \delta_1)(n) = \sum_{d \mid n} f(d)\delta_1(n/d)$では、因子$\delta_1(n/d)$は$n/d = 1$すなわち$d = n$のときのみ$1$（それ以外で$0$）となり、残る項全体は$f(n)$に等しい。

2. $n = 1$のときは約数が$d = 1$のみなので$\sum_{d \mid 1}\mu(d) = \mu(1) = 1 = \delta_1(1)$。$n \ge 2$とし、素因数分解を$n = p_1^{e_1} \cdots p_r^{e_r}\ (r \ge 1,\ e_i \ge 1)$とする。約数$d \mid n$の任意の素因子$q$は$q \mid n = p_1^{e_1} \cdots p_r^{e_r}$を満たすため、<!--ref:arithmetic-abel#lem-2-1|補題 {n}.1-->[補題 2.1](#lem-2-1)<!--/ref--> (2)により$q$は必ず$p_i$のいずれかに等しい。ゆえに約数$d \mid n$のうち$\mu(d) \ne 0$となるのは、$d$が無平方であるとき、すなわち各素数$p_i$の指数が$0$か$1$であるものに限られる。そのような無平方な約数$d$のうちちょうど$k$個の素因子を持つものは$\binom{r}{k}$個あり、いずれも$\mu(d) = (-1)^k$を与える。したがって二項定理より

$$
\sum_{d \mid n} \mu(d) = \sum_{k=0}^r \binom{r}{k} (-1)^k = (1 - 1)^r = 0 = \delta_1(n)
$$

となる。$\blacksquare$

<a id="thm-2-2"></a>
> **定理 2.2（メビウスの反転公式と対数の分解恒等式）**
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

**証明.** 1. $g = f * \mathbf{1}$と仮定すると、<!--ref:arithmetic-abel#prop-2-1|命題 {n}.1-->[命題 2.1](#prop-2-1)<!--/ref-->より

$$
g * \mu = (f * \mathbf{1}) * \mu = f * (\mathbf{1} * \mu) = f * \delta_1 = f
$$

となる。逆に$f = g * \mu$と仮定すれば、$f * \mathbf{1} = (g * \mu) * \mathbf{1} = g * (\mu * \mathbf{1}) = g * \delta_1 = g$が得られる。

2. $n = 1$では$\log 1 = 0 = \Lambda(1)$で成り立つ。$n \ge 2$とし、$n$を割り切る素数$p$（$\nu_p(n) \ge 1$）ごとに$p$の冪$d = p^k\ (1 \le k \le \nu_p(n))$をまとめると、それ以外の約数$d$では$\Lambda(d) = 0$であるから、

$$
\begin{aligned}
\sum_{d \mid n} \Lambda(d)
&= \sum_{p \mid n} \sum_{k=1}^{\nu_p(n)} \Lambda(p^k) = \sum_{p \mid n} \sum_{k=1}^{\nu_p(n)} \log p \\
&= \sum_{p \mid n} \nu_p(n)\log p \\
&= \log\left(\prod_{p \mid n} p^{\nu_p(n)}\right) = \log n.
\end{aligned}
$$

よって$\log = \mathbf{1} * \Lambda$である。これに(1)の反転公式を適用すれば$\Lambda = \mu * \log$、すなわち$\Lambda(n) = \sum_{d \mid n}\mu(d)\log(n/d)$を得る。最後に$\log(n/d) = \log n - \log d$より

$$
\Lambda(n) = (\log n)\sum_{d \mid n}\mu(d) - \sum_{d \mid n}\mu(d)\log d
$$

となり、$n = 1$では両辺が$0$、$n \ge 2$では$\sum_{d \mid n}\mu(d) = 0$（<!--ref:arithmetic-abel#prop-2-1|命題 {n}.1-->[命題 2.1](#prop-2-1)<!--/ref--> (2)）によって第1項が消えるため、$\Lambda(n) = -\sum_{d \mid n}\mu(d)\log d$が従う。$\blacksquare$

::: tip ここを覚えておこう（後の章への伏線）：ディリクレ畳み込みとメビウス反転・部分和分の使い分け
この節で見たディリクレ畳み込みの2本の恒等式

$$
\mu * \mathbf{1} = \delta_1, \qquad \log = \mathbf{1} * \Lambda
$$

は、まず<!--ch:zeta-euler..zeta-wall-->[第4章](./ch04-zeta-and-euler-product.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->で実数$s > 1$上の絶対収束するディリクレ級数$\sum_{n=1}^\infty a_n n^{-s}$を導入した瞬間にただの掛け算へと一変し、さらに複素解析を整えた<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->で複素半平面$\operatorname{Re}(s) > 1$へと広がります。

この2本の式と次節の部分和分は、後の章でそれぞれ異なる役割を担います：

1. **$\log = \mathbf{1} * \Lambda$（対数微分への入口）**：<!--ch:zeta-wall-->[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->（さらに<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->）で$\zeta(s)$の負の対数微分$-\frac{\zeta'(s)}{\zeta(s)} = \sum_{n=1}^\infty \frac{\Lambda(n)}{n^s}$を生み、素数冪の階段をゼータ関数へ直結します。
2. **$\mu * \mathbf{1} = \delta_1$とメビウス反転（逆数級数と素数冪からの復元）**：<!--ch:zeta-wall-->[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->では逆数公式$\frac{1}{\zeta(s)} = \sum_{n=1}^\infty \frac{\mu(n)}{n^s}$を与え、さらに<!--ch:riemann-1859..riemann-prime-formula-->[第28章](./ch28-reading-riemann-1859.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->でリーマンの1859年論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）を読み解く際にも、素数冪計数関数$\Pi(x)$から素数計数関数$\pi(x)$と近似式$R(x)$を取り出す決定的な一手でメビウス反転が登場します。
3. **アーベルの部分和分（次節の主題）**：これに対し、次章（<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->）で$\log p$の重みを付けた素数階段$\vartheta(x)$から重み$1$の$\pi(x)$へ戻る操作はメビウス反転ではなく、次節のアーベルの部分和分が担います。
:::

---

<a id="sec-2-3"></a>
## §2.3 漸近記号とアーベルの部分和分——階段を滑らかな積分で扱う

::: prereq
### 定義 1.2（オフセット付き対数積分$\operatorname{Li}(x)$） | <!--ref:preface#def-1-2|{label} §{n}.2 定義 {n}.2-->[第1章 §1.2 定義 1.2](./ch01-preface.md#def-1-2)<!--/ref-->
実数$x \ge 2$に対して定積分

$$
\operatorname{Li}(x) := \int_2^x \frac{dt}{\log t}
$$

をオフセット付き対数積分と定義する。
:::

素数の個数を扱うには、増加の速さと誤差の大きさを厳密に表す**漸近記号**と、離散的な階段関数を滑らかな積分へ橋渡しする**アーベルの部分和分**が欠かせない。前節で導入した$\Lambda(n)$は素数$p$に重み$\log p$を付けるが、私たちが最後に知りたいのは重み$1$の素数個数$\pi(x)$である。途中までの和を最後に$\log x$で一括して割るだけでは、小さい素数の重み$\log p < \log x$との差がずれてしまう。二項級数の収束を調べるためアーベルが1826年の論文（[`[Abe1826]`](../references/bibliography.md#bib-abel1826)）で用いた和の組み替えは、ここでは「重みを掛ける前の和$\sum_{1 \le n \le x} a_n$を知れば、重み付きの和$\sum_{1 \le n \le x} a_n f(n)$がどこまで分かるか」を測る積分公式へと姿を変える。本節末で$a_n = 1$から階乗の対数$\sum_{1 \le n \le x}\log n$の漸近式を導けば、次章で同じ仕掛けを用いて素数にわたる和の重みも自在に掛け替えられるようになる。

<a id="def-2-4"></a>
> **定義 2.4（漸近記号）**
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
> 3. **$\Omega$記法（$o$の否定と振動）**：実数値関数$f(x)$に対し、$\limsup_{x\to\infty}\frac{\lvert f(x)\rvert}{g(x)} > 0$のとき$f(x) = \Omega\bigl(g(x)\bigr)$と書く<!--mn:mn-2-5-->。さらに$\limsup_{x\to\infty}\frac{f(x)}{g(x)} > 0$かつ$\liminf_{x\to\infty}\frac{f(x)}{g(x)} < 0$の両方が成り立つとき、$f(x) = \Omega_\pm\bigl(g(x)\bigr)$と書く。
>
>    ::: margin mn-2-5 | 記号の補足 | $\limsup_{x\to\infty}\frac{\lvert f(x)\rvert}{g(x)} > 0$のとき$f(x) = \Omega\bigl(g(x)\bigr)$と書く
>    上極限$\limsup_{x\to\infty} h(x) := \lim_{X\to\infty}\sup_{x\ge X} h(x)$と下極限$\liminf_{x\to\infty} h(x) := \lim_{X\to\infty}\inf_{x\ge X} h(x)$は、$\pm\infty$も値として許し、十分大きい$x$で$h(x)$がとり得る最大側・最小側の極限値を表します（$+\infty > 0$、$-\infty < 0$も成り立つものとします）。
>
>    したがって$f(x) = \Omega(g(x))$は「ある$1$つの固定された定数$c > 0$が存在して、いくら大きい$X$を選んでも$\lvert f(x)\rvert \ge c\,g(x)$となる点$x \ge X$が絶えず現れる」ことを意味し、$\Omega_\pm$は同様に正の側（$f(x) \ge c\,g(x)$）にも負の側（$f(x) \le -c\,g(x)$）にも無限回大きく振れることを表します。
>    :::
>
> **暗黙の定数の約束**：添字のない$O(\cdot)$や$\ll$に現れる定数$C$は、特に断らない限り他のパラメータに依存しない**絶対定数**を表す。定数$C$や開始点$x_1$がパラメータ$\varepsilon, q, N$等に依存する場合は、$O_\varepsilon(\cdot), \ll_{\varepsilon, q}$のように添字で示すか、本文中で明記する。

**パウル・バッハマン**（Paul Bachmann）が導入した$O$記法と、**エドムント・ランダウ**（Edmund Landau）が導入し$O$記法とともに広めた$o$記法（ランダウの記号）、ならびに**イヴァン・マトヴェーヴィチ・ヴィノグラードフ**（Ivan Matveevich Vinogradov）の$\ll$記号を使ううえで、初学者が陥りやすい落とし穴が3つある。

- **「$f(x) \sim g(x)$」は「差$f(x) - g(x)$が小さい」ことを意味しない**

  たとえば$f(x) = x + \sqrt{x}$と$g(x) = x$は、比が$1 + x^{-1/2} \to 1$となるため$f(x) \sim g(x)$を満たすが、差$f(x) - g(x) = \sqrt{x}$は無限大へ発散する。<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->の演習（<!--ex:preface#exr-1-5|問題 {n}.5-->[問題 1.5](../exercises/ex01.md#exr-1-5)<!--/ex-->）で見た$\operatorname{Li}(x)$と$\frac{x}{\log x}$も、$\operatorname{Li}(x) \sim \frac{x}{\log x}$でありながら差は無限に開いていく。
- **「$=$」は対称ではない**

  式$f(x) = h(x) + O(g(x))$は「$f(x) - h(x)$が$O(g(x))$に属する」という帰属の略記であり、$O(x) = O(x^2)$のような記法も集合としての等号ではなく、「$x \to \infty$において左辺のクラスに属する任意の関数が右辺のクラスに入る」という包含の意味で用いられる。したがって$O(x) = O(x^2)$は真だが、逆の$O(x^2) = O(x)$は偽である（たとえば$x^2$は$O(x^2)$に属するが$O(x)$には属さない）。また式を変形して$x^2 + O(x) = x^2 + O(x^2)$と左辺から右辺へ読み替えることはできても、逆向きに使うことはできない。
- **「固定した$\varepsilon$に定数が依存してよい」と「$x$ごとに定数を選ぶ」は全く別である**

  <!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->で比べた$x^{3/4}$を用いて、これから繰り返し現れる主張「任意の$\varepsilon > 0$に対して$f(x) = O_\varepsilon(x^{1/2 + \varepsilon})$」をここで新たに確かめよう。個別の$\varepsilon \ge \frac{1}{4}$に対しては、$x \ge 1$で$x^{3/4} \le x^{1/2 + \varepsilon}$が成り立つため$x^{3/4} = O_\varepsilon(x^{1/2 + \varepsilon})$は真である。しかし上の全称主張が成り立つには、**先にどんなに小さい$\varepsilon > 0$を$1$つ固定しても**、その$\varepsilon$だけに依存し$x$には依らない定数$C_\varepsilon > 0$と開始点$x_1(\varepsilon)$がとれて、すべての$x \ge x_1(\varepsilon)$で抑えられなければならない。たとえば$\varepsilon = \frac{1}{8} < \frac{1}{4}$を固定すると$x^{3/4}/x^{5/8} = x^{1/8} \to +\infty$となるため、定数$C_{1/8} > 0$と開始点$x_1(1/8)$をどう固定しても、$x > C_{1/8}^8$なる十分大きな$x$で不等式$x^{3/4} \le C_{1/8}x^{5/8}$は破れる（もし$x$ごとに定数$C$を選び直してよいならどんな関数も抑えられてしまい、上界として無意味になる）。したがって$\varepsilon \ge \frac{1}{4}$では真であっても、「すべての$\varepsilon > 0$に対して$x^{3/4} = O_\varepsilon(x^{1/2 + \varepsilon})$」という主張は偽になる。一方、$(\log x)^2$のような対数因子は固定した任意の$\varepsilon > 0$に対して$(\log x)^2/x^\varepsilon \to 0$となるため$O_\varepsilon(x^\varepsilon)$に収まり、すべての$\varepsilon > 0$で$\sqrt{x}(\log x)^2 = O_\varepsilon(x^{1/2 + \varepsilon})$は真になる。

次に、離散的な和と連続な積分を自在に行き来するための基本定理を証明しよう。**ニールス・ヘンリック・アーベル**（Niels Henrik Abel）が級数の収束判定のために編み出した和分変形を積分形で書いたものが次の公式である。

<a id="thm-2-3"></a>
> **定理 2.3（アーベルの部分和分公式）**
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

**証明.** 1. $M := \lfloor y \rfloor$、$N := \lfloor x \rfloor$とおく<!--mn:mn-2-6-->。$0 \le y < x$より$M \le N$である。

::: margin mn-2-6 | 記号の整理 | $M := \lfloor y \rfloor$、$N := \lfloor x \rfloor$とおく
記号$\lfloor x \rfloor$は**床関数**（$x$以下の最大の整数）を表し、元の数との差$\{x\} := x - \lfloor x \rfloor$を**小数部分**といいます。

常に$\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$、すなわち$0 \le \{x\} < 1$が成り立ち、後の<!--ref:arithmetic-abel#prop-2-2|命題 {n}.2-->[命題 2.2](#prop-2-2)<!--/ref-->や<!--ref:prime-map#thm-3-3|第{n}章 定理 {n}.3-->[第3章 定理 3.3](./ch03-chebyshev-and-prime-error.md#thm-3-3)<!--/ref-->でも誤差を評価する主役になります。
:::

まず$M = N$の場合を考える。このとき$y < n \le x$を満たす整数$n$は存在せず、左辺の和は空和$0$である。一方、区間$[y, x] \subset [M, M+1)$上で$A(t)$は常に定数$A(M)$（$= A(y) = A(x)$）に等しいから、右辺は

$$
\begin{aligned}
&A(M)\bigl(f(x) - f(y)\bigr) - A(M)\int_y^x f'(t)\,dt \\
&\qquad = A(M)\bigl(f(x) - f(y)\bigr) - A(M)\bigl(f(x) - f(y)\bigr) \\
&\qquad = 0
\end{aligned}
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
A(N)f(N)
&= A(x)f(x) - A(x)\bigl(f(x) - f(N)\bigr) \\
&= A(x)f(x) - \int_N^x A(t)f'(t)\,dt, \\
-A(M)f(M+1)
&= -A(y)f(y) - A(y)\bigl(f(M+1) - f(y)\bigr) \\
&= -A(y)f(y) - \int_y^{M+1} A(t)f'(t)\,dt, \\
-A(n)\bigl(f(n+1) - f(n)\bigr)
&= -\int_n^{n+1} A(t)f'(t)\,dt \qquad (M+1 \le n \le N-1)
\end{aligned}
$$

が成り立つ。ここで各区間$[n, n+1]$（および$[y, M+1]$）上では、$A(t)$が右端点を除く半開区間$[n, n+1)$（および$[y, M+1)$）で一定であり、被積分関数$A(t)f'(t)$は連続関数$A(n)f'(t)$（および$A(M)f'(t)$）と右端点の1点のみで値が異なり得る区分的連続関数<!--mn:mn-2-7-->であるため、これらをすべて足し合わせれば区間$[y, x]$上の積分が繋がり、

::: margin mn-2-7 | 積分の厳密性 | 右端点の1点のみで値が異なり得る区分的連続関数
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

<!--ref:arithmetic-abel#thm-2-3|定理 {n}.3-->[定理 2.3](#thm-2-3)<!--/ref-->は、$A, f \in C^1([y, x])$かつ$A'(t) = a(t)$を満たすときの通常の微積分における部分積分公式$\int_y^x f(t)a(t)\,dt = [A(t)f(t)]_y^x - \int_y^x A(t)f'(t)\,dt$において、$C^1$級関数$A(t)$の代わりに**階段関数**$A(t) = \sum_{1 \le n \le t} a_n$を置いた形になっている。このアナロジーを見やすくするため、**トーマス・ヤン・スティルチェス**（Thomas Jan Stieltjes）に因む次の記法を導入しておこう。

<a id="def-2-5"></a>
> **定義 2.5（階段関数に対するリーマン・スティルチェス積分の記法）**
> 数列$\{a_n\}_{n=1}^\infty$の部分和関数$A(x) = \sum_{1 \le n \le x} a_n$、実数$0 \le y < x$、および区間$[y, x]$上の関数$f$に対して、**リーマン・スティルチェス積分**（Riemann–Stieltjes integral）の記法を次のように約束する：
>
> $$
> \int_{y+}^x f(t)\,dA(t) := \sum_{y < n \le x} a_n f(n).
> $$
>
> これを用いると、$f \in C^1([y, x])$のとき<!--ref:arithmetic-abel#thm-2-3|定理 {n}.3-->[定理 2.3](#thm-2-3)<!--/ref--> (1)は通常の部分積分と同じ姿で
>
> $$
> \int_{y+}^x f(t)\,dA(t) = \bigl[A(t)f(t)\bigr]_y^x - \int_y^x A(t)f'(t)\,dt
> $$
>
> と書き表せる。

最小の区間$y = 1,\ x = 2$で<!--ref:arithmetic-abel#def-2-5|定義 {n}.5-->[定義 2.5](#def-2-5)<!--/ref-->と<!--ref:arithmetic-abel#thm-2-3|定理 {n}.3-->[定理 2.3](#thm-2-3)<!--/ref--> (1)を検算してみよう。左開・右閉の半開区間$(1, 2]$に入る整数は$n = 2$ただ$1$つであるから、左辺は$\int_{1+}^2 f(t)\,dA(t) = \sum_{1 < n \le 2} a_n f(n) = a_2 f(2)$となる。一方、右辺も$[1, 2)$上で$A(t) = A(1)$一定ゆえ$A(2)f(2) - A(1)f(1) - \int_1^2 A(1)f'(t)\,dt = \bigl(A(2) - A(1)\bigr)f(2) = a_2 f(2)$となり、確かに一致する。通常のリーマン積分$\int_1^2 g(t)\,dt$では右端点$t = 2$の一点の値を書き換えても積分値は変わらないが、階段関数$A(t)$で重みづけたこの積分では跳び$a_2$が一点$t = 2$に集中しているため$a_2 f(2)$の質量が直接取り出される（この「一点の質量」という見方が、<!--ch:distributions-weil-->[第24章](./ch24-distributions-and-weil-explicit-formula.md)<!--/ch-->で学ぶ超関数微分とディラックのデルタ関数へつながる）。

なお、一般の解析学や測度論の専門書では、リーマン・スティルチェス積分は有界変動関数に対するタグ付きリーマン・スティルチェス和の極限として（あるいは離散測度$\sum_{n=1}^\infty a_n \delta_n$に対するルベーグ・スティルチェス積分として）より広く定義される。上の記法自体は整数点での$f$の値だけで定まる有限和の約束であり、$f$が$[y, x]$上で連続であればこの階段関数$A$に対する標準のリーマン・スティルチェス積分と一致する。一方、不連続な$f$一般についてはタグ付き和の極限の存在は保証されず、とりわけ$f$と$A$が同じ点で跳びを持つ場合には標準のリーマン・スティルチェス積分との一致や存在は一般には保証されないため、本書では和としての約束を優先する。一般的な定義との対応の詳細は<!--ref:appendix#sec-A-2|{label} §{n}.2-->[巻末補遺 §A.2](./appendix.md#sec-A-2)<!--/ref-->で解説する。

<a id="fig-02-01"></a>
::: figure fig-02-01 対話型図解 2.1：面積分解としてのアーベルの部分和分
$y = 0$（$A(0) = 0$）かつ$a_n \ge 0$、$f(t) \ge 0$、$f'(t) \ge 0$のもとで、長方形の面積$A(x)f(x)$が短冊の和$\sum_{1 \le n \le x} a_n f(n)$と積分$\int_0^x A(t)f'(t)\,dt$の2領域に分解される様子を観察する。
:::

アーベルの部分和分の最初の実戦として、<!--ref:prime-map#sec-3-3|第{n}章 §{n}.3-->[第3章 §3.3](./ch03-chebyshev-and-prime-error.md#sec-3-3)<!--/ref-->でメルテンスの評価を証明するときに直ちに必要になる「階乗の対数$\log(\lfloor x \rfloor !) = \sum_{n \le x}\log n$」の漸近式を計算しておこう。

<a id="prop-2-2"></a>
> **命題 2.2（階乗の対数の漸近評価）**
> すべての実数$x \ge 2$に対して、
>
> $$
> \sum_{1 \le n \le x} \log n = x\log x - x + O(\log x)
> $$
>
> が成り立つ。

**証明.** 数列を$a_n = 1\ (n \in \mathbb{N})$にとると、$t \ge 0$に対して$A(t) = \sum_{1 \le n \le t} 1 = \lfloor t \rfloor = t - \{t\}$である（$t < 1$で$A(t) = 0$と定めたため$t < 0$では$\lfloor t \rfloor$と一致せず対象外である）。関数$f(t) = \log t$は$[1, x]$上で$C^1$級であり、$f(1) = 0$かつ$f'(t) = 1/t$を満たす。よって<!--ref:arithmetic-abel#thm-2-3|定理 {n}.3-->[定理 2.3](#thm-2-3)<!--/ref--> (2)（$m_0 = 1$）を適用すると、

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


これで離散の積を約数和へ写すディリクレ畳み込みと、離散の和を連続の積分へ橋渡しするアーベルの部分和分が揃った。<!--ref:arithmetic-abel#prop-2-2|命題 {n}.2-->[命題 2.2](#prop-2-2)<!--/ref-->で求めた$\sum_{1 \le n \le x}\log n = x\log x - x + O(\log x)$の左辺は、各$n$に$\log n = \sum_{d \mid n}\Lambda(d)$（たとえば$n = 12$なら$d = 2, 3, 4$の寄与）を代入すれば素数冪の重み$\Lambda(d)$の和へと姿を変える。ここから素数の個数$\pi(x)$を上下の定数倍でどう挟み、重み$\log p$の階段と重み$1$の階段$\pi(x)$の誤差をどう往復できるのか。続く<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->でこれらの武器を実戦投入し、チェビシェフの不等式・メルテンスの評価・本書の核心である「誤差の問い」を確立する。

---

<a id="sec-2-4"></a>
## §2.4 演習問題

---

<a id="col-02-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――メビウス（1832年）の反転とアーベル（1826年）の部分和分
#### 1. 形式的べき級数の反転から生まれたメビウスの反転公式（1832年）

天文学者・数学者として知られ、「メビウスの帯」でも有名なメビウスが1832年の論文（[`[Mob1832]`](../references/bibliography.md#bib-mob1832)）で研究していたのは、素数の分布そのものではなく、級数の反転問題だった。定数項を持たない形式的べき級数$f(x) = \sum_{n=1}^\infty a_n x^n$から$g(x) := \sum_{k=1}^\infty f(x^k)$を作ったとき、逆に$g(x^k)$たちの和から元の級数$f(x)$をどう取り戻せるか、という問いである。

実際に$g(x)$を展開すると、$x^m$の項に寄与するのは$k \mid m$となる有限個の$k$に限られるため、各次数では有限和として$g(x) = \sum_{m=1}^\infty \bigl(\sum_{d \mid m} a_d\bigr) x^m$と表される。したがって、メビウス関数を重みに付けた級数$\sum_{k=1}^\infty \mu(k) g(x^k)$を作ると、ここでも各次数$x^m$の係数は有限和$\sum_{k \mid m}\mu(k)\bigl(\sum_{d \mid (m/k)} a_d\bigr)$となり、約数和の反転（<!--ref:arithmetic-abel#thm-2-2|定理 {n}.2-->[定理 2.2](#thm-2-2)<!--/ref--> (1)）によって$a_m$だけが残り、$f(x) = \sum_{k=1}^\infty \mu(k) g(x^k)$が復元される。現在「メビウス関数」と呼ばれる$\mu(n)$という記号自体は後に数論の文脈で定着したものだが、掛け算の階層構造（約数和）を一撃で裏返すその仕掛けは、1832年の反転論文にすでに完成していたのである。

#### 2. 二項級数の収束境界を見極めたアーベルの部分和分（1826年）

一方、ノルウェーの数学者アーベルは、1826年の論文（[`[Abe1826]`](../references/bibliography.md#bib-abel1826)）において一般の二項級数$1 + \frac{m}{1}x + \frac{m(m-1)}{1\cdot 2}x^2 + \cdots$の収束を厳密に論じる際、項$a_n b_n$の和を「$a_n$の累積和$A_n$」と「$b_n$の階差$b_n - b_{n+1}$」へ組み替える手法（アーベルの変形）を定式化した。

当時の数学界では発散級数の形式的操作がまだ横行していたが、アーベルはべき級数の収束境界での振る舞いをこの変形によって厳密に制御する道を開いた。この離散的な組み替えからは、今日**ディリクレの判定法**（Dirichlet's test）として知られる「部分和$A_n$が有界であり、実数の重み$b_n$が単調に$0$へ収束するならば級数$\sum_{n=1}^\infty a_n b_n$は収束する」という強力な収束定理も直ちに従う。本章で証明した積分形の部分和分公式（<!--ref:arithmetic-abel#thm-2-3|定理 {n}.3-->[定理 2.3](#thm-2-3)<!--/ref-->）は、アーベルの組み替えを階段関数$A(t)$の積分として表現し直したものであり、離散的な素数の和と連続的な微積分を結ぶ最も汎用性の高い架け橋として現代の解析的整数論を支え続けている。
:::
