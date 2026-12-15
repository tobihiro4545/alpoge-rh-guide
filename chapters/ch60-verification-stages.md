# 第<!--chnum:verification-stages-->60<!--/chnum-->章 独立チェッカーと公開検証の6段階——機械検証と人間の理解の架け橋

<!--ch:lean-verification-->[第59章](./ch59-lean-formal-verification.md)<!--/ch-->で私たちは、**ルーク・サーナウ**（Luke Sernau）の短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（読みやすい版`grh`、2026年11月25日公開）にある命題定義ファイル`grh/src/Statements.lean`と最終定理ファイル`grh/src/Main.lean`を読み解き、そこに書かれた`RiemannHypothesis`やディリクレ$L$関数の無零点命題の型が、本書の<!--ref:zeros#def-16-3|第{n}章 §{n}.4 定義 {n}.3-->[第16章 §16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->および<!--ref:dirichlet-grh#thm-41-1|第{n}章 §{n}.1 定理 {n}.1-->[第41章 §41.1 定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->の命題と整合することを確かめた。ところが同じ配布ツリーの$1$つ上の階層にある課題ファイル`grh/Challenge.lean`を開くと、同じ`riemannHypothesis`をはじめとする$5$個の定理すべてに、証明を省略する`by sorry`が置かれているのに出会う。

「証明を機械で検査したのなら、どうして配布ファイルには`sorry`が五つもあるのか」。この自然な疑問に答えるには、まず**証明検査**（ある環境$\Gamma$の中で証明項$T$が型$P$をもつという推論$\Gamma \vdash T : P$を確かめること）と、**命題照合および公理制限**（その$P$が外部に固定された目標命題$P_0$と定義上一致し、許された標準公理だけから導かれていると確かめること）を切り分ける必要がある。なぜなら型検査器だけでは「どのファイルが何を仮定しているか」「同じ名前の定理に弱い中身が差し替えられていないか」を見分けられないからである。

