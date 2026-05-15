import { ChevronLeft } from 'lucide-react';

type Props = {
  onBack: () => void;
};

export default function ManualView({ onBack }: Props) {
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
        <div className="text-[10px] tracking-[0.3em] text-stone-500">§ MANUAL</div>
      </header>

      <div className="flex-1 px-5 py-6 max-w-2xl w-full mx-auto">
        <div className="mb-8">
          <div className="text-[9px] tracking-[0.3em] text-stone-600 mb-1">FIELD MANUAL — REV.3</div>
          <h1 className="text-xl tracking-[0.2em] text-stone-100 mb-3">CIRCLE</h1>
          <p className="text-stone-400 font-sans text-sm leading-relaxed">
            Development &amp; construction model. Concentric load-bearing domains. Operator: you.
          </p>
        </div>

        <ManualSection num="01" title="MODEL">
          <p className="text-stone-300 font-sans text-sm leading-relaxed">
            The operator holds the centre. The centre holds the rings. The closer a domain is to
            the centre, the more load it bears. Loss of an outer ring is tolerable. Loss of the
            core is not.
          </p>
        </ManualSection>

        <ManualSection num="02" title="DOMAIN REGISTER">
          <div className="space-y-1 text-[11px] tracking-[0.15em] text-stone-300">
            <div>C ····· CORE · load-bearing · clean state</div>
            <div>I-1 ··· HOUSE · environment</div>
            <div>I-2 ··· BODY · physical maintenance</div>
            <div>I-3 ··· SLEEP · recovery cycle</div>
            <div>M-1 ··· JOB · employment</div>
            <div>M-2 ··· RGU · summer course</div>
            <div>O-1 ··· BUS · business development</div>
          </div>
        </ManualSection>

        <ManualSection num="03" title="DAILY PROTOCOL">
          <ol className="space-y-2 font-sans text-sm text-stone-300">
            <li className="flex gap-3">
              <span className="text-stone-600 shrink-0 font-mono text-[10px] tracking-[0.3em] pt-1">01</span>
              <span>Open Circle. Same trigger every day.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-stone-600 shrink-0 font-mono text-[10px] tracking-[0.3em] pt-1">02</span>
              <span>Scan rings. Identify untouched domains.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-stone-600 shrink-0 font-mono text-[10px] tracking-[0.3em] pt-1">03</span>
              <span>Tap CORE first. Always.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-stone-600 shrink-0 font-mono text-[10px] tracking-[0.3em] pt-1">04</span>
              <span>Work inward to outward. Do not skip.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-stone-600 shrink-0 font-mono text-[10px] tracking-[0.3em] pt-1">05</span>
              <span>Three domains held = operational day.</span>
            </li>
          </ol>
        </ManualSection>

        <ManualSection num="04" title="FAILURE MODES">
          <ul className="space-y-2 font-sans text-sm text-stone-300">
            <li>— Outer untouched: system working. Not failure.</li>
            <li>— Middle untouched: tolerable. Note in log.</li>
            <li>— Inner untouched 2+ days: degrade alert. Add support.</li>
            <li>— Core untouched: execute DURESS protocol.</li>
          </ul>
        </ManualSection>

        <ManualSection num="05" title="BAD DAYS">
          <p className="text-stone-300 font-sans text-sm leading-relaxed">
            On bad days the operator holds CORE only. This is sufficient. The rest can wait.
          </p>
        </ManualSection>

        <ManualSection num="06" title="DOCTRINE">
          <ul className="space-y-2 font-sans text-sm text-stone-300">
            <li>— Decide once in CFG. Do not re-decide at runtime.</li>
            <li>— Streaks are not the goal. Holding is the goal.</li>
            <li>— Free-entry log if no preset target fits.</li>
            <li>— One tap = one entry. No partial credit. No grading.</li>
          </ul>
        </ManualSection>

        <ManualSection num="07" title="MECHANISM">
          <p className="text-stone-300 font-sans text-sm leading-relaxed mb-4">
            The system is shaped against how human brains actually behave under load. Each
            mechanic exists for a reason.
          </p>
          <ul className="space-y-3 font-sans text-sm text-stone-300">
            <li>
              <span className="text-amber-200/80 tracking-[0.15em] text-[11px]">ANCHORS</span>
              <span className="block text-stone-400 mt-1 leading-snug">
                Implementation intentions (Gollwitzer). &quot;After X, I run Y&quot; raises
                follow-through 2–3×. Procedures bind to a time-of-day cue so the choice is
                pre-made when energy is low.
              </span>
            </li>
            <li>
              <span className="text-amber-200/80 tracking-[0.15em] text-[11px]">SHIELDED STREAKS</span>
              <span className="block text-stone-400 mt-1 leading-snug">
                A streak survives one missed day, breaks on two. Catastrophic loss triggers
                all-or-nothing thinking — the doorway to relapse. One miss is noise. Two is
                pattern. The shield buys the recovery system a day.
              </span>
            </li>
            <li>
              <span className="text-amber-200/80 tracking-[0.15em] text-[11px]">HALT CHECK-IN</span>
              <span className="block text-stone-400 mt-1 leading-snug">
                Hungry / Angry / Lonely / Tired — the four states behind most urges. Flag them
                early; the app surfaces the matching procedure. Catching the upstream signal
                prevents the downstream cascade.
              </span>
            </li>
            <li>
              <span className="text-amber-200/80 tracking-[0.15em] text-[11px]">14-DAY HOLD</span>
              <span className="block text-stone-400 mt-1 leading-snug">
                Consistency compounds; intensity does not. A 50% hold rate over 14 days outranks
                a perfect day followed by a week off. The headline number is rolling, not daily.
              </span>
            </li>
            <li>
              <span className="text-amber-200/80 tracking-[0.15em] text-[11px]">BDNF WINDOW</span>
              <span className="block text-stone-400 mt-1 leading-snug">
                Sunlight + movement in the first hour after waking spikes BDNF — the molecule
                that wires new circuits. Morning Launch is timed against this. A habit anchored
                to morning light becomes durable faster.
              </span>
            </li>
            <li>
              <span className="text-amber-200/80 tracking-[0.15em] text-[11px]">URGE SURFING</span>
              <span className="block text-stone-400 mt-1 leading-snug">
                Marlatt&apos;s wave model. Urges peak around 20 minutes then fall. The protocol
                puts you somewhere else while the wave passes. You do not need to feel better.
                You need to stand somewhere else for ten minutes.
              </span>
            </li>
            <li>
              <span className="text-amber-200/80 tracking-[0.15em] text-[11px]">CALM REWARD</span>
              <span className="block text-stone-400 mt-1 leading-snug">
                No confetti, no haptics, no celebration. High-stimulation reward crashes dopamine
                baseline — the same trap as the addiction itself. Reward here is a quieter
                screen, a marked day, a longer run. Mundane wins re-build the baseline.
              </span>
            </li>
            <li>
              <span className="text-amber-200/80 tracking-[0.15em] text-[11px]">66 DAYS</span>
              <span className="block text-stone-400 mt-1 leading-snug">
                Lally et al., 2010: median time for a new behaviour to feel automatic is ~66
                days. The chart shows the curve. Expect month one to be hard. Month three is
                where it changes.
              </span>
            </li>
          </ul>
        </ManualSection>

        <div className="mt-12 text-center text-[10px] tracking-[0.3em] text-stone-600">
          END OF MANUAL. RETURN TO OPERATIONS.
        </div>
      </div>
    </div>
  );
}

function ManualSection({
  num,
  title,
  children,
}: {
  num: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <div className="flex items-center gap-3 mb-3 text-[10px] tracking-[0.3em] text-stone-600">
        <span>§{num}</span>
        <span className="text-stone-400">{title}</span>
      </div>
      {children}
    </section>
  );
}
