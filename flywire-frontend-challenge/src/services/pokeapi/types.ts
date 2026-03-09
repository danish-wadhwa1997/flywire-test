export interface PokeApiNamedResource {
  name: string;
  url: string;
}

export interface PokeApiPokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokeApiNamedResource[];
}

export interface PokeApiPokemonStat {
  base_stat: number;
  stat: {
    name: string;
  };
}

export interface PokeApiPokemonType {
  slot: number;
  type: {
    name: string;
  };
}

export interface PokeApiPokemonAbility {
  is_hidden: boolean;
  ability: {
    name: string;
  };
}

export interface PokeApiPokemonSprites {
  front_default: string | null;
  other?: {
    ['official-artwork']?: {
      front_default: string | null;
    };
  };
}

export interface PokeApiPokemon {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: PokeApiPokemonStat[];
  types: PokeApiPokemonType[];
  abilities: PokeApiPokemonAbility[];
  sprites: PokeApiPokemonSprites;
  moves: Array<{
    move: { name: string };
    version_group_details: Array<{
      level_learned_at: number;
      move_learn_method: { name: string };
      version_group: { name: string };
    }>;
  }>;
}


export interface EvolutionDetail {
  base_form_id: number | null;
  gender: string | null;
  held_item: string | null;
  item: string | null;
  known_move: string | null;
  known_move_type: string | null;
  location: string | null;
  min_affection: number | null;
  min_beauty: number | null;
  min_damage_taken: number | null;
  min_happiness: number | null;
  min_level: number | null;
  min_move_count: number | null;
  min_steps: number | null;
  needs_multiplayer: boolean;
  needs_overworld_rain: boolean;
  party_species: string | null;
  party_type: string | null;
  region_id: number | null;
  relative_physical_stats: number | null;
  time_of_day: string;
  trade_species: string | null;
  trigger: {
    name: string;
    url: string;
  };
  turn_upside_down: boolean;
  used_move: string | null;
}

export interface Evolution {
  evolution_details: EvolutionDetail[];
  evolves_to: Evolution[];
  is_baby: boolean;
  species: {
    name: string;
    url: string;
  };
}

export interface EvolutionChain {
  baby_trigger_item: string | null;
  chain: {
    evolution_details: EvolutionDetail[];
    evolves_to: Evolution[];
    is_baby: boolean;
    species: {
      name: string;
      url: string;
    };
  };
  id: number;
}