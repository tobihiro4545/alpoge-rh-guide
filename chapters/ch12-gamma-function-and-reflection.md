# 第<!--chnum:gamma-function-->12<!--/chnum-->章 無限素数を担う関数——ガンマ関数$\Gamma(s)$の解析接続・無限積・相補公式

<!--ch:identity-continuation-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)<!--/ch-->で、$\operatorname{Re}(s) > 1$上のディリクレ級数$\zeta(s) = \sum_{n=1}^\infty n^{-s}$から出発したゼータ関数は、部分和分によって$s = 1$の極を越え、開半平面$\operatorname{Re}(s) > 0$（$s \ne 1$）まで解析接続された。また直前の<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->では、無数の零点から整関数を組み立てるために一次収束因子$e^{-z/n}$を添えたワイエルシュトラス積を学び、$\sin(\pi z)$の無限積展開を証明した。

ここからいよいよ**第III部「ゼータの対称性と零点」**に入る。私たちの次の目標は、$\operatorname{Re}(s) = 0$の壁を越えて$\zeta(s)$を$\mathbb{C} \setminus \{1\}$全体へ解析接続し、右半平面$\operatorname{Re}(s) > 1$と左半平面$\operatorname{Re}(s) < 0$を結びつける対称性――リーマンの関数等式――を取り出すことである。ところが部分和分による積分表示だけでは左半平面を一息に見渡せず、$\zeta(s)$単独では対称な形もまだ現れない。そこで登場するのが、階乗$n!$の間を埋めようとしたオイラーの論文（1729年執筆・1738年刊行、[`[Eul1729]`](../references/bibliography.md#bib-eul1729)）に起源を持つ積分（直後に定める現代の記号では$n! = \Gamma(n + 1)$にあたる形）である。階乗を補間するその積分が、なぜ各項$n^{-s}$を一つに束ねて$\zeta(s)$の左半平面を開く装置になるのだろうか。

答えは、べきを$u^{s - 1}$と置いた積分に尺度$a > 0$を入れる変数変換の手計算にある。正の実数$a > 0$と$s > 0$に対し、積分$\int_0^\infty e^{-au} u^{s - 1}\,du$で$t = au$（$du = dt/a$）と置換すると
$$
\int_0^\infty e^{-au} u^{s - 1}\,du
= a^{-s}\int_0^\infty e^{-t} t^{s - 1}\,dt
$$
が得られる。右辺の$a$に依らない積分
$$
\Gamma(s) := \int_0^\infty e^{-t} t^{s - 1}\,dt
$$
が**ガンマ関数**（gamma function）である。この積分は以前の<!--ex:identity-continuation#exr-8-3|問題 {n}.3-->[問題 8.3](../exercises/ex08.md#exr-8-3)<!--/ex-->でも一度登場したが、本章では複素数$s$への解析接続を含め基礎から本格的に扱う。いま自然数$n \in \mathbb{N}$に対し$a = n$とおけば$\Gamma(s)n^{-s} = \int_0^\infty e^{-nu} u^{s - 1}\,du$となるため、$s > 1$（さらには$\operatorname{Re}(s) > 1$）で和と積分の順序を交換できることを次章で正当化できれば、
$$
\Gamma(s)\zeta(s) = \sum_{n=1}^\infty \int_0^\infty e^{-nu} u^{s - 1}\,du = \int_0^\infty \left(\sum_{n=1}^\infty e^{-nu}\right) u^{s - 1}\,du = \int_0^\infty \frac{u^{s - 1}}{e^u - 1}\,du
$$
と無限和が等比級数$\sum_{n=1}^\infty e^{-nu} = \frac{1}{e^u - 1}$で閉じて$1$本の積分へ凝縮される。さらに$s$を$s/2$に替えて$a = \pi n^2$とおけば$\int_0^\infty e^{-\pi n^2 u} u^{s/2 - 1}\,du = \pi^{-s/2}\Gamma(s/2)\,n^{-s}$となり、実素点因子$\pi^{-s/2}\Gamma(s/2)$の原型も現れる。なお$s = 1, 2, 3$を手計算すると$\Gamma(1) = 1$、部分積分で$\Gamma(2) = 1$、$\Gamma(3) = 2\Gamma(2) = 2$となり、$n \in \mathbb{N}$に対する階乗$(n - 1)!$を滑らかに補間する関数が見えてくる。

本章の副題にある「無限素数を担う関数」の意味も確認しておこう。<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)のオイラー積$\zeta(s) = \prod_{p \in \mathcal{P}}(1 - p^{-s})^{-1}$は、$\operatorname{Re}(s) > 1$ですべての素数$p = 2, 3, 5, \dots$にわたる無限積である。数論では普通の素数$p$に対応する尺度を有限素点と呼ぶが、「有限」は個数が有限という意味ではなく、普通の素数に対応する有限素点は無限個ある。一方、次章から<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->で現れる$\pi^{-s/2}\Gamma(s/2)$は、実数の絶対値に対応する実素点（無限素点）の因子であり、オイラー積の中に混ぜるのではなく$\zeta(s)$の横に別に添えることで初めて$s \leftrightarrow 1 - s$の対称性が現れる<!--mn:mn-12-1-->。

::: margin mn-12-1 | 「無限素数」という見方の位置づけ | 実数の絶対値に対応する実素点（無限素点）の因子
数論では、有理数体$\mathbb{Q}$の絶対値として各素数$p$の$p$進絶対値（有限素点、無限個ある）と実数の通常絶対値（実素点・無限素点）を並べ、後者を比喩的に「無限素数」と呼ぶことがあります。$\zeta(s)$のオイラー積はすべての有限素点にわたる無限積であり、$\pi^{-s/2}\Gamma(s/2)$は実素点側の因子として別に添えます。
:::

その準備をやり切るために、本章では次の$3$つを証明する。<!--ref:gamma-function#sec-12-1|§{n}.1-->[§12.1](#sec-12-1)<!--/ref-->で$\Gamma(s)$を$\mathbb{C}$へ有理型接続して極・留数・共役対称性を定め、<!--ref:gamma-function#sec-12-2|§{n}.2-->[§12.2](#sec-12-2)<!--/ref-->でガウスの極限公式から$1/\Gamma(s)$のワイエルシュトラス無限積・$\Gamma(s)$の無零点性・対数微分展開を導く。最後に<!--ref:gamma-function#sec-12-3|§{n}.3-->[§12.3](#sec-12-3)<!--/ref-->で、<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->の正弦無限積と合わせてオイラーの相補公式、$\Gamma(1/2) = \sqrt{\pi}$、およびルジャンドルの倍数公式を証明する。

---

<a id="sec-12-1"></a>
## §12.1 $\Gamma(s)$の有理型解析接続と極の留数

::: prereq
### 正底の複素べき$a^s$の性質 | <!--ref:complex-powers#prop-6-3|第{n}章 §{n}.4 命題 {n}.3-->[第6章 §6.4 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref-->
$t > 0$に対する$s \mapsto t^s$の整関数性、導関数$(\log t)t^s$、$|t^s| = t^{\operatorname{Re}(s)}$、極表示。

### パラメータ付き広義積分の正則性 | <!--ref:identity-continuation#thm-8-4|第{n}章 §{n}.3 定理 {n}.4-->[第8章 §8.3 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->
コンパクト集合ごとの可積分優関数による広義積分の正則性と積分記号下の微分。

### 孤立特異点の分類と極の位数 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
$(s - a)^m f(s)$が$a$の近傍で正則かつ非零に延びることと$m$位の極の同値性。

### 留数の計算公式 | <!--ref:residues#prop-9-1|第{n}章 §{n}.2 命題 {n}.1-->[第9章 §9.2 命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref-->
単純極における$\operatorname{Res}_{s=a} f(s) = \lim_{s \to a}(s - a)f(s)$。

### 有理型関数と一致の定理 | <!--ref:argument-products#prop-10-1|第{n}章 §{n}.1 命題 {n}.1-->[第10章 §10.1 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->
有理型関数の定義（<!--ref:argument-products#def-10-1|定義 {n}.1-->[定義 10.1](./ch10-argument-principle-and-rouche.md#def-10-1)<!--/ref-->）、一致の定理による一意性、恒等式の伝播。
:::

オイラー積分$\int_0^\infty e^{-t} t^{s - 1}\,dt$は$t \to +\infty$側では$e^{-t}$のおかげで任意の$s \in \mathbb{C}$で収束するが、$t \to 0+$側では$|e^{-t} t^{s - 1}| \approx t^{\operatorname{Re}(s) - 1}$ゆえ境界は$\operatorname{Re}(s) = 0$にある（実際$s = 0$では$\int_\varepsilon^1 e^{-t} t^{-1}\,dt \ge e^{-1}\log(1/\varepsilon) \to +\infty$）。

そこでまず右半平面$\operatorname{Re}(s) > 0$で正則性と漸化式$\Gamma(s + 1) = s\Gamma(s)$を押さえ、その漸化式を$\Gamma(s) = \frac{\Gamma(s + 1)}{s}$と書き換えて左へ$1$段ずつ折り返し、全平面へ有理型接続しよう。

