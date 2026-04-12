import { Link, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function Shell() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/">
          Personalized Learning Equity Analyzer
        </Link>
        <nav className="nav-links">
          {!user && <Link to="/login">Login</Link>}
          {!user && <Link to="/register">Register</Link>}
          {user?.role === "student" && <Link to="/student">My Learning Plan</Link>}
          {user?.role === "admin" && <Link to="/admin">Equity Dashboard</Link>}
          {user && (
            <button className="ghost-button" type="button" onClick={logout}>
              Logout
            </button>
          )}
        </nav>
      </header>
      <main className="page-wrap">
        <Outlet />
      </main>
    </div>
  );
}

export default Shell;
