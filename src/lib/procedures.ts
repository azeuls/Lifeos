export type ProcStep = {
  text: string;
  detail?: string;
};

export type Procedure = {
  id: string;
  domainId: string;
  label: string;
  estimate: string;
  why?: string;
  anchor?: string;
  anchorHour?: number;
  steps: ProcStep[];
};

export const PROCEDURES: Procedure[] = [
  {
    id: 'house.kitchen-reset',
    domainId: 'house',
    label: 'KITCHEN RESET',
    estimate: '10 min',
    anchor: 'After dinner',
    anchorHour: 20,
    why: 'Start every kitchen task from zero. Surfaces clear, sink empty.',
    steps: [
      { text: 'Clear the counters.', detail: 'Everything off. Mugs, post, packaging, all of it.' },
      { text: 'Bin the obvious rubbish.', detail: 'Wrappers, empties, anything past use.' },
      { text: 'Stack all dishes by the sink.', detail: 'One pile. Do not start washing yet.' },
      { text: 'Wipe every surface.', detail: 'One cloth, one pass. Counters, hob, table.' },
      { text: 'Wash up or load the dishwasher.', detail: 'In one go. No leaving "soaking".' },
      { text: 'Dry the sink.', detail: 'Cloth over the tap. Looks finished.' },
      { text: 'Bin out if it is more than half full.' },
      { text: 'Cloth in the wash. New one tomorrow.' },
    ],
  },
  {
    id: 'house.tidy-15',
    domainId: 'house',
    label: '15-MIN TIDY',
    estimate: '15 min',
    anchor: 'Before lunch',
    anchorHour: 12,
    why: 'Time-boxed. Stops when the timer stops.',
    steps: [
      { text: 'Set a 15-minute timer.', detail: 'Phone, kitchen timer, anything.' },
      { text: 'One bag or basket in hand.', detail: 'Carry it room to room.' },
      { text: 'Pick up everything not where it lives.', detail: 'Do not stop to clean. Just gather.' },
      { text: 'Drop each item where it belongs.', detail: 'One trip per room if you can.' },
      { text: 'Stop when the timer ends.', detail: 'Whatever is left is for tomorrow.' },
    ],
  },
  {
    id: 'house.bins',
    domainId: 'house',
    label: 'BINS OUT',
    estimate: '5 min',
    steps: [
      { text: 'Kitchen bin: tie off, pull out.' },
      { text: 'Bathroom bin: empty into the kitchen bag.' },
      { text: 'Walk it out now.', detail: 'Not "in a minute". Now.' },
      { text: 'Fresh liner in each.' },
    ],
  },
  {
    id: 'house.laundry',
    domainId: 'house',
    label: 'LAUNDRY ON',
    estimate: '8 min',
    steps: [
      { text: 'Empty the last load if it is sitting in the machine.' },
      { text: 'Pick up everything on the floor.', detail: 'Bedroom + bathroom.' },
      { text: 'Sort darks / lights / towels.', detail: 'Or skip and run one mixed.' },
      { text: 'One load in. Detergent. Start.' },
      { text: 'Set a 90-min alarm to move it to dry.' },
    ],
  },
  {
    id: 'house.bathroom-reset',
    domainId: 'house',
    label: 'BATHROOM RESET',
    estimate: '8 min',
    why: 'Bathroom drift is rapid. A weekly reset stops the spiral.',
    steps: [
      { text: 'Bin: tie off, leave by the door.' },
      { text: 'Surfaces clear.', detail: 'Mugs, packaging, hair grips, anything not bathroom kit.' },
      { text: 'Spray basin + bath. Leave 60 seconds.' },
      { text: 'Wipe basin, tap, mirror.' },
      { text: 'Wipe the bath.' },
      { text: 'Toilet: cleaner in the bowl, brush, lid down.' },
      { text: 'Floor — quick mop or wet wipe.', detail: 'Most bathrooms only need the corner by the toilet.' },
      { text: 'Bin out, fresh liner in.' },
    ],
  },
  {
    id: 'house.bedroom-reset',
    domainId: 'house',
    label: 'BEDROOM RESET',
    estimate: '5 min',
    why: 'A made bed in a cleared room measurably improves sleep onset.',
    steps: [
      { text: 'Make the bed. All of it.', detail: 'Pillows arranged. Duvet straight.' },
      { text: 'Dirty clothes in the basket.', detail: 'Floor, chair, end of the bed. All of it.' },
      { text: 'Clean clothes folded or hung.' },
      { text: 'Bedside + dresser surfaces clear and wiped.' },
      { text: 'Open the window for 2 minutes.', detail: 'Fresh air resets the room. Worth it even in winter.' },
    ],
  },
  {
    id: 'house.desk-reset',
    domainId: 'house',
    label: 'DESK RESET',
    estimate: '3 min',
    why: 'Cluttered surface, cluttered work. 3 min before any work block.',
    steps: [
      { text: 'Anything not desk-work off the desk.', detail: 'Cups, plates, post, clothes.' },
      { text: 'Wipe the surface.' },
      { text: 'One notebook + one pen visible.' },
      { text: 'Laptop on charge.' },
      { text: 'Glass of water down.' },
    ],
  },
  {
    id: 'body.shower',
    domainId: 'body',
    label: 'SHOWER',
    estimate: '10 min',
    why: 'When the brain says "later" — pre-committed sequence overrides the no.',
    steps: [
      { text: 'Set a 10-minute timer.' },
      { text: 'Towel + clean clothes in the bathroom now.', detail: 'Before you start.' },
      { text: 'Strip and step in.', detail: 'Do not think about it. The thinking is the trap.' },
      { text: 'Warm water, top to toe.' },
      { text: 'Soap once. Shampoo once.', detail: 'No optimisation. No "while I am here".' },
      { text: 'Out. Dry off. Clean clothes on.' },
      { text: 'Note the time you finished.', detail: 'You did the hard thing.' },
    ],
  },
  {
    id: 'body.proper-meal',
    domainId: 'body',
    label: 'PROPER MEAL',
    estimate: '15 min',
    anchor: 'Midday',
    anchorHour: 13,
    why: 'No decision paralysis. Pick one from each row and eat.',
    steps: [
      { text: 'Glass of water first.', detail: 'Down it before you cook.' },
      { text: 'Pick one protein.', detail: 'Eggs, tinned tuna, leftover meat, beans.' },
      { text: 'Pick one carb.', detail: 'Toast, rice, oats, pasta, potato.' },
      { text: 'Pick one plant.', detail: 'Any veg. Tinned counts. Frozen counts.' },
      { text: 'Cook it. Plate it.' },
      { text: 'Sit and eat. Phone face down.' },
    ],
  },
  {
    id: 'body.water',
    domainId: 'body',
    label: 'WATER RESET',
    estimate: '2 min',
    steps: [
      { text: 'Fill a 1L bottle now.' },
      { text: 'Put it where you sit most.', detail: 'Desk, sofa, bedside.' },
      { text: 'Drink half before the next meal.' },
      { text: 'Refill once before bed.' },
    ],
  },
  {
    id: 'sleep.wind-down',
    domainId: 'sleep',
    label: 'WIND-DOWN',
    estimate: '20 min',
    anchor: 'Before bed',
    anchorHour: 23,
    why: 'The half hour before bed is the whole game. Sleep is when new circuits consolidate.',
    steps: [
      { text: 'Phone on charge in another room.', detail: 'Or across the bedroom on a high shelf.' },
      { text: 'Big light off. One lamp on.' },
      { text: 'Glass of water by the bed.' },
      { text: 'Brush teeth, wash face.' },
      { text: 'Clothes for tomorrow on the chair.' },
      { text: 'In bed before midnight.', detail: 'Book is fine. Screens are not.' },
    ],
  },
  {
    id: 'sleep.morning',
    domainId: 'sleep',
    label: 'MORNING LAUNCH',
    estimate: '10 min',
    anchor: 'On waking',
    anchorHour: 7,
    why: 'Sunlight in the first hour anchors circadian rhythm and spikes BDNF. The brain wires new circuits faster after this window.',
    steps: [
      { text: 'Feet on the floor inside 5 minutes of waking.' },
      { text: 'Curtains open. Daylight on your face.', detail: '10 minutes if you can. This is the BDNF window.' },
      { text: 'Glass of water.' },
      { text: 'No phone for the first 20 minutes.', detail: 'Phone before sunlight raises baseline stress for the whole day.' },
    ],
  },
  {
    id: 'core.urge',
    domainId: 'core',
    label: 'URGE PROTOCOL',
    estimate: '10 min',
    why: 'Urges pass. Stand somewhere else while they do.',
    steps: [
      { text: 'Name the urge. Say it out loud.', detail: '"I want to use." That is the whole sentence.' },
      { text: 'Set a 10-minute timer.' },
      { text: 'Change rooms. Step outside if you can.' },
      { text: 'Glass of water.' },
      { text: 'Text one person in fellowship.', detail: 'Sponsor first. Anyone second.' },
      { text: 'When the timer ends, reassess.', detail: 'Still strong? Run it again.' },
    ],
  },
  {
    id: 'core.meeting-prep',
    domainId: 'core',
    label: 'MEETING PREP',
    estimate: '5 min',
    steps: [
      { text: 'Pick the meeting. Time and place.' },
      { text: 'Set a leave-by alarm.', detail: 'Travel time + 10 minutes.' },
      { text: 'Phone, keys, wallet on the chair by the door.' },
      { text: 'Jacket on top of them.' },
      { text: 'Leave when the alarm goes. No "one more thing".' },
    ],
  },
  {
    id: 'core.sponsor-call',
    domainId: 'core',
    label: 'SPONSOR CONTACT',
    estimate: '5 min',
    steps: [
      { text: 'Open the conversation.' },
      { text: 'One line: how you actually are today.' },
      { text: 'One line: what you did or did not do.' },
      { text: 'One line: what you need from them, if anything.' },
      { text: 'Send. Do not edit it for ten minutes.' },
    ],
  },
  {
    id: 'job.application',
    domainId: 'job',
    label: 'APPLICATION BLOCK',
    estimate: '45 min',
    anchor: 'Morning, after launch',
    anchorHour: 10,
    why: 'One role, fully tailored, submitted. Better than five half-done. Cognitive peak is 2-4h after waking.',
    steps: [
      { text: 'Set a 45-minute timer.' },
      { text: 'Pick ONE role from your shortlist.', detail: 'No re-browsing. The list is the list.' },
      { text: 'Open the CV. Read the job spec twice.' },
      { text: 'Edit three CV bullets to match their language.' },
      { text: 'Cover letter, two paragraphs.', detail: 'Why you, why them. No filler.' },
      { text: 'Read it aloud once. Fix the worst line.' },
      { text: 'Submit. Log it.' },
    ],
  },
  {
    id: 'job.outreach',
    domainId: 'job',
    label: 'OUTREACH',
    estimate: '20 min',
    steps: [
      { text: 'Pick three people on LinkedIn in the field.' },
      { text: 'Same template, three different first lines.', detail: 'Something specific about them. Not "I came across your profile".' },
      { text: 'Send all three before you re-read them.' },
      { text: 'Note them in the log.' },
    ],
  },
  {
    id: 'rgu.study',
    domainId: 'rgu',
    label: 'STUDY BLOCK',
    estimate: '45 min',
    anchor: 'Mid-afternoon',
    anchorHour: 15,
    why: 'Spaced practice beats massed practice. A 45-min single-task block builds more durable memory than 3 hours of switching.',
    steps: [
      { text: 'Phone in another room.', detail: 'Not face down. Not in pocket. Another room.' },
      { text: 'Open the coursework + your notes.' },
      { text: 'Decide the single output of this block.', detail: 'One section, one set of notes, one practice problem.' },
      { text: '45-minute timer. Start.' },
      { text: 'Stop on the bell. 10-minute break.' },
    ],
  },
];

export const proceduresForDomain = (domainId: string): Procedure[] =>
  PROCEDURES.filter((p) => p.domainId === domainId);

export const QUICK_START_IDS: string[] = [
  'house.kitchen-reset',
  'house.tidy-15',
  'house.bathroom-reset',
  'house.bedroom-reset',
  'house.desk-reset',
  'body.shower',
  'house.bins',
  'house.laundry',
  'sleep.wind-down',
  'core.urge',
];

export const quickStartProcedures = (): Procedure[] =>
  QUICK_START_IDS
    .map((id) => PROCEDURES.find((p) => p.id === id))
    .filter((p): p is Procedure => p != null);
