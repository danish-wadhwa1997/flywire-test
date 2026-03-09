import { useNavigate } from "react-router-dom";
import { usePokemonDetails } from "../hooks/use-pokemon-details";
import { usePokemonEvolution } from "../hooks/use-pokemon-evolution";
import EvolutionChainComponent from "../../../components/evolution-chain/evolution-chain";

export function PokemonDetailsPage() {
  const navigate = useNavigate();
  const { pokemon, isLoading, error } = usePokemonDetails();
  const { evolution } = usePokemonEvolution(pokemon?.id);

  if (isLoading) {
    return (
      <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-4 py-8">
        <p className="text-gray-600">Loading Pokémon…</p>
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 py-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 w-fit rounded border border-gray-300 px-3 py-1 text-sm"
        >
          Back
        </button>
        <p className="text-sm text-red-600">
          Could not load this Pokémon. Please try again.
        </p>
      </div>
    );
  }

  const spriteUrl =
    pokemon.sprites.other?.["official-artwork"]?.front_default ??
    pokemon.sprites.front_default;

  const statsByName = new Map(
    pokemon.stats.map((stat) => [stat.stat.name, stat.base_stat])
  );

  const baseStats = [
    "hp",
    "attack",
    "defense",
    "special-attack",
    "special-defense",
    "speed",
  ].map((name) => ({
    name,
    value: statsByName.get(name) ?? 0,
  }));

  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 py-8">
       <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 w-fit rounded border border-gray-300 px-3 py-1 text-sm"
        >
          Back
        </button>
       
      <div className="space-y-6 rounded-xl bg-white">
        <div className="overflow-hidden rounded-xl bg-gradient-to-r from-orange-400 to-purple-500 p-6 text-white">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="space-y-4">
              <div>
                <h1 className="text-3xl font-semibold capitalize">
                  {pokemon.name}
                </h1>
                <p className="text-sm opacity-80">
                  #{pokemon.id.toString().padStart(3, "0")}
                </p>
              </div>
            </div>

            {spriteUrl && (
              <div className="shrink-0 self-center rounded-full bg-white/10 p-4">
                <img
                  src={spriteUrl}
                  alt={pokemon.name}
                  className="h-32 w-32 object-contain drop-shadow-lg"
                />
              </div>
            )}
          </div>
        </div>
        <div className="px-6">
          <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <section className="space-y-2 text-sm">
              <div className="space-y-1">
                <p className="font-thin text-xs">Type</p>
                <div className="flex flex-wrap gap-2">
                  {pokemon.types.map((type) => (
                    <span
                      key={type.type.name}
                      className="rounded-lg px-3 py-1 text-xs capitalize border"
                    >
                      {type.type.name}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-thin text-xs">Abilities</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {pokemon.abilities.map((ability) => (
                    <span
                      key={ability.ability.name}
                      className="rounded-full bg-gray-100 px-3 py-1 text-xs capitalize"
                    >
                      {ability.ability.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-sm space-y-1">
                <p className="font-thin text-xs">Physical Traits</p>
                <div className="flex flex-wrap gap-6 text-sm">
                  <div className="flex flex-col items-center">
                    <p className="font-semibold text-lg">
                      {(pokemon.height / 10).toFixed(1)}m
                    </p>
                    <p className="text-xs capitalize font-thin">Height</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <p className="font-semibold text-lg">
                      {(pokemon.weight / 10).toFixed(1)}kg
                    </p>
                    <p className="text-xs capitalize font-thin">Weight</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <p className="font-semibold text-lg">
                      {pokemon.base_experience}
                    </p>
                    <p className="text-xs capitalize font-thin">Base Exp</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-sm font-semibold uppercase text-gray-500">
                Base Stats
              </h2>
              <div className="space-y-2">
                {baseStats.map((stat) => (
                  <div key={stat.name} className="flex items-center gap-3">
                    <span className="w-28 text-xs font-medium uppercase text-gray-600">
                      {stat.name.replace("special-", "Sp. ")}
                    </span>
                    <div className="flex-1 rounded-full bg-gray-100">
                      <div
                        className="h-2 rounded-full bg-orange-400"
                        style={{
                          width: `${Math.min(100, (stat.value / 150) * 100)}%`,
                        }}
                      />
                    </div>
                    <span className="w-10 text-right text-xs text-gray-600">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
          {evolution && (
            <section className="mt-6">
              <h2 className="text-sm font-semibold uppercase text-gray-500">
                Evolution Chain
              </h2>
              <hr className="mt-1 mb-4" />
              <EvolutionChainComponent evolution={evolution} />
            </section>
          )}

          <section className="mt-6">
            <h2 className="text-sm font-semibold uppercase text-gray-500">
              Moves
            </h2>
            <hr className="mt-1 mb-4" />
            <div className="max-h-64 space-y-2 overflow-y-auto pr-2 text-sm">
              {pokemon.moves.map((move) => (
                <div
                  key={move.move.name}
                  className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2"
                >
                  <span className="capitalize">{move.move.name}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
