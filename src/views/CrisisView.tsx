import { ChevronLeft, Phone, Play } from 'lucide-react';
import type { AppState } from '../lib/state';

type Props = {
  state: AppState;
  onBack: () => void;
  onUrgeProtocol: () => void;
};

const DRILLS = [
  'Cold water. One glass. Slow.',
  'Step outside. Door is enough.',
  'Five things visible. Name aloud.',
  'Urge is a wave. Peak ≈ 20 min.',
  'You do not need to feel better. Do not use, this minute.',
];

export default function CrisisView({ state, onBack, onUrgeProtocol }: Props) {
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
        <div className="text-[10px] tracking-[0.3em] text-amber-200">§ DURESS</div>
      </header>

      <div className="flex-1 px-5 py-6 max-w-2xl w-full mx-auto">
        <div className="mb-8">
          <div className="text-[9px] tracking-[0.3em] text-stone-600 mb-1">PROTOCOL</div>
          <h1 className="text-xl tracking-[0.2em] text-stone-100 mb-3">DURESS</h1>
          <p className="text-stone-400 font-sans text-sm leading-relaxed">
            High-state event. Execute steps in order. Do not improvise.
          </p>
        </div>

        <button
          onClick={onUrgeProtocol}
          className="w-full mb-8 p-5 min-h-[72px] rounded-sm border border-amber-200/60 bg-amber-200/10 hover:bg-amber-200/20 transition flex items-center gap-4"
        >
          <Play size={20} className="text-amber-200 shrink-0" />
          <div className="flex-1 text-left">
            <div className="text-[9px] tracking-[0.3em] text-amber-200/80 mb-1">RUN PROTOCOL</div>
            <div className="text-stone-100 font-sans text-base">Urge Protocol · 10 min</div>
          </div>
        </button>

        <Section number="01" title="CONTACT">
          <div className="space-y-2">
            {state.sponsor && (
              <a
                href={`tel:${state.sponsor.replace(/[^0-9+]/g, '')}`}
                className="flex items-center gap-3 p-4 border border-stone-800 rounded-sm bg-stone-900/40 hover:bg-stone-900 transition min-h-[58px]"
              >
                <Phone size={16} className="text-circle-core shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-[9px] tracking-[0.3em] text-stone-600">
                    PRIMARY — SPONSOR
                  </div>
                  <div className="text-stone-200 font-sans truncate">{state.sponsor}</div>
                </div>
              </a>
            )}
            <a
              href="tel:03009991212"
              className="flex flex-col p-4 border border-stone-800 rounded-sm bg-stone-900/40 hover:bg-stone-900 transition min-h-[58px]"
            >
              <div className="text-[9px] tracking-[0.3em] text-stone-600">
                SECONDARY — UK NA HELPLINE
              </div>
              <div className="text-stone-200 font-sans">0300 999 1212</div>
            </a>
            <a
              href="tel:116123"
              className="flex flex-col p-4 border border-stone-800 rounded-sm bg-stone-900/40 hover:bg-stone-900 transition min-h-[58px]"
            >
              <div className="text-[9px] tracking-[0.3em] text-stone-600">
                TERTIARY — SAMARITANS
              </div>
              <div className="text-stone-200 font-sans">116 123</div>
            </a>
          </div>
        </Section>

        <Section number="02" title="DRILLS">
          <ol className="space-y-2">
            {DRILLS.map((s, i) => (
              <li
                key={i}
                className="flex gap-3 p-4 border border-stone-800 rounded-sm bg-stone-900/40"
              >
                <span className="text-[9px] tracking-[0.3em] text-stone-600 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-stone-200 font-sans text-sm">{s}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section number="03" title="NOTES">
          <p className="text-stone-400 font-sans text-sm leading-relaxed">
            The urge passes. Every time. Record execution and outcome in CORE after the wave
            subsides. Field log entry counts.
          </p>
        </Section>
      </div>
    </div>
  );
}

function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <div className="flex items-center gap-3 mb-3 text-[10px] tracking-[0.3em] text-stone-600">
        <span>§{number}</span>
        <span className="text-stone-400">{title}</span>
      </div>
      {children}
    </section>
  );
}
