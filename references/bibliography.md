# 参考文献・一次資料（bibliography.md）

本ファイルは、教科書全体で引用する一次資料、標準教科書、ならびに形式証明および検証資料の正本である。存在を確認していない資料や未読の細部を推測で補ってはならない。未確認の細部や参照箇所には必ず「**要確認**」と記す。

---

## A. リーマンの1859年原論文と関連資料

1. **`[Rie1859]`** **Bernhard Riemann**, *"Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse"*, *Monatsberichte der Königlich Preußischen Akademie der Wissenschaften zu Berlin*, November 1859, pp. 671–680.
   - 一次資料（原論文）。リーマンゼータ関数の解析接続、関数等式、非自明零点、素数計数関数$\Pi(x)$（原論文では$f(x)$、Edwardsでは$J(x)$）に対する明示公式、およびリーマン予想の定式化を含む原典。
   - **Clay Mathematics Institute (CMI)** によるゲッティンゲン大学図書館所蔵の自筆草稿デジタルアーカイブおよび歴史的解説: https://www.claymath.org/library/historical/riemann/
2. **`[Wilk]`** **D. R. Wilkins (訳)**, *"On the Number of Primes Less Than a Given Magnitude"*（Trinity College Dublin 公開の英訳テキスト）.
   - 1859年論文の標準的なオンライン英訳。
3. **`[Edw74]`** **Harold M. Edwards**, *Riemann's Zeta Function*, Academic Press (1974), Dover Publications 再刊 (2001).
   - 原論文の英訳を付録に収録し、1859年論文を段落・論証ごとに現代数学の立場から補完・解説した古典的専門書。第5章・第8章の主要参考文献。

---

## B. ゼータ関数・解析的整数論・解析学基礎の標準的教科書

1. **`[Tit86]`** **E. C. Titchmarsh**, *The Theory of the Riemann Zeta-Function* (2nd ed., revised by D. R. Heath-Brown), Oxford University Press (1986; 初版 1951).
   - リーマンゼータ関数論の標準的大著。関数等式、零点分布、無零点領域、平均値定理、明示公式、RH同値命題（特にメビウス関数同値性 `§14.25` やリンデレーフ予想 `§13.2`）を網羅。
2. **`[Dav00]`** **Harold Davenport**, *Multiplicative Number Theory* (3rd ed., revised by Hugh L. Montgomery), Springer GTM 74 (2000; 初版 1967).
   - ディリクレ指標、ディリクレ$L$関数、素数定理、明示公式（ペロン公式・積分路移動）、チェビシェフ関数を簡潔かつ厳密に扱う標準教科書。
3. **`[MV06]`** **Hugh L. Montgomery & Robert C. Vaughan**, *Multiplicative Number Theory I: Classical Theory*, Cambridge University Press (2006).
   - 第1章〜第10章の解析的基礎（部分和分、ペロン公式、明示公式、RHの同値条件など）の現代的標準テキスト。
4. **`[IK04]`** **Henryk Iwaniec & Emmanuel Kowalski**, *Analytic Number Theory*, American Mathematical Society Colloquium Publications Vol. 53 (2004).
   - 古典解析的整数論からステパノフ法（Ch. 11）、保型形式・$L$関数論・指数和までを結ぶ大学院レベルの標準的総合書。
5. **`[Bom00]`** **Enrico Bombieri**, *"Problems of the Millennium: The Riemann Hypothesis"*, Clay Mathematics Institute (2000).
   - CMI ミレニアム懸賞問題としての公式問題解説。
6. **解析学基礎・複素解析・フーリエ解析（第2〜3章・第7章・付録A）**:
   - **`[Sug]`** 杉浦光夫『解析入門 I・II』（東京大学出版会）
   - **`[Rud76]`** Walter Rudin, *Principles of Mathematical Analysis* (3rd ed.)
   - **`[SS03-FA]`** Elias M. Stein & Rami Shakarchi, *Fourier Analysis: An Introduction* (Princeton Lectures in Analysis I, 2003)
   - **`[SS03-CA]`** Elias M. Stein & Rami Shakarchi, *Complex Analysis* (Princeton Lectures in Analysis II, 2003)
   - **`[Ahl79]`** Lars V. Ahlfors, *Complex Analysis* (3rd ed., 1979)

---

## C. レヴェント・アルポゲ（Levent Alpöge）による2026年のRH/GRH証明資料と検証状況

> [!IMPORTANT] 検証区分に関する注記
> 以下の資料群については、**形式証明チェッカーによる検証（Lean カーネル・独立チェッカー）**、**数学者による環境・命題確認**、**公式声明**、および**人間向けの数学的解読・査読の進行状況**を厳密に区別して扱う。

