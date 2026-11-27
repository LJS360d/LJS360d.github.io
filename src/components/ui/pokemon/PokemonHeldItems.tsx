import type { Species } from '../../../data';
import ItemIcon from '../item/ItemIcon';

interface PokemonHeldItemsProps {
  pokemon: Species;
}

function PokemonHeldItems({ pokemon }: PokemonHeldItemsProps) {
  const slots = [
    { label: 'Common held item', item: pokemon.itemCommon, old: pokemon.old.itemCommon },
    { label: 'Rare held item', item: pokemon.itemRare, old: pokemon.old.itemRare },
  ];
  return (
    <div class="flex flex-col items-start">
      {slots.map(({ label, item, old }) =>
        item ? (
          <div>
            <span>{label}</span>
            {!!old && old !== item && (
              <div class="old">
                <ItemIcon id={old} />
              </div>
            )}
            <ItemIcon id={item} />
          </div>
        ) : null,
      )}
    </div>
  );
}

export default PokemonHeldItems;
