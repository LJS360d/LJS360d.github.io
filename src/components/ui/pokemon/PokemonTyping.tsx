import lodash from 'lodash';
import type { Species } from '../../../data';
import { typeNames } from '../../../data/lookups';
import TypeIcon from '../shared/TypeIcon';

// Rendered to HTML by Astro, never hydrated, so lodash stays on the build machine.
const { difference, intersection } = lodash;

interface TypeBarProps {
  pokemon: Species;
}

function PokemonTyping(props: TypeBarProps) {
  const current = typeNames(props.pokemon);
  const old = typeNames(props.pokemon.old);

  return (
    <div class='flex flex-col gap-2'>
      <span class='mr-2'>Type:</span>
      <div class='flex flex-row items-center'>
        <div class='grid grid-flow-col gap-2'>
          <div class='flex flex-wrap gap-2'>
            {intersection(current, old).map((type) => <TypeIcon type={type} />)}
            {difference(current, old).map((type) => <TypeIcon type={type} new />)}
          </div>
          <div class='flex flex-wrap gap-2 justify-end'>
            {difference(old, current).map((type) => <TypeIcon type={type} strikeThrough />)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PokemonTyping;
