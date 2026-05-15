import { Heart, Home, Briefcase, GraduationCap, Sparkles, Moon, Utensils } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Domain = {
  id: string;
  label: string;
  code: string;
  icon: LucideIcon;
  prompts: string[];
};

export type Ring = {
  id: 'core' | 'inner' | 'middle' | 'outer';
  code: 'C' | 'I' | 'M' | 'O';
  name: 'CORE' | 'INNER' | 'MID' | 'OUTER';
  color: string;
};

export const RING_META: Record<Ring['id'], Ring> = {
  core: { id: 'core', code: 'C', name: 'CORE', color: '#d4b896' },
  inner: { id: 'inner', code: 'I', name: 'INNER', color: '#b8956b' },
  middle: { id: 'middle', code: 'M', name: 'MID', color: '#8a7250' },
  outer: { id: 'outer', code: 'O', name: 'OUTER', color: '#5c4f3a' },
};

export const CORE_DOMAIN: Domain = {
  id: 'core',
  label: 'CORE',
  code: 'C',
  icon: Heart,
  prompts: [
    'Made a meeting',
    'Called or texted sponsor',
    'Time with someone in fellowship',
    'Read from the literature',
    'Used a tool instead of using',
    'Sat with the urge until it passed',
  ],
};

export const INNER_DOMAINS: Domain[] = [
  {
    id: 'house',
    label: 'HOUSE',
    code: 'I-1',
    icon: Home,
    prompts: [
      'Kitchen reset + dishes',
      '15-min tidy (timer on)',
      'Bins out / laundry on',
      'Bed made, windows open',
    ],
  },
  {
    id: 'body',
    label: 'BODY',
    code: 'I-2',
    icon: Utensils,
    prompts: [
      'Ate a proper meal',
      'Drank water through the day',
      'Got outside / moved',
      'Took meds',
    ],
  },
  {
    id: 'sleep',
    label: 'SLEEP',
    code: 'I-3',
    icon: Moon,
    prompts: [
      'In bed before midnight',
      'No screens last 30 min',
      '7+ hours',
      'Woke at a normal hour',
    ],
  },
];

export const MIDDLE_DOMAINS: Domain[] = [
  {
    id: 'job',
    label: 'JOB',
    code: 'M-1',
    icon: Briefcase,
    prompts: [
      'Submitted 1 application',
      'Hour on CV / LinkedIn',
      'Reached out to someone',
      'Researched 3 roles',
    ],
  },
  {
    id: 'rgu',
    label: 'RGU',
    code: 'M-2',
    icon: GraduationCap,
    prompts: [
      '45 min coursework',
      'Watched lecture + notes',
      'Finished assignment section',
      'Reviewed past material',
    ],
  },
];

export const OUTER_DOMAINS: Domain[] = [
  { id: 'business', label: 'BUS', code: 'O-1', icon: Sparkles, prompts: [] },
];

export const ALL_DOMAINS: Domain[] = [
  CORE_DOMAIN,
  ...INNER_DOMAINS,
  ...MIDDLE_DOMAINS,
  ...OUTER_DOMAINS,
];
