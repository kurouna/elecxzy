/**
 * 比較ベンチの Win32 の部品: ウィンドウを探して前面に出す・置く、実キーを送る (SendInput)、画面を読む (GDI)。
 *
 * どのエディタもページの中からは測れない (elecxide と Zed はネイティブ) ので、外から同じ方法で測る。
 * キーは OS の入力の入口から送り、結果は Windows が合成した画面 (デスクトップの DC) から読む。
 * 座標はすべて物理ピクセル (Per-Monitor v2)。
 */

import { createRequire } from 'node:module';
import { performance } from 'node:perf_hooks';

const require = createRequire(import.meta.url);

let api = null;

export function win32() {
    if (api) return api;
    if (process.platform !== 'win32') throw new Error('比較ベンチは Windows でだけ動く');
    const koffi = require('koffi');
    const user32 = koffi.load('user32.dll');
    const gdi32 = koffi.load('gdi32.dll');
    const dwmapi = koffi.load('dwmapi.dll');
    const imm32 = koffi.load('imm32.dll');
    const kernel32 = koffi.load('kernel32.dll');

    const KEYBDINPUT = koffi.struct('CMP_KEYBDINPUT', { wVk: 'uint16', wScan: 'uint16', dwFlags: 'uint32', time: 'uint32', dwExtraInfo: 'uintptr_t' });
    const MOUSEINPUT = koffi.struct('CMP_MOUSEINPUT', { dx: 'int32', dy: 'int32', mouseData: 'uint32', dwFlags: 'uint32', time: 'uint32', dwExtraInfo: 'uintptr_t' });
    const INPUT = koffi.struct('CMP_INPUT', { type: 'uint32', u: koffi.union('CMP_INPUT_U', { ki: KEYBDINPUT, mi: MOUSEINPUT }) });
    const RECT = koffi.struct('CMP_RECT', { left: 'int32', top: 'int32', right: 'int32', bottom: 'int32' });
    const BMIH = koffi.struct('CMP_BMIH', {
        biSize: 'uint32', biWidth: 'int32', biHeight: 'int32', biPlanes: 'uint16', biBitCount: 'uint16',
        biCompression: 'uint32', biSizeImage: 'uint32', biXPelsPerMeter: 'int32', biYPelsPerMeter: 'int32',
        biClrUsed: 'uint32', biClrImportant: 'uint32',
    });
    const EnumProc = koffi.proto('int __stdcall CMP_EnumProc(uintptr_t hwnd, intptr_t lp)');

    const SendInput = user32.func('uint32_t __stdcall SendInput(uint32_t n, _In_ CMP_INPUT *p, int cb)');
    const MapVirtualKeyW = user32.func('uint32_t __stdcall MapVirtualKeyW(uint32_t code, uint32_t type)');
    const EnumWindows = user32.func('int __stdcall EnumWindows(CMP_EnumProc *cb, intptr_t lp)');
    const IsWindowVisible = user32.func('int __stdcall IsWindowVisible(uintptr_t hwnd)');
    const GetWindowThreadProcessId = user32.func('uint32_t __stdcall GetWindowThreadProcessId(uintptr_t hwnd, _Out_ uint32_t *pid)');
    const GetWindowTextW = user32.func('int __stdcall GetWindowTextW(uintptr_t hwnd, _Out_ uint16_t *s, int n)');
    const GetForegroundWindow = user32.func('uintptr_t __stdcall GetForegroundWindow()');
    const SetForegroundWindow = user32.func('int __stdcall SetForegroundWindow(uintptr_t hwnd)');
    const BringWindowToTop = user32.func('int __stdcall BringWindowToTop(uintptr_t hwnd)');
    const ShowWindow = user32.func('int __stdcall ShowWindow(uintptr_t hwnd, int cmd)');
    const SetWindowPos = user32.func('int __stdcall SetWindowPos(uintptr_t hwnd, uintptr_t after, int x, int y, int cx, int cy, uint32_t flags)');
    const AttachThreadInput = user32.func('int __stdcall AttachThreadInput(uint32_t a, uint32_t b, int attach)');
    const GetClientRect = user32.func('int __stdcall GetClientRect(uintptr_t hwnd, _Out_ CMP_RECT *r)');
    const ClientToScreen = user32.func('int __stdcall ClientToScreen(uintptr_t hwnd, _Inout_ int32_t *pt)');
    const SetCursorPos = user32.func('int __stdcall SetCursorPos(int x, int y)');
    const GetSystemMetrics = user32.func('int __stdcall GetSystemMetrics(int i)');
    const SendMessageW = user32.func('intptr_t __stdcall SendMessageW(uintptr_t hwnd, uint32_t msg, uintptr_t w, intptr_t l)');
    const SetProcessDpiAwarenessContext = user32.func('int __stdcall SetProcessDpiAwarenessContext(intptr_t v)');
    const GetDC = user32.func('uintptr_t __stdcall GetDC(uintptr_t hwnd)');
    const ReleaseDC = user32.func('int __stdcall ReleaseDC(uintptr_t hwnd, uintptr_t dc)');
    const CreateCompatibleDC = gdi32.func('uintptr_t __stdcall CreateCompatibleDC(uintptr_t dc)');
    const CreateCompatibleBitmap = gdi32.func('uintptr_t __stdcall CreateCompatibleBitmap(uintptr_t dc, int w, int h)');
    const SelectObject = gdi32.func('uintptr_t __stdcall SelectObject(uintptr_t dc, uintptr_t obj)');
    const DeleteObject = gdi32.func('int __stdcall DeleteObject(uintptr_t obj)');
    const DeleteDC = gdi32.func('int __stdcall DeleteDC(uintptr_t dc)');
    const BitBlt = gdi32.func('int __stdcall BitBlt(uintptr_t dst, int x, int y, int w, int h, uintptr_t src, int sx, int sy, uint32_t rop)');
    const GetDIBits = gdi32.func('int __stdcall GetDIBits(uintptr_t dc, uintptr_t bmp, uint32_t start, uint32_t lines, void *bits, CMP_BMIH *bmi, uint32_t usage)');
    const DwmGetWindowAttribute = dwmapi.func('int32_t __stdcall DwmGetWindowAttribute(uintptr_t hwnd, uint32_t attr, _Out_ CMP_RECT *pv, uint32_t cb)');
    const ImmGetDefaultIMEWnd = imm32.func('uintptr_t __stdcall ImmGetDefaultIMEWnd(uintptr_t hwnd)');
    const GetCurrentThreadId = kernel32.func('uint32_t __stdcall GetCurrentThreadId()');

    SetProcessDpiAwarenessContext(-4);

    const KEYEVENTF_EXTENDEDKEY = 0x1, KEYEVENTF_KEYUP = 0x2;
    const EXTENDED = new Set([0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x27, 0x28, 0x2D, 0x2E]);
    const inputSize = koffi.sizeof(INPUT);
    const keyInput = (vk, up) => ({
        type: 1,
        u: { ki: { wVk: vk, wScan: MapVirtualKeyW(vk, 0), dwFlags: (up ? KEYEVENTF_KEYUP : 0) | (EXTENDED.has(vk) ? KEYEVENTF_EXTENDEDKEY : 0), time: 0, dwExtraInfo: 0 } },
    });

    const titleOf = (hwnd) => {
        const buf = new Uint16Array(256);
        const n = GetWindowTextW(hwnd, buf, 256);
        return String.fromCharCode(...buf.slice(0, Math.max(0, n)));
    };
    const pidOf = (hwnd) => { const out = [0]; GetWindowThreadProcessId(hwnd, out); return out[0]; };
    const frame = (hwnd) => {
        const r = {};
        if (DwmGetWindowAttribute(hwnd, 9 /* DWMWA_EXTENDED_FRAME_BOUNDS */, r, koffi.sizeof(RECT)) !== 0) return null;
        return { x: r.left, y: r.top, w: r.right - r.left, h: r.bottom - r.top };
    };

    api = {
        /**
         * キーを 1 つ押して離す。mods は 'ctrl' / 'alt' / 'shift' の並び。押す直前の時刻を返す。
         * 修飾キーを含めて 1 回の SendInput で送る (間に別の入力が割り込まない)。
         */
        key(vk, mods = []) {
            const MOD = { ctrl: 0x11, alt: 0x12, shift: 0x10 };
            const m = mods.map((x) => MOD[x]);
            const seq = [...m.map((v) => keyInput(v, false)), keyInput(vk, false), keyInput(vk, true), ...m.reverse().map((v) => keyInput(v, true))];
            const t = performance.now();
            SendInput(seq.length, seq, inputSize);
            return t;
        },
        /** pid の見えているトップレベルのウィンドウ (大きいものから)。 */
        windowsOf(pids) {
            const set = new Set(pids);
            const found = [];
            EnumWindows((hwnd) => {
                if (IsWindowVisible(hwnd) && set.has(pidOf(hwnd))) {
                    const f = frame(hwnd);
                    if (f && f.w >= 200 && f.h >= 150) found.push({ hwnd, title: titleOf(hwnd), frame: f });
                }
                return 1;
            }, 0);
            return found.sort((a, b) => b.frame.w * b.frame.h - a.frame.w * a.frame.h);
        },
        frame,
        title: titleOf,
        /** クライアント領域 (画面の座標)。 */
        client(hwnd) {
            const r = {};
            GetClientRect(hwnd, r);
            const pt = new Int32Array([0, 0]);
            ClientToScreen(hwnd, pt);
            return { x: pt[0], y: pt[1], w: r.right - r.left, h: r.bottom - r.top };
        },
        foreground: () => GetForegroundWindow(),
        /** 前面に出す。Windows は他のプロセスが前面を奪うのを制限するので、前面のスレッドに入力をつないでから頼む。 */
        activate(hwnd) {
            ShowWindow(hwnd, 9 /* SW_RESTORE */);
            const fg = GetForegroundWindow();
            const fgThread = fg ? GetWindowThreadProcessId(fg, [0]) : 0;
            const me = GetCurrentThreadId();
            if (fgThread && fgThread !== me) AttachThreadInput(me, fgThread, 1);
            BringWindowToTop(hwnd);
            SetForegroundWindow(hwnd);
            if (fgThread && fgThread !== me) AttachThreadInput(me, fgThread, 0);
            return BigInt(GetForegroundWindow()) === BigInt(hwnd);
        },
        /** 見えている枠 (DWM) が rect になるように置く。枠の外の影の分はウィンドウごとに違うので、置いてから測って直す (2 回)。 */
        place(hwnd, rect) {
            ShowWindow(hwnd, 9);
            for (let i = 0; i < 2; i++) {
                const f = frame(hwnd);
                // SetWindowPos は影を含む外枠で指定するので、今の外枠と見えている枠の差を足す。
                const out = {};
                user32Rect(hwnd, out);
                const dl = f ? f.x - out.left : 0, dt = f ? f.y - out.top : 0;
                const dr = f ? out.right - (f.x + f.w) : 0, db = f ? out.bottom - (f.y + f.h) : 0;
                SetWindowPos(hwnd, 0, rect.x - dl, rect.y - dt, rect.w + dl + dr, rect.h + dt + db, 0x0004 /* SWP_NOZORDER */ | 0x0010 /* SWP_NOACTIVATE */);
            }
            return frame(hwnd);
        },
        /** マウスの指を画面の右下の角へ (ホバーの効果を出さない)。 */
        parkCursor() {
            SetCursorPos(GetSystemMetrics(0) - 1, GetSystemMetrics(1) - 1);
        },
        screenSize: () => ({ w: GetSystemMetrics(0), h: GetSystemMetrics(1) }),
        /** ウィンドウの OS の IME を閉じる (半角英数で打つ)。 */
        closeIme(hwnd) {
            const ime = ImmGetDefaultIMEWnd(hwnd);
            if (!ime) return false;
            SendMessageW(ime, 0x283 /* WM_IME_CONTROL */, 6 /* IMC_SETOPENSTATUS */, 0);
            return SendMessageW(ime, 0x283, 5 /* IMC_GETOPENSTATUS */, 0) === 0;
        },
        /**
         * 画面の rect を読む道具。grab() のたびに BitBlt してピクセルを返す (BGRA を 32bit で)。
         * 同じ大きさのバッファを使い回すので、残したいときは呼び出し側で複製する。
         */
        capturer(rect) {
            const screen = GetDC(0);
            const mem = CreateCompatibleDC(screen);
            const bmp = CreateCompatibleBitmap(screen, rect.w, rect.h);
            const bmi = { biSize: koffi.sizeof(BMIH), biWidth: rect.w, biHeight: -rect.h, biPlanes: 1, biBitCount: 32, biCompression: 0, biSizeImage: 0, biXPelsPerMeter: 0, biYPelsPerMeter: 0, biClrUsed: 0, biClrImportant: 0 };
            const buf = Buffer.alloc(rect.w * rect.h * 4);
            const px = new Uint32Array(buf.buffer, buf.byteOffset, rect.w * rect.h);
            return {
                rect,
                grab() {
                    const old = SelectObject(mem, bmp);
                    BitBlt(mem, 0, 0, rect.w, rect.h, screen, rect.x, rect.y, 0x00CC0020 /* SRCCOPY */);
                    SelectObject(mem, old);
                    GetDIBits(mem, bmp, 0, rect.h, buf, bmi, 0);
                    return px;
                },
                close() { DeleteObject(bmp); DeleteDC(mem); ReleaseDC(0, screen); },
            };
        },
    };

    const GetWindowRect = user32.func('int __stdcall GetWindowRect(uintptr_t hwnd, _Out_ CMP_RECT *r)');
    function user32Rect(hwnd, out) { GetWindowRect(hwnd, out); }
    return api;
}

/** 2 枚の画面の違い: 変わったピクセルの数と、その外接矩形。 */
export function diff(a, b, width) {
    let count = 0, minX = Infinity, minY = Infinity, maxX = -1, maxY = -1;
    for (let i = 0; i < a.length; i++) {
        if ((a[i] & 0xffffff) !== (b[i] & 0xffffff)) {
            count++;
            const x = i % width, y = (i - x) / width;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
        }
    }
    return count === 0 ? { count: 0 } : { count, x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };
}
