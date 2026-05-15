import { useState } from 'react';
import { ChevronLeft, Plus, X } from 'lucide-react';
import type { AppState, Meeting } from '../lib/state';

type Props = {
  state: AppState;
  save: (next: AppState) => void | Promise<void>;
  onBack: () => void;
};

const DAYS: Meeting['day'][] = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export default function SettingsView({ state, save, onBack }: Props) {
  const [newBacklog, setNewBacklog] = useState('');
  const [newMeeting, setNewMeeting] = useState<Meeting>({ day: 'MON', time: '19:00', name: '' });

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
        <div className="text-[10px] tracking-[0.3em] text-stone-500">§ CFG</div>
      </header>

      <div className="flex-1 px-5 py-6 max-w-2xl w-full mx-auto">
        <div className="mb-8">
          <div className="text-[9px] tracking-[0.3em] text-stone-600 mb-1">CONFIGURATION</div>
          <h1 className="text-xl tracking-[0.2em] text-stone-100 mb-3">CFG</h1>
          <p className="text-stone-400 font-sans text-sm leading-relaxed">
            System parameters. Set once. Adjust as needed.
          </p>
        </div>

        <Section number="01" title="CLEAN DATE">
          <input
            type="date"
            value={state.cleanDate}
            onChange={(e) => save({ ...state, cleanDate: e.target.value })}
            className="bg-stone-950 border border-stone-800 rounded-sm px-4 py-3 text-stone-100 w-full sm:w-auto min-h-[48px]"
            style={{ fontSize: '16px' }}
          />
        </Section>

        <Section number="02" title="SPONSOR">
          <input
            type="text"
            value={state.sponsor}
            onChange={(e) => save({ ...state, sponsor: e.target.value })}
            placeholder="NAME · NUMBER"
            className="w-full bg-stone-950 border border-stone-800 rounded-sm px-4 py-3 text-stone-100 placeholder-stone-700 min-h-[48px] font-sans"
            style={{ fontSize: '16px' }}
          />
        </Section>

        <Section number="03" title="MEETINGS">
          <div className="space-y-2 mb-3">
            {state.meetings.length === 0 && (
              <div className="text-[11px] tracking-[0.1em] text-stone-600 p-3 border border-dashed border-stone-800 rounded-sm">
                No entries.
              </div>
            )}
            {state.meetings.map((m, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 border border-stone-800 rounded-sm bg-stone-900/40"
              >
                <span className="text-[9px] tracking-[0.3em] text-stone-600 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[10px] tracking-[0.3em] text-stone-300 shrink-0">{m.day}</span>
                <span className="text-[10px] tracking-[0.3em] text-stone-300 shrink-0">{m.time}</span>
                <span className="text-stone-200 font-sans flex-1 truncate">{m.name}</span>
                <button
                  onClick={() =>
                    save({
                      ...state,
                      meetings: state.meetings.filter((_, idx) => idx !== i),
                    })
                  }
                  className="text-stone-600 hover:text-stone-300 p-2 -mr-1 shrink-0"
                  aria-label="Remove"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="flex gap-2">
              <select
                value={newMeeting.day}
                onChange={(e) =>
                  setNewMeeting({ ...newMeeting, day: e.target.value as Meeting['day'] })
                }
                className="bg-stone-950 border border-stone-800 rounded-sm px-3 py-2 text-stone-200 min-h-[44px]"
                style={{ fontSize: '16px' }}
              >
                {DAYS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <input
                type="time"
                value={newMeeting.time}
                onChange={(e) => setNewMeeting({ ...newMeeting, time: e.target.value })}
                className="bg-stone-950 border border-stone-800 rounded-sm px-2 py-2 text-stone-200 min-h-[44px] flex-1"
                style={{ fontSize: '16px' }}
              />
            </div>
            <div className="flex gap-2 flex-1">
              <input
                type="text"
                value={newMeeting.name}
                onChange={(e) => setNewMeeting({ ...newMeeting, name: e.target.value })}
                placeholder="Name / location"
                className="flex-1 min-w-0 bg-stone-950 border border-stone-800 rounded-sm px-3 py-2 text-stone-200 placeholder-stone-700 min-h-[44px] font-sans"
                style={{ fontSize: '16px' }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && newMeeting.name.trim()) {
                    save({ ...state, meetings: [...state.meetings, { ...newMeeting }] });
                    setNewMeeting({ day: 'MON', time: '19:00', name: '' });
                  }
                }}
              />
              <button
                onClick={() => {
                  if (!newMeeting.name.trim()) return;
                  save({ ...state, meetings: [...state.meetings, { ...newMeeting }] });
                  setNewMeeting({ day: 'MON', time: '19:00', name: '' });
                }}
                className="px-4 min-h-[44px] rounded-sm bg-stone-800 text-stone-200 hover:bg-stone-700 shrink-0 flex items-center justify-center"
                aria-label="Add"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
        </Section>

        <Section number="04" title="BUSINESS BACKLOG">
          <div className="space-y-2 mb-3">
            {state.backlog.length === 0 && (
              <div className="text-[11px] tracking-[0.1em] text-stone-600 p-3 border border-dashed border-stone-800 rounded-sm">
                No entries.
              </div>
            )}
            {state.backlog.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 border border-stone-800 rounded-sm bg-stone-900/40"
              >
                <span className="text-[9px] tracking-[0.3em] text-stone-600 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-stone-200 font-sans flex-1">{item}</span>
                <button
                  onClick={() =>
                    save({
                      ...state,
                      backlog: state.backlog.filter((_, idx) => idx !== i),
                    })
                  }
                  className="text-stone-600 hover:text-stone-300 p-2 -mr-1 shrink-0"
                  aria-label="Remove"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newBacklog}
              onChange={(e) => setNewBacklog(e.target.value)}
              placeholder="Add task..."
              className="flex-1 min-w-0 bg-stone-950 border border-stone-800 rounded-sm px-4 py-3 text-stone-100 placeholder-stone-700 min-h-[48px] font-sans"
              style={{ fontSize: '16px' }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && newBacklog.trim()) {
                  save({ ...state, backlog: [...state.backlog, newBacklog.trim()] });
                  setNewBacklog('');
                }
              }}
            />
            <button
              onClick={() => {
                if (!newBacklog.trim()) return;
                save({ ...state, backlog: [...state.backlog, newBacklog.trim()] });
                setNewBacklog('');
              }}
              className="px-4 min-h-[48px] rounded-sm bg-stone-800 text-stone-200 hover:bg-stone-700 shrink-0 flex items-center justify-center"
              aria-label="Add"
            >
              <Plus size={16} />
            </button>
          </div>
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
