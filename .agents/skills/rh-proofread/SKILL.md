---
name: rh-proofread
description: リーマン予想教材で「校正」と明示された指摘、校正中の追加修正、「校正終了」「校正完了」の処理に使う。
---

# 校正

[起動モード](../../../GEMINI.md)と[分担](../../../docs/COLLABORATION.md)を守る。校正中の追加指示にも次の制約が続く。

- **校正中**
  指定された`.md`の文章・数式だけを直す。該当箇所を[数学の18項目](../rh-draft-chapter/references/math.md)と[表記・TeX](../rh-draft-chapter/references/format.md)で確認する。引用元が変わる場合は[注釈](../rh-draft-chapter/references/notes.md)との一致にも注意する。リポジトリ全体の同期・検査、ビルド、コミット、公開区分変更、公開は行わない。
- **校正終了・校正完了の合図後**
  積み残した整合性確認とローカルコミットをまとめて行う。Codexは査読用作業場所で`node macros/sync-chapters.js`の差分、`node macros/sync-chapters.js --check`と`npm run build`を確認する。Gemini単体は[単体執筆の完了](../rh-draft-chapter/SKILL.md#単体執筆の完了)の範囲に限る。`【Codex経由】`のGeminiは終了後もGit・シェルを使わずCodexへ引き継ぐ。

校正終了だけで`verified`に変更したり公開したりしない。