<a id="lem-12-1"></a>
> **補題 12.1（右半平面$\operatorname{Re}(s) > 0$におけるオイラー積分の正則性と漸化式）**
> 開半平面$\mathcal{H}_0 := \{s \in \mathbb{C} : \operatorname{Re}(s) > 0\}$（調和数$H_N$とは書体で区別する）上で、広義リーマン積分
>
> $$
> \Gamma_0(s) := \int_0^\infty e^{-t} t^{s - 1}\,dt
> $$
>
> を定める（$t^{s - 1} = \exp\bigl((s - 1)\log t\bigr)$）。このとき次が成り立つ：
>
> 1. **絶対収束・正則性・高階導関数**
>    $\Gamma_0$は$\mathcal{H}_0$上で絶対収束して正則であり、任意の$k \in \mathbb{N}$と$s \in \mathcal{H}_0$に対して
>
>    $$
>    \Gamma_0^{(k)}(s) = \int_0^\infty e^{-t} t^{s - 1}(\log t)^k\,dt
>    $$
>
>    が絶対収束して成り立つ。
> 2. **漸化式と階乗補間**
>    すべての$s \in \mathcal{H}_0$に対し$\Gamma_0(s + 1) = s\Gamma_0(s)$、とくにすべての$n \in \mathbb{Z}_{\ge 0}$に対し$\Gamma_0(n + 1) = n!$（$0! := 1$）である。
> 3. **複素共役対称性**
>    すべての$s \in \mathcal{H}_0$に対し$\Gamma_0(\overline{s}) = \overline{\Gamma_0(s)}$であり、正の実数$x > 0$に対し$\Gamma_0(x) > 0$である。

**証明.** **(1)** $f(s, t) := e^{-t} t^{s - 1}$は<!--ref:complex-powers#prop-6-3|第{n}章 命題 {n}.3-->[第6章 命題 6.3](./ch06-holomorphic-and-complex-powers.md#prop-6-3)<!--/ref--> (1)より各$t > 0$で$s$の整関数であり、$\mathcal{H}_0 \times (0, \infty)$全体で連続である。

任意の非空コンパクト集合$K \subset \mathcal{H}_0$に対し、$\sigma_1 := \min_{s \in K}\operatorname{Re}(s) > 0$、$\sigma_2 := \max_{s \in K}\operatorname{Re}(s)$とおく。同命題(3)より$|f(s, t)| = e^{-t} t^{\operatorname{Re}(s) - 1}$ゆえ、$0 < t \le 1$では$e^{-t} \le 1,\ \log t \le 0$、$t > 1$では$\log t > 0$から、
$$
M_K(t) := \begin{cases}
t^{\sigma_1 - 1} & (0 < t \le 1), \\
e^{-t} t^{\sigma_2 - 1} & (t > 1)
\end{cases}
$$
とおけば$(s, t) \in K \times (0, \infty)$で$|f(s, t)| \le M_K(t)$を満たす。$\sigma_1 > 0$より
$$
\begin{aligned}
\int_0^1 M_K(t)\,dt
&= \lim_{\varepsilon \to 0+}\frac{1 - \varepsilon^{\sigma_1}}{\sigma_1} \\
&= \frac{1}{\sigma_1} < \infty.
\end{aligned}
$$
また$\sigma_2 - 1 \le m$なる$m \in \mathbb{N}$を固定すると、$t > 1$で$e^{t/2} > \frac{t^m}{2^m m!}$ゆえ$e^{-t} t^{\sigma_2 - 1} \le 2^m m!\, e^{-t/2}$であり、任意の$R > 1$で$\int_1^R M_K(t)\,dt \le 2^{m+1} m!\, e^{-1/2} < \infty$となる。よって$\int_0^\infty M_K(t)\,dt < \infty$。したがって<!--ref:identity-continuation#thm-8-4|第{n}章 定理 {n}.4-->[第8章 定理 8.4](./ch08-identity-theorem-and-zeta-extension.md#thm-8-4)<!--/ref-->から$\Gamma_0$は$\mathcal{H}_0$上絶対収束・正則で、$\frac{\partial^k f}{\partial s^k} = e^{-t} t^{s - 1}(\log t)^k$より導関数公式も従う。

**(2)** $s \in \mathcal{H}_0$（$\sigma := \operatorname{Re}(s) > 0$）と$0 < \varepsilon < R$に対し、$\frac{d}{dt}(t^s) = s t^{s - 1}$を用いて$[\varepsilon, R]$上で部分積分すると、
$$
\begin{aligned}
\int_\varepsilon^R e^{-t} t^s\,dt
&= e^{-\varepsilon}\varepsilon^s - e^{-R} R^s \\
&\quad + s\int_\varepsilon^R e^{-t} t^{s - 1}\,dt.
\end{aligned}
$$
$|e^{-\varepsilon}\varepsilon^s| = e^{-\varepsilon}\varepsilon^\sigma \to 0$（$\varepsilon \to 0+$）、また$m \in \mathbb{N}$を$m > \sigma$にとれば$R > 1$で$|e^{-R} R^s| \le m! R^{\sigma - m} \to 0$（$R \to +\infty$）である。$\operatorname{Re}(s + 1) > 0$ゆえ極限をとって$\Gamma_0(s + 1) = s\Gamma_0(s)$を得る。さらに$\Gamma_0(1) = \lim_{R \to \infty}(1 - e^{-R}) = 1 = 0!$から帰納的に$\Gamma_0(n + 1) = n!$を得る。

**(3)** $t > 0$と$s = \sigma + i\tau \in \mathcal{H}_0$に対し、正底の複素べきの極表示から$\overline{e^{-t} t^{s - 1}} = e^{-t} t^{\sigma - 1}\bigl(\cos(\tau\log t) - i\sin(\tau\log t)\bigr) = e^{-t} t^{\overline{s} - 1}$。任意の$0 < \varepsilon < R$で積分の共役をとり極限へ移せば$\overline{\Gamma_0(s)} = \Gamma_0(\overline{s})$を得る。また$x > 0$では被積分関数が正で、$[1, 2]$上で$e^{-t} t^{x - 1} \ge e^{-2}\min(1, 2^{x - 1}) > 0$ゆえ$\Gamma_0(x) > 0$である。$\blacksquare$

<!--ref:gamma-function#lem-12-1|補題 {n}.1-->[補題 12.1](#lem-12-1)<!--/ref-->の漸化式を逆向きに使い、$\mathcal{H}_0$から$1$段ずつ左へ張り合わせて全平面上の有理型関数を構成しよう。分母$s(s + 1)\cdots(s + m - 1)$のおかげで、非正整数$0, -1, -2, \dots$の場所に自動的に$1$位の極が現れる。

<a id="thm-12-1"></a>
> **定理 12.1（$\Gamma(s)$の全平面への有理型解析接続・極と留数・共役対称性）**
> 非正整数全体の集合を$\mathbb{Z}_{\le 0} := \{0, -1, -2, \dots\}$とおく。<!--ref:gamma-function#lem-12-1|補題 {n}.1-->[補題 12.1](#lem-12-1)<!--/ref-->の$\Gamma_0$を延長する$\mathbb{C}$上の有理型関数$\Gamma(s)$がただ$1$つ存在し、次を満たす：
>
> 1. **正則域と極・留数**
>    $\Gamma(s)$の極集合は$\mathbb{Z}_{\le 0}$であり、各$s = -n$（$n \in \mathbb{Z}_{\ge 0}$）は**単純極**で、留数は
>
>    $$
>    \operatorname{Res}_{s = -n}\Gamma(s) = \frac{(-1)^n}{n!}
>    $$
>
>    である。$\Gamma(s)$は$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上で正則、$\operatorname{Re}(s) > 0$で$\Gamma_0(s)$に一致する。
> 2. **関数等式（漸化式）**
>    任意の$s \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$に対して
>
>    $$
>    \Gamma(s + 1) = s\Gamma(s)
>    $$
>
>    が成り立ち、各$m \in \mathbb{N}$に対し$\Gamma(s) = \frac{\Gamma(s + m)}{s(s + 1)\cdots(s + m - 1)}$である（$\mathbb{C}$上の有理型関数としての恒等式）。
> 3. **複素共役対称性と実軸上の符号**
>    任意の$s \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$に対し$\Gamma(\overline{s}) = \overline{\Gamma(s)}$。とくに実軸$\mathbb{R} \setminus \mathbb{Z}_{\le 0}$上で$\Gamma(x) \in \mathbb{R}$、$x > 0$で$\Gamma(x) > 0$、また各$n \in \mathbb{Z}_{\ge 0}$に対し$(-n - 1, -n)$上で
>
>    $$
>    (-1)^{n+1}\Gamma(x) > 0
>    $$
>
>    が成り立つ。

**証明.** **ステップ1（段階的構成と重なりの整合性）.** 各$m \in \mathbb{Z}_{\ge 0}$に対し開半平面$\mathcal{H}_m := \{s \in \mathbb{C} : \operatorname{Re}(s) > -m\}$と開集合
$$
U_m := \mathcal{H}_m \setminus \{0, -1, \dots, -(m - 1)\}
$$
（$U_0 := \mathcal{H}_0$）をとる。$s \in U_m$のとき$s + m \in \mathcal{H}_0$かつ分母が非零ゆえ、
$$
\Gamma_m(s) := \frac{\Gamma_0(s + m)}{s(s + 1)\cdots(s + m - 1)}
$$
（$m = 0$は空積$1$として$\Gamma_0(s)$）は$U_m$上で正則である。

任意の$s \in U_m$では$s + m \in \mathcal{H}_0$かつ$s + m \ne 0$ゆえ、上で得た漸化式より$\Gamma_0(s + m + 1) = (s + m)\Gamma_0(s + m)$を約分できて
$$
\begin{aligned}
\Gamma_{m+1}(s)
&= \frac{\Gamma_0(s + m + 1)}{s(s + 1)\cdots(s + m - 1)(s + m)} \\
&= \frac{(s + m)\Gamma_0(s + m)}{s(s + 1)\cdots(s + m - 1)(s + m)} \\
&= \Gamma_m(s).
\end{aligned}
$$
帰納的に、任意の$0 \le m \le \ell$に対し$U_m$上で$\Gamma_\ell = \Gamma_m$である<!--mn:mn-12-2-->。

::: margin mn-12-2 | 重なりの整合が直接閉じる理由 | 任意の$0 \le m \le \ell$に対し$U_m$上で$\Gamma_\ell = \Gamma_m$である
$s \in U_m$という条件自体が$\operatorname{Re}(s + m) > 0$を保証するため、上で得た漸化式が$\mathcal{H}_0$上の点$s + m$へそのまま適用でき、一致の定理を待つまでもなく共通領域$U_m$全域で一致します。
:::

