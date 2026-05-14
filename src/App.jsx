import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Inicio from "./Paginas/Inicio";
import DetallePersonaje from "./Paginas/PersonajeDetalle";
import DetalleEpisodio from "./Paginas/EpisodioDetalle";
import Navbar from "./componentes/Navbar";

function App() {
  return (
    <BrowserRouter>
     <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route
          path="/personaje/:id"
          element={<DetallePersonaje />}
        />
        <Route
          path="/episodio/:id"
          element={<DetalleEpisodio />}
        />
      </Routes>
    </BrowserRouter>
  );
}
export default App;


