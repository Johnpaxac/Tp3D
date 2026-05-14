import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">
        Inicio
      </Link>
      <Link to="/personajes">
        Personajes
      </Link>
      <Link to="/episodios">
        Episodios
      </Link>
    </nav>
  );
}
export default Navbar;