任意の$s \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$は$m > -\operatorname{Re}(s)$なる$m \in \mathbb{Z}_{\ge 0}$で$s \in U_m$を満たすから$\bigcup_{m=0}^\infty U_m = \mathbb{C} \setminus \mathbb{Z}_{\le 0}$。重なりで値が一致するため$\Gamma(s) := \Gamma_m(s)$（$s \in U_m$）は$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上で一価かつ正則に定まり、$\mathcal{H}_0 = U_0$上で$\Gamma_0$に一致する。

**ステップ2（極の位数・留数・一意性）.** 任意の$n \in \mathbb{Z}_{\ge 0}$を固定すると、$D(-n, \frac{1}{2}) \subset \mathcal{H}_{n+1}$は$-n$以外の非正整数を含まず、$D^*(-n, \frac{1}{2}) \subset U_{n+1}$上で
$$
(s + n)\Gamma(s)
= \frac{\Gamma_0(s + n + 1)}{s(s + 1)\cdots(s + n - 1)}
$$
（$n = 0$は$\Gamma_0(s + 1)$）。右辺は$D(-n, \frac{1}{2})$上正則で、$\Gamma_0(1) = 1$より
$$
\begin{aligned}
\lim_{s \to -n}(s + n)\Gamma(s)
&= \frac{\Gamma_0(1)}{(-n)(-n + 1)\cdots(-1)} \\
&= \frac{1}{(-1)^n n!} \\
&= \frac{(-1)^n}{n!} \ne 0
\end{aligned}
$$
（$n = 0$も$\Gamma_0(1) = 1 = (-1)^0/0!$）。よって<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (2)と<!--ref:residues#prop-9-1|命題 {n}.1-->[命題 9.1](./ch09-laurent-series-and-residues.md#prop-9-1)<!--/ref--> (2)から各$-n \in \mathbb{Z}_{\le 0}$は**単純極**で$\operatorname{Res}_{s = -n}\Gamma(s) = \frac{(-1)^n}{n!}$。$\mathbb{Z}_{\le 0}$は集積点を持たないため$\Gamma$は$\mathbb{C}$上の有理型関数（<!--ref:argument-products#def-10-1|第{n}章 定義 {n}.1-->[第10章 定義 10.1](./ch10-argument-principle-and-rouche.md#def-10-1)<!--/ref-->）である。

一意性は<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref--> (2)から従う：$\mathcal{H}_0$（あるいは$(0, \infty)$）上で$\Gamma_0$に一致する任意の有理型関数は、一致集合が集積点を持つため極集合も値も$\Gamma$と一致する。

**ステップ3（漸化式・共役対称性・符号）.** 任意の$s \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$に対し$\operatorname{Re}(s) > -m$なる$m \in \mathbb{N}$をとると、$s \in U_m$かつ$s + 1 \in U_{m - 1}$ゆえ
$$
\begin{aligned}
s\Gamma(s)
&= s\cdot \frac{\Gamma_0(s + m)}{s(s + 1)\cdots(s + m - 1)} \\
&= \frac{\Gamma_0\bigl((s + 1) + (m - 1)\bigr)}{(s + 1)\cdots(s + m - 1)} \\
&= \Gamma_{m - 1}(s + 1) \\
&= \Gamma(s + 1).
\end{aligned}
$$
これを$m$回反復すれば$\Gamma(s) = \frac{\Gamma(s + m)}{s(s + 1)\cdots(s + m - 1)}$も得る。

また$s \in U_m$なら$\overline{s} \in U_m$であり、$\Gamma_0$の複素共役対称性より$\overline{\Gamma_0(s + m)} = \Gamma_0(\overline{s} + m)$ゆえ
$$
\begin{aligned}
\overline{\Gamma(s)}
&= \frac{\overline{\Gamma_0(s + m)}}{\overline{s}(\overline{s} + 1)\cdots(\overline{s} + m - 1)} \\
&= \Gamma_m(\overline{s}) \\
&= \Gamma(\overline{s}).
\end{aligned}
$$
実軸$x \in \mathbb{R} \setminus \mathbb{Z}_{\le 0}$では$\overline{\Gamma(x)} = \Gamma(x) \in \mathbb{R}$。さらに$x \in (-n - 1, -n)$（$n \in \mathbb{Z}_{\ge 0}$）では$x + n + 1 \in (0, 1)$ゆえ分子$\Gamma_0(x + n + 1) > 0$、分母$x(x + 1)\cdots(x + n)$の符号は$(-1)^{n+1}$だから$(-1)^{n+1}\Gamma(x) > 0$が従う。$\blacksquare$

ここで境界上の注意を確認しておこう。
- **漸化式と極**
  $\Gamma(s + 1) = s\Gamma(s)$は$s \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$で有限値として等しい。一方$s = 0$では$\Gamma(0)$が未定義（単純極）ゆえ右辺$s\Gamma(s)$へ直接代入はできないが、$s = 0$は積$s\Gamma(s)$の除去可能特異点であり、その除去値$\lim_{s \to 0} s\Gamma(s) = 1$が左辺$\Gamma(1) = 1$と一致する。また$s = -n$（$n \in \mathbb{N}$）では両辺とも単純極で、留数が左辺$\frac{(-1)^{n-1}}{(n - 1)!}$、右辺$(-n)\cdot\frac{(-1)^n}{n!} = \frac{(-1)^{n-1}}{(n - 1)!}$と一致する。
- **オイラー積分の収束域**
  $\Gamma(s)$は全平面へ有理型接続されたが、積分$\int_0^\infty e^{-t} t^{s - 1}\,dt$が収束するのは$\operatorname{Re}(s) > 0$に限られ、境界$\operatorname{Re}(s) = 0$および左半平面$\operatorname{Re}(s) < 0$では条件収束もしない。実際、$\sigma := \operatorname{Re}(s) \le 0$を固定する。$u \mapsto \operatorname{Re}(u^{s - 1})$は$u = 1$で値$1 > 0$をとる連続関数ゆえ、$c > 1$を$1$に十分近くとれば$[1, c]$上で$\operatorname{Re}(u^{s - 1}) > 0$となり、$A := \int_1^c u^{s - 1}\,du$は$\operatorname{Re}(A) > 0$、よって$A \ne 0$を満たす。任意の$0 < \varepsilon < 1/c$に対し$t = \varepsilon u$と置換すると
  $$
  \int_\varepsilon^{c\varepsilon} e^{-t} t^{s - 1}\,dt
  = \varepsilon^s \int_1^c e^{-\varepsilon u} u^{s - 1}\,du.
  $$
  $[1, c]$上では$|e^{-\varepsilon u} u^{s - 1} - u^{s - 1}| \le (1 - e^{-\varepsilon c}) u^{\sigma - 1} \le 1 - e^{-\varepsilon c} \to 0$（$\varepsilon \to 0+$）と一様収束するため右辺の積分は$A \ne 0$へ収束する一方、$|\varepsilon^s| = \varepsilon^\sigma \ge 1$である。よって$\left|\int_\varepsilon^{c\varepsilon} e^{-t} t^{s - 1}\,dt\right|$は$\varepsilon \to 0+$で$0$へ収束せず、広義積分の収束に対するコーシー条件に反する。たとえば実数$s = -\frac{1}{2}$では$\Gamma\bigl(-\frac{1}{2}\bigr) = \frac{\Gamma(1/2)}{-1/2} = -2\Gamma\bigl(\frac{1}{2}\bigr) < 0$（<!--ref:gamma-function#sec-12-3|§{n}.3-->[§12.3](#sec-12-3)<!--/ref-->で$-2\sqrt{\pi}$と確定）であり、正の被積分関数$e^{-t} t^{-3/2}$の積分では決して得られない。

::: tip ここを覚えておこう（後の章への伏線）：$\Gamma(s)$の非正整数極と$\zeta(s)$の「自明な零点」
<!--ref:gamma-function#thm-12-1|定理 {n}.1-->[定理 12.1](#thm-12-1)<!--/ref-->の単純極$s = 0, -1, -2, \dots$は、<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->・<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->で決定的な役割を果たします（以下は後の章の見通しの先取りです）。実際の証明では、まず<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->でハンケル積分表示から$\zeta(-2k) = 0$（$k \in \mathbb{N}$、自明な零点）を先に示し、続く<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->でその零点が$s = -2k$における$\Gamma(s/2)$の単純極を打ち消すことなどから、完備化関数$\xi(s) = \frac{1}{2}s(s - 1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$の整関数性を証明します。後から$\xi(s)$の整関数性を見ると、$s = -2k$での$\Gamma(s/2)$の単純極を打ち消すために$\zeta(-2k) = 0$が必要となる、という対応が鮮やかに浮かび上がります。
:::

---

<a id="sec-12-2"></a>
## §12.2 $1/\Gamma(s)$のワイエルシュトラス無限積と$\Gamma(s)$の無零点性

::: prereq
### $\zeta(2)$級数の収束 | <!--ref:zeta-euler#lem-4-1|第{n}章 §{n}.1 補題 {n}.1-->[第4章 §4.1 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->
$\sum_{n=1}^\infty n^{-2} < \infty$の収束性。

### オイラー・マスケローニ定数の存在 | <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->
調和数$H_N = \sum_{n=1}^N \frac{1}{n}$に対する$\gamma_{\mathrm{E}} = \lim_{N \to \infty}(H_N - \log N) \in (0, 1)$の存在。

### 複素指数関数 | <!--ref:complex-powers#prop-6-2|第{n}章 §{n}.3 命題 {n}.2-->[第6章 §6.3 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref-->
指数法則$e^{z+w} = e^z e^w$と無零点性$e^z \ne 0$。

### 除去可能特異点定理 | <!--ref:residues#thm-9-2|第{n}章 §{n}.2 定理 {n}.2-->[第9章 §9.2 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref-->
有限極限を持つ孤立特異点の正則な補完。

