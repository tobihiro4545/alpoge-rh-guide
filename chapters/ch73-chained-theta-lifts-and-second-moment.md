# 第<!--chnum:theta-lifts-->73<!--/chnum-->章 貪欲法による平行移動選択と分岐部分空間への制限——独立列抽出（定理B）

<a id="sec-73-1"></a>
## §73.1 貪欲法による平行移動の選択

::: prereq
### 目標空間と平行移動ポアンカレ写像 | <!--ref:second-moment-preimage#def-72-2|第{n}章 §{n}.2 定義 {n}.2-->[第72章 §72.2 定義 72.2](./ch72-second-moment-and-preimage-dimension.md#def-72-2)<!--/ref-->
中心射影$e_0$の像$\mathcal{H}_0$（次元$d_T > 0$）と平行移動ポアンカレ写像$F_h\colon V \to \mathcal{H}_0$。

### 誤差パラメータ$\varepsilon$の設定 | <!--ref:second-moment-preimage#thm-72-2|第{n}章 §{n}.3 定理 {n}.2-->[第72章 §72.3 定理 72.2](./ch72-second-moment-and-preimage-dimension.md#thm-72-2)<!--/ref-->
$b^2 \ge 72$と$\varepsilon = (8 b^2)^{-1} < \frac{1}{16}$における一次評価と正規化二次モーメント評価。

### 逆像部分空間の次元上界 | <!--ref:second-moment-preimage#thm-72-3|第{n}章 §{n}.4 定理 {n}.3-->[第72章 §72.4 定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref-->
任意の部分空間$W \subseteq \mathcal{H}_0$に対して$\dim_{\mathbb{C}} F_h^{-1}(W) \le \frac{1 + \alpha + 3\varepsilon}{2} d_X$となる$h \in G$の存在。
:::

本節では、商空間を用いて逆像次元の上界を和空間の次元増加量へ変換し、貪欲法の反復によって少ない個数の平行移動で目標空間の大部分を張る部分集合$I \subseteq G$を構成する。

<!--ref:second-moment-preimage#thm-72-3|第{n}章 §{n}.4 定理 {n}.3-->[第72章 §72.4 定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref-->は、現在張っている部分空間$W \subseteq \mathcal{H}_0$に対して新しい平行移動$F_h$を足したとき、$W$の中に吸い込まれる部分空間$F_h^{-1}(W) \subseteq V$の次元が上から抑えられることを保証する。次の商空間の補題により、逆像次元の小ささが和空間$W + F_h(V)$の次元の増加量へ翻訳される。

<a id="lem-73-1"></a>
> **補題 73.1（商空間による和空間の次元増加公式）**
> 有限次元$\mathbb{C}$-ベクトル空間$V, \mathcal{H}_0$、部分空間$W \subseteq \mathcal{H}_0$、および線形写像$F\colon V \to \mathcal{H}_0$に対して、
>
> $$
> \dim_{\mathbb{C}}\bigl(W + F(V)\bigr) - \dim_{\mathbb{C}} W = \dim_{\mathbb{C}} V - \dim_{\mathbb{C}} F^{-1}(W)
> \tag{73.1}
> $$
>
> が成り立つ。

**証明.** 商空間$\mathcal{H}_0 / W$への自然な全射線形写像を$\pi_W\colon \mathcal{H}_0 \to \mathcal{H}_0 / W$（$y \mapsto y + W$）とおき、合成写像$\widetilde{F} := \pi_W \circ F\colon V \to \mathcal{H}_0 / W$を考える。まず$\ker(\widetilde{F}) = \{v \in V : F(v) + W = W\} = F^{-1}(W)$であるから、線形写像の次元定理より

$$
\dim_{\mathbb{C}} \operatorname{Im}(\widetilde{F}) = \dim_{\mathbb{C}} V - \dim_{\mathbb{C}} F^{-1}(W)
$$

が成り立つ。

一方、和空間$W' := W + F(V) \subseteq \mathcal{H}_0$への制限$\pi_W|_{W'}\colon W' \to \mathcal{H}_0 / W$を考えると、その核は$W' \cap \ker(\pi_W) = W' \cap W = W$であり、像は$\pi_W(W + F(V)) = \pi_W(F(V)) = \operatorname{Im}(\widetilde{F})$に一致する。再び次元定理を$\pi_W|_{W'}$に適用すれば$\dim_{\mathbb{C}} \operatorname{Im}(\widetilde{F}) = \dim_{\mathbb{C}} W' - \dim_{\mathbb{C}} W$を得るため、両者を等値して式`(73.1)`が示される。$\blacksquare$

導入模型$V = \mathbb{C}^2 \to \mathcal{H}_0 = \mathbb{C}^5$（非零定数倍を省いて$F_h := \rho(h) B$とおく）の$3$段階の追跡に式`(73.1)`を当てはめよう。初期状態$W_0 := \{0\}$から始め、各段階で張る空間の次元を増やす$h_k$を選ぶと、次のように進む：
- **第$1$歩（$h_1 = 0$）**
  $F_0^{-1}(\{0\}) = \{0\}$（次元$0$）ゆえ増加は$2 - 0 = 2$となり、$W_1 = \operatorname{span}_{\mathbb{C}}\{u_0, u_1\}$（$\dim_{\mathbb{C}} W_1 = 2$）。
