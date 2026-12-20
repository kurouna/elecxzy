<a name="japanese"></a>
**日本語** | <a name="english"></a>[English](./README.en.md)

<p align="center">
  <img src="./public/elecxzy_repo_card.svg" width="800" alt="elecxzy - Next-generation Emacs-like modern editor">
</p>

[![Microsoft Store](https://img.shields.io/badge/Microsoft_Store-Download-0078D4?logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9P32F2WFL69M)
[![GitHub Release](https://img.shields.io/github/v/release/kurouna/elecxzy)](https://github.com/kurouna/elecxzy/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Zenn](https://img.shields.io/badge/Zenn-kurouna-blue)](https://zenn.dev/kurouna)
[![X](https://img.shields.io/badge/X-elecxzy-black)](https://x.com/elecxzy)

**Lisp を持たない、Emacs キーバインドのテキストエディタ。MCP サーバーを内蔵し、AI から直接操作できます。**

https://github.com/user-attachments/assets/ea817cb4-85c9-4225-9425-5c61915823ab

## elecxzy の特徴

- **Emacs の操作を、設定なしで。** `C-x C-f`、キルリング、レジスタ、矩形編集、ウィンドウ分割、`winner-mode` など、手に馴染んだ操作がインストール直後から使えます。Lisp は持たず、設定は JSON だけです。
- **AI から操作できるエディタ。** MCP サーバーを内蔵し、Claude Desktop / Claude Code / Google Antigravity などの AI アシスタントがバッファを読み書きできます。エディタから AI CLI を呼ぶこともできます。
- **日本語に強い。** スタンドアロン版 Mozc と shunti を同梱し、IME と Emacs のキーがぶつかりません。`C-s` はローマ字で日本語を探せる migemo 風で、Shift_JIS や UTF-16 のファイルもそのまま扱えます。
- **最初から全部入り。** Git、grep、差分比較、ファイラ、Markdown プレビュー、電卓、16 のカラーテーマまで同梱しています。

## ダウンロード

**Windows 専用**です。Microsoft Store 版は自動で更新されます。

[![Microsoft Store からダウンロード](https://img.shields.io/badge/Download-Microsoft_Store-0078D4?style=for-the-badge&logo=microsoft&logoColor=white)](https://apps.microsoft.com/detail/9P32F2WFL69M)

インストーラ版（NSIS `.exe`）と zip 版は [GitHub Releases](https://github.com/kurouna/elecxzy/releases) から入手できます。Store 版が重く感じるときはインストーラ版をお試しください（[FAQ](#faq)）。

*※ソースコードは現在非公開です。*

## はじめに

1. ファイルを指定せずに起動すると、基本のキーとヘルプの探し方をまとめた起動画面（`*elecxzy*`）が開きます。
2. `C-x C-f` でファイルを開き、`C-x C-s` で保存します。`C-g` はいつでも操作を取り消します。
3. コマンドは `M-x` に続けて名前を打って実行します。名前が分からなければ `M-h`（`apropos-command`）で、説明文からコマンドを探せます。
4. フォントやテーマなどの設定は、設定サイドバー（`C-c s`）で変えられます。

操作を順に覚えるには [チュートリアル](https://kurouna.github.io/elecxzy/tutorial.html) を、すべてのコマンドは [COMMANDLIST.md](./COMMANDLIST.md) をご覧ください。

## 主な機能

### 編集

- Emacs のキー操作：キルリング（`C-w` / `M-w` / `C-y` / `M-y`）、マーク、レジスタ、矩形編集、キーボードマクロ、`zap-to-char`、`align-regexp`、`delete-duplicate-lines` など
- `dabbrev-expand`（`M-/`）と、入力中に候補を薄く出す Completion Preview Mode
- 括弧の自動補完（Electric Pair）、改行時の自動字下げ（Electric Indent）、再インデント（`C-M-\`）、行単位のコメント（`C-x C-;`）、段落整形（`M-q`）
- 長い行をペインの右端で折り返して表示（日本語の禁則処理つき、バッファごとに `C-x x t` で切り替え）
- ミニバッファの電卓（`C-x * q`）：選択範囲の合計・平均・統計、進数変換、`3百万` のような日本語の数の読み取り、分数の厳密計算まで
- 60 種類以上のメジャーモード。開いたファイルの拡張子から自動で選びます

<p align="center">
  <img src="./assets/screenshot/01-editor.png" width="720" alt="タブとシンタックスハイライトのある編集画面（Rose Pine Dawn テーマ）"><br>
  <sub>タブとシンタックスハイライトのある編集画面（Rose Pine Dawn テーマ）</sub>
</p>

詳しくは [COMMANDLIST: 編集](./COMMANDLIST.md#editing--編集) と [電卓](./COMMANDLIST.md#calculator--電卓) をご覧ください。

### 検索と移動

- インクリメンタル検索（`C-s`）、対話的置換（`M-%`）、一致行の一覧（`M-s o`）、プレビューしながら行を絞り込む `consult-line`（`M-s l`）
- フォルダをまたぐ正規表現検索（`M-x grep`）。ファイルごとに文字コードを判定し、`*grep*` からファイルをまたいで置換もできます
- 画面内のどこへでも跳べる Avy ジャンプ（`C-'`）と、日本語の文節や `snake_case` を区切る単語移動
- 2 つのファイルやフォルダを左右に並べる差分比較（`M-x diff`）。キーは Emacs の ediff に合わせています

<p align="center">
  <img src="./assets/screenshot/04-consult-line.png" width="720" alt="consult-line でバッファの行を絞り込んでいるところ（Gruvbox テーマ）"><br>
  <sub><code>consult-line</code>（<code>M-s l</code>）でバッファの行を絞り込む（Gruvbox テーマ）</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/06-avy.png" width="720" alt="Avy ジャンプのラベルが表示されたところ（Forest テーマ）"><br>
  <sub>Avy ジャンプ（<code>C-'</code>）：ラベルを打つとその位置へ移動（Forest テーマ）</sub>
</p>

詳しくは [COMMANDLIST: 移動と検索](./COMMANDLIST.md#navigation--search--移動と検索) と [ファイルの比較](./COMMANDLIST.md#compare-files--ファイルの比較) をご覧ください。

### ウィンドウとサイドバー

- ウィンドウの再帰的な分割とサイズ変更、レイアウトの回転・反転（`C-x w`）、レイアウト履歴（`C-c <Left>` / `C-c <Right>`）
- xyzzy 風のファイルタブ（既定は非表示）
- サイドバー：ファイラ、ワークスペース（VS Code の `.code-workspace` 互換）、アウトライン、キルリング、レジスタ、Undo 履歴、最近使ったファイル、ブックマーク、設定
- Git サイドバー（`C-c g`）：変更の一覧と差分、コミット履歴のグラフ、コミット・push・pull・タグ。リポジトリで初めてコミットなどをするときは、そのリポジトリを信頼するかを尋ねます
- 対話シェル（`M-x shell`）と、1 回だけのコマンド実行（`M-!` / `M-|`）

<p align="center">
  <img src="./assets/screenshot/02-window-split.png" width="720" alt="シェル、Markdown プレビュー、コードの 3 ペイン（Tokyo Night テーマ）"><br>
  <sub>シェル、Markdown プレビュー、コードの 3 ペイン（Tokyo Night テーマ）</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/07-git-sidebar.png" width="720" alt="履歴と変更を表示した Git サイドバー（Slate Dark テーマ）"><br>
  <sub>履歴と変更を表示した Git サイドバー（Slate Dark テーマ）</sub>
</p>

詳しくは [COMMANDLIST: ウィンドウとバッファ](./COMMANDLIST.md#windows--buffers--ウィンドウとバッファ) と [サイドバー](./COMMANDLIST.md#sidebars--サイドバー) をご覧ください。

### 日本語入力

- 設定の **Japanese Input Method** で、Windows の IME（既定の `os`）、同梱の Mozc（`mozc`）、同梱の shunti（`shunti`）から選べます
- 同梱のエンジンは編集画面とミニバッファで動き、候補窓をエディタのフォントとテーマで描きます。再変換、確定の取り消し、ユーザー辞書（Microsoft IME の辞書の取り込みも）に対応します
- 学習と辞書は elecxzy 専用のフォルダに置き、Emacs や Google 日本語入力の Mozc のデータには触れません

<p align="center">
  <img src="./assets/screenshot/18-mozc.png" width="720" alt="同梱のスタンドアロン版 Mozc で変換中の候補窓（Tokyo Night テーマ）"><br>
  <sub>同梱のスタンドアロン版 Mozc で変換しているところ（Tokyo Night テーマ）</sub>
</p>

詳しくは [COMMANDLIST: 入力メソッド](./COMMANDLIST.md#input-method--入力メソッド) をご覧ください。

### プレビューと取り込み

- Markdown / HTML / テキストのライブプレビュー。Markdown は GitHub 風の表・タスクリスト・脚注と、Mermaid の図（` ```mermaid `）に対応します
- PDF、Word（`.docx`）、Excel（`.xlsx`）からテキストを取り出して、読み取り専用で開きます（50MB まで）
- 選択できる文字のままの PDF 出力（`M-x export-buffer-to-pdf`）と印刷（`M-x print-buffer`）

詳しくは [COMMANDLIST: モードとプレビュー](./COMMANDLIST.md#modes--preview--モードとプレビュー) をご覧ください。

### AI 連携

- **MCP サーバー**：AI アシスタントが開いているバッファを読み書きし、エディタを操作できます。設定方法は [MCP.md](./MCP.md) をご覧ください
- **AI CLI**：`M-x claude-cli` / `antigravity-cli` / `codex-cli` で、指示と選択範囲を AI CLI に渡し、答えを受け取ります。`C-u` を付けると選択範囲を答えで置き換えます
- **翻訳**：兄弟アプリ [elecdex](https://github.com/kurouna/elecdex) の翻訳エンジン（PLaMo 3 Translate）で、選択範囲やバッファを訳します。文はこの PC の外へ出ません

詳しくは [COMMANDLIST: 連携](./COMMANDLIST.md#integrations--連携) をご覧ください。

### 見た目

- 16 のカラーテーマ（ライト 7 / ダーク 9）。`M-x set-theme` は候補を選ぶたびにその場でテーマを切り替えて見せます
- カーソル VFX（`C-c 1`〜`C-c 9`）と、カーソルを追う猫のマスコット「Elenyan」
- ブラウン管エフェクト（`M-x crt-effect-mode`）。`Terminal` テーマでは自動で有効になります

<p align="center">
  <img src="./assets/screenshot/14-cursor-vfx.png" width="720" alt="カーソル VFX（Cute テーマ）"><br>
  <sub>カーソル VFX（Cute テーマ）</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/17-theme-e-paper.png" width="720" alt="E-Paper テーマ：灰色の紙と黒に近いインク"><br>
  <sub>E-Paper テーマ：灰色の紙と黒に近いインク</sub>
</p>

詳しくは [COMMANDLIST: テーマ](./COMMANDLIST.md#themes--テーマ) と [カーソルと演出](./COMMANDLIST.md#cursor--effects--カーソルと演出) をご覧ください。

<details>
<summary><b>ほかのスクリーンショット</b></summary>

<p align="center">
  <img src="./assets/screenshot/03-grep.png" width="720" alt="ファイルをまたぐ grep（Nord テーマ）"><br>
  <sub>ファイルをまたぐ <code>M-x grep</code>（Nord テーマ）</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/05-command-palette.png" width="720" alt="M-x の補完（Slate Light テーマ）"><br>
  <sub><code>M-x</code> の補完（Slate Light テーマ）</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/12-file-explorer.png" width="720" alt="ファイラ・サイドバーでフォルダを展開したところ（Tokyo Night テーマ）"><br>
  <sub>ファイラ・サイドバー（<code>C-x d</code>）でフォルダを展開したところ（Tokyo Night テーマ）</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/15-workspace.png" width="720" alt="2 つのフォルダを登録したワークスペース・サイドバー"><br>
  <sub>2 つのフォルダを登録したワークスペース・サイドバー</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/08-settings.png" width="720" alt="設定サイドバー（Light テーマ）"><br>
  <sub>設定サイドバー（Light テーマ）</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/09-kill-ring.png" width="720" alt="キルリング・サイドバー（Cyber テーマ）"><br>
  <sub>キルリング・サイドバー（Cyber テーマ）</sub>
</p>

<p align="center">
  <img src="./assets/screenshot/10-web-preview.png" width="720" alt="コードの横に Web プレビュー"><br>
  <sub>コードの横に Web プレビュー（<code>M-x navigate-url</code>、実験的）</sub>
</p>

</details>

## カスタマイズ

- **`config.json`**：エディタの設定です。ほとんどの項目は設定サイドバー（`C-c s`）から変えられ、`M-x show-config` でファイルを直接開けます。
- **`color-config.json`**：テーマの色を上書きします（`M-x show-color-config`）。
- **`keybinds.json`**：`config.json` と同じフォルダに置くと、再ビルドなしでキーバインドを上書き・削除できます（`M-x show-keybinds-config`）。記法は Emacs 流で、空文字列はその割り当てを外します。`F1`〜`F12` も割り当てられます。書き間違いはエコーラインに一度だけ表示し、編集は止めません。

  ```json
  {
      "\\C-s": "save-buffer",
      "C-x C-r": "mark-whole-buffer",
      "F5": "revert-buffer",
      "\\C-_": ""
  }
  ```

- **プラグイン**：TypeScript のファイルを 1 つ置くと `M-x` コマンドを追加できます。隔離され通信が遮断された Web Worker で動きます。既定では無効です。書き方は [PLUGINS.md](./PLUGINS.md) をご覧ください。

## ドキュメント

| 文書 | 内容 |
|:---|:---|
| [COMMANDLIST.md](./COMMANDLIST.md) | すべてのコマンドとキーバインド |
| [チュートリアル](https://kurouna.github.io/elecxzy/tutorial.html) | 基本操作を順に覚える |
| [公式サイト](https://kurouna.github.io/elecxzy/) | 機能紹介 |
| [MCP.md](./MCP.md) | MCP サーバーの設定 |
| [PLUGINS.md](./PLUGINS.md) | プラグインの書き方 |
| [RELEASE_NOTES.md](./RELEASE_NOTES.md) | 版ごとの変更点 |
| [Zenn](https://zenn.dev/kurouna) | 開発の解説記事 |

## FAQ

<details>
<summary><b>右端で折り返し表示はできますか？</b></summary>

できます。全バッファで折り返すには設定 **Line Wrapping**（`M-x toggle-line-wrapping`）を、1 つのバッファだけなら **`M-x toggle-truncate-lines`（`C-x x t`）** を使います。既定は Emacs と違い OFF（切り詰め）です。折り返し中は `C-n` / `C-p` / `C-v` / `M-v` が表示行で動き、`C-a` / `C-e` / `C-k` は論理行全体に効きます。句読点が行頭に、始め括弧が行末に来ないよう禁則処理をします。英文を単語の途中で切らずに折り、`C-a` / `C-e` / `C-k` も表示行で働かせるには **`M-x visual-line-mode`** を使います。10,000 字を超える行は 1 行のまま表示し、特殊なバッファとプレビューには効きません。改行を入れて整形したいときは **`M-q`（Fill Paragraph）** や **`auto-fill-mode`** を使います。
</details>

<details>
<summary><b>マウスのチルトホイールを倒しても水平スクロールしません。</b></summary>

一部のマウスユーティリティ（例：Logi Options）が、知らないアプリへの水平スクロールの信号を止めることがあります。**Shift キーを押しながらホイールを縦に回す**と、水平にスクロールできます（行を折り返していないとき。折り返し中は横にスクロールしません）。
</details>

<details>
<summary><b>「MS ゴシック」や「MS 明朝」を使うと、カーソルの位置がずれます。</b></summary>

古いフォントに入っているビットマップのデータと、Canvas API で文字幅を測る仕組みが合わないためです。**BIZ UDGothic** などの新しい等幅フォントをおすすめします。
</details>

<details>
<summary><b>編集フォルダに <code>.&lt;filename&gt;.tmp-*</code> というファイルが残っています。消してもよいですか？</b></summary>

消して問題ありません。elecxzy はクラッシュでファイルが壊れないよう、一時ファイルに書いてから名前を変える方式で保存しており、一時ファイルは通常自動で消えます。残っているのは、ウイルス対策ソフトやクラウド同期ソフト（OneDrive、Dropbox、Google Drive など）が一時ファイルを一瞬ロックし、名前の変更に失敗したためです。元のファイルには影響しません。よく起きる場合は、編集するフォルダをそれらのソフトの除外設定に加えてください。
</details>

<details>
<summary><b>Microsoft Store 版が、インストーラ版より重く、メモリも多く使います。</b></summary>

Store 版は MSIX/appx 形式で、Windows はこれを仮想化されたコンテナの中で動かします。このための負荷でメモリが増え、動作が重く感じられることがあります（elecxzy の不具合ではなく、パッケージ形式によるものです）。気になる場合は、Windows の **[設定] → [アプリ] → [インストールされているアプリ] → [elecxzy] → [⋯] → [詳細オプション]** で **[リセット]** を実行してください。たまったアプリの状態が消え、軽くなることがあります。リセットはアプリのローカルデータを消すので、`config.json`・`color-config.json`・`keybinds.json` を編集している場合は先にバックアップしてください。Store 版である必要がなければ、この負荷のないインストーラ版（NSIS `.exe`）もお使いいただけます。
</details>

<details>
<summary><b>同梱の Mozc と Windows の IME のどちらを使えばよいですか？</b></summary>

既定の `os`（Windows の IME）が無難です。同梱のスタンドアロン版 Mozc（`mozc`）は、Mozc の変換を使いたい方や、IME と Emacs のキーがぶつからない入力を求める方向けです。編集画面とミニバッファで使え、サイドバーの入力欄（Git のコミットメッセージなど）では Windows の IME のままです。**スクリーンリーダーをお使いの方は `os` のままにしてください**。候補窓には支援技術向けの印を付けていますが、NVDA などのスクリーンリーダーは Windows の IME の候補のほうをずっと確実に読み上げます。
</details>

<details>
<summary><b><code>mozc</code> と <code>shunti</code> は何が違いますか？</b></summary>

どちらも同梱で、elecxzy の中での操作は同じです。違うのは変換エンジンだけです。`mozc` は Google の Mozc で、大きな辞書と、日付・計算・絵文字などの変換を持ちます。`shunti` は shuntelligence Open のエンジンで、前後の語を見る小さな変換モデルが候補を並べ、打っている途中から文全体の候補を出します。両方試して、変換の合うほうを使ってください。切り替えても、それぞれの学習は残ります。
</details>

<details>
<summary><b>同梱の Mozc の学習とユーザー辞書はどこに保存されますか？</b></summary>

設定の Mozc Profile Directory（既定は elecxzy のアプリのデータフォルダ内の `mozc` フォルダ）です。Emacs や Google 日本語入力が使う Mozc のデータとは別です。Microsoft Store 版ではこのフォルダがパッケージの仮想化された領域にあるため、アンインストール（やリセット）で学習も消えます。
</details>

## 内部の仕組み

- Electron の上に React と TypeScript で作っています。メインプロセスとレンダラーは IPC でつながります。
- バッファは赤黒木で組んだ Piece Table で持ち、大きなファイルも差分の Undo 履歴で軽く編集できます。
- 描画は見えている行だけを DOM にする仮想レンダリングです。文字幅は Canvas API で測るので、全角と半角が混じっても桁がずれません。
- 同梱の Mozc と shunti は別プロセスの helper として動き、未確定文字と候補窓はエディタが自分で描きます。キーごとに、変換に送るか Emacs のコマンドとして実行するかを決めます。

## ライセンス

本ソフトウェアは [MIT ライセンス](./LICENSE) のもとで公開しています。

### 第三者ソフトウェア

- **Mozc**：[mozc-emacs-standalone](https://github.com/kurouna/mozc-emacs-standalone)（BSD-3-Clause）の `mozc_emacs_helper.exe` を同梱しています。[Mozc](https://github.com/google/mozc)（BSD-3-Clause）を abseil-cpp（Apache-2.0）・protobuf（BSD-3-Clause）・WIL（MIT）・MinGW-w64 のランタイム・Mozc の OSS 辞書データ・japanese-usage-dictionary（BSD-2-Clause）とともにビルドしたものです。
- **shunti**：[shunti-emacs-standalone](https://github.com/kurouna/shunti-emacs-standalone)（MIT）の `shunti_emacs_helper.exe` を同梱しています。[shuntelligence Open](https://github.com/shuntilettuce/Japanese-IME-for-HarmonyOS-next) のエンジンと shunti IME の入力処理（MIT）をビルドしたもので、変換モデル（MIT）と辞書（MIT。Mozc 由来の部分は BSD-3-Clause・IPAdic のライセンス・パブリックドメイン）とともに置かれます。
- どちらもライセンスの全文を helper の隣（`resources/mozc/LICENSES`、`resources/shunti/LICENSES`）に置き、`M-x license` でも表示できます。
- **翻訳（Built with PLaMo）**：翻訳のコマンド（`M-x translate-*`）は、llama.cpp もモデルも同梱しません。[elecdex](https://github.com/kurouna/elecdex) がモデルのライセンスへの同意を得て、利用者自身の `%APPDATA%\elecdex\translate\` にダウンロードした `llama-server`（llama.cpp、MIT）と PLaMo 3 Translate モデルを動かします。PLaMo 3 Translate は Preferred Networks が [PLaMo コミュニティライセンス](https://plamo.preferredai.jp/info/plamo-community-license-ja) の下で提供しています。訳文を公表するときは PLaMo 3 Translate の出力であることを明示し、法律・医療・金融などの重要な判断で訳文を唯一の根拠にしないでください。商業目的で使うには、Preferred Networks への登録と、ライセンスの売上の条件を満たすことが要ります。

## 謝辞

本アプリケーションは、以下の先駆的なエディタの設計と哲学に深くインスパイアされています。これらのソフトウェアを生み出した開発者とコミュニティの皆様に、最大限の敬意と謝意を表します。

- **GNU Emacs**
  - Copyright (C) 1985-2024 Free Software Foundation, Inc.
  - Created by Richard Stallman

- **xyzzy**
  - Copyright (c) 1996-2005 Tetsuya Kamei
  - Copyright (c) 2012-2014 xyzzy Project
