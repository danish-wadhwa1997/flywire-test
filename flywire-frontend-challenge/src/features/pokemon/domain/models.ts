import type { PokeApiPokemon } from '../../../services/pokeapi/types';

export interface PokemonListItemModel {
  id: number;
  name: string;
  spriteUrl: string | null;
  baseXp: number;
  types: string[];
  hp: number;
  speed: number;
  primaryAbility: string;
}

export interface PokemonPageStats {
  totalCount: number;
  averageHp: number;
  typePercentages: Record<string, number>;
  mostPowerfulPokemon: PokemonListItemModel | null;
}

export function mapPokemonToListItem(
  pokemon: PokeApiPokemon,
): PokemonListItemModel {
  const hp =
    pokemon.stats.find((stat) => stat.stat.name === 'hp')?.base_stat ?? 0;
  const speed =
    pokemon.stats.find((stat) => stat.stat.name === 'speed')?.base_stat ?? 0;

  const primaryAbility =
    pokemon.abilities.find((ability) => !ability.is_hidden)?.ability.name ??
    pokemon.abilities[0]?.ability.name ??
    '';

  const spriteUrl =
    pokemon.sprites.other?.['official-artwork']?.front_default ??
    pokemon.sprites.front_default ??
    null;

  return {
    id: pokemon.id,
    name: pokemon.name,
    spriteUrl,
    baseXp: pokemon.base_experience,
    types: pokemon.types.map((t) => t.type.name),
    hp,
    speed,
    primaryAbility,
  };
}

export function computePageStats(
  items: PokemonListItemModel[],
  totalCount: number,
): PokemonPageStats {
  if (items.length === 0) {
    return {
      totalCount,
      averageHp: 0,
      typePercentages: {},
      mostPowerfulPokemon: null,
    };
  }

  const totalHp = items.reduce((sum, item) => sum + item.hp, 0);

  const typeCounts = new Map<string, number>();
  items.forEach((item) => {
    item.types.forEach((type) => {
      typeCounts.set(type, (typeCounts.get(type) ?? 0) + 1);
    });
  });

  const typePercentages: Record<string, number> = {};
  typeCounts.forEach((count, type) => {
    typePercentages[type] = (count / items.length) * 100;
  });

  const mostPowerfulPokemon = items.reduce<PokemonListItemModel | null>(
    (current, candidate) => {
      if (!current) return candidate;

      const currentScore = current.hp + current.speed + current.baseXp;
      const candidateScore = candidate.hp + candidate.speed + candidate.baseXp;

      return candidateScore > currentScore ? candidate : current;
    },
    null,
  );

  return {
    totalCount,
    averageHp: totalHp / items.length,
    typePercentages,
    mostPowerfulPokemon,
  };
}

