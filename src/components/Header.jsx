import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { IconMenu, IconClose } from "./icons/ServiceIcons.jsx";
import "./Header.css";

const NAV = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/sectors", label: "Sectors Served" },
  { to: "/approach", label: "Vision & Solutions" },
  { to: "/team", label: "Team" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container site-header__inner">
        <NavLink to="/" className="site-header__brand" aria-label="Ampere Building Services — home">
          <img src="/images/logo.png" alt="" width="36" height="30" />
          <span className="site-header__brand-text">
            <strong>Ampere Building Services</strong>
            <em>MEP Engineering &amp; O&amp;M</em>
          </span>
        </NavLink>

        <nav className="site-header__nav" aria-label="Primary">
          <ul>
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <NavLink to="/contact" className="btn btn-primary site-header__cta">
            Get in touch
          </NavLink>
          <button
            className="site-header__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose width={22} height={22} /> : <IconMenu width={22} height={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="site-header__mobile">
          <ul>
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} onClick={() => setOpen(false)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/contact" onClick={() => setOpen(false)} className="site-header__mobile-cta">
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
