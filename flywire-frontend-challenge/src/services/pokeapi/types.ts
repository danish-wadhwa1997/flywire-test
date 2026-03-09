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

