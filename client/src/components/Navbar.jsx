import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "./Logo.jsx";
import { logoutUser } from "../services/api";

const NAV_ITEMS = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/education", label: "Education" },
  { path: "/services", label: "Services" },
  { path: "/contact", label: "Contact" },
];

function readUser() {
  try { return JSON.parse(sessionStorage.getItem("user")) || null; }
  catch { return null; }
}

export default function Navbar() {
  const [user, setUser] = useState(readUser);
  const navigate = useNavigate();

  useEffect(() => {
    const syncUser = () => setUser(readUser());
    window.addEventListener("auth-change", syncUser);
    return () => window.removeEventListener("auth-change", syncUser);
  }, []);

  async function handleLogout() {
    try { await logoutUser(); }
    finally {
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
      setUser(null);
      window.dispatchEvent(new Event("auth-change"));
      navigate("/");
    }
  }

  return (
    <nav className="tab-bar" aria-label="Primary">
      <div className="tab-bar__logo-slot">
        <NavLink to="/" className="logo"><Logo />chris.dev</NavLink>
      </div>
      <ul className="tab-bar__tabs">
        {NAV_ITEMS.map((item) => (
          <li key={item.path}>
            <NavLink to={item.path} end={item.path === "/"} className={({ isActive }) => `tab${isActive ? " is-active" : ""}`}>
              <span className="tab__dot" />{item.label}
            </NavLink>
          </li>
        ))}
        {user?.role === "Admin" && <li><NavLink to="/admin" className={({ isActive }) => `tab${isActive ? " is-active" : ""}`}><span className="tab__dot" />Admin</NavLink></li>}
        {!user && <li><NavLink to="/login" className={({ isActive }) => `tab${isActive ? " is-active" : ""}`}><span className="tab__dot" />Login</NavLink></li>}
        {user && <li><button className="tab tab-button" onClick={handleLogout} type="button">Logout</button></li>}
      </ul>
    </nav>
  );
}
