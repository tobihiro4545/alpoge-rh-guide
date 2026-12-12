# 参考文献・一次資料一覧

本書で参照する古典数論の歴史的原典、リーマンの1859年論文と標準教科書、ならびに2026年11月に公開された形式証明およびその検証・解説資料の一覧である。細部の記述が一次資料との照合待ちである箇所には「**要確認**」と付記し、確認できた事実と進行中の研究・査読状況を明確に区別している。

---

<a id="sec-bib-a"></a>
## A. 古典数論の原典とリーマン1859年論文

1. <a id="bib-euclid"></a>**`[Euc]`** **ユークリッド**（Euclid）, 『原論』（*Elements*）, 第9巻命題20（紀元前300年頃；標準英訳 Thomas L. Heath, *The Thirteen Books of Euclid's Elements*, Vol. 2, Cambridge University Press, 1908 / Dover 再刊, 1956）.
   - 任意の有限個の素数に対し、それらの積に $1$ を加えた数を割り切る素数を考えることで新たな素数が存在することを構成的に示した古典的記録。
2. <a id="bib-eul1735"></a>**`[Eul1735]`** **レオンハルト・オイラー**（Leonhard Euler）, *"De summis serierum reciprocarum"* (Eneström E41), サンクトペテルブルク帝国科学アカデミー発表（1735年12月5日）；*Commentarii Academiae Scientiarum Petropolitanae* **7** (1740), pp. 123–134（『オイラー全集』 *Leonhardi Euleri Opera Omnia*, Ser. 1, Vol. 14, pp. 73–86 に収録）.
   - $\frac{\sin x}{x}$の零点からの無限乗積展開という大胆な着想によってバーゼル問題$\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$（および一般の偶数での特殊値$\zeta(2k)$）を初めて決定した歴史的論文。
3. <a id="bib-eul1737"></a>**`[Eul1737]`** **レオンハルト・オイラー**（Leonhard Euler）, *"Variae observationes circa series infinitas"* (Eneström E72), サンクトペテルブルク帝国科学アカデミー発表（1737年4月25日）；*Commentarii Academiae Scientiarum Petropolitanae* **9** (1744), pp. 160–188（*Opera Omnia*, Ser. 1, Vol. 14, pp. 217–244 に収録）.
   - 調和級数・ゼータ級数から素数の倍数を順次篩い落とす計算を通じてオイラー積$\sum_{n=1}^\infty n^{-s} = \prod_{p}(1 - p^{-s})^{-1}$を発見し、$s \to 1$の挙動から素数の逆数和$\sum_p \frac{1}{p}$の発散を導いた解析的整数論の出発点となる論文。
4. <a id="bib-legendre"></a>**`[Leg1798]`** **アドリアン＝マリ・ルジャンドル**（Adrien-Marie Legendre）, *Essai sur la théorie des nombres*, Paris, Duprat (1798; 第2版 1808).
   - 素数の個数$\pi(x)$に対する初期の近似式を提案した古典的数論書（第2版では経験的調整定数 $1.08366$ を含む近似式 $\frac{x}{\log x - 1.08366}$ を提示した）。
5. <a id="bib-gauss1849"></a>**`[Gau1849]`** **カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）, ヨハン・フランツ・エンケ宛書簡（1849年12月24日付）.
   - ガウスの没後に刊行された『ガウス全集』 *Carl Friedrich Gauss Werke*, Band II, Königliche Gesellschaft der Wissenschaften zu Göttingen (1863), pp. 444–447 に収録。素数表を用いて$1000$区間ごとの素数個数を手計算で集計した経験、素数密度が約 $1/\log x$ に従うという発見と積分 $\int \frac{dx}{\log x}$ による近似、ならびにルジャンドルの定数に対する考察を直接記した一次資料。
6. <a id="bib-che1850"></a>**`[Che1850]`** **パフヌティ・チェビシェフ**（Pafnuty Chebyshev）, *"Sur la fonction qui détermine la totalité des nombres premiers inférieurs à une limite donnée"*, サンクトペテルブルク帝国科学アカデミー提出（1848年；1851年刊）；仏語再録 *Journal de Mathématiques Pures et Appliquées* (1) **17** (1852), pp. 341–365.
   - 実変数$s > 1$のゼータ級数と対数積分の比較から、$\pi(x)/(x/\log x)$が極限を持つならばその値は$1$に限られること等を示した第1論文。
