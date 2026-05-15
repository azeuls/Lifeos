import { Settings } from 'lucide-react';
import type { AppState, DayState, Meeting } from '../lib/state';
import type { Domain } from '../lib/domains';
import { ALL_DOMAINS, CORE_DOMAIN, INNER_DOMAINS, MIDDLE_DOMAINS, OUTER_DOMAINS } from '../lib/domains';
import { formatShortCountdown } from '../lib/time';
import CircleVisualization from '../components/CircleVisualization';

type Props = {
  state: AppState;
  todayState: DayState;
  cleanDays: number;
  nextMeeting: { when: Date; meeting: Meeting } | null;
  now: Date;
  onDomainTap: (d: Domain) => void;
  onSettings: () => void;
  onCrisis: () => void;
  onManual: () => void;
};

export default function HomeView({
  todayState,
  cleanDays,
  nextMeeting,
  now,
  onDomainTap,
  onSettings,
  onCrisis,
  onManual,
}: Props) {
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const dateStr = now
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' })
    .toUpperCase()
    .replace(/\s/g, '-');
  const doneCount = ALL_DOMAINS.filter((d) => todayState[d.id]?.done).length;

  return (
    <div className="min-h-[100dvh] flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-stone-900/80">
        <div className="flex items-center gap-3 text-[10px] tracking-[0.3em] text-stone-500">
          <span className="text-circle-core">CIRCLE</span>
          <span className="text-stone-700">/</span>
          <span>{timeStr}</span>
          <span className="text-stone-700">/</span>
          <span>{dateStr}</span>
        </div>
        <button
          onClick={onSettings}
          className="flex items-center gap-2 text-[10px] tracking-[0.3em] text-stone-500 hover:text-stone-200 transition min-h-[44px] px-2 -mr-2"
          aria-label="Configuration"
        >
          <Settings size={14} />
          CFG
        </button>
      </header>

      {/* Operational data strip */}
      <div className="grid grid-cols-3 border-b border-stone-900/80 text-[10px] tracking-[0.25em]">
        <DataCell label="T+ DAYS" value={String(cleanDays).padStart(3, '0')} />
        <DataCell label="HELD" value={`${doneCount}/${ALL_DOMAINS.length}`} />
        <DataCell
          label="NEXT MTG"
          value={nextMeeting ? formatShortCountdown(nextMeeting.when, now) : '—'}
        />
      </div>

      {/* Section label */}
      <div className="flex items-center justify-between px-5 pt-5 pb-2 text-[10px] tracking-[0.3em] text-stone-600">
        <span>§01 — DAILY STATE</span>
        <span className="text-stone-700">TAP TO LOG</span>
      </div>

      {/* Circle */}
      <div className="flex-1 flex items-center justify-center px-4 py-4 min-h-[360px]">
        <CircleVisualization
          todayState={todayState}
          cleanDays={cleanDays}
          onDomainTap={onDomainTap}
          coreDomain={CORE_DOMAIN}
          innerDomains={INNER_DOMAINS}
          middleDomains={MIDDLE_DOMAINS}
          outerDomains={OUTER_DOMAINS}
        />
      </div>

      {/* Footer */}
      <footer className="grid grid-cols-2 border-t border-stone-900/80">
        <button
          onClick={onManual}
          className="py-4 text-[10px] tracking-[0.3em] text-stone-500 hover:text-stone-200 hover:bg-stone-900/40 transition border-r border-stone-900/80 min-h-[56px]"
        >
          § MANUAL
        </button>
        <button
          onClick={onCrisis}
          className="py-4 text-[10px] tracking-[0.3em] text-amber-200/80 hover:text-amber-200 hover:bg-stone-900/40 transition min-h-[56px]"
        >
          ◇ DURESS
        </button>
      </footer>
    </div>
  );
}

function DataCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-5 py-3 border-r border-stone-900/80 last:border-r-0">
      <div className="text-stone-600 text-[9px] mb-1">{label}</div>
      <div className="text-stone-200 text-sm tracking-[0.15em]">{value}</div>
    </div>
  );
}
