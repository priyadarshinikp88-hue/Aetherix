
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  House,
  Info,
  Layers,
  Mail,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import "../styles/Navbar.css";

const navigation = [
  { name: "Home", path: "/", icon: House },
  { name: "About", path: "/about", icon: Info },
  { name: "Services", path: "/services", icon: Layers },
  { name: "Contact", path: "/contact", icon: Mail },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="aetherix-navbar">
      <div className="navbar-container">

        {/* COMPANY LOGO */}
        <Link
          to="/"
          className="navbar-brand"
          onClick={closeMenu}
          aria-label="Aetherix Technologies home"
        >
          <img
            src="/aetherix-logo.png"
            alt="Aetherix Technologies"
            className="navbar-logo"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="navbar-links" aria-label="Main navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `navbar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* PROJECTS BUTTON */}
        <Link
          to="/projects"
          className="navbar-cta"
          onClick={closeMenu}
        >
          Our Projects
          <ArrowUpRight size={17} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="navbar-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <nav
        id="mobile-navigation"
        className={`mobile-navbar ${menuOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
      >
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
              <ArrowUpRight size={15} className="mobile-nav-arrow" />
            </NavLink>
          );
        })}

        <Link
          to="/projects"
          className="mobile-project-link"
          onClick={closeMenu}
        >
          Explore Our Projects
          <ArrowUpRight size={17} />
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
