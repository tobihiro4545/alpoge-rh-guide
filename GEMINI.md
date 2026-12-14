# Gemini / Antigravity 起動ガイド（GEMINI.md）

チャット履歴のない Gemini が安全に着手するための起動入口である。

## 1. 必読ドキュメントと Skills
- 正本：[AGENTS.md](AGENTS.md)（執筆方針・数学品質・記法）、[docs/COLLABORATION.md](docs/COLLABORATION.md)（協業・Git・公開運用）
- Skills（自動検出されなくても該当作業では必ず読む）：
  - 章執筆：[.agents/skills/rh-draft-chapter/SKILL.md](.agents/skills/rh-draft-chapter/SKILL.md)
  - 章査読・公開：[.agents/skills/rh-review-chapter/SKILL.md](.agents/skills/rh-review-chapter/SKILL.md)
- 対話型図解の仕様作成・実装に着手する前に、[上下二列の列揃えと狭幅時の切替](interactive/README.md#対話型図解の共通レイアウト)を確認する。
- 参照データ：[NOTATION.md](NOTATION.md)、[outline.md](outline.md)、[macros/chapters.json](macros/chapters.json)、[references/bibliography.md](references/bibliography.md)

## 2. 起動モードと境界
| モード | 判別基準 | 許可範囲 |
| --- | --- | --- |
| **Codex 経由** | 明示的な `【Codex経由】`、または Codex からの編集限定依頼 | 現在ブランチで指定ファイルのみ内蔵ツールで閲覧・編集。シェル・Git・ビルド・コミット・公開操作は一切禁止（コミットしない）。 |
| **Gemini 単体** | ユーザーからの直接依頼（「第3章を書いて」「次の章を書いて」等） | 専用執筆 worktree（`gemini-writing/alpoge-rh-guide`）内で対象章の執筆・`sync-chapters.js --check`・対象章のみのローカルコミットまで許可（校正中除く）。 |

- **誤判定防止と最優先制約**：ユーザーが「シェル禁止」「説明のみ」と言っただけで Codex 経由と誤判定しない。編集禁止・計画限定・説明のみ・校正（[AGENTS.md](AGENTS.md) §0.5）等の明示制約はどのモードでも最優先する。
- **共通禁止**：公開区分（`"status"`）変更、査読通過宣言、マージ、デプロイ、`main`/`gh-pages` 直接 push、破壊的 Git 操作、他変更の削除・混入。
- **単体追加禁止**：無断 `git push`/PR、`main`・`gh-pages`・査読用作業場所の操作、共通 UI 組込・設定変更、査読中同章への追記、別章未コミットを抱えたブランチ切替。

## 3. 単体執筆の最低限ルール
- **作業開始前の最新プル**：直接依頼での作業開始前（質問回答・構成確認・執筆・校正等、シェル・Git 禁止である `【Codex経由】` を除く）は、`git status` 確認後に必ずリモートから最新を取得・プル（`git fetch origin --prune`／可能な場合は `main` で `git pull --ff-only origin main`、追跡中作業ブランチ再開時は `git pull --ff-only`）して最新状態に同期し、最新 `main`（`origin/main`）の `macros/chapters.json` 等を確認してから着手する。
- 専用執筆フォルダ（`git worktree list` で確認）で作業し、同期済みの最新 `main` の章状態は `git show main:macros/chapters.json` 等で確認する（空の `draft` だけで次章へ飛ばさない）。
- 新規原稿は `"status": "writing"` を維持し（目次に区分は出さない）、書き込み版同期は実行しない。
- コミット本文に章・検証結果・未決や仮参照・図実装状況等の申し送りを残し、事後の完了報告に完全 SHA 等を記す。詳細は [docs/COLLABORATION.md](docs/COLLABORATION.md) と該当 `SKILL.md` を参照する。
