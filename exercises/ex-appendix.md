# 巻末補遺 演習問題

<a id="exr-A-1"></a>
### 問題 A.1（$C([0, 1])$の$L^2$非完備性と条件収束広義積分の非ルベーグ可積分性）

<!--ref:appendix#sec-A-1|{label} §{n}.1-->[巻末補遺 §A.1](../chapters/appendix.md#sec-A-1)<!--/ref-->のルベーグ空間とリーマン積分の比較に関して、次の問いに答えよ。

(1) 各整数$n \ge 3$に対し、連続関数$g_n \in C([0, 1])$を

$$
g_n(x) := \begin{cases}
1 & \bigl(0 \le x \le \frac{1}{2} - \frac{1}{n}\bigr), \\
1 - n\!\left(x - \frac{1}{2} + \frac{1}{n}\right) & \bigl(\frac{1}{2} - \frac{1}{n} \le x \le \frac{1}{2}\bigr), \\
0 & \bigl(\frac{1}{2} \le x \le 1\bigr)
\end{cases}
$$

と定め、$\varphi := \mathbf{1}_{[0, 1/2)}$とおく。$C([0, 1])$上でノルム（区分的連続関数上では半ノルム）を定める$\lVert h\rVert_2 := \bigl(\int_0^1 \lvert h(x)\rvert^2\,dx\bigr)^{1/2}$について$\lVert g_n - \varphi\rVert_2^2 = \frac{1}{3n}$を示して$\{g_n\}$が$L^2$ノルムのコーシー列であることを確かめ、さらに$\int_0^1 \lvert g(x) - \varphi(x)\rvert^2\,dx = 0$を満たす連続関数$g \in C([0, 1])$は存在しないことを連続性から初等的に証明せよ。

(2) 関数$f(x) := \frac{\sin x}{x}$（$x \ge \pi$）について、部分積分により広義リーマン積分$\lim_{R \to \infty}\int_\pi^R \frac{\sin x}{x}\,dx$が有限値に収束することを示し、一方で$\int_\pi^\infty \frac{\lvert\sin x\rvert}{x}\,dx = +\infty$、すなわち$f \notin L^1((\pi, \infty))$を証明せよ。

::: details ヒント
(1) $g_n - \varphi$が非零となる小区間上で$2$乗を直接積分し、非存在は$[0, \frac{1}{2})$と$(\frac{1}{2}, 1]$でそれぞれ値が定まることを連続点の近傍での正値積分で導きます。

(2) 収束には$\sin x = (-\cos x)'$を部分積分して$O(x^{-2})$の絶対収束積分へ落とし、発散には区間$[\pi, N\pi]$を長さ$\pi$の小区間$[k\pi, (k+1)\pi]$に分割して$\frac{1}{x} \ge \frac{1}{(k+1)\pi}$で下から抑えます。
:::

::: details 解答
**(1)** $x \in [0, \frac{1}{2} - \frac{1}{n}]$では$g_n(x) = 1 = \varphi(x)$、$x \in [\frac{1}{2}, 1]$では$g_n(x) = 0 = \varphi(x)$である。残る区間$[\frac{1}{2} - \frac{1}{n}, \frac{1}{2})$上では$\varphi(x) = 1$ゆえ$g_n(x) - \varphi(x) = -n(x - \frac{1}{2} + \frac{1}{n})$、あるいは$t := \frac{1}{2} - x \in (0, \frac{1}{n}]$とおけば$\lvert g_n(x) - \varphi(x)\rvert = 1 - nt$となる。よって直接積分すると

$$
\begin{aligned}
\lVert g_n - \varphi\rVert_2^2
&= \int_{1/2 - 1/n}^{1/2} n^2\!\left(x - \frac{1}{2} + \frac{1}{n}\right)^2 dx \\
&= \int_0^{1/n} (1 - nt)^2\,dt \\
&= \left[-\frac{(1 - nt)^3}{3n}\right]_0^{1/n} = \frac{1}{3n}
\end{aligned}
$$

を得る。したがって任意の$n, m \ge 3$に対し、区分的連続関数上の三角不等式より

$$
\lVert g_n - g_m\rVert_2 \le \lVert g_n - \varphi\rVert_2 + \lVert g_m - \varphi\rVert_2 = \frac{1}{\sqrt{3n}} + \frac{1}{\sqrt{3m}} \xrightarrow{n, m \to \infty} 0
$$

となり、$\{g_n\}_{n \ge 3}$は$C([0, 1])$内の$L^2$コーシー列である。

次に$\lVert g_n - g\rVert_2 \to 0$となる$g \in C([0, 1])$が存在したと仮定すると、$\lVert g - \varphi\rVert_2 \le \lVert g - g_n\rVert_2 + \frac{1}{\sqrt{3n}} \to 0$より$\int_0^1 \lvert g(x) - \varphi(x)\rvert^2\,dx = 0$が成り立つ。もしある$x_0 \in [0, \frac{1}{2})$で$g(x_0) \ne 1$ならば、$\varepsilon := \lvert g(x_0) - 1\rvert > 0$に対して$g$の連続性から正数$\delta > 0$と長さ$L > 0$の区間$J \subseteq [0, \frac{1}{2}) \cap [x_0 - \delta, x_0 + \delta]$がとれて、全$x \in J$で$\lvert g(x) - 1\rvert \ge \frac{\varepsilon}{2}$を満たす。すると

$$
\int_0^1 \lvert g(x) - \varphi(x)\rvert^2\,dx \ge \int_J \lvert g(x) - 1\rvert^2\,dx \ge \frac{L\varepsilon^2}{4} > 0
$$

となって矛盾するため、すべての$x \in [0, \frac{1}{2})$で$g(x) = 1$でなければならない。まったく同様に$x \in (\frac{1}{2}, 1]$上でも$g(x) = 0$が強制される。しかし$g$は$x = \frac{1}{2}$で連続なので左極限$g(\frac{1}{2}) = \lim_{x \to 1/2^-} g(x) = 1$と右極限$g(\frac{1}{2}) = \lim_{x \to 1/2^+} g(x) = 0$が一致するはずであり、$1 = 0$という矛盾に至る。ゆえに$C([0, 1])$は$\lVert\cdot\rVert_2$に関して完備でない。

**(2)** 任意の$R > \pi$に対して部分積分を行うと、$\sin x = (-\cos x)'$より

