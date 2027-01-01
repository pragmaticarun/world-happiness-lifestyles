export interface Change {
  date: string;
  title: string;
  body: string;
}

export const changes: Change[] = [
  {
    date: '2027-01-01',
    title: 'January 2027 maintenance',
    body: 'Sources now name the World Happiness Report 2026 editors and drop the old Crossref cautions on the Sone 2008 ikigai cohort paper and the Poulain 2004 Sardinia AKEA paper. The shinrin-yoku lesson adds a short 2026 note on three reviews, with their limits on study quality, heterogeneity, and short-term outcomes; the evidence badge stays B. The ikigai lesson adds Hajek and König’s 2026 German survey of ikigai and expected or preferred longevity, marked as observational. The Blue Zones card adds Austad and Pes’s 2025 defence of age-validation methods, and notes that the debate is ongoing. The first publication year of Te Whare Tapa Whā stays in “Still thin”.',
  },
  {
    date: '2026-12-07',
    title: 'First public build',
    body: 'Full lessons for the starred entries, short cards for the rest of the catalogue, six science lessons, eight comparisons, adult and children’s quizzes, two 30-day plans, a border-free map, glossary, and sources. Evidence grades and “learn about, not take” banners are in place. A few cards are still marked unverified where a source was not pinned down.',
  },
];
