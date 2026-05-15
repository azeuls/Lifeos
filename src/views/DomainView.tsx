import { useState } from 'react';
import { ChevronLeft, Check, Play, ChevronRight } from 'lucide-react';
import type { Domain } from '../lib/domains';
import type { ActiveProc, DomainEntry } from '../lib/state';
import { proceduresForDomain } from '../lib/procedures';
import { streakInfo, consistency } from '../lib/streaks';
import type { AppState } from '../lib/state';

type Props = {
  domain: Domain;
  completed: DomainEntry | undefined;
  backlog: string[];
  history: AppState['history'];
  active?: ActiveProc;
  onMark: (payload: DomainEntry) => void;
  onUnmark: () => void;
  onStartProcedure: (procId: string) => void;
  onResumeProcedure: () => void;
  onBack: () => void;
};

export default function DomainView({
  domain,
  completed,
  backlog,
  history,
  active,
  onMark,
  onUnmark,
  onStartProcedure,
  onResumeProcedure,
  onBack,
}: Props) {
  const [custom, setCustom] = useState('');
  const Icon = domain.icon;
  const options = domain.id === 'business' ? backlog : domain.prompts;
  const isDone = !!completed?.done;
  const procs = proceduresForDomain(domain.id);
  const streak = streakInfo(history, domain.id);
  const consist = consistency(history, domain.id);
  const activeProc = active ? procs.find((p) => p.id === active.procId) : undefined;

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <header className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-stone-900/80">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[10px] tracking-[0.3em] text-stone-500 hover:text-stone-200 transition min-h-[44px] -ml-2 px-2"
        >
          <ChevronLeft size={14} />
          BACK
        </button>
        <div className="text-[10px] tracking-[0.3em] text-stone-500">§ {domain.code}</div>
      </header>

      <div className="flex-1 px-5 py-6 max-w-2xl w-full mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full border border-stone-700 flex items-center justify-center text-stone-300">
            <Icon size={24} />
          </div>
          <div className="flex-1">
            <div className="text-[9px] tracking-[0.3em] text-stone-600 mb-1">DOMAIN</div>
            <h1 className="text-xl tracking-[0.2em] text-stone-100">{domain.label}</h1>
          </div>
          <div className="text-right">
            <div className="text-[9px] tracking-[0.3em] text-stone-600">
              {streak.atRisk ? 'AT RISK' : streak.protected ? 'SHIELDED' : 'STREAK'}
            </div>
            <div
              className={`text-base tracking-[0.1em] tabular-nums ${
                streak.atRisk ? 'text-amber-200' : 'text-stone-200'
              }`}
            >
              {streak.count}d
            </div>
            <div className="text-[9px] tracking-[0.2em] text-stone-600 mt-0.5">
              14d · {consist}%
            </div>
          </div>
          {isDone && (
            <span className="text-[10px] tracking-[0.3em] text-circle-core border border-circle-core/40 px-2 py-1">
              HELD
            </span>
          )}
        </div>

        {streak.atRisk && !isDone && (
          <div className="mb-5 px-4 py-3 border border-amber-900/40 bg-amber-200/5">
            <div className="text-[9px] tracking-[0.3em] text-amber-200/80 mb-1">SHIELD ACTIVE</div>
            <div className="text-stone-300 font-sans text-sm leading-snug">
              Yesterday slipped. One miss is noise; two is pattern. Hold this domain today and the run continues.
            </div>
          </div>
        )}

        {activeProc && (
          <button
            onClick={onResumeProcedure}
            className="w-full mb-6 p-4 min-h-[64px] rounded-sm border border-amber-900/60 bg-stone-900/60 hover:bg-stone-900 transition flex items-center gap-3 text-left"
          >
            <Play size={16} className="text-amber-200 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-[9px] tracking-[0.3em] text-amber-200/80 mb-1">RESUME</div>
              <div className="text-stone-100 font-sans truncate">{activeProc.label}</div>
            </div>
            <ChevronRight size={16} className="text-stone-500 shrink-0" />
          </button>
        )}

        {isDone && completed ? (
          <div className="space-y-4 mb-8">
            <div className="p-4 border border-stone-800 rounded-sm bg-stone-900/40">
              <div className="text-[9px] tracking-[0.3em] text-stone-600 mb-2">LOG ENTRY</div>
              <div className="text-stone-200 font-sans">{completed.note}</div>
              <div className="text-[9px] tracking-[0.3em] text-stone-600 mt-2">
                {new Date(completed.ts).toLocaleTimeString('en-GB', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            </div>
            <button
              onClick={onUnmark}
              className="w-full p-3 text-[10px] tracking-[0.3em] text-stone-500 border border-stone-800 rounded-sm hover:text-stone-200 hover:border-stone-600 transition min-h-[48px]"
            >
              CLEAR ENTRY
            </button>
          </div>
        ) : null}

        {procs.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-3 text-[10px] tracking-[0.3em] text-stone-600">
              <span>§ PROCEDURES</span>
              <span className="text-stone-700">STEP-BY-STEP</span>
            </div>
            <div className="space-y-2 mb-8">
              {procs.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onStartProcedure(p.id)}
                  className="w-full text-left p-4 min-h-[64px] rounded-sm border border-stone-800 bg-stone-900/40 hover:bg-stone-900 hover:border-amber-900/40 transition active:scale-[0.99] flex items-center gap-3"
                >
                  <Play size={14} className="text-stone-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <div className="text-stone-100 font-sans text-sm">{p.label}</div>
                      <div className="text-[9px] tracking-[0.3em] text-stone-600">
                        {p.estimate.toUpperCase()}
                      </div>
                    </div>
                    <div className="text-[10px] tracking-[0.15em] text-stone-500 mt-1">
                      {p.steps.length} steps
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-stone-600 shrink-0" />
                </button>
              ))}
            </div>
          </>
        )}

        {!isDone && (
          <>
            <div className="flex items-center justify-between mb-3 text-[10px] tracking-[0.3em] text-stone-600">
              <span>§ QUICK LOG</span>
              <span className="text-stone-700">ONE TAP</span>
            </div>

            <div className="space-y-2 mb-6">
              {options.length === 0 && procs.length === 0 && (
                <div className="text-[11px] tracking-[0.1em] text-stone-600 p-4 border border-dashed border-stone-800 rounded-sm">
                  Empty. Use the field below or add items in CFG.
                </div>
              )}
              {options.map((opt, i) => (
                <button
                  key={`${opt}-${i}`}
                  onClick={() => onMark({ done: true, note: opt, ts: Date.now() })}
                  className="w-full text-left p-4 min-h-[54px] rounded-sm border border-stone-800 bg-stone-900/40 hover:bg-stone-900 hover:border-amber-900/40 transition active:scale-[0.99] flex items-center gap-3"
                >
                  <span className="text-[9px] tracking-[0.3em] text-stone-600 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-stone-200 font-sans">{opt}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between mb-3 text-[10px] tracking-[0.3em] text-stone-600">
              <span>§ FREE ENTRY</span>
            </div>
            <div className="flex gap-2">
              <input
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                placeholder="Describe action..."
                className="flex-1 min-w-0 bg-stone-950 border border-stone-800 rounded-sm px-4 py-3 text-stone-100 placeholder-stone-700 focus:outline-none focus:border-amber-900/60 font-sans"
                style={{ fontSize: '16px' }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && custom.trim()) {
                    onMark({ done: true, note: custom.trim(), ts: Date.now() });
                  }
                }}
              />
              <button
                onClick={() =>
                  custom.trim() && onMark({ done: true, note: custom.trim(), ts: Date.now() })
                }
                disabled={!custom.trim()}
                className="px-5 min-h-[48px] rounded-sm bg-amber-200 text-stone-900 text-[10px] tracking-[0.3em] hover:bg-amber-100 transition disabled:opacity-30 shrink-0 flex items-center justify-center"
              >
                <Check size={14} className="mr-1" />
                LOG
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
