import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const PokemonList = () => {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then((data) => setPokemons(data.results));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Pokémon List</h1>
      <ul>
        {pokemons.map((pokemon, index) => (
          <li key={index} style={{ margin: "10px 0" }}>
            <Link to={`/pokemon/${pokemon.name}`}>
              {pokemon.name.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PokemonList;
