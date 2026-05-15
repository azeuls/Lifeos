import { useState } from 'react';
import { ChevronLeft, Check } from 'lucide-react';
import type { Domain } from '../lib/domains';
import type { DomainEntry } from '../lib/state';

type Props = {
  domain: Domain;
  completed: DomainEntry | undefined;
  backlog: string[];
  onMark: (payload: DomainEntry) => void;
  onUnmark: () => void;
  onBack: () => void;
};

export default function DomainView({ domain, completed, backlog, onMark, onUnmark, onBack }: Props) {
  const [custom, setCustom] = useState('');
  const Icon = domain.icon;
  const options = domain.id === 'business' ? backlog : domain.prompts;
  const isDone = !!completed?.done;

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
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full border border-stone-700 flex items-center justify-center text-stone-300">
            <Icon size={24} />
          </div>
          <div className="flex-1">
            <div className="text-[9px] tracking-[0.3em] text-stone-600 mb-1">DOMAIN</div>
            <h1 className="text-xl tracking-[0.2em] text-stone-100">{domain.label}</h1>
          </div>
          {isDone && (
            <span className="text-[10px] tracking-[0.3em] text-circle-core border border-circle-core/40 px-2 py-1">
              HELD
            </span>
          )}
        </div>

        {isDone && completed ? (
          <div className="space-y-4">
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
        ) : (
          <>
            <div className="flex items-center justify-between mb-3 text-[10px] tracking-[0.3em] text-stone-600">
              <span>§ TARGETS</span>
              <span className="text-stone-700">SELECT ONE</span>
            </div>

            <div className="space-y-2 mb-8">
              {options.length === 0 && (
                <div className="text-[11px] tracking-[0.1em] text-stone-600 p-4 border border-dashed border-stone-800 rounded-sm">
                  Empty. Use the field below or add items in CFG.
                </div>
              )}
              {options.map((opt, i) => (
                <button
                  key={`${opt}-${i}`}
                  onClick={() => onMark({ done: true, note: opt, ts: Date.now() })}
                  className="w-full text-left p-4 min-h-[58px] rounded-sm border border-stone-800 bg-stone-900/40 hover:bg-stone-900 hover:border-amber-900/50 transition active:scale-[0.99] flex items-center gap-3"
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
