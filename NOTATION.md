# 数学記号と表記の統一規則（NOTATION.md）

すべての章・演習・付録・図解で以下の記号・用語・規約を統一する。記号の衝突（例：零点虚部とオイラー定数、チェビシェフ関数とディガンマ関数、複素実部と約数和など）を防ぐため、本書全体で厳格に区別する。新規記号を導入する場合は、必ず先に本ファイルへ登録すること。

---

## 1. 基本集合と整数論の基本記号

| 記号 | 意味 | 備考 |
| :--- | :--- | :--- |
| $\mathbb{N}$ | 正の整数全体の集合 $\{1, 2, 3, \dots\}$ | $0$を含める場合は $\mathbb{Z}_{\ge 0}$ と明記する |
| $\mathbb{Z}_{\ge 0}$ | 非負整数全体の集合 $\{0, 1, 2, \dots\}$ | |
| $\mathbb{Z}_{\le 0}$ | 非正整数全体の集合 $\{0, -1, -2, \dots\}$ | $\Gamma(s)$の極集合・$1/\Gamma(s)$の零点集合で使用 |
| $\mathbb{Z}$ | 整数全体の集合 | |
| $\mathbb{Q}$ | 有理数全体の集合 | |
| $\mathbb{R}$ | 実数全体の集合 | |
| $\mathbb{C}$ | 複素数全体の集合 | |
| $\mathbb{F}_q$ | 位数$q$の有限体 | 有限体・関数体の議論で使用 |
| $\mathcal{P}$ | 素数全体の集合 $\{2, 3, 5, 7, \dots\}$ | 和や積では $\sum_p$, $\prod_p$ を併用 |
| $p$ | 素数 | **本書全体を通じて$p$は常に素数を表す**（指標や指数には使わない） |
| $q$ | 正の整数（法）または素数冪 | ディリクレ指標では法、有限体では位数を表す。文脈ごとに明示する |
| $\gcd(a,b)$ | $a$と$b$の最大公約数 | 開区間 $(a,b)$ との混同を避けるため、必ず $\gcd(a,b)$ と書く |
| $(a,b)$ | 実数の開区間 $\{x\in\mathbb{R} : a < x < b\}$ | 最大公約数の意味では使わない |
| $\#A$ | 有限集合$A$の元の個数 | 絶対値記号 $\lvert A\rvert$ との混同を避ける |
| $\lfloor x \rfloor$ | 床関数（$x$以下の最大の整数） | |
| $\{x\}$ | $x$の小数部分 $x - \lfloor x \rfloor$ | 集合 $\{x\}$ と文脈で明確に区別する |
| $\operatorname{lcm}(a,b)$ | $a$と$b$の最小公倍数 | |
| $\nu_p(n)$ | $n \in \mathbb{N}$の素因数分解における素数$p$の指数（$p$-進付値） | $n = \prod_p p^{\nu_p(n)}$ |
| $\binom{n}{k}$ | 二項係数 $\frac{n!}{k!(n-k)!}$ | |

---

## 2. 複素変数と解析記号

| 記号 | 意味・規約 | 備考 |
| :--- | :--- | :--- |
| $s = \sigma + it$ | 複素解析・ゼータ関数における標準複素変数（$\sigma, t \in \mathbb{R}$） | |
| $\rho = \beta + i\gamma$ | $\zeta(s)$または$L(s,\chi)$の非自明零点（$\beta, \gamma \in \mathbb{R}$） | |
| $z$ | 一般の複素変数 | 複素解析の基礎議論等で用いる |
| $D(z_0, r), \overline{D(z_0, r)}, C(z_0, r)$ | 開円板 $\{z\in\mathbb{C} : \lvert z - z_0\rvert < r\}$、閉円板、および正の向きの円周 | 複素積分・べき級数・コーシーの積分公式で使用 |
| $\operatorname{Arg} z, \operatorname{Log} z$ | 偏角の主値（$(-\pi, \pi)$）および複素対数の主値 $\log\lvert z\rvert + i\operatorname{Arg} z$ | スリット平面 $\mathbb{C}\setminus(-\infty, 0]$ 上で定義 |
| $z^s$ | 複素べき乗（正の実数$a>0$では実対数による$a^s = e^{s\log a}$、一般の複素底では選んだ対数枝$\ell(z)$による$e^{s\ell(z)}$） | 主値はスリット平面$\mathbb{C}\setminus(-\infty, 0]$上で$e^{s\operatorname{Log} z}$（$\operatorname{Arg} z \in (-\pi, \pi)$）とする。複素数同士の積では$(z_1 z_2)^s = z_1^s z_2^s$の指数法則は一般に成り立たない |
| $L(\gamma)$ | 区分的$C^1$級曲線$\gamma$の弧長 $\int_a^b \lvert\gamma'(t)\rvert\,dt$ | 複素線積分のML評価で使用 |
| $\tau$ | 上半平面 $\mathbb{H} = \{\tau\in\mathbb{C} : \operatorname{Im}(\tau) > 0\}$ の変数 | 保型形式・テータ関数の議論で使用 |
| $e(x)$ | 標準指数関数 $e^{2\pi i x}$ | |
| $\operatorname{Re}(s), \operatorname{Im}(s)$ | 複素数$s$の実部と虚部 | ローマン体 `\operatorname{Re}`, `\operatorname{Im}` を標準とし、$\Re, \Im$ は使わない |
| $\lvert z\rvert$, $\overline{z}$ | 絶対値および複素共役 | 表の中では必ず `\lvert z\rvert` を用いる |
| $\log x$ | 自然対数（底$e$） | 正の実数$x>0$上での標準対数。複素対数の枝は使用時に明記する（例：$\operatorname{Re}(s)>1$での $\log\zeta(s) = \sum_{n=2}^\infty \frac{\Lambda(n)}{\log n} n^{-s}$） |
| $\gamma_{\mathrm{E}}$ | オイラー・マスケローニ定数 $\lim_{N\to\infty}(\sum_{n=1}^N \frac{1}{n} - \log N)$ | 零点の虚部 $\gamma$ との衝突を避けるため、必ず添字付き $\gamma_{\mathrm{E}}$ と書く |
| $H_N$ | 第$N$調和数 $\sum_{n=1}^N \frac{1}{n}$（$N \in \mathbb{N}$、$H_0 := 0$と規約） | 調和和と$\gamma_{\mathrm{E}} = \lim_{N\to\infty}(H_N - \log N)$の議論で使用 |
| $B_{\mathrm{M}}$ | メルテンス定数 $\lim_{x\to\infty}\bigl(\sum_{p\le x}\frac{1}{p} - \log\log x\bigr)$ | ベルヌーイ数$B_n$との衝突を避けるため添字$\mathrm{M}$を付ける |
| $\lim_{n\to\infty} a_n = L$ | 数列の極限 | $a_n \to L\ (n\to\infty)$ も併用 |
| $S_N$ | 無限級数の第$N$部分和 $\sum_{n=1}^N a_n$ | 第0項から始める場合は $S_N = \sum_{n=0}^N a_n$ と明記する |
| $D_N(s)$ | $\zeta(s)$のディリクレ級数の第$N$部分和$\sum_{n=1}^N n^{-s}$ | 有限和として$S_N(s)$とも記す |
| $\Delta u$ | 平面のラプラシアン$\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2}$ | 調和関数（$\Delta u = 0$）の議論で使用。幾何の三角形$\Delta$とは区別する |
| $\Omega_+$ | 穿孔右半平面$\{s \in \mathbb{C} : \operatorname{Re}(s) > 0\} \setminus \{1\}$ | 開半平面$\operatorname{Re}(s) > 0$から$s = 1$を除いた領域。$\zeta(s)$の$\operatorname{Re}(s) > 0$への解析接続で使用 |
| $\eta(s)$ | ディリクレの交代ゼータ関数$\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n^s}$（$\operatorname{Re}(s) > 0$） | $\Omega_+$上で$\eta(s) = (1 - 2^{1-s})\zeta(s)$を満たす。商表示$\zeta(s) = \frac{\eta(s)}{1 - 2^{1-s}}$は分母非零の点（$1 - 2^{1-s} \ne 0$、すなわち任意の$k \in \mathbb{Z}$に対し$s \ne 1 + \frac{2\pi i k}{\log 2}$）でのみ用いる |
| $c_n$ | 円環領域$r_1 < \lvert z - a\rvert < r_2$上のローラン展開$f(z) = \sum_{n=-\infty}^\infty c_n(z - a)^n$におけるローラン係数 | $c_n = \frac{1}{2\pi i}\int_{C(a, r)} \frac{f(w)}{(w - a)^{n+1}}\,dw$（$n \in \mathbb{Z},\ r_1 < r < r_2$）。負べきの和$\sum_{n=1}^\infty c_{-n}(z - a)^{-n}$を主要部という |
| $\operatorname{Res}_{z=a} f(z)$ | 孤立特異点$a$における$f$の留数（$a$の周りのローラン係数$c_{-1}$） | `\operatorname{Res}`を用いる。文脈が明らかな場合は$\operatorname{Res}(f; a)$とも記す |
| $\operatorname{Ind}(\gamma, a)$ | 区分的$C^1$級閉曲線$\gamma$の点$a \notin \gamma^*$の周りの巻き数$\frac{1}{2\pi i}\int_\gamma \frac{dz}{z - a} \in \mathbb{Z}$ | `\operatorname{Ind}`を用いる。$\gamma^*$は曲線$\gamma$の像を表し、正の向きの円周では$\operatorname{Ind}(C(a, r), a) = 1$ |
| $\operatorname{ord}_a(f)$ | 恒等的に零でない有理型関数$f$の点$a$における位数（$m$位の零点で$+m$、$m$位の極で$-m$、非零の正則点で$0$） | `\operatorname{ord}`を用いる。恒等的に零の関数には用いない |
| $\Delta_\gamma \arg f$ | $f$の零点・極を通らない区分的$C^1$級閉曲線$\gamma\colon [t_0, t_1] \to \mathbb{C}$に沿う連続偏角の増分$\theta(t_1) - \theta(t_0)$ | $f(\gamma(t)) = \lvert f(\gamma(t))\rvert e^{i\theta(t)}$の持ち上げによる。$\frac{1}{2\pi}\Delta_\gamma\arg f = \operatorname{Ind}(f\circ\gamma, 0) \in \mathbb{Z}$。ラプラシアン$\Delta u$や三角形$\Delta$とは添字$\gamma$と$\arg$で区別する |
| $\prod_{n=1}^\infty a_n$ | 複素数の無限積（ある$N_0$以降の尾部部分積$\prod_{n=N_0}^N a_n$が$0$でない有限値へ収束する規約） | 関数列$\prod_{n=1}^\infty (1 + f_n(z))$の部分積は$P_N(z) := \prod_{n=1}^N (1 + f_n(z))$と記す |
| $\cot z$ | 複素余接関数$\frac{\cos z}{\sin z}$（定義域$\mathbb{C} \setminus \pi\mathbb{Z}$） | $\pi\cot(\pi z)$は$\mathbb{C} \setminus \mathbb{Z}$上で正則、各$n \in \mathbb{Z}$に留数$1$の単純極を持つ |
| 鍵穴の枝 | 正の実軸切断$\mathbb{C}\setminus[0, \infty)$上で偏角を$(0, 2\pi)$にとる対数枝$\ell(z) = \log\lvert z\rvert + i\arg z$（$\arg z \in (0, 2\pi)$）および複素べき$e^{s\ell(z)}$ | 主値$\operatorname{Log} z$（切断$(-\infty, 0]$、$\operatorname{Arg} z \in (-\pi, \pi)$）とは切断と偏角の範囲が異なる。$\mathbb{C}\setminus[0, \infty)$上で$\ell(z) = \operatorname{Log}(-z) + i\pi$に一致し、正の実軸上岸で$\arg z \to 0+$、下岸で$\arg z \to 2\pi-$となる |
| $\widetilde{B}_1(x), \widetilde{B}_2(x)$ | 周期$1$ののこぎり波関数$\widetilde{B}_1(x) := \{x\} - \frac{1}{2}$および連続な周期$1$関数$\widetilde{B}_2(x) := \frac{1}{2}\{x\}(\{x\} - 1)$（各開区間$(k, k+1)$での$\widetilde{B}_1$の原始関数） | オイラー＝マクローリンの和公式とスターリング公式で使用。ベルヌーイ数$B_n$とはチルダで区別する。$\widetilde{B}_2$は整数点で左右微分が$\frac{1}{2}, -\frac{1}{2}$と異なり微分可能でないため大域の原始関数ではない。標準の第$2$ベルヌーイ多項式$u^2 - u + \frac{1}{6}$の周期化とは係数$\frac{1}{2}$と定数項調整が異なり、すべての$k \in \mathbb{Z}$で$\widetilde{B}_2(k) = 0$を満たす |
| $E_1(w)$ | ワイエルシュトラスの1次標準因子$(1 - w)e^w$ | 位数$1$以下の整関数のアダマール積で使用 |
| $M_f(r), A_f(r)$ | 円周$\lvert z\rvert = r$上の最大絶対値$\max_{\lvert z\rvert = r}\lvert f(z)\rvert$および実部の最大値$\max_{\lvert z\rvert = r}\operatorname{Re} f(z)$ | ボレル＝カラテオドリの補題および整関数の増大度評価で使用 |
| $n_f(r)$ | 閉円板$\overline{D(0, r)}$内の正則関数$f$の零点個数（重複度込み） | イェンセンの公式・アダマール分解で使用。文脈が明らかな場合は$n(r)$と略記する |
| $\kappa(f)$ | 整関数$f$の位数$\inf\{\alpha \ge 0 : \exists C > 0,\ \forall r \ge 1,\ M_f(r) \le C\exp(r^\alpha)\}$ | 非自明零点$\rho = \beta + i\gamma$との衝突を避けるため$\kappa(f)$を用いる |

---

## 3. 漸近記号（初等整数論の段階で厳密に導入）

ここでは $g(x) > 0$（少なくとも考えている極限の近傍で正）とし、$x\to\infty$（または指定した点への極限）を考える。

| 記号 | 定義・意味 | 備考 |
| :--- | :--- | :--- |
| $f(x) = O(g(x))$ | ある定数 $C>0$ が存在して $\lvert f(x)\rvert \le C g(x)$ が指定領域で成り立つ | |
| $f(x) \ll g(x)$ | $f(x) = O(g(x))$ と同義（Vinogradov 記号） | $g(x) \gg f(x)$ は $f(x) \ll g(x)$ と同義 |
| $f(x) = o(g(x))$ | $\lim f(x)/g(x) = 0$ | |
| $f(x) \sim g(x)$ | $\lim f(x)/g(x) = 1$ | |
| $f(x) \asymp g(x)$ | $f(x) \ll g(x)$ かつ $g(x) \ll f(x)$（$f,g>0$のとき同程度の大きさ） | |
| $f(x) = \Omega(g(x))$ | $f(x) = o(g(x))$ の否定（$\limsup \lvert f(x)\rvert/g(x) > 0$） | |
| $f(x) = \Omega_\pm(g(x))$ | $\limsup f(x)/g(x) > 0$ かつ $\liminf f(x)/g(x) < 0$ | 誤差項の振動評価で使用 |

- **暗黙の定数の依存関係**：添字なしの $O(\cdot), \ll$ における暗黙の定数は**絶対定数**（パラメータに依存しない定数）とする。定数が $\varepsilon, \delta, q$ 等に依存する場合は、必ず $O_\varepsilon(\cdot), \ll_{\varepsilon, q}$ のように添字で明記する。
- **定数使い回しの宣言**：証明中で $c, C, \varepsilon$ 等について「現れるたびに値が変わってよい」とする場合は、その章または証明の冒頭でその旨を明示的に宣言する。

---

## 4. 整数論的関数・計数関数

