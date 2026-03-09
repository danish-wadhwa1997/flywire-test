import { useEffect, useState } from "react";
import { fetchPokemonEvolutionById } from "../../../services/pokeapi/endpoints";
import type { EvolutionChain } from "../../../services/pokeapi/types";

interface UsePokemonEvolutionResult {
  evolution: EvolutionChain | null;
  isLoading: boolean;
  error: Error | null;
}

export function usePokemonEvolution(id?: number): UsePokemonEvolutionResult {
  const [evolution, setEvolution] = useState<EvolutionChain | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!id) return;
      try {
        setIsLoading(true);
        setError(null);

        const data = await fetchPokemonEvolutionById(id);
        if (cancelled) return;
        setEvolution(data);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err : new Error("Unknown error"));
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
  }, [id]);

  return { evolution, isLoading, error };
}
