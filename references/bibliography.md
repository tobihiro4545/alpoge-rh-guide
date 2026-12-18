# 参考文献・一次資料一覧

本書で参照する古典数論の歴史的原典、リーマンの1859年論文と標準教科書、ならびに2026年11月〜12月に公開された形式証明・比較用命題およびその検証・解説資料の一覧である。各一次資料の対象範囲と確認時点を区別し、確認できた事実と進行中の研究・査読状況を明確に分けて記している。

---

<a id="sec-bib-a"></a>
## A. 古典数論の原典とリーマン1859年論文

1. <a id="bib-euclid"></a>**`[Euc]`** **ユークリッド**（Euclid）, 『原論』（*Elements*）, 第9巻命題20（紀元前300年頃；標準英訳 Thomas L. Heath, *The Thirteen Books of Euclid's Elements*, Vol. 2, Cambridge University Press, 1908 / Dover 再刊, 1956；オンライン対照版 David E. Joyce 編: https://mathcs.clarku.edu/~djoyce/java/elements/bookIX/propIX20.html）.
   - 原典では、任意に与えられた有限個の素数$A, B, C$に対し、それらで割り切れる最小の数（最小公倍数$\operatorname{lcm}(A, B, C)$、相異なる素数では積$ABC$に等しい）に単位$1$を加えた数を考えることで、元のリストに含まれない新たな素数が存在することを構成的に示している。
2. <a id="bib-eul1735"></a>**`[Eul1735]`** **レオンハルト・オイラー**（Leonhard Euler）, *"De summis serierum reciprocarum"* (Eneström E41), サンクトペテルブルク帝国科学アカデミー発表（1735年12月5日）；*Commentarii Academiae Scientiarum Petropolitanae* **7** (1740), pp. 123–134（『オイラー全集』 *Leonhardi Euleri Opera Omnia*, Ser. 1, Vol. 14, pp. 73–86 に収録；オンライン公開版: https://scholarlycommons.pacific.edu/euler-works/41/ ）.
   - $\frac{\sin x}{x}$の零点からの無限乗積展開という大胆な着想によってバーゼル問題$\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$（および一般の偶数での特殊値$\zeta(2k)$）を初めて決定した歴史的論文。
3. <a id="bib-eul1737"></a>**`[Eul1737]`** **レオンハルト・オイラー**（Leonhard Euler）, *"Variae observationes circa series infinitas"* (Eneström E72), サンクトペテルブルク帝国科学アカデミー発表（1737年4月25日）；*Commentarii Academiae Scientiarum Petropolitanae* **9** (1744), pp. 160–188（*Opera Omnia*, Ser. 1, Vol. 14, pp. 217–244 に収録）.
   - 調和級数・ゼータ級数から素数の倍数を順次篩い落とす計算を通じてオイラー積$\sum_{n=1}^\infty n^{-s} = \prod_{p}(1 - p^{-s})^{-1}$（実変数では$s > 1$、複素変数では絶対収束域$\operatorname{Re}(s) > 1$で成立）を発見し、$s \to 1+$の挙動から素数の逆数和$\sum_p \frac{1}{p}$の発散を導いた解析的整数論の出発点となる論文。
4. <a id="bib-legendre"></a>**`[Leg1798]`** **アドリアン＝マリ・ルジャンドル**（Adrien-Marie Legendre）, *Essai sur la théorie des nombres*, Paris, Duprat (初版 1798)；第2版 Paris, Courcier (1808).
   - 素数の個数$\pi(x)$に対する初期の経験的近似式を提案した古典的数論書。1798年の初版では一般形$\frac{x}{A\log x + B}$を提案し、1808年の第2版（p. 394）で初めて具体的な経験定数$1.08366$を導入して$\frac{x}{\log x - 1.08366}$という近似式を提示した。
5. <a id="bib-cau1825"></a>**`[Cau1825]`** **オーギュスタン＝ルイ・コーシー**（Augustin-Louis Cauchy）, *Mémoire sur les intégrales définies, prises entre des limites imaginaires*, Paris, De Bure frères, août 1825（原本: https://www.e-rara.ch/zut/download/pdf/8504602#page=8 ；1874年再録: https://www.numdam.org/item/BSMA_1874__7__265_0/）.
   - 複素平面上の線積分の経路不変性（コーシーの積分定理の原型）を体系化し、実定積分の複素解析的評価を開拓した歴史的論文。
6. <a id="bib-cau1826"></a>**`[Cau1826]`** **オーギュスタン＝ルイ・コーシー**（Augustin-Louis Cauchy）, *« Sur un nouveau genre de calcul analogue au calcul infinitésimal »*, *Exercices de mathématiques*, 1826, De Bure frères, p. 11〜（原版目次: https://books.google.com/books/about/Exercices_de_math%C3%A9matiques.html?id=bsVIqoOEmEwC）.
   - 複素線積分の経路不変性を論じた1825年の論文（`[Cau1825]`）とは区別される論考で、留数の概念と留数計算を微分積分学に類比的な新たな計算法として導入・考察した一次資料（現代的なローラン展開による留数定理の証明や、本書で扱う鍵穴周回路による実積分計算の例は現代の再構成であり、本論文に帰するものではない）。
7. <a id="bib-abel1826"></a>**`[Abe1826]`** **ニールス・ヘンリック・アーベル**（Niels Henrik Abel）, *"Untersuchungen über die Reihe $1 + \frac{m}{1}x + \frac{m\cdot(m-1)}{1\cdot 2}x^2 + \dots$"*, *Journal für die reine und angewandte Mathematik* **1** (1826), pp. 311–339.
   - 二項級数の収束領域の厳密な解析を通じて、部分和の差から級数の収束を導く部分和分法（アーベルの補題・アーベルの定理）を確立した古典的論文。
8. <a id="bib-mob1832"></a>**`[Mob1832]`** **アウグスト・フェルディナント・メビウス**（August Ferdinand Möbius）, *"Über eine besondere Art von Umkehrung der Reihen"*, *Journal für die reine und angewandte Mathematik* **9** (1832), pp. 105–123.
   - ベキ級数および算術的積の反転公式を通じて、後にメビウス関数$\mu(n)$と呼ばれる係数とメビウスの反転公式を導入した原論文。
