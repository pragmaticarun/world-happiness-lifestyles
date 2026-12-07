export type RegionId =
  | 'japan'
  | 'east-asia'
  | 'south-asia'
  | 'southeast-asia'
  | 'middle-east'
  | 'nordic'
  | 'western-europe'
  | 'mediterranean'
  | 'eastern-europe'
  | 'africa'
  | 'americas'
  | 'oceania'
  | 'philosophy'
  | 'modern';

export interface RegionInfo {
  id: RegionId;
  name: string;
  short: string;
  blurb: string;
  /** Map pin, if this unit is geographic. */
  mapped: boolean;
}

export const regionList: RegionInfo[] = [
  {
    id: 'japan',
    name: 'Japan',
    short: 'Japan',
    blurb: 'Everyday meaning, craft, season, and the pause between things.',
    mapped: true,
  },
  {
    id: 'east-asia',
    name: 'East Asia',
    short: 'East Asia',
    blurb: 'China, Korea, Taiwan and Mongolia: balance, affection, and nourishing life.',
    mapped: true,
  },
  {
    id: 'south-asia',
    name: 'South & Himalayan Asia',
    short: 'South Asia',
    blurb: 'Including a Tamil Nadu thread: contentment, service, yoga, and the Thirukkural.',
    mapped: true,
  },
  {
    id: 'southeast-asia',
    name: 'Southeast Asia',
    short: 'Southeast Asia',
    blurb: 'Fun, equanimity, and the work of showing up for neighbours.',
    mapped: true,
  },
  {
    id: 'middle-east',
    name: 'Middle East & Central Asia',
    short: 'Middle East',
    blurb: 'Savouring, patience, hospitality, and the weekly rest of Shabbat.',
    mapped: true,
  },
  {
    id: 'nordic',
    name: 'Nordic',
    short: 'Nordic',
    blurb: 'Enough, open air, coffee pauses, and fortitude. Not a candle catalogue.',
    mapped: true,
  },
  {
    id: 'western-europe',
    name: 'Western & Central Europe',
    short: 'Western Europe',
    blurb: 'Togetherness, doing nothing on purpose, and the end of the workday.',
    mapped: true,
  },
  {
    id: 'mediterranean',
    name: 'Mediterranean & Southern Europe',
    short: 'Mediterranean',
    blurb: 'The table, the evening walk, and care put into ordinary making.',
    mapped: true,
  },
  {
    id: 'eastern-europe',
    name: 'Eastern Europe & Caucasus',
    short: 'Eastern Europe',
    blurb: 'Garden plots, baths, and the long table of the supra.',
    mapped: true,
  },
  {
    id: 'africa',
    name: 'Africa',
    short: 'Africa',
    blurb: 'Personhood through other people, pulling together, and fetching wisdom from the past.',
    mapped: true,
  },
  {
    id: 'americas',
    name: 'The Americas & Caribbean',
    short: 'Americas',
    blurb: 'Greetings, living well, remembrance, and Indigenous philosophies of kinship.',
    mapped: true,
  },
  {
    id: 'oceania',
    name: 'Oceania, Pacific & Indigenous philosophies',
    short: 'Oceania',
    blurb: 'Learn-about introductions to Hawaiian, Aboriginal and Māori ideas of relationship.',
    mapped: true,
  },
  {
    id: 'philosophy',
    name: 'Philosophical traditions',
    short: 'Philosophy',
    blurb: 'From Aristotle and the Stoics to Buddhist attention and loving-kindness.',
    mapped: false,
  },
  {
    id: 'modern',
    name: 'Modern movements',
    short: 'Modern',
    blurb: 'Simplicity, slowness, phones, and the promise — and limits — of retiring early.',
    mapped: false,
  },
];

export function regionById(id: string): RegionInfo | undefined {
  return regionList.find((r) => r.id === id);
}
