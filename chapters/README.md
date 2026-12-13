# `chapters/` ― 教科書本編・補遺の格納ディレクトリ

本ディレクトリには、教科書本編（序文・第1章〜第20章・終章）および巻末補遺の Markdown 原稿を格納する。執筆方針は [AGENTS.md](../AGENTS.md)、記号規則は [NOTATION.md](../NOTATION.md)、各章のシラバスは [outline.md](../outline.md) を正本とする。

先行執筆を始める前に、[chapters.json](../macros/chapters.json) の並び順・`stem`・`status`、実ファイル、および既存の `draft/`・`chapter/` ブランチを確認し、作業手順は [協業手順](../docs/COLLABORATION.md) に従うこと。なお、`"writing"` は未公開（査読前）を表す公開ステータスであり、初稿作成後も査読通過までは `"writing"` のままとなるため、未執筆（ファイル未作成）とは同義ではない。

## 章構成と予定ファイル一覧

| 区分 | 予定ファイル名 | タイトル |
| :--- | :--- | :--- |
| 序文 | `ch00-preface.md` | なぜ数学者は素数に惹かれるのか |
| 第1章 | `ch01-prime-map-and-error.md` | 素数分布の地図と「誤差」という問い |
| 第2章 | `ch02-zeta-and-euler-product.md` | ゼータ関数の誕生とオイラー積——なぜこの関数が数学の「ロゼッタ・ストーン」なのか |
| 第3章 | `ch03-holomorphic-and-cauchy.md` | 虚数の次元へ漕ぎ出す——正則関数・コーシーの積分定理・一致の定理 |
| 第4章 | `ch04-residues-and-argument-principle.md` | 特異点を回り、零点を数える——留数定理・偏角の原理・無限積 |
| 第5章 | `ch05-continuation-and-functional-equation.md` | 壁の向こうの対称性——ガンマ関数・解析接続・関数等式 |
| 第6章 | `ch06-zeros-and-critical-strip.md` | 零点の配置と臨界帯の幾何学——アダマール積・零点個数$N(T)$・リーマン予想の定式化 |
| 第7章 | `ch07-fourier-and-poisson-theta.md` | 波を分解するレンズ——フーリエ変換・ポアソン和公式とテータ関数の反転 |
| 第8章 | `ch08-mellin-smoothing-and-distributions.md` | 階段を滑らかに撫でる——対数スケール・メリン変換・平滑化と超関数 |
| 第9章 | `ch09-explicit-formula-and-spectrum.md` | 素数が奏でるスペクトル——明示公式と「零点の実部と虚部の役割」 |
| 第10章 | `ch10-reading-riemann-1859.md` | 1859年、リーマンの原論文を読み解く——8ページの設計図とミッシングリンク |
| 第11章 | `ch11-pnt-and-classical-wall.md` | 素数定理の証明と「古典的手法の壁」 |
| 第12章 | `ch12-finite-fields-and-congruence-zeta.md` | 有限体の小宇宙と合同ゼータ関数——幾何学に宿るもう一つのリーマン予想 |
| 第13章 | `ch13-stepanov-method-proof.md` | ステパノフ法の完全証明——「高い重複度」と「大きさの上界」で壁を破る |
| 第14章 | `ch14-smoothed-sums-and-reduction.md` | 重みづけられた素数和と「零点から誤差へ」の帰着 |
| 第15章 | `ch15-dirichlet-l-and-grh.md` | 合同式の世界とディリクレ$L$関数——一般化リーマン予想（GRH） |
| 第16章 | `ch16-number-fields-and-inert-primes.md` | 数体の世界と素数の分解——虚二次体・CM体・デデキントゼータと「不活性素数」 |
| 第17章 | `ch17-hermitian-lattices-and-definite-unitary.md` | 整数の上に有限次元の舞台を作る——エルミート格子・CMテータ関数と総定値ユニタリ群 |
| 第18章 | `ch18-chained-theta-lifts-and-gram-bounds.md` | テータリフトの連鎖——グラム行列式の「解析的上界」と「算術的下界」 |
| 第19章 | `ch19-main-inequality-and-completion.md` | 「小ささと大きさ」の激突——主要不等式（M）と167年越しの証明完結 |
| 第20章 | `ch20-lean-formal-verification.md` | 形式検証（Lean）と現代数学における「証明の意味」 |
| 終章 | `ch21-beyond-riemann-hypothesis.md` | リーマン予想が解けた「その先」の数学 |
| 巻末補遺 | `appendix.md` | 本編を補う基礎定理の厳密証明と標準的定義への架け橋 |
