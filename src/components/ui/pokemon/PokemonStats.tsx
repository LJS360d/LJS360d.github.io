import type { Species } from '../../../data';
import { stats } from '../../../data/lookups';

interface StatBarProps {
  pokemon: Species;
}

const STAT_NAMES = ['HP', 'ATK', 'DEF', 'SPATK', 'SPDEF', 'SPE'];
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const diffClass = (d: number) => (d > 0 ? 'new' : d < 0 ? 'text-red-500' : '');

export default function PokemonStats(props: StatBarProps) {
  const current = stats(props.pokemon);
  const old = stats(props.pokemon.old);
  const bst = sum(current);
  const oldBst = sum(old);

  return (
    <div class='grid grid-cols-2 gap-2'>
      <div>
        {current.map((value, i) => (
          <div class='flex flex-row items-center justify-between w-28'>
            <span class='flex-1'>{STAT_NAMES[i]}</span>
            <span class={diffClass(value - old[i])}>{value}</span>
          </div>
        ))}
        <div class='flex flex-row items-center justify-between w-28'>
          <span>BST</span>
          <span class={diffClass(bst - oldBst)}>{bst}</span>
        </div>
      </div>
      <div class='flex flex-col'>
        {old.map((value, i) => (
          <span class={value !== current[i] ? 'old' : 'invisible'}>{value}</span>
        ))}
        <span class={bst !== oldBst ? 'old' : 'invisible'}>{oldBst}</span>
      </div>
    </div>
  );
}
