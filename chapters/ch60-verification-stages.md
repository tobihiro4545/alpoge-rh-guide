# 第<!--chnum:verification-stages-->60<!--/chnum-->章 独立チェッカーと公開検証の6段階——機械検証と人間の理解の架け橋

<!--ch:lean-verification-->[第59章](./ch59-lean-formal-verification.md)<!--/ch-->で私たちは、**ルーク・サーナウ**（Luke Sernau）の短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（読みやすい版`grh`、2026年11月25日公開）にある命題定義ファイル`grh/src/Statements.lean`と最終定理ファイル`grh/src/Main.lean`を読み解き、そこに書かれた`RiemannHypothesis`やディリクレ$L$関数の無零点命題の型が、本書の<!--ref:zeros#def-16-3|第{n}章 §{n}.4 定義 {n}.3-->[第16章 §16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->および<!--ref:dirichlet-grh#thm-41-1|第{n}章 §{n}.1 定理 {n}.1-->[第41章 §41.1 定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->の命題と整合することを確かめた。ところが同じ配布ツリーの$1$つ上の階層にある課題ファイル`grh/Challenge.lean`を開くと、同じ`riemannHypothesis`をはじめとする$5$個の定理すべてに、証明を省略する`by sorry`が置かれているのに出会う。短縮版の`Challenge.lean`にある$5$個の`sorry`は照合用の問題の穴であり、解答の依存公理は別に調べる。

なぜ問題用紙の側に`sorry`を残してよいのか、そして「証明を機械で検査する」という営みは何を保証して何を保証しないのか。この問いに答えるには、まず**証明検査**（ある環境$\Gamma$の中で証明項$T$が型$P$をもつという推論$\Gamma \vdash T : P$を確かめること）、**公理制限**（$T$と$P$の依存公理が許可範囲に収まること）、および**命題照合**（その$P$が外部に固定された目標命題$P_0$と基準環境のもとで整合すること）の$3$つを切り分ける必要がある。なぜなら型検査器だけでは「どのファイルがどの公理を仮定しているか」「同じ定理名に弱い中身が差し替えられていないか」を見分けられないからである。

