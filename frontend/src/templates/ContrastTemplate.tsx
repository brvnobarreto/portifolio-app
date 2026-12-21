import {
  profile,
  projects,
  skillGroups,
  type PortfolioProject,
} from "../data/portfolio";
import { ContactBlock, ProjectButton, SocialLinks } from "./shared";
export function ContrastTemplate({
  onOpen,
}: {
  onOpen: (project: PortfolioProject) => void;
}) {
  return (
    <main className="tp-contrast" id="template-main">
      <aside className="contrast-profile">
        <a href="#sobre" className="contrast-name">
          <h1>
            Bruno <br />
            Barreto<span>.</span>
          </h1>
        </a>
        <p className="contrast-role">Desenvolvedor full stack</p>
        <p className="contrast-summary">
          Entre interfaces, APIs e dados.
          <br />
          Construindo soluções de ponta a ponta.
        </p>
        <nav aria-label="Navegação do portfólio">
          <a href="#sobre">
            <span />
            Sobre mim
          </a>
          <a href="#projetos">
            <span />
            Projetos selecionados
          </a>
          <a href="#habilidades">
            <span />
            Habilidades
          </a>
          <a href="#contato">
            <span />
            Contato
          </a>
        </nav>
        <div className="contrast-profile__bottom">
          <div className="contrast-avatar">
            <img
              src={profile.portrait}
              alt="Bruno Barreto"
              width="44"
              height="44"
            />
            <p>
              Engenharia da Computação
              <br />
              <span>UNIFOR · Em andamento</span>
            </p>
          </div>
          <SocialLinks />
        </div>
      </aside>
      <div className="contrast-content">
        <section id="sobre">
          <p className="tp-kicker">SOBRE MIM</p>
          <p className="contrast-lead">
            Código que conecta
            <br />
            <span>ideias a soluções reais.</span>
          </p>
          {profile.about.slice(0, 2).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
        <section id="projetos">
          <p className="tp-kicker">PROJETOS SELECIONADOS</p>
          {projects.map((project) => (
            <ProjectButton
              key={project.id}
              project={project}
              onOpen={() => onOpen(project)}
            />
          ))}
          <p className="tp-note">
            Interfaces reais executadas localmente com dados demonstrativos.
          </p>
        </section>
        <section id="habilidades">
          <p className="tp-kicker">FERRAMENTAS & TECNOLOGIAS</p>
          <div className="contrast-skills">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h2>{group.title}</h2>
                <p>{group.items.join(" / ")}</p>
              </div>
            ))}
          </div>
          <a className="tp-link-button" href={profile.resume} download>
            Ver currículo completo ↗
          </a>
        </section>
        <ContactBlock />
        <footer className="tp-footer">
          © {new Date().getFullYear()} Bruno Barreto
        </footer>
      </div>
    </main>
  );
}
