# 第<!--chnum:admissible-data-scales-->69<!--/chnum-->章 許容データの尺度設計と分解素数の選択——二尺度パラメータの存在定理

<a id="sec-69-1"></a>
## §69.1 尺度と疎集合の個数

::: prereq
### 漸近記号と暗黙定数の依存関係 | <!--ref:arithmetic-abel#def-2-4|第{n}章 定義 {n}.4-->[第2章 定義 2.4](./ch02-arithmetic-and-abel-summation.md#def-2-4)<!--/ref-->
記号$\ll, \asymp, o(\cdot)$の定義、および暗黙定数がどのパラメータに依存するかを添字で明示する規約。

### 二次ひねり残差の片側帰着と閾値$X_d$ | <!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 定理 {n}.2-->[第51章 定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->
$(q_0, d_0, \beta)$を固定し、各素数$d$ごとに閾値$X_d$以遠で片側上界を用いる帰着順序。

### 円分CM体$E$と根判別式$\mathrm{rd}_E$ | <!--ref:cm-theta-behrend#def-66-1|第{n}章 定義 {n}.1-->[第66章 定義 66.1](./ch66-cm-theta-and-inert-divisibility.md#def-66-1)<!--/ref-->・<!--ref:cm-theta-behrend#sec-66-1|§{n}.1-->[§66.1](./ch66-cm-theta-and-inert-divisibility.md#sec-66-1)<!--/ref-->
標準エルミート空間、CM型$\Phi$、および$E$の根判別式$\mathrm{rd}_E = \lvert d_E \rvert^{1/[E:\mathbb{Q}]}$。

### 円分CM体の繊維と疎集合の構成 | <!--ref:behrend-iwasawa-tower#prop-68-1|第{n}章 命題 {n}.1-->[第68章 命題 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref-->・<!--ref:behrend-iwasawa-tower#thm-68-2|定理 {n}.2-->[定理 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->
$\#\Phi_\pm = D_s$、$\varphi(q_1) = D_s \varphi(q_0)$、および条件`(68.4)`による疎集合$T$の構成。
:::

ここからは補助組$P = (q_0, d)$と実数$\varepsilon \in (0, 1/100)$を固定し、動く自然数$x$に応じてテータリフト鎖に必要なパラメータ一式を組む。

サーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)および**マイケル・ルビンスタイン**（Michael Rubinstein）[`[Rub26]`](../references/bibliography.md#bib-rub26)の短縮版解説 v1.5.15 では、後続の解析・算術評価が直接入力として受け取る一般の許容組`New.Data`と、具体的な$2$冪・$3$冪などの尺度選択のもとで条件を課す`New.Parameters.IsAdmissibleData`とが区別されている。すべての`New.Data`の定義に「最小の$2$冪・$3$冪」といった具体的な選び方が入っているわけではない。次の定義 69.1は後者の具体的な尺度選択と基本条件の組を定式化したものであり、`New.Data`がさらに要求する追加の尺度不等式群は、十分大きな$x$において同じ選択から従う別の帰結として命題 69.1の直後で個別に確かめる。

<a id="def-69-1"></a>
> **定義 69.1（許容データ）**
> 補助組$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv q_0/2 - 1 \pmod{q_0}$、$K = \mathbb{Q}(\sqrt{-d})$）と実数$\varepsilon \in (0, \frac{1}{100})$を固定し、自然数$x \ge 2$をとる。
>
> 1. **基本尺度**：
>
>    $$
>    \begin{aligned}
>    W &:= x^{\varepsilon/6}, \\
>    x_1 &:= \lfloor \exp W \rfloor
>    \end{aligned}
>    $$
>
>    とおき、$m$を$\sqrt{x}$以上の最小の$2$冪（$m = 2^{\lceil \frac{1}{2}\log_2 x \rceil}$）、$r$を$x^5$以上の最小の$3$冪（$r = 3^{\lceil 5\log_3 x \rceil}$）と定める。これらを用いて、$s \in \mathbb{N}$および関連尺度を
>
>    $$
>    \begin{aligned}
>    2^s &:= m^{22}, & k &:= r + 1 - m, \\
>    t &:= 5r, & L &:= kt, \\
>    q_2 &:= (q_0 d)^{s + 6} &&
>    \end{aligned}
>    $$
>
>    と定める（$m$が$2$冪ゆえ$s = 22\lceil \frac{1}{2}\log_2 x \rceil \in \mathbb{N}$であり、よって$\ell_0, D_s, q_1, E, \Phi, \Phi_-$は<!--ref:behrend-iwasawa-tower#def-68-1|第{n}章 定義 {n}.1-->[第68章 定義 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#def-68-1)<!--/ref-->により確定する）。
> 2. **重み尺度$b, a$と重み分布$\kappa$**：
>    $b \in \mathbb{N}$を$\exp(x^\varepsilon)$を厳密に超える最小の$q_1 x_1$の正の倍数と定め、$a := xb$とおく。$\log b$が窓
>
>    $$
>    \log b \in \bigl[x^\varepsilon,\ x^\varepsilon + 1\bigr] \tag{69.1}
>    $$
>
>    に入ることを要請する。また$T \subseteq \Phi_-$は上限$L = kt$まで疎であり、かつ要素数の下界
>
>    $$
>    \#T \log b \ge D_s \tag{69.2}
>    $$
>
>    を満たすものとする。これに対し各$\tau \in \Phi$上の重み$\kappa_\tau \in \mathbb{N}$を
>
>    $$
>    \kappa_\tau := \begin{cases} b & (\tau \in T), \\ a / x_1 & (\tau \in \Phi \setminus T) \end{cases}
>    $$
>
>    （$q_1 x_1 \mid b$より$a / x_1 = x(b / x_1) \in \mathbb{N}$である）と定め、全$\Phi$にわたる幾何平均を$\bar{\kappa} := \left(\prod_{\tau \in \Phi} \kappa_\tau\right)^{1/\varphi(q_1)}$とおく。
> 3. **分解素数対$p_0, p_1$と数$M$**：
>    相異なる素数$p_0, p_1 \in [b^{10}, b^{11}]$であって$p_0 \equiv p_1 \equiv 1 \pmod{q_2^2}$を満たすものが存在し、さらに$M := p_0 p_1$が$K$の代数的整数$\alpha \in \mathcal{O}_K$とその共役$\overline{\alpha} = \tau_E(\alpha)$を用いて$M = \alpha\overline{\alpha}$と書ける。
> 4. **素数$N$の窓と相対ノルム表示**：
>    体$E$の拡大次数を$n_E := [E : \mathbb{Q}] = 2\varphi(q_1)$、体判別式を$d_E$とし、<!--ch:inert-prime-divisibility-->[第67章](./ch67-cm-normal-form-and-inert-divisibility.md)<!--/ch-->の記号に従い$E$の根判別式を$\mathrm{rd}_E := \lvert d_E \rvert^{1/n_E}$とおく（$16 \mid q_1$より$E$は$d_E > 0$の総虚CM体ゆえ$\mathrm{rd}_E = d_E^{1/n_E}$である；詳細は<!--ex:admissible-data-scales#exr-69-1|問題 {n}.1-->[問題 69.1](../exercises/ex69.md#exr-69-1)<!--/ex-->参照）。下端$\log N_-$を
>
>    $$
>    \log N_- := m\log\bar{\kappa} + (m - 1)\log\!\left(\frac{M\,\mathrm{rd}_E}{2\pi}\right) - \frac{15}{2}\log b \tag{69.3}
>    $$
>
>    と定める。このとき素数$N \in \mathcal{P}$が存在して、$N \equiv 1 \pmod{q_2^2}$、窓条件
>
>    $$
>    \log N \in \bigl[\log N_-,\ \log N_- + \sqrt{\log b}\bigr]
>    $$
>
>    を満たし、かつ$E$の代数的整数$\beta \in \mathcal{O}_E$とその内在的複素共役$\overline{\beta} := \tau_E(\beta)$によって
>
>    $$
>    N = \beta\overline{\beta}
>    $$
>
>    と表される。なお$N = \beta\overline{\beta} \in \mathbb{Q}$は$E/E^+$の相対ノルムであり、有理数体への絶対ノルム$\mathrm{N}_{E/\mathbb{Q}}(\beta) = N^{\varphi(q_1)}$ではない。

$b$を$q_1 x_1$の倍数に選んだことには$2$つの意味がある。第$1$に$q_1 x_1 \mid b$ゆえ$\Phi \setminus T$上の重み$a/x_1 = x(b/x_1)$が正整数になり、さらに$b$も$a/x_1$もともに$q_1$の倍数となる。第$2$に$x \to \infty$で$x / x_1 \to 0$が成り立つから、$\Phi \setminus T$上の重みと$T$上の重みの比$(a/x_1)/b = x/x_1$が$0$へ近づき、同時に丸め幅の比$q_1 x_1/\exp(x^\varepsilon)$も$0$へ近づく。また式`(69.2)`の$\#T \log b \ge D_s$は、疎な配置を保って大きな重み$b$を置ける場所$T$の必要な個数を確保する条件であり、式`(69.3)`に現れる$\mathrm{rd}_E = \lvert d_E \rvert^{1/n_E}$は体判別式$d_E$そのものでも尺度$r$との積でもなく単一の根判別式（[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Parameters.logLevelMin`）である。

### 尺度の漸近評価と疎集合条件`(69.1)`・`(69.2)`の証明

定義 69.1の諸条件のうち、尺度評価と条件`(69.1)`, `(69.2)`は<!--ref:behrend-iwasawa-tower#thm-68-2|第{n}章 定理 {n}.2-->[第68章 定理 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->から初等的に証明できる。暗黙定数が絶対定数か$q_0, \varepsilon$に依存するかを区別して示そう。

<a id="prop-69-1"></a>
> **命題 69.1（尺度の漸近評価と疎集合の個数条件の充足）**
> 定義 69.1の記号（固定した$P = (q_0, d)$と$0 < \varepsilon < \frac{1}{100}$）のもとで、次が成り立つ。
>
> 1. **基本尺度のオーダー（絶対定数による評価）**：すべての自然数$x \ge 2$に対して、
>
>    $$
>    \begin{aligned}
>    \sqrt{x} &\le m < 2\sqrt{x}, \\
>    x^5 &\le r < 3x^5, \\
>    x^{11} &\le 2^s < 2^{22} x^{11}, \\
>    L &= kt \asymp x^{10}, \\
>    \ell_0 &\ll \log x
>    \end{aligned}
>    $$
>
>    が成り立つ（ここに現れる$\asymp$と$\ll$の暗黙定数は$q_0, d, \varepsilon$のいずれにも依らない絶対定数である）。
> 2. **窓`(69.1)`と疎集合$T$の構成`(69.2)`**：十分大きなすべての自然数$x \ge X_0(q_0, \varepsilon)$に対して$\log b \in [x^\varepsilon, x^\varepsilon + 1]$が成立する。さらに次元$n$と桁上限$H$を
>
>    $$
>    \begin{aligned}
>    n &:= \left\lfloor \frac{22}{\varepsilon} \right\rfloor + 1, \\
>    H &:= \left\lfloor \frac{2^{s/n}}{2\ell_0} \right\rfloor
>    \end{aligned}
>    $$
>
>    と選べば、$n$は$\varepsilon$のみに依存する固定整数で$\frac{22}{\varepsilon} < n$を満たし、十分大きなすべての$x \ge X_0(q_0, \varepsilon)$に対して<!--ref:behrend-iwasawa-tower#thm-68-2|第{n}章 定理 {n}.2-->[第68章 定理 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->の仮定`(68.4)`および構成される集合$T$の個数条件$\#T \log b \ge D_s$がともに成り立つ。

**証明.** **(1)** $m$は$\sqrt{x}$以上最小の$2$冪ゆえ$\sqrt{x} \le m < 2\sqrt{x}$、$r$は$x^5$以上最小の$3$冪ゆえ$x^5 \le r < 3x^5$である。$2^s = m^{22}$に代入して$x^{11} \le 2^s < 2^{22} x^{11}$を得る。また$x \ge 2$より$m < 2\sqrt{x} \le \frac{1}{2}x^5 \le \frac{r}{2}$（$x^{9/2} \ge 2^{9/2} > 4$）であるから$\frac{r}{2} < k = r + 1 - m \le r$となり、$t = 5r$と合わせて$\frac{5}{2}x^{10} < L = kt < 45 x^{10}$すなわち$L \asymp x^{10}$を得る。さらに$2^s < 2^{22}x^{11}$より$s < 22 + 11\log_2 x < 48\log x$であるから、<!--ref:behrend-iwasawa-tower#prop-68-1|第{n}章 命題 {n}.1-->[第68章 命題 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref--> (1)より$\ell_0 \le 81 s < 3888\log x \ll \log x$となる。

**(2)** まず式`(69.1)`を示す。$b$の最小性から$\exp(x^\varepsilon) < b \le \exp(x^\varepsilon) + q_1 x_1$である。(1)と<!--ref:behrend-iwasawa-tower#prop-68-1|第{n}章 命題 {n}.1-->[第68章 命題 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#prop-68-1)<!--/ref--> (1)より$q_1 = 3\ell_0 2^s q_0 \ll q_0 x^{11}\log x$、かつ$x_1 \le \exp W = \exp(x^{\varepsilon/6})$ゆえ、

$$
\frac{q_1 x_1}{\exp(x^\varepsilon)} \ll q_0\, x^{11}(\log x) \exp(W - x^\varepsilon)
$$

を得る。十分大きな$x$では$x^\varepsilon - x^{\varepsilon/6} \ge \frac{1}{2}x^\varepsilon$が成り立ち、$\exp(W - x^\varepsilon) = \exp(x^{\varepsilon/6} - x^\varepsilon)$は任意の固定した$A > 0$に対して$x^{-A}$より速く$0$に近づくため、右辺は$x \to \infty$で$0$に収束する。よって十分大きな$x$で$q_1 x_1 < (e - 1)\exp(x^\varepsilon)$、すなわち$\log b \in [x^\varepsilon, x^\varepsilon + 1]$が成り立つ。

次に条件`(68.4)`を確かめる。$n = \lfloor 22/\varepsilon \rfloor + 1 > 22/\varepsilon > 2200$に対し、(1)より$\frac{2^{s/n}}{2\ell_0} \gg \frac{x^{11/n}}{\log x} \xrightarrow{x \to \infty} +\infty$であるから、十分大きな$x$で$\frac{2^{s/n}}{2\ell_0} \ge 2$となり、$H \ge 1$かつ

$$
\frac{2^{s/n}}{4\ell_0} \le H \le \frac{2^{s/n}}{2\ell_0}
$$

を満たす。右側を$n$乗すれば$(2\ell_0 H)^n \le 2^s$であり、また(1)から$2\ell_0(L + 1) \ll x^{10}\log x$に対し$2^s \ge x^{11}$ゆえ、十分大きな$x$で$2\ell_0(L + 1) < 2^s$も成り立つ。

よって<!--ref:behrend-iwasawa-tower#thm-68-2|第{n}章 定理 {n}.2-->[第68章 定理 68.2](./ch68-behrend-sphere-and-iwasawa-tower.md#thm-68-2)<!--/ref-->が適用でき、得られる疎集合$T \subseteq \Phi_-$は$\#T \ge H^{n-2}/n$を満たす。$\log b \ge x^\varepsilon$、$D_s = 3\ell_0 2^s$、および$2^s < 2^{22} x^{11}$を用いると、

$$
\begin{aligned}
\frac{\#T \log b}{D_s}
&\ge \frac{x^\varepsilon}{3n \ell_0 2^s} \left(\frac{2^{s/n}}{4\ell_0}\right)^{n-2} \\
&= \frac{16}{3n \cdot 4^n}\,\frac{\ell_0}{\ell_0^n}\,\frac{x^\varepsilon}{(2^s)^{2/n}} \\
&> \frac{16}{3n \cdot 4^n \cdot 2^{44/n}}\,\frac{x^{\varepsilon - 22/n}}{\ell_0^{n-1}}
\end{aligned}
$$

となる。$\delta := \varepsilon - \frac{22}{n} > 0$は$\varepsilon$のみによる正定数、$\ell_0^{n-1} \ll_\varepsilon (\log x)^{n-1}$は対数の固定べきであるため、右辺は$x \to \infty$で$+\infty$へ発散する。ゆえに十分大きなすべての$x \ge X_0(q_0, \varepsilon)$に対して$\#T \log b \ge D_s$が成り立つ。$\blacksquare$

### `New.Data`の追加尺度条件

[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.Data`では、補助組$P = (q_0, d)$のみに依存する定数$c(P) > 0$（`P.constantBound`）とともに、次の$6$つの追加尺度条件が要請される：

$$
\begin{aligned}
10^{12} c(P) &\le \log\log b, & 100\log\log b &\le \log x, \\
x^{10^6} &\le x_1, & x_1^{10^6} &\le b, \\
(\log x_1)^6 &\le \log b, & s &\le 32\log x.
\end{aligned}
$$

これらはいずれも定義 69.1の尺度選択と命題 69.1から、十分大きな$x$に対して次のように従う：
- **$s \le 32\log x$**：命題 69.1 (1)の$2^s < 2^{22}x^{11}$から$s < 22 + \frac{11}{\log 2}\log x$であり、$\frac{11}{\log 2} \approx 15.87 < 32$ゆえ十分大きな$x$で成り立つ。
- **$(\log x_1)^6 \le \log b$**：$1 \le x_1 = \lfloor \exp W \rfloor \le \exp W$（$W = x^{\varepsilon/6}$）より$0 \le \log x_1 \le x^{\varepsilon/6}$、$6$乗して$(\log x_1)^6 \le x^\varepsilon < \log b$（$b > \exp(x^\varepsilon)$）が従う。
- **$x^{10^6} \le x_1$および$x_1^{10^6} \le b$**：十分大きな$x$では$x_1 > \exp W - 1 > \exp(W - 1)$かつ$10^6 \log x \le x^{\varepsilon/6} - 1 < \log x_1$、さらに$10^6 \log x_1 \le 10^6 x^{\varepsilon/6} \le x^\varepsilon \le \log b$となるから双方成り立つ。
- **$10^{12} c(P) \le \log\log b$および$100\log\log b \le \log x$**：式`(69.1)`より十分大きな$x$（$x^\varepsilon \ge 1$）で$x^\varepsilon \le \log b \le x^\varepsilon + 1 \le 2x^\varepsilon$、よって$\varepsilon\log x \le \log\log b \le \varepsilon\log x + \log 2$が成り立つ。左側から十分大きな$x$で$10^{12} c(P) \le \varepsilon\log x \le \log\log b$が従い、右側から仮定$0 < \varepsilon < \frac{1}{100}$（すなわち$100\varepsilon < 1$）により十分大きな$x$で$100\log\log b \le 100\varepsilon\log x + 100\log 2 \le \log x$が従う。

なお、命題 69.1の閾値$X_0$は$q_0$と$\varepsilon$に依存して決まるが、次節の素数窓で法$q_2 = (q_0 d)^{s+6}$を扱う際に$d$への依存が入る。この順序は、<!--ref:quadratic-twist-reduction#thm-51-2|第{n}章 定理 {n}.2-->[第51章 定理 51.2](./ch51-quadratic-twist-one-sided-reduction.md#thm-51-2)<!--/ref-->が固定した$\beta > \frac{1}{2}$に対して剰余類$d \equiv d_0 \pmod{q_0}$の各素数$d$ごとに閾値$X_d$が異なってよいことと整合する。ただし$\varepsilon$は本章で導入したパラメータであり、定理 51.2には現れない。

---

<a id="sec-69-2"></a>
## §69.2 分解素数と窓

::: prereq
### 有限群の位数とラグランジュの定理 | <!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->
有限加法群$G$における任意の元の位数（$\#G$倍が$0$になること）。

### 虚$2$次体の整基底・イデアル分解と絶対ノルム | <!--ref:prime-ideal-factorization#lem-53-1|第{n}章 補題 {n}.1-->[第53章 補題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#lem-53-1)<!--/ref-->・<!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref-->・<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref-->
$K = \mathbb{Q}(\sqrt{-d})$の整基底$(1, \omega)$、剰余環の有限性、素イデアル分解と絶対ノルムの乗法性。

### 虚$2$次体と円分体の素数分解法則 | <!--ref:prime-splitting-quadratic#cor-54-1|第{n}章 系 {n}.1-->[第54章 系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref-->
$p \equiv 1 \pmod d$の$K$での分解、および$p \equiv 1 \pmod{q_1}$の円分体$K_{q_1}$での完全分解。

### ガウス数体$\mathbb{Q}(i)$の二平方和公式 | <!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->
ヤコビの二平方和公式$r_2(N) = 4\sum_{a \mid N}\chi_{-4}(a)$。

### 許容データの定義と尺度評価 | <!--ref:admissible-data-scales#def-69-1|定義 {n}.1-->[定義 69.1](#def-69-1)<!--/ref-->・<!--ref:admissible-data-scales#prop-69-1|命題 {n}.1-->[命題 69.1](#prop-69-1)<!--/ref-->
基本尺度・$q_2$・窓`(69.3)`、および尺度評価と`(69.1)`, `(69.2)`の充足。
:::

最後に、定義 69.1の残る条件(3), (4)——分解素数対$p_0, p_1$と相対ノルム$M = \alpha\overline{\alpha}$、および窓素数$N = \beta\overline{\beta}$の存在——を示し、許容データ全体の存在定理を確立しよう。

### 分解素数の積と窓素数のノルム表示

まずは素数が見つかれば初等的に閉じる代数部分を先に押さえる。$K = \mathbb{Q}(\sqrt{-d})$ではイデアル類数が$1$とは限らないため、個々の分解素数$p$を単独で$p = \alpha_0\overline{\alpha}_0$と書けるとは限らない。しかし、次のように$K$の整基底と鳩の巣原理だけで、相異なる分解素数$h + 1$個から必ず積が単項になる$2$個を選び出せる（これは[`[Ser26]`](../references/bibliography.md#bib-ser26)の`Parameters.exists_prime_pair_norm`内の論法を、一般のイデアル類群の有限性を使わずに具体化したものである）。

1. **有界ノルムの整イデアル$J$による因数切り出し**
   <!--ref:number-fields#thm-52-1|第{n}章 定理 {n}.1-->[第52章 定理 52.1](./ch52-number-fields-and-inert-primes.md#thm-52-1)<!--/ref--> (2)より$\mathcal{O}_K$は整基底$(1, \omega)$（$\omega = \frac{1 + \sqrt{-d}}{2}$）をもつ。定数$C_K := (1 + \lvert\iota_K(\omega)\rvert)^2$とおく（$d$のみに依存）。
   $K$で$p\mathcal{O}_K = \mathfrak{p}\overline{\mathfrak{p}}$（$\mathrm{N}(\mathfrak{p}) = p$）と分解する素数$p$に対し、上の素イデアル$\mathfrak{p}$をひとつ選ぶ。整数対$(u, v)$（$0 \le u, v \le \lfloor\sqrt{p}\rfloor$）の個数は$(\lfloor\sqrt{p}\rfloor + 1)^2 > p = \#(\mathcal{O}_K/\mathfrak{p})$であるから、$u + v\omega$を$\mathfrak{p}$で還元すると鳩の巣原理により同じ剰余類に落ちる相異なる$2$組$(u_1, v_1) \ne (u_2, v_2)$が見つかる。
   このとき差$\gamma := (u_1 - u_2) + (v_1 - v_2)\omega \in \mathcal{O}_K$は$\gamma \ne 0$かつ$\gamma \in \mathfrak{p}$を満たし、$\lvert\iota_K(\gamma)\rvert \le \sqrt{p}(1 + \lvert\iota_K(\omega)\rvert)$である。したがって<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](./ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)–(3)と定理 52.1 (1)より、$\gamma\mathcal{O}_K = \mathfrak{p}J$となる非零整イデアル$J \subseteq \mathcal{O}_K$が存在し、

   $$
   p\,\mathrm{N}(J) = \mathrm{N}(\mathfrak{p})\,\mathrm{N}(J) = \mathrm{N}(\gamma\mathcal{O}_K) = \lvert\iota_K(\gamma)\rvert^2 \le p\,C_K
   $$

   すなわち$1 \le \mathrm{N}(J) \le C_K$が成り立つ。
2. **候補イデアルの有限性と積の単項化**
   指数$n := \mathrm{N}(J) = \#(\mathcal{O}_K/J)$の加法商群$\mathcal{O}_K/J$では<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref--> (1)より任意の元の$n$倍が$0$になるから$n\mathcal{O}_K \subseteq J$であり、<!--ref:prime-ideal-factorization#lem-53-1|第{n}章 補題 {n}.1-->[第53章 補題 53.1](./ch53-ideals-and-prime-ideal-factorization.md#lem-53-1)<!--/ref--> (1)より各$n \le \lfloor C_K \rfloor$ごとに$n\mathcal{O}_K$を含む整イデアルは有限個に限られる。よって$\mathrm{N}(J) \le C_K$を満たす非零整イデアル$J \subseteq \mathcal{O}_K$の候補数$h = h(d) \in \mathbb{N}$は有限である。

   したがって$K$で分解する相異なる$h + 1$個の素数があれば、鳩の巣原理によりそのうちの相異なる二つの素数が同じ整イデアルを共有する<!--mn:mn-69-1-->。

   ::: margin mn-69-1 | 共通の剰余因子による単項化 | 二つの素数が同じ整イデアルを共有する
   $K$の類数が$1$とは限らないため、素数$p_0$単独では$p_0 = \alpha_0\overline{\alpha}_0$と書けるとは限りません（<!--ref:prime-splitting-quadratic#sec-54-3|第{n}章 §{n}.3-->[第54章 §54.3](./ch54-prime-splitting-and-quadratic-laws.md#sec-54-3)<!--/ref-->の$\mathbb{Z}[\sqrt{-5}]$の例）。しかし同じ整イデアル$J$を共有する$2$素数を選べば$\mathfrak{p}_0\overline{\mathfrak{p}}_1$が単項イデアルになります。
   :::

   その$2$素数を$p_0 \ne p_1$、選んだ素イデアルを$\mathfrak{p}_0, \mathfrak{p}_1$、共通の整イデアルを$J$とすると、ある$\gamma_0, \gamma_1 \in \mathcal{O}_K \setminus \{0\}$に対して$\gamma_0\mathcal{O}_K = \mathfrak{p}_0 J$かつ$\gamma_1\mathcal{O}_K = \mathfrak{p}_1 J$が成り立つ。ここで$p_1\mathcal{O}_K = \mathfrak{p}_1\overline{\mathfrak{p}}_1$を掛けると

   $$
   (p_1\gamma_0)\mathcal{O}_K = \mathfrak{p}_1\overline{\mathfrak{p}}_1\mathfrak{p}_0 J = (\mathfrak{p}_0\overline{\mathfrak{p}}_1)(\gamma_1\mathcal{O}_K)
   $$

   より$p_1\gamma_0 \in \gamma_1\mathcal{O}_K$すなわち$\alpha := \frac{p_1\gamma_0}{\gamma_1} \in \mathcal{O}_K \setminus \{0\}$となり、定理 53.1 (1)で$\gamma_1\mathcal{O}_K$を消去して$\mathfrak{p}_0\overline{\mathfrak{p}}_1 = \alpha\mathcal{O}_K$を得る。絶対ノルムをとれば

   $$
   \alpha\overline{\alpha} = \mathrm{N}(\alpha\mathcal{O}_K) = \mathrm{N}(\mathfrak{p}_0)\,\mathrm{N}(\overline{\mathfrak{p}}_1) = p_0 p_1 = M
   $$

   が従う。

3. **法$q_2^2$での分解条件と$N = \beta\overline{\beta}$**
   $q_1 = 2^s 3^{\lfloor\log_3 s\rfloor + 5} q_0$において$\lfloor\log_3 s\rfloor \le s$かつ$6 \mid q_0$であるから、$q_1 \mid q_0^{s + 6} \mid (q_0 d)^{s + 6} = q_2$であり、また明らかに$d \mid q_2$である。ゆえに$p \equiv 1 \pmod{q_2^2}$を満たす素数$p$は$p \equiv 1 \pmod{q_1}$かつ$p \equiv 1 \pmod d$（奇素数）を満たし、<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (2)および<!--ref:prime-splitting-quadratic#cor-54-1|系 {n}.1-->[系 54.1](./ch54-prime-splitting-and-quadratic-laws.md#cor-54-1)<!--/ref--> (1)より円分体$K_{q_1}$と$K$の双方で完全分解する。
   さらに素数$N \equiv 1 \pmod{q_2^2}$では$4 \mid 16 \mid q_0 \mid q_2$より$N \equiv 1 \pmod 4$となるため、<!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref--> (3)（ヤコビの二平方和公式）により

   $$
   r_2(N) = 4\bigl(\chi_{-4}(1) + \chi_{-4}(N)\bigr) = 4(1 + 1) = 8 > 0
   $$

   が成り立ち、$N = u^2 + v^2$を満たす整数$u, v \in \mathbb{Z}$が存在する。$4 \mid q_1$より$i = e(1/4) \in \mathcal{O}_E$であり$\tau_E(i) = -i$ゆえ、$\beta := u + iv \in \mathcal{O}_E$とおけば$\beta\overline{\beta} = u^2 + v^2 = N$を得る。

### 対数窓における素数存在と許容データの存在定理

あとは$p \equiv 1 \pmod{q_2^2}$を満たす素数を短い対数窓から取り出すだけである。ここではサーナウ[`[Ser26]`](../references/bibliography.md#bib-ser26)の定理`New.exists_prime_modEq_one_log_mem`が**ドナルド・ニューマン**（Donald J. Newman）の積分路法で直接証明している次の帰結を本書では証明せずそのまま用いる：
「$4 \mid m_0 > 0$および$A \ge 1$を固定した自然数とするとき、十分大きなすべての実数$W$について、自然数$a_0 > 1$と実数$U$が$m_0^{a_0} \le W^A$かつ$W \le U \le W^A$を満たすならば、$p \equiv 1 \pmod{m_0^{a_0}}$かつ$\log p \in [U, U + W]$を満たす素数$p$が存在する。」

この命題と命題 69.1、<!--ex:admissible-data-scales#exr-69-1|問題 {n}.1-->[問題 69.1](../exercises/ex69.md#exr-69-1)<!--/ex-->、および上の初等議論を合わせることで、[`[Ser26]`](../references/bibliography.md#bib-ser26)の`New.eventually_exists_data`に対応する次の定理が導かれる（§69.1で確かめた`New.Data`の追加尺度条件も同時に成り立つ）。

<a id="thm-69-1"></a>
> **定理 69.1（十分大きな自然数$x$に対する許容データの存在）**
> 補助組$P = (q_0, d)$（$18480 \mid q_0$、素数$d \equiv q_0/2 - 1 \pmod{q_0}$）および実数$\varepsilon \in (0, \frac{1}{100})$を固定する。このときある閾値$X_1 = X_1(P, \varepsilon) \in \mathbb{N}$が存在して、すべての自然数$x \ge X_1$に対し、定義 69.1のすべての条件（ならびに`New.Data`の追加尺度条件）を満たす許容データが存在する。

**証明.** 命題 69.1 (2)および§69.1の追加尺度条件は、固定した$(P, \varepsilon)$のもとで十分大きなすべての$x$で満たされる。$W = x^{\varepsilon/6}$、$m_0 := q_0 d$（$4 \mid 16 \mid q_0$より$4 \mid m_0 > 0$は固定）、$a_0 := 2(s + 6) > 1$とおくと$m_0^{a_0} = q_2^2$である。

**ステップ1（$W$の共通べき指数$A$の選択）.**
命題 69.1 (1), (2)より十分大きな$x$で$\log b \in [x^\varepsilon, x^\varepsilon + 1]$および$s \le 32\log x$が成り立つから、$q_2^2 = (q_0 d)^{2(s + 6)}$と$11\log b$はともに$x = W^{6/\varepsilon}$の固定べき（$P, \varepsilon$のみに依存する指数）で上から抑えられる。さらに$p_0, p_1 \in [b^{10}, b^{11}]$に対する$M = p_0 p_1 \in [b^{20}, b^{22}]$を式`(69.3)`へ代入すると、根判別式$\mathrm{rd}_E = \lvert d_E \rvert^{1/n_E}$が$0 \le \log\mathrm{rd}_E \le \log(n_E^2 d) \ll_{q_0, d} \log x$にとどまることから（<!--ex:admissible-data-scales#exr-69-1|問題 {n}.1-->[問題 69.1](../exercises/ex69.md#exr-69-1)<!--/ex-->）、

$$
\log N_- \asymp_{q_0, d, \varepsilon} x^{1/2 + \varepsilon}
$$

が成り立つ。よってこれも$W = x^{\varepsilon/6}$の固定べきで抑えられるため、十分大きな固定自然数$A = A(P, \varepsilon) \in \mathbb{N}$をひとつ選べば、十分大きなすべての$x$で

$$
\begin{aligned}
q_2^2 &\le W^A, \\
11\log b &\le W^A, \\
\log N_- &\le W^A
\end{aligned}
$$

が同時に成立する。

**ステップ2（分解素数対$p_0, p_1$と$M = \alpha\overline{\alpha}$）.**
上の初等議論で$d$のみから定まった固定自然数$h = h(d) \in \mathbb{N}$に対し、

$$
U_i := 10\log b + 2i W \qquad (i = 0, 1, \dots, h)
$$

とおく。$W > 0$より$h + 1$個の区間$[U_i, U_i + W]$は互いに交わらない。十分大きな$x$では$(2h + 1)W = (2h + 1)x^{\varepsilon/6} \le x^\varepsilon \le \log b$ゆえ全区間が$[10\log b, 11\log b]$に収まり、$W \le 10 x^\varepsilon \le U_i \le 11\log b \le W^A$も満たされる。したがって`New.exists_prime_modEq_one_log_mem`を各$U = U_i$に適用すると、$p^{(i)} \equiv 1 \pmod{q_2^2}$かつ$p^{(i)} \in [b^{10}, b^{11}]$を満たす互いに相異なる$h + 1$個の素数$p^{(0)}, \dots, p^{(h)}$（すべて$K$で分解）が得られ、上の鳩の巣議論により相異なる$p_0, p_1 \in [b^{10}, b^{11}]$と$\alpha \in \mathcal{O}_K$で$M = p_0 p_1 = \alpha\overline{\alpha}$となる組がとれる。

**ステップ3（窓素数$N$と$N = \beta\overline{\beta}$）.**
この$M$に対する$\log N_- \asymp_{q_0, d, \varepsilon} x^{1/2 + \varepsilon}$は十分大きな$x$で$W \le \log N_- \le W^A$を満たすため、`New.exists_prime_modEq_one_log_mem`を$U = \log N_-$に適用すると$N \equiv 1 \pmod{q_2^2}$かつ$\log N \in [\log N_-, \log N_- + W]$となる素数$N$が存在する。ここで$\log b \ge x^\varepsilon$より$W = x^{\varepsilon/6} \le x^{\varepsilon/2} \le \sqrt{\log b}$ゆえ$\log N \in [\log N_-, \log N_- + \sqrt{\log b}]$が成り立つ（また$\log N \gg_{q_0, d, \varepsilon} x^{1/2 + \varepsilon}$である一方、$\log p_i \le 11\log b \ll x^\varepsilon$より十分大きな$x$で$N > p_0, p_1$であり、$p_0, p_1, N$の$3$素数は円分体$K_{q_1}$と$K$で分解する）。そして$N \equiv 1 \pmod{q_2^2}$と$r_2(N) = 8$から$N = \beta\overline{\beta}$（$\beta \in \mathcal{O}_E$）を得る。$\blacksquare$

以上により、$\Phi_+$の元$g = 1 + 3\ell_0 q_0$から組んだ疎集合$T = \{-g^e \bmod q_1 : e \in S\} \subseteq \Phi_-$を中心に、すべての不活性素数$p \le L$を同時に扱える一組の許容データが、十分大きなすべての$x$に対して用意できた。

---

<a id="sec-69-3"></a>
## §69.3 演習問題

---

<a id="col-69-01"></a>
::: info 章末余白コラム：80年後の再登場——ベーレントの球面と二つの構成
#### 1. 1946年のベーレントと「$3$項等差数列の壁」

1936年、**パウル・エルデシュ**（Paul Erdős）と**パール・トゥラーン**（Pál Turán）は、長さ$3$の等差数列を含まない$\{1, \dots, N\}$の部分集合の最大の大きさを問う問題を提起した[`[ET36]`](../references/bibliography.md#bib-et36)。1946年にベーレントが*Proceedings of the National Academy of Sciences*誌に発表したわずか$2$ページの論文[`[Beh1946]`](../references/bibliography.md#bib-beh1946)（pp. 331–332）は、球面の狭義凸性と$B$-進符号化だけで$N\exp(-c\sqrt{\log N})$型の大きさの集合が取れることを示した（<!--ref:behrend-iwasawa-tower#cor-68-1|第{n}章 系 {n}.1-->[第68章 系 68.1](./ch68-behrend-sphere-and-iwasawa-tower.md#cor-68-1)<!--/ref-->はその簡易版である）。この下界は、任意の固定された$\delta > 0$に対し十分大きな$N$で$N^{1 - \delta}$を超える。

その後2006年のシャピラ[`[Shapira06]`](../references/bibliography.md#bib-shapira06)などにより、係数の和が$0$の整数係数線形方程式の、非自明な解を避ける集合にもベーレント型の構成が研究された。

#### 2. 80年後の再登場と、原版・短縮版における構成の対比

ベーレントの発表から80年後の2026年、**レヴェント・アルポゲ**（Levent Alpöge）の概説ノート[`[Alp26]`](../references/bibliography.md#bib-alp26)（`remark.pdf` item 19）および形式証明を逆向きに監査した**レオニダス・アスキアナキス**（Leonidas Askianakis）の論文[`[Ask26]`](../references/bibliography.md#bib-ask26)の冒頭§1が記す通り、原版の証明における**岩澤塔**（Iwasawa tower）の選択に1946年のベーレントの構成が用いられた。不活性素数の軌道が同じ重みの座標に繰り返し入って可除性を打ち消し合うのを防ぐため、80年前の組合せ論の古典的技法が保型形式のただ中へ呼び戻されたのである。

ただし、原版[`[Alp26]`](../references/bibliography.md#bib-alp26)の補助体構成と、本章で解説したサーナウ短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（およびルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)）の構成は同一ではない。短縮版では具体的な円分CM体$E = K(e(1/q_1))$（$q_1 = 3\ell_0 2^s q_0$）の上で、$\Phi_+$の元$g = 1 + 3\ell_0 q_0$を用いて$T = \{-g^e \bmod q_1 : e \in S\} \subseteq \Phi_-$を直接構成しているのに対し、原版では岩澤塔の選択に基づく別の補助構成がとられており、両者の体の取り方や数値パラメータは区別して扱う必要がある。
:::
