import type { Card } from './card-type';
import { asiaCards } from './cards-asia';
import { restCards } from './cards-rest';
import { worldCards } from './cards-world';

export type { Card } from './card-type';

export const cards: Card[] = [...asiaCards, ...restCards, ...worldCards];

const seen = new Set<string>();
for (const card of cards) {
  if (seen.has(card.slug)) throw new Error(`Duplicate card slug: ${card.slug}`);
  seen.add(card.slug);
}
