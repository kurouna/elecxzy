[日本語](./MCP.md) | **English**

# MCP server

`elecxzy` works as an MCP (Model Context Protocol) server. Connect it to an AI assistant (Google Antigravity, Claude Desktop, Claude Code…) and the AI can read your open buffers, edit them directly, and drive the layout and the editor's commands.

## Before you start: allowed folders

> [!IMPORTANT]
> Before starting the MCP server, add at least one folder to **MCP → Allowed Save Directories** in the Settings sidebar (`C-c s`), or to `mcpAllowedDirectories` in `config.json`.

- The MCP `save_file` tool can only write under one of these folders.
- The tools that read or change a buffer refuse a buffer whose file lies outside them. `*scratch*` and untitled buffers are not restricted; buffers the editor builds from other files, such as `*grep*`, `*shell*` and previews, are refused.
- `M-x mcp-start` aborts with an echo-line message if the list is empty or contains a path that does not exist.

## Configuring your AI assistant

Add the following to `claude_desktop_config.json`, or to the MCP settings of your AI agent (such as Google Antigravity):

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

Replace `C:\\path\\to\\elecxzy` with where elecxzy lives:

- **Installer build**: `C:\\Users\\<your name>\\AppData\\Local\\Programs\\elecxzy` by default.
- **Zip build**: the folder you extracted it to.

With `ELECXZY_MCP_MODE` set to `true`, elecxzy starts as an MCP server with no window and connects to the running editor over a named pipe.

## Starting and stopping the server

| Keys | Command | Description |
|:---|:---|:---|
| `M-x` | `mcp-start` | Start the internal MCP server |
| `M-x` | `mcp-stop` | Stop the internal MCP server |
| `C-c m` | `mcp-toggle` | Toggle the internal MCP server |

The commands are also listed in [COMMANDLIST.md](./COMMANDLIST.md#mcp-ai-integration--ai-連携).
