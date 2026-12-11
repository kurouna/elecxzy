/**
 * 比較ベンチの最新の結果から RESULTS.md (エディタを列にした表) を作る。
 *   node benchmark/compare/report.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** 表の行: [見出し, 結果から値を取り出す関数, 単位]。値が無ければ —、測れなかったら「失敗」。 */
export const ROWS = [
    ['起動: ウィンドウが出るまで (中央値)', (r) => r.startup?.window?.p50, 'ms', (r) => r.startup?.error],
    ['起動: 本文の文字が出るまで (中央値)', (r) => r.startup?.text?.p50, 'ms', (r) => r.startup?.error],
    ['起動: 画面が落ち着くまで (中央値)', (r) => r.startup?.settled?.p50, 'ms', (r) => r.startup?.error],
    ['10MB を開く: 本文の文字が出るまで', (r) => r.open10MB?.text?.p50, 'ms', (r) => r.open10MB?.error],
    ['50MB を開く: 本文の文字が出るまで', (r) => r.open50MB?.text?.p50, 'ms', (r) => r.open50MB?.error],
    ['打鍵 → 画面 p50', (r) => r.typing?.p50, 'ms', (r) => r.typing?.error],
    ['打鍵 → 画面 p95', (r) => r.typing?.p95, 'ms', (r) => r.typing?.error],
    ['ページ送り p50', (r) => r.editing?.pageDown?.p50, 'ms', (r) => r.editing?.error],
    ['ページ戻り p50', (r) => r.editing?.pageUp?.p50, 'ms', (r) => r.editing?.error],
    ['1MB の貼り付け p50', (r) => r.editing?.paste?.p50, 'ms', (r) => r.editing?.error],
    ['undo (貼り付けを戻す) p50', (r) => r.editing?.undo?.p50, 'ms', (r) => r.editing?.error],
    ['redo (貼り付けをやり直す) p50', (r) => r.editing?.redo?.p50, 'ms', (r) => r.editing?.error],
    ['メモリ: 起動後 (private, 全プロセス)', (r) => r.startup?.memory?.privateMB, 'MB', (r) => r.startup?.error],
    ['メモリ: 50MB を開いた後 (private)', (r) => r.open50MB?.memory?.privateMB, 'MB', (r) => r.open50MB?.error],
    ['待機中の CPU (30 秒、全プロセス、1 コア = 100%)', (r) => r.startup?.idleCpuPercent, '%', (r) => r.startup?.error],
];

const fmt = (v, unit) => {
    if (v == null) return '—';
    if (unit === '%') return `${v.toFixed(2)} %`;
    return `${v >= 100 ? Math.round(v) : v.toFixed(1)} ${unit}`;
};

export function renderMarkdown(result) {
    const ids = Object.keys(result.apps);
    const head = `| 指標 | ${ids.map((id) => `${result.apps[id].name} ${result.apps[id].version}`).join(' | ')} |`;
    const sep = `|:---|${ids.map(() => '---:').join('|')}|`;
    const rows = ROWS.map(([label, get, unit, err]) => `| ${label} | ${ids.map((id) => {
        const r = result.apps[id];
        const v = get(r);
        return v == null && err?.(r) ? '失敗' : fmt(v, unit);
    }).join(' | ')} |`);
    const errors = ids.flatMap((id) => Object.entries(result.apps[id])
        .filter(([, v]) => v && typeof v === 'object' && v.error)
        .map(([k, v]) => `- ${result.apps[id].name} の ${k}: ${v.error}`));
    const m = result.machine;
    return [
        '# エディタの比較ベンチ',
        '',
        '`npm run bench:compare` が作ります (手で編集しない)。測り方と注意は [README.md](README.md)。',
        '',
        `測った日: ${result.date.slice(0, 10)} / ${m.cpu}, ${m.memGB}GB, ${m.os}, 電源: ${m.onBattery ? 'バッテリー' : 'AC'} / 画面 ${result.screen.width}x${result.screen.height}、ウィンドウ ${result.screen.window.width}x${result.screen.window.height}`,
        '',
        head, sep, ...rows,
        '',
        '時間は、キーを送る (または起動する) 直前から、Windows が合成した画面に変化が出るまで。画面の読み取りは垂直同期に揃うので、',
        '分解能は 1 フレーム (60Hz で 16.7ms)。モニタ自体の表示の遅れは含まない。各エディタは使い捨てのプロファイルで、既定の設定のまま。',
        ...(errors.length ? ['', '## 測れなかったもの', '', ...errors] : []),
        '',
    ].join('\n');
}

export function writeReport(dir) {
    const resultsDir = path.join(dir, 'results');
    const files = fs.readdirSync(resultsDir).filter((f) => f.endsWith('.json')).sort();
    if (files.length === 0) return;
    const latest = JSON.parse(fs.readFileSync(path.join(resultsDir, files[files.length - 1]), 'utf8'));
    fs.writeFileSync(path.join(dir, 'RESULTS.md'), renderMarkdown(latest));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    writeReport(path.dirname(fileURLToPath(import.meta.url)));
}
