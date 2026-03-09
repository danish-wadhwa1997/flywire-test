import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { PokemonListPage } from './pokemon-list-page';
import * as endpoints from '../../../services/pokeapi/endpoints';
import type { PokeApiPokemonListResponse, PokeApiPokemon } from '../../../services/pokeapi/types';

function createPokemon(name: string, overrides: Partial<PokeApiPokemon> = {}): PokeApiPokemon {
  return {
    id: 1,
    name,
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
    types: [{ slot: 1, type: { name: 'grass' } }],
    abilities: [{ is_hidden: false, ability: { name: 'overgrow' } }],
    sprites: { front_default: null },
    moves: [],
    ...overrides,
  };
}

vi.mock('../../../services/pokeapi/endpoints');

describe('PokemonListPage', () => {
  it('renders rows from fetched data', async () => {
    const fetchPokemonPageMock = vi.mocked(endpoints.fetchPokemonPage);
    const fetchPokemonDetailsForNamesMock = vi.mocked(
      endpoints.fetchPokemonDetailsForNames,
    );

    const listResponse: PokeApiPokemonListResponse = {
      count: 1,
      next: null,
      previous: null,
      results: [{ name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' }],
    };

    fetchPokemonPageMock.mockResolvedValueOnce(listResponse);
    fetchPokemonDetailsForNamesMock.mockResolvedValueOnce([
      createPokemon('bulbasaur'),
    ]);

    render(
      <BrowserRouter>
        <PokemonListPage />
      </BrowserRouter>,
    );

    const rows = await screen.findAllByText(/bulbasaur/i);
    expect(rows.length).toBeGreaterThan(0);
  });
});

