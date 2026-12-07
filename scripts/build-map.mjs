// Generates a static, border-free world map from public-domain Natural Earth
// 1:110m data (via the `world-atlas` package). We deliberately use the *land*
// outline only — no country polygons and no borders — so that no disputed
// boundary is ever drawn. Regions are shown as focusable dots placed at
// neutral representative points, never as claimed territories.
//
// Output: src/generated/worldmap.json
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

const WIDTH = 1000;
const HEIGHT = 520;

// Representative points for each regional unit. These are intentionally
// coarse "somewhere in the region" markers, not territorial claims.
const regionPoints = [
  { slug: 'japan', name: 'Japan', lon: 138, lat: 37 },
  { slug: 'east-asia', name: 'East Asia', lon: 112, lat: 36 },
  { slug: 'south-asia', name: 'South & Himalayan Asia', lon: 79, lat: 22 },
  { slug: 'southeast-asia', name: 'Southeast Asia', lon: 106, lat: 4 },
  { slug: 'middle-east', name: 'Middle East & Central Asia', lon: 44, lat: 33 },
  { slug: 'nordic', name: 'Nordic', lon: 16, lat: 62 },
  { slug: 'western-europe', name: 'Western & Central Europe', lon: 5, lat: 49 },
  { slug: 'mediterranean', name: 'Mediterranean & Southern Europe', lon: 14, lat: 40 },
  { slug: 'eastern-europe', name: 'Eastern Europe & Caucasus', lon: 31, lat: 50 },
  { slug: 'africa', name: 'Africa', lon: 20, lat: 2 },
  { slug: 'americas', name: 'The Americas & Caribbean', lon: -84, lat: 12 },
  { slug: 'oceania', name: 'Oceania, Pacific & Indigenous', lon: 150, lat: -25 },
];

// A special heritage marker for the Chennai / Tamil Nadu thread.
const chennai = { name: 'Chennai (Tamil Nadu thread)', lon: 80.27, lat: 13.08 };

async function main() {
  const atlasPath = require.resolve('world-atlas/land-110m.json');
  const topo = JSON.parse(await readFile(atlasPath, 'utf8'));
  const land = feature(topo, topo.objects.land);

  const projection = geoNaturalEarth1().fitExtent(
    [
      [12, 12],
      [WIDTH - 12, HEIGHT - 12],
    ],
    land,
  );
  const path = geoPath(projection);
  const landPath = path(land);

  const project = (lon, lat) => {
    const p = projection([lon, lat]);
    return p ? { x: Math.round(p[0] * 100) / 100, y: Math.round(p[1] * 100) / 100 } : null;
  };

  const regions = regionPoints.map((r) => ({ ...r, ...project(r.lon, r.lat) }));
  const chennaiPoint = { ...chennai, ...project(chennai.lon, chennai.lat) };

  const out = {
    width: WIDTH,
    height: HEIGHT,
    landPath,
    regions,
    chennai: chennaiPoint,
    source: 'Natural Earth 1:110m land (public domain), via the world-atlas npm package.',
  };

  await mkdir(resolve(root, 'src/generated'), { recursive: true });
  await writeFile(resolve(root, 'src/generated/worldmap.json'), JSON.stringify(out, null, 2));
  console.log('Generated src/generated/worldmap.json');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
