import { profile, skillGroups, type PortfolioProject } from "../data/portfolio";
import { ContactBlock } from "./shared";
import { StudioScrollStory } from "./StudioScrollStory";
import { AppsSection } from "./AppsSection";
export function StudioTemplate({
  onOpen,
}: {
  onOpen: (project: PortfolioProject) => void;
}) {
  return (
    <main className="tp-studio" id="template-main">
      <header className="studio-nav">
        <a href="#inicio" className="studio-nav__brand">
          Bruno Barreto
        </a>
        <nav aria-label="Navegação do portfólio">
          <a href="#projetos">Trabalho</a>
          <a href="#apps">Apps</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato" className="studio-btn studio-btn--primary">
            Contato <span aria-hidden="true">→</span>
          </a>
        </nav>
      </header>
      <div className="studio-hero" id="inicio">
        <div className="studio-headline">
          <p className="tp-kicker">DESENVOLVIMENTO WEB & DESKTOP</p>
          <h1>
            Bruno <em>Barreto</em>
            <span>ideias em construção.</span>
          </h1>
          <p className="studio-hero__lead">
            Interfaces com intenção. Soluções que fazem sentido.
          </p>
          <div className="studio-hero__actions">
            <a href="#projetos" className="studio-btn studio-btn--primary">
              Ver projetos <span aria-hidden="true">→</span>
            </a>
            <a href={profile.resume} download className="studio-btn">
              Currículo <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="studio-hero__bottom">
          <a
            href="#projetos"
            className="studio-round"
            aria-label="Conhecer projetos"
          >
            ↓
          </a>
          <div className="studio-portrait">
            <img
              src={profile.portrait}
              alt="Retrato de Bruno Barreto"
              width="148"
              height="175"
            />
            <span>FULL STACK / UNIFOR</span>
          </div>
        </div>
      </div>
      <section className="studio-intro" id="sobre">
        <p className="tp-kicker">ENTRE CURIOSIDADE E CÓDIGO</p>
        <h2>
          Transformo o que imagino
          <br />
          em algo que <em>você pode usar.</em>
        </h2>
        <div>
          <p>{profile.intro}</p>
          <a href={profile.resume} download>
            Conheça meu caminho ↗
          </a>
        </div>
      </section>
      <StudioScrollStory onOpen={onOpen} />
      <AppsSection />
      <section className="studio-about">
        <div>
          <p className="tp-kicker">UM POUCO MAIS</p>
          <h2>
            Curioso por natureza.
            <br />
            <em>Desenvolvedor por escolha.</em>
          </h2>
        </div>
        <div>
          {profile.about.slice(1).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="studio-skills">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactBlock />
      <footer className="tp-footer">
        <span>© {new Date().getFullYear()} Bruno Barreto</span>
        <a href="#inicio">De volta ao início ↑</a>
      </footer>
    </main>
  );
}
