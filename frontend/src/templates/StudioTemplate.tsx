import { profile, skillGroups, type PortfolioProject } from "../data/portfolio";
import { ContactBlock } from "./shared";
import { StudioScrollStory } from "./StudioScrollStory";
export function StudioTemplate({
  onOpen,
}: {
  onOpen: (project: PortfolioProject) => void;
}) {
  return (
    <main className="tp-studio" id="template-main">
      <div className="studio-hero" id="inicio">
        <header className="studio-nav">
          <a href="#inicio">© Bruno Barreto</a>
          <nav aria-label="Navegação do portfólio">
            <a href="#projetos">Trabalho</a>
            <a href="#sobre">Sobre</a>
            <a href="#contato">Contato ↗</a>
          </nav>
        </header>
        <div className="studio-headline">
          <p className="tp-kicker">DESENVOLVIMENTO WEB & DESKTOP</p>
          <h1>
            Bruno <em>Barreto</em>
            <span>ideias em construção.</span>
          </h1>
          <span className="studio-star" aria-hidden="true">
            ✳
          </span>
        </div>
        <div className="studio-hero__bottom">
          <p>
            Interfaces com intenção.
            <br />
            Soluções que fazem sentido.
          </p>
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
