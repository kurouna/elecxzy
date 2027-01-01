/**
 * インストール済みのエディタ (elecxzy・elecxide・VS Code・Zed・Emacs) を同じ物差しで比べる。
 *
 *   npm run bench:compare                       # 入っているものを全部
 *   npm run bench:compare -- --only zed,emacs   # 一部だけ
 *   npm run bench:compare -- --quick            # 回数を減らした試し走り (保存しない)
 *
 * ページの中からは測れないエディタ (elecxide と Zed はネイティブ) があるので、すべて外から測る: 実キーを SendInput で
 * 送り、Windows が合成した画面を GDI で読んで、変わるまでの時間を見る。画面の読み取りは垂直同期に揃う
 * (1 回 16.7ms 前後) ので、時間の分解能は 1 フレーム。測り方の詳細と注意は README.md。
 *
 * 流している間はキーボードとマウスに触らない (キーは前面のウィンドウに届く)。
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { win32, diff } from './win32.mjs';
import { resolveApps, VK } from './apps.mjs';
import { appProcesses, cpuDelta } from '../lib/procs.mjs';
import { summarize } from '../lib/stats.mjs';
import { machineInfo } from '../lib/env.mjs';
import { writeReport } from './report.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const opt = (name) => { const i = argv.indexOf(`--${name}`); return i >= 0 ? argv[i + 1] : undefined; };
const QUICK = argv.includes('--quick');
const N = QUICK
    ? { startup: 2, open: 1, page: 5, cycles: 2, typing: 15, idleWaitMs: 3000, idleMs: 5000 }
    : { startup: 5, open: 3, page: 30, cycles: 10, typing: 100, idleWaitMs: 15_000, idleMs: 30_000 };

/** ウィンドウを置く場所 (見えている枠、物理ピクセル)。 */
const RECT = { x: 40, y: 40, w: 1400, h: 900 };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// koffi は測るときだけ読む (テストは純粋な関数だけを読み込む)。
let api = null;
const w = new Proxy({}, { get: (_, k) => (api ??= win32())[k] });

// ---- 題材 -------------------------------------------------------------------------------------

const WORDS = ['alpha', 'bravo', 'charlie', 'delta', 'echo', 'foxtrot', 'golf', 'hotel', 'india', 'juliet', 'kilo', 'lima'];
const PASTE_WORDS = ['mike', 'november', 'oscar', 'papa', 'quebec', 'romeo', 'sierra', 'tango', 'uniform', 'victor', 'whiskey', 'zulu'];

/** 番号から決まる、繰り返しの見えない数 (32 ビットの混ぜ方は MurmurHash3 の仕上げ)。 */
function scatter(n) {
    let h = n + 1;
    h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
    return (h ^ (h >>> 16)) >>> 0;
}

/**
 * 1 行 80 字前後の ASCII の行を bytes ぶん。中身は毎回同じ。
 * 単語の並びは行ごとに散らす: 決まった行数で繰り返すと、1 画面がその倍数のエディタでは、送っても画面が変わらない。
 */
export function textOf(bytes, { head = 'line', words = WORDS } = {}) {
    const out = [];
    let size = 0;
    for (let i = 0; size < bytes; i++) {
        const parts = [`${head} ${String(i).padStart(7, '0')}`];
        for (let j = 0; j < 10; j++) parts.push(words[scatter(i * 10 + j) % words.length]);
        const line = parts.join(' ') + '\n';
        out.push(line);
        size += line.length;
    }
    return out.join('');
}

function makeFixtures(dir) {
    const f = (name, text) => { const p = path.join(dir, name); fs.writeFileSync(p, text); return p; };
    return {
        small: f('small.txt', textOf(20_000)),
        mb1: f('one-mb.txt', textOf(1 << 20)),
        mb10: f('ten-mb.txt', textOf(10 << 20)),
        mb50: f('fifty-mb.txt', textOf(50 << 20)),
        empty: f('type.txt', ''),
        // 貼り付ける 1MB。ファイルと違う字面にする (同じだと、貼る前後で画面が同じに見えることがある)。
        clip: f('clip.txt', textOf(1 << 20, { head: 'PASTED', words: PASTE_WORDS })),
    };
}

// ---- 背景 ---------------------------------------------------------------------------------------

/**
 * 測っている間、画面全体に無地の灰色の窓を敷く。起動したばかりのウィンドウは描かれる前に後ろが透けて見えるので、
 * 後ろに別のアプリの文字があると「本文が出た」と見誤る。灰色なら文字の輪郭は 0。
 */
