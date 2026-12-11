/**
 * 標本の要約。遅延は裾の長い分布になり、体感の悪さは裾に出るので、平均ではなく
 * 中央値と p95 / p99 を主に見る。
 */

export function quantile(sorted, q) {
    if (sorted.length === 0) return null;
    const pos = (sorted.length - 1) * q;
    const lo = Math.floor(pos);
    const hi = Math.ceil(pos);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

const round = (v, d = 2) => (v == null || !Number.isFinite(v) ? null : Number(v.toFixed(d)));

/** 標本 (ms) を要約する。samples も丸めて残す (レポートの分布図に使う)。 */
export function summarize(samples, { keepSamples = true } = {}) {
    const s = samples.filter((v) => Number.isFinite(v));
    const sorted = [...s].sort((a, b) => a - b);
    const mean = s.length ? s.reduce((a, b) => a + b, 0) / s.length : null;
    return {
        n: s.length,
        mean: round(mean),
        p50: round(quantile(sorted, 0.5)),
        p95: round(quantile(sorted, 0.95)),
        p99: round(quantile(sorted, 0.99)),
        min: round(sorted[0]),
        max: round(sorted[sorted.length - 1]),
        ...(keepSamples ? { samples: s.map((v) => round(v, 1)) } : {}),
    };
}

export const median = (values) => quantile([...values].sort((a, b) => a - b), 0.5);
