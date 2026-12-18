const $=`# 第<!--chnum:theta-lifts-->73<!--/chnum-->章 貪欲法による平行移動選択と分岐部分空間への制限——独立列抽出（定理B）

前章（<!--ch:second-moment-preimage-->[第72章](./ch72-second-moment-and-preimage-dimension.md)<!--/ch-->）の$5$次元模型$V = \\mathbb{C}^2 \\to \\mathcal{H}_0 = \\mathbb{C}^5$（巡回シフト$\\rho(h) u_j = u_{j + h \\bmod 5}$）では、$4$次元部分空間$W_2 = \\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1, u_2, u_3\\}$に対して<!--ref:second-moment-preimage#thm-72-3|第{n}章 定理 {n}.3-->[第72章 定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref-->が$W_2$へ落ちる逆像の次元を上から抑える平行移動$h$の存在を保証し、具体的に$h = 3$を選ぶと直接の計算で逆像が$\\mathbb{C} v_0$（次元$1$）になって残る$v_1$の像$u_4$が$W_2$の外へ出て次元を押し上げた。

しかし前章の結論だけでは、固定した$1$つの部分空間$W$に対してある$h$が逆像の上界を与えるという$1$段階の主張にとどまり、定義域も分岐条件を課す前の全出発空間$V = \\mathcal{A}_0(X_0)$である。<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->の保型シーソー恒等式が成り立つ分岐部分空間$S = \\mathcal{A}_0^{\\mathrm{ram}}(X_0) \\subseteq V$の上で多数の一次独立な像を揃えるには、次の$3$つの手順を閉じる必要がある：

1. 商空間によって「逆像の次元の上界」を「和空間$W + F_h(V)$の次元増分の下界」へ書き換え、貪欲選択を反復して平行移動数$\\#I$を選び、$(\\#I)\\,d_X$と$d_T$の比を対数規模に抑えつつ目標空間の大部分を張る（§73.1）。
2. 全空間$V$から分岐部分空間$S$へ制限するときに失われる次元を、分岐余次元の評価と$(\\#I)$の上界で差し引く（§73.2）。
3. 得られた二つの数——移動数と次元の積の上界および張る次元の下界——とともに、$S$の任意の有限生成系から一次独立列を選び直せる**定理B**を確立する（§73.3）。

<a id="sec-73-1"></a>
## §73.1 貪欲法による平行移動の選択

::: prereq
### 目標空間と平行移動ポアンカレ写像 | <!--ref:second-moment-preimage#def-72-2|第{n}章 §{n}.2 定義 {n}.2-->[第72章 §72.2 定義 72.2](./ch72-second-moment-and-preimage-dimension.md#def-72-2)<!--/ref-->
中心射影$e_0$の像$\\mathcal{H}_0$（次元$d_T > 0$）と平行移動ポアンカレ写像$F_h\\colon V \\to \\mathcal{H}_0$。

### 誤差パラメータ$\\varepsilon$の設定 | <!--ref:second-moment-preimage#thm-72-2|第{n}章 §{n}.3 定理 {n}.2-->[第72章 §72.3 定理 72.2](./ch72-second-moment-and-preimage-dimension.md#thm-72-2)<!--/ref-->
$b^2 \\ge 72$と$\\varepsilon = (8 b^2)^{-1} < \\frac{1}{16}$における一次評価と正規化二次モーメント評価。

### 逆像部分空間の次元上界 | <!--ref:second-moment-preimage#thm-72-3|第{n}章 §{n}.4 定理 {n}.3-->[第72章 §72.4 定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref-->
任意の部分空間$W \\subseteq \\mathcal{H}_0$に対して$\\dim_{\\mathbb{C}} F_h^{-1}(W) \\le \\frac{1 + \\alpha + 3\\varepsilon}{2} d_X$となる$h \\in G$の存在。
:::

<!--ref:second-moment-preimage#thm-72-3|第{n}章 §{n}.4 定理 {n}.3-->[第72章 §72.4 定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref-->は、現在張っている部分空間$W \\subseteq \\mathcal{H}_0$に対して新しい平行移動$F_h$を足したとき、$W$の中に吸い込まれる部分空間$F_h^{-1}(W) \\subseteq V$の次元が上から抑えられることを保証する。この「逆像の小ささ」を「和空間$W + F_h(V)$の次元の増え方」へ翻訳するのが次の商空間の補題である。

<a id="lem-73-1"></a>
> **補題 73.1（商空間による和空間の次元増加公式）**
> 有限次元$\\mathbb{C}$-ベクトル空間$V, \\mathcal{H}_0$、部分空間$W \\subseteq \\mathcal{H}_0$、および線形写像$F\\colon V \\to \\mathcal{H}_0$に対して、
>
> $$
> \\dim_{\\mathbb{C}}\\bigl(W + F(V)\\bigr) - \\dim_{\\mathbb{C}} W = \\dim_{\\mathbb{C}} V - \\dim_{\\mathbb{C}} F^{-1}(W)
> \\tag{73.1}
> $$
>
> が成り立つ。

**証明.** 商空間$\\mathcal{H}_0 / W$への自然な全射線形写像を$\\pi_W\\colon \\mathcal{H}_0 \\to \\mathcal{H}_0 / W$（$y \\mapsto y + W$）とおき、合成写像$\\widetilde{F} := \\pi_W \\circ F\\colon V \\to \\mathcal{H}_0 / W$を考える。まず$\\ker(\\widetilde{F}) = \\{v \\in V : F(v) + W = W\\} = F^{-1}(W)$であるから、線形写像の次元定理より

$$
\\dim_{\\mathbb{C}} \\operatorname{Im}(\\widetilde{F}) = \\dim_{\\mathbb{C}} V - \\dim_{\\mathbb{C}} F^{-1}(W)
$$

が成り立つ。

一方、和空間$W' := W + F(V) \\subseteq \\mathcal{H}_0$への制限$\\pi_W|_{W'}\\colon W' \\to \\mathcal{H}_0 / W$を考えると、その核は$W' \\cap \\ker(\\pi_W) = W' \\cap W = W$であり、像は$\\pi_W(W + F(V)) = \\pi_W(F(V)) = \\operatorname{Im}(\\widetilde{F})$に一致する。再び次元定理を$\\pi_W|_{W'}$に適用すれば$\\dim_{\\mathbb{C}} \\operatorname{Im}(\\widetilde{F}) = \\dim_{\\mathbb{C}} W' - \\dim_{\\mathbb{C}} W$を得るため、両者を等値して式\`(73.1)\`が示される。$\\blacksquare$

導入模型$V = \\mathbb{C}^2 \\to \\mathcal{H}_0 = \\mathbb{C}^5$（非零定数倍を省いて$F_h := \\rho(h) B$とおく）の$3$段階の追跡に式\`(73.1)\`を当てはめよう。初期状態$W_0 := \\{0\\}$から始め、各段階で張る空間の次元を増やす$h_k$を選ぶと、次のように進む：
- **第$1$歩（$h_1 = 0$）**
  $F_0^{-1}(\\{0\\}) = \\{0\\}$（次元$0$）ゆえ増加は$2 - 0 = 2$となり、$W_1 = \\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1\\}$（$\\dim_{\\mathbb{C}} W_1 = 2$）。
- **第$2$歩（$h_2 = 2$）**
  $F_2(v_0) = u_2,\\ F_2(v_1) = u_3$ゆえ$F_2^{-1}(W_1) = \\{0\\}$（次元$0$）で増加は$2 - 0 = 2$となり、$W_2 = \\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1, u_2, u_3\\}$（$\\dim_{\\mathbb{C}} W_2 = 4$）。
- **第$3$歩（$h_3 = 3$）**
  $F_3(v_0) = u_3 \\in W_2,\\ F_3(v_1) = u_4 \\notin W_2$ゆえ$F_3^{-1}(W_2) = \\mathbb{C} v_0$（次元$1$）で増加は$2 - 1 = 1$となり、$W_3 = \\mathbb{C}^5$（$\\dim_{\\mathbb{C}} W_3 = 5$）。

$h_3 = 3$では$2$列のうち$1$列が既知空間$W_2$に落ちたにもかかわらず、残り$1$列が新しい次元を持ち込むため、和空間は目標次元$5$に達する。

さて、もし$1$回の平行移動で増える次元が単に「少なくとも$1$次元」としか言えなかったら、$d_T$次元の目標空間を埋めるのに最大で$d_T$回の平行移動が必要になり、$(\\#I)\\,d_X$の上界は$d_X d_T$の規模になる。すると次節の分岐制限で失われる次元の上界や、<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の同時整化の費用上界に現れる$(\\#I)\\dim_{\\mathbb{C}} S \\le (\\#I)\\,d_X$の評価として十分ではなくなる。

ところが<!--ref:second-moment-preimage#thm-72-3|第{n}章 §{n}.4 定理 {n}.3-->[第72章 §72.4 定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref-->の式\`(72.3)\`と補題 73.1 の式\`(73.1)\`を結合すると、残り割合$\\delta := 1 - \\alpha = \\frac{d_T - \\dim_{\\mathbb{C}} W}{d_T}$が$16\\varepsilon$より大きい限り、$1$回の更新で増える次元は少なくとも$\\frac{2}{5}\\delta d_X$となる。このため残り割合$\\delta$が$1$回ごとに公比$1 - \\frac{2 d_X}{5 d_T}$以下で幾何級数的に減衰し、積$(\\#I)\\,d_X$が$5\\,d_T\\log(1 + 2 b^2)$以下に収まる。

この議論は**ルーク・サーナウ**（Luke Sernau）らの短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`Spanning/SecondMoment/FewTranslates\`における\`New.IsSpread.exists_few_le_finrank_iSup_range\`に対応し、ここでも有限次元線形代数と初等解析によって導出できる。

<a id="thm-73-1"></a>
> **定理 73.1（貪欲法による少数平行移動での次元被覆）**
> 有限次元$\\mathbb{C}$-ベクトル空間$V$（$d_X := \\dim_{\\mathbb{C}} V > 0$）および$\\mathcal{H}_0$（$d_T := \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$）、非空集合$G$で添字づけられた線形写像族$\\{F_h\\colon V \\to \\mathcal{H}_0\\}_{h \\in G}$、ならびに実数$0 < \\varepsilon < \\frac{1}{16}$を与える。任意の部分空間$W \\subseteq \\mathcal{H}_0$（$\\alpha := \\frac{\\dim_{\\mathbb{C}} W}{d_T}$）に対して
>
> $$
> \\dim_{\\mathbb{C}} F_h^{-1}(W) \\le \\frac{1 + \\alpha + 3\\varepsilon}{2}\\,d_X
> $$
>
> となる$h \\in G$が存在すると仮定し、$\\lambda := \\frac{2 d_X}{5 d_T} > 0$とおく。このとき次が成り立つ。
>
> 1. **一般評価**：必然的に$0 < \\lambda \\le 1$が成り立ち、要素数が$\\#I \\le \\left\\lceil \\frac{\\log(1/(16\\varepsilon))}{\\lambda} \\right\\rceil$を満たす有限部分集合$I \\subseteq G$が存在して、次の$2$式を同時に満たす：
>
>    $$
>    \\begin{aligned}
>    (\\#I)\\,d_X &\\le \\frac{5}{2}\\left(1 + \\log\\!\\left(\\frac{1}{16\\varepsilon}\\right)\\right) d_T, \\\\
>    \\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} F_h(V)\\right) &\\ge (1 - 16\\varepsilon)\\,d_T.
>    \\end{aligned}
>    \\tag{73.2}
>    $$
>
> 2. **\`New.Data\`への適用**：十分大きな自然数$x$における許容データ$D$（$b^2 \\ge 72$）のもとでは、<!--ref:second-moment-preimage#def-72-2|第{n}章 定義 {n}.2-->[第72章 定義 72.2](./ch72-second-moment-and-preimage-dimension.md#def-72-2)<!--/ref--> の平行移動写像族$\\{F_h = (\\#G) e_0 \\rho(h) \\Pi\\}_{h \\in G}$に対して有限部分集合$I \\subseteq G$が存在し、
>
>    $$
>    \\begin{aligned}
>    (\\#I)\\,d_X &\\le 5\\,d_T \\log(1 + 2 b^2), \\\\
>    \\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} F_h(V)\\right) &\\ge \\left(1 - \\frac{2}{b^2}\\right) d_T
>    \\end{aligned}
>    \\tag{73.3}
>    $$
>
>    を同時に満たす。

**証明.** **(1)** 準備として$2$つの初等不等式を確認する。任意の実数$t \\ge 0$に対して関数$g(t) := e^{-t} - 1 + t$とおくと$g(0) = 0$かつ$g'(t) = 1 - e^{-t} \\ge 0$（$t \\ge 0$）ゆえ$g(t) \\ge 0$、すなわち$1 - t \\le e^{-t}$が成り立つ。また自然対数の底$e$について、$n \\ge 2$で$n! \\ge 2^{n - 1}$（$n = 3$では$\\frac{1}{6} < \\frac{1}{4}$）ゆえ

$$
e = \\sum_{n=0}^\\infty \\frac{1}{n!} < 1 + 1 + \\sum_{n=2}^\\infty \\frac{1}{2^{n - 1}} = 3
$$

が成り立つ。

いままでに張った部分空間$W \\subseteq \\mathcal{H}_0$に対し、残りの次元割合$\\delta := 1 - \\alpha = \\frac{d_T - \\dim_{\\mathbb{C}} W}{d_T}$が$\\delta > 16\\varepsilon$を満たすとする。仮定より$\\dim_{\\mathbb{C}} F_h^{-1}(W) \\le \\frac{1 + \\alpha + 3\\varepsilon}{2}\\,d_X$なる$h \\in G$を選ぶことができ、$W' := W + F_h(V)$とおいて補題 73.1 の式\`(73.1)\`と$\\alpha = 1 - \\delta$を代入すると、次元の増加量は

$$
\\begin{aligned}
\\dim_{\\mathbb{C}} W' - \\dim_{\\mathbb{C}} W
&= d_X - \\dim_{\\mathbb{C}} F_h^{-1}(W) \\\\
&\\ge \\left(1 - \\frac{2 - \\delta + 3\\varepsilon}{2}\\right) d_X \\\\
&= \\frac{\\delta - 3\\varepsilon}{2}\\,d_X
\\end{aligned}
$$

となる。ここで$\\delta > 16\\varepsilon$より$\\varepsilon < \\frac{\\delta}{16}$ゆえ$\\delta - 3\\varepsilon > \\frac{13}{16}\\delta > \\frac{4}{5}\\delta$（$\\frac{13}{16} = \\frac{65}{80} > \\frac{64}{80} = \\frac{4}{5}$）が成り立つため、

$$
\\dim_{\\mathbb{C}} W' - \\dim_{\\mathbb{C}} W \\ge \\frac{2}{5}\\delta\\,d_X = \\lambda \\delta\\,d_T
$$

を得る。この新しい部分空間$W'$の残り割合$\\delta' := 1 - \\frac{\\dim_{\\mathbb{C}} W'}{d_T}$は

$$
\\delta' = \\delta - \\frac{\\dim_{\\mathbb{C}} W' - \\dim_{\\mathbb{C}} W}{d_T} \\le (1 - \\lambda)\\,\\delta
$$

を満たす。とくに最初の段階$W_0 := \\{0\\}$（$\\delta_0 = 1 > 16\\varepsilon$）にこの評価を適用すると、常に$0 \\le \\delta_1 \\le 1 - \\lambda$となり、自動的に$\\lambda \\le 1$（すなわち$d_X \\le \\frac{5}{2} d_T$）が従う。

さて$\\{0\\} = W_0 \\subseteq W_1 \\subseteq W_2 \\subseteq \\cdots$を、各段階$k \\ge 0$で$\\delta_k := 1 - \\frac{\\dim_{\\mathbb{C}} W_k}{d_T} > 16\\varepsilon$である限り上の$h_{k + 1} \\in G$を選んで$W_{k + 1} := W_k + F_{h_{k + 1}}(V)$と更新する部分空間の列とし、$\\delta_k \\le 16\\varepsilon$を満たす最小の段階$k = k_*$で停止する（以下で有限回で停止することを確かめる）。整数上限を

$$
K := \\left\\lceil \\frac{\\log(1/(16\\varepsilon))}{\\lambda} \\right\\rceil \\ge 1
$$

とおく（$0 < 16\\varepsilon < 1$より$\\log\\bigl(\\frac{1}{16\\varepsilon}\\bigr) > 0$かつ$\\lambda > 0$）。もし$\\lambda = 1$ならば初回で$\\delta_1 \\le 0 \\le 16\\varepsilon$となるため$k_* = 1 \\le K$で停止する。$0 < \\lambda < 1$のときは、$k$回目まで停止しなければ帰納法により$\\delta_k \\le (1 - \\lambda)^k \\le e^{-k\\lambda}$が成り立つから、$K$回目まで停止しなかったとしても

$$
\\delta_K \\le e^{-K\\lambda} \\le \\exp\\!\\left(-\\frac{\\log(1/(16\\varepsilon))}{\\lambda}\\cdot\\lambda\\right) = 16\\varepsilon
$$

となり、停止条件が満たされて$k_* \\le K$が確定する。

各段階$1 \\le j \\le k_*$では次元が少なくとも$\\lambda \\delta_{j - 1} d_T > 0$だけ増えるのに対し、既に選んだ$h \\in \\{h_1, \\dots, h_{j - 1}\\}$では$F_h(V) \\subseteq W_{j - 1}$となって次元が増えないため、選ばれた元$h_1, \\dots, h_{k_*}$はすべて相異なる。したがって停止時の添字集合$I := \\{h_1, \\dots, h_{k_*}\\} \\subseteq G$は要素数$\\#I = k_* \\le K$をもち、$\\sum_{h \\in I} F_h(V) = W_{k_*}$の次元は$(1 - \\delta_{k_*}) d_T \\ge (1 - 16\\varepsilon) d_T$を満たす。

また$K = \\left\\lceil \\frac{\\log(1/(16\\varepsilon))}{\\lambda} \\right\\rceil < 1 + \\frac{\\log(1/(16\\varepsilon))}{\\lambda}$と先に示した$d_X \\le \\frac{5}{2} d_T$（および$\\frac{d_X}{\\lambda} = \\frac{5}{2} d_T$）を用いれば、

$$
\\begin{aligned}
(\\#I)\\,d_X
&\\le K d_X \\\\
&\\le \\left(1 + \\frac{\\log(1/(16\\varepsilon))}{\\lambda}\\right) d_X \\\\
&= d_X + \\frac{5}{2}\\log\\!\\left(\\frac{1}{16\\varepsilon}\\right) d_T \\\\
&\\le \\frac{5}{2}\\left(1 + \\log\\!\\left(\\frac{1}{16\\varepsilon}\\right)\\right) d_T
\\end{aligned}
$$

が得られ、式\`(73.2)\`の$2$式がともに証明された。

**(2)** 十分大きな自然数$x$における許容データ$D$（$b^2 \\ge 72$）と$\\varepsilon = (8 b^2)^{-1}$に対しては、<!--ref:second-moment-preimage#thm-72-3|第{n}章 §{n}.4 定理 {n}.3-->[第72章 §72.4 定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref--> (2)により(1)の仮定が満たされる。ここで$16\\varepsilon = \\frac{2}{b^2}$すなわち$\\frac{1}{16\\varepsilon} = \\frac{b^2}{2}$を式\`(73.2)\`に代入すると、第$2$式は$\\dim_{\\mathbb{C}}\\bigl(\\sum_{h \\in I} F_h(V)\\bigr) \\ge \\bigl(1 - \\frac{2}{b^2}\\bigr) d_T$となる。第$1$式については、先に確かめた$e < 3$と$b^2 \\ge 72 \\ge 1$より

$$
\\frac{e b^2}{2} < \\frac{3}{2} b^2 < 4 b^2 < 1 + 4 b^2 + 4 b^4 = (1 + 2 b^2)^2
$$

が成り立つから、両辺の自然対数をとって

$$
1 + \\log\\!\\left(\\frac{b^2}{2}\\right) = \\log\\!\\left(\\frac{e b^2}{2}\\right) < 2\\log(1 + 2 b^2)
$$

を得る。これを$\\frac{5}{2}\\bigl(1 + \\log(\\frac{b^2}{2})\\bigr) d_T$へ代入すれば$(\\#I)\\,d_X \\le 5\\,d_T \\log(1 + 2 b^2)$となり、式\`(73.3)\`が証明される。$\\blacksquare$

定理 73.1 の反復を$\\mathcal{H}_0$全体ではなく$(1 - 16\\varepsilon)\\,d_T$に達した時点で止める背景を確認しておこう。定数$16\\varepsilon$自体が唯一の閾値であるわけではなく、たとえば$\\delta > 15\\varepsilon$のもとでも$\\frac{12}{15} = \\frac{4}{5}$から同じ増分評価$\\frac{2}{5}\\delta\\,d_X$が成り立つ一方、$\\delta \\le 3\\varepsilon$の領域では増分下界$\\frac{\\delta - 3\\varepsilon}{2}\\,d_X$が$0$以下になってこの下界から先へ進めなくなる。

実際、<!--ref:second-moment-preimage#thm-72-3|第{n}章 定理 {n}.3-->[第72章 定理 72.3](./ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref--> において群$G$を自明群、$e_0 = \\operatorname{id}_{\\mathcal{H}}$、$B\\colon \\mathbb{C}^{32} \\to \\mathbb{C}^{33}$を先頭$32$座標への等長包含写像、$\\varepsilon = \\frac{1}{32}$とおくと、一次評価はすべての$U \\subseteq \\mathbb{C}^{32}$で成り立ち、二次モーメントも$33 \\cdot 32 = (1 + \\frac{1}{32})\\cdot 32^2$と等号で成り立つにもかかわらず、どの平行移動を何個とっても最後の$1$次元は埋まらない<!--mn:mn-73-1-->。

::: margin mn-73-1 | 誤差閾値と反復の打ち切り | どの平行移動を何個とっても最後の$1$次元は埋まらない
この$\\mathbb{C}^{32} \\to \\mathbb{C}^{33}$（$\\varepsilon = \\frac{1}{32}$固定）の例では残り割合が$\\delta = \\frac{1}{33} < \\frac{3}{32} = 3\\varepsilon$となり、$2$条件を満たしても全空間には届きません。一方、許容データ（$\\varepsilon = (8 b^2)^{-1}$）では不足割合が制限前で$\\frac{2}{b^2}$以下となり、<!--ref:theta-lifts#sec-73-2|§{n}.2-->[§73.2](#sec-73-2)<!--/ref-->の分岐制限を<!--ref:theta-lifts#sec-73-3|§{n}.3-->[§73.3](#sec-73-3)<!--/ref-->で評価すると制限後でも$\\frac{4}{b^2}$以下に抑えられ、残る不足次元は<!--ch:height-product-formula-->[第78章](./ch78-basis-completion-and-product-formula.md)<!--/ch-->で用意する補充列を<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で用いて補います。
:::

このあとの<!--ch:height-product-formula-->[第78章](./ch78-basis-completion-and-product-formula.md)<!--/ch-->で不足分の補充列を用意し、<!--ch:arithmetic-lower-bound-->[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->（定理C）でそれを用いて基底を補うため、この段階で$\\mathcal{H}_0$全体を張り切る必要はない。こうして制限前の出発空間$V = \\mathcal{A}_0(X_0)$の上では、$\\#I = O\\bigl(\\frac{d_T}{d_X}\\log b\\bigr)$個の平行移動によって目標空間$\\mathcal{H}_0$の$1 - \\frac{2}{b^2}$倍以上の次元を張れることが分かった。

---

<a id="sec-73-2"></a>
## §73.2 分岐部分空間への直交射影制限と次元損失不等式

::: prereq
### 許容データの尺度条件 | <!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#lem-69-1|補題 {n}.1-->[補題 69.1](./ch69-admissible-data-and-scale-parameters.md#lem-69-1)<!--/ref-->
分岐空間の余次元評価$f / (N - 1) \\le b^{-8}$の直接確認に用いるパラメータ条件と$\\mathrm{rd}_E \\ge 1$。

### 分岐出発形式空間 | <!--ref:seesaw-theta-chains#sec-71-1|第{n}章 §{n}.1-->[第71章 §71.1](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-1)<!--/ref-->・<!--ref:seesaw-theta-chains#lem-71-1|補題 {n}.1-->[補題 71.1](./ch71-theta-lifts-and-seesaw-duality.md#lem-71-1)<!--/ref-->
中心作用の平均射影による直和分解と分岐出発形式空間$S = \\mathcal{A}_0^{\\mathrm{ram}}(X_0) \\subseteq V$。

### 保型シーソー恒等式と定数吸収 | <!--ref:seesaw-theta-chains#thm-71-1|第{n}章 定理 {n}.1-->[第71章 定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-71-2|定理 {n}.2-->[定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->
一般の許容捻り$\\xi$に対する単一の非零定数$c_{\\mathrm{ss}} \\in \\mathbb{C}^\\times$、および一斉等式$\\iota_\\xi(z_\\varphi) = B_{\\xi, \\Psi_\\xi}\\varphi$（$z_\\varphi = c_{\\mathrm{ss}}^{-1}\\Pi\\varphi$）。

### 平行移動ポアンカレ写像と次元増加公式 | <!--ref:second-moment-preimage#def-72-2|第{n}章 §{n}.2 定義 {n}.2-->[第72章 §72.2 定義 72.2](./ch72-second-moment-and-preimage-dimension.md#def-72-2)<!--/ref-->・<!--ref:theta-lifts#lem-73-1|§{n}.1 補題 {n}.1-->[§73.1 補題 73.1](#lem-73-1)<!--/ref-->
平行移動ポアンカレ写像$F_h = (\\#G) e_0 \\rho(h) \\Pi\\colon V \\to \\mathcal{H}_0$と商空間による和空間の次元増加公式。

### 制限前の貪欲被覆評価 | <!--ref:theta-lifts#thm-73-1|§{n}.1 定理 {n}.1-->[§73.1 定理 73.1](#thm-73-1)<!--/ref-->
全空間$V$上での上界$(\\#I)\\,d_X \\le 5\\,d_T \\log(1 + 2 b^2)$および張る次元下界$\\bigl(1 - \\frac{2}{b^2}\\bigr) d_T$。
:::

前節の定理 73.1 で得られたのは制限前の出発空間$V = \\mathcal{A}_0(X_0)$全体に対する次元下界である。しかし<!--ref:seesaw-theta-chains#thm-71-1|第{n}章 定理 {n}.1-->[第71章 定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->および<!--ref:seesaw-theta-chains#thm-71-2|定理 {n}.2-->[定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->が保型シーソー恒等式$\\iota_\\xi(\\Pi\\varphi) = c_{\\mathrm{ss}} B_{\\xi, \\Psi_\\xi}\\varphi$を保証するのは分岐部分空間$S = \\mathcal{A}_0^{\\mathrm{ram}}(X_0) \\subseteq V$の元に限られる。

もし余次元$1$の部分空間$S \\subset V$をとったとしても、制限後の和空間$\\sum_{h \\in I} F_h(S)$による商空間において補空間の$1$次元方向が平行移動$h \\in I$ごとに毎回零でない互いに一次独立な剰余類へ写るとすれば、$V$全体から$S$へ制限した際に和空間の次元は$1$次元ではなく$\\#I$次元まるごと失われ得る。したがって分岐条件への制限で和空間の次元を保つには、制限による損失に必ず因子$\\#I$が掛かることを見越したうえで、前節で$\\#I$を抑えておいたことがここで不可欠になる。まず、各写像$F_h$の定義域を$V$から$S$へ制限したときの和空間の次元損失と、任意の有限生成系から一次独立列を抜き出す操作を一般的な線形代数として証明しよう。

<a id="lem-73-2"></a>
> **補題 73.2（部分空間への制限に伴う和空間の次元損失と生成系からの独立列抽出）**
> 有限次元$\\mathbb{C}$-ベクトル空間$V, \\mathcal{H}_0$、部分空間$S \\subseteq V$、および有限集合$I$で添字づけられた線形写像族に対して次が成り立つ。
>
> 1. **制限による次元損失の上界**：各$h \\in I$に対する線形写像$F_h\\colon V \\to \\mathcal{H}_0$について、
>
>    $$
>    \\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} F_h(S)\\right) \\ge \\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} F_h(V)\\right) - (\\#I)\\,\\bigl(\\dim_{\\mathbb{C}} V - \\dim_{\\mathbb{C}} S\\bigr)
>    \\tag{73.4}
>    $$
>
>    が成り立つ。
> 2. **任意の生成系からの一次独立列抽出**：線形写像族$\\{\\widetilde{F}_h\\colon S \\to \\mathcal{H}_0\\}_{h \\in I}$と、$S$を張る任意の有限生成系$\\{\\varphi_1, \\dots, \\varphi_{n_0}\\} \\subseteq S$をとる。$W_I := \\sum_{h \\in I} \\widetilde{F}_h(S)$の次元を$r_I := \\dim_{\\mathbb{C}} W_I$とおくと、候補集合$\\mathcal{C}_I := \\{\\widetilde{F}_h(\\varphi_j) : h \\in I,\\ 1 \\le j \\le n_0\\}$は$W_I$を張り、$\\mathcal{C}_I$の中から$W_I$の基底をなす$r_I$本の一次独立なベクトル$y_1, \\dots, y_{r_I}$を選ぶことができる（とくに$0 \\le r_0 \\le r_I$なる任意の整数$r_0$に対し、$\\mathcal{C}_I$から$r_0$本の一次独立な列を選べる）。

**証明.** **(1)** $V$における$S$の補空間$V_1 \\subseteq V$をとり（$S$の基底を延長して$V$の基底を作り、追加した基底ベクトルの張る空間を$V_1$とおけばよい）、直和分解$V = S \\oplus V_1$を得る。すると$\\dim_{\\mathbb{C}} V_1 = \\dim_{\\mathbb{C}} V - \\dim_{\\mathbb{C}} S$であり、各$h \\in I$で$F_h(V) = F_h(S) + F_h(V_1)$かつ$\\dim_{\\mathbb{C}} F_h(V_1) \\le \\dim_{\\mathbb{C}} V_1$が成り立つ。したがって

$$
\\sum_{h \\in I} F_h(V) = \\left(\\sum_{h \\in I} F_h(S)\\right) + \\left(\\sum_{h \\in I} F_h(V_1)\\right)
$$

となる。

任意の部分空間$W_1, W_2 \\subseteq \\mathcal{H}_0$に対して包含写像$\\iota\\colon W_2 \\hookrightarrow \\mathcal{H}_0$へ<!--ref:theta-lifts#lem-73-1|§{n}.1 補題 {n}.1-->[§73.1 補題 73.1](#lem-73-1)<!--/ref-->（式\`(73.1)\`）を適用すると、$\\dim_{\\mathbb{C}}(W_1 + W_2) - \\dim_{\\mathbb{C}} W_1 = \\dim_{\\mathbb{C}} W_2 - \\dim_{\\mathbb{C}}(W_1 \\cap W_2) \\le \\dim_{\\mathbb{C}} W_2$すなわち次元和の劣加法性が得られる。これを上の和空間に適用し、さらに$\\#I$個の和空間へ帰納的に適用すれば

$$
\\begin{aligned}
\\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} F_h(V)\\right)
&\\le \\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} F_h(S)\\right) + \\sum_{h \\in I} \\dim_{\\mathbb{C}} F_h(V_1) \\\\
&\\le \\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} F_h(S)\\right) + (\\#I)\\,\\bigl(\\dim_{\\mathbb{C}} V - \\dim_{\\mathbb{C}} S\\bigr)
\\end{aligned}
$$

となり、移項して式\`(73.4)\`が得られる。

**(2)** $W_I$の任意の元は$\\sum_{h \\in I} \\widetilde{F}_h(\\psi_h)$（$\\psi_h \\in S$）と表せ、各$\\psi_h$は$\\varphi_1, \\dots, \\varphi_{n_0}$の線形結合ゆえ、各$\\widetilde{F}_h(\\psi_h)$は$\\{\\widetilde{F}_h(\\varphi_j) : 1 \\le j \\le n_0\\}$の線形結合になる。したがって有限集合$\\mathcal{C}_I \\subseteq W_I$は$W_I$を張る。

$r_I = 0$なら空集合が$W_I = \\{0\\}$の基底を与え、$r_I \\ge 1$のときは、$\\mathcal{C}_I$の一次独立な部分集合のうち要素数が最大のものを$1$つ選び$\\{y_1, \\dots, y_k\\} \\subseteq \\mathcal{C}_I$とする。もしある$z \\in \\mathcal{C}_I$が$\\operatorname{span}_{\\mathbb{C}}\\{y_1, \\dots, y_k\\}$に属さなければ$\\{y_1, \\dots, y_k, z\\} \\subseteq \\mathcal{C}_I$が一次独立となって最大性に反するため、$\\mathcal{C}_I \\subseteq \\operatorname{span}_{\\mathbb{C}}\\{y_1, \\dots, y_k\\}$、ゆえに$W_I = \\operatorname{span}_{\\mathbb{C}}\\mathcal{C}_I = \\operatorname{span}_{\\mathbb{C}}\\{y_1, \\dots, y_k\\}$となり、$k = \\dim_{\\mathbb{C}} W_I = r_I$個の一次独立な列が得られる。$\\blacksquare$

式\`(73.4)\`の損失上界$(\\#I)(\\dim_{\\mathbb{C}} V - \\dim_{\\mathbb{C}} S)$は、制限後の和空間$W_S := \\sum_{h \\in I} F_h(S)$による商空間$\\bigl(\\sum_{h \\in I} F_h(V)\\bigr) / W_S$において各像$(F_h(V_1) + W_S)/W_S$の独立性を考えたとき、すなわち補空間$V_1$上で各$F_h$（$h \\in I$）が単射であり、かつ部分空間族$\\{F_h(V_1)\\}_{h \\in I}$と$W_S$が合わせて直和をなすときに実際に等号が成り立つ（単に$F_h(V_1)$同士が直交するだけでは$F_h|_{V_1} = 0$のような零写像で等号が崩れる；商を通じた等号達成の具体例は<!--ex:theta-lifts#exr-73-2|問題 {n}.2-->[問題 73.2](../exercises/ex73.md#exr-73-2)<!--/ex--> (1)で確かめる）。だからこそ、前節の定理 73.1 で$\\#I$を$(\\#I)\\,d_X \\le 5\\,d_T\\log(1 + 2 b^2)$へ抑えておいたことがここで効いてくる。

分岐空間$S = \\mathcal{A}_0^{\\mathrm{ram}}(X_0) \\subseteq V$の余次元は、サーナウらの短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data.le_finrank_ramifiedSourceForms\`により、十分大きな自然数$x$における許容データ$D$の素点個数パラメータ$f = \\#\\Phi \\ge 1$とレベルパラメータ$N > 1$に関して

$$
d_X - \\dim_{\\mathbb{C}} S \\le \\frac{f}{N - 1}\\,d_X
$$

と抑えられる（本書ではこの数論的評価の証明を省く）。さらに上界$\\frac{f}{N - 1} \\le b^{-8}$は[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data.f_div_N_sub_one_le\`として与えられる一方、<!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref--> (1)–(4)および<!--ref:admissible-data-scales#lem-69-1|補題 {n}.1-->[補題 69.1](./ch69-admissible-data-and-scale-parameters.md#lem-69-1)<!--/ref--> (2)の許容データ条件から直接確かめることもできる。実際、定義 69.1 (1), (2)の$q_1 x_1 \\mid b$および$x_1 \\ge 2$（十分大きな$x$から$m \\ge 2$も従う）より$f = \\varphi(q_1) < q_1 < b$かつ$\\bar{\\kappa} \\ge 1$であり、定義 69.1 (3)の$p_0, p_1 \\in [b^{10}, b^{11}]$から$M \\ge b^{20}$、補題 69.1 (2)から$\\mathrm{rd}_E \\ge 1$が得られる。これと$b \\ge \\sqrt{72} > 2\\pi$より$\\frac{M\\,\\mathrm{rd}_E}{2\\pi} > b^{19}$ゆえ

$$
(m - 1)\\log\\!\\left(\\frac{M\\,\\mathrm{rd}_E}{2\\pi}\\right) \\ge (m - 1)\\log(b^{19}) \\ge 19\\log b
$$

が成り立つ。これを定義 69.1 (4)の式\`(69.3)\`（$\\log N_-$の定義）および窓条件$\\log N \\in [\\log N_-, \\log N_- + \\sqrt{\\log b}]$に合わせると$\\log N \\ge \\log N_- \\ge (19 - \\frac{15}{2})\\log b = 11.5\\log b$、すなわち$N \\ge N_- \\ge b^{11.5} > b^9 + 1$となり、$\\frac{f}{N - 1} \\le b^{-8}$が従う。

ここで次章以降との接続のため、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`Reduction/ShortAndEnough\`における正規化ポアンカレ写像\`normalizedPoincare\`を導入する。<!--ref:seesaw-theta-chains#thm-71-1|第{n}章 定理 {n}.1-->[第71章 定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->および<!--ref:seesaw-theta-chains#thm-71-2|定理 {n}.2-->[定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->で得られた、選んだ同じ組$(t_0, g)$に付随する単一の非零定数$c_{\\mathrm{ss}} \\in \\mathbb{C}^\\times$（平行移動$h \\in G$ごとに取り直すものではない）と、<!--ch:covolume-simultaneous-index-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)<!--/ch-->で役割を説明し<!--ref:gram-upper-bound#sec-75-1|第{n}章 §{n}.1-->[第75章 §75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#sec-75-1)<!--/ref-->で具体的な式を与える正の有理数定数$c_B \\in \\mathbb{Q}_{>0}$（\`invGainFactor\`）を用い、各$h \\in G$に対して制限写像

$$
\\mathfrak{p}_h := c_B c_{\\mathrm{ss}}^{-1} (F_h|_S) \\colon S \\to \\mathcal{H}_0
$$

を定める（定数$c_B \\in \\mathbb{Q}_{>0}$の役割は<!--ch:covolume-simultaneous-index-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)<!--/ch-->で説明し、具体的な式は<!--ref:gram-upper-bound#sec-75-1|第{n}章 §{n}.1-->[第75章 §75.1](./ch75-inert-factor-extraction-and-gram-upper-bound.md#sec-75-1)<!--/ref-->で与えるが、非零の定数倍$c_B c_{\\mathrm{ss}}^{-1} \\ne 0$は線形部分空間$\\mathfrak{p}_h(S) = F_h(S) \\subseteq \\mathcal{H}_0$を変えない）。

これで定理 73.1 の制限前評価、補題 73.2 の制限損失評価、および上の分岐余次元評価がすべて揃った。次節ではこれらを結合し、**マイケル・ルビンスタイン**（Michael Rubinstein）の短縮版解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26) §13 定理 13.1、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data.enough_forms\`にあたる**定理B**を確立する。なお原典の主張自体は$(\\#I)\\dim_{\\mathbb{C}} S$の上界と生成次元下界の形をとるが、次節では証明の途中で得られるより強い上界$(\\#I)\\,d_X$と、任意の有限生成系からの基本的な一次独立列抽出を述べた帰結(3)も本書で取り出す結果として合わせて定式化する。

---

<a id="sec-73-3"></a>
## §73.3 平行移動像の張る次元の下界と独立列の抽出（定理B）

::: prereq
### 制限前の貪欲被覆評価 | <!--ref:theta-lifts#thm-73-1|§{n}.1 定理 {n}.1-->[§73.1 定理 73.1](#thm-73-1)<!--/ref-->
全出発空間$V$上での平行移動数上界$(\\#I)\\,d_X \\le 5\\,d_T \\log(1 + 2 b^2)$および張る次元下界$\\bigl(1 - \\frac{2}{b^2}\\bigr) d_T$。

### 部分空間への制限による次元損失・分岐余次元と正規化ポアンカレ写像 | <!--ref:theta-lifts#sec-73-2|§{n}.2-->[§73.2](#sec-73-2)<!--/ref-->・<!--ref:theta-lifts#lem-73-2|補題 {n}.2-->[補題 73.2](#lem-73-2)<!--/ref-->
制限による損失評価\`(73.4)\`、任意の生成系からの独立列抽出、分岐余次元評価$d_X - \\dim_{\\mathbb{C}} S \\le b^{-8} d_X$、および正規化ポアンカレ写像$\\mathfrak{p}_h$。
:::

準備した$3$つの評価を合わせれば、平行移動数と出発次元の積の上界および分岐空間の像が張る次元の下界という$2$つの数値が同時に確定し、さらに$S$の任意の有限生成系から一次独立な列を取り出せる。

<a id="thm-73-2"></a>
> **定理 73.2（定理B：正規化ポアンカレ平行移動像の次元下界と独立列抽出）**
> 十分大きな自然数$x$における許容データ$D$（$b^2 \\ge 72$）および上記の分岐出発形式空間$S \\subseteq V$、目標形式空間$\\mathcal{H}_0$（$d_T = \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$）、正規化ポアンカレ写像$\\mathfrak{p}_h = c_B c_{\\mathrm{ss}}^{-1}(F_h|_S)\\colon S \\to \\mathcal{H}_0$（$h \\in G$）に対し、有限部分集合$I \\subseteq G$が存在して次のすべてを満たす。
>
> 1. **平行移動個数と次元の積の上界**：
>
>    $$
>    (\\#I)\\,\\dim_{\\mathbb{C}} S \\le (\\#I)\\,d_X \\le 5\\,d_T \\log(1 + 2 b^2).
>    \\tag{73.5}
>    $$
>
> 2. **分岐空間の平行移動像が張る次元の下界**：
>
>    $$
>    r_I := \\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} \\mathfrak{p}_h(S)\\right) \\ge \\left(1 - \\frac{4}{b^2}\\right) d_T.
>    \\tag{73.6}
>    $$
>
> 3. **任意の生成系からの一次独立列抽出**：$S$を張る任意の有限生成系$\\{\\varphi_1, \\dots, \\varphi_{n_0}\\} \\subseteq S$に対し、候補集合$\\{\\mathfrak{p}_h(\\varphi_j) : h \\in I,\\ 1 \\le j \\le n_0\\}$から$\\sum_{h \\in I} \\mathfrak{p}_h(S)$の基底をなす$r_I$本の一次独立な列$y_1, \\dots, y_{r_I} \\in \\mathcal{H}_0$を選ぶことができる。さらに整数$r_I$と不足次元$d_T - r_I$は
>
>    $$
>    \\begin{aligned}
>    \\left\\lceil \\left(1 - \\frac{4}{b^2}\\right) d_T \\right\\rceil &\\le r_I \\le d_T, \\\\
>    0 &\\le d_T - r_I \\le \\left\\lfloor \\frac{4}{b^2}\\,d_T \\right\\rfloor
>    \\end{aligned}
>    $$
>
>    を満たす。

**証明.** 定理 73.1 (2)が与える有限部分集合$I \\subseteq G$をとる。$S \\subseteq V$ゆえ$\\dim_{\\mathbb{C}} S \\le d_X$であり、式\`(73.3)\`の第$1$式から$(\\#I)\\,\\dim_{\\mathbb{C}} S \\le (\\#I)\\,d_X \\le 5\\,d_T \\log(1 + 2 b^2)$すなわち式\`(73.5)\`が得られる。

次に任意の実数$u \\ge 0$に対して$e^u = 1 + u + \\sum_{k=2}^\\infty \\frac{u^k}{k!} \\ge 1 + u$であるから、両辺の自然対数をとって初等不等式$\\log(1 + u) \\le u$を得る。これを$u = 2 b^2 > 0$に適用すると$\\log(1 + 2 b^2) \\le 2 b^2$となる。また$b^2 \\ge 72$より$b^4 \\ge 72^2 = 5184 > 5$ゆえ$\\frac{10}{b^6} \\le \\frac{2}{b^2}$が成り立つ。

これらと補題 73.2 (1)、式\`(73.3)\`、および上の余次元評価$d_X - \\dim_{\\mathbb{C}} S \\le b^{-8} d_X$を組み合わせると、非零定数倍$c_B c_{\\mathrm{ss}}^{-1} \\ne 0$が像を変えないことから$\\mathfrak{p}_h(S) = F_h(S)$であり、

$$
\\begin{aligned}
r_I = \\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} \\mathfrak{p}_h(S)\\right)
&= \\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} F_h(S)\\right) \\\\
&\\ge \\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} F_h(V)\\right) - (\\#I)\\,\\bigl(d_X - \\dim_{\\mathbb{C}} S\\bigr) \\\\
&\\ge \\left(1 - \\frac{2}{b^2}\\right) d_T - \\bigl(5\\,d_T \\log(1 + 2 b^2)\\bigr)\\,b^{-8} \\\\
&\\ge \\left(1 - \\frac{2}{b^2} - 10 b^{-6}\\right) d_T \\\\
&\\ge \\left(1 - \\frac{4}{b^2}\\right) d_T
\\end{aligned}
$$

となり、式\`(73.6)\`が証明される。

最後に**(3)**について、補題 73.2 (2)を$\\widetilde{F}_h := \\mathfrak{p}_h\\colon S \\to \\mathcal{H}_0$に適用すれば、候補集合から$r_I$本の一次独立な列$y_1, \\dots, y_{r_I} \\in \\mathcal{H}_0$を取り出せる。さらに$r_I \\in \\mathbb{Z}$かつ$\\sum_{h \\in I} \\mathfrak{p}_h(S) \\subseteq \\mathcal{H}_0$ゆえ$r_I \\le d_T$であり、式\`(73.6)\`の下界から$\\left\\lceil \\bigl(1 - \\frac{4}{b^2}\\bigr) d_T \\right\\rceil \\le r_I$が従う。辺々を$d_T$から引くと、$d_T - r_I$は整数であり$d_T - r_I \\le \\frac{4}{b^2} d_T$を満たすから$0 \\le d_T - r_I \\le \\left\\lfloor \\frac{4}{b^2} d_T \\right\\rfloor$を得る。$\\blacksquare$

定理 73.2 (3)に現れた独立列の本数と不足次元の整数評価<!--mn:mn-73-2-->では、実数$d_T\\bigl(1 - \\frac{4}{b^2}\\bigr)$に対する切り上げ・切り捨ての向きに注意する。

::: margin mn-73-2 | 切り上げと切り捨ての向き | 独立列の本数と不足次元の整数評価
$r_I \\in \\mathbb{Z}$が$r_I \\ge \\bigl(1 - \\frac{4}{b^2}\\bigr)d_T$を満たすため、$r_I$は切り上げ$\\left\\lceil \\bigl(1 - \\frac{4}{b^2}\\bigr) d_T \\right\\rceil$以上となり、逆に差$d_T - r_I \\in \\mathbb{Z}$は切り捨て$\\left\\lfloor \\frac{4}{b^2} d_T \\right\\rfloor$以下になります。たとえば$b = 10,\\ d_T = 57$なら$\\bigl(1 - \\frac{4}{100}\\bigr) \\cdot 57 = 54.72$より$r_I \\ge 55$本、補充すべき不足次元$57 - r_I$は高々$\\lfloor 2.28 \\rfloor = 2$本です。
:::

ここで<!--ch:second-moment-preimage-->[第72章](./ch72-second-moment-and-preimage-dimension.md)<!--/ch-->冒頭の$5$次元模型に立ち返ろう。あの模型では$h = 0, 2, 3$の$3$回の平行移動から得た$6$本の候補列のうち重複する$u_3$を落として$5$本の独立列を得た。一般の保型形式の舞台でも、定理 73.2（定理B）は分岐部分空間$S = \\mathcal{A}_0^{\\mathrm{ram}}(X_0)$上で**移動回数**と**不足次元**という二つの定量的な評価を同時に確定する：

1. **移動回数と次元の積の上界$(\\#I)\\,d_X \\le 5\\,d_T \\log(1 + 2 b^2)$**：この上界は、本章で分岐余次元損失$(\\#I) b^{-8} d_X$を$\\frac{2}{b^2} d_T$以下に収めるのに不可欠であっただけでなく、次章以降（<!--ch:covolume-simultaneous-index..gram-upper-bound-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)〜[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）の分母払いでもそのまま効いてくる。そこでは$\\#I$回の平行移動と$S$の基底（$\\dim_{\\mathbb{C}} S$本）の組から生じる$(\\#I)\\dim_{\\mathbb{C}} S$通りの像について、しかも次章で定める各素数$\\ell$ごとの対象捻り（レベル積が$\\ell$と互いに素な$m$重許容捻り）の族にわたる分母へ同時に対処する必要がある。同時整化の費用はこの組数$(\\#I)\\dim_{\\mathbb{C}} S$（$\\le (\\#I)\\,d_X$）に比例して積み上がるため、式\`(73.5)\`の上界がその膨張を対数規模に食い止める。
2. **独立列の本数の下界$r_I \\ge \\bigl(1 - \\frac{4}{b^2}\\bigr) d_T$と不足次元の上界$d_T - r_I \\le \\bigl\\lfloor \\frac{4}{b^2} d_T \\bigr\\rfloor$**：残る不足次元$d_T - r_I$が$d_T$の$\\frac{4}{b^2}$倍以下に抑えられるため、後の<!--ch:height-product-formula..arithmetic-lower-bound-->[第78章](./ch78-basis-completion-and-product-formula.md)〜[第79章](./ch79-rallis-inner-product-and-lower-bound.md)<!--/ch-->で不足分の補充列を加えて基底を完成させる際にも、補充に伴う費用が$\\frac{4}{b^2}$の小ささによって小さく抑えられる。

同時に、定理Bの射程も明確に区切っておこう。定理 73.2 が保証するのは目標空間$\\mathcal{H}_0 \\subseteq \\mathcal{P}(Y_0)$内における$y_1, \\dots, y_{r_I}$の一次独立性までであり、<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->で定めた下段の$m$段合成テータリフト$\\iota_\\xi\\colon \\mathcal{P}(Y_0) \\to \\mathcal{A}(Y_m)$の制限写像$\\Theta_\\xi := \\iota_\\xi|_{\\mathcal{H}_0}$で送った終点側の像の一次独立性は、のちに別途示す必要がある。また、たとえば$5$次元模型の候補列の$1$本を$100$倍しても一次独立性はまったく変わらない一方でその列の長さは$100$倍に膨らむように、$S$を$\\mathbb{C}$上で張る任意の有限生成系を選んだだけでは、各$h \\in G$での無捻り（$\\xi = 1$）の終点像$\\Theta_1(\\mathfrak{p}_h \\varphi)$の長さに対する良い上界は出てこない。

だからこそ、定理 73.2 (3)を「同じ平行移動集合$I$を保ったまま、$S$を$\\mathbb{C}$上で張る**任意の有限生成系**から独立列を選び直せる」形に仕上げたことが生きる。あとから出発側の整形式集合$S_{\\mathbb{Z}} \\subseteq S$の中で無捻りの終点像$\\Theta_1(\\mathfrak{p}_h \\varphi)$の側が短い元だけを集め、$S$を$\\mathbb{C}$上で張る有限生成系へ差し替えて$r_I$本の独立列を抜き直せるからである（$S_{\\mathbb{Z}}$自体を$\\mathbb{Z}$上で生成するのとは違い、また出発元$\\varphi$自身の長さが短いという意味でもない）。この差し替えから<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の素数冪残差を体積の上界（<!--ch:gram-upper-bound-->[第75章](./ch75-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->）へ引き出すには、そもそも終点像の張る体積と分母払いの費用をどの物差しで測ればよいだろうか。次章（<!--ch:covolume-simultaneous-index-->[第74章](./ch74-gram-determinant-and-simultaneous-index.md)<!--/ch-->）はこの問いから始める。

---

<a id="sec-73-4"></a>
## §73.4 演習問題

---

<a id="col-73-01"></a>
::: info 章末余白コラム：一番大きく増える一手を選び続けても最小回数になるとは限らない
定理 73.1 の証明で用いた貪欲法は、「現在の部分空間$W$に対して次元の増分が十分大きい平行移動を$1$つずつ足す」という戦略である。下の例のように階数も異なる一般の線形写像族から各段階で最大増分を選ぶ操作は最小個数を達成するとは限らない一方、本証明では最大増分を選ぶ必要はなく条件を満たす十分な増分を選べばよく、対数因子$\\log(1 + 2 b^2)$は残り割合を一定の比で減らし続けて閾値に達するまでの反復回数から生じる。

簡単な有限次元の例で「貪欲選択と最小被覆のずれ」を確かめよう。$V = \\mathbb{C}^4$（基底$v_1, v_2, v_3, v_4$）から$\\mathcal{H}_0 = \\mathbb{C}^6$（標準基底$e_1, \\dots, e_6$）への$3$つの線形写像$F_a, F_b, F_c\\colon V \\to \\mathcal{H}_0$を、基底の像で次のように定める：

$$
\\begin{aligned}
F_a(v_1, v_2, v_3, v_4) &= (e_1, e_2, e_3, e_4), \\\\
F_b(v_1, v_2, v_3, v_4) &= (e_1, e_2, e_5, 0), \\\\
F_c(v_1, v_2, v_3, v_4) &= (e_3, e_4, e_6, 0).
\\end{aligned}
$$

明らかに$F_b$と$F_c$の$2$個だけを選べば$\\operatorname{Im}(F_b) + \\operatorname{Im}(F_c) = \\operatorname{span}_{\\mathbb{C}}\\{e_1, e_2, e_3, e_4, e_5, e_6\\} = \\mathbb{C}^6$となり、**最小個数$2$**で目標空間全体を張ることができる。

ところが$W_0 = \\{0\\}$から出発して毎回「和空間の次元が最も大きく増える$1$つ」を選ぶ貪欲法を実行すると、動きがまったく変わる。第$1$歩では$\\dim_{\\mathbb{C}} F_a(V) = 4 > 3 = \\dim_{\\mathbb{C}} F_b(V) = \\dim_{\\mathbb{C}} F_c(V)$であるため、最初に$F_a$が一意に選ばれ$W_1 = \\operatorname{span}_{\\mathbb{C}}\\{e_1, e_2, e_3, e_4\\}$（$4$次元）となる。すると第$2$歩では$F_b^{-1}(W_1) = F_c^{-1}(W_1) = \\operatorname{span}_{\\mathbb{C}}\\{v_1, v_2, v_4\\}$（$3$次元）となるため、<!--ref:theta-lifts#lem-73-1|補題 {n}.1-->[補題 73.1](#lem-73-1)<!--/ref-->による次元の増分はどちらも$4 - 3 = 1$次元に縮んでしまう。その結果、$W_2$は$5$次元にとどまり、$6$次元目を埋めるために残る$1$本も足して**$3$個すべて**を選ぶことになる。

最初の一手$F_a$が後の$F_b, F_c$のそれぞれ$3$方向のうち$2$方向ずつを先食いしてしまったために最小個数$2$を逃したのである（この例だけで一般的な設定において対数損失が不可避になるとまでは言えない）。定理 73.1 の本証明では、先読みなしにその場の十分な増分を選び残り割合を一定比で縮めながら閾値へ到達するため対数因子$\\log(1 + 2 b^2)$の余裕を払うことになるが、数論側が用意した分岐余次元の上界$b^{-8}$が$b$のべきで減衰するため、対数因子だけの遅れは少しも致命傷にならないのである。
:::
`,a=`# 第<!--chnum:theta-lifts-->73<!--/chnum-->章 演習問題

<a id="exr-73-1"></a>
### 問題 73.1（反例・証明｜★★☆）
<!--ref:second-moment-preimage#thm-72-1|第{n}章 §{n}.2 定理 {n}.1-->[第72章 §72.2 定理 72.1](../chapters/ch72-second-moment-and-preimage-dimension.md#thm-72-1)<!--/ref-->は全空間$V$だけでなく、**すべての部分空間$U \\subseteq V$**に対して$\\lVert e_0 B P_U \\rVert_{\\mathrm{HS}}^2 \\ge \\dim_{\\mathbb{C}} U - 5 b^{-4} d_X$を要求する。全空間$U = V$に対する条件$\\lVert e_0 B \\rVert_{\\mathrm{HS}}^2 \\ge d_X$と二次モーメント上界だけを仮定すると何が破綻するかを、次の反例で確かめよ。

1. $V = \\mathbb{C}^3$（正規直交基底$v_1, v_2, v_3$、$d_X = 3$）、$\\mathcal{H} = \\mathcal{H}_0 = \\mathbb{C}^6$（正規直交基底$u_0, \\dots, u_5$、$d_T = 6,\\ e_0 = \\operatorname{id}_{\\mathcal{H}}$）に対し、$G = \\mathbb{Z}/6\\mathbb{Z}$が巡回シフト$\\rho(h) u_j := u_{j + h \\bmod 6}$で作用するとする。線形写像$B\\colon V \\to \\mathcal{H}$を$B v_1 := \\sqrt{3}\\,u_0,\\ B v_2 := 0,\\ B v_3 := 0$と定める。全空間に対する等式$\\lVert e_0 B \\rVert_{\\mathrm{HS}}^2 = d_X$と正規化二次モーメント等式$d_T \\cdot \\frac{1}{6}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 = d_X^2$がともに誤差$\\varepsilon = 0$で成り立つことを確かめよ。そのうえで$\\dim_{\\mathbb{C}} \\ker(e_0 B)$を求め、$W = \\{0\\} \\subseteq \\mathcal{H}_0$に対して<!--ref:second-moment-preimage#thm-72-3|第{n}章 §{n}.4 定理 {n}.3-->[第72章 §72.4 定理 72.3](../chapters/ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref--> (1)の結論がすべての$h \\in G$で破綻することを示せ。
2. 一般の整数$m \\ge 2$に対し、$V = \\mathbb{C}^m$（正規直交基底$v_1, \\dots, v_m$、$d_X = m$）、$\\mathcal{H} = \\mathcal{H}_0 = \\mathbb{C}^{2m}$（正規直交基底$u_0, \\dots, u_{2m - 1}$、$d_T = 2m,\\ e_0 = \\operatorname{id}_{\\mathcal{H}}$）、$G = \\mathbb{Z}/2m\\mathbb{Z}$の巡回シフト$\\rho(h) u_j := u_{j + h \\bmod 2m}$をとり、線形写像$B\\colon V \\to \\mathcal{H}$を

   $$
   \\begin{aligned}
   B v_1 &:= \\sqrt{m}\\,u_0, \\\\
   B v_j &:= 0 \\qquad (2 \\le j \\le m)
   \\end{aligned}
   $$

   で定める。全空間$U = V$に対する一次等式と二次モーメント等式

   $$
   \\begin{aligned}
   \\lVert e_0 B \\rVert_{\\mathrm{HS}}^2 &= d_X, \\\\
   d_T \\cdot \\frac{1}{2m}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 &= d_X^2
   \\end{aligned}
   $$

   が成り立ち（$\\varepsilon = 0$で成立するため、固定した誤差$\\varepsilon := \\frac{1}{32}$に対する弱い$2$不等式$\\lVert e_0 B \\rVert_{\\mathrm{HS}}^2 \\ge (1 - \\varepsilon)d_X$と$d_T \\cdot \\frac{1}{2m}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 \\le (1 + \\varepsilon)d_X^2$も成り立つ）、それにもかかわらず任意の部分集合$I \\subseteq G$に対して$\\dim_{\\mathbb{C}}\\bigl(\\sum_{h \\in I} \\rho(h) B(V)\\bigr) \\le \\#I$となることを示せ。

   さらに$\\varepsilon = \\frac{1}{32}$を固定すると、<!--ref:theta-lifts#thm-73-1|第{n}章 §{n}.1 定理 {n}.1-->[第73章 §73.1 定理 73.1](../chapters/ch73-chained-theta-lifts-and-second-moment.md#thm-73-1)<!--/ref--> (1)の係数$C := \\frac{5}{2}\\bigl(1 + \\log\\frac{1}{16\\varepsilon}\\bigr) = \\frac{5}{2}(1 + \\log 2)$が$m$に依らない定数になり、張る次元$(1 - 16\\varepsilon)d_T = \\frac{1}{2} d_T = m$を得るための必要条件$(\\#I)\\,d_X \\ge m^2$が$m \\to \\infty$で上界$C d_T = 2Cm$と両立しないことを説明せよ。

::: details ヒント
1. $B^*$が基底$u_0, \\dots, u_5$をどこへ写すかを求め、$\\rho(h) B(V)$と$\\ker(B^*)$の重なりを各$h \\in \\mathbb{Z}/6\\mathbb{Z}$で調べます。
2. $B(V)$が$1$次元であることから各平行移動の像$\\rho(h) B(V)$の次元を押さえ、和空間の次元と$\\#I$を比較したうえで、固定した$\\varepsilon = \\frac{1}{32}$における定理 73.1 (1)の上界と照合します。
:::

::: details 解答
1. **$m = 3$の検算と核の次元**
   $e_0 = \\operatorname{id}_{\\mathcal{H}}$ゆえ$\\lVert e_0 B \\rVert_{\\mathrm{HS}}^2 = \\sum_{j=1}^3 \\lVert B v_j \\rVert_{\\mathcal{H}}^2 = (\\sqrt{3})^2 + 0 + 0 = 3 = d_X$が成り立つ。また$B^* u_0 = \\sqrt{3}\\,v_1$、$B^* u_j = 0$（$1 \\le j \\le 5$）であり、$\\rho(h) B v_1 = \\sqrt{3}\\,u_h,\\ \\rho(h) B v_2 = \\rho(h) B v_3 = 0$が成り立つ。

   よって$h = 0$では$(B^* \\rho(0) B) v_1 = 3 v_1$（他は$0$）となって$\\lVert B^* \\rho(0) B \\rVert_{\\mathrm{HS}}^2 = 9$、$h \\in \\{1, 2, 3, 4, 5\\}$では$\\rho(h) B v_1 = \\sqrt{3}\\,u_h \\in \\ker(B^*)$ゆえ$B^* \\rho(h) B = 0$となる。したがって

   $$
   d_T \\cdot \\frac{1}{6}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 = 6 \\cdot \\frac{1}{6}\\cdot 9 = 9 = d_X^2
   $$

   となり、全空間での一次等式と正規化二次モーメント等式がともに誤差$\\varepsilon = 0$で成り立つ。

   しかし$\\ker(e_0 B) = \\operatorname{span}_{\\mathbb{C}}\\{v_2, v_3\\}$であり、$\\dim_{\\mathbb{C}} \\ker(e_0 B) = 2$（部分空間$U = \\ker(e_0 B)$では$\\lVert e_0 B P_U \\rVert_{\\mathrm{HS}}^2 = 0 < 2 = \\dim_{\\mathbb{C}} U$で一次評価が破れている）。しかも任意の$h \\in G$に対して$\\rho(h)$はユニタリで可逆ゆえ$e_0 \\rho(h) B v = 0 \\iff B v = 0$であり、$W = \\{0\\}$（$\\alpha = 0$）に対する逆像はすべての$h \\in G$で$U = \\ker(e_0 \\rho(h) B) = \\ker(B) = \\operatorname{span}_{\\mathbb{C}}\\{v_2, v_3\\}$（次元$2$）となる。<!--ref:second-moment-preimage#thm-72-3|第{n}章 定理 {n}.3-->[第72章 定理 72.3](../chapters/ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref--> (1)（$\\varepsilon = 0$）の上界は$\\frac{1 + 0}{2} \\cdot 3 = \\frac{3}{2} < 2$であるため、すべての$h \\in G$で結論が破綻する。

2. **一般の$m \\ge 2$での破綻**
   $e_0 = \\operatorname{id}_{\\mathcal{H}}$と$B v_1 = \\sqrt{m}\\,u_0,\\ B v_j = 0\\ (2 \\le j \\le m)$より、$\\lVert e_0 B \\rVert_{\\mathrm{HS}}^2 = (\\sqrt{m})^2 = m = d_X$である。また$B^* u_0 = \\sqrt{m}\\,v_1$（$1 \\le k \\le 2m - 1$で$B^* u_k = 0$）から、$h = 0$でのみ$\\lVert B^* \\rho(0) B \\rVert_{\\mathrm{HS}}^2 = m^2$、$h \\ne 0$で$B^* \\rho(h) B = 0$となるため、

   $$
   d_T \\cdot \\frac{1}{2m}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 = 2m \\cdot \\frac{1}{2m}\\cdot m^2 = m^2 = d_X^2
   $$

   も成り立つ。よって$\\varepsilon = 0$、したがって固定した$\\varepsilon = \\frac{1}{32} > 0$に対しても、全空間$U = V$の一次評価$\\lVert e_0 B\\rVert_{\\mathrm{HS}}^2 \\ge (1 - \\varepsilon)d_X$と二次モーメント上界$d_T \\cdot \\frac{1}{2m}\\sum_{h \\in G}\\lVert B^* \\rho(h) B\\rVert_{\\mathrm{HS}}^2 \\le (1 + \\varepsilon)d_X^2$がすべての$m \\ge 2$で成り立つ。

   他方、$B(V) = \\mathbb{C} u_0$は$1$次元空間であるから、各$h \\in G$で$\\rho(h) B(V) = \\mathbb{C} u_h$も$1$次元であり、任意の部分集合$I \\subseteq G$に対して

   $$
   \\begin{aligned}
   \\dim_{\\mathbb{C}}\\!\\left(\\sum_{h \\in I} \\rho(h) B(V)\\right)
   &= \\dim_{\\mathbb{C}}\\operatorname{span}_{\\mathbb{C}}\\{u_h : h \\in I\\} \\\\
   &\\le \\#I
   \\end{aligned}
   $$

   となる。したがって$\\varepsilon = \\frac{1}{32}$で$(1 - 16\\varepsilon)d_T = \\frac{1}{2} d_T = m$以上の次元を張るには$\\#I \\ge m$が必要であり、$(\\#I)\\,d_X \\ge m^2$となる。

   ところが$\\varepsilon = \\frac{1}{32}$を固定すると定理 73.1 (1)の係数$C = \\frac{5}{2}(1 + \\log 2)$は$m$に依らない定数になり、同じ$I$が$(\\#I)\\,d_X \\le C d_T = 2Cm$を満たすならば

   $$
   m^2 \\le (\\#I)\\,d_X \\le 2Cm = 5(1 + \\log 2)\\,m
   $$

   すなわち$m \\le 5(1 + \\log 2)$となるため、十分大きな$m$（$m \\ge 9$、あるいは$m \\to \\infty$）で成立しない。これは$B$が$1$つの方向に全ノルムを集中させ残りの$m - 1$次元を核に落としているために起こり、すべての部分空間$U \\subseteq V$に対する一次評価\`(72.1)\`が不可欠であることを示している。$\\blacksquare$
:::

---

<a id="exr-73-2"></a>
### 問題 73.2（計算・証明｜★★★）
1. $V = \\mathbb{C}^3$（基底$v_1, v_2, v_3$）、部分空間$S := \\operatorname{span}_{\\mathbb{C}}\\{v_1, v_2\\} \\subset V$（$\\dim_{\\mathbb{C}} V - \\dim_{\\mathbb{C}} S = 1$）、および$\\mathcal{H}_0 = \\mathbb{C}^6$（基底$u_1, \\dots, u_6$）をとり、$I = \\{1, 2, 3\\}$で添字づけられた線形写像$F_1, F_2, F_3\\colon V \\to \\mathcal{H}_0$を

   $$
   \\begin{aligned}
   F_1(v_1) &= u_1, & F_1(v_2) &= u_2, & F_1(v_3) &= u_4, \\\\
   F_2(v_1) &= u_2, & F_2(v_2) &= u_3, & F_2(v_3) &= u_5, \\\\
   F_3(v_1) &= u_3, & F_3(v_2) &= u_1, & F_3(v_3) &= u_6
   \\end{aligned}
   $$

   で定める。各$F_j$の単射性と$\\sum_{j \\in I} F_j(V) = \\mathcal{H}_0$を確かめたうえで$\\dim_{\\mathbb{C}}\\bigl(\\sum_{j \\in I} F_j(S)\\bigr)$を求めよ。さらに、<!--ref:theta-lifts#lem-73-2|第{n}章 §{n}.2 補題 {n}.2-->[第73章 §73.2 補題 73.2](../chapters/ch73-chained-theta-lifts-and-second-moment.md#lem-73-2)<!--/ref--> (1)の次元損失評価で等号が成り立つこと、および損失評価に因子$\\#I$が現れるため制限後の和空間の次元を保つには制限前の段階で$\\#I$の上界を抑えておく必要がある理由を説明せよ。
2. 有限確率空間$(\\Omega, \\mathbb{P})$（有限集合$\\Omega$上の確率質量$p(\\omega) \\ge 0,\\ \\sum_{\\omega \\in \\Omega} p(\\omega) = 1$、期待値$\\mathbb{E}[Y] := \\sum_{\\omega \\in \\Omega} p(\\omega) Y(\\omega)$）上の非負関数$X\\colon \\Omega \\to \\mathbb{R}_{\\ge 0}$（$\\mathbb{E}[X] > 0$）を考える。このとき$\\theta = 0$のペーリー＝ジグムント不等式

   $$
   \\mathbb{P}(X > 0) \\ge \\frac{(\\mathbb{E}[X])^2}{\\mathbb{E}[X^2]}
   $$

   を証明し、等号が成立するための必要十分条件は、台$\\Omega_+ := \\{\\omega \\in \\Omega : p(\\omega) > 0,\\ X(\\omega) > 0\\}$上で$X(\\omega)$が一定の正定数値をとることであると示せ。

   さらに一様確率$p(h) = \\frac{1}{5}$を入れた$\\Omega = \\mathbb{Z}/5\\mathbb{Z}$上で、<!--ex:second-moment-preimage#exr-72-1|第{n}章 問題 {n}.1-->[第72章 問題 72.1](./ex72.md#exr-72-1)<!--/ex--> の写像$B$と、$1$次元包含$B_1\\colon \\mathbb{C} \\to \\mathbb{C}^5$（$\\mathbb{C}$の標準内積の単位ベクトル$v_0 = 1$に対し$B_1 v_0 := u_0$）に対して

   $$
   \\begin{aligned}
   X_2(h) &:= \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2, \\\\
   X_1(h) &:= \\lVert B_1^* \\rho(h) B_1 \\rVert_{\\mathrm{HS}}^2
   \\end{aligned}
   $$

   とおく。それぞれの$k \\in \\{1, 2\\}$について$\\mathbb{P}(X_k > 0)$と$\\frac{(\\mathbb{E}[X_k])^2}{\\mathbb{E}[X_k^2]}$を計算し、等号条件と照合せよ。

::: details ヒント
1. 各$F_j(S)$を張る基底ベクトルと、補空間の基底$v_3$の像が張る部分空間を比べて和空間の次元を求めます。
2. $E_0 := \\{X > 0\\}$と定数$c := \\frac{\\mathbb{E}[X]}{\\mathbb{P}(X > 0)}$に対して分散型の非負和$\\mathbb{E}[(X - c)^2\\,\\mathbf{1}_{E_0}]$を展開します。
:::

::: details 解答
1. **単射性と等号達成の確認**
   各$j \\in \\{1, 2, 3\\}$に対し、$F_j(v_1), F_j(v_2), F_j(v_3)$は$\\mathcal{H}_0 = \\mathbb{C}^6$の相異なる$3$本の基底ベクトルであるから一次独立であり、$F_j$は単射である。また$F_1(V) + F_2(V) + F_3(V)$は$6$本の基底ベクトル$u_1, u_2, u_3, u_4, u_5, u_6$すべてを含むため$\\sum_{j \\in I} F_j(V) = \\mathcal{H}_0$（次元$6$）となる。

   一方、$S = \\operatorname{span}_{\\mathbb{C}}\\{v_1, v_2\\}$の像は$F_1(S) = \\operatorname{span}_{\\mathbb{C}}\\{u_1, u_2\\}$、$F_2(S) = \\operatorname{span}_{\\mathbb{C}}\\{u_2, u_3\\}$、$F_3(S) = \\operatorname{span}_{\\mathbb{C}}\\{u_3, u_1\\}$であるから、和空間は$\\sum_{j \\in I} F_j(S) = \\operatorname{span}_{\\mathbb{C}}\\{u_1, u_2, u_3\\}$となり、次元はちょうど$3$になる。<!--ref:theta-lifts#lem-73-2|第{n}章 §{n}.2 補題 {n}.2-->[第73章 §73.2 補題 73.2](../chapters/ch73-chained-theta-lifts-and-second-moment.md#lem-73-2)<!--/ref--> (1)の右辺を計算すると

   $$
   \\dim_{\\mathbb{C}}\\!\\left(\\sum_{j \\in I} F_j(V)\\right) - (\\#I)\\,\\bigl(\\dim_{\\mathbb{C}} V - \\dim_{\\mathbb{C}} S\\bigr) = 6 - 3 \\cdot 1 = 3
   $$

   となり、等号が成立する。補空間$V_1 = \\mathbb{C} v_3$が平行移動ごとに独立な新しい方向$u_4, u_5, u_6$を生み出すため、$S$へ制限すると平行移動の個数$\\#I$に比例した次元$(\\#I)(\\dim_{\\mathbb{C}} V - \\dim_{\\mathbb{C}} S)$が失われ得る。したがって制限後の損失$(\\#I) b^{-8} d_X$を目標次元$d_T$より小さな割合に収めるには、制限前の段階で$\\#I$の上界（たとえば定理 73.1 (2)では$(\\#I)\\,d_X \\le 5\\,d_T \\log(1 + 2 b^2)$）を抑えておく必要がある。

2. **不等式と等号成立の必要十分条件**
   $\\mathbb{E}[X] > 0$より台$\\Omega_+ = \\{\\omega \\in \\Omega : p(\\omega) > 0,\\ X(\\omega) > 0\\}$は非空であり、$q_0 := \\mathbb{P}(X > 0) = \\sum_{\\omega \\in \\Omega_+} p(\\omega) > 0$かつ$\\mathbb{E}[X^2] > 0$である。事象$E_0 := \\{X > 0\\}$の指示関数を$\\mathbf{1}_{E_0}$とおくと、$\\Omega \\setminus E_0$上で$X(\\omega) = 0$ゆえ$\\mathbb{E}[X] = \\mathbb{E}[X\\,\\mathbf{1}_{E_0}]$であり、実ベクトルの和に対するコーシー＝シュワルツの不等式から

   $$
   (\\mathbb{E}[X])^2
   = \\bigl(\\mathbb{E}[X\\,\\mathbf{1}_{E_0}]\\bigr)^2
   \\le \\mathbb{E}[X^2]\\,\\mathbb{E}[\\mathbf{1}_{E_0}^2]
   = \\mathbb{E}[X^2]\\,\\mathbb{P}(X > 0)
   $$

   となって$\\mathbb{P}(X > 0) \\ge \\frac{(\\mathbb{E}[X])^2}{\\mathbb{E}[X^2]}$が示される。

   次に定数$c := \\frac{\\mathbb{E}[X]}{q_0} > 0$とおいて非負の和

   $$
   \\sum_{\\omega \\in \\Omega_+} p(\\omega)\\bigl(X(\\omega) - c\\bigr)^2
   = \\mathbb{E}\\bigl[(X - c)^2\\,\\mathbf{1}_{E_0}\\bigr]
   $$

   を展開する。$\\mathbb{E}[X\\,\\mathbf{1}_{E_0}] = \\mathbb{E}[X]$および$\\mathbb{E}[X^2\\,\\mathbf{1}_{E_0}] = \\mathbb{E}[X^2]$より、

   $$
   \\begin{aligned}
   \\sum_{\\omega \\in \\Omega_+} p(\\omega)\\bigl(X(\\omega) - c\\bigr)^2
   &= \\mathbb{E}[X^2] - 2c\\,\\mathbb{E}[X] + c^2 q_0 \\\\
   &= \\mathbb{E}[X^2] - \\frac{(\\mathbb{E}[X])^2}{q_0} \\\\
   &= \\frac{\\mathbb{E}[X^2]}{q_0}\\left(q_0 - \\frac{(\\mathbb{E}[X])^2}{\\mathbb{E}[X^2]}\\right)
   \\end{aligned}
   $$

   となる。$\\frac{\\mathbb{E}[X^2]}{q_0} > 0$であり、左辺の各項は$p(\\omega) > 0$のもとで非負の平方ゆえ、等号$\\mathbb{P}(X > 0) = \\frac{(\\mathbb{E}[X])^2}{\\mathbb{E}[X^2]}$はすべての$\\omega \\in \\Omega_+$で$X(\\omega) = c$となることと同値である。逆に$X$が$\\Omega_+$上で一定の正定数$c_0 > 0$をとるならば、$\\mathbb{E}[X] = c_0 q_0$かつ$\\mathbb{E}[X^2] = c_0^2 q_0$より$\\frac{(\\mathbb{E}[X])^2}{\\mathbb{E}[X^2]} = \\frac{c_0^2 q_0^2}{c_0^2 q_0} = q_0 = \\mathbb{P}(X > 0)$となって等号が成り立つ。

   **$\\Omega = \\mathbb{Z}/5\\mathbb{Z}$上の$2$つの例**
   - $X_2(h) = \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2$の値は$h = 0, 1, 2, 3, 4$で順に$2, 1, 0, 0, 1$である。非零の値は$3$点でとるため$\\mathbb{P}(X_2 > 0) = \\frac{3}{5}$である。一方、$\\mathbb{E}[X_2] = \\frac{2 + 1 + 0 + 0 + 1}{5} = \\frac{4}{5}$、$\\mathbb{E}[X_2^2] = \\frac{4 + 1 + 0 + 0 + 1}{5} = \\frac{6}{5}$ゆえ、右辺は$\\frac{(4/5)^2}{6/5} = \\frac{16}{30} = \\frac{8}{15}$となり、$\\frac{3}{5} = \\frac{9}{15} > \\frac{8}{15}$と厳密不等号が成り立つ（台$\\{0, 1, 4\\}$上で値が$2$と$1$にばらつくため等号にならない）。
   - 単位ベクトル$v_0 = 1 \\in \\mathbb{C}$に対する$B_1 v_0 = u_0$では$B_1^* u_0 = v_0$、$j \\ne 0$で$B_1^* u_j = 0$であるから、$X_1(h)$は$h = 0$で$1$、$h = 1, 2, 3, 4$で$0$となる。よって$\\mathbb{P}(X_1 > 0) = \\frac{1}{5}$、$\\mathbb{E}[X_1] = \\frac{1}{5}$、$\\mathbb{E}[X_1^2] = \\frac{1}{5}$となり、右辺は$\\frac{(1/5)^2}{1/5} = \\frac{1}{5} = \\mathbb{P}(X_1 > 0)$となって、台$\\{0\\}$上で定数値$1$をとるため等号が成り立つ。$\\blacksquare$
:::
`,e={};export{e as figures,a as rawExerciseMarkdown,$ as rawMarkdown};
