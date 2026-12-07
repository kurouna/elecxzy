[日本語](./PLUGINS.md) | **English**

# Plugins

`elecxzy` supports small, sandboxed TypeScript plugins. Each plugin becomes one `M-x` command that transforms the text of the active buffer.

## Enabling plugins

The plugin system is **disabled by default**. Opt in with `M-x enable-plugins` (or `enablePlugins` in `config.json`).

Once enabled, drop a `.ts` file into the `plugins` folder (in the same user-data folder as `config.json`; open it with `M-x open-plugins-folder`) and it registers a new `M-x` command. The first time plugins load, the folder is created with a type-definition file (`elecxzy-plugin.d.ts`) and a `hello-world.ts` sample.

## Writing a plugin

A plugin is a single file that default-exports `{ command, description, execute(input) }`. `execute` receives a snapshot of the active buffer and returns how to change it. For example, an upcase command:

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
    return input.text.toUpperCase() // a bare string replaces the whole buffer
  },
}

export default plugin
```

### `input`

| Field | Contents |
|:---|:---|
| `text` | The whole buffer |
| `cursor` | The cursor position |
| `selection` | `{ start, length }`, or `null` without a selection |
| `fileName` | The file name |
| `language` | The major mode |

### Return value

| Return | Effect |
|:---|:---|
| A string | Replaces the whole buffer |
| `{ text, start?, length?, cursor?, select?, message? }` | A ranged edit: `start` + `length` give the range to splice, both omitted means the whole buffer. `message` is shown as one line, `[command] …` |
| `{ message }` | Shows the message only |
| `null` | Does nothing |

A plugin may also declare an optional `apiVersion: 1`; plugins declaring a newer API version than this build supports are skipped at load.

## Safety

- Plugins run in an isolated Web Worker: no Node, no DOM, no filesystem access, and the network is blocked by the app's Content-Security-Policy.
- A run that exceeds the timeout (`M-x set-plugin-timeout` or `pluginTimeout` in `config.json`; 1–60 seconds, default 5) is aborted, so a buggy plugin can never freeze the editor.

## Managing and debugging

- `M-x toggle-plugins` (or `enablePlugins` in `config.json`) turns the whole system on or off.
- After editing files, `M-x reload-plugins` reloads them.
- When a plugin does not load or behaves unexpectedly, `M-x debug-plugins` reloads everything and opens a read-only `*Plugin Report*` buffer with the per-file outcome, including full compile errors that do not fit in the echo line.

The commands are also listed in [COMMANDLIST.md](./COMMANDLIST.md#plugins--プラグイン).