本章の目標は、Lean 4のカーネルと**信頼計算基盤**（TCB：trusted computing base）の仕組みから始めて、依存公理のグラフと標準$3$公理、独立チェッカーによる検算記録の読み方、そして形式検証と人間の数学的理解・学術的評価を区別する**公開検証の6段階**を筋道立てて整理することにある。最後には冒頭の問いへ戻り、さらに短縮版の検算報告にも現れるシェーンフェルトの条件付き明示評価を通じて、次章（<!--ch:unconditional-consequences-->[第61章](../outline.md#ch-unconditional-consequences)<!--/ch-->）の具体的な数論的帰結へ橋を架ける。

---

<a id="sec-60-1"></a>
## §60.1 五つの未証明宣言の謎——証明検査と命題照合の分離

::: prereq
### 素数無限性の定式化 | <!--ref:preface#thm-0-1|{label} §{n}.1 定理 {n}.1-->[序文 §0.1 定理 0.1](./ch00-preface.md#thm-0-1)<!--/ref-->・<!--ref:lean-verification#prop-59-1|第{n}章 命題 {n}.1-->[第59章 命題 59.1](./ch59-lean-formal-verification.md#prop-59-1)<!--/ref-->
素数が無数に存在することについての、紙の上の$2$つの定式化（有限部分集合の外に素数が存在することと、任意の下界以上の素数が存在すること）の同値性。

### リーマン予想と形式定義の同値性 | <!--ref:zeros#def-16-3|第{n}章 §{n}.4 定義 {n}.3-->[第16章 §16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->・<!--ref:lean-verification#thm-59-1|第{n}章 定理 {n}.1-->[第59章 定理 59.1](./ch59-lean-formal-verification.md#thm-59-1)<!--/ref-->
非自明零点が$\operatorname{Re}(\rho) = \frac{1}{2}$上にあるという定義と、Mathlibの`RiemannHypothesis`との同値性。

### ディリクレ$L$関数の全域接続との一致 | <!--ref:dirichlet-grh#prop-41-1|第{n}章 §{n}.1 命題 {n}.1-->[第41章 §41.1 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref-->・<!--ref:lean-verification#thm-59-2|第{n}章 定理 {n}.2-->[第59章 定理 59.2](./ch59-lean-formal-verification.md#thm-59-2)<!--/ref-->
一般のディリクレ指標に対する$L(s, \chi)$の解析接続および零点配置と、Mathlibの`LFunction`との一致。

### ディリクレGRHの同値表現 | <!--ref:dirichlet-grh#thm-41-1|第{n}章 §{n}.1 定理 {n}.1-->[第41章 §41.1 定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->・<!--ref:lean-verification#thm-59-3|第{n}章 定理 {n}.3-->[第59章 定理 59.3](./ch59-lean-formal-verification.md#thm-59-3)<!--/ref-->
ディリクレGRHの$3$つの表現の同値性と、法$1$の場合としてリーマン予想が含まれること。
:::

### 課題モジュールと解答モジュールの実際の構造

まず、サーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（読みやすい版`grh`、コミット`72fead10`、2026年11月25日公開）におけるファイル配置の事実を確かめよう。命題の型定義を収めた`grh/src/Statements.lean`は`import Mathlib`のみを先頭に持ち、前章（<!--ch:lean-verification-->[第59章](./ch59-lean-formal-verification.md)<!--/ch-->）で照合した$4$つの補助命題など、問題文となる定義を標準ライブラリの上だけに置く。

その`Statements`だけを取り込む`grh/Challenge.lean`では、最終目標となる$5$個の定理すべての本体が意図的に`by sorry`で書かれている。以下は[`[Ser26]`](../references/bibliography.md#bib-ser26)の`grh/Challenge.lean`からの抜粋であり、比較すべき定理の型だけを提示するための宣言である。

```lean
import Statements

theorem riemannHypothesis : RiemannHypothesis := by
  sorry
```

一方、実際の証明を与える解答本体`grh/src/Main.lean`は`Challenge`を一切取り込まず、`import New.Main`から導かれた結果によって同じ型を持つ項を実際に構成する。以下は[`[Ser26]`](../references/bibliography.md#bib-ser26)の`grh/src/Main.lean`冒頭からの抜粋である。

```lean
import New.Main

theorem riemannHypothesis : RiemannHypothesis := New.zeta_zeros_on_line New.grh
```

ここで重要なのは、`Main`側が課題側の証明省略宣言を読み込まない<!--mn:mn-60-1-->という構造である。`Challenge.lean`は「この型を証明せよ」という問題用紙の役割を担い、解答側のコードが勝手な定義へすり替わっていないかを外部から機械的に突き合わせるための基準として分離されている。

::: margin mn-60-1 | 比較用の型と本体の分離 | 課題側の証明省略宣言を読み込まない
問題用紙である`Challenge`を解答側`Main`が`import`していないからこそ、`Main`の証明項の中に`Challenge`由来の`sorry`が紛れ込むことはありません。もっとも、`Main`やその依存ファイルが独自に`sorry`を使っていないかはこれだけでは分からないため、後述の公理監査が別に必要になります。
:::

その突き合わせの設定を記述しているのが[`[Ser26]`](../references/bibliography.md#bib-ser26)の`grh/comparator.json`である。この設定ファイルは小文字のスネークケースのキーで構成され、課題側モジュール`challenge_module`に`"Challenge"`、解答側モジュール`solution_module`に`"Main"`を指定したうえで、`theorem_names`に対象となる$5$個の定理名（`"riemannHypothesis"`、`"riemannZeta_eq_zero_re"`、`"LFunction_ne_zero_of_half_lt_re"`、`"LFunction_eq_zero_re"`、`"LFunction_eq_zero_re_of_isPrimitive"`）を列挙している。

さらに`definition_names`は空リスト`[]`、`permitted_axioms`には標準$3$公理（`"propext"`、`"Quot.sound"`、`"Classical.choice"`）のみが許可されており、`enable_nanoda`は`true`に設定されている。これに加えて[`[Ser26]`](../references/bibliography.md#bib-ser26)の`grh/scripts/PrintAxioms.lean`は、以下に示す実ソース抜粋の通り`Main`を取り込んで$5$定理それぞれの依存公理を出力する。

```lean
import Main

#print axioms riemannHypothesis
#print axioms riemannZeta_eq_zero_re
#print axioms LFunction_ne_zero_of_half_lt_re
#print axioms LFunction_eq_zero_re
#print axioms LFunction_eq_zero_re_of_isPrimitive
```

なぜ証明検査だけでなく、わざわざ`Challenge`と`Main`の比較や`#print axioms`による公理監査を組み合わせるのだろうか。それを納得するため、もしこれらのどれか$1$つを欠いたときにどのような抜け道が開くかを、小さな例で手計算してみよう。

### 抜け道を作る三つの反例と照合実装の別

第$1$に、定理名の文字列だけを合わせて**命題の型を緩めた仮想例**を考える。<!--ref:lean-verification#sec-59-1|第{n}章 §{n}.1-->[第59章 §59.1](./ch59-lean-formal-verification.md#sec-59-1)<!--/ref-->で確認した通り、本書の自然数$\mathbb{N} = \{1, 2, \dots\}$と異なり、Leanの`ℕ`は$0$を含む非負整数$\mathbb{Z}_{\ge 0} = \{0, 1, 2, \dots\}$を表す。そこで<!--ref:preface#thm-0-1|{label} 定理 {n}.1-->[序文 定理 0.1](./ch00-preface.md#thm-0-1)<!--/ref-->と同値な素数の無限性は、<!--ref:lean-verification#prop-59-1|第{n}章 命題 {n}.1-->[第59章 命題 59.1](./ch59-lean-formal-verification.md#prop-59-1)<!--/ref-->のように$\forall n \in \mathbb{Z}_{\ge 0},\ \exists p \in \mathbb{Z}_{\ge 0},\ n \le p \land \operatorname{Prime}(p)$と書かれる。

通常の素数述語$\operatorname{Prime}$のもとではこの全称命題自体が真であるため、より弱い「ある素数が存在する」という命題からの実質含意を否定することはできない。しかし、$\operatorname{Prime}$の部分を$\mathbb{Z}_{\ge 0}$上の**任意の述語$Q$**へ置き換えた論理形式

$$
\begin{aligned}
P_{\mathrm{all}}(Q) &:\equiv \bigl(\forall n \in \mathbb{Z}_{\ge 0},\ \exists p \in \mathbb{Z}_{\ge 0},\ n \le p \land Q(p)\bigr), \\
P_{\mathrm{weak}}(Q) &:\equiv \bigl(\exists p \in \mathbb{Z}_{\ge 0},\ Q(p)\bigr)
\end{aligned}
$$

で比較すれば違いがはっきりする。述語$Q$を「$k = 2$のときに限り真」となる模型$Q^*$で解釈すると、$P_{\mathrm{weak}}(Q^*)$は$p = 2$で真になるのに対し、$P_{\mathrm{all}}(Q^*)$は$n = 3$に対して偽となる。よって量化の論理形式として$P_{\mathrm{weak}}(Q)$から$P_{\mathrm{all}}(Q)$は導かれない。

同様のすり替えは、別環境における名前の再定義でも起こり得る。Leanでは同じ環境の中で既存の定数名を再び宣言することはできないが、もしMathlibの正規の定義を読み込まない別の環境を用意した仮想例として、独自に`def RiemannHypothesis : Prop := (0 : ℕ) = 0`と定めたなら、`theorem riemannHypothesis : RiemannHypothesis`という文字列の見かけを保ったまま自明な等式で型検査を通せてしまう（これは実ファイルを改ざんした事例ではなく、構造を説明するための仮想例である）。したがって定理名の文字列だけの一致は意味の保証にならない。

第$2$に、型$P_0$を一切変えなくても、**未証明の公理を用いた場合**を考えよう。すでに環境$\Gamma$に宣言された`sorryAx`を証明項$T$に用いるか、目標命題$P_0$そのものを主張する新たな公理を宣言し、それを$T$として使えば、型検査器は$\Gamma \vdash T : P_0$を正しい推論として受理する。つまり「型検査を通った」という事実は、公理制限を伴わない限り、標準の前提だけから定理が導かれたことを意味しない。

第$3$に、**カーネルにおける定義上の一致**、**照合器に要求する条件**、および**実際の比較ツールの実装**という$3$つの水準を厳密に区別しよう。

- **型検査カーネルの変換規則**
  同一環境内のLeanのカーネルは、定義の展開や計算規則（簡約）によって同じ式へ帰着する型の間では、変換補題を挟まずに項を受け渡すことができる（定義上の一致、definitional equality）。前章（<!--ref:lean-verification#sec-59-4|第{n}章 §{n}.4-->[第59章 §59.4](./ch59-lean-formal-verification.md#sec-59-4)<!--/ref-->）で見た`Main.lean`の第$2$定理`riemannZeta_eq_zero_re`が`riemannHypothesis`をそのまま証明項として渡せているのは、この変換規則が働くからである。これに対し、<!--ref:lean-verification#prop-59-1|第{n}章 命題 {n}.1-->[第59章 命題 59.1](./ch59-lean-formal-verification.md#prop-59-1)<!--/ref-->や<!--ref:lean-verification#thm-59-1|定理 {n}.1-->[定理 59.1](./ch59-lean-formal-verification.md#thm-59-1)<!--/ref-->で証明したような有限部分集合の構成や正則関数の一致の定理を用いる**数学的同値性**は定義展開だけでは一致せず、カーネルによる自動判定の対象ではない。
- **比較ツールの実装と定義的同値の違い**
  一方で、別々に書き出された$2$つの環境を突き合わせる照合器は、カーネル一般の定義上の一致を還元計算で受け入れる検査とは限らず、実装上さらに厳しい一致を要求し得る。実際、固定版Lean `v4.35.0`に同梱された`lake comparator`のソースコード`src/lake/Lake/Check/Compare.lean`（[`[LeanRef]`](../references/bibliography.md#bib-leanref)）を見ると、`compareAt`（L67–87）は書き出された定理どうしの宣言種別を揃えたうえで、証明本体を除いた`cc.toConstantVal`と`sc.toConstantVal`（名前・宇宙変数リスト・型表現）が等しいかを`!=`で直接比較し、型に現れた定数をたどっていく。さらに`loop`（L34–59）では照合対象の定理・定義と通常の依存定数を区別し、通常の依存定数については宣言自体も再帰的に照合する。
- **簡潔な実例**
  もし解答側が略記を別定義`def MyRH : Prop := RiemannHypothesis`で包んで`theorem riemannHypothesis : MyRH`と宣言したとすると、同一環境内のカーネルでは`MyRH`と`RiemannHypothesis`を定義上同じ型として扱えても、課題側`Challenge`の型表現`RiemannHypothesis`と解答側の型表現`MyRH`は`toConstantVal`レベルで異なるため、この照合に通る保証はない。これに対し、`grh/src/Main.lean`では定理の型表現そのものが`Statements.lean`の定義名と揃えられており、型の比較と`:=`の右側に置かれる同値変換の証明項とは役割が切り分けられている。

いずれにせよ、機械的な照合が確かめられるのは「基準となる型表現$P_0$と整合していること」までであり、「$P_0$自体が意図した数学的命題を表しているか」を読む作業は<!--ch:lean-verification-->[第59章](./ch59-lean-formal-verification.md)<!--/ch-->で終えておかなければならない。

### 証明検査・公理制限・命題照合の抽象モデル

以上の考察を、形式系に頼らない簡潔な集合論のモデルとして定式化し、$3$条件が揃ったときの健全性と、各条件を$1$つだけ落とした反例の構成を証明しよう。

<a id="def-60-1"></a>
> **定義 60.1（型判断・定義上の一致と検証の$3$条件）**
> 式全体の空でない集合$\mathcal{E}$と、そのうち命題（型）を表す式の部分集合$\mathcal{F} \subseteq \mathcal{E}$をとり、$\mathcal{E}$上に**定義上の一致**を表す同値関係$\equiv_{\mathrm{def}}$を与える。各環境$\Gamma$は、宣言された**公理名**の集合$A(\Gamma)$、各公理名$a \in A(\Gamma)$に対応する**主張命題**$\operatorname{tp}_\Gamma(a) \in \mathcal{F}$、および定義辞書を束ねた組とする。
>
> 環境$\Gamma$、項$T \in \mathcal{E}$、命題$P \in \mathcal{F}$の間の$3$項関係$\Gamma \vdash T : P$を**型判断**と呼び、変換規則「$\Gamma \vdash T : P$かつ$P \equiv_{\mathrm{def}} P'$（$P' \in \mathcal{F}$）ならば$\Gamma \vdash T : P'$」を満たすとする。また型判断が成り立つか否かにかかわらず、任意の$T \in \mathcal{E}$と$P \in \mathcal{F}$に対し、$T$と$P$に現れる$\Gamma$内の宣言をたどって得られる公理名の集合$\operatorname{Ax}_\Gamma(T, P) \subseteq A(\Gamma)$が定まっているとする。
>
> 外部に固定された基準環境$\Gamma_0$、目標命題$P_0 \in \mathcal{F}$、および許可された公理名の部分集合$A_{\mathrm{perm}} \subseteq A(\Gamma_0)$に対して、提出された組$(\Gamma, T, P)$が以下の$3$条件をすべて満たすとき、$(\Gamma, T, P)$は基準$(\Gamma_0, P_0, A_{\mathrm{perm}})$に対する**検証を通過する**という。
>
> 1. **証明検査条件**
>    型判断$\Gamma \vdash T : P$が成立する。
> 2. **公理制限条件**
>    $\operatorname{Ax}_\Gamma(T, P) \subseteq A_{\mathrm{perm}}$が成り立ち、さらに各$a \in \operatorname{Ax}_\Gamma(T, P)$について主張命題が基準環境と一致する（$\operatorname{tp}_\Gamma(a) = \operatorname{tp}_{\Gamma_0}(a)$）。
> 3. **命題照合条件**
>    $P_0$と$P$に現れる共通定義の解釈環境が$\Gamma_0$と一致し、かつ$\Gamma_0$の定義のもとで$P \equiv_{\mathrm{def}} P_0$が成り立つ。

ここで、命題から真理値$\{0, 1\}$への評価写像を導入すれば、$3$条件が揃ったときの健全性と、どの$1$条件も落とせないことが厳密に見える。

<a id="prop-60-1"></a>
> **命題 60.1（$3$条件の健全性と各条件を落とした反例）**
> <!--ref:verification-stages#def-60-1|定義 {n}.1-->[定義 60.1](#def-60-1)<!--/ref-->の設定のもとで、真理値解釈$\llbracket \cdot \rrbracket\colon \mathcal{F} \to \{0, 1\}$に関する次の$2$つの仮定を考える：
>
> - **型判断の健全性**
>   $\Gamma \vdash T : P$が成り立ち、かつすべての$a \in \operatorname{Ax}_\Gamma(T, P)$で$\llbracket \operatorname{tp}_\Gamma(a) \rrbracket = 1$ならば、$\llbracket P \rrbracket = 1$である。
> - **定義一致の不変性**
>   共通定義の解釈が$\Gamma_0$と一致するもとで$P \equiv_{\mathrm{def}} P_0$ならば、$\llbracket P \rrbracket = \llbracket P_0 \rrbracket$である。
>
> このとき次が成り立つ。
>
> 1. **健全性**
>    <!--ref:verification-stages#def-60-1|定義 {n}.1-->[定義 60.1](#def-60-1)<!--/ref-->と上の$2$仮定を満たす任意のモデルにおいて、すべての$a \in A_{\mathrm{perm}}$で$\llbracket \operatorname{tp}_{\Gamma_0}(a) \rrbracket = 1$であり、かつ提出組$(\Gamma, T, P)$が検証の$3$条件（1）〜（3）をすべて満たすならば、目標命題は真である（$\llbracket P_0 \rrbracket = 1$）。
> 2. **各条件を落とした反例の存在**
>    <!--ref:verification-stages#def-60-1|定義 {n}.1-->[定義 60.1](#def-60-1)<!--/ref-->と上の$2$仮定を満たす具体的なモデルと、偽の目標命題$P_0$（$\llbracket P_0 \rrbracket = 0$）および$\llbracket \operatorname{tp}_{\Gamma_0}(a) \rrbracket = 1$（$\forall a \in A_{\mathrm{perm}}$）を満たす基準$(\Gamma_0, P_0, A_{\mathrm{perm}})$が存在し、そのモデルの中で$3$条件のうち任意の$1$つだけを欠き残り$2$つを満たす組$(\Gamma, T, P)$がそれぞれ構成できる。

**証明.** **(1)** 提出組$(\Gamma, T, P)$が条件（1）〜（3）を満たすとする。条件（2）より$\operatorname{Ax}_\Gamma(T, P) \subseteq A_{\mathrm{perm}}$であり、各$a \in \operatorname{Ax}_\Gamma(T, P)$で$\operatorname{tp}_\Gamma(a) = \operatorname{tp}_{\Gamma_0}(a)$が成り立つから、仮定よりすべての$a \in \operatorname{Ax}_\Gamma(T, P)$について$\llbracket \operatorname{tp}_\Gamma(a) \rrbracket = 1$である。これに条件（1）の$\Gamma \vdash T : P$と型判断の健全性を適用すると$\llbracket P \rrbracket = 1$を得る。さらに条件（3）により共通定義の解釈が一致し$P \equiv_{\mathrm{def}} P_0$が成り立つので、定義一致の不変性から$\llbracket P_0 \rrbracket = \llbracket P \rrbracket = 1$となる。

**(2)** 次のような具体的なモデルを構成する。$P_1 :\equiv (0 = 0)$、$P_0 :\equiv (0 = 1)$（$P_1 \ne P_0$）とおいて命題集合を$\mathcal{F} := \{P_0, P_1\}$とし、相異なる公理名$a_0, a_1 \notin \mathcal{F}$をとって式全体を$\mathcal{E} := \{a_0, a_1, P_0, P_1\}$と定める。定義上の一致$\equiv_{\mathrm{def}}$は式の同一性（$X \equiv_{\mathrm{def}} Y \iff X = Y$）とし、真理値解釈を$\llbracket P_1 \rrbracket := 1,\ \llbracket P_0 \rrbracket := 0$と定める。

定義辞書はいずれの環境でも空とし、環境は次の$2$つを置く：

- 基準環境$\Gamma_0$：定数$a_0$のみを主張命題$\operatorname{tp}_{\Gamma_0}(a_0) := P_1$として宣言する（$A(\Gamma_0) := \{a_0\}$）。
- 拡張環境$\Gamma_1$：$\Gamma_0$に定数$a_1$を加え、偽命題$1$個だけを主張する公理$\operatorname{tp}_{\Gamma_1}(a_1) := P_0$を宣言する（$A(\Gamma_1) := \{a_0, a_1\},\ \operatorname{tp}_{\Gamma_1}(a_0) := P_1$）。

許可公理集合を$A_{\mathrm{perm}} := \{a_0\}$とおけば$\llbracket \operatorname{tp}_{\Gamma_0}(a_0) \rrbracket = \llbracket P_1 \rrbracket = 1$かつ$\llbracket P_0 \rrbracket = 0$である。各$\Gamma \in \{\Gamma_0, \Gamma_1\}$および任意の$T \in \mathcal{E},\ P \in \mathcal{F}$に対し、$T \in A(\Gamma)$のときは$\operatorname{Ax}_\Gamma(T, P) := \{T\}$とおき、型判断を

$$
\Gamma \vdash T : P \iff P = \operatorname{tp}_\Gamma(T)
$$

と定める。一方、$T \notin A(\Gamma)$のときは$\operatorname{Ax}_\Gamma(T, P) := \emptyset$とおき、どの$P \in \mathcal{F}$に対しても型判断$\Gamma \vdash T : P$は成り立たないものと定める。いずれの場合も$\operatorname{Ax}_\Gamma(T, P) \subseteq A(\Gamma)$である。$\equiv_{\mathrm{def}}$が同一性ゆえ変換規則と定義一致の不変性は直ちに成立し、また$\Gamma \vdash T : P$が成り立つときは定義より$T \in A(\Gamma)$かつ$\operatorname{Ax}_\Gamma(T, P) = \{T\}$、$P = \operatorname{tp}_\Gamma(T)$であるから、$\llbracket \operatorname{tp}_\Gamma(T) \rrbracket = 1$ならば$\llbracket P \rrbracket = 1$となって型判断の健全性も成り立つ。このモデルにおいて次の$3$組をとる。

- **条件（1）のみを欠く場合**
  $(\Gamma_0, a_0, P_0)$をとる。$\operatorname{Ax}_{\Gamma_0}(a_0, P_0) = \{a_0\} \subseteq A_{\mathrm{perm}}$かつ$\operatorname{tp}_{\Gamma_0}(a_0) = P_1$で（2）を満たし、$P_0 \equiv_{\mathrm{def}} P_0$で（3）を満たす。しかし$\operatorname{tp}_{\Gamma_0}(a_0) = P_1 \ne P_0$であるため$\Gamma_0 \vdash a_0 : P_0$は成り立たず、（1）のみに反する。
- **条件（2）のみを欠く場合**
  $(\Gamma_1, a_1, P_0)$をとる。$\operatorname{tp}_{\Gamma_1}(a_1) = P_0$より$\Gamma_1 \vdash a_1 : P_0$が成り立ち、$P_0 \equiv_{\mathrm{def}} P_0$ゆえ（1）と（3）を満たす。ところが$\operatorname{Ax}_{\Gamma_1}(a_1, P_0) = \{a_1\} \nsubseteq A_{\mathrm{perm}}$となるため（2）のみに反する。
- **条件（3）のみを欠く場合**
  $(\Gamma_0, a_0, P_1)$をとる。$\Gamma_0 \vdash a_0 : P_1$かつ$\operatorname{Ax}_{\Gamma_0}(a_0, P_1) = \{a_0\} \subseteq A_{\mathrm{perm}}$ゆえ（1）と（2）を満たすが、$P_1 \not\equiv_{\mathrm{def}} P_0$であるため（3）のみに反する。$\blacksquare$

<!--ref:verification-stages#prop-60-1|命題 {n}.1-->[命題 60.1](#prop-60-1)<!--/ref-->の条件に照らすと、`Challenge.lean`に$5$つの`sorry`が置かれた構成は、条件（3）の比較基準となる型$P_0$を解答側から切り離して提示する枠組みとして理解できる（実ファイルに対する具体的な検査記録は<!--ref:verification-stages#sec-60-4|§{n}.4-->[§60.4](#sec-60-4)<!--/ref-->で確認する）。一方、条件（2）の依存公理集合$\operatorname{Ax}_\Gamma(T, P)$はどのように計算され、そもそもその計算を実行するソフトウェア自体をどこまで信頼できるのだろうか。次節では、この信頼の構造と公理グラフの理論を厳密に調べる。

---

<a id="sec-60-2"></a>
## §60.2 信頼計算基盤と依存公理のグラフ

::: prereq
### カリー＝ハワード対応、タクティクとカーネル | <!--ref:lean-verification#sec-59-1|第{n}章 §{n}.1-->[第59章 §59.1](./ch59-lean-formal-verification.md#sec-59-1)<!--/ref-->
命題を型、証明を項とみなす対応と、タクティクが生成した証明項をカーネルが検査する仕組み。

### 証明検査と命題照合の分離 | <!--ref:verification-stages#def-60-1|§{n}.1 定義 {n}.1-->[§60.1 定義 60.1](#def-60-1)<!--/ref-->・<!--ref:verification-stages#prop-60-1|命題 {n}.1-->[命題 60.1](#prop-60-1)<!--/ref-->
型判断$\Gamma \vdash T : P$、公理制限条件、命題照合条件の$3$条件による検証の定式化。
:::

### ソースからカーネルへの流れと信頼の四層

Lean公式リファレンスマニュアルの *Elaboration and Compilation* §§2.2–2.3（[`[LeanRef]`](../references/bibliography.md#bib-leanref)）が示す通り、私たちが書く`.lean`ソースファイルが直接そのまま型検査されるわけではない。各宣言の処理はおおむね次の$3$つの段階を順に通る略図として理解できる。

1. **構文解析**（parsing）
   テキストファイルを構文木へ読み込む。
2. **精緻化**（elaboration）
   省略された暗黙引数や型クラスを推論し、`simp`や`ring`といった戦術（tactic）を実行して、具体的な証明項$T$と型$P$を組み上げる。
3. **カーネル型検査**（kernel type checking）
   既存の環境$\Gamma$と少数の基本推論規則だけを用いて、完成した組$(T, P)$が$\Gamma \vdash T : P$を満たすかを検査する。

この分離の利点は、第$2$段階の精緻化器が複雑な探索アルゴリズムを含んでいても、推論過程のバグがカーネルの基本規則に違反する項を作れば第$3$段階の**カーネル**がそれを検出して拒否する点にある。ただし、もし精緻化器のバグが「意図していた命題$P_0$とは別の命題$P$に対する正しい証明項」を作ってしまった場合には、その誤った型$P$に対して$\Gamma \vdash T : P$自体は成り立つためカーネルを通過し得る（だからこそ<!--ref:verification-stages#prop-60-1|命題 {n}.1-->[命題 60.1](#prop-60-1)<!--/ref-->の命題照合が要る）。

さらに、ここでよくある誤解を避けなければならない。「Leanの**信頼計算基盤**（TCB）は数千行のカーネルコードだけだ」と単純化して断定してはならないのである。<!--ref:verification-stages#prop-60-1|命題 {n}.1-->[命題 60.1](#prop-60-1)<!--/ref-->の$3$条件に加え、計算機検査から数学的結論への信頼に関わる要素を本書で整理すると、次の$4$つの層に分けられる。

- **仕様と表示の層**
  目標命題$P_0$が意図通りの数学的意味を持っているか（前章の定義監査）、また出力を読む人間向けの表示器が誤解なく型を表示しているか。
- **論理仕様の層**
  依存型理論の推論規則と採用した公理系自体が無矛盾であるか。
- **実装の層**
  カーネルや比較ツール、公理監査コマンドのソースコードにバグがないか。
- **実行系の層**
  カーネルをコンパイルするコンパイラ、OS、メモリ、CPUなどの計算機環境が仕様通りに動作するか。

したがって「信頼を最小化する」とは、これらの層を消滅させることではなく、複雑な探索（精緻化）を信頼範囲から切り離し、さらに<!--ref:verification-stages#sec-60-4|§{n}.4-->[§60.4](#sec-60-4)<!--/ref-->で扱う独立検査器や書出し再現によって「実装の層」と「実行系の層」のリスクを独立に点検できるようにすることを意味する。

### 依存公理収集の実装と有限DAGの模型

次に、環境$\Gamma$の中で特定の定理がどの公理に依存しているかを調べる`#print axioms`の仕組みを見よう。固定版Lean `v4.35.0`の実装ソース`src/Lean/Util/CollectAxioms.lean`（L30–73、[`[LeanRef]`](../references/bibliography.md#bib-leanref)）では、関数`collect`が宣言種別ごとに依存先をたどる。定義や定理では**型**と**値（定義本体や証明項）**に現れる定数をたどり、公理（`axiomInfo`）では公理名自体を記録するとともにその型をたどる一方、構成子では型のみをたどり商の基本宣言（`quotInfo`）では何もしない。さらに帰納型とその構成子・再帰子のように相互参照を含む宣言での循環を防ぐため、状態`seen`に対象定数への空配列をいったん挿入して訪問済み印とし（L46–53）、インポート済みモジュールの事前計算結果も利用している。

実際のLean環境全体がこの通りの単純な非循環グラフ（DAG）になると主張するのではなく、ここでは公理追跡の本質を取り出した**有限DAGの模型**の上で、依存公理集合の定義と経路特徴づけを厳密に証明しよう。まず一般定理の前に、$6$つの宣言からなる小さな具体例を手計算する。

頂点として$2$つの公理$a_1 := \mathrm{propext}$、$a_2 := \mathrm{sorryAx}$と、$4$つの定義済み宣言$u$（補助定義）、$d_1$（補題）、$d_2$（解答側の定理）、$d_3$（課題側の定理）をとる。型と値を含め、$d_1$は$a_1$のみ、$d_2$は$d_1$のみ、$d_3$は$a_2$のみを参照し、$a_1, a_2, u$を含め明記したもの以外の依存はないものとする。

このとき環境全体には$a_2$（`sorryAx`）が含まれているが、$d_2$から有向辺をたどって到達できる公理は$a_1$のみであり、$a_2$には到達しない。反対にもし補助定義$u$が$a_2$を参照しており、しかも補題$d_1$の**型表現**が$u$を経由していたならば、$d_1$や$d_2$の証明項本体に$a_2$が直接見えなくても、型と値の両方の辺を含めたグラフ上では$d_2 \to d_1 \to u \to a_2$という経路が現れる。この「環境全体と特定結論の区別」および「型表現を含む全依存辺の追跡」が公理監査の要である。

<a id="def-60-2"></a>
> **定義 60.2（有限非循環の宣言グラフと再帰的依存公理集合）**
> 有限の頂点集合$V$が公理の集合$V_{\mathrm{ax}}$と定義・定理の集合$V_{\mathrm{def}}$に互いに素に分割されているとする（$V = V_{\mathrm{ax}} \sqcup V_{\mathrm{def}}$）。有向グラフ$(V, E)$は各辺$(v, u) \in E$が「宣言$v$の型表現または定義・証明項の中に定数$u$が直接現れること」を表し、閉路を持たない**有限非循環有向グラフ**（DAG）であるとする。
>
> 各頂点$v \in V$の直接依存集合を$\operatorname{Dep}(v) := \{u \in V : (v, u) \in E\}$とおく。辺が依存元から依存先へ向くため、全頂点の並び$v_1, v_2, \dots, v_N$（$N = \#V$）が$(v_i, v_j) \in E \implies j < i$を満たすとき、これを**逆位相順序**（reverse topological ordering）と呼ぶ。後述の通り任意の有限DAGに逆位相順序が存在するので、その順序に沿った再帰によって各$v \in V$の**依存公理集合**$\operatorname{Ax}(v) \subseteq V_{\mathrm{ax}}$を
>
> $$
> \operatorname{Ax}(v) :=
> \begin{cases}
> \{v\} \cup \displaystyle\bigcup_{u \in \operatorname{Dep}(v)} \operatorname{Ax}(u) & (v \in V_{\mathrm{ax}}), \\[2ex]
> \displaystyle\bigcup_{u \in \operatorname{Dep}(v)} \operatorname{Ax}(u) & (v \in V_{\mathrm{def}})
> \end{cases} \tag{60.1}
> $$
>
> と定義する（$\operatorname{Dep}(v) = \emptyset$のとき和集合は空集合$\emptyset$とする）。

まず、任意の有限DAG $(V, E)$に逆位相順序が実際に存在することを頂点数$N = \#V \ge 0$に関する数学的帰納法で確かめておこう。$N = 0$（$V = \emptyset$）のときは空列により自明である。$N \ge 1$のとき、まず出辺を持たない頂点（$\operatorname{Dep}(w) = \emptyset$）が少なくとも$1$つ存在することを示す。もしすべての$w \in V$で$\operatorname{Dep}(w) \ne \emptyset$であったとすると、任意の頂点$u_0 \in V$から始めて出辺を$N$回たどる列$u_0 \to u_1 \to \cdots \to u_N$が作れる。しかし$\#V = N$であるから鳩の巣原理により$0 \le r < s \le N$で$u_r = u_s$となる組が存在し、長さ$s - r \ge 1$の有向閉路が生じて非循環性に矛盾する。

したがって$\operatorname{Dep}(v_1) = \emptyset$を満たす頂点$v_1 \in V$をとることができ、残りの頂点集合$V' := V \setminus \{v_1\}$上の誘導部分DAG（頂点数$N - 1$）に帰納法の仮定を適用して逆位相順序$v_2, \dots, v_N$を得れば、$\operatorname{Dep}(v_1) = \emptyset$ゆえ$v_1, v_2, \dots, v_N$は$(V, E)$全体の逆位相順序となる。

なお実際の型理論では、公理自身の型が既に宣言された型構成子（たとえば`Prop`の要素や基礎型）に依存することがあるため、$V_{\mathrm{ax}}$の元であっても$\operatorname{Dep}(v) \ne \emptyset$となり得る。そこで定理では、公理がすべて葉（$\operatorname{Dep}(a) = \emptyset$）である特別な場合と、一般のDAGの場合の両方を統一的に証明しよう。

<a id="thm-60-1"></a>
> **定理 60.1（依存公理集合の経路特徴づけと下閉性）**
> <!--ref:verification-stages#def-60-2|定義 {n}.2-->[定義 60.2](#def-60-2)<!--/ref-->の有限非循環宣言グラフ$(V, E)$において、次が成り立つ。
>
> 1. 各頂点$v \in V$に対して、$v$から長さ$0$以上の有向経路で到達可能な公理の集合を
>
>    $$
>    \operatorname{Reach}_{\mathrm{ax}}(v) := \bigl\{a \in V_{\mathrm{ax}} : v \text{ から } a \text{ への長さ } 0 \text{ 以上の有向経路が存在する}\bigr\} \tag{60.2}
>    $$
>
>    と定めると、すべての$v \in V$について$\operatorname{Ax}(v) = \operatorname{Reach}_{\mathrm{ax}}(v)$が成り立つ（とくに$\operatorname{Ax}(v)$は逆位相順序の選び方に依らない）。また、すべての公理$a \in V_{\mathrm{ax}}$が葉（$\operatorname{Dep}(a) = \emptyset$）であれば、$\operatorname{Ax}(v)$は$v$から葉へ至るすべての有向経路の終点に現れる公理の集合に一致する。
> 2. 部分集合$V' \subseteq V$が依存関係について下に閉じている（すべての$v \in V'$について$\operatorname{Dep}(v) \subseteq V'$）ならば、誘導部分グラフ$(V', E \cap (V' \times V'))$上で式(60.1)により定めた集合$\operatorname{Ax}_{V'}(v)$は、すべての$v \in V'$について元の$\operatorname{Ax}(v)$と一致する。

**証明.** **(1)** 頂点の逆位相順序$v_1, v_2, \dots, v_N$（$(v_i, v_j) \in E \implies j < i$）の添字$i$に関する強い数学的帰納法で$\operatorname{Ax}(v_i) = \operatorname{Reach}_{\mathrm{ax}}(v_i)$を示す。

基底段階として$i = 1$を考える。逆位相順序の条件より$j < 1$なる添字は存在しないため、$\operatorname{Dep}(v_1) = \emptyset$であり、$v_1$から出る長さ$1$以上の有向経路は存在しない。したがって長さ$0$の経路（$v_1$自身のみ）を考えると、$v_1 \in V_{\mathrm{ax}}$のときは式(60.1)より$\operatorname{Ax}(v_1) = \{v_1\} = \operatorname{Reach}_{\mathrm{ax}}(v_1)$、$v_1 \in V_{\mathrm{def}}$のときは$\operatorname{Ax}(v_1) = \emptyset = \operatorname{Reach}_{\mathrm{ax}}(v_1)$となり一致する。

次に$1 < i \le N$をとり、すべての$j < i$に対して$\operatorname{Ax}(v_j) = \operatorname{Reach}_{\mathrm{ax}}(v_j)$が成り立つと仮定する。任意の$u \in \operatorname{Dep}(v_i)$は逆位相順序より$u = v_j$（$j < i$）の形をとるので、帰納法の仮定から$\operatorname{Ax}(u) = \operatorname{Reach}_{\mathrm{ax}}(u)$が成り立つ。

一方、定義より$v_i$から$a \in V_{\mathrm{ax}}$への長さ$0$以上の有向経路が存在することは、「（長さ$0$の経路として）$a = v_i \in V_{\mathrm{ax}}$であるか、またはある$u \in \operatorname{Dep}(v_i)$を経由して$u$から$a$への長さ$0$以上の有向経路が存在すること」と同値である。したがって集合の等式として

$$
\operatorname{Reach}_{\mathrm{ax}}(v_i) =
\begin{cases}
\{v_i\} \cup \displaystyle\bigcup_{u \in \operatorname{Dep}(v_i)} \operatorname{Reach}_{\mathrm{ax}}(u) & (v_i \in V_{\mathrm{ax}}), \\[2ex]
\displaystyle\bigcup_{u \in \operatorname{Dep}(v_i)} \operatorname{Reach}_{\mathrm{ax}}(u) & (v_i \in V_{\mathrm{def}})
\end{cases}
$$

が成立する。右辺の各$\operatorname{Reach}_{\mathrm{ax}}(u)$を帰納仮定で$\operatorname{Ax}(u)$に置き換えれば式(60.1)の右辺そのものになるから、$\operatorname{Ax}(v_i) = \operatorname{Reach}_{\mathrm{ax}}(v_i)$が得られる。帰納法により全$v \in V$で成立し、右辺の$\operatorname{Reach}_{\mathrm{ax}}(v)$は順序の選び方に依らないため$\operatorname{Ax}(v)$も順序に依らず一意である。

とくにすべての$a \in V_{\mathrm{ax}}$で$\operatorname{Dep}(a) = \emptyset$ならば、有向経路の途中に$V_{\mathrm{ax}}$の元は現れず、公理は必ず出辺のない葉になる。よって長さ$0$以上の有向経路で到達可能な公理の集合は、$v$から葉に至る経路の終点に現れる公理の集合に一致する。

**(2)** $V'$が$\operatorname{Dep}$について下に閉じているため、逆位相順序を$V'$へ制限したものも部分グラフ上の逆位相順序を与え、すべての$v \in V'$について部分グラフでの直接依存集合は元の$\operatorname{Dep}(v)$と等しい。したがって$v \in V'$から$(V', E \cap (V' \times V'))$内で到達可能な公理の集合は、全体グラフ$(V, E)$での$\operatorname{Reach}_{\mathrm{ax}}(v)$と完全に一致し、(1)より$\operatorname{Ax}_{V'}(v) = \operatorname{Ax}(v)$である。$\blacksquare$

<!--ref:verification-stages#thm-60-1|定理 {n}.1-->[定理 60.1](#thm-60-1)<!--/ref-->は`#print axioms`コマンドが何を計算し、**何を決して計算していないか**をくっきりと映し出す。まず第$1$に、ある公理$a$が$\operatorname{Ax}(v)$に現れたとしても、それは「提出された宣言の証明項・型表現・またはそこからたどられる補助宣言（公理自身の型を含む）のどこかに$a$への依存が残った」という事実であり、**「$a$がその定理の証明に論理的に不可欠である」ことまでは意味しない**。単に精緻化中にタクティクが走っただけでも最終的な項や型・依存先に参照が残らなければ現れない一方、不必要な古典論理の分岐（`Classical.choice`）を噛ませた遠回りな証明項や補助補題を作れば、定理$0 = 0$の`#print axioms`にも`Classical.choice`が出力される。

第$2$に、`#print axioms`が`propext`・`Classical.choice`・`Quot.sound`だけを返したとしても、それは「$v$から到達可能な公理がこの$3$つに収まる」ことを報告するだけであり、この$3$公理が数学に必須の最小集合であることや、選んだ公理系自体の無矛盾性を保証するものではない<!--mn:mn-60-2-->。標準$3$公理はLeanやMathlibが採用している基準の公理集合であり、その無矛盾性への信頼は集合論や型理論のメタ数学的基盤に置かれている。

::: margin mn-60-2 | 依存公理集合と無矛盾性 | 選んだ公理系自体の無矛盾性を保証するものではない
公理検査は「採用した基準集合以外の公理（たとえば`sorryAx`や未証明の仮定）への依存が残っていないか」を検出する手続きです。採用した公理そのものが互いに矛盾しないかどうかを証明する機構ではないため、この検査の基準として選んだ3公理自体への信頼は別途必要になります。
:::

---

<a id="sec-60-3"></a>
## §60.3 標準三公理と商関係の同値閉包

::: prereq
### イデアルと剰余環の同値関係 | <!--ref:polynomial-rings#def-26-2|第{n}章 §{n}.1 定義 {n}.2-->[第26章 §26.1 定義 26.2](./ch26-ideals-and-polynomial-rings.md#def-26-2)<!--/ref-->
集合上の同値関係（反射律・対称律・推移律）と、剰余環の合同関係による同値類。

### 準同型定理と商集合上の写像の良定義性 | <!--ref:polynomial-rings#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->
商集合における代表元に依らない写像の良定義性。

### 存在命題・型クラス引数と命題定義 | <!--ref:lean-verification#sec-59-1|第{n}章 §{n}.1-->[第59章 §59.1](./ch59-lean-formal-verification.md#sec-59-1)<!--/ref-->・<!--ref:lean-verification#sec-59-4|§{n}.4-->[§59.4](./ch59-lean-formal-verification.md#sec-59-4)<!--/ref-->
`Prop`上の存在命題とデータの分離、`[NeZero N]`や`[Field K]`のような型クラス引数、および`Statements.lean`の型定義。

### 公理制限条件と依存公理の到達可能性 | <!--ref:verification-stages#def-60-1|§{n}.1 定義 {n}.1-->[§60.1 定義 60.1](#def-60-1)<!--/ref-->・<!--ref:verification-stages#thm-60-1|§{n}.2 定理 {n}.1-->[§60.2 定理 60.1](#thm-60-1)<!--/ref-->
許可公理集合$A_{\mathrm{perm}}$による制限と、依存グラフにおける到達可能公理集合。
:::

### 標準三公理と`Quot.sound`の片方向性

ここで[`[Ser26]`](../references/bibliography.md#bib-ser26)の`comparator.json`や[`[Sut26]`](../references/bibliography.md#bib-sut26)の公理監査で許可される標準$3$公理の意味を、Lean公式リファレンスマニュアルの *Axioms* および固定版Lean `v4.35.0`の初期ライブラリ宣言（[`[LeanRef]`](../references/bibliography.md#bib-leanref)）に従って確認しておこう。

1. **`propext`（命題の外延性）**
   固定版`v4.35.0`の`src/Init/Core.lean` L1612（[`[LeanRef]`](../references/bibliography.md#bib-leanref)）で宣言され、任意の命題$a, b : \mathrm{Prop}$に対して$(a \leftrightarrow b) \to a = b$を主張する。たとえば$a :\equiv (2 + 2 = 4)$と$b :\equiv (1 < 2)$は同値だが構文としては異なる式である。`propext`があれば両者を等号$a = b$で結べるため、文脈中で$a$を$b$にそのまま書き換えることができる。
2. **`Classical.choice`（選択原理）**
   `src/Init/Prelude.lean` L865（[`[LeanRef]`](../references/bibliography.md#bib-leanref)）で宣言され、任意の型$\alpha$に対して$\mathrm{Nonempty}\ \alpha \to \alpha$を主張する。一般の型では要素の存在が示せても最小元や標準的な代表元が定まるとは限らない。「要素が存在する」という命題情報から**非計算的に要素を$1$つ得る**公理であり、排中律や背理法の導出、およびMathlibにおける無限和などの非計算的な定義に用いられる（ただし前節の通り、依存公理に現れても論理的に最小とは限らない）。
3. **`Quot.sound`（商の健全性）**
   `src/Init/Prelude.lean` L543（[`[LeanRef]`](../references/bibliography.md#bib-leanref)）で宣言され、任意の型$\alpha$と任意の二項関係$r : \alpha \to \alpha \to \mathrm{Prop}$に対して、$r\ a\ b \to \mathrm{Quot.mk}\ r\ a = \mathrm{Quot.mk}\ r\ b$を主張する。

この$3$番目の`Quot.sound`には見落としやすい大事な特徴がある。まず主張は「$r\ a\ b$が成り立つ**ならば**$\mathrm{Quot.mk}\ r\ a = \mathrm{Quot.mk}\ r\ b$」という**片方向の含意**であり、無条件の等式でも逆向きの含意でもない。さらに二項関係$r$には**同値関係であるという仮定が一切課されていない**のである。なぜ同値関係でない$r$に対してもこの公理を置けるのか、そして逆向きの矢印がいつ崩れるのかを、集合上の模型を用いた初等的な命題で確かめよう。

<a id="prop-60-2"></a>
> **命題 60.2（一般二項関係の同値閉包と商写像の逆の不成立）**
> 集合$X$上の任意の二項関係$r \subseteq X \times X$に対し、関係$\sim_r \subseteq X \times X$を次で定める：$a \sim_r b$とは、ある有限個（$n \ge 0$）の列$x_0, x_1, \dots, x_n \in X$が存在して$x_0 = a,\ x_n = b$であり、各$0 \le k < n$について$(x_k, x_{k+1}) \in r$または$(x_{k+1}, x_k) \in r$が成り立つこととする。
>
> 1. $\sim_r$は$r$を含む$X$上の最小の同値関係（**同値閉包**）である。
> 2. 任意の集合$Q$への写像$\pi\colon X \to Q$が「すべての$a, b \in X$に対し$(a, b) \in r \implies \pi(a) = \pi(b)$」を満たすならば、自動的にすべての$a, b \in X$に対し$a \sim_r b \implies \pi(a) = \pi(b)$が成り立つ。
> 3. 標準商写像$\pi_0\colon X \to X/{\sim_r}$（$\pi_0(a) := [a]_{\sim_r}$）について、逆向きの含意「すべての$a, b \in X$に対し$\pi_0(a) = \pi_0(b) \implies (a, b) \in r$」が成り立つための必要十分条件は、**$r$自身が最初から$X$上の同値関係であること**である。

**証明.** **(1)** $n = 0$・$x_0 = a$の列により$a \sim_r a$（反射律）。$a \sim_r b$を与える列$x_0, \dots, x_n$を逆順$x_n, \dots, x_0$に並べれば$b \sim_r a$（対称律）。$a \sim_r b$の列$x_0, \dots, x_n$と$b \sim_r c$の列$y_0, \dots, y_m$（$x_n = b = y_0$）を連結すれば$a \sim_r c$（推移律）。また$(a, b) \in r$なら$n = 1,\ x_0 = a,\ x_1 = b$により$a \sim_r b$ゆえ$r \subseteq {\sim_r}$である。逆に$r \subseteq E$を満たす任意の同値関係$E$をとると、$E$の対称律から$(x_k, x_{k+1}) \in r$でも$(x_{k+1}, x_k) \in r$でも$(x_k, x_{k+1}) \in E$となり、$n$に関する帰納法（$n = 0$は反射律、$n \ge 1$は推移律）から$a \sim_r b \implies (a, b) \in E$が従う。よって$\sim_r$は最小の同値関係である。

**(2)** 仮定「$(x, y) \in r \implies \pi(x) = \pi(y)$」と等号の対称律より、$(x_k, x_{k+1}) \in r$でも$(x_{k+1}, x_k) \in r$でも$\pi(x_k) = \pi(x_{k+1})$が成り立つ。したがって$a \sim_r b$を与える列$x_0, \dots, x_n$に対し、等号の推移律（$n = 0$では反射律）を$n$回用いれば$\pi(a) = \pi(x_0) = \pi(x_1) = \cdots = \pi(x_n) = \pi(b)$を得る。

**(3)** 十分性：$r$が同値関係であれば、(1)の最小性から$r \subseteq {\sim_r} \subseteq r$ゆえ${\sim_r} = r$となり、$\pi_0(a) = \pi_0(b) \iff a \sim_r b \iff (a, b) \in r$である。

必要性：すべての$a, b \in X$で$\pi_0(a) = \pi_0(b) \implies (a, b) \in r$が成り立つとする。これは$a \sim_r b \implies (a, b) \in r$、すなわち${\sim_r} \subseteq r$を意味する。(1)より$r \subseteq {\sim_r}$は常に成り立つため$r = {\sim_r}$となり、$r$は同値関係である。$\blacksquare$

ここで集合上の模型とLean内部の商型を区別しておこう。<!--ref:verification-stages#prop-60-2|命題 {n}.2-->[命題 60.2](#prop-60-2)<!--/ref-->で構成した$X/{\sim_r}$は同値類の族からなる集合論の商模型であり、Lean内部の`Quot r`が部分集合族として定義されているわけではない。Leanでは`Quot`・`Quot.mk`・`Quot.lift`・`Quot.ind`という基本構成子と計算規則に公理`Quot.sound`を組み合わせて商型を直接定めている（`Quot.lift`が同命題 (2)および<!--ref:polynomial-rings#prop-26-1|第{n}章 命題 {n}.1-->[第26章 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->の良定義性に対応する）。

そのもとで$r$が同値関係（たとえば<!--ref:polynomial-rings#def-26-2|第{n}章 §{n}.1 定義 {n}.2-->[第26章 §26.1 定義 26.2](./ch26-ideals-and-polynomial-rings.md#def-26-2)<!--/ref-->の剰余環を定める合同関係）であれば、Leanでも同値関係を`Setoid`として与えた場合に逆向きの含意が定理`Quotient.exact`（固定版`v4.35.0`の`src/Init/Core.lean` L2208–2209、[`[LeanRef]`](../references/bibliography.md#bib-leanref)）として成り立つ。これに対して$3$元集合$X = \{0, 1, 2\}$上の非同値関係$r := \{(0, 1), (1, 2)\}$では、集合模型上で$\pi_0(0) = \pi_0(1) = \pi_0(2)$となるのに$(0, 2) \notin r$であり、逆向きの含意は一般には成り立たない。

最後に、公理監査における用語の区別を明確にしておこう。`axiom`として宣言された命題は証明なしに環境へ追加された大域的前提であり、監査対象の宣言がそれに依存するときだけ`#print axioms`に出力される。これに対して定理`theorem`の型に含まれる型クラス引数（<!--ref:lean-verification#sec-59-4|第{n}章 §{n}.4-->[第59章 §59.4](./ch59-lean-formal-verification.md#sec-59-4)<!--/ref-->の`[NeZero N]`や<!--ref:lean-verification#sec-59-1|§{n}.1-->[§59.1](./ch59-lean-formal-verification.md#sec-59-1)<!--/ref-->の`[Field K]`など`Prop`以外の演算データを含み得る引数）や、通常の含意による仮定（`χ.IsPrimitive → …`など）は、定理の型に束縛された局所的な引数や前件であって大域的公理ではない。

一方、`sorry`は新しい公理をその場で宣言するのではなく、固定版`v4.35.0`の`src/Init/Prelude.lean` L794（[`[LeanRef]`](../references/bibliography.md#bib-leanref)）に既存の公理`sorryAx`の使用へと展開される。そのため、監査対象の定理の依存経路上に$1$か所でも残っていれば`#print axioms`によって検出される。

---

<a id="sec-60-4"></a>
## §60.4 独立検査器と二版の検算記録

::: prereq
### 二つの帰着経路と証明全体の骨格 | <!--ch:main-inequality,long-window-comparison-->[第57章](./ch57-main-inequality-and-completion.md)・[第58章](./ch58-long-window-comparison.md)<!--/ch-->
短縮版が辿る主要不等式$(\star)$の経路と、原版が辿る主要不等式$(M)$の経路、および全体依存構造の総括。

### 最終定理と命題定義の照合 | <!--ref:lean-verification#thm-59-1|第{n}章 定理 {n}.1-->[第59章 定理 59.1](./ch59-lean-formal-verification.md#thm-59-1)<!--/ref-->・<!--ref:lean-verification#thm-59-3|定理 {n}.3-->[定理 59.3](./ch59-lean-formal-verification.md#thm-59-3)<!--/ref-->
Mathlibの`RiemannHypothesis`およびディリクレGRHを表す`Main.lean`・`Statements.lean`の型監査。

### 命題照合条件と依存公理集合 | <!--ref:verification-stages#prop-60-1|§{n}.1 命題 {n}.1-->[§60.1 命題 60.1](#prop-60-1)<!--/ref-->・<!--ref:verification-stages#thm-60-1|§{n}.2 定理 {n}.1-->[§60.2 定理 60.1](#thm-60-1)<!--/ref-->
検証の$3$条件の健全性および依存公理集合と到達可能性の一致。
:::

### 共通仕様・書出しと独立検査器の論理

どれほど注意深く設計された公式カーネルであっても、人間が書いた$1$つのソフトウェアである以上、実装バグが混入する可能性を完全には否定できない。そこで、同じ論理仕様（Lean 4の型理論の規則）に対して、異なるプログラミング言語や設計で書かれた複数の**独立した検査器**（external type checker / verifier）を走らせることが有効になる。

その際、**共通仕様**・**書出し**（export）・**独立検査器**の$3$つの役割を区別しておく必要がある。公式の`lean`処理系がソースコードを精緻化したあと、外部ツール向けの低水準な宣言リストとしてテキストやバイナリへ書き出したものが「書出し」であり、あるいはコンパイル済み中間ファイル（`.olean`）を直接読むツールもある。各独立検査器（たとえば`nanoda`、`con-leche`、`con-leche`をRust言語へ移植した`con-ron`、あるいはLean 4自身で型検査器を再実装した`lean4lean`）は、この共通仕様に基づいて書出しやコンパイル済みモジュールを再検査する。

さらに`con-leche`や`con-ron`のように、`--compare`オプションを用いて課題側の型と解答側の型の同一性まで比較する機能を備えるツールもあり、ビルド環境の隔離から命題照合・公理監査・複数カーネルの実行までを一括で管理する枠組みが`lake comparator`である。現実の計算機資源（メモリや制限時間）やツールごとの対応構文差のもとで、これら複数の検査結果をどう読み解くべきかを次の抽象モデルで整理しよう。

<a id="prop-60-3"></a>
> **命題 60.3（三値検査器の健全性と判定不能・再現性の区別）**
> 検証対象の入力空間を$\mathcal{I}$、数学的・型理論的に真に妥当な入力の集合を$\mathcal{V} \subseteq \mathcal{I}$とする。整数$m \in \mathbb{N}$（$m \ge 1$）に対して各検査器$C_j$（$j = 1, \dots, m$）を出力集合$\{\mathsf{Accept}, \mathsf{Reject}, \mathsf{Inconclusive}\}$への写像とみなし、各$C_j$の誤受理（バグ）集合を$B_j := \{x \in \mathcal{I} \setminus \mathcal{V} : C_j(x) = \mathsf{Accept}\}$とおく（$B_j = \emptyset$のとき$C_j$は**健全**という）。
>
> 1. **連言検査器の誤受理領域**
>    すべての$j$が$\mathsf{Accept}$を返したとき$\mathsf{Accept}$、少なくとも$1$つの$j$が$\mathsf{Reject}$を返したとき$\mathsf{Reject}$、それ以外のとき$\mathsf{Inconclusive}$を返す結合検査器$C_{\mathrm{and}}$の誤受理集合は$\bigcap_{j=1}^m B_j$に等しい。とくに$m$個のうち少なくとも$1$つの検査器$C_{j_0}$が健全（$B_{j_0} = \emptyset$）であれば、$C_{\mathrm{and}}$は健全である。
> 2. **判定なし・拒否・命題の偽の非同値性**
>    健全な検査器$C$（$B = \emptyset$）であっても、妥当な入力$x \in \mathcal{V}$に対して$C(x) = \mathsf{Inconclusive}$を返すことがあり得る（未対応の帰納型やメモリ不足など）。また$C(x) = \mathsf{Reject}$であっても、それは「提出された導出データ$x$が当該型検査器の規則を通らなかった」という意味にとどまり、「目標命題$P_0$が数学的に偽である」ことと同値ではない。
> 3. **書出し再現性の位置づけ**
>    $2$台の独立な計算機が同一の入力ソース$s$からそれぞれ書出し$e_1(s), e_2(s)$を生成し$e_1(s) = e_2(s)$（バイト一致）となったとしても、それが示すのはその$2$回の実行において同じ書出しが再現されたという事実にとどまり、処理系一般の決定性の証明や$e_1(s) \in \mathcal{V}$の正当性までは含意しない。

**証明.** **(1)** 定義より、$x \in \mathcal{I} \setminus \mathcal{V}$に対して$C_{\mathrm{and}}(x) = \mathsf{Accept}$となることは、すべての$j \in \{1, \dots, m\}$で$C_j(x) = \mathsf{Accept}$となること、すなわちすべての$j$で$x \in B_j$となることと同値である。よって誤受理集合は$\bigcap_{j=1}^m B_j$であり、ある$j_0$で$B_{j_0} = \emptyset$なら交わりも空になる。

**(2)** 小さな反例を$\mathcal{I} = \{x_1, x_2\},\ \mathcal{V} = \{x_1\}$（ここで$x_1$は「命題$0 = 0$の正当な証明」、$x_2$は「同じ命題$0 = 0$を未証明のまま提出した壊れたデータ」）として構成する。記憶上限に達したため$x_1$に$\mathsf{Inconclusive}$を返し、$x_2$に$\mathsf{Reject}$を返す検査器$C$を考えると、$\mathcal{I} \setminus \mathcal{V} = \{x_2\}$上で$C(x_2) \ne \mathsf{Accept}$ゆえ$C$は健全である。それでも妥当な$x_1 \in \mathcal{V}$で$\mathsf{Inconclusive}$が起き（**判定なし $\ne$ 拒否**）、$x_2$で$\mathsf{Reject}$が起きても目標命題$0 = 0$自体は真である（**拒否 $\ne$ 偽**）。

**(3)** 同じ反例空間で、同一入力$s$に対する最初の$2$回の出力が$e_1(s) = e_2(s) = x_2$となり、かつ同一入力の$3$回目に$x_1$を出す実行も排除できない処理系を考える。このとき最初の$2$回のバイト一致は成り立つが、$3$回目に異なる値$x_1 \ne x_2$を出し得るため決定性は従わず、また$x_2 \notin \mathcal{V}$であるため正当性も導かれない。$\blacksquare$

なお<!--ref:verification-stages#prop-60-3|命題 {n}.3-->[命題 60.3](#prop-60-3)<!--/ref--> (1)から各検査器の独立性やバグの確率的頻度が導かれるわけではなく、保証されるのは「全員一致をとることで誤受理集合$\bigcap_{j=1}^m B_j$が各$B_j$より広がることはない」という集合の包含関係にとどまる。とくに共通仕様そのものに欠陥があり全検査器が同じ不当入力を受理してしまえば、その共通部分は消えない。

この違いを手計算で確認するため、$3$つの入力$\mathcal{I} = \{x_1, x_2, x_3\}$と真の妥当集合$\mathcal{V} = \{x_1\}$の上で$2$つの検査器$C_1, C_2$を動かしてみよう。ここで$x_1$は正当な証明データ、$x_2$は共通仕様の欠陥を突いた不当データ、$x_3$は仕様上も明確に誤ったデータとし、

- $C_1$は$x_1$に$\mathsf{Inconclusive}$（資源不足）、$x_2$に$\mathsf{Accept}$、$x_3$に$\mathsf{Reject}$を返し、
- $C_2$は$x_1$に$\mathsf{Accept}$、$x_2$に$\mathsf{Accept}$、$x_3$に$\mathsf{Accept}$（$x_3$を見逃す個別バグ）を返す

とする。このとき各検査器の誤受理集合は$B_1 = \{x_2\}$、$B_2 = \{x_2, x_3\}$であり、共通部分$B_1 \cap B_2 = \{x_2\}$は空ではない。したがって$x_3 \notin B_1 \cap B_2$（$C_{\mathrm{and}}(x_3) = \mathsf{Reject}$）は弾かれる一方、共通部分に属する$x_2$は通過してしまう。また正当な$x_1$に対しても$C_1$の資源不足により$C_{\mathrm{and}}(x_1) = \mathsf{Inconclusive}$となるが、これは$x_1$の誤りを意味しない。

### 2026年11月の公式声明と独立検算記録の精読

ここで、2026年11月に公開されたリーマン予想およびディリクレGRHの形式証明に対して報告されている外部の検証記録を、報告主体と確認範囲を厳密に区別しながら読み解こう（本書自身がLean一式を再コンパイルしたり独立に再検算したりしたわけではなく、読者にも実行は求めない）。

まず2026年11月21日、**Lean FRO and Mathlib Initiative**の共同声明[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)が公開された。同声明は、11月20日に公開された**レヴェント・アルポゲ**（Levent Alpöge）らの原版[`[Alp26]`](../references/bibliography.md#bib-alp26)について、ライブラリがエラーなくコンパイルされること、`Mathlib`に登録された`RiemannHypothesis`の主張（すなわちリーマン予想RH）と一致すること、および標準公理のみに基づく証明の妥当性を確認したと発表した。なおこの声明で確認対象として明示されたのは`RiemannHypothesis`の主張であり、同じ形でディリクレGRH全体に触れたとは言っていない。

続いて、$5$つの目標定理すべてを網羅した体系的な独立検算ログが、MITの**アンドリュー・サザーランド**（Andrew Sutherland）によってClaude Codeを用いて作成され、原版ページ`grh`と短縮版ページ`shortgrh`の$2$ページとして公開された（[`[Sut26]`](../references/bibliography.md#bib-sut26)、以下はいずれも2026年11月27日 17:27 UTC更新時点の報告に基づく）。

まず**11月20日公開の原版[`[Alp26]`](../references/bibliography.md#bib-alp26)**についての記録を確認しよう。

- **規模と環境**
  使用版はLeanおよびMathlib `v4.33.1`であり、175,187ファイル・合計17,374,215行（コード本体15,531,759行）という大規模なソースツリーが報告されている。
- **公式カーネルと公理**
  コンパイル通過に加え、対象$5$定理の依存公理が標準$3$公理のみであること、公式カーネルによる全モジュールの再検査、および独立環境での書出し再現が確認された。
- **独立検査器**
  `nanoda`と`con-leche`が書出し全体を受理し、`lean4lean`がコンパイル済み全モジュールを受理した。さらに`con-ron`による証明検査および`con-leche`・`con-ron`両者の`--compare`による$5$定理の命題照合も実施された（同ログの原版`con-ron --compare` `3f22699b`では、解答側の1,468,418宣言と課題側の51,692宣言を受理している）。

ここで原版の`con-ron --compare`に現れる数字の大きさに注目しよう。解答側の1,468,418宣言に対して課題側は51,692宣言にとどまるが、両者の宣言数が一致しなくても命題照合が成り立つのは、課題側が基準ライブラリと目標$5$定理の型表現だけを持つのに対し、解答側が証明の内部で導入した膨大な補助定義や補題をすべて抱えているからである。`--compare`は「両側の全宣言数が同じか」を見るのではなく、<!--ref:verification-stages#sec-60-1|§{n}.1-->[§60.1](#sec-60-1)<!--/ref-->で整理した照合と<!--ref:verification-stages#thm-60-1|定理 {n}.1-->[定理 60.1](#thm-60-1)<!--/ref--> (2)の下閉部分グラフの考え方と同様に、指定された対象定理の型表現とそれらがたどる依存宣言が一致するかだけを監査する（ただし対象ファイルも照合ツールの実装も、後述の短縮版における`Challenge.lean`・`comparator.json`とは別であり、同じ「照合」という目的と実装の一致を混同してはならない）。

また[`[Sut26]`](../references/bibliography.md#bib-sut26)の原版の表では、11月25日にLean `v4.36.0`環境で**書き出しから**正規のchallengeと比較した`lake comparator`の一括検査（公理検査、`nanoda`、ならびにLeanの公式カーネルおよびparanoidカーネル）は成功している。これとは別の行の記録として、同梱の古い`con-leche`や`con-ron`が特定の帰納型（ログのいうreflexive inductive type）に未対応であったため終了コード`2`を返した例があり、新しい版の`con-leche`と`con-ron`は同じ対象を受理している。これは<!--ref:verification-stages#prop-60-3|命題 {n}.3-->[命題 60.3](#prop-60-3)<!--/ref--> (2)の実例であり、未対応構文による$\mathsf{Inconclusive}$を$\mathsf{Reject}$や「命題が偽」と取り違えてはならないことを示している。

次に、**11月25日公開のサーナウ短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)**についての[`[Sut26]`](../references/bibliography.md#bib-sut26)の報告を確認しよう。

- **規模と環境**
  使用版はLean `v4.35.0`、Mathlib `56a00585`である。`src`配下の`.lean`ファイルの規模は、読みやすい版`grh`が803ファイル・477,124行（空白・コメント除外299,902行）、圧縮版`grh-compact`が794ファイル・112,827行（空白・コメント除外76,149行）と報告されている。
- **二版の共通検査**
  `grh`と`grh-compact`の両版とも同じ$5$定理を対象に確認され、ソースの文字検索、公式カーネルによる全モジュール再検査、標準$3$公理のみへの依存、さらに各版ごとに$2$台の独立な計算機で生成した書出しがバイト一致することが確認された。
- **独立検査器とメモリ境界**
  `nanoda`、`con-leche`、`con-ron`、および後$2$者の`--compare`による命題照合を両版とも通過した。一方、隔離ビルド・命題照合・公理監査・`nanoda`・`lean4lean`・`con-leche`・`con-ron`・Lean既定およびparanoidカーネル等を一括実行する`lake comparator --paranoid`では、`grh-compact`は計算機A・Bの両機で成功したのに対し、読みやすい版`grh`は大きい方の計算機Bでは成功し（観測された必要メモリは332GB）、小さい計算機Aでは`lean4lean`のメモリ不足により判定なしとなった。

この`grh`と`grh-compact`のメモリ境界の違いもまた、証明の真偽ではなく検査器の計算資源上限によって$\mathsf{Inconclusive}$が生じるという<!--ref:verification-stages#prop-60-3|命題 {n}.3-->[命題 60.3](#prop-60-3)<!--/ref--> (2)の典型例である（ソースコードの行数だけからメモリ不足の原因を一概に断定するのではなく、観測された資源制約の例として受け止めるのが正確である）。

ここでバイト一致の意味と、原版・短縮版間の課題比較の位置づけを整理しておこう。まず、短縮版の各版で報告されたバイト一致とは、それぞれの版について二台の計算機で得た書出しが一致したにすぎない<!--mn:mn-60-3-->のであって、異なる版どうしの書出しが一致するわけでもなく、処理系一般の決定性や正当性を証明するものでもない。

::: margin mn-60-3 | 異なる版の間での非一致 | 二台の計算機で得た書出しが一致したにすぎない
書出しのバイト一致は「同じ版を別の環境A・Bで実行したとき、その2回の実行でビット単位まで同じ出力が再現された」という確認です。今回報告された読みやすい版`grh`と圧縮版`grh-compact`の書出しは互いに異なり、また同じ出力が再現されたこと単独では出力の正当性を意味しません。
:::

では、原版と短縮版で証明しようとしている目標命題の定義自体は本当に同じなのだろうか。[`[Sut26]`](../references/bibliography.md#bib-sut26)の短縮版ログページ`shortgrh`の節 *The statements* には、原版（Mathlib `v4.33.1`、コミット`0df444a3`）と短縮版（Mathlibコミット`56a00585`）の課題側の書出しを、束縛変数の改名を許して比較した結果が記録されている。両環境には同名の宣言が$50{,}232$個あり、原版側のみの宣言$1{,}460$個と短縮版側のみの宣言$1{,}941$個をそれぞれ加えると、

$$
\begin{aligned}
50{,}232 + 1{,}460 &= 51{,}692, \\
50{,}232 + 1{,}941 &= 52{,}173
\end{aligned}
$$

となって先述の原版課題側（$51{,}692$宣言）および短縮版課題側（$52{,}173$宣言）の総数と一致する。この比較において、$4$つの定義と$5$つの定理の型、ならびに`riemannZeta`や`DirichletCharacter.LFunction`などの上位定義は一致した一方で、同名の$50{,}232$宣言のうち下層を含め$10{,}750$宣言には構造の変更から宇宙変数名の違いに至る相違が見られる。これは短縮版内部の`grh`と`grh-compact`の比較とは別の話であり、また$2$環境全体の同値を形式的に証明したわけでもない。<!--ch:lean-verification-->[第59章](./ch59-lean-formal-verification.md)<!--/ch-->が紙の上で定義監査を行ったのは短縮版`grh`の固定環境であるが、[`[Sut26]`](../references/bibliography.md#bib-sut26)によるこの上位定義の照合によって原版の課題側ともつながる。

さらに重要なのは、これほど多数の独立チェッカーや再検査のログが並んでも、それらを「複数の独立した数学的証明が得られた」と数えてはならないという点である。個々のログが証明検査と命題照合の両方を調べるわけではなく、各検査の分担を合わせても確かめられるのは、$1$つの形式証明体系の規則に沿った項の正当性と基準定義との機械的な整合までであり、人間の数学者による理解や学術誌の査読を置き換えるものではない。

---

<a id="sec-60-5"></a>
## §60.5 公開検証の六段階と素数分布への橋渡し

::: prereq
### チェビシェフ関数$\psi(x)$と最小公倍数 | <!--ref:prime-map#def-2-1|第{n}章 §{n}.1 定義 {n}.1-->[第2章 §2.1 定義 2.1](./ch02-chebyshev-and-prime-error.md#def-2-1)<!--/ref-->・<!--ref:prime-map#lem-2-1|補題 {n}.1-->[補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref-->
第$2$チェビシェフ関数$\psi(x) = \sum_{n \le x}\Lambda(n)$の定義と、関係$e^{\psi(x)} = \operatorname{lcm}(1, 2, \dots, \lfloor x\rfloor)$。

### リーマン予想と素数誤差の漸近的同値性 | <!--ref:pnt#thm-25-3|第{n}章 §{n}.3 定理 {n}.3-->[第25章 §25.3 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->
フォン・コッホの定理の現代的定式化：$\psi(x) = x + O\bigl(\sqrt{x}(\log x)^2\bigr)$がリーマン予想と同値であること。

### 主要不等式からの帰着と両経路の比較 | <!--ch:main-inequality,long-window-comparison-->[第57章](./ch57-main-inequality-and-completion.md)・[第58章](./ch58-long-window-comparison.md)<!--/ch-->
ディリクレGRHとRHへの帰着構造、および原版と短縮版の違い。

### 命題照合と独立検査器の健全性 | <!--ref:verification-stages#prop-60-1|§{n}.1 命題 {n}.1-->[§60.1 命題 60.1](#prop-60-1)<!--/ref-->・<!--ref:verification-stages#prop-60-3|§{n}.4 命題 {n}.3-->[§60.4 命題 60.3](#prop-60-3)<!--/ref-->
証明検査・公理制限・命題照合の$3$条件と、三値検査器における健全性の意味。
:::

### 公開検証の六段階を峻別する

前節までに見た計算機検証はどれほど強力でも、それがそのまま数学界の合意や懸賞問題の解決認定に直結するわけではない。本書では、形式証明の公開から学術的な評価に至るまでの営みを次の**公開検証の6段階**として整理する。ただし、これは文書や発言がどの役割を語っているかを見分けるための読解上の区別であり、第$1$段階から第$6$段階へ一列に進む時系列の手順ではない（たとえば第$4$段階の人間の読解・再構成が第$3$段階や第$5$段階と並行して進むこともある）。

1. **第1段階：形式コードの公開**
   原版[`[Alp26]`](../references/bibliography.md#bib-alp26)（2026年11月20日）や短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（同11月25日）のように、証明コードとビルド手順が公開され、第三者が入力ソースを参照できる段階。
2. **第2段階：公式Leanカーネルでの検証**
   [`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)（2026年11月21日）や[`[Sut26]`](../references/bibliography.md#bib-sut26)が報告したように、公式カーネルによるビルドと型検査、および`#print axioms`による標準公理監査を通過する段階。
3. **第3段階：独立な検査器での検算と命題照合**
   [`[Sut26]`](../references/bibliography.md#bib-sut26)のように、`nanoda`、`con-leche`、`con-ron`、`lean4lean`などの独立チェッカーおよび`--compare`や`comparator`によって証明検査と命題照合の双方を再検算する段階。
4. **第4段階：人間の理解と数学的検証**
   機械が受理した証明の論理骨格を人間の数学者が読み解き、定義・補助補題・主定理のつながりを自然言語の論文・解説として再構成し検証する段階。2026年12月時点では、**マイケル・ルビンスタイン**（Michael Rubinstein）[`[Rub26]`](../references/bibliography.md#bib-rub26)が原版ゼータ専用解説v2（主要不等式$(M)$をH0〜H12へ帰着して整理）と短縮版解説v1.5.15（主要$3$定理の証明をLean側へ依拠して全体を解説）という異なる依存構造の解説稿を公開・更新している。また**レオニダス・アスキアナキス**（Leonidas Askianakis）[`[Ask26]`](../references/bibliography.md#bib-ask26)（2026年12月1日公開）は、結論から逆向きに選ばれた$58$個の推論を先行文献との歴史比較によって監査し既存数学の再結合構造を分析しつつ、人間による総合的な数学的理解と査読整理がなお継続課題であることを指摘している。
5. **第5段階：学術誌の査読**
   専門の査読付き数学誌へ論文として投稿され、独立した専門家による査読（ピアレビュー）を経て出版に至る段階。査読の進行状況や採否については、未確認のまま推測や断定をしないのが原則である。
6. **第6段階：ミレニアム懸賞問題の審査**
   **クレイ数学研究所**（Clay Mathematics Institute, CMI）の規定に基づく公式な審査段階。2026年12月4日に発表されたCMIの公式声明[`[CMI26]`](../references/bibliography.md#bib-cmi26)は、11月20日の発表を歴史的に重要な節目と受け止めつつ、計算機による形式検証と人間による厳密な数学的理解を明確に区別し、後者の進展を見守る立場を表明している。

とくに第$5$段階の学術誌査読・出版と第$6$段階の懸賞審査は区別を保つ必要がある。CMIの公式サイトおよび公式規定（2018年9月26日改訂、[`[CMI26]`](../references/bibliography.md#bib-cmi26)）は、検討に先立って挙げる$3$条件（§4(a)–(c)・§6(a)）と授賞の基準（§4(d)も含む）を分けている。検討に先立つ$3$条件は次の通りであり、これらをともに満たせばよい。

- **適格な出版媒体での発表（§4(a)・§6(a)）**
  §6(a)の原則は世界的評価のある査読付き数学媒体での出版であるが、科学諮問委員会の勧告に基づく理事会承認による緩和規定も置かれている。
- **その出版から最低2年の経過（§4(b)）**
  待機期間の起算点はコード公開日ではなく、所定の適格媒体での出版日である。
- **世界の数学界での広い受容（§4(c)）**
  広い受容が2年経過より後であるという順序要件はなく、上記の条件とともに満たされていればよい。

さらに授賞の基準には、これらに加えて§4(d)が含まれ、広い受容と公式問題文の問いへの十分な回答はCMIが判断する<!--mn:mn-60-4-->。なお本書は、どのような公式声明や懸賞の認定も数学的証明の前提には決してしない。

::: margin mn-60-4 | 検討の前提と授賞の基準 | 公式問題文の問いへの十分な回答はCMIが判断する
コード公開日を起算点としないうえ、適格媒体での出版（第5段階に相当）や期間経過だけで自動的に授賞が決まるものではなく、§4(c)・§4(d)を含む第6段階の判断はCMIに委ねられています。
:::

では、なぜ第$2$・第$3$段階の機械検証をすべて通過しても、なお第$4$・第$5$段階の人間の検証が欠かせないのだろうか。両者の役割は対立するのではなく、次のように互いに補い合っている。

- **機械検証が防ぐもの**
  多大な行数の計算や無数の場合分けの中での推論飛躍、見落とされた境界条件、暗黙のうちに追加された公理への依存。
- **人間の数学的理解が担うもの**
  形式定義が本当に私たちの意図した数学的概念を捉えているかの確認、証明の中でどの不変量や構造が本質的に効いているかの把握、そして手法が一般の代数体や保型$L$関数へなぜそのまま伸びないのかを見抜く展望の獲得。

章冒頭の問いへ戻れば、`grh/Challenge.lean`の$5$つの`by sorry`は照合設定`grh/comparator.json`が参照する**比較用の問題枠**であり、それを読み込まない`grh/src/Main.lean`の証明検査・標準$3$公理監査と組み合わせることで<!--ref:verification-stages#def-60-1|定義 {n}.1-->[定義 60.1](#def-60-1)<!--/ref-->の$3$条件が揃う。そのうえで公開検証の$6$段階を区別すれば、第$2$・第$3$段階の機械検証と、第$4$段階以降の人間の数学的検証・学術誌査読・CMI審査の役割を混同せずに読み分けられる。

### シェーンフェルトの条件付き評価と検証記録の区別

最後に、証明された命題がMathlibの標準的な定義`RiemannHypothesis`と一致して定まることの数学的な意義を、$1$つの条件付き評価とその検算記録の区別を通じて確かめておこう。

まず純粋に数学的な条件付き定理として、**ローウェル・シェーンフェルト**（Lowell Schoenfeld）が1976年の論文 “Sharper bounds for the Chebyshev functions $\theta(x)$ and $\psi(x)$. II” の Theorem 10, (6.2)（書誌は[`[Sut26]`](../references/bibliography.md#bib-sut26)を参照）で証明した古典的評価がある。その主張は、**リーマン予想を仮定すれば**、すべての実数$x \ge 73.2$に対して第$2$チェビシェフ関数$\psi(x)$が明示的な定数付きで

$$
\bigl\lvert \psi(x) - x \bigr\rvert < \frac{\sqrt{x}\,(\log x)^2}{8\pi} \tag{60.3}
$$

を満たす、というものである。係数$\frac{1}{8\pi}$と下限$73.2$を導くこの片方向（RH $\implies$ 式(60.3)）の証明には、低位零点の数値計算と明示公式の精密評価を要するため本書では証明に立ち入らず、以下で示す逆向きの導出や個別点での初等検算と区別する。

一方、逆向き（**すべての**実数$x \ge 73.2$で式(60.3)が成立 $\implies$ リーマン予想）は、私たちが<!--ref:pnt#thm-25-3|第{n}章 §{n}.3 定理 {n}.3-->[第25章 §25.3 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->で既に証明したフォン・コッホの定理から直ちに導ける。すなわち、すべての$x \ge 73.2$で式(60.3)が成り立てば、残る有界区間$2 \le x < 73.2$上の誤差は$\psi(73.2) + 73.2$で抑えられて定数倍に吸収されるため、すべての$x \ge 2$で$\psi(x) = x + O\bigl(\sqrt{x}\,(\log x)^2\bigr)$が従い、同定理（$\Theta_0 = \frac{1}{2}$）よりリーマン予想$\Theta = \frac{1}{2}$が得られる。

これに対して、短縮版の独立検証記録[`[Sut26]`](../references/bibliography.md#bib-sut26)の *An arithmetic consequence: Schoenfeld's bound* で報告されているのは、`RiemannHypothesis`と「すべての$x \ge 73.2$に対する式(60.3)」の**同値性**の形式証明があり、それを圧縮版`grh-compact`の`RiemannHypothesis`と組み合わせて無条件の明示評価を得て検算した結果である。数学的な条件付き定理そのものと、同値性の形式証明および圧縮版のRHを組み合わせて検算した記録は、このように区別して位置づける必要がある。

なお、なぜ式(60.3)に$x \ge 73.2$のような下限が付いているのかを、小さな点$x = 2$で手計算してみよう。$\psi(2) = \log 2$に対し、$2^4 = 16 < 19.683 = (2.7)^3 < e^3$から$\log 2 < \frac{3}{4}$が従うため、左辺は$\lvert\psi(2) - 2\rvert = 2 - \log 2 > 1.25$である。一方、$\sqrt{2} < \frac{3}{2}$、$(\log 2)^2 < \frac{9}{16}$、$\pi > 3$を用いると右辺は

$$
\begin{aligned}
\frac{\sqrt{2}\,(\log 2)^2}{8\pi}
&< \frac{\frac{3}{2}\cdot\frac{9}{16}}{24} \\
&= \frac{9}{256} < 0.04 < 1.25 < \lvert\psi(2) - 2\rvert
\end{aligned}
$$

となり、$x = 2$では式(60.3)が成り立たない。この計算が示すのは、式(60.3)が$x \ge 2$全域までは広がらないという事実であり、閾値$73.2$が最小値であることまでは主張しない。

また<!--ref:prime-map#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref-->を用いれば$\psi(x) = \log\operatorname{lcm}(1, 2, \dots, \lfloor x\rfloor)$と書けるから、$x = 100$のような具体的な点では不等式(60.3)が成り立つことを、浮動小数点近似に頼らず初等的な素因数分解と対数評価だけで手計算検証できる（<!--ex:verification-stages#exr-60-4|問題 {n}.4-->[問題 60.4](../exercises/ex60.md#exr-60-4)<!--/ex-->）。もちろん有限個の点や有界区間での確認がRHの証明にならないのは<!--ref:zeros#sec-16-4|第{n}章 §{n}.4-->[第16章 §16.4](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#sec-16-4)<!--/ref-->で見た通りであるが、形式証明で得られた`RiemannHypothesis`を既知の明示的評価へそのまま接続できる点に、ライブラリ共通定義で形式化する意義が表れている。

::: tip ここを覚えておこう（後の章への伏線）：標準のRHから具体的な素数分布へ
本章で形式検証の仕組みと$6$つの検証段階を見渡したことで、第IX部の後半へ進む準備が整いました。次章（<!--ch:unconditional-consequences-->[第61章](../outline.md#ch-unconditional-consequences)<!--/ch-->）では、ディリクレ$L$関数のGRHから直ちに引き出せる固定した法$q$の算術級数$\psi(x; q, a)$の平方根誤差や$2$次体のデデキントゼータ関数のRHを導出し、さらに短区間における素数存在の「$\log x$因子の壁」を見極めます。
:::

---

<a id="sec-60-6"></a>
## §60.6 演習問題

---

<a id="col-60-01"></a>
::: info 章末余白コラム：機械は何を信頼しようとしたか——Automathから四色定理・ケプラー予想へ
数学の証明を形式化して計算機で検査する試みは、2026年に突然始まったわけではない。その原点と歩みを振り返ると、時代ごとに「人間は何を機械に委ね、何を最後に信頼しようとしたのか」という問いの移り変わりが見えてくる。

最初期の証明チェッカーとして知られる**Automath**は、オランダの数学者**ニコラース・ホーヴァート・ド・ブラウン**（Nicolaas Govert de Bruijn）によって1960年代後半に開発が始まった（[`[Auto12]`](../references/bibliography.md#bib-auto12)）。ド・ブラウンが目指したのは、計算機に自動で難問を解かせることではなく、人間が書いた数学の証明から曖昧さや暗黙の仮定を取り除き、型理論に基づくごく少数の基本規則で機械的に検算できる言語を作ることであった。

それから約$40$年後、ループのない有限平面グラフの$4$彩色可能性を問う**四色定理**の形式化が、**ジョルジュ・ゴンティエ**（Georges Gonthier）らによって証明支援系**Coq**の上で達成された（2005年に形式化を達成し、2008年に論考[`[Gon08]`](../references/bibliography.md#bib-gon08)として報告）。1976年の最初の証明では、多数の可約配置の検査を専用の計算機プログラムに依存したため、そのプログラム自体の正しさを人間が保証できるのかという議論が残った。ゴンティエらの形式化は、その専用プログラムの実行結果を外から信用する代わりに、グラフの表現とアルゴリズムの正当性証明そのものをCoqの単一カーネルの中で形式化し、信頼の根拠を汎用的な型検査器$1$つへ集約した画期的な仕事であった。

さらに3次元空間における球の最密充填を巡る**ケプラー予想**では、**トマス・ヘイルズ**（Thomas Hales）らの**Flyspeck**プロジェクトが、**HOL Light**と**Isabelle**という複数の証明支援系を用いて形式証明を完成させ、2017年に論文[`[Hal17]`](../references/bibliography.md#bib-hal17)として報告した。膨大な数の非線形不等式と線形計画法の計算を伴う元論文の査読が難航した末に、形式検証によって計算部分と組合せ論的場合分けを証明支援系の上で統合的に検査した例である（もっとも複数の証明支援系や外部計算の結果をつなぐ場面では、系間の接続部分の信頼という論点も残る）。

これら20世紀後半から2010年代までの代表的な形式証明では、人間が先に作り上げた数学的証明や計算計画を、計算ミスの余地をなくすために機械の言葉へ翻訳する進め方がとられてきた。これに対し、2026年の[`[Alp26]`](../references/bibliography.md#bib-alp26)や[`[Ser26]`](../references/bibliography.md#bib-ser26)では、まず計算機上で独立チェッカーを通過する巨大な形式証明が現れ、そのあとで人間がその骨格を読み解き再構成して理解を追いかけるという、逆向きの協働が本格的に姿を現した。機械のカーネルが保証する形式的正当性と、人間が言葉と概念で掴み取る数学的理解——その両輪をどう噛み合わせるかが、これからの数学の新しい課題になっている。
:::
