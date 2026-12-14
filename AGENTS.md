# リーマン予想教材

回答・進捗は日本語。依頼範囲と明示の制約を優先する。[協業・Git](docs/COLLABORATION.md)に従い、執筆・実装・修正は[Gemini](GEMINI.md)、査読・検証・公開管理はCodexが担う。

自動検出されなくても該当手順を開き、必要箇所だけ読む。

- [章の執筆・改稿](.agents/skills/rh-draft-chapter/SKILL.md)
- [校正・校正終了](.agents/skills/rh-proofread/SKILL.md)
- [査読・再査読・公開](.agents/skills/rh-review-chapter/SKILL.md)
- [対話図解](interactive/README.md)・[画面設計](docs/DESIGN_SPEC.md)

## 編集方針

Gemini・Codexとも、ここは共通ルールとリンクに絞る。手順は既存Skillに統合し、長い例や条件別の詳細はその`references/`へ。独立した作業だけSkillを新設する。重複を避け、移動時は参照元を直し、リンクと容量を確認する。