$$
\begin{aligned}
\int_\pi^R \frac{\sin x}{x}\,dx
&= \left[-\frac{\cos x}{x}\right]_\pi^R - \int_\pi^R \frac{\cos x}{x^2}\,dx \\
&= -\frac{1}{\pi} - \frac{\cos R}{R} - \int_\pi^R \frac{\cos x}{x^2}\,dx
\end{aligned}
$$

となる。$R \to \infty$で$\lvert \frac{\cos R}{R}\rvert \le \frac{1}{R} \to 0$であり、また$\lvert \frac{\cos x}{x^2}\rvert \le \frac{1}{x^2}$かつ$\int_\pi^\infty x^{-2}\,dx = \frac{1}{\pi} < \infty$であるから広義積分$\int_\pi^\infty \frac{\cos x}{x^2}\,dx$は絶対収束する。よって$\lim_{R \to \infty}\int_\pi^R \frac{\sin x}{x}\,dx = -\frac{1}{\pi} - \int_\pi^\infty \frac{\cos x}{x^2}\,dx$が有限値として存在する。

一方、各整数$k \ge 1$と区間$x \in [k\pi, (k + 1)\pi]$では$\frac{1}{x} \ge \frac{1}{(k + 1)\pi}$かつ$\int_{k\pi}^{(k+1)\pi} \lvert\sin x\rvert\,dx = \int_0^\pi \sin u\,du = 2$であるため、

$$
\int_{k\pi}^{(k+1)\pi} \frac{\lvert\sin x\rvert}{x}\,dx \ge \frac{1}{(k + 1)\pi}\int_{k\pi}^{(k+1)\pi}\lvert\sin x\rvert\,dx = \frac{2}{(k + 1)\pi}
$$

が成り立つ。任意の整数$N \ge 2$に対して$k = 1, \dots, N - 1$で和をとれば

$$
\int_\pi^{N\pi} \frac{\lvert\sin x\rvert}{x}\,dx = \sum_{k=1}^{N-1}\int_{k\pi}^{(k+1)\pi} \frac{\lvert\sin x\rvert}{x}\,dx \ge \frac{2}{\pi}\sum_{k=1}^{N-1} \frac{1}{k + 1} \xrightarrow{N \to \infty} +\infty
$$

となる（調和級数の発散）。したがって$\int_\pi^\infty \lvert f(x)\rvert\,dx = +\infty$であり、$f \notin L^1((\pi, \infty))$である。
:::

---

<a id="exr-A-2"></a>
### 問題 A.2（ディラック超関数の非正則性・$e^x$の非緩増加性と離散測度の端点計算）

<!--ref:appendix#sec-A-2|{label} §{n}.2-->[巻末補遺 §A.2](../chapters/appendix.md#sec-A-2)<!--/ref-->の超関数および離散ボレル測度に関して、次の問いに答えよ。

(1) 任意の$f \in L^1_{\mathrm{loc}}(\mathbb{R})$が定める<!--ref:appendix#thm-A-2|{label} 定理 {n}.2-->[巻末補遺 定理 A.2](../chapters/appendix.md#thm-A-2)<!--/ref-->の正則超関数$T_f \in \mathcal{D}'(\mathbb{R})$について、次の2点を証明せよ。
- (a) ディラック超関数$\delta_0 \in \mathcal{D}'(\mathbb{R})$（$\langle\delta_0, \varphi\rangle := \varphi(0)$）は、どのような$f \in L^1_{\mathrm{loc}}(\mathbb{R})$に対しても$\delta_0 = T_f$と表せない。
- (b) $f(x) := e^x \in L^1_{\mathrm{loc}}(\mathbb{R})$は$T_f \in \mathcal{D}'(\mathbb{R})$を定めるが、シュワルツ空間$\mathcal{S}(\mathbb{R})$上の連続線形汎関数（<!--ref:distributions-weil#def-24-2|第{n}章 定義 {n}.2-->[第24章 定義 24.2](../chapters/ch24-distributions-and-weil-explicit-formula.md#def-24-2)<!--/ref-->の緩増加超関数空間$\mathcal{S}'(\mathbb{R})$の元）へ延長できない。

(2) フォン・マンゴルト関数$a_n := \Lambda(n)$が定める離散測度$\mu = \sum_{n=1}^\infty \Lambda(n)\delta_n$と右連続階段$A(t) := \psi(t) = \sum_{1 \le n \le t}\Lambda(n)$を区間$[1, 3]$上で考える。関数$f_0(t) := t^2$と、$t = 2$のみ値を変えた$f_1(t)$（$t \ne 2$で$t^2$、$f_1(2) := 0$）に対して、$\int_1^3 f_j(t)\,dt$、$\int_{(1, 3]} f_j(t)\,d\mu(t)$、$\int_{[1, 3]} f_j(t)\,d\mu(t)$の値をそれぞれ求めよ（さらに$a_1$のみ一般の値に変えたときの$\int_{[1, 3]} - \int_{(1, 3]}$の差も述べよ）。また階段状の試験関数$h(t) := \mathbf{1}_{[2, 3]}(t)$と分割幅$\max_{1 \le k \le N}(t_k - t_{k-1}) < 1$を満たす分割$1 = t_0 < t_1 < \cdots < t_N = 3$（各$k = 1, \dots, N - 1$で$t_k \notin \mathbb{Z}$かつ$t_{r-1} < 2 < t_r$；よって$1 \le r < N$）に対し、リーマン＝スティルチェス和$\sum_{k=1}^N h(\xi_k)\bigl(\psi(t_k) - \psi(t_{k-1})\bigr)$が代表点$\xi_r \in [t_{r-1}, t_r]$の選び方でどの$2$つの値を取りうるかを示し、分割幅$\to 0$で一意な極限をもたないことを確かめた上で$\int_{(1, 3]} h(t)\,d\mu(t)$と比べよ。

