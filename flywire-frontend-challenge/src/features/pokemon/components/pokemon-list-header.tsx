import DetailCard from '../../../components/detail-card/detail-card';
import type { PokemonPageStats } from '../domain/models';

interface PokemonListHeaderProps {
  stats: PokemonPageStats | null;
}

export function PokemonListHeader({ stats }: PokemonListHeaderProps) {
  return (
    <section className="mb-6 flex flex-wrap justify-between gap-4">
      <DetailCard
        title="Total Pokémon"
        body={stats ? String(stats.totalCount) : '—'}
        footerAction="in collection"
      />
      <DetailCard
        title="Average HP"
        body={stats ? stats.averageHp.toFixed(1) : '—'}
        footerAction="points"
      />
      <DetailCard
        title="Type Distribution"
        body={
          stats
            ? Object.entries(stats.typePercentages)
                .map(([type, percent]) => `${type} ${percent.toFixed(0)}%`)
                .join(', ')
            : '—'
        }
      />
      <DetailCard
        title="Most Powerful"
        body={stats?.mostPowerfulPokemon?.name ?? '—'}
        footerAction={
          stats?.mostPowerfulPokemon
            ? `Score: ${
                stats.mostPowerfulPokemon.hp +
                stats.mostPowerfulPokemon.speed +
                stats.mostPowerfulPokemon.baseXp
              }`
            : ''
        }
      />
    </section>
  );
}

