import { useEffect, useMemo, useState } from 'react';
import { storage } from './lib/storage';
import { todayKey } from './lib/time';
import type { ActiveProc, AppState, CheckIn, DomainEntry } from './lib/state';
import { defaultState } from './lib/state';
import type { Domain } from './lib/domains';
import { ALL_DOMAINS } from './lib/domains';
import { PROCEDURES } from './lib/procedures';
import HomeView from './views/HomeView';
import DomainView from './views/DomainView';
import SettingsView from './views/SettingsView';
import CrisisView from './views/CrisisView';
import ManualView from './views/ManualView';
import ProcedureView from './views/ProcedureView';

const STORAGE_KEY = 'state';

type View = 'home' | 'domain' | 'settings' | 'crisis' | 'manual' | 'procedure';

export default function App() {
  const [state, setState] = useState<AppState | null>(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<View>('home');
  const [activeDomain, setActiveDomain] = useState<Domain | null>(null);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const stored = await storage.get(STORAGE_KEY);
        if (stored?.value) {
          const parsed = JSON.parse(stored.value) as AppState;
          if (!parsed.checkIns) parsed.checkIns = {};
          setState(parsed);
        } else {
          setState(defaultState());
        }
      } catch {
        setState(defaultState());
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const save = async (next: AppState) => {
    setState(next);
    try {
      await storage.set(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.error(e);
    }
  };

  const today = todayKey();
  const todayState = state?.history?.[today] || {};

  const markDomain = (domainId: string, payload: DomainEntry) => {
    if (!state) return;
    const next: AppState = {
      ...state,
      history: {
        ...state.history,
        [today]: { ...(state.history[today] || {}), [domainId]: payload },
      },
      active: state.active?.procId
        ? PROCEDURES.find((p) => p.id === state.active!.procId)?.domainId === domainId
          ? undefined
          : state.active
        : undefined,
    };
    void save(next);
  };

  const unmarkDomain = (domainId: string) => {
    if (!state) return;
    const day = { ...(state.history[today] || {}) };
    delete day[domainId];
    const next: AppState = {
      ...state,
      history: { ...state.history, [today]: day },
    };
    void save(next);
  };

  const startProcedure = (procId: string) => {
    if (!state) return;
    const proc = PROCEDURES.find((p) => p.id === procId);
    if (!proc) return;
    const domain = ALL_DOMAINS.find((d) => d.id === proc.domainId);
    if (!domain) return;
    const active: ActiveProc = { procId, startedAt: Date.now(), done: {} };
    void save({ ...state, active });
    setActiveDomain(domain);
    setView('procedure');
  };

  const updateActive = (next: ActiveProc) => {
    if (!state) return;
    void save({ ...state, active: next });
  };

  const abandonActive = () => {
    if (!state) return;
    void save({ ...state, active: undefined });
    setView('home');
  };

  const completeActive = (entry: DomainEntry) => {
    if (!state?.active) return;
    const proc = PROCEDURES.find((p) => p.id === state.active!.procId);
    if (!proc) return;
    markDomain(proc.domainId, entry);
    setView('home');
  };

  const saveCheckIn = (next: CheckIn) => {
    if (!state) return;
    void save({
      ...state,
      checkIns: { ...state.checkIns, [today]: next },
    });
  };

  const resumeActive = () => {
    if (!state?.active) return;
    const proc = PROCEDURES.find((p) => p.id === state.active!.procId);
    if (!proc) return;
    const domain = ALL_DOMAINS.find((d) => d.id === proc.domainId);
    if (!domain) return;
    setActiveDomain(domain);
    setView('procedure');
  };

  const cleanDays = useMemo(() => {
    if (!state) return 0;
    return Math.max(0, Math.floor((Date.now() - new Date(state.cleanDate).getTime()) / 86400000));
  }, [state]);

  const nextMeeting = useMemo(() => {
    if (!state?.meetings?.length) return null;
    const dayMap: Record<string, number> = { SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6 };
    const n = new Date();
    let best: { when: Date; meeting: AppState['meetings'][number] } | null = null;
    state.meetings.forEach((m) => {
      const t = new Date();
      const [h, min] = m.time.split(':').map(Number);
      const dd = (dayMap[m.day] - n.getDay() + 7) % 7;
      t.setDate(n.getDate() + dd);
      t.setHours(h, min, 0, 0);
      if (t < n) t.setDate(t.getDate() + 7);
      if (!best || t < best.when) best = { when: t, meeting: m };
    });
    return best;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, now]);

  if (loading || !state) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-circle-bg text-stone-500 font-mono text-[10px] tracking-[0.3em]">
        LOADING SYSTEM
      </div>
    );
  }

  const activeProcDef = state.active
    ? PROCEDURES.find((p) => p.id === state.active!.procId)
    : undefined;

  return (
    <div
      className="min-h-[100dvh] bg-circle-bg text-stone-200 font-mono"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      {view === 'home' && (
        <HomeView
          state={state}
          todayState={todayState}
          cleanDays={cleanDays}
          nextMeeting={nextMeeting}
          now={now}
          onDomainTap={(d) => {
            setActiveDomain(d);
            setView('domain');
          }}
          onResumeActive={resumeActive}
          onStartProcedure={(_d, procId) => startProcedure(procId)}
          onSaveCheckIn={saveCheckIn}
          onSettings={() => setView('settings')}
          onCrisis={() => setView('crisis')}
          onManual={() => setView('manual')}
        />
      )}
      {view === 'domain' && activeDomain && (
        <DomainView
          domain={activeDomain}
          completed={todayState[activeDomain.id]}
          backlog={state.backlog}
          history={state.history}
          active={
            state.active &&
            PROCEDURES.find((p) => p.id === state.active!.procId)?.domainId === activeDomain.id
              ? state.active
              : undefined
          }
          onMark={(p) => {
            markDomain(activeDomain.id, p);
            setView('home');
          }}
          onUnmark={() => {
            unmarkDomain(activeDomain.id);
            setView('home');
          }}
          onStartProcedure={(procId) => startProcedure(procId)}
          onResumeProcedure={resumeActive}
          onBack={() => setView('home')}
        />
      )}
      {view === 'procedure' && state.active && activeProcDef && activeDomain && (
        <ProcedureView
          proc={activeProcDef}
          domain={activeDomain}
          active={state.active}
          onUpdate={updateActive}
          onComplete={completeActive}
          onAbandon={abandonActive}
          onBack={() => setView('home')}
        />
      )}
      {view === 'settings' && (
        <SettingsView state={state} save={save} onBack={() => setView('home')} />
      )}
      {view === 'crisis' && (
        <CrisisView
          state={state}
          onBack={() => setView('home')}
          onUrgeProtocol={() => startProcedure('core.urge')}
        />
      )}
      {view === 'manual' && <ManualView onBack={() => setView('home')} />}
    </div>
  );
}