::: details ヒント
(1) (a) $\eta_0(0) = 1$・台$[-1, 1]$のテスト関数を$k$倍に縮めた$\eta_0(kx)$に優収束定理を適用します。(b) <!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](../chapters/ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->の$\rho_1 \in C_c^\infty(\mathbb{R})$を平行移動した$\varphi_j(x) := e^{-j/2}\rho_1(x - j)$について半ノルム$p_{m, k}(\varphi_j)$と$\langle T_f, \varphi_j\rangle$を比較します。

(2) $\Lambda(1) = 0,\ \Lambda(2) = \log 2,\ \Lambda(3) = \log 3$を用います。$k = r$番目の小区間$[t_{r-1}, t_r]$では$\psi$が$t = 2$で跳躍$\log 2$をもち、同じ点$2$で$h$も不連続になるため、$\xi_r < 2$か$\xi_r \ge 2$かで和の値が変わります。
:::

::: details 解答
**(1)** **(a)** $\delta_0 = T_f$となる$f \in L^1_{\mathrm{loc}}(\mathbb{R})$が存在したと仮定する。<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](../chapters/ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref--> (2)の明示式$\rho_1(x) = \eta(1 - x^2)/I_\beta \in C_c^\infty(\mathbb{R})$（$\rho_1 \ge 0$、$\operatorname{supp}\rho_1 = [-1, 1]$）をとると$\rho_1(0) = e^{-1}/I_\beta > 0$であるから、$\eta_0(x) := \rho_1(x)/\rho_1(0) \in \mathcal{D}(\mathbb{R})$（$\eta_0(0) = 1$、$0 \le \eta_0 \le M_0 := \lVert\eta_0\rVert_\infty$、$\operatorname{supp}\eta_0 = [-1, 1]$）が構成できる。各整数$k \ge 1$に対し$\varphi_k(x) := \eta_0(kx) \in \mathcal{D}(\mathbb{R})$とおけば、$\langle\delta_0, \varphi_k\rangle = \eta_0(0) = 1$である。

一方、すべての$k \ge 1$で$\operatorname{supp}\varphi_k = [-1/k, 1/k] \subseteq [-1, 1]$ゆえ$\lvert f(x)\varphi_k(x)\rvert \le M_0\lvert f(x)\rvert\mathbf{1}_{[-1, 1]}(x) \in L^1(\mathbb{R})$であり、かつすべての$x \ne 0$（よってa.e.）で$k > \lvert x\rvert^{-1}$とすれば$\varphi_k(x) = 0$となる。したがって優収束定理により

$$
1 = \langle\delta_0, \varphi_k\rangle = \langle T_f, \varphi_k\rangle = \int_{\mathbb{R}} f(x)\varphi_k(x)\,dx \xrightarrow{k \to \infty} 0
$$

という矛盾を得る。ゆえに$\delta_0$は正則超関数ではない。

**(b)** $e^x$は連続ゆえ$L^1_{\mathrm{loc}}(\mathbb{R})$に属し、定理A.2(1)から$T_f \in \mathcal{D}'(\mathbb{R})$である。いま<!--ref:mollifiers-smoothed-primes#lem-23-1|第{n}章 補題 {n}.1-->[第23章 補題 23.1](../chapters/ch23-mollifiers-and-smoothed-prime-sums.md#lem-23-1)<!--/ref-->の$\rho_1 \in C_c^\infty(\mathbb{R})$（$\rho_1 \ge 0$、$\operatorname{supp}\rho_1 = [-1, 1]$、$\int_{-1}^1 \rho_1(t)\,dt = 1$）を用いて、各整数$j \in \mathbb{N}$に対し

$$
\varphi_j(x) := e^{-j/2}\rho_1(x - j) \in \mathcal{D}(\mathbb{R}) \subset \mathcal{S}(\mathbb{R})
$$

と定める。$\operatorname{supp}\varphi_j = [j - 1, j + 1]$上で$1 + \lvert x\rvert \le j + 2$が成り立つから、<!--ref:distributions-weil#def-24-2|第{n}章 定義 {n}.2-->[第24章 定義 24.2](../chapters/ch24-distributions-and-weil-explicit-formula.md#def-24-2)<!--/ref-->の任意の非負整数$m, k \in \mathbb{Z}_{\ge 0}$に対して半ノルムは

$$
p_{m, k}(\varphi_j) = \sup_{x \in [j - 1, j + 1]} (1 + \lvert x\rvert)^m \bigl\lvert\varphi_j^{(k)}(x)\bigr\rvert \le (j + 2)^m e^{-j/2} \lVert\rho_1^{(k)}\rVert_\infty \xrightarrow{j \to \infty} 0
$$

となり、$\varphi_j \xrightarrow{\mathcal{S}} 0$である。もし$T_f$が$\widetilde{T} \in \mathcal{S}'(\mathbb{R})$へ延長できたなら、列連続性により$\langle\widetilde{T}, \varphi_j\rangle \to 0$となるはずである。ところが$[j - 1, j + 1]$上で$e^x \ge e^{j - 1}$かつ$\rho_1 \ge 0$ゆえ

$$
\langle T_f, \varphi_j\rangle = \int_{j - 1}^{j + 1} e^x e^{-j/2}\rho_1(x - j)\,dx \ge e^{j/2 - 1}\int_{-1}^1 \rho_1(t)\,dt = e^{j/2 - 1} \xrightarrow{j \to \infty} +\infty
$$

となって矛盾する。よって$T_{e^x}$は$\mathcal{S}'(\mathbb{R})$の元へ延長できない。

**(2)** 一点集合$\{2\}$のルベーグ測度は$0$であるため、$\int_1^3 f_0(t)\,dt = \int_1^3 f_1(t)\,dt = \bigl[\frac{t^3}{3}\bigr]_1^3 = \frac{26}{3}$と一致する。これに対し、$\Lambda(1) = 0,\ \Lambda(2) = \log 2,\ \Lambda(3) = \log 3$を用いると、半開区間$(1, 3]$に含まれる整数は$n = 2, 3$であるから

$$
\begin{aligned}
\int_{(1, 3]} f_0(t)\,d\mu(t) &= \Lambda(2)f_0(2) + \Lambda(3)f_0(3) = 4\log 2 + 9\log 3, \\
\int_{(1, 3]} f_1(t)\,d\mu(t) &= \Lambda(2)f_1(2) + \Lambda(3)f_1(3) = 9\log 3
\end{aligned}
$$

となり、$t = 2$の一点の変更で積分の値が$4\log 2$だけ変わる。また$\Lambda(1) = 0$のため$[1, 3]$と$(1, 3]$で値は変わらず$\int_{[1, 3]} f_0\,d\mu = 4\log 2 + 9\log 3$、$\int_{[1, 3]} f_1\,d\mu = 9\log 3$であるが、一般に$n = 1$に質量$a_1$が載っていれば$\int_{[1, 3]} f_j\,d\mu - \int_{(1, 3]} f_j\,d\mu = a_1 f_j(1) = a_1$だけの差が生じる。

次に$h(t) = \mathbf{1}_{[2, 3]}(t)$と与えられた分割を考える。分割幅$\max_{1 \le k \le N}(t_k - t_{k-1}) < 1$と$t_{r-1} < 2$から$t_r < t_{r-1} + 1 < 3 = t_N$となるため$1 \le r < N$であり、$2 \in (t_{r-1}, t_r)$と$3 \in (t_{N-1}, 3]$は別の小区間に含まれる。また$t_k \notin \mathbb{Z}$（$1 \le k \le N - 1$）より分点が整数と重ならず、$k < r$では$[t_{k-1}, t_k] \subset [1, 2)$ゆえ$h(\xi_k) = 0$、$k > r$では$[t_{k-1}, t_k] \subset (2, 3]$ゆえ$h(\xi_k) = 1$となって

$$
\sum_{k = r + 1}^N h(\xi_k)\bigl(\psi(t_k) - \psi(t_{k-1})\bigr) = \psi(3) - \psi(t_r) = \log 3
$$

を得る（$3 \in (t_{N-1}, 3]$で唯一の跳躍$\Lambda(3) = \log 3$が拾われる）。一方、$k = r$番目の小区間$[t_{r-1}, t_r]$では$\psi(t_r) - \psi(t_{r-1}) = \Lambda(2) = \log 2$となるため、和全体は代表点$\xi_r \in [t_{r-1}, t_r]$に応じて

$$
\sum_{k=1}^N h(\xi_k)\bigl(\psi(t_k) - \psi(t_{k-1})\bigr) = \begin{cases}
\log 3 & (\xi_r < 2), \\
\log 2 + \log 3 = \log 6 & (\xi_r \ge 2)
\end{cases}
$$

となる。したがって分割幅$\max_{1 \le k \le N}(t_k - t_{k-1}) < 1$をどれだけ小さくしても代表点$\xi_r$の選び方で$\log 3$と$\log 6$の$2$値を取りうるため、リーマン＝スティルチェス和は分割幅$\to 0$で一意な極限をもたない。他方、<!--ref:appendix#sec-A-2|{label} §{n}.2-->[巻末補遺 §A.2](../chapters/appendix.md#sec-A-2)<!--/ref-->の式$\text{(A.1)}$のルベーグ＝スティルチェス積分は有界ボレル関数$h$に対しても曖昧さなく定まり、

$$
\int_{(1, 3]} h(t)\,d\mu(t) = \Lambda(2)h(2) + \Lambda(3)h(3) = \log 2 + \log 3 = \log 6
$$

と確定する。
:::

---

<a id="exr-A-3"></a>
### 問題 A.3（$\mathbb{F}_5$上の$4$次二重被覆$y^2 = 2x^4 + 1$の無限遠解消・跡公式と次数$2$閉点）

$\mathbb{F}_5$上の多項式$f(x) := 2x^4 + 1 \in \mathbb{F}_5[x]$が定める<!--ref:curve-models-zeta#def-36-1|第{n}章 定義 {n}.1-->[第36章 定義 36.1](../chapters/ch36-curves-and-closed-points.md#def-36-1)<!--/ref-->の滑らかな射影曲線$C$（$d = 4,\ g = 1,\ m = 2$；定数項の異なる曲線$y^2 = 2(x^4 - 1)$は<!--ex:curve-models-zeta#exr-36-1|第{n}章 問題 {n}.1-->[第36章 問題 36.1](./ex36.md#exr-36-1)<!--/ex-->を参照）について、次の問いに答えよ。

(1) $f(x)$が$\mathbb{F}_5[x]$で無平方であることを示し、平面射影閉包$Y^2 Z^2 - 2X^4 - Z^4 = 0 \subset \mathbb{P}^2_{\mathbb{F}_5}$の無限遠点$[0 : 1 : 0]$がアフィン座標$Y = 1$で特異点となる一方、<!--ref:appendix#sec-A-3|{label} §{n}.3-->[巻末補遺 §A.3](../chapters/appendix.md#sec-A-3)<!--/ref-->の無限遠チャート$U_\infty = \operatorname{Spec} R_\infty$の$w = 0$上は非特異であり、極大イデアル$\mathfrak{m}_\infty := (w, z^2 - 2) \subset R_\infty$が剰余体$\kappa(P_\infty) \cong \mathbb{F}_{25}$をもつただ$1$つの次数$2$閉点$P_\infty$を定め、$N_1^\infty = 0,\ N_2^\infty = 2$となることを示せ。

(2) $N_1 = \#C(\mathbb{F}_5)$を直接数え、<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->の分子多項式$P(u)$とその逆根$\alpha_1, \alpha_2$、さらに<!--ref:appendix#sec-A-3|{label} §{n}.3-->[巻末補遺 §A.3](../chapters/appendix.md#sec-A-3)<!--/ref-->のトレース公式から$N_2 = \#C(\mathbb{F}_{25})$および次数$2$閉点の総数$B_2$（無限遠とアフィンの内訳を含む）を求めよ。その上で$\mathbb{F}_{25} = \mathbb{F}_5(\theta)$（$\theta^2 = 2$）のノルム判定によりアフィン点数$N_2^{\mathrm{aff}}$を直接数えて$N_2$を検算せよ。

::: details ヒント
(1) $f'(x) = 3x^3$との最大公約数を調べ、$Y = 1$での変数$\tilde{x} = X/Y,\ \tilde{z} = Z/Y$で定義式の$1$階偏微分が$(0, 0)$で消えることを確かめます。$U_\infty$は$z^2 = w^4 + 2$となります。

(2) $\mathbb{F}_{25} = \{a + b\theta : a, b \in \mathbb{F}_5\}$（$\theta^2 = 2$）では$(a + b\theta)^4$自体は$(1 \pm \theta)^4 \equiv 2 \pm 2\theta \pmod 5$のように$a^2, b^2$だけでは決まりませんが、ノルム$\mathrm{N}\bigl(2(a + b\theta)^4 + 1\bigr) \bmod 5$は$a^2 \bmod 5$と$b^2 \bmod 5$だけで決まります。$b = 0$（$x \in \mathbb{F}_5$）、$a = 0$（$b \in \mathbb{F}_5^\times$）、および$a^2, b^2 \in \{1, 4\}$の組に分けると手計算が速く進みます。
:::

::: details 解答
**(1)** $\mathbb{F}_5[x]$で$f'(x) = 8x^3 = 3x^3$である。$x = 0$のとき$f(0) = 1 \ne 0$ゆえ$x$は$f(x)$を割らず、$3 \in \mathbb{F}_5^\times$と合わせて$\gcd(f, f') = 1$、よって$f$は無平方である。

