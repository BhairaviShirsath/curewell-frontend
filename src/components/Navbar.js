import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <Link className="navbar-brand" to="/">CureWell</Link>

      <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ml-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/doctors">Doctors</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/surgeries">Surgeries</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/specializations">Specializations</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;