本章の目標は、Lean 4のカーネルと**信頼計算基盤**（TCB：trusted computing base）の仕組みから始めて、宣言間の依存公理グラフ、独立チェッカーによる検算記録の読み方、そして形式検証と人間の数学的理解および学術的評価を区別する**公開検証の6段階**を筋道立てて整理することにある。最後には冒頭の疑問に完全に答え、さらに短縮版の検算報告にも現れるシェーンフェルトの明示的素数評価を通じて、次章（<!--ch:unconditional-consequences-->[第61章](../outline.md#ch-unconditional-consequences)<!--/ch-->）の具体的な数論的帰結へ橋を架ける。

---

<a id="sec-60-1"></a>
## §60.1 五つの未証明宣言の謎——証明検査と命題照合の分離

::: prereq
### 素数無限性の定式化 | <!--ref:preface#thm-0-1|{label} §{n}.1 定理 {n}.1-->[序文 §0.1 定理 0.1](./ch00-preface.md#thm-0-1)<!--/ref-->・<!--ref:lean-verification#prop-59-1|第{n}章 命題 {n}.1-->[第59章 命題 59.1](./ch59-lean-formal-verification.md#prop-59-1)<!--/ref-->
素数が無数に存在することの数学的定式化と、Leanにおける$2$通りの表現。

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

ここで重要なのは、`Main`側が課題側の証明省略宣言を一切読み込まない<!--mn:mn-60-1-->という構造である。`Challenge.lean`は「この型を証明せよ」という問題用紙の役割を担い、解答側のコードが勝手な定義へすり替わっていないかを外部から機械的に突き合わせるための基準として分離されている。

::: margin mn-60-1 | 比較用の型と本体の分離 | 課題側の証明省略宣言を一切読み込まない
問題用紙である`Challenge`を解答側`Main`が`import`していないからこそ、`Main`の証明項の中に`Challenge`由来の`sorry`が紛れ込む余地がなくなります。両者は独立にビルドされたうえで、比較ツールの側から共通の`Statements`と`Mathlib`の上で型どうしが突き合わされます。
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

なぜ証明検査だけでなく、わざわざ`Challenge`と`Main`の比較や`#print axioms`による公理監査を組み合わせるのだろうか。それを納得するため、もしこれらのどれか$1$つを欠いたときにどのような抜け道が開くかを、素数無限性などの小さな例で手計算してみよう。

### 抜け道を作る三つの反例と定義上の一致の限界

第$1$に、定理名の文字列だけを合わせて**命題の型を緩めた反例**を考える。<!--ref:preface#thm-0-1|{label} 定理 {n}.1-->[序文 定理 0.1](./ch00-preface.md#thm-0-1)<!--/ref-->の素数の無限性は、<!--ref:lean-verification#prop-59-1|第{n}章 命題 {n}.1-->[第59章 命題 59.1](./ch59-lean-formal-verification.md#prop-59-1)<!--/ref-->の通り、自然数の上の有界性の否定として

$$
P_0 :\equiv \bigl(\forall n \in \mathbb{N},\ \exists p \in \mathbb{N},\ p \ge n \land \operatorname{Prime}(p)\bigr)
$$

と表される。もし解答側が同じ定理名`euclid_primes`を掲げながら、型を単なる存在命題

$$
P_{\mathrm{weak}} :\equiv \bigl(\exists p \in \mathbb{N},\ \operatorname{Prime}(p)\bigr)
$$

へ緩めたなら、$p = 2$を与えるだけの自明な証明項$T_{\mathrm{weak}}$に対して$\Gamma \vdash T_{\mathrm{weak}} : P_{\mathrm{weak}}$が成立する。ところが、仮に$\mathbb{N}$上で述語$\operatorname{Prime}^*(k)$を「$k = 2$のときに限り真」と解釈する模型をとれば、$P_{\mathrm{weak}}$は真であるのに$n = 3$で$P_0$は偽となるため、$P_{\mathrm{weak}} \implies P_0$は論理的に成り立たない。

同様のすり替えは名前の再定義でも起こる。解答側が独自に`def RiemannHypothesis : Prop := riemannZeta (-2) = 0`という別定義を用意すれば、`theorem riemannHypothesis : RiemannHypothesis`という文字列だけの見かけを保ったまま、自明な零点の等式を証明しただけで通ってしまう。したがって文字列の一致は意味の保証にならない。

第$2$に、型$P_0$を一切変えなくても、**環境$\Gamma$の側に隠れた公理を置いた反例**を考えよう。もし環境$\Gamma$に`sorryAx`（任意の命題$A$に対して型$A$の項を返す万能公理）や、目標命題$P_0$そのものを公理として追加すれば、証明検査器は$\Gamma \vdash T : P_0$を正しい推論として受理する。つまり「型検査を通った」という事実は、公理制限を伴わない限り、無前提に定理が導かれたことを意味しない。

第$3$に、機械的な命題照合が何を行い、**何を行わないか**を区別しよう。比較ツールが確かめるのは、共通の依存定義（たとえば`Statements`と`Mathlib`）のもとで略記を展開し計算規則で簡約したときに、課題側の型$P_0$と解答側の型$P$が**定義上等しい**（definitionally equal）ことである。

たとえば$\operatorname{Prime}(p)$を略記$\operatorname{IsPrime}(p) := \operatorname{Prime}(p)$で包んでも、定義を展開すれば$\operatorname{IsPrime}(p)$と$\operatorname{Prime}(p)$は定義上一致する。これに対して、同じ素数の無限性を述べる「任意の上界$n$より大きい素数が存在する」という表現と「素数全体が有限集合でない」という表現（<!--ref:lean-verification#prop-59-1|第{n}章 命題 {n}.1-->[第59章 命題 59.1](./ch59-lean-formal-verification.md#prop-59-1)<!--/ref-->）や、Mathlibの`RiemannHypothesis`と本書の<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->との一致（<!--ref:lean-verification#thm-59-1|第{n}章 定理 {n}.1-->[第59章 定理 59.1](./ch59-lean-formal-verification.md#thm-59-1)<!--/ref-->）は、定義を展開するだけでは同じ式にならず、背理法や解析接続の性質を使う**数学的同値性**である。機械的な命題照合は一般の数学的同値性を自動判定するものではなく、「目標の型$P_0$が意図した数学的命題を表しているか」を読む作業は<!--ch:lean-verification-->[第59章](./ch59-lean-formal-verification.md)<!--/ch-->で終えておかなければならない。

### 証明検査・公理制限・命題照合の抽象モデル

以上の考察を、形式系に頼らない簡潔な集合論のモデルとして定式化し、$3$条件が揃ったときの健全性と、各条件が欠けたときの論理的独立性を証明しよう。

<a id="def-60-1"></a>
> **定義 60.1（型判断・定義上の一致と検証の$3$条件）**
> 式（項および型を表す記号列）全体の空でない集合を$\mathcal{E}$とし、$\mathcal{E}$上に**定義上の一致**（definitional equality）を表す同値関係$\equiv_{\mathrm{def}}$を与える。環境$\Gamma$（利用可能な公理集合$A(\Gamma)$と定義辞書を束ねた組）と項$T \in \mathcal{E}$、型$P \in \mathcal{E}$の間の$3$項関係$\Gamma \vdash T : P$を**型判断**と呼び、次の変換規則を満たすとする：$\Gamma \vdash T : P$かつ$P \equiv_{\mathrm{def}} P'$ならば$\Gamma \vdash T : P'$。
>
> 外部に固定された基準環境$\Gamma_0$、目標命題$P_0 \in \mathcal{E}$、および許可された公理の部分集合$A_{\mathrm{perm}}$に対して、提出された組$(\Gamma, T, P)$が以下の$3$条件をすべて満たすとき、$(\Gamma, T, P)$は基準$(\Gamma_0, P_0, A_{\mathrm{perm}})$に対する**検証を通過する**という。
>
> 1. **証明検査条件**：型判断$\Gamma \vdash T : P$が成立する。
> 2. **公理制限条件**：$T$と$P$の導出において$\Gamma$内で参照される公理の集合$\operatorname{Ax}_\Gamma(T, P) \subseteq A(\Gamma)$が、許可公理集合$A_{\mathrm{perm}}$に含まれる（$\operatorname{Ax}_\Gamma(T, P) \subseteq A_{\mathrm{perm}}$）。
> 3. **命題照合条件**：$P_0$と$P$に現れる共通定義の解釈環境が$\Gamma_0$と一致し、かつ$\Gamma_0$側の定義展開のもとで$P \equiv_{\mathrm{def}} P_0$が成り立つ。

ここで、式から真理値$\{0, 1\}$への評価写像を導入すれば、なぜ$3$条件が$1$つも欠けてはならないのかが厳密に見える。

<a id="prop-60-1"></a>
> **命題 60.1（$3$条件の健全性と論理的独立性）**
> 定義 60.1 の設定のもとで、命題の式に真理値$\llbracket P \rrbracket \in \{0, 1\}$を割り当てる解釈$\llbracket \cdot \rrbracket$が次の$2$つの性質を満たすとする：
> - **型判断の健全性**：$\Gamma \vdash T : P$が成り立ち、かつすべての$a \in \operatorname{Ax}_\Gamma(T, P)$で$\llbracket a \rrbracket = 1$ならば、$\llbracket P \rrbracket = 1$である。
> - **定義一致の不変性**：共通定義の解釈が$\Gamma_0$と一致するもとで$P \equiv_{\mathrm{def}} P_0$ならば、$\llbracket P \rrbracket = \llbracket P_0 \rrbracket$である。
>
> このとき次が成り立つ。
>
> 1. **健全性**：すべての$a \in A_{\mathrm{perm}}$に対して$\llbracket a \rrbracket = 1$であり、かつ提出組$(\Gamma, T, P)$が検証の$3$条件（1）〜（3）をすべて満たすならば、目標命題は真である（$\llbracket P_0 \rrbracket = 1$）。
> 2. **独立性（反例の存在）**：$\llbracket P_0 \rrbracket = 0$となる偽の目標命題$P_0$および$\llbracket a \rrbracket = 1$（$\forall a \in A_{\mathrm{perm}}$）を満たす標準解釈のもとでも、$3$条件のうち任意の$2$つを満たしながら残りの$1$つだけを欠く組$(\Gamma, T, P)$がそれぞれ具体的に構成できる。

**証明.** **(1)** 提出組$(\Gamma, T, P)$が条件（1）〜（3）を満たすとする。条件（2）より$\operatorname{Ax}_\Gamma(T, P) \subseteq A_{\mathrm{perm}}$であるから、仮定よりすべての$a \in \operatorname{Ax}_\Gamma(T, P)$について$\llbracket a \rrbracket = 1$が成り立つ。これに条件（1）の$\Gamma \vdash T : P$と型判断の健全性を適用すると$\llbracket P \rrbracket = 1$を得る。さらに条件（3）により共通定義の解釈が一致し$P \equiv_{\mathrm{def}} P_0$が成り立つので、定義一致の不変性から$\llbracket P_0 \rrbracket = \llbracket P \rrbracket = 1$となる。

**(2)** 目標命題を$P_0 :\equiv (0 = 1)$（したがって$\llbracket P_0 \rrbracket = 0$）、許可公理集合を$A_{\mathrm{perm}} = \{a_0\}$（$a_0 :\equiv (0 = 0)$、$\llbracket a_0 \rrbracket = 1$）とし、環境$\Gamma_0$に偽なる万能公理$a_{\mathrm{sorry}}$（$\llbracket a_{\mathrm{sorry}} \rrbracket = 0$）とは別の論理構造を以下のように与えて$3$つの場合を作る。

- **条件（1）のみを欠く場合**：$(\Gamma_0, T_{\mathrm{bad}}, P_0)$において、$T_{\mathrm{bad}}$を正しい導出にならない記号列（たとえば無関係な定数$a_0$）とし、$\operatorname{Ax}_{\Gamma_0}(T_{\mathrm{bad}}, P_0) = \{a_0\} \subseteq A_{\mathrm{perm}}$、かつ$P_0 \equiv_{\mathrm{def}} P_0$を満たすとする。これは（2）と（3）を満たすが、$\Gamma_0 \vdash T_{\mathrm{bad}} : P_0$は成り立たず（1）のみに反する。
- **条件（2）のみを欠く場合**：環境$\Gamma_1$を$\Gamma_0$に公理$a_{\mathrm{sorry}}$（型$0 = 1$を持つ）を加えたものとし、$T := a_{\mathrm{sorry}},\ P := P_0$ととる。このとき$\Gamma_1 \vdash a_{\mathrm{sorry}} : P_0$かつ$P \equiv_{\mathrm{def}} P_0$ゆえ（1）と（3）を満たすが、$\operatorname{Ax}_{\Gamma_1}(T, P) = \{a_{\mathrm{sorry}}\} \nsubseteq A_{\mathrm{perm}}$となり（2）のみに反する。実際`Challenge.lean`の`by sorry`が返す項はこの型に該当する。
- **条件（3）のみを欠く場合**：$P := (0 = 0)$、$T := a_0$、$\Gamma := \Gamma_0$ととると、$\Gamma_0 \vdash a_0 : (0 = 0)$かつ$\operatorname{Ax}_{\Gamma_0}(T, P) = \{a_0\} \subseteq A_{\mathrm{perm}}$ゆえ（1）と（2）を満たすが、$(0 = 0) \not\equiv_{\mathrm{def}} (0 = 1)$であるため（3）のみに反する。$\blacksquare$

命題 60.1 が示す通り、`Challenge.lean`に$5$つの`sorry`があるのは証明が未完成だからではなく、条件（3）の比較基準となる型$P_0$の側を解答から切り離して固定するための仕組みである。一方、条件（2）の公理依存集合$\operatorname{Ax}_\Gamma(T, P)$はどのように計算され、そもそもその計算を実行するソフトウェア自体をどこまで信頼できるのだろうか。次節では、この信頼の構造と公理グラフの理論を厳密に調べる。

---

<a id="sec-60-2"></a>
## §60.2 信頼計算基盤と依存公理のグラフ

::: prereq
### イデアルと合同関係による商環 | <!--ref:polynomial-rings#def-26-2|第{n}章 §{n}.1 定義 {n}.2-->[第26章 §26.1 定義 26.2](./ch26-ideals-and-polynomial-rings.md#def-26-2)<!--/ref-->
集合上の同値関係（反射律・対称律・推移律）と同値類からなる商構造の基本例。

### 整域の分数体と同値類 | <!--ref:polynomial-rings#prop-26-1|第{n}章 §{n}.2 命題 {n}.1-->[第26章 §26.2 命題 26.1](./ch26-ideals-and-polynomial-rings.md#prop-26-1)<!--/ref-->
商集合における代表元に依らない写像の良定義性。

### 証明検査と命題照合の分離 | <!--ref:verification-stages#def-60-1|§{n}.1 定義 {n}.1-->[§60.1 定義 60.1](#def-60-1)<!--/ref-->・<!--ref:verification-stages#prop-60-1|命題 {n}.1-->[命題 60.1](#prop-60-1)<!--/ref-->
型判断$\Gamma \vdash T : P$、公理制限条件、命題照合条件の$3$条件による検証の定式化。
:::

### ソースからカーネルへの流れと信頼の四層

Lean公式リファレンスマニュアル（*Axioms*、[`[LeanRef]`](../references/bibliography.md#bib-leanref)）が示す通り、私たちが書く`.lean`ソースファイルが直接そのまま検査されるわけではない。処理は次の$3$つの段階を順に通る。

1. **構文解析**（parsing）：テキストファイルを構文木へ読み込む。
2. **精緻化**（elaboration）：省略された暗黙引数や型クラスを推論し、`simp`や`ring`といった戦術（tactic）を実行して、一切の省略を含まない具体的な証明項$T$と型$P$を組み上げる。
3. **カーネル型検査**（kernel type checking）：既存の環境$\Gamma$と少数の基本推論規則だけを用いて、完成した組$(T, P)$が本当に$\Gamma \vdash T : P$を満たすかを検査する。

この分離の利点は、第$2$段階の精緻化器が数十万行の複雑な探索アルゴリズムを含んでいても、バグによって誤った証明項$T$が出力されれば第$3$段階の**カーネル**がそれを弾く点にある。

ただし、ここでよくある誤解を避けなければならない。「Leanの**信頼計算基盤**（TCB）は数千行のカーネルコードだけだ」と単純化して断定してはならないのである。命題 60.1 で確認した通り、数学的結論を信頼するときには次の$4$つの層がすべて関わっている。

- **仕様と表示の層**：目標命題$P_0$が意図通りの数学的意味を持っているか（前章の定義監査）、また出力を読む人間向けの表示器が誤解なく型を表示しているか。
- **論理仕様の層**：依存型理論の推論規則と公理系自体が無矛盾であるか。
- **実装の層**：カーネルや比較ツール、公理監査コマンドのソースコードにバグがないか。
- **実行系の層**：カーネルをコンパイルするコンパイラ、OS、メモリ、CPUなどの計算機環境が仕様通りに動作するか。

したがって「信頼を最小化する」とは、これらの層を消滅させることではなく、複雑な探索（精緻化）を信頼範囲から切り離し、さらに第$3$節で扱う独立検査器や書出し再現によって「実装の層」と「実行系の層」のリスクを独立に点検できるようにすることを意味する。

### 有限非循環の宣言グラフと依存公理の帰納法

次に、環境$\Gamma$の中で特定の定理がどの公理に依存しているかを調べる`#print axioms`の論理を、有限有向グラフとして厳密に追ってみよう。一般定理を定式化する前に、$5$つの宣言からなる小さな具体例を手計算する。

頂点として$2$つの公理$a_1 := \mathrm{propext}$、$a_2 := \mathrm{sorryAx}$と、$3$つの定義済み宣言$d_1$（補題）、$d_2$（解答側の定理）、$d_3$（課題側の定理）をとる。依存関係は次のように張られているとする：$d_1$は$a_1$のみを参照し、$d_2$は$d_1$のみを参照し、$d_3$は$a_2$のみを参照する。

このとき環境全体には$a_2$（`sorryAx`）が含まれているが、$d_2$から有向辺を辿って到達できる公理は$a_1$のみであり、$a_2$には絶対に到達しない。反対にもし補題$d_1$の**型表現**（結論の命題の中身）に$a_2$へ依存する定義が紛れ込んでいれば、証明項本体に$a_2$が見えなくても、型と定義の両方の依存辺を含めたグラフ上では$d_2 \to d_1 \to a_2$という経路が現れる。この「環境全体と特定結論の区別」および「型表現を含む全依存辺の追跡」が公理監査の要である。

<a id="def-60-2"></a>
> **定義 60.2（有限非循環の宣言グラフと再帰的依存公理集合）**
> 有限の頂点集合$V$が公理の集合$V_{\mathrm{ax}}$と定義・定理の集合$V_{\mathrm{def}}$に互いに素に分割されているとする（$V = V_{\mathrm{ax}} \sqcup V_{\mathrm{def}}$）。有向グラフ$(V, E)$は各辺$(v, u) \in E$が「宣言$v$の型表現または定義・証明項の中に定数$u$が直接現れること」を表し、閉路を持たない**有限非循環有向グラフ**（DAG）であるとする。
>
> 各頂点$v \in V$の直接依存集合を$\operatorname{Dep}(v) := \{u \in V : (v, u) \in E\}$とおく。グラフが非循環であるから、全頂点を$(v_i, v_j) \in E \implies j < i$となる**位相順序**$v_1, v_2, \dots, v_N$（$N = \#V$）に並べることができる。この順序に沿った再帰によって、各$v \in V$の**依存公理集合**$\operatorname{Ax}(v) \subseteq V_{\mathrm{ax}}$を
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

なお実際の型理論では、公理自身の型が既に宣言された型構成子（たとえば`Prop`の要素や基礎型）に依存することがあるため、$V_{\mathrm{ax}}$の元であっても$\operatorname{Dep}(v) \ne \emptyset$となり得る。そこで定理では、公理がすべて葉（$\operatorname{Dep}(a) = \emptyset$）である特別な場合と、一般のDAGの場合の両方を統一的に証明しよう。

<a id="thm-60-1"></a>
> **定理 60.1（依存公理集合の経路特徴づけと下閉性）**
> 定義 60.2 の有限非循環宣言グラフ$(V, E)$において、次が成り立つ。
>
> 1. 各頂点$v \in V$に対して、$v$から長さ$0$以上の有向経路で到達可能な公理の集合を
>
>    $$
>    \operatorname{Reach}_{\mathrm{ax}}(v) := \bigl\{a \in V_{\mathrm{ax}} : v \text{ から } a \text{ への長さ } 0 \text{ 以上の有向経路が存在する}\bigr\} \tag{60.2}
>    $$
>
>    と定めると、すべての$v \in V$について$\operatorname{Ax}(v) = \operatorname{Reach}_{\mathrm{ax}}(v)$が成り立つ。とくにすべての公理$a \in V_{\mathrm{ax}}$が葉（$\operatorname{Dep}(a) = \emptyset$）であれば、$\operatorname{Ax}(v)$は$v$から葉へ至るすべての有向経路の終点に現れる公理の集合に一致する。
> 2. 部分集合$V' \subseteq V$が依存関係について下に閉じている（すべての$v \in V'$について$\operatorname{Dep}(v) \subseteq V'$）ならば、誘導部分グラフ$(V', E \cap (V' \times V'))$上で式(60.1)により定めた集合$\operatorname{Ax}_{V'}(v)$は、すべての$v \in V'$について元の$\operatorname{Ax}(v)$と一致する。

**証明.** **(1)** 頂点の位相順序$v_1, v_2, \dots, v_N$（$(v_i, v_j) \in E \implies j < i$）の添字$i$に関する強い数学的帰納法で$\operatorname{Ax}(v_i) = \operatorname{Reach}_{\mathrm{ax}}(v_i)$を示す。

基底段階として$i = 1$を考える。位相順序の条件より$j < 1$なる添字は存在しないため、$\operatorname{Dep}(v_1) = \emptyset$であり、$v_1$から出る長さ$1$以上の有向経路は存在しない。したがって長さ$0$の経路（$v_1$自身のみ）を考えると、$v_1 \in V_{\mathrm{ax}}$のときは式(60.1)より$\operatorname{Ax}(v_1) = \{v_1\} = \operatorname{Reach}_{\mathrm{ax}}(v_1)$、$v_1 \in V_{\mathrm{def}}$のときは$\operatorname{Ax}(v_1) = \emptyset = \operatorname{Reach}_{\mathrm{ax}}(v_1)$となり一致する。

次に$1 < i \le N$をとり、すべての$j < i$に対して$\operatorname{Ax}(v_j) = \operatorname{Reach}_{\mathrm{ax}}(v_j)$が成り立つと仮定する。任意の$u \in \operatorname{Dep}(v_i)$は位相順序より$u = v_j$（$j < i$）の形をとるので、帰納法の仮定から$\operatorname{Ax}(u) = \operatorname{Reach}_{\mathrm{ax}}(u)$が成り立つ。

一方、定義より$v_i$から$a \in V_{\mathrm{ax}}$への長さ$0$以上の有向経路が存在することは、「（長さ$0$の経路として）$a = v_i \in V_{\mathrm{ax}}$であるか、またはある$u \in \operatorname{Dep}(v_i)$を経由して$u$から$a$への長さ$0$以上の有向経路が存在すること」と同値である。したがって集合の等式として

$$
\operatorname{Reach}_{\mathrm{ax}}(v_i) =
\begin{cases}
\{v_i\} \cup \displaystyle\bigcup_{u \in \operatorname{Dep}(v_i)} \operatorname{Reach}_{\mathrm{ax}}(u) & (v_i \in V_{\mathrm{ax}}), \\[2ex]
\displaystyle\bigcup_{u \in \operatorname{Dep}(v_i)} \operatorname{Reach}_{\mathrm{ax}}(u) & (v_i \in V_{\mathrm{def}})
\end{cases}
$$

が成立する。右辺の各$\operatorname{Reach}_{\mathrm{ax}}(u)$を帰納仮定で$\operatorname{Ax}(u)$に置き換えれば式(60.1)の右辺そのものになるから、$\operatorname{Ax}(v_i) = \operatorname{Reach}_{\mathrm{ax}}(v_i)$が得られる。帰納法により全$v \in V$で成立する。

とくにすべての$a \in V_{\mathrm{ax}}$で$\operatorname{Dep}(a) = \emptyset$ならば、有向経路の途中に$V_{\mathrm{ax}}$の元は現れず、公理は必ず出辺のない葉になる。よって長さ$0$以上の有向経路で到達可能な公理の集合は、$v$から葉に至る経路の終点に現れる公理の集合に一致する。

**(2)** $V'$が$\operatorname{Dep}$について下に閉じているため、位相順序を$V'$へ制限したものも部分グラフ上の位相順序を与え、すべての$v \in V'$について部分グラフでの直接依存集合は元の$\operatorname{Dep}(v)$と等しい。したがって$v \in V'$から$(V', E \cap (V' \times V'))$内で到達可能な公理の集合は、全体グラフ$(V, E)$での$\operatorname{Reach}_{\mathrm{ax}}(v)$と完全に一致し、(1)より$\operatorname{Ax}_{V'}(v) = \operatorname{Ax}(v)$である。$\blacksquare$

定理 60.1 は`#print axioms`コマンドが何を計算し、**何を決して計算していないか**をくっきりと映し出す。まず第$1$に、ある公理$a$が$\operatorname{Ax}(v)$に現れたとしても、それは「提出された証明項$T$の内部で$a$が実際に参照された」という構文的事実にすぎず、**「$a$がその定理の証明に論理的に不可欠である」ことまでは意味しない**。たとえば単純な等式$0 = 0$の証明項をあえて遠回りして、不必要な古典論理の分岐（`Classical.choice`）を噛ませてから同じ$0 = 0$を返せば、定理$0 = 0$の`#print axioms`にも`Classical.choice`が出力される。

第$2$に、`#print axioms`が`propext`・`Classical.choice`・`Quot.sound`だけを返したとしても、それは「$v$から到達可能な公理がこの$3$つに収まる」ことを報告するだけであり、選んだ公理系自体の無矛盾性を保証するものではない<!--mn:mn-60-2-->。標準$3$公理が無矛盾であるという信頼は、集合論や型理論のメタ数学的基盤に置かれている。

::: margin mn-60-2 | 依存公理集合と無矛盾性 | 選んだ公理系自体の無矛盾性を保証するものではない
公理検査は「隠れた第4の公理（たとえば`sorryAx`や未証明の予想）を使っていないか」を検出する手続きです。許可した公理そのものが互いに矛盾しないかどうかを証明する機構ではないため、許可公理リスト$A_{\mathrm{perm}}$を標準の3公理に絞ることが不可欠になります。
:::

### 標準三公理の小例と商関係の非可逆性

ここで[`[Ser26]`](../references/bibliography.md#bib-ser26)の`comparator.json`や[`[Sut26]`](../references/bibliography.md#bib-sut26)の公理監査で許可される標準$3$公理の意味を、Lean公式リファレンスマニュアル[`[LeanRef]`](../references/bibliography.md#bib-leanref)に従って最小の例で確認しておこう。

1. **`propext`（命題の外延性）**：任意の命題$a, b : \mathrm{Prop}$に対して$(a \leftrightarrow b) \to a = b$を主張する。たとえば$a :\equiv (2 + 2 = 4)$と$b :\equiv (1 < 2)$は同値だが構文としては異なる式である。`propext`があれば両者を等号$a = b$で結べるため、文脈中で$a$を$b$にそのまま書き換えることができる。
2. **`Classical.choice`（選択原理）**：任意の型$\alpha$に対して$\mathrm{Nonempty}\ \alpha \to \alpha$を主張する。証明の中にしか存在しない「ある要素が存在する」という命題情報から実際の値（たとえば条件を満たす最小元や代表元、あるいは背理法や排中律を経由する実数の上限・存在証明）を取り出す際に使われ、実数解析やMathlibの`RiemannHypothesis`を扱う際にはほぼ必ず登場する。
3. **`Quot.sound`（商の健全性）**：任意の型$\alpha$と任意の二項関係$r : \alpha \to \alpha \to \mathrm{Prop}$に対して、$r\ a\ b \to \mathrm{Quot.mk}\ r\ a = \mathrm{Quot.mk}\ r\ b$を主張する。

この$3$番目の`Quot.sound`には見落としやすい大事な特徴がある。二項関係$r$には**同値関係であるという仮定が一切課されていない**のである。なぜ同値関係でない$r$に対しても$\mathrm{Quot.mk}\ r\ a = \mathrm{Quot.mk}\ r\ b$が成り立つように設計されているのか、そして逆向きの矢印がいつ崩れるのかを、有限集合の初等的計算で確かめよう。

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

たとえば<!--ref:polynomial-rings#def-26-2|第{n}章 §{n}.1 定義 {n}.2-->[第26章 §26.1 定義 26.2](./ch26-ideals-and-polynomial-rings.md#def-26-2)<!--/ref-->の整数の合同式$r(a, b) :\equiv (a \equiv b \pmod n)$は最初から同値関係であるから、$\mathrm{Quot.mk}\ r\ a = \mathrm{Quot.mk}\ r\ b$と$a \equiv b \pmod n$は同値になり、逆も成り立つ。これに対して$3$元集合$X = \{0, 1, 2\}$の上で非同値関係$r := \{(0, 1), (1, 2)\}$をとると、$\pi_0(0) = \pi_0(1) = \pi_0(2)$となって$\pi_0(0) = \pi_0(2)$が成立するにもかかわらず$(0, 2) \notin r$であるため、逆向きの$\mathrm{Quot.mk}\ r\ a = \mathrm{Quot.mk}\ r\ b \implies r\ a\ b$は一般には成り立たない。

最後に、公理監査における用語の区別を明確にしておこう。`axiom`として宣言された命題は理由を示さずに環境へ追加された大域的前提であり、`#print axioms`の列挙対象に現れる。これに対して定理`theorem`の型に含まれる命題仮定や型クラス仮定（たとえば`[χ.IsPrimitive]`のように「$\chi$が原始指標ならば〜」という前提）は、推論規則における含意の前件にすぎず、公理ではない。一方`sorry`は展開されると`sorryAx`という公理を生成するため、本体の証明中に$1$か所でも残っていれば`#print axioms`によって直ちに検出される。

---

<a id="sec-60-3"></a>
## §60.3 独立検査器と二版の検算記録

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
> 検証対象の入力空間を$\mathcal{I}$、数学的・型理論的に真に妥当な入力の集合を$\mathcal{V} \subseteq \mathcal{I}$とする。各検査器$C_j$（$j = 1, \dots, m$）を出力集合$\{\mathsf{Accept}, \mathsf{Reject}, \mathsf{Inconclusive}\}$への写像とみなし、各$C_j$の誤受理（バグ）集合を$B_j := \{x \in \mathcal{I} \setminus \mathcal{V} : C_j(x) = \mathsf{Accept}\}$とおく（$B_j = \emptyset$のとき$C_j$は**健全**という）。
>
> 1. **連言検査器の誤受理領域**：すべての検査器が$\mathsf{Accept}$を返したときにのみ受理する結合検査器$C_{\mathrm{and}}$の誤受理集合は$\bigcap_{j=1}^m B_j$に等しい。とくに$m$個のうち少なくとも$1$つの検査器$C_{j_0}$が健全（$B_{j_0} = \emptyset$）であれば、$C_{\mathrm{and}}$は健全である。
> 2. **判定なし・拒否・命題の偽の非同値性**：健全な検査器$C$（$B = \emptyset$）であっても、妥当な入力$x \in \mathcal{V}$に対して$C(x) = \mathsf{Inconclusive}$を返すことがあり得る（未対応の帰納型やメモリ不足など）。また$C(x) = \mathsf{Reject}$であっても、それは「提出された導出データ$x$が当該型検査器の規則を通らなかった」という意味にとどまり、「目標命題$P_0$が数学的に偽である」ことと同値ではない。
> 3. **書出し再現性の位置づけ**：$2$台の独立な計算機が同一の入力ソース$s$からそれぞれ書出し$e_1(s), e_2(s)$を生成し$e_1(s) = e_2(s)$（バイト一致）となったとしても、それが保証するのは生成過程の決定性だけであり、それ単独では$e_1(s) \in \mathcal{V}$を意味しない。

**証明.** **(1)** 定義より、$x \in \mathcal{I} \setminus \mathcal{V}$に対して$C_{\mathrm{and}}(x) = \mathsf{Accept}$となることは、すべての$j \in \{1, \dots, m\}$で$C_j(x) = \mathsf{Accept}$となること、すなわちすべての$j$で$x \in B_j$となることと同値である。よって誤受理集合は$\bigcap_{j=1}^m B_j$であり、ある$j_0$で$B_{j_0} = \emptyset$なら交わりも空になる。

**(2)** 小さな反例を$\mathcal{I} = \{x_1, x_2\},\ \mathcal{V} = \{x_1\}$（ここで$x_1$は「命題$0 = 0$の正当な証明」、$x_2$は「同じ命題$0 = 0$を未証明のまま提出した壊れたデータ」）として構成する。記憶上限に達したため$x_1$に$\mathsf{Inconclusive}$を返し、$x_2$に$\mathsf{Reject}$を返す検査器$C$を考えると、$\mathcal{I} \setminus \mathcal{V} = \{x_2\}$上で$C(x_2) \ne \mathsf{Accept}$ゆえ$C$は健全である。それでも妥当な$x_1 \in \mathcal{V}$で$\mathsf{Inconclusive}$が起き（**判定なし $\ne$ 拒否**）、$x_2$で$\mathsf{Reject}$が起きても目標命題$0 = 0$自体は真である（**拒否 $\ne$ 偽**）。

**(3)** 同じ反例空間で、どちらの計算機も$s = x_2$に対して決定的に同じ不正な書出し$e_1(x_2) = e_2(x_2) = x_2$を出力する場合を考えると、バイト一致は成り立つが$x_2 \notin \mathcal{V}$である。$\blacksquare$

なお命題 60.3 (1) が示すのは、各検査器が**同一の目標仕様**を共有している場合に独立実装のバグが重なりにくいという事実であり、もし「共通仕様そのもの」に設計上の欠陥があれば全検査器が同時に影響を受ける点には注意が要る。

この違いを手計算で確認するため、$3$つの入力$\mathcal{I} = \{x_1, x_2, x_3\}$と真の妥当集合$\mathcal{V} = \{x_1\}$の上で$2$つの検査器$C_1, C_2$を動かしてみよう。ここで$x_1$は正当な証明データ、$x_2$は共通仕様の欠陥を突いた不当データ、$x_3$は仕様上も明確に誤ったデータとし、$C_1$が$x_1$に$\mathsf{Inconclusive}$（資源不足）、$x_2$に$\mathsf{Accept}$、$x_3$に$\mathsf{Reject}$を返し、$C_2$が$x_1$に$\mathsf{Accept}$、$x_2$に$\mathsf{Accept}$、$x_3$に$\mathsf{Accept}$（$x_3$を見逃す個別バグ）を返すとする。すると全員一致の結合検査器$C_{\mathrm{and}}$は$x_3$（$B_1 \cap B_2 = \emptyset$）を弾ける一方、仕様欠陥に由来する$x_2$は$C_1, C_2$の双方が受理するため通過してしまう。また正当な$x_1$に対しても$C_1$の資源不足により$C_{\mathrm{and}}(x_1) = \mathsf{Inconclusive}$となるが、これは$x_1$の誤りを意味しない。

### 2026年11月の公式声明と独立検算記録の精読

ここで、2026年11月に公開されたリーマン予想およびディリクレGRHの形式証明に対して報告されている外部の検証記録を、報告主体と確認範囲を厳密に区別しながら読み解こう（本書自身がLean一式を再コンパイルしたり独立に再検算したりしたわけではなく、読者にも実行は求めない）。

まず2026年11月21日、**Lean FRO and Mathlib Initiative**の共同声明[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)が公開された。同声明は、11月20日に公開された**レヴェント・アルポゲ**（Levent Alpöge）らの原版[`[Alp26]`](../references/bibliography.md#bib-alp26)について、ライブラリがエラーなくコンパイルされること、`Mathlib`に登録された`RiemannHypothesis`の主張（すなわちリーマン予想RH）と一致すること、および標準公理のみに基づく証明の妥当性を確認したと発表した。なおこの声明で確認対象として明示されたのは`RiemannHypothesis`の主張であり、同じ形でディリクレGRH全体に触れたとは言っていない。

続いて、$5$つの目標定理すべてを網羅した体系的な独立検算ログが、MITの**アンドリュー・サザーランド**（Andrew Sutherland）によってClaude Codeを用いて作成され、原版ページ`grh`と短縮版ページ`shortgrh`の$2$ページとして公開された（[`[Sut26]`](../references/bibliography.md#bib-sut26)、以下はいずれも2026年11月27日 17:27 UTC更新時点の報告に基づく）。

まず**11月20日公開の原版[`[Alp26]`](../references/bibliography.md#bib-alp26)**についての記録を確認しよう。

- **規模と環境**：使用版はLeanおよびMathlib `v4.33.1`であり、175,187ファイル・合計17,374,215行（コード本体15,531,759行）という大規模なソースツリーが報告されている。
- **公式カーネルと公理**：コンパイル通過に加え、対象$5$定理の依存公理が標準$3$公理のみであること、公式カーネルによる全モジュールの再検査、および独立環境での書出し再現が確認された。
- **独立検査器**：`nanoda`と`con-leche`が書出し全体を受理し、`lean4lean`がコンパイル済み全モジュールを受理した。さらに`con-ron`による証明検査および`con-leche`・`con-ron`両者の`--compare`による$5$定理の命題照合も実施された（同ログの原版`con-ron --compare` `3f22699b`では、解答側の1,468,418宣言と課題側の51,692宣言を受理している）。

ここで原版の`con-ron --compare`に現れる数字の大きさに注目しよう。解答側の1,468,418宣言に対して課題側は51,692宣言にとどまるが、両者の宣言数が一致しなくても命題照合が成り立つのは、課題側`Challenge`が`Mathlib`と`Statements`上の定義および目標$5$定理の型だけを持つのに対し、解答側が証明の内部で導入した膨大な補助定義や補題をすべて抱えているからである。`--compare`は「両側の全宣言数が同じか」を見るのではなく、定理 60.1 (2) の下閉部分グラフの考え方と同様に、`theorem_names`で指定された$5$つの定理の型表現とそれらが参照する共通定義が一致するかだけを監査する。

ここで命題 60.3 (2) の生きた実例として、原版に対する11月25日の`lake comparator`検査を掘り下げよう。この検査は、原版がビルドされた`v4.33.1`とは異なるLean `v4.36.0`環境で正規のchallengeとの比較として実行され、公理検査、`nanoda`、ならびにLeanの公式カーネルおよびparanoidカーネルを通過した。ところが`v4.36.0`側の環境に同梱されていた古い`con-leche`と`con-ron`は、一部の帰納型の扱いに未対応であったため終了コード`2`を返して判定を見送った（別の更新版チェッカーを用いた検査では成功している）。もし「終了コードが$0$でないから原版の証明は誤りだ」と短絡すれば、未対応構文による$\mathsf{Inconclusive}$を$\mathsf{Reject}$さらには「命題が偽」と取り違える誤りに陥る。

次に、**11月25日公開のサーナウ短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)**についての[`[Sut26]`](../references/bibliography.md#bib-sut26)の報告を確認しよう。

- **規模と環境**：使用版はLean `v4.35.0`、Mathlib `56a00585`である。`src`配下の`.lean`ファイルの規模は、読みやすい版`grh`が803ファイル・477,124行（空白・コメント除外299,902行）、圧縮版`grh-compact`が794ファイル・112,827行（空白・コメント除外76,149行）と報告されている。
- **二版の共通検査**：`grh`と`grh-compact`の両版とも同じ$5$定理を対象に確認され、ソースの文字検索、公式カーネルによる全モジュール再検査、標準$3$公理のみへの依存、さらに各版ごとに$2$台の独立な計算機で生成した書出しがバイト一致することが確認された。
- **独立検査器とメモリ境界**：`nanoda`、`con-leche`、`con-ron`、および後$2$者の`--compare`による命題照合を両版とも通過した。一方、隔離ビルド・命題照合・公理監査・`nanoda`・`lean4lean`・`con-leche`・`con-ron`・Lean既定およびparanoidカーネル等を一括実行する`lake comparator --paranoid`では、`grh-compact`は計算機A・Bの両機で成功したのに対し、読みやすい版`grh`は大きい方の計算機Bでは成功し（観測された必要メモリは332GB）、小さい計算機Aでは`lean4lean`のメモリ不足により判定なしとなった。

同じ短縮版でありながら、なぜ`grh-compact`は両機で通り、`grh`では`lean4lean`が332GBものメモリを要して小さい機械Aでは判定なしとなったのだろうか。`grh`は人間が読みやすいように補助定義や補題を明示的に展開した約30万行のコードを持つのに対し、`grh-compact`はそれを約7.6万行へ圧縮しているため、メモリ上に展開される宣言グラフと精緻化済み証明項の大きさが大きく異なる。この点もまた、証明の真偽ではなく検査器の計算資源上限によって$\mathsf{Inconclusive}$が生じるという命題 60.3 (2) の典型例である。

ここでバイト一致の意味を誤解してはならない。短縮版の各版で報告されたバイト一致とは、それぞれの版について二台の計算機で得た書出しが一致したにすぎない<!--mn:mn-60-3-->のであって、原版と短縮版の間、課題側と解答側の間、あるいは`grh`と`grh-compact`の間で書出しが相互に一致するわけではない。さらに重要なのは、これほど多数の独立チェッカーや再検査のログが並んでも、それらを「複数の独立した数学的証明が得られた」と数えてはならないという点である。すべての検査ログが確かめたのは、$1$つの形式証明体系の規則に沿って項の正当性と命題定義の一致が機械的に成り立つことまでであり、人間の数学者による理解や学術誌の査読を置き換えるものではない。

::: margin mn-60-3 | 異なる版の間での非一致 | 二台の計算機で得た書出しが一致したにすぎない
書出しのバイト一致は「同じソースコードを別の環境A・Bでビルド・書き出ししたとき、環境依存の乱れなくビット単位で同じ出力が再現された」という決定性の確認です。圧縮版と読みやすい版のようにソースの構造が異なれば、当然ながら書出しファイル自体も異なります。
:::

---

<a id="sec-60-4"></a>
## §60.4 公開検証の六段階と素数分布への橋渡し

::: prereq
### チェビシェフ関数$\psi(x)$と最小公倍数 | <!--ref:prime-map#def-2-1|第{n}章 §{n}.1 定義 {n}.1-->[第2章 §2.1 定義 2.1](./ch02-chebyshev-and-prime-error.md#def-2-1)<!--/ref-->・<!--ref:prime-map#lem-2-1|補題 {n}.1-->[補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref-->
第$2$チェビシェフ関数$\psi(x) = \sum_{n \le x}\Lambda(n)$の定義と、関係$e^{\psi(x)} = \operatorname{lcm}(1, 2, \dots, \lfloor x\rfloor)$。

### リーマン予想と素数誤差の漸近的同値性 | <!--ref:pnt#thm-25-3|第{n}章 §{n}.3 定理 {n}.3-->[第25章 §25.3 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->
フォン・コッホの定理の現代的定式化：$\psi(x) = x + O\bigl(\sqrt{x}(\log x)^2\bigr)$がリーマン予想と同値であること。

### 主要不等式からの帰着と両経路の比較 | <!--ch:main-inequality,long-window-comparison-->[第57章](./ch57-main-inequality-and-completion.md)・[第58章](./ch58-long-window-comparison.md)<!--/ch-->
ディリクレGRHとRHへの帰着構造、および原版と短縮版の違い。

### 命題照合と独立検査器の健全性 | <!--ref:verification-stages#prop-60-1|§{n}.1 命題 {n}.1-->[§60.1 命題 60.1](#prop-60-1)<!--/ref-->・<!--ref:verification-stages#prop-60-3|§{n}.3 命題 {n}.3-->[§60.3 命題 60.3](#prop-60-3)<!--/ref-->
証明検査・公理制限・命題照合の$3$条件と、三値検査器における健全性の意味。
:::

### 公開検証の六段階を峻別する

前節までに見た計算機検証はどれほど強力でも、それがそのまま数学界の合意や懸賞問題の解決認定に直結するわけではない。本書では、形式証明の公開から学術的な評価に至るまでの営みを次の**公開検証の6段階**として整理する。ただし、これは役割の違いを見分けるための本書の分類であり、これらが常に一本道に自動で進む単一の制度があるわけではない。

1. **第1段階：形式コードの公開**
   原版[`[Alp26]`](../references/bibliography.md#bib-alp26)（2026年11月20日）や短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（同11月25日）のように、証明コードとビルド手順が公開され、第三者が入力ソースを参照できる段階。
2. **第2段階：公式Leanカーネルでの検証**
   [`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)（2026年11月21日）や[`[Sut26]`](../references/bibliography.md#bib-sut26)が報告したように、公式カーネルによるビルドと型検査、および`#print axioms`による標準公理監査を通過する段階。
3. **第3段階：独立な検査器での検算と命題照合**
   [`[Sut26]`](../references/bibliography.md#bib-sut26)のように、`nanoda`、`con-leche`、`con-ron`、`lean4lean`などの独立チェッカーおよび`--compare`や`comparator`によって証明検査と命題照合の双方を再検算する段階。
4. **第4段階：人間の理解と数学的検証**
   機械が受理した証明の論理骨格を人間の数学者が読み解き、定義・補助補題・主定理のつながりを自然言語の論文・解説として再構成し検証する段階。2026年12月時点では、**マイケル・ルビンスタイン**（Michael Rubinstein）[`[Rub26]`](../references/bibliography.md#bib-rub26)が原版ゼータ専用解説v2（主要不等式$(M)$をH0〜H12へ帰着して整理）と短縮版解説v1.5.15（主要$3$定理の証明をLean側へ依拠して全体を解説）という異なる依存構造の解説稿を公開・更新している。また**レオニダス・アスキアナキス**（Leonidas Askianakis）[`[Ask26]`](../references/bibliography.md#bib-ask26)（2026年12月1日公開）は、結論から逆向きに選ばれた$58$個の操作を監査して既存数学の再結合構造を分析しつつ、人間による総合的な数学的理解と査読整理がなお継続課題であることを指摘している。
5. **第5段階：学術誌の査読**
   専門の査読付き数学誌へ論文として投稿され、独立した専門家による査読（ピアレビュー）を経て出版に至る段階。査読の進行状況や採否については、未確認のまま推測や断定をしないのが原則である。
6. **第6段階：ミレニアム懸賞問題の審査**
   **クレイ数学研究所**（Clay Mathematics Institute, CMI）の規定に基づく公式な審査段階。2026年12月4日に発表されたCMIの公式声明[`[CMI26]`](../references/bibliography.md#bib-cmi26)は、11月20日の発表を歴史的に重要な節目と受け止めつつ、計算機による形式検証と人間による厳密な数学的理解を明確に区別し、後者の進展を見守る立場を表明している。

とくに第6段階については、誤解を防ぐためCMIの公式規定（2018年9月26日改訂、[`[CMI26]`](../references/bibliography.md#bib-cmi26)）の§4および§6が定める要件を正確に確認しておきたい。同規定では、受賞審査に進むための必要条件として、まず**適格な出版媒体**（Qualifying Outlet）における発表（§6(a)の原則は世界的評価のある査読付き数学媒体と追加条件であるが、科学諮問委員会の勧告に基づく理事会承認による緩和規定も用意されている）、続いて**その出版から最低2年の経過**、そして**世界の数学界での広い受容**を挙げている。

したがって、2026年11月の形式コード公開日から自動的に2年経てば受賞が決まるわけではなく、公開日から二年の経過だけで審査に進むわけではない<!--mn:mn-60-4-->という規定の構造を正しく押さえる必要がある。また本書は、どのような公式声明や懸賞の認定も数学的証明の前提には決してしない。

::: margin mn-60-4 | 公開日と出版日の起算点 | 公開日から二年の経過だけで審査に進むわけではない
CMI公式規定§4・§6における2年の待機期間の起算点は、プレプリントやプログラムコードの公開日ではなく、所定の要件を満たす適格媒体（原則として世界的評価のある査読付き数学媒体）での**出版**です。さらに出版から2年後に審査の資格が生じたあとも、数学界での広範な受容を問う実質審査が行われます。
:::

では、なぜ第2・第3段階の機械検証をすべて通過しても、なお第4・第5段階の人間の検証が欠かせないのだろうか。両者の役割は対立するのではなく、次のように互いに補い合っている。

- **機械検証が防ぐもの**：数百万行に及ぶ計算や無数の場合分けの中での推論飛躍、見落とされた境界条件、暗黙のうちに追加された公理の混入。
- **人間の数学的理解が担うもの**：形式定義が本当に私たちの意図した数学的概念を捉えているかの確認、証明の中でどの不変量や構造が本質的に効いているかの把握、そして手法が一般の代数体や保型$L$関数へなぜそのまま伸びないのかを見抜く展望の獲得。

ここで章冒頭の「証明を機械で検査したのなら、どうして配布ファイルには`sorry`が五つもあるのか」という問いへ立ち返ろう。答えは完全に明快になった。`grh/Challenge.lean`に置かれた$5$つの`by sorry`は、解答本体が証明をサボっている印ではなく、外部の比較ツール（`comparator`や`con-ron --compare`）へ「この$5$つの型と定義上一致する定理を解答側が用意せよ」と伝えるための**比較用の問題枠**である。解答側の`grh/src/Main.lean`は`Challenge`を一切読み込まず、独立チェッカーの監査のもとで`sorryAx`をまったく含まない標準$3$公理のみを用いて、その同じ$5$つの型を証明しているのである。

同様に、公開検証の$6$段階を混同しないことで、外部資料の正確な読み分けも可能になる。第$1$に、第$2$・第$3$段階の独立チェッカー通過をそのまま第$5$段階の学術誌査読完了と同一視してはならない。第$2$に、第$4$段階の人間の解説でも、ルビンスタイン[`[Rub26]`](../references/bibliography.md#bib-rub26)の原版ゼータ専用解説v2が主要不等式$(M)$をH0〜H12へ帰着して記述する一方、短縮版解説v1.5.15が主要$3$定理の証明をLean側へ依拠して全体を解説しているように、どこまでを人間向けに書き下したかの範囲を文書ごとに見分ける必要がある。第$3$に、第$6$段階のCMI規定§4・§6における出版要件と2年の経過期間、ならびに科学諮問委員会の勧告に基づく理事会承認の緩和規定を混同せず、制度上の位置づけと数学的前提を厳密に切り分けることが求められる。

### シェーンフェルトの明示評価と次章への算術的橋渡し

最後に、証明された命題がMathlibの標準的な定義`RiemannHypothesis`と一致して定まることの数学的な威力を、$1$つの具体的な接続例で確かめておこう。

短縮版の独立検証記録[`[Sut26]`](../references/bibliography.md#bib-sut26)には、$5$定理の検算と並んで *An arithmetic consequence: Schoenfeld's bound* と題された報告が含まれている。これは**ローウェル・シェーンフェルト**（Lowell Schoenfeld）が1976年に証明したリーマン予想の明示的な同値評価を、`grh-compact`版の帰結として接続・検算した報告である。

その主張によれば、リーマン予想が成り立つことと、すべての実数$x \ge 73.2$に対して第$2$チェビシェフ関数$\psi(x)$が明示的な定数付きで

$$
\bigl\lvert \psi(x) - x \bigr\rvert < \frac{\sqrt{x}\,(\log x)^2}{8\pi} \tag{60.3}
$$

を満たすことは互いに同値である（ただし係数$\frac{1}{8\pi}$と閾値$73.2$そのものの導出には零点の具体的な数値計算と明示公式の精密評価を要するため、本書では導出に立ち入らず[`[Sut26]`](../references/bibliography.md#bib-sut26)が報告する接続例として概説にとどめる）。

なぜこの評価には$x \ge 73.2$という下限が付いているのか、小さな実数$x = 2$で手計算してみよう。$\psi(2) = \log 2$に対し、$2^4 = 16 < 19.683 = (2.7)^3 < e^3$から$\log 2 < \frac{3}{4}$が直ちに従うため、左辺は$\lvert\psi(2) - 2\rvert = 2 - \log 2 > 1.25$となる。一方、$\sqrt{2} < \frac{3}{2}$、$(\log 2)^2 < \frac{9}{16}$、および$\pi > 3$を用いると右辺は

$$
\frac{\sqrt{2}\,(\log 2)^2}{8\pi} < \frac{\frac{3}{2}\cdot\frac{9}{16}}{24} = \frac{9}{256} < 0.04 < 1.25 < \lvert\psi(2) - 2\rvert
$$

となり、$x = 2$では式(60.3)が成り立たない。小さい$x$で素数階段の跳びに対して$\sqrt{x}(\log x)^2/(8\pi)$が小さすぎるからこそ、十分大きな範囲$x \ge 73.2$でのみ成立する明示評価となるのである。

もっとも、私たちが<!--ref:pnt#thm-25-3|第{n}章 §{n}.3 定理 {n}.3-->[第25章 §25.3 定理 25.3](./ch25-pnt-and-classical-wall.md#thm-25-3)<!--/ref-->で既に証明したフォン・コッホの定理を思い出せば、式(60.3)とRHの繋がりの片側の論理は自分の手で直ちに確かめられる。すなわち、もし**すべての**$x \ge 73.2$で式(60.3)が成立すれば、有限区間$2 \le x < 73.2$上の誤差は定数倍に吸収されるため、すべての$x \ge 2$で$\psi(x) = x + O\bigl(\sqrt{x}\,(\log x)^2\bigr)$が従い、定理 25.3（$\Theta_0 = \frac{1}{2}$）よりリーマン予想$\Theta = \frac{1}{2}$が導かれる。

また<!--ref:prime-map#lem-2-1|第{n}章 §{n}.1 補題 {n}.1-->[第2章 §2.1 補題 2.1](./ch02-chebyshev-and-prime-error.md#lem-2-1)<!--/ref-->を用いれば$\psi(x) = \log\operatorname{lcm}(1, 2, \dots, \lfloor x\rfloor)$と書けるから、$x = 100$のような具体的な点では不等式(60.3)が成り立つことを、浮動小数点近似に頼らず初等的な素因数分解と対数評価だけで手計算検証できる（<!--ex:verification-stages#exr-60-4|問題 {n}.4-->[問題 60.4](../exercises/ex60.md#exr-60-4)<!--/ex-->）。もちろん有限個の点での数値確認がRHの証明にならないのは<!--ref:zeros#sec-16-4|第{n}章 §{n}.4-->[第16章 §16.4](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#sec-16-4)<!--/ref-->で見た通りであるが、形式証明で得られた`RiemannHypothesis`を既知の明示的評価へそのまま接続できる点に、ライブラリ共通定義で形式化する意義が表れている。

::: tip ここを覚えておこう（後の章への伏線）：標準のRHから具体的な素数分布へ
本章で形式検証の仕組みと$6$つの検証段階を見渡したことで、第IX部の後半へ進む準備が整いました。次章（<!--ch:unconditional-consequences-->[第61章](../outline.md#ch-unconditional-consequences)<!--/ch-->）では、ディリクレ$L$関数のGRHから直ちに引き出せる固定した法$q$の算術級数$\psi(x; q, a)$の平方根誤差や$2$次体のデデキントゼータ関数のRHを導出し、さらに短区間における素数存在の「$\log x$因子の壁」を見極めます。
:::

---

<a id="sec-60-5"></a>
## §60.5 演習問題

---

<a id="col-60-01"></a>
::: info 章末余白コラム：機械は何を信頼しようとしたか——Automathから四色定理・ケプラー予想へ
数学の証明を形式化して計算機で検査する試みは、2026年に突然始まったわけではない。その原点と歩みを振り返ると、時代ごとに「人間は何を機械に委ね、何を最後に信頼しようとしたのか」という問いの移り変わりが見えてくる。

最初期の証明チェッカーとして知られる**Automath**は、オランダの数学者**ニコラース・ホーヴァート・ド・ブラウン**（Nicolaas Govert de Bruijn）によって1960年代後半に開発が始まった（[`[Auto12]`](../references/bibliography.md#bib-auto12)）。ド・ブラウンが目指したのは、計算機に自動で難問を解かせることではなく、人間が書いた数学の証明から曖昧さや暗黙の仮定を取り除き、型理論に基づくごく少数の基本規則で機械的に検算できる言語を作ることであった。

それから約$40$年後、有限グラフの$4$彩色可能性を問う**四色定理**の形式化が、**ジョルジュ・ゴンティエ**（Georges Gonthier）らによって証明支援系**Coq**の上で達成された（2005年に形式化を達成し、2008年に論考[`[Gon08]`](../references/bibliography.md#bib-gon08)として報告）。1976年の最初の証明では、約$1500$通り前後の可約配置の検査を専用の計算機プログラムに依存したため、そのプログラム自体の正しさを人間が保証できるのかという議論が残った。ゴンティエらの形式化は、その専用プログラムの実行結果を外から信用する代わりに、グラフの表現とアルゴリズムの正当性証明そのものをCoqの単一カーネルの中で形式化し、信頼の根拠を汎用的な型検査器$1$つへ集約した画期的な仕事であった。

さらに3次元空間における球の最密充填を巡る**ケプラー予想**では、**トマス・ヘイルズ**（Thomas Hales）らの**Flyspeck**プロジェクトが、**HOL Light**と**Isabelle**という複数の証明支援系を用いて形式証明を完成させ、2017年に論文[`[Hal17]`](../references/bibliography.md#bib-hal17)として報告した。膨大な数の非線形不等式と線形計画法の計算を伴う元論文の査読が難航した末に、形式検証によって計算部分と組合せ論的場合分けの隙間を完全に検査し切った例である。

これら20世紀後半から2010年代までの代表的な形式証明は、いずれも「人間が先に作り上げた数学的証明を、計算ミスの余地をなくすために機械の言葉へ翻訳する」という流れで進められた。これに対し、2026年の[`[Alp26]`](../references/bibliography.md#bib-alp26)や[`[Ser26]`](../references/bibliography.md#bib-ser26)では、まず計算機上で独立チェッカーを通過する巨大な形式証明が現れ、そのあとで人間がその骨格を読み解き再構成して理解を追いかけるという、逆向きの協働が本格的に姿を現した。機械のカーネルが保証する形式的正当性と、人間が言葉と概念で掴み取る数学的理解——その両輪をどう噛み合わせるかが、これからの数学の新しい課題になっている。
:::
