import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchPokemonByName } from '../../../services/pokeapi/endpoints';
import type { PokeApiPokemon } from '../../../services/pokeapi/types';

interface UsePokemonDetailsResult {
  pokemon: PokeApiPokemon | null;
  isLoading: boolean;
  error: Error | null;
}

export function usePokemonDetails(): UsePokemonDetailsResult {
  const { name } = useParams<{ name: string }>();
  const [pokemon, setPokemon] = useState<PokeApiPokemon | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!name) return;
      try {
        setIsLoading(true);
        setError(null);

        const data = await fetchPokemonByName(name);
        if (cancelled) return;
        setPokemon(data);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [name]);

  return { pokemon, isLoading, error };
}