次に平面射影閉包$F(X, Y, Z) := Y^2 Z^2 - 2X^4 - Z^4 = 0$を調べよう。$Z = 0$とおくと$-2X^4 = 0$より$X = 0$となり、無限遠の交点は$[0 : 1 : 0]$ただ$1$つである。アフィンチャート$Y = 1$（$\tilde{x} := X/Y,\ \tilde{z} := Z/Y$）では定義式は$\widetilde{F}(\tilde{x}, \tilde{z}) = \tilde{z}^2 - 2\tilde{x}^4 - \tilde{z}^4 = 0$となり、原点$(0, 0)$で

$$
\begin{aligned}
\widetilde{F}(0, 0) &= 0, \\
\frac{\partial \widetilde{F}}{\partial \tilde{x}}(0, 0) &= \left.-8\tilde{x}^3\right|_{(0, 0)} = 0, \\
\frac{\partial \widetilde{F}}{\partial \tilde{z}}(0, 0) &= \left.(2\tilde{z} - 4\tilde{z}^3)\right|_{(0, 0)} = 0
\end{aligned}
$$

がすべて消えるため特異点となる。

他方、$m = 2$に対する無限遠座標環は$\widetilde{f}(w) = w^4(2w^{-4} + 1) = w^4 + 2$より$R_\infty = \mathbb{F}_5[w, z]/(z^2 - w^4 - 2)$である。関係式$G(w, z) := z^2 - w^4 - 2 = 0$の$w = 0$上の点は$\overline{\mathbb{F}}_5$内で$z^2 = 2 \ne 0$を満たし、ヤコビ行列$\bigl(\frac{\partial G}{\partial w}, \frac{\partial G}{\partial z}\bigr) = (-4w^3, 2z) = (0, 2z) \ne (0, 0)$（標数$5 \ne 2$）ゆえ非特異である。$\mathbb{F}_5^\times$の平方元は$\{1, 4\}$であり$2$は非平方元ゆえ$z^2 - 2 \in \mathbb{F}_5[z]$は既約多項式であり、

