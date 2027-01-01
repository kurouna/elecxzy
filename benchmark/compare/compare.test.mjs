/**
 * 比較ベンチの純粋な部分: 画面の差分、測る行の帯の決め方、文字の輪郭の数え方、題材、版の表記、表。
 * 測定そのもの (実キーと画面の読み取り) は npm run bench:compare でだけ走る。
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { diff } from './win32.mjs';
import { findTextBand, edges, textOf } from './compare.mjs';
import { normalizeVersion, resolveApps, APPS } from './apps.mjs';
import { renderMarkdown, ROWS } from './report.mjs';

const W = 0xffffff, K = 0x000000;
const frame = (w, h, fill = W) => new Uint32Array(w * h).fill(fill);

describe('diff', () => {
    it('同じなら 0、違う点の数と外接矩形を返す', () => {
        const a = frame(10, 5), b = frame(10, 5);
        expect(diff(a, b, 10)).toEqual({ count: 0 });
        b[1 * 10 + 2] = K;
        b[3 * 10 + 7] = K;
        expect(diff(a, b, 10)).toEqual({ count: 2, x: 2, y: 1, w: 6, h: 3 });
    });

    it('上位 8 bit (アルファ) の違いは数えない', () => {
        const a = frame(4, 1, 0x00ffffff), b = frame(4, 1, 0xffffffff);
        expect(diff(a, b, 4).count).toBe(0);
    });

    it('数と矩形は、変えた点の集合と一致する', () => {
        fc.assert(fc.property(fc.uniqueArray(fc.nat(199), { minLength: 1, maxLength: 40 }), (idx) => {
            const a = frame(20, 10), b = frame(20, 10);
            for (const i of idx) b[i] = K;
            const d = diff(a, b, 20);
            const xs = idx.map((i) => i % 20), ys = idx.map((i) => Math.floor(i / 20));
            expect(d.count).toBe(idx.length);
            expect([d.x, d.y, d.w, d.h]).toEqual([Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs) + 1, Math.max(...ys) - Math.min(...ys) + 1]);
        }));
    });
});

describe('findTextBand', () => {
    const c = { x: 100, y: 50, w: 60, h: 40 };
    const paint = (px, x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px[y * c.w + x] = K; };

    it('いちばん横に広い変化の行 (打った文字) を、上下 4 点の余白を付けて全幅で返す', () => {
        const a = frame(c.w, c.h), b = frame(c.w, c.h);
        paint(b, 5, 45, 10, 14); // 打った文字の行
        paint(b, 50, 54, 2, 3); // タブの印のような狭い変化
        paint(b, 40, 48, 33, 36); // 桁の表示
        expect(findTextBand(a, b, c)).toEqual({ x: 100, y: 50 + 6, w: 60, h: 14 - 10 + 1 + 8 });
    });

    it('2 点以内の隙間はつなげて 1 つの行とみなす', () => {
        const a = frame(c.w, c.h), b = frame(c.w, c.h);
        paint(b, 5, 30, 10, 11);
        paint(b, 5, 30, 14, 15); // 12, 13 が空いている
        expect(findTextBand(a, b, c)).toEqual({ x: 100, y: 50 + 6, w: 60, h: 15 - 10 + 1 + 8 });
    });

    it('余白は枠の外にはみ出さない', () => {
        const a = frame(c.w, c.h), b = frame(c.w, c.h);
        paint(b, 0, 59, 0, 1);
        expect(findTextBand(a, b, c)).toEqual({ x: 100, y: 50, w: 60, h: 6 });
    });

    it('変化が無ければ null', () => {
        expect(findTextBand(frame(c.w, c.h), frame(c.w, c.h), c)).toBeNull();
    });
});

describe('edges', () => {
    it('無地なら 0、縦縞なら中央の領域の境目の数', () => {
        const w = 100, h = 50;
        expect(edges(frame(w, h), w, h)).toBe(0);
        const px = frame(w, h);
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (x % 2) px[y * w + x] = K;
        // 横 20〜50 (x = 20..49) の隣どうし 29 組、縦 30〜70% (y = 15..34) の 20 行。
        expect(edges(px, w, h)).toBe(29 * 20);
    });

    it('中央の領域の外の変化は数えない (タイトルバーやステータスバー)', () => {
        const w = 100, h = 50;
        const px = frame(w, h);
        for (let x = 0; x < w; x += 2) { px[x] = K; px[(h - 1) * w + x] = K; px[20 * w + 90 + (x % 10)] = K; }
        expect(edges(px, w, h)).toBe(0);
    });

    it('明るさの差が小さい (60 以下) 色の違いは数えない', () => {
        const w = 100, h = 50;
        const px = frame(w, h, 0x808080);
        for (let i = 0; i < px.length; i += 2) px[i] = 0x9a9a9a; // 差 26
        expect(edges(px, w, h)).toBe(0);
    });
});

describe('textOf', () => {
    it('指定の大きさ以上で、1 行 80 字前後、毎回同じ', () => {
        const t = textOf(20_000);
        expect(t.length).toBeGreaterThanOrEqual(20_000);
        expect(t.length).toBeLessThan(20_000 + 120);
        expect(textOf(20_000)).toBe(t);
        const lines = t.split('\n').filter(Boolean);
        expect(Math.max(...lines.map((l) => l.length))).toBeLessThan(100);
        expect(lines[0].startsWith('line 0000000 ')).toBe(true);
    });

    it('貼り付ける文字列は、ファイルと同じ行を 1 つも含まない', () => {
        const file = new Set(textOf(50_000).split('\n'));
        const paste = textOf(50_000, { head: 'PASTED', words: ['mike', 'november'] }).split('\n').filter(Boolean);
        expect(paste.some((l) => file.has(l))).toBe(false);
    });
});

describe('apps', () => {
    it('版の表記を揃える', () => {
        expect(normalizeVersion('1.32.0+stable.402.53049128')).toBe('1.32.0');
        expect(normalizeVersion('31, 1, 0, 0')).toBe('31.1.0');
        expect(normalizeVersion('0.27.6.0')).toBe('0.27.6');
        expect(normalizeVersion('1.149.0')).toBe('1.149.0');
    });

    it('--only で絞り、どのエディタも 6 つの操作のキーを持つ', () => {
        // 版は読まない: 入っているエディタごとに PowerShell が起きて、負荷が高いと 5 秒の制限を越える。
        expect(resolveApps('zed,emacs', { readVersion: () => null }).map((a) => a.id)).toEqual(['zed', 'emacs']);
        for (const a of APPS) {
            for (const op of ['pageDown', 'pageUp', 'toStart', 'paste', 'undo', 'redo']) {
                expect(a.keys[op], `${a.id}.${op}`).toBeTruthy();
                for (const [vk, mods] of a.keys[op]) {
                    expect(Number.isInteger(vk)).toBe(true);
                    expect(mods.every((m) => ['ctrl', 'alt', 'shift'].includes(m))).toBe(true);
                }
            }
        }
    });

    it('起動の引数に、使い捨てのプロファイルと開くファイルが入る (Emacs は -Q で個人の設定を読まない)', () => {
        for (const a of APPS) {
            const args = a.args('C:\\tmp\\profile', 'C:\\tmp\\file.txt');
            expect(args[args.length - 1]).toBe('C:\\tmp\\file.txt');
            if (a.id === 'emacs') expect(args).toContain('-Q');
            else expect(args.join(' ')).toContain('C:\\tmp\\profile');
        }
    });

    it('elecxide の --config-dir は、フォルダと別の引数にする (= でつなぐとファイル名と読まれ、普段の設定で起動する)', () => {
        const app = APPS.find((a) => a.id === 'elecxide');
        expect(app.args('C:\\tmp\\profile', 'C:\\tmp\\file.txt')).toEqual(['--config-dir', 'C:\\tmp\\profile', 'C:\\tmp\\file.txt']);
    });
});

describe('renderMarkdown', () => {
    const result = {
        date: '2026-12-11T00:00:00.000Z',
        machine: { cpu: 'Test CPU', memGB: 16, os: 'Windows', onBattery: false },
        screen: { width: 1920, height: 1080, window: { width: 1400, height: 900 } },
        apps: {
            a: { name: 'Alpha', version: '1.0', startup: { window: { p50: 123.4 }, text: { p50: 456 }, settled: { p50: 789 }, memory: { privateMB: 10.25 }, idleCpuPercent: 0.5 }, typing: { p50: 16.1, p95: 17 } },
            b: { name: 'Beta', version: '2.0', startup: { error: 'ウィンドウが出ない' }, typing: { p50: 32 } },
        },
    };
    const md = renderMarkdown(result);

    it('エディタが列、測れなかった項目は「失敗」、無い値は —', () => {
        expect(md).toContain('| 指標 | Alpha 1.0 | Beta 2.0 |');
        expect(md).toMatch(/\| 起動: ウィンドウが出るまで \(中央値\) \| 123 ms \| 失敗 \|/);
        expect(md).toMatch(/\| 打鍵 → 画面 p50 \| 16\.1 ms \| 32\.0 ms \|/);
        expect(md).toMatch(/\| ページ送り p50 \| — \| — \|/);
        expect(md).toMatch(/\| メモリ: 起動後 \(private, 全プロセス\) \| 10\.3 MB \| 失敗 \|/);
        expect(md).toContain('| 0.50 % |');
        expect(md).toContain('- Beta の startup: ウィンドウが出ない');
    });

    it('表の行の数は ROWS と同じ', () => {
        const rows = md.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| 指標'));
        expect(rows).toHaveLength(ROWS.length);
    });
});

describe('題材の行', () => {
    it('何行送っても、測る帯の見た目が変わる (1 画面の行数はエディタごとに違う)', () => {
        for (const opts of [{}, { head: 'PASTED', words: ['mike', 'november', 'oscar', 'papa', 'quebec', 'romeo', 'sierra', 'tango', 'uniform', 'victor', 'whiskey', 'zulu'] }]) {
            // 行番号は帯の外にあるので、除いて比べる
            const body = textOf(40_000, opts).trimEnd().split('\n').map((l) => l.split(' ').slice(2).join(' '));
            for (let shift = 1; shift <= 200; shift++) {
                const same = body.slice(0, 30).filter((l, i) => l === body[i + shift]).length;
                expect(same, `${shift} 行`).toBeLessThan(3);
            }
        }
    });
});
