import { useEffect, useState } from 'react';
import { fetchPokemonDetailsForNames, fetchPokemonPage } from '../../../services/pokeapi/endpoints';
import { computePageStats, mapPokemonToListItem } from '../domain/models';
import type { PokemonListItemModel, PokemonPageStats } from '../domain/models';

interface UsePokemonPageResult {
  items: PokemonListItemModel[];
  stats: PokemonPageStats | null;
  isLoading: boolean;
  error: Error | null;
  totalCount: number;
}

export function usePokemonPage(page: number, pageSize: number): UsePokemonPageResult {
  const [items, setItems] = useState<PokemonListItemModel[]>([]);
  const [stats, setStats] = useState<PokemonPageStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setIsLoading(true);
        setError(null);

        const offset = (page - 1) * pageSize;
        const listResponse = await fetchPokemonPage(pageSize, offset);
        setTotalCount(listResponse.count);

        const names = listResponse.results.map((item) => item.name);
        const pokemonDetails = await fetchPokemonDetailsForNames(names);
        if (cancelled) return;

        const mapped = pokemonDetails.map(mapPokemonToListItem);
        setItems(mapped);
        setStats(computePageStats(mapped, listResponse.count));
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
  }, [page, pageSize]);

  return {
    items,
    stats,
    isLoading,
    error,
    totalCount,
  };
}

