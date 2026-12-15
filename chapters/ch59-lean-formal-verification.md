# 第<!--chnum:lean-verification-->59<!--/chnum-->章 証明支援系Lean 4と命題定義の監査——「何を証明したか」を自分の目で確かめる

もし形式化の途中で「絶対収束しない無限級数には値$0$を返す」という規約を置いたなら、級数の定義式に$s = \frac{3}{4}$を代入した瞬間にその値は$0$になる。実数$s = \frac{3}{4}$のときの$\sum_{n=1}^\infty n^{-3/4}$で、任意の自然数$M \in \mathbb{N}$に対して二進区間$M < n \le 2M$の部分和を下から評価しよう。

$$
\begin{aligned}
\sum_{n = M + 1}^{2M} \frac{1}{n^{3/4}}
&\ge M \cdot (2M)^{-3/4} \\
&= 2^{-3/4} M^{1/4} \xrightarrow{M \to \infty} +\infty.
\end{aligned}
$$

この和は正の無限大へ発散するから、発散級数に$0$を割り当てる関数では$s = \frac{3}{4}$が零点になってしまう。ところが<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)が示す通り、解析接続されたリーマンゼータ関数は区間$(0, 1)$上で負であり、$\zeta(\frac{3}{4}) < 0$であって零点ではない。

したがって、コンピュータ上で証明コードがエラーなく通ったとしても、**その最終定理が解析接続された$\zeta(s)$とディリクレ$L$関数についてのリーマン予想（RH）・一般化リーマン予想（GRH）を述べているか**を、定義まで遡って確かめる必要がある。

<!--ref:main-inequality#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-main-inequality-and-completion.md#thm-57-1)<!--/ref-->〜<!--ref:main-inequality#thm-57-4|定理 {n}.4-->[定理 57.4](./ch57-main-inequality-and-completion.md#thm-57-4)<!--/ref-->の短縮版経路では、<!--ref:main-inequality#lem-57-1|補題 {n}.1-->[補題 57.1](./ch57-main-inequality-and-completion.md#lem-57-1)<!--/ref-->とグラム行列式の比較から主要不等式$mR \le f\,a(\log b)^5$を導き、合計残差$R$の二尺度分解を経て、補助法$q_0 = 18480 q'$と$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$の各素数$d$に対する片側評価$R_{q_0}(u) \le u^{\beta - 1}$から、<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の帰着によってすべてのディリクレ指標のGRHとRHへ到達した。一方、<!--ref:long-window-comparison#thm-58-1|第{n}章 定理 {n}.1-->[第58章 定理 58.1](./ch58-long-window-comparison.md#thm-58-1)<!--/ref-->〜<!--ref:long-window-comparison#thm-58-2|定理 {n}.2-->[定理 58.2](./ch58-long-window-comparison.md#thm-58-2)<!--/ref-->では、<!--ref:long-window-comparison#def-58-1|定義 {n}.1-->[定義 58.1](./ch58-long-window-comparison.md#def-58-1)<!--/ref-->・<!--ref:long-window-comparison#def-58-2|定義 {n}.2-->[定義 58.2](./ch58-long-window-comparison.md#def-58-2)<!--/ref-->のセル重み付き和を介して原版の主要不等式$(M)$と窓データ仮定$(\mathrm{H12})$による長い窓経路を対比し、前章までで証明全体の数学的依存関係を総括した。

