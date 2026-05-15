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

export type AppState = {
  cleanDate: string;
  history: Record<string, DayState>;
  backlog: string[];
  meetings: Meeting[];
  sponsor: string;
  active?: ActiveProc;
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
});