7. <a id="bib-che1852"></a>**`[Che1852]`** **パフヌティ・チェビシェフ**（Pafnuty Chebyshev）, *"Mémoire sur les nombres premiers"*, サンクトペテルブルク帝国科学アカデミー提出（1850年）；仏語再録 *Journal de Mathématiques Pures et Appliquées* (1) **17** (1852), pp. 366–390.
   - 対数重み付き計数関数$\vartheta(x), \psi(x)$と階乗の対数分解を導入し、初等的上下界$c_1 x \le \psi(x) \le c_2 x$およびベルトランの仮説を証明した第2論文。
8. <a id="bib-rie1859"></a>**`[Rie1859]`** **ベルンハルト・リーマン**（Bernhard Riemann）, *"Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse"*, *Monatsberichte der Königlich Preußischen Akademie der Wissenschaften zu Berlin*, November 1859, pp. 671–680.
   - 一次資料（原論文）。リーマンゼータ関数の解析接続、関数等式、非自明零点、素数計数関数$\Pi(x)$に対する明示公式、およびリーマン予想の定式化を含む8ページの原典。
   - **Clay Mathematics Institute (CMI)** によるゲッティンゲン大学図書館所蔵の自筆草稿デジタルアーカイブおよび歴史的解説: https://www.claymath.org/library/historical/riemann/
9. <a id="bib-wilk"></a>**`[Wilk]`** **D. R. Wilkins (訳)**, *"On the Number of Primes Less Than a Given Magnitude"*（Trinity College Dublin 公開の英訳テキスト）.
   - 1859年論文の標準的なオンライン英訳。
10. <a id="bib-edw74"></a>**`[Edw74]`** **Harold M. Edwards**, *Riemann's Zeta Function*, Academic Press (1974), Dover Publications 再刊 (2001).
    - 原論文の英訳を付録に収録し、1859年論文を段落・論証ごとに現代数学の立場から補完・解説した古典的専門書。解析接続・関数等式・明示公式の主要参考文献。
11. <a id="bib-mer1874"></a>**`[Mer1874]`** **フランツ・メルテンス**（Franz Mertens）, *"Ein Beitrag zur analytischen Zahlentheorie"*, *Journal für die reine und angewandte Mathematik* **78** (1874), pp. 46–62.
    - 素数定理に先立ち、初等的手法と部分和分によって$\sum_{p\le x}\frac{\log p}{p} = \log x + O(1)$および$\sum_{p\le x}\frac{1}{p} = \log\log x + B_{\mathrm{M}} + O(1/\log x)$等を証明した原論文。
12. <a id="bib-had1896"></a>**`[Had1896]`** **ジャック・アダマール**（Jacques Hadamard）, *"Sur la distribution des zéros de la fonction $\zeta(s)$ et ses conséquences arithmétiques"*, *Bulletin de la Société Mathématique de France* **24** (1896), pp. 199–220.
    - 直線$\operatorname{Re}(s) = 1$上の無零点性を通じて素数定理を独立に証明した原論文。
13. <a id="bib-dlvp1896"></a>**`[dlVP1896]`** **シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de la Vallée Poussin）, *"Recherches analytiques sur la théorie des nombres premiers"*, *Annales de la Société Scientifique de Bruxelles* **20** (1896), pp. 183–256.
    - アダマールと独立に素数定理を証明した原論文。
14. <a id="bib-lit1914"></a>**`[Lit1914]`** **ジョン・エデンサー・リトルウッド**（J. E. Littlewood）, *"Sur la distribution des nombres premiers"*, *Comptes Rendus Hebdomadaires des Séances de l'Académie des Sciences* **158** (1914), pp. 1869–1872.
    - 差$\pi(x) - \operatorname{Li}(x)$の符号が$x \to \infty$で無限回逆転することを証明した原論文。

