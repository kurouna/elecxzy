**日本語** | [English](./PLUGINS.en.md)

# プラグイン

`elecxzy` は、小さくサンドボックス化された TypeScript のプラグインに対応しています。プラグイン 1 つが `M-x` コマンド 1 つになり、アクティブなバッファのテキストを変換します。

## 有効にする

プラグイン機構は**既定で無効**です。`M-x enable-plugins`（または `config.json` の `enablePlugins`）で有効にします。

有効にした後、`config.json` と同じユーザーデータフォルダにある `plugins` フォルダ（`M-x open-plugins-folder` で開けます）に `.ts` ファイルを置くと、新しい `M-x` コマンドとして登録されます。初めて読み込むときに、型定義ファイル（`elecxzy-plugin.d.ts`）とサンプル（`hello-world.ts`）がこのフォルダに作られます。

## 書き方

プラグインは `{ command, description, execute(input) }` を default export する 1 つのファイルです。`execute` はアクティブなバッファのスナップショットを受け取り、どう変えるかを返します。たとえば大文字にするコマンドは次のとおりです。

```ts
import type { Plugin } from './elecxzy-plugin'

const plugin: Plugin = {
  command: 'upcase-buffer',
  description: 'Uppercase the region, or the whole buffer',
  execute(input) {
    if (input.selection) {
      const { start, length } = input.selection
      const region = input.text.slice(start, start + length)
      return { text: region.toUpperCase(), start, length }
    }
    return input.text.toUpperCase() // 文字列を返すとバッファ全文を置き換えます
  },
}

export default plugin
```

### `input`

| 項目 | 内容 |
|:---|:---|
| `text` | バッファの全文 |
| `cursor` | カーソル位置 |
| `selection` | `{ start, length }`、選択が無ければ `null` |
| `fileName` | ファイル名 |
| `language` | メジャーモード |

### 戻り値

| 戻り値 | 動作 |
|:---|:---|
| 文字列 | バッファの全文を置き換えます |
| `{ text, start?, length?, cursor?, select?, message? }` | 範囲を編集します。`start` と `length` で差し替える範囲を指定し、両方省くと全文です。`message` は `[command] …` の形で 1 行表示します |
| `{ message }` | メッセージだけを表示します |
| `null` | 何もしません |

任意で `apiVersion: 1` を宣言できます。このビルドが対応するより新しい API バージョンを宣言したプラグインは、読み込み時に飛ばします。

## 安全性

- プラグインは隔離された Web Worker で動きます。Node、DOM、ファイルシステムには触れられず、通信もアプリの Content-Security-Policy で遮断されます。
- タイムアウト（`M-x set-plugin-timeout` または `config.json` の `pluginTimeout`。1〜60 秒、既定 5 秒）を超えた実行は中断します。不具合のあるプラグインがエディタを固めることはありません。

## 管理と調査

- `M-x toggle-plugins`（または `config.json` の `enablePlugins`）で、機構全体の有効・無効を切り替えます。
- ファイルを編集した後は `M-x reload-plugins` で読み込み直します。
- 読み込まれない・動きがおかしいときは `M-x debug-plugins` を実行します。全体を読み込み直し、ファイルごとの結果を読み取り専用の `*Plugin Report*` バッファに出します。エコーラインに収まらないコンパイルエラーの全文もここで読めます。

コマンドの一覧は [COMMANDLIST.md](./COMMANDLIST.md#plugins--プラグイン) にもあります。
