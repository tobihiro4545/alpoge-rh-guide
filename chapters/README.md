# `chapters/` ― 教科書本編・補遺の格納ディレクトリ

本ディレクトリには、教科書本編（序文・第1章〜第35章・終章）および巻末補遺の Markdown 原稿を格納する。執筆方針（1節1主要定理・1章20,000〜35,000字目安・本編自己完結原則）は [AGENTS.md](../AGENTS.md)、記号規則は [NOTATION.md](../NOTATION.md)、各章のシラバスは [outline.md](../outline.md) を正本とする。

先行執筆を始める前に、最新のリポジトリをプルして同期したうえで、[chapters.json](../macros/chapters.json) の並び順・`stem`・`status`、実ファイル、および既存の `draft/`・`chapter/` ブランチを確認し、作業手順は [協業手順](../docs/COLLABORATION.md) に従うこと。なお、`"writing"` は未公開（査読前）を表す公開ステータスであり、初稿作成後も査読通過までは `"writing"` のままとなるため、未執筆（ファイル未作成）とは同義ではない。

## 章構成と予定ファイル一覧

| 区分 | 予定ファイル名 | タイトル |
| :--- | :--- | :--- |
| 序文 | `ch00-preface.md` | なぜ数学者は素数に惹かれるのか |
| 第1章 | `ch01-arithmetic-and-abel-summation.md` | 素因数分解から数論的関数と部分和分へ——離散の階段を積分で扱う |
| 第2章 | `ch02-chebyshev-and-prime-error.md` | チェビシェフの階段と「誤差」という問い——素数分布の地図を描く |
| 第3章 | `ch03-zeta-and-euler-product.md` | ゼータ関数の誕生とオイラー積——なぜこの関数が数学の「ロゼッタ・ストーン」なのか |
| 第4章 | `ch04-log-derivative-and-real-wall.md` | 対数微分と実数$s = 1$の壁——ゼータと素数階段の直結から複素平面へ |
| 第5章 | `ch05-holomorphic-and-complex-powers.md` | 虚数の次元へ漕ぎ出す——複素微分・べき級数と「波」を生む複素べき$n^{-s}$ |
| 第6章 | `ch06-cauchy-integral-and-analyticity.md` | 複素線積分とコーシーの積分公式——特異点を避けて積分路を自由に動かす |
| 第7章 | `ch07-identity-theorem-and-zeta-extension.md` | 一致の定理とパラメータ積分——局所が全体を縛り上げ、$\zeta(s)$が壁を越える |
| 第8章 | `ch08-laurent-series-and-residues.md` | 特異点を回り、留数を拾う——ローラン展開・留数定理と実積分の計算 |
| 第9章 | `ch09-argument-principle-and-infinite-products.md` | 境界を歩いて零点を数える——偏角の原理・無限積と$\sin\pi z$の分解 |
| 第10章 | `ch10-gamma-function-and-reflection.md` | 無限素数を担う関数——ガンマ関数$\Gamma(s)$の解析接続・無限積・相補公式 |
| 第11章 | `ch11-analytic-continuation-and-functional-equation.md` | 壁の向こうの鏡像対称性——ハンケル積分・自明な零点とリーマンの関数等式 |
| 第12章 | `ch12-stirling-jensen-and-hadamard-product.md` | 整関数を零点から組み立てる——スターリング公式・イェンセンの公式とアダマール積 |
| 第13章 | `ch13-critical-strip-zeros-and-riemann-hypothesis.md` | 臨界帯の幾何学とリーマン予想——$\xi(s)$の零点展開と個数公式$N(T)$ |
| 第14章 | `ch14-fourier-transform-and-inversion.md` | 波を分解するレンズ——広義積分の極限交換・シュワルツ空間とフーリエ反転公式 |
| 第15章 | `ch15-fourier-series-poisson-and-theta.md` | 周期化が生む鏡——フーリエ級数・ポアソン和公式とヤコビのテータ反転 |
| 第16章 | `ch16-mellin-transform-and-smoothing.md` | 階段を滑らかに撫でる——対数スケールのメリン変換と平滑化素数和 |
| 第17章 | `ch17-perron-formula-and-distributions.md` | 鋭い階段とスパイクの言語——打ち切りペロン公式とシュワルツ超関数 |
| 第18章 | `ch18-explicit-formula-and-spectrum.md` | 素数が奏でるスペクトル——明示公式と「零点の実部と虚部の役割」 |
| 第19章 | `ch19-reading-riemann-1859.md` | 1859年、リーマンの原論文を読み解く——8ページの設計図とミッシングリンク |
| 第20章 | `ch20-pnt-and-classical-wall.md` | 素数定理の証明と「古典的手法の壁」 |
| 第21章 | `ch21-finite-fields-and-frobenius.md` | 有限体の小宇宙をつくる——多項式環の素因数分解・有限体$\mathbb{F}_q$とフロベニウス写像 |
| 第22章 | `ch22-congruence-zeta-and-weil-rh.md` | 幾何学に宿るもう一つのリーマン予想——合同ゼータ関数と有理点個数の平方根誤差 |
| 第23章 | `ch23-character-sums-and-hasse-derivatives.md` | 標数$p$でも壊れない微分——二次指標による点個数表示とハッセ微分作用素 |
| 第24章 | `ch24-stepanov-method-proof.md` | ステパノフ法の完全証明——「高い重複度」と「次数の上界」で平方根の壁を破る |
| 第25章 | `ch25-landau-theorem-and-smoothed-reduction.md` | 重みづけられた素数和と「零点から誤差へ」の片側帰着——ランダウの定理の威力 |
| 第26章 | `ch26-dirichlet-characters-and-primes-in-progressions.md` | 合同式の世界とディリクレ指標——指標の直交性と算術級数の素数定理 |
| 第27章 | `ch27-gauss-sums-and-dirichlet-grh.md` | ガウス和とディリクレ$L$関数の対称性——一般化リーマン予想（GRH）と片側帰着 |
| 第28章 | `ch28-number-fields-and-inert-primes.md` | 数体の世界と素数の分解——二次体・CM体と「不活性素数」の誕生 |
| 第29章 | `ch29-dedekind-zeta-and-hecke-l-functions.md` | 数体が奏でるゼータの仲間たち——デデキントゼータ関数とヘッケ$L$関数 |
| 第30章 | `ch30-hermitian-lattices-and-definite-unitary.md` | 整数の上に有限次元の舞台を作る——エルミート格子と総定値ユニタリ群上の保型形式 |
| 第31章 | `ch31-cm-theta-divisibility-and-behrend-tower.md` | 整数上の「高い重複度」の仕掛け——CMテータの原点微分・不活性素数可除性とベーレント構成 |
| 第32章 | `ch32-chained-theta-lifts-and-analytic-upper-bound.md` | テータリフトの連鎖と解析的上界——鎖の長さ$m \approx \sqrt{X}$とグラム行列式の圧縮 |
| 第33章 | `ch33-rallis-inner-product-and-lower-bound.md` | グラム行列式の算術的下界——ラリス内積公式とヘッケ$L$関数の臨界値 |
| 第34章 | `ch34-main-inequality-and-completion.md` | 「小ささと大きさ」の激突——主要不等式（M）と167年越しの証明完結 |
| 第35章 | `ch35-lean-formal-verification.md` | 形式検証（Lean）と現代数学における「証明の意味」 |
| 終章 | `ch36-beyond-riemann-hypothesis.md` | リーマン予想が解けた「その先」の数学 |
| 巻末補遺 | `appendix.md` | 初等的定義から専門書の標準的定義への架け橋 |
