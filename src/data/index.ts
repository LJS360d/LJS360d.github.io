import { getCollection, type CollectionEntry, type DataEntryMap } from 'astro:content';

// Build-time only: never import from a hydrated island.

export type Species = CollectionEntry<'species'>['data'];
export type Move = CollectionEntry<'moves'>['data'];
export type Item = CollectionEntry<'items'>['data'];
export type Ability = CollectionEntry<'abilities'>['data'];
export type Evolution = CollectionEntry<'evolutions'>['data'];
export type WildEncounters = CollectionEntry<'wildEncounters'>['data'];

const load = async <C extends keyof DataEntryMap>(name: C) =>
  (await getCollection(name)).map((e) => e.data as CollectionEntry<C>['data']);

/** Sorted by numeric id; the loader's store order is not guaranteed. */
const byId = <T extends { id: number }>(rows: T[]) => rows.sort((a, b) => a.id - b.id);

// The trailing sentinel species has no name.
export const species = byId(await load('species')).filter((m) => m.name);
export const moves = byId(await load('moves'));
export const items = byId(await load('items'));
export const evolutions = (await load('evolutions')).sort((a, b) => a.family - b.family);
export const wildEncounters = await load('wildEncounters');
export const abilityById = new Map((await getCollection('abilities')).map((e) => [Number(e.id), e.data]));
