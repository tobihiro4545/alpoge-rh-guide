# `macros/` ― TeX マクロ定義および MathJax 設定管理ディレクトリ

本ディレクトリは、教科書全体で使用するカスタム TeX マクロ（存在する場合）を一元管理するために設ける。現在、`macros/macros.tex` は未作成である。

## 二重登録の原則

本プロジェクトでは、将来構築する Web 表示基盤（MathJax 等）と将来の PDF/LaTeX 出力の双方で同一の数式表現が崩れなく描画されることを保証するため、カスタムマクロを導入する際には以下の**二重登録**を必須とする。

1. `macros/macros.tex` に標準 LaTeX 形式で定義を登録する。
2. 将来構築する Web 表示基盤の MathJax 設定（`tex.macros`）にも同一の意味・引数のマクロを登録し、表示検証を行う。

## 重要な制限（独自マクロの使用禁止）

- **上記 1・2 の二重登録と表示検証が完了するまで、本文（`chapters/`、`exercises/`、`outline.md` 等）で独自マクロ（`\newcommand` 等）を定義・使用してはならない。**
- 現段階では、標準的な LaTeX / MathJax コマンドのみを用いる（例：`\mathbb{C}`, `\operatorname{Re}`, `\operatorname{Im}`, `\operatorname{Li}`, `\operatorname{li}`, `\operatorname{Res}`）。
- 記号の拡張が必要な場合は、まず [NOTATION.md](../NOTATION.md) に記号の意味と標準 LaTeX 表現を登録し、マクロ化の必要性を検討したうえで本ディレクトリで管理する。
