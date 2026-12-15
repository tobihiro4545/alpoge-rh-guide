# 第<!--chnum:lean-verification-->59<!--/chnum-->章 証明支援系Lean 4と命題定義の監査——「何を証明したか」を自分の目で確かめる

もし形式化の途中で「絶対収束しない無限級数には値$0$を返す」という規約を置いたなら、級数の定義式に$s = \frac{3}{4}$を代入した瞬間にその値は$0$になる。実数$s = \frac{3}{4}$のときの$\sum_{n=1}^\infty n^{-3/4}$で、任意の自然数$M \in \mathbb{N}$に対して二進区間$M < n \le 2M$の部分和を下から評価しよう。

$$
\sum_{n = M + 1}^{2M} \frac{1}{n^{3/4}} \ge M \cdot (2M)^{-3/4} = 2^{-3/4} M^{1/4} \xrightarrow{M \to \infty} +\infty.
$$

この和は正の無限大へ発散するから、発散級数に$0$を割り当てる関数では$s = \frac{3}{4}$が零点になってしまう。ところが<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (2)が示す通り、解析接続されたリーマンゼータ関数は区間$(0, 1)$上で負であり、$\zeta(\frac{3}{4}) < 0$であって零点ではない。

したがって、コンピュータ上でどれほど長大な証明コードがエラーなく通ったとしても、**その最終定理が本当に解析接続された本物の$\zeta(s)$とディリクレ$L$関数についてのリーマン予想（RH）・一般化リーマン予想（GRH）を述べているのか**を、読者自身の目で定義まで遡って確かめなければ意味がない。

<!--ref:main-inequality#thm-57-1|第{n}章 定理 {n}.1-->[第57章 定理 57.1](./ch57-main-inequality-and-completion.md#thm-57-1)<!--/ref-->〜<!--ref:main-inequality#thm-57-4|定理 {n}.4-->[定理 57.4](./ch57-main-inequality-and-completion.md#thm-57-4)<!--/ref-->の短縮版経路では、<!--ref:main-inequality#lem-57-1|補題 {n}.1-->[補題 57.1](./ch57-main-inequality-and-completion.md#lem-57-1)<!--/ref-->とグラム行列式の比較から主要不等式$mR \le f\,a(\log b)^5$を導き、合計残差$R$の二尺度分解を経て、補助法$q_0 = 18480 q'$と$d \equiv \frac{q_0}{2} - 1 \pmod{q_0}$の各素数$d$に対する片側評価$R_{q_0}(u) \le u^{\beta - 1}$から、<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の帰着によってすべてのディリクレ指標のGRHとRHへ到達した。一方、<!--ref:long-window-comparison#thm-58-1|第{n}章 定理 {n}.1-->[第58章 定理 58.1](./ch58-long-window-comparison.md#thm-58-1)<!--/ref-->〜<!--ref:long-window-comparison#thm-58-2|定理 {n}.2-->[定理 58.2](./ch58-long-window-comparison.md#thm-58-2)<!--/ref-->では、<!--ref:long-window-comparison#def-58-1|定義 {n}.1-->[定義 58.1](./ch58-long-window-comparison.md#def-58-1)<!--/ref-->・<!--ref:long-window-comparison#def-58-2|定義 {n}.2-->[定義 58.2](./ch58-long-window-comparison.md#def-58-2)<!--/ref-->のセル重み付き和を介して原版の主要不等式$(M)$と窓データ仮定$(\mathrm{H12})$による長い窓経路を対比し、前章までで証明全体の数学的依存関係を総括した。

