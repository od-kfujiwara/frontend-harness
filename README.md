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
`src/` の Vitest テストファイルには、検証の書き忘れや `test.only` の残し忘れなどを検出する推奨ルールも適用します。
`e2e/` の Playwright テストファイルには、`await` の付け忘れなどを検出する推奨ルールを適用します。

```sh
pnpm lint
```

## テスト

Vitest でテストを実行します。

```sh
pnpm test
```

Vitest のカバレッジを計測します。`src/` の実装はテストから未実行のファイルも集計し、合格ラインは設けません。
詳細なレポートは `coverage/index.html` で確認できます。

```sh
pnpm test:coverage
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

## ミューテーションテスト

StrykerJS で実装に一時的な変更を加え、既存の Vitest テストが検出できるか確認します。
対象は `stryker.config.mjs` の `mutate` で指定します。初期設定では `src/App.tsx` のみが対象です。
通常の `pnpm test` には含めず、スコアによる合否判定もしません。

```sh
pnpm test:mutation
```

`reports/mutation/mutation.html` で結果を確認できます。`Killed` はテストが検出した変更、`Survived` はテストが通ったままの変更です。
`Survived` のうち、仕様上重要な振る舞いが変わる箇所にテストを追加します。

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
