/**
 * 比べるエディタの定義: 実行ファイルの場所、使い捨てのプロファイルでの起動のしかた、操作のキー。
 *
 * どれも「入れたままの状態」を使い捨てのプロファイルで動かす。ユーザーの普段の設定・履歴には触れない。
 * 既定から変えるのは、測定を止める確認や通知だけ (下の各定義に理由を書く)。
 * キーは各エディタの既定の割り当て。VK はキーボードの配列に依らない仮想キーコード。
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const LOCAL = process.env.LOCALAPPDATA || '';
const PF = process.env.ProgramFiles || 'C:\\Program Files';

const VK = {
    A: 0x41, C: 0x43, G: 0x47, H: 0x48, V: 0x56, W: 0x57, X: 0x58, Y: 0x59, Z: 0x5A,
    PAGEUP: 0x21, PAGEDOWN: 0x22, END: 0x23, HOME: 0x24,
    SLASH: 0xBF, PERIOD: 0xBE, COMMA: 0xBC, UNDERSCORE: 0xE2,
};

/**
 * 1 つの操作: [VK, 修飾キー] の並び。undoRedo は redo したものを戻すキー (無ければ undo)。
 * Emacs の C-/ は C-g の後の undo の連なりを続けて古い変更まで戻すので、redo の後は C-g で切ってから戻す。
 */
const k = (vk, ...mods) => [vk, mods];

/** Emacs 風のキー (elecxzy・elecxide・Emacs)。 */
const EMACS_KEYS = {
    pageDown: [k(VK.V, 'ctrl')],
    pageUp: [k(VK.V, 'alt')],
    toStart: [k(VK.COMMA, 'alt', 'shift')], // M-<
    paste: [k(VK.Y, 'ctrl')],
    undo: [k(VK.SLASH, 'ctrl')],
};

/** Windows の普通のキー (VS Code と Zed)。 */
const CUA_KEYS = {
    pageDown: [k(VK.PAGEDOWN)],
    pageUp: [k(VK.PAGEUP)],
    toStart: [k(VK.HOME, 'ctrl')],
    paste: [k(VK.V, 'ctrl')],
    undo: [k(VK.Z, 'ctrl')],
    redo: [k(VK.Y, 'ctrl')],
};

