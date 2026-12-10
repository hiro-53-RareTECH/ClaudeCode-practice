# ClaudeCode練習

Claude Code の使い方を練習するためのリポジトリです。

## 目的

- Claude Code の基本操作に慣れる
- ファイル作成・編集、Git 操作などを Claude Code 経由で試す
- 便利な使い方やワークフローを探る

## 使い方

```bash
cd 11_ClaudeCode練習
claude
```

## メモ

練習内容や気づいたことは随時追記していきます。

### TODOアプリ（2026-12-10）

`todo-app/` に TODO アプリを作成。HTML / CSS / JavaScript だけで動くので、ビルドやインストールは不要。

- 公開URL（GitHub Pages）: https://hiro-53-raretech.github.io/ClaudeCode-practice/
  - `todo-app/` を変更して main に push すると自動で再デプロイされる（`.github/workflows/pages.yml`）
- 公開URL（Vercel）: https://todo-app-six-smoky-22.vercel.app
  - GitHub と連携済み。main に push するたびに自動で再デプロイされる（Root Directory は `todo-app`）
  - main 以外のブランチを push すると、プレビュー用の URL が作られる
- ローカルでの開き方（WSL から Windows のブラウザで開く）: `explorer.exe "$(wslpath -w todo-app/index.html)"`
- 機能: 追加、完了の切り替え、ダブルクリックで編集、削除、絞り込み（すべて・未完了・完了済み）、完了済みの一括削除
- データはブラウザの localStorage に保存されるので、ページを閉じても消えない（ブラウザごとに別々に保存される）
- 日本語入力で変換を確定する Enter が「編集の確定」と誤って扱われないよう、IME 入力中かどうかを判定している
