import { useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Specials", href: "#specials" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Chefs", href: "#chefs" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#reservation" },
];

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={`site-header ${open ? "is-open" : ""}`}>
      <div className="topbar">
        <span>Chitkara University, Baddi, Himachal Pradesh</span>
        <span>Daily: 8:00 AM - 10:00 PM</span>
        <a href="tel:+918580609705">+91 85806 09705</a>
        <a href="mailto:urbanflavors123@gmail.com">urbanflavors123@gmail.com</a>
      </div>

      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home">
          <span className="brand-mark">UF</span>
          <span>Urban Flavors</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links ${open ? "is-open" : ""}`}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>

        <a className="nav-cta" href="#reservation">
          Find a Table
        </a>
      </nav>
    </header>
  );
}

export default Header;