$$
R_\infty / (w, z^2 - 2) \cong \mathbb{F}_5[z]/(z^2 - 2) \cong \mathbb{F}_{25}
$$

は体になる。よって$\mathfrak{m}_\infty = (w, z^2 - 2)$は$w = 0$を含む唯一の極大イデアル（次数$e = 2$の閉点$P_\infty$）であり、<!--ref:appendix#prop-A-1|{label} 命題 {n}.1-->[巻末補遺 命題 A.1](../chapters/appendix.md#prop-A-1)<!--/ref--> (2)より$N_1^\infty = 0$および$N_2^\infty = 2$（$\mathbb{F}_{25}$内の$z = \pm\theta$の$2$点）が従う。

**(2)** $\mathbb{F}_5$上で$x = 0$のとき$f(0) = 1 \implies y = \pm 1$（$2$点）、$x \in \mathbb{F}_5^\times$のとき$x^4 = 1$ゆえ$f(x) = 2 \cdot 1 + 1 = 3 \notin \{1, 4\}$（解なし）である。よって$N_1^{\mathrm{aff}} = 2$、$N_1^\infty = 0$と合わせて$N_1 = 2$を得る。<!--ref:congruence-zeta#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](../chapters/ch38-congruence-zeta-and-weil-rh.md#thm-38-1)<!--/ref-->によれば$g = 1$の超楕円曲線の分子は$P(u) = 1 + c_1 u + q u^2$（$S_1 = (q + 1) - N_1 = 6 - 2 = 4,\ c_1 = -S_1 = -4$、すなわち逆根$\alpha_1, \alpha_2$の和が$\alpha_1 + \alpha_2 = S_1 = 4$、積が$\alpha_1\alpha_2 = 5$）であるから、

$$
P(u) = 1 - 4u + 5u^2 = \bigl(1 - (2 + i)u\bigr)\bigl(1 - (2 - i)u\bigr)
$$

となって逆根は$\alpha_{1, 2} = 2 \pm i$（$\lvert 2 \pm i\rvert = \sqrt{5}$）となる。<!--ref:appendix#sec-A-3|{label} §{n}.3-->[巻末補遺 §A.3](../chapters/appendix.md#sec-A-3)<!--/ref-->の式$\text{(A.2)}$に$n = 2$を代入すると

$$
N_2 = 1 - \bigl((2 + i)^2 + (2 - i)^2\bigr) + 5^2 = 1 - (3 + 4i + 3 - 4i) + 25 = 20
$$

であり、<!--ref:closed-points-euler-product#lem-37-1|第{n}章 補題 {n}.1-->[第37章 補題 37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#lem-37-1)<!--/ref--> (2)および<!--ref:appendix#prop-A-1|{label} 命題 {n}.1-->[巻末補遺 命題 A.1](../chapters/appendix.md#prop-A-1)<!--/ref--> (2)の軌道公式$N_2 = B_1 + 2B_2$（$B_1 = N_1 = 2$）より次数$2$閉点の総数は$B_2 = \frac{20 - 2}{2} = 9$個となる。(1)で求めた通りこのうち$1$個が無限遠の閉点$P_\infty$であるから、残る$8$個がアフィン閉点である。

$\mathbb{F}_{25} = \mathbb{F}_5(\theta)$（$\theta^2 = 2$）上で$N_2^{\mathrm{aff}}$を直接検算しよう。<!--ref:closed-points-euler-product#sec-37-1|第{n}章 §{n}.1-->[第37章 §37.1](../chapters/ch37-rational-points-and-congruence-euler-product.md#sec-37-1)<!--/ref-->の通り、$\xi = A + B\theta \in \mathbb{F}_{25}$に対しノルム$\mathrm{N}(\xi) := A^2 - 2B^2 \bmod 5$をとると、$y^2 = \xi$の解の個数は$\xi = 0$なら$1$個、$\mathrm{N}(\xi) \in \{1, 4\}$なら$2$個、$\mathrm{N}(\xi) \in \{2, 3\}$なら$0$個である。

