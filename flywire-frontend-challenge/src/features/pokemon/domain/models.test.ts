import { computePageStats, mapPokemonToListItem } from './models';
import type { PokeApiPokemon } from '../../../services/pokeapi/types';

function createPokemon(overrides: Partial<PokeApiPokemon> = {}): PokeApiPokemon {
  const base: PokeApiPokemon = {
    id: 1,
    name: 'bulbasaur',
    base_experience: 64,
    height: 7,
    weight: 69,
    stats: [
      { base_stat: 45, stat: { name: 'hp' } },
      { base_stat: 49, stat: { name: 'attack' } },
      { base_stat: 49, stat: { name: 'defense' } },
      { base_stat: 65, stat: { name: 'special-attack' } },
      { base_stat: 65, stat: { name: 'special-defense' } },
      { base_stat: 45, stat: { name: 'speed' } },
    ],
    types: [
      { slot: 1, type: { name: 'grass' } },
      { slot: 2, type: { name: 'poison' } },
    ],
    abilities: [
      { is_hidden: false, ability: { name: 'overgrow' } },
      { is_hidden: true, ability: { name: 'chlorophyll' } },
    ],
    sprites: {
      front_default: 'front.png',
      other: {
        'official-artwork': {
          front_default: 'official.png',
        },
      },
    },
    moves: [],
  };

  return { ...base, ...overrides };
}

describe('mapPokemonToListItem', () => {
  it('maps PokeAPI pokemon into list model', () => {
    const pokemon = createPokemon();

    const result = mapPokemonToListItem(pokemon);

    expect(result).toEqual({
      id: 1,
      name: 'bulbasaur',
      spriteUrl: 'official.png',
      baseXp: 64,
      types: ['grass', 'poison'],
      hp: 45,
      speed: 45,
      primaryAbility: 'overgrow',
    });
  });
});

describe('computePageStats', () => {
  it('computes average HP, type percentages and most powerful pokemon', () => {
    const first = mapPokemonToListItem(
      createPokemon({ name: 'bulbasaur', base_experience: 64 }),
    );
    const second = mapPokemonToListItem(
      createPokemon({
        name: 'charmander',
        base_experience: 62,
        stats: [
          { base_stat: 39, stat: { name: 'hp' } },
          { base_stat: 52, stat: { name: 'attack' } },
          { base_stat: 43, stat: { name: 'defense' } },
          { base_stat: 60, stat: { name: 'special-attack' } },
          { base_stat: 50, stat: { name: 'special-defense' } },
          { base_stat: 65, stat: { name: 'speed' } },
        ],
        types: [{ slot: 1, type: { name: 'fire' } }],
      }),
    );

    const stats = computePageStats([first, second], 2);

    expect(stats.totalCount).toBe(2);
    expect(stats.averageHp).toBeCloseTo((45 + 39) / 2);

    expect(stats.typePercentages.grass).toBeGreaterThan(0);
    expect(stats.typePercentages.fire).toBeGreaterThan(0);
  });
});

