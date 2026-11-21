const DEFAULT_SCHEDULE_MS = [1000, 2000, 5000, 10000, 30000, 60000, 300000, 900000, 3600000];

export function computeBackoffMs(
  attempt: number,
  random: () => number = Math.random,
  scheduleMs: number[] = DEFAULT_SCHEDULE_MS
): number {
  const index = Math.max(0, Math.min(attempt, scheduleMs.length - 1));
  const base = scheduleMs[index] ?? scheduleMs[scheduleMs.length - 1] ?? 1000;
  const jitter = base * 0.2 * random();
  return Math.round(base + jitter);
}

export function nextRetryIso(
  nowIso: string,
  attempt: number,
  random: () => number = Math.random,
  scheduleMs: number[] = DEFAULT_SCHEDULE_MS
): string {
  const next = Date.parse(nowIso) + computeBackoffMs(attempt, random, scheduleMs);
  return new Date(next).toISOString();
}
