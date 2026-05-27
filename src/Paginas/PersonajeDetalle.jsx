import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import axios from "axios";
import Carga from "../componentes/Carga";
import MensajeError from "../componentes/MensajeError";

function PersonajeDetalle() {
  const { id } = useParams();
  const [personaje, setPersonaje] = useState(null);
  const [episodios, setEpisodios] = useState([]);
  const [cargandoDetalle, setCargandoDetalle] = useState(true);
  const [errorDetalle, setErrorDetalle] = useState("");

  useEffect(() => {
    if (!id) {
      return;
    }

    let activo = true;

    async function cargarDetalle() {
      try {
        setCargandoDetalle(true);
        setErrorDetalle("");
        setPersonaje(null);

        const respuesta = await axios.get(
          `https://rickandmortyapi.com/api/character/${id}`
        );

        if (!activo) {
          return;
        }

        const personajeData = respuesta.data;
        setPersonaje(personajeData);
        setEpisodios([]);

        const episodioIds = personajeData.episode
          .map((episodioUrl) => episodioUrl.split("/").pop())
          .join(",");

        if (episodioIds) {
          const respuestaEpisodios = await axios.get(
            `https://rickandmortyapi.com/api/episode/${episodioIds}`
          );

          if (!activo) {
            return;
          }

          const episodiosCargados = Array.isArray(respuestaEpisodios.data)
            ? respuestaEpisodios.data
            : [respuestaEpisodios.data];

          setEpisodios(episodiosCargados);
        }
      } catch (err) {
        if (!activo) {
          return;
        }

        setErrorDetalle(
          err.response?.data?.error ||
            "No se pudo cargar el personaje seleccionado. Intentá nuevamente."
        );
      } finally {
        if (activo) {
          setCargandoDetalle(false);
        }
      }
    }

    cargarDetalle();

    return () => {
      activo = false;
    };
  }, [id]);

  return (
    <main className="container detalle-personaje">
      <h1>Detalle del personaje</h1>


      {cargandoDetalle && <Carga />}
      {errorDetalle && <MensajeError mensaje={errorDetalle} />}

      {personaje && (
        <article className="card personaje-detalle">
          <img src={personaje.image} alt={personaje.name} />
          <div className="detalle-contenido">
            <h2>{personaje.name}</h2>
            <p>
              <strong>Estado:</strong> {personaje.status}
            </p>
            <p>
              <strong>Especie:</strong> {personaje.species}
            </p>
            <p>
              <strong>Origen:</strong> {personaje.origin.name}
            </p>
            <h3>Episodios</h3>
            <ul className="lista-episodios">
              {episodios.map((episodio) => (
                <li key={episodio.id}>
                  <Link to={`/episodio/${episodio.id}`}>
                    Episodio {episodio.episode} - {episodio.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </article>
      )}
    </main>
  );
}

export default PersonajeDetalle;
