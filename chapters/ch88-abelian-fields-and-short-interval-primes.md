# 第<!--chnum:abelian-dedekind-short-intervals-->88<!--/chnum-->章 有限アーベル拡大のデデキントゼータと短区間の素数——ルジャンドル予想の壁

<a id="sec-88-1"></a>
## §88.1 ガウス数体と2次体の素イデアル冪和とデデキントゼータ

::: prereq
### 一致の定理・$\zeta(s)$のオイラー積と有理型関数の位数 | <!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:identity-continuation#thm-8-5|定理 {n}.5-->[定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref-->・<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref-->・<!--ref:argument-products#prop-10-1|命題 {n}.1-->[命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref-->
一致の定理、$\operatorname{Re}(s) > 1$における$\zeta(s)$のオイラー積・非零性・対数微分、および有理型関数の位数$\operatorname{ord}_s$の性質。

### $\zeta(1 + it) \ne 0$（$t \ne 0$）と原始指標・誘導因子・整関数性 | <!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref-->・<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref-->・<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref-->・<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->
直線$\operatorname{Re}(s) = 1$（$s = 1 + it,\ t \ne 0$）での$\zeta(s)$の非零性、導手$f \mid q$・原始指標$\chi^*$の一意性、有限因子関係と$L'/L$の級数表示、および非主原始$L(s, \chi^*)$の整関数性。

### $2$次体と円分体の素数分解およびデデキントゼータ関数 | <!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->・<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref-->・<!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->・<!--ref:dedekind-hecke#thm-56-2|定理 {n}.2-->[定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->
$2$次体と円分体の素数分解法則、$\chi_\Delta$の原始性、および$\zeta_{\mathbb{Q}(\sqrt{D})}(s) = \zeta(s)L(s, \chi_\Delta)$。

### 非主指標の無零点領域とディリクレGRH・RH | <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:unconditional-consequences#prop-87-1|第{n}章 §{n}.1 命題 {n}.1-->[第87章 §87.1 命題 87.1](./ch87-consequences-for-primes.md#prop-87-1)<!--/ref-->
ディリクレGRH・RH、および非主指標の$\operatorname{Re}(s) \ge 1$での非零性と臨界線への零点閉じ込め。
:::

### ガウス数体$\mathbb{Q}(i)$と冒頭の$2$剰余類の再会

冒頭で数えた法$4$の$2$つの剰余類$4k + 1$と$4k + 3$は、ガウス数体$K = \mathbb{Q}(i)$（基本判別式$\Delta = -4$）の素イデアル分解とそのまま対応している。<!--ref:prime-splitting-quadratic#thm-54-2|第{n}章 定理 {n}.2-->[第54章 定理 54.2](./ch54-prime-splitting-and-quadratic-laws.md#thm-54-2)<!--/ref-->により、$p \equiv 1 \pmod 4$は$\mathbb{Z}[i]$で絶対ノルム$p$の$2$個の素イデアルに分解し、$p \equiv 3 \pmod 4$は不活性で絶対ノルム$p^2$の単一素イデアル$p\mathbb{Z}[i]$のまま残る（$p = 2$は分岐して$2\mathbb{Z}[i] = (1 + i)^2,\ \mathrm{N}((1 + i)) = 2$）。

この分解を素イデアル冪和の言葉で数え直してみよう。実数$x \ge 1$に対し、$\mathbb{Z}[i]$の非零素イデアル$\mathfrak{p}$と$k \ge 1$にわたる和

$$
\Psi_{\mathbb{Q}(i)}(x)
:= \sum_{\substack{\mathfrak{p},\, k \ge 1 \\ (\mathrm{N}\mathfrak{p})^k \le x}} \log \mathrm{N}\mathfrak{p}
$$

を考えると、有理素数$p$ごとに次のように寄与が集計される。

1. **分解素数$p \equiv 1 \pmod 4$**
   ノルム$p$の素イデアルが$2$本あるため、各$p^k \le x$（$k \ge 1$；すべて$p^k \equiv 1 \pmod 4$）ごとに重み$\log p$が$2$本分、計$2\log p$だけ加わる。
2. **不活性素数$p \equiv 3 \pmod 4$**
   単一素イデアル$\mathfrak{p} = p\mathbb{Z}[i]$は$\mathrm{N}\mathfrak{p} = p^2$をもつため、$(\mathrm{N}\mathfrak{p})^m = p^{2m} \le x$（$m \ge 1$）として$p$の偶数冪（すなわち$p^k \equiv 1 \pmod 4$となる冪）だけが現れ、$1$回あたりの重みは$\log \mathrm{N}\mathfrak{p} = \log(p^2) = 2\log p$である。たとえば$p = 3,\ m = 1$では$\mathrm{N}(3\mathbb{Z}[i]) = 9 \le 20$の重みは$\log 9 = 2\log 3$になる。
3. **分岐素数$p = 2$**
   単一素イデアル$(1 + i)$のノルムは$2$であるから、$2^k \le x$（$1 \le k \le \lfloor\frac{\log x}{\log 2}\rfloor$）から$\lfloor\frac{\log x}{\log 2}\rfloor\log 2$が加わる。

以上を合算すると、すべての$x \ge 1$に対して等式

$$
\begin{aligned}
\Psi_{\mathbb{Q}(i)}(x)
&= 2\psi(x; 4, 1) + \left\lfloor\frac{\log x}{\log 2}\right\rfloor\log 2 \\
&= \psi(x) + \psi(x, \chi_{-4})
\end{aligned}
$$