9. <a id="bib-dir1837"></a>**`[Dir1837]`** **ペーター・グスタフ・ディリクレ**（Peter Gustav Lejeune Dirichlet）, *"Beweis des Satzes, dass jede unbegrenzte arithmetische Progression, deren erstes Glied und Differenz ganze Zahlen ohne gemeinschaftlichen Factor sind, unendlich viele Primzahlen enthält"*, *Abhandlungen der Königlichen Preußischen Akademie der Wissenschaften zu Berlin* (1837), pp. 45–81（Ralf Stephan 英訳 arXiv:0808.1408v2: https://arxiv.org/pdf/0808.1408v2#page=19 ）.
   - §10で1の冪根の和により合同類を取り出す。一般の法における実非主指標の $L(1,\chi)\ne 0$ については、§11で発表時の証明を省き二次形式の類数との関係を説明し、別の研究を参照している。続く1838〜1839年の二部作は[DirHist](#bib-dirhist) p.2を参照。
10. <a id="bib-gauss1849"></a>**`[Gau1849]`** **カール・フリードリヒ・ガウス**（Carl Friedrich Gauss）, ヨハン・フランツ・エンケ宛書簡（1849年12月24日付；書簡原文PDF: https://gdz.sub.uni-goettingen.de/download/pdf/PPN23599524X/LOG_0067.pdf ）.
    - ガウスの没後に刊行された『ガウス全集』 *Carl Friedrich Gauß Werke*, Band II, Königliche Gesellschaft der Wissenschaften zu Göttingen (1863), pp. 444–447（*"Tafel der Frequenz der Primzahlen"*、上記書簡原文PDF）に収録された一次資料。1792〜1793年頃から素数の頻度に関心を持ち、数表を用いて長さ$1000$の区間ごとに素数を数え始め、最初の$100$万までに残っていた欠落をゴルトシュミット（Goldschmidt）が補ったのち$300$万まで集計した経緯、積分$\int \frac{dn}{\log n}$による近似、ならびにルジャンドル1808年第2版の式$\frac{n}{\log n - A}$を当時の集計値に一致させる$A$を算出した比較（この$A$は上限によって上下し常に$1.08366$より小さいわけでもなく、さらに先へ進んだときの平均的な減少傾向や極限については「それについて私はいかなる推測もあえてしない（*darüber wage ich keine Vermuthung*）」と推測を留保している）を直接記している（集計表に関する現代の解説は https://math.berkeley.edu/~serganov/ilyaz.org/papers/in_preparation/Reciprocity_Langlands/Gauss-missed-2023-09-12.pdf#page=5 を参照し、書簡原文とは区別する）。
11. <a id="bib-che1850"></a>**`[Che1850]`** **パフヌティ・チェビシェフ**（Pafnuty Chebyshev）, *"Sur la fonction qui détermine la totalité des nombres premiers inférieurs à une limite donnée"*, サンクトペテルブルク帝国科学アカデミー提出（1848年；1851年刊）；仏語再録 *Journal de Mathématiques Pures et Appliquées* (1) **17** (1852), pp. 341–365.
    - 実変数$s > 1$のゼータ級数と対数積分の比較から、$\pi(x)/(x/\log x)$が極限を持つならばその値は$1$に限られること等を示した第1論文。
12. <a id="bib-rie1851"></a>**`[Rie1851]`** **ベルンハルト・リーマン**（Bernhard Riemann）, *Grundlagen für eine allgemeine Theorie der Functionen einer veränderlichen complexen Grösse*（ゲッティンゲン大学学位論文, Göttingen, 1851年12月16日；転写版: https://www.maths.tcd.ie/pub/HistMath/People/Riemann/Grund/）.
    - コーシー＝リーマン方程式を満たす正則関数を幾何学的写像（等角写像・リーマン面）として捉え直し、「局所的性質が関数全体を一意に規定する」という現代複素関数論の基礎を築いた学位論文（生年月日1826年9月17日および学位論文1851年12月16日・当時25歳の伝記事項は https://mathshistory.st-andrews.ac.uk/DSB/Riemann.pdf による）。
13. <a id="bib-che1852"></a>**`[Che1852]`** **パフヌティ・チェビシェフ**（Pafnuty Chebyshev）, *"Mémoire sur les nombres premiers"*, サンクトペテルブルク帝国科学アカデミー提出（1850年）；仏語再録 *Journal de Mathématiques Pures et Appliquées* (1) **17** (1852), pp. 366–390.
    - 対数重み付き計数関数$\vartheta(x), \psi(x)$と階乗の対数分解を導入し、初等的上下界$c_1 x \le \psi(x) \le c_2 x$およびベルトランの仮説を証明した第2論文。
14. <a id="bib-rie1859"></a>**`[Rie1859]`** **ベルンハルト・リーマン**（Bernhard Riemann）, *"Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse"*, *Monatsberichte der Königlich Preußischen Akademie der Wissenschaften zu Berlin*, November 1859, pp. 671–680.
    - 一次資料（原論文）。リーマンゼータ関数の解析接続、関数等式、非自明零点、素数計数関数$\Pi(x)$に対する明示公式、およびリーマン予想の定式化を含む短い原論文（ページ数は版により異なる）。
    - **Clay Mathematics Institute (CMI)** によるゲッティンゲン大学図書館所蔵の自筆草稿デジタルアーカイブおよび歴史的解説: https://www.claymath.org/collections/riemanns-1859-manuscript/
15. <a id="bib-wilk"></a>**`[Wilk]`** **D. R. Wilkins (訳)**, *"On the Number of Prime Numbers less than a Given Quantity"*（1998年12月、Trinity College Dublin 公開の英訳テキスト: https://www.maths.tcd.ie/pub/HistMath/People/Riemann/Zeta/EZeta.pdf ）.
    - 1859年論文の標準的なオンライン英訳。
16. <a id="bib-edw74"></a>**`[Edw74]`** **Harold M. Edwards**, *Riemann's Zeta Function*, Academic Press (1974), Dover Publications 再刊 (2001).
    - 原論文の英訳を付録に収録し、1859年論文を段落・論証ごとに現代数学の立場から補完・解説した古典的専門書。解析接続・関数等式・明示公式の主要参考文献。
17. <a id="bib-mer1874"></a>**`[Mer1874]`** **フランツ・メルテンス**（Franz Mertens）, *"Ein Beitrag zur analytischen Zahlentheorie"*, *Journal für die reine und angewandte Mathematik* **78** (1874), pp. 46–62.
    - 素数定理に先立ち、初等的手法と部分和分によって$\sum_{p\le x}\frac{\log p}{p} = \log x + O(1)$および$\sum_{p\le x}\frac{1}{p} = \log\log x + B_{\mathrm{M}} + O(1/\log x)$等を証明した原論文。
18. <a id="bib-had1892"></a>**`[Had1892]`** **ジャック・アダマール**（Jacques Hadamard）, *« Essai sur l'étude des fonctions données par leur développement de Taylor »*, *Journal de Mathématiques Pures et Appliquées*, série 4, t. **8** (1892), pp. 101–186（https://www.numdam.org/item/JMPA_1892_4_8__101_0/）.
    - アダマールの博士学位論文（1892年）。テイラー展開によって与えられる関数の特異点・収束性・係数の増大度を研究した一次資料であり、1893年の整関数・零点積に関する論文（`[Had1893]`）とは区別される。学位取得年の伝記的裏付けとして MacTutor History of Mathematics Archive（https://mathshistory.st-andrews.ac.uk/Biographies/Hadamard/）を参照。
19. <a id="bib-had1893"></a>**`[Had1893]`** **ジャック・アダマール**（Jacques Hadamard）, *« Étude sur les propriétés des fonctions entières et en particulier d'une fonction considérée par Riemann »*, *Journal de Mathématiques Pures et Appliquées*, série 4, t. **9** (1893), pp. 171–215（https://www.numdam.org/item/JMPA_1893_4_9__171_0/）.
    - 有限位数の整関数の増大度・種数と無限積表示（アダマール分解定理）を確立し、リーマンが1859年論文（`[Rie1859]`）で用いた完備化関数$\xi(s)$の積表示へ厳密な基礎を与えた原論文（1892年の学位論文`[Had1892]`とは別の論文である）。
20. <a id="bib-had1896"></a>**`[Had1896]`** **ジャック・アダマール**（Jacques Hadamard）, *"Sur la distribution des zéros de la fonction $\zeta(s)$ et ses conséquences arithmétiques"*, *Bulletin de la Société Mathématique de France* **24** (1896), pp. 199–220.
    - 直線$\operatorname{Re}(s) = 1$上の無零点性を通じて素数定理を独立に証明した原論文。
21. <a id="bib-dlvp1896"></a>**`[dlVP1896]`** **シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de la Vallée Poussin）, *"Recherches analytiques sur la théorie des nombres premiers"*, *Annales de la Société Scientifique de Bruxelles* **20** (1896), pp. 183–256.
    - アダマールと独立に素数定理を証明した原論文。
22. <a id="bib-gou1900"></a>**`[Gou1900]`** **エドゥアール・グルサ**（Édouard Goursat）, *"Sur la définition générale des fonctions analytiques, d'après Cauchy"*, *Transactions of the American Mathematical Society* **1** (1900), no. 1, pp. 14–16（https://www.jstor.org/stable/1986398）.
    - コーシーの積分定理において「導関数$f'(z)$の連続性」という余分な仮定を除去し、複素微分可能性のみから定理が成り立つことを証明した論文。
23. <a id="bib-lit1914"></a>**`[Lit1914]`** **ジョン・エデンサー・リトルウッド**（J. E. Littlewood）, *"Sur la distribution des nombres premiers"*, *Comptes Rendus Hebdomadaires des Séances de l'Académie des Sciences* **158** (1914), pp. 1869–1872.
    - 主値積分$\operatorname{li}(x) = \lim_{\varepsilon \to +0}\bigl(\int_0^{1-\varepsilon}\frac{dt}{\log t} + \int_{1+\varepsilon}^x \frac{dt}{\log t}\bigr)$に対する$\pi(x) - \operatorname{li}(x) = \Omega_{\pm}\bigl(\frac{\sqrt{x}}{\log x}\log\log\log x\bigr)$（$x \to \infty$）と、差$\pi(x) - \operatorname{li}(x)$および定数$\operatorname{li}(2)$だけ異なる$\pi(x) - \operatorname{Li}(x)$の符号の無限回逆転を証明の概略とともに発表した報告（最初の逆転位置の具体的な数値上界は与えていない）。詳しい証明は G. H. Hardy & J. E. Littlewood, *"Contributions to the theory of the Riemann zeta-function and the theory of the distribution of primes"*, *Acta Mathematica* **41**, 119–196, §5（[DOI](https://doi.org/10.1007/BF02422942)）を参照。
24. <a id="bib-cra36"></a>**`[Cra36]`** **ハラルド・クラメール**（Harald Cramér）, *"On the order of magnitude of the difference between consecutive prime numbers"*, *Acta Arithmetica* **2** (1936), pp. 23–46.
    - 素数分布の揺らぎに関する発見的な確率模型（$n \ge 3$の各整数が独立に確率$1/\log n$で選ばれるベルヌーイ試行）を導入し、素数間隔や誤差の確率論的予想を論じた論文。
25. <a id="bib-std15"></a>**`[STD15]`** **Yannick Saouter, Timothy S. Trudgian & Patrick Demichel**, *"A still sharper region where $\pi(x) - \operatorname{li}(x)$ is positive"*, *Mathematics of Computation* **84** (2015), No. 295, pp. 2433–2446.
    - リーマンゼータ関数の低位零点の厳密計算とLehmanの方法の改良により、主値積分$\operatorname{li}(x)$に対して$e^{727.9513\dots} \approx 1.397 \times 10^{316}$付近に$\pi(x) - \operatorname{li}(x) > 0$となる領域が存在すること（$x \ge 2$で初めて$\pi(x) > \operatorname{li}(x)$となるスキューズ数の無条件上界）を証明した原論文。
26. <a id="bib-but18"></a>**`[But18]`** **Jan Büthe**, *"An analytic method for bounding $\psi(x)$"*, *Mathematics of Computation* **87** (2018), No. 312, pp. 1991–2009.
    - チェビシェフ関数$\psi(x)$の誤差評価に対する解析的手法により、$2 \le x \le 10^{19}$のすべての実数$x$において厳密に$\pi(x) < \operatorname{li}(x)$が成り立つことを無条件に検証した原論文。
27. <a id="bib-stul1836"></a>**`[StuL1836]`** **シャルル・フランソワ・シュトゥルム**（Charles François Sturm）および**ジョゼフ・リウヴィル**（Joseph Liouville）, *« Démonstration d'un Théorème de M. Cauchy, relatif aux racines imaginaires des Équations »*, *Journal de Mathématiques Pures et Appliquées*, série 1, t. **1** (1836), pp. 278–289（https://www.numdam.org/item/JMPA_1836_1_1__278_0/）.
    - 方程式の複素根の個数に関するコーシーの定理に対して、閉曲線に沿う偏角変化の観点から証明を与えた共著論文（定理そのものがコーシーに帰されることが表題にも明記されている）。
28. <a id="bib-stu1836"></a>**`[Stu1836]`** **シャルル・フランソワ・シュトゥルム**（Charles François Sturm）, *« Autres démonstrations du même Théorème »*, *Journal de Mathématiques Pures et Appliquées*, série 1, t. **1** (1836), pp. 290–308（https://www.numdam.org/item/JMPA_1836_1_1__290_0/）.
    - 同じコーシーの定理に対して、多項式の因数分解を用いる別証などを展開したシュトゥルム単独の続報論文。
29. <a id="bib-eul1729"></a>**`[Eul1729]`** **レオンハルト・オイラー**（Leonhard Euler）, *"De progressionibus transcendentibus seu quarum termini generales algebraice dari nequeunt"* (Eneström E19), 1729年執筆・1738年刊行, *Commentarii academiae scientiarum Petropolitanae* **5**, pp. 36–57（https://scholarlycommons.pacific.edu/euler-works/19/）.
    - 正の整数に対する階乗を非整数へ補間する問題に取り組み、現在の記法で$\Gamma(x + 1)$にあたる関数を無限積および積分の形で導入した原典論文。
30. <a id="bib-eul1749"></a>**`[Eul1749]`** **レオンハルト・オイラー**（Leonhard Euler）, *"Remarques sur un beau rapport entre les séries des puissances tant directes que réciproques"* (Eneström E352), 1749年執筆・1768年刊行（https://scholarlycommons.pacific.edu/euler-works/352/）.
    - 発散級数の形式的な操作を通じて、正のべきと負のべきの級数（現在の記法で交代ゼータ関数や$\zeta(s)$と$\zeta(1 - s)$に対応する関係）の間の対称性を予見した一次資料。
31. <a id="bib-man1905"></a>**`[Man1905]`** **ハンス・フォン・マンゴルト**（Hans von Mangoldt）, *"Zur Verteilung der Nullstellen der Riemannschen Funktion $\xi(t)$"*, *Mathematische Annalen* **60** (1905), pp. 1–19（書誌情報は https://geodesic.mathdoc.fr/item/MAN_1905__60_158173/ ）.
    - リーマンが1859年論文（`[Rie1859]`）で示唆した非自明零点の計数に、$N(T) = \frac{T}{2\pi}\log\frac{T}{2\pi} - \frac{T}{2\pi} + O(\log T)$という誤差評価を伴う厳密な証明を与えた原論文。
32. <a id="bib-sie1932"></a>**`[Sie1932]`** **カール・ルートヴィヒ・ジーゲル**（Carl Ludwig Siegel）, *"Über Riemanns Nachlaß zur analytischen Zahlentheorie"*, *Quellen und Studien zur Geschichte der Mathematik, Astronomie und Physik*, Abt. B, Bd. **2** (1932), pp. 45–80（1966年の論文集収録版に基づく英訳草稿、Eric Barkan・David Sklar、2018年、https://arxiv.org/abs/1810.05198 ）.
    - ゲッティンゲン大学図書館所蔵のリーマンの遺稿・計算草稿を精査し、リーマンが臨界線上の初期零点を数値的に手計算していた手法（後にリーマン・ジーゲル公式として知られる漸近展開）を復元・解析した研究論文。
33. <a id="bib-rou1862"></a>**`[Rou1862]`** **ウジェーヌ・ルーシェ**（Eugène Rouché）, *« Mémoire sur la série de Lagrange »*, *Journal de l’École impériale polytechnique*, tome **XXII**, cahier 39 (1862), pp. 193–224（原典: https://gallica.bnf.fr/ark:/12148/bpt6k433694t/f222.item ）.
    - ラグランジュ級数の解析の中で、閉曲線上の不等式条件から内部の零点個数が一致することを論じた原論文であり、第10章のルーシェの定理の古典的原典に対応する。
34. <a id="bib-han1864"></a>**`[Han1864]`** **ヘルマン・ハンケル**（Hermann Hankel）, *Die Euler’schen Integrale bei unbeschränkter Variabilität des Argumentes*（Leipzig 1863の教授資格論文、抄録 *Zeitschrift für Mathematik und Physik* **9** (1864), pp. 1–21；書誌の照合先: https://arxiv.org/pdf/1707.01883#page=42 ）.
    - 複素変数に対するオイラー積分（ガンマ関数および逆ガンマ関数）の周回積分表示と解析接続を論じた原典資料。現代の逆ガンマ関数の周回路の公式は NIST DLMF（https://dlmf.nist.gov/5.9#E2 ）で参照できる。
35. <a id="bib-tat1950"></a>**`[Tat1950]`** **ジョン・テイト**（John Tate）, *Fourier Analysis in Number Fields and Hecke’s Zeta-Functions*（Princeton 1950年博士論文；https://sites.math.rutgers.edu/~alexk/2023S572/Tate1950.pdf ）.
    - 第14章における有限・無限素点の局所因子の解説の出典となる博士論文。
36. <a id="bib-stirhist"></a>**`[StirHist]`** **MacTutor History of Mathematics Archive**（University of St Andrews）, *"James Stirling"*（https://mathshistory.st-andrews.ac.uk/Biographies/Stirling/ ）.
    - 1730年のスターリングとド・モアブルの交流の伝記資料。
37. <a id="bib-sti1889"></a>**`[Sti1889]`** **T.-J. Stieltjes**, *« Sur le développement de $\log\Gamma(a)$ »*, *Journal de Mathématiques Pures et Appliquées*, série 4, t. **5** (1889), pp. 425–444（https://www.numdam.org/item/JMPA_1889_4_5__425_0/ ）.
    - $\log\Gamma(a)$の漸近展開（スターリング展開と剰余評価）を論じた原論文。
38. <a id="bib-jen1899"></a>**`[Jen1899]`** **J. L. W. V. Jensen**, *« Sur un nouvel et important théorème de la théorie des fonctions »*, *Acta Mathematica* **22** (1899), pp. 359–364（https://doi.org/10.1007/BF02417878 ）.
    - 円板内の零点と円周上の絶対値の対数平均を結びつけるイェンセンの公式を導いた原論文。
39. <a id="bib-rie1854"></a>**`[Rie1854]`** **ベルンハルト・リーマン**（Bernhard Riemann）, *Ueber die Darstellbarkeit einer Function durch eine trigonometrische Reihe*（1854年の教授資格論文、没後1867年刊；https://www.e-rara.ch/zut/doi/10.3931/e-rara-49760?lang=de ）.
    - リーマン積分の定式化を論じた教授資格論文。
40. <a id="bib-leb1902"></a>**`[Leb1902]`** **アンリ・ルベーグ**（Henri Lebesgue）, *"Intégrale, longueur, aire"*, *Annali di Matematica Pura ed Applicata* **7** (1902), 231–359（https://doi.org/10.1007/BF02420592 ）.
    - 測度に基づく積分を論じた論文。優収束定理の発表時期については Jal Choksi, *"A history of the convergence theorems of (Lebesgue) integration"* (1999), https://www2.cms.math.ca/Events/winter99/abstracts/node89.html を参照。
41. <a id="bib-sch50"></a>**`[Sch50]`** **ローラン・シュワルツ**（Laurent Schwartz）, *Théorie des distributions*, tomes I et II, Hermann, Paris, 1950–1951, Actualités scientifiques et industrielles 1091, 1122.
    - 超関数とフーリエ変換を扱った著作（受賞歴: https://www.mathunion.org/fileadmin/IMU/Prizes/Fields/1950/index.html ）。
42. <a id="bib-fou1822"></a>**`[Fou1822]`** **ジョゼフ・フーリエ**（Joseph Fourier）, *Théorie analytique de la chaleur*, Firmin Didot, Paris, 1822（https://www.e-rara.ch/zut/content/structure/6187666?query=fourier ）.
    - 熱伝導とフーリエ級数・積分を扱った著作（1807年と1811年の原稿から刊行までの経緯: https://www.univ-irem.fr/fourier ）。
43. <a id="bib-par1799"></a>**`[Par1799]`** **マルク＝アントワーヌ・パーセバル**（Marc-Antoine Parseval）, *"Mémoire sur les séries et sur l'intégration complète d'une équation aux différences partielles linéaires du second ordre, à coefficiens constants"*, 1799年4月5日報告；*Savans étrangers* **1** (1806), 638–648.
    - 級数に関する1799年4月5日の報告として発表され、1806年に刊行された論文（伝記・書誌: https://mathshistory.st-andrews.ac.uk/DSB/Parseval.pdf ）。
44. <a id="bib-pla1910"></a>**`[Pla1910]`** **ミシェル・プランシュレル**（Michel Plancherel）, *"Contribution à l'étude de la représentation d'une fonction arbitraire par des intégrales définies"*, *Rendiconti del Circolo Matematico di Palermo* **30** (1910), 289–335（https://doi.org/10.1007/BF03014877 ）.
45. <a id="bib-dir1829"></a>**`[Dir1829]`** **ペーター・グスタフ・ディリクレ**（Peter Gustav Lejeune Dirichlet）, *"Sur la convergence des séries trigonométriques qui servent à représenter une fonction arbitraire entre des limites données"*, *Journal für die reine und angewandte Mathematik* **4** (1829), 157–169（https://doi.org/10.1515/crll.1829.4.157 ）.
46. <a id="bib-jor1881"></a>**`[Jor1881]`** **カミーユ・ジョルダン**（Camille Jordan）, *"Sur la série de Fourier"*, *Comptes rendus de l'Académie des sciences, Paris* **92** (1881), 228–230.
    - 有界変動関数への拡張を論じた論文。
47. <a id="bib-poi1823"></a>**`[Poi1823]`** **シメオン・ドニ・ポアソン**（Siméon Denis Poisson）, *"Suite du mémoire sur les intégrales définies et sur la sommation des séries"*, *Journal de l'École polytechnique* **12**, 19e cahier (1823), 404–509.
    - p. 420 はガウス関数に対応する場合（歴史的解説: Y. Kosmann-Schwarzbach §2.5, https://sigma-journal.com/2022/092/ ）。
48. <a id="bib-jac1829"></a>**`[Jac1829]`** **カール・グスタフ・ヤコブ・ヤコビ**（Carl Gustav Jacob Jacobi）, *Fundamenta nova theoriae functionum ellipticarum*, Regiomonti, Bornträger, 1829（https://www.e-rara.ch/zut/content/titleinfo/1234083 ）.
    - テータ関数を扱う著作。
49. <a id="bib-mel1910"></a>**`[Mel1910]`** **ヤルマル・メリン**（Hjalmar Mellin）, *"Abriss einer einheitlichen Theorie der Gamma- und der hypergeometrischen Funktionen"*, *Mathematische Annalen* **68** (1910), 305–337（https://doi.org/10.1007/BF01475775 ）.
    - 一連の論文の書誌は https://mathshistory.st-andrews.ac.uk/Extras/Mellin_publications/ を参照。
50. <a id="bib-cah1894"></a>**`[Cah1894]`** **ウジェーヌ・カエン**（Eugène Cahen）, *"Sur la fonction $\zeta(s)$ de Riemann et sur des fonctions analogues"*, *Annales scientifiques de l'École normale supérieure*, 3e série, **11** (1894), 75–164（https://www.numdam.org/articles/10.24033/asens.401/ ）.
51. <a id="bib-hr1915"></a>**`[HR1915]`** **G. H. Hardy & Marcel Riesz**, *The General Theory of Dirichlet's Series*, Cambridge University Press, 1915（https://assets.cambridge.org/97811074/93872/frontmatter/9781107493872_frontmatter.pdf ）.
    - ディリクレ級数の理論を扱った著作。
52. <a id="bib-wei1952"></a>**`[Wei1952]`** **アンドレ・ヴェイユ**（André Weil）, *"Sur les « formules explicites » de la théorie des nombres premiers"*, *Communications du Séminaire mathématique de l'Université de Lund*, tome supplémentaire (1952), 252–265.
    - 明示公式と正値性判定を論じた論文（仏語転写版: https://denisevellachemla.eu/transc-Weil-1952.pdf ）。
53. <a id="bib-per1908"></a>**`[Per1908]`** **オスカー・ペロン**（Oskar Perron）, *"Zur Theorie der Dirichletschen Reihen"*, *Journal für die reine und angewandte Mathematik* **134** (1908), 95–143（https://doi.org/10.1515/crll.1908.134.95 ）.
54. <a id="bib-lan1909"></a>**`[Lan1909]`** **エドムント・ランダウ**（Edmund Landau）, *Handbuch der Lehre von der Verteilung der Primzahlen*, Teubner, Leipzig / Berlin, 1909（https://katalog.bibliothek.kit.edu/bib/793945 ）.
    - 素数分布論を体系化した著作。
55. <a id="bib-man1895"></a>**`[Man1895]`** **ハンス・フォン・マンゴルト**（Hans von Mangoldt）, *"Zu Riemanns Abhandlung „Ueber die Anzahl der Primzahlen unter einer gegebenen Grösse“"*, *Journal für die reine und angewandte Mathematik* **114** (1895), 255–305（https://doi.org/10.1515/crll.1895.114.255 ）.
    - $\psi$の明示公式を論じた論文（零点個数に関する1905年論文 `[Man1905]` とは区別される）。
56. <a id="bib-mer1898"></a>**`[Mer1898]`** **フランツ・メルテンス**（Franz Mertens）, *"Über eine Eigenschaft der Riemann'schen $\zeta$-Function"*, *Sitzungsberichte der kaiserlichen Akademie der Wissenschaften in Wien, mathematisch-naturwissenschaftliche Classe*, **107**, Abt. IIa (1898).
    - 実部$1$での無零点性を論じた論文。
57. <a id="bib-dlvp1899"></a>**`[dlVP1899]`** **シャルル＝ジャン・ド・ラ・ヴァレ・プーサン**（Charles-Jean de la Vallée Poussin）, *"Sur la fonction $\zeta(s)$ de Riemann et le nombre des nombres premiers inférieurs à une limite donnée"*, *Mémoires de l'Académie royale de Belgique* **59** (1899), 1–74（https://www.persee.fr/doc/marb_0770-8459_1899_num_59_1_2449 ）.
    - 定量的な無零点領域と素数定理の誤差を論じた論文。
58. <a id="bib-koc1901"></a>**`[Koc1901]`** **ヘルゲ・フォン・コッホ**（Helge von Koch）, *"Sur la distribution des nombres premiers"*, *Acta Mathematica* **24** (1901), 159頁以下（https://doi.org/10.1007/BF02403071 ）.
    - RHから素数分布の誤差評価を導く論文。
59. <a id="bib-mty24"></a>**`[MTY24]`** **Michael J. Mossinghoff, Timothy S. Trudgian & Andrew Yang**, *"Explicit zero-free regions for the Riemann zeta-function"*, *Research in Number Theory* **10**, article 11 (2024)（https://doi.org/10.1007/s40993-023-00498-y ）.
    - ヴィノグラードフ＝コロボフ型の無零点領域の現代的な定量評価。
60. <a id="bib-gal1830"></a>**`[Gal1830]`** **エヴァリスト・ガロア**（Évariste Galois）, *"Sur la théorie des nombres"*, *Bulletin de Férussac* **XIII**（1830年6月）, p. 428以下（再録: https://rcin.org.pl/Content/71219/PDF/WA35_13871_5162_Aeuvres.pdf#page=31 ）.
    - 第33章で扱う有限体$\mathbb{F}_q$の構成とその歴史的背景について、ガロアの1830年論文の書誌と再録を確認できる。
61. <a id="bib-art1924"></a>**`[Art1924]`** **エミール・アルティン**（Emil Artin）, *"Quadratische Körper im Gebiete der höheren Kongruenzen, I, II"*, *Mathematische Zeitschrift* **19** (1924), pp. 153–206, 207–246.
    - 第35章で扱う関数体$\mathbb{F}_q(T)$と数体$\mathbb{Q}$の対応および2次関数体のゼータの歴史的出典として、アルティンの1924年論文の書誌を確認できる。
62. <a id="bib-weil1940"></a>**`[Weil1940]`** **アンドレ・ヴェイユ**（André Weil）, シモーヌ・ヴェイユ（Simone Weil）宛書簡（1940年3月・ルーアン）；英訳 *"A 1940 Letter of André Weil on Analogy in Mathematics"*, *Notices of the AMS* **52**, no. 3 (2005)（https://wstein.org/129-05/refs/Weil-Letter_on_Analogy.pdf ）.
    - 第38章で述べる数体と関数体の類比および合同ゼータ関数の背景について、1940年3月にルーアンから送られた書簡の英訳を確認できる。
63. <a id="bib-has1936"></a>**`[Has1936]`** **ヘルムート・ハッセ**（Helmut Hasse）, *"Theorie der höheren Differentiale in einem algebraischen Funktionenkörper mit vollkommenem Konstantenkörper bei beliebiger Charakteristik"*, pp. 50–54；**オスヴァルト・タイヒミュラー**（Oswald Teichmüller）, *"Differentialrechnung bei Charakteristik p"*, pp. 89–99（別論文としていずれも *J. reine angew. Math.* **175** (1936) に収録；https://www.degruyterbrill.com/journal/key/crll/1936/175/html ）.
    - 第39章で導入する標数$p$の高階微分（ハッセ微分作用素）の原典として、同一巻に収められた両者の別論文の書誌を確認できる。
    - 背景史の参照として、Peter Roquette, *The Riemann hypothesis in characteristic p, its origin and development, Part 3. The elliptic case* (2006年9月18日版), p.10『1936 Higher differentials』（ https://www.mathi.uni-heidelberg.de/~roquette/rv3.pdf#page=10 ）を併記する。
64. <a id="bib-ste1969"></a>**`[Ste1969]`** **S. A. Stepanov**, *"On the number of points of a hyperelliptic curve over a finite prime field"*, *Math. USSR-Izv.* **3** (1969), pp. 1103–1114（https://doi.org/10.1070/IM1969v003n05ABEH000834 ）.
    - 第40章・第41章で証明する有限体上の超楕円曲線に対するステパノフ法について、その原論文の書誌を確認できる。
65. <a id="bib-bom1973"></a>**`[Bom1973]`** **エンリコ・ボンビエリ**（Enrico Bombieri）, *"Counting points on curves over finite fields"*, *Séminaire Bourbaki* 1972/73, exposé 430（1974年刊；https://www.numdam.org/item/SB_1972-1973__15__234_0/ ）.
    - 第40章・第41章のステパノフ法と有限体上の曲線への展開について、ブルバキ・セミナー講演録の書誌と原文を確認できる。
66. <a id="bib-lan1905"></a>**`[Lan1905]`** **エドムント・ランダウ**（Edmund Landau）, *"Über einen Satz von Tschebyschef"*, *Math. Ann.* **61** (1905), pp. 527–550（Göttingen 原典: https://www.digizeitschriften.de/download/pdf/235181684_0061/log53.pdf#page=1 ）.
    - 非負係数のディリクレ級数の収束軸上の実点についての出典。第42章では積分の形に広げ、第46章では実非主指標に応用する。
67. <a id="bib-dirhist"></a>**`[DirHist]`** **Dictionary of Scientific Biography**, ディリクレ伝（https://mathshistory.st-andrews.ac.uk/DSB/Dirichlet.pdf ）.
    - 第44章〜第47章で扱うディリクレ指標・ディリクレ$L$関数と算術級数定理の背景について、ディリクレの伝記事項を確認できる。
68. <a id="bib-gau1811"></a>**`[Gau1811]`** **カール・フリードリヒ・ガウス**（C. F. Gauss）, *Summatio quarumdam serierum singularium*, Göttingen (1811)（原典: https://gdz.sub.uni-goettingen.de/id/PPN602151724 ）.
    - 第48章で扱うガウス和とその歴史的背景について、ガウスの1811年論文の書誌を確認できる。
    - 符号決定の年次と初期史の参照として、Samuel James Patterson, *Gauß Sums*, Oberwolfach Report No. 26/2001, p. 8（ https://publications.mfo.de/bitstream/handle/mfo/2662/Report_01_26.pdf?isAllowed=y&sequence=1#page=8 ）を併記する。
69. <a id="bib-moore1896"></a>**`[Moore1896]`** **E. H. Moore**, *"A doubly-infinite system of simple groups"*, *Mathematical Papers Read at the International Mathematical Congress (Chicago, 1893)*, Macmillan, 1896, pp. 208–242.
    - 初版の1893年の主張と改訂稿の証明の区別については、Frédéric Brechenmacher, *"Self-portraits with Évariste Galois (and the shadow of Camille Jordan)"*, *Revue d'histoire des mathématiques* **17** (2011), 273–371, p. 321（ https://www.numdam.org/item/RHM_2011__17_2_273_0.pdf#page=51 ）を併記する。
70. <a id="bib-idealhist"></a>**`[IdealHist]`** **MacTutor History of Mathematics Archive**, *"Ring Theory"*（https://mathshistory.st-andrews.ac.uk/HistTopics/Ring_theory/ ）.
    - クンマーとデデキントの仕事の歴史に関する参照資料。
    - 原論文の参照: E. E. Kummer, *"Zur Theorie der complexen Zahlen"*, *Journal für die reine und angewandte Mathematik* **35** (1847), 319–326（[doi:10.1515/crll.1847.35.319](https://doi.org/10.1515/crll.1847.35.319)；1846年の報告とは区別される）。
    - 用語史の参照: MacTutor, [*Earliest Known Uses of Some of the Words of Mathematics (I)*](https://mathshistory.st-andrews.ac.uk/Miller/mathword/i/), “IDEAL (number theory)”（1871年の第2版、補遺X）。
71. <a id="bib-ste1910"></a>**`[Ste1910]`** **Ernst Steinitz**, *"Algebraische Theorie der Körper"*, *Journal für die reine und angewandte Mathematik* **137** (1910), 167–309（https://geodesic.mathdoc.fr/item/JRAM_1910__137_149323/ ）.
    - 抽象体論の体系化に関する原論文の書誌。
72. <a id="bib-heckehist"></a>**`[HeckeHist]`** **Dictionary of Scientific Biography**, [*"Erich Hecke"*](https://mathshistory.st-andrews.ac.uk/DSB/Hecke.pdf).
    - Erich Heckeに関する伝記資料。
73. <a id="bib-sie1935"></a>**`[Sie1935]`** **C. L. Siegel**, *"Über die analytische Theorie der quadratischen Formen"*, *Annals of Mathematics* **36** (1935), 527–606（[doi:10.2307/1968644](https://doi.org/10.2307/1968644)）.
    - 二次形式の解析的理論に関する原論文の書誌。
74. <a id="bib-weil1964"></a>**`[Weil1964]`** **André Weil**, *"Sur certains groupes d'opérateurs unitaires"*, *Acta Math.* **111** (1964), 143–211（[doi:10.1007/BF02391012](https://doi.org/10.1007/BF02391012)）.
    - ユニタリ作用素の群に関する1964年の原論文の書誌。
75. <a id="bib-cmhist"></a>**`[CMHist]`** **J. S. Milne**, [*Review of: Shimura, Collected Papers, Vols I, II, III, IV*](https://www.jmilne.org/math/xnotes/Shimura.pdf), 22 December 2003, p. 1.
    - 虚数乗法の高次元への拡張を、1955年の東京での研究交流とともに振り返る書評。
76. <a id="bib-weil1949"></a>**`[Weil1949]`** **André Weil**, *"Numbers of solutions of equations in finite fields"*, *Bulletin of the American Mathematical Society* **55** (1949), 497–508（[doi:10.1090/S0002-9904-1949-09219-4](https://doi.org/10.1090/S0002-9904-1949-09219-4)）.
    - p. 507で曲線では既に成り立つことを記し、高次元へ予想を広げる。[予想の記述（p. 507）](https://math.ucr.edu/~res/math205B-2021/app2number-theory/weil-conjectures1949.pdf#page=11)。
77. <a id="bib-del74"></a>**`[Del74]`** **Pierre Deligne**, *"La conjecture de Weil : I"*, *Publications Mathématiques de l'IHÉS* **43** (1974), 273–307.
    - 高次元のリーマン予想にあたる固有値の絶対値の定理。[定理 (1.6)](https://www.numdam.org/item/PMIHES_1974__43__273_0.pdf#page=5)。
78. <a id="bib-beh1946"></a>**`[Beh1946]`** **F. A. Behrend**, *"On sets of integers which contain no three terms in arithmetical progression"*, *PNAS* **32** (1946), 331–332（https://doi.org/10.1073/pnas.32.12.331 ）.
    - 3項の等差数列を含まない整数集合に関する原論文の書誌。
79. <a id="bib-shapira06"></a>**`[Shapira06]`** **Asaf Shapira**, *"Behrend-type constructions for sets of linear equations"*, *Acta Arithmetica* **122** (2006), 17–33（https://doi.org/10.4064/aa122-1-2 ）.
    - 線形方程式系に対するBehrend型構成に関する原論文の書誌。
80. <a id="bib-how79"></a>**`[How79]`** **R. Howe**, *"$\theta$-series and invariant theory"*, *Proceedings of Symposia in Pure Mathematics* **33** (1979), part 1, 275–285.
    - $\theta$級数と不変式論に関する原論文の書誌。
81. <a id="bib-ral84"></a>**`[Ral84]`** **S. Rallis**, *"Injectivity properties of liftings associated to Weil representations"*, *Compositio Math.* **52** (1984), 139–169（https://www.numdam.org/item/CM_1984__52_2_139_0/ ）.
    - ヴェイユ表現に付随するリフトの単射性に関する原論文の書誌。
82. <a id="bib-auto12"></a>**`[Auto12]`** **F. Dechesne & R. P. Nederpelt**, *"N.G. de Bruijn (1918–2012) and his road to Automath, the earliest proof checker"*, *The Mathematical Intelligencer* **34**(4) (2012), 4–11（https://pure.tue.nl/ws/portalfiles/portal/3614142/372812914182296.pdf#page=2 ）.
    - N.G. de Bruijnと最初期の証明チェッカーAutomathに関する史料。
83. <a id="bib-gon08"></a>**`[Gon08]`** **G. Gonthier**, *"Formal Proof—The Four-Color Theorem"*, *Notices of the AMS* **55**(11) (2008), 1382–1393（https://www.cs.cornell.edu/courses/JavaAndDS/files/Gonthier4ColorCoq.pdf ）.
    - 四色定理の形式証明に関する論考。
84. <a id="bib-hal17"></a>**`[Hal17]`** **T. Hales et al.**, *"A formal proof of the Kepler conjecture"*, *Forum of Mathematics, Pi* **5** (2017), e2（https://doi.org/10.1017/fmp.2017.1 ）.
    - ケプラー予想の形式証明に関する原論文の書誌。
85. <a id="bib-cart93"></a>**`[Cart93]`** **Pierre Cartier**, *"Des nombres premiers à la géométrie algébrique (une brève histoire de la fonction zêta)"*, *Cahiers du séminaire d'histoire des mathématiques*, 2e série, **3** (1993), pp. 51–77（https://www.numdam.org/item/CSHM_1993_2_3__51_0/ ）.
    - ヘッケの文献年表 `[H1917]`・`[H1918-1920]` の参照先。
86. <a id="bib-gau1801"></a>**`[Gau1801]`** **Carl Friedrich Gauss**, *Disquisitiones arithmeticae* (1801), Sectio V, Art. 231（ゲッティンゲン大学図書館・全集第1巻所収: https://gdz.sub.uni-goettingen.de/id/PPN235993352 ）.
    - 2次形式論。2変数2次形式の類を属にまとめた表とガウスの行列式$-161$の例。
87. <a id="bib-ram1916"></a>**`[Ram1916]`** **Srinivasa Ramanujan**, *"On certain arithmetical functions"*, *Transactions of the Cambridge Philosophical Society* **22**, no. 9 (1916), 159–184（https://ramanujan.sirinudi.org/Volumes/published/ram18.html ）.
    - 保型形式・数論関数。Table 1, Nos. 4, 6 に重さ8と12の約数和の恒等式。
    - 関連資料（法691の合同式）: B. Datskovsky and P. Guerzhoy, *"On Ramanujan congruences for modular forms of integral and half-integral weights"*, *Proc. Amer. Math. Soc.* **124**, no. 8 (1996), 2283–2291, 冒頭の式（https://math.hawaii.edu/~pavel/publications/ramanujan.pdf#page=1 ）。
88. <a id="bib-pet1939"></a>**`[Pet1939]`** **Hans Petersson**, *"Über eine Metrisierung der ganzen Modulformen"*, *Jahresbericht der Deutschen Mathematiker-Vereinigung* **49** (1939), 49–75.
    - 保型形式の内積。内積導入の背景の出典: Klaus Wohlfahrt, [“Petersson, Wilfried Hans Henning”](https://www.deutsche-biographie.de/gnd117718017.html#ndbcontent), *Neue Deutsche Biographie* **20** (2001), 261 f.
89. <a id="bib-gro99"></a>**`[Gro99]`** **Benedict H. Gross**, *"Algebraic modular forms"*, *Israel Journal of Mathematics* **113** (1999), 61–93（[doi:10.1007/BF02780173](https://doi.org/10.1007/BF02780173)）.
    - 総定値群上の代数的保型形式の出典。
90. <a id="bib-mil64"></a>**`[Mil64]`** **John Milnor**, *"Eigenvalues of the Laplace operator on certain manifolds"*, *Proc. Natl. Acad. Sci. USA* **51** (1964), no. 4, 542（[doi:10.1073/pnas.51.4.542](https://doi.org/10.1073/pnas.51.4.542)）.
    - 格子とスペクトル幾何。ヴィットの格子から、ラプラス作用素の固有値が同じで等長でない16次元の平坦トーラスを得る。
91. <a id="bib-sc1967"></a>**`[SC1967]`** **Atle Selberg and Sarvadaman Chowla**, *"On Epstein's Zeta-function"*, *Journal für die reine und angewandte Mathematik* **227** (1967), pp. 86–110（[doi:10.1515/crll.1967.227.86](https://doi.org/10.1515/crll.1967.227.86)）.
    - エプスタインゼータ関数とCM周期についての原論文。
92. <a id="bib-kud84"></a>**`[Kud84]`** **Stephen S. Kudla**, *"Seesaw Dual Reductive Pairs"*, *Automorphic Forms of Several Variables*, Progress in Mathematics 46, Birkhäuser, 1984, pp. 244–268（[原論文](https://wiki.epfl.ch/tan/documents/1984%20kudla-1.pdf#page=1)）.
    - §1 Definition 1.3、図式(1.13)と基本恒等式(1.14)。
93. <a id="bib-et36"></a>**`[ET36]`** **P. Erdős and P. Turán**, *"On Some Sequences of Integers"*, *Journal of the London Mathematical Society* **s1-11**(4) (1936), pp. 261–264（[原文](https://www.renyi.hu/~p_erdos/1936-05.pdf#page=1)、[doi:10.1112/jlms/s1-11.4.261](https://doi.org/10.1112/jlms/s1-11.4.261)）.
    - 3項等差数列を含まない整数集合の最大の大きさを問う。
94. <a id="bib-pz32"></a>**`[PZ32]`** **R. E. A. C. Paley and A. Zygmund**, *"On some series of functions, (3)"*, *Proceedings of the Cambridge Philosophical Society* **28**(2) (1932), 190–205（[doi:10.1017/S0305004100010860](https://doi.org/10.1017/S0305004100010860)）.
    - 関数級数と二次モーメント法の歴史的背景。第72章では、有限確率空間と行列の場合をそれぞれ証明する。
95. <a id="bib-haddet93"></a>**`[HadDet93]`** **Jacques Hadamard**, *«Résolution d'une question relative aux déterminants»*, *Bulletin des Sciences Mathématiques*, 2e série **17** (1893), 240–246（[英訳](https://maths.nuigalway.ie/~padraig/Docs/HadamardTranslation.pdf)）.
    - 行列式の上界。
96. <a id="bib-min1896"></a>**`[Min1896]`** **Hermann Minkowski**, *«Sur les propriétés des nombres entiers qui sont dérivées de l'intuition de l'espace»*, *Nouvelles annales de mathématiques*, 3e série t. **15** (1896), 393–403, §§I,III（[原文](https://www.numdam.org/item/NAM_1896_3_15__393_0.pdf)）.
    - 三次元の格子点と凸体。
97. <a id="bib-psr87"></a>**`[PSR87]`** **I. Piatetski-Shapiro and S. Rallis**, *"L-functions for the classical groups"*, *Explicit Constructions of Automorphic L-Functions*, LNM 1254 (1987), 1–52（[doi:10.1007/BFb0078126](https://doi.org/10.1007/BFb0078126)）.
    - 古典群の$L$関数と二重化法。
98. <a id="bib-ral87"></a>**`[Ral87]`** **Stephen Rallis**, *L-Functions and the Oscillator Representation*, LNM 1245 (1987)（[doi:10.1007/BFb0077894](https://doi.org/10.1007/BFb0077894)）.
    - $L$関数と振動表現。
99. <a id="bib-aw45"></a>**`[AW45]`** **Emil Artin and George Whaples**, *"Axiomatic characterization of fields by the product formula for valuations"*, *Bulletin of the American Mathematical Society* **51**(7) (1945), 469–492（[doi:10.1090/S0002-9904-1945-08383-9](https://doi.org/10.1090/S0002-9904-1945-08383-9)、[本文](https://sites.math.rutgers.edu/~alexk/2023S572/Artin1943.pdf#page=1)）.
    - 付値の積公式と局所条件による体の特徴づけ、Theorem 3 および§5の Axiom 2a。
100. <a id="bib-mathlib20"></a>**`[Mathlib20]`** **The mathlib Community**, *"The Lean Mathematical Library"*, *CPP '20* (2020)（[doi:10.1145/3372885.3373824](https://doi.org/10.1145/3372885.3373824)、[論文](https://leanprover-community.github.io/papers/mathlib-paper.pdf)）.
     - Lean 4より前の数学ライブラリおよび型クラスの設計を確認できる。
101. <a id="bib-dgm15"></a>**`[DGM15]`** **Adrian W. Dudek, Loïc Grenié, Giuseppe Molteni**, *"Primes in explicit short intervals on RH"*, [arXiv:1503.05403v2](https://arxiv.org/pdf/1503.05403v2) (2015).
     - Theorem 1.1 を参照し、RHのもとで中心を指定した短区間に入る素数を扱う。
102. <a id="bib-lls16"></a>**`[LLS16]`** **Youness Lamzouri, Xiannan Li, Kannan Soundararajan**, *"Conditional bounds for the least quadratic non-residue and related problems"*, [arXiv:1309.3595v3](https://arxiv.org/pdf/1309.3595v3)（2016年12月8日改訂版）.
     - §1.1、Theorem 1.1(2)、Corollary 1.1、Lemma 2.2 を最小非剰余・部分群の外の素数・素数判定に参照（v3の改訂は旧版のLemma 6.1とTheorems 1.2、1.3関連）。
103. <a id="bib-ank52"></a>**`[Ank52]`** **N. C. Ankeny**, *"The Least Quadratic Non Residue"*, *Annals of Mathematics* (1952)（[doi:10.2307/1969420](https://doi.org/10.2307/1969420)）.
     - 二次非剰余の評価の原典として参照。
104. <a id="bib-bac90"></a>**`[Bac90]`** **Eric Bach**, *"Explicit bounds for primality testing and related problems"*, *Mathematics of Computation* (1990)（[doi:10.1090/S0025-5718-1990-1023756-8](https://doi.org/10.1090/S0025-5718-1990-1023756-8)）.
     - 素数判定などの明示的上界の原典で、上界の使い分けは`[LLS16]` §1.1と照合する。
105. <a id="bib-mil76"></a>**`[Mil76]`** **Gary L. Miller**, *"Riemann's Hypothesis and Tests for Primality"*, *Journal of Computer and System Sciences* **13** (1976)（[論文](https://www.cs.cmu.edu/~glmiller/Publications/Papers/Mi76.pdf)）.
     - 仮定付きの決定的素数判定の原論文として参照。
106. <a id="bib-rab80"></a>**`[Rab80]`** **Michael O. Rabin**, *"Probabilistic algorithm for testing primality"*, *Journal of Number Theory* (1980)（[DOI](https://doi.org/10.1016/0022-314X%2880%2990084-0)）.
     - 乱択の素数判定の原論文として参照。
107. <a id="bib-aks04"></a>**`[AKS04]`** **Manindra Agrawal, Neeraj Kayal, Nitin Saxena**, *"PRIMES is in P"*, *Annals of Mathematics* **160** (2004), 781–793（[原論文](https://annals.math.princeton.edu/2004/160-2/p12)、[2019年の訂正](https://doi.org/10.4007/annals.2019.189.1.6)）.
     - 決定性多項式時間での素数判定の原論文および Lemma 4.3 の訂正を参照。
108. <a id="bib-hoo67"></a>**`[Hoo67]`** **Christopher Hooley**, *"On Artin's conjecture"*, *J. reine angew. Math.* **225** (1967), 209–220（[論文](https://doi.org/10.1515/crll.1967.225.209)）.
     - 数体のゼータ関数の仮定のもとでアルティンの原始根予想を示す原論文を読める。
109. <a id="bib-mor12"></a>**`[Mor12]`** **Pieter Moree**, *"Artin's primitive root conjecture — a survey"*, [arXiv:math/0412262v2](https://arxiv.org/pdf/math/0412262v2)（2012改訂）.
     - 式(7)直後の完全分解条件および式(9)の密度を含む原始根予想の概説を読める。
110. <a id="bib-cclm14"></a>**`[CCLM14]`** **Emanuel Carneiro, Vorrapan Chandee, Friedrich Littmann, Micah B. Milinovich**, *"Hilbert spaces and the pair correlation of zeros of the Riemann zeta-function"*, [arXiv:1406.5462v1](https://arxiv.org/pdf/1406.5462v1) (2014).
     - 序論でリーマンゼータ関数の零点の二点相関の定式化と背景を読める。
111. <a id="bib-wilesbsd"></a>**`[WilesBSD]`** **Andrew Wiles**, *"The Birch and Swinnerton-Dyer Conjecture"*, Clay Mathematics Institute（[公式解説](https://www.claymath.org/wp-content/uploads/2022/05/birchswin.pdf)）.
     - p.1のモーデルの定理、p.2の Conjecture（楕円曲線の階数と零点位数）、pp.3–4のコリヴァギンの結果を読める。
112. <a id="bib-pol14"></a>**`[Pol14]`** **D. H. J. Polymath**, *"Variants of the Selberg sieve, and bounded intervals containing many primes"*, [arXiv:1407.4897v4](https://arxiv.org/pdf/1407.4897v4) (2014).
     - 定理1.4(i)の上界246および§8における篩とパリティの議論を読める。
113. <a id="bib-hil00"></a>**`[Hil00]`** **David Hilbert**, *"Mathematical Problems"*, 1900年パリ講演に基づく公刊問題集の[英訳](https://mathcs.clarku.edu/~djoyce/hilbert/problems.html).
     - 第8問題の射程を公刊問題集の英訳で確認できる。
114. <a id="bib-lang67"></a>**`[Lang67]`** **Robert P. Langlands**, *Letter to André Weil*, January 1967（[書簡](https://publications.ias.edu/sites/default/files/letter-to-weil-1967-01_rpl_3.pdf)）.
     - 冒頭で提示されるオイラー積の構想を一次資料で確認できる。
115. <a id="bib-egai60"></a>**`[EGAI60]`** **A. Grothendieck**（J. Dieudonné の協力）, *Éléments de géométrie algébrique I. Le langage des schémas*, *Publ. Math. IHÉS* **4** (1960)（[DOI](https://doi.org/10.1007/BF02684778)、[原文](https://www.numdam.org/item/PMIHES_1960__4__5_0.pdf)）.
     - スキームの言葉の基礎定式化を原典で読める。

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
5. <a id="bib-bom00"></a>**`[Bom00]`** **Enrico Bombieri**, [*"Problems of the Millennium: The Riemann Hypothesis"*](https://www.claymath.org/wp-content/uploads/2022/05/riemann.pdf), Clay Mathematics Institute (2000).
   - CMI ミレニアム懸賞問題としての公式問題解説。
6. **解析学基礎・複素解析・フーリエ解析**:
   - <a id="bib-sug"></a>**`[Sug]`** 杉浦光夫『解析入門 I・II』（東京大学出版会）
   - <a id="bib-rud76"></a>**`[Rud76]`** Walter Rudin, *Principles of Mathematical Analysis* (3rd ed.)
   - <a id="bib-ss03-fa"></a>**`[SS03-FA]`** Elias M. Stein & Rami Shakarchi, *Fourier Analysis: An Introduction* (Princeton Lectures in Analysis I, 2003)
   - <a id="bib-ss03-ca"></a>**`[SS03-CA]`** Elias M. Stein & Rami Shakarchi, *Complex Analysis* (Princeton Lectures in Analysis II, 2003)
   - <a id="bib-ahl79"></a>**`[Ahl79]`** Lars V. Ahlfors, *Complex Analysis* (3rd ed., 1979)
7. <a id="bib-dlmf5"></a>**`[DLMF5]`** **NIST Digital Library of Mathematical Functions (DLMF)**, Chapter 5 (*Gamma Function*), §5.2(ii) (*Euler's Constant*, https://dlmf.nist.gov/5.2#ii、式 5.2.3), §5.5 (*Functional Relations*, https://dlmf.nist.gov/5.5、反射公式 5.5.3・倍数公式 5.5.5), および §5.8 (*Infinite Products*, https://dlmf.nist.gov/5.8、ガウスの極限 5.8.1・逆数の無限積 5.8.2).
   - ガンマ関数のオイラー・マスケローニ定数、相補公式・倍数公式、ガウスの極限公式、および$1/\Gamma(s)$の無限積表示に関する現代的な標準リファレンス。
8. <a id="bib-lmfdb-zeta"></a>**`[LMFDB]`** **The LMFDB Collaboration**, *Zeros of the Riemann zeta function*（https://www.lmfdb.org/zeros/zeta/ ）.
   - リーマンゼータ関数の非自明零点の数値データベース。本書の図版・数値観察例における初期零点表の参照資料（初期零点の独立検算には`mpmath`の`zetazero`、$Z(t)$の数値計算には`mpmath`の`siegelz`を使用）。
9. <a id="bib-han96"></a>**`[Han96]`** **Søren Have Hansen**, *Rational Points on Curves over Finite Fields*, 1996, Thm. 2.4（https://gkorpal.github.io/files/hansen_curves-over-finite-fields.pdf#page=16 ）.
   - 第38章の合同ゼータ関数に関する記述で、有理性と関数等式のみを引用して曲線版リーマン予想の循環論法を防ぐための参照先として確認できる。
10. <a id="bib-roq18"></a>**`[Roq18]`** **Peter Roquette**, *The Riemann Hypothesis in Characteristic p in Historical Perspective*, Springer, 2018（https://doi.org/10.1007/978-3-319-99067-5 ；著者による冒頭の公開版: https://www.mathi.uni-heidelberg.de/~roquette/SEITEN1-20.pdf ；アルティンの非自明零点の検算例を扱う著者公開稿 §3.1: https://www.mathi.uni-heidelberg.de/~roquette/2017rv_with_pictures.pdf#page=38 ）.
    - 第35章で扱うアルティンの業績の歴史的整理として、1921年の学位論文、数値例、および1924年の刊行論文（`[Art1924]`）の区別を確認できる。
11. <a id="bib-poo06"></a>**`[Poo06]`** **Bjorn Poonen**, *Lectures on rational points on curves*, 2006年3月5日版 §2.8.1（https://math.mit.edu/~poonen/papers/curves.pdf#page=42 ）.
    - 第36章で扱う標数$2$以外の二重被覆について、$2$枚の座標表示と種数の記述を確認できる。
12. <a id="bib-roq10"></a>**`[Roq10]`** **Peter Roquette**, *In Memoriam Ernst Steinitz (1871–1928)*, 2010年9月12日稿, pp. 2–3（https://www.mathi.uni-heidelberg.de/~roquette/STEINITZ.pdf#page=2 ）.
    - 数体・関数体・有限体を抽象体論で統一した背景を述べ、ウェーバーの定義とシュタイニッツによる研究を区別している。
13. <a id="bib-sl96"></a>**`[SL96]`** **P. Stevenhagen and H. W. Lenstra, Jr.**, *"Chebotarëv and his density theorem"*, 著者公開稿 1995年3月23日版, pp. 14, 16, 文献[17]（https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1996d/cheb.pdf#page=14 ）.
    - 素イデアルと置換の関係、および1896年のフロベニウスの論文を参照できる。
14. <a id="bib-roq03"></a>**`[Roq03]`** **Peter Roquette**, *The Riemann hypothesis in characteristic p, its origin and development. Part 1. The formation of the zeta-functions of Artin and of F. K. Schmidt*, 2003年7月23日改訂, §5.2.2（https://www.mathi.uni-heidelberg.de/~roquette/rv.pdf#page=54 ）.
    - F.K.シュミットの関数体ゼータと因子・リーマン＝ロッホの定理との関係を確認できる。
15. <a id="bib-baker7"></a>**`[Baker7]`** **Alan Baker**, *Transcendental Number Theory*, chapter 7, *"Rational approximations to algebraic numbers"*, Cambridge University Press（https://doi.org/10.1017/CBO9780511565977.008 ）.
    - トゥエ1909年の二変数補助多項式とジーゲル1921年の改良を扱う。
16. <a id="bib-milne20"></a>**`[Milne20]`** **J. S. Milne**, [*Algebraic Number Theory*](https://www.jmilne.org/math/CourseNotes/ANT.pdf), version 3.08, July 19, 2020.
    - 代数的整数論の講義録。参照箇所は Propositions 4.1, 4.2 および Theorems 3.7, 3.29, 3.34, 3.41, 4.4, 6.4。
17. <a id="bib-rv99"></a>**`[RV99]`** **Dinakar Ramakrishnan & Robert J. Valenza**, *Fourier Analysis on Number Fields*, Springer GTM 186, 1999（[doi:10.1007/978-1-4757-3085-2](https://doi.org/10.1007/978-1-4757-3085-2)）.
    - §7.4 Theorem 7-19（ヘッケ指標の完備$L$関数）の参照先。
18. <a id="bib-poo17"></a>**`[Poo17]`** **Bjorn Poonen**, *Rational Points on Varieties*, AMS, 2017（[著者公開版（PDF）](https://math.mit.edu/~poonen/papers/Qpoints.pdf)）.
    - §7.4 Theorem 7.4.1、§7.5.1、§7.5.5–7.5.7 (7.5.18)：滑らかな射影多様体についてのヴェイユ予想の定式化、曲線でのヴェイユの証明と高次元への発展の歴史、およびフロベニウスの跡による点数表示の出典。
19. <a id="bib-cft20"></a>**`[CFT20]`** **J. S. Milne**, *Class Field Theory*, v4.03, August 6, 2020.
    - 参照箇所は [Chapter I, Theorem 4.16](https://www.jmilne.org/math/CourseNotes/CFTc.pdf#page=58)（クロネッカー＝ウェーバー）および [Explicit global class field theory](https://www.jmilne.org/math/CourseNotes/CFTc.pdf#page=176)（クロネッカーの青春の夢とヒルベルト第12問題）。
20. <a id="bib-paulin"></a>**`[Paulin]`** **Alexander Paulin**, *Number Theory: From Number Fields to the Langlands Program*, UC Berkeley（https://math.berkeley.edu/~apaulin/NumberTheoryNotes.pdf#page=95 ）.
    - §10.7 Definition 10.7.1、Theorem 10.7.2、p. 95（導手の冪を含めない完備関数と関数等式）の参照先。
21. <a id="bib-rohr"></a>**`[Rohr]`** **David E. Rohrlich**, *Root numbers*, PCMI Lecture Notes.
    - [Lecture 1 §2, p. 8](https://math.bu.edu/people/rohrlich/pcmi.pdf#page=10)（量指標の原始指標と導手）および [Lecture 2 (2.14)・Proposition 2.1](https://math.bu.edu/people/rohrlich/pcmi.pdf#page=30)（イデール類指標・未分岐素点）の参照先。
22. <a id="bib-nrr23"></a>**`[NRR23]`** **Erik Nilsson, Julie Rowlett & Felix Rydell**, *"The isospectral problem for flat tori from three perspectives"*, *Bull. Amer. Math. Soc.* **60** (2023), no. 1, 39–83（[doi:10.1090/bull/1770](https://doi.org/10.1090/bull/1770)；arXiv公開版: https://arxiv.org/abs/2110.09457 ）.
    - 平坦トーラスの等スペクトル問題。pp. 57–58 にヴィットとミルナーの例（同書の $E_{16}$ をここでは $D_{16}^+$ と書く）。
23. <a id="bib-gv"></a>**`[GV]`** **Matthew Greenberg and John Voight**, *"Lattice methods for algebraic modular forms on classical groups"*（https://jvoight.github.io/articles/orthohecke-240123.pdf#page=5 ）.
    - 古典群上の代数的保型形式。Definition 2.2, Proposition 2.3, Lemma 2.4（固定レベルでの有限性と代表元上の固定ベクトル）の参照先。
24. <a id="bib-milnemf"></a>**`[MilneMF]`** **J. S. Milne**, *Modular Functions and Modular Forms*, v1.31 (2017)（https://www.jmilne.org/math/CourseNotes/MF.pdf#page=32 ）.
    - 保型形式の講義録。Theorem 2.12（基本領域）、§§3–4（保型形式、内積）の参照先（原典の重さ $2k$ と本書の重さ $k$ の記号に注意）。
25. <a id="bib-zagmf"></a>**`[ZagMF]`** **Don Zagier**, *Elliptic Modular Forms and Their Applications*.
    - 保型形式の概説。[Proposition 2（零点の個数公式、p. 9）](https://www.its.caltech.edu/~matilde/Zagier123ModularForms.pdf#page=9) および [Proposition 12 直後の階数8の例（$E_8$ と重さ4のアイゼンシュタイン級数）](https://www.its.caltech.edu/~matilde/Zagier123ModularForms.pdf#page=34) の参照先。
26. <a id="bib-rud19"></a>**`[Rud19]`** **Zeev Rudnick**, *Modular Forms 2019: Petersson's Formula*（https://www.math.tau.ac.il/~rudnick/courses/modular%20forms%202019/peterssonformula.pdf#page=5 ）.
    - 保型形式の講義録。Lemma 2.1 と Theorem 2.2（開展とフーリエ係数の抽出）の参照先（この文献は第1変数を線形とする）。
27. <a id="bib-pie05"></a>**`[Pie05]`** **Herbert Pieper**, *"Der Euler des 19. Jahrhunderts: C.G. Jacob Jacobi"*, *Elemente der Mathematik* **60** (2005), 89–107（[doi:10.4171/EM/14](https://doi.org/10.4171/EM/14)；[本文](https://ems.press/content/serial-article-files/45271?nt=1#page=16)）.
    - 数学史・テータ関数。pp. 104–105（オイラーの母関数の構想と、ヤコビがテータ関数で求めた四平方和の表現数）の参照先。
28. <a id="bib-lmfdb20"></a>**`[LMFDB20]`** **The LMFDB Collaboration**, LMFDB: [楕円曲線 20.a3](https://www.lmfdb.org/EllipticCurve/Q/20/a/3)（方程式 $y^2=x^3+x^2-x$）および [重さ2・レベル20の新形式 20.2.a.a](https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/20/2/a/a/).
    - 楕円曲線と保型形式の数値データベース。楕円曲線 20.a3 と重さ2・レベル20の新形式 20.2.a.a に関する少数の係数の比較の参照先。
29. <a id="bib-selberg-interview"></a>**`[Selberg対談]`** **Nils A. Baas and Christian F. Skau**, *"The Lord of the Numbers: Atle Selberg on his Life and Mathematics"*（[対談抜粋、pp.7–8](https://www.math.ntnu.no/Selberg-interview/PNT/PNT.pdf#page=7)）.
    - 判別式とL関数の符号をめぐるチョウラとの計算をセルバーグが回想。
30. <a id="bib-milneft22"></a>**`[MilneFT22]`** **J. S. Milne**, [*Fields and Galois Theory*](https://www.jmilne.org/math/CourseNotes/FT.pdf), v5.10, September 2022.
    - Thm 6.6 (p.90) の代数閉包と埋込、Thm 9.13 (p.116) の超越基底の存在、Prop 9.16, Remarks 9.17–9.18 (p.117) の超越次数と体同型・$\mathbb{C}$の自己同型を扱う講義録。
31. <a id="bib-tpil4"></a>**`[TPiL4]`** **Lean公式**, *Theorem Proving in Lean 4*（[第3章 Propositions and Proofs](https://lean-lang.org/theorem_proving_in_lean4/Propositions-and-Proofs/)、[第4章 Quantifiers and Equality](https://lean-lang.org/theorem_proving_in_lean4/Quantifiers-and-Equality/)）.
    - Lean 4における命題と証明、量化子および等号の扱いの基礎を確認できる。
32. <a id="bib-leanref"></a>**`[LeanRef]`** **The Lean Language Reference**: [Functions](https://lean-lang.org/doc/reference/latest/The-Type-System/Functions/)、[Propositions](https://lean-lang.org/doc/reference/latest/The-Type-System/Propositions/)、[Axioms](https://lean-lang.org/doc/reference/latest/Axioms/)、[Elaboration and Compilation](https://lean-lang.org/doc/reference/latest/Elaboration-and-Compilation/)、および [Lean v4.35.0 の使用公理の収集](https://github.com/leanprover/lean4/blob/v4.35.0/src/Lean/Util/CollectAxioms.lean#L30-L73)、[Lean v4.35.0 の比較器](https://github.com/leanprover/lean4/blob/v4.35.0/src/lake/Lake/Check/Compare.lean#L34-L87)（`compareAt` と依存宣言の照合）.
    - 関数・命題・公理・コンパイルの仕様と、Lean v4.35.0 における使用公理の収集および `compareAt` による依存宣言の照合の実装を確認できる。
    - Lean v4.35.0 の公理の宣言　[propext](https://github.com/leanprover/lean4/blob/v4.35.0/src/Init/Core.lean#L1612)、[Classical.choice](https://github.com/leanprover/lean4/blob/v4.35.0/src/Init/Prelude.lean#L865)、[Quot.sound](https://github.com/leanprover/lean4/blob/v4.35.0/src/Init/Prelude.lean#L543)、[sorryAx](https://github.com/leanprover/lean4/blob/v4.35.0/src/Init/Prelude.lean#L794)
    - Lean v4.35.0 で `Setoid` として与えた同値関係のときの逆向きの定理　[Quotient.exact](https://github.com/leanprover/lean4/blob/v4.35.0/src/Init/Core.lean#L2208-L2209)
33. <a id="bib-sut17"></a>**`[Sut17]`** **Andrew V. Sutherland**, *18.785 Number Theory I*, MIT, Fall 2017.
    - [Lecture 13](https://math.mit.edu/classes/18.785/2017fa/LectureNotes13.pdf) Theorem 13.5（完備化への分解）、[Lecture 19](https://math.mit.edu/classes/18.785/2017fa/LectureNotes19.pdf) Theorem 19.15（デデキントゼータの分解）、[Lecture 20](https://math.mit.edu/classes/18.785/2017fa/LectureNotes20.pdf) Theorem 20.1（クロネッカー＝ウェーバー）の参照先。
34. <a id="bib-hunmt"></a>**`[HunMT]`** **John K. Hunter**, *Measure Theory*, 2011（[講義録](https://www.math.ucdavis.edu/~hunter/measure_theory/measure_notes.pdf)）.
    - 定理4.6, 4.24, 4.27, 4.28（リーマン積分との一致）, 5.18, 5.21, 7.10 で単調収束と優収束、コンパクト台連続関数の$L^1$稠密性、積分の順序、リース＝フィッシャーの定理を読める。
35. <a id="bib-tao11"></a>**`[Tao11]`** **Terence Tao**, *An Introduction to Measure Theory*, Graduate Studies in Mathematics 126, AMS (2011)（[著者公開の予備版](https://terrytao.wordpress.com/wp-content/uploads/2012/12/gsm-126-tao5-measure-book.pdf)）.
    - §1.4 および定理1.6.11、1.7.18、1.7.21 で測度論と積分の基礎事項を読める（リンク先は出版版ではなく著者公開の予備版）。
36. <a id="bib-milneec13"></a>**`[MilneEC13]`** **J. S. Milne**, *Lectures on Étale Cohomology*, v2.21, March 22, 2013（[講義録](https://www.jmilne.org/math/CourseNotes/LEC.pdf)）.
    - §14 Proposition 14.2 および §27 Proposition 27.3, Lemma 27.5, Theorem 27.6 で曲線のコホモロジー、有限体上の点数とゼータ関数を読める。
37. <a id="bib-stacksfrob"></a>**`[StacksFrob]`** **The Stacks Project Authors**, *The Stacks Project*, [Frobenii](https://stacks.math.columbia.edu/tag/03SL) §64.3, Tag 03SL, Definitions 64.3.4, 64.3.8, Theorem 64.3.9.
    - 算術フロベニウスの作用と幾何フロベニウスによる引き戻しの関係を読める。
38. <a id="bib-stackssch"></a>**`[StacksSch]`** **The Stacks Project Authors**, *The Stacks Project*, [Affine schemes](https://stacks.math.columbia.edu/tag/01HR) §26.5, [Lemma 26.6.4](https://stacks.math.columbia.edu/tag/01I1), [Glueing schemes](https://stacks.math.columbia.edu/tag/01JA) §26.14 Lemmas 26.14.1–26.14.2.
    - 主開集合と構造層、アフィンスキームへの射、および貼り合わせの定式化を読める。

---

<a id="sec-bib-c"></a>
## C. 2026年のリーマン予想とその拡張をめぐる証明資料と検証状況

> [!IMPORTANT] 検証区分に関する注記
> 以下の資料群については、①**形式証明の公開**、②**Lean 4 カーネルによる機械検証**、③**独立した証明チェッカーによる検証**、④**人間が読める形への書き直しと数学的検証**、⑤**学術誌での論文査読**、⑥**クレイ数学研究所（CMI）によるミレニアム懸賞問題の正式認定**の6項目を厳密に区別して扱う（この区別は進行の順番を意味しない）。また、証明対象は資料ごとに分けて扱い、2026年11月のアルポゲらの原版・短縮版が扱うリーマンゼータ関数$\zeta(s)$のリーマン予想（RH）およびディリクレ$L$関数$L(s,\chi)$の一般化リーマン予想（GRH）と、終章で別に検討する2026年12月の全数体のデデキントゼータ関数などに関する公表命題および検査記録とを区別する。いずれの資料からも、すべての保型$L$関数に対する一般化まで一括して主張するものではない。

### C-1. 一次発表・アルポゲ本人の資料

1. <a id="bib-alp26"></a>**`[Alp26]`** **レヴェント・アルポゲ**（Levent Alpöge, Anthropic）, 発表日: **2026年11月20日**
   - 出典（一次資料）: 概説ノート `remark.pdf`（`alpo.ge` にて公開: https://alpo.ge/remark.pdf ）および形式証明アーカイブ `lean.tar.gz.part01` 〜 `part14`（`alpo.ge` にて公開）。
   - 概要（対象と規模の報告）: 内部版 Claude との共同作業により作成された、リーマン予想（RH）およびディリクレ$L$関数に対する一般化リーマン予想（GRH）の **Lean 4 形式証明**。規模は約1,700万行（ミラー集計・独立検算報告で約1,740万行、175,000以上のファイル/モジュール）と報告されている（検算ログの詳細は `[Sut26]` を参照）。
   - 概要（`remark.pdf` で示された高水準の戦略）: 有限体上の関数体で用いられるステパノフ法（高い重複度を持つ補助構成）の整数版代替として、ユニタリ群間の **テータリフトを連鎖（chained theta lifts）** させるフーリエ解析的手法を用い、長さ$X$のフォン・マンゴルト和に対して鎖の長さおよそ$\sqrt{X}$で必要な評価を達成する構想。

### C-2. 形式証明のミラー・短縮版・読書支援リポジトリ

1. <a id="bib-riemirror"></a>**`[RieMirror]`** **コミュニティミラー**: [`Tomodovodoo/Riemann`](https://github.com/Tomodovodoo/Riemann)（GitHub）
   - 元アーカイブの Lean 4 ソースツリー（約1,740万行・175,000超モジュール）のミラー。
2. <a id="bib-leancomm26"></a>**`[LeanComm26]`** **Lean コミュニティ検証・整理リポジトリ**: https://github.com/leanprover-community/riemann-hypothesis
   - Lean コミュニティにより公開された検証・整理用リポジトリ。
3. <a id="bib-rierev"></a>**`[RieRev]`** **ダッシュボード・宣言マップ**: [`nasqret/riemann-rev`](https://github.com/nasqret/riemann-rev)（GitHub）
   - 形式証明の構成要素・検証状況・宣言対応の整理用リポジトリ。
4. <a id="bib-ser26"></a>**`[Ser26]`** **短縮・再構成版 Lean 証明**: **Luke Sernau**（Anthropic）, **`lsernau/grh-lean`**（GitHub, 2026年11月25日公開；読みやすい版への直接リンク: https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh ）
   - Claude との協力により元の巨大証明を整理・圧縮したバージョン（空白・コメントを除いた数で readable edition 約30万行、compact edition 約7.6万行規模と報告されている）。
   - 上記リンク先は2026年11月25日公開の読みやすい版（Lean v4.35.0、Mathlib `56a00585`；`GUIDE.md`、`src/Statements.lean`、`src/Main.lean`）。
   - 重みと余り項の定義: https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Zeros/PrimeError.lean#L43-L66
   - 二次ひねりの同時非消滅: https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/Analytic/QuadraticTwist.lean#L789-L800
   - 零点と積分　[二次ひねりの零点密度評価](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/Analytic/QuadraticTwist.lean#L728-L735)、[重みのディリクレ級数](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Zeros/PrimeError.lean#L260-L266)、[残差の積分表示](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Zeros/PrimeError.lean#L291-L295)
   - 片側上界からの帰着: https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Zeros/Criterion.lean#L31-L42
   - 数体と類和　[数体と分解条件](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Data/FieldsAndPlaces.lean#L98-L195)、[安定化群](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/Adelic/Hecke/Basic.lean#L79-L80)、[類和の重み](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/Adelic/Hecke/Basic.lean#L129-L133)、[内積](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/Adelic/AutomorphicForms/SmoothAlgebraicForms.lean#L235-L257)、[レベルと体積](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/Adelic/Hecke/ClassSums.lean#L361-L367)
   - 原点微分と補助データ　[正規形](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Divisibility/NormalForm.lean#L36-L54)、[CM周期による変数の尺度](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Vacuum/Scale.lean#L24-L27)、[尺度の絶対値](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Vacuum/Scale.lean#L135-L140)、[原点微分の整性と評価](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Vacuum/Divisibility.lean#L48-L261)、[付値の主項](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Divisibility/Count.lean#L398-L432)、[球面構成](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Data/Existence.lean#L57-L237)、[データの存在](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Data/Existence.lean#L897-L913)、[尺度の順序](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Data/Sizes.lean#L46-L55)
   - 周期と整性　[周期と尺度の定義](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Vacuum/TightFrames.lean#L81-L126)、[直線への制限](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Vacuum/TightFrames.lean#L471-L483)、[複素数のp進素点](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/General/Algebra/AdicCompletion.lean#L75-L100)、[真空と標準データ](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Vacuum/IntegralVacuum.lean#L309-L339)、[小行列式の積](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Divisibility/Count.lean#L115-L122)
   - 無限素点と補助素数　[無限素点と剰余類](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Data/FieldsAndPlaces.lean#L278-L293)、[疎性・窓と許容データ](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Data/AdmissibleData.lean#L54-L165)、[パラメータの選択](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Data/Existence.lean#L552-L588)、[素数を得る対数区間](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/Analytic/Primes.lean#L386-L391)、[二つの分解素数](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Data/Existence.lean#L306-L328)
   - 鎖の各段と分岐条件　[二本の鎖の階数](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/UpperBound/Objects/LabelsAndIndexTypes.lean#L246-L279)、[下段の符号](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/UpperBound/Objects/Parameters.lean#L85-L146)、[指標によるひねり](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Data/LevelAndTwists.lean#L255-L284)、[始点と終点の制限](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/UpperBound/Objects/Columns.lean#L756-L786)、[中心作用の平均が消える部分](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/UpperBound/Size/ShortColumns.lean#L735-L759)
   - リフトと周期積分　[ベッセル周期を表す写像](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/UpperBound/Objects/PoincareMap.lean#L152-L204)、[ポアンカレ級数との対応](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Spanning/Unfolding/SeriesPeriod.lean#L730-L751)、[下段のリフト](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/UpperBound/Objects/RowChain.lean#L118-L180)、[上段のデータと合成](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/UpperBound/Objects/Columns.lean#L921-L994)、[定数の正規化](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/ShortAndEnough.lean#L168-L221)
   - リフトと独立性　[シーソー恒等式](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/UpperBound/Seesaw/SeesawIdentity.lean#L612-L628)、[二次モーメント](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Spanning/SecondMoment/FewTranslates.lean#L320-L326)、[部分空間への適用](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Spanning/SecondMoment/SpanningTheorem.lean#L339-L364)、[像の次元](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/ShortAndEnough.lean#L405-L452)
   - 長さと指数　[付値の和](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/UpperBound/Size/ArchimedeanSize.lean#L146-L184)、[局所の整除性](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/UpperBound/Divisibility/LocalDivisibility.lean#L482-L509)、[長さと指数の結合](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/ShortAndEnough.lean#L242-L375)、[指数の定義](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Lattices/TwistedLattice.lean#L156-L164)、[グラム行列式](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Lattices/TwistedLattice.lean#L265-L276)
   - 内積と算術的下界　[局所条件](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/SiegelWeil/RallisInner/Doubling.lean#L136-L155)、[内積公式](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/SiegelWeil/RallisInner/SharpData.lean#L252-L270)、[高さの定義](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Lattices/Heights.lean#L41-L48)、[積公式への帰着](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Lattices/TwistedLattice.lean#L467-L488)、[行列式比と下界](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Determinant/Twist/LongForms.lean#L154-L247)
   - ヘッケ値と行列式　[実軸上の積と右極限](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/ClassField/HeckeL/EulerProduct.lean#L66-L76)、[ノルム1の群からの指標](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/ClassField/Avatar/HeckeBaseChange.lean#L69-L72)、[重みと非消滅](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/ClassField/Avatar/HeckeBaseChange.lean#L117-L123)、[ヘッケ値の比](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Determinant/Chain/Moduli.lean#L54-L96)、[指標の商と捻り](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Determinant/Chain/Moduli.lean#L297-L307)、[行列式の正値性](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Determinant/Chain/NormOfChain.lean#L411-L427)
   - 主要不等式と結論　[主要不等式](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/MainInequality.lean#L87-L156)、[素数和への分解](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/PrimeSums.lean#L177-L188)、[大きい尺度での素数定理](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Zeros/PrimeNumberTheorem.lean#L212-L218)、[片側評価と帰着](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/OneSidedBound.lean#L200-L267)、[命題の定義](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Statements.lean#L1-L16)、[五つの結論](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Main.lean#L4-L22)
   - 良い型と次元　[剰余体の位数](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Derivatives/Field/ChosenPlaces.lean#L116-L129)、[平行移動と規格化](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Spanning/SecondMoment/SpanningTheorem.lean#L116-L155)、[少数の像の和](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Spanning/SecondMoment/FewTranslates.lean#L476-L488)
   - グラム行列と整化　[標的の格子](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/IntegralTargetForms.lean#L64-L113)、[固定レベルの類和による内積](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/Adelic/AutomorphicForms/PAdicGauge.lean#L602-L607)、[共役した行列式の上界](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Lattices/TwistedLattice.lean#L294-L310)、[主項と残差](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/PrimeSums.lean#L59-L82)
   - 二重化積分　[ジーゲル＝ヴェイユ公式](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/SiegelWeil/Formula/WeilRange.lean#L745-L763)、[テータ核の積分](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/SiegelWeil/RallisInner/Doubling.lean#L393-L403)、[リフトの内積](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/SiegelWeil/RallisInner/Doubling.lean#L520-L534)、[有限成分の整性](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/Adelic/Unitary/Defs.lean#L345-L350)、[階数1のオイラー積](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/SiegelWeil/RallisInner/SharpData.lean#L938-L950)
   - 行列式比の因子　[補助リフトのノルム](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/OneLift/HeckeValues/TwistedRatio.lean#L192-L210)、[三つの指標](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/OneLift/ComparisonOperator/ThreeExchanges.lean#L134-L178)、[比較作用素の条件](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/OneLift/LiftVolumeHeight.lean#L168-L186)、[像への圧縮](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/OneLift/LiftVolumeHeight.lean#L618-L629)、[ヘッケ値の積](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/OneLift/HeckeValues/TwistedValueHeights.lean#L999-L1009)
   - 各素数での捻りと高さ　[高さの下限](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Lattices/Heights.lean#L191-L228)、[全同型での上界と代数性](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/General/NumberTheory/PadicLimitsValuation.lean#L46-L64)、[分岐対の定義](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Determinant/Twist/FitTwists.lean#L112-L116)、[射影の分母と捻り](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Determinant/Twist/FitTwists.lean#L153-L231)、[捻りの族の存在](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Congruences/FitTwistsExist.lean#L512-L521)、[行列式比の高さ](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/OneLift/LiftVolumeHeight.lean#L729-L738)、[補充する列](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Determinant/Twist/LongForms.lean#L59-L66)、[整化と補正項](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/Lattices/TwistedLattice.lean#L412-L460)
   - 短縮版の環境と証明　[読書案内](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/GUIDE.md)、[Leanの版](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/lean-toolchain)、[依存関係の固定](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/lake-manifest.json)、[関数等式による帰着](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Main.lean)
   - 命題の照合と監査　[比較用の命題](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/Challenge.lean)、[照合設定](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/comparator.json)、[五定理の公理一覧を出すスクリプト](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/scripts/PrintAxioms.lean)
5. <a id="bib-mathlib435"></a>**`[Mathlib435]`** **Lean 4用数学ライブラリ Mathlib**, 短縮版（readable edition、Lean v4.35.0）の依存先コミット `56a005855ea17e0b0958f73ec801ae140b0a1679`
   - 短縮版が依存する Mathlib の当該コミットにおける、素数・零の除法・級数収束・ゼータ関数・指標およびディリクレ$L$関数の定義を確認できる。
   - 素数と零　[素数の無限性](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Nat/Prime/Infinite.lean#L30-L45)、[零の逆元](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Algebra/GroupWithZero/Defs.lean#L218)、[零による除法](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Algebra/GroupWithZero/Basic.lean#L401)、[素数の性質と最小素因数](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Data/Nat/Prime/Defs.lean#L191-L285)
   - 級数とゼータ関数　[L級数](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/LSeries/Basic.lean#L74)、[リーマンゼータ関数とリーマン予想](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/LSeries/RiemannZeta.lean#L121-L242)、[原点での値](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean#L585-L587)
   - 級数の収束　[不収束の場合の値](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Topology/Algebra/InfiniteSum/Defs.lean#L133-L146)、[有限次元での絶対収束](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/Normed/Module/FiniteDimension.lean#L605-L608)
   - フルヴィッツゼータとガンマ因子　[フルヴィッツゼータ](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/LSeries/HurwitzZeta.lean#L51-L76)、[実素点のガンマ因子](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean#L46-L76)
   - 指標とL関数　[乗法指標](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/MulChar/Basic.lean#L73)、[ディリクレ指標と導手](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/DirichletCharacter/Basic.lean#L39-L291)、[剰余類上の関数のL関数](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/LSeries/ZMod.lean#L85)、[ディリクレL関数の解析接続](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/LSeries/DirichletContinuation.lean#L60-L99)
6. <a id="bib-oai26"></a>**`[OAI26]`** **OpenAI**, **`openai/math`**, family 384, *"The extended Riemann hypothesis for Dedekind zeta functions"*（2026年12月12日公開版、コミット `0a7d702ba75db81ba09de7600adeefcd637588c1`）
   - 11月のアルポゲらの原版（`[Alp26]`）とは別の資料であり、family 384 の比較用命題（デデキントゼータおよびヘッケ・アルティンの Lean 定式化）と、対象範囲・公開履歴・全体概要の解説を区別して読める。
   - [対象範囲](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/384.md)、[デデキントゼータの命題](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean#L98-L111)、[ヘッケとアルティンの命題](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/ComparatorChallenges/HeckeArtin.lean)、[公開履歴](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/history.md)、[全体概要](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/overview.tex)

### C-3. 独立した計算機検証・公式声明

1. <a id="bib-leanfro26"></a>**`[LeanFRO26]`** **Lean FRO & Mathlib Initiative 共同声明**（2026年11月21日, Lean Community Blog: https://leanprover-community.github.io/blog/posts/riemann-hypothesis/）
   - 原版（`[Alp26]`）について、コンパイル、`Mathlib` に登録された `RiemannHypothesis`（リーマン予想RH）との命題照合、および複数の検査器による証明検査を確認したことを報告（標準3公理のみへの依存に関する具体的な検算根拠は次項 `[Sut26]` を参照）。
2. <a id="bib-sut26"></a>**`[Sut26]`** **Andrew Sutherland（MIT）らによる独立検証ログ**
   - MIT の独立検算ログ: 原版 https://math.mit.edu/~drew/grh/ （Lean v4.33.1、175,187ファイル、総17,374,215行）、短縮版 https://math.mit.edu/~drew/shortgrh/ （readable は `src` 配下803ファイル、総477,124行うち空白・コメント除外299,902行、compact は794ファイル、総112,827行うち空白・コメント除外76,149行）。いずれも同ログの報告による。
   - 分離環境でのビルド、公理監査（`propext`, `Classical.choice`, `Quot.sound` のみに依存し追加公理がないことの確認）、および独立カーネル/証明チェッカー（`con-leche`, `con-ron`, `nanoda`, `lean4lean`）や命題照合ツール（`comparator`, `con-leche --compare`）による検証が報告されている。
   - 短縮版検算ログ「An arithmetic consequence: Schoenfeld's bound」の原典は Lowell Schoenfeld, “Sharper bounds for the Chebyshev functions θ(x) and ψ(x). II”, *Math. Comp.* **30** (1976), 337–360, [Theorem 10, (6.2)](https://doi.org/10.1090/S0025-5718-1976-0457374-X) であり、RHから明示評価を導くのが原典、同値性と圧縮版への接続は検算報告による。
3. <a id="bib-cmi26"></a>**`[CMI26]`** **Clay Mathematics Institute（クレイ数学研究所）公式声明（2026年12月4日）およびミレニアム懸賞問題公式規定**（声明: https://www.claymath.org/news/millennium-prize-problems-update/ 、公式規定: https://www.claymath.org/millennium-problems/rules/ ）
   - **2026年12月4日の公式声明**では、2026年11月の発表を歴史的に重要な節目と認めつつ、計算機による形式検証の完了と人間の数学者による深い数学的理解・検証とは区別されることを表明している。
   - [ミレニアム懸賞問題の公式規定](https://www.claymath.org/wp-content/uploads/2022/03/millennium_prize_rules_0.pdf)（2018年9月26日）§§4,6 では、審査に先立つ公式案内の3条件（§4(a)–(c)）として所定の出版媒体（Qualifying Outlet）での出版、その出版から最低2年の経過、世界の数学界での広い受容を定めており、§6(a) には媒体の要件に関する緩和規定がある。さらに授賞基準 §4(d) では、これら事前の3点とは別に、公式問題文の問いに満足に答えていると CMI が判断することも求めている。
4. <a id="bib-suterh26"></a>**`[SutERH26]`** **Andrew Sutherland (MIT)**, [The extended Riemann hypothesis](https://math.mit.edu/~drew/erh/index.html), 2026年12月12日公開、12月14日01:05 UTC更新.
   - `openai/math` family 384（`[OAI26]`）の5命題に対する検査記録を読める（11月の原版検査ログ`[Sut26]`とは別の資料であり、別の検証として [OpenAI ERH Lean Check](https://mrubinst.github.io/openai-erh-lean-check/) も併記する）。
5. <a id="bib-sutzeros26"></a>**`[SutZeros26]`** **Andrew Sutherland (MIT)**, [project-zeros](https://math.mit.edu/~drew/alpoge-anon-claude/project-zeros/index.html), 2026年12月13日.
   - Alpöge・匿名共同研究者・Claudeによる4命題の検査記録を読める（11月の原版`[Alp26]`や`[OAI26]`とは別の資料群で、[一覧](https://math.mit.edu/~drew/alpoge-anon-claude/)および[デデキントゼータ](https://math.mit.edu/~drew/alpoge-anon-claude/project-zeros/logs/ExtendedRiemannHypothesis.lean)・[アルティンの正則性](https://math.mit.edu/~drew/alpoge-anon-claude/project-zeros/logs/ArtinHolomorphy.lean)の定式化を確認できる）。

### C-4. 人間が読める形への書き直しと数学的検証・学術分析（進行中）

1. <a id="bib-rub26"></a>**`[Rub26]`** **Michael Rubinstein（University of Waterloo）**（解説資料ポータル: https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/ ）
   - 独立した Lean 検証に加え、人間が読める形への書き直し・解説ノート・作業ドラフト（*"The Alpöge–Claude proof of the hypothesis explained for the Riemann zeta function"* 等）を公開・更新中。
   - 原版ゼータ専用解説 v2（2026年12月9日改訂: https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/zeta-paper_v2.pdf ）は (M) を H0〜H12 へ帰着し、短縮版解説 v1.5.15（2026年12月11日改訂: https://math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/rh-outline.pdf ）は3定理の証明を Lean に依拠する。
2. <a id="bib-ask26"></a>**`[Ask26]`** **Leonidas Askianakis（Stanford University）**, *"Recombining earlier mathematics in an AI-assisted proof: The Alpöge–Claude Lean proof of the Riemann hypothesis"*, **arXiv:2612.00887**（2026年12月1日公開）
   - 形式証明の主要ステップを逆向きに辿って58個の鍵ステップを監査した論文。Behrend の1946年の球面構成の算術的変奏による岩澤塔（Iwasawa tower）の選択など、既存手法の再結合構造を分析。一方で人間の数学的理解・総合的な査読整理は継続課題であることも指摘。
3. <a id="bib-auditrepo"></a>**`[AuditRepo]`** **監査リポジトリ**: [`ArtificialZeng/Riemann-hypothesis-Auditing`](https://github.com/ArtificialZeng/Riemann-hypothesis-Auditing)（GitHub）など、形式コードの論理分岐を精査するコミュニティ活動。

---

## 本書における細部精査の立場について

本一覧に記録した2026年の証明関連資料を参照するにあたっては、アルポゲらの原版（`[Alp26]`）と Sernau による短縮・再構成版（`[Ser26]`）を区別し、本文内で証明を与える箇所と、各形式化および外部定理・解説資料から引用する箇所を明示する。また、公開されている検証ログの参照と、自分での Lean 再実行や人間による全証明の査読とを混同せず、検証区分に沿って扱う。