- **第$2$歩（$h_2 = 2$）**
  $F_2(v_0) = u_2,\ F_2(v_1) = u_3$ゆえ$F_2^{-1}(W_1) = \{0\}$（次元$0$）で増加は$2 - 0 = 2$となり、$W_2 = \operatorname{span}_{\mathbb{C}}\{u_0, u_1, u_2, u_3\}$（$\dim_{\mathbb{C}} W_2 = 4$）。
- **第$3$歩（$h_3 = 3$）**
  $F_3(v_0) = u_3 \in W_2,\ F_3(v_1) = u_4 \notin W_2$ゆえ$F_3^{-1}(W_2) = \mathbb{C} v_0$（次元$1$）で増加は$2 - 1 = 1$となり、$W_3 = \mathbb{C}^5$（$\dim_{\mathbb{C}} W_3 = 5$）。

$h_3 = 3$では$2$列のうち$1$列が既知空間$W_2$に落ちたにもかかわらず、残り$1$列が新しい次元を持ち込むため、和空間は目標次元$5$に達する。

さて、もし$1$回の平行移動で増える次元が単に「少なくとも$1$次元以上」としか言えなかったとしたら、$d_T$次元の目標空間を埋めるのに最大で$d_T$回の平行移動が必要になり、$(\#I)\,d_X$の上界は$d_X d_T$の規模になる。すると次節の分岐制限で失われる次元の上界や、<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の解析的上界で使う上界として十分ではなくなる。

ところが<!--ref:second-moment-preimage#thm-72-3|第{n}章 §{n}.4 定理 {n}.3-->[第72章 §72.4 定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref-->の式`(72.3)`と補題 73.1 の式`(73.1)`を結合すると、残り割合$\delta := 1 - \alpha = \frac{d_T - \dim_{\mathbb{C}} W}{d_T}$が$16\varepsilon$より大きい限り、$1$回の更新で増える次元は少なくとも$\frac{2}{5}\delta d_X$となる。このため残り割合$\delta$が$1$回ごとに公比$1 - \frac{2 d_X}{5 d_T}$以下で幾何級数的に減衰し、積$(\#I)\,d_X$が$5\,d_T\log(1 + 2 b^2)$以下に収まる。

この議論はルーク・サーナウらの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Spanning/SecondMoment/FewTranslates`における`New.IsSpread.exists_few_le_finrank_iSup_range`に対応し、ここでも有限次元線形代数と初等解析によって導出できる。

<a id="thm-73-1"></a>
> **定理 73.1（貪欲法による少数平行移動での次元被覆）**
> 有限次元$\mathbb{C}$-ベクトル空間$V$（$d_X := \dim_{\mathbb{C}} V > 0$）および$\mathcal{H}_0$（$d_T := \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）、非空集合$G$で添字づけられた線形写像族$\{F_h\colon V \to \mathcal{H}_0\}_{h \in G}$、ならびに実数$0 < \varepsilon < \frac{1}{16}$を与える。任意の部分空間$W \subseteq \mathcal{H}_0$（$\alpha := \frac{\dim_{\mathbb{C}} W}{d_T}$）に対して
>
> $$
> \dim_{\mathbb{C}} F_h^{-1}(W) \le \frac{1 + \alpha + 3\varepsilon}{2}\,d_X
> $$
>
> となる$h \in G$が存在すると仮定し、$\lambda := \frac{2 d_X}{5 d_T} > 0$とおく。このとき次が成り立つ。
>
> 1. **一般評価**：必然的に$0 < \lambda \le 1$が成り立ち、要素数が$\#I \le \left\lceil \frac{\log(1/(16\varepsilon))}{\lambda} \right\rceil$を満たす有限部分集合$I \subseteq G$が存在して、次の$2$式を同時に満たす：
>
>    $$
>    \begin{aligned}
>    (\#I)\,d_X &\le \frac{5}{2}\left(1 + \log\!\left(\frac{1}{16\varepsilon}\right)\right) d_T, \\
>    \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(V)\right) &\ge (1 - 16\varepsilon)\,d_T.
>    \end{aligned}
>    \tag{73.2}
>    $$
>
> 2. **`New.Data`への適用**：十分大きな自然数$x$における許容データ$D$（$b^2 \ge 72$）のもとでは、<!--ref:second-moment-preimage#def-72-2|第{n}章 定義 {n}.2-->[第72章 定義 72.2](./ch72-second-moment-and-preimage-dimension.md#def-72-2)<!--/ref--> の平行移動写像族$\{F_h = (\#G) e_0 \rho(h) \Pi\}_{h \in G}$に対して有限部分集合$I \subseteq G$が存在し、
>
>    $$
>    \begin{aligned}
>    (\#I)\,d_X &\le 5\,d_T \log(1 + 2 b^2), \\
>    \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(V)\right) &\ge \left(1 - \frac{2}{b^2}\right) d_T
>    \end{aligned}
>    \tag{73.3}
>    $$
>
>    を同時に満たす。

**証明.** **(1)** 準備として$2$つの初等不等式を確認する。任意の実数$t \ge 0$に対して関数$g(t) := e^{-t} - 1 + t$とおくと$g(0) = 0$かつ$g'(t) = 1 - e^{-t} \ge 0$（$t \ge 0$）ゆえ$g(t) \ge 0$、すなわち$1 - t \le e^{-t}$が成り立つ。また自然対数の底$e$について、$n \ge 2$で$n! \ge 2^{n - 1}$（$n = 3$では$\frac{1}{6} < \frac{1}{4}$）ゆえ

$$
e = \sum_{n=0}^\infty \frac{1}{n!} < 1 + 1 + \sum_{n=2}^\infty \frac{1}{2^{n - 1}} = 3
$$

が成り立つ。

いままでに張った部分空間$W \subseteq \mathcal{H}_0$に対し、残りの次元割合$\delta := 1 - \alpha = \frac{d_T - \dim_{\mathbb{C}} W}{d_T}$が$\delta > 16\varepsilon$を満たすとする。仮定より$\dim_{\mathbb{C}} F_h^{-1}(W) \le \frac{1 + \alpha + 3\varepsilon}{2}\,d_X$なる$h \in G$を選ぶことができ、$W' := W + F_h(V)$とおいて補題 73.1 の式`(73.1)`と$\alpha = 1 - \delta$を代入すると、次元の増加量は

$$
\begin{aligned}
\dim_{\mathbb{C}} W' - \dim_{\mathbb{C}} W
&= d_X - \dim_{\mathbb{C}} F_h^{-1}(W) \\
&\ge \left(1 - \frac{2 - \delta + 3\varepsilon}{2}\right) d_X \\
&= \frac{\delta - 3\varepsilon}{2}\,d_X
\end{aligned}
$$

となる。ここで$\delta > 16\varepsilon$より$\varepsilon < \frac{\delta}{16}$ゆえ$\delta - 3\varepsilon > \frac{13}{16}\delta > \frac{4}{5}\delta$（$\frac{13}{16} = \frac{65}{80} > \frac{64}{80} = \frac{4}{5}$）が成り立つため、

$$
\dim_{\mathbb{C}} W' - \dim_{\mathbb{C}} W \ge \frac{2}{5}\delta\,d_X = \lambda \delta\,d_T
$$

を得る。この新しい部分空間$W'$の残り割合$\delta' := 1 - \frac{\dim_{\mathbb{C}} W'}{d_T}$は

$$
\delta' = \delta - \frac{\dim_{\mathbb{C}} W' - \dim_{\mathbb{C}} W}{d_T} \le (1 - \lambda)\,\delta
$$

を満たす。とくに最初の段階$W_0 := \{0\}$（$\delta_0 = 1 > 16\varepsilon$）にこの評価を適用すると、常に$0 \le \delta_1 \le 1 - \lambda$となり、自動的に$\lambda \le 1$（すなわち$d_X \le \frac{5}{2} d_T$）が従う。

さて$\{0\} = W_0 \subseteq W_1 \subseteq W_2 \subseteq \cdots$を、各段階$k \ge 0$で$\delta_k := 1 - \frac{\dim_{\mathbb{C}} W_k}{d_T} > 16\varepsilon$である限り上の$h_{k + 1} \in G$を選んで$W_{k + 1} := W_k + F_{h_{k + 1}}(V)$と更新する部分空間の列とし、$\delta_k \le 16\varepsilon$を満たす最小の段階$k = k_*$で停止する（以下で有限回で停止することを確かめる）。整数上限を

$$
K := \left\lceil \frac{\log(1/(16\varepsilon))}{\lambda} \right\rceil \ge 1
$$

とおく（$0 < 16\varepsilon < 1$より$\log\bigl(\frac{1}{16\varepsilon}\bigr) > 0$かつ$\lambda > 0$）。もし$\lambda = 1$ならば初回で$\delta_1 \le 0 \le 16\varepsilon$となるため$k_* = 1 \le K$で停止する。$0 < \lambda < 1$のときは、$k$回目まで停止しなければ帰納法により$\delta_k \le (1 - \lambda)^k \le e^{-k\lambda}$が成り立つから、$K$回目まで停止しなかったとしても

$$
\delta_K \le e^{-K\lambda} \le \exp\!\left(-\frac{\log(1/(16\varepsilon))}{\lambda}\cdot\lambda\right) = 16\varepsilon
$$

となり、停止条件が満たされて$k_* \le K$が確定する。

各段階$1 \le j \le k_*$では次元が少なくとも$\lambda \delta_{j - 1} d_T > 0$だけ増えるのに対し、既に選んだ$h \in \{h_1, \dots, h_{j - 1}\}$では$F_h(V) \subseteq W_{j - 1}$となって次元が増えないため、選ばれた元$h_1, \dots, h_{k_*}$はすべて相異なる。したがって停止時の添字集合$I := \{h_1, \dots, h_{k_*}\} \subseteq G$は要素数$\#I = k_* \le K$をもち、$\sum_{h \in I} F_h(V) = W_{k_*}$の次元は$(1 - \delta_{k_*}) d_T \ge (1 - 16\varepsilon) d_T$を満たす。

また$K = \left\lceil \frac{\log(1/(16\varepsilon))}{\lambda} \right\rceil < 1 + \frac{\log(1/(16\varepsilon))}{\lambda}$と先に示した$d_X \le \frac{5}{2} d_T$（および$\frac{d_X}{\lambda} = \frac{5}{2} d_T$）を用いれば、

$$
\begin{aligned}
(\#I)\,d_X
&\le K d_X \\
&\le \left(1 + \frac{\log(1/(16\varepsilon))}{\lambda}\right) d_X \\
&= d_X + \frac{5}{2}\log\!\left(\frac{1}{16\varepsilon}\right) d_T \\
&\le \frac{5}{2}\left(1 + \log\!\left(\frac{1}{16\varepsilon}\right)\right) d_T
\end{aligned}
$$

が得られ、式`(73.2)`の$2$式がともに証明された。

**(2)** 十分大きな自然数$x$における許容データ$D$（$b^2 \ge 72$）と$\varepsilon = (8 b^2)^{-1}$に対しては、<!--ref:second-moment-preimage#thm-72-3|第{n}章 §{n}.4 定理 {n}.3-->[第72章 §72.4 定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref--> (2)により(1)の仮定が満たされる。ここで$16\varepsilon = \frac{2}{b^2}$すなわち$\frac{1}{16\varepsilon} = \frac{b^2}{2}$を式`(73.2)`に代入すると、第$2$式は$\dim_{\mathbb{C}}\bigl(\sum_{h \in I} F_h(V)\bigr) \ge \bigl(1 - \frac{2}{b^2}\bigr) d_T$となる。第$1$式については、先に確かめた$e < 3$と$b^2 \ge 72 \ge 1$より

$$
\frac{e b^2}{2} < \frac{3}{2} b^2 < 4 b^2 < 1 + 4 b^2 + 4 b^4 = (1 + 2 b^2)^2
$$

が成り立つから、両辺の自然対数をとって

$$
1 + \log\!\left(\frac{b^2}{2}\right) = \log\!\left(\frac{e b^2}{2}\right) < 2\log(1 + 2 b^2)
$$

を得る。これを$\frac{5}{2}\bigl(1 + \log(\frac{b^2}{2})\bigr) d_T$へ代入すれば$(\#I)\,d_X \le 5\,d_T \log(1 + 2 b^2)$となり、式`(73.3)`が証明される。$\blacksquare$

定理 73.1 の反復を$\mathcal{H}_0$全体ではなく$(1 - 16\varepsilon)\,d_T$に達した時点で止める背景を確認しておこう。定数$16\varepsilon$自体が唯一の閾値であるわけではなく、たとえば$\delta > 15\varepsilon$のもとでも$\frac{12}{15} = \frac{4}{5}$から同じ増分評価$\frac{2}{5}\delta\,d_X$が成り立つ一方、$\delta \le 3\varepsilon$の領域では増分下界$\frac{\delta - 3\varepsilon}{2}\,d_X$が$0$以下になってこの下界から先へ進めなくなる。

実際、<!--ref:second-moment-preimage#thm-72-3|第{n}章 定理 {n}.3-->[第72章 定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref--> において群$G$を自明群、$e_0 = \operatorname{id}_{\mathcal{H}}$、$B\colon \mathbb{C}^{32} \to \mathbb{C}^{33}$を先頭$32$座標への等長包含写像、$\varepsilon = \frac{1}{32}$とおくと、一次評価はすべての$U \subseteq \mathbb{C}^{32}$で成り立ち、二次モーメントも$33 \cdot 32 = (1 + \frac{1}{32})\cdot 32^2$と等号で成り立つにもかかわらず、どの平行移動を何個とっても最後の$1$次元は埋まらない<!--mn:mn-73-1-->。

::: margin mn-73-1 | 誤差閾値と反復の打ち切り | どの平行移動を何個とっても最後の$1$次元は埋まらない
この$\mathbb{C}^{32} \to \mathbb{C}^{33}$（$\varepsilon = \frac{1}{32}$固定）の例では残り割合が$\delta = \frac{1}{33} < \frac{3}{32} = 3\varepsilon$となり、$2$条件を満たしても全空間には届きません。一方、許容データ（$\varepsilon = (8 b^2)^{-1}$）では不足割合が制限前で$\frac{2}{b^2}$以下、次節の分岐制限後でも$\frac{4}{b^2}$以下に抑えられ、残る不足次元は<!--ch:height-product-formula-->[第78章](./ch78-basis-completion-and-product-formula.md)<!--/ch-->の補充列で補います。
:::

このあとの<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->（定理C）では不足分の基底を補充列で補うため、この段階で$\mathcal{H}_0$全体を張り切る必要はない。こうして制限前の出発空間$V = \mathcal{A}_0(X_0)$の上では、$\#I = O\bigl(\frac{d_T}{d_X}\log b\bigr)$個の平行移動によって目標空間$\mathcal{H}_0$の$1 - \frac{2}{b^2}$倍以上の次元を張れることが分かった。

---

<a id="sec-73-2"></a>
## §73.2 分岐部分空間への直交射影制限と次元損失不等式

::: prereq
### 分岐出発形式空間 | <!--ref:seesaw-theta-chains#sec-71-1|第{n}章 §{n}.1-->[第71章 §71.1](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-1)<!--/ref-->・<!--ref:seesaw-theta-chains#lem-71-1|補題 {n}.1-->[補題 71.1](./ch71-theta-lifts-and-seesaw-duality.md#lem-71-1)<!--/ref-->
中心作用の平均射影による直和分解と分岐出発形式空間$S = \mathcal{A}_0^{\mathrm{ram}}(X_0) \subseteq V$。

### 保型シーソー恒等式と定数吸収 | <!--ref:seesaw-theta-chains#thm-71-1|第{n}章 定理 {n}.1-->[第71章 定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-71-2|定理 {n}.2-->[定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->
一般の許容捻り$\xi$に対する単一の非零定数$c_{\mathrm{ss}} \in \mathbb{C}^\times$、および一斉等式$\iota_\xi(z_\varphi) = B_{\xi, \Psi_\xi}\varphi$（$z_\varphi = c_{\mathrm{ss}}^{-1}\Pi\varphi$）。

### 平行移動ポアンカレ写像と次元増加公式 | <!--ref:second-moment-preimage#def-72-2|第{n}章 §{n}.2 定義 {n}.2-->[第72章 §72.2 定義 72.2](./ch72-second-moment-and-preimage-dimension.md#def-72-2)<!--/ref-->・<!--ref:theta-lifts#lem-73-1|§{n}.1 補題 {n}.1-->[§73.1 補題 73.1](#lem-73-1)<!--/ref-->
平行移動ポアンカレ写像$F_h = (\#G) e_0 \rho(h) \Pi\colon V \to \mathcal{H}_0$と商空間による和空間の次元増加公式。

### 制限前の貪欲被覆評価 | <!--ref:theta-lifts#thm-73-1|§{n}.1 定理 {n}.1-->[§73.1 定理 73.1](#thm-73-1)<!--/ref-->
全空間$V$上での上界$(\#I)\,d_X \le 5\,d_T \log(1 + 2 b^2)$および張る次元下界$\bigl(1 - \frac{2}{b^2}\bigr) d_T$。
:::

本節では、保型シーソー恒等式が成り立つ分岐部分空間$S \subseteq V$へ定義域を制限した際の次元損失を評価し、任意の有限生成系から目標空間の大部分を張る一次独立列を抽出する定理Bを証明する。

前節の定理 73.1 で得られたのは制限前の出発空間$V = \mathcal{A}_0(X_0)$全体に対する次元下界である。しかし<!--ref:seesaw-theta-chains#thm-71-1|第{n}章 定理 {n}.1-->[第71章 定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->および<!--ref:seesaw-theta-chains#thm-71-2|定理 {n}.2-->[定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->が保型シーソー恒等式$\iota_\xi(\Pi\varphi) = c_{\mathrm{ss}} B_{\xi, \Psi_\xi}\varphi$を保証するのは分岐部分空間$S = \mathcal{A}_0^{\mathrm{ram}}(X_0) \subseteq V$の元に限られる。

そこでまず、各写像$F_h$の定義域を$V$から$S$へ制限したときの和空間の次元損失と、任意の有限生成系から一次独立列を抜き出す操作を一般的な線形代数として証明する。

<a id="lem-73-2"></a>
> **補題 73.2（部分空間への制限に伴う和空間の次元損失と生成系からの独立列抽出）**
> 有限次元$\mathbb{C}$-ベクトル空間$V, \mathcal{H}_0$、部分空間$S \subseteq V$、および有限集合$I$で添字づけられた線形写像族に対して次が成り立つ。
>
> 1. **制限による次元損失の上界**：各$h \in I$に対する線形写像$F_h\colon V \to \mathcal{H}_0$について、
>
>    $$
>    \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(S)\right) \ge \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(V)\right) - (\#I)\,\bigl(\dim_{\mathbb{C}} V - \dim_{\mathbb{C}} S\bigr)
>    \tag{73.4}
>    $$
>
>    が成り立つ。
> 2. **任意の生成系からの一次独立列抽出**：線形写像族$\{\widetilde{F}_h\colon S \to \mathcal{H}_0\}_{h \in I}$と、$S$を張る任意の有限生成系$\{\varphi_1, \dots, \varphi_{n_0}\} \subseteq S$をとる。$W_I := \sum_{h \in I} \widetilde{F}_h(S)$の次元を$r_I := \dim_{\mathbb{C}} W_I$とおくと、候補集合$\mathcal{C}_I := \{\widetilde{F}_h(\varphi_j) : h \in I,\ 1 \le j \le n_0\}$は$W_I$を張り、$\mathcal{C}_I$の中から$W_I$の基底をなす$r_I$本の一次独立なベクトル$y_1, \dots, y_{r_I}$を選ぶことができる（とくに$0 \le r_0 \le r_I$なる任意の整数$r_0$に対し、$\mathcal{C}_I$から$r_0$本の一次独立な列を選べる）。

**証明.** **(1)** $V$における$S$の補空間$V_1 \subseteq V$をとり（$S$の基底を延長して$V$の基底を作り、追加した基底ベクトルの張る空間を$V_1$とおけばよい）、直和分解$V = S \oplus V_1$を得る。すると$\dim_{\mathbb{C}} V_1 = \dim_{\mathbb{C}} V - \dim_{\mathbb{C}} S$であり、各$h \in I$で$F_h(V) = F_h(S) + F_h(V_1)$かつ$\dim_{\mathbb{C}} F_h(V_1) \le \dim_{\mathbb{C}} V_1$が成り立つ。したがって

$$
\sum_{h \in I} F_h(V) = \left(\sum_{h \in I} F_h(S)\right) + \left(\sum_{h \in I} F_h(V_1)\right)
$$

となる。

任意の部分空間$W_1, W_2 \subseteq \mathcal{H}_0$に対して包含写像$\iota\colon W_2 \hookrightarrow \mathcal{H}_0$へ<!--ref:theta-lifts#lem-73-1|§{n}.1 補題 {n}.1-->[§73.1 補題 73.1](#lem-73-1)<!--/ref-->（式`(73.1)`）を適用すると、$\dim_{\mathbb{C}}(W_1 + W_2) - \dim_{\mathbb{C}} W_1 = \dim_{\mathbb{C}} W_2 - \dim_{\mathbb{C}}(W_1 \cap W_2) \le \dim_{\mathbb{C}} W_2$すなわち次元和の劣加法性が得られる。これを上の和空間に適用し、さらに$\#I$個の和空間へ帰納的に適用すれば

$$
\begin{aligned}
\dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(V)\right)
&\le \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(S)\right) + \sum_{h \in I} \dim_{\mathbb{C}} F_h(V_1) \\
&\le \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(S)\right) + (\#I)\,\bigl(\dim_{\mathbb{C}} V - \dim_{\mathbb{C}} S\bigr)
\end{aligned}
$$

となり、移項して式`(73.4)`が得られる。

**(2)** $W_I$の任意の元は$\sum_{h \in I} \widetilde{F}_h(\psi_h)$（$\psi_h \in S$）と表せ、各$\psi_h$は$\varphi_1, \dots, \varphi_{n_0}$の線形結合ゆえ、各$\widetilde{F}_h(\psi_h)$は$\{\widetilde{F}_h(\varphi_j) : 1 \le j \le n_0\}$の線形結合になる。したがって有限集合$\mathcal{C}_I \subseteq W_I$は$W_I$を張る。

$r_I = 0$なら空集合が$W_I = \{0\}$の基底を与え、$r_I \ge 1$のときは、$\mathcal{C}_I$の一次独立な部分集合のうち要素数が最大のものを$1$つ選び$\{y_1, \dots, y_k\} \subseteq \mathcal{C}_I$とする。もしある$z \in \mathcal{C}_I$が$\operatorname{span}_{\mathbb{C}}\{y_1, \dots, y_k\}$に属さなければ$\{y_1, \dots, y_k, z\} \subseteq \mathcal{C}_I$が一次独立となって最大性に反するため、$\mathcal{C}_I \subseteq \operatorname{span}_{\mathbb{C}}\{y_1, \dots, y_k\}$、ゆえに$W_I = \operatorname{span}_{\mathbb{C}}\mathcal{C}_I = \operatorname{span}_{\mathbb{C}}\{y_1, \dots, y_k\}$となり、$k = \dim_{\mathbb{C}} W_I = r_I$個の一次独立な列が得られる。$\blacksquare$

式`(73.4)`の損失上界$(\#I)(\dim_{\mathbb{C}} V - \dim_{\mathbb{C}} S)$では、補空間$V_1$上で各$F_h$（$h \in I$）が単射であり、かつ部分空間族$\{F_h(V_1)\}_{h \in I}$と$\sum_{h \in I} F_h(S)$が合わせて直和をなすときに実際に等号が成り立つ（単に$F_h(V_1)$同士が直交するだけでは$F_h|_{V_1} = 0$のような零写像で等号が崩れる；等号達成の具体例は<!--ex:theta-lifts#exr-73-2|問題 {n}.2-->[問題 73.2](../exercises/ex73.md#exr-73-2)<!--/ex--> (1)で確かめる）。だからこそ、前節の定理 73.1 で$\#I$を$(\#I)\,d_X \le 5\,d_T\log(1 + 2 b^2)$へ抑えておいたことがここで効いてくる。

分岐空間$S = \mathcal{A}_0^{\mathrm{ram}}(X_0) \subseteq V$の余次元は、ルーク・サーナウらの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.le_finrank_ramifiedSourceForms`により、十分大きな自然数$x$における許容データ$D$の素点個数パラメータ$f = \#\Phi \ge 1$とレベルパラメータ$N > 1$に関して

$$
d_X - \dim_{\mathbb{C}} S \le \frac{f}{N - 1}\,d_X
$$

と抑えられる（本書ではこの数論的評価の証明を省く）。さらに上界$\frac{f}{N - 1} \le b^{-8}$は[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.f_div_N_sub_one_le`として与えられる一方、<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->の許容データから直接確認することもできる。実際、$q_1 x_1 \mid b$（$x_1 \ge 2$）より$f = \varphi(q_1) < q_1 < b$であり、$m \ge 2$、$M \ge b^{20}$、$\mathrm{rd}_E \ge 1$および$b \ge \sqrt{72} > 2\pi$から$\frac{M\,\mathrm{rd}_E}{2\pi} > b^{19}$ゆえ

$$
(m - 1)\log\!\left(\frac{M\,\mathrm{rd}_E}{2\pi}\right) \ge (m - 1)\log(b^{19}) \ge 19\log b
$$

が成り立つ。これと$\bar{\kappa} \ge 1$を式`(69.3)`の$\log N_-$の定義および直後の区間$\log N \in [\log N_-, \log N_- + \sqrt{\log b}]$に合わせると$\log N \ge \log N_- \ge (19 - \frac{15}{2})\log b = 11.5\log b$、すなわち$N \ge N_- \ge b^{11.5} > b^9 + 1$となり、$\frac{f}{N - 1} \le b^{-8}$が従う。

ここで次章以降との接続のため、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Reduction/ShortAndEnough`における正規化ポアンカレ写像`normalizedPoincare`を導入する。<!--ref:seesaw-theta-chains#thm-71-1|第{n}章 定理 {n}.1-->[第71章 定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->および<!--ref:seesaw-theta-chains#thm-71-2|定理 {n}.2-->[定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->で得られた、選んだ同じ組$(t_0, g)$に付随する単一の非零定数$c_{\mathrm{ss}} \in \mathbb{C}^\times$（平行移動$h \in G$ごとに取り直すものではない）と、<!--ch:covolume-simultaneous-index-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)<!--/ch-->で像の長さと分母を揃えるために定まる正の有理数定数$c_B \in \mathbb{Q}_{>0}$（`invGainFactor`）を用い、各$h \in G$に対して制限写像

$$
\mathfrak{p}_h := c_B c_{\mathrm{ss}}^{-1} (F_h|_S) \colon S \to \mathcal{H}_0
$$

を定める（定数$c_B \in \mathbb{Q}_{>0}$の具体的な定義は<!--ch:covolume-simultaneous-index-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)<!--/ch-->に委ねるが、非零の定数倍$c_B c_{\mathrm{ss}}^{-1} \ne 0$は線形部分空間$\mathfrak{p}_h(S) = F_h(S) \subseteq \mathcal{H}_0$を変えない）。

以上を組み合わせることで、本章の主定理である**定理B**（[`[Rub26]`](../references/bibliography.md#bib-rub26) §13 定理 13.1、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.enough_forms`）が完成する。

---

<a id="sec-73-3"></a>
## §73.3 平行移動像の張る次元の下界と独立列の抽出（定理B）

<a id="thm-73-2"></a>
> **定理 73.2（定理B：正規化ポアンカレ平行移動像の次元下界と独立列抽出）**
> 十分大きな自然数$x$における許容データ$D$（$b^2 \ge 72$）および上記の分岐出発形式空間$S \subseteq V$、目標形式空間$\mathcal{H}_0$（$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）、正規化ポアンカレ写像$\mathfrak{p}_h = c_B c_{\mathrm{ss}}^{-1}(F_h|_S)\colon S \to \mathcal{H}_0$（$h \in G$）に対し、有限部分集合$I \subseteq G$が存在して次のすべてを満たす。
>
> 1. **平行移動個数と次元の積の上界**：
>
>    $$
>    (\#I)\,\dim_{\mathbb{C}} S \le (\#I)\,d_X \le 5\,d_T \log(1 + 2 b^2).
>    \tag{73.5}
>    $$
>
> 2. **分岐空間の平行移動像が張る次元の下界**：
>
>    $$
>    r_I := \dim_{\mathbb{C}}\!\left(\sum_{h \in I} \mathfrak{p}_h(S)\right) \ge \left(1 - \frac{4}{b^2}\right) d_T.
>    \tag{73.6}
>    $$
>
> 3. **任意の生成系からの一次独立列抽出**：$S$を張る任意の有限生成系$\{\varphi_1, \dots, \varphi_{n_0}\} \subseteq S$に対し、候補集合$\{\mathfrak{p}_h(\varphi_j) : h \in I,\ 1 \le j \le n_0\}$から$\sum_{h \in I} \mathfrak{p}_h(S)$の基底をなす$r_I$本の一次独立な列$y_1, \dots, y_{r_I} \in \mathcal{H}_0$を選ぶことができる。さらに整数$r_I$と不足次元$d_T - r_I$は
>
>    $$
>    \begin{aligned}
>    \left\lceil \left(1 - \frac{4}{b^2}\right) d_T \right\rceil &\le r_I \le d_T, \\
>    0 &\le d_T - r_I \le \left\lfloor \frac{4}{b^2}\,d_T \right\rfloor
>    \end{aligned}
>    $$
>
>    を満たす。

**証明.** 定理 73.1 (2)が与える有限部分集合$I \subseteq G$をとる。$S \subseteq V$ゆえ$\dim_{\mathbb{C}} S \le d_X$であり、式`(73.3)`の第$1$式から$(\#I)\,\dim_{\mathbb{C}} S \le (\#I)\,d_X \le 5\,d_T \log(1 + 2 b^2)$すなわち式`(73.5)`が得られる。

次に任意の実数$u \ge 0$に対して$e^u = 1 + u + \sum_{k=2}^\infty \frac{u^k}{k!} \ge 1 + u$であるから、両辺の自然対数をとって初等不等式$\log(1 + u) \le u$を得る。これを$u = 2 b^2 > 0$に適用すると$\log(1 + 2 b^2) \le 2 b^2$となる。また$b^2 \ge 72$より$b^4 \ge 72^2 = 5184 > 5$ゆえ$\frac{10}{b^6} \le \frac{2}{b^2}$が成り立つ。

これらと補題 73.2 (1)、式`(73.3)`、および上の余次元評価$d_X - \dim_{\mathbb{C}} S \le b^{-8} d_X$を組み合わせると、非零定数倍$c_B c_{\mathrm{ss}}^{-1} \ne 0$が像を変えないことから$\mathfrak{p}_h(S) = F_h(S)$であり、

$$
\begin{aligned}
r_I = \dim_{\mathbb{C}}\!\left(\sum_{h \in I} \mathfrak{p}_h(S)\right)
&= \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(S)\right) \\
&\ge \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(V)\right) - (\#I)\,\bigl(d_X - \dim_{\mathbb{C}} S\bigr) \\
&\ge \left(1 - \frac{2}{b^2}\right) d_T - \bigl(5\,d_T \log(1 + 2 b^2)\bigr)\,b^{-8} \\
&\ge \left(1 - \frac{2}{b^2} - 10 b^{-6}\right) d_T \\
&\ge \left(1 - \frac{4}{b^2}\right) d_T
\end{aligned}
$$

となり、式`(73.6)`が証明される。

最後に**(3)**について、補題 73.2 (2)を$\widetilde{F}_h := \mathfrak{p}_h\colon S \to \mathcal{H}_0$に適用すれば、候補集合から$r_I$本の一次独立な列$y_1, \dots, y_{r_I} \in \mathcal{H}_0$を取り出せる。さらに$r_I \in \mathbb{Z}$かつ$\sum_{h \in I} \mathfrak{p}_h(S) \subseteq \mathcal{H}_0$ゆえ$r_I \le d_T$であり、式`(73.6)`の下界から$\left\lceil \bigl(1 - \frac{4}{b^2}\bigr) d_T \right\rceil \le r_I$が従う。辺々を$d_T$から引くと、$d_T - r_I$は整数であり$d_T - r_I \le \frac{4}{b^2} d_T$を満たすから$0 \le d_T - r_I \le \left\lfloor \frac{4}{b^2} d_T \right\rfloor$を得る。$\blacksquare$

定理 73.2 (3)に現れた独立列の本数と不足次元の整数評価<!--mn:mn-73-2-->では、実数$d_T\bigl(1 - \frac{4}{b^2}\bigr)$に対する切り上げ・切り捨ての向きに注意する。

::: margin mn-73-2 | 切り上げと切り捨ての向き | 独立列の本数と不足次元の整数評価
$r_I \in \mathbb{Z}$が$r_I \ge \bigl(1 - \frac{4}{b^2}\bigr)d_T$を満たすため、$r_I$は切り上げ$\left\lceil \bigl(1 - \frac{4}{b^2}\bigr) d_T \right\rceil$以上となり、逆に差$d_T - r_I \in \mathbb{Z}$は切り捨て$\left\lfloor \frac{4}{b^2} d_T \right\rfloor$以下になります。たとえば$b = 10,\ d_T = 57$なら$\bigl(1 - \frac{4}{100}\bigr) \cdot 57 = 54.72$より$r_I \ge 55$本、補充すべき不足次元$57 - r_I$は高々$\lfloor 2.28 \rfloor = 2$本です。
:::

ここで章冒頭の問いに立ち返ろう。冒頭の模型では最小で$3$回の平行移動で$5$次元を張り切った。一般の場合でも、個数と出発次元の積$(\#I)\,d_X$の上界`(73.5)`と張る次元の下界`(73.6)`を同時に制御できたことで、定義域を$V$から$S$に制限するときの余次元損失$b^{-8} d_X$の$(\#I)$倍が$\frac{2}{b^2} d_T$以下に収まり、目標空間の$1 - \frac{4}{b^2}$倍以上を張る独立列が取り出せた。

同時に、定理Bの射程を明確に区切っておこう。定理 73.2 が保証するのは目標空間$\mathcal{H}_0 \subseteq \mathcal{P}(Y_0)$内における$y_1, \dots, y_{r_I}$の一次独立性までであり、<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->で定めた下段の$m$段合成テータリフト$\iota_\xi\colon \mathcal{P}(Y_0) \to \mathcal{A}(Y_m)$を標的空間$\mathcal{H}_0$へ制限した写像（このあとの<!--ch:covolume-simultaneous-index-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)<!--/ch-->以降で$\Theta_\xi := \iota_\xi|_{\mathcal{H}_0}$、とくに自明な捻り$\xi = 1$に対して$\Theta_1 := \iota_1|_{\mathcal{H}_0}$と記す）で送った像の一次独立性まではこの段階では言えない。また$S$の任意の正規直交基底を選んでも送った像の大きさや分母の上界は保証されないため、定理 73.2 (3)は$S$の任意の有限生成系に対して定式化してある。

::: tip ここを覚えておこう（後の章への伏線）：定理Bから定理A・定理Cの結合へ
本章で確立した定理 73.2（定理B）は、このあとの<!--ch:covolume-simultaneous-index-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)<!--/ch-->と<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->に直結します。
1. <!--ch:covolume-simultaneous-index..gram-upper-bound-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->では、像の長さと分母が小さい特別な生成系（定理A）を定理 73.2 (3)へ適用して$r_I$本の一次独立列を選び、グラム行列式の解析的上界を導きます。とくに各素数・各埋め込みで許容捻りすべてを同時に整化する行列の行列式付値（同時整化指数）の上界には平行移動の個数$\#I$が因子として現れるため、式`(73.5)`の制御がなければこの上界が足りなくなります。
2. <!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->では、不足次元$d_T - r_I \le \lfloor \frac{4}{b^2} d_T \rfloor$本の補充列を加えて$\mathcal{H}_0$の基底を完成させ、<!--ch:doubling-rallis-->[第76章](./ch76-doubling-method-and-rallis-formula.md)<!--/ch-->のラリス内積公式と積公式を通じて定理Cの算術的下界を得たのち、<!--ch:main-inequality..grh-rh-completion-->[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で定理A・定理B・定理Cを主要不等式$(\star)$へ合流させます。
:::

---

<a id="sec-73-4"></a>
## §73.4 演習問題

---

<a id="col-73-01"></a>
