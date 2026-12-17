# <!--chtext:epilogue-->終章<!--/chtext--> リーマン予想が解けた「その先」の数学——未解決の山脈と未来への読書案内

奇素数を小さい順に並べると、$3, 5, 7, 11, 13, 17, 19$と続く。ここには$(3, 5)$、$(5, 7)$、$(11, 13)$、$(17, 19)$のように、差がちょうど$2$で隣り合う**双子素数**（twin primes）が次々に顔を出す。

$20$以下の素数の総数$\pi(20) = 8$に限らず、一般の$x$に対して素数の個数$\pi(x)$を平方根程度の誤差$\operatorname{Li}(x) + O(\sqrt{x}\log x)$で読めるようになったのなら、隣り合う奇数の組$(n, n + 2)$が同時に素数になる現象も無数に捉えられるのではないか。あるいは逆に、なぜ零点の場所をすべて決めるだけでは双子素数の無限性に届かないのか。

一つひとつの素数の総数を数える問いと、$n$と$n + 2$という二つの数が同時に素数になるかを問う二点相関の間には、本質的な溝がある。さらに同じ「リーマン予想の一般化」と呼ばれていても、ディリクレ$L$関数を越えた非可換な数体のデデキントゼータ関数、楕円曲線の$L$関数、あるいは零点の重複度や局所間隔の統計では、何がすでに検証され、何がまったく別の問いとして残るのかを厳密に切り分けなければならない。

2026年12月15日時点の整理として、本書が文献の諸定理と組み合わせて導いた射程と、2026年12月に別途公表された形式証明の記録、そして零点の実部だけでは解けない未解決の山脈を順に自分の手で確かめ、最後に全9部の旅を未来の読書案内へつなごう。

---

<a id="sec-90-1"></a>
## §90.1 ディリクレGRHの射程と実3次体$\mathbb{Q}(\sqrt[3]{2})$の非可換障壁

::: prereq
### 一致の定理と逆ガンマ関数の整関数性 | <!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->・<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref-->
連結開領域上で一致する正則関数の一意性、および$1/\Gamma(s)$が各非正整数に$1$位の零点を持つ整関数であること。

### 最小多項式の整性と複素埋め込みの延長 | <!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref-->・<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->
有理数のうちの代数的整数は$\mathbb{Z}$に限られること、および有限次拡大の複素埋め込みが拡大次数通りに延長されること。

### デデキントゼータと完備ヘッケ$L$関数の接続 | <!--ref:dedekind-hecke#thm-56-1|第{n}章 定理 {n}.1-->[第56章 定理 56.1](./ch56-dedekind-zeta-and-hecke-l-functions.md#thm-56-1)<!--/ref-->・<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->
デデキントゼータ関数$\zeta_K(s)$の絶対収束域とオイラー積、および自明指標を含む完備ヘッケ$L$関数の有理型接続と極の位置。

### 主要不等式からの帰着とアーベル拡大の分解 | <!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:abelian-dedekind-short-intervals#thm-88-1|第{n}章 定理 {n}.1-->[第88章 定理 88.1](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-1)<!--/ref-->
文献の諸定理と補助法$q_0 = 18480 q'$を経て得られるディリクレGRH・RH、および有限アーベル拡大への応用。
:::

### ディリクレGRHが届く範囲と実3次体$\mathbb{Q}(\sqrt[3]{2})$の壁

