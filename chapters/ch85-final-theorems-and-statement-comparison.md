# 第<!--chnum:final-theorems-statement-comparison-->85<!--/chnum-->章 最終5定理の非循環導出と命題照合——課題モジュール分離と検証3条件の健全性

<!--ch:final-theorems-statement-comparison-->[第85章](./ch85-final-theorems-and-statement-comparison.md)<!--/ch-->で私たちは、**ルーク・サーナウ**（Luke Sernau）の短縮・再構成版[`[Ser26]`](../references/bibliography.md#bib-ser26)（読みやすい版`grh`、2026年11月25日公開）にある命題定義ファイル`grh/src/Statements.lean`と最終定理ファイル`grh/src/Main.lean`を読み解き、そこに書かれた`RiemannHypothesis`やディリクレ$L$関数の無零点命題の型が、本書の<!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->および<!--ref:dirichlet-grh#thm-50-1|第{n}章 §{n}.2 定理 {n}.1-->[第50章 §50.2 定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->の命題と整合することを確かめた。ところが同じ配布ツリーの$1$つ上の階層にある課題ファイル`grh/Challenge.lean`を開くと、同じ`riemannHypothesis`をはじめとする$5$個の定理すべてに、証明を省略する`by sorry`が置かれているのに出会う。短縮版の`Challenge.lean`にある$5$個の`sorry`は照合用の問題の穴であり、解答の依存公理は別に調べる。

なぜ問題用紙の側に`sorry`を残してよいのか、そして「証明を機械で検査する」という営みは何を保証して何を保証しないのか。この問いに答えるには、まず**証明検査**（ある環境$\Gamma$の中で証明項$T$が型$P$をもつという推論$\Gamma \vdash T : P$を確かめること）、**公理制限**（$T$と$P$の依存公理が許可範囲に収まること）、および**命題照合**（その$P$が外部に固定された目標命題$P_0$と基準環境のもとで整合すること）の$3$つを切り分ける必要がある。なぜなら型検査器だけでは「どのファイルがどの公理を仮定しているか」「同じ定理名に弱い中身が差し替えられていないか」を見分けられないからである。

本章の目標は、Lean 4のカーネルと**信頼計算基盤**（TCB：trusted computing base）の仕組みから始めて、依存公理のグラフと標準$3$公理、独立チェッカーによる検算記録の読み方、そして形式検証と人間の数学的理解・学術的評価を区別する**公開検証の6段階**を筋道立てて整理することにある。最後には冒頭の問いへ戻り、さらに短縮版の検算報告にも現れるシェーンフェルトの条件付き明示評価を通じて、次章（<!--ch:unconditional-consequences-->[第87章](./ch87-consequences-for-primes.md)<!--/ch-->）の具体的な数論的帰結へ橋を架ける。

---

<a id="sec-85-1"></a>
## §85.1 短縮版の4命題と5つの最終定理の原文照合

::: prereq
### 完備化ゼータの対称性とリーマン予想 | <!--ref:functional-equation#thm-14-2|第{n}章 §{n}.2 定理 {n}.2-->[第14章 §14.2 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->・<!--ref:zeros#thm-17-1|第{n}章 §{n}.1 定理 {n}.1-->[第17章 §17.1 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref-->・<!--ref:zeros#def-17-3|§{n}.5 定義 {n}.3-->[§17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->
$\xi(s) = \xi(1 - s)$、非自明零点の閉じ込めと対称性$\rho \leftrightarrow 1 - \rho$、およびリーマン予想の定式化。

### 非主指標の$s = 1$での非消滅 | <!--ref:l1-nonvanishing#prop-46-1|第{n}章 §{n}.3 命題 {n}.1-->[第46章 §46.3 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->
すべての非主指標$\chi \ne \chi_{0, N}$に対する$L(1, \chi) \ne 0$。

### ディリクレ$L$関数の零点配置とGRHの同値条件 | <!--ref:dirichlet-grh#prop-50-1|第{n}章 §{n}.1 命題 {n}.1-->[第50章 §50.1 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->・<!--ref:dirichlet-grh#def-50-1|定義 {n}.1-->[定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->・<!--ref:dirichlet-grh#thm-50-1|定理 {n}.1-->[定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->
一般の指標と原始指標の有限オイラー因子関係・零点配置・共役対称性、および半平面無零点性$\operatorname{Re}(s) > \frac{1}{2}$との同値性。

### 主要不等式からの半平面非消滅の帰結 | <!--ref:grh-rh-completion#thm-81-2|第{n}章 §{n}.3 定理 {n}.2-->[第81章 §81.3 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->
補助組$P = (q_0, d)$における片側評価から全ディリクレ指標の右半平面非消滅を得る帰結。

### ゼータ・$L$関数と本書の定義の一致 | <!--ref:lean-verification#thm-84-1|第{n}章 §{n}.2 定理 {n}.1-->[第84章 §84.2 定理 84.1](./ch84-lean-formal-verification.md#thm-84-1)<!--/ref-->・<!--ref:lean-verification#thm-84-2|§{n}.3 定理 {n}.2-->[§84.3 定理 84.2](./ch84-lean-formal-verification.md#thm-84-2)<!--/ref-->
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

1. **第1定理と第2定理**：第1定理`riemannHypothesis`の右辺は変換補題を適用した`New.zeta_zeros_on_line New.grh`であり、第2定理`riemannZeta_eq_zero_re`の右辺だけが`riemannHypothesis`である。これは`RiemannHypothesis`（<!--ref:lean-verification#sec-84-2|第{n}章 §{n}.2-->[第84章 §84.2](./ch84-lean-formal-verification.md#sec-84-2)<!--/ref-->）と`RiemannZetaZerosOnLine`が、定義を展開すると量化記号`∀`と暗黙・明示の仮定を含め型として一致する（定義的同値である）ため、第2定理では変換補題を挟まず`riemannHypothesis`をそのまま証明項として渡せるからである。
2. **第3定理`LFunction_ne_zero_of_half_lt_re`**：この定理の証明項は`New.grh`そのものであり、**右半平面$\operatorname{Re}(s) > \frac{1}{2}$の非消滅定理**（ただし主指標$\chi = 1$のときだけ極$s = 1$を除外し、非主指標$\chi \ne 1$では$s = 1$の非消滅も含む形）を与える。本書では文献の諸結果を用いて<!--ref:grh-rh-completion#thm-81-2|第{n}章 定理 {n}.2-->[第81章 定理 81.2](./ch81-two-scale-interpolation-and-grh-completion.md#thm-81-2)<!--/ref-->で臨界帯内の零点に関するディリクレGRHを導いたが、これを`DirichletLNonvanishingRightOfHalf`の右半平面非消滅へ読み替えるには、<!--ref:dirichlet-grh#thm-50-1|第{n}章 定理 {n}.1-->[第50章 定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref--> (3)と、非主指標の$s = 1$における<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->も併せて用いる。
3. **第4定理と第5定理**：`LFunction_eq_zero_re`は非原始指標を含む**すべての**法$N \ge 1$と**すべての**ディリクレ指標`χ`に対して、臨界帯$0 < \operatorname{Re}(s) < 1$の零点が$\operatorname{Re}(s) = \frac{1}{2}$上にあることを主張する。すると第5定理`LFunction_eq_zero_re_of_isPrimitive`の証明項`fun N _ χ _ ↦ LFunction_eq_zero_re N χ`の意味が明快になる。

   無名関数の引数のうち先の`_`は型クラス引数`[NeZero N]`（`LFunction_eq_zero_re N χ`への適用時に型クラス推論で自動補完される）を受け取り、後の`_`は原始性の仮定`χ.IsPrimitive`を受け取る。つまり原始性の仮定を使わず捨てて第4定理をそのまま適用している<!--mn:mn-85-1-->だけである。原始指標だけの主張が一般の指標の主張の特別な場合に含まれるから、余分な仮定を捨てて直ちに証明が完了する。

   ::: margin mn-85-1 | 仮定を捨ててよい理由 | 原始性の仮定を使わず捨てて第4定理をそのまま適用している
   第4定理`LFunction_eq_zero_re`は原始性を仮定せずに全ディリクレ指標に対して成立しているため、原始指標に限定した命題はその系として従います。逆にもし原始指標版だけを先に証明したなら、有限個のオイラー因子が$\operatorname{Re}(s) > 0$で零にならないことを使って非原始指標版を導く手間が掛かります。
   :::

---

<a id="sec-85-2"></a>
## §85.2 関数等式による反射と循環論法の不在

残る最重要のチェックポイントは、`Main.lean`の証明項に現れる`New.zeros_on_line`と`New.zeta_zeros_on_line`が**何を前提にしており、同じ主張を循環させていないか**を確かめることである。固定版[`[Ser26]`](../references/bibliography.md#bib-ser26)の`grh/src/New/Main.lean`では、L21–23で`variable (h : DirichletLNonvanishingRightOfHalf)`および`include h`が宣言されているため、L28–42の`New.zeros_on_line`とL47–65の`New.zeta_zeros_on_line`の双方に先頭の仮引数`h`が加わり、`Main.lean`でそこに`New.grh`が渡される仕組みになっている。以下では後の定理85.1(3)の紙の上での証明とは区別し、**実際の`New/Main.lean`が辿る手順**をそのまま追おう。

- **`New.zeros_on_line`（`New/Main.lean` L28–42）**
  仮引数`h : DirichletLNonvanishingRightOfHalf`のもとで、法$N \ge 1$、指標$\chi$、開帯$0 < \operatorname{Re}(s) < 1$内の点$s$で`DirichletCharacter.LFunction χ s = 0`を仮定する。この帯域条件から`s ≠ 1`かつ`1 - s ≠ 1`が従う。また正の実部に対する`Gammaℝ_ne_zero_of_re_pos`からガンマ因子が零にならないこと（`gammaFactor ≠ 0`）が分かるため、Mathlibの関数等式補題`gammaFactor_eq_zero_or_LFunction_one_sub_eq_zero`を適用して逆指標`χ⁻¹`の反射点での零点`DirichletCharacter.LFunction χ⁻¹ (1 - s) = 0`へ移す（紙の上では、`MulChar`の$0^{-1} = 0$による$\chi^{-1} = \overline{\chi}$と<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1), (3)の対応にあたる）。そのあとで仮定`h`を$(N, \chi, s)$と$(N, \chi^{-1}, 1 - s)$に**2回**適用して$\operatorname{Re}(s) \le \frac{1}{2}$および$\operatorname{Re}(1 - s) \le \frac{1}{2}$を得て、$\operatorname{Re}(s) = \frac{1}{2}$を挟み出す。

- **`New.zeta_zeros_on_line`（`New/Main.lean` L47–65）**
  仮引数`h : DirichletLNonvanishingRightOfHalf`のもとで、`0 < s.re`や`s.re < 1`は仮定せず、単に`riemannZeta s = 0`、`¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)`、`s ≠ 1`だけを仮定する。まず`riemannZeta_zero`（$\zeta(0) = -\frac{1}{2} \ne 0$）より`s ≠ 0`が得られ、`RiemannZeta.lean` L154の`riemannZeta_def_of_ne_zero`（`riemannZeta s = completedRiemannZeta s / Gammaℝ s`）が使える。次に`s ≠ 0`と負の偶数の除外仮定から`Deligne.lean` L76の`Gammaℝ_eq_zero_iff`により`Gammaℝ s ≠ 0`が従うため、商`riemannZeta s = 0`から`completedRiemannZeta s = 0`が得られる。

  続いて反射公式`completedRiemannZeta_one_sub`によって`completedRiemannZeta (1 - s) = 0`となり、`s ≠ 1`より`1 - s ≠ 0`であるから再び`riemannZeta_def_of_ne_zero`で定義式に戻せる。ここで全関数除算では**$0$を何で割っても$0$（`0 / x = 0`）**になるため、反射先での`Gammaℝ (1 - s) ≠ 0`の仮定や$\operatorname{Re}(s) < \frac{1}{2}$の仮定すら不要なまま直ちに`riemannZeta (1 - s) = 0`が従う（L57–59）。最後に`LFunction_modOne_eq`で法$N = 1$の`LFunction 1`へ書き換え、`s ≠ 1`および`1 - s ≠ 1`（`s ≠ 0`より）のもとで仮定`h`を$(1, 1, s)$と$(1, 1, 1 - s)$に**2回**適用して、$\operatorname{Re}(s) \le \frac{1}{2}$と$\operatorname{Re}(1 - s) \le \frac{1}{2}$から$\operatorname{Re}(s) = \frac{1}{2}$を結論する。

注目すべきは、変換補題の仮定`h : DirichletLNonvanishingRightOfHalf`（`Main.lean`で`New.grh`が渡される）が表しているのが**「主指標$\chi = 1$での$w = 1$を除けば$\operatorname{Re}(w) > \frac{1}{2}$に零点がない」という片側（右半平面）の非消滅だけ**であり、それを受け取った`New.zeros_on_line`と`New.zeta_zeros_on_line`が、関数等式によって左側$\operatorname{Re}(s) < \frac{1}{2}$の零点をも右側へ折り返して排除している点である。少なくともこの2つの変換補題の使い方および`Main.lean`における`New.grh`からの導出部分については、結論を仮定に混ぜ込む循環論法は存在しない。

以上の照合を、紙の上の定理としてまとめておこう。

<a id="thm-85-1"></a>
> **定理 85.1（各命題と本書の定式化の照合、半平面非消滅からの帰結）**
> <!--ref:lean-verification#thm-84-1|第{n}章 定理 {n}.1-->[第84章 定理 84.1](./ch84-lean-formal-verification.md#thm-84-1)<!--/ref-->および<!--ref:lean-verification#thm-84-2|定理 {n}.2-->[定理 84.2](./ch84-lean-formal-verification.md#thm-84-2)<!--/ref-->により同定された本書の$\zeta(s)$と$L(s, \chi)$のもとで、`Statements.lean`の$4$命題に対して次が成り立つ。
>
> 1. **`RiemannZetaZerosOnLine`とリーマン予想の同値性**
>    `RiemannZetaZerosOnLine`は`RiemannHypothesis`および<!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->のリーマン予想（法$N = 1$のディリクレGRH）と同値である。
> 2. **ディリクレGRHの3表現と本書のGRHとの同値性**
>    `DirichletLNonvanishingRightOfHalf`、`DirichletLZerosOnLine`、および`PrimitiveDirichletLZerosOnLine`の3つの表現は互いに同値であり、いずれも<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->のディリクレ$L$関数の一般化リーマン予想（GRH）と同値である（とくにこれらから法$N = 1$のリーマン予想が従う）。さらに`DirichletLNonvanishingRightOfHalf`と<!--ref:dirichlet-grh#thm-50-1|第{n}章 定理 {n}.1-->[第50章 定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref--> (3)の差である$s = 1,\ \chi \ne \chi_{0, N}$での非消滅$L(1, \chi) \ne 0$は、<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->で無条件に成立している。
> 3. **循環なき導出構造**
>    `DirichletLNonvanishingRightOfHalf`を仮定すると、<!--ref:lean-verification#thm-84-1|第{n}章 定理 {n}.1-->[第84章 定理 84.1](./ch84-lean-formal-verification.md#thm-84-1)<!--/ref-->・<!--ref:lean-verification#thm-84-2|定理 {n}.2-->[定理 84.2](./ch84-lean-formal-verification.md#thm-84-2)<!--/ref-->による関数の同定（法$N = 1$の$L(s, \chi_{0, 1}) = \zeta(s)$を含む）、関数等式と共役対称性、誘導指標の有限因子関係、および非自明零点の対称性（<!--ref:functional-equation#thm-14-2|第{n}章 定理 {n}.2-->[第14章 定理 14.2](./ch14-functional-equation-and-xi.md#thm-14-2)<!--/ref-->、<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (1)〜(3)、<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1), (3)）を用いて、`DirichletLZerosOnLine`、`PrimitiveDirichletLZerosOnLine`、および`RiemannZetaZerosOnLine`（したがって`RiemannHypothesis`）が循環なく導かれる。

**証明.** **(1)** `RiemannZetaZerosOnLine`は`RiemannHypothesis`の定義そのものを同じ型の量化順序と仮定で書き直した命題であるから、<!--ref:lean-verification#thm-84-1|第{n}章 定理 {n}.1-->[第84章 定理 84.1](./ch84-lean-formal-verification.md#thm-84-1)<!--/ref--> (2)により<!--ref:zeros#def-17-3|第{n}章 定義 {n}.3-->[第17章 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->と同値である。

**(2)** ディリクレGRH（<!--ref:dirichlet-grh#def-50-1|第{n}章 定義 {n}.1-->[第50章 定義 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#def-50-1)<!--/ref-->）は、<!--ref:dirichlet-grh#prop-50-1|命題 {n}.1-->[命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (3)よりすべての$N \in \mathbb{N}$、すべての$\chi \bmod N$、および臨界帯$0 < \operatorname{Re}(s) < 1$内のすべての零点$s$で$\operatorname{Re}(s) = \frac{1}{2}$が成り立つことと同値であるから、まず`DirichletLZerosOnLine`がディリクレGRHと同値になる。

また<!--ref:dirichlet-grh#thm-50-1|第{n}章 定理 {n}.1-->[第50章 定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->の(1) $\iff$ (2)は、原始指標のみに制限した命題`PrimitiveDirichletLZerosOnLine`との同値性にほかならない（`IsPrimitive`の条件は導手$f = N$と一致する）。さらに同定理の(1) $\iff$ (3)は「$\operatorname{Re}(s) > \frac{1}{2}$かつ$s \ne 1$で$L(s, \chi) \ne 0$」という命題との同値性を述べている。

`DirichletLNonvanishingRightOfHalf`の仮定は`χ ≠ 1 ∨ s ≠ 1`であるから、主指標$\chi = \chi_{0, N}$に対しては$s \ne 1$と一致し、非主指標$\chi \ne \chi_{0, N}$に対しては同定理 (3)の条件に$s = 1$での主張$L(1, \chi) \ne 0$だけを追加したものになる。ところが<!--ref:l1-nonvanishing#prop-46-1|第{n}章 命題 {n}.1-->[第46章 命題 46.1](./ch46-nonvanishing-of-dirichlet-l-at-one.md#prop-46-1)<!--/ref-->によりすべての非主指標で$L(1, \chi) \ne 0$が無条件に成り立つため、`DirichletLNonvanishingRightOfHalf`もディリクレGRHと同値である。

**(3)** `DirichletLNonvanishingRightOfHalf`を仮定する。任意の$N \in \mathbb{N}$、$\chi \bmod N$、および$0 < \operatorname{Re}(s) < 1$で$L(s, \chi) = 0$を満たす$s$をとる。$0 < \operatorname{Re}(s) < 1$より$s \ne 1$ゆえ、仮定から$\operatorname{Re}(s) \le \frac{1}{2}$を得る。

一方、$\chi$を誘導する原始指標$\chi^* \bmod f$（$f \mid N$）と有限オイラー因子関係（<!--ref:dirichlet-grh#prop-50-1|第{n}章 命題 {n}.1-->[第50章 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref--> (1), (3)）を用いれば、帯域$0 < \operatorname{Re}(w) < 1$では有限因子が非零であるため$L(s, \chi^*) = 0$が従い、関数等式と共役対称性から$L(1 - s, \overline{\chi^*}) = 0$、さらに$\overline{\chi} \bmod N$の誘導元は$\overline{\chi^*} \bmod f$かつ$0 < \operatorname{Re}(1 - s) < 1$ゆえ$L(1 - s, \overline{\chi}) = 0$となる（ここで$\overline{\chi}$が`MulChar`の逆指標$\chi^{-1}$に一致する）。$1 - s \ne 1$に仮定を再適用すると$\operatorname{Re}(1 - s) \le \frac{1}{2}$すなわち$\operatorname{Re}(s) \ge \frac{1}{2}$を得て、$\operatorname{Re}(s) = \frac{1}{2}$（`DirichletLZerosOnLine`）およびその特別な場合である`PrimitiveDirichletLZerosOnLine`が従う。

最後に$\zeta(s)$の非自明零点$s$（$\zeta(s) = 0$、$s \notin \{-2k : k \in \mathbb{N}\}$、$s \ne 1$）をとる。<!--ref:zeros#thm-17-1|第{n}章 定理 {n}.1-->[第17章 定理 17.1](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#thm-17-1)<!--/ref--> (1)〜(3)より$0 \le \operatorname{Re}(s) \le 1$、$\xi(s) = 0$、および$\xi(1 - s) = \xi(s) = 0$であり、さらに$s \ne 0$（$\zeta(0) = -\frac{1}{2} \ne 0$）ゆえ$1 - s \ne 1$かつ$1 - s$も$\zeta$の非自明零点（とくに$\zeta(1 - s) = 0$）となる。

<!--ref:lean-verification#thm-84-1|第{n}章 定理 {n}.1-->[第84章 定理 84.1](./ch84-lean-formal-verification.md#thm-84-1)<!--/ref-->・<!--ref:lean-verification#thm-84-2|定理 {n}.2-->[定理 84.2](./ch84-lean-formal-verification.md#thm-84-2)<!--/ref-->のもとで法$N = 1$の指標$\chi_{0, 1}$に対する$L(w, \chi_{0, 1}) = \zeta(w)$（$w \ne 1$）を適用すると、$s \ne 1$に対する仮定から$\operatorname{Re}(s) \le \frac{1}{2}$、また$1 - s \ne 1$に対する仮定から$\operatorname{Re}(1 - s) \le \frac{1}{2}$すなわち$\operatorname{Re}(s) \ge \frac{1}{2}$が得られ、$\operatorname{Re}(s) = \frac{1}{2}$（`RiemannZetaZerosOnLine`）が従う。$\blacksquare$

以上により、全関数化の規約のもとでもMathlibの`riemannZeta`と`DirichletCharacter.LFunction`がそれぞれの正則領域上で本書の$\zeta(s)$・$L(s, \chi)$と一致し、`Statements.lean`の4命題と`Main.lean`の5定理の文面が本書のリーマン予想（法$N = 1$）およびディリクレGRHと同値であること、さらに`New.grh`から他の最終定理が循環なく導かれることを紙の上で確かめた。

しかし、**命題の型（看板）が正しいことと、その内部の証明`New.grh`が本当に無条件で通っていることの検査は別問題**である。たとえば証明の途中に未証明の仮定`sorry`が紛れ込んでいないか、標準外の公理が追加されていないか、さらに型検査器自身のバグがないかを確かめるにはどうすればよいか。次章（<!--ch:verification-stages-->[第86章](./ch86-verification-stages.md)<!--/ch-->）では、信頼計算基盤（TCB）の切り分け、公理監査`#print axioms`、独立チェッカーによる再検算、そして公開検証の6段階へと踏み込む。

---

<a id="sec-85-3"></a>
## §85.3 五つの未証明宣言の謎——課題と解答の分離と命題照合

::: prereq
### 素数無限性の定式化 | <!--ref:preface#thm-1-1|{label} §{n}.1 定理 {n}.1-->[第1章 §1.1 定理 1.1](./ch01-preface.md#thm-1-1)<!--/ref-->・<!--ref:lean-verification#prop-84-1|第{n}章 命題 {n}.1-->[第84章 命題 84.1](./ch84-lean-formal-verification.md#prop-84-1)<!--/ref-->
素数が無数に存在することについての、紙の上の$2$つの定式化（有限部分集合の外に素数が存在することと、任意の下界以上の素数が存在すること）の同値性。

### リーマン予想と形式定義の同値性 | <!--ref:zeros#def-17-3|第{n}章 §{n}.5 定義 {n}.3-->[第17章 §17.5 定義 17.3](./ch17-critical-strip-zeros-and-riemann-hypothesis.md#def-17-3)<!--/ref-->・<!--ref:lean-verification#thm-84-1|第{n}章 定理 {n}.1-->[第84章 定理 84.1](./ch84-lean-formal-verification.md#thm-84-1)<!--/ref-->
非自明零点が$\operatorname{Re}(\rho) = \frac{1}{2}$上にあるという定義と、Mathlibの`RiemannHypothesis`との同値性。

### ディリクレ$L$関数の全域接続との一致 | <!--ref:dirichlet-grh#prop-50-1|第{n}章 §{n}.1 命題 {n}.1-->[第50章 §50.1 命題 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#prop-50-1)<!--/ref-->・<!--ref:lean-verification#thm-84-2|第{n}章 定理 {n}.2-->[第84章 定理 84.2](./ch84-lean-formal-verification.md#thm-84-2)<!--/ref-->
一般のディリクレ指標に対する$L(s, \chi)$の解析接続および零点配置と、Mathlibの`LFunction`との一致。

### ディリクレGRHの同値表現 | <!--ref:dirichlet-grh#thm-50-1|第{n}章 §{n}.2 定理 {n}.1-->[第50章 §50.2 定理 50.1](./ch50-gauss-sums-and-dirichlet-grh.md#thm-50-1)<!--/ref-->・<!--ref:final-theorems-statement-comparison#thm-85-1|第{n}章 定理 {n}.1-->[第85章 定理 85.1](#thm-85-1)<!--/ref-->
ディリクレGRHの$3$つの表現の同値性と、法$1$の場合としてリーマン予想が含まれること。
:::

### 課題モジュールと解答モジュールの実際の構造

まず、サーナウの短縮版[`[Ser26]`](../references/bibliography.md#bib-ser26)（読みやすい版`grh`、コミット`72fead10`、2026年11月25日公開）におけるファイル配置の事実を確かめよう。命題の型定義を収めた`grh/src/Statements.lean`は`import Mathlib`のみを先頭に持ち、前章（<!--ch:final-theorems-statement-comparison-->[第85章](./ch85-final-theorems-and-statement-comparison.md)<!--/ch-->）で照合した$4$つの補助命題など、問題文となる定義を標準ライブラリの上だけに置く。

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

ここで重要なのは、`Main`側が課題側の証明省略宣言を読み込まない<!--mn:mn-85-2-->という構造である。`Challenge.lean`は「この型を証明せよ」という問題用紙の役割を担い、解答側のコードが勝手な定義へすり替わっていないかを外部から機械的に突き合わせるための基準として分離されている。

::: margin mn-85-2 | 比較用の型と本体の分離 | 課題側の証明省略宣言を読み込まない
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

第$1$に、定理名の文字列だけを合わせて**命題の型を緩めた仮想例**を考える。<!--ref:lean-verification#sec-84-1|第{n}章 §{n}.1-->[第84章 §84.1](./ch84-lean-formal-verification.md#sec-84-1)<!--/ref-->で確認した通り、本書の自然数$\mathbb{N} = \{1, 2, \dots\}$と異なり、Leanの`ℕ`は$0$を含む非負整数$\mathbb{Z}_{\ge 0} = \{0, 1, 2, \dots\}$を表す。そこで<!--ref:preface#thm-1-1|{label} 定理 {n}.1-->[第1章 定理 1.1](./ch01-preface.md#thm-1-1)<!--/ref-->と同値な素数の無限性は、<!--ref:lean-verification#prop-84-1|第{n}章 命題 {n}.1-->[第84章 命題 84.1](./ch84-lean-formal-verification.md#prop-84-1)<!--/ref-->のように$\forall n \in \mathbb{Z}_{\ge 0},\ \exists p \in \mathbb{Z}_{\ge 0},\ n \le p \land \operatorname{Prime}(p)$と書かれる。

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
  同一環境内のLeanのカーネルは、定義の展開や計算規則（簡約）によって同じ式へ帰着する型の間では、変換補題を挟まずに項を受け渡すことができる（定義上の一致、definitional equality）。前章（<!--ref:final-theorems-statement-comparison#sec-85-1|第{n}章 §{n}.1-->[第85章 §85.1](#sec-85-1)<!--/ref-->）で見た`Main.lean`の第$2$定理`riemannZeta_eq_zero_re`が`riemannHypothesis`をそのまま証明項として渡せているのは、この変換規則が働くからである。これに対し、<!--ref:lean-verification#prop-84-1|第{n}章 命題 {n}.1-->[第84章 命題 84.1](./ch84-lean-formal-verification.md#prop-84-1)<!--/ref-->や<!--ref:lean-verification#thm-84-1|定理 {n}.1-->[定理 84.1](./ch84-lean-formal-verification.md#thm-84-1)<!--/ref-->で証明したような有限部分集合の構成や正則関数の一致の定理を用いる**数学的同値性**は定義展開だけでは一致せず、カーネルによる自動判定の対象ではない。
- **比較ツールの実装と定義的同値の違い**
  一方で、別々に書き出された$2$つの環境を突き合わせる照合器は、カーネル一般の定義上の一致を還元計算で受け入れる検査とは限らず、実装上さらに厳しい一致を要求し得る。実際、固定版Lean `v4.35.0`に同梱された`lake comparator`のソースコード`src/lake/Lake/Check/Compare.lean`（[`[LeanRef]`](../references/bibliography.md#bib-leanref)）を見ると、`compareAt`（L67–87）は書き出された定理どうしの宣言種別を揃えたうえで、証明本体を除いた`cc.toConstantVal`と`sc.toConstantVal`（名前・宇宙変数リスト・型表現）が等しいかを`!=`で直接比較し、型に現れた定数をたどっていく。さらに`loop`（L34–59）では照合対象の定理・定義と通常の依存定数を区別し、通常の依存定数については宣言自体も再帰的に照合する。
- **簡潔な実例**
  もし解答側が略記を別定義`def MyRH : Prop := RiemannHypothesis`で包んで`theorem riemannHypothesis : MyRH`と宣言したとすると、同一環境内のカーネルでは`MyRH`と`RiemannHypothesis`を定義上同じ型として扱えても、課題側`Challenge`の型表現`RiemannHypothesis`と解答側の型表現`MyRH`は`toConstantVal`レベルで異なるため、この照合に通る保証はない。これに対し、`grh/src/Main.lean`では定理の型表現そのものが`Statements.lean`の定義名と揃えられており、型の比較と`:=`の右側に置かれる同値変換の証明項とは役割が切り分けられている。

いずれにせよ、機械的な照合が確かめられるのは「基準となる型表現$P_0$と整合していること」までであり、「$P_0$自体が意図した数学的命題を表しているか」を読む作業は<!--ch:final-theorems-statement-comparison-->[第85章](./ch85-final-theorems-and-statement-comparison.md)<!--/ch-->で終えておかなければならない。

---

<a id="sec-85-4"></a>
## §85.4 証明検査・公理制限・命題照合の抽象モデルと健全性

以上の考察を、形式系に頼らない簡潔な集合論のモデルとして定式化し、$3$条件が揃ったときの健全性と、各条件を$1$つだけ落とした反例の構成を証明しよう。

<a id="def-85-1"></a>
> **定義 85.1（型判断・定義上の一致と検証の$3$条件）**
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

<a id="prop-85-1"></a>
> **命題 85.1（$3$条件の健全性と各条件を落とした反例）**
> <!--ref:final-theorems-statement-comparison#def-85-1|定義 {n}.1-->[定義 85.1](#def-85-1)<!--/ref-->の設定のもとで、真理値解釈$\llbracket \cdot \rrbracket\colon \mathcal{F} \to \{0, 1\}$に関する次の$2$つの仮定を考える：
>
> - **型判断の健全性**
>   $\Gamma \vdash T : P$が成り立ち、かつすべての$a \in \operatorname{Ax}_\Gamma(T, P)$で$\llbracket \operatorname{tp}_\Gamma(a) \rrbracket = 1$ならば、$\llbracket P \rrbracket = 1$である。
> - **定義一致の不変性**
>   共通定義の解釈が$\Gamma_0$と一致するもとで$P \equiv_{\mathrm{def}} P_0$ならば、$\llbracket P \rrbracket = \llbracket P_0 \rrbracket$である。
>
> このとき次が成り立つ。
>
> 1. **健全性**
>    <!--ref:final-theorems-statement-comparison#def-85-1|定義 {n}.1-->[定義 85.1](#def-85-1)<!--/ref-->と上の$2$仮定を満たす任意のモデルにおいて、すべての$a \in A_{\mathrm{perm}}$で$\llbracket \operatorname{tp}_{\Gamma_0}(a) \rrbracket = 1$であり、かつ提出組$(\Gamma, T, P)$が検証の$3$条件（1）〜（3）をすべて満たすならば、目標命題は真である（$\llbracket P_0 \rrbracket = 1$）。
> 2. **各条件を落とした反例の存在**
>    <!--ref:final-theorems-statement-comparison#def-85-1|定義 {n}.1-->[定義 85.1](#def-85-1)<!--/ref-->と上の$2$仮定を満たす具体的なモデルと、偽の目標命題$P_0$（$\llbracket P_0 \rrbracket = 0$）および$\llbracket \operatorname{tp}_{\Gamma_0}(a) \rrbracket = 1$（$\forall a \in A_{\mathrm{perm}}$）を満たす基準$(\Gamma_0, P_0, A_{\mathrm{perm}})$が存在し、そのモデルの中で$3$条件のうち任意の$1$つだけを欠き残り$2$つを満たす組$(\Gamma, T, P)$がそれぞれ構成できる。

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

<!--ref:final-theorems-statement-comparison#prop-85-1|命題 {n}.1-->[命題 85.1](#prop-85-1)<!--/ref-->の条件に照らすと、`Challenge.lean`に$5$つの`sorry`が置かれた構成は、条件（3）の比較基準となる型$P_0$を解答側から切り離して提示する枠組みとして理解できる（実ファイルに対する具体的な検査記録は<!--ref:verification-stages#sec-86-3|第{n}章 §{n}.3-->[第86章 §86.3](./ch86-verification-stages.md#sec-86-3)<!--/ref-->で確認する）。一方、条件（2）の依存公理集合$\operatorname{Ax}_\Gamma(T, P)$はどのように計算され、そもそもその計算を実行するソフトウェア自体をどこまで信頼できるのだろうか。次節では、この信頼の構造と公理グラフの理論を厳密に調べる。

---

<a id="sec-85-5"></a>
## §85.5 演習問題

---

<a id="col-85-01"></a>
