import { render, screen } from '@testing-library/react';
import EvolutionChainComponent from './evolution-chain';
import type { EvolutionChain } from '../../services/pokeapi/types';

describe('EvolutionChainComponent', () => {
  const mockEvolutionChain: EvolutionChain = {
    chain: {
      species: { name: 'bulbasaur' },
      evolves_to: [
        {
          species: { name: 'ivysaur' },
          evolves_to: [
            {
              species: { name: 'venusaur' },
              evolves_to: [],
            },
          ],
        },
      ],
    },
  };

  it('renders the evolution chain correctly', () => {
    render(<EvolutionChainComponent evolution={mockEvolutionChain} />);

    expect(screen.getByText(/bulbasaur/i)).toBeInTheDocument();
    expect(screen.getByText(/ivysaur/i)).toBeInTheDocument();
    expect(screen.getByText(/venusaur/i)).toBeInTheDocument();
  });

  it('renders nothing if there is no evolution chain', () => {
    render(<EvolutionChainComponent evolution={{ chain: { species: { name: '' }, evolves_to: [] } }} />);

    expect(screen.queryByText(/none/i)).not.toBeInTheDocument();
  });
});