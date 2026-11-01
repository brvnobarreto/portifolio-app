import {
  profile,
  projects,
  skillGroups,
  type PortfolioProject,
} from "../data/portfolio";
import { ContactBlock, ProjectButton, SocialLinks } from "./shared";
export function IndexTemplate({
  onOpen,
}: {
  onOpen: (project: PortfolioProject) => void;
}) {
  return (
    <main className="tp-index" id="template-main">
      <header className="index-header">
        <a href="#inicio" className="index-wordmark">
          b.
        </a>
        <nav aria-label="Navegação do portfólio">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>
      <section className="index-intro" id="inicio">
        <img
          src={profile.portrait}
          alt="Bruno Barreto"
          width="72"
          height="72"
        />
        <div>
          <p className="tp-kicker">DESENVOLVEDOR FULL STACK</p>
          <h1>
            Bruno Barreto<span className="index-dot">.</span>
          </h1>
        </div>
        <p className="index-lead">
          Gosto de transformar <em>boas ideias</em>
          <br />
          em coisas que funcionam.
        </p>
        <p>{profile.intro}</p>
        <SocialLinks />
      </section>
      <section className="index-work" id="projetos">
        <div className="index-section-title">
          <h2>Algumas coisas que construí</h2>
          <span>01 — 03</span>
        </div>
        {projects.map((project) => (
          <ProjectButton
            compact
            key={project.id}
            project={project}
            onOpen={() => onOpen(project)}
          />
        ))}
        <p className="tp-note">
          Capturas reais, com dados demonstrativos. Abra um projeto para
          explorar.
        </p>
      </section>
      <section className="index-about" id="sobre">
        <h2>Um pouco sobre mim</h2>
        {profile.about.slice(0, 2).map((p) => (
          <p key={p}>{p}</p>
        ))}
        <div className="index-tools">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
      <ContactBlock />
      <footer className="tp-footer">
        <span>© {new Date().getFullYear()} Bruno Barreto</span>
        <a href="#inicio">Voltar ao início ↑</a>
      </footer>
    </main>
  );
}