function startBackdrop() {
    const script = [
        'Add-Type -AssemblyName System.Windows.Forms',
        '$f = New-Object System.Windows.Forms.Form',
        "$f.FormBorderStyle = 'None'; $f.WindowState = 'Maximized'; $f.ShowInTaskbar = $false",
        '$f.BackColor = [System.Drawing.Color]::FromArgb(128, 128, 128)',
        '[System.Windows.Forms.Application]::Run($f)',
    ].join('; ');
    const child = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], { stdio: 'ignore', windowsHide: true });
    return {
        async ready() {
            for (let i = 0; i < 100; i++) { if (w.windowsOf([child.pid]).length) return; await sleep(100); }
            throw new Error('背景の窓が出ない');
        },
        stop() { try { execFileSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { stdio: 'ignore' }); } catch { /* 終わっている */ } },
    };
}

// ---- 起動と後始末 -------------------------------------------------------------------------------

/** 使い捨てのプロファイルで起動する。needle はこの起動のプロセスを探す目印 (コマンドラインに含まれる)。 */
function launch(app, root, file) {
    const dir = fs.mkdtempSync(path.join(root, `${app.id}-`));
    const profile = path.join(dir, 'profile');
    fs.mkdirSync(profile);
    app.prepare?.(profile);
    // ファイルは起動ごとの場所に写す: コマンドラインに dir が入り、プロセスの目印になる。
    const target = path.join(dir, path.basename(file));
    fs.copyFileSync(file, target);
    const t0 = performance.now();
    const child = spawn(app.exe, app.args(profile, target), { detached: true, stdio: 'ignore' });
    child.unref();
    return { app, dir, child, t0, file: target };
}

function kill(run) {
    try { execFileSync('taskkill', ['/PID', String(run.child.pid), '/T', '/F'], { stdio: 'ignore' }); } catch { /* 終わっている */ }
}

async function cleanup(run) {
    kill(run);
    for (let i = 0; i < 20; i++) {
        await sleep(250);
        try { fs.rmSync(run.dir, { recursive: true, force: true }); return; } catch { /* まだ掴まれている */ }
    }
}

async function waitWindow(run, timeoutMs = 30_000) {
    const end = performance.now() + timeoutMs;
    while (performance.now() < end) {
        const win = w.windowsOf([run.child.pid])[0];
        if (win) return { win, at: performance.now() - run.t0 };
        await sleep(10);
    }
    throw new Error(`${run.app.id}: ${timeoutMs}ms たってもウィンドウが出ない`);
}

// ---- 画面の変化 ---------------------------------------------------------------------------------

/**
 * 起動してからの画面の 2 つの時点 (起動の直前から):
 * - text: 本文の文字が出た。ウィンドウの中央の領域の「文字の輪郭」(隣どうしの明るさの差が大きい点) の数が、
 *   落ち着いた後の半分を超えた最初のフレーム。色の塗り直し (前面になったときの配色の変化など) には左右されない。
 * - settled: 画面が落ち着いた。quietMs のあいだ大きく変わらなくなる前の、最後の大きな変化。
 * カーソルの点滅のような小さな変化 (枠の 0.1% 未満) は数えない。枠の大きさが変わったら変化とみなす。
 */
async function settleWindow(run, win, { quietMs = 2000, timeoutMs = 60_000 } = {}) {
    let cap = null, prev = null, last = performance.now(), key = '';
    const edgeSeries = [];
    const end = performance.now() + timeoutMs;
    try {
        while (performance.now() < end) {
            const f = w.frame(win.hwnd);
            if (!f) throw new Error(`${run.app.id}: ウィンドウが消えた`);
            const k = `${f.x},${f.y},${f.w},${f.h}`;
            if (k !== key) {
                cap?.close();
                cap = w.capturer(clip(f));
                key = k; prev = null; last = performance.now();
            }
            const px = cap.grab();
            const now = performance.now();
            if (prev) {
                const d = diff(prev, px, cap.rect.w);
                if (d.count > px.length * 0.001) {
                    last = now;
                    if (process.env.COMPARE_DEBUG) console.log(`\n    change at ${Math.round(now - run.t0)}ms: ${d.count}px ${d.x},${d.y} ${d.w}x${d.h}`);
                }
            }
            prev = Uint32Array.from(px);
            edgeSeries.push([now - run.t0, edges(px, cap.rect.w, cap.rect.h)]);
            if (now - last >= quietMs) {
                const final = edgeSeries[edgeSeries.length - 1][1];
                const text = edgeSeries.find(([, e]) => e >= final * 0.5)?.[0] ?? null;
                return { text: final > 0 ? text : null, settled: last - run.t0 };
            }
        }
        throw new Error(`${run.app.id}: ${timeoutMs}ms たっても描き終わらない`);
    } finally { cap?.close(); }
}

