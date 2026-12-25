# Frontend Harness

## セットアップ

Node.js と pnpm のバージョンは `mise.toml` で管理します。
[mise](https://mise.jdx.dev/getting-started.html) をインストールし、リポジトリのルートで以下を実行してください。

```sh
mise trust
mise install
pnpm install --frozen-lockfile
```

## 設計品質チェック

`pnpm lint:design` で Fallow を実行し、デッドコード・コードの重複・複雑度・循環依存をチェックします。