- $x \in \mathbb{F}_5$（$5$個）：$f(0) = 1$および$x \ne 0$の$f(x) = 3$はいずれも非零で、$\mathrm{N}(1) = 1,\ \mathrm{N}(3) = 9 \equiv 4$となるため各$x$に$2$点ずつ、計$5 \times 2 = 10$個を得る（$\mathbb{F}_{25}$では$(2\theta)^2 = 8 \equiv 3$）。
- $x = b\theta$（$a = 0,\ b \in \mathbb{F}_5^\times$の$4$個）：$b^4 = 1$より$x^4 = 4b^4 = 4$、よって$f(b\theta) = 2 \cdot 4 + 1 = 9 \equiv 4$（$\mathrm{N}(4) = 1$）となり、$4 \times 2 = 8$個を得る。
- $x = a + b\theta$（$a, b \in \mathbb{F}_5^\times$の$16$個）：$(a + b\theta)^2 = u + v\theta$（$u := a^2 + 2b^2,\ v := 2ab$）と書き、さらに$f(x) = \bigl(2(u^2 + 2v^2) + 1\bigr) + 4uv\theta \bmod 5$を$(a^2, b^2) \in \{1, 4\}^2$の$4$通りで分類すると次の表となる（$a$と$-a$、$b$と$-b$は$v$の符号のみ変え$\mathrm{N}$を保つ）。

| $(a^2, b^2) \bmod 5$ | $u \bmod 5$ | $v^2 = 4a^2 b^2$ | $A = 2(u^2 + 2v^2) + 1$ | $B^2 = 16u^2 v^2$ | $\mathrm{N} = A^2 - 2B^2 \bmod 5$ | 解数 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $(1, 1)$ | $3$ | $4$ | $2(9 + 8) + 1 \equiv 0$ | $16 \cdot 9 \cdot 4 \equiv 1$ | $0 - 2 = 3$ | $0$ |
| $(1, 4)$ | $4$ | $1$ | $2(16 + 2) + 1 \equiv 2$ | $16 \cdot 16 \cdot 1 \equiv 1$ | $4 - 2 = 2$ | $0$ |
| $(4, 1)$ | $1$ | $1$ | $2(1 + 2) + 1 \equiv 2$ | $16 \cdot 1 \cdot 1 \equiv 1$ | $4 - 2 = 2$ | $0$ |
| $(4, 4)$ | $2$ | $4$ | $2(4 + 8) + 1 \equiv 0$ | $16 \cdot 4 \cdot 4 \equiv 1$ | $0 - 2 = 3$ | $0$ |

以上より$a, b \in \mathbb{F}_5^\times$からは$0$個となり、$N_2^{\mathrm{aff}} = 10 + 8 = 18$、無限遠$N_2^\infty = 2$を加えて$N_2 = 18 + 2 = 20$が直接確かめられた。
:::

---

<a id="exr-A-4"></a>
### 問題 A.4（$\mathbb{Q}(i)$の積公式・イデール位相の細かさとアデール引き上げの内積照合）

<!--ref:appendix#sec-A-4|{label} §{n}.4-->[巻末補遺 §A.4](../chapters/appendix.md#sec-A-4)<!--/ref-->および<!--ref:appendix#sec-A-5|§{n}.5-->[§A.5](../chapters/appendix.md#sec-A-5)<!--/ref-->のアデール・イデール理論および保型形式の引き上げに関して、次の問いに答えよ。

(1) ガウス数体$K = \mathbb{Q}(i)$（$\mathcal{O}_K = \mathbb{Z}[i]$）に対し、<!--ref:appendix#def-A-2|{label} 定義 {n}.2-->[巻末補遺 定義 A.2](../chapters/appendix.md#def-A-2)<!--/ref-->で定めた複素素点の正規化絶対値$\lvert\alpha\rvert_\infty = \lvert\alpha\rvert_{\mathbb{C}}^2$と有限素点の正規化絶対値$\lvert\alpha\rvert_{\mathfrak{p}} = \mathrm{N}(\mathfrak{p})^{-\operatorname{ord}_{\mathfrak{p}}(\alpha)}$がすべての$\alpha \in K^\times$で積公式$\lvert\alpha\rvert_\infty \prod_{\mathfrak{p}} \lvert\alpha\rvert_{\mathfrak{p}} = 1$を満たすことを$\mathbb{Z}[i]$の素イデアル分解から証明し、$\alpha = 2 + i$で$\lvert\alpha\rvert_{\mathbb{C}}$を用いると積が$1$にならないことも確かめよ。また有理数体$\mathbb{Q}$の素数列$p_1 < p_2 < \cdots$に対して、$p_k$成分だけ$p_k$、他の全素点成分を$1$としたイデール列$x^{(k)} \in \mathbb{A}_{\mathbb{Q}}^\times$を考えることにより、イデール群$\mathbb{A}_{\mathbb{Q}}^\times$の制限直積位相がアデール環$\mathbb{A}_{\mathbb{Q}}$からの部分空間位相より真に細かいことを証明せよ。

(2) <!--ref:appendix#prop-A-2|{label} 命題 {n}.2-->[巻末補遺 命題 A.2](../chapters/appendix.md#prop-A-2)<!--/ref-->の設定で$F = \mathbb{Q},\ E = \mathbb{Q}(i),\ V = E,\ h(x, y) = \overline{x}y,\ L_0 = \mathbb{Z}[i]$とおく（ユニタリ群$G(\mathbb{Q}) = \{z \in \mathbb{Q}(i)^\times : \overline{z}z = 1\}$、$G_\infty = S^1$、基準レベル$K_0 = \prod_p G(\mathbb{Z}_p)$）。このとき<!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (3)を用いて$\#X_{K_0} = 1$および安定化群$\Gamma_1 = \{\pm 1, \pm i\}$を導き、整数$m \in \mathbb{Z}$に対する無限成分表現$\rho_{\infty, m}(u) := u^m$（$W = \mathbb{C}$）の制限$\rho_m := \rho_{\infty, m}|_{G(\mathbb{Q})}$について$\dim_{\mathbb{C}} M(K_0, \rho_m)$を決定せよ。さらに一般の$(G, K, \rho_\infty)$（$\rho_\infty$はコンパクト群$G_\infty$のユニタリ表現）において、$G_\infty$のハール測度を全測度$1$、$G_f$のハール測度を$\int_{K_0} dg_f = 1$に正規化した積測度$dg = dg_\infty\,dg_f$のもとで、$f_1, f_2 \in M(K, W)$のアデール引き上げ$F_1, F_2$の商空間積分$\int_{G(F)\backslash G(\mathbb{A}_F)} \langle F_1(g), F_2(g)\rangle_W\,dg$が<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](../chapters/ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の質量重み付き内積$\langle f_1, f_2\rangle_K$に一致することを示せ。