/** ウィンドウの中央 (横 20〜50%、縦 30〜70%) の、横に隣り合う点の明るさの差が 60 を超える数。文字があるほど多い。 */
export function edges(px, width, height) {
    const x0 = Math.floor(width * 0.2), x1 = Math.floor(width * 0.5);
    const y0 = Math.floor(height * 0.3), y1 = Math.floor(height * 0.7);
    const lum = (v) => ((v >> 16) & 0xff) * 0.3 + ((v >> 8) & 0xff) * 0.59 + (v & 0xff) * 0.11;
    let n = 0;
    for (let y = y0; y < y1; y++) {
        let prevL = lum(px[y * width + x0]);
        for (let x = x0 + 1; x < x1; x++) {
            const l = lum(px[y * width + x]);
            if (Math.abs(l - prevL) > 60) n++;
            prevL = l;
        }
    }
    return n;
}

/** 画面の外にはみ出した部分は読めないので切る。 */
function clip(r) {
    const s = w.screenSize();
    const x = Math.max(0, r.x), y = Math.max(0, r.y);
    return { x, y, w: Math.max(1, Math.min(s.w, r.x + r.w) - x), h: Math.max(1, Math.min(s.h, r.y + r.h) - y) };
}

/**
 * キーを送り、cap の範囲が変わるまで (first) と、変わり終わるまで (done: quietMs 変化が無くなる前の最後の変化) を測る。
 * minPixels / minWidth 未満の変化 (カーソルの点滅) は数えない。
 */
async function timeKeys(cap, keys, { minPixels, minWidth = 1, quietMs = 250, timeoutMs = 10_000 } = {}) {
    const base = Uint32Array.from(cap.grab());
    let t0 = 0;
    for (const [vk, mods] of keys) t0 = w.key(vk, mods);
    let first = null, last = null, prev = base;
    const end = t0 + timeoutMs;
    while (performance.now() < end) {
        const px = cap.grab();
        const now = performance.now();
        const fromBase = diff(base, px, cap.rect.w);
        const big = (d) => d.count >= minPixels && d.w >= minWidth;
        if (first === null && big(fromBase)) { first = now - t0; last = now; }
        if (first !== null) {
            if (big(diff(prev, px, cap.rect.w))) last = now;
            if (now - last >= quietMs) return { first, done: last - t0 };
        }
        prev = Uint32Array.from(px);
    }
    if (process.env.COMPARE_DEBUG) {
        const d = diff(base, cap.grab(), cap.rect.w);
        console.log(`\n    timeout: keys=${JSON.stringify(keys)} diff now=${JSON.stringify(d)} fg=${w.title(w.foreground())}`);
        const ss = w.screenSize(); const sc = w.capturer({ x: 0, y: 0, w: ss.w, h: ss.h }); const px = sc.grab();
        const hdr = Buffer.alloc(54); hdr.write('BM'); hdr.writeUInt32LE(54 + px.byteLength, 2); hdr.writeUInt32LE(54, 10); hdr.writeUInt32LE(40, 14); hdr.writeInt32LE(ss.w, 18); hdr.writeInt32LE(-ss.h, 22); hdr.writeUInt16LE(1, 26); hdr.writeUInt16LE(32, 28);
        fs.writeFileSync(path.join(process.env.COMPARE_DEBUG, `timeout-${Date.now()}.bmp`), Buffer.concat([hdr, Buffer.from(px.buffer, px.byteOffset, px.byteLength)])); sc.close();
    }
    return { first, done: null, timeout: true };
}

/** 範囲が quietMs のあいだ変わらなくなるまで待つ (前の操作の描き終わりを待つ)。 */
async function quiet(cap, { minPixels, quietMs = 300, timeoutMs = 10_000 }) {
    let prev = Uint32Array.from(cap.grab()), last = performance.now();
    const end = last + timeoutMs;
    while (performance.now() < end) {
        const px = cap.grab();
        if (diff(prev, px, cap.rect.w).count >= minPixels) last = performance.now();
        prev = Uint32Array.from(px);
        if (performance.now() - last >= quietMs) return;
    }
}

