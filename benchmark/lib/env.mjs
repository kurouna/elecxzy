/**
 * 測った環境の記録。結果は公開するので、ホスト名・ユーザー名・パスは入れない
 * (CPU・メモリ・OS・電源の状態など、数値の解釈に要るものだけ)。
 */
import { execFileSync, execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const tryRun = (fn) => { try { return fn(); } catch { return null; } };
const ps = (cmd) => execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', cmd],
    { encoding: 'utf8', windowsHide: true }).trim();

export function gitInfo(repo) {
    const git = (args) => execSync(`git ${args}`, { cwd: repo, encoding: 'utf8' }).trim();
    const commit = tryRun(() => git('rev-parse HEAD'));
    // benchmark/ 自体の変更 (結果の追加など) は「測ったソースが未コミット」には数えない。
    const dirty = tryRun(() => git('status --porcelain -- . ":(exclude)benchmark"').length > 0);
    return { commit, short: commit?.slice(0, 7) ?? null, dirty };
}

export function machineInfo({ label } = {}) {
    const cpus = os.cpus();
    const cpu = cpus[0]?.model.trim() ?? 'unknown';
    const memGB = Math.round(os.totalmem() / 2 ** 30);
    // 電源プランと AC / バッテリー (ノート PC は省電力で数値が大きく変わる)。
    // 名前は OS の言語とコードページで化けるので、既定のプランの GUID から英語名を引く。
    const powerPlan = tryRun(() => {
        const guid = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
            .exec(execSync('powercfg /getactivescheme', { encoding: 'latin1' }))?.[0]?.toLowerCase();
        if (!guid) return null;
        return {
            '381b4222-f694-41f0-9685-ff5bb260df2e': 'Balanced',
            '8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c': 'High performance',
            'a1841308-3541-4fab-bc81-f71556f20b4a': 'Power saver',
            'e9a42b02-d5df-448d-aa00-03f14749eb61': 'Ultimate performance',
        }[guid] ?? 'Custom';
    });
    const onBattery = tryRun(() => {
        const s = ps('(Get-CimInstance Win32_Battery | Select-Object -First 1).BatteryStatus');
        return s === '' ? false : s !== '2';  // 2 = AC 電源 (Win32_Battery の仕様)。電池が無ければ空
    });
    return {
        label: label || `${cpu.replace(/\(R\)|\(TM\)|CPU|\s+@.*$/g, '').replace(/\s+/g, ' ').trim()} / ${memGB}GB`,
        cpu,
        logicalCores: cpus.length,
        memGB,
        os: `${os.version()} (${os.release()})`,
        powerPlan,
        onBattery,
    };
}

export function appVersion(repo) {
    return JSON.parse(fs.readFileSync(path.join(repo, 'package.json'), 'utf8')).version;
}

/** userAgent から Electron と Chromium の版を取り出す。 */
export function runtimeFromUA(ua) {
    return {
        electron: /Electron\/([\d.]+)/.exec(ua || '')?.[1] ?? null,
        chrome: /Chrome\/([\d.]+)/.exec(ua || '')?.[1] ?? null,
    };
}