まず、本書の推論が文献の諸定理と合わせて何を導いたかを正確に確認しよう。<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->は、<!--ch:quadratic-twist-reduction-->[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->の片側帰着と、**レヴェント・アルポゲ**（Levent Alpöge）らの原版[`[Alp26]`](../references/bibliography.md#bib-alp26)を圧縮・再構成した**ルーク・サーナウ**（Luke Sernau）の短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（解説は**マイケル・ルビンスタイン** Michael Rubinstein[`[Rub26]`](../references/bibliography.md#bib-rub26) v1.5.15）の諸定理を土台とし、任意の法$q' \in \mathbb{N}$を$q_0 = 18480 q'$へ引き上げてすべてのディリクレ指標に対するディリクレGRHと$\zeta(s)$のRHを導いた。

この結論から、<!--ref:unconditional-consequences#thm-87-2|第{n}章 定理 {n}.2-->[第87章 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->では固定した法$q$における算術級数の平方根誤差評価が得られ、<!--ref:abelian-dedekind-short-intervals#thm-88-1|第{n}章 定理 {n}.1-->[第88章 定理 88.1](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-1)<!--/ref-->ではクロネッカー＝ウェーバーの定理（[`[CFT20]`](../references/bibliography.md#bib-cft20) Chapter I, Theorem 4.16）を介して$\mathbb{Q}$上の任意の有限アーベル拡大のデデキントゼータRHが導かれた。さらに<!--ref:least-nonresidue-primality#thm-89-2|第{n}章 定理 {n}.2-->[第89章 定理 89.2](./ch89-conductor-uniformity-and-primality-witnesses.md#thm-89-2)<!--/ref-->の奇素数$p$に対する最小平方非剰余の評価$n_p \ll (\log p)^2$と、<!--ref:least-nonresidue-primality#thm-89-4|定理 {n}.4-->[定理 89.4](./ch89-conductor-uniformity-and-primality-witnesses.md#thm-89-4)<!--/ref-->による奇合成数$n$の小さな素数証人$\ell \le (\log n)^2$も、同じディリクレGRHの射程にある。

では、デデキントゼータ関数の積分解が止まる「アーベル拡大の境界」は、具体的にどの数体から先に現れるのだろうか。ここで初出となる体の対称性の言葉を、複素数体$\mathbb{C}$内の代数体に即して厳密に定めておく。

<a id="def-90-1"></a>
> **定義 90.1（正規拡大・ガロア群・有限アーベル拡大）**
> $\mathbb{Q} \subseteq M \subset \mathbb{C}$を代数体とする。
>
> 1. **正規拡大とガロア拡大**
>    $M$のすべての複素埋め込み$\iota\colon M \hookrightarrow \mathbb{C}$に対して$\iota(M) = M$が成り立つとき、$M/\mathbb{Q}$を**正規拡大**（normal extension、標数$0$の有限次拡大では**ガロア拡大** Galois extensionともいう）と呼ぶ。
> 2. **ガロア群とアーベル拡大**
>    $M$上の$\mathbb{Q}$を各点固定する体自己同型全体のなす群を$\operatorname{Gal}(M/\mathbb{Q}) := \operatorname{Aut}(M/\mathbb{Q})$と書き、$M/\mathbb{Q}$の**ガロア群**（Galois group）という。$M/\mathbb{Q}$が有限次正規拡大であって$\operatorname{Gal}(M/\mathbb{Q})$が可換群（アーベル群）になるとき、$M$（およびその任意の部分体）を$\mathbb{Q}$上の有限**アーベル拡大**（abelian extension）と呼ぶ。

直ちに確かめられる通り、円分体$K_m = \mathbb{Q}(e(1/m))$は拡大次数$\varphi(m)$がどれほど大きくても、任意の埋め込みが$e(1/m)$を同じ$1$の原始$m$乗根$e(a/m) \in K_m$へ送るため正規拡大であり、そのガロア群は可換群$(\mathbb{Z}/m\mathbb{Z})^\times$に同型である。したがってたとえば$K_{18480}$は次数$\varphi(18480) = 3840$でもアーベル拡大であり、そのデデキントゼータ関数はディリクレ$L$関数の積へ分解する。

これに対し、<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->でCM体でない実例として扱った$3$次体$K := \mathbb{Q}(\sqrt[3]{2}) \subset \mathbb{R}$は、拡大次数がわずか$3$であってもアーベル拡大の部分体にはならない。この事実を初等的に証明しよう。

<a id="prop-90-1"></a>
> **命題 90.1（$K = \mathbb{Q}(\sqrt[3]{2})$の非正規性・ガロア群$S_3$と非アーベル性）**
> $\alpha_1 := \sqrt[3]{2} \in \mathbb{R}$、$\omega := e(1/3) = \frac{-1 + i\sqrt{3}}{2}$とおき、実$3$次体$K := \mathbb{Q}(\alpha_1)$と分解体$L := \mathbb{Q}(\alpha_1, \omega) \subset \mathbb{C}$を考える。
>
> 1. **既約性と非正規性**
>    $X^3 - 2$は$\mathbb{Q}[X]$上既約であり、$[K : \mathbb{Q}] = 3$かつ$[L : \mathbb{Q}] = 6$である。また$K/\mathbb{Q}$は正規拡大ではない。
> 2. **分解体のガロア群**
>    $L/\mathbb{Q}$は正規拡大であり、$3$根の集合$\{\alpha_1, \alpha_2, \alpha_3\}$（$\alpha_2 := \alpha_1\omega,\ \alpha_3 := \alpha_1\omega^2$）への置換作用は群同型$\operatorname{Gal}(L/\mathbb{Q}) \cong S_3$（$3$次対称群）を誘導する。とくに$\operatorname{Gal}(L/\mathbb{Q})$は非可換である。
> 3. **非アーベル性**
>    $K$は$\mathbb{Q}$上のいかなる有限アーベル拡大の部分体でもない。

**証明.** **(1)** もし$X^3 - 2 \in \mathbb{Q}[X]$が有理根$r \in \mathbb{Q}$を持てば、$r$はモニック整数係数多項式$X^3 - 2$の根であるから代数的整数であり、<!--ref:number-fields#lem-52-1|第{n}章 補題 {n}.1-->[第52章 補題 52.1](./ch52-number-fields-and-inert-primes.md#lem-52-1)<!--/ref--> (2)の$\mathcal{O}_K \cap \mathbb{Q} = \mathbb{Z}$より$r \in \mathbb{Z}$となる。すると$r^3 = 2$より$r \mid 2$すなわち$r \in \{\pm 1, \pm 2\}$に限られるが、$r^3 \in \{\pm 1, \pm 8\}$のいずれも$2$に等しくないため有理根を持たない。$3$次多項式が可約なら必ず$1$次因子すなわち根を持つため、$X^3 - 2$は$\mathbb{Q}$上既約であり、$[K : \mathbb{Q}] = 3$を得る。

$\mathbb{C}$における$X^3 - 2$の相異なる$3$根は$\alpha_1,\ \alpha_2 = \alpha_1\omega,\ \alpha_3 = \alpha_1\omega^2$である。ここで$\operatorname{Im}(\alpha_2) = \frac{\sqrt{3}}{2}\sqrt[3]{2} \ne 0$ゆえ$\alpha_2 \notin \mathbb{R}$であり、$K \subset \mathbb{R}$に属さない。<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->の複素埋め込み延長により$K \hookrightarrow \mathbb{C}$には$\alpha_1 \mapsto \alpha_2$なる埋め込み$\iota$が存在し、$\iota(K) \not\subseteq \mathbb{R}$ゆえ$\iota(K) \ne K$となり、$K/\mathbb{Q}$は正規拡大ではない。

さらに$\omega$は$X^2 + X + 1 = 0$の根であり、すべての実数$x \in \mathbb{R}$で$x^2 + x + 1 = (x + \frac{1}{2})^2 + \frac{3}{4} > 0$となるため、$X^2 + X + 1$は実部分体$K \subset \mathbb{R}$に根を持たず$K[X]$で既約である。よって$[L : K] = 2$となり、基底の積から$[L : \mathbb{Q}] = [L : K][K : \mathbb{Q}] = 6$を得る。

**(2)** <!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->より$L$の複素埋め込み$\iota\colon L \hookrightarrow \mathbb{C}$はちょうど$[L : \mathbb{Q}] = 6$個ある。任意の$\iota$は$\mathbb{Q}$を固定するため$\iota(\alpha_j)^3 = 2$かつ$\iota(\omega)^3 = 1$（しかも$\iota(\omega) \ne 1$）を満たし、$\iota(\alpha_1), \iota(\alpha_2), \iota(\alpha_3) \in \{\alpha_1, \alpha_2, \alpha_3\} \subset L$および$\iota(\omega) \in \{\omega, \omega^2\} \subset L$が従う。よって$\iota(L) \subseteq L$、次元比較から$\iota(L) = L$となり$L/\mathbb{Q}$は正規拡大で、$\#\operatorname{Gal}(L/\mathbb{Q}) = 6$である。

各$\sigma \in \operatorname{Gal}(L/\mathbb{Q})$は集合$\{\alpha_1, \alpha_2, \alpha_3\}$を単射ゆえ全単射として置換するため、群準同型$\Phi\colon \operatorname{Gal}(L/\mathbb{Q}) \to S_3$が定まる。もし$\Phi(\sigma)$が恒等置換なら$\sigma(\alpha_1) = \alpha_1$かつ$\sigma(\alpha_2) = \alpha_2$であり、$\omega = \alpha_2/\alpha_1$より$\sigma(\omega) = \omega$となって$L = \mathbb{Q}(\alpha_1, \omega)$全体を固定するため$\sigma = \operatorname{id}_L$となる。すなわち$\Phi$は単射であり、位数比較$\#\operatorname{Gal}(L/\mathbb{Q}) = 6 = \#S_3$から同型$\operatorname{Gal}(L/\mathbb{Q}) \cong S_3$が従う（具体的に$\sigma_0(\alpha_1) = \alpha_2,\ \sigma_0(\omega) = \omega$と複素共役制限$\tau_0(\alpha_1) = \alpha_1,\ \tau_0(\omega) = \omega^2$は$\sigma_0(\tau_0(\alpha_1)) = \alpha_2 \ne \alpha_3 = \tau_0(\sigma_0(\alpha_1))$と非可換になる）。

**(3)** もし$K$が$\mathbb{Q}$上のある有限正規拡大$M \subseteq \mathbb{C}$に含まれたと仮定しよう。$\alpha_1 \in K \subseteq M$であり、$M$の正規性と<!--ref:cm-fields-inert-primes#sec-55-1|第{n}章 §{n}.1-->[第55章 §55.1](./ch55-cm-fields-and-inert-primes.md#sec-55-1)<!--/ref-->により$\alpha_1 \mapsto \alpha_2$および$\alpha_1 \mapsto \alpha_3$の埋め込みを$M \hookrightarrow \mathbb{C}$へ延ばせば像が$M$に一致するため$\alpha_2, \alpha_3 \in M$、すなわち$L = \mathbb{Q}(\alpha_1, \alpha_2, \alpha_3) \subseteq M$を得る。

$L \subseteq M$のもとで$\sigma_0, \tau_0\colon L \hookrightarrow \mathbb{C}$を改めて$M \hookrightarrow \mathbb{C}$へ延長した$\widetilde{\sigma}_0, \widetilde{\tau}_0$をとると、$M/\mathbb{Q}$の正規性から両者は$\operatorname{Gal}(M/\mathbb{Q})$に属する。しかるに$\alpha_1 \in L \subseteq M$上で

$$
\widetilde{\sigma}_0\bigl(\widetilde{\tau}_0(\alpha_1)\bigr)
= \sigma_0\bigl(\tau_0(\alpha_1)\bigr)
= \alpha_2
\ne \alpha_3
= \tau_0\bigl(\sigma_0(\alpha_1)\bigr)
= \widetilde{\tau}_0\bigl(\widetilde{\sigma}_0(\alpha_1)\bigr)
$$

となるため、$\operatorname{Gal}(M/\mathbb{Q})$は可換になり得ない。よって$K$はいかなる有限アーベル拡大の部分体でもない。$\blacksquare$

このように拡大次数が大きいこととガロア群の非可換性<!--mn:mn-90-1-->はまったく別の性質である。数論の分解式でいえば$\zeta_K(s) = \zeta(s)L(s, \rho_2)$と因数分解したとき、左側の$\zeta(s)$はすでに本書の射程に入る一方、右側の$L(s, \rho_2)$は$S_3$の$2$次元既約表現に付随する非アーベルなアルティン$L$関数であり、<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->が覆うディリクレ指標の族には含まれない。

::: margin mn-90-1 | 次数と非可換性の違い | 拡大次数が大きいこととガロア群の非可換性
円分体$\mathbb{Q}(e(1/18480))$は$\mathbb{Q}$上$3840$次の巨大な体ですが、ガロア群$(\mathbb{Z}/18480\mathbb{Z})^\times$が可換なため<!--ref:abelian-dedekind-short-intervals#thm-88-1|第{n}章 定理 {n}.1-->[第88章 定理 88.1](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-1)<!--/ref-->で扱えます。逆に$\mathbb{Q}(\sqrt[3]{2})$はわずか$3$次でも非アーベル分解体$L$に包まれており、ディリクレ指標だけでは分解できません。
:::

---

<a id="sec-90-2"></a>
## §90.2 全数体デデキントゼータの二つの公開命題と同値性

前小節で確かめた通り、2026年11月に公開されたアルポゲらの原版[`[Alp26]`](../references/bibliography.md#bib-alp26)およびサーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)から、直ちに一般の数体すべてのデデキントゼータ関数に対するリーマン予想（以下、数体のERHとも呼ぶ）が導かれるわけではない。ところが2026年12月に入ると、11月の成果とは別の系統・別の日付で、全数体のデデキントゼータ関数、有限位数のヘッケ$L$関数、およびアルティン$L$関数を直接の標的とする二つの形式証明記録が相次いで公表された。

機械的な検証報告を正しく読み解くには、二つの記録のファイル名、定式化の細部、および検証の範囲を混ぜずに点検する必要がある。まず第一の記録は、[`[OAI26]`](../references/bibliography.md#bib-oai26)（`openai/math`、2026年12月12日公開・論文日付12月11日、コミット版`0a7d702ba75d`）のfamily 384「The extended Riemann hypothesis for Dedekind zeta functions」である。

この記録の解説文書`lean/docs/384.md`と比較用ファイル`ComparatorChallenges/ExtendedRiemannHypothesis.lean`（第98〜111行）は、述語`IsDedekindZeta`と命題`ExtendedRiemannHypothesis`を定式化している。そこでは「任意の数体$K$と、$\mathbb{C} \setminus \{1\}$上で複素微分可能かつ$\operatorname{Re}(s) > 1$でデデキントゼータ関数$\zeta_K(s)$に一致する任意の全関数$Z\colon \mathbb{C} \to \mathbb{C}$に対し、開臨界帯$0 < \operatorname{Re}(s) < 1$内の$Z$の零点はすべて$\operatorname{Re}(s) = \frac{1}{2}$を満たす」という全称命題が採用されている。

注意すべき点として、この比較用命題の文自体には「そのような解析接続$Z$が存在すること」の主張は含まれていない。また同じfamily 384の`HeckeArtin.lean`（第66行および第102行以降）には、有限個のオイラー因子を除いた場合も含めて二つの命題が置かれている。一方は有限位数のヘッケ指標に対する有理型接続の存在・開臨界帯内の正則性・開臨界帯零点の$\operatorname{Re}(s) = \frac{1}{2}$上への配置であり、もう一方は有限ガロア群の有限次元複素表現に対するアルティン$L$関数の有理型接続の存在と開臨界帯内の零点および極が$\operatorname{Re}(s) = \frac{1}{2}$上にあるという主張であって、後者の文だけでは開臨界帯に極がないことまでは否定していない。

MITの**アンドリュー・サザーランド**（Andrew Sutherland）による2026年12月12日付の検証記録[`[SutERH26]`](../references/bibliography.md#bib-suterh26)は、これらfamily 384の5命題すべてが標準3公理（`propext`, `Classical.choice`, `Quot.sound`）のみに依存し、命題比較と独立証明チェッカーの再検査を通過したことを報告している。

これとは別に第二の記録として、アルポゲ、匿名共同研究者、およびClaudeによる2026年12月7日公開の問題群に対して12月12日に検査側が受領した解答群を検証した、サザーランド`project-zeros`の2026年12月13日付検査報告[`[SutZeros26]`](../references/bibliography.md#bib-sutzeros26)（全体の一覧は12月14日更新）がある。こちらの`ExtendedRiemannHypothesis.lean`の`Statement`は「任意の数体$F$に対し、ある整関数$Z\colon \mathbb{C} \to \mathbb{C}$が存在して、$\operatorname{Re}(s) > 1$ならば$Z(s) = (s - 1)\zeta_F(s)$が成り立ち、$\operatorname{Re}(s) > 0$における$Z$の零点はすべて$\operatorname{Re}(s) = \frac{1}{2}$を満たす」という極を除去した存在命題として書かれている。さらに同じ解答群に含まれる`ArtinHolomorphy.lean`の`ArtinLSeries.ArtinConjecture`は、非自明な既約複素表現に対するアルティン$L$関数が整関数へ解析接続されることを述べており、これらも機械検査を通過したと報告されている。

第一の記録の$Z$が$\zeta_K(s)$そのもの（$s = 1$での値は任意）を表すのに対し、第二の記録の$Z$は極を消した$(s - 1)\zeta_F(s)$の整関数延長を表すという違いがある。両者が開臨界帯$0 < \operatorname{Re}(s) < 1$の零点に関して同値であること、そして第一の記録の仮定を満たす解析接続$Z$自体が実際に存在することを、<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->を土台に自分の手で証明しよう。

<a id="thm-90-1"></a>
> **定理 90.1（デデキントゼータ関数の$\mathbb{C}\setminus\{1\}$接続の存在と二命題の開臨界帯同値性）**
> 任意の代数体$K$（実埋め込み$r_1$個、代表複素埋め込み$r_2$個、拡大次数$n = r_1 + 2r_2 \ge 1$）に対して次が成り立つ。
>
> 1. **解析接続と$s = 0, 1$での振る舞い**
>    <!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref--> (1)を自明指標$\chi = \mathbf{1}$（$\tau = 0$）に適用すると、$\zeta_K(s)$は$\mathbb{C} \setminus \{1\}$上の正則関数へ一意的に接続され、$s = 1$に非零の留数$\kappa_K \ne 0$をもつ$1$位の極を持つ（$s = 0$の完備関数の単純極はガンマ因子により打ち消される）。したがって、任意の複素数$c \in \mathbb{C}$に対して$Z_c(s) := \zeta_K(s)\ (s \ne 1),\ Z_c(1) := c$とおいた全関数$Z_c\colon \mathbb{C} \to \mathbb{C}$は第一の記録の仮定を満たし、また$Z^*(s) := (s - 1)\zeta_K(s)\ (s \ne 1),\ Z^*(1) := \kappa_K$は整関数となって$\operatorname{Re}(s) > 1$で$(s - 1)\zeta_K(s)$に一致する。
> 2. **開臨界帯における二命題の同値性**
>    全関数$Z_1\colon \mathbb{C} \to \mathbb{C}$が$\mathbb{C} \setminus \{1\}$上で正則かつ$\operatorname{Re}(s) > 1$で$\zeta_K(s)$に一致し、整関数$Z_2\colon \mathbb{C} \to \mathbb{C}$が$\operatorname{Re}(s) > 1$で$(s - 1)\zeta_K(s)$に一致するならば、任意の$s \in \mathbb{C} \setminus \{1\}$で
>
>    $$
>    Z_2(s) = (s - 1)\,Z_1(s)
>    $$
>
>    が成り立つ。とくに開臨界帯$0 < \operatorname{Re}(s) < 1$では$Z_1(s) = 0 \iff Z_2(s) = 0$が成立するため、第一の記録の命題（$Z_1$の開臨界帯零点が$\operatorname{Re}(s) = \frac{1}{2}$上に限ること）と、$Z_2$の開臨界帯零点が$\operatorname{Re}(s) = \frac{1}{2}$上に限ることとは同値である。

**証明.** **(1)** $[K : \mathbb{Q}] = r_1 + 2r_2 \ge 1$より$r_1 + r_2 \ge 1$である。<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref--> (1)を自明指標$\chi = \mathbf{1}$（$\tau = 0$）に適用すると、完備関数$\widehat{L}(s, \mathbf{1}) = L_\infty(s, \mathbf{1})\zeta_K(s)$は$\mathbb{C} \setminus \{0, 1\}$で正則かつ$s = 0$と$s = 1$に単純極を持つ有理型関数として全平面へ接続される。ここで無限素点因子は

$$
L_\infty(s, \mathbf{1}) = \pi^{-r_1 s/2}\Gamma\!\left(\frac{s}{2}\right)^{r_1} \cdot 2^{r_2}(2\pi)^{-r_2 s}\Gamma(s)^{r_2}
$$

である。<!--ref:gamma-function#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-gamma-function-and-reflection.md#thm-12-2)<!--/ref--> (2)より$1/\Gamma(w)$は$w \in \mathbb{Z}_{\le 0}$のみを単純零点とする整関数であるから、$L_\infty(s, \mathbf{1})^{-1}$も整関数である。

$s = 0$の近傍では$1/\Gamma(s/2)$と$1/\Gamma(s)$の各々が$s = 0$に$1$位の零点を持つため、積$L_\infty(s, \mathbf{1})^{-1}$は$s = 0$に$r_1 + r_2 \ge 1$位の零点を持つ。したがって$\zeta_K(s) = \widehat{L}(s, \mathbf{1})L_\infty(s, \mathbf{1})^{-1}$は$s = 0$で$1$位の極が少なくとも$1$個の零点で打ち消されて正則になる（零点位数は$r_1 + r_2 - 1 \ge 0$、詳しくは<!--ref:hecke-l-functions#sec-57-2|第{n}章 §{n}.2-->[第57章 §57.2](./ch57-hecke-characters-and-l-functions.md#sec-57-2)<!--/ref-->）。

一方$s = 1$では$\Gamma(\frac{1}{2}) = \sqrt{\pi},\ \Gamma(1) = 1$より$L_\infty(1, \mathbf{1}) = \pi^{-r_2} \ne 0$と有限非零である。ゆえに$\widehat{L}(s, \mathbf{1})$の$s = 1$における単純極がそのまま残り、$\zeta_K(s)$は$\mathbb{C} \setminus \{1\}$上正則で$s = 1$に留数$\kappa_K \ne 0$の単純極を持つ。$s = 1$での値$Z_c(1) = c$の選択は$\mathbb{C} \setminus \{1\}$上の正則性に影響せず、$(s - 1)\zeta_K(s)$は$s = 1$で除去可能特異点を持つため$Z^*(1) = \kappa_K$で整関数となる。

**(2)** 領域$\Omega := \mathbb{C} \setminus \{1\}$は連結な開集合であり、$\{\operatorname{Re}(s) > 1\} \subset \Omega$はその空でない開部分集合である。仮定より$(s - 1)Z_1(s)$と$Z_2(s)$はともに$\Omega$上で正則であり、$\operatorname{Re}(s) > 1$上では双方とも$(s - 1)\zeta_K(s)$に一致する。

したがって一致の定理（<!--ref:identity-continuation#thm-8-1|第{n}章 定理 {n}.1-->[第8章 定理 8.1](./ch08-identity-theorem-and-zeta-extension.md#thm-8-1)<!--/ref-->）により、$\Omega$全域で$Z_2(s) = (s - 1)Z_1(s)$が成り立つ。開臨界帯$0 < \operatorname{Re}(s) < 1$に属する任意の点$s$は$s \in \Omega$かつ$s - 1 \ne 0$を満たすため、$(s - 1)Z_1(s) = 0 \iff Z_1(s) = 0$が成り立ち、$Z_1(s) = 0 \iff Z_2(s) = 0$を得る。(1)より両方の仮定を満たす$Z_1, Z_2$が少なくとも$1$組ずつ存在するため、開臨界帯内の零点配置に関する両者の結論は同値である。$\blacksquare$

なお、第二の記録の`Statement`が条件域を$\operatorname{Re}(s) > 0$全体（$\operatorname{Re}(s) \ge 1$を含む）としている点には注意しよう。開臨界帯では$Z_1(s) = 0 \iff Z_2(s) = 0$であるが、$Z_c(1) = 0$と選んでも$Z_1$側の仮定は満たされるのに対し、$Z^*$のほうは$Z^*(1) = \kappa_K \ne 0$かつ古典的な$\operatorname{Re}(s) \ge 1$無零点性も含んでいる（<!--ex:epilogue#exr-90-2|問題 {n}.2-->[問題 90.2](../exercises/ex90.md#exr-90-2)<!--/ex-->）。

さらに大切な射程の限定を確認しておこう。2026年12月の両記録が扱ったヘッケ$L$関数はあくまで**有限位数**の指標（あるいは有限次元ガロア表現のアルティン$L$関数）までであり、<!--ref:hecke-l-functions#prop-57-1|第{n}章 命題 {n}.1-->[第57章 命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->で扱った無限位数のヘッケ量指標や、一般の保型形式・楕円曲線に付随する高次$L$関数のすべてまで広がったわけではない。

また、2026年12月15日時点のこれらの記録は、<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->で整理した公開検証の6段階に照らせば、形式証明の公開とカーネル・独立チェッカーによる機械検証の通過報告の段階にある。人間による数学的解読と精査、学術誌の査読付き出版、そしてクレイ数学研究所の公式認定（[`[CMI26]`](../references/bibliography.md#bib-cmi26)）とは別個の段階として区別して受け止めなければならない。

---

<a id="sec-90-3"></a>
## §90.3 もう一つのアルティン予想と零点位置の先

::: prereq
### 非自明零点の位数と零点個数公式$N(T)$ | <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#thm-17-3|定理 {n}.3-->[定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->
非自明零点の重複度$\operatorname{ord}_\rho(\xi)$、および高さ$T$までの計数公式$N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi} + O(\log T)$。

### 有限体乗法群の巡回性と原始根 | <!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref-->
有限乗法群$\mathbb{F}_p^\times$の巡回性、乗法位数$\operatorname{ord}_{\mathbb{F}_p^\times}(x)$の整除条件、および原始根の存在。

### 素数部分集合の相対自然密度 | <!--ref:primes-in-progressions#def-47-1|第{n}章 定義 {n}.1-->[第47章 定義 47.1](./ch47-nonvanishing-l1-and-dirichlet-theorem.md#def-47-1)<!--/ref-->
素数部分集合$\mathcal{A} \subseteq \mathcal{P}$に対する相対自然密度$\delta_{\mathrm{nat}}(\mathcal{A}) = \lim_{x \to \infty}\frac{\pi_{\mathcal{A}}(x)}{\pi(x)}$の定義。

### 無限位数ヘッケ量指標と楕円曲線の係数比較 | <!--ref:hecke-l-functions#prop-57-1|第{n}章 命題 {n}.1-->[第57章 命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->・<!--ref:mass-inner-product-theta#col-65-01|第{n}章 コラム-->[第65章 コラム](./ch65-mass-inner-product-and-genus-theta.md#col-65-01)<!--/ref-->
$\mathbb{Q}(i)$上の無限位数ヘッケ量指標の例、および楕円曲線$y^2 = x^3 + x^2 - x$の有理点と保型形式係数の対応。
:::

### 素数法の原始根とホーリイの条件付き定理

前節で触れたアルティン$L$関数の「正則性（極の不在）」とは別に、同じエミール・アルティンの名を冠したもう一つの有名な未解決予想——**アルティンの原始根予想**（Artin's primitive root conjecture）——がある。名前が同じであっても、前者が代数体上の$L$関数の極を問う問題であるのに対し、こちらは整数$g$が素数$p$を法として乗法群$\mathbb{F}_p^\times$を単独で生成する（すなわち$g \bmod p$が**原始根** primitive rootになる）素数がどれだけあるかを問う整数論の問題である。

まず手計算で雰囲気を掴もう。平方数$g = m^2$や$g = -1$は除外する（$g = -1$は$p \ge 5$で$(-1)^2 \equiv 1 \pmod p$となり位数$2 < p - 1$、平方数$g = m^2$は$p \nmid m$の奇素数で$g^{(p-1)/2} \equiv m^{p-1} \equiv 1 \pmod p$となり位数$\le \frac{p-1}{2}$）。そこで許される最小の正整数$g = 2$をとり、小さな奇素数$p$ごとに$\mathbb{F}_p^\times$での位数$\operatorname{ord}_{\mathbb{F}_p^\times}(2)$を計算してみる。

- **$p = 7$（非原始根）**
  $p - 1 = 6$に対し、$2^1 \equiv 2,\ 2^2 \equiv 4,\ 2^3 \equiv 1 \pmod 7$となるため位数は$3 < 6$であり、素因数$q = 2 \mid 6$について$2^{6/2} \equiv 1 \pmod 7$に引っかかる。
- **$p = 11$（原始根）**
  $p - 1 = 10$の素因数は$2, 5$であり、$2^{10/2} = 32 \equiv 10 \not\equiv 1 \pmod{11}$かつ$2^{10/5} = 4 \not\equiv 1 \pmod{11}$の双方を通過するため、位数は$10 = 11 - 1$である。
- **$p = 43$（$q = 3$による脱落）**
  $p - 1 = 42 = 2 \cdot 3 \cdot 7$において、$2^7 = 128 \equiv -1 \pmod{43}$より$q = 2$では$2^{21} \equiv (-1)^3 = -1 \not\equiv 1$、$q = 7$でも$2^6 = 64 \equiv 21 \not\equiv 1$となる。ところが$q = 3$に対して$2^{14} = (2^7)^2 \equiv (-1)^2 = 1 \pmod{43}$となり、実際$20^3 = 8000 = 186 \cdot 43 + 2 \equiv 2 \pmod{43}$と$2$が法$43$の$3$乗数になっているため、位数は$14$にとどまり原始根にならない。

この脱落の機構が、そのまま前節の数体$L_3 = \mathbb{Q}(e(1/3), \sqrt[3]{2})$へ直結する。任意の奇素数でこれを確かめる補題を証明しよう。

<a id="lem-90-1"></a>
> **補題 90.1（素数法における原始根判定と冪根分解条件）**
> 整数$g \in \mathbb{Z}$と奇素数$p \nmid g$をとる。
>
> 1. **原始根の必要十分条件**
>    $\operatorname{ord}_{\mathbb{F}_p^\times}(g \bmod p) = p - 1$であることと、$p - 1$を割り切るすべての素数$q$に対して$g^{(p - 1)/q} \not\equiv 1 \pmod p$であることは同値である。
> 2. **素数$q$による障害と多項式の完全分解**
>    素数$q$（$p \nmid qg$）に対し、次の$2$条件は同値である。
>    - (a) $q \mid (p - 1)$かつ$g^{(p - 1)/q} \equiv 1 \pmod p$。
>    - (b) $\mathbb{F}_p[X]$において$X^q - 1$と$X^q - g$がともに相異なる$1$次因子の積へ分解する。

**証明.** **(1)** $d := \operatorname{ord}_{\mathbb{F}_p^\times}(g \bmod p)$とおく。<!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (1)より$d \mid (p - 1)$かつ$g^m \equiv 1 \pmod p \iff d \mid m$である。もし$d = p - 1$なら、$p - 1$の任意の素因数$q$に対し$\frac{p - 1}{q} < p - 1 = d$ゆえ$d \nmid \frac{p - 1}{q}$、したがって$g^{(p - 1)/q} \not\equiv 1 \pmod p$。逆に$d < p - 1$なら$\frac{p - 1}{d} \ge 2$の素因数$q$を選べば$q \mid (p - 1)$かつ$d \mid \frac{p - 1}{q}$となるため、$g^{(p - 1)/q} \equiv 1 \pmod p$が成り立つ。

**(2)** <!--ref:finite-fields#lem-33-2|第{n}章 補題 {n}.2-->[第33章 補題 33.2](./ch33-polynomial-rings-and-finite-fields.md#lem-33-2)<!--/ref--> (2)より$\mathbb{F}_p^\times$は位数$p - 1$の巡回群ゆえ原始根$\gamma \in \mathbb{F}_p^\times$が存在し、$g \bmod p = \gamma^r$（$r \in \mathbb{Z}$）と書ける。また$p \nmid q$より$X^q - 1$と$X^q - g$の形式微分$qX^{q-1}$は$0$以外の共通根を持たないため、根を持つならば重複根はない。

**(a) $\implies$ (b)**
$q \mid (p - 1)$ゆえ$e := \frac{p - 1}{q} \in \mathbb{N}$とおくと、$\zeta := \gamma^e \in \mathbb{F}_p^\times$は位数$q$を持つから$1, \zeta, \dots, \zeta^{q - 1}$は$\mathbb{F}_p$内の$X^q - 1$の相異なる$q$個の根であり、$X^q - 1$は$1$次式の積に分解する。さらに$\gamma^{re} \equiv g^{(p - 1)/q} \equiv 1 \pmod p$と$\operatorname{ord}(\gamma) = p - 1 = qe$から$q \mid r$すなわち$r = q r_0$となるため、$x_j := \gamma^{r_0}\zeta^j$（$0 \le j < q$）は$\mathbb{F}_p$内の$X^q - g$の相異なる$q$個の根を与え、$X^q - g$も完全分解する。

**(b) $\implies$ (a)**
$X^q - 1$が$\mathbb{F}_p$に相異なる$q$個の根を持つため、それらは位数$p - 1$の群$\mathbb{F}_p^\times$の元として$Y^q = 1$の解$q$個をなし、ラグランジュの定理より$q \mid (p - 1)$となる（<!--ref:dirichlet-characters#lem-44-1|第{n}章 補題 {n}.1-->[第44章 補題 44.1](./ch44-dirichlet-characters-and-l-functions.md#lem-44-1)<!--/ref-->）。また$X^q - g$の$\mathbb{F}_p$上の根$x_0 = \gamma^{r_0}$が存在するため$g \equiv x_0^q \pmod p$となり、フェルマーの小定理（<!--ref:finite-fields#prop-33-1|第{n}章 命題 {n}.1-->[第33章 命題 33.1](./ch33-polynomial-rings-and-finite-fields.md#prop-33-1)<!--/ref--> (3)）より$g^{(p - 1)/q} \equiv x_0^{p - 1} \equiv 1 \pmod p$を得る。$\blacksquare$

補題 90.1 (2)(b)の「$\mathbb{F}_p[X]$内で$X^q - 1$と$X^q - g$がともに完全分解すること」は、代数的整数論の分解法則において、まさにクンマー拡大体$L_q := \mathbb{Q}(e(1/q), g^{1/q})$で素数$p$が完全分解することに対応している（$g = 2, q = 3$なら前節の$L = \mathbb{Q}(e(1/3), \sqrt[3]{2})$である）。各素数$q$ごとの除外割合を包除原理で足し上げる際、無限個の非アーベル体$L_k := \mathbb{Q}(e(1/k), g^{1/k})$（無平方$k \in \mathbb{N}$）における素数計数の誤差をすべて制御するために、それらのデデキントゼータ関数のリーマン予想が要請される。

この道筋を厳密に確立したのが、**クリストファー・ホーリイ**（Christopher Hooley）の1967年の定理[`[Hoo67]`](../references/bibliography.md#bib-hoo67)である（展開式の整理は**ピーター・モレー** Pieter Moreeの概説[`[Mor12]`](../references/bibliography.md#bib-mor12) 式(9)を参照）。同定理の正確な条件と結論は次の通りである：整数$g \ne -1$が平方数でなく、**すべての無平方正整数$k \in \mathbb{N}$に対する数体$L_k = \mathbb{Q}(e(1/k), g^{1/k})$のデデキントゼータ関数$\zeta_{L_k}(s)$がリーマン予想を満たすと仮定する**と、$g \bmod p$が原始根になる素数集合$\mathcal{P}_g := \{p \in \mathcal{P} : p \nmid g,\ \operatorname{ord}_{\mathbb{F}_p^\times}(g \bmod p) = p - 1\}$の素数全体に占める相対自然密度は

$$
\delta_{\mathrm{nat}}(\mathcal{P}_g)
= \lim_{x \to \infty} \frac{\#\{p \in \mathcal{P}_g : p \le x\}}{\pi(x)}
= \sum_{k=1}^\infty \frac{\mu(k)}{[L_k : \mathbb{Q}]} > 0 \tag{90.1}
$$

となる（一般には異なる素数$q$の条件が独立でないため単純な積$\prod_q \bigl(1 - \frac{1}{q(q - 1)}\bigr)$には一致しない場合があり、$g = 2$と$g = -3$の違いは<!--ex:epilogue#exr-90-3|問題 {n}.3-->[問題 90.3](../exercises/ex90.md#exr-90-3)<!--/ex-->で手計算する）。本書が<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->で導いたディリクレGRHは$k = 1, 2$にしか届かないが、前節で紹介した2026年12月の全数体デデキントゼータERHの結果を用いればホーリイの仮定がすべて満たされ、式(90.1)の正の自然密度の結論に届く。

ただしここでも、同じ[`[OAI26]`](../references/bibliography.md#bib-oai26)の原稿集に収められた別の記録を混同してはならない。`overview.tex`に収録されたfamily 029（2026年10月の公表原稿）は、各許容整数$g$ごとに定数$c_g > 0$が存在して十分大きなすべての実数$x$で二倍区間$(x, 2x)$内に少なくとも$c_g x / (\log x)^2$個の$\mathcal{P}_g$の素数が存在するという無限性の主張を扱っている<!--mn:mn-90-2-->。素数定理によれば$\pi(2x) - \pi(x) \sim \frac{x}{\log x}$であるから、$c_g x / (\log x)^2$の下界は無限性の主張であっても正の自然密度(90.1)は保証せず、また前節で触れたfamily 384に対する12月の検査記録[`[SutERH26]`](../references/bibliography.md#bib-suterh26)をfamily 029へ流用することもできない。

::: margin mn-90-2 | 無限性と正密度・検査対象の区別 | 無限性の主張を扱っている
$\pi(2x) - \pi(x)$が$x/\log x$の規模であるのに対し、$c_g x / (\log x)^2$は比率が$\frac{c_g}{\log x} \to 0$になる下界です。無限に多くの原始根素数があることと、素数全体の正の割合を占めることとは別の命題であり、family 384の機械検査をfamily 029に流用してはいけません。
:::

### 零点の実部の先に残る問い——単純零点・GUE・BSD予想

ここまで見てきた通り、$\zeta(s)$やディリクレ$L$関数、さらには数体のデデキントゼータ関数で「非自明零点の実部がすべて$\frac{1}{2}$である」と分かっても、零点について知りたいことがすべて尽くされたわけではない。零点の**重複度**、**局所的な間隔の統計**、そして**中心点での零点位数と算術的対象の一致**は、実部$\operatorname{Re}(\rho) = \frac{1}{2}$とは独立に立ち上がる問いである。

1. **単純零点予想とGUE局所統計**
   <!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->では零点の重複度$\operatorname{ord}_\rho(\xi)$を込みにして計数したが、すべての非自明零点$\rho$に対して$\operatorname{ord}_\rho(\xi) = 1$（すなわち重根が一切ない）が成り立つかという**単純零点予想**（simple zero conjecture）は、RHから自動的に従う命題ではない。

   さらに<!--ref:zeros#thm-17-3|第{n}章 定理 {n}.3-->[第17章 定理 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-3)<!--/ref-->のリーマン＝フォン・マンゴルトの公式$N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi} + O(\log T)$によれば、高さ$T$付近の連続する正の零点虚部$0 < \gamma_1 \le \gamma_2 \le \cdots$の平均間隔はおよそ$\frac{2\pi}{\log(T/(2\pi))}$である。たとえば$T = 100$付近では$\log\frac{100}{2\pi} \approx 2.77$ゆえ平均間隔が約$2.27$となり、この値で割って正規化した隣接間隔分布や多点相関がランダム行列理論の**GUE**（ガウス・ユニタリ・アンサンブル、Gaussian Unitary Ensemble）の予測と一致するかという問いもまた、実部$\operatorname{Re}(\rho) = \frac{1}{2}$とは別の問題として残る。

   **エマヌエル・カルネイロ**（Emanuel Carneiro）、**ヴァンダン・チャンディー**（Vorrapan Chandee）、**フリードリヒ・リットマン**（Friedrich Littmann）、**マイカ・ミリノヴィッチ**（Micah B. Milinovich）の論文[`[CCLM14]`](../references/bibliography.md#bib-cclm14)序論が整理している通り、二点相関の帯制限された情報だけでは単純零点性や局所統計の全体までは決定できない。最も単純な模型として、ある整関数$F(s)$に対して$F(s)^2$を作ってみれば、零点の位置$\{s \in \mathbb{C} : F(s) = 0\}$は$1$点も動かないにもかかわらず全零点の重複度が$2$倍になり、正規化された隣接間隔の半分が$0$に潰れて統計が一変することが直ちに分かる（<!--ex:epilogue#exr-90-2|問題 {n}.2-->[問題 90.2](../exercises/ex90.md#exr-90-2)<!--/ex-->）。
2. **BSD予想（バーチ＝スウィンナートン・ダイアー予想）**
   もう一つの大きな未解決問題が、**アンドリュー・ワイルズ**（Andrew Wiles）による公式問題解説[`[WilesBSD]`](../references/bibliography.md#bib-wilesbsd)に記された**バーチ＝スウィンナートン・ダイアー予想**（Birch and Swinnerton-Dyer conjecture、**BSD予想**）である。有理数体$\mathbb{Q}$上の楕円曲線$E$（たとえば<!--ref:mass-inner-product-theta#col-65-01|第{n}章 コラム-->[第65章 コラム](./ch65-mass-inner-product-and-genus-theta.md#col-65-01)<!--/ref-->で見た$y^2 = x^3 + x^2 - x$）に対し、各素数$p$での$\mathbb{F}_p$-有理点個数から組み立てるハッセ＝ヴェイユ$L$関数$L(E, s)$は、算術的な正規化では関数等式の中心と臨界線が$\operatorname{Re}(s) = 1$に置かれる（解析的正規化の$s \mapsto s + \frac{1}{2}$平行移動に相当する）。

   モーデル＝ヴェイユの定理により$E$の有理点群$E(\mathbb{Q})$は有限生成アーベル群$\mathbb{Z}^r \oplus E(\mathbb{Q})_{\mathrm{tors}}$の形をとり、その自由階数$r = \operatorname{rank} E(\mathbb{Q}) \in \mathbb{Z}_{\ge 0}$が有理点の「無限にある独立な方向の数」を測る。BSD予想の第一部（階数部分）は、中心点$s = 1$における解析的零点位数と代数的な階数が一致すること、すなわち

   $$
   \operatorname{ord}_{s=1} L(E, s) = \operatorname{rank} E(\mathbb{Q})
   $$

   を主張する（たとえば[`[LMFDB20]`](../references/bibliography.md#bib-lmfdb20)に収録された楕円曲線$y^2 = x^3 + x^2 - x$では$E(\mathbb{Q})$が有限群で$r = 0$、中心値も$L(E, 1) \ne 0$で零点位数$0$と一致する一方、有理点が無限にある曲線では$s = 1$が零点になる）。

   ここで二つの混同を避けなければならない<!--mn:mn-90-3-->。第$1$に、$L(E, s)$は重さ$2$の尖点形式に対応する$\mathrm{GL}_2$の保型$L$関数であり（虚数乗法を持つ特別な楕円曲線であっても<!--ref:hecke-l-functions#prop-57-1|第{n}章 命題 {n}.1-->[第57章 命題 57.1](./ch57-hecke-characters-and-l-functions.md#prop-57-1)<!--/ref-->と同様の無限位数のヘッケ量指標となる）、本書のディリクレGRHからも前節の有限位数記録からもそのGRHは従わない。第$2$に、仮に$L(E, s)$のGRH（すべての臨界帯零点が$\operatorname{Re}(s) = 1$上にあること）が分かったとしても、中心点$s = 1$はもともと臨界線$\operatorname{Re}(s) = 1$の上にあるため、$\operatorname{ord}_{s=1} L(E, s)$が$0, 1, 2, \dots$のどの整数になるか、まして代数的階数$r$と等しいかは零点の実部だけでは一切決まらない。

   ::: margin mn-90-3 | 中心点での位数と臨界線 | ここで二つの混同を避けなければならない
   BSD予想で問われる点$s = 1$（解析的正規化なら$s = \frac{1}{2}$）は、最初から臨界線そのものの上にあります。「臨界線から外れた零点がない」というGRHと、「臨界線のど真ん中の点$s = 1$で何回$0$になるか」というBSD予想は、測っている幾何学的対象が異なります。
   :::

   また、解析的階数が$0$や$1$に限られる場合に成立する個別の既知定理と、任意の階数$r$（とくに$r \ge 2$を含む一般形）に対する未解決のBSD予想全体とを混同してはならない。

---

<a id="sec-90-4"></a>
## §90.4 短区間の対数隙間と篩の偶奇障壁

::: prereq
### メビウスの反転公式と級数尾部の積分比較 | <!--ref:arithmetic-abel#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref-->・<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref-->
ディリクレ畳み込みのメビウス反転$g = f * \mathbf{1} \iff f = g * \mu$、および$\sum_{r > R} r^{-2} \le R^{-1}$の積分・部分分数評価。

### リウヴィル関数の完全乗法性と平方数の検出 | <!--ex:zeta-euler#exr-4-4|第{n}章 問題 {n}.4-->[第4章 問題 4.4](../exercises/ex04.md#exr-4-4)<!--/ex-->
$\lambda(n) = (-1)^{\Omega(n)}$の完全乗法性、および約数和恒等式$\sum_{d \mid n} \lambda(d) = \mathbf{1}_{\square}(n)$。

### メルテンス関数$M(x)$の無条件漸近評価 | <!--ex:zero-free-classical-wall#exr-31-1|第{n}章 問題 {n}.1-->[第31章 問題 31.1](../exercises/ex31.md#exr-31-1)<!--/ex-->
無条件の素数定理の手法から導かれるメルテンス関数の漸近評価$M(x) = \sum_{n \le x} \mu(n) = o(x)$。

### 算術級数と短区間における平方根誤差 | <!--ref:unconditional-consequences#thm-87-2|第{n}章 定理 {n}.2-->[第87章 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->・<!--ref:abelian-dedekind-short-intervals#thm-88-2|第{n}章 定理 {n}.2-->[第88章 定理 88.2](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-2)<!--/ref-->
RH・ディリクレGRHのもとでの算術級数漸近公式と短区間素数存在評価、およびルジャンドル予想の区間幅との対比。
:::

### ルジャンドル予想に残る対数因子と二点同時の素数条件

素数分布そのものに視線を戻そう。冒頭で掲げた問いの一つは、素数の個数が平方根程度の精度で読めるのになぜ素数の並び方の予想がなお残るのか、であった。まず$1$点の存在を問う**ルジャンドル予想**（Legendre's conjecture：すべての自然数$n \in \mathbb{N}$に対して$n^2 < p < (n + 1)^2$を満たす素数$p$が存在するか）を振り返ると、<!--ref:abelian-dedekind-short-intervals#thm-88-2|第{n}章 定理 {n}.2-->[第88章 定理 88.2](./ch88-abelian-fields-and-short-interval-primes.md#thm-88-2)<!--/ref-->で何が足りなかったかは定量的にはっきりしていた。

<!--ref:unconditional-consequences#lem-87-1|第{n}章 補題 {n}.1-->[第87章 補題 87.1](./ch87-consequences-for-primes.md#lem-87-1)<!--/ref-->のように単位高さあたり$O(\log T)$個の零点が密集するため、RH（およびドゥデク＝グルニエ＝モルテニの手法）を用いても、すべての$x$について区間$(x, x + h]$に素数が保証される幅は$h \ge c\sqrt{x}\log x$にとどまる。ところが$x = n^2$のとき次の平方数までの幅は$(n + 1)^2 - n^2 = 2n + 1 = 2\sqrt{x} + 1$しかなく、$h$に残る$\log x = 2\log n$の因子ひとつぶんだけ区間が狭いのである。

これに対し、冒頭の双子素数予想や**強いゴールドバッハ予想**（strong Goldbach conjecture：$2$より大きいすべての偶数$2N \ge 4$が$2$つの素数の和$p_1 + p_2 = 2N$として表せるか）は、短い区間に$1$個の素数を探すルジャンドル予想とも質を異にする。なぜなら、これらは**二つの整数が同時に素数である**という二点相関を問うているからである。

素数全体の指示関数$\mathbf{1}_{\mathcal{P}}(n)$（$n \in \mathcal{P}$で$1$、$n = 1$や合成数・$2$乗以上の素数冪では$0$）を用いれば、素数冪を無断で混ぜない正確な計数関数は

$$
\begin{aligned}
T_2(x) &:= \sum_{1 \le n \le x} \mathbf{1}_{\mathcal{P}}(n)\,\mathbf{1}_{\mathcal{P}}(n + 2), \\
G(2N) &:= \sum_{n = 1}^{2N - 1} \mathbf{1}_{\mathcal{P}}(n)\,\mathbf{1}_{\mathcal{P}}(2N - n) \qquad (N \in \mathbb{N},\ N \ge 2)
\end{aligned}
$$

と表される（明示公式で扱いやすいフォン・マンゴルト積$\Lambda(n)\Lambda(n + 2)$へ移すときの$(7, 9)$や$(25, 27)$のような素数冪対の誤差は<!--ex:epilogue#exr-90-4|問題 {n}.4-->[問題 90.4](../exercises/ex90.md#exr-90-4)<!--/ex-->で評価する）。双子素数予想は$\lim_{x \to \infty} T_2(x) = \infty$、強いゴールドバッハ予想はすべての$N \ge 2$で$G(2N) \ge 1$を主張する。

### 篩の偶奇障壁——$x = 20$の計算とリウヴィル模型

なぜディリクレGRHによって任意の固定法$q$の算術級数で誤差$O_q(\sqrt{x}(\log x)^2)$（<!--ref:unconditional-consequences#thm-87-2|第{n}章 定理 {n}.2-->[第87章 定理 87.2](./ch87-consequences-for-primes.md#thm-87-2)<!--/ref-->）が従っても、$T_2(x) \to \infty$や$G(2N) \ge 1$がすぐには導けないのだろうか。その構造的な壁が**篩の偶奇障壁**（parity barrier in sieve theory）である。

ここで一つの落とし穴に注意しよう。それは素因数の重複度込み個数$\Omega(n) = \sum_{p \in \mathcal{P}} \nu_p(n)$が偶数か奇数かを指し、<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->の<!--ex:zeta-euler#exr-4-4|問題 {n}.4-->[問題 4.4](../exercises/ex04.md#exr-4-4)<!--/ex-->で導入したリウヴィル関数$\lambda(n) = (-1)^{\Omega(n)}$の符号が核心である。この意味での偶奇は二で割った余りとは異なる<!--mn:mn-90-4-->。

::: margin mn-90-4 | 偶奇障壁における偶奇の意味 | この意味での偶奇は二で割った余りとは異なる
篩法で区別しにくい「偶奇」とは、整数$n$自身が偶数か奇数か（$n \bmod 2$）ではなく、素因子の個数$\Omega(n)$の偶奇です。素数は$\Omega(p) = 1$で奇、$2$素数の積は$\Omega(p_1 p_2) = 2$で偶となるため、素因数個数の偶奇に反応しない量を見分ける難しさがここにあります。
:::

定理を証明する前に、$x = 20$までを手で並べて様子を確かめよう。$1 \le n \le 20$の各整数について$\Omega(n)$と$\lambda(n) = (-1)^{\Omega(n)}$、および二つの非負重み$w_+(n) := 1 + \lambda(n),\ w_-(n) := 1 - \lambda(n)$を計算すると次の表になる。

| $n$ | 素因数分解 | $\Omega(n)$ | $\lambda(n)$ | $w_+(n) = 1 + \lambda(n)$ | $w_-(n) = 1 - \lambda(n)$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $1$ | $1$ | $0$ | $+1$ | $2$ | $0$ |
| $2, 3, 5, 7, 11, 13, 17, 19$ | 素数（$8$個） | $1$ | $-1$ | $0$ | $2$ |
| $4, 6, 9, 10, 14, 15$ | $2$素数の積（$6$個） | $2$ | $+1$ | $2$ | $0$ |
| $8, 12, 18, 20$ | $3$素数の積（$4$個） | $3$ | $-1$ | $0$ | $2$ |
| $16$ | $2^4$（$1$個） | $4$ | $+1$ | $2$ | $0$ |

数え上げると、$1 \le n \le 20$のうち$\lambda(n) = +1$（$\Omega(n)$が偶数）の整数は$1 + 6 + 1 = 8$個、$\lambda(n) = -1$（$\Omega(n)$が奇数）の整数は$8 + 4 = 12$個である。よってリウヴィル関数の部分和$L(x) := \sum_{1 \le n \le x} \lambda(n)$は$L(20) = 8 - 12 = -4$となる。そして極端なことに、$w_+(n) = 1 + \lambda(n)$は素数でことごとく$0$になって**素数を一つも残さない**のに対し、$w_-(n) = 1 - \lambda(n)$はすべての素数に$2$倍の重みを与える。

それにもかかわらず、$w_+$と$w_-$は「固定した整数$d$の倍数がどれだけ含まれるか」という篩の入力データにおいて、漸近的な主項が完全に一致する。なぜそうなるのかを、既習の定理だけから自力で証明しよう。

<a id="thm-90-2"></a>
> **定理 90.2（リウヴィル部分和$L(x) = o(x)$と偶奇篩模型の主項一致）**
> リウヴィル関数$\lambda(n) := (-1)^{\Omega(n)}$（$n \in \mathbb{N}$）と部分和$L(x) := \sum_{1 \le n \le x} \lambda(n)$（$x \ge 1$、$0 \le x < 1$で$L(x) := 0$）に対して次が成り立つ。
>
> 1. **平方因子分解とメビウス和表示**
>    すべての$n \in \mathbb{N}$で$\lambda(n) = \sum_{r^2 \mid n} \mu(n/r^2)$が成り立つ。したがって任意の実数$x \ge 1$に対して、メルテンス関数$M(u) := \sum_{1 \le m \le u} \mu(m)$を用いて
>
>    $$
>    L(x) = \sum_{1 \le r \le \sqrt{x}} M\!\left(\frac{x}{r^2}\right)
>    $$
>
>    と表せる。
> 2. **無条件の漸近消滅$L(x) = o(x)$**
>    $\lim_{x \to \infty} \frac{L(x)}{x} = 0$（すなわち$L(x) = o(x)$）が成り立つ。
> 3. **非負重み$1 \pm \lambda(n)$の倍数分布一致**
>    任意の固定した正整数$d \in \mathbb{N}$と任意の実数$x \ge 1$に対して
>
>    $$
>    \sum_{\substack{1 \le n \le x \\ d \mid n}} \bigl(1 \pm \lambda(n)\bigr)
>    = \left\lfloor \frac{x}{d}\right\rfloor \pm \lambda(d)\,L\!\left(\frac{x}{d}\right)
>    = \frac{x}{d} + o_d(x) \qquad (x \to \infty) \tag{90.2}
>    $$
>
>    が成り立つ（同じ式(90.2)は任意の算術級数$n \equiv a \pmod d$に対する固定法の篩でも主項の共通性を反映する）。

**証明.** **(1)** <!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->の<!--ex:zeta-euler#exr-4-4|問題 {n}.4-->[問題 4.4](../exercises/ex04.md#exr-4-4)<!--/ex--> (2)より、すべての$n \in \mathbb{N}$で$(\lambda * \mathbf{1})(n) = \mathbf{1}_{\square}(n)$（平方数なら$1$、そうでなければ$0$）が成り立つ。両辺にメビウスの反転公式（<!--ref:arithmetic-abel#thm-2-2|第{n}章 定理 {n}.2-->[第2章 定理 2.2](./ch02-arithmetic-and-abel-summation.md#thm-2-2)<!--/ref--> (1)）を適用すると

$$
\lambda(n)
= (\mathbf{1}_{\square} * \mu)(n)
= \sum_{k \mid n} \mathbf{1}_{\square}(k)\,\mu\!\left(\frac{n}{k}\right)
= \sum_{r^2 \mid n} \mu\!\left(\frac{n}{r^2}\right)
$$

を得る（各平方約数$k \mid n$に対し$k = r^2$を満たす$r \in \mathbb{N}$は一意に定まる）。実数$x \ge 1$に対し、条件「$1 \le n \le x$かつ$r^2 \mid n$」は$m := n/r^2 \in \mathbb{N}$を介して「$1 \le r \le \sqrt{x}$かつ$1 \le m \le x/r^2$」と$1$対$1$に対応するため、和の順序を交換して

$$
L(x)
= \sum_{1 \le n \le x} \sum_{r^2 \mid n} \mu\!\left(\frac{n}{r^2}\right)
= \sum_{1 \le r \le \sqrt{x}} \sum_{1 \le m \le x/r^2} \mu(m)
= \sum_{1 \le r \le \sqrt{x}} M\!\left(\frac{x}{r^2}\right)
$$

が従う。

**(2)** <!--ch:zero-free-classical-wall-->[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->の<!--ex:zero-free-classical-wall#exr-31-1|問題 {n}.1-->[問題 31.1](../exercises/ex31.md#exr-31-1)<!--/ex--> (1)で無条件に証明された通り$M(u) = o(u)$（$u \to \infty$）であり、また自明な三角不等式よりすべての$u \ge 1$で$\lvert M(u)\rvert \le u$である。任意の$\varepsilon > 0$をとる。

まず$\frac{1}{R} < \frac{\varepsilon}{2}$を満たす整数$R \ge 1$を一つ固定する。$u \to \infty$で$M(u)/u \to 0$ゆえ、ある閾値$U_0 \ge 1$が存在してすべての$u \ge U_0$で$\lvert M(u)\rvert < \frac{\varepsilon}{4} u$が成り立つ。

ここで$x \ge R^2 U_0$となる任意の実数$x$をとると、$\sqrt{x} \ge R$であり、さらに$1 \le r \le R$を満たす各$r$について$\frac{x}{r^2} \ge \frac{x}{R^2} \ge U_0$となる。(1)の和を有限頭部$1 \le r \le R$と尾部$R < r \le \sqrt{x}$に分けると

$$
\begin{aligned}
\lvert L(x)\rvert
&\le \sum_{r = 1}^{R} \left\lvert M\!\left(\frac{x}{r^2}\right)\right\rvert
+ \sum_{R < r \le \sqrt{x}} \left\lvert M\!\left(\frac{x}{r^2}\right)\right\rvert \\
&\le \frac{\varepsilon}{4} \sum_{r = 1}^{R} \frac{x}{r^2}
+ \sum_{r > R} \frac{x}{r^2}
\end{aligned}
$$

を得る。ここで<!--ref:zeta-euler#lem-4-1|第{n}章 補題 {n}.1-->[第4章 補題 4.1](./ch04-zeta-and-euler-product.md#lem-4-1)<!--/ref--> (1)（$\sum_{r=1}^\infty r^{-2} < 2$および尾部評価$\sum_{r > R} r^{-2} \le \sum_{r=R+1}^\infty \frac{1}{r(r - 1)} = \frac{1}{R}$）を用いれば、

$$
\frac{\lvert L(x)\rvert}{x}
\le \frac{\varepsilon}{4}\cdot 2 + \frac{1}{R}
< \frac{\varepsilon}{2} + \frac{\varepsilon}{2}
= \varepsilon
$$

となる。任意の$\varepsilon > 0$で十分大きなすべての$x$に対し$\lvert L(x)\rvert/x < \varepsilon$となるため、$L(x) = o(x)$が証明された。

**(3)** 固定した$d \in \mathbb{N}$と$x \ge 1$に対し、$d \mid n$を満たす$1 \le n \le x$は$n = dm$（$1 \le m \le x/d$）と一意に表せる。<!--ch:zeta-euler-->[第4章](./ch04-zeta-and-euler-product.md)<!--/ch-->の<!--ex:zeta-euler#exr-4-4|問題 {n}.4-->[問題 4.4](../exercises/ex04.md#exr-4-4)<!--/ex--> (1)の完全乗法性より$\lambda(dm) = \lambda(d)\lambda(m)$ゆえ、

$$
\begin{aligned}
\sum_{\substack{1 \le n \le x \\ d \mid n}} \bigl(1 \pm \lambda(n)\bigr)
&= \sum_{1 \le m \le x/d} 1 \pm \lambda(d)\sum_{1 \le m \le x/d} \lambda(m) \\
&= \left\lfloor \frac{x}{d}\right\rfloor \pm \lambda(d)\,L\!\left(\frac{x}{d}\right)
\end{aligned}
$$

が成り立つ。$0 \le \frac{x}{d} - \lfloor\frac{x}{d}\rfloor < 1$および(2)の$L(x/d) = o(x/d) = o_d(x)$より、右辺は$x \to \infty$で$\frac{x}{d} + o_d(x)$となる。$\blacksquare$

なお、上の$x = 20$の例でも(1)を検算できる：$\sqrt{20} \approx 4.47$ゆえ$r = 1, 2, 3, 4$に対し$M(20) = -3,\ M(5) = -2,\ M(2) = 0,\ M(1) = 1$となり、和は$-3 - 2 + 0 + 1 = -4 = L(20)$と厳密に一致する。

ここで、定理 90.2が何を意味し、何を意味しないのかを誤解なく切り分けておこう。この定理は「いかなる数学的手法を用いても双子素数予想が永遠に解けない」と証明するものではない。この定理が示しているのは、**各法$d$の倍数集合上の個数$\sum_{n \le x,\, d \mid n} w(n) = \frac{x}{d} + (\text{小さい残差})$のみから素数を拾い上げようとする篩の枠組みだけでは、素数を$0$個にする重み$1 + \lambda$と$2$倍にする重み$1 - \lambda$の差を主項から区別できない**という構造的限界である（同じ趣旨の線形篩・組み合わせ篩の限界の分析は、**Polymath8b**の論文[`[Pol14]`](../references/bibliography.md#bib-pol14) §8でも詳しく論じられている）。

ディリクレGRHが改良してくれるのは算術級数の誤差項、つまり篩に入力する「残差の水平分布」の側であり、偶奇を識別する情報そのものではない。近年[`[Pol14]`](../references/bibliography.md#bib-pol14)を含む一団の素数間隔研究が有界間隔（$\liminf_{n \to \infty}(p_{n+1} - p_n) \le 246$）に到達できたのは、「幅の決まった多数の候補$(n + h_1, \dots, n + h_k)$の中に**少なくとも$2$個**の素数がある」という問いへずらすことで偶奇障壁を迂回したためであり、$k = 2$の双子素数$(n, n + 2)$にはなお別の突破口が要る。これが、冒頭の問い——「素数の総数を平方根誤差で読めても、なぜ双子素数をすぐには見つけられないのか」——への答えである。

---

<a id="sec-90-5"></a>
## §90.5 テータリフトの展望と未来への読書案内

::: prereq
### 二次ひねり残差とディリクレGRHの片側帰着 | <!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->
補助法$q_0 = 18480 q'$と二次指標$\chi_{-d}$による非負重み残差$R_{q_0}(x)$の片側上界からの帰着。

### CMテータ原点微分の付値下界とベーレント球面 | <!--ref:inert-prime-divisibility#thm-67-1|第{n}章 定理 {n}.1-->[第67章 定理 67.1](./ch67-cm-normal-form-and-inert-divisibility.md#thm-67-1)<!--/ref-->・<!--ref:admissible-data-scales#thm-69-1|第{n}章 定理 {n}.1-->[第69章 定理 69.1](./ch69-admissible-data-and-scale-parameters.md#thm-69-1)<!--/ref-->
周期尺度$J$正規化による$p$進整性・不活性素数付値下界と、球面疎集合を用いた許容データの存在。

### 保型シーソー恒等式とラリス内積・数体の積公式 | <!--ref:seesaw-theta-chains#thm-71-2|第{n}章 定理 {n}.2-->[第71章 定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->・<!--ref:height-product-formula#sec-78-2|第{n}章 §{n}.2-->[第78章 §78.2](./ch78-basis-completion-and-product-formula.md#sec-78-2)<!--/ref-->
定数吸収による一斉等式$\iota_\xi(z_\varphi) = B_{\xi, \Psi_\xi}\varphi$、および積公式による付値下界の実素点への反転。

### 全関数化のもとでのLean命題定義の監査 | <!--ref:lean-verification#sec-84-2|第{n}章 §{n}.2-->[第84章 §84.2](./ch84-lean-formal-verification.md#sec-84-2)<!--/ref-->
命題の型シグネチャ・量化範囲・境界定義と数式の意味を照合する監査の技法。
:::

### 連鎖テータリフトを別の保型形式へ運ぶための課題

では、<!--ch:theta-kernels-seesaw..grh-rh-completion-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で組み立てた連鎖テータリフトの機構を、前々節で残った楕円曲線$L(E, s)$や一般の保型$L$関数（$\mathrm{GL}_r$上の保型形式）へそのまま拡張できるだろうか。この拡張が可能かどうかもまた推測・展望に属する未解決の領域であるが、すでに学んだ道具に照らして「どこに新しい構成が必要か」を少なくとも3箇所、具体的に特定できる。

1. **片側帰着における非負重みと局所パラメータの制御**
   <!--ref:quadratic-twist-reduction#cor-51-1|第{n}章 系 {n}.1-->[第51章 系 51.1](./ch51-quadratic-twist-one-sided-reduction.md#cor-51-1)<!--/ref-->でランダウの正値性定理が使えたのは、$\lvert\chi_{-d}(n)\rvert \le 1$ゆえ重み$\Lambda(n)(1 - \chi_{-d}(n))\mathbf{1}_{n \equiv 1 \pmod{q_0}} \ge 0$がすべての$n$で非負になったからであった。しかし一般の$\mathrm{GL}_r$（$r \ge 2$）の保型$L$関数では、ディリクレ係数や佐武パラメータの大きさが最初から$1$以下に抑えられているとは限らず（一般のラマヌジャン予想自体が大問題である）、またランキン＝セルバーグ畳み込み$L(s, \pi \times \widetilde{\pi})$で非負係数を作ると$L$関数の次数が$r^2$に増え、極と零点密度の分離を組み立て直す必要がある。
2. **近似等長性・二次モーメントと二重化局所因子の延長**
   <!--ch:theta-kernels-seesaw..chain-determinant-hecke-ratios-->[第70章](./ch70-theta-kernels-and-seesaw-duality.md)〜[第77章](./ch77-comparison-lifts-and-hecke-ratios.md)<!--/ch-->では、ユニタリ双対対の上下の鎖が<!--ref:seesaw-theta-chains#thm-71-2|第{n}章 定理 {n}.2-->[第71章 定理 71.2](./ch71-theta-lifts-and-seesaw-duality.md#thm-71-2)<!--/ref-->の一斉等式で結ばれ、下段の二次モーメントによる独立列抽出（定理B）と、ラリス二重化内積公式（[`[Ral84]`](../references/bibliography.md#bib-ral84)）によるグラム行列式比への目標ヘッケ$L$値比の出力が噛み合っていた。別の保型形式の族を標的にするには、鎖の長さ$m$と空間の階数が増大するもとでも近似等長性と二次モーメントが崩れず、かつ分岐素点を含む局所ゼータ積分・局所因子から目的の$L$値比を抽出できる新たな双対対または周期公式が必要になる。
3. **CM周期正規化・$p$進整性と積公式の舞台**
   <!--ref:height-product-formula#sec-78-2|第{n}章 §{n}.2-->[第78章 §78.2](./ch78-basis-completion-and-product-formula.md#sec-78-2)<!--/ref-->の算術的下界（定理C）は、総定値ユニタリ群上の代数的保型形式とCM体上の標準テータ核（<!--ref:inert-prime-divisibility#thm-67-1|第{n}章 定理 {n}.1-->[第67章 定理 67.1](./ch67-cm-normal-form-and-inert-divisibility.md#thm-67-1)<!--/ref-->）が持つCM周期尺度$J$での$p$進整性と不活性素数付値下界を、数体の積公式によって実素点側の下界へ反転させることで機能した。たとえば上半平面上のマース尖点形式のように幾何学的なCM特殊値を持たない保型形式では、$\iota_p\colon \mathbb{C} \to \mathbb{C}_p$を通じて数体の積公式に載せる代数的整性そのものを何で代替するかが未開拓の課題になる。

一方で、**アンドレ・ヴェイユ**（André Weil）のメタプレクティック表現[`[Weil1964]`](../references/bibliography.md#bib-weil1964)、**ロジャー・ハウ**（Roger Howe）の双対対[`[How79]`](../references/bibliography.md#bib-how79)、**スティーヴン・クドラ**（Stephen S. Kudla）のシーソー原理[`[Kud84]`](../references/bibliography.md#bib-kud84)が育ててきたテータ対応は、まさに**ロバート・ラングランズ**（Robert Langlands）がヴェイユ宛の1967年の手紙[`[Lang67]`](../references/bibliography.md#bib-lang67)で描いた**関手性**（functoriality）——ある群の保型表現や$L$関数を別の群へ移し替える大域的対応——の最も具体的な実現例である。連鎖テータリフトの幾何・算術の橋が関手性の網と交差することで、さらなる高次の$L$関数へ道が開かれる可能性は、今後の数論における魅力的な展望として開かれている<!--mn:mn-90-5-->。

::: margin mn-90-5 | 証明済みの範囲と将来の展望 | 今後の数論における魅力的な展望
ここで挙げた一般の保型$L$関数への拡張は、まだ証明が存在しない研究上の見通しです。<!--ch:cm-theta-behrend..grh-rh-completion-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->で具体的に使えた「CM正規形」「総定値ユニタリ群の有限類集合」「実二次ひねりの非負重み」のどれを保ち何を置き換えるかが、次の探求の焦点になります。
:::

### 人とAIによる検証の次の仕事

研究の道具としての**証明支援系**（proof assistant）やAIとの協働に目を向けると、2026年11月〜12月の出来事は「自動証明が一つ通れば研究が終わる」のではなく、人と計算機の新たな分業が始まったことを示している。<!--ch:lean-verification..verification-stages-->[第84章](./ch84-lean-formal-verification.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->の視点と§90.1の実践から、次の仕事として少なくとも三つの課題が浮かぶ。

- **背景入力定理の形式化**
  2026年11月〜12月の形式証明は標準3公理への依存を監査したものの、個々の命題を人間が読む際には既存の教科書定理との対応づけが欠かせない。たとえば本書第IV部で用いた射影モデル（[`[Poo06]`](../references/bibliography.md#bib-poo06)）や有理性・関数等式（[`[Han96]`](../references/bibliography.md#bib-han96)）、あるいは<!--ref:hecke-l-functions#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-hecke-characters-and-l-functions.md#thm-57-1)<!--/ref-->（[`[Paulin]`](../references/bibliography.md#bib-paulin), [`[RV99]`](../references/bibliography.md#bib-rv99)）のような標準定理の全体系を汎用ライブラリへ整備し続ける地道な形式化が必要である。
- **仮定・境界条件・原文比較の点検**
  §90.1で実際に読み比べた通り、同じ「デデキントゼータのERH」であっても、[`[OAI26]`](../references/bibliography.md#bib-oai26)の`IsDedekindZeta`は解析接続の存在を仮定側に置いて$s = 1$の値を不問にする一方、[`[SutZeros26]`](../references/bibliography.md#bib-sutzeros26)の`Statement`は極を除去した整関数$(s - 1)\zeta_F(s)$の存在と$\operatorname{Re}(s) > 0$を主張する。また`HeckeArtin.lean`が開臨界帯内の極の位置を臨界線上に制限するだけで極の不在までは単独で述べないのに対し、`ArtinHolomorphy.lean`は整関数性を直接述べる。このようにLeanの型シグネチャと古典文献の定式化を一行ずつ照合し、暗黙の仮定や全関数化の規約を見落とさない仕事は、人間の数学者にしか担えない監査である（[`[Sut26]`](../references/bibliography.md#bib-sut26), [`[SutERH26]`](../references/bibliography.md#bib-suterh26)）。
- **巨大証明の圧縮と人間による査読・再構成**
  約1,700万行の原版[`[Alp26]`](../references/bibliography.md#bib-alp26)が約30万行の短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)へ整理され、さらにルビンスタインの解説ノート[`[Rub26]`](../references/bibliography.md#bib-rub26)や**レオニダス・アスキアナキス**（Leonidas Askianakis）の58ステップ逆向き監査[`[Ask26]`](../references/bibliography.md#bib-ask26)へと凝縮されていく過程は、クレイ数学研究所の2026年12月4日声明[`[CMI26]`](../references/bibliography.md#bib-cmi26)が強調した「計算機による検証」と「人間の数学者による深い理解と査読」の距離を埋める営みにほかならない。

### 9部を貫く一本の問いと未来への読書案内

ここで、<!--ch:preface-->[第1章](./ch01-preface.md)<!--/ch-->からここまで歩んできた全9部の道筋を、ただ一本の問いで結び直してみよう。その問いとは、「**素数という離散的な階段（足し算の世界）と、オイラー積（掛け算の世界）の間の翻訳機をどう設計すれば、すべての非自明零点を直線$\operatorname{Re}(s) = \frac{1}{2}$に縛り上げる不等式が生まれるか**」という問いであった。

1. **足し算と掛け算の翻訳機を作る（<!--ch:arithmetic-abel..zero-free-classical-wall-->[第2章](./ch02-arithmetic-and-abel-summation.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->）**
   部分和分とオイラー積で素数階段と$\zeta(s)$を結び、複素解析のコーシー積分・一致の定理・留数・ガンマ関数・アダマール分解を経て、リーマンの関数等式と明示公式$\psi_0(x) = x - \sum_\rho \frac{x^\rho}{\rho} - \cdots$を手に入れた。しかし古典的な$3 + 4\cos\theta + \cos 2\theta \ge 0$のような局所不等式は$\operatorname{Re}(s) = 1$をわずかに押し込むのが限界であり、素数定理までは届いても臨界線$\operatorname{Re}(s) = \frac{1}{2}$には届かなかった。
2. **別世界の完全証明と片側帰着（<!--ch:polynomial-rings..quadratic-twist-reduction-->[第32章](./ch32-ideals-and-polynomial-rings.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)<!--/ch-->）**
   そこで有限体上の超楕円曲線という平行世界へ渡り、ハッセ微分と補助多項式によるステパノフ法で「重複度と次数を比べる」ことで曲線版リーマン予想の特別な場合を初等的に証明した。整数へ戻る橋としてランダウの正値性定理に基づく片側帰着を築き、補助法$q_0 = 18480 q'$と二次ひねり$\chi_{-d}$による非負重み残差$R_{q_0}(x)$の片側上界へ問題を変換した。
3. **CM体の可除性・連鎖テータリフト・形式監査（<!--ch:number-fields..least-nonresidue-primality-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->）**
   整数環に代えてCM体上のエルミート格子と総定値ユニタリ群上の代数的保型形式を組み立て、CMテータ原点微分の不活性素数での可除性、ベーレント球面による疎な座標配置、二本のテータリフト鎖のシーソー恒等式、定理B・定理A・定理Cの結合による主要不等式$(\star)$を経てディリクレGRH・RHへ到達し、さらにLean命題の監査と具体的な素数・非剰余への帰結までを辿り切った。

これから読者が本書の先にある専門書や原典へ踏み出すために、本書で手を動かした章・節から「何を読み、次に自分で何を計算してみるか」を分野別に挙げておく。書誌リンクは[参考文献一覧](../references/bibliography.md)の該当項目に直結している。

- **ゼータ関数・零点統計・篩法を深める**
  <!--ch:zeros-->[第17章](./ch17-critical-strip-zeros-and-riemann-hypothesis.md)<!--/ch-->や<!--ch:explicit-formula..zero-free-classical-wall-->[第27章](./ch27-explicit-formula-and-spectrum.md)〜[第31章](./ch31-zero-free-equivalence-and-classical-wall.md)<!--/ch-->で測った零点の高さと素数誤差の関係をさらに掘り下げたいなら、エドワーズ[`[Edw74]`](../references/bibliography.md#bib-edw74)で1859年論文の数値計算法を追い、ティッチマーシュ[`[Tit86]`](../references/bibliography.md#bib-tit86) §13.2・§14.25でリンデレーフ予想$\zeta(\frac{1}{2} + it) \ll_\varepsilon (\lvert t\rvert + 2)^\varepsilon$とメビウス和$M(x) = O_\varepsilon(x^{1/2+\varepsilon})$の同値性を、<!--ch:perron-distributions-->[第26章](./ch26-perron-formula-and-horizontal-contours.md)<!--/ch-->の水平積分路を$\sigma = \frac{1}{2} + \varepsilon$へ移す計算で自分の手で確かめてみよう。さらに§90.4で出会った篩の偶奇障壁が実戦の篩でどう現れるかは、ダヴェンポート[`[Dav00]`](../references/bibliography.md#bib-dav00)およびイワニエツ＝コワルスキー[`[IK04]`](../references/bibliography.md#bib-ik04)の篩法の章を開き、セルバーグの上界篩で双子素数の上界$O(x/(\log x)^2)$を導く計算を実際に書いてみると、なぜ下界が出ないのかが数式の感触として見えてくる。
- **有限体上の曲線から高次元多様体のヴェイユ予想へ**
  <!--ch:frobenius-function-field..stepanov-->[第35章](./ch35-frobenius-and-polynomial-zeta.md)〜[第41章](./ch41-stepanov-method-proof.md)<!--/ch-->で超楕円曲線の点数を数えた体験を広げたいなら、ロケット[`[Roq18]`](../references/bibliography.md#bib-roq18) §3.1でアルティンが1921年の学位論文で行った$2$次関数体ゼータ零点の検算例を追い、さらにプーネン[`[Poo17]`](../references/bibliography.md#bib-poo17) §§7.4–7.5およびドリーニュ[`[Del74]`](../references/bibliography.md#bib-del74) 定理 (1.6)に進んでみよう。手計算の課題として、$\mathbb{F}_p$上の$2$次曲面（たとえば$x_0 x_3 - x_1 x_2 = 0$の$\mathbb{P}^3$内射影モデル）の$\mathbb{F}_{p^n}$-有理点個数を$(p^n + 1)^2$と数えて母関数$Z(X, u)$がどう有理式にまとまるかを計算すれば、曲線から高次元への橋がぐっと身近になる。
- **代数的整数論・類体論と二つの保型形式の標準文献**
  <!--ch:number-fields..mass-inner-product-theta-->[第52章](./ch52-number-fields-and-inert-primes.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->と<!--ch:appendix-->[巻末補遺](./appendix.md)<!--/ch-->の先に進むなら、ミルン[`[Milne20]`](../references/bibliography.md#bib-milne20)の整数環・単数群と類数公式、および類体論[`[CFT20]`](../references/bibliography.md#bib-cft20) Chapter I Theorem 4.16（クロネッカー＝ウェーバーの定理）を読み、本節で参照した<!--ref:epilogue#prop-90-1|命題 {n}.1-->[命題 90.1](#prop-90-1)<!--/ref-->の体$L = \mathbb{Q}(\sqrt[3]{2}, e(1/3))$において小さな素数$p = 5, 7, 13, 31$がどう素イデアル分解するかを手計算してみよう（$p = 31$では$4^3 = 64 \equiv 2 \pmod{31}$かつ$31 \equiv 1 \pmod 3$ゆえ完全分解し、$L_3$のオイラー因子が$(1 - 31^{-s})^{-6}$になる）。保型形式については、重さ$2k$の規約差に注意しながら[`[MilneMF]`](../references/bibliography.md#bib-milnemf) §§3–4で上半平面の理論を深め、総定値群上の代数的保型形式の標準定義をグリーンバーグ＝ヴォイト[`[GV]`](../references/bibliography.md#bib-gv) Definition 2.2・Proposition 2.3で読むと<!--ch:algebraic-automorphic-forms..mass-inner-product-theta-->[第64章](./ch64-definite-unitary-and-algebraic-modular-forms.md)〜[第65章](./ch65-mass-inner-product-and-genus-theta.md)<!--/ch-->の議論がそのまま現代論文の言葉へ翻訳される。
- **2026年の形式証明と人間向け再構成の一次監査**
  <!--ch:cm-theta-behrend..verification-stages-->[第66章](./ch66-cm-theta-and-inert-divisibility.md)〜[第86章](./ch86-verification-stages.md)<!--/ch-->と§90.1の実践として、サーナウ短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（`Statements.lean`, `Main.lean`, `MainInequality.lean`）、ルビンスタインの短縮版解説v1.5.15と原版ゼータ解説v2[`[Rub26]`](../references/bibliography.md#bib-rub26)、そしてアスキアナキス[`[Ask26]`](../references/bibliography.md#bib-ask26)の逆向き監査論文を手元に並べて読もう。`Statements.lean`の型定義から`Main.lean`の結論、さらに`OneSidedBound.lean`へと逆向きに定義をたどり、仮定の量化順序が<!--ch:dirichlet-grh..quadratic-twist-reduction,main-inequality..grh-rh-completion-->[第50章](./ch50-gauss-sums-and-dirichlet-grh.md)〜[第51章](./ch51-quadratic-twist-one-sided-reduction.md)・[第80章](./ch80-main-inequality-and-completion.md)〜[第81章](./ch81-two-scale-interpolation-and-grh-completion.md)<!--/ch-->の式と一致するかを自分の手で照合することが、AI時代の数学を読む最も確かな作法になる。

冒頭に並べた$3, 5, 7, 11, 13, 17, 19$の素数の列は、2000年以上前から何も変わらずそこに並んでいる。変わったのは、その列を複素平面の波として聴き取り、有限体の曲線に鏡像を見出し、CM体の格子とテータリフトで縛り上げ、計算機の型検査で一字ずつ確かめられるようになった私たちの眼のほうである。リーマン予想の先にそびえる非可換数体・統計・BSD予想・双子素数の山脈もまた、こうして次の世代の手計算と新しい道具を待っている。

---

<a id="sec-90-6"></a>
## §90.6 演習問題

---

<a id="col-90-01"></a>
::: info 章末余白コラム：ヒルベルト第8問題とラングランズの手紙——ヴェイユの曲線から未来の読者へ
1900年8月、パリの国際数学者会議で**ダフィット・ヒルベルト**（David Hilbert）が数学の将来に向けた問題群を提示した（当日の講演では時間の都合で一部のみが語られたが、のちに23の問題として公刊された[`[Hil00]`](../references/bibliography.md#bib-hil00)）。その公刊問題集の**第8問題（素数の問題）**を開くと、ヒルベルトはリーマンによる$\zeta(s)$の零点分布と素数計数公式の精密化を挙げた直後に、ゴールドバッハの問題（当時は$1$を素数に含める表現で書かれることもあったが、現在の$1 \notin \mathcal{P}$の規約のもとでは$2$より大きいすべての偶数を$2$個の素数の和で表す問いにあたる）と、差が$2$の素数対が無数に存在するかという問いを同じ問題の中に並べている。

126年の時を経て、本編§90.4で確かめた通り、$\zeta(s)$の零点の実部を抑えることと、偶奇障壁の向こうにある二点相関の問いとは異なる困難を伴っていた。それでもヒルベルトが「素数の分布」という一つの見出しの下に両者を置いた直観は、足し算と掛け算が交差する数論の核心をまっすぐに射抜いていたといえる。

もう一つの道標が、1967年1月に**ロバート・ラングランズ**（Robert Langlands）が**アンドレ・ヴェイユ**（André Weil）へ宛てて書いた17ページの手紙[`[Lang67]`](../references/bibliography.md#bib-lang67)である。手紙の冒頭でラングランズは、ヘッケの$L$級数やアルティンの$L$級数など数論に現れるさまざまなオイラー積を挙げながら、それらを含むより一般的な「保型形式に付随するオイラー積」の理論とその間の対応が存在するのではないか、とヴェイユに問いかけた。本編§90.1の実$3$次体$\mathbb{Q}(\sqrt[3]{2})$に現れた$S_3$の$2$次元表現のアルティン$L$関数と保型形式との結びつきは、まさにこの手紙が切り拓いたプログラムの最初の試金石の一つであった。

手紙の受け手であるヴェイユ自身は、1940年代に有限体上の任意の滑らかな射影曲線について合同ゼータ関数のリーマン予想を証明し、1949年の論文[`[Weil1949]`](../references/bibliography.md#bib-weil1949)でそれが高次元代数多様体へ一般化できること（ヴェイユ予想、のちに**ピエール・ドリーニュ** Pierre Deligne[`[Del74]`](../references/bibliography.md#bib-del74)が完成）を定式化した。本書第IV部では、文献[`[Poo06]`](../references/bibliography.md#bib-poo06)・[`[Han96]`](../references/bibliography.md#bib-han96)に基づく射影モデルと有理性・関数等式の土台の上で、奇標数上の超楕円曲線$y^2 = f(x)$という特別な場合にステパノフ法（[`[Ste1969]`](../references/bibliography.md#bib-ste1969)・[`[Bom1973]`](../references/bibliography.md#bib-bom1973)）を手計算から再現したにすぎない。

有限体上の曲線でヴェイユが開いた扉から、高次元多様体、ディリクレGRH、そして未だ全貌を現さない一般のラングランズ対応と素数対の謎まで——数と関数の間を行き来する冒険は、これから本書を閉じる読者自身の手へと引き継がれる。
:::
