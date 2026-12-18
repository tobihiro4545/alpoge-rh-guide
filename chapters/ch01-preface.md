# 第<!--chnum:preface-->1<!--/chnum-->章 なぜ数学者は素数に惹かれるのか

$1, 2, 3, 4, 5, \dots$と続く自然数は、私たちが最も慣れ親しんできた数である。足し算の視点に立てば、$1$を次々に足していくだけで自然数は順番に作られる。一方、掛け算の視点に立つと、$6 = 2 \times 3$や$12 = 2 \times 2 \times 3$のように、数をそれ以上細かく割れない素数へと分解できる。つまり$2$以上のすべての自然数は、素数という基本部品から組み立てられている。

数の性質を深く知りたいと願う数学者にとって、その基本部品である素数の性質をまず解き明かしたくなるのは当然だろう。とりわけ、素数の現れ方に明快な規則が見つかれば、数の世界の見通しが一気に開けるのだから、これほど嬉しいことはない。ところが実際には、古代ギリシアで素数の探求が始まってから2000年以上経った今も、多項式のように簡潔な式で素数だけを順番に生み出したり、実質的な素数判定の手間なしに次の素数が**いつ、どこに現れるのか**を直接計算したりできる実用的な公式は知られていないのである。

だからといって、素数はただ無秩序に散らばっているわけではない。個々の素数がいつ現れるかは捉えがたいのに、「ある数までに素数が何個現れたか」を数え、何万、何億というスケールで遠目から眺めると、その増え方はまるで精密な設計図に従うかのように1本の滑らかな曲線にピタリと寄り添う。近くでは気まぐれに見えるのに、遠くでは驚くほど美しい秩序が浮かび上がる。この「ミクロのカオスとマクロの秩序」が数学者を惹きつけてやまない素数の魅力であり、その秘密を解く鍵が**リーマンゼータ関数**（Riemann zeta function）である。そして、1859年に**ベルンハルト・リーマン**（Bernhard Riemann）が短い論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）の中でこの関数の零点（値が$0$になる点）の位置について記し、後に素数分布における誤差の限界を定める主張と同値であることが分かった命題こそが、**リーマン予想**（Riemann hypothesis）にほかならない。

