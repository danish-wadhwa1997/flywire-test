import type { PokeApiPokemon } from './types';

const pokemonByName = new Map<string, PokeApiPokemon>();

export function getCachedPokemon(name: string): PokeApiPokemon | undefined {
  return pokemonByName.get(name);
}

export function setCachedPokemon(pokemon: PokeApiPokemon) {
  pokemonByName.set(pokemon.name, pokemon);
}

