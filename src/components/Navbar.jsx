import { NavLink, Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Navbar() {
  const { currentUser, logout, theme, toggleTheme } = useApp();
  const navigate = useNavigate();

  const links = [
    { to: "/", label: "Home", end: true },
    { to: "/courses", label: "Courses" },
    ...(currentUser?.role === "student" ? [{ to: "/dashboard", label: "Dashboard" }] : []),
    ...(currentUser?.role === "instructor" ? [{ to: "/instructor", label: "Teach" }] : []),
    ...(currentUser?.role === "admin" ? [{ to: "/admin", label: "Admin" }] : []),
  ];

  const initials = currentUser?.name.split(" ").map((p) => p[0]).slice(0, 2).join("");

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark" />
          <span>EduTrack</span>
        </Link>
        <nav className="nav-links">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="nav-user">
          <button className="btn btn-sm btn-ghost" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          {currentUser ? (
            <>
              <div className="avatar">{initials}</div>
              <button className="btn btn-sm btn-ghost" onClick={() => { logout(); navigate("/"); }}>
                Sign out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-sm btn-primary">Sign in</Link>
          )}
        </div>
      </div>
    </header>
  );
}
