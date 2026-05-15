import type { HALT } from './state';

export const HALT_META: Record<HALT, {
  label: string;
  full: string;
  procId: string;
  prompt: string;
}> = {
  H: {
    label: 'H',
    full: 'HUNGRY',
    procId: 'body.proper-meal',
    prompt: 'Eat before you do anything else. Hunger amplifies every other urge.',
  },
  A: {
    label: 'A',
    full: 'ANGRY',
    procId: 'core.urge',
    prompt: 'Anger is a craving wearing different clothes. Run the urge protocol.',
  },
  L: {
    label: 'L',
    full: 'LONELY',
    procId: 'core.sponsor-call',
    prompt: 'Contact someone now. Isolation is the doorway in.',
  },
  T: {
    label: 'T',
    full: 'TIRED',
    procId: 'sleep.wind-down',
    prompt: 'Tiredness collapses willpower. Wind-down early tonight.',
  },
};

export const ALL_HALT: HALT[] = ['H', 'A', 'L', 'T'];