function setClipboard(file) {
    const quoted = `'${file.replace(/'/g, "''")}'`;
    execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', `Set-Clipboard -Value ([IO.File]::ReadAllText(${quoted}))`], { windowsHide: true });
}

async function send(keys, gap = 60) {
    for (const [vk, mods] of keys) { w.key(vk, mods); await sleep(gap); }
}

/** 前面に出し、置いて、IME を閉じ、マウスをどける。前面でなければ止める (キーが別のウィンドウに届くので)。 */
async function prepareWindow(run, win) {
    w.place(win.hwnd, RECT);
    await sleep(300);
    if (!w.activate(win.hwnd)) {
        await sleep(500);
        if (!w.activate(win.hwnd)) throw new Error(`${run.app.id}: ウィンドウを前面に出せない`);
    }
    w.closeIme(win.hwnd);
    w.parkCursor();
    return w.client(win.hwnd);
}

function assertForeground(run, win) {
    if (BigInt(w.foreground()) !== BigInt(win.hwnd)) {
        throw new Error(`${run.app.id}: ウィンドウが前面にない。流している間はキーボードとマウスに触らないこと`);
    }
}

// ---- 測定 ---------------------------------------------------------------------------------------

/** 起動 (小さなファイル)。最後の回で、メモリと待機中の CPU (起動して落ち着いてから 15 秒後の 30 秒) も測る。 */
async function measureStartup(app, root, fx) {
    const windowMs = [], textMs = [], settledMs = [];
    let memory = null, idleCpu = null;
    for (let i = 0; i <= N.startup; i++) {
        const run = launch(app, root, fx.small);
        try {
            const { win, at } = await waitWindow(run);
            const s = await settleWindow(run, win);
            if (i > 0) { windowMs.push(at); textMs.push(s.text); settledMs.push(s.settled); } // 1 回目は空打ち (ディスクのキャッシュを温める)
            if (i === N.startup) {
                await sleep(3000);
                const m = appProcesses(run.dir);
                memory = { privateMB: m.privateMB, workingSetMB: m.workingSetMB, processes: m.count };
                // 起動直後の後片付け (GC など) が済むのを待ってから測る。elecxzy のカーソルの点滅も最後の入力から 12 秒で止まる。
                await sleep(N.idleWaitMs);
                // 2 回の読み取りの始まりの間を経過時間にする (読み取り自体に 1 秒ほどかかるので、どちらも始まりで揃える)。
                const t1 = performance.now();
                const before = appProcesses(run.dir);
                await sleep(N.idleMs);
                const t2 = performance.now();
                const after = appProcesses(run.dir);
                idleCpu = Number((cpuDelta(before, after).totalMs / (t2 - t1) * 100).toFixed(2));
            }
        } finally { await cleanup(run); }
        await sleep(1000);
    }
    return { window: summarize(windowMs), text: summarize(textMs), settled: summarize(settledMs), memory, idleCpuPercent: idleCpu };
}

/** 大きなファイルを指定して起動し、本文が描かれるまで。最後の回でメモリも測る。 */
async function measureOpen(app, root, file) {
    const textMs = [], settledMs = [];
    let memory = null, error = null;
    for (let i = 0; i < N.open; i++) {
        const run = launch(app, root, file);
        try {
            const { win } = await waitWindow(run);
            const s = await settleWindow(run, win, { quietMs: 2500, timeoutMs: 120_000 });
            textMs.push(s.text);
            settledMs.push(s.settled);
            if (i === N.open - 1) {
                await sleep(3000);
                const m = appProcesses(run.dir);
                memory = { privateMB: m.privateMB, workingSetMB: m.workingSetMB };
            }
        } catch (e) {
            error = String(e.message || e);
            break;
        } finally { await cleanup(run); }
        await sleep(1000);
    }
    return { text: summarize(textMs), settled: summarize(settledMs), memory, ...(error ? { error } : {}) };
}

