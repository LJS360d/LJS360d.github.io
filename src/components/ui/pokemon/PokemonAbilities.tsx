import lodash from 'lodash';
import type { Species } from '../../../data';
import { abilityNames } from '../../../data/lookups';

// Rendered to HTML by Astro, never hydrated, so lodash stays on the build machine.
const { difference, intersection } = lodash;

interface AbilitiesBarProps {
  pokemon: Species;
}

export default function PokemonAbilities(props: AbilitiesBarProps) {
  const current = [...new Set(abilityNames(props.pokemon))];
  const old = [...new Set(abilityNames(props.pokemon.old))];

  return (
    <div>
      <span>{current.length === 1 ? 'Ability' : 'Abilities'}:</span>
      <div class='grid grid-flow-row'>
        {intersection(current, old).map((a) => <span class='common'>{a}</span>)}
        {difference(current, old).map((a) => <span class='new'>{a}</span>)}
        {difference(old, current).map((a) => <span class='old'>{a}</span>)}
      </div>
    </div>
  );
}
