import type { AppState } from './state';

const dayKey = (d: Date): string => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const lastNDays = (n: number, from = new Date()): string[] => {
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(from);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    out.push(dayKey(d));
  }
  return out;
};

export type StreakInfo = {
  count: number;
  protected: boolean;
  atRisk: boolean;
};

export const streakInfo = (
  history: AppState['history'],
  domainId: string,
): StreakInfo => {
  let count = 0;
  let shieldUsed = false;
  let atRisk = false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = dayKey(d);
    const held = !!history[key]?.[domainId]?.done;

    if (i === 0) {
      if (held) {
        count++;
      }
      continue;
    }

    if (held) {
      count++;
    } else {
      if (!shieldUsed) {
        shieldUsed = true;
        if (i === 1) atRisk = true;
        continue;
      }
      break;
    }
  }

  return { count, protected: shieldUsed && count > 0, atRisk };
};

export const consistency = (
  history: AppState['history'],
  domainId: string,
  windowDays = 14,
): number => {
  const days = lastNDays(windowDays);
  const held = days.filter((d) => history[d]?.[domainId]?.done).length;
  return Math.round((held / windowDays) * 100);
};

export const overallConsistency = (
  history: AppState['history'],
  domainIds: string[],
  windowDays = 14,
): number => {
  if (domainIds.length === 0) return 0;
  const total = domainIds.reduce((acc, id) => acc + consistency(history, id, windowDays), 0);
  return Math.round(total / domainIds.length);
};

export const heldOnDay = (
  history: AppState['history'],
  domainId: string,
  dayKeyStr: string,
): boolean => !!history[dayKeyStr]?.[domainId]?.done;