167年にわたり数学界最大の難問であり続けたこの予想は、2026年11月、**レヴェント・アルポゲ**（Levent Alpöge）らによる形式証明の公開（[`[Alp26]`](../references/bibliography.md#bib-alp26)）と計算機による検証の完了によって歴史的な転換点を迎えた。もっとも、計算機による検証の完了は学術誌での査読やクレイ数学研究所（CMI）によるミレニアム懸賞問題の正式認定とは別の段階にあり（[`[CMI26]`](../references/bibliography.md#bib-cmi26)）、現在も人間が読める形への書き直しと数学的検証が進められている。

本書は大学初年次の微積分・線形代数・集合と位相だけを出発点とし、複素解析やフーリエ解析から代数体・テータ級数に至る骨格の道具はそのつど基礎から組み立てて一行ずつ自分の手で追えるようにする。一方で、後半に専門的な外部定理や形式証明済みの補助定理を文献から借りる箇所では、出典・仮定・適用範囲を本文中で明示し、自力で示した部分との境目を曖昧にしない。1859年のリーマン原論文の読解から、2026年の証明の核心と形式検証の意味まで、一歩ずつ辿っていく。

---

<a id="sec-1-1"></a>
## §1.1 数の「原子」と無限性——ユークリッドの証明を味わい直す

まずは素数という言葉と、素数を数えるための最も基本的な道具を厳密に定めよう。

<a id="def-1-1"></a>
> **定義 1.1（素数・合成数・素数計数関数）**
> $2$以上の自然数$p \in \mathbb{N}$が、$1$と$p$自身以外に正の約数を持たないとき、$p$を**素数**（prime number）という。$2$以上の自然数で素数でないものを**合成数**（composite number）という。なお、$1$は素数にも合成数にも含めない<!--mn:mn-1-1-->。
>
> ::: margin mn-1-1 | 定義の背景 | $1$は素数にも合成数にも含めない
> もし$1$を素数に入れてしまうと、$6 = 2 \times 3 = 1 \times 2 \times 3 = 1^2 \times 2 \times 3$のように分解の仕方が無限通りになり、「素因数分解の一意性」が壊れてしまいます。
>
> 素数とは「掛け算の単位元$1$を除いた最小の原子ブロック」と定めるのが現代の約束です。
> :::
>
> 素数全体の集合を$\mathcal{P} = \{2, 3, 5, 7, 11, 13, \dots\}$と書き、実数$x \ge 0$に対して$x$以下の素数の個数を**素数計数関数**（prime-counting function）$\pi(x)$と定義する：
>
> $$
> \pi(x) := \sum_{\substack{p \in \mathcal{P} \\ p \le x}} 1.
> $$

たとえば$\pi(1) = 0$、$\pi(2) = 1$、$\pi(10) = 4$（$2, 3, 5, 7$の4個）である。$x$が素数をまたぐたびに値が$1$だけ跳び、それ以外の区間では平らな水平線を描くため、$\pi(x)$は典型的な**階段関数**（step function）になる。

素数はすべての自然数を掛け算で組み立てる「化学における原子」のような存在である。では、この「原子」の種類は有限個しか存在しないのだろうか、それとも無限にあるのだろうか。古代ギリシアの**ユークリッド**（Euclid）が『原論』（[`[Euc]`](../references/bibliography.md#bib-euclid)）の中で与えた有名な証明を、今のうちに最小限の仮定だけで完璧に確認しておこう。

<a id="lem-1-1"></a>
> **補題 1.1（素因数の存在）**
> $2$以上のすべての自然数$n \in \mathbb{N}$は、少なくとも$1$つの素数$p \in \mathcal{P}$で割り切れる。

**証明.** $n \ge 2$とする。$n$の$2$以上の正の約数全体の集合を

$$
D_n := \{d \in \mathbb{N} : d \ge 2 \text{ かつ } d \mid n\}
$$

とおく。$n$自身が$n \ge 2$かつ$n \mid n$を満たすので$D_n$は空でない。したがって自然数の整列性<!--mn:mn-1-2-->により、$D_n$の最小元$p = \min D_n$がとれる。

::: margin mn-1-2 | 基礎原理と記号 | 自然数の整列性
自然数全体の集合$\mathbb{N} = \{1, 2, 3, \dots\}$の空でない任意の部分集合には必ず最小の元が存在する、という基本原理（数学的帰納法と同値）です。

また式中の$d \mid n$は「$n = dk$となる整数$k$が存在する（$d$が$n$を割り切る）」ことを表します。$a \mid p$かつ$p \mid n$なら積の結合法則より$a \mid n$が成り立ち、次の定理 1.1 で使う「$q$が$2$つの整数$u, v$を割り切るなら差$u - v$も割り切る」ことも、$u = qk,\ v = ql$（$k, l$は整数）から$u - v = q(k - l)$とくくれるため従います。
:::

もし$p$が合成数であれば、$1 < a < p$かつ$a \mid p$を満たす自然数$a$が存在する。このとき$a \mid p$かつ$p \mid n$から$a \mid n$が成り立つため$a \in D_n$となるが、これは$p$が$D_n$の最小元であることに矛盾する。よって$p$は素数であり、$p \mid n$を満たす。$\blacksquare$

ここではまだ素因数分解の一意性すら使っていない<!--mn:mn-1-3-->が、この補題だけで素数の無限性が直ちに証明できる。

::: margin mn-1-3 | 論理構造 | まだ素因数分解の一意性すら使っていない
補題 1.1 で示したのは「どんな$n \ge 2$にも**少なくとも1つ**素因数が存在すること」だけです。

分解が順番を除いてただ1通りに決まること（算術の基本定理）は<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->でユークリッドの補題から証明しますが、ユークリッドの定理自体はそれよりずっと弱い仮定だけで完結します。
:::

<a id="thm-1-1"></a>
> **定理 1.1（ユークリッドの定理）**
> 素数は無数に存在する。すなわち、素数からなる任意の有限集合$S \subseteq \mathcal{P}$に対しても、$S$に含まれない新たな素数が必ず存在する。

**証明.** $S = \varnothing$のときは、素数$2 \in \mathcal{P}$をとれば$2 \notin S$を満たす。以下、$S \ne \varnothing$とし、その要素を$S = \{p_1, p_2, \dots, p_k\}\ (k \ge 1)$とおく。それらの積に$1$を加えた自然数

$$
N := p_1 p_2 \cdots p_k + 1
$$

を考える。$k \ge 1$かつ$p_1 \ge 2$より$N \ge 3$であるから、<!--ref:preface#lem-1-1|補題 {n}.1-->[補題 1.1](#lem-1-1)<!--/ref-->により$N$を割り切る素数$q \in \mathcal{P}$が少なくとも$1$つ存在する。

もし$q \in \{p_1, \dots, p_k\}$であったとすると、$q$は積$p_1 p_2 \cdots p_k$を割り切る。さらに$q \mid N$でもあるから、差

$$
N - p_1 p_2 \cdots p_k = 1
$$

も$q$で割り切れなければならない。しかし$q \ge 2$なる素数$q$が$1$を割り切ることは不可能である。したがって$q \notin \{p_1, \dots, p_k\}$であり、$S$の外に新しい素数$q$が見つかった。これは任意の有限集合$S$が$\mathcal{P}$全体と一致し得ないことを意味する。$\blacksquare$

ここで一つだけ落とし穴に注意しよう。上の証明で構成した$N = p_1\cdots p_k + 1$そのものが常に素数になるとは限らない<!--mn:mn-1-4-->。実際、最初の6個の素数で作ると

::: margin mn-1-4 | 計算例 | $N = p_1\cdots p_k + 1$そのものが常に素数になるとは限らない
最初の5個の素数までは$3,\ 7,\ 31,\ 211,\ 2311$といずれも素数になるため誤解しがちですが、$k = 6$で初めて$30031 = 59 \times 509$と割れ、以降も合成数が頻繁に現れます。

それでも「$N$を割り切る新しい素因数$q$が元のリストの外に見つかる」という論法にはまったく傷が付きません。
:::

$$
2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30031 = 59 \times 509
$$

となり、合成数であることが分かる。しかし、$59$や$509$のように「$N$を割り切る新しい素数$q$が必ず元のリストの外に見つかる」ことだけは確実に保証されているのである。

::: tip ここを覚えておこう（後の章への伏線）：「足し算」と「掛け算」の断絶
ユークリッドの証明の最大のポイントは、素数たちの積$p_1\cdots p_k$（掛け算の世界）に**たった$+1$（足し算）をした瞬間に、それまで持っていた素因数の情報がすべてリセットされる**点にあります。数学的に言えば、$p_1\cdots p_k + 1$は元の積と互いに素になり、元のリストのどの素数でも割り切れなくなるのです。

整数論が難しい理由は、まさにこの**「足し算（数の並び・間隔）」と「掛け算（素因数分解）」の仲の悪さ**に集約されます。この断絶を1本の等号で結び直す翻訳機が<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->の**オイラー積**であり、掛け算のスケール移動を足し算の平行移動へ変えるレンズが<!--ch:mellin-->[第22章](./ch22-mellin-transform-and-smoothing.md)<!--/ch-->の**対数スケールとフーリエ・メリン変換**です。さらに<!--ch:number-fields..theta-lifts-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->では、単純な整数$\mathbb{Z}$の代わりに虚二次体・円分体の格子を使うことで、素数の情報を「割り切れるという性質（可除性）」として取り出します。この「足し算と掛け算の翻訳」が本書全体の基本リズムになります。
:::

---

<a id="sec-1-2"></a>
## §1.2 ミクロのカオスとマクロの秩序——「数える」から「誤差を見る」へ

素数が無限にあることは分かった。では、素数は数直線の上でどのように並んでいるのだろうか。

小さな数を見てみると、$(3,5)$、$(5,7)$、$(11,13)$、$(17,19)$、$(29,31)$、$(41,43)$のように差が$2$しか離れていない**双子素数**（twin primes）が頻繁に顔を出す。差が$2$の素数の組が無限に存在するかという**双子素数予想**（twin prime conjecture）は、現代でも未解決の難問である（なぜ素数の総数を数える評価だけでは隣り合う素数の組の無限性に届かないのかは、最後の<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->で改めて見極める）。

その一方で、連続する合成数ばかりが並んで素数が1つも現れない区間である**素数砂漠**（prime desert）を、好きなだけ長く作り出すこともできる。これはユークリッドの定理と同じくらい初等的に証明できる事実である。

<a id="prop-1-1"></a>
> **命題 1.1（任意に長い素数砂漠の存在）**
> 任意の自然数$N \in \mathbb{N}$に対して、連続する$N$個の合成数からなる区間が存在する。

**証明.** 与えられた$N \in \mathbb{N}$に対して、階乗$(N+1)!$を用い、次の$N$個の連続する整数を考える：

$$
(N+1)! + 2,\quad (N+1)! + 3,\quad \dots,\quad (N+1)! + (N+1).
$$

各$k \in \{2, 3, \dots, N+1\}$について、$k$は積$(N+1)! = 1 \cdot 2 \cdots k \cdots (N+1)$の因子の$1$つであるから$k \mid (N+1)!$であり、したがって$k \mid \bigl((N+1)! + k\bigr)$が成り立つ。しかも$2 \le k < (N+1)! + k$であるから、この数は$1$と自分自身以外の約数$k$を持つ。ゆえに列の$N$個の数はすべて合成数である。$\blacksquare$

<a id="fig-01-02"></a>
::: figure fig-01-02 対話型図解 1.1：素数砂漠と双子素数の分布バーコード
数直線上の長さ$200$の窓区間を動かし、双子素数の密集と連続する合成数（素数砂漠）、および平均素数間隔$\log x$との対比を観察する。上部のボタンで$10$万以下の最長区間へ移動し、連続する合成数の個数と両側の素数間隔の違いも確かめられる。
:::

このように、ミクロ（局所的）に見ると素数の出現間隔は$2$に縮まったり任意の長さに広がったりと、法則のかけらもないように見える。ところが、$x$をどんどん大きくして$\pi(x)$を遠目から眺めると、驚くべき秩序が姿を現す。

18世紀末、**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）は素数表の観察から「$x$のあたりにおける素数の平均密度はおおよそ$\frac{1}{\log x}$である」ことを見抜いた。ほぼ同時期に**アドリアン＝マリ・ルジャンドル**（Adrien-Marie Legendre）も、1798年の著書初版で$\frac{x}{A\log x + B}$型、1808年の第2版で$\frac{x}{\log x - 1.08366}$という経験式を提案している（[`[Leg1798]`](../references/bibliography.md#bib-legendre)）。なお、本書で$\log$はすべて自然対数を表す。そしてガウスは、場所$t$における素数の密度が$\frac{1}{\log t}$であるならば、素数の総数は単に$\frac{x}{\log x}$とするよりも、密度$\frac{1}{\log t}$を積み上げた**積分**で近似すべきだと考えたのである。そこで次の関数を定義しよう。

<a id="def-1-2"></a>
> **定義 1.2（オフセット付き対数積分）**
> 実数$x \ge 2$に対して、$2$から$x$までの定積分
>
> $$
> \operatorname{Li}(x) := \int_2^x \frac{dt}{\log t}
> $$
>
> を**オフセット付き対数積分**（offset logarithmic integral）、または単に**対数積分**（logarithmic integral）という。

![関数 y = 1 / log t のグラフと t = 2 から始まる積分区間](./figures/ch01-log-integral.svg)

積分の下端を$0$や$1$ではなく**$2$から始める理由**は、上のグラフを見れば一目で分かる。$t = 1$では$\log 1 = 0$となって$\frac{1}{\log t}$が$\pm\infty$へ発散し、$t > 1$で$\frac{1}{\log t} \ge \frac{1}{t-1}$となるため区間$(1, 2]$の面積すら無限大に発散してしまう<!--mn:mn-1-5-->。一方、最小の素数である$t = 2$から始めれば特異点を避けられ<!--mn:mn-1-6-->、区間$[2, x]$上の滑らかな面積としてそのまま定積分が確定する。

::: margin mn-1-5 | 不等式と発散の確認 | $t > 1$で$\frac{1}{\log t} \ge \frac{1}{t-1}$となるため区間$(1, 2]$の面積すら無限大に発散してしまう
関数$f(t) = t - 1 - \log t$は$f(1) = 0$かつ$f'(t) = 1 - \frac{1}{t} > 0\ (t > 1)$より、$0 < \log t < t - 1$を満たします。

したがって$\int_{1+\varepsilon}^{2} \frac{dt}{\log t} > \int_{1+\varepsilon}^{2} \frac{dt}{t-1} = -\log\varepsilon \xrightarrow{\varepsilon \to +0} +\infty$となり、面積が発散します。
:::

::: margin mn-1-6 | 記号の整理 | 最小の素数である$t = 2$から始めれば特異点を避けられ
解析的整数論では、特異点$t = 1$の前後を幅$\varepsilon > 0$で対称に除いて極限をとる**コーシーの主値**（Cauchy principal value）により、$x > 1$に対して

$$
\operatorname{li}(x) := \lim_{\varepsilon \to +0}\left(\int_0^{1-\varepsilon}\frac{dt}{\log t} + \int_{1+\varepsilon}^x \frac{dt}{\log t}\right)
$$

と定める狭義の対数積分も標準的に用いられます。

定数$\operatorname{li}(2) \approx 1.04516$を用いると、すべての$x \ge 2$で$\operatorname{Li}(x) = \operatorname{li}(x) - \operatorname{li}(2)$が成り立ちます。本書の数値比較表では特異点を含まない定積分$\operatorname{Li}(x)$を用いますが、後述するスキューズ数の問題（$x \ge 2$における最初の逆転位置）や<!--ch:riemann-prime-formula-->[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->のリーマン原論文の近似式$R(x)$では主値積分$\operatorname{li}(x)$を明確に区別して用います。
:::

実際に素数の個数$\pi(x)$と、より粗い近似$\frac{x}{\log x}$、およびガウスが考えたオフセット付き対数積分$\operatorname{Li}(x)$の値を$x = 10^1$から$10^8$まで計算して並べると、次のようになる（小数点以下第3位を四捨五入した数値確認）。

<a id="table-1-1"></a>

| $x$ | $\pi(x)$（実際の素数個数） | $x/\log x$ | $\operatorname{Li}(x)$ | 誤差$\operatorname{Li}(x)-\pi(x)$ | 参考：$\sqrt{x}$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $10^1$ | $4$ | $4.34$ | $5.12$ | $1.12$ | $3.16$ |
| $10^2$ | $25$ | $21.71$ | $29.08$ | $4.08$ | $10.00$ |
| $10^3$ | $168$ | $144.76$ | $176.56$ | $8.56$ | $31.62$ |
| $10^4$ | $1229$ | $1085.74$ | $1245.09$ | $16.09$ | $100.00$ |
| $10^5$ | $9592$ | $8685.89$ | $9628.76$ | $36.76$ | $316.23$ |
| $10^6$ | $78498$ | $72382.41$ | $78626.50$ | $128.50$ | $1000.00$ |
| $10^7$ | $664579$ | $620420.69$ | $664917.36$ | $338.36$ | $3162.28$ |
| $10^8$ | $5761455$ | $5428681.02$ | $5762208.33$ | $753.33$ | $10000.00$ |

この表には、思わず息を呑むような2つの事実が隠れている。

1つ目は**桁を上げたときに現れるオフセット付き$\operatorname{Li}(x)$の精度**である。どの範囲でも常に一方が他方より近いわけではなく、たとえば$x = 10^2 = 100$の行では、実際の素数の個数$\pi(100) = 25$（<!--ex:preface#exr-1-1|問題 {n}.1-->[問題 1.1](../exercises/ex01.md#exr-1-1)<!--/ex-->で$100$以下の素数を書き出して確かめる）との差の大きさは$100/\log 100 \approx 21.71$が約$3.29$、$\operatorname{Li}(100) \approx 29.08$が約$4.08$であり、むしろ$\frac{x}{\log x}$の方が近い。ところが$1$億（$10^8$）まで広げると状況は逆転し、素数$5,761,455$個に対して$\frac{x}{\log x}$が約$33$万個もずれる一方、オフセット付き$\operatorname{Li}(x)$とのズレはわずか**$753$個**（相対誤差$0.013\%$程度）に収まる。

ここで一度立ち止まって、**「比が$1$に近づくこと」と「差が小さいこと」は全く別の問題である**ことを小さな計算で確かめておこう。たとえば$x$に対して$x + x^{3/4}$を比べると、比は$\frac{x + x^{3/4}}{x} = 1 + x^{-1/4}$となり、$x \to \infty$で確かに$1$に近づく。ところが両者の差$(x + x^{3/4}) - x = x^{3/4}$を$\sqrt{x}\log x = x^{1/2}\log x$で割ると、$\frac{x^{1/4}}{\log x} \to +\infty$となってしまい、差は$\sqrt{x}\log x$よりはるかに大きく膨らむ（たとえば$x = 10^8$で$x^{3/4} = 10^6$を比べると、$\sqrt{x} = 10^4$だけとの比は$100$であるのに対し、$\sqrt{x}\log x \approx 1.84 \times 10^5$との比は約$5.43$であり、桁を上げるとこの比も限りなく大きくなる）。したがって以後の探求では、**「比$\pi(x)/\operatorname{Li}(x)$は$1$に近づくか」**と**「差$\pi(x) - \operatorname{Li}(x)$はどこまで大きくなれるか」**という$2$つの異なる問いを切り分けて進める必要がある。

2つ目は**誤差と$\sqrt{x}$の比較**である。表の$10^1 \le x \le 10^8$のどの行を見ても、誤差$\lvert\operatorname{Li}(x)-\pi(x)\rvert$は$\sqrt{x}$より小さく収まっている。なぜここに平方根の指数$\frac{1}{2}$が現れるのか、まずは確率$p \in (0, 1)$で当たり（値$1$）、確率$1 - p$で外れ（値$0$）となる$0/1$のくじ$X \in \{0, 1\}$を$1$回引く計算から確かめよう。各値にその確率を掛けて足した平均（**期待値**）は$\mathbb{E}[X] := 1 \cdot p + 0 \cdot (1 - p) = p$である。平均$p$からのずれ$X - p$は、そのまま平均すると$(1 - p)p + (0 - p)(1 - p) = 0$と正負が打ち消し合うため、ずれの二乗$(X - p)^2$の平均（**分散**）を計算すると

$$
\begin{aligned}
\operatorname{Var}(X) &:= \mathbb{E}\bigl[(X - p)^2\bigr] \\
&= (1 - p)^2 p + (0 - p)^2 (1 - p) \\
&= p(1 - p)\bigl((1 - p) + p\bigr) = p(1 - p)
\end{aligned}
$$

となる。

次に、有限個（$N$個）のくじ$X_1, \dots, X_N \in \{0, 1\}$（各$X_n$の当たり確率を$p_n \in (0, 1)$とする）を足し合わせた有限和$S := \sum_{n=1}^N X_n$を考えると、期待値は$\mathbb{E}[S] = \sum_{n=1}^N p_n$である。さらに異なる番号$m \ne n$のくじが**独立**（どの結果の組も同時に起こる確率がそれぞれの確率の積になること）であれば、ずれの積$(X_m - p_m)(X_n - p_n)$の平均は$0$となって交差項が消えるため、$(S - \mathbb{E}[S])^2$の平均は各回の分散の和$\operatorname{Var}(S) = \sum_{n=1}^N p_n(1 - p_n)$になる。分散は「個数の二乗」の尺度になっているため、元の個数と同じ尺度で典型的なずれの大きさ（**標準偏差**）を測るには平方根$\sigma := \sqrt{\operatorname{Var}(S)}$をとる。これが独立な足し算の揺らぎに平方根が現れる理由である。

この計算を、1936年に**ハラルド・クラメール**（Harald Cramér）が導入したランダム模型（[`[Cra36]`](../references/bibliography.md#bib-cra36)）にならい、$x$以下の各整数$n \ge 3$が独立に確率$p_n = \frac{1}{\log n} \in (0, 1)$で選ばれる有限和$S(x) := 1 + \sum_{3 \le n \le x} X_n$（$\frac{1}{\log 2} > 1$のため$n = 2$は確定値$1$とする）に当てはめてみよう。期待値$\mathbb{E}[S(x)] = 1 + \sum_{3 \le n \le x} \frac{1}{\log n}$は$\operatorname{Li}(x)$との差が$x$によらない定数の範囲に収まり（有界な項を$O(1)$と書く）、$x \to \infty$で$\frac{x}{\log x}$との比が$1$に近づく（これを$\mathbb{E}[S(x)] \sim \frac{x}{\log x}$と書く）。一方、分散$\operatorname{Var}(S(x)) = \sum_{3 \le n \le x} p_n(1 - p_n)$では$p_n \to 0$より$\sum_{3 \le n \le x} p_n^2$の割合が消えるため、平方根をとった標準偏差は$\sqrt{x / \log x}$との比が$1$に近づき、$\sigma(x) \sim \sqrt{x / \log x}$となる<!--mn:mn-1-7-->。

::: margin mn-1-7 | 確率モデルの計算と注意 | 平方根をとった標準偏差は$\sqrt{x / \log x}$との比が$1$に近づき、$\sigma(x) \sim \sqrt{x / \log x}$となる
ここでは初期値の約束として$X_2 := 1$（確率$1$、分散$0$；原典の初期項の置き方とは定数差のみで比の極限は変わりません）とし、各整数$n \ge 3$に対して$\log n \ge \log 3 > 1$より$0 < p_n := \frac{1}{\log n} < 1$の確率で$1$、確率$1 - p_n$で$0$をとる独立なくじ$X_n \in \{0, 1\}$を考え、和$S(x) := 1 + \sum_{3 \le n \le x} X_n$をおきます。なお$m \ne n$のとき、$4$通りの組$(a, b) \in \{0, 1\}^2$の同時確率がそれぞれの確率の積に分かれるため、中心化した積の平均は$\bigl((1 - p_m)p_m + (-p_m)(1 - p_m)\bigr)\bigl((1 - p_n)p_n + (-p_n)(1 - p_n)\bigr) = 0 \cdot 0 = 0$と確かに消えます。

和の平均は$\mathbb{E}[S(x)] = 1 + \sum_{3 \le n \le x} \frac{1}{\log n}$です。$t \mapsto \frac{1}{\log t}$は$t \ge 2$で正かつ単調減少なので、$x \ge 3$に対して各整数$n \ge 3$での面積比較$\int_n^{n+1}\frac{dt}{\log t} \le \frac{1}{\log n} \le \int_{n-1}^n\frac{dt}{\log t}$を$3 \le n \le \lfloor x\rfloor$で足し合わせると、$\operatorname{Li}(x) - \int_2^3\frac{dt}{\log t} \le \sum_{3 \le n \le x}\frac{1}{\log n} \le \operatorname{Li}(x)$となります。したがって$1 - \int_2^3\frac{dt}{\log t} \le \mathbb{E}[S(x)] - \operatorname{Li}(x) \le 1$と差は定数の範囲に収まり（$\mathbb{E}[S(x)] = \operatorname{Li}(x) + O(1)$）、$\operatorname{Li}(x)$と$\frac{x}{\log x}$の比が$1$に収束すること（<!--ex:preface#exr-1-5|問題 {n}.5-->[問題 1.5](../exercises/ex01.md#exr-1-5)<!--/ex-->の解答末尾）から$\mathbb{E}[S(x)] \sim \frac{x}{\log x}$が得られます。

また分散は$\operatorname{Var}(S(x)) = \sum_{3 \le n \le x} p_n(1 - p_n) = \sum_{3 \le n \le x} p_n - \sum_{3 \le n \le x} p_n^2$です。任意の$\varepsilon > 0$に対し、$p_n = \frac{1}{\log n} \to 0$より$n > M$で$p_n < \varepsilon$となる整数$M \ge 3$をとって和を$n \le M$と$M < n \le x$に分けると、$0 \le \sum_{3 \le n \le x} p_n^2 \le \sum_{3 \le n \le M} p_n^2 + \varepsilon\sum_{3 \le n \le x} p_n$となります。右辺第1項は定数で$\sum_{3 \le n \le x} p_n \to \infty$（$x \to \infty$）なので、$\sum_{3 \le n \le x} p_n$で割った比は$x \to \infty$で$0$に収束します。ゆえに$\operatorname{Var}(S(x))$を$\sum_{3 \le n \le x} p_n$で割った比は$1$に収束し、$\operatorname{Var}(S(x)) \sim \sum_{3 \le n \le x} p_n \sim \frac{x}{\log x}$、したがって標準偏差$\sigma(x) := \sqrt{\operatorname{Var}(S(x))} \sim \sqrt{x / \log x}$が導かれます。

もっとも、実際の素数には「$2$より大きい偶数は素数でない」「$3$より大きい$3$の倍数は素数でない」といった決定論的な相関があるため、確率模型の直感と素数自身の数学的定理は厳格に区別する必要があります。
:::

$\sqrt{x / \log x}$と$\sqrt{x}$は対数因子の分だけ大きさが異なるが、対数因子を除いて$x$のべき乗の指数に注目すると$\frac{1}{2}$が現れる。もちろん実際の素数はくじ引きで決まるわけではなく、この確率模型はあくまで発見的な直感にすぎないが、決定論的な素数の世界でも誤差の上界が対数因子を除いて$x^{1/2}$のスケール以下に抑えられることを主張するのが、後述するリーマン予想なのである。

ただし注意しよう。上の表のような数値実験は私たちの直感を導く大切な道標ではあるが、**数学の証明の代わりには一切ならない**。どれほど巨大な一例や有限区間を確かめても、その先の数で振る舞いが覆る可能性は否定できないからである。実際、本書のオフセット付き対数積分$\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t}$では、小さな$x = 2, 3, 5, 7$において$\pi(x) > \operatorname{Li}(x)$（たとえば$\pi(2) = 1 > 0 = \operatorname{Li}(2)$）となったあと、$x \ge 8$からは表の$10^8$に至るまで一貫して$\pi(x) < \operatorname{Li}(x)$が続く。さらにコーシーの主値による対数積分$\operatorname{li}(x) = \operatorname{Li}(x) + \operatorname{li}(2)$（$\operatorname{li}(2) \approx 1.04516$）で比較すると、$x = 2$の時点から$\pi(2) = 1 < \operatorname{li}(2)$であり、$2 \le x \le 10^{19}$のすべての実数$x$で例外なく$\pi(x) < \operatorname{li}(x)$が成り立つことが証明されている（[`[But18]`](../references/bibliography.md#bib-but18)）。それにもかかわらず、1914年に**ジョン・エデンサー・リトルウッド**（J. E. Littlewood）は、$x \to \infty$において差$\pi(x) - \operatorname{li}(x)$と$\pi(x) - \operatorname{Li}(x)$の符号がいずれも無限回逆転する<!--mn:mn-1-8-->ことを証明の概略とともに発表した（[`[Lit1914]`](../references/bibliography.md#bib-lit1914)）。これが**リトルウッドの定理**であり、有限のデータだけを見て不等式を信じることの危うさを素数の世界は鮮烈に突きつける。

::: margin mn-1-8 | 数値実験の戒めとスキューズ数 | 差$\pi(x) - \operatorname{li}(x)$と$\pi(x) - \operatorname{Li}(x)$の符号がいずれも無限回逆転する
リトルウッド（[`[Lit1914]`](../references/bibliography.md#bib-lit1914)）は、ある定数$c > 0$が存在して、$\pi(x) - \operatorname{li}(x) > c\frac{\sqrt{x}}{\log x}\log\log\log x$となる任意に大きな$x$と、$\pi(x) - \operatorname{li}(x) < -c\frac{\sqrt{x}}{\log x}\log\log\log x$となる任意に大きな$x$がともに存在することを発表しました。振幅$\frac{\sqrt{x}}{\log x}\log\log\log x$は$x \to \infty$で$+\infty$へ発散するため、定数$\operatorname{li}(x) - \operatorname{Li}(x) = \operatorname{li}(2) \approx 1.04516$の差は十分大きな$x$での符号逆転に影響せず、$\pi(x) - \operatorname{Li}(x)$も無限回符号を変えます。

一方、「$x \ge 2$で初めて逆転が起きる場所」（**スキューズ数**）を議論する際は主値積分$\operatorname{li}(x)$を用います（オフセット付きの$\operatorname{Li}(x)$では$\operatorname{Li}(2) = 0 < 1 = \pi(2)$となり、$x = 2$ですでに$\pi(x) > \operatorname{Li}(x)$が成り立つためです）。主値積分$\operatorname{li}(x)$については、$2 \le x \le 10^{19}$の全範囲で$\pi(x) < \operatorname{li}(x)$が厳密に検証されている一方（Büthe [`[But18]`](../references/bibliography.md#bib-but18)）、初めて$\pi(x) > \operatorname{li}(x)$となる$x \ge 2$に対して無条件に証明されている上界は$e^{727.9513\dots} \approx 1.397 \times 10^{316}$付近です（Saouter–Trudgian–Demichel [`[STD15]`](../references/bibliography.md#bib-std15)）。
:::

<a id="fig-01-01"></a>
::: figure fig-01-01 対話型図解 1.2：ズームアウトする素数の階段と誤差の揺らぎ
上限$X$を$30$から$10^5$まで対数スケールで拡大・縮小し、階段関数$\pi(x)$が$\operatorname{Li}(x)$に吸い寄せられる様子と誤差$\operatorname{Li}(x)-\pi(x)$の$\sqrt{x}$スケールとの比較を観察する。
:::

なお、上の表と対話型図解では$8 \le x \le 10^8$で正の値として見やすいよう近似値から素数個数を引いた$\operatorname{Li}(x) - \pi(x)$を並べているが、以降の本文（<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の誤差項$E_\pi(x) := \pi(x) - \operatorname{Li}(x)$など）では実際の個数から近似値を引いた$\pi(x) - \operatorname{Li}(x)$を標準にとるため、図・表と本文では差の符号が逆になる。

::: tip ここを覚えておこう（後の章への伏線）：「比が1に近づく」ことと「差の上界」、そして片側評価という発想
この表の背後には、これから本書で取り組む**2つの段階の定理**が隠れています。

1. **比の極限（素数定理）**

   $\lim_{x\to\infty}\frac{\pi(x)}{\operatorname{Li}(x)} = 1$、すなわち$\pi(x)\sim \frac{x}{\log x}$が成り立つこと。1896年に**ジャック・アダマール**（Jacques Hadamard）と**シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de la Vallée Poussin）が独立に証明した大定理であり（[`[Had1896]`](../references/bibliography.md#bib-had1896)・[`[dlVP1896]`](../references/bibliography.md#bib-dlvp1896)）、本書では<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->で証明します。ただし先ほどの$x + x^{3/4}$の例で見た通り、「比が$1$に近づく」だけでは差$\pi(x)-\operatorname{Li}(x)$が$\sqrt{x}\log x$より大きく膨らむ可能性を否定できません。
2. **差の上界（リーマン予想との同値）と片側評価という発想**

   $\pi(x)-\operatorname{Li}(x) = O(\sqrt{x}\log x)$<!--mn:mn-1-9-->が成り立つこと、すなわち「ある所から先のすべての$x$について、差の絶対値が同じ定数倍の$\sqrt{x}\log x$以下にずっと抑えられる」ことです。これがなぜ1859年にリーマンが予想した「ゼータ関数のすべての非自明零点の実部が$\frac{1}{2}$であること」と完全に同値になるのかを<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->で証明します。

   ::: margin mn-1-9 | 漸近記号と上界の意味 | $\pi(x)-\operatorname{Li}(x) = O(\sqrt{x}\log x)$
   直前の$f(x) \sim g(x)$は比の極限$\lim_{x\to\infty} f(x)/g(x) = 1$（漸近同値）を表します。これに対し$f(x) = O(g(x))$（$g(x) > 0$）は、十分大きいすべての$x$に対してある絶対定数$C > 0$で$\lvert f(x)\rvert \le C g(x)$と**上から抑えられること（上界）**を意味し、誤差が常に$\sqrt{x}\log x$程度の大きさであり続けるという意味ではありません。これらの漸近記号の厳密な定義は<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->で導入します。
   :::

   リトルウッドの定理で見たように実際の差は正負の両側に振れるため、一見すると上からも下からも評価しなければ零点の位置は縛れないように思えます。ところが、境目$x$で鋭く打ち切る代わりに素数冪へ適切な重みを付け、その重みと評価する範囲に条件を整えると、**上からの片側評価だけ**から零点の位置を制限できることが分かります。なぜ片側だけで足りるのかという仕組みは<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->で証明し、滑らかな窓を通した素数冪和の基礎（<!--ref:mollifiers-smoothed-primes#sec-23-3|第{n}章 §{n}.3-->[第23章 §23.3](./ch23-mollifiers-and-smoothed-prime-sums.md#sec-23-3)<!--/ref-->、固定した窓が零点を取りこぼし得る条件の検算は<!--ex:smoothed-reduction#exr-43-1|第{n}章 問題 {n}.1-->[第43章 問題 43.1](../exercises/ex43.md#exr-43-1)<!--/ex-->）を経て、本論で使う2種類の片側帰着の正確な条件を<!--ref:smoothed-reduction#thm-43-1|第{n}章 §{n}.3 定理 {n}.1-->[第43章 §43.3 定理 43.1](./ch43-landau-theorem-and-smoothed-reduction.md#thm-43-1)<!--/ref-->（原版解説[`[Rub26]`](../references/bibliography.md#bib-rub26)の長い窓の経路）および<!--ref:quadratic-twist-reduction#sec-51-1|第{n}章 §{n}.1-->[第51章 §51.1](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-1)<!--/ref-->〜<!--ref:quadratic-twist-reduction#sec-51-4|§{n}.4-->[§51.4](./ch51-quadratic-twist-one-sided-reduction.md#sec-51-4)<!--/ref-->（短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の主経路）で確定します。
:::

---

<a id="sec-1-3"></a>
## §1.3 なぜゼータ関数なのか——1859年から2026年へ至る本書の登山地図

「素数の個数$\pi(x)$と対数積分$\operatorname{Li}(x)$の誤差が、対数因子を除いて$\sqrt{x}$のスケール以下に抑えられるか」という問いが、なぜ複素数の関数であるリーマンゼータ関数$\zeta(s)$の零点（値が$0$になる場所）へつながり、そこからどう素数へ戻ってくるのだろうか。後の章で学ぶ専門用語を並べる前に、大学初年次の微積分と複素数の計算だけで、その骨格となる**3つの仕組み**を自分の手で確かめてみよう。

1. **素数の掛け算から各自然数が一度だけ現れる**（<!--ch:zeta-euler..zeta-wall-->[第4章](./ch04-zeta-and-euler-product.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->）

   $\pi(x)$は素数を足し算の順に数えるため掛け算の分解と直接噛み合わない。そこで微積分の等比級数$\frac{1}{1 - r} = 1 + r + r^2 + r^3 + \cdots$（$\lvert r\rvert < 1$）を使い、たとえば実数$s > 1$（このとき$0 < 2^{-s} < 1,\ 0 < 3^{-s} < 1$）に対して素数$2$と$3$の因子だけを掛け合わせてみよう：

   $$
   \begin{aligned}
   &\frac{1}{1 - 2^{-s}}\cdot\frac{1}{1 - 3^{-s}} \\
   &\quad = \left(1 + \frac{1}{2^s} + \frac{1}{2^{2s}} + \cdots\right)\left(1 + \frac{1}{3^s} + \frac{1}{3^{2s}} + \cdots\right).
   \end{aligned}
   $$

   指数法則$a^{-s}b^{-s} = (ab)^{-s}$で展開して$\frac{1}{12^s}$の項を探すと、$12 = 2^2 \times 3$と分解されることから、左の括弧の$\frac{1}{2^{2s}}$と右の括弧の$\frac{1}{3^s}$を掛けた$\frac{1}{2^{2s}}\cdot\frac{1}{3^s} = \frac{1}{12^s}$として**ちょうど一度だけ**現れる。この積をすべての素数$p \in \mathcal{P}$へ広げたとき、「$2$以上の自然数の素因数分解が順序を除いてただ一通りであること」（<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->で証明する算術の基本定理）を示せば、すべての自然数$n \ge 1$の項$\frac{1}{n^s}$が係数$1$で一度ずつ揃う。これが18世紀に**レオンハルト・オイラー**（Leonhard Euler）が発見したオイラー積

   $$
   \zeta(s) = \sum_{n=1}^\infty \frac{1}{n^s} = \prod_{p \in \mathcal{P}} \frac{1}{1 - p^{-s}} \qquad (\operatorname{Re}(s) > 1)
   $$

   であり、$s = 2$では同じ和$\sum_{n=1}^\infty \frac{1}{n^2}$の値が円周率を含む$\zeta(2) = \frac{\pi^2}{6}$になることを<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->で別途求め、素数だけの無限積と円周率が結ばれる。

   さらに積の対数をとって微分すると$\frac{\zeta'(s)}{\zeta(s)}$になり、**さらに符号を反転させた**$-\frac{\zeta'(s)}{\zeta(s)}$では素数の「積」が正の重みをもつ素数冪の「和」へ変わって、左辺の**分母に$\zeta(s)$が現れる**。素数の和を積分で取り出すときに「分母$\zeta(s)$が$0$になる点（零点）」が主役として現れる出発点はここにある。ただし複素数$s = \sigma + it$（$\sigma, t \in \mathbb{R}$）に対して正の数$n$の複素べきを$n^{-s} := e^{-s\log n}$と定めるとき、上の級数と無限積がともに絶対収束して等号が成り立つのは実部$\operatorname{Re}(s) = \sigma > 1$の半平面に限られる。のちに$\zeta(s)$自体は$s \ne 1$なる全複素平面へ一意に延ばされるが、帯$0 < \operatorname{Re}(s) < 1$の内部で無限積の式をそのまま代入することはできない。
2. **関数等式の半回転と複素共役を合わせて直線$\operatorname{Re}(s) = \frac{1}{2}$の鏡映になる**（<!--ch:gamma-function..functional-equation-->[第12章](./ch12-gamma-function-and-reflection.md)〜[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->）

   リーマンは$\zeta(s)$を$s \ne 1$へ延ばしたうえで、階乗を連続へ広げたガンマ関数などの既知の因子を補って$s = 1$での発散（極）と負の偶数$s = -2, -4, \dots$での**自明な零点**（trivial zeros）をちょうど打ち消し、残る**非自明零点**（nontrivial zeros）だけをそのまま零点に持つ、全複素平面で複素微分可能な**整関数**（entire function）$\xi(s)$を完成させて対称性（関数等式）

   $$
   \xi(s) = \xi(1 - s)
   $$

   を導いた。$\operatorname{Re}(s) > 1$の無零点性だけでは零点を閉帯に絞れないが、右側の$\operatorname{Re}(s) > 1$ではオイラー積から$\zeta(s) \ne 0$（ゆえに$\xi(s) \ne 0$）が分かり、左側の$\operatorname{Re}(s) < 0$も完成した$\xi(s)$の対称性$\xi(s) = \xi(1 - s)$によって右側の$\operatorname{Re}(1 - s) > 1$へ移せるため、非自明零点はすべて閉帯$0 \le \operatorname{Re}(s) \le 1$の中に絞られる。

   ここで$s = \sigma + it$（$\sigma, t \in \mathbb{R}$）に対して変換$s \mapsto 1 - s$を計算すると$1 - s = (1 - \sigma) - it$となり、実部$\sigma$が$1 - \sigma$へ折り返されるだけでなく虚部（高さ）$t$の符号も反転する。つまり**関数等式の$s \mapsto 1 - s$だけでは点$s = \frac{1}{2}$を中心とする半回転**であり、同じ高さでの鏡映にはならない。

   ところが$\xi(s)$は実軸上で実数値をとる整関数であるため、複素共役$\overline{s} = \sigma - it$に対しても$\xi(\overline{s}) = \overline{\xi(s)}$が成り立つ（$\xi(s)$の整関数性とこれらの対称性の証明は<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->で行う）。したがって$\rho = \beta + i\gamma$（$\beta, \gamma \in \mathbb{R},\ \gamma \ne 0$）が非自明零点なら共役$\overline{\rho} = \beta - i\gamma$も零点であり、これに関数等式の$s \mapsto 1 - s$を組み合わせることで初めて、**同じ高さ$\gamma$での直線$\operatorname{Re}(s) = \frac{1}{2}$に関する鏡映**

   $$
   1 - \overline{\rho} = (1 - \beta) + i\gamma
   $$

   も零点になると分かる。もっとも、この対称性が保証するのは「もし$\beta \ne \frac{1}{2}$の零点があれば$\{\beta \pm i\gamma,\ (1 - \beta) \pm i\gamma\}$の$4$点組で現れる」ことまでであり、左右対称な組のまま直線$\operatorname{Re}(s) = \frac{1}{2}$から外れる可能性は対称性だけでは排除できない。
3. **一対の零点が作る波では実部$\beta$がべき$x^\beta$を決め、$\beta = \frac{1}{2}$で$\sqrt{x}$が現れる**（<!--ch:explicit-formula..riemann-prime-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->）

   では、零点の位置がどうやって素数の個数へ戻るのだろうか。$x$以下の素数冪$p^k\ (k \ge 1)$ごとに重み$\log p$を足す階段関数が<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の$\psi(x)$であり、$-\frac{\zeta'(s)}{\zeta(s)}$の複素積分が返すのは、元の$\pi(x)$ではなく、跳びの点を左右の平均にした$\psi_0(x)$である（<!--ch:perron-distributions..explicit-formula-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)〜[第27章](./ch27-explicit-formula-and-spectrum.md)<!--/ch-->；たとえば$x = 8 = 2^3$では$\psi(8)$が跳び$\log 2$をそのまま足すのに対し、$\psi_0(8)$はその半分の$\frac{1}{2}\log 2$だけを足す）。リーマンの原論文の着想（そこで扱われた別の重みの階段と$\psi_0(x)$の違いは<!--ch:riemann-1859-->[第28章](./ch28-reading-riemann-1859.md)<!--/ch-->で区別する）を受け、**ハンス・フォン・マンゴルト**（Hans von Mangoldt）がこの重み付き階段$\psi_0(x)$に対して証明した明示公式（[`[Man1895]`](../references/bibliography.md#bib-man1895)、第IV部〜第V部で導出）では、主項$x$からのずれの中に各非自明零点$\rho$からの項$-\frac{x^\rho}{\rho}$が現れる。

   $x > 1$とし、共役な非自明零点の一対$\rho = \beta + i\gamma$と$\overline{\rho} = \beta - i\gamma$（$\gamma > 0$）についてオイラーの公式$e^{i\theta} = \cos\theta + i\sin\theta$で$x^\rho$を計算すると、$x = e^{\log x}$より

   $$
   \begin{aligned}
   x^\rho &= e^{(\beta + i\gamma)\log x} \\
   &= x^\beta\bigl(\cos(\gamma\log x) + i\sin(\gamma\log x)\bigr)
   \end{aligned}
   $$

   である。括弧内の絶対値は$\sqrt{\cos^2(\gamma\log x) + \sin^2(\gamma\log x)} = 1$だから、虚部$\gamma$は$\log x$に沿う振動の周期を決める一方で$\lvert x^\rho\rvert$を変えず、$\lvert x^\rho\rvert = x^\beta$となる。ただし項$-\frac{x^\rho}{\rho}$には分母$\rho$があるため、共役な一対を合わせた実数の波$-\bigl(\frac{x^\rho}{\rho} + \frac{x^{\overline{\rho}}}{\overline{\rho}}\bigr) = -2\operatorname{Re}\bigl(\frac{x^\rho}{\rho}\bigr)$を上から抑える振幅$\frac{2}{\lvert\rho\rvert}\,x^\beta$では、$\gamma$は各項の係数$\frac{1}{\lvert\rho\rvert}$（一対の和では$\frac{2}{\lvert\rho\rvert} = \frac{2}{\sqrt{\beta^2 + \gamma^2}}$）に効き、$x$を大きくしたときの増大度は**指数**$\beta$（べき$x^\beta$）が決める。たとえば$x = 10^4$でべき$x^\beta$を比べると、$\beta = \frac{1}{2}$なら$x^{1/2} = \sqrt{10^4} = 100$であるのに対し、$\beta = \frac{3}{4}$なら$x^{3/4} = (10^4)^{3/4} = 1000$と$10$倍（数表の$x = 10^8$では$10^4$と$10^6$で$100$倍）に広がる。これが一対の波で実部$\beta = \frac{1}{2}$と$\sqrt{x}$が結びつく仕組みである。

   もちろん、**この一対の波だけで全体の誤差は決まらない**。非自明零点は無限個あり、単純な無限和の収束を見るだけでは誤差評価は出ないため、零点の和を有限の高さで打ち切って残りの誤差と合わせて評価する必要がある。<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->ではこの有限打ち切りによって、すべての非自明零点で$\beta = \frac{1}{2}$ならば重み付き階段で$\psi(x) - x = O\bigl(\sqrt{x}\,(\log x)^2\bigr)$、そこから$p^2, p^3, \dots$の寄与を除き重み$\log p$を外した元の個数で$\pi(x) - \operatorname{Li}(x) = O(\sqrt{x}\log x)$が成り立つことを示し、逆にその誤差上界から「ほかの無数の波と打ち消し合って$\beta > \frac{1}{2}$の零点が隠れることはない」ことも証明して両方向の同値性を確定する。ただし素数定理を導く<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->の無零点領域の評価では、高さとともに境界から押し返せる幅が縮んでしまい、$\operatorname{Re}(s) = \frac{1}{2}$までは届かない。

初読の段階では、いま手を動かして確かめた3点——「素数ごとの因子の積から$12$のような各自然数の項が一度だけ出ること」「$s \mapsto 1 - s$の半回転と複素共役を合わせて直線$\operatorname{Re}(s) = \frac{1}{2}$での鏡映になること」「零点$\rho = \beta + i\gamma$に対する$\lvert x^\rho\rvert = x^\beta$から実部$\beta = \frac{1}{2}$と$\sqrt{x}$が結びつくこと」——さえ掴めていれば十分である。

<!--ch:prologue-->[序章](./ch00-prologue.md)<!--/ch-->の次の「定理のつながり」の図では、全体像を見渡せる。ここでは、先の章で迷ったときに部ごとの問いを引けるよう、続く**17の部**（第XVII部末尾の<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->を含む）と、標準的専門書への架け橋となる<!--ch:appendix-->[巻末補遺](./appendix.md)<!--/ch-->を案内する。後の章でそのつど基礎から定義する用語も現れるため、**今は覚えず後で戻って読めばよい**。初読ならここで「$\pi(12)$が数え飛ばした$12$に、どんな素数の情報が残るか」という問いを持って<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->へ進んでほしい。

**第1の流れ：素数の誤差を零点の問いへ移し、古典論の到達点と同値性を見極める（第I部〜第V部）**

- **第I部　数えるものを選ぶ**（<!--ch:preface..zeta-wall-->[第1章](./ch01-preface.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->）

  素数だけを$1$個ずつ数えると飛ばされる$12 = 2^2 \times 3$のような合成数から、素数の情報を拾って$\zeta(s)$と結ぶにはどうすればよいだろうか。素数の冪にも対数の重みを付けた階段を作れば級数と直結できるが、<!--ch:zeta-wall-->[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->のように実軸上の極限$s \to 1+$で重み付き平均を見ても、各$x$における主項からの誤差を直ちに押さえることはできない。
- **第II部　複素関数の零点を読む**（<!--ch:complex-powers..infinite-products-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->）

  変数を複素数へ広げると、領域の境界を一周積分するだけで内部の零点（値が$0$になる点）を数え、関数を積に戻せるのはなぜだろうか。複素微分と線積分の基礎から$\sin\pi z$でその仕組みを確かめると、$\operatorname{Re}(s) > 0$（$s \ne 1$）まで一意に延ばした$\zeta(s)$に同じ方法を使うには、$\operatorname{Re}(s) \le 0$を含む全平面への延長や極の解消がまだ足りないことに気づく。
- **第III部　ゼータの対称性と零点**（<!--ch:gamma-function..zeros-->[第12章](./ch12-gamma-function-and-reflection.md)〜[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）

  ガンマ関数を補って$\zeta(s)$を全平面へ延ばし、直線$\operatorname{Re}(s) = \frac{1}{2}$を鏡とする対称性を導けば、零点はすべてその線の上に並ぶと言えるだろうか。左右対称な組のまま線から外れる配置もあり得るため、零点の総数を数えても「すべてが直線上にある」とは決まらず、零点が素数の階段をどう揺らすかもまだ分からない。
- **第IV部　滑らかな窓で階段を戻す**（<!--ch:improper-integrals-fubini..weil-explicit-formula-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第25章](./ch25-weil-smoothed-explicit-formula.md)<!--/ch-->）

  零点という「波のリスト」から、素数の階段を逆算で復元するにはどうすればよいだろうか。積分の順序交換を正当化し、階段の角を滑らかな窓で丸めれば素数冪の和を絶対収束する零点の波の和で表せるが、窓を外して鋭い段差そのものに戻そうとすると零点の無限和は絶対収束せず、高さについて対称に打ち切った極限として初めて収束する。
- **第V部　鋭い階段と古典論の到達点**（<!--ch:perron-distributions..zero-free-classical-wall-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）

  波を有限の高さで打ち切って誤差を抑えれば、鋭い階段と素数の誤差はどこまで捉えられるだろうか。1859年リーマン原論文の読解と素数定理（<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->）を経て、**<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->でリーマン予想と素数誤差の平方根評価が両方向に同値であること**を証明するが、$s = 1$の近くから零点を押し返す古典的な不等式では$\operatorname{Re}(s) = \frac{1}{2}$に届かない壁も見えてくる。

**第2の流れ：有限体上の曲線で平方根誤差を作り、整数における片側帰着の条件を確定する（第VI部〜第IX部）**

- **第VI部　有限体で素数を数え直す**（<!--ch:polynomial-rings..frobenius-function-field-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）

  整数の壁へ挑む前に、平方根誤差を自分の手で確かめられる「有限の模型」を作れないだろうか。$4$で割った余りでは$0$以外の元$2$にも逆元がないという失敗から、$0$以外のすべての元で割れる有限個の世界（有限体）を作り、これ以上割れない多項式を素数の仲間として数えるが、この単純な模型にはまだ未知の零点の大きさを抑える難所が現れない。
- **第VII部　曲線で平方根誤差を作る**（<!--ch:curve-models-zeta..stepanov-->[第36章](./ch36-curves-and-closed-points.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）

  $2$以外の素数をもとにした奇標数の有限体の上で、$1$次以上の式の$2$乗で割り切れない無平方かつ正次数の多項式$f(x)$が定める曲線$y^2 = f(x)$の点を数えると、主項からのズレを平方根のスケールで抑えられるだろうか。曲線の解で何度も$0$になる補助多項式を組む**ステパノフ法**（Stepanov's method）でこの曲線のリーマン予想を証明できるが、多項式の次数で零点の個数を縛る決め手は整数$\mathbb{Z}$にはそのまま移せない。
- **第VIII部　正値性と素数の分布**（<!--ch:landau-positivity..primes-in-progressions-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第47章](./ch47-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->）

  素数の誤差は正負の両側に揺れるのに、重み付きの和を**上からしか抑えられないとき、なぜ零点の位置を縛れるのだろうか**。項の符号が揃う性質から片側評価で足りる理由を示し、割る数（法）と互いに素な余りごとに素数が無限にあることも証明するが（たとえば$4$で割って$2$余る素数は$2$だけである）、余りごとに素数を分けられただけでは誤差を平方根まで抑える保証は得られない。
- **第IX部　ひねった和に目標を移す**（<!--ch:gauss-sums-functional-eq..quadratic-twist-reduction-->[第48章](./ch48-gauss-sums-and-functional-equation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）

  $\zeta(s)$のリーマン予想と、ディリクレ$L$関数に対する同様の主張である**一般化リーマン予想**（generalized Riemann hypothesis; GRH）を合わせて示し、すべての非自明零点を直線$\operatorname{Re}(s) = \frac{1}{2}$へ閉じ込めるには、どんな素数の和をどこまで上から抑えれば十分だろうか。法と互いに素な余りごとの素数を扱うディリクレ$L$関数の対称性を整えたうえで、**<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->では特定の余りと符号でひねった素数冪の和について、十分大きいすべての実数$x$で示すべき片側上界の条件を確定する**が、今度はその上界を実際に作り出す手段が問われる。

**第3の流れ：数体と格子の対称性から独立な像を選び、体積の上限と分母を払う手間の合計を下から押さえて<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の条件を満たす（第X部〜第XV部）**

- **第X部　数体で素数を分ける**（<!--ch:number-fields..hecke-l-functions-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）

  <!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の和に現れる素数を、単なる余りではなく「広げた数の世界（たとえば虚数単位$i$を加えた世界）でさらに割れるか、割れないまま残るか」の違いで読み直せないだろうか。広げた数の世界（数体）とそのゼータ・ヘッケ$L$関数で素数を役割ごとに仕分けるが、割れないまま残る素数の性質をどうやって大きさの比較へ変えるかが次に残る。
- **第XI部　格子から係数を取り出す**（<!--ch:lattice-poisson-theta..lattice-theta-poincare-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）

  平面や空間に規則正しく並んだ点（格子）を距離ごとに数えて波の式にまとめると、なぜ内積をとるだけで欲しい$1$つの係数を抜き出せるのだろうか。波の対称性から関数空間が有限次元に縛られる仕組みを確かめるが、高次元の格子をいくつも束ねるとき、対称性の多い格子を他と同じ重みで$1$回ずつ数えてよいのかという問いが生じる。
- **第XII部　格子の対称性と内積**（<!--ch:hermitian-lattices..mass-inner-product-theta-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）

  距離が正に定まる格子について、どの素数で見ても同じ形に見える仲間が有限種類に収まり対称性も有限個になることを確かめ、その個数で重みを調整すれば、有限個の格子の集まりでどんな内積が作れるだろうか。こうして有限個の格子の上の関数と連続的な波を結ぶ舞台が整うが、そこから素数ごとの「割り切れやすさ」を引き出す操作がまだ足りない。
- **第XIII部　可除性の得と損**（<!--ch:cm-theta-behrend..admissible-data-scales-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）

  第VII部の補助多項式の代わりに格子の波を何回も微分した値を使えば、第X部で割れないまま残った素数で何度も割り切れる性質を取り出せるだろうか。高階の微分で大きな「割り切れやすさ」の利得が生まれる一方、選ぶ点の座標が重なると利得が消えてしまうため、衝突を抑える配置を工夫しても、取り出した矢印たちが潰れずに残るかはまだ分からない。
- **第XIV部　独立な像と体積の上限**（<!--ch:theta-kernels-seesaw..gram-upper-bound-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）

  **同じ向きの矢印ばかりではいくら長くても面積や体積を作れない**ように、格子から写した矢印（ベクトル）たちが独立な向きを張ることはどう保証できるだろうか。平均とばらつきの評価で独立な矢印の本数を確保し、短い矢印に選び直して「素数で割り切れる分」をくくり出すと箱の体積を素数和つきの式で**上から**抑えられるが、体積が$0$に近づき得る限り素数和はまだ縛れない。
- **第XV部　体積の下限から零点へ**（<!--ch:doubling-rallis..grh-rh-completion-->[第76章](./ch76-doubling-method-and-rallis-formula.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）

  第XIV部と同じ矢印を送った先で体積を測り、すべての測り方に共通の上限と分母を払う手間を合わせると、それ以上は小さくできない理由があるだろうか。まず、送った先でも体積が$0$にならないことを確かめる。次にヘッケ$L$関数の値を使ってこの共通の上限と分母を払う手間の合計を下から押さえ、第XIV部の上からの評価と突き合わせて<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の条件を達成する。こうして文献の諸定理とあわせ、**<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->でディリクレ$L$関数のGRHとその法$1$の場合にあたる$\zeta(s)$のリーマン予想を導き**、<!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->から素数の誤差評価へ戻るが、計算機が検査した形式証明がこの主張と本当に一致するかが次に残る。

**第4の流れ：証明の版と形式検証の意味を確かめ、素数の問いへ帰る（第XVI部〜第XVII部）**

- **第XVI部　証明の版と検証**（<!--ch:original-main-inequality-cells..verification-stages-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->）

  計算機が膨大なコードを検査して「証明が通った」と出力したとき、検査された式が私たちの考えたリーマン予想そのものであることや、人間の理解・論文査読・懸賞問題の認定との違いはどう確かめればよいだろうか。長い窓の別経路とも比べながら命題の定義と使用公理を確かめ、計算機による**形式検証**（formal verification）の完了と、人間が読める形への書き直しや学術誌の査読・懸賞問題の正式認定とが別々の段階にあること<!--mn:mn-1-10-->を切り分けたうえで、元の素数の問いへ立ち返る。

  ::: margin mn-1-10 | 検証区分の整理 | 人間が読める形への書き直しや学術誌の査読・懸賞問題の正式認定とが別々の段階にあること
  2026年12月15日時点の状況は、対象と各段階を厳密に区別して把握する必要があります。まず2026年11月20日の原版**形式証明の公開**（[`[Alp26]`](../references/bibliography.md#bib-alp26)）、翌11月21日の原版に対する**公式Lean 4カーネルによる機械検証**（[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)・[`[LeanComm26]`](../references/bibliography.md#bib-leancomm26)）、および11月25日公開の短縮版（[`[Ser26]`](../references/bibliography.md#bib-ser26)）と原版のそれぞれに対する**独立した証明チェッカーによる検証**（[`[Sut26]`](../references/bibliography.md#bib-sut26)）は完了しています。

  これとは別に、**人間が読める形への書き直しと数学的検証**（原版・短縮版それぞれの解説を進めるMichael Rubinstein の資料[`[Rub26]`](../references/bibliography.md#bib-rub26)や、原版の主要ステップを逆向きに辿ったLeonidas Askianakis の構造監査[`[Ask26]`](../references/bibliography.md#bib-ask26)など）は進行中ですが、**学術誌での論文査読**や出版の完了は確認されていません。さらに**クレイ数学研究所**（CMI）による**ミレニアム懸賞問題の正式認定**・賞金授与は別の段階であり、2026年12月4日の声明でも計算機による形式検証と人間による数学的理解・規定上の要件とを区別したうえで、正式認定はまだ行っていません（[`[CMI26]`](../references/bibliography.md#bib-cmi26)）。詳細は「[参考文献 §C](../references/bibliography.md#sec-bib-c)」を参照してください。
  :::
- **第XVII部　素数の問いに帰る**（<!--ch:unconditional-consequences..least-nonresidue-primality,epilogue-->[第87章](./ch87-consequences-for-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)・[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）

  文献の諸定理を入力とした<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->の結論（$\zeta(s)$のリーマン予想とディリクレ$L$関数のGRH）を使うと、最初の「素数を数える問い」に戻ったとき何がどこまで分かり、それでも何が届かないまま残るのだろうか。**<!--ch:unconditional-consequences..least-nonresidue-primality-->[第87章](./ch87-consequences-for-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->で固定した法と互いに素な余りごとの素数や固定した$2$次体で素数にあたる素イデアルの冪を対数因子つきの平方根誤差で数え直し、円分体の部分体（$\mathbb{Q}$上の有限アーベル拡大）のデデキントゼータ関数についても$0 < \operatorname{Re}(s) < 1$の零点の実部がすべて$\frac{1}{2}$と分かることを確かめたうえで**、隣り合う平方数の間の素数といった短い区間の壁や奇合成数を判定する小さな証人の上界を見極め、<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->で非アーベルな数体を含む後続研究の射程と双子素数予想などの未解決問題を展望する。

なお、本書ではルベーグ積分を前提とせず、<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->や<!--ch:improper-integrals-fubini..mollifiers-smoothed-primes-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->で使う広義積分と極限の交換定理も本編の中で基礎から証明する。一方で、第VII部で扱う曲線の滑らかなモデルと種数（[`[Poo06]`](../references/bibliography.md#bib-poo06)）や合同ゼータ関数の有理性・関数等式（[`[Han96]`](../references/bibliography.md#bib-han96)）、第IX部・第XIII部〜第XV部で同時非消滅や補助データの存在、内積・平均・大きさの評価を入力として借りる箇所（[`[Alp26]`](../references/bibliography.md#bib-alp26)・[`[Ser26]`](../references/bibliography.md#bib-ser26)）、および第XVII部の応用などでは、そのつど出典・仮定・適用範囲を本文中で明示し、<!--ch:appendix-->[巻末補遺](./appendix.md)<!--/ch-->では初等的な定義と一般的な専門書の標準的定義との対応を解説する。

広大な登山地図を見渡したところで、もう一度足元の小さな数へ立ち返ろう。$1$から$12$までの自然数を並べると、素数は$2, 3, 5, 7, 11$の$5$個であり、素数計数関数$\pi(12) = 5$はこの$5$個だけを数えて最後の$12$を数え飛ばしてしまう。しかし掛け算の目で見直せば、その数え飛ばした$12$の中にも$2$や$3$といった素数が隠れている。数を掛け算で素数へ分解するとき、そこにはどんな規則があり、それを素数を数えることへどう結びつけられるのだろうか。続く<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->では、この$12$という一つの数から最初の一歩を踏み出す。

---

<a id="sec-1-4"></a>
## §1.4 演習問題

---

<a id="col-01-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――ユークリッド『原論』の構成と、1849年エンケ宛書簡にみるガウスの素数表計算
#### 1. ユークリッドは「背理法」ではなく「有限リストを広げる手続き」を書いた

ユークリッドの定理（<!--ref:preface#thm-1-1|定理 {n}.1-->[定理 1.1](#thm-1-1)<!--/ref-->）は現代ではよく「素数が有限個と仮定して矛盾を導く背理法」として紹介される。しかし紀元前300年頃の『原論』第9巻命題20（[`[Euc]`](../references/bibliography.md#bib-euclid)）を実際に読むと、ユークリッドは「任意に与えられた有限個の素数$A, B, C$に対して、それらで割り切れる最小の数（最小公倍数$\operatorname{lcm}(A, B, C)$）に単位$1$を加えれば、必ずそれ以外の新しい素数が見つかる」という**構成的な手続き**として記述している。相異なる素数の最小公倍数は積$ABC$に等しいため、この構成は現代の教科書や本節の証明で積$p_1\cdots p_k + 1$を用いる方法と数学的に同じ内容である。つまり、「すべてを仮定して壊す」のではなく、「どんな袋を持ってきても、その外側に新しい原子を1つ作り出せる」という発想だった。

#### 2. ガウスはなぜ$1/\log x$に気づいたのか（1849年エンケ宛書簡の証言）

素数の個数$\pi(x)$が$\operatorname{Li}(x)$に近いという洞察をガウスがどのように得たかについては、後世に「15歳のときに対数表の余白に記した」という有名な**伝承**が語られてきた。しかし一次資料として確実に確認できるのは、72歳になったガウスが天文学者**ヨハン・フランツ・エンケ**（Johann Franz Encke）に宛てた1849年12月24日付の書簡（[`[Gau1849]`](../references/bibliography.md#bib-gauss1849)）であり、この手紙は『ガウス全集』第2巻に収録されている。

その書簡の中でガウスは、1792〜1793年頃から素数の頻度に関心を持ち、数表を使って長さ$1000$の区間ごとに素数を数え始め、最初の$100$万までに残っていた空白をゴルトシュミット（Goldschmidt）が補ったのち、以後も表を使って$300$万まで集計した経緯を回想している。こうして素数の密度がおよそ$1/\log x$で減っていくという法則を経験的に掴み、積分$\int \frac{dt}{\log t}$による近似へ至ったのである（現在の読者の計算例として見ると、$100$万付近では長さ$1000$の区間あたりの素数個数が$\frac{1000}{\log(10^6)} \approx 72.38$の前後になる、という対応が直感的に確かめられる）。

さらに同じ書簡の後半でガウスは、エンケの知らせを受けて確認したルジャンドル『数論試論』第2版（1808年、[`[Leg1798]`](../references/bibliography.md#bib-legendre)）の近似式$\frac{x}{\log x - 1.08366}$にも言及している（なお、1798年の初版では一般形$\frac{x}{A\log x + B}$が論じられ、具体的な定数$1.08366$が導入されたのは1808年の第2版である）。ガウスは積分近似$\int \frac{dt}{\log t}$とのずれを比較するとともに、当時の集計値に式$\frac{x}{\log x - A}$を一致させる$A$の値も算出して突き合わせた。当時の集計に基づくこの$A$は上限の取り方によって上下しており、$1.08366$より大きい点もあって単調ではない。そしてガウス自身は、さらに先へ進んだときの$A$の平均的な減少傾向と極限について「それについて私はいかなる推測もあえてしない（*darüber wage ich keine Vermuthung*）」と慎重に推測を留保している。

現代数学の言葉で正確な素数個数$\pi(x)$に対して整理すれば、動いていくのはルジャンドルの固定定数$1.08366$そのものではなく、可変量$A(x) := \log x - \frac{x}{\pi(x)}$である。そして$\lim_{x \to \infty} A(x)$が存在するならばその極限値が$1$に限られることは同時期にチェビシェフが証明し（[`[Che1850]`](../references/bibliography.md#bib-che1850)）、実際に$\lim_{x\to\infty} A(x) = 1$が成り立つことは単なる素数定理$\pi(x) \sim \frac{x}{\log x}$だけでは足りず、<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->の部分和分と<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の$\operatorname{Li}(x)$の展開、さらに後半の誤差項つき素数定理$\pi(x) = \operatorname{Li}(x) + o\bigl(x/(\log x)^2\bigr)$から$\pi(x) = \frac{x}{\log x}\bigl(1 + \frac{1}{\log x} + o(1/\log x)\bigr)$が導かれることで従う。粘り強い数表の集計と、慎重な数値比較が結びついた一次資料の証言である。
:::
