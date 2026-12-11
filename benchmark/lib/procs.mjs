/**
 * elecxzy のプロセス群 (main・renderer・GPU・utility・日本語入力の helper) のメモリと CPU 時間。
 *
 * Electron は複数のプロセスに分かれるので、renderer の JS ヒープだけを見ると全体を見誤る。
 * Win32_Process を 1 回読み、コマンドラインにベンチ用プロファイルのパスを含むプロセスを根として、
 * その子孫 (ParentProcessId をたどる) をすべて数える。helper はプロファイルを引数に持たないが、
 * main の子なのでここに入る。
 */
import { execFileSync } from 'node:child_process';

const PS = `Get-CimInstance Win32_Process | Select-Object ProcessId,ParentProcessId,Name,CommandLine,WorkingSetSize,PrivatePageCount,UserModeTime,KernelModeTime | ConvertTo-Json -Compress`;

function listProcesses() {
    const out = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', PS],
        { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, windowsHide: true });
    return JSON.parse(out);
}

/** プロセスの種類 (Chromium の --type=、無ければ実行ファイル名)。 */
function kindOf(p) {
    const m = /--type=([a-z-]+)/.exec(p.CommandLine || '');
    if (m) return m[1];
    return /electron|elecxzy/i.test(p.Name) ? 'main' : p.Name.replace(/\.exe$/i, '');
}

/**
 * profile を引数に持つプロセスとその子孫の合計。
 * @returns {{ count, workingSetMB, privateMB, cpuMs, byKind: Record<string, { count, workingSetMB, privateMB, cpuMs }> }}
 */
export function appProcesses(profile) {
    const all = listProcesses();
    const needle = profile.toLowerCase();
    const roots = all.filter((p) => (p.CommandLine || '').toLowerCase().includes(needle));
    const ids = new Set(roots.map((p) => p.ProcessId));
    // 子孫を広げる (深さは数段なので素朴に繰り返す)。
    for (let changed = true; changed;) {
        changed = false;
        for (const p of all) {
            if (!ids.has(p.ProcessId) && ids.has(p.ParentProcessId)) { ids.add(p.ProcessId); changed = true; }
        }
    }
    const procs = all.filter((p) => ids.has(p.ProcessId));
    const mb = (b) => Number(b || 0) / 1024 / 1024;
    const byKind = {};
    const processes = [];
    let ws = 0, priv = 0, cpu100ns = 0;
    for (const p of procs) {
        const k = kindOf(p);
        processes.push({ pid: p.ProcessId, kind: k, cpuMs: (Number(p.UserModeTime || 0) + Number(p.KernelModeTime || 0)) / 10_000 });
        const e = (byKind[k] ??= { count: 0, workingSetMB: 0, privateMB: 0, cpuMs: 0 });
        e.count++;
        e.workingSetMB += mb(p.WorkingSetSize);
        // PrivatePageCount は名前に反してバイト数 (Win32_Process の仕様)。
        e.privateMB += mb(p.PrivatePageCount);
        e.cpuMs += (Number(p.UserModeTime || 0) + Number(p.KernelModeTime || 0)) / 10_000;
        ws += mb(p.WorkingSetSize);
        priv += mb(p.PrivatePageCount);
        cpu100ns += Number(p.UserModeTime || 0) + Number(p.KernelModeTime || 0);
    }
    for (const e of Object.values(byKind)) {
        e.workingSetMB = Number(e.workingSetMB.toFixed(1));
        e.privateMB = Number(e.privateMB.toFixed(1));
    }
    return {
        count: procs.length,
        workingSetMB: Number(ws.toFixed(1)),
        privateMB: Number(priv.toFixed(1)),
        cpuMs: cpu100ns / 10_000,
        byKind,
        processes,
    };
}

/**
 * 2 つのスナップショットの間に使った CPU 時間 (ms)。プロセスごとに引く。
 * 合計どうしを引くと、間に終わったプロセスの分だけ負になりうる (終わったプロセスのその間の分は
 * 分からないので数えない)。間に生まれたプロセスは全部を数える。番号が使い回されて小さくなったら
 * 別のプロセスとみなして全部を数える。
 */
export function cpuDelta(before, after) {
    const prev = new Map(before.processes.map((p) => [p.pid, p.cpuMs]));
    const byKind = {};
    let totalMs = 0;
    for (const p of after.processes) {
        const was = prev.get(p.pid);
        const used = was === undefined || p.cpuMs < was ? p.cpuMs : p.cpuMs - was;
        byKind[p.kind] = (byKind[p.kind] ?? 0) + used;
        totalMs += used;
    }
    return { totalMs, byKind };
}
