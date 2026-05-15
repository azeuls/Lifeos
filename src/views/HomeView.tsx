import { Settings, ChevronRight, Play, Check } from 'lucide-react';
import type { AppState, CheckIn, DayState, Meeting } from '../lib/state';
import type { Domain } from '../lib/domains';
import {
  ALL_DOMAINS,
  CORE_DOMAIN,
  INNER_DOMAINS,
  MIDDLE_DOMAINS,
  OUTER_DOMAINS,
} from '../lib/domains';
import { formatShortCountdown, todayKey } from '../lib/time';
import { lastNDays, heldOnDay, overallConsistency } from '../lib/streaks';
import { PROCEDURES, proceduresForDomain } from '../lib/procedures';
import CircleVisualization from '../components/CircleVisualization';
import CheckInPanel from '../components/CheckInPanel';
import QuickStart from '../components/QuickStart';

type Props = {
  state: AppState;
  todayState: DayState;
  cleanDays: number;
  nextMeeting: { when: Date; meeting: Meeting } | null;
  now: Date;
  onDomainTap: (d: Domain) => void;
  onResumeActive: () => void;
  onStartProcedure: (domain: Domain, procId: string) => void;
  onSaveCheckIn: (next: CheckIn) => void;
  onSettings: () => void;
  onCrisis: () => void;
  onManual: () => void;
};

const RING_ORDER: Domain[] = [
  CORE_DOMAIN,
  ...INNER_DOMAINS,
  ...MIDDLE_DOMAINS,
  ...OUTER_DOMAINS,
];

