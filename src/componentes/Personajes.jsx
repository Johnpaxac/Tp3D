import { Link } from "react-router-dom";

function Personajes({ personajes, onSelect }) {
  return (
    <section className="personajes-grid" aria-label="Listado de personajes">
      {personajes.map((personaje) => (
        <article className="card personaje-card" key={personaje.id}>
          {onSelect ? (
            <button
              type="button"
              className="card-button"
              onClick={() => onSelect(personaje.id)}
            >
              <img src={personaje.image} alt={personaje.name} />
              <div className="card-contenido">
                <h2>{personaje.name}</h2>
                <p>
                  <strong>Estado:</strong> {personaje.status}
                </p>
                <p>
                  <strong>Especie:</strong> {personaje.species}
                </p>
              </div>
            </button>
          ) : (
            <Link
              to={`/personaje/${personaje.id}`}
              className="link-personaje"
            >
              <div className="card">
                <img src={personaje.image} alt={personaje.name} />
                <h2>{personaje.name}</h2>
                <p>{personaje.status}</p>
              </div>
            </Link>
          )}
        </article>
      ))}
    </section>
  );
}

export default Personajes;
