# 第<!--chnum:theta-lifts-->53<!--/chnum-->章 二次モーメントと平行移動像の線形独立性（定理B）

$2$つの方向を有限群の作用で何回動かせば、$5$次元の空間を張れるだろうか。小さな有限次元の模型で確かめよう。標準正規直交基底$(v_0, v_1)$をもつ入力空間$V := \mathbb{C}^2$から、標準正規直交基底$(u_0, u_1, u_2, u_3, u_4)$をもつ目標空間$\mathcal{H} := \mathbb{C}^5$へ、先頭$2$座標に埋め込む線形写像$B\colon V \to \mathcal{H}$を$B v_0 := u_0$、$B v_1 := u_1$で定める。

さらに有限群$G := \mathbb{Z}/5\mathbb{Z}$が$\mathcal{H}$上に添字の巡回シフト$\rho(h) u_j := u_{j + h \bmod 5}$でユニタリに作用するとする。すると平行移動$h = 0$の像は$\operatorname{span}_{\mathbb{C}}\{u_0, u_1\}$で次元$2$、$h = 2$の像は$\operatorname{span}_{\mathbb{C}}\{u_2, u_3\}$、$h = 3$の像は$\operatorname{span}_{\mathbb{C}}\{u_3, u_4\}$となり、$1$回の像の次元が高々$2$であるため$2$個の移動では次元$4$以下にとどまって$\mathcal{H}$全体を張ることは不可能だが、$3$個の移動$h = 0, 2, 3$で次元$5$を達成する。

この$3$回の平行移動で並べた$6$本の列$u_0, u_1, u_2, u_3, u_3, u_4$をよく見ると、同じ列$u_3$が重複して現れるため、候補の列がすべて一次独立になるわけではない。それでも重複を抱えたまま、$3$個の平行移動から目標空間の$5$本の一次独立な列を取り出せる。

