import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";

export function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function close(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    }
    if (open) window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a
          href="#top"
          className="brand"
          aria-label="Bruno Barreto, início"
          onClick={() => setOpen(false)}
        >
          <span>
            bruno barreto<span className="brand__dot">.</span>
          </span>
        </a>
        <button
          id="menu-toggle"
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
        <nav
          id="navigation"
          aria-label="Navegação principal"
          className={`navigation ${open ? "navigation--open" : ""}`}
        >
          <a href="#projetos" onClick={() => setOpen(false)}>
            <span>01.</span> projetos
          </a>
          <a href="#sobre" onClick={() => setOpen(false)}>
            <span>02.</span> sobre mim
          </a>
          <a href="#contato" onClick={() => setOpen(false)}>
            <span>03.</span> contato
          </a>
          <a className="nav-resume" href={profile.resume} download>
            currículo <span aria-hidden="true">↓</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