::: details ヒント
(1) $\alpha = \beta/\gamma$（$\beta, \gamma \in \mathbb{Z}[i] \setminus \{0\}$）に帰着し、<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)の素イデアル一意分解と、<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1), (2)の絶対ノルムの乗法性および単項イデアルのノルム公式$\mathrm{N}(\beta\mathbb{Z}[i]) = \lvert\mathrm{N}_{K/\mathbb{Q}}(\beta)\rvert = \lvert\beta\rvert_{\mathbb{C}}^2$を結びます。$x^{(k)}$は$\mathbb{A}_{\mathbb{Q}}$では任意の開基$\prod_{v \in S} U_v \times \prod_{p \notin S}\mathbb{Z}_p$に大きな$k$で入ります。

(2) $\mathbb{Z}[i]$が単項イデアル整域であることから$\operatorname{Gen}(\mathbb{Z}[i])$の各格子は$\alpha\mathbb{Z}[i]$と書けます。アデール商は$G(F)\backslash G(\mathbb{A}_F) = \bigsqcup_{i=1}^t \Gamma_i \backslash (G_\infty \times g_i K)$に分解し、$G(F) \hookrightarrow G_\infty$の単射性から$\Gamma_i$は$G_\infty \times g_i K$に自由に左作用します。
:::

::: details 解答
**(1)** 積公式の左辺は乗法的であるため、任意の$\alpha \in \mathbb{Q}(i)^\times$を$\alpha = \beta/\gamma$（$\beta, \gamma \in \mathbb{Z}[i] \setminus \{0\}$）と書いておけば、非零のガウス整数$\beta \in \mathbb{Z}[i] \setminus \{0\}$の場合に帰着する。<!--ref:prime-ideal-factorization#thm-53-1|第{n}章 定理 {n}.1-->[第53章 定理 53.1](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-1)<!--/ref--> (1)よりイデアル$\beta\mathbb{Z}[i]$は有限個の素イデアル積$\beta\mathbb{Z}[i] = \prod_{\mathfrak{p}} \mathfrak{p}^{\operatorname{ord}_{\mathfrak{p}}(\beta)}$と一意分解され（単元$\beta \in \mathbb{Z}[i]^\times$では空積$\mathbb{Z}[i]$）、<!--ref:prime-ideal-factorization#thm-53-2|定理 {n}.2-->[定理 53.2](../chapters/ch53-ideals-and-prime-ideal-factorization.md#thm-53-2)<!--/ref--> (1)の絶対ノルムの乗法性と同(2)の単項イデアルの絶対ノルム公式$\mathrm{N}(\beta\mathbb{Z}[i]) = \lvert\mathrm{N}_{K/\mathbb{Q}}(\beta)\rvert = \beta\overline{\beta} = \lvert\beta\rvert_{\mathbb{C}}^2 = \lvert\beta\rvert_\infty$より

$$
\lvert\beta\rvert_\infty = \mathrm{N}(\beta\mathbb{Z}[i]) = \prod_{\mathfrak{p}} \mathrm{N}(\mathfrak{p})^{\operatorname{ord}_{\mathfrak{p}}(\beta)} = \prod_{\mathfrak{p}} \lvert\beta\rvert_{\mathfrak{p}}^{-1}
$$

が成り立つ。両辺に$\prod_{\mathfrak{p}} \lvert\beta\rvert_{\mathfrak{p}}$を掛ければ$\lvert\beta\rvert_\infty \prod_{\mathfrak{p}} \lvert\beta\rvert_{\mathfrak{p}} = 1$（よって全$\alpha \in \mathbb{Q}(i)^\times$で積公式）を得る。$\alpha = 2 + i$では$\mathfrak{p}_5 = (2 + i)$のみ$\operatorname{ord}_{\mathfrak{p}_5}(2 + i) = 1$で他は$0$ゆえ、もし通常の絶対値$\lvert 2 + i\rvert_{\mathbb{C}} = \sqrt{5}$を使うと積は$\sqrt{5} \cdot \frac{1}{5} = \frac{1}{\sqrt{5}} \ne 1$となり積公式が崩れる。

次にイデール列$x^{(k)} \in \mathbb{A}_{\mathbb{Q}}^\times$（$x^{(k)}_{p_k} = p_k$、$v \ne p_k$で$x^{(k)}_v = 1$）を調べる。まず定義A.2(2)の埋め込み$x \mapsto (x, x^{-1}) \in \mathbb{A}_{\mathbb{Q}} \times \mathbb{A}_{\mathbb{Q}}$と第$1$射影の連続性により包含写像$\mathbb{A}_{\mathbb{Q}}^\times \hookrightarrow \mathbb{A}_{\mathbb{Q}}$は連続であるため、部分空間位相の開集合はすべてイデール位相でも開である。一方、$\mathbb{A}_{\mathbb{Q}}$における単位元$1 = (1)_v$の任意の基本開近傍は、すべての無限素点（ここでは$\infty$）を含む有限個の素点の集合$S$と各$v \in S$の$1 \in U_v \subseteq \mathbb{Q}_v$を用いて$W = \prod_{v \in S} U_v \times \prod_{p \notin S} \mathbb{Z}_p$と書ける。$S$が有限であるため、十分大きいすべての$k$で$p_k \notin S$となり、そのとき$v \in S$では$x^{(k)}_v = 1 \in U_v$、$p = p_k$では$p_k \in \mathbb{Z}_{p_k}$、それ以外の$p \notin S$では$1 \in \mathbb{Z}_p$となって$x^{(k)} \in W$に入る。ゆえに$\mathbb{A}_{\mathbb{Q}}$からの部分空間位相では$x^{(k)} \to 1$と収束する。しかしイデール位相の開集合$U_{\mathrm{id}} := \mathbb{R}^\times \times \prod_p \mathbb{Z}_p^\times$は$1$の開近傍であるにもかかわらず、すべての$k \ge 1$について$\lvert x^{(k)}_{p_k}\rvert_{p_k} = p_k^{-1} \ne 1$（すなわち$x^{(k)}_{p_k} \notin \mathbb{Z}_{p_k}^\times$）ゆえ$x^{(k)} \notin U_{\mathrm{id}}$である。したがってイデール位相の開集合$U_{\mathrm{id}}$は$\mathbb{A}_{\mathbb{Q}}$の部分空間位相では開でなく、イデール位相は部分空間位相より真に細かい（同様の議論は一般の数体$K$でも成り立つ）。

