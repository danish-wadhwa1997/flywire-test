import DetailCard from "../../../components/detail-card/detail-card";
import type { PokemonPageStats } from "../domain/models";

interface PokemonListHeaderProps {
  stats: PokemonPageStats | null;
}

export function PokemonListHeader({ stats }: PokemonListHeaderProps) {
  return (
    <section className="mb-6 flex flex-wrap justify-between gap-4">
      <DetailCard
        title="Total Pokémon"
        body={stats ? String(stats.totalCount) : "—"}
        footerAction="in collection"
      />
      <DetailCard
        title="Average HP"
        body={stats ? stats.averageHp.toFixed(1) : "—"}
        footerAction="points"
      />
      <DetailCard
        title="Type Distribution"
        body={
          stats
            ? Object.entries(stats.typePercentages).map(([type, percent]) => (
                <span>
                  <span
                    className={`w-[20px] h-[20px] mr-1 rounded-full inline-block ${type === "grass" ? "bg-green-100" : type === "poison" ? "bg-purple-100" : "bg-orange-100"}`}
                  ></span>
                  <span>{percent.toFixed(0) + "%, "}</span>
                </span>
              ))
            : "—"
        }
      />
      <DetailCard
        title="Most Powerful"
        body={stats?.mostPowerfulPokemon?.name ?? "—"}
        footerAction={
          stats?.mostPowerfulPokemon
            ? `Score: ${
                stats.mostPowerfulPokemon.hp +
                stats.mostPowerfulPokemon.speed +
                stats.mostPowerfulPokemon.baseXp
              }`
            : ""
        }
      />
    </section>
  );
}
