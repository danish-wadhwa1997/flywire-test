import type { EvolutionChain, PokeApiPokemon } from './types';

const pokemonByName = new Map<string, PokeApiPokemon>();

export function getCachedPokemon(name: string): PokeApiPokemon | undefined {
  return pokemonByName.get(name);
}

export function setCachedPokemon(pokemon: PokeApiPokemon) {
  pokemonByName.set(pokemon.name, pokemon);
}


const pokemonEvolutionById = new Map<number, EvolutionChain>();

export function getCachedPokemonEvolution(id: number): EvolutionChain | undefined {
  return pokemonEvolutionById.get(id);
}

export function setCachedPokemonEvolution(evolution: EvolutionChain, id:number) {
  pokemonEvolutionById.set(id, evolution);
}

