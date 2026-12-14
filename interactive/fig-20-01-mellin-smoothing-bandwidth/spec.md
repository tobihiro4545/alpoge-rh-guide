# 対話型図解 20.1 仕様：軟化子の空間バンド幅 $\varepsilon$ とメリン像 $\widetilde{w_\varepsilon}(c+it)$ の急減衰双対（未実装）

- **ID**: `fig-20-01`
- **配置先**: `chapters/ch20-mellin-transform-and-smoothing.md#fig-20-01`
- **実装状態**: 未実装（仕様のみ）

## 1. 学習目標（読者が手を動かして掴むこと）
1. 鋭く不連続な階段関数 $\psi(x) = \sum_{n \le x} \Lambda(n)$ に幅 $\varepsilon > 0$ の対称乗法軟化子 $\widetilde{K}_\varepsilon(y) = \rho_\varepsilon(\log y)$ を作用させると、階段が完全に滑らかな $C^\infty$ 級関数 $\psi_\varepsilon(x)$ へ変わり、しかも跳びの点 $x = p^k$ では $\varepsilon \to 0+$ の極限が左右極限の平均 $\psi_0(p^k)$（中点規約）に収束することを視覚的に理解する。
2. 周波数（メリン）側のプロットで、$\varepsilon$ を小さくして空間側の再現精度を上げるほど、メリン核 $\widetilde{w_\varepsilon}(c + it) = \frac{1}{c + it}\int_{-\varepsilon}^\varepsilon \rho_\varepsilon(u)e^{(c + it)u}\,du$ のカットオフ帯域が $t \approx 1/\varepsilon$ まで広がり（ローパス・フィルター）、逆に有限の $\varepsilon > 0$ では $\lvert t\rvert \gg 1/\varepsilon$ で任意のべき $(1+\lvert t\rvert)^{-N}$ より速く急減衰する不確定性双対関係を直感的に把握する。

## 2. 操作UIとパラメータ仕様
- **軟化子幅スライダー $\varepsilon$**: 範囲 `[0.005, 0.25]`（初期値 `0.06`、対数ステップ推奨）。$\varepsilon \to 0+$ に向かうほど $\psi_\varepsilon(x)$ が階段 $\psi(x)$ に張り付き、右パネルのメリン像 $\lvert\widetilde{w_\varepsilon}(1/2 + it)\rvert$ の幅が反比例して伸びる。
- **比較区間切替**:
  - 小区間 $[2, 30]$（素数 $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$ と素数冪 $4, 8, 9, 16, 25, 27$ の跳びを拡大表示）
  - 中区間 $[2, 120]$（$\psi_\varepsilon(x)$ と基準線 $y = x$ の追従を確認）
- **垂直位置 $c = \operatorname{Re}(s)$ 切替**: `0.5`（臨界線）または `1.5`（絶対収束領域）。
- **チェックボックス**:
  - 「中点値 $\psi_0(p^k)$ マーカーを表示」
  - 「生のペロン核 $1/\lvert c + it\rvert$（非絶対収束の参照曲線）を重ねて表示」
- **プリセットボタン**:
  1. 「強い平滑化（$\varepsilon = 0.15$）」
  2. 「バランス（$\varepsilon = 0.05$）」
  3. 「鋭い階段（$\varepsilon = 0.01$）」

## 3. 描画仕様・レイアウト
本仕様は [対話型図解の共通レイアウト](../README.md#対話型図解の共通レイアウト) および `docs/DESIGN_SPEC.md` に準拠する。

- **全体構造**: 上部コントロール群＋二列メインパネル（PC 幅では `display: grid; grid-template-columns: 1fr 1fr; gap: 14px;` の左右2列並び、狭幅時は 1 カラムへ自動切替し左右同時視認を妨げない構成）。
- **左パネル（空間側：階段関数 $\psi(x)$ と平滑化 $\psi_\varepsilon(x)$）**:
  - 横軸 $x$、縦軸 $\psi$。
  - 黒のステップ関数として生の $\psi(x)$ を描画し、跳びの中点に塗りつぶし点を表示。
  - 青色の実線で計算済みの $\psi_\varepsilon(x)$ を描画し、バンド $[x e^{-\varepsilon}, x e^\varepsilon]$ での丸め幅を淡い網掛けで強調。
- **右パネル（周波数側：メリン核の絶対値 $\lvert \widetilde{w_\varepsilon}(c + it)\rvert$ と急減衰）**:
  - 横軸 $t \in [0, 120]$（または両側 $[-120, 120]$）、縦軸は線形／対数切替可能（対数表示を標準とし、$1/\lvert c + it\rvert$ の緩やかな減衰と $\lvert\widetilde{w_\varepsilon}(c + it)\rvert$ の急激な落下を比較）。
  - 縦の破線でバンド幅指標 $t = 1/\varepsilon$ を明示し、$\varepsilon$ と $1/\varepsilon$ の逆比例関係を示す。
- **下部読み取りカード**: 選択中 $\varepsilon$ での空間誤差最大値指標 $(e^\varepsilon - 1)x$、現在のカットオフ高さ $T_{\mathrm{eff}} \approx 1/\varepsilon$、$\widetilde{\kappa_\varepsilon}(1/2 + i T_{\mathrm{eff}})$ の数値。

## 4. 計算・数値実装方針
- バンプ関数 $\beta(u) = \exp(-1/(1 - u^2))\ (\lvert u\rvert < 1)$ を $64$ 点ガウス・ルジャンドル求積法で正規化し、$\psi_\varepsilon(x) = \sum_{n \le x e^\varepsilon} \Lambda(n) \int_{-\varepsilon}^{\min(\varepsilon, \log(x/n))} \rho_\varepsilon(u)\,du$ を厳密に前計算テーブルから評価する。
- メリン像 $\widetilde{w_\varepsilon}(c + it)$ も同じ求積点を用いて $\frac{1}{c + it}\sum_j \omega_j \rho(\tau_j) e^{(c + it)\varepsilon\tau_j}$ として高速・高精度に計算し、KaTeX／SVG を用いてテーマトークン配色（Light/Dark 対応）で描画する。

## 5. アクセシビリティ・インタラクション指針
- スライダー・プリセット・軸切替はキーボード操作（`Tab`, 矢印キー）と `aria-label` に対応し、グラフ領域の代替テキスト summary を `aria-live="polite"` で更新する。
- 狭幅（`max-width: 760px` 以下）では2列パネルを縦積み 1 カラムへ自動的に切り替え、すべてのコントロールとグラフが横スクロールなしで操作できるようにする。
