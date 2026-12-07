# Ways of Well-Being

An illustrated course on happiness lifestyles from around the world, written in English with original-script terms and a Chennai thread. The public site is [pragmaticarun.github.io/world-happiness-lifestyles](https://pragmaticarun.github.io/world-happiness-lifestyles/).

## Add a lifestyle (one file)

Create `src/content/lessons/your-slug.mdx`. On the next build it appears in its region, the glossary, the kids’ track, the quiz pool and the search index.

```yaml
---
title: "Name"
term: "Name"
script: "原文"          # optional
lang: "ja"              # BCP 47, optional, required if script is set
pronunciation: "hint"
region: "japan"         # see src/data/regions.ts
meaning: "One sentence."
evidence: "C"           # A, B, C or D
flags: []               # commercialised, contested, sacred
care: "religious"       # optional: religious or sacred
motif: "tea"            # see src/components/Motif.astro
related: ["ikigai"]
alsoRegions: []
scores:                 # editorial 0–5, not data
  community: 3
  nature: 2
  contentment: 3
  purpose: 3
  rest: 3
  food: 2
  work: 2
quiz:                   # used only to suggest this page
  social: 2
  active: 2
  structure: 2
  nature: 1
  spiritual: 1
  family: 2
sources:
  - citation: "Author. Title. Year."
    href: "https://doi.org/..."
kids:
  title: "A title for ages 8–12"
  intro: "Two or three sentences."
  tryThis: "One concrete activity."
  story: "A short story."
  draw: "A drawing prompt."
---
```

Use the headings in `src/content/lessons/ikigai.mdx` as the body template. Do not invent quotations, statistics or DOIs. Sacred pages are “learn about, not take”.

### A short card instead

Add one object to `src/data/cards-asia.ts`, `cards-rest.ts` or `cards-world.ts` and export it through `src/data/cards.ts`. Same slug rules. When you are ready to promote the card, add the MDX file with that slug and delete the card so the two do not compete.

## Develop

```bash
npm install
npm run dev
```

`npm run build` regenerates the Natural Earth land map, builds the static site into `dist/`, and indexes it with Pagefind. The site `base` is `/world-happiness-lifestyles`.

## Licences

Code is MIT (`LICENSE`). Course text and original SVG illustrations are CC BY 4.0. Fonts are SIL OFL (`src/assets/fonts/OFL.txt`). Map data is public-domain Natural Earth. See [CONTRIBUTING.md](CONTRIBUTING.md).
