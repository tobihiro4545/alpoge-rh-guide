# 第<!--chnum:gram-upper-bound-->54<!--/chnum-->章 短い像と同時整化指数——グラム行列式の解析的上界（定理A）

平面$\mathbb{R}^2$で同じ長さ$1$をもつ$2$本のベクトル$u = (1, 0)^{\mathsf{T}}$と$v = (\cos t, \sin t)^{\mathsf{T}}$（$0 < t \le \frac{\pi}{2}$）を考えてみよう。互いの内積を並べた行列$G$とその行列式は

$$
\begin{aligned}
G &= \begin{pmatrix} 1 & \cos t \\ \cos t & 1 \end{pmatrix}, \\
\det G &= \sin^2 t
\end{aligned}
$$

であり、$\det G$は$u$と$v$が張る平行四辺形の面積$\sin t$の二乗を表す。

角度が直角のとき（$t = \frac{\pi}{2}$）には$\det G$は最大値$1$をとる一方、$t \to 0+$で向きが揃うにつれて平行四辺形は潰れ、$\det G$はいくらでも$0$に近づく。各ベクトルの長さが$1$であるという情報だけでは、体積$\sqrt{\det G}$の上界が$1$であることは言えても、体積が$0$へ潰れないという下界は決して出てこないのである。

<!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->（定理B）は、少数の平行移動の集合$I$を選べば、分岐出発形式の像から$n \ge (1 - 4/b^2)d_{\mathrm{T}}$本の線形独立列を抜き出せることを保証した。しかし、ただ「像の次元が大きい」というだけでは、選んだベクトルの長さも、座標に現れる分母の大きさも制御されていない。

同じ平行移動の集合$I$を保ったまま、すべての体自己同型のもとでの長さと全素数での分母を同時に抑えた短い生成系へと選び直すことで、グラム行列式の解析的な上界を得られるだろうか。本章では**ルーク・サーナウ**（Luke Sernau）による短縮版形式証明[`[Ser26]`](../references/bibliography.md#bib-ser26)の定理A（**マイケル・ルビンスタイン**（Michael Rubinstein）の短縮版解説v1.5.15[`[Rub26]`](../references/bibliography.md#bib-rub26) §12 定理12.1）と線形代数を結び、独立列のグラム行列式と同時整化指数の双方を定量的に制御する。

---

<a id="sec-54-1"></a>
## §54.1 グラム行列式とアダマールの不等式

::: prereq
### 実正定値対称形式と格子の余体積 | <!--ref:lattice-poisson-theta#def-45-1|第{n}章 定義 {n}.1-->[第45章 定義 45.1](./ch45-lattice-poisson-and-theta-series.md#def-45-1)<!--/ref-->・<!--ref:lattice-poisson-theta#prop-45-1|命題 {n}.1-->[命題 45.1](./ch45-lattice-poisson-and-theta-series.md#prop-45-1)<!--/ref-->
実内積空間上のフルランク格子、グラム行列式$\det G$、および格子の余体積$\operatorname{vol}(L) = \sqrt{\det G}$の基底不変性。

### 正定値エルミート内積・正規直交化と直交射影 | <!--ref:lattice-theta-poincare#def-47-2|第{n}章 定義 {n}.2-->[第47章 定義 47.2](./ch47-lattice-theta-and-poincare-series.md#def-47-2)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-1)<!--/ref-->・<!--ref:theta-lifts#lem-53-1|第{n}章 補題 {n}.1-->[第53章 補題 53.1](./ch53-chained-theta-lifts-and-second-moment.md#lem-53-1)<!--/ref-->
第$1$変数共役線形・第$2$変数線形の複素エルミート内積と随伴写像、正規直交基底の構成、および直交補空間の正規直交基底を補う直交分解。
:::

<!--ch:lattice-poisson-theta-->[第45章](./ch45-lattice-poisson-and-theta-series.md)<!--/ch-->では実内積空間$(V, B)$上のフルランク格子に対して余体積を$\sqrt{\det G}$と定めたが、保型形式の空間は**複素**内積空間である。複素空間の$n$本のベクトルが張る体積の二乗を正しく測るため、まずグラム行列と複素外積ノルムの関係を整える。

<a id="def-54-1"></a>
> **定義 54.1（グラム行列・混合グラム行列と複素外積ノルム）**
> $N \in \mathbb{N}$とし、$(W, \langle \cdot, \cdot \rangle)$を$N$次元複素エルミート内積空間（第$1$変数共役線形・第$2$変数線形、ノルム$\lVert w\rVert := \sqrt{\langle w, w\rangle}$；実内積空間では複素共役を恒等写像とみなす）とする。
>
> 1. **グラム行列と混合グラム行列**
>    任意の$n \in \mathbb{N}$と$2$組のベクトル列$u = (u_1, \dots, u_n) \in W^n$および$v = (v_1, \dots, v_n) \in W^n$に対し、$n \times n$の**混合グラム行列**（mixed Gram matrix）を
>
>    $$
>    G(u; v) := \bigl(\langle u_i, v_j\rangle\bigr)_{1 \le i, j \le n} \in M_n(\mathbb{C})
>    $$
>
>    と定める。とくに$u = v$のときのエルミート行列$G(v) = G(v_1, \dots, v_n) := G(v; v)$を$v$の**グラム行列**（Gram matrix）という。
>
> 2. **正規直交基底による外積座標**
>    $W$の正規直交基底$\mathcal{E} = (e_1, \dots, e_N)$を$1$つとる。$v = (v_1, \dots, v_n) \in W^n$を$v_j = \sum_{a=1}^N m_{aj} e_a$（$1 \le j \le n$）と表した表現行列を$M_v := (m_{aj}) \in M_{N, n}(\mathbb{C})$とする。
>    厳密増加添字組の集合$\mathcal{I}_{n, N} := \{J = (a_1, \dots, a_n) \in \mathbb{Z}^n : 1 \le a_1 < \cdots < a_n \le N\}$（$n > N$では空集合）の各$J \in \mathcal{I}_{n, N}$に対し、$M_v$の第$a_1, \dots, a_n$行を取り出した$n \times n$小行列を$M_{v, J}$と記す。列ベクトル$\mathbf{w}_{\mathcal{E}}(v) := (\det M_{v, J})_{J \in \mathcal{I}_{n, N}} \in \mathbb{C}^{\binom{N}{n}}$（$n > N$では零ベクトル）の標準エルミートノルム二乗を
>
>    $$
>    \lVert v_1 \wedge \cdots \wedge v_n\rVert_{\mathcal{E}}^2
>    := \sum_{J \in \mathcal{I}_{n, N}} \lvert\det M_{v, J}\rvert^2
>    $$
>
>    と定める（これが$\mathcal{E}$に依らないことは直後の定理 54.1で示す）。

ここで複素内積空間と実内積空間における列の変換則と体積の違いを確認しておこう。第$1$に、変換行列$U \in M_n(\mathbb{C})$による列の線形結合による組み替え$v_j' = \sum_{k=1}^n U_{kj} v_k$（$v$が基底かつ$U \in \mathrm{GL}_n(\mathbb{C})$で可逆なときが基底替えにあたる）を施すと、内積の半双線形性から$G(v') = U^* G(v) U$（$U^* := {}^t\overline{U}$）が成り立つ。したがって行列式は

