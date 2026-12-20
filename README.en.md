<a name="english"></a>
[日本語](./README.md) | **English**

<p align="center">
  <img src="./public/elecxzy_repo_card.svg" width="800" alt="elecxzy - Next-generation Emacs-like modern editor">
</p>

[![Microsoft Store](https://img.shields.io/badge/Microsoft_Store-Download-0078D4?logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9P32F2WFL69M)
[![GitHub Release](https://img.shields.io/github/v/release/kurouna/elecxzy)](https://github.com/kurouna/elecxzy/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Zenn](https://img.shields.io/badge/Zenn-kurouna-blue)](https://zenn.dev/kurouna)
[![X](https://img.shields.io/badge/X-elecxzy-black)](https://x.com/elecxzy)

**A Lisp-free text editor with Emacs keybindings, featuring a built-in MCP server for AI-driven editing.**

https://github.com/user-attachments/assets/ea817cb4-85c9-4225-9425-5c61915823ab

## Why elecxzy

- **Emacs editing, no setup.** `C-x C-f`, the kill ring, registers, rectangles, recursive window splits and `winner-mode` work right after installation. There is no Lisp; configuration is plain JSON.
- **An editor AI can drive.** The built-in MCP server lets AI assistants such as Claude Desktop, Claude Code and Google Antigravity read and edit your buffers, and the editor can call AI CLIs itself.
- **Strong Japanese support.** The bundled standalone Mozc and shunti engines never fight the Emacs keys, `C-s` finds Japanese from romaji (migemo-style), and Shift_JIS or UTF-16 files open as they are.
- **Batteries included.** Git, grep, side-by-side diff, a file manager, Markdown preview, a calculator and 16 color themes come built in.

## Download

**Windows only.** The Microsoft Store version updates itself.

[![Microsoft Store](https://img.shields.io/badge/Download-Microsoft_Store-0078D4?style=for-the-badge&logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9P32F2WFL69M)

The installer (NSIS `.exe`) and zip builds are on [GitHub Releases](https://github.com/kurouna/elecxzy/releases). If the Store version feels slow, try the installer build (see the [FAQ](#faq)).

*Note: The source repository is currently private.*

## First steps

1. Started without a file, elecxzy opens a welcome screen (`*elecxzy*`) with the essential keys and where to find help.
2. `C-x C-f` opens a file and `C-x C-s` saves it. `C-g` cancels whatever is in progress.
3. Run any command with `M-x` followed by its name. If you do not know the name, `M-h` (`apropos-command`) searches the command descriptions.
4. Fonts, themes and other options are in the Settings sidebar (`C-c s`).

The [tutorial](https://kurouna.github.io/elecxzy/tutorial.html) walks through the basics, and [COMMANDLIST.md](./COMMANDLIST.md) lists every command.

## Highlights

### Editing

- Emacs editing: the kill ring (`C-w` / `M-w` / `C-y` / `M-y`), the mark, registers, rectangles, keyboard macros, `zap-to-char`, `align-regexp`, `delete-duplicate-lines` and more
- `dabbrev-expand` (`M-/`) and Completion Preview Mode, which shows the rest of a word in grey as you type
- Electric Pair, Electric Indent, re-indentation (`C-M-\`), line commenting (`C-x C-;`) and paragraph filling (`M-q`)
- Long lines can wrap at the pane edge, with Japanese line-breaking rules (`C-x x t` toggles it per buffer)
- A minibuffer calculator (`C-x * q`): sums, means and statistics of the region, base conversion, Japanese amounts such as `3百万`, and exact fractions
- Over 60 major modes, chosen from the file extension

<p align="center">
  <img src="./assets/screenshot/01-editor.png" width="720" alt="Editing with tabs and syntax highlighting (Rose Pine Dawn theme)"><br>
  <sub>Editing with tabs and syntax highlighting (Rose Pine Dawn theme)</sub>
</p>

More in [COMMANDLIST: Editing](./COMMANDLIST.md#editing--編集) and [Calculator](./COMMANDLIST.md#calculator--電卓).

### Search & navigation

- Incremental search (`C-s`), query replace (`M-%`), matching lines (`M-s o`) and `consult-line` (`M-s l`), which narrows the lines with a live preview
- Regexp search across folders (`M-x grep`), detecting each file's encoding; `*grep*` can replace the matches across files
- Avy jump (`C-'`) to anywhere on screen, and word motion that understands Japanese text and `snake_case`
- Side-by-side comparison of two files or folders (`M-x diff`), with keys that follow Emacs' ediff

<p align="center">
  <img src="./assets/screenshot/04-consult-line.png" width="720" alt="consult-line narrowing the lines of the buffer (Gruvbox theme)"><br>
  <sub><code>consult-line</code> (<code>M-s l</code>) narrowing the lines of the buffer (Gruvbox theme)</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/06-avy.png" width="720" alt="Avy jump labels on screen (Forest theme)"><br>
  <sub>Avy jump (<code>C-'</code>): type a label to move there (Forest theme)</sub>
</p>

More in [COMMANDLIST: Navigation & Search](./COMMANDLIST.md#navigation--search--移動と検索) and [Compare Files](./COMMANDLIST.md#compare-files--ファイルの比較).

### Windows & sidebars

- Recursive window splits and resizing, rotating and flipping the layout (`C-x w`), and layout history (`C-c <Left>` / `C-c <Right>`)
- xyzzy-style file tabs (hidden by default)
- Sidebars: Filer, Workspace (compatible with VS Code's `.code-workspace`), Outline, Kill Ring, Registers, Undo History, Recent Files, Bookmarks and Settings
- Git sidebar (`C-c g`): changes and diffs, a commit graph, commit, push, pull and tags. The first commit (or other write) in a repository asks whether to trust it
- An interactive shell (`M-x shell`) and one-off commands (`M-!` / `M-|`)

<p align="center">
  <img src="./assets/screenshot/02-window-split.png" width="720" alt="Three panes: shell, Markdown preview and code (Tokyo Night theme)"><br>
  <sub>Three panes: shell, Markdown preview and code (Tokyo Night theme)</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/07-git-sidebar.png" width="720" alt="Git sidebar with history and changes (Slate Dark theme)"><br>
  <sub>Git sidebar with history and changes (Slate Dark theme)</sub>
</p>

More in [COMMANDLIST: Windows & Buffers](./COMMANDLIST.md#windows--buffers--ウィンドウとバッファ) and [Sidebars](./COMMANDLIST.md#sidebars--サイドバー).

### Japanese input

- **Japanese Input Method** in Settings picks the Windows IME (`os`, the default), the bundled Mozc (`mozc`) or the bundled shunti (`shunti`)
- The bundled engines work in the editor and the minibuffer and draw the candidate window in the editor's own font and theme, with reconversion, commit undo and a user dictionary (which can import a Microsoft IME export)
- Their learning and dictionary live in elecxzy's own folder and never touch the Mozc data of Emacs or Google Japanese Input

<p align="center">
  <img src="./assets/screenshot/18-mozc.png" width="720" alt="Converting Japanese with the bundled standalone Mozc and its candidate window (Tokyo Night theme)"><br>
  <sub>Converting Japanese with the bundled standalone Mozc (Tokyo Night theme)</sub>
</p>

More in [COMMANDLIST: Input Method](./COMMANDLIST.md#input-method--入力メソッド).

### Preview & import

- Live preview for Markdown, HTML and plain text; the Markdown preview renders GitHub-style tables, task lists, footnotes and Mermaid diagrams (` ```mermaid `)
- Plain text extracted from PDF, Word (`.docx`) and Excel (`.xlsx`) files, opened read-only (up to 50MB)
- PDF export that keeps the text selectable (`M-x export-buffer-to-pdf`) and printing (`M-x print-buffer`)

More in [COMMANDLIST: Modes & Preview](./COMMANDLIST.md#modes--preview--モードとプレビュー).

### AI integration

- **MCP server**: AI assistants read and edit your open buffers and control the editor. See [MCP.en.md](./MCP.en.md) for the setup
- **AI CLI**: `M-x claude-cli` / `antigravity-cli` / `codex-cli` send an instruction and the region to an AI CLI and bring the answer back; `C-u` replaces the region with it
- **Translation**: translate the region or buffer with the engine of the sibling app [elecdex](https://github.com/kurouna/elecdex) (PLaMo 3 Translate); the text never leaves this PC

More in [COMMANDLIST: Integrations](./COMMANDLIST.md#integrations--連携).

### Look & feel

- 16 color themes (7 light / 9 dark); `M-x set-theme` previews each one live as you move through the list
- Cursor VFX (`C-c 1` to `C-c 9`) and Elenyan, a cat mascot that follows the caret
- A CRT screen effect (`M-x crt-effect-mode`), turned on automatically with the `Terminal` themes

<p align="center">
  <img src="./assets/screenshot/14-cursor-vfx.png" width="720" alt="Cursor VFX (Cute theme)"><br>
  <sub>Cursor VFX (Cute theme)</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/17-theme-e-paper.png" width="720" alt="E-Paper theme: grey paper and near-black ink"><br>
  <sub>E-Paper theme: grey paper and near-black ink</sub>
</p>

More in [COMMANDLIST: Themes](./COMMANDLIST.md#themes--テーマ) and [Cursor & Effects](./COMMANDLIST.md#cursor--effects--カーソルと演出).

<details>
<summary><b>More screenshots</b></summary>

<p align="center">
  <img src="./assets/screenshot/03-grep.png" width="720" alt="grep across files (Nord theme)"><br>
  <sub><code>M-x grep</code> across files (Nord theme)</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/05-command-palette.png" width="720" alt="M-x completion (Slate Light theme)"><br>
  <sub><code>M-x</code> completion (Slate Light theme)</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/12-file-explorer.png" width="720" alt="Filer sidebar with a folder expanded (Tokyo Night theme)"><br>
  <sub>Filer sidebar (<code>C-x d</code>) with a folder expanded (Tokyo Night theme)</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/15-workspace.png" width="720" alt="Workspace sidebar with two folders"><br>
  <sub>Workspace sidebar with two folders</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/08-settings.png" width="720" alt="Settings sidebar (Light theme)"><br>
  <sub>Settings sidebar (Light theme)</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/09-kill-ring.png" width="720" alt="Kill ring sidebar (Cyber theme)"><br>
  <sub>Kill ring sidebar (Cyber theme)</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/10-web-preview.png" width="720" alt="Web preview beside the code"><br>
  <sub>Web preview beside the code (<code>M-x navigate-url</code>, experimental)</sub>
</p>

</details>

## Customization

- **`config.json`**: editor settings. Most of them can be changed in the Settings sidebar (`C-c s`); `M-x show-config` opens the file itself.
- **`color-config.json`**: overrides theme colors (`M-x show-color-config`).
- **`keybinds.json`**: placed next to `config.json`, it overrides or removes key bindings without rebuilding (`M-x show-keybinds-config`). The notation follows Emacs, an empty string removes a binding, and `F1`–`F12` can be bound too. Mistakes are reported once in the echo line and never stop editing.

  ```json
  {
      "\\C-s": "save-buffer",
      "C-x C-r": "mark-whole-buffer",
      "F5": "revert-buffer",
      "\\C-_": ""
  }
  ```

- **Plugins**: one TypeScript file adds an `M-x` command. Plugins run in an isolated, network-blocked Web Worker and are disabled by default. See [PLUGINS.en.md](./PLUGINS.en.md) for how to write one.

## Documentation

| Document | Covers |
|:---|:---|
| [COMMANDLIST.md](./COMMANDLIST.md) | Every command and key binding |
| [Tutorial](https://kurouna.github.io/elecxzy/tutorial.html) | The basics, step by step |
| [Website](https://kurouna.github.io/elecxzy/) | Feature overview (Japanese) |
| [MCP.en.md](./MCP.en.md) | Setting up the MCP server |
| [PLUGINS.en.md](./PLUGINS.en.md) | Writing plugins |
| [RELEASE_NOTES.md](./RELEASE_NOTES.md) | Changes in each version |
| [Zenn](https://zenn.dev/kurouna) | Articles on the development (Japanese) |

## FAQ

<details>
<summary><b>Is word wrap (wrapping at the window edge) supported?</b></summary>

Yes. Turn on the **Line Wrapping** setting (`M-x toggle-line-wrapping`) for every buffer, or use **`M-x toggle-truncate-lines` (`C-x x t`)** for one buffer. Unlike Emacs, it is off (lines are cut off) by default. While wrapping, `C-n` / `C-p` / `C-v` / `M-v` move by screen rows and `C-a` / `C-e` / `C-k` act on the whole line, and Japanese line-breaking rules keep punctuation off the start of a row and opening brackets off its end. To wrap between words and make `C-a` / `C-e` / `C-k` act on screen rows too, use **`M-x visual-line-mode`**. A line over 10,000 characters stays on one row, and special buffers and previews are not wrapped. To insert newlines instead, use **`M-q` (Fill Paragraph)** or **`auto-fill-mode`**.
</details>

<details>
<summary><b>Horizontal scrolling with my mouse tilt-wheel doesn't work.</b></summary>

Some mouse utilities (e.g. Logi Options) block horizontal scroll signals for applications they do not recognize. Hold **Shift** while turning the vertical wheel to scroll horizontally (when lines are not wrapped; wrapped lines do not scroll sideways).
</details>

<details>
<summary><b>The cursor is misaligned with "MS Gothic" or "MS Mincho".</b></summary>

The legacy bitmap data in these fonts conflicts with the Canvas-based text measurement. Use a modern monospace font such as **BIZ UDGothic**.
</details>

<details>
<summary><b>I see leftover files named <code>.&lt;filename&gt;.tmp-*</code> in my folder. Are they safe to delete?</b></summary>

Yes. elecxzy saves atomically (it writes a temp file, then renames it) so a crash cannot corrupt your file, and the temp file is normally removed. One is left behind when antivirus or cloud-sync software (OneDrive, Dropbox, Google Drive…) briefly locked it and the rename failed; your original file is unaffected. If it happens often, exclude the folder you edit in from that software.
</details>

<details>
<summary><b>The Microsoft Store version feels slow and uses more memory than the installer version.</b></summary>

The Store build is an MSIX/appx package, which Windows runs in a virtualized container. That layer adds overhead; it is a property of the packaging format, not a bug in elecxzy. If it becomes noticeable, open Windows **Settings → Apps → Installed apps → elecxzy → ⋯ → Advanced options** and click **Reset**, which clears the app's accumulated state. Reset also clears the app's local data, so back up `config.json`, `color-config.json` and `keybinds.json` first if you have edited them. If you do not need the Store version, the installer (NSIS `.exe`) build avoids this overhead entirely.
</details>

<details>
<summary><b>Should I use the bundled Mozc or the Windows IME?</b></summary>

The default `os` (the Windows IME) is the safe choice. The bundled standalone Mozc (`mozc`) is for people who want Mozc's conversion and an IME that never fights the Emacs keys. It works in the editor and the minibuffer; sidebar text fields (such as the Git commit message) keep using the Windows IME. **Screen reader users should stay on `os`**: the candidate window is marked up for assistive technology, but screen readers such as NVDA read the Windows IME's candidates far more reliably.
</details>

<details>
<summary><b>What is the difference between <code>mozc</code> and <code>shunti</code>?</b></summary>

Both are bundled and behave the same in elecxzy; only the conversion engine differs. `mozc` is Google's Mozc with its large dictionary and its date, calculation and emoji conversions. `shunti` is the shuntelligence Open engine, which ranks candidates with a small conversion model that looks at the surrounding words, and shows sentence-long candidates while you type. Try both and keep the one whose conversions suit you; switching keeps each one's learning.
</details>

<details>
<summary><b>Where does the bundled Mozc keep its learning and user dictionary?</b></summary>

In the Mozc Profile Directory (Settings), by default the `mozc` folder inside elecxzy's app data folder, separate from the Mozc data used by Emacs or Google Japanese Input. In the Microsoft Store version that folder lives inside the package's virtualized storage, so uninstalling (or Reset) removes the learning too.
</details>

## Under the hood

- Built with Electron, React and TypeScript; the main process and the renderer talk over IPC.
- Buffers are a piece table on a red-black tree, so large files stay cheap to edit, with delta-based undo history.
- Rendering is virtual: only the visible lines are in the DOM. Text is measured with the Canvas API, so mixed full-width and half-width characters keep their columns.
- The bundled Mozc and shunti run as separate helper processes; the editor draws the preedit and candidate window itself and decides key by key whether a key goes to the engine or to the Emacs command.

## License

This software is released under the [MIT License](./LICENSE).

### Third-party software

- **Mozc**: elecxzy bundles `mozc_emacs_helper.exe` from [mozc-emacs-standalone](https://github.com/kurouna/mozc-emacs-standalone) (BSD-3-Clause), built from [Mozc](https://github.com/google/mozc) (BSD-3-Clause) with abseil-cpp (Apache-2.0), protobuf (BSD-3-Clause), WIL (MIT), the MinGW-w64 runtime, the Mozc OSS dictionary data and japanese-usage-dictionary (BSD-2-Clause).
- **shunti**: elecxzy also bundles `shunti_emacs_helper.exe` from [shunti-emacs-standalone](https://github.com/kurouna/shunti-emacs-standalone) (MIT), built from the [shuntelligence Open](https://github.com/shuntilettuce/Japanese-IME-for-HarmonyOS-next) engine and shunti IME's input code (MIT), with its conversion model (MIT) and dictionary (MIT; the parts taken from Mozc are BSD-3-Clause, the IPAdic license and public domain).
- The license texts of both are installed next to the helpers (`resources/mozc/LICENSES`, `resources/shunti/LICENSES`) and shown by `M-x license`.
- **Translation (Built with PLaMo)**: the translation commands (`M-x translate-*`) bundle neither llama.cpp nor any model. They run the `llama-server` (llama.cpp, MIT) and the PLaMo 3 Translate model that [elecdex](https://github.com/kurouna/elecdex) downloaded into the user's own `%APPDATA%\elecdex\translate\` after asking for consent to the model's license. PLaMo 3 Translate is provided by Preferred Networks under the [PLaMo Community License](https://plamo.preferredai.jp/info/plamo-community-license-ja). When you publish a translation, say it is PLaMo 3 Translate output, and do not rely on it alone for legal, medical, financial or other important decisions. Commercial use requires registering with Preferred Networks and meeting the license's revenue condition.

## Acknowledgements

This application is deeply inspired by the design and philosophy of the following pioneering editors. We express our utmost respect and gratitude to their creators and contributors:

- **GNU Emacs**
  - Copyright (C) 1985-2024 Free Software Foundation, Inc.
  - Created by Richard Stallman

- **xyzzy**
  - Copyright (c) 1996-2005 Tetsuya Kamei
  - Copyright (c) 2012-2014 xyzzy Project
