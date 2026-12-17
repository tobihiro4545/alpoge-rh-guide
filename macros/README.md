# `macros/` ― 章番号・相互参照変数および TeX マクロ管理ディレクトリ

本ディレクトリでは、将来の章分割・順序変更に自動追従する**章番号・ハイパーリンク同期システム**と、教科書全体で使用するカスタム TeX マクロ（存在する場合）を一元管理する。

---

## 1. 章番号・定理参照の変数とハイパーリンク同期（TeX の `\label`/`\ref` 相当）

Markdown 原稿内で章番号をハードコードすると、将来章を追加・分割した際に参照番号とリンクがすべてずれてしまう。これを防ぐため、本書では**不変の章スラッグ（意味ID）**に基づく変数タグと同期スクリプトを用いる。

- [chapters.json](./chapters.json)：序章・各章・終章・巻末補遺の並び順、スラッグ ID、および公開ステータス（`"status": "writing" | "ai-reviewed" | "verified"`）の正本（読書の入口となる序章は ID `prologue`・演習なし、ID `preface` は第1章の数学本文を指す）。`"writing"` はサイト未公開であり、新規執筆した章や査読前の初稿は必ず `"writing"` のままとする（`"writing"` の原稿・演習はビルド成果物 `dist/` へ一切含まれない）。`"ai-reviewed"` は Codex による査読後に Codex が別コミットで公開対象にする区分、`"verified"` はユーザーの校正と明示的な指示があった場合のみ移行する区分であり、Gemini は `status` を変更しない。
- [sync-chapters.js](./sync-chapters.js)：各ファイル内の変数タグを読み取り、現在の章番号と有効な相対ハイパーリンクへ自動更新・検証するスクリプト。

### 使用する変数タグ

| タグ記法 | 展開結果の例（第1章内から参照する場合） | 用途 |
| :--- | :--- | :--- |
| `<!--ch:riemann-1859-->...<!--/ch-->` | `[第25章](../outline.md#ch-riemann-1859)`（本編作成後は `[第25章](./ch25-reading-riemann-1859.md)`） | 単一の章リンク |
| `<!--ch:finite-fields..stepanov-->...<!--/ch-->` | `[第28章](...)〜[第35章](...)` | 連続する章範囲リンク（カンマ区切りで複数列挙も可） |
| `<!--chtext:riemann-1859-->...<!--/chtext-->` | `第25章` | リンクなしのプレーンな章表記 |
| `<!--chnum:riemann-1859-->...<!--/chnum-->` | `25` | 見出しや問題番号内の章番号のみ |
| `<!--ref:preface#lem-1-1\|補題 {n}.1-->...<!--/ref-->` | `[補題 1.1](#lem-1-1)` | 定理・補題・命題・定義・コラムのアンカー参照 |
| `<!--ex:preface-->...<!--/ex-->` | `[ex01.md](../exercises/ex01.md)` | 演習ファイル・演習問題アンカー（`#exr-1-1` 等）への参照 |

未執筆の章は自動的に [outline.md](../outline.md) の該当章アンカー（`#ch-<id>`）へリンクされ、本編ファイル（`chapters/chXX-....md` や `exercises/exXX.md`）が作成されたあとに `node macros/sync-chapters.js` で同期すると、自動的に本編ファイルへの直リンクへ切り替わる。

### 実行コマンド

```powershell
# 章番号・ハイパーリンクを一括同期して検証
node macros/sync-chapters.js

# 変更せず整合性のみ検証（リンク先・アンカー切れ・直書き章番号の検出）
node macros/sync-chapters.js --check
```

`node macros/sync-chapters.js` の同期処理は全ファイルへ波及するため、単体での先行執筆時は `--check` のみを使用する。新規原稿の追加に伴う対象外ファイルの同期は申し送りとし、機械同期は査読用作業場所で行う（手順の詳細は [協業手順](../docs/COLLABORATION.md) を参照）。

---

## 2. カスタム TeX マクロ（将来の拡張用）

現在、`macros/macros.tex` は未作成である。将来、Web 表示基盤（MathJax 等）と PDF/LaTeX 出力の双方でカスタム TeX マクロを導入する場合は、以下の**二重登録**を必須とする。

1. `macros/macros.tex` に標準 LaTeX 形式で定義を登録する。
2. 将来構築する Web 表示基盤の MathJax 設定（`tex.macros`）にも同一の意味・引数のマクロを登録し、表示検証を行う。

### 重要な制限（独自マクロの使用禁止）

- **上記 1・2 の二重登録と表示検証が完了するまで、本文（`chapters/`、`exercises/`、`outline.md` 等）で独自マクロ（`\newcommand` 等）を定義・使用してはならない。**
- 現段階では、標準的な LaTeX / MathJax コマンドのみを用いる（例：`\mathbb{C}`, `\operatorname{Re}`, `\operatorname{Im}`, `\operatorname{Li}`, `\operatorname{li}`, `\operatorname{Res}`）。
- 記号の拡張が必要な場合は、まず [NOTATION.md](../NOTATION.md) に記号の意味と標準 LaTeX 表現を登録し、マクロ化の必要性を検討したうえで本ディレクトリで管理する。