---

<a id="sec-bib-b"></a>
## B. ゼータ関数・解析的整数論・解析学基礎の標準的教科書

1. <a id="bib-tit86"></a>**`[Tit86]`** **E. C. Titchmarsh**, *The Theory of the Riemann Zeta-Function* (2nd ed., revised by D. R. Heath-Brown), Oxford University Press (1986; 初版 1951).
   - リーマンゼータ関数論の標準的大著。関数等式、零点分布、無零点領域、平均値定理、明示公式、RH同値命題（特にメビウス関数同値性 `§14.25` やリンデレーフ予想 `§13.2`）を網羅。
2. <a id="bib-dav00"></a>**`[Dav00]`** **Harold Davenport**, *Multiplicative Number Theory* (3rd ed., revised by Hugh L. Montgomery), Springer GTM 74 (2000; 初版 1967).
   - ディリクレ指標、ディリクレ$L$関数、素数定理、明示公式（ペロン公式・積分路移動）、チェビシェフ関数を簡潔かつ厳密に扱う標準教科書。
3. <a id="bib-mv06"></a>**`[MV06]`** **Hugh L. Montgomery & Robert C. Vaughan**, *Multiplicative Number Theory I: Classical Theory*, Cambridge University Press (2006).
   - 解析的基礎（部分和分、ペロン公式、明示公式、RHの同値条件など）の現代的標準テキスト。
4. <a id="bib-ik04"></a>**`[IK04]`** **Henryk Iwaniec & Emmanuel Kowalski**, *Analytic Number Theory*, American Mathematical Society Colloquium Publications Vol. 53 (2004).
   - 古典解析的整数論からステパノフ法（Ch. 11）、保型形式・$L$関数論・指数和までを結ぶ大学院レベルの標準的総合書。
5. <a id="bib-bom00"></a>**`[Bom00]`** **Enrico Bombieri**, *"Problems of the Millennium: The Riemann Hypothesis"*, Clay Mathematics Institute (2000).
   - CMI ミレニアム懸賞問題としての公式問題解説。
6. <a id="bib-sug"></a>**解析学基礎・複素解析・フーリエ解析**:
   - **`[Sug]`** 杉浦光夫『解析入門 I・II』（東京大学出版会）
   - <a id="bib-rud76"></a>**`[Rud76]`** Walter Rudin, *Principles of Mathematical Analysis* (3rd ed.)
   - <a id="bib-ss03-fa"></a>**`[SS03-FA]`** Elias M. Stein & Rami Shakarchi, *Fourier Analysis: An Introduction* (Princeton Lectures in Analysis I, 2003)
   - <a id="bib-ss03-ca"></a>**`[SS03-CA]`** Elias M. Stein & Rami Shakarchi, *Complex Analysis* (Princeton Lectures in Analysis II, 2003)
   - <a id="bib-ahl79"></a>**`[Ahl79]`** Lars V. Ahlfors, *Complex Analysis* (3rd ed., 1979)

---

<a id="sec-bib-c"></a>
## C. レヴェント・アルポゲによる2026年の証明資料と検証状況

> [!IMPORTANT] 検証区分に関する注記
> 以下の資料群については、**形式証明チェッカーによる検証（Lean カーネル・独立チェッカー）**、**数学者による環境・命題確認**、**公式声明**、および**人間向けの数学的解読・査読の進行状況**を厳密に区別して扱う。

### C-1. 一次発表・アルポゲ本人の資料

1. <a id="bib-alp26"></a>**`[Alp26]`** **レヴェント・アルポゲ**（Levent Alpöge, Anthropic）, 発表日: **2026年11月20日**
   - 概説ノート: `remark.pdf`（`alpo.ge` にて公開）
   - 形式証明アーカイブ: `lean.tar.gz.part01` 〜 `part14`（`alpo.ge` にて公開）
   - 内容: 内部版 Claude との共同作業により作成された、リーマン予想（RH）およびディリクレ$L$関数に対する一般化リーマン予想（GRH）の **Lean 4 形式証明**。規模は約1,700万〜1,740万行超、175,000以上のファイル/モジュールと報告されている。
   - `remark.pdf` で示された高水準の戦略（初期調査時点で確認できた範囲）: 有限体上の関数体で用いられるステパノフ法（高い重複度を持つ補助構成）の整数版代替として、ユニタリ群間の **テータリフトを連鎖（chained theta lifts）** させるフーリエ解析的手法を用い、長さ$X$のフォン・マンゴルト和に対して鎖の長さおよそ$\sqrt{X}$で必要な評価を達成する構想（細部は第V部の該当章執筆時に一次資料を精査するまで**要確認**）。

