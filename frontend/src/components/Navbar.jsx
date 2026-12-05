import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  useLocation();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("name");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Job Portal
      </Link>

      <div className="navbar-links">
        <Link to="/">Jobs</Link>

        {!token && <Link to="/login">Login</Link>}
        {!token && <Link to="/register">Register</Link>}

        {token && role === "employer" && <Link to="/post-job">Post Job</Link>}
        {token && role === "employer" && <Link to="/my-jobs">My Jobs</Link>}

        {token && role === "candidate" && (
          <Link to="/my-applications">My Applications</Link>
        )}

        {token && <span className="navbar-name">Hi, {name}</span>}
        {token && (
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
