const $=`# 第<!--chnum:verification-stages-->86<!--/chnum-->章 信頼計算基盤・独立検査器と公開検証の6段階——公理監査から人間の理解へ

前章（<!--ch:final-theorems-statement-comparison-->[第85章](./ch85-final-theorems-and-statement-comparison.md)<!--/ch-->）で私たちは、**ルーク・サーナウ**（Luke Sernau）の短縮・再構成版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（読みやすい版\`grh\`、2026年11月25日公開）の\`Statements.lean\`と\`Main.lean\`を照合し、$5$つの\`by sorry\`を置いた課題ファイル\`grh/Challenge.lean\`を解答本体\`grh/src/Main.lean\`から切り離す構成において、型判断の健全性・定義一致の不変性と許可公理が真であることを仮定する抽象モデルのもとで、証明検査・公理制限・命題照合の$3$条件が揃えば目標命題が真であることを証明した（<!--ref:final-theorems-statement-comparison#prop-85-1|第{n}章 命題 {n}.1-->[第85章 命題 85.1](./ch85-final-theorems-and-statement-comparison.md#prop-85-1)<!--/ref-->）。

しかし、ここにはまだ大きな疑問が残る。同じ配布ツリーのすぐ上に置かれた\`Challenge.lean\`に\`sorry\`が書かれていて本当によいのか。解答\`Main.lean\`が直接\`Challenge\`を読み込んでいなくても、補助定義や補題の深い連鎖の途中に\`sorry\`や追加公理が紛れ込んでいないとどう確かめられるのか。さらに型検査を行うカーネル自身のバグへの懸念や、「機械の検査を通過した」という公開記録が人間の数学的理解・学術誌の査読・懸賞審査とどう違うのかを見分けるには、抽象モデルの3条件の中身を実際の仕組みまで開いて見なければならない。

本章では、まずLean 4のカーネルと**信頼計算基盤**（TCB：trusted computing base）の$4$層、宣言の依存公理グラフにおける到達可能性、および許可された標準$3$公理（とくに\`Quot.sound\`の片方向性）を確かめる（<!--ref:verification-stages#sec-86-1|§{n}.1-->[§86.1](#sec-86-1)<!--/ref-->〜<!--ref:verification-stages#sec-86-2|§{n}.2-->[§86.2](#sec-86-2)<!--/ref-->）。続いて三値の独立検査器と2026年11月の公開検算記録の読み方を整理し、機械検証と人間による理解・査読・賞の審査を分ける**公開検証の6段階**を峻別したうえで、最後にシェーンフェルトの条件付き評価における$\\psi(100)$の1点検算を通じて、第XVII部（<!--ch:unconditional-consequences-->[第87章](./ch87-consequences-for-primes.md)<!--/ch-->以降）が扱う素数分布全体の精度へ橋を架ける（<!--ref:verification-stages#sec-86-3|§{n}.3-->[§86.3](#sec-86-3)<!--/ref-->〜<!--ref:verification-stages#sec-86-4|§{n}.4-->[§86.4](#sec-86-4)<!--/ref-->）。

---

<a id="sec-86-1"></a>
## §86.1 信頼計算基盤と依存公理のグラフ

::: prereq
### カリー＝ハワード対応、タクティクとカーネル | <!--ref:lean-verification#sec-84-1|第{n}章 §{n}.1-->[第84章 §84.1](./ch84-lean-formal-verification.md#sec-84-1)<!--/ref-->
命題を型、証明を項とみなす対応と、タクティクが生成した証明項をカーネルが検査する仕組み。

### 証明検査と命題照合の分離 | <!--ref:final-theorems-statement-comparison#def-85-1|第{n}章 §{n}.4 定義 {n}.1-->[第85章 §85.4 定義 85.1](./ch85-final-theorems-and-statement-comparison.md#def-85-1)<!--/ref-->・<!--ref:final-theorems-statement-comparison#prop-85-1|命題 {n}.1-->[命題 85.1](./ch85-final-theorems-and-statement-comparison.md#prop-85-1)<!--/ref-->
型判断$\\Gamma \\vdash T : P$、公理制限条件、命題照合条件の$3$条件による検証の定式化。
:::

### ソースからカーネルへの流れと信頼の四層

Lean公式リファレンスマニュアルの *Elaboration and Compilation* §§2.1–2.3（[\`[LeanRef]\`](../references/bibliography.md#bib-leanref)）が示す通り、私たちが書く\`.lean\`ソースファイルが直接そのまま型検査されるわけではない。各宣言の処理はおおむね次の$3$つの段階を順に通る略図として理解できる。

1. **構文解析**（parsing）
   テキストファイルを構文木へ読み込む。
2. **精緻化**（elaboration）
   省略された暗黙引数や型クラスを推論し、\`simp\`や\`ring\`といった戦術（tactic）を実行して、具体的な証明項$T$と型$P$を組み上げる。
3. **カーネル型検査**（kernel type checking）
   既存の環境$\\Gamma$と少数の基本推論規則だけを用いて、完成した組$(T, P)$が$\\Gamma \\vdash T : P$を満たすかを検査する。

この分離の利点は、第$2$段階の精緻化器が複雑な探索アルゴリズムを含んでいても、推論過程のバグがカーネルの基本規則に違反する項を作れば第$3$段階の**カーネル**がそれを検出して拒否する点にある。ただし、もし精緻化器のバグが「意図していた命題$P_0$とは別の命題$P$に対する正しい証明項」を作ってしまった場合には、その誤った型$P$に対して$\\Gamma \\vdash T : P$自体は成り立つためカーネルを通過し得る（だからこそ<!--ref:final-theorems-statement-comparison#prop-85-1|第{n}章 命題 {n}.1-->[第85章 命題 85.1](./ch85-final-theorems-and-statement-comparison.md#prop-85-1)<!--/ref-->の命題照合が要る）。

さらに、ここでよくある誤解を避けなければならない。「Leanの**信頼計算基盤**（TCB）は数千行のカーネルコードだけだ」と単純化して断定してはならないのである。<!--ref:final-theorems-statement-comparison#prop-85-1|第{n}章 命題 {n}.1-->[第85章 命題 85.1](./ch85-final-theorems-and-statement-comparison.md#prop-85-1)<!--/ref-->の$3$条件に加え、計算機検査から数学的結論への信頼に関わる要素を本書で整理すると、次の$4$つの層に分けられる。

- **仕様と表示の層**
  目標命題$P_0$が意図通りの数学的意味を持っているか（<!--ch:lean-verification..final-theorems-statement-comparison-->[第84章](./ch84-lean-formal-verification.md)〜[第85章](./ch85-final-theorems-and-statement-comparison.md)<!--/ch-->の定義・命題監査）、また出力を読む人間向けの表示器が誤解なく型を表示しているか。
- **論理仕様の層**
  依存型理論の推論規則と採用した公理系自体が無矛盾であるか。
- **実装の層**
  カーネルや比較ツール、公理監査コマンドのソースコードにバグがないか。
- **実行系の層**
  カーネルをコンパイルするコンパイラ、OS、メモリ、CPUなどの計算機環境が仕様通りに動作するか。

したがって「信頼を最小化する」とは、これらの層を消滅させることではなく、複雑な探索（精緻化）を信頼範囲から切り離し、さらに<!--ref:verification-stages#sec-86-3|§{n}.3-->[§86.3](#sec-86-3)<!--/ref-->で扱う独立検査器や書出し再現によって「実装の層」と「実行系の層」のリスクを独立に点検できるようにすることを意味する。

### 依存公理収集の実装と有限DAGの模型

次に、環境$\\Gamma$の中で特定の定理がどの公理に依存しているかを調べる\`#print axioms\`の仕組みを見よう。固定版Lean \`v4.35.0\`の実装ソース\`src/Lean/Util/CollectAxioms.lean\`（L30–73、[\`[LeanRef]\`](../references/bibliography.md#bib-leanref)）では、関数\`collect\`が宣言種別ごとに依存先をたどる。定義や定理では**型**と**値（定義本体や証明項）**に現れる定数をたどり、公理（\`axiomInfo\`）では公理名自体を記録するとともにその型をたどる一方、構成子では型のみをたどり商の基本宣言（\`quotInfo\`）では何もしない。さらに帰納型とその構成子・再帰子のように相互参照を含む宣言での循環を防ぐため、状態\`seen\`に対象定数への空配列をいったん挿入して訪問済み印とし（L46–53）、インポート済みモジュールの事前計算結果も利用している。

実際のLean環境全体がこの通りの単純な非循環グラフ（DAG）になると主張するのではなく、ここでは公理追跡の本質を取り出した**有限DAGの模型**の上で、依存公理集合の定義と経路特徴づけを厳密に証明しよう。まず一般定理の前に、$6$つの宣言からなる小さな具体例を手計算する。

頂点として$2$つの公理$a_1 := \\mathrm{propext}$、$a_2 := \\mathrm{sorryAx}$と、$4$つの定義済み宣言$u$（補助定義）、$d_1$（補題）、$d_2$（解答側の定理）、$d_3$（課題側の定理）をとる。型と値を含め、$d_1$は$a_1$のみ、$d_2$は$d_1$のみ、$d_3$は$a_2$のみを参照し、$a_1, a_2, u$を含め明記したもの以外の依存はないものとする。

このとき環境全体には$a_2$（\`sorryAx\`）が含まれているが、$d_2$から有向辺をたどって到達できる公理は$a_1$のみであり、$a_2$には到達しない。反対にもし補助定義$u$が$a_2$を参照しており、しかも補題$d_1$の**型表現**が$u$を経由していたならば、$d_1$や$d_2$の証明項本体に$a_2$が直接見えなくても、型と値の両方の辺を含めたグラフ上では$d_2 \\to d_1 \\to u \\to a_2$という経路が現れる。この「環境全体と特定結論の区別」および「型表現を含む全依存辺の追跡」が公理監査の要である。

<a id="def-86-1"></a>
> **定義 86.1（有限非循環の宣言グラフと再帰的依存公理集合）**
> 有限の頂点集合$V$が公理の集合$V_{\\mathrm{ax}}$と定義・定理の集合$V_{\\mathrm{def}}$に互いに素に分割されているとする（$V = V_{\\mathrm{ax}} \\sqcup V_{\\mathrm{def}}$）。有向グラフ$(V, E)$は各辺$(v, u) \\in E$が「宣言$v$の型表現または定義・証明項の中に定数$u$が直接現れること」を表し、閉路を持たない**有限非循環有向グラフ**（DAG）であるとする。
>
> 各頂点$v \\in V$の直接依存集合を$\\operatorname{Dep}(v) := \\{u \\in V : (v, u) \\in E\\}$とおく。辺が依存元から依存先へ向くため、全頂点の並び$v_1, v_2, \\dots, v_N$（$N = \\#V$）が$(v_i, v_j) \\in E \\implies j < i$を満たすとき、これを**逆位相順序**（reverse topological ordering）と呼ぶ。後述の通り任意の有限DAGに逆位相順序が存在するので、その順序に沿った再帰によって各$v \\in V$の**依存公理集合**$\\operatorname{Ax}(v) \\subseteq V_{\\mathrm{ax}}$を
>
> $$
> \\operatorname{Ax}(v) :=
> \\begin{cases}
> \\{v\\} \\cup \\displaystyle\\bigcup_{u \\in \\operatorname{Dep}(v)} \\operatorname{Ax}(u) & (v \\in V_{\\mathrm{ax}}), \\\\[2ex]
> \\displaystyle\\bigcup_{u \\in \\operatorname{Dep}(v)} \\operatorname{Ax}(u) & (v \\in V_{\\mathrm{def}})
> \\end{cases} \\tag{86.1}
> $$
>
> と定義する（$\\operatorname{Dep}(v) = \\emptyset$のとき和集合は空集合$\\emptyset$とする）。

まず、任意の有限DAG $(V, E)$に逆位相順序が実際に存在することを頂点数$N = \\#V \\ge 0$に関する数学的帰納法で確かめておこう。$N = 0$（$V = \\emptyset$）のときは空列により自明である。$N \\ge 1$のとき、まず出辺を持たない頂点（$\\operatorname{Dep}(w) = \\emptyset$）が少なくとも$1$つ存在することを示す。もしすべての$w \\in V$で$\\operatorname{Dep}(w) \\ne \\emptyset$であったとすると、任意の頂点$u_0 \\in V$から始めて出辺を$N$回たどる列$u_0 \\to u_1 \\to \\cdots \\to u_N$が作れる。しかし$\\#V = N$であるから鳩の巣原理により$0 \\le r < s \\le N$で$u_r = u_s$となる組が存在し、長さ$s - r \\ge 1$の有向閉路が生じて非循環性に矛盾する。

したがって$\\operatorname{Dep}(v_1) = \\emptyset$を満たす頂点$v_1 \\in V$をとることができ、残りの頂点集合$V' := V \\setminus \\{v_1\\}$上の誘導部分DAG（頂点数$N - 1$）に帰納法の仮定を適用して逆位相順序$v_2, \\dots, v_N$を得れば、$\\operatorname{Dep}(v_1) = \\emptyset$ゆえ$v_1, v_2, \\dots, v_N$は$(V, E)$全体の逆位相順序となる。

なお実際の型理論では、公理自身の型が既に宣言された型構成子（たとえば\`Prop\`の要素や基礎型）に依存することがあるため、$V_{\\mathrm{ax}}$の元であっても$\\operatorname{Dep}(v) \\ne \\emptyset$となり得る。そこで定理では、公理がすべて葉（$\\operatorname{Dep}(a) = \\emptyset$）である特別な場合と、一般のDAGの場合の両方を統一的に証明しよう。

<a id="thm-86-1"></a>
> **定理 86.1（依存公理集合の経路特徴づけと下閉性）**
> <!--ref:verification-stages#def-86-1|定義 {n}.1-->[定義 86.1](#def-86-1)<!--/ref-->の有限非循環宣言グラフ$(V, E)$において、次が成り立つ。
>
> 1. 各頂点$v \\in V$に対して、$v$から長さ$0$以上の有向経路で到達可能な公理の集合を
>
>    $$
>    \\operatorname{Reach}_{\\mathrm{ax}}(v) := \\bigl\\{a \\in V_{\\mathrm{ax}} : v \\text{ から } a \\text{ への長さ } 0 \\text{ 以上の有向経路が存在する}\\bigr\\} \\tag{86.2}
>    $$
>
>    と定めると、すべての$v \\in V$について$\\operatorname{Ax}(v) = \\operatorname{Reach}_{\\mathrm{ax}}(v)$が成り立つ（とくに$\\operatorname{Ax}(v)$は逆位相順序の選び方に依らない）。また、すべての公理$a \\in V_{\\mathrm{ax}}$が葉（$\\operatorname{Dep}(a) = \\emptyset$）であれば、$\\operatorname{Ax}(v)$は$v$から葉へ至るすべての有向経路の終点に現れる公理の集合に一致する。
> 2. 部分集合$V' \\subseteq V$が依存関係について下に閉じている（すべての$v \\in V'$について$\\operatorname{Dep}(v) \\subseteq V'$）ならば、誘導部分グラフ$(V', E \\cap (V' \\times V'))$上で式(86.1)により定めた集合$\\operatorname{Ax}_{V'}(v)$は、すべての$v \\in V'$について元の$\\operatorname{Ax}(v)$と一致する。

**証明.** **(1)** 頂点の逆位相順序$v_1, v_2, \\dots, v_N$（$(v_i, v_j) \\in E \\implies j < i$）の添字$i$に関する強い数学的帰納法で$\\operatorname{Ax}(v_i) = \\operatorname{Reach}_{\\mathrm{ax}}(v_i)$を示す。

$V = \\emptyset$のときは主張は自明であるから$N = \\#V \\ge 1$とし、基底段階として$i = 1$を考える。逆位相順序の条件より$j < 1$なる添字は存在しないため、$\\operatorname{Dep}(v_1) = \\emptyset$であり、$v_1$から出る長さ$1$以上の有向経路は存在しない。したがって長さ$0$の経路（$v_1$自身のみ）を考えると、$v_1 \\in V_{\\mathrm{ax}}$のときは式(86.1)より$\\operatorname{Ax}(v_1) = \\{v_1\\} = \\operatorname{Reach}_{\\mathrm{ax}}(v_1)$、$v_1 \\in V_{\\mathrm{def}}$のときは$\\operatorname{Ax}(v_1) = \\emptyset = \\operatorname{Reach}_{\\mathrm{ax}}(v_1)$となり一致する。

次に$1 < i \\le N$をとり、すべての$j < i$に対して$\\operatorname{Ax}(v_j) = \\operatorname{Reach}_{\\mathrm{ax}}(v_j)$が成り立つと仮定する。任意の$u \\in \\operatorname{Dep}(v_i)$は逆位相順序より$u = v_j$（$j < i$）の形をとるので、帰納法の仮定から$\\operatorname{Ax}(u) = \\operatorname{Reach}_{\\mathrm{ax}}(u)$が成り立つ。

一方、定義より$v_i$から$a \\in V_{\\mathrm{ax}}$への長さ$0$以上の有向経路が存在することは、「（長さ$0$の経路として）$a = v_i \\in V_{\\mathrm{ax}}$であるか、またはある$u \\in \\operatorname{Dep}(v_i)$を経由して$u$から$a$への長さ$0$以上の有向経路が存在すること」と同値である。したがって集合の等式として

$$
\\operatorname{Reach}_{\\mathrm{ax}}(v_i) =
\\begin{cases}
\\{v_i\\} \\cup \\displaystyle\\bigcup_{u \\in \\operatorname{Dep}(v_i)} \\operatorname{Reach}_{\\mathrm{ax}}(u) & (v_i \\in V_{\\mathrm{ax}}), \\\\[2ex]
\\displaystyle\\bigcup_{u \\in \\operatorname{Dep}(v_i)} \\operatorname{Reach}_{\\mathrm{ax}}(u) & (v_i \\in V_{\\mathrm{def}})
\\end{cases}
$$

が成立する。右辺の各$\\operatorname{Reach}_{\\mathrm{ax}}(u)$を帰納仮定で$\\operatorname{Ax}(u)$に置き換えれば式(86.1)の右辺そのものになるから、$\\operatorname{Ax}(v_i) = \\operatorname{Reach}_{\\mathrm{ax}}(v_i)$が得られる。帰納法により全$v \\in V$で成立し、右辺の$\\operatorname{Reach}_{\\mathrm{ax}}(v)$は順序の選び方に依らないため$\\operatorname{Ax}(v)$も順序に依らず一意である。

とくにすべての$a \\in V_{\\mathrm{ax}}$で$\\operatorname{Dep}(a) = \\emptyset$ならば、有向経路の途中に$V_{\\mathrm{ax}}$の元は現れず、公理は必ず出辺のない葉になる。よって長さ$0$以上の有向経路で到達可能な公理の集合は、$v$から葉に至る経路の終点に現れる公理の集合に一致する。

**(2)** $V'$が$\\operatorname{Dep}$について下に閉じているため、逆位相順序を$V'$へ制限したものも部分グラフ上の逆位相順序を与え、すべての$v \\in V'$について部分グラフでの直接依存集合は元の$\\operatorname{Dep}(v)$と等しい。したがって$v \\in V'$から$(V', E \\cap (V' \\times V'))$内で到達可能な公理の集合は、全体グラフ$(V, E)$での$\\operatorname{Reach}_{\\mathrm{ax}}(v)$と完全に一致し、(1)より$\\operatorname{Ax}_{V'}(v) = \\operatorname{Ax}(v)$である。$\\blacksquare$

<!--ref:verification-stages#thm-86-1|定理 {n}.1-->[定理 86.1](#thm-86-1)<!--/ref-->は\`#print axioms\`コマンドが何を計算し、**何を決して計算していないか**をくっきりと映し出す。まず第$1$に、ある公理$a$が$\\operatorname{Ax}(v)$に現れたとしても、それは「提出された宣言の証明項・型表現・またはそこからたどられる補助宣言（公理自身の型を含む）のどこかに$a$への依存が残った」という事実であり、**「$a$がその定理の証明に論理的に不可欠である」ことまでは意味しない**。単に精緻化中にタクティクが走っただけでも最終的な項や型・依存先に参照が残らなければ現れない一方、不必要な古典論理の分岐（\`Classical.choice\`）を噛ませた遠回りな証明項や補助補題を作れば、定理$0 = 0$の\`#print axioms\`にも\`Classical.choice\`が出力される。

第$2$に、\`#print axioms\`が\`propext\`・\`Classical.choice\`・\`Quot.sound\`だけを返したとしても、それは「$v$から到達可能な公理がこの$3$つに収まる」ことを報告するだけであり、この$3$公理が数学に必須の最小集合であることや、選んだ公理系自体の無矛盾性を保証するものではない<!--mn:mn-86-1-->。標準$3$公理はLeanやMathlibが採用している基準の公理集合であり、その無矛盾性への信頼は集合論や型理論のメタ数学的基盤に置かれている。

では、このように\`sorryAx\`が含まれないと確かめたとして、残る標準$3$公理そのものは数学的に何を仮定しているのだろうか。とくに商の公理\`Quot.sound\`が同値関係の仮定なしになぜ破綻しないのかを、次節で手計算と証明によって確かめる。

::: margin mn-86-1 | 依存公理集合と無矛盾性 | 選んだ公理系自体の無矛盾性を保証するものではない
公理検査は「採用した基準集合以外の公理（たとえば\`sorryAx\`や未証明の仮定）への依存が残っていないか」を検出する手続きです。採用した公理そのものが互いに矛盾しないかどうかを証明する機構ではないため、この検査の基準として選んだ3公理自体への信頼は別途必要になります。
:::

---

<a id="sec-86-2"></a>
## §86.2 標準三公理と商関係の同値閉包

::: prereq
### イデアルと剰余環の同値関係 | <!--ref:polynomial-rings#def-32-2|第{n}章 §{n}.1 定義 {n}.2-->[第32章 §32.1 定義 32.2](./ch32-ideals-and-polynomial-rings.md#def-32-2)<!--/ref-->
集合上の同値関係（反射律・対称律・推移律）と、剰余環の合同関係による同値類。

### 準同型定理と商集合上の写像の良定義性 | <!--ref:polynomial-rings#prop-32-1|第{n}章 §{n}.2 命題 {n}.1-->[第32章 §32.2 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->
商集合における代表元に依らない写像の良定義性。

### 存在命題・型クラス引数と命題定義 | <!--ref:lean-verification#sec-84-1|第{n}章 §{n}.1-->[第84章 §84.1](./ch84-lean-formal-verification.md#sec-84-1)<!--/ref-->・<!--ref:final-theorems-statement-comparison#sec-85-1|第{n}章 §{n}.1-->[第85章 §85.1](./ch85-final-theorems-and-statement-comparison.md#sec-85-1)<!--/ref-->
\`Prop\`上の存在命題とデータの分離、\`[NeZero N]\`や\`[Field K]\`のような型クラス引数、および\`Statements.lean\`の型定義。

### 公理制限条件と依存公理の到達可能性 | <!--ref:final-theorems-statement-comparison#def-85-1|第{n}章 §{n}.4 定義 {n}.1-->[第85章 §85.4 定義 85.1](./ch85-final-theorems-and-statement-comparison.md#def-85-1)<!--/ref-->・<!--ref:verification-stages#thm-86-1|§{n}.1 定理 {n}.1-->[§86.1 定理 86.1](#thm-86-1)<!--/ref-->
許可公理集合$A_{\\mathrm{perm}}$による制限と、依存グラフにおける到達可能公理集合。
:::

### 標準三公理と\`Quot.sound\`の片方向性

ここで[\`[Ser26]\`](../references/bibliography.md#bib-ser26)の\`comparator.json\`や[\`[Sut26]\`](../references/bibliography.md#bib-sut26)の公理監査で許可される標準$3$公理の意味を、Lean公式リファレンスマニュアルの *Axioms* および固定版Lean \`v4.35.0\`の初期ライブラリ宣言（[\`[LeanRef]\`](../references/bibliography.md#bib-leanref)）に従って確認しておこう。

1. **\`propext\`（命題の外延性）**
   固定版\`v4.35.0\`の\`src/Init/Core.lean\` L1612（[\`[LeanRef]\`](../references/bibliography.md#bib-leanref)）で宣言され、任意の命題$a, b : \\mathrm{Prop}$に対して$(a \\leftrightarrow b) \\to a = b$を主張する。たとえば$a :\\equiv (2 + 2 = 4)$と$b :\\equiv (1 < 2)$は同値だが構文としては異なる式である。\`propext\`があれば両者を等号$a = b$で結べるため、文脈中で$a$を$b$にそのまま書き換えることができる。
2. **\`Classical.choice\`（選択原理）**
   \`src/Init/Prelude.lean\` L865（[\`[LeanRef]\`](../references/bibliography.md#bib-leanref)）で宣言され、任意の型$\\alpha$に対して$\\mathrm{Nonempty}\\ \\alpha \\to \\alpha$を主張する。一般の型では要素の存在が示せても最小元や標準的な代表元が定まるとは限らない。「要素が存在する」という命題情報から**非計算的に要素を$1$つ得る**公理であり、排中律や背理法の導出、およびMathlibにおける無限和などの非計算的な定義に用いられる（ただし前節の通り、依存公理に現れても論理的に最小とは限らない）。
3. **\`Quot.sound\`（商の健全性）**
   \`src/Init/Prelude.lean\` L543（[\`[LeanRef]\`](../references/bibliography.md#bib-leanref)）で宣言され、任意の型$\\alpha$と任意の二項関係$r : \\alpha \\to \\alpha \\to \\mathrm{Prop}$に対して、$r\\ a\\ b \\to \\mathrm{Quot.mk}\\ r\\ a = \\mathrm{Quot.mk}\\ r\\ b$を主張する。

この$3$番目の\`Quot.sound\`には見落としやすい大事な特徴がある。まず主張は「$r\\ a\\ b$が成り立つ**ならば**$\\mathrm{Quot.mk}\\ r\\ a = \\mathrm{Quot.mk}\\ r\\ b$」という**片方向の含意**であり、無条件の等式でも逆向きの含意でもない。さらに二項関係$r$には**同値関係であるという仮定が一切課されていない**のである。なぜ同値関係でない$r$に対してもこの公理を置けるのか、そして逆向きの矢印がいつ崩れるのかを、集合上の模型を用いた初等的な命題で確かめよう。

<a id="prop-86-1"></a>
> **命題 86.1（一般二項関係の同値閉包と商写像の逆の不成立）**
> 集合$X$上の任意の二項関係$r \\subseteq X \\times X$に対し、関係$\\sim_r \\subseteq X \\times X$を次で定める：$a \\sim_r b$とは、ある整数$n \\ge 0$に対する$n + 1$項の列（長さ$n$の鎖）$x_0, x_1, \\dots, x_n \\in X$が存在して$x_0 = a,\\ x_n = b$であり、各$0 \\le k < n$について$(x_k, x_{k+1}) \\in r$または$(x_{k+1}, x_k) \\in r$が成り立つこととする。
>
> 1. $\\sim_r$は$r$を含む$X$上の最小の同値関係（**同値閉包**）である。
> 2. 任意の集合$Q$への写像$\\pi\\colon X \\to Q$が「すべての$a, b \\in X$に対し$(a, b) \\in r \\implies \\pi(a) = \\pi(b)$」を満たすならば、自動的にすべての$a, b \\in X$に対し$a \\sim_r b \\implies \\pi(a) = \\pi(b)$が成り立つ。
> 3. 標準商写像$\\pi_0\\colon X \\to X/{\\sim_r}$（$\\pi_0(a) := [a]_{\\sim_r}$）について、逆向きの含意「すべての$a, b \\in X$に対し$\\pi_0(a) = \\pi_0(b) \\implies (a, b) \\in r$」が成り立つための必要十分条件は、**$r$自身が最初から$X$上の同値関係であること**である。

**証明.** **(1)** $n = 0$・$x_0 = a$の列により$a \\sim_r a$（反射律）。$a \\sim_r b$を与える列$x_0, \\dots, x_n$を逆順$x_n, \\dots, x_0$に並べれば$b \\sim_r a$（対称律）。$a \\sim_r b$の列$x_0, \\dots, x_n$と$b \\sim_r c$の列$y_0, \\dots, y_m$（$x_n = b = y_0$）を連結すれば$a \\sim_r c$（推移律）。また$(a, b) \\in r$なら$n = 1,\\ x_0 = a,\\ x_1 = b$により$a \\sim_r b$ゆえ$r \\subseteq {\\sim_r}$である。逆に$r \\subseteq E$を満たす任意の同値関係$E$をとると、$E$の対称律から$(x_k, x_{k+1}) \\in r$でも$(x_{k+1}, x_k) \\in r$でも$(x_k, x_{k+1}) \\in E$となり、$n$に関する帰納法（$n = 0$は反射律、$n \\ge 1$は推移律）から$a \\sim_r b \\implies (a, b) \\in E$が従う。よって$\\sim_r$は最小の同値関係である。

**(2)** 仮定「$(x, y) \\in r \\implies \\pi(x) = \\pi(y)$」と等号の対称律より、$(x_k, x_{k+1}) \\in r$でも$(x_{k+1}, x_k) \\in r$でも$\\pi(x_k) = \\pi(x_{k+1})$が成り立つ。したがって$a \\sim_r b$を与える列$x_0, \\dots, x_n$に対し、等号の推移律（$n = 0$では反射律）を$n$回用いれば$\\pi(a) = \\pi(x_0) = \\pi(x_1) = \\cdots = \\pi(x_n) = \\pi(b)$を得る。

**(3)** 十分性：$r$が同値関係であれば、(1)の最小性から$r \\subseteq {\\sim_r} \\subseteq r$ゆえ\${\\sim_r} = r$となり、$\\pi_0(a) = \\pi_0(b) \\iff a \\sim_r b \\iff (a, b) \\in r$である。

必要性：すべての$a, b \\in X$で$\\pi_0(a) = \\pi_0(b) \\implies (a, b) \\in r$が成り立つとする。これは$a \\sim_r b \\implies (a, b) \\in r$、すなわち\${\\sim_r} \\subseteq r$を意味する。(1)より$r \\subseteq {\\sim_r}$は常に成り立つため$r = {\\sim_r}$となり、$r$は同値関係である。$\\blacksquare$

ここで集合上の模型とLean内部の商型を区別しておこう。<!--ref:verification-stages#prop-86-1|命題 {n}.1-->[命題 86.1](#prop-86-1)<!--/ref-->で構成した$X/{\\sim_r}$は同値類の族からなる集合論の商模型であり、Lean内部の\`Quot r\`が部分集合族として定義されているわけではない。Leanでは\`Quot\`・\`Quot.mk\`・\`Quot.lift\`・\`Quot.ind\`という基本構成子と計算規則に公理\`Quot.sound\`を組み合わせて商型を直接定めている（\`Quot.lift\`が同命題 (2)および<!--ref:polynomial-rings#prop-32-1|第{n}章 命題 {n}.1-->[第32章 命題 32.1](./ch32-ideals-and-polynomial-rings.md#prop-32-1)<!--/ref-->の良定義性に対応する）。

そのもとで$r$が同値関係（たとえば<!--ref:polynomial-rings#def-32-2|第{n}章 §{n}.1 定義 {n}.2-->[第32章 §32.1 定義 32.2](./ch32-ideals-and-polynomial-rings.md#def-32-2)<!--/ref-->の剰余環を定める合同関係）であれば、Leanでも同値関係を\`Setoid\`として与えた場合に逆向きの含意が定理\`Quotient.exact\`（固定版\`v4.35.0\`の\`src/Init/Core.lean\` L2208–2209、[\`[LeanRef]\`](../references/bibliography.md#bib-leanref)）として成り立つ。これに対して$3$元集合$X = \\{0, 1, 2\\}$上の非同値関係$r := \\{(0, 1), (1, 2)\\}$では、集合模型上で$\\pi_0(0) = \\pi_0(1) = \\pi_0(2)$となるのに$(0, 2) \\notin r$であり、逆向きの含意は一般には成り立たない。

最後に、公理監査における用語の区別を明確にしておこう。\`axiom\`として宣言された命題は証明なしに環境へ追加された大域的前提であり、監査対象の宣言がそれに依存するときだけ\`#print axioms\`に出力される。これに対して定理\`theorem\`の型に含まれる型クラス引数（<!--ref:final-theorems-statement-comparison#sec-85-1|第{n}章 §{n}.1-->[第85章 §85.1](./ch85-final-theorems-and-statement-comparison.md#sec-85-1)<!--/ref-->の\`[NeZero N]\`のような非零性の証明や、<!--ref:lean-verification#sec-84-1|第{n}章 §{n}.1-->[第84章 §84.1](./ch84-lean-formal-verification.md#sec-84-1)<!--/ref-->の\`[Field K]\`のような演算データも持つ体構造）や、通常の含意による仮定（\`χ.IsPrimitive → …\`など）は、定理の型に束縛された局所的な引数や前件であって大域的公理ではない。

一方、\`sorry\`は新しい公理をその場で宣言するのではなく、固定版\`v4.35.0\`の\`src/Init/Prelude.lean\` L794（[\`[LeanRef]\`](../references/bibliography.md#bib-leanref)）に既存の公理\`sorryAx\`の使用へと展開される。そのため、監査対象の定理の依存経路上に$1$か所でも残っていれば\`#print axioms\`によって検出される。

---

<a id="sec-86-3"></a>
## §86.3 独立検査器と二版の検算記録

::: prereq
### 二つの帰着経路と証明全体の骨格 | <!--ref:main-inequality#thm-80-1|第{n}章 §{n}.2 定理 {n}.1-->[第80章 §80.2 定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|第{n}章 §{n}.3 定理 {n}.2-->[第81章 §81.3 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:long-window-comparison#thm-83-1|第{n}章 §{n}.2 定理 {n}.1-->[第83章 §83.2 定理 83.1](./ch83-long-window-comparison.md#thm-83-1)<!--/ref-->・<!--ref:long-window-comparison#sec-83-3|§{n}.3-->[§83.3](./ch83-long-window-comparison.md#sec-83-3)<!--/ref-->
短縮版が辿る主要不等式$(\\star)$とGRH・RHへの帰着、原版についてのゼータ専用解説が仮定$(\\mathrm{H}12)$（$(\\mathrm{H}0)$〜$(\\mathrm{H}11)$等を同時に満たす全データの存在仮定）のもとで主要不等式$(M)$から辿る長い窓帰着、および全体依存構造の総括。

### 最終定理と命題定義の照合 | <!--ref:lean-verification#thm-84-1|第{n}章 §{n}.2 定理 {n}.1-->[第84章 §84.2 定理 84.1](./ch84-lean-formal-verification.md#thm-84-1)<!--/ref-->・<!--ref:final-theorems-statement-comparison#thm-85-1|第{n}章 §{n}.2 定理 {n}.1-->[第85章 §85.2 定理 85.1](./ch85-final-theorems-and-statement-comparison.md#thm-85-1)<!--/ref-->
Mathlibの\`RiemannHypothesis\`およびディリクレGRHを表す\`Main.lean\`・\`Statements.lean\`の型監査。

### 命題照合条件と依存公理集合 | <!--ref:final-theorems-statement-comparison#prop-85-1|第{n}章 §{n}.4 命題 {n}.1-->[第85章 §85.4 命題 85.1](./ch85-final-theorems-and-statement-comparison.md#prop-85-1)<!--/ref-->・<!--ref:verification-stages#thm-86-1|§{n}.1 定理 {n}.1-->[§86.1 定理 86.1](#thm-86-1)<!--/ref-->
検証の$3$条件の健全性および依存公理集合と到達可能性の一致。
:::

### 共通仕様・書出しと独立検査器の論理

どれほど注意深く設計された公式カーネルであっても、人間が書いた$1$つのソフトウェアである以上、実装バグが混入する可能性を完全には否定できない。そこで、同じ論理仕様（Lean 4の型理論の規則）に対して、異なるプログラミング言語や設計で書かれた複数の**独立した検査器**（external type checker / verifier）を走らせることが有効になる。

その際、**共通仕様**・**書出し**（export）・**独立検査器**の$3$つの役割を区別しておく必要がある。公式の\`lean\`処理系がソースコードを精緻化したあと、外部ツール向けの低水準な宣言リストとしてテキストやバイナリへ書き出したものが「書出し」であり、あるいはコンパイル済み中間ファイル（\`.olean\`）を直接読むツールもある。各独立検査器（たとえば\`nanoda\`、\`con-leche\`、\`con-leche\`をRust言語へ移植した\`con-ron\`、あるいはLean 4自身で型検査器を再実装した\`lean4lean\`）は、この共通仕様に基づいて書出しやコンパイル済みモジュールを再検査する。

さらに\`con-leche\`や\`con-ron\`のように、\`--compare\`オプションを用いて課題側の型と解答側の型の同一性まで比較する機能を備えるツールもあり、ビルド環境の隔離から命題照合・公理監査・複数カーネルの実行までを一括で管理する枠組みが\`lake comparator\`である。現実の計算機資源（メモリや制限時間）やツールごとの対応構文差のもとで、これら複数の検査結果をどう読み解くべきかを次の抽象モデルで整理しよう。

<a id="prop-86-2"></a>
> **命題 86.2（三値検査器の健全性と判定不能・再現性の区別）**
> 検証対象の入力空間を$\\mathcal{I}$、数学的・型理論的に真に妥当な入力の集合を$\\mathcal{V} \\subseteq \\mathcal{I}$とする。整数$m \\in \\mathbb{N}$（$m \\ge 1$）に対して各検査器$C_j$（$j = 1, \\dots, m$）を出力集合$\\{\\mathsf{Accept}, \\mathsf{Reject}, \\mathsf{Inconclusive}\\}$への写像とみなし、各$C_j$の誤受理（バグ）集合を$B_j := \\{x \\in \\mathcal{I} \\setminus \\mathcal{V} : C_j(x) = \\mathsf{Accept}\\}$とおく（$B_j = \\emptyset$のとき$C_j$は**健全**という）。
>
> 1. **連言検査器の誤受理領域**
>    すべての$j$が$\\mathsf{Accept}$を返したとき$\\mathsf{Accept}$、少なくとも$1$つの$j$が$\\mathsf{Reject}$を返したとき$\\mathsf{Reject}$、それ以外のとき$\\mathsf{Inconclusive}$を返す結合検査器$C_{\\mathrm{and}}$の誤受理集合は$\\bigcap_{j=1}^m B_j$に等しい。とくに$m$個のうち少なくとも$1$つの検査器$C_{j_0}$が健全（$B_{j_0} = \\emptyset$）であれば、$C_{\\mathrm{and}}$は健全である。
> 2. **判定なし・拒否・命題の偽の非同値性**
>    健全な検査器$C$（$B = \\emptyset$）であっても、妥当な入力$x \\in \\mathcal{V}$に対して$C(x) = \\mathsf{Inconclusive}$を返すことがあり得る（未対応の帰納型やメモリ不足など）。また$C(x) = \\mathsf{Reject}$であっても、それは「提出された導出データ$x$が当該型検査器の規則を通らなかった」という意味にとどまり、「目標命題$P_0$が数学的に偽である」ことと同値ではない。
> 3. **書出し再現性の位置づけ**
>    $2$台の独立な計算機が同一の入力ソース$s$からそれぞれ書出し$e_1(s), e_2(s)$を生成し$e_1(s) = e_2(s)$（バイト一致）となったとしても、それが示すのはその$2$回の実行において同じ書出しが再現されたという事実にとどまり、処理系一般の決定性の証明や$e_1(s) \\in \\mathcal{V}$の正当性までは含意しない。

**証明.** **(1)** 定義より、$x \\in \\mathcal{I} \\setminus \\mathcal{V}$に対して$C_{\\mathrm{and}}(x) = \\mathsf{Accept}$となることは、すべての$j \\in \\{1, \\dots, m\\}$で$C_j(x) = \\mathsf{Accept}$となること、すなわちすべての$j$で$x \\in B_j$となることと同値である。よって誤受理集合は$\\bigcap_{j=1}^m B_j$であり、ある$j_0$で$B_{j_0} = \\emptyset$なら交わりも空になる。

**(2)** 小さな反例を$\\mathcal{I} = \\{x_1, x_2\\},\\ \\mathcal{V} = \\{x_1\\}$（ここで$x_1$は「命題$0 = 0$の正当な証明」、$x_2$は「同じ命題$0 = 0$を未証明のまま提出した壊れたデータ」）として構成する。記憶上限に達したため$x_1$に$\\mathsf{Inconclusive}$を返し、$x_2$に$\\mathsf{Reject}$を返す検査器$C$を考えると、$\\mathcal{I} \\setminus \\mathcal{V} = \\{x_2\\}$上で$C(x_2) \\ne \\mathsf{Accept}$ゆえ$C$は健全である。それでも妥当な$x_1 \\in \\mathcal{V}$で$\\mathsf{Inconclusive}$が起き（**判定なし $\\ne$ 拒否**）、$x_2$で$\\mathsf{Reject}$が起きても目標命題$0 = 0$自体は真である（**拒否 $\\ne$ 偽**）。

**(3)** 同じ反例空間で、同一入力$s$に対する最初の$2$回の出力が$e_1(s) = e_2(s) = x_2$となり、かつ同一入力の$3$回目に$x_1$を出す実行も排除できない処理系を考える。このとき最初の$2$回のバイト一致は成り立つが、$3$回目に異なる値$x_1 \\ne x_2$を出し得るため決定性は従わず、また$x_2 \\notin \\mathcal{V}$であるため正当性も導かれない。$\\blacksquare$

なお<!--ref:verification-stages#prop-86-2|命題 {n}.2-->[命題 86.2](#prop-86-2)<!--/ref--> (1)から各検査器の独立性やバグの確率的頻度が導かれるわけではなく、保証されるのは「全員一致をとることで誤受理集合$\\bigcap_{j=1}^m B_j$が各$B_j$より広がることはない」という集合の包含関係にとどまる。とくに共通仕様そのものに欠陥があり全検査器が同じ不当入力を受理してしまえば、その共通部分は消えない。

この違いを手計算で確認するため、$3$つの入力$\\mathcal{I} = \\{x_1, x_2, x_3\\}$と真の妥当集合$\\mathcal{V} = \\{x_1\\}$の上で$2$つの検査器$C_1, C_2$を動かしてみよう。ここで$x_1$は正当な証明データ、$x_2$は共通仕様の欠陥を突いた不当データ、$x_3$は仕様上も明確に誤ったデータとし、

- $C_1$は$x_1$に$\\mathsf{Inconclusive}$（資源不足）、$x_2$に$\\mathsf{Accept}$、$x_3$に$\\mathsf{Reject}$を返し、
- $C_2$は$x_1$に$\\mathsf{Accept}$、$x_2$に$\\mathsf{Accept}$、$x_3$に$\\mathsf{Accept}$（$x_3$を見逃す個別バグ）を返す

とする。このとき各検査器の誤受理集合は$B_1 = \\{x_2\\}$、$B_2 = \\{x_2, x_3\\}$であり、共通部分$B_1 \\cap B_2 = \\{x_2\\}$は空ではない。したがって$x_3 \\notin B_1 \\cap B_2$（$C_{\\mathrm{and}}(x_3) = \\mathsf{Reject}$）は弾かれる一方、共通部分に属する$x_2$は通過してしまう。また正当な$x_1$に対しても$C_1$の資源不足により$C_{\\mathrm{and}}(x_1) = \\mathsf{Inconclusive}$となるが、これは$x_1$の誤りを意味しない。

### 2026年11月の公式声明と独立検算記録の精読

公開されている記録を読む前に、形式証明の公開から社会的認定までを見分ける**公開検証の6段階**の枠組みを先に確認しておこう。それは、①**形式コードの公開**、②**公式Leanカーネルでの検証**、③**独立な検査器での検算と命題照合**、④**人間の理解と数学的検証**、⑤**学術誌の査読**、⑥**ミレニアム懸賞問題の審査**という$6$つの役割の区別である（ただし一列に進む時系列ではなく並行して進み得る）。

この枠組みに照らすと、以下で精読する2026年11月の公開記録が扱うのは**①〜③の計算機検証の範囲**に限られ、④〜⑥（<!--ref:verification-stages#sec-86-4|§{n}.4-->[§86.4](#sec-86-4)<!--/ref-->で詳しく区別する）に踏み込むものではない。ここで報告主体と確認範囲・版・日付を厳密に区別しながら記録を読み解こう（本書自身がLean一式を再コンパイルしたり独立に再検算したりしたわけではなく、読者にも実行は求めない）。

まず2026年11月21日、**Lean FRO and Mathlib Initiative**の共同声明[\`[LeanFRO26]\`](../references/bibliography.md#bib-leanfro26)が公開された。同声明は、11月20日に公開された**レヴェント・アルポゲ**（Levent Alpöge）らの原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)について、\`Mathlib\`に登録された\`RiemannHypothesis\`の命題（すなわちリーマン予想RH）を対象に、コンパイル、命題照合、および複数の検査器による証明検査を確認したと発表した（標準$3$公理のみへの依存の具体的な根拠は直後の独立検算記録に置く）。なおこの声明で確認対象として明示されたのは\`RiemannHypothesis\`の主張であり、同じ形でディリクレGRH全体に触れたとは言っていない。

続いて、$5$つの目標定理すべてを網羅した体系的な独立検算ログが、MITの**アンドリュー・サザーランド**（Andrew Sutherland）によってClaude Codeを用いて作成され、原版ページ\`grh\`と短縮版ページ\`shortgrh\`の$2$ページとして公開された（[\`[Sut26]\`](../references/bibliography.md#bib-sut26)、以下はいずれも2026年11月27日 17:27 UTC更新時点の報告に基づく）。

まず**11月20日公開の原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)**についての記録を確認しよう。

- **規模と環境**
  使用版はLean \`v4.33.1\`およびMathlib \`v4.33.1\`（コミット\`0df444a3\`）であり、175,187ファイル・合計17,374,215行（コード本体15,531,759行）という大規模なソースツリーが報告されている。
- **公式カーネルと公理**
  コンパイル通過に加え、対象$5$定理の依存公理が標準$3$公理のみであること、公式カーネルによる全モジュールの再検査、および独立環境での書出し再現が確認された。
- **独立検査器**
  \`nanoda\`と\`con-leche\`が書出し全体を受理し、\`lean4lean\`がコンパイル済み全モジュールを受理した。さらに\`con-ron\`による証明検査および\`con-leche\`・\`con-ron\`両者の\`--compare\`による$5$定理の命題照合も実施された（同ログの原版\`con-ron --compare\` \`3f22699b\`では、解答側の1,468,418宣言と課題側の51,692宣言を受理している）。

ここで原版の\`con-ron --compare\`に現れる数字の大きさに注目しよう。解答側の1,468,418宣言に対して課題側は51,692宣言にとどまるが、両者の宣言数が一致しなくても命題照合が成り立つのは、課題側の書出しが目標$5$定理の型表現が依存する基準ライブラリの宣言だけを含むのに対し、解答側の書出しは目標定理の証明が依存する膨大な内部の補助定義や補題を含むからである（無関係な全補題まで書き出すという意味ではない）。\`--compare\`のうち命題照合で問題になるのは「両側の全宣言数が同じか」ではなく、<!--ref:final-theorems-statement-comparison#sec-85-3|第{n}章 §{n}.3-->[第85章 §85.3](./ch85-final-theorems-and-statement-comparison.md#sec-85-3)<!--/ref-->で整理した照合と<!--ref:verification-stages#thm-86-1|定理 {n}.1-->[定理 86.1](#thm-86-1)<!--/ref--> (2)の下閉部分グラフの考え方と同様に、指定された定理の型表現とその依存先の一致である（実装の詳細は検査器ごとに異なり、比較の目的が同じでも実装まで同一とは限らない）。

また[\`[Sut26]\`](../references/bibliography.md#bib-sut26)の原版の表では、11月25日にLean \`v4.36.0\`環境で**書き出しから**正規のchallengeと比較した\`lake comparator\`の一括検査（公理検査、\`nanoda\`、ならびにLeanの公式カーネルおよびparanoidカーネル）は成功している。これとは別の行の記録として、同梱の古い\`con-leche\`や\`con-ron\`が特定の帰納型（ログのいうreflexive inductive type）に未対応であったため終了コード\`2\`を返した例があり、新しい版の\`con-leche\`と\`con-ron\`は同じ対象を受理している。これは<!--ref:verification-stages#prop-86-2|命題 {n}.2-->[命題 86.2](#prop-86-2)<!--/ref--> (2)の実例であり、未対応構文による$\\mathsf{Inconclusive}$を$\\mathsf{Reject}$や「命題が偽」と取り違えてはならないことを示している。

次に、**11月25日公開のサーナウ短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)**についての[\`[Sut26]\`](../references/bibliography.md#bib-sut26)の報告を確認しよう。

- **規模と環境**
  使用版はLean \`v4.35.0\`、Mathlib \`56a00585\`である。\`src\`配下の\`.lean\`ファイルの規模は、読みやすい版\`grh\`が803ファイル・477,124行（空白・コメント除外299,902行）、圧縮版\`grh-compact\`が794ファイル・112,827行（空白・コメント除外76,149行）と報告されている。
- **二版の共通検査**
  \`grh\`と\`grh-compact\`の両版とも同じ$5$定理を対象に確認され、ソースの文字検索、公式カーネルによる全モジュール再検査、標準$3$公理のみへの依存、さらに各版ごとに$2$台の独立な計算機で生成した書出しがバイト一致することが確認された。
- **独立検査器とメモリ境界**
  \`nanoda\`、\`con-leche\`、\`con-ron\`、および後$2$者の\`--compare\`による命題照合を両版とも通過した。一方、隔離ビルド・命題照合・公理監査・\`nanoda\`・\`lean4lean\`・\`con-leche\`・\`con-ron\`・Lean既定およびparanoidカーネル等を一括実行する\`lake comparator --paranoid\`では、\`grh-compact\`は計算機A・Bの両機で成功したのに対し、読みやすい版\`grh\`は大きい方の計算機Bでは成功し（観測された必要メモリは332GB）、小さい計算機Aではメモリ不足が見込まれ検査を途中で停止したと記録されている。

この\`grh\`と\`grh-compact\`のメモリ境界の違いもまた、証明の真偽ではなく検査器の計算資源上限によって$\\mathsf{Inconclusive}$が生じるという<!--ref:verification-stages#prop-86-2|命題 {n}.2-->[命題 86.2](#prop-86-2)<!--/ref--> (2)の典型例である（ソースコードの行数だけからメモリ不足の原因を一概に断定するのではなく、観測された資源制約の例として受け止めるのが正確である）。

ここでバイト一致の意味と、原版・短縮版間の課題比較の位置づけを整理しておこう。まず、短縮版の各版で報告されたバイト一致とは、それぞれの版について二台の計算機で得た書出しが一致したにすぎない<!--mn:mn-86-2-->のであって、異なる版どうしの書出しが一致するわけでもなく、処理系一般の決定性や正当性を証明するものでもない。

::: margin mn-86-2 | 異なる版の間での非一致 | 二台の計算機で得た書出しが一致したにすぎない
書出しのバイト一致は「同じ版を別の環境A・Bで実行したとき、その2回の実行でビット単位まで同じ出力が再現された」という確認です。今回報告された読みやすい版\`grh\`と圧縮版\`grh-compact\`の書出しは互いに異なり、また同じ出力が再現されたこと単独では出力の正当性を意味しません。
:::

では、原版と短縮版で証明しようとしている目標命題の定義自体は本当に同じなのだろうか。[\`[Sut26]\`](../references/bibliography.md#bib-sut26)の短縮版ログページ\`shortgrh\`の節 *The statements* には、原版（Mathlib \`v4.33.1\`、コミット\`0df444a3\`）と短縮版（Mathlibコミット\`56a00585\`）の課題側の書出しを、束縛変数の改名を許して比較した結果が記録されている。両環境には同名の宣言が$50{,}232$個あり、原版側のみの宣言$1{,}460$個と短縮版側のみの宣言$1{,}941$個をそれぞれ加えると、

$$
\\begin{aligned}
50{,}232 + 1{,}460 &= 51{,}692, \\\\
50{,}232 + 1{,}941 &= 52{,}173
\\end{aligned}
$$

となって先述の原版課題側（$51{,}692$宣言）および短縮版課題側（$52{,}173$宣言）の総数と一致する。この比較において、$4$つの定義と$5$つの定理の型、ならびに\`riemannZeta\`や\`DirichletCharacter.LFunction\`などの上位定義は一致した一方で、同名の$50{,}232$宣言のうち下層を含め$10{,}750$宣言には構造の変更から宇宙変数名の違いに至る相違が見られる。これは短縮版内部の\`grh\`と\`grh-compact\`の比較とは別の話であり、また$2$環境全体の同値を形式的に証明したわけでもない。<!--ch:lean-verification..final-theorems-statement-comparison-->[第84章](./ch84-lean-formal-verification.md)〜[第85章](./ch85-final-theorems-and-statement-comparison.md)<!--/ch-->が紙の上で定義監査を行ったのは短縮版\`grh\`の固定環境であるが、[\`[Sut26]\`](../references/bibliography.md#bib-sut26)によるこの上位定義の照合によって原版の課題側ともつながる。

ここで、公的な共同声明[\`[LeanFRO26]\`](../references/bibliography.md#bib-leanfro26)や体系的な独立検算記録[\`[Sut26]\`](../references/bibliography.md#bib-sut26)と、周辺のコミュニティ資料との役割も区別しておきたい。たとえば「分割アーカイブとして公開された原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)の巨大なソースツリーを実際に開いてファイル構成やコード記述を閲覧するにはどこを見ればよいか」という問いには、原版ソースを閲覧するコミュニティのミラー[\`[RieMirror]\`](../references/bibliography.md#bib-riemirror)が対応する。また「多数のモジュールの中でどの宣言がどの構成要素に対応し、検査状況がどう整理されているかの見取り図をどう辿るか」という問いには、宣言地図・検査状況を読むための案内[\`[RieRev]\`](../references/bibliography.md#bib-rierev)が対応する。さらに「個別の論理分岐や定義の扱いに疑問点がないかを第三者がどう点検しているか」という問いには、個別の論点に関する第三者の監査[\`[AuditRepo]\`](../references/bibliography.md#bib-auditrepo)が対応する。これらはいずれも閲覧・案内・個別監査のための周辺資料であり、本書はこれらを数学的論証の根拠にも公式認定の根拠にもしない。

さらに重要なのは、これほど多数の独立チェッカーや再検査のログが並んでも、それらを「複数の独立した数学的証明が得られた」と数えてはならないという点である。個々のログが証明検査と命題照合の両方を調べるわけではなく、各検査の分担を合わせても確かめられるのは、$1$つの形式証明体系の規則に沿った項の正当性と基準定義との機械的な整合までであり、人間の数学者による理解や学術誌の査読を置き換えるものではない。

---

<a id="sec-86-4"></a>
## §86.4 公開検証の六段階と素数分布への橋渡し

::: prereq
### チェビシェフ関数$\\psi(x)$と最小公倍数 | <!--ref:prime-map#def-3-1|第{n}章 §{n}.1 定義 {n}.1-->[第3章 §3.1 定義 3.1](./ch03-chebyshev-and-prime-error.md#def-3-1)<!--/ref-->・<!--ref:prime-map#lem-3-1|補題 {n}.1-->[補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->
第$2$チェビシェフ関数$\\psi(x) = \\sum_{n \\le x}\\Lambda(n)$の定義と、関係$e^{\\psi(x)} = \\operatorname{lcm}(1, 2, \\dots, \\lfloor x\\rfloor)$。

### リーマン予想と素数誤差の漸近的同値性 | <!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->
フォン・コッホの定理の現代的定式化：$\\psi(x) = x + O\\bigl(\\sqrt{x}(\\log x)^2\\bigr)$がリーマン予想と同値であること。

### 主要不等式からの帰着と両経路の比較 | <!--ref:main-inequality#thm-80-1|第{n}章 §{n}.2 定理 {n}.1-->[第80章 §80.2 定理 80.1](./ch80-main-inequality-and-completion.md#thm-80-1)<!--/ref-->・<!--ref:grh-rh-completion#thm-81-2|第{n}章 §{n}.3 定理 {n}.2-->[第81章 §81.3 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->・<!--ref:original-main-inequality-cells#sec-82-2|第{n}章 §{n}.2-->[第82章 §82.2](./ch82-original-main-inequality-and-cell-expansion.md#sec-82-2)<!--/ref-->・<!--ref:long-window-comparison#thm-83-1|第{n}章 §{n}.2 定理 {n}.1-->[第83章 §83.2 定理 83.1](./ch83-long-window-comparison.md#thm-83-1)<!--/ref-->
短縮版における主要不等式$(\\star)$とディリクレGRH・RHへの帰着構造、および原版についてのゼータ専用解説が仮定$(\\mathrm{H}12)$（$(\\mathrm{H}0)$〜$(\\mathrm{H}11)$等を同時に満たす全データの存在仮定）のもとで主要不等式$(M)$から辿る長い窓帰着経路。

### 命題照合と独立検査器の健全性 | <!--ref:final-theorems-statement-comparison#prop-85-1|第{n}章 §{n}.4 命題 {n}.1-->[第85章 §85.4 命題 85.1](./ch85-final-theorems-and-statement-comparison.md#prop-85-1)<!--/ref-->・<!--ref:verification-stages#prop-86-2|§{n}.3 命題 {n}.2-->[§86.3 命題 86.2](#prop-86-2)<!--/ref-->
証明検査・公理制限・命題照合の$3$条件と、三値検査器における健全性の意味。
:::

### 公開検証の六段階を峻別する

前節までに見た計算機検証はどれほど強力でも、それがそのまま数学界の合意や懸賞問題の解決認定に直結するわけではない。<!--ref:verification-stages#sec-86-3|§{n}.3-->[§86.3](#sec-86-3)<!--/ref-->のログを読む前に掲げた**公開検証の6段階**を、それぞれの一次資料と制度上の区別に戻して整理しよう。繰り返しになるが、これは文書や発言がどの役割を語っているかを見分けるための読解上の区別であり、第$1$段階から第$6$段階へ一列に進む時系列の手順ではない（たとえば第$4$段階の人間の読解・再構成が第$3$段階や第$5$段階と並行して進むこともある）。

1. **第1段階：形式コードの公開**
   原版[\`[Alp26]\`](../references/bibliography.md#bib-alp26)（2026年11月20日）や短縮版[\`[Ser26]\`](../references/bibliography.md#bib-ser26)（同11月25日）のように、証明コードとビルド手順が公開され、第三者が入力ソースを参照できる段階。
2. **第2段階：公式Leanカーネルでの検証**
   [\`[LeanFRO26]\`](../references/bibliography.md#bib-leanfro26)（2026年11月21日；RH命題についてコンパイル・命題照合・複数の検査器による証明検査を確認）で報告されたコンパイル・型検査や、[\`[Sut26]\`](../references/bibliography.md#bib-sut26)に具体的な根拠が記録された公式カーネル再検査および\`#print axioms\`等による標準$3$公理のみへの依存監査を通過する段階。
3. **第3段階：独立な検査器での検算と命題照合**
   [\`[Sut26]\`](../references/bibliography.md#bib-sut26)のように、\`nanoda\`、\`con-leche\`、\`con-ron\`、\`lean4lean\`などの独立チェッカーおよび\`--compare\`や\`comparator\`によって証明検査と命題照合の双方を再検算する段階。
4. **第4段階：人間の理解と数学的検証**
   機械が受理した証明の論理骨格を人間の数学者が読み解き、定義・補助補題・主定理のつながりを自然言語の論文・解説として再構成し検証する段階。2026年12月時点では、**マイケル・ルビンスタイン**（Michael Rubinstein）[\`[Rub26]\`](../references/bibliography.md#bib-rub26)が原版についてのゼータ専用解説v2（$(\\mathrm{H}0)$〜$(\\mathrm{H}11)$等を同時に求める$(\\mathrm{H}12)$により全データの存在を仮定したうえで、同解説の主要不等式$(M)$からの長い窓帰着を整理）と短縮版解説v1.5.15（主要$3$定理の証明をLean側へ依拠して全体を解説）という異なる依存構造の解説稿を公開・更新している。また**レオニダス・アスキアナキス**（Leonidas Askianakis）[\`[Ask26]\`](../references/bibliography.md#bib-ask26)（2026年12月1日公開）は、結論から逆向きに選ばれた$58$個の推論を先行文献との歴史比較によって監査し既存数学の再結合構造を分析しつつ、人間による総合的な数学的理解と査読整理がなお継続課題であることを指摘している。
5. **第5段階：学術誌の査読**
   専門の査読付き数学誌へ論文として投稿され、独立した専門家による査読（ピアレビュー）を経て出版に至る段階。査読の進行状況や採否については、未確認のまま推測や断定をしないのが原則である。
6. **第6段階：ミレニアム懸賞問題の審査**
   **クレイ数学研究所**（Clay Mathematics Institute, CMI）の規定に基づく公式な審査段階。2026年12月4日に発表されたCMIの公式声明[\`[CMI26]\`](../references/bibliography.md#bib-cmi26)は、11月20日の発表を歴史的に重要な節目と受け止めつつ、計算機による形式検証と人間による厳密な数学的理解を明確に区別し、後者の進展を見守る立場を表明している。

とくに第$5$段階の学術誌査読・出版と第$6$段階の懸賞審査は区別を保つ必要がある。CMIの公式サイトおよび公式規定（2018年9月26日改訂、[\`[CMI26]\`](../references/bibliography.md#bib-cmi26)）は、検討に先立って挙げる$3$条件（§4(a)–(c)・§6(a)）と授賞の基準（§4(d)も含む）を分けている。検討に先立ち、次の$3$条件がすべて必要になる。

- **適格な出版媒体での発表（§4(a)・§6(a)）**
  §6(a)の原則は世界的評価のある査読付き数学媒体での出版であるが、科学諮問委員会の勧告に基づく理事会承認による緩和規定も置かれている。
- **その出版から最低2年の経過（§4(b)）**
  待機期間の起算点はコード公開日ではなく、所定の適格媒体での出版日である。
- **世界の数学界での広い受容（§4(c)）**
  広い受容が2年経過より後であるという順序要件はなく、受容は出版と待機期間とは別の条件である。

さらに授賞の基準には、これらに加えて§4(d)が含まれ、広い受容と公式問題文の問いへの十分な回答はCMIが判断する<!--mn:mn-86-3-->。なお本書は、どのような公式声明や懸賞の認定も数学的証明の前提には決してしない。

::: margin mn-86-3 | 検討の前提と授賞の基準 | 公式問題文の問いへの十分な回答はCMIが判断する
コード公開日を起算点としないうえ、適格媒体での出版（第5段階に相当）や期間経過だけで自動的に授賞が決まるものではなく、§4(c)・§4(d)を含む第6段階の判断はCMIに委ねられています。
:::

では、なぜ第$2$・第$3$段階の機械検証をすべて通過しても、なお第$4$・第$5$段階の人間の検証が欠かせないのだろうか。両者の役割は対立するのではなく、次のように互いに補い合っている。

- **機械検証が防ぐもの**
  多大な行数の計算や無数の場合分けの中での推論飛躍、見落とされた境界条件、暗黙のうちに追加された公理への依存。
- **人間の数学的理解が担うもの**
  形式定義が本当に私たちの意図した数学的概念を捉えているかの確認、証明の中でどの不変量や構造が本質的に効いているかの把握、そして手法が一般の代数体や保型$L$関数へなぜそのまま伸びないのかを見抜く展望の獲得。

章冒頭の問いへ戻れば、\`grh/Challenge.lean\`の$5$つの\`by sorry\`は照合設定\`grh/comparator.json\`が参照する**比較用の問題枠**であり、それを読み込まない\`grh/src/Main.lean\`に対する証明検査、依存公理の追跡（出力名だけでなく基準環境の標準$3$公理の型との一致を含む）、および比較器による命題照合が、<!--ref:final-theorems-statement-comparison#def-85-1|第{n}章 定義 {n}.1-->[第85章 定義 85.1](./ch85-final-theorems-and-statement-comparison.md#def-85-1)<!--/ref-->の$3$条件と対応する仕組みを本章で示した（検査の実行自体は前節の公開記録による）。そのうえで公開検証の$6$段階を区別すれば、第$2$・第$3$段階の機械検証と、第$4$段階以降の人間の数学的検証・学術誌査読・CMI審査の役割を混同せずに読み分けられる。

### シェーンフェルトの条件付き評価と検証記録の区別

最後に、証明された命題がMathlibの標準的な定義\`RiemannHypothesis\`と一致して定まることの数学的な意義を、$1$つの条件付き評価とその検算記録の区別を通じて確かめておこう。

まず純粋に数学的な条件付き定理として、**ローウェル・シェーンフェルト**（Lowell Schoenfeld）が1976年の論文 “Sharper bounds for the Chebyshev functions $\\theta(x)$ and $\\psi(x)$. II” の Theorem 10, (6.2)（書誌は[\`[Sut26]\`](../references/bibliography.md#bib-sut26)を参照）で証明した古典的評価がある。その主張は、**リーマン予想を仮定すれば**、すべての実数$x \\ge 73.2$に対して第$2$チェビシェフ関数$\\psi(x)$が明示的な定数付きで

$$
\\bigl\\lvert \\psi(x) - x \\bigr\\rvert < \\frac{\\sqrt{x}\\,(\\log x)^2}{8\\pi} \\tag{86.3}
$$

を満たす、というものである。係数$\\frac{1}{8\\pi}$と下限$73.2$を導くこの片方向（RH $\\implies$ 式(86.3)）の証明には、低位零点の数値計算と明示公式の精密評価を要するため本書では証明に立ち入らず、以下で示す逆向きの導出や個別点での初等検算と区別する。

一方、逆向き（**すべての**実数$x \\ge 73.2$で式(86.3)が成立 $\\implies$ リーマン予想）は、私たちが<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](./ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->で既に証明したフォン・コッホの定理から直ちに導ける。すなわち、すべての$x \\ge 73.2$で式(86.3)が成り立てば、残る有界区間$2 \\le x < 73.2$上の誤差は$\\psi(73.2) + 73.2$で抑えられて定数倍に吸収されるため、すべての$x \\ge 2$で$\\psi(x) = x + O\\bigl(\\sqrt{x}\\,(\\log x)^2\\bigr)$が従い、同定理（$\\Theta_0 = \\frac{1}{2}$）よりリーマン予想$\\Theta = \\frac{1}{2}$が得られる。

これに対して、短縮版の独立検証記録[\`[Sut26]\`](../references/bibliography.md#bib-sut26)の *An arithmetic consequence: Schoenfeld's bound* で報告されているのは、\`RiemannHypothesis\`と「すべての$x \\ge 73.2$に対する式(86.3)」の**同値性**の形式証明があり、それを圧縮版\`grh-compact\`の\`RiemannHypothesis\`と組み合わせて無条件の明示評価を得て検算した結果である。数学的な条件付き定理そのものと、同値性の形式証明および圧縮版のRHを組み合わせて検算した記録は、このように区別して位置づける必要がある。

なお、なぜ式(86.3)に$x \\ge 73.2$のような下限が付いているのかを、小さな点$x = 2$で手計算してみよう。$\\psi(2) = \\log 2$に対し、$2^4 = 16 < 19.683 = (2.7)^3 < e^3$から$\\log 2 < \\frac{3}{4}$が従うため、左辺は$\\lvert\\psi(2) - 2\\rvert = 2 - \\log 2 > 1.25$である。一方、$\\sqrt{2} < \\frac{3}{2}$、$(\\log 2)^2 < \\frac{9}{16}$、$\\pi > 3$を用いると右辺は

$$
\\begin{aligned}
\\frac{\\sqrt{2}\\,(\\log 2)^2}{8\\pi}
&< \\frac{\\frac{3}{2}\\cdot\\frac{9}{16}}{24} \\\\
&= \\frac{9}{256} < 0.04 < 1.25 < \\lvert\\psi(2) - 2\\rvert
\\end{aligned}
$$

となり、$x = 2$では式(86.3)が成り立たない。この計算が示すのは、式(86.3)が$x \\ge 2$全域までは広がらないという事実であり、閾値$73.2$が最小値であることまでは主張しない。

また<!--ref:prime-map#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->を用いれば$\\psi(x) = \\log\\operatorname{lcm}(1, 2, \\dots, \\lfloor x\\rfloor)$と書けるから、たとえば$x = 100$では$L_{100} = 2^6 \\cdot 3^4 \\cdot 5^2 \\cdot 7^2 \\cdot \\prod_{11 \\le p \\le 97} p$となり、この$1$点における不等式(86.3)の成立を浮動小数点近似に頼らず初等的な素因数分解と対数評価だけで手計算検証できる（<!--ex:verification-stages#exr-86-3|問題 {n}.3-->[問題 86.3](../exercises/ex86.md#exr-86-3)<!--/ex-->）。しかし$x = 100$という有限点の確認はどれほど精密に確かめても有界範囲の検算にとどまり、無限遠$x \\to \\infty$にわたる素数分布全体の精度を保証しないのは<!--ref:zeros#sec-17-5|第{n}章 §{n}.5-->[第17章 §17.5](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#sec-17-5)<!--/ref-->で確認した通りである。対照的に、命題監査と公開の3条件検査を経た\`RiemannHypothesis\`およびディリクレGRHは、すべての$x \\ge 2$を貫く素数分布の対数因子付きの平方根精度へ直結している。

::: tip ここを覚えておこう（後の章への伏線）：標準のRH・GRHから具体的な素数分布の全体精度へ
本章で<!--ch:original-main-inequality-cells-->[第82章](./ch82-original-main-inequality-and-cell-expansion.md)<!--/ch-->から続いた第XVI部「証明の版と検証」が完結し、いよいよ最後の第XVII部「素数の問いに帰る」（<!--ch:unconditional-consequences..epilogue-->[第87章](./ch87-consequences-for-primes.md)〜[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->）へ進みます。直前で見た$\\psi(100)$は素数冪を重み付きで足す関数$\\psi(x)$の$1$点での値ですが、素数全体での誤差が小さく抑えられても、たとえば偶素数$2$を除いた素数を$4$で割って$1$余る素数と$3$余る素数に分けたとき、両者に逆向きのずれがあれば足し合わせた全体では打ち消し合いかねません。片方ずつ取り出しても同じ精度を保てるのでしょうか。次章の<!--ch:unconditional-consequences-->[第87章](./ch87-consequences-for-primes.md)<!--/ch-->では固定した法$q$（$\\gcd(a, q) = 1$）の算術級数について、素数冪込みの$\\psi(x; q, a)$と素数のみを数える$\\pi(x; q, a)$それぞれの対数因子付き平方根誤差（定数は法$q$に依存）をディリクレGRHから導き、さらに法$q$を動かしたときの限界を見定めます。続いて<!--ch:abelian-dedekind-short-intervals..least-nonresidue-primality-->[第88章](./ch88-abelian-fields-and-short-interval-primes.md)〜[第89章](./ch89-conductor-uniformity-and-primality-witnesses.md)<!--/ch-->と<!--ch:epilogue-->[終章](./ch90-beyond-riemann-hypothesis.md)<!--/ch-->では、2次体・有限アーベル拡大のデデキントゼータ関数、短区間の素数に残る「$\\log x$因子の壁」、導手に一様な小さな証人、そして残る未解決問題へと進みます。
:::

---

<a id="sec-86-5"></a>
## §86.5 演習問題

---

<a id="col-86-01"></a>
::: info 章末余白コラム：機械は何を信頼しようとしたか——Automathから四色定理・ケプラー予想へ
数学の証明を形式化して計算機で検査する試みは、2026年に突然始まったわけではない。その原点と歩みを振り返ると、時代ごとに「人間は何を機械に委ね、何を最後に信頼しようとしたのか」という問いの移り変わりが見えてくる。

最初期の証明チェッカーとして知られる**Automath**は、オランダの数学者**ニコラース・ホーヴァート・ド・ブラウン**（Nicolaas Govert de Bruijn）によって1960年代後半に開発が始まった（[\`[Auto12]\`](../references/bibliography.md#bib-auto12)）。ド・ブラウンが目指したのは、計算機に自動で難問を解かせることではなく、人間が書いた数学の証明から曖昧さや暗黙の仮定を取り除き、型理論に基づくごく少数の基本規則で機械的に検算できる言語を作ることであった。

それから約$40$年後、ループのない有限平面グラフの$4$彩色可能性を問う**四色定理**の形式化が、**ジョルジュ・ゴンティエ**（Georges Gonthier）らによって証明支援系**Coq**の上で達成された（2005年に形式化を達成し、2008年に論考[\`[Gon08]\`](../references/bibliography.md#bib-gon08)として報告）。1976年の最初の証明では、多数の可約配置の検査を専用の計算機プログラムに依存したため、そのプログラム自体の正しさを人間が保証できるのかという議論が残った。ゴンティエらの形式化は、その専用プログラムの実行結果を外から信用する代わりに、グラフの表現とアルゴリズムの正当性証明そのものをCoqの単一カーネルの中で形式化し、信頼の根拠を汎用的な型検査器$1$つへ集約した画期的な仕事であった。

さらに3次元空間における球の最密充填を巡る**ケプラー予想**では、**トマス・ヘイルズ**（Thomas Hales）らの**Flyspeck**プロジェクトが、**HOL Light**と**Isabelle**という複数の証明支援系を用いて形式証明を完成させ、2017年に論文[\`[Hal17]\`](../references/bibliography.md#bib-hal17)として報告した。膨大な数の非線形不等式と線形計画法の計算を伴う元論文の査読が難航した末に、形式検証によって計算部分と組合せ論的場合分けを証明支援系の上で統合的に検査した例である（もっとも複数の証明支援系や外部計算の結果をつなぐ場面では、系間の接続部分の信頼という論点も残る）。

これら20世紀後半から2010年代までの代表的な形式証明では、人間が先に作り上げた数学的証明や計算計画を、計算ミスの余地をなくすために機械の言葉へ翻訳する進め方がとられてきた。これに対し、2026年の[\`[Alp26]\`](../references/bibliography.md#bib-alp26)や[\`[Ser26]\`](../references/bibliography.md#bib-ser26)では、まず計算機上で独立チェッカーを通過する巨大な形式証明が現れ、そのあとで人間がその骨格を読み解き再構成して理解を追いかけるという、逆向きの協働が本格的に姿を現した。機械のカーネルが保証する形式的正当性と、人間が言葉と概念で掴み取る数学的理解——その両輪をどう噛み合わせるかが、これからの数学の新しい課題になっている。
:::
`,e=`# 第<!--chnum:verification-stages-->86<!--/chnum-->章 演習問題

<a id="exr-86-1"></a>
### 問題 86.1（計算・証明｜★★☆）
<!--ref:verification-stages#sec-86-1|第{n}章 §{n}.1-->[第86章 §86.1](../chapters/ch86-verification-stages.md#sec-86-1)<!--/ref-->の有限非循環宣言グラフ（<!--ref:verification-stages#def-86-1|定義 {n}.1-->[定義 86.1](../chapters/ch86-verification-stages.md#def-86-1)<!--/ref-->・<!--ref:verification-stages#thm-86-1|定理 {n}.1-->[定理 86.1](../chapters/ch86-verification-stages.md#thm-86-1)<!--/ref-->）と<!--ref:verification-stages#sec-86-2|§{n}.2-->[§86.2](../chapters/ch86-verification-stages.md#sec-86-2)<!--/ref-->の商写像の性質（<!--ref:verification-stages#prop-86-1|命題 {n}.1-->[命題 86.1](../chapters/ch86-verification-stages.md#prop-86-1)<!--/ref-->）について、次の各問に答えよ。

1. $7$つの頂点$V = V_{\\mathrm{ax}} \\sqcup V_{\\mathrm{def}}$（$V_{\\mathrm{ax}} = \\{a_1, a_2, a_3\\}$、$V_{\\mathrm{def}} = \\{u_1, u_2, m, c\\}$）からなる有限非循環宣言グラフを考え、各頂点の直接依存集合$\\operatorname{Dep}(v)$が

   $$
   \\begin{aligned}
   \\operatorname{Dep}(a_1) &= \\emptyset, & \\operatorname{Dep}(a_2) &= \\{a_1\\}, \\\\
   \\operatorname{Dep}(a_3) &= \\emptyset, & \\operatorname{Dep}(u_1) &= \\{a_1\\}, \\\\
   \\operatorname{Dep}(u_2) &= \\{u_1, a_2\\}, & \\operatorname{Dep}(m) &= \\{u_2\\}, \\\\
   \\operatorname{Dep}(c) &= \\{u_1, a_3\\}
   \\end{aligned}
   $$

   で与えられているとする（$a_2$は公理でありながら既存の公理$a_1$の型に依存する例、$c$は課題モジュール側の未証明宣言とする）。再帰式(86.1)に従って全$7$頂点の依存公理集合$\\operatorname{Ax}(v)$を順に計算し、これが<!--ref:verification-stages#thm-86-1|定理 {n}.1-->[定理 86.1](../chapters/ch86-verification-stages.md#thm-86-1)<!--/ref-->の到達可能集合$\\operatorname{Reach}_{\\mathrm{ax}}(v)$と一致することを確認せよ。

   また、背景となる等号や型$\\mathrm{Nat}$（ここで$\\mathrm{Nat}$はLeanの非負整数型）・反射律などを頂点集合から省き、公理$a_{\\mathrm{bad}} : \\mathrm{False}$、定義$P : \\mathrm{Prop} := (\\mathrm{fun}\\ \\_ : \\mathrm{False} \\mapsto (0 : \\mathrm{Nat}) = 0)\\ a_{\\mathrm{bad}}$、および証明項（値）として$(0 : \\mathrm{Nat}) = 0$の反射律を明示した項をもつ定理$d : P$の$3$頂点からなる**還元前の宣言模型**を考える（これは実環境の実行例ではなくグラフ上の模型である）。もし監査プログラムが「証明項・定義本体の値における依存辺$\\operatorname{Dep}_{\\mathrm{val}}(v)$だけ」をたどり「型表現に現れる依存辺$\\operatorname{Dep}_{\\mathrm{type}}(v)$」を無視した場合、依存公理集合が実際より過少に報告されることをこの$3$頂点の模型で確認せよ。
2. $5$元集合$X = \\{0, 1, 2, 3, 4\\}$上に二項関係$r := \\{(0, 2), (3, 2), (1, 4)\\}$を定める。<!--ref:verification-stages#prop-86-1|命題 {n}.1-->[命題 86.1](../chapters/ch86-verification-stages.md#prop-86-1)<!--/ref-->で構成した同値閉包$\\sim_r$による同値類（商集合$X/{\\sim_r}$）をすべて求め、$\\pi_0(x) = \\pi_0(y)$であるのに$(x, y) \\notin r$となる順序対$(x, y) \\in X \\times X$をすべて列挙せよ。さらに一般の集合$X$と任意の二項関係$r \\subseteq X \\times X$に対し、標準商写像$\\pi_0\\colon X \\to X/{\\sim_r}$が次の普遍性を満たすことを証明せよ：任意の集合$Y$と写像$f\\colon X \\to Y$について、「すべての$x \\in X$で$\\bar{f}(\\pi_0(x)) = f(x)$となる写像$\\bar{f}\\colon X/{\\sim_r} \\to Y$が存在すること」は「すべての$(a, b) \\in r$に対して$f(a) = f(b)$が成り立つこと」と同値であり、存在するとき$\\bar{f}$はただ$1$つに限られる。

::: details ヒント
1. 逆位相順序$a_1, a_3, a_2, u_1, u_2, m, c$の順に式(86.1)を当てはめると迷いません。後半の$3$頂点模型では、$P$の定義値に$a_{\\mathrm{bad}}$が現れ、$d$の型に$P$が現れるのに対し、$d$の値は$a_{\\mathrm{bad}}$にも$P$にも直接は依存しないことに注目します。
2. $r$を無向グラフの辺とみなして連結成分へ分けると$\\sim_r$の同値類が見えます。普遍性の十分性には<!--ref:verification-stages#prop-86-1|命題 {n}.1-->[命題 86.1](../chapters/ch86-verification-stages.md#prop-86-1)<!--/ref--> (2)を用い、像$f(C)$が$1$元集合になることから代表元を選ばずに写像を定められます。一意性には$\\pi_0$の全射性を使います。
:::

::: details 解答
1. **依存公理集合の手計算**：$a_1, a_3, a_2, u_1, u_2, m, c$はこの順に$(v_i, v_j) \\in E \\implies j < i$を満たす逆位相順序になっている。式(86.1)を順に適用すると、

   $$
   \\begin{aligned}
   \\operatorname{Ax}(a_1) &= \\{a_1\\}, \\\\
   \\operatorname{Ax}(a_3) &= \\{a_3\\}, \\\\
   \\operatorname{Ax}(a_2) &= \\{a_2\\} \\cup \\operatorname{Ax}(a_1) = \\{a_1, a_2\\}, \\\\
   \\operatorname{Ax}(u_1) &= \\operatorname{Ax}(a_1) = \\{a_1\\}, \\\\
   \\operatorname{Ax}(u_2) &= \\operatorname{Ax}(u_1) \\cup \\operatorname{Ax}(a_2) = \\{a_1, a_2\\}, \\\\
   \\operatorname{Ax}(m) &= \\operatorname{Ax}(u_2) = \\{a_1, a_2\\}, \\\\
   \\operatorname{Ax}(c) &= \\operatorname{Ax}(u_1) \\cup \\operatorname{Ax}(a_3) = \\{a_1, a_3\\}
   \\end{aligned}
   $$

   を得る。各頂点からの有向経路をたどると、たとえば$m$からは$m \\to u_2 \\to a_2 \\to a_1$および$m \\to u_2 \\to u_1 \\to a_1$によって$V_{\\mathrm{ax}}$の元$a_1, a_2$に到達し（$a_3$へは経路がない）、$c$からは$a_1, a_3$に到達するため、すべて$\\operatorname{Reach}_{\\mathrm{ax}}(v)$と一致している。なお$a_2$は公理でありながら出辺$a_2 \\to a_1$を持つため葉ではないが、<!--ref:verification-stages#thm-86-1|定理 {n}.1-->[定理 86.1](../chapters/ch86-verification-stages.md#thm-86-1)<!--/ref--> (1)の通り到達可能公理集合と完全に一致する。

   **型の参照を無視すると過少報告になる$3$頂点の模型**：背景の等号や型$\\mathrm{Nat}$・反射律を頂点から省いた$V_{\\mathrm{ax}} = \\{a_{\\mathrm{bad}}\\},\\ V_{\\mathrm{def}} = \\{P, d\\}$の$3$頂点模型において、還元前の各宣言の依存辺を調べる。

   - $P : \\mathrm{Prop} := (\\mathrm{fun}\\ \\_ : \\mathrm{False} \\mapsto (0 : \\mathrm{Nat}) = 0)\\ a_{\\mathrm{bad}}$は、型\`Prop\`には公理を含まないが、還元前の**値**の中に$a_{\\mathrm{bad}}$が現れるため$\\operatorname{Dep}_{\\mathrm{val}}(P) = \\{a_{\\mathrm{bad}}\\}$、$\\operatorname{Dep}_{\\mathrm{type}}(P) = \\emptyset$となる（$P$を展開して簡約すれば$(0 : \\mathrm{Nat}) = 0$へ還元される）。
   - 定理$d : P$は、**型**に$P$が現れるため$\\operatorname{Dep}_{\\mathrm{type}}(d) = \\{P\\}$である一方、**値**は$(0 : \\mathrm{Nat}) = 0$の反射律を明示した項であって$a_{\\mathrm{bad}}$にも$P$にも直接は依存しないため$\\operatorname{Dep}_{\\mathrm{val}}(d) = \\emptyset$である。

   したがって型と値の双方を含めた正しい依存グラフでは経路$d \\to P \\to a_{\\mathrm{bad}}$が存在し、$\\operatorname{Ax}(d) = \\{a_{\\mathrm{bad}}\\}$が報告される。ところがもし型依存$\\operatorname{Dep}_{\\mathrm{type}}$を無視し、値の依存辺$\\operatorname{Dep}_{\\mathrm{val}}$だけをたどる誤った監査を行うと、$\\operatorname{Dep}_{\\mathrm{val}}(d) = \\emptyset$の時点で探索が止まるため依存公理が$\\emptyset$（$0$個）と過少報告され、$P$の値に含まれていた$a_{\\mathrm{bad}}$を見落としてしまう。

2. **同値類と非$r$対の列挙**：$r = \\{(0, 2), (3, 2), (1, 4)\\}$が張る無向連結成分は$\\{0, 2, 3\\}$と$\\{1, 4\\}$の$2$つである。実際、$0 \\sim_r 2$かつ$2 \\sim_r 3$より$0 \\sim_r 3$、$1 \\sim_r 4$ゆえ、同値類は

   $$
   \\begin{aligned}
   C_1 &= \\{0, 2, 3\\}, \\\\
   C_2 &= \\{1, 4\\}
   \\end{aligned}
   $$

   の$2$個であり、$X/{\\sim_r} = \\{C_1, C_2\\}$となる。同じ同値類に属する順序対は$C_1 \\times C_1$の$9$個と$C_2 \\times C_2$の$4$個の計$13$個あり、そこから$r$の元$3$個を除いた次の$10$個が「$\\pi_0(x) = \\pi_0(y)$かつ$(x, y) \\notin r$」を満たす順序対である：

   $$
   \\begin{aligned}
   &(0, 0),\\ (2, 2),\\ (3, 3),\\ (1, 1),\\ (4, 4), \\\\
   &(2, 0),\\ (2, 3),\\ (0, 3),\\ (3, 0),\\ (4, 1).
   \\end{aligned}
   $$

   **普遍性の証明**：
   - （$\\implies$）$f = \\bar{f} \\circ \\pi_0$を満たす写像$\\bar{f}\\colon X/{\\sim_r} \\to Y$が存在するとする。任意の$(a, b) \\in r$に対して、<!--ref:verification-stages#prop-86-1|命題 {n}.1-->[命題 86.1](../chapters/ch86-verification-stages.md#prop-86-1)<!--/ref--> (1)より$a \\sim_r b$すなわち$\\pi_0(a) = \\pi_0(b)$が成り立つから、$f(a) = \\bar{f}(\\pi_0(a)) = \\bar{f}(\\pi_0(b)) = f(b)$となる。
   - （$\\Longleftarrow$）すべての$(a, b) \\in r$で$f(a) = f(b)$が成り立つとする。同命題 (2)を$\\pi = f,\\ Q = Y$として適用すれば、すべての$x, x' \\in X$について$x \\sim_r x' \\implies f(x) = f(x')$が成り立つ。任意の同値類$C \\in X/{\\sim_r}$は少なくとも$1$つの元を含むため、像集合$f(C) := \\{f(x) : x \\in C\\} \\subseteq Y$は空でなく、しかも任意の$x, x' \\in C$が$x \\sim_r x'$より$f(x) = f(x')$を満たすため、$f(C)$はちょうど$1$つの元からなる$1$元集合である。そこで代表元を個別に選ぶことなく$\\bar{f}(C)$を$f(C)$のただ$1$つの元として定義すれば写像$\\bar{f}\\colon X/{\\sim_r} \\to Y$が良定義に定まり、任意の$x \\in X$について$x \\in \\pi_0(x)$ゆえ$f(x) \\in f(\\pi_0(x)) = \\{\\bar{f}(\\pi_0(x))\\}$、すなわち$\\bar{f}(\\pi_0(x)) = f(x)$を満たす。
   - （一意性）別の写像$\\bar{g}\\colon X/{\\sim_r} \\to Y$も$\\bar{g} \\circ \\pi_0 = f$を満たすとする。任意の$C \\in X/{\\sim_r}$は非空の同値類ゆえある$x \\in X$で$C = \\pi_0(x)$と書ける（$\\pi_0$は全射）。したがって$\\bar{g}(C) = \\bar{g}(\\pi_0(x)) = f(x) = \\bar{f}(\\pi_0(x)) = \\bar{f}(C)$となり、$\\bar{g} = \\bar{f}$が従う。$\\blacksquare$
:::

---

<a id="exr-86-2"></a>
### 問題 86.2（証明・反例｜★★☆）
<!--ref:verification-stages#sec-86-3|第{n}章 §{n}.3-->[第86章 §86.3](../chapters/ch86-verification-stages.md#sec-86-3)<!--/ref-->の<!--ref:verification-stages#prop-86-2|命題 {n}.2-->[命題 86.2](../chapters/ch86-verification-stages.md#prop-86-2)<!--/ref-->に続き、共通仕様のずれと複数検査器の結合規則の違いを解析しよう。

1. 入力空間を$\\mathcal{I}$、真の妥当入力集合を$\\mathcal{V} \\subseteq \\mathcal{I}$、全検査器が共通に参照する形式仕様の適合集合を$\\mathcal{S} \\subseteq \\mathcal{I}$とし、仕様のずれ集合を$\\Delta_{\\mathrm{spec}} := \\mathcal{S} \\setminus \\mathcal{V}$と定める。整数$m \\in \\mathbb{N}$（$m \\ge 1$）に対して各検査器$C_j\\colon \\mathcal{I} \\to \\{\\mathsf{Accept}, \\mathsf{Reject}, \\mathsf{Inconclusive}\\}$（$j = 1, \\dots, m$）の仕様外誤受理集合$B_j$と全員の共通受理集合$A_{\\mathrm{all}}$を

   $$
   \\begin{aligned}
   B_j &:= \\{x \\in \\mathcal{I} \\setminus \\mathcal{S} : C_j(x) = \\mathsf{Accept}\\}, \\\\
   A_{\\mathrm{all}} &:= \\bigl\\{x \\in \\mathcal{I} : \\forall j \\in \\{1, \\dots, m\\}, \\\\
   &\\qquad\\quad C_j(x) = \\mathsf{Accept}\\bigr\\}
   \\end{aligned}
   $$

   とおく。

   同命題と同様に全員$\\mathsf{Accept}$なら$\\mathsf{Accept}$、誰か$\\mathsf{Reject}$なら$\\mathsf{Reject}$、それ以外は$\\mathsf{Inconclusive}$を返す結合検査器$C_{\\mathrm{and}}$の真の妥当性に対する誤受理集合$E_{\\mathrm{and}} := \\{x \\in \\mathcal{I} \\setminus \\mathcal{V} : C_{\\mathrm{and}}(x) = \\mathsf{Accept}\\}$について、一般の$\\mathcal{V}, \\mathcal{S} \\subseteq \\mathcal{I}$のもとで恒等式

   $$
   E_{\\mathrm{and}} = \\bigl(\\Delta_{\\mathrm{spec}} \\cap A_{\\mathrm{all}}\\bigr) \\cup \\left(\\left(\\bigcap_{j=1}^m B_j\\right) \\setminus \\mathcal{V}\\right)
   $$

   および包含関係$E_{\\mathrm{and}} \\subseteq \\Delta_{\\mathrm{spec}} \\cup \\bigcap_{j=1}^m B_j$が成り立つことを証明せよ。

   さらに「$\\Delta_{\\mathrm{spec}} \\subseteq A_{\\mathrm{all}}$（すべての$j$とすべての$x \\in \\Delta_{\\mathrm{spec}}$で$C_j(x) = \\mathsf{Accept}$）かつ$\\mathcal{V} \\subseteq \\mathcal{S}$」ならば等号$E_{\\mathrm{and}} = \\Delta_{\\mathrm{spec}} \\cup \\bigcap_{j=1}^m B_j$が成り立つことを示し、逆に仮定$\\mathcal{V} \\subseteq \\mathcal{S}$を外すと$\\Delta_{\\mathrm{spec}} \\subseteq A_{\\mathrm{all}}$を満たしていても等号が成り立たない具体的な反例を構成せよ。また、独立な検査器を追加して$m$を増やしても誤受理が必ずしも真に狭くなるとは限らず、とくに同じ仕様ずれの入力を全検査器が受理すれば残ってしまう理由を簡潔に説明せよ。
2. 以下では仕様が真の妥当性と一致する設定$\\mathcal{S} = \\mathcal{V}$（したがって$B_j = \\{x \\in \\mathcal{I} \\setminus \\mathcal{V} : C_j(x) = \\mathsf{Accept}\\}$）に戻す。$4$つの入力$\\mathcal{I} = \\{x_1, x_2, x_3, x_4\\}$と真の妥当集合$\\mathcal{V} = \\{x_1, x_2, x_3\\}$を考え、$2$つの$3$値検査器$C_1, C_2$について、全員一致の$C_{\\mathrm{and}}$とは別に、「少なくとも一方が$\\mathsf{Accept}$を返し、かつどちらも$\\mathsf{Reject}$を返さないときに限り$\\mathsf{Accept}$（誰かが$\\mathsf{Reject}$なら$\\mathsf{Reject}$、それ以外は$\\mathsf{Inconclusive}$）」と定める補完規則$C_{\\mathrm{or}}$を考える。
   - $C_1, C_2$がともに健全（$B_1 = B_2 = \\emptyset$）であるとき、$C_{\\mathrm{or}}$も健全であり、しかも$x_1$で$C_1$が未対応構文のため$\\mathsf{Inconclusive}$、$x_2$で$C_2$がメモリ不足のため$\\mathsf{Inconclusive}$を返す表を作ると$C_{\\mathrm{or}}$が$C_{\\mathrm{and}}$より広く妥当入力を受理できることを具体例で示せ。
   - 一方、$C_1$が$x_4 \\notin \\mathcal{V}$を誤受理するバグ（$B_1 = \\{x_4\\}$）を持ち、$C_2$が$x_4$に対して判定不能（$C_2(x_4) = \\mathsf{Inconclusive}$）を返すとき、$C_{\\mathrm{and}}$は健全を保つのに$C_{\\mathrm{or}}$は不健全になってしまうことを具体表で証明せよ。

::: details ヒント
1. 任意の$x \\in \\mathcal{I} \\setminus \\mathcal{V}$が$A_{\\mathrm{all}}$に入る条件を「$x \\in \\mathcal{S}$か$x \\notin \\mathcal{S}$か」で場合分けすると恒等式が得られます。反例には$2$元集合$\\mathcal{I} = \\{u, v\\}$上で$\\mathcal{V} = \\{u\\},\\ \\mathcal{S} = \\{v\\}$とし、全検査器がすべて$\\mathsf{Accept}$を返す模型を試します。
2. 前半では$C_1(x_1) = \\mathsf{Inconclusive},\\ C_2(x_1) = \\mathsf{Accept}$および$C_1(x_2) = \\mathsf{Accept},\\ C_2(x_2) = \\mathsf{Inconclusive}$のように役割を分け、後半では$x_4$に対する$C_1, C_2$の出力差を比べます。
:::

::: details 解答
1. **恒等式・包含関係・等号条件**：$E_{\\mathrm{and}} = (\\mathcal{I} \\setminus \\mathcal{V}) \\cap A_{\\mathrm{all}}$であり、$\\mathcal{I}$を$\\mathcal{S}$と$\\mathcal{I} \\setminus \\mathcal{S}$に分割して調べる。

   - $x \\in \\mathcal{S}$のとき：$x \\in (\\mathcal{I} \\setminus \\mathcal{V}) \\cap A_{\\mathrm{all}}$であることは、$x \\in (\\mathcal{S} \\setminus \\mathcal{V}) \\cap A_{\\mathrm{all}} = \\Delta_{\\mathrm{spec}} \\cap A_{\\mathrm{all}}$と同値である。
   - $x \\in \\mathcal{I} \\setminus \\mathcal{S}$のとき：$x \\in A_{\\mathrm{all}}$はすべての$j$で$x \\in B_j$、すなわち$x \\in \\bigcap_{j=1}^m B_j$と同値であるから、$x \\in (\\mathcal{I} \\setminus \\mathcal{V}) \\cap A_{\\mathrm{all}}$であることは$x \\in \\bigl(\\bigcap_{j=1}^m B_j\\bigr) \\setminus \\mathcal{V}$と同値である。

   両者を合わせれば恒等式

   $$
   E_{\\mathrm{and}} = \\bigl(\\Delta_{\\mathrm{spec}} \\cap A_{\\mathrm{all}}\\bigr) \\cup \\left(\\left(\\bigcap_{j=1}^m B_j\\right) \\setminus \\mathcal{V}\\right)
   $$

   が直ちに成り立つ。さらに$\\Delta_{\\mathrm{spec}} \\cap A_{\\mathrm{all}} \\subseteq \\Delta_{\\mathrm{spec}}$および$\\bigl(\\bigcap_{j=1}^m B_j\\bigr) \\setminus \\mathcal{V} \\subseteq \\bigcap_{j=1}^m B_j$より、包含関係$E_{\\mathrm{and}} \\subseteq \\Delta_{\\mathrm{spec}} \\cup \\bigcap_{j=1}^m B_j$を得る。

   次に、$\\Delta_{\\mathrm{spec}} \\subseteq A_{\\mathrm{all}}$かつ$\\mathcal{V} \\subseteq \\mathcal{S}$と仮定する。$\\Delta_{\\mathrm{spec}} \\subseteq A_{\\mathrm{all}}$より第$1$項は$\\Delta_{\\mathrm{spec}} \\cap A_{\\mathrm{all}} = \\Delta_{\\mathrm{spec}}$となる。また$\\mathcal{V} \\subseteq \\mathcal{S}$と$B_j \\subseteq \\mathcal{I} \\setminus \\mathcal{S}$より$\\mathcal{V} \\cap B_j = \\emptyset$であるため、$\\bigl(\\bigcap_{j=1}^m B_j\\bigr) \\setminus \\mathcal{V} = \\bigcap_{j=1}^m B_j$となる。よって上の恒等式から$E_{\\mathrm{and}} = \\Delta_{\\mathrm{spec}} \\cup \\bigcap_{j=1}^m B_j$が従う。

   **$\\mathcal{V} \\subseteq \\mathcal{S}$を外したときの反例**：相異なる$2$元からなる入力空間$\\mathcal{I} := \\{u, v\\}$上に$\\mathcal{V} := \\{u\\},\\ \\mathcal{S} := \\{v\\}$とおき、すべての$j \\in \\{1, \\dots, m\\}$に対して$C_j(u) = C_j(v) = \\mathsf{Accept}$と定める。このとき$A_{\\mathrm{all}} = \\{u, v\\}$かつ$\\Delta_{\\mathrm{spec}} = \\mathcal{S} \\setminus \\mathcal{V} = \\{v\\} \\subseteq A_{\\mathrm{all}}$が成り立ち、さらに$u \\in \\mathcal{I} \\setminus \\mathcal{S}$で全検査器が受理するため$\\bigcap_{j=1}^m B_j = \\{u\\}$となる。したがって右辺は$\\Delta_{\\mathrm{spec}} \\cup \\bigcap_{j=1}^m B_j = \\{u, v\\}$であるのに対し、$u \\in \\mathcal{V}$は誤受理集合に含まれないため左辺は$E_{\\mathrm{and}} = \\{v\\}$となり、等号は成立しない。

   **検査器追加の限界**：新たな検査器$C_{m+1}$を追加したとき、既存の誤受理入力$x_0 \\in E_{\\mathrm{and}}$が追加後も誤受理として残るのは、追加した$C_{m+1}$も当該の$x_0$を受理する（$C_{m+1}(x_0) = \\mathsf{Accept}$）場合に限られる（$C_{m+1}(x_0)$が$\\mathsf{Reject}$や$\\mathsf{Inconclusive}$であれば$x_0$は全員一致の受理集合から外れる）。たとえば$\\mathcal{I} = \\{x_{\\mathrm{ok}}, x_{\\mathrm{gap}}\\}$、$\\mathcal{V} = \\{x_{\\mathrm{ok}}\\}$、$\\mathcal{S} = \\{x_{\\mathrm{ok}}, x_{\\mathrm{gap}}\\}$（$\\Delta_{\\mathrm{spec}} = \\{x_{\\mathrm{gap}}\\}$）において、既存の$C_1, \\dots, C_m$だけでなく追加した仕様準拠の検査器$C_{m+1}$（$B_{m+1} = \\emptyset$）も$x_{\\mathrm{gap}} \\in \\mathcal{S}$を$\\mathsf{Accept}$すれば、追加後も$E_{\\mathrm{and}} = \\{x_{\\mathrm{gap}}\\}$のまま縮まない。したがって共通仕様や命題定義の監査を独立検査器の増設だけで代替することはできない。

2. **健全性と補完規則・全員一致規則の比較**：ここでは$\\mathcal{S} = \\mathcal{V}$とし、各検査器$C_j$の誤受理集合を$B_j = \\{x \\in \\mathcal{I} \\setminus \\mathcal{V} : C_j(x) = \\mathsf{Accept}\\}$とおく（以下の表では$\\mathsf{A} := \\mathsf{Accept},\\ \\mathsf{R} := \\mathsf{Reject},\\ \\mathsf{I} := \\mathsf{Inconclusive}$と略記する）。

   - **両検査器が健全な場合**：$B_1 = B_2 = \\emptyset$と仮定する。任意の$x \\in \\mathcal{I} \\setminus \\mathcal{V}$に対して$C_1(x) \\ne \\mathsf{Accept}$かつ$C_2(x) \\ne \\mathsf{Accept}$であるから、「少なくとも一方が$\\mathsf{Accept}$」という条件は成立せず、$C_{\\mathrm{or}}(x) \\ne \\mathsf{Accept}$となる。よって$C_{\\mathrm{or}}$も健全である。具体例として次の表を定める（$x_4 \\notin \\mathcal{V}$は両者$\\mathsf{R}$）：

     | 入力 | $\\mathcal{V}$所属 | $C_1$ | $C_2$ | $C_{\\mathrm{and}}$ | $C_{\\mathrm{or}}$ |
     | :--- | :--- | :--- | :--- | :--- | :--- |
     | $x_1$ | 妥当 | $\\mathsf{I}$ | $\\mathsf{A}$ | $\\mathsf{I}$ | $\\mathsf{A}$ |
     | $x_2$ | 妥当 | $\\mathsf{A}$ | $\\mathsf{I}$ | $\\mathsf{I}$ | $\\mathsf{A}$ |
     | $x_3$ | 妥当 | $\\mathsf{A}$ | $\\mathsf{A}$ | $\\mathsf{A}$ | $\\mathsf{A}$ |
     | $x_4$ | 非妥当 | $\\mathsf{R}$ | $\\mathsf{R}$ | $\\mathsf{R}$ | $\\mathsf{R}$ |

     この例では$C_{\\mathrm{and}}$が$x_3$しか受理できないのに対し、$C_{\\mathrm{or}}$は$x_1, x_2, x_3$のすべてを健全に受理できる。

   - **片方に誤受理バグがある場合**：上の表から$x_4$での出力だけを$C_1(x_4) = \\mathsf{A}$、$C_2(x_4) = \\mathsf{I}$に変更する（$B_1 = \\{x_4\\},\\ B_2 = \\emptyset$）。このとき$x_4$に対して$C_2(x_4) \\ne \\mathsf{Accept}$ゆえ$C_{\\mathrm{and}}(x_4) = \\mathsf{I} \\ne \\mathsf{Accept}$となり、$C_{\\mathrm{and}}$は健全性を保つ（$\\mathcal{I} \\setminus \\mathcal{V} = \\{x_4\\}$で誤受理なし）。ところが$C_{\\mathrm{or}}$では「$C_1(x_4) = \\mathsf{A}$かつ誰も$\\mathsf{R}$を返していない」ため$C_{\\mathrm{or}}(x_4) = \\mathsf{A}$となり、不健全に陥る。

   したがって$\\mathsf{Inconclusive}$を含む実環境で「どちらかが通ればよい」とするか「全員通過を要求するか」は、前提とする健全性の信頼度に応じて決まる。$\\blacksquare$
:::

---

<a id="exr-86-3"></a>
### 問題 86.3（計算・証明｜★★★）
<!--ref:verification-stages#sec-86-4|第{n}章 §{n}.4-->[第86章 §86.4](../chapters/ch86-verification-stages.md#sec-86-4)<!--/ref-->で概説したシェーンフェルトの明示的素数評価式(86.3)：

$$
\\bigl\\lvert \\psi(x) - x \\bigr\\rvert < \\frac{\\sqrt{x}\\,(\\log x)^2}{8\\pi} \\qquad (x \\ge 73.2)
$$

を$x = 100$において手計算で検証し、有限個の検算と全$x \\ge 73.2$での成立の意味を区別せよ。

1. <!--ref:prime-map#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](../chapters/ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref-->および$e^{\\psi(x)} = \\operatorname{lcm}(1, 2, \\dots, \\lfloor x\\rfloor)$を用いて、$L_{100} := \\operatorname{lcm}(1, 2, \\dots, 100)$の素因数分解が

   $$
   L_{100} = 2^6 \\cdot 3^4 \\cdot 5^2 \\cdot 7^2 \\cdot \\prod_{11 \\le p \\le 97} p
   $$

   であり$\\psi(100) = \\log L_{100}$であることを示せ。さらに浮動小数点の近似値に頼らず、以下の手順に沿って$x = 100$で式(86.3)が成り立つことを初等的不等式のみで厳密に証明せよ（参考として十進近似値では$\\psi(100) \\approx 94.0453,\\ \\lvert\\psi(100) - 100\\rvert \\approx 5.9547$、右辺は$\\frac{5(\\log 10)^2}{\\pi} \\approx 8.4382$となるが、近似値のみによる判定とは区別して行うこと）：
   - **(a)** $L_{100}$を$10^2$と$1000$超の$9$個の積$B_1 = 7 \\cdot 11 \\cdot 13,\\ B_2 = 17 \\cdot 59,\\ B_3 = 19 \\cdot 53,\\ B_4 = 29 \\cdot 37,\\ B_5 = 23 \\cdot 47,\\ B_6 = 31 \\cdot 41,\\ B_7 = 2^4 \\cdot 67,\\ B_8 = 3 \\cdot 7 \\cdot 61,\\ B_9 = 3^3 \\cdot 43$および残り$6$素数の積$C_1 = 71 \\cdot 97,\\ C_2 = 73 \\cdot 89,\\ C_3 = 79 \\cdot 83$へ組み替え、$2 \\times 10^{40} < L_{100} < 10^{41}$を示せ。
   - **(b)** 級数展開$\\log\\frac{1+u}{1-u} = 2\\sum_{k=0}^\\infty \\frac{u^{2k+1}}{2k+1}$（$\\lvert u\\rvert < 1$）を$u = \\frac{1}{3}$と$u = \\frac{1}{9}$へ適用して尾部和を等比級数で抑え、$0.6930 < \\log 2 < 0.6932$および$2.3021 < \\log 10 = 3\\log 2 + \\log\\frac{5}{4} < 2.3028$を導き、$92.77 < \\psi(100) < 94.42 < 100$、すなわち$\\lvert\\psi(100) - 100\\rvert < 7.23$を示せ。
   - **(c)** <!--ref:zeta-euler#thm-4-4|第{n}章 §{n}.4 定理 {n}.4-->[第4章 §4.4 定理 4.4](../chapters/ch04-zeta-and-euler-product.md#thm-4-4)<!--/ref-->（$\\zeta(2) = \\frac{\\pi^2}{6}$）に望遠鏡上界$\\frac{1}{n^2} < \\frac{1}{n - 1} - \\frac{1}{n}$（$n \\ge 3$）を用いて$\\pi < \\frac{13}{4}$を導き、$\\frac{\\sqrt{100}(\\log 100)^2}{8\\pi} = \\frac{5(\\log 10)^2}{\\pi} > 8.13 > 7.23 > \\lvert\\psi(100) - 100\\rvert$を完結せよ。
2. $x = 100$や任意の有界区間$[73.2, X_0]$で式(86.3)を確認してもリーマン予想の証明にはならない理由を述べたうえで、逆に**すべての実数$x \\ge 73.2$**で式(86.3)が成り立つと仮定すれば、<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 §{n}.1 定理 {n}.1-->[第31章 §31.1 定理 31.1](../chapters/ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->によってリーマン予想が厳密に従うことを証明せよ。

::: details ヒント
1. 素数$p \\le 100$について$p^k \\le 100$となる最大の指数$k = \\lfloor\\log 100 / \\log p\\rfloor$を求めます。$B_1, \\dots, B_9$と$C_1, C_2, C_3$の積を$10$のべき乗の桁ごとに粗く見積もると十進展開せずに上下界が得られます。
2. 有界区間$2 \\le x < 73.2$上では$\\lvert\\psi(x) - x\\rvert$が有限定数で抑えられ、$\\sqrt{x}(\\log x)^2 \\ge \\sqrt{2}(\\log 2)^2 > 0$から$O(\\sqrt{x}(\\log x)^2)$へ吸収できることを使います。
:::

::: details 解答
1. **$\\psi(100) = \\log L_{100}$と素因数分解**：<!--ref:prime-map#lem-3-1|第{n}章 補題 {n}.1-->[第3章 補題 3.1](../chapters/ch03-chebyshev-and-prime-error.md#lem-3-1)<!--/ref--> (1)より、$\\psi(100) = \\sum_{p \\le 100}\\lfloor\\frac{\\log 100}{\\log p}\\rfloor\\log p$である。各素数$p \\le 100$に対する最大の指数$k_p := \\lfloor\\frac{\\log 100}{\\log p}\\rfloor$（$p^{k_p} \\le 100 < p^{k_p + 1}$）を求めると、

   - $p = 2$：$2^6 = 64 \\le 100 < 128 = 2^7$より$k_2 = 6$。
   - $p = 3$：$3^4 = 81 \\le 100 < 243 = 3^5$より$k_3 = 4$。
   - $p = 5$：$5^2 = 25 \\le 100 < 125 = 5^3$より$k_5 = 2$。
   - $p = 7$：$7^2 = 49 \\le 100 < 343 = 7^3$より$k_7 = 2$。
   - $11 \\le p \\le 97$（$11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97$の$21$個）：$11^2 = 121 > 100$ゆえすべて$k_p = 1$。

   一方$L_{100} = \\operatorname{lcm}(1, 2, \\dots, 100)$の各素数$p \\le 100$の指数は$1$以上$100$以下の整数が割り切れる最大の$p$べきの指数$k_p$に等しいため、

   $$
   L_{100} = 2^6 \\cdot 3^4 \\cdot 5^2 \\cdot 7^2 \\cdot \\prod_{11 \\le p \\le 97} p
   $$

   かつ$\\psi(100) = \\log L_{100}$が成り立つ。

   **(a) $L_{100}$の初等上下界**：素因数を次のように組み替えて乗算する（$2^6 \\cdot 3^4 \\cdot 5^2 \\cdot 7^2 = (2^2 \\cdot 5^2) \\cdot 2^4 \\cdot (3 \\cdot 3^3) \\cdot (7 \\cdot 7)$と$11 \\le p \\le 97$の$21$素数を漏れなく重複なく配分する）：

   $$
   \\begin{aligned}
   B_1 &= 7 \\cdot 11 \\cdot 13 = 1001, & B_2 &= 17 \\cdot 59 = 1003, \\\\
   B_3 &= 19 \\cdot 53 = 1007, & B_4 &= 29 \\cdot 37 = 1073, \\\\
   B_5 &= 23 \\cdot 47 = 1081, & B_6 &= 31 \\cdot 41 = 1271, \\\\
   B_7 &= 2^4 \\cdot 67 = 1072, & B_8 &= 3 \\cdot 7 \\cdot 61 = 1281, \\\\
   B_9 &= 3^3 \\cdot 43 = 1161, & C_1 &= 71 \\cdot 97 = 6887, \\\\
   C_2 &= 73 \\cdot 89 = 6497, & C_3 &= 79 \\cdot 83 = 6557.
   \\end{aligned}
   $$

   よって$L_{100} = 10^2 \\cdot (B_1 B_2 \\cdots B_9) \\cdot (C_1 C_2 C_3)$である。下界については、すべての$i = 1, \\dots, 9$で$B_i > 1000$、さらに$C_1 > 6800,\\ C_2 > 6400,\\ C_3 > 6500$ゆえ

   $$
   C_1 C_2 C_3 > 6.8 \\times 6.4 \\times 6.5 \\times 10^9 = 282.88 \\times 10^9 > 2 \\times 10^{11}
   $$

   となり、$L_{100} > 10^2 \\cdot (10^3)^9 \\cdot 2 \\times 10^{11} = 2 \\times 10^{40}$を得る。上界については、

   $$
   \\begin{aligned}
   B_1 B_2 &= 1001 \\cdot 1003 = 1004003 < 1.005 \\times 10^6, \\\\
   B_3 B_7 &< 1010 \\cdot 1080 = 1.0908 \\times 10^6 < 1.1 \\times 10^6, \\\\
   B_4 B_5 &< 1080 \\cdot 1090 = 1.1772 \\times 10^6 < 1.18 \\times 10^6, \\\\
   B_6 B_8 &< 1280 \\cdot 1290 = 1.6512 \\times 10^6 < 1.66 \\times 10^6, \\\\
   B_9 &< 1.17 \\times 10^3
   \\end{aligned}
   $$

   より$B_1 \\cdots B_9 < 1.005 \\times 1.1 \\times 1.18 \\times 1.66 \\times 1.17 \\times 10^{27} < 1.31 \\times 1.95 \\times 10^{27} < 2.56 \\times 10^{27}$、また$C_1 C_2 C_3 < 6.9 \\times 6.5 \\times 6.6 \\times 10^9 < 45 \\times 6.6 \\times 10^9 = 2.97 \\times 10^{11} < 3 \\times 10^{11}$となる。したがって$L_{100} < 10^2 \\cdot 2.56 \\times 10^{27} \\cdot 3 \\times 10^{11} = 7.68 \\times 10^{40} < 10^{41}$が成り立つ。

   **(b) $\\log 2, \\log 10$と$\\psi(100)$の評価**：$\\lvert u\\rvert < 1$での級数展開$\\log\\frac{1+u}{1-u} = 2\\sum_{k=0}^\\infty \\frac{u^{2k+1}}{2k+1}$に$u = \\frac{1}{3}$（$\\frac{1+u}{1-u} = 2$）を代入する。最初の$4$項の和は

   $$
   \\begin{aligned}
   S_3
   &:= 2\\left(\\frac{1}{3} + \\frac{1}{3 \\cdot 27} + \\frac{1}{5 \\cdot 243} + \\frac{1}{7 \\cdot 2187}\\right) \\\\
   &= \\frac{2}{3} + \\frac{2}{81} + \\frac{2}{1215} + \\frac{2}{15309}
   \\end{aligned}
   $$

   であり、各項を下から$\\frac{2}{3} > 0.6666,\\ \\frac{2}{81} > 0.02469,\\ \\frac{2}{1215} > 0.00164,\\ \\frac{2}{15309} > \\frac{2}{16000} = 0.000125$と評価すると$\\log 2 > S_3 > 0.693055 > 0.6930$を得る。一方、各項を上からは$\\frac{2}{3} < 0.666667,\\ \\frac{2}{81} < 0.024692,\\ \\frac{2}{1215} < 0.001647,\\ \\frac{2}{15309} < 0.000131$と抑え、残りの尾部和は等比級数で

   $$
   \\begin{aligned}
   2\\sum_{k=4}^\\infty \\frac{3^{-(2k+1)}}{2k+1}
   &< \\frac{2}{9 \\cdot 3^9}\\sum_{m=0}^\\infty \\frac{1}{9^m} \\\\
   &= \\frac{2}{9 \\cdot 19683}\\cdot\\frac{9}{8} = \\frac{1}{78732} < 0.000013
   \\end{aligned}
   $$

   と抑えられるから、合計して$\\log 2 < 0.693150 < 0.6932$を得る。次に$u = \\frac{1}{9}$（$\\frac{1+u}{1-u} = \\frac{5}{4}$）を代入すると、

   $$
   \\begin{aligned}
   \\frac{2}{9} + \\frac{2}{3 \\cdot 729}
   &< \\log\\frac{5}{4} \\\\
   &< \\frac{2}{9} + \\frac{2}{3 \\cdot 729} + \\frac{2}{5 \\cdot 9^5}\\cdot\\frac{81}{80}
   \\end{aligned}
   $$

   から$0.2222 + 0.00091 = 0.22311 < \\log\\frac{5}{4} < 0.22223 + 0.00092 + 0.00001 = 0.22316$となる。$\\log 10 = \\log(2^3 \\cdot \\frac{5}{4}) = 3\\log 2 + \\log\\frac{5}{4}$ゆえ、

   $$
   \\begin{aligned}
   \\log 10 &> 3(0.6930) + 0.22311 = 2.30211 > 2.3021, \\\\
   \\log 10 &< 3(0.6932) + 0.22316 = 2.30276 < 2.3028
   \\end{aligned}
   $$

   が成り立つ。これらを(a)の$2 \\times 10^{40} < L_{100} < 10^{41}$に用いると、

   $$
   \\begin{aligned}
   \\psi(100) &= \\log L_{100} \\\\
   &> \\log 2 + 40\\log 10 > 0.6930 + 40(2.3021) \\\\
   &= 92.777 > 92.77, \\\\
   \\psi(100) &= \\log L_{100} \\\\
   &< 41\\log 10 < 41(2.3028) \\\\
   &= 94.4148 < 94.42 < 100
   \\end{aligned}
   $$

   となるため、$\\lvert\\psi(100) - 100\\rvert = 100 - \\psi(100) < 100 - 92.77 = 7.23$を得る。

   **(c) $\\pi$の上界と不等式(86.3)の完結**：<!--ref:zeta-euler#thm-4-4|第{n}章 定理 {n}.4-->[第4章 定理 4.4](../chapters/ch04-zeta-and-euler-product.md#thm-4-4)<!--/ref-->より$\\frac{\\pi^2}{6} = \\sum_{n=1}^\\infty \\frac{1}{n^2}$である。$n \\ge 3$に対して$\\frac{1}{n^2} < \\frac{1}{(n - 1)n} = \\frac{1}{n - 1} - \\frac{1}{n}$が成り立つので、望遠鏡和により

   $$
   \\begin{aligned}
   \\frac{\\pi^2}{6}
   &< 1 + \\frac{1}{4} + \\sum_{n=3}^\\infty \\left(\\frac{1}{n - 1} - \\frac{1}{n}\\right) \\\\
   &= \\frac{5}{4} + \\frac{1}{2} = \\frac{7}{4}
   \\end{aligned}
   $$

   を得る。よって$\\pi^2 < \\frac{42}{4} = 10.5 < \\frac{169}{16} = \\bigl(\\frac{13}{4}\\bigr)^2$となり、$\\pi < \\frac{13}{4} = 3.25$が従う。また$\\log 10 > 2.3$より$(\\log 10)^2 > 5.29$であるから、$x = 100$における式(86.3)の右辺は

   $$
   \\begin{aligned}
   \\frac{\\sqrt{100}\\,(\\log 100)^2}{8\\pi}
   &= \\frac{10(2\\log 10)^2}{8\\pi} = \\frac{5(\\log 10)^2}{\\pi} \\\\
   &> \\frac{5 \\times 5.29}{3.25} = \\frac{529}{65} \\\\
   &= 8 + \\frac{9}{65} > 8.13 > 7.23 > \\lvert\\psi(100) - 100\\rvert
   \\end{aligned}
   $$

   となり、$x = 100$で式(86.3)が成立することが初等的に証明された。

2. **有限区間の確認と全$x \\ge 73.2$での仮定の区別**：$x = 100$や有界区間$[73.2, X_0]$における式(86.3)の成立は、有界な範囲（$73.2 \\le x \\le X_0$）での不等式を確かめたにとどまる。どれほど大きな有限値$X_0$まで確認しても、有限範囲の計算だけではそれより大きな$x > X_0$に対する評価を示しておらず、<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](../chapters/ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->を適用するための非有界な全域での評価には届かないため、リーマン予想の証明にはならない。

   逆に**すべての実数$x \\ge 73.2$**で式(86.3)が成り立つと仮定する。残る有界区間$2 \\le x < 73.2$では、$\\psi(x)$が非負単調非減少ゆえ$\\lvert\\psi(x) - x\\rvert \\le \\psi(73.2) + 73.2$と上から抑えられ、かつ$x \\mapsto \\sqrt{x}\\,(\\log x)^2$は$x \\ge 2$で単調増加ゆえ$\\sqrt{x}\\,(\\log x)^2 \\ge \\sqrt{2}\\,(\\log 2)^2 > 0$と下から抑えられる。したがって定数

   $$
   C := \\max\\!\\left\\{\\frac{1}{8\\pi},\\ \\frac{\\psi(73.2) + 73.2}{\\sqrt{2}\\,(\\log 2)^2}\\right\\} > 0
   $$

   をとれば、**すべての**実数$x \\ge 2$に対して$\\lvert\\psi(x) - x\\rvert \\le C\\sqrt{x}\\,(\\log x)^2$、すなわち$\\psi(x) = x + O\\bigl(\\sqrt{x}\\,(\\log x)^2\\bigr)$が成立する。ここで<!--ref:zero-free-classical-wall#thm-31-1|第{n}章 定理 {n}.1-->[第31章 定理 31.1](../chapters/ch31-zero-free-equivalence-and-classical-wall.md#thm-31-1)<!--/ref-->（フォン・コッホの定理）の$\\Theta_0 = \\frac{1}{2}$における同値性$(\\mathrm{E}_\\psi) \\iff (\\mathrm{Z})$を適用すれば、$\\Theta = \\frac{1}{2}$、すなわちリーマン予想が厳密に導かれる。$\\blacksquare$
:::
`,a={};export{a as figures,e as rawExerciseMarkdown,$ as rawMarkdown};
