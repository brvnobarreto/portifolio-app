import { profile } from "../data/portfolio";
export function Footer() {
  return (
    <footer className="footer container">
      <p>
        © {new Date().getFullYear()} {profile.name}
        <span>Ideias, código e atenção aos detalhes.</span>
      </p>
      <a href="#top">Voltar ao topo ↑</a>
      <span className="footer__end" aria-hidden="true">
        b.
      </span>
    </footer>
  );
}
