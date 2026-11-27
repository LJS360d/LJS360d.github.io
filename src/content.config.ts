import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
// Type-only: erased at runtime, the loader reads the files.
import type abilities from './data/abilities.json';
import type evolutions from './data/evolutions.json';
import type items from './data/items.json';
import type moves from './data/moves.json';
import type species from './data/species.json';
import type wildEncounters from './data/wild_encounters.json';

/**
 * A collection over `src/data/<name>.json`, typed by the JSON itself (`z.custom` skips validation).
 * `id` keys each row; rows are stored untouched.
 * The extractor writes UTF-8 decoded as Latin-1 ("PokÃ©mon"), so the text is round-tripped back.
 */
function json<Row extends Record<string, unknown>>(name: string, id: (row: Row, i: number) => string | number) {
  return defineCollection({
    loader: file(`src/data/${name}.json`, {
      parser: (text) => {
        const rows: Row[] = JSON.parse(Buffer.from(text, 'latin1').toString('utf8'));
        return Object.fromEntries(rows.map((row, i) => [String(id(row, i)), row]));
      },
    }),
    schema: z.custom<Row>(),
  });
}

export const collections = {
  species: json<(typeof species)[number]>('species', (r) => r.id),
  moves: json<(typeof moves)[number]>('moves', (r) => r.id),
  items: json<(typeof items)[number]>('items', (r) => r.id),
  // 1-based: 0 is ABILITY_NONE.
  abilities: json<(typeof abilities)[number]>('abilities', (_, i) => i + 1),
  evolutions: json<(typeof evolutions)[number]>('evolutions', (r) => r.family),
  wildEncounters: json<(typeof wildEncounters)[number]>('wild_encounters', (r) => `${r.mapGroup}.${r.mapNum}`),
};
