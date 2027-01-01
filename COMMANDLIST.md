# **elecxzy** Command List / コマンド一覧

Every command **elecxzy** offers, grouped by topic. Most commands run by pressing `M-x` (Alt+x) and typing the command name; commands that also have a default key binding show it in the first column.

**elecxzy** で使用できるコマンドをテーマ別にまとめた一覧です。ほとんどのコマンドは `M-x` (Alt+x) を押してコマンド名を入力すると実行できます。既定のキーバインドを持つコマンドは、表の1列目にそのキーを記載しています。

## How to Read This List / 本書の読み方

- **Keys / キー** — the default key binding. A row showing just `M-x` has no key binding: type `M-x` and then the command name. / 既定のキーバインドです。`M-x` とだけ書かれた行はキーバインドを持たず、`M-x` に続けてコマンド名を入力して実行します。
- **Command / コマンド** — the command name you type after `M-x`. Names separated by `/` are aliases of one command; `—` means the operation has no command name. / `M-x` の後に入力するコマンド名です。`/` 区切りは同じコマンドの別名、`—` はコマンド名を持たない操作です。
- Key notation follows Emacs: `C-` is Ctrl, `M-` is Alt, `SPC` is Space, `S-` / `Shift+` is Shift. `C-x C-f` means press `C-x`, release, then `C-f`. / キー表記は Emacs 流です。`C-` は Ctrl、`M-` は Alt、`SPC` は Space、`S-` / `Shift+` は Shift を表します。`C-x C-f` は `C-x` を押して離してから `C-f` を押します。
- `C-u n` before a command passes the number `n` to it (see [Basics](#basics--基本)). / コマンドの前に `C-u n` を付けると、そのコマンドに数値 `n` を渡せます（[Basics](#basics--基本) 参照）。
- Sidebar sections list only the keys unique to that sidebar; the shared ones live in [Sidebar Common Keys](#common-keys--共通キー). / サイドバーの節にはそのサイドバー固有のキーだけを載せています。共通のキーは [Sidebar Common Keys](#common-keys--共通キー) にまとめています。
- Settings tables put the toggle, `set-…` and `get-…` forms of one option on a single row: the bare name toggles it, `set-…` assigns a value, `get-…` shows the current value. / 設定の表は、1つの設定項目のトグル・`set-…`・`get-…` を1行にまとめています。名前だけのコマンドはトグル、`set-…` は値の設定、`get-…` は現在値の表示です。

## Contents / 目次

- [How to Read This List / 本書の読み方](#how-to-read-this-list--本書の読み方)
- [Basics / 基本](#basics--基本)
    - [Running Commands / コマンドの実行](#running-commands--コマンドの実行)
    - [Help & Info / ヘルプ・情報](#help--info--ヘルプ・情報)
- [Files / ファイル](#files--ファイル)
    - [Opening & Saving / 開く・保存](#opening--saving--開く・保存)
    - [Configuration Files / 設定ファイル](#configuration-files--設定ファイル)
    - [Recent Files & Bookmarks / 最近使ったファイル・ブックマーク](#recent-files--bookmarks--最近使ったファイル・ブックマーク)
    - [Compare Files / ファイルの比較](#compare-files--ファイルの比較)
- [Editing / 編集](#editing--編集)
    - [Inserting & Deleting / 挿入と削除](#inserting--deleting--挿入と削除)
    - [Kill & Yank / キルとヤンク](#kill--yank--キルとヤンク)
    - [Mark & Region / マークと選択範囲](#mark--region--マークと選択範囲)
    - [Case, Transpose & Join / 大文字小文字・入れ替え・連結](#case-transpose--join--大文字小文字・入れ替え・連結)
    - [Duplicate, Sort & Align / 複製・ソート・整列](#duplicate-sort--align--複製・ソート・整列)
    - [Indent & Comment / インデントとコメント](#indent--comment--インデントとコメント)
    - [Fill & Wrap / 折り返しと整形](#fill--wrap--折り返しと整形)
    - [Replace & Count / 置換とカウント](#replace--count--置換とカウント)
    - [Calculator / 電卓](#calculator--電卓)
    - [Undo & Redo / アンドゥ・リドゥ](#undo--redo--アンドゥ・リドゥ)
    - [Completion / 補完](#completion--補完)
    - [Registers / レジスタ](#registers--レジスタ)
    - [Rectangles / 矩形操作](#rectangles--矩形操作)
    - [Keyboard Macros / キーボードマクロ](#keyboard-macros--キーボードマクロ)
    - [Input Method / 入力メソッド](#input-method--入力メソッド)
- [Navigation & Search / 移動と検索](#navigation--search--移動と検索)
    - [Moving the Cursor / カーソル移動](#moving-the-cursor--カーソル移動)
    - [Scrolling & Recentering / スクロールと再配置](#scrolling--recentering--スクロールと再配置)
    - [Jumping / ジャンプ](#jumping--ジャンプ)
    - [Search & Replace / 検索と置換](#search--replace--検索と置換)
- [Windows & Buffers / ウィンドウとバッファ](#windows--buffers--ウィンドウとバッファ)
    - [Splitting & Resizing / 分割とサイズ変更](#splitting--resizing--分割とサイズ変更)
    - [Rearranging Layouts / レイアウトの並べ替え](#rearranging-layouts--レイアウトの並べ替え)
    - [Buffers & Tabs / バッファとタブ](#buffers--tabs--バッファとタブ)
- [Sidebars / サイドバー](#sidebars--サイドバー)
    - [Common Keys / 共通キー](#common-keys--共通キー)
    - [Filer / ファイラ](#filer--ファイラ)
    - [Workspace / ワークスペース](#workspace--ワークスペース)
    - [Recent Files / 最近使ったファイル](#recent-files--最近使ったファイル)
    - [Bookmarks / ブックマーク](#bookmarks--ブックマーク)
    - [Git](#git)
    - [Outline / アウトライン](#outline--アウトライン)
    - [Kill Ring / キルリング](#kill-ring--キルリング)
    - [Register List / レジスタ一覧](#register-list--レジスタ一覧)
    - [Undo History / Undo 履歴](#undo-history--undo-履歴)
    - [Settings Sidebar / 設定サイドバー](#settings-sidebar--設定サイドバー)
- [Modes & Preview / モードとプレビュー](#modes--preview--モードとプレビュー)
    - [Major Modes / メジャーモード](#major-modes--メジャーモード)
    - [Preview / プレビュー](#preview--プレビュー)
    - [Web (Experimental / 実験的)](#web-experimental--実験的)
- [Settings / 設定](#settings--設定)
    - [Themes / テーマ](#themes--テーマ)
    - [Display & Appearance / 表示と外観](#display--appearance--表示と外観)
    - [Editing Behavior / 編集動作](#editing-behavior--編集動作)
    - [Files & Saving / ファイルと保存](#files--saving--ファイルと保存)
    - [PDF Export / PDF 出力](#pdf-export--pdf-出力)
    - [Cursor & Effects / カーソルと演出](#cursor--effects--カーソルと演出)
    - [DateTime Format Tokens / 日時フォーマットトークン](#datetime-format-tokens--日時フォーマットトークン)
- [Integrations / 連携](#integrations--連携)
    - [Plugins / プラグイン](#plugins--プラグイン)
    - [MCP (AI Integration / AI 連携)](#mcp-ai-integration--ai-連携)
    - [AI CLI](#ai-cli)
    - [Translation / 翻訳](#translation--翻訳)
    - [Shell / シェル](#shell--シェル)

## Basics / 基本

### Running Commands / コマンドの実行
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `execute-extended-command` | Execute a command by name; candidates match words anywhere in the name, in any order | コマンド名を指定して実行します（候補は名前の途中にも、空白で区切った語の順不同でも一致） |
| `C-u` | `universal-argument` | Provide a numeric argument for the next command | 次に実行するコマンドに引数（数値）を渡します |
| `C-u C-u ...` | — | Multiply universal argument (4, 16, 64...) | 引数を累積（4, 16, 64倍...）させます |
| `C-g` | `keyboard-quit` | Cancel current command or operation | コマンドや操作を中断します |

### Help & Info / ヘルプ・情報
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `command-list` | Show this command list | コマンド一覧を表示します |
| `M-x` | `about-elecxzy` | Show the welcome screen with the essential keys and where to find help (the one shown at startup) | 基本のキーとヘルプの探し方をまとめた起動画面を表示します（起動時に表示されるもの） |
| `M-x` | `license` | Show license information | ライセンス情報を表示します |
| `M-x` | `version` | Show version information | バージョン情報を表示します |
| `M-x` | `elecxzy-uptime` | Show uptime since this elecxzy instance was started (Emacs `emacs-uptime` compatible) | この elecxzy 起動からの経過時間を表示します (Emacs `emacs-uptime` 互換) |
| `M-h` | `apropos-command` | List commands whose name or description matches a string in an `*Apropos*` buffer (`Enter` runs the command on the cursor line) | コマンド名か説明が一致するコマンドを `*Apropos*` バッファに一覧表示します（`Enter` でカーソル行のコマンドを実行） |
| `M-x` | `where-is` | Show in the echo area which keys run a command, including keys that work only in the current buffer | コマンドを実行するキーをエコー領域に表示します（今のバッファだけで効くキーも） |
| `C-x =` | `what-cursor-position` | Show the character at point with its code point, and the position in the buffer | カーソル位置の文字とその文字コード、バッファ内の位置を表示します |

## Files / ファイル

### Opening & Saving / 開く・保存
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-x C-f` | `find-file` | Open a file | ファイルを開きます |
| `C-x M-f` | `find-file-dialog` | Open a file using OS dialog | OSダイアログを使用してファイルを開きます |
| `C-x C-r` | `find-file-read-only` | Open a file as read-only | 読み取り専用でファイルを開きます |
| `C-x p f` | `project-find-file` | Narrow every file in the workspace folders (or, with no workspace open, the Git repository or current directory) live in the minibuffer and open the one you pick (space-separated AND search; Git repositories honour `.gitignore`) | ワークスペースのフォルダ（未オープン時は Git リポジトリかカレントディレクトリ）の全ファイルをミニバッファでライブ絞り込みし、選んだファイルを開きます（空白区切りの AND 検索。Git リポジトリでは `.gitignore` を反映） |
| `C-x C-s` | `save-buffer` | Save current buffer | 現在のバッファを保存します |
| `C-x s` | `save-some-buffers` | Ask about each modified file and save the ones you choose (`y`/`SPC` save, `n`/`DEL`/`Delete` skip, `!` save the rest, `.` save this one and stop, `q`/`Enter` stop); saving stops at a file that cannot be saved; with `C-u`, save all without asking | 変更のあるファイルを順に尋ねて保存します（`y`/`SPC` 保存、`n`/`DEL`/`Delete` 保存しない、`!` 残りを全部保存、`.` これを保存して終わる、`q`/`Enter` 終わる）。保存できないファイルがあれば、そこで止めます。`C-u` を付けると尋ねずに全部保存します |
| `C-x C-w` | `write-file` | Save buffer as a new file | 名前を付けて保存します |
| `C-x M-w` | `write-file-dialog` | Save buffer using OS dialog | OSダイアログを使用して保存します |
| `C-x i` | `insert-file` | Insert a file at cursor | カーソル位置にファイルを挿入します |
| `M-x` | `rename-visited-file` | Rename or move the file the current buffer visits on disk, and keep editing it under the new name | 現在のバッファが開いているファイルをディスク上でリネーム（移動）し、新しい名前のまま編集を続けます |
| `C-x C-q` | `read-only-mode` | Toggle read-only mode | 書き込み禁止状態を切り替えます |
| `C-x x g` | `revert-buffer` | Revert current buffer from disk | 現在のバッファをディスクの内容で再読込します（C-_ で revert 前へ戻せます） |
| `C-x C-c` | `quit` | Exit the application | アプリケーションを終了します |

> The Filer (`C-x d`) and Workspace (`C-c w`) sidebars are described under [Sidebars](#sidebars--サイドバー). / ファイラ（`C-x d`）とワークスペース（`C-c w`）のサイドバーは [Sidebars](#sidebars--サイドバー) を参照してください。

### Configuration Files / 設定ファイル
| Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|
| `show-config` | Open the configuration file | 設定ファイル(config.json)を開きます |
| `show-color-config` | Open the color configuration file | カラー設定ファイル(color-config.json)を開きます |

> Keybindings can be overridden in `keybinds.json`, placed next to `config.json`. / キーバインドは `config.json` と同じ場所に置いた `keybinds.json` で上書きできます。

### Recent Files & Bookmarks / 最近使ったファイル・ブックマーク
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c c` | `browse-recent-files` | Open the Recent Files Sidebar | 最近使ったファイルサイドバーを開きます |
| `M-x` | `recentf-open-files` | List recently opened files | 最近開いたファイルの一覧を表示します |
| `C-c b` / `C-x r l` | `bookmark-bmenu-list` / `browse-bookmarks` | Open the Bookmark Sidebar (Emacs compatible) | ブックマーク・サイドバーを開きます (Emacs 互換) |
| `C-x r m` | `bookmark-set` | Bookmark the current file. If already bookmarked, prints a message (Emacs compatible) | 現在開いているファイルをブックマークします。既にブックマーク済みの場合はミニバッファに通知します (Emacs 互換) |
| `M-x` | `bookmark-toggle` | Toggle bookmark for the current file | 現在開いているファイルのブックマーク をトグルします |

> The keys available inside these sidebars are listed under [Sidebars](#sidebars--サイドバー). / これらのサイドバー内で使えるキーは [Sidebars](#sidebars--サイドバー) に記載しています。

### Compare Files / ファイルの比較
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `diff` | Compare two files side by side, coloring the lines and characters that differ (open files are compared with their unsaved changes); given two folders, list which files differ | 2 つのファイルを左右に並べて比較し、違う行と文字に色を付けます（開いているファイルは未保存の内容で比べます）。2 つのフォルダを指定すると、違うファイルを一覧にします |
| `M-x` | `diff-buffers` | Compare two buffers side by side, unsaved changes included | 2 つのバッファを左右に並べて比較します（未保存の内容も含めて比べます） |
| `M-x` | `diff-buffer-with-file` | Compare the current buffer with its file on disk | 今のバッファと、保存されているファイルを比較します |
| `n` / `SPC` | `diff-next-difference` | Move to the next difference (in a diff buffer) | 次の差分へ移ります（比較画面にて） |
| `p` / `DEL` | `diff-previous-difference` | Move to the previous difference (in a diff buffer) | 前の差分へ移ります（比較画面にて） |
| `RET` | `diff-goto-source` | Open the clicked line, or the current difference, in the other window (in a diff buffer) | クリックで選んだ行、選んでいなければ今の差分の位置を、もう一方のウィンドウで開きます（比較画面にて） |
| `w` | `diff-toggle-ignore-whitespace` | Toggle ignoring whitespace differences (in a diff buffer) | 空白の違いを無視するかを切り替えます（比較画面にて） |
| `i` | `diff-toggle-ignore-case` | Toggle ignoring case differences (in a diff buffer) | 大文字と小文字の違いを無視するかを切り替えます（比較画面にて） |
| `g` / `!` | `diff-recompute` | Compare the two sides again, reading the files compared from disk again (in a diff buffer) | 左右を比べ直します。ディスクから読んで比べていたファイルは読み直します（比較画面にて） |
| `a` | `diff-copy-a-to-b` | Copy the current difference from A to B, opening B's file if needed (in a diff buffer; also the `→` button) | 今の差分を A から B へコピーします。B のファイルが開いていなければ開きます（比較画面にて。`→` ボタンでも同じ） |
| `b` | `diff-copy-b-to-a` | Copy the current difference from B to A, opening A's file if needed (in a diff buffer; also the `←` button) | 今の差分を B から A へコピーします。A のファイルが開いていなければ開きます（比較画面にて。`←` ボタンでも同じ） |
| `u` | `diff-undo-copy` | Undo the last copy, unless that buffer was edited after it (in a diff buffer) | 直前のコピーを取り消します。コピーの後にそのバッファを編集していれば取り消しません（比較画面にて） |
| `s` | `diff-save` | Save the compared files that have unsaved changes, keeping their encoding and line endings (in a diff buffer) | 未保存の変更がある比較中のファイルを、文字コードと改行コードを保ったまま保存します（比較画面にて） |
| `N` / `P` | `diff-next-file` / `diff-previous-file` | Open the next or previous differing file of the folder comparison (in a diff buffer opened from one) | フォルダ比較の次・前の「違う」ファイルの比較を開きます（フォルダ比較から開いた比較画面にて） |
| `q` | `diff-quit` | Close the diff buffer, returning to the folder comparison it was opened from | 比較画面を閉じます。フォルダ比較から開いたときはその一覧に戻ります |
| `n` / `p` | `dir-diff-next` / `dir-diff-previous` | Move to the next or previous file (in a folder comparison) | 次・前のファイルの行へ移ります（フォルダ比較の一覧にて） |
| `RET` / `f` | `dir-diff-open` | Compare the file on this line side by side, or open it when only one folder has it (in a folder comparison) | その行のファイルを左右に並べて比較します。片方のフォルダにしか無いファイルはそのまま開きます（フォルダ比較の一覧にて） |
| `=` | `dir-diff-toggle-same` | Toggle hiding the files that are the same (in a folder comparison) | 同じファイルを隠すかを切り替えます（フォルダ比較の一覧にて） |
| `g` | `dir-diff-recompute` | Compare the two folders again (in a folder comparison) | 2 つのフォルダを比べ直します（フォルダ比較の一覧にて） |
| `q` | `dir-diff-quit` | Close the folder comparison | フォルダ比較の一覧を閉じます |

> The diff buffer follows edits to open buffers, and shows each side's encoding and line endings in its header without counting them as differences. Its keys follow Emacs' ediff; `C-s`, `C-v` and `M-v` work as usual, and Shift + wheel scrolls sideways. Besides the colors, the middle column marks changed lines `~`, removed lines `-` and added lines `+`. The folder comparison marks each file `!=` (differs), `<` (only in A), `>` (only in B), `=` (same) or `??` (unreadable); it compares bytes, so files that differ only in encoding or line endings show as `!=` and open with no differences. It skips `.git` and `node_modules`, follows no links, and does not compare network (UNC) folders. / 比較画面は、開いているバッファの編集に追従します。左右の文字コードと改行コードは見出しに表示し、差分には数えません。キーは Emacs の ediff に合わせています。`C-s`・`C-v`・`M-v` はふだんどおり使え、Shift + ホイールで横にずらせます。色に加えて、真ん中の列に変更 `~`・削除 `-`・追加 `+` の印を出します。フォルダ比較の一覧は各ファイルに `!=`（違う）・`<`（A のみ）・`>`（B のみ）・`=`（同じ）・`??`（読めない）の印を付けます。バイト列で比べるので、文字コードや改行コードだけが違うファイルは `!=` になり、開くと差分 0 件です。`.git` と `node_modules` の中はたどらず、リンクもたどらず、ネットワーク（UNC）のフォルダは比べません。

## Editing / 編集

### Inserting & Deleting / 挿入と削除
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-d` | `delete-char` | Delete character at cursor | カーソル位置の文字を削除します |
| `C-h` / `Backspace` | `backward-delete-char` | Delete character before cursor | カーソルの前の文字を削除します |
| `C-o` | `open-line` | Insert a newline after cursor | カーソル位置に改行を挿入します |
| `C-x C-o` | `delete-blank-lines` | Leave just one blank line around point; delete an isolated blank line; on a non-blank line delete the blank lines that follow it | カーソル周辺の空行を1行だけ残します。単独の空行なら削除し、中身のある行では直後に続く空行を削除します |
| `C-j` | `newline-and-indent` | Newline and indent | 改行してインデントを維持します |
| `C-m` | `newline` | Insert a newline (same as Enter) | 改行を挿入します（Enter と同じ） |
| `Insert` | `toggle-overwrite-mode` | Toggle overwrite-mode | 上書きモード (Overwrite Mode) を切り替えます |
| `M-x` | `just-one-space` | Delete all but one space around point (Supports `C-u n`) | カーソル前後の空白（半角/タブ）を削除し、スペースを1つ（`C-u n` で `n` 個）挿入します |
| `C-c SPC` | `just-one-space-extended` | Delete all but one space around point, including full-width | カーソル前後の空白（半角/タブ/全角）を削除し、半角スペースを1つ挿入します |
| `M-\` | `delete-horizontal-space` | Delete all spaces and tabs around point (with a prefix argument, only those before point) | カーソル前後の空白（半角/タブ）をすべて削除します（前置引数を付けると手前だけ） |
| `M-x` | `delete-trailing-whitespace` | Delete trailing whitespace in buffer | バッファ全体の行末の空白を削除します |
| `M-x` | `delete-trailing-whitespace-region` | Delete trailing whitespace in region | 選択範囲の行末の空白を削除します |
| `M-x` | `insert-datetime` | Insert the current date and time at the cursor in the mode line clock's format (`set-display-datetime-format`), even when the clock is hidden; with a prefix argument, ask for the format (see [DateTime Format Tokens](#datetime-format-tokens--日時フォーマットトークン)) | 現在の日時を、モードラインの時計と同じ書式（`set-display-datetime-format`）でカーソル位置に挿入します。時計を表示していなくても使えます。前置引数を付けると書式を尋ねます（[DateTime Format Tokens](#datetime-format-tokens--日時フォーマットトークン) 参照） |

### Kill & Yank / キルとヤンク
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-k` | `kill-line` | Kill from cursor to end of line (Supports `C-u n`) | 行末までキルします（`C-u n` で回数指定が可能） |
| `C-w` | `kill-region` | Kill the selected region (with `kill-region-dwim` enabled, kills the previous word when no region is selected) | 選択範囲をキルします（`kill-region-dwim` が有効なときは、選択範囲が無い場合に直前の単語をキルします） |
| `M-w` | `kill-ring-save` | Copy the selected region (or current line) to kill ring (with `kill-ring-deindent-mode` enabled, the copied text is deindented by the column it starts at) | 選択範囲（または現在行）をコピーします（`kill-ring-deindent-mode` が有効なときは、コピーしたテキストが開始桁ぶん浅くなります） |
| `C-y` | `yank` | Paste from the kill ring (Supports `C-u n` for repeat, max 1000) | キルリングから貼り付け（ヤンク）します（`C-u n` で回数指定が可能、最大 1000 回） |
| `M-y` | `yank-pop` | Cycle through previous kills | キルリングを遡って貼り付けます |
| `M-x` | `kill-whole-line` | Kill the whole line (including newline) | 行全体（改行を含む）をキルします |
| `M-d` | `kill-word` | Kill word forward | 次の単語をキルします |
| `M-Backspace` | `backward-kill-word` | Kill word backward | 前の単語をキルします |
| `M-z` | `zap-to-char` | Kill through the next occurrence of a character you type (`C-u n` for the n-th, negative to search backward) | 次に入力した文字が現れるところまで、その文字を含めてキルします（`C-u n` で n 個目、負の値で手前を検索） |
| `M-Z` | `zap-up-to-char` | Same as `M-z` but stops just before the character | `M-z` と同じですが、その文字の手前で止めます |
| `M-k` | `kill-sentence` | Kill from cursor to end of sentence | 文末（句読点や行末）までキルします |
| `C-c C-k` | `kill-line-save` | Save from point to end of line (elecxzy original) | 行末（または改行）までを消さずに保存します（オリジナル） |

### Mark & Region / マークと選択範囲
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-SPC` | `set-mark-command` | Set mark at current position | 現在位置にマークをセットします |
| `C-u C-SPC` | `set-mark-command` | Pop mark from mark ring (with argument) | マークリングから位置を復元してジャンプします |
| `C-x C-x` | `exchange-point-and-mark` | Swap cursor and mark positions | カーソルとマークの位置を入れ替えます |
| `C-x h` | `mark-whole-buffer` | Mark the whole buffer | バッファ全体（全文）を選択します |
| `C-=` | `expand-region` | Expand region incrementally | 選択範囲を段階的に拡大します |
| `C-- C-=` | `contract-region` | Contract region to previous state | 選択範囲を段階的に縮小します |
| `Shift + arrow` | — | Start or extend selection toward the arrow direction. Note: selection is NOT cleared by pressing a plain (unshifted) arrow afterwards — use `C-g` or `C-SPC C-SPC` to deactivate the region explicitly. | Shift + 矢印キーで選択を開始・拡張します。一般的なエディタと異なり、選択中に Shift なしの矢印キーを押しても選択は解除されません。明示的に解除するには `C-g` または `C-SPC C-SPC` を使用してください。 |
| `Mouse drag` | — | Select from where the button was pressed to where the pointer is; dragging above or below the pane scrolls it (and left or right of it, while lines are cut off). Double-click selects a word, `Shift + click` extends the region | ボタンを押した位置からポインタの位置までを選択します。ペインの上下の外へドラッグするとスクロールします（行を切り詰めているときは左右の外でも）。ダブルクリックで単語を選択し、`Shift` + クリックで選択範囲を伸ばします |

### Case, Transpose & Join / 大文字小文字・入れ替え・連結
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-u` | `upcase-word` | Uppercase from cursor to end of word | 単語を大文字にします |
| `M-l` | `downcase-word` | Lowercase from cursor to end of word | 単語を小文字にします |
| `M-c` | `capitalize-word` | Capitalize first letter of word | 単語の先頭を大文字にします |
| `C-q` | `quoted-insert` | Insert the next key as a literal character, so `C-q Tab` types a real tab (`Tab` on its own inserts spaces) | 次に押したキーをそのまま文字として挿入します。`C-q Tab` で本物のタブ文字を入力できます（`Tab` 単体はスペースを挿入します） |
| `C-t` | `transpose-chars` | Swap characters around cursor | 文字を入れ替えます |
| `M-t` | `transpose-words` | Swap words around cursor | 単語を入れ替えます |
| `C-x C-t` | `transpose-lines` | Swap the current line with the previous one | 現在の行を前の行と入れ替えます |
| `M-x` | `transpose-sentences` | Swap the current sentence with the previous one | 現在の文を前の文と入れ替えます |
| `M-x` | `transpose-paragraphs` | Swap the current paragraph with the previous one | 現在の段落を前の段落と入れ替えます |
| `M-^` | `join-line` | Join current line with the next one | 現在の行を次の行と結合します（CJK文字間以外はスペースを挿入） |

### Duplicate, Sort & Align / 複製・ソート・整列
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c l` | `duplicate-dwim` | Duplicate the region, or the current line when nothing is selected; in rectangle mark mode the rectangle is duplicated to its right (`C-u n` for `n` copies, does not affect kill ring) | 選択範囲を、選択が無ければ現在の行を複製します。矩形マークモードでは矩形をその右隣に複製します（`C-u n` で `n` 個、キルリングは変更しません） |
| `M-x` | `duplicate-line` | Duplicate current line below regardless of the selection (`C-u n` for `n` copies, does not affect kill ring) | 選択の有無にかかわらず現在の行を次の行に複製します（`C-u n` で `n` 個、キルリングは変更しません） |
| `M-x` | `sort-lines` | Sort lines in region alphabetically | 選択範囲内の行をアルファベット順にソートします |
| `C-u M-x` | `sort-lines` | Sort lines in reverse order | 逆順（降順）で行をソートします |
| `M-x` | `delete-duplicate-lines` | Delete duplicate lines in the region, keeping the first of each | 選択範囲の重複行を削除し、同じ行のうち最初の 1 つだけを残します |
| `C-u M-x` | `delete-duplicate-lines` | Keep the last of each instead of the first | 最初ではなく最後の 1 つを残します |
| `C-u C-u M-x` | `delete-duplicate-lines` | Delete only adjacent duplicates (like `uniq`) | 隣り合った重複だけを削除します（`uniq` 相当） |
| `C-u C-u C-u M-x` | `delete-duplicate-lines` | Keep blank lines even when they are duplicated | 空行は重複していても残します |
| `M-x` | `keep-lines` | Keep only the lines matching a JavaScript regexp you enter and delete the rest, in the region or, with no region, from the cursor to the end (e.g. `error\|warn` on a log). Like Emacs, lines only partly inside that range stay. Case is ignored unless the regexp has an uppercase letter | 入力した JavaScript の正規表現に一致する行だけを残し、ほかの行を削除します。対象は選択範囲の中、選択が無ければカーソルから末尾までです（ログに `error\|warn` など）。Emacs と同じく、範囲に一部だけ入っている行は残します。大文字を含まない式では大文字小文字を区別しません |
| `M-x` | `flush-lines` | Delete the lines matching a JavaScript regexp you enter, in the region or, with no region, from the cursor to the end (`^$` deletes blank lines). A line only partly inside that range is deleted when a match lies wholly inside it. Case is ignored unless the regexp has an uppercase letter | 入力した JavaScript の正規表現に一致する行を削除します。対象は選択範囲の中、選択が無ければカーソルから末尾までです（`^$` で空行を削除）。範囲に一部だけ入っている行は、一致した所が範囲に収まっていれば削除します。大文字を含まない式では大文字小文字を区別しません |
| `M-x` | `align-regexp` | Align the lines in the region so that the first match of a regexp you enter starts at the same column (e.g. `=`, `:`, `//`) | 入力した正規表現の最初のマッチが同じ桁に来るよう、選択範囲の行を揃えます（`=`、`:`、`//` など） |

### Indent & Comment / インデントとコメント
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-M-\` | `indent-region` | Re-indent the region. Brace-based languages only (JavaScript, TypeScript, C/C++, C#, Java, Go, Rust, JSON, CSS, …); other modes are left untouched | 選択範囲を再インデントします。対象はブレースで階層を作る言語のみ（JavaScript、TypeScript、C/C++、C#、Java、Go、Rust、JSON、CSS など）。それ以外のモードでは何もしません |
| `M-x` | `indent-buffer` | Re-indent the whole buffer, with the same language limits as `indent-region` | バッファ全体を再インデントします。対象言語の条件は `indent-region` と同じです |
| `C-x TAB` | `indent-rigidly` | Indent rigidly (interactive) | 選択範囲を左右にスライド（シフト）させます |
| `M-;` | `comment-dwim` | Comment / uncomment region | 選択範囲のコメント状態を切り替えます |
| `C-x C-;` | `comment-line` | Comment / uncomment whole lines and move to the next one, so repeating it works through a block (`C-u n` for `n` lines, negative to go upwards). With a selection, every line the selection touches is toggled — including the line it ends on, unlike `M-;` — and the cursor is not moved | 行全体のコメント状態を切り替え、次の行へ移動します（連打でブロックを処理できます。`C-u n` で n 行、負の値で上方向）。選択範囲があるときは、選択が掛かった行をすべて切り替え（`M-;` と違い、選択が終わる行も含みます）、カーソルは動かしません |
| `M-x` | `comment-region` | Comment lines in region | 選択範囲をコメント化します |
| `M-x` | `uncomment-region` | Uncomment lines in region | 選択範囲のコメントを解除します |

### Fill & Wrap / 折り返しと整形
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-q` | `fill-paragraph` | Fill paragraph matching wrap column | 段落を折り返し幅に合わせて整形(ハードラップ)します |
| `M-Q` | `unfill-paragraph` | Unfill paragraph (join into a single line) | ハードラップされた段落を1行に連結します（M-qの逆） |
| `M-x` | `fill-paragraph-semlf` | Fill paragraph with semantic linefeeds: one sentence per line (long sentences still wrap at the wrap column) | 段落をセマンティック改行で整形します。1 文が 1 行になります（1 行に収まらない長い文は折り返し幅で折り返します）|
| `C-x f` | `set-wrap-column` | Set the column that `fill-paragraph` and Auto Fill Mode wrap at, as Emacs' fill-column (`C-u` uses the current column, `C-u n` uses n). Line Wrapping on screen does not use it | `fill-paragraph` や Auto Fill Mode が改行を入れる桁 (Emacs の fill-column) を設定します (`C-u` は現在の桁、`C-u n` は n)。画面の行の折り返しには使いません |
| `M-x` | `auto-fill-mode` | Toggle auto-fill-mode | 自動改行モード (Auto Fill Mode) を切り替えます |
| `C-x x t` | `toggle-truncate-lines` | Show long lines wrapped at the pane edge, or cut off, in this buffer only (display only; no newline is inserted, unlike the fill commands above) | このバッファだけ、長い行をペインの右端で折り返して表示するか、切り詰めるかを切り替えます（表示だけで、上の整形と違い改行は入りません） |
| `M-x` | `visual-line-mode` | Wrap long lines in this buffer between words instead of inside them, and make `C-a` / `C-e` / `C-k` / `C-c C-k` act on screen rows (the mode line shows `Word`) | このバッファで長い行を単語の途中で切らずに折り返し、`C-a` / `C-e` / `C-k` / `C-c C-k` を表示行に効かせます（モードラインに `Word` と出ます） |

> Line wrapping (display) / 行の折り返し表示: unlike Emacs, long lines are cut off by default; turn wrapping on for every buffer with the Line Wrapping setting, or for one buffer with `toggle-truncate-lines` (kept for the session). While wrapping, `C-n` / `C-p` / `C-v` / `M-v` move by screen rows (`next-logical-line` / `previous-logical-line` move by whole lines) and `C-a` / `C-e` / `C-k` still act on the whole line (on the screen row with `visual-line-mode`, as does `C-c C-k`); a mark shows the continuation (↳ in the line numbers of the rows that continue a line, or, with Line Numbers off, ↩ at the right end of the rows that go on); an opening bracket is not left at the end of a row, nor punctuation at the start; a tab on a continuation row counts its width from the start of that row; ligatures (Fira Code and the like) are not drawn; a line longer than 10,000 characters stays on one row and scrolls sideways only to follow the cursor or a mouse drag past the edge (Shift + wheel does not scroll while wrapping). It does not apply to special buffers (`*grep*`, `*Buffer List*`, …) and previews, is off by default in buffers the editor made (shell, translation, …), and is suspended while the pane is narrower than 20 characters, in a file over 20 million characters or 300,000 lines, and during a rectangle selection (the mode line shows `Wrap-`, or `Word-` with `visual-line-mode`). / Emacs と違い、既定では長い行を切り詰めます。全バッファで折り返すには設定 Line Wrapping を、1 つのバッファだけなら `toggle-truncate-lines` を使います（セッションの間だけ有効）。折り返し中は `C-n` / `C-p` / `C-v` / `M-v` が表示行で動き（`next-logical-line` / `previous-logical-line` は論理行で動きます）、`C-a` / `C-e` / `C-k` は論理行全体に効きます（`visual-line-mode` では `C-c C-k` とともに表示行）。折り返しの続きには印が出ます（行番号の欄では継続行に ↳、行番号を出していないときは次へ続く表示行の右端に ↩）。始め括弧は行末に、句読点は行頭に来ないよう禁則処理をします。継続行のタブは、その表示行の頭から幅を数えます。合字のあるフォント（Fira Code など）の合字は出ません。10,000 字を超える行は 1 行のまま表示し、カーソルか、ペインの左右の外へのドラッグに合わせてだけ横にずらします（折り返し中は Shift + ホイールで横にスクロールしません）。特殊なバッファ（`*grep*`、`*Buffer List*` など）とプレビューには効かず、エディタが作ったバッファ（シェル、翻訳など）では既定で off です。ペインが 20 字より狭いとき、2,000 万字か 30 万行を超えるファイル、矩形選択の間は止まります（モードラインに `Wrap-`、`visual-line-mode` では `Word-` と出ます）。

### Replace & Count / 置換とカウント
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `replace-string` | Replace string from cursor to end | 現在位置から末尾まで文字列を置換します |
| `M-x` | `replace-string-buffer` | Replace string in entire buffer | バッファ全体の文字列を置換します |
| `M-x` | `replace-string-region` | Replace string in selected region | 選択範囲内の文字列を置換します |
| `M-=` | `count-words-region` | Count words, characters, and lines in region | 選択範囲の単語数、文字数、行数をカウントします |
| `M-x` | `count-words-buffer` | Count words, characters, and lines in buffer | バッファ全体の単語数、文字数、行数をカウントします |

> Interactive search and replace is `query-replace` (`M-%`) and `query-replace-regexp` (`C-M-%`), listed under [Search & Replace](#search--replace--検索と置換). / 対話的な検索・置換は [Search & Replace](#search--replace--検索と置換) の `query-replace`（`M-%`）と `query-replace-regexp`（`C-M-%`）です。

### Calculator / 電卓
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-x * q` | `calc` | Ask for an expression in the minibuffer and show the result in the echo area | ミニバッファで数式を尋ね、結果をエコー行に表示します |
| `C-u C-x * q` | `calc` | Insert the result at point (replacing the region if one is active) | 結果をカーソル位置に挿入します（選択範囲があれば置き換えます） |
| `C-x * e` | `calc-eval-region` | Replace the selected expression, or the one at point, with its value | 選択した数式（無ければカーソル位置の数式）を計算結果に置き換えます |
| `C-u C-x * e` | `calc-eval-region` | Keep the expression and append ` = result` after it | 数式を残したまま、後ろに ` = 結果` を追加します |
| `M-x` | `calc-random` | Ask for a range such as `1..100` and insert a random number, or that many numbers with a prefix argument | `1..100` のような範囲を尋ね、乱数を挿入します（前置引数を付けると、その個数だけ 1 行に 1 つずつ）|
| `C-x * s` | `calc-sum-region` | Add up every number in the region, with the count and the mean | 選択範囲の数値をすべて合計し、件数と平均も表示します |
| `C-u C-x * s` | `calc-sum-region` | Insert the total at point as well | 合計をカーソル位置にも挿入します |
| `C-x * a` | `calc-average-region` | Show the mean of the numbers in the region | 選択範囲の数値の平均を表示します |
| `C-x * m` | `calc-median-region` | Show the median of the numbers in the region | 選択範囲の数値の中央値を表示します |
| `C-x * d` | `calc-stddev-region` | Show the sample standard deviation of the numbers in the region | 選択範囲の数値の標準偏差（標本）を表示します |
| `M-x` | `calc-max-region` | Show the largest number in the region | 選択範囲の最大値を表示します |
| `M-x` | `calc-min-region` | Show the smallest number in the region | 選択範囲の最小値を表示します |
| `M-x` | `calc-count-region` | Show how many numbers the region contains | 選択範囲に数値がいくつあるかを表示します |
| `M-x` | `calc-product-region` | Multiply the numbers in the region together | 選択範囲の数値をすべて掛け合わせます |
| `M-x` | `calc-variance-region` | Show the sample variance of the numbers in the region | 選択範囲の数値の分散（標本）を表示します |
| `M-x` | `calc-mode-region` | Show which number appears most often in the region | 選択範囲でいちばん多く出た数値を表示します |
| `C-x * t` | `calc-stats-region` | Show a full summary in `*Calc Statistics*`: count, sum, mean, median, min, max, range, variance, standard deviation and quartiles | `*Calc Statistics*` に一覧を表示します（件数・合計・平均・中央値・最小・最大・範囲・分散・標準偏差・四分位数） |
| `C-u C-x * t` | `calc-stats-region` | Insert the summary at point instead of opening the buffer | バッファを開かず、一覧をカーソル位置に挿入します |
| `C-x * x` | `calc-hex-region` | Rewrite the whole numbers in the region as hexadecimal (`0xFF`) | 選択範囲の整数を 16 進表記（`0xFF`）に書き換えます |
| `C-x * b` | `calc-binary-region` | Rewrite them as binary (`0b1010`) | 2 進表記（`0b1010`）に書き換えます |
| `C-x * o` | `calc-octal-region` | Rewrite them as octal (`0o17`) | 8 進表記（`0o17`）に書き換えます |
| `C-x * n` | `calc-decimal-region` | Rewrite them as plain decimal | 10 進表記に書き換えます |

> The result of every calculator command also goes to the kill ring, so `C-y` pastes it — except `calc-eval-region` and `calc-random`, whose answers land in the buffer already. The previous answer is available as `ans` in the next expression. / 各コマンドの結果はキルリングにも入るので `C-y` で貼れます（答えが最初からバッファに入る `calc-eval-region` と `calc-random` は除きます）。直前の答えは次の式で `ans` として参照できます。

> The base conversions read `0x` / `0b` / `0o` as well, so hexadecimal to binary takes one step. Decimals, identifiers such as `utf8`, thousands separators and integers beyond 2^53 are left untouched, and the whole rewrite is a single undo step. / 基数変換は `0x` / `0b` / `0o` も読むので、16 進から 2 進も一度で通ります。小数・`utf8` のような識別子・3 桁区切り・2^53 を超える整数には触れません。書き換え全体は 1 回の undo で戻ります。

> The aggregates cover the basic spreadsheet functions — sum, average, median, max, min, count, product, variance, standard deviation and mode. Every one of them takes a prefix argument to insert its value at point, and reads a rectangular selection as a single column of a table. In the region, `0xFF`, `0b1010` and `0o17` count as one number each, and digits inside a name such as `sha256` are not counted. / 集計コマンドは、表計算の基本的な関数（合計・平均・中央値・最大・最小・個数・積・分散・標準偏差・最頻値）をひととおり備えています。いずれも前置引数でカーソル位置に値を挿入でき、矩形選択なら表の 1 列として読みます。範囲の中の `0xFF`・`0b1010`・`0o17` はそれぞれ 1 つの数として読み、`sha256` のような名前の中の数字は数えません。

**Rewriting the numbers in the region / 選択範囲の数値を書き換える**

| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `calc-percentage-region` | Rewrite each number as its share of the total in percent | 各数値を合計に対する構成比（%）に書き換えます |
| `M-x` | `calc-difference-region` | Rewrite each number as the change from the previous one (the first becomes 0) | 各数値を前の値との差に書き換えます（先頭は 0） |
| `M-x` | `calc-cumulative-region` | Rewrite each number as a running total | 各数値を累積和に書き換えます |
| `M-x` | `calc-normalize-region` | Rewrite each number as a z-score, centred on the mean | 各数値を z 得点（平均 0・標準偏差 1）に書き換えます |
| `M-x` | `calc-round-region` | Round each number, taking the number of decimals from a prefix argument | 各数値を丸めます（桁数は前置引数で指定） |
| `M-x` | `calc-scale-region` | Multiply every number by a factor asked for in the minibuffer (an expression is fine) | ミニバッファで尋ねた倍率を全数値に掛けます（式でも書けます） |
| `M-x` | `calc-tsubo-region` | Convert areas from square metres to tsubo | 面積を平方メートルから坪に換算します |
| `M-x` | `calc-square-meter-region` | Convert areas from tsubo to square metres | 面積を坪から平方メートルに換算します |
| `M-x` | `calc-tax-included-region` | Add consumption tax at 10% | 消費税を加えます（既定 10%） |
| `C-u 8 M-x` | `calc-tax-included-region` | Add consumption tax at the rate given as a prefix argument | 前置引数で与えた税率で加えます |
| `C-u M-x` | `calc-tax-included-region` | Ask for the tax rate in the minibuffer | 税率をミニバッファで尋ねます |
| `M-x` | `calc-tax-excluded-region` | Take consumption tax off at 10%; prefix arguments work as above | 消費税を差し引きます（既定 10%。前置引数は上と同じ） |
| `M-x` | `calc-withholding-region` | Replace each fee with the Japanese withholding tax due on it | 各報酬額を源泉徴収税額に置き換えます |
| `M-x` | `calc-factorize-region` | Rewrite each whole number as a product of primes (`2^3 * 3^2 * 5`) | 各整数を素因数分解（`2^3 * 3^2 * 5`）に書き換えます |
| `M-x` | `calc-fraction-region` | Rewrite each decimal as the simplest fraction that matches it | 各小数を、それに合う最も簡単な分数に書き換えます |

> These rewrite the buffer, so they refuse a read-only buffer and a rectangular selection, and each rewrite is a single undo step. The number of values never changes, so a column stays lined up with its neighbours. / これらは本文を書き換えるため、読み取り専用バッファと矩形選択では実行しません。書き換えは 1 回の undo で戻り、数値の個数は変わらないので隣の列とずれません。

**Analysis / 分析**

| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `calc-return-region` | Show the total and per-period return of a price series | 価格の列から通算収益率と 1 期あたりの収益率を表示します |
| `M-x` | `calc-volatility-region` | Show the standard deviation of the returns of a price series | 価格の列の収益率の標準偏差（ボラティリティ）を表示します |
| `M-x` | `calc-drawdown-region` | Show the deepest peak-to-trough fall and where it happened | 最大ドローダウン（山からの最大下落率）と、その区間を表示します |
| `M-x` | `calc-loan-region` | Read a principal, an annual rate and a term, and show the monthly repayment | 借入額・年利（%）・年数を読み、毎月返済額と総返済額を表示します |
| `M-x` | `calc-gcd-region` | Show the greatest common divisor of the selected whole numbers | 選択範囲の整数の最大公約数を表示します |
| `M-x` | `calc-lcm-region` | Show the least common multiple of the selected whole numbers | 選択範囲の整数の最小公倍数を表示します |
| `M-x` | `calc-sequence-region` | Guess whether the numbers are arithmetic, geometric or polynomial, and predict the next term | 数列が等差・等比・多項式のどれかを見立て、次の項を予測します |
| `M-x` | `calc-manuscript-region` | Show the character count, manuscript sheets, paragraphs and reading time | 文字数・400 字詰め原稿用紙の枚数・段落数・読了時間を表示します |

> These only read the region. Like the aggregates, they take a prefix argument to insert the value at point and understand a rectangular selection as one column. / これらは範囲を読むだけです。集計コマンドと同じく、前置引数で値をカーソル位置に挿入でき、矩形選択は 1 列として読みます。

**For mathematicians / 数学向け**

| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `calc-exact-region` | Add up the selected numbers exactly, fractions included, with no floating point at any step | 選択範囲の数値を、分数も含めて、浮動小数を一切通さずに厳密に合計します |
| `M-x` | `calc-identify-region` | Look for a closed form matching the first selected decimal, such as `pi^2/6` or `phi` | 先頭の小数に当てはまる閉じた形（`pi^2/6`、`phi` など）を探します |
| `M-x` | `calc-continued-fraction-region` | Expand the first selected number as a continued fraction, with its best convergent | 先頭の数を連分数に展開し、最良の収束分数も表示します |
| `M-x` | `calc-number-theory-region` | List the factorization, divisor count and sum, totient and Moebius value of each whole number in `*Calc Number Theory*` | 各整数の素因数分解・約数の個数と和・オイラー φ・メビウス μ を `*Calc Number Theory*` に一覧します |
| `M-x` | `calc-bezout-region` | Solve `a x + b y = gcd` for the two selected numbers, adding the modular inverse when they are coprime | 選択した 2 数について `a x + b y = gcd` を解きます（互いに素なら mod 逆元も表示） |
| `M-x` | `calc-binomial-region` | Show the exact binomial coefficient of the two selected numbers, beyond what a double can hold | 選択した 2 数の二項係数を、double で表せない桁も含めて厳密に表示します |
| `M-x` | `calc-mod-region` | Replace the selected whole numbers with their least non-negative residues for a modulus asked in the minibuffer | ミニバッファで尋ねた法で、各整数を最小非負剰余に書き換えます |

> `calc-exact-region` reads `1/2` as one number, not as one divided by two, so `1/3` three times comes to exactly `1`. It also reads `3百万`, `1e3` and `0xFF`; dates such as `2026/09/06` are left out. `calc-identify-region` stays silent when nothing matches rather than inventing a formula, and `calc-mod-region` gives `2` for -7 mod 3, not the `-1` that a machine remainder would; integers beyond 2^53 are left untouched. / `calc-exact-region` は `1/2` を 1 つの数として読むので、`1/3` を 3 つ足すとちょうど `1` になります。`3百万`・`1e3`・`0xFF` も読み、`2026/09/06` のような日付は数えません。`calc-identify-region` は当てはまるものが無ければ式をひねり出さずに黙り、`calc-mod-region` は -7 mod 3 を（計算機の剰余が返す `-1` ではなく）`2` とします。2^53 を超える整数は書き換えません。

**Expression syntax / 式の書き方**

| | Description (English) | 説明 (日本語) |
|:---|:---|:---|
| `+ - * / % ^` | Arithmetic; `^` is exponentiation and is right-associative | 四則演算。`^` は冪乗（右結合）です |
| `& \| << >> ~` | Bitwise operations on 32-bit integers (`xor` is a function) | 32 ビット整数のビット演算（排他的論理和は `xor` 関数） |
| `!` | Factorial, written after the number | 階乗。数値の後ろに書きます |
| `0xff` `0b1010` `0o17` | Hexadecimal, binary and octal literals; integer results show hex and binary too | 16 進・2 進・8 進リテラル。整数の結果には 16 進と 2 進も併記されます |
| `sqrt` `abs` `round` `log` `sin` … | Functions; `round(x, n)` takes digits and `log(x, b)` takes a base | 関数。`round(x, n)` は桁数、`log(x, b)` は底を取れます |
| `min` `max` `avg` `sum` `gcd` `lcm` `hypot` | Functions taking any number of arguments | 引数をいくつでも取れる関数 |
| `rad` `deg` | Convert between degrees and radians for the trigonometric functions | 三角関数のための度とラジアンの変換 |
| `pi` `e` `tau` `phi` | Mathematical constants | 数学定数 |
| `ans` | The previous answer | 直前の答え |
| `percent` `permille` `bp` | Ratios — `0.01`, `0.001` and `0.0001` — so `1200*3.5*percent` is 42 and `25*bp` is 0.0025 | 割合。`0.01`・`0.001`・`0.0001` なので `1200*3.5*percent` は 42、`25*bp` は 0.0025 です |
| `man` `oku` `cho` | 万 `1e4`, 億 `1e8` and 兆 `1e12`, so a statement can be typed as it is read | 万 `1e4`・億 `1e8`・兆 `1e12`。決算の数字を読んだまま打てます |
| `k` `thousand` `million` `billion` `trillion` | The same scales in English, `1e3` through `1e12` | 同じ桁を英語で。`1e3` から `1e12` まで |
| `kb` `mb` `gb` `tb` `kib` `mib` `gib` `tib` | Data sizes in bytes, decimal (`1e3` steps) and binary (`1024` steps) | データ量（バイト）。10 進（`1e3` 刻み）と 2 進（`1024` 刻み）の両方 |
| `minute` `hour` `day` `week` | Spans of time in seconds; months and years vary in length and are deliberately absent | 時間（秒）。長さが一定でない月と年は、あえて置いていません |
| `tsubo` | Square metres in one tsubo (`400/121`), the same ratio `calc-tsubo-region` uses | 1 坪の平方メートル（`400/121`）。`calc-tsubo-region` と同じ比です |
| `1,000 + 2,310` | Thousands separators are read as part of the number, except inside a function's parentheses, where the comma separates arguments — `max(1,234)` is 234 | 3 桁区切りのカンマも数値の一部として読みます。ただし関数の括弧の中ではカンマは引数の区切りなので、`max(1,234)` は 234 です |
| `3百万` `5千` `1,500万` `2.5億` | A magnitude written after the digits — 十 百 千 万 億 兆 — reads as part of the number, and the aggregate commands read it in the buffer too | 数字の後ろに付けた位（十・百・千・万・億・兆）も数値の一部として読みます。集計コマンドもバッファ上の同じ表記を拾います |
| `１＋２` `3×4` `12÷4` | Full-width digits and `× ÷ −` are accepted as typed | 全角数字や `× ÷ −` もそのまま使えます |

> Constants are limited to values that follow from their own definition. Rates that get revised — consumption tax, exchange rates — are left out, because a stale number frozen into the calculator would not look stale; `calc-tax-included-region` takes its rate as a prefix argument instead — `C-u 8` for 8%, or a bare `C-u` to be asked — and defaults to 10%. / 定数は定義から動かない値だけにしてあります。消費税率や為替レートのような改定される数は、電卓に焼き込むと古くなったことが画面から見えないため置いていません。`calc-tax-included-region` は税率を前置引数で受け取ります（8% なら `C-u 8`、数値なしの `C-u` なら尋ねます。既定は 10%）。

> A magnitude only counts when digits come right before it, so the 千 in 千葉 and the 百 in 百貨店 stay prose. Full kanji numerals (三百万) are not read. / 位として読むのは直前に数字があるときだけなので、「千葉」の千や「百貨店」の百は地の文のままです。漢数字だけの表記（三百万）は読みません。

> Expressions are parsed by elecxzy itself — nothing is passed to a JavaScript evaluator. / 数式は elecxzy 自身が解析します。JavaScript の評価系には一切渡していません。

### Undo & Redo / アンドゥ・リドゥ
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-/` / `C-_` | `undo` | Undo the last action | 直前の操作を取り消します |
| `M-_` | `redo` | Redo the last undone action | 取り消した操作をやり直します |
| `M-x` | `playback-history` | Animate the current buffer's edit history. Rewinds to the oldest state and then redoes step-by-step back to the current state. Press any key or click to abort (jumps directly to the latest state). | 現在のバッファの編集履歴をアニメーション再生します。先頭まで一気に Undo してから、現在地まで段階的に Redo します。任意のキー入力やクリックで中断（最新状態に即座に復帰）。 |
| `C-u M-x` | `playback-history` | Faster playback (10ms interval) | 高速再生（10ms 間隔） |
| `C-u C-u M-x` | `playback-history` | Fastest playback (1ms interval; browser may clamp to ~4ms) | 超高速再生（1ms 間隔。ブラウザの仕様で実効値は約 4ms 以上） |
| `C-u <n> M-x` | `playback-history` | Playback with explicit `<n>` ms interval (max 1000ms) | `<n>` ミリ秒間隔で再生（上限 1000ms） |

> [!NOTE]
> Playback engages a read-only guard on the target buffer for the duration of the animation, so auto-save, MCP writes, and external drag-and-drop cannot corrupt intermediate states. The buffer always returns to its original state on completion or abort.
>
> プレイバック中はバッファに読み取り専用ガードがかかり、オートセーブ、MCP からの書き込み、外部ファイルのドラッグ&ドロップ等が中間状態に干渉しないよう保護されます。完了時／中断時のいずれも、バッファは必ず開始時の状態に復帰します。

> The Undo History Sidebar (`C-c u`) shows the same history as a list. / Undo 履歴サイドバー（`C-c u`）では同じ履歴を一覧から選べます。

### Completion / 補完
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-/` | `dabbrev-expand` | Dynamic word completion (repeat to cycle candidates) | 動的な単語補完 (dabbrev) を実行します（繰り返すと候補を巡回します） |
| `Tab` | — | Accept the inline completion preview when it is visible (otherwise inserts spaces). Requires `M-x completion-preview-mode` | 補完プレビューが表示されているとき、その候補を確定します（表示されていなければ従来どおりスペースを挿入）。`M-x completion-preview-mode` が必要です |

### Registers / レジスタ
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-x r s` | `copy-to-register` | Copy region to register | 選択範囲をレジスタに保存します |
| `C-x r i` | `insert-register` | Insert contents of register | レジスタの内容を挿入します |
| `C-x r SPC` | `point-to-register` | Store current position in register | 現在のカーソル位置をレジスタに保存します |
| `C-x r j` | `jump-to-register` | Jump to position / restore layout stored in register | レジスタに保存された位置へジャンプ、またはウィンドウレイアウトを復元します |
| `C-x r w` | `window-configuration-to-register` | Save current window layout to register | 現在のウィンドウレイアウトをレジスタに保存します |

> Registers are kept across sessions. `C-c r` opens the Register Sidebar. / レジスタはセッションをまたいで保持されます。`C-c r` でレジスタ・サイドバーを開けます。

### Rectangles / 矩形操作
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-x SPC` | `rectangle-mark-mode` | Toggle rectangle mark mode | 矩形選択モードを切り替えます |
| `C-x r k` | `kill-rectangle` | Kill the rectangle defined by mark and point | マークとカーソル間の矩形領域をキルします |
| `C-x r y` | `yank-rectangle` | Yank the last killed rectangle at cursor position | キルした矩形をカーソル位置にヤンク（貼り付け）します |
| `C-x r t` | `string-rectangle` | Replace rectangle contents with a string | 矩形領域の内容を指定した文字列で置換します |

### Keyboard Macros / キーボードマクロ
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-x (` | `start-kbd-macro` | Start defining a lightweight cursor-based macro | 簡易的なカーソルベースマクロの記録を開始します |
| `C-x )` | `end-kbd-macro` | Stop defining a lightweight cursor-based macro | 簡易的なカーソルベースマクロの記録を終了します |
| `C-x e` | `call-last-kbd-macro` | Execute the last defined lightweight cursor-based macro (Supports `C-u n` for repeat) | 最後に記録した簡易的なカーソルベースマクロを実行します（`C-u n` で回数指定が可能） |

### Input Method / 入力メソッド
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-\` | `toggle-input-method` | Toggle Japanese input on or off: the Windows IME, or the bundled Mozc or shunti when the input method is `mozc` or `shunti`. While composing, commit and turn it off | 日本語入力の ON/OFF を切り替えます（Windows の IME、入力方式が `mozc` / `shunti` なら同梱の Mozc / shunti）。変換中なら確定して OFF にします |
| `M-x` | `mozc-reconvert` | Convert the selected text (one line, up to 256 characters) again with the bundled Mozc (or shunti) and show it as a conversion to pick another candidate from. `RET` commits the candidate (one undo brings the original back), `C-g` puts the original text back. Japanese input turns on, as other IMEs do when they reconvert. While Mozc or shunti is on, `変換` on a selection does the same (半角/全角 and the other keys still turn it off) | 選択した文字列（1 行の中、256 文字まで）を同梱の Mozc（または shunti）で変換し直し、変換中の状態にして別の候補を選べるようにします。`RET` で候補を確定（undo 1 回で元の文字列に戻ります）、`C-g` で元の文字列に戻します。ほかの IME の再変換と同じく日本語入力は ON になります。Mozc / shunti が ON のときは、選択して `変換` キーを押しても同じです（半角/全角 などのキーは今までどおり OFF） |
| `C-Backspace` | `mozc-undo-commit` | Right after committing with the bundled Mozc (or shunti), take the committed text back to its conversion to pick again (Mozc also forgets what it learned from it). `RET` commits the new choice, `C-g` puts the committed text back, and one undo after `RET` brings the first commit back. Only while Mozc or shunti is on and before the cursor or the text changes; otherwise, and with a prefix argument, it kills the word backward, as `C-<backspace>` does in Emacs (`backward-kill-word`) | 同梱の Mozc（または shunti）で確定した直後に、確定した文字列を変換中の状態に戻して選び直せるようにします（その確定で覚えた学習も取り消します）。`RET` で選び直したものを確定、`C-g` で確定していた文字列に戻します。`RET` の後の undo 1 回で最初の確定に戻ります。Mozc か shunti が ON で、確定の後にカーソルも本文も変わっていないときだけ取り消し、それ以外と前置引数つきのときは Emacs の `C-<backspace>` と同じく前の単語をキルします（`backward-kill-word`） |
| `M-x` | `mozc-restart` | Restart the bundled Mozc (or shunti) after it failed and fell back to the Windows IME | 失敗して Windows の IME に切り替わった同梱の Mozc（または shunti）を起動し直します |
| `M-x` | `mozc-user-dict-add` | Add a word to the bundled Mozc user dictionary, asking for its reading, part of speech and comment (the selected text becomes the default word). shunti does not read this dictionary, nor the settings of `mozc-config` | 同梱の Mozc のユーザー辞書に単語を登録します。よみ・品詞・コメントを尋ねます（選択中の文字列が単語の既定値）。この辞書と `mozc-config` の設定は shunti では使いません |
| `M-x` | `mozc-user-dict-list` | List the words of the Mozc user dictionary in a `*Mozc User Dictionary*` buffer (`a` adds, `e` edits and `d` deletes the word on the line, `i` imports, `g` refreshes, `n` / `p` move between words, `q` closes) | Mozc のユーザー辞書の単語を `*Mozc User Dictionary*` バッファに一覧します（`a` 登録、`e` その行の単語を書き換え、`d` 削除、`i` 取り込み、`g` 再読込、`n` / `p` 単語の行を移動、`q` 閉じる） |
| `e` | `mozc-user-dict-edit` | Change the word on the cursor line, asking each field again with its current value (in the Mozc user dictionary list) | カーソル行の単語を、今の値を既定値にして尋ね直して書き換えます（Mozc のユーザー辞書の一覧にて） |
| `d` | `mozc-user-dict-delete` | Delete the word on the cursor line after asking (in the Mozc user dictionary list) | カーソル行の単語を、確かめてから削除します（Mozc のユーザー辞書の一覧にて） |
| `n` / `p` | `mozc-user-dict-next-word` / `mozc-user-dict-previous-word` | Move to the next or previous word, skipping the legend and headings (in the Mozc user dictionary list) | 凡例・見出しを飛ばして、次・前の単語の行へ移ります（Mozc のユーザー辞書の一覧にて） |
| `M-x` | `mozc-config` | List the settings of the bundled Mozc (punctuation, symbols, space, learning, special conversions, suggestions, secret mode…) in a `*Mozc Config*` buffer to change them (`RET` / `e` changes, `d` / `D` set one / all back to the default, `g` refreshes, `n` / `p` move between settings, `q` closes) | 同梱の Mozc の設定（句読点・記号・スペース・学習・特殊変換・サジェスト・シークレットモードなど）を `*Mozc Config*` バッファに一覧して変更します（`RET` / `e` 変更、`d` / `D` 一つ・すべてを既定に戻す、`g` 再読込、`n` / `p` 項目の行を移動、`q` 閉じる） |
| `RET` / `e` | `mozc-config-edit` | Change the setting on the cursor line: on / off settings toggle, others are picked from their choices (in the Mozc settings list) | カーソル行の設定を変えます。有効・無効は切り替え、ほかは選択肢から選びます（Mozc の設定の一覧にて） |
| `d` | `mozc-config-reset` | Set the setting on the cursor line back to its default (in the Mozc settings list) | カーソル行の設定を既定値に戻します（Mozc の設定の一覧にて） |
| `D` | `mozc-config-reset-all` | Set every setting in the list back to its default after asking (in the Mozc settings list) | 一覧のすべての設定を、確かめてから既定値に戻します（Mozc の設定の一覧にて） |
| `n` / `p` | `mozc-config-next-item` / `mozc-config-previous-item` | Move to the next or previous setting, skipping the legend and headings (in the Mozc settings list) | 凡例・見出しを飛ばして、次・前の設定の行へ移ります（Mozc の設定の一覧にて） |
| `M-x` | `shunti-config` | List the settings of the bundled shunti (space width, punctuation, digits, half-width symbols, live conversion, typo correction, candidates per page…) in a `*Shunti Config*` buffer to change them, with the same keys as `*Mozc Config*`. Changes apply from the next key, without restarting shunti (for example, turn off the full-width space to always type a half-width one) | 同梱の shunti の設定（スペースの幅・句読点・数字・半角で入れる記号・ライブ変換・打ち間違いの直し・候補の数など）を `*Shunti Config*` バッファに一覧して変更します。キーは `*Mozc Config*` と同じです。shunti を起動し直さずに次のキーから効きます（例: 全角のスペースを無効にすると、スペースはいつも半角） |
| `RET` / `e` | `shunti-config-edit` | Change the setting on the cursor line: on / off settings toggle, others are picked from their choices, symbols are typed (in the shunti settings list) | カーソル行の設定を変えます。有効・無効は切り替え、ほかは選択肢から選び、記号は打ち込みます（shunti の設定の一覧にて） |
| `d` | `shunti-config-reset` | Set the setting on the cursor line back to its default (in the shunti settings list) | カーソル行の設定を既定値に戻します（shunti の設定の一覧にて） |
| `D` | `shunti-config-reset-all` | Set every setting in the list back to its default after asking (in the shunti settings list) | 一覧のすべての設定を、確かめてから既定値に戻します（shunti の設定の一覧にて） |
| `n` / `p` | `shunti-config-next-item` / `shunti-config-previous-item` | Move to the next or previous setting, skipping the legend and headings (in the shunti settings list) | 凡例・見出しを飛ばして、次・前の設定の行へ移ります（shunti の設定の一覧にて） |
| `M-x` | `mozc-user-dict-import` | Import words from a text file with one word per line (reading, word, part of speech and comment separated by tabs), including a Microsoft IME text export. Parts of speech of Microsoft IME, ATOK and others are mapped to Mozc's as Mozc's dictionary tool does, and words whose part of speech Mozc does not have are left out | 1 行 1 語（よみ・単語・品詞・コメントをタブ区切り）のテキストファイルから単語を取り込みます。Microsoft IME の「テキストファイルで出力」もそのまま読めます。Microsoft IME・ATOK などの品詞名は Mozc の辞書ツールと同じく Mozc の品詞に読み替え、Mozc に当たる品詞が無い語は取り込みません |

> The user dictionary is kept in the Mozc Profile Directory (Settings), separate from the dictionary of Emacs or Google Japanese Input. After a change the bundled Mozc restarts to read it, keeping Mozc on or off as it was. A part of speech Mozc does not know is imported as 名詞. / ユーザー辞書は Mozc Profile Directory（Settings）にあり、Emacs や Google 日本語入力の辞書とは別です。書き換えると同梱の Mozc が起動し直して読み直します（ON / OFF はそのまま）。Mozc に無い品詞は名詞として取り込みます。

> While the bundled Mozc is composing, `RET` commits the preedit, `C-g` and `C-/` cancel it (`C-/` does not undo), arrows, `SPC` and `TAB` act on the conversion, and any other command key commits first and then runs (so `C-x u` undoes after committing). In the minibuffer, `RET` and `C-g` act only on the preedit; the next `RET` / `C-g` acts on the minibuffer. / 同梱の Mozc で未確定があるときは、`RET` で未確定を確定、`C-g` と `C-/` で未確定を取り消し（`C-/` は undo しません）、矢印・`SPC`・`TAB` は変換の操作で、それ以外のコマンドのキーは確定してから実行します（`C-x u` は確定の後で undo します）。ミニバッファでは `RET` と `C-g` は未確定にだけ効き、次の `RET` / `C-g` がミニバッファに効きます。

## Navigation & Search / 移動と検索

### Moving the Cursor / カーソル移動
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-f` / `Right` | `forward-char` | Move cursor forward one character | カーソルを右に1文字移動します |
| `C-b` / `Left` | `backward-char` | Move cursor backward one character | カーソルを左に1文字移動します |
| `C-n` / `Down` | `next-line` | Move cursor to the next line | 次の行に移動します |
| `C-p` / `Up` | `previous-line` | Move cursor to the previous line | 前の行に移動します |
| `M-x` | `next-logical-line` | Move to the next logical line, skipping the rest of a wrapped line | 折り返した行の続きを飛ばして、次の論理行へ移動します |
| `M-x` | `previous-logical-line` | Move to the previous logical line, skipping wrapped rows | 折り返した行の続きを飛ばして、前の論理行へ移動します |
| `C-a` / `Home` | `beginning-of-line` | Move to the beginning of the line | 行頭に移動します |
| `C-e` / `End` | `end-of-line` | Move to the end of the line | 行末に移動します |
| `M-m` | `back-to-indentation` | Move to the first non-whitespace character of the line | 行頭の空白を飛ばして、最初の中身のある文字へ移動します |
| `M-f` | `word-forward` | Move forward one word | 1単語分右に移動します |
| `M-b` | `word-backward` | Move backward one word | 1単語分左に移動します |
| `M-a` | `backward-sentence` | Move backward to start of sentence | 文の先頭（または前の文）に移動します |
| `M-e` | `forward-sentence` | Move forward to end of sentence | 文の末尾（句読点や行末）に移動します |
| `M-<` | `beginning-of-buffer` | Move to the beginning of the buffer | バッファの先頭に移動します |
| `M->` | `end-of-buffer` | Move to the end of the buffer | バッファの末尾に移動します |

### Scrolling & Recentering / スクロールと再配置
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-v` | `scroll-up-command` | Scroll down one page | 1ページ分下にスクロールします |
| `M-v` | `scroll-down-command` | Scroll up one page | 1ページ分上にスクロールします |
| `C-M-v` | `scroll-other-window` | Scroll the other pane down one page without leaving the current one (`C-u n` for `n` lines, negative to scroll the other way) | フォーカスを移さずに隣のペインを1ページ分下にスクロールします（`C-u n` で n 行、負の値で逆方向） |
| `C-M-V` | `scroll-other-window-down` | Same as `C-M-v` but scrolls the other pane up | `C-M-v` と同じですが、隣のペインを上にスクロールします |
| `C-l` | `recenter` | Recenter the cursor (center of window) | カーソル位置が中心になるよう画面を再配置します |
| `C-u 0 C-l` | `recenter` | Scroll so cursor is at the top of the window | カーソル行を画面の一番上に配置します |
| `C-u -1 C-l` | `recenter` | Scroll so cursor is at the bottom of the window | カーソル行を画面の一番下に配置します |
| `C-u n C-l` | `recenter` | Scroll so cursor is at the n-th line from the top | カーソル行を画面上から n 行目に配置します |

> In Markdown / HTML / Text previews, which have no cursor, `C-l` works on the last place found with `C-s` / `C-r` or chosen with `consult-line` (the start or the end after `M-<` / `M->`); once that place has scrolled off the screen (`C-v`, `C-n`, the wheel…), on the screen line nearest to it, as Emacs moves the point into the window. / カーソルの無い Markdown / HTML / Text プレビューでは、`C-l` は `C-s` / `C-r` で最後に見つけた位置か `consult-line` で選んだ行（`M-<` / `M->` の後は先頭・末尾）を基準にします。その位置が `C-v`・`C-n`・ホイールなどで画面の外に出ていれば、Emacs が point を画面内に移すのと同じく、それに近い画面端の行を基準にします。

### Jumping / ジャンプ
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-g g` / `M-g M-g` | `goto-line` | Jump to a specific line number | 指定した行番号へジャンプします |
| `M-g c` | `goto-char` | Jump to a character position from the start (newlines count as 1) | バッファ先頭からの文字数（改行は1文字としてカウント）へジャンプします |
| `M-x` | `move-to-column` | Move to a specific column on the current line | 現在の行の指定したカラムに移動します |
| `C-'` | `avy-goto-char-timer` | Jump to visible text using character labels (Can be used during isearch to jump with current query) | 画面上の文字（単語境界）へラベルを入力して高速にジャンプします (C-s/C-r の最中に実行すると現在の検索クエリを引き継いでジャンプします) |
| `C-;` | `show-line-expansion` | Show full text of the truncated line in an overlay (also triggered by clicking the `...` indicator). When text is selected, it pops up the selection instead. | 右端で切れた行をポップアップ表示します（`...` インジケーターのクリックでも実行可能）。また、選択範囲がある場合はその内容を表示します。 |

### Search & Replace / 検索と置換
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-s` | `isearch-forward` | Incremental search forward; pressing it again after a failed search wraps to the top (Supports `C-'` to trigger Avy jump) | 前方インクリメンタル検索を開始します。見つからなかったあとにもう一度押すと先頭から探し直します (`C-'` で Avy ジャンプへ移行可能) |
| `C-r` | `isearch-backward` | Incremental search backward; pressing it again after a failed search wraps to the bottom (Supports `C-'` to trigger Avy jump) | 後方インクリメンタル検索を開始します。見つからなかったあとにもう一度押すと末尾から探し直します (`C-'` で Avy ジャンプへ移行可能) |
| `C-M-s` | `isearch-forward-regexp` | Incremental search forward for a JavaScript regexp; `C-s` / `C-M-s` go to the next match and wrap as in `isearch-forward`. `^` and `$` match at each line and a match may span lines (`\n`, `\s`). While the regexp is unfinished (`foo(`) the prompt shows `[incomplete]` and the cursor stays. Case is ignored unless the regexp has an uppercase letter. Not available in previews, and `C-'` does not hand over to Avy | JavaScript の正規表現で前方インクリメンタル検索をします。`C-s` / `C-M-s` で次の一致へ進み、折り返しは `isearch-forward` と同じです。`^` と `$` は行ごとに一致し、`\n` や `\s` で行をまたぐこともできます。式が書きかけ（`foo(`）の間は問いに `[incomplete]` と出て、カーソルは動きません。大文字を含まない式では大文字小文字を区別しません。プレビューでは使えず、`C-'` で Avy へは移れません |
| `C-M-r` | `isearch-backward-regexp` | Incremental search backward for a JavaScript regexp; `C-r` / `C-M-r` go to the previous match | JavaScript の正規表現で後方インクリメンタル検索をします。`C-r` / `C-M-r` で前の一致へ戻ります |
| `M-%` | `query-replace` | Interactive search and replace | 対話的な文字列置換（y/n/!/q）を実行します |
| `C-M-%` | `query-replace-regexp` | Like `query-replace`, but searches for a JavaScript regexp from the cursor on: `\1`–`\9` in the replacement insert a group, `\&` the whole match, `\n` a newline, `\t` a tab and `\\` a backslash. `^` and `$` match at each line and a match may span lines (`\n`, `\s`); the prompt shows the replacement with the groups filled in. Case is ignored unless the regexp has an uppercase letter | `query-replace` の正規表現版です。カーソルから後ろを JavaScript の正規表現で探し、置換後の文字列では `\1`〜`\9` がグループ、`\&` が一致した全体、`\n` が改行、`\t` がタブ、`\\` がバックスラッシュになります。`^` と `$` は行ごとに一致し、`\n` や `\s` で行をまたぐこともできます。問いにはグループを展開した文字列が出ます。大文字を含まない式では大文字小文字を区別しません |
| `M-s o` | `occur` | List every line in the current buffer matching a string into an `*Occur*` buffer (`Enter` jumps to the line under the cursor) | 現在のバッファ内で一致する行を `*Occur*` バッファに一覧表示します（`Enter` でカーソル行に対応する行へジャンプ） |
| `C-o` | `occur-display-occurrence` | Show the line of the entry at point in the other window, staying in `*Occur*` | カーソル行の一致を隣のペインに表示し、`*Occur*` に留まります |
| `M-n` | `occur-next` | Move to the next match without visiting it (in `*Occur*`) | 次の一致へ移ります。開きはしません（`*Occur*` にて） |
| `M-p` | `occur-prev` | Move to the previous match without visiting it (in `*Occur*`) | 前の一致へ移ります。開きはしません（`*Occur*` にて） |
| `M-g n` / `M-g M-n` / ``C-x ` `` | `next-error` | Visit the next grep or occur match (`*grep*` / `*Occur*` mark it with `=>` and the match is highlighted briefly); with `C-u`, start again from the first | 次の grep・occur の一致へ飛びます（`*grep*` / `*Occur*` のその行に `=>` を出し、一致を少しのあいだ光らせます）。`C-u` を付けると最初からやり直します |
| `M-g p` / `M-g M-p` | `previous-error` | Visit the previous grep or occur match | 前の grep・occur の一致へ飛びます |
| `M-x` | `first-error` | Visit the first grep or occur match (the Nth with a numeric argument) | 最初の grep・occur の一致へ飛びます（数の前置引数で N 番目） |
| `n` | `next-error-no-select` | Show the next match in the other window, staying in `*grep*` / `*Occur*` (`C-u 3 n` moves three) | 次の一致を隣のペインに表示し、`*grep*` / `*Occur*` に留まります（`C-u 3 n` で 3 件先） |
| `p` | `previous-error-no-select` | Show the previous match in the other window, staying in `*grep*` / `*Occur*` | 前の一致を隣のペインに表示し、`*grep*` / `*Occur*` に留まります |
| `M-s l` | `consult-line` | Narrow the buffer's lines live in the minibuffer and jump (space-separated AND search, `C-n`/`C-p` to move with live preview, `Enter` to jump, `C-g` to return, `C-'` to hand off to Avy; shows up to 300 candidates at a time; also works in Markdown / HTML / Text previews, where it scrolls the preview to the matching line) | バッファの行をミニバッファでライブ絞り込みしてジャンプします（空白区切りの AND 検索、`C-n`/`C-p` で候補移動＝その場でプレビュー、`Enter` で確定、`C-g` で元の位置に復帰、`C-'` で Avy へ移行。候補表示は一度に最大 300 件。Markdown / HTML / Text プレビューでも使えます＝該当行までプレビューをスクロールします） |
| `M-x` | `grep` | Search the files under a folder for a JavaScript regexp, asking for the pattern, the file names (`*.ts;*.md`) and the folder in that order; each file's encoding is detected (Shift_JIS, UTF-16 …). Case is ignored unless the pattern has an uppercase letter; an empty file pattern searches every file. With `C-u`, search for the string as typed. Unsaved files are offered for saving first. `*grep*` colors the file names, line numbers and matches | フォルダの下のファイルを JavaScript の正規表現で検索します。検索語 → ファイル名（`*.ts;*.md`）→ フォルダの順に尋ね、ファイルごとに文字コード（Shift_JIS・UTF-16 など）を判定します。検索語に大文字が無ければ大文字小文字を区別しません。ファイル名を空にすると全部のファイルを探します。`C-u` を付けると入力した文字列そのものを探します。未保存のファイルがあれば先に保存を尋ねます。`*grep*` はファイル名・行番号・一致に色を付けます |
| `M-x` | `rgrep` | Same as `grep` (the name Emacs uses for this recursive search) | `grep` と同じです（Emacs でこの再帰検索に使う名前） |
| `Enter` / `f` / `F4` | `grep-goto-file` | Open the match on this line in the other window and move there (in `*grep*`) | この行の一致を隣のペインで開き、そこへ移ります（`*grep*` にて） |
| `C-o` | `grep-display-match` | Show the match on this line in the other window, staying in `*grep*` | この行の一致を隣のペインに表示し、`*grep*` に留まります |
| `TAB` / `M-n` | `grep-next-match` | Move to the next line with a match without opening it (in `*grep*`) | 次の一致の行へ移ります。開きはしません（`*grep*` にて） |
| `S-TAB` / `M-p` | `grep-previous-match` | Move to the previous line with a match without opening it (in `*grep*`) | 前の一致の行へ移ります。開きはしません（`*grep*` にて） |
| `}` | `grep-next-file` | Move to the first match of the next file (in `*grep*`) | 次のファイルの最初の一致へ移ります（`*grep*` にて） |
| `{` | `grep-previous-file` | Move to the last match of the previous file (in `*grep*`) | 前のファイルの最後の一致へ移ります（`*grep*` にて） |
| `g` | `grep-rerun` | Run the same search again (in `*grep*`) | 同じ条件で検索し直します（`*grep*` にて） |
| `SPC` / `DEL` | `scroll-up-command` / `scroll-down-command` | Scroll `*grep*` forward / back | `*grep*` を下（先）・上（前）へスクロールします |
| `q` | `delete-window` | Close the `*grep*` / `*Occur*` window | `*grep*` / `*Occur*` のペインを閉じます |
| `k` | `kill-grep` | Stop the running search, keeping the matches found so far (in `*grep*`) | 走っている検索を止めます。それまでの一致は残ります（`*grep*` にて） |
| `r` | `grep-query-replace` | Replace the matches listed in `*grep*`, opening each file and asking about each match (`y`/`SPC` replace, `n`/`DEL`/`Delete` skip, `!` the rest of this file, `Y` all remaining files, `N` skip the rest of this file, `.` replace and stop, `q`/`Enter`/`C-g` stop). The replacement uses Emacs syntax: `\1`…`\9` for groups, `\&` for the whole match, `\\` for a backslash, plus `\n` for a newline and `\t` for a tab; `$` is a plain character; a group the regexp does not have is refused. Files are not saved (`C-x s` saves them) | `*grep*` に並んだ一致を、ファイルを順に開きながら 1 件ずつ尋ねて置換します（`y`/`SPC` 置換、`n`/`DEL`/`Delete` 飛ばす、`!` このファイルの残りを全部、`Y` 残りのファイルも全部、`N` このファイルの残りを飛ばす、`.` 置換して終わる、`q`/`Enter`/`C-g` 終わる）。置換後の文字列は Emacs の書き方です（`\1`〜`\9` がグループ、`\&` が一致の全体、`\\` がバックスラッシュ。`\n` の改行と `\t` のタブも使えます。`$` はそのままの文字。正規表現に無いグループは断ります）。保存はしません（`C-x s` で保存できます） |

> Clicking in the text, in another window or on another file tab ends a search or replacement, as in Emacs, and then the click does its usual work: a search stays at its match (the mark keeps where it started), `query-replace` and `grep-query-replace` stop and keep what they replaced, `consult-line` returns to where it started, and Avy and the one-key prompts (`M-z`, `C-q`, `C-x r i` and so on) are canceled. The mouse wheel and the scroll bar do not end them. Prompts you type text into (`replace-string`, `keep-lines`, `string-rectangle` and so on) stay open, but if the window shows another buffer by the time you answer, nothing is changed. `M-x` runs the command in the window and buffer you are in when you press Enter. / 検索や置換の途中で本文・別のウィンドウ・別のファイルタブをクリックすると、Emacs と同じくそこで終わり、クリックはいつもどおりに働きます。検索は一致した位置に残り（始めた位置はマークに残ります）、`query-replace` と `grep-query-replace` はそれまでの置換を残して止まり、`consult-line` は始めた位置へ戻り、Avy と 1 キーを待つ問い（`M-z`・`C-q`・`C-x r i` など）は取り消されます。ホイールとスクロールバーでは終わりません。文字列を打つ問い（`replace-string`・`keep-lines`・`string-rectangle` など）は開いたままですが、答えたときにウィンドウが別のバッファを表示していれば、何も変えません。`M-x` は、Enter を押したときにいるウィンドウとバッファでコマンドを実行します。

> A regexp that repeats a repetition, such as `(a+)+$`, can take extremely long on some text, and the window does not respond until it finishes; `C-g` cannot stop it. This applies to `isearch-forward-regexp`, `isearch-backward-regexp` (which search as you type), `query-replace-regexp`, `keep-lines`, `flush-lines` and `align-regexp`. Write it without the nesting (`a+$`), and save your work before trying a complicated one. `M-x grep` searches in the background and can be stopped with `k`. / `(a+)+$` のように繰り返しをさらに繰り返す正規表現は、本文によっては非常に時間がかかり、終わるまで画面が固まります。`C-g` でも止められません。対象は `isearch-forward-regexp`・`isearch-backward-regexp`（打つたびに検索します）・`query-replace-regexp`・`keep-lines`・`flush-lines`・`align-regexp` です。`a+$` のように入れ子にせずに書き、複雑な式を試す前には保存してください。`M-x grep` は裏で検索するので、`k` で止められます。

## Windows & Buffers / ウィンドウとバッファ

### Splitting & Resizing / 分割とサイズ変更
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-x 2` | `split-window-below` | Split window horizontally | ウィンドウを上下に分割します |
| `C-x 3` | `split-window-right` | Split window vertically | ウィンドウを左右に分割します |
| `C-x 0` | `delete-window` | Close the current window | 現在のウィンドウを閉じます |
| `C-x 1` | `delete-other-windows` | Close all other windows | 他のウィンドウを閉じます |
| `C-x o` / `M-o` | `other-window` | Switch focus to another window | 他のウィンドウに移動します |
| `C-x 4 f` | `find-file-other-window` | Open a file in the other window, splitting when there is only one | ファイルを隣のウィンドウで開きます（1つしか無ければ分割します） |
| `C-x 4 b` | `switch-to-buffer-other-window` | Show a buffer in the other window, splitting when there is only one | バッファを隣のウィンドウで表示します（1つしか無ければ分割します） |
| `C-x 4 0` | `kill-buffer-and-window` | Close the current window and kill the buffer it was showing | 現在のウィンドウを閉じ、表示していたバッファも削除します |
| `C-x ^` | `enlarge-window` | Enlarge window vertically | ウィンドウを垂直方向に拡大します |
| `C-x -` | `shrink-window` | Shrink window vertically | ウィンドウを垂直方向に縮小します |
| `C-x }` | `enlarge-window-horizontally` | Enlarge window horizontally | ウィンドウを水平方向に拡大します |
| `C-x {` | `shrink-window-horizontally` | Shrink window horizontally | ウィンドウを水平方向に縮小します |
| `C-x +` | `balance-windows` | Balance all window sizes | すべてのウィンドウのサイズを均等にします |

### Rearranging Layouts / レイアウトの並べ替え
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-x w t` | `window-layout-transpose` | Transpose layout: swap row/column orientation throughout the tree | レイアウトを転置：すべての分割の縦横を入れ替えます |
| `C-x w f` | `window-layout-flip-leftright` | Mirror horizontal splits left ↔ right | 左右に並んだ分割を反転します |
| `C-x w v` | `window-layout-flip-topdown` | Mirror vertical splits top ↔ bottom | 上下に並んだ分割を反転します |
| `C-x w r Right` | `window-layout-rotate-clockwise` | Rotate the entire window layout 90° clockwise | ウィンドウレイアウト全体を時計回りに 90° 回転します |
| `C-x w r Left` | `window-layout-rotate-anticlockwise` | Rotate the entire window layout 90° counter-clockwise | ウィンドウレイアウト全体を反時計回りに 90° 回転します |
| `C-x w o Right` | `rotate-windows` | Cyclically rotate buffer contents through panes forward in tree-order; the active pane follows its buffer | バッファ内容をペイン間で前向きに循環シフトします。アクティブペインは自分のバッファを追って移動します |
| `C-x w o Left` | `rotate-windows-back` | Same as above but backward through tree-order | 同上、ただし後ろ向きに循環シフトします |
| `C-c Left` | `winner-undo` | Restore the previous window layout — undoes a split, close, resize or reshape | 直前のウィンドウ構成に戻します（分割・クローズ・サイズ変更・並べ替えを取り消せます） |
| `C-c Right` | `winner-redo` | Redo the window layout undone by `winner-undo` | `winner-undo` で戻した構成をやり直します |

### Buffers & Tabs / バッファとタブ
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-x b` | `switch-to-buffer` | Switch to another buffer | バッファを切り替えます（補完候補あり） |
| `C-x C-b` | `list-buffers` | Show a list of all open buffers | バッファ一覧を表示します |
| `C-x x i` | `insert-buffer` | Insert the whole text of another buffer at cursor (cursor stays at the start, mark at the end) | 別のバッファの内容をカーソル位置に挿入します（カーソルは先頭、マークは末尾に置きます） |
| `C-x k` | `kill-buffer` | Close the current buffer | バッファを閉じます |
| `C-Tab` | `next-tab` | Switch to the next tab in tab order (only while the file tab bar is shown) | タブ順で次のタブに切り替えます（ファイルタブ表示中のみ） |
| `C-S-Tab` | `previous-tab` | Switch to the previous tab in tab order (only while the file tab bar is shown) | タブ順で前のタブに切り替えます（ファイルタブ表示中のみ） |
| `M-x` | `scratch-buffer` | Switch to `*scratch*`, creating it if it does not exist | `*scratch*` バッファに切り替えます（存在しなければ新規作成） |

Keys inside the buffer list (`C-x C-b`): / バッファ一覧（`C-x C-b`）の中で使えるキー:

| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `f` | `buffer-menu-execute` | Switch to the buffer under cursor | カーソル位置のバッファに切り替えます（バッファ一覧にて） |
| `q` | `keyboard-quit` | Quit buffer list | バッファ一覧を閉じます |

## Sidebars / サイドバー

Sidebars share one set of navigation keys. Each section below lists only the keys unique to that sidebar. / サイドバーの移動キーは共通です。以下の各節には、そのサイドバー固有のキーだけを記載しています。

### Common Keys / 共通キー
| Keys / キー | Action (English) | 操作 (日本語) |
|:---|:---|:---|
| `C-n` / `j` / `Down` | Move focus down | フォーカスを下に移動します |
| `C-p` / `k` / `Up` | Move focus up | フォーカスを上に移動します |
| `C-v` | Scroll down one page | 1ページ分下にスクロールします |
| `M-v` | Scroll up one page | 1ページ分上にスクロールします |
| `M-<` | Jump to the beginning of the list | 一覧の先頭に移動します |
| `M->` | Jump to the end of the list | 一覧の末尾に移動します |
| `C-l` | Recenter the focused item | フォーカス項目が中心になるよう画面を再配置します |
| `C-g` / `C-q` / `q` / `Esc` | Close the sidebar | サイドバーを閉じます |

Exceptions / 例外:

- **Kill Ring, Registers, Undo History** — `b` also closes the sidebar. / `b` でも閉じられます。
- **Git** — moves with `C-n` / `Down` and `C-p` / `Up` (no `j` / `k`), scrolls with `C-v` / `M-v`, jumps with `M-<` / `M->`, and has no `C-l`. / 移動は `C-n` / `Down`、`C-p` / `Up`（`j` / `k` は非対応）、スクロールは `C-v` / `M-v`、先頭・末尾は `M-<` / `M->`、`C-l` は非対応です。
- **Settings** — moves with `Up` / `Down` (no `C-n` / `C-p` / `j` / `k`, `C-v` / `M-v`, `M-<` / `M->` or `C-l`), and closes with `C-g` / `C-q` / `Esc` or a right click on the backdrop. Its own keys are listed under [Settings Sidebar](#settings-sidebar--設定サイドバー). / 移動は `Up` / `Down`（`C-n` / `C-p` / `j` / `k`、`C-v` / `M-v`、`M-<` / `M->`、`C-l` は非対応）、閉じるのは `C-g` / `C-q` / `Esc`、または背景の右クリックです。固有のキーは [Settings Sidebar](#settings-sidebar--設定サイドバー) にあります。
- **Pinned Workspace / Git** — a pinned sidebar stays open beside the editor, and both can be used. `C-g` / `q` / `Esc` return the keyboard to the editor instead of closing it; so does opening a file with `Enter` / `f` / a click in the Workspace. Clicking the editor or the sidebar moves the keyboard there, and a file opened from outside (file manager, drag & drop, menu) moves it to the editor. Keys the sidebar cannot use, such as `M-x` or `C-x C-s`, are reported in the echo area. Drag the right edge of a pinned sidebar to resize it (double-click resets it to 300px); the width is kept only while it stays pinned. / ピン留めしたサイドバーはエディタの横に表示されたままになり、両方を操作できます。`C-g` / `q` / `Esc` は閉じずにキーボードをエディタへ戻します（Workspace で `Enter` / `f` / クリックでファイルを開いたときも同様）。エディタやサイドバーをクリックするとキーボードはそちらへ移り、外部（エクスプローラ・ドラッグ＆ドロップ・メニュー）からファイルを開くとエディタへ移ります。`M-x` や `C-x C-s` などサイドバーで使えないキーは、エコー行でお知らせします。ピン留め中のサイドバーは右端をドラッグして幅を変えられ（ダブルクリックで 300px に戻る）、幅はピン留めしている間だけ保たれます。

### Filer / ファイラ
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-x d` / `C-c d` | `toggle-sidebar` | Toggle the Filer Sidebar | ファイラ・サイドバーを開閉します |
| `M-x` | `set-current-directory` | Change root to a specific directory | 指定したディレクトリをルートに設定します |

Keys inside the sidebar: / サイドバー内で使えるキー:

| Keys / キー | Action (English) | 操作 (日本語) |
|:---|:---|:---|
| `Enter` / `Click` / `f` | Open file | ファイルを開きます |
| `Space` / `Tab` / `C-f` / `l` / `Right` | Expand folder / Move to child / Preview file | フォルダを展開・子階層へ移動 / ファイルをプレビュー（閉じない）します |
| `C-b` / `h` / `b` / `Left` | Collapse folder / Move to parent | フォルダを折り畳む / 親階層へ移動します |
| `u` | Change root to parent directory | 1つ上の親フォルダをルート階層に設定します |
| `r` | Jump to root / drives | システムドライブルート（または`/`）へジャンプします |
| `g` | Reload tree | ツリー（ディレクトリ情報）を最新状態に再読み込みします |
| `d` | Move file/folder to trash | 選択中のファイルをゴミ箱へ移動、またはフォルダを再帰的にゴミ箱へ移動します |
| `c` | Create new file | 選択中のフォルダ内に新しい空ファイルを作成します |
| `C` (Shift+`c`) | Create new folder | 選択中のフォルダ内に新しいフォルダを作成します |
| `R` (Shift+`r`) | Rename selected file/folder | 選択中のファイル・フォルダの名前を変更します（ミニバッファに現在の名前が表示されます） |
| `m` | Toggle bookmark for the focused file | フォーカス中のファイルをブックマーク します／解除します（ディレクトリ行では無視されます） |
| `e` | Reveal location in file manager (Explorer/Finder) | フォーカス中のファイル／フォルダの場所をエクスプローラ（ファイルマネージャ）で表示します（ドライブ一覧では無視されます） |

### Workspace / ワークスペース
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c w` / `C-,` | `toggle-workspace-sidebar` | Toggle Workspace Sidebar; when pinned, move the keyboard between it and the editor | ワークスペースサイドバーを開閉します。ピン留め中はエディタとの間でキーボードを移します |
| `M-x` | `open-workspace` | Open a VS Code .code-workspace file | VS Code形式のワークスペースファイルを開きます |
| `M-x` | `save-workspace` | Save current workspace | ワークスペースを上書き保存します |
| `M-x` | `save-workspace-as` | Save workspace as... | ワークスペースを名前を付けて保存します |
| `C-c a` | `add-folder-to-workspace` | Add a folder to current workspace | フォルダをワークスペースに追加します |
| `M-x` | `close-workspace` | Close current workspace | ワークスペースを閉じます |

Keys inside the sidebar: / サイドバー内で使えるキー:

| Keys / キー | Action (English) | 操作 (日本語) |
|:---|:---|:---|
| `Enter` / `Click` / `f` | Open file | ファイルを開きます |
| `Space` / `Tab` / `C-f` / `l` / `Right` | Expand folder / Move to child / Preview file | フォルダを展開・子階層へ移動 / ファイルをプレビュー（閉じない）します |
| `C-b` / `h` / `b` / `Left` | Collapse folder / Move to parent | フォルダを折り畳む / 親階層へ移動します |
| `Drag & Drop Folder` | Add folder to workspace | フォルダをサイドバーにドロップして追加します |
| `a` | Add folder to workspace | フォルダをワークスペースに追加します |
| `g` | Reload tree | ツリー（ディレクトリ情報）を最新状態に再読み込みします |
| `d` | Remove root / Move to trash | ルートフォルダをワークスペースから除去、または実ファイルをゴミ箱へ移動します |
| `c` | Create new file | 選択中のフォルダ内に新しい空ファイルを作成します |
| `C` (Shift+`c`) | Create new folder | 選択中のフォルダ内に新しいフォルダを作成します |
| `R` (Shift+`r`) | Rename selected file/folder | 選択中のファイル・フォルダの名前を変更します（ミニバッファに現在の名前が表示されます） |
| `m` | Toggle bookmark for the focused file | フォーカス中のファイルをブックマーク します／解除します（ディレクトリ行・root では無視されます） |
| `s` | Pin / unpin the sidebar (keeps it open beside the editor) | サイドバーをピン留め／解除します（エディタの横に表示したままにします） |
| `e` | Reveal location in file manager (Explorer/Finder) | フォーカス中のファイル／フォルダ（root 含む）の場所をエクスプローラ（ファイルマネージャ）で表示します（missing 行では無視されます） |
| `Q` | Close workspace | ワークスペースを閉じます |

### Recent Files / 最近使ったファイル
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c c` | `browse-recent-files` | Toggle the Recent Files Sidebar | 最近使ったファイル・サイドバーを開閉します |

Keys inside the sidebar: / サイドバー内で使えるキー:

| Keys / キー | Action (English) | 操作 (日本語) |
|:---|:---|:---|
| `Enter` / `f` | Open file | ファイルを開きます |
| `Space` / `Tab` / `C-f` / `l` / `Right` | Preview file | ファイルをプレビュー（閉じない）します |
| `m` | Toggle bookmark for the focused file | フォーカス中のファイルをブックマーク します／解除します |
| `e` | Reveal location in file manager (Explorer/Finder) | フォーカス中のファイルの場所をエクスプローラ（ファイルマネージャ）で表示します |

### Bookmarks / ブックマーク
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c b` / `C-x r l` | `bookmark-bmenu-list` / `browse-bookmarks` | Open Bookmark Sidebar (Emacs compatible) | ブックマーク・サイドバーを開閉します (Emacs 互換) |
| `C-x r m` | `bookmark-set` | Bookmark the current file (no-op + echo if already bookmarked, Emacs compatible) | 現在開いているファイルをブックマークします (既に登録済みならミニバッファ通知のみ、Emacs 互換) |
| `M-x` | `bookmark-toggle` | Toggle bookmark for the current file | 現在開いているファイルをブックマーク します／解除します |

Keys inside the sidebar: / サイドバー内で使えるキー:

| Keys / キー | Action (English) | 操作 (日本語) |
|:---|:---|:---|
| `Enter` / `f` | Open file | ファイルを開きます (`.code-workspace` はワークスペースとして開きます) |
| `Space` / `Tab` / `C-f` / `l` / `Right` | Preview file | ファイルをプレビュー（閉じない）します |
| `m` | Remove bookmark | フォーカス中のブックマークを解除します |
| `e` | Reveal location in file manager (Explorer/Finder) | フォーカス中のファイルの場所をエクスプローラ（ファイルマネージャ）で表示します |

### Git
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c g` | `toggle-git-sidebar` | Toggle the Git (Source Control) Sidebar; when pinned, move the keyboard between it and the editor. Clicking the branch in a pane's mode line makes that pane active and does the same; while the sidebar is open for another pane it switches to the clicked pane instead of closing, and when pinned it always moves the keyboard to the sidebar | Git（ソース管理）サイドバーを開閉します。ピン留め中はエディタとの間でキーボードを移します。ペインのモードラインのブランチ名をクリックすると、そのペインをアクティブにして同じことをします。別のペインのために開いているときは閉じずにクリックしたペインへ切り替え、ピン留め中は常にサイドバーへキーボードを移します |

Keys inside the sidebar: / サイドバー内で使えるキー:

| Keys / キー | Action (English) | 操作 (日本語) |
|:---|:---|:---|
| `Enter` / `f` | Expand section/commit, or open the focused file's full-file diff (whole file as context) | セクション・コミットを展開、またはフォーカス中ファイルの差分をファイル全体（全行を文脈として）表示します |
| `Space` / `Tab` / `l` / `Right` | Expand section/commit, or preview the focused file's diff (compact, with a few lines of context) | セクション・コミットを展開、またはフォーカス中ファイルの差分をプレビュー（前後数行のコンパクト表示）します |
| `C-b` / `h` / `b` / `Left` | Collapse section/commit / Move to parent | セクション・コミットを折り畳む / 親へ移動します |
| `c` | Focus the commit message box | コミットメッセージ入力欄にフォーカスします |
| `Ctrl+Enter` | Commit all changes (`git add -A` + commit) | 全変更を一括コミットします（`git add -A` + commit） |
| `Ctrl+Shift+Enter` | Commit all changes and push (publishes a branch with no upstream, like VS Code) | 全変更を一括コミットして push します（upstream 未設定のブランチは VS Code 同様 publish します） |
| `C-y` | Yank (paste from clipboard if integration is on, else kill ring) | ヤンク（クリップボード連携が有効ならクリップボード、無効ならキルリングから貼り付け） |
| `P` | Push to remote; publishes the branch (`push -u origin`) when it has no upstream, like VS Code (disabled on a detached HEAD) | リモートへ push します（upstream 未設定のブランチは VS Code 同様 `push -u origin` で publish。detached HEAD では無効） |
| `F` | Pull from remote (disabled when the branch has no upstream) | リモートから pull します（upstream 未設定のブランチでは無効） |
| `R` | Discard the focused file's changes: restore a tracked file to HEAD (cannot be undone), or move an untracked file to the trash; asks for y/n confirmation | フォーカス中の変更ファイルを破棄します（tracked は HEAD へ復元＝取り消し不可、未トラックはゴミ箱へ移動。y/n 確認あり） |
| `t` | Create a lightweight tag at HEAD, named after the text in the message box | メッセージ欄のテキストを名前にした軽量タグを HEAD に作成します |
| `T` | Push all tags to the remote (`git push --tags`) | すべてのタグをリモートへ push します（`git push --tags`） |
| `g` | Reload git status & history | Git の状態と履歴を最新に再取得します |
| `s` | Pin / unpin the sidebar (keeps it open beside the editor; diffs then open in the other window) | サイドバーをピン留め／解除します（エディタの横に表示したままにします。差分は隣のウィンドウに表示されます） |

### Outline / アウトライン
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c o` | `outline-view` | Toggle the Outline Sidebar; shows headings in Markdown / HTML and declarations in TypeScript / JavaScript / Python / Go / Rust / Java / Kotlin / Dart / C# / Swift / PHP / CSS / SCSS / Less (parses up to 50,000 lines) | アウトライン・サイドバーを開閉します。Markdown / HTML は見出し、TypeScript / JavaScript / Python / Go / Rust / Java / Kotlin / Dart / C# / Swift / PHP / CSS / SCSS / Less は宣言を表示します（50,000 行まで解析） |

Keys inside the sidebar: / サイドバー内で使えるキー:

| Keys / キー | Action (English) | 操作 (日本語) |
|:---|:---|:---|
| `Enter` / `f` | Jump to heading & Close | 見出しへジャンプして閉じます |
| `Space` / `Tab` / `C-f` / `l` / `Right` | Expand heading / Move to child | 見出しを展開 / 子要素へ移動します |

### Kill Ring / キルリング
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c y` | `browse-kill-ring` | Toggle the Kill Ring Sidebar | キルリング・サイドバーを開閉します |

Keys inside the sidebar: / サイドバー内で使えるキー:

| Keys / キー | Action (English) | 操作 (日本語) |
|:---|:---|:---|
| `Enter` / `f` | Insert selected text & Close | 選択したテキストを挿入して閉じます |

### Register List / レジスタ一覧
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c r` | `browse-registers` | Toggle the Register Sidebar | レジスタ・サイドバーを開閉します |

Keys inside the sidebar: / サイドバー内で使えるキー:

| Keys / キー | Action (English) | 操作 (日本語) |
|:---|:---|:---|
| `Enter` / `f` | Jump/Insert from register & Close | レジスタの内容へジャンプまたは挿入して閉じます |

### Undo History / Undo 履歴
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c u` | `browse-undo-history` | Toggle the Undo History Sidebar | Undo 履歴サイドバーを開閉します |

Keys inside the sidebar: / サイドバー内で使えるキー:

| Keys / キー | Action (English) | 操作 (日本語) |
|:---|:---|:---|
| `Enter` / `f` | Undo to the selected entry (inclusive) & Close | 選択した項目までまとめて Undo して閉じます（その項目自体も Undo されます） |

> [!NOTE]
> Multiple undos performed via the sidebar are merged into a single redo transaction, so a single `C-/` (or `M-_`) restores everything in one step (Office-style behavior).
>
> サイドバー経由でまとめて Undo した操作は 1 つの Redo トランザクションに統合されるため、`C-/`（または `M-_`）の Redo 1 回で一括復元できます（Word/Excel と同様の挙動）。

### Settings Sidebar / 設定サイドバー
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c s` / `C-.` | `open-config` | Toggle the Settings Sidebar | 設定サイドバーを開閉します |

Keys inside the sidebar: / サイドバー内で使えるキー:

| Keys / キー | Action (English) | 操作 (日本語) |
|:---|:---|:---|
| `Up` / `Down` | Move between settings | 設定の行を移動します |
| `Home` / `End` / `PageUp` / `PageDown` | Jump to the first or last setting, or move eight rows | 先頭・末尾の設定へ移動、または 8 行ずつ移動します |
| `Space` / `Enter` | Toggle a switch, or move into the setting's input | スイッチを切り替えます。それ以外の設定では入力欄へ入ります |
| `Left` / `Right` | Decrease or increase a number, or pick the previous or next option | 数値を増減し、選択肢を前後に切り替えます |
| `/` | Move to the search box | 検索欄へ移ります |
| `Enter` (in an input) | Confirm the value and return to the setting | 値を確定して設定の行へ戻ります |
| `Esc` (in an input or button) | Discard what you typed and return to the setting | 入力を取り消して設定の行へ戻ります |
| `Esc` (in the search box) | Clear the search, or close when it is empty | 検索語を消します。空のときは閉じます |
| `C-g` / `C-q` / `Esc` | Save & Close sidebar | 設定を保存して閉じます |
| `Right Click` (Backdrop) | Save & Close sidebar | 背景の右クリックで閉じます |

## Modes & Preview / モードとプレビュー

### Major Modes / メジャーモード

A major mode decides how the buffer is syntax-highlighted and outlined. It is chosen from the file extension when a file is opened, and `M-x set-highlight-mode` changes it for the current buffer. Every mode below can also be invoked directly by name, e.g. `M-x python-mode`. / メジャーモードはバッファのシンタックスハイライトやアウトラインの解釈を決めます。ファイルを開くと拡張子から自動的に選ばれ、`M-x set-highlight-mode` で現在のバッファのモードを変更できます。以下のモードは名前を直接指定しても切り替えられます（例: `M-x python-mode`）。

| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `set-highlight-mode` | Set major mode for current buffer (with completion) | 現在のバッファのモードを設定します（補完あり） |

| Group / 分類 | Modes / モード |
|:---|:---|
| Plain text / プレーンテキスト | `fundamental-mode` `text-mode` |
| Programming / プログラミング言語 | `c-mode` `cpp-mode` `csharp-mode` `clojure-mode` `coffee-mode` (= `coffeescript-mode`) `crystal-mode` `dart-mode` `elixir-mode` `emacs-lisp-mode` `erlang-mode` `fsharp-mode` `go-mode` `groovy-mode` `haskell-mode` `java-mode` `javascript-mode` `julia-mode` `kotlin-mode` `lisp-mode` `lua-mode` `nim-mode` `objc-mode` `ocaml-mode` (= `tuareg-mode`) `perl-mode` `php-mode` `python-mode` `r-mode` `ruby-mode` `rust-mode` `scala-mode` `swift-mode` `typescript-mode` |
| Shell & script / シェル・スクリプト | `bash-mode` `bat-mode` `powershell-mode` `vim-mode` |
| Markup & documents / マークアップ・文書 | `markdown-mode` `adoc-mode` (= `asciidoc-mode`) `html-mode` `latex-mode` `svg-mode` `xml-mode` |
| Style sheets / スタイルシート | `css-mode` `less-mode` `sass-mode` `scss-mode` |
| Data & config / データ・設定 | `json-mode` `yaml-mode` `toml-mode` `ini-mode` `conf-mode` `properties-mode` `graphql-mode` `protobuf-mode` `sql-mode` `diff-mode` |
| Build & infrastructure / ビルド・インフラ | `cmake-mode` `makefile-mode` `dockerfile-mode` `nix-mode` `nginx-mode` `apache-mode` |
| Hardware description / ハードウェア記述 | `glsl-mode` `verilog-mode` `vhdl-mode` |

### Preview / プレビュー
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `C-c v` | `preview-dispatch` | Preview current buffer (Markdown/HTML/Text) | 現在のバッファをプレビューします（Markdown/HTML/Text） |
| `M-x` | `preview-html` | Preview current HTML buffer | 現在のHTMLバッファをプレビューします |
| `M-x` | `preview-markdown` | Preview current Markdown buffer | 現在のMarkdownバッファをプレビューします |
| `M-x` | `preview-text` | Preview current text buffer with word-wrap at the window edge | 現在のテキストバッファをウィンドウ幅で折り返してプレビューします |
| `C-c p` | `print-buffer` | Print active buffer | 現在のバッファを印刷します |
| `M-x` | `export-buffer-to-pdf` | Save the active buffer as a PDF whose text stays selectable; with a prefix argument the destination is typed in the minibuffer instead of a save dialog | 現在のバッファを、文字を選択できる PDF として保存します。前置引数を付けると保存ダイアログではなくミニバッファで保存先を指定します |

> Hovering a code block in the Markdown preview shows a copy button at its top right. It copies the code as displayed, without trailing newlines, to the kill ring and to the system clipboard, even when Clipboard Integration is off. / Markdown プレビューのコードブロックにマウスを乗せると、右上にコピーボタンが出ます。見えているとおりのコードを、末尾の改行を除いて、kill-ring と OS のクリップボードに入れます（設定 Clipboard Integration が OFF でもクリップボードに入ります）。

### Web (Experimental / 実験的)
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `navigate-url` | Open a URL in a preview buffer. Only `https://` and loopback `http://` (`localhost` / `127.0.0.1` / `[::1]`) are accepted; other schemes (`http://` to remote hosts, `javascript:`, `file:`, `data:`, etc.) are refused with an echo-line message. | 指定したURLをバッファ内で表示します。許可されるのは `https://` とループバック `http://`（`localhost` / `127.0.0.1` / `[::1]`）のみで、それ以外（外部ホストへの `http://`・`javascript:`・`file:`・`data:` 等）は拒否され、エコーラインに案内が表示されます |

## Settings / 設定

`C-c s` (or `C-.`) opens the Settings Sidebar, where the same options can be changed with the mouse. Settings are stored in `config.json`, colors in `color-config.json`. / `C-c s`（または `C-.`）で設定サイドバーを開くと、同じ項目をマウスで変更できます。設定は `config.json`、配色は `color-config.json` に保存されます。

### Themes / テーマ
| Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|
| `set-theme` | Select a color theme with live preview | カラーテーマを一覧から選びます（候補の移動でライブプレビュー、Esc で元に戻ります） |
| `dark-theme` | Set color theme to Dark Mode | カラーテーマをダークモードに設定します |
| `light-theme` | Set color theme to Light Mode | カラーテーマをライトモードに設定します |
| `cyber-theme` | Set color theme to Cyber Mode | カラーテーマをサイバーモードに設定します |
| `cute-theme` | Set color theme to Cute Mode | カラーテーマをキュートモードに設定します |
| `tokyo-night-theme` | Set color theme to Tokyo Night | カラーテーマを Tokyo Night に設定します |
| `rose-pine-dawn-theme` | Set color theme to Rose Pine Dawn | カラーテーマを Rose Pine Dawn に設定します |
| `gruvbox-theme` | Set color theme to Gruvbox | カラーテーマを Gruvbox に設定します |
| `nord-theme` | Set color theme to Nord | カラーテーマを Nord に設定します |
| `forest-theme` | Set color theme to Forest | カラーテーマを Forest に設定します |
| `slate-dark-theme` | Set color theme to Slate Dark | カラーテーマを Slate Dark に設定します |
| `slate-light-theme` | Set color theme to Slate Light | カラーテーマを Slate Light に設定します |
| `e-paper-theme` | Set color theme to E-Paper (grey paper e-ink display) | カラーテーマを E-Paper（灰色の紙のような電子ペーパー）に設定します |
| `terminal-green-theme` | Set color theme to Terminal Green (green phosphor CRT console) | カラーテーマを Terminal Green（緑色蛍光体の CRT コンソール）に設定します |
| `terminal-amber-theme` | Set color theme to Terminal Amber (amber phosphor CRT console) | カラーテーマを Terminal Amber（アンバー蛍光体の CRT コンソール）に設定します |
| `terminal-white-theme` | Set color theme to Terminal White (white phosphor CRT console) | カラーテーマを Terminal White（白色蛍光体の CRT コンソール）に設定します |
| `default-theme` | Set color theme to default | カラーテーマをデフォルトに戻します |

### Display & Appearance / 表示と外観
| Setting / 設定 | Commands / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| Syntax Highlighting | `font-lock-mode` / `global-font-lock-mode` / `set-font-lock-mode` / `get-font-lock-mode` | Syntax highlighting in every buffer (Emacs `font-lock-mode` compatible) | 全バッファのシンタックスハイライト（Emacs `font-lock-mode` 互換） |
| Matching Brackets | `show-paren-mode` / `set-show-paren-mode` / `get-show-paren-mode` | Highlight of the bracket next to point and its partner (Emacs `show-paren-mode` compatible) | カーソル隣の括弧と対応する括弧のハイライト（Emacs `show-paren-mode` 互換） |
| Current Line Highlight | `hl-line-mode` / `global-hl-line-mode` / `set-hl-line-mode` / `get-hl-line-mode` | Highlight of the line the cursor is on (Emacs `hl-line-mode` compatible) | カーソル行のハイライト（Emacs `hl-line-mode` 互換） |
| Line Wrapping | `toggle-line-wrapping` / `set-line-wrapping` / `get-line-wrapping` | Long lines wrap at the pane edge in every buffer (off by default; one buffer at a time with `toggle-truncate-lines`) | 全バッファで長い行をペインの右端で折り返して表示（デフォルト OFF。バッファごとには `toggle-truncate-lines`） |
| Line Numbers | `set-line-number-mode` / `get-line-number-mode` | Line numbers in the gutter (on/off) | 行番号の表示（on/off） |
| Startup Screen | `toggle-show-startup-screen` / `set-show-startup-screen` / `get-show-startup-screen` | The welcome screen (`*elecxzy*`) shown when starting without a file; off starts with an empty `*scratch*` as before (on by default, Emacs `inhibit-startup-screen` reversed) | ファイルを指定せずに起動したときの起動画面（`*elecxzy*`）。OFF にすると従来どおり空の `*scratch*` で起動します（デフォルト ON。Emacs の `inhibit-startup-screen` の逆） |
| File Tab Bar | `toggle-file-tabs` / `show-file-tabs` / `hide-file-tabs` / `get-show-file-tabs` | Tab bar listing open files above the editor | エディタの上に開いているファイルのタブバーを表示 |
| Pin Workspace Sidebar | `toggle-workspace-sidebar-pin` / `set-workspace-sidebar-pin` / `get-workspace-sidebar-pin` | Keep the Workspace sidebar open beside the editor, also after a restart (off by default) | ワークスペースサイドバーをエディタの横に表示したままにする（再起動後も表示。デフォルト OFF） |
| Pin Git Sidebar | `toggle-git-sidebar-pin` / `set-git-sidebar-pin` / `get-git-sidebar-pin` | Keep the Git sidebar open beside the editor, also after a restart (off by default) | Git サイドバーをエディタの横に表示したままにする（再起動後も表示。デフォルト OFF） |
| Date & Time | `display-datetime-mode` / `set-display-datetime-format` / `get-display-datetime-format` | Date and time in the modeline, and its format (see [DateTime Format Tokens](#datetime-format-tokens--日時フォーマットトークン)) | モードラインの日時表示と、その書式（[DateTime Format Tokens](#datetime-format-tokens--日時フォーマットトークン) 参照） |
| Git Branch | `toggle-show-git-branch` / `set-show-git-branch` / `get-show-git-branch` | The Git branch of the file in the mode line, read from `.git/HEAD` without running git (on by default; a detached HEAD shows as `HEAD@abc1234`) | モードラインにファイルの Git ブランチを表示（git を実行せず `.git/HEAD` を読みます。デフォルト ON。detached HEAD は `HEAD@abc1234` と表示） |
| IME Indicator | `set-show-ime-indicator` / `get-show-ime-indicator` | IME state indicator (on/off/auto) | IME インジケータの表示（on/off/自動判定） |
| Japanese Input Method | `set-japanese-input-method` / `get-japanese-input-method` | Japanese input through the Windows IME (`os`, default), the bundled Mozc (`mozc`) or the bundled shunti (`shunti`, the shuntelligence conversion engine) | 日本語入力に Windows の IME（`os`、既定）・同梱の Mozc（`mozc`）・同梱の shunti（`shunti`。shuntelligence の変換エンジン）のどれを使うか |
| Japanese Input Context | `toggle-japanese-input-context` / `set-japanese-input-context` / `get-japanese-input-context` | With `mozc` or `shunti`, the text before the cursor on the current line (up to 256 characters) goes to the engine as a hint when a conversion starts (shunti fits the sentence and learns from it; Mozc follows a number just before) (on by default) | `mozc` か `shunti` のとき、変換を始めるときに今の行のカーソルより前（256 文字まで）を手がかりとしてエンジンに渡す（shunti は文に合わせ、学習にも使う。Mozc は直前の数字に合わせる）（デフォルト ON） |
| Buffer Font | `set-font` / `get-font` | Font of the current buffer only | 現在のバッファだけに適用するフォント |
| Default Font | `set-default-font` / `get-default-font` | Font used when a buffer has no font of its own | バッファ固有の指定が無いときに使われるフォント |
| Font Size | `set-font-size` / `get-font-size` | Font size in points | フォントサイズ |
| Tab Width | `set-tab-width` / `get-tab-width` | Number of columns a tab occupies | タブ 1 文字分の桁数 |
| Wrap Column | `set-wrap-column` / `get-wrap-column` | Column that `fill-paragraph` and Auto Fill Mode wrap at | `fill-paragraph` や Auto Fill Mode が折り返す桁 |

> Parts of the mode line can be clicked, without moving the focus away from the text: the encoding runs `set-encoding`, the line terminator `set-line-terminator`, the mode name `set-highlight-mode`, `Wrap` / `Word` (shown while lines wrap) `toggle-truncate-lines`, the Git branch `toggle-git-sidebar`, the input method (`あ` / `A`) `toggle-input-method`, and the position (`L:12 C:4`) `goto-line`. The command acts on the pane whose mode line was clicked. Hovering shows which command an item runs. / モードラインの一部はクリックできます（本文からフォーカスは移りません）。エンコーディングで `set-encoding`、改行コードで `set-line-terminator`、モード名で `set-highlight-mode`、`Wrap` / `Word`（折り返し中に出ます）で `toggle-truncate-lines`、Git のブランチで `toggle-git-sidebar`、入力方式（`あ` / `A`）で `toggle-input-method`、位置（`L:12 C:4`）で `goto-line` を実行します。コマンドはクリックしたモードラインのペインに効きます。マウスを乗せると、その項目が実行するコマンドが表示されます。

### Editing Behavior / 編集動作
| Setting / 設定 | Commands / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| Auto Fill Mode | `auto-fill-mode` / `set-auto-fill-mode` / `get-auto-fill-mode` | Automatic line break at the wrap column while typing | 入力中に折り返し幅で自動改行するかどうか |
| Electric Pair Mode | `electric-pair-mode` / `set-electric-pair-mode` / `get-electric-pair-mode` | Typing an opening bracket or quote inserts its closing partner, and wraps the region when one is selected (off by default) | 開き括弧やクォートの入力で閉じ文字を自動挿入する（選択範囲があればそれを囲む。デフォルト OFF） |
| Electric Indent Mode | `electric-indent-mode` / `set-electric-indent-mode` / `get-electric-indent-mode` | Enter indents the new line, counting brackets with the same rule as `indent-region`; in Python and YAML a line ending in `:` goes one step deeper (off by default) | Enter で改行したとき新しい行を自動で字下げする（括弧の数え方は `indent-region` と同じ。Python・YAML では行末が `:` の行の次を 1 段深くする。デフォルト OFF） |
| Kill Region DWIM | `kill-region-dwim` / `set-kill-region-dwim` / `get-kill-region-dwim` | `C-w` without a region kills the previous word (Emacs 31.1 compatible) | 選択範囲が無いときの `C-w` で直前の単語をキルする（Emacs 31.1 互換） |
| Kill Ring Deindent Mode | `kill-ring-deindent-mode` / `set-kill-ring-deindent-mode` / `get-kill-ring-deindent-mode` | Killed or copied text is deindented by the column it starts at (Emacs 30.1 compatible) | キル・コピーしたテキストを開始桁ぶん浅くする（Emacs 30.1 互換） |
| Completion Preview Mode | `completion-preview-mode` / `set-completion-preview-mode` / `get-completion-preview-mode` | Ghost suggestion after the cursor while typing, accepted with `Tab` (Emacs 30.1 compatible) | 入力中にカーソル直後へ補完候補をゴースト表示する（`Tab` で確定。Emacs 30.1 互換） |
| Save Place Mode | `save-place-mode` / `set-save-place-mode` / `get-save-place-mode` | Reopening a file returns the cursor to where you left it (on by default) | ファイルを開き直したとき前回のカーソル位置へ戻す（デフォルト ON） |
| Auto Window Prefer Longest Edge | `split-window-prefer-longest` / `set-split-window-prefer-longest` / `get-split-window-prefer-longest` | Automatic splits divide along the longer edge (Emacs 31.1 compatible) | 自動分割で長辺方向を優先する（Emacs 31.1 互換） |
| Case Sensitive Search | `set-case-sensitive-search` / `get-case-sensitive-search` | Whether search distinguishes upper and lower case | 検索で大文字小文字を区別するかどうか |
| Migemo Search | `toggle-migemo-search` / `set-migemo-search` / `get-migemo-search` | Lowercase romaji in `C-s` / `C-r` also matches its hiragana, katakana and kanji (candidates from the bundled Mozc, whatever the Japanese input method), and hiragana typed through the IME (さがす) matches its katakana and kanji (探す; turn it off to find hiragana exactly), in buffers that contain Japanese; the prompt shows `Migemo I-search` (on by default) | `C-s` / `C-r` で小文字のローマ字を打つと、その読みのひらがな・カタカナと漢字にも一致する（漢字は同梱の Mozc の変換候補。日本語入力の設定に依らない）。IME で確定したひらがな（さがす）も、そのカタカナと漢字（探す）に一致する（ひらがなだけを厳密に探すには OFF にする）。日本語を含むバッファで働き、問いに `Migemo I-search` と出る（デフォルト ON） |
| Kill Ring Size | `set-kill-ring-max` / `get-kill-ring-max` | Maximum number of entries kept in the kill ring | キルリングの最大保持件数 |
| Undo Limit | `set-max-undo-limit` / `get-max-undo-limit` | Maximum number of undo steps kept per buffer | バッファごとに保持する最大 Undo 回数 |

### Files & Saving / ファイルと保存
| Setting / 設定 | Commands / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| Auto Save | `auto-save` / `set-auto-save` / `get-auto-save` | Periodic automatic saving of modified buffers | 変更したバッファを定期的に自動保存するかどうか |
| Auto Save Interval | `set-auto-save-interval` / `get-auto-save-interval` | Interval between auto-saves, in minutes | オートセーブの間隔（分） |
| Auto Revert (clean buffers) | `set-auto-revert-clean` / `get-auto-revert-clean` | Reload a buffer automatically when the file changes on disk and the buffer has no edits | ディスク上のファイルが変わったとき、未編集のバッファを自動で再読込するかどうか |
| Encoding | `set-encoding` / `get-encoding` | Character encoding used when saving the current buffer | 現在のバッファを保存するときの文字エンコーディング |
| Line Terminator | `set-line-terminator` / `get-line-terminator` | Newline written on save (CRLF/LF/CR) | 保存時の改行コード（CRLF/LF/CR） |
| Current Directory | `set-current-directory` / `get-current-directory` | Working directory used by file prompts, grep and the Filer | ファイル入力・grep・ファイラが基準にするカレントディレクトリ |
| OS Clipboard Integration | `set-clipboard-integration` / `get-clipboard-integration` | Whether kill and yank also use the OS clipboard | キル・ヤンクを OS のクリップボードと連携させるかどうか |
| Run in Background | `set-close-to-tray` / `get-close-to-tray` | Closing the window keeps elecxzy resident in the system tray | ウィンドウを閉じてもトレイに常駐させるかどうか |

### PDF Export / PDF 出力
| Setting / 設定 | Commands / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| PDF Page Size | `set-pdf-export-page-size` / `get-pdf-export-page-size` | Paper size used by `export-buffer-to-pdf` (A3/A4/A5/Letter/Legal/Tabloid) | `export-buffer-to-pdf` が使う用紙サイズ（A3/A4/A5/Letter/Legal/Tabloid） |
| PDF Landscape | `toggle-pdf-export-landscape` / `set-pdf-export-landscape` / `get-pdf-export-landscape` | Whether the exported PDF uses landscape orientation | 書き出す PDF を横向きにするかどうか |
| PDF Margin (mm) | `set-pdf-export-margin` / `get-pdf-export-margin` | Margin on all four sides of the exported PDF, in millimetres (0-50) | 書き出す PDF の四辺の余白（ミリメートル、0〜50） |
| PDF Print Background | `toggle-pdf-export-print-background` / `set-pdf-export-print-background` / `get-pdf-export-print-background` | Whether background colours and images are drawn in the exported PDF | 背景色・背景画像を PDF に描くかどうか |
| PDF Header & Footer | `toggle-pdf-export-header-footer` / `set-pdf-export-header-footer` / `get-pdf-export-header-footer` | Whether the exported PDF carries a file name header and a page number footer | ファイル名のヘッダとページ番号のフッタを付けるかどうか |

### Cursor & Effects / カーソルと演出
| Setting / 設定 | Commands / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| Cursor VFX | `set-cursor-vfx` / `get-cursor-vfx` | Visual effect that follows the cursor. `C-u N` picks the Elenyan cat when Elenyan is selected (1=kitten, 2=black, 3=white) | カーソルに追従する視覚効果。Elenyan 選択時は `C-u N` で猫の種類を選べます（1=子猫、2=黒猫、3=白猫） |
| Macro VFX | `set-macro-vfx` / `get-macro-vfx` | Visual effect shown while a keyboard macro runs | マクロ実行中に表示する視覚効果 |
| Smooth Cursor | `set-smooth-cursor` / `get-smooth-cursor` | Animated cursor movement between positions | カーソル移動を滑らかにアニメーションさせるかどうか |
| CRT Screen Effect | `crt-effect-mode` / `set-crt-effect-mode` / `get-crt-effect-mode` | Cathode ray tube look over the whole window — scanlines, a vignette, and phosphor glow on dark themes. Turns itself on with the `terminal-*-theme` themes and off with any other theme | ウィンドウ全体にかけるブラウン管風の表示（走査線・四隅の落ち込み、暗い背景のテーマでは蛍光体のにじみも）。`terminal-*-theme` を選ぶと自動で ON、他のテーマを選ぶと自動で OFF になります |

Each VFX style also has its own command and key: / 各スタイルには専用のコマンドとキーがあります:

| Keys / キー | Command / コマンド | Style / スタイル |
|:---|:---|:---|
| `C-c 0` | `set-cursor-vfx-off` | Off |
| `C-c 1` | `set-cursor-vfx-light-particle` | Light Particle |
| `C-c 2` | `set-cursor-vfx-cyber-trace` | Cyber Trace |
| `C-c 3` | `set-cursor-vfx-prismatic-nova` | Prismatic Nova |
| `C-c 4` | `set-cursor-vfx-arcane-sigil` | Arcane Sigil |
| `C-c 5` | `set-cursor-vfx-inferno-flame` | Inferno Flame |
| `C-c 6` | `set-cursor-vfx-phantom-merge` | Phantom Merge |
| `C-c 7` | `set-cursor-vfx-rubber-slime` | Rubber Slime |
| `C-c 8` | `set-cursor-vfx-quantum-tunnel` | Quantum Tunnel |
| `C-c 9` | `set-cursor-vfx-kawaii-shower` | Kawaii Shower |

### DateTime Format Tokens / 日時フォーマットトークン

Tokens accepted by `set-display-datetime-format` and `insert-datetime`. / `set-display-datetime-format` と `insert-datetime` で使用できるトークンの一覧です。

| Token / トークン | Description / 説明 | Example / 例 |
|:---|:---|:---|
| `YYYY` | 4-digit year / 4桁の年 | 2026 |
| `YY` | 2-digit year / 2桁の年 | 26 |
| `MM` | Month (01-12) / 月 (01-12) | 04 |
| `M` | Month (1-12) / 月 (1-12) | 4 |
| `DD` | Day (01-31) / 日 (01-31) | 09 |
| `D` | Day (1-31) / 日 (1-31) | 9 |
| `HH` | 24-hour hour (00-23) / 24時間制の時 (00-23) | 14 |
| `H` | 24-hour hour (0-23) / 24時間制の時 (0-23) | 14 |
| `hh` | 12-hour hour (01-12) / 12時間制の時 (01-12) | 02 |
| `h` | 12-hour hour (1-12) / 12時間制の時 (1-12) | 2 |
| `mm` | Minute (00-59) / 分 (00-59) | 05 |
| `m` | Minute (0-59) / 分 (0-59) | 5 |
| `ss` | Second (00-59) / 秒 (00-59) | 08 |
| `s` | Second (0-59) / 秒 (0-59) | 8 |
| `a` | AM/PM | PM |
| `[...]` | Text in brackets is printed as is / 角括弧の中はそのまま出力 | `YYYY[年]` → 2026年 |

## Integrations / 連携

### Plugins / プラグイン

Drop a TypeScript file in the `plugins` folder (next to `config.json`) that `export default`s an object `{ command, description, execute(input) }` to add your own `M-x` command. Plugins run in an isolated, network-blocked Web Worker. The plugin system is disabled by default — enable it with `M-x enable-plugins`. See [PLUGINS.en.md](./PLUGINS.en.md) for the authoring guide.

`config.json` と同じ場所の `plugins` フォルダに、`{ command, description, execute(input) }` を default export する TypeScript ファイルを置くと、独自の `M-x` コマンドを追加できます。プラグインは隔離され通信が遮断された Web Worker 内で実行されます。プラグイン機構は既定で無効です — `M-x enable-plugins` で有効化してください。書き方は [PLUGINS.md](./PLUGINS.md) を参照してください。

| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `reload-plugins` | Reload plugins from the plugins folder | plugins フォルダからプラグインを再読み込みします |
| `M-x` | `debug-plugins` | Reload plugins and show a per-file load report in a read-only buffer | プラグインを再読み込みし、ファイルごとの読み込み結果を読み取り専用バッファに表示します |
| `M-x` | `open-plugins-folder` | Open the plugins folder in the OS file manager | plugins フォルダを OS のファイルマネージャで開きます |
| `M-x` | `enable-plugins` | Enable the plugin system and (re)load plugins | プラグイン機構を有効化して (再)読み込みします |
| `M-x` | `disable-plugins` | Disable the plugin system and unload plugins | プラグイン機構を無効化してアンロードします |
| `M-x` | `toggle-plugins` | Toggle the plugin system on/off | プラグイン機構の有効/無効を切り替えます |
| `M-x` | `get-enable-plugins` | Show whether the plugin system is enabled | プラグイン機構が有効かどうかを表示します |
| `M-x` | `set-plugin-timeout` | Set the per-plugin execution timeout in seconds (1-60) | プラグイン実行のタイムアウト (秒、1〜60) を設定します |
| `M-x` | `get-plugin-timeout` | Show the current per-plugin execution timeout | 現在のプラグイン実行タイムアウト (秒) を表示します |

### MCP (AI Integration / AI 連携)
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `mcp-start` | Start the internal MCP server. Aborts and shows an echo-line message if `mcpAllowedDirectories` is empty or contains a non-existent path. | 内蔵 MCP サーバーを起動します。`mcpAllowedDirectories` が未設定、または存在しないパスを含む場合は起動を中断し、エコーラインに案内を表示します |
| `M-x` | `mcp-stop` | Stop the internal MCP server | 内蔵 MCP サーバーを停止します |
| `C-c m` | `mcp-toggle` | Toggle the internal MCP server | 内蔵 MCP サーバーの起動・停止を切り替えます |

> [!NOTE]
> The `save_file` MCP tool refuses any target path that is not located under one of the directories listed in `mcpAllowedDirectories` (config.json / Settings → MCP). You must add at least one allowed root before starting the MCP server. The tools that read or change a buffer likewise refuse a buffer whose file lies outside those directories (`*scratch*` and untitled buffers are not restricted; buffers the editor builds from other files, such as `*grep*`, `*shell*` and previews, are refused).
>
> MCP の `save_file` ツールは、`mcpAllowedDirectories`（config.json / 設定サイドバー → MCP）に登録されたいずれかのディレクトリ配下のパスにしか保存できません。MCP サーバを起動する前に、許可ディレクトリを最低 1 件追加してください。バッファを読み書きするツールも、許可ディレクトリの外にあるファイルのバッファは拒否します（`*scratch*` と未保存の新規バッファは対象外。`*grep*`・`*shell*`・プレビューなど、エディタが他のファイルから作ったバッファは拒否します）。

### AI CLI

Send an instruction — and the region, when one is selected — to an external AI CLI and get the answer back. The instruction and the region both travel on standard input, so nothing from the buffer is ever placed on a command line. The answer opens in a read-only Markdown buffer in the other pane, or in the echo area when it is short. Requires the CLI to be installed and on PATH.

指示文を、選択範囲があればそれも添えて、外部の AI CLI へ渡し、答えを受け取ります。指示文も選択範囲も標準入力で渡すため、バッファの内容がコマンドラインに乗ることはありません。答えは隣のペインの読み取り専用 Markdown バッファに開き、短ければエコーラインに表示します。対象の CLI が導入され PATH にあることが前提です。

| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `claude-cli` | Ask Claude Code about the region | 選択範囲について Claude Code に尋ねます |
| `M-x` | `antigravity-cli` | Ask Antigravity about the region (`agy-cli` is an alias) | 選択範囲について Antigravity に尋ねます (`agy-cli` は別名です) |
| `M-x` | `codex-cli` | Ask Codex about the region (`codex exec`, its non-interactive mode) | 選択範囲について Codex に尋ねます (非対話モードの `codex exec` を使います) |
| `M-x` | `set-ai-cli-timeout` | Set the AI CLI timeout in seconds (1-3600) | AI CLI のタイムアウト (秒、1〜3600) を設定します |
| `M-x` | `get-ai-cli-timeout` | Show the current AI CLI timeout | 現在の AI CLI のタイムアウトを表示します |
| `M-x` | `set-ai-cli-confirm-chars` | Set the region size above which sending is confirmed; 0 never asks | 送信前に確認する選択範囲の文字数を設定します。0 で確認しません |
| `M-x` | `get-ai-cli-confirm-chars` | Show the region size above which sending is confirmed | 送信前に確認する文字数を表示します |

> [!NOTE]
> `C-u` puts the answer into the buffer instead, replacing the region. Leaving the instruction empty and pressing `Enter` sends the region itself as the prompt, which suits text that already says what it wants. While an AI CLI is running, the echo area shows the elapsed seconds, and `C-g` cancels the run. A region longer than `aiCliConfirmChars` (20000 by default) asks for confirmation first. The command line each CLI is launched with can be changed with `claudeCliCommand`, `antigravityCliCommand` and `codexCliCommand` (config.json / Settings → AI CLI).
>
> `C-u` を付けると答えをバッファに入れ、選択範囲を置き換えます。指示文を空のまま `Enter` を押すと、選択範囲そのものをプロンプトとして送ります（やってほしいことが本文に書かれている場合に便利です）。AI CLI の実行中はエコーラインに経過秒数が出て、`C-g` で中断できます。`aiCliConfirmChars` (既定 20000) を超える選択範囲は、送信前に確認します。起動する行は `claudeCliCommand` / `antigravityCliCommand` / `codexCliCommand` (config.json / 設定サイドバー → AI CLI) で変更できます。

### Translation / 翻訳

Translate the region or the whole buffer with the translation engine of [elecdex](https://github.com/kurouna/elecdex), a sibling app: llama.cpp's `llama-server` and Preferred Networks' **PLaMo 3 Translate** model. Set up elecdex's TRANSLATE pane first (elecxzy downloads nothing itself). Each run reads `%APPDATA%\elecdex\translate\` and, when the engine cannot be used, says in the echo area how to fix it. When elecdex fetched the engine, elecxzy starts its own `llama-server` that only listens on this PC and stops it 5 minutes after the last translation; when elecdex points at a server of its own, elecxzy uses it only if it runs on this PC. The text you translate never leaves this PC. **Built with PLaMo**: the model is used under the [PLaMo Community License](https://plamo.preferredai.jp/info/plamo-community-license-ja).

兄弟アプリ [elecdex](https://github.com/kurouna/elecdex) の翻訳エンジン (llama.cpp の `llama-server` と Preferred Networks の **PLaMo 3 Translate** モデル) で、選択範囲やバッファ全体を訳します。先に elecdex の TRANSLATE ペインでセットアップを済ませてください (elecxzy 自身は何もダウンロードしません)。実行のたびに `%APPDATA%\elecdex\translate\` を読み、エンジンを使えないときは直し方をエコーラインに表示します。elecdex が取ってきたエンジンなら、elecxzy はこの PC の中だけで受け付ける `llama-server` を自分で起動し、最後の翻訳から 5 分で止めます。elecdex が外部サーバーを指しているときは、この PC で動いているものだけを使います。訳す文がこの PC の外へ出ることはありません。**Built with PLaMo**: モデルは [PLaMo コミュニティライセンス](https://plamo.preferredai.jp/info/plamo-community-license-ja) の下で使います。

| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-x` | `translate-region` | Translate the region into `*Translation*`, shown in the other pane as it arrives | 選択範囲を訳し、訳した端から隣のペインの `*Translation*` に表示します |
| `M-x` | `translate-region-replace` | Replace the region with its translation (one undo restores it) | 選択範囲を訳文に置き換えます (1 回の undo で戻ります) |
| `M-x` | `translate-buffer` | Translate the whole buffer into `*Translation*` | バッファ全体を訳し、`*Translation*` に表示します |
| `M-x` | `translate-buffer-replace` | Replace the whole buffer with its translation (one undo restores it) | バッファ全体を訳文に置き換えます (1 回の undo で戻ります) |
| `M-x` | `translate-stop-engine` | Stop the `llama-server` that elecxzy started for translation | elecxzy が翻訳のために起動した `llama-server` を止めます |

> [!NOTE]
> Japanese text is translated into English and anything else into Japanese. With `C-u`, the command asks for the target language (the model's 53 languages and Easy Japanese `ja-easy`, completed by code or name) and, for Japanese, the style (`polite` or `plain`). Text is translated paragraph by paragraph (split at blank lines), keeping the blank lines and indentation; up to 20,000 characters per run. While it runs, the echo area shows the progress, and `C-g` cancels it: the replacing commands leave the buffer untouched, the others keep what has arrived so far. If the buffer changes while it waits, the translation goes to `*Translation*` instead of replacing anything. When you publish a translation, say that it is output of PLaMo 3 Translate, and do not rely on it as the only basis for legal, medical, financial or other important decisions (PLaMo Community License, articles 5 and 7). Commercial use of the model requires registering with Preferred Networks (article 3).
>
> 日本語の文は英語へ、それ以外は日本語へ訳します。`C-u` を付けると、訳先 (モデルが対応する 53 言語とやさしい日本語 `ja-easy`。コードか名前で補完できます) と、日本語なら文体 (`polite` 敬体 / `plain` 常体) を尋ねます。空行で区切った段落ごとに訳し、空行とインデントは元のまま残します。1 回に訳せるのは 20,000 字までです。実行中はエコーラインに進み具合が出て、`C-g` で中断できます。置き換えるコマンドはバッファに触れず、それ以外は届いたところまでを残します。待っている間にバッファが変わったら、置き換えずに `*Translation*` に出します。訳文を公表するときは PLaMo 3 Translate の出力であることを明示し、法律・医療・金融などの重要な判断で訳文を唯一の根拠にしないでください (PLaMo コミュニティライセンス第 5 条・第 7 条)。モデルを商業目的で使うには、Preferred Networks への登録が要ります (第 3 条)。

### Shell / シェル
| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `M-!` | `shell-command` | Run a one-off shell command; short output goes to the echo area, longer output to `*Shell Command Output*` (`C-u` inserts it at point) | シェルコマンドを1回実行します。短い出力はエコーライン、長い出力は `*Shell Command Output*` に表示します (`C-u` でカーソル位置に挿入) |
| `M-\|` | `shell-command-on-region` | Run a shell command with the region as its standard input (`C-u` replaces the region with the output) | 選択範囲を標準入力としてシェルコマンドを実行します (`C-u` で選択範囲を出力で置き換え) |
| `M-x` | `set-shell-command-timeout` | Set the `M-!` / `M-\|` execution timeout in seconds (1-3600) | `M-!` / `M-\|` のタイムアウト (秒、1〜3600) を設定します |
| `M-x` | `get-shell-command-timeout` | Show the current `M-!` / `M-\|` execution timeout | 現在の `M-!` / `M-\|` のタイムアウト (秒) を表示します |
| `M-x` | `shell` | Run an interactive shell (Emacs comint-mode style) | 対話的なシェル(Emacs comint-mode 風)を起動します |

Keys inside the `*shell*` buffer: / `*shell*` バッファ内で使えるキー:

| Keys / キー | Command / コマンド | Description (English) | 説明 (日本語) |
|:---|:---|:---|:---|
| `Enter` | `shell-send-input` | Send current input to the shell process | 現在の入力をシェルプロセスに送信します |
| `C-a` | `shell-bol` | Move to the start of the input (after the prompt) | プロンプト直後 (入力開始位置) へ移動します |
| `M-p` | `shell-previous-input` | Cycle backward through input history | 入力履歴を一つ前へ |
| `M-n` | `shell-next-input` | Cycle forward through input history | 入力履歴を一つ後ろへ |
| `C-c C-c` | `shell-interrupt` | Interrupt the running command (restart cmd.exe) | 実行中のコマンドを中断します (cmd.exe を再起動) |

> [!NOTE]
> The shell buffer (`*shell*`) follows Emacs comint-mode conventions: a per-buffer process mark protects the prompt and scrollback from edits, `Enter` sends from the process mark to the end of the buffer, and input history persists for the lifetime of the buffer. On Windows, `cmd.exe` is launched with `/Q` to suppress command echo. Output is decoded by detecting whether it is UTF-8, so both modern CLIs and legacy console tools read correctly.
>
> `*shell*` 
バッファは Emacs comint-mode の作法に従います。バッファごとのプロセスマークがプロンプトと過去の出力を編集から保護し、`Enter` はプロセスマークからバッファ末尾までを送信します。入力履歴はバッファが生きている間だけ保持されます。Windows では `cmd.exe` を `/Q` 付きで起動してコマンドエコーを抑制しています。出力は UTF-8 かどうかを判定して復号するので、近年の CLI も従来のコンソール道具も正しく読めます。
