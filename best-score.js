const BEST_KEY = 'bruno-treat-catcher:best';
const DEVICE_KEY = 'bruno-treat-catcher:device';
const MAX_SCORE = 1_000_000_000;

function read(key) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}

function write(key, value) {
  try { window.localStorage.setItem(key, value); } catch {}
}

function safeScore(value) {
  const score = Number(value);
  return Number.isSafeInteger(score) && score >= 0 && score <= MAX_SCORE ? score : 0;
}

let best = safeScore(read(BEST_KEY));
let synced = 0;
const device = read(DEVICE_KEY) || window.crypto?.randomUUID?.();
if (device) write(DEVICE_KEY, device);

export function rememberBest(score = 0) {
  const previous = best;
  best = Math.max(best, safeScore(read(BEST_KEY)), safeScore(score));
  if (best > previous) write(BEST_KEY, best);
  return best;
}

export async function syncBest({ initial = false } = {}) {
  rememberBest();
  if (!device || (!initial && best <= synced)) return best;
  const sendScore = best > synced;
  try {
    const response = await fetch('/api/best-score', {
      method: sendScore ? 'POST' : 'GET',
      headers: { 'X-Bruno-Device': device, ...(sendScore ? { 'Content-Type': 'application/json' } : {}) },
      body: sendScore ? JSON.stringify({ score: best }) : undefined,
      keepalive: sendScore,
    });
    if (response.ok) {
      const { bestScore } = await response.json();
      synced = Math.max(synced, safeScore(bestScore));
      rememberBest(synced);
    }
  } catch {}
  return best;
}
