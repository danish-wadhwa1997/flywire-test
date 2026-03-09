// Write a component pokemon list item which is an item in the table of pokemon list. It should display the pokemon name & base Xp in one column, type in another, hp, speed, primary ability whole row is clickable, type can be multiple so need to list items, for type

import type React from 'react';

interface PokemonListItemProps {
  spriteUrl: string;
  name: string;
  baseXp: number;
  types: string[];
  hp: number;
  speed: number;
  primaryAbility: string;
  onClick: () => void;
}

const PokemonListItem: React.FC<PokemonListItemProps> = ({
  spriteUrl,
  name,
  baseXp,
  types,
  hp,
  speed,
  primaryAbility,
  onClick,
}) => {
  return (
    <tr
      onClick={onClick}
      className="cursor-pointer hover:bg-gray-50 focus-visible:bg-gray-100"
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onClick();
        }
      }}
    >
      <td className="px-4 py-3">
        <div className="flex flex-col">
          <img src={spriteUrl} alt={name} className="w-10 h-10" />
          <span className="font-medium capitalize">{name}</span>
          <span className="text-xs text-gray-500">Base XP: {baseXp}</span>
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="flex flex-wrap gap-1">
          {types.map((type) => (
            <span
              key={type}
              className={`rounded-full flex items-center gap-1 px-2 py-0.5 text-xs capitalize text-gray-800 ${type.toLowerCase() === 'poison' ? 'bg-purple-100' : type.toLowerCase() === 'grass' ? 'bg-green-100' : 'bg-orange-200'}`}
            >
              {type}
            </span>
          ))}
        </div>
      </td>
      <td className="px-4 py-3">{hp}</td>
      <td className="px-4 py-3">{speed}</td>
      <td className="px-4 py-3 capitalize">{primaryAbility}</td>
    </tr>
  );
};

export default PokemonListItem;