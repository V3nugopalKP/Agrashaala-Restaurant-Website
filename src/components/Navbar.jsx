
import { useState } from "react";
import { Menu, X, Leaf } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Catering", href: "#catering" },
    { name: "Locations", href: "#locations" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="navbar">
      <a
        href="#home"
        className="nav-brand"
        onClick={() => setMenuOpen(false)}
      >
        <div className="brand-icon">
          <Leaf size={25} />
        </div>

        <div className="brand-text">
          <h2 className="brand-name">
            <span className="brand-green">Agra</span>
            <span className="brand-orange">shaala</span>
          </h2>

          <span className="brand-tagline">
            <span className="brand-green">PURE</span>{" "}
            <span className="brand-orange">VEGETARIAN</span>
          </span>
        </div>
      </a>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}

        <a
          href="#locations"
          className="nav-book-mobile"
          onClick={() => setMenuOpen(false)}
        >
          Book a Table
        </a>
      </div>

      <a href="#locations" className="nav-book">
        Book a Table
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>
    </nav>
  );
}

export default Navbar;