が成り立つ（第$2$等号は$2\psi(x; 4, 1) = \psi(x, \chi_0) + \psi(x, \chi_{-4})$と$\psi(x) - \psi(x, \chi_0) = \lfloor\frac{\log x}{\log 2}\rfloor\log 2$による）。各整数$n \ge 2$で$x = n$と$x = n - 1$の差をとれば（$n = 1$でも$\mathrm{N}\mathfrak{p} \ge 2,\ \Lambda(1) = 0$より両辺$0$）、$(\mathrm{N}\mathfrak{p})^k = n$を満たす非零素イデアル$\mathfrak{p}$と$k \ge 1$にわたる$\log\mathrm{N}\mathfrak{p}$の有限和は$\bigl(1 + \chi_{-4}(n)\bigr)\Lambda(n)$に一致する。$\sigma := \operatorname{Re}(s) > 1$では非負項の級数$\sum_{n=1}^\infty \frac{(1 + \chi_{-4}(n))\Lambda(n)}{n^\sigma} \le 2\sum_{n=1}^\infty \frac{\Lambda(n)}{n^\sigma} < \infty$が収束するため、$\mathfrak{p}$と$k \ge 1$にわたる二重級数は絶対収束し、$n = (\mathrm{N}\mathfrak{p})^k$ごとに束ねて<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)・<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (3)および<!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref--> (1)の積分解$\zeta_{\mathbb{Q}(i)}(s) = \zeta(s)L(s, \chi_{-4})$（$\operatorname{Re}(s) > 1$で両因子とも非零）の対数微分と合わせることで、$\operatorname{Re}(s) > 1$において