function fileVersion(exe) {
    try {
        // Zed は "1.32.0+stable.…"、Emacs は "31, 1, 0, 0" の形で入っている。
        return normalizeVersion(execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', `(Get-Item -LiteralPath '${exe.replace(/'/g, "''")}').VersionInfo.ProductVersion`],
            { encoding: 'utf8', windowsHide: true }).trim());
    } catch { return null; }
}

export function normalizeVersion(v) {
    const parts = v.split('+')[0].split(/[.,]\s*/).map((x) => x.trim()).filter((x) => x !== '');
    while (parts.length > 3 && parts[parts.length - 1] === '0') parts.pop();
    return parts.join('.');
}

export const APPS = [
    {
        id: 'elecxzy',
        name: 'elecxzy',
        exe: path.join(LOCAL, 'Programs', 'elecxzy', 'elecxzy.exe'),
        // --user-data-dir: 普段の elecxzy の設定・履歴と、多重起動の鍵を分ける。
        args: (profile, file) => [`--user-data-dir=${profile}`, file],
        keys: { ...EMACS_KEYS, redo: [k(VK.UNDERSCORE, 'alt', 'shift')] }, // M-_
    },
    {
        id: 'elecxide',
        name: 'elecxide',
        exe: path.join(LOCAL, 'Programs', 'elecxide', 'elecxide.exe'),
        // --config-dir: 設定・履歴・日本語変換の学習の置き場所を使い捨てにする。引数は「名前 フォルダ」の 2 つに分けて渡す
        // (`--config-dir=…` はファイル名と読まれ、普段の設定のまま起動してしまう)。
        args: (profile, file) => ['--config-dir', profile, file],
        keys: { ...EMACS_KEYS, redo: [k(VK.UNDERSCORE, 'alt', 'shift')] }, // M-_
    },
    {
        id: 'vscode',
        name: 'Visual Studio Code',
        exe: path.join(PF, 'Microsoft VS Code', 'Code.exe'),
        args: (profile, file) => [
            '--user-data-dir', path.join(profile, 'data'),
            '--extensions-dir', path.join(profile, 'extensions'), // 空: 拡張機能なし
            '--new-window', file,
        ],
        /**
         * 新しいプロファイルは同期オフ。測定の邪魔になる確認・通知だけ切る: ワークスペースの信頼の確認、
         * ようこそ画面、更新の確認、テレメトリ、AI のパネル (初回にサイドバーを開いて画面を動かすので、
         * 表示の起動を測る前提がずれる)。
         */
        prepare(profile) {
            const user = path.join(profile, 'data', 'User');
            fs.mkdirSync(user, { recursive: true });
            fs.mkdirSync(path.join(profile, 'extensions'), { recursive: true });
            fs.writeFileSync(path.join(user, 'settings.json'), JSON.stringify({
                'security.workspace.trust.enabled': false,
                'workbench.startupEditor': 'none',
                'workbench.tips.enabled': false,
                'update.mode': 'none',
                'extensions.autoCheckUpdates': false,
                'extensions.autoUpdate': false,
                'telemetry.telemetryLevel': 'off',
                'workbench.enableExperiments': false,
                'chat.disableAIFeatures': true,
                'workbench.secondarySideBar.defaultVisibility': 'hidden',
            }, null, 2));
        },
        keys: CUA_KEYS,
    },
    {
        id: 'zed',
        name: 'Zed',
        exe: path.join(LOCAL, 'Programs', 'Zed', 'Zed.exe'),
        // --user-data-dir: 設定・履歴・拡張機能の置き場所を使い捨てにする (素の状態)。
        args: (profile, file) => ['--user-data-dir', profile, file],
        /**
         * 開いたフォルダを信頼するかの確認だけ切る (答えるまで画面の上に残り、操作を受けない)。
         * VS Code と同じくテレメトリも切る。
         */
        prepare(profile) {
            const config = path.join(profile, 'config');
            fs.mkdirSync(config, { recursive: true });
            fs.writeFileSync(path.join(config, 'settings.json'), JSON.stringify({
                session: { trust_all_worktrees: true },
                telemetry: { diagnostics: false, metrics: false },
            }, null, 2));
        },
        keys: CUA_KEYS,
    },
    {
        id: 'emacs',
        name: 'GNU Emacs',
        exe: path.join(LOCAL, 'emacs-31.1', 'bin', 'emacs.exe'),
        /**
         * -Q: 個人の設定を読まない素の状態。10MB 以上のファイルで出る「本当に開くか」の問いだけ切る
         * (答えるまで止まるので、開く時間を測れない)。
         */
        args: (_profile, file) => ['-Q', '--eval', '(setq large-file-warning-threshold nil)', file],
        /**
         * redo は Emacs の昔からの形: C-g で undo の連なりを切ってから C-/ (undo を undo する)。
         * undo-redo の C-? と C-M-_ は、SendInput で送ると Windows の Emacs に届かなかった。計る起点は最後の C-/。
         */
        keys: { ...EMACS_KEYS, redo: [k(VK.G, 'ctrl'), k(VK.SLASH, 'ctrl')], undoRedo: [k(VK.G, 'ctrl'), k(VK.SLASH, 'ctrl')] },
    },
];

/**
 * --only で絞った定義に、入っているかと版を足す。版は PowerShell を 1 回ずつ起こして読むので遅い
 * (入っているエディタ 1 つにつき 1 秒以上)。テストは readVersion を差し替えて起こさない。
 */
export function resolveApps(only, { readVersion = fileVersion } = {}) {
    const want = only ? new Set(only.split(',')) : null;
    return APPS.filter((a) => !want || want.has(a.id)).map((a) => {
        const installed = fs.existsSync(a.exe);
        return { ...a, installed, version: installed ? readVersion(a.exe) : null };
    });
}

export { VK };