### 正則関数の無限積 | <!--ref:infinite-products#thm-11-1|第{n}章 §{n}.1 定理 {n}.1-->[第11章 §11.1 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref-->
無限積の広義一様収束・整関数性・零点と重複度・項別対数微分。

### $\Gamma(s)$の有理型解析接続 | <!--ref:gamma-function#thm-12-1|§{n}.1 定理 {n}.1-->[§12.1 定理 12.1](#thm-12-1)<!--/ref-->
$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上の正則性、漸化式$\Gamma(s + 1) = s\Gamma(s)$、極と留数。
:::

実軸$\mathbb{R} \setminus \mathbb{Z}_{\le 0}$上では$\Gamma(x) \ne 0$と分かった。「では複素平面全体でも$\Gamma(s)$は零点を持たないか」という問いは、<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->で$\zeta(s)$を$\xi(s)$へ完備化し、<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->で$\xi(s)$の零点と$\zeta(s)$の非自明零点を$1$対$1$に対応づけて分類するうえで欠かせない要石である。もし$\Gamma(s)$がどこかに隠れた零点を持っていたら、$\xi(s)$の零点に「偽の非自明零点」が混ざってしまうからである！

この無零点性と$1/\Gamma(s)$の無限積を一挙に掴むアイデアは驚くほど明快である。オイラー積分$\int_0^\infty e^{-t} t^{s - 1}\,dt$では無限区間の指数関数$e^{-t}$のせいで直接計算しにくい。そこで**カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）の名で知られる極限公式へ至る現代的な組み立てとして、極限$(1 - t/N)^N \to e^{-t}$に着目し、**$e^{-t}$を有限区間$[0, N]$上の多項式$(1 - t/N)^N$に置き換える**<!--mn:mn-12-3-->。すると置換$u = t/N$と部分積分の繰り返しだけで、積分は$N^s$と有理式の積
$$
\int_0^N \left(1 - \frac{t}{N}\right)^N t^{s - 1}\,dt
= \frac{N!\, N^s}{s(s + 1)\cdots(s + N)}
$$
に化ける！ 分子の$N^s = e^{s\log N}$は零点を持たないため、この有限近似は零点を持たず、分母$s(s + 1)\cdots(s + N)$の零点$0, -1, \dots, -N$が極の候補として露わになる。

::: margin mn-12-3 | なぜ$N^s$と有理式の積になるのか | $e^{-t}$を有限区間$[0, N]$上の多項式$(1 - t/N)^N$に置き換える
$u = t/N$と置換すると$(1 - u)^N$は$u = 1$で$0$になる$N$次多項式ゆえ、$u^{s - 1}$を積分して$(1 - u)^N$を微分する部分積分を$N$回繰り返すと、境界項がすべて消えて$N!$を含む積分$\frac{N!}{s(s + 1)\cdots(s + N - 1)}\int_0^1 u^{s + N - 1}\,du$が残り、最後に$\int_0^1 u^{s + N - 1}\,du = \frac{1}{s + N}$と評価して有理式$\frac{N!}{s(s + 1)\cdots(s + N)}$になります。そこに置換$t = Nu$のヤコビアンとべき乗から生じる因子$N^s$が掛かるため、全体は$N^s$と有理式の積になります。
:::

<a id="lem-12-2"></a>
> **補題 12.2（補助積分$\int_0^1 u^{s - 1}(1 - u)^N\,du$の厳密値と指数近似評価）**
> 1. 任意の$N \in \mathbb{Z}_{\ge 0}$と$\operatorname{Re}(s) > 0$に対し、広義積分
>
>    $$
>    J_N(s) := \int_0^1 u^{s - 1}(1 - u)^N\,du
>    $$
>
>    は絶対収束し、
>
>    $$
>    J_N(s) = \frac{N!}{s(s + 1)\cdots(s + N)}
>    $$
>
>    が成り立つ。
> 2. 任意の$N \in \mathbb{N}$と$t \in [0, N]$に対して、
>
>    $$
>    0 \le e^{-t} - \left(1 - \frac{t}{N}\right)^N \le \frac{t^2}{N}e^{-t}
>    $$
>
>    が成り立つ。

**証明.** **(1)** $u \in (0, 1]$で$|u^{s - 1}(1 - u)^N| \le u^{\operatorname{Re}(s) - 1}$ゆえ絶対収束する。$N$に関する帰納法で示す。$N = 0$は$\operatorname{Re}(s) > 0$より$\varepsilon^s \to 0$（$\varepsilon \to 0+$）だから
$$
\begin{aligned}
J_0(s)
&= \lim_{\varepsilon \to 0+}\int_\varepsilon^1 u^{s - 1}\,du \\
&= \lim_{\varepsilon \to 0+}\frac{1 - \varepsilon^s}{s} \\
&= \frac{1}{s}.
\end{aligned}
$$
$N - 1$での成立を仮定し（$N \ge 1$）、$[\varepsilon, 1]$（$0 < \varepsilon < 1$）上で部分積分すると、
$$
\begin{aligned}
\int_\varepsilon^1 u^{s - 1}(1 - u)^N\,du
&= \left[\frac{u^s}{s}(1 - u)^N\right]_\varepsilon^1 \\
&\quad + \frac{N}{s}\int_\varepsilon^1 u^s (1 - u)^{N - 1}\,du.
\end{aligned}
$$
$u = 1$の境界項は$0$、$u = \varepsilon$の境界項は$\left|\frac{\varepsilon^s}{s}(1 - \varepsilon)^N\right| \le \frac{\varepsilon^{\operatorname{Re}(s)}}{|s|} \to 0$。$\operatorname{Re}(s + 1) > 0$ゆえ極限と帰納法の仮定から
$$
\begin{aligned}
J_N(s)
&= \frac{N}{s}\cdot \frac{(N - 1)!}{(s + 1)\cdots(s + N)} \\
&= \frac{N!}{s(s + 1)\cdots(s + N)}
\end{aligned}
$$
を得る。

**(2)** 任意の実数$x \in \mathbb{R}$に対し、$h(x) := e^x - (1 + x)$は$h(0) = 0$かつ$h'(x) = e^x - 1$が$x < 0$で負、$x > 0$で正ゆえ、$1 + x \le e^x$が成り立つ。いま$u \in [0, 1]$に対し、$x = -u$を代入すれば$1 - u \le e^{-u}$、また$x = u$とした$1 + u \le e^u$の両辺に$1 - u \ge 0$を掛けると$1 - u^2 \le (1 - u)e^u$、さらに$e^{-u} > 0$を掛けて$(1 - u^2)e^{-u} \le 1 - u$を得る。

また$x \in [0, 1]$と$N \in \mathbb{N}$に対するベルヌーイの不等式$(1 - x)^N \ge 1 - Nx$は、$N = 1$で等号、帰納ステップ$(1 - x)^{N + 1} \ge (1 - Nx)(1 - x) = 1 - (N + 1)x + Nx^2 \ge 1 - (N + 1)x$より成り立つ。

$t \in [0, N]$に対し$u := t/N \in [0, 1]$とおき、$0 \le (1 - u^2)e^{-u} \le 1 - u \le e^{-u}$を$N$乗して$x := u^2$へベルヌーイの不等式を適用すれば、
$$
\begin{aligned}
\left(1 - \frac{t^2}{N}\right)e^{-t}
&\le \left(1 - \frac{t^2}{N^2}\right)^N e^{-t} \\
&\le \left(1 - \frac{t}{N}\right)^N \\
&\le e^{-t}.
\end{aligned}
$$
各辺を$e^{-t}$から引けば主張を得る。$\blacksquare$

<!--ref:gamma-function#lem-12-2|補題 {n}.2-->[補題 12.2](#lem-12-2)<!--/ref-->から、$\Gamma(s)$を有理式とべき乗の極限で表す**ガウスの極限公式**（Gauss's limit formula）が従う。

<a id="prop-12-1"></a>
> **命題 12.1（ガウスの極限公式）**
> 各$N \in \mathbb{N}$と$s \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$に対し、
>
> $$
> G_N(s) := \frac{N!\, N^s}{s(s + 1)\cdots(s + N)}
> $$
>
> と定める（$N^s := \exp(s\log N)$）。このとき$G_N(s)$は$N \to \infty$で$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上$\Gamma(s)$へ広義一様収束し、とくにすべての$s \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$で
>
> $$
> \Gamma(s) = \lim_{N \to \infty} G_N(s)
> $$
>
> が成り立つ。

**証明.** まず$s \in \mathcal{H}_0$（$\sigma := \operatorname{Re}(s) > 0$）とする。上の補助積分$J_N(s)$で$u = t/N$（$0 < \varepsilon < 1$）と置換すると
$$
\begin{aligned}
&\int_{\varepsilon N}^N \left(1 - \frac{t}{N}\right)^N t^{s - 1}\,dt \\
&\quad = N^s \int_\varepsilon^1 u^{s - 1}(1 - u)^N\,du,
\end{aligned}
$$
$\varepsilon \to 0+$として$G_N(s) = N^s J_N(s) = \int_0^N \left(1 - \frac{t}{N}\right)^N t^{s - 1}\,dt$を得る。上の指数近似評価と$|t^{s - 1}| = t^{\sigma - 1}$から、
$$
\begin{aligned}
|\Gamma(s) - G_N(s)|
&\le \int_0^N \left|e^{-t} - \left(1 - \frac{t}{N}\right)^N\right| t^{\sigma - 1}\,dt \\
&\quad + \int_N^\infty e^{-t} t^{\sigma - 1}\,dt \\
&\le \frac{1}{N}\int_0^\infty e^{-t} t^{\sigma + 1}\,dt \\
&\quad + \int_N^\infty e^{-t} t^{\sigma - 1}\,dt \\
&= \frac{\Gamma(\sigma + 2)}{N}
+ \int_N^\infty e^{-t} t^{\sigma - 1}\,dt.
\end{aligned}
$$
任意の非空コンパクト集合$K \subset \mathcal{H}_0$上で$\sigma_1 \le \sigma \le \sigma_2$（$\sigma_1 > 0$）とおけば、$N \ge 1$で尾部積分は$\int_N^\infty e^{-t} t^{\sigma_2 - 1}\,dt \to 0$、また$\Gamma(\sigma + 2) \le \int_0^1 e^{-t} t^{\sigma_1 + 1}\,dt + \int_1^\infty e^{-t} t^{\sigma_2 + 1}\,dt =: C_K$ゆえ、$G_N \to \Gamma$は$\mathcal{H}_0$上で広義一様収束する。

