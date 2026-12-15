# `fig-52-01`：二本のテータリフト鎖と終点での比較

## 1. 図解 ID とタイトル
- **図解 ID**: `fig-52-01`
- **種類**: 静止図（静的 SVG 図版）
- **タイトル**: 二本のテータリフト鎖と終点での比較

## 2. 目的
- 本編<!--ref:seesaw-theta-chains#thm-52-2|定理 {n}.2-->[定理 52.2](../../chapters/ch52-theta-lifts-and-seesaw-duality.md#thm-52-2)<!--/ref-->および<!--ref:seesaw-theta-chains#thm-52-3|定理 {n}.3-->[定理 52.3](../../chapters/ch52-theta-lifts-and-seesaw-duality.md#thm-52-3)<!--/ref-->において、総定値な上段と不定値から始まる下段の二本のテータリフト鎖が両端だけで縦に結ばれ、終点$Y_m$でどのように比較されるかを一目で把握できるようにする。
- 下段の左端$Y_0$（不定値・連続商空間上の離散系列空間$\mathcal{P}(Y_0)$）と右端$Y_m$（標準正定値・有限類集合上の代数的保型形式空間$\mathcal{A}(Y_m)$）の質的な違い、および上段経路が右端の制限`restrictToY`を含めて$B_{\xi, \Psi_\xi}$をなすこと・定数$c_{\mathrm{ss}}$の掛かる向きを明確にする。

## 3. 操作（UI コントロール）
- 静止図のため、スライダー・チェックボックス・ドラッグ等の動的 UI コントロールは配置しない。
- ライトモード／ダークモードの配色は[画面設計仕様](../../docs/DESIGN_SPEC.md)の CSS カスタムプロパティ（`--text-main`, `--text-sub`, `--accent`, `--border`, `--bg-sub`）に追従する。

## 4. 表示内容と共通レイアウト仕様
- **全体構成（上下段の配置）**：
  - 上段に図版本体（横幅 100%、静止図 SVG）、下段に短い凡例カードと終点比較カードを 2 列（列比率 `1 : 1`、列間 `gap: 14px`）で配置する。
  - 上段が 1 枚構成であっても下段 2 列カードの外縁（左右端）は上段図版の左右端に揃える。実表示幅が `640px` 未満の狭幅環境では、下段カードを同時に 1 列縦積みへ切り替える。
- **図版本体（通常幅レイアウト）**：
  - **上段の水平鎖**：`X_0 → X_1 → X_2 → … → X_m` を左から右へ配置し、すべて総正定値（代数的保型形式空間）であることを短い注記で添える。連続する $2$ 段ずつを括り、平行移動データ $\Psi_\xi$（`IsChainDatum`）を用いる上段鎖であることを示す。
  - **下段の水平鎖**：`Y_0 → Y_1 → … → Y_m` を左から右へ配置する。水平鎖には $\iota_\xi$（`lowerChain`）を添え、$Y_0$ に「不定値・$\mathcal{P}(Y_0)$」、$Y_m$ に「標準正定値・$\mathcal{A}(Y_m)$」の短いラベルを付して両者の違いを対比させる。
  - **両端の縦矢印のみ**：
    - **左端（$X_0 \to Y_0$）**：ポアンカレ写像 $\Pi_{g, t_0}$（特選組で $\Pi$）を表す下向き縦矢印を $1$ 本描く。
    - **右端（$X_m \to Y_m$）**：制限・分岐写像 `restrictToY` を表す下向き縦矢印を $1$ 本描き、上段水平鎖と合わせた経路全体を $B_{\xi, \Psi_\xi}$ として括る。
    - 中間段（$j = 1, \dots, m - 1$）には縦矢印を一切入れない。
  - **終点 $Y_m$ の定理比較ボックス**：$Y_m$ のそばに、次の 2 定理を読み分けられる短い比較式を配置する：
    - 定理 52.2：$\iota_\xi(\Pi_{g, t_0}\varphi) = c_{\mathrm{ss}}\,B_{\xi, \Psi_\xi}\varphi$（$c_{\mathrm{ss}} \in \mathbb{C}^\times$は$B_{\xi, \Psi_\xi}\varphi$側に掛かる）
    - 定理 52.3：$z_\varphi := c_{\mathrm{ss}}^{-1}\Pi\varphi$ により $\iota_\xi(z_\varphi) = B_{\xi, \Psi_\xi}\varphi$
- **狭幅環境（実表示幅 `< 640px`）の可読性優先**：
  - ラベルの重なりを防ぐため水平鎖を `X_0 → … → X_m` と `Y_0 → … → Y_m` に縮約し、両端の縦矢印（$\Pi_{g, t_0}$ と `restrictToY`／$B_{\xi, \Psi_\xi}$）、$Y_0$ と $Y_m$ の区別、および定理 52.2・定理 52.3 の 2 式の読み分けが見やすく保たれる配置にする。
- **図中に詰め込まない情報（本文との重複回避）**：
  - 各段の具体的な積分・有限和の数式、スカラー因子 $\prod_{\tau \in \Phi} \tau(\overline{\beta})^{-\mathrm{branchExponent}(\tau)}$、ポアンカレ級数表示、鎖データ $\Psi_\xi$ の分母・`integralAway`整性・$Q = \emptyset$ での係数和上界などの詳細は本文にあるため、図版および下段カードには詰め込まない。下段カードは略記の対応と定数吸収の向きだけに絞る。

## 5. 対応する定理・定義 ID
- `thm-52-2`（二本の鎖の保型シーソー恒等式）
- `thm-52-3`（定数吸収によるポアンカレ像の一斉等式）
- 補助対応：`lem-52-1`（分岐出発形式の射影条件）、`sec-52-3`（$X_j, Y_j$の階数・符号と$\mathcal{A}_0^{\mathrm{ram}}(X_0)$）、`sec-52-4`（$\mathcal{P}(Y_0)$とポアンカレ写像$\Pi_{g, t_0},\ \Pi$）

## 6. データ出典と数値アルゴリズム
- **構造出典**：[`[Ser26]`](../../references/bibliography.md#bib-ser26)（`New.Data.seesaw_identity`、`exists_lowerChain_poincare_eq`、`New.Data.SourceForm`、`ramifiedSourceForms`、`principalForms`、`inner_poincareAt`、`liftY`、`lowerChain`、`IsChainDatum`、`compositeLift`、`restrictToY`）および [`[Rub26]`](../../references/bibliography.md#bib-rub26) Step 11。
- **数値アルゴリズム**：静的模式図のため数値計算は伴わない。図版は二本の鎖の構造と定数吸収の向きを把握するための模式図であり、厳密な数学的証明を代替しないことを短い脚注で示す。
