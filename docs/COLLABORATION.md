# 協業とGit

[作業索引](../AGENTS.md)から担当作業の手順を選ぶ。編集禁止・説明のみ・計画限定なら変更しない。[校正](../.agents/skills/rh-proofread/SKILL.md)中は全体検証とコミットを保留する。

## 担当

- 本文、演習・解答、図、UIの執筆・実装・修正は[Gemini](../GEMINI.md)。Codexは進行、差し戻し、検証、Git、公開を管理する。数学的な査読・再査読と最終合否はメインのAstra本人が行う。
- 定型検証とPC・スマホの表示確認はLuna（`gpt-6-luna`）、難しい表示調査はSol（`gpt-6.2-sol`）。`model`を明示し、継承・無指定・Astraのサブ利用は禁止。サブは読み取り・検証・報告のみ。Astraが結果を確認する。

## 直接依頼での着手

Geminiへの編集限定依頼ではシェル・Gitを使わない。直接依頼でGitを使える場合は、まず`git status`と`git worktree list`で作業場所と未確定の変更を確認する。

- 説明・構成確認・査読のみなら手元の資料を読む。最新版の確認が必要な場合だけリモートを読み取り、`fetch`・`pull`・ブランチ切替は行わない。
- 編集開始時は同期できる場合に`git fetch origin --prune`で最新を取得する。Gemini単体のとき、または別の作業場所が`main`を使用中のときは`origin/main`を参照し、`main`に切り替えない。
- 編集時、Codexは使用可能な`main`で`git pull --ff-only origin main`。追跡中の作業ブランチを再開するときはそのブランチで`git pull --ff-only`。他の変更を持ち越さず、削除・混入・強制上書きなどの破壊的操作はしない。

同一ローカルGitの別worktreeで[先行執筆](../.agents/skills/rh-draft-chapter/SKILL.md)と[査読](../.agents/skills/rh-review-chapter/SKILL.md)を行う。絶対パスを固定しない。ユーザーは章番号で依頼でき、単体執筆の完了は自動通知されない。確定コミット本文で申し送り、次の依頼を待つ。

## Codexから編集を依頼するとき

教材のルートで、対象、根拠、変更範囲、完了条件を指定する。**本文の執筆・改稿を含む依頼**は、査読後の差し戻しも毎回[本文用スクリプト](../.agents/skills/rh-draft-chapter/scripts/write.js)で起動する。

```text
node .agents/skills/rh-draft-chapter/scripts/write.js -p "【Codex経由】<依頼内容>。内蔵の閲覧・編集のみ。シェル・Git・ビルド・コミット・公開は禁止。"
```

`agy` の Orchestrator（`gemini-pro-orchestrator`）を使い、`--settings` で Planner に `Gemini 4 Carbon (High)` を指定する。Executor は CLI の保存値、未設定なら既定値を使う。指定構成を利用できない場合は代替モデルで続けず報告する。

**本文の執筆・改稿を含まない依頼**（図・UI 単独など）は従来どおり起動する。

```text
agy --model gemini-4-neon-high --mode accept-edits -p "【Codex経由】<依頼内容>。内蔵の閲覧・編集のみ。シェル・Git・ビルド・コミット・公開は禁止。"
```

同じセッションで終了を待ち、終了コード・出力・実差分を確認する。失敗、無出力、権限拒否、中断を完了扱いしない。校正中を除き、作業完了ごとに対象だけローカルコミットする。経由依頼のコミットはCodexが行う。

## 公開区分

[章台帳](../macros/chapters.json)の`status`は次の3種だけ。欠落・不正値はエラー。見出しに静的バッジだけを出し、目次の区分表示やヘルプは設けない。

- `writing`（執筆中）は新規・査読前。原稿があっても本文リンクを無効にし、`dist/`から除外する。
- `ai-reviewed`（AIによる執筆）はCodexの査読通過後、原稿と別のコミットで公開対象にする。
- `verified`（確認済）はユーザー自身の校正と明示指示がある場合のみ。公開対象。

Codexは依頼された作業と必要な検証を一通り終え、送信する変更が依頼範囲内であることを確認したら、`main`を含む作業ブランチを追加確認なしで`origin`にpushしてよい。

章の公開は[査読後の手順](../.agents/skills/rh-review-chapter/references/publish.md)に従い、査読ブランチからPRを経由する。`gh-pages`への直接pushとローカルデプロイは禁止。
