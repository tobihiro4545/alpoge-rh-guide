# 対話型図解 23.1 仕様：軟化子の空間バンド幅$\varepsilon$とメリン像$\widetilde{w_\varepsilon}(c+it)$の急減衰双対

- **ID**: `fig-23-01`
- **配置先**: `chapters/ch23-mollifiers-and-smoothed-prime-sums.md#fig-23-01`
- **実装状態**: 実装済み
- **実装ファイル**:
  - UI コンポーネント：`src/components/MellinFigure.tsx`
  - 数値計算モジュール：`src/components/mellinPerronMath.ts`
  - 共通プロット・レイアウト基盤：`src/components/PartThreePlot.tsx`、`src/components/PartThreePlot.css`
- **対応する定理・定義 ID**:
  - 主対応：`thm-23-1`（定理 23.1：乗法的対称軟化子の滑らかさ・一様収束と中点収束）、`thm-23-2`（定理 23.2：コンパクト台滑らか窓のメリン急減衰と平滑化素数和の絶対収束ペロン表示）
  - 関連定義・補題：`def-22-1`（定義 22.1：メリン変換・収束帯と鉛直積分記号）、`lem-23-1`（補題 23.1：コンパクト台$C^\infty$級バンプ関数と単位元軟化子）

## 1. 目的（学習目標）
1. 鋭く不連続な階段関数$\psi(x) = \sum_{n \le x} \Lambda(n)$に幅$\varepsilon > 0$の対称乗法軟化子$\widetilde{K}_\varepsilon(y) = \rho_\varepsilon(\log y)$を乗法的に畳み込むと、階段が完全に滑らかな$C^\infty$級関数$\psi_\varepsilon(x)$へ変わり、$\varepsilon \to 0+$の極限で各跳びの点$x = p^k$が左右極限の平均$\psi_0(p^k)$（中点規約）へ近づく様子を視覚的に理解する（`thm-23-1`）。
2. 周波数（メリン）側のプロットで、$\varepsilon$を小さくして空間側の追従性を高めるほど、メリン核$\widetilde{w_\varepsilon}(c + it) = \widetilde{\kappa_\varepsilon}(c + it)/(c + it)$の減衰が始まる目安尺度$T_{\mathrm{eff}} = 1/\varepsilon$が反比例して広がり、一方で有限の$\varepsilon > 0$では$\lvert t\rvert \gg 1/\varepsilon$において生のペロン核$1/\lvert c + it\rvert$（緩やかなべき減衰）と異なり任意のべき$(1 + \lvert t\rvert)^{-N}$より速く急減衰する不確定性双対関係を直感的に把握する（`thm-23-2`）。

## 2. 操作（UI コントロール）と操作範囲
- **上部プリセットツールバー**:
  - プリセットボタン3種：「強い平滑化（$\varepsilon = 0.15$）」「バランス（$\varepsilon = 0.05$）」「鋭い階段（$\varepsilon = 0.01$）」
  - 「初期値に戻す」ボタン（$\varepsilon = 0.06$、比較区間$[2, 30]$、垂直位置$c = 0.5$、選択点$x = 13$、縦軸対数、横軸片側$[0, 120]$、両チェックボックス ON に復帰）
  - 状態ピル：現在の$\varepsilon$と帯域幅指標$T_{\mathrm{eff}} = 1/\varepsilon$を表示（$1/\varepsilon > 120$のときは「$t$軸外」と併記）
- **軟化子幅スライダー$\varepsilon$**:
  - 範囲`[0.005, 0.25]`、初期値`0.06`、対数スケール`1000`ステップ（内部で小数第4位に丸めて`[0.005, 0.25]`にクランプ）。
- **選択点$x$スライダー（網掛けバンド中心）およびクイックボタン**:
  - 範囲：小区間モード時は`[2, 30]`、中区間モード時は`[2, 120]`、刻み`0.5`、初期値`13`（区間切替時は新範囲へクランプ）。
  - 代表点クイックボタン：小区間は`x = 7, 13, 16, 25`、中区間は`x = 13, 53, 89, 100`。
- **比較区間切替**:
  - 小区間`[2, 30]`（初期値：素数冪ジャンプを拡大表示）
  - 中区間`[2, 120]`（基準線$y = x$を重ねて追従を確認）
- **垂直位置$c = \operatorname{Re}(s)$切替**:
  - `0.5`（臨界線、初期値）
  - `1.5`（絶対収束領域）
- **右パネル軸表示切替**:
  - 縦軸スケール：対数（初期値、表示域$[10^{-8}, 10^{0.6}]$）／線形（$c = 0.5$で$[0, 2.2]$、$c = 1.5$で$[0, 0.8]$）
  - 横軸範囲：片側$t \in [0, 120]$（初期値）／両側$t \in [-120, 120]$
