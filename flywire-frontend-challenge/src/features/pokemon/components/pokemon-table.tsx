import PokemonListItem from '../../../components/pokemon-list-item/pokemon-list-item';
import type { PokemonListItemModel } from '../domain/models';

export type PokemonSortKey = 'hp' | 'speed' | 'baseXp';

interface PokemonTableProps {
  items: PokemonListItemModel[];
  sortKey: PokemonSortKey;
  sortDirection: 'asc' | 'desc';
  onChangeSort: (key: PokemonSortKey) => void;
  onRowClick: (name: string) => void;
}

export function PokemonTable({
  items,
  sortKey,
  sortDirection,
  onChangeSort,
  onRowClick,
}: PokemonTableProps) {
  const labelFor = (key: PokemonSortKey) => {
    if (key === 'baseXp') return 'Base XP';
    return key.toUpperCase();
  };

  const renderSortLabel = (key: PokemonSortKey) => {
    const isActive = sortKey === key;
    const arrow = !isActive ? '' : sortDirection === 'asc' ? '↑' : '↓';
    return `${labelFor(key)} ${arrow}`.trim();
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 font-semibold">Pokémon</th>
            <th className="px-4 py-3 font-semibold">Type</th>
            <th className="px-4 py-3 font-semibold">
              <button
                type="button"
                className="flex items-center gap-1"
                onClick={() => onChangeSort('hp')}
              >
                {renderSortLabel('hp')}
              </button>
            </th>
            <th className="px-4 py-3 font-semibold">
              <button
                type="button"
                className="flex items-center gap-1"
                onClick={() => onChangeSort('speed')}
              >
                {renderSortLabel('speed')}
              </button>
            </th>
            <th className="px-4 py-3 font-semibold">
              <button
                type="button"
                className="flex items-center gap-1"
                onClick={() => onChangeSort('baseXp')}
              >
                {renderSortLabel('baseXp')}
              </button>
            </th>
            <th className="px-4 py-3 font-semibold">Primary Ability</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <PokemonListItem
              key={item.id}
              name={item.name}
              baseXp={item.baseXp}
              types={item.types}
              hp={item.hp}
              speed={item.speed}
              primaryAbility={item.primaryAbility}
              onClick={() => onRowClick(item.name)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

