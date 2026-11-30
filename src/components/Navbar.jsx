import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">

      <a href="/" className="logo">
        NOVA<span>.</span>
      </a>

      <nav className={open ? "nav-links active" : "nav-links"}>
        <a href="/#products" onClick={() => setOpen(false)}>
          Products
        </a>

        <a href="/#technology" onClick={() => setOpen(false)}>
          Technology
        </a>

        <a href="/#about" onClick={() => setOpen(false)}>
          About
        </a>
      </nav>

      <div className="nav-actions">

        <a href="/cart" className="cart-link">
          Cart <span>↗</span>
        </a>

        <a href="/#products" className="nav-button">
          Explore <span>↗</span>
        </a>

      </div>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? "✕" : "☰"}
      </button>

    </header>
  );
}