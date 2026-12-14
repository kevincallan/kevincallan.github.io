import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navItems, site } from "../data/site.js";
import { applyTheme, getInitialTheme } from "../lib/theme.js";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);
  const toggle = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function onKey(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    applyTheme(next);
  }

  return (
    <header className="nav" ref={header}>
      <div className="nav__inner shell">
        <a href="#hero" className="nav__brand" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" width="30" height="30" alt="" />
          {site.name}
        </a>
        <div className="nav__controls">
          <button type="button" className="nav__theme" onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}>
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <a className="nav__contact" href="#contact" onClick={() => setOpen(false)}>Contact</a>
          <button type="button" className="nav__toggle" ref={toggle} aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"} aria-controls="nav-menu"
            onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <nav id="nav-menu" className={open ? "nav__menu is-open" : "nav__menu"} aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
