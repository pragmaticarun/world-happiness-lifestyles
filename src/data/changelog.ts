export interface Change {
  date: string;
  title: string;
  body: string;
}

export const changes: Change[] = [
  {
    date: '2026-12-07',
    title: 'First public build',
    body: 'Full lessons for the starred entries, short cards for the rest of the catalogue, six science lessons, eight comparisons, adult and children’s quizzes, two 30-day plans, a border-free map, glossary, and sources. Evidence grades and “learn about, not take” banners are in place. A few cards are still marked unverified where a source was not pinned down.',
  },
];