第IX部では、この数学的成果が証明支援系**Lean 4**の上でどのように記述され検証されているかを読み解く。本章で精査する対象は、**ルーク・サーナウ**（Luke Sernau）による短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)のうち、`grh/`ディレクトリに置かれた読みやすい版（readable edition）である。解説としては**マイケル・ルビンスタイン**（Michael Rubinstein）の短縮版解説v1.5.15[`[Rub26]`](../references/bibliography.md#bib-rub26)を参照し、**レヴェント・アルポゲ**（Levent Alpöge）らの原版[`[Alp26]`](../references/bibliography.md#bib-alp26)、ルビンスタインの原版ゼータ解説v2、および短縮版のcompact版とは区別して扱う。

精査に用いる[`[Ser26]`](../references/bibliography.md#bib-ser26)はコミット`72fead102f663d5c7a407964a13dc0cf9d977207`に固定されている。同版の`grh/lean-toolchain`は`leanprover/lean4:v4.35.0`を指定し、`grh/lake-manifest.json`が参照する数学ライブラリ[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)はコミット`56a005855ea17e0b0958f73ec801ae140b0a1679`に固定されている。本章で記すファイルパス・宣言名・行番号は、すべてこの固定版の`grh/`とMathlibに対応する。

なお本章で行うのは、①最小限の依存型理論の文法をもとに[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)および[`[Ser26]`](../references/bibliography.md#bib-ser26)のコード中の定義と定理の文面を照合する**定義監査**、②それらが本書の数学的命題と同値であることの**紙の上での証明**、および③公開されている検証記録の整理であり、著者らが公開した証明全体をローカル環境で再コンパイルして実行確認した報告ではない。コードの**宣言の抜粋**では前置きの変数宣言・周囲の名前空間・属性・証明本体などを省略しており、読解説明のために本書で自作した小例や数式とは明確に区別して扱う。

---

<a id="sec-59-1"></a>
## §59.1 依存型理論の最小読解と素数の無限性

::: prereq
### 素数の定義・素因数の存在とユークリッドの定理 | <!--ref:preface#def-0-1|{label} §{n}.1 定義 {n}.1-->[序文 §0.1 定義 0.1](./ch00-preface.md#def-0-1)<!--/ref-->・<!--ref:preface#lem-0-1|補題 {n}.1-->[補題 0.1](./ch00-preface.md#lem-0-1)<!--/ref-->・<!--ref:preface#thm-0-1|定理 {n}.1-->[定理 0.1](./ch00-preface.md#thm-0-1)<!--/ref-->
素数の定義（$1$を素数に含めないこと）、$2$以上の自然数が少なくとも$1$つの素因数をもつこと、および素数の無数性。

### 整除と最大公約数 | <!--ref:arithmetic-abel#def-1-1|第{n}章 §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-arithmetic-and-abel-summation.md#def-1-1)<!--/ref-->
整除関係$d \mid a$の定義と基本性質（$d \mid a$かつ$d \mid b$なら$d \mid (a - b)$）。
:::

### 命題を型、証明を項として読む

数学の命題をコンピュータで検証するとは、結局のところ何を検査することなのだろうか。Lean 4の土台である依存型理論（解説書 *Theorem Proving in Lean 4* [`[TPiL4]`](../references/bibliography.md#bib-tpil4) §§3–4）では、**命題と証明**を集合や関数と同じ統一的な「型と項」の枠組みで扱う。この対応は**カリー＝ハワード対応**（Curry–Howard correspondence）と呼ばれ、本書の主な論理表現をLeanでどう書くかを整理すると次の対応表になる。

| 数学の論理表現 | Leanの表記 | 型理論での役割 | 読解の要点 |
| :--- | :--- | :--- | :--- |
| 命題$P$ | `P : Prop` | 命題宇宙`Sort 0`の型 | 真偽の主張そのもの |
| $P$の証明 | `h : P` | 型`P`をもつ項（値） | `P`が証明された証拠 |
| ならば$P \implies Q$ | `P → Q` | 関数型（右結合） | `P`の証拠を`Q`の証拠へ写す |
| 任意の$x \in \alpha$で$P(x)$ | `∀ x : α, P x` | 依存関数型 | `x`の値により命題の型が変わる |
| かつ$P \land Q$ | `P ∧ Q` | 命題上の連言 | 組`⟨hP, hQ⟩`が証拠になる |
| または$P \lor Q$ | `P ∨ Q` | 命題上の選言 | 左`Or.inl`または右`Or.inr` |
| 否定$\neg P$ | `¬ P` | 関数型`P → False` | 矛盾`False`を導く写像 |
| 存在する$\exists x \in \alpha,\, P(x)$ | `∃ x : α, P x` | `Prop`上の存在命題 | 証拠`⟨a, ha⟩`で構成する |

ここで最初に押さえるべき点は、`P : Prop`（`Prop`は`Sort 0`と呼ばれる命題専用の宇宙）に対して、`h : P`と書いたときのコロン`:`の意味である。通常の集合論で$x \in A$が「$x$は集合$A$の要素である」と読まれるのと同じように、型理論で`h : P`とは「`h`は型`P`をもつ項である」、すなわち「`h`は命題`P`の**正当な証明**である」という意味になる。

矢印`P → Q`は型`P`から型`Q`への関数型であり、**右結合**（right-associative）の約束に従う。したがって`P → Q → R`は`(P → Q) → R`ではなく`P → (Q → R)`と解釈され、「$P$の証拠と$Q$の証拠を順に受け取って$R$の証拠を返す操作」すなわち$(P \land Q) \implies R$に対応する。

さらに、入力`x : α`の値に応じて返り値の型自体が変わる関数型が**依存関数型**（dependent function type）`∀ x : α, P x`（あるいは`(x : α) → P x`）である。自然数$n$に対して命題「$n$より大きい素数が存在する」を割り当てる述語そのものは通常の関数型`P : ℕ → Prop`で表せるが、すべての$n$に対して$P(n)$の証明を揃える全称命題は、各`n : ℕ`ごとに返り値の型`P n`が変わるため依存関数型`∀ (n : ℕ), P n`として表現される。

論理結合子のうち、`Prop`上の存在命題には証明とデータの区別に注意が要る。連言`P ∧ Q`や存在`∃ x : α, P x`、証拠付きデータの構成には無名コンストラクタ`⟨..., ...⟩`を用いるが、Leanでは存在命題とデータの型が厳格に区別されている<!--mn:mn-59-1-->。型`γ : Type`と型族`β : α → Type`に対して計算データとして中身を取り出せる直積型`α × γ`や依存対型（$\Sigma$型）`(x : α) × β x`、および述語`P : α → Prop`の証拠を添えたデータの部分型`{x : α // P x}`は計算データの型に属するのに対し、真理値のみを表す`∃ x : α, P x`は`Prop`上の存在命題である。

::: margin mn-59-1 | 存在命題とデータの分離 | 存在命題とデータの型が厳格に区別されている
直積型、依存対型`(x : α) × β x`、部分型`{x : α // P x}`からは第1成分を計算可能なデータとして直接取り出せます。一方`∃ x : α, P x`は`Prop`に属するため、別の`Prop`を証明する途中で中身を使うことはできても、数値計算を行う関数値そのものを`∃`の証明から直接取り出すことは型システム上できません（古典論理の選択原理で値を選ぶ操作は`noncomputable`な非計算的選択として区別されます）。
:::

### 読解用の小例とライブラリ記法

実際のライブラリコードを読む前に、読解練習のために自作した短い小例を見ておこう。次の2行は、命題`P → Q → P`の証明項を直接書き下した例である。

```lean
theorem example_const (P Q : Prop) : P → Q → P :=
  fun hP _hQ ↦ hP
```

1行目の`:=`の左側は「主張の型（命題の文面）」であり、`=`（等号の命題）とは異なり`:=`の右側に「その命題を満たす具体的な証明項（または構成手順）」を置く。ここでは`fun hP _hQ ↦ hP`（無名関数）が、`P`の証拠`hP`と`Q`の証拠`_hQ`を受け取ってそのまま`hP`を返すため、結果の型が`P → Q → P`に一致する。

実際のライブラリ（The Mathlib Communityの設計論文[`[Mathlib20]`](../references/bibliography.md#bib-mathlib20)で設計方針が述べられ、[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)へ引き継がれた体系）では、この基本構造に加えて次の4つの記法が頻出する。

- **暗黙引数`{...}`と項の並置適用**
  `{α : Type}`のように波括弧で囲まれた引数は、後続の引数の型から型推論器が自動で補う。関数の適用は空白区切りの並置`f x`で書き、`f x y`は`(f x) y`と左結合に解釈される。
- **型クラス引数`[...]`**
  角括弧で囲まれた引数は、型クラスの**インスタンス**を自動探索して補う仕掛けであり、`[Field K]`では型`K`そのものに演算や公理の証明を含む体構造、`[NeZero N]`では`N`が零でないことの証拠がそれぞれ探索される。このように型クラスは性質の証明だけでなく演算などのデータを含む構造も担い、Mathlib（[`[Mathlib20]`](../references/bibliography.md#bib-mathlib20)）ではこの階層を用いて群・環・体・位相空間などの抽象構造を編成し、抽象定理を同じ記法で共有できるようにしている。
- **名前空間（namespace）**
  `namespace Nat`の内部で定義された定理`exists_infinite_primes`は、外部からは`Nat.exists_infinite_primes`として参照される。
- **タクティク（`by ...`）とカーネル**
  証明項を`fun ...`で直接書く代わりに、`by`に続けて`intro`や`exact`や`linarith`などの命令列（タクティク）を書くこともできる。ただし最終的な検証を行う型検査**カーネル**（kernel）が受け取るのはタクティクの命令列ではなく、タクティクが生成し終えた純粋な証明項である。

### ユークリッドの素数無限性の最小読解

では、本書の最初の定理である<!--ref:preface#thm-0-1|{label} 定理 {n}.1-->[序文 定理 0.1](./ch00-preface.md#thm-0-1)<!--/ref-->が[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)の中でどのように証明されているかを自分の目で読もう。見るべきファイルは`Mathlib/Data/Nat/Prime/Infinite.lean`のL30–45（`namespace Nat`の内部）にある`Nat.exists_infinite_primes`である。

先頭の宣言行（周囲の`namespace Nat`と`:=`以降の証明本体を省いた原文の抜粋）は次のように書かれている。

```lean
theorem exists_infinite_primes (n : ℕ) : ∃ p, n ≤ p ∧ Prime p :=
```

まず記号の規約を本書と照合しよう。本書では自然数$\mathbb{N} = \{1, 2, 3, \dots\}$は$1$から始まり、$0$を含めるときは$\mathbb{Z}_{\ge 0}$と明記する規約であった。これに対してLeanおよびMathlibの`ℕ`は$0$から始まり、その集合は零を含む非負整数全体を表す<!--mn:mn-59-2-->。

::: margin mn-59-2 | 自然数の始点のズレ | 零を含む非負整数全体を表す
`ℕ`が$0$を含むかどうかは、後の負の偶数の記述`-2 * (n + 1)`にも直結します。`n : ℕ`が$0$から走るからこそ`n + 1`が$1, 2, 3, \dots$を動き、ちょうど$-2, -4, -6, \dots$だけを指定できます。
:::

次にL30–45の証明の中身を一歩ずつ手計算で追いかけよう。証明は次の段階で構成されている。

1. `let p := minFac (n ! + 1)`により、自然数$n! + 1$の最小の自明でない約数（最小素因数）を$p$とおく。
2. 任意の$n \in \mathbb{Z}_{\ge 0}$に対し$n! \ge 1$ゆえ$n! + 1 \ge 2$であり、`n ! + 1 ≠ 1`が成り立つ。そこで補題`minFac_prime`を適用すると、$p$が素数であることの証拠`pp : Prime p`が得られる（なお同じファイルで$p \mid (n! + 1)$も使われる）。
3. 次に`np : n ≤ p`を得るために、背理法（または否定からの導出）として`p ≤ n`を仮定する。もし$p \le n$ならば、$p \ge 1$より$p$は積$n! = 1 \cdot 2 \cdots n$の因子の$1$つとなるため$p \mid n!$（`dvd_factorial`）が成り立つ。
4. 一方、$p$は$n! + 1$の最小素因数ゆえ$p \mid (n! + 1)$も満たす。したがって<!--ref:arithmetic-abel#def-1-1|第{n}章 定義 {n}.1-->[第1章 定義 1.1](./ch01-arithmetic-and-abel-summation.md#def-1-1)<!--/ref-->で定めた整除の基本性質（L43では`Nat.dvd_add_iff_right`）により、差$(n! + 1) - n! = 1$も$p$で割り切れる（$p \mid 1$）。これは素数$p$（$p \ge 2$）の性質`Prime.not_dvd_one`と矛盾する。
5. よって`¬ (p ≤ n)`（Leanでは`n ≥ p`の否定）が得られ、自然数の全順序性にもとづく補題`le_of_not_ge`によって$n \le p$の証拠`np : n ≤ p`を取り出す。最後に組`⟨p, np, pp⟩`を返して存在命題を証明し終える。

ここで具体的な整数$n \in \mathbb{Z}_{\ge 0}$を代入して、この証明が何を選んでいるかを手で計算してみよう。

- **$n = 0$のとき**：$0! = 1$（空積）ゆえ$0! + 1 = 2$となり、最小素因数は$p = 2$である。実際$0 \le 2$かつ$2 \in \mathcal{P}$を満たす。
- **$n = 1$のとき**：$1! + 1 = 2$ゆえ同じく$p = 2$であり、$1 \le 2$を満たす。
- **$n = 5$のとき**：$5! + 1 = 120 + 1 = 121 = 11^2$となる。$n! + 1$そのものは合成数だが、その最小素因数$p = \operatorname{minFac}(121) = 11$をとれば素数であり、かつ$5 \le 11$を満たす。

ここで見落としやすい微妙な点がある。上の段階3〜4の証明の実質は「$p \le n$と仮定すると矛盾する」すなわち**狭義不等式$p > n$**を導いているにもかかわらず、定理の結論は弱めた不等式**$n \le p$**（`n ≤ p`）で書かれている点である。それなのに、この弱い結論$n \le p$から本当に「素数は無数に存在する」ことが従うのだろうか。実際に$n$の代わりに$n + 1$を代入すれば$n + 1 \le p$すなわち$n < p$が得られ、有限集合の最大元より大きい素数が必ず見つかるため問題はない。紙の上で両者の同値性を厳密に証明しておこう。

<a id="prop-59-1"></a>
> **命題 59.1（素数無限性の二つの定式化の同値性）**
> 素数集合$\mathcal{P} \subset \mathbb{N}$に対して、次の$2$つの命題は同値である。
>
> 1. 任意の有限部分集合$S \subset \mathcal{P}$に対して、$p \notin S$を満たす素数$p \in \mathcal{P}$が存在する（<!--ref:preface#thm-0-1|{label} 定理 {n}.1-->[序文 定理 0.1](./ch00-preface.md#thm-0-1)<!--/ref-->）。
> 2. 任意の非負整数$n \in \mathbb{Z}_{\ge 0}$に対して、$n \le p$を満たす素数$p \in \mathcal{P}$が存在する（`Nat.exists_infinite_primes`の型）。

**証明.** **(1) $\implies$ (2)**：任意の$n \in \mathbb{Z}_{\ge 0}$を与える。有限集合$S := \{q \in \mathcal{P} : q \le n\}$（$n \in \{0, 1\}$のときは$S = \emptyset$）は$\mathcal{P}$の有限部分集合であるから、(1)により$p \notin S$なる素数$p \in \mathcal{P}$が存在する。$p \in \mathcal{P}$かつ$p \notin S$より$p \le n$は偽であるから、$p > n$、とくに$n \le p$が成り立つ。

**(2) $\implies$ (1)**：任意の有限部分集合$S \subset \mathcal{P}$をとる。$S = \emptyset$のときは$n := 0$に対して(2)を適用すれば素数$p \in \mathcal{P}$が存在し、$p \notin \emptyset$を満たす。$S \ne \emptyset$のときは有限集合の最大元$M := \max S \in \mathbb{N}$が存在するから、非負整数$n := M + 1 \in \mathbb{Z}_{\ge 0}$に対して(2)を適用する。すると$M + 1 \le p$なる素数$p \in \mathcal{P}$が得られる。任意の$q \in S$に対して$q \le M < M + 1 \le p$ゆえ$p \ne q$であり、したがって$p \notin S$が成り立つ。$\blacksquare$

逆に、以下は定義監査の練習として考えた自作の誤記例であるが、量化子の順序を取り違えて`∃ p, ∀ n, n ≤ p ∧ Prime p`と書いてしまえば、どんな$p$に対しても$n = p + 1$で$p + 1 \le p$となり偽の命題へ化ける。また`n ≤ p ∧ Prime p`の連言を含意に替えたうえ不等号の向きも逆にして`p ≤ n → Prime p`と誤記したなら、$p = n + 1$をとるだけで仮定$n + 1 \le n$が偽になって常に真となる空虚な命題にすり替わり、連言だけを含意に替えた`n ≤ p → Prime p`でも素数の無限性は失われる（<!--ex:lean-verification#exr-59-1|問題 {n}.1-->[問題 59.1](../exercises/ex59.md#exr-59-1)<!--/ex-->）。このように、型が正しく通った後でも量化と結合子の意味を1つずつ点検する姿勢が定義監査の基本になる。

---

<a id="sec-59-2"></a>
## §59.2 全関数化の規約とリーマンゼータ関数の定義監査

::: prereq
### ゼータ級数の収束と発散 | <!--ref:zeta-euler#lem-3-1|第{n}章 §{n}.1 補題 {n}.1-->[第3章 §3.1 補題 3.1](./ch03-zeta-and-euler-product.md#lem-3-1)<!--/ref-->
$s > 1$における$\sum_{n=1}^\infty n^{-s}$の収束と、$s \le 1$における発散。

### 正則関数の一致の定理 | <!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->
領域上で一致点の集積点をもつ$2$つの正則関数が領域全体で一致すること。

### 全平面有理型接続と自明な零点 | <!--ref:continuation#thm-12-1|第{n}章 §{n}.2 定理 {n}.1-->[第12章 §12.2 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->・<!--ref:continuation#thm-12-2|§{n}.3 定理 {n}.2-->[§12.3 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref-->
$\zeta(s)$の$\mathbb{C} \setminus \{1\}$上の正則性と単純極$s = 1$の留数$1$、$\zeta(0) = -\frac{1}{2}$、および負の偶数での自明な零点。

### ガンマ関数の極と無零点性 | <!--ref:gamma-function#thm-11-1|第{n}章 §{n}.1 定理 {n}.1-->[第11章 §11.1 定理 11.1](./ch11-gamma-function-and-reflection.md#thm-11-1)<!--/ref-->・<!--ref:gamma-function#thm-11-2|§{n}.2 定理 {n}.2-->[§11.2 定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref-->
$\Gamma(s)$が$\mathbb{C} \setminus \mathbb{Z}_{\le 0}$上で正則かつ非零であり、各非正整数に単純極をもつこと。

### 非自明零点とリーマン予想の定式化 | <!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:zeros#def-16-3|§{n}.4 定義 {n}.3-->[§16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->
$\zeta(s)$の非自明零点の閉じ込め（$x \in (0, 1)$で$\zeta(x) < 0$）と、リーマン予想の定義。
:::

### ゼロ除算「$a / 0 = 0$」と発散級数「$\sum' = 0$」の全関数規約

通常の数学では、実数や複素数の除算$a / b$は$b \ne 0$のときに限り定義され、無限級数$\sum_{n=1}^\infty a_n$は収束するときに限り値をもつ。しかし依存型理論で数式を書くたびに「分母が$0$でない証拠」「級数が収束する証拠」を関数の引数として引き回すと、$1$行の等式が巨大な証明引数の塊になって読めなくなる。そこでMathlib（[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)）では、**すべての入力に対して常に何らかの値を割り当てておく「全関数化」（totalization）**の規約を採用している。

まず除算について確認しよう。`Mathlib/Algebra/GroupWithZero/Defs.lean` L218–225では$0$つき群`GroupWithZero`の公理として`0⁻¹ = 0`が課され、`Mathlib/Algebra/GroupWithZero/Basic.lean` L401には次の定理が置かれている（前後の変数宣言や名前空間等を省いた抜粋、以下同様）。

```lean
theorem div_zero (a : G₀) : a / 0 = 0 := by rw [div_eq_mul_inv, inv_zero, mul_zero]
```

ここで注意すべきなのは、**「`0⁻¹ = 0`という規約を置いたからといって、$0$に乗法逆元が存在するわけではない」**という点である。たとえば複素数体$\mathbb{C}$上で`a = 5`とすると$(5 / 0) \cdot 0 = 0 \cdot 0 = 0 \ne 5$であるから、通常の消去則`(a / b) * b = a`や`a / b = c ↔ a = c * b`を適用する際には必ず`b ≠ 0`という仮定が必要になる。全関数化はあくまで「定義域外の値も型の都合で埋めておく便宜」にすぎず、定義域外の点で通常の代数的性質が保たれるわけではない<!--mn:mn-59-3-->。

::: margin mn-59-3 | 全関数化の設計思想 | 通常の代数的性質が保たれるわけではない
Leanの型検査器にとって`a / b`が常に`G₀`の元を返すため、証明の途中で一時的に`b = 0`かどうかの証明を後回しにして式を書き進められます。しかし`(a / b) * b = a`のような消去則の定理は仮定`b ≠ 0`を要求するため、`0⁻¹ = 0`から矛盾が生じることはありません。
:::

同じ全関数化は、ディリクレ級数（`LSeries`）の定義にも現れる。`Mathlib/NumberTheory/LSeries/Basic.lean` L74–75およびL162–165を見ると、数論的関数`f : ℕ → ℂ`と複素数`s : ℂ`に対する`LSeries f s`は、

- $n = 0$の項を$0$とし（`term f s 0 = 0`）、
- 正整数$n \ge 1$の項を`f n / n ^ s`とおいたうえで、
- それらを無条件総和記号`∑'`（`tsum`）で足し合わせたもの

として定義されている。`Mathlib/Topology/Algebra/InfiniteSum/Defs.lean` L133–146, L201–203（`to_additive`によって生成される補題`tsum_eq_zero_of_not_summable`）が定める通り、無条件総和`tsum`は総和可能でない（`¬ Summable f`）族に対して**既定値$0$を返す**規約に従う。さらに`Mathlib/Analysis/Normed/Module/FiniteDimension.lean` L605–606の`summable_norm_iff`により、$\mathbb{R}$上有限次元のノルム空間である複素数体$\mathbb{C}$では、`Summable f`はノルムの総和可能性`Summable (fun n ↦ ‖f n‖)`（絶対収束）と同値である。

冒頭の疑問に戻ろう。法$1$の自明な指標、すなわちすべての正整数$n \ge 1$で$f(n) = 1$となる列に$s = \frac{3}{4}$を代入すると何が起きるか。章冒頭で確かめた通りこの級数は発散する（絶対収束しない）から、`LSeries (fun _ ↦ 1) (3 / 4)`の値は規約により**$0$**になり、真の値$\zeta(\frac{3}{4}) < 0$とは一致しない反例を与える。一方、たとえば$s = -2$のように発散級数へ規約値$0$を返した結果が自明な零点$\zeta(-2) = 0$と偶然一致する点もあるため、要点は「`LSeries`は$\operatorname{Re}(s) > 1$では本物の$\zeta(s)$との一致が保証され、その外では一般に解析接続を表せない」ということにある。

### 解析接続されたゼータ関数とリーマン予想の定義監査

では、Mathlibの`riemannZeta`と`RiemannHypothesis`はその落とし穴をどうやって回避しているのか。`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`の記述を、対応する行番号に沿って順に確認しよう。

まずL121において、`riemannZeta`は次のように定義されている。

```lean
def riemannZeta := hurwitzZetaEven 0
```

ここで`hurwitzZetaEven`の定義を追うと、`Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean` L585–587に`Function.update`を用いた定義があり、パラメータ$a = 0$に対して

- **$s = 0$のとき**：値を$-\frac{1}{2}$に指定し、
- **$s \ne 0$のとき**：`completedRiemannZeta s / Gammaℝ s`

と定めている。ここで`Gammaℝ s`は`Mathlib/Analysis/SpecialFunctions/Gamma/Deligne.lean` L46で

$$
\Gamma_{\mathbb{R}}(s) := \pi^{-s/2}\Gamma\!\left(\frac{s}{2}\right)
$$

と定義されており、同ファイルL76の`Gammaℝ_eq_zero_iff`が示す通り、全関数化のもとでは`Gammaℝ s = 0 ↔ ∃ n : ℕ, s = -(2 * n)`が成り立つ（<!--ref:gamma-function#thm-11-1|第{n}章 定理 {n}.1-->[第11章 定理 11.1](./ch11-gamma-function-and-reflection.md#thm-11-1)<!--/ref-->・<!--ref:gamma-function#thm-11-2|定理 {n}.2-->[定理 11.2](./ch11-gamma-function-and-reflection.md#thm-11-2)<!--/ref-->の有理型関数$\Gamma(s/2)$は単純極$s = -2n$で値をとらないが、全関数化で極の値が$0$になるためちょうど$s = -2n$が`Gammaℝ`の零点になる）。また`completedRiemannZeta`は極因子$\frac{1}{2}s(s - 1)$を掛ける前の完備化関数であり、$s = 0, 1$に極をもつため、<!--ch:functional-equation-->[第13章](./ch13-functional-equation-and-xi.md)<!--/ch-->で導入した整関数$\xi(s) = \frac{1}{2}s(s - 1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$とは異なる点に注意しよう。

なぜ$s = 0$だけを`Function.update`で$-\frac{1}{2}$に指定し直しているのだろうか。もし$s = 0$でもそのまま`completedRiemannZeta 0 / Gammaℝ 0`を計算したとする。

`Gammaℝ_eq_zero_iff`（$n = 0$）より`Gammaℝ 0 = 0`となるため、`a / 0 = 0`の規約によって$\zeta(0)$の値が$0$に潰れてしまう。すると$s = 0$が偽の零点に見えてしまい、<!--ref:continuation#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref--> (1)の$\zeta(0) = -\frac{1}{2}$と矛盾する。この危険を`Function.update`が防いでいるのである。

この`riemannZeta`が本書の$\zeta(s)$と同じ解析的性質を備えていることは、`RiemannZeta.lean`の周囲に並ぶ一連の定理から監査できる。

- **L139 `differentiableAt_riemannZeta`**：$s \ne 1$なるすべての複素数$s \in \mathbb{C}$で、`riemannZeta`は点$s$において複素微分可能（正則）である。
- **L151 `riemannZeta_zero`**：`riemannZeta 0 = -1 / 2`。
- **L154 `riemannZeta_def_of_ne_zero`**：$s \ne 0$のとき`riemannZeta s = completedRiemannZeta s / Gammaℝ s`。
- **L173 `riemannZeta_neg_two_mul_nat_add_one`**：任意の`n : ℕ`に対し`riemannZeta (-2 * (n + 1)) = 0`（自明な零点）。
- **L207 `zeta_eq_tsum_one_div_nat_cpow`**：`1 < s.re`のとき`riemannZeta s = ∑' n : ℕ, 1 / (n : ℂ) ^ s`（ここで`n = 0`の項は$0^s = 0$と`1 / 0 = 0`により自動的に$0$になり、$n \ge 1$の和$\sum_{n=1}^\infty n^{-s}$と一致する）。
- **L242 `riemannZeta_residue_one`**：$s \to 1$（ただし穿孔近傍$s \ne 1$での極限）のとき、`(s - 1) * riemannZeta s → 1`。

ここで一点だけ重要な区別がある。全関数としての`riemannZeta`には$s = 1$においても何らかの複素数値が割り当てられているが、`riemannZeta_residue_one`が語るのは**$s \ne 1$を保つ穿孔近傍での極限**$\lim_{s \to 1,\, s \ne 1}(s - 1)\zeta(s) = 1$であり、$s = 1$そのものにおける関数値ではない。定義の細部を追わずに$s = 1$での値が$0$であるなどと推測してはならず、逆にどのような値が割り当てられていようと、`RiemannZeta.lean` L185–186の`RiemannHypothesis`の定義（以下は属性等を省いた宣言の抜粋）では`s ≠ 1`の条件によって極の位置を明示的に除外している<!--mn:mn-59-4-->。

::: margin mn-59-4 | 極の点$s = 1$の除外 | 極の位置を明示的に除外している
もし全関数化された`riemannZeta 1`に値$0$が入っていた場合、`s ≠ 1`の仮定を書き忘れると$s = 1$に対して`1 = 1 / 2`を主張する偽の命題になってしまいます。`s ≠ 1`を明記することで、$s = 1$の点値の規約に左右されない仕様になっています。
:::

```lean
def RiemannHypothesis : Prop :=
  ∀ (s : ℂ) (_ : riemannZeta s = 0) (_ : ¬∃ n : ℕ, s = -2 * (n + 1)) (_ : s ≠ 1), s.re = 1 / 2
```

この1行半の定義を、細部まで3つの観点で検算しよう。

1. **自明な零点の除外`¬∃ n : ℕ, s = -2 * (n + 1)`**
   `n : ℕ`は$0, 1, 2, \dots$を動くため、`n + 1`は正の整数$1, 2, 3, \dots$を走り、`-2 * (n + 1)`は$-2, -4, -6, \dots$ちょうどを除外する。$s = 0$は除外されないが、$\zeta(0) = -\frac{1}{2} \ne 0$ゆえ零点条件`riemannZeta s = 0`で弾かれる。
2. **否定と存在の順序`¬∃`と`∃¬`の違い**
   もし読解上の誤記例としてこれを`∃ n : ℕ, s ≠ -2 * (n + 1)`と書いたなら、$s = -2$に対しては$n = 1$（$-2 \ne -4$）を、$s \ne -2$に対しては$n = 0$（$s \ne -2$）をとるだけですべての複素数$s \in \mathbb{C}$で条件が成り立ってしまう。すると自明な零点$s = -2$も除外されず、`(-2 : ℝ) = 1 / 2`という偽の命題に化けてしまう。
3. **数値の型強制と`1 / 2`**
   `-2 * (n + 1)`において`n : ℕ`は左辺`s : ℂ`との比較のために自動的に複素数`ℂ`へ型強制（coercion）される。また右辺の`1 / 2`は、左辺`s.re`の型が実数`ℝ`であるため実数の$\frac{1}{2}$として解釈される（もし自然数`ℕ`どうしの除算`1 / 2`であれば切り捨てで$0$になってしまう点に注意する）。

では、`[Mathlib435]`の`riemannZeta`が本書の<!--ref:continuation#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->で得た関数$\zeta(s)$と$s \ne 1$で一致し、命題`RiemannHypothesis`が<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->のリーマン予想と同値であることを、紙の上で証明しよう。

<a id="thm-59-1"></a>
> **定理 59.1（Mathlibのゼータ定義と本書のリーマン予想との同値性）**
> 関数$Z\colon \mathbb{C} \to \mathbb{C}$が次の$2$条件を満たすとする：
> (i) $Z$は$\mathbb{C} \setminus \{1\}$上の各点で複素微分可能（正則）である（`differentiableAt_riemannZeta`）、
> (ii) $\operatorname{Re}(s) > 1$なるすべての$s \in \mathbb{C}$で$Z(s) = \sum_{n=1}^\infty n^{-s}$が成り立つ（`zeta_eq_tsum_one_div_nat_cpow`）。
>
> このとき次が成り立つ。
>
> 1. **解析接続の一意一致**
>    すべての$s \in \mathbb{C} \setminus \{1\}$に対して$Z(s) = \zeta(s)$が成り立つ（ただし$\zeta(s)$は<!--ref:continuation#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->の解析接続）。
> 2. **リーマン予想の同値性**
>    命題「すべての$s \in \mathbb{C}$に対し、$Z(s) = 0$、$\neg(\exists n \in \mathbb{Z}_{\ge 0},\, s = -2(n + 1))$、かつ$s \ne 1$ならば$\operatorname{Re}(s) = \frac{1}{2}$である」（`RiemannHypothesis`）は、<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->のリーマン予想と同値である。

**証明.** **(1)** $\Omega := \mathbb{C} \setminus \{1\}$とおく。$\Omega$内の任意の$2$点$z_1, z_2$は、点$1$を通る直線上にないときは線分で結べ、直線上にあり線分が$1$を含むときも$1$を小円弧で迂回する折れ線と円弧の連結で結べるため、$\Omega$は弧状連結、したがって連結な開集合（領域）である。

<!--ref:continuation#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref--> (3)より$\zeta(s)$も$\Omega$上で正則であり、$\operatorname{Re}(s) > 1$では$\zeta(s) = \sum_{n=1}^\infty n^{-s}$を満たす。よって$Z$と$\zeta$は領域$\Omega$上で正則であり、$\Omega$に含まれる空でない開集合$\{\operatorname{Re}(s) > 1\}$（したがって内部の集積点、たとえば$s = 2$をもつ）上で一致する。<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->（一致の定理）により、すべての$s \in \mathbb{C} \setminus \{1\}$に対して$Z(s) = \zeta(s)$が成り立つ。

**(2)** (1)により$s \ne 1$のもとでは$Z(s) = 0 \iff \zeta(s) = 0$である。また$n \in \mathbb{Z}_{\ge 0}$が$0, 1, 2, \dots$を動くとき$k := n + 1$は$\mathbb{N} = \{1, 2, 3, \dots\}$を動くため、条件「$\neg(\exists n \in \mathbb{Z}_{\ge 0},\, s = -2(n + 1))$」は「$s \notin \{-2k : k \in \mathbb{N}\}$」と同値である。

したがって、`RiemannHypothesis`の仮定$Z(s) = 0$、$\neg(\exists n \in \mathbb{Z}_{\ge 0},\, s = -2(n + 1))$、$s \ne 1$の3条件は、$\zeta(s) = 0$かつ$s \notin \{-2k : k \in \mathbb{N}\}$、すなわち<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (1)の**$\zeta(s)$の非自明零点**（$\xi(s) = 0$）であることと同値である（$\zeta(s)$は$s = 1$を極とするので$s \ne 1$は自動的に保たれる）。ゆえにすべての非自明零点$\rho$に対して$\operatorname{Re}(\rho) = \frac{1}{2}$が成り立つという<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->の命題と同値である。$\blacksquare$

なお、この一致は$L$関数版での`DirichletCharacter.LFunction`が法$N = 1$で`riemannZeta`に一致する事実を経由して次の監査へそのまま接続する。

---

<a id="sec-59-3"></a>
## §59.3 ディリクレ指標と$L$関数の定義監査

::: prereq
### 正底の複素べきと一致の定理 | <!--ref:complex-powers#prop-5-3|第{n}章 §{n}.4 命題 {n}.3-->[第5章 §5.4 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref-->・<!--ref:identity-continuation#thm-7-1|第{n}章 §{n}.1 定理 {n}.1-->[第7章 §7.1 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->
正底の複素べきの指数法則、および領域上の正則関数の一致の定理。

### ディリクレ指標・導手と原始指標 | <!--ref:dirichlet-characters#def-37-2|第{n}章 §{n}.2 定義 {n}.2-->[第37章 §37.2 定義 37.2](./ch37-dirichlet-characters-and-l-functions.md#def-37-2)<!--/ref-->・<!--ref:dirichlet-characters#def-37-3|§{n}.3 定義 {n}.3-->[§37.3 定義 37.3](./ch37-dirichlet-characters-and-l-functions.md#def-37-3)<!--/ref-->・<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->
単元外で$0$とするディリクレ指標$\chi \bmod q$、主指標$\chi_0$、誘導指標、導手$f \mid q$の一意性、および原始指標。

### ディリクレ$L$関数の接続 | <!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 §{n}.2 定理 {n}.1-->[第38章 §38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->
$\operatorname{Re}(s) > 1$上の級数表示、非主指標の$\operatorname{Re}(s) > 0$正則接続、および主指標の$s = 1$単純極。

### 原始指標の全域接続 | <!--ref:gauss-sums-functional-eq#thm-40-3|第{n}章 §{n}.4 定理 {n}.3-->[第40章 §40.4 定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref-->
$q > 1$の原始指標の$L(s, \chi)$の$\mathbb{C}$全域への整関数接続と関数等式。

### 一般のディリクレ$L$関数の全域接続と零点配置 | <!--ref:dirichlet-grh#prop-41-1|第{n}章 §{n}.1 命題 {n}.1-->[第41章 §41.1 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref-->
非原始指標を含む一般の$L(s, \chi)$の全域接続・極・有限オイラー因子関係・共役対称性・零点配置。
:::

### 乗法的指標と導手の形式化

短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の主役は単独の$\zeta(s)$ではなく、すべての法$N$のディリクレ指標にわたる$L$関数の族である。まず[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)がディリクレ指標をどう定義しているかを、`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（L39, L103–105, L114–115, L233, L245, L291）と`Mathlib/NumberTheory/MulChar/Basic.lean`（L73–74, L259–262）で照合しよう。

`DirichletCharacter/Basic.lean` L39では、値域`R`・法`n`のディリクレ指標の型が次のように定義されている（以下では後述の`Statements.lean`に合わせて`R = ℂ`・法$N$として記す）。

```lean
abbrev DirichletCharacter (R : Type*) [CommMonoidWithZero R] (n : ℕ) := MulChar (ZMod n) R
```

ここで`MulChar A R`（`MulChar/Basic.lean` L73–74）は、`MonoidHom A R`（積を保つ準同型：$f(ab) = f(a)f(b),\ f(1) = 1$）に「**単元でない元の上では$0$をとる**」という条件`map_nonunit'`を付け加えた構造体である。さらに型`ZMod N`は整数を法$N$で割った剰余環$\mathbb{Z}/N\mathbb{Z}$であり、型クラス引数`[NeZero N]`を課すことで$N = 0$（`ZMod 0 = ℤ`となり単元が$\pm 1$のみになって別の対象を指してしまう）を除外し、本書の法$N \in \mathbb{N}$（$N \ge 1$）と一致させている。

`MulChar`において見落としやすいのが**乗法単位元`χ = 1`の意味**である（`MulChar/Basic.lean` L259–262）。`χ = 1`とは、すべての剰余類で値$1$をとる定数関数ではなく、

$$
\chi_{0, N}(x) =
\begin{cases}
1 & \bigl(x \in (\mathbb{Z}/N\mathbb{Z})^\times\bigr), \\
0 & \bigl(x \notin (\mathbb{Z}/N\mathbb{Z})^\times\bigr)
\end{cases}
$$

をとる**法$N$の主指標$\chi_{0, N}$**（<!--ref:dirichlet-characters#def-37-2|第{n}章 定義 {n}.2-->[第37章 定義 37.2](./ch37-dirichlet-characters-and-l-functions.md#def-37-2)<!--/ref-->）にほかならない。

ただし法$N = 1$だけは特別な振る舞いをする。剰余環`ZMod 1`は$1$点のみからなり$0 = 1$となるため、$0$が自分自身の逆元をもつ単元になり、非単元が$1$つも存在しない。したがって$N = 1$の主指標`1 : DirichletCharacter ℂ 1`に限っては、すべての整数$n$に対して常に値$1$をとる。

続いて、`DirichletCharacter/Basic.lean` L103–105, L114–115, L233, L245, L291における誘導・導手・原始指標の定義を、<!--ref:dirichlet-characters#def-37-3|第{n}章 定義 {n}.3-->[第37章 定義 37.3](./ch37-dirichlet-characters-and-l-functions.md#def-37-3)<!--/ref-->および<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->と突き合わせよう。

- **L103–105 `changeLevel_eq_cast_of_dvd`とL114–115 `FactorsThrough d`**：`d ∣ N`のとき、法変更写像`changeLevel`は`changeLevel_eq_cast_of_dvd`により単元群$(\mathbb{Z}/N\mathbb{Z})^\times$の上では元の法$d$の指標と一致し、単元外では`MulChar`の定義（`map_nonunit'`）により$0$をとる。`FactorsThrough d`は`d ∣ N`かつ`χ`が`changeLevel`の像に属することを表すため、<!--ch:dirichlet-characters-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)<!--/ch-->の誘導指標の定義$\chi(n) = \chi_{0, N}(n)\psi(n)$と一致する。
- **L233, L245 `conductor`**：`FactorsThrough d`を満たす正の約数$d$全体の集合の最小元（下限`sInf`）として`χ.conductor`を定める。`d = N`自身で`FactorsThrough N`が成り立つため集合は空でなく、整列性から最小元が存在する。しかも<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)で証明した通り本書の導手$f$はすべての候補$d$を割り切る（よって通常の数の大小でも最小になる）ため、`χ.conductor`は本書の導手$f$と一致する。
- **L291 `IsPrimitive`**：`χ.conductor = N`で定義される。

たとえば法$N = 4$では、主指標`1`（$\chi_{0, 4}$）は`FactorsThrough 1`（および$2, 4$）を満たすから導手は$1$で非原始、$\chi_4(1) = 1,\ \chi_4(3) = -1$（偶数で$0$）は導手$4$で`IsPrimitive`である。法$N = 6$では$(\mathbb{Z}/6\mathbb{Z})^\times = \{1, 5\}$ゆえ指標は$2$つしかなく、導手$1$の主指標$\chi_{0, 6}$（`FactorsThrough 1`等を満たす）と、法$3$の非主指標$\chi_3$から誘導された導手$3$の非主指標（`FactorsThrough 3`と`FactorsThrough 6`を満たす）の$2$つだけであるため、法$6$には`IsPrimitive`な指標が存在しない点も<!--ch:dirichlet-characters-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)<!--/ch-->と一致する。

### フルヴィッツゼータによる解析接続の検算

ディリクレ$L$関数の定義も、`LSeries`ではなく解析接続済みの関数として定義されている。`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` L60（`namespace DirichletCharacter`の内部にあり、外部からは`DirichletCharacter.LFunction`と参照される）と`Mathlib/NumberTheory/LSeries/ZMod.lean` L85–86を辿ると、任意の`χ : DirichletCharacter ℂ N`と`s : ℂ`に対して

```lean
noncomputable def LFunction (χ : DirichletCharacter ℂ N) (s : ℂ) : ℂ := ZMod.LFunction χ s
```

と定義され、`ZMod.LFunction`は各剰余類$j \in \mathbb{Z}/N\mathbb{Z}$に対するフルヴィッツゼータ関数`hurwitzZeta`の有限線形結合を数式で書き下した

$$
N^{-s} \sum_{j \in \mathbb{Z}/N\mathbb{Z}} \chi(j)\,\zeta_{\mathrm{H}}\!\bigl(\mathrm{toAddCircle}(j),\, s\bigr) \tag{59.1}
$$

で与えられる。ここで`Mathlib/NumberTheory/LSeries/HurwitzZeta.lean` L73–74の`hasSum_hurwitzZeta_of_one_lt_re`により、パラメータ$a \in [0, 1]$と$\operatorname{Re}(s) > 1$に対してフルヴィッツゼータ関数$\zeta_{\mathrm{H}}(a, s)$は級数$\sum_{n=0}^\infty \frac{1}{(n + a)^s}$の和に等しい。とくに$0$類（$j = 0$、`toAddCircle 0 = 0`すなわち$a = 0$）では、$\operatorname{Re}(s) > 1$（よって$s \ne 0$）のときライブラリの級数の$n = 0$の項が`1 / 0 ^ s = 1 / 0 = 0`となるため、級数は$\sum_{n=1}^\infty n^{-s} = \sum_{m=0}^\infty (m + 1)^{-s}$となり$a = 1$の級数と一致する。したがって手計算では$j = 0$に$a = 1$を代表として選び、$j \in \mathbb{Z}/N\mathbb{Z}$の代表元$r \in \{1, 2, \dots, N\}$（$0$類には$r = N$）に対して正の実数$\frac{r}{N} \in (0, 1]$の級数$\sum_{m=0}^\infty \bigl(m + \frac{r}{N}\bigr)^{-s}$を扱ってよい。

なぜ式(59.1)が$\operatorname{Re}(s) > 1$でディリクレ級数$\sum_{n=1}^\infty \chi(n)n^{-s}$に一致するのかを手計算で確かめよう。$\operatorname{Re}(s) > 1$のとき、$N \in \mathbb{N}$と$m + \frac{r}{N} > 0$はともに正の実数であるから、<!--ref:complex-powers#prop-5-3|第{n}章 命題 {n}.3-->[第5章 命題 5.3](./ch05-holomorphic-and-complex-powers.md#prop-5-3)<!--/ref--> (2)の正底の複素べきの指数法則により$N^{-s}\bigl(m + \frac{r}{N}\bigr)^{-s} = (mN + r)^{-s}$が成り立つ。しかも各$j$の級数が絶対収束し、和の項数が有限個（$N$個）であるため、有限和と無限和を交換できて

$$
\begin{aligned}
&N^{-s} \sum_{j \in \mathbb{Z}/N\mathbb{Z}} \chi(j)\,\zeta_{\mathrm{H}}\!\bigl(\mathrm{toAddCircle}(j),\, s\bigr) \\
&\quad = \sum_{r=1}^{N} \chi(r) \sum_{m=0}^\infty N^{-s}\left(m + \frac{r}{N}\right)^{-s} \\
&\quad = \sum_{r=1}^{N} \sum_{m=0}^\infty \frac{\chi(mN + r)}{(mN + r)^s} \\
&\quad = \sum_{n=1}^\infty \frac{\chi(n)}{n^s}
\end{aligned}
$$

を得る（任意の正整数$n \in \mathbb{N}$は$1 \le r \le N$と$m \in \mathbb{Z}_{\ge 0}$によって$n = mN + r$とただ$1$通りに表され、周期性より$\chi(mN + r) = \chi(r)$が成り立つ）。$N = 1$では$r = 1$のみが走り、$1^{-s} \cdot \sum_{m=0}^\infty (m + 1)^{-s} = \sum_{n=1}^\infty n^{-s} = \zeta(s)$となる仕組みである。

### 解析接続と微分可能性の周辺補題との照合

`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` L66–76およびL91–99には、この`DirichletCharacter.LFunction`に対する次の基本定理群が収められている。

- **L66–76 `LFunction_eq_LSeries`**：`1 < s.re`ならば`DirichletCharacter.LFunction χ s = LSeries χ s`（すなわち$\sum_{n=1}^\infty \chi(n)n^{-s}$）。
- **L91–92 `LFunction_modOne_eq`**：法$N = 1$の指標`χ : DirichletCharacter ℂ 1`に対して`χ.LFunction = riemannZeta`（点ごとの値だけでなく関数自体が等しい）。
- **L95–99 `differentiableAt_LFunction`**：`s ≠ 1 ∨ χ ≠ 1`という条件のもとで、`χ.LFunction`は点$s$において複素微分可能（正則）である。

ここで2つの点に注意しよう。第1に、`differentiableAt_LFunction`には`χ.IsPrimitive`の仮定がなく、非原始指標に対しても非主指標（`χ ≠ 1`）なら$\mathbb{C}$全域で、主指標（`χ = 1`）なら$\mathbb{C} \setminus \{1\}$全体で正則になる。第2に、条件`s ≠ 1 ∨ χ ≠ 1`では論理和と論理積を取り違えてはならない<!--mn:mn-59-5-->。もし論理積`s ≠ 1 ∧ χ ≠ 1`で読めば、主指標`χ = 1`（とくに法$N = 1$の$\zeta(s)$）について$\mathbb{C} \setminus \{1\}$上の正則性が一切語られなくなってしまう。

::: margin mn-59-5 | 論理和と論理積の取り違え | 論理和と論理積を取り違えてはならない
非主指標`χ ≠ 1`では$s = 1$も正則点なので除外する必要がなく、主指標`χ = 1`のときだけ$s = 1$が極になるため除外します。「`χ = 1`かつ`s = 1`の組だけを除外する」こと（$\neg(\chi = 1 \land s = 1)$）は、古典論理のド・モルガンの法則により論理和`χ ≠ 1 ∨ s ≠ 1`と同値になります。
:::

紙の上で、この定義と本書の<!--ch:dirichlet-l-continuation,gauss-sums-functional-eq,dirichlet-grh-->[第38章](./ch38-dirichlet-l-and-prime-sums.md)・[第40章](./ch40-gauss-sums-and-functional-equation.md)・[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の$L(s, \chi)$が一致することを証明しよう。

<a id="thm-59-2"></a>
> **定理 59.2（Mathlibのディリクレ$L$関数と本書の解析接続の一致）**
> 正整数$N \in \mathbb{N}$と法$N$のディリクレ指標$\chi \bmod N$（非原始指標を含む）に対し、関数$L_\chi\colon \mathbb{C} \to \mathbb{C}$が次の$2$条件を満たすとする：
> (i) $s \ne 1$または$\chi \ne \chi_{0, N}$を満たすすべての$s \in \mathbb{C}$で、$L_\chi$は点$s$において複素微分可能である（`differentiableAt_LFunction`）、
> (ii) $\operatorname{Re}(s) > 1$なるすべての$s \in \mathbb{C}$で$L_\chi(s) = \sum_{n=1}^\infty \chi(n)n^{-s}$が成り立つ（`LFunction_eq_LSeries`）。
>
> このとき、<!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref-->（<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->および<!--ref:gauss-sums-functional-eq#thm-40-3|第{n}章 定理 {n}.3-->[第40章 定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref-->）で定めた全域のディリクレ$L$関数$L(s, \chi)$に対して、
>
> 1. $\chi \ne \chi_{0, N}$ならばすべての$s \in \mathbb{C}$で$L_\chi(s) = L(s, \chi)$が成り立ち、
> 2. $\chi = \chi_{0, N}$ならばすべての$s \in \mathbb{C} \setminus \{1\}$で$L_\chi(s) = L(s, \chi_{0, N})$が成り立つ。

**証明.** $\chi \ne \chi_{0, N}$のときは領域$\Omega := \mathbb{C}$とおき、$\chi = \chi_{0, N}$のときは<!--ref:lean-verification#thm-59-1|定理 {n}.1-->[定理 59.1](#thm-59-1)<!--/ref-->の証明と同様に連結開集合$\Omega := \mathbb{C} \setminus \{1\}$とおく。いずれの場合も条件(i)より$L_\chi$は$\Omega$上で正則である。

一方、<!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (1)（根拠は$\chi = \chi_{0, N}$のとき<!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 定理 {n}.1-->[第38章 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref--> (2)および<!--ref:continuation#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->、$\chi \ne \chi_{0, N}$のとき<!--ref:gauss-sums-functional-eq#thm-40-3|第{n}章 定理 {n}.3-->[第40章 定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref--> (1)と有限オイラー因子の積）より、本書の$L(s, \chi)$も領域$\Omega$上で正則であり、$\{\operatorname{Re}(s) > 1\} \subset \Omega$上では$\sum_{n=1}^\infty \chi(n)n^{-s}$に一致する。

よって$L_\chi(s)$と$L(s, \chi)$は領域$\Omega$上の正則関数であり、$\Omega$の内部の開集合$\{\operatorname{Re}(s) > 1\}$上で一致するから、<!--ref:identity-continuation#thm-7-1|第{n}章 定理 {n}.1-->[第7章 定理 7.1](./ch07-identity-theorem-and-zeta-extension.md#thm-7-1)<!--/ref-->（一致の定理）により$\Omega$全域で$L_\chi(s) = L(s, \chi)$が成り立つ。$\blacksquare$

---

<a id="sec-59-4"></a>
## §59.4 短縮版の4命題と5つの最終定理の照合

::: prereq
### 完備化ゼータの対称性とリーマン予想 | <!--ref:functional-equation#thm-13-2|第{n}章 §{n}.2 定理 {n}.2-->[第13章 §13.2 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->・<!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:zeros#def-16-3|§{n}.4 定義 {n}.3-->[§16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->
$\xi(s) = \xi(1 - s)$、非自明零点の閉じ込めと対称性$\rho \leftrightarrow 1 - \rho$、およびリーマン予想の定式化。

### 非主指標の$s = 1$での非消滅 | <!--ref:primes-in-progressions#prop-39-1|第{n}章 §{n}.2 命題 {n}.1-->[第39章 §39.2 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->
すべての非主指標$\chi \ne \chi_{0, N}$に対する$L(1, \chi) \ne 0$。

### ディリクレ$L$関数の零点配置とGRHの同値条件 | <!--ref:dirichlet-grh#prop-41-1|第{n}章 §{n}.1 命題 {n}.1-->[第41章 §41.1 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref-->・<!--ref:dirichlet-grh#def-41-1|定義 {n}.1-->[定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-1|定理 {n}.1-->[定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->
一般の指標と原始指標の有限オイラー因子関係・零点配置・共役対称性、および半平面無零点性$\operatorname{Re}(s) > \frac{1}{2}$との同値性。

### 主要不等式からの半平面非消滅の帰結 | <!--ref:main-inequality#thm-57-4|第{n}章 §{n}.5 定理 {n}.4-->[第57章 §57.5 定理 57.4](./ch57-main-inequality-and-completion.md#thm-57-4)<!--/ref-->
補助組$P = (q_0, d)$における片側評価から全ディリクレ指標の右半平面非消滅を得る帰結。

### ゼータ・$L$関数と本書の定義の一致 | <!--ref:lean-verification#thm-59-1|§{n}.2 定理 {n}.1-->[§59.2 定理 59.1](#thm-59-1)<!--/ref-->・<!--ref:lean-verification#thm-59-2|§{n}.3 定理 {n}.2-->[§59.3 定理 59.2](#thm-59-2)<!--/ref-->
`riemannZeta`・`DirichletCharacter.LFunction`と本書の$\zeta(s)$・$L(s, \chi)$の解析接続の一致。
:::

### 命題定義と最終定理の原文照合

Mathlibの土台が確認できたところで、固定版[`[Ser26]`](../references/bibliography.md#bib-ser26)の頂点にあたる2つのファイル、`grh/src/Statements.lean`（比較・監査用の4つの命題定義）と`grh/src/Main.lean`（5つの最終定理）から、ドキュメンテーションコメント等を省いた宣言の抜粋を並べて照合しよう。

まず`grh/src/Statements.lean`は次の通り、`import Mathlib`のみに依存して書かれている。

```lean
import Mathlib

def RiemannZetaZerosOnLine : Prop :=
  ∀ s : ℂ, riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1 → s.re = 1 / 2

def DirichletLNonvanishingRightOfHalf : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1) → DirichletCharacter.LFunction χ s ≠ 0

def DirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ),
    0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2

def PrimitiveDirichletLZerosOnLine : Prop :=
  ∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N), χ.IsPrimitive →
    ∀ s : ℂ, 0 < s.re → s.re < 1 → DirichletCharacter.LFunction χ s = 0 → s.re = 1 / 2
```

そして`grh/src/Main.lean`では、本論モジュール`New.Main`を`import`して次の5つの定理が宣言されている。

```lean
import New.Main
theorem riemannHypothesis : RiemannHypothesis := New.zeta_zeros_on_line New.grh
theorem riemannZeta_eq_zero_re : RiemannZetaZerosOnLine := riemannHypothesis
theorem LFunction_ne_zero_of_half_lt_re : DirichletLNonvanishingRightOfHalf := New.grh
theorem LFunction_eq_zero_re : DirichletLZerosOnLine := New.zeros_on_line New.grh
theorem LFunction_eq_zero_re_of_isPrimitive : PrimitiveDirichletLZerosOnLine :=
  fun N _ χ _ ↦ LFunction_eq_zero_re N χ
```

まず`Main.lean`の5つの定理がどのように噛み合っているかを自分の目で検算しよう。

1. **第1定理と第2定理**：第1定理`riemannHypothesis`の右辺は変換補題を適用した`New.zeta_zeros_on_line New.grh`であり、第2定理`riemannZeta_eq_zero_re`の右辺だけが`riemannHypothesis`である。これは`RiemannHypothesis`（<!--ref:lean-verification#sec-59-2|§{n}.2-->[§59.2](#sec-59-2)<!--/ref-->）と`RiemannZetaZerosOnLine`が、定義を展開すると量化記号`∀`と暗黙・明示の仮定を含め型として一致する（定義的同値である）ため、第2定理では変換補題を挟まず`riemannHypothesis`をそのまま証明項として渡せるからである。
2. **第3定理`LFunction_ne_zero_of_half_lt_re`**：この定理の証明項は`New.grh`そのものであり、**右半平面$\operatorname{Re}(s) > \frac{1}{2}$の非消滅定理**（ただし主指標$\chi = 1$のときだけ極$s = 1$を除外し、非主指標$\chi \ne 1$では$s = 1$の非消滅も含む形）を与える。本書では文献の諸結果を用いて<!--ref:main-inequality#thm-57-4|第{n}章 定理 {n}.4-->[第57章 定理 57.4](./ch57-main-inequality-and-completion.md#thm-57-4)<!--/ref-->で臨界帯内の零点に関するディリクレGRHを導いたが、これを`DirichletLNonvanishingRightOfHalf`の右半平面非消滅へ読み替えるには、<!--ref:dirichlet-grh#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref--> (3)と、非主指標の$s = 1$における<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->も併せて用いる。
3. **第4定理と第5定理**：`LFunction_eq_zero_re`は非原始指標を含む**すべての**法$N \ge 1$と**すべての**ディリクレ指標`χ`に対して、臨界帯$0 < \operatorname{Re}(s) < 1$の零点が$\operatorname{Re}(s) = \frac{1}{2}$上にあることを主張する。すると第5定理`LFunction_eq_zero_re_of_isPrimitive`の証明項`fun N _ χ _ ↦ LFunction_eq_zero_re N χ`の意味が明快になる。

   無名関数の引数のうち先の`_`は型クラス引数`[NeZero N]`（`LFunction_eq_zero_re N χ`への適用時に型クラス推論で自動補完される）を受け取り、後の`_`は原始性の仮定`χ.IsPrimitive`を受け取る。つまり原始性の仮定を使わず捨てて第4定理をそのまま適用している<!--mn:mn-59-6-->だけである。原始指標だけの主張が一般の指標の主張の特別な場合に含まれるから、余分な仮定を捨てて直ちに証明が完了する。

   ::: margin mn-59-6 | 仮定を捨ててよい理由 | 原始性の仮定を使わず捨てて第4定理をそのまま適用している
   第4定理`LFunction_eq_zero_re`は原始性を仮定せずに全ディリクレ指標に対して成立しているため、原始指標に限定した命題はその系として従います。逆にもし原始指標版だけを先に証明したなら、有限個のオイラー因子が$\operatorname{Re}(s) > 0$で零にならないことを使って非原始指標版を導く手間が掛かります。
   :::

### 関数等式による反射と循環論法の不在

残る最重要のチェックポイントは、`Main.lean`の証明項に現れる`New.zeros_on_line`と`New.zeta_zeros_on_line`が**何を前提にしており、同じ主張を循環させていないか**を確かめることである。固定版`[Ser26]`の`grh/src/New/Main.lean`では、L21–23で`variable (h : DirichletLNonvanishingRightOfHalf)`および`include h`が宣言されているため、L28–42の`New.zeros_on_line`とL47–65の`New.zeta_zeros_on_line`の双方に先頭の仮引数`h`が加わり、`Main.lean`でそこに`New.grh`が渡される仕組みになっている。以下では後の定理59.3(3)の紙の上での証明とは区別し、**実際の`New/Main.lean`が辿る手順**をそのまま追おう。

- **`New.zeros_on_line`（`New/Main.lean` L28–42）**
  仮引数`h : DirichletLNonvanishingRightOfHalf`のもとで、法$N \ge 1$、指標$\chi$、開帯$0 < \operatorname{Re}(s) < 1$内の点$s$で`DirichletCharacter.LFunction χ s = 0`を仮定する。この帯域条件から`s ≠ 1`かつ`1 - s ≠ 1`が従う。また正の実部に対する`Gammaℝ_ne_zero_of_re_pos`からガンマ因子が零にならないこと（`gammaFactor ≠ 0`）が分かるため、Mathlibの関数等式補題`gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`を適用して逆指標`χ⁻¹`の反射点での零点`DirichletCharacter.LFunction χ⁻¹ (1 - s) = 0`へ移す（紙の上では、`MulChar`の$0^{-1} = 0$による$\chi^{-1} = \overline{\chi}$と<!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (1), (3)の対応にあたる）。そのあとで仮定`h`を$(N, \chi, s)$と$(N, \chi^{-1}, 1 - s)$に**2回**適用して$\operatorname{Re}(s) \le \frac{1}{2}$および$\operatorname{Re}(1 - s) \le \frac{1}{2}$を得て、$\operatorname{Re}(s) = \frac{1}{2}$を挟み出す。

- **`New.zeta_zeros_on_line`（`New/Main.lean` L47–65）**
  仮引数`h : DirichletLNonvanishingRightOfHalf`のもとで、`0 < s.re`や`s.re < 1`は仮定せず、単に`riemannZeta s = 0`、`¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)`、`s ≠ 1`だけを仮定する。まず`riemannZeta_zero`（$\zeta(0) = -\frac{1}{2} \ne 0$）より`s ≠ 0`が得られ、`RiemannZeta.lean` L154の`riemannZeta_def_of_ne_zero`（`riemannZeta s = completedRiemannZeta s / Gammaℝ s`）が使える。次に`s ≠ 0`と負の偶数の除外仮定から`Deligne.lean` L76の`Gammaℝ_eq_zero_iff`により`Gammaℝ s ≠ 0`が従うため、商`riemannZeta s = 0`から`completedRiemannZeta s = 0`が得られる。

  続いて反射公式`completedRiemannZeta_one_sub`によって`completedRiemannZeta (1 - s) = 0`となり、`s ≠ 1`より`1 - s ≠ 0`であるから再び`riemannZeta_def_of_ne_zero`で定義式に戻せる。ここで全関数除算では**$0$を何で割っても$0$（`0 / x = 0`）**になるため、反射先での`Gammaℝ (1 - s) ≠ 0`の仮定や$\operatorname{Re}(s) < \frac{1}{2}$の仮定すら不要なまま直ちに`riemannZeta (1 - s) = 0`が従う（L57–59）。最後に`LFunction_modOne_eq`で法$N = 1$の`LFunction 1`へ書き換え、`s ≠ 1`および`1 - s ≠ 1`（`s ≠ 0`より）のもとで仮定`h`を$(1, 1, s)$と$(1, 1, 1 - s)$に**2回**適用して、$\operatorname{Re}(s) \le \frac{1}{2}$と$\operatorname{Re}(1 - s) \le \frac{1}{2}$から$\operatorname{Re}(s) = \frac{1}{2}$を結論する。

注目すべきは、変換補題の仮定`h : DirichletLNonvanishingRightOfHalf`（`Main.lean`で`New.grh`が渡される）が表しているのが**「主指標$\chi = 1$での$w = 1$を除けば$\operatorname{Re}(w) > \frac{1}{2}$に零点がない」という片側（右半平面）の非消滅だけ**であり、それを受け取った`New.zeros_on_line`と`New.zeta_zeros_on_line`が、関数等式によって左側$\operatorname{Re}(s) < \frac{1}{2}$の零点をも右側へ折り返して排除している点である。少なくともこの2つの変換補題の使い方および`Main.lean`における`New.grh`からの導出部分については、結論を仮定に混ぜ込む循環論法は存在しない。

以上の照合を、紙の上の定理としてまとめておこう。

<a id="thm-59-3"></a>
> **定理 59.3（各命題と本書の定式化の照合、半平面非消滅からの帰結）**
> <!--ref:lean-verification#thm-59-1|定理 {n}.1-->[定理 59.1](#thm-59-1)<!--/ref-->および<!--ref:lean-verification#thm-59-2|定理 {n}.2-->[定理 59.2](#thm-59-2)<!--/ref-->により同定された本書の$\zeta(s)$と$L(s, \chi)$のもとで、`Statements.lean`の$4$命題に対して次が成り立つ。
>
> 1. **`RiemannZetaZerosOnLine`とリーマン予想の同値性**
>    `RiemannZetaZerosOnLine`は`RiemannHypothesis`および<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->のリーマン予想（法$N = 1$のディリクレGRH）と同値である。
> 2. **ディリクレGRHの3表現と本書のGRHとの同値性**
>    `DirichletLNonvanishingRightOfHalf`、`DirichletLZerosOnLine`、および`PrimitiveDirichletLZerosOnLine`の3つの表現は互いに同値であり、いずれも<!--ref:dirichlet-grh#def-41-1|第{n}章 定義 {n}.1-->[第41章 定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->のディリクレ$L$関数の一般化リーマン予想（GRH）と同値である（とくにこれらから法$N = 1$のリーマン予想が従う）。さらに`DirichletLNonvanishingRightOfHalf`と<!--ref:dirichlet-grh#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref--> (3)の差である$s = 1,\ \chi \ne \chi_{0, N}$での非消滅$L(1, \chi) \ne 0$は、<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->で無条件に成立している。
> 3. **循環なき導出構造**
>    `DirichletLNonvanishingRightOfHalf`を仮定すると、<!--ref:lean-verification#thm-59-1|定理 {n}.1-->[定理 59.1](#thm-59-1)<!--/ref-->・<!--ref:lean-verification#thm-59-2|定理 {n}.2-->[定理 59.2](#thm-59-2)<!--/ref-->による関数の同定（法$N = 1$の$L(s, \chi_{0, 1}) = \zeta(s)$を含む）、関数等式と共役対称性、誘導指標の有限因子関係、および非自明零点の対称性（<!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->、<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (1)〜(3)、<!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (1), (3)）を用いて、`DirichletLZerosOnLine`、`PrimitiveDirichletLZerosOnLine`、および`RiemannZetaZerosOnLine`（したがって`RiemannHypothesis`）が循環なく導かれる。

**証明.** **(1)** `RiemannZetaZerosOnLine`は`RiemannHypothesis`の定義そのものを同じ型の量化順序と仮定で書き直した命題であるから、<!--ref:lean-verification#thm-59-1|定理 {n}.1-->[定理 59.1](#thm-59-1)<!--/ref--> (2)により<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->と同値である。

**(2)** ディリクレGRH（<!--ref:dirichlet-grh#def-41-1|第{n}章 定義 {n}.1-->[第41章 定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->）は、<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (3)よりすべての$N \in \mathbb{N}$、すべての$\chi \bmod N$、および臨界帯$0 < \operatorname{Re}(s) < 1$内のすべての零点$s$で$\operatorname{Re}(s) = \frac{1}{2}$が成り立つことと同値であるから、まず`DirichletLZerosOnLine`がディリクレGRHと同値になる。

また<!--ref:dirichlet-grh#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->の(1) $\iff$ (2)は、原始指標のみに制限した命題`PrimitiveDirichletLZerosOnLine`との同値性にほかならない（`IsPrimitive`の条件は導手$f = N$と一致する）。さらに同定理の(1) $\iff$ (3)は「$\operatorname{Re}(s) > \frac{1}{2}$かつ$s \ne 1$で$L(s, \chi) \ne 0$」という命題との同値性を述べている。

`DirichletLNonvanishingRightOfHalf`の仮定は`χ ≠ 1 ∨ s ≠ 1`であるから、主指標$\chi = \chi_{0, N}$に対しては$s \ne 1$と一致し、非主指標$\chi \ne \chi_{0, N}$に対しては同定理 (3)の条件に$s = 1$での主張$L(1, \chi) \ne 0$だけを追加したものになる。ところが<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->によりすべての非主指標で$L(1, \chi) \ne 0$が無条件に成り立つため、`DirichletLNonvanishingRightOfHalf`もディリクレGRHと同値である。

**(3)** `DirichletLNonvanishingRightOfHalf`を仮定する。任意の$N \in \mathbb{N}$、$\chi \bmod N$、および$0 < \operatorname{Re}(s) < 1$で$L(s, \chi) = 0$を満たす$s$をとる。$0 < \operatorname{Re}(s) < 1$より$s \ne 1$ゆえ、仮定から$\operatorname{Re}(s) \le \frac{1}{2}$を得る。

一方、$\chi$を誘導する原始指標$\chi^* \bmod f$（$f \mid N$）と有限オイラー因子関係（<!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (1), (3)）を用いれば、帯域$0 < \operatorname{Re}(w) < 1$では有限因子が非零であるため$L(s, \chi^*) = 0$が従い、関数等式と共役対称性から$L(1 - s, \overline{\chi^*}) = 0$、さらに$\overline{\chi} \bmod N$の誘導元は$\overline{\chi^*} \bmod f$かつ$0 < \operatorname{Re}(1 - s) < 1$ゆえ$L(1 - s, \overline{\chi}) = 0$となる（ここで$\overline{\chi}$が`MulChar`の逆指標$\chi^{-1}$に一致する）。$1 - s \ne 1$に仮定を再適用すると$\operatorname{Re}(1 - s) \le \frac{1}{2}$すなわち$\operatorname{Re}(s) \ge \frac{1}{2}$を得て、$\operatorname{Re}(s) = \frac{1}{2}$（`DirichletLZerosOnLine`）およびその特別な場合である`PrimitiveDirichletLZerosOnLine`が従う。

最後に$\zeta(s)$の非自明零点$s$（$\zeta(s) = 0$、$s \notin \{-2k : k \in \mathbb{N}\}$、$s \ne 1$）をとる。<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (1)〜(3)より$0 \le \operatorname{Re}(s) \le 1$、$\xi(s) = 0$、および$\xi(1 - s) = \xi(s) = 0$であり、さらに$s \ne 0$（$\zeta(0) = -\frac{1}{2} \ne 0$）ゆえ$1 - s \ne 1$かつ$1 - s$も$\zeta$の非自明零点（とくに$\zeta(1 - s) = 0$）となる。

<!--ref:lean-verification#thm-59-1|定理 {n}.1-->[定理 59.1](#thm-59-1)<!--/ref-->・<!--ref:lean-verification#thm-59-2|定理 {n}.2-->[定理 59.2](#thm-59-2)<!--/ref-->のもとで法$N = 1$の指標$\chi_{0, 1}$に対する$L(w, \chi_{0, 1}) = \zeta(w)$（$w \ne 1$）を適用すると、$s \ne 1$に対する仮定から$\operatorname{Re}(s) \le \frac{1}{2}$、また$1 - s \ne 1$に対する仮定から$\operatorname{Re}(1 - s) \le \frac{1}{2}$すなわち$\operatorname{Re}(s) \ge \frac{1}{2}$が得られ、$\operatorname{Re}(s) = \frac{1}{2}$（`RiemannZetaZerosOnLine`）が従う。$\blacksquare$

以上により、全関数化の規約のもとでもMathlibの`riemannZeta`と`DirichletCharacter.LFunction`がそれぞれの正則領域上で本書の$\zeta(s)$・$L(s, \chi)$と一致し、`Statements.lean`の4命題と`Main.lean`の5定理の文面が本書のリーマン予想（法$N = 1$）およびディリクレGRHと同値であること、さらに`New.grh`から他の最終定理が循環なく導かれることを紙の上で確かめた。

しかし、**命題の型（看板）が正しいことと、その内部の証明`New.grh`が本当に無条件で通っていることの検査は別問題**である。たとえば証明の途中に未証明の仮定`sorry`が紛れ込んでいないか、標準外の公理が追加されていないか、さらに型検査器自身のバグがないかを確かめるにはどうすればよいか。次章（<!--ch:verification-stages-->[第60章](../outline.md#ch-verification-stages)<!--/ch-->）では、信頼計算基盤（TCB）の切り分け、公理監査`#print axioms`、独立チェッカーによる再検算、そして公開検証の6段階へと踏み込む。

---

<a id="sec-59-5"></a>
## §59.5 演習問題

---

<a id="col-59-01"></a>
::: info 章末余白コラム：統一数学ライブラリMathlibと定義監査の役割
個別の定理のために必要な定義だけをその場で書き起こす形式化では、外部の読者が「その独自定義が通常の数学の言葉と一致しているのか」を読み解く負担が証明本文を読むのと同じほど重くなり得る。これに対してThe Mathlib Communityの論文[`[Mathlib20]`](../references/bibliography.md#bib-mathlib20) §1.1が振り返る通り、2013年に**レオナルド・デ・モウラ**（Leonardo de Moura）がLeanの開発を開始したのち、2017年夏にLean本体から数学ライブラリ`mathlib`が分離され、当初**マリオ・カルネイロ**（Mario Carneiro）と**ヨハネス・ヘルツル**（Johannes Hölzl）の主導のもとで単一の統一数学ライブラリとして育てられた。

2020年の論文[`[Mathlib20]`](../references/bibliography.md#bib-mathlib20)はLean 3時代の`mathlib`の設計（型クラスを用いて群・環・体・位相空間・測度空間といった抽象構造を単一の階層に統合し、多様な分野を同じ定義の土台の上で共有する方針）をまとめたものであり、本書が実際に参照しているのはその体系を引き継いだ現行のLean 4版Mathlib（[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)）である。本章で監査した`riemannZeta`、`RiemannHypothesis`、`DirichletCharacter.LFunction`は、このLean 4版の統一ライブラリの一角に組み込まれている。

統一ライブラリ上の既存の定義を最終定理の目標に据えることの最大の利点は、**周辺の基本定理群を通じた定義監査**が可能になる点にある。たとえば`riemannZeta`が本物のゼータ関数であることは、1行の定義式を眺めるだけでなく、`zeta_eq_tsum_one_div_nat_cpow`（絶対収束域の一致）と`differentiableAt_riemannZeta`（$\mathbb{C} \setminus \{1\}$上の正則性）という基本定理を一致の定理で突き合わせるだけで保証された。これは解析接続の具体的な実装がハンケル積分であろうとフルヴィッツゼータ経由であろうと揺るがない監査手法である。

2026年11月20日に公開されたアルポゲらの原版形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)については、11月21日に公開された[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)が、同証明が追加公理なしでMathlibの`RiemannHypothesis`を証明していることを確認した共同声明を出している。続いて11月25日に公開されたサーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)では、比較用の命題定義を収めた`Statements.lean`が`import Mathlib`のみに依存する独立モジュールとして切り出されており、原版と短縮版の双方に対する独立検証ログは**アンドリュー・サザーランド**（Andrew Sutherland）らによる[`[Sut26]`](../references/bibliography.md#bib-sut26)に記録されている。本編の巨大証明を一切読み込まずに命題の定義だけを切り離して監査できるこの構造が、次章で見る独立チェッカーと命題照合の前提を支えているのである。
:::
