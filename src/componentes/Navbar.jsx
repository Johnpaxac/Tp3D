import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="boton-inicio">
        Inicio
      </Link>
    </nav>
  );
}

export default Navbar;

