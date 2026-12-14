---
name: rh-draft-chapter
description: リーマン予想教科書の章の新規執筆・続き・先行執筆を行う手順。第3章を書いて、次の章を書いて、下書きの続きを書いて等の依頼やCodex経由の執筆修正に使う。
---

# 章の執筆・先行執筆ガイド（Gemini 担当）

正本：[AGENTS.md](../../../AGENTS.md)、[協業手順](../../../docs/COLLABORATION.md)、[GEMINI.md](../../../GEMINI.md)、[NOTATION.md](../../../NOTATION.md)、[outline.md](../../../outline.md)、[chapters.json](../../../macros/chapters.json)、[参考文献](../../../references/bibliography.md)。
執筆・図実装・修正は Gemini が担う。Codex が呼ばれた場合は[協業手順](../../../docs/COLLABORATION.md)に従い Gemini へ委譲する。閲覧や計画のみの依頼ではファイル変更やコミットを行わず、本 Skill は既存ルール以上の権限を増やさない。

## 1. 起動モードの判別（最優先）
- **【Codex経由】**（先頭に `【Codex経由】` がある、または明確に Codex からの編集限定依頼のみ）
  現在ブランチのまま指定ファイルだけを内蔵の閲覧・編集ツールで編集する。シェル実行・Git 操作・ビルド・コミット・ブランチ移動は禁止。
- **Gemini 単体（ユーザー直接依頼）**
  `git worktree list` で専用執筆 worktree（`gemini-writing/alpoge-rh-guide`）を確認し、その中で `draft/NN-章ID` の下書きだけを扱う。`main`、`gh-pages`、査読中 `chapter/*` の作業場所は触らない。
- **誤判定防止と共通禁止**：ユーザーからの「シェル禁止」「説明のみ」等だけで Codex 経由と誤判定せず、どのモードでも編集禁止・計画限定・説明のみ・校正（[AGENTS.md](../../../AGENTS.md) §0.5）等の明示制約を最優先する。両モード共通で `chapters.json` の `"status"` 変更・査読通過宣言・マージ・デプロイを禁止し、単体モードでは無断 `git push`・PR 作成・公開・共有 UI 組込・共通設定変更も禁止する。

## 2. 対象章の特定とブランチ準備（単体時）
- **作業開始前の最新プル**：着手前に必ず `git status` で作業ツリーを確認したうえで、リモートから最新を取得・プル（`git fetch origin --prune`、可能な場合は `main` で `git pull --ff-only origin main`、既存 `draft/*` 再開時はそのブランチでも `git pull --ff-only`。別 worktree が `main` を使用中で切替不可時は `git fetch origin main:main` 等）して同期する。
- 現在の作業ツリーが古い `main` 起点のことがあるため、同期済みの最新 `main`（または `origin/main`）の台帳（`git show main:macros/chapters.json` 等）の順序・`id`・`stem`（補遺は `file`/`exFile`）・`status`、[outline.md](../../../outline.md)、既存ブランチ（`draft/*`, `chapter/*`）、実ファイルから対象章を特定する。
- 「次の章」は公開済み・既存下書き・査読中を除いた未着手の最初の章を選ぶ。**空の準備済み `draft`（原稿差分がないもの）は未着手と扱い飛ばさない**。曖昧なら着工前に確認し、前章の査読完了待ちは不要。
- 新規は最新 `main` 基点で `draft/NN-章ID` を作成し、同章の既存 `draft/*` があれば上書きせず再開する。**別章の未コミット変更を持ち越して別ブランチへ切り替えず**、査読引き渡し済みの同章へ並行追記しない。

