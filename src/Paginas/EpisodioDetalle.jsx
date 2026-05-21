import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Carga from "../componentes/Carga";
import MensajeError from "../componentes/MensajeError";

export default function EpisodioDetalle() {
  const { id } = useParams();
  const [episodio, setEpisodio] = useState(null);
  const [personajes, setPersonajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      return;
    }

    let activo = true;

    async function cargarDetalle() {
      try {
        setCargando(true);
        setError("");
        setEpisodio(null);
        setPersonajes([]);

        const respuestaEpisodio = await axios.get(
          `https://rickandmortyapi.com/api/episode/${id}`
        );

        if (!activo) {
          return;
        }

        setEpisodio(respuestaEpisodio.data);

        const personajesDelEpisodio = await Promise.all(
          respuestaEpisodio.data.characters.map((url) => axios.get(url))
        );

        if (!activo) {
          return;
        }

        setPersonajes(personajesDelEpisodio.map((respuesta) => respuesta.data));
      } catch (err) {
        if (!activo) {
          return;
        }

        setError(
          err.response?.data?.error ||
            "No se pudo cargar el episodio seleccionado. Intentá nuevamente."
        );
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarDetalle();

    return () => {
      activo = false;
    };
  }, [id]);

  return (
    <main className="container detalle-episodio">
      <h1>Detalle del episodio</h1>

      {cargando && <Carga mensaje="Cargando episodio y personajes..." />}
      {error && <MensajeError mensaje={error} />}

      {episodio && (
        <article className="card episodio-detalle">
          <div className="detalle-contenido episodio-contenido">
            <h2>{episodio.name}</h2>
            <p>
              <strong>Código:</strong> {episodio.episode}
            </p>
            <p>
              <strong>Emisión:</strong> {episodio.air_date}
            </p>
            <p>
              <strong>Personajes:</strong> {personajes.length}
            </p>

            <h3>Personajes que participan</h3>
            <section className="personajes-grid episodio-personajes" aria-label="Listado de personajes del episodio">
              {personajes.map((personaje) => (
                <article className="card personaje-card" key={personaje.id}>
                  <Link to={`/personaje/${personaje.id}`} className="card-enlace">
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
                  </Link>
                </article>
              ))}
            </section>

            {!personajes.length && !cargando && (
              <p>No hay personajes asociados a este episodio.</p>
            )}
          </div>
        </article>
      )}
    </main>
  );
}
