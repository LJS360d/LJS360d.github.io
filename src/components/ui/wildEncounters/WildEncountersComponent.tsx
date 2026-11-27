import { Show } from "solid-js";
import type { WildEncounters } from "../../../data";
import { toCapitalized } from "../../../utils/formatting.utils";
import PokemonIconComponent from "../shared/PokemonIcon";
import PokemonItemDropComponent from "../shared/PokemonItemDrop";

interface WildEncountersProps {
  encounters: WildEncounters;
  searchKey?: string;
}
// TODO diffing
function WildEncountersComponent(props: WildEncountersProps) {
  return (
    <li data-s={props.searchKey} class="bg-base-200">
      <section>
        <h1 class="stat-title">
          {toCapitalized(props.encounters.locationName)}
        </h1>
      </section>
      <div class="grid grid-flow-row">
        <EncountersGroup
          monsInfo={props.encounters.landMonsInfo}
          label="Land"
        />
        <EncountersGroup
          monsInfo={props.encounters.rockSmashMonsInfo}
          label="Rock Smash"
        />
        <EncountersGroup
          monsInfo={props.encounters.waterMonsInfo}
          label="Water"
        />
        <EncountersGroup
          monsInfo={props.encounters.fishingMonsInfo}
          label="Fishing"
        />
      </div>
    </li>
  );
}

interface EncountersGroupProps {
  monsInfo: WildEncounters[`${"land" | "water" | "rockSmash" | "fishing"}MonsInfo`];
  label: string;
}

function EncountersGroup(props: EncountersGroupProps) {
  if (!props.monsInfo?.wildPokemon.length) {
    return null;
  }

  return (
    <section class="flex flex-wrap items-center">
      <h2 class="w-20">{props.label}</h2>
      <span class="w-24">{props.monsInfo.encounterRate} %</span>
      {props.monsInfo.wildPokemon.map((mon) => (
        <div class="flex flex-col items-center justify-center">
          <PokemonIconComponent size={48} species={mon.species} />
          <Show
            fallback={<span class="icon min-h-8"> </span>}
            when={PokemonItemDropComponent({ species: mon.species })}
          >
            {(r) => r()}
          </Show>
        </div>
      ))}
    </section>
  );
}

export default WildEncountersComponent;
