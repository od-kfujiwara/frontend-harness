# Frontend Harness

## セットアップ

Node.js、pnpm、Betterleaks、Opengrep のバージョンは `mise.toml` で管理します。
[mise](https://mise.jdx.dev/getting-started.html) をインストールし、リポジトリのルートで以下を実行してください。

```sh
mise trust
mise install
pnpm install --frozen-lockfile
```

## フォーマット

Prettier でファイルを整形します。

```sh
pnpm format
```

## 型チェック

TypeScript の型エラーを検査します。`pnpm build` でもビルド前に実行されます。

```sh
pnpm typecheck
```

## コード品質チェック

ESLint で未使用の変数や React Hooks のルール違反などを検査します。

```sh
pnpm lint
```

## テスト

Vitest でテストを実行します。

```sh
pnpm test
```

## E2E テスト

初回は Playwright 用の Chromium をインストールします。

```sh
pnpm exec playwright install chromium
```

Playwright でテストを実行します。

```sh
pnpm test:e2e
```

## 設計品質チェック

Fallow でデッドコード・重複・複雑度・循環依存を検査します。

```sh
pnpm lint:design
```

## シークレット検知

Git 履歴（マージコミットの差分を含む）を検査します。

```sh
pnpm scan:secrets:git
```

現在の作業ツリー（未コミットのファイルを含み、`.git` は除く）を検査します。

```sh
pnpm scan:secrets:fs
```

どちらも秘密値を出力で伏せ、発行元には問い合わせません。

## 実装のセキュリティチェック

Opengrep の内蔵ルールで `src/` の Git 追跡ファイルを検査します。
対応ルールはファイルを横断して解析し、指摘があれば終了コード `1` を返します。

```sh
pnpm lint:security
```

## 依存関係の脆弱性チェック

依存パッケージの既知の脆弱性を検査します。

```sh
pnpm audit
```
