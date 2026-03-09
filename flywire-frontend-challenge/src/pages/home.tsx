import React from "react";
import Header from "../components/header/header";
import PokemonList from "../components/pokemon-list/pokemon-list";

const Home: React.FC = () => {
  return (
    <div>
      <h1>Pokemon Collection</h1>
      <Header />
      <PokemonList />
    </div>
  );
};

export default Home;
