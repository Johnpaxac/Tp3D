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