## 3. 書式・根拠・前章参照チェック
- **見本**：[第2章本文](../../../chapters/ch02-chebyshev-and-prime-error.md)、[第2章演習](../../../exercises/ex02.md)。
- **命名と変数**：`chapters/chNN-<stem>.md`・`exercises/exNN.md`、`# 第<!--chnum:zeta-euler-->3<!--/chnum-->章 ...`（第3章での例）。章・定理・演習参照は開始/閉じタグを含む形式で書く（第2章本文内での例：`<!--ch:prime-map-->[第2章](./ch02-chebyshev-and-prime-error.md)<!--/ch-->`、`<!--ref:prime-map#thm-2-3|定理 {n}.3-->[定理 2.3](#thm-2-3)<!--/ref-->`、`<!--ex:prime-map#exr-2-1|問題 {n}.1-->[問題 2.1](../exercises/ex02.md#exr-2-1)<!--/ex-->`）。
- **アンカーと枠**：`<a id="sec-N-1"></a>`・`def-N-1`・`lem-N-1`・`thm-N-1`・`exr-N-1`・`fig-NN-01`・`col-NN-01`。節直後に `::: prereq`（本書で既解説の事項のみ）、本文 `<!--mn:mn-N-1-->` 直後に `::: margin mn-N-1 | 分類 | 本文からの直接引用見出し`（カギ括弧なし）、演習は `::: details ヒント` と `::: details 解答`、章末に `::: info 章末余白コラム：...`。
- **未公開の前章参照**：別章を作業ツリーへ混ぜず、未公開前章の**固定版（確定コミット SHA）**を `git show <固定SHA>:chapters/chNN-<stem>.md` 等で読み、正確な記号・証明済み前提・定理番号・アンカーを確認して参照した固定 SHA・仮参照・未確定点を申し送る。
- **品質・参考文献・図解**：[AGENTS.md](../../../AGENTS.md) §2.4（18項目）・§3・§4 と [NOTATION.md](../../../NOTATION.md) を満たす。一次資料・論文は [参考文献](../../../references/bibliography.md) の `#bib-...` へリンクし、未確認事項は捏造せず「要確認」とする。対話図形は [interactive/README.md](../../../interactive/README.md) に従い、先行執筆では章専用の仕様・補助データ（`interactive/fig-NN-MM-<slug>/spec.md` 等）と本文側の `::: figure fig-NN-01 ...` 配置案までを作成して未実装なら「（未実装）」と明記し、React / TypeScript 等の共有 UI 組込・共通設定・他章本文の変更は行わない（共有 UI 組込は査読時の `【Codex経由】` 実装で担当）。

## 4. 検証・コミット・完了報告（単体時）
- **自己検証**：`node macros/sync-chapters.js --check` のみ実行し、**対象章内の誤りは修正する**一方、既刊章・`outline.md` 等への新規章に伴う機械同期差分は書き込み版を実行せず報告・申し送りする。未検証・失敗を成功扱いしない。
- **コミットと申し送り**：依頼対象ファイルだけをローカル `git commit` し、**コミット本文に対象章・検証結果・参照した前章の固定 SHA と仮参照/未確定点・図実装状況・既刊等への同期差分・共有改修要否の申し送りを残す**。複数章指定は1章ずつ確定して同 worktree 内で次の `draft/NN-章ID` へ切り替える。[AGENTS.md](../../../AGENTS.md) §0.5 の「校正」モード中は文章・数式修正に専念し、検証とコミットを省略する。
- **完了報告の型（例）**：
  - 対象章・ブランチ・完全 SHA：`第N章 / draft/NN-<章ID> / <40桁SHA>`
  - 変更ファイル：`chapters/chNN-<stem>.md`, `exercises/exNN.md`, `interactive/fig-NN-01-<slug>/spec.md`
  - 検証結果：`node macros/sync-chapters.js --check`（終了 0 で通過／終了 1 で対象章に誤りがなく既刊章・`outline.md` 等の対象外同期差分のみなら通過とせず該当差分を列挙して査読へ申し送り。対象章の誤りは修正・再検証）
  - 申し送り：前章未公開時の参照固定 SHA と仮参照・未確定点（例：前章 `<固定SHA>` の定理仮参照）、未実装図 `fig-NN-01`（未実装）、共有 UI 組込・共有ファイル改修要否
