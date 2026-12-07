**日本語** | [English](./MCP.en.md)

# MCP サーバー

`elecxzy` は MCP（Model Context Protocol）サーバーとして動作します。AI アシスタント（Google Antigravity、Claude Desktop、Claude Code など）とつなぐと、AI が開いているバッファを読み取ったり、直接編集したり、レイアウトやエディタのコマンドを操作したりできます。

## 始める前に：保存を許可するフォルダ

> [!IMPORTANT]
> MCP サーバーを起動する前に、設定サイドバー（`C-c s`）の **MCP → Allowed Save Directories**（または `config.json` の `mcpAllowedDirectories`）に、保存を許可するフォルダを 1 つ以上登録してください。

- MCP の `save_file` ツールは、登録したいずれかのフォルダの下にしか書き込めません。
- バッファを読み書きするツールも、そのフォルダの外にあるファイルのバッファは拒否します。`*scratch*` と未保存の新規バッファは対象外です。`*grep*`・`*shell*`・プレビューなど、エディタが他のファイルから作ったバッファは拒否します。
- リストが空か、存在しないパスを含むと、`M-x mcp-start` は起動を中断し、エコーラインに案内を出します。

## AI アシスタントの設定

`claude_desktop_config.json`、または AI エージェント（Google Antigravity など）の MCP の設定に、次を追加します。

```json
{
  "mcpServers": {
    "elecxzy": {
      "command": "C:\\path\\to\\elecxzy\\elecxzy.exe",
      "args": ["C:\\path\\to\\elecxzy\\resources\\app.asar"],
      "env": {
        "ELECXZY_MCP_MODE": "true",
        "ELECTRON_RUN_AS_NODE": "1"
      }
    }
  }
}
```

`C:\\path\\to\\elecxzy` は elecxzy を置いた場所に置き換えます。

- **インストーラ版**：既定では `C:\\Users\\<ユーザー名>\\AppData\\Local\\Programs\\elecxzy` です。
- **zip 版**：展開したフォルダです。

`ELECXZY_MCP_MODE` を `true` にすると、elecxzy は画面を出さずに MCP サーバーとして起動し、動いているエディタに名前付きパイプでつながります。

## サーバーの起動と停止

| キー | コマンド | 説明 |
|:---|:---|:---|
| `M-x` | `mcp-start` | 内蔵 MCP サーバーを起動します |
| `M-x` | `mcp-stop` | 内蔵 MCP サーバーを停止します |
| `C-c m` | `mcp-toggle` | 内蔵 MCP サーバーの起動・停止を切り替えます |

コマンドの一覧は [COMMANDLIST.md](./COMMANDLIST.md#mcp-ai-integration--ai-連携) にもあります。