次に一般の非空コンパクト集合$K \subset \mathbb{C} \setminus \mathbb{Z}_{\le 0}$をとり、$m \in \mathbb{Z}_{\ge 0}$を$m > -\min_{s \in K}\operatorname{Re}(s)$と選べば$K + m \subset \mathcal{H}_0$はコンパクトである（$m = 0$は証明済みゆえ$m \ge 1$とする）。$G_N(s + m)$と$G_N(s)$を比べると、すべての$s \in K$と$N \in \mathbb{N}$で
$$
\begin{aligned}
G_N(s)
&= \frac{G_N(s + m)}{s(s + 1)\cdots(s + m - 1)} \\
&\quad \times \prod_{j=1}^m \left(1 + \frac{s + j}{N}\right).
\end{aligned}
$$
$N \to \infty$で$G_N(s + m) \to \Gamma(s + m)$および$\prod_{j=1}^m (1 + \frac{s + j}{N}) \to 1$は$K$上一様であり、分母の逆数も$K$上有界ゆえ、前節の漸化式より$G_N \to \Gamma$は$K$上一様収束する。$\blacksquare$

ここで「$G_N(s) \to \Gamma(s)$だから逆数をとって$\frac{1}{\Gamma(s)} = \lim \frac{1}{G_N(s)}$」と急いでしまうと、**$\Gamma(s) \ne 0$をまだ証明していないのに$\Gamma(s)$で割る循環論法**に陥ってしまう。$G_N(s)$は$N$が有限のあいだ常に非零だが、無限極限をとった瞬間に値が$0$へ潰れる関数（たとえば$e^{-N} \to 0$）もいくらでもあるからである。

この罠を鮮やかに回避するには、逆数側の関数$W(s) := s e^{\gamma_{\mathrm{E}} s} \prod_{n=1}^\infty (1 + s/n)e^{-s/n}$を**ガウスの極限とは独立に整関数として構成**してしまい、有限段階の積$G_N(s) P_N(s) = \exp\bigl((\gamma_{\mathrm{E}} - H_N + \log N)s\bigr)$で$N \to \infty$の極限をとって$\Gamma(s) W(s) = 1$を一発で確定させればよい！ すると$\Gamma(s_0) = 0$となる点は$0 \cdot W(s_0) = 1$と矛盾するため存在しえず、$\Gamma(s)$の無零点性と$1/\Gamma(s) = W(s)$が同時に証明される<!--mn:mn-12-4-->。

::: margin mn-12-4 | 循環論法を断ち切る要 | $\Gamma(s)$の無零点性と$1/\Gamma(s) = W(s)$が同時に証明される
この段階で$\Gamma(s) \ne 0$は一切使っていません。$G_N(s) \to \Gamma(s)$と$P_N(s) \to W(s)$はいずれも有限値への極限なのでそのまま掛けられ、$\Gamma(s)W(s) = 1$を先に確定させた帰結として$\Gamma(s) \ne 0$と$1/\Gamma(s) = W(s)$が導かれます。
:::

<a id="thm-12-2"></a>
> **定理 12.2（$1/\Gamma(s)$のワイエルシュトラス無限積・$\Gamma(s)$の無零点性・対数微分）**
> 1. **整関数の無限積と$\Gamma(s)W(s) = 1$**
>    無限積
>
>    $$
>    W(s) := s e^{\gamma_{\mathrm{E}} s}
>    \prod_{n=1}^\infty \left(1 + \frac{s}{n}\right)e^{-s/n}
>    $$
>
>    は$\mathbb{C}$上で広義一様収束する**整関数**であり、零点はちょうど$\mathbb{Z}_{\le 0}$上の**単純零点**（重複度$1$）である。さらにすべての$s \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$で
>
>    $$
>    \Gamma(s)W(s) = 1.
>    $$
>
> 2. **$\Gamma(s)$の無零点性と$1/\Gamma(s)$の整関数性**
>    $\Gamma(s)$は$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上で**零点を持たない**。逆数$\frac{1}{\Gamma(s)}$は各$-n \in \mathbb{Z}_{\le 0}$での値を$0$と補完することで整関数へ延長され、すべての$s \in \mathbb{C}$で
>
>    $$
>    \frac{1}{\Gamma(s)}
>    = s e^{\gamma_{\mathrm{E}} s}
>    \prod_{n=1}^\infty \left(1 + \frac{s}{n}\right)e^{-s/n}
>    $$
>
>    が成り立つ。また各$n \in \mathbb{Z}_{\ge 0}$で$\left.\frac{d}{ds}\left(\frac{1}{\Gamma(s)}\right)\right|_{s=-n} = (-1)^n n!$である。
> 3. **対数微分$\Gamma'(s)/\Gamma(s)$の部分分数展開**
>    $\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上で、
>
>    $$
>    \frac{\Gamma'(s)}{\Gamma(s)}
>    = -\gamma_{\mathrm{E}} - \frac{1}{s}
>    - \sum_{n=1}^\infty \left(\frac{1}{s + n} - \frac{1}{n}\right)
>    $$
>
>    が広義一様かつ各コンパクト集合上で絶対収束する。とくに$\Gamma'(1) = -\gamma_{\mathrm{E}}$である。

**証明.** **(1)** $E_1(w) := (1 - w)e^w$に対し、$e^w = \sum_{k=0}^\infty \frac{w^k}{k!}$より
$$
\begin{aligned}
E_1(w) - 1
&= (1 - w)\sum_{k=0}^\infty \frac{w^k}{k!} - 1 \\
&= \sum_{k=2}^\infty \frac{w^k}{k!} - \sum_{k=2}^\infty \frac{w^k}{(k - 1)!} \\
&= -\sum_{k=2}^\infty \frac{k - 1}{k!}w^k.
\end{aligned}
$$
望遠鏡和$\sum_{k=2}^\infty \frac{k - 1}{k!} = \sum_{k=2}^\infty \bigl(\frac{1}{(k - 1)!} - \frac{1}{k!}\bigr) = 1$ゆえ、$|w| \le 1$で
$$
\begin{aligned}
|E_1(w) - 1|
&\le |w|^2 \sum_{k=2}^\infty \frac{k - 1}{k!} \\
&= |w|^2.
\end{aligned}
$$
$f_n(s) := E_1(-s/n) - 1$とおくと$1 + f_n(s) = (1 + s/n)e^{-s/n}$。任意の非空コンパクト集合$K \subset \mathbb{C}$で$M := \max_{s \in K}|s|$とおけば、$n \ge M$で$\sup_{s \in K}|f_n(s)| \le \frac{M^2}{n^2}$であり、<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->より$\sum_{n=1}^\infty \sup_{s \in K}|f_n(s)| < \infty$。

まず<!--ref:infinite-products#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref--> (1), (2)と指数関数の無零点性（<!--ref:complex-powers#prop-6-2|第{n}章 命題 {n}.2-->[第6章 命題 6.2](./ch06-holomorphic-and-complex-powers.md#prop-6-2)<!--/ref--> (1)）から、$W_0(s) := \prod_{n=1}^\infty (1 + s/n)e^{-s/n}$は$\mathbb{C}$上で広義一様収束する整関数であり、$s = -1, -2, \dots$の各点では該当する$1$因子$(1 + s/n)e^{-s/n}$だけが$1$位の零点を持ち、それ以外の点には零点を持たない（とくに$W_0(0) = 1$である）。

次に、指数関数$e^{\gamma_{\mathrm{E}} s}$が$\mathbb{C}$上で非零であることと因子$s$が$s = 0$のみに$1$位の零点を持つこと、および$s e^{\gamma_{\mathrm{E}} s}$が任意のコンパクト集合上で有界であることから、$W(s) = s e^{\gamma_{\mathrm{E}} s} W_0(s)$こそがまさに部分積
$$
P_N(s) := s e^{\gamma_{\mathrm{E}} s} \prod_{n=1}^N \left(1 + \frac{s}{n}\right)e^{-s/n}
$$
の広義一様極限となる整関数であり、その零点は$s = 0$（$W_0(0) = 1 \ne 0$）と$W_0$の零点$s = -1, -2, \dots$を合わせた非正整数全体$\mathbb{Z}_{\le 0}$上の単純零点となる。

いま任意の$s \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$を固定する。$s(s + 1)\cdots(s + N) = s\,N!\prod_{n=1}^N (1 + s/n)$より$G_N(s) = \frac{N^s}{s\prod_{n=1}^N (1 + s/n)}$であり、$H_N = \sum_{n=1}^N \frac{1}{n}$に注意すると、
$$
\begin{aligned}
G_N(s) P_N(s)
&= \frac{N^s e^{\gamma_{\mathrm{E}} s}}{\prod_{n=1}^N (1 + s/n)} \\
&\quad \times \prod_{n=1}^N \left(1 + \frac{s}{n}\right)e^{-s/n} \\
&= N^s e^{\gamma_{\mathrm{E}} s - H_N s} \\
&= \exp\bigl((\gamma_{\mathrm{E}} - H_N + \log N)s\bigr).
\end{aligned}
$$
$N \to \infty$で左辺はガウスの極限公式より$\Gamma(s)W(s)$へ、右辺は<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)より$\exp(0) = 1$へ収束する。ゆえにすべての$s \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$で$\Gamma(s)W(s) = 1$が成り立つ。

