import { Play } from 'lucide-react';
import { quickStartProcedures } from '../lib/procedures';
import { ALL_DOMAINS } from '../lib/domains';
import type { DayState } from '../lib/state';

type Props = {
  todayState: DayState;
  onRun: (procId: string) => void;
};

export default function QuickStart({ todayState, onRun }: Props) {
  const procs = quickStartProcedures();

  return (
    <div className="px-5 pt-3 pb-3 border-t border-stone-900/80">
      <div className="flex items-center justify-between mb-3 text-[10px] tracking-[0.3em] text-stone-600">
        <span>§ QUICK START</span>
        <span className="text-stone-700">ONE TAP — STEP BY STEP</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {procs.map((p) => {
          const domain = ALL_DOMAINS.find((d) => d.id === p.domainId);
          const held = !!todayState[p.domainId]?.done;
          const Icon = domain?.icon;
          return (
            <button
              key={p.id}
              onClick={() => onRun(p.id)}
              className={`min-h-[78px] p-3 rounded-sm border text-left transition active:scale-[0.98] flex flex-col justify-between ${
                held
                  ? 'border-stone-800 bg-stone-950/40 hover:bg-stone-900/40'
                  : 'border-stone-700 bg-stone-900/50 hover:bg-stone-900 hover:border-amber-900/50'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {Icon && (
                    <Icon
                      size={14}
                      className={held ? 'text-stone-600 shrink-0' : 'text-stone-400 shrink-0'}
                    />
                  )}
                  <span
                    className={`text-[12px] tracking-[0.1em] truncate ${
                      held ? 'text-stone-500' : 'text-stone-100'
                    }`}
                  >
                    {p.label}
                  </span>
                </div>
                <Play
                  size={10}
                  className={held ? 'text-stone-700 shrink-0' : 'text-amber-200/80 shrink-0'}
                />
              </div>
              <div className="flex items-center justify-between text-[9px] tracking-[0.25em] text-stone-600 mt-2">
                <span>{p.estimate.toUpperCase()}</span>
                <span>{p.steps.length} STEPS</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
