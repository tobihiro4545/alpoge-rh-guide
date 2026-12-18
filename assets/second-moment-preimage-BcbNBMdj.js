const $=`# 第<!--chnum:second-moment-preimage-->72<!--/chnum-->章 良い型への射影と二次モーメント評価——質量の消去と逆像空間の次元上界

<!--ch:seesaw-theta-chains-->[第71章](./ch71-theta-lifts-and-seesaw-duality.md)<!--/ch-->で確立した一斉シーソー等式$\\iota_\\xi(z_\\varphi) = B_{\\xi, \\Psi_\\xi}\\varphi$は、総定値側の上段と不定値側から始まる下段を同じ終点空間$\\mathcal{A}(Y_m)$で結ぶ一方、両辺が零や従属な列に潰れていても成り立ってしまう。これに対して、まず本章の目標は終点$\\mathcal{A}(Y_m)$へ運ぶ前の下段主レベル空間内にある良い型の目標空間$\\mathcal{H}_0 \\subseteq \\mathcal{P}(Y_0)$である。$Y_0$側のポアンカレ像を有限群で平行移動して動かした先に$\\mathcal{H}_0$の大部分を張るだけの新しい方向が本当に現れるかを確かめるため、まずは入力次元が目標次元より小さい（$d_X < d_T$を模した）小さな有限次元模型から始めよう。

標準正規直交基底$(v_0, v_1)$をもつ入力空間$V := \\mathbb{C}^2$（次元$2$）から、標準正規直交基底$(u_0, u_1, u_2, u_3, u_4)$をもつ目標空間$\\mathcal{H} := \\mathbb{C}^5$（次元$5$）へ、先頭$2$座標に埋め込む線形写像$B\\colon V \\to \\mathcal{H}$を$B v_0 := u_0$、$B v_1 := u_1$で定める。

さらに有限群$G := \\mathbb{Z}/5\\mathbb{Z}$が$\\mathcal{H}$上に添字の巡回シフト$\\rho(h) u_j := u_{j + h \\bmod 5}$でユニタリに作用するとする。すると平行移動$h = 0$の像は$\\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1\\}$で次元$2$、$h = 2$の像は$\\operatorname{span}_{\\mathbb{C}}\\{u_2, u_3\\}$、$h = 3$の像は$\\operatorname{span}_{\\mathbb{C}}\\{u_3, u_4\\}$となり、$1$回の像の次元が高々$2$であるため$2$個の移動では次元$4$以下にとどまって$\\mathcal{H}$全体を張ることは不可能だが、$3$個の移動$h = 0, 2, 3$で次元$5$を達成する。

この$3$回の平行移動で並べた$6$本の列$u_0, u_1, u_2, u_3, u_3, u_4$をよく見ると、同じ列$u_3$が重複して現れるため、候補の列がすべて一次独立になるわけではない。それでも重複を抱えたまま、$3$個の平行移動から目標空間の$5$本の一次独立な列を取り出せる。これに対し、もし群作用を自明表現$\\rho(h) := \\operatorname{id}_{\\mathcal{H}}$に替えると、$1$回ごとの像の次元は同じ$2$のままであるにもかかわらず、どの$h$を足しても同じ$2$次元部分空間$\\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1\\}$に集中してしまい、外側の方向は$1$つも増えない。

像が潰れず、かつ同じ部分空間へ集中しないことを何で測ればよいだろうか。本章ではまず、部分空間への射影の大きさを群平均と相性よく扱うためにトレースとヒルベルト＝シュミット内積を導入する（<!--ref:second-moment-preimage#sec-72-1|§{n}.1-->[§72.1](#sec-72-1)<!--/ref-->）。続いて、**ルーク・サーナウ**（Luke Sernau）らの短縮版形式証明[\`[Ser26]\`](../references/bibliography.md#bib-ser26)から受け取る解析的入力として、部分空間ごとの一次評価（<!--ref:second-moment-preimage#sec-72-2|§{n}.2-->[§72.2](#sec-72-2)<!--/ref-->）と二次モーメント上界・目標次元上界（<!--ref:second-moment-preimage#sec-72-3|§{n}.3-->[§72.3](#sec-72-3)<!--/ref-->）の役割を切り分け、後者の$2$式を掛け合わせて未知の形式次数と格子の属の質量を消去する計算を本書で実行する。短縮版における対応箇所は、**マイケル・ルビンスタイン**（Michael Rubinstein）の短縮版解説[\`[Rub26]\`](../references/bibliography.md#bib-rub26) §13 も参照できる。そのうえで平均作用素とコーシー＝シュワルツの不等式により、**終点空間$\\mathcal{A}(Y_m)$へ運ぶ前の目標空間$\\mathcal{H}_0 \\subseteq \\mathcal{P}(Y_0)$において、任意の部分空間$W \\subseteq \\mathcal{H}_0$に対してその中へ落ちる逆像の次元を上から抑える平行移動$h \\in G$が存在する**こと（<!--ref:second-moment-preimage#thm-72-3|定理 {n}.3-->[定理 72.3](#thm-72-3)<!--/ref-->）を有限次元線形代数で証明する（<!--ref:second-moment-preimage#sec-72-4|§{n}.4-->[§72.4](#sec-72-4)<!--/ref-->）。この逆像次元の上界を商空間によって和空間の次元増分の下界へ書き換え、平行移動像から目標空間$\\mathcal{H}_0$の大部分を張る独立列を取り出す定理Bは、次章（<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）で確立する。

---

<a id="sec-72-1"></a>
## §72.1 トレースと直交射影

::: prereq
### 正定値エルミート内積と随伴作用素 | <!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->・<!--ref:theta-kernels-seesaw#thm-70-1|第{n}章 定理 {n}.1-->[第70章 定理 70.1](./ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref-->
第$1$変数反線形・第$2$変数線形の正定値エルミート内積、正規直交基底の存在、および随伴作用素の一意性と$(C_2 C_1)^* = C_1^* C_2^*$。
:::

ある部分空間$U \\subseteq V$の上で線形写像$C\\colon V \\to \\mathcal{H}$がどれだけの大きさを保っているかを測るとき、非零の定義域で単位ベクトル上の像の大きさの最大値をとる作用素ノルム（零空間上では$0$）は部分空間の和や群平均に関して線形にならず、二次モーメントとの相性が悪い。そこで$V$の正規直交基底にわたる像の二乗ノルムの和をとると、基底の選び方に依らないトレース$\\operatorname{tr}(C^* C)$になり（部分空間$U \\subseteq V$上に制限して測るときは直交射影$P_U$を用いて$\\operatorname{tr}\\bigl((C P_U)^* C P_U\\bigr)$をとる）、トレース写像$L \\mapsto \\operatorname{tr}(L)$が線形であるため群平均とそのまま交換でき、線形写像の空間そのものに正定値エルミート内積が入る。たとえば$\\mathbb{C}^5$の$2$次元部分空間$W_1 = \\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1\\}$への直交射影$P_{W_1}$にこれを当てはめると、$\\operatorname{tr}(P_{W_1}^* P_{W_1}) = 1 + 1 + 0 + 0 + 0 = 2$となって部分空間の次元そのものが読み取れる。

本書では<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](./ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->および<!--ref:theta-kernels-seesaw#def-70-1|第{n}章 定義 {n}.1-->[第70章 定義 70.1](./ch70-theta-kernels-and-seesaw-duality.md#def-70-1)<!--/ref-->と一貫して、すべての有限次元複素内積空間$E$の内積$\\langle \\cdot, \\cdot \\rangle_E$を第$1$変数について反線形、第$2$変数について線形にとる。このとき<!--ref:theta-kernels-seesaw#thm-70-1|第{n}章 定理 {n}.1-->[第70章 定理 70.1](./ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref-->と同様に、線形写像$C\\colon E_1 \\to E_2$の随伴$C^*\\colon E_2 \\to E_1$は$\\langle C^* y, x \\rangle_{E_1} = \\langle y, C x \\rangle_{E_2}$（$\\forall x \\in E_1,\\ \\forall y \\in E_2$）によって一意に定まる。

<a id="def-72-1"></a>
> **定義 72.1（トレース・ヒルベルト＝シュミット内積と直交射影）**
> 有限次元複素内積空間$E_1, E_2$（それぞれ正規直交基底$(v_1, \\dots, v_m)$および$(w_1, \\dots, w_n)$をもつ）に対して次を定める。
>
> 1. 線形自己準同型$L \\in \\operatorname{End}_{\\mathbb{C}}(E_1)$の**トレース**（trace）を
>
>    $$
>    \\operatorname{tr}(L) := \\sum_{a=1}^m \\langle v_a, L v_a \\rangle_{E_1}
>    $$
>
>    で定める。
> 2. $2$つの線形写像$C, C' \\in \\operatorname{Hom}_{\\mathbb{C}}(E_1, E_2)$に対し、**ヒルベルト＝シュミット内積**（Hilbert–Schmidt inner product）と**ヒルベルト＝シュミット・ノルム**（Hilbert–Schmidt norm）を
>
>    $$
>    \\begin{aligned}
>    \\langle C, C' \\rangle_{\\mathrm{HS}} &:= \\operatorname{tr}(C^* C'), \\\\
>    \\lVert C \\rVert_{\\mathrm{HS}} &:= \\sqrt{\\langle C, C \\rangle_{\\mathrm{HS}}} = \\sqrt{\\operatorname{tr}(C^* C)}
>    \\end{aligned}
>    $$
>
>    で定める（$E_1 = \\{0\\}$のときは和を$0$とする）。
> 3. 部分空間$U \\subseteq E_1$の正規直交基底$(e_1, \\dots, e_k)$に対し、$U$への**直交射影**（orthogonal projection）$P_U\\colon E_1 \\to E_1$を
>
>    $$
>    P_U x := \\sum_{a=1}^k \\langle e_a, x \\rangle_{E_1}\\,e_a \\qquad (x \\in E_1)
>    $$
>
>    で定める（$U = \\{0\\}$のときは$P_{\\{0\\}} := 0$とする）。

次の補題では、定義 72.1 に現れるトレースや直交射影が基底の取り替えに依らず定まること、および次節以降で使う巡回性・コーシー＝シュワルツの不等式・射影の収縮性を、有限次元内積空間の計算で証明する。

<a id="lem-72-1"></a>
> **補題 72.1（トレースの基底不変性・巡回性とヒルベルト＝シュミット・ノルムの性質）**
> 有限次元複素内積空間$E_1, E_2$について次が成り立つ。
>
> 1. **基底独立性と巡回性**：定義 72.1 (1)の$\\operatorname{tr}(L)$は$E_1$の正規直交基底の選び方に依らず定まり、$\\operatorname{End}_{\\mathbb{C}}(E_1)$上の$\\mathbb{C}$-線形汎関数かつ$\\operatorname{tr}(L^*) = \\overline{\\operatorname{tr}(L)}$を満たす。さらに任意の$C \\in \\operatorname{Hom}_{\\mathbb{C}}(E_1, E_2)$と$D \\in \\operatorname{Hom}_{\\mathbb{C}}(E_2, E_1)$に対して巡回性
>
>    $$
>    \\operatorname{tr}(D C) = \\operatorname{tr}(C D)
>    $$
>
>    が成り立つ。
> 2. **ヒルベルト＝シュミット内積の性質**：任意の正規直交基底$(v_1, \\dots, v_m)$に対し
>
>    $$
>    \\langle C, C' \\rangle_{\\mathrm{HS}} = \\sum_{a=1}^m \\langle C v_a, C' v_a \\rangle_{E_2}
>    $$
>
>    が成り立ち、$\\langle \\cdot, \\cdot \\rangle_{\\mathrm{HS}}$は$\\operatorname{Hom}_{\\mathbb{C}}(E_1, E_2)$上の第$1$変数反線形・第$2$変数線形の正定値エルミート内積を定める。とくにコーシー＝シュワルツの不等式
>
>    $$
>    \\lvert \\langle C, C' \\rangle_{\\mathrm{HS}} \\rvert \\le \\lVert C \\rVert_{\\mathrm{HS}}\\,\\lVert C' \\rVert_{\\mathrm{HS}}
>    $$
>
>    が成り立つ。さらに$\\lVert C^* \\rVert_{\\mathrm{HS}} = \\lVert C \\rVert_{\\mathrm{HS}}$であり、任意のユニタリ同型$U_1\\colon E'_1 \\to E_1$と$U_2\\colon E_2 \\to E'_2$に対して$\\lVert U_2 C \\rVert_{\\mathrm{HS}} = \\lVert C U_1 \\rVert_{\\mathrm{HS}} = \\lVert C \\rVert_{\\mathrm{HS}}$が成り立つ。
> 3. **直交射影の性質**：$U \\subseteq E_1$の直交補空間を$U^\\perp := \\{y \\in E_1 : \\langle u, y \\rangle_{E_1} = 0\\ (\\forall u \\in U)\\}$とおくと直交分解$E_1 = U \\oplus U^\\perp$が成り立ち、$P_U$は直交分解の$U$成分$x = u + u^\\perp \\mapsto u$に一致する（とくに基底に依らない）。また$P_U^2 = P_U = P_U^*$、$\\lVert P_U \\rVert_{\\mathrm{HS}}^2 = \\dim_{\\mathbb{C}} U$が成り立ち、任意の部分空間$U \\subseteq E_1$と$W \\subseteq E_2$および$C \\in \\operatorname{Hom}_{\\mathbb{C}}(E_1, E_2)$に対して
>
>    $$
>    \\begin{aligned}
>    \\lVert C P_U \\rVert_{\\mathrm{HS}} &\\le \\lVert C \\rVert_{\\mathrm{HS}}, \\\\
>    \\lVert P_W C \\rVert_{\\mathrm{HS}} &\\le \\lVert C \\rVert_{\\mathrm{HS}}
>    \\end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $E_1$の正規直交基底$(v_1, \\dots, v_m)$のもとで、任意の$x \\in E_1$は$x = \\sum_{a=1}^m \\langle v_a, x \\rangle_{E_1} v_a$と展開される。別の正規直交基底$(v'_1, \\dots, v'_m)$をとると、各$a$について$L v_a = \\sum_{b=1}^m \\langle v'_b, L v_a \\rangle_{E_1} v'_b$であり、随伴関係$\\langle v_a, v'_b \\rangle_{E_1} \\langle v'_b, L v_a \\rangle_{E_1} = \\langle L^* v'_b, v_a \\rangle_{E_1} \\langle v_a, v'_b \\rangle_{E_1}$と有限和の順序交換を用いれば

$$
\\begin{aligned}
\\sum_{a=1}^m \\langle v_a, L v_a \\rangle_{E_1}
&= \\sum_{a=1}^m \\sum_{b=1}^m \\langle v_a, v'_b \\rangle_{E_1} \\langle v'_b, L v_a \\rangle_{E_1} \\\\
&= \\sum_{b=1}^m \\sum_{a=1}^m \\langle L^* v'_b, v_a \\rangle_{E_1} \\langle v_a, v'_b \\rangle_{E_1} \\\\
&= \\sum_{b=1}^m \\langle L^* v'_b, v'_b \\rangle_{E_1} \\\\
&= \\sum_{b=1}^m \\langle v'_b, L v'_b \\rangle_{E_1}
\\end{aligned}
$$

となり、基底独立性が従う。$\\mathbb{C}$-線形性は各$a$の項$\\langle v_a, (\\alpha L_1 + \\beta L_2) v_a \\rangle_{E_1}$の第$2$変数線形性から従い、$\\langle v_a, L^* v_a \\rangle_{E_1} = \\langle L v_a, v_a \\rangle_{E_1} = \\overline{\\langle v_a, L v_a \\rangle_{E_1}}$を足せば$\\operatorname{tr}(L^*) = \\overline{\\operatorname{tr}(L)}$を得る。

巡回性については、$E_1, E_2$の正規直交基底$(v_1, \\dots, v_m)$と$(w_1, \\dots, w_n)$で$C v_a = \\sum_{b=1}^n \\langle w_b, C v_a \\rangle_{E_2} w_b$を代入すると

$$
\\begin{aligned}
\\operatorname{tr}(D C)
&= \\sum_{a=1}^m \\langle v_a, D(C v_a) \\rangle_{E_1} \\\\
&= \\sum_{a=1}^m \\sum_{b=1}^n \\langle w_b, C v_a \\rangle_{E_2} \\langle v_a, D w_b \\rangle_{E_1} \\\\
&= \\sum_{b=1}^n \\sum_{a=1}^m \\langle w_b, C v_a \\rangle_{E_2} \\langle D^* v_a, w_b \\rangle_{E_2} \\\\
&= \\sum_{b=1}^n \\left\\langle w_b,\\ C\\left(\\sum_{a=1}^m \\langle v_a, D w_b \\rangle_{E_1} v_a\\right)\\right\\rangle_{E_2} \\\\
&= \\sum_{b=1}^n \\langle w_b, C(D w_b) \\rangle_{E_2} \\\\
&= \\operatorname{tr}(C D)
\\end{aligned}
$$

となり、$\\operatorname{tr}(D C) = \\operatorname{tr}(C D)$が示される。

**(2)** 随伴の定義より$\\langle C, C' \\rangle_{\\mathrm{HS}}$は各基底ベクトルでの像の内積和になる：

$$
\\langle C, C' \\rangle_{\\mathrm{HS}}
= \\sum_{a=1}^m \\langle v_a, C^* C' v_a \\rangle_{E_1}
= \\sum_{a=1}^m \\langle C v_a, C' v_a \\rangle_{E_2}.
$$

これにより第$1$変数反線形性・第$2$変数線形性・エルミート対称性$\\overline{\\langle C, C' \\rangle_{\\mathrm{HS}}} = \\langle C', C \\rangle_{\\mathrm{HS}}$が従う。また$\\langle C, C \\rangle_{\\mathrm{HS}} = \\sum_{a=1}^m \\lVert C v_a \\rVert_{E_2}^2 \\ge 0$であり、$\\langle C, C \\rangle_{\\mathrm{HS}} = 0$ならすべての$a$で$C v_a = 0$ゆえ$C = 0$となる。

コーシー＝シュワルツの不等式は、$C' = 0$のとき両辺$0$で成り立つ。$C' \\ne 0$のときはベクトル$Z := C - \\frac{\\langle C', C \\rangle_{\\mathrm{HS}}}{\\lVert C' \\rVert_{\\mathrm{HS}}^2} C'$に対して内積を展開すると、

$$
0 \\le \\langle Z, Z \\rangle_{\\mathrm{HS}}
= \\lVert C \\rVert_{\\mathrm{HS}}^2 - \\frac{\\lvert\\langle C', C \\rangle_{\\mathrm{HS}}\\rvert^2}{\\lVert C' \\rVert_{\\mathrm{HS}}^2}
$$

となるため、移項して平方根をとれば従う。

さらに(1)の巡回性から$\\operatorname{tr}\\bigl((C^*)^* C^*\\bigr) = \\operatorname{tr}(C C^*) = \\operatorname{tr}(C^* C)$ゆえ$\\lVert C^* \\rVert_{\\mathrm{HS}} = \\lVert C \\rVert_{\\mathrm{HS}}$である。ユニタリ同型$U_1, U_2$に対しても$U_2^* U_2 = \\operatorname{id}_{E_2}$と$U_1 U_1^* = \\operatorname{id}_{E_1}$および巡回性から

$$
\\begin{aligned}
\\lVert U_2 C \\rVert_{\\mathrm{HS}}^2
&= \\operatorname{tr}(C^* U_2^* U_2 C) = \\operatorname{tr}(C^* C) = \\lVert C \\rVert_{\\mathrm{HS}}^2, \\\\
\\lVert C U_1 \\rVert_{\\mathrm{HS}}^2
&= \\operatorname{tr}(U_1^* C^* C U_1) = \\operatorname{tr}(C^* C U_1 U_1^*) = \\operatorname{tr}(C^* C) = \\lVert C \\rVert_{\\mathrm{HS}}^2
\\end{aligned}
$$

となる。

**(3)** $U = \\{0\\}$のときは$U^\\perp = E_1$と$P_{\\{0\\}} = 0$より直ちに成り立つ。$k = \\dim_{\\mathbb{C}} U \\ge 1$のとき、$U$の正規直交基底$(e_1, \\dots, e_k)$を固定すると、任意の$x \\in E_1$に対して$u := P_U x \\in U$、$u^\\perp := x - u$とおけば各$a$で$\\langle e_a, u^\\perp \\rangle_{E_1} = \\langle e_a, x \\rangle_{E_1} - \\langle e_a, x \\rangle_{E_1} = 0$ゆえ$u^\\perp \\in U^\\perp$となる。もし$x = u' + y'$（$u' \\in U,\\ y' \\in U^\\perp$）とも分解されれば$u - u' = y' - u^\\perp \\in U \\cap U^\\perp = \\{0\\}$より$u = u'$かつ$u^\\perp = y'$と一意に決まり、$P_U x = u$が基底に依らないことが分かる。さらに$U^\\perp$の正規直交基底$(e_{k+1}, \\dots, e_m)$を補えば$(e_1, \\dots, e_m)$は$E_1$の正規直交基底をなす。

任意の$x = u_1 + y_1,\\ x' = u_2 + y_2 \\in U \\oplus U^\\perp$に対して$P_U^2 x = P_U u_1 = u_1 = P_U x$であり、$\\langle P_U x, x' \\rangle_{E_1} = \\langle u_1, u_2 \\rangle_{E_1} = \\langle x, P_U x' \\rangle_{E_1}$より$P_U^* = P_U$である。基底$(e_1, \\dots, e_m)$で計算すると$P_U e_a$は$1 \\le a \\le k$で$e_a$、$k < a \\le m$で$0$ゆえ

$$
\\begin{aligned}
\\lVert P_U \\rVert_{\\mathrm{HS}}^2 &= \\sum_{a=1}^m \\lVert P_U e_a \\rVert_{E_1}^2 = \\sum_{a=1}^k 1 = k = \\dim_{\\mathbb{C}} U, \\\\
\\lVert C P_U \\rVert_{\\mathrm{HS}}^2 &= \\sum_{a=1}^k \\lVert C e_a \\rVert_{E_2}^2 \\le \\sum_{a=1}^m \\lVert C e_a \\rVert_{E_2}^2 = \\lVert C \\rVert_{\\mathrm{HS}}^2
\\end{aligned}
$$

を得る。さらに$W \\subseteq E_2$に対しても随伴不変性から$\\lVert P_W C \\rVert_{\\mathrm{HS}} = \\lVert (P_W C)^* \\rVert_{\\mathrm{HS}} = \\lVert C^* P_W \\rVert_{\\mathrm{HS}} \\le \\lVert C^* \\rVert_{\\mathrm{HS}} = \\lVert C \\rVert_{\\mathrm{HS}}$が成り立つ。$\\blacksquare$

冒頭で触れた有限次元の模型$V = \\mathbb{C}^2 \\to \\mathcal{H} = \\mathbb{C}^5$（次元$d_X := \\dim_{\\mathbb{C}} V = 2$、$d_T := \\dim_{\\mathbb{C}} \\mathcal{H} = 5$、$B v_0 = u_0,\\ B v_1 = u_1,\\ G = \\mathbb{Z}/5\\mathbb{Z},\\ \\rho(h) u_j = u_{j + h \\bmod 5}$）でこの補題の量を実際に手計算しておこう。随伴写像$B^*\\colon \\mathcal{H} \\to V$は$\\langle B^* u_j, v_a \\rangle_V = \\langle u_j, B v_a \\rangle_{\\mathcal{H}}$（$a \\in \\{0, 1\\},\\ 0 \\le j \\le 4$）から$B^* u_0 = v_0$、$B^* u_1 = v_1$、$B^* u_2 = B^* u_3 = B^* u_4 = 0$と求まる。

そこで$h \\in \\{0, 1, 2, 3, 4\\}$ごとに合成$B^* \\rho(h) B\\colon V \\to V$を基底$v_0, v_1$上で計算すると、$\\rho(h) B v_0 = u_h$、$\\rho(h) B v_1 = u_{1 + h \\bmod 5}$となるため次の表のようになる。

| $h \\in \\mathbb{Z}/5\\mathbb{Z}$ | $(B^* \\rho(h) B) v_0$ | $(B^* \\rho(h) B) v_1$ | $\\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2$ |
| :--- | :--- | :--- | :--- |
| $0$ | $v_0$ | $v_1$ | $1 + 1 = 2$ |
| $1$ | $v_1$ | $0$ | $1 + 0 = 1$ |
| $2$ | $0$ | $0$ | $0$ |
| $3$ | $0$ | $0$ | $0$ |
| $4$ | $0$ | $v_0$ | $0 + 1 = 1$ |

これより総和は$\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 = 2 + 1 + 0 + 0 + 1 = 4$、群平均は$\\frac{4}{5}$であり、$d_X^2 / d_T = 2^2 / 5 = \\frac{4}{5}$に一致する。なお$h = 2, 3$では$\\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 = 0$であり、冒頭で$W_1 = \\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1\\}$に重ねて$5$次元を張り切った平行移動$h = 2, 3$が、元の像と直交して重なりゼロになっている様子が数値で見て取れる。

これに対し、群作用が自明表現$\\rho(h) = \\operatorname{id}_{\\mathcal{H}}$であってすべての像が$W_1$に集中する場合を同じ表で比べると、すべての$h \\in \\mathbb{Z}/5\\mathbb{Z}$に対して$B^* \\rho(h) B = B^* B = \\operatorname{id}_V$ゆえ$\\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 = 2$となり、群平均は$2 > \\frac{4}{5}$へ跳ね上がる。群平均$\\frac{1}{\\#G}\\sum_{h \\in G}\\lVert B^* \\rho(h) B\\rVert_{\\mathrm{HS}}^2$は、平行移動の像同士の重なりが平均してどれだけ抑えられているかを測る尺度にほかならない。

---

<a id="sec-72-2"></a>
## §72.2 良い型への射影と一次評価

::: prereq
### 有限体の乗法群の巡回性とフロベニウス軌道 | <!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->・<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref-->
有限体の乗法群$\\mathbb{F}_q^\\times$の巡回性と位数$q - 1$の元の存在、および既約多項式とフロベニウス軌道の対応。

### 許容データの尺度と分解素数 | <!--ref:admissible-data-scales#def-69-1|第{n}章 定義 {n}.1-->[第69章 定義 69.1](./ch69-admissible-data-and-scale-parameters.md#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#lem-69-1|補題 {n}.1-->[補題 69.1](./ch69-admissible-data-and-scale-parameters.md#lem-69-1)<!--/ref-->・<!--ref:admissible-data-scales#thm-69-1|定理 {n}.1-->[定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->
十分大きな自然数$x$に対する許容データの存在と、尺度$q_2, b$および分解素数対$p_0, p_1$の条件。

### 出発形式空間と保型シーソー | <!--ref:seesaw-theta-chains#sec-71-1|第{n}章 §{n}.1-->[第71章 §71.1](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-1)<!--/ref-->・<!--ref:seesaw-theta-chains#lem-71-1|補題 {n}.1-->[補題 71.1](./ch71-theta-lifts-and-seesaw-duality.md#lem-71-1)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-71-1|定理 {n}.1-->[定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-71-2|定理 {n}.2-->[定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->
出発形式空間$\\mathcal{A}_0(X_0)$、分岐出発形式空間$\\mathcal{A}_0^{\\mathrm{ram}}(X_0)$、主レベル離散系列空間$\\mathcal{P}(Y_0)$、ポアンカレ写像$\\Pi$、および$S$上のシーソー恒等式。

### ヒルベルト＝シュミット・ノルムと直交射影 | <!--ref:second-moment-preimage#def-72-1|§{n}.1 定義 {n}.1-->[§72.1 定義 72.1](#def-72-1)<!--/ref-->・<!--ref:second-moment-preimage#lem-72-1|補題 {n}.1-->[補題 72.1](#lem-72-1)<!--/ref-->
ヒルベルト＝シュミット・ノルム、直交射影の性質、およびユニタリ同型による不変性。
:::

前の有限模型の計算では、$B$が$V = \\mathbb{C}^2$から$\\mathcal{H} = \\mathbb{C}^5$への等長埋め込みであったため各部分空間上で大きさの損失がなかった。実際の保型形式の舞台でも同じ議論を進めるには、まず下段$Y_0$の主レベル離散系列空間から中心直交射影$e_0$によって良い型の目標空間$\\mathcal{H}_0$を切り出し、尺度付きポアンカレ写像$B$が任意の部分空間$U \\subseteq V$上でどれだけの大きさを保つかを一次評価として押さえる必要がある。

<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->および<!--ref:seesaw-theta-chains#sec-71-1|第{n}章 §{n}.1-->[第71章 §71.1](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-1)<!--/ref-->で定めた十分大きな自然数$x$における許容データ$D$（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data\`）を固定する。これに伴い、合成数$q_2 := (q_0 d)^{s + 6}$に対して$p_0 \\equiv p_1 \\equiv 1 \\pmod{q_2^2}$を満たす分解素数$p_0, p_1$、その積の分解$M = p_0 p_1 = \\alpha\\overline{\\alpha}$を与える虚$2$次体整数環$\\mathcal{O}_K$の元$\\alpha$を$\\mathcal{O}_E$へ写したうえで定まる共役元$\\pi_M = \\overline{\\alpha}$（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`HasFields.piMBar_eq\`は共役側の\`D.piMBar\`を$\\alpha$に一致させる）、および誤差を制御する正整数$b$（以下$b^2 \\ge 72$の領域で用いる）が定まる。

各$i \\in \\{0, 1\\}$について、$p_i$は総実体$F$（次数$f$）でも虚$2$次拡大体$E = F K$（次数$2f$）でも完全分解するため、$E$における$p_i$上の素点は全部で$2f$個あり、$E/F$の複素共役により$f$組の共役対をなす。ここで$p_0 \\ne p_1$と$M = p_0 p_1 = \\overline{\\pi_M}\\pi_M$から、$\\pi_M$で割り切れる素イデアルだけをとることで各共役対からちょうど片方の素点$w$が選ばれ、各$p_i$ごとに$f = \\#\\Phi$個（計$2f$個）の素点$w$が得られて剰余体$\\mathbb{F}_w$は位数$p_i$そのものの有限体となる（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data.q_eq_levelPrime\`）。この$2f$個の素点$w$にわたる直積有限群を

$$
G := \\prod_{w} \\mathrm{GL}_r(\\mathbb{F}_w)
$$

とおく（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`chosenGL\`）。

出発側の空間の取り方を確認しよう。<!--ref:seesaw-theta-chains#lem-71-1|第{n}章 補題 {n}.1-->[第71章 補題 71.1](./ch71-theta-lifts-and-seesaw-duality.md#lem-71-1)<!--/ref-->で定まる分岐出発形式の空間$S := \\mathcal{A}_0^{\\mathrm{ram}}(X_0)$（\`ramifiedSourceForms\`）の上では、<!--ref:seesaw-theta-chains#thm-71-1|定理 {n}.1-->[定理 71.1](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-1)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-71-2|定理 {n}.2-->[定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->によりテータリフト鎖のシーソー恒等式が成り立つ。一方、全出発形式空間$V := \\mathcal{A}_0(X_0)$（\`SourceForm\`、次元$d_X := \\dim_{\\mathbb{C}} V > 0$）には二重剰余類とベッセル座標の直積構造が備わっており、一次評価と二次モーメント上界の解析評価を直接適用できる。そこでまず$V$全体の上で平行移動像の広がりを示し、次章の<!--ref:theta-lifts#sec-73-2|第{n}章 §{n}.2-->[第73章 §73.2](./ch73-chained-theta-lifts-and-second-moment.md#sec-73-2)<!--/ref-->で$S$へ制限を戻す。

一方、下段$Y_0$は不定値エルミート空間であるため、主レベル離散系列空間$\\mathcal{H} := \\mathcal{P}(Y_0)$（\`principalForms\`）の正定値エルミート内積は<!--ch:mass-inner-product-theta-->[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->の質量重み付き有限和ではなく、<!--ref:seesaw-theta-chains#sec-71-2|第{n}章 §{n}.2-->[第71章 §71.2](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-2)<!--/ref-->で導入した商空間上の積分（第$1$変数反線形・第$2$変数線形）で定まる。群$G$はこの内積に関してユニタリ表現$\\rho\\colon G \\to \\mathrm{U}(\\mathcal{H})$として作用する。

空間$\\mathcal{H}$全体には、群$G$の作用のもとで振る舞いの異なる成分が混在している。そこで$G$の作用でそれ以上混ざり合わない最小の成分（既約表現の型）ごとに分けたうち、のちに比較する相手が組めて解析的な評価も利く成分だけを選び出したものが、以下で扱う**良い型**である。

群の作用素の一次結合によって特定の変換成分だけを残し、しかも群の作用と交換させる仕組みを、<!--ref:seesaw-theta-chains#sec-71-1|第{n}章 §{n}.1-->[第71章 §71.1](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-1)<!--/ref-->で試した座標$(v_0, v_1) \\in \\mathbb{C}^2$上の位数$2$の作用$Z(v_0, v_1) = (v_0, -v_1)$（本章の基底記号とは別に$\\mathbb{C}^2$の成分を表す）で一度確かめておこう。恒等写像を$I := \\operatorname{id}_{\\mathbb{C}^2}$とおけば$Z^2 = I$であり、$\\frac{I - Z}{2}$を作用させると

$$
\\frac{I - Z}{2}(v_0, v_1) = \\frac{(v_0, v_1) - (v_0, -v_1)}{2} = (0, v_1)
$$

となって$Z$で符号の変わる第$2$成分だけが残る（再度作用させても変わらない射影である）。さらに$Z^2 = I$より

$$
\\begin{aligned}
Z\\,\\frac{I - Z}{2}
&= \\frac{Z - Z^2}{2} \\\\
&= \\frac{Z - I}{2} \\\\
&= \\frac{I - Z}{2}\\,Z
\\end{aligned}
$$

が成り立ち、$\\frac{I - Z}{2}$は$Z$と交換する。一般に有限群$G$の元の形式的な複素係数線形結合$\\sum_{g \\in G} c_g g$（$c_g \\in \\mathbb{C}$）の全体に、群の積を線形に広げて積を定めた環を**群環**（group ring）$\\mathbb{C}[G]$という。群環の中で二乗しても変わらず（冪等元）、かつすべての群元と積に関して可換（中心元）である元は、表現$\\rho$を通じて$\\mathcal{H}$上に作用させるとすべての$\\rho(h)$（$h \\in G$）と交換する射影を与える（$\\operatorname{End}_{\\mathbb{C}}(\\mathcal{H})$のすべての線形変換との可換性までは仮定せず、本章の議論では各$\\rho(h)$との可換性で十分である）。

もっとも、上の位数$2$の計算は仕組みの確認であり、非可換群$G = \\prod_w \\mathrm{GL}_r(\\mathbb{F}_w)$における既約表現のラベル条件・既約指標や射影の存在をこの例で証明するわけではない。実際の[\`[Ser26]\`](../references/bibliography.md#bib-ser26)では、\`New.IsLabel\`、\`New.goodTuples\`、\`New.Data.goodTupleFamilies\`により、グリーンの指標対応のもとで多項式ラベルで表される$\\mathrm{GL}_r(\\mathbb{F}_w)$の既約表現の対象部分族を整理し、各$i \\in \\{0, 1\\}$で次の$2$条件をともに満たすラベル組だけを良い型として定める：

- 選んだ$p_i$上の$f$個の素点$w$のすべてにおいて、ラベルは$\\mathbb{F}_w$上の$r$次モニック無平方多項式であり、定数項が非零で、かつ$\\mathbb{F}_w$における根の乗法位数が$q_2$を割らない（$1$の$q_2$乗根を根にもたない）。
- 選んだ$p_i$上の$f$個の素点$w$の少なくとも$1$つにおいて、ラベルは$\\mathbb{F}_w$上の$r$次原始多項式である。すなわち$\\mathbb{F}_w$上既約であり、その根が位数$p_i^r$の$r$次拡大体の巡回乗法群（<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->・<!--ref:frobenius-orbits#thm-34-1|第{n}章 定理 {n}.1-->[第34章 定理 34.1](./ch34-frobenius-orbits.md#thm-34-1)<!--/ref-->）において最大の乗法位数$p_i^r - 1$をもつ。

この良い型の組に対応する互いに直交する中心冪等元の和<!--mn:mn-72-1-->を作用させることで、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data.e₀\`と\`New.Data.isCentralProj_e₀\`が定める直交射影作用素$e_0\\colon \\mathcal{H} \\to \\mathcal{H}$を文献の構成として受け取る。

::: margin mn-72-1 | 中心冪等元による直交射影 | 互いに直交する中心冪等元の和
有限群$G$の既約指標$\\chi$に対し、群環$\\mathbb{C}[G]$の元$\\frac{\\chi(1)}{\\#G}\\sum_{g \\in G}\\chi(g^{-1})g$は指標の直交関係から中心冪等元となり、異なる既約指標同士の積は$0$になります。[\`[Ser26]\`](../references/bibliography.md#bib-ser26)では各良い型に対応する積冪等元\`tupleIdem\`を足し合わせた作用として$e_0$を構成し、エルミート射影性と群作用との可換性が保証されます。
:::

良い型を選んで目標空間$\\mathcal{H}_0 := e_0(\\mathcal{H})$を切り出す利点は$2$つある。第$1$に、次項の一次評価（式\`(72.1)\`）で確かめる通り、$e_0$で射影した後でも各部分空間$U \\subseteq V$上で像のノルム二乗和の下界があり、とくに核$\\ker(e_0 B)$の次元が$5 b^{-4} d_X$以下に抑えられることである。第$2$に、後の<!--ref:chain-determinant-hecke-ratios#sec-77-2|第{n}章 §{n}.2-->[第77章 §77.2](./ch77-comparison-lifts-and-hecke-ratios.md#sec-77-2)<!--/ref-->において、各段の比較テータリフトを共通の次元$d_T$をもつ空間へ渡して揃えるためにもこの良い型の部分空間が用いられる。

次に、類とベッセル座標の標準エルミート空間$V_{\\mathrm{coord}}$と$V$の間の線形同型$\\Phi_{\\mathrm{coord}}\\colon V \\xrightarrow{\\sim} V_{\\mathrm{coord}}$（[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`New.Data.sourceFormCoords\`）を用いて$V_{\\mathrm{coord}}$の標準内積を$V$へ引き戻し、これと良い型の目標空間（\`targetForms\`）、尺度付きポアンカレ写像（\`New.Data.scaledPoincare\`）、および平行移動ポアンカレ写像（\`goodPoincare\`）を定める（写像$B$と定理Bは区別する）。

<a id="def-72-2"></a>
> **定義 72.2（良い型の目標空間・尺度付きポアンカレ写像$B$と平行移動写像$F_h$）**
> 十分大きな自然数$x$における許容データ$D$に対し、$V := \\mathcal{A}_0(X_0)$（次元$d_X := \\dim_{\\mathbb{C}} V > 0$）、$\\mathcal{H} := \\mathcal{P}(Y_0)$、群$G = \\prod_w \\mathrm{GL}_r(\\mathbb{F}_w)$とそのユニタリ表現$\\rho\\colon G \\to \\mathrm{U}(\\mathcal{H})$をとる。
>
> 1. **中心直交射影と目標空間**：上記の直交射影$e_0\\colon \\mathcal{H} \\to \\mathcal{H}$は$e_0^2 = e_0 = e_0^*$かつすべての$h \\in G$で$e_0 \\rho(h) = \\rho(h) e_0$を満たし、その像と次元を
>
>    $$
>    \\begin{aligned}
>    \\mathcal{H}_0 &:= e_0(\\mathcal{H}) \\subseteq \\mathcal{H}, \\\\
>    d_T &:= \\dim_{\\mathbb{C}} \\mathcal{H}_0
>    \\end{aligned}
>    $$
>
>    とおいて$\\mathcal{H}_0$を良い型の**目標形式空間**という。
> 2. **尺度付きポアンカレ写像$B$**：<!--ref:seesaw-theta-chains#sec-71-2|第{n}章 §{n}.2-->[第71章 §71.2](./ch71-theta-lifts-and-seesaw-duality.md#sec-71-2)<!--/ref-->で定めた選んだ組$(t_0, g)$に付随するポアンカレ写像を$\\Pi\\colon V \\to \\mathcal{H}$とし、線形同型$\\Phi_{\\mathrm{coord}}\\colon V \\xrightarrow{\\sim} V_{\\mathrm{coord}}$によって$V$に$V_{\\mathrm{coord}}$の標準エルミート内積を引き戻す。主レベルの体積因子$\\operatorname{vol}(J) > 0$およびユニポテント部分の余体積$\\nu > 0$を用いて、**尺度付きポアンカレ写像**を
>
>    $$
>    B := (\\operatorname{vol}(J)\\,\\nu)^{-1/2}\\,(\\Pi \\circ \\Phi_{\\mathrm{coord}}^{-1}) \\colon V_{\\mathrm{coord}} \\to \\mathcal{H}
>    $$
>
>    で定める（引き戻し内積のもとで$\\Phi_{\\mathrm{coord}}$により$V$と$V_{\\mathrm{coord}}$を同一視するとき、$B\\colon V \\to \\mathcal{H}$とも書く）。ここで導入する正数$\\operatorname{vol}(J), \\nu > 0$（および次項の$\\#G > 0$）は、[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の一次評価・二次モーメント上界の定数と正規化を合わせるためのものであり、後の次元評価自体は非零定数倍に依らない。
> 3. **平行移動ポアンカレ写像$F_h$**：各群元$h \\in G$に対し、平行移動と良い型への射影を施した写像を
>
>    $$
>    F_h := (\\#G)\\,e_0 \\rho(h) \\Pi \\colon V \\to \\mathcal{H}_0
>    $$
>
>    で定める。

<!--ref:lattice-theta-poincare#thm-61-3|第{n}章 定理 {n}.3-->[第61章 定理 61.3](./ch61-lattice-theta-and-poincare-series.md#thm-61-3)<!--/ref-->では、$\\mathrm{SL}_2(\\mathbb{Z})$上のポアンカレ級数を基本領域から縦帯へ開展することでフーリエ係数を抽出した。ここでも同様にポアンカレ写像$\\Pi$の開展と局所ベッセル関数の解析を用いることで、良い型の目標空間の正次元性と任意の部分空間$U \\subseteq V$に対する一次評価が得られる。

この保型形式固有の解析的評価は本書では証明を省き、サーナウらの短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)において、目標空間が正次元$d_T > 0$をもつことを保証する\`Reduction/ShortAndEnough\`の\`targetDim_pos\`と、任意の部分空間$U \\subseteq V$に対する一次評価を与える\`Spanning/SecondMoment/SpanningTheorem\`の宣言\`New.Data.isNearIsometry_e₀_comp_scaledPoincare\`を文献の結果として用いる。これらは許容データ$D$（\`New.Data\`）のもとで成立し、後の<!--ref:second-moment-preimage#thm-72-3|§{n}.4 定理 {n}.3-->[§72.4 定理 72.3](#thm-72-3)<!--/ref-->以降の有限次元線形代数による導出とは明確に区別する。

<a id="thm-72-1"></a>
> **定理 72.1（尺度付きポアンカレ写像の部分空間一次評価）**
> 十分大きな自然数$x$における許容データ$D$のもとで、良い型の目標空間は正次元$d_T = \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$をもつ。さらに任意の部分空間$U \\subseteq V$とその直交射影$P_U\\colon V \\to V$に対して
>
> $$
> \\lVert e_0 B P_U \\rVert_{\\mathrm{HS}}^2 \\ge \\dim_{\\mathbb{C}} U - 5 b^{-4}\\,d_X
> \\tag{72.1}
> $$
>
> が成り立つ。

式\`(72.1)\`は下界のみを与える評価であり、すべての単位ベクトル$v \\in V$に対して$\\lVert e_0 B v \\rVert_{\\mathcal{H}}^2 \\approx 1$が成り立つという点ごとの評価ではない。実際、$1$次元部分空間$U = \\mathbb{C} v$に対しては、$d_X$が$b^4$より大きければ右辺$1 - 5 b^{-4} d_X$が負になるため、$e_0 B v = 0$となる非零ベクトル$v$があっても式\`(72.1)\`と矛盾しない。

その代わり、式\`(72.1)\`は**すべての部分空間$U \\subseteq V$に対して一様な誤差項$5 b^{-4} d_X$だけで下界を与える**。たとえば核$U := \\ker(e_0 B)$に適用すると左辺は$0$になるから、

$$
0 \\ge \\dim_{\\mathbb{C}} \\ker(e_0 B) - 5 b^{-4}\\,d_X
$$

より$\\dim_{\\mathbb{C}} \\ker(e_0 B) \\le 5 b^{-4} d_X$が従う（逆に$U = V$全体の式\`(72.1)\`だけを仮定しても核が$V$のほとんどを占める反例が作れることは<!--ex:theta-lifts#exr-73-1|第{n}章 問題 {n}.1-->[第73章 問題 73.1](../exercises/ex73.md#exr-73-1)<!--/ex-->で確かめる）。

同様に、$\\dim_{\\mathbb{C}} U \\ge d_X / 2$を満たす部分空間$U \\subseteq V$では$d_X \\le 2\\dim_{\\mathbb{C}} U$ゆえ、式\`(72.1)\`から

$$
\\lVert e_0 B P_U \\rVert_{\\mathrm{HS}}^2
\\ge \\dim_{\\mathbb{C}} U - 10 b^{-4}\\dim_{\\mathbb{C}} U
= (1 - 10 b^{-4})\\dim_{\\mathbb{C}} U
$$

が従う（次節以降で用いる二次モーメント上界の誤差記号$\\varepsilon \\ge 0$は<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->の級数評価で用いる$x^\\varepsilon$とは別の本章局所の記号であり、一般の$\\varepsilon \\ge 0$に対する設定と許容データにおける$\\varepsilon = (8 b^2)^{-1}$の応用とを区別する）。次節以降ではこの一次評価を二次モーメント上界（誤差$\\varepsilon$）と結合し、残り割合$\\delta = 1 - \\frac{\\dim_{\\mathbb{C}} W}{d_T} > 3\\varepsilon$を満たす部分空間$W \\subseteq \\mathcal{H}_0$から外へ出る成分をもつ平行移動$h \\in G$を取り出す。

---

<a id="sec-72-3"></a>
## §72.3 二次モーメント上界と質量の消去

::: prereq
### 総定値ユニタリ群の二重剰余類と重み | <!--ref:mass-inner-product-theta#thm-65-1|第{n}章 定理 {n}.1-->[第65章 定理 65.1](./ch65-mass-inner-product-and-genus-theta.md#thm-65-1)<!--/ref-->
安定化群位数の逆数を重みとする有限類和と、属の質量の定義の考え方。

### ヒルベルト＝シュミット・ノルム | <!--ref:second-moment-preimage#def-72-1|§{n}.1 定義 {n}.1-->[§72.1 定義 72.1](#def-72-1)<!--/ref-->
トレースとヒルベルト＝シュミット・ノルムの定義。

### 尺度付きポアンカレ写像と一次評価 | <!--ref:second-moment-preimage#def-72-2|§{n}.2 定義 {n}.2-->[§72.2 定義 72.2](#def-72-2)<!--/ref-->・<!--ref:second-moment-preimage#thm-72-1|定理 {n}.1-->[定理 72.1](#thm-72-1)<!--/ref-->
尺度付きポアンカレ写像$B$、$d_T > 0$、および一次評価\`(72.1)\`。
:::

<!--ref:second-moment-preimage#thm-72-1|§{n}.2 定理 {n}.1-->[§72.2 定理 72.1](#thm-72-1)<!--/ref-->だけでは、平行移動した写像$e_0 \\rho(h) B$の像が$h \\in G$を変えても同じ部分空間の中ばかりに向いてしまう可能性を排除できない。実際、$d_X < d_T$、$e_0 = \\operatorname{id}_{\\mathcal{H}}$とし、$B\\colon V \\to \\mathcal{H}$を等長埋め込み、$G$の作用を自明表現$\\rho(h) = \\operatorname{id}_{\\mathcal{H}}$にとれば、一次評価\`(72.1)\`は誤差$0$で成り立つものの、すべての平行移動像の和は$B(V)$（次元$d_X < d_T$）のまま広がらない（<!--ex:second-moment-preimage#exr-72-2|問題 {n}.2-->[問題 72.2](../exercises/ex72.md#exr-72-2)<!--/ex-->）。

そこで、異なる平行移動の像が平均してどれだけ重なっているかを測る**二次モーメント**$\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2$を上から抑える。本書では、ポアンカレ級数の開展・局所ベッセル関数・ポアソン和公式および総定値側への重複度比較から得られるこの上界と目標次元上界について、サーナウらの短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（\`Spanning/SecondMoment/SpanningTheorem\`の宣言\`sum_hilbertSchmidtNorm_scaledPoincare_sq_le\`と\`targetDim_le_card_mul_besselDegree_mul_mass\`）を文献の結果として用いる。

この$2$式には次の著しい構造がある。第$1$に、二次モーメント和の被加項$\\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2$には中心射影$e_0$が入らないため、群環の射影を計算に巻き込まずに評価できる。第$2$に、両式に現れる無限素点での形式次数の積$\\operatorname{deg} > 0$と、<!--ref:mass-inner-product-theta#thm-65-1|第{n}章 定理 {n}.1-->[第65章 定理 65.1](./ch65-mass-inner-product-and-genus-theta.md#thm-65-1)<!--/ref-->と同じ考え方で安定化群位数の逆数和として定まる標準エルミート格子の属の質量$\\operatorname{mass}(E, r) > 0$は、文献入力である定理 72.2 (1)の$2$式を辺々掛け合わせる本書の初等計算だけで、質量の具体値を知らなくても完全に消去できる。

<a id="thm-72-2"></a>
> **定理 72.2（二次モーメント上界・目標次元上界と質量因子の消去）**
> 十分大きな自然数$x$における許容データ$D$のもとで、定義 72.2 の$B$、$G$、$d_X$、$d_T > 0$および無限素点での形式次数の積$\\operatorname{deg} > 0$、標準格子の属の質量$\\operatorname{mass}(E, r) > 0$について次が成り立つ。
>
> 1. **保型二次モーメント上界と目標次元上界**：
>
>    $$
>    \\begin{aligned}
>    \\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2
>    &\\le \\frac{(1 + 9 b^{-4})\\,d_X^2}{\\operatorname{deg} \\cdot \\operatorname{mass}(E, r)}, \\\\
>    0 < d_T &\\le (\\#G)\\,\\operatorname{deg} \\cdot \\operatorname{mass}(E, r)
>    \\end{aligned}
>    $$
>
>    が成り立つ。
> 2. **質量因子の消去と誤差$\\varepsilon$の整理**：上$2$式から正の因子$\\operatorname{deg} \\cdot \\operatorname{mass}(E, r)$を消去すると、群平均による正規化二次モーメント評価
>
>    $$
>    d_T \\cdot \\frac{1}{\\#G}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 \\le (1 + 9 b^{-4})\\,d_X^2
>    \\tag{72.2}
>    $$
>
>    が得られる。ここでも$\\varepsilon$は<!--ch:admissible-data-scales-->[第69章](./ch69-admissible-data-and-scale-parameters.md)<!--/ch-->の$x^\\varepsilon$とは別の本章局所の誤差記号であり、一般の$\\varepsilon \\ge 0$に対する評価に対し、とくに応用上$b^2 \\ge 72$のもとで$\\varepsilon := (8 b^2)^{-1}$とおくと$0 < \\varepsilon \\le \\frac{1}{576} < \\frac{1}{16}$かつ$5 b^{-4} \\le 9 b^{-4} \\le \\varepsilon$が成り立ち、式\`(72.1)\`と式\`(72.2)\`からそれぞれ
>
>    $$
>    \\begin{aligned}
>    \\lVert e_0 B P_U \\rVert_{\\mathrm{HS}}^2 &\\ge \\dim_{\\mathbb{C}} U - \\varepsilon\\,d_X \\qquad (\\forall U \\subseteq V), \\\\
>    d_T \\cdot \\frac{1}{\\#G}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 &\\le (1 + \\varepsilon)\\,d_X^2
>    \\end{aligned}
>    $$
>
>    が同時に成り立つ。

**証明.** **(1)**は[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の上記$2$定理による。**(2)**を示すため、非負実数$M_{\\mathrm{avg}} := \\frac{1}{\\#G}\\sum_{h \\in G}\\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 \\ge 0$とおく。(1)の第$1$式の両辺を$\\#G \\ge 1$で割り、正の数$\\operatorname{deg} \\cdot \\operatorname{mass}(E, r) > 0$を用いて第$2$式$0 < d_T \\le (\\#G)\\,\\operatorname{deg} \\cdot \\operatorname{mass}(E, r)$と辺々掛け合わせると、

$$
\\begin{aligned}
d_T M_{\\mathrm{avg}}
&\\le \\bigl((\\#G)\\,\\operatorname{deg} \\cdot \\operatorname{mass}(E, r)\\bigr)\\,\\frac{(1 + 9 b^{-4})\\,d_X^2}{(\\#G)\\,\\operatorname{deg} \\cdot \\operatorname{mass}(E, r)} \\\\
&= (1 + 9 b^{-4})\\,d_X^2
\\end{aligned}
$$

となり式\`(72.2)\`が得られる。

続いて$b^2 \\ge 72$のとき$\\varepsilon = \\frac{1}{8 b^2}$とおくと、$8 b^2 \\ge 576 > 16$ゆえ$0 < \\varepsilon \\le \\frac{1}{576} < \\frac{1}{16}$である。さらに$b^2 \\ge 72$より

$$
9 b^{-4} = \\frac{9}{b^4} = \\frac{72}{b^2} \\cdot \\frac{1}{8 b^2} \\le 1 \\cdot \\varepsilon = \\varepsilon
$$

であり、$5 b^{-4} \\le 9 b^{-4} \\le \\varepsilon$が成り立つ。これを式\`(72.1)\`と式\`(72.2)\`の誤差項へ代入すれば所望の$2$式を得る。$\\blacksquare$

---

<a id="sec-72-4"></a>
## §72.4 平均作用素と逆像の次元評価

::: prereq
### エルミート内積と随伴の合成則 | <!--ref:theta-kernels-seesaw#def-70-1|第{n}章 定義 {n}.1-->[第70章 定義 70.1](./ch70-theta-kernels-and-seesaw-duality.md#def-70-1)<!--/ref-->・<!--ref:theta-kernels-seesaw#thm-70-1|定理 {n}.1-->[定理 70.1](./ch70-theta-kernels-and-seesaw-duality.md#thm-70-1)<!--/ref-->
第$1$変数反線形・第$2$変数線形の有限次元内積と、合成に対する随伴$(C_2 C_1)^* = C_1^* C_2^*$の法則。

### トレース巡回性・コーシー＝シュワルツと直交射影 | <!--ref:second-moment-preimage#def-72-1|§{n}.1 定義 {n}.1-->[§72.1 定義 72.1](#def-72-1)<!--/ref-->・<!--ref:second-moment-preimage#lem-72-1|補題 {n}.1-->[補題 72.1](#lem-72-1)<!--/ref-->
トレースの基底不変性・巡回性$\\operatorname{tr}(DC) = \\operatorname{tr}(CD)$、コーシー＝シュワルツの不等式、ユニタリ不変性、直交射影の収縮性。

### 誤差$\\varepsilon$による一次評価と正規化二次モーメント評価 | <!--ref:second-moment-preimage#def-72-2|§{n}.2 定義 {n}.2-->[§72.2 定義 72.2](#def-72-2)<!--/ref-->・<!--ref:second-moment-preimage#thm-72-2|§{n}.3 定理 {n}.2-->[§72.3 定理 72.2](#thm-72-2)<!--/ref-->
中心直交射影$e_0$、尺度付きポアンカレ写像$B$、および誤差$\\varepsilon = (8 b^2)^{-1}$での一次評価・二次モーメント評価。
:::

定理 72.2 (2)の$2$つの不等式を手に入れたことで、この逆像評価と次章（<!--ref:theta-lifts#sec-73-1|第{n}章 §{n}.1-->[第73章 §73.1](./ch73-chained-theta-lifts-and-second-moment.md#sec-73-1)<!--/ref-->）の貪欲法の間に限り、保型形式の個別構造を用いずに有限次元複素内積空間と有限群のユニタリ表現の線形代数だけで議論を進められる（後の<!--ref:theta-lifts#sec-73-2|第{n}章 §{n}.2-->[第73章 §73.2](./ch73-chained-theta-lifts-and-second-moment.md#sec-73-2)<!--/ref-->の分岐部分空間への制限では再び文献の余次元評価を用いる）。以下の定理は[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`Spanning/SecondMoment/FewTranslates\`における\`New.isSpread_of_second_moment\`に対応する。

証明は$3$つの段階で進む。まず有限群$G$にわたる平均作用素$A \\in \\operatorname{End}_{\\mathbb{C}}(\\mathcal{H})$を定義し、トレースの巡回性と相対変数$g = h^{-1} h'$の変換によって$\\lVert A \\rVert_{\\mathrm{HS}}^2$を二次モーメント平均$\\frac{1}{\\#G}\\sum_{g \\in G}\\lVert B^* \\rho(g) B \\rVert_{\\mathrm{HS}}^2$に一致させる。次に任意の$W \\subseteq \\mathcal{H}_0$について、射影写像$P_W \\rho(h) B$のヒルベルト＝シュミット・ノルム二乗の群平均を内積$\\langle P_W, A \\rangle_{\\mathrm{HS}}$に書き換え、補題 72.1 (2)のコーシー＝シュワルツの不等式と相加・相乗平均の不等式で上から抑えて平均以下の平行移動$h \\in G$を$1$つ選ぶ。最後にその$h$の逆像部分空間$U = (e_0 \\rho(h) B)^{-1}(W)$の上で中心可換性$e_0 \\rho(h) = \\rho(h) e_0$と射影関係$P_W e_0 = P_W$を使い、下からの一次評価と突き合わせる。

<a id="thm-72-3"></a>
> **定理 72.3（二次モーメントからの逆像次元評価）**
> 有限次元複素内積空間$V$（$d_X := \\dim_{\\mathbb{C}} V > 0$）、$\\mathcal{H}$、有限群$G$のユニタリ表現$\\rho\\colon G \\to \\mathrm{U}(\\mathcal{H})$、すべての$h \\in G$に対して$\\rho(h)$と可換な直交射影$e_0\\colon \\mathcal{H} \\to \\mathcal{H}$（$\\mathcal{H}_0 := e_0(\\mathcal{H})$、$d_T := \\dim_{\\mathbb{C}} \\mathcal{H}_0 > 0$）、線形写像$B\\colon V \\to \\mathcal{H}$、および実数$\\varepsilon \\ge 0$が次の$2$条件を満たすとする：
> - 任意の部分空間$U \\subseteq V$に対して$\\lVert e_0 B P_U \\rVert_{\\mathrm{HS}}^2 \\ge \\dim_{\\mathbb{C}} U - \\varepsilon\\,d_X$、
> - $d_T \\cdot \\frac{1}{\\#G}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 \\le (1 + \\varepsilon)\\,d_X^2$。
>
> このとき次が成り立つ。
>
> 1. **逆像部分空間の次元上界**：任意の部分空間$W \\subseteq \\mathcal{H}_0$に対して$\\alpha := \\frac{\\dim_{\\mathbb{C}} W}{d_T} \\in [0, 1]$とおくと、ある$h \\in G$が存在して逆像部分空間$U := (e_0 \\rho(h) B)^{-1}(W) := \\{v \\in V : e_0 \\rho(h) B v \\in W\\}$が
>
>    $$
>    \\dim_{\\mathbb{C}} U \\le \\frac{1 + \\alpha + 3\\varepsilon}{2}\\,d_X
>    \\tag{72.3}
>    $$
>
>    を満たす。
> 2. **座標同型と非零定数倍のもとでの保存**：別の有限次元ベクトル空間$V_0$からの線形同型$\\Phi_{\\mathrm{coord}}\\colon V_0 \\xrightarrow{\\sim} V$と非零定数$c \\in \\mathbb{C}^\\times$によって$F_h := c\\,(e_0 \\rho(h) B) \\circ \\Phi_{\\mathrm{coord}}\\colon V_0 \\to \\mathcal{H}_0$（$h \\in G$）を定めるとき、任意の部分空間$W \\subseteq \\mathcal{H}_0$に対して(1)と同じ$h \\in G$が$\\dim_{\\mathbb{C}} F_h^{-1}(W) = \\dim_{\\mathbb{C}} U \\le \\frac{1 + \\alpha + 3\\varepsilon}{2}\\,d_X$を満たす。とくに十分大きな自然数$x$における許容データ$D$（$b^2 \\ge 72$）のもとでは、定義 72.2 の写像$F_h = (\\#G) e_0 \\rho(h) \\Pi$と$\\varepsilon = (8 b^2)^{-1}$に対してこの評価が成り立つ。

**証明.** **(1)** 自己準同型$A \\in \\operatorname{End}_{\\mathbb{C}}(\\mathcal{H})$を

$$
A := \\frac{1}{\\#G}\\sum_{h \\in G} \\rho(h) B B^* \\rho(h)^*
$$

と定める。各$h \\in G$について$(\\rho(h) B B^* \\rho(h)^*)^* = \\rho(h) B B^* \\rho(h)^*$ゆえ$A^* = A$であり、また任意の$z \\in \\mathcal{H}$に対し$\\langle z, A z \\rangle_{\\mathcal{H}} = \\frac{1}{\\#G}\\sum_{h \\in G} \\lVert B^* \\rho(h)^* z \\rVert_V^2 \\ge 0$と非負の二乗和になるため、$A$は半正定値自己随伴作用素である（核をもち得る）。

まず平均作用素のノルム$\\lVert A \\rVert_{\\mathrm{HS}}^2 = \\operatorname{tr}(A^* A) = \\operatorname{tr}(A^2)$を二次モーメント平均に結びつけよう。和の線形性、$\\rho$がユニタリ表現（$\\rho(h)^* \\rho(h') = \\rho(h^{-1} h')$）であること、および<!--ref:second-moment-preimage#lem-72-1|§{n}.1 補題 {n}.1-->[§72.1 補題 72.1](#lem-72-1)<!--/ref--> (1)の巡回性を用いると、

$$
\\begin{aligned}
\\lVert A \\rVert_{\\mathrm{HS}}^2
&= \\frac{1}{(\\#G)^2} \\sum_{h \\in G} \\sum_{h' \\in G} \\operatorname{tr}\\bigl(\\rho(h) B B^* \\rho(h)^* \\rho(h') B B^* \\rho(h')^*\\bigr) \\\\
&= \\frac{1}{(\\#G)^2} \\sum_{h \\in G} \\sum_{h' \\in G} \\operatorname{tr}\\bigl(B^* \\rho(h)^* \\rho(h') B B^* \\rho(h')^* \\rho(h) B\\bigr) \\\\
&= \\frac{1}{(\\#G)^2} \\sum_{h \\in G} \\sum_{h' \\in G} \\operatorname{tr}\\bigl((B^* \\rho(h^{-1} h') B) (B^* \\rho(h^{-1} h') B)^*\\bigr)
\\end{aligned}
$$

となる。ここで$h \\in G$を固定するごとに相対変数$g := h^{-1} h'$が$G$全体をちょうど$1$回ずつ動くため、補題 72.1 (2)の随伴不変性$\\lVert C^* \\rVert_{\\mathrm{HS}} = \\lVert C \\rVert_{\\mathrm{HS}}$も合わせて

$$
\\begin{aligned}
\\lVert A \\rVert_{\\mathrm{HS}}^2
&= \\frac{1}{(\\#G)^2} \\sum_{h \\in G} \\sum_{g \\in G} \\lVert (B^* \\rho(g) B)^* \\rVert_{\\mathrm{HS}}^2 \\\\
&= \\frac{1}{\\#G} \\sum_{g \\in G} \\lVert B^* \\rho(g) B \\rVert_{\\mathrm{HS}}^2
\\end{aligned}
$$

が成り立つ。よって第$2$の仮定より$\\lVert A \\rVert_{\\mathrm{HS}}^2 \\le \\frac{1 + \\varepsilon}{d_T}\\,d_X^2$を得る。

次に、任意の部分空間$W \\subseteq \\mathcal{H}_0$への射影の平均をコーシー＝シュワルツの不等式で上から抑え、平均以下を実現する平行移動$h \\in G$を取り出す。$W$への直交射影$P_W\\colon \\mathcal{H} \\to \\mathcal{H}$をとると、各$h \\in G$で$P_W^* P_W = P_W^2 = P_W$（補題 72.1 (3)）と巡回性により

$$
\\lVert P_W \\rho(h) B \\rVert_{\\mathrm{HS}}^2
= \\operatorname{tr}(B^* \\rho(h)^* P_W \\rho(h) B)
= \\operatorname{tr}\\bigl(P_W \\rho(h) B B^* \\rho(h)^*\\bigr)
$$

が成り立つから、$h \\in G$にわたって平均をとると$\\langle P_W, A \\rangle_{\\mathrm{HS}} = \\operatorname{tr}(P_W A) = \\frac{1}{\\#G}\\sum_{h \\in G} \\lVert P_W \\rho(h) B \\rVert_{\\mathrm{HS}}^2$は二乗ノルムの平均として実非負になる。ここで補題 72.1 (2), (3)より$\\lVert P_W \\rVert_{\\mathrm{HS}}^2 = \\dim_{\\mathbb{C}} W = \\alpha d_T$であるから、コーシー＝シュワルツの不等式と$2$つの非負実数$\\alpha,\\ 1 + \\varepsilon$に対する相加・相乗平均の不等式$\\sqrt{\\alpha(1 + \\varepsilon)} \\le \\frac{\\alpha + (1 + \\varepsilon)}{2}$を用いれば、

$$
\\begin{aligned}
\\frac{1}{\\#G} \\sum_{h \\in G} \\lVert P_W \\rho(h) B \\rVert_{\\mathrm{HS}}^2
&= \\langle P_W, A \\rangle_{\\mathrm{HS}} \\\\
&\\le \\lVert P_W \\rVert_{\\mathrm{HS}}\\,\\lVert A \\rVert_{\\mathrm{HS}} \\\\
&\\le \\sqrt{\\alpha d_T} \\cdot \\sqrt{\\frac{1 + \\varepsilon}{d_T}}\\,d_X \\\\
&= d_X \\sqrt{\\alpha(1 + \\varepsilon)} \\\\
&\\le \\frac{1 + \\alpha + \\varepsilon}{2}\\,d_X
\\end{aligned}
$$

となる。有限集合$G$上の実数値関数の最小値は算術平均以下であるから、ある$h \\in G$が存在して

$$
\\lVert P_W \\rho(h) B \\rVert_{\\mathrm{HS}}^2 \\le \\frac{1 + \\alpha + \\varepsilon}{2}\\,d_X
$$

を満たす。

最後に、選んだ$h \\in G$の逆像部分空間$U := (e_0 \\rho(h) B)^{-1}(W) \\subseteq V$の上で一次評価の下界と突き合わせる（線形写像の逆像ゆえ$U$は$V$の部分空間である）。仮定$W \\subseteq \\mathcal{H}_0 = e_0(\\mathcal{H})$と$e_0^* = e_0$より、任意の$y \\in \\mathcal{H}$に対し$(y - e_0 y) \\in \\mathcal{H}_0^\\perp \\subseteq W^\\perp$となるため$P_W(y - e_0 y) = 0$、すなわち作用素として$P_W = P_W e_0$が成り立つ。さらに$U$上の各ベクトル$u \\in U$に対しては$e_0 \\rho(h) B u \\in W$であるから、$P_W$が$W$上の恒等写像であることを使って

$$
e_0 \\rho(h) B u = P_W(e_0 \\rho(h) B u) = P_W \\rho(h) B u \\qquad (\\forall u \\in U)
$$

が従う。すなわち$P_U V = U$ゆえ作用素等式$e_0 \\rho(h) B P_U = P_W \\rho(h) B P_U$が成り立つ。

ここで$e_0 \\rho(h) = \\rho(h) e_0$、左からのユニタリ作用$\\rho(h)$に対するヒルベルト＝シュミット・ノルムの不変性（補題 72.1 (2)）、直交射影の収縮性$\\lVert C P_U \\rVert_{\\mathrm{HS}} \\le \\lVert C \\rVert_{\\mathrm{HS}}$（補題 72.1 (3)）、および第$1$の仮定を順に繋ぎ合わせると、

$$
\\begin{aligned}
\\dim_{\\mathbb{C}} U - \\varepsilon\\,d_X
&\\le \\lVert e_0 B P_U \\rVert_{\\mathrm{HS}}^2 \\\\
&= \\lVert \\rho(h) e_0 B P_U \\rVert_{\\mathrm{HS}}^2 \\\\
&= \\lVert e_0 \\rho(h) B P_U \\rVert_{\\mathrm{HS}}^2 \\\\
&= \\lVert P_W \\rho(h) B P_U \\rVert_{\\mathrm{HS}}^2 \\\\
&\\le \\lVert P_W \\rho(h) B \\rVert_{\\mathrm{HS}}^2 \\\\
&\\le \\frac{1 + \\alpha + \\varepsilon}{2}\\,d_X
\\end{aligned}
$$

が得られる。両辺に$\\varepsilon\\,d_X$を加えて整理すれば$\\dim_{\\mathbb{C}} U \\le \\frac{1 + \\alpha + 3\\varepsilon}{2}\\,d_X$、すなわち式\`(72.3)\`が証明された。

**(2)** $c \\ne 0$かつ$W$は部分空間ゆえ、任意の$v_0 \\in V_0$について$F_h(v_0) = c\\,e_0 \\rho(h) B\\bigl(\\Phi_{\\mathrm{coord}}(v_0)\\bigr) \\in W$となることと$\\Phi_{\\mathrm{coord}}(v_0) \\in U = (e_0 \\rho(h) B)^{-1}(W)$は同値である。したがって$F_h^{-1}(W) = \\Phi_{\\mathrm{coord}}^{-1}(U)$となり、$\\Phi_{\\mathrm{coord}}$が線形同型であることから$\\dim_{\\mathbb{C}} F_h^{-1}(W) = \\dim_{\\mathbb{C}} U$が成り立つ。許容データ$D$（$b^2 \\ge 72$）のもとでは、定義 72.2 の$\\Phi_{\\mathrm{coord}}\\colon V \\xrightarrow{\\sim} V_{\\mathrm{coord}}$（$d_X = \\dim_{\\mathbb{C}} V = \\dim_{\\mathbb{C}} V_{\\mathrm{coord}}$）および$c := (\\#G)(\\operatorname{vol}(J)\\,\\nu)^{1/2} > 0$とおけば$F_h = c\\,(e_0 \\rho(h) B) \\circ \\Phi_{\\mathrm{coord}}$と表せるから、定理 72.2 (2)の$2$条件をそのまま適用できる。$\\blacksquare$

この定理 72.3 の論理構造には、注意すべき点が$2$つある。それは、すべての部分空間$W$に共通の平行移動を$1$つ固定するのではなく、部分空間ごとに平行移動を選び直す順序<!--mn:mn-72-2-->で量化子が組まれていること、そして$U = (e_0 \\rho(h) B)^{-1}(W)$が線形写像の逆像として常に定義され、$e_0 \\rho(h) B$の逆行列を要しないことである。

::: margin mn-72-2 | 量化の順序と逆像の反例 | 部分空間ごとに平行移動を選び直す順序
定理 72.3 は「任意の$W \\subseteq \\mathcal{H}_0$に対し、ある$h \\in G$が存在して…」という$\\forall W\\,\\exists h$の主張であり、$1$つの$h$ですべての$W$を同時に処理する$\\exists h\\,\\forall W$ではありません。実際、導入の$5$次元模型（$d_X = 2,\\ d_T = 5,\\ e_0 = \\operatorname{id}_{\\mathcal{H}},\\ \\varepsilon = 0$）で固定した$h_0 \\in G$に対し$W = \\operatorname{Im}(\\rho(h_0) B)$にとると$\\alpha = \\frac{2}{5}$で式\`(72.3)\`の右辺は$\\frac{7}{5} < 2$となる一方、$h = h_0$の逆像は$V$全体（次元$2$）になります。
:::

なお$W = \\{0\\}$にとった場合、定理 72.3 の仮定$1$（一般の一次評価）を$U = \\ker(e_0 \\rho(h) B)$へ当てはめることと、$e_0$が$\\rho(h)$と可換で$\\rho(h)$がユニタリであることから$\\dim_{\\mathbb{C}}\\ker(e_0 \\rho(h) B) = \\dim_{\\mathbb{C}}\\ker(e_0 B) \\le \\varepsilon d_X$が直ちに出る。二次モーメント上界から来る平均作用素の評価が本質的に効くのは、$\\alpha$が$0$より大きく$1$に近づいていく段階である。

ここで冒頭の導入模型$V = \\mathbb{C}^2 \\to \\mathcal{H}_0 = \\mathbb{C}^5$（$d_X = 2,\\ d_T = 5,\\ e_0 = \\operatorname{id}_{\\mathcal{H}}$）に戻って式\`(72.3)\`の働きを確かめよう。この模型では$\\varepsilon = 0$で定理 72.3 の$2$条件が成立する。

第$2$段階までで張られた$4$次元部分空間$W_2 := \\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1, u_2, u_3\\}$（$\\alpha = \\frac{4}{5}$）に対して式\`(72.3)\`を当てはめると、

$$
\\dim_{\\mathbb{C}} U \\le \\frac{1 + 4/5}{2} \\cdot 2 = \\frac{9}{5} < 2
$$

が得られ、整数である次元に対して$\\dim_{\\mathbb{C}} U \\le 1$、すなわち$V$全体が$W_2$に落ちない$h \\in \\mathbb{Z}/5\\mathbb{Z}$の存在が保証される。実際、$h = 3$では$\\rho(3) B v_0 = u_3 \\in W_2$、$\\rho(3) B v_1 = u_4 \\notin W_2$となって$U = \\mathbb{C} v_0$（$\\dim_{\\mathbb{C}} U = 1$）を実現している（$5$通りの$h$すべてに対する$\\lVert P_{W_2} \\rho(h) B \\rVert_{\\mathrm{HS}}^2$と$U$の検算は<!--ex:second-moment-preimage#exr-72-1|問題 {n}.1-->[問題 72.1](../exercises/ex72.md#exr-72-1)<!--/ex-->で行う）。

次章（<!--ch:theta-lifts-->[第73章](./ch73-chained-theta-lifts-and-second-moment.md)<!--/ch-->）では、この「任意の$W \\subseteq \\mathcal{H}_0$に対する逆像の次元の上界」を商空間によって和空間$W + F_h(V)$の次元増分の下界へ変換し、貪欲法の反復と分岐部分空間$S = \\mathcal{A}_0^{\\mathrm{ram}}(X_0)$への制限を経て、平行移動数の上界と独立列の抽出（定理B）を確立する。そこまで揃って初めて、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の片側評価へ向けたグラム行列式の比較に進むことができる。

---

<a id="sec-72-5"></a>
## §72.5 演習問題

---

<a id="col-72-01"></a>
::: info 章末余白コラム：二次モーメントと消えない像——ペーリーとジグムントの不等式
一次モーメントの下界と二次モーメントの上界をコーシー＝シュワルツの不等式で結び、「極端な集中が起きない限り、大きな値をとる点が一定の割合で残る」ことを引き出す論法は、1930年代の古典解析に源流をもつ。

1932年、**レイモンド・ペーリー**（Raymond Paley）と**アントニ・ジグムント**（Antoni Zygmund）は論文 *“On some series of functions, (3)”* [\`[PZ32]\`](../references/bibliography.md#bib-pz32) を発表し、ランダムな符号$\\pm 1$を伴う三角級数や直交関数級数の収束と発散を研究した。関数級数を研究したこの二人にちなんで今日**ペーリー＝ジグムントの不等式**（Paley–Zygmund inequality）と呼ばれる関係式を、現代の有限確率空間の言葉で定式化して証明しよう。

有限確率空間$(\\Omega, \\mathbb{P})$（有限集合$\\Omega$上の確率質量$p(\\omega) \\ge 0,\\ \\sum_{\\omega \\in \\Omega} p(\\omega) = 1$）上の非負関数$X\\colon \\Omega \\to \\mathbb{R}_{\\ge 0}$が$\\mathbb{E}[X] := \\sum_{\\omega \\in \\Omega} p(\\omega) X(\\omega) > 0$を満たすとする。任意の$0 \\le \\theta < 1$に対し、事象$E_\\theta := \\{\\omega \\in \\Omega : X(\\omega) > \\theta\\,\\mathbb{E}[X]\\}$と補事象$E_\\theta^c$に分けると、$E_\\theta^c$上では$X(\\omega) \\le \\theta\\,\\mathbb{E}[X]$が成り立つから、

$$
\\begin{aligned}
\\mathbb{E}[X]
&= \\mathbb{E}[X\\,\\mathbf{1}_{E_\\theta}] + \\mathbb{E}[X\\,\\mathbf{1}_{E_\\theta^c}] \\\\
&\\le \\mathbb{E}[X\\,\\mathbf{1}_{E_\\theta}] + \\theta\\,\\mathbb{E}[X]\\,\\mathbb{P}(E_\\theta^c) \\\\
&\\le \\mathbb{E}[X\\,\\mathbf{1}_{E_\\theta}] + \\theta\\,\\mathbb{E}[X]
\\end{aligned}
$$

が得られる。両辺から$\\theta\\,\\mathbb{E}[X]$を引くと$(1 - \\theta)\\,\\mathbb{E}[X] \\le \\mathbb{E}[X\\,\\mathbf{1}_{E_\\theta}]$となる。ここで実ベクトルの和に対するコーシー＝シュワルツの不等式を$\\bigl(\\mathbb{E}[X\\,\\mathbf{1}_{E_\\theta}]\\bigr)^2 \\le \\mathbb{E}[X^2]\\,\\mathbb{E}[\\mathbf{1}_{E_\\theta}^2] = \\mathbb{E}[X^2]\\,\\mathbb{P}(E_\\theta)$と適用して両辺を$\\mathbb{E}[X^2] > 0$で割れば、

$$
\\mathbb{P}\\bigl(X > \\theta\\,\\mathbb{E}[X]\\bigr) \\ge (1 - \\theta)^2\\,\\frac{(\\mathbb{E}[X])^2}{\\mathbb{E}[X^2]}
$$

が導かれる（とくに$\\theta = 0$の等号条件は<!--ex:theta-lifts#exr-73-2|第{n}章 問題 {n}.2-->[第73章 問題 73.2](../exercises/ex73.md#exr-73-2)<!--/ex--> (2)で確かめる）。

この不等式と、本編<!--ref:second-moment-preimage#thm-72-3|§{n}.4 定理 {n}.3-->[§72.4 定理 72.3](#thm-72-3)<!--/ref-->におけるコーシー＝シュワルツの不等式の使い方を比べると、共通点と相違点の双方が見える。共通点は、一次量と二次モーメントをコーシー＝シュワルツの不等式で繋いで極端な偏りを封じる点である。

他方で異なる点もある。ペーリー＝ジグムントの不等式が非負値の確率変数$X$について確率の定量的な下界（とくに「平均の一定割合より**大きい**値の存在」）を主張するのに対し、定理 72.3 では既知空間$W$への射影の大きさ$\\lVert P_W \\rho(h) B \\rVert_{\\mathrm{HS}}^2$について、二次モーメント上界から「平均以下で**小さい**重なりしか持たない平行移動$h \\in G$」を$1$つ選び出し、$\\delta > 3\\varepsilon$の条件下で一次評価と組み合わせることで、$W$の外側へ出る新しい方向を保証している。

さらに、古典的なポアンカレ級数の理論とも好対照をなす。<!--ch:lattice-theta-poincare-->[第61章](./ch61-lattice-theta-and-poincare-series.md)<!--/ch-->の<!--ref:lattice-theta-poincare#thm-61-3|定理 {n}.3-->[定理 61.3](./ch61-lattice-theta-and-poincare-series.md#thm-61-3)<!--/ref-->では、偶数の重さ$k \\ge 4$に対して$d = \\lfloor k / 12 \\rfloor$とおき、ピーターソン内積による係数抽出公式と零点の位数公式（先頭$d + 1$係数による決定）を使って$\\{P_1, \\dots, P_d\\}$が尖点形式空間$S_k$全体を張ることを示した。高階ユニタリ群上の保型形式空間では、それと対応する「少ないポアンカレ像でほぼ全域を張る」要請が、2026年の証明における一次評価・二次モーメント上界と貪欲選択の結合によって達成されている。
:::
`,e=`# 第<!--chnum:second-moment-preimage-->72<!--/chnum-->章 演習問題

<a id="exr-72-1"></a>
### 問題 72.1（計算・証明｜★★☆）
<!--ref:second-moment-preimage#sec-72-1|第{n}章 §{n}.1-->[第72章 §72.1](../chapters/ch72-second-moment-and-preimage-dimension.md#sec-72-1)<!--/ref-->および<!--ref:second-moment-preimage#sec-72-4|§{n}.4-->[§72.4](../chapters/ch72-second-moment-and-preimage-dimension.md#sec-72-4)<!--/ref-->で扱った有限次元模型を考える。すなわち、標準正規直交基底$(v_0, v_1)$をもつ$V = \\mathbb{C}^2$（$d_X = 2$）、標準正規直交基底$(u_0, u_1, u_2, u_3, u_4)$をもつ$\\mathcal{H} = \\mathcal{H}_0 = \\mathbb{C}^5$（$d_T = 5,\\ e_0 = \\operatorname{id}_{\\mathcal{H}}$）、$B v_0 := u_0,\\ B v_1 := u_1$、および巡回群$G = \\mathbb{Z}/5\\mathbb{Z}$の作用$\\rho(h) u_j := u_{j + h \\bmod 5}$をとる。

1. <!--ref:second-moment-preimage#thm-72-3|第{n}章 §{n}.4 定理 {n}.3-->[第72章 §72.4 定理 72.3](../chapters/ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref-->の証明で定義した平均作用素$A := \\frac{1}{5}\\sum_{h \\in G} \\rho(h) B B^* \\rho(h)^*$について、基底$(u_0, u_1, u_2, u_3, u_4)$に関する$A$の表現行列を具体的に求めよ。さらに、$\\lVert A \\rVert_{\\mathrm{HS}}^2 = \\frac{1}{5}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 = \\frac{4}{5}$が成り立つことを両辺それぞれ直接計算して確かめよ。
2. 部分空間$W_2 := \\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1, u_2, u_3\\} \\subseteq \\mathcal{H}_0$（$\\alpha = \\frac{4}{5}$）に対し、すべての$h \\in \\mathbb{Z}/5\\mathbb{Z}$について$\\lVert P_{W_2} \\rho(h) B \\rVert_{\\mathrm{HS}}^2$、逆像部分空間$U_h := (\\rho(h) B)^{-1}(W_2) \\subseteq V$、および$\\dim_{\\mathbb{C}} U_h$をすべて求めよ。さらに、$\\lVert P_{W_2} \\rho(h) B \\rVert_{\\mathrm{HS}}^2$の$h \\in G$にわたる算術平均が$\\langle P_{W_2}, A \\rangle_{\\mathrm{HS}}$に一致すること、および定理 72.3 (1)の上界（$\\varepsilon = 0$）がどの$h$で満たされるかを確かめよ。

::: details ヒント
1. まず$B B^*\\colon \\mathcal{H} \\to \\mathcal{H}$がどの部分空間への直交射影に一致するかを確認し、$\\rho(h) B B^* \\rho(h)^*$を$h \\in \\mathbb{Z}/5\\mathbb{Z}$にわたって足し合わせます。
2. 各$h$で$\\rho(h) B v_0 = u_h$と$\\rho(h) B v_1 = u_{h + 1 \\bmod 5}$が$W_2$に入るかどうかを直接調べます。
:::

::: details 解答
1. **平均作用素$A$の表現行列**
   $B^* u_0 = v_0,\\ B^* u_1 = v_1,\\ B^* u_2 = B^* u_3 = B^* u_4 = 0$より、$B B^* u_0 = u_0,\\ B B^* u_1 = u_1$および$j \\in \\{2, 3, 4\\}$で$B B^* u_j = 0$となる。よって$B B^*$は$P_{\\operatorname{span}\\{u_0, u_1\\}}$に一致する。

   各$h \\in \\mathbb{Z}/5\\mathbb{Z}$で$\\rho(h)^* u_k = \\rho(-h) u_k = u_{k - h \\bmod 5}$であるから、$\\rho(h) B B^* \\rho(h)^* u_k$は$k \\equiv h$または$k \\equiv h + 1 \\pmod 5$のとき$u_k$、それ以外で$0$となる。各$k \\in \\{0, 1, 2, 3, 4\\}$に対してこれを満たす$h \\in \\mathbb{Z}/5\\mathbb{Z}$は$h = k$と$h = k - 1 \\bmod 5$のちょうど$2$個であるため、

   $$
   A u_k = \\frac{1}{5} \\sum_{h \\in \\mathbb{Z}/5\\mathbb{Z}} \\rho(h) B B^* \\rho(h)^* u_k = \\frac{2}{5}\\,u_k \\qquad (0 \\le k \\le 4)
   $$

   となる。したがって基底$(u_0, u_1, u_2, u_3, u_4)$に関する$A$の表現行列は$5 \\times 5$のスカラー行列$\\frac{2}{5} I_5$である。

   これより左辺のヒルベルト＝シュミット・ノルムの$2$乗は

   $$
   \\lVert A \\rVert_{\\mathrm{HS}}^2 = \\sum_{k=0}^4 \\lVert A u_k \\rVert_{\\mathcal{H}}^2 = 5 \\cdot \\left(\\frac{2}{5}\\right)^2 = \\frac{4}{5}
   $$

   と求まる。一方、右辺については<!--ref:second-moment-preimage#sec-72-1|第{n}章 §{n}.1-->[第72章 §72.1](../chapters/ch72-second-moment-and-preimage-dimension.md#sec-72-1)<!--/ref-->の表の通り$\\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2$は$h = 0, 1, 2, 3, 4$で順に$2, 1, 0, 0, 1$であるから、平均は$\\frac{1}{5}(2 + 1 + 0 + 0 + 1) = \\frac{4}{5}$となり、両辺が一致する。

2. **各$h \\in \\mathbb{Z}/5\\mathbb{Z}$での計算**
   直交射影$P_{W_2}$は$u_0, u_1, u_2, u_3$を固定し$u_4$を$0$へ写す。$\\rho(h) B(x v_0 + y v_1) = x u_h + y u_{h + 1 \\bmod 5}$（$x, y \\in \\mathbb{C}$）が$W_2$に属する条件は$u_4$の係数が$0$になることである。これより$h = 0, 1, 2, 3, 4$ごとに以下を得る：

   | $h$ | $P_{W_2}\\rho(h)B v_0$ | $P_{W_2}\\rho(h)B v_1$ | $\\lVert P_{W_2}\\rho(h)B \\rVert_{\\mathrm{HS}}^2$ | $U_h = (\\rho(h)B)^{-1}(W_2)$ | $\\dim_{\\mathbb{C}} U_h$ |
   | :--- | :--- | :--- | :--- | :--- | :--- |
   | $0$ | $u_0$ | $u_1$ | $2$ | $V$ | $2$ |
   | $1$ | $u_1$ | $u_2$ | $2$ | $V$ | $2$ |
   | $2$ | $u_2$ | $u_3$ | $2$ | $V$ | $2$ |
   | $3$ | $u_3$ | $0$ | $1$ | $\\mathbb{C} v_0$ | $1$ |
   | $4$ | $0$ | $u_0$ | $1$ | $\\mathbb{C} v_1$ | $1$ |

   $\\lVert P_{W_2} \\rho(h) B \\rVert_{\\mathrm{HS}}^2$の算術平均は$\\frac{1}{5}(2 + 2 + 2 + 1 + 1) = \\frac{8}{5}$であり、$\\langle P_{W_2}, A \\rangle_{\\mathrm{HS}} = \\operatorname{tr}(P_{W_2} \\cdot \\frac{2}{5} I_5) = \\frac{2}{5} \\dim_{\\mathbb{C}} W_2 = \\frac{2}{5} \\cdot 4 = \\frac{8}{5}$に一致する。定理 72.3 (1)（$\\varepsilon = 0$）の上界は$\\frac{1 + \\alpha}{2} d_X = \\frac{1 + 4/5}{2} \\cdot 2 = \\frac{9}{5}$であり、整数次元$\\dim_{\\mathbb{C}} U_h \\le \\frac{9}{5}$は$h = 3, 4$の$2$通りで満たされる（表より$h = 0, 1, 2$では$\\dim_{\\mathbb{C}} U_h = 2 > \\frac{9}{5}$となり上界を満たさない）。$\\blacksquare$
:::

---

<a id="exr-72-2"></a>
### 問題 72.2（反例・証明｜★★☆）
<!--ref:second-moment-preimage#thm-72-3|第{n}章 §{n}.4 定理 {n}.3-->[第72章 §72.4 定理 72.3](../chapters/ch72-second-moment-and-preimage-dimension.md#thm-72-3)<!--/ref-->は、一次評価に加えて「二次モーメント上界」と「直交射影$e_0$の群作用との可換性$e_0 \\rho(h) = \\rho(h) e_0$」の双方を仮定している。それぞれの仮定を外したときに何が崩れるかを調べよ。

1. $V = \\mathbb{C}^2$（正規直交基底$v_0, v_1$、$d_X = 2$）、$\\mathcal{H} = \\mathcal{H}_0 = \\mathbb{C}^5$（正規直交基底$u_0, \\dots, u_4$、$d_T = 5,\\ e_0 = \\operatorname{id}_{\\mathcal{H}}$）、$B v_0 := u_0,\\ B v_1 := u_1$に対し、任意の有限群$G$が自明表現$\\rho(h) := \\operatorname{id}_{\\mathcal{H}}$（$\\forall h \\in G$）で作用する場合を考える。すべての部分空間$U \\subseteq V$で一次評価$\\lVert e_0 B P_U \\rVert_{\\mathrm{HS}}^2 = \\dim_{\\mathbb{C}} U$（$\\varepsilon = 0$）と可換性$e_0 \\rho(h) = \\rho(h) e_0$が成り立つことを確かめ、正規化二次モーメント$d_T \\cdot \\frac{1}{\\#G}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2$の値と和空間$\\sum_{h \\in G} e_0 \\rho(h) B(V)$の次元、ならびに定理 72.3 (1)が破綻する部分空間$W \\subseteq \\mathcal{H}_0$を求めよ。
2. $V = \\mathbb{C}$（標準内積$\\langle z_1, z_2\\rangle_{\\mathbb{C}} = \\overline{z_1} z_2$における単位ベクトル$v_0 = 1$、$d_X = 1$）、$\\mathcal{H} = \\mathbb{C}^3$（正規直交基底$u_0, u_1, u_2$）、$B v_0 := u_0$（すなわち$B(z) = z u_0$）をとり、$G = \\mathbb{Z}/2\\mathbb{Z} = \\{0, 1\\}$のユニタリ表現$\\rho$を

   $$
   \\begin{aligned}
   \\rho(1) u_0 &:= u_2, \\\\
   \\rho(1) u_2 &:= u_0, \\\\
   \\rho(1) u_1 &:= u_1
   \\end{aligned}
   $$

   で定め、部分空間$\\mathcal{H}_0 := \\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1\\} \\subset \\mathcal{H}$（$d_T = 2$）への直交射影を$e_0$とする。

   すべての部分空間$U \\subseteq V$に対する一次評価と正規化二次モーメントについて

   $$
   \\begin{aligned}
   \\lVert e_0 B P_U \\rVert_{\\mathrm{HS}}^2 &= \\dim_{\\mathbb{C}} U, \\\\
   d_T \\cdot \\frac{1}{2}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 &= d_X^2
   \\end{aligned}
   $$

   がともに成り立つ（すなわち定理 72.3 の$2$条件が$\\varepsilon = 0$で成り立つ）ことを示せ。さらに、$e_0 \\rho(1) \\ne \\rho(1) e_0$によって$W = \\mathbb{C} u_0 \\subseteq \\mathcal{H}_0$に対する定理 72.3 の証明のどの変形が壊れ、$\\dim_{\\mathbb{C}}\\bigl(\\sum_{h \\in G} e_0 \\rho(h) B(V)\\bigr)$がいくつにとどまるかを明らかにせよ。

::: details ヒント
1. 自明表現のもとで$B^* \\rho(h) B$および各$h$の像$\\rho(h) B(V)$を直接計算し、二次モーメントの上界や定理 72.3 (1)の不等式と比べます。
2. 各$h \\in \\mathbb{Z}/2\\mathbb{Z}$について$e_0 \\rho(h)$と$\\rho(h) e_0$の作用を基底上で比較したうえで、定理 72.3 の証明中の各変形が成立するかを順に確かめます。
:::

::: details 解答
1. **二次モーメント上界を外した反例**
   $e_0 B$は等長包含$v_0 \\mapsto u_0,\\ v_1 \\mapsto u_1$であるから、任意の部分空間$U \\subseteq V$（正規直交基底$w_1, \\dots, w_k$、$k = \\dim_{\\mathbb{C}} U$）に対して$\\lVert e_0 B P_U \\rVert_{\\mathrm{HS}}^2 = \\sum_{a=1}^k \\lVert e_0 B w_a \\rVert_{\\mathcal{H}}^2 = \\sum_{a=1}^k 1 = \\dim_{\\mathbb{C}} U$となり、$\\varepsilon = 0$の一次評価が成り立つ。また$e_0 = \\operatorname{id}_{\\mathcal{H}}$ゆえ$e_0 \\rho(h) = \\rho(h) e_0$も満たされる。

   しかしすべての$h \\in G$で$\\rho(h) = \\operatorname{id}_{\\mathcal{H}}$かつ$B^* B = \\operatorname{id}_V$ゆえ$\\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 = \\lVert \\operatorname{id}_V \\rVert_{\\mathrm{HS}}^2 = 2$となり、正規化二次モーメントは

   $$
   d_T \\cdot \\frac{1}{\\#G}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 = 5 \\cdot 2 = 10 > 4 = d_X^2
   $$

   となって二次モーメント上界が破れている。その結果、すべての$h \\in G$で$e_0 \\rho(h) B(V) = \\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1\\}$が一致して$\\dim_{\\mathbb{C}}\\bigl(\\sum_{h \\in G} e_0 \\rho(h) B(V)\\bigr) = 2 < d_T = 5$にとどまり、$W := \\operatorname{span}_{\\mathbb{C}}\\{u_0, u_1\\} \\subseteq \\mathcal{H}_0$（$\\alpha = \\frac{2}{5}$）をとるとすべての$h \\in G$で逆像が$U = V$となり$\\dim_{\\mathbb{C}} U = 2 > \\frac{7}{5} = \\frac{1 + 2/5}{2}\\cdot 2$で定理 72.3 (1)が破綻する。

2. **中心可換性$e_0 \\rho(h) = \\rho(h) e_0$を外した反例**
   $V = \\mathbb{C} v_0$の部分空間は$U = \\{0\\}$と$U = V$のみである。$U = \\{0\\}$では$\\lVert e_0 B P_{\\{0\\}} \\rVert_{\\mathrm{HS}}^2 = 0 = \\dim_{\\mathbb{C}} U$、$U = V$では$e_0 B v_0 = e_0 u_0 = u_0$より$\\lVert e_0 B P_V \\rVert_{\\mathrm{HS}}^2 = \\lVert u_0 \\rVert_{\\mathcal{H}}^2 = 1 = \\dim_{\\mathbb{C}} V$となり、すべての$U \\subseteq V$で$\\varepsilon = 0$の一次評価が成り立つ。

   次に$B^* u_0 = v_0,\\ B^* u_1 = B^* u_2 = 0$であるから、$h = 0$では$B^* \\rho(0) B v_0 = B^* u_0 = v_0$（$\\lVert B^* \\rho(0) B \\rVert_{\\mathrm{HS}}^2 = 1$）、$h = 1$では$B^* \\rho(1) B v_0 = B^* u_2 = 0$（$\\lVert B^* \\rho(1) B \\rVert_{\\mathrm{HS}}^2 = 0$）となる。よって正規化二次モーメントは

   $$
   d_T \\cdot \\frac{1}{2}\\sum_{h \\in G} \\lVert B^* \\rho(h) B \\rVert_{\\mathrm{HS}}^2 = 2 \\cdot \\frac{1}{2}(1 + 0) = 1 = d_X^2
   $$

   となり、二次モーメントの仮定も$\\varepsilon = 0$で成り立つ。

   しかし$e_0 \\rho(1) u_0 = e_0 u_2 = 0$であるのに対し$\\rho(1) e_0 u_0 = \\rho(1) u_0 = u_2$であるため、$e_0 \\rho(1) \\ne \\rho(1) e_0$である。いま$W := \\mathbb{C} u_0 \\subseteq \\mathcal{H}_0$（$\\alpha = \\frac{1}{2}$）をとると、$h = 0$では$e_0 \\rho(0) B v_0 = u_0 \\in W$、$h = 1$では$e_0 \\rho(1) B v_0 = 0 \\in W$となるため、どちらの$h \\in G$でも逆像は$U = (e_0 \\rho(h) B)^{-1}(W) = V$（$\\dim_{\\mathbb{C}} U = 1$）になり、定理 72.3 (1)の上界$\\frac{1 + 1/2}{2} \\cdot 1 = \\frac{3}{4} < 1$が破れる。これは定理 72.3 の証明において、$h = 1,\\ U = V$のときに

   $$
   \\lVert \\rho(1) e_0 B P_V \\rVert_{\\mathrm{HS}}^2 = \\lVert u_2 \\rVert_{\\mathcal{H}}^2 = 1 \\ne 0 = \\lVert e_0 \\rho(1) B P_V \\rVert_{\\mathrm{HS}}^2
   $$

   となって$\\lVert \\rho(h) e_0 B P_U \\rVert_{\\mathrm{HS}}^2 = \\lVert e_0 \\rho(h) B P_U \\rVert_{\\mathrm{HS}}^2$の等号が壊れるためである。結果として和空間は$\\sum_{h \\in G} e_0 \\rho(h) B(V) = \\mathbb{C} u_0$（次元$1 < d_T = 2$）にとどまり、$u_1$方向へは広がらない。$\\blacksquare$
:::
`,a={};export{a as figures,e as rawExerciseMarkdown,$ as rawMarkdown};
