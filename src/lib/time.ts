export const todayKey = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function formatShortCountdown(when: Date, now: Date): string {
  const diff = when.getTime() - now.getTime();
  if (diff < 0) return '—';
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(hours / 24);
  if (days >= 1) return `${days}D`;
  if (hours >= 1) return `${hours}H`;
  const mins = Math.floor(diff / 60000);
  return `${mins}M`;
}
