import { useRef, useState } from "react";
import { projects, type PortfolioProject } from "../data/portfolio";
import { ProjectPreview } from "./ProjectPreview";

function ProjectCard({ project }: { project: PortfolioProject }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [activeScreen, setActiveScreen] = useState(0);
  const selected = project.screenshots[activeScreen];
  function showDetails() {
    setActiveScreen(0);
    dialog.current?.showModal();
    setExpanded(true);
  }
  return (
    <article className={`project-card project-card--${project.tone}`}>
      <ProjectPreview project={project} onOpen={showDetails} />
      <div className="project-card__body">
        <p className="project-card__category">
          <span>{project.number} /</span> {project.category}
        </p>
        <h3>{project.name}</h3>
        <p className="project-card__description">{project.description}</p>
        <dl className="project-role">
          <dt>MINHA CONTRIBUIÇÃO</dt>
          <dd>{project.role}</dd>
        </dl>
        <ul className="tags" aria-label="Tecnologias">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <button
          className="project-card__action"
          type="button"
          aria-haspopup="dialog"
          aria-expanded={expanded}
          onClick={showDetails}
        >
          Explorar projeto <span aria-hidden="true">↗</span>
          <span className="sr-only">: {project.name}</span>
        </button>
      </div>
      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby={`title-${project.id}`}
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-content">
          <button
            className="dialog-close"
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Fechar detalhes"
          >
            Fechar ×
          </button>
          <p className="eyebrow">PROJETO {project.number} / EM DETALHES</p>
          <h2 id={`title-${project.id}`}>{project.name}</h2>
          <p className="capture-note">
            Capturas da aplicação executada localmente. Os dados são
            demonstrativos.
          </p>
          <div
            className="gallery-controls"
            role="group"
            aria-label={`Telas de ${project.name}`}
          >
            {project.screenshots.map((screenshot, index) => (
              <button
                key={screenshot.src}
                type="button"
                aria-pressed={activeScreen === index}
                onClick={() => setActiveScreen(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>{" "}
                {screenshot.label}
              </button>
            ))}
          </div>
          <figure className="project-gallery">
            <img
              src={selected.src}
              alt={selected.alt}
              width="1440"
              height="960"
              decoding="async"
            />
            <figcaption>
              <span>{selected.label}</span>
              <a href={selected.src} target="_blank" rel="noopener noreferrer">
                Abrir imagem original ↗
              </a>
            </figcaption>
          </figure>
          <div className="case-study">
            <div>
              <h3>O desafio</h3>
              <p>{project.challenge}</p>
            </div>
            <div>
              <h3>A solução</h3>
              <p>{project.solution}</p>
            </div>
          </div>
          <h3>Minha contribuição</h3>
          <ul className="project-highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ul className="tags">
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          {project.repository ? (
            <a
              className="btn btn--primary"
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver código no GitHub ↗
            </a>
          ) : (
            <p className="dialog-note">
              Quer saber mais sobre a implementação?{" "}
              <a href="#contato" onClick={() => dialog.current?.close()}>
                Vamos conversar ↗
              </a>
            </p>
          )}
        </div>
      </dialog>
    </article>
  );
}
export function Projects() {
  return (
    <section
      className="section projects"
      id="projetos"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / TRABALHOS SELECIONADOS</p>
            <h2 id="projects-title">
              Projetos com <span>propósito.</span>
            </h2>
          </div>
          <p>
            Um encontro entre tecnologia
            <br />e problemas do mundo real.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
        <p className="section-footnote">
          <span aria-hidden="true">↳</span> Capturas reais das aplicações em
          ambiente local, com dados demonstrativos. Clique para ampliar.
        </p>
      </div>
    </section>
  );
}