- **表示切替チェックボックス**:
  - 「中点値$\psi_0(p^k)$マーカーを表示」（初期 ON）
  - 「生のペロン核$1/\lvert c + it\rvert$（非絶対収束の参照曲線）を重ねて表示」（初期 ON）

## 3. 表示内容と共通レイアウト
本図解は[対話型図解の共通レイアウト](../README.md#対話型図解の共通レイアウト)および`docs/DESIGN_SPEC.md`に準拠する。

- **上下共通グリッドと一列切替条件**:
  - 上段（2列グラフ：左＝空間側、右＝周波数側）と下段（2列カード：左＝パラメータ操作、右＝数値読み取り）はいずれも`PartThreeColumns`（`.p3-grid.is-ratio-1-1`）を用い、共通の列比率`1:1`（`grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)`）と列間`gap: 14px`で上下の列の境目を揃える。
  - **一列切替条件**：図解コンテナ幅`@container p3-root (max-width: 680px)`またはビューポート幅`@media (max-width: 820px)`のとき、上下段を同時に1列（`grid-template-columns: minmax(0, 1fr)`）へ切り替える（さらにコンテナ幅`440px`以下・画面幅`480px`以下では余白と読み取り値の左寄せを調整する）。
  - 図解全体は`.p3-fig`（`max-width: 100%; overflow-x: clip`）により既定の本文幅内に収め、右注釈の配置を保つ。Light/Dark テーマトークン（`--p3-*`）に対応する。
- **上段左パネル（空間側：階段$\psi(x)$と平滑化$\psi_\varepsilon(x)$）**:
  - 横軸$x$（描画域は小区間`[1.5, 30.5]`、中区間`[1.5, 121]`）、縦軸$\psi(x), \psi_\varepsilon(x)$（小区間`[0, 32]`、中区間`[0, 130]`）。
  - 生の階段関数$\psi(x)$（ミュート実線）、平滑化曲線$\psi_\varepsilon(x)$（プライマリ実線）、中区間モード時は基準線$y = x$（セカンダリ破線）を描画する。
  - 選択点$x$の乗法バンド$[x e^{-\varepsilon}, x e^\varepsilon]$をアンバー網掛け、中心線$x$を縦破線、点$(x, \psi_\varepsilon(x))$をひし形マーカーで示し、チェック ON 時は各素数冪$p^k$の中点$\psi_0(p^k)$をローズ色ドットで表示する。
- **上段右パネル（周波数側：メリン核$\lvert\widetilde{w_\varepsilon}(c + it)\rvert$）**:
  - 横軸$t = \operatorname{Im}(s)$（片側`[0, 120]`で360分割標本、両側`[-120, 120]`で480分割標本）、縦軸$\lvert\widetilde{w_\varepsilon}(c + it)\rvert$（対数または線形）。
  - メリン核$\lvert\widetilde{w_\varepsilon}(c + it)\rvert$（プライマリ実線）と、チェック ON 時は参照用の生のペロン核$1/\lvert c + it\rvert$（ローズ破線）を描画する。
  - 帯域幅指標$T_{\mathrm{eff}} = 1/\varepsilon$は減衰が始まる**目安尺度**であり、$T_{\mathrm{eff}} \le 120$のときのみ縦破線$t = 1/\varepsilon$（両側モード時は$t = \pm 1/\varepsilon$）を描画する。$T_{\mathrm{eff}} > 120$のとき（たとえば$\varepsilon = 0.005$では$T_{\mathrm{eff}} = 200$）は$t$軸の表示範囲外となるため縦破線を描画せず、ツールバー・パネル注記・下段読み取り欄に数値のみ表示する。
- **下段右カード（数値読み取り、`aria-live="polite"`）**:
  - 空間側（64点GL評価）：乗法バンド$[x e^{-\varepsilon}, x e^\varepsilon]$、**右側バンド幅$(e^\varepsilon - 1)x$**（左幅$(1 - e^{-\varepsilon})x$と対をなす空間側の片側幅の指標であり、関数値誤差$\lvert\psi_\varepsilon(x) - \psi(x)\rvert$の上界ではない旨を明記）、$\psi_\varepsilon(x)$・中点$\psi_0(x)$・差$\lvert\psi_\varepsilon(x) - \psi_0(x)\rvert$・右極限$\psi(x+)$。
  - 周波数側（双対指標）：帯域幅指標$T_{\mathrm{eff}} = 1/\varepsilon$（軸外時は数値のみ表示の注記付き）、$\widetilde{\kappa_\varepsilon}(1/2 + i T_{\mathrm{eff}})$の複素数値と絶対値（$c = 1.5$選択時は$\lvert\widetilde{\kappa_\varepsilon}(1.5 + i T_{\mathrm{eff}})\rvert$も併記）、および$t = T_{\mathrm{eff}}$と軸端$t = 120$における$\lvert\widetilde{w_\varepsilon}(c + it)\rvert$対$1/\lvert c + it\rvert$の比較。

## 4. データ出典・計算手法・厳密解と近似の区別
- **データ出典**:
  - 外部の零点表・定数表は使用しない。`src/components/mellinPerronMath.ts`の`buildChebyshevTable(220)`（`SHARED_CHEBYSHEV_TABLE`）により、$2 \le n \le 220$のすべての整数を試し割りして素数冪$n = p^k$を決定論的に列挙し、$\Lambda(p^k) = \log p$とチェビシェフ階段$\psi(x), \psi_0(x)$を`Float64Array`として前計算する（本図の最大空間端は$x = 120, \varepsilon = 0.25$の$120 e^{0.25} \approx 154.1 < 220$であり、窓内の素数冪を過不足なく含む）。
- **厳密解と浮動小数点近似の区別**:
  - 素数冪$n = p^k$の判定と和の項構成は整数演算により厳密であるが、$\log p$の有限和としての$\psi(x), \psi_0(x)$および$1/\lvert c + it\rvert$は IEEE 754 倍精度浮動小数点による数値評価である。
  - バンプ関数$\beta(u) = \exp(-1/(1 - u^2))$（$\lvert u\rvert < 1$）の正規化定数$I_\beta = \int_{-1}^1 \beta(u)\,du$、累積分布関数$\Phi(z) = \int_{-1}^z \rho(v)\,dv$、平滑化関数$\psi_\varepsilon(x) = \sum_{n \le x e^\varepsilon} \Lambda(n)\Phi(\log(x/n)/\varepsilon)$、およびメリン像$\widetilde{\kappa_\varepsilon}(c + it) = \int_{-1}^1 \rho(v)e^{\varepsilon(c + it)v}\,dv$・$\widetilde{w_\varepsilon}(c + it) = \widetilde{\kappa_\varepsilon}(c + it)/(c + it)$は、いずれも**64点 Gauss-Legendre 求積法（GL64）による浮動小数点近似**であり、厳密な解析値ではない。
- **計算手法と誤差・境界条件の扱い**:
  - `getGaussLegendreRule(64)`は Newton 法（許容差`1e-15`）で$[-1, 1]$上の64点求積節点・重みを計算してキャッシュする。
  - `bumpBeta(u)`は$\lvert u\rvert \ge 1$または$1/(1 - u^2) > 700$でアンダーフローを避けるため`0`を返す。
  - `mollifierCdf(z)`は偶対称性$\Phi(z) = 1 - \Phi(-z)$を用いて$z \in (-1, 0)$の積分を$[-1, z]$上の64点GL求積で評価し、丸め誤差によるはみ出しを防ぐため`[0, 0.5]`にクランプする。
  - 空間側の描画点列は`buildMellinSampleGrid`により基本260等分点へ各素数冪遷移帯$[p^k e^{-\varepsilon}, p^k e^\varepsilon]$内の局所11標本点と選択点バンド端点を合成して構成し、最小幅$\varepsilon = 0.005$でも滑らかな遷移を解像する。
  - 周波数側の`evaluateKappaTilde`は単一区間$[-1, 1]$上の64点GL求積であるため、$\varepsilon\lvert t\rvert$が大きい高振動域（本図では最大$\varepsilon = 0.25, \lvert t\rvert = 120$で$\varepsilon\lvert t\rvert = 30$）では、振動積分に伴う求積誤差や倍精度浮動小数点の桁落ちにより、真の急減衰値より手前（概ね$10^{-14}$〜$10^{-15}$付近）で数値誤差床に達しうる。また対数縦軸では$\log_{10} 0$を避けるため、`safeLog10`により$10^{-8}$未満（内部床`-8.8`）を切り詰めて描画している。
- **数値実験は証明の代わりにならない旨**:
  - 本図解の曲線および数値読み取りは直感的理解と発見的確認のための浮動小数点可視化であり、`thm-23-1`（定理 23.1）および`thm-23-2`（定理 23.2）の厳密な数学的証明を代替するものではない。この旨を UI 末尾の注意書き（`disclaimer`）および本仕様書に明記する。

## 5. アクセシビリティ・インタラクション
- プリセット・スライダー・セグメント切替・チェックボックスはキーボード操作（`Tab`、矢印キー）と`aria-label`／`aria-pressed`／`aria-valuetext`に対応し、数値読み取りカードは`aria-live="polite"`で更新を通知する。
- 狭幅時は上下の2列グリッドを同時に1列へ切り替え、横スクロールなしで全コントロールとグラフを操作できる構成とする。