/** 1MB のファイルで: ページ送り・戻り、別の 1MB を先頭に貼り付け、その undo / redo。 */
async function measureEditing(app, root, fx) {
    const run = launch(app, root, fx.mb1);
    try {
        const { win } = await waitWindow(run);
        await settleWindow(run, win);
        const c = await prepareWindow(run, win);
        await sleep(1500);
        // 本文の中ほどの縦長の帯。どのエディタでも 80 字の行の文字が通る位置。
        const strip = { x: c.x + Math.round(c.w * 0.25), y: c.y + Math.round(c.h * 0.1), w: Math.round(c.w * 0.2), h: Math.round(c.h * 0.75) };
        const cap = w.capturer(strip);
        const big = { minPixels: 500 };
        try {
            await quiet(cap, big);
            const page = { down: [], up: [] };
            for (const dir of ['down', 'up']) {
                // 空打ち 3 回: elecxzy の C-v / M-v は 1 画面ではなく 20 行カーソルを動かし、カーソルが画面の外に出るまで
                // 表示は動かない。向きを変えた直後もそうなので、どのエディタも表示が動き始めてから測る。
                for (let i = 0; i < 3; i++) {
                    w.key(...app.keys[dir === 'down' ? 'pageDown' : 'pageUp'][0]);
                    await sleep(150);
                    await quiet(cap, big);
                }
                for (let i = 0; i < N.page; i++) {
                    assertForeground(run, win);
                    const r = await timeKeys(cap, app.keys[dir === 'down' ? 'pageDown' : 'pageUp'], big);
                    page[dir].push(r.first);
                    await quiet(cap, big);
                }
            }
            // 1MB をクリップボードに入れて、先頭に貼る。コピーは画面に何も出ず時間を測れないので、ここで入れる。
            setClipboard(fx.clip);
            await send(app.keys.toStart);
            await quiet(cap, big);
            const ops = { paste: [], pasteDone: [], undo: [], undoDone: [], redo: [], redoDone: [] };
            for (let i = 0; i < N.cycles; i++) {
                for (const op of ['paste', 'undo', 'redo']) {
                    assertForeground(run, win);
                    const r = await timeKeys(cap, app.keys[op], { ...big, quietMs: 400 });
                    ops[op].push(r.first);
                    ops[`${op}Done`].push(r.done);
                    await quiet(cap, big);
                }
                await send(app.keys.undoRedo ?? app.keys.undo); // 次の回のために貼り付ける前に戻す
                await quiet(cap, big);
            }
            return {
                pageDown: summarize(page.down), pageUp: summarize(page.up),
                ...Object.fromEntries(Object.entries(ops).map(([k, v]) => [k, summarize(v.filter((x) => x !== null))])),
                timeouts: Object.fromEntries(Object.entries({ ...page, ...ops }).map(([k, v]) => [k, v.filter((x) => x === null).length])),
            };
        } finally { cap.close(); }
    } finally { await cleanup(run); }
}

/**
 * 空のファイルに 1 字ずつ打つ。キーから、その行の画面が変わるまで。
 * 測る行の帯は、8 字打ったあと、さらに 8 字打って変わった場所から決める (エディタごとに本文の位置が違う)。
 * 打つ間隔はカーソルの点滅より短くし (どのエディタも打っている間は点滅しない)、点滅は幅で見分ける。
 */
async function measureTyping(app, root, fx) {
    const run = launch(app, root, fx.empty);
    try {
        const { win } = await waitWindow(run);
        await settleWindow(run, win);
        const c = await prepareWindow(run, win);
        await sleep(1500);
        const full = w.capturer(c);
        let band;
        try {
            // 2 回に分ける: 最初の打鍵で消える表示 (Emacs の起動時のメッセージなど) を、2 回目の比較に入れない。
            for (let i = 0; i < 8; i++) { w.key(VK.A + (i % 26)); await sleep(120); }
            await sleep(600);
            const before = Uint32Array.from(full.grab());
            for (let i = 8; i < 16; i++) { w.key(VK.A + (i % 26)); await sleep(120); }
            await sleep(600);
            band = findTextBand(before, full.grab(), c);
        } finally { full.close(); }
        if (!band) throw new Error(`${app.id}: 打った文字の位置が見つからない`);
        const cap = w.capturer(band);
        const samples = [];
        let timeouts = 0;
        try {
            for (let i = 0; i < N.typing; i++) {
                assertForeground(run, win);
                const r = await timeKeys(cap, [[VK.A + ((i + 16) % 26), []]], { minPixels: 6, minWidth: 3, quietMs: 60, timeoutMs: 2000 });
                if (r.first === null) timeouts++; else samples.push(r.first);
                await sleep(80 + (i % 5) * 20);
            }
        } finally { cap.close(); }
        return { ...summarize(samples), timeouts };
    } finally { await cleanup(run); }
}

