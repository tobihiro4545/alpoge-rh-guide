# 第<!--chnum:preface-->1<!--/chnum-->章 なぜ数学者は素数に惹かれるのか

$1, 2, 3, 4, 5, \dots$と続く自然数は、私たちが最も慣れ親しんできた数である。足し算の視点に立てば、$1$を次々に足していくだけで自然数は順番に作られる。一方、掛け算の視点に立つと、$6 = 2 \times 3$や$12 = 2 \times 2 \times 3$のように、数をそれ以上細かく割れない素数へと分解できる。つまり$2$以上のすべての自然数は、素数という基本部品から組み立てられている。

数の性質を深く知りたいと願う数学者にとって、その基本部品である素数の性質をまず解き明かしたくなるのは当然だろう。とりわけ、素数の現れ方に明快な規則が見つかれば、数の世界の見通しが一気に開けるのだから、これほど嬉しいことはない。ところが実際には、古代ギリシアで素数の探求が始まってから2000年以上経った今も、多項式のように簡潔な式で素数だけを順番に生み出したり、実質的な素数判定の手間なしに次の素数が**いつ、どこに現れるのか**を直接計算したりできる実用的な公式は知られていないのである。

だからといって、素数はただ無秩序に散らばっているわけではない。個々の素数がいつ現れるかは捉えがたいのに、「ある数までに素数が何個現れたか」を数え、何万、何億というスケールで遠目から眺めると、その増え方はまるで精密な設計図に従うかのように1本の滑らかな曲線にピタリと寄り添う。近くでは気まぐれに見えるのに、遠くでは驚くほど美しい秩序が浮かび上がる。この「ミクロのカオスとマクロの秩序」が数学者を惹きつけてやまない素数の魅力であり、その秘密を解く鍵が**リーマンゼータ関数**（Riemann zeta function）である。そして、素数分布における誤差の限界を言い当てた命題こそが、1859年に**ベルンハルト・リーマン**（Bernhard Riemann）が短い論文（[`[Rie1859]`](../references/bibliography.md#bib-rie1859)）に記した**リーマン予想**（Riemann hypothesis）にほかならない。

167年にわたり数学界最大の難問であり続けたこの予想は、2026年11月、**レヴェント・アルポゲ**（Levent Alpöge）らによる形式証明の公開と計算機による検証の完了によって歴史的な転換点を迎えた。現在も人間が読める形への書き直しと数学的検証が進められているこの証明の頂まで、本書は大学初年次の微積分・線形代数・集合と位相だけを出発点とし、必要な道具はそのつど基礎から組み立てながら、読者が数式を一行ずつ自分の手で追って登り切るための専門書である。1859年のリーマン原論文の読解から、2026年の証明の核心と形式検証の意味まで、論理の飛躍なく一歩ずつ辿っていく。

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

また式中の$d \mid n$は「$n = dk$となる整数$k$が存在する（$d$が$n$を割り切る）」ことを表します。$a \mid p$かつ$p \mid n$なら積の結合法則より$a \mid n$が成り立ち、次の定理 1.1 の差$q \mid (N - M)$も同様に因数分解から従います。
:::

もし$p$が合成数であれば、$1 < a < p$かつ$a \mid p$を満たす自然数$a$が存在する。このとき$a \mid p$かつ$p \mid n$から$a \mid n$が成り立つため$a \in D_n$となるが、これは$p$が$D_n$の最小元であることに矛盾する。よって$p$は素数であり、$p \mid n$を満たす。$\blacksquare$

ここではまだ素因数分解の一意性すら使っていない<!--mn:mn-1-3-->が、この補題だけで素数の無限性が直ちに証明できる。

::: margin mn-1-3 | 論理構造 | まだ素因数分解の一意性すら使っていない
補題 1.1 で示したのは「どんな$n \ge 2$にも**少なくとも1つ**素因数が存在すること」だけです。

分解が順番を除いてただ1通りに決まること（算術の基本定理）は<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->でユークリッドの補題から証明しますが、ユークリッドの定理自体はそれよりずっと弱い仮定だけで完結します。
:::

<a id="thm-1-1"></a>
> **定理 1.1（ユークリッドの定理）**
> 素数は無数に存在する。すなわち、素数からなる任意の有限集合$S \subset \mathcal{P}$に対しても、$S$に含まれない新たな素数が必ず存在する。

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

小さな数を見てみると、$(3,5)$、$(5,7)$、$(11,13)$、$(17,19)$、$(29,31)$、$(41,43)$のように差が$2$しか離れていない**双子素数**（twin primes）が頻繁に顔を出す。差が$2$の素数の組が無限に存在するかという**双子素数予想**（twin prime conjecture）は、現代でも未解決の難問である。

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

1つ目は**$\operatorname{Li}(x)$の圧倒的な精度**である。$1$億（$10^8$）までの素数は$5,761,455$個あるが、$\frac{x}{\log x}$が約$33$万個もずれているのに対し、$\operatorname{Li}(x)$とのズレはわずか**$753$個**（相対誤差$0.013\%$程度）にすぎない。

2つ目は**誤差と$\sqrt{x}$の比較**である。表の$10^1 \le x \le 10^8$のどの行を見ても、誤差$\lvert\operatorname{Li}(x)-\pi(x)\rvert$は$\sqrt{x}$より小さく収まっている。なぜここに平方根の指数$\frac{1}{2}$が現れるのか、その直感を与える発見的な確率模型として、1936年に**ハラルド・クラメール**（Harald Cramér）が導入したランダム模型（[`[Cra36]`](../references/bibliography.md#bib-cra36)）を見てみよう。$\frac{1}{\log 2} \approx 1.4427 > 1$は確率にならないため$n = 2$は確定的に選ばれるものとし、$n \ge 3$の各整数が独立に確率$p_n = \frac{1}{\log n} \in (0, 1)$で選ばれる模型を考える。$x$以下で選ばれる個数を$S(x)$とおくと、期待値の線形性から期待値は$\mathbb{E}[S(x)] = \operatorname{Li}(x) + O(1) \sim \frac{x}{\log x}$となり、独立な確率変数の分散の加法性から標準偏差は$\sigma(x) \sim \sqrt{x / \log x}$となる<!--mn:mn-1-7-->。$\sqrt{x / \log x}$と$\sqrt{x}$は対数因子の分だけ漸近的なオーダーが異なるが、対数因子を無視して$x$のべき乗の指数に注目すると$\frac{1}{2}$が現れる。もちろん実際の素数はサイコロを振って決まるわけではなく、この確率模型はあくまで発見的な直感にすぎないが、決定論的な素数の世界でも誤差の上界が対数因子を除いて$x^{1/2}$のスケール以下に抑えられることを主張するのが、後述するリーマン予想なのである。

::: margin mn-1-7 | 確率モデルの計算と注意 | 独立な確率変数の分散の加法性から標準偏差は$\sigma(x) \sim \sqrt{x / \log x}$となる
クラメール模型では$X_2 := 1$（確率$1$、分散$0$）とし、各整数$n \ge 3$に対して$\log n \ge \log 3 > 1$より$0 < p_n := \frac{1}{\log n} < 1$を成功確率とする独立な（ただし同一分布ではない）ベルヌーイ確率変数$X_n \in \{0, 1\}$を考え、和$S(x) := 1 + \sum_{3 \le n \le x} X_n$をおきます。

**期待値の線形性**から$\mathbb{E}[S(x)] = 1 + \sum_{3 \le n \le x} \frac{1}{\log n}$です。$t \mapsto \frac{1}{\log t}$は$t \ge 2$で正かつ単調減少なので、$x \ge 3$に対して各整数$n \ge 3$での不等式$\int_n^{n+1}\frac{dt}{\log t} \le \frac{1}{\log n} \le \int_{n-1}^n\frac{dt}{\log t}$を$3 \le n \le \lfloor x\rfloor$で足し合わせると、$\operatorname{Li}(x) - \int_2^3\frac{dt}{\log t} \le \sum_{3 \le n \le x}\frac{1}{\log n} \le \operatorname{Li}(x)$となります。したがって$\mathbb{E}[S(x)] = \operatorname{Li}(x) + O(1)$であり、$\operatorname{Li}(x) \sim \frac{x}{\log x}$（<!--ex:preface#exr-1-5|問題 {n}.5-->[問題 1.5](../exercises/ex01.md#exr-1-5)<!--/ex-->の解答末尾）より$\mathbb{E}[S(x)] \sim \frac{x}{\log x}$が得られます。

また**独立な確率変数の分散の加法性**から$\operatorname{Var}(S(x)) = \sum_{3 \le n \le x} p_n(1 - p_n) = \sum_{3 \le n \le x} p_n - \sum_{3 \le n \le x} p_n^2$です。任意の$\varepsilon > 0$に対し、$p_n = \frac{1}{\log n} \to 0$より$n > M$で$p_n < \varepsilon$となる整数$M \ge 3$をとって和を$n \le M$と$M < n \le x$に分けると、$\sum_{3 \le n \le x} p_n^2 \le \sum_{3 \le n \le M} p_n^2 + \varepsilon\sum_{3 \le n \le x} p_n$となります。右辺第1項は定数で$\sum_{3 \le n \le x} p_n \to \infty$なので、$\sum_{3 \le n \le x} p_n$で割った比は$x \to \infty$で$0$に収束します（すなわち$\sum_{3 \le n \le x} p_n^2 = o\bigl(\sum_{3 \le n \le x} p_n\bigr)$）。ゆえに$\operatorname{Var}(S(x)) \sim \sum_{3 \le n \le x} p_n \sim \frac{x}{\log x}$、したがって標準偏差$\sigma(x) := \sqrt{\operatorname{Var}(S(x))} \sim \sqrt{x / \log x}$が導かれます。

一方、**大数の法則**は比$S(x)/\mathbb{E}[S(x)]$が$1$に収束すること、**中心極限定理**（非同一分布に対するリンデベルグ＝フェラー型）は正規化した揺らぎ$(S(x)-\mathbb{E}[S(x)])/\sigma(x)$が標準正規分布に法則収束することを述べる定理であり、期待値や標準偏差そのものの算出原理とは区別されます。また実際の素数には「$2$より大きい偶数は素数でない」といった相関があるため、確率模型の直感と素数自身の数学的定理は厳格に区別する必要があります。
:::

ただし注意しよう。上の表のような数値実験は私たちの直感を導く大切な道標ではあるが、**数学の証明の代わりには一切ならない**。本書のオフセット付き対数積分$\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t}$では、小さな$x = 2, 3, 5, 7$において$\pi(x) > \operatorname{Li}(x)$（たとえば$\pi(2) = 1 > 0 = \operatorname{Li}(2)$）となったあと、$x \ge 8$からは表の$10^8$に至るまで一貫して$\pi(x) < \operatorname{Li}(x)$が続く。さらにコーシーの主値による対数積分$\operatorname{li}(x) = \operatorname{Li}(x) + \operatorname{li}(2)$（$\operatorname{li}(2) \approx 1.04516$）で比較すると、$x = 2$の時点から$\pi(2) = 1 < \operatorname{li}(2)$であり、$2 \le x \le 10^{19}$のすべての実数$x$で例外なく$\pi(x) < \operatorname{li}(x)$が成り立つことが証明されている（[`[But18]`](../references/bibliography.md#bib-but18)）。それにもかかわらず、1914年に**ジョン・エデンサー・リトルウッド**（J. E. Littlewood）は、$x \to \infty$において差$\pi(x) - \operatorname{li}(x)$と$\pi(x) - \operatorname{Li}(x)$の符号がいずれも無限回逆転する<!--mn:mn-1-8-->ことを証明した（[`[Lit1914]`](../references/bibliography.md#bib-lit1914)）。これが**リトルウッドの定理**であり、有限のデータだけを見て不等式を信じることの危うさを素数の世界は鮮烈に突きつける。

::: margin mn-1-8 | 数値実験の戒めとスキューズ数 | 差$\pi(x) - \operatorname{li}(x)$と$\pi(x) - \operatorname{Li}(x)$の符号がいずれも無限回逆転する
リトルウッド（[`[Lit1914]`](../references/bibliography.md#bib-lit1914)）は、ある定数$c > 0$が存在して、$\pi(x) - \operatorname{li}(x) > c\frac{\sqrt{x}}{\log x}\log\log\log x$となる任意に大きな$x$と、$\pi(x) - \operatorname{li}(x) < -c\frac{\sqrt{x}}{\log x}\log\log\log x$となる任意に大きな$x$がともに存在することを示しました。振幅$\frac{\sqrt{x}}{\log x}\log\log\log x$は$x \to \infty$で$+\infty$へ発散するため、定数$\operatorname{li}(x) - \operatorname{Li}(x) = \operatorname{li}(2) \approx 1.04516$の差は十分大きな$x$での符号逆転に影響せず、$\pi(x) - \operatorname{Li}(x)$も無限回符号を変えます。

一方、「$x \ge 2$で初めて逆転が起きる場所」（**スキューズ数**）を議論する際は主値積分$\operatorname{li}(x)$を用います（オフセット付きの$\operatorname{Li}(x)$では$\operatorname{Li}(2) = 0 < 1 = \pi(2)$となり、$x = 2$ですでに$\pi(x) > \operatorname{Li}(x)$が成り立つためです）。主値積分$\operatorname{li}(x)$については、$2 \le x \le 10^{19}$の全範囲で$\pi(x) < \operatorname{li}(x)$が厳密に検証されている一方（Büthe [`[But18]`](../references/bibliography.md#bib-but18)）、初めて$\pi(x) > \operatorname{li}(x)$となる$x \ge 2$に対して無条件に証明されている上界は$e^{727.9513\dots} \approx 1.397 \times 10^{316}$付近です（Saouter–Trudgian–Demichel [`[STD15]`](../references/bibliography.md#bib-std15)）。
:::

<a id="fig-01-01"></a>
::: figure fig-01-01 対話型図解 1.2：ズームアウトする素数の階段と誤差の揺らぎ
上限$X$を$30$から$10^5$まで対数スケールで拡大・縮小し、階段関数$\pi(x)$が$\operatorname{Li}(x)$に吸い寄せられる様子と誤差$\operatorname{Li}(x)-\pi(x)$の$\sqrt{x}$スケールとの比較を観察する。
:::

::: tip ここを覚えておこう（後の章への伏線）：「比が1に近づく」ことと「誤差の上界」、そして滑らかな重み付き素数冪和への帰着
この表の背後には、これから本書で取り組む**2つの段階の定理**が隠れています。

1. **比の極限（素数定理）**

   $\lim_{x\to\infty}\frac{\pi(x)}{\operatorname{Li}(x)} = 1$、すなわち$\pi(x)\sim \frac{x}{\log x}$が成り立つこと。1896年に**ジャック・アダマール**（Jacques Hadamard）と**シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de la Vallée Poussin）が独立に証明した大定理であり（[`[Had1896]`](../references/bibliography.md#bib-had1896)・[`[dlVP1896]`](../references/bibliography.md#bib-dlvp1896)）、本書では<!--ch:pnt-->[第30章](./ch30-pnt-and-classical-wall.md)<!--/ch-->で証明します。ただし「比が$1$に近づく」だけでは、誤差$\pi(x)-\operatorname{Li}(x)$が$x^{0.99}$程度まで膨らむ可能性を否定できません。
2. **誤差の上界（リーマン予想の核心）と重み付き素数冪和への帰着**

   $\pi(x)-\operatorname{Li}(x) = O(\sqrt{x}\log x)$<!--mn:mn-1-9-->が成り立つこと、すなわち誤差の大きさが**対数因子を除いて平方根$\sqrt{x}=x^{1/2}$のスケール以下に上から抑えられる**こと（指数に注目した形では、任意の$\varepsilon > 0$に対して$\pi(x)-\operatorname{Li}(x) = O_\varepsilon(x^{1/2+\varepsilon})$が成り立つこととも同値になります）。これがなぜ1859年にリーマンが予想した「ゼータ関数のすべての非自明零点の実部が$\frac{1}{2}$であること」と完全に同値になるのかを<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->で証明します。

   ::: margin mn-1-9 | 漸近記号と上界の意味 | $\pi(x)-\operatorname{Li}(x) = O(\sqrt{x}\log x)$
   直前の$f(x) \sim g(x)$は比の極限$\lim_{x\to\infty} f(x)/g(x) = 1$（漸近同値）を表します。これに対し$f(x) = O(g(x))$（$g(x) > 0$）は、十分大きいすべての$x$に対してある絶対定数$C > 0$で$\lvert f(x)\rvert \le C g(x)$と**上から抑えられること（上界）**を意味し、誤差が常に$\sqrt{x}\log x$程度の大きさであり続けるという意味ではありません。

   また$O_\varepsilon(x^{1/2+\varepsilon})$のように添字$\varepsilon$を付けた記号は、上界の定数$C = C(\varepsilon) > 0$が$\varepsilon$に依存してよい（ただし$x$には依らない）ことを明示します。これらの漸近記号の厳密な定義は<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->で導入します。
   :::

   さらに<!--ch:mollifiers-smoothed-primes-->[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->では、境目$x$で不連続に打ち切る$\pi(x)$の代わりに、**フォン・マンゴルト関数**（von Mangoldt function）$\Lambda(n)$（$n = p^k$のとき$\log p$、それ以外で$0$）にコンパクト台を持つ滑らかな一般の重み関数$w \in C_c^\infty((0,\infty))$を掛けた素数冪和$\sum_{n=1}^\infty \Lambda(n)w(n/X)$と主項$\widetilde{w}(1)X := \bigl(\int_0^\infty w(u)\,du\bigr)X$を扱います。恒等的に$0$の重み$w \equiv 0$では自明に誤差も$0$になるため重み関数の条件が不可欠ですが、たとえば$(0,\infty)$上のコンパクト台を持つ滑らかな関数$w \in C_c^\infty((0,\infty))$の全体にわたって、任意の$\varepsilon > 0$に対し（定数が$w$と$\varepsilon$に依存してよい評価として）$\sum_{n=1}^\infty \Lambda(n)w(n/X) = \widetilde{w}(1)X + O_{w,\varepsilon}(X^{1/2+\varepsilon})$が成り立てばリーマン予想が導かれます。

   また固定した非負かつ恒等的に$0$でないコンパクト台の滑らかな重み$w \in C_c^\infty((0,\infty))$に対しても、そのメリン変換$\widetilde{w}(s) = \int_0^\infty w(u)u^{s-1}\,du$が対象領域$\operatorname{Re}(s) > \frac{1}{2}$に零点を持たないという条件のもとでは、<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->のランダウの正値性定理により、任意の$\varepsilon > 0$に対し上からの**片側評価**$\sum_{n=1}^\infty \Lambda(n)w(n/X) \le \widetilde{w}(1)X + O_{w,\varepsilon}(X^{1/2+\varepsilon})$が成立することから$\operatorname{Re}(s) > \frac{1}{2}$における$\zeta(s)$の無零点性を導く条件付き議論が成り立ちます（この条件付き議論は<!--ex:smoothed-reduction#exr-43-1|第{n}章 問題 {n}.1-->[第43章 問題 43.1](../exercises/ex43.md#exr-43-1)<!--/ex-->で扱います）。

   これに対し本書後半の2種類の片側帰着は、<!--ch:mellin..mollifiers-smoothed-primes-->[第22章](./ch22-mellin-transform-and-smoothing.md)〜[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->で整える平滑化の考え方やメリン変換を活かしつつも、上のコンパクト台の滑らかな重み$w$そのものや軟化子の幅最適化を使うわけではありません。

   <!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->では$\zeta(s)$単独に対する原版解説（[`[Rub26]`](../references/bibliography.md#bib-rub26)）に沿って重み$(x/n - 1)_+$の残差$G(x) = \sum_{n=1}^\infty \Lambda(n)(x/n - 1)_+ - x\log x + (1 + \gamma_{\mathrm{E}})x$を任意に大きな$Y$の長い窓区間$[Y, Y^{3/2}]$上で評価する帰着を、また本書の主経路となる<!--ch:dirichlet-grh..quadratic-twist-reduction-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->と<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->では短縮版（[`[Ser26]`](../references/bibliography.md#bib-ser26)）に沿って合同類$n \equiv 1 \pmod q$と二次指標因子$1 - \chi_{-d}(n)$でねじった実重み残差$R_q(x)$を十分大きなすべての実数$x$で評価する帰着を定式化します。
:::

---

<a id="sec-1-3"></a>
## §1.3 なぜゼータ関数なのか——1859年から2026年へ至る本書の登山地図

なぜ「素数計数関数の誤差が対数因子を除いて$\sqrt{x}$のスケール以下に抑えられること」を証明するために、複素数の関数であるリーマンゼータ関数$\zeta(s)$が登場し、しかも現代数学のあらゆる分野を横断することになるのだろうか。その理由は、ゼータ関数が単なる計算道具ではなく、次の**4つの意味で数学の中心軸**だからである。

1. **離散（素数）と連続（解析）を結ぶロゼッタ・ストーン**（<!--ch:zeta-euler..zeta-wall-->[第4章](./ch04-zeta-and-euler-product.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->）

   18世紀に**レオンハルト・オイラー**（Leonhard Euler）が発見したオイラー積$\zeta(s) = \sum_{n=1}^\infty n^{-s} = \prod_{p \in \mathcal{P}}(1-p^{-s})^{-1}$（$\operatorname{Re}(s) > 1$）は、級数と無限積がともに絶対収束する半平面$\operatorname{Re}(s) > 1$において素数の掛け算を解析関数の言葉に翻訳し、$\zeta(2)=\frac{\pi^2}{6}$という驚きを通じて離散と連続の繋がりを見せる。なお、後の解析接続によって$\zeta(s)$自体は$s \ne 1$なる全複素平面へ延びるが、この無限積表示が絶対収束して成り立つのは$\operatorname{Re}(s) > 1$の領域であり、臨界帯$0 < \operatorname{Re}(s) < 1$でオイラー積をそのまま使うことはできない。
2. **有限素点と無限素点が合流する大域的対称性**（<!--ch:gamma-function..functional-equation-->[第12章](./ch12-gamma-function-and-reflection.md)〜[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->）

   各素数$p$に対応する**有限素点**（finite place）の局所因子に、実数体の構造に由来する**無限素点**（infinite place）のガンマ関数$\Gamma$因子が合流することで、リーマンが1859年に見出した$\operatorname{Re}(s)=\frac{1}{2}$を鏡とする関数等式$\xi(s)=\xi(1-s)$が初めて完結する。
3. **数の世界が奏でる固有スペクトルとしての零点**（<!--ch:explicit-formula..riemann-prime-formula-->[第27章](./ch27-explicit-formula-and-spectrum.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->）

   リーマンと**ハンス・フォン・マンゴルト**（Hans von Mangoldt）の明示公式により、ゼータ関数の零点$\rho=\beta+i\gamma$は、素数の揺らぎを合成する波の「振幅を決める指数（$\beta$）と周波数（$\gamma$）」そのものであることが判明する。
4. **幾何・合同式・数体を貫く共通言語**（<!--ch:curve-models-zeta..congruence-zeta,dirichlet-l-continuation,dedekind-hecke..hecke-l-functions,theta-kernels-seesaw..grh-rh-completion-->[第36章](./ch36-curves-and-closed-points.md)〜[第38章](./ch38-congruence-zeta-and-weil-rh.md)・[第45章](./ch45-dirichlet-l-and-prime-sums.md)・[第56章](./ch56-dedekind-zeta-and-hecke-l-functions.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)・[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->・<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）

   ゼータ関数は、対象の世界を広げるにつれて、有限体上の曲線に付随する「合同ゼータ関数」、**ペーター・グスタフ・ディリクレ**（Peter Gustav Lejeune Dirichlet）が導入した合同式の「ディリクレ$L$関数」、**リヒャルト・デデキント**（Richard Dedekind）や**エーリッヒ・ヘッケ**（Erich Hecke）が築いた数体の「デデキントゼータ・ヘッケ$L$関数」へと自在に姿を変える。この合同ゼータ関数については、**アンドレ・ヴェイユ**（André Weil）が一般の滑らかな射影曲線に対するリーマン予想を証明し、**セルゲイ・ステパノフ**（Sergei Stepanov）が初等的な別証明の手法を開いた（本書のステパノフ法で扱う対象は後の第IV部参照）。そして最後には、テータリフトの連鎖を通じて、こうして広がったゼータの仲間（ヘッケ$L$関数）の特殊値と高さの評価が、ディリクレ$L$関数のGRHと本家$\zeta(s)$のリーマン予想の証明そのものを支えることになる。

本書の旅は大きく9つの部（第IX部の末尾に<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->を含む）に分かれており、さらに部とは別に<!--ch:appendix-->[巻末補遺](./appendix.md)<!--/ch-->が置かれている。

- **第I部：素数の階段とゼータ関数の誕生**（<!--ch:preface..zeta-wall-->[第1章](./ch01-preface.md)〜[第5章](./ch05-log-derivative-and-real-wall.md)<!--/ch-->）

  算術の基本定理・アーベルの部分和分・チェビシェフ関数$\psi(x)$から始め、オイラー積と$\zeta(2)=\pi^2/6$を経て、実軸$s=1$の壁に出会う。
- **第II部：複素平面への船出と零点の姿**（<!--ch:complex-powers..zeros-->[第6章](./ch06-holomorphic-and-complex-powers.md)〜[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->）

  この登山に必要な複素解析（複素べき、コーシーの積分定理・公式、一致の定理、留数定理、偏角原理、ガンマ関数、アダマール積）を基礎から手に入れ、$s=1$の壁を越えて関数等式を証明し、リーマン予想を厳密に定式化する。
- **第III部：明示公式・1859年原論文の読解・古典の壁**（<!--ch:improper-integrals-fubini..zero-free-classical-wall-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）

  広義リーマン積分の極限交換定理、フーリエ変換、ポアソン和公式、メリン変換、平滑化と超関数を道具として構築し、明示公式を証明する。そのうえで<!--ch:riemann-1859..riemann-prime-formula-->[第28章](./ch28-reading-riemann-1859.md)〜[第29章](./ch29-riemann-explicit-formula-and-gram-series.md)<!--/ch-->では1859年のリーマン原論文全文を通しで読み解き、<!--ch:pnt..zero-free-classical-wall-->[第30章](./ch30-pnt-and-classical-wall.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で素数定理を証明するとともに「なぜ古典的解析では$\operatorname{Re}(s)=\frac{1}{2}$に届かないのか」の壁を確認する。
- **第IV部：有限体と曲線上のリーマン予想**（<!--ch:polynomial-rings..stepanov-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）

  古典的解析の壁を越える設計図を求めて別世界へ渡り、環・イデアルと多項式環の一意分解から有限体$\mathbb{F}_q$・フロベニウス写像・多項式環のゼータ関数へと基礎から築く（<!--ch:polynomial-rings..frobenius-function-field-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第35章](./ch35-frobenius-and-polynomial-zeta.md)<!--/ch-->）。対象は一般の代数曲線すべてではなく奇標数の有限体上で無平方な非定数多項式$f(x)$が定める$y^2 = f(x)$の滑らかな射影モデルに絞り、その性質と種数にはプーネン[`[Poo06]`](../references/bibliography.md#bib-poo06) §2.8.1、合同ゼータ関数の有理性・関数等式にはハンセン[`[Han96]`](../references/bibliography.md#bib-han96) 定理2.4を用いる（<!--ch:curve-models-zeta..congruence-zeta-->[第36章](./ch36-curves-and-closed-points.md)〜[第38章](./ch38-congruence-zeta-and-weil-rh.md)<!--/ch-->）。そこからハッセ微分と補助多項式による**ステパノフ法**（Stepanov's method）でこの曲線に対するリーマン予想（ハッセ＝ヴェイユ境界）を初等的に証明し、整数$\mathbb{Z}$へそのまま移せない壁を見極める（<!--ch:hasse-derivatives..stepanov-->[第39章](./ch39-character-sums-and-hasse-derivatives.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->）。
- **第V部：片側帰着とディリクレ$L$関数**（<!--ch:landau-positivity..quadratic-twist-reduction-->[第42章](./ch42-landau-positivity-and-oscillation.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）

  再び整数の世界へ戻り、素数誤差の上からの評価だけで零点を臨界線へ閉じ込める帰着を整える。ランダウの正値性定理と誤差の両方向振動を示し（<!--ch:landau-positivity-->[第42章](./ch42-landau-positivity-and-oscillation.md)<!--/ch-->）、まず$\zeta(s)$単独に対する原版解説（[`[Rub26]`](../references/bibliography.md#bib-rub26)）に沿った長い窓区間$[Y, Y^{3/2}]$での残差$G(x)$の片側帰着を証明する（<!--ch:smoothed-reduction-->[第43章](./ch43-landau-theorem-and-smoothed-reduction.md)<!--/ch-->）。続いてディリクレ指標の導手と周期、ディリクレ$L$関数の解析接続と素数和分解、算術級数定理、原始指標のガウス和と関数等式を確立し（<!--ch:dirichlet-characters..twisted-theta-functional-eq-->[第44章](./ch44-dirichlet-characters-and-l-functions.md)〜[第49章](./ch49-twisted-theta-and-dirichlet-functional-equation.md)<!--/ch-->）、短縮版（[`[Ser26]`](../references/bibliography.md#bib-ser26)）に沿って二次指標因子$1 - \chi_{-d}(n)$と合同類$n \equiv 1 \pmod q$でねじった実重み残差$R_q(x)$の十分大きな全実数$x$での片側上界から、ディリクレ$L$関数の一般化リーマン予想（GRH、法$1$の指標の$L$関数が$\zeta(s)$なので本家リーマン予想も含む）を導く帰着を用意する（<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）。
- **第VI部：数体・CM体とヘッケ$L$関数**（<!--ch:number-fields..hecke-l-functions-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）

  有限体の重複度に代わる仕組みを整数上に築くための算術的舞台を用意する。代数体（とくに2次体）の整数環と素イデアル分解、CM体と「不活性素数」、デデキントゼータ関数とヘッケ$L$関数を導入し、後に使う可除性と$L$値の言語を整える（<!--ch:number-fields..hecke-l-functions-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第57章](./ch57-hecke-characters-and-l-functions.md)<!--/ch-->）。
- **第VII部：格子テータ級数と二つの保型形式**（<!--ch:lattice-poisson-theta..mass-inner-product-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）

  2平方和を出発点に、多変数ポアソン和公式から格子テータ級数の反転を導く。さらに、$E_8$格子の最短ベクトルを、座標がすべて整数の$112$本とすべて半整数の$128$本に分けて数え（<!--ch:lattice-poisson-theta-->[第58章](./ch58-lattice-poisson-and-theta-series.md)<!--/ch-->）、モジュラー群の基本領域と零点を数える公式からモジュラー形式の有限次元性を証明したうえで（<!--ch:valence-formula-eisenstein-->[第60章](./ch60-valence-formula-and-eisenstein-series.md)<!--/ch-->）、アイゼンシュタイン級数による$E_8$格子の点数の決定とポアンカレ級数との内積による尖点形式のフーリエ係数の抽出へ進む（<!--ch:lattice-theta-poincare-->[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->）。続いて舞台をCM体上の正定値エルミート格子と類数有限性へ移し（<!--ch:hermitian-lattices..hermitian-class-finiteness-->[第62章](./ch62-hermitian-lattices-and-definite-unitary.md)〜[第63章](./ch63-hermitian-reduction-and-class-finiteness.md)<!--/ch-->）、総定値ユニタリ群上の代数的保型形式を組み立てる（<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->）。古典モジュラー形式が上半平面上の正則関数から出発するのに対し、総定値ユニタリ群は無限遠素点でコンパクトなため、代数的保型形式は有限な類集合$X$上の線形代数（自明な1次元の重み・固定レベルなら$\mathbb{C}^X$、一般の重みなら各代表のレベル構造も保つ安定化群の固定部分空間の直和）として定義される。上半平面の関数と有限集合上の関数はどう結びつくのか。両者の出発点を別々に学んだうえで、格子テータ級数が両者を結びつける構造を見極める。
- **第VIII部：連鎖テータリフトと主要不等式**（<!--ch:cm-theta-behrend..long-window-comparison-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->）

  原版（[`[Alp26]`](../references/bibliography.md#bib-alp26)）の構想を圧縮した短縮版（[`[Ser26]`](../references/bibliography.md#bib-ser26)）を主経路とし、解説・構造分析資料（[`[Rub26]`](../references/bibliography.md#bib-rub26)・[`[Ask26]`](../references/bibliography.md#bib-ask26)）も参照しながら証明の本丸を追う。CM正規形とテータ関数の原点微分による不活性素数での可除性、ベーレントの球面配置による非干渉パラメータの選択を確認したのち（<!--ch:cm-theta-behrend..admissible-data-scales-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->）、二本のテータリフト鎖とシーソー恒等式・ポアンカレ級数を組む（<!--ch:theta-kernels-seesaw..seesaw-theta-chains-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->）。

  続いて二次モーメントを用いて平行移動した像から多数の一次独立なベクトルを選び出す定理B（<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）、短い像と同時整化指数によるグラム行列式の解析的上界である定理A（<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）、エルミート空間の二重化とラリス内積公式（<!--ch:doubling-rallis-->[第76章](./ch76-doubling-method-and-rallis-formula.md)<!--/ch-->）に基づく高さと積公式からの算術的下界である定理C（<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->）へ進む。

  補助データの存在や保型モーメント評価、ラリス内積公式、長さ・高さの評価には[`[Ser26]`](../references/bibliography.md#bib-ser26)・[`[Alp26]`](../references/bibliography.md#bib-alp26)の結果を用い、定理B・定理A・定理Cから主要不等式$(\star)$と残差$R_q(x)$の評価を経てディリクレGRH・リーマン予想を導く部分を本書で証明する（<!--ch:grh-rh-completion-->[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->）。<!--ch:original-main-inequality-cells..long-window-comparison-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)〜[第83章](./ch83-long-window-comparison.md)<!--/ch-->では原版ゼータ解説（[`[Rub26]`](../references/bibliography.md#bib-rub26)）の主要不等式$(M)$・長い窓の経路と比較し、証明全体の成り立ちを振り返る。
- **第IX部：形式検証とリーマン予想のその先**（<!--ch:lean-verification..least-nonresidue-primality,epilogue-->[第84章](./ch84-lean-formal-verification.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)・[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）

  2026年11月20日、数論学者レヴェント・アルポゲは内部版Claudeとの協働により、リーマン予想およびディリクレ$L$関数$L(s,\chi)$に対するGRH（あらゆる一般の$L$関数に対する予想ではない）の証明を約1,700万行の原版Lean 4コードとして公開し（[`[Alp26]`](../references/bibliography.md#bib-alp26)）、翌11月21日にはこの原版に対するLean FRO・Mathlib Initiativeの公式Leanカーネルおよび標準公理上での**形式検証**（formal verification）完了声明が出された（[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)）。さらに11月25日公開の短縮版（[`[Ser26]`](../references/bibliography.md#bib-ser26)）と原版のそれぞれに対し、独立した複数の証明チェッカー等による個別検算も報告されている（[`[Sut26]`](../references/bibliography.md#bib-sut26)）。

  一方で、クレイ数学研究所の2026年12月4日の声明（[`[CMI26]`](../references/bibliography.md#bib-cmi26)）等に基づき整理すると、2026年12月15日時点でも、人間が読める形への書き直しと数学的検証が進められている段階にあり<!--mn:mn-1-10-->、学術誌での論文査読・出版の完了は確認されておらず、ミレニアム懸賞問題の正式認定も別の段階としてまだ行われていない。そこで<!--ch:lean-verification..verification-stages-->[第84章](./ch84-lean-formal-verification.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->では命題定義の監査と独立チェッカーの仕組み（原版と短縮版それぞれの検算対象の違いを含む）、およびLean検査・人間の理解・学術誌査読・賞の認定という段階の違いを掘り下げる。続く<!--ch:unconditional-consequences..abelian-dedekind-short-intervals-->[第87章](./ch87-consequences-for-primes.md)〜[第88章](./ch88-abelian-fields-and-short-interval-primes.md)<!--/ch-->ではディリクレGRHとリーマン予想から導かれる素数分布（算術級数や2次体を含む）の平方根誤差評価とルジャンドル予想など短区間に残る壁を確かめ、<!--ch:least-nonresidue-primality-->[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->では導手に一様な指標和評価から最小平方非剰余や素数判定の小さな証人へと展開する。末尾の<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->では、今回の証明から従う範囲（2次体のデデキントゼータなど）に加え、高次のデデキントゼータ等を一括りに未解決とはせずそれぞれ独自の射程と検証段階を持つ別の後続研究があること、さらに一般の保型$L$関数に対するGRHや双子素数予想などは別の問題として残ることを切り分けて今後の数学を展望する。

  ::: margin mn-1-10 | 検証区分の整理 | 2026年12月15日時点でも、人間が読める形への書き直しと数学的検証が進められている段階にあり
  2026年12月15日時点の状況は、対象と各段階を厳密に区別して把握する必要があります。まず原版の**形式証明の公開**（[`[Alp26]`](../references/bibliography.md#bib-alp26)）、原版に対する**公式Lean 4カーネルによる機械検証**（[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)・[`[LeanComm26]`](../references/bibliography.md#bib-leancomm26)）、および11月25日公開の短縮版（[`[Ser26]`](../references/bibliography.md#bib-ser26)）と原版のそれぞれに対する**独立した証明チェッカーによる検証**（[`[Sut26]`](../references/bibliography.md#bib-sut26)）は完了しています。

  これとは別に、**人間が読める形への書き直しと数学的検証**（原版・短縮版それぞれの解説を進めるMichael Rubinstein の資料[`[Rub26]`](../references/bibliography.md#bib-rub26)や、原版の主要ステップを逆向きに辿ったLeonidas Askianakis の構造監査[`[Ask26]`](../references/bibliography.md#bib-ask26)など）は進行中ですが、**学術誌での論文査読**や出版の完了は確認されていません。さらに**クレイ数学研究所**（CMI）による**ミレニアム懸賞問題の正式認定**・賞金授与は別の段階であり、2026年12月4日の声明でも計算機による形式検証と人間による数学的理解・規定上の要件とを区別したうえで、正式認定はまだ行っていません（[`[CMI26]`](../references/bibliography.md#bib-cmi26)）。詳細は「[参考文献 §C](../references/bibliography.md#sec-bib-c)」を参照してください。
  :::

なお、本書ではルベーグ積分を前提としないため、<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->や<!--ch:improper-integrals-fubini..mollifiers-smoothed-primes-->[第18章](./ch18-improper-integrals-and-fubini.md)〜[第23章](./ch23-mollifiers-and-smoothed-prime-sums.md)<!--/ch-->で使う広義積分と極限の交換定理も巻末補遺へ逃がさず本編の中で基礎から厳密に証明し、<!--ch:appendix-->[巻末補遺](./appendix.md)<!--/ch-->では一般的な専門書における標準的定義（ルベーグ積分・超関数・スキーム・アデール保型表現）との対応を解説する。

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

その書簡の中でガウスは、1792〜1793年頃から素数の頻度に関心を持ち、暇を見つけては手計算で数え上げ、$100$万までは長さ$1000$の区間ごとに集計し、のちに$300$万まで調べた経緯を回想している。こうして素数の密度がおよそ$1/\log x$で減っていくという法則を経験的に掴み、積分$\int \frac{dt}{\log t}$による近似へ至ったのである（現在の読者の計算例として見ると、$100$万付近では長さ$1000$の区間あたりの素数個数が$\frac{1000}{\log(10^6)} \approx 72.38$の前後になる、という対応が直感的に確かめられる）。

さらに同じ書簡の後半でガウスは、エンケの知らせを受けて確認したルジャンドル『数論試論』第2版（1808年、[`[Leg1798]`](../references/bibliography.md#bib-legendre)）の近似式$\frac{x}{\log x - 1.08366}$にも言及している（なお、1798年の初版では一般形$\frac{x}{A\log x + B}$が論じられ、具体的な定数$1.08366$が導入されたのは1808年の第2版である）。ここでガウスは、実際の$\pi(x)$に式$\frac{x}{\log x - A}$を一致させる値$A(x) := \log x - \frac{x}{\pi(x)}$を計算して表と突き合わせ、$x$を大きくすると$A(x)$が$1.08366$よりしだいに減少して積分近似$\int \frac{dt}{\log t}$との間に系統的なずれが生じることを指摘した。ただし、$x \to \infty$における$A(x)$の極限が$1$になるのか別の値になるのかについて、ガウス自身は書簡の中で「あえて推測しない（*wage nicht zu vermuthen*）」と慎重に言葉を留保している。

現代数学の言葉で整理すれば、動いていくのはルジャンドルの固定定数$1.08366$そのものではなく、可変量$A(x) = \log x - \frac{x}{\pi(x)}$である。そして$\lim_{x \to \infty} A(x)$が存在するならばその極限値が$1$に限られることは同時期にチェビシェフが証明し（[`[Che1850]`](../references/bibliography.md#bib-che1850)）、実際に$\lim_{x\to\infty} A(x) = 1$が成り立つことは単なる素数定理$\pi(x) \sim \frac{x}{\log x}$だけでは足りず、<!--ch:arithmetic-abel-->[第2章](./ch02-arithmetic-and-abel-summation.md)<!--/ch-->の部分和分と<!--ch:prime-map-->[第3章](./ch03-chebyshev-and-prime-error.md)<!--/ch-->の$\operatorname{Li}(x)$の展開、さらに後半の誤差項つき素数定理$\pi(x) = \operatorname{Li}(x) + o\bigl(x/(\log x)^2\bigr)$から$\pi(x) = \frac{x}{\log x}\bigl(1 + \frac{1}{\log x} + o(1/\log x)\bigr)$が導かれることで従う。膨大な手計算という泥臭い実験と、慎重な数値比較が結びついた一次資料の証言である。
:::
