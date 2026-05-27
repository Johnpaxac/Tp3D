import { useEffect, useState } from "react";
import axios from "axios";
import Carga from "../componentes/Carga";
import MensajeError from "../componentes/MensajeError";
import Personajes from "../componentes/Personajes";

function Inicio() {
  const [personajes, setPersonajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [estado, setEstado] = useState("");
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);

  const [nombreEpisodio, setNombreEpisodio] = useState("");
  const [episodios, setEpisodios] = useState([]);
  const [cargandoEpisodios, setCargandoEpisodios] = useState(false);
  const [errorEpisodios, setErrorEpisodios] = useState("");
  const [paginaEpisodios, setPaginaEpisodios] = useState(1);
  const [totalPaginasEpisodios, setTotalPaginasEpisodios] = useState(1);

  const [comparadorAId, setComparadorAId] = useState("");
  const [comparadorBId, setComparadorBId] = useState("");
  const [comparadorA, setComparadorA] = useState(null);
  const [comparadorB, setComparadorB] = useState(null);
  const [cargandoComparador, setCargandoComparador] = useState(false);
  const [errorComparador, setErrorComparador] = useState("");

  useEffect(() => {
    let activo = true;

    async function cargarPersonajes() {
      try {
        setCargando(true);
        setError("");

        const respuesta = await axios.get(
          "https://rickandmortyapi.com/api/character",
          {
            params: {
              page: pagina,
              ...(estado ? { status: estado } : {}),
            },
          }
        );

        if (!activo) {
          return;
        }

        setPersonajes(respuesta.data.results);
        setTotalPaginas(respuesta.data.info.pages);
      } catch (err) {
        if (!activo) {
          return;
        }

        setPersonajes([]);
        setTotalPaginas(1);
        setError(
          err.response?.data?.error ||
            "No se pudieron cargar los personajes. Intentá nuevamente."
        );
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarPersonajes();

    return () => {
      activo = false;
    };
  }, [estado, pagina]);

  function cambiarEstado(nuevoEstado) {
    setEstado(nuevoEstado);
    setPagina(1);
  }

  async function buscarEpisodios(paginaBuscada = 1) {
    const termino = nombreEpisodio.trim();

    if (!termino) {
      setEpisodios([]);
      setErrorEpisodios("");
      setTotalPaginasEpisodios(1);
      return;
    }

    try {
      setCargandoEpisodios(true);
      setErrorEpisodios("");

      const respuesta = await axios.get("https://rickandmortyapi.com/api/episode", {
        params: {
          page: paginaBuscada,
          name: termino,
        },
      });

      setEpisodios(respuesta.data.results);
      setPaginaEpisodios(paginaBuscada);
      setTotalPaginasEpisodios(respuesta.data.info.pages);
    } catch (err) {
      setEpisodios([]);
      setTotalPaginasEpisodios(1);
      setErrorEpisodios(
        err.response?.data?.error ||
          "No se pudieron cargar los episodios. Intentá nuevamente."
      );
    } finally {
      setCargandoEpisodios(false);
    }
  }

  function enviarBusqueda(evento) {
    evento.preventDefault();
    buscarEpisodios(1);
  }

  async function cargarPersonajeComparador(id, setter) {
    if (!id) {
      setter(null);
      return;
    }

    try {
      setErrorComparador("");
      setCargandoComparador(true);
      const respuesta = await axios.get(
        `https://rickandmortyapi.com/api/character/${id}`
      );
      setter(respuesta.data);
    } catch (err) {
      setter(null);
      setErrorComparador(
        err.response?.data?.error ||
          "No se pudo cargar el personaje para comparar. Intentá nuevamente."
      );
    } finally {
      setCargandoComparador(false);
    }
  }

  function seleccionarComparadorA(id) {
    setComparadorAId(id);
    cargarPersonajeComparador(id, setComparadorA);
  }

  function seleccionarComparadorB(id) {
    setComparadorBId(id);
    cargarPersonajeComparador(id, setComparadorB);
  }

  return (
    <main className="container inicio">
      <h1>Rick and Morty</h1>
      <p className="subtitulo">Listado de personajes con filtros y paginación</p>

      <section className="filtros" aria-label="Filtros por estado">
        <button
          type="button"
          className={estado === "" ? "filtro activo" : "filtro"}
          onClick={() => cambiarEstado("")}
        >
          Todos
        </button>
        <button
          type="button"
          className={estado === "alive" ? "filtro activo" : "filtro"}
          onClick={() => cambiarEstado("alive")}
        >
          Vivos
        </button>
        <button
          type="button"
          className={estado === "dead" ? "filtro activo" : "filtro"}
          onClick={() => cambiarEstado("dead")}
        >
          Muertos
        </button>
      </section>

      <section className="buscador-episodios" aria-label="Buscador de episodios">
        <h2>Buscador por nombre de episodio</h2>

        <form className="form-busqueda" onSubmit={enviarBusqueda}>
          <input
            type="text"
            value={nombreEpisodio}
            onChange={(evento) => setNombreEpisodio(evento.target.value)}
            placeholder="Ej. Pilot, Mortynight Run"
            aria-label="Nombre de episodio"
          />
          <button type="submit" className="filtro">
            Buscar episodio
          </button>
        </form>

        {cargandoEpisodios && <Carga mensaje="Buscando episodios..." />}
        {!cargandoEpisodios && errorEpisodios && (
          <MensajeError mensaje={errorEpisodios} />
        )}

        {!cargandoEpisodios && !errorEpisodios && episodios.length > 0 && (
          <div className="episodios-grid" aria-label="Resultados de episodios">
            {episodios.map((episodio) => {
              const episodioId = episodio.url.split("/").pop();
              return (
                <article className="card episodio-card" key={episodio.id}>
                  <h3>{episodio.name}</h3>
                  <p>
                    <strong>Código:</strong> {episodio.episode}
                  </p>
                  <p>
                    <strong>Emisión:</strong> {episodio.air_date}
                  </p>
                </article>
              );
            })}
          </div>
        )}

        {!cargandoEpisodios && !errorEpisodios && nombreEpisodio.trim() && episodios.length === 0 && (
          <p>No se encontró ningún episodio con ese nombre.</p>
        )}

        {!cargandoEpisodios && totalPaginasEpisodios > 1 && (
          <nav className="paginacion" aria-label="Paginación de episodios">
            <button
              type="button"
              className="pagina"
              onClick={() => buscarEpisodios(Math.max(paginaEpisodios - 1, 1))}
              disabled={paginaEpisodios === 1}
            >
              Anterior
            </button>

            <span className="pagina-info">
              Página {paginaEpisodios} de {totalPaginasEpisodios}
            </span>

            <button
              type="button"
              className="pagina"
              onClick={() => buscarEpisodios(Math.min(paginaEpisodios + 1, totalPaginasEpisodios))}
              disabled={paginaEpisodios === totalPaginasEpisodios}
            >
              Siguiente
            </button>
          </nav>
        )}
      </section>

      <section className="comparador-personajes" aria-label="Comparador de personajes">
        <h2>Comparador de personajes</h2>

        <div className="comparador-selecciones">
          <label>
            Personaje A
            <select
              value={comparadorAId}
              onChange={(evento) => seleccionarComparadorA(evento.target.value)}
            >
              <option value="">Seleccioná un personaje</option>
              {personajes.map((personaje) => (
                <option key={personaje.id} value={personaje.id}>
                  {personaje.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Personaje B
            <select
              value={comparadorBId}
              onChange={(evento) => seleccionarComparadorB(evento.target.value)}
            >
              <option value="">Seleccioná un personaje</option>
              {personajes.map((personaje) => (
                <option key={personaje.id} value={personaje.id}>
                  {personaje.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        {cargandoComparador && <Carga mensaje="Cargando comparación..." />}
        {errorComparador && <MensajeError mensaje={errorComparador} />}

        {comparadorA && comparadorB && comparadorAId !== comparadorBId && (
          <div className="comparador-grid">
            {[comparadorA, comparadorB].map((personaje, index) => (
              <article className="card comparador-card" key={personaje.id}>
                <img src={personaje.image} alt={personaje.name} />
                <div className="card-contenido">
                  <h2>{personaje.name}</h2>
                  <p>
                    <strong>Estado:</strong> {personaje.status}
                  </p>
                  <p>
                    <strong>Especie:</strong> {personaje.species}
                  </p>
                  <p>
                    <strong>Género:</strong> {personaje.gender}
                  </p>
                  <p>
                    <strong>Origen:</strong> {personaje.origin.name}
                  </p>
                  <p>
                    <strong>Ubicación:</strong> {personaje.location.name}
                  </p>
                  <p>
                    <strong>Episodios:</strong> {personaje.episode.length}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {comparadorA && comparadorB && comparadorAId === comparadorBId && (
          <p className="nota-comparador">
            Seleccioná dos personajes diferentes para comparar.
          </p>
        )}
      </section>

      {cargando && <Carga />}

      {!cargando && error && <MensajeError mensaje={error} />}

      {!cargando && !error && <Personajes personajes={personajes} />}

      {!cargando && !error && totalPaginas > 1 && (
        <nav className="paginacion" aria-label="Paginación de personajes">
          <button
            type="button"
            className="pagina"
            onClick={() => setPagina((actual) => Math.max(actual - 1, 1))}
            disabled={pagina === 1}
          >
            Anterior
          </button>

          <span className="pagina-info">
            Página {pagina} de {totalPaginas}
          </span>

          <button
            type="button"
            className="pagina"
            onClick={() => setPagina((actual) => Math.min(actual + 1, totalPaginas))}
            disabled={pagina === totalPaginas}
          >
            Siguiente
          </button>
        </nav>
      )}
    </main>
  );
}

export default Inicio;