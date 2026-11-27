import { abilityById, items, moves, species, type Evolution, type Species, type WildEncounters } from './index';
import { PokemonTypeString } from './types/pokemon.types';

// Indexes and derived data, built once per build. Build-time only, like ./index.

export const moveById = new Map(moves.map((m) => [m.id, m]));
export const itemById = new Map(items.map((i) => [i.id, i]));
export const monById = new Map(species.map((m) => [m.id, m]));

export function getMoveName(id: number): string {
  return moveById.get(id)?.name ?? `MOVE ID: ${id}`;
}

export function getItemName(id: number): string {
  return itemById.get(id)?.name ?? `ITEM ID: ${id}`;
}

/** Ability names, without ABILITY_NONE slots. */
export function abilityNames(mon: Pick<Species, 'abilities'>): string[] {
  return mon.abilities.flatMap((id) => abilityById.get(id)?.name ?? []);
}

/** Type names, lowercase, with the duplicated slot of mono-types removed. */
export function typeNames(mon: Pick<Species, 'types'>): string[] {
  return [...new Set(mon.types.map((t) => PokemonTypeString[t].toLowerCase()))];
}

/** HP, ATK, DEF, SPATK, SPDEF, SPE */
export function stats(mon: Species | Species['old']): number[] {
  return [mon.baseHP, mon.baseAttack, mon.baseDefense, mon.baseSpAttack, mon.baseSpDefense, mon.baseSpeed];
}

const GEN_LAST_DEX = [151, 251, 386, 493, 649, 721, 809, 905, 1025];
export function generation(mon: Species): number {
  const i = GEN_LAST_DEX.findIndex((last) => mon.natDexNum <= last);
  return i === -1 ? GEN_LAST_DEX.length + 1 : i + 1;
}

/** A species is a base form unless its form table points at another species first. */
export const baseMons = species.filter(
  (m) => !m.formSpeciesIdTable.length || m.formSpeciesIdTable[0] === m.id
);

const baseMonIndex = new Map(baseMons.map((m, i) => [m.id, i]));

export function getMonPaginator(mon: Species): [Species | undefined, Species | undefined] {
  const i = baseMonIndex.get(mon.id);
  return i === undefined ? [undefined, undefined] : [baseMons[i - 1], baseMons[i + 1]];
}

/** Alternate forms of a base species; none for the forms themselves. */
export function getMonAlternateForms(mon: Species): Species[] {
  const [base, ...forms] = mon.formSpeciesIdTable;
  if (base !== mon.id) return [];
  return forms.flatMap((id) => monById.get(id) ?? []);
}

// Search haystacks, emitted as `data-s` so the client never needs the datasets.

export function evolutionSearchKey(evolution: Evolution): string {
  const ids = new Set<number>([evolution.family]);
  for (const path of evolution.evolutions) {
    ids.add(path.from);
    for (const outcome of path.to) ids.add(outcome.species);
  }
  return speciesNames(ids);
}

export function wildEncountersSearchKey(encounters: WildEncounters): string {
  const ids = new Set<number>();
  for (const group of [
    encounters.landMonsInfo,
    encounters.waterMonsInfo,
    encounters.fishingMonsInfo,
    encounters.rockSmashMonsInfo,
  ]) {
    for (const mon of group?.wildPokemon ?? []) ids.add(mon.species);
  }
  return `${speciesNames(ids)} ${encounters.locationName.toLowerCase()}`;
}

function speciesNames(ids: Iterable<number>): string {
  return [...ids].flatMap((id) => monById.get(id)?.name ?? []).join(' ').toLowerCase();
}
