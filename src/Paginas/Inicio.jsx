import { useEffect, useState } from "react";
import axios from "axios";

function Inicio() {
  const [personajes, setPersonajes] = useState([]);
  useEffect(() => {
    axios
      .get("https://rickandmortyapi.com/api/character")
      .then((res) => {
        setPersonajes(res.data.results);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="container">
      <h1>Rick and Morty</h1>
      {personajes.map((personaje) => (
        <div
          className="card"
          key={personaje.id}
        >
          <img
            src={personaje.image}
            alt={personaje.name}
          />
          <h2>{personaje.name}</h2>
          <p>{personaje.status}</p>
        </div>
      ))}
    </div>
  );
}
export default Inicio;