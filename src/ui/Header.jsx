import { NavLink, useNavigate } from "react-router";
import useAuth from "../context/useAuth";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
  const { currentUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/sign", { replace: true });
  };

  return (
    <aside className="sidebar">
      <NavLink className="brand" to="/" aria-label="Flowboard home">
        <span className="brand-mark">f</span>
        <span>flowboard</span>
      </NavLink>
      <div className="workspace-switcher">
        <span className="workspace-icon">N</span>
        <span className="workspace-copy"><strong>Northstar Studio</strong><small>Free workspace</small></span>
        <span className="chevron">⌄</span>
      </div>
      <span className="sidebar-label">WORKSPACE</span>
      <nav className="primary-nav" aria-label="Main navigation">
        <NavLink end to="/" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
          <span className="nav-icon">⌂</span> Overview
        </NavLink>
        <NavLink to="/boards" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
          <span className="nav-icon">▦</span> My boards <span className="nav-count">3</span>
        </NavLink>
        {currentUser?.role === "admin" && (
          <NavLink to="/teams" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            <span className="nav-icon">♧</span> Team
          </NavLink>
        )}
      </nav>
      <div className="sidebar-bottom">
        <button className="nav-link theme-toggle" onClick={toggleTheme} type="button">
          <span className="nav-icon">{theme === "dark" ? "☼" : "☾"}</span>
          {theme === "dark" ? "Light appearance" : "Dark appearance"}
        </button>
        <NavLink to="/profile" className={({ isActive }) => `profile-link${isActive ? " active" : ""}`}>
          <span className="avatar">{currentUser?.avatar || "A"}</span>
          <span className="profile-copy"><strong>{currentUser?.name}</strong><small>{currentUser?.role}</small></span>
          <button className="logout-button" onClick={(event) => { event.preventDefault(); handleLogout(); }} type="button" aria-label="Sign out">↗</button>
        </NavLink>
      </div>
    </aside>
  );
};

export default Header;