export default function HomeView({
  state,
  todayState,
  cleanDays,
  nextMeeting,
  now,
  onDomainTap,
  onResumeActive,
  onStartProcedure,
  onSaveCheckIn,
  onSettings,
  onCrisis,
  onManual,
}: Props) {
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const dateStr = now
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' })
    .toUpperCase()
    .replace(/\s/g, '-');

  const today = todayKey();
  const checkIn = state.checkIns?.[today];

  const consistency = overallConsistency(
    state.history,
    ALL_DOMAINS.filter((d) => d.id !== 'business').map((d) => d.id),
  );

  const nextDomain = RING_ORDER.find((d) => !todayState[d.id]?.done);

  const rhythm = PROCEDURES.filter((p) => p.anchorHour != null)
    .map((p) => {
      const domain = ALL_DOMAINS.find((d) => d.id === p.domainId)!;
      const held = !!todayState[domain.id]?.done;
      return { proc: p, domain, held };
    })
    .sort((a, b) => (a.proc.anchorHour ?? 0) - (b.proc.anchorHour ?? 0));

  const currentHour = now.getHours();
  const dueNow = rhythm.find(
    (r) => !r.held && r.proc.anchorHour != null && Math.abs(currentHour - r.proc.anchorHour) <= 1,
  );

  const days = lastNDays(7, now);
  const stripDomains = [CORE_DOMAIN, ...INNER_DOMAINS, ...MIDDLE_DOMAINS];

  const runProc = (procId: string) => {
    const proc = PROCEDURES.find((p) => p.id === procId);
    if (!proc) return;
    const domain = ALL_DOMAINS.find((d) => d.id === proc.domainId);
    if (domain) onStartProcedure(domain, procId);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col">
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

      <div className="grid grid-cols-3 border-b border-stone-900/80 text-[10px] tracking-[0.25em]">
        <DataCell label="T+ DAYS" value={String(cleanDays).padStart(3, '0')} />
        <DataCell label="14D HOLD" value={`${consistency}%`} />
        <DataCell
          label="NEXT MTG"
          value={nextMeeting ? formatShortCountdown(nextMeeting.when, now) : '—'}
        />
      </div>

      <CheckInPanel
        existing={checkIn}
        onSave={onSaveCheckIn}
        onRunProcedure={runProc}
      />

      {state.active && (
        <button
          onClick={onResumeActive}
          className="w-full px-5 py-3 border-b border-stone-900/80 bg-stone-900/40 hover:bg-stone-900 transition flex items-center gap-3 text-left"
        >
          <Play size={14} className="text-amber-200 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[9px] tracking-[0.3em] text-amber-200/80">IN PROGRESS</div>
            <div className="text-stone-200 text-[12px] tracking-[0.1em] truncate">
              Tap to resume procedure
            </div>
          </div>
          <ChevronRight size={14} className="text-stone-500 shrink-0" />
        </button>
      )}

      {dueNow && !state.active && (
        <button
          onClick={() => onStartProcedure(dueNow.domain, dueNow.proc.id)}
          className="w-full px-5 py-3 border-b border-amber-900/40 bg-amber-200/5 hover:bg-amber-200/10 transition flex items-center gap-3 text-left"
        >
          <div className="text-[9px] tracking-[0.3em] text-amber-200/80 shrink-0">DUE NOW</div>
          <div className="flex-1 min-w-0">
            <div className="text-stone-100 text-[12px] tracking-[0.1em] truncate">
              {dueNow.domain.label} · {dueNow.proc.label}
            </div>
            <div className="text-[10px] tracking-[0.2em] text-stone-500">
              {dueNow.proc.anchor?.toUpperCase()} · {dueNow.proc.estimate.toUpperCase()}
            </div>
          </div>
          <Play size={14} className="text-amber-200 shrink-0" />
        </button>
      )}

      {!dueNow && nextDomain && !state.active && (
        <button
          onClick={() => {
            const proc = proceduresForDomain(nextDomain.id)[0];
            if (proc) onStartProcedure(nextDomain, proc.id);
          }}
          className="w-full px-5 py-3 border-b border-stone-900/80 hover:bg-stone-900/40 transition flex items-center gap-3 text-left"
        >
          <div className="text-[9px] tracking-[0.3em] text-stone-600 shrink-0">NEXT</div>
          <div className="flex-1 min-w-0 text-stone-200 text-[12px] tracking-[0.1em] truncate">
            {nextDomain.label}
            {proceduresForDomain(nextDomain.id)[0] && (
              <> · {proceduresForDomain(nextDomain.id)[0].label}</>
            )}
          </div>
          <Play size={14} className="text-stone-500 shrink-0" />
        </button>
      )}

      <QuickStart todayState={todayState} onRun={runProc} />

      <div className="flex items-center justify-between px-5 pt-4 pb-2 text-[10px] tracking-[0.3em] text-stone-600">
        <span>§01 — DAILY STATE</span>
        <span className="text-stone-700">TAP TO LOG</span>
      </div>

      <div className="flex items-center justify-center px-4 py-2 min-h-[280px]">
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

      <div className="px-5 pt-3 pb-3 border-t border-stone-900/80">
        <div className="flex items-center justify-between mb-3 text-[10px] tracking-[0.3em] text-stone-600">
          <span>§02 — TODAY&apos;S RHYTHM</span>
          <span className="text-stone-700">ANCHORED</span>
        </div>
        <div className="space-y-1.5">
          {rhythm.map(({ proc, domain, held }) => {
            const past = (proc.anchorHour ?? 0) < currentHour - 1;
            const isPending = !held && past;
            return (
              <button
                key={proc.id}
                onClick={() => onStartProcedure(domain, proc.id)}
                disabled={held}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-sm border text-left transition ${
                  held
                    ? 'border-stone-900 bg-stone-950/40 opacity-50'
                    : isPending
                    ? 'border-amber-900/40 bg-stone-900/40 hover:bg-stone-900'
                    : 'border-stone-800 bg-stone-900/30 hover:bg-stone-900'
                }`}
              >
                <span className="text-[10px] tracking-[0.2em] text-stone-500 tabular-nums w-10 shrink-0">
                  {String(proc.anchorHour).padStart(2, '0')}:00
                </span>
                <span
                  className={`shrink-0 w-4 h-4 rounded-full border flex items-center justify-center ${
                    held
                      ? 'border-circle-core bg-circle-core/30 text-circle-core'
                      : 'border-stone-700'
                  }`}
                >
                  {held && <Check size={8} />}
                </span>
                <span
                  className={`flex-1 min-w-0 text-[12px] tracking-[0.05em] truncate ${
                    held ? 'text-stone-500 line-through' : 'text-stone-200'
                  }`}
                >
                  {proc.label}
                </span>
                <span className="text-[9px] tracking-[0.2em] text-stone-600 shrink-0">
                  {domain.code}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-5 pt-3 pb-4 border-t border-stone-900/80">
        <div className="flex items-center justify-between mb-3 text-[10px] tracking-[0.3em] text-stone-600">
          <span>§03 — 7-DAY RHYTHM</span>
          <span className="text-stone-700">
            {days[0].slice(5)} → {days[6].slice(5)}
          </span>
        </div>
        <div className="space-y-1">
          {stripDomains.map((d) => (
            <div key={d.id} className="flex items-center gap-2">
              <div className="text-[9px] tracking-[0.2em] text-stone-600 w-12 shrink-0">
                {d.code}
              </div>
              <div className="flex-1 grid grid-cols-7 gap-1">
                {days.map((dk) => {
                  const held = heldOnDay(state.history, d.id, dk);
                  const isToday = dk === days[6];
                  return (
                    <div
                      key={dk}
                      className={`h-3 rounded-sm border ${
                        held
                          ? 'bg-circle-core/70 border-circle-core'
                          : isToday
                          ? 'border-stone-700 bg-stone-900'
                          : 'border-stone-800 bg-stone-950'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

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