### C-1. 一次発表・アルポゲ本人の資料

1. **`[Alp26]`** **Levent Alpöge**（Anthropic）, 発表日: **2026年11月20日**
   - 概説ノート: `remark.pdf`（`alpo.ge` にて公開）
   - 形式証明アーカイブ: `lean.tar.gz.part01` 〜 `part14`（`alpo.ge` にて公開）
   - 内容: 内部版 Claude との共同作業により作成された、リーマン予想（RH）およびディリクレ$L$関数に対する一般化リーマン予想（GRH）の **Lean 4 形式証明**。規模は約1,700万〜1,740万行超、175,000以上のファイル/モジュールと報告されている。
   - `remark.pdf` で示された高水準の戦略（初期調査時点で確認できた範囲）: 有限体上の関数体で用いられるステパノフ法（高い重複度を持つ補助構成）の整数版代替として、ユニタリ群間の **テータリフトを連鎖（chained theta lifts）** させるフーリエ解析的手法を用い、長さ$X$のフォン・マンゴルト和に対して鎖の長さおよそ$\sqrt{X}$で必要な評価を達成する構想（細部は第13章執筆時に一次資料を精査するまで**要確認**）。

### C-2. 形式証明のミラー・短縮版・読書支援リポジトリ

1. **`[RieMirror]`** **コミュニティミラー**: `Tomodovodoo/Riemann`（GitHub）
   - 元アーカイブの Lean 4 ソースツリー（約1,740万行・175,000超モジュール）のミラー。
2. **`[RieRev]`** **ダッシュボード・宣言マップ**: `nasqret/riemann-rev`（GitHub）
   - 形式証明の構成要素・検証状況・宣言対応の整理用リポジトリ。
3. **`[Ser26]`** **短縮・再構成版 Lean 証明**: **Luke Sernau**（Anthropic）, **`lsernau/grh-lean`**（GitHub, 2026年11月25日公開）
   - Claude との協力により元の巨大証明を整理・圧縮したバージョン（readable edition 約30万行、compact edition 約7.6万行規模と報告されている）。

### C-3. 独立した計算機検証・公式声明

1. **`[LeanFRO26]`** **Lean FRO & Mathlib Initiative 共同声明**（2026年11月21日, Lean Community Blog）
   - ライブラリがエラーなくコンパイルされ、`Mathlib` のみに依存し、標準公理のみを用いて `Mathlib` に登録された `RiemannHypothesis` の命題を論理的に証明していることを認証。
2. **`[Sut26]`** **Andrew Sutherland（MIT）らによる独立検証ログ**
   - 分離環境でのビルド、公理監査（`propext`, `Classical.choice`, `Quot.sound` のみに依存し追加公理がないことの確認）、および独立カーネル/証明チェッカー（`con-leche`, `con-ron`, `nanoda`, `lean4lean`）や命題照合ツール（`comparator`, `con-leche --compare`）による検証。

### C-4. 人間向け解説・構造監査・学術分析（進行中）

1. **`[Rub26]`** **Michael Rubinstein（University of Waterloo）**
   - 独立した Lean 検証に加え、人間可読な解説ノート・作業ドラフト（*"The Alpöge–Claude proof of the hypothesis explained for the Riemann zeta function"* 等）を公開・更新中。
2. **`[Ask26]`** **Leonidas Askianakis（Stanford University）**, *"Recombining earlier mathematics in an AI-assisted proof: The Alpöge–Claude Lean proof of the Riemann hypothesis"*, **arXiv:2612.00887**（2026年12月1日公開）
   - 形式証明の主要ステップを逆向きに辿って58個の鍵ステップを監査した論文。Behrend の1946年の球面構成の算術的変奏による岩澤塔（Iwasawa tower）の選択など、既存手法の再結合構造を分析。一方で人間の数学的理解・総合的な査読整理は継続課題であることも指摘。
3. **`[AuditRepo]`** **監査リポジトリ**: `ArtificialZeng/riemann-hypothesis-auditing`（GitHub）など、形式コードの論理分岐を精査するコミュニティ活動。

---

## 調査範囲の限定に関する注記

本ファイルに記録したアルポゲ関連資料については、公開日・検証区分・大まかな戦略の把握に留めており、**`remark.pdf`、`lsernau/grh-lean`、解説ドラフト等の細部解読は第13〜14章の執筆フェーズで一次コード・論文を直接精査した上で行う**。未確認の数学的詳細を第1〜12章や管理ファイルに推測で書き込むことは禁止する。
