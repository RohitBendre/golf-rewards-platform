import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold text-success" to="/">
          Golf Rewards
        </Link>

        <div className="d-flex gap-2">
          <Link to="/login" className="btn btn-outline-light btn-sm">
            Login
          </Link>

          <Link to="/register" className="btn btn-success btn-sm">
            Join
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;