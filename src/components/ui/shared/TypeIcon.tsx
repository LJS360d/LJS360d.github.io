import { PokemonTypeString } from '../../../data/types/pokemon.types';

interface TypeIconProps {
  /** Type id, or a type name. */
  type: number | string;
  strikeThrough?: boolean;
  new?: boolean;
}

export default function TypeIcon({ type, strikeThrough, new: isNew }: TypeIconProps) {
  const name = (typeof type === 'number' ? PokemonTypeString[type] : type).toLowerCase();
  return (
    <span class={`type-${name} ${strikeThrough ? 'obst' : ''} ${isNew ? 'new-type' : ''}`}>
      {name}
    </span>
  );
}