### C-2. 形式証明のミラー・短縮版・読書支援リポジトリ

1. <a id="bib-riemirror"></a>**`[RieMirror]`** **コミュニティミラー**: `Tomodovodoo/Riemann`（GitHub）
   - 元アーカイブの Lean 4 ソースツリー（約1,740万行・175,000超モジュール）のミラー。
2. <a id="bib-rierev"></a>**`[RieRev]`** **ダッシュボード・宣言マップ**: `nasqret/riemann-rev`（GitHub）
   - 形式証明の構成要素・検証状況・宣言対応の整理用リポジトリ。
3. <a id="bib-ser26"></a>**`[Ser26]`** **短縮・再構成版 Lean 証明**: **Luke Sernau**（Anthropic）, **`lsernau/grh-lean`**（GitHub, 2026年11月25日公開）
   - Claude との協力により元の巨大証明を整理・圧縮したバージョン（readable edition 約30万行、compact edition 約7.6万行規模と報告されている）。

### C-3. 独立した計算機検証・公式声明

1. <a id="bib-leanfro26"></a>**`[LeanFRO26]`** **Lean FRO & Mathlib Initiative 共同声明**（2026年11月21日, Lean Community Blog）
   - ライブラリがエラーなくコンパイルされ、`Mathlib` のみに依存し、標準公理のみを用いて `Mathlib` に登録された `RiemannHypothesis` の命題を論理的に証明していることを認証。
2. <a id="bib-sut26"></a>**`[Sut26]`** **Andrew Sutherland（MIT）らによる独立検証ログ**
   - 分離環境でのビルド、公理監査（`propext`, `Classical.choice`, `Quot.sound` のみに依存し追加公理がないことの確認）、および独立カーネル/証明チェッカー（`con-leche`, `con-ron`, `nanoda`, `lean4lean`）や命題照合ツール（`comparator`, `con-leche --compare`）による検証。

### C-4. 人間向け解説・構造監査・学術分析（進行中）

1. <a id="bib-rub26"></a>**`[Rub26]`** **Michael Rubinstein（University of Waterloo）**
   - 独立した Lean 検証に加え、人間可読な解説ノート・作業ドラフト（*"The Alpöge–Claude proof of the hypothesis explained for the Riemann zeta function"* 等）を公開・更新中。
2. <a id="bib-ask26"></a>**`[Ask26]`** **Leonidas Askianakis（Stanford University）**, *"Recombining earlier mathematics in an AI-assisted proof: The Alpöge–Claude Lean proof of the Riemann hypothesis"*, **arXiv:2612.00887**（2026年12月1日公開）
   - 形式証明の主要ステップを逆向きに辿って58個の鍵ステップを監査した論文。Behrend の1946年の球面構成の算術的変奏による岩澤塔（Iwasawa tower）の選択など、既存手法の再結合構造を分析。一方で人間の数学的理解・総合的な査読整理は継続課題であることも指摘。
3. <a id="bib-auditrepo"></a>**`[AuditRepo]`** **監査リポジトリ**: `ArtificialZeng/riemann-hypothesis-auditing`（GitHub）など、形式コードの論理分岐を精査するコミュニティ活動。

---

## 本書における細部精査の立場について

本一覧に記録した2026年の証明関連資料については、現時点では公開日・検証区分・大まかな証明戦略の把握に留めており、`remark.pdf`、`lsernau/grh-lean`、解説ドラフトおよび形式証明コードの細部解読は、第V部の各章を執筆する段階で一次資料を直接精査した上で本文へ反映する。
