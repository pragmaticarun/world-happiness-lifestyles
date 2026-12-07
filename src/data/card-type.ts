import type { RegionId } from './regions';

export type Flag = 'commercialised' | 'contested' | 'sacred';

export interface Scores {
  community: number;
  nature: number;
  contentment: number;
  purpose: number;
  rest: number;
  food: number;
  work: number;
}

export interface QuizVec {
  social: number;
  active: number;
  structure: number;
  nature: number;
  spiritual: number;
  family: number;
}

export interface Card {
  slug: string;
  title: string;
  term: string;
  script?: string;
  lang?: string;
  pronunciation: string;
  region: RegionId;
  alsoRegions?: RegionId[];
  meaning: string;
  summary: string;
  flags?: Flag[];
  care?: 'sacred' | 'religious';
  motif: string;
  related?: string[];
  scores?: Scores;
  quiz?: QuizVec;
  /** Shown when a claim could not be checked. */
  unverified?: string;
}