/** 変わった行のまとまりのうち、いちばん横に広いもの (打った 8 字の行。タブの印や桁の表示は狭い)。 */
export function findTextBand(a, b, c) {
    const rows = [];
    for (let y = 0; y < c.h; y++) {
        let minX = Infinity, maxX = -1;
        for (let x = 0; x < c.w; x++) {
            const i = y * c.w + x;
            if ((a[i] & 0xffffff) !== (b[i] & 0xffffff)) { if (x < minX) minX = x; maxX = x; }
        }
        rows.push(maxX >= 0 ? { minX, maxX } : null);
    }
    const groups = [];
    for (let y = 0; y < rows.length; y++) {
        if (!rows[y]) continue;
        const g = groups[groups.length - 1];
        // 2 行までの隙間 (i の点など) はつなぐ。
        if (g && g.y1 >= y - 3) { g.y1 = y; g.minX = Math.min(g.minX, rows[y].minX); g.maxX = Math.max(g.maxX, rows[y].maxX); }
        else groups.push({ y0: y, y1: y, minX: rows[y].minX, maxX: rows[y].maxX });
    }
    const best = groups.sort((p, q) => (q.maxX - q.minX) - (p.maxX - p.minX))[0];
    if (!best) return null;
    const pad = 4;
    const y0 = Math.max(0, best.y0 - pad), y1 = Math.min(c.h - 1, best.y1 + pad);
    return { x: c.x, y: c.y + y0, w: c.w, h: y1 - y0 + 1 };
}

// ---- 本体 ---------------------------------------------------------------------------------------

async function main() {
    const apps = resolveApps(opt('only'));
    for (const a of apps) if (!a.installed) console.log(`- ${a.name}: 入っていないので飛ばす`);
    const running = apps.filter((a) => a.installed);
    if (running.length === 0) throw new Error('測れるエディタが無い');
    const s = w.screenSize();
    if (s.w < RECT.x + RECT.w || s.h < RECT.y + RECT.h) throw new Error(`画面が小さい (${s.w}x${s.h}、${RECT.x + RECT.w}x${RECT.y + RECT.h} 以上が要る)`);

    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'elecxzy-compare-'));
    const fx = makeFixtures(root);
    const backdrop = startBackdrop();
    await backdrop.ready();
    const result = {
        schema: 1,
        date: new Date().toISOString(),
        quick: QUICK,
        machine: machineInfo({ label: opt('machine') }),
        screen: { width: s.w, height: s.h, window: { width: RECT.w, height: RECT.h } },
        apps: {},
    };
    try {
        for (const app of running) {
            console.log(`\n== ${app.name} ${app.version}`);
            const r = { name: app.name, version: app.version };
            const step = async (key, fn) => {
                process.stdout.write(`  ${key} … `);
                try { r[key] = await fn(); console.log('ok'); }
                catch (e) { r[key] = { error: String(e.message || e) }; console.log(`error: ${r[key].error}`); }
            };
            await step('startup', () => measureStartup(app, root, fx));
            await step('open10MB', () => measureOpen(app, root, fx.mb10));
            await step('open50MB', () => measureOpen(app, root, fx.mb50));
            await step('editing', () => measureEditing(app, root, fx));
            await step('typing', () => measureTyping(app, root, fx));
            result.apps[app.id] = r;
            await sleep(2000);
        }
    } finally {
        backdrop.stop();
        fs.rmSync(root, { recursive: true, force: true });
    }

    const day = result.date.slice(0, 10);
    if (QUICK || argv.includes('--no-save')) {
        const out = path.join(HERE, '..', '.out', 'compare-last-run.json');
        fs.mkdirSync(path.dirname(out), { recursive: true });
        fs.writeFileSync(out, JSON.stringify(result, null, 2));
        console.log(`\n保存しない走り: ${path.relative(process.cwd(), out)}`);
    } else {
        const dir = path.join(HERE, 'results');
        fs.mkdirSync(dir, { recursive: true });
        let name = `${day}.json`;
        for (let n = 2; fs.existsSync(path.join(dir, name)); n++) name = `${day}_${n}.json`;
        fs.writeFileSync(path.join(dir, name), JSON.stringify(result, null, 2) + '\n');
        console.log(`\n保存: benchmark/compare/results/${name}`);
        writeReport(HERE);
    }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    main().catch((e) => { console.error(e); process.exit(1); });
}
