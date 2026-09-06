import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/blogs", label: "Articles" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [isMenuOpen]);

  useEffect(() => {
    const close = () => setIsMenuOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="site-header">
      <div className="container-wide nav-shell">
        <Link
          to="/"
          className="brand"
          onClick={() => setIsMenuOpen(false)}
          aria-label="Lumina Health home"
        >
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path
                d="M16.2 27C10.5 23.2 7 17.5 7 11.2 12.9 12.1 17.5 15 19.5 19.8"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M18 26.8c-.1-7.2 3.2-13.1 9.2-17.1.2 7.6-3.2 13.9-9.2 17.1Z"
                fill="currentColor"
                opacity=".35"
              />
              <path
                d="M16.3 27.1c.6-7.2 4.2-13.2 10.8-17"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span>
            <strong>Lumina</strong>
            <em>Health</em>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link
            to="/blogs"
            className="nav-search"
            aria-label="Explore articles"
            title="Explore articles"
          >
          
          </Link>
          <Link to="/blogs" className="button button-dark nav-cta">
            Explore articles
          </Link>
          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <button
          className="mobile-backdrop"
          aria-label="Close menu"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
      <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
        <div className="mobile-menu-inner">
          {navLinks.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? "mobile-nav-link active" : "mobile-nav-link"
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/blogs"
            className="button button-dark"
            onClick={() => setIsMenuOpen(false)}
          >
            Explore articles
          </Link>
        </div>
      </div>
    </header>
  );
}