一般に$d_X$次元の空間の像を動かして$d_T$次元の目標空間を張るには、$1$回の移動で増える次元が高々$d_X$であるため、全体を張るには少なくとも$d_T / d_X$回、大部分を張る場合でもその割合の個数が次元勘定から必要になる。本章で示す平行移動の個数上界$(\#I)\,d_X \le 5\,d_T\log(1 + 2 b^2)$は、この$d_T / d_X$に因子$5\log(1 + 2 b^2)$を掛けた値である。

<!--ch:seesaw-theta-chains-->[第52章](./ch52-theta-lifts-and-seesaw-duality.md)<!--/ch-->では、上段の総正定値エルミート空間$X_0$と下段の不定値エルミート空間$Y_0$に対し、それぞれのユニタリ群上の保型形式空間をポアンカレ写像$\Pi$および二本のテータリフト鎖で結びつけた。この保型形式の舞台では、出発空間の次元$d_X$が目標空間の次元$d_T$より小さくても、有限群$G$による多数の平行移動像で補って$d_T$の大部分を張る一次独立列を取り出せるだろうか。これに答えるのが、**マイケル・ルビンスタイン**（Michael Rubinstein）の短縮版解説[`[Rub26]`](../references/bibliography.md#bib-rub26) §13 定理 13.1および**ルーク・サーナウ**（Luke Sernau）らの短縮版形式証明[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.enough_forms`にあたる**定理B**である。

本章の目標は、少ない平行移動の総数と目標空間の大部分を張る高い次元を同時に満たす仕組みを解明し、定理Bとして確立することである。保型形式と表現論の解析から得られる一次評価・二次モーメント上界・分岐余次元評価は`[Ser26]`の結果として適用範囲を明示して用い、それらから平均作用素・コーシー＝シュワルツの不等式・貪欲法・部分空間への制限によって定理Bを導く線形代数部分は本書で証明する。とくに次章で長さや分母の小さな元を束ねる場面に備え、任意の有限生成系から一次独立列を抜き出す形まで仕上げる。

---

<a id="sec-53-1"></a>
## §53.1 トレースと直交射影

::: prereq
### 正定値エルミート内積と随伴作用素 | <!--ref:algebraic-automorphic-forms#def-49-3|第{n}章 定義 {n}.3-->[第49章 定義 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#def-49-3)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-1)<!--/ref-->
第$1$変数反線形・第$2$変数線形の正定値エルミート内積、正規直交基底の存在、および随伴作用素の一意性と$(C_2 C_1)^* = C_1^* C_2^*$。
:::

本節では、線形写像が部分空間上で保つ大きさを群平均と相性よく測るため、基底に依らないトレースとヒルベルト＝シュミット内積を導入し、その巡回性と直交射影の収縮性を証明する。

ある部分空間$U \subseteq V$の上で線形写像$C\colon V \to \mathcal{H}$がどれだけの大きさを保っているかを測るとき、非零の定義域で単位ベクトル上の像の大きさの最大値をとる作用素ノルム（零空間上では$0$）は部分空間の和や群平均に関して線形にならず、二次モーメントとの相性が悪い。そこで$V$の正規直交基底にわたる像の二乗ノルムの和をとると、基底の選び方に依らないトレースになり、線形写像の空間そのものに正定値エルミート内積が入る。

本書では<!--ref:algebraic-automorphic-forms#def-49-3|第{n}章 定義 {n}.3-->[第49章 定義 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#def-49-3)<!--/ref-->および<!--ref:seesaw-theta-chains#def-52-1|第{n}章 定義 {n}.1-->[第52章 定義 52.1](./ch52-theta-lifts-and-seesaw-duality.md#def-52-1)<!--/ref-->と一貫して、すべての有限次元複素内積空間$E$の内積$\langle \cdot, \cdot \rangle_E$を第$1$変数について反線形、第$2$変数について線形にとる。このとき<!--ref:seesaw-theta-chains#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-1)<!--/ref-->と同様に、線形写像$C\colon E_1 \to E_2$の随伴$C^*\colon E_2 \to E_1$は$\langle C^* y, x \rangle_{E_1} = \langle y, C x \rangle_{E_2}$（$\forall x \in E_1,\ \forall y \in E_2$）によって一意に定まる。

<a id="def-53-1"></a>
> **定義 53.1（トレース・ヒルベルト＝シュミット内積と直交射影）**
> 有限次元複素内積空間$E_1, E_2$（それぞれ正規直交基底$(v_1, \dots, v_m)$および$(w_1, \dots, w_n)$をもつ）に対して次を定める。
>
> 1. 線形自己準同型$L \in \operatorname{End}_{\mathbb{C}}(E_1)$の**トレース**（trace）を
>
>    $$
>    \operatorname{tr}(L) := \sum_{a=1}^m \langle v_a, L v_a \rangle_{E_1}
>    $$
>
>    で定める。
> 2. $2$つの線形写像$C, C' \in \operatorname{Hom}_{\mathbb{C}}(E_1, E_2)$に対し、**ヒルベルト＝シュミット内積**（Hilbert–Schmidt inner product）と**ヒルベルト＝シュミット・ノルム**（Hilbert–Schmidt norm）を
>
>    $$
>    \begin{aligned}
>    \langle C, C' \rangle_{\mathrm{HS}} &:= \operatorname{tr}(C^* C'), \\
>    \lVert C \rVert_{\mathrm{HS}} &:= \sqrt{\langle C, C \rangle_{\mathrm{HS}}} = \sqrt{\operatorname{tr}(C^* C)}
>    \end{aligned}
>    $$
>
>    で定める（$E_1 = \{0\}$のときは和を$0$とする）。
> 3. 部分空間$U \subseteq E_1$の正規直交基底$(e_1, \dots, e_k)$に対し、$U$への**直交射影**（orthogonal projection）$P_U\colon E_1 \to E_1$を
>
>    $$
>    P_U x := \sum_{a=1}^k \langle e_a, x \rangle_{E_1}\,e_a \qquad (x \in E_1)
>    $$
>
>    で定める（$U = \{0\}$のときは$P_{\{0\}} := 0$とする）。

次の補題では、定義 53.1 に現れるトレースや直交射影が基底の取り替えに依らず定まること、および次節以降で使う巡回性・コーシー＝シュワルツの不等式・射影の収縮性を、有限次元内積空間の計算で証明する。

<a id="lem-53-1"></a>
> **補題 53.1（トレースの基底不変性・巡回性とヒルベルト＝シュミット・ノルムの性質）**
> 有限次元複素内積空間$E_1, E_2$について次が成り立つ。
>
> 1. **基底独立性と巡回性**：定義 53.1 (1)の$\operatorname{tr}(L)$は$E_1$の正規直交基底の選び方に依らず定まり、$\operatorname{End}_{\mathbb{C}}(E_1)$上の$\mathbb{C}$-線形汎関数かつ$\operatorname{tr}(L^*) = \overline{\operatorname{tr}(L)}$を満たす。さらに任意の$C \in \operatorname{Hom}_{\mathbb{C}}(E_1, E_2)$と$D \in \operatorname{Hom}_{\mathbb{C}}(E_2, E_1)$に対して巡回性
>
>    $$
>    \operatorname{tr}(D C) = \operatorname{tr}(C D)
>    $$
>
>    が成り立つ。
> 2. **ヒルベルト＝シュミット内積の性質**：任意の正規直交基底$(v_1, \dots, v_m)$に対し
>
>    $$
>    \langle C, C' \rangle_{\mathrm{HS}} = \sum_{a=1}^m \langle C v_a, C' v_a \rangle_{E_2}
>    $$
>
>    が成り立ち、$\langle \cdot, \cdot \rangle_{\mathrm{HS}}$は$\operatorname{Hom}_{\mathbb{C}}(E_1, E_2)$上の第$1$変数反線形・第$2$変数線形の正定値エルミート内積を定める。とくにコーシー＝シュワルツの不等式
>
>    $$
>    \lvert \langle C, C' \rangle_{\mathrm{HS}} \rvert \le \lVert C \rVert_{\mathrm{HS}}\,\lVert C' \rVert_{\mathrm{HS}}
>    $$
>
>    が成り立つ。さらに$\lVert C^* \rVert_{\mathrm{HS}} = \lVert C \rVert_{\mathrm{HS}}$であり、任意のユニタリ同型$U_1\colon E'_1 \to E_1$と$U_2\colon E_2 \to E'_2$に対して$\lVert U_2 C \rVert_{\mathrm{HS}} = \lVert C U_1 \rVert_{\mathrm{HS}} = \lVert C \rVert_{\mathrm{HS}}$が成り立つ。
> 3. **直交射影の性質**：$U \subseteq E_1$の直交補空間を$U^\perp := \{y \in E_1 : \langle u, y \rangle_{E_1} = 0\ (\forall u \in U)\}$とおくと直交分解$E_1 = U \oplus U^\perp$が成り立ち、$P_U$は直交分解の$U$成分$x = u + u^\perp \mapsto u$に一致する（とくに基底に依らない）。また$P_U^2 = P_U = P_U^*$、$\lVert P_U \rVert_{\mathrm{HS}}^2 = \dim_{\mathbb{C}} U$が成り立ち、任意の部分空間$U \subseteq E_1$と$W \subseteq E_2$および$C \in \operatorname{Hom}_{\mathbb{C}}(E_1, E_2)$に対して
>
>    $$
>    \begin{aligned}
>    \lVert C P_U \rVert_{\mathrm{HS}} &\le \lVert C \rVert_{\mathrm{HS}}, \\
>    \lVert P_W C \rVert_{\mathrm{HS}} &\le \lVert C \rVert_{\mathrm{HS}}
>    \end{aligned}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $E_1$の正規直交基底$(v_1, \dots, v_m)$のもとで、任意の$x \in E_1$は$x = \sum_{a=1}^m \langle v_a, x \rangle_{E_1} v_a$と展開される。別の正規直交基底$(v'_1, \dots, v'_m)$をとると、各$a$について$L v_a = \sum_{b=1}^m \langle v'_b, L v_a \rangle_{E_1} v'_b$であり、随伴関係$\langle v_a, v'_b \rangle_{E_1} \langle v'_b, L v_a \rangle_{E_1} = \langle L^* v'_b, v_a \rangle_{E_1} \langle v_a, v'_b \rangle_{E_1}$と有限和の順序交換を用いれば

$$
\begin{aligned}
\sum_{a=1}^m \langle v_a, L v_a \rangle_{E_1}
&= \sum_{a=1}^m \sum_{b=1}^m \langle v_a, v'_b \rangle_{E_1} \langle v'_b, L v_a \rangle_{E_1} \\
&= \sum_{b=1}^m \sum_{a=1}^m \langle L^* v'_b, v_a \rangle_{E_1} \langle v_a, v'_b \rangle_{E_1} \\
&= \sum_{b=1}^m \langle L^* v'_b, v'_b \rangle_{E_1} \\
&= \sum_{b=1}^m \langle v'_b, L v'_b \rangle_{E_1}
\end{aligned}
$$

となり、基底独立性が従う。$\mathbb{C}$-線形性は各$a$の項$\langle v_a, (\alpha L_1 + \beta L_2) v_a \rangle_{E_1}$の第$2$変数線形性から従い、$\langle v_a, L^* v_a \rangle_{E_1} = \langle L v_a, v_a \rangle_{E_1} = \overline{\langle v_a, L v_a \rangle_{E_1}}$を足せば$\operatorname{tr}(L^*) = \overline{\operatorname{tr}(L)}$を得る。

巡回性については、$E_1, E_2$の正規直交基底$(v_1, \dots, v_m)$と$(w_1, \dots, w_n)$で$C v_a = \sum_{b=1}^n \langle w_b, C v_a \rangle_{E_2} w_b$を代入すると

$$
\begin{aligned}
\operatorname{tr}(D C)
&= \sum_{a=1}^m \langle v_a, D(C v_a) \rangle_{E_1} \\
&= \sum_{a=1}^m \sum_{b=1}^n \langle w_b, C v_a \rangle_{E_2} \langle v_a, D w_b \rangle_{E_1} \\
&= \sum_{b=1}^n \sum_{a=1}^m \langle w_b, C v_a \rangle_{E_2} \langle D^* v_a, w_b \rangle_{E_2} \\
&= \sum_{b=1}^n \left\langle w_b,\ C\left(\sum_{a=1}^m \langle v_a, D w_b \rangle_{E_1} v_a\right)\right\rangle_{E_2} \\
&= \sum_{b=1}^n \langle w_b, C(D w_b) \rangle_{E_2} \\
&= \operatorname{tr}(C D)
\end{aligned}
$$

となり、$\operatorname{tr}(D C) = \operatorname{tr}(C D)$が示される。

**(2)** 随伴の定義より$\langle C, C' \rangle_{\mathrm{HS}}$は各基底ベクトルでの像の内積和になる：

$$
\langle C, C' \rangle_{\mathrm{HS}}
= \sum_{a=1}^m \langle v_a, C^* C' v_a \rangle_{E_1}
= \sum_{a=1}^m \langle C v_a, C' v_a \rangle_{E_2}.
$$

これにより第$1$変数反線形性・第$2$変数線形性・エルミート対称性$\overline{\langle C, C' \rangle_{\mathrm{HS}}} = \langle C', C \rangle_{\mathrm{HS}}$が従う。また$\langle C, C \rangle_{\mathrm{HS}} = \sum_{a=1}^m \lVert C v_a \rVert_{E_2}^2 \ge 0$であり、$\langle C, C \rangle_{\mathrm{HS}} = 0$ならすべての$a$で$C v_a = 0$ゆえ$C = 0$となる。

コーシー＝シュワルツの不等式は、$C' = 0$のとき両辺$0$で成り立つ。$C' \ne 0$のときはベクトル$Z := C - \frac{\langle C', C \rangle_{\mathrm{HS}}}{\lVert C' \rVert_{\mathrm{HS}}^2} C'$に対して内積を展開すると、

$$
0 \le \langle Z, Z \rangle_{\mathrm{HS}}
= \lVert C \rVert_{\mathrm{HS}}^2 - \frac{\lvert\langle C', C \rangle_{\mathrm{HS}}\rvert^2}{\lVert C' \rVert_{\mathrm{HS}}^2}
$$

となるため、移項して平方根をとれば従う。

さらに(1)の巡回性から$\operatorname{tr}\bigl((C^*)^* C^*\bigr) = \operatorname{tr}(C C^*) = \operatorname{tr}(C^* C)$ゆえ$\lVert C^* \rVert_{\mathrm{HS}} = \lVert C \rVert_{\mathrm{HS}}$である。ユニタリ同型$U_1, U_2$に対しても$U_2^* U_2 = \operatorname{id}_{E_2}$と$U_1 U_1^* = \operatorname{id}_{E_1}$および巡回性から

$$
\begin{aligned}
\lVert U_2 C \rVert_{\mathrm{HS}}^2
&= \operatorname{tr}(C^* U_2^* U_2 C) = \operatorname{tr}(C^* C) = \lVert C \rVert_{\mathrm{HS}}^2, \\
\lVert C U_1 \rVert_{\mathrm{HS}}^2
&= \operatorname{tr}(U_1^* C^* C U_1) = \operatorname{tr}(C^* C U_1 U_1^*) = \operatorname{tr}(C^* C) = \lVert C \rVert_{\mathrm{HS}}^2
\end{aligned}
$$

となる。

**(3)** $U = \{0\}$のときは$U^\perp = E_1$と$P_{\{0\}} = 0$より直ちに成り立つ。$k = \dim_{\mathbb{C}} U \ge 1$のとき、$U$の正規直交基底$(e_1, \dots, e_k)$を固定すると、任意の$x \in E_1$に対して$u := P_U x \in U$、$u^\perp := x - u$とおけば各$a$で$\langle e_a, u^\perp \rangle_{E_1} = \langle e_a, x \rangle_{E_1} - \langle e_a, x \rangle_{E_1} = 0$ゆえ$u^\perp \in U^\perp$となる。もし$x = u' + y'$（$u' \in U,\ y' \in U^\perp$）とも分解されれば$u - u' = y' - u^\perp \in U \cap U^\perp = \{0\}$より$u = u'$かつ$u^\perp = y'$と一意に決まり、$P_U x = u$が基底に依らないことが分かる。さらに$U^\perp$の正規直交基底$(e_{k+1}, \dots, e_m)$を補えば$(e_1, \dots, e_m)$は$E_1$の正規直交基底をなす。

任意の$x = u_1 + y_1,\ x' = u_2 + y_2 \in U \oplus U^\perp$に対して$P_U^2 x = P_U u_1 = u_1 = P_U x$であり、$\langle P_U x, x' \rangle_{E_1} = \langle u_1, u_2 \rangle_{E_1} = \langle x, P_U x' \rangle_{E_1}$より$P_U^* = P_U$である。基底$(e_1, \dots, e_m)$で計算すると$P_U e_a$は$1 \le a \le k$で$e_a$、$k < a \le m$で$0$ゆえ

$$
\begin{aligned}
\lVert P_U \rVert_{\mathrm{HS}}^2 &= \sum_{a=1}^m \lVert P_U e_a \rVert_{E_1}^2 = \sum_{a=1}^k 1 = k = \dim_{\mathbb{C}} U, \\
\lVert C P_U \rVert_{\mathrm{HS}}^2 &= \sum_{a=1}^k \lVert C e_a \rVert_{E_2}^2 \le \sum_{a=1}^m \lVert C e_a \rVert_{E_2}^2 = \lVert C \rVert_{\mathrm{HS}}^2
\end{aligned}
$$

を得る。さらに$W \subseteq E_2$に対しても随伴不変性から$\lVert P_W C \rVert_{\mathrm{HS}} = \lVert (P_W C)^* \rVert_{\mathrm{HS}} = \lVert C^* P_W \rVert_{\mathrm{HS}} \le \lVert C^* \rVert_{\mathrm{HS}} = \lVert C \rVert_{\mathrm{HS}}$が成り立つ。$\blacksquare$

冒頭で触れた有限次元の模型$V = \mathbb{C}^2 \to \mathcal{H} = \mathbb{C}^5$（次元$d_X := \dim_{\mathbb{C}} V = 2$、$d_T := \dim_{\mathbb{C}} \mathcal{H} = 5$、$B v_0 = u_0,\ B v_1 = u_1,\ G = \mathbb{Z}/5\mathbb{Z},\ \rho(h) u_j = u_{j + h \bmod 5}$）でこの補題の量を実際に手計算しておこう。随伴写像$B^*\colon \mathcal{H} \to V$は$\langle B^* u_j, v_a \rangle_V = \langle u_j, B v_a \rangle_{\mathcal{H}}$（$a \in \{0, 1\},\ 0 \le j \le 4$）から$B^* u_0 = v_0$、$B^* u_1 = v_1$、$B^* u_2 = B^* u_3 = B^* u_4 = 0$と求まる。

そこで$h \in \{0, 1, 2, 3, 4\}$ごとに合成$B^* \rho(h) B\colon V \to V$を基底$v_0, v_1$上で計算すると、$\rho(h) B v_0 = u_h$、$\rho(h) B v_1 = u_{1 + h \bmod 5}$となるため次の表のようになる。

| $h \in \mathbb{Z}/5\mathbb{Z}$ | $(B^* \rho(h) B) v_0$ | $(B^* \rho(h) B) v_1$ | $\lVert B^* \rho(h) B \rVert_{\mathrm{HS}}^2$ |
| :--- | :--- | :--- | :--- |
| $0$ | $v_0$ | $v_1$ | $1 + 1 = 2$ |
| $1$ | $v_1$ | $0$ | $1 + 0 = 1$ |
| $2$ | $0$ | $0$ | $0$ |
| $3$ | $0$ | $0$ | $0$ |
| $4$ | $0$ | $v_0$ | $0 + 1 = 1$ |

これより総和は$\sum_{h \in G} \lVert B^* \rho(h) B \rVert_{\mathrm{HS}}^2 = 2 + 1 + 0 + 0 + 1 = 4$、群平均は$\frac{4}{5}$であり、$d_X^2 / d_T = 2^2 / 5 = \frac{4}{5}$に一致する。なお$h = 2, 3$では$\lVert B^* \rho(h) B \rVert_{\mathrm{HS}}^2 = 0$であり、冒頭で$W_1 = \operatorname{span}_{\mathbb{C}}\{u_0, u_1\}$に重ねて$5$次元を張り切った平行移動$h = 2, 3$が、元の像と直交して重なりゼロになっている様子が数値で見て取れる。

---

<a id="sec-53-2"></a>
## §53.2 良い型への射影と一次評価

::: prereq
### 有限体の乗法群の巡回性とフロベニウス軌道 | <!--ref:finite-fields#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref-->・<!--ref:frobenius-orbits#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref-->
有限体の乗法群$\mathbb{F}_q^\times$の巡回性と位数$q - 1$の元の存在、および既約多項式とフロベニウス軌道の対応。

### 許容データの尺度と分解素数 | <!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-51-3|定理 {n}.3-->[定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->
十分大きな自然数$x$に対する許容データの存在と、尺度$q_2, b$および分解素数対$p_0, p_1$の条件。

### 出発形式空間とポアンカレ写像 | <!--ref:seesaw-theta-chains#sec-52-4|第{n}章 §{n}.4-->[第52章 §52.4](./ch52-theta-lifts-and-seesaw-duality.md#sec-52-4)<!--/ref-->・<!--ref:seesaw-theta-chains#sec-52-5|§{n}.5-->[§52.5](./ch52-theta-lifts-and-seesaw-duality.md#sec-52-5)<!--/ref-->
出発形式空間$\mathcal{A}_0(X_0)$、分岐出発形式空間$\mathcal{A}_0^{\mathrm{ram}}(X_0)$、主レベル離散系列空間$\mathcal{P}(Y_0)$、およびポアンカレ写像$\Pi$。

### ヒルベルト＝シュミット・ノルムと直交射影 | <!--ref:theta-lifts#def-53-1|§{n}.1 定義 {n}.1-->[§53.1 定義 53.1](#def-53-1)<!--/ref-->・<!--ref:theta-lifts#lem-53-1|補題 {n}.1-->[補題 53.1](#lem-53-1)<!--/ref-->
ヒルベルト＝シュミット・ノルム、直交射影の性質、およびユニタリ同型による不変性。
:::

本節では、下段$Y_0$の主レベル離散系列空間から中心直交射影$e_0$によって良い型の目標空間$\mathcal{H}_0$を切り出し、尺度付きポアンカレ写像$B$に対する部分空間ごとの一次評価を文献の結果として定式化する。

<!--ref:behrend-iwasawa-tower#thm-51-3|第{n}章 定理 {n}.3-->[第51章 定理 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#thm-51-3)<!--/ref-->および<!--ref:seesaw-theta-chains#sec-52-4|第{n}章 §{n}.4-->[第52章 §52.4](./ch52-theta-lifts-and-seesaw-duality.md#sec-52-4)<!--/ref-->で定めた十分大きな自然数$x$における許容データ$D$（`[Ser26]`の`New.Data`）を固定する。これに伴い、合成数$q_2 := (q_0 d)^{s + 6}$に対して$p_0 \equiv p_1 \equiv 1 \pmod{q_2^2}$を満たす分解素数$p_0, p_1$、その積の分解$M = p_0 p_1 = \alpha\overline{\alpha}$を与える虚$2$次体整数環$\mathcal{O}_K$の元$\pi_M = \alpha$、および誤差を制御する正整数$b$（以下$b^2 \ge 72$の領域で用いる）が定まる。

各$i \in \{0, 1\}$について、$\pi_M$により選んだ$p_i$上の$f = \#\Phi$個の素点$w$（計$2f$個の素点）では、$p_i$が$E$で完全分解するため剰余体$\mathbb{F}_w$は位数$p_i$そのものの有限体である（`[Ser26]`の`New.Data.q_eq_levelPrime`）。この$2f$個の素点$w$にわたる直積有限群を

$$
G := \prod_{w} \mathrm{GL}_r(\mathbb{F}_w)
$$

とおく（`[Ser26]`の`chosenGL`）。

出発側の空間の取り方を確認しよう。<!--ref:seesaw-theta-chains#sec-52-4|第{n}章 §{n}.4-->[第52章 §52.4](./ch52-theta-lifts-and-seesaw-duality.md#sec-52-4)<!--/ref-->および<!--ref:seesaw-theta-chains#lem-52-1|補題 {n}.1-->[補題 52.1](./ch52-theta-lifts-and-seesaw-duality.md#lem-52-1)<!--/ref-->の通り、テータリフト鎖のシーソー恒等式が成り立つのは分岐出発形式の空間$S := \mathcal{A}_0^{\mathrm{ram}}(X_0)$（`ramifiedSourceForms`）の上である。ところが最初から$S$だけに狭めると二重剰余類とベッセル座標の直積構造が崩れるため、まず全出発形式空間$V := \mathcal{A}_0(X_0)$（`SourceForm`、次元$d_X := \dim_{\mathbb{C}} V > 0$）の上で平行移動像の広がりを示し、<!--ref:theta-lifts#sec-53-6|§{n}.6-->[§53.6](#sec-53-6)<!--/ref-->で$S$へ制限を戻す。

一方、下段$Y_0$は不定値エルミート空間であるため、主レベル離散系列空間$\mathcal{H} := \mathcal{P}(Y_0)$（`principalForms`）の正定値エルミート内積は<!--ch:algebraic-automorphic-forms-->[第49章](./ch49-definite-unitary-and-algebraic-modular-forms.md)<!--/ch-->の質量重み付き有限和ではなく、<!--ref:seesaw-theta-chains#sec-52-5|第{n}章 §{n}.5-->[第52章 §52.5](./ch52-theta-lifts-and-seesaw-duality.md#sec-52-5)<!--/ref-->で導入した商空間上の積分（第$1$変数反線形・第$2$変数線形）で定まる。群$G$はこの内積に関してユニタリ表現$\rho\colon G \to \mathrm{U}(\mathcal{H})$として作用する。

空間$\mathcal{H}$全体の中から一次評価が成り立つ良い部分を切り出すため、`[Ser26]`では`New.IsLabel`、`New.goodTuples`、`New.Data.goodTupleFamilies`により、グリーンの指標対応のもとで多項式ラベルで表される$\mathrm{GL}_r(\mathbb{F}_w)$の既約表現の対象部分族を整理し、各$i \in \{0, 1\}$で次の$2$条件をともに満たすラベル組だけを**良い型**として選び出す：

- 選んだ$p_i$上の$f$個の素点$w$のすべてにおいて、ラベルは$\mathbb{F}_w$上の$r$次モニック無平方多項式であり、定数項が非零で、かつ$\mathbb{F}_w$内の$1$の$q_2$乗根を根にもたない。
- 選んだ$p_i$上の$f$個の素点$w$の少なくとも$1$つにおいて、ラベルは$\mathbb{F}_w$上の$r$次原始多項式である。すなわち$\mathbb{F}_w$上既約であり、その根が位数$p_i^r$の$r$次拡大体の乗法群（<!--ref:finite-fields#lem-27-2|第{n}章 補題 {n}.2-->[第27章 補題 27.2](./ch27-polynomial-rings-and-finite-fields.md#lem-27-2)<!--/ref-->・<!--ref:frobenius-orbits#thm-28-1|第{n}章 定理 {n}.1-->[第28章 定理 28.1](./ch28-frobenius-orbits.md#thm-28-1)<!--/ref-->）において最大の乗法位数$p_i^r - 1$をもつ。

この良い型の組に対応する互いに直交する中心冪等元の和<!--mn:mn-53-1-->を作用させることで、`[Ser26]`の`New.Data.e₀`と`New.Data.isCentralProj_e₀`が定める直交射影作用素$e_0\colon \mathcal{H} \to \mathcal{H}$が得られる。

::: margin mn-53-1 | 中心冪等元による直交射影 | 互いに直交する中心冪等元の和
有限群$G$の既約指標$\chi$に対し、群環$\mathbb{C}[G]$の元$\frac{\chi(1)}{\#G}\sum_{g \in G}\chi(g^{-1})g$は指標の直交関係から中心冪等元となり、異なる既約指標同士の積は$0$になります。`[Ser26]`では各良い型に対応する積冪等元`tupleIdem`を足し合わせた作用として$e_0$を構成し、エルミート射影性と群作用との可換性が保証されます。
:::

ここで「中心」とは群環$\mathbb{C}[G]$の表現像に関する可換性を意味し、$e_0$はすべての群元$h \in G$に対する作用$\rho(h)$および群環$\mathbb{C}[G]$の像と可換である（$\operatorname{End}_{\mathbb{C}}(\mathcal{H})$全体と可換なわけではない）。

次に、類とベッセル座標の標準エルミート空間$V_{\mathrm{coord}}$と$V$の間の線形同型$\Phi_{\mathrm{coord}}\colon V \xrightarrow{\sim} V_{\mathrm{coord}}$（`[Ser26]`の`New.Data.sourceFormCoords`）を用いて$V_{\mathrm{coord}}$の標準内積を$V$へ引き戻し、これと良い型の目標空間（`targetForms`）、尺度付きポアンカレ写像（`New.Data.scaledPoincare`）、および平行移動ポアンカレ写像（`goodPoincare`）を定める（写像$B$と定理Bは区別する）。

<a id="def-53-2"></a>
> **定義 53.2（良い型の目標空間・尺度付きポアンカレ写像$B$と平行移動写像$F_h$）**
> 十分大きな自然数$x$における許容データ$D$に対し、$V := \mathcal{A}_0(X_0)$（次元$d_X := \dim_{\mathbb{C}} V > 0$）、$\mathcal{H} := \mathcal{P}(Y_0)$、群$G = \prod_w \mathrm{GL}_r(\mathbb{F}_w)$とそのユニタリ表現$\rho\colon G \to \mathrm{U}(\mathcal{H})$をとる。
>
> 1. **中心直交射影と目標空間**：上記の直交射影$e_0\colon \mathcal{H} \to \mathcal{H}$は$e_0^2 = e_0 = e_0^*$かつすべての$h \in G$で$e_0 \rho(h) = \rho(h) e_0$を満たし、その像と次元を
>
>    $$
>    \begin{aligned}
>    \mathcal{H}_0 &:= e_0(\mathcal{H}) \subseteq \mathcal{H}, \\
>    d_T &:= \dim_{\mathbb{C}} \mathcal{H}_0
>    \end{aligned}
>    $$
>
>    とおいて$\mathcal{H}_0$を良い型の**目標形式空間**という。
> 2. **尺度付きポアンカレ写像$B$**：<!--ref:seesaw-theta-chains#sec-52-5|第{n}章 §{n}.5-->[第52章 §52.5](./ch52-theta-lifts-and-seesaw-duality.md#sec-52-5)<!--/ref-->で定めた選んだ組$(t_0, g)$に付随するポアンカレ写像を$\Pi\colon V \to \mathcal{H}$とし、線形同型$\Phi_{\mathrm{coord}}\colon V \xrightarrow{\sim} V_{\mathrm{coord}}$によって$V$に$V_{\mathrm{coord}}$の標準エルミート内積を引き戻す。主レベルの体積因子$\operatorname{vol}(J) > 0$およびユニポテント部分の余体積$\nu > 0$を用いて、**尺度付きポアンカレ写像**を
>
>    $$
>    B := (\operatorname{vol}(J)\,\nu)^{-1/2}\,(\Pi \circ \Phi_{\mathrm{coord}}^{-1}) \colon V_{\mathrm{coord}} \to \mathcal{H}
>    $$
>
>    で定める（引き戻し内積のもとで$\Phi_{\mathrm{coord}}$により$V$と$V_{\mathrm{coord}}$を同一視するとき、$B\colon V \to \mathcal{H}$とも書く）。
> 3. **平行移動ポアンカレ写像$F_h$**：各群元$h \in G$に対し、平行移動と良い型への射影を施した写像を
>
>    $$
>    F_h := (\#G)\,e_0 \rho(h) \Pi \colon V \to \mathcal{H}_0
>    $$
>
>    で定める。

<!--ref:lattice-theta-poincare#thm-47-4|第{n}章 定理 {n}.4-->[第47章 定理 47.4](./ch47-lattice-theta-and-poincare-series.md#thm-47-4)<!--/ref-->では、$\mathrm{SL}_2(\mathbb{Z})$上のポアンカレ級数を基本領域から縦帯へ開展することでフーリエ係数を抽出した。ここでも同様にポアンカレ写像$\Pi$の開展と局所ベッセル関数の解析を用いることで、良い型の目標空間の正次元性と任意の部分空間$U \subseteq V$に対する一次評価が得られる。

この保型形式固有の解析的評価は本書では証明を省き、ルーク・サーナウらの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)において、目標空間が正次元$d_T > 0$をもつことを保証する`Reduction/ShortAndEnough`の`targetDim_pos`と、任意の部分空間$U \subseteq V$に対する一次評価を与える`Spanning/SecondMoment/SpanningTheorem`の宣言`New.Data.isNearIsometry_e₀_comp_scaledPoincare`を文献の結果として用いる。これらは許容データ$D$（`New.Data`）のもとで成立し、後の<!--ref:theta-lifts#thm-53-3|§{n}.4 定理 {n}.3-->[§53.4 定理 53.3](#thm-53-3)<!--/ref-->以降の有限次元線形代数による導出とは明確に区別する。

<a id="thm-53-1"></a>
> **定理 53.1（尺度付きポアンカレ写像の部分空間一次評価）**
> 十分大きな自然数$x$における許容データ$D$のもとで、良い型の目標空間は正次元$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$をもつ。さらに任意の部分空間$U \subseteq V$とその直交射影$P_U\colon V \to V$に対して
>
> $$
> \lVert e_0 B P_U \rVert_{\mathrm{HS}}^2 \ge \dim_{\mathbb{C}} U - 5 b^{-4}\,d_X
> \tag{53.1}
> $$
>
> が成り立つ。

式`(53.1)`は下界のみを与える評価であり、すべての単位ベクトル$v \in V$に対して$\lVert e_0 B v \rVert_{\mathcal{H}}^2 \approx 1$が成り立つという点ごとの評価ではない。実際、$1$次元部分空間$U = \mathbb{C} v$に対しては、$d_X$が$b^4$より大きければ右辺$1 - 5 b^{-4} d_X$が負になるため、$e_0 B v = 0$となる非零ベクトル$v$があっても式`(53.1)`と矛盾しない。

その代わり、式`(53.1)`は**すべての部分空間$U \subseteq V$に対して一様な誤差項$5 b^{-4} d_X$だけで下界を与える**。たとえば核$U := \ker(e_0 B)$に適用すると左辺は$0$になるから、

$$
0 \ge \dim_{\mathbb{C}} \ker(e_0 B) - 5 b^{-4}\,d_X
$$

より$\dim_{\mathbb{C}} \ker(e_0 B) \le 5 b^{-4} d_X$が従う（逆に$U = V$全体の式`(53.1)`だけを仮定しても核が$V$のほとんどを占める反例が作れることは<!--ex:theta-lifts#exr-53-2|問題 {n}.2-->[問題 53.2](../exercises/ex53.md#exr-53-2)<!--/ex-->で確かめる）。

同様に、$\dim_{\mathbb{C}} U \ge d_X / 2$を満たす部分空間$U \subseteq V$では$d_X \le 2\dim_{\mathbb{C}} U$ゆえ、式`(53.1)`から

$$
\lVert e_0 B P_U \rVert_{\mathrm{HS}}^2
\ge \dim_{\mathbb{C}} U - 10 b^{-4}\dim_{\mathbb{C}} U
= (1 - 10 b^{-4})\dim_{\mathbb{C}} U
$$

が従う。次節以降ではこの一次評価を二次モーメント上界（誤差$\varepsilon$）と結合し、残り割合$\delta = 1 - \frac{\dim_{\mathbb{C}} W}{d_T} > 3\varepsilon$を満たす部分空間$W \subseteq \mathcal{H}_0$から外へ出る成分をもつ平行移動$h \in G$を取り出す。

---

<a id="sec-53-3"></a>
## §53.3 二次モーメント上界と質量の消去

::: prereq
### 総定値ユニタリ群の二重剰余類と重み | <!--ref:algebraic-automorphic-forms#thm-49-3|第{n}章 定理 {n}.3-->[第49章 定理 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-3)<!--/ref-->
安定化群位数の逆数を重みとする有限類和と、属の質量の定義の考え方。

### ヒルベルト＝シュミット・ノルム | <!--ref:theta-lifts#def-53-1|§{n}.1 定義 {n}.1-->[§53.1 定義 53.1](#def-53-1)<!--/ref-->
トレースとヒルベルト＝シュミット・ノルムの定義。

### 尺度付きポアンカレ写像と一次評価 | <!--ref:theta-lifts#def-53-2|§{n}.2 定義 {n}.2-->[§53.2 定義 53.2](#def-53-2)<!--/ref-->・<!--ref:theta-lifts#thm-53-1|定理 {n}.1-->[定理 53.1](#thm-53-1)<!--/ref-->
尺度付きポアンカレ写像$B$、$d_T > 0$、および一次評価`(53.1)`。
:::

本節では、`[Ser26]`が与える二次モーメント上界と目標次元上界を組み合わせ、両式に共通して現れる無限素点の形式次数と標準格子の属の質量を消去して正規化二次モーメント評価を導く。

<!--ref:theta-lifts#thm-53-1|§{n}.2 定理 {n}.1-->[§53.2 定理 53.1](#thm-53-1)<!--/ref-->だけでは、平行移動した写像$e_0 \rho(h) B$の像が$h \in G$を変えても同じ部分空間の中ばかりに向いてしまう可能性を排除できない。実際、$d_X < d_T$、$e_0 = \operatorname{id}_{\mathcal{H}}$とし、$B\colon V \to \mathcal{H}$を等長埋め込み、$G$の作用を自明表現$\rho(h) = \operatorname{id}_{\mathcal{H}}$にとれば、一次評価`(53.1)`は誤差$0$で成り立つものの、すべての平行移動像の和は$B(V)$（次元$d_X < d_T$）のまま広がらない（<!--ex:theta-lifts#exr-53-3|問題 {n}.3-->[問題 53.3](../exercises/ex53.md#exr-53-3)<!--/ex-->）。

そこで、異なる平行移動の像が平均してどれだけ重なっているかを測る**二次モーメント**$\sum_{h \in G} \lVert B^* \rho(h) B \rVert_{\mathrm{HS}}^2$を上から抑える。本書では、ポアンカレ級数の開展・局所ベッセル関数・ポアソン和公式および総定値側への重複度比較から得られるこの上界と目標次元上界について、ルーク・サーナウらの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（`Spanning/SecondMoment/SpanningTheorem`の宣言`sum_hilbertSchmidtNorm_scaledPoincare_sq_le`と`targetDim_le_card_mul_besselDegree_mul_mass`）を文献の結果として用いる。

この$2$式には次の著しい構造がある。第$1$に、二次モーメント和の被加項$\lVert B^* \rho(h) B \rVert_{\mathrm{HS}}^2$には中心射影$e_0$が入らないため、群環の射影を計算に巻き込まずに評価できる。第$2$に、両式に現れる無限素点での形式次数の積$\operatorname{deg} > 0$と、<!--ref:algebraic-automorphic-forms#thm-49-3|第{n}章 定理 {n}.3-->[第49章 定理 49.3](./ch49-definite-unitary-and-algebraic-modular-forms.md#thm-49-3)<!--/ref-->と同じ考え方で安定化群位数の逆数和として定まる標準エルミート格子の属の質量$\operatorname{mass}(E, r) > 0$は、質量の具体値を用いずに$2$式を掛け合わせるだけで消去できる。

<a id="thm-53-2"></a>
> **定理 53.2（二次モーメント上界・目標次元上界と質量因子の消去）**
> 十分大きな自然数$x$における許容データ$D$のもとで、定義 53.2 の$B$、$G$、$d_X$、$d_T > 0$および無限素点での形式次数の積$\operatorname{deg} > 0$、標準格子の属の質量$\operatorname{mass}(E, r) > 0$について次が成り立つ。
>
> 1. **保型二次モーメント上界と目標次元上界**：
>
>    $$
>    \begin{aligned}
>    \sum_{h \in G} \lVert B^* \rho(h) B \rVert_{\mathrm{HS}}^2
>    &\le \frac{(1 + 9 b^{-4})\,d_X^2}{\operatorname{deg} \cdot \operatorname{mass}(E, r)}, \\
>    0 < d_T &\le (\#G)\,\operatorname{deg} \cdot \operatorname{mass}(E, r)
>    \end{aligned}
>    $$
>
>    が成り立つ。
> 2. **質量因子の消去と誤差$\varepsilon$の整理**：上$2$式から正の因子$\operatorname{deg} \cdot \operatorname{mass}(E, r)$を消去すると、群平均による正規化二次モーメント評価
>
>    $$
>    d_T \cdot \frac{1}{\#G}\sum_{h \in G} \lVert B^* \rho(h) B \rVert_{\mathrm{HS}}^2 \le (1 + 9 b^{-4})\,d_X^2
>    \tag{53.2}
>    $$
>
>    が得られる。とくに$b^2 \ge 72$のとき$\varepsilon := (8 b^2)^{-1}$とおくと$0 < \varepsilon \le \frac{1}{576} < \frac{1}{16}$かつ$5 b^{-4} \le 9 b^{-4} \le \varepsilon$が成り立ち、式`(53.1)`と式`(53.2)`からそれぞれ
>
>    $$
>    \begin{aligned}
>    \lVert e_0 B P_U \rVert_{\mathrm{HS}}^2 &\ge \dim_{\mathbb{C}} U - \varepsilon\,d_X \qquad (\forall U \subseteq V), \\
>    d_T \cdot \frac{1}{\#G}\sum_{h \in G} \lVert B^* \rho(h) B \rVert_{\mathrm{HS}}^2 &\le (1 + \varepsilon)\,d_X^2
>    \end{aligned}
>    $$
>
>    が同時に成り立つ。

**証明.** **(1)**は`[Ser26]`の上記$2$定理による。**(2)**を示すため、非負実数$M_{\mathrm{avg}} := \frac{1}{\#G}\sum_{h \in G}\lVert B^* \rho(h) B \rVert_{\mathrm{HS}}^2 \ge 0$とおく。(1)の第$1$式の両辺を$\#G \ge 1$で割り、正の数$\operatorname{deg} \cdot \operatorname{mass}(E, r) > 0$を用いて第$2$式$0 < d_T \le (\#G)\,\operatorname{deg} \cdot \operatorname{mass}(E, r)$と辺々掛け合わせると、

$$
\begin{aligned}
d_T M_{\mathrm{avg}}
&\le \bigl((\#G)\,\operatorname{deg} \cdot \operatorname{mass}(E, r)\bigr)\,\frac{(1 + 9 b^{-4})\,d_X^2}{(\#G)\,\operatorname{deg} \cdot \operatorname{mass}(E, r)} \\
&= (1 + 9 b^{-4})\,d_X^2
\end{aligned}
$$

となり式`(53.2)`が得られる。

続いて$b^2 \ge 72$のとき$\varepsilon = \frac{1}{8 b^2}$とおくと、$8 b^2 \ge 576 > 16$ゆえ$0 < \varepsilon \le \frac{1}{576} < \frac{1}{16}$である。さらに$b^2 \ge 72$より

$$
9 b^{-4} = \frac{9}{b^4} = \frac{72}{b^2} \cdot \frac{1}{8 b^2} \le 1 \cdot \varepsilon = \varepsilon
$$

であり、$5 b^{-4} \le 9 b^{-4} \le \varepsilon$が成り立つ。これを式`(53.1)`と式`(53.2)`の誤差項へ代入すれば所望の$2$式を得る。$\blacksquare$

---

<a id="sec-53-4"></a>
## §53.4 平均作用素と逆像の次元評価

::: prereq
### エルミート内積と随伴の合成則 | <!--ref:seesaw-theta-chains#def-52-1|第{n}章 定義 {n}.1-->[第52章 定義 52.1](./ch52-theta-lifts-and-seesaw-duality.md#def-52-1)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-52-1|定理 {n}.1-->[定理 52.1](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-1)<!--/ref-->
第$1$変数反線形・第$2$変数線形の有限次元内積と、合成に対する随伴$(C_2 C_1)^* = C_1^* C_2^*$の法則。

### トレース巡回性・コーシー＝シュワルツと直交射影 | <!--ref:theta-lifts#def-53-1|§{n}.1 定義 {n}.1-->[§53.1 定義 53.1](#def-53-1)<!--/ref-->・<!--ref:theta-lifts#lem-53-1|補題 {n}.1-->[補題 53.1](#lem-53-1)<!--/ref-->
トレースの基底不変性・巡回性$\operatorname{tr}(DC) = \operatorname{tr}(CD)$、コーシー＝シュワルツの不等式、ユニタリ不変性、直交射影の収縮性。

### 誤差$\varepsilon$による一次評価と正規化二次モーメント評価 | <!--ref:theta-lifts#def-53-2|§{n}.2 定義 {n}.2-->[§53.2 定義 53.2](#def-53-2)<!--/ref-->・<!--ref:theta-lifts#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](#thm-53-2)<!--/ref-->
中心直交射影$e_0$、尺度付きポアンカレ写像$B$、および誤差$\varepsilon = (8 b^2)^{-1}$での一次評価・二次モーメント評価。
:::

本節では、一般の有限次元複素内積空間上で平行移動の平均作用素を構成し、任意の部分空間$W \subseteq \mathcal{H}_0$に対する逆像の次元を上から抑える平行移動$h \in G$の存在を証明する。

定理 53.2 (2)の$2$つの不等式からは、この逆像評価と次節の貪欲法の間に限り、保型形式の個別構造を用いずに有限次元複素内積空間と有限群のユニタリ表現の線形代数だけで議論を進められる（後の<!--ref:theta-lifts#sec-53-6|§{n}.6-->[§53.6](#sec-53-6)<!--/ref-->の分岐部分空間への制限では再び文献の余次元評価を用いる）。以下の定理は[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Spanning/SecondMoment/FewTranslates`における`New.isSpread_of_second_moment`に対応する。

証明の鍵は、有限群$G$にわたる平均作用素$A \in \operatorname{End}_{\mathbb{C}}(\mathcal{H})$を定義することにある。トレースの巡回性と相対変数$g = h^{-1} h'$の変換によって、$\lVert A \rVert_{\mathrm{HS}}^2$はちょうど二次モーメント平均$\frac{1}{\#G}\sum_{g \in G}\lVert B^* \rho(g) B \rVert_{\mathrm{HS}}^2$に等しくなる。すると任意の$W \subseteq \mathcal{H}_0$について、射影写像$P_W \rho(h) B$のヒルベルト＝シュミット・**ノルムの二乗**の群平均が内積$\langle P_W, A \rangle_{\mathrm{HS}}$に一致するため、補題 53.1 (2)のコーシー＝シュワルツの不等式によって上界が得られる。

<a id="thm-53-3"></a>
> **定理 53.3（二次モーメントからの逆像次元評価）**
> 有限次元複素内積空間$V$（$d_X := \dim_{\mathbb{C}} V > 0$）、$\mathcal{H}$、有限群$G$のユニタリ表現$\rho\colon G \to \mathrm{U}(\mathcal{H})$、すべての$h \in G$に対して$\rho(h)$と可換な直交射影$e_0\colon \mathcal{H} \to \mathcal{H}$（$\mathcal{H}_0 := e_0(\mathcal{H})$、$d_T := \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）、線形写像$B\colon V \to \mathcal{H}$、および実数$\varepsilon \ge 0$が次の$2$条件を満たすとする：
> - 任意の部分空間$U \subseteq V$に対して$\lVert e_0 B P_U \rVert_{\mathrm{HS}}^2 \ge \dim_{\mathbb{C}} U - \varepsilon\,d_X$、
> - $d_T \cdot \frac{1}{\#G}\sum_{h \in G} \lVert B^* \rho(h) B \rVert_{\mathrm{HS}}^2 \le (1 + \varepsilon)\,d_X^2$。
>
> このとき次が成り立つ。
>
> 1. **逆像部分空間の次元上界**：任意の部分空間$W \subseteq \mathcal{H}_0$に対して$\alpha := \frac{\dim_{\mathbb{C}} W}{d_T} \in [0, 1]$とおくと、ある$h \in G$が存在して逆像部分空間$U := (e_0 \rho(h) B)^{-1}(W) := \{v \in V : e_0 \rho(h) B v \in W\}$が
>
>    $$
>    \dim_{\mathbb{C}} U \le \frac{1 + \alpha + 3\varepsilon}{2}\,d_X
>    \tag{53.3}
>    $$
>
>    を満たす。
> 2. **座標同型と非零定数倍のもとでの保存**：別の有限次元ベクトル空間$V_0$からの線形同型$\Phi_{\mathrm{coord}}\colon V_0 \xrightarrow{\sim} V$と非零定数$c \in \mathbb{C}^\times$によって$F_h := c\,(e_0 \rho(h) B) \circ \Phi_{\mathrm{coord}}\colon V_0 \to \mathcal{H}_0$（$h \in G$）を定めるとき、任意の部分空間$W \subseteq \mathcal{H}_0$に対して(1)と同じ$h \in G$が$\dim_{\mathbb{C}} F_h^{-1}(W) = \dim_{\mathbb{C}} U \le \frac{1 + \alpha + 3\varepsilon}{2}\,d_X$を満たす。とくに十分大きな自然数$x$における許容データ$D$（$b^2 \ge 72$）のもとでは、定義 53.2 の写像$F_h = (\#G) e_0 \rho(h) \Pi$と$\varepsilon = (8 b^2)^{-1}$に対してこの評価が成り立つ。

**証明.** **(1)** 自己準同型$A \in \operatorname{End}_{\mathbb{C}}(\mathcal{H})$を

$$
A := \frac{1}{\#G}\sum_{h \in G} \rho(h) B B^* \rho(h)^*
$$

と定める。各$h \in G$について$(\rho(h) B B^* \rho(h)^*)^* = \rho(h) B B^* \rho(h)^*$ゆえ$A^* = A$であり、また任意の$z \in \mathcal{H}$に対し$\langle z, A z \rangle_{\mathcal{H}} = \frac{1}{\#G}\sum_{h \in G} \lVert B^* \rho(h)^* z \rVert_V^2 \ge 0$と非負の二乗和になるため、$A$は半正定値自己随伴作用素である（核をもち得る）。

まず$\lVert A \rVert_{\mathrm{HS}}^2 = \operatorname{tr}(A^* A) = \operatorname{tr}(A^2)$を展開する。和の線形性、$\rho$がユニタリ表現（$\rho(h)^* \rho(h') = \rho(h^{-1} h')$）であること、および<!--ref:theta-lifts#lem-53-1|§{n}.1 補題 {n}.1-->[§53.1 補題 53.1](#lem-53-1)<!--/ref--> (1)の巡回性を用いると、

$$
\begin{aligned}
\lVert A \rVert_{\mathrm{HS}}^2
&= \frac{1}{(\#G)^2} \sum_{h \in G} \sum_{h' \in G} \operatorname{tr}\bigl(\rho(h) B B^* \rho(h)^* \rho(h') B B^* \rho(h')^*\bigr) \\
&= \frac{1}{(\#G)^2} \sum_{h \in G} \sum_{h' \in G} \operatorname{tr}\bigl(B^* \rho(h)^* \rho(h') B B^* \rho(h')^* \rho(h) B\bigr) \\
&= \frac{1}{(\#G)^2} \sum_{h \in G} \sum_{h' \in G} \operatorname{tr}\bigl((B^* \rho(h^{-1} h') B) (B^* \rho(h^{-1} h') B)^*\bigr)
\end{aligned}
$$

となる。ここで$h \in G$を固定するごとに相対変数$g := h^{-1} h'$が$G$全体をちょうど$1$回ずつ動くため、補題 53.1 (2)の随伴不変性$\lVert C^* \rVert_{\mathrm{HS}} = \lVert C \rVert_{\mathrm{HS}}$も合わせて

$$
\begin{aligned}
\lVert A \rVert_{\mathrm{HS}}^2
&= \frac{1}{(\#G)^2} \sum_{h \in G} \sum_{g \in G} \lVert (B^* \rho(g) B)^* \rVert_{\mathrm{HS}}^2 \\
&= \frac{1}{\#G} \sum_{g \in G} \lVert B^* \rho(g) B \rVert_{\mathrm{HS}}^2
\end{aligned}
$$

が成り立つ。よって第$2$の仮定より$\lVert A \rVert_{\mathrm{HS}}^2 \le \frac{1 + \varepsilon}{d_T}\,d_X^2$を得る。

次に、任意の部分空間$W \subseteq \mathcal{H}_0$とその直交射影$P_W\colon \mathcal{H} \to \mathcal{H}$をとる。各$h \in G$で$P_W^* P_W = P_W^2 = P_W$（補題 53.1 (3)）と巡回性により

$$
\lVert P_W \rho(h) B \rVert_{\mathrm{HS}}^2
= \operatorname{tr}(B^* \rho(h)^* P_W \rho(h) B)
= \operatorname{tr}\bigl(P_W \rho(h) B B^* \rho(h)^*\bigr)
$$

が成り立つから、$h \in G$にわたって平均をとると$\langle P_W, A \rangle_{\mathrm{HS}} = \operatorname{tr}(P_W A) = \frac{1}{\#G}\sum_{h \in G} \lVert P_W \rho(h) B \rVert_{\mathrm{HS}}^2$は二乗ノルムの平均として実非負になる。ここで補題 53.1 (2), (3)より$\lVert P_W \rVert_{\mathrm{HS}}^2 = \dim_{\mathbb{C}} W = \alpha d_T$であるから、コーシー＝シュワルツの不等式と$2$つの非負実数$\alpha,\ 1 + \varepsilon$に対する相加・相乗平均の不等式$\sqrt{\alpha(1 + \varepsilon)} \le \frac{\alpha + (1 + \varepsilon)}{2}$を用いれば、

$$
\begin{aligned}
\frac{1}{\#G} \sum_{h \in G} \lVert P_W \rho(h) B \rVert_{\mathrm{HS}}^2
&= \langle P_W, A \rangle_{\mathrm{HS}} \\
&\le \lVert P_W \rVert_{\mathrm{HS}}\,\lVert A \rVert_{\mathrm{HS}} \\
&\le \sqrt{\alpha d_T} \cdot \sqrt{\frac{1 + \varepsilon}{d_T}}\,d_X \\
&= d_X \sqrt{\alpha(1 + \varepsilon)} \\
&\le \frac{1 + \alpha + \varepsilon}{2}\,d_X
\end{aligned}
$$

となる。有限集合$G$上の実数値関数の最小値は算術平均以下であるから、ある$h \in G$が存在して

$$
\lVert P_W \rho(h) B \rVert_{\mathrm{HS}}^2 \le \frac{1 + \alpha + \varepsilon}{2}\,d_X
$$

を満たす。

この$h \in G$に対して逆像部分空間$U := (e_0 \rho(h) B)^{-1}(W) \subseteq V$を考える（線形写像の逆像ゆえ$U$は$V$の部分空間である）。仮定$W \subseteq \mathcal{H}_0 = e_0(\mathcal{H})$と$e_0^* = e_0$より、任意の$y \in \mathcal{H}$に対し$(y - e_0 y) \in \mathcal{H}_0^\perp \subseteq W^\perp$となるため$P_W(y - e_0 y) = 0$、すなわち作用素として$P_W = P_W e_0$が成り立つ。さらに$U$上の各ベクトル$u \in U$に対しては$e_0 \rho(h) B u \in W$であるから、$P_W$が$W$上の恒等写像であることを使って

$$
e_0 \rho(h) B u = P_W(e_0 \rho(h) B u) = P_W \rho(h) B u \qquad (\forall u \in U)
$$

が従う。すなわち$P_U V = U$ゆえ作用素等式$e_0 \rho(h) B P_U = P_W \rho(h) B P_U$が成り立つ。

ここで$e_0 \rho(h) = \rho(h) e_0$、左からのユニタリ作用$\rho(h)$に対するヒルベルト＝シュミット・ノルムの不変性（補題 53.1 (2)）、直交射影の収縮性$\lVert C P_U \rVert_{\mathrm{HS}} \le \lVert C \rVert_{\mathrm{HS}}$（補題 53.1 (3)）、および第$1$の仮定を順に繋ぎ合わせると、

$$
\begin{aligned}
\dim_{\mathbb{C}} U - \varepsilon\,d_X
&\le \lVert e_0 B P_U \rVert_{\mathrm{HS}}^2 \\
&= \lVert \rho(h) e_0 B P_U \rVert_{\mathrm{HS}}^2 \\
&= \lVert e_0 \rho(h) B P_U \rVert_{\mathrm{HS}}^2 \\
&= \lVert P_W \rho(h) B P_U \rVert_{\mathrm{HS}}^2 \\
&\le \lVert P_W \rho(h) B \rVert_{\mathrm{HS}}^2 \\
&\le \frac{1 + \alpha + \varepsilon}{2}\,d_X
\end{aligned}
$$

が得られる。両辺に$\varepsilon\,d_X$を加えて整理すれば$\dim_{\mathbb{C}} U \le \frac{1 + \alpha + 3\varepsilon}{2}\,d_X$、すなわち式`(53.3)`が証明された。

**(2)** $c \ne 0$かつ$W$は部分空間ゆえ、任意の$v_0 \in V_0$について$F_h(v_0) = c\,e_0 \rho(h) B\bigl(\Phi_{\mathrm{coord}}(v_0)\bigr) \in W$となることと$\Phi_{\mathrm{coord}}(v_0) \in U = (e_0 \rho(h) B)^{-1}(W)$は同値である。したがって$F_h^{-1}(W) = \Phi_{\mathrm{coord}}^{-1}(U)$となり、$\Phi_{\mathrm{coord}}$が線形同型であることから$\dim_{\mathbb{C}} F_h^{-1}(W) = \dim_{\mathbb{C}} U$が成り立つ。許容データ$D$（$b^2 \ge 72$）のもとでは、定義 53.2 の$\Phi_{\mathrm{coord}}\colon V \xrightarrow{\sim} V_{\mathrm{coord}}$（$d_X = \dim_{\mathbb{C}} V = \dim_{\mathbb{C}} V_{\mathrm{coord}}$）および$c := (\#G)(\operatorname{vol}(J)\,\nu)^{1/2} > 0$とおけば$F_h = c\,(e_0 \rho(h) B) \circ \Phi_{\mathrm{coord}}$と表せるから、定理 53.2 (2)の$2$条件をそのまま適用できる。$\blacksquare$

この定理 53.3 の論理構造には、注意すべき点が$2$つある。それは、すべての部分空間$W$に共通の平行移動を$1$つ固定するのではなく、部分空間ごとに平行移動を選び直す順序<!--mn:mn-53-2-->で量化子が組まれていること、そして$U = (e_0 \rho(h) B)^{-1}(W)$が線形写像の逆像として常に定義され、$e_0 \rho(h) B$の逆行列を要しないことである。

::: margin mn-53-2 | 量化の順序と逆像の反例 | 部分空間ごとに平行移動を選び直す順序
定理 53.3 は「任意の$W \subseteq \mathcal{H}_0$に対し、ある$h \in G$が存在して…」という$\forall W\,\exists h$の主張であり、$1$つの$h$ですべての$W$を同時に処理する$\exists h\,\forall W$ではありません。実際、導入の$5$次元模型（$d_X = 2,\ d_T = 5,\ e_0 = \operatorname{id}_{\mathcal{H}},\ \varepsilon = 0$）で固定した$h_0 \in G$に対し$W = \operatorname{Im}(\rho(h_0) B)$にとると$\alpha = \frac{2}{5}$で式`(53.3)`の右辺は$\frac{7}{5} < 2$となる一方、$h = h_0$の逆像は$V$全体（次元$2$）になります。
:::

なお$W = \{0\}$にとった場合、一次評価`(53.1)`と$\rho(h)$のユニタリ性・可換性だけで$\dim_{\mathbb{C}}\ker(e_0 \rho(h) B) = \dim_{\mathbb{C}}\ker(e_0 B) \le \varepsilon d_X$が直ちに出る。二次モーメント上界から来る平均作用素の評価が本質的に効くのは、$\alpha$が$0$より大きく$1$に近づいていく段階である。

ここで冒頭の導入模型$V = \mathbb{C}^2 \to \mathcal{H}_0 = \mathbb{C}^5$（$d_X = 2,\ d_T = 5,\ e_0 = \operatorname{id}_{\mathcal{H}}$）に戻って式`(53.3)`の働きを確かめよう。この模型では$\varepsilon = 0$で定理 53.3 の$2$条件が成立する。

第$2$段階までで張られた$4$次元部分空間$W_2 := \operatorname{span}_{\mathbb{C}}\{u_0, u_1, u_2, u_3\}$（$\alpha = \frac{4}{5}$）に対して式`(53.3)`を当てはめると、

$$
\dim_{\mathbb{C}} U \le \frac{1 + 4/5}{2} \cdot 2 = \frac{9}{5} < 2
$$

が得られ、整数である次元に対して$\dim_{\mathbb{C}} U \le 1$、すなわち$V$全体が$W_2$に落ちない$h \in \mathbb{Z}/5\mathbb{Z}$の存在が保証される。実際、$h = 3$では$\rho(3) B v_0 = u_3 \in W_2$、$\rho(3) B v_1 = u_4 \notin W_2$となって$U = \mathbb{C} v_0$（$\dim_{\mathbb{C}} U = 1$）を実現している（$5$通りの$h$すべてに対する$\lVert P_{W_2} \rho(h) B \rVert_{\mathrm{HS}}^2$と$U$の検算は<!--ex:theta-lifts#exr-53-1|問題 {n}.1-->[問題 53.1](../exercises/ex53.md#exr-53-1)<!--/ex-->で行う）。

次節では、この逆像次元の評価を商空間によって和空間$W + F_h(V)$の増加量へ書き換え、貪欲法の反復によって積$(\#I)\,d_X$を$5\,d_T\log(1 + 2 b^2)$以下に抑えつつ目標空間の大部分を張る部分集合$I \subseteq G$を構成する。

---

<a id="sec-53-5"></a>
## §53.5 貪欲法による平行移動の選択

::: prereq
### 目標空間と平行移動ポアンカレ写像 | <!--ref:theta-lifts#def-53-2|§{n}.2 定義 {n}.2-->[§53.2 定義 53.2](#def-53-2)<!--/ref-->
中心射影$e_0$の像$\mathcal{H}_0$（次元$d_T > 0$）と平行移動ポアンカレ写像$F_h\colon V \to \mathcal{H}_0$。

### 誤差パラメータ$\varepsilon$の設定 | <!--ref:theta-lifts#thm-53-2|§{n}.3 定理 {n}.2-->[§53.3 定理 53.2](#thm-53-2)<!--/ref-->
$b^2 \ge 72$と$\varepsilon = (8 b^2)^{-1} < \frac{1}{16}$における一次評価と正規化二次モーメント評価。

### 逆像部分空間の次元上界 | <!--ref:theta-lifts#thm-53-3|§{n}.4 定理 {n}.3-->[§53.4 定理 53.3](#thm-53-3)<!--/ref-->
任意の部分空間$W \subseteq \mathcal{H}_0$に対して$\dim_{\mathbb{C}} F_h^{-1}(W) \le \frac{1 + \alpha + 3\varepsilon}{2} d_X$となる$h \in G$の存在。
:::

本節では、商空間を用いて逆像次元の上界を和空間の次元増加量へ変換し、貪欲法の反復によって少ない個数の平行移動で目標空間の大部分を張る部分集合$I \subseteq G$を構成する。

<!--ref:theta-lifts#thm-53-3|§{n}.4 定理 {n}.3-->[§53.4 定理 53.3](#thm-53-3)<!--/ref-->は、現在張っている部分空間$W \subseteq \mathcal{H}_0$に対して新しい平行移動$F_h$を足したとき、$W$の中に吸い込まれる部分空間$F_h^{-1}(W) \subseteq V$の次元が上から抑えられることを保証する。次の商空間の補題により、逆像次元の小ささが和空間$W + F_h(V)$の次元の増加量へ翻訳される。

<a id="lem-53-2"></a>
> **補題 53.2（商空間による和空間の次元増加公式）**
> 有限次元$\mathbb{C}$-ベクトル空間$V, \mathcal{H}_0$、部分空間$W \subseteq \mathcal{H}_0$、および線形写像$F\colon V \to \mathcal{H}_0$に対して、
>
> $$
> \dim_{\mathbb{C}}\bigl(W + F(V)\bigr) - \dim_{\mathbb{C}} W = \dim_{\mathbb{C}} V - \dim_{\mathbb{C}} F^{-1}(W)
> \tag{53.4}
> $$
>
> が成り立つ。

**証明.** 商空間$\mathcal{H}_0 / W$への自然な全射線形写像を$\pi_W\colon \mathcal{H}_0 \to \mathcal{H}_0 / W$（$y \mapsto y + W$）とおき、合成写像$\widetilde{F} := \pi_W \circ F\colon V \to \mathcal{H}_0 / W$を考える。まず$\ker(\widetilde{F}) = \{v \in V : F(v) + W = W\} = F^{-1}(W)$であるから、線形写像の次元定理より

$$
\dim_{\mathbb{C}} \operatorname{Im}(\widetilde{F}) = \dim_{\mathbb{C}} V - \dim_{\mathbb{C}} F^{-1}(W)
$$

が成り立つ。

一方、和空間$W' := W + F(V) \subseteq \mathcal{H}_0$への制限$\pi_W|_{W'}\colon W' \to \mathcal{H}_0 / W$を考えると、その核は$W' \cap \ker(\pi_W) = W' \cap W = W$であり、像は$\pi_W(W + F(V)) = \pi_W(F(V)) = \operatorname{Im}(\widetilde{F})$に一致する。再び次元定理を$\pi_W|_{W'}$に適用すれば$\dim_{\mathbb{C}} \operatorname{Im}(\widetilde{F}) = \dim_{\mathbb{C}} W' - \dim_{\mathbb{C}} W$を得るため、両者を等値して式`(53.4)`が示される。$\blacksquare$

導入模型$V = \mathbb{C}^2 \to \mathcal{H}_0 = \mathbb{C}^5$（非零定数倍を省いて$F_h := \rho(h) B$とおく）の$3$段階の追跡に式`(53.4)`を当てはめよう。初期状態$W_0 := \{0\}$から始め、各段階で張る空間の次元を増やす$h_k$を選ぶと、次のように進む：
- **第$1$歩（$h_1 = 0$）**
  $F_0^{-1}(\{0\}) = \{0\}$（次元$0$）ゆえ増加は$2 - 0 = 2$となり、$W_1 = \operatorname{span}_{\mathbb{C}}\{u_0, u_1\}$（$\dim_{\mathbb{C}} W_1 = 2$）。
- **第$2$歩（$h_2 = 2$）**
  $F_2(v_0) = u_2,\ F_2(v_1) = u_3$ゆえ$F_2^{-1}(W_1) = \{0\}$（次元$0$）で増加は$2 - 0 = 2$となり、$W_2 = \operatorname{span}_{\mathbb{C}}\{u_0, u_1, u_2, u_3\}$（$\dim_{\mathbb{C}} W_2 = 4$）。
- **第$3$歩（$h_3 = 3$）**
  $F_3(v_0) = u_3 \in W_2,\ F_3(v_1) = u_4 \notin W_2$ゆえ$F_3^{-1}(W_2) = \mathbb{C} v_0$（次元$1$）で増加は$2 - 1 = 1$となり、$W_3 = \mathbb{C}^5$（$\dim_{\mathbb{C}} W_3 = 5$）。

$h_3 = 3$では$2$列のうち$1$列が既知空間$W_2$に落ちたにもかかわらず、残り$1$列が新しい次元を持ち込むため、和空間は目標次元$5$に達する。

さて、もし$1$回の平行移動で増える次元が単に「少なくとも$1$次元以上」としか言えなかったとしたら、$d_T$次元の目標空間を埋めるのに最大で$d_T$回の平行移動が必要になり、$(\#I)\,d_X$の上界は$d_X d_T$の規模になる。すると次節の分岐制限で失われる次元の上界や、<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->の解析的上界で使う上界として十分ではなくなる。

ところが<!--ref:theta-lifts#thm-53-3|§{n}.4 定理 {n}.3-->[§53.4 定理 53.3](#thm-53-3)<!--/ref-->の式`(53.3)`と補題 53.2 の式`(53.4)`を結合すると、残り割合$\delta := 1 - \alpha = \frac{d_T - \dim_{\mathbb{C}} W}{d_T}$が$16\varepsilon$より大きい限り、$1$回の更新で増える次元は少なくとも$\frac{2}{5}\delta d_X$となる。このため残り割合$\delta$が$1$回ごとに公比$1 - \frac{2 d_X}{5 d_T}$以下で幾何級数的に減衰し、積$(\#I)\,d_X$が$5\,d_T\log(1 + 2 b^2)$以下に収まる。

この議論はルーク・サーナウらの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Spanning/SecondMoment/FewTranslates`における`New.IsSpread.exists_few_le_finrank_iSup_range`に対応し、ここでも有限次元線形代数と初等解析によって導出できる。

<a id="thm-53-4"></a>
> **定理 53.4（貪欲法による少数平行移動での次元被覆）**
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
>    \tag{53.5}
>    $$
>
> 2. **`New.Data`への適用**：十分大きな自然数$x$における許容データ$D$（$b^2 \ge 72$）のもとでは、定義 53.2 の平行移動写像族$\{F_h = (\#G) e_0 \rho(h) \Pi\}_{h \in G}$に対して有限部分集合$I \subseteq G$が存在し、
>
>    $$
>    \begin{aligned}
>    (\#I)\,d_X &\le 5\,d_T \log(1 + 2 b^2), \\
>    \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(V)\right) &\ge \left(1 - \frac{2}{b^2}\right) d_T
>    \end{aligned}
>    \tag{53.6}
>    $$
>
>    を同時に満たす。

**証明.** **(1)** 準備として$2$つの初等不等式を確認する。任意の実数$t \ge 0$に対して関数$g(t) := e^{-t} - 1 + t$とおくと$g(0) = 0$かつ$g'(t) = 1 - e^{-t} \ge 0$（$t \ge 0$）ゆえ$g(t) \ge 0$、すなわち$1 - t \le e^{-t}$が成り立つ。また自然対数の底$e$について、$n \ge 2$で$n! \ge 2^{n - 1}$（$n = 3$では$\frac{1}{6} < \frac{1}{4}$）ゆえ

$$
e = \sum_{n=0}^\infty \frac{1}{n!} < 1 + 1 + \sum_{n=2}^\infty \frac{1}{2^{n - 1}} = 3
$$

が成り立つ。

いままでに張った部分空間$W \subseteq \mathcal{H}_0$に対し、残りの次元割合$\delta := 1 - \alpha = \frac{d_T - \dim_{\mathbb{C}} W}{d_T}$が$\delta > 16\varepsilon$を満たすとする。仮定より$\dim_{\mathbb{C}} F_h^{-1}(W) \le \frac{1 + \alpha + 3\varepsilon}{2}\,d_X$なる$h \in G$を選ぶことができ、$W' := W + F_h(V)$とおいて補題 53.2 の式`(53.4)`と$\alpha = 1 - \delta$を代入すると、次元の増加量は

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

が得られ、式`(53.5)`の$2$式がともに証明された。

**(2)** 十分大きな自然数$x$における許容データ$D$（$b^2 \ge 72$）と$\varepsilon = (8 b^2)^{-1}$に対しては、<!--ref:theta-lifts#thm-53-3|§{n}.4 定理 {n}.3-->[§53.4 定理 53.3](#thm-53-3)<!--/ref--> (2)により(1)の仮定が満たされる。ここで$16\varepsilon = \frac{2}{b^2}$すなわち$\frac{1}{16\varepsilon} = \frac{b^2}{2}$を式`(53.5)`に代入すると、第$2$式は$\dim_{\mathbb{C}}\bigl(\sum_{h \in I} F_h(V)\bigr) \ge \bigl(1 - \frac{2}{b^2}\bigr) d_T$となる。第$1$式については、先に確かめた$e < 3$と$b^2 \ge 72 \ge 1$より

$$
\frac{e b^2}{2} < \frac{3}{2} b^2 < 4 b^2 < 1 + 4 b^2 + 4 b^4 = (1 + 2 b^2)^2
$$

が成り立つから、両辺の自然対数をとって

$$
1 + \log\!\left(\frac{b^2}{2}\right) = \log\!\left(\frac{e b^2}{2}\right) < 2\log(1 + 2 b^2)
$$

を得る。これを$\frac{5}{2}\bigl(1 + \log(\frac{b^2}{2})\bigr) d_T$へ代入すれば$(\#I)\,d_X \le 5\,d_T \log(1 + 2 b^2)$となり、式`(53.6)`が証明される。$\blacksquare$

定理 53.4 の反復を$\mathcal{H}_0$全体ではなく$(1 - 16\varepsilon)\,d_T$に達した時点で止める背景を確認しておこう。定数$16\varepsilon$自体が唯一の閾値であるわけではなく、たとえば$\delta > 15\varepsilon$のもとでも$\frac{12}{15} = \frac{4}{5}$から同じ増分評価$\frac{2}{5}\delta\,d_X$が成り立つ一方、$\delta \le 3\varepsilon$の領域では増分下界$\frac{\delta - 3\varepsilon}{2}\,d_X$が$0$以下になってこの下界から先へ進めなくなる。

実際、定理 53.3 において群$G$を自明群、$e_0 = \operatorname{id}_{\mathcal{H}}$、$B\colon \mathbb{C}^{32} \to \mathbb{C}^{33}$を先頭$32$座標への等長包含写像、$\varepsilon = \frac{1}{32}$とおくと、一次評価はすべての$U \subseteq \mathbb{C}^{32}$で成り立ち、二次モーメントも$33 \cdot 32 = (1 + \frac{1}{32})\cdot 32^2$と等号で成り立つにもかかわらず、どの平行移動を何個とっても最後の$1$次元は埋まらない<!--mn:mn-53-3-->。

::: margin mn-53-3 | 誤差閾値と反復の打ち切り | どの平行移動を何個とっても最後の$1$次元は埋まらない
この$\mathbb{C}^{32} \to \mathbb{C}^{33}$（$\varepsilon = \frac{1}{32}$固定）の例では残り割合が$\delta = \frac{1}{33} < \frac{3}{32} = 3\varepsilon$となり、$2$条件を満たしても全空間には届きません。一方、許容データ（$\varepsilon = (8 b^2)^{-1}$）では不足割合が制限前で$\frac{2}{b^2}$以下、次節の分岐制限後でも$\frac{4}{b^2}$以下に抑えられ、残る不足次元は<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->の補充列で補います。
:::

このあとの<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->（定理C）では不足分の基底を補充列で補うため、この段階で$\mathcal{H}_0$全体を張り切る必要はない。こうして制限前の出発空間$V = \mathcal{A}_0(X_0)$の上では、$\#I = O\bigl(\frac{d_T}{d_X}\log b\bigr)$個の平行移動によって目標空間$\mathcal{H}_0$の$1 - \frac{2}{b^2}$倍以上の次元を張れることが分かった。

---

<a id="sec-53-6"></a>
## §53.6 分岐部分空間への制限と定理B

::: prereq
### 分岐出発形式空間 | <!--ref:seesaw-theta-chains#sec-52-4|第{n}章 §{n}.4-->[第52章 §52.4](./ch52-theta-lifts-and-seesaw-duality.md#sec-52-4)<!--/ref-->・<!--ref:seesaw-theta-chains#lem-52-1|補題 {n}.1-->[補題 52.1](./ch52-theta-lifts-and-seesaw-duality.md#lem-52-1)<!--/ref-->
中心作用の平均射影による直和分解と分岐出発形式空間$S = \mathcal{A}_0^{\mathrm{ram}}(X_0) \subseteq V$。

### 保型シーソー恒等式と定数吸収 | <!--ref:seesaw-theta-chains#thm-52-2|第{n}章 定理 {n}.2-->[第52章 定理 52.2](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-2)<!--/ref-->・<!--ref:seesaw-theta-chains#thm-52-3|定理 {n}.3-->[定理 52.3](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-3)<!--/ref-->
一般の許容捻り$\xi$に対する単一の非零定数$c_{\mathrm{ss}} \in \mathbb{C}^\times$、および一斉等式$\iota_\xi(z_\varphi) = B_{\xi, \Psi_\xi}\varphi$（$z_\varphi = c_{\mathrm{ss}}^{-1}\Pi\varphi$）。

### 平行移動ポアンカレ写像と次元増加公式 | <!--ref:theta-lifts#def-53-2|§{n}.2 定義 {n}.2-->[§53.2 定義 53.2](#def-53-2)<!--/ref-->・<!--ref:theta-lifts#lem-53-2|§{n}.5 補題 {n}.2-->[§53.5 補題 53.2](#lem-53-2)<!--/ref-->
平行移動ポアンカレ写像$F_h = (\#G) e_0 \rho(h) \Pi\colon V \to \mathcal{H}_0$と商空間による和空間の次元増加公式。

### 制限前の貪欲被覆評価 | <!--ref:theta-lifts#thm-53-4|§{n}.5 定理 {n}.4-->[§53.5 定理 53.4](#thm-53-4)<!--/ref-->
全空間$V$上での上界$(\#I)\,d_X \le 5\,d_T \log(1 + 2 b^2)$および張る次元下界$\bigl(1 - \frac{2}{b^2}\bigr) d_T$。
:::

本節では、保型シーソー恒等式が成り立つ分岐部分空間$S \subseteq V$へ定義域を制限した際の次元損失を評価し、任意の有限生成系から目標空間の大部分を張る一次独立列を抽出する定理Bを証明する。

前節の定理 53.4 で得られたのは制限前の出発空間$V = \mathcal{A}_0(X_0)$全体に対する次元下界である。しかし<!--ref:seesaw-theta-chains#thm-52-2|第{n}章 定理 {n}.2-->[第52章 定理 52.2](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-2)<!--/ref-->および<!--ref:seesaw-theta-chains#thm-52-3|定理 {n}.3-->[定理 52.3](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-3)<!--/ref-->が保型シーソー恒等式$\iota_\xi(\Pi\varphi) = c_{\mathrm{ss}} B_{\xi, \Psi_\xi}\varphi$を保証するのは分岐部分空間$S = \mathcal{A}_0^{\mathrm{ram}}(X_0) \subseteq V$の元に限られる。

そこでまず、各写像$F_h$の定義域を$V$から$S$へ制限したときの和空間の次元損失と、任意の有限生成系から一次独立列を抜き出す操作を一般的な線形代数として証明する。

<a id="lem-53-3"></a>
> **補題 53.3（部分空間への制限に伴う和空間の次元損失と生成系からの独立列抽出）**
> 有限次元$\mathbb{C}$-ベクトル空間$V, \mathcal{H}_0$、部分空間$S \subseteq V$、および有限集合$I$で添字づけられた線形写像族に対して次が成り立つ。
>
> 1. **制限による次元損失の上界**：各$h \in I$に対する線形写像$F_h\colon V \to \mathcal{H}_0$について、
>
>    $$
>    \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(S)\right) \ge \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(V)\right) - (\#I)\,\bigl(\dim_{\mathbb{C}} V - \dim_{\mathbb{C}} S\bigr)
>    \tag{53.7}
>    $$
>
>    が成り立つ。
> 2. **任意の生成系からの一次独立列抽出**：線形写像族$\{\widetilde{F}_h\colon S \to \mathcal{H}_0\}_{h \in I}$と、$S$を張る任意の有限生成系$\{\varphi_1, \dots, \varphi_{n_0}\} \subseteq S$をとる。$W_I := \sum_{h \in I} \widetilde{F}_h(S)$の次元を$r_I := \dim_{\mathbb{C}} W_I$とおくと、候補集合$\mathcal{C}_I := \{\widetilde{F}_h(\varphi_j) : h \in I,\ 1 \le j \le n_0\}$は$W_I$を張り、$\mathcal{C}_I$の中から$W_I$の基底をなす$r_I$本の一次独立なベクトル$y_1, \dots, y_{r_I}$を選ぶことができる（とくに$0 \le r_0 \le r_I$なる任意の整数$r_0$に対し、$\mathcal{C}_I$から$r_0$本の一次独立な列を選べる）。

**証明.** **(1)** $V$における$S$の補空間$V_1 \subseteq V$をとり（$S$の基底を延長して$V$の基底を作り、追加した基底ベクトルの張る空間を$V_1$とおけばよい）、直和分解$V = S \oplus V_1$を得る。すると$\dim_{\mathbb{C}} V_1 = \dim_{\mathbb{C}} V - \dim_{\mathbb{C}} S$であり、各$h \in I$で$F_h(V) = F_h(S) + F_h(V_1)$かつ$\dim_{\mathbb{C}} F_h(V_1) \le \dim_{\mathbb{C}} V_1$が成り立つ。したがって

$$
\sum_{h \in I} F_h(V) = \left(\sum_{h \in I} F_h(S)\right) + \left(\sum_{h \in I} F_h(V_1)\right)
$$

となる。

任意の部分空間$W_1, W_2 \subseteq \mathcal{H}_0$に対して包含写像$\iota\colon W_2 \hookrightarrow \mathcal{H}_0$へ<!--ref:theta-lifts#lem-53-2|§{n}.5 補題 {n}.2-->[§53.5 補題 53.2](#lem-53-2)<!--/ref-->（式`(53.4)`）を適用すると、$\dim_{\mathbb{C}}(W_1 + W_2) - \dim_{\mathbb{C}} W_1 = \dim_{\mathbb{C}} W_2 - \dim_{\mathbb{C}}(W_1 \cap W_2) \le \dim_{\mathbb{C}} W_2$すなわち次元和の劣加法性が得られる。これを上の和空間に適用し、さらに$\#I$個の和空間へ帰納的に適用すれば

$$
\begin{aligned}
\dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(V)\right)
&\le \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(S)\right) + \sum_{h \in I} \dim_{\mathbb{C}} F_h(V_1) \\
&\le \dim_{\mathbb{C}}\!\left(\sum_{h \in I} F_h(S)\right) + (\#I)\,\bigl(\dim_{\mathbb{C}} V - \dim_{\mathbb{C}} S\bigr)
\end{aligned}
$$

となり、移項して式`(53.7)`が得られる。

**(2)** $W_I$の任意の元は$\sum_{h \in I} \widetilde{F}_h(\psi_h)$（$\psi_h \in S$）と表せ、各$\psi_h$は$\varphi_1, \dots, \varphi_{n_0}$の線形結合ゆえ、各$\widetilde{F}_h(\psi_h)$は$\{\widetilde{F}_h(\varphi_j) : 1 \le j \le n_0\}$の線形結合になる。したがって有限集合$\mathcal{C}_I \subseteq W_I$は$W_I$を張る。

$r_I = 0$なら空集合が$W_I = \{0\}$の基底を与え、$r_I \ge 1$のときは、$\mathcal{C}_I$の一次独立な部分集合のうち要素数が最大のものを$1$つ選び$\{y_1, \dots, y_k\} \subseteq \mathcal{C}_I$とする。もしある$z \in \mathcal{C}_I$が$\operatorname{span}_{\mathbb{C}}\{y_1, \dots, y_k\}$に属さなければ$\{y_1, \dots, y_k, z\} \subseteq \mathcal{C}_I$が一次独立となって最大性に反するため、$\mathcal{C}_I \subseteq \operatorname{span}_{\mathbb{C}}\{y_1, \dots, y_k\}$、ゆえに$W_I = \operatorname{span}_{\mathbb{C}}\mathcal{C}_I = \operatorname{span}_{\mathbb{C}}\{y_1, \dots, y_k\}$となり、$k = \dim_{\mathbb{C}} W_I = r_I$個の一次独立な列が得られる。$\blacksquare$

式`(53.7)`の損失上界$(\#I)(\dim_{\mathbb{C}} V - \dim_{\mathbb{C}} S)$では、補空間$V_1$上で各$F_h$（$h \in I$）が単射であり、かつ部分空間族$\{F_h(V_1)\}_{h \in I}$と$\sum_{h \in I} F_h(S)$が合わせて直和をなすときに実際に等号が成り立つ（単に$F_h(V_1)$同士が直交するだけでは$F_h|_{V_1} = 0$のような零写像で等号が崩れる；等号達成の具体例は<!--ex:theta-lifts#exr-53-4|問題 {n}.4-->[問題 53.4](../exercises/ex53.md#exr-53-4)<!--/ex--> (1)で確かめる）。だからこそ、前節の定理 53.4 で$\#I$を$(\#I)\,d_X \le 5\,d_T\log(1 + 2 b^2)$へ抑えておいたことがここで効いてくる。

分岐空間$S = \mathcal{A}_0^{\mathrm{ram}}(X_0) \subseteq V$の余次元は、ルーク・サーナウらの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.le_finrank_ramifiedSourceForms`により、十分大きな自然数$x$における許容データ$D$の素点個数パラメータ$f = \#\Phi \ge 1$とレベルパラメータ$N > 1$に関して

$$
d_X - \dim_{\mathbb{C}} S \le \frac{f}{N - 1}\,d_X
$$

と抑えられる（本書ではこの数論的評価の証明を省く）。さらに上界$\frac{f}{N - 1} \le b^{-8}$は`[Ser26]`の`New.Data.f_div_N_sub_one_le`として与えられる一方、<!--ref:behrend-iwasawa-tower#def-51-3|第{n}章 定義 {n}.3-->[第51章 定義 51.3](./ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ref-->の許容データから直接確認することもできる。実際、$q_1 x_1 \mid b$（$x_1 \ge 2$）より$f = \varphi(q_1) < q_1 < b$であり、$m \ge 2$、$M \ge b^{20}$、$\mathrm{rd}_E \ge 1$および$b \ge \sqrt{72} > 2\pi$から$\frac{M\,\mathrm{rd}_E}{2\pi} > b^{19}$ゆえ

$$
(m - 1)\log\!\left(\frac{M\,\mathrm{rd}_E}{2\pi}\right) \ge (m - 1)\log(b^{19}) \ge 19\log b
$$

が成り立つ。これと$\bar{\kappa} \ge 1$を式`(51.7)`の$\log N_-$の定義および直後の区間$\log N \in [\log N_-, \log N_- + \sqrt{\log b}]$に合わせると$\log N \ge \log N_- \ge (19 - \frac{15}{2})\log b = 11.5\log b$、すなわち$N \ge N_- \ge b^{11.5} > b^9 + 1$となり、$\frac{f}{N - 1} \le b^{-8}$が従う。

ここで次章以降との接続のため、`[Ser26]`の`Reduction/ShortAndEnough`における正規化ポアンカレ写像`normalizedPoincare`を導入する。<!--ref:seesaw-theta-chains#thm-52-2|第{n}章 定理 {n}.2-->[第52章 定理 52.2](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-2)<!--/ref-->および<!--ref:seesaw-theta-chains#thm-52-3|定理 {n}.3-->[定理 52.3](./ch52-theta-lifts-and-seesaw-duality.md#thm-52-3)<!--/ref-->で得られた、選んだ同じ組$(t_0, g)$に付随する単一の非零定数$c_{\mathrm{ss}} \in \mathbb{C}^\times$（平行移動$h \in G$ごとに取り直すものではない）と、<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->で像の長さと分母を揃えるために定まる正の有理数定数$c_B \in \mathbb{Q}_{>0}$（`invGainFactor`）を用い、各$h \in G$に対して制限写像

$$
\mathfrak{p}_h := c_B c_{\mathrm{ss}}^{-1} (F_h|_S) \colon S \to \mathcal{H}_0
$$

を定める（定数$c_B \in \mathbb{Q}_{>0}$の具体的な定義は<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->に委ねるが、非零の定数倍$c_B c_{\mathrm{ss}}^{-1} \ne 0$は線形部分空間$\mathfrak{p}_h(S) = F_h(S) \subseteq \mathcal{H}_0$を変えない）。

以上を組み合わせることで、本章の主定理である**定理B**（[`[Rub26]`](../references/bibliography.md#bib-rub26) §13 定理 13.1、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data.enough_forms`）が完成する。

<a id="thm-53-5"></a>
> **定理 53.5（定理B：正規化ポアンカレ平行移動像の次元下界と独立列抽出）**
> 十分大きな自然数$x$における許容データ$D$（$b^2 \ge 72$）および上記の分岐出発形式空間$S \subseteq V$、目標形式空間$\mathcal{H}_0$（$d_T = \dim_{\mathbb{C}} \mathcal{H}_0 > 0$）、正規化ポアンカレ写像$\mathfrak{p}_h = c_B c_{\mathrm{ss}}^{-1}(F_h|_S)\colon S \to \mathcal{H}_0$（$h \in G$）に対し、有限部分集合$I \subseteq G$が存在して次のすべてを満たす。
>
> 1. **平行移動個数と次元の積の上界**：
>
>    $$
>    (\#I)\,\dim_{\mathbb{C}} S \le (\#I)\,d_X \le 5\,d_T \log(1 + 2 b^2).
>    \tag{53.8}
>    $$
>
> 2. **分岐空間の平行移動像が張る次元の下界**：
>
>    $$
>    r_I := \dim_{\mathbb{C}}\!\left(\sum_{h \in I} \mathfrak{p}_h(S)\right) \ge \left(1 - \frac{4}{b^2}\right) d_T.
>    \tag{53.9}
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

**証明.** 定理 53.4 (2)が与える有限部分集合$I \subseteq G$をとる。$S \subseteq V$ゆえ$\dim_{\mathbb{C}} S \le d_X$であり、式`(53.6)`の第$1$式から$(\#I)\,\dim_{\mathbb{C}} S \le (\#I)\,d_X \le 5\,d_T \log(1 + 2 b^2)$すなわち式`(53.8)`が得られる。

次に任意の実数$u \ge 0$に対して$e^u = 1 + u + \sum_{k=2}^\infty \frac{u^k}{k!} \ge 1 + u$であるから、両辺の自然対数をとって初等不等式$\log(1 + u) \le u$を得る。これを$u = 2 b^2 > 0$に適用すると$\log(1 + 2 b^2) \le 2 b^2$となる。また$b^2 \ge 72$より$b^4 \ge 72^2 = 5184 > 5$ゆえ$\frac{10}{b^6} \le \frac{2}{b^2}$が成り立つ。

これらと補題 53.3 (1)、式`(53.6)`、および上の余次元評価$d_X - \dim_{\mathbb{C}} S \le b^{-8} d_X$を組み合わせると、非零定数倍$c_B c_{\mathrm{ss}}^{-1} \ne 0$が像を変えないことから$\mathfrak{p}_h(S) = F_h(S)$であり、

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

となり、式`(53.9)`が証明される。

最後に**(3)**について、補題 53.3 (2)を$\widetilde{F}_h := \mathfrak{p}_h\colon S \to \mathcal{H}_0$に適用すれば、候補集合から$r_I$本の一次独立な列$y_1, \dots, y_{r_I} \in \mathcal{H}_0$を取り出せる。さらに$r_I \in \mathbb{Z}$かつ$\sum_{h \in I} \mathfrak{p}_h(S) \subseteq \mathcal{H}_0$ゆえ$r_I \le d_T$であり、式`(53.9)`の下界から$\left\lceil \bigl(1 - \frac{4}{b^2}\bigr) d_T \right\rceil \le r_I$が従う。辺々を$d_T$から引くと、$d_T - r_I$は整数であり$d_T - r_I \le \frac{4}{b^2} d_T$を満たすから$0 \le d_T - r_I \le \left\lfloor \frac{4}{b^2} d_T \right\rfloor$を得る。$\blacksquare$

定理 53.5 (3)に現れた独立列の本数と不足次元の整数評価<!--mn:mn-53-4-->では、実数$d_T\bigl(1 - \frac{4}{b^2}\bigr)$に対する切り上げ・切り捨ての向きに注意する。

::: margin mn-53-4 | 切り上げと切り捨ての向き | 独立列の本数と不足次元の整数評価
$r_I \in \mathbb{Z}$が$r_I \ge \bigl(1 - \frac{4}{b^2}\bigr)d_T$を満たすため、$r_I$は切り上げ$\left\lceil \bigl(1 - \frac{4}{b^2}\bigr) d_T \right\rceil$以上となり、逆に差$d_T - r_I \in \mathbb{Z}$は切り捨て$\left\lfloor \frac{4}{b^2} d_T \right\rfloor$以下になります。たとえば$b = 10,\ d_T = 57$なら$\bigl(1 - \frac{4}{100}\bigr) \cdot 57 = 54.72$より$r_I \ge 55$本、補充すべき不足次元$57 - r_I$は高々$\lfloor 2.28 \rfloor = 2$本です。
:::

ここで章冒頭の問いに立ち返ろう。冒頭の模型では最小で$3$回の平行移動で$5$次元を張り切った。一般の場合でも、個数と出発次元の積$(\#I)\,d_X$の上界`(53.8)`と張る次元の下界`(53.9)`を同時に制御できたことで、定義域を$V$から$S$に制限するときの余次元損失$b^{-8} d_X$の$(\#I)$倍が$\frac{2}{b^2} d_T$以下に収まり、目標空間の$1 - \frac{4}{b^2}$倍以上を張る独立列が取り出せた。

同時に、定理Bの射程を明確に区切っておこう。定理 53.5 が保証するのは目標空間$\mathcal{H}_0 \subseteq \mathcal{P}(Y_0)$内における$y_1, \dots, y_{r_I}$の一次独立性までであり、<!--ch:seesaw-theta-chains-->[第52章](./ch52-theta-lifts-and-seesaw-duality.md)<!--/ch-->で定めた下段の$m$段合成テータリフト$\iota_\xi\colon \mathcal{P}(Y_0) \to \mathcal{A}(Y_m)$を標的空間$\mathcal{H}_0$へ制限した写像（このあとの<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->以降で$\Theta_\xi := \iota_\xi|_{\mathcal{H}_0}$、とくに自明な捻り$\xi = 1$に対して$\Theta_1 := \iota_1|_{\mathcal{H}_0}$と記す）で送った像の一次独立性まではこの段階では言えない。また$S$の任意の正規直交基底を選んでも送った像の大きさや分母の上界は保証されないため、定理 53.5 (3)は$S$の任意の有限生成系に対して定式化してある。

::: tip ここを覚えておこう（後の章への伏線）：定理Bから定理A・定理Cの結合へ
本章で確立した定理 53.5（定理B）は、このあとの<!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->と<!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->に直結します。
1. <!--ch:gram-upper-bound-->[第54章](./ch54-inert-factor-extraction-and-gram-upper-bound.md)<!--/ch-->では、像の長さと分母が小さい特別な生成系（定理A）を定理 53.5 (3)へ適用して$r_I$本の一次独立列を選び、グラム行列式の解析的上界を導きます。とくに各素数・各埋め込みで許容捻りすべてを同時に整化する行列の行列式付値（同時整化指数）の上界には平行移動の個数$\#I$が因子として現れるため、式`(53.8)`の制御がなければこの上界が足りなくなります。
2. <!--ch:arithmetic-lower-bound-->[第56章](./ch56-rallis-inner-product-and-lower-bound.md)<!--/ch-->では、不足次元$d_T - r_I \le \lfloor \frac{4}{b^2} d_T \rfloor$本の補充列を加えて$\mathcal{H}_0$の基底を完成させ、<!--ch:doubling-rallis-->[第55章](./ch55-doubling-method-and-rallis-formula.md)<!--/ch-->のラリス内積公式と積公式を通じて定理Cの算術的下界を得たのち、<!--ch:main-inequality-->[第57章](./ch57-main-inequality-and-completion.md)<!--/ch-->で定理A・定理B・定理Cを主要不等式$(\star)$へ合流させます。
:::

---

<a id="sec-53-7"></a>
## §53.7 演習問題

---

<a id="col-53-01"></a>
::: info 章末余白コラム：二次モーメントと消えない像——ペーリーとジグムントの不等式
一次モーメントの下界と二次モーメントの上界をコーシー＝シュワルツの不等式で結び、「極端な集中が起きない限り、大きな値をとる点が一定の割合で残る」ことを引き出す論法は、1930年代の古典解析に源流をもつ。

1932年、**レイモンド・ペーリー**（Raymond Paley）と**アントニ・ジグムント**（Antoni Zygmund）は論文 *“On some series of functions, (3)”* [`[PZ32]`](../references/bibliography.md#bib-pz32) を発表し、ランダムな符号$\pm 1$を伴う三角級数や直交関数級数の収束と発散を研究した。関数級数を研究したこの二人にちなんで今日**ペーリー＝ジグムントの不等式**（Paley–Zygmund inequality）と呼ばれる関係式を、現代の有限確率空間の言葉で定式化して証明しよう。

有限確率空間$(\Omega, \mathbb{P})$（有限集合$\Omega$上の確率質量$p(\omega) \ge 0,\ \sum_{\omega \in \Omega} p(\omega) = 1$）上の非負関数$X\colon \Omega \to \mathbb{R}_{\ge 0}$が$\mathbb{E}[X] := \sum_{\omega \in \Omega} p(\omega) X(\omega) > 0$を満たすとする。任意の$0 \le \theta < 1$に対し、事象$E_\theta := \{\omega \in \Omega : X(\omega) > \theta\,\mathbb{E}[X]\}$と補事象$E_\theta^c$に分けると、$E_\theta^c$上では$X(\omega) \le \theta\,\mathbb{E}[X]$が成り立つから、

$$
\begin{aligned}
\mathbb{E}[X]
&= \mathbb{E}[X\,\mathbf{1}_{E_\theta}] + \mathbb{E}[X\,\mathbf{1}_{E_\theta^c}] \\
&\le \mathbb{E}[X\,\mathbf{1}_{E_\theta}] + \theta\,\mathbb{E}[X]\,\mathbb{P}(E_\theta^c) \\
&\le \mathbb{E}[X\,\mathbf{1}_{E_\theta}] + \theta\,\mathbb{E}[X]
\end{aligned}
$$

が得られる。両辺から$\theta\,\mathbb{E}[X]$を引くと$(1 - \theta)\,\mathbb{E}[X] \le \mathbb{E}[X\,\mathbf{1}_{E_\theta}]$となる。ここで実ベクトルの和に対するコーシー＝シュワルツの不等式を$\bigl(\mathbb{E}[X\,\mathbf{1}_{E_\theta}]\bigr)^2 \le \mathbb{E}[X^2]\,\mathbb{E}[\mathbf{1}_{E_\theta}^2] = \mathbb{E}[X^2]\,\mathbb{P}(E_\theta)$と適用して両辺を$\mathbb{E}[X^2] > 0$で割れば、

$$
\mathbb{P}\bigl(X > \theta\,\mathbb{E}[X]\bigr) \ge (1 - \theta)^2\,\frac{(\mathbb{E}[X])^2}{\mathbb{E}[X^2]}
$$

が導かれる（とくに$\theta = 0$の等号条件は<!--ex:theta-lifts#exr-53-4|問題 {n}.4-->[問題 53.4](../exercises/ex53.md#exr-53-4)<!--/ex--> (2)で確かめる）。

この不等式と、本編<!--ref:theta-lifts#thm-53-3|§{n}.4 定理 {n}.3-->[§53.4 定理 53.3](#thm-53-3)<!--/ref-->におけるコーシー＝シュワルツの不等式の使い方を比べると、共通点と相違点の双方が見える。共通点は、一次量と二次モーメントをコーシー＝シュワルツの不等式で繋いで極端な偏りを封じる点である。

他方で異なる点もある。ペーリー＝ジグムントの不等式が単一の非負数値$X$について「平均の一定割合より**大きい**値の存在」を主張するのに対し、定理 53.3 では既知空間$W$への射影の大きさ$\lVert P_W \rho(h) B \rVert_{\mathrm{HS}}^2$について、二次モーメント上界から「平均以下で**小さい**重なりしか持たない平行移動$h \in G$」を$1$つ選び出し、$\delta > 3\varepsilon$の条件下で一次評価と組み合わせることで、$W$の外側へ出る新しい方向を保証している。

さらに、古典的なポアンカレ級数の理論とも好対照をなす。<!--ch:lattice-theta-poincare-->[第47章](./ch47-lattice-theta-and-poincare-series.md)<!--/ch-->の<!--ref:lattice-theta-poincare#thm-47-4|定理 {n}.4-->[定理 47.4](./ch47-lattice-theta-and-poincare-series.md#thm-47-4)<!--/ref-->では、重さ$k$に対して$d = \lfloor k / 12 \rfloor$とおき、ピーターソン内積による係数抽出公式と零点の位数公式（先頭$d + 1$係数による決定）を使って$\{P_1, \dots, P_d\}$が尖点形式空間$S_k$全体を張ることを示した。高階ユニタリ群上の保型形式空間では、それと対応する「少ないポアンカレ像でほぼ全域を張る」要請が、2026年の証明における一次評価・二次モーメント上界と貪欲選択の結合によって達成されている。
:::