第IX部では、この数学的成果が証明支援系**Lean 4**の上でどのように記述され検証されているかを読み解く。本章で精査する対象は、サーナウらの短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)の読みやすい版（readable edition、`grh/`ディレクトリ、コミット`72fead102f663d5c7a407964a13dc0cf9d977207`、ルビンスタインの短縮版解説v1.5.15[`[Rub26]`](../references/bibliography.md#bib-rub26)と照合）である。同版の`grh/lean-toolchain`は`leanprover/lean4:v4.35.0`を指定し、`grh/lake-manifest.json`が参照するライブラリ[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)はコミット`56a005855ea17e0b0958f73ec801ae140b0a1679`に固定されており、本章で記すファイルパス・宣言名・行番号はすべてこの固定版の読みやすい版とMathlibに対応する（アルポゲらの原版[`[Alp26]`](../references/bibliography.md#bib-alp26)、ルビンスタイン原版ゼータ解説v2、および短縮版のcompact版の実ファイルとは区別して扱う）。

なお本章で行うのは、①最小限の依存型理論の文法をもとにコードの定義を読み解く**定義監査**、②その定義が本書の数学的命題と同値であることの**紙の上での証明**、および③公開されている検証記録の整理であり、著者らが公開した巨大証明全体をローカル環境で再コンパイルして実行確認した報告ではない。最小限の型理論から出発し、全関数化の落とし穴を見抜いたうえで、短縮版の最終定理5本が本物のRHとディリクレGRHを表現していることを自分の手で確かめよう。

---

<a id="sec-59-1"></a>
## §59.1 依存型理論の最小読解と素数の無限性

::: prereq
### 素因数の存在とユークリッドの定理 | <!--ref:preface#lem-0-1|{label} §{n}.1 補題 {n}.1-->[序文 §0.1 補題 0.1](./ch00-preface.md#lem-0-1)<!--/ref-->・<!--ref:preface#thm-0-1|定理 {n}.1-->[定理 0.1](./ch00-preface.md#thm-0-1)<!--/ref-->
$2$以上の自然数が少なくとも$1$つの素因数をもつこと、および素数の無数性。

### 整除と最大公約数 | <!--ref:arithmetic-abel#def-1-1|第{n}章 §{n}.1 定義 {n}.1-->[第1章 §1.1 定義 1.1](./ch01-arithmetic-and-abel-summation.md#def-1-1)<!--/ref-->
整除関係$d \mid a$の定義と基本性質（$d \mid a$かつ$d \mid b$なら$d \mid (a - b)$）。

### 算術の基本定理 | <!--ref:arithmetic-abel#thm-1-1|第{n}章 §{n}.1 定理 {n}.1-->[第1章 §1.1 定理 1.1](./ch01-arithmetic-and-abel-summation.md#thm-1-1)<!--/ref-->
素因数分解の一意性、および自然数$1$の特別扱い。
:::

### 命題を型、証明を項として読む

数学の命題をコンピュータで検証するとは、結局のところ何を検査することなのだろうか。Lean 4の土台である依存型理論（[`[TPiL4]`](../references/bibliography.md#bib-tpil4) §§3–4）では、**命題と証明**を集合や関数と同じ統一的な「型と項」の枠組みで扱う。この対応は**カリー＝ハワード対応**（Curry–Howard correspondence）と呼ばれ、次の表の通り本書の論理記号がLeanの型構成子と1対1に対応する。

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

さらに、入力`x : α`の値に応じて返り値の型自体が変わる関数型が**依存関数型**（dependent function type）`∀ x : α, P x`（あるいは`(x : α) → P x`）である。たとえば自然数$n$に対して命題「$n$より大きい素数が存在する」は$n$ごとに異なる命題を表すから、通常の関数型では書けず、依存関数型`∀ (n : ℕ), P n`として初めて表現できる。

論理結合子のうち、`Prop`上の存在命題には証明とデータの区別に注意が要る<!--mn:mn-59-1-->。連言`P ∧ Q`や存在`∃ x : α, P x`の証明を構成するには無名コンストラクタ`⟨..., ...⟩`を用いるが、Leanでは計算データとして中身を取り出せる直積型`α × β`や依存対型（$\Sigma$型）`(x : α) × P x`と、真理値のみを問題にする`Prop`上の存在`∃ x : α, P x`が厳格に区別されている。

::: margin mn-59-1 | 存在命題とデータの分離 | 証明とデータの区別に注意が要る
直積型や依存対型からは第1成分を通常の関数として取り出して計算に使えます。一方`∃ x : α, P x`は`Prop`に属するため、別の`Prop`を証明する途中で中身を使うことはできても、数値計算を行う関数値そのものを`∃`の証明から直接取り出すことは型システム上禁止されています。
:::

### 読解用の小例とライブラリ記法

実際のライブラリコードを読む前に、原文の抜粋ではなく読解練習として著者自身が作る短い例を見ておこう。次の2行は、命題`P → Q → P`の証明項を直接書き下した例である。

```lean
theorem example_const (P Q : Prop) : P → Q → P :=
  fun hP _hQ ↦ hP
```

1行目の`:=`の左側は「主張の型（命題の文面）」であり、`=`（等号の命題）とは異なり`:=`の右側に「その命題を満たす具体的な証明項（または構成手順）」を置く。ここでは`fun hP _hQ ↦ hP`（無名関数）が、`P`の証拠`hP`と`Q`の証拠`_hQ`を受け取ってそのまま`hP`を返すため、結果の型が`P → Q → P`に一致する。

実際のライブラリ（[`[Mathlib20]`](../references/bibliography.md#bib-mathlib20)に設計思想が述べられ、[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)へ引き継がれた体系）では、この基本構造に加えて次の4つの記法が頻出する。

- **暗黙引数`{...}`と項の並置適用**
  `{α : Type}`のように波括弧で囲まれた引数は、後続の引数の型から型推論器が自動で補う。関数の適用は`f(x)`ではなく空白区切りの並置`f x`で書き、`f x y`は`(f x) y`と左結合に解釈される。
- **型クラス引数`[...]`**
  `[Field K]`や`[NeZero N]`のように角括弧で囲まれた引数は、型`K`や自然数`N`が体構造や非零性をもつという証拠をライブラリが自動探索して補う仕掛けである。[`[Mathlib20]`](../references/bibliography.md#bib-mathlib20)が導入したこの型クラス階層により、群・環・体・位相空間にわたる抽象定理を同じ記法で共有できる。
- **名前空間（namespace）**
  `namespace Nat`の内部で定義された定理`exists_infinite_primes`は、外部からは`Nat.exists_infinite_primes`として参照される。
- **タクティク（`by ...`）とカーネル**
  証明項を`fun ...`で直接書く代わりに、`by`に続けて`intro`や`exact`や`linarith`などの命令列（タクティク）を書くこともできる。ただし最終的な検証を行う型検査**カーネル**（kernel）が受け取るのはタクティクの命令列ではなく、タクティクが生成し終えた純粋な証明項である。

### ユークリッドの素数無限性の最小読解

では、本書の最初の定理である<!--ref:preface#thm-0-1|{label} 定理 {n}.1-->[序文 定理 0.1](./ch00-preface.md#thm-0-1)<!--/ref-->が[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)の中でどのように証明されているかを自分の目で読もう。見るべきファイルは`Mathlib/Data/Nat/Prime/Infinite.lean`のL30–45（`namespace Nat`の内部）にある`Nat.exists_infinite_primes`である。

先頭の宣言行は原文で次のように書かれている。

```lean
theorem exists_infinite_primes (n : ℕ) : ∃ p, n ≤ p ∧ Prime p :=
```

まず記号の規約を本書と照合しよう。本書では自然数$\mathbb{N} = \{1, 2, 3, \dots\}$は$1$から始まり、$0$を含めるときは$\mathbb{Z}_{\ge 0}$と明記する規約であった。これに対してLeanおよびMathlibの`ℕ`は$0$から始まり、その集合は零を含む非負整数全体を表す<!--mn:mn-59-2-->。

::: margin mn-59-2 | 自然数の始点のズレ | 零を含む非負整数全体を表す
`ℕ`が$0$を含むかどうかは、後の負の偶数の記述`-2 * (n + 1)`にも直結します。`n : ℕ`が$0$から走るからこそ`n + 1`が$1, 2, 3, \dots$を動き、ちょうど$-2, -4, -6, \dots$だけを指定できます。
:::

次にL30–45の証明の中身を一歩ずつ手計算で追いかけよう。証明は次の段階で構成されている。

1. `let p := minFac (n ! + 1)`により、自然数$n! + 1$の最小の自明でない約数（最小素因数）を$p$とおく。
2. 任意の$n \in \mathbb{Z}_{\ge 0}$に対し$n! \ge 1$ゆえ$n! + 1 \ge 2$であり、`n ! + 1 ≠ 1`が成り立つ。そこで補題`minFac_prime`を適用すると、$p$が素数であることの証拠`pp : Prime p`が得られる（なお同じファイルで$p \mid n! + 1$も使われる）。
3. 次に`np : n ≤ p`を得るために、背理法（または否定からの導出）として`p ≤ n`を仮定する。もし$p \le n$ならば、$p \ge 1$より$p$は積$n! = 1 \cdot 2 \cdots n$の因子の$1$つとなるため$p \mid n!$（`dvd_factorial`）が成り立つ。
4. 一方、$p$は$n! + 1$の最小素因数ゆえ$p \mid (n! + 1)$も満たす。したがって<!--ref:arithmetic-abel#def-1-1|第{n}章 定義 {n}.1-->[第1章 定義 1.1](./ch01-arithmetic-and-abel-summation.md#def-1-1)<!--/ref-->で定めた整除の基本性質（`Nat.dvd_add_right`等）により、差$(n! + 1) - n! = 1$も$p$で割り切れる（$p \mid 1$）。これは素数$p$（$p \ge 2$）の性質`Prime.not_dvd_one`と矛盾する。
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

逆に、もし命題の記述で量化子の順序を取り違えて「`∃ p, ∀ n, n ≤ p ∧ Prime p`」と書いてしまえば、どんな$p$に対しても$n = p + 1$で$p + 1 \le p$となり偽の命題へ化ける。また存在記号の中身を「`n ≤ p ∧ Prime p`」ではなく「`p ≤ n → Prime p`」と誤記したなら、$p = n + 1$をとるだけで仮定$n + 1 \le n$が偽になって常に真となる空虚な命題にすり替わってしまう（<!--ex:lean-verification#exr-59-1|問題 {n}.1-->[問題 59.1](../exercises/ex59.md#exr-59-1)<!--/ex-->）。このように、型が正しく通った後でも量化と結合子の意味を1つずつ点検する姿勢が定義監査の基本になる。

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

### 非自明零点とリーマン予想の定式化 | <!--ref:zeros#thm-16-1|第{n}章 §{n}.1 定理 {n}.1-->[第16章 §16.1 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->・<!--ref:zeros#def-16-3|§{n}.4 定義 {n}.3-->[§16.4 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->
$\zeta(s)$の非自明零点の閉じ込め（$x \in (0, 1)$で$\zeta(x) < 0$）と、リーマン予想の定義。
:::

### ゼロ除算「$a / 0 = 0$」と発散級数「$\sum' = 0$」の全関数規約

通常の数学では、実数や複素数の除算$a / b$は$b \ne 0$のときに限り定義され、無限級数$\sum_{n=1}^\infty a_n$は収束するときに限り値をもつ。しかし依存型理論で数式を書くたびに「分母が$0$でない証拠」「級数が収束する証拠」を関数の引数として引き回すと、$1$行の等式が巨大な証明引数の塊になって読めなくなる。そこでMathlib（[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)）では、**すべての入力に対して常に何らかの値を割り当てておく「全関数化」（totalization）**の規約を採用している。

まず除算について確認しよう。`Mathlib/Algebra/GroupWithZero/Defs.lean` L218–225では$0$つき群`GroupWithZero`の公理として`0⁻¹ = 0`が課され、`Mathlib/Algebra/GroupWithZero/Basic.lean` L401には次の定理が置かれている（前後の変数宣言等を省いた抜粋、以下同様）。

```lean
theorem div_zero (a : G₀) : a / 0 = 0 := by rw [div_eq_mul_inv, inv_zero, mul_zero]
```

ここで厳に警戒すべきなのは、**「`0⁻¹ = 0`という規約を置いたからといって、$0$に乗法逆元が存在するわけではない」**という点である。たとえば`a = 5`とすると$(5 / 0) \cdot 0 = 0 \cdot 0 = 0 \ne 5$であるから、通常の消去則`(a / b) * b = a`や`a / b = c ↔ a = c * b`を適用する際には必ず`b ≠ 0`という仮定が必要になる。全関数化はあくまで「定義域外の値も型の都合で埋めておく便宜」にすぎず、定義域外の点で通常の代数的性質が保たれるわけではない<!--mn:mn-59-3-->。

::: margin mn-59-3 | 全関数化の設計思想 | 通常の代数的性質が保たれるわけではない
Leanの型検査器にとって`a / b`が常に`G₀`の元を返すため、証明の途中で一時的に`b = 0`かどうかの証明を後回しにして式を書き進められます。しかし実際の乗法逆元の法則を使う定理は例外なく`b ≠ 0`を要求するため、`0⁻¹ = 0`から矛盾が生じることはありません。
:::

同じ全関数化は、ディリクレ級数（`LSeries`）の定義にも現れる。`Mathlib/NumberTheory/LSeries/Basic.lean` L74–75およびL162–165を見ると、数論的関数`f : ℕ → ℂ`と複素数`s : ℂ`に対する`LSeries f s`は、

- $n = 0$の項を$0$とし（`term f s 0 = 0`）、
- 正整数$n \ge 1$の項を`f n / n ^ s`とおいたうえで、
- それらを無条件総和記号`∑'`（`tsum`）で足し合わせたもの

として定義されている。複素数の空間$\mathbb{C}$における無条件総和`tsum`は、級数が絶対収束（あるいは無条件総和可能）なときにはその和に一致するが、**和が存在しないときには既定値$0$を返す**という規約に従う。

冒頭の疑問に戻ろう。法$1$の自明な指標、すなわちすべての正整数$n \ge 1$で$f(n) = 1$となる列に$s = \frac{3}{4}$を代入すると何が起きるか。章冒頭で手計算した通り、任意の$M \in \mathbb{N}$に対して$\sum_{n=M+1}^{2M} n^{-3/4} \ge 2^{-3/4} M^{1/4} \to +\infty$となるから、この級数は絶対収束しない（そもそも通常の意味でも発散する）。よって`LSeries (fun _ ↦ 1) (3 / 4)`の値は規約により**$0$**になる。これは`LSeries`が$\operatorname{Re}(s) > 1$の領域でしか本物の$\zeta(s)$と一致せず、臨界帯$0 < \operatorname{Re}(s) < 1$への解析接続には別の定義が必要であることを意味している。

### 解析接続されたゼータ関数とリーマン予想の定義監査

では、Mathlibの`riemannZeta`と`RiemannHypothesis`はその落とし穴をどうやって回避しているのか。`Mathlib/NumberTheory/LSeries/RiemannZeta.lean`の記述を、対応する行番号に沿って順に確認しよう。

まずL121において、`riemannZeta`は次のように定義されている。

```lean
def riemannZeta := hurwitzZetaEven 0
```

ここで`hurwitzZetaEven`の定義を追うと、`Mathlib/NumberTheory/LSeries/HurwitzZetaEven.lean` L585–587に`Function.update`を用いた定義があり、パラメータ$a = 0$に対して

- **$s = 0$のとき**：値を$-\frac{1}{2}$に指定し、
- **$s \ne 0$のとき**：`completedRiemannZeta s / Gammaℝ s`

と定めている（なお`Gammaℝ s`は$\Gamma_{\mathbb{R}}(s) := \pi^{-s/2}\Gamma(s/2)$を表す）。ここでの`completedRiemannZeta`は極因子$\frac{1}{2}s(s - 1)$を掛ける前の完備化関数であり、$s = 0, 1$に極をもつため、<!--ch:functional-equation-->[第13章](./ch13-functional-equation-and-xi.md)<!--/ch-->で導入した整関数$\xi(s) = \frac{1}{2}s(s - 1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$とは異なる点に注意しよう。

なぜ$s = 0$だけを`Function.update`で$-\frac{1}{2}$に指定し直しているのだろうか。もし$s = 0$でもそのまま`completedRiemannZeta 0 / Gammaℝ 0`を計算したとする。

$\Gamma(0)$が全関数化で$0$を返すため`Gammaℝ 0 = 0`となり、`a / 0 = 0`の規約によって$\zeta(0)$の値が$0$に潰れてしまう。すると$s = 0$が偽の零点に見えてしまい、<!--ref:continuation#thm-12-2|第{n}章 定理 {n}.2-->[第12章 定理 12.2](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-2)<!--/ref--> (1)の$\zeta(0) = -\frac{1}{2}$と矛盾する。この危険を`Function.update`が防いでいるのである。

この`riemannZeta`が本書の$\zeta(s)$と同じ解析的性質を備えていることは、`RiemannZeta.lean`の周囲に並ぶ一連の定理から監査できる。

- **L139 `differentiableAt_riemannZeta`**：$s \ne 1$なるすべての複素数$s \in \mathbb{C}$で、`riemannZeta`は点$s$において複素微分可能（正則）である。
- **L151 `riemannZeta_zero`**：`riemannZeta 0 = -1 / 2`。
- **L154 `riemannZeta_def_of_ne_zero`**：$s \ne 0$のとき`riemannZeta s = completedRiemannZeta s / Gammaℝ s`。
- **L173 `riemannZeta_neg_two_mul_nat_add_one`**：任意の`n : ℕ`に対し`riemannZeta (-2 * (n + 1)) = 0`（自明な零点）。
- **L207 `zeta_eq_tsum_one_div_nat_cpow`**：`1 < s.re`のとき`riemannZeta s = ∑' n : ℕ, 1 / (n : ℂ) ^ s`（ここで`n = 0`の項は$0^s = 0$と`1 / 0 = 0`により自動的に$0$になり、$n \ge 1$の和$\sum_{n=1}^\infty n^{-s}$と一致する）。
- **L242 `riemannZeta_residue_one`**：$s \to 1$（ただし穿孔近傍$s \ne 1$での極限）のとき、`(s - 1) * riemannZeta s → 1`。

ここで一点だけ極めて重要な区別がある。全関数としての`riemannZeta`には$s = 1$においても何らかの複素数値が割り当てられているが、`riemannZeta_residue_one`が語るのは**$s \ne 1$を保つ穿孔近傍での極限**$\lim_{s \to 1,\, s \ne 1}(s - 1)\zeta(s) = 1$であり、$s = 1$そのものにおける関数値ではない。定義の細部を追わずに$s = 1$での値が$0$であるなどと推測してはならず、逆にどのような値が割り当てられていようと、次の`RiemannHypothesis`の定義（`RiemannZeta.lean` L185–186）では`s ≠ 1`の条件によって極の位置を明示的に除外している<!--mn:mn-59-4-->。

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
   もしこれを`∃ n : ℕ, s ≠ -2 * (n + 1)`と誤って書いたなら、任意の複素数$s$（たとえば$s = -2$自身）に対しても$n = 1$（$-2 \ne -4$）をとれば条件が成り立ってしまう。すると自明な零点$s = -2$が除外されず、`(-2 : ℝ) = 1 / 2`という偽の命題に化けてしまう。
3. **数値の型強制と`1 / 2`**
   `-2 * (n + 1)`において`n : ℕ`は左辺`s : ℂ`との比較のために自動的に複素数`ℂ`へ型強制（coercion）される。また右辺の`1 / 2`は、左辺`s.re`の型が実数`ℝ`であるため実数の$\frac{1}{2}$として解釈される（もし自然数`ℕ`どうしの除算`1 / 2`であれば切り捨てで$0$になってしまう点に注意する）。

では、`[Mathlib435]`の`riemannZeta`および`RiemannHypothesis`が本書の<!--ref:continuation#thm-12-1|第{n}章 定理 {n}.1-->[第12章 定理 12.1](./ch12-hankel-continuation-and-trivial-zeros.md#thm-12-1)<!--/ref-->と<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->と完全に一致することを、紙の上で証明しよう。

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

したがって、`RiemannHypothesis`の仮定$Z(s) = 0$、$\neg(\exists n \in \mathbb{Z}_{\ge 0},\, s = -2(n + 1))$、$s \ne 1$の3条件は、$\zeta(s) = 0$かつ$s \notin \{-2k : k \in \mathbb{N}\}$、すなわち<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (1)の**$\zeta(s)$の非自明零点**（$\xi(s) = 0$）であることと完全に同値である（$\zeta(s)$は$s = 1$を極とするので$s \ne 1$は自動的に保たれる）。ゆえにすべての非自明零点$\rho$に対して$\operatorname{Re}(\rho) = \frac{1}{2}$が成り立つという<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->の命題と1字の食い違いもなく同値である。$\blacksquare$

なお、この一致は$L$関数版での`DirichletCharacter.LFunction`が法$N = 1$で`riemannZeta`に一致する事実を経由して次の監査へそのまま接続する。

---

<a id="sec-59-3"></a>
## §59.3 ディリクレ指標と$L$関数の定義監査

::: prereq
### ディリクレ指標・導手と原始指標 | <!--ref:dirichlet-characters#def-37-2|第{n}章 §{n}.2 定義 {n}.2-->[第37章 §37.2 定義 37.2](./ch37-dirichlet-characters-and-l-functions.md#def-37-2)<!--/ref-->・<!--ref:dirichlet-characters#def-37-3|§{n}.3 定義 {n}.3-->[§37.3 定義 37.3](./ch37-dirichlet-characters-and-l-functions.md#def-37-3)<!--/ref-->
単元外で$0$とするディリクレ指標$\chi \bmod q$、主指標$\chi_0$、誘導指標、導手$f \mid q$、および原始指標の定義。

### ディリクレ$L$関数の接続 | <!--ref:dirichlet-l-continuation#thm-38-1|第{n}章 §{n}.2 定理 {n}.1-->[第38章 §38.2 定理 38.1](./ch38-dirichlet-l-and-prime-sums.md#thm-38-1)<!--/ref-->
$\operatorname{Re}(s) > 1$上の級数表示、非主指標の$\operatorname{Re}(s) > 0$正則接続、および主指標の$s = 1$単純極。

### 原始指標の全域接続 | <!--ref:gauss-sums-functional-eq#thm-40-3|第{n}章 §{n}.4 定理 {n}.3-->[第40章 §40.4 定理 40.3](./ch40-gauss-sums-and-functional-equation.md#thm-40-3)<!--/ref-->
$q > 1$の原始指標の$L(s, \chi)$の$\mathbb{C}$全域への整関数接続と関数等式。

### 一般のディリクレ$L$関数の零点配置とGRH | <!--ref:dirichlet-grh#prop-41-1|第{n}章 §{n}.1 命題 {n}.1-->[第41章 §41.1 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref-->・<!--ref:dirichlet-grh#def-41-1|定義 {n}.1-->[定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->
非原始指標を含む一般の$L(s, \chi)$の全域接続・極・零点配置とディリクレGRHの定式化。
:::

### 乗法的指標と導手の形式化

短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)の主役は単独の$\zeta(s)$ではなく、すべての法$N$のディリクレ指標にわたる$L$関数の族である。まず[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)がディリクレ指標をどう定義しているかを、`Mathlib/NumberTheory/DirichletCharacter/Basic.lean`（L39, L114–115, L233, L245, L291）と`Mathlib/NumberTheory/MulChar/Basic.lean`（L73–74, L259–262）で照合しよう。

同ファイルのL39では、値域`R`・法`n`のディリクレ指標の型が次のように定義されている（以下では後述の`Statements.lean`に合わせて`R = ℂ`・法$N$として記す）。

```lean
abbrev DirichletCharacter (R : Type*) [CommMonoidWithZero R] (n : ℕ) := MulChar (ZMod n) R
```

ここで`MulChar A R`（`MulChar/Basic.lean` L73–74）は、`MonoidHom A R`（積を保つ準同型：$f(ab) = f(a)f(b),\ f(1) = 1$）に「**単元でない元の上では$0$をとる**」という条件`map_nonunit'`を付け加えた構造体である。さらに型`ZMod N`は整数を法$N$で割った剰余環$\mathbb{Z}/N\mathbb{Z}$であり、型クラス引数`[NeZero N]`を課すことで$N = 0$（`ZMod 0 = ℤ`となり単元が$\pm 1$のみになって別の対象を指してしまう）を除外し、本書の法$N \in \mathbb{N}$（$N \ge 1$）と一致させている。

`MulChar`において見落としやすいのが**乗法単位元`χ = 1`の意味**である（`MulChar/Basic.lean` L259–262）。`χ = 1`とは、すべての剰余類で値$1$をとる定数関数ではなく、

$$
\text{単元 } u \in (\mathbb{Z}/N\mathbb{Z})^\times \text{ では } 1, \qquad \text{非単元では } 0
$$

をとる**法$N$の主指標$\chi_{0, N}$**（<!--ref:dirichlet-characters#def-37-2|第{n}章 定義 {n}.2-->[第37章 定義 37.2](./ch37-dirichlet-characters-and-l-functions.md#def-37-2)<!--/ref-->）にほかならない。

ただし法$N = 1$だけは特別な振る舞いをする。剰余環`ZMod 1`は$1$点のみからなり$0 = 1$となるため、$0$が自分自身の逆元をもつ単元になり、非単元が$1$つも存在しない。したがって$N = 1$の主指標`1 : DirichletCharacter ℂ 1`に限っては、すべての整数$n$に対して常に値$1$をとる。

続いて、`DirichletCharacter/Basic.lean` L114–115, L233, L245, L291における誘導・導手・原始指標の定義を、<!--ref:dirichlet-characters#def-37-3|第{n}章 定義 {n}.3-->[第37章 定義 37.3](./ch37-dirichlet-characters-and-l-functions.md#def-37-3)<!--/ref-->および<!--ref:dirichlet-characters#thm-37-2|定理 {n}.2-->[定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref-->と突き合わせよう。

- **L114–115 `FactorsThrough d`**：`d ∣ N`であり、かつ`χ`がレベル変更写像`changeLevel`（法$d$の指標から法$N$への誘導写像）の像に属することを表す。これは<!--ch:dirichlet-characters-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)<!--/ch-->で「$\chi$が法$d$の指標から誘導される（$\chi(n) = \chi_{0, N}(n)\psi(n)$）」と定義したことと一致する。
- **L233, L245 `conductor`**：`FactorsThrough d`を満たす正の約数$d$全体の集合の最小元（下限`sInf`）として`χ.conductor`を定める。`d = N`自身で`FactorsThrough N`が成り立つため集合は空でなく、整列性から最小元が存在し、<!--ref:dirichlet-characters#thm-37-2|第{n}章 定理 {n}.2-->[第37章 定理 37.2](./ch37-dirichlet-characters-and-l-functions.md#thm-37-2)<!--/ref--> (1)で証明した導手$f$と完全に一致する。
- **L291 `IsPrimitive`**：`χ.conductor = N`で定義される。

たとえば法$N = 4$では、主指標`1`（$\chi_{0, 4}$）は`FactorsThrough 1`（同時に$2, 4$でも成立）を満たすから最小元である導手は$1$で非原始であり、$\chi_4(1) = 1,\ \chi_4(3) = -1$（偶数で$0$）は導手$4$で`IsPrimitive`となる。法$N = 6$では$(\mathbb{Z}/6\mathbb{Z})^\times = \{1, 5\}$ゆえ指標自体が$2$つしかなく（`FactorsThrough d`は指標の性質なので1つの指標に複数の$d$で同時に成り立つ）、`FactorsThrough 1`（および$2, 3, 6$）を満たす導手$1$の主指標$\chi_{0, 6}$と、法$3$の非主指標$\chi_3$から誘導されて`FactorsThrough 3`（および$6$）を満たす導手$3$の非主指標の$2$つだけである。したがって法$6$には`IsPrimitive`（導手$6$）な指標が$1$つも存在しない点も<!--ch:dirichlet-characters-->[第37章](./ch37-dirichlet-characters-and-l-functions.md)<!--/ch-->の観察と一致する。

### フルヴィッツゼータによる解析接続の検算

ディリクレ$L$関数の定義も、`LSeries`ではなく解析接続済みの関数として定義されている。`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` L60（`namespace DirichletCharacter`の内部にあり、外部からは`DirichletCharacter.LFunction`と参照される）と`Mathlib/NumberTheory/LSeries/ZMod.lean` L85–86を辿ると、任意の`χ : DirichletCharacter ℂ N`と`s : ℂ`に対して

```lean
noncomputable def LFunction (χ : DirichletCharacter ℂ N) (s : ℂ) : ℂ := ZMod.LFunction χ s
```

と定義され、`ZMod.LFunction`は各剰余類$j \in \mathbb{Z}/N\mathbb{Z}$に対するフルヴィッツゼータ関数`hurwitzZeta`の有限線形結合

$$
N^{-s} \sum_{j \in \mathbb{Z}/N\mathbb{Z}} \chi(j)\,\zeta_{\mathrm{H}}\!\bigl(\mathrm{toAddCircle}(j),\, s\bigr) \tag{59.1}
$$

で与えられる。ここで$\zeta_{\mathrm{H}}(a, s)$は、$\operatorname{Re}(s) > 1$かつ代表$a \in (0, 1]$に対して$\sum_{m=0}^\infty (m + a)^{-s}$と定義されるフルヴィッツゼータ関数の$\mathbb{C} \setminus \{1\}$への有理型解析接続である。とくに$0$類（$j = 0$、`toAddCircle 0 = 0`）では$0^{-s}$を避ける規約により、$a = 1$と同じく**正の整数列**$\sum_{m=1}^\infty m^{-s} = \sum_{m=0}^\infty (m + 1)^{-s}$が使われる。

なぜ式(59.1)が$\operatorname{Re}(s) > 1$でディリクレ級数$\sum_{n=1}^\infty \chi(n)n^{-s}$に一致するのか、法$N$の剰余類への分割を手計算で確かめよう。$\operatorname{Re}(s) > 1$とし、$j \in \mathbb{Z}/N\mathbb{Z}$の代表元として$r \in \{1, 2, \dots, N\}$（とくに$0$類には$r = N$を割り当てる）をとると、`toAddCircle j`に対応する正の実数代表は$\frac{r}{N} \in (0, 1]$であり、正整数列の級数は$\sum_{m=0}^\infty \bigl(m + \frac{r}{N}\bigr)^{-s}$となる。

ここで$N \in \mathbb{N}$と$m + \frac{r}{N} > 0$はともに正の実数であるから、正底の複素べきの指数法則（$N^{-s}\bigl(m + \frac{r}{N}\bigr)^{-s} = (mN + r)^{-s}$）が無条件に成り立つ。しかも各$j$の級数が絶対収束し、和の項数が有限個（$N$個）であるため、有限和と無限和を自由に交換できて

$$
\begin{aligned}
N^{-s} \sum_{j \in \mathbb{Z}/N\mathbb{Z}} \chi(j)\,\zeta_{\mathrm{H}}\!\bigl(\mathrm{toAddCircle}(j),\, s\bigr)
&= \sum_{r=1}^{N} \chi(r) \sum_{m=0}^\infty N^{-s}\left(m + \frac{r}{N}\right)^{-s} \\
&= \sum_{r=1}^{N} \sum_{m=0}^\infty \frac{\chi(mN + r)}{(mN + r)^s} \\
&= \sum_{n=1}^\infty \frac{\chi(n)}{n^s}
\end{aligned}
$$

を得る（任意の正整数$n \in \mathbb{N}$は$1 \le r \le N$と$m \in \mathbb{Z}_{\ge 0}$によって$n = mN + r$とただ$1$通りに表され、周期性より$\chi(mN + r) = \chi(r)$が成り立つ）。$N = 1$では$r = 1$のみが走り、$1^{-s} \cdot \sum_{m=0}^\infty (m + 1)^{-s} = \sum_{n=1}^\infty n^{-s} = \zeta(s)$となる仕組みである。

### 解析接続と微分可能性の周辺補題との照合

`Mathlib/NumberTheory/LSeries/DirichletContinuation.lean` L66–76およびL91–99には、この`DirichletCharacter.LFunction`に対する次の基本定理群が収められている。

- **L66–76 `LFunction_eq_LSeries`**：`1 < s.re`ならば`DirichletCharacter.LFunction χ s = LSeries χ s`（すなわち$\sum_{n=1}^\infty \chi(n)n^{-s}$）。
- **L91–92 `LFunction_modOne_eq`**：法$N = 1$の指標`χ : DirichletCharacter ℂ 1`に対して`χ.LFunction = riemannZeta`（点ごとの値だけでなく関数自体が等しい）。
- **L95–99 `differentiableAt_LFunction`**：`s ≠ 1 ∨ χ ≠ 1`という条件のもとで、`χ.LFunction`は点$s$において複素微分可能（正則）である。

ここで2つの落とし穴を確かめておこう。第1に、`differentiableAt_LFunction`には`χ.IsPrimitive`の仮定がない。つまり`DirichletCharacter.LFunction`は原始指標に限らず**非原始指標に対しても**、非主指標（`χ ≠ 1`）なら$s = 1$を含めた$\mathbb{C}$全体で、主指標（`χ = 1`）なら$\mathbb{C} \setminus \{1\}$全体で正則になる。

第2に、`s ≠ 1 ∨ χ ≠ 1`と`s ≠ 1 ∧ χ ≠ 1`の違いに注意し、論理和と論理積を取り違えてはならない<!--mn:mn-59-5-->。もし誤って論理積で読んでしまうと、主指標`χ = 1`（とくに法$N = 1$の$\zeta(s)$）では`χ ≠ 1`が偽になるため、$\mathbb{C} \setminus \{1\}$上の正則性が一切主張されなくなってしまう。論理和であるからこそ、`χ ≠ 1`（非主指標）なら$s = 1$を除外せず$\mathbb{C}$全域で正則となり、`χ = 1`（主指標）のときにのみ$s \ne 1$を要求するのである。

::: margin mn-59-5 | 論理和と論理積の取り違え | 論理和と論理積を取り違えてはならない
非主指標`χ ≠ 1`では$s = 1$も正則点なので除外する必要がなく、主指標`χ = 1`のときだけ$s = 1$が極になるため除外します。「`χ = 1`かつ`s = 1`の組だけを除外する」こと（$\neg(\chi = 1 \land s = 1)$）は、ド・モルガンの法則によりちょうど論理和`χ ≠ 1 ∨ s ≠ 1`に等しくなります。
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
### 完備化ゼータの対称性と非自明零点 | <!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->・<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref-->
$\xi(s) = \xi(1 - s)$および非自明零点の対称性$\rho \leftrightarrow 1 - \rho$。

### ディリクレGRHの同値条件 | <!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-41-1|定理 {n}.1-->[定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->
一般のディリクレ指標と原始指標・半平面無零点性$\operatorname{Re}(s) > \frac{1}{2}$の同値性。

### 非主指標の非消滅 | <!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->
すべての非主指標$\chi \ne \chi_{0, N}$に対する$L(1, \chi) \ne 0$。

### 主要不等式からのGRH・RHの帰結 | <!--ref:main-inequality#thm-57-3|第{n}章 定理 {n}.3-->[第57章 定理 57.3](./ch57-main-inequality-and-completion.md#thm-57-3)<!--/ref-->・<!--ref:main-inequality#thm-57-4|定理 {n}.4-->[定理 57.4](./ch57-main-inequality-and-completion.md#thm-57-4)<!--/ref-->
補助組$P = (q_0, d)$における$R_{q_0}(u) \le u^{\beta - 1}$から全指標の半平面無零点性を得る結論。

### ゼータ・$L$関数と本書の定義の一致 | <!--ref:lean-verification#thm-59-1|§{n}.2 定理 {n}.1-->[§59.2 定理 59.1](#thm-59-1)<!--/ref-->・<!--ref:lean-verification#thm-59-2|§{n}.3 定理 {n}.2-->[§59.3 定理 59.2](#thm-59-2)<!--/ref-->
`riemannZeta`・`DirichletCharacter.LFunction`と本書の$\zeta(s)$・$L(s, \chi)$の解析接続の一致。
:::

### 命題定義と最終定理の原文照合

Mathlibの土台が確認できたところで、固定版[`[Ser26]`](../references/bibliography.md#bib-ser26)の頂点にあたる2つのファイル、`grh/src/Statements.lean`（比較・監査用の4つの命題定義）と`grh/src/Main.lean`（5つの最終定理）の原文をそのまま並べて照合しよう。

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

1. **第1定理と第2定理**：`riemannHypothesis`と`riemannZeta_eq_zero_re`の右辺はそのまま`riemannHypothesis`である。これは`RiemannHypothesis`（<!--ref:lean-verification#sec-59-2|§{n}.2-->[§59.2](#sec-59-2)<!--/ref-->）と`RiemannZetaZerosOnLine`が、定義を展開すると量化記号`∀`と暗黙・明示の仮定を含め型として完全に一致する（定義的同値である）ため、変換補題を一切挟まず証明項をそのまま渡せるからである。
2. **第3定理`LFunction_ne_zero_of_half_lt_re`**：この定理の証明項は`New.grh`そのものであり、これこそが<!--ref:main-inequality#thm-57-4|第{n}章 定理 {n}.4-->[第57章 定理 57.4](./ch57-main-inequality-and-completion.md#thm-57-4)<!--/ref-->（補助法$q_0 = 18480 q'$と<!--ch:dirichlet-grh-->[第41章](./ch41-gauss-sums-and-dirichlet-grh.md)<!--/ch-->の片側帰着）によって得られた**右半平面$\operatorname{Re}(s) > \frac{1}{2}$の非消滅定理**（ただし主指標$\chi = 1$のときだけ極$s = 1$を除外し、非主指標$\chi \ne 1$では$s = 1$の非消滅も含む形）である。
3. **第4定理と第5定理**：`LFunction_eq_zero_re`は非原始指標を含む**すべての**法$N \ge 1$と**すべての**ディリクレ指標`χ`に対して、臨界帯$0 < \operatorname{Re}(s) < 1$の零点が$\operatorname{Re}(s) = \frac{1}{2}$上にあることを主張する。すると第5定理`LFunction_eq_zero_re_of_isPrimitive`の証明項が`fun N _ χ _ ↦ LFunction_eq_zero_re N χ`と1行で書けている理由が明快になる。

   仮定`χ.IsPrimitive`を無名変数`_`で受け止めて捨て、そのまま主定理を無条件に適用しているだけである<!--mn:mn-59-6-->。原始指標だけの主張が一般の指標の主張の特別な場合に含まれるから、余分な仮定を捨てて直ちに証明が完了する。

   ::: margin mn-59-6 | 仮定を捨ててよい理由 | 無条件に適用しているだけである
   第4定理`LFunction_eq_zero_re`は原始性を仮定せずに全ディリクレ指標に対して成立しているため、原始指標に限定した命題はその系として従います。逆にもし原始指標版だけを先に証明したなら、有限個のオイラー因子が$\operatorname{Re}(s) > 0$で零にならないことを使って非原始指標版を導く手間が掛かります。
   :::

### 関数等式による反射と循環論法の不在

残る最重要のチェックポイントは、`Main.lean`の証明項に現れる`New.zeros_on_line`と`New.zeta_zeros_on_line`が**何を前提にしており、同じ主張を循環させていないか**を確かめることである。固定版`[Ser26]`の`grh/src/New/Main.lean`では、この2つの変換補題がそれぞれL28–42とL47–65に書かれている。その論理構造を手順ごとに読み解こう。

- **`New.zeros_on_line`（`New/Main.lean` L28–42）**
  引数として`DirichletLNonvanishingRightOfHalf`型の証明`hgrh`（すなわち`New.grh`）を受け取り、法$N \ge 1$、指標$\chi$、開帯$0 < \operatorname{Re}(s) < 1$内の点$s$で$L(s, \chi) = 0$と仮定する。まず$(N, \chi, s)$に`hgrh`を適用する（$0 < \operatorname{Re}(s) < 1$より$s \ne 1$が従うため`χ ≠ 1 ∨ s ≠ 1`は満たされる）。すると$\operatorname{Re}(s) > \frac{1}{2}$なら$L(s, \chi) \ne 0$となって矛盾するため、$\operatorname{Re}(s) \le \frac{1}{2}$を得る。

  次に$\chi$を逆指標$\chi^{-1}$へ、複素数$s$を反射点$1 - s$へ移す。`MulChar`では$0^{-1} = 0$ゆえ、非単元では$(\chi^{-1})(n) = 0 = \overline{\chi(n)}$、単元上では値が単位円上にあるため$(\chi^{-1})(n) = \chi(n)^{-1} = \overline{\chi(n)}$となり、$\chi^{-1}$は共役指標$\overline{\chi}$に一致する。

  また`LFunction`の関数等式と共役対称性（<!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (3)の関係$L(s, \chi) = 0 \iff L(1 - s, \overline{\chi}) = 0$、および有限因子$1 - \chi^*(p)p^{-s}$が帯内で非零である性質）により$L(1 - s, \chi^{-1}) = 0$が従う。すると$0 < \operatorname{Re}(1 - s) < 1$ゆえ$1 - s \ne 1$であり、$(N, \chi^{-1}, 1 - s)$に再び`hgrh`を適用して$1 - \operatorname{Re}(s) = \operatorname{Re}(1 - s) \le \frac{1}{2}$、すなわち$\operatorname{Re}(s) \ge \frac{1}{2}$を得る。上下から挟んで$\operatorname{Re}(s) = \frac{1}{2}$が結論される。

- **`New.zeta_zeros_on_line`（`New/Main.lean` L47–65）**
  ここでは`0 < s.re`や`s.re < 1`を前提にせず、単に`riemannZeta s = 0`、$\neg(\exists n \in \mathbb{Z}_{\ge 0},\, s = -2(n + 1))$、および$s \ne 1$だけを仮定する。まず`riemannZeta_zero`（$\zeta(0) = -\frac{1}{2} \ne 0$）より$s \ne 0$であるから、L154の定義式$\zeta(s) = \mathrm{completedRiemannZeta}(s) / \Gamma_{\mathbb{R}}(s)$が使える。

  しかも$s \ne 0$かつ$s \ne -2(n + 1)$より$s \notin 2\mathbb{Z}_{\le 0}$、すなわち$s$は$\Gamma_{\mathbb{R}}(s) = \pi^{-s/2}\Gamma(s/2)$のどの極にも当たらないため、$\Gamma_{\mathbb{R}}(s)$は有理型関数の商の零点にならず（かつ$s = 0$や極の点でのゼロ除算による`a / 0 = 0`も起きず）、`completedRiemannZeta s = 0`が厳密に従う。

  あとは法$N = 1$の指標`1 : DirichletCharacter ℂ 1`に対して`LFunction_modOne_eq`で`LFunction 1 = riemannZeta`を使う。まず$(1, 1, s)$に`hgrh`を適用すると（$s \ne 1$の仮定がある）、$\operatorname{Re}(s) \le \frac{1}{2}$が得られる。次に反射公式`completedRiemannZeta_one_sub`によって$\mathrm{completedRiemannZeta}(1 - s) = \mathrm{completedRiemannZeta}(s) = 0$を得る。

  もし$\operatorname{Re}(s) < \frac{1}{2}$であったなら$\operatorname{Re}(1 - s) > \frac{1}{2} > 0$となるから、$1 - s \ne 0$（よって$\Gamma_{\mathbb{R}}(1 - s) \ne 0$も合わせて$\zeta(1 - s) = 0$）であり、しかも$s \ne 0$より$1 - s \ne 1$も成り立つ。ゆえに$(1, 1, 1 - s)$に`hgrh`を適用して矛盾が生じ、$\operatorname{Re}(s) \ge \frac{1}{2}$が従う。上下を合わせて$\operatorname{Re}(s) = \frac{1}{2}$が導かれる。

注目すべきは、`New.grh`が与えるのは**「$\operatorname{Re}(w) > \frac{1}{2}$に零点がない」という片側（右半平面）の非消滅だけ**であり、それを受け取った`New.zeros_on_line`と`New.zeta_zeros_on_line`が、関数等式という既存の定理によって左側$\operatorname{Re}(s) < \frac{1}{2}$の零点をも右側へ折り返して排除している点である。自分の結論を仮定に混ぜ込む循環論法はどこにも存在しない。

以上の照合を、紙の上の定理としてまとめておこう。

<a id="thm-59-3"></a>
> **定理 59.3（短縮版4命題の数学的同値性と半平面非消滅からの導出）**
> <!--ref:lean-verification#thm-59-1|定理 {n}.1-->[定理 59.1](#thm-59-1)<!--/ref-->および<!--ref:lean-verification#thm-59-2|定理 {n}.2-->[定理 59.2](#thm-59-2)<!--/ref-->により同定された本書の$\zeta(s)$と$L(s, \chi)$のもとで、`Statements.lean`の$4$命題に対して次が成り立つ。
>
> 1. **`RiemannZetaZerosOnLine`とリーマン予想の同値性**
>    `RiemannZetaZerosOnLine`は`RiemannHypothesis`および<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->のリーマン予想と同値である。
> 2. **ディリクレGRH命題群の同値性**
>    `DirichletLNonvanishingRightOfHalf`、`DirichletLZerosOnLine`、および`PrimitiveDirichletLZerosOnLine`はいずれも、<!--ref:dirichlet-grh#def-41-1|第{n}章 定義 {n}.1-->[第41章 定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->のディリクレ$L$関数の一般化リーマン予想（GRH）と同値である。さらに`DirichletLNonvanishingRightOfHalf`と<!--ref:dirichlet-grh#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref--> (3)の差である$s = 1,\ \chi \ne \chi_{0, N}$での非消滅$L(1, \chi) \ne 0$は、<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->で無条件に成立している。
> 3. **循環なき導出構造**
>    `DirichletLNonvanishingRightOfHalf`を仮定すると、既知の関数等式と共役対称性（<!--ref:functional-equation#thm-13-2|第{n}章 定理 {n}.2-->[第13章 定理 13.2](./ch13-functional-equation-and-xi.md#thm-13-2)<!--/ref-->、<!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (3)）のみを用いて、`DirichletLZerosOnLine`、`PrimitiveDirichletLZerosOnLine`、および`RiemannZetaZerosOnLine`（したがって`RiemannHypothesis`）が循環なく導かれる。

**証明.** **(1)** `RiemannZetaZerosOnLine`は`RiemannHypothesis`の定義そのものを同じ型の量化順序と仮定で書き直した命題であるから、<!--ref:lean-verification#thm-59-1|定理 {n}.1-->[定理 59.1](#thm-59-1)<!--/ref--> (2)により<!--ref:zeros#def-16-3|第{n}章 定義 {n}.3-->[第16章 定義 16.3](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#def-16-3)<!--/ref-->と同値である。

**(2)** ディリクレGRH（<!--ref:dirichlet-grh#def-41-1|第{n}章 定義 {n}.1-->[第41章 定義 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#def-41-1)<!--/ref-->）は、<!--ref:dirichlet-grh#prop-41-1|命題 {n}.1-->[命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (3)よりすべての$N \in \mathbb{N}$、すべての$\chi \bmod N$、および臨界帯$0 < \operatorname{Re}(s) < 1$内のすべての零点$s$で$\operatorname{Re}(s) = \frac{1}{2}$が成り立つことと同値であるから、まず`DirichletLZerosOnLine`がディリクレGRHと同値になる。

また<!--ref:dirichlet-grh#thm-41-1|第{n}章 定理 {n}.1-->[第41章 定理 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#thm-41-1)<!--/ref-->の(1) $\iff$ (2)は、まさに原始指標のみに制限した命題`PrimitiveDirichletLZerosOnLine`との同値性にほかならない（`IsPrimitive`の条件は導手$f = N$と一致する）。さらに同定理の(1) $\iff$ (3)は「$\operatorname{Re}(s) > \frac{1}{2}$かつ$s \ne 1$で$L(s, \chi) \ne 0$」という命題との同値性を述べている。

`DirichletLNonvanishingRightOfHalf`の仮定は`χ ≠ 1 ∨ s ≠ 1`であるから、主指標$\chi = \chi_{0, N}$に対しては$s \ne 1$と一致し、非主指標$\chi \ne \chi_{0, N}$に対しては同定理 (3)の条件に$s = 1$での主張$L(1, \chi) \ne 0$だけを追加したものになる。ところが<!--ref:primes-in-progressions#prop-39-1|第{n}章 命題 {n}.1-->[第39章 命題 39.1](./ch39-nonvanishing-l1-and-dirichlet-theorem.md#prop-39-1)<!--/ref-->によりすべての非主指標で$L(1, \chi) \ne 0$が無条件に成り立つため、`DirichletLNonvanishingRightOfHalf`もディリクレGRHと同値である。

**(3)** `DirichletLNonvanishingRightOfHalf`を仮定する。任意の$N \in \mathbb{N}$、$\chi \bmod N$、および$0 < \operatorname{Re}(s) < 1$で$L(s, \chi) = 0$を満たす$s$をとる。$0 < \operatorname{Re}(s) < 1$より$s \ne 1$ゆえ、仮定から$\operatorname{Re}(s) \le \frac{1}{2}$を得る。

一方、$\chi$を誘導する原始指標$\chi^* \bmod f$（$f \mid N$）について<!--ref:dirichlet-grh#prop-41-1|第{n}章 命題 {n}.1-->[第41章 命題 41.1](./ch41-gauss-sums-and-dirichlet-grh.md#prop-41-1)<!--/ref--> (3)を適用すれば、$L(s, \chi^*) = 0$より$L(1 - s, \overline{\chi^*}) = 0$、さらに$\overline{\chi} \bmod N$の誘導元は$\overline{\chi^*} \bmod f$かつ$0 < \operatorname{Re}(1 - s) < 1$ゆえ$L(1 - s, \overline{\chi}) = 0$となる（ここで$\overline{\chi}$が`MulChar`の逆指標$\chi^{-1}$に一致する）。$1 - s \ne 1$に仮定を再適用すると$\operatorname{Re}(1 - s) \le \frac{1}{2}$すなわち$\operatorname{Re}(s) \ge \frac{1}{2}$を得て、$\operatorname{Re}(s) = \frac{1}{2}$（`DirichletLZerosOnLine`）およびその特別場合である`PrimitiveDirichletLZerosOnLine`が従う。

最後に$\zeta(s)$の非自明零点$s$（$\zeta(s) = 0$、$s \notin \{-2k : k \in \mathbb{N}\}$、$s \ne 1$）をとる。<!--ref:zeros#thm-16-1|第{n}章 定理 {n}.1-->[第16章 定理 16.1](./ch16-critical-strip-zeros-and-riemann-hypothesis.md#thm-16-1)<!--/ref--> (1)(2)より$0 \le \operatorname{Re}(s) \le 1$であり、$\xi(s) = 0$かつ$\xi(1 - s) = \xi(s) = 0$である（ここで$\zeta(0) = -\frac{1}{2} \ne 0$より$s \ne 0$、したがって$1 - s \ne 1$も成り立つ）。

法$N = 1$の指標$\chi_{0, 1}$で$L(w, \chi_{0, 1}) = \zeta(w)$を適用すると、$s \ne 1$に対する仮定から$\operatorname{Re}(s) \le \frac{1}{2}$、また$1 - s$の非自明零点性と$1 - s \ne 1$に対する仮定から$\operatorname{Re}(1 - s) \le \frac{1}{2}$すなわち$\operatorname{Re}(s) \ge \frac{1}{2}$が得られ、$\operatorname{Re}(s) = \frac{1}{2}$（`RiemannZetaZerosOnLine`）が従う。$\blacksquare$

本章で成し遂げた監査を正確に仕分けよう。私たちは`Main.lean`の5定理と`Statements.lean`の4命題が、全関数化の規約のもとでもすり替えのない**本物のリーマン予想およびディリクレGRH**と同値であることを、Mathlibの定義と定理群を1行ずつ辿って証明した。

しかし、**命題の型（看板）が正しいことと、その内部の証明`New.grh`が本当に無条件で通っていることの検査は別問題**である。たとえば証明の途中に未証明の仮定`sorry`が紛れ込んでいないか、標準外の公理が追加されていないか、さらに型検査器自身のバグがないかを確かめるにはどうすればよいか。次章（<!--ch:verification-stages-->[第60章](../outline.md#ch-verification-stages)<!--/ch-->）では、信頼計算基盤（TCB）の切り分け、公理監査`#print axioms`、独立チェッカーによる再検算、そして公開検証の6段階へと踏み込む。

---

<a id="sec-59-5"></a>
## §59.5 演習問題

---

<a id="col-59-01"></a>
::: info 章末余白コラム：統一数学ライブラリMathlibと定義監査の役割
1970年代以降の計算機による証明検証は、長いあいだ「個別の定理のために必要な定義だけをその場で書き起こす」流儀を採ることが多かった。しかし、定理の証明者が目標とする関数や述語まで独自に定義してしまうと、外部の人間にとって「その独自定義が本当に通常の数学の言葉と一致しているのか」を読み解く負担が証明本文を読むのと同じほど重くなってしまう。

この構造を変えたのが、Leanにおける**統一数学ライブラリMathlib**の設計である。2020年の論文[`[Mathlib20]`](../references/bibliography.md#bib-mathlib20)にまとめられている通り、Lean 3時代からのMathlibは、型クラスを用いて群・環・体・位相空間・測度空間といった抽象構造を単一の階層に統合し、初等整数論から複素解析、数論的$L$関数までをすべて**同じ定義の土台**の上で共有する方針を貫いた。本書が参照するLean 4版（[`[Mathlib435]`](../references/bibliography.md#bib-mathlib435)）の`riemannZeta`や`RiemannHypothesis`、`DirichletCharacter.LFunction`も、この統一ライブラリの一角に組み込まれている。

統一ライブラリ上の既存の定義を最終定理の目標に据えることの最大の利点は、**周辺の既知定理群を通じた定義監査**が可能になる点にある。たとえば`riemannZeta`が本物のゼータ関数であることは、1行の定義式を眺めるだけでなく、`zeta_eq_tsum_one_div_nat_cpow`（絶対収束域の一致）と`differentiableAt_riemannZeta`（$\mathbb{C} \setminus \{1\}$上の正則性）という既存の定理を一致の定理で突き合わせるだけで直ちに保証された。これは解析接続の具体的な実装がハンケル積分であろうとフルヴィッツゼータ経由であろうと揺るがない監査手法である。

2026年11月20日に公開された**レヴェント・アルポゲ**（Levent Alpöge）らの原版形式証明[`[Alp26]`](../references/bibliography.md#bib-alp26)に続き、11月25日に公開されたサーナウらの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)では、比較用の命題定義を収めた`Statements.lean`が`import Mathlib`のみに依存する独立モジュールとして切り出されている（公開検証ログは[`[LeanFRO26]`](../references/bibliography.md#bib-leanfro26)および[`[Sut26]`](../references/bibliography.md#bib-sut26)に記録されている）。本編の巨大証明を一切読み込まずに命題の定義だけを切り離して監査できるこの構造が、次章で見る独立チェッカーと命題照合の前提を支えているのである。
:::