| 記号 | 定義・意味 | 主な登場場面・備考 |
| :--- | :--- | :--- |
| $\pi(x)$ | $x$以下の素数の個数 $\sum_{p\le x} 1$ | 導入・素数計数 |
| $\pi(x; q, a)$ | $p \equiv a \pmod q$ を満たす$x$以下の素数の個数 | 算術級数・ディリクレ $L$ 関数 |
| $\mathcal{P}(q, a), \pi_{\mathcal{A}}(x)$ | 合同類$p \equiv a \pmod q$に属する素数集合$\{p \in \mathcal{P} : p \equiv a \pmod q\}$、および素数部分集合$\mathcal{A} \subset \mathcal{P}$に対する計数関数$\#\{p \in \mathcal{A} : p \le x\}$ | <!--ch:primes-in-progressions#def-39-1-->[第39章](./chapters/ch39-nonvanishing-l1-and-dirichlet-theorem.md#def-39-1)<!--/ch-->定義<!--chnum:primes-in-progressions-->39<!--/chnum-->.1で導入。とくに$\pi(x; q, a) = \pi_{\mathcal{P}(q, a)}(x)$ |
| $\delta_{\mathrm{D}}(\mathcal{A})$ | 素数部分集合$\mathcal{A} \subset \mathcal{P}$のディリクレ密度（実数$s \to 1+$で極限が存在するとき$\lim_{s \to 1+}\frac{\sum_{p \in \mathcal{A}} p^{-s}}{\sum_{p \in \mathcal{P}} p^{-s}}$） | 分母は全素数$p \in \mathcal{P}$にわたる和。解析密度ともいう |
| $\delta_{\mathrm{nat}}(\mathcal{A})$ | 素数部分集合$\mathcal{A} \subset \mathcal{P}$の素数全体に対する相対自然密度（$x \to \infty$で極限が存在するとき$\lim_{x \to \infty}\frac{\pi_{\mathcal{A}}(x)}{\pi(x)}$） | 分母は全素数の計数関数$\pi(x)$。存在すれば$\delta_{\mathrm{D}}(\mathcal{A})$に一致するが逆は一般には不成立 |
| $\vartheta(x)$ | 第1チェビシェフ関数 $\sum_{p\le x} \log p$ | `\vartheta` を使用 |
| $\psi(x)$ | 第2チェビシェフ関数 $\sum_{n\le x} \Lambda(n)$ | 素数計数・明示公式 |
| $\Lambda(n)$ | フォン・マンゴルト関数（$n=p^k\ (k\ge 1)$ のとき $\log p$、それ以外は $0$） | 素数冪の対数重み |
| $\mu(n)$ | メビウス関数（無平方で素因子が$r$個のとき $(-1)^r$、平方因子を持てば $0$） | 反転公式・メルテンス関数 |
| $\varphi(n)$ | オイラーのトーシェント関数 $\#\{1\le a\le n : \gcd(a,n)=1\}$ | 初等整数論・剰余類群 |
| $d(n)$ | $n$の正の約数の個数 $\sum_{d \mid n} 1$ | 初等整数論 |
| $\omega(n), \Omega(n)$ | $n$の相異なる素因子の個数、および重複度を込めた素因子の個数 | 初等整数論 |
| $\sigma_1(n)$ | $n$の正の約数の和 $\sum_{d \mid n} d$ | $\sigma=\operatorname{Re}(s)$ との衝突回避のため添字 $1$ を付ける |
| $M(x)$ | メルテンス関数 $\sum_{n\le x} \mu(n)$ | RH同値命題等 |
| $\Pi(x)$ | リーマンの重み付き素数冪計数関数 $\sum_{p^k \le x} \frac{1}{k}$ | Edwards『Riemann's Zeta Function』の $J(x)$ と同一 |
| $R(x)$ | リーマンの近似関数（グラム級数）$1 + \sum_{k=1}^\infty \frac{(\log x)^k}{k \cdot k!\,\zeta(k + 1)}$（$x > 0$） | <!--ch:riemann-1859#thm-24-2-->[第24章](./chapters/ch24-reading-riemann-1859.md#thm-24-2)<!--/ch-->定理<!--chnum:riemann-1859-->24<!--/chnum-->.2(3)で定義（$(0, \infty)$上で絶対収束・$C^\infty$級）。$x > 1$での無限メビウス和$\lim_{M\to\infty}\sum_{m=1}^M \frac{\mu(m)}{m}\operatorname{li}(x^{1/m})$との一致は$\sum_{m=1}^\infty \frac{\mu(m)}{m} = 0$と$\sum_{m=1}^\infty \frac{\mu(m)\log m}{m} = -1$の2条件のもとで成立（<!--ch:riemann-1859-->[第24章](./chapters/ch24-reading-riemann-1859.md)<!--/ch-->問題<!--chnum:riemann-1859-->24<!--/chnum-->.3で条件付き導出、<!--ch:pnt-->[第25章](./chapters/ch25-pnt-and-classical-wall.md)<!--/ch-->問題<!--chnum:pnt-->25<!--/chnum-->.3で無条件に回収）。有限和近似$\sum_{m=1}^{\lfloor\log_2 x\rfloor}\frac{\mu(m)}{m}\operatorname{li}(x^{1/m})$とは別の関数である |
| $\mathbf{1}_A$ | 集合$A$の指示関数 | 初等整数論 |
| $\mathbf{1}$ | すべての$n \in \mathbb{N}$に対し$\mathbf{1}(n) = 1$をとる定数関数 | ディリクレ畳み込みで $f * \mathbf{1}$ 等として使用 |
| $\operatorname{id}$ | すべての$n \in \mathbb{N}$に対し$\operatorname{id}(n) = n$をとる恒等関数 | 数論的関数の畳み込みで使用 |
| $\delta_1(n)$ | ディリクレ畳み込みの単位元（$n=1$ のとき $1$、$n>1$ のとき $0$） | ディリクレ畳み込み |
| $\delta_a$ | 点$a$に台を持つディラックのデルタ超関数 | 超関数・平滑化 |
| $f * g$ | ディリクレ畳み込み $(f*g)(n) = \sum_{d \mid n} f(d)g(n/d)$ | 整数論的関数の畳み込み |
| $f \star g$ | 実数直線上の加法（連続）畳み込み$(f\star g)(x) = \int_{\mathbb{R}} f(t)g(x - t)\,dt$ | `\star`を用い、ディリクレ畳み込み$*$や乗法畳み込み$*_\times$と区別する。一方が有界で他方が絶対可積分な$\mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$（とくに$\mathcal{S}(\mathbb{R})$、<!--ch:fourier#def-18-1-->[第18章](./chapters/ch18-fourier-transform-and-inversion.md#def-18-1)<!--/ch-->）で定義 |
| $\int_{y+}^x f(t)\,dA(t)$ | 階段関数$A(x)=\sum_{n\le x}a_n$に対するリーマン・スティルチェス積分 $\sum_{y < n \le x}a_n f(n)$ | アーベルの部分和分・メリン表示で使用 |
| $f_0(x)$ | 跳びの点における中点正規化 $f_0(x) := \frac{1}{2}(f(x+)+f(x-))$ | $\psi_0, \pi_0, \Pi_0$ に適用 |
| $\sum'_{n\le x}$ | 端点の項を半分にした和（$x\in\mathbb{N}$ のとき $n=x$ の項に係数 $\frac{1}{2}$ を掛ける） | ペロン公式・明示公式 |
| $\langle x\rangle$ | $x \ge 2$から$x$自身を除いた$2$以上の整数までの最小距離$\min\{\lvert x - n\rvert : n \in \mathbb{N}_{\ge 2},\ n \ne x\}$ | <!--ch:perron-distributions#thm-22-1-->[第22章](./chapters/ch22-perron-formula-and-horizontal-contours.md#thm-22-1)<!--/ch-->定理<!--chnum:perron-distributions-->22<!--/chnum-->.1(2)・打ち切り明示公式で使用。$n = x$自身を除くため整数$x \in \mathbb{N}_{\ge 2}$でも$\langle x\rangle = 1 > 0$であり、半整数$N + \frac{1}{2}$では$\langle x\rangle = \frac{1}{2}$。超関数の2引数作用$\langle T, \varphi\rangle$と区別する |
| $\operatorname{li}(x)$ | コーシー主値による対数積分 $\lim_{\varepsilon\to +0}\bigl(\int_0^{1-\varepsilon}\frac{dt}{\log t}+\int_{1+\varepsilon}^x\frac{dt}{\log t}\bigr)\ (x>1)$ | 序文のスキューズ数（$x \ge 2$での最初の逆転位置）や<!--ch:riemann-1859-->[第24章](./chapters/ch24-reading-riemann-1859.md)<!--/ch-->の素数冪計数の明示公式や$R(x)$との比較で使用。数値比較表等では特異点を含まない$\operatorname{Li}(x)$と明確に区別する |
| $\operatorname{Li}(x)$ | オフセット付き対数積分 $\int_2^x \frac{dt}{\log t} = \operatorname{li}(x) - \operatorname{li}(2)$ | $x \ge 2$で滑らかに定義され、$\operatorname{li}(2)\approx 1.04516$。複素版の$\operatorname{Li}(x^\rho)$とは定義が異なる |
| $E_\pm(z)$ | 実軸外の複素数$z = u + iv$（$v \ne 0$）に対する水平路複素指数積分$E_{\operatorname{sgn}(v)}(z) := \int_{-\infty + iv}^{u + iv}\frac{e^w}{w}\,dw = \int_{-\infty}^u \frac{e^{\tau + iv}}{\tau + iv}\,d\tau$ | <!--ch:riemann-1859#thm-24-2-->[第24章](./chapters/ch24-reading-riemann-1859.md#thm-24-2)<!--/ch-->で定義。$E_+$は上半平面$\operatorname{Im}(z) > 0$、$E_-$は下半平面$\operatorname{Im}(z) < 0$上の正則な枝で$E_\pm'(z) = e^z/z$を満たす（$w = 0$を避ける水平路で枝を一意に確定）。1次標準因子$E_1(w)$と区別する |
| $\operatorname{Li}(x^\rho)$ | $x > 1$と非自明零点$\rho = \beta + i\gamma$（$\gamma \ne 0$）に対する複素対数積分$E_{\operatorname{sgn}(\gamma)}(\rho\log x)$ | <!--ch:riemann-1859#thm-24-2-->[第24章](./chapters/ch24-reading-riemann-1859.md#thm-24-2)<!--/ch-->の$\Pi_0(x)$明示公式で使用（$\frac{d}{dt}\operatorname{Li}(t^\rho) = \frac{t^{\rho - 1}}{\log t}$）。実数の主値$\operatorname{li}(x)$やオフセット付き$\operatorname{Li}(x) = \int_2^x \frac{dt}{\log t}$と明確に区別する |
| $\operatorname{minFac}(n)$ | $n \ge 2$では最小素因数。Leanでは$\operatorname{minFac}(0) = 2$、$\operatorname{minFac}(1) = 1$と定める | <!--ch:lean-verification#sec-59-1-->[第59章](./chapters/ch59-lean-formal-verification.md#sec-59-1)<!--/ch-->§<!--chnum:lean-verification-->59<!--/chnum-->.1の`Nat.exists_infinite_primes`の読解で使用 |

---

## 5. ゼータ関数と零点

