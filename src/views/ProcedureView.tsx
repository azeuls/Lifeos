import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, Check, Play, Pause, RotateCcw, X } from 'lucide-react';
import type { Procedure } from '../lib/procedures';
import type { ActiveProc, DomainEntry } from '../lib/state';
import type { Domain } from '../lib/domains';

type Props = {
  proc: Procedure;
  domain: Domain;
  active: ActiveProc;
  onUpdate: (next: ActiveProc) => void;
  onComplete: (entry: DomainEntry) => void;
  onAbandon: () => void;
  onBack: () => void;
};

const parseEstimateMs = (est: string): number => {
  const m = est.match(/(\d+)\s*min/);
  return m ? parseInt(m[1], 10) * 60_000 : 0;
};

export default function ProcedureView({
  proc,
  domain,
  active,
  onUpdate,
  onComplete,
  onAbandon,
  onBack,
}: Props) {
  const totalSteps = proc.steps.length;
  const doneCount = useMemo(
    () => proc.steps.filter((_, i) => active.done[i]).length,
    [proc.steps, active.done],
  );
  const allDone = doneCount === totalSteps;
  const Icon = domain.icon;

  const targetMs = parseEstimateMs(proc.estimate);
  const [running, setRunning] = useState(true);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setTick((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  const elapsed = Date.now() - active.startedAt;
  const remaining = Math.max(0, targetMs - elapsed);
  const timeStr = formatMs(targetMs > 0 ? remaining : elapsed);
  const overrun = targetMs > 0 && elapsed > targetMs;
  void tick;

  const toggleStep = (idx: number) => {
    const next: ActiveProc = {
      ...active,
      done: { ...active.done, [idx]: !active.done[idx] },
    };
    onUpdate(next);
  };

  const handleComplete = () => {
    onComplete({
      done: true,
      note: `${proc.label.toLowerCase()} (${doneCount}/${totalSteps})`,
      ts: Date.now(),
    });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <header className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-stone-900/80">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[10px] tracking-[0.3em] text-stone-500 hover:text-stone-200 transition min-h-[44px] -ml-2 px-2"
        >
          <ChevronLeft size={14} />
          PAUSE
        </button>
        <div className="text-[10px] tracking-[0.3em] text-stone-500">§ PROC · {domain.code}</div>
      </header>

      <div className="flex-1 px-5 py-5 max-w-2xl w-full mx-auto">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-full border border-stone-700 flex items-center justify-center text-stone-300">
            <Icon size={20} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[9px] tracking-[0.3em] text-stone-600 mb-1">
              {domain.label} · {proc.estimate.toUpperCase()}
            </div>
            <h1 className="text-lg tracking-[0.18em] text-stone-100 truncate">{proc.label}</h1>
          </div>
        </div>

        {proc.why && (
          <div className="mb-5 px-4 py-3 border-l-2 border-amber-900/60 bg-stone-900/30">
            <div className="text-[9px] tracking-[0.3em] text-stone-600 mb-1">WHY</div>
            <div className="text-stone-300 font-sans text-sm leading-snug">{proc.why}</div>
          </div>
        )}

        <div className="flex items-stretch border border-stone-800 rounded-sm bg-stone-900/40 mb-5">
          <div className="flex-1 px-4 py-3">
            <div className="text-[9px] tracking-[0.3em] text-stone-600 mb-1">
              {targetMs > 0 ? (overrun ? 'OVERRUN' : 'REMAINING') : 'ELAPSED'}
            </div>
            <div
              className={`text-2xl tracking-[0.1em] tabular-nums ${
                overrun ? 'text-amber-200' : 'text-stone-100'
              }`}
            >
              {timeStr}
            </div>
          </div>
          <div className="flex items-stretch border-l border-stone-800">
            <button
              onClick={() => setRunning((r) => !r)}
              className="px-4 text-stone-300 hover:bg-stone-900 transition"
              aria-label={running ? 'Pause' : 'Resume'}
            >
              {running ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button
              onClick={() =>
                onUpdate({ ...active, startedAt: Date.now() })
              }
              className="px-4 text-stone-500 hover:text-stone-200 hover:bg-stone-900 transition border-l border-stone-800"
              aria-label="Reset timer"
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3 text-[10px] tracking-[0.3em] text-stone-600">
          <span>§ STEPS</span>
          <span className="tabular-nums">
            {String(doneCount).padStart(2, '0')}/{String(totalSteps).padStart(2, '0')}
          </span>
        </div>

        <div className="h-1 bg-stone-900 rounded-sm overflow-hidden mb-4">
          <div
            className="h-full bg-amber-200/70 transition-all duration-300"
            style={{ width: `${(doneCount / totalSteps) * 100}%` }}
          />
        </div>

        <div className="space-y-2 mb-8">
          {proc.steps.map((step, i) => {
            const isDone = !!active.done[i];
            const isCurrent = !isDone && proc.steps.slice(0, i).every((_, j) => active.done[j]);
            return (
              <button
                key={i}
                onClick={() => toggleStep(i)}
                className={`w-full text-left p-4 min-h-[64px] rounded-sm border flex items-start gap-3 transition active:scale-[0.99] ${
                  isDone
                    ? 'border-stone-800 bg-stone-900/20 opacity-50'
                    : isCurrent
                    ? 'border-amber-900/60 bg-stone-900/60'
                    : 'border-stone-800 bg-stone-900/40 hover:bg-stone-900'
                }`}
              >
                <span
                  className={`shrink-0 w-6 h-6 mt-0.5 rounded-full border flex items-center justify-center ${
                    isDone
                      ? 'border-circle-core bg-circle-core/20 text-circle-core'
                      : 'border-stone-700 text-stone-600'
                  }`}
                >
                  {isDone ? (
                    <Check size={12} />
                  ) : (
                    <span className="text-[9px] tracking-[0.2em] tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  )}
                </span>
                <div className="flex-1 min-w-0">
                  <div
                    className={`font-sans text-sm leading-snug ${
                      isDone ? 'text-stone-500 line-through' : 'text-stone-100'
                    }`}
                  >
                    {step.text}
                  </div>
                  {step.detail && !isDone && (
                    <div className="text-stone-500 font-sans text-[12px] leading-snug mt-1">
                      {step.detail}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex gap-2">
          <button
            onClick={onAbandon}
            className="px-4 min-h-[52px] rounded-sm border border-stone-800 text-[10px] tracking-[0.3em] text-stone-500 hover:text-stone-200 hover:border-stone-600 transition flex items-center gap-2"
          >
            <X size={12} />
            DROP
          </button>
          <button
            onClick={handleComplete}
            disabled={doneCount === 0}
            className={`flex-1 min-h-[52px] rounded-sm text-[10px] tracking-[0.3em] transition flex items-center justify-center gap-2 ${
              allDone
                ? 'bg-amber-200 text-stone-900 hover:bg-amber-100'
                : doneCount > 0
                ? 'bg-stone-800 text-stone-200 hover:bg-stone-700'
                : 'bg-stone-900 text-stone-700'
            }`}
          >
            <Check size={14} />
            {allDone ? 'COMPLETE · LOG' : `LOG ${doneCount}/${totalSteps}`}
          </button>
        </div>
      </div>
    </div>
  );
}

function formatMs(ms: number): string {
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
