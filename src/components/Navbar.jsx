import { useEffect, useState } from "react";
import { navItems } from "../data/portfolio";

const MOBILE_BREAKPOINT = 760;

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((current) => !current);
  };

  return (
    <nav className="navbar">
      <a className="brand" href="#home" aria-label="Beranda As Fine Basith" onClick={closeMenu}>
        <span className="brand-mark">AF</span>
        <span className="brand-copy">
          <strong>As Fine Basith</strong>
          <small>Fullstack Developer</small>
        </span>
      </a>

      <button
        className={`hamburger${isMenuOpen ? " active" : ""}`}
        type="button"
        aria-label={isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        aria-controls="primary-navigation"
        aria-expanded={isMenuOpen}
        onClick={toggleMenu}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      <div className="nav-side">
        <span className="availability"><span className="availability-dot"></span>Terbuka untuk proyek</span>
        <ul className={`nav-menu${isMenuOpen ? " active" : ""}`} id="primary-navigation">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