**(2)** $\Gamma(s)W(s) = 1$より任意の$s \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$で$\Gamma(s) \ne 0$かつ$\frac{1}{\Gamma(s)} = W(s)$。各$-n \in \mathbb{Z}_{\le 0}$では$\lim_{s \to -n}\frac{1}{\Gamma(s)} = W(-n) = 0$ゆえ、除去可能特異点（<!--ref:residues#thm-9-2|第{n}章 定理 {n}.2-->[第9章 定理 9.2](./ch09-laurent-series-and-residues.md#thm-9-2)<!--/ref--> (1)）を$0$で補完すれば$\mathbb{C}$全域で$\frac{1}{\Gamma(s)} = W(s)$となる。また前節の留数公式$\lim_{s \to -n}(s + n)\Gamma(s) = \frac{(-1)^n}{n!}$から、
$$
\begin{aligned}
W'(-n)
&= \lim_{s \to -n}\frac{W(s) - W(-n)}{s + n} \\
&= \lim_{s \to -n}\frac{1}{(s + n)\Gamma(s)} \\
&= (-1)^n n!.
\end{aligned}
$$

**(3)** $\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上で$\Gamma(s)W(s) = 1$を微分すると$\frac{\Gamma'(s)}{\Gamma(s)} = -\frac{W'(s)}{W(s)}$。各$n \in \mathbb{N}$で$\frac{f_n'(s)}{1 + f_n(s)} = \frac{1}{s + n} - \frac{1}{n}$ゆえ、<!--ref:infinite-products#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](./ch11-infinite-products-and-sine.md#thm-11-1)<!--/ref--> (3)を$W_0$へ適用すると、$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上で
$$
\begin{aligned}
\frac{W'(s)}{W(s)}
&= \gamma_{\mathrm{E}} + \frac{1}{s} + \frac{W_0'(s)}{W_0(s)} \\
&= \gamma_{\mathrm{E}} + \frac{1}{s} \\
&\quad + \sum_{n=1}^\infty \left(\frac{1}{s + n} - \frac{1}{n}\right)
\end{aligned}
$$
が広義一様かつ各コンパクト集合上で絶対収束する。符号を反転すれば主張を得る。とくに$s = 1$では$\Gamma(1) = 1$と望遠鏡和$\sum_{n=1}^\infty \bigl(\frac{1}{n + 1} - \frac{1}{n}\bigr) = -1$より
$$
\begin{aligned}
\Gamma'(1)
&= \frac{\Gamma'(1)}{\Gamma(1)} \\
&= -\gamma_{\mathrm{E}} - 1 - (-1) \\
&= -\gamma_{\mathrm{E}}
\end{aligned}
$$
を得る。$\blacksquare$

実軸上で$\Gamma(x)$と$1/\Gamma(x)$を並べると、<!--ref:gamma-function#thm-12-1|定理 {n}.1-->[定理 12.1](#thm-12-1)<!--/ref-->と<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](#thm-12-2)<!--/ref-->が一望できる。$x > 0$で$\Gamma(x) > 0$であり、$x \to 0+$で$+\infty$、$x = 1, 2$で$1$、さらに$x \ge 1$では$\Gamma(x) \ge \int_2^3 e^{-t} t^{x - 1}\,dt \ge e^{-3} 2^{x - 1}$（整数点では$\Gamma(k + 1) = k!$）と、少なくとも指数関数の速さで増大する。一方、$x = 0, -1, -2, \dots$を跨ぐたびに$\Gamma(x)$は$\pm\infty$へ発散して符号を反転させるのに対し、$1/\Gamma(x)$は実軸全体で滑らかに横軸を横切り、$x = -n$での接線の傾きは$(-1)^n n!$となる。

<a id="fig-12-01"></a>
::: figure fig-12-01 対話型図解 12.1：実軸上の$\Gamma(x)$と$1/\Gamma(x)$の極・零点・留数
1. $x = 0, -1, -2, -3, -4$の$5$つの非正整数を順に選び、$\Gamma(x)$が各極を跨ぐたびに$\pm\infty$へ発散して符号を反転させる一方、$1/\Gamma(x)$が滑らかに横軸を横切る様子を見比べよう。
2. 刻み$h = \pm 0.1, \pm 0.01, \pm 0.001$を切り替え、極の近傍での積$h\,\Gamma(-n + h)$（有限な$h$での値）と極限値である留数$\frac{(-1)^n}{n!}$の違い・収束の様子を確かめよう。また$x = -n$での$1/\Gamma(x)$の傾き（符号付き）$(-1)^n n!$は留数$\frac{(-1)^n}{n!}$の逆数になっている。この傾きの絶対値は$n = 0, 1, 2, 3, 4$に対して$1, 1, 2, 6, 24$と急増する。
:::

::: tip ここを覚えておこう（後の章への伏線）：$1/\Gamma(s)$の積と$\Gamma'(s)/\Gamma(s)$の展開
<!--ref:gamma-function#thm-12-2|定理 {n}.2-->[定理 12.2](#thm-12-2)<!--/ref--> (2)の$\Gamma(s)$の無零点性により、<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->の完備化関数$\xi(s)$には$\Gamma(s/2)$からの余計な零点が混入しません。また同定理(2)の無限積は<!--ch:hadamard-product-->[第16章](./ch16-borel-caratheodory-and-hadamard-product.md)<!--/ch-->のアダマール積の見本であり、同定理(3)の$\Gamma'(s)/\Gamma(s)$は<!--ch:stirling-jensen-->[第15章](./ch15-stirling-formula-and-jensen.md)<!--/ch-->のスターリング評価や<!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->の零点個数公式$N(T)$で直接活躍します。
:::

---

<a id="sec-12-3"></a>
## §12.3 相補公式$\Gamma(s)\Gamma(1 - s) = \frac{\pi}{\sin\pi s}$とルジャンドルの倍数公式

::: prereq
### 調和数と$\gamma_{\mathrm{E}}$ | <!--ref:zeta-wall#thm-5-3|第{n}章 §{n}.3 定理 {n}.3-->[第5章 §5.3 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref-->
$H_N - \log N \to \gamma_{\mathrm{E}}$（$N \to \infty$）。

### 導関数が零の正則関数 | <!--ref:complex-powers#prop-6-1|第{n}章 §{n}.2 命題 {n}.1-->[第6章 §6.2 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref-->
連結領域上で$h' \equiv 0$を満たす正則関数は定数に限ること。

### 正弦関数の無限積表示 | <!--ref:infinite-products#thm-11-2|第{n}章 §{n}.3 定理 {n}.2-->[第11章 §11.3 定理 11.2](./ch11-infinite-products-and-sine.md#thm-11-2)<!--/ref-->
すべての$z \in \mathbb{C}$に対する$\sin(\pi z) = \pi z \prod_{n=1}^\infty \left(1 - \frac{z^2}{n^2}\right)$。

### $\Gamma(s)$の有理型解析接続と漸化式 | <!--ref:gamma-function#thm-12-1|§{n}.1 定理 {n}.1-->[§12.1 定理 12.1](#thm-12-1)<!--/ref-->
$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上の正則性、漸化式$\Gamma(s + 1) = s\Gamma(s)$、および正の実軸での正値性。

### $1/\Gamma(s)$の無限積と対数微分 | <!--ref:gamma-function#thm-12-2|§{n}.2 定理 {n}.2-->[§12.2 定理 12.2](#thm-12-2)<!--/ref-->
$1/\Gamma(s)$のワイエルシュトラス無限積、$\Gamma(s)$の無零点性、$\Gamma'(s)/\Gamma(s)$の部分分数展開。
:::

なぜ$1/\Gamma(s)$と$1/\Gamma(1 - s)$を掛け合わせると、$\sin(\pi s)/\pi$になるのだろうか。極と零点の位置を見比べてみよう。$W(s) = 1/\Gamma(s)$は$s = 0, -1, -2, \dots$に単純零点を持ち、反転した$W(1 - s) = 1/\Gamma(1 - s)$は$1 - s = 0, -1, -2, \dots$、すなわち**$s = 1, 2, 3, \dots$に単純零点**を持つ<!--mn:mn-12-5-->。すると$W(s)W(1 - s)$の零点集合は$0$以下の整数と正の整数がぴったり合わさった**整数全体$\mathbb{Z}$**となる。

もっとも、ここで注意が必要である。<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->で見た$e^{z^2}\sin(\pi z)$のように、零点集合が一致するだけでは零点を持たない指数因子$e^{g(s)}$のズレを排除できない。実際の証明では、まず$W(s)$と$W(-s)$の有限部分積の積$P_N(s)P_N(-s)$をとることで指数因子$e^{\pm\gamma_{\mathrm{E}} s}$と$e^{\mp s/n}$が有限段階で直接打ち消し合い、$-s^2\prod_{n=1}^N (1 - s^2/n^2)$から<!--ch:infinite-products-->[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->の正弦無限積によって$W(s)W(-s) = -\frac{s}{\pi}\sin(\pi s)$が得られる（こうして$e^{g(s)}$の曖昧さは最初から入り込まない）。そのうえで$s \ne 0$で漸化式から従う$W(1 - s) = -\frac{W(-s)}{s}$を組み合わせ、$s = 0$は連続性で補うことで、目的の$W(s)W(1 - s) = \frac{\sin(\pi s)}{\pi}$が鮮やかに導かれる！

::: margin mn-12-5 | 相補公式における極と零点のペアリング | $s = 1, 2, 3, \dots$に単純零点
$\Gamma(s)$は非正整数$0, -1, -2, \dots$に$1$位の極を持ち、$\Gamma(1 - s)$はそれを$s = \frac{1}{2}$に関して折り返した正の整数$1, 2, 3, \dots$に$1$位の極を持ちます。互いに$1$点も重ならずに整数格子$\mathbb{Z}$全体を支え合うこの配置が、右辺$\frac{\pi}{\sin(\pi s)}$の極集合$\mathbb{Z}$と一致する理由です。
:::

そしてもう$1$つ、$s$を$2s$へ倍にする**ルジャンドルの倍数公式**（Legendre duplication formula）も不思議な規則性を持っている。$\Gamma(s)\Gamma(s + \frac{1}{2})$の極集合を見ると、$\Gamma(s)$が$0, -1, -2, \dots$に、$\Gamma(s + \frac{1}{2})$が$-\frac{1}{2}, -\frac{3}{2}, -\frac{5}{2}, \dots$に極を持つため、$2$つが噛み合って半整数格子$\frac{1}{2}\mathbb{Z}_{\le 0}$（集合としては$\{0, -\frac{1}{2}, -1, -\frac{3}{2}, \dots\}$）を隙間なく埋め尽くす<!--mn:mn-12-6-->。これはまさに$\Gamma(2s)$の極集合に等しい。ここでも「極が同じだから比が定数だ」と短絡することはできず、対数微分の級数和を比較することで比$F(s) = \Gamma(s)\Gamma(s + \frac{1}{2})/\Gamma(2s)$の対数微分が$-2\log 2 = -\log 4$に等しいこと（したがって対数微分$+2\log 2$を持つ$2^{2s}$を掛けて負号を打ち消した$2^{2s}F(s)$の導関数が恒等的に$0$になること）を示し、最後に$s = \frac{1}{2}$を代入して定数$2\sqrt{\pi}$を決定するのである。

::: margin mn-12-6 | 整数格子と半整数格子の噛み合い | 半整数格子$\frac{1}{2}\mathbb{Z}_{\le 0}$
$s = 1$では$\Gamma(1)\Gamma(3/2) = \frac{1}{2}\sqrt{\pi}$、$s = \frac{1}{2}$では$\Gamma(1/2)\Gamma(1) = \sqrt{\pi}$であり、どちらも$2^{1 - 2s}\sqrt{\pi}\,\Gamma(2s)$と一致します。実は一般の$m \in \mathbb{N}$に対するガウスの乗法公式$\prod_{j=0}^{m-1}\Gamma(s + j/m) = (2\pi)^{(m-1)/2} m^{1/2 - ms}\Gamma(ms)$の$m = 2$の場合がルジャンドルの倍数公式です。
:::

<a id="thm-12-3"></a>
> **定理 12.3（オイラーの相補公式・$\Gamma(1/2) = \sqrt{\pi}$・ルジャンドルの倍数公式）**
> 1. **オイラーの相補公式**
>    すべての$s \in \mathbb{C}$に対して整関数の恒等式
>
>    $$
>    \frac{1}{\Gamma(s)\Gamma(1 - s)} = \frac{\sin(\pi s)}{\pi}
>    $$
>
>    が成り立つ。とくにすべての$s \in \mathbb{C} \setminus \mathbb{Z}$に対して
>
>    $$
>    \Gamma(s)\Gamma(1 - s) = \frac{\pi}{\sin(\pi s)}
>    $$
>
>    が成り立つ（両辺共通の極集合$\mathbb{Z}$を除いた$\mathbb{C} \setminus \mathbb{Z}$上で点ごとに一致する有理型恒等式）。
> 2. **半整数の基本値とガウス積分**
>
>    $$
>    \begin{aligned}
>    \Gamma\left(\frac{1}{2}\right) &= \sqrt{\pi}, \\
>    \int_{-\infty}^\infty e^{-x^2}\,dx &= \sqrt{\pi}.
>    \end{aligned}
>    $$
>
> 3. **ルジャンドルの倍数公式**
>    $\frac{1}{2}\mathbb{Z}_{\le 0} := \left\{-\frac{k}{2} : k \in \mathbb{Z}_{\ge 0}\right\}$とおく。すべての$s \in \mathbb{C} \setminus \frac{1}{2}\mathbb{Z}_{\le 0}$に対して
>
>    $$
>    \Gamma(s)\Gamma\left(s + \frac{1}{2}\right)
>    = 2^{1 - 2s}\sqrt{\pi}\,\Gamma(2s)
>    $$
>
>    が成り立つ（$2^{1 - 2s} := \exp\bigl((1 - 2s)\log 2\bigr)$、両辺共通の極集合$\frac{1}{2}\mathbb{Z}_{\le 0}$を除いた有理型恒等式）。

**証明.** **(1)** 整関数$W(s) := \frac{1}{\Gamma(s)}$の部分積$P_N(s) := s e^{\gamma_{\mathrm{E}} s}\prod_{n=1}^N \left(1 + \frac{s}{n}\right)e^{-s/n}$を用いる。すべての$s \in \mathbb{C}$と$N \in \mathbb{N}$で指数因子が相殺し、
$$
\begin{aligned}
P_N(s)P_N(-s)
&= -s^2 e^{\gamma_{\mathrm{E}} s - \gamma_{\mathrm{E}} s} \\
&\quad \times \prod_{n=1}^N \left(1 - \frac{s^2}{n^2}\right)e^{-s/n + s/n} \\
&= -s^2 \prod_{n=1}^N \left(1 - \frac{s^2}{n^2}\right).
\end{aligned}
$$
$N \to \infty$で左辺は前節の無限積の収束より$W(s)W(-s)$へ、右辺は<!--ref:infinite-products#thm-11-2|第{n}章 定理 {n}.2-->[第11章 定理 11.2](./ch11-infinite-products-and-sine.md#thm-11-2)<!--/ref-->より$-\frac{s}{\pi}\sin(\pi s)$へ収束する。ゆえにすべての$s \in \mathbb{C}$で$W(s)W(-s) = -\frac{s}{\pi}\sin(\pi s)$。

他方、漸化式より$s \in \mathbb{C} \setminus \mathbb{Z}$で$\Gamma(1 - s) = (-s)\Gamma(-s)$、逆数をとって$W(1 - s) = -\frac{W(-s)}{s}$ゆえ、
$$
\begin{aligned}
W(s)W(1 - s)
&= -\frac{W(s)W(-s)}{s} \\
&= \frac{\sin(\pi s)}{\pi}.
\end{aligned}
$$
両辺は$\mathbb{C}$上で連続かつ$\mathbb{C} \setminus \mathbb{Z}$は稠密だから、すべての$s \in \mathbb{C}$で$W(s)W(1 - s) = \frac{\sin(\pi s)}{\pi}$が成り立つ。$s \in \mathbb{C} \setminus \mathbb{Z}$では両辺非零ゆえ逆数をとって$\Gamma(s)\Gamma(1 - s) = \frac{\pi}{\sin(\pi s)}$を得る。なお<!--ref:residues#thm-9-4|第{n}章 定理 {n}.4-->[第9章 定理 9.4](./ch09-laurent-series-and-residues.md#thm-9-4)<!--/ref-->で鍵穴周回路により計算した反射積分$\int_0^\infty \frac{x^{s - 1}}{1 + x}\,dx = \frac{\pi}{\sin(\pi s)}$（$0 < \operatorname{Re}(s) < 1$）と合わせれば、$\Gamma(s)\Gamma(1 - s) = \int_0^\infty \frac{x^{s - 1}}{1 + x}\,dx$という結びつきも従う。

**(2)** (1)に$s = \frac{1}{2}$を代入すると$\Gamma\bigl(\frac{1}{2}\bigr)^2 = \pi$。正の実軸上の正値性より$\Gamma\bigl(\frac{1}{2}\bigr) > 0$ゆえ$\Gamma\bigl(\frac{1}{2}\bigr) = \sqrt{\pi}$である。また$0 < \varepsilon < R$で$t = x^2$（$dt = 2x\,dx$）と置換すると
$$
\int_{\varepsilon^2}^{R^2} e^{-t} t^{-1/2}\,dt
= 2\int_\varepsilon^R e^{-x^2}\,dx.
$$
$\varepsilon \to 0+,\ R \to +\infty$として$2\int_0^\infty e^{-x^2}\,dx = \Gamma\bigl(\frac{1}{2}\bigr) = \sqrt{\pi}$、偶関数性より$\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$を得る。

**(3)** $E := \frac{1}{2}\mathbb{Z}_{\le 0}$、$\Omega := \mathbb{C} \setminus E$とおく。$\mathbb{C} \setminus (-\infty, 0]$は$1$中心の星形ゆえ弧状連結であり、$(-\infty, 0] \setminus E$の各点$x$は垂直線分$x + it$（$0 \le t \le 1$）で$x + i$へ結べるから、$\Omega$は連結領域である。

$s \in \Omega$のとき$s,\ s + \frac{1}{2},\ 2s \notin \mathbb{Z}_{\le 0}$ゆえ、$\Gamma$の正則性と無零点性より
$$
F(s) := \frac{\Gamma(s)\Gamma\bigl(s + \frac{1}{2}\bigr)}{\Gamma(2s)}
$$
は$\Omega$上で正則かつ非零であり、対数微分は
$$
\begin{aligned}
\frac{F'(s)}{F(s)}
&= \frac{\Gamma'(s)}{\Gamma(s)} \\
&\quad + \frac{\Gamma'\bigl(s + \frac{1}{2}\bigr)}{\Gamma\bigl(s + \frac{1}{2}\bigr)} \\
&\quad - 2\frac{\Gamma'(2s)}{\Gamma(2s)}.
\end{aligned}
$$
対数微分の展開式の第$M$部分和より、任意の$w \in \mathbb{C} \setminus \mathbb{Z}_{\le 0}$で
$$
\begin{aligned}
\frac{\Gamma'(w)}{\Gamma(w)}
&= -\gamma_{\mathrm{E}} - \frac{1}{w} \\
&\quad - \lim_{M \to \infty}\sum_{n=1}^M \left(\frac{1}{w + n} - \frac{1}{n}\right) \\
&= -\gamma_{\mathrm{E}}
+ \lim_{M \to \infty}\left(H_M - \sum_{k=0}^M \frac{1}{w + k}\right).
\end{aligned}
$$
$s \in \Omega$を固定し、各$N \in \mathbb{N}$に対し第$1$・$2$項を$M = N$、第$3$項を$M = 2N + 1$で打ち切る：
$$
\begin{aligned}
A_N(s) &:= -\gamma_{\mathrm{E}} + H_N - \sum_{k=0}^N \frac{1}{s + k}, \\
B_N(s) &:= -\gamma_{\mathrm{E}} + H_N - \sum_{k=0}^N \frac{1}{s + \frac{1}{2} + k}, \\
C_N(s) &:= -\gamma_{\mathrm{E}} + H_{2N + 1} - \sum_{m=0}^{2N + 1} \frac{1}{2s + m}.
\end{aligned}
$$
$C_N(s)$の和を偶数$m = 2k$と奇数$m = 2k + 1$（$0 \le k \le N$）に分けると、
$$
\begin{aligned}
2\sum_{m=0}^{2N + 1} \frac{1}{2s + m}
&= \sum_{k=0}^N \frac{2}{2s + 2k} \\
&\quad + \sum_{k=0}^N \frac{2}{2s + 2k + 1} \\
&= \sum_{k=0}^N \frac{1}{s + k} \\
&\quad + \sum_{k=0}^N \frac{1}{s + \frac{1}{2} + k}.
\end{aligned}
$$
よって$s$を含む和と$\gamma_{\mathrm{E}}$がすべて相殺し、
$$
\begin{aligned}
&A_N(s) + B_N(s) - 2C_N(s) \\
&\quad = -2(H_{2N + 1} - H_N).
\end{aligned}
$$
<!--ref:zeta-wall#thm-5-3|第{n}章 定理 {n}.3-->[第5章 定理 5.3](./ch05-log-derivative-and-real-wall.md#thm-5-3)<!--/ref--> (2)より
$$
\begin{aligned}
H_{2N + 1} - H_N
&= \bigl(H_{2N + 1} - \log(2N + 1)\bigr) \\
&\quad - (H_N - \log N) \\
&\quad + \log\frac{2N + 1}{N} \\
&\xrightarrow{N \to \infty} \gamma_{\mathrm{E}} - \gamma_{\mathrm{E}} + \log 2 \\
&= \log 2.
\end{aligned}
$$
したがって$N \to \infty$ですべての$s \in \Omega$に対し$\frac{F'(s)}{F(s)} = -2\log 2$が確定する。

そこで$\Omega$上の正則関数$h(s) := 2^{2s} F(s) = e^{2s\log 2} F(s)$とおくと、
$$
\begin{aligned}
h'(s)
&= 2^{2s} F(s)\left(2\log 2 + \frac{F'(s)}{F(s)}\right) \\
&= 0.
\end{aligned}
$$
$\Omega$は連結領域ゆえ<!--ref:complex-powers#prop-6-1|第{n}章 命題 {n}.1-->[第6章 命題 6.1](./ch06-holomorphic-and-complex-powers.md#prop-6-1)<!--/ref--> (1)より$h(s) \equiv C$（定数）。$s = \frac{1}{2} \in \Omega$を代入し、$\Gamma(1) = 1$と(2)の$\Gamma\bigl(\frac{1}{2}\bigr) = \sqrt{\pi}$を用いれば、
$$
\begin{aligned}
C
&= 2^{2 \cdot \frac{1}{2}}\frac{\Gamma\bigl(\frac{1}{2}\bigr)\Gamma(1)}{\Gamma(1)} \\
&= 2\sqrt{\pi}.
\end{aligned}
$$
ゆえにすべての$s \in \Omega$で$F(s) = 2^{1 - 2s}\sqrt{\pi}$、すなわち$\Gamma(s)\Gamma\bigl(s + \frac{1}{2}\bigr) = 2^{1 - 2s}\sqrt{\pi}\,\Gamma(2s)$が成り立つ。$\blacksquare$

いま得た結果を具体的な値で検算しておこう。<!--ref:gamma-function#thm-12-3|定理 {n}.3-->[定理 12.3](#thm-12-3)<!--/ref--> (1)に$s = \frac{3}{2}$を代入すると$\Gamma\bigl(\frac{3}{2}\bigr)\Gamma\bigl(-\frac{1}{2}\bigr) = \frac{\pi}{\sin(3\pi/2)} = -\pi$であり、(2)と<!--ref:gamma-function#sec-12-1|§{n}.1-->[§12.1](#sec-12-1)<!--/ref-->の漸化式による$\Gamma\bigl(\frac{3}{2}\bigr) = \frac{1}{2}\Gamma\bigl(\frac{1}{2}\bigr) = \frac{\sqrt{\pi}}{2}$を合わせれば$\Gamma\bigl(-\frac{1}{2}\bigr) = -2\sqrt{\pi}$が得られる。これは$\Gamma\bigl(-\frac{1}{2} + 1\bigr) = \bigl(-\frac{1}{2}\bigr)\Gamma\bigl(-\frac{1}{2}\bigr)$と完全に一致する。こうして$\Gamma(s)$の道具立ては整ったが、冒頭で見た$\Gamma(s)\zeta(s) = \int_0^\infty \frac{u^{s-1}}{e^u - 1}\,du$は依然として$u \to 0+$の発散のため$\operatorname{Re}(s) > 1$にしか届かない。次章では複素積分で原点を迂回して$\zeta(s)$を左半平面へ押し広げ、そこへ相補公式$\frac{\sin(\pi s)}{\pi}\Gamma(s) = \frac{1}{\Gamma(1 - s)}$を噛み合わせる。

::: tip ここを覚えておこう（後の章への伏線）：相補公式と倍数公式がリーマンの関数等式を対称形へ変える
<!--ch:continuation-->[第13章](./ch13-hankel-continuation-and-trivial-zeros.md)<!--/ch-->・<!--ch:functional-equation-->[第14章](./ch14-functional-equation-and-xi.md)<!--/ch-->でハンケル積分表示から最初に得られる$\zeta(s)$の関数等式は、$\Gamma(1 - s)$と$\sin\bigl(\frac{\pi s}{2}\bigr)$を含む非対称な形をしています。そこに<!--ref:gamma-function#thm-12-3|定理 {n}.3-->[定理 12.3](#thm-12-3)<!--/ref--> (1)の相補公式と(3)の倍数公式を適用すると、$\Gamma(1 - s)$と$\sin\bigl(\frac{\pi s}{2}\bigr)$が組み替わり、$\pi^{-s/2}\Gamma(s/2)\zeta(s) = \pi^{-(1 - s)/2}\Gamma\bigl((1 - s)/2\bigr)\zeta(1 - s)$という$s \leftrightarrow 1 - s$の対称な形が得られます。また(2)のガウス積分は第IV部（<!--ch:improper-schwartz..fourier-->[第19章](./ch19-improper-integrals-and-schwartz-space.md)〜[第20章](./ch20-fourier-transform-and-inversion.md)<!--/ch-->）のフーリエ解析の土台にもなります。
:::

---

<a id="sec-12-4"></a>
## §12.4 演習問題

---

<a id="col-12-01"></a>
::: info 章末余白コラム：数学者たちはどうこの発想に辿り着いたか――オイラー（1729年）による階乗の補間からガウス・ワイエルシュトラスの積表示へ
#### 1. 階乗の補間問題とオイラーの1729年論文

自然数の階乗$1 \cdot 2 \cdots n$を整数以外の値へ滑らかに補間する問題は、18世紀初頭の解析学の古典的課題であった。オイラーは1729年執筆・1738年刊行の論文『一般項を代数的に表せない超越数列について』（[`[Eul1729]`](../references/bibliography.md#bib-eul1729)）でこの問題に取り組み、現在の記法で$\Gamma(x + 1)$にあたる関数を無限積および積分の形で表した。

同論文（[`[Eul1729]`](../references/bibliography.md#bib-eul1729)）では、現在の記法で$x! = \Gamma(x + 1)$にあたる補間関数が、たとえば$x > -1$に対して$N^x$と有理式の積の極限
$$
\begin{aligned}
x! &= \Gamma(x + 1) \\
&= \lim_{N \to \infty} \frac{N!\, N^x}{(x + 1)(x + 2)\cdots(x + N)}
\end{aligned}
$$
や、積分表示$\Gamma(x + 1) = \int_0^1 (-\log t)^x\,dt = \int_0^\infty e^{-u} u^x\,du$によって表されること（とくに$x = \frac{1}{2}$で$\Gamma\bigl(\frac{3}{2}\bigr) = \frac{1}{2}\sqrt{\pi}$となること）が論じられている（なお上の極限自体は負の整数を除く実数$x$、さらには複素数へも延長される）。現代の教科書では積分表示を定義に据えて極限公式や無限積へ移る流れが一般的だが、階乗の補間は原典においてすでに積表示と積分表示の両面から扱われている。

#### 2. 現代の標準体系と本書の再構成との区別

その後、**アドリアン＝マリ・ルジャンドル**（Adrien-Marie Legendre）による$\Gamma(s)$の記法のもとで、全平面への有理型解析接続、ガウスの極限公式、$1/\Gamma(s)$のワイエルシュトラス無限積、相補公式、ルジャンドルの倍数公式が複素解析の標準体系として整理された（各公式の現代的な照合先として[`[DLMF5]`](../references/bibliography.md#bib-dlmf5)、[`[Ahl79]`](../references/bibliography.md#bib-ahl79)、[`[SS03-CA]`](../references/bibliography.md#bib-ss03-ca)が挙げられる）。

本章で<!--ch:identity-continuation..infinite-products-->[第8章](./ch08-identity-theorem-and-zeta-extension.md)〜[第11章](./ch11-infinite-products-and-sine.md)<!--/ch-->の道具を用いて$\Gamma(s)W(s) = 1$や倍数公式を導いた道筋は、歴史的原典における着想の順序や発表経過を再現したものではなく、文献で確認できる数学的事実を学部生が手計算で$1$行ずつ検証できるよう組み直した**現代的な再構成**である。
:::