| 記号 | 定義・意味 | 備考 |
| :--- | :--- | :--- |
| $\zeta(s)$ | リーマンゼータ関数（$\operatorname{Re}(s)>1$ で $\sum_{n=1}^\infty n^{-s}$、およびその有理型解析接続） | |
| $\xi(s)$ | リーマンのクシー関数 $\frac{1}{2}s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$ | 完備化ゼータとして $\Lambda(s)$ は使わない |
| $\Xi(t)$ | 臨界線上のクシー関数 $\xi(\frac{1}{2}+it)$ | |
| $\Gamma(s)$ | ガンマ関数（$\operatorname{Re}(s)>0$ で $\int_0^\infty e^{-t}t^{s-1}\,dt$） | |
| $\operatorname{Log}\Gamma(s)$ | スリット平面$\mathbb{C} \setminus (-\infty, 0]$上の$\Gamma(s)$の正則対数（正の実軸$x > 0$で実対数$\log\Gamma(x)$に一致） | $\exp\bigl(\operatorname{Log}\Gamma(s)\bigr) = \Gamma(s)$を満たす。値$\Gamma(s)$へ主値対数$\operatorname{Log}$を直接合成した$\operatorname{Log}(\Gamma(s))$とは異なる |
| $\Gamma'(s)/\Gamma(s)$ | ガンマ関数の対数微分（ディガンマ関数） | **チェビシェフ関数との衝突を避け、$\psi(s)$ は使わない** |
| $Z(t)$ | ハーディの $Z$ 関数 $e^{i\vartheta_{\mathrm{RS}}(t)}\zeta(\frac{1}{2}+it)$ | |
| $\vartheta_{\mathrm{RS}}(t)$ | リーマン・ジーゲルのテータ関数 $\operatorname{Im}\bigl(\operatorname{Log}\Gamma(\frac{1}{4}+\frac{it}{2})\bigr) - \frac{t}{2}\log\pi$ | 正の実軸で実となる正則対数$\operatorname{Log}\Gamma$の虚部を用い$\vartheta_{\mathrm{RS}}(0)=0$。第1チェビシェフ関数$\vartheta(x)$と区別 |
| $N(T)$ | リーマンゼータ関数の非自明零点 $\rho = \beta + i\gamma$ の計数関数（$T > 0$ が非自明零点の虚部と一致しないときは $0 < \gamma \le T$ の個数・重複度込み） | $T$ が非自明零点の虚部と一致する場合は左右極限の平均 $\frac{1}{2}(N(T+) + N(T-))$ をとる |
| $S(T)$ | 偏角の変動項（$T > 0$ が非自明零点の虚部と一致しないときは $2 \to 2 + iT \to \frac{1}{2} + iT$ に沿う連続偏角による $\frac{1}{\pi}\arg\zeta(\frac{1}{2} + iT)$、始点$2$で$0$） | $T$ が非自明零点の虚部と一致する場合は左右極限の平均 $\frac{1}{2}(S(T+) + S(T-))$ をとる |
| $\Theta$ | 非自明零点の実部の上限 $\sup_{\rho} \operatorname{Re}(\rho)$ | <!--ch:zeros#def-16-3-->[第16章](./chapters/ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ch-->定義<!--chnum:zeros-->16<!--/chnum-->.3の上限（$\frac{1}{2} \le \Theta \le 1$、RHは$\Theta = \frac{1}{2}$）。<!--ch:pnt#thm-25-3-->[第25章](./chapters/ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ch-->の条件付き同値命題における任意の固定実数は$\Theta_0 \in [\frac{1}{2}, 1)$とし、上限そのもの$\Theta$と仮定条件$\Theta \le \Theta_0$（全非自明零点で$\operatorname{Re}(\rho) \le \Theta_0$）を区別する |
| $\sum_{\rho}$ | 非自明零点にわたる対称極限和 $\lim_{T\to\infty}\sum_{\lvert\gamma\rvert\le T}$ | 重複度込み |
| $W_\rho(x)$ | 上半平面の非自明零点$\rho = \beta + i\gamma$（$\gamma > 0$）と共役$\overline{\rho}$の組が寄与する実振動波形$-\bigl(\frac{x^\rho}{\rho} + \frac{x^{\overline{\rho}}}{\overline{\rho}}\bigr) = -\frac{2x^\beta}{\sqrt{\beta^2 + \gamma^2}}\sin\bigl(\gamma\log x + \arctan\bigl(\frac{\beta}{\gamma}\bigr)\bigr)$ | <!--ch:explicit-formula#prop-23-1-->[第23章](./chapters/ch23-explicit-formula-and-spectrum.md#prop-23-1)<!--/ch-->のスペクトル分解（$x > 1$）で使用。実部$\beta$が包絡線$x^\beta$、虚部$\gamma$が対数座標$\log x$上の角周波数を支配する |
| 臨界帯・臨界線 | 臨界帯：$0 < \sigma < 1$、臨界線：$\sigma = \frac{1}{2}$ | |
| 自明零点 | $\zeta(-2k) = 0\ (k\in\mathbb{N})$ | |
| $B_n$ | ベルヌーイ数（$\frac{z}{e^z-1}=\sum_{n=0}^\infty \frac{B_n}{n!}z^n$） | $B_1=-\frac{1}{2}$ の規約。これにより $\zeta(-n) = (-1)^n \frac{B_{n+1}}{n+1}\ (n\ge 0)$ |
| $\mathcal{H}_r$ | 半径$r \in (0, 2\pi)$のハンケル路（正の実軸の上岸$\infty \to r$、原点周りの正向き円周、下岸$r \to \infty$） | <!--ch:continuation-->[第12章](./chapters/ch12-hankel-continuation-and-trivial-zeros.md)<!--/ch-->の解析接続・関数等式で使用 |
| $H(s)$ | ハンケル積分$-\frac{1}{2\pi i}\int_{\mathcal{H}_r}\frac{(-z)^{s-1}}{e^z - 1}\,dz$（打ち切り版は$H_R(s)$） | <!--ch:continuation-->[第12章](./chapters/ch12-hankel-continuation-and-trivial-zeros.md)<!--/ch-->内限定。調和数$H_N$・ヘビサイド関数$H(x)$とは引数・文脈で区別する |
| $\Lambda_{\mathrm{dBN}}$ | ド・ブランジュ＝ニューマン定数 | フォン・マンゴルト関数 $\Lambda(n)$ と区別 |
| $G(x), \int_1^\infty G(x)x^{-s-1}\,dx$ | 平滑化素数冪和$G(x) := \sum_{n\le x}\Lambda(n)(x/n - 1) - x\log x + (1 + \gamma_{\mathrm{E}})x$（$x \ge 1$）とその変換 | <!--ch:smoothed-reduction-->[第36章](./chapters/ch36-landau-theorem-and-smoothed-reduction.md)<!--/ch-->で使用。右半平面$\sigma = \operatorname{Re}(s) > 1$で$\int_1^\infty G(x)x^{-s-1}\,dx = \frac{1}{s(s - 1)}\bigl(-\frac{\zeta'(s)}{\zeta(s)}\bigr) - \frac{1}{(s - 1)^2} + \frac{1 + \gamma_{\mathrm{E}}}{s - 1}$と計算され、$s = 1$の極が消える。ガウス和$G(\chi)$（§6）とは引数・文脈で区別する |
| $\zeta_{\mathrm{H}}(a, s)$ | フルヴィッツゼータ関数（$\operatorname{Re}(s) > 1,\ a \in (0, 1]$で$\sum_{n=0}^\infty (n + a)^{-s}$、$a = 0$では全関数規約で$n = 0$の項が$0$となり$\zeta(s)$に一致する解析接続） | <!--ch:lean-verification#sec-59-3-->[第59章](./chapters/ch59-lean-formal-verification.md#sec-59-3)<!--/ch-->§<!--chnum:lean-verification-->59<!--/chnum-->.3でMathlibの`hurwitzZeta`および`DirichletCharacter.LFunction`の剰余類和表示（式(<!--chnum:lean-verification-->59<!--/chnum-->.1)）の監査に使用 |

---

## 6. ディリクレ指標と $L$ 関数

| 記号 | 定義・意味 | 備考 |
| :--- | :--- | :--- |
| $\widehat{G}$ | 有限アーベル群$G$上の群指標（準同型$G \to \mathbb{C}^\times$）全体がなす双対群 | <!--ch:dirichlet-characters#def-37-1-->[第37章](./chapters/ch37-dirichlet-characters-and-l-functions.md#def-37-1)<!--/ch-->で導入（$\#\widehat{G} = \#G$）。とくに$G = U_q = (\mathbb{Z}/q\mathbb{Z})^\times$のとき、各群指標を単元外で$0$として拡張すれば法$q$のディリクレ指標を得る。フーリエ変換$\widehat{f}$（§7）とは文脈で区別する |
| $\chi \bmod q$ | 法$q$のディリクレ指標 | 単元群$U_q := (\mathbb{Z}/q\mathbb{Z})^\times$上の準同型を単元外（$\gcd(n,q) > 1$）で$0$として$\mathbb{Z}$へ拡張。法$q = 1$では常に$1$をとる自明指標のみ |
| $\sum_{\chi \bmod q},\ \frac{1}{\varphi(q)}\sum_{\chi \bmod q}$ | 法$q$の全$\varphi(q)$個のディリクレ指標にわたる和および指標平均 | <!--ch:dirichlet-characters#thm-37-1-->[第37章](./chapters/ch37-dirichlet-characters-and-l-functions.md#thm-37-1)<!--/ch-->の第2直交関係（$\gcd(a, q) = 1$のとき$\frac{1}{\varphi(q)}\sum_{\chi \bmod q}\overline{\chi(a)}\chi(n) = \mathbf{1}_{n \equiv a \pmod q}$）および<!--ch:dirichlet-l-continuation#prop-38-2-->[第38章](./chapters/ch38-dirichlet-l-and-prime-sums.md#prop-38-2)<!--/ch-->の素数和分解で使用 |
| $\chi_0$ | 法$q$の主指標（$\gcd(n,q)=1$ で $1$、それ以外で $0$） | |
| 原始指標・導手 | $\chi$を誘導する最小の法を導手（conductor）といい、導手と法が一致するとき原始的（primitive）という | 導手を$f$（$f \mid q$）と記す。整数列$\{\chi(n)\}_{n\in\mathbb{Z}}$の最小正周期は$\operatorname{lcm}(f, \operatorname{rad}(q))$（$\operatorname{rad}(q) := \prod_{p \mid q} p$、$\operatorname{rad}(1) := 1$） |
| $G(\chi)$ | ガウス和 $\sum_{a=1}^q \chi(a)e(a/q)$ | $\tau\in\mathbb{H}$ との混同を避け、$\tau(\chi)$ ではなく $G(\chi)$ を用いる |
| $G(t,\chi)$ | 整数$t \in \mathbb{Z}$に対するガウス和 $\sum_{a=1}^q \chi(a)e(at/q)$ | <!--ch:gauss-sums-functional-eq-->[第40章](./chapters/ch40-gauss-sums-and-functional-equation.md)<!--/ch-->で使用。文脈が明らかなときは$G_t$とも書き、$G(\chi) = G(1,\chi)$。$\chi$が原始指標ならば任意の$t \in \mathbb{Z}$に対し$G(t,\chi) = \overline{\chi(t)}\,G(\chi)$が成り立つ |
| $\theta(t,\chi)$ | 指標付きテータ関数 $\sum_{n\in\mathbb{Z}} n^{\mathfrak{a}}\chi(n)\exp(-\pi n^2 t/q)$（$t > 0$、$\chi(-1) = (-1)^{\mathfrak{a}}$、$\mathfrak{a} \in \{0, 1\}$、規約$0^0 = 1$） | <!--ch:gauss-sums-functional-eq-->[第40章](./chapters/ch40-gauss-sums-and-functional-equation.md)<!--/ch-->で使用。法$q = 1$の自明指標$\chi_0$（$\mathfrak{a} = 0$）では$n = 0$の定数項$1$を持ちヤコビのテータ関数$\theta(t)$（§7）に一致する一方、$q > 1$では$\chi(0) = 0$のため定数項を持たない |
| $\varepsilon(\chi)$ | 原始指標$\chi \bmod q$の根数 $i^{-\mathfrak{a}} G(\chi)/\sqrt{q}$（$\chi(-1) = (-1)^{\mathfrak{a}},\ \mathfrak{a}\in\{0,1\}$） | $\lvert\varepsilon(\chi)\rvert = 1$。関数等式$\xi(s,\chi) = \varepsilon(\chi)\xi(1-s,\overline{\chi})$に現れる |
| $L(s,\chi)$ | ディリクレ $L$ 関数（$\operatorname{Re}(s)>1$ で $\sum_{n=1}^\infty \chi(n)n^{-s}$） | |
| $\xi(s,\chi)$ | $L(s,\chi)$の完備化（原始指標に対し $\left(\frac{q}{\pi}\right)^{(s+\mathfrak{a})/2}\Gamma\left(\frac{s+\mathfrak{a}}{2}\right)L(s,\chi)$、$\mathfrak{a}\in\{0,1\}$） | $\chi(-1) = (-1)^{\mathfrak{a}}$により偶指標で$\mathfrak{a}=0$、奇指標で$\mathfrak{a}=1$ |
| $\psi(x,\chi)$ | 指標で重み付けられたチェビシェフ関数 $\sum_{n\le x}\chi(n)\Lambda(n)$ | |
| $\psi(x; q, a)$ | 算術級数に対するチェビシェフ関数 $\sum_{\substack{n\le x \\ n\equiv a\pmod q}}\Lambda(n)$ | |
| $\chi_\Delta$ | 基本判別式$\Delta$に対応する2次（クロネッカー）指標 | 2次体やツイスト族で使用。判別式$\Delta$の2次体では$\chi_\Delta(p) = 1, -1, 0$がそれぞれ素数$p$の分解・不活性・分岐に対応する。とくに$d \equiv 7 \pmod 8$の素数を使うときは基本判別式$\Delta = -d$により$\chi_{-d}$と書き、ルジャンドル記号により$\chi_{-d}(n) = \left(\frac{n}{d}\right)$。有限体上の二次指標$\chi_2$（§8）とは文脈で区別する |
| $\chi_3, \chi_4$ | 法$3, 4$の非主二次指標の略記（基本判別式表記ではそれぞれ$\chi_{-3}, \chi_{-4}$） | <!--ch:dirichlet-characters..primes-in-progressions-->[第37章](./chapters/ch37-dirichlet-characters-and-l-functions.md)〜[第39章](./chapters/ch39-nonvanishing-l1-and-dirichlet-theorem.md)<!--/ch-->で法を添字にした略記として用い、一般の基本判別式表記$\chi_\Delta$（$\Delta = -3, -4$）および有限体上の二次指標$\chi_2$（§8）と区別する |
| $\lambda(n)$ | 非負の素数冪重み $\Lambda(n)(1 - \chi_{-d}(n))\mathbf{1}_{n \equiv 1 \pmod q}$（素数$d \equiv 7 \pmod 8$、$q \ge 1$、$\gcd(q, d) = 1$） | <!--ch:dirichlet-grh-->[第41章](./chapters/ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の残差$R_q(x)$と片側帰着で使用。$\chi_{-d}(n) \in \{-1, 0, 1\}$より任意の$n \in \mathbb{N}$で$\lambda(n) \ge 0$。固定した$q, d$に依存する |
| $L^*(s, \chi), L^*_\chi(s)$ | 極を除いたディリクレ$L$関数（$\chi$が非主指標なら$L(s, \chi)$、法$M$の主指標のときのみ$(s - 1)L(s, \chi)$とし$s = 1$で$\frac{\varphi(M)}{M}$と正則補完） | <!--ch:dirichlet-grh-->[第41章](./chapters/ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->で使用。$L^*(s, \chi) = L^*_\chi(s)$の両記法を併用し、$\chi$を誘導する原始指標（誘導元）$\chi^*$とは区別する |
| $H(s), c_q$ | $H(s) = \frac{1}{\varphi(q)}\Bigl(\sum_{\psi \bmod q}\Bigl(\frac{(L^*_{\psi\chi_{-d}})'(s)}{L^*_{\psi\chi_{-d}}(s)} - \frac{(L^*_\psi)'(s)}{L^*_\psi(s)}\Bigr) - 1\Bigr)$および実定数$c_q = H(1)$ | <!--ch:dirichlet-grh-->[第41章](./chapters/ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->で使用。$H(s)$と実数$c_q = H(1)$は法$q$だけでなく固定した素数$d \equiv 7 \pmod 8$にも依存する。<!--ch:continuation-->[第12章](./chapters/ch12-hankel-continuation-and-trivial-zeros.md)<!--/ch-->のハンケル積分$H(s)$（§5）やヘビサイド関数$H(x)$（§7）とは文脈で区別する |
| $R_q(x)$ | $\sum_{\substack{n\le x \\ n\equiv 1\pmod q}}\Lambda(n)(1-\chi_{-d}(n))\left(\frac{1}{n}-\frac{1}{x}\right)-\frac{\log x}{\varphi(q)}-c_q$（$x \ge 1$、$\gcd(q, d) = 1$） | <!--ch:dirichlet-grh,main-inequality-->[第41章](./chapters/ch41-gauss-sums-and-dirichlet-grh.md)・[第57章](./chapters/ch57-main-inequality-and-completion.md)<!--/ch-->の片側帰着で使用。式自体は$\gcd(q, d) = 1$で定義される。短縮版の応用では、対象の指標の法を$q'$（$q' = 1$も可）とし、補助法を$q = 18480q'$ととる。実定数$c_q$と$R_q(x)$は固定した素数$d \equiv 7 \pmod 8$にも依存する。リーマンの近似関数$R(x)$（§4）とは添字$q$と文脈で区別する |
| $\lambda_q(\nu)$ | 法$q \in \{1, q_0\}$を添字で明示した非負の素数冪重み$\Lambda(\nu)\bigl(1 - \chi_K(\nu)\bigr)\mathbf{1}_{\nu \equiv 1 \pmod q}$（$\nu \in \mathbb{N}$） | <!--ch:main-inequality#sec-57-2-->[第57章](./chapters/ch57-main-inequality-and-completion.md#sec-57-2)<!--/ch-->§<!--chnum:main-inequality-->57<!--/chnum-->.2で導入。二尺度分解で法$1$と法$q_0$の重みを区別するため第<!--chnum:dirichlet-grh-->41<!--/chnum-->章の$\lambda(n)$に法$q$を添えた記法 |
| $\chi_{0, q_0}$ | 法$q_0$を明示した主指標（$\gcd(n, q_0) = 1$で$1$、それ以外で$0$） | <!--ch:main-inequality#sec-57-5-->[第57章](./chapters/ch57-main-inequality-and-completion.md#sec-57-5)<!--/ch-->§<!--chnum:main-inequality-->57<!--/chnum-->.5で使用。とくに$q' = 1$の補助法$q_0 = 18480$では$L(s, \chi_{0, 18480}) = \zeta(s)\prod_{p \in \{2, 3, 5, 7, 11\}}(1 - p^{-s})$ |
| $\chi_D, \eta, c_\chi, G_\chi(y), S_{q, d}(x), R_{q, d}(x)$ | 奇素数$D$のルジャンドル指標$\chi_D(n) := \left(\frac{n}{D}\right)$、相異なる奇素数$q \equiv 3 \pmod 8,\ d \equiv 7 \pmod{16},\ q \mid (d + 1)$の積指標$\eta := \chi_q\chi_d$（導手$qd$の偶原始指標）、非主原始指標の対数微分値$c_\chi := \frac{L'(1, \chi)}{L(1, \chi)}$、ひねり平滑化残差$G_\chi(y) := \sum_{r=1}^\infty \Lambda(r)\chi(r)\bigl(\frac{y}{r} - 1\bigr)_+ + c_\chi y$（$y > 0$；自明指標では$G_{\mathbf{1}}(y) := G(y)$）、および原版の二重フィルタ和$S_{q, d}(x)$と結合残差$R_{q, d}(x) = G(x) + G_{\chi_q}(x) - G_{\chi_d}(x) - G_\eta(x)$ | <!--ch:long-window-comparison#def-58-1-->[第58章](./chapters/ch58-long-window-comparison.md#def-58-1)<!--/ch-->定義<!--chnum:long-window-comparison-->58<!--/chnum-->.1・補題<!--chnum:long-window-comparison-->58<!--/chnum-->.1の規約（$d \equiv 7 \pmod{16}$では$\chi_d = \chi_{-d}$に一致）。$\eta(s)$（§2）・$\eta$（§9）・ガウス和$G(\chi)$（§6）・$c_q, R_q(x)$（§6）・$R(x)$（§4）・合計残差$R$（§9）と区別 |
| $\chi_{0, N}, \chi^{-1}$ | 法$N$を明示した主指標$\chi_{0, N}$（Mathlibの`1 : DirichletCharacter ℂ N`、とくに$N = 1$では常に$1$）および全関数規約$0^{-1} = 0$のもとでの逆指標$\chi^{-1}(n) := (\chi(n))^{-1}$（すべての$n \in \mathbb{Z}$で共役指標$\overline{\chi}(n)$に一致） | <!--ch:lean-verification#sec-59-3-->[第59章](./chapters/ch59-lean-formal-verification.md#sec-59-3)<!--/ch-->§<!--chnum:lean-verification-->59<!--/chnum-->.3〜§<!--chnum:lean-verification-->59<!--/chnum-->.4で使用（$\chi_{0, q_0}$の一般法版） |

---

## 7. フーリエ解析・メリン変換・超関数（規約確定）

本節の規約は本書全体を通じて一貫して使用する。

| 記号 | 定義・意味 | 備考 |
| :--- | :--- | :--- |
| $\mathrm{PC}([a, b]), \mathrm{PC}_{\mathrm{loc}}(I)$ | 有界閉区間$[a, b]$上の区分的連続関数族、および開区間$I$（閉端点を含む半開区間も同様）上で任意の有界閉部分区間への制限が区分的連続となる局所区分的連続関数族 | <!--ch:improper-schwartz#def-17-1-->[第17章](./chapters/ch17-improper-integrals-and-schwartz-space.md#def-17-1)<!--/ch-->で導入。広義リーマン積分・フーリエ変換・メリン変換・正則超関数の基礎クラス |
| $\widehat{f}(y)$ | フーリエ変換 $\int_{\mathbb{R}} f(x) e^{-2\pi i xy}\,dx$ | **$\xi$はクシー関数と衝突するためフーリエ変換の変数に使わない**。作用素表記は$\mathcal{F}f = \widehat{f}$、逆フーリエ変換は$(\mathcal{F}^{-1}g)(x) := \int_{\mathbb{R}} g(y)e^{2\pi i xy}\,dy = \widehat{g}(-x)$ |
| ガウス自己双対性 | $f(x)=e^{-\pi x^2}$ に対し $\widehat{f}(y)=e^{-\pi y^2}$ | 上記正規化により定数倍なしで自己双対となる。スケール版$g_a(x) := e^{-\pi a x^2}$（$a > 0$）では$\widehat{g_a}(y) = \frac{1}{\sqrt{a}}e^{-\pi y^2/a}$ |
| $K_\varepsilon(x)$ | ガウス近似単位元（ガウス核）$\frac{1}{\varepsilon}e^{-\pi x^2/\varepsilon^2}$（$\varepsilon > 0$） | <!--ch:fourier#def-18-1-->[第18章](./chapters/ch18-fourier-transform-and-inversion.md#def-18-1)<!--/ch-->で使用。$\int_{\mathbb{R}} K_\varepsilon(x)\,dx = 1$であり、有界な$f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$が左右極限をもつ点$x$では、加法畳み込み$(f\star K_\varepsilon)(x)$は$\varepsilon \to 0+$で中点$\frac{1}{2}(f(x+)+f(x-))$へ収束する |
| $c_n(F), S_N(F; x)$ | 周期$1$関数$F \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$のフーリエ係数$\int_0^1 F(t)e^{-2\pi i n t}\,dt$（$n \in \mathbb{Z}$）および第$N$対称部分和$\sum_{n=-N}^N c_n(F)e^{2\pi i n x}$（$N \in \mathbb{Z}_{\ge 0}$） | <!--ch:poisson-theta#def-19-1-->[第19章](./chapters/ch19-fourier-series-poisson-and-theta.md#def-19-1)<!--/ch-->で使用。区分的$C^1$級では中点$\frac{1}{2}(F(x+)+F(x-))$へ収束。ローラン係数$c_n$・一般部分和$S_N$とは引数$F$で区別する |
| $D_N(u)$ | ディリクレ核$\sum_{n=-N}^N e^{2\pi i n u}$（$u \notin \mathbb{Z}$で$\frac{\sin((2N+1)\pi u)}{\sin(\pi u)}$、$u \in \mathbb{Z}$で$2N+1$） | $S_N(F; x) = \int_{-1/2}^{1/2} F(x-u)D_N(u)\,du$。$\zeta(s)$の部分和$D_N(s)$とは実変数$u$・文脈で区別する |
| $K_N^{\mathrm{F}}(u), \sigma_N(F; x)$ | フェイェール核$\frac{1}{N+1}\sum_{k=0}^N D_k(u) = \frac{1}{N+1}\bigl(\frac{\sin((N+1)\pi u)}{\sin(\pi u)}\bigr)^2$（$u \in \mathbb{Z}$で$N+1$）およびチェザロ平均$\frac{1}{N+1}\sum_{k=0}^N S_k(F; x)$ | 非負核による周期$1$関数の近似（<!--ch:poisson-theta-->[第19章](./chapters/ch19-fourier-series-poisson-and-theta.md)<!--/ch-->問題<!--chnum:poisson-theta-->19<!--/chnum-->.2）。ガウス核$K_\varepsilon$と上付き$\mathrm{F}$で区別する |
| ポアソン和公式 | $\sum_{n\in\mathbb{Z}} f(n) = \sum_{n\in\mathbb{Z}} \widehat{f}(n)$ | 適切な減衰・正則性条件のもとで成立 |
| $\widetilde{f}(s)$ | メリン変換 $\int_0^\infty f(x) x^{s-1}\,dx$ | 指数関数座標$x = e^u$でフーリエ変換と対応（基本帯領域$S(\sigma_1, \sigma_2) := \{s \in \mathbb{C} : \sigma_1 < \operatorname{Re}(s) < \sigma_2\}$、オイラー作用素$\theta_x := x\frac{d}{dx}$で$s^N\widetilde{w}(s) = (-1)^N\widetilde{(\theta_x^N w)}(s)$）。<!--ch:distributions-weil-->[第21章](./chapters/ch21-distributions-and-weil-explicit-formula.md)<!--/ch-->の共役反転$\widetilde{g}(v)$や<!--ch:mellin-->[第20章](./chapters/ch20-mellin-transform-and-smoothing.md)<!--/ch-->の対数核$\widetilde{K}_\varepsilon$とは引数・文脈で区別する |
| $\int_{(c)}$ | 直線 $\operatorname{Re}(s)=c$ に沿った上向きの複素線積分 $\int_{c-i\infty}^{c+i\infty}$ | |
| $f *_\times g$ | 乗法畳み込み$(f *_\times g)(x) := \int_0^\infty f(x/y)g(y)\,\frac{dy}{y}$（$x > 0$） | <!--ch:mellin-->[第20章](./chapters/ch20-mellin-transform-and-smoothing.md)<!--/ch-->で使用。メリン変換で積$\widetilde{f *_\times g}(s) = \widetilde{f}(s)\widetilde{g}(s)$へ移る。ディリクレ畳み込み$*$・加法畳み込み$\star$と区別する |
| $\rho_\varepsilon(u), \widetilde{K}_\varepsilon(y)$ | 対称軟化子$\rho_\varepsilon(u) := \frac{1}{\varepsilon}\rho(u/\varepsilon) \in C_c^\infty(\mathbb{R})$（非負・偶関数・$\operatorname{supp}(\rho_\varepsilon) = [-\varepsilon, \varepsilon]$・$\int_{\mathbb{R}}\rho_\varepsilon(u)\,du = 1$）および対数核$\widetilde{K}_\varepsilon(y) := \rho_\varepsilon(\log y)$ | <!--ch:mellin#lem-20-1-->[第20章](./chapters/ch20-mellin-transform-and-smoothing.md#lem-20-1)<!--/ch-->で構成。非自明零点$\rho$とは添字$\varepsilon$・関数文脈で区別する |
| $F_\varepsilon(x), \psi_\varepsilon(x), w_\varepsilon(y)$ | 乗法軟化による平滑化$F_\varepsilon(x) := (F *_\times \widetilde{K}_\varepsilon)(x) = \int_{-\varepsilon}^\varepsilon F(x e^{-u})\rho_\varepsilon(u)\,du$、平滑化チェビシェフ関数$\psi_\varepsilon(x) := (\psi *_\times \widetilde{K}_\varepsilon)(x) = \sum_{n=2}^\infty \Lambda(n)w_\varepsilon(n/x)$、および平滑化切断重み$w_\varepsilon(y) := \int_{-\infty}^{-\log y}\rho_\varepsilon(u)\,du$ | <!--ch:mellin#thm-20-2-->[第20章](./chapters/ch20-mellin-transform-and-smoothing.md#thm-20-2)<!--/ch-->定理<!--chnum:mellin-->20<!--/chnum-->.2・<!--chnum:mellin-->20<!--/chnum-->.3で使用。$F \in \mathrm{PC}_{\mathrm{loc}}((0, \infty))$に対し$F_\varepsilon \in C^\infty((0, \infty))$であり、各$x_0 \in (0, \infty)$で$F_\varepsilon(x_0)$は$\varepsilon \to 0+$により中点$\frac{1}{2}(F(x_0+)+F(x_0-))$へ収束する |
| $\mathcal{S}(\mathbb{R})$ | シュワルツ急減少関数空間 | すべての$m, k \in \mathbb{Z}_{\ge 0}$で$\lVert f\rVert_{m, k} < \infty$となる$f \in C^\infty(\mathbb{R})$の空間（<!--ch:improper-schwartz#def-17-2-->[第17章](./chapters/ch17-improper-integrals-and-schwartz-space.md#def-17-2)<!--/ch-->） |
| $\lVert f\rVert_{m, k}, p_{m, k}(f)$ | シュワルツ半ノルム$\lVert f\rVert_{m, k} := \sup_{x \in \mathbb{R}}\lvert x^m f^{(k)}(x)\rvert$および同値な重み付き半ノルム$p_{m, k}(f) := \sup_{x \in \mathbb{R}}(1 + \lvert x\rvert)^m\lvert f^{(k)}(x)\rvert$（$m, k \in \mathbb{Z}_{\ge 0}$） | $\lVert f\rVert_{m, k} \le p_{m, k}(f) \le \sum_{r=0}^m \binom{m}{r}\lVert f\rVert_{r, k}$により$\mathcal{S}(\mathbb{R})$の収束$\varphi_j \xrightarrow{\mathcal{S}} \varphi$を同値に定める（<!--ch:distributions-weil#def-21-2-->[第21章](./chapters/ch21-distributions-and-weil-explicit-formula.md#def-21-2)<!--/ch-->） |
| $\mathcal{D}(\mathbb{R})$ | コンパクト台を持つ滑らかな関数の空間 $C_c^\infty(\mathbb{R})$ | 台$\operatorname{supp}(\varphi) := \overline{\{x \in \mathbb{R} : \varphi(x) \ne 0\}}$が有界閉集合の$C^\infty$級関数。収束は$\varphi_j \xrightarrow{\mathcal{D}} \varphi$ |
| $\mathcal{D}'(\mathbb{R}), \mathcal{S}'(\mathbb{R})$ | 超関数空間および緩増加超関数空間 | 連続線形汎関数。正則超関数は$f \in \mathrm{PC}_{\mathrm{loc}}(\mathbb{R})$に対し$\langle T_f, \varphi\rangle := \int_{\mathbb{R}} f(x)\varphi(x)\,dx$（多項式増大なら$T_f \in \mathcal{S}'(\mathbb{R})$）、弱収束は$T_n \to T$ |
| $\langle T, \varphi\rangle$ | 超関数$T$の試験関数$\varphi$への作用 | 点$a$のデルタは$\langle \delta_a, \varphi\rangle := \varphi(a)$。1引数の距離$\langle x\rangle$と区別する |
| $T', T^{(k)}$ | 超関数微分$\langle T', \varphi\rangle := -\langle T, \varphi'\rangle$および$k$階微分$\langle T^{(k)}, \varphi\rangle := (-1)^k\langle T, \varphi^{(k)}\rangle$ | <!--ch:distributions-weil#def-21-1-->[第21章](./chapters/ch21-distributions-and-weil-explicit-formula.md#def-21-1)<!--/ch-->で定義。折れ目・跳びの点集合が局所有限かつ各点で関数と導関数に有限な左右極限がある区分的$C^1$関数に対するジャンプ公式$T_f' = T_{f'} + \sum_j \Delta f(a_j)\delta_{a_j}$、$T_\psi' = \sum_{n=2}^\infty \Lambda(n)\delta_n$ |
| $\widehat{T}, \mathcal{F}^{-1}T$ | 緩増加超関数$T \in \mathcal{S}'(\mathbb{R})$のフーリエ像$\langle \widehat{T}, \varphi\rangle := \langle T, \widehat{\varphi}\rangle$および逆変換$\langle \mathcal{F}^{-1}T, \varphi\rangle := \langle T, \mathcal{F}^{-1}\varphi\rangle$ | $\mathcal{F}T := \widehat{T}$。多項式乗算$\langle yT, \varphi\rangle := \langle T, y\varphi(y)\rangle$に対し$\widehat{T'} = 2\pi i y\,\widehat{T}$、$\widehat{\delta_a} = T_{e^{-2\pi i a y}}$ |
| $\Delta_{\mathbb{Z}}$ | ディラックの櫛$\sum_{n \in \mathbb{Z}} \delta_n \in \mathcal{S}'(\mathbb{R})$（$\langle \Delta_{\mathbb{Z}}, \varphi\rangle := \sum_{n \in \mathbb{Z}} \varphi(n)$） | ポアソン和公式は自己双対性$\widehat{\Delta_{\mathbb{Z}}} = \Delta_{\mathbb{Z}}$に一致。ラプラシアン$\Delta u$・偏角増分$\Delta_\gamma\arg f$と添字$\mathbb{Z}$で区別する |
| $H(x)$ | ヘビサイド関数（$x \ge 0$で$1$、$x < 0$で$0$） | 本書では$x = 0$での値を$H(0) := 1$とする。超関数$T_H$としては$x = 0$など点値の違いは影響せず$T_H' = \delta_0$。調和数$H_N$・<!--ch:continuation-->[第12章](./chapters/ch12-hankel-continuation-and-trivial-zeros.md)<!--/ch-->のハンケル積分$H(s)$と区別する |
| $\theta(t)$ | ヤコビのテータ関数 $\sum_{n\in\mathbb{Z}} e^{-\pi n^2 t}\ (t>0)$ | リーマンの1859年論文の $\psi(x)$ には新記号を導入せず、$\frac{1}{2}(\theta(x)-1)$ と書く |
| $(g, h)$ | ヴェイユの明示公式における試験関数対 | 上記フーリエ・メリン規約から導出し、別規約を持ち込まない |
| $\Phi(s)$ | ヴェイユの明示公式における試験関数$h \in \mathcal{D}(\mathbb{R})$の双対変換（対数メリン変換）$\int_{-\infty}^\infty h(u)e^{(s - 1/2)u}\,du$ | <!--ch:distributions-weil#thm-21-3-->[第21章](./chapters/ch21-distributions-and-weil-explicit-formula.md#thm-21-3)<!--/ch-->で使用。整関数であり、臨界線上で$\Phi(\frac{1}{2} + it) = \widehat{h}(-\frac{t}{2\pi})$、乗法窓$w_\pm(y) := y^{-1/2}h(\pm\log y)$に対し$\widetilde{w_+}(s) = \Phi(s),\ \widetilde{w_-}(s) = \Phi(1 - s)$ |
| $\widetilde{g}(v)$ | $g \in \mathcal{D}(\mathbb{R})$の共役反転$\overline{g(-v)}$ | <!--ch:distributions-weil-->[第21章](./chapters/ch21-distributions-and-weil-explicit-formula.md)<!--/ch-->のヴェイユ正値性試験関数$h := g \star \widetilde{g}$（問題<!--chnum:distributions-weil-->21<!--/chnum-->.4）で使用。複素変数$s$のメリン変換$\widetilde{f}(s)$とは実変数引数・文脈で区別する |

---

## 8. 代数・代数的整数論・有限体上の曲線（暫定）

該当する章の執筆時に細部を確認・確定する。

| 記号 | 意味（暫定） | 備考 |
| :--- | :--- | :--- |
| $(\mathbb{Z}/q\mathbb{Z})^\times$ | 法$q$の既約剰余類群 | |
| $R^\times$ | 単位的可換環$R$の単元群（乗法逆元をもつ元全体のなす群） | 体$F$では$F^\times = F \setminus \{0\}$、剰余環では$(\mathbb{Z}/q\mathbb{Z})^\times$と整合 |
| $\operatorname{Frac}(R)$ | 整域$R$の分数体（商体） | `\operatorname{Frac}`を用いる（例：$\operatorname{Frac}(\mathbb{Z}) = \mathbb{Q}$、$\operatorname{Frac}(\mathbb{F}_q[T]) = \mathbb{F}_q(T)$） |
| $\operatorname{char}(R)$ | 単位的可換環$R$の標数 | `\operatorname{char}`を用いる。標準準同型$\mathbb{Z} \to R$の核$n\mathbb{Z}$（$n \ge 0$）の生成元$n$ |
| $\mathbb{F}_p$ | 素数$p$に対する位数$p$の素体$\mathbb{Z}/p\mathbb{Z}$ | 有限体$\mathbb{F}_q$（$q = p^n$）の基礎となる素体 |
| $\mathbb{F}_q[T]$ | 有限体$\mathbb{F}_q$係数の1変数多項式環 | 素体上では$\mathbb{F}_p[T]$、剰余環は$\mathbb{F}_p[T]/(f)$と記す |
| $\mathbb{F}_q(T)$ | $\mathbb{F}_q[T]$の分数体（有理関数体） | $\mathbb{F}_q(T) = \operatorname{Frac}(\mathbb{F}_q[T])$ |
| $\deg 0$ | 零多項式の次数（$-\infty$と規約） | $\deg(fg) = \deg f + \deg g$と$\deg(f + g) \le \max(\deg f, \deg g)$を零多項式にも適用する規約 |
| $\nu_P(f)$ | 非零多項式$f \in F[T] \setminus \{0\}$のモニック既約多項式$P$における指数（$P$-進付値） | $f \ne 0$に対して定義（零多項式には用いない）。素因数指数$\nu_p(n)$の多項式版 |
| $\operatorname{ev}_\gamma$ | 代入準同型写像$f(T) \mapsto f(\gamma)$ | `\operatorname{ev}`を用いる。核$\ker(\operatorname{ev}_\gamma)$から最小多項式を定める際に使用 |
| $\operatorname{ord}_{F^\times}(x)$ | 有限体$F$の乗法群$F^\times$における元$x$の位数（$x^m = 1$となる最小の正の整数$m$） | 有理型関数$f$の点$a$における位数$\operatorname{ord}_a(f)$（§2）と区別するため群$F^\times$を添字に付す（文脈が明らかな場合は$\operatorname{ord}(x)$と略記） |
| $N_{F^\times}(d)$ | 乗法群$F^\times$における位数$d$の元の個数$\#\{x \in F^\times : \operatorname{ord}_{F^\times}(x) = d\}$ | 零点計数関数$N(T)$や有理点個数$N_n$と添字$F^\times$で区別する |
| $\varphi_p, \mathrm{Frob}_q$ | 標数$p$の体における$p$乗写像$\varphi_p(x) := x^p$とその$r$回反復（$q = p^r$）である$q$乗写像（フロベニウス写像）$\mathrm{Frob}_q(x) := x^q = \varphi_p^r(x)$ | オイラーのトーシェント関数$\varphi(n)$（§4）とは添字$p$で区別する |
| $\operatorname{Fix}_E(\sigma^m)$ | 拡大体$E$上の自己同型$\sigma$の$m$回反復による固定体$\{x \in E : \sigma^m(x) = x\}$ | 主に$\sigma = \mathrm{Frob}_q$に適用する |
| $\mathcal{O}_q(\alpha), d(\alpha)$ | $\alpha$の$\mathrm{Frob}_q$軌道$\mathcal{O}_q(\alpha) := \{\alpha, \alpha^q, \alpha^{q^2}, \dots\}$および軌道長$d(\alpha) := \#\mathcal{O}_q(\alpha)$ | 漸近記号$O(\cdot)$（§3）・約数個数関数$d(n)$（§4）とは添字・引数で区別する |
| $\mathcal{M}_q, \mathcal{I}_q, I_q(d)$ | $\mathbb{F}_q[T]$のモニック多項式全体$\mathcal{M}_q$、モニック既約多項式全体$\mathcal{I}_q$、それぞれの次数$d$の部分集合$\mathcal{M}_q(d), \mathcal{I}_q(d)$、および既約個数$I_q(d) := \#\mathcal{I}_q(d)$ | 花文字$\mathcal{M}_q(d), \mathcal{I}_q(d)$は集合、通常文字$I_q(d)$は個数として区別する |
| $\mathrm{N}(f)$ | 非零多項式$f \in \mathbb{F}_q[T] \setminus \{0\}$のノルム$q^{\deg f} = \#(\mathbb{F}_q[T]/(f))$ | イデアルノルム$\mathrm{N}\mathfrak{a}$の多項式版。零点計数関数$N(T)$（§5）とは引数で区別する |
| $\Lambda_q(f)$ | $\mathbb{F}_q[T]$のフォン・マンゴルト関数（$f = P^k\ (P \in \mathcal{I}_q,\ k \ge 1)$のとき$\deg P$、それ以外の$f \in \mathcal{M}_q$では$0$） | 整数版$\Lambda(n)$（§4）の多項式版 |
| $\psi_q(n)$ | 次数ちょうど$n$のモニック多項式にわたる和$\sum_{f \in \mathcal{M}_q(n)} \Lambda_q(f)$（$n \in \mathbb{N}$） | 累積和の整数版$\psi(x)$とは異なり次数$n$のみの和（$\psi_q(n) = \sum_{d \mid n} d\,I_q(d) = q^n$） |
| $Z_{\mathbb{F}_q[T]}(u), \zeta_{\mathbb{F}_q[T]}(s)$ | 多項式環$\mathbb{F}_q[T]$のゼータ関数$Z_{\mathbb{F}_q[T]}(u) := \sum_{f \in \mathcal{M}_q} u^{\deg f} = \frac{1}{1 - qu}$（$\lvert u\rvert < q^{-1}$）および$\zeta_{\mathbb{F}_q[T]}(s) := \sum_{f \in \mathcal{M}_q} \mathrm{N}(f)^{-s} = Z_{\mathbb{F}_q[T]}(q^{-s})$（$\operatorname{Re}(s) > 1$） | それぞれ有理関数・全平面上の有理型関数へ接続される |
| $Z_{\mathbb{P}^1}(u), \widehat{\zeta}_{\mathbb{F}_q(T)}(s), \xi_{\mathbb{F}_q(T)}(s)$ | 無限遠点の局所因子$(1 - u)^{-1}$（$u = q^{-s}$で$(1 - q^{-s})^{-1}$）を含めたゼータ関数$Z_{\mathbb{P}^1}(u) := (1 - u)^{-1}Z_{\mathbb{F}_q[T]}(u)$、$\widehat{\zeta}_{\mathbb{F}_q(T)}(s) := (1 - q^{-s})^{-1}\zeta_{\mathbb{F}_q[T]}(s) = Z_{\mathbb{P}^1}(q^{-s})$、および完備化$\xi_{\mathbb{F}_q(T)}(s) := q^{-s}\widehat{\zeta}_{\mathbb{F}_q(T)}(s)$ | $\xi_{\mathbb{F}_q(T)}(1 - s) = \xi_{\mathbb{F}_q(T)}(s)$を満たす。フーリエ変換$\widehat{f}$とは文脈で区別する |
| $\nu_P(R), \nu_\infty(R)$ | 非零有理関数$R = f/g \in \mathbb{F}_q(T)^\times$（$f, g \in \mathbb{F}_q[T] \setminus \{0\}$）に対する有限素点$P \in \mathcal{I}_q$の付値$\nu_P(R) := \nu_P(f) - \nu_P(g)$および無限遠付値$\nu_\infty(R) := \deg g - \deg f$ | 上記$\nu_P(f)$を有理関数体へ拡張した定義 |
| $K, \mathcal{O}_K$ | 代数体およびその整数環 | |
| $m_\alpha(X)$ | 代数的数$\alpha$の$\mathbb{Q}$係数モニック最小多項式 | |
| $\operatorname{Tr}_{K/\mathbb{Q}}(\alpha), \mathrm{N}_{K/\mathbb{Q}}(\alpha)$ | $\alpha \in K$の乗法写像$x \mapsto \alpha x$のトレースおよびノルム（行列式） | 元のノルム$\mathrm{N}_{K/\mathbb{Q}}(\alpha)$は符号つき。イデアルの絶対ノルム$\mathrm{N}\mathfrak{a}$とは区別する |
| $\operatorname{disc}(v_1, \dots, v_n)$ | $v_1, \dots, v_n \in K$に対するトレース対のグラム行列の行列式$\det\bigl(\operatorname{Tr}_{K/\mathbb{Q}}(v_i v_j)\bigr)$ | |
| $d_K$ | 代数体$K$の判別式（体判別式） | $\mathcal{O}_K$の整基底$\omega_1, \dots, \omega_n$に対する$\operatorname{disc}(\omega_1, \dots, \omega_n)$ |
| $D, \Delta$ | 2次体$\mathbb{Q}(\sqrt{D})$を定める無平方整数$D \ne 0, 1$および基本判別式$\Delta = d_K$ | <!--ch:number-fields-->[第42章](./chapters/ch42-number-fields-and-inert-primes.md)<!--/ch-->で導入。$D \equiv 1 \pmod 4$では$\Delta = D$、$D \equiv 2, 3 \pmod 4$では$\Delta = 4D$として$D$と$\Delta$を区別する。ステパノフ法の次数上界$D$（<!--ch:stepanov-->[第34章](./chapters/ch34-stepanov-method-proof.md)<!--/ch-->内限定）やラプラシアン$\Delta u$（§2）とは文脈で区別する |
| $\mathfrak{p}, \mathfrak{a}$ | $\mathcal{O}_K$の素イデアルおよび整イデアル | |
| $\mathfrak{p}^{-1}$ | 非零素イデアル$\mathfrak{p} \subseteq \mathcal{O}_K$の逆イデアル$\{x \in K : x\mathfrak{p} \subseteq \mathcal{O}_K\}$ | <!--ch:number-fields-->[第42章](./chapters/ch42-number-fields-and-inert-primes.md)<!--/ch-->の素イデアル一意分解の証明で使用 |
| $\mathrm{N}\mathfrak{a}, \mathrm{N}(\mathfrak{a})$ | 非零整イデアル$\mathfrak{a} \subseteq \mathcal{O}_K$の絶対ノルム$\#(\mathcal{O}_K/\mathfrak{a})$ | `\mathrm{N}`を使用（$\mathrm{N}(\mathfrak{a})$とも記す）。単項イデアルでは$\mathrm{N}(\alpha\mathcal{O}_K) = \lvert\mathrm{N}_{K/\mathbb{Q}}(\alpha)\rvert$（$\alpha \in \mathcal{O}_K \setminus \{0\}$） |
| $e(\mathfrak{p}/p), f(\mathfrak{p}/p), g$ | 有理素数$p$の上にある素イデアル$\mathfrak{p} \mid p\mathcal{O}_K$の分岐指数・剰余次数、および$p\mathcal{O}_K$に現れる相異なる素イデアルの個数 | 基本等式$\sum_{i=1}^g e(\mathfrak{p}_i/p)f(\mathfrak{p}_i/p) = [K:\mathbb{Q}]$を満たす。滑らかな射影曲線の種数$g$やステパノフ法の$e = (q - 1)/2$とは文脈で区別する |
| $e(\mathfrak{P}/\mathfrak{p}), f(\mathfrak{P}/\mathfrak{p}), \kappa(\mathfrak{p})$ | 拡大$E/F$における非零素イデアル$\mathfrak{p} \subseteq \mathcal{O}_F$の上にある素イデアル$\mathfrak{P} \mid \mathfrak{p}\mathcal{O}_E$の相対分岐指数・相対剰余次数、および剰余体$\kappa(\mathfrak{p}) := \mathcal{O}_F/\mathfrak{p}$ | 整関数の位数$\kappa(f)$（§2）とは引数・文脈で区別する |
| $\tau_E, E^+$ | CM体$E$の内在的複素共役$\tau_E$と、その固定体$E^+$（$E$の最大総実部分体） | すべての埋め込み$\sigma\colon E\to\mathbb{C}$に対し$\sigma(\tau_E x)=\overline{\sigma(x)}$を満たす対合。上半平面の変数$\tau \in \mathbb{H}$（§2）とは添字$E$で区別する |
| $\zeta_K(s)$ | 代数体$K$のデデキントゼータ関数$\sum_{\mathfrak{a} \ne 0} (\mathrm{N}\mathfrak{a})^{-s}$（非零整イデアルの絶対ノルムによる和） | $\operatorname{Re}(s) > 1$での定義・オイラー積とその有理型接続。曲線の合同ゼータ$\zeta_C(s)$や多項式環ゼータ$\zeta_{\mathbb{F}_q[T]}(s)$とは添字で区別する |
| $\psi_{\mathrm{H}}, \mathfrak{m}, \mathfrak{f}$ | 一般の数体$K$上のユニタリなヘッケ量指標$\psi_{\mathrm{H}}$と、その法イデアル$\mathfrak{m}$および導手イデアル$\mathfrak{f}$ | チェビシェフ関数$\psi(x)$（§4）とは添字$\mathrm{H}$で区別する |
| $\psi_\infty$ | ヘッケ量指標$\psi_{\mathrm{H}}$の無限型（アルキメデス素点での連続準同型成分） | イデール類指標$\chi$の無限成分とは逆数規約$\chi_\infty = \psi_\infty^{-1}$を用いる |
| $\Gamma_{\mathbb{R}}(s), \Gamma_{\mathbb{C}}(s)$ | 実素点・複素素点の二種の局所因子$\Gamma_{\mathbb{R}}(s) := \pi^{-s/2}\Gamma(s/2)$、$\Gamma_{\mathbb{C}}(s) := 2(2\pi)^{-s}\Gamma(s)$ | ヘッケ$L$関数の完備化に用いる |
| $L(s, \psi_{\mathrm{H}})$ | 一般の数体$K$上のユニタリなヘッケ量指標$\psi_{\mathrm{H}}$に付随するヘッケ$L$関数 | $\operatorname{Re}(s) > 1$での定義・オイラー積と有理型接続。完備化には判別式と導手の冪を含めない規約を用いる |
| $e(1/m)$ | $1$の原始$m$乗根 $e^{2\pi i/m}$ | ゼータ関数との衝突を避け **$\zeta_m$ は使わない** |
| $\boldsymbol{\mu}_m$ | $1$の$m$乗根全体のなす巡回群 | 太字 `\boldsymbol{\mu}_m` |
| $K_m, \Phi_m(T)$ | 第$m$円分体$K_m := \mathbb{Q}(e(1/m))$および第$m$円分多項式$\Phi_m(T)$ | ヴェイユ明示公式の双対変換$\Phi(s)$（§7）とは添字$m$と変数$T$で区別する |
| $C/\mathbb{F}_q$ | 有限体$\mathbb{F}_q$上の滑らかな射影曲線 | とくに奇標数で無平方非定数多項式$f(x) \in \mathbb{F}_q[x]$が定める$y^2 = f(x)$の滑らかな射影モデル |
| $N_n$ | 滑らかな射影曲線$C$の拡大体$\mathbb{F}_{q^n}$上の有理点の個数 $\#C(\mathbb{F}_{q^n})$ | $N_n = N_n^{\mathrm{aff}} + N_n^\infty$（$n \in \mathbb{N}$）。零点計数関数$N(T)$や$N_{F^\times}(d)$とは添字$n$で区別する |
| $N_n^{\mathrm{aff}}, N_n^\infty$ | アフィン曲線$y^2 = f(x)$上の$\mathbb{F}_{q^n}$-有理点個数$N_n^{\mathrm{aff}}$および滑らかな射影モデル$C$の$\mathbb{F}_{q^n}$-有理な無限遠点の個数$N_n^\infty$ | $N_n = N_n^{\mathrm{aff}} + N_n^\infty$としてアフィン部と無限遠点を分離して扱う |
| $g$ | 滑らかな射影曲線$C$の種数 | 奇標数における無平方非定数$f$（$d = \deg f \ge 1$）の$y^2 = f(x)$では$g = \lfloor (d - 1)/2\rfloor$。素イデアル分解の個数$g$とは文脈で区別する |
| $Z(C, u), \zeta_C(s)$ | 滑らかな射影曲線$C/\mathbb{F}_q$の合同ゼータ関数 $Z(C, u) := \exp\left(\sum_{n=1}^\infty \frac{N_n}{n}u^n\right)$ および $\zeta_C(s) := Z(C, q^{-s})$ | $u = q^{-s}$により$\operatorname{Re}(s) = \frac{1}{2}$が$\lvert u\rvert = q^{-1/2}$に対応する。数体のデデキントゼータ$\zeta_K(s)$とは添字で区別する |
| $P(u), \alpha_1, \dots, \alpha_{2g}$ | 滑らかな射影幾何学的既約曲線$C/\mathbb{F}_q$の$Z(C, u) = \frac{P(u)}{(1 - u)(1 - qu)}$における分子多項式$P(u) = \prod_{j=1}^{2g}(1 - \alpha_j u) \in \mathbb{Z}[u]$（$\deg P = 2g,\ P(0) = 1$）および逆根$\alpha_1, \dots, \alpha_{2g} \in \mathbb{C}$ | $N_n = q^n + 1 - \sum_{j=1}^{2g}\alpha_j^n$を満たし、曲線版RHはすべての$j$で$\lvert\alpha_j\rvert = \sqrt{q}$ |
| $\chi_2, \chi_{2,n}$ | 奇素数冪$q$に対する$\mathbb{F}_q, \mathbb{F}_{q^n}$の整数値二次指標（$0$では$0$、非零平方元で$1$、非平方元で$-1$） | $\chi_{2,1} = \chi_2$。有限体上の記号であり、ディリクレ2次指標$\chi_\Delta$や法$3, 4$の略記$\chi_3, \chi_4$（§6）とは区別する |
| $S_n(f)$ | 二次指標和 $\sum_{x \in \mathbb{F}_{q^n}} \chi_{2,n}(f(x))$ | $N_n^{\mathrm{aff}} = q^n + S_n(f)$（とくに$N_1^{\mathrm{aff}} = q + S_1(f)$）。部分和$S_N$（§2）とは引数で区別する |
| $R_0, R_+, R_-$ | 基礎体$\mathbb{F}_q$上で$\chi_2(f(x))$がそれぞれ$0, +1, -1$となる$x \in \mathbb{F}_q$の個数 | $R_0 + R_+ + R_- = q$、$S_1(f) = R_+ - R_-$ |
| $D^{(k)}$ | ハッセ（Hasse）微分作用素 $D^{(k)}F(X) := [T^k]F(X + T)$ | $k \ge p$でも非零になり得る。ステパノフ法で使用 |
| $U_k(X), e$ | 奇素数冪$q$に対する$e := (q - 1)/2$および非定数多項式$f \in \mathbb{F}_q[X]$に対する$U_k(X) := f^k D^{(k)}(f^e)/f^e$ | ハッセ微分の次数評価およびステパノフ法で使用 |
| $m, a, b$ | ステパノフ法の補助多項式パラメータ（重複度$m$および$X, X^q$の次数上限パラメータ$a, b$） | <!--ch:quadratic-twists-auxiliary,stepanov-->[第33章](./chapters/ch33-quadratic-twists-and-auxiliary-polynomials.md)・[第34章](./chapters/ch34-stepanov-method-proof.md)<!--/ch-->内限定。$q \ge 9$での推奨選択は$m = \lfloor\sqrt{q}\rfloor,\ a = e = (q - 1)/2,\ b = \lceil m/2\rceil + 2d + 2$ |
| $U, E$ | 補助多項式構成の未知数の個数$U = 2ab$および線形方程式数の上限$E = m(a + b - 1) + (d - 1)m(m - 1)/2$ | <!--ch:quadratic-twists-auxiliary,stepanov-->[第33章](./chapters/ch33-quadratic-twists-and-auxiliary-polynomials.md)・[第34章](./chapters/ch34-stepanov-method-proof.md)<!--/ch-->内限定。多項式$U_k(X)$とは添字・引数で区別する |
| $N_+, N_-, Z$ | $N_\pm := R_\pm,\ Z := R_0$（$\chi_2(f(x))$が$\pm 1, 0$となる$x \in \mathbb{F}_q$の個数） | <!--ch:quadratic-twists-auxiliary,stepanov-->[第33章](./chapters/ch33-quadratic-twists-and-auxiliary-polynomials.md)・[第34章](./chapters/ch34-stepanov-method-proof.md)<!--/ch-->内限定。有理点個数$N_n$や合同ゼータ関数$Z(C, u)$とは添字・引数の有無で区別する |
| $D, B$ | ステパノフ法における補助多項式の次数上界$D := a - 1 + q(b - 1) + ed$および指標和の上界$B := 2\lfloor D/m\rfloor - q + d$ | <!--ch:stepanov-->[第34章](./chapters/ch34-stepanov-method-proof.md)<!--/ch-->内限定。奇素数冪$q$、無平方・非定数$f$、$a, b, m \in \mathbb{N}$、$a = e = (q - 1)/2$、$m \le q$、$U > E$の場合の上界。ベルヌーイ数$B_n$・メルテンス定数$B_{\mathrm{M}}$・ハッセ微分$D^{(k)}$と区別する |

---

## 9. 保型形式・テータ対応

| 記号 | 定義・意味 | 備考 |
| :--- | :--- | :--- |
| $B$ | 実（または$\mathbb{Q}$-）ベクトル空間$V$上の対称双線形形式$B(x, y)$ | 格子の長さ・体積・テータ級数では正定値を課す。グラム行列$G_B := \bigl(B(v_i, v_j)\bigr)$は基底変換$P$で$P^{\mathsf{T}} G_B P$と合同変換される（$B_n$（§5）・$B_{\mathrm{M}}$（§2）等と区別） |
| $Q$ | 対称双線形形式$B$に付随する二次形式$Q(x) := \frac{1}{2}B(x, x)$ | 極化公式$B(x, y) = Q(x + y) - Q(x) - Q(y)$。$\mathbb{R}^n$の標準計量では$Q(x) = \frac{1}{2}\lVert x\rVert^2$。CM体$E$（$F = E^+$）上の$B = \operatorname{Tr}_{E/\mathbb{Q}} h$では$Q(x) = \operatorname{Tr}_{F/\mathbb{Q}} h(x, x)$、別の例として$\mathbb{C}/\mathbb{R}$の$B = 2\operatorname{Re} h$では$Q(x) = h(x, x)$ |
| $L, \operatorname{vol}(L)$ | 満階数格子$L \subset V$と、正定値対称双線形形式$B$に関する体積（共体積）$\operatorname{vol}(L) := \operatorname{vol}_B(V/L)$ | $\mathbb{Z}$-基底$v_1, \dots, v_n$のグラム行列$G_B = \bigl(B(v_i, v_j)\bigr)$に対し$\operatorname{vol}(L) = \sqrt{\det G_B}$（$\mathbb{Z}$-基底間で不変）。$L$関数（§6, §8）等と区別する |
| $L^\vee$ | 正定値実格子$(L, B)$の$\mathbb{Z}$-双対格子$\{y \in V : B(x, y) \in \mathbb{Z}\ (\forall x \in L)\}$ | $\operatorname{vol}(L^\vee) = \operatorname{vol}(L)^{-1}$。エルミート格子で2種の双対を区別するときだけ$L^{\vee,H}, L^{\vee,\mathrm{Tr}}$を用いる |
| $\theta_L(\tau)$ | 正定値格子$(L, Q)$に付随するテータ級数$\sum_{x \in L} e(Q(x)\tau) = \sum_{x \in L} e^{\pi i B(x, x)\tau}$（$\tau \in \mathbb{H}$） | $\mathbb{Z}$上のユークリッド標準計量（$Q(n) = n^2/2$）では$\tau = it$でヤコビのテータ関数$\theta(t)$（§7）に一致する |
| $\mathbb{H}$ | 上半平面$\{\tau \in \mathbb{C} : \operatorname{Im}(\tau) > 0\}$ | 座標は$\tau = x + iy$（$x \in \mathbb{R},\ y > 0$）、不変測度は$\frac{dx\,dy}{y^2}$ |
| $\mathrm{SL}_2(\mathbb{Z}), \mathrm{PSL}_2(\mathbb{Z})$ | $2$次特殊線形群およびモジュラー群$\mathrm{PSL}_2(\mathbb{Z}) := \mathrm{SL}_2(\mathbb{Z})/\{\pm I\}$ | $\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$が一次分数変換$\gamma\tau = \frac{a\tau + b}{c\tau + d}$で$\mathbb{H}$に作用する |
| $S, T$ | $\mathrm{SL}_2(\mathbb{Z})$の生成元$S := \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix},\ T := \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ | $\mathbb{H}$上に$S\tau = -1/\tau,\ T\tau = \tau + 1$で作用する。偏角変動項$S(T)$（§5）や部分和$S_N$（§2）と区別する |
| $\Gamma_\infty$ | 無限遠尖点の安定化部分群$\left\{\pm\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix} : n \in \mathbb{Z}\right\} \subset \mathrm{SL}_2(\mathbb{Z})$ | 符号$-I$を含む規約。ガンマ関数$\Gamma(s)$（§5）や格子の安定化群$\Gamma_i$と添字で区別する |
| $u = e(\tau)$ | 無限遠尖点における局所座標$u := e(\tau) = e^{2\pi i\tau}$（$\tau \in \mathbb{H}$で$0 < \lvert u\rvert < 1$） | 指標の法（素数・合成数）や有限体位数$q$（§1, §6, §8）との衝突を避け、$q$ではなく$u$を用いる。合同ゼータ関数の変数$u = q^{-s}$（§8）とは文脈で区別する |
| $e(n\tau)$ | フーリエ展開（いわゆる$q$-展開）の基底$e^{2\pi i n\tau} = u^n$ | 指標の法や有限体位数$q$（§1, §6, §8）との衝突を避け、変数としての$q = e^{2\pi i\tau}$は使わない |
| $M_k, S_k$ | 重さ$k$のモジュラー形式空間および尖点形式（カスプ形式）空間 | $M_k$は$\mathbb{H}$上で正則、任意の$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathrm{SL}_2(\mathbb{Z})$に対し$f(\gamma\tau) = (c\tau + d)^k f(\tau)$を満たし無限遠で正則な関数の空間。$S_k$はさらに定数項が$0$の形式。$S_N$（§2）等と区別する |
| $G_k, E_k$ | 偶数$k \ge 4$に対するアイゼンシュタイン級数$G_k(\tau) := \sum_{(a, b) \in \mathbb{Z}^2 \setminus \{(0, 0)\}}(a\tau + b)^{-k}$と正規化版$E_k(\tau) := G_k(\tau)/(2\zeta(k))$ | 定数項$1$の正規化。$E_8(\tau)$は格子$E_8$と区別する |
| $\Delta$ | 重さ$12$の判別式関数$\Delta(\tau) := \frac{E_4(\tau)^3 - E_6(\tau)^2}{1728} = u - 24u^2 + \cdots \in S_{12}$ | 基本判別式$\Delta$（§6, §8）やラプラシアン$\Delta u$（§2）等と区別する |
| $v_\infty$ | 非零モジュラー形式の無限遠尖点における零点位数（$f(\tau) = \sum_{n \ge 0} a_n u^n$で$a_n \ne 0$となる最小の$n \in \mathbb{Z}_{\ge 0}$） | $f \in M_k \setminus \{0\}$に対し$f \in S_k \iff v_\infty(f) \ge 1$。有理関数体の無限遠付値$\nu_\infty(R)$（§8）と区別する |
| $\langle f, g\rangle_k$ | $f, g \in S_k$に対する重さ$k$のピーターソン内積$\int_{\mathrm{PSL}_2(\mathbb{Z})\backslash\mathbb{H}} \overline{f(\tau)}g(\tau)y^k\,\frac{dx\,dy}{y^2}$（$\tau = x + iy$） | **第2変数線形**（随伴$T^*$も$\langle T^* f, g\rangle_k = \langle f, Tg\rangle_k$で定める）。超関数の作用$\langle T, \varphi\rangle$（§7）等と区別する |
| $P_m$ | 偶数$k \ge 4$・$m \in \mathbb{N}$に対する第$m$ポアンカレ級数$P_m(\tau) := \sum_{\gamma \in \Gamma_\infty\backslash\mathrm{SL}_2(\mathbb{Z})}(c\tau + d)^{-k}e(m\gamma\tau) \in S_k$ | 任意の$f(\tau) = \sum_{n=1}^\infty a_n(f)e(n\tau) \in S_k$に対し$\langle P_m, f\rangle_k = \frac{\Gamma(k - 1)}{(4\pi m)^{k - 1}}a_m(f)$でフーリエ係数を取り出す。分子多項式$P(u)$（§8）や部分積$P_N(z)$（§2）と区別する |
| $h, B = \operatorname{Tr}_{E/\mathbb{Q}} h$ | CM体$E$（複素共役$\tau_E$、最大総実部分体$F = E^+$）上のエルミート形式$h$と、付随するトレース$\mathbb{Q}$-双線形形式$B(x, y) := \operatorname{Tr}_{E/\mathbb{Q}} h(x, y)$（実化により実双線形） | $h$は**第2変数線形**（$h(\alpha x, \beta y) = \tau_E(\alpha)\beta\,h(x, y)$）で随伴$T^*$も$h(T^* x, y) = h(x, Ty)$とする。別の例として$\mathbb{C}/\mathbb{R}$では$B = 2\operatorname{Re} h$。試験関数$h$（§7）と区別する |
| $L^{\vee,H}, L^{\vee,\mathrm{Tr}}$ | エルミート格子$L \subset V$（$\mathcal{O}_E$-格子）のエルミート双対$L^{\vee,H} := \{y \in V : h(L, y) \subseteq \mathcal{O}_E\}$と、$B = \operatorname{Tr}_{E/\mathbb{Q}} h$に関するトレース双対$L^{\vee,\mathrm{Tr}} := \{y \in V : \operatorname{Tr}_{E/\mathbb{Q}} h(L, y) \subseteq \mathbb{Z}\}$ | $L^{\vee,\mathrm{Tr}}$は$B$に関する$\mathbb{Z}$-双対$L^\vee$に一致する。例えば$L = \mathbb{Z}[i]$・$h(x, y) = \overline{x}y$では順に$L^{\vee,H} = \mathbb{Z}[i]$、$L^{\vee,\mathrm{Tr}} = \frac{1}{2}\mathbb{Z}[i]$となる |
| $\mathbb{Z}_p, \mathbb{Q}_p, \mathbb{Z}_{(p)}$ | 素数$p$に対する$p$進整数環$\mathbb{Z}_p$、その分数体$\mathbb{Q}_p$、および$p$と互いに素な分母の有理数全体$\mathbb{Z}_{(p)} := \mathbb{Q} \cap \mathbb{Z}_p$ | エルミート格子の局所化と素数冪の合同条件で使用 |
| $\mathcal{D}_{E/\mathbb{Q}}^{-1}$ | CM体$E/\mathbb{Q}$の逆差イデアル$\{x \in E : \operatorname{Tr}_{E/\mathbb{Q}}(x\mathcal{O}_E) \subseteq \mathbb{Z}\}$ | トレース積による$\mathcal{O}_E$の双対分数イデアル。エルミート双対$L^{\vee,H}$とトレース双対$L^{\vee,\mathrm{Tr}}$のずれを記述する |
| $\operatorname{Gen}(L_0), \operatorname{Aut}(L)$ | 基準エルミート格子$L_0 \subset V$の属$\operatorname{Gen}(L_0)$（全素数で局所同型な格子全体）および格子$L$の自己同型群$\operatorname{Aut}(L)$ | 属は格子全体の集合であり、類はさらに大域等長で割って得る。総正定値エルミート格子では$\operatorname{Aut}(L)$は有限群 |
| $X(L_0; N), \operatorname{Aut}(L, \eta)$ | 合同レベル$N$付きエルミート格子$(L, \eta)$（同型$\eta\colon L/NL \xrightarrow{\sim} L_0/NL_0$付き）の大域等長類$X(L_0; N)$および安定化群$\operatorname{Aut}(L, \eta)$ | エルミート格子の合同条件で用いる。$\eta$の向きは$L/NL \to L_0/NL_0$。すべてが局所同型から得られるとは仮定しないため、下の二重剰余類$X$とは区別する |
| $G = \mathrm{U}(V), \mathrm{U}(n)$ | エルミート空間$(V, h)$の$F$上のユニタリ群（$\mathbb{C}^n$の標準空間では$\mathrm{U}(n)$） | CM体$E$の最大総実部分体$F = E^+$上の群。一般には不定値$\mathrm{U}(p, q)$も含むが、本書では主に$F$の全無限素点でコンパクトとなる総正定値の場合を扱う |
| $K \subseteq K_0$ | 有限アデール群$G(\mathbb{A}_{F,f})$の基準開コンパクト部分群$K_0$内の開部分群（レベル） | $\operatorname{vol}(K_0) = 1$と正規化し、$\operatorname{vol}(K) = [K_0 : K]^{-1}$とする（一般の開コンパクト部分群$K$では$\operatorname{vol}(K) = [K : K \cap K_0]/[K_0 : K \cap K_0]$）。代数体$K$（§8）と区別する |
| $X_K$（略記$X$） | 固定レベル$K$に対する二重剰余類集合$G(F)\backslash G(\mathbb{A}_{F,f})/K$（レベル構造込みの類） | 総正定値性により有限集合となる。多項式変数$X$（§8）と区別する |
| $W$ | コンパクトな無限成分の有限次元ユニタリ表現空間（代数的保型形式の重み・係数空間） | 不変エルミート内積$\langle \cdot, \cdot\rangle_W$は**第2変数線形**。$W_\rho(x)$（§5）と区別する |
| $M(K, W), M^\infty(W)$ | レベル$K$での代数的保型形式の空間$M(K, W) := \{f\colon G(\mathbb{A}_{F,f}) \to W : f(\gamma g k) = \rho(\gamma)f(g)\ (\gamma \in G(F),\ g \in G(\mathbb{A}_{F,f}),\ k \in K)\}$と、滑らかな形式の空間$M^\infty(W) = \bigcup_K M(K, W)$ | $\rho$は$W$上の表現（$G(F)$の作用）、和集合は開コンパクト部分群$K \subset G(\mathbb{A}_{F,f})$全体を動く。モジュラー形式空間$M_k$やメルテンス関数$M(x)$（§4）と区別する |
| $x_i, g_i, \Gamma_i, W^{\Gamma_i}$ | 類$x_i = G(F)g_i K \in X_K$の代表$g_i \in G(\mathbb{A}_{F,f})$に対する代表点$g_i K$のレベルを保つ有限安定化群$\Gamma_i := G(F) \cap g_i K g_i^{-1}$と不変部分空間$W^{\Gamma_i} := \{w \in W : \gamma w = w\ (\forall \gamma \in \Gamma_i)\}$ | 固定レベル$K$・重み$W$の代数的保型形式の空間$M(K, W)$は$\bigoplus_{x_i \in X_K} W^{\Gamma_i}$と同型。$\Gamma(s)$（§5）・$\Gamma_\infty$等と区別する |
| $\langle f, g\rangle_K$ | 固定レベル$K$の質量内積$\operatorname{vol}(K)\sum_{x_i \in X_K} \frac{1}{\#\Gamma_i}\langle f(g_i), g(g_i)\rangle_W$ | **第2変数線形**（自明重み$W = \mathbb{C}$では$\operatorname{vol}(K)\sum_{x_i \in X_K} \frac{1}{\#\Gamma_i}\overline{f(g_i)}g(g_i)$、随伴$T^*$も$\langle T^* f, g\rangle_K = \langle f, Tg\rangle_K$）。$\langle f, g\rangle_k$等と区別する |
| $\mathbf{e}$ | 加法的指標（太字） | テータ対応の文脈で使用。標準指数関数$e(x) = e^{2\pi i x}$（§2）と区別する |
| $\omega$ | ヴェイユ表現 | 素因子個数$\omega(n)$（§4）と文脈で区別する |
| $P = (q_0, d)$ | 補助組（$18480 \mid q_0$、素数$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$） | 分子多項式$P(u)$（§8）・部分積$P_N(z)$（§2）・ポアンカレ級数$P_m$と区別する |
| $K, E, q_1$ | 補助組$P = (q_0, d)$に対する虚$2$次体$K := \mathbb{Q}(\sqrt{-d})$（固定埋め込み$\iota_K(\sqrt{-d}) := i\sqrt{d}$）、スケール法$q_1 := 3\ell_0 2^s q_0$（$\ell_0 := 3^{\lfloor\log_3 s\rfloor + 4}$）、および円分CM体$E := K(e(1/q_1))$ | 一般の代数体$K$・方程式数上限$E$（§8）やレベル開コンパクト部分群$K \subseteq K_0$とは文脈で区別する |
| $\Phi$ | $K$への制限が$\iota_K$に一致する$E$の複素埋め込み全体がなすCM型（$\sigma_\tau(e(1/q_1)) = e(\tau/q_1)$により$(\mathbb{Z}/q_1\mathbb{Z})^\times$と同一視、$\#\Phi = \varphi(q_1)$） | ヴェイユ明示公式の双対変換$\Phi(s)$（§7）・円分多項式$\Phi_m(T)$（§8）とは引数・添字と文脈で区別する。添字$\tau \in (\mathbb{Z}/q_1\mathbb{Z})^\times$は上半平面の変数$\tau \in \mathbb{H}$（§2）と文脈で区別する |
| $\Theta_f(z)$ | $E$上の標準エルミート空間$V$のテストベクトル$f$に対する整テータ関数$\theta\bigl(\varrho(z)f\bigr)\exp\bigl(\frac{\lVert z\rVert^2}{2}\bigr)$（$z \in \mathbb{C}^{\Phi \times \{1, \dots, n\}}$） | 非自明零点実部の上限$\Theta$（§5）とは添字$f$と引数$z$で区別する |
| $J$ | CM周期$\Omega_0 \in \mathbb{C}^\times$から定める変数の正規化周期尺度$J := \mathrm{periodFactor}\cdot\frac{\sqrt{2\pi/\sqrt{d}}}{\Omega_0} \in \mathbb{C}^\times$ | $\lvert J\rvert^2 = \frac{1}{\Omega}$を満たす（CM周期$\Omega_0$と$\Omega$は別） |
| $\Omega$ | 正の実数$\exp\bigl(\gamma_{\mathrm{E}} - \operatorname{Re}\frac{L'(1, \chi_{-d})}{L(1, \chi_{-d})}\bigr)\cdot\frac{2\pi}{\mathrm{rd}_E}$ | $\lvert J\rvert^2 = \frac{1}{\Omega}$に現れる定数。穿孔右半平面$\Omega_+$（§2）・漸近記号$\Omega(\cdot)$（§3）・素因子個数$\Omega(n)$（§4）・CM周期$\Omega_0$と区別する |
| $\mathrm{rd}_E$ | 数体$E$の根判別式$\lvert d_E\rvert^{1/[E:\mathbb{Q}]} > 0$ | 体判別式$d_E$（§8）の次数乗根 |
| $\mathbb{C}_p, \mathcal{O}_{\mathbb{C}_p}$ | $\mathbb{Q}_p$の代数閉包$\overline{\mathbb{Q}_p}$の完備化$\mathbb{C}_p$と、$p$整な元全体のなす部分環$\mathcal{O}_{\mathbb{C}_p} := \{x \in \mathbb{C}_p : v_p(x) \ge 0\}$ | $\mathbb{Z}_p, \mathbb{Q}_p$の拡張先。代数体の整数環$\mathcal{O}_K$（§8）とは添字で区別する |
| $\iota_p$ | 各素数$p$ごとに固定する単位的環準同型$\iota_p\colon \mathbb{C} \to \mathbb{C}_p$（形式べき級数には係数ごとに作用して$\iota_p G \in \mathbb{C}_p[[z]]$を与える） | 連続写像ではない代数的埋め込み。複素埋め込み$\iota_K$とは添字で区別する |
| $v_p, \lvert x\rvert_p$ | $\mathbb{C}_p$上の正規化加法付値$v_p\colon \mathbb{C}_p \to \mathbb{R} \cup \{+\infty\}$（$v_p(p) = 1,\ v_p(0) = +\infty$）および$p$進絶対値$\lvert x\rvert_p := p^{-v_p(x)}$（$\lvert 0\rvert_p := 0$） | 自然数の素因数指数$\nu_p(n)$（§1）の拡張であり、$x\ne0$のとき$v_p(x)$は有理数、$\lvert x\rvert_p$は正の実数となる。無限遠零点位数$v_\infty$と添字で区別する |
| $R_p$ | $\iota_p$の引き戻しによる$\mathbb{C}$の部分環$\{z \in \mathbb{C} : \lvert\iota_p(z)\rvert_p \le 1\} = \iota_p^{-1}(\mathcal{O}_{\mathbb{C}_p})$ | リーマンの近似関数$R(x)$（§4）・二次ひねり残差$R_q(x)$（§6）・有限体の個数$R_0, R_\pm$（§8）とは添字$p$と文脈で区別する |
| $\partial^\nu, \bigl(Q(\partial)F\bigr)(0), F_{f, cJ}$ | 多重添字$\nu = (\nu_j)_{j \in I} \in \mathbb{Z}_{\ge 0}^I$に対する偏微分作用素$\partial^\nu := \prod_{j \in I}(\partial/\partial z_j)^{\nu_j}$、多項式$Q \in \mathbb{C}_p[z]$による原点微分評価$\bigl(Q(\partial)F\bigr)(0)$、および$\iota_p$で移した正規化CMテータ展開級数$F_{f, cJ}(z) := \iota_p\bigl(V.\mathrm{jetSeries}\ (cJ)\ f\bigr)(z)$ | 多重添字の次数は$\lvert\nu\rvert := \sum_j \nu_j$、階乗は$\nu! := \prod_j \nu_j!$。二次形式$Q$とは引数・文脈で区別する |
| $-p^e\tau, \Gamma_e(z), \mathcal{E}_p, \varpi$ | 非分解素数$p$（$p \nmid q_1$）に対する$\tau \in \Phi$の相手座標$-p^e\tau \in \Phi$、結合多項式$\Gamma_e(z) := \sum_{\tau \in \Phi}\sum_{i=1}^n z_{\tau, i}^{p^e}\, z_{-p^e\tau, i}$、CM正規形の指数集合$\mathcal{E}_p$（不活性で$2\mathbb{Z}_{\ge 0} + 1$、分岐$p = d$で$\mathbb{Z}_{\ge 0}$）、および正規形スケール$\varpi \in \mathbb{C}_p^\times$ | ガンマ関数$\Gamma(s)$（§5）・安定化群$\Gamma_\infty, \Gamma_i$とは添字$e$と引数$z$で区別する。不活性では$v_p(\varpi) = \frac{1}{p^2 - 1}$、分岐では$v_d(\varpi) = \frac{1}{2(d - 1)}$ |
| $\ell_0, D_s, q_1^{(\ell)}, q_2$ | $s \in \mathbb{N}$に対する$\ell_0 := 3^{\lfloor\log_3 s\rfloor + 4}$、$D_s := 3\ell_0 2^s$（$q_1 = D_s q_0$）、素数$\ell$に対する$\ell$冪除去法$q_1^{(\ell)} := q_1 / \ell^{\nu_\ell(q_1)}$、および素数窓法$q_2 := (q_0 d)^{s + 6}$ | <!--ch:behrend-iwasawa-tower-->[第51章](./chapters/ch51-behrend-sphere-and-iwasawa-tower.md)<!--/ch-->のレベル尺度（$q_1$は本節のCM体の項を参照）。以下の第51章の記号で既出と重なるものは添字・文脈で区別 |
| $\Phi_\pm, g, T, L$ | 還元$\Phi \to (\mathbb{Z}/q_0\mathbb{Z})^\times$の$\pm 1$繊維$\Phi_\pm := \{\sigma \in \Phi : \sigma \equiv \pm 1 \pmod{q_0}\}$、元$g := 1 + 3\ell_0 q_0 \in \Phi_+$（乗法位数$2^s$）、上限$L$まで疎な部分集合$T \subseteq \Phi_-$（構成では$T = \{-g^e \bmod q_1 : e \in S\}$） | 疎の定義は<!--ch:behrend-iwasawa-tower#def-51-2-->[第51章](./chapters/ch51-behrend-sphere-and-iwasawa-tower.md#def-51-2)<!--/ch-->定義<!--chnum:behrend-iwasawa-tower-->51<!--/chnum-->.2参照（任意の$\sigma, \tau, \rho \in T$に対する軌道衝突排除） |
| $x, W, x_1, m, r, s, k, t$ | 固定した$P = (q_0, d)$と$\varepsilon \in (0, \frac{1}{100})$、自然数$x \ge 2$に対する許容データの基本尺度：$W := x^{\varepsilon/6}$、$x_1 := \lfloor\exp W\rfloor$、$m := 2^{\lceil\frac{1}{2}\log_2 x\rceil}$、$r := 3^{\lceil 5\log_3 x\rceil}$、$2^s := m^{22}$、$k := r + 1 - m$、$t := 5r$（$L := kt$） | 許容データの基本尺度（<!--ch:behrend-iwasawa-tower#def-51-3-->[第51章](./chapters/ch51-behrend-sphere-and-iwasawa-tower.md#def-51-3)<!--/ch-->定義<!--chnum:behrend-iwasawa-tower-->51<!--/chnum-->.3） |
| $b, a, \kappa_\tau, \bar{\kappa}$ | $\exp(x^\varepsilon)$を厳密に超える最小の$q_1 x_1$の正倍数$b$（十分大きな$x$で$\log b \in [x^\varepsilon, x^\varepsilon + 1]$）、$a := xb$、座標重み$\kappa_\tau$（$\tau \in T$で$b$、$\tau \in \Phi \setminus T$で$a/x_1$）、および幾何平均$\bar{\kappa} := \bigl(\prod_{\tau \in \Phi} \kappa_\tau\bigr)^{1/\varphi(q_1)}$ | 十分大きな$x$で$\#T\log b \ge D_s$を満たす疎集合$T$を選ぶ |
| $p_0, p_1, M, N, \log N_-$ | $p_0 \equiv p_1 \equiv 1 \pmod{q_2^2}$を満たす相異なる素数$p_0, p_1 \in [b^{10}, b^{11}]$とその積$M := p_0 p_1 = \alpha\overline{\alpha}$（$\alpha \in \mathcal{O}_K$）、窓下端$\log N_- := m\log\bar{\kappa} + (m - 1)\log\bigl(\frac{M\,\mathrm{rd}_E}{2\pi}\bigr) - \frac{15}{2}\log b$、および$N \equiv 1 \pmod{q_2^2}$・$\log N \in [\log N_-, \log N_- + \sqrt{\log b}]$・$N = \beta\overline{\beta}$（$\beta \in \mathcal{O}_E$）を満たす素数$N$ | $n_E := [E : \mathbb{Q}] = 2\varphi(q_1)$、$\mathrm{rd}_E = \lvert d_E\rvert^{1/n_E}$。$N = \beta\overline{\beta}$は$E/E^+$の相対ノルム表示 |
| $(\mathbb{W}, B), \mathrm{Sp}(\mathbb{W})$ | 非退化交代双線形形式$B$をもつシンプレクティック空間とシンプレクティック群$\mathrm{Sp}(\mathbb{W})$ | <!--ch:seesaw-theta-chains#def-52-2-->[第52章](./chapters/ch52-theta-lifts-and-seesaw-duality.md#def-52-2)<!--/ch-->定義<!--chnum:seesaw-theta-chains-->52<!--/chnum-->.2。対称双線形形式$B$・上の鎖の合成リフト$B_{\xi, \Psi}$とは文脈で区別。以下の第<!--chnum:seesaw-theta-chains-->52<!--/chnum-->章の記号で既出と重なるものは添字・文脈で区別 |
| $X_j, Y_j, n_j, \varepsilon_{j, u}$ | $0 \le j \le m$に対する上段の総正定値エルミート空間$X_j$（階数$n_j := k + j(t + 1)$）と下段のエルミート空間$Y_j$（階数$r + jt$、最初の$r$個の符号$\varepsilon_{j, u} := (-1)^{A(u) + \min(A(u), j)}$、$A(u) := \max(u + 1 - k, 0)$、残り$jt$個は$+1$） | 負符号数は$\nu_-(Y_j) = \lfloor (m - j)/2\rfloor$（$Y_0$は不定値、$Y_{m-1}, Y_m$は標準正定値）。二重剰余類$X_K$と区別 |
| $\mathcal{A}_0(X_0), \mathcal{A}_0^{\mathrm{ram}}(X_0), Z_w$ | $X_0$上の出発形式空間$\mathcal{A}_0(X_0)$（重み$W_0$、レベル`levelX 0`）、各$w \mid \beta$の有限アデール中心作用$Z_w$（$Z_w^{N-1} = \operatorname{id}$）、および全$w \mid \beta$で$\sum_{i=0}^{N-2} Z_w^i\varphi = 0$を満たす分岐出発形式空間$\mathcal{A}_0^{\mathrm{ram}}(X_0)$ | 終点側の空間は捻り$\xi$を略して$\mathcal{A}(X_m), \mathcal{A}(Y_m)$と記す |
| $\mathcal{P}(Y_0), \Pi_{g, t_0}, \Pi$ | $Y_0$上の指定離散系列型・$\pi_M$主レベルの保型形式空間$\mathcal{P}(Y_0)$（有限次元正定値エルミート内積$\langle \cdot, \cdot\rangle_{Y_0}$は第$2$変数線形）と、ベッセル周期のリース表現で定まるポアンカレ写像$\Pi_{g, t_0}\colon \mathcal{A}_0(X_0) \to \mathcal{P}(Y_0)$（許容データ$D$の選んだ組$(t_0, g)$での略記$\Pi$） | 素数集合$\mathcal{P}$（§1）・リーマンの計数関数$\Pi(x)$（§4）とは引数・文脈で区別 |
| $\xi, Q, q$ | 許容データ$D$に対する捻り指標（`Twist`）の重み$0$な$\mathrm{U}(1)$保型指標$\xi$、有限素点集合$Q$（$Q \cap \overline{Q} = \emptyset$）、およびノルム積$q := \prod_{w \in Q}\mathrm{N}(w)$（$Q = \emptyset$で$q = 1$、$\gcd(q, MN) = 1$） | クシー関数$\xi(s)$（§5）・二次形式$Q$・指標の法や有限体位数$q$（§1, §6, §8）と区別 |
| $\iota_\xi, \Psi_\xi, B_{\xi, \Psi}$ | 捻り$\xi$に対する下の鎖の$m$段合成テータリフト$\iota_\xi\colon \mathcal{P}(Y_0) \to \mathcal{A}(Y_m)$、上段$X_0 \to \cdots \to X_m$全体で$2$段ずつ貼り合わせたテンソル$T(z)$の一次結合$\sum_z \Psi(z)\,T(z)$に使う有限台の係数関数$\Psi$（定理<!--chnum:seesaw-theta-chains-->52<!--/chnum-->.2で$\xi$に対し与えられるものを$\Psi_\xi$、`IsChainDatum`）、および終点での$Y_m$への制限・分岐写像・スカラー因子を含む上の鎖の合成リフト$B_{\xi, \Psi}\colon \mathcal{A}_0(X_0) \to \mathcal{A}(Y_m)$ | 環準同型$\iota_p$・複素埋め込み$\iota_K$・双線形形式$B$と添字・文脈で区別 |
| $c_{\mathrm{ss}}, z_\varphi$ | 許容データ$D$と$(t_0, g)$に対し$\xi$にも出発形式$\varphi$にも依存しない単一の非零定数$c_{\mathrm{ss}} \in \mathbb{C}^\times$（<!--ch:seesaw-theta-chains#thm-52-2-->[第52章](./chapters/ch52-theta-lifts-and-seesaw-duality.md#thm-52-2)<!--/ch-->定理<!--chnum:seesaw-theta-chains-->52<!--/chnum-->.2で$\iota_\xi(\Pi_{g, t_0}\varphi) = c_{\mathrm{ss}} B_{\xi, \Psi_\xi}\varphi$）と、定数吸収した$\xi$非依存の元$z_\varphi := c_{\mathrm{ss}}^{-1}\Pi\varphi \in \mathcal{P}(Y_0)$ | <!--ch:seesaw-theta-chains#thm-52-3-->[第52章](./chapters/ch52-theta-lifts-and-seesaw-duality.md#thm-52-3)<!--/ch-->定理<!--chnum:seesaw-theta-chains-->52<!--/chnum-->.3により全許容捻り$\xi$と全$\varphi \in \mathcal{A}_0^{\mathrm{ram}}(X_0)$で一斉に$\iota_\xi(z_\varphi) = B_{\xi, \Psi_\xi}\varphi$が成立 |
| $\operatorname{tr}(L), \langle C, C'\rangle_{\mathrm{HS}}, \lVert C\rVert_{\mathrm{HS}}, P_U$ | 有限次元複素内積空間上のトレース$\operatorname{tr}(L)$、ヒルベルト＝シュミット内積$\langle C, C'\rangle_{\mathrm{HS}} := \operatorname{tr}(C^* C')$・ノルム$\lVert C\rVert_{\mathrm{HS}} := \sqrt{\operatorname{tr}(C^* C)}$、および部分空間$U$への直交射影$P_U$ | <!--ch:theta-lifts#def-53-1-->[第53章](./chapters/ch53-chained-theta-lifts-and-second-moment.md#def-53-1)<!--/ch-->定義<!--chnum:theta-lifts-->53<!--/chnum-->.1。第$2$変数線形内積に整合。以下の第<!--chnum:theta-lifts-->53<!--/chnum-->章の記号で既出と重なるものは添字・文脈で区別 |
| $\mathcal{H}, \mathcal{H}_0, d_X, d_T, G, \rho, e_0$ | 第<!--chnum:seesaw-theta-chains-->52<!--/chnum-->章の空間$\mathcal{P}(Y_0)$の略記$\mathcal{H}$、選んだ$2f$素点上の直積有限群$G := \prod_w \mathrm{GL}_r(\mathbb{F}_w)$とそのユニタリ表現$\rho\colon G \to \mathrm{U}(\mathcal{H})$、良い型の中心直交射影$e_0\colon \mathcal{H} \to \mathcal{H}$、目標形式空間$\mathcal{H}_0 := e_0(\mathcal{H})$、および次元$d_X := \dim_{\mathbb{C}} V,\ d_T := \dim_{\mathbb{C}} \mathcal{H}_0$ | <!--ch:theta-lifts#def-53-2-->[第53章](./chapters/ch53-chained-theta-lifts-and-second-moment.md#def-53-2)<!--/ch-->定義<!--chnum:theta-lifts-->53<!--/chnum-->.2。第<!--chnum:seesaw-theta-chains-->52<!--/chnum-->章の出発空間$\mathcal{A}_0(X_0), \mathcal{A}_0^{\mathrm{ram}}(X_0)$を第<!--chnum:theta-lifts-->53<!--/chnum-->章では$V, S$と略記。ハンケル路$\mathcal{H}_r$（§5）・非自明零点$\rho$（§2）・ユニタリ群$G$と区別 |
| $B, F_h$ | 尺度付きポアンカレ写像$B := (\operatorname{vol}(J)\,\nu)^{-1/2}(\Pi \circ \Phi_{\mathrm{coord}}^{-1})\colon V_{\mathrm{coord}} \to \mathcal{H}$（座標同型$\Phi_{\mathrm{coord}}\colon V \xrightarrow{\sim} V_{\mathrm{coord}}$で$V$と同一視し$B\colon V \to \mathcal{H}$とも書く）と、平行移動ポアンカレ写像$F_h := (\#G)\,e_0 \rho(h)\Pi\colon V \to \mathcal{H}_0$（$h \in G$） | 第<!--chnum:theta-lifts-->53<!--/chnum-->章定義<!--chnum:theta-lifts-->53<!--/chnum-->.2。ここでは$B$（および$\Phi_{\mathrm{coord}}, V_{\mathrm{coord}}, \operatorname{vol}(J), \nu$）をこの意味で用い、対称・交代双線形形式$B$や上の鎖$B_{\xi, \Psi}$、CM型$\Phi$とは添字・文脈で区別 |
| $\varepsilon, A, \operatorname{deg}, \operatorname{mass}(E, r)$ | $b^2 \ge 72$での共通誤差$\varepsilon := (8 b^2)^{-1}$、平均作用素$A := \frac{1}{\#G}\sum_{h \in G}\rho(h) B B^* \rho(h)^* \in \operatorname{End}_{\mathbb{C}}(\mathcal{H})$、および定理<!--chnum:theta-lifts-->53<!--/chnum-->.2で消去する無限素点の形式次数積$\operatorname{deg}$と標準格子の属の質量$\operatorname{mass}(E, r)$ | いずれも第<!--chnum:theta-lifts-->53<!--/chnum-->章内限り（部分空間の割合$\alpha := \frac{\dim_{\mathbb{C}} W}{d_T}$、残り割合$\delta := 1 - \alpha$、減衰率$\lambda := \frac{2 d_X}{5 d_T}$も同章内限り）。許容データの$\varepsilon \in (0, \frac{1}{100})$とは文脈で区別 |
| $I, r_I, \mathfrak{p}_h, c_B$ | 貪欲法で選ぶ平行移動の有限添字集合$I \subseteq G$（$(\#I)\,d_X \le 5\,d_T\log(1 + 2 b^2)$）、第<!--chnum:seesaw-theta-chains-->52<!--/chnum-->章の$c_{\mathrm{ss}}$と正規化定数$c_B \in \mathbb{Q}_{>0}$による正規化ポアンカレ写像$\mathfrak{p}_h := c_B c_{\mathrm{ss}}^{-1}(F_h\vert_S)\colon S \to \mathcal{H}_0$、および張る次元$r_I := \dim_{\mathbb{C}}\bigl(\sum_{h \in I}\mathfrak{p}_h(S)\bigr)$ | <!--ch:theta-lifts#thm-53-5-->[第53章](./chapters/ch53-chained-theta-lifts-and-second-moment.md#thm-53-5)<!--/ch-->定理<!--chnum:theta-lifts-->53<!--/chnum-->.5（定理B）。$c_B$の具体定義は第<!--chnum:gram-upper-bound-->54<!--/chnum-->章に委ねる。素イデアル$\mathfrak{p}$（§8）とは添字$h$と文脈で区別 |
| $G(v), G(u; v), \mathcal{I}_{n, N}, J, M_{v, J}, \lVert v_1 \wedge \cdots \wedge v_n\rVert^2$ | ベクトル列$v, u \in W^n$のグラム行列$G(v) := G(v; v)$・混合グラム行列$G(u; v) := \bigl(\langle u_i, v_j\rangle\bigr)_{1 \le i, j \le n}$、厳密増加添字組の集合$\mathcal{I}_{n, N}$とその元$J = (a_1, \dots, a_n)$、表現行列$M_v$の$n \times n$小行列$M_{v, J}$、および複素外積ノルムの二乗$\lVert v_1 \wedge \cdots \wedge v_n\rVert^2 = \det G(v)$ | <!--ch:gram-upper-bound#def-54-1-->[第54章](./chapters/ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-1)<!--/ch-->定義<!--chnum:gram-upper-bound-->54<!--/chnum-->.1。実余体積の二乗とは一般には異なる。ユニタリ群・有限群$G$・ガウス和$G(\chi)$（§6）・周期尺度$J$（本節）と区別。以下の第<!--chnum:gram-upper-bound-->54<!--/chnum-->章の記号で既出と重なるものは添字・文脈で区別 |
| $\Theta_\xi, \Theta_1, z(y), H, \sigma, z_\sigma(y), G_\sigma(y), \operatorname{CovolumeLe}(y, c)$ | 下の鎖の制限$\Theta_\xi := \iota_\xi\vert_{\mathcal{H}_0}\colon \mathcal{H}_0 \to \mathcal{A}(Y_m)$（$\xi = 1$で$\Theta_1$）、$\Theta_1 y$の標準座標$z(y) \in \mathbb{C}^K$、最終レベルで類和を内積とする正定値有理対称行列$H \in M_K(\mathbb{Q})$（第<!--chnum:algebraic-automorphic-forms-->49<!--/chnum-->章(<!--chnum:algebraic-automorphic-forms-->49<!--/chnum-->.1)の体積因子を掛けない）、体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$による座標捻り$z_\sigma(y) := \sigma\bigl(z(y)\bigr)$・二乗ノルム$\lVert \Theta_1 y\rVert_\sigma^2 := z_\sigma(y)^* H z_\sigma(y)$・グラム行列$G_\sigma(y)$、および全$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\det G_\sigma(y) \le \exp(c)$を満たす余体積上界条件$\operatorname{CovolumeLe}(y, c)$ | <!--ch:gram-upper-bound#def-54-2-->[第54章](./chapters/ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-2)<!--/ch-->定義<!--chnum:gram-upper-bound-->54<!--/chnum-->.2。体自己同型$\sigma \in \operatorname{Aut}(\mathbb{C})$（無限素点側の座標捻り）は許容捻り指標$\xi$や$\operatorname{Re}(s)$（§2）と区別する。整テータ関数$\Theta_f(z)$・零点実部上限$\Theta$（§5）・$H(s)$（§5, §6）とも区別 |
| $\iota \mid \ell, \mathcal{O}_\iota, S_{\mathbb{Z}}, \operatorname{normQ}(\xi), \operatorname{IndexLe}(y, \delta), e_\ell, \delta$ | 各素数$\ell \in \mathcal{P}$の体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$（$\iota \mid \ell$）、付値環$\mathcal{O}_\iota := \{z \in \mathbb{C} : \lvert\iota(z)\rvert_\ell \le 1\}$、出発側整形式集合$S_{\mathbb{Z}} \subseteq S$、$m$重許容捻り$\xi$のノルム積$\operatorname{normQ}(\xi) := \prod_{w \in Q}\mathrm{N}(w)$、および任意有限集合$U \subset \mathcal{P}$で$\sum_{\ell \in U} e_\ell \log \ell \le \delta$となる非負実数族$(e_\ell)_{\ell \in \mathcal{P}}$により各$\ell$・各$\iota \mid \ell$ごとに同じ$u \in M_n(\mathcal{O}_\iota)$（$\lvert\iota(\det u)\rvert_\ell \ge \ell^{-e_\ell}$）で$\gcd(\operatorname{normQ}(\xi), \ell) = 1$なる全対象$\xi$の像を同時に整化できる条件$\operatorname{IndexLe}(y, \delta)$とその上界$\delta$ | <!--ch:gram-upper-bound#def-54-3-->[第54章](./chapters/ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-3)<!--/ch-->定義<!--chnum:gram-upper-bound-->54<!--/chnum-->.3（定理<!--chnum:gram-upper-bound-->54<!--/chnum-->.4では$\delta := 10 d_{\mathrm{T}}\log(1 + 2b^2)\,\mathcal{E}_0$）。環準同型$\iota_p$・下の鎖$\iota_\xi$・整数環$\mathcal{O}_K$（§8）・第<!--chnum:theta-lifts-->53<!--/chnum-->章の残り割合$\delta$・ディリクレ密度$\delta_{\mathrm{D}}$（§4）と区別 |
| $s_\infty(j), s_{\mathrm{fin}}(y, \tau), h_{\mathrm{main}}, s_{\mathrm{main}}, R, \mathcal{E}_0, \mathcal{E}$ | ジェット量$s_\infty(j) := \log(j!) + j\log\bigl(\frac{M}{\Omega}\bigr)$、有限素数冪和$s_{\mathrm{fin}}(y, \tau) := \sum_{1 \le \nu \le a} \Lambda(\nu)\bigl(1 - \chi_K(\nu)\bigr)\bigl(\frac{y}{\nu} - \kappa(-\nu\tau)\bigr)_+$、主量$h_{\mathrm{main}} := m k \sum_{\tau \in \Phi}\bigl(s_\infty(\kappa(\tau)) - s_{\mathrm{fin}}(\kappa(\tau), \tau)\bigr)$、主素数和$s_{\mathrm{main}} := a\bigl(\log\frac{a}{\bar{\kappa}} + c_1\bigr)$、合計残差$R := \sum_{\tau \in \Phi_a}\bigl(s_{\mathrm{fin}}(a, \tau) - s_{\mathrm{main}}\bigr)$、および誤差尺度$\mathcal{E}_0 := f a(\log b)^3$・$\mathcal{E} := \mathcal{E}_0\log b = f a(\log b)^4$（$f := \#\Phi,\ \Phi_a := \Phi_+$） | <!--ch:gram-upper-bound#def-54-4-->[第54章](./chapters/ch54-inert-factor-extraction-and-gram-upper-bound.md#def-54-4)<!--/ch-->定義<!--chnum:gram-upper-bound-->54<!--/chnum-->.4。合計残差$R$は<!--ch:dirichlet-grh-->[第41章](./chapters/ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の単一二次ひねり残差$R_q(x)$（§6）・リーマンの近似関数$R(x)$（§4）と区別する（第<!--chnum:main-inequality-->57<!--/chnum-->章で二尺度分解される）。指数集合$\mathcal{E}_p$とも区別 |
| $P, s_\ell(y, \tau), g_\ell, \varepsilon_\ell, c_{\mathrm{B}}, \mathcal{F}_{\mathrm{short}}$ | $x_1$未満の非分解素数集合$P := \{\ell \in \mathcal{P} : \ell < x_1,\ \chi_K(\ell) \ne +1\}$、局所素数和$s_\ell(y, \tau) := \sum_{e=1}^\infty \frac{1 - \chi_K(\ell^e)}{2}\bigl(\frac{y}{\ell^e} - \kappa(-\ell^e\tau)\bigr)_+$、各$\ell \in P$の利得$g_\ell := m\sum_{\tau \in \Phi_a} s_\ell(a, \tau) + m k\sum_{\tau \in \Phi} s_\ell\bigl(\kappa(\tau), \tau\bigr)$（$g_N := 0$）、局所整除性損失$\varepsilon_\ell$、有理正規化因子$c_{\mathrm{B}} := \prod_{\ell \in P \cup \{N\}} \ell^{-\lfloor g_\ell - \varepsilon_\ell\rfloor} \in \mathbb{Q}_{>0}$、および全$h \in G$・$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\lVert\Theta_1(\mathfrak{p}_h\varphi)\rVert_\sigma^2 \le \exp(h_{\mathrm{main}} - m R + \mathcal{E})$を満たす短い整形式集合$\mathcal{F}_{\mathrm{short}} \subseteq S_{\mathbb{Z}}$ | <!--ch:gram-upper-bound#sec-54-5-->[第54章](./chapters/ch54-inert-factor-extraction-and-gram-upper-bound.md#sec-54-5)<!--/ch-->§<!--chnum:gram-upper-bound-->54<!--/chnum-->.5・定理<!--chnum:gram-upper-bound-->54<!--/chnum-->.3。$c_{\mathrm{B}}$は第<!--chnum:theta-lifts-->53<!--/chnum-->章の$c_B$の具体定義。補助組$P = (q_0, d)$・分子多項式$P(u)$（§8）と区別 |
| $(V^{\square}, h^{\square}), \iota^{\square}, V^\Delta, V^{-\Delta}, \Gamma_+(g), \Gamma_-(\delta), \Delta G, P$ | 非退化エルミート空間$(V, h)$の二重化空間$V^{\square} := V \oplus V$・符号反転和$h^{\square}((x_1, x_2), (y_1, y_2)) := h(x_1, y_1) - h(x_2, y_2)$・埋め込み$\iota^{\square}(g_1, g_2)(v_1, v_2) := (g_1 v_1, g_2 v_2)$、対角／反対角部分空間$V^\Delta := \{(v, v) : v \in V\},\ V^{-\Delta} := \{(v, -v) : v \in V\}$、等長写像のグラフ$\Gamma_+(g) := \{(gy, y) : y \in V\},\ \Gamma_-(\delta) := \{(\delta y, -y) : y \in V\}$（$\Gamma_-(-g) = \Gamma_+(g)$）、対角部分群$\Delta G := \{(h, h) : h \in G\}$、および反対角安定化群$P := \operatorname{Stab}_{\mathrm{U}(V^{\square}, h^{\square})}(V^{-\Delta})$ | <!--ch:doubling-rallis#def-55-1-->[第55章](./chapters/ch55-doubling-method-and-rallis-formula.md#def-55-1)<!--/ch-->定義<!--chnum:doubling-rallis-->55<!--/chnum-->.1・命題<!--chnum:doubling-rallis-->55<!--/chnum-->.1。以下の第<!--chnum:doubling-rallis-->55<!--/chnum-->章の記号で既出と重なるものは添字・文脈で区別（$\Gamma_\pm$はガンマ関数$\Gamma(s)$や安定化群$\Gamma_i$と、$P$は補助組や素数集合$P$と区別） |
| $\mathcal{F}(G), \langle f_1, f_2\rangle_G, R_h, c_L(g), \widehat{a}(\chi)$ | 有限群$G$上の関数空間$\mathcal{F}(G) := \mathbb{C}^G$、平均内積$\langle f_1, f_2\rangle_G := \frac{1}{\#G}\sum_{x \in G}\overline{f_1(x)}f_2(x)$、右移動作用素$(R_h f)(x) := f(xh)$、畳み込み作用素$L = \sum_{h \in G} a_h R_h$の相関係数$c_L(g) := \sum_{h \in G}\overline{a_h}a_{hg}$、および有限アーベル群でのフーリエ係数$\widehat{a}(\chi) := \sum_{h \in G} a_h \chi(h)$ | <!--ch:doubling-rallis#thm-55-1-->[第55章](./chapters/ch55-doubling-method-and-rallis-formula.md#thm-55-1)<!--/ch-->定理<!--chnum:doubling-rallis-->55<!--/chnum-->.1。右移動$R_g$は§<!--chnum:doubling-rallis-->55<!--/chnum-->.3のアデール群上の$(R_g y)(h) := y(hg)$にも用いる。部分環$R_p$・残差$R_q(x)$（§6）・フーリエ変換$\widehat{f}$（§7）と区別 |
| $[\mathrm{U}(V)], \mathcal{S}\bigl(\operatorname{Hom}_E(V, W)(\mathbb{A}_F)\bigr), \omega_{1, b}, \Omega, \mathcal{R}y$ | 保型商$[\mathrm{U}(V)] := \mathrm{U}(V)(F)\backslash\mathrm{U}(V)(\mathbb{A}_F)$、シュワルツ＝ブリュア空間$\mathcal{S}\bigl(\operatorname{Hom}_E(V, W)(\mathbb{A}_F)\bigr)$、ヴェイユ表現$\omega_{1, b}$、無限素点側ヴェイユ作用素$\Omega$、および条件`IsSharp`（有限素点集合$S_0$とコンパクト開部分群$J$、$S_0$外で整な元には$S_0$内部の追加制約を課さない）のもとで切り離されるラリス級数$\mathcal{R}y$ | <!--ch:doubling-rallis#thm-55-2-->[第55章](./chapters/ch55-doubling-method-and-rallis-formula.md#thm-55-2)<!--/ch-->定理<!--chnum:doubling-rallis-->55<!--/chnum-->.2・定理<!--chnum:doubling-rallis-->55<!--/chnum-->.3（安定範囲$u > 2n$、非グラフ軌道を消す条件`IsClean`）。定数$\Omega$（本節）・$\Omega_+$（§2）・$\mathcal{S}(\mathbb{R})$（§7）と区別 |
| $\widetilde{\nu}, L^S(z, \nu), \upsilon, s_w$ | $\mathrm{U}(1)$保型指標$\nu$のベースチェンジ$\widetilde{\nu}(x) := \nu\bigl(x/\tau_E(x)\bigr)$（$x \in \mathbb{A}_E^\times$）、$S \cup \tau_E(S)$の局所因子を除いた部分ヘッケ$L$関数$L^S(z, \nu) := \prod_{w \notin S \cup \tau_E(S)}\bigl(1 - \widetilde{\nu}(\varpi_w)(\mathrm{N}w)^{-z}\bigr)^{-1}$（$\operatorname{Re}(z) > 1$、$S \cup \tau_E(S)$外未分岐のとき；$z = 1$は右極限）、分裂指標$\upsilon$、および$1$次元補助リフトの真空和（定数関数$1$の系列）分母の符号$s_w \in \{\pm 1\}$（共役対で$\{-1, +1\}$、自己共役素点で$+1$） | <!--ch:doubling-rallis#thm-55-4-->[第55章](./chapters/ch55-doubling-method-and-rallis-formula.md#thm-55-4)<!--/ch-->定理<!--chnum:doubling-rallis-->55<!--/chnum-->.4・命題<!--chnum:doubling-rallis-->55<!--/chnum-->.2。分岐素点を$S$で除かない限り分母は$\zeta_F^S(2z)$に一致しない。一様化元$\varpi_w$は正規形スケール$\varpi$（本節）と添字で区別 |
| $Z(\xi), u_{j, \eta}, \mathcal{W}_j, \mathcal{V}_{j, \eta}, Z_j(\eta)$ | 標的空間$\mathcal{H}_0$の$d_T$本の正規直交基底での鎖のグラム行列式$Z(\xi) := \det(\Theta_\xi^* \Theta_\xi)$、$1 \le j \le m$と$\eta = \xi^j$に対する比較用リフト$u_{j, \eta}\colon \mathcal{W}_j \to \mathcal{V}_{j, \eta}$（$\dim_{\mathbb{C}}\mathcal{W}_j = d_T$、$\mathcal{V}_{j, \eta}$を$\mathcal{V}_j$とも略記）、およびそのグラム行列式$Z_j(\eta) := \det(u_{j, \eta}^* u_{j, \eta})$ | <!--ch:doubling-rallis#thm-55-5-->[第55章](./chapters/ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ch-->§<!--chnum:doubling-rallis-->55<!--/chnum-->.5・定理<!--chnum:doubling-rallis-->55<!--/chnum-->.5。標準類和内積規約であり式(<!--chnum:algebraic-automorphic-forms-->49<!--/chnum-->.1)の体積因子やラリス公式の商積分規約とは別。$Z(t)$（§5）・$Z(C, u)$（§8）・中心作用$Z_w$（本節）と区別 |
| $S_M, \rho(\nu, \eta, z), \mu_j^0, \chi_M, D_{ij}(\xi)$ | レベル$\pi_M$を割る指定素点集合$S_M$、部分ヘッケ$L$値の絶対値比$\rho(\nu, \eta, z) := \frac{\lvert L^{S_M \cup Q}(z, (\nu\eta)^{-1})\rvert}{\lvert L^{S_M}(z, \nu^{-1})\rvert}$（$z = 1$は右極限）、無捻り各段の指標$\mu_j^0$と固定補助指標$\chi_M$（$\mu_j^0/\mu_i^0 = (\upsilon^{-\Delta}\chi_M)^{j - i},\ \Delta := 2r^8$）、および交差因子$D_{ij}(\xi) := \prod_{z=1}^t \rho(\mu_j^0/\mu_i^0, \xi^{j - i}, z)$（$1 \le i < j \le m$） | <!--ch:doubling-rallis#thm-55-5-->[第55章](./chapters/ch55-doubling-method-and-rallis-formula.md#thm-55-5)<!--/ch-->§<!--chnum:doubling-rallis-->55<!--/chnum-->.5・定理<!--chnum:doubling-rallis-->55<!--/chnum-->.5。$D_{ij}(\xi)$は比較作用素の圧縮行列式$D_j(\eta)$と明確に区別する。非自明零点$\rho$（§2）・ユニタリ表現$\rho$（本節）・判別式$\Delta$（§8）と区別 |
| $\mathfrak{M}, P_\eta, U_\eta, U^\circ, \rho_j(\eta), D_j(\eta), \Gamma_j(\eta)$ | 比較用リフトの像$\mathfrak{M} := \operatorname{im} u_{j, \eta} \subseteq \mathcal{V}_{j, \eta}$とその直交射影$P_\eta\colon \mathcal{V}_{j, \eta} \to \mathfrak{M}$、終域上の比較作用素$U_\eta \in \operatorname{End}_{\mathbb{C}}(\mathcal{V}_{j, \eta})$、始域$\mathcal{W}_j$上の$\eta$不変な正定値自己随伴基準作用素$U^\circ$、正スカラー$\rho_j(\eta) := \Gamma_j(\eta)/\Gamma_j(1) > 0$（$u_{j, \eta}^* U_\eta u_{j, \eta} = \rho_j(\eta) U^\circ$、$\Gamma_j(\eta)$は`heckeValueProd`）、および圧縮行列式$D_j(\eta) := \det\bigl(P_\eta U_\eta\vert_{\mathfrak{M}}\bigr)$ | <!--ch:doubling-rallis#thm-55-6-->[第55章](./chapters/ch55-doubling-method-and-rallis-formula.md#thm-55-6)<!--/ch-->§<!--chnum:doubling-rallis-->55<!--/chnum-->.6・定理<!--chnum:doubling-rallis-->55<!--/chnum-->.6（$Z_j(\eta) D_j(\eta) = (\det U^\circ)\rho_j(\eta)^{d_T}$、逆比$Z(1)/Z(\xi)$では分子が$D_j(\xi^j)$・分母が$D_j(1)$）。$D_{ij}(\xi)$や$\Gamma(s)$（§5）・$P_U$（本節）と区別 |
| $\mathcal{H}_\xi', Q(\xi), q(\xi), n', z, w, G(\xi)$ | 許容捻り$\xi$（`MFoldTwist`）に依存し得る終点空間$\mathcal{H}_\xi'$（体積因子$\operatorname{vol}(U)$を掛けない標準類和内積規約）、$\xi$の素点集合$Q(\xi)$と$MN$に互いに素な絶対ノルム積$q(\xi) := \prod_{w \in Q(\xi)}\mathrm{N}w$（$1 \le j \le m$で$q(\xi^j) = q(\xi)$）、欠けた次元$n' := d_T - n \ge 0$、補充列$z = (z_1, \dots, z_{n'})$、基底$w := (y, z)$、および基底像のグラム行列式$G(\xi) := \det\operatorname{Gram}(\Theta_\xi w) > 0$ | <!--ch:arithmetic-lower-bound#prop-56-1-->[第56章](./chapters/ch56-rallis-inner-product-and-lower-bound.md#prop-56-1)<!--/ch-->§<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.1・命題<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.1（$G(1) = G(\xi)Z(1)/Z(\xi)$）。以下の第<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->章の記号で既出と重なるものは添字・文脈で区別（ガウス和$G(\chi)$（§6）・残差$G(x)$（§5）・群$G$・$\operatorname{normQ}(\xi)$等と区別） |
| $\lvert q\rvert_\infty, v_{\mathfrak{p}}(\alpha), \lvert\alpha\rvert_{\mathfrak{p}}, r_1, r_2, \tau_u, \kappa_{\ell, u}$ | 非零有理数$q \in \mathbb{Q}^\times$の無限素点絶対値$\lvert q\rvert_\infty := \lvert q\rvert$、拡大次数$s = [K : \mathbb{Q}] = r_1 + 2r_2$の代数体$K$の非零元$\alpha \in K^\times$に対する素イデアル付値$v_{\mathfrak{p}}(\alpha) \in \mathbb{Z}$と正規化絶対値$\lvert\alpha\rvert_{\mathfrak{p}} := \mathrm{N}(\mathfrak{p})^{-v_{\mathfrak{p}}(\alpha)}$、実埋め込み個数$r_1$・複素共役対個数$r_2$、全複素埋め込み$\tau_u\colon K \hookrightarrow \mathbb{C}$、および全$\ell$進埋め込み$\kappa_{\ell, u}\colon K \hookrightarrow \overline{\mathbb{Q}_\ell}$（$1 \le u \le s$） | <!--ch:arithmetic-lower-bound#lem-56-1-->[第56章](./chapters/ch56-rallis-inner-product-and-lower-bound.md#lem-56-1)<!--/ch-->§<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.2・補題<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.1（有理数体と代数体の積公式）。整関数の位数$\kappa(f)$（§2）・座標重み$\kappa_\tau$（本節）・上半平面変数$\tau$（§2）と区別 |
| $\mathcal{I}, \mathrm{HeightLe}(c, Y), (H, \alpha, (h_\ell))$ | 素数$\ell \in \mathcal{P}$と体同型$\iota\colon \mathbb{C} \xrightarrow{\sim} \overline{\mathbb{Q}_\ell}$の組$(\ell, \iota)$全体がなす添字集合$\mathcal{I}$（単に$\iota \in \mathcal{I}$とも略記）、複素数族$Y = (Y_\iota)_{\iota \in \mathcal{I}}$の対数高さ上界条件$\mathrm{HeightLe}(c, Y)$、およびその証人$(H, \alpha, (h_\ell))$（$\iota$非依存の$H \in \mathbb{C}^\times$、$\alpha \in \mathbb{R}$、非負実数$h_\ell \ge 0$で全$\sigma \in \operatorname{Aut}(\mathbb{C})$で$\lvert\sigma(H)\rvert \le \exp(\alpha)$、全$(\ell, \iota) \in \mathcal{I}$で$\lvert\iota(H Y_\iota)\rvert_\ell \le \ell^{h_\ell}$、全有限$T \subset \mathcal{P}$で$\alpha + \sum_{\ell \in T} h_\ell\log\ell \le c$） | <!--ch:arithmetic-lower-bound#def-56-1-->[第56章](./chapters/ch56-rallis-inner-product-and-lower-bound.md#def-56-1)<!--/ch-->定義<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.1・補題<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.2・定理<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.1。通常のヴェイユ高さと異なり$c < 0$もとり得る片側尺度。内積行列$H$・ハンケル積分$H(s)$（§5）等と区別 |
| $\iota', \xi_\iota, \gamma(\xi), B_s, B_d, B_v$ | 複素共役を挟んだ体同型$\iota'(a) := \iota(\overline{a})$（$(\ell, \iota') \in \mathcal{I}$）、各$(\ell, \iota) \in \mathcal{I}$に対する$\ell \nmid q(\xi_\iota)$なる許容捻り族$(\xi_\iota)_{\iota \in \mathcal{I}}$、補充列を整化する非零スカラー$\gamma(\xi) \in \mathbb{C}^\times$、および抽象下界不等式$0 \le c + 2\delta + n'(B_s + B_d) + B_v$に現れる補充列無限素点上界$B_s$・スカラー族$(\lvert\gamma(\xi_\iota)\rvert^{-2})_\iota$の高さ上界$B_d$・鎖の逆比$(Z(1)/Z(\xi_\iota))_\iota$の高さ上界$B_v$ | <!--ch:arithmetic-lower-bound#thm-56-2-->[第56章](./chapters/ch56-rallis-inner-product-and-lower-bound.md#thm-56-2)<!--/ch-->§<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.4・定理<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.2（§<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.5〜<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.6で$B_v = d_T(b + \mathcal{E} - h_{\mathrm{main}}),\ B_s = 2x_1^2 b^2,\ B_d = b$と確定）。ベルヌーイ数$B_n$（§5）・メルテンス定数$B_{\mathrm{M}}$（§2）と区別 |
| $p = (\nu, z), p.\mathrm{ratio}(\eta, s), D_*, B, A, e$ | 捻る前の$\mathrm{U}(1)$指標$\nu$の剰余指標が$S_M$のちょうど全素点で非自明（$S_M$外で自明）な分岐対$p = (\nu, z)$（$z \ge 1$）、符号$s \in \{+1, -1\}$と冪$\eta = \xi_\iota^j$に対する部分$L$値比$p.\mathrm{ratio}(\eta, s) := \rho(\nu, \eta^s, z)$、補助データ$D$の定数$D_* := h_{\mathrm{main}}/(mk),\ B := \mathcal{E}_0/(mk),\ A := f m b (\log b)^2$、および鎖の比$Z(1)/Z(\xi_\iota)$の式(<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.7)の括弧内の因子$q(\xi_\iota)^{-e/2}$を決める整数$e \in \mathbb{Z}$ | <!--ch:arithmetic-lower-bound#thm-56-3-->[第56章](./chapters/ch56-rallis-inner-product-and-lower-bound.md#thm-56-3)<!--/ch-->§<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.5・定理<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.3。正則捻り族の$\xi_\iota$自体は$MN$と互いに素な$Q(\xi_\iota)$側で導手を変え、分岐対の条件（$S_M$上の$\nu$）とは区別する。素数$p$（§1）・双線形形式$B$・平均作用素$A$（第<!--chnum:theta-lifts-->53<!--/chnum-->章）等と区別 |
| $\mathcal{A}_{\mathrm{aux}}, \mathrm{turnRatio}(i, j, \xi), e'$ | 共通スカラー$\gamma(\xi)$で局所整化され無限素点上界$\lVert\Theta_1 z\rVert_\sigma^2 \le \exp(2x_1^2 b^2)$を満たす補助形式の集合$\mathcal{A}_{\mathrm{aux}} \subseteq \mathcal{H}_0$（$\operatorname{Span}_{\mathbb{C}}(\mathcal{A}_{\mathrm{aux}}) = \mathcal{H}_0$）、および$\lvert\gamma(\xi)\rvert = q(\xi)^{e'/2}\prod_{0 \le i, j < m}\mathrm{turnRatio}(i, j, \xi)$に現れる補充用の折り返し比因子$\mathrm{turnRatio}(i, j, \xi)$と指数$e'/2$を決める整数$e' \in \mathbb{Z}$ | <!--ch:arithmetic-lower-bound#thm-56-4-->[第56章](./chapters/ch56-rallis-inner-product-and-lower-bound.md#thm-56-4)<!--/ch-->§<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.6・定理<!--chnum:arithmetic-lower-bound-->56<!--/chnum-->.4（定理C：$d_T(h_{\mathrm{main}} - 3\mathcal{E}) \le c + 2\delta$）。$\mathrm{turnRatio}(i, j, \xi)$および$e'$は鎖の交差因子$D_{ij}(\xi)$および$e$とは区別する |
| $(r)_+, A_\nu, w_z(\nu)$ | 実数$r \in \mathbb{R}$の正部分$(r)_+ := \max(r, 0)$、各$\nu \in \mathbb{N}$に対する逆像集合$A_\nu := \{\tau \in \Phi_a : -\nu\tau \bmod q_1 \in T\}$、および$z \in \{x, x_1\}$に対する切り捨て因子$w_z(\nu) := \bigl(\frac{a}{\nu} - \frac{a}{z}\bigr)_+$ | <!--ch:main-inequality#lem-57-2-->[第57章](./chapters/ch57-main-inequality-and-completion.md#lem-57-2)<!--/ch-->§<!--chnum:main-inequality-->57<!--/chnum-->.2〜§<!--chnum:main-inequality-->57<!--/chnum-->.3・補題<!--chnum:main-inequality-->57<!--/chnum-->.2・定理<!--chnum:main-inequality-->57<!--/chnum-->.2で使用（主要不等式$(\star)$と合計残差$R$の二尺度分解）。平均作用素$A$（第<!--chnum:theta-lifts-->53<!--/chnum-->章）や平滑化切断重み$w_\varepsilon(y)$（§7）と区別 |
| $q', d_0, X_0, X_0', X_1, X_d$ | 零点を調べるディリクレ指標の対象法$q' \in \mathbb{N}$（補助法$q_0 := 18480 q'$）、基準類$d_0 := \frac{q_0}{2} - 1 = 9240 q' - 1$、および十分大きな自然数・実数に対する閾値$X_0, X_0', X_1 \in \mathbb{N},\ X_d = X_d(q_0, d, \beta) \ge 1$ | <!--ch:main-inequality#thm-57-3-->[第57章](./chapters/ch57-main-inequality-and-completion.md#thm-57-3)<!--/ch-->§<!--chnum:main-inequality-->57<!--/chnum-->.1・§<!--chnum:main-inequality-->57<!--/chnum-->.4〜§<!--chnum:main-inequality-->57<!--/chnum-->.5・補題<!--chnum:main-inequality-->57<!--/chnum-->.1・命題<!--chnum:main-inequality-->57<!--/chnum-->.1・定理<!--chnum:main-inequality-->57<!--/chnum-->.1・定理<!--chnum:main-inequality-->57<!--/chnum-->.3〜<!--chnum:main-inequality-->57<!--/chnum-->.4で使用。二重剰余類$X_K$・上段空間$X_j$と区別 |
| $H, [a], T, T_2, i = (v, s), v(r), i_t(r), c(r), \mathcal{D}_u$ | $n = 2^e \ge 4$に対する商群$H := (\mathbb{Z}/4n\mathbb{Z})^\times / \{\pm 1\}$（$\#H = n$、剰余類$[a] := \{\pm a \bmod 4n\}$）、空でない部分集合$T, T_2 \subseteq H$、二行の表のセル$i = (v, s) \in \{0, 1\} \times H$、行番号$v(r) := \frac{1 + \chi_q(r)}{2} \in \{0, 1\}$、配置セル$i_t(r) := (v(r), t[r])$、重み$c(r) := (1 - \chi_d(r))\log p$（$r = p^\alpha,\ p \ne 2, q$）、および指定セル集合$\mathcal{D}_u := \{(1, s) : s \in u T_2\}$（$u \in H$） | <!--ch:long-window-comparison#def-58-1-->[第58章](./chapters/ch58-long-window-comparison.md#def-58-1)<!--/ch-->定義<!--chnum:long-window-comparison-->58<!--/chnum-->.1・定義<!--chnum:long-window-comparison-->58<!--/chnum-->.2（第<!--chnum:long-window-comparison-->58<!--/chnum-->章の規約）。$H(s)$（§5, §6）・ヘビサイド関数$H(x)$（§7）・内積行列$H$や証人$H$（本節）・$\mathrm{SL}_2(\mathbb{Z})$生成元$T$や第<!--chnum:behrend-iwasawa-tower-->51<!--/chnum-->章の疎集合$T \subseteq \Phi_-$と区別 |
| $b, a_t, m, k, \delta, w_i, \Delta_i, P_{u, t, j}, M_{u, t, j}, B, E, C_{\mathrm{abs}}, e_L, \mu_{\mathrm{CC}}$ | $b := \exp(x^\varepsilon)$、$\lvert a_t/b - x\rvert \le 1$なる$a_t > 0$（$t \in T$）、リフト数$m \in \mathbb{N}$、初期階数$k \in \mathbb{N}$、密度$\delta := \frac{\#T_2}{n}$、セル重み$w_i = w_{u, j}(v, s) > 0$と指定セル摂動$\Delta_i := w_i - b$、重み付き素数冪和$P_{u, t, j}$、主項$M_{u, t, j}$、正規化因子$B := \frac{1}{2}(\#T)\,m b \delta$、主要不等式$(M)$の誤差上界$E$・絶対定数$C_{\mathrm{abs}}, e_L \ge 0$、および原版解説の格子平均傾斜$\mu_{\mathrm{CC}}$ | <!--ch:long-window-comparison#def-58-2-->[第58章](./chapters/ch58-long-window-comparison.md#def-58-2)<!--/ch-->§<!--chnum:long-window-comparison-->58<!--/chnum-->.2・定義<!--chnum:long-window-comparison-->58<!--/chnum-->.2・補題<!--chnum:long-window-comparison-->58<!--/chnum-->.2〜<!--chnum:long-window-comparison-->58<!--/chnum-->.3（第<!--chnum:long-window-comparison-->58<!--/chnum-->章の規約）。$b, m, k, \delta$は第<!--chnum:behrend-iwasawa-tower-->51<!--/chnum-->章・第<!--chnum:theta-lifts-->53<!--/chnum-->章・第<!--chnum:gram-upper-bound-->54<!--/chnum-->章や§8と、$B$は§2・§5・本節の双線形形式やポアンカレ写像・定数$B$と、$E$は円分CM体$E$や§8と区別 |
| $\pi_H, \xi, f_\xi, \xi_{\mathrm{prim}}, \chi_{\xi, \ell, h}, \beta, S_i(y), \kappa_{i, t}, R_i(y), C_i$ | 商準同型$\pi_H\colon (\mathbb{Z}/4n\mathbb{Z})^\times \to H$、群指標$\xi \in \widehat{H}$（自明指標$\xi_0$）、誘導元原始指標$\xi_{\mathrm{prim}} \bmod f_\xi$（$f_\xi \mid 4n$）、導手$f_\xi q^\ell d^h \mid 4nqd$の原始指標$\chi_{\xi, \ell, h} := \xi_{\mathrm{prim}}\chi_q^\ell\chi_d^h$、行符号$\beta := 2v - 1 \in \{\pm 1\}$、セル和$S_i(y)$、展開係数$\kappa_{i, t}(\xi, \ell, h) := \frac{1}{2n}\overline{\xi(t^{-1}s)}\,\beta^\ell(-1)^h$、セル残差$R_i(y)$、および線形主項係数$C_i$ | <!--ch:long-window-comparison#thm-58-1-->[第58章](./chapters/ch58-long-window-comparison.md#thm-58-1)<!--/ch-->§<!--chnum:long-window-comparison-->58<!--/chnum-->.3・定理<!--chnum:long-window-comparison-->58<!--/chnum-->.1（第<!--chnum:long-window-comparison-->58<!--/chnum-->章の規約）。クシー関数$\xi(s)$（§5）・許容捻り指標$\xi$（本節）・零点実部$\beta$（§2）・第<!--chnum:behrend-iwasawa-tower-->51<!--/chnum-->章の$\beta$・座標重み$\kappa_\tau$（本節）・残差$R_q(x)$（§6）等と区別 |
| $\varepsilon_1, Z, Y_{\mathrm{aux}}, X_0(\varepsilon)$ | 原版窓データ仮定$(\mathrm{H}12)$の固定閾値$\varepsilon_1 \in (0, \frac{1}{52}]$、長い窓$[Z, Z^{3/2}]$の左端$Z$、内部補助規模$Y_{\mathrm{aux}} \in [x^{1/J}, x]$、および一様閾値$X_0(\varepsilon) \ge 3$ | <!--ch:long-window-comparison#thm-58-2-->[第58章](./chapters/ch58-long-window-comparison.md#thm-58-2)<!--/ch-->§<!--chnum:long-window-comparison-->58<!--/chnum-->.5・定理<!--chnum:long-window-comparison-->58<!--/chnum-->.2（第<!--chnum:long-window-comparison-->58<!--/chnum-->章の規約）。$Z(t)$（§5）・$Z(C, u), Z$（§8）・$Z(\xi), Z_w$（本節）・第<!--chnum:smoothed-reduction-->36<!--/chnum-->章の窓左端$Y$・第<!--chnum:main-inequality-->57<!--/chnum-->章の$X_0$と区別 |

---

## 10. 形式検証・Lean 4の記号と全関数表記

<!--ch:lean-verification-->[第59章](./chapters/ch59-lean-formal-verification.md)<!--/ch-->の宣言読解と定義監査に必要な最小限の型理論記号・全関数規約・主要識別子をまとめる。

| 記号・表記 | 意味・規約 | 備考 |
| :--- | :--- | :--- |
| `P : Prop`, `h : P` | 命題宇宙`Sort 0`の型`P`（命題）と、型`P`をもつ項`h`（`P`の証明） | <!--ch:lean-verification#sec-59-1-->[第59章](./chapters/ch59-lean-formal-verification.md#sec-59-1)<!--/ch-->§<!--chnum:lean-verification-->59<!--/chnum-->.1（カリー＝ハワード対応）。本書の集合所属$x \in A$と区別する |
| `P → Q`, `∀ x : α, P x` | 関数型（含意・右結合）および依存関数型（全称命題） | `P → Q → R`は`P → (Q → R)`と解釈する |
| `P ∧ Q`, `P ∨ Q`, `¬ P`, `∃ x : α, P x`, `⟨a, ha⟩` | 連言・選言・否定（`P → False`）・`Prop`上の存在命題と無名コンストラクタ | 計算データの型（直積`α × γ`・依存対`(x : α) × β x`・部分型`{x : α // P x}`）と`Prop`上の`∃`を区別する |
| `fun x ↦ ...`, `:=`, `{...}`, `[...]`, `by ...` | 無名関数、定義・証明項の束縛（等号命題`=`と区別）、暗黙引数、型クラス引数（例：`[NeZero N]`）、タクティクブロック | カーネルが検査するのはタクティクが生成した証明項である |
| `ℕ` | LeanおよびMathlibの自然数型（$0$を含む非負整数$\mathbb{Z}_{\ge 0}$） | 本書の$\mathbb{N} = \{1, 2, 3, \dots\}$とは始点が異なる（例：自明零点`-2 * (n + 1)`） |
| `a / 0 = 0`, `0⁻¹ = 0` | Mathlibの`GroupWithZero`における除算・逆元の全関数化規約 | <!--ch:lean-verification#sec-59-2-->[第59章](./chapters/ch59-lean-formal-verification.md#sec-59-2)<!--/ch-->§<!--chnum:lean-verification-->59<!--/chnum-->.2。$0$に乗法逆元がある意味ではなく、消去則には非零仮定を要する |
| `∑'`, `tsum`, `LSeries` | 無条件総和`tsum`とディリクレ級数`LSeries`（複素数値では`Summable`は絶対収束と同値。総和可能でない場合の`tsum`は$0$） | 例として係数が常に$1$の`LSeries`は$s = \frac{3}{4}$で規約値$0$となり、解析接続した$\zeta(\frac{3}{4})$とは異なる |
| `Function.update` | 指定した$1$点の関数値のみを上書きする更新操作 | `riemannZeta`（`hurwitzZetaEven 0`）で`Gammaℝ 0 = 0`による`0`潰れを防ぎ$\zeta(0) = -\frac{1}{2}$を保つ |
| `riemannZeta`, `RiemannHypothesis`, `DirichletCharacter.LFunction` | 固定版`[Mathlib435]`の解析接続されたゼータ関数・リーマン予想・ディリクレ$L$関数の定義 | <!--ch:lean-verification#thm-59-1-->[第59章](./chapters/ch59-lean-formal-verification.md#thm-59-1)<!--/ch-->定理<!--chnum:lean-verification-->59<!--/chnum-->.1〜<!--chnum:lean-verification-->59<!--/chnum-->.2。`DirichletCharacter ℂ N := MulChar (ZMod N) ℂ`・`FactorsThrough`・`conductor`・`IsPrimitive`を含む |
| `RiemannZetaZerosOnLine`, `DirichletLNonvanishingRightOfHalf`, `DirichletLZerosOnLine`, `PrimitiveDirichletLZerosOnLine` | 短縮版`[Ser26]`読みやすい版の`grh/src/Statements.lean`で定義される比較・監査用4命題 | <!--ch:lean-verification#thm-59-3-->[第59章](./chapters/ch59-lean-formal-verification.md#thm-59-3)<!--/ch-->定理<!--chnum:lean-verification-->59<!--/chnum-->.3。`grh/src/Main.lean`の5最終定理の対象型（後者3命題がディリクレGRHの同値表現で法$N = 1$でRHを含意） |

---

## 11. 結果の前提仮定の明示

定理や命題では、RHやGRHを仮定する場合はその旨と対象となる関数の族を仮定の文に書く。とくにディリクレ$L$関数についてのGRHと、他の族についての予想を区別する。

文献の結果を使うときは、初めに著者・文献へのリンクと該当する定理または節、適用条件を示す。そこから本書で導く結論と区別し、同じ結果を再び使うときは定理番号などで参照する。見出しや式の前に編集用のラベルを重ねない。

---

## 12. 日英用語対訳表

| 日本語 | 英語 | 備考 |
| :--- | :--- | :--- |
| 素数定理 | Prime Number Theorem (PNT) | |
| リーマン予想 | Riemann Hypothesis (RH) | |
| 一般化リーマン予想 | Generalized Riemann Hypothesis (GRH) | |
| 非自明零点 | nontrivial zero | |
| 臨界帯 | critical strip | $0 < \operatorname{Re}(s) < 1$ |
| 臨界線 | critical line | $\operatorname{Re}(s) = \frac{1}{2}$ |
| 解析接続 | analytic continuation | 有理型接続：meromorphic continuation |
| 関数等式 | functional equation | |
| 明示公式 | explicit formula | |
| 無零点領域 | zero-free region | |
| 平滑化 | smoothing | |
| 軟化子 | mollifier | |
| 超関数 | distribution | |
| 試験関数 | test function | |
| 緩増加超関数 | tempered distribution | |
| ポアソン和公式 | Poisson summation formula | |
| メリン変換 | Mellin transform | |
| ペロン公式 | Perron's formula | |
| 偏角原理 | argument principle | |
| アダマール積 | Hadamard product | |
| ディリクレ指標 | Dirichlet character | |
| 原始指標 | primitive character | |
| 関数体 | function field | |
| ステパノフ法 | Stepanov's method | |
| 保型形式 | automorphic form | 一般の群上の形式（モジュラー形式と区別） |
| モジュラー形式 | modular form | 上半平面$\mathbb{H}$上の古典的形式 |
| 尖点形式 | cusp form | カスプ形式ともいう |
| 代数的保型形式 | algebraic automorphic form; algebraic modular form | algebraic modular formはGrossの用語。総正定値群などの有限集合上の保型形式 |
| テータ級数 | theta series | |
| テータリフト | theta lift | 連鎖テータリフト：chained theta lifts |
| ユニタリ群 | unitary group | |
| ラリス内積公式 | Rallis inner product formula | |
| 形式検証 | formal verification | |
| 証明支援系 | proof assistant | |
| カーネル | kernel | 証明検証器の中核 |
| 公理監査 | axiom audit | |
| リウヴィル | Liouville | 人名はジョゼフ・リウヴィル。リウヴィル関数、リウヴィルの定理。 |

---

## 13. 日本語表記・アンカー・管理ルール

- **句読点**：全角の「、」「。」に統一する。
- **空白規則**：和文とインライン数式 `$...$` の間に半角スペースを入れない。
- **アンカーとID**：すべての定理・命題・補題・定義には一意のアンカー ID（例：`def-1-1`, `thm-5-3`）を付与する。
- **記号の追加・変更**：新しい記号が必要になった場合は、本文で使う前に本ファイルを更新し、既存の記号と衝突しないことを確認する。