$$
\begin{aligned}
\sum_{\mathfrak{p}}\sum_{k=1}^\infty \frac{\log\mathrm{N}\mathfrak{p}}{(\mathrm{N}\mathfrak{p})^{ks}}
&= \sum_{n=1}^\infty \frac{\bigl(1 + \chi_{-4}(n)\bigr)\Lambda(n)}{n^s} \\
&= -\frac{\zeta'(s)}{\zeta(s)} - \frac{L'(s, \chi_{-4})}{L(s, \chi_{-4})} \\
&= -\frac{\zeta'_{\mathbb{Q}(i)}(s)}{\zeta_{\mathbb{Q}(i)}(s)}
\end{aligned}
$$

が得られる。一般の$2$次体$K = \mathbb{Q}(\sqrt{D})$（$D \in \mathbb{Z} \setminus \{0, 1\}$は無平方、基本判別式$\Delta$）でも同じ分解$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$が成り立つため、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->から$2$次体のデデキントゼータ関数のRHが従う。

---

<a id="sec-88-2"></a>
## §88.2 有限アーベル拡大のデデキントゼータRHと射程の境界

では、この$2$次体の結果をどこまで高次の代数体へ広げられるだろうか。次数$n = [K : \mathbb{Q}]$の代数体$K$に対し、体自己同型群$\operatorname{Aut}(K)$の元（$1$を保つ環自己同型）はすべて$\mathbb{Q}$を各点固定する。<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->で構成した$n$個の複素埋め込み$K \hookrightarrow \mathbb{C}$のうち$1$つの埋め込み$\iota_0\colon K \hookrightarrow \mathbb{C}$を固定し、各$\tau \in \operatorname{Aut}(K)$へ合成$\iota_0 \circ \tau$を対応させると、$\iota_0$の単射性から$n$個の埋め込みの集合への単射が得られるため$\#\operatorname{Aut}(K) \le n$が成り立つ。

等号$\#\operatorname{Aut}(K) = [K : \mathbb{Q}]$が成り立つとき、$K/\mathbb{Q}$を**有限ガロア拡大**（Galois extension）といい、$\operatorname{Gal}(K/\mathbb{Q}) := \operatorname{Aut}(K)$をガロア群と呼ぶ。さらに$\operatorname{Gal}(K/\mathbb{Q})$が可換群（アーベル群）であるとき、$K/\mathbb{Q}$を**有限アーベル拡大**（abelian extension）という。

たとえば<!--ref:cm-fields-inert-primes#sec-55-2|第{n}章 §{n}.2-->[第55章 §55.2](./ch55-cm-fields-and-inert-primes.md#sec-55-2)<!--/ref-->で扱った円分体$K_m := \mathbb{Q}(e(1/m))$では、各$a \in U_m = (\mathbb{Z}/m\mathbb{Z})^\times$に対して$e(1/m) \mapsto e(a/m)$が$[K_m : \mathbb{Q}] = \varphi(m)$個の相異なる自己同型を与え、$\operatorname{Gal}(K_m/\mathbb{Q}) \cong U_m$が可換群となるため有限アーベル拡大の代表例である。

一般の有限アーベル拡大$K/\mathbb{Q}$をディリクレ$L$関数の積へ結びつけるため、本書では証明せずに**アンドリュー・V・サザーランド**（Andrew V. Sutherland）の2017年MIT講義録[`[Sut17]`](../references/bibliography.md#bib-sut17)から次の$2$つの標準定理を適用する。第$1$はクロネッカー＝ウェーバーの定理（[`[Sut17]`](../references/bibliography.md#bib-sut17) Lecture 20, Theorem 20.1）であり、$\mathbb{Q}$上の任意の有限アーベル拡大$K/\mathbb{Q}$は、ある正整数$m \in \mathbb{N}$に対する円分体$K_m = \mathbb{Q}(e(1/m))$の部分体$K \subseteq K_m$として実現される。

第$2$は円分体の部分体のデデキントゼータ分解定理（[`[Sut17]`](../references/bibliography.md#bib-sut17) Lecture 19, Theorem 19.15）である。部分体$K \subseteq K_m$に対し、$\operatorname{Gal}(K_m/K) := \{\sigma \in \operatorname{Aut}(K_m) : \sigma|_K = \operatorname{id}_K\}$は$K$を各点固定する自己同型からなる部分群であり、同型$\operatorname{Gal}(K_m/\mathbb{Q}) \cong U_m$のもとで$\operatorname{Gal}(K_m/K)$上で自明となる法$m$のディリクレ指標の部分群を$X_K \le \widehat{U_m}$とおくと$\#X_K = [K : \mathbb{Q}]$となる。

[`[Sut17]`](../references/bibliography.md#bib-sut17)はディリクレ指標を導手となる最小の法で代表する規約を採っており、各$\chi \in X_K$（$\bmod\,m$）を<!--ref:dirichlet-characters#thm-44-2|第{n}章 定理 {n}.2-->[第44章 定理 44.2](./ch44-dirichlet-characters-and-l-functions.md#thm-44-2)<!--/ref--> (1)による導手$f_\chi \mid m$の原始代表$\chi^* \bmod f_\chi$へ対応させれば、$\operatorname{Re}(s) > 1$上で次の積表示が成り立つ。

$$
\zeta_K(s) = \prod_{\chi \in X_K} L(s, \chi^*)
$$

法$m$の群$\widehat{U_m}$で積を取り、最小の法をもつ原始代表へ戻す<!--mn:mn-88-1-->点と、$\operatorname{Re}(s) > 0$上で極による零点の相殺が起きない点を確かめた上で、$2$次体（[`[Sut17]`](../references/bibliography.md#bib-sut17)の上記$2$定理を使わず<!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref-->から従う）と有限アーベル拡大のデデキントゼータRHを定理として証明しよう。

::: margin mn-88-1 | 原始代表へ戻す操作と誘導因子 | 最小の法をもつ原始代表へ戻す
$X_K$の元の積は法$m$の群$\widehat{U_m}$の中で行われます。導手$f_{\chi_1}, f_{\chi_2} \mid m$の原始代表$\chi_1^*, \chi_2^*$の単なる各点積自体は再び原始指標になるとは限らず、法$m$での積$\chi_1\chi_2$の導手を求めて原始代表$(\chi_1\chi_2)^*$を取り直す操作に対応します。主指標$\chi_{0, m}$の原始代表は常に法$1$の自明指標$\chi_{0, 1} \equiv 1$（$L(s, \chi_{0, 1}) = \zeta(s)$）$1$個だけです。
:::

<a id="thm-88-1"></a>
> **定理 88.1（$2$次体および有限アーベル拡大のデデキントゼータRH）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで次が成り立つ。
>
> 1. **$2$次体のデデキントゼータRH**
>    無平方整数$D \in \mathbb{Z} \setminus \{0, 1\}$に対する$2$次体$K = \mathbb{Q}(\sqrt{D})$（基本判別式$\Delta$）のデデキントゼータ関数$\zeta_K(s)$は、$\mathbb{C} \setminus \{1\}$上正則・$s = 1$に単純極を持つ有理型関数であり、$\operatorname{Re}(s) > 0$における$\zeta_K(s)$の零点はすべて臨界線$\operatorname{Re}(s) = \frac{1}{2}$上に位置する。さらに$0 < \operatorname{Re}(s) < 1$の各点$s$で重複度等式
>
>    $$
>    \operatorname{ord}_s(\zeta_K)
>    = \operatorname{ord}_s(\zeta) + \operatorname{ord}_s\bigl(L(\cdot, \chi_\Delta)\bigr)
>    $$
>
>    が成り立つ。
> 2. **有限アーベル拡大への拡張**
>    [`[Sut17]`](../references/bibliography.md#bib-sut17) Lecture 20, Theorem 20.1 および Lecture 19, Theorem 19.15 のもとで、$\mathbb{Q}$上の任意の有限アーベル拡大$K/\mathbb{Q}$（$K \subseteq K_m$、対応部分群$X_K \le \widehat{U_m}$）のデデキントゼータ関数$\zeta_K(s)$は、$\mathbb{C} \setminus \{1\}$上正則・$s = 1$に単純極を持つ関数へ一意的に解析接続され、$\operatorname{Re}(s) > 0$における$\zeta_K(s)$の零点はすべて$\operatorname{Re}(s) = \frac{1}{2}$上に位置する。さらに$0 < \operatorname{Re}(s) < 1$の各点$s$で$\operatorname{ord}_s(\zeta_K) = \sum_{\chi \in X_K}\operatorname{ord}_s\bigl(L(\cdot, \chi^*)\bigr)$が成り立つ。

**証明.** **(1)** <!--ref:dedekind-hecke#thm-56-2|第{n}章 定理 {n}.2-->[第56章 定理 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-2)<!--/ref--> (2)より、$\mathbb{C} \setminus \{1\}$上で$\zeta_K(s) = \zeta(s)L(s, \chi_\Delta)$が成り立ち、$s = 1$は留数$L(1, \chi_\Delta) > 0$の単純極である。ここで$L(s, \chi_\Delta)$は$\mathbb{C}$上の整関数であり、$\zeta(s)$も$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$上で正則であるから、$\Omega_+$のどの点にも極が存在しない。

したがって<!--ref:argument-products#lem-10-1|第{n}章 補題 {n}.1-->[第10章 補題 10.1](./ch10-argument-principle-and-rouche.md#lem-10-1)<!--/ref--> (1)の局所因数分解により、すべての$s \in \Omega_+$で$\operatorname{ord}_s(\zeta_K) = \operatorname{ord}_s(\zeta) + \operatorname{ord}_s\bigl(L(\cdot, \chi_\Delta)\bigr)$が**非負整数同士の和として（極との相殺なしに）**成り立つ。よって$s \in \Omega_+$で$\zeta_K(s) = 0$となるのは$\zeta(s) = 0$または$L(s, \chi_\Delta) = 0$のときに限られる。$\zeta(s)$はオイラー積（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)）と<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (1)より$\operatorname{Re}(s) \ge 1\ (s \ne 1)$に零点を持たず、$L(s, \chi_\Delta)$も<!--ref:unconditional-consequences#prop-87-1|第{n}章 §{n}.1 命題 {n}.1-->[第87章 §87.1 命題 87.1](./ch87-consequences-for-primes.md#prop-87-1)<!--/ref--> (2)より$\operatorname{Re}(s) \ge 1$に零点を持たない。そして$0 < \operatorname{Re}(s) < 1$の零点は<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->よりすべて$\operatorname{Re}(s) = \frac{1}{2}$上にある。

**(2)** [`[Sut17]`](../references/bibliography.md#bib-sut17)の$2$定理を適用し、$K \subseteq K_m$に対応する$X_K \le \widehat{U_m}$をとる。$X_K$の単位元$\chi_{0, m}$の原始代表は法$1$の$\chi_{0, 1}$（$L(s, \chi_{0, 1}) = \zeta(s)$）ただ$1$個であり、残るすべての$\chi \in X_K \setminus \{\chi_{0, m}\}$の原始代表$\chi^* \bmod f_\chi$は導手$f_\chi > 1$の非主指標である。<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1)により各$L(s, \chi^*)$（$\chi \in X_K \setminus \{\chi_{0, m}\}$）は$\mathbb{C}$上の整関数であるから、積

$$
P_K(s) := \zeta(s)\prod_{\substack{\chi \in X_K \\ \chi \ne \chi_{0, m}}} L(s, \chi^*)
$$

は$\mathbb{C} \setminus \{1\}$上で正則であり、$\operatorname{Re}(s) > 1$で$\zeta_K(s)$に一致する。したがって右辺$P_K(s)$によって$\zeta_K(s)$の$\mathbb{C} \setminus \{1\}$全体への正則な解析接続が定義され、その一意性が一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:argument-products#prop-10-1|第{n}章 命題 {n}.1-->[第10章 命題 10.1](./ch10-argument-principle-and-rouche.md#prop-10-1)<!--/ref--> (2)）から従う。

$s = 1$では<!--ref:unconditional-consequences#prop-87-1|第{n}章 §{n}.1 命題 {n}.1-->[第87章 §87.1 命題 87.1](./ch87-consequences-for-primes.md#prop-87-1)<!--/ref--> (2)よりすべての$\chi \in X_K \setminus \{\chi_{0, m}\}$で$L(1, \chi^*) \ne 0$であるため、$\operatorname{Res}_{s=1}\zeta_K(s) = \prod_{\chi \in X_K \setminus \{\chi_{0, m}\}} L(1, \chi^*) \ne 0$となり$s = 1$は単純極である。

また$\Omega_+ = \{\operatorname{Re}(s) > 0\} \setminus \{1\}$上ではすべての因子が極を持たず正則であるため、局所因数分解の位数加法性から$\operatorname{ord}_s(\zeta_K) = \sum_{\chi \in X_K}\operatorname{ord}_s\bigl(L(\cdot, \chi^*)\bigr)$（各項$\ge 0$）が成り立つ。$\chi = \chi_{0, m}$の因子$\zeta(s)$はオイラー積（<!--ref:identity-continuation#thm-8-5|第{n}章 定理 {n}.5-->[第8章 定理 8.5](./ch08-identity-theorem-and-zeta-extension.md#thm-8-5)<!--/ref--> (2)）と<!--ref:pnt#thm-30-1|第{n}章 定理 {n}.1-->[第30章 定理 30.1](./ch30-pnt-and-classical-wall.md#thm-30-1)<!--/ref--> (1)より、各$\chi \in X_K \setminus \{\chi_{0, m}\}$の因子$L(s, \chi^*)$は<!--ref:unconditional-consequences#prop-87-1|第{n}章 §{n}.1 命題 {n}.1-->[第87章 §87.1 命題 87.1](./ch87-consequences-for-primes.md#prop-87-1)<!--/ref--> (2)より$\operatorname{Re}(s) \ge 1\ (s \ne 1)$に零点を持たず、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->により$\operatorname{Re}(s) > 0$の零点はすべて$\operatorname{Re}(s) = \frac{1}{2}$上にある。$\blacksquare$

### 円分体$K_8$の具体例と射程の正確な境界

$m = 8$の円分体$K_8 = \mathbb{Q}(e(1/8))$（拡大次数$\varphi(8) = 4$）でこの分解を確かめよう。$\widehat{U_8}$の$4$個の指標を導手と原始代表へ戻すと（<!--ref:dedekind-hecke#lem-56-2|第{n}章 補題 {n}.2-->[第56章 補題 56.2](./ch56-dedekind-zeta-and-hecke-l-functions.md#lem-56-2)<!--/ref-->）、導手$1$の$\chi_{0, 1}$、導手$4$の$\chi_{-4}$、および導手$8$の$\chi_8, \chi_{-8}$となり、

$$
\zeta_{K_8}(s) = \zeta(s)L(s, \chi_{-4})L(s, \chi_8)L(s, \chi_{-8})
$$

が得られる。ここで原始代表へ戻さずに法$8$の指標のまま$\prod_{\chi \bmod 8} L(s, \chi)$を作るとどうなるだろうか。<!--ref:dirichlet-l-continuation#prop-45-1|第{n}章 命題 {n}.1-->[第45章 命題 45.1](./ch45-dirichlet-l-and-prime-sums.md#prop-45-1)<!--/ref--> (2)より主指標$\chi_{0, 8}$に因子$(1 - 2^{-s})$が掛かるため（$\chi_{-4}$は$2 \mid 4$ゆえ差が出ない）、法$8$へ統一した積は$(1 - 2^{-s})\zeta_{K_8}(s)$となり、<!--ref:cm-fields-inert-primes#thm-55-1|第{n}章 定理 {n}.1-->[第55章 定理 55.1](./ch55-cm-fields-and-inert-primes.md#thm-55-1)<!--/ref--> (2)の$2\mathcal{O}_{K_8} = \mathfrak{p}_2^4$（$\mathrm{N}(\mathfrak{p}_2) = 2$）から生じる素イデアル因子$(1 - 2^{-s})^{-1}$を消して虚軸上で零点の重複度を増やしてしまう（新たな零点も含む。直接の検算は<!--ex:abelian-dedekind-short-intervals#exr-88-1|問題 {n}.1-->[問題 88.1](../exercises/ex88.md#exr-88-1)<!--/ex-->）。

最後に<!--ref:abelian-dedekind-short-intervals#thm-88-1|定理 {n}.1-->[定理 88.1](#thm-88-1)<!--/ref-->の射程を正確に区切っておこう。$K_8$（$4$次）や一般の円分体$K_m$（$\varphi(m)$次）がいずれも有限アーベル拡大であるように、「高次拡大$=$非アーベル拡大」とするのは誤りである。

一方で、<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->で例に挙げた$3$次体$\mathbb{Q}(\sqrt[3]{2})$は非ガロア拡大であり、その分解体$\mathbb{Q}(\sqrt[3]{2}, e(1/3))$（ガロア群が$3$次対称群$S_3$に同型となる$6$次非アーベル拡大）とアルティン$L$関数については<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->で扱う。<!--ref:abelian-dedekind-short-intervals#thm-88-1|定理 {n}.1-->[定理 88.1](#thm-88-1)<!--/ref-->の射程は$\mathbb{Q}$上の有限アーベル拡大に限られるため、一般の非ガロア拡大や非アーベル拡大のデデキントゼータ関数、あるいは高次の保型$L$関数に対するGRHまでは、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->と同定理の分解だけからは証明されない。また、2026年12月12日に公表された別系統の全数体への拡張[`[OAI26]`](../references/bibliography.md#bib-oai26)（`openai/math` family 384）については、一律に未解決と括らずに<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->でその対象範囲と検証段階を検討する。

---

<a id="sec-88-3"></a>
## §88.3 短区間の素数とルジャンドル予想の壁

::: prereq
### チェビシェフ関数と$\psi(x) - \vartheta(x)$および零点個数公式 | <!--ref:prime-map#def-3-1|第{n}章 定義 {n}.1-->[第3章 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->・<!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#def-17-1|定義 {n}.1-->[定義 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-1)<!--/ref-->・<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
素数計数関数$\vartheta(x), \psi(x)$の定義、$0 \le \psi(x) - \vartheta(x) \le \sqrt{x}\log x$、非自明零点の共役対称性と中点規約の零点計数関数$N(T)$、および$N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi e} + O(\log T)$。

### リーマン予想と平方根誤差の同値性・帰着定理 | <!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->
RHと$\psi(x) = x + O\bigl(\sqrt{x}(\log x)^2\bigr)$の同値性、および$\zeta(s)$のRH。

### 固定法における素数階段の平方根誤差評価 | <!--ref:unconditional-consequences#thm-87-2|第{n}章 §{n}.4 定理 {n}.2-->[第87章 §87.4 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->
$q = 1$を含む固定法での$\psi(x), \vartheta(x)$の平方根誤差評価。
:::

### 大域評価の差から従う短区間

大域的な誤差評価$\psi(x) = x + O\bigl(\sqrt{x}(\log x)^2\bigr)$が全$x \ge 2$で成り立つなら、少し離れた$2$点$x$と$x + h$の差をとるだけで、区間$(x, x + h]$に必ず素数や素数冪が現れるはずである。ただし$\psi(x + h) - \psi(x) > 0$だけでは高次素数冪$p^k$（$k \ge 2$）の跳びである可能性が残るため、<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)を用いて高次素数冪を除いた$\vartheta$へ移す必要がある。

<a id="prop-88-1"></a>
> **命題 88.1（大域平方根誤差の差による短区間の素数存在）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで、ある絶対定数$C_0 > 0$が存在して、すべての実数$x \ge 4$および$C_0\sqrt{x}(\log x)^2 \le h \le x$に対して
>
> $$
> \vartheta(x + h) - \vartheta(x) > 0
> $$
>
> が成り立ち、とくに開区間$(x, x + h)$に少なくとも$1$個の素数$p$が存在する。

**証明.** <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->と<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->（または<!--ref:unconditional-consequences#thm-87-2|第{n}章 §{n}.4 定理 {n}.2-->[第87章 §87.4 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->の$q = 1$）および<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (2)より、絶対定数$B \ge 1$が存在してすべての実数$y \ge 2$で$\lvert\vartheta(y) - y\rvert \le B\sqrt{y}(\log y)^2$が成り立つ。

$x \ge 4$かつ$0 < h \le x$のとき、$x + h \le 2x$より$\sqrt{x + h} \le \sqrt{2}\sqrt{x}$かつ$\log(x + h) \le \log(2x) \le 2\log x$（$\log x \ge \log 4 > \log 2$より）である。したがって

$$
\begin{aligned}
\vartheta(x + h) - \vartheta(x)
&\ge h - B\sqrt{x + h}\bigl(\log(x + h)\bigr)^2 - B\sqrt{x}(\log x)^2 \\
&\ge h - B(4\sqrt{2} + 1)\sqrt{x}(\log x)^2
\end{aligned}
$$

が成り立つ。さらに右端の点$x + h$自身が素数であったとしてもその寄与は高々$\log(x + h) \le 2\log x$である。$x \ge 4$では$\sqrt{x}\log x \ge 2\log 4 = \log 16 > 1$の両辺に$\log x > 0$を掛けて$\sqrt{x}(\log x)^2 > \log x$となるから、$C_0 := B(4\sqrt{2} + 1) + 2$と選べば$h \ge C_0\sqrt{x}(\log x)^2$のもとで

$$
\begin{aligned}
\sum_{x < p < x + h} \log p
&\ge \vartheta(x + h) - \vartheta(x) - \log(x + h) \\
&\ge 2\sqrt{x}(\log x)^2 - 2\log x > 0
\end{aligned}
$$

が従い、開区間$(x, x + h)$に少なくとも$1$つの素数$p$が存在する。$\blacksquare$

### ドゥデク・グレニエ・モルテニの定理と片側区間への移行

<!--ref:abelian-dedekind-short-intervals#prop-88-1|命題 {n}.1-->[命題 88.1](#prop-88-1)<!--/ref-->では$2$点$x + h$と$x$の大域誤差評価をそのまま差し引いたため、区間外からの寄与の相殺が使えず幅$h$に$(\log x)^2$が残った。これに対し、短区間に局在させた滑らかな重みを明示公式へ入れる手法では、高い零点の寄与を速く減衰させて対数因子を$1$つ節約することができる。

**エイドリアン・W・ドゥデク**（Adrian W. Dudek）、**ロイック・グレニエ**（Loïc Grenié）、**ジュゼッペ・モルテニ**（Giuseppe Molteni）の2015年の論文[`[DGM15]`](../references/bibliography.md#bib-dgm15)（arXiv:1503.05403v2）Theorem 1.1 は、RHの仮定のもとですべての実数$u \ge 2$に対し、開区間$\lvert p - u\rvert < \bigl(\frac{1}{2} + \frac{2}{\log u}\bigr)\sqrt{u}\log u$に素数$p$が存在することを明示定数付きで与えている。本書では[`[DGM15]`](../references/bibliography.md#bib-dgm15) Theorem 1.1 の証明は行わず、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->で得られた$\zeta(s)$のRHと組み合わせて同定理の結論を適用する。

一方、中心付きの開区間$\lvert p - u\rvert < R(u)$から片側開区間$(x, x + h)$へ移す段階は、中心$u$を区間の中点$u = x + \frac{h}{2}$へ置き換えることで本書内で直接証明する。その際、区間の中点からの距離である半幅<!--mn:mn-88-2-->が全幅$h$の半分$\frac{h}{2}$になる点に注意すれば、任意の固定した定数$C > 1$と十分大きいすべての実数$x$に対する開区間$(x, x + C\sqrt{x}\log x)$内の素数存在が従う。

::: margin mn-88-2 | 開区間の半幅と全幅の対応 | 区間の中点からの距離である半幅
不等式$\lvert p - u\rvert < R(u)$は中心$u$・半幅$R(u)$（全幅$2R(u)$）の開区間を表します。片側区間$(x, x + h)$（$h = C\sqrt{x}\log x$）の中点$u = x + \frac{h}{2} > x \ge 2$からの半幅は$\frac{h}{2} = \frac{C}{2}\sqrt{x}\log x$です。一方、$R(u) \sim \frac{1}{2}\sqrt{x}\log x$であるうえ、$u > x \ge 2$では常に$R(u) > \frac{1}{2}\sqrt{u}\log u > \frac{1}{2}\sqrt{x}\log x$となるため$C = 1$でも$R(u) \le \frac{h}{2}$は成り立たず、中点からの保証区間を$(x, x + h)$に含めるには$\frac{C}{2} > \frac{1}{2}$すなわち$C > 1$をとる必要があります。
:::

<a id="thm-88-2"></a>
> **定理 88.2（全点での短区間素数評価と片側区間への移行）**
> <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->のもとで次が成り立つ。
>
> 1. **全実数$u \ge 2$における中心付き短区間評価**
>    [`[DGM15]`](../references/bibliography.md#bib-dgm15) Theorem 1.1 により、すべての実数$u \ge 2$に対して
>
>    $$
>    \lvert p - u\rvert
>    < R(u)
>    := \left(\frac{1}{2} + \frac{2}{\log u}\right)\sqrt{u}\log u \tag{88.1}
>    $$
>
>    を満たす素数$p \in \mathcal{P}$が存在する。
> 2. **片側短区間$(x, x + C\sqrt{x}\log x)$への適用**
>    任意の固定した定数$C > 1$に対して閾値$x_0(C) \ge 2$が存在し、すべての実数$x \ge x_0(C)$に対して開区間$\bigl(x,\, x + C\sqrt{x}\log x\bigr)$は少なくとも$1$個の素数$p$を含む。

**証明.** **(1)** <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->が確立した$\zeta(s)$のRHのもとで、[`[DGM15]`](../references/bibliography.md#bib-dgm15) Theorem 1.1 をそのまま適用して得られる。

**(2)** $C > 1$を固定し、$x \ge 2$に対して$h := C\sqrt{x}\log x$および中点$u := x + \frac{h}{2} > x \ge 2$とおく。開区間$(x, x + h)$は中心$u$・半幅$\frac{h}{2} = \frac{C}{2}\sqrt{x}\log x$の開区間$\bigl(u - \frac{h}{2},\, u + \frac{h}{2}\bigr)$である。

$x \to \infty$のとき$\frac{h}{2x} = \frac{C\log x}{2\sqrt{x}} \to 0$であるから、

$$
\begin{aligned}
\frac{\sqrt{u}}{\sqrt{x}}
&= \sqrt{1 + \frac{h}{2x}} \xrightarrow{x \to \infty} 1, \\
\frac{\log u}{\log x}
&= 1 + \frac{\log\bigl(1 + \frac{h}{2x}\bigr)}{\log x} \xrightarrow{x \to \infty} 1, \\
\frac{1}{2} + \frac{2}{\log u}
&\xrightarrow{x \to \infty} \frac{1}{2}
\end{aligned}
$$

が成り立つ。したがって比を調べると

$$
\lim_{x \to \infty} \frac{R(u)}{\sqrt{x}\log x}
= \lim_{x \to \infty}\left(\frac{1}{2} + \frac{2}{\log u}\right)\frac{\sqrt{u}}{\sqrt{x}}\cdot\frac{\log u}{\log x}
= \frac{1}{2}
$$

となる。仮定$C > 1$より$\frac{1}{2} < \frac{C}{2}$であるから、ある閾値$x_0(C) \ge 2$が存在して、すべての$x \ge x_0(C)$で$R(u) \le \frac{C}{2}\sqrt{x}\log x = \frac{h}{2}$が成り立つ。よって(1)で保証される素数$p$は$\lvert p - u\rvert < R(u) \le \frac{h}{2}$、すなわち$x < p < x + h$を満たす。$\blacksquare$

ここで係数$C > 1$の条件を取り違えて$0 < C \le 1$とすると、$u = x + \frac{h}{2} > x \ge 2$で常に$R(u) > \frac{1}{2}\sqrt{x}\log x \ge \frac{C}{2}\sqrt{x}\log x = \frac{h}{2}$となるため、<!--ref:abelian-dedekind-short-intervals#thm-88-2|定理 {n}.2-->[定理 88.2](#thm-88-2)<!--/ref--> (1)の中点区間だけでは$(x, x + h)$への包含が成り立たなくなる（明示的な$x_0(2)$の計算とともに<!--ex:abelian-dedekind-short-intervals#exr-88-2|問題 {n}.2-->[問題 88.2](../exercises/ex88.md#exr-88-2)<!--/ex-->で確かめる）。

### ルジャンドル予想の壁と本章の到達範囲

任意の正整数$n \in \mathbb{N}$に対して連続平方数の間の開区間$\bigl(n^2,\, (n + 1)^2\bigr)$に必ず素数$p$が存在するかという問いが、**ルジャンドル予想**（Legendre's conjecture）である。この区間に<!--ref:abelian-dedekind-short-intervals#thm-88-2|定理 {n}.2-->[定理 88.2](#thm-88-2)<!--/ref--> (1)の式(88.1)を当てはめてみよう。

区間$(n^2, n^2 + 2n + 1)$の中点は$u_n := n^2 + n + \frac{1}{2}$、半幅は$w_n := n + \frac{1}{2}$（全幅$2n + 1$）である。たとえば$n = 10$（区間$(100, 121)$には実際に$101, 103, 107, 109, 113$の$5$個の素数がある）では半幅$w_{10} = 10.5$に対して$R(110.5) > 40$と区間の外にはみ出す。一般の$n \to \infty$でも$\sqrt{u_n} = w_n\sqrt{1 + \frac{1}{4w_n^2}} = w_n\bigl(1 + O(n^{-2})\bigr)$および$\log u_n = 2\log n + O(n^{-1})$であるから、保証半径$R(u_n)$と半幅$w_n$の比は

$$
\frac{R(u_n)}{w_n}
= \left(\frac{1}{2} + \frac{2}{\log u_n}\right)\frac{\sqrt{u_n}}{w_n}\log u_n
= \log n + 2 + O(n^{-1})
$$

となり、ちょうど$\log n$倍の隙間が残る（係数$\frac{1}{2}$と$\log(n^2) = 2\log n$の$2$が打ち消し合って$1 \cdot \log n$になる）。

この対数因子$\log n$が項別評価のどの箇所で生じるのかを、明示公式の低い零点の寄与から確認しておこう。$x = n^2$（よって$\sqrt{x} = n$）、幅$h \asymp n$とおき、各非自明零点$\rho = \frac{1}{2} + i\gamma$に対応する差分項$-\frac{(x + h)^\rho - x^\rho}{\rho}$を考える。高さ$0 < \lvert\gamma\rvert \le n$の低い零点に限ってみても、区間$[x, x + h]$上で$\lvert t^{\rho - 1}\rvert = t^{-1/2} \le \frac{1}{\sqrt{x}}$が成り立つから、

$$
\begin{aligned}
\left\lvert\frac{(x + h)^\rho - x^\rho}{\rho}\right\rvert
&= \left\lvert\int_x^{x + h} t^{\rho - 1}\,dt\right\rvert \\
&\le \frac{h}{\sqrt{x}}
\end{aligned}
$$

という上界が得られる（$x = n^2,\ h \asymp n$では$\frac{h}{\sqrt{x}} = \frac{h}{n} \asymp 1$）。一方、$0 < \lvert\gamma\rvert \le n$を満たす$\zeta(s)$の非自明零点の重複度込み総数を$M(n)$とおく。<!--ref:zeros#def-17-1|第{n}章 定義 {n}.1-->[第17章 定義 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-1)<!--/ref--> (2)の$N(T)$は境界高さ$\gamma = T$上の零点を重み$\frac{1}{2}$で数える中点規約を採るため$M(n) = 2N(n)$とは等置できないが、<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (1)・(3)の共役対称性と中点規約からすべての整数$n \ge 1$で$2N(n) \le M(n) \le 2N(n + 1)$が成り立ち、<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref--> (2)により$n \to \infty$で

$$
M(n) \sim \frac{n}{\pi}\log n
$$

が従う。

したがって、$\operatorname{Re}(\rho) = \frac{1}{2}$のもとで個々の項の上界$\frac{h}{\sqrt{x}}$を$0 < \lvert\gamma\rvert \le n$の零点にわたって単純に足し合わせるだけでも、得られる上界$M(n)\frac{h}{\sqrt{x}} = \frac{M(n)}{n}h$は$n \to \infty$で$\sim \frac{\log n}{\pi}h$となり、区間幅$h$（ルジャンドル区間では$h = 2n + 1 \asymp n$）に比べて約$\frac{\log n}{\pi}$倍になってしまう。なお、これは項別絶対値を用いる方法の上界が$\asymp h\log n$（$h \asymp n$では$\asymp n\log n$）へ膨らむ仕組みの例示であり、全零点の和や実際の誤差の下界を証明するものではない。

こうして本章では、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->を出発点として、固定法における算術級数の平方根誤差（<!--ref:unconditional-consequences#thm-87-2|第{n}章 §{n}.4 定理 {n}.2-->[第87章 §87.4 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->）、$2$次体と[`[Sut17]`](../references/bibliography.md#bib-sut17)を併用した有限アーベル拡大のデデキントゼータ関数のRH（<!--ref:abelian-dedekind-short-intervals#thm-88-1|§{n}.2 定理 {n}.1-->[§88.2 定理 88.1](#thm-88-1)<!--/ref-->）、および[`[DGM15]`](../references/bibliography.md#bib-dgm15)を併用した固定$C > 1$・十分大きい$x$の短区間$(x, x + C\sqrt{x}\log x)$における素数存在（<!--ref:abelian-dedekind-short-intervals#thm-88-2|定理 {n}.2-->[定理 88.2](#thm-88-2)<!--/ref-->）を確立した。一方で、有限点における剰余類間の順位や符号、法$q$に対して小さい$x = O\bigl((\log q)^2\bigr)$の領域（<!--ch:least-nonresidue-primality-->[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->）、および幅$2n + 1$のルジャンドル区間は、これらの漸近評価の範囲には収まらない問いとして残る。

---

<a id="sec-88-4"></a>
## §88.4 演習問題

---

<a id="col-88-01"></a>
::: info 章末余白コラム：クラメールの確率模型と短区間素数の壁
スウェーデンの数学者**ハラルド・クラメール**（Harald Cramér）は1936年の論文[`[Cra36]`](../references/bibliography.md#bib-cra36)において、素数分布の揺らぎと連続素数の間隔を考察するための発見的な確率模型を用いた。この模型では、各整数$n \ge 3$に対して「$n$が選ばれる」か否かを、互いに独立で確率$\frac{1}{\log n}$のベルヌーイ試行として扱う。

定数$A > 0$を固定し、十分大きい実数$x$に対して幅$h = A(\log x)^2$をとるとき、この独立試行のもとで区間$(x, x + h]$から$1$つも数が選ばれない確率$P_0(x, h) := \prod_{x < n \le x + h}\bigl(1 - \frac{1}{\log n}\bigr)$の対数を見積もってみよう。各$x < n \le x + h$では$\log n = \log x + O\bigl(\frac{h}{x}\bigr)$ゆえ$\frac{1}{\log n} = \frac{1}{\log x} + O\bigl(\frac{h}{x(\log x)^2}\bigr)$であり、$\log\bigl(1 - \frac{1}{\log n}\bigr) = -\frac{1}{\log n} + O\bigl(\frac{1}{(\log n)^2}\bigr)$と展開できる。区間$(x, x + h]$に含まれる整数の個数が$h + O(1)$個であることから、和をとれば

$$
\begin{aligned}
\log P_0(x, h)
&= -\frac{h}{\log x} + O\!\left(\frac{h}{(\log x)^2} + \frac{1}{\log x}\right) \\
&= -A\log x + O_A(1)
\end{aligned}
$$

が得られる。指数部に$O_A(1)$が残るため$P_0(x, h)$と$x^{-A}$の漸近同値（$\sim$）が従うわけではないものの、$P_0(x, h) \asymp_A x^{-A}$と同程度の冪で減衰する。そこで大きな実数$X$に対し、区間$[X, 2X]$内の整数の始点$x$が$1$個でも空区間$\bigl(x,\, x + A(\log x)^2\bigr]$をもつ確率を模型上で見積もると、始点ごとの確率の和で抑えても$O_A(X \cdot X^{-A}) = O_A(X^{1 - A})$となり、$A > 1$ならば$X \to \infty$で$0$に近づく。もちろんこの計算から実際の素数について何かを結論することはできないが、最大素数間隔が$O\bigl((\log p_n)^2\bigr)$程度に収まるのではないかという直観（およびルジャンドル予想の区間幅$2n + 1$が$(\log(n^2))^2$よりはるかに広いという見立て）の背景になっている。

しかし独立試行による確率模型は、決定論的な素数の振る舞いとは大きく異なる。たとえば独立試行では隣り合う整数$n$と$n + 1$が同時に選ばれる事象や、偶数・$3$の倍数など小さな素数の倍数が選ばれる事象にも正の確率が割り当てられるが、実際の素数は小さな素数による整除制約を厳格に受ける。

さらに数学の証明という観点からは、確率模型が示唆する見通しと、定理として証明された保証を厳密に区別しなければならない。<!--ref:verification-stages#sec-86-4|第{n}章 §{n}.4-->[第86章 §86.4](./ch86-verification-stages.md#sec-86-4)<!--/ref-->で整理した検証段階のもとでのRH（<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->）と[`[DGM15]`](../references/bibliography.md#bib-dgm15)から証明される<!--ref:abelian-dedekind-short-intervals#thm-88-2|定理 {n}.2-->[定理 88.2](#thm-88-2)<!--/ref-->の短区間幅$\asymp \sqrt{x}\log x$と比べると、幅の比はルジャンドル予想の区間幅$2n + 1$（$x = n^2$）に対して$\log n$倍程度、クラメール模型の尺度$(\log x)^2$に対して$\frac{\sqrt{x}}{\log x}$倍程度である。このように、本章で確立した定理からはルジャンドル予想や$O\bigl((\log p_n)^2\bigr)$の素数間隔評価は従わない。対照的に、次章（<!--ch:least-nonresidue-primality-->[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->）で扱う最小平方非剰余や素数判定の小さな証人の問題では、動く導手に一様な平滑化明示公式へ切り替えることで、ディリクレGRHから実際に対数の$2$乗尺度の上界を定理として導くことができる。
:::