**(2)** <!--ref:algebraic-automorphic-forms#thm-64-1|第{n}章 定理 {n}.1-->[第64章 定理 64.1](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-1)<!--/ref--> (3)より$X_{K_0}$は属$\operatorname{Gen}(L_0)$内の大域等長同型類集合と一対一に対応する。いま$L_0 = \mathbb{Z}[i]$は単項イデアル整域であるため、$E = \mathbb{Q}(i)$内の任意の$\mathbb{Z}[i]$-格子$L$は$L = \alpha\mathbb{Z}[i]$（$\alpha \in E^\times$）と書ける。さらに$L \in \operatorname{Gen}(\mathbb{Z}[i])$ならば各素数$p$で$L_p = g_p L_{0, p}$（$g_p \in G_p$）ゆえ、局所的に$g_p^{-1}\alpha \in \mathbb{Z}_p[i]^\times$（$\mathbb{Z}_p[i] := \mathbb{Z}[i] \otimes_{\mathbb{Z}} \mathbb{Z}_p$の単元）となり、$g_p\overline{g_p} = 1$と合わせてノルム$\alpha\overline{\alpha} = (g_p^{-1}\alpha)\overline{(g_p^{-1}\alpha)} \in \mathbb{Z}_p^\times$が各素数$p$で単元になる。よって$\alpha\overline{\alpha} \in \mathbb{Q}^\times \cap \bigcap_p \mathbb{Z}_p^\times = \{\pm 1\}$となり、正定値性から$\alpha\overline{\alpha} = 1$、よって$\alpha \in G(\mathbb{Q})$で$L = \alpha L_0 \cong L_0$が従う。したがって$\#X_{K_0} = 1$であり、代表元$g_1 = 1$の安定化群は$\Gamma_1 = \operatorname{Aut}(\mathbb{Z}[i]) = \{u \in \mathbb{Z}[i]^\times : \overline{u}u = 1\} = \{\pm 1, \pm i\}$（位数$4$）である。<!--ref:algebraic-automorphic-forms#thm-64-2|第{n}章 定理 {n}.2-->[第64章 定理 64.2](../chapters/ch64-definite-unitary-and-algebraic-modular-forms.md#thm-64-2)<!--/ref-->より$M(K_0, \rho_m) \cong \mathbb{C}^{\Gamma_1}$であり、$i^m = 1 \iff 4 \mid m$（このとき$(-1)^m = 1$も成立）であるから、

$$
\dim_{\mathbb{C}} M(K_0, \rho_m) = \begin{cases}
1 & (4 \mid m), \\
0 & (4 \nmid m)
\end{cases}
$$

を得る。

最後に一般の$(G, K, \rho_\infty)$に対する内積の一致を示す。有限アデール群の分解$G_f = \bigsqcup_{i=1}^t G(F) g_i K$に対応して、アデール群全体は$G(\mathbb{A}_F) = \bigsqcup_{i=1}^t G(F)(G_\infty \times g_i K)$と互いに素な開集合に直和分解される。$\gamma \in G(F)$と$(g_\infty, g_i k) \in G_\infty \times g_i K$について$\gamma(g_\infty, g_i k) \in G_\infty \times g_i K$となるのは$\gamma g_i k \in g_i K$すなわち$\gamma \in \Gamma_i = G(F) \cap g_i K g_i^{-1}$のときに限られ、さらに$G(F) \hookrightarrow G_\infty$が単射ゆえ$\Gamma_i$の非恒等元$\gamma \in \Gamma_i \setminus \{1\}$は$\gamma_\infty \ne 1_\infty$となって$G_\infty \times g_i K$上に固定点をもたない。よって商空間は直和分解

$$
G(F)\backslash G(\mathbb{A}_F) \cong \bigsqcup_{i=1}^t \Gamma_i \backslash (G_\infty \times g_i K)
$$

をもち、離散群$G(F)$に数え上げ測度を入れて定めた$G(F)\backslash G(\mathbb{A}_F)$の商測度$dg$のもとで、不変測度$dg_f$による$g_i K$の体積が$\operatorname{vol}(g_i K) = \operatorname{vol}(K)$（$\int_{K_0} dg_f = 1$という正規化のもとで<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](../chapters/ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の$\operatorname{vol}(K)$と一致する）、$\operatorname{vol}(G_\infty) = 1$である。ここで$\rho_\infty$がユニタリ表現ゆえ任意の$g_\infty \in G_\infty$と$k \in K$に対し、

$$
\begin{aligned}
\bigl\langle F_1(g_\infty, g_i k),\ F_2(g_\infty, g_i k)\bigr\rangle_W
&= \bigl\langle \rho_\infty(g_\infty)^{-1} f_1(g_i k),\ \rho_\infty(g_\infty)^{-1} f_2(g_i k)\bigr\rangle_W \\
&= \bigl\langle f_1(g_i),\ f_2(g_i)\bigr\rangle_W
\end{aligned}
$$

となって被積分関数は各直和成分$G_\infty \times g_i K$上で定数になる。したがって各成分上の商測度による積分を、固定点をもたない有限群$\Gamma_i$による$\#\Gamma_i$対$1$の被覆で割って足し合わせれば

$$
\begin{aligned}
\int_{G(F)\backslash G(\mathbb{A}_F)} \bigl\langle F_1(g),\ F_2(g)\bigr\rangle_W\,dg
&= \sum_{i=1}^t \frac{1}{\#\Gamma_i}\int_{G_\infty \times g_i K} \bigl\langle f_1(g_i),\ f_2(g_i)\bigr\rangle_W\,dg_\infty\,dg_f \\
&= \operatorname{vol}(K) \sum_{i=1}^t \frac{1}{\#\Gamma_i}\bigl\langle f_1(g_i),\ f_2(g_i)\bigr\rangle_W \\
&= \langle f_1, f_2\rangle_K
\end{aligned}
$$

となり、<!--ref:mass-inner-product-theta#def-65-1|第{n}章 定義 {n}.1-->[第65章 定義 65.1](../chapters/ch65-mass-inner-product-and-genus-theta.md#def-65-1)<!--/ref-->の質量重み付き内積と完全に一致する。
:::
