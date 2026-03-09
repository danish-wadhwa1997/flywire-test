import { pokeApiClient } from "./client";
import type { EvolutionChain, PokeApiPokemon, PokeApiPokemonListResponse } from "./types";
import {
  getCachedPokemon,
  getCachedPokemonEvolution,
  setCachedPokemon,
  setCachedPokemonEvolution,
} from "./cache";

export async function fetchPokemonPage(limit: number, offset: number) {
  return pokeApiClient.fetchJson<PokeApiPokemonListResponse>(
    `/pokemon?limit=${limit}&offset=${offset}`,
  );
}

export async function fetchPokemonByName(
  name: string,
): Promise<PokeApiPokemon> {
  const cached = getCachedPokemon(name);
  if (cached) {
    return cached;
  }

  const pokemon = await pokeApiClient.fetchJson<PokeApiPokemon>(
    `/pokemon/${name}`,
  );
  setCachedPokemon(pokemon);
  return pokemon;
}

export async function fetchPokemonDetailsForNames(
  names: string[],
  maxConcurrent = 4,
): Promise<PokeApiPokemon[]> {
  const queue = [...names];
  const results: PokeApiPokemon[] = [];

  async function worker() {
    while (queue.length > 0) {
      const name = queue.shift();
      if (!name) continue;
      const pokemon = await fetchPokemonByName(name);
      results.push(pokemon);
    }
  }

  const workers = Array.from({ length: maxConcurrent }, () => worker());
  await Promise.all(workers);

  return results;
}

export async function fetchPokemonEvolutionById(id: number): Promise<EvolutionChain> {
  const cached = getCachedPokemonEvolution(id);
  if (cached) {
    return cached;
  }
  const evolution = await pokeApiClient.fetchJson<EvolutionChain>(
    `/evolution-chain/${id}`,
  );
  setCachedPokemonEvolution(evolution, id);

  return evolution;
}