$$
\det G(v') = \lvert\det U\rvert^2 \det G(v)
$$

と変わる（実内積空間で実行列$U \in M_n(\mathbb{R})$により列を組み替えた場合は$G(v') = U^{\mathsf{T}} G(v) U$、$\det G(v') = (\det U)^2 \det G(v)$である）。

第$2$に、$W = \mathbb{C}$（$\langle x, y\rangle = \overline{x}y$）で$n = 1$本の非零ベクトル$v_1 = z = a + ib \in \mathbb{C} \setminus \{0\}$（$z \ne 0$）をとると、複素グラム行列式は$1 \times 1$行列の成分$\det G(v_1) = \lvert z\rvert^2 > 0$に等しい。一方、同じ$\mathbb{C}$を実内積空間$\mathbb{R}^2$（実内積$\operatorname{Re}(\overline{x}y)$）とみなすと、$z$と$iz$の$2$本が直交して$\mathbb{Z}[i]z = \mathbb{Z}z \oplus \mathbb{Z}(iz)$の実$2$次元平行四辺形を張り、底辺と高さがともに$\lvert z\rvert$ゆえ面積は$\lvert z\rvert^2$、その二乗は$\lvert z\rvert^4 = \bigl(\det G(v_1)\bigr)^2$になる。したがって$\det G(v_1, \dots, v_n)$は複素空間における外積ノルムの二乗であり、実空間へ忘却した余体積の二乗とは異なる<!--mn:mn-54-1-->。

::: margin mn-54-1 | 複素外積ノルムと実余体積の区別 | 実空間へ忘却した余体積の二乗とは異なる
複素線形独立な$v_1, \dots, v_n$に対し、実内積$\operatorname{Re}\langle \cdot, \cdot\rangle$を入れた実空間で実$2n$次元の平行多面体を張るのは、$v_1, \dots, v_n$と$iv_1, \dots, iv_n$を合わせた計$2n$本のベクトルです。複素グラム行列式$\det G(v_1, \dots, v_n)$が測るのはその実$2n$次元体積の二乗ではなく、列の$\mathbb{C}$-線形な組み替え$U \in M_n(\mathbb{C})$で$\lvert\det U\rvert^2$倍される複素外積ノルムの二乗です。両者を混同すると指数が$2$倍にずれてしまいます。
:::

次の定理で、複素外積ノルムの二乗とグラム行列式の一致、混合グラム行列式に対するコーシー＝シュワルツ型不等式、および線形従属判定とアダマールの不等式を証明する。

<a id="thm-54-1"></a>
> **定理 54.1（小行列式展開・外積版コーシー＝シュワルツとアダマールの不等式）**
> $(W, \langle \cdot, \cdot\rangle)$を$N$次元複素エルミート内積空間とし、$n \in \mathbb{N}$、$u, v \in W^n$とする。
>
> 1. **小行列式展開と基底不変性**
>    $W$の任意の正規直交基底$\mathcal{E}$に関する表現行列$M_u, M_v \in M_{N, n}(\mathbb{C})$に対し、$G(u; v) = M_u^* M_v$が成り立ち、
>
>    $$
>    \det G(u; v) = \sum_{J \in \mathcal{I}_{n, N}} \overline{\det M_{u, J}}\,\det M_{v, J} = \langle \mathbf{w}_{\mathcal{E}}(u), \mathbf{w}_{\mathcal{E}}(v)\rangle
>    $$
>
>    が成立する（$n > N$では右辺の空和は$0$）。とくに
>
>    $$
>    \det G(v_1, \dots, v_n) = \sum_{J \in \mathcal{I}_{n, N}} \lvert\det M_{v, J}\rvert^2 = \lVert v_1 \wedge \cdots \wedge v_n\rVert^2 \ge 0 \tag{54.1}
>    $$
>
>    は$\mathcal{E}$に依らず非負実数となる。実内積空間で$n = N$ならば$\det G(v_1, \dots, v_N) = \lvert\det M_v\rvert^2$である。
>
> 2. **外積版コーシー＝シュワルツの不等式**
>    任意の$u, v \in W^n$に対して次が成り立つ：
>
>    $$
>    \bigl\lvert\det G(u; v)\bigr\rvert^2 \le \det G(u_1, \dots, u_n)\,\det G(v_1, \dots, v_n). \tag{54.2}
>    $$
>
> 3. **線形従属判定とアダマールの不等式**
>    $\det G(v_1, \dots, v_n) = 0$となるのは、$v_1, \dots, v_n$が$\mathbb{C}$上線形従属のときかつそのときに限る。また常に**アダマールの不等式**（Hadamard's inequality）
>
>    $$
>    \det G(v_1, \dots, v_n) \le \prod_{j=1}^n \lVert v_j\rVert^2 \tag{54.3}
>    $$
>
>    が成り立つ。等号が成立するための必要十分条件は、「ある$j$で$v_j = 0$であるか、または$v_1, \dots, v_n$が対ごとに直交する（すべての$i \ne j$で$\langle v_i, v_j\rangle = 0$）」ことである。

**証明.**
**(1)**
正規直交基底$\mathcal{E} = (e_1, \dots, e_N)$で$u_i = \sum_{a=1}^N (M_u)_{ai} e_a$、$v_j = \sum_{b=1}^N (M_v)_{bj} e_b$と展開し、$\langle e_a, e_b\rangle = \delta_{ab}$を使うと、

$$
\langle u_i, v_j\rangle = \sum_{a=1}^N \overline{(M_u)_{ai}}(M_v)_{aj} = (M_u^* M_v)_{ij}
$$

より$G(u; v) = M_u^* M_v$を得る。$n$次対称群$S_n$と行列式のライプニッツ展開を用い、添字列を$\mathbf{a} = (a_1, \dots, a_n) \in \{1, \dots, N\}^n$と書くと、

$$
\begin{aligned}
\det(M_u^* M_v)
&= \sum_{\pi \in S_n} \operatorname{sgn}(\pi)\prod_{j=1}^n \left(\sum_{a_j=1}^N \overline{(M_u)_{a_j j}}(M_v)_{a_j \pi(j)}\right) \\
&= \sum_{\mathbf{a} \in \{1, \dots, N\}^n} \left(\prod_{j=1}^n \overline{(M_u)_{a_j j}}\right)\sum_{\pi \in S_n}\operatorname{sgn}(\pi)\prod_{j=1}^n (M_v)_{a_j \pi(j)}
\end{aligned}
$$

と展開できる。内側の$\pi$の和は、$a_1, \dots, a_n$を行添字に並べた$n \times n$行列$(M_v)_{(a_1, \dots, a_n)}$の行列式に等しい。同じ行添字$a_i = a_k$（$i \ne k$）が重複する組では行列式が$0$になるため、とくに$n > N$では鳩の巣原理により全項が消えて$\det(M_u^* M_v) = 0$となる。

$n \le N$のとき、互いに相異なる$n$個組$(a_1, \dots, a_n)$は厳密増加組$J = (c_1 < \cdots < c_n) \in \mathcal{I}_{n, N}$と置換$\tau \in S_n$により$(a_1, \dots, a_n) = (c_{\tau(1)}, \dots, c_{\tau(n)})$と一意に書け、行の置換から$\det (M_v)_{(c_{\tau(1)}, \dots, c_{\tau(n)})} = \operatorname{sgn}(\tau)\det M_{v, J}$となる。したがって和を$J \in \mathcal{I}_{n, N}$でまとめれば、

$$
\begin{aligned}
\det(M_u^* M_v)
&= \sum_{J \in \mathcal{I}_{n, N}} \left(\sum_{\tau \in S_n} \operatorname{sgn}(\tau)\prod_{j=1}^n \overline{(M_u)_{c_{\tau(j)} j}}\right)\det M_{v, J} \\
&= \sum_{J \in \mathcal{I}_{n, N}} \overline{\det M_{u, J}}\,\det M_{v, J}
\end{aligned}
$$

を得る。右辺は$\mathbb{C}^{\binom{N}{n}}$の標準エルミート内積$\langle \mathbf{w}_{\mathcal{E}}(u), \mathbf{w}_{\mathcal{E}}(v)\rangle$であり、$u = v$とおけば式(54.1)および基底不変性（左辺の$\det G(v)$が$\mathcal{E}$に依らないこと）が直ちに従う。実内積空間で$n = N$なら$\mathcal{I}_{N, N} = \{(1, \dots, N)\}$の$1$元のみゆえ$\lvert\det M_v\rvert^2$に一致する。

**(2)**
$m := \binom{N}{n}$（$n > N$なら$m = 0$で両辺$0$）とおき、$\mathbb{C}^m$の標準内積における$2$つのベクトル$x := \mathbf{w}_{\mathcal{E}}(u),\ y := \mathbf{w}_{\mathcal{E}}(v)$にコーシー＝シュワルツの不等式を適用する。実際、$y = 0$なら両辺$0$、$y \ne 0$なら$t := \frac{\langle y, x\rangle}{\lVert y\rVert^2}$を代入した非負式

$$
0 \le \lVert x - ty\rVert^2 = \lVert x\rVert^2 - \frac{\lvert\langle x, y\rangle\rvert^2}{\lVert y\rVert^2}
$$

より$\lvert\langle x, y\rangle\rvert^2 \le \lVert x\rVert^2 \lVert y\rVert^2$を得る。ここへ(1)の等式を代入すれば不等式(54.2)が成り立つ。

**(3)**
まず線形従属判定を示す。もし$\sum_{j=1}^n c_j v_j = 0$となる非零係数$\mathbf{c} = (c_1, \dots, c_n)^{\mathsf{T}} \in \mathbb{C}^n \setminus \{\mathbf{0}\}$があれば、全$1 \le i \le n$で$(G(v)\mathbf{c})_i = \langle v_i, \sum_{j=1}^n c_j v_j\rangle = 0$ゆえ$\det G(v) = 0$である。逆に$\det G(v) = 0$なら$G(v)\mathbf{c} = \mathbf{0}$を満たす$\mathbf{c} \ne \mathbf{0}$が存在し、$w := \sum_{j=1}^n c_j v_j$に対して$\lVert w\rVert^2 = \mathbf{c}^* G(v)\mathbf{c} = 0$、正定値性より$w = 0$となって$v_1, \dots, v_n$は線形従属である。

次に不等式(54.3)と等号条件を示す。$v_1, \dots, v_n$が線形従属ならば、左辺は$0$で右辺は非負ゆえ(54.3)が成り立つ。このとき等号が成り立つのは右辺も$0$になるとき、すなわちある$j$で$v_j = 0$のときかつそのときに限る（線形従属かつ全非零の組は対ごとに直交し得ず、実際に対ごとに直交する非零ベクトル列は内積をとれば線形独立になるため、等号条件とも整合する）。

残る$v_1, \dots, v_n$が線形独立の場合（全$v_j \ne 0$）には、<!--ref:seesaw-theta-chains#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-1)<!--/ref--> (3)の証明と同様に、$V_n := \operatorname{span}_{\mathbb{C}}(v_1, \dots, v_n)$の正規直交基底$(q_1, \dots, q_n)$をグラム＝シュミット直交化で構成する。$V_0 := \{0\}$、$V_{j-1} := \operatorname{span}_{\mathbb{C}}(v_1, \dots, v_{j-1})$とおき、$q_1 := \frac{v_1}{\lVert v_1\rVert}$から順に、直交射影$p_{j-1} := \sum_{i=1}^{j-1} \langle q_i, v_j\rangle q_i \in V_{j-1}$と直交成分$v_j^\perp := v_j - p_{j-1} \ne 0$を定め、$q_j := \frac{v_j^\perp}{\lVert v_j^\perp\rVert}$とおく。

さらに<!--ref:theta-lifts#lem-53-1|第{n}章 補題 {n}.1-->[第53章 補題 53.1](./ch53-chained-theta-lifts-and-second-moment.md#lem-53-1)<!--/ref--> (3)により直交補空間$V_n^\perp$の正規直交基底$(q_{n+1}, \dots, q_N)$を補えば、最初の$n$個が$q_1, \dots, q_n$である$W$全体の正規直交基底$\mathcal{E} = (q_1, \dots, q_N)$が得られる。$\mathcal{E}$で表現すると$v_j$は$q_1, \dots, q_j$のみで表されるため、表現行列$M_v$は最初の$n$行が対角成分$r_{jj} = \lVert v_j^\perp\rVert > 0$の上三角行列$R$、残りの$N - n$行が零になる。よって(1)で$J = (1, \dots, n)$だけが残り、

$$
\det G(v_1, \dots, v_n) = \lvert\det R\rvert^2 = \prod_{j=1}^n \lVert v_j^\perp\rVert^2
$$

を得る。さらに各$j$で$p_{j-1} \in V_{j-1}$と$v_j^\perp \perp V_{j-1}$が直交するから、ピタゴラスの定理より

$$
\lVert v_j\rVert^2 = \lVert p_{j-1}\rVert^2 + \lVert v_j^\perp\rVert^2 \ge \lVert v_j^\perp\rVert^2 > 0
$$

が成り立つ。全$j$について掛け合わせればアダマールの不等式(54.3)が従う。また等号が成立するための必要十分条件は、すべての$j$で$\lVert p_{j-1}\rVert^2 = 0$すなわち$p_{j-1} = 0$となること、言い換えれば各$v_j = v_j^\perp$が前の$v_1, \dots, v_{j-1}$すべてと直交することである。これは$v_1, \dots, v_n$が対ごとに直交することと同値である。$\blacksquare$

ここで歴史的背景に触れておこう。**ジャック・アダマール**（Jacques Hadamard）が1893年に発表した整関数論文[`[Had1893]`](../references/bibliography.md#bib-had1893)（<!--ch:hadamard-product-->[第15章](./ch15-borel-caratheodory-and-hadamard-product.md)<!--/ch-->）とは別の1893年論文[`[HadDet93]`](../references/bibliography.md#bib-haddet93) §§1–3では、各成分が$\lvert a_{ij}\rvert \le 1$を満たす$n$次複素正方行列$A = (a_{ij}) \in M_n(\mathbb{C})$に対し、$\lvert\det A\rvert$の最大値がいくらになるかという問題が論じられた。定理 54.1 (1), (3)を$A$の列ベクトル$v_1, \dots, v_n \in \mathbb{C}^n$へ当てはめれば、各列で$\lVert v_j\rVert^2 = \sum_{i=1}^n \lvert a_{ij}\rvert^2 \le n$であるから、直ちに

$$
\lvert\det A\rvert = \sqrt{\det G(v_1, \dots, v_n)} \le \prod_{j=1}^n \lVert v_j\rVert \le n^{n/2}
$$

が導かれる。

複素数成分を許せば、この最大値$n^{n/2}$は任意の次数$n \in \mathbb{N}$で実際に達成される。$0 \le j, k \le n - 1$で添字づけた行列$A = (A_{jk})$を$A_{jk} := e(jk/n)$で定めると、すべての成分で$\lvert A_{jk}\rvert = 1$ゆえ各列$v_k$は$\lVert v_k\rVert^2 = n$を満たす。相異なる列$0 \le k \ne l \le n - 1$に対して$\zeta := e\bigl((l - k)/n\bigr)$とおくと$0 < \lvert l - k\rvert < n$より$\zeta \ne 1$かつ$\zeta^n = 1$であるから、等比和により

$$
\langle v_k, v_l\rangle = \sum_{j=0}^{n-1} \overline{e(jk/n)}\,e(jl/n) = \sum_{j=0}^{n-1} \zeta^j = \frac{1 - \zeta^n}{1 - \zeta} = 0
$$

となり、全列が対ごとに直交して定理 54.1 (3)から$\lvert\det A\rvert = n^{n/2}$が成り立つ。

さらに$n = 2, 3$で実数成分と複素数成分の違いを手計算で確かめよう。$n = 2$では実数成分だけで$\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$の列が直交し、$\lvert\det\rvert = 2 = 2^{2/2}$を達成する。

これに対し$n = 3$の実数行列$A = (a_{ij}) \in M_3(\mathbb{R})$（$\lvert a_{ij}\rvert \le 1$）が上界$3^{3/2} = 3\sqrt{3}$を達成するには、不等式鎖$\lvert\det A\rvert \le \prod_{j=1}^3 \lVert v_j\rVert \le 3^{3/2}$の双方で等号が成り立つ必要がある。とくに各列の二乗ノルムの上界$\sum_{i=1}^3 a_{ij}^2 \le 3$でも等号が必要となるため、全成分が$a_{ij} = \pm 1$でなければならない。ところが$\pm 1$のみからなる$2$本の列の内積は$3$つの$\pm 1$の和ゆえ必ず奇数になり$0$になれないため、実数成分の$3$次行列は上界$3\sqrt{3}$には届かない。

一方、複素数成分を許して$1$の原始$3$乗根$\omega := e(1/3)$を用いた$A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & \omega & \omega^2 \\ 1 & \omega^2 & \omega \end{pmatrix}$をとると、列同士の内積が$1 + \omega + \omega^2 = 0$で直交する。行列式そのものは$\det A = 3(\omega^2 - \omega) = -3\sqrt{3}\,i$であり、絶対値$\lvert\det A\rvert = 3\sqrt{3} = 3^{3/2}$が達成される。

---

<a id="sec-54-2"></a>
## §54.2 部分格子の指数と整化

::: prereq
### 整数の除法の原理とベズーの補題 | <!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->
補題 1.1の証明冒頭で示された任意の整数$a \in \mathbb{Z}$と自然数$d \in \mathbb{N}$に対する商・余り表示$a = qd + r$（$q, r \in \mathbb{Z},\ 0 \le r < d$）、および最大公約数のベズー表示。

### エルミート格子の$\mathbb{Z}$-自由性と自由アーベル群の部分群 | <!--ref:number-fields#prop-42-1|第{n}章 命題 {n}.1-->[第42章 命題 42.1](./ch42-number-fields-and-inert-primes.md#prop-42-1)<!--/ref-->・<!--ref:hermitian-lattices#thm-48-1|第{n}章 定理 {n}.1-->[第48章 定理 48.1](./ch48-hermitian-lattices-and-definite-unitary.md#thm-48-1)<!--/ref-->
総正定値エルミート空間内の$\mathcal{O}_E$-格子が有限階数の自由$\mathbb{Z}$-加群$\bigoplus_{a=1}^r \mathbb{Z} u_a$をなすこと、および階数$r$の自由$\mathbb{Z}$-加群の部分群が階数$k \le r$の自由$\mathbb{Z}$-加群になる性質。

### グラム行列と列の変換 | <!--ref:gram-upper-bound#thm-54-1|§{n}.1 定理 {n}.1-->[§54.1 定理 54.1](#thm-54-1)<!--/ref-->
表現行列とグラム行列の関係および行列式の変換則。
:::

自由$\mathbb{Z}$-加群（格子）$L$の中に同じ階数の部分格子$L' \subseteq L$があるとき、剰余群$L/L'$の位数$[L : L']$は基底変換行列の行列式とどのように結びつくのだろうか。また逆に、分母をもつベクトル組に整数行列を掛けて格子$L$の中へ収める操作（整化）では、必要な行列式の大きさがどう決まるだろうか。まず整数上の同じ階数の部分格子に関する指数の公式を、ユークリッドの互除法と整数列基本変形によって証明しよう。

<a id="prop-54-1"></a>
> **命題 54.1（同階数部分格子の指数とグラム行列式）**
> $n \in \mathbb{N}$とし、$L = \bigoplus_{i=1}^n \mathbb{Z}b_i$を階数$n$の自由$\mathbb{Z}$-加群、$L' = \bigoplus_{j=1}^n \mathbb{Z}b_j'$を$L' \subseteq L$なる同階数の部分格子とする。基底の変換関係を$b_j' = \sum_{i=1}^n U_{ij} b_i$（$U = (U_{ij}) \in M_n(\mathbb{Z})$、$\det U \ne 0$）と表すとき、次が成り立つ。
>
> 1. **列基本変形による上三角化と指数公式**
>    ある可逆整数行列$P \in \mathrm{GL}_n(\mathbb{Z})$が存在して、積$T := UP \in M_n(\mathbb{Z})$は対角成分$d_1, \dots, d_n \in \mathbb{N}$がすべて正である上三角行列になる。さらに集合$\mathcal{R} := \bigl\{\sum_{i=1}^n r_i b_i : r_i \in \mathbb{Z},\ 0 \le r_i < d_i\bigr\}$は剰余群$L/L'$の完全代表系を与え、
>
>    $$
>    [L : L'] = \prod_{i=1}^n d_i = \lvert\det U\rvert \in \mathbb{N}
>    $$
>
>    が成り立つ。
>
> 2. **実格子と複素格子の対比**
>    とくに$L$が実内積空間上の格子であるとき$\det G(b_1', \dots, b_n') = [L : L']^2 \det G(b_1, \dots, b_n)$が成り立つ。一方、複素内積空間上で複素係数の変換$v_j' = \sum_{k=1}^n U_{kj} v_k$（$U \in M_n(\mathbb{C})$）を施した場合は$\det G(v') = \lvert\det U\rvert^2 \det G(v)$である。

**証明.**
**(1)**
まず$U \in M_n(\mathbb{Z})$（$\det U \ne 0$）に対し、列に関する$3$種類の整数基本変形——(a) $2$列の交換、(b) ある列の$-1$倍、(c) 第$k$列に第$j$列（$j \ne k$）の整数倍を加える操作——はそれぞれ行列式$\pm 1$の整数行列を右から掛ける操作に対応し、いずれも$L'$（$U$の列が生成する$\mathbb{Z}$-部分加群）と$\lvert\det U\rvert$を不変に保つ。

$n$に関する帰納法で、このような列操作の合成$P \in \mathrm{GL}_n(\mathbb{Z})$により$T = UP$を対角成分が正の上三角行列にできることを示す。$n = 1$では$U = (u_{11})$（$u_{11} \ne 0$）に対し、$u_{11} > 0$なら$P = (1)$、$u_{11} < 0$なら$P = (-1)$で成り立つ。

$n \ge 2$とする。$U$に列基本変形を有限回施して得られる任意の行列$U' = (u'_{ij}) \in M_n(\mathbb{Z})$も$\det U' = \pm\det U \ne 0$を満たすため、第$n$行（最下行）に少なくとも$1$つ非零成分をもつ。したがって最下行の非零成分の絶対値の最小値

$$
m(U') := \min\bigl\{\lvert u'_{nj}\rvert : 1 \le j \le n,\ u'_{nj} \ne 0\bigr\} \in \mathbb{N}
$$

が正整数として定まる。

基本変形(a), (b)で$m(U')$を与える列を右端の第$n$列へ移し、符号を正にして$u'_{nn} = m(U') > 0$とおく。残りの各列$1 \le j \le n - 1$について、<!--ref:arithmetic-abel#lem-1-1|第{n}章 補題 {n}.1-->[第1章 補題 1.1](./ch01-arithmetic-and-abel-summation.md#lem-1-1)<!--/ref-->の証明冒頭の除法の原理により$u'_{nj} = q_j u'_{nn} + r_j$（$q_j, r_j \in \mathbb{Z},\ 0 \le r_j < u'_{nn}$）と書き、基本変形(c)で第$j$列から第$n$列の$q_j$倍を引くと、最下行は$(r_1, \dots, r_{n-1}, u'_{nn})$になる。

もしある$j$で余り$0 < r_j < u'_{nn}$が残れば、得られた行列$U''$では最下行の最小正成分が$1 \le m(U'') = \min_{r_j > 0} r_j < u'_{nn} = m(U')$と真に減少する。そこで再び新しい最小正成分を与える列を右端の第$n$列へ移し、同様の除算操作を繰り返す。正整数値$m(\cdot)$の狭義減少は有限回（高々$m(U)$回）で必ず止まるから、有限回の列基本変形の後にすべての余りが$r_1 = \cdots = r_{n-1} = 0$となって停止し、最下行が$(0, \dots, 0, d_n)$（$d_n \in \mathbb{N}$）に揃う。

このとき最下行で余因子展開すれば、左上$(n - 1) \times (n - 1)$小行列$U_1 \in M_{n-1}(\mathbb{Z})$について$d_n \det U_1 = \pm\det U \ne 0$となるため$\det U_1 \ne 0$である。帰納法の仮定により左側の$n - 1$列だけへの列操作$P_1 \in \mathrm{GL}_{n-1}(\mathbb{Z})$（最下行$(0, \dots, 0, d_n)$を動かさない）で$U_1 P_1$も対角成分$d_1, \dots, d_{n-1} \in \mathbb{N}$の上三角行列へ移せる。以上より所望の$P \in \mathrm{GL}_n(\mathbb{Z})$と上三角行列$T = UP = (t_{ij})$（$t_{ii} = d_i \in \mathbb{N},\ i > j \implies t_{ij} = 0$）が得られる。

$T$の第$1, \dots, n$列が定める新しい$L'$の$\mathbb{Z}$-基底を$(t_1, \dots, t_n)$（$t_j = \sum_{i=1}^j t_{ij} b_i$）と書く。任意の$x = \sum_{i=1}^n x_i b_i \in L$から$\mathcal{R}$の代表元を$1$つ取り出せることを示そう。まず第$n$成分を$x_n = q_n d_n + r_n$（$0 \le r_n < d_n$）と割って$x - q_n t_n$を作ると、第$n$成分が$r_n$になる。

次に$i = n - 1$から$1$まで降順に、残りの第$i$成分を$d_i$で割った商$q_i \in \mathbb{Z}$を用いて$q_i t_i$を引いていく。$t_i$は$b_1, \dots, b_i$の線形結合ゆえすでに確定した第$i + 1, \dots, n$成分を変えず、第$i$成分だけを$0 \le r_i < d_i$に収める。したがって$x - \sum_{i=1}^n q_i t_i \in \mathcal{R}$、すなわち$x \in \mathcal{R} + L'$である。

一意性を確かめるため、$r = \sum_{i=1}^n r_i b_i,\ r' = \sum_{i=1}^n r_i' b_i \in \mathcal{R}$について$r - r' \in L'$と仮定する。整数係数$c_1, \dots, c_n \in \mathbb{Z}$で$r - r' = \sum_{j=1}^n c_j t_j$と書けるから、第$n$成分から順に降順に比較すると、$r_n - r_n' = c_n d_n$と$\lvert r_n - r_n'\rvert < d_n$から$c_n = 0$・$r_n = r_n'$が強制される。以下同様に$i = n - 1, \dots, 1$で順に$c_i = 0$かつ$r_i = r_i'$が従い、$r = r'$を得る。よって$\mathcal{R}$は$L/L'$の完全代表系であり、

$$
[L : L'] = \#\mathcal{R} = \prod_{i=1}^n d_i = \det T = \lvert\det U\rvert \lvert\det P\rvert = \lvert\det U\rvert
$$

が成立する。

**(2)**
実内積空間では$b_j' = \sum_{i=1}^n U_{ij} b_i$のグラム行列が$G(b') = U^{\mathsf{T}} G(b) U$ゆえ$\det G(b') = (\det U)^2 \det G(b) = [L : L']^2 \det G(b)$となる。複素空間では$G(v') = U^* G(v) U$より$\det G(v') = \lvert\det U\rvert^2 \det G(v)$である。$\blacksquare$

小例$U = \begin{pmatrix} 2 & 1 \\ 4 & 5 \end{pmatrix}$（$\det U = 6$）で命題 54.1を確かめよう。最下行$(4, 5)$の最小正成分$4$が第$1$列にあるため、まず$5$を$4$で割った余り$1$を作る列操作$C_2 \leftarrow C_2 - C_1$を施すと$\begin{pmatrix} 2 & -1 \\ 4 & 1 \end{pmatrix}$となり、新しい最小正成分$1$が右端の第$2$列に現れる。続いて$4$を$1$で割る列操作$C_1 \leftarrow C_1 - 4 C_2$を施せば、直ちに上三角行列$T = \begin{pmatrix} 6 & -1 \\ 0 & 1 \end{pmatrix}$（$d_1 = 6,\ d_2 = 1$）に達する。

実際に対応する変換行列$P \in \mathrm{GL}_2(\mathbb{Z})$を計算すると、

$$
P = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ -4 & 1 \end{pmatrix} = \begin{pmatrix} 5 & -1 \\ -4 & 1 \end{pmatrix}
$$

（$\det P = 5 - 4 = 1$）であり、$UP = \begin{pmatrix} 2 & 1 \\ 4 & 5 \end{pmatrix}\begin{pmatrix} 5 & -1 \\ -4 & 1 \end{pmatrix} = \begin{pmatrix} 6 & -1 \\ 0 & 1 \end{pmatrix} = T$が成り立つ。代表系は$0 \le r_2 < d_2 = 1$より$r_2 = 0$に限られ、$\mathcal{R} = \{r_1 b_1 : r_1 \in \mathbb{Z},\ 0 \le r_1 \le 5\}$のちょうど$6 = \lvert\det U\rvert$個になる。

命題 54.1は、$L' \subseteq L$という単一の部分格子の指数$[L : L']$を扱った。逆に、分母をもつ有理ベクトル組$y_1, \dots, y_n \in \mathbb{Q}^n$に整数行列$u \in M_n(\mathbb{Z})$を掛けて$\mathbb{Z}^n$の中へ収める（整化する）場合にも、行に座標を並べた行列$Y$に対して$u Y \in M_n(\mathbb{Z})$から$\lvert\det u\rvert \ge \lvert\det Y\rvert^{-1}$という下界が現れる。

これに対し次節で定式化する同時整化指数`IndexLe`は、単一の整数格子指数とは異なり、各素数$\ell$と各$\ell$進同型$\iota \mid \ell$ごとに行列$u \in M_n(\mathcal{O}_\iota)$を取り直せる一方、固定した$\iota$のもとでレベル積が$\ell$と互いに素なすべての許容捻りに対して共通の$u$で同時に整化する概念である。

---

<a id="sec-54-3"></a>
## §54.3 体自己同型の捻りと同時整化指数

::: prereq
### 総定値ユニタリ群上の代数的保型形式と質量重み付き内積 | <!--ref:algebraic-automorphic-forms#thm-49-2|第{n}章 定理 {n}.2-->[第49章 定理 49.2](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-2)<!--/ref-->・<!--ref:algebraic-automorphic-forms#def-49-3|定義 {n}.3-->[定義 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#def-49-3)<!--/ref-->・<!--ref:algebraic-automorphic-forms#thm-49-3|定理 {n}.3-->[定理 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-3)<!--/ref-->
有限二重剰余類集合上の代数的保型形式の座標分解と、安定化群の位数逆数および体積因子による質量重み付き内積。

### 二本のテータリフト鎖と保型シーソー恒等式 | <!--ref:seesaw-theta-chains#sec-52-4|第{n}章 §{n}.4-->[第52章 §52.4](./ch52-theta-lifts-and-seesaw-duality.md#sec-52-4)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-52-2|定理 {n}.2-->[定理 52.2](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-2)<!--/ref-->
総正定値な上段鎖$X_0, \dots, X_m$と、不定値$Y_0$から総正定値な終点$Y_m$へ至る下段鎖$Y_0, \dots, Y_m$、分岐出発形式空間$S = \mathcal{A}_0^{\mathrm{ram}}(X_0)$、ポアンカレ写像$\Pi$、および許容捻り$\xi$に対する下の鎖の合成リフト$\iota_\xi\colon \mathcal{P}(Y_0) \to \mathcal{A}(Y_m)$。

### 良い型の目標空間と正規化ポアンカレ写像 | <!--ref:theta-lifts#def-53-2|第{n}章 定義 {n}.2-->[第53章 定義 53.2](./ch53-chained-theta-lifts-and-second-moment.md#def-53-2)<!--/ref-->・<!--ref:theta-lifts#thm-53-5|定理 {n}.5-->[定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->
良い型の目標空間$\mathcal{H}_0 \subseteq \mathcal{P}(Y_0)$（$d_{\mathrm{T}} = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）と正規化ポアンカレ写像$\mathfrak{p}_h\colon S \to \mathcal{H}_0$。

### グラム行列式と外積版コーシー＝シュワルツの不等式 | <!--ref:gram-upper-bound#thm-54-1|§{n}.1 定理 {n}.1-->[§54.1 定理 54.1](#thm-54-1)<!--/ref-->・<!--ref:gram-upper-bound#prop-54-1|§{n}.2 命題 {n}.1-->[§54.2 命題 54.1](#prop-54-1)<!--/ref-->
複素グラム行列式、混合グラム行列式の外積版コーシー＝シュワルツの不等式(54.2)、および部分格子の指数。
:::

なぜ<!--ch:theta-lifts-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)<!--/ch-->では固定された複素内積空間$\mathcal{H}_0$上の長さだけを扱っていたのに、ここで連続とは限らない複素数体の全自己同型$\sigma\colon \mathbb{C} \to \mathbb{C}$を持ち出すのだろうか。その理由は、<!--ch:arithmetic-lower-bound-->[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->で数体の積公式を用いてグラム行列式の下界を引き出す場面にある。代数的数$\alpha \ne 0$について積公式を使うには、ある埋め込みでの$\lvert\alpha\rvert$を下から押さえるために、すべての無限素点（ガロア共役）での絶対値を上から抑えることと、すべての有限素点での分母（付値）を制御することを併せる必要がある。

座標が具体的にどの有限次代数体に属するかを毎回追跡する代わりに、サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)（宣言`New.Data.targetLattice`, `New.TwistedLattice.normSqAt`, `New.TwistedLattice.CovolumeLe`）は$\mathbb{C}$のすべての体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$で座標を捻ったグラム行列式を最初から一斉に抑えておく。ここで、<!--ch:seesaw-theta-chains-->[第52章](./ch52-theta-lifts-and-seesaw-duality.md)<!--/ch-->で定めた下の鎖の$m$段合成テータリフト$\iota_\xi\colon \mathcal{P}(Y_0) \to \mathcal{A}(Y_m)$を目標空間$\mathcal{H}_0 \subseteq \mathcal{P}(Y_0)$へ制限した写像

$$
\Theta_\xi := \iota_\xi|_{\mathcal{H}_0}\colon \mathcal{H}_0 \to \mathcal{A}(Y_m)
$$

を本章で初めて定義し、とくに自明な捻り$\xi = 1$のとき$\Theta_1 := \iota_1|_{\mathcal{H}_0}$と記す。

終点$Y_m$は総正定値であり、さらに最終レベルでは各二重剰余類代表元の安定化群が自明であるため、<!--ref:algebraic-automorphic-forms#thm-49-2|第{n}章 定理 {n}.2-->[第49章 定理 49.2](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-2)<!--/ref-->により最終空間は各類代表元上の重み表現である**ワイル加群**（Weyl module、**ヘルマン・ワイル** Hermann Weyl にちなむ代数表現）の直和に分解する。`New.Data.targetLattice`および`normSqAt_targetLattice`により、各類代表元ごとにワイル加群の標準基底で展開した座標列ベクトル$z(y) \in \mathbb{C}^K$をとれば、最終空間上の質量重み付き内積は正定値有理対称行列$H \in M_K(\mathbb{Q})$によって$z(y')^* H z(y)$と表される。

<a id="def-54-2"></a>
> **定義 54.2（$\sigma$-捻りグラム行列と余体積上界$\operatorname{CovolumeLe}$）**
> <!--ch:behrend-iwasawa-tower..theta-lifts-->[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)〜[第53章](./ch53-chained-theta-lifts-and-second-moment.md)<!--/ch-->で構成した全仮定（各尺度が十分大きいこと、指定された$X_0, Y_0$、レベル、$M, N$、分岐条件、および同じ正規化ポアンカレ写像$\mathfrak{p}_h\colon S \to \mathcal{H}_0$）を満たすデータ$D$を固定する。ただし$S := \mathcal{A}_0^{\mathrm{ram}}(X_0)$は分岐出発形式空間、$\mathcal{H}_0 \subseteq \mathcal{P}(Y_0)$は標的空間（$d_{\mathrm{T}} := \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）、また$\Theta_\xi := \iota_\xi|_{\mathcal{H}_0}$とする。
>
> 1. **自明な捻りの最終座標と重み行列$H$**
>    各$y \in \mathcal{H}_0$に対し、自明な捻りによる$m$段目の最終空間へのリフト$\Theta_1 y \in \mathcal{A}(Y_m)$が最終レベルの類代表元ごとにワイル加群の標準基底でとる座標値を並べた列ベクトルを$z(y) := \operatorname{coord}(\Theta_1 y) \in \mathbb{C}^K$（$K \in \mathbb{N}$）とおく。また最終座標空間上の質量重み付きエルミート内積を与える正定値有理対称行列を$H \in M_K(\mathbb{Q})$（$H^{\mathsf{T}} = H$かつ全$w \in \mathbb{C}^K \setminus \{\mathbf{0}\}$で$w^* H w > 0$）とする。
>
> 2. **体自己同型$\sigma$による捻りとグラム行列式**
>    連続性を仮定しない任意の体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$に対し、$z(y)$の成分ごとに$\sigma$を施した列ベクトルを$z_\sigma(y) := \sigma\bigl(z(y)\bigr) \in \mathbb{C}^K$と書き、$\sigma$-捻り二乗ノルムを
>
>    $$
>    \lVert \Theta_1 y\rVert_\sigma^2 := z_\sigma(y)^* H z_\sigma(y) \ge 0
>    $$
>
>    と定める。$n \in \mathbb{N}$と$n$組$y = (y_1, \dots, y_n) \in \mathcal{H}_0^n$に対し、$\sigma$-捻りグラム行列を
>
>    $$
>    G_\sigma(y) := \bigl(z_\sigma(y_i)^* H z_\sigma(y_j)\bigr)_{1 \le i, j \le n} \in M_n(\mathbb{C})
>    $$
>
>    と定める（$\mathbb{C}^K$に内積$\langle u, w\rangle_H := u^* H w$を入れれば定理 54.1 (1)より$\det G_\sigma(y) \in \mathbb{R}_{\ge 0}$）。
>
> 3. **余体積上界$\operatorname{CovolumeLe}$**
>    実数$c \in \mathbb{R}$に対し、すべての体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$について
>
>    $$
>    \det G_\sigma(y) \le \exp(c)
>    $$
>
>    が成り立つことを$\operatorname{CovolumeLe}(y, c)$と記す。

ここで注意したいのは、連続でない体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$は複素共役を保つとは限らないため、$\sigma(\det G_{\mathrm{id}}(y))$と$\det G_\sigma(y)$が一般に等しくないことである。

たとえば、$\omega := e(1/3)$と実立方根$\alpha := \sqrt[3]{2} \in \mathbb{R}_{>0}$が生成する体$F_0 := \mathbb{Q}(\omega)(\alpha) = \mathbb{Q}(\alpha, \omega) \subset \mathbb{C}$を考えよう。多項式$X^3 - 2 \in \mathbb{Q}[X]$は有理根をもたないから$\mathbb{Q}$上既約であり、また$[\mathbb{Q}(\omega) : \mathbb{Q}] = 2$であるため$X^3 - 2$が$\mathbb{Q}(\omega)$内に根$\beta$をもつと$[\mathbb{Q}(\beta) : \mathbb{Q}] = 3$が$2$を割り不合理になる。よって$X^3 - 2$は$3$次多項式として$\mathbb{Q}(\omega)$上でも既約であり（<!--ref:polynomial-rings#lem-26-2|第{n}章 補題 {n}.2-->[第26章 補題 26.2](./ch26-ideals-and-polynomial-rings.md#lem-26-2)<!--/ref--> (2)）、代入$X \mapsto \omega\alpha$によって$\sigma_0(\omega) = \omega$かつ$\sigma_0(\alpha) = \omega\alpha$を満たす体自己同型$\sigma_0 \in \operatorname{Aut}(F_0)$が定まる（具体的な構成と一意性は<!--ex:gram-upper-bound#exr-54-4|問題 {n}.4-->[問題 54.4](../exercises/ex54.md#exr-54-4)<!--/ex--> (1)で扱う）。

この$\sigma_0 \in \operatorname{Aut}(F_0)$を$\mathbb{C}$全体の自己同型へ延ばすため、**ジェームズ・ミルン**（James S. Milne）の講義録[`[MilneFT22]`](../references/bibliography.md#bib-milneft22)（*Fields and Galois Theory*, v5.10, 2022年9月）の結果を本書では証明せず用いる。まず`[MilneFT22]` Theorem 9.13（p. 116、超越基底の存在）により拡大$\mathbb{C}/F_0$の超越基底$B \subset \mathbb{C}$をとると、$B$の各元を固定することで$\sigma_0$が有理関数体（純超越拡大）$F_0(B)$上の体自己同型$\tilde{\sigma}_0 \in \operatorname{Aut}(F_0(B))$へ一意に延長される（同 Proposition 9.16, Remarks 9.17–9.18, p. 117参照）。$\mathbb{C}$は$F_0(B)$上の代数的拡大かつ代数閉体ゆえ$F_0(B)$の代数閉包であり、埋め込み$F_0(B) \xrightarrow{\tilde{\sigma}_0} F_0(B) \hookrightarrow \mathbb{C}$に対して同 Theorem 6.6（p. 90、代数閉包への埋め込みの延長と同型）を適用すれば、$\sigma|_{F_0} = \sigma_0$を満たす$\sigma \in \operatorname{Aut}(\mathbb{C})$が得られる。

この$\sigma$に対し、$K = 1,\ H = (1),\ z = (\sqrt[3]{2}) \in \mathbb{C}$をとってみよう。$\det G_{\mathrm{id}} = \overline{\sqrt[3]{2}}\sqrt[3]{2} = \sqrt[3]{4} \in \mathbb{R}_{>0}$に$\sigma$を施した値は$\sigma(\det G_{\mathrm{id}}) = (\omega\sqrt[3]{2})^2 = \omega^2\sqrt[3]{4} \notin \mathbb{R}$となる一方、$\det G_\sigma = \lvert\sigma(\sqrt[3]{2})\rvert^2 = \lvert\omega\sqrt[3]{2}\rvert^2 = \sqrt[3]{4}$は正の実数のままである。

このように体自己同型と複素共役は一般に可換でない<!--mn:mn-54-2-->ため、$\sigma(\det G_{\mathrm{id}}(y))$の絶対値を抑えるには$\det G_\sigma(y)$を直接等値するのではなく、複素共役を挟んでねじれを打ち消す別の自己同型$\sigma'$と混合グラム行列を組む必要がある。

::: margin mn-54-2 | 非連続な体自己同型と混合グラム行列 | 体自己同型と複素共役は一般に可換でない
複素数体$\mathbb{C}$の体自己同型で連続なものは恒等写像と複素共役の$2$つだけですが、超越基底を介して構成される非連続な自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$には、$\sqrt[3]{2} \mapsto \omega\sqrt[3]{2}$のように実数を非実数へ移すものが存在します（[`[MilneFT22]`](../references/bibliography.md#bib-milneft22) Remark 9.18）。そのため一般には$\sigma(\overline{w}) = \overline{\sigma(w)}$とならず、$\sigma'(w) := \overline{\sigma(\overline{w})}$とおいて$\sigma(\overline{w}) = \overline{\sigma'(w)}$と書き換えます。
:::

<a id="lem-54-1"></a>
> **補題 54.1（$\operatorname{CovolumeLe}$からの共役グラム行列式上界）**
> 定義 54.2のデータ$D$において、$y = (y_1, \dots, y_n) \in \mathcal{H}_0^n$と$c \in \mathbb{R}$が$\operatorname{CovolumeLe}(y, c)$を満たすならば、すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して
>
> $$
> \bigl\lvert\sigma\bigl(\det G_{\mathrm{id}}(y)\bigr)\bigr\rvert \le \exp(c)
> $$
>
> が成り立つ。なおこの証明では、$\Theta_1$の単射性も$\det G_{\mathrm{id}}(y)$の下界も用いない。

**証明.**
$\sigma \in \operatorname{Aut}(\mathbb{C})$を$1$つ固定し、写像$\sigma'\colon \mathbb{C} \to \mathbb{C}$を$\sigma'(w) := \overline{\sigma(\overline{w})}$（$w \in \mathbb{C}$）と定める。複素共役$w \mapsto \overline{w}$と$\sigma$はいずれも全単射かつ環準同型であるため、合成$\sigma' \in \operatorname{Aut}(\mathbb{C})$も$\mathbb{C}$の体自己同型であり、任意の$w \in \mathbb{C}$について$\sigma(\overline{w}) = \overline{\sigma'(w)}$が成り立つ。

$G_{\mathrm{id}}(y)$の$(i, j)$成分は$z(y_i)^* H z(y_j) = \sum_{a, b = 1}^K \overline{z_a(y_i)}\,H_{ab}\,z_b(y_j)$である。ここで$H \in M_K(\mathbb{Q})$は有理行列であり、任意の体準同型$\sigma\colon \mathbb{C} \to \mathbb{C}$は$\mathbb{Q}$を各点固定（$\sigma(H_{ab}) = H_{ab}$）するため、$\sigma$を$(i, j)$成分に施すと

$$
\begin{aligned}
\sigma\bigl((G_{\mathrm{id}}(y))_{ij}\bigr)
&= \sum_{a, b = 1}^K \sigma\bigl(\overline{z_a(y_i)}\bigr)\,H_{ab}\,\sigma\bigl(z_b(y_j)\bigr) \\
&= \sum_{a, b = 1}^K \overline{\sigma'\bigl(z_a(y_i)\bigr)}\,H_{ab}\,\sigma\bigl(z_b(y_j)\bigr) \\
&= z_{\sigma'}(y_i)^* H z_\sigma(y_j)
\end{aligned}
$$

となる。行列式は成分の多項式ゆえ、$\mathbb{C}^K$に内積$\langle u, w\rangle_H := u^* H w$を入れた混合グラム行列$G\bigl(z_{\sigma'}(y); z_\sigma(y)\bigr)$について$\sigma\bigl(\det G_{\mathrm{id}}(y)\bigr) = \det G\bigl(z_{\sigma'}(y); z_\sigma(y)\bigr)$が成り立つ。

ここに定理 54.1 (2)の外積版コーシー＝シュワルツの不等式(54.2)を適用し、仮定$\operatorname{CovolumeLe}(y, c)$を$\sigma'$と$\sigma$の双方に使えば、

$$
\begin{aligned}
\bigl\lvert\sigma\bigl(\det G_{\mathrm{id}}(y)\bigr)\bigr\rvert^2
&= \bigl\lvert\det G\bigl(z_{\sigma'}(y); z_\sigma(y)\bigr)\bigr\rvert^2 \\
&\le \det G_{\sigma'}(y)\,\det G_\sigma(y) \\
&\le \exp(c)\exp(c) = \exp(2c)
\end{aligned}
$$

を得る。両辺は非負実数ゆえ非負平方根をとれば$\lvert\sigma(\det G_{\mathrm{id}}(y))\rvert \le \exp(c)$となる。$\blacksquare$

なお<!--ex:gram-upper-bound#exr-54-4|問題 {n}.4-->[問題 54.4](../exercises/ex54.md#exr-54-4)<!--/ex-->では、重み行列$H$が無理成分をもつと補題 54.1が実際に破綻することを反例で確かめる。

続いて有限素点での整性と分母の制御を定式化しよう。[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.PrimePadicIso`, `New.Data.mem_integralVectors_targetLattice`, `New.PrimePadicIso.Carries`, `New.TwistedLattice.IndexLe`に従い、抽象体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$と$2$種類の整性（出発側の整形式と標的側の$\iota$-整ベクトル）を区別して定義する。なお$\mathbb{C}$と$\overline{\mathbb{Q}_\ell}$はともに標数$0$かつ$\mathbb{Q}$上同じ（非可算の）超越次数をもつ代数閉体であるため、体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$の存在はミルン[`[MilneFT22]`](../references/bibliography.md#bib-milneft22) Proposition 9.16 および Remark 9.17（p. 117）によって保証される。

<a id="def-54-3"></a>
> **定義 54.3（$\ell$進同型$\iota$・$2$種類の整性と同時整化指数$\operatorname{IndexLe}$）**
> 定義 54.2のデータ$D$において、各素数$\ell \in \mathcal{P}$に対して$\overline{\mathbb{Q}_\ell}$を$\mathbb{C}_\ell$へ埋め込み、$\lvert\ell\rvert_\ell = \ell^{-1}$で正規化した$\ell$進絶対値$\lvert\cdot\rvert_\ell$を与える。このとき抽象的体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$を「$\iota \mid \ell$」と記し、$\iota$に関する付値環を
>
> $$
> \mathcal{O}_\iota := \bigl\{z \in \mathbb{C} : \lvert\iota(z)\rvert_\ell \le 1\bigr\}
> $$
>
> と定める。出発側の整形式空間と標的側の整格子には[`[Ser26]`](../references/bibliography.md#bib-ser26)で定めた各整構造を用いる。
>
> 1. **出発側と標的側の$2$種類の整性**
>    - **出発側（`integralRamified`）**
>      テータリフトを施す前の分岐出発空間$S = \mathcal{A}_0^{\mathrm{ram}}(X_0)$において、すべての素数$\ell \in \mathcal{P}$とすべての$\iota \mid \ell$について$\iota$の素点で`integralSourceForms`に属する元全体の集合を$S_{\mathbb{Z}} \subseteq S$と記す。
>    - **標的側（$\iota$-整性）**
>      ある素数$\ell \in \mathcal{P}$と$\iota \mid \ell$を固定する。<!--ref:seesaw-theta-chains#sec-52-6|第{n}章 §{n}.6-->[第52章 §52.6](./ch52-theta-lifts-and-seesaw-duality.md#sec-52-6)<!--/ref-->で定めた$1$つの許容捻り指標$\xi$（有限素点集合$Q$、$Q \cap \overline{Q} = \varnothing$、各$w \in Q$の指定剰余指標$\psi_w$、およびノルム積$\operatorname{normQ}(\xi) := \prod_{w \in Q}\mathrm{N}(w)$；$Q = \varnothing$のときは空積$\operatorname{normQ}(1) = 1$）が、すべての$w \in Q$とすべての$1 \le j \le m$に対して$\psi_w^j \ne 1$を満たすとき、$\xi$を$m$重許容捻り（`MFoldTwist`）と呼ぶ（$Q = \varnothing$では空条件として満たされるため自明な捻り$\xi = 1$も含む）。$y \in \mathcal{H}_0$が**$\iota$-整**（$\iota$-integral）であるとは、$\gcd(\operatorname{normQ}(\xi), \ell) = 1$を満たすすべての$m$重許容捻り$\xi$に対して、リフト像$\Theta_\xi y \in \mathcal{A}(Y_m)$が$\iota$の素点における`integralForms`に**同時に**属することをいう。
>
> 2. **同時整化（`Carries`）**
>    $n$組$y = (y_1, \dots, y_n) \in \mathcal{H}_0^n$、$\iota \mid \ell$、および実数$e_\ell \ge 0$に対し、ある$n \times n$行列$u = (u_{ik}) \in M_n(\mathcal{O}_\iota)$が存在して次の$2$条件を満たすとき、$\iota$は指数$e_\ell$で$y$を**同時整化する**（carries）という：
>
>    - (a) 行列式の絶対値下界：$\lvert\iota(\det u)\rvert_\ell \ge \ell^{-e_\ell}$。
>    - (b) 行結合の同時整性：すべての$1 \le i \le n$について、線形結合$\sum_{k=1}^n u_{ik} y_k \in \mathcal{H}_0$は上の(1)の意味で$\iota$-整である。
>
>    ここで$u \in M_n(\mathcal{O}_\iota)$は列族$y$と$\iota$に依存して選び直してよいが、固定した$\iota$のもとで$\gcd(\operatorname{normQ}(\xi), \ell) = 1$を満たすすべての$m$重許容捻り$\xi$に対して共通でなければならない。
>
> 3. **同時整化指数上界$\operatorname{IndexLe}$**
>    実数$\delta \in \mathbb{R}$に対し、非負実数の族$(e_\ell)_{\ell \in \mathcal{P}}$（各$e_\ell \ge 0$、**有限台であることは仮定しない**）が存在して次の$2$条件を満たすとき、$\operatorname{IndexLe}(y, \delta)$が成り立つと定める：
>
>    - (i) 任意の有限素数集合$U \subset \mathcal{P}$について$\sum_{\ell \in U} e_\ell \log \ell \le \delta$が成り立つ。
>    - (ii) すべての素数$\ell \in \mathcal{P}$とすべての$\iota \mid \ell$が指数$e_\ell$で$y$を同時整化する。

定義 54.3 (2)がなぜ「単なる各列の分母払い」や「単一の格子指数」ではなく**行結合による同時整化**になっているのかを、$\ell = 2,\ \iota \mid 2$の$2$次元模型で手計算してみよう。$\mathbb{C}^2$において標準格子$\mathcal{O}_\iota^2 \subset \mathbb{C}^2$を整とする模型を考え、まず自明な捻り$\Theta_1 = \operatorname{id}$だけについて$2$本のベクトル

$$
\begin{aligned}
y_1 &= \begin{pmatrix} 1/2 \\ 0 \end{pmatrix}, \\
y_2 &= \begin{pmatrix} 1/2 \\ 1 \end{pmatrix}
\end{aligned}
$$

をとる。もし列ごとに分母を払う対角行列$u_{\mathrm{diag}} = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$しか使わなければ、$\lvert\iota(\det u_{\mathrm{diag}})\rvert_2 = \lvert 4\rvert_2 = 2^{-2}$となり指数$e_2 = 2$を要する。しかし$y_1$と$y_2$は第$1$成分の半整数部分$\frac{1}{2}$を共有しているため、行結合の変換行列$u = \begin{pmatrix} 2 & 0 \\ -1 & 1 \end{pmatrix} \in M_2(\mathcal{O}_\iota)$をとれば

$$
\begin{aligned}
u_{11}y_1 + u_{12}y_2 &= 2y_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix} \in \mathcal{O}_\iota^2, \\
u_{21}y_1 + u_{22}y_2 &= -y_1 + y_2 = \begin{pmatrix} 0 \\ 1 \end{pmatrix} \in \mathcal{O}_\iota^2
\end{aligned}
$$

となって整化され、しかも行列式は$\det u = 2$ゆえ$\lvert\iota(\det u)\rvert_2 = 2^{-1}$、すなわち**指数$e_2 = 1$**で済む。

さらにこの模型で$e_2 = 1$が最小であることも確かめられる。$y_1, y_2$を行に並べた座標行列$Y := \begin{pmatrix} 1/2 & 0 \\ 1/2 & 1 \end{pmatrix}$を用いると、$u Y \in M_2(\mathcal{O}_\iota)$より行列式も$\mathcal{O}_\iota$に入り、$1 \ge \lvert\iota(\det(uY))\rvert_2 = \lvert\iota(\det u)\rvert_2 \lvert\frac{1}{2}\rvert_2 = 2\lvert\iota(\det u)\rvert_2$、したがって$\lvert\iota(\det u)\rvert_2 \le 2^{-1}$となって$e_2 \ge 1$が強制されるからである。

ではここに、$\gcd(\operatorname{normQ}(\xi), 2) = 1$なる非自明な捻り$\Theta_\xi\colon \mathbb{C}^2 \to \mathbb{C}^2$も同時に整化する条件が加わると何が起きるだろうか。$\Theta_\xi(w_1, w_2) := (w_1 + w_2, w_2)^{\mathsf{T}}$のように表現行列$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$が$\mathcal{O}_\iota$成分であるため標準格子$\mathcal{O}_\iota^2$を保つ場合には、上の同じ$u$で$2\Theta_\xi y_1 = (1, 0)^{\mathsf{T}}$かつ$-\Theta_\xi y_1 + \Theta_\xi y_2 = (1, 1)^{\mathsf{T}} \in \mathcal{O}_\iota^2$が保たれ$e_2 = 1$のまま収まる。

逆に、もし$\Theta_\xi(w_1, w_2) := (w_1, \frac{1}{2}w_2)^{\mathsf{T}}$であったなら、$-\Theta_\xi y_1 + \Theta_\xi y_2 = (0, \frac{1}{2})^{\mathsf{T}} \notin \mathcal{O}_\iota^2$となって同じ$u$は使えない。そこで$\Theta_\xi y_1, \Theta_\xi y_2$の座標を行に並べた行列

$$
Y_\xi := \begin{pmatrix} 1/2 & 0 \\ 1/2 & 1/2 \end{pmatrix}
$$

を定義すると、$u Y_\xi \in M_2(\mathcal{O}_\iota)$と$\det Y_\xi = \frac{1}{4}$から$1 \ge \lvert\iota(\det(u Y_\xi))\rvert_2 = 4\lvert\iota(\det u)\rvert_2$すなわち$e_2 \ge 2$が従い、一方で$u = 2I_2$をとれば$Y$と$Y_\xi$の両方を同時に整化できるため最小指数は$e_2 = 2$となる。このように「すべての許容捻り$\xi$に共通の$u$で整化する」という条件こそが、<!--ch:arithmetic-lower-bound-->[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->で基底補充列の行列式比をヘッケ$L$値の比へ結びつける際の算術的な要になる。

---

<a id="sec-54-4"></a>
## §54.4 局所素数和の分解と正規化因子

::: prereq
### 二次ひねり残差と定数$c_1$ | <!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->・<!--ref:dirichlet-grh#prop-41-2|命題 {n}.2-->[命題 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-2)<!--/ref-->
対数微分結合の$s = 1$での実数定数$c_q = H(1)$（とくに$q = 1$のときの$c_1$）の定義と基本性質。

### 素数$d \equiv 7 \pmod 8$の虚$2$次体での分解法則 | <!--ref:cm-fields-inert-primes#cor-43-1|第{n}章 系 {n}.1-->[第43章 系 43.1](./ch43-cm-fields-and-inert-primes.md#cor-43-1)<!--/ref-->
$K = \mathbb{Q}(\sqrt{-d})$において、$p = 2$は分解（$\chi_{-d}(2) = +1$）、$p = d$は分岐（$\chi_{-d}(d) = 0$）、$p \notin \{2, d\}$では$\chi_{-d}(p) = \left(\frac{p}{d}\right) = \pm 1$により分解（$+1$）か不活性（$-1$）かが定まること、および$18480 \mid q_0$の素因数がすべて$K$で分解すること。

### CM周期尺度と原点微分の付値下界 | <!--ref:cm-theta-behrend#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-cm-theta-and-inert-divisibility.md#prop-50-1)<!--/ref-->・<!--ref:cm-theta-behrend#thm-50-2|定理 {n}.2-->[定理 50.2](./ch50-cm-theta-and-inert-divisibility.md#thm-50-2)<!--/ref-->・<!--ref:cm-theta-behrend#prop-50-4|命題 {n}.4-->[命題 50.4](./ch50-cm-theta-and-inert-divisibility.md#prop-50-4)<!--/ref-->
CM周期尺度$\Omega$によるスケーリング、および非分解素数におけるCMテータ原点微分の$p$進付値下界の構造。

### 許容データと衝突数を抑えた配置 | <!--ref:behrend-iwasawa-tower#lem-51-2|第{n}章 補題 {n}.2-->[第51章 補題 51.2](./ch51-behrend-sphere-and-iwasawa-tower.md#lem-51-2)<!--/ref-->・<!--ref:behrend-iwasawa-tower#def-51-3|定義 {n}.3-->[定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-51-3|定理 {n}.3-->[定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->
十分大きな自然数$x$に対する許容データ$D$、衝突数を抑えた配置$T \subseteq \Phi_-$、重み$\kappa$、および各尺度$x, x_1, b, a = xb$と補助レベル素数$N$の配置。
:::

なぜ<!--ch:theta-lifts-->[第53章](./ch53-chained-theta-lifts-and-second-moment.md)<!--/ch-->ではポアンカレ写像$\Pi$をそのまま使わず、正の有理定数$c_{\mathrm{B}}$（`invGainFactor`）を掛けて正規化した写像$\mathfrak{p}_h = c_{\mathrm{B}} c_{\mathrm{ss}}^{-1} (F_h|_S)$を使ってきたのだろうか。無限素点での解析評価では、正規化前のリフト像の二乗ノルム上界にジェット量や主素数和から来る大きな正の項が乗る。

一方、<!--ch:cm-theta-behrend-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)<!--/ch-->で確立した非分解素数ごとのCMテータ原点微分の高い可除性により、像から各素数冪を割り出しても整性を保つことができる。そこでこの可除性の利得を相殺するように$c_{\mathrm{B}} \in \mathbb{Q}_{>0}$を掛けることで、無限素点の上界に現れていた正の素数和を打ち消し、指数部に$h_{\mathrm{main}}$と合計残差$R$の項だけを残せるのである。まずデータ$D$に含まれる諸量を揃えよう。

<a id="def-54-4"></a>
> **定義 54.4（ジェット量・有限素数和・主項および合計残差）**
> 定義 54.2のデータ$D$において、<!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-51-3|定理 {n}.3-->[定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->の十分大きな自然数$x$に対する諸不変量を用いる（$(z)_+ := \max(z, 0)$）。
>
> 1. **CM型・重み$\kappa$および尺度パラメータ**
>    虚$2$次体$K = \mathbb{Q}(\sqrt{-d})$（二次指標$\chi_K = \chi_{-d}$）、CM体$E$（拡大次数$n_E = 2f$、判別式$d_E$、根判別式$\mathrm{rd}_E := \lvert d_E\rvert^{1/n_E} > 0$）、CM型$\Phi$（$f := \#\Phi \in \mathbb{N}$）、$\Phi_a := \Phi_+ \subseteq \Phi$、および$T \subseteq \Phi_-$（$\Phi_a \cap T = \varnothing$）を固定する。整数尺度$1 \le x \le x_1 \le b$は$a := xb$、$a/x_1 \in \mathbb{N}$、$x^{99} \le b$、$\log b \ge 5$を満たし、鎖長$m \in \mathbb{N}$、$k := r + 1 - m \in \mathbb{N}$、レベル$M \in \mathbb{N}$、補助素数$N > x_1$が定まっている。重み$\kappa\colon \Phi \to \mathbb{N}$を
>
>    $$
>    \kappa(\tau) :=
>    \begin{cases}
>    b & (\tau \in T), \\
>    \dfrac{a}{x_1} & (\tau \in \Phi \setminus T)
>    \end{cases}
>    $$
>
>    と定める（全$\tau \in \Phi$で$\kappa(\tau) \ge \frac{a}{x_1}$である）。
>
> 2. **ジェット量$s_\infty$・有限素数冪和$s_{\mathrm{fin}}$と主量$h_{\mathrm{main}}$**
>    <!--ref:cm-theta-behrend#sec-50-1|第{n}章 §{n}.1-->[第50章 §50.1](./ch50-cm-theta-and-inert-divisibility.md#sec-50-1)<!--/ref-->の周期尺度$\Omega := \exp\bigl(\gamma_{\mathrm{E}} - \operatorname{Re}\frac{L'(1, \chi_K)}{L(1, \chi_K)}\bigr)\frac{2\pi}{\mathrm{rd}_E} > 0$に対し、`New.Data.jetSize`を
>
>    $$
>    s_\infty(j) := \log(j!) + j\log\!\left(\frac{M}{\Omega}\right) \qquad (j \in \mathbb{N})
>    $$
>
>    と定める。また実数$y \in \mathbb{R}$と$\tau \in \Phi$に対し、`New.Data.primeSum`を
>
>    $$
>    s_{\mathrm{fin}}(y, \tau) := \sum_{1 \le \nu \le a} \Lambda(\nu)\bigl(1 - \chi_K(\nu)\bigr)\left(\frac{y}{\nu} - \kappa(-\nu\tau)\right)_+
>    $$
>
>    と定める。ここで法$q_1$の非単元（$\gcd(\nu, q_1) > 1$）に対する$-\nu$倍の作用は恒等写像と約束する（$\nu$が素数冪でなければ$\Lambda(\nu) = 0$、素数冪であれば底が$q_1$を割る$K$の分解素数の冪ゆえ$1 - \chi_K(\nu) = 0$となる）。さらに`New.Data.mainAmount`を
>
>    $$
>    h_{\mathrm{main}} := m k \sum_{\tau \in \Phi}\bigl(s_\infty(\kappa(\tau)) - s_{\mathrm{fin}}(\kappa(\tau), \tau)\bigr)
>    $$
>
>    と定義する。
>
> 3. **主素数和$s_{\mathrm{main}}$・合計残差$R$と誤差尺度$\mathcal{E}_0, \mathcal{E}$**
>    $\log\bar{\kappa} := \frac{1}{f}\sum_{\tau \in \Phi}\log\kappa(\tau)$と<!--ref:dirichlet-grh#def-41-2|第{n}章 定義 {n}.2-->[第41章 定義 41.2](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-2)<!--/ref-->（$q = 1$）の定数$c_1 = H(1)\rvert_{q=1} \in \mathbb{R}$を用いて、`New.Data.mainPrimeSum`と合計残差`New.Data.totalRemainder`を
>
>    $$
>    \begin{aligned}
>    s_{\mathrm{main}} &:= a\left(\log\frac{a}{\bar{\kappa}} + c_1\right), \\
>    R &:= \sum_{\tau \in \Phi_a}\bigl(s_{\mathrm{fin}}(a, \tau) - s_{\mathrm{main}}\bigr)
>    \end{aligned}
>    $$
>
>    と定め、誤差尺度を$\mathcal{E}_0 := f a (\log b)^3$、$\mathcal{E} := \mathcal{E}_0 \log b = f a (\log b)^4$と記す。

ここで$R$の役割を確認しておこう。合計残差$R$は単独の$R_{q_0}(x)$そのものではなく、<!--ch:main-inequality-->[第57章](../outline.md#ch-main-inequality)<!--/ch-->で二尺度分解を施して$R = a\bigl[\#T\bigl(R_{q_0}(x) - R_{q_0}(x_1)\bigr) + \#\Phi_a R_1(x_1)\bigr]$の形へ展開される量である。

また$y \le a$の範囲では、すべての$\sigma \in \Phi$について$\kappa(\sigma) \ge \frac{a}{x_1}$が成り立つため、$\nu \ge x_1$では$\frac{y}{\nu} \le \frac{a}{x_1} \le \kappa(-\nu\tau)$となって和が$x_1$未満の素数冪だけに切り落とされる。

この切り落としを素数ごとに分解するため、各素数$\ell \in \mathcal{P}$に対する局所素数和を

$$
s_\ell(y, \tau) := \sum_{e=1}^\infty \frac{1 - \chi_K(\ell^e)}{2}\left(\frac{y}{\ell^e} - \kappa(-\ell^e\tau)\right)_+
$$

と定める（$\kappa \ge 1$より$\ell^e > y$で項が$0$になるため常に有限和である）。分解素数（$\chi_K(\ell) = +1$）では全$e \ge 1$で係数が$0$、不活性素数（$\chi_K(\ell) = -1$）では奇数冪で$1$・偶数冪で$0$となる。一方、分岐素数$\ell = d$（$\chi_K(d) = 0$）ではすべての$e \ge 1$で係数$\frac{1}{2}$が残るため、分岐素数$d$を和から落としてはならない。

そこで$x_1$未満の非分解素数全体の集合を$P := \{\ell \in \mathcal{P} : \ell < x_1,\ \chi_K(\ell) \ne +1\}$とおき、各$\ell \in P$に対する**利得**（gain）を

$$
g_\ell := m \sum_{\tau \in \Phi_a} s_\ell(a, \tau) + m k \sum_{\tau \in \Phi} s_\ell\bigl(\kappa(\tau), \tau\bigr) \ge 0
$$

と定め、補助レベル素数$N$（$N > x_1$ゆえ$N \notin P$）では$g_N := 0$と規約する。

この先で正規化因子$c_{\mathrm{B}}$の上界を評価するには、サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の局所整除性と小素数和の章（<!--ch:cm-theta-behrend..behrend-iwasawa-tower-->[第50章](./ch50-cm-theta-and-inert-divisibility.md)〜[第51章](./ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->の構成から導かれる解析的準備）から次の$2$つの結果を証明せず用いる。第$1$に、同文献で定義された局所整除性の損失$\varepsilon_\ell := \mathrm{divisibilityError}(\ell) \ge 0$（$\ell \in P \cup \{N\}$）は和の上界$\sum_{\ell \in P \cup \{N\}} \varepsilon_\ell \log \ell \le \mathcal{E}_0$を満たす。第$2$に、宣言`New.Data.sum_log_smallNonsplitPrimes_union_le`により、素数対数和の上界$\sum_{\ell \in P \cup \{N\}} \log \ell \le b$が成り立つ。

これらのもとで、`invGainFactor`と呼ばれる有理正規化因子を

$$
c_{\mathrm{B}} := \prod_{\ell \in P \cup \{N\}} \ell^{-\lfloor g_\ell - \varepsilon_\ell\rfloor} \in \mathbb{Q}_{>0}
$$

と定める。

なぜ$\lfloor g_\ell - \varepsilon_\ell\rfloor$に床関数を入れるのだろうか。素数$\ell$において整性を壊さずに割り出せる因子は$\ell$の整数冪に限られるため、正の利得$g_\ell - \varepsilon_\ell > 0$から最大の整数除数をとるには床関数で整数へ切り下げる必要がある。

丸め方の仕組みを例示値で確かめよう。たとえば$d = 9239$のとき$K = \mathbb{Q}(\sqrt{-9239})$で不活性となる素数$\ell = 19$（$\ell \in P$とする）で例示値$g_{19} = 2.7,\ \varepsilon_{19} = 0.4$をとると、$g_{19} - \varepsilon_{19} = 2.3$の床は$\lfloor 2.3\rfloor = 2$となり、$19^{-2} = \frac{1}{361} < 1$が掛かって可除性の分だけベクトルの長さを縮める。

一方、$g_N = 0$の補助素数$N$で例示値$\varepsilon_N = 0.3$とすると、$g_N - \varepsilon_N = -0.3$となる。負の非整数に対する床関数は小さい整数へ丸める<!--mn:mn-54-3-->ため$\lfloor -0.3\rfloor = -1$、すなわち指数は$-\lfloor -0.3\rfloor = +1$となり、因子$N^{+1} > 1$が掛かって損失分の分母を払い整性を保つ。こうして指数を整数へ丸めた結果、$c_{\mathrm{B}}$は正の有理数$\mathbb{Q}_{>0}$に収まり、すべての体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\sigma(c_{\mathrm{B}}) = c_{\mathrm{B}}$が不変に保たれる。

::: margin mn-54-3 | 負の床関数と有理正規化因子 | 負の非整数に対する床関数は小さい整数へ丸める
実数$t$に対する床関数は$t - 1 < \lfloor t\rfloor \le t$を満たすため、$t = -0.3$では$\lfloor -0.3\rfloor = -1$になります。よって$g_\ell - \varepsilon_\ell < 0$となる素数では$-\lfloor g_\ell - \varepsilon_\ell\rfloor$が正の整数になり、最大で$(\varepsilon_\ell + 1)\log\ell$の誤差が対数上界へ乗ります。
:::

次の定理では、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.localPrimeSum_eq_tsum`および`New.Data.two_mul_sum_gain_mul_log`にあたる局所素数和分解・利得恒等式と、$\log c_{\mathrm{B}}$による利得項の相殺および尺度吸収を証明する。

<a id="thm-54-2"></a>
> **定理 54.2（局所素数和分解・利得恒等式と正規化因子による消去）**
> 定義 54.4のデータ$D$において次が成り立つ。
>
> 1. **局所素数和への分解**
>    任意の実数$y \le a$と$\tau \in \Phi$に対し、素数$\ell \in \mathcal{P}$と整数$e \ge 1$が$\ell^e \ge x_1$を満たすならば$\bigl(\frac{y}{\ell^e} - \kappa(-\ell^e\tau)\bigr)_+ = 0$である。とくに$\ell \ge x_1$または$\chi_K(\ell) = +1$のとき$s_\ell(y, \tau) = 0$となり、
>
>    $$
>    s_{\mathrm{fin}}(y, \tau) = 2 \sum_{\ell \in P} s_\ell(y, \tau)\log \ell
>    $$
>
>    が成り立つ。
>
> 2. **利得恒等式**
>    次の等式が成り立つ：
>
>    $$
>    \begin{aligned}
>    &h_{\mathrm{main}} - m R + 2\sum_{\ell \in P} g_\ell \log \ell \\
>    &\qquad = m\,\#\Phi_a\,s_{\mathrm{main}} + m k \sum_{\tau \in \Phi} s_\infty\bigl(\kappa(\tau)\bigr).
>    \end{aligned} \tag{54.4}
>    $$
>
> 3. **$c_{\mathrm{B}}$による相殺と尺度吸収**
>    損失評価$\sum_{\ell \in P \cup \{N\}} \varepsilon_\ell \log \ell \le \mathcal{E}_0$および素数対数和評価$\sum_{\ell \in P \cup \{N\}} \log \ell \le b$のもとで、
>
>    $$
>    \log c_{\mathrm{B}} \le -\sum_{\ell \in P} g_\ell \log \ell + \mathcal{E}_0 + b
>    $$
>
>    が成り立つ。さらに$D$の尺度条件（$f \ge 1,\ a = xb,\ 1 \le x \le x_1,\ x^{99} \le b,\ \log b \ge 5$）より$x^{99} + 4\mathcal{E}_0 + 2b \le \mathcal{E}$が成立する。したがって、もし$\widetilde{y} \in \mathcal{H}_0$がすべての$\sigma \in \operatorname{Aut}(\mathbb{C})$で
>
>    $$
>    \begin{aligned}
>    \log\lVert \Theta_1 \widetilde{y}\rVert_\sigma^2
>    &\le x^{99} + 2\mathcal{E}_0 + m\,\#\Phi_a\,s_{\mathrm{main}} \\
>    &\quad + m k \sum_{\tau \in \Phi} s_\infty\bigl(\kappa(\tau)\bigr)
>    \end{aligned}
>    $$
>
>    （すなわち$\lVert\Theta_1\widetilde{y}\rVert_\sigma^2$が右辺の指数関数値以下）を満たせば、すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して$\lVert \Theta_1(c_{\mathrm{B}}\widetilde{y})\rVert_\sigma^2 \le \exp(h_{\mathrm{main}} - m R + \mathcal{E})$が成り立つ。

**証明.**
**(1)**
$y \le a$と$\ell^e \ge x_1$を仮定すると、定義 54.4 (1)よりすべての$\sigma \in \Phi$で$\kappa(\sigma) \ge \frac{a}{x_1}$であるから、

$$
\frac{y}{\ell^e} \le \frac{a}{x_1} \le \kappa(-\ell^e\tau)
$$

が成り立つ。よって$\frac{y}{\ell^e} - \kappa(-\ell^e\tau) \le 0$、すなわち$\bigl(\frac{y}{\ell^e} - \kappa(-\ell^e\tau)\bigr)_+ = 0$である。

とくに$\ell \ge x_1$なら全$e \ge 1$で$\ell^e \ge x_1$ゆえ$s_\ell(y, \tau) = 0$となり、また$\chi_K(\ell) = +1$なら完全乗法性より全$e \ge 1$で$1 - \chi_K(\ell^e) = 0$ゆえ$s_\ell(y, \tau) = 0$となる。残る$s_{\mathrm{fin}}(y, \tau)$の和では、$\Lambda(\nu) \ne 0$なる$\nu \le a$は素数冪$\nu = \ell^e$（$\Lambda(\ell^e) = \log \ell$）のみである。さらに$\ell \ge x_1$では各項が$0$、$\ell < x_1$では$e$の大きい項も$0$に落ちるため有限和がそのまま無限和$\sum_{e=1}^\infty$と一致し、

$$
\begin{aligned}
s_{\mathrm{fin}}(y, \tau)
&= \sum_{\ell \in P} \sum_{e=1}^\infty (\log \ell)\bigl(1 - \chi_K(\ell^e)\bigr)\left(\frac{y}{\ell^e} - \kappa(-\ell^e\tau)\right)_+ \\
&= 2\sum_{\ell \in P} s_\ell(y, \tau)\log \ell
\end{aligned}
$$

を得る。

**(2)**
$y = a$および$y = \kappa(\tau)$（定義 54.4 (1)の$x \le x_1 \le b$と$1 \le x$より$\kappa(\tau) \in \{b, a/x_1\}$はともに$a = xb$以下である）の双方に(1)を適用する。利得$g_\ell$の定義を$2\sum_{\ell \in P} g_\ell \log \ell$に代入し、和の順序を交換すると、

$$
\begin{aligned}
2\sum_{\ell \in P} g_\ell \log \ell
&= m \sum_{\tau \in \Phi_a} \left(2\sum_{\ell \in P} s_\ell(a, \tau)\log \ell\right) \\
&\quad + m k \sum_{\tau \in \Phi} \left(2\sum_{\ell \in P} s_\ell\bigl(\kappa(\tau), \tau\bigr)\log \ell\right) \\
&= m \sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau) + m k \sum_{\tau \in \Phi} s_{\mathrm{fin}}\bigl(\kappa(\tau), \tau\bigr)
\end{aligned}
$$

が成り立つ。この式に定義 54.4 (2), (3)の

$$
\begin{aligned}
h_{\mathrm{main}} &= m k \sum_{\tau \in \Phi} s_\infty\bigl(\kappa(\tau)\bigr) - m k \sum_{\tau \in \Phi} s_{\mathrm{fin}}\bigl(\kappa(\tau), \tau\bigr), \\
m R &= m \sum_{\tau \in \Phi_a} s_{\mathrm{fin}}(a, \tau) - m\,\#\Phi_a\,s_{\mathrm{main}}
\end{aligned}
$$

を用いて$h_{\mathrm{main}}$を足し、$m R$を引いて整理すれば、$s_{\mathrm{fin}}$の和がすべて打ち消し合い、式(54.4)を得る。

**(3)**
任意の素数$\ell \in P \cup \{N\}$に対し、床関数の基本性質$t - 1 < \lfloor t\rfloor$より$-\lfloor g_\ell - \varepsilon_\ell\rfloor < -(g_\ell - \varepsilon_\ell) + 1$、したがって$-\lfloor g_\ell - \varepsilon_\ell\rfloor \le -g_\ell + \varepsilon_\ell + 1$が成り立つ。$c_{\mathrm{B}}$の対数をとって$g_N = 0$を用いれば、

$$
\begin{aligned}
\log c_{\mathrm{B}}
&= \sum_{\ell \in P \cup \{N\}} -\lfloor g_\ell - \varepsilon_\ell\rfloor \log \ell \\
&\le -\sum_{\ell \in P} g_\ell \log \ell + \sum_{\ell \in P \cup \{N\}} \varepsilon_\ell \log \ell + \sum_{\ell \in P \cup \{N\}} \log \ell \\
&\le -\sum_{\ell \in P} g_\ell \log \ell + \mathcal{E}_0 + b
\end{aligned}
$$

を得る。次に$x^{99} \le b$と$a = xb \ge b$、$f \ge 1$、$\log b \ge 5$から、$3b \le 3a$および$\log b \ge 5 > 4 + \frac{3}{(\log b)^3}$より

$$
\begin{aligned}
x^{99} + 4\mathcal{E}_0 + 2b
&\le 3b + 4 f a (\log b)^3 \\
&\le f a\bigl(3 + 4(\log b)^3\bigr) \\
&\le f a (\log b)^3 \left(\frac{3}{125} + 4\right) \\
&< 5 f a (\log b)^3 \le f a (\log b)^4 = \mathcal{E}
\end{aligned}
$$

が成立する。最後に$c_{\mathrm{B}} \in \mathbb{Q}_{>0}$ゆえ$\sigma(c_{\mathrm{B}}) = c_{\mathrm{B}}$であり、$\lVert\Theta_1(c_{\mathrm{B}}\widetilde{y})\rVert_\sigma^2 = c_{\mathrm{B}}^2 \lVert\Theta_1\widetilde{y}\rVert_\sigma^2 = \exp(2\log c_{\mathrm{B}})\lVert\Theta_1\widetilde{y}\rVert_\sigma^2$となる。指数部に上の$2$つの不等式と式(54.4)を代入すると、

$$
\begin{aligned}
&2\log c_{\mathrm{B}} + x^{99} + 2\mathcal{E}_0 + m\,\#\Phi_a\,s_{\mathrm{main}} + m k \sum_{\tau \in \Phi} s_\infty\bigl(\kappa(\tau)\bigr) \\
&\qquad \le m\,\#\Phi_a\,s_{\mathrm{main}} + m k \sum_{\tau \in \Phi} s_\infty\bigl(\kappa(\tau)\bigr) \\
&\qquad \quad - 2\sum_{\ell \in P} g_\ell \log \ell + x^{99} + 4\mathcal{E}_0 + 2b \\
&\qquad \le h_{\mathrm{main}} - m R + \mathcal{E}
\end{aligned}
$$

が従い、主張の上界が得られる。$\blacksquare$

定理 54.2 (3)の仮定に現れた正規化前の二乗ノルム上界そのものは、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.span_short_integralRamified_eq_top`の証明において次のように用意される。すなわち、まず`span_isShort_ramifiedSourceForms_eq_top`で分岐出発空間$S$を張る短い整形式から$\varphi$をとり、<!--ref:seesaw-theta-chains#thm-52-2|第{n}章 定理 {n}.2-->[第52章 定理 52.2](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-2)<!--/ref-->の保型シーソー恒等式で自明捻りの鎖の評価へ移した後、射影と平行移動によって指数部に$x^{99}$が加わる段階（`h_target`）として導かれ、定理 54.2 (3)の$c_{\mathrm{B}}$倍と結合して次節の定理 54.3 (1)の上界を与える。なお尺度条件で$x^{99} \le b$が成り立つため$x^{99} + 4\mathcal{E}_0 + 2b \le \mathcal{E}$に吸収されるのであり、$x_1$は$x^{99}$より大きく設定される中間尺度である。

---

<a id="sec-54-5"></a>
## §54.5 短い整形式への張り直しとグラム上界

::: prereq
### 和空間の生成系からの独立列抽出と定理B | <!--ref:theta-lifts#lem-53-3|第{n}章 補題 {n}.3-->[第53章 補題 53.3](./ch53-chained-theta-lifts-and-second-moment.md#lem-53-3)<!--/ref-->・<!--ref:theta-lifts#thm-53-5|定理 {n}.5-->[定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->
有限生成系が張る和空間からの線形独立列抽出、および平行移動集合$I \subseteq G$による$(\#I)\dim_{\mathbb{C}} S \le 5d_{\mathrm{T}}\log(1 + 2b^2)$・次元下界$(1 - 4/b^2)d_{\mathrm{T}}$（定理B）。

### アダマールの不等式 | <!--ref:gram-upper-bound#thm-54-1|§{n}.1 定理 {n}.1-->[§54.1 定理 54.1](#thm-54-1)<!--/ref-->
任意の$n$本のベクトル列のグラム行列式に対する上界$\det G(v_1, \dots, v_n) \le \prod_{j=1}^n \lVert v_j\rVert^2$。

### 捻り余体積条件と同時整化指数 | <!--ref:gram-upper-bound#def-54-2|§{n}.3 定義 {n}.2-->[§54.3 定義 54.2](#def-54-2)<!--/ref-->・<!--ref:gram-upper-bound#lem-54-1|補題 {n}.1-->[補題 54.1](#lem-54-1)<!--/ref-->・<!--ref:gram-upper-bound#def-54-3|定義 {n}.3-->[定義 54.3](#def-54-3)<!--/ref-->
$\operatorname{CovolumeLe}(y, c)$からの共役グラム行列式上界、出発側整形式$S_{\mathbb{Z}}$、および全許容捻りに対する$\operatorname{IndexLe}(y, \delta)$の定義。

### 合計残差と正規化因子 | <!--ref:gram-upper-bound#def-54-4|§{n}.4 定義 {n}.4-->[§54.4 定義 54.4](#def-54-4)<!--/ref-->・<!--ref:gram-upper-bound#thm-54-2|定理 {n}.2-->[定理 54.2](#thm-54-2)<!--/ref-->
合計残差$R$と誤差尺度$\mathcal{E}_0, \mathcal{E}$、および$c_{\mathrm{B}}$による利得項の相殺。
:::

ここまでで、$c_{\mathrm{B}}$による正規化が各ベクトルの長さを$h_{\mathrm{main}} - m R + \mathcal{E}$の水準に抑える仕組みが見えた。次はその長さの上界をもつ短い整形式が出発空間$S$を張り切ること、および任意の$I$-平行移動像が小さい同時整化指数をもつことを述べるサーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.span_short_integralRamified_eq_top`および`New.Data.indexLe_normalizedPoincare`（ルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)短縮版解説v1.5.15 §12 定理12.1にまとめられた定理A）を定式化し、定理Bと合わせてグラム行列式の解析的上界を証明する。

以下の定理の証明全体（テータ原点微分の付値下界・局所整除性およびシーソー上界による構成）は[`[Ser26]`](../references/bibliography.md#bib-ser26)の結果を本書では証明せず用い、定理Bと組み合わせて定理 54.4を導く。

<a id="thm-54-3"></a>
> **定理 54.3（短い整形式による生成と同時整化指数の上界——定理A）**
> 定義 54.2および定義 54.4のデータ$D$において、次が成り立つ。
>
> 1. **短い分岐整形式による生成**
>    出発側の整形式集合$S_{\mathbb{Z}} \subseteq S$のうち、すべての平行移動$h \in G$とすべての体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して正規化リフト像の二乗ノルム上界を満たす元の集合
>
>    $$
>    \begin{aligned}
>    \mathcal{F}_{\mathrm{short}} := \Bigl\{\varphi \in S_{\mathbb{Z}} :\ &\forall h \in G,\ \forall \sigma \in \operatorname{Aut}(\mathbb{C}), \\
>    &\bigl\lVert \Theta_1(\mathfrak{p}_h \varphi)\bigr\rVert_\sigma^2 \le \exp(h_{\mathrm{main}} - m R + \mathcal{E})\Bigr\}
>    \end{aligned}
>    $$
>
>    は、$S$を複素線形空間として張る：$\operatorname{span}_{\mathbb{C}}(\mathcal{F}_{\mathrm{short}}) = S$。
>
> 2. **正規化ポアンカレ像の同時整化指数**
>    任意の有限部分集合$I \subseteq G$、任意の正整数$n \in \mathbb{N}$、および任意の$h_1, \dots, h_n \in I$と$\varphi_1, \dots, \varphi_n \in S_{\mathbb{Z}}$に対し、像の$n$組$y := (\mathfrak{p}_{h_1}\varphi_1, \dots, \mathfrak{p}_{h_n}\varphi_n) \in \mathcal{H}_0^n$は
>
>    $$
>    \operatorname{IndexLe}\bigl(y,\ 2(\#I)(\dim_{\mathbb{C}} S)\mathcal{E}_0\bigr)
>    $$
>
>    を満たす。

定理 54.3を読む際の$2$つの要点を確かめよう。第$1$に、(1)は「$S_{\mathbb{Z}}$のすべての元が$\mathcal{F}_{\mathrm{short}}$に入る」という主張ではない。$S_{\mathbb{Z}}$は整数倍で閉じるため、ある$h \in G$で非零像$\Theta_1(\mathfrak{p}_h\varphi) \ne 0$をもつ$\varphi \in S_{\mathbb{Z}}$があれば、正整数$k \in \mathbb{N}$を大きくとることで整数倍$k\varphi \in S_{\mathbb{Z}}$の像の大きさ$k^2\lVert\Theta_1(\mathfrak{p}_h\varphi)\rVert_{\mathrm{id}}^2$をいくらでも大きくでき、上界を超えてしまう。(1)が主張しているのは、$S_{\mathbb{Z}}$の*中に*上のノルム上界を満たす短い元が存在し、それらの$\mathbb{C}$-線形結合だけで$S$全体を生成できることである。

第$2$に、(2)の$\operatorname{IndexLe}$上界$2(\#I)(\dim_{\mathbb{C}} S)\mathcal{E}_0$は、列$y_1, \dots, y_n$が線形独立であることも、$\varphi_i$が$\mathcal{F}_{\mathrm{short}}$に属することも仮定せず成立する。また上限に本数$n$が現れないため、$I$に含まれる同じ$h \in I$を何度使っても総指数上界が膨らまない。

ここで定理Bで抽出した独立列をそのまま使わず、平行移動の集合$I$を残して生成系から張り直すことの意味を$2$次元模型で確かめよう。$S = \mathbb{C}^2$（$S_{\mathbb{Z}} = \mathbb{Z}^2$）、$\mathcal{H}_0 = \mathbb{C}^2$（標準エルミート内積、$\Theta_1 = \operatorname{id}_{\mathbb{C}^2}$）、$I = \{h_1, h_2\}$とおき、$\mathfrak{p}_{h_1}(z_1, z_2) := (z_1, 0)^{\mathsf{T}}$、$\mathfrak{p}_{h_2}(z_1, z_2) := (z_1, z_2)^{\mathsf{T}}$と定める。この模型の短さ条件は、すべての$h \in I$に対する像の二乗ノルムが$1$以下、すなわち$\forall h \in I,\ \lVert\mathfrak{p}_h\varphi\rVert^2 \le 1$とする。

定理B（<!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->）は「任意の生成系の像から独立列をとれる」ことしか保証しない。もし歪んだ整基底$\psi_1 = (1, 0)^{\mathsf{T}},\ \psi_2 = (1000, 1)^{\mathsf{T}} \in \mathbb{Z}^2$から$y_1' = \mathfrak{p}_{h_1}\psi_1 = (1, 0)^{\mathsf{T}}$および$y_2' = \mathfrak{p}_{h_2}\psi_2 = (1000, 1)^{\mathsf{T}}$を選ぶと、グラム行列は$G(y_1', y_2') = \begin{pmatrix} 1 & 1000 \\ 1000 & 1000001 \end{pmatrix}$で$\det G(y_1', y_2') = 1$であるにもかかわらず、アダマールの不等式による上界$\lVert y_1'\rVert^2 \lVert y_2'\rVert^2 = 1 \cdot 1000001 = 1000001$は$100$万倍以上に膨らんでしまう。

そこで集合$I = \{h_1, h_2\}$自体は捨てずに保ったまま、和空間$W_I := \sum_{h \in I} \mathfrak{p}_h(S)$を上の短さ条件$\forall h \in I,\ \lVert\mathfrak{p}_h\varphi\rVert^2 \le 1$を満たす$(1, 0)^{\mathsf{T}}, (0, 1)^{\mathsf{T}} \in \mathbb{Z}^2$の像で張り直そう。すると$y_1 = \mathfrak{p}_{h_1}(1, 0)^{\mathsf{T}} = (1, 0)^{\mathsf{T}}$と$y_2 = \mathfrak{p}_{h_2}(0, 1)^{\mathsf{T}} = (0, 1)^{\mathsf{T}}$を基底として抜き直すことができ、アダマール上界が$1 \cdot 1 = 1 = \det G(y_1, y_2)$へと回復する。この張り直しを一般次元で実行するのが次の主定理である。

<a id="thm-54-4"></a>
> **定理 54.4（短い線形独立列の抽出とグラム行列式の解析的上界）**
> 定義 54.2および定義 54.4のデータ$D$（とくに$d_{\mathrm{T}} = \dim_{\mathbb{C}} \mathcal{H}_0 > 0,\ \log b \ge 5$）において、<!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->（定理B）と定理 54.3（定理A）を用いれば、整数$n \in \mathbb{N}$と$\mathcal{H}_0$内の$\mathbb{C}$-線形独立な$n$組$y = (y_1, \dots, y_n) \in \mathcal{H}_0^n$が存在して次の$3$条件をすべて満たす。
>
> 1. **次元下界・上界**：$\left(1 - \dfrac{4}{b^2}\right)d_{\mathrm{T}} \le n \le d_{\mathrm{T}}$。
> 2. **捻り余体積上界**：$c := n(h_{\mathrm{main}} - m R + \mathcal{E})$とおくとき$\operatorname{CovolumeLe}(y, c)$が成り立つ。とくに補題 54.1より、すべての$\sigma \in \operatorname{Aut}(\mathbb{C})$に対して
>
>    $$
>    \bigl\lvert\sigma\bigl(\det G_{\mathrm{id}}(y)\bigr)\bigr\rvert \le \exp\bigl(n(h_{\mathrm{main}} - m R + \mathcal{E})\bigr)
>    $$
>
>    が成り立つ。
> 3. **同時整化指数上界**：$\delta := 10 d_{\mathrm{T}}\log(1 + 2b^2)\,\mathcal{E}_0$とおくとき$\operatorname{IndexLe}(y, \delta)$が成り立つ。

**証明.**
**(1)**
仮定$\log b \ge 5$と$e = \sum_{k=0}^\infty \frac{1}{k!} > 2$より$b \ge e^5 > 2^5 = 32$、したがって$b^2 > 1024 \ge 72$が成り立つため、<!--ref:theta-lifts#thm-53-5|第{n}章 定理 {n}.5-->[第53章 定理 53.5](./ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ref-->（定理B）を適用できる。これにより有限部分集合$I \subseteq G$であって、
- $(\#I)\dim_{\mathbb{C}} S \le 5 d_{\mathrm{T}}\log(1 + 2b^2)$、かつ
- 和部分空間$W_I := \sum_{h \in I}\mathfrak{p}_h(S) \subseteq \mathcal{H}_0$の次元$n := \dim_{\mathbb{C}} W_I$が$n \ge \bigl(1 - \frac{4}{b^2}\bigr)d_{\mathrm{T}}$を満たす

ものを$1$つとる。$b^2 > 4$より$1 - \frac{4}{b^2} > 0$であり、$d_{\mathrm{T}} > 0$から$n \ge 1$（すなわち$n \in \mathbb{N}$）かつ$W_I \subseteq \mathcal{H}_0$より$n \le d_{\mathrm{T}}$が成り立つ。これで(1)が示された。

次に、定理 54.3 (1)を用いて$\mathcal{F}_{\mathrm{short}}$から$S$の有限生成系を切り出そう。$S$は有限次元（$n \ge 1$より$d_S := \dim_{\mathbb{C}} S \ge 1$）なので、$S$の有限$\mathbb{C}$-基底$(\psi_1, \dots, \psi_{d_S})$をとる。$\operatorname{span}_{\mathbb{C}}(\mathcal{F}_{\mathrm{short}}) = S$より各$\psi_r$（$1 \le r \le d_S$）は$\mathcal{F}_{\mathrm{short}}$の元の有限線形結合$\psi_r = \sum_{s=1}^{m_r} \alpha_{r, s}\varphi_{r, s}$（$\alpha_{r, s} \in \mathbb{C},\ \varphi_{r, s} \in \mathcal{F}_{\mathrm{short}}$）と書ける。そこで現れる元の有限合併

$$
\mathcal{F}_0 := \bigcup_{r=1}^{d_S}\bigl\{\varphi_{r, 1}, \dots, \varphi_{r, m_r}\bigr\} \subseteq \mathcal{F}_{\mathrm{short}}
$$

をとれば、$\mathcal{F}_0$は$S$を張る有限生成系である。

この有限生成系$\mathcal{F}_0$と上でとった有限部分集合$I \subseteq G$に対して<!--ref:theta-lifts#lem-53-3|第{n}章 補題 {n}.3-->[第53章 補題 53.3](./ch53-chained-theta-lifts-and-second-moment.md#lem-53-3)<!--/ref--> (2)（$\widetilde{F}_h := \mathfrak{p}_h\colon S \to \mathcal{H}_0$）を適用すると、有限候補集合$\{\mathfrak{p}_h\varphi : h \in I,\ \varphi \in \mathcal{F}_0\}$の中から$W_I$の基底をなす$\mathbb{C}$-線形独立な$n$組$y = (y_1, \dots, y_n)$を選ぶことができる。各成分は$y_i = \mathfrak{p}_{h_i}\varphi_i$（$h_i \in I,\ \varphi_i \in \mathcal{F}_0 \subseteq \mathcal{F}_{\mathrm{short}} \subseteq S_{\mathbb{Z}}$）の形である。

**(2)**
任意の体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$を$1$つとる。$\mathbb{C}^K$に正定値エルミート内積$\langle u, w\rangle_H := u^* H w$を入れたうえで、$n$組$z_\sigma(y) = \bigl(z_\sigma(y_1), \dots, z_\sigma(y_n)\bigr)$に定理 54.1 (3)のアダマールの不等式(54.3)を適用し、さらに各$\varphi_i \in \mathcal{F}_{\mathrm{short}}$が満たす定理 54.3 (1)の二乗ノルム上界を代入すると、

$$
\begin{aligned}
\det G_\sigma(y)
&\le \prod_{i=1}^n \lVert \Theta_1 y_i\rVert_\sigma^2 \\
&= \prod_{i=1}^n \bigl\lVert \Theta_1(\mathfrak{p}_{h_i}\varphi_i)\bigr\rVert_\sigma^2 \\
&\le \prod_{i=1}^n \exp(h_{\mathrm{main}} - m R + \mathcal{E}) \\
&= \exp\!\bigl(n(h_{\mathrm{main}} - m R + \mathcal{E})\bigr) = \exp(c)
\end{aligned}
$$

を得る。これがすべての$\sigma \in \operatorname{Aut}(\mathbb{C})$で成り立つため$\operatorname{CovolumeLe}(y, c)$が成立し、補題 54.1から$\lvert\sigma(\det G_{\mathrm{id}}(y))\rvert \le \exp(c)$が従う。

**(3)**
上の$y_i = \mathfrak{p}_{h_i}\varphi_i$は$h_1, \dots, h_n \in I$および$\varphi_1, \dots, \varphi_n \in S_{\mathbb{Z}}$を満たすから、定理 54.3 (2)により$\operatorname{IndexLe}\bigl(y,\ 2(\#I)(\dim_{\mathbb{C}} S)\mathcal{E}_0\bigr)$が成り立つ。$\mathcal{E}_0 = f a (\log b)^3 > 0$と定理Bの個数上界$(\#I)\dim_{\mathbb{C}} S \le 5 d_{\mathrm{T}}\log(1 + 2b^2)$より

$$
2(\#I)(\dim_{\mathbb{C}} S)\mathcal{E}_0 \le 10 d_{\mathrm{T}}\log(1 + 2b^2)\,\mathcal{E}_0 = \delta
$$

となるため、定義 54.3 (3)の条件(i)における任意有限和も$\delta$以下で抑えられ、$\operatorname{IndexLe}(y, \delta)$が成り立つ。$\blacksquare$

ここで定理 54.4 (2)の式$c = n(h_{\mathrm{main}} - m R + \mathcal{E})$において、$n \le d_{\mathrm{T}}$だからといって係数$n$を$d_{\mathrm{T}}$へ置き換えてはならない点に注意しよう。この段階では括弧内の符号が確定していない<!--mn:mn-54-4-->ためである。係数$n$をそのまま保って<!--ch:arithmetic-lower-bound-->[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->の算術的下界と突き合わせ、<!--ch:main-inequality-->[第57章](../outline.md#ch-main-inequality)<!--/ch-->で左辺へ$n m R$を移した後に$(n - d_{\mathrm{T}})(h_{\mathrm{main}} + \mathcal{E})$を捨てる段階で初めて$n \le d_{\mathrm{T}}$が生きる。

::: margin mn-54-4 | 次元係数を保ったまま後続章へ渡す理由 | 括弧内の符号が確定していない
もし$h_{\mathrm{main}} - m R + \mathcal{E} < 0$であれば、$n$をそれより大きい$d_{\mathrm{T}}$に替えると右辺は小さくなり、上界の不等式が逆向きに壊れます。後の定理Cとの結合で左辺へ$n m R$を移し、右辺に$(n - d_{\mathrm{T}})(h_{\mathrm{main}} + \mathcal{E})$をまとめた上で、$h_{\mathrm{main}} + \mathcal{E} \ge 0$と$n \le d_{\mathrm{T}}$によりこの項を$0$以下として捨てます。
:::

これで章冒頭の問いに答えることができた。定理Bが用意した有限部分集合$I$を保ちつつ、定理A（定理 54.3）が与える短い分岐整形式の生成系$\mathcal{F}_{\mathrm{short}}$から独立列$y$を抜き直すことで、$\operatorname{CovolumeLe}(y, n(h_{\mathrm{main}} - m R + \mathcal{E}))$と$\operatorname{IndexLe}(y, 10 d_{\mathrm{T}}\log(1 + 2b^2)\mathcal{E}_0)$が同時に達成された。

::: tip ここを覚えておこう（後の章への伏線）：なぜ非自明な捻りの$L$値が次章で必要になるのか
本章の定理 54.4で得た$n$本の線形独立列$y = (y_1, \dots, y_n)$と自明な捻り$\Theta_1 y$だけでは、$\det G_{\mathrm{id}}(y)$を上から抑えることはできても、$0$に潰れないこと（下界）までは保証されません。$\operatorname{IndexLe}(y, \delta)$によって制御したのは、レベル積$\operatorname{normQ}(\xi)$が$\ell$と互いに素な**すべての非自明な$m$重許容捻り$\xi$の像$\Theta_\xi y$をも同時に整化する**行列でした。<!--ch:arithmetic-lower-bound-->[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->では$n$本の列$y$に不足する$d_{\mathrm{T}} - n$本の列を補充して$\mathcal{H}_0$の基底を完成させ（$n$本だけでは行列式の比をとれないため補充が必要です）、<!--ch:doubling-rallis-->[第55章](../outline.md#ch-doubling-rallis)<!--/ch-->の二重化法とラリス内積公式によって非自明な捻りのグラム行列式比をヘッケ$L$値の比へ翻訳し、積公式と高さ評価から算術的下界$d_{\mathrm{T}}(h_{\mathrm{main}} - 3\mathcal{E}) \le c + 2\delta$（定理C）を組み立てます。
:::

---

<a id="sec-54-6"></a>
## §54.6 演習問題

---

<a id="col-54-01"></a>
::: info 章末余白コラム：行列式と体積——ミンコフスキーの格子点定理とディオファントス近似
#### 1. ミンコフスキーの1896年論文における格子点の発見

本編<!--ref:gram-upper-bound#sec-54-1|§{n}.1-->[§54.1](#sec-54-1)<!--/ref-->〜<!--ref:gram-upper-bound#sec-54-2|§{n}.2-->[§54.2](#sec-54-2)<!--/ref-->ではグラム行列式と体積の上界・格子指数を扱ったが、格子の余体積が「ある大きさの領域に非零格子点を強制的に捉える」という幾何学的数論の基礎を築いたのが**ヘルマン・ミンコフスキー**（Hermann Minkowski）である。ミンコフスキーは1896年の論文[`[Min1896]`](../references/bibliography.md#bib-min1896) §§I, IIIにおいて、$3$次元空間内の格子と中心対称な凸領域の体積を比較し、体積が格子の基本平行六面体の体積の$8 = 2^3$倍より大きければ原点以外の格子点が必ず含まれること、およびそれを用いた数論的応用を論じた。

ここでは平面$\mathbb{R}^2$の特別な場合を取り上げ、初等解析で凸体定理を証明してディリクレのディオファントス近似定理を導こう。

#### 2. 平面における凸体定理（特別な場合）と開集合の境界

$\mathbb{R}^2$の線形独立な基底$b_1, b_2 \in \mathbb{R}^2$を列に並べた行列$M := (b_1\;\;b_2) \in \mathrm{GL}_2(\mathbb{R})$が張る格子を$L := M(\mathbb{Z}^2)$とする（余体積$\operatorname{vol}(L) = \sqrt{\det G(b_1, b_2)} = \lvert\det M\rvert > 0$）。また$K \subset \mathbb{R}^2$は非空・有界かつ開集合であり、次の$2$性質と面積条件を満たすとする。
- **中心対称性**：
  $x \in K \implies -x \in K$。
- **凸性**：
  $x, y \in K$と$0 \le \lambda \le 1$に対し$(1 - \lambda)x + \lambda y \in K$。
- **面積条件**：
  $\operatorname{area}(K) > 4\operatorname{vol}(L)$。

ここで平面内の任意の非空な有界開凸集合$V \subset \mathbb{R}^2$に対して面積$\operatorname{area}(V)$が反復リーマン積分で定まり、ジョルダン可測であることを確かめておこう。第$2$座標への射影$J_V := \{y \in \mathbb{R} : \exists x \in \mathbb{R},\ (x, y) \in V\}$は非空な有界開凸集合ゆえ有界開区間$(c_V, d_V)$になる。各$y \in (c_V, d_V)$に対する水平断面$I_V(y) := \{x \in \mathbb{R} : (x, y) \in V\}$も非空な有界開区間$(a_V(y), b_V(y))$（$a_V(y) < b_V(y)$）である。

$V$の凸性から任意の$y, y' \in (c_V, d_V)$と$\lambda \in [0, 1]$に対し$(1 - \lambda)I_V(y) + \lambda I_V(y') \subseteq I_V\bigl((1 - \lambda)y + \lambda y'\bigr)$が成り立つため、下端$a_V$は有界な凸関数、上端$b_V$は有界な凹関数になり、とくに断面長$\ell_V(y) := b_V(y) - a_V(y)$も$(c_V, d_V)$上の有界な凹関数である。開区間上の有界な凸関数・凹関数は任意の閉部分区間上で連続であり、端点$c_V, d_V$での値の違いは積分に寄与しないため、$\ell_V$は$[c_V, d_V]$上でリーマン積分可能であり、面積$\operatorname{area}(V) := \int_{c_V}^{d_V} \ell_V(y)\,dy$が定まる。さらに$V$の境界$\partial V$は連続な$a_V, b_V$のグラフと両端$y = c_V, d_V$の縦線分に含まれるため面積零であり、有界開凸集合$V$はジョルダン可測で、その面積は$2$重リーマン積分$\iint_{\mathbb{R}^2} \mathbf{1}_V(w)\,dw$に一致する。

縮小集合$U := M^{-1}\bigl(\frac{1}{2}K\bigr) = \{u \in \mathbb{R}^2 : 2Mu \in K\}$も有界開凸集合であり、ヤコビアンが$4\lvert\det M\rvert = 4\operatorname{vol}(L)$の可逆線形変換$w = 2Mu$による変数変換公式から

$$
\operatorname{area}(U) = \frac{\operatorname{area}(K)}{4\operatorname{vol}(L)} > 1
$$

となる。$U$は有界なので、ある整数$M_0 \in \mathbb{N}$に対して有限箱$F_0 := \{-M_0, \dots, M_0\}^2 \subset \mathbb{Z}^2$をとれば、単位正方形$[0, 1]^2$の平行移動$\{[0, 1]^2 + m : m \in F_0\}$が$U$全体を覆う。

そこで正方形$t = (t_1, t_2) \in [0, 1]^2$上の重なり個数関数を$N(t) := \sum_{m \in F_0} \mathbf{1}_U(t + m) \in \mathbb{Z}_{\ge 0}$と定める。各箱の境界を除いた開正方形との交差$U_m := U \cap \bigl((0, 1)^2 + m\bigr)$（空集合でない限り）は有界開凸集合であるため、上と同じ議論により各$U_m$はジョルダン可測で断面長がリーマン積分可能である。また各$t_2 \in (0, 1)$を固定すると、隣接する$[0, 1] + m_1$の重なりは有限個の境界点$t_1 \in \{0, 1\}$のみ（$t_2 = 0, 1$も有限端点）であるため、

$$
\int_0^1 \left(\int_0^1 N(t_1, t_2)\,dt_1\right)dt_2
= \sum_{m \in F_0} \operatorname{area}(U_m)
= \operatorname{area}(U) > 1
$$

が成り立つ。もしすべての$t \in [0, 1]^2$で$N(t) \le 1$なら左辺の反復積分も$1$以下になるため矛盾し、ある点$t_0 \in [0, 1]^2$で$N(t_0) \ge 2$が成立する。

したがって相異なる$2$つの整数格子点$m \ne m' \in F_0$が存在して、$t_0 + m \in U$かつ$t_0 + m' \in U$、すなわち$x := 2M(t_0 + m) \in K$および$y := 2M(t_0 + m') \in K$が成り立つ。$t_0$が$[0, 1]^2$の境界上に落ちていても差をとると$t_0$自身が消え、中心対称性から$-y \in K$、さらに凸性（$\lambda = \frac{1}{2}$）から

$$
v := M(m - m') = \frac{1}{2}x + \frac{1}{2}(-y) \in K
$$

を得る。$m \ne m'$かつ$M$が可逆ゆえ$v \in L \setminus \{0\}$、よって$K$は原点以外の格子点を含む。

ここで等号と境界の注意を確かめよう。開集合$K$に対して面積条件を等号$\operatorname{area}(K) = 4\operatorname{vol}(L)$に緩めると定理は成り立たない。実際、$L = \mathbb{Z}^2$（$\operatorname{vol}(L) = 1$）と開正方形$K = (-1, 1)^2$では面積がちょうど$4$であるが、原点を除く整数点は少なくとも一方の座標の絶対値が$1$以上であるためすべて$K$の外または境界$\partial K$上にあり、$K \cap (\mathbb{Z}^2 \setminus \{0\}) = \varnothing$となる。

#### 3. ディリクレのディオファントス近似と本章への連絡

上の平面の定理を使って、任意の実数$\alpha \in \mathbb{R}$と任意の正整数$N \in \mathbb{N}$に対するディリクレの近似不等式を導こう。行列$M := \begin{pmatrix} 1 & -\alpha \\ 0 & 1 \end{pmatrix}$が張る格子$L_\alpha = \{(p - \alpha q, q)^{\mathsf{T}} : p, q \in \mathbb{Z}\}$の余体積は$\det M = 1$である。開長方形

$$
K_N := \left(-\frac{1}{N},\ \frac{1}{N}\right) \times \bigl(-(N + 1),\ N + 1\bigr) \subset \mathbb{R}^2
$$

は有界・中心対称・凸な開集合であり、面積は$\operatorname{area}(K_N) = \frac{2}{N} \cdot 2(N + 1) = 4\bigl(1 + \frac{1}{N}\bigr) > 4 = 4\operatorname{vol}(L_\alpha)$である。

ゆえに上の定理から$(p, q) \in \mathbb{Z}^2 \setminus \{(0, 0)\}$が存在して$\lvert p - \alpha q\rvert < \frac{1}{N}$かつ$\lvert q\rvert < N + 1$、すなわち整数性より$\lvert q\rvert \le N$を満たす。もし$q = 0$なら$\lvert p\rvert < \frac{1}{N} \le 1$から$p = 0$となって$(p, q) \ne (0, 0)$に反するため$q \ne 0$であり、必要なら$(p, q)$を$-(p, q)$に替えて

$$
\begin{aligned}
1 \le q &\le N, \\
\lvert q\alpha - p\rvert &< \frac{1}{N}
\end{aligned}
$$

（したがって$\bigl\lvert\alpha - \frac{p}{q}\bigr\rvert < \frac{1}{qN} \le \frac{1}{q^2}$）を得る。

体積（行列式）の上界と格子の離散性がぶつかると非自明な数論的不等式が生まれるという構図は、形を変えて第VIII部の中心にも現れる。本章でアダマールの不等式と短い整形式によって張った$n$本の独立列のグラム行列式の上界は、<!--ch:doubling-rallis..arithmetic-lower-bound-->[第55章](../outline.md#ch-doubling-rallis)〜[第56章](../outline.md#ch-arithmetic-lower-bound)<!--/ch-->で数体の積公式とヘッケ$L$値から導かれる算術的下界と衝突し、最終的に素数和の残差を縛る主要不等式へと結晶していく。
:::
