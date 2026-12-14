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
| $R(x)$ | リーマンの近似関数 $\sum_{k=1}^\infty \frac{\mu(k)}{k}\operatorname{li}(x^{1/k})$ | リーマンの明示公式 |
| $\mathbf{1}_A$ | 集合$A$の指示関数 | 初等整数論 |
| $\mathbf{1}$ | すべての$n \in \mathbb{N}$に対し$\mathbf{1}(n) = 1$をとる定数関数 | ディリクレ畳み込みで $f * \mathbf{1}$ 等として使用 |
| $\operatorname{id}$ | すべての$n \in \mathbb{N}$に対し$\operatorname{id}(n) = n$をとる恒等関数 | 数論的関数の畳み込みで使用 |
| $\delta_1(n)$ | ディリクレ畳み込みの単位元（$n=1$ のとき $1$、$n>1$ のとき $0$） | ディリクレ畳み込み |
| $\delta_a$ | 点$a$に台を持つディラックのデルタ超関数 | 超関数・平滑化 |
| $f * g$ | ディリクレ畳み込み $(f*g)(n) = \sum_{d \mid n} f(d)g(n/d)$ | 整数論的関数の畳み込み |
| $f \star g$ | 実数直線上の畳み込み $(f\star g)(x) = \int_{\mathbb{R}} f(t)g(x-t)\,dt$ | `\star` を用い、$*$ と区別する |
| $\int_{y+}^x f(t)\,dA(t)$ | 階段関数$A(x)=\sum_{n\le x}a_n$に対するリーマン・スティルチェス積分 $\sum_{y < n \le x}a_n f(n)$ | アーベルの部分和分・メリン表示で使用 |
| $f_0(x)$ | 跳びの点における中点正規化 $f_0(x) := \frac{1}{2}(f(x+)+f(x-))$ | $\psi_0, \pi_0, \Pi_0$ に適用 |
| $\sum'_{n\le x}$ | 端点の項を半分にした和（$x\in\mathbb{N}$ のとき $n=x$ の項に係数 $\frac{1}{2}$ を掛ける） | ペロン公式・明示公式 |
| $\operatorname{li}(x)$ | コーシー主値による対数積分 $\lim_{\varepsilon\to +0}\bigl(\int_0^{1-\varepsilon}\frac{dt}{\log t}+\int_{1+\varepsilon}^x\frac{dt}{\log t}\bigr)\ (x>1)$ | 序文のスキューズ数（$x \ge 2$での最初の逆転位置）や<!--ch:riemann-1859-->[第19章](./outline.md#ch-riemann-1859)<!--/ch-->のリーマン原論文$R(x)$で使用。数値比較表等では特異点を含まない$\operatorname{Li}(x)$と明確に区別する |
| $\operatorname{Li}(x)$ | オフセット付き対数積分 $\int_2^x \frac{dt}{\log t} = \operatorname{li}(x) - \operatorname{li}(2)$ | $x \ge 2$で滑らかに定義され、$\operatorname{li}(2)\approx 1.04516$ |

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
| $\Theta$ | 非自明零点の実部の上限 $\sup_{\rho} \operatorname{Re}(\rho)$ | |
| $\sum_{\rho}$ | 非自明零点にわたる対称極限和 $\lim_{T\to\infty}\sum_{\lvert\gamma\rvert\le T}$ | 重複度込み |
| 臨界帯・臨界線 | 臨界帯：$0 < \sigma < 1$、臨界線：$\sigma = \frac{1}{2}$ | |
| 自明零点 | $\zeta(-2k) = 0\ (k\in\mathbb{N})$ | |
| $B_n$ | ベルヌーイ数（$\frac{z}{e^z-1}=\sum_{n=0}^\infty \frac{B_n}{n!}z^n$） | $B_1=-\frac{1}{2}$ の規約。これにより $\zeta(-n) = (-1)^n \frac{B_{n+1}}{n+1}\ (n\ge 0)$ |
| $\mathcal{H}_r$ | 半径$r \in (0, 2\pi)$のハンケル路（正の実軸の上岸$\infty \to r$、原点周りの正向き円周、下岸$r \to \infty$） | <!--ch:continuation-->[第11章](./chapters/ch11-analytic-continuation-and-functional-equation.md)<!--/ch-->の解析接続・関数等式で使用 |
| $H(s)$ | ハンケル積分$-\frac{1}{2\pi i}\int_{\mathcal{H}_r}\frac{(-z)^{s-1}}{e^z - 1}\,dz$（打ち切り版は$H_R(s)$） | <!--ch:continuation-->[第11章](./chapters/ch11-analytic-continuation-and-functional-equation.md)<!--/ch-->内限定。調和数$H_N$・ヘビサイド関数$H(x)$とは引数・文脈で区別する |
| $\Lambda_{\mathrm{dBN}}$ | ド・ブランジュ＝ニューマン定数 | フォン・マンゴルト関数 $\Lambda(n)$ と区別 |

---

## 6. ディリクレ指標と $L$ 関数

| 記号 | 定義・意味 | 備考 |
| :--- | :--- | :--- |
| $\chi \bmod q$ | 法$q$のディリクレ指標 | |
| $\chi_0$ | 法$q$の主指標（$\gcd(n,q)=1$ で $1$、それ以外で $0$） | |
| 原始指標・導手 | $\chi$を誘導する最小の法を導手（conductor）といい、導手と法が一致するとき原始的（primitive）という | |
| $G(\chi)$ | ガウス和 $\sum_{a=1}^q \chi(a)e(a/q)$ | $\tau\in\mathbb{H}$ との混同を避け、$\tau(\chi)$ ではなく $G(\chi)$ を用いる |
| $L(s,\chi)$ | ディリクレ $L$ 関数（$\operatorname{Re}(s)>1$ で $\sum_{n=1}^\infty \chi(n)n^{-s}$） | |
| $\xi(s,\chi)$ | $L(s,\chi)$の完備化（原始指標に対し $\left(\frac{q}{\pi}\right)^{(s+\mathfrak{a})/2}\Gamma\left(\frac{s+\mathfrak{a}}{2}\right)L(s,\chi)$、$\mathfrak{a}\in\{0,1\}$） | |
| $\psi(x,\chi)$ | 指標で重み付けられたチェビシェフ関数 $\sum_{n\le x}\chi(n)\Lambda(n)$ | |
| $\psi(x; q, a)$ | 算術級数に対するチェビシェフ関数 $\sum_{\substack{n\le x \\ n\equiv a\pmod q}}\Lambda(n)$ | |
| $\chi_d$ | 基本判別式$d$に対応する2次（クロネッカー）指標 | 2次体やツイスト族で使用 |

---

## 7. フーリエ解析・メリン変換・超関数（規約確定）

本節の規約は本書全体を通じて一貫して使用する。

| 記号 | 定義・意味 | 備考 |
| :--- | :--- | :--- |
| $\widehat{f}(y)$ | フーリエ変換 $\int_{\mathbb{R}} f(x) e^{-2\pi i xy}\,dx$ | **$\xi$はクシー関数と衝突するためフーリエ変換の変数に使わない** |
| ガウス自己双対性 | $f(x)=e^{-\pi x^2}$ に対し $\widehat{f}(y)=e^{-\pi y^2}$ | 上記正規化により定数倍なしで自己双対となる |
| ポアソン和公式 | $\sum_{n\in\mathbb{Z}} f(n) = \sum_{n\in\mathbb{Z}} \widehat{f}(n)$ | 適切な減衰・正則性条件のもとで成立 |
| $\widetilde{f}(s)$ | メリン変換 $\int_0^\infty f(x) x^{s-1}\,dx$ | 指数関数座標 $x=e^u$ でフーリエ変換と対応 |
| $\int_{(c)}$ | 直線 $\operatorname{Re}(s)=c$ に沿った上向きの複素線積分 $\int_{c-i\infty}^{c+i\infty}$ | |
| $\mathcal{S}(\mathbb{R})$ | シュワルツ急減少関数空間 | |
| $\mathcal{D}(\mathbb{R})$ | コンパクト台を持つ滑らかな関数の空間 $C_c^\infty(\mathbb{R})$ | |
| $\mathcal{D}'(\mathbb{R}), \mathcal{S}'(\mathbb{R})$ | 超関数空間および緩増加超関数空間 | |
| $\langle T, \varphi\rangle$ | 超関数$T$の試験関数$\varphi$への作用 | |
| $H(x)$ | ヘビサイド関数（$x>0$ で $1$、$x<0$ で $0$） | |
| $\theta(t)$ | ヤコビのテータ関数 $\sum_{n\in\mathbb{Z}} e^{-\pi n^2 t}\ (t>0)$ | リーマンの1859年論文の $\psi(x)$ には新記号を導入せず、$\frac{1}{2}(\theta(x)-1)$ と書く |
| $(g, h)$ | ヴェイユの明示公式における試験関数対 | 上記フーリエ・メリン規約から導出し、別規約を持ち込まない |

---

## 8. 代数・代数的整数論・有限体上の曲線（暫定）

該当する章の執筆時に細部を確認・確定する。

| 記号 | 意味（暫定） | 備考 |
| :--- | :--- | :--- |
| $(\mathbb{Z}/q\mathbb{Z})^\times$ | 法$q$の既約剰余類群 | |
| $K, \mathcal{O}_K$ | 代数体およびその整数環 | |
| $\mathfrak{p}, \mathfrak{a}$ | $\mathcal{O}_K$の素イデアルおよび整イデアル | |
| $\mathrm{N}\mathfrak{a}$ | イデアル$\mathfrak{a}$の絶対ノルム $\#(\mathcal{O}_K/\mathfrak{a})$ | `\mathrm{N}` を使用 |
| $d_K$ | 代数体$K$の判別式 | |
| $\zeta_K(s)$ | 代数体$K$のデデキントゼータ関数 $\sum_{\mathfrak{a}} (\mathrm{N}\mathfrak{a})^{-s}$ | $\operatorname{Re}(s)>1$での定義とその解析接続 |
| $L(s, \psi_{\mathrm{H}})$ | ヘッケ$L$関数 | 虚二次体・CM体上のヘッケ指標$\psi_{\mathrm{H}}$に付随 |
| $e(1/m)$ | $1$の原始$m$乗根 $e^{2\pi i/m}$ | ゼータ関数との衝突を避け **$\zeta_m$ は使わない** |
| $\boldsymbol{\mu}_m$ | $1$の$m$乗根全体のなす巡回群 | 太字 `\boldsymbol{\mu}_m` |
| $C/\mathbb{F}_q$ | 有限体$\mathbb{F}_q$上の曲線 | |
| $N_n$ | 拡大体$\mathbb{F}_{q^n}$上の有理点の個数 $\#C(\mathbb{F}_{q^n})$ | |
| $g$ | 曲線の種数 | |
| $Z(C, u)$ | 合同ゼータ関数 $\exp\left(\sum_{n=1}^\infty \frac{N_n}{n}u^n\right)$ | |
| $D^{(k)}$ | ハッセ（Hasse）微分作用素 | ステパノフ法で使用 |

---

## 9. 保型形式・テータ対応（暫定・執筆時確定）

| 記号 | 意味（暫定） | 備考 |
| :--- | :--- | :--- |
| $\mathbb{H}$ | 上半平面 $\{\tau\in\mathbb{C} : \operatorname{Im}(\tau)>0\}$ | |
| $\mathrm{SL}_2(\mathbb{Z})$ | 2次特殊線形群 | |
| $M_k, S_k$ | 重さ$k$のモジュラー形式空間およびカスプ形式空間 | |
| $\theta_L(\tau)$ | 格子$L$に付随するテータ級数 | |
| $e(n\tau)$ | フーリエ展開（いわゆる$q$展開）の基底 $e^{2\pi i n\tau}$ | 指標の法や有限体位数$q$との衝突を避け、変数としての $q=e^{2\pi i\tau}$ は使わない |
| $\mathbf{e}$ | 加法的指標（太字） | テータ対応の文脈で使用（詳細定義は該当章の執筆時） |
| $\mathrm{U}(V), \mathrm{U}(n)$ | エルミート空間$V$上の総定値（コンパクト）ユニタリ群 | 本書では主に総定値ユニタリ群上の有限次元空間を用いる（不定値群 $\mathrm{U}(p,q)$ と区別） |
| $X_k$ | 連鎖テータリフトの舞台となる有限個のエルミート格子類（またはその上の有限集合） | アルポゲの証明を扱う章で詳細定義 |
| $\omega$ | ヴェイユ表現 | 保型表現の章内限定で使用（素因子個数 $\omega(n)$ と文脈分離） |

---

## 10. 結果の前提仮定の明示

定理・命題には、どの仮定のもとで成り立つ主張かを明確にするため、必要に応じて以下のラベル等で仮定の範囲を区別する。

- **仮定ラベル**：`(無条件)`（RH/GRH を仮定しない古典結果、またはアルポゲらの証明による無条件化結果）、`(RH)`（リーマン予想を仮定）、`(GRH)`（ディリクレ $L$ 関数または明示した族の一般化リーマン予想を仮定）。

---

## 11. 日英用語対訳表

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
| 保型形式 | automorphic form / modular form | |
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

## 12. 日本語表記・アンカー・管理ルール

- **句読点**：全角の「、」「。」に統一する。
- **空白規則**：和文とインライン数式 `$...$` の間に半角スペースを入れない。
- **アンカーとID**：すべての定理・命題・補題・定義には一意のアンカー ID（例：`def-1-1`, `thm-5-3`）を付与する。
- **記号の追加・変更**：新しい記号が必要になった場合は、本文で使う前に本ファイルを更新し、既存の記号と衝突しないことを確認する。
