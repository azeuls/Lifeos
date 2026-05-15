import { todayKey } from './time';

export type DomainEntry = {
  done: boolean;
  note: string;
  ts: number;
};

export type DayState = Record<string, DomainEntry>;

export type Meeting = {
  day: 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN';
  time: string;
  name: string;
};

export type ActiveProc = {
  procId: string;
  startedAt: number;
  done: Record<number, boolean>;
};

export type HALT = 'H' | 'A' | 'L' | 'T';

export type CheckIn = {
  ts: number;
  halt: HALT[];
  intention?: string;
  sleepHours?: number;
};

export type AppState = {
  cleanDate: string;
  history: Record<string, DayState>;
  backlog: string[];
  meetings: Meeting[];
  sponsor: string;
  active?: ActiveProc;
  checkIns: Record<string, CheckIn>;
};

export const defaultState = (): AppState => ({
  cleanDate: todayKey(),
  history: {},
  backlog: [
    'Define ICP',
    'Draft cold outreach template',
    'List 20 prospects',
    'Set up basic CRM',
    'LinkedIn post: AI in sales',
  ],
  meetings: [],
  sponsor: '',
  checkIns: {},
});
