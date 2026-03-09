import type { Evolution, EvolutionChain } from "../../services/pokeapi/types";

interface EvolutionChainProps {
  evolution: EvolutionChain;
}

const EvolutionChainComponent:React.FC<EvolutionChainProps> = ({evolution}) => {
  const renderEvolutionChain = (chain: Evolution) => {
    if (!chain) return null;

    return (
      <div className="flex">
        <span>{chain.species.name}</span>
        {chain.evolves_to.length > 0 && (
          <ul>
            {chain.evolves_to.map((evolution, index) => (
              <li key={index}>
                <span> &#8594; </span>
                {renderEvolutionChain(evolution)}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  return <div>{renderEvolutionChain(evolution.chain)}</div>;
};

export default EvolutionChainComponent;
