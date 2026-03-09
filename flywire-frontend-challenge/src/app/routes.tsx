import { Routes, Route } from 'react-router-dom';
import { PokemonListPage } from '../features/pokemon/pages/pokemon-list-page';
import { PokemonDetailsPage } from '../features/pokemon/pages/pokemon-details-page';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PokemonListPage />} />
      <Route path="/pokemon/:name" element={<PokemonDetailsPage />} />
    </Routes>
  );
}

