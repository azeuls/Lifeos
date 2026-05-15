import { useState } from 'react';
import { Check, ChevronRight, Play } from 'lucide-react';
import type { CheckIn, HALT } from '../lib/state';
import { ALL_HALT, HALT_META } from '../lib/halt';

type Props = {
  existing?: CheckIn;
  onSave: (next: CheckIn) => void;
  onRunProcedure: (procId: string) => void;
};

export default function CheckInPanel({ existing, onSave, onRunProcedure }: Props) {
  const [open, setOpen] = useState(!existing);
  const [halt, setHalt] = useState<HALT[]>(existing?.halt ?? []);
  const [intention, setIntention] = useState(existing?.intention ?? '');

  if (!open && existing) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full px-5 py-3 border-b border-stone-900/80 hover:bg-stone-900/40 transition flex items-center gap-3 text-left"
      >
        <div className="text-[9px] tracking-[0.3em] text-stone-600 shrink-0">CHECK-IN</div>
        <div className="flex-1 min-w-0">
          {existing.halt.length === 0 ? (
            <div className="text-[11px] tracking-[0.15em] text-stone-500">Clear</div>
          ) : (
            <div className="flex gap-1.5">
              {existing.halt.map((h) => (
                <span
                  key={h}
                  className="text-[10px] tracking-[0.2em] text-amber-200 border border-amber-200/40 px-1.5 py-0.5"
                >
                  {HALT_META[h].full}
                </span>
              ))}
            </div>
          )}
          {existing.intention && (
            <div className="text-[11px] tracking-[0.05em] text-stone-400 mt-1 truncate">
              → {existing.intention}
            </div>
          )}
        </div>
        <ChevronRight size={14} className="text-stone-600 shrink-0" />
      </button>
    );
  }

  const toggle = (h: HALT) =>
    setHalt((cur) => (cur.includes(h) ? cur.filter((x) => x !== h) : [...cur, h]));

  const save = () => {
    onSave({
      ts: Date.now(),
      halt,
      intention: intention.trim() || undefined,
    });
    setOpen(false);
  };

  return (
    <div className="px-5 py-4 border-b border-stone-900/80 bg-stone-900/30">
      <div className="flex items-center justify-between mb-3 text-[10px] tracking-[0.3em] text-stone-500">
        <span>§ CHECK-IN · HALT</span>
        <span className="text-stone-700">TAP TO FLAG</span>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {ALL_HALT.map((h) => {
          const active = halt.includes(h);
          return (
            <button
              key={h}
              onClick={() => toggle(h)}
              className={`p-3 min-h-[64px] rounded-sm border transition flex flex-col items-center justify-center gap-1 ${
                active
                  ? 'border-amber-200/60 bg-amber-200/10 text-amber-200'
                  : 'border-stone-800 bg-stone-950 text-stone-500 hover:border-stone-700'
              }`}
            >
              <span className="text-lg tracking-[0.15em]">{h}</span>
              <span className="text-[8px] tracking-[0.25em]">{HALT_META[h].full}</span>
            </button>
          );
        })}
      </div>

      {halt.length > 0 && (
        <div className="mb-4 space-y-2">
          {halt.map((h) => (
            <div
              key={h}
              className="p-3 border-l-2 border-amber-900/60 bg-stone-950/50 flex items-start gap-3"
            >
              <div className="flex-1 min-w-0">
                <div className="text-[9px] tracking-[0.3em] text-amber-200/80 mb-1">
                  {HALT_META[h].full}
                </div>
                <div className="text-stone-300 font-sans text-[12px] leading-snug">
                  {HALT_META[h].prompt}
                </div>
              </div>
              <button
                onClick={() => onRunProcedure(HALT_META[h].procId)}
                className="shrink-0 px-3 py-2 text-[9px] tracking-[0.3em] text-stone-900 bg-amber-200 hover:bg-amber-100 transition rounded-sm flex items-center gap-1"
              >
                <Play size={10} />
                RUN
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mb-3">
        <div className="text-[9px] tracking-[0.3em] text-stone-600 mb-2">INTENTION FOR TODAY</div>
        <input
          value={intention}
          onChange={(e) => setIntention(e.target.value)}
          placeholder="One line. What does success look like today?"
          className="w-full bg-stone-950 border border-stone-800 rounded-sm px-3 py-2 text-stone-100 placeholder-stone-700 focus:outline-none focus:border-amber-900/60 font-sans"
          style={{ fontSize: '16px' }}
        />
      </div>

      <button
        onClick={save}
        className="w-full min-h-[44px] rounded-sm bg-stone-800 text-stone-100 text-[10px] tracking-[0.3em] hover:bg-stone-700 transition flex items-center justify-center gap-2"
      >
        <Check size={12} />
        LOG CHECK-IN
      </button>
    </div>
  );
